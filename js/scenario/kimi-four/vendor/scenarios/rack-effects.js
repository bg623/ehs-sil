import * as THREE from 'three';
import { clamp01, mulberry32, smooth } from '../config.js';
import { jetCues, cloudCues } from '../../visual-cues.mjs';

const cameraLocal = new THREE.Vector3();
const dummy = new THREE.Object3D();

const volumeVertex = /* glsl */`
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const volumeFragment = /* glsl */`
  precision highp float;
  varying vec3 vLocalPos;
  uniform vec3 uCamLocal;
  uniform vec3 uHalf;
  uniform vec3 uOrigin;
  uniform vec3 uAxis;
  uniform float uRootArrival;
  uniform float uEmber;
  uniform vec3 uIgnition;
  uniform float uTime;
  uniform float uAssist;
  uniform float uCloudEnabled;
  uniform float uCloud;
  uniform float uRelease;
  uniform float uBurn;
  uniform float uLife;
  uniform float uGrowth;
  uniform float uFront;
  uniform float uMain;
  uniform int uMode;
  uniform int uSteps;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i+vec3(1,0,0)), f.x), mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)), f.x), mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)), f.x), f.y), f.z
    );
  }
  float fbm(vec3 p) {
    return noise3(p) * 0.57 + noise3(p * 2.03 + 13.7) * 0.28 + noise3(p * 4.11 - 8.2) * 0.15;
  }
  vec2 rayBox(vec3 ro, vec3 rd) {
    vec3 inv = 1.0 / rd;
    vec3 a = (-uHalf - ro) * inv;
    vec3 b = ( uHalf - ro) * inv;
    vec3 lo = min(a, b), hi = max(a, b);
    return vec2(max(max(lo.x, lo.y), lo.z), min(min(hi.x, hi.y), hi.z));
  }

  vec4 jetField(vec3 p) {
    vec3 r = p - uOrigin;
    float s = dot(r,uAxis);
    float extent = 5.9*uGrowth;
    if (s < -0.012 || s >= extent) return vec4(0.);
    float t = s / 5.9;
    vec3 up = normalize(vec3(-uAxis.y,uAxis.x,0.));
    vec2 yz = vec2(dot(r,up),dot(r,cross(uAxis,up)));
    // A compact anchored base, a rising shear layer, and two rolling lobes.
    yz.x -= s*s*.033;
    if(length(yz) > .15+.25*s) return vec4(0.);
    vec3 adv = vec3(s*1.48-uTime*2.15,yz*2.65);
    float roll = fbm(adv+vec3(0.,4.2,8.1));
    float phase = s*3.8 - uTime*2.8 + roll*3.1;
    vec2 curl = vec2(sin(phase),cos(phase*.81));
    yz -= t*t*(.34*curl+vec2(.32*(roll-.5),.08));
    float radius = (.082+s*.061+s*s*.012)*mix(1.,.58+.88*roll,smoothstep(.12,2.2,s));
    float d = length(yz)/max(.015,radius);
    float furrow = length(yz + curl*radius*.74)/max(radius,.015);
    float core = 1.-smoothstep(.02,.80,d);
    float body = 1.-smoothstep(.18,1.08,d);
    float folds = (1.-smoothstep(.08,.75,furrow))*smoothstep(.19,.95,t);
    float tip = 1.-smoothstep(max(0.,extent-.14-.91*t),extent,s);
    float shape = max(body,folds)*tip;
    if(shape<.001) return vec4(0.);
    float fine = noise3(adv*2.5+5.4);
    float breakup = mix(1.,smoothstep(.34,.64,roll*.54+fine*.46),smoothstep(.1,.76,t));
    breakup *= mix(1.,.12+1.22*smoothstep(.32,.69,fine+.24*(roll-.5)),smoothstep(.22,.78,t));
    // Ignition travels back to the nozzle rather than lighting the entire
    // jet at once. Feed and ignition are sampled independently.
    float arrival = dot(uIgnition-uOrigin,uAxis)*(1.-uRootArrival);
    float burning = smoothstep(arrival-.14,arrival+.03,s)*uBurn;
    float releaseD = shape*uRelease*(1.-burning)*(1.48+.70*fine)*uCloudEnabled*uAssist;
    float flameD = shape*burning*uLife*breakup*(4.2+fine*3.4+core*3.2)*(1.-.45*t);
    flameD *= 1.+1.5*(1.-smoothstep(.08,.6,s));
    vec3 flame = mix(vec3(1.12,.115,.013),vec3(2.5,1.07,.19),core);
    flame = mix(flame,vec3(2.7,2.02,1.12),core*core*(1.-t));
    flame = mix(flame,vec3(.085,.38,1.25),.92*(1.-smoothstep(.08,.51,s)));
    flame *= mix(.58,1.38,fine);
    float total = releaseD + flameD;
    return vec4((vec3(.28,.65,.76)*releaseD+flame*flameD)/max(total,.0001),total);
  }

  vec4 cloudFireField(vec3 p) {
    bool vce = uMode==2;
    // Build the teaching envelope outwards from the actual release, not
    // from the middle of empty space. The envelope stops growing at ignition.
    vec3 q = (p-uOrigin*(1.-uCloud))/uHalf;
    float boundary = uCloud*1.03-length(q*vec3(1.,1.06,1.));
    if(boundary<-.21) return vec4(0.);
    float n=fbm(p*1.44+vec3(-uTime*.24,-uTime*.38,3.7));
    float fine=noise3(p*4.9+vec3(uTime*.34,-uTime*1.27,.0));
    boundary+=(n-.5)*.31+sin(q.x*8.+q.z*5.)*.038;
    float mask=smoothstep(-.04,.135,boundary)*smoothstep(0.,.105,1.-max(max(abs(q.x),abs(q.y)),abs(q.z)));
    if(mask<.001) return vec4(0.);
    vec3 r=p-uIgnition;
    float roll=(n-.5)*.69+(fine-.5)*.24;
    // F01: a corrugated travelling sheet and a narrow cooling wake.
    // E01: folded ignition around the two fixed bays, then a separate pulse.
    float dist=length(r*vec3(1.,.88,.80));
    float sweep=-r.x+.20*abs(r.z)+.11*abs(r.y);
    float path=vce?dist:mix(dist,sweep,smoothstep(.06,1.04,uFront));
    float offset=path-uFront+roll*smoothstep(.05,.68,dist);
    float fresh=mix(1.,smoothstep(-.13,.24,offset),smoothstep(.0,.05,uFront));
    float band=offset/(vce?.34:.235);
    float sheet=exp(-band*band)*uLife;
    float wake=(1.-fresh)*smoothstep(-1.08,-.08,offset)*uLife;
    float cloud=mask*fresh*(.13+.22*n)*uCloudEnabled*uAssist;
    float ribbons=sheet*(.48+2.5*fine)*smoothstep(.19,.57,n*.6+fine*.4)+wake*(.06+.40*fine);
    float pulse=0.,embers=0.;
    if(vce){
      float lobes=.52+.48*cos((p.x-.70)*2.83+roll*3.+p.z*.87);
      float fold=length((p-vec3(.40,.05,0.))*vec3(.31,.67,.49));
      float swell=1.-smoothstep(.12,.94,fold-.46*uMain-roll*.56);
      pulse=uMain*swell*(.12+2.28*lobes)*smoothstep(.20,.73,.68*n+.32*fine);
      embers=uEmber*smoothstep(.42,.74,n+.12*(fine-.5))*(.19+.78*lobes)*(1.-fresh);
    }
    float hot=mask*(ribbons+pulse);
    float warm=mask*embers;
    vec3 front=mix(vec3(.97,.045,.002),vec3(2.6,1.16,.14),smoothstep(.36,.87,fine));
    front=mix(front,vec3(3.55,1.93,.64),smoothstep(.4,1.9,pulse));
    float total=cloud+hot+warm;
    return vec4((vec3(.095,.50,.60)*cloud+front*hot+vec3(1.12,.164,.014)*warm)/max(total,.0001),total);
  }

  void main() {
    vec3 ro = uCamLocal;
    vec3 rd = normalize(vLocalPos - ro);
    vec2 hit = rayBox(ro, rd);
    float nearT = max(hit.x, 0.0);
    float farT = hit.y;
    if (farT <= nearT) discard;
    float stepLen = (farT - nearT) / float(uSteps);
    float jitter = hash31(vec3(gl_FragCoord.xy, 0.0)) * stepLen;
    vec4 accum = vec4(0.0);
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps) break;
      vec3 p = ro + rd * (nearT + (float(i) + 0.35) * stepLen + jitter * 0.28);
      vec4 field = uMode == 0 ? jetField(p) : cloudFireField(p);
      float d = field.a;
      if (d > 0.008) {
        float alpha = 1.0 - exp(-d * stepLen * mix(0.82, 1.22, uAssist));
        accum.rgb += (1.0 - accum.a) * alpha * field.rgb;
        accum.a += (1.0 - accum.a) * alpha;
        if (accum.a > 0.965) break;
      }
    }
    if (accum.a < 0.004) discard;
    gl_FragColor = vec4(accum.rgb / max(accum.a, 0.001), accum.a * 0.94);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function createVolume({ mode, half, center, origin, ignition, name }) {
  const uniforms = {
    uCamLocal: { value: new THREE.Vector3() },
    uAxis: { value: new THREE.Vector3(1,0,0) }, uRootArrival:{value:0}, uEmber:{value:0},
    uHalf: { value: new THREE.Vector3(...half) },
    uOrigin: { value: new THREE.Vector3(...origin) },
    uIgnition: { value: new THREE.Vector3(...ignition) },
    uTime: { value: 0 }, uAssist: { value: 1 }, uCloudEnabled: { value: 1 },
    uCloud: { value: 0 }, uRelease: { value: 0 }, uBurn: { value: 0 },
    uLife: { value: 0 }, uGrowth: { value: 0 }, uFront: { value: -2 }, uMain: { value: 0 },
    uMode: { value: mode }, uSteps: { value: 40 },
  };
  const material = new THREE.ShaderMaterial({
    name: `${name}_RaymarchShader`, uniforms, vertexShader: volumeVertex, fragmentShader: volumeFragment,
    transparent: true, depthWrite: false, depthTest: true, side: THREE.FrontSide,
    blending: THREE.NormalBlending,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(half[0] * 2, half[1] * 2, half[2] * 2), material);
  mesh.name = name;
  mesh.position.set(...center);
  mesh.renderOrder = 5;
  mesh.frustumCulled = false;
  return { mesh, material, uniforms };
}

function addIgnition(group, position) {
  const material = new THREE.MeshBasicMaterial({ color: 0xffe5a1, transparent: true, opacity: 0, depthWrite: false });
  const spark = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 2), material);
  spark.name = 'IgnitionPoint';
  spark.position.set(...position);
  spark.renderOrder = 7;
  group.add(spark);
  const light = new THREE.PointLight(0xffa43a, 0, 7.5, 2);
  light.name = 'FireLight';
  light.position.set(...position);
  group.add(light);
  return { spark, material, light };
}

function baseApi(group, volumes, spark) {
  let assisted = true;
  let cloudEnabled = true;
  return {
    group,
    volumes,
    spark,
    get assisted() { return assisted; },
    get cloudEnabled() { return cloudEnabled; },
    setAssisted(value) { assisted = value; },
    setCloudEnabled(value) { cloudEnabled = value; },
    setQuality(tier) {
      for (const volume of volumes) volume.uniforms.uSteps.value = tier === 'high' ? 56 : tier === 'balanced' ? 40 : 26;
    },
    updateCamera(camera) {
      for (const volume of volumes) {
        volume.mesh.updateWorldMatrix(true, false);
        cameraLocal.copy(camera.position);
        volume.mesh.worldToLocal(cameraLocal);
        volume.uniforms.uCamLocal.value.copy(cameraLocal);

      }
    },
    syncUniforms(p) {
      for (const volume of volumes) {
        volume.uniforms.uTime.value = p * 22;
        volume.uniforms.uAssist.value = assisted ? 1 : 0;
        volume.uniforms.uCloudEnabled.value = cloudEnabled ? 1 : 0;
      }
    },
    dispose() {
      group.traverse((object) => {
        object.geometry?.dispose();
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach((m) => m.dispose());
      });
    },
  };
}

export function createJetFireEffects(equipment) {
  const group = new THREE.Group();
  group.name = 'J01_AccidentEffects';
  const {Anchor_Nozzle:origin, Anchor_Ignition:ignition} = equipment.userData.anchors;
  const center = [1.55, 2.65, 0];
  const localOrigin = [origin[0] - center[0], origin[1] - center[1], origin[2] - center[2]];
  const direction = equipment.userData.nozzleDirection;
  const localIgnition = [ignition[0] - center[0], ignition[1] - center[1], ignition[2] - center[2]];
  const volume = createVolume({ mode: 0, half: [3.65, 2.35, 1.65], center, origin: localOrigin, ignition: localIgnition, name: 'J01_DirectionalJetFireVolume' });
  volume.uniforms.uAxis.value.fromArray(direction).normalize();
  group.add(volume.mesh);
  const spark = addIgnition(group, ignition);
  const api = baseApi(group, [volume], spark);

  api.sample = (p) => {
    api.syncUniforms(p);
    const {feed,ignition:burn,length:growth,life,rootArrival}=jetCues(p);
    volume.uniforms.uRelease.value = feed;
    volume.uniforms.uBurn.value = burn;
    volume.uniforms.uGrowth.value = growth;
    volume.uniforms.uLife.value = life;
    volume.uniforms.uRootArrival.value = rootArrival;
    volume.mesh.visible = (feed>.001 && api.assisted && api.cloudEnabled || life>.001) && growth>.001;
    spark.spark.visible = p >= 0.28 && p <= 0.38;
    spark.material.opacity = smooth(0.28, 0.30, p) * (1 - smooth(0.345, 0.38, p));
    spark.spark.scale.setScalar(0.75 + 0.3 * Math.sin(p * 140));
    spark.light.intensity = life * (3.9+.35*Math.sin(p*135));
    spark.light.position.set(origin[0]+growth*2.55,origin[1]+growth*.40,origin[2]);
  };
  return api;
}

function createPressureLayers(group, ignition) {
  const layers = new THREE.Group();
  layers.name = 'E01_PressureTeachingLayers';
  layers.position.set(...ignition);
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const material = new THREE.MeshBasicMaterial({ color: i === 1 ? 0x99e6ea : 0x278ea8, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 96), material);
    ring.name = `PressureSchematicRing_${i + 1}`;
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.35 + i * 0.58;
    ring.renderOrder = 6;
    layers.add(ring);
    rings.push(ring);
  }
  group.add(layers);
  return { layers, rings };
}

function createDust(group, ignition) {
  const count = 88;
  const random = mulberry32(71221);
  const material = new THREE.MeshStandardMaterial({ color: 0x9a8c74, roughness: 1, transparent: true, opacity: 0, depthWrite: false });
  const dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.12, 1), material, count);
  dust.name = 'E01_ShortLivedDust';
  dust.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dust.frustumCulled = false;
  dust.renderOrder = 4;
  const data = Array.from({ length: count }, () => ({
    angle: random() * Math.PI * 2, radius: 0.5 + random() * 4.6, phase: random(), size: 0.35 + random() * 1.3,
  }));
  group.add(dust);
  return { dust, material, data, ignition };
}

function createCloudEffects(mode,definition) {
  const isVce = mode === 2;
  const group = new THREE.Group();
  group.name = isVce ? 'E01_AccidentEffects' : 'F01_AccidentEffects';
  const {center,half}=definition.cloudDomain;
  const {Anchor_Ignition:ignition,Anchor_Leak:source}=definition.anchors;
  const localIgnition = ignition.map((v, i) => v - center[i]);
  const volume = createVolume({ mode, half, center, origin:source.map((v,i)=>v-center[i]), ignition: localIgnition, name: isVce ? 'E01_VCE_MainEventVolume' : 'F01_FlashFrontVolume' });
  group.add(volume.mesh);
  const spark = addIgnition(group, ignition);
  const api = baseApi(group, [volume], spark);
  const pressure = isVce ? createPressureLayers(group, ignition) : null;
  const dust = isVce ? createDust(group, ignition) : null;
  let pressureEnabled = true;

  api.setPressureEnabled = (value) => { pressureEnabled = value; };
  api.sample = (p) => {
    api.syncUniforms(p);
    const {cloud,front,flash,peak,ember,dust:dustLife}=cloudCues(p,isVce);
    volume.uniforms.uCloud.value=cloud;
    volume.uniforms.uFront.value=front;
    volume.uniforms.uLife.value=flash;
    volume.uniforms.uMain.value=peak;
    volume.uniforms.uEmber.value=ember;
    volume.mesh.visible=cloud>.002 && ((api.assisted&&api.cloudEnabled&&front<7.5)||flash+peak+ember>.001);
    spark.spark.visible=p>=.389&&p<.483;
    spark.material.opacity=smooth(.389,.42,p)*(1-smooth(.438,.483,p));
    spark.light.intensity=flash*2.2+peak*12.+ember*1.5;
    spark.light.position.set(ignition[0]-Math.min(front,5.)*(isVce?.31:.75),ignition[1]+.26,ignition[2]);

    if (pressure) {
      pressure.layers.visible = api.assisted && pressureEnabled && p >= .59 && p <= .80;
      pressure.rings.forEach((ring, i) => {
        const f = clamp01((p - .59 - i * .013) / .181);
        const radius = 0.25 + f * (4.4 + i * 0.7);
        ring.scale.setScalar(radius);
        ring.material.opacity = pressure.layers.visible ? Math.sin(f * Math.PI) * 0.44 : 0;
      });
    }
    if (dust) {
      dust.dust.count=volume.uniforms.uSteps.value<30?44:dust.data.length;
      dust.dust.visible = dustLife > 0.002;
      dust.material.opacity = dustLife * 0.20;
      for (let i = 0; i < dust.dust.count; i++) {
        const d = dust.data[i];
        const f = clamp01((p - .586) / .275 + d.phase * .13);
        const radius = d.radius * (0.45 + f * 0.85);
        dummy.position.set(ignition[0] + Math.cos(d.angle) * radius, 0.06 + Math.sin(f * Math.PI) * (0.18 + d.phase * 0.55), ignition[2] + Math.sin(d.angle) * radius);
        const size=d.size*(.38+f)*dustLife;
        dummy.scale.set(size*1.40,size*.63,size);
        dummy.rotation.set(d.phase * 3, d.angle, f * 2);
        dummy.updateMatrix();
        dust.dust.setMatrixAt(i, dummy.matrix);
      }
      dust.dust.instanceMatrix.needsUpdate = true;
    }
  };
  return api;
}

export function createFlashFireEffects(definition) { return createCloudEffects(1,definition); }
export function createVceEffects(definition) { return createCloudEffects(2,definition); }
