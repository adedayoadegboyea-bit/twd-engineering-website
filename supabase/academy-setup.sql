-- Run as project database owner. Academy access is one-time NGN 3000; only a verified administrator may approve.
begin;
create table if not exists public.twd_academy_payments (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 amount integer not null default 3000 check(amount=3000), bank text not null check(bank in ('Moniepoint','Premium Trust Bank')),
 reference text not null check(length(reference) between 6 and 120), paid_on date not null,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 submitted_at timestamptz not null default now(), verified_at timestamptz, verified_by uuid,
 unique(bank,reference)
);
create unique index if not exists twd_academy_one_pending on public.twd_academy_payments(user_id) where status='pending';
create unique index if not exists twd_academy_one_approved on public.twd_academy_payments(user_id) where status='approved';
create table if not exists public.twd_academy_content(track text primary key,modules jsonb not null);
create table if not exists public.twd_academy_progress(user_id uuid not null references auth.users(id) on delete cascade,track text not null,progress jsonb not null default '{}'::jsonb,updated_at timestamptz not null default now(),primary key(user_id,track));
create table if not exists public.twd_academy_admins(user_id uuid primary key references auth.users(id) on delete cascade);
-- Enrol existing admin accounts on first setup only; future administrators must be explicitly added by DB owner.
create table if not exists public.twd_academy_setup_state(id boolean primary key default true check(id));
alter table public.twd_academy_setup_state enable row level security;
revoke all on public.twd_academy_setup_state from public,anon,authenticated;
insert into public.twd_academy_admins(user_id) select id from public.profiles where account_type='admin' and not exists(select 1 from public.twd_academy_setup_state) on conflict do nothing;
insert into public.twd_academy_setup_state(id) values(true) on conflict do nothing;
alter table public.twd_academy_payments enable row level security;
alter table public.twd_academy_content enable row level security;
alter table public.twd_academy_progress enable row level security;
alter table public.twd_academy_admins enable row level security;
revoke all on public.twd_academy_payments,public.twd_academy_content,public.twd_academy_progress,public.twd_academy_admins from public,anon,authenticated;
grant select on public.twd_academy_payments to authenticated;
grant select on public.twd_academy_content to authenticated;
grant select,insert,update on public.twd_academy_progress to authenticated;
create or replace function public.twd_academy_is_admin() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.twd_academy_admins where user_id=auth.uid()) $$;
create or replace function public.twd_academy_paid() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.twd_academy_payments where user_id=auth.uid() and status='approved') $$;
revoke all on function public.twd_academy_is_admin(),public.twd_academy_paid() from public,anon;
grant execute on function public.twd_academy_is_admin(),public.twd_academy_paid() to authenticated;
drop policy if exists academy_payment_read on public.twd_academy_payments;
create policy academy_payment_read on public.twd_academy_payments for select to authenticated using(user_id=auth.uid() or public.twd_academy_is_admin());
drop policy if exists academy_content_read on public.twd_academy_content;
create policy academy_content_read on public.twd_academy_content for select to authenticated using(public.twd_academy_paid() or public.twd_academy_is_admin());
drop policy if exists academy_progress_read on public.twd_academy_progress;
create policy academy_progress_read on public.twd_academy_progress for select to authenticated using(user_id=auth.uid());
drop policy if exists academy_progress_insert on public.twd_academy_progress;
create policy academy_progress_insert on public.twd_academy_progress for insert to authenticated with check(user_id=auth.uid() and public.twd_academy_paid() and octet_length(progress::text)<50000);
drop policy if exists academy_progress_update on public.twd_academy_progress;
create policy academy_progress_update on public.twd_academy_progress for update to authenticated using(user_id=auth.uid() and public.twd_academy_paid()) with check(user_id=auth.uid() and public.twd_academy_paid() and octet_length(progress::text)<50000);
create or replace function public.twd_academy_submit(p_bank text,p_reference text,p_paid_on date) returns uuid language plpgsql security definer set search_path='' as $$
declare new_id uuid; ref text:=upper(regexp_replace(trim(p_reference),'\s+','','g'));
begin
 if auth.uid() is null then raise exception 'Sign in first'; end if;
 if not exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null) then raise exception 'Confirm your email first';end if;
 if public.twd_academy_paid() then raise exception 'Access already approved';end if;
 if p_paid_on is null or p_paid_on>current_date or p_paid_on<current_date-90 then raise exception 'Enter a recent payment date';end if;
 insert into public.twd_academy_payments(user_id,bank,reference,paid_on) values(auth.uid(),p_bank,ref,p_paid_on) returning id into new_id;
 return new_id;
end $$;
create or replace function public.twd_academy_review(p_id uuid,p_approve boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.twd_academy_is_admin() then raise exception 'Not authorised';end if;
 update public.twd_academy_payments set status=case when p_approve then 'approved' else 'rejected' end,verified_at=now(),verified_by=auth.uid() where id=p_id and status='pending';
 if not found then raise exception 'No pending payment found';end if;
end $$;
revoke all on function public.twd_academy_submit(text,text,date),public.twd_academy_review(uuid,boolean) from public,anon;
grant execute on function public.twd_academy_submit(text,text,date),public.twd_academy_review(uuid,boolean) to authenticated;
commit;
