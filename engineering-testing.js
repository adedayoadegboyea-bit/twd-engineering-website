(() => {
'use strict';
const form=document.getElementById('testing-form'),status=document.getElementById('status'),category=document.getElementById('category');
document.querySelectorAll('[data-category]').forEach(a=>a.addEventListener('click',()=>{category.value=a.dataset.category;}));
form.addEventListener('submit',event=>{
 event.preventDefault();if(!form.reportValidity())return;
 const data=new FormData(form),get=k=>String(data.get(k)||'').trim();
 if(['name','email','location','category','details'].some(k=>!get(k))){status.textContent='Complete the required fields.';return;}
 const message=['Hello TW&D Engineering Consult & Services Ltd,','I would like a quotation for engineering testing.','','Name / organisation: '+get('name'),'Email: '+get('email'),'Telephone: '+(get('phone')||'Not supplied'),'Project location: '+get('location'),'Testing category: '+get('category'),'Specific test / purpose: '+get('details'),'Project stage: '+get('stage'),'Preferred date: '+(get('date')||'To be discussed'),'','Please confirm the method, availability, mobilisation and quotation.'].join('\n');
 const email=event.submitter?.value==='email';
 const url=email?'mailto:contacts@twdengineeringconsult.com?subject='+encodeURIComponent('Engineering testing quotation request')+'&body='+encodeURIComponent(message):'https://wa.me/2348035774420?text='+encodeURIComponent(message);
 status.textContent='Your enquiry draft is ready. Review and send it in your '+(email?'email':'WhatsApp')+' application.';
 window.location.assign(url);
});
})();