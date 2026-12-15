-- Independent bounded tutor quota; only trusted server role may consume.
begin;
create schema if not exists twd_tutor_private;
revoke all on schema twd_tutor_private from public,anon,authenticated;
create table if not exists twd_tutor_private.daily(day date not null,account_key text not null,calls integer not null default 0,primary key(day,account_key));
alter table twd_tutor_private.daily enable row level security;
revoke all on twd_tutor_private.daily from public,anon,authenticated;
create or replace function twd_tutor_private.consume(p_user uuid) returns boolean language plpgsql security definer set search_path='' as $$
declare d date:=(now() at time zone 'Africa/Lagos')::date;
begin
 if p_user is null or not exists(select 1 from auth.users where id=p_user and email_confirmed_at is not null and not coalesce(is_anonymous,false)) then return false;end if;
 perform pg_advisory_xact_lock(hashtext('twd_tutor_'||d::text));
 if coalesce((select calls from twd_tutor_private.daily where day=d and account_key='global'),0)>=200 or coalesce((select calls from twd_tutor_private.daily where day=d and account_key=p_user::text),0)>=15 then return false;end if;
 insert into twd_tutor_private.daily(day,account_key,calls) values(d,'global',1),(d,p_user::text,1) on conflict(day,account_key) do update set calls=twd_tutor_private.daily.calls+1;
 delete from twd_tutor_private.daily where day<d-14;
 return true;
end $$;
revoke all on function twd_tutor_private.consume(uuid) from public,anon,authenticated;
grant usage on schema twd_tutor_private to service_role;
grant execute on function twd_tutor_private.consume(uuid) to service_role;
create or replace function public.twd_tutor_consume(p_user uuid) returns boolean language sql security invoker set search_path='' as $$select twd_tutor_private.consume(p_user)$$;
revoke all on function public.twd_tutor_consume(uuid) from public,anon,authenticated;
grant execute on function public.twd_tutor_consume(uuid) to service_role;
notify pgrst,'reload schema';
commit;