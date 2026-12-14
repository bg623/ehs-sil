import * as THREE from 'three';

const Y = new THREE.Vector3(0, 1, 0);
function mesh(geometry, material, name, position = [0, 0, 0], shadows = true) {
  const object = new THREE.Mesh(geometry, material);
  object.name = name;
  object.position.set(...position);
  object.castShadow = shadows;
  object.receiveShadow = shadows;
  return object;
}
function box(group, name, size, position, material) {
  const object = mesh(new THREE.BoxGeometry(...size), material, name, position);
  group.add(object);
  return object;
}
function cylinder(group, name, radius, height, position, material, axis = 'y', segments = 24) {
  const object = mesh(new THREE.CylinderGeometry(radius, radius, height, segments), material, name, position);
  if (axis === 'x') object.rotation.z = Math.PI / 2;
  if (axis === 'z') object.rotation.x = Math.PI / 2;
  group.add(object);
  return object;
}
function pipe(group, name, a, b, radius, material, segments = 16) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const direction = end.clone().sub(start);
  const object = mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), segments), material, name);
  object.position.copy(start).add(end).multiplyScalar(0.5);
  object.quaternion.setFromUnitVectors(Y, direction.normalize());
  group.add(object);
  return object;
}
function torus(group, name, radius, tubeRadius, position, material, rotation = [Math.PI / 2, 0, 0]) {
  const object = mesh(new THREE.TorusGeometry(radius, tubeRadius, 8, 36), material, name, position);
  object.rotation.set(...rotation);
  group.add(object);
  return object;
}

function addFlange(group, x, materials, index) {
  cylinder(group, `MainFlange_${index}`, 0.16, 0.065, [x, 1.6, 0], materials.steel, 'x', 32);
  cylinder(group, `FlangeGasket_${index}`, 0.125, 0.018, [x + 0.042, 1.6, 0], materials.rubber, 'x', 32);
  const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.10, 6), materials.darkSteel, 8);
  bolts.name = `FlangeBolts_${index}`;
  bolts.castShadow = true;
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    matrix.compose(new THREE.Vector3(x, 1.6 + Math.cos(a) * 0.125, Math.sin(a) * 0.125), quaternion, new THREE.Vector3(1, 1, 1));
    bolts.setMatrixAt(i, matrix);
  }
  group.add(bolts);
}

function addMainPipe(equipment, materials, outlet) {
  const piping = new THREE.Group();
  piping.name = 'Piping';
  // J01 previously had a solid through-pipe and second flange *over* the
  // release axis. Keep the real end at the authored anchor; the parallel run
  // sits behind it. Other scenarios retain their original continuous pipe.
  const end=outlet ? outlet[0] : 5.9;
  cylinder(piping, 'MainGasPipe_D0p15_H1p6', 0.075, end+5.9, [(end-5.9)/2, 1.6, 0], materials.pipe, 'x', 32);
  const downstream=new THREE.Group();
  if(outlet){
    torus(piping,'J01_NozzleLip',.075,.012,outlet,materials.steel,[0,Math.PI/2,0]);
    downstream.position.z=-.62;
    cylinder(downstream,'AdjacentLowerRun',.075,12.4,[0,1.6,0],materials.pipe,'x',24);
  }
  piping.add(downstream);
  cylinder(piping, 'AdjacentPipe_North', 0.055, 12.4, [0, 2.62, -1.35], materials.pipe, 'x', 20);
  cylinder(piping, 'AdjacentPipe_South', 0.065, 12.4, [0, 2.62, 1.35], materials.pipe, 'x', 20);
  cylinder(piping, 'UpperPipe', 0.045, 12.4, [0, 3.12, 0.85], materials.darkSteel, 'x', 16);
  addFlange(piping, -1.48, materials, 1);
  addFlange(downstream, -1.12, materials, 2);
  addFlange(downstream, 3.5, materials, 3);
  for (const [i, x] of [-5, 0.8, 5].entries()) {
    const support = new THREE.Group();
    support.name = `MainPipeSupport_${i + 1}`;
    box(support, 'SupportPost', [0.12, 1.35, 0.12], [x, 0.675, -0.92], materials.darkSteel);
    box(support, 'CantileverShoe', [0.16, 0.10, 1.02], [x, 1.39, -0.45], materials.darkSteel);
    box(support, 'BasePlate', [0.34, 0.06, 0.34], [x, 0.03, -0.92], materials.steel);
    torus(support, 'PipeClamp', 0.09, 0.014, [x, 1.6, x>end?downstream.position.z:0], materials.steel, [0, Math.PI / 2, 0]);
    piping.add(support);
  }
  equipment.add(piping);

  const valve = new THREE.Group();
  valve.name = 'Valve';
  cylinder(valve, 'RootIsolationValveBody', 0.125, 0.52, [-4.35, 1.6, 0], materials.darkSteel, 'x', 24);
  pipe(valve, 'ValveStem', [-4.35, 1.69, 0], [-4.35, 2.05, 0], 0.026, materials.steel, 12);
  torus(valve, 'RootIsolationHandwheel', 0.22, 0.026, [-4.35, 2.08, 0], materials.red);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    pipe(valve, `ValveSpoke_${i}`, [-4.35, 2.08, 0], [-4.35 + Math.cos(a) * 0.20, 2.08, Math.sin(a) * 0.20], 0.012, materials.red, 8);
  }
  equipment.add(valve);
}

function addRack(equipment, materials, congested) {
  const rack = new THREE.Group();
  rack.name = 'CongestedPipeRack';
  const xs = congested ? [-5.6, -2.4, 1.4, 5.6] : [-5.6, 1.4, 5.6];
  for (const x of xs) {
    for (const z of [-2.35, 2.35]) {
      box(rack, `RackColumn_${x}_${z}`, [0.16, 3.35, 0.16], [x, 1.675, z], materials.darkSteel);
      box(rack, `RackBase_${x}_${z}`, [0.38, 0.07, 0.38], [x, 0.035, z], materials.steel);
    }
    box(rack, `RackCrossBeam_${x}`, [0.16, 0.18, 4.9], [x, 3.28, 0], materials.darkSteel);
  }
  for (const z of [-2.35, 2.35]) {
    box(rack, `LongitudinalBeam_${z}`, [11.5, 0.20, 0.16], [0, 3.28, z], materials.darkSteel);
    if (congested) box(rack, `MidLevelBeam_${z}`, [11.5, 0.14, 0.12], [0, 2.10, z], materials.steel);
  }
  equipment.add(rack);

  if (congested) {
    const vessel = new THREE.Group();
    vessel.name = 'AdjacentEquipment';
    cylinder(vessel, 'SmallVerticalVessel', 0.62, 2.0, [3.8, 1.12, -3.55], materials.tank, 'y', 40);
    cylinder(vessel, 'VesselBase', 0.72, 0.18, [3.8, 0.09, -3.55], materials.concreteDark, 'y', 40);
    torus(vessel, 'VesselRing', 0.63, 0.025, [3.8, 1.6, -3.55], materials.steel);
    equipment.add(vessel);
  }
}

export function createRackEquipment(materials, { congested = false, jet=false, definition }) {
  const equipment = new THREE.Group();
  equipment.name = 'Equipment';
  equipment.userData = { units: 'metres', upAxis: '+Y', site: '16m × 12m fixed educational geometry' };
  const site = new THREE.Group();
  site.name = 'SitePad';
  box(site, 'ConcretePad_16m_x_12m', [16, 0.14, 12], [0, -0.07, 0], materials.concrete);
  const jointMaterial = new THREE.MeshStandardMaterial({ color: 0x69716e, roughness: 1 });
  for (let x = -6; x <= 6; x += 2) box(site, `PadJointX_${x}`, [0.012, 0.006, 11.9], [x, 0.003, 0], jointMaterial);
  for (let z = -4; z <= 4; z += 2) box(site, `PadJointZ_${z}`, [15.9, 0.006, 0.012], [0, 0.003, z], jointMaterial);
  equipment.add(site);
  addMainPipe(equipment, materials, jet?definition.anchors.Anchor_Nozzle:null);
  addRack(equipment, materials, congested);

  const anchors = definition.anchors;
  for (const [name, position] of Object.entries(anchors)) {
    const anchor = new THREE.Object3D();
    anchor.name = name;
    anchor.position.set(...position);
    if (name === 'Anchor_Nozzle') anchor.userData.direction = definition.nozzleDirection;
    equipment.add(anchor);
  }
  equipment.userData.anchors = anchors;
  equipment.userData.nozzleDirection = definition.nozzleDirection;
  return equipment;
}
