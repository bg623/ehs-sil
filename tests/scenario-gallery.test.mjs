import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {APP_VERSION} from '../js/scenario/version.mjs';
const read=file=>fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('scenario gallery is a permanently visible labelled section, never a collapsed disclosure',()=>{
  const html=read('tools/scenario-workbench.html');
  const section=html.match(/<section\b[^>]*sc-gallery-always-open[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.match(section,/aria-labelledby="scenario-gallery-title"/);
  assert.match(section,/<h2 id="scenario-gallery-title">选择完整演示<\/h2>/);
  assert.match(section,/id="preset-gallery"/);
  assert.doesNotMatch(section,/<details|<summary|\bhidden\b/);
  assert.match(html,/href="\.\.\/css\/scenario-gallery-20261205\.css"/);
  assert.ok(html.includes(`src="../dist/scenario/v${APP_VERSION}/app.mjs"`));
});
test('gallery hover and keyboard focus retain readable colours without affecting other tools',()=>{
  const css=read('css/scenario-gallery-20261205.css');
  assert.match(css,/\.sc-main \.sc-gallery-always-open \.sc-preset-card:hover,/);
  assert.match(css,/\.sc-main \.sc-gallery-always-open \.sc-preset-card:focus-visible/);
  assert.match(css,/background: #e7f0e8/);
  assert.match(css,/outline: 3px solid #28634e/);
  assert.doesNotMatch(css,/display:\s*none|visibility:\s*hidden/);
});
