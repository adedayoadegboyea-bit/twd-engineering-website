-- Apply once in Supabase SQL Editor. Atomic daily per-account and project quotas.
create table if not exists public.twd_quote_ai_daily (
  day date not null,
  account_key text not null,
  calls integer not null default 0,
  primary key(day,account_key)
);
alter table public.twd_quote_ai_daily enable row level security;
revoke all on public.twd_quote_ai_daily from public, anon, authenticated;
create or replace function public.twd_quote_ai_consume(p_user uuid)
returns boolean language plpgsql security definer set search_path = '' as $$
declare d date := (now() at time zone 'Africa/Lagos')::date;
declare n integer;
begin
  if p_user is null then return false; end if;
  -- Serialize the daily global and user updates together.
  perform pg_advisory_xact_lock(hashtext('twd_quote_ai_' || d::text));
  if coalesce((select calls from public.twd_quote_ai_daily where day=d and account_key='global'),0)>=300
    or coalesce((select calls from public.twd_quote_ai_daily where day=d and account_key=p_user::text),0)>=20 then
    return false;
  end if;
  insert into public.twd_quote_ai_daily(day,account_key,calls) values(d,'global',1),(d,p_user::text,1)
  on conflict(day,account_key) do update set calls=public.twd_quote_ai_daily.calls+1;
  delete from public.twd_quote_ai_daily where day < d-14;
  return true;
end; $$;
revoke all on function public.twd_quote_ai_consume(uuid) from public, anon, authenticated;
grant execute on function public.twd_quote_ai_consume(uuid) to service_role;
