import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
import {jetCues,cloudCues,cabinetCues} from '../js/scenario/kimi-four/visual-cues.mjs';
import {buildSceneSpec,sampleStoryboard} from '../js/scenario/scene-spec.mjs';import {createPreset} from '../js/scenario/presets.mjs';import {definitionFor,phaseTarget,usesFour} from '../js/scenario/kimi-four/contract.mjs';import {worldToThree} from '../js/scenario/coordinates.mjs';import {inputHash} from '../js/scenario/schema.mjs';
const require=createRequire(new URL('../build/scenario/package.json',import.meta.url)),{build}=require('esbuild');
const compiled=await build({entryPoints:[fileURLToPath(new URL('../js/scenario/kimi-four/assembly.mjs',import.meta.url))],nodePaths:[fileURLToPath(new URL('../build/scenario/node_modules',import.meta.url))],bundle:true,format:'esm',platform:'node',write:false});
const {createFourAssembly}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].text).toString('base64'));
const c=Object.fromEntries(Object.entries({chemicals:'chemicals',equipment:'equipment',presets:'presets',visualProfiles:'visual-profiles',scenarios:'scenarios',capabilities:'capabilities',registry:'model-registry',sources:'source-manifest'}).map(([k,f])=>[k,JSON.parse(fs.readFileSync(new URL('../data/scenario/'+f+'.json',import.meta.url)))]));
const ids=['propane-gas-pipeline-jet-fire','propane-gas-pipeline-flash-fire','propane-gas-pipeline-vce','propane-cabinet-confined-deflagration'];
const expected=[[0,.12,.28,.42,.62,.86],[0,.12,.28,.43,.64,.8],[0,.12,.28,.43,.62,.8],[0,.16,.28,.44,.58,.78]];
test('four original unequal phase intervals drive stage selection independently of equal-sixths fallback',()=>{ids.forEach((id,n)=>{const s=buildSceneSpec(createPreset(c,id),c);assert.equal(s.visualAdapter,'kimi-four');for(let i=0;i<6;i++){assert.equal(sampleStoryboard(s,expected[n][i]).stage,i);const at=phaseTarget(s,i);assert.ok(at>=expected[n][i]&&at<(expected[n][i+1]||1));assert.equal(sampleStoryboard(s,at).stage,i);}assert.equal(sampleStoryboard(s,1).stage,5);});});
test('fixed visual gate rejects arbitrary equipment dimensions, mixtures and unsupported material without changing inputs',()=>{for(const id of ids){const p=createPreset(c,id),before=JSON.stringify(p),s=buildSceneSpec(p,c);assert.equal(s.support.canCalculate,false);assert.equal(JSON.stringify(p),before);s.equipment.geometry.heightM+=1;assert.equal(usesFour(s),false);s.equipment.geometry.heightM-=1;s.material.state='liquid';assert.equal(usesFour(s),false);}});
test('all original anchors undergo exactly one Y-up/ENU transform and supplier volume shaders terminate at opaque depth',()=>{for(const id of ids){const s=buildSceneSpec(createPreset(c,id),c),a=createFourAssembly(s);try{a.group.updateMatrixWorld(true);for(const [name,point]of Object.entries(definitionFor(s.sceneId).anchors)){const node=a.equipment.getObjectByName(name);assert.ok(node,name);assert.deepEqual(node.getWorldPosition(node.position.clone()).toArray(),point);}a.effects.group.traverse(o=>{if(o.material?.uniforms?.uOpaqueDepth){assert.match(o.material.fragmentShader,/farT=min\(hit.y,opaqueLimit\(\)\)/);assert.equal(o.material.depthWrite,false);}});assert.deepEqual(worldToThree(s.equipment.anchors.leak),definitionFor(s.sceneId).anchors.Anchor_Leak);}finally{a.dispose();}}});
test('20 owned assemblies seek deterministically, layers do not change time, disposal is balanced and idempotent',()=>{for(let i=0;i<20;i++){const s=buildSceneSpec(createPreset(c,ids[i%4]),c),counts={g:0,m:0,t:0};const hooks={createdGeometry(){counts.g++},disposedGeometry(){counts.g--},createdMaterial(){counts.m++},disposedMaterial(){counts.m--},createdTexture(){counts.t++},disposedTexture(){counts.t--}};const a=createFourAssembly(s,hooks),snapshot=()=>{const rows=[];a.group.traverse(o=>rows.push([o.name,o.visible,o.rotation.toArray(),Object.values(o.material?.uniforms||{}).map(u=>typeof u.value==='number'?u.value:null)]));return rows;};try{a.update(s,sampleStoryboard(s,.66));const before=snapshot();a.update(s,sampleStoryboard(s,.94));a.update(s,sampleStoryboard(s,.66));assert.deepEqual(snapshot(),before);a.update(s,sampleStoryboard(s,.66),{cutaway:true,pressure:true});assert.equal(a.group.userData.progress,.66);}finally{a.dispose();a.dispose();assert.deepEqual(counts,{g:0,m:0,t:0});}}});
test('four visual adaptation keeps all input hashes, A/B, model and review state unchanged',async()=>{for(const id of ids){const p=createPreset(c,id),hash=await inputHash(p),before=JSON.stringify(p);const s=buildSceneSpec(p,c);sampleStoryboard(s,.66);assert.equal(await inputHash(p),hash);assert.equal(JSON.stringify(p),before);assert.equal(s.support.canCalculate,false);}assert.equal(c.capabilities.screeningEnabled,false);assert.deepEqual(c.capabilities.approvedChemicalIds,[]);});

function withAssembly(index, check) {
  const spec = buildSceneSpec(createPreset(c, ids[index]), c);
  const assembly = createFourAssembly(spec);
  const get = name => {
    const node = assembly.group.getObjectByName(name);
    assert.ok(node, `Missing ${name} in ${spec.sceneId}`);
    return node;
  };
  const seek = (p, options = {}, mode = 'assisted') => {
    spec.visual.mode = mode;
    const frame = sampleStoryboard(spec, p, 17);
    assembly.update(spec, frame, options);
    assembly.group.updateMatrixWorld(true);
    assert.equal(assembly.group.userData.progress, p);
    return frame;
  };
  try { check({spec, assembly, get, seek}); }
  finally { assembly.dispose(); }
}

function samePosition(actual, expected) {
  assert.equal(actual.length, expected.length);
  actual.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 1e-8, `${actual} != ${expected}`));
}
const world = mesh => mesh.getWorldPosition(mesh.position.clone()).toArray();
const shaderWorld = (mesh, key) => mesh.localToWorld(mesh.material.uniforms[key].value.clone()).toArray();

test('J01 nozzle lip, shader, direction and label share the same physical anchor, including low quality', () => {
  withAssembly(0, ({spec, assembly, get, seek}) => {
    const jet = get('J01_DirectionalJetFireVolume'), u = jet.material.uniforms;
    seek(.21, {}, 'natural');
    assert.ok(u.uRelease.value > 0);
    assert.equal(jet.visible, false, 'natural mode hides the colourless release');
    seek(.21, {cloud: false});
    assert.equal(jet.visible, false);
    seek(.21);
    assert.equal(jet.visible, true);
    seek(.30);
    assert.ok(u.uRootArrival.value > 0 && u.uRootArrival.value < 1);
    seek(.668, {quality: 'low', cloud: false}, 'natural');
    assert.ok(jet.visible && u.uLife.value > 0 && u.uGrowth.value > 0);
    assert.equal(u.uRootArrival.value, 1);
    assert.equal(u.uGrowth.value, jetCues(.668).length);
    const nozzle = world(get('Anchor_Nozzle'));
    samePosition(world(get('J01_NozzleLip')), nozzle);
    samePosition(shaderWorld(jet, 'uOrigin'), nozzle);
    samePosition(worldToThree(assembly.labels.find(label => label.key === 'leak').point), nozzle);
    samePosition(shaderWorld(jet, 'uIgnition'), world(get('Anchor_Ignition')));
    samePosition(u.uAxis.value.toArray(), worldToThree(spec.process.nozzle.direction));
    assert.ok(Math.abs(u.uAxis.value.length() - 1) < 1e-8);
    const stable = u.uGrowth.value;
    seek(.94);
    assert.ok(u.uGrowth.value > 0 && u.uGrowth.value < stable && u.uLife.value < 1);
    seek(1);
    assert.equal(jet.visible, false);
    assert.equal(get('FireLight').intensity, 0);
    assert.equal(u.uRelease.value + u.uLife.value + u.uGrowth.value, 0);
  });
});

test('F01 moves a single front from the independent ignition, without pressure, dust or a second pulse', () => {
  withAssembly(1, ({assembly, get, seek}) => {
    const fire = get('F01_FlashFrontVolume'), u = fire.material.uniforms;
    seek(.3, {}, 'natural');
    assert.equal(fire.visible, false);
    seek(.3);
    assert.equal(fire.visible, true);
    samePosition(shaderWorld(fire, 'uOrigin'), world(get('Anchor_Leak')));
    samePosition(shaderWorld(fire, 'uIgnition'), world(get('Anchor_Ignition')));
    assert.notDeepEqual(world(get('Anchor_Leak')), world(get('Anchor_Ignition')));
    let lastFront = 0;
    for (const p of [.42, .472, .55, .635, .71]) {
      const f = seek(p, {pressure: true});
      assert.ok(fire.visible && u.uLife.value > 0);
      assert.ok(u.uFront.value > lastFront);
      lastFront = u.uFront.value;
      const cue = cloudCues(p, false);
      assert.equal(lastFront, cue.front);
      assert.equal(cue.pressure, null);
      assert.equal(f.pressurePulse, 0);
      assert.equal(cue.peak + cue.ember + cue.dust + u.uMain.value + u.uEmber.value, 0);
    }
    assert.equal(assembly.effects.group.getObjectByName('E01_PressureTeachingLayers'), undefined);
    assert.equal(assembly.effects.group.getObjectByName('E01_ShortLivedDust'), undefined);
    seek(.8);
    assert.equal(fire.visible, false);
    assert.equal(get('FireLight').intensity, 0);
    seek(1);
    assert.equal(fire.visible, false);
  });
});

test('E01 peak, dust, residual fire and optional pressure advance independently on one frame', () => {
  withAssembly(2, ({get, seek}) => {
    const fire = get('E01_VCE_MainEventVolume'), u = fire.material.uniforms;
    const pressure = get('E01_PressureTeachingLayers'), dust = get('E01_ShortLivedDust');
    seek(.468);
    assert.ok(u.uLife.value > 0 && u.uMain.value === 0 && !dust.visible);
    seek(.574, {pressure: true});
    assert.equal(u.uMain.value, 1);
    assert.ok(!dust.visible && !pressure.visible);
    const state = () => [u.uFront.value, u.uLife.value, u.uMain.value, u.uEmber.value,
      u.uTime.value, get('FireLight').intensity, dust.material.opacity, ...dust.instanceMatrix.array];
    const beforeFrame = seek(.656);
    const before = state();
    assert.equal(pressure.visible, false);
    assert.ok(dust.visible && u.uEmber.value > 0 && u.uMain.value < .01);
    assert.equal(u.uEmber.value, cloudCues(.656, true).ember);
    assert.deepEqual(seek(.656, {pressure: true}), beforeFrame);
    assert.deepEqual(state(), before, 'pressure changes only the teaching overlay');
    assert.ok(pressure.visible && pressure.children.some(ring => ring.material.opacity > 0));
    seek(.656, {pressure: true}, 'natural');
    assert.ok(!pressure.visible && fire.visible && dust.visible);
    const balancedDust = dust.count;
    seek(.656, {quality: 'low'});
    assert.ok(dust.count > 0 && dust.count < balancedDust);
    seek(.87, {pressure: true});
    assert.ok(!pressure.visible && !dust.visible && u.uEmber.value > 0 && fire.visible);
    seek(1, {pressure: true});
    assert.ok(!fire.visible && !dust.visible && !pressure.visible);
    seek(.656);
    assert.deepEqual(state(), before, 'dust matrices and residual fire recover after a backward seek');
  });
});

test('D01 hinged panel and two volumes share one opening; cutaway and backwards seek are reversible', () => {
  withAssembly(3, ({get, seek}) => {
    const inner = get('D01_InternalDeflagrationVolume'), outer = get('D01_VentDirectionalFlameVolume');
    const hinge = get('VentPanelHinge'), panel = get('HingedVentPanel_1m_x_1p2m');
    const inside = inner.material.uniforms, outside = outer.material.uniforms;
    const state = () => [hinge.rotation.y, ...world(panel), inside.uLife.value, inside.uBridge.value,
      inside.uMain.value, outside.uLife.value, outside.uGrowth.value, inner.visible, outer.visible];
    seek(.36);
    const closed = state();
    assert.equal(panel.parent, hinge);
    assert.ok(inner.visible && !outer.visible && Math.abs(hinge.rotation.y) === 0);
    assert.equal(outside.uLife.value + inside.uBridge.value, 0);
    const pivot = world(hinge);
    seek(.5);
    const midAngle = Math.abs(hinge.rotation.y);
    assert.ok(midAngle > 0 && !outer.visible);
    seek(.62);
    const open = state(), cue = cabinetCues(.62);
    assert.ok(Math.abs(hinge.rotation.y) > midAngle && inner.visible && outer.visible);
    assert.equal(outside.uLife.value, cue.vent);
    assert.ok(inside.uBridge.value > 0 && inside.uBridge.value === cue.bridge);
    samePosition(world(hinge), pivot);
    samePosition(shaderWorld(inner, 'uOrigin'), world(get('Anchor_Ignition')));
    samePosition(shaderWorld(inner, 'uOpening'), world(get('Anchor_Vent')));
    samePosition(shaderWorld(outer, 'uOrigin'), world(get('Anchor_Vent')));
    samePosition(outside.uNormal.value.toArray(), get('Anchor_Vent').userData.direction);
    assert.equal(get('RightWall').visible, true);
    seek(.62, {cutaway: true});
    assert.deepEqual(state(), open);
    assert.equal(get('RightWall').visible, false);
    for (const part of ['LeftWall', 'BackWall', 'RoofPanel', 'FrontWallSections', 'VentOpeningCutEdges',
      'OpeningCutEdgeLines', 'CabinetFrame', 'InternalEquipment', 'VentPanelHinge', panel.name]) {
      assert.equal(get(part).visible, true, part);
    }
    assert.ok(panel.material.depthWrite && !panel.material.transparent);
    seek(.36);
    assert.deepEqual(state(), closed);
    assert.equal(get('RightWall').visible, true);
    seek(.62);
    assert.deepEqual(state(), open);
    seek(1);
    assert.ok(!inner.visible && !outer.visible && inside.uBridge.value === 0);
  });
});

test('low quality reduces only samples, retains opaque depth and anchors, and releases owned objects exactly once', () => {
  const {PerspectiveCamera, DepthTexture} = require('three');
  for (const [i, p] of [.668, .472, .656, .620].entries()) {
    withAssembly(i, ({assembly, seek}) => {
      const camera = new PerspectiveCamera(44, 16 / 9, .05, 80);
      camera.position.set(2, 4, 9);
      camera.updateMatrixWorld();
      const depth = new DepthTexture(640, 360);
      const volumes = [], disposable = new Set();
      const countDispose = new Map();
      try {
        assembly.effects.group.traverse(node => {
          if (node.material?.uniforms?.uCamLocal) volumes.push(node);
          if (node.isInstancedMesh) disposable.add(node);
          if (node.geometry) disposable.add(node.geometry);
          if (node.material) disposable.add(node.material);
        });
        assert.equal(volumes.length, i === 3 ? 2 : 1);
        seek(p, {quality: 'balanced'});
        const steps = assembly.renderStats().raySteps;
        const anchors = volumes.map(mesh => shaderWorld(mesh, 'uOrigin'));
        seek(p, {quality: 'low'});
        assert.ok(assembly.renderStats().raySteps > 0 && assembly.renderStats().raySteps < steps);
        assembly.prepareCamera(camera, depth, 640, 360);
        for (const [j, mesh] of volumes.entries()) {
          const u = mesh.material.uniforms;
          assert.ok(mesh.visible && !mesh.material.depthWrite);
          assert.equal(u.uOpaqueDepth.value, depth);
          assert.deepEqual(u.uViewport.value.toArray(), [640, 360]);
          samePosition(u.uDepthCamera.value.toArray(), u.uCamLocal.value.toArray());
          samePosition(shaderWorld(mesh, 'uOrigin'), anchors[j]);
          assert.match(mesh.material.fragmentShader, /farT=min\(hit.y,opaqueLimit\(\)\)/);
        }
        assert.throws(() => assembly.opaqueOnly(() => {
          assert.ok(volumes.every(mesh => !mesh.visible));
          throw new Error('injected depth prepass failure');
        }), /injected depth prepass failure/);
        assert.ok(volumes.every(mesh => mesh.visible), 'visibility restored after prepass failure');
        for (const obj of [...disposable, depth]) {
          countDispose.set(obj, 0);
          obj.addEventListener('dispose', () => countDispose.set(obj, countDispose.get(obj) + 1));
        }
        assembly.dispose();
        assembly.dispose();
        for (const obj of disposable) assert.equal(countDispose.get(obj), 1, obj.name || obj.type);
        assert.equal(countDispose.get(depth), 0, 'renderer owns the shared opaque depth texture');
        assert.equal(assembly.group.children.length, 0);
      } finally { depth.dispose(); }
    });
  }
});
