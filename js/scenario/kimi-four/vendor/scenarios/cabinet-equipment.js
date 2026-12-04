import * as THREE from 'three';
import { makeTextTexture } from '../materials.js';

function mesh(geometry, material, name, position = [0, 0, 0]) {
  const object = new THREE.Mesh(geometry, material);
  object.name = name;
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  return object;
}
function box(group, name, size, position, material) {
  const object = mesh(new THREE.BoxGeometry(...size), material, name, position);
  group.add(object);
  return object;
}
function cylinder(group, name, radius, length, position, material, axis = 'y') {
  const object = mesh(new THREE.CylinderGeometry(radius, radius, length, 24), material, name, position);
  if (axis === 'x') object.rotation.z = Math.PI / 2;
  if (axis === 'z') object.rotation.x = Math.PI / 2;
  group.add(object);
  return object;
}
function pipe(group, name, a, b, radius, material) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const direction = end.clone().sub(start);
  const object = mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 16), material, name);
  object.position.copy(start).add(end).multiplyScalar(0.5);
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  group.add(object);
  return object;
}

export function createCabinetEquipment(materials) {
  const equipment = new THREE.Group();
  equipment.name = 'Equipment';
  equipment.userData = { units: 'metres', upAxis: '+Y', cabinet: '2.4m × 2.0m × 3.0m', ventDirection: [0, 0, 1] };

  const pad = new THREE.Group();
  pad.name = 'SitePad';
  box(pad, 'CabinetConcretePlinth', [4.8, 0.16, 4.6], [0, -0.08, 0.45], materials.concrete);
  box(pad, 'EquipmentBase', [2.65, 0.16, 2.25], [0, 0.08, 0], materials.concreteDark);
  equipment.add(pad);

  const frame = new THREE.Group();
  frame.name = 'CabinetFrame';
  for (const x of [-1.16, 1.16]) {
    for (const z of [-0.96, 0.96]) box(frame, `FramePost_${x}_${z}`, [0.10, 3.0, 0.10], [x, 1.58, z], materials.darkSteel);
  }
  for (const y of [0.18, 3.04]) {
    for (const z of [-0.96, 0.96]) box(frame, `FrameRailX_${y}_${z}`, [2.4, 0.10, 0.10], [0, y, z], materials.darkSteel);
    for (const x of [-1.16, 1.16]) box(frame, `FrameRailZ_${y}_${x}`, [0.10, 0.10, 2.0], [x, y, 0], materials.darkSteel);
  }
  equipment.add(frame);

  const fixedWalls = new THREE.Group();
  fixedWalls.name = 'FixedWallPanels';
  box(fixedWalls, 'BackWall', [2.26, 2.78, 0.045], [0, 1.60, -0.98], materials.tank);
  box(fixedWalls, 'LeftWall', [0.045, 2.78, 1.88], [-1.18, 1.60, 0], materials.tank);
  box(fixedWalls, 'RightWall', [0.045, 2.78, 1.88], [1.18, 1.60, 0], materials.tank);
  box(fixedWalls, 'RoofPanel', [2.30, 0.055, 1.94], [0, 3.02, 0], materials.tankRoof);
  box(fixedWalls, 'FloorPanel', [2.30, 0.055, 1.94], [0, 0.20, 0], materials.steel);
  equipment.add(fixedWalls);

  const frontWall = new THREE.Group();
  frontWall.name = 'FrontWallSections';
  box(frontWall, 'FrontLowerPanel', [2.26, 1.00, 0.05], [0, 0.72, 0.99], materials.tank);
  box(frontWall, 'FrontUpperPanel', [2.26, 0.57, 0.05], [0, 2.735, 0.99], materials.tank);
  box(frontWall, 'FrontLeftReveal', [0.61, 1.20, 0.05], [-0.835, 1.80, 0.99], materials.tank);
  box(frontWall, 'FrontRightReveal', [0.61, 1.20, 0.05], [0.835, 1.80, 0.99], materials.tank);
  const cutEdges = new THREE.Group();
  cutEdges.name = 'VentOpeningCutEdges';
  const openingOutline = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.04, 1.20, 0.075)),
    new THREE.LineBasicMaterial({ color: 0xe0b63e, transparent: true, opacity: 0.92, depthWrite: false }),
  );
  openingOutline.name = 'OpeningCutEdgeLines';
  openingOutline.position.set(0, 1.80, 1.015);
  cutEdges.add(openingOutline);
  frontWall.add(cutEdges);
  equipment.add(frontWall);

  const panelPivot = new THREE.Group();
  panelPivot.name = 'VentPanelHinge';
  panelPivot.position.set(-0.50, 1.20, 1.035);
  const panelMaterial = materials.tankRoof.clone();
  panelMaterial.name = 'VentPanelCutawayMaterial';
  const panel = box(panelPivot, 'HingedVentPanel_1m_x_1p2m', [1.0, 1.20, 0.045], [0.50, 0.60, 0], panelMaterial);
  box(panelPivot, 'VentPanelStiffener', [0.055, 1.08, 0.055], [0.50, 0.60, 0.04], materials.darkSteel);
  const handle = box(panelPivot, 'VentPanelHandle', [0.045, 0.26, 0.07], [0.88, 0.62, 0.065], materials.darkSteel);
  handle.castShadow = true;
  const stiffener = panelPivot.getObjectByName('VentPanelStiffener');
  const hingePin = cylinder(panelPivot, 'VentHingePin', 0.025, 1.20, [0, 0.60, 0], materials.steel);
  const panelOutline = new THREE.LineSegments(
    new THREE.EdgesGeometry(panel.geometry),
    new THREE.LineBasicMaterial({ color: 0x75d4df, transparent: true, opacity: 0.72 }),
  );
  panelOutline.name = 'CutawayVentPanelLocationHint';
  panelOutline.position.copy(panel.position);
  panelOutline.visible = false;
  panelPivot.add(panelOutline);
  equipment.add(panelPivot);

  const internals = new THREE.Group();
  internals.name = 'InternalEquipment';
  cylinder(internals, 'InternalVerticalPipe', 0.065, 2.15, [-0.58, 1.27, -0.30], materials.pipe);
  cylinder(internals, 'InternalHorizontalPipe', 0.065, 1.65, [-0.02, 0.84, -0.30], materials.pipe, 'x');
  cylinder(internals, 'InternalValveBody', 0.115, 0.32, [-0.55, 0.84, -0.30], materials.darkSteel, 'x');
  const wheel = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 32), materials.red, 'InternalValveHandwheel', [-0.55, 1.12, -0.30]);
  wheel.rotation.x = Math.PI / 2;
  internals.add(wheel);
  pipe(internals, 'ValveStem', [-0.55, 0.92, -0.30], [-0.55, 1.10, -0.30], 0.022, materials.steel);
  box(internals, 'LocalEquipmentVessel', [0.55, 0.78, 0.58], [0.56, 0.64, -0.38], materials.steel);
  box(internals, 'InstrumentBracket', [1.70, 0.07, 0.10], [0, 1.48, -0.77], materials.darkSteel);
  box(internals, 'InstrumentBox', [0.48, 0.55, 0.22], [0.40, 1.78, -0.69], materials.darkSteel);
  for (const x of [-0.80, 0.78]) box(internals, `PipeSupport_${x}`, [0.08, 0.70, 0.08], [x, 0.50, -0.30], materials.darkSteel);
  equipment.add(internals);

  const signTexture = makeTextTexture([
    { text: 'D01  设备柜', size: 76, y: 150 },
    { text: '教学模型 · 非泄爆设计', size: 42, y: 315 },
  ], { width: 640, height: 440, accent: '#b28726' });
  const signMaterial = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.62, metalness: 0.1 });
  const sign = mesh(new THREE.PlaneGeometry(0.64, 0.44), signMaterial, 'CabinetIdentification', [0.69, 2.73, 1.022]);
  frontWall.add(sign);

  const anchors = {
    Anchor_Leak: [-0.55, 0.84, -0.12],
    Anchor_Ignition: [0.34, 1.30, 0.20],
    Anchor_Vent: [0, 1.80, 1.04],
  };
  for (const [name, position] of Object.entries(anchors)) {
    const anchor = new THREE.Object3D();
    anchor.name = name;
    anchor.position.set(...position);
    if (name === 'Anchor_Vent') anchor.userData.direction = [0, 0, 1];
    equipment.add(anchor);
  }
  equipment.userData.anchors = anchors;
  const wallHint = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.26, 2.78, 0.025)),
    new THREE.LineBasicMaterial({ color: 0x63c4d0, transparent: true, opacity: 0.48 }),
  );
  wallHint.name = 'CutawayOriginalWallLocationHint';
  wallHint.position.set(0, 1.60, 0.99);
  wallHint.visible = false;
  equipment.add(wallHint);
  equipment.userData.setCutaway = (cutaway) => {
    frontWall.children.forEach((child) => {
      if (child === cutEdges || child.name === 'HingedVentPanel') return;
      child.visible = !cutaway;
    });
    sign.visible = !cutaway;
    wallHint.visible = cutaway;
    panel.visible = !cutaway;
    stiffener.visible = !cutaway;
    handle.visible = !cutaway;
    hingePin.visible = !cutaway;
    panelOutline.visible = cutaway;
  };
  equipment.userData.setPanelProgress = (angle) => { panelPivot.rotation.y = -angle; };
  equipment.userData.panel = panel;
  return equipment;
}
