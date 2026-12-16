import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase-config.js";
const supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const list=(a,fn,e)=>a?.length?a.map(fn).join(""):e;
const status=$("accountStatus"),portalStatus=$("portalStatus"),setup=$("setupWarning");
function setupPasswordToggles(){document.querySelectorAll("[data-password-toggle]").forEach(btn=>{btn.addEventListener("click",()=>{const input=document.getElementById(btn.dataset.passwordToggle);if(!input)return;const show=input.type==="password";input.type=show?"text":"password";btn.textContent=show?"HIDE":"SHOW";btn.setAttribute("aria-label",show?"Hide password":"Show password");btn.setAttribute("aria-pressed",String(show));});});}
setupPasswordToggles();
const recoveryLinkDetected=/(?:^|[&#])type=recovery(?:&|$)/i.test(window.location.hash)||new URLSearchParams(window.location.search).get("type")==="recovery";
let recoveryMode=recoveryLinkDetected,currentUser=null;
const returnParams=new URLSearchParams(location.search),nextPage=returnParams.get('next'),returnId=returnParams.get('id')||'',returnService=returnParams.get('service')||'';
const validId=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(returnId);
const returnRoute=nextPage==='ndt'?'payments.html?service=ndt&revision=11#checkout':nextPage==='ndt-report'&&validId?'ndt-analysis.html?report_id='+returnId+'#report':nextPage==='payment-review'&&validId&&['ndt','academy'].includes(returnService)?'payment-review.html?service='+returnService+'&id='+returnId:nextPage==='academy'?(/^[A-Za-z0-9-]{1,24}$/.test(returnParams.get('track')||'')?'professional-academy.html?checkout=1&track='+encodeURIComponent(returnParams.get('track'))+'#payment':'professional-academy.html#directory'):nextPage==='learning'?'knowledge/classes.html#tutor':null;
const ndtReturn=!!returnRoute;
if(returnRoute){document.querySelector('.account-hero p').textContent='Sign in to continue to your TW&D service or learning centre. Your existing account and access are retained.';}
function returnToNdt(){if(recoveryMode||!returnRoute)return false;location.replace(returnRoute);return true;}
function msg(text,type=""){status.textContent=text;status.className="account-status show "+type}
function pmsg(text,type=""){portalStatus.textContent=text;portalStatus.className="portal-status show "+type}
function err(e){const m=String(e?.message||"").toLowerCase();if(m.includes("user already registered"))return"An account already exists with this email address.";if(m.includes("invalid login credentials"))return"The email or password is incorrect.";if(m.includes("email not confirmed"))return"Please confirm your email address before signing in.";return e?.message||"The request could not be completed."}
function showSignedOut(){currentUser=null;$("workerPortalLink").hidden=true;$("adminPortalLink").hidden=true;$("adminAdvertLink").hidden=true;$("authPanel").style.display="";$("dashboardPanel").classList.remove("show")}
function showRecoveryMode(){recoveryMode=true;$("authPanel").style.display="";$("dashboardPanel").classList.remove("show");$("passwordResetPanel").hidden=false;$("signinForm").hidden=true;$("signupForm").hidden=true;document.querySelector(".account-tabs").style.display="none";msg("Enter a new password for your TW&D account.")}
async function loadDashboard(user){
 if(user&&returnToNdt())return;
 currentUser=user;$("authPanel").style.display="none";setup.classList.remove("show");$("dashboardPanel").classList.add("show");
 const [p,w,pr,r,q,n]=await Promise.all([
  supabase.from("profiles").select("account_type,full_name,phone").eq("id",user.id).maybeSingle(),
  supabase.from("workers").select("employment_status").eq("user_id",user.id).maybeSingle(),
  supabase.from("projects").select("id,project_name,service_type,status,progress,location,description,updated_at,created_at").eq("customer_id",user.id).order("created_at",{ascending:false}).limit(20),
  supabase.from("service_requests").select("id,request_type,subject,status,message,created_at,updated_at").eq("customer_id",user.id).order("created_at",{ascending:false}).limit(10),
  supabase.from("quotations").select("quotation_number,amount,status,notes,created_at").eq("customer_id",user.id).order("created_at",{ascending:false}).limit(10),
  supabase.from("notifications").select("id,title,message,read,created_at").eq("customer_id",user.id).order("created_at",{ascending:false}).limit(10)
 ]);
 if(currentUser?.id!==user.id)return;
 const isAdmin=p.data?.account_type==="admin";
 const isActiveWorker=w.data?.employment_status==="ACTIVE";
 $("accountType").textContent=(isAdmin?"admin":isActiveWorker?"worker":p.data?.account_type||"customer").toUpperCase();
 $("adminPortalLink").hidden=!isAdmin;
 $("adminAdvertLink").hidden=!isAdmin;
 $("workerPortalLink").hidden=!isActiveWorker;
 const firstErr=p.error||pr.error||r.error||q.error||n.error;
 if(firstErr){pmsg(firstErr.message,"error");return}
 const name=p.data?.full_name||user.user_metadata?.full_name||"";$("welcomeName").textContent=name?"Welcome, "+name:"Welcome";$("welcomeEmail").textContent=user.email||"";$("profileName").value=name;$("profilePhone").value=p.data?.phone||user.user_metadata?.phone||"";$("profileEmail").value=user.email||"";
 window.__twProjects=pr.data||[];
 $("projectsList").innerHTML=list(pr.data,x=>'<button type="button" class="portal-row project-open" data-project-id="'+esc(x.id)+'"><strong>'+esc(x.project_name)+'</strong><span>'+esc(x.service_type||"Project")+" • "+esc(x.status)+" • "+(x.progress||0)+"%"+(x.location?" • "+esc(x.location):"")+'</span></button>','<div class="portal-empty">No projects assigned yet.</div>');
 document.querySelectorAll(".project-open").forEach(b=>b.onclick=()=>openProject(b.dataset.projectId));
 $("requestsList").innerHTML=list(r.data,x=>'<div class="portal-row"><strong>'+esc(x.subject)+'</strong><span>'+esc(x.request_type||"GENERAL ENQUIRY")+" • "+esc(x.status)+'</span><p>'+esc(x.message||"")+"</p></div>",'<div class="portal-empty">No service requests yet.</div>');
 $("quotesList").innerHTML=list(q.data,x=>'<div class="portal-row"><strong>'+esc(x.quotation_number||"Quotation")+'</strong><span>₦'+Number(x.amount||0).toLocaleString()+" • "+esc(x.status)+"</span><small>"+esc(x.notes||"")+"</small></div>",'<div class="portal-empty">No quotations yet.</div>');
 $("notificationsList").innerHTML=list(n.data,x=>'<div class="portal-row '+(x.read?"":"unread")+'"><strong>'+esc(x.title)+'</strong><span>'+esc(x.message)+"</span></div>",'<div class="portal-empty">No notifications yet.</div>');
}
async function openProject(projectId){
 const project=(window.__twProjects||[]).find(x=>x.id===projectId);if(!project)return;
 $("projectDetailPanel").hidden=false;$("projectDetailTitle").textContent=project.project_name;$("projectDetailMeta").textContent=(project.service_type||"Project")+" • "+(project.status||"")+(project.location?" • "+project.location:"");$("projectProgressValue").textContent=(project.progress||0)+"%";$("projectProgressBar").style.width=Math.max(0,Math.min(100,Number(project.progress||0)))+"%";$("projectDetailDescription").textContent=project.description||"No project description has been published yet.";
 const [reports,docs]=await Promise.all([supabase.from("project_reports").select("report_title,report_body,progress,report_date,created_at").eq("project_id",project.id).order("report_date",{ascending:false}),supabase.from("project_documents").select("id,document_name,document_type,storage_path,uploaded_at").eq("project_id",project.id).order("uploaded_at",{ascending:false})]);
 if(reports.error||docs.error){pmsg((reports.error||docs.error).message,"error");return}
 $("projectReports").innerHTML=list(reports.data,r=>'<article class="portal-report"><small>'+esc(r.report_date||"")+(r.progress!=null?" • "+r.progress+"%":"")+'</small><strong>'+esc(r.report_title)+'</strong><p>'+esc(r.report_body).replace(/\n/g,"<br>")+'</p></article>','<div class="portal-empty">No progress reports have been published yet.</div>');
 $("projectDocuments").innerHTML=list(docs.data,d=>'<div class="portal-row"><strong>'+esc(d.document_name)+'</strong><span>'+esc(d.document_type||"Private project document")+" • "+new Date(d.uploaded_at).toLocaleDateString()+'</span><button type="button" class="portal-action doc-download" data-path="'+esc(d.storage_path)+'">Open Secure Document</button></div>','<div class="portal-empty">No private documents have been uploaded yet.</div>');
 document.querySelectorAll(".doc-download").forEach(b=>b.onclick=async()=>{b.disabled=true;b.textContent="Opening…";const {data,error}=await supabase.storage.from("project-private").createSignedUrl(b.dataset.path,300);if(error){pmsg(error.message,"error");b.disabled=false;b.textContent="Open Secure Document";return}window.open(data.signedUrl,"_blank","noopener");b.disabled=false;b.textContent="Open Secure Document"});
 $("projectDetailPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
$("showSignup").onclick=()=>{$("signupForm").hidden=false;$("signinForm").hidden=true;$("showSignup").classList.add("active");$("showSignin").classList.remove("active");status.className="account-status"};
$("showSignin").onclick=()=>{$("signupForm").hidden=true;$("signinForm").hidden=false;$("showSignup").classList.remove("active");$("showSignin").classList.add("active");status.className="account-status"};
$("signupForm").addEventListener("submit",async e=>{e.preventDefault();const name=$("signupName").value.trim(),email=$("signupEmail").value.trim(),phone=$("signupPhone").value.trim(),password=$("signupPassword").value,confirm=$("signupConfirm").value;if(password!==confirm)return msg("The passwords do not match.","error");try{msg("Creating your secure account…");const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/account.html"+(returnRoute?location.search:""),data:{full_name:name,phone}}});if(error)throw error;if(data.session){msg("Account created successfully. You are now signed in.","success");await loadDashboard(data.user)}else{msg("Account created. Please check your email and confirm your address before signing in.","success");$("signupForm").reset();$("showSignin").click();$("signinEmail").value=email}}catch(e){msg(err(e),"error")}});
$("signinForm").addEventListener("submit",async e=>{e.preventDefault();try{msg("Signing you in securely…");const {data,error}=await supabase.auth.signInWithPassword({email:$("signinEmail").value.trim(),password:$("signinPassword").value});if(error)throw error;await loadDashboard(data.user);msg("Signed in successfully.","success")}catch(e){msg(err(e),"error")}});
$("forgotPassword").onclick=async()=>{const email=$("signinEmail").value.trim();if(!email){$("signinEmail").focus();return msg("Enter the account email address above, then select Forgot your password again.","error")}try{msg("Requesting a secure password-reset link…");const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+"/account.html"});if(error)throw error;msg("If an account exists for that address, a password-reset email has been sent. Open the latest email on this device, then choose a new password here. Check Spam/Junk too.","success")}catch(e){msg(err(e),"error")}};
$("passwordResetForm").addEventListener("submit",async e=>{e.preventDefault();const password=$("newPassword").value,confirm=$("newPasswordConfirm").value;if(password!==confirm)return msg("The passwords do not match.","error");try{msg("Updating your password…");const {error}=await supabase.auth.updateUser({password});if(error)throw error;recoveryMode=false;$("passwordResetPanel").hidden=true;$("signinForm").hidden=false;document.querySelector(".account-tabs").style.display="";await supabase.auth.signOut();window.history.replaceState({},document.title,window.location.pathname);recoveryMode=false;$("passwordResetPanel").hidden=true;$("signinForm").hidden=false;document.querySelector(".account-tabs").style.display="";msg("Your password has been updated successfully. Please sign in with your new password.","success")}catch(e){msg(err(e),"error")}});
$("signoutButton").onclick=async()=>{await supabase.auth.signOut();location.reload()};
$("serviceRequestForm").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser)return;try{pmsg("Sending your request…");const {error}=await supabase.from("service_requests").insert({customer_id:currentUser.id,request_type:$("requestType").value,subject:$("requestSubject").value.trim(),message:$("requestMessage").value.trim()});if(error)throw error;$("serviceRequestForm").reset();pmsg("Your service request has been sent to TW&D.","success");await loadDashboard(currentUser)}catch(e){pmsg(err(e),"error")}});
$("profileForm").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser)return;try{pmsg("Saving your profile…");const name=$("profileName").value.trim(),phone=$("profilePhone").value.trim();const {error}=await supabase.from("profiles").update({full_name:name,phone}).eq("id",currentUser.id);if(error)throw error;const {error:authError}=await supabase.auth.updateUser({data:{full_name:name,phone}});if(authError)throw authError;currentUser.user_metadata={...(currentUser.user_metadata||{}),full_name:name,phone};$("welcomeName").textContent="Welcome, "+name;pmsg("Profile updated successfully.","success")}catch(e){pmsg(err(e),"error")}});
$("markNotificationsRead").onclick=async()=>{if(!currentUser)return;try{const {error}=await supabase.from("notifications").update({read:true}).eq("customer_id",currentUser.id).eq("read",false);if(error)throw error;pmsg("Notifications marked as read.","success");await loadDashboard(currentUser)}catch(e){pmsg(err(e),"error")}};
supabase.auth.onAuthStateChange((event,session)=>{if(event==="PASSWORD_RECOVERY"||recoveryLinkDetected){showRecoveryMode();return}if(session?.user&&!recoveryMode)loadDashboard(session.user);else if(!recoveryMode)showSignedOut()});
if(recoveryLinkDetected)showRecoveryMode();
(async()=>{try{const {data,error}=await supabase.auth.getSession();if(error)throw error;if(data.session&&!recoveryMode)await loadDashboard(data.session.user)}catch(e){setup.classList.add("show");msg("The account service could not be reached. Please try again later.","error")}})();
