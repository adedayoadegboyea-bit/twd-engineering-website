begin;
create table if not exists public.twd_lautech_practice(programme text primary key,questions jsonb not null check(jsonb_typeof(questions)='array' and jsonb_array_length(questions)>0));
alter table public.twd_lautech_practice enable row level security;
revoke all on public.twd_lautech_practice from public,anon,authenticated;
grant select on public.twd_lautech_practice to authenticated;
drop policy if exists lautech_paid_read on public.twd_lautech_practice;
create policy lautech_paid_read on public.twd_lautech_practice for select to authenticated using((select public.twd_academy_paid()));
drop policy if exists lautech_payment_required on public.twd_lautech_practice;
create policy lautech_payment_required on public.twd_lautech_practice as restrictive for select to authenticated using((select public.twd_academy_paid()));
-- SEED_DATA
create or replace function public.twd_lautech_ready() returns boolean language sql stable security definer set search_path='' as $ready$
select exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and not coalesce(is_anonymous,false)) and (select count(*) from public.twd_lautech_practice)>=62;
$ready$;
revoke all on function public.twd_lautech_ready() from public,anon;
grant execute on function public.twd_lautech_ready() to authenticated;
notify pgrst,'reload schema';
commit;