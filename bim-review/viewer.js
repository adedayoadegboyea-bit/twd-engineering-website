import * as THREE from 'https://esm.sh/three@0.180.0';
import {OrbitControls} from 'https://esm.sh/three@0.180.0/examples/jsm/controls/OrbitControls.js';
const $=id=>document.getElementById(id);
const status=message=>$('status').textContent=message;
const root=new THREE.Group(),scene=new THREE.Scene(),section=new THREE.Plane(new THREE.Vector3(0,-1,0),0);
scene.background=new THREE.Color('#e9eff5');scene.add(root,new THREE.HemisphereLight(0xffffff,0x8a9cad,2));
const light=new THREE.DirectionalLight(0xffffff,2.5);light.position.set(20,35,18);scene.add(light);
let renderer,controls,camera,api,modelID=null,box,loading=false,sourceName='',highlighted=null;
const modelButtons=['fit','front','side','top','iso','image','clear','cut','height'];
function setEnabled(value){for(const id of modelButtons)$(id).disabled=!value}
function render(){if(renderer&&camera)renderer.render(scene,camera)}
function resize(){if(!renderer||!camera)return;const w=Math.max(1,$('viewport').clientWidth),h=Math.max(1,$('viewport').clientHeight);renderer.setSize(w,h,false);if(camera.isPerspectiveCamera)camera.aspect=w/h;else{const t=camera.top;camera.left=-t*w/h;camera.right=t*w/h}camera.updateProjectionMatrix();render()}
function installCamera(kind='iso'){
 const target=box?.getCenter(new THREE.Vector3())||new THREE.Vector3(),size=box?.getSize(new THREE.Vector3())||new THREE.Vector3(10,10,10);
 const span=Math.max(size.length(),.1),aspect=Math.max(.25,$('viewport').clientWidth/Math.max(1,$('viewport').clientHeight));
 controls?.dispose();
 if(kind==='iso'){camera=new THREE.PerspectiveCamera(42,aspect,.01,span*100);camera.position.copy(target).add(new THREE.Vector3(1,.75,1).normalize().multiplyScalar(span*1.6))}
 else{const half=span*.62*Math.max(1,1/aspect);camera=new THREE.OrthographicCamera(-half*aspect,half*aspect,half,-half,.001,span*100);const offset=kind==='front'?new THREE.Vector3(0,0,1):kind==='side'?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0);if(kind==='top')camera.up.set(0,0,-1);camera.position.copy(target).addScaledVector(offset,span*2)}
 camera.lookAt(target);controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(target);controls.enableDamping=false;controls.enableRotate=kind==='iso';controls.addEventListener('change',render);controls.update();resize();
}
function initRenderer(){
 if(renderer)return;renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.localClippingEnabled=true;
 $('viewport').append(renderer.domElement);new ResizeObserver(resize).observe($('viewport'));installCamera();
 renderer.domElement.addEventListener('click',event=>{
  if(modelID===null||!box)return;
  const r=renderer.domElement.getBoundingClientRect(),p=new THREE.Vector2((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1),ray=new THREE.Raycaster();
  ray.setFromCamera(p,camera);const hit=ray.intersectObjects(root.children,false).find(h=>!$('cut').checked||section.distanceToPoint(h.point)>=-1e-6);
  if(hit)inspect(hit.object);
 });
}
function resetHighlight(){if(highlighted){highlighted.material.emissive?.setHex(0);highlighted=null}}
function inspect(mesh){
 resetHighlight();highlighted=mesh;mesh.material.emissive?.setHex(0x0e477b);render();
 try{const item=api.GetLine(modelID,mesh.userData.expressID,false),value=v=>v?.value??v??'—';const type=api.GetNameFromTypeCode?.(item.type)||String(item.type||'IFC element');
 const fields=[['Type',type],['Name',value(item.Name)],['Global ID',value(item.GlobalId)],['IFC ID',mesh.userData.expressID],['Description',value(item.Description)]];
 $('properties').replaceChildren();for(const [k,v] of fields){let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=typeof v==='object'?'—':String(v);$('properties').append(dt,dd)}$('hint').textContent='IFC element properties';
 }catch(e){$('hint').textContent='Element properties could not be read: '+e.message}
}
function closeModel(){
 resetHighlight();for(const child of root.children.slice()){root.remove(child);child.geometry.dispose();child.material.dispose()}root.position.set(0,0,0);
 if(modelID!==null){try{api.CloseModel(modelID)}catch(e){console.warn(e)}modelID=null}
 box=null;$('cut').checked=false;$('empty').hidden=false;$('properties').replaceChildren();$('hint').textContent='Select a visible element in the model.';setEnabled(false);render();
}
async function engine(){
 if(api)return api;
 const path='https://cdn.jsdelivr.net/npm/web-ifc@0.0.77/';
 const W=await import(path+'web-ifc-api.js');const instance=new W.IfcAPI();instance.SetWasmPath(path,true);await instance.Init();api=instance;return api;
}
async function openFile(file){
 if(!file||loading)return;
 const limit=matchMedia('(max-width:700px)').matches?25:60;
 if(!/\.ifc$/i.test(file.name)){status('Choose an uncompressed .ifc file.');return}
 if(file.size>limit*1024*1024){status('This device is limited to '+limit+' MB IFC files. Export a smaller model.');return}
 loading=true;$('file').disabled=true;closeModel();status('Loading IFC engine and model…');
 try{
  initRenderer();const parser=await engine();const bytes=new Uint8Array(await file.arrayBuffer());modelID=parser.OpenModel(bytes,{COORDINATE_TO_ORIGIN:true});if(modelID<0)throw Error('Unsupported or invalid IFC model.');
  let triangles=0,meshes=0;
  parser.StreamAllMeshes(modelID,flat=>{
   for(let j=0;j<flat.geometries.size();j++){
    const p=flat.geometries.get(j),g=parser.GetGeometry(modelID,p.geometryExpressID);
    try{
     const v=parser.GetVertexArray(g.GetVertexData(),g.GetVertexDataSize()),indices=parser.GetIndexArray(g.GetIndexData(),g.GetIndexDataSize());
     if(v.length<6||indices.length<3)continue;
     triangles+=indices.length/3;meshes++;
     if(meshes>50000||triangles>3000000)throw Error('Model exceeds browser geometry budget. Export a smaller model.');
     const positions=new Float32Array(v.length/2),normals=new Float32Array(v.length/2);
     for(let i=0,k=0;i+5<v.length;i+=6,k+=3){positions.set(v.subarray(i,i+3),k);normals.set(v.subarray(i+3,i+6),k)}
     const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('normal',new THREE.BufferAttribute(normals,3));geo.setIndex(new THREE.BufferAttribute(new Uint32Array(indices),1));
     const c=p.color,opacity=Math.max(.15,Math.min(1,c.w)),mat=new THREE.MeshStandardMaterial({color:new THREE.Color(c.x,c.y,c.z),transparent:opacity<.99,opacity,side:THREE.DoubleSide,roughness:.8});
     const mesh=new THREE.Mesh(geo,mat);mesh.applyMatrix4(new THREE.Matrix4().fromArray(p.flatTransformation));mesh.userData.expressID=flat.expressID;root.add(mesh);
    }finally{g.delete?.()}
   }
  });
  if(!root.children.length)throw Error('No supported visible geometry was found in this file.');
  root.updateMatrixWorld(true);box=new THREE.Box3().setFromObject(root);
  if(box.isEmpty()||![box.min.x,box.min.y,box.min.z,box.max.x,box.max.y,box.max.z].every(Number.isFinite))throw Error('Model contains invalid coordinates.');
  sourceName=file.name.replace(/\.ifc$/i,'');$('empty').hidden=true;setEnabled(true);installCamera();status(file.name+' · '+meshes.toLocaleString()+' mesh parts · IFC model loaded');
 }catch(e){console.error(e);closeModel();status('Could not open model: '+(e.message||'Unknown IFC error'))}finally{loading=false;$('file').disabled=false}
}
function clip(){if(!box)return;section.constant=box.min.y+(box.max.y-box.min.y)*(Number($('height').value)/100);for(const mesh of root.children){mesh.material.clippingPlanes=$('cut').checked?[section]:[];mesh.material.needsUpdate=true}render()}
$('file').addEventListener('change',e=>{const f=e.target.files?.[0];openFile(f);e.target.value=''});
$('fit').onclick=()=>installCamera();for(const id of ['front','side','top','iso'])$(id).onclick=()=>installCamera(id);
$('cut').onchange=clip;$('height').oninput=clip;$('clear').onclick=()=>{closeModel();status('Model closed.')};
$('image').onclick=()=>{if(!renderer||modelID===null)return;render();renderer.domElement.toBlob(blob=>{if(!blob){status('Image export failed.');return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(sourceName||'twd-model')+'-view.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)},'image/png')};
