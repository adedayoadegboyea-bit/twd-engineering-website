begin;
do $test$
declare
 customer uuid:=gen_random_uuid(); reviewer uuid:=gen_random_uuid(); stranger uuid:=gen_random_uuid(); r jsonb; pid uuid;
 receipt text:=encode(convert_to(E'%PDF-1.4\nSYNTHETIC ACADEMY TEST\n%%EOF','UTF8'),'base64');
begin
 insert into auth.users(id,email,email_confirmed_at,aud,role,raw_app_meta_data,raw_user_meta_data)
 values(customer,'academy-test-'||customer||'@example.invalid',now(),'authenticated','authenticated','{}','{"full_name":"Synthetic learner"}'),
 (reviewer,'academy-test-'||reviewer||'@example.invalid',now(),'authenticated','authenticated','{}','{"full_name":"Synthetic administrator"}'),
 (stranger,'academy-test-'||stranger||'@example.invalid',now(),'authenticated','authenticated','{}','{"full_name":"Synthetic unpaid learner"}');
 insert into public.twd_academy_admins(user_id) values(reviewer) on conflict do nothing;
 if (select count(*) from public.twd_academy_content where guide is not null)<>51 then raise exception 'Incomplete guide catalogue';end if;
 perform set_config('request.jwt.claim.sub',customer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',customer,'role','authenticated')::text,true);
 execute 'set local role authenticated';
 if not public.twd_academy_guides_ready() or (public.twd_academy_payment_v3('ready','{}')->>'ready') is distinct from 'true' then raise exception 'Checkout unavailable';end if;
 if exists(select 1 from public.twd_academy_content) then raise exception 'Unpaid content exposed';end if;
 r:=public.twd_academy_payment_v3('submit',jsonb_build_object('bank','Moniepoint','reference','ACADEMY-ROLLBACK-'||gen_random_uuid()::text,'paid_on',(now() at time zone 'Africa/Lagos')::date,'payer','Synthetic learner','receipt_type','application/pdf','receipt_base64',receipt));
 pid:=(r->>'id')::uuid;
 if r->>'status' is distinct from 'pending' or public.twd_academy_paid() or exists(select 1 from public.twd_academy_content) then raise exception 'Unverified receipt granted access';end if;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',reviewer,'role','authenticated')::text,true);
 if not public.twd_academy_is_admin() or public.twd_academy_paid() or exists(select 1 from public.twd_academy_content) then raise exception 'Unpaid administrator bypassed exam payment';end if;
 r:=public.twd_academy_payment_v3('receipt',jsonb_build_object('id',pid));
 if r->>'type' is distinct from 'application/pdf' then raise exception 'Receipt unavailable';end if;
 r:=public.twd_academy_payment_v3('review',jsonb_build_object('id',pid,'decision','approved','note','ROLLBACK TEST ONLY - synthetic credit','confirm_credit',true,'confirmed_amount',3000));
 if r->>'status' is distinct from 'approved' then raise exception 'Approval failed';end if;
 perform set_config('request.jwt.claim.sub',customer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',customer,'role','authenticated')::text,true);
 if not public.twd_academy_paid() or (select count(*) from public.twd_academy_content where guide is not null and jsonb_array_length(modules)>0)<>51 then raise exception 'All-track access not released';end if;
 perform set_config('request.jwt.claim.sub',stranger::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',stranger,'role','authenticated')::text,true);
 if public.twd_academy_paid() or exists(select 1 from public.twd_academy_content) then raise exception 'Another unpaid account can read content';end if;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform set_config('request.jwt.claims',jsonb_build_object('sub',reviewer,'role','authenticated')::text,true);
 r:=public.twd_academy_payment_v3('submit',jsonb_build_object('bank','Moniepoint','reference','ADMIN-ROLLBACK-'||gen_random_uuid()::text,'paid_on',(now() at time zone 'Africa/Lagos')::date,'payer','Synthetic administrator','receipt_type','application/pdf','receipt_base64',receipt));
 if r->>'status' is distinct from 'pending' or public.twd_academy_paid() or exists(select 1 from public.twd_academy_content) then raise exception 'Unpaid administrator checkout not locked';end if;
 execute 'reset role';
 if (select count(*) from twd_payment_private.outbox where order_id=pid and event in ('admin_pending','customer_pending','customer_approved'))<>3 then raise exception 'Email notifications missing';end if;
end
$test$;
rollback;