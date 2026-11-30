import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
const root=process.cwd();
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm'};
const server=http.createServer(async(req,res)=>{
 try{
  const name=new URL(req.url,'http://localhost').pathname;
  if(!name.startsWith('/bim-review/')&&!name.startsWith('/node_modules/three/')&&!name.startsWith('/node_modules/web-ifc/')){res.writeHead(404).end();return}
  const target=resolve(root,'.'+name);
  if(!target.startsWith(root+'/')){res.writeHead(404).end();return}
  let data=await readFile(target);
  if(name==='/bim-review/index.html')data=data.toString().replace('<head>','<head><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>');
  if(name==='/bim-review/viewer.js')data=data.toString().replace("https://esm.sh/three@0.180.0'","/node_modules/three/build/three.module.js'").replace('https://esm.sh/three@0.180.0/examples','/node_modules/three/examples').replace("https://cdn.jsdelivr.net/npm/web-ifc@0.0.77/","/node_modules/web-ifc/").replace("instance.SetWasmPath(path,true)","instance.SetWasmPath(location.origin+path,true)");
  res.setHeader('Content-Type',types[extname(name)]||'application/octet-stream');res.end(data);
 }catch(e){res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:800},acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/bim-review/index.html');
 await page.locator('#file').setInputFiles(process.argv[2]);
 await page.locator('#status').filter({hasText:'IFC model loaded'}).waitFor({timeout:60000});
 assert(await page.locator('#viewport canvas').isVisible());
 await page.click('#top');await page.check('#cut');
 const pending=page.waitForEvent('download');await page.click('#image');const file=await pending;
 assert(file.suggestedFilename().endsWith('.png'));assert.equal(await file.failure(),null);
 await page.click('#clear');assert(await page.locator('#empty').isVisible());assert.deepEqual(errors,[]);
 console.log('PASS: real IFC authoring fixture opened in web-ifc, rendered, sectioned and downloaded');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
