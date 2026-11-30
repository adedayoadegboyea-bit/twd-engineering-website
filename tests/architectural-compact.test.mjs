import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files={};for(let name of ['design-studio.html','design-studio.css','design-studio-compact.js','architectural-sheets.js'])files[name]=await readFile(new URL('../'+name,import.meta.url),'utf8');
let html=files['design-studio.html'].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link\b[^>]*fonts\.googleapis\.com[^>]*>/gi,'');
const setup='<script type="module">import {simplifyStudio} from "/design-studio-compact.js";import {mountDrawingPackage} from "/architectural-sheets.js";window.beforeIds=[...document.querySelectorAll("[id]")].map(n=>n.id);mountDrawingPackage(document.querySelector(".ds-grid"),()=>({w:12,d:18,n:2,h:3.2,shape:"rectangle"}));simplifyStudio();</script>';
html=html.replace('</body>',setup+'</body>');
const server=http.createServer((req,res)=>{let name=req.url.slice(1);if(!name||name==='design-studio.html'){res.setHeader('Content-Type','text/html');res.end(html)}else if(files[name]){res.setHeader('Content-Type',name.endsWith('.css')?'text/css':'application/javascript');res.end(files[name])}else{res.statusCode=404;res.end('Not found')}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));let browser;
try{browser=await chromium.launch({headless:true});
 for(let viewport of [{width:1280,height:900},{width:390,height:844}]){
  let page=await browser.newPage({viewport}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port);
  await page.locator('.studio-compact').waitFor();
  assert.deepEqual(await page.evaluate(()=>window.beforeIds.filter(id=>!document.getElementById(id))),[]);
  assert(!(await page.locator('#studio-view-plan').isVisible()));assert(!(await page.locator('#studio-view-model').isVisible()));
  assert(await page.locator('#buildingPreset').isVisible());assert(!(await page.locator('#plotWidth').isVisible()));assert(!(await page.locator('#clientName').isVisible()));
  await page.locator('.studio-preview-disclosure > summary').click();
  await page.getByRole('tab',{name:'3D model'}).click();assert(await page.locator('#viewer').isVisible());
  await page.getByRole('tab',{name:'Drawing sheets'}).click();assert(await page.locator('[data-preview] > svg').isVisible());
  await page.getByRole('tab',{name:'Floor plan'}).click();assert(await page.locator('#planDrawing').isVisible());
  await page.getByRole('button',{name:'Save design brief'}).click();assert(await page.locator('#clientName').isVisible());
  assert.deepEqual(errors,[]);await page.close();console.log('PASS compact Studio DOM, tabs, hidden fields and validation: '+viewport.width+'x'+viewport.height);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
