import * as THREE from 'three';
import { mulberry32 } from './config.js';

export function createSky() {
  const material = new THREE.ShaderMaterial({
    name: 'DaylightSky',
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE.Color(0x789db5) },
      uHorizon: { value: new THREE.Color(0xcbd8dc) },
      uGround: { value: new THREE.Color(0xa5aaa4) },
      uSunDirection: { value: new THREE.Vector3(-0.42, 0.72, 0.55).normalize() },
    },
    vertexShader: `varying vec3 vDirection; void main(){ vDirection = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vDirection;
      uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGround; uniform vec3 uSunDirection;
      void main(){
        float h = normalize(vDirection).y;
        vec3 sky = mix(uHorizon, uZenith, pow(max(h,0.0),0.55));
        sky = mix(sky, uGround, smoothstep(0.0,-0.18,h));
        float s = max(dot(normalize(vDirection),uSunDirection),0.0);
        sky += vec3(1.0,0.91,0.72) * (pow(s,720.0)*1.4 + pow(s,42.0)*0.18 + pow(s,7.0)*0.045);
        gl_FragColor = vec4(sky,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(170, 32, 20), material);
  sky.name = 'SkyDome';
  sky.frustumCulled = false;
  return sky;
}

export function createContext(materials) {
  const context = new THREE.Group();
  context.name = 'SiteContext';

  const ground = new THREE.Mesh(new THREE.CircleGeometry(150, 96), materials.asphalt);
  ground.name = 'SiteGround';
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.155;
  ground.receiveShadow = true;
  context.add(ground);

  const jointMaterial = new THREE.MeshStandardMaterial({ color: 0x686f6c, roughness: 1 });
  for (let i = -2; i <= 2; i++) {
    const jointX = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.005, 9.92), jointMaterial);
    jointX.position.set(i * 2, 0.003, 0);
    jointX.receiveShadow = true;
    context.add(jointX);
  }
  for (let i = -2; i <= 2; i++) {
    const jointZ = new THREE.Mesh(new THREE.BoxGeometry(11.92, 0.005, 0.012), jointMaterial);
    jointZ.position.set(0, 0.003, i * 2);
    jointZ.receiveShadow = true;
    context.add(jointZ);
  }

  const apron = new THREE.Mesh(new THREE.BoxGeometry(18, 0.10, 3.2), materials.concreteDark);
  apron.name = 'ServiceApron';
  apron.position.set(0, -0.08, 7.1);
  apron.receiveShadow = true;
  context.add(apron);

  const stripeMaterial = new THREE.MeshStandardMaterial({ color: 0xd6b84e, roughness: 0.8 });
  for (let i = 0; i < 10; i++) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.012, 0.11), stripeMaterial);
    stripe.position.set(-3.0 + i * 0.67, 0.014, 5.75);
    stripe.rotation.y = -0.5;
    context.add(stripe);
  }

  const rack = new THREE.Group();
  rack.name = 'DistantPipeRack';
  rack.position.set(-1, 0, -11);
  for (const x of [-5, 0, 5]) {
    for (const z of [-0.65, 0.65]) {
      const column = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.1, 0.18), materials.darkSteel);
      column.position.set(x, 1.4, z);
      column.castShadow = true;
      rack.add(column);
    }
  }
  for (const z of [-0.65, 0.65]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.20, 0.18), materials.darkSteel);
    beam.position.set(0, 2.92, z);
    beam.castShadow = true;
    rack.add(beam);
  }
  for (let i = 0; i < 3; i++) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.075 + i * 0.015, 0.075 + i * 0.015, 11.5, 12), materials.pipe);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, 3.12, -0.42 + i * 0.42);
    pipe.castShadow = true;
    rack.add(pipe);
  }
  context.add(rack);

  const random = mulberry32(7719);
  const farMaterial = new THREE.MeshStandardMaterial({ color: 0x8c9b9c, roughness: 0.95 });
  for (let i = 0; i < 9; i++) {
    const angle = Math.PI * 0.82 + i * 0.24;
    const distance = 35 + random() * 28;
    const width = 5 + random() * 8;
    const height = 2 + random() * 4;
    const mass = new THREE.Mesh(new THREE.BoxGeometry(width, height, 5 + random() * 5), farMaterial);
    mass.name = `FarFieldMass_${i}`;
    mass.position.set(Math.cos(angle) * distance, height / 2 - 0.1, Math.sin(angle) * distance);
    mass.rotation.y = random() * 0.5;
    mass.receiveShadow = true;
    context.add(mass);
  }
  return context;
}
