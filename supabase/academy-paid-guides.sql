-- Add private-to-paid-user guide data to existing RLS-protected academy content.
begin;
alter table public.twd_academy_content add column if not exists guide jsonb;
alter table public.twd_academy_content enable row level security;
revoke all on public.twd_academy_content from public,anon;
grant select on public.twd_academy_content to authenticated;
-- Strict payment gate applies to every candidate, including administrators.
create or replace function public.twd_academy_paid() returns boolean
language sql stable security definer set search_path='' as $paid$
select exists(select 1 from auth.users u join public.twd_academy_payments p on p.user_id=u.id
 where u.id=auth.uid() and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false)
 and p.status='approved' and p.amount=3000 and p.verified_at is not null and p.verified_by is not null);
$paid$;
revoke all on function public.twd_academy_paid() from public,anon;
grant execute on function public.twd_academy_paid() to authenticated;
drop policy if exists academy_content_payment_required on public.twd_academy_content;
create policy academy_content_payment_required on public.twd_academy_content as restrictive for select to authenticated using((select public.twd_academy_paid()));
drop policy if exists academy_content_read on public.twd_academy_content;
create policy academy_content_read on public.twd_academy_content for select to authenticated using((select public.twd_academy_paid()));
-- Workflow fills existing guide data before replacing readiness function in this transaction.
-- GUIDE_DATA_INSERTION_POINT

create or replace function public.twd_academy_ready() returns boolean
language sql stable security definer set search_path='' as $$
select auth.uid() is not null
and exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and not coalesce(is_anonymous,false))
and (select count(*) from public.twd_academy_content where jsonb_typeof(modules)='array' and jsonb_array_length(modules)>0 and jsonb_typeof(guide)='object' and jsonb_typeof(guide->'checklist')='array' and length(guide->>'steps')>0)>=51
and exists(select 1 from auth.users u where u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false) and (lower(u.email)='adedayo.adegboyea@gmail.com' or exists(select 1 from public.twd_academy_admins a where a.user_id=u.id)));
$$;
revoke all on function public.twd_academy_ready() from public,anon;
grant execute on function public.twd_academy_ready() to authenticated;
create or replace function public.twd_academy_guides_ready() returns boolean language sql stable security invoker set search_path='' as 'select public.twd_academy_ready()';
revoke all on function public.twd_academy_guides_ready() from public,anon;
grant execute on function public.twd_academy_guides_ready() to authenticated;
notify pgrst,'reload schema';
commit;