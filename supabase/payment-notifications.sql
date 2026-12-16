-- Apply AFTER NDT schema and Academy v2. Private transactional payment notifications.
begin;
create schema if not exists twd_payment_private;
revoke all on schema twd_payment_private from public,anon,authenticated;
grant usage on schema twd_payment_private to service_role;
create table if not exists twd_payment_private.outbox(
 id uuid primary key default gen_random_uuid(),
 service text not null, order_id uuid not null, event text not null,
 recipient text not null, subject text not null, message text not null, link text not null,
 created_at timestamptz not null default now(), next_attempt timestamptz not null default now(),
 lease uuid, leased_until timestamptz, attempts integer not null default 0,
 sent_at timestamptz, provider_id text, last_error text,
 unique(service,order_id,event)
);
alter table twd_payment_private.outbox enable row level security;
revoke all on twd_payment_private.outbox from public,anon,authenticated;
create table if not exists twd_payment_private.settings(singleton boolean primary key default true check(singleton), email_enabled boolean not null default false, admin_email text not null default 'admin@twdengineeringconsult.com');
insert into twd_payment_private.settings(singleton) values(true) on conflict do nothing;
alter table twd_payment_private.settings enable row level security;
revoke all on twd_payment_private.settings from public,anon,authenticated;
create or replace function twd_payment_private.enqueue(p_service text,p_id uuid,p_event text,p_to text,p_subject text,p_message text,p_link text) returns void
language sql set search_path='' as $$
insert into twd_payment_private.outbox(service,order_id,event,recipient,subject,message,link)
select p_service,p_id,p_event,p_to,p_subject,p_message,p_link where p_to is not null and p_to<>''
on conflict(service,order_id,event) do nothing
$$;
revoke all on function twd_payment_private.enqueue(text,uuid,text,text,text,text,text) from public,anon,authenticated;
alter table public.twd_academy_payments add column if not exists selected_track text;
create or replace function twd_payment_private.on_payment() returns trigger language plpgsql security definer set search_path='' as $$
declare service text; customer text; admin_email text; label text; amount text; action_link text; access_link text; details text; track text;
begin
 service:=case when TG_TABLE_SCHEMA='twd_ndt_private' then 'ndt' else 'academy' end;
 label:=case when service='ndt' then 'NDT analysis report' else 'Professional Exam Academy' end;
 select u.email into customer from auth.users u where u.id=NEW.user_id and u.email_confirmed_at is not null;
 select s.admin_email into admin_email from twd_payment_private.settings s where singleton;
 amount:='NGN '||NEW.amount::text;
 track:=case when service='academy' then to_jsonb(NEW)->>'selected_track' else null end;
 action_link:='https://twdengineeringconsult.com/payment-review.html?service='||service||'&id='||NEW.id::text;
 access_link:=case when service='ndt' then 'https://twdengineeringconsult.com/ndt-analysis.html?report_id='||NEW.id::text||'#report' else 'https://twdengineeringconsult.com/professional-academy.html'||case when track is not null and track ~ '^[A-Za-z0-9-]{1,24}
 details:=label||case when track is not null then E'\nSelected examination: '||track else '' end||E'\nAmount: '||amount||E'\nReceiving method: '||NEW.bank||E'\nTransaction reference: '||NEW.reference||E'\nPayment record: '||NEW.id::text;
 if NEW.status='pending' and TG_OP='INSERT' then
   perform twd_payment_private.enqueue(service,NEW.id,'admin_pending',admin_email,'TW&D — payment acknowledgement required: '||label,details||E'\nApplicant: '||coalesce(customer,'Account email unavailable')||E'\nSign in, review the attached evidence and independently confirm the exact credited amount before acknowledging payment.',action_link);
   perform twd_payment_private.enqueue(service,NEW.id,'customer_pending',customer,'TW&D — payment evidence received',details||E'\nYour evidence is recorded. Do not pay again. Management will acknowledge the payment after confirming the bank credit.',case when service='ndt' then 'https://twdengineeringconsult.com/ndt-analysis.html?view=payment#checkout' else access_link end);
 elsif NEW.status in ('approved','rejected') and (TG_OP='INSERT' or OLD.status is distinct from NEW.status) then
   if NEW.status='approved' then
     perform twd_payment_private.enqueue(service,NEW.id,'customer_approved',customer,'TW&D — payment acknowledged: '||label,details||E'\nYour payment has been confirmed. Sign in with the same account to access your paid service. Open the access link to continue with your purchased service.',access_link);
   else
     perform twd_payment_private.enqueue(service,NEW.id,'customer_rejected',customer,'TW&D — payment requires clarification',details||E'\nPayment was not approved. Management response: '||coalesce(NEW.review_note,'Please contact TW&D.')||E'\nDo not pay again until the matter is resolved.',access_link);
   end if;
 end if;
 return NEW;
end $$;
revoke all on function twd_payment_private.on_payment() from public,anon,authenticated;
drop trigger if exists twd_payment_mail on twd_ndt_private.orders;
create trigger twd_payment_mail after insert or update of status on twd_ndt_private.orders for each row execute function twd_payment_private.on_payment();
drop trigger if exists twd_payment_mail on public.twd_academy_payments;
create trigger twd_payment_mail after insert or update of status on public.twd_academy_payments for each row execute function twd_payment_private.on_payment();
-- Academy private receipt store. The public payments table remains free of evidence bytes.
create table if not exists twd_payment_private.academy_receipts(payment_id uuid primary key references public.twd_academy_payments(id) on delete cascade, mime text not null, evidence bytea not null);
alter table twd_payment_private.academy_receipts enable row level security;
revoke all on twd_payment_private.academy_receipts from public,anon,authenticated;
create or replace function twd_payment_private.academy(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare pid uuid; mime text; evidence bytea; r public.twd_academy_payments%rowtype; chosen_track text;
begin
 if auth.uid() is null or not exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and not coalesce(is_anonymous,false)) then raise exception 'Verified account required';end if;
 if p_action='ready' then return jsonb_build_object('ready',public.twd_academy_ready() and coalesce((select email_enabled from twd_payment_private.settings where singleton),false));end if;
 if p_action='submit' then
   if not coalesce((select email_enabled from twd_payment_private.settings where singleton),false) then raise exception 'Payment notification service not enabled';end if;
   mime:=p->>'receipt_type';
   if mime not in ('image/jpeg','image/png','application/pdf') or mime is null or coalesce(length(p->>'receipt_base64'),0) not between 12 and 2796304 then raise exception 'Attach a JPG, PNG or PDF receipt up to 2 MB';end if;
   evidence:=decode(p->>'receipt_base64','base64');
   if octet_length(evidence)>2097152 or not ((mime='image/jpeg' and substring(evidence from 1 for 3)=decode('ffd8ff','hex')) or (mime='image/png' and substring(evidence from 1 for 8)=decode('89504e470d0a1a0a','hex')) or (mime='application/pdf' and substring(evidence from 1 for 5)=decode('255044462d','hex'))) then raise exception 'Invalid receipt';end if;
   perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,0));
   select * into r from public.twd_academy_payments where user_id=auth.uid() and status='pending';
   if found then return jsonb_build_object('id',r.id,'status',r.status);end if;
   chosen_track:=nullif(p->>'track','');
   if chosen_track is not null and not exists(select 1 from public.twd_academy_content c where c.track=chosen_track) then raise exception 'Invalid examination selection';end if;
   pid:=public.twd_academy_submit_v2(p->>'bank',p->>'reference',(p->>'paid_on')::date,p->>'payer');
   if chosen_track is not null then
     update public.twd_academy_payments set selected_track=chosen_track where id=pid;
     update twd_payment_private.outbox set message=message||E'\nSelected examination: '||chosen_track,link=case when event='customer_pending' then 'https://twdengineeringconsult.com/professional-academy.html?checkout=1&track='||chosen_track||'#payment' else link end where service='academy' and order_id=pid and event in ('admin_pending','customer_pending');
   end if;
   insert into twd_payment_private.academy_receipts values(pid,mime,evidence);
   return jsonb_build_object('id',pid,'status','pending');
 end if;
 if not public.twd_academy_is_admin() then raise exception 'Administrator required';end if;
 pid:=(p->>'id')::uuid;
 select * into r from public.twd_academy_payments where id=pid;
 if not found then raise exception 'Payment not found';end if;
 if p_action='detail' then return to_jsonb(r)||jsonb_build_object('email',(select email from auth.users where id=r.user_id),'has_receipt',exists(select 1 from twd_payment_private.academy_receipts where payment_id=pid));end if;
 if p_action='receipt' then return (select jsonb_build_object('type',a.mime,'base64',encode(a.evidence,'base64')) from twd_payment_private.academy_receipts a where payment_id=pid);end if;
 if p_action='review' then
   if p->>'decision' not in ('approved','rejected') or p->>'decision' is null then raise exception 'Choose decision';end if;
   if p->>'decision'='approved' and (p->>'confirm_credit' is distinct from 'true' or p->>'confirmed_amount' is distinct from '3000') then raise exception 'Confirm NGN 3,000 bank credit';end if;
   if r.status<>'pending' then return jsonb_build_object('id',pid,'status',r.status);end if;
   perform public.twd_academy_review_v2(pid,p->>'decision'='approved',p->>'note');
   return jsonb_build_object('id',pid,'status',p->>'decision');
 end if;
 raise exception 'Unknown action';
end $$;
revoke all on function twd_payment_private.academy(text,jsonb) from public,anon,authenticated;
grant usage on schema twd_payment_private to authenticated;
grant execute on function twd_payment_private.academy(text,jsonb) to authenticated;
create or replace function public.twd_academy_payment_v3(p_action text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_payment_private.academy(p_action,p)$$;
revoke all on function public.twd_academy_payment_v3(text,jsonb) from public,anon,authenticated;
grant execute on function public.twd_academy_payment_v3(text,jsonb) to authenticated;
-- Old entrypoints retained for internal privileged wrapper calls, not public clients.
revoke execute on function public.twd_academy_submit_v2(text,text,date,text),public.twd_academy_review_v2(uuid,boolean,text) from public,anon,authenticated;
-- Worker-only queue operations; no client can choose recipient, subject, link or mark mail sent.
create or replace function twd_payment_private.mail_worker(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if p_action='claim' then
  if not coalesce((select email_enabled from twd_payment_private.settings where singleton),false) then return '[]'::jsonb;end if;
  with picked as (select id from twd_payment_private.outbox where sent_at is null and next_attempt<=now() and (leased_until is null or leased_until<now()) and attempts<8 and created_at>now()-interval '24 hours' order by created_at limit 8 for update skip locked),
  changed as (update twd_payment_private.outbox o set lease=gen_random_uuid(),leased_until=now()+interval '5 minutes',attempts=attempts+1 from picked where o.id=picked.id returning o.id,o.lease,o.recipient,o.subject,o.message,o.link)
  select coalesce(jsonb_agg(to_jsonb(changed)),'[]'::jsonb) into result from changed;
  return result;
 elsif p_action='finish' then
  update twd_payment_private.outbox set sent_at=case when p->>'sent'='true' then now() else null end,provider_id=left(p->>'provider_id',200),last_error=case when p->>'sent'='true' then null else left(coalesce(p->>'error','Delivery unsuccessful'),200) end,leased_until=null,lease=null,next_attempt=now()+interval '5 minutes' where id=(p->>'id')::uuid and lease=(p->>'lease')::uuid and sent_at is null;
  return jsonb_build_object('ok',found);
 end if;
 raise exception 'Unknown worker action';
end $$;
revoke all on function twd_payment_private.mail_worker(text,jsonb) from public,anon,authenticated;
grant execute on function twd_payment_private.mail_worker(text,jsonb) to service_role;
create or replace function public.twd_payment_mail_worker(p_action text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_payment_private.mail_worker(p_action,p)$$;
revoke all on function public.twd_payment_mail_worker(text,jsonb) from public,anon,authenticated;
grant execute on function public.twd_payment_mail_worker(text,jsonb) to service_role;
notify pgrst,'reload schema';
commit;
 then '?track='||track||'#'||track else '#directory' end end;
 details:=label||E'\nAmount: '||amount||E'\nReceiving method: '||NEW.bank||E'\nTransaction reference: '||NEW.reference||E'\nPayment record: '||NEW.id::text;
 if NEW.status='pending' and TG_OP='INSERT' then
   perform twd_payment_private.enqueue(service,NEW.id,'admin_pending',admin_email,'TW&D — payment acknowledgement required: '||label,details||E'\nApplicant: '||coalesce(customer,'Account email unavailable')||E'\nSign in, review the attached evidence and independently confirm the exact credited amount before acknowledging payment.',action_link);
   perform twd_payment_private.enqueue(service,NEW.id,'customer_pending',customer,'TW&D — payment evidence received',details||E'\nYour evidence is recorded. Do not pay again. Management will acknowledge the payment after confirming the bank credit.',case when service='ndt' then 'https://twdengineeringconsult.com/ndt-analysis.html?view=payment#checkout' else access_link end);
 elsif NEW.status in ('approved','rejected') and (TG_OP='INSERT' or OLD.status is distinct from NEW.status) then
   if NEW.status='approved' then
     perform twd_payment_private.enqueue(service,NEW.id,'customer_approved',customer,'TW&D — payment acknowledged: '||label,details||E'\nYour payment has been confirmed. Sign in with the same account to access your paid service. For NDT, open the analysis and download the branded PDF.',access_link);
   else
     perform twd_payment_private.enqueue(service,NEW.id,'customer_rejected',customer,'TW&D — payment requires clarification',details||E'\nPayment was not approved. Management response: '||coalesce(NEW.review_note,'Please contact TW&D.')||E'\nDo not pay again until the matter is resolved.',access_link);
   end if;
 end if;
 return NEW;
end $$;
revoke all on function twd_payment_private.on_payment() from public,anon,authenticated;
drop trigger if exists twd_payment_mail on twd_ndt_private.orders;
create trigger twd_payment_mail after insert or update of status on twd_ndt_private.orders for each row execute function twd_payment_private.on_payment();
drop trigger if exists twd_payment_mail on public.twd_academy_payments;
create trigger twd_payment_mail after insert or update of status on public.twd_academy_payments for each row execute function twd_payment_private.on_payment();
-- Academy private receipt store. The public payments table remains free of evidence bytes.
create table if not exists twd_payment_private.academy_receipts(payment_id uuid primary key references public.twd_academy_payments(id) on delete cascade, mime text not null, evidence bytea not null);
alter table twd_payment_private.academy_receipts enable row level security;
revoke all on twd_payment_private.academy_receipts from public,anon,authenticated;
create or replace function twd_payment_private.academy(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare pid uuid; mime text; evidence bytea; r public.twd_academy_payments%rowtype;
begin
 if auth.uid() is null or not exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and not coalesce(is_anonymous,false)) then raise exception 'Verified account required';end if;
 if p_action='ready' then return jsonb_build_object('ready',public.twd_academy_ready() and coalesce((select email_enabled from twd_payment_private.settings where singleton),false));end if;
 if p_action='submit' then
   if not coalesce((select email_enabled from twd_payment_private.settings where singleton),false) then raise exception 'Payment notification service not enabled';end if;
   mime:=p->>'receipt_type';
   if mime not in ('image/jpeg','image/png','application/pdf') or mime is null or coalesce(length(p->>'receipt_base64'),0) not between 12 and 2796304 then raise exception 'Attach a JPG, PNG or PDF receipt up to 2 MB';end if;
   evidence:=decode(p->>'receipt_base64','base64');
   if octet_length(evidence)>2097152 or not ((mime='image/jpeg' and substring(evidence from 1 for 3)=decode('ffd8ff','hex')) or (mime='image/png' and substring(evidence from 1 for 8)=decode('89504e470d0a1a0a','hex')) or (mime='application/pdf' and substring(evidence from 1 for 5)=decode('255044462d','hex'))) then raise exception 'Invalid receipt';end if;
   perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,0));
   select * into r from public.twd_academy_payments where user_id=auth.uid() and status='pending';
   if found then return jsonb_build_object('id',r.id,'status',r.status);end if;
   pid:=public.twd_academy_submit_v2(p->>'bank',p->>'reference',(p->>'paid_on')::date,p->>'payer');
   insert into twd_payment_private.academy_receipts values(pid,mime,evidence);
   return jsonb_build_object('id',pid,'status','pending');
 end if;
 if not public.twd_academy_is_admin() then raise exception 'Administrator required';end if;
 pid:=(p->>'id')::uuid;
 select * into r from public.twd_academy_payments where id=pid;
 if not found then raise exception 'Payment not found';end if;
 if p_action='detail' then return to_jsonb(r)||jsonb_build_object('email',(select email from auth.users where id=r.user_id),'has_receipt',exists(select 1 from twd_payment_private.academy_receipts where payment_id=pid));end if;
 if p_action='receipt' then return (select jsonb_build_object('type',a.mime,'base64',encode(a.evidence,'base64')) from twd_payment_private.academy_receipts a where payment_id=pid);end if;
 if p_action='review' then
   if p->>'decision' not in ('approved','rejected') or p->>'decision' is null then raise exception 'Choose decision';end if;
   if p->>'decision'='approved' and (p->>'confirm_credit' is distinct from 'true' or p->>'confirmed_amount' is distinct from '3000') then raise exception 'Confirm NGN 3,000 bank credit';end if;
   if r.status<>'pending' then return jsonb_build_object('id',pid,'status',r.status);end if;
   perform public.twd_academy_review_v2(pid,p->>'decision'='approved',p->>'note');
   return jsonb_build_object('id',pid,'status',p->>'decision');
 end if;
 raise exception 'Unknown action';
end $$;
revoke all on function twd_payment_private.academy(text,jsonb) from public,anon,authenticated;
grant usage on schema twd_payment_private to authenticated;
grant execute on function twd_payment_private.academy(text,jsonb) to authenticated;
create or replace function public.twd_academy_payment_v3(p_action text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_payment_private.academy(p_action,p)$$;
revoke all on function public.twd_academy_payment_v3(text,jsonb) from public,anon,authenticated;
grant execute on function public.twd_academy_payment_v3(text,jsonb) to authenticated;
-- Old entrypoints retained for internal privileged wrapper calls, not public clients.
revoke execute on function public.twd_academy_submit_v2(text,text,date,text),public.twd_academy_review_v2(uuid,boolean,text) from public,anon,authenticated;
-- Worker-only queue operations; no client can choose recipient, subject, link or mark mail sent.
create or replace function twd_payment_private.mail_worker(p_action text,p jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if p_action='claim' then
  if not coalesce((select email_enabled from twd_payment_private.settings where singleton),false) then return '[]'::jsonb;end if;
  with picked as (select id from twd_payment_private.outbox where sent_at is null and next_attempt<=now() and (leased_until is null or leased_until<now()) and attempts<8 and created_at>now()-interval '24 hours' order by created_at limit 8 for update skip locked),
  changed as (update twd_payment_private.outbox o set lease=gen_random_uuid(),leased_until=now()+interval '5 minutes',attempts=attempts+1 from picked where o.id=picked.id returning o.id,o.lease,o.recipient,o.subject,o.message,o.link)
  select coalesce(jsonb_agg(to_jsonb(changed)),'[]'::jsonb) into result from changed;
  return result;
 elsif p_action='finish' then
  update twd_payment_private.outbox set sent_at=case when p->>'sent'='true' then now() else null end,provider_id=left(p->>'provider_id',200),last_error=case when p->>'sent'='true' then null else left(coalesce(p->>'error','Delivery unsuccessful'),200) end,leased_until=null,lease=null,next_attempt=now()+interval '5 minutes' where id=(p->>'id')::uuid and lease=(p->>'lease')::uuid and sent_at is null;
  return jsonb_build_object('ok',found);
 end if;
 raise exception 'Unknown worker action';
end $$;
revoke all on function twd_payment_private.mail_worker(text,jsonb) from public,anon,authenticated;
grant execute on function twd_payment_private.mail_worker(text,jsonb) to service_role;
create or replace function public.twd_payment_mail_worker(p_action text,p jsonb default '{}'::jsonb) returns jsonb language sql security invoker set search_path='' as $$select twd_payment_private.mail_worker(p_action,p)$$;
revoke all on function public.twd_payment_mail_worker(text,jsonb) from public,anon,authenticated;
grant execute on function public.twd_payment_mail_worker(text,jsonb) to service_role;
notify pgrst,'reload schema';
commit;
