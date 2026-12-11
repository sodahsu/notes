import { cp, mkdir, rm, stat } from 'node:fs/promises';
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
  const file = resolve(output,name);
  if (!(await stat(file)).isFile()) throw Error('Missing static .html output: ' + file);
  await cp(file, resolve(target,name));
}
// Original homepage mirror contract: exact same bytes at both filenames.
await cp(resolve(target,'index.html'), resolve(target,'orca-openspec-designer-guide-with-ui.html'));
await cp(resolve(output,'_nuxt-pilot'),resolve(target,'_nuxt-pilot'),{recursive:true});
console.log('Staged registered Nuxt routes alongside unmodified legacy build, not production.');
