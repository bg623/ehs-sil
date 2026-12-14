// Adapted from user-supplied Kimi M01 effects (2026-11-24). Original source is preserved in the attachment.
// Flame/ignition mesh and supplier disposal removed: opaque-depth volume and resource ownership belong to the host.
import * as THREE from 'three';
import { mulberry32, smooth } from './config.mjs';

const tempObject = new THREE.Object3D();
const tempVector = new THREE.Vector3();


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

function createLiquidJet(start, end, radius) {
  // In this adapter groundImpact === poolCenter. End the tube at the same
  // location as the wet field, not a few centimetres above it.
  const curve = new THREE.CatmullRomCurve3([
    start,
    start.clone().lerp(end,.25).setY(start.y*.94+end.y*.06),
    start.clone().lerp(end,.52).setY(start.y*.68+end.y*.32),
    start.clone().lerp(end,.82).setY(start.y*.20+end.y*.80),
    end,
  ]);
  const material = new THREE.ShaderMaterial({
    name: 'MethanolLiquidShader',
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 }, uReveal: { value: 0 }, uStrength: { value: 0 }, uAssist: { value: 1 },
      uColumnRadius: { value: radius }, uTail: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vToEye;
      uniform float uTime, uColumnRadius;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        float along = uv.x;
        float fall = smoothstep(.05,.92,along);
        float pulse = sin(31.0*along-9.0*uTime) + .5*sin(56.0*along-14.0*uTime);
        float width = 1.0 - .34*fall + .075*pulse*fall + .26*smoothstep(.95,1.0,along);
        vec4 eye = modelViewMatrix * vec4(position + normal*(width-1.0)*uColumnRadius,1.0);
        vToEye = -eye.xyz;
        gl_Position = projectionMatrix * eye;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uReveal;
      uniform float uStrength;
      uniform float uAssist;
      uniform float uTail;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vToEye;
      void main() {
        if (vUv.x > uReveal || vUv.x < uTail || uStrength < 0.002) discard;
        float phase = vUv.x * 46.0 - uTime * 12.0;
        float streak = sin(vUv.y*18.84956 + .45*sin(phase))*.5+.5;
        vec3 N=normalize(vNormal), V=normalize(vToEye);
        float edge = pow(max(0.0,1.0-abs(dot(N,V))),2.0);
        float glint = pow(streak,8.0)*(.7+.3*cos(phase));
        vec3 color = mix(vec3(.24,.31,.33),vec3(.075,.39,.48),uAssist);
        color += vec3(.73,.85,.94)*(glint + edge*.65);
        float alpha = uStrength*mix(.48,.72,uAssist)*(.77+.2*edge+.2*glint);
        gl_FragColor = vec4(color, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 56, radius, 12, false), material);
  mesh.name = 'Release_LiquidJet';
  mesh.renderOrder = 4;
  return { mesh, curve, material };
}

// Keep the PBR environment, shadow and depth path from the host. Interpolation
// from the centre (0) to each rim vertex (1) tracks the true irregular fan,
// including its concave edges, without adding a second transparent decal.
function installWetFinish(material) {
  const uniforms = { uWetTime:{value:0}, uActualRadius:{value:0}, uImpact:{value:0} };
  material.customProgramCacheKey = () => 'ehs-m01-wet-film-v1';
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader = `varying vec2 vWetXY;
      varying float vWetFront;
      ` + shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vWetXY = position.xy;
      vWetFront = step(.5,length(position.xy));
    `);
    shader.fragmentShader = `varying vec2 vWetXY;
      varying float vWetFront;
      uniform float uWetTime, uActualRadius, uImpact;
      ` + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        vec2 wetXY = vWetXY*uActualRadius;
        float radiusXY = length(wetXY);
        float edgeFilm = smoothstep(.78,1.,vWetFront);
        float wetFilm = 1.-smoothstep(.92,1.,vWetFront);
        float impact = uImpact*(1.-smoothstep(.08,.63,radiusXY));
        float phase = radiusXY*53.-uWetTime*11.;
        float ripples = sin(phase+.45*sin(wetXY.y*17.))*impact;
        float grain = sin(28.*wetXY.x+17.*wetXY.y)*cos(35.*wetXY.y-7.*wetXY.x);
        roughnessFactor = clamp(roughnessFactor+.29*edgeFilm+.042*grain+.05*ripples,.065,.64);
        diffuseColor.rgb *= .80+.08*grain+.10*ripples-.24*edgeFilm;
        diffuseColor.a *= wetFilm;
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 slope = wetXY/max(.015,radiusXY)*ripples*.185;
        slope += .025*vec2(grain,cos(23.*wetXY.x-19.*wetXY.y));
        normal = normalize(normal + mat3(viewMatrix)*vec3(slope.x,0.,-slope.y));
        float grazing = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        diffuseColor.a *= 1.+.45*grazing;
      `)
      .replace('#include <clearcoat_normal_fragment_maps>',`
        #include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normal;
        #endif
      `);
  };
  return uniforms;
}

/** Deterministic supplier liquid art only. The host owns fire, camera, clock and disposal. */
export function createEffects({leak,poolCenter,poolRadius,boreScale=1}) {
  const start=new THREE.Vector3(...leak),center=new THREE.Vector3(...poolCenter);
  const group = new THREE.Group();
  group.name = 'AccidentEffects';

  const jet = createLiquidJet(start,center,Math.min(.049,.052*boreScale,.22*poolRadius));
  group.add(jet.mesh);

  const poolGroup = new THREE.Group();
  poolGroup.name = 'Pool';
  poolGroup.position.copy(center);
  const poolGeometry = createPoolGeometry();
  const wetMaterial = new THREE.MeshPhysicalMaterial({
    name: 'MethanolWetSurface', color: 0x637576, transparent: true, opacity: 0,
    roughness: 0.16, metalness: 0, clearcoat: .78, clearcoatRoughness: 0.12,
    depthWrite: false, side: THREE.DoubleSide,
  });
  const wetUniforms = installWetFinish(wetMaterial);
  const pool = new THREE.Mesh(poolGeometry, wetMaterial);
  pool.name = 'Pool_WetSurface_R1p2m';
  pool.rotation.x = -Math.PI / 2;
  pool.receiveShadow = true;
  pool.renderOrder = 2;
  poolGroup.add(pool);
  const rimMaterial = new THREE.LineBasicMaterial({ color: 0x80d5de, transparent: true, opacity: 0, depthTest: true, depthWrite: false });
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

  const random = mulberry32(99117);
  const dropCount = 38;
  // Subpixel glints: avoid unstable specular highlights where the falling
  // drops overlap the transparent jet. Their tint/opacity follows display mode.
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 6, 5), new THREE.MeshBasicMaterial({ color: 0xc6d9da, transparent: true, opacity: 0.72, depthWrite: false }), dropCount);
  drops.renderOrder = 5;
  drops.name = 'Release_Droplets';
  drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  drops.frustumCulled = false;
  const dropData = Array.from({ length: dropCount }, () => ({ phase: random(), side: random() - 0.5, size: 0.55 + random() * 0.85 }));
  group.add(drops);

  const splashCount = 24;
  const splashes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 6, 5), drops.material, splashCount);
  splashes.name = 'Release_LandingSplashes';
  splashes.renderOrder = 6;
  splashes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  splashes.frustumCulled = false;
  const splashData = Array.from({ length: splashCount }, () => ({
    phase: random(), angle: random() * Math.PI * 2,
    reach: Math.min(.32, .67*poolRadius)*(.32+.68*random()),
    lift: Math.min(.16,(start.y-center.y)*.34)*(.4+.6*random()),
    rate: 18+random()*15,
  }));
  group.add(splashes);

  let assisted = true;
  function sample(p) {
    const reveal = smooth(0.12, 0.205, p);
    const flow = smooth(0.12, 0.16, p) * (1 - smooth(0.885, 0.985, p));
    const tail = smooth(.915,.985,p);
    const landed = smooth(.205,.218,p);
    const impact = landed * flow;
    const poolGrowth = .105*landed + .895*Math.sqrt(smooth(.205,.46,p));
    const residual = 1 - smooth(.91,1,p)*.36;
    const effectTime = p * 18;

    jet.material.uniforms.uTime.value = effectTime;
    jet.material.uniforms.uReveal.value = reveal;
    jet.material.uniforms.uTail.value = tail;
    jet.material.uniforms.uStrength.value = flow;
    jet.material.uniforms.uAssist.value = assisted ? 1 : 0;
    jet.mesh.visible = flow > 0.002;

    const scale = Math.max(0.001, poolRadius * poolGrowth);
    poolGroup.scale.set(scale, 1, scale);
    poolGroup.visible = poolGrowth > 0.001;
    wetUniforms.uWetTime.value = effectTime;
    wetUniforms.uActualRadius.value = scale;
    wetUniforms.uImpact.value = impact;
    wetMaterial.opacity = landed * residual * (assisted ? .57 : .46);
    wetMaterial.color.setHex(assisted ? 0x5d797b : 0x727a78);
    rim.visible = assisted && poolGroup.visible;
    rimMaterial.opacity = assisted ? landed * residual * .72 : 0;

    drops.visible = flow > 0.02;
    drops.material.opacity = assisted ? 0.82 : 0.46;
    for (let i = 0; i < dropCount; i++) {
      const data = dropData[i];
      const f = (data.phase + p * 13.0) % 1;
      // TubeGeometry's longitudinal UVs use arc length, not spline parameter.
      jet.curve.getPointAt(f, tempVector);
      const drift = Math.min(.12,.26*poolRadius)*data.side;
      tempVector.x += drift*f;
      tempVector.z += Math.sin(f * Math.PI) * drift;
      tempObject.position.copy(tempVector);
      const size = (f<=reveal && f>=tail ? 1 : 0) * data.size * flow * smooth(.1,.6,f)*Math.min(1,boreScale);
      tempObject.scale.set(size*.72,size*1.38,size*.72);
      tempObject.updateMatrix();
      drops.setMatrixAt(i, tempObject.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;

    splashes.visible = impact > .005;
    for (let i = 0; i < splashCount; i++) {
      const data = splashData[i];
      const f = (data.phase + p * data.rate) % 1;
      const reach = data.reach * f * landed;
      tempObject.position.set(center.x + Math.cos(data.angle) * reach, center.y + .005 + 4*f*(1-f)*data.lift*landed, center.z + Math.sin(data.angle) * reach);
      const scale = impact*(1-smooth(.58,1,f))*smooth(0,.1,f);
      tempObject.scale.set(.83*scale,scale*(1+Math.abs(1-2*f)),.83*scale);
      tempObject.updateMatrix();
      splashes.setMatrixAt(i, tempObject.matrix);
    }
    splashes.instanceMatrix.needsUpdate = true;
  }

  return {group,sample,setAssisted(value){assisted=Boolean(value);}};
}

