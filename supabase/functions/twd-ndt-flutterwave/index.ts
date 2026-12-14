import { createClient } from "npm:@supabase/supabase-js@2.49.4";
const origin="https://twdengineeringconsult.com";
const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"};
function reply(body:unknown,status=200){return new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json","Cache-Control":"no-store"}})}
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 try{
 const secret=Deno.env.get("FLW_SECRET_KEY")||Deno.env.get("FLUTTERWAVE_SECRET_KEY");
 if(!secret)return reply({error:"Hosted payment is not configured. Do not pay yet."},503);
 const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const auth=req.headers.get("Authorization")||"";
 if(!auth.startsWith("Bearer "))return reply({error:"Sign in required"},401);
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error:authErr}=await db.auth.getUser(auth.slice(7));
 if(authErr||!user||user.is_anonymous)return reply({error:"Sign in required"},401);
 const body=await req.json(),id=String(body.checkout_id||"");
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return reply({error:"Invalid checkout"},400);
 async function rpc(action:string,data:Record<string,unknown>={}){const result=await db.rpc("twd_ndt_gateway",{p_action:action,p_uid:user!.id,p_checkout:id,p_data:data});if(result.error)throw Error(result.error.message);return result.data}
 async function provider(path:string,init:RequestInit={}){const r=await fetch("https://api.flutterwave.com/v3/"+path,{...init,headers:{"Authorization":"Bearer "+secret,"Content-Type":"application/json"},signal:AbortSignal.timeout(20000)});const j=await r.json();if(!r.ok||j.status!=="success")throw Error("Flutterwave could not confirm the request. Do not pay twice; retry verification or contact support.");return j.data}
 if(body.action==="create"){
 const expected=await rpc("start");
 if(expected.link)return reply({url:expected.link});
 const data=await provider("payments",{method:"POST",body:JSON.stringify({tx_ref:expected.reference,amount:expected.amount,currency:expected.currency,redirect_url:origin+"/ndt-analysis.html?payment_return=1&checkout_id="+encodeURIComponent(id),customer:{email:expected.email},customizations:{title:"TW&D Engineering",description:"NDT analysis and PDF report"},payment_options:"card,banktransfer,ussd"})});
 const link=new URL(String(data.link));if(link.protocol!=="https:"||link.hostname!=="checkout.flutterwave.com")throw Error("Unexpected payment provider link");
 const saved=await rpc("save_link",{link:link.href});return reply({url:saved.link});
 }
 if(body.action==="verify"){
 const expected=await rpc("verify_info");
 const tx=String(body.transaction_id||"");
 const path=/^[0-9]{1,30}$/.test(tx)?"transactions/"+tx+"/verify":"transactions/verify_by_reference?tx_ref="+encodeURIComponent(expected.reference);
 const data=await provider(path);
 if(data.status!=="successful"||data.tx_ref!==expected.reference||data.currency!=="NGN"||Number(data.amount)!==20000||String(data.customer?.email||"").toLowerCase()!==String(expected.email).toLowerCase())return reply({paid:false,message:"Payment has not been verified for this checkout. Do not pay again until you confirm its status."});
 const saved=await rpc("complete",{reference:expected.reference,transaction_id:String(data.id)});
 return reply({paid:true,order_id:saved.id});
 }
 return reply({error:"Unknown action"},400);
 }catch(e){console.error("NDT gateway request failed",String(e instanceof Error?e.message:e));return reply({error:"Payment could not be completed or verified. Do not pay again if you were debited; contact TW&D support."},409)}
});
