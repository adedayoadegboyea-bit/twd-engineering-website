import {buildBook} from './pdf.mjs';
const status=document.getElementById('status');
const search=document.getElementById('search');
search.addEventListener('input',()=>{
 const query=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 let visible=0;
 for(const card of document.querySelectorAll('.chapter')){
  card.hidden=!query.every(word=>card.dataset.search.includes(word));
  if(!card.hidden)visible++;
 }
 document.getElementById('empty').hidden=visible>0;
});
document.getElementById('library').addEventListener('click',event=>{
 const button=event.target.closest('button[data-chapter][data-lesson]');
 if(!button||button.disabled)return;
 button.disabled=true;status.textContent='Preparing your selected lesson…';
 try{
  const result=buildBook(button.dataset.chapter,Number(button.dataset.lesson));
  const url=URL.createObjectURL(new Blob([result.bytes],{type:'application/pdf'}));
  const link=document.createElement('a');link.href=url;link.download=result.filename;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  status.textContent='Your '+result.pages+'-page lesson PDF is ready. Check your downloads.';
 }catch(error){status.textContent='Unable to generate this lesson. Please use the chapter PDF link instead.';console.error(error);}
 finally{button.disabled=false;}
});
