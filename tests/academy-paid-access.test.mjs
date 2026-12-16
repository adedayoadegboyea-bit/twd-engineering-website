import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bodies} from '../professional-academy-data.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('public catalogue contains 51 tracks without free answers or guides',()=>{
 assert.equal(bodies.length,51);assert.equal(new Set(bodies.map(b=>b.id)).size,51);
 assert(bodies.every(b=>!('preview' in b)&&!('steps' in b)&&!('checklist' in b)));
 const h=read('professional-academy.html'),j=read('professional-academy.js');
 assert(!h.includes('Try a free sample'));assert(!j.includes('b.preview'));assert(h.includes('id="trackSelect"'));
 assert(j.includes("select('modules,guide')"));assert(j.includes("twd_academy_guides_ready"));
 assert(j.includes("watchPending(latest.id)"));assert(j.includes("location.replace(studyUrl(selected))"));assert(j.includes("function chooseTrack(b){if(!b)return;location.assign(checkoutUrl(b));}"));assert(h.includes('id="checkoutTransfer"'));
 assert(read('payments.html').includes("params.get('service')==='academy'"));
 assert(read('account-portal.js').includes("returnParams.get('track')"));
});
