(() => {
'use strict';
const form=document.getElementById('brief'), status=document.getElementById('status');
const get=(data,key)=>String(data.get(key)||'').trim();
function draft(data){
return ['Hello TW&D Engineering Consult & Services Ltd,','I would like to discuss an international project or partnership.','','Name / organisation: '+get(data,'name'),'Email: '+get(data,'email'),'Country of residence: '+get(data,'residence'),'Project location: '+get(data,'location'),'Service: '+get(data,'service'),'Timeline: '+get(data,'timeline'),'Budget: '+(get(data,'budget')||'To be discussed')+' ('+get(data,'currency')+')','Project brief: '+get(data,'details'),'','Please advise on the next steps.'].join('\n');
}
form.addEventListener('submit',event=>{
event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);
if(['name','residence','location','details'].some(k=>!get(data,k))){status.textContent='Please complete all required fields.';return;}
const channel=event.submitter?.value==='whatsapp'?'whatsapp':'email',body=draft(data);
const url=channel==='whatsapp'?'https://wa.me/2348035774420?text='+encodeURIComponent(body):'mailto:contacts@twdengineeringconsult.com?subject='+encodeURIComponent('International project / partnership enquiry')+'&body='+encodeURIComponent(body);
status.textContent='Your draft is ready. Review it in your '+(channel==='whatsapp'?'WhatsApp':'email')+' application and press Send.';
window.location.assign(url);
});
document.getElementById('copy').addEventListener('click',async()=>{
const link='https://twdengineeringconsult.com/international.html';
try{await navigator.clipboard.writeText(link);document.getElementById('share-status').textContent='Company page link copied.';}catch{window.prompt('Copy this company page link:',link);}
});
})();