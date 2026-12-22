import { readFile, readdir } from 'node:fs/promises';
import { resolve, join, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const pages = ['index.html', 'learning.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html', 'orca-openspec-designer-guide-with-ui.html'];
function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i < 0 ? fallback : process.argv[i + 1];
}
const baseUrl = new URL(arg('--base-url', 'https://sodahsu.github.io/notes/'));
const distArg = arg('--dist');
const format = arg('--format', 'vite');
if (!['vite','nuxt'].includes(format)) throw Error('Unknown --format: '+format);
if (format==='nuxt' && !distArg) throw Error('Nuxt verification requires --dist');
const assetDirs = ['assets/', 'claude-guide-assets/', ...(format==='nuxt'?['_nuxt-pilot/']:[])];
const timeoutSeconds = Number(arg('--timeout-seconds', '600'));
const initialBackoff = Number(arg('--initial-backoff-ms', '5000'));
const deadline = Date.now() + timeoutSeconds * 1000;
let waitMs = initialBackoff;
let lastFailures = [];
let lastCompleteFailures = [];

function pageUrl(name) { return new URL(name, baseUrl); }
function assetReferences(html, page) {
  const urls = [];
  const tagRe = /<[^>]+>/gi;
  for (const tag of html.matchAll(tagRe)) {
    for (const attr of ['src', 'href']) {
      const value = tag[0].match(new RegExp(`\\b${attr}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2];
      if (value) urls.push(value);
    }
    const set = tag[0].match(/\bsrcset\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (set) urls.push(...set.split(',').map(item => item.trim().split(/\s+/)[0]));
  }
  return [...new Set(urls.map(value => {
    try { return new URL(value, page); } catch { return null; }
  }).filter(url => url && url.origin===baseUrl.origin && assetDirs.some(dir=>url.pathname.startsWith(baseUrl.pathname+dir))).map(url => url.href))];
}

async function request(url, method = 'GET') {
  const response = await fetch(url, { method, signal: AbortSignal.timeout(Math.min(30000, Math.max(1000, deadline - Date.now()))) });
  return response;
}
async function checkRound() {
  const failures = [];
  const htmlByPage = new Map();
  const resources = new Set();
  if(format==='nuxt'){
    // Check dynamic chunks too; they may not be directly referenced in HTML.
    const files=await readdir(join(resolve(distArg),'_nuxt-pilot'),{recursive:true,withFileTypes:true});
    for(const f of files.filter(f=>f.isFile())){
      const relative=join(f.parentPath,f.name).slice(resolve(distArg).length+1).split(sep).map(encodeURIComponent).join('/');
      resources.add(new URL(relative,baseUrl).href);
    }
  }
  for (const name of (format==='nuxt'?['',...pages]:pages)) {
    if (Date.now() >= deadline) { failures.push(`${pageUrl(name).href}: 驗證時間到`); break; }
    const url = pageUrl(name);
    const filename=name||'index.html';
    try {
      const response = await request(url);
      const bytes = Buffer.from(await response.arrayBuffer());
      const html = bytes.toString('utf8');
      if (response.status !== 200) failures.push(`${url.href}: HTTP ${response.status}`);
      const lab=/\bclass=["'][^"']*\blab-[\w-]+/i.test(html);
      const script=format==='nuxt'
        ? [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].some(([,src])=>{
          const asset=new URL(src,url);return asset.origin===baseUrl.origin&&asset.pathname.startsWith(baseUrl.pathname+'_nuxt-pilot/')&&asset.pathname.endsWith('.js');
        })
        : /<script\b[^>]*\bsrc=["']\.\/assets\/[^"']+\.js["']/i.test(html);
      if(!script||!lab)failures.push(`${url.href}: 缺少新版標記（${format}）`);
      if(format==='nuxt'&&(!/<h1\b/i.test(html)||!/<main\b/i.test(html)||!/<link\b[^>]*rel=["']canonical["']/i.test(html)))failures.push(`${url.href}: 缺少 SSR 正文或 canonical`);
      if (distArg) {
        const expected = await readFile(join(resolve(distArg), filename));
        if (!bytes.equals(expected)) failures.push(`${url.href}: 與 dist/${filename} 逐位元組不符`);
        for (const asset of assetReferences(expected.toString('utf8'), url)) resources.add(asset);
      }
      htmlByPage.set(name, { html, bytes });
      for (const asset of assetReferences(html, url)) resources.add(asset);
    } catch (error) { failures.push(`${url.href}: ${error.message}`); }
  }
  const index = htmlByPage.get('index.html')?.bytes;
  const mirror = htmlByPage.get('orca-openspec-designer-guide-with-ui.html')?.bytes;
  if (index && mirror && !index.equals(mirror)) failures.push(`${pageUrl('orca-openspec-designer-guide-with-ui.html').href}: 與 index.html 內容不同`);
  for (const url of resources) {
    if (Date.now() >= deadline) { failures.push(`${url}: 驗證時間到（資源檢查）`); break; }
    try {
      let response = await request(url, 'HEAD');
      if (response.status === 405 || response.status === 501) response = await request(url);
      if (response.status !== 200) failures.push(`${url}: HTTP ${response.status}（資源檢查）`);
    } catch (error) { failures.push(`${url}: ${error.message}（資源檢查）`); }
  }
  return { failures, resourceCount: resources.size };
}

while (Date.now() < deadline) {
  const result = await checkRound();
  lastFailures = result.failures;
  if(!lastFailures.some(f=>f.includes('驗證時間到')))lastCompleteFailures=lastFailures;
  if (lastFailures.length === 0) {
    console.log(`verify-live PASS: ${pages.length} 頁、${result.resourceCount} 個資源、${Math.round((timeoutSeconds * 1000 - (deadline - Date.now())) / 1000)} 秒`);
    process.exit(0);
  }
  const remaining = deadline - Date.now();
  if (remaining <= 0) break;
  await delay(Math.min(waitMs, 60000, remaining));
  waitMs = Math.min(waitMs * 2, 60000);
}
console.error(`verify-live FAIL（${timeoutSeconds} 秒後仍未通過）`);
for (const failure of new Set([...lastCompleteFailures,...lastFailures])) console.error(`- ${failure}`);
process.exit(1);
