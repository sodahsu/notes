import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const pilot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(pilot, '../../src');
const output = resolve(pilot, 'app/generated');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const dir of ['components','styles']) await cp(resolve(source, dir), resolve(output, dir), { recursive: true });
const targets = [['learning','learning.html'],['luna-ultracode','luna-ultracode-guide.html']];
const edit = async (path, fn) => {
  const file = resolve(output, path);
  const before = await readFile(file, 'utf8');
  await writeFile(file, fn(before));
};
function replaceOnce(source, regex, replacement, label) {
  const matches = source.match(new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : regex.flags + 'g'));
  if (matches?.length !== 1) throw new Error('Pilot adapter source contract changed: ' + label);
  return source.replace(regex, replacement);
}
function links(source, relative) {
  return source.replace('<script setup>', '<script setup>\nimport PilotLink from ' + JSON.stringify(relative) + ';')
    .replace(/<a(?=\s|>)/g, '<PilotLink').replace(/<\/a>/g, '</PilotLink>');
}
const scoped = [];
const metadata = {};
for (const [folder, route] of targets) {
  await cp(resolve(source, 'pages', folder), resolve(output, 'pages', folder), { recursive: true });
  await edit('pages/' + folder + '/Page.vue', c => {
    c = replaceOnce(c, /<SiteNav\b[^>]*\/>/, '', folder + ' navigation');
    c = replaceOnce(c, /<SiteFooter\b[^>]*>[\s\S]*?<\/SiteFooter>/, '', folder + ' footer');
    c = replaceOnce(c, /import '\.\/page\.css';/, '', folder + ' CSS import');
    return links(c, '../../../components/PilotLink.vue');
  });
  const head = await readFile(resolve(source,'pages',folder,'head.html'),'utf8');
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const attr = (name, kind='name') => head.match(new RegExp('<meta ' + kind + '="' + name + '" content="([^"]+)"'))?.[1];
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  metadata['/' + route] = { title, description: attr('description'), canonical, ogTitle: attr('og:title','property'), ogDescription: attr('og:description','property'), ogUrl: attr('og:url','property') };
  if (Object.values(metadata['/' + route]).some(v=>!v)) throw Error('Missing metadata: ' + route);
  const css = postcss.parse(await readFile(resolve(source,'pages',folder,'page.css'),'utf8'));
  const prefix = 'html[data-page="' + route + '"]';
  css.walkRules(rule => {
    for (let p = rule.parent; p; p = p.parent) if (p.type === 'atrule' && /keyframes$/i.test(p.name)) return;
    rule.selectors = rule.selectors.map(s => /^:root\b/.test(s) ? s.replace(/^:root/, prefix) : /^html(?=[\s.#:[>+~]|$)/.test(s) ? s.replace(/^html/, prefix) : prefix + ' ' + s);
  });
  css.walkDecls('animation', d => { if (/\blab-(band|rise)\b/.test(d.value)) d.remove(); });
  scoped.push(css.toString());
}
for (const name of ['PageHeader','NextTopic','Hero']) await edit('components/' + name + '.vue', c => links(c, '../../components/PilotLink.vue'));
await edit('styles/main.css', c => c.replace(/@keyframes lab-(?:band|rise)[^\n]*\n/g,'').replace(/;animation:lab-(?:band|rise) \.6s ease-out(?: both)?/g,''));
await writeFile(resolve(output,'pilot.css'), '@import "./styles/main.css";\n' + scoped.join('\n') + '\nhtml{background:#e4e4e2}\n');
await writeFile(resolve(output,'metadata.json'),JSON.stringify(metadata,null,2));
console.log('Prepared two lessons from current src; no duplicated authored content.');
