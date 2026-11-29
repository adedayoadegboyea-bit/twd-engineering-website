// Progressive disclosure for the existing Design Studio. No inputs or workflows are removed.
export function simplifyStudio(){
 const $=id=>document.getElementById(id),form=$('designForm'),brief=document.querySelector('.brief-panel'),preview=document.querySelector('.preview-panel'),grid=document.querySelector('.ds-grid');
 if(!form||!brief||!preview||!grid||document.body.classList.contains('studio-compact'))return;
 document.body.classList.add('studio-compact');
 const field=id=>$(id)?.closest('label');
 const details=(title,items,open=false)=>{let d=document.createElement('details');d.className='studio-details';d.open=open;let summary=document.createElement('summary');summary.textContent=title;d.append(summary);let body=document.createElement('div');body.className='studio-details-content';for(let item of items.filter(Boolean))body.append(item);d.append(body);return d};
 const fieldGroup=(ids)=>{let g=document.createElement('div');g.className='field-grid';ids.forEach(id=>{let l=field(id);if(l)g.append(l)});return g};
 const mainFields=form.querySelector(':scope > .field-grid');
 const basic=fieldGroup(['buildingPreset','storeys','width','depth']);
 basic.classList.add('studio-basic-fields');
 const contact=details('Client & project information',[fieldGroup(['projectName','clientName','clientEmail','clientPhone','siteLocation'])]);
 const site=details('Plot, survey & building dimensions',[fieldGroup(['projectType','buildingShape','plotWidth','plotDepth','frontSetback','sideSetback','plotOrientation','floorHeight'])]);
 const layout=details('Rooms & layout',[fieldGroup(['roomNames','roomCount','primarySplitX','primarySplitY','partitionDirection'])]);
 const appearance=mainFields.querySelector('.design-customizer:not(.drawing-package)');
 const finish=details('Roof, façade & interior finishes',[fieldGroup(['roofType','customRoof']),appearance]);
 const deliverables=details('Request professional drawing services',[$('drawingPackage')]);
 const req=field('requirements');if(req){req.querySelector('textarea').rows=2;req.classList.add('studio-requirements')}
 const advanced=details('Advanced settings',[layout,site,finish,contact,deliverables,req]);mainFields.replaceChildren(basic,advanced);
 // Required client fields remain part of the same form. Reveal invalid collapsed inputs.
 form.addEventListener('invalid',e=>{for(let d=e.target.closest('details');d;d=d.parentElement?.closest('details'))d.open=true},true);
 const intro=document.querySelector('.ds-intro');
 if(intro){intro.querySelector('h1').textContent='Design Studio';const p=intro.querySelector('p:not(.eyebrow)');if(p)p.textContent='Choose a template and building size. Explore the design, then request professional drawings.';const note=intro.querySelector('.notice');if(note)note.textContent='Preliminary designs only. Construction requires professional review and approval.'}
 const auth=$('studioAccess');if(auth){let d=details('Account · sign in or create an account',[]);auth.before(d);d.querySelector('.studio-details-content').append(auth);auth.querySelector('#studioForgotPassword')?.addEventListener('click',()=>d.open=true);new MutationObserver(()=>{if(!$('studioRecoveryForm')?.hidden)d.open=true}).observe($('studioRecoveryForm'),{attributes:true,attributeFilter:['hidden']});}
 const briefTitle=brief.querySelector('.panel-title h2');if(briefTitle)briefTitle.textContent='Building brief';
 const briefSub=brief.querySelector('.panel-title p');if(briefSub)briefSub.textContent='Choose a template and enter the building size.';
 $('refreshPreview').textContent='Update design';
 const previewTitle=preview.querySelector('.panel-title h2');if(previewTitle)previewTitle.textContent='Design preview';
 const previewSub=preview.querySelector('.panel-title p');if(previewSub)previewSub.textContent='Switch between plan, model and drawing sheets.';
 const plan=preview.querySelector('.plan-preview'),model=preview.querySelector('.viewer-shell'),mode=$('coordinated3dMode')?.closest('label'),meta=preview.querySelector('.preview-meta');
 const drawingPanel=document.querySelector('[data-sheet]')?.closest('section');
 const tablist=document.createElement('div');tablist.className='studio-tabs';tablist.setAttribute('role','tablist');tablist.setAttribute('aria-label','Design views');
 const panels=document.createElement('div');panels.className='studio-view-panels';
 preview.querySelector('.panel-title').after(tablist);tablist.after(meta,panels);
 const planPanel=document.createElement('div'),modelPanel=document.createElement('div'),sheetsPanel=document.createElement('div');
 planPanel.append(plan);modelPanel.append(model);if(mode)modelPanel.append(mode);if(drawingPanel){drawingPanel.classList.add('studio-sheet-panel');sheetsPanel.append(drawingPanel)}
 const planHeading=plan.querySelector('.plan-head h3');if(planHeading)planHeading.textContent='Floor plan';
 const planSub=plan.querySelector('.plan-head span');if(planSub)planSub.textContent='Concept · dimensions in mm';
 const planTools=document.createElement('div');planTools.className='studio-plan-tools';plan.prepend(planTools);const floorField=field('floorPlanLevel');if(floorField){floorField.classList.add('studio-floor-picker');floorField.querySelector('select')?.setAttribute('form','designForm');planTools.prepend(floorField);floorField.querySelector('select')?.addEventListener('change',()=>form.dispatchEvent(new Event('change',{bubbles:true})))}
 for(let id of ['downloadSvg','downloadPng'])if($(id))planTools.append($(id));
 if($('downloadSvg'))$('downloadSvg').textContent='SVG';if($('downloadPng'))$('downloadPng').textContent='PNG';
 const zoom=document.createElement('button');zoom.type='button';zoom.className='secondary';zoom.textContent='Enlarge plan';zoom.addEventListener('click',()=>{let on=plan.classList.toggle('studio-plan-zoom');zoom.textContent=on?'Fit plan':'Enlarge plan'});planTools.append(zoom);
 const actions=model.querySelector('.viewer-actions');
 if(actions){
  const views=details('More views',['viewRear','viewSide','viewLeft','viewTop','viewInterior','viewReset','retryPreview','viewLighting'].map($));
  const downloads=details('Download 3D',['download3d4k','download3d6k','download3d8k','download3dJpg','downloadGlb','download3dObj'].map($));
  actions.append(views,downloads);views.classList.add('studio-toolbar-menu');downloads.classList.add('studio-toolbar-menu');
 }
 const entries=[['model','3D model',modelPanel],['plan','Floor plan',planPanel],...(drawingPanel?[['sheets','Drawing sheets',sheetsPanel]]:[])];
 function activate(key){for(let [k,_,p] of entries){let active=k===key,b=$('studio-tab-'+k);p.hidden=!active;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1}if(key==='model'){requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))}}
 for(let [key,title,p] of entries){p.id='studio-view-'+key;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','studio-tab-'+key);panels.append(p);let b=document.createElement('button');b.type='button';b.id='studio-tab-'+key;b.setAttribute('role','tab');b.setAttribute('aria-controls',p.id);b.textContent=title;b.addEventListener('click',()=>activate(key));tablist.append(b)}
 tablist.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let at=entries.findIndex(([k])=>$('studio-tab-'+k)===document.activeElement);let next=e.key==='Home'?0:e.key==='End'?entries.length-1:(at+(e.key==='ArrowRight'?1:-1)+entries.length)%entries.length;activate(entries[next][0]);$('studio-tab-'+entries[next][0]).focus()});
 activate('model');
 const documents=$('takeoffPanel'),payments=$('paymentPanel');
 if(documents&&payments){let services=details('Project documents, quotations & payments',[documents,payments]);services.classList.add('studio-services');grid.after(services);for(let el of [documents,payments])el.style.marginTop='0'}
}
