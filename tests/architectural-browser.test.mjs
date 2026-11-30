import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../architectural-sheets.js',import.meta.url),'utf8');
const html='<!doctype html><meta charset="utf-8"><title>TW&D isolated browser test</title><form id="designForm"><input id="w" type="number" value="12"><select id="shape"><option>rectangle</option><option>U</option></select></form><main id="mount"></main><script type="module">import {mountDrawingPackage} from "/architectural-sheets.js";mountDrawingPackage(document.getElementById("mount"),()=>({w:Number(document.getElementById("w").value),d:18,n:2,h:3.2,shape:document.getElementById("shape").value,project:"Isolated test"}));</script>';
const server=http.createServer((req,res)=>{if(req.url==='/architectural-sheets.js'){res.setHeader('Content-Type','application/javascript');res.end(source)}else{res.setHeader('Content-Type','text/html');res.end(html)}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  const context=await browser.newContext({viewport,acceptDownloads:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.locator('[data-preview] > svg').waitFor();
  assert.equal(await page.locator('[data-sheet] option').count(),19);
  await page.selectOption('#shape','U');await page.locator('[data-status]').filter({hasText:'145.84'}).waitFor();
  await page.selectOption('[data-sheet]','A-101');assert(await page.locator('[data-preview] > svg [data-room-index]').count()>0);
  for(const [selector,extension] of [['[data-svg]','.svg'],['[data-dxf]','.dxf'],['[data-quantities]','.csv']]){
   const pending=page.waitForEvent('download');await page.click(selector);const download=await pending;
   assert(download.suggestedFilename().endsWith(extension));assert.equal(await download.failure(),null);
  }
  const popupPromise=page.waitForEvent('popup');await page.click('[data-print]');const popup=await popupPromise;
  await popup.locator('section > svg').first().waitFor();assert.equal(await popup.locator('section > svg').count(),19);
  await popup.close();assert.deepEqual(errors,[]);await context.close();
  console.log('PASS browser drawing panel, downloads and print preview: '+viewport.width+'x'+viewport.height);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
