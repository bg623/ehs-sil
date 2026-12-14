import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { checkRuntimeChanges, verifyProductionSnapshot, verifyRuntimeImports } from '../scripts/scenario-release-audit.mjs';

const runtime = 'dist/scenario/v0.2.3';
const previous = 'dist/scenario/v0.2.2/';
test('release uses the actual gallery-visible rollback page and only non-sensitive response attributes', () => {
  const html = Buffer.from('data-scenario-app-version="0.2.2" /v0.2.2/app.mjs /v0.2.2/style.css sc-gallery-always-open');
  const hash = createHash('sha256').update(html).digest('hex');
  const headers = ['HTTP/1.1 200 OK', 'Content-Type: text/html; charset=utf-8', 'Cache-Control: no-cache',
    'ETag: "abc"', 'Last-Modified: Sat, 05 Dec 2026 06:18:31 GMT', 'X-Other: exclude-this'].join('\r\n');
  const audit = (body, meta) => verifyProductionSnapshot(body, meta, '0.2.2', hash);
  const result = audit(html, headers);
  assert.equal(result.sha256, hash);
  assert.equal(result.etag, '"abc"');
  assert.doesNotMatch(JSON.stringify(result), /exclude-this/);
  assert.throws(() => audit(Buffer.from('other'), headers), /re-audit/);
  assert.throws(() => audit(html, headers.replace('200', '404')), /successful public GET/);
  assert.throws(() => audit(html, headers.replace('ETag:', 'X-Other:')), /Missing rollback metadata/);
  assert.throws(() => audit(html, headers.replace('no-cache', 'immutable')));
});

test('release rejects old immutable assets or an uncommitted new runtime', () => {
  const validate = changes => checkRuntimeChanges(changes, runtime, [previous]);
  const app = runtime + '/app.mjs';
  validate([app, 'tools/scenario-workbench.html']);
  assert.throws(() => validate(['tools/scenario-workbench.html']), /Commit the new/);
  assert.throws(() => validate([app, previous + 'worker.mjs']), /Immutable runtime/);
  assert.throws(() => validate([app, 'dist/scenario/unrelated/data.json']), /Unrelated runtime/);
});

test('release traverses lazy view and shared chunks and rejects orphan, remote or stale JS', () => {
  const modules = {
    'app.mjs': 'import{a}from"./chunk-X.mjs";import("./view-3d-Y.mjs");',
    'chunk-X.mjs': 'export const a=1;',
    'view-3d-Y.mjs': 'import{a}from"./chunk-X.mjs";',
    'worker.mjs': 'self.onmessage=()=>{};',
  };
  const bytes = new Map(Object.entries(modules).map(([name, text]) => [runtime + '/' + name, Buffer.from(text)]));
  const sizes = Object.entries(modules).map(([file, text]) => ({file, bytes: Buffer.byteLength(text), gzipBytes: gzipSync(text).length}));
  bytes.set(runtime + '/asset-sizes.json', Buffer.from(JSON.stringify(sizes)));
  const check = values => verifyRuntimeImports(runtime, values);
  assert.deepEqual(check(bytes), sizes);
  const missing = new Map(bytes);
  missing.delete(runtime + '/chunk-X.mjs');
  assert.throws(() => check(missing), /Missing module/);
  assert.throws(() => check(new Map(bytes).set(runtime + '/chunk-Z.mjs', Buffer.from('x'))), /Unreferenced module/);
  assert.throws(() => check(new Map(bytes).set(runtime + '/app.mjs', Buffer.from('import("https://example.invalid/view-3d-Y.mjs")'))), /Unexpected module/);
  assert.throws(() => check(new Map(bytes).set(runtime + '/worker.mjs', Buffer.from('changed'))), /Incorrect byte count/);
});
