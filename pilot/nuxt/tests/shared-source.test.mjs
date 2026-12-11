import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { pilotRoutes } from '../route-registry.mjs';
const read=path=>readFile(new URL(path,import.meta.url),'utf8');
test('pilot Vue pages directly import shared authored components, not generated copies',async()=>{
  for(const [page,route] of [['learning.vue',pilotRoutes[0]],['luna.vue',pilotRoutes[1]],['codex.vue',pilotRoutes[2]],['index.vue',pilotRoutes[3]],['guide.vue',pilotRoutes[4]],['claude.vue',pilotRoutes[5]]]){
    assert.ok((await read('../app/pages/'+page)).includes('@notes-source/pages/'+route.folder+'/Content.vue'));
    assert.ok((await read('../../../src/pages/'+route.folder+'/Page.vue')).includes("from './Content.vue'"));
  }
  assert.deepEqual((await readdir(new URL('../app/generated/',import.meta.url))).sort(),['metadata.json','pilot.css','styles']);
  const adapter=await read('../scripts/prepare.mjs');
  assert.doesNotMatch(adapter,/<SiteNav|<SiteFooter|Page\.vue|\.vue['"]/);
});
