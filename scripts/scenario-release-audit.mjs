import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';

// Never copy a raw HTTP header log to public/ or include arbitrary headers
// in the release manifest. Store only attributes needed to verify rollback.
export function verifyProductionSnapshot(html, headers, version, expectedHash) {
  const sha256 = createHash('sha256').update(html).digest('hex');
  assert.equal(sha256, expectedHash, 'Public page changed; re-audit the production baseline');
  const page = html.toString('utf8');
  for (const token of [`data-scenario-app-version="${version}"`, `/v${version}/app.mjs`, `/v${version}/style.css`, 'sc-gallery-always-open']) {
    assert.ok(page.includes(token), `Unexpected rollback page: ${token}`);
  }
  const block = headers.trim().split(/\r?\n\r?\n/).at(-1);
  assert.match(block, /^HTTP\/\S+\s+200\b/, 'Rollback headers must come from a successful public GET');
  const fields = new Map(block.split(/\r?\n/).slice(1).map(line => {
    const separator = line.indexOf(':');
    return [line.slice(0, separator).toLowerCase(), line.slice(separator + 1).trim()];
  }));
  const contentType = fields.get('content-type'), cacheControl = fields.get('cache-control');
  const etag = fields.get('etag'), lastModified = fields.get('last-modified');
  assert.match(contentType, /^text\/html;\s*charset=utf-8$/i);
  assert.equal(cacheControl, 'no-cache');
  assert.ok(etag && Number.isFinite(Date.parse(lastModified)), 'Missing rollback metadata');
  if (fields.has('content-length')) assert.equal(Number(fields.get('content-length')), html.length);
  return { appVersion: version, sha256, sizeBytes: html.length, contentType, cacheControl, etag, lastModified };
}

export function checkRuntimeChanges(changes, runtime, oldDirectories) {
  const paths = changes.filter(file => file.startsWith('dist/scenario/'));
  assert.ok(paths.length > 0, 'Commit the new versioned runtime before packaging');
  for (const file of paths) {
    assert.ok(!oldDirectories.some(prefix => file.startsWith(prefix)), `Immutable runtime changed: ${file}`);
    assert.ok(file.startsWith(`${runtime}/`), `Unrelated runtime change: ${file}`);
  }
}

// esbuild emits a flat ESM directory. Follow imports from both entrypoints
// rather than trusting a directory walk that might also include stale chunks.
export function verifyRuntimeImports(runtime, bytes) {
  const modules = [...bytes.keys()].filter(file => file.endsWith('.mjs')).sort();
  const pending = [`${runtime}/app.mjs`, `${runtime}/worker.mjs`], seen = new Set();
  let lazyView = false;
  while (pending.length) {
    const file = pending.pop();
    if (seen.has(file)) continue;
    assert.ok(bytes.has(file), `Missing module: ${file}`);
    seen.add(file);
    for (const [, op, dep] of bytes.get(file).toString().matchAll(/\b(from|import\s*\()\s*["']([^"']+\.mjs)["']/g)) {
      assert.match(dep, /^\.\/[\w-]+\.mjs$/, 'Unexpected module origin or path');
      if (file === `${runtime}/app.mjs` && op.startsWith('import') && dep.startsWith('./view-3d-')) lazyView = true;
      pending.push(`${runtime}/${dep.slice(2)}`);
    }
  }
  assert.ok(lazyView, 'The 3D view must remain a lazy module');
  assert.deepEqual([...seen].sort(), modules, 'Unreferenced module in the candidate');
  const sizes = JSON.parse(bytes.get(`${runtime}/asset-sizes.json`));
  assert.deepEqual(sizes.map(item => `${runtime}/${item.file}`).sort(), modules, 'Module size inventory differs');
  for (const item of sizes) {
    const content = bytes.get(`${runtime}/${item.file}`);
    assert.equal(item.bytes, content.length, `Incorrect byte count for ${item.file}`);
    assert.equal(item.gzipBytes, gzipSync(content).length, `Incorrect gzip size for ${item.file}`);
  }
  return sizes;
}
