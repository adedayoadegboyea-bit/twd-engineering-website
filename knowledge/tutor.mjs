import {courses} from './training-courses.mjs';
import {buildTutorNotes} from './pdf.mjs';
import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from '../supabase-config.js';
const db=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY),$=id=>document.getElementById(id);
let messages=[],busy=false,session=null,epoch=0;
const status=s=>$('tutorStatus').textContent=s;
$('tutorCourse').replaceChildren(...courses.map(c=>new Option(c.title,c.id)));
function controls(){$('tutorSend').disabled=busy||!session;$('tutorCourse').disabled=busy;$('tutorMode').disabled=busy;$('tutorReset').disabled=busy;$('tutorPdf').disabled=busy||!messages.some(m=>m.role==='assistant');$('tutorLogin').hidden=!!session;document.querySelectorAll('#tutor [data-prompt]').forEach(b=>b.disabled=busy);}
function draw(){$('tutorLog').replaceChildren(...messages.map(m=>{const a=document.createElement('article'),h=document.createElement('strong'),p=document.createElement('div');a.dataset.role=m.role;h.textContent=m.role==='user'?'You':'TW&D live AI tutor';p.textContent=m.content;a.append(h,p);return a}));$('tutorLog').scrollTop=$('tutorLog').scrollHeight;controls();}
function reset(){if(busy)return;messages=[];draw();status(session?'Ask a question about your selected class.':'Sign in to ask the live AI tutor.');}
function choose(id){if(busy||!courses.some(c=>c.id===id))return;if($('tutorCourse').value!==id){$('tutorCourse').value=id;reset()}$('tutor').scrollIntoView({behavior:'smooth'});}
$('tutorCourse').onchange=reset;$('tutorReset').onclick=reset;
$('courseGrid').addEventListener('click',e=>{const b=e.target.closest('[data-tutor]');if(b)choose(b.dataset.tutor)});
document.querySelectorAll('#tutor [data-prompt]').forEach(b=>b.onclick=()=>{$('tutorQuestion').value=b.dataset.prompt;const modes={'Explain simply':'simplify','Worked example':'calculation','Test my knowledge':'quiz','Site mistakes':'site'};$('tutorMode').value=modes[b.textContent.trim()]||'explain';$('tutorQuestion').focus()});
$('tutorForm').onsubmit=async e=>{e.preventDefault();if(busy||!session)return;const q=$('tutorQuestion').value.trim();if(!q||q.length>1200)return;const pending={role:'user',content:q},requestEpoch=epoch;busy=true;messages.push(pending);draw();status('Generating your teaching explanation…');try{
 const {data}=await db.auth.getSession();if(!data.session)throw Error('Sign in again to continue.');
 const history=messages.slice(-7);while(history.length>1&&JSON.stringify(history).length>14000)history.shift();while(history[0]?.role==='assistant')history.shift();
 const r=await fetch(SUPABASE_URL+'/functions/v1/construction-tutor',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+data.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({course:$('tutorCourse').value,mode:$('tutorMode').value,messages:history}),signal:AbortSignal.timeout(65000)});
 const answer=await r.json();if(!r.ok||answer.source!=='live-ai'||typeof answer.reply!=='string')throw Error(answer.error||'Live tutor unavailable. Read the class notes or retry.');
 if(requestEpoch!==epoch)return;messages.push({role:'assistant',content:answer.reply});$('tutorQuestion').value='';status('Live AI explanation received. You can ask a follow-up question.');
 }catch(err){if(requestEpoch!==epoch)return;messages.pop();status(String(err.message||'Tutor unavailable.').slice(0,250));}finally{busy=false;draw()}};
$('tutorPdf').onclick=()=>{if(busy)return;try{const c=courses.find(c=>c.id===$('tutorCourse').value);const b=buildTutorNotes(c.title,messages);const url=URL.createObjectURL(new Blob([b.bytes],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download=b.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);status('Study notes downloaded.')}catch{status('Study notes could not be generated.')}};
async function init(){try{const {data}=await db.auth.getSession();session=data.session||null;controls();status(session?'Signed in. Choose a class and ask your question.':'Sign in or create a free account to use live teaching.');}catch{status('Account service unavailable. Free class notes remain available.');$('tutorLogin').hidden=false;}}
db.auth.onAuthStateChange((_e,s)=>{const changed=session?.user?.id!==s?.user?.id;session=s;if(changed){epoch++;messages=[];$('tutorQuestion').value='';draw();status(session?'Signed in. Ask a question about your selected class.':'Sign in to ask the live AI tutor.');}controls();});init();
const initial=location.hash.slice(1);if(courses.some(c=>c.id===initial))$('tutorCourse').value=initial;
