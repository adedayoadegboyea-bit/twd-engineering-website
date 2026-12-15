import {createClient} from "npm:@supabase/supabase-js@2.49.4";
const origin="https://twdengineeringconsult.com";
const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store"};
const respond=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const esc=(s:unknown)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return respond({ok:false},405);
 const key=Deno.env.get("RESEND_API_KEY"),from=Deno.env.get("PAYMENT_FROM_EMAIL");
 if(!key||!from)return respond({ok:false,message:"Email delivery is not configured"},503);
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false,autoRefreshToken:false}});
 const auth=req.headers.get("Authorization")||"";
 const scheduled=Deno.env.get("PAYMENT_MAIL_CRON_SECRET");
 if(!scheduled||auth!=="Bearer "+scheduled){
  if(!auth.startsWith("Bearer "))return respond({ok:false},401);
  const {data:{user},error}=await db.auth.getUser(auth.slice(7));
  if(error||!user||user.is_anonymous||!user.email_confirmed_at)return respond({ok:false},401);
 }
 const {data:jobs,error}=await db.rpc("twd_payment_mail_worker",{p_action:"claim",p:{}});
 if(error)return respond({ok:false,message:"Queue unavailable"},503);
 let sent=0,failed=0;
 for(const job of jobs||[]){
  let success=false,provider_id="",reason="Provider rejected request";
  try{
   const url=new URL(job.link);if(url.origin!==origin)throw Error("Invalid notification link");
   const label=String(job.subject).includes("acknowledgement required")?"Review payment / acknowledge":String(job.subject).includes("acknowledged")?"Open paid service / download":"View payment status";
   const html='<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#14283c"><div style="background:#092b49;padding:24px;color:white"><h2>TW&amp;D ENGINEERING</h2><p>Payment services | RC 1730471</p></div><h2>'+esc(job.subject)+'</h2><p style="white-space:pre-line">'+esc(job.message)+'</p><a style="background:#087546;color:white;padding:14px 20px;border-radius:8px;text-decoration:none;display:inline-block" href="'+esc(url.href)+'">'+label+'</a><p>Sign in on the official company website. Never send passwords or banking credentials by email.</p></div>';
   const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json","Idempotency-Key":"twd-payment-"+job.id},body:JSON.stringify({from,to:[job.recipient],subject:job.subject,html,text:job.message+"\n\n"+url.href}),signal:AbortSignal.timeout(12000)});
   const data=await r.json();success=r.ok&&typeof data.id==="string";provider_id=success?data.id:"";reason=success?"":"Provider HTTP "+r.status;
  }catch{reason="Email transport failed";}
  const done=await db.rpc("twd_payment_mail_worker",{p_action:"finish",p:{id:job.id,lease:job.lease,sent:success,provider_id,error:reason}});
  if(success&&!done.error)sent++;else failed++;
 }
 return respond({ok:failed===0,sent,failed});
});