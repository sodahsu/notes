// 發布產物檢查：dist/ 就是正式站的全部內容。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pages } from '../src/pages.js';

const root = process.env.TEST_HTML_ROOT || 'dist';
const list = dir => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile()).map(entry => relative(dir, join(entry.parentPath, entry.name)));
const read = name => readFileSync(join(root, name), 'utf8');
const names = pages.map(([name]) => name);
const mirror = 'orca-openspec-designer-guide-with-ui.html';
const all = [...names, mirror];
const canonicalOf = name => {
  const target = name === mirror ? 'index.html' : name === 'luna-ultracode-guide.html' ? 'codex-models.html' : name;
  return 'https://sodahsu.github.io/notes/' + (target === 'index.html' ? '' : target);
};
const stylesheets = html => [...html.matchAll(/<link rel="stylesheet" href="\.\/(assets\/[^"]+\.css)">/g)].map(m => m[1]);

test('artifact holds only built pages, bundles, SEO files and authored public assets', () => {
  const files = list(root);
  const expected = [...all, '.nojekyll', 'robots.txt', 'sitemap.xml', 'llms.txt', ...list('public')];
  // 多出來的檔案（含 .vite manifest）一律視為外洩。
  assert.deepEqual(files.filter(file => !expected.includes(file) && !/^(assets\/[\w-]+\.(js|css)|fonts\/[\w-]+\.woff2)$/.test(file)), []);
  assert.deepEqual(expected.filter(file => !files.includes(file)), []);
});

test('public assets are published byte for byte', () => {
  const assets = list('public');
  assert.ok(assets.filter(file => file.startsWith('claude-guide-assets/')).length >= 15);
  for (const file of assets) assert.ok(readFileSync(join(root, file)).equals(readFileSync(join('public', file))), file + ' changed');
});

test('every entry is pre-rendered with canonical, and every referenced bundle exists', () => {
  const files = list(root);
  for (const name of all) {
    const html = read(name);
    assert.match(html, /<main\b/, name);
    assert.match(html, /<h1\b/, name);
    // 404.html 不是可收錄的網址：標 noindex、不給 canonical（HUB-39）。
    if (name === '404.html') assert.doesNotMatch(html, /rel="canonical"/, name);
    else assert.ok(html.includes(`<link rel="canonical" href="${canonicalOf(name)}">`), name + ' canonical');
    const refs = [...html.matchAll(/(?:src|href)="\.\/((?:assets|fonts)\/[^"]+)"/g)].map(m => m[1]);
    assert.ok(refs.some(ref => ref.endsWith('.js')), name + ' has no bundle');
    assert.equal(refs.filter(ref => ref.endsWith('.woff2')).length, 2, name + ' preloads the two site fonts');
    for (const ref of refs) assert.ok(files.includes(ref), name + ' missing ' + ref);
  }
  assert.ok(readFileSync(join(root, 'index.html')).equals(readFileSync(join(root, mirror))), 'mirror differs');
});

test('each weight ships a preloaded first-screen font and a lazy rest font (HUB-06)', () => {
  for (const name of all) {
    const html = read(name);
    const preloaded = [...html.matchAll(/<link rel="preload" href="\.\/(fonts\/[^"]+\.woff2)" as="font"/g)].map(m => m[1]);
    const faces = [...html.matchAll(/@font-face\{font-family:"Notes Maple";font-weight:([^;]+);font-display:([^;]+);[^}]*?url\("\.\/([^"]+)"\) format\("woff2"\)(?:;unicode-range:([^}]+))?\}/g)]
      .map(([, weight, display, file, range]) => ({ weight, display, file, range }));
    assert.equal(faces.length, 4, name);
    for (const face of faces) assert.ok(existsSync(join(root, face.file)), name + ' missing ' + face.file);
    // 有範圍的那份要排在後面，才會蓋過同字重不限範圍的「其餘字」。
    for (const weight of new Set(faces.map(face => face.weight))) {
      const [rest, first] = faces.filter(face => face.weight === weight);
      assert.ok(!rest.range && !preloaded.includes(rest.file), name + ' rest font must stay lazy');
      assert.ok(first.range && preloaded.includes(first.file), name + ' first-screen font must be preloaded');
      assert.equal(rest.display, 'swap', name + ' rest font must swap in when late');
      assert.equal(first.display, 'fallback', name + ' first-screen font must use fallback');
    }
    // 大標是最大的首屏文字：整句都要在預載的那份裡。
    const spans = faces[1].range.split(',').map(span => span.slice(2).split('-').map(hex => parseInt(hex, 16)));
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]*>|&[a-z#0-9]+;|\s+/g, '');
    assert.deepEqual([...heading].filter(char => !spans.some(([from, to = from]) => char.codePointAt(0) >= from && char.codePointAt(0) <= to)), [], name + ' h1');
  }
});

test('each page loads the shared stylesheet and only its own page styles', () => {
  const sets = names.map(name => [name, stylesheets(read(name))]);
  const common = sets[0][1][0];
  for (const [name, css] of sets) assert.equal(css[0], common, name + ' must load shared styles first');
  assert.ok(sets.some(([, css]) => css.length > 1), 'no page styles to compare');
  for (const [name, css] of sets) {
    for (const [other, otherCss] of sets) {
      if (name === other) continue;
      // 全用 Tailwind 工具類別的頁面沒有自己的樣式檔，沒有東西可外漏。
      const own = otherCss.slice(1);
      if (own.length) assert.ok(!own.every(file => css.includes(file)), `${name} also loads ${other} styles`);
    }
  }
});

test('share images and structured data ship only with canonical pages', () => {
  const { pages: canonical, redirects } = JSON.parse(readFileSync('seo-pages.json', 'utf8'));
  for (const name of canonical) {
    const html = read(name);
    const image = html.match(/<meta property="og:image" content="https:\/\/sodahsu\.github\.io\/notes\/(og\/[\w-]+\.png)">/)?.[1];
    assert.ok(image && list(root).includes(image), name + ' og:image');
    assert.doesNotThrow(() => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]), name);
  }
  for (const name of Object.keys(redirects)) assert.doesNotMatch(read(name), /og:image|application\/ld\+json/, name);
  assert.doesNotMatch(read('llms.txt'), /luna-ultracode-guide|designer-guide-with-ui/);
});

test('HUB-15: published styles do not autoplay the hero entrance', () => {
  for (const file of list(root).filter(f => /\.(css|html)$/.test(f))) {
    assert.doesNotMatch(read(file), /animation(?:-name)?:[^;}"]*\blab-(?:band|rise)\b|@keyframes\s+lab-(?:band|rise)\b/, file);
  }
});

test('page switching uses native browser features only and respects reduced motion', () => {
  for (const name of all) {
    const head = read(name).split('</head>')[0];
    assert.ok(head.includes('@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}'), name);
    const rules = JSON.parse(head.match(/<script type="speculationrules">([\s\S]*?)<\/script>/)[1]);
    assert.equal(rules.prerender[0].eagerness, 'moderate');
    assert.doesNotMatch(read(name), /<script\b[^>]*\bsrc=["'](?:https?:)?\/\//i, name + ' loads third-party script');
  }
});
