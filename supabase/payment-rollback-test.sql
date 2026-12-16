-- Synthetic payment flow test. All rows, settings and queued notifications are rolled back.
-- No funds move, no email is sent, and no customer's access is changed.
begin;
do $test$
declare
 customer uuid:=gen_random_uuid(); stranger uuid:=gen_random_uuid(); reviewer uuid:=gen_random_uuid();
 fixture jsonb:='{"project":"ROLLBACK TEST ONLY","date":"2026-01-01","reference":"25","basis":"Synthetic calibration","distress":"no","rows":[{"n":"C1","raw":"34,36,38,35,36,37,34,38,36","f0":"18","l0":"300","t0":"75","method":"Direct"}]}'::jsonb;
 checkout jsonb; payment jsonb; report jsonb; result jsonb; pay_id uuid; ac_id uuid;
 ref text:='TEST-'||gen_random_uuid()::text;
 receipt text:=encode(convert_to(E'%PDF-1.4\nSYNTHETIC TEST ONLY\n%%EOF','UTF8'),'base64');
begin
 insert into auth.users(id,email,email_confirmed_at,aud,role,raw_app_meta_data,raw_user_meta_data)
 values (customer,'payment-test-'||customer||'@example.invalid',now(),'authenticated','authenticated','{}','{"full_name":"Synthetic test customer"}'),
 (stranger,'payment-test-'||stranger||'@example.invalid',now(),'authenticated','authenticated','{}','{"full_name":"Synthetic unrelated customer"}'),
 (reviewer,'payment-test-'||reviewer||'@example.invalid',now(),'authenticated','authenticated','{"role":"ndt_admin"}','{"full_name":"Synthetic test administrator"}');
 insert into public.twd_academy_admins(user_id) values(reviewer) on conflict do nothing;
 update twd_payment_private.settings set email_enabled=true where singleton;
 update twd_ndt_private.settings set checkout_enabled=true where singleton;
 perform set_config('request.jwt.claim.sub',customer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',customer,'role','authenticated','app_metadata','{}'::jsonb)::text,true);
 execute 'set local role authenticated';
 checkout:=public.twd_ndt_service('prepare',jsonb_build_object('input',fixture));
 if checkout->>'amount' is distinct from '20000' or jsonb_array_length(checkout->'accounts')<>2 then raise exception 'Incorrect NDT checkout';end if;
 payment:=public.twd_ndt_service('submit',jsonb_build_object('checkout_id',checkout->>'id','bank','Moniepoint','reference',ref,'payer','Synthetic customer','paid_on',current_date,'receipt_type','application/pdf','receipt_base64',receipt));
 pay_id:=(payment->>'id')::uuid;
 if payment->>'status' is distinct from 'pending' then raise exception 'Payment did not remain pending';end if;
 result:=public.twd_ndt_service('submit',jsonb_build_object('checkout_id',checkout->>'id'));
 if result->>'id' is distinct from pay_id::text then raise exception 'Submission retry not idempotent';end if;
 begin
  perform public.twd_ndt_service('get',jsonb_build_object('id',pay_id));
  raise exception 'FAIL: unpaid report exposed';
 exception when others then
  if sqlerrm not like '%Verified payment required%' then raise;end if;
 end;
 begin
  perform public.twd_ndt_service('review',jsonb_build_object('id',pay_id,'decision','approved','note','Synthetic test','confirm_credit',true,'confirmed_amount',20000));
  raise exception 'FAIL: customer approved own payment';
 exception when others then
  if sqlerrm not like '%Not authorized%' then raise;end if;
 end;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',reviewer,'role','authenticated','app_metadata',jsonb_build_object('role','ndt_admin'))::text,true);
 result:=public.twd_ndt_service('admin_detail',jsonb_build_object('id',pay_id));
 if result->>'has_receipt' is distinct from 'true' then raise exception 'Receipt unavailable';end if;
 result:=public.twd_ndt_service('receipt',jsonb_build_object('id',pay_id));
 if result->>'type' is distinct from 'application/pdf' then raise exception 'Evidence retrieval failed';end if;
 begin
  perform public.twd_ndt_service('review',jsonb_build_object('id',pay_id,'decision','approved','note','Synthetic test','confirm_credit',false,'confirmed_amount',20000));
  raise exception 'FAIL: approved without bank credit acknowledgement';
 exception when others then
  if sqlerrm not like '%Confirm actual NGN%' then raise;end if;
 end;
 result:=public.twd_ndt_service('review',jsonb_build_object('id',pay_id,'decision','approved','note','ROLLBACK TEST ONLY — simulated credit','confirm_credit',true,'confirmed_amount',20000));
 if result->>'status' is distinct from 'approved' then raise exception 'Approval failed';end if;
 perform set_config('request.jwt.claim.sub',stranger::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',stranger,'role','authenticated','app_metadata','{}'::jsonb)::text,true);
 begin
  perform public.twd_ndt_service('get',jsonb_build_object('id',pay_id));
  raise exception 'FAIL: another account accessed report';
 exception when others then
  if sqlerrm not like '%Verified payment required%' then raise;end if;
 end;
 perform set_config('request.jwt.claim.sub',customer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',customer,'role','authenticated','app_metadata','{}'::jsonb)::text,true);
 report:=public.twd_ndt_service('get',jsonb_build_object('id',pay_id));
 if report->>'payment_verified' is distinct from 'true' or (report->'rows'->0->>'v')::numeric is distinct from 4 or (report->'rows'->0->>'short')::numeric is distinct from 28 then raise exception 'Paid report computation failed';end if;
 if public.twd_ndt_service('guide','{}')->>'text' is null then raise exception 'Paid guide missing';end if;
 execute 'reset role';
 if (select count(*) from twd_payment_private.outbox where order_id=pay_id and event in ('admin_pending','customer_pending','customer_approved'))<>3 then raise exception 'NDT payment email queue incomplete';end if;
 if not exists(select 1 from twd_payment_private.outbox where order_id=pay_id and event='customer_approved' and link like '%report_id='||pay_id::text||'#report') then raise exception 'Report access link missing';end if;
 -- Academy receipt and access, using a different synthetic reference.
 execute 'set local role authenticated';
 if public.twd_academy_payment_v3('ready','{}')->>'ready' is distinct from 'true' then raise exception 'Academy content or administrator readiness failed';end if;
 result:=public.twd_academy_payment_v3('submit',jsonb_build_object('bank','Moniepoint','track','COREN','reference',ref||'-ACADEMY','paid_on',current_date,'payer','Synthetic customer','receipt_type','application/pdf','receipt_base64',receipt));
 ac_id:=(result->>'id')::uuid;
 if public.twd_academy_paid() then raise exception 'Academy access released before approval';end if;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',reviewer,'role','authenticated','app_metadata',jsonb_build_object('role','ndt_admin'))::text,true);
 result:=public.twd_academy_payment_v3('receipt',jsonb_build_object('id',ac_id));
 if result->>'type' is distinct from 'application/pdf' then raise exception 'Academy receipt unavailable';end if;
 result:=public.twd_academy_payment_v3('review',jsonb_build_object('id',ac_id,'decision','approved','note','ROLLBACK TEST ONLY — simulated credit','confirm_credit',true,'confirmed_amount',3000));
 if result->>'status' is distinct from 'approved' then raise exception 'Academy approval failed';end if;
 perform set_config('request.jwt.claim.sub',customer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',customer,'role','authenticated','app_metadata','{}'::jsonb)::text,true);
 if not public.twd_academy_paid() then raise exception 'Academy access not released';end if;
 execute 'reset role';
 if (select count(*) from twd_payment_private.outbox where order_id=ac_id and event in ('admin_pending','customer_pending','customer_approved'))<>3 then raise exception 'Academy email queue incomplete';end if;
 if not exists(select 1 from twd_payment_private.outbox where order_id=ac_id and event='admin_pending' and message like '%Selected examination: COREN%' and link like '%payment-review.html?service=academy&id=%') then raise exception 'Management email review link missing';end if;
 if not exists(select 1 from twd_payment_private.outbox where order_id=ac_id and event='customer_approved' and link like '%professional-academy.html?track=COREN#COREN') then raise exception 'Selected examination access link missing';end if;
end
$test$;
rollback;
