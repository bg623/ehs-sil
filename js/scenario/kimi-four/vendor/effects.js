import * as THREE from 'three';
import { ANCHORS, POOL, clamp01, mulberry32, smooth } from './config.js';

const tempObject = new THREE.Object3D();
const tempVector = new THREE.Vector3();
const tempCamera = new THREE.Vector3();

function createPoolGeometry(segments = 128) {
  const positions = [0, 0, 0];
  const uvs = [0.5, 0.5];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const a = i / segments * Math.PI * 2;
    const r = 1 + 0.055 * Math.sin(a * 5 + 0.7) + 0.035 * Math.sin(a * 9 - 0.8) + 0.02 * Math.cos(a * 13);
    positions.push(Math.cos(a) * r, Math.sin(a) * r, 0);
    uvs.push(0.5 + Math.cos(a) * r * 0.5, 0.5 + Math.sin(a) * r * 0.5);
    if (i < segments) indices.push(0, i + 1, i + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createLiquidJet() {
  const start = new THREE.Vector3(...ANCHORS.Anchor_Leak);
  const end = POOL.center.clone().add(new THREE.Vector3(0, 0.035, 0));
  const curve = new THREE.CatmullRomCurve3([
    start,
    start.clone().add(new THREE.Vector3(0, -0.05, 0.25)),
    new THREE.Vector3(start.x, 0.49, 3.55),
    new THREE.Vector3(start.x, 0.19, 3.84),
    end,
  ]);
  const material = new THREE.ShaderMaterial({
    name: 'MethanolLiquidShader',
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 }, uReveal: { value: 0 }, uStrength: { value: 0 }, uAssist: { value: 1 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uReveal;
      uniform float uStrength;
      uniform float uAssist;
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        if (vUv.x > uReveal || uStrength < 0.002) discard;
        float moving = 0.5 + 0.5 * sin(vUv.x * 72.0 - uTime * 13.0 + vUv.y * 6.2831);
        float edge = pow(1.0 - abs(vNormal.z), 2.0);
        vec3 natural = vec3(0.64, 0.74, 0.74);
        vec3 assisted = vec3(0.24, 0.75, 0.84);
        vec3 color = mix(natural, assisted, uAssist * 0.72) + moving * 0.12 + edge * 0.08;
        float alpha = uStrength * mix(0.46, 0.82, uAssist) * (0.72 + moving * 0.28);
        gl_FragColor = vec4(color, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.035, 8, false), material);
  mesh.name = 'Release_LiquidJet';
  mesh.renderOrder = 4;
  return { mesh, curve, material };
}

function createFlameVolume() {
  const half = new THREE.Vector3(1.7, 2.4, 1.7);
  const material = new THREE.ShaderMaterial({
    name: 'MethanolVolumetricFlameShader',
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.BackSide,
    blending: THREE.NormalBlending,
    uniforms: {
      uCamLocal: { value: new THREE.Vector3() },
      uHalf: { value: half },
      uTime: { value: 0 },
      uGrowth: { value: 0 },
      uSpread: { value: -0.1 },
      uLife: { value: 0 },
      uAssist: { value: 1 },
      uSteps: { value: 52 },
    },
    vertexShader: `
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec3 vLocalPos;
      uniform vec3 uCamLocal;
      uniform vec3 uHalf;
      uniform float uTime;
      uniform float uGrowth;
      uniform float uSpread;
      uniform float uLife;
      uniform float uAssist;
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
        float n = noise3(p) * 0.56;
        n += noise3(p * 2.03 + 17.1) * 0.29;
        n += noise3(p * 4.07 - 9.4) * 0.15;
        return n;
      }
      vec2 rayBox(vec3 ro, vec3 rd) {
        vec3 inv = 1.0 / rd;
        vec3 a = (-uHalf - ro) * inv;
        vec3 b = ( uHalf - ro) * inv;
        vec3 lo = min(a, b), hi = max(a, b);
        return vec2(max(max(lo.x, lo.y), lo.z), min(min(hi.x, hi.y), hi.z));
      }
      float densityAt(vec3 p) {
        float h = (p.y + uHalf.y) / (2.0 * uHalf.y);
        if (h < 0.0 || h > uGrowth) return 0.0;
        vec3 q = p / uHalf;
        float swayX = sin(h * 7.0 - uTime * 1.9) * 0.10 * h;
        float swayZ = cos(h * 5.0 + uTime * 1.4) * 0.09 * h;
        vec2 advected = q.xz - vec2(swayX, swayZ);
        float radial = length(advected);
        float n = fbm(vec3(advected * 3.2, h * 4.2 - uTime * 0.72));
        float radius = mix(0.60, 0.035, pow(h, 0.74));
        radius += (n - 0.48) * 0.23 + sin(h * 19.0 + n * 8.0) * 0.030;
        float body = smoothstep(0.0, 0.42, radius - radial);
        float breakup = smoothstep(0.30, 0.68, n + (1.0-h) * 0.18);
        float tip = 1.0 - smoothstep(max(0.0, uGrowth - 0.20), uGrowth, h);
        float root = smoothstep(0.0, 0.035, h + 0.02);
        float ignitionDistance = length(q.xz - vec2(-0.38, -0.10));
        float ignition = 1.0 - smoothstep(uSpread, uSpread + 0.26, ignitionDistance);
        return body * mix(0.20, 1.0, breakup) * tip * root * ignition * uLife;
      }
      void main() {
        if (uLife < 0.003 || uGrowth < 0.005) discard;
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
          vec3 p = ro + rd * (nearT + (float(i) + 0.35) * stepLen + jitter * 0.3);
          float d = densityAt(p);
          if (d > 0.012) {
            d = pow(d, 1.28) * 1.25;
            float h = (p.y + uHalf.y) / (2.0 * uHalf.y);
            float alpha = 1.0 - exp(-d * stepLen * mix(0.26, 3.15, uAssist));
            vec3 baseBlue = vec3(0.025, 0.13, 0.58);
            vec3 paleBlue = vec3(0.10, 0.46, 0.88);
            vec3 core = vec3(0.34, 0.75, 1.0);
            vec3 color = mix(baseBlue, paleBlue, smoothstep(0.03, 0.46, h));
            color = mix(color, core, (1.0-h) * smoothstep(0.20, 0.90, d) * 0.62);
            color *= mix(0.46, 1.18, uAssist) * (1.0 + d * 0.45);
            accum.rgb += (1.0 - accum.a) * alpha * color;
            accum.a += (1.0 - accum.a) * alpha;
            if (accum.a > 0.96) break;
          }
        }
        if (accum.a < 0.004) discard;
        gl_FragColor = vec4(accum.rgb / max(accum.a, 0.001), accum.a * mix(0.50, 0.96, uAssist));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(half.x * 2, half.y * 2, half.z * 2), material);
  mesh.name = 'Fire_VolumetricMethanol';
  mesh.position.copy(POOL.center).add(new THREE.Vector3(0, half.y, 0));
  mesh.renderOrder = 5;
  mesh.frustumCulled = false;
  return { mesh, material };
}

export function createEffects() {
  const group = new THREE.Group();
  group.name = 'AccidentEffects';

  const jet = createLiquidJet();
  group.add(jet.mesh);

  const poolGroup = new THREE.Group();
  poolGroup.name = 'Pool';
  poolGroup.position.copy(POOL.center);
  const poolGeometry = createPoolGeometry();
  const wetMaterial = new THREE.MeshPhysicalMaterial({
    name: 'MethanolWetSurface', color: 0x9fb5b3, transparent: true, opacity: 0,
    roughness: 0.14, metalness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08,
    depthWrite: false, side: THREE.DoubleSide,
  });
  const pool = new THREE.Mesh(poolGeometry, wetMaterial);
  pool.name = 'Pool_WetSurface_R1p2m';
  pool.rotation.x = -Math.PI / 2;
  pool.receiveShadow = true;
  pool.renderOrder = 2;
  poolGroup.add(pool);
  const rimMaterial = new THREE.LineBasicMaterial({ color: 0x61d3df, transparent: true, opacity: 0, depthTest: true });
  const rim = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 128 }, (_, i) => {
      const a = i / 128 * Math.PI * 2;
      const r = 1 + 0.055 * Math.sin(a * 5 + 0.7) + 0.035 * Math.sin(a * 9 - 0.8) + 0.02 * Math.cos(a * 13);
      return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.008);
    }),
  ), rimMaterial);
  rim.name = 'Pool_TeachingOutline';
  rim.rotation.x = -Math.PI / 2;
  rim.renderOrder = 3;
  poolGroup.add(rim);
  group.add(poolGroup);

  const flame = createFlameVolume();
  group.add(flame.mesh);

  const ignitionMaterial = new THREE.MeshBasicMaterial({ color: 0x9fefff, transparent: true, opacity: 0 });
  const ignition = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), ignitionMaterial);
  ignition.name = 'IgnitionPoint';
  ignition.position.copy(POOL.center).add(new THREE.Vector3(-0.62, 0.12, -0.15));
  group.add(ignition);

  const fireLight = new THREE.PointLight(0x78bfff, 0, 5.5, 2);
  fireLight.name = 'FireLight_SubtleReflection';
  fireLight.position.copy(POOL.center).add(new THREE.Vector3(0, 0.55, 0));
  group.add(fireLight);

  const random = mulberry32(99117);
  const dropCount = 38;
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 6, 5), new THREE.MeshStandardMaterial({ color: 0x9ed6db, transparent: true, opacity: 0.72, roughness: 0.16 }), dropCount);
  drops.name = 'Release_Droplets';
  drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  drops.frustumCulled = false;
  const dropData = Array.from({ length: dropCount }, () => ({ phase: random(), side: random() - 0.5, size: 0.55 + random() * 0.85 }));
  group.add(drops);

  const splashCount = 24;
  const splashes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 6, 5), drops.material, splashCount);
  splashes.name = 'Release_LandingSplashes';
  splashes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  splashes.frustumCulled = false;
  const splashData = Array.from({ length: splashCount }, () => ({ phase: random(), angle: random() * Math.PI * 2, reach: 0.10 + random() * 0.20 }));
  group.add(splashes);

  let assisted = true;
  function sample(p) {
    const reveal = smooth(0.12, 0.205, p);
    const flow = smooth(0.12, 0.16, p) * (1 - smooth(0.885, 0.985, p));
    const poolGrowth = smooth(0.245, 0.50, p);
    const residual = 1 - smooth(0.91, 1.0, p) * 0.58;
    const spread = smooth(0.46, 0.605, p);
    const growth = smooth(0.475, 0.72, p) * (1 - smooth(0.87, 1.0, p) * 0.83);
    const life = smooth(0.46, 0.52, p) * (1 - smooth(0.875, 1.0, p) * 0.92);
    const effectTime = p * 18;

    jet.material.uniforms.uTime.value = effectTime;
    jet.material.uniforms.uReveal.value = reveal;
    jet.material.uniforms.uStrength.value = flow;
    jet.material.uniforms.uAssist.value = assisted ? 1 : 0;
    jet.mesh.visible = flow > 0.002;

    const scale = Math.max(0.001, POOL.radius * poolGrowth);
    poolGroup.scale.set(scale, 1, scale);
    poolGroup.visible = poolGrowth > 0.001;
    wetMaterial.opacity = poolGrowth * residual * (assisted ? 0.32 : 0.23);
    wetMaterial.color.setHex(assisted ? 0xa3b8b5 : 0xa9b4b0);
    rimMaterial.opacity = assisted ? poolGrowth * residual * 0.72 : 0;

    flame.material.uniforms.uTime.value = effectTime;
    flame.material.uniforms.uGrowth.value = growth * 0.94;
    flame.material.uniforms.uSpread.value = -0.06 + spread * 1.75;
    flame.material.uniforms.uLife.value = life;
    flame.material.uniforms.uAssist.value = assisted ? 1 : 0;
    flame.mesh.visible = life > 0.003 && growth > 0.004;
    ignition.visible = p >= 0.455 && p <= 0.61;
    ignitionMaterial.opacity = smooth(0.455, 0.48, p) * (1 - smooth(0.56, 0.61, p)) * (assisted ? 0.9 : 0.42);
    ignition.scale.setScalar(0.8 + Math.sin(effectTime * 5) * 0.16);
    fireLight.intensity = life * growth * (assisted ? 0.55 : 0.22);

    drops.visible = flow > 0.02;
    drops.material.opacity = assisted ? 0.82 : 0.46;
    for (let i = 0; i < dropCount; i++) {
      const data = dropData[i];
      const f = (data.phase + p * 8.0) % 1;
      jet.curve.getPoint(f, tempVector);
      tempVector.x += data.side * 0.07 * f;
      tempVector.z += Math.sin(f * Math.PI) * data.side * 0.06;
      tempObject.position.copy(tempVector);
      tempObject.scale.setScalar(data.size * flow * smooth(0.0, 0.12, f));
      tempObject.updateMatrix();
      drops.setMatrixAt(i, tempObject.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;

    splashes.visible = flow > 0.05 && reveal > 0.85;
    for (let i = 0; i < splashCount; i++) {
      const data = splashData[i];
      const f = (data.phase + p * 10.0) % 1;
      const reach = data.reach * f;
      tempObject.position.set(POOL.center.x + Math.cos(data.angle) * reach, POOL.center.y + 0.025 + Math.sin(f * Math.PI) * 0.12, POOL.center.z + Math.sin(data.angle) * reach);
      tempObject.scale.setScalar((1 - f) * flow);
      tempObject.updateMatrix();
      splashes.setMatrixAt(i, tempObject.matrix);
    }
    splashes.instanceMatrix.needsUpdate = true;
  }

  function updateCamera(camera) {
    flame.mesh.updateWorldMatrix(true, false);
    tempCamera.copy(camera.position);
    flame.mesh.worldToLocal(tempCamera);
    flame.material.uniforms.uCamLocal.value.copy(tempCamera);
  }

  return {
    group,
    sample,
    updateCamera,
    setAssisted(value) { assisted = value; },
    setQuality(tier) {
      flame.material.uniforms.uSteps.value = tier === 'high' ? 56 : tier === 'balanced' ? 40 : 26;
    },
    dispose() {
      group.traverse((object) => {
        object.geometry?.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    },
  };
}
