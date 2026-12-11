import { cp, mkdir, rm, stat, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pilotRoutes } from '../route-registry.mjs';
const pilot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = resolve(pilot, 'site/notes');
const output = resolve(pilot, '.output/public');
await rm(resolve(pilot,'site'), {recursive:true,force:true});
await mkdir(target, {recursive:true});
await cp(resolve(pilot,'../../dist'), target, {recursive:true});
for (const {filename:name} of pilotRoutes) {
  // Nitro may reserve index.html for a SPA fallback; use an explicit SSR alias.
  const file = resolve(output,name==='index.html'?'orca-openspec-designer-guide-with-ui.html':name);
  if (!(await stat(file)).isFile()) throw Error('Missing static .html output: ' + file);
  const html=await readFile(file,'utf8');
  if(!/<h1\b/.test(html)||!/<main\b/.test(html)||!/<link\b[^>]*rel="canonical"/.test(html))throw Error('Empty/non-SSR static output: '+file);
  await cp(file, resolve(target,name));
}
// Original homepage mirror contract: exact same bytes at both filenames.
await cp(resolve(target,'index.html'), resolve(target,'orca-openspec-designer-guide-with-ui.html'));
await cp(resolve(output,'_nuxt-pilot'),resolve(target,'_nuxt-pilot'),{recursive:true});
console.log('Staged registered Nuxt routes alongside unmodified legacy build, not production.');
