// TW&D vector architectural concept sheets. All geometry is in metres.
// Preliminary only: survey, circulation, structure, egress and approvals require professional review.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const mm=n=>Math.round(n*1000);
const levels=['ground','first','second','third'];
export function footprint(w,d,kind){
 const shape=kind==='L'?[[0,0],[1,0],[1,.5],[.5,.5],[.5,1],[0,1]]:
 kind==='U'?[[0,0],[1,0],[1,1],[.78,1],[.78,.42],[.22,.42],[.22,1],[0,1]]:
 kind==='H'?[[0,0],[.33,0],[.33,.28],[.67,.28],[.67,0],[1,0],[1,1],[.67,1],[.67,.72],[.33,.72],[.33,1],[0,1]]:
 kind==='T'?[[0,0],[1,0],[1,.45],[.67,.45],[.67,1],[.33,1],[.33,.45],[0,.45]]:[[0,0],[1,0],[1,1],[0,1]];
 return [shape,...(kind==='courtyard'?[[[.33,.33],[.33,.67],[.67,.67],[.67,.33]]]:[])].map(r=>r.map(([x,y])=>[x*w,y*d]));
}
export function area(rings){return Math.abs(rings.reduce((s,r)=>s+r.reduce((a,p,i)=>{const q=r[(i+1)%r.length];return a+p[0]*q[1]-q[0]*p[1]},0)/2,0))}
function inside(x,y,rings){let hit=false;for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit}return hit}
const line=(x,y,X,Y,stroke='#24364b',sw=.045,extra='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+stroke+'" stroke-width="'+sw+'" '+extra+'/>';
const rect=(x,y,w,h,fill='#fff',stroke='#24364b',sw=.035)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const label=(x,y,t,size=.22,anchor='middle',color='#172d47')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="Arial,sans-serif" font-size="'+size+'" fill="'+color+'">'+esc(t)+'</text>';
const path=(rings)=>rings.map(r=>'M '+r.map(p=>p.join(' ')).join(' L ')+' Z').join(' ');
function dim(x,y,X,Y,t,size=.23){const dx=X-x,dy=Y-y,l=Math.hypot(dx,dy)||1,tx=dx/l*.1,ty=dy/l*.1;return line(x,y,X,Y,'#64748b',.025)+line(x-tx+ty,y-ty-tx,x+tx-ty,y+ty+tx,'#64748b',.035)+line(X-tx+ty,Y-ty-tx,X+tx-ty,Y+ty+tx,'#64748b',.035)+label((x+X)/2,(y+Y)/2-.12,t,size)}
function gridRooms(w,d,rings,n,sx=.5,sy=.5,direction='mixed'){
 // Rectilinear decomposition respects courtyard and wing openings.
 let xs=[...new Set(rings.flat().map(p=>p[0]))].sort((a,b)=>a-b),ys=[...new Set(rings.flat().map(p=>p[1]))].sort((a,b)=>a-b);
 let cells=[];for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){let x=xs[i],y=ys[j],a=xs[i+1]-x,b=ys[j+1]-y;if(inside(x+a/2,y+b/2,rings))cells.push({x,y,w:a,h:b})}
 // Combine adjacent equal-width strips before subdivision.
 let changed=true;while(changed){changed=false;outer:for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++){let a=cells[i],b=cells[j],eq=(x,y)=>Math.abs(x-y)<1e-8;let c;if(eq(a.x,b.x)&&eq(a.w,b.w)&&(eq(a.y+a.h,b.y)||eq(b.y+b.h,a.y)))c={x:a.x,y:Math.min(a.y,b.y),w:a.w,h:a.h+b.h};else if(eq(a.y,b.y)&&eq(a.h,b.h)&&(eq(a.x+a.w,b.x)||eq(b.x+b.w,a.x)))c={x:Math.min(a.x,b.x),y:a.y,w:a.w+b.w,h:a.h};if(c){cells.splice(j,1);cells.splice(i,1,c);changed=true;break outer}}}
 while(cells.length<n){let candidates=cells.map((c,i)=>({c,i})).sort((a,b)=>b.c.w*b.c.h-a.c.w*a.c.h);let found=false;for(let {c,i} of candidates){let vertical=direction==='vertical'||(direction!=='horizontal'&&c.w>=c.h);if(vertical&&c.w<3&&c.h>=3)vertical=false;if(!vertical&&c.h<3&&c.w>=3)vertical=true;let f=clamp(vertical?sx:sy,.3,.7);if((vertical?c.w:c.h)*Math.min(f,1-f)<1.2)continue;let a={...c},b={...c};if(vertical){a.w=c.w*f;b.x=c.x+a.w;b.w=c.w-a.w}else{a.h=c.h*f;b.y=c.y+a.h;b.h=c.h-a.h}cells.splice(i,1,a,b);found=true;break}if(!found)break}
 return cells.sort((a,b)=>a.y-b.y||a.x-b.x)
}
function furniture(c,name){let {x,y,w,h}=c;let z=Math.min(w,h);if(z<1.8)return '';let a=x+.22,b=y+.22,f=Math.min(w-.44,1.6),g=Math.min(h-.44,2);if(/bedroom|master bed/i.test(name))return rect(a,b,f,g,'#e4dcd0','#718096')+rect(a+.08,b+.08,f-.16,.36,'#fff','#718096');if(/wc|bath|toilet/i.test(name))return rect(a,b,.5,.7,'#fff','#789')+'<ellipse cx="'+(a+.25)+'" cy="'+(b+.4)+'" rx=".17" ry=".23" fill="none" stroke="#789" stroke-width=".035"/>'+rect(a+.65,b,.55,.45,'#fff','#789');if(/kitchen/i.test(name))return rect(a,b,Math.min(w-.44,3),.6,'#d5dce0','#789');if(/stair/i.test(name))return Array.from({length:10},(_,i)=>line(a,b+i*g/10,a+f,b+i*g/10,'#789',.025)).join('')+rect(a,b,f,g,'none','#789');if(/living|lounge|reception/i.test(name))return rect(a,b,f,.7,'#d5dce0','#789')+rect(a,b+.88,.75,.55,'#e4dcd0','#789');if(/class|office|study|dining/i.test(name))return rect(a,b,f,.8,'#e4dcd0','#789');return ''}
function corridorRooms(w,d,n,names,p,cfg){
 // A double-loaded hall concept for sufficiently sized rectangular buildings.
 // The hall is a gross zone, not a certified accessible corridor.
 const institutional=/school|institutional|commercial|office/i.test(p.type||'');
 const hall= institutional?2.1:1.5, left=(w-hall)*clamp(+cfg.split_x||.5,.35,.65),right=w-left-hall;
 if(left<2.5||right<2.5||d<7||d/Math.ceil(n/2)<2.4)return null;
 const rooms=[],lc=Math.ceil(n/2),rc=n-lc;
 for(let side=0;side<2;side++){
  const count=side===0?lc:rc,x=side===0?0:left+hall,ww=side===0?left:right;
  let y=0;
  for(let j=0;j<count;j++){
   const h=j===count-1?d-y:d/count;
   rooms.push({x,y,w:ww,h,name:names[rooms.length]||'Room '+(rooms.length+1)});y+=h;
  }
 }
 rooms.push({x:left,y:0,w:hall,h:d,name:'Circulation',circulation:true});return rooms;
}
export function model(p){
 const w=clamp(+p.w||12,4,80),d=clamp(+p.d||18,4,80),n=clamp(Math.round(+p.n||1),1,4),h=clamp(+p.h||3.2,2.7,5),rings=footprint(w,d,p.shape);
 const floors=levels.slice(0,n).map((key,i)=>{let cfg=p.layouts?.[key]||{},names=String(p.names?.[key]||'').split(',').map(s=>s.trim()).filter(Boolean);let count=clamp(Math.max(+cfg.room_count||4,names.length),2,12);let rooms=(p.shape==='rectangle'&&count>=3?corridorRooms(w,d,count,names,p,cfg):null)||gridRooms(w,d,rings,count,+cfg.split_x||.5,+cfg.split_y||.5,cfg.partition_direction).map((c,i)=>({...c,name:names[i]||'Zone '+(i+1)}));return {key,i,rooms}});
 return {...p,w,d,n,h,rings,floors,area:area(rings)}
}
// Build shared boundary segments, splitting at every adjoining room vertex.
function wallsForFloor(m,f){
 let segments=new Map();
 for(let c of f.rooms){
  for(let [axis,k,a,b] of [['h',c.y,c.x,c.x+c.w],['h',c.y+c.h,c.x,c.x+c.w],['v',c.x,c.y,c.y+c.h],['v',c.x+c.w,c.y,c.y+c.h]]){
   const cuts=[a,b];for(let r of f.rooms){let v=axis==='h'?[r.x,r.x+r.w]:[r.y,r.y+r.h];for(let q of v)if(q>a+1e-7&&q<b-1e-7)cuts.push(q)}
   const sorted=[...new Set(cuts)].sort((x,y)=>x-y);
   for(let i=1;i<sorted.length;i++){let p=sorted[i-1],q=sorted[i],id=[axis,k,p,q].map(v=>typeof v==='number'?v.toFixed(7):v).join(':');if(!segments.has(id))segments.set(id,{axis,k,a:p,b:q,rooms:[]});segments.get(id).rooms.push(c)}
  }
 }
 return [...segments.values()]
}
export function coordinatedWalls(m,f){
 const segments=wallsForFloor(m,f),used=new Set(),parent=new Map(f.rooms.map(c=>[c,c])),find=c=>{while(parent.get(c)!==c)c=parent.get(c);return c};
 // One indicative opening per selected spanning-tree edge; avoid pretending this resolves circulation.
 for(let s of segments.filter(s=>s.rooms.length===2&&s.b-s.a>=1.35).sort((a,b)=>Number(b.rooms.some(r=>r.circulation))-Number(a.rooms.some(r=>r.circulation))||(b.b-b.a)-(a.b-a.a))){let [a,b]=s.rooms,pa=find(a),pb=find(b);if(pa!==pb){parent.set(pa,pb);s.open='door'}}
 let entrance=segments.filter(s=>s.rooms.length===1&&s.b-s.a>=1.4&&s.axis==='h'&&Math.abs(s.k-m.d)<1e-7).sort((a,b)=>Number(b.rooms[0].circulation)-Number(a.rooms[0].circulation)||(b.b-b.a)-(a.b-a.a))[0]||segments.find(s=>s.rooms.length===1&&s.b-s.a>=1.6);
 if(entrance&&f.i===0)entrance.open='door';
 for(let s of segments.filter(s=>s.rooms.length===1&&!s.open&&s.b-s.a>=1.7).sort((a,b)=>(b.b-b.a)-(a.b-a.a))){let c=s.rooms[0];if(!used.has(c)){s.open='window';used.add(c)}}
 return segments.map(s=>{let length=s.open==='door'?.9:s.open==='window'?Math.min(1.5,(s.b-s.a)*.6):0,mid=(s.a+s.b)/2;return {...s,thickness:s.rooms.length===1?.20:.12,p:mid-length/2,q:mid+length/2,sill:s.open==='window'?.9:0,head:s.open==='window'?Math.min(2.1,m.h-.25):s.open==='door'?Math.min(2.1,m.h-.25):0}});
}

const ink='#18293c',fine='#526273';
const fmt=n=>String(mm(n));
function planWalls(m,f){
 let body='',di=0,wi=0;
 for(let s of coordinatedWalls(m,f)){
  const {axis,k,a,b,rooms,open,p,q}=s,th=s.thickness,point=t=>axis==='h'?[t,k]:[k,t];
  const wall=(a,b)=>{if(b-a<1e-7)return '';return axis==='h'?rect(a,k-th/2,b-a,th,'#c7cdd3',ink,.022):rect(k-th/2,a,th,b-a,'#c7cdd3',ink,.022)};
  if(!open){body+=wall(a,b);continue}
  const length=q-p,[x,y]=point(p),[X,Y]=point(q);body+=wall(a,p)+wall(q,b);
  if(open==='window'){
   wi++;
   for(let off of [-th/2,0,th/2])body+=line(x+(axis==='v'?off:0),y+(axis==='h'?off:0),X+(axis==='v'?off:0),Y+(axis==='h'?off:0),ink,.018);
   body+=axis==='h'?line((x+X)/2,y-th/2,(x+X)/2,y+th/2,ink,.018):line(x-th/2,(y+Y)/2,x+th/2,(y+Y)/2,ink,.018);
   const c=rooms[0],sign=axis==='h'?(c.y+c.h/2>k?1:-1):(c.x+c.w/2>k?1:-1);
   body+=label((x+X)/2+(axis==='v'?sign*.36:0),(y+Y)/2+(axis==='h'?sign*.35:0),'W'+String(wi).padStart(2,'0'),.14,'middle',fine);
  }else{
   di++;
   let c=rooms.find(r=>!r.circulation)||rooms[0],sign=axis==='h'?(c.y+c.h/2>k?1:-1):(c.x+c.w/2>k?1:-1),lx=x+(axis==='v'?sign*length:0),ly=y+(axis==='h'?sign*length:0);
   body+=line(x,y,lx,ly,ink,.025)+'<path d="M '+X+' '+Y+' A '+length+' '+length+' 0 0 '+(axis==='h'?(sign>0?1:0):(sign>0?0:1))+' '+lx+' '+ly+'" stroke="'+fine+'" stroke-width=".017" fill="none"/>';
   body+=label((x+X)/2+(axis==='v'?sign*.36:0),(y+Y)/2+(axis==='h'?sign*.35:0),'D'+String(di).padStart(2,'0'),.14,'middle',fine);
  }
 }
 return body
}
function chain(values,axis,at,edge,fs){
 const sorted=[...new Set(values.map(v=>Math.round(v*1000)/1000))].sort((a,b)=>a-b);
 let out='';
 for(let v of sorted){
  out+=axis==='h'?line(v,edge,v,at+(at<edge?-.12:.12),fine,.012):line(edge,v,at+(at<edge?-.12:.12),v,fine,.012);
  const [x,y]=axis==='h'?[v,at]:[at,v];out+=line(x-.07,y+.07,x+.07,y-.07,ink,.022);
 }
 for(let i=1;i<sorted.length;i++){
  const a=sorted[i-1],b=sorted[i],mid=(a+b)/2,txt=fmt(b-a),size=Math.min(fs,(b-a)/(txt.length*.66));
  if(axis==='h'){out+=line(a,at,b,at,fine,.013);if(size>=.085)out+=label(mid,at-.09,txt,size,'middle',ink)}
  else{out+=line(at,a,at,b,fine,.013);if(size>=.085)out+='<g transform="translate('+(at-.09)+' '+mid+') rotate(-90)">'+label(0,0,txt,size,'middle',ink)+'</g>'}
 }return out
}
function dimensionChains(m,f){
 let x=[0,m.w,...f.rooms.flatMap(c=>[c.x,c.x+c.w])],y=[0,m.d,...f.rooms.flatMap(c=>[c.y,c.y+c.h])];
 let ox=[0,m.w,...m.rings[0].map(p=>p[0])],oy=[0,m.d,...m.rings[0].map(p=>p[1])];
 return chain(x,'h',-.48,0,.19)+chain(ox,'h',-1.02,0,.21)+chain([0,m.w],'h',-1.57,0,.24)+chain(x,'h',m.d+.48,m.d,.19)+chain([0,m.w],'h',m.d+1.02,m.d,.24)+chain(y,'v',-.48,0,.19)+chain(oy,'v',-1.02,0,.21)+chain([0,m.d],'v',-1.57,0,.24)+chain(y,'v',m.w+.48,m.w,.19)+chain([0,m.d],'v',m.w+1.02,m.w,.24);
}
function sectionMarkers(m){
 const x=m.w/2,y=m.d/2,marker=(x,y,t)=>'<circle cx="'+x+'" cy="'+y+'" r=".18" fill="white" stroke="'+ink+'" stroke-width=".025"/>'+label(x,y+.06,t,.18);
 return line(x,-.23,x,m.d+.23,fine,.015,'stroke-dasharray=".24 .12 .04 .12"')+line(-.23,y,m.w+.23,y,fine,.015,'stroke-dasharray=".24 .12 .04 .12"')+marker(x,-.23,'A')+marker(x,m.d+.23,'A')+marker(-.23,y,'B')+marker(m.w+.23,y,'B')
}
export function floorGraphic(m,f){
 let body='<defs><pattern id="wetTile" width=".3" height=".3" patternUnits="userSpaceOnUse"><path d="M 0 0 H .3 V .3" fill="none" stroke="#a8b0b9" stroke-width=".012"/></pattern></defs><path d="'+path(m.rings)+'" fill="white" fill-rule="evenodd"/>';
 for(const c of f.rooms){
  let {x,y,w,h,name}=c,wet=/bath|wc|toilet|laundry|kitchen/i.test(name);
  if(wet)body+=rect(x+.1,y+.1,Math.max(.01,w-.2),Math.max(.01,h-.2),'url(#wetTile)','none',0);
  if(!c.circulation)body+='<g opacity=".85">'+furniture(c,name).replace(/#e4dcd0|#d5dce0/g,'#f1f3f5').replace(/#718096|#789/g,ink)+'</g>';
  if(c.circulation){
   body+='<g transform="translate('+(x+w/2)+' '+(y+h/2)+') rotate('+(h>w?-90:0)+')">'+label(0,0,'PASSAGE',.21)+label(0,.28,fmt(Math.min(w,h))+' GROSS',.16)+'</g>';continue
  }
  let title=name.toUpperCase(),fs=Math.min(.26,w/(Math.max(title.length,8)*.64),h*.12),ly=y+h*.66;
  body+=label(x+w/2,ly,title,fs,'middle',ink)+label(x+w/2,ly+fs*1.32,(w*h).toFixed(2)+' m² GROSS',fs*.76,'middle',fine)+label(x+w/2,ly+fs*2.52,fmt(w)+' × '+fmt(h),fs*.72,'middle',fine);
 }
 body+=planWalls(m,f)+sectionMarkers(m);
 for(let i=0;i<f.rooms.length;i++){let c=f.rooms[i];if(c.circulation)continue;body+='<rect data-room-index="'+i+'" x="'+(c.x+.12)+'" y="'+(c.y+.12)+'" width="'+Math.max(.01,c.w-.24)+'" height="'+Math.max(.01,c.h-.24)+'" fill="transparent" style="cursor:pointer"/>'}
 return body+dimensionChains(m,f)+label(m.w/2,m.d+1.48,'GROSS FOOTPRINT '+m.area.toFixed(2)+' m² · DIMENSIONS IN mm',.21)+label(m.w/2,m.d+1.80,'PRELIMINARY — VERIFY ALL DIMENSIONS AND CIRCULATION',.17,'middle',fine);
}
export function activeFloorPreview(m,key){
 const f=m.floors.find(f=>f.key===key)||m.floors[0],pad=2.05;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[-pad,-pad,m.w+2*pad,m.d+2*pad+.15].join(' ')+'" role="img" aria-label="Dimensioned floor '+(f.i+1)+' study"><rect x="'+(-pad)+'" y="'+(-pad)+'" width="'+(m.w+2*pad)+'" height="'+(m.d+2*pad+.15)+'" fill="white"/>'+floorGraphic(m,f)+'</svg>'
}
function siteGraphic(m){const pw=Math.max(1,+m.pw||30),pd=Math.max(1,+m.pd||40),s=Math.max(0,+m.side||0),f=Math.max(0,+m.front||0),x=Math.max(s,(pw-m.w)/2),y=Math.max(f,(pd-m.d+f-s)/2),fit=x+m.w<=pw-s+1e-8&&y+m.d<=pd-s+1e-8;
 return {w:Math.max(pw,x+m.w),h:Math.max(pd,y+m.d)+1.5,body:rect(0,0,pw,pd,'#f3f7ed','#557b55',.07)+rect(s,f,Math.max(0,pw-2*s),Math.max(0,pd-f-s),'none','#ba923f',.035)+'<g transform="translate('+x+' '+y+')"><path d="'+path(m.rings)+'" fill="#dbe8f2" fill-rule="evenodd" stroke="'+(fit?'#274d78':'#b42318')+'" stroke-width=".15"/></g>'+dim(0,-.5,pw,-.5,mm(pw))+dim(-.6,0,-.6,pd,mm(pd))+label(pw/2,pd+.55,fit?'Rectangular plot fit — verify registered survey':'WARNING: building exceeds entered setback envelope',.30)+label(pw/2,pd+1,'Front '+mm(f)+' mm / side & rear '+mm(s)+' mm; top of plan: '+(m.orientation||'north'),.25)}}
// Orthographic projection of the same wall/opening model used by the coordinated 3D view.
// The closest exterior wall at each interval occludes deeper walls.
export function projectedWalls(m,f,view){
 const axis=/Front|Rear/.test(view)?'h':'v',nearMax=/Front|Right/.test(view),flip=/Rear|Right/.test(view),span=axis==='h'?m.w:m.d;
 const sides=coordinatedWalls(m,f).filter(s=>s.axis===axis&&s.rooms.length===1);
 let xs=[...new Set(sides.flatMap(s=>[s.a,s.b,s.p,s.q]))].sort((a,b)=>a-b),out=[];
 for(let i=1;i<xs.length;i++){let a=xs[i-1],b=xs[i],mid=(a+b)/2;let s=sides.filter(s=>mid>s.a-1e-8&&mid<s.b+1e-8).sort((a,b)=>nearMax?b.k-a.k:a.k-b.k)[0];if(!s)continue;
  out.push({a:flip?span-b:a,b:flip?span-a:b,k:s.k,open:mid>s.p&&mid<s.q?s.open:null,sill:s.sill,head:s.head});
 }return out
}
function elevation(m,width,view){let H=m.n*m.h,body='';
 for(let f of m.floors){let y=H-(f.i+1)*m.h;
 for(let s of projectedWalls(m,f,view)){let w=s.b-s.a;body+=rect(s.a,y,w,m.h,'#f6f4ee','#334155',.025);if(s.open)body+=rect(s.a,y+m.h-.15-s.head,w,s.head-s.sill,s.open==='window'?'#b9dce8':'#b69c83','#4d6d84',.035)}
 body+=line(0,y,width,y,'#334155',.055);
 }body+=rect(0,-.18,width,.18,'#d2dbe4','#334155',.04)+dim(0,H+.55,width,H+.55,mm(width))+dim(-.6,0,-.6,H,mm(H))+label(width/2,-.45,view+' — coordinated flat-roof study',.24);return body}
function section(m,axis='v'){let H=m.n*m.h,span=axis==='v'?m.d:m.w,cut=axis==='v'?m.w/2:m.d/2,body='';
 for(let f of m.floors){let y=H-(f.i+1)*m.h;
 for(let c of f.rooms){let a=axis==='v'?c.x:c.y,b=a+(axis==='v'?c.w:c.h);if(cut<a||cut>=b)continue;let start=axis==='v'?c.y:c.x,len=axis==='v'?c.h:c.w;body+=rect(start,y,len,.15,'#d6dce2','#334155',.03)+rect(start,y,.12,m.h,'#d6dce2','#334155',.025)+rect(start+len-.12,y,.12,m.h,'#d6dce2','#334155',.025)+label(start+len/2,y+m.h*.55,c.name,Math.min(.22,len/(Math.max(8,c.name.length)*.65)))}
 body+=label(span+.2,y+.1,'+ '+mm(H-y),.22,'start');
 }body+=dim(0,H+.55,span,H+.55,mm(span))+dim(-.6,0,-.6,H,mm(H))+label(span/2,H+.95,'Cut at '+mm(cut)+' mm — slab and wall envelope only',.22);return body}
function schedule(m){let rows=[];for(let f of m.floors){let di=0,wi=0;for(let s of coordinatedWalls(m,f).filter(s=>s.open)){const id=s.open==='door'?'D'+String(++di).padStart(2,'0'):'W'+String(++wi).padStart(2,'0');rows.push([String(f.i+1),id,mm(s.q-s.p)+' × '+mm(s.head-s.sill),mm(s.sill),s.rooms.map(r=>r.name).join(' / ')])}}
 let w=16,h=Math.max(5,1.3+rows.length*.45),body=rect(0,0,w,h,'#fff','#334155',.035);
 ['Floor','Mark','Width × height','Sill','Adjacent rooms'].forEach((t,i)=>body+=label([.3,2.2,4,8,10][i],.35,t,.24,'start'));
 rows.forEach((r,j)=>{let y=.8+j*.45;body+=line(0,y-.3,w,y-.3,'#aab6c2',.02);r.forEach((t,i)=>body+=label([.3,2.2,4,8,10][i],y,String(t).slice(0,42),.21,'start'))});
 return {w,h,body}
}
function coordinationPlan(m,f,kind){
 let body='<path d="'+path(m.rings)+'" fill="#f7f9fb" fill-rule="evenodd" stroke="#334155" stroke-width=".12"/>';
 body+=planWalls(m,f);
 if(kind==='structure'){
  let xs=[...new Set(f.rooms.flatMap(c=>[c.x,c.x+c.w]))].sort((a,b)=>a-b),ys=[...new Set(f.rooms.flatMap(c=>[c.y,c.y+c.h]))].sort((a,b)=>a-b);
  xs.forEach((x,i)=>{body+=line(x,-.35,x,m.d+.35,'#7e8a9a',.025,'stroke-dasharray=".2 .12"')+label(x,-.5,'X'+(i+1),.2)});ys.forEach((y,i)=>{body+=line(-.35,y,m.w+.35,y,'#7e8a9a',.025,'stroke-dasharray=".2 .12"')+label(-.6,y,'Y'+(i+1),.2)});
 }else for(let c of f.rooms){let x=c.x+c.w/2,y=c.y+c.h/2;let wet=/wc|bath|toilet|kitchen|laundry/i.test(c.name);if(kind==='plumbing'&&!wet)continue;
  body+='<circle cx="'+x+'" cy="'+y+'" r=".14" fill="none" stroke="#11617a" stroke-width=".045"/>'+label(x,y-.25,kind==='electrical'?'L?':kind==='plumbing'?'W?':'V?',.20)+label(x,y+.35,c.name,Math.min(.22,c.w/(Math.max(8,c.name.length)*.6)));
 }
 let notes={structure:'Reference grids only — no member sizing, loads or foundations',electrical:'Indicative lighting points only — no circuits, loads or protection',plumbing:'Wet-room coordination points only — no pipe routes, diameters or gradients',mechanical:'Ventilation review points only — no equipment, duct sizes or airflow'};return body+label(m.w/2,m.d+.65,notes[kind],.22)
}

function sheet(m,number,title,body,w,h){
 // Fixed A3 landscape sheet coordinates in millimetres, with a separate drawing viewport.
 // Fit-to-sheet rather than claiming an inaccurate architectural plotting scale.
 const paperW=420,paperH=297,margin=10,boxY=245,viewportW=400,viewportH=230;
 const clip=(v,n)=>String(v||'—').slice(0,n);
 const tx=(x,y,t,size=3,anchor='start',weight='normal')=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'" fill="#18293c">'+esc(t)+'</text>';
 let meta=rect(10,boxY,400,42,'white','#18293c',.35);
 for(let x of [142,278,346])meta+=line(x,boxY,x,287,'#18293c',.25);
 meta+=line(142,259,410,259,'#18293c',.25)+line(142,273,410,273,'#18293c',.25);
 meta+=tx(15,254,'TW&D',8,'start','bold')+tx(15,261,'ENGINEERING CONSULT & SERVICES LTD',3.6,'start','bold')+tx(15,267,'RC 1730471  |  Ibadan, Nigeria',3)+tx(15,273,'PRELIMINARY DESIGN STUDY',3.3,'start','bold')+tx(15,280,'NOT FOR CONSTRUCTION',3.3,'start','bold');
 meta+=tx(146,249,'PROJECT',2.5)+tx(146,255,clip(m.project||'Untitled project',55),3.1,'start','bold')+tx(146,263,'CLIENT',2.5)+tx(146,269,clip(m.client,50),3)+tx(146,277,'SITE',2.5)+tx(146,283,clip(m.location,55),3);
 meta+=tx(282,249,'DRAWING TITLE',2.5)+tx(282,255,clip(title,37),3.1,'start','bold')+tx(282,263,'SCALE',2.5)+tx(282,269,'NTS · dimensions in mm',3)+tx(282,277,'CHECKED / APPROVED',2.5)+tx(282,283,'Pending professional review',2.8);
 meta+=tx(350,249,'DRAWING NO.',2.5)+tx(350,256,number,5,'start','bold')+tx(350,263,'REVISION / STATUS',2.5)+tx(350,269,'R00 / CONCEPT',3.2)+tx(350,277,'DATE',2.5)+tx(350,283,clip(m.date,20),3);
 const pad=2.15,view=''+[-pad,-pad,w+2*pad,h+2*pad].join(' ');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" width="420mm" height="297mm" role="img" aria-label="'+esc(title)+'">'+rect(0,0,paperW,paperH,'white','none',0)+rect(margin,margin,400,277,'none','#18293c',.35)+tx(15,17,title.toUpperCase(),4,'start','bold')+'<svg x="10" y="19" width="'+viewportW+'" height="'+(viewportH-5)+'" viewBox="'+view+'" preserveAspectRatio="xMidYMid meet">'+body+'</svg>'+meta+'</svg>'
}

export function sheets(m){let site=siteGraphic(m),out=[{id:'A-002',title:'Site fit plan',svg:sheet(m,'A-002','Site fit plan',site.body,site.w,site.h)}];for(let f of m.floors){let id='A-'+(101+f.i),title='Floor '+(f.i+1)+' — architectural plan';out.push({id,title,svg:sheet(m,id,title,floorGraphic(m,f),m.w,m.d)})}
 let roof='<path d="'+path(m.rings)+'" fill="#dce4ed" fill-rule="evenodd" stroke="#26384a" stroke-width=".13"/>'+label(m.w/2,m.d+.5,'Coordinated study: flat roof outline — selected decorative roof not coordinated',.22);
 out.push({id:'A-201',title:'Roof footprint',svg:sheet(m,'A-201','Roof footprint',roof,m.w,m.d)});
 for(const [i,v,w] of [[1,'Front',m.w],[2,'Rear',m.w],[3,'Left',m.d],[4,'Right',m.d]]){let id='A-30'+i;out.push({id,title:v+' coordinated elevation',svg:sheet(m,id,v+' coordinated elevation',elevation(m,w,v),w,m.n*m.h+.5)})}
 out.push({id:'A-401',title:'Longitudinal coordination section',svg:sheet(m,'A-401','Longitudinal coordination section',section(m),m.d+2,m.n*m.h+1)});
 out.push({id:'A-402',title:'Transverse coordination section',svg:sheet(m,'A-402','Transverse coordination section',section(m,'h'),m.w+2,m.n*m.h+1)});
 let sch=schedule(m);out.push({id:'A-501',title:'Door and window schedule',svg:sheet(m,'A-501','Indicative door and window schedule',sch.body,sch.w,sch.h)});
 for(let f of m.floors)for(let [prefix,kind,title] of [['S','structure','Structural reference grid'],['E','electrical','Lighting coordination points'],['P','plumbing','Wet-room coordination'],['M','mechanical','Ventilation coordination']]){let id=prefix+'-'+(101+f.i);out.push({id,title:title+' · floor '+(f.i+1),svg:sheet(m,id,title+' · floor '+(f.i+1),coordinationPlan(m,f,kind),m.w,m.d+1)})}
 return out}
export function dxf(m,f){
 let a=['0','SECTION','2','HEADER','9','$ACADVER','1','AC1015','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','ENTITIES'];
 function l(x,y,X,Y,layer){a.push('0','LINE','8',layer,'10',String(mm(x)),'20',String(-mm(y)),'30','0','11',String(mm(X)),'21',String(-mm(Y)),'31','0')}
 function t(x,y,text){a.push('0','TEXT','8','ANNOTATIONS','10',String(mm(x)),'20',String(-mm(y)),'30','0','40','200','1',String(text).replace(/[^\x20-\x7e]/g,'?').slice(0,100))}
 for(let r of m.rings)r.forEach((p,i)=>l(...p,...r[(i+1)%r.length],'REFERENCE'));
 for(let s of coordinatedWalls(m,f)){let point=t=>s.axis==='h'?[t,s.k]:[s.k,t],layer=s.rooms.length===1?'EXTERNAL_WALLS':'PARTITIONS';
  if(!s.open){l(...point(s.a),...point(s.b),layer);continue}
  l(...point(s.a),...point(s.p),layer);l(...point(s.q),...point(s.b),layer);l(...point(s.p),...point(s.q),s.open==='door'?'DOOR_OPENINGS':'WINDOW_OPENINGS');
 }
 for(let c of f.rooms)t(c.x+c.w*.2,c.y+c.h*.5,c.name+' '+mm(c.w)+' x '+mm(c.h));
 t(0,m.d+1,'PRELIMINARY - NOT FOR CONSTRUCTION; WALL CENTRELINES AND OPENINGS');
 a.push('0','ENDSEC','0','EOF');return a.join('\n')+'\n'
}
export function quantityRows(m){
 return m.floors.map(f=>{let walls=coordinatedWalls(m,f),sum=(filter,fn)=>walls.filter(filter).reduce((a,s)=>a+fn(s),0);return {floor:f.i+1,grossArea:m.area,wallCentreline:sum(()=>true,s=>s.b-s.a),openingArea:sum(s=>s.open,s=>(s.q-s.p)*(s.head-s.sill)),doorCount:walls.filter(s=>s.open==='door').length,windowCount:walls.filter(s=>s.open==='window').length}})
}
function download(data,name,type){let url=URL.createObjectURL(new Blob([data],{type}));let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
export function mountDrawingPackage(root,read){let panel=document.createElement('section');panel.className='panel';panel.style.marginTop='16px';panel.innerHTML='<h2>Automatic architectural drawing sheets</h2><p>Vector coordination plans, opening schedules, flat-roof elevations, sections and services review sheets. Not approved working drawings. Door positions, circulation, stairs, clearances, services and construction details require design review.</p><div class="viewer-actions"><label>Drawing sheet <select data-sheet></select></label><button type="button" class="secondary" data-refresh>Refresh drawings</button><button type="button" class="secondary" data-svg>Download SVG</button><button type="button" class="secondary" data-dxf>Download selected floor DXF</button><button type="button" class="secondary" data-quantities>Download geometry quantities CSV</button><button type="button" class="secondary" data-print>Print / save package as PDF</button></div><p role="status" data-status></p><div data-preview style="background:#fff;border:1px solid #ccd6e1;overflow:auto"></div>';root.insertAdjacentElement('afterend',panel);
 let select=panel.querySelector('[data-sheet]'),preview=panel.querySelector('[data-preview]'),status=panel.querySelector('[data-status]'),current,all=[];
 function show(){let s=all.find(v=>v.id===select.value)||all[0];if(!s)return;preview.innerHTML=s.svg;preview.firstElementChild.style.cssText='width:100%;min-width:520px;max-height:720px;display:block';panel.querySelector('[data-dxf]').disabled=!current.floors.some(f=>'A-'+(101+f.i)===s.id)}
 function refresh(){try{let prev=select.value;current=model(read());all=sheets(current);select.replaceChildren(...all.map(s=>new Option(s.id+' · '+s.title,s.id)));if(all.some(s=>s.id===prev))select.value=prev;show();status.textContent=all.length+' preliminary sheets · gross footprint '+current.area.toFixed(2)+' m². Verify geometry before use.'}catch(e){status.textContent='Drawing generation failed: '+e.message}}
 select.addEventListener('change',show);panel.querySelector('[data-refresh]').onclick=refresh;
 panel.querySelector('[data-svg]').onclick=()=>{let s=all.find(v=>v.id===select.value);if(s)download(s.svg,'twd-'+s.id+'-preliminary.svg','image/svg+xml')};
 panel.querySelector('[data-dxf]').onclick=()=>{let f=current.floors.find(f=>'A-'+(101+f.i)===select.value);if(f)download(dxf(current,f),'twd-'+select.value+'-coordination-mm.dxf','application/dxf')};
 panel.querySelector('[data-quantities]').onclick=()=>{if(!current)return;const rows=quantityRows(current),csv=['Floor,Gross footprint m2,Wall centreline m,Opening area m2,Door count,Window count',...rows.map(r=>[r.floor,r.grossArea.toFixed(2),r.wallCentreline.toFixed(2),r.openingArea.toFixed(2),r.doorCount,r.windowCount].join(',')),'Preliminary measured geometry only; no structural or procurement quantities'].join('\n');download(csv,'twd-preliminary-geometry.csv','text/csv')};
 panel.querySelector('[data-print]').onclick=()=>{refresh();if(!all.length)return;let win=window.open('','_blank');if(!win){status.textContent='Allow pop-ups to print the drawing package.';return}win.opener=null;let doc=win.document;doc.title='TW&D Preliminary Drawing Package';let style=doc.createElement('style');style.textContent='@page{size:A3 landscape;margin:0}body{margin:0}section{break-after:page;display:flex;justify-content:center;align-items:center;height:297mm}section:last-child{break-after:auto}svg{width:100%;height:100%}@media screen{section{height:90vh;border-bottom:1px solid #999}}';doc.head.append(style);for(let s of all){let section=doc.createElement('section');section.innerHTML=s.svg;doc.body.append(section)}let b=doc.createElement('button');b.textContent='Print / Save as PDF';b.style.cssText='position:fixed;top:8px;right:8px';b.onclick=()=>{b.style.display='none';win.print();b.style.display=''};doc.body.prepend(b);win.focus()};
 let timer;document.getElementById('designForm')?.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(refresh,200)});document.getElementById('designForm')?.addEventListener('change',()=>{clearTimeout(timer);timer=setTimeout(refresh,200)});refresh();return refresh
}
