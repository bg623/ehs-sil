import * as THREE from 'three';
import { smooth } from '../config.js';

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
    if(shape<0.002) return vec4(0.0);
    float dist=length((p-uOrigin)*vec3(1.0,0.92,1.0))+(n-0.5)*0.26;
    float front=exp(-pow((dist-uFront)/0.32,2.0));
    float unburned=smoothstep(uFront-0.10,uFront+0.28,dist);
    float cloudD=shape*unburned*(0.07+n*0.08)*uAssist*uCloudEnabled;
    float frontD=shape*front*uLife*(2.1+n*1.5);
    float rolling=shape*(1.0-unburned)*uMain*smoothstep(0.43,0.76,n)*1.05;
    vec3 cloudColor=vec3(0.30,0.66,0.72);
    vec3 fireColor=mix(vec3(1.0,0.10,0.008),vec3(1.0,0.68,0.18),n)*1.75;
    float total=cloudD+frontD+rolling;
    vec3 color=(cloudColor*cloudD+fireColor*(frontD+rolling))/max(total,0.0001);
    return vec4(color,total);
  }
  vec4 ventField(vec3 p) {
    float s=p.z-uOrigin.z;
    float lengthNow=4.15*uGrowth;
    if(s<0.0 || s>lengthNow || uLife<0.002) return vec4(0.0);
    float far=clamp(s/4.15,0.0,1.0);
    float n=fbm(vec3(p.x*2.4,p.y*2.2,s*1.45-uTime*2.1));
    float centerY=uOrigin.y+s*0.08+s*s*0.035+(n-0.5)*0.25*far;
    float centerX=uOrigin.x+sin(s*2.3-uTime*1.8)*0.09*far;
    float radial=length(vec2(p.x-centerX,p.y-centerY));
    float radius=(0.16+s*0.075+s*s*0.012)*(0.84+n*0.40);
    float body=smoothstep(radius,radius*0.22,radial);
    float root=smoothstep(0.0,0.15,s);
    float tip=1.0-smoothstep(max(0.0,lengthNow-0.65),lengthNow,s);
    float d=body*root*tip*uLife*(1.2+n*1.1)*mix(1.0,smoothstep(0.22,0.72,n),far*0.65);
    float core=1.0-smoothstep(0.0,max(radius,0.02)*0.7,radial);
    vec3 color=mix(vec3(1.0,0.22,0.025),vec3(1.0,0.86,0.43),core)* (1.65+n*0.65);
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
  const ignition = [0.34, 1.30, 0.20];
  const internal = volume('D01_InternalDeflagrationVolume', 0, [1.08, 1.32, 0.86], internalCenter, ignition.map((v,i)=>v-internalCenter[i]));
  const ventCenter = [0, 2.12, 3.30];
  const vent = [0, 1.80, 1.04];
  const external = volume('D01_VentDirectionalFlameVolume', 1, [1.45, 1.38, 2.55], ventCenter, vent.map((v,i)=>v-ventCenter[i]));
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
        const half=v.uniforms.uHalf.value;
        const inside=Math.abs(tempCamera.x)<half.x&&Math.abs(tempCamera.y)<half.y&&Math.abs(tempCamera.z)<half.z;
        const side=inside?THREE.BackSide:THREE.FrontSide;
        if(v.material.side!==side){ v.material.side=side; v.material.needsUpdate=true; }
      }
    },
    sample(p){
      const cloud=smooth(0.0,0.155,p);
      const internalLife=smooth(0.16,0.205,p)*(1-smooth(0.80,0.99,p)*0.94);
      const internalMain=smooth(0.27,0.42,p)*(1-smooth(0.60,0.84,p));
      const externalLife=smooth(0.555,0.62,p)*(1-smooth(0.80,0.995,p)*0.96);
      const externalGrowth=smooth(0.555,0.70,p)*(1-smooth(0.82,1.0,p)*0.88);
      const panelOpen=smooth(0.44,0.575,p);
      equipment.userData.setPanelProgress(panelOpen*1.78);
      for(const v of volumes){
        v.uniforms.uTime.value=p*22; v.uniforms.uAssist.value=assisted?1:0; v.uniforms.uCloudEnabled.value=cloudEnabled?1:0;
      }
      internal.uniforms.uCloud.value=cloud;
      internal.uniforms.uLife.value=internalLife;
      internal.uniforms.uFront.value=-0.1+smooth(0.17,0.51,p)*3.0;
      internal.uniforms.uMain.value=internalMain;
      internal.mesh.visible=cloud>0.002 && p<0.995;
      external.uniforms.uLife.value=externalLife;
      external.uniforms.uGrowth.value=Math.max(0.02,externalGrowth);
      external.mesh.visible=externalLife>0.002;
      spark.visible=p>=0.155&&p<=0.25;
      sparkMaterial.opacity=smooth(0.155,0.18,p)*(1-smooth(0.21,0.25,p));
      internalLight.intensity=internalLife*(0.8+internalMain*2.0)*(assisted?1:0.65);
      ventLight.intensity=externalLife*(assisted?3.0:1.5);
    },
    dispose(){
      group.traverse((object)=>{
        object.geometry?.dispose();
        if(object.material) (Array.isArray(object.material)?object.material:[object.material]).forEach(m=>m.dispose());
      });
    },
  };
}
