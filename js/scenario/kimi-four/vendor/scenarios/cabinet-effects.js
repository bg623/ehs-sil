import * as THREE from 'three';
import { smooth } from '../config.js';
import { cabinetCues } from '../../visual-cues.mjs';

const tempCamera = new THREE.Vector3();
const vertexShader = /* glsl */`
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const fragmentShader = /* glsl */`
  precision highp float;
  varying vec3 vLocalPos;
  uniform vec3 uCamLocal;
  uniform vec3 uHalf;
  uniform vec3 uOrigin;
  uniform vec3 uNormal;
  uniform vec3 uOpening;
  uniform float uBridge;
  uniform float uTime;
  uniform float uAssist;
  uniform float uCloudEnabled;
  uniform float uCloud;
  uniform float uLife;
  uniform float uGrowth;
  uniform float uFront;
  uniform float uMain;
  uniform int uMode;
  uniform int uSteps;

  float hash31(vec3 p) {
    p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  float fbm(vec3 p) { return noise3(p)*0.57 + noise3(p*2.03+13.7)*0.28 + noise3(p*4.11-8.2)*0.15; }
  vec2 rayBox(vec3 ro, vec3 rd) {
    vec3 inv=1.0/rd; vec3 a=(-uHalf-ro)*inv; vec3 b=(uHalf-ro)*inv;
    vec3 lo=min(a,b), hi=max(a,b);
    return vec2(max(max(lo.x,lo.y),lo.z),min(min(hi.x,hi.y),hi.z));
  }
  vec4 internalField(vec3 p) {
    vec3 q=p/uHalf;
    float n=fbm(p*2.15+vec3(0.0,-uTime*0.65,4.0));
    float shape=smoothstep(-0.08,0.20,uCloud*1.14-length(q*vec3(1.0,1.0,1.0))+(n-0.5)*0.28);
    if(shape<.002 && uBridge<.001) return vec4(0.);
    float dist=length((p-uOrigin)*vec3(1.0,0.92,1.0))+(n-0.5)*0.26;
    float band=(dist-uFront)/.29;
    float front=exp(-band*band);
    float unburned=smoothstep(uFront-0.10,uFront+0.28,dist);
    float cloudD=shape*unburned*(0.07+n*0.08)*uAssist*uCloudEnabled;
    float fine=noise3(p*6.4+vec3(0.,-uTime*1.6,1.3));
    float frontD=shape*front*uLife*(.55+n*1.86)*smoothstep(.12,.62,fine);
    float rolling=shape*(1.0-unburned)*uMain*smoothstep(.34,.73,n)*1.37;
    vec3 throat=p-uOpening;
    float link=(1.-smoothstep(.08,.51,length(throat.xy)))*smoothstep(-1.19,-.36,throat.z);
    rolling+=uBridge*link*(.78+n)*1.95;
    vec3 cloudColor=vec3(0.30,0.66,0.72);
    vec3 fireColor=mix(vec3(1.15,.064,.006),vec3(2.3,1.05,.19),smoothstep(.26,.77,.5*(fine+n)));
    float total=cloudD+frontD+rolling;
    vec3 color=(cloudColor*cloudD+fireColor*(frontD+rolling))/max(total,0.0001);
    return vec4(color,total);
  }
  vec4 ventField(vec3 p) {
    vec3 q=p-uOrigin;
    float s=dot(q,uNormal);
    // Ease the authored plume tip inside the full side-camera composition.
    // Keep the throat and the initial emergence fixed; only taper the tail.
    float extent=4.15*uGrowth-.88*smoothstep(.48,1.,uGrowth);
    if(s<-.48 || s>extent || uLife<.002) return vec4(0.);
    float t=max(s,0.)/3.27;
    float n=fbm(vec3(q.x*3.4,q.y*3.2,s*1.75-uTime*2.1));
    float fine=noise3(vec3(q.xy*6.4,s*3.9-uTime*3.4));
    // Overlap the internal core inside the aperture; allow the tip to rise outside.
    vec2 offset=q.xy-vec2(.15*sin(s*2.7-uTime*1.4)*t,t*(.29+.58*t)+t*(n-.5)*.52);
    float radius=(.302+.39*t+.24*t*t)*mix(.94,.56+n*.90,smoothstep(.03,.46,t));
    float radial=length(offset*vec2(1.03,.9))/max(.02,radius);
    float tail=smoothstep(.31,.98,s/max(extent,.001));
    float body=1.-smoothstep(.24,1.08,radial*(1.+tail*(1.6-1.5*n)));
    float root=smoothstep(-.48,-.16,s);
    float tip=1.-smoothstep(max(.0,extent-.25-.82*t),extent,s+tail*(.51-n)*.53);
    float breakup=mix(1.,smoothstep(.28,.74,n*.55+fine*.45),smoothstep(.02,.64,t));
    float d=body*root*tip*uLife*(2.9+fine*2.4)*breakup;
    float core=1.-smoothstep(.05,.84,radial);
    vec3 color=mix(vec3(1.15,.086,.006),vec3(2.5,1.36,.29),core)*(.71+fine*.71);
    return vec4(color,d);
  }
  void main() {
    vec3 ro=uCamLocal, rd=normalize(vLocalPos-ro);
    vec2 hit=rayBox(ro,rd); float nearT=max(hit.x,0.0), farT=hit.y;
    if(farT<=nearT) discard;
    float stepLen=(farT-nearT)/float(uSteps);
    float jitter=hash31(vec3(gl_FragCoord.xy,0.0))*stepLen;
    vec4 accum=vec4(0.0);
    for(int i=0;i<64;i++) {
      if(i>=uSteps) break;
      vec3 p=ro+rd*(nearT+(float(i)+0.35)*stepLen+jitter*0.28);
      vec4 field=uMode==0?internalField(p):ventField(p);
      if(field.a>0.008) {
        float alpha=1.0-exp(-field.a*stepLen*mix(0.82,1.2,uAssist));
        accum.rgb+=(1.0-accum.a)*alpha*field.rgb;
        accum.a+=(1.0-accum.a)*alpha;
        if(accum.a>0.965) break;
      }
    }
    if(accum.a<0.004) discard;
    gl_FragColor=vec4(accum.rgb/max(accum.a,0.001),accum.a*0.94);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function volume(name, mode, half, center, origin) {
  const uniforms = {
    uCamLocal: { value: new THREE.Vector3() }, uHalf: { value: new THREE.Vector3(...half) },
    uOrigin: { value: new THREE.Vector3(...origin) }, uTime: { value: 0 }, uAssist: { value: 1 },
    uOpening:{value:new THREE.Vector3()},uNormal:{value:new THREE.Vector3()},uBridge:{value:0},
    uCloudEnabled: { value: 1 }, uCloud: { value: 0 }, uLife: { value: 0 }, uGrowth: { value: 0 },
    uFront: { value: -1 }, uMain: { value: 0 }, uMode: { value: mode }, uSteps: { value: 40 },
  };
  const material = new THREE.ShaderMaterial({
    name: `${name}_RaymarchShader`, uniforms, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, depthTest: true, side: THREE.FrontSide,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(half[0]*2,half[1]*2,half[2]*2), material);
  mesh.name=name; mesh.position.set(...center); mesh.renderOrder=5+mode; mesh.frustumCulled=false;
  return { mesh, material, uniforms };
}

export function createCabinetEffects(equipment) {
  const group = new THREE.Group();
  group.name = 'D01_AccidentEffects';
  const internalCenter = [0, 1.58, 0];
  const {Anchor_Ignition:ignition,Anchor_Vent:vent}=equipment.userData.anchors;
  const internal = volume('D01_InternalDeflagrationVolume', 0, [1.08, 1.32, 0.86], internalCenter, ignition.map((v,i)=>v-internalCenter[i]));
  const ventCenter = [0, 2.12, 3.30];
  const external = volume('D01_VentDirectionalFlameVolume', 1, [1.45, 1.88, 2.78], ventCenter, vent.map((v,i)=>v-ventCenter[i]));
  internal.uniforms.uOpening.value.fromArray(vent).sub(internal.mesh.position);
  external.uniforms.uNormal.value.fromArray(equipment.userData.ventDirection).normalize();
  group.add(internal.mesh, external.mesh);

  const sparkMaterial = new THREE.MeshBasicMaterial({ color: 0xffe6a3, transparent: true, opacity: 0, depthWrite: false });
  const spark = new THREE.Mesh(new THREE.IcosahedronGeometry(0.06,2), sparkMaterial);
  spark.name='D01_InternalIgnitionPoint'; spark.position.set(...ignition); spark.renderOrder=8; group.add(spark);
  const internalLight = new THREE.PointLight(0xff9b35,0,4.5,2); internalLight.position.set(...ignition); group.add(internalLight);
  const ventLight = new THREE.PointLight(0xffa33c,0,6.5,2); ventLight.position.set(0,1.9,1.5); group.add(ventLight);

  let assisted=true, cloudEnabled=true;
  const volumes=[internal,external];
  return {
    group,
    setAssisted(value){ assisted=value; },
    setCloudEnabled(value){ cloudEnabled=value; },
    setQuality(tier){ for(const v of volumes) v.uniforms.uSteps.value=tier==='high'?54:tier==='balanced'?38:24; },
    updateCamera(camera){
      for(const v of volumes){
        v.mesh.updateWorldMatrix(true,false); tempCamera.copy(camera.position); v.mesh.worldToLocal(tempCamera); v.uniforms.uCamLocal.value.copy(tempCamera);

      }
    },
    sample(p){
      const {cloud,interior:internalLife,roll:internalMain,vent:externalLife,
        reach:externalGrowth,opening:panelOpen,front,bridge}=cabinetCues(p);
      equipment.userData.setPanelProgress(panelOpen*1.78);
      for(const v of volumes){
        v.uniforms.uTime.value=p*22; v.uniforms.uAssist.value=assisted?1:0; v.uniforms.uCloudEnabled.value=cloudEnabled?1:0;
      }
      internal.uniforms.uCloud.value=cloud;
      internal.uniforms.uLife.value=internalLife;
      internal.uniforms.uFront.value=front;
      internal.uniforms.uBridge.value=bridge;
      internal.uniforms.uMain.value=internalMain;
      internal.mesh.visible=cloud>.002 && ((p<.512 && assisted && cloudEnabled) || internalLife>.001 || bridge>.001);
      external.uniforms.uLife.value=externalLife;
      external.uniforms.uGrowth.value=externalGrowth;
      external.mesh.visible=externalLife>0.002;
      spark.visible=p>=0.155&&p<=0.25;
      sparkMaterial.opacity=smooth(0.155,0.18,p)*(1-smooth(0.21,0.25,p));
      internalLight.intensity=internalLife*(.68+internalMain*2.55);
      ventLight.intensity=externalLife*3.45;
    },
    dispose(){
      group.traverse((object)=>{
        object.geometry?.dispose();
        if(object.material) (Array.isArray(object.material)?object.material:[object.material]).forEach(m=>m.dispose());
      });
    },
  };
}
