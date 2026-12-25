import { build, createServer } from 'vite';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { copyFile, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { pages } from '../src/pages.js';
import { fontHead, writeFonts } from './fonts.mjs';
import { navigationHead } from './navigation-head.mjs';
import { llmsText, seoHead } from './seo.mjs';

await build();
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const client = manifest['src/client.js'];
if (!client) throw new Error('Vite client entry missing from manifest');

// 靜態 import 的相依也要算進來，否則共用 chunk 的 CSS 會漏掉、modulepreload 也少一層。
function closure(key, seen = new Set()) {
  if (!seen.has(key)) {
    if (!manifest[key]) throw new Error(`Missing manifest entry: ${key}`);
    seen.add(key);
    for (const next of manifest[key].imports || []) closure(next, seen);
  }
  return seen;
}

const seo = JSON.parse(await readFile('seo-pages.json', 'utf8'));
const heads = new Map();
// GitHub Pages 會拿 404.html 回應任何深度的網址，相對路徑要固定從站台根目錄起算（HUB-39）。
// 只加在建置產物：開發伺服器的站台根目錄是 /。
const base404 = `<base href="${new URL(seo.base).pathname}">`;
const rendered = [];

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
try {
  for (const [name, modulePath, headPath] of pages) {
    const Page = (await server.ssrLoadModule(modulePath)).default;
    const markup = await renderToString(createSSRApp(Page));
    const head = await readFile(headPath, 'utf8');
    heads.set(name, head);
    const chunks = [...closure('src/client.js', closure(modulePath.replace(/^\//, '')))].map(key => manifest[key]);
    const css = [...new Set(chunks.flatMap(chunk => chunk.css || []))]
      // 全站樣式在前、頁面樣式在後，串接順序決定覆蓋結果。
      .sort((a, b) => Number(!client.css?.includes(a)) - Number(!client.css?.includes(b)))
      .map(file => `<link rel="stylesheet" href="./${file}">`).join('');
    // 頁面元件是動態 import；先宣告，少等一輪才開始下載。
    const preload = chunks.filter(chunk => chunk.file !== client.file)
      .map(chunk => `<link rel="modulepreload" href="./${chunk.file}">`).join('');
    rendered.push([name, fonts => `<!doctype html><html lang="zh-Hant-TW" data-page="${name}"><head>${name === '404.html' ? base404 : ''}${head}${seoHead(seo, name, head)}${navigationHead}${fonts}${css}${preload}</head><body><div id="app">${markup}</div><script type="module" src="./${client.file}"></script></body></html>`]);
  }
} finally { await server.close(); }
// 點選後才出現的字在 JS、裝飾符號在 CSS，要跟頁面一起算，字體才不會缺字。
const bundles = (await readdir('dist/assets')).filter(file => /\.(js|css)$/.test(file)).map(file => readFile(`dist/assets/${file}`, 'utf8'));
const text = [...rendered.map(([, page]) => page('')), ...await Promise.all(bundles)].join('');
const fonts = fontHead(await writeFonts(text, 'dist/fonts'));
for (const [name, page] of rendered) await writeFile(`dist/${name}`, page(fonts));
await copyFile('dist/index.html', 'dist/orca-openspec-designer-guide-with-ui.html');

const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const urls = seo.pages.map(page => new URL(page === 'index.html' ? '' : page, seo.base).href);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${seo.base}sitemap.xml\n`);
await writeFile('dist/llms.txt', llmsText(seo, heads));
await writeFile('dist/.nojekyll', '');
// manifest 只供本腳本組 <head>，不屬於網站內容。
await rm('dist/.vite', { recursive: true, force: true });
