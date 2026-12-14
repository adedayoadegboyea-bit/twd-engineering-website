-- TW&D NDT payment and analysis, one verified NGN 20,000 credit per immutable report.
-- Run on the website's actual Supabase project, not on an unrelated project.
begin;
create schema if not exists twd_ndt_private;
revoke all on schema twd_ndt_private from public,anon,authenticated;
grant usage on schema twd_ndt_private to authenticated;
create table if not exists twd_ndt_private.orders(
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id),
 amount integer not null default 20000 check(amount=20000), currency text not null default 'NGN' check(currency='NGN'),
 bank text not null check(bank in ('Moniepoint','Premium Trust Bank')), reference text not null,
 payer text not null, paid_on date not null, status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(), reviewed_at timestamptz, reviewed_by uuid, review_note text,
 input jsonb, result jsonb, generated_at timestamptz
);
create unique index if not exists ndt_reference_unique on twd_ndt_private.orders(lower(btrim(reference)));
create unique index if not exists ndt_one_pending on twd_ndt_private.orders(user_id) where status='pending';
alter table twd_ndt_private.orders enable row level security;
create table if not exists twd_ndt_private.settings(singleton boolean primary key default true check(singleton), checkout_enabled boolean not null default false);
insert into twd_ndt_private.settings(singleton) values(true) on conflict do nothing;
alter table twd_ndt_private.settings enable row level security;
revoke all on twd_ndt_private.settings from public,anon,authenticated;
revoke all on twd_ndt_private.orders from public,anon,authenticated;
-- Only server-controlled app_metadata or the existing trusted company-admin check is used.
create or replace function twd_ndt_private.is_admin() returns boolean language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null then return false; end if;
 if coalesce(auth.jwt()->'app_metadata'->>'role','')='ndt_admin' then return true; end if;
 if to_regprocedure('public.twd_academy_is_admin()') is not null then
   return coalesce(public.twd_academy_is_admin(),false);
 end if;
 return false;
end $$;
revoke all on function twd_ndt_private.is_admin() from public,anon,authenticated;
-- Calculation is not exposed independently. Input values are bounded and verified server-side.
create or replace function twd_ndt_private.positive(x text, upper_limit numeric) returns numeric language plpgsql immutable set search_path='' as $$
declare z numeric;
begin
 if x is null or length(x)>35 or x !~ '^[+]?[0-9]+([.][0-9]+)?([eE][+-]?[0-9]{1,2})?$' then return null; end if;
 z:=x::numeric; if z<=0 or z>upper_limit then return null; end if; return z;
exception when numeric_value_out_of_range or invalid_text_representation then return null;
end $$;
revoke all on function twd_ndt_private.positive(text,numeric) from public,anon,authenticated;
create or replace function twd_ndt_private.compute(p jsonb) returns jsonb language plpgsql set search_path='' as $$
declare d jsonb; items jsonb:='[]'::jsonb; notes text[]; a numeric[]; r numeric; m numeric; v numeric; f numeric; l numeric; t numeric; adjusted numeric; target numeric; basis text; method text; name text; raw text; part text; bad integer; n integer; invalid boolean; x numeric; shortfall numeric; total numeric:=0; min_f numeric; count_f integer:=0; flag_count integer:=0; recommendation text; distress text; project text; reportdate text;
begin
 if jsonb_typeof(p) is distinct from 'object' or octet_length(p::text)>80000 or jsonb_typeof(p->'rows') is distinct from 'array' then raise exception 'Invalid report payload'; end if;
 if jsonb_array_length(p->'rows') not between 1 and 40 then raise exception 'Enter 1 to 40 locations'; end if;
 project:=left(btrim(coalesce(p->>'project','')),160); reportdate:=left(coalesce(p->>'date',''),10);
 if project='' then raise exception 'Enter a project name'; end if;
 if reportdate !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Enter the test date'; end if;
 perform reportdate::date;
 basis:=left(btrim(coalesce(p->>'basis','')),500);
 target:=twd_ndt_private.positive(p->>'reference',300);
 if coalesce(p->>'reference','')<>'' and (target is null or basis='') then raise exception 'Reference strength requires a positive value and documented comparable basis'; end if;
 distress:=coalesce(p->>'distress','unknown'); if distress not in ('yes','no','unknown') then raise exception 'Invalid distress field'; end if;
 for d in select value from jsonb_array_elements(p->'rows') loop
  if jsonb_typeof(d)<>'object' then raise exception 'Invalid location'; end if;
  name:=left(btrim(coalesce(d->>'n','')),60); if name='' then raise exception 'Every location needs a member ID'; end if;
  if exists(select 1 from jsonb_array_elements(items) e where lower(e->>'n')=lower(name)) then raise exception 'Duplicate member ID: %',name; end if;
  method:=coalesce(d->>'method','Direct'); if method not in ('Direct','Semi-direct','Indirect') then raise exception 'Invalid transmission method'; end if;
  raw:=left(btrim(coalesce(d->>'raw','')),500);
  a:='{}'::numeric[]; notes:='{}'::text[]; r:=null;m:=null;v:=null;f:=null;invalid:=false;shortfall:=null;
  if raw<>'' then
    foreach part in array regexp_split_to_array(raw,'[[:space:],;]+') loop
      x:=twd_ndt_private.positive(part,100); if x is null then invalid:=true; else a:=array_append(a,x); end if;
    end loop;
    n:=cardinality(a);
    if invalid or n<9 or n>100 then notes:=array_append(notes,'Invalid rebound set: enter 9 to 100 valid readings within instrument range.');
    else
      select (percentile_cont(0.5) within group(order by q))::numeric into m from unnest(a) q;
      select count(*) into bad from unnest(a) q where abs(q-m)>m*0.25;
      if bad::numeric/n>0.20 then notes:=array_append(notes,'Discard rebound set: over 20% differ from the median by over 25%.');
      else r:=m; if coalesce(d->>'adj','')<>'' then adjusted:=twd_ndt_private.positive(d->>'adj',100); if adjusted is null then r:=null;notes:=array_append(notes,'Invalid adjusted rebound number.');else r:=adjusted;end if;else notes:=array_append(notes,'Verify whether orientation correction is needed.');end if; end if;
    end if;
  elsif coalesce(d->>'adj','')<>'' then notes:=array_append(notes,'Raw rebound readings required to verify adjusted value.');
  end if;
  if coalesce(d->>'f0','')<>'' then
    f:=twd_ndt_private.positive(d->>'f0',300);
    if f is null or basis='' or (raw<>'' and r is null) then f:=null;notes:=array_append(notes,'Strength estimate withheld: check value, documented correlation and rebound validity.'); end if;
  end if;
  if method='Indirect' then
    v:=twd_ndt_private.positive(d->>'iv0',10);
    if v is null then notes:=array_append(notes,'Provide indirect velocity determined from multiple distance-time spacings.');end if;
  elsif coalesce(d->>'l0','')<>'' or coalesce(d->>'t0','')<>'' then
    l:=twd_ndt_private.positive(d->>'l0',100000);t:=twd_ndt_private.positive(d->>'t0',10000000);
    if l is null or t is null then notes:=array_append(notes,'Enter positive measured path (mm) and time (microseconds).');else v:=l/t;if v>10 then v:=null;notes:=array_append(notes,'Implausible UPV: verify units and instrument.');end if;end if;
  end if;
  if method<>'Direct' and v is not null then notes:=array_append(notes,'Compare only with compatible transmission geometry.');end if;
  if f is not null then
    total:=total+f;count_f:=count_f+1;min_f:=least(min_f,f);
    if target is not null then shortfall:=greatest(0,(target-f)/target*100);if f<target then notes:=array_append(notes,'Below comparable reference strength: verify and investigate.');end if;end if;
  end if;
  if v is not null and method='Direct' and v<3 then notes:=array_append(notes,'Low direct UPV screening flag; repeat and inspect (not a code acceptance criterion).');
  elsif v is not null and method='Direct' and v<3.5 then notes:=array_append(notes,'Review comparatively low direct UPV and test conditions.');end if;
  if r is null and f is null and v is null then notes:=array_append(notes,'No usable measurements.');end if;
  if exists(select 1 from unnest(notes) q where q ~* 'invalid|discard|withheld|below comparable|low direct|no usable|implausible|provide|enter|raw rebound') then flag_count:=flag_count+1;end if;
  items:=items||jsonb_build_array(jsonb_build_object('n',name,'r',r,'median',m,'f',f,'v',v,'method',method,'short',shortfall,'raw',raw,'adj',left(coalesce(d->>'adj',''),35),'l0',left(coalesce(d->>'l0',''),35),'t0',left(coalesce(d->>'t0',''),35),'iv0',left(coalesce(d->>'iv0',''),35),'notes',to_jsonb(notes)));
 end loop;
 if not exists(select 1 from jsonb_array_elements(items) e where e->>'r' is not null or e->>'f' is not null or e->>'v' is not null) then raise exception 'No usable measurements; correct inputs before generating the report';end if;
 recommendation:=case when distress='yes' then 'Prompt qualified structural assessment. Keep people away from potentially unsafe areas.' when flag_count>0 then 'Investigate flagged locations, repeat measurements, verify calibration and consider targeted core testing with a qualified structural engineer.' else 'No automated screening flag in usable inputs. Verify test conditions, sampling, strength basis and structural capacity professionally.' end;
 return jsonb_build_object('project',project,'date',reportdate,'basis',basis,'reference',target,'distress',distress,'rows',items,'mean',case when count_f>0 then total/count_f else null end,'minimum',min_f,'flag_count',flag_count,'recommendation',recommendation,'method_version','TWD-NDT-1');
end $$;
revoke all on function twd_ndt_private.compute(jsonb) from public,anon,authenticated;
create or replace function twd_ndt_private.dispatch(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); o twd_ndt_private.orders%rowtype; result_data jsonb; admin boolean; b text; ref text; sender text; pd date; order_id uuid; note text;
begin
 if uid is null or coalesce(auth.jwt()->>'is_anonymous','false')='true' then raise exception 'Sign in required';end if;
 admin:=twd_ndt_private.is_admin();
 if p_action='status' then
 return jsonb_build_object('ready',coalesce((select checkout_enabled from twd_ndt_private.settings where singleton),false),'admin',admin,'orders',coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select id,amount,bank,reference,payer,paid_on,status,created_at,review_note,generated_at from twd_ndt_private.orders where user_id=uid order by created_at desc limit 100) q),'[]'::jsonb));
 elsif p_action='submit' then
 if not coalesce((select checkout_enabled from twd_ndt_private.settings where singleton),false) then raise exception 'Checkout not enabled';end if;
 b:=p->>'bank';ref:=btrim(p->>'reference');sender:=btrim(p->>'payer');pd:=(p->>'paid_on')::date;
 if b is null or b not in ('Moniepoint','Premium Trust Bank') or ref is null or length(ref) not between 6 and 120 or sender is null or length(sender) not between 2 and 120 or pd is null or pd>current_date then raise exception 'Invalid bank payment details';end if;
 if exists(select 1 from twd_ndt_private.orders where user_id=uid and status='approved' and result is null) then raise exception 'Use your existing approved report credit first';end if;
 insert into twd_ndt_private.orders(user_id,bank,reference,payer,paid_on) values(uid,b,ref,sender,pd) returning * into o;
 return jsonb_build_object('id',o.id,'status',o.status);
 elsif p_action='admin_list' then
 if not admin then raise exception 'Not authorized';end if;
 return coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select ord.id,ord.amount,ord.bank,ord.reference,ord.payer,ord.paid_on,ord.status,ord.created_at,ord.review_note,u.email from twd_ndt_private.orders ord join auth.users u on u.id=ord.user_id order by case when ord.status='pending' then 0 else 1 end,ord.created_at desc limit 200) q),'[]'::jsonb);
 elsif p_action='review' then
 if not admin then raise exception 'Not authorized';end if;
 order_id:=(p->>'id')::uuid;note:=btrim(p->>'note');
 if note is null or length(note) not between 3 and 500 or p->>'decision' not in ('approved','rejected') then raise exception 'Enter valid review details';end if;
 update twd_ndt_private.orders set status=p->>'decision',review_note=note,reviewed_at=now(),reviewed_by=uid where id=order_id and status='pending' returning * into o;
 if not found then raise exception 'Pending request not found';end if;return jsonb_build_object('id',o.id,'status',o.status);
 elsif p_action in ('analyse','get') then
 order_id:=(p->>'id')::uuid;
 select * into o from twd_ndt_private.orders where id=order_id and user_id=uid and status='approved' for update;
 if not found then raise exception 'Verified payment required';end if;
 if o.result is not null then
 if p_action='analyse' then raise exception 'This report credit is already used; reopen the saved report';end if;
 return o.result;end if;
 if p_action='get' then raise exception 'Report not generated yet';end if;
 result_data:=twd_ndt_private.compute(p->'input')||jsonb_build_object('report_id',o.id,'generated_at',now(),'payment_verified',true);
 update twd_ndt_private.orders set input=p->'input',result=result_data,generated_at=now() where id=o.id;
 return result_data;
 else raise exception 'Unknown operation';end if;
end $$;
revoke all on function twd_ndt_private.dispatch(text,jsonb) from public,anon,authenticated;
grant execute on function twd_ndt_private.dispatch(text,jsonb) to authenticated;
-- Public RPC is an invoker wrapper; private schema must NOT be exposed in API settings.
create or replace function public.twd_ndt_service(p_action text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$ select twd_ndt_private.dispatch(p_action,p) $$;
revoke all on function public.twd_ndt_service(text,jsonb) from public,anon,authenticated;
grant execute on function public.twd_ndt_service(text,jsonb) to authenticated;
commit;
