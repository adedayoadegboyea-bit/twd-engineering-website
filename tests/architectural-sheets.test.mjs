import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../architectural-sheets.js',import.meta.url),'utf8');
const lib=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const shapes=['rectangle','L','U','H','T','courtyard'];
for(const shape of shapes)for(const [w,d] of [[4,4],[12,18],[20,30],[80,80]])for(const n of [1,4]){
 test(shape+' '+w+'x'+d+' '+n+' floors',()=>{
  const m=lib.model({shape,w,d,n,h:3.2,pw:40,pd:60,project:'<script>unsafe</script>',names:{ground:'Living room,Kitchen,WC,Stair,Classroom,Bedroom'}});
  const all=lib.sheets(m);
  assert.equal(all.length,9+5*n);
  assert.equal(lib.quantityRows(m).length,n);
  assert(all.every(s=>!s.svg.includes('<script>')&&!/NaN|Infinity/.test(s.svg)));
  assert.equal(new Set(all.map(s=>s.id)).size,all.length);
  for(let f of m.floors){
   assert(Math.abs(f.rooms.reduce((a,c)=>a+c.w*c.h,0)-m.area)<1e-6);
   for(const wall of lib.coordinatedWalls(m,f)){
    assert(wall.b>wall.a&&wall.rooms.length<=2);
    if(wall.open){assert(wall.p>=wall.a-1e-8&&wall.q<=wall.b+1e-8);assert(wall.head+.15<=m.h+1e-8);}
    if(f.i>0&&wall.rooms.length===1)assert.notEqual(wall.open,'door');
   }
   for(const view of ['Front','Rear','Left','Right'])assert(lib.projectedWalls(m,f,view).every(s=>s.b>s.a));
   const dx=lib.dxf(m,f);assert(dx.includes('$INSUNITS'));assert(dx.includes('EXTERNAL_WALLS'));assert(dx.endsWith('EOF\n'));
   assert(lib.activeFloorPreview(m,f.key).includes('data-room-index'));
  }
 });
}
