import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chapters} from '../knowledge/chapters.mjs';
import {courses} from '../knowledge/training-courses.mjs';
import {buildBook,buildTrainingCourse,trainingFigure,buildTutorNotes} from '../knowledge/pdf.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
function check(result,n){
 const pdf=new TextDecoder().decode(result.bytes);
 assert(pdf.startsWith('%PDF-1.4'));
 assert(pdf.includes('/Count '+n+' >>'));
 assert(pdf.includes('/Author (TW&D Engineering Consult & Services Ltd)'));
 assert(pdf.includes('/TwdLogo')&&pdf.includes('/Subtype /Image'));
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
test('services portal entry, download URLs, public discovery and chapter IDs',()=>{
 const html=read('index.html').toString(),portal=read('services-portal.html').toString(),lib=read('knowledge/index.html').toString();
 assert(html.includes('href="services-portal.html"'));assert(portal.includes('href="knowledge/"'));assert(/39[- ]page/.test(lib));
 assert(lib.includes('downloads/TWD-all-construction-handbook.pdf'));
 for(const c of chapters){assert(lib.includes('id="'+c.id+'"'));assert(lib.includes('downloads/TWD-'+c.id+'.pdf'));c.pages.forEach((_,i)=>assert(lib.includes('data-chapter="'+c.id+'" data-lesson="'+i+'"')));}
 assert(read('sitemap.xml').toString().includes('https://twdengineeringconsult.com/knowledge/index.html'));
 assert(JSON.parse(read('site-search-index.json')).some(x=>x.url==='/knowledge/'));
});

test('15 practical classes, valid PDFs, site photo paths and direct first-five downloads',()=>{
 assert.equal(courses.length,15);assert.equal(new Set(courses.map(c=>c.id)).size,15);
 const html=read('knowledge/classes.html').toString();
 assert(read('services-portal.html').toString().includes('knowledge/classes.html'));
 assert(read('knowledge/index.html').toString().includes('classes.html'));
 assert(read('sitemap.xml').toString().includes('/knowledge/classes.html'));
 for(const c of courses){assert(c.steps.length>=4&&c.quiz.length>=2&&c.terms.length>=3);assert(trainingFigure(c.figure).includes('<svg'));assert(read('assets/'+c.photo).length>0);const b=buildTrainingCourse(c);check(b,b.pages);assert(b.pages>=4);if(courses.indexOf(c)<5){assert(html.includes('downloads/'+b.filename));assert.deepEqual(Buffer.from(b.bytes),read('knowledge/downloads/'+b.filename));}}
});

test('AI tutor has a matching course context, secure route, and downloadable study notes',()=>{
 const raw=read('supabase/functions/construction-tutor/course-context.ts').toString();
 const context=JSON.parse(raw.slice(raw.indexOf(' = ')+3,raw.lastIndexOf(';')));
 assert.equal(Object.keys(context).length,15);
 for(const c of courses){assert.equal(context[c.id].title,c.title);assert.deepEqual(context[c.id].steps,c.steps);}
 const notes=buildTutorNotes('Setting out a building',[{role:'user',content:'How do I check a 6 m by 8 m rectangle?'},{role:'assistant',content:'The diagonal is 10 m. This is a teaching example, not a survey approval.'}]);
 check(notes,notes.pages);
 assert(read('knowledge/classes.html').toString().includes('tutor.mjs?v=2'));
 assert(read('knowledge/training.mjs').toString().includes('data-tutor'));
 assert(read('account-portal.js').toString().includes("nextPage==='learning'?'knowledge/classes.html#tutor'"));
 assert(!read('knowledge/tutor.mjs').toString().includes('OPENAI_API_KEY'));
});
