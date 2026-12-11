import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile,readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { pilotRoutes } from '../route-registry.mjs';
const root=resolve('site/notes');
test('standalone candidate contains only Nuxt pages, runtime chunks and authored public assets',async()=>{
  const names=await readdir(root);
  assert.ok(names.includes('.nojekyll'));
  assert.ok(names.includes('_nuxt-pilot'));
  assert.ok(names.includes('claude-guide-assets'));
  assert.ok(!names.includes('assets')&&!names.includes('.vite'));
  for(const route of pilotRoutes){
    const html=await readFile(resolve(root,route.filename),'utf8');
    assert.match(html,/<main\b/);assert.match(html,/<h1\b/);
    assert.match(html,/\/notes\/_nuxt-pilot\//);
    assert.doesNotMatch(html,/<script\b[^>]*src="\.\/assets\//);
  }
  assert.deepEqual(await readFile(resolve(root,'index.html')),await readFile(resolve(root,'orca-openspec-designer-guide-with-ui.html')));
  const manifest=JSON.parse(await readFile(resolve('artifacts/release-manifest.json'),'utf8'));
  assert.ok(manifest.filter(f=>f.path.startsWith('claude-guide-assets/')).length>=15);
  for(const f of manifest){
    const bytes=await readFile(resolve(root,f.path));
    assert.equal(bytes.length,f.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),f.sha256);
  }
});
