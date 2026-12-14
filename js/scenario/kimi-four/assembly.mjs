import * as THREE from 'three';
import {createMaterials} from './vendor/materials.js';
import {createScenarioRuntime} from './vendor/scenarios/runtime.js';
import {createContext} from './vendor/environment.js';
import {definitionFor,toENU} from './contract.mjs';

// Supplier geometry + original density shaders. Host owns renderer and clock.
// Every assembly owns its resources; no cross-instance shared palette disposal.
export function createFourAssembly(spec,lifecycle={}){
 const definition=definitionFor(spec.sceneId),palette=createMaterials();
 const {equipment,effects}=createScenarioRuntime(definition,palette);
 const group=new THREE.Group();group.name='kimi-four-'+definition.code;group.add(equipment,effects.group);
 group.add(createContext(palette));
 const resources={geometries:new Set(),materials:new Set(),textures:new Set(),instances:new Set()};
 const trackMaterial=m=>{if(resources.materials.has(m))return;resources.materials.add(m);lifecycle.createdMaterial?.();for(const v of Object.values(m))if(v?.isTexture&&!resources.textures.has(v)){resources.textures.add(v);lifecycle.createdTexture?.();}};
 Object.values(palette).forEach(trackMaterial);
 group.traverse(o=>{if(o.geometry&&!resources.geometries.has(o.geometry)){resources.geometries.add(o.geometry);lifecycle.createdGeometry?.();}if(o.isInstancedMesh)resources.instances.add(o);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(trackMaterial);});
 const volumes=[];
 effects.group.traverse(o=>{
  const m=o.material;if(!m?.isShaderMaterial||!m.uniforms.uCamLocal)return;
  // Ray termination uses an opaque-only depth prepass. A box depth test alone
  // cannot correctly hide fire behind pipes or the opaque cabinet wall.
  Object.assign(m.uniforms,{uOpaqueDepth:{value:null},uViewport:{value:new THREE.Vector2(1,1)},uInvProjection:{value:new THREE.Matrix4()},uCameraWorld:{value:new THREE.Matrix4()},uWorldToLocal:{value:new THREE.Matrix4()}});
  m.fragmentShader=m.fragmentShader.replace('precision highp float;',`precision highp float; uniform sampler2D uOpaqueDepth; uniform vec2 uViewport; uniform mat4 uInvProjection,uCameraWorld,uWorldToLocal;
   float opaqueLimit(){vec2 uv=gl_FragCoord.xy/uViewport;float d=texture2D(uOpaqueDepth,uv).r;if(d>.999999)return 1.e6;vec4 v=uInvProjection*vec4(uv*2.-1.,d*2.-1.,1.);v/=v.w;vec3 local=(uWorldToLocal*uCameraWorld*v).xyz;return length(local-uCamLocal)-.008;}`);
  // GLSL declarations must precede the helper referencing uCamLocal.
  m.fragmentShader=m.fragmentShader.replace('uniform sampler2D uOpaqueDepth;','uniform vec3 uDepthCamera; uniform sampler2D uOpaqueDepth;').replace('length(local-uCamLocal)','length(local-uDepthCamera)');
  m.uniforms.uDepthCamera={value:new THREE.Vector3()};
  m.fragmentShader=m.fragmentShader.replace(/farT\s*=\s*hit.y;/,'farT=min(hit.y,opaqueLimit());');
  // Rasterize exit faces even across the near plane. The ray-box intersection
  // supplies the entry point; opaqueLimit() still stops at real equipment.
  m.side=THREE.BackSide;m.depthTest=false;m.needsUpdate=true;volumes.push(o);
 });
 const labels=definition.labels.map((l,i)=>({key:i===0?'equipment':i===1?'leak':'ignition',important:i<3,text:l.text.replace('Anchor_Nozzle','喷口 / Nozzle').replace('Anchor_Leak','释放点 / Leak').replace('Anchor_Ignition','点火点 / Ignition').replace('Anchor_Vent','开口 / Vent'),point:toENU(l.anchor?definition.anchors[l.anchor]:l.position),min:l.min,max:l.max,cloudOnly:l.cloudOnly}));
 let disposed=false;
 group.userData={visualAdapter:'kimi-four',sceneId:definition.id,code:definition.code,fixedGeometry:true,clockOwner:'workbench-frame-progress'};
 return {group,labels,effects,equipment,
  renderStats(){return {renderer:'kimi-raymarch-opaque-depth',raySteps:Math.max(...volumes.map(o=>o.material.uniforms.uSteps.value)),volumeResolution:null,depthTermination:true};},
  update(current,frame,{cutaway=false,pressure=false,cloud=true,quality='balanced'}={}){
   if(disposed)return;effects.setAssisted(current.visual.mode==='assisted');effects.setQuality(quality==='low'?'smooth':quality);effects.setCloudEnabled(cloud);effects.setPressureEnabled?.(pressure);equipment.userData.setCutaway?.(cutaway);effects.sample(frame.progress);group.userData.progress=frame.progress;
  },
  prepareCamera(camera,depth,width,height){effects.updateCamera(camera);for(const o of volumes){const u=o.material.uniforms;u.uOpaqueDepth.value=depth;u.uViewport.value.set(width,height);u.uInvProjection.value.copy(camera.projectionMatrixInverse);u.uCameraWorld.value.copy(camera.matrixWorld);u.uWorldToLocal.value.copy(o.matrixWorld).invert();u.uDepthCamera.value.copy(u.uCamLocal.value);}},
  opaqueOnly(run){const items=[];effects.group.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine){items.push([o,o.visible]);o.visible=false;}});try{return run();}finally{items.forEach(([o,v])=>o.visible=v);}},
  dispose(){if(disposed)return;disposed=true;group.removeFromParent();group.clear();for(const o of resources.instances)o.dispose();for(const [key,method] of [['geometries','Geometry'],['materials','Material'],['textures','Texture']]){for(const r of resources[key]){r.dispose();lifecycle['disposed'+method]?.();}resources[key].clear();}resources.instances.clear();},
 };
}
