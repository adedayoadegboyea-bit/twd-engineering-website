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
create table if not exists twd_ndt_private.checkouts(
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id),
 input jsonb not null, created_at timestamptz not null default now(),
 submitted_order uuid unique references twd_ndt_private.orders(id)
);
alter table twd_ndt_private.checkouts add column if not exists gateway_link text;
alter table twd_ndt_private.checkouts add column if not exists gateway_started_at timestamptz;
alter table twd_ndt_private.checkouts add column if not exists gateway_transaction_id text;
create unique index if not exists ndt_gateway_transaction_unique on twd_ndt_private.checkouts(gateway_transaction_id) where gateway_transaction_id is not null;
alter table twd_ndt_private.checkouts enable row level security;
revoke all on twd_ndt_private.checkouts from public,anon,authenticated;
alter table twd_ndt_private.orders add column if not exists receipt_bytes bytea;
alter table twd_ndt_private.orders add column if not exists receipt_type text;
alter table twd_ndt_private.orders drop constraint if exists orders_bank_check;
alter table twd_ndt_private.orders add constraint orders_bank_check check(bank in ('Moniepoint','Premium Trust Bank','Flutterwave'));
create unique index if not exists ndt_reference_unique on twd_ndt_private.orders(lower(btrim(reference)));
create unique index if not exists ndt_one_pending on twd_ndt_private.orders(user_id) where status='pending';
alter table twd_ndt_private.orders enable row level security;
create table if not exists twd_ndt_private.settings(singleton boolean primary key default true check(singleton), checkout_enabled boolean not null default false);
alter table twd_ndt_private.settings add column if not exists flutterwave_enabled boolean not null default false;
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
declare d jsonb; items jsonb:='[]'::jsonb; notes text[]; a numeric[]; r numeric; m numeric; v numeric; f numeric; l numeric; t numeric; adjusted numeric; target numeric; basis text; method text; name text; raw text; part text; bad integer; n integer; invalid boolean; x numeric; shortfall numeric; total numeric:=0; min_f numeric; count_f integer:=0; flag_count integer:=0; recommendation text; distress text; project text; reportdate text; testmode text; otherkind text; otherlabel text; otherbasis text; oval numeric; ocount integer:=0; osum numeric:=0; omin numeric; omax numeric;
begin
 if jsonb_typeof(p) is distinct from 'object' or octet_length(p::text)>80000 or jsonb_typeof(p->'rows') is distinct from 'array' then raise exception 'Invalid report payload'; end if;
 if jsonb_array_length(p->'rows') not between 1 and 40 then raise exception 'Enter 1 to 40 locations'; end if;
 project:=left(btrim(coalesce(p->>'project','')),160); reportdate:=left(coalesce(p->>'date',''),10);
 if project='' then raise exception 'Enter a project name'; end if;
 if reportdate !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Enter the test date'; end if;
 perform reportdate::date;
 testmode:=coalesce(p->>'test_mode','combined');
 if testmode not in ('rebound','upv','combined','other','mixed') then raise exception 'Invalid test selection';end if;
 otherkind:=case when testmode in ('other','mixed') then coalesce(p->>'other_kind','') else '' end;
 otherlabel:=case otherkind when 'cover' then 'Concrete cover (mm)' when 'halfcell' then 'Half-cell potential (mV)' when 'resistivity' then 'Electrical resistivity (kOhm.cm)' when 'core' then 'Laboratory core compressive strength (MPa; destructive)' when 'carbonation' then 'Carbonation depth (mm; local sampling)' when 'crack' then 'Crack width (mm)' else null end;
 otherbasis:=left(btrim(coalesce(p->>'other_basis','')),500);
 if testmode in ('other','mixed') and otherlabel is null then raise exception 'Select an additional test type';end if;
 basis:=left(btrim(coalesce(p->>'basis','')),500);
 if testmode in ('upv','other') then p:=p||'{"reference":"","basis":""}'::jsonb;basis:='';end if;
 target:=twd_ndt_private.positive(p->>'reference',300);
 if coalesce(p->>'reference','')<>'' and (target is null or basis='') then raise exception 'Reference strength requires a positive value and documented comparable basis'; end if;
 distress:=coalesce(p->>'distress','unknown'); if distress not in ('yes','no','unknown') then raise exception 'Invalid distress field'; end if;
 for d in select value from jsonb_array_elements(p->'rows') loop
  if jsonb_typeof(d)<>'object' then raise exception 'Invalid location'; end if;
  if testmode in ('upv','other') then d:=d||'{"raw":"","adj":"","f0":""}'::jsonb;end if;
  if testmode in ('rebound','other') then d:=d||'{"l0":"","t0":"","iv0":"","method":"Direct"}'::jsonb;end if;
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
  oval:=null;
  if otherkind<>'' and coalesce(d->>'other','')<>'' then
   if otherbasis='' or length(d->>'other')>35 or d->>'other' !~ '^[+-]?[0-9]+([.][0-9]+)?([eE][+-]?[0-9]{1,2})?$' then notes:=array_append(notes,'Invalid additional test value or missing documented test conditions.');
   else
    begin
     oval:=(d->>'other')::numeric;
     if abs(oval)>1000000 or (otherkind<>'halfcell' and oval<0) or (otherkind in ('core','resistivity') and oval<=0) then oval:=null;notes:=array_append(notes,'Invalid additional test value for selected method.');end if;
    exception when numeric_value_out_of_range or invalid_text_representation then oval:=null;notes:=array_append(notes,'Invalid additional test value.');end;
   end if;
   if oval is not null then ocount:=ocount+1;osum:=osum+oval;omin:=least(omin,oval);omax:=greatest(omax,oval);notes:=array_append(notes,'Additional test value reported descriptively; engineering interpretation requires method-specific evidence.');end if;
  end if;
  if r is null and f is null and v is null and oval is null then notes:=array_append(notes,'No usable measurements.');end if;
  if exists(select 1 from unnest(notes) q where q ~* 'invalid|discard|withheld|below comparable|low direct|no usable|implausible|provide|enter|raw rebound') then flag_count:=flag_count+1;end if;
  items:=items||jsonb_build_array(jsonb_build_object('n',name,'r',r,'median',m,'f',f,'v',v,'method',method,'short',shortfall,'raw',raw,'adj',left(coalesce(d->>'adj',''),35),'l0',left(coalesce(d->>'l0',''),35),'t0',left(coalesce(d->>'t0',''),35),'iv0',left(coalesce(d->>'iv0',''),35),'other',oval,'notes',to_jsonb(notes)));
 end loop;
 if not exists(select 1 from jsonb_array_elements(items) e where e->>'r' is not null or e->>'f' is not null or e->>'v' is not null or e->>'other' is not null) then raise exception 'No usable measurements; correct inputs before generating the report';end if;
 recommendation:=case when distress='yes' then 'Prompt qualified structural assessment. Keep people away from potentially unsafe areas.' when flag_count>0 then 'Investigate flagged locations, repeat measurements, verify calibration and consider targeted core testing with a qualified structural engineer.' else 'No automated screening flag in usable inputs. Verify test conditions, sampling, strength basis and structural capacity professionally.' end;
 if testmode='other' then recommendation:=case when distress='yes' then 'Prompt qualified structural assessment. Keep people away from potentially unsafe areas.' else 'Review the additional test measurements against the documented test procedure and applicable project criteria with a qualified engineer.' end;end if;
 if ocount>0 then recommendation:=recommendation||' Additional test values are descriptive only; check instrument calibration, test conditions and applicable criteria with a qualified engineer.';end if;
 return jsonb_build_object('test_mode',testmode,'other_kind',nullif(otherkind,''),'other_label',otherlabel,'other_basis',otherbasis,'other_mean',case when ocount>0 then osum/ocount else null end,'other_min',omin,'other_max',omax,'project',project,'date',reportdate,'basis',basis,'reference',target,'distress',distress,'rows',items,'mean',case when count_f>0 then total/count_f else null end,'minimum',min_f,'flag_count',flag_count,'recommendation',recommendation,'method_version','TWD-NDT-2');
end $$;
revoke all on function twd_ndt_private.compute(jsonb) from public,anon,authenticated;
create or replace function twd_ndt_private.dispatch(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); o twd_ndt_private.orders%rowtype; result_data jsonb; admin boolean; b text; ref text; sender text; pd date; order_id uuid; note text; receipt bytea; mime text; checkout twd_ndt_private.checkouts%rowtype; enabled boolean;
begin
 if uid is null or coalesce(auth.jwt()->>'is_anonymous','false')='true' or not exists(select 1 from auth.users where id=uid and email_confirmed_at is not null) then raise exception 'Verified sign-in required';end if;
 admin:=twd_ndt_private.is_admin();
 enabled:=coalesce((select checkout_enabled from twd_ndt_private.settings where singleton),false);
 -- A new checkout requires the transaction-email workflow as well as bank verification.
 if to_regclass('twd_payment_private.settings') is null then enabled:=false; else enabled:=enabled and coalesce((select email_enabled from twd_payment_private.settings where singleton),false); end if;
 if p_action='status' then
 return jsonb_build_object('ready',enabled,'version',3,'test_modes_version',2,'flutterwave',coalesce((select flutterwave_enabled from twd_ndt_private.settings where singleton),false),'online_checkout',(select id from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null order by gateway_started_at desc limit 1),'admin',admin,'orders',coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select id,amount,bank,reference,payer,paid_on,status,created_at,review_note,generated_at from twd_ndt_private.orders where user_id=uid order by created_at desc limit 100) q),'[]'::jsonb));
 elsif p_action='validate' then
 perform twd_ndt_private.compute(p->'input');
 return jsonb_build_object('valid',true);
 elsif p_action='prepare' then
 if not enabled then raise exception 'Checkout not enabled';end if;
 -- Serialize payment creation per authenticated account.
 perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
 if exists(select 1 from twd_ndt_private.orders where user_id=uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Existing payment or credit: refresh your account before paying';end if;
 if exists(select 1 from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve existing online checkout before starting another payment';end if;
 perform twd_ndt_private.compute(p->'input');
 select * into checkout from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and input=p->'input' order by created_at desc limit 1;
 if not found then
   insert into twd_ndt_private.checkouts(user_id,input) values(uid,p->'input') returning * into checkout;
 end if;
 return jsonb_build_object('id',checkout.id,'amount',20000,'currency','NGN','project',checkout.input->>'project','flutterwave',coalesce((select flutterwave_enabled from twd_ndt_private.settings where singleton),false),'recipient','TW&D ENGINEERING CONSULT & SERVICES LTD','accounts',jsonb_build_array(jsonb_build_object('bank','Moniepoint','number','6365401118'),jsonb_build_object('bank','Premium Trust Bank','number','0040278142')));
 elsif p_action='guide' then
 if not exists(select 1 from twd_ndt_private.orders where user_id=uid and status='approved' and result is not null) then raise exception 'Verified report required';end if;
 return jsonb_build_object('text',$guide$TW&D TECHNICAL GUIDE — PAID REPORT COMPANION

1. Rebound hammer: Check hammer model, calibration, surface and orientation. Use at least nine valid readings. Example: 34, 36, 38, 35, 36, 37, 34, 38, 36. Sorted: 34, 34, 35, 36, 36, 36, 37, 38, 38. Median R = 36. Discard the set if more than 20% differ from the median by more than 25%. Apply the instrument's orientation correction. R is dimensionless; strength requires a suitable documented correlation.

2. Direct UPV: Path length 300 mm, transit time 75 microseconds. V = 300/75 = 4.00 km/s. For indirect transmission determine velocity from multiple spacings using the distance-time slope. Consider moisture, reinforcement, coupling and geometry.

3. Strength: An independently correlated estimate of 18 MPa against a comparable reference of 25 MPa gives (25-18)/25 x 100 = 28% shortfall. For illustrative estimates 30, 28, 18, 33, 25, 29 MPa, the descriptive mean is 163/6 = 27.17 MPa. This is not characteristic in-situ strength.

4. Graphs: Member IDs on X-axis and estimated strength or UPV on Y-axis. Add a comparable strength reference line; use a scatter chart to explore UPV versus correlated strength. Association is not a calibrated SONREB model.

5. Follow-up: Repeat questionable readings, inspect flagged locations, verify reinforcement and calibration, consider targeted cores and obtain a structural engineer's assessment. Significant distress requires prompt professional attention and keeping people away from potentially unsafe areas.

References: BS EN 12504-2:2021, BS EN 12504-4:2021, BS EN 13791:2019 and BS EN 12504-1. This guide is educational; the paid analysis is not a structural safety certificate.$guide$);
 elsif p_action='receipt' then
 if not admin then raise exception 'Not authorized';end if;
 select * into o from twd_ndt_private.orders where id=(p->>'id')::uuid;
 if not found or o.receipt_bytes is null then raise exception 'Receipt unavailable';end if;
 return jsonb_build_object('type',o.receipt_type,'base64',encode(o.receipt_bytes,'base64'));
 elsif p_action='submit' then
 perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
 select * into checkout from twd_ndt_private.checkouts where id=(p->>'checkout_id')::uuid and user_id=uid for update;
 if not found then raise exception 'Prepare your analysis checkout first';end if;
 if checkout.gateway_started_at is not null and checkout.submitted_order is null then raise exception 'Online checkout already started. Verify the Flutterwave transaction or contact TW&D before using another payment method.';end if;
 if checkout.submitted_order is not null then
   select * into o from twd_ndt_private.orders where id=checkout.submitted_order and user_id=uid;
   return jsonb_build_object('id',o.id,'status',o.status);
 end if;
 if exists(select 1 from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve existing online checkout before submitting a bank transfer';end if;
 -- A previously issued checkout may still be submitted if new checkout is paused.
 b:=p->>'bank';ref:=btrim(p->>'reference');sender:=btrim(p->>'payer');pd:=(p->>'paid_on')::date;
 if b is null or b not in ('Moniepoint','Premium Trust Bank') or ref is null or length(ref) not between 6 and 120 or sender is null or length(sender) not between 2 and 120 or pd is null or pd>current_date then raise exception 'Invalid bank payment details';end if;
 if exists(select 1 from twd_ndt_private.orders where user_id=uid and status='approved' and result is null) then raise exception 'Use your existing approved report credit first';end if;
 perform twd_ndt_private.compute(checkout.input);
 mime:=p->>'receipt_type';
 if mime is null or mime not in ('image/jpeg','image/png','application/pdf') or coalesce(length(p->>'receipt_base64'),0) not between 12 and 2796304 then raise exception 'Attach a JPEG, PNG or PDF receipt up to 2 MB';end if;
 receipt:=decode(p->>'receipt_base64','base64');
 if octet_length(receipt)>2097152 or not ((mime='image/jpeg' and substring(receipt from 1 for 3)=decode('ffd8ff','hex')) or (mime='image/png' and substring(receipt from 1 for 8)=decode('89504e470d0a1a0a','hex')) or (mime='application/pdf' and substring(receipt from 1 for 5)=decode('255044462d','hex'))) then raise exception 'Invalid receipt file';end if;
 insert into twd_ndt_private.orders(user_id,bank,reference,payer,paid_on,input,receipt_bytes,receipt_type) values(uid,b,ref,sender,pd,checkout.input,receipt,mime) returning * into o;
 update twd_ndt_private.checkouts set submitted_order=o.id where id=checkout.id;
 return jsonb_build_object('id',o.id,'status',o.status);
 elsif p_action='admin_summary' then
 if not admin then raise exception 'Not authorized';end if;
 return (select jsonb_build_object('pending',count(*) filter(where status='pending'),'approved',count(*) filter(where status='approved'),'rejected',count(*) filter(where status='rejected'),'verified_revenue',coalesce(sum(amount) filter(where status='approved'),0)) from twd_ndt_private.orders);
 elsif p_action='admin_detail' then
 if not admin then raise exception 'Not authorized';end if;
 select * into o from twd_ndt_private.orders where id=(p->>'id')::uuid;
 if not found then raise exception 'Payment not found';end if;
 return jsonb_build_object('id',o.id,'amount',o.amount,'bank',o.bank,'reference',o.reference,'payer',o.payer,'paid_on',o.paid_on,'status',o.status,'review_note',o.review_note,'email',(select email from auth.users where id=o.user_id),'has_receipt',o.receipt_bytes is not null);
 elsif p_action='admin_list' then
 if not admin then raise exception 'Not authorized';end if;
 return coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select ord.id,ord.amount,ord.bank,ord.reference,ord.payer,ord.paid_on,ord.status,ord.created_at,ord.review_note,(ord.receipt_bytes is not null) as has_receipt,u.email from twd_ndt_private.orders ord join auth.users u on u.id=ord.user_id order by case when ord.status='pending' then 0 else 1 end,ord.created_at desc limit 200) q),'[]'::jsonb);
 elsif p_action='review' then
 if not admin then raise exception 'Not authorized';end if;
 order_id:=(p->>'id')::uuid;note:=btrim(p->>'note');
 if note is null or length(note) not between 3 and 500 or coalesce(p->>'decision','') not in ('approved','rejected') then raise exception 'Enter valid review details';end if;
 if p->>'decision'='approved' and (p->>'confirm_credit' is distinct from 'true' or p->>'confirmed_amount' is distinct from '20000') then raise exception 'Confirm actual NGN 20,000 credit';end if;
 update twd_ndt_private.orders set status=p->>'decision',review_note=note,reviewed_at=now(),reviewed_by=uid where id=order_id and status='pending' returning * into o;
 if not found then raise exception 'Pending request not found';end if;
 if o.status='approved' and o.input is not null then
 result_data:=twd_ndt_private.compute(o.input)||jsonb_build_object('report_id',o.id,'generated_at',now(),'payment_verified',true);
 update twd_ndt_private.orders set result=result_data,generated_at=now() where id=o.id;
 end if;
 return jsonb_build_object('id',o.id,'status',o.status);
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
-- Only the trusted edge function (service_role) can bind provider payments to an order.
create or replace function twd_ndt_private.gateway(p_action text,p_uid uuid,p_checkout uuid,p_data jsonb default '{}'::jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare c twd_ndt_private.checkouts%rowtype; o twd_ndt_private.orders%rowtype; r jsonb; email text; tx text; link text; allowed boolean;
begin
 if p_uid is null then raise exception 'Missing authenticated user';end if;
 perform pg_advisory_xact_lock(hashtextextended(p_uid::text,0));
 select * into c from twd_ndt_private.checkouts where id=p_checkout and user_id=p_uid for update;
 if not found then raise exception 'Checkout not found';end if;
 select u.email into email from auth.users u where u.id=p_uid;
 if email is null then raise exception 'Account email missing';end if;
 if p_action='start' then
   if c.submitted_order is not null then raise exception 'Checkout already submitted; view payment status';end if;
   if exists(select 1 from twd_ndt_private.checkouts where user_id=p_uid and id<>c.id and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve the existing online checkout first';end if;
   select checkout_enabled and flutterwave_enabled into allowed from twd_ndt_private.settings where singleton;
   if allowed is distinct from true then raise exception 'Hosted payment disabled';end if;
   if exists(select 1 from twd_ndt_private.orders where user_id=p_uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Existing pending payment or credit';end if;
   if c.gateway_started_at is not null and c.gateway_link is null and c.gateway_started_at>now()-interval '90 seconds' then raise exception 'Checkout is being prepared; wait briefly and retry';end if;
   if c.gateway_link is null then update twd_ndt_private.checkouts set gateway_started_at=now() where id=c.id;end if;
   return jsonb_build_object('id',c.id,'reference','TWD-NDT-'||c.id::text,'amount',20000,'currency','NGN','email',email,'link',c.gateway_link);
 elsif p_action='save_link' then
   link:=p_data->>'link';if link is null or link not like 'https://checkout.flutterwave.com/%' then raise exception 'Invalid payment link';end if;
   update twd_ndt_private.checkouts set gateway_link=coalesce(gateway_link,link) where id=c.id returning * into c;
   return jsonb_build_object('link',c.gateway_link);
 elsif p_action='verify_info' then
   if c.gateway_started_at is null then raise exception 'Hosted checkout has not started';end if;
   return jsonb_build_object('reference','TWD-NDT-'||c.id::text,'amount',20000,'currency','NGN','email',email);
 elsif p_action='complete' then
   tx:=p_data->>'transaction_id';
   if c.gateway_started_at is null or tx is null or tx !~ '^[0-9]{1,30}$' or p_data->>'reference' is distinct from 'TWD-NDT-'||c.id::text then raise exception 'Invalid verified transaction';end if;
   if c.submitted_order is not null then
     select * into o from twd_ndt_private.orders where id=c.submitted_order and user_id=p_uid;
     if c.gateway_transaction_id=tx and o.bank='Flutterwave' and o.status='approved' then return jsonb_build_object('id',o.id,'status',o.status);end if;
     raise exception 'Payment needs reconciliation: this checkout already has another payment. Contact TW&D; do not pay again.';
   end if;
   if exists(select 1 from twd_ndt_private.orders where user_id=p_uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Another payment requires reconciliation. Contact TW&D; do not pay again.';end if;
   insert into twd_ndt_private.orders(user_id,bank,reference,payer,paid_on,status,reviewed_at,review_note,input)
   values(p_uid,'Flutterwave','FLW-'||tx,email,current_date,'approved',now(),'Verified directly with Flutterwave API',c.input) returning * into o;
   r:=twd_ndt_private.compute(c.input)||jsonb_build_object('report_id',o.id,'generated_at',now(),'payment_verified',true);
   update twd_ndt_private.orders set result=r,generated_at=now() where id=o.id;
   update twd_ndt_private.checkouts set submitted_order=o.id,gateway_transaction_id=tx where id=c.id;
   return jsonb_build_object('id',o.id,'status','approved');
 else raise exception 'Unknown gateway action';end if;
end $$;
revoke all on function twd_ndt_private.gateway(text,uuid,uuid,jsonb) from public,anon,authenticated;
grant usage on schema twd_ndt_private to service_role;
grant execute on function twd_ndt_private.gateway(text,uuid,uuid,jsonb) to service_role;
create or replace function public.twd_ndt_gateway(p_action text,p_uid uuid,p_checkout uuid,p_data jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_ndt_private.gateway(p_action,p_uid,p_checkout,p_data)$$;
revoke all on function public.twd_ndt_gateway(text,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.twd_ndt_gateway(text,uuid,uuid,jsonb) to service_role;
commit;
 then notes:=array_append(notes,'Invalid additional test value or missing documented test conditions.');
   else
    begin
     oval:=(d->>'other')::numeric;
     if abs(oval)>1000000 or (otherkind<>'halfcell' and oval<0) or (otherkind in ('core','resistivity') and oval<=0) then oval:=null;notes:=array_append(notes,'Invalid additional test value for selected method.');end if;
    exception when numeric_value_out_of_range or invalid_text_representation then oval:=null;notes:=array_append(notes,'Invalid additional test value.');end;
   end if;
   if oval is not null then ocount:=ocount+1;osum:=osum+oval;omin:=least(omin,oval);omax:=greatest(omax,oval);notes:=array_append(notes,'Additional test value reported descriptively; engineering interpretation requires method-specific evidence.');end if;
  end if;
  if r is null and f is null and v is null and oval is null then notes:=array_append(notes,'No usable measurements.');end if;
  if exists(select 1 from unnest(notes) q where q ~* 'invalid|discard|withheld|below comparable|low direct|no usable|implausible|provide|enter|raw rebound') then flag_count:=flag_count+1;end if;
  items:=items||jsonb_build_array(jsonb_build_object('n',name,'r',r,'median',m,'f',f,'v',v,'method',method,'short',shortfall,'raw',raw,'adj',left(coalesce(d->>'adj',''),35),'l0',left(coalesce(d->>'l0',''),35),'t0',left(coalesce(d->>'t0',''),35),'iv0',left(coalesce(d->>'iv0',''),35),'notes',to_jsonb(notes)));
 end loop;
 if not exists(select 1 from jsonb_array_elements(items) e where e->>'r' is not null or e->>'f' is not null or e->>'v' is not null) then raise exception 'No usable measurements; correct inputs before generating the report';end if;
 recommendation:=case when distress='yes' then 'Prompt qualified structural assessment. Keep people away from potentially unsafe areas.' when flag_count>0 then 'Investigate flagged locations, repeat measurements, verify calibration and consider targeted core testing with a qualified structural engineer.' else 'No automated screening flag in usable inputs. Verify test conditions, sampling, strength basis and structural capacity professionally.' end;
 return jsonb_build_object('project',project,'date',reportdate,'basis',basis,'reference',target,'distress',distress,'rows',items,'mean',case when count_f>0 then total/count_f else null end,'minimum',min_f,'flag_count',flag_count,'recommendation',recommendation,'method_version','TWD-NDT-1');
end $$;
revoke all on function twd_ndt_private.compute(jsonb) from public,anon,authenticated;
create or replace function twd_ndt_private.dispatch(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); o twd_ndt_private.orders%rowtype; result_data jsonb; admin boolean; b text; ref text; sender text; pd date; order_id uuid; note text; receipt bytea; mime text; checkout twd_ndt_private.checkouts%rowtype; enabled boolean;
begin
 if uid is null or coalesce(auth.jwt()->>'is_anonymous','false')='true' or not exists(select 1 from auth.users where id=uid and email_confirmed_at is not null) then raise exception 'Verified sign-in required';end if;
 admin:=twd_ndt_private.is_admin();
 enabled:=coalesce((select checkout_enabled from twd_ndt_private.settings where singleton),false);
 -- A new checkout requires the transaction-email workflow as well as bank verification.
 if to_regclass('twd_payment_private.settings') is null then enabled:=false; else enabled:=enabled and coalesce((select email_enabled from twd_payment_private.settings where singleton),false); end if;
 if p_action='status' then
 return jsonb_build_object('ready',enabled,'version',3,'flutterwave',coalesce((select flutterwave_enabled from twd_ndt_private.settings where singleton),false),'online_checkout',(select id from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null order by gateway_started_at desc limit 1),'admin',admin,'orders',coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select id,amount,bank,reference,payer,paid_on,status,created_at,review_note,generated_at from twd_ndt_private.orders where user_id=uid order by created_at desc limit 100) q),'[]'::jsonb));
 elsif p_action='validate' then
 perform twd_ndt_private.compute(p->'input');
 return jsonb_build_object('valid',true);
 elsif p_action='prepare' then
 if not enabled then raise exception 'Checkout not enabled';end if;
 -- Serialize payment creation per authenticated account.
 perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
 if exists(select 1 from twd_ndt_private.orders where user_id=uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Existing payment or credit: refresh your account before paying';end if;
 if exists(select 1 from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve existing online checkout before starting another payment';end if;
 perform twd_ndt_private.compute(p->'input');
 select * into checkout from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and input=p->'input' order by created_at desc limit 1;
 if not found then
   insert into twd_ndt_private.checkouts(user_id,input) values(uid,p->'input') returning * into checkout;
 end if;
 return jsonb_build_object('id',checkout.id,'amount',20000,'currency','NGN','project',checkout.input->>'project','flutterwave',coalesce((select flutterwave_enabled from twd_ndt_private.settings where singleton),false),'recipient','TW&D ENGINEERING CONSULT & SERVICES LTD','accounts',jsonb_build_array(jsonb_build_object('bank','Moniepoint','number','6365401118'),jsonb_build_object('bank','Premium Trust Bank','number','0040278142')));
 elsif p_action='guide' then
 if not exists(select 1 from twd_ndt_private.orders where user_id=uid and status='approved' and result is not null) then raise exception 'Verified report required';end if;
 return jsonb_build_object('text',$guide$TW&D TECHNICAL GUIDE — PAID REPORT COMPANION

1. Rebound hammer: Check hammer model, calibration, surface and orientation. Use at least nine valid readings. Example: 34, 36, 38, 35, 36, 37, 34, 38, 36. Sorted: 34, 34, 35, 36, 36, 36, 37, 38, 38. Median R = 36. Discard the set if more than 20% differ from the median by more than 25%. Apply the instrument's orientation correction. R is dimensionless; strength requires a suitable documented correlation.

2. Direct UPV: Path length 300 mm, transit time 75 microseconds. V = 300/75 = 4.00 km/s. For indirect transmission determine velocity from multiple spacings using the distance-time slope. Consider moisture, reinforcement, coupling and geometry.

3. Strength: An independently correlated estimate of 18 MPa against a comparable reference of 25 MPa gives (25-18)/25 x 100 = 28% shortfall. For illustrative estimates 30, 28, 18, 33, 25, 29 MPa, the descriptive mean is 163/6 = 27.17 MPa. This is not characteristic in-situ strength.

4. Graphs: Member IDs on X-axis and estimated strength or UPV on Y-axis. Add a comparable strength reference line; use a scatter chart to explore UPV versus correlated strength. Association is not a calibrated SONREB model.

5. Follow-up: Repeat questionable readings, inspect flagged locations, verify reinforcement and calibration, consider targeted cores and obtain a structural engineer's assessment. Significant distress requires prompt professional attention and keeping people away from potentially unsafe areas.

References: BS EN 12504-2:2021, BS EN 12504-4:2021, BS EN 13791:2019 and BS EN 12504-1. This guide is educational; the paid analysis is not a structural safety certificate.$guide$);
 elsif p_action='receipt' then
 if not admin then raise exception 'Not authorized';end if;
 select * into o from twd_ndt_private.orders where id=(p->>'id')::uuid;
 if not found or o.receipt_bytes is null then raise exception 'Receipt unavailable';end if;
 return jsonb_build_object('type',o.receipt_type,'base64',encode(o.receipt_bytes,'base64'));
 elsif p_action='submit' then
 perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
 select * into checkout from twd_ndt_private.checkouts where id=(p->>'checkout_id')::uuid and user_id=uid for update;
 if not found then raise exception 'Prepare your analysis checkout first';end if;
 if checkout.gateway_started_at is not null and checkout.submitted_order is null then raise exception 'Online checkout already started. Verify the Flutterwave transaction or contact TW&D before using another payment method.';end if;
 if checkout.submitted_order is not null then
   select * into o from twd_ndt_private.orders where id=checkout.submitted_order and user_id=uid;
   return jsonb_build_object('id',o.id,'status',o.status);
 end if;
 if exists(select 1 from twd_ndt_private.checkouts where user_id=uid and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve existing online checkout before submitting a bank transfer';end if;
 -- A previously issued checkout may still be submitted if new checkout is paused.
 b:=p->>'bank';ref:=btrim(p->>'reference');sender:=btrim(p->>'payer');pd:=(p->>'paid_on')::date;
 if b is null or b not in ('Moniepoint','Premium Trust Bank') or ref is null or length(ref) not between 6 and 120 or sender is null or length(sender) not between 2 and 120 or pd is null or pd>current_date then raise exception 'Invalid bank payment details';end if;
 if exists(select 1 from twd_ndt_private.orders where user_id=uid and status='approved' and result is null) then raise exception 'Use your existing approved report credit first';end if;
 perform twd_ndt_private.compute(checkout.input);
 mime:=p->>'receipt_type';
 if mime is null or mime not in ('image/jpeg','image/png','application/pdf') or coalesce(length(p->>'receipt_base64'),0) not between 12 and 2796304 then raise exception 'Attach a JPEG, PNG or PDF receipt up to 2 MB';end if;
 receipt:=decode(p->>'receipt_base64','base64');
 if octet_length(receipt)>2097152 or not ((mime='image/jpeg' and substring(receipt from 1 for 3)=decode('ffd8ff','hex')) or (mime='image/png' and substring(receipt from 1 for 8)=decode('89504e470d0a1a0a','hex')) or (mime='application/pdf' and substring(receipt from 1 for 5)=decode('255044462d','hex'))) then raise exception 'Invalid receipt file';end if;
 insert into twd_ndt_private.orders(user_id,bank,reference,payer,paid_on,input,receipt_bytes,receipt_type) values(uid,b,ref,sender,pd,checkout.input,receipt,mime) returning * into o;
 update twd_ndt_private.checkouts set submitted_order=o.id where id=checkout.id;
 return jsonb_build_object('id',o.id,'status',o.status);
 elsif p_action='admin_summary' then
 if not admin then raise exception 'Not authorized';end if;
 return (select jsonb_build_object('pending',count(*) filter(where status='pending'),'approved',count(*) filter(where status='approved'),'rejected',count(*) filter(where status='rejected'),'verified_revenue',coalesce(sum(amount) filter(where status='approved'),0)) from twd_ndt_private.orders);
 elsif p_action='admin_detail' then
 if not admin then raise exception 'Not authorized';end if;
 select * into o from twd_ndt_private.orders where id=(p->>'id')::uuid;
 if not found then raise exception 'Payment not found';end if;
 return jsonb_build_object('id',o.id,'amount',o.amount,'bank',o.bank,'reference',o.reference,'payer',o.payer,'paid_on',o.paid_on,'status',o.status,'review_note',o.review_note,'email',(select email from auth.users where id=o.user_id),'has_receipt',o.receipt_bytes is not null);
 elsif p_action='admin_list' then
 if not admin then raise exception 'Not authorized';end if;
 return coalesce((select jsonb_agg(to_jsonb(q) order by q.created_at desc) from (select ord.id,ord.amount,ord.bank,ord.reference,ord.payer,ord.paid_on,ord.status,ord.created_at,ord.review_note,(ord.receipt_bytes is not null) as has_receipt,u.email from twd_ndt_private.orders ord join auth.users u on u.id=ord.user_id order by case when ord.status='pending' then 0 else 1 end,ord.created_at desc limit 200) q),'[]'::jsonb);
 elsif p_action='review' then
 if not admin then raise exception 'Not authorized';end if;
 order_id:=(p->>'id')::uuid;note:=btrim(p->>'note');
 if note is null or length(note) not between 3 and 500 or coalesce(p->>'decision','') not in ('approved','rejected') then raise exception 'Enter valid review details';end if;
 if p->>'decision'='approved' and (p->>'confirm_credit' is distinct from 'true' or p->>'confirmed_amount' is distinct from '20000') then raise exception 'Confirm actual NGN 20,000 credit';end if;
 update twd_ndt_private.orders set status=p->>'decision',review_note=note,reviewed_at=now(),reviewed_by=uid where id=order_id and status='pending' returning * into o;
 if not found then raise exception 'Pending request not found';end if;
 if o.status='approved' and o.input is not null then
 result_data:=twd_ndt_private.compute(o.input)||jsonb_build_object('report_id',o.id,'generated_at',now(),'payment_verified',true);
 update twd_ndt_private.orders set result=result_data,generated_at=now() where id=o.id;
 end if;
 return jsonb_build_object('id',o.id,'status',o.status);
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
-- Only the trusted edge function (service_role) can bind provider payments to an order.
create or replace function twd_ndt_private.gateway(p_action text,p_uid uuid,p_checkout uuid,p_data jsonb default '{}'::jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare c twd_ndt_private.checkouts%rowtype; o twd_ndt_private.orders%rowtype; r jsonb; email text; tx text; link text; allowed boolean;
begin
 if p_uid is null then raise exception 'Missing authenticated user';end if;
 perform pg_advisory_xact_lock(hashtextextended(p_uid::text,0));
 select * into c from twd_ndt_private.checkouts where id=p_checkout and user_id=p_uid for update;
 if not found then raise exception 'Checkout not found';end if;
 select u.email into email from auth.users u where u.id=p_uid;
 if email is null then raise exception 'Account email missing';end if;
 if p_action='start' then
   if c.submitted_order is not null then raise exception 'Checkout already submitted; view payment status';end if;
   if exists(select 1 from twd_ndt_private.checkouts where user_id=p_uid and id<>c.id and submitted_order is null and gateway_started_at is not null) then raise exception 'Resolve the existing online checkout first';end if;
   select checkout_enabled and flutterwave_enabled into allowed from twd_ndt_private.settings where singleton;
   if allowed is distinct from true then raise exception 'Hosted payment disabled';end if;
   if exists(select 1 from twd_ndt_private.orders where user_id=p_uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Existing pending payment or credit';end if;
   if c.gateway_started_at is not null and c.gateway_link is null and c.gateway_started_at>now()-interval '90 seconds' then raise exception 'Checkout is being prepared; wait briefly and retry';end if;
   if c.gateway_link is null then update twd_ndt_private.checkouts set gateway_started_at=now() where id=c.id;end if;
   return jsonb_build_object('id',c.id,'reference','TWD-NDT-'||c.id::text,'amount',20000,'currency','NGN','email',email,'link',c.gateway_link);
 elsif p_action='save_link' then
   link:=p_data->>'link';if link is null or link not like 'https://checkout.flutterwave.com/%' then raise exception 'Invalid payment link';end if;
   update twd_ndt_private.checkouts set gateway_link=coalesce(gateway_link,link) where id=c.id returning * into c;
   return jsonb_build_object('link',c.gateway_link);
 elsif p_action='verify_info' then
   if c.gateway_started_at is null then raise exception 'Hosted checkout has not started';end if;
   return jsonb_build_object('reference','TWD-NDT-'||c.id::text,'amount',20000,'currency','NGN','email',email);
 elsif p_action='complete' then
   tx:=p_data->>'transaction_id';
   if c.gateway_started_at is null or tx is null or tx !~ '^[0-9]{1,30}$' or p_data->>'reference' is distinct from 'TWD-NDT-'||c.id::text then raise exception 'Invalid verified transaction';end if;
   if c.submitted_order is not null then
     select * into o from twd_ndt_private.orders where id=c.submitted_order and user_id=p_uid;
     if c.gateway_transaction_id=tx and o.bank='Flutterwave' and o.status='approved' then return jsonb_build_object('id',o.id,'status',o.status);end if;
     raise exception 'Payment needs reconciliation: this checkout already has another payment. Contact TW&D; do not pay again.';
   end if;
   if exists(select 1 from twd_ndt_private.orders where user_id=p_uid and (status='pending' or (status='approved' and result is null))) then raise exception 'Another payment requires reconciliation. Contact TW&D; do not pay again.';end if;
   insert into twd_ndt_private.orders(user_id,bank,reference,payer,paid_on,status,reviewed_at,review_note,input)
   values(p_uid,'Flutterwave','FLW-'||tx,email,current_date,'approved',now(),'Verified directly with Flutterwave API',c.input) returning * into o;
   r:=twd_ndt_private.compute(c.input)||jsonb_build_object('report_id',o.id,'generated_at',now(),'payment_verified',true);
   update twd_ndt_private.orders set result=r,generated_at=now() where id=o.id;
   update twd_ndt_private.checkouts set submitted_order=o.id,gateway_transaction_id=tx where id=c.id;
   return jsonb_build_object('id',o.id,'status','approved');
 else raise exception 'Unknown gateway action';end if;
end $$;
revoke all on function twd_ndt_private.gateway(text,uuid,uuid,jsonb) from public,anon,authenticated;
grant usage on schema twd_ndt_private to service_role;
grant execute on function twd_ndt_private.gateway(text,uuid,uuid,jsonb) to service_role;
create or replace function public.twd_ndt_gateway(p_action text,p_uid uuid,p_checkout uuid,p_data jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_ndt_private.gateway(p_action,p_uid,p_checkout,p_data)$$;
revoke all on function public.twd_ndt_gateway(text,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.twd_ndt_gateway(text,uuid,uuid,jsonb) to service_role;
commit;
