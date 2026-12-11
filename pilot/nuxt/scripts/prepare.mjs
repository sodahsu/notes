import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { pilotRoutes } from '../route-registry.mjs';

const pilot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(pilot, '../../src');
const output = resolve(pilot, 'app/generated');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(resolve(source, 'styles'), resolve(output, 'styles'), { recursive: true });
const scoped = [];
const metadata = {};
for (const { folder, filename: route } of pilotRoutes) {
  const head = await readFile(resolve(source,'pages',folder,'head.html'),'utf8');
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const attr = (name, kind='name') => [...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]).find(tag=>tag.includes(kind+'="'+name+'"'))?.match(/\bcontent="([^"]+)"/)?.[1];
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  metadata['/' + route] = { title, themeColor: attr('theme-color') || null, description: attr('description'), canonical, ogTitle: attr('og:title','property'), ogDescription: attr('og:description','property'), ogUrl: attr('og:url','property') };
  if (Object.entries(metadata['/' + route]).some(([key,v])=>key!=='themeColor' && !v)) throw Error('Missing metadata: ' + route);
  const prefix = 'html[data-page="' + route + '"]';
  // Legacy head CSS was formerly before the page bundle. Keep it route-local
  // with zero additional specificity, then append the existing page stylesheet.
  const inline = [...head.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
  const scope = (source, lowSpecificity=false) => {
    const css = postcss.parse(source);
    const scopePrefix = lowSpecificity ? ':where('+prefix+')' : prefix;
    css.walkRules(rule => {
      for(let p=rule.parent;p;p=p.parent)if(p.type==='atrule'&&/keyframes$/i.test(p.name))return;
      rule.selectors=rule.selectors.map(s=>{
        if(s.startsWith(prefix))return s;
        if(/^:root\b/.test(s))return s.replace(/^:root/,prefix);
        if(/^html(?=[\s.#:[>+~]|$)/.test(s))return s.replace(/^html/,prefix);
        return scopePrefix+' '+s;
      });
    });
    css.walkDecls('animation',d=>{if(/\blab-(band|rise)\b/.test(d.value))d.remove()});
    return css.toString();
  };
  if(inline)scoped.push(scope(inline,true));
  scoped.push(scope(await readFile(resolve(source,'pages',folder,'page.css'),'utf8'), ['index','guide','claude-guide','codex-models'].includes(folder)));
}
const sharedStyle = resolve(output, 'styles/main.css');
const sharedCSS = await readFile(sharedStyle, 'utf8');
await writeFile(sharedStyle, sharedCSS.replace(/@keyframes lab-(?:band|rise)[^\n]*\n/g,'').replace(/;animation:lab-(?:band|rise) \.6s ease-out(?: both)?/g,''));
await writeFile(resolve(output,'pilot.css'), '@import "./styles/main.css";\n@source "../../../../src";\n' + scoped.join('\n') + '\nhtml{background:#e4e4e2}\n');
await writeFile(resolve(output,'metadata.json'),JSON.stringify(metadata,null,2));
console.log('Prepared page CSS and metadata only; Vue content is imported directly from src.');
