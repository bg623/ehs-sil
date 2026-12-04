import * as THREE from 'three';
import { clamp01, mulberry32, smooth } from '../config.js';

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
    float s = p.x - uOrigin.x;
    float lengthNow = 5.9 * uGrowth;
    if (s < -0.03 || s > lengthNow || uLife < 0.002) return vec4(0.0);
    float far = clamp(s / 5.9, 0.0, 1.0);
    vec3 advect = vec3(s * 1.35 - uTime * 2.2, p.y * 2.3, p.z * 2.3);
    float n = fbm(advect + vec3(0.0, 4.2, 8.1));
    float centerY = uOrigin.y + s * 0.055 + s * s * 0.036;
    float centerZ = uOrigin.z + sin(s * 1.9 - uTime * 1.6) * 0.055 * far;
    centerY += (n - 0.5) * 0.34 * far;
    vec2 radialVec = vec2(p.y - centerY, p.z - centerZ);
    float radial = length(radialVec);
    float radius = 0.075 + s * 0.068 + s * s * 0.010;
    radius *= 0.80 + n * 0.46;
    radius += sin(s * 5.2 - uTime * 3.0 + n * 5.0) * 0.035 * far;
    float body = smoothstep(radius, radius * 0.24, radial);
    float root = smoothstep(-0.02, 0.13, s);
    float tip = 1.0 - smoothstep(max(0.0, lengthNow - 0.8), lengthNow, s);
    float breakup = mix(1.0, smoothstep(0.22, 0.72, n), far * 0.82);
    float shape = body * root * tip * breakup;

    float releaseD = shape * uRelease * (1.0 - uBurn * 0.92) * 0.16 * uCloudEnabled * uAssist;
    float fine = noise3(advect * 2.35 + 5.4);
    float flameD = shape * uBurn * uLife * (3.2 + n * 2.0) * (0.35 + fine * 1.25);
    float core = (1.0 - smoothstep(0.0, max(radius, 0.02) * 0.72, radial)) * (1.0 - far * 0.55);
    vec3 flameColor = mix(vec3(1.0, 0.075, 0.006), vec3(1.0, 0.43, 0.055), core);
    flameColor = mix(flameColor, vec3(1.0, 0.88, 0.42), core * core * 0.68);
    flameColor *= 1.35 + n * 0.65;
    vec3 releaseColor = vec3(0.32, 0.67, 0.72);
    float total = releaseD + flameD;
    vec3 color = (releaseColor * releaseD + flameColor * flameD) / max(total, 0.0001);
    return vec4(color, total);
  }

  vec4 cloudFireField(vec3 p) {
    vec3 q = p / uHalf;
    float n = fbm(p * 1.25 + vec3(-uTime * 0.24, uTime * 0.08, 3.7));
    float fine = noise3(p * 4.2 + vec3(0.0, -uTime * 0.7, 0.0));
    float boundary = uCloud * 1.13 - length(q * vec3(1.0, 1.10, 1.0));
    boundary += (n - 0.5) * 0.34 + sin(q.x * 8.0 + q.z * 5.0) * 0.035;
    float cloudShape = smoothstep(-0.05, 0.24, boundary);
    if (cloudShape < 0.002) return vec4(0.0);

    vec3 delta = p - uIgnition;
    float dist = length(delta * vec3(1.0, 1.12, 0.92));
    float distorted = dist + (n - 0.5) * (uMode == 2 ? 0.72 : 0.38);
    float width = uMode == 2 ? 0.52 : 0.28;
    float front = exp(-pow((distorted - uFront) / width, 2.0));
    float unburned = smoothstep(uFront - 0.18, uFront + 0.34, distorted);
    float passed = 1.0 - unburned;
    float cloudD = cloudShape * unburned * (0.20 + n * 0.24) * uCloudEnabled * uAssist;
    float frontD = cloudShape * front * uLife * (uMode == 2 ? 2.6 : 1.85) * (0.40 + fine * 1.10);
    float residual = cloudShape * passed * uMain * smoothstep(uMode == 2 ? 0.50 : 0.38, 0.80, n) * (uMode == 2 ? 0.48 : 0.14);

    vec3 colorCloud = vec3(0.31, 0.68, 0.73);
    vec3 colorFront = mix(vec3(1.0, 0.26, 0.035), vec3(1.0, 0.88, 0.43), fine);
    colorFront *= uMode == 2 ? 2.15 : 1.65;
    vec3 colorResidual = vec3(1.0, 0.38, 0.07) * 1.35;
    float total = cloudD + frontD + residual;
    vec3 color = (colorCloud * cloudD + colorFront * frontD + colorResidual * residual) / max(total, 0.0001);
    return vec4(color, total);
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
        const half = volume.uniforms.uHalf.value;
        const inside = Math.abs(cameraLocal.x) < half.x && Math.abs(cameraLocal.y) < half.y && Math.abs(cameraLocal.z) < half.z;
        const side = inside ? THREE.BackSide : THREE.FrontSide;
        if (volume.material.side !== side) { volume.material.side = side; volume.material.needsUpdate = true; }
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

export function createJetFireEffects() {
  const group = new THREE.Group();
  group.name = 'J01_AccidentEffects';
  const origin = [-1.28, 1.6, 0];
  const center = [1.55, 2.65, 0];
  const localOrigin = [origin[0] - center[0], origin[1] - center[1], origin[2] - center[2]];
  const ignition = [0.28, 1.72, 0];
  const localIgnition = [ignition[0] - center[0], ignition[1] - center[1], ignition[2] - center[2]];
  const volume = createVolume({ mode: 0, half: [3.65, 2.35, 1.65], center, origin: localOrigin, ignition: localIgnition, name: 'J01_DirectionalJetFireVolume' });
  group.add(volume.mesh);
  const spark = addIgnition(group, ignition);
  const api = baseApi(group, [volume], spark);

  api.sample = (p) => {
    api.syncUniforms(p);
    const release = smooth(0.12, 0.18, p) * (1 - smooth(0.87, 0.99, p));
    const burn = smooth(0.285, 0.34, p);
    const growth = smooth(0.29, 0.60, p) * (1 - smooth(0.86, 1.0, p) * 0.94);
    const life = smooth(0.285, 0.335, p) * (1 - smooth(0.86, 1.0, p) * 0.96);
    volume.uniforms.uRelease.value = release;
    volume.uniforms.uBurn.value = burn;
    volume.uniforms.uGrowth.value = Math.max(0.055, growth);
    volume.uniforms.uLife.value = Math.max(release, life);
    volume.mesh.visible = p >= 0.12 && p < 1 && (release > 0.003 || life > 0.003);
    spark.spark.visible = p >= 0.28 && p <= 0.38;
    spark.material.opacity = smooth(0.28, 0.30, p) * (1 - smooth(0.345, 0.38, p));
    spark.spark.scale.setScalar(0.75 + 0.3 * Math.sin(p * 140));
    spark.light.intensity = life * (api.assisted ? 2.4 : 1.2);
    spark.light.position.set(0.4 + growth * 1.8, 1.9 + growth * 0.5, 0);
  };
  return api;
}

function createPressureLayers(group, ignition) {
  const layers = new THREE.Group();
  layers.name = 'E01_PressureTeachingLayers';
  layers.position.set(...ignition);
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const material = new THREE.MeshBasicMaterial({ color: i === 1 ? 0x9ad9e2 : 0x62b8c9, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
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

function createCloudEffects(mode) {
  const isVce = mode === 2;
  const group = new THREE.Group();
  group.name = isVce ? 'E01_AccidentEffects' : 'F01_AccidentEffects';
  const center = isVce ? [0.7, 1.65, 0] : [0.9, 1.55, 0.2];
  const half = isVce ? [4.7, 1.62, 2.45] : [5.0, 1.48, 2.30];
  const ignition = isVce ? [2.1, 1.58, 0.65] : [2.65, 1.52, 0.72];
  const localIgnition = ignition.map((v, i) => v - center[i]);
  const volume = createVolume({ mode, half, center, origin: [-1.28 - center[0], 1.6 - center[1], -center[2]], ignition: localIgnition, name: isVce ? 'E01_VCE_MainEventVolume' : 'F01_FlashFrontVolume' });
  group.add(volume.mesh);
  const spark = addIgnition(group, ignition);
  const api = baseApi(group, [volume], spark);
  const pressure = isVce ? createPressureLayers(group, ignition) : null;
  const dust = isVce ? createDust(group, ignition) : null;
  let pressureEnabled = true;

  api.setPressureEnabled = (value) => { pressureEnabled = value; };
  api.sample = (p) => {
    api.syncUniforms(p);
    const cloud = smooth(0.12, isVce ? 0.37 : 0.34, p);
    const front = isVce ? -0.3 + smooth(0.43, 0.635, p) * 7.8 : -0.25 + smooth(0.43, 0.73, p) * 8.2;
    const ignite = smooth(isVce ? 0.42 : 0.42, isVce ? 0.46 : 0.46, p);
    const decay = isVce ? (1 - smooth(0.70, 0.91, p)) : (1 - smooth(0.73, 0.96, p));
    const main = isVce ? smooth(0.50, 0.585, p) * (1 - smooth(0.68, 0.88, p)) : smooth(0.60, 0.73, p) * (1 - smooth(0.77, 0.97, p)) * 0.42;
    volume.uniforms.uCloud.value = cloud;
    volume.uniforms.uFront.value = front;
    volume.uniforms.uLife.value = ignite * decay;
    volume.uniforms.uMain.value = main;
    volume.uniforms.uGrowth.value = cloud;
    volume.mesh.visible = cloud > 0.002 && p < 0.99;
    spark.spark.visible = p >= (isVce ? 0.415 : 0.415) && p <= 0.51;
    spark.material.opacity = smooth(0.415, 0.44, p) * (1 - smooth(0.47, 0.51, p));
    spark.light.intensity = ignite * decay * (isVce ? 4.2 : 2.2) * (api.assisted ? 1 : 0.65);
    spark.light.position.set(ignition[0] - front * 0.15, ignition[1] + 0.35, ignition[2]);

    if (pressure) {
      pressure.layers.visible = api.assisted && pressureEnabled && p >= 0.52 && p <= 0.79;
      pressure.rings.forEach((ring, i) => {
        const f = clamp01((p - 0.52 - i * 0.018) / 0.19);
        const radius = 0.25 + f * (4.4 + i * 0.7);
        ring.scale.setScalar(radius);
        ring.material.opacity = pressure.layers.visible ? Math.sin(f * Math.PI) * 0.24 : 0;
      });
    }
    if (dust) {
      const dustLife = smooth(0.55, 0.61, p) * (1 - smooth(0.72, 0.88, p));
      dust.dust.visible = dustLife > 0.002;
      dust.material.opacity = dustLife * 0.20;
      for (let i = 0; i < dust.data.length; i++) {
        const d = dust.data[i];
        const f = clamp01((p - 0.55) / 0.30 + d.phase * 0.18);
        const radius = d.radius * (0.45 + f * 0.85);
        dummy.position.set(ignition[0] + Math.cos(d.angle) * radius, 0.06 + Math.sin(f * Math.PI) * (0.18 + d.phase * 0.55), ignition[2] + Math.sin(d.angle) * radius);
        dummy.scale.setScalar(d.size * (0.25 + f) * dustLife);
        dummy.rotation.set(d.phase * 3, d.angle, f * 2);
        dummy.updateMatrix();
        dust.dust.setMatrixAt(i, dummy.matrix);
      }
      dust.dust.instanceMatrix.needsUpdate = true;
    }
  };
  return api;
}

export function createFlashFireEffects() { return createCloudEffects(1); }
export function createVceEffects() { return createCloudEffects(2); }
