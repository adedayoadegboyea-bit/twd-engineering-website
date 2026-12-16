-- Academy upgrade: run in the existing TW&D project SQL Editor, after the original setup and seed.
begin;
alter table public.twd_academy_payments add column if not exists review_note text;
alter table public.twd_academy_payments add column if not exists payer_name text;
alter table public.twd_academy_payments add column if not exists updated_at timestamptz not null default now();
create index if not exists twd_academy_payment_status_time on public.twd_academy_payments(status,submitted_at desc);
create index if not exists twd_academy_payment_user_time on public.twd_academy_payments(user_id,submitted_at desc);
-- Owner access is based on verified email, not a self-entered name or user metadata.
create or replace function public.twd_academy_owner() returns boolean
language sql stable security definer set search_path='' as $$
select exists(select 1 from auth.users where id=auth.uid() and lower(email)='adedayo.adegboyea@gmail.com' and email_confirmed_at is not null and coalesce(is_anonymous,false)=false);
$$;
create or replace function public.twd_academy_is_admin() returns boolean
language sql stable security definer set search_path='' as $$
select public.twd_academy_owner() or exists(select 1 from public.twd_academy_admins a join auth.users u on u.id=a.user_id where a.user_id=auth.uid() and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false);
$$;
create or replace function public.twd_academy_paid() returns boolean
language sql stable security definer set search_path='' as $$
select exists(select 1 from auth.users u join public.twd_academy_payments p on p.user_id=u.id where u.id=auth.uid() and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false) and p.status='approved' and p.amount=3000 and p.verified_at is not null and p.verified_by is not null);
$$;
-- Fail closed until the entire curriculum is present and at least one verified administrator exists.
create or replace function public.twd_academy_ready() returns boolean
language sql stable security definer set search_path='' as $$
select auth.uid() is not null and (select count(*) from public.twd_academy_content where jsonb_typeof(modules)='array' and jsonb_array_length(modules)>0)>=51
and exists(select 1 from auth.users u where u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false and (lower(u.email)='adedayo.adegboyea@gmail.com' or exists(select 1 from public.twd_academy_admins a where a.user_id=u.id)));
$$;
create or replace function public.twd_academy_submit_v2(p_bank text,p_reference text,p_paid_on date,p_payer text) returns uuid
language plpgsql security definer set search_path='' as $$
declare new_id uuid; ref text:=upper(regexp_replace(trim(p_reference),'\s+','','g'));
begin
if auth.uid() is null or not exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and coalesce(is_anonymous,false)=false) then raise exception 'A verified account is required';end if;
if not public.twd_academy_ready() then raise exception 'Academy payment service not ready';end if;
if public.twd_academy_paid() then raise exception 'Access already granted';end if;
if p_paid_on is null or p_paid_on>(now() at time zone 'Africa/Lagos')::date or p_paid_on<(now() at time zone 'Africa/Lagos')::date-90 then raise exception 'Enter a recent payment date';end if;
if length(trim(coalesce(p_payer,''))) not between 2 and 120 then raise exception 'Enter payer name';end if;
insert into public.twd_academy_payments(user_id,bank,reference,paid_on,payer_name) values(auth.uid(),p_bank,ref,p_paid_on,trim(p_payer)) returning id into new_id;
return new_id;
end $$;
create or replace function public.twd_academy_review_v2(p_id uuid,p_approve boolean,p_note text) returns void
language plpgsql security definer set search_path='' as $$
begin
if not public.twd_academy_is_admin() then raise exception 'Not authorised';end if;
if p_approve is null or length(trim(coalesce(p_note,''))) not between 3 and 500 then raise exception 'Enter a review note';end if;
update public.twd_academy_payments set status=case when p_approve then 'approved' else 'rejected' end,review_note=trim(p_note),verified_at=now(),verified_by=auth.uid(),updated_at=now() where id=p_id and status='pending';
if not found then raise exception 'No pending payment found';end if;
end $$;
create or replace function public.twd_academy_admin_summary() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
if not public.twd_academy_is_admin() then raise exception 'Not authorised';end if;
return (select jsonb_build_object('pending',count(*) filter(where status='pending'),'approved',count(*) filter(where status='approved'),'rejected',count(*) filter(where status='rejected'),'revenue',coalesce(sum(amount) filter(where status='approved'),0),'pending_amount',coalesce(sum(amount) filter(where status='pending'),0)) from public.twd_academy_payments);
end $$;
create or replace function public.twd_academy_admin_list(p_status text,p_offset integer default 0) returns table(id uuid,user_id uuid,email text,payer_name text,amount integer,bank text,reference text,paid_on date,status text,submitted_at timestamptz,verified_at timestamptz,review_note text)
language plpgsql stable security definer set search_path='' as $$
begin
if not public.twd_academy_is_admin() then raise exception 'Not authorised';end if;
if p_status not in ('all','pending','approved','rejected') or p_offset is null or p_offset<0 then raise exception 'Invalid filter';end if;
return query select p.id,p.user_id,u.email::text,p.payer_name,p.amount,p.bank,p.reference,p.paid_on,p.status,p.submitted_at,p.verified_at,p.review_note from public.twd_academy_payments p join auth.users u on u.id=p.user_id where p_status='all' or p.status=p_status order by p.submitted_at desc,p.id limit 50 offset p_offset;
end $$;
revoke all on function public.twd_academy_owner(),public.twd_academy_is_admin(),public.twd_academy_paid(),public.twd_academy_ready(),public.twd_academy_submit_v2(text,text,date,text),public.twd_academy_review_v2(uuid,boolean,text),public.twd_academy_admin_summary(),public.twd_academy_admin_list(text,integer) from public,anon;
grant execute on function public.twd_academy_owner(),public.twd_academy_is_admin(),public.twd_academy_paid(),public.twd_academy_ready(),public.twd_academy_submit_v2(text,text,date,text),public.twd_academy_review_v2(uuid,boolean,text),public.twd_academy_admin_summary(),public.twd_academy_admin_list(text,integer) to authenticated;
-- Retire older submission and review endpoints to prevent bypassing new readiness and audit checks.
revoke execute on function public.twd_academy_submit(text,text,date),public.twd_academy_review(uuid,boolean) from public,anon,authenticated;
notify pgrst,'reload schema';
commit;
select (select count(*) from public.twd_academy_content) as tracks,
(select count(*) from public.twd_academy_admins) as existing_admins,
(select count(*) from auth.users where lower(email)='adedayo.adegboyea@gmail.com' and email_confirmed_at is not null) as verified_owner,
(select count(*) from public.twd_academy_payments) as payment_records;
