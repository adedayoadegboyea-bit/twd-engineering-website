import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chapters} from '../knowledge/chapters.mjs';
import {buildBook} from '../knowledge/pdf.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
function check(result,n){
 const pdf=new TextDecoder().decode(result.bytes);
 assert(pdf.startsWith('%PDF-1.4'));
 assert(pdf.includes('/Count '+n+' >>'));
 assert(pdf.includes('/Author (TW&D Engineering Consult & Services Ltd)'));
 const match=pdf.match(/startxref\n(\d+)\n%%EOF/);assert(match);
 const off=Number(match[1]);assert.equal(pdf.slice(off,off+4),'xref');
 const lines=pdf.slice(off).split('\n'),count=Number(lines[1].split(' ')[1]);
 for(let i=1;i<count;i++){let pos=Number(lines[i+2].slice(0,10));assert(pdf.slice(pos).startsWith(i+' 0 obj'))}
}
test('all 36 lessons, eight chapters, full 39-page handbook',()=>{
 assert.equal(chapters.length,8);assert.equal(chapters.reduce((a,c)=>a+c.pages.length,0),36);
 const full=buildBook();assert.equal(full.pages,39);check(full,39);
 assert.deepEqual(Buffer.from(full.bytes),read('knowledge/downloads/'+full.filename));
 for(const c of chapters){const book=buildBook(c.id);check(book,c.pages.length+3);assert.deepEqual(Buffer.from(book.bytes),read('knowledge/downloads/'+book.filename));c.pages.forEach((p,i)=>check(buildBook(c.id,i),4));}
 assert.throws(()=>buildBook('missing'));assert.throws(()=>buildBook('foundation',100));
});
test('homepage entry, download URLs, public discovery and chapter IDs',()=>{
 const html=read('index.html').toString(),lib=read('knowledge/index.html').toString();
 assert(html.includes('href="knowledge/"'));assert(html.includes('39 pages'));
 assert(lib.includes('downloads/TWD-all-construction-handbook.pdf'));
 for(const c of chapters){assert(lib.includes('id="'+c.id+'"'));assert(lib.includes('downloads/TWD-'+c.id+'.pdf'));c.pages.forEach((_,i)=>assert(lib.includes('data-chapter="'+c.id+'" data-lesson="'+i+'"')));}
 assert(read('sitemap.xml').toString().includes('https://twdengineeringconsult.com/knowledge/index.html'));
 assert(JSON.parse(read('site-search-index.json')).some(x=>x.url==='/knowledge/'));
});
