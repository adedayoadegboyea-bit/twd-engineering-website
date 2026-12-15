import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
const root=process.cwd();
const server=http.createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!path.startsWith(root+'/'))throw Error('invalid path');const body=await readFile(path);res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.svg':'image/svg+xml','.css':'text/css'})[extname(path)]||'application/octet-stream');res.end(body)}catch{res.statusCode=404;res.end('Not found')}});
const mock=`export function createClient(){const session=()=>sessionStorage.getItem('mockGuest')==='yes'?null:{user:{id:'test-user',email:'test@example.invalid'}};
return {auth:{getSession:async()=>({data:{session:session()}}),onAuthStateChange:()=>({}),signOut:async()=>({})},functions:{invoke:async()=>({data:{ok:true}})},rpc:async(name,{p_action:a,p})=>{
if(name!=='twd_ndt_service')return {error:{message:'unexpected RPC'}};
if(a==='status'){const submitted=sessionStorage.getItem('mockSubmitted');return {data:{ready:true,version:3,admin:false,orders:submitted?[{id:'test-order',amount:20000,bank:'Moniepoint',reference:'TEST-ONLY',paid_on:'2026-01-01',status:'pending'}]:[]}}}
if(a==='validate'){if(p.input.rows.some(r=>r.raw==='34,36'))return {error:{message:'No usable measurements; correct inputs before generating the report',code:'P0001'}};return {data:{valid:true}}}
if(a==='prepare'){sessionStorage.setItem('mockPrepared',JSON.stringify(p.input));return {data:{id:'test-checkout',amount:20000,currency:'NGN',project:p.input.project,recipient:'TW&D ENGINEERING CONSULT & SERVICES LTD',flutterwave:false,accounts:[{bank:'Moniepoint',number:'6365401118'},{bank:'Premium Trust Bank',number:'0040278142'}]}}}
if(a==='submit'){if(p.checkout_id!=='test-checkout'||!p.receipt_base64)return {error:{message:'bad evidence'}};sessionStorage.setItem('mockSubmitted','yes');return {data:{id:'test-order',status:'pending'}}}
return {error:{message:'unexpected '+a}}}}}`;
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true});
 const base='http://127.0.0.1:'+server.address().port;
 for(const [button,viewport,guest] of [['#analyse',{width:390,height:844},true],['#ndtPayNow',{width:1280,height:900},false]]){
  const context=await browser.newContext({viewport});
  await context.route('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm',r=>r.fulfill({contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:mock}));
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ndt-analysis.html');
  if(guest)await page.evaluate(()=>sessionStorage.setItem('mockGuest','yes'));
  await page.selectOption('#testMode','upv');assert.equal(await page.getByRole('textbox',{name:'Raw rebound readings'}).isVisible(),false);await page.selectOption('#testMode','rebound');assert.equal(await page.getByRole('spinbutton',{name:'Path mm'}).isVisible(),false);await page.selectOption('#testMode','other');assert.equal(await page.getByRole('spinbutton',{name:'Other measured value'}).isVisible(),true);await page.selectOption('#testMode','combined');
  await page.locator('#project').fill('Synthetic browser test');
  await page.locator('#date').fill('2026-01-01');
  await page.getByRole('textbox',{name:'Member',exact:true}).fill('C1');
  await page.getByRole('textbox',{name:'Raw rebound readings'}).fill(guest?'34,36':'34,36,38,35,36,37,34,38,36');
  if(!guest){await page.evaluate(()=>{sessionStorage.setItem('twd.ndt.draft.v2',JSON.stringify(collectInput()));sessionStorage.setItem('twd.ndt.checkout.v2',JSON.stringify({requested:true}))});await page.reload();await page.locator('#ndtContinue').waitFor({state:'visible'});assert.equal(await page.locator('#ndtPayment').isVisible(),false);assert.doesNotMatch(await page.locator('#checkoutStatus').textContent(),/Choose a payment method/);await page.click('#ndtContinue')}else await page.click(button);
  await page.waitForURL('**/payments.html?service=ndt&revision=11#checkout');
  if(guest){
   await page.locator('#ndtLogin').waitFor({state:'visible'});
   assert.equal(await page.locator('#ndtLogin').getAttribute('href'),'account.html?next=ndt');
   await page.evaluate(()=>sessionStorage.removeItem('mockGuest'));
   await page.reload();
  }
  if(guest){await page.locator('#checkoutStatus').filter({hasText:'No usable measurements'}).waitFor();assert.equal(await page.locator('#ndtPayment').isVisible(),false);assert.match(await page.locator('#ndtMeasurementHints').textContent(),/2 reading\(s\) entered/);await page.click('#ndtEditHere');await page.getByRole('textbox',{name:'Raw rebound readings'}).fill('34,36,38,35,36,37,34,38,36');await page.click('#analyse');}
  await page.locator('#ndtPayment').waitFor({state:'visible'});
  assert.match(await page.locator('#ndtAmount').textContent(),/20,000/);
  assert.match(await page.locator('#ndtBanks').textContent(),/6365401118/);
  assert.match(await page.locator('#ndtBanks').textContent(),/0040278142/);
  assert.equal(await page.locator('#ndtPayProject').textContent(),'Synthetic browser test');
  assert.equal(await page.locator('#ndtContinue').isVisible(),false);
  assert.match(await page.locator('#checkoutStatus').textContent(),/Choose a payment method/);
  assert.equal(await page.locator('#paymentDirectory').isVisible(),false);
  assert.equal(await page.locator('#inputs').isVisible(),false);
  const prepared=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('mockPrepared')));
  assert.equal(prepared.rows[0].n,'C1');
  await page.locator('#ndtPayer').fill('Synthetic payer');
  await page.locator('#ndtRef').fill('TEST-ONLY');
  await page.locator('#ndtDate').fill('2026-01-01');
  await page.locator('#ndtReceipt').setInputFiles({name:'synthetic.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\nSYNTHETIC TEST')});
  await page.locator('#ndtPayForm button[type=submit]').click();
  await page.locator('#checkoutStatus').filter({hasText:'Receipt received'}).waitFor();
  assert.equal(await page.locator('#ndtPayment').isVisible(),false);
  assert.deepEqual(errors,[]);
  await context.close();
  console.log('PASS '+button+' routes to central checkout, preserves readings, displays bank accounts and records simulated evidence.');
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
