import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { APP_VERSION, SCHEMA_VERSION, DATA_VERSION } from '../js/scenario/version.mjs';
import { makeNoiseVolume, NOISE_SIZE, NOISE_SEED, NOISE_VERSION } from '../js/scenario/rendering/noise-data.mjs';
import { verifyProductionSnapshot, checkRuntimeChanges, verifyRuntimeImports } from './scenario-release-audit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  assert.ok(args[index + 1] && !args[index + 1].startsWith('--'), `Missing value for ${name}`);
  return args[index + 1];
};
const git = (...arguments_) => execFileSync('git', arguments_, { cwd: root, encoding: 'utf8' }).trim();
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const SHA_PATTERN = /^[a-f0-9]{40}$/;

// Verified 2026-12-13: GitHub main and a separate GET of the OSS-backed public
// page, including the always-visible gallery. A Git checkout is not a backup.
const PRODUCTION_COMMIT = '4a9b3785118ec42ea27daf9f1ac9a962483f6ab4';
const PRODUCTION_TREE = '3230426df1b002982181061cdd13e1af6687456f';
const PRODUCTION_HTML = 'ef30515a1dbf246d765454d76e80dd357de4efa351647224819029d00fb53ff3';
const PREVIOUS_VERSION = '0.2.2';
const entry = 'tools/scenario-workbench.html';
const version = arg('--version', APP_VERSION);
assert.equal(version, APP_VERSION, 'Requested release version differs from the application');
assert.equal(git('status', '--porcelain'), '', 'Commit all reviewed changes before packaging a release');
const localCommit = git('rev-parse', 'HEAD');
const sourceTree = git('rev-parse', 'HEAD^{tree}');
const releaseCommit = arg('--source-commit', localCommit);
assert.match(releaseCommit, SHA_PATTERN);
if (releaseCommit !== localCommit) {
  const suppliedTree = arg('--source-tree');
  assert.ok(suppliedTree, 'A remote sourceCommit requires --source-tree from its verified API receipt');
  assert.match(suppliedTree, SHA_PATTERN);
  assert.equal(suppliedTree, sourceTree, 'Remote source tree does not match the reviewed local tree');
} else if (args.includes('--source-tree')) {
  assert.equal(arg('--source-tree'), sourceTree, 'Supplied source tree does not match local HEAD');
}
const baseline = arg('--baseline', PRODUCTION_COMMIT);
assert.match(baseline, SHA_PATTERN);
assert.equal(baseline, PRODUCTION_COMMIT, 'Release requires the audited production commit');
git('merge-base', '--is-ancestor', baseline, localCommit);
const baselineTree = git('rev-parse', `${baseline}^{tree}`);
assert.equal(arg('--upstream-base', PRODUCTION_COMMIT), PRODUCTION_COMMIT,
  'Production source baseline changed; refresh the production audit before packaging');
assert.equal(baselineTree, PRODUCTION_TREE,
  'Packaging baseline is not the verified production main tree');
const rollbackDirectory = arg('--rollback-dir');
assert.ok(rollbackDirectory, 'Pass --rollback-dir with the real public scenario-workbench.html and headers.txt');
const backup = path.resolve(root, rollbackDirectory);
const previousHtml = await fs.readFile(path.join(backup, 'scenario-workbench.html'));
const productionSnapshot = verifyProductionSnapshot(
  previousHtml,
  await fs.readFile(path.join(backup, 'headers.txt'), 'utf8'),
  PREVIOUS_VERSION, PRODUCTION_HTML,
);
assert.equal(sha(execFileSync('git', ['show', `${baseline}:${entry}`], {cwd: root})), productionSnapshot.sha256,
  'Reviewed baseline HTML is no longer the production backup');

const out = path.resolve(root, arg('--out', `release-candidate/scenario-${version}`));
try {
  assert.deepEqual(await fs.readdir(out), [], 'Release output already contains files; choose a fresh --out');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const runtime = `dist/scenario/v${version}`;
const oldResourceDirectories = git('ls-tree', '-d', '--name-only', `${baseline}:dist/scenario`)
  .split('\n').filter(Boolean).map(name => `dist/scenario/${name}/`);
assert.ok(oldResourceDirectories.includes(`dist/scenario/v${PREVIOUS_VERSION}/`));
assert.ok(!oldResourceDirectories.includes(`${runtime}/`), 'Never overwrite an existing immutable runtime');
const publicPath = (file) => !/(?:node_modules|test-results|release-candidate|sandbox|protected)/.test(file) && (
  /^(?:index\.html|sitemap\.xml|robots\.txt)$/.test(file) ||
  /^(?:tools|topics|articles|products|dashboard)\/[^/]+\.html$/.test(file) ||
  /^js\/[^/]+\.js$/.test(file) ||
  (/^css\/[^/]+\.css$/.test(file) && file !== 'css/scenario-workbench.css') ||
  /^data\/[^/]+\.json$/.test(file) || /^assets\//.test(file)
);
const changes = [...new Set(git('diff', '--no-renames', '--name-only', baseline, 'HEAD').split('\n').filter(Boolean))];
checkRuntimeChanges(changes, runtime, oldResourceDirectories);
const changed = changes.filter(publicPath);
assert.deepEqual(changed, [entry], 'Only the workbench HTML may replace an existing public object');
const files = new Set([entry]);
async function collectRuntime(directory) {
  for (const item of await fs.readdir(path.join(root, directory), { withFileTypes: true })) {
    const file = `${directory}/${item.name}`;
    assert.ok(!item.isSymbolicLink(), `Runtime resource must not be a symlink: ${file}`);
    if (item.isDirectory()) await collectRuntime(file);
    else {
      assert.ok(item.isFile(), `Unsupported runtime resource: ${file}`);
      files.add(file);
    }
  }
}
await collectRuntime(runtime);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
};
const mimeFor = (file) => {
  const value = MIME[path.extname(file).toLowerCase()];
  assert.ok(value, `Unreviewed content type for public resource: ${file}`);
  return value;
};
const bytes = new Map();
async function readRegular(file) {
  const absolute = path.join(root, file);
  assert.ok((await fs.lstat(absolute)).isFile(), `Public dependency must be a regular file: ${file}`);
  const content = await fs.readFile(absolute);
  const blobSha = createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex');
  assert.equal(blobSha, git('rev-parse', `${localCommit}:${file}`),
    `Source bytes no longer match the frozen release commit: ${file}`);
  return content;
}
for (const file of files) {
  assert.ok(!/(?:docs\/|tests\/|js\/scenario\/|data\/scenario\/)/.test(file.replace(runtime, '')));
  const content = await readRegular(file);
  assert.ok(content.length, `Empty public object: ${file}`);
  assert.ok(!/localhost:|127\.0\.0\.1:|\/Users\/gobyjohn|实施时确定的版本/.test(content.toString()),
    `Development path or placeholder in public object: ${file}`);
  mimeFor(file);
  bytes.set(file, content);
}

const requiredData = [
  'capabilities.json', 'chemicals.json', 'equipment.json', 'presets.json',
  'visual-profiles.json', 'scenarios.json', 'source-manifest.json', 'model-registry.json',
];
for (const name of requiredData) {
  const file = `${runtime}/data/${name}`;
  assert.ok(files.has(file), `Missing required data: ${file}`);
  assert.deepEqual(bytes.get(file), await readRegular(`data/scenario/${name}`),
    `Built data is stale or differs from reviewed source: ${name}`);
  if (name !== 'model-registry.json') {
    assert.equal(JSON.parse(bytes.get(file)).dataVersion, DATA_VERSION, `Mixed data version: ${name}`);
  }
}
const requiredRuntime = ['app.mjs', 'worker.mjs', 'style.css', 'THIRD_PARTY_NOTICES.txt', 'asset-sizes.json', 'assets-manifest.json'];
for (const name of requiredRuntime) {
  assert.ok(files.has(`${runtime}/${name}`), `Missing required runtime file: ${name}`);
}
for (const file of files) {
  if (file === entry) continue;
  const name = file.slice(runtime.length + 1);
  assert.ok(requiredRuntime.includes(name) || requiredData.some(data => name === `data/${data}`)
    || /^(?:view-3d|chunk)-[A-Z0-9]+\.mjs$/.test(name), `Unreviewed runtime object: ${file}`);
}
assert.deepEqual(bytes.get(`${runtime}/style.css`), await readRegular('css/scenario-workbench.css'),
  'Built stylesheet differs from the reviewed source');
const pkg = JSON.parse(await readRegular('build/scenario/package.json'));
const lock = JSON.parse(await readRegular('build/scenario/package-lock.json'));
for (const value of [pkg.version, lock.version, lock.packages[''].version]) assert.equal(value, version);
const notices = bytes.get(`${runtime}/THIRD_PARTY_NOTICES.txt`).toString();
for (const required of [`Three.js ${pkg.dependencies.three}`, 'The MIT License', 'Permission is hereby granted',
  'M01 methanol visual adapter', 'J01/F01/E01/D01: Kimi V2']) {
  assert.ok(notices.includes(required), `Missing attribution: ${required}`);
}
const cap = JSON.parse(bytes.get(`${runtime}/data/capabilities.json`));
assert.equal(cap.screeningEnabled, false);
assert.equal(cap.releaseKind, 'teaching');
assert.equal(cap.appVersion, version);
assert.equal(cap.dataVersion, DATA_VERSION);
assert.deepEqual(cap.approvedChemicalIds, []);
assert.equal(cap.frequencyModel, false);
const models = JSON.parse(bytes.get(`${runtime}/data/model-registry.json`)).models;
for (const model of models) {
  assert.equal(model.allowedUse, 'teaching');
  assert.equal(model.technicalReview, null);
}

// The asset manifest is a build inventory, not evidence of physical validity.
// Every runtime object except the inventory itself must be accounted for once.
const assetsManifestPath = `${runtime}/assets-manifest.json`;
const assets = JSON.parse(bytes.get(assetsManifestPath));
assert.equal(assets.version, version, 'Mixed asset manifest version');
assert.equal(assets.blenderBake, 'not_run', 'Blender evidence requires a separate reviewed asset pipeline');
assert.equal(assets.externalTextures, false, 'Unreviewed external textures are not releaseable');
assert.deepEqual(assets.thirdPartyArtwork, [], 'Third-party artwork requires a reviewed license and export path');
assert.ok(Array.isArray(assets.objects), 'Asset object inventory is missing');
const assetPaths = new Set();
for (const object of assets.objects) {
  assert.equal(typeof object.path, 'string', 'Invalid asset path');
  assert.ok(object.path && !object.path.startsWith('/') && !object.path.split('/').some(p => p === '..' || p === '.'),
    `Invalid relative runtime asset path: ${object.path}`);
  assert.ok(!assetPaths.has(object.path), `Duplicate runtime asset: ${object.path}`);
  assetPaths.add(object.path);
  const file = `${runtime}/${object.path}`;
  assert.ok(files.has(file) && file !== assetsManifestPath, `Unpackaged runtime asset: ${object.path}`);
  const content = bytes.get(file);
  assert.equal(object.sha256, sha(content), `Asset hash differs from real bytes: ${object.path}`);
  assert.equal(object.sizeBytes, content.length, `Asset size differs from real bytes: ${object.path}`);
  assert.equal(object.contentType, mimeFor(file), `Asset MIME differs from release type: ${object.path}`);
  assert.ok(typeof object.purpose === 'string' && object.purpose.length, `Asset purpose missing: ${object.path}`);
  assert.ok(typeof object.license === 'string' && object.license.length, `Asset license missing: ${object.path}`);
}
const runtimeAssetPaths = [...files].filter(file => file.startsWith(`${runtime}/`) && file !== assetsManifestPath)
  .map(file => file.slice(runtime.length + 1));
assert.deepEqual([...assetPaths].sort(), runtimeAssetPaths.sort(), 'Asset inventory does not exactly match the runtime');
assert.ok(Array.isArray(assets.proceduralAssets), 'Procedural asset inventory is missing');
assert.deepEqual(assets.proceduralAssets.map(asset=>asset.assetId).sort(),
  ['procedural-noise-r8','industrial-pbr-surfaces','liquid-release-surface','industrial-geometry','daylight-environment','four-visual-cues','m01-equipment','m01-materials','m01-release','m01-config','m01-contract','m01-assembly','m01-flame-field',...['contract.mjs','assembly.mjs','vendor/config.js','vendor/materials.js','vendor/environment.js','vendor/scenarios/definitions.js','vendor/scenarios/runtime.js','vendor/scenarios/rack-equipment.js','vendor/scenarios/rack-effects.js','vendor/scenarios/cabinet-equipment.js','vendor/scenarios/cabinet-effects.js'].map(s=>'four-'+s.replaceAll('/','-').replace(/\.(mjs|js)$/,''))].sort(),
  'Procedural asset inventory must cover every authored visual component');
for (const asset of assets.proceduralAssets) {
  if (asset.assetId !== 'procedural-noise-r8') assert.equal(asset.version, version, `Mixed asset version: ${asset.assetId}`);
  assert.equal(asset.sourceHash,sha(await readRegular(asset.source)),`Procedural source fingerprint differs: ${asset.assetId}`);
  assert.ok(asset.creator && asset.license && asset.visualValidity, `Procedural provenance is missing: ${asset.assetId}`);
}
const noiseAsset = assets.proceduralAssets.find(asset=>asset.assetId==='procedural-noise-r8');
assert.equal(noiseAsset.assetId, 'procedural-noise-r8');
assert.equal(noiseAsset.version, NOISE_VERSION);
assert.equal(NOISE_SIZE, 64, 'Review the decoded noise budget before changing its resolution');
assert.deepEqual(noiseAsset.voxelResolution, [64, 64, 64]);
assert.equal(noiseAsset.seed, NOISE_SEED);
assert.equal(noiseAsset.frameCount, 1);
assert.equal(noiseAsset.playbackDuration, null, 'Static procedural noise is not a baked animation');
assert.equal(noiseAsset.source, 'js/scenario/rendering/noise-data.mjs');
assert.equal(noiseAsset.sourceHash, sha(await readRegular(noiseAsset.source)), 'Noise source fingerprint differs');
const proceduralNoiseBytes = makeNoiseVolume();
assert.equal(proceduralNoiseBytes.byteLength, 262144, 'Decoded 64³ R8 noise must be exactly 262144 bytes');
assert.equal(noiseAsset.decodedBytes, proceduralNoiseBytes.byteLength, 'Noise decoded memory declaration differs');
assert.equal(noiseAsset.hash, sha(proceduralNoiseBytes), 'Declared noise hash differs from generated R8 bytes');
assert.ok(Array.isArray(noiseAsset.channels) && noiseAsset.channels.length === 1 && noiseAsset.channels[0].includes('R8'),
  'Noise channels must describe the single R8 artistic scalar');

const prerequisites = new Set([
  'css/style.css', 'css/design-system.css', 'css/tool-guidance.css',
  'js/site-shell.js', 'assets/ehs-sil-logo.png',
]);
const origin = 'https://ehs-sil.com';
async function requireReference(reference, from, { runtimeOnly = false } = {}) {
  if (!reference || reference.startsWith('#') || /^(?:data:|blob:|mailto:|tel:)/.test(reference)) return;
  const url = new URL(reference.replaceAll('&amp;', '&'), `${origin}/${from}`);
  if (url.origin !== origin) {
    assert.ok(!runtimeOnly, `Cross-origin runtime dependency: ${reference}`);
    return;
  }
  const target = decodeURIComponent(url.pathname).replace(/^\//, '');
  assert.ok(target && !target.endsWith('/'), `Dependency must use an explicit file path: ${reference}`);
  await readRegular(target);
  if (target.startsWith('dist/scenario/')) {
    assert.ok(target.startsWith(`${runtime}/`), `Mixed scenario runtime version: ${target}`);
    assert.ok(files.has(target), `Runtime dependency is missing from manifest: ${target}`);
  } else if (!files.has(target)) prerequisites.add(target);
  return target;
}

const html = bytes.get(entry).toString();
assert.ok(html.includes(`data-scenario-app-version="${APP_VERSION}"`));
assert.ok(html.includes(`../${runtime}/app.mjs`));
assert.ok(html.includes(`../${runtime}/style.css`));
assert.ok(html.includes(`toolId=scenario-workbench&amp;version=${version}`));
const csp = text => text.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i)?.[1];
assert.ok(csp(html) && csp(html) === csp(previousHtml.toString()),
  'Do not change the production Content Security Policy in a visual release');
assert.ok(oldResourceDirectories.every(directory => !html.includes(`/${directory.split('/').at(-2)}/`)),
  'New tool HTML still references an older runtime');
for (const match of html.matchAll(/<(script|link|img|source)\b[^>]*>/gi)) {
  const tag = match[0];
  const name = match[1].toLowerCase();
  if (name === 'link' && !/\brel=["'](?:stylesheet|icon|preload|modulepreload)["']/i.test(tag)) continue;
  const reference = tag.match(/\b(?:src|href)=["']([^"']+)["']/i)?.[1];
  await requireReference(reference, entry, { runtimeOnly: true });
}

const moduleSizes = verifyRuntimeImports(runtime, bytes);
const workerReferences = [...bytes.get(`${runtime}/app.mjs`).toString()
  .matchAll(/new\s+Worker\(\s*["']([^"']+)["']/g)];
assert.ok(workerReferences.length, 'No explicit same-origin Worker reference was found');
for (const match of workerReferences) {
  const target = await requireReference(match[1], `${runtime}/app.mjs`, { runtimeOnly: true });
  assert.equal(target, `${runtime}/worker.mjs`, 'Worker URL does not match the release version');
}

// Verify CSS URLs recursively, including existing shared stylesheets. Existing
// dependencies remain prerequisites and are checked, not silently republished.
const checkedCss = new Set();
async function checkCss(file) {
  if (checkedCss.has(file)) return;
  checkedCss.add(file);
  const text = (bytes.get(file) || await readRegular(file)).toString();
  for (const match of text.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)) {
    const target = await requireReference(match[1], file, { runtimeOnly: true });
    if (target?.endsWith('.css')) await checkCss(target);
  }
}
for (const file of [...files, ...prerequisites].filter((name) => name.endsWith('.css'))) await checkCss(file);
const prerequisiteHashes = [];
for (const file of [...prerequisites].filter((name) => !files.has(name)).sort()) {
  const content = await readRegular(file);
  prerequisiteHashes.push({ path: file, sha256: sha(content), sizeBytes: content.length, contentType: mimeFor(file) });
}
const existsAtBaseline = (file) => Boolean(git('ls-tree', baseline, '--', file));
const rollbackBytes = await readRegular('docs/scenario/rollback-v023.md');

const manifest = {
  releaseId: `scenario-${version}`, sourceCommit: releaseCommit, sourceTree, localCommit,
  upstreamBase: PRODUCTION_COMMIT, upstreamTree: PRODUCTION_TREE,
  baselineLocalCommit: git('rev-parse', baseline), baselineTree,
  buildTime: new Date().toISOString(), appVersion: version, schemaVersion: SCHEMA_VERSION,
  dataVersion: DATA_VERSION, releaseKind: 'teaching', screeningEnabled: false,
  modelStates: models, files: [], overwriteObjects: changed.filter(existsAtBaseline),
  newToolObject: existsAtBaseline(entry) ? null : entry,
  oldResourceDirectories,
  productionSnapshot: { path: entry, ...productionSnapshot },
  moduleSizes,
  assetsManifest: { path: assetsManifestPath, sha256: sha(bytes.get(assetsManifestPath)), objects: assets.objects.length },
  proceduralNoise: { assetId: noiseAsset.assetId, version: NOISE_VERSION, seed: NOISE_SEED,
    decodedBytes: proceduralNoiseBytes.byteLength, sha256: sha(proceduralNoiseBytes), sourceHash: noiseAsset.sourceHash },
  requiredChecks: ['data validation', 'full Node tests', 'secret scan', 'scenario browser checks',
    'five independent processes', '3D PNG', '360-degree and depth occlusion', 'asset inventory and noise hash'],
  prerequisites: prerequisiteHashes.map((item) => item.path), prerequisiteHashes,
  rollbackPlan: 'rollback.md',
};
for (const file of [...files].sort()) {
  assert.ok(!oldResourceDirectories.some(directory => file.startsWith(directory)), 'Old immutable runtime entered release files');
  const content = bytes.get(file);
  const destination = path.join(out, 'public', file);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.writeFile(destination, content);
  manifest.files.push({
    path: file, targetKey: file, sha256: sha(content), sizeBytes: content.length,
    contentType: mimeFor(file),
    cacheControl: file.startsWith(`${runtime}/`) ? 'public, max-age=31536000, immutable' : 'no-cache',
    phase: file === entry ? 2 : 1,
  });
}
async function outputFiles(directory, prefix = '') {
  const result = [];
  for (const item of await fs.readdir(directory, { withFileTypes: true })) {
    assert.ok(!item.isSymbolicLink(), 'A release directory must not contain symlinks');
    const name = prefix ? `${prefix}/${item.name}` : item.name;
    if (item.isDirectory()) result.push(...await outputFiles(path.join(directory, item.name), name));
    else result.push(name);
  }
  return result;
}
assert.deepEqual((await outputFiles(path.join(out, 'public'))).sort(), manifest.files.map((item) => item.path).sort(),
  'Release public directory contains objects outside the manifest');
for (const item of manifest.files) {
  assert.equal(sha(await fs.readFile(path.join(out, 'public', item.path))), item.sha256,
    `Packaged bytes differ from the manifest: ${item.path}`);
}
assert.equal(git('rev-parse', 'HEAD'), localCommit, 'HEAD changed while packaging the release');
assert.equal(git('status', '--porcelain'), '', 'Source tree changed while packaging the release');
await fs.writeFile(path.join(out, 'release-manifest.json'), JSON.stringify(manifest, null, 2));
await fs.writeFile(path.join(out, 'rollback.md'), rollbackBytes);
await fs.writeFile(path.join(out, 'README.md'), `# Scenario ${version} 发布候选

教学版，screeningEnabled=false；源码 ${releaseCommit}，sourceTree ${sourceTree}。

本包 ${files.size} 个公开运行对象。先核实新版路径未占用，按 manifest.phase 上传新版本资源并逐项核验 SHA256/MIME/缓存，再更新工具 HTML；不覆盖其他页面或站点地图。
生产源码基准 ${PRODUCTION_COMMIT}，实际 V${PREVIOUS_VERSION} 页面 SHA256 ${productionSnapshot.sha256}。若切换前重新 GET 与备份不一致，停止发布并复核。

只上传 public 中 manifest 指定文件；不整体同步仓库。QA、源码、docs、用户项目和凭据不在公开包。
共享前置依赖仅记录本地来源哈希，上传前还需核对其实际生产字节，不擅自覆盖。
旧版运行目录全部原样保留。真实 HTML 和响应头单独保存于私有回滚目录；仅在需要时按 rollback.md 恢复，并验证 V${PREVIOUS_VERSION} 工具可用。
assets-manifest逐一覆盖运行对象（清单自身除外），并校验真实hash/MIME/size；64³ R8程序噪声解码262144字节，其哈希已从确定性源码实际生成复核，不是网络资源或工程场。
`);
console.log(JSON.stringify({
  status: 'DRY_RUN', files: files.size,
  bytes: manifest.files.reduce((total, file) => total + file.sizeBytes, 0),
  sourceCommit: releaseCommit, sourceTree,
  manifest: path.relative(root, path.join(out, 'release-manifest.json')),
}));
