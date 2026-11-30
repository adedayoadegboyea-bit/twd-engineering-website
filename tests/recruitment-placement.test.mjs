import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const source=await readFile(new URL('../recruitment/Code.gs',import.meta.url),'utf8');
const context=vm.createContext({console,Utilities:{DigestAlgorithm:{SHA_256:'sha256'},Charset:{UTF_8:'utf8'},computeDigest:(_,v)=>Array.from(createHash('sha256').update(v).digest()),formatDate:d=>new Date(d).toISOString().slice(0,10)},PropertiesService:{getScriptProperties:()=>({getProperty:k=>k==='SHEET_ID'?'test-sheet':null})}});
vm.runInContext(source,context);
const input={program:'SIWES',institution:'Example University',course:'Civil Engineering',registration:'TEST-001',start:'2027-01-04',end:'2027-06-30',recipient:'SIWES Coordinator',address:'Example address'};
const id='TWD-20261130-110000-ABC123',code='a'.repeat(64);
test('validate both placement programmes and real calendar dates',()=>{
 assert.equal(context.validatePlacement_(input).program,'SIWES');
 assert.equal(context.validatePlacement_({...input,program:'NYSC'}).program,'NYSC');
 for(const bad of [{program:'OTHER'},{end:'2026-01-01'},{start:'2027-02-30'},{recipient:''},{registration:'x'.repeat(101)}])assert.throws(()=>context.validatePlacement_({...input,...bad}));
});
test('letter renders approved applicant data safely and identifies authorised CEO',()=>{
 const v=[];v[0]=id;v[2]='Test <script> name';const record={details:input,values:['','', 'TWD-PL-TEST',new Date('2026-11-30T12:00:00Z')]};
 const html=context.placementLetterHtml_(v,record,'');
 assert(html.includes('TWD-PL-TEST'));assert(html.includes('Engr. Adedayo Abiola Adegboye'));assert(html.includes('SIWES'));assert(!html.includes('<script>'));assert(html.includes('does not certify completion'));
});
test('unauthorised or revoked letters cannot reach PDF conversion',()=>{
 const row=[];row[0]=id;row[2]='Test applicant';row[5]='SIWES / Industrial Training Placement';row[13]='Under Review';
 context.SpreadsheetApp={openById:()=>({getSheetByName:()=>({getDataRange:()=>({getValues:()=>[[],row]})})})};
 context.placementRecord_=()=>({details:input,values:[id,'','TWD-PL-TEST',new Date(),context.placementHash_(code),'SENT']});
 let converted=0;
 context.Utilities.newBlob=()=>{converted++;throw Error('Conversion should never run')};
 assert.throws(()=>context.downloadPlacementLetter(id,'b'.repeat(64)),/not found/);
 assert.throws(()=>context.downloadPlacementLetter(id,code),/not currently approved/);
 row[13]='Placement Approved';row[5]='Site Engineer';assert.throws(()=>context.downloadPlacementLetter(id,code),/not currently approved/);
 assert.equal(converted,0);
});
test('approved reference and correct private code return a server-generated PDF',()=>{
 const row=[];row[0]=id;row[2]='Test applicant';row[5]='SIWES / Industrial Training Placement';row[13]='Placement Approved';
 context.SpreadsheetApp={openById:()=>({getSheetByName:()=>({getDataRange:()=>({getValues:()=>[[],row]})})})};
 context.placementRecord_=()=>({details:input,values:[id,'','TWD-PL-TEST',new Date(),context.placementHash_(code),'SENT']});
 const bytes=Array.from(Buffer.from('%PDF-1.4\n'+'x'.repeat(130)));
 context.Utilities.newBlob=(html,type)=>{assert(html.includes('Test applicant'));assert.equal(type,'text/html');return {getAs(t){assert.equal(t,'application/pdf');return this},setName(){return this},getBytes(){return bytes}}};
 context.Utilities.base64Encode=b=>Buffer.from(b).toString('base64');
 const r=context.downloadPlacementLetter(id,code);assert.equal(r.fileName,'TWD-PL-TEST.pdf');assert.equal(r.mimeType,'application/pdf');
});

test('public letter endpoint only accepts the intended action and checks approval',()=>{
 const fakeContent={MimeType:{JSON:'application/json'},createTextOutput:text=>({text,setMimeType(){return this}})};
 context.ContentService=fakeContent;
 const old=context.downloadPlacementLetter;
 let calls=0;context.downloadPlacementLetter=(id,code)=>{calls++;assert.equal(id,'TWD-TEST-123456');assert.equal(code,'a'.repeat(64));return {ok:true,mimeType:'application/pdf',base64:'mock'}};
 try{
  assert.equal(context.placementLetterPost_({postData:{contents:'{}'}}),null);
  assert.equal(context.placementLetterPost_({postData:{contents:'{"action":"unknown"}'}}),null);
  const result=context.doPost({postData:{contents:JSON.stringify({action:'download_placement_letter',applicationId:'TWD-TEST-123456',code:'a'.repeat(64)})}});
  assert.equal(JSON.parse(result.text).ok,true);
  assert.equal(calls,1);
 }finally{context.downloadPlacementLetter=old;}
});
test('dedicated website download page posts secrets rather than redirecting to application',async()=>{
 const html=await readFile(new URL('../placement-letter.html',import.meta.url),'utf8');
 assert(html.includes("action:'download_placement_letter'"));
 assert(html.includes("method:'POST'"));
 assert(html.includes('URL.createObjectURL'));
 assert(!html.includes('page=placement'));
 const careers=await readFile(new URL('../careers.html',import.meta.url),'utf8');
 assert(careers.includes('href="placement-letter.html">Download approved placement letter'));
});

test('aptitude invitation retries automatically with unchanged credentials',()=>{
 const sourceProps=new Map(),v=Array(32).fill('');
 v[0]='TWD-TEST-001';v[2]='Test Applicant';v[3]='test@example.test';v[5]='SIWES / Industrial Training Placement';v[13]='Approved';
 const sheet={getLastRow:()=>2,getRange:(r,c,n=1,m=1)=>({getValues:()=>[v.slice(c-1,c-1+m)],setValues:rows=>rows[0].forEach((x,i)=>v[c-1+i]=x),setValue:x=>{v[c-1]=x},clearContent:()=>{v[c-1]=''},getSheet:()=>sheet,getRow:()=>r})};
 const row=sheet.getRange(2,1,1,32);
 const local=vm.createContext({console,PropertiesService:{getScriptProperties:()=>({getProperty:k=>sourceProps.get(k)||null,setProperty:(k,val)=>sourceProps.set(k,val),deleteProperty:k=>sourceProps.delete(k)})},Utilities:{getUuid:()=>'test-uuid',computeHmacSha256Signature:()=>Array(32).fill(7),base64EncodeWebSafe:()=>'stableTestCredential0123456789',computeDigest:()=>Array(32).fill(3),DigestAlgorithm:{SHA_256:'sha'},Charset:{UTF_8:'utf8'}},SpreadsheetApp:{flush(){}},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})}});
 vm.runInContext(source,local);
 let fail=true,emails=[];local.sendTransactionalEmail_=(to,subject,body)=>{emails.push(body);if(fail)throw Error('Temporary mail outage');return true};
 assert.match(local.approveApplicantForAptitude_(row),/retry automatically/);
 assert.equal(v[31],'PENDING');assert.equal(local.processAptitudeInvitationQueue_(sheet,3),0);
 const hash=v[29];sourceProps.set(local.aptitudeRetryKey_(v[0]),JSON.stringify({attempts:1,next:0}));fail=false;
 assert.equal(local.processAptitudeInvitationQueue_(sheet,3),1);
 assert.equal(v[31],'SENT');assert.equal(v[29],hash);assert.equal(emails[0],emails[1]);
 assert.equal(local.processAptitudeInvitationQueue_(sheet,3),0);
 v[13]='Not Selected';v[31]='PENDING';assert.equal(local.processAptitudeInvitationQueue_(sheet,3),0);
 assert.equal(emails.length,2);
});
test('main application dropdown routes placement applicants to placement submission',async()=>{
 const html=await readFile(new URL('../recruitment/Application.html',import.meta.url),'utf8');
 assert(html.includes('value="NYSC Corps Member Placement"'));
 assert(html.includes('value="SIWES / Industrial Training Placement"'));
 assert(html.includes('runner.submitPlacementApplication(data)'));
 assert(html.includes('runner.submitApplication(data)'));
});
