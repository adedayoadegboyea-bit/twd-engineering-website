import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {bodies} from '../professional-academy-data.js';
const root=process.cwd();
const server=http.createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+'/'))throw Error();res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.svg':'image/svg+xml','.css':'text/css'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.statusCode=404;res.end('Not found')}});
const mock=`export function createClient(){
const get=()=>sessionStorage.getItem('mockState')||'guest', access=()=>get()==='approved', user=()=>get()==='guest'?null:{id:'synthetic-candidate'};
let callback;window.protectedReads=0;const payment=()=>({id:'synthetic-payment',status:get()==='approved'?'approved':'pending',amount:3000,bank:'Moniepoint',paid_on:'2026-12-16',reference:'TEST-REFERENCE'});
window.mockSignOut=()=>{sessionStorage.setItem('mockState','guest');callback?.('SIGNED_OUT',null)};
const content={guide:{steps:'Protected registration roadmap',checklist:['Protected checklist']},modules:[{title:'Protected lesson',lesson:'PRIVATE LESSON FIXTURE',example:'Example',essay:'Essay',answer:'PRIVATE ANSWER FIXTURE',questions:[{q:'PRIVATE MOCK QUESTION FIXTURE',c:'A',w:['B','C'],explanation:'PRIVATE REVIEW FIXTURE'}]}]};
return {auth:{getSession:async()=>({data:{session:user()?{user:user()}:null}}),onAuthStateChange:cb=>{callback=cb;return {}},signOut:async()=>window.mockSignOut()},functions:{invoke:async()=>({data:{ok:true}})},rpc:async(n,args)=>{if(n==='twd_academy_payment_v3'&&args?.p_action==='submit'){if(args.p.track!=='COREN'||!args.p.receipt_base64)throw Error('Missing selected track or receipt');sessionStorage.setItem('mockState','pending');return {data:{id:'synthetic-payment',status:'pending'}};}return {data:n==='twd_academy_is_admin'?get()==='admin':n==='twd_academy_paid'?access():n==='twd_academy_guides_ready'?true:n==='twd_academy_payment_v3'?{ready:true}:false}},from(table){if(table==='twd_academy_content')window.protectedReads++;const query={select(){return query},eq(){return query},order(){return query},limit(){return query},maybeSingle:async()=>({data:table==='twd_academy_content'&&access()?content:table==='twd_academy_payments'&&['pending','approved'].includes(get())?payment():null}),upsert:async()=>({}),then(ok){return Promise.resolve({data:table==='twd_academy_payments'&&['pending','approved'].includes(get())?[payment()]:[]}).then(ok)}};return query}};
}`;
await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
try{browser=await chromium.launch({headless:true});const base='http://127.0.0.1:'+server.address().port;
 const ctx=await browser.newContext();
 await ctx.route('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm',r=>r.fulfill({contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:mock}));
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const state of ['guest','unpaid','pending','admin']){
  await page.goto(base+'/professional-academy.html');
  await page.evaluate(s=>sessionStorage.setItem('mockState',s),state);
  for(const track of bodies.map(b=>b.id)){
   await page.goto(base+'/professional-academy.html?track='+track+'#'+track);
   await page.waitForURL('**/professional-academy.html?checkout=1&track=*#payment');
   await page.locator('#payment').waitFor();
   await page.waitForFunction(()=>!document.getElementById('status').textContent.includes('Connecting'));
   assert.equal(await page.locator('#startExam').count(),0);
   assert.equal(await page.evaluate(()=>window.protectedReads),0,'Unpaid browser must not request protected content');
   assert.equal(await page.locator('#exam').isVisible(),false);
   assert.equal(await page.locator('body').innerText().then(t=>t.includes('PRIVATE MOCK QUESTION FIXTURE')),false);
  }
  console.log('PASS '+state+' cannot load protected questions for any of the 51 exam tracks (zero protected requests)');
 }
 for(const state of ['guest','unpaid','approved','admin']){
  await page.evaluate(s=>sessionStorage.setItem('mockState',s),state);
  await page.goto(base+'/professional-academy.html');
  await page.waitForFunction(()=>!document.getElementById('status').textContent.includes('Connecting'));
  await page.locator('[data-select="COREN"] h3').click();
  await page.waitForURL('**/professional-academy.html?checkout=1&track=COREN#payment');
  await page.locator('#payment').waitFor();
  await page.waitForFunction(()=>!document.getElementById('checkoutNotice').textContent.includes('Checking'));
  assert.equal(await page.locator('#startExam').count(),0);
  assert.equal(await page.locator('#exam').isVisible(),false);
  assert.equal(await page.evaluate(()=>window.protectedReads),0);
  assert.equal(await page.locator('#checkoutLogin').isVisible(),state==='guest');
  assert.equal(await page.locator('#checkoutTransfer').isVisible(),false);
  assert.equal(await page.locator('#academyPayNow').isVisible(),['unpaid','admin'].includes(state));
  if(['unpaid','admin'].includes(state)){await page.click('#academyPayNow');await page.locator('#transferInstructions').waitFor();await page.locator('#payForm').waitFor();}
  assert.equal(await page.locator('#checkoutContinue').isVisible(),state==='approved');
  if(state==='admin')assert.match(await page.locator('#checkoutNotice').innerText(),/₦3,000/);
  console.log('PASS immediate checkout after clicking COREN title: '+state);
 }
 await page.evaluate(()=>sessionStorage.setItem('mockState','unpaid'));
 await page.goto(base+'/professional-academy.html');
 await page.waitForFunction(()=>!document.getElementById('status').textContent.includes('Connecting'));
 await page.selectOption('#trackSelect','COREN');
 await page.waitForURL('**/professional-academy.html?checkout=1&track=COREN#payment');
 await page.locator('#academyPayNow').waitFor();await page.click('#academyPayNow');await page.locator('#transferInstructions').waitFor();await page.locator('#payForm').waitFor();
 assert.equal(await page.locator('#startExam').count(),0);
 console.log('PASS dropdown selection opens ₦3000 checkout without exam');
 await page.fill('#payer','Synthetic Candidate');
 await page.fill('#reference','TEST-REFERENCE');
 await page.fill('#paidOn','2026-12-16');
 await page.locator('#academyReceipt').setInputFiles({name:'test.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4 SYNTHETIC TEST')});
 await page.locator('#payForm button[type=submit]').click();
 await page.getByText('Receipt submitted — waiting for management',{exact:false}).waitFor();
 assert.equal(await page.locator('#payForm').isVisible(),false);
 assert.equal(await page.locator('#transferInstructions').isVisible(),false);
 assert.equal(await page.locator('#exam').isVisible(),false);
 assert.equal(await page.evaluate(()=>window.protectedReads),0);
 await page.evaluate(()=>sessionStorage.setItem('mockState','approved'));
 await page.waitForURL('**/professional-academy.html?track=COREN#COREN',{timeout:12000});
 await page.locator('#startExam').waitFor();
 console.log('PASS receipt submission remains locked; simulated management approval automatically opens selected exam');

 await page.evaluate(()=>sessionStorage.setItem('mockState','approved'));
 await page.goto(base+'/professional-academy.html?track=COREN#COREN');
 await page.locator('#startExam').waitFor();await page.click('#startExam');
 await page.getByText('PRIVATE MOCK QUESTION FIXTURE').waitFor();
 await page.locator('#examForm button').click();await page.getByText('PRIVATE REVIEW FIXTURE').waitFor();
 await page.evaluate(()=>sessionStorage.setItem('mockState','unpaid'));
 await page.click('#retry');
 await page.getByText('Verified ₦3,000 Academy access is required',{exact:false}).waitFor();
 assert.equal(await page.locator('#exam').isVisible(),false);
 assert.equal(await page.locator('#startExam').count(),0);
 await page.evaluate(()=>sessionStorage.setItem('mockState','approved'));
 await page.goto(base+'/professional-academy.html?track=TOEFL#TOEFL');
 await page.locator('#startExam').waitFor();await page.click('#startExam');
 await page.getByText('PRIVATE MOCK QUESTION FIXTURE').waitFor();
 await page.evaluate(()=>window.mockSignOut());
 await page.waitForURL('**/professional-academy.html?checkout=1&track=TOEFL#payment');
 await page.locator('#payment').waitFor();
 assert.equal(await page.locator('#exam').isVisible(),false);
 assert.deepEqual(errors,[]);
 console.log('PASS approved candidate can take exam; revoked access blocks retake; logout clears exam');
 await ctx.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}
