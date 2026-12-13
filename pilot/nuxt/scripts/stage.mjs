import { cp, mkdir, rm, stat, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { pilotRoutes } from '../route-registry.mjs';
const pilot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repo = resolve(pilot,'../..');
const target = resolve(pilot,'site/notes');
const output = resolve(pilot,'.output/public');
await rm(resolve(pilot,'site'),{recursive:true,force:true});
await mkdir(target,{recursive:true});
// Do not read the legacy Vite dist. Source-controlled static assets only.
await cp(resolve(repo,'public'),target,{recursive:true});
for(const {filename:name} of pilotRoutes){
  // Nitro can reserve index.html for an SPA fallback. Copy a verified SSR alias.
  const file=resolve(output,name==='index.html'?'orca-openspec-designer-guide-with-ui.html':name);
  if(!(await stat(file)).isFile())throw Error('Missing static HTML: '+file);
  const html=await readFile(file,'utf8');
  if(!/<h1\b/.test(html)||!/<main\b/.test(html)||!/<link\b[^>]*rel="canonical"/.test(html))throw Error('Empty/non-SSR static output: '+file);
  if(!html.includes('/notes/_nuxt-pilot/'))throw Error('Missing Nuxt asset marker: '+file);
  await cp(file,resolve(target,name));
}
await cp(resolve(target,'index.html'),resolve(target,'orca-openspec-designer-guide-with-ui.html'));
await cp(resolve(output,'_nuxt-pilot'),resolve(target,'_nuxt-pilot'),{recursive:true});
await writeFile(resolve(target,'.nojekyll'),'');
const seo = JSON.parse(await readFile(resolve(repo, 'seo-pages.json'), 'utf8'));
const xmlEscape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const urls = seo.pages.map(page => new URL(page === 'index.html' ? '' : page, seo.base).href);
await writeFile(resolve(target, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${xmlEscape(url)}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(resolve(target, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${seo.base}sitemap.xml\n`);
// Manifest is evidence only, kept outside the site. Check staged static assets
// byte-for-byte, including the screenshots used in interactive Claude lessons.
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const list=async dir=>(await readdir(dir,{recursive:true,withFileTypes:true})).filter(f=>f.isFile()).map(f=>resolve(f.parentPath,f.name)).sort();
const source=resolve(repo,'public');
for(const file of await list(source)){
  const relative=file.slice(source.length+1);
  if(hash(await readFile(file))!==hash(await readFile(resolve(target,relative))))throw Error('Changed public asset: '+relative);
}
const staged=await list(target);
if(staged.some(file=>file.startsWith(resolve(target,'assets')+'/')||file.includes('/.vite/')))throw Error('Legacy Vite output leaked into candidate');
const manifest=await Promise.all(staged.map(async file=>{const bytes=await readFile(file);return {path:file.slice(target.length+1),bytes:bytes.length,sha256:hash(bytes)}}));
await mkdir(resolve(pilot,'artifacts'),{recursive:true});
await writeFile(resolve(pilot,'artifacts/release-manifest.json'),JSON.stringify(manifest,null,2));
console.log('Standalone Nuxt candidate: '+manifest.length+' files; no Vite dist dependency. No deployment.');
