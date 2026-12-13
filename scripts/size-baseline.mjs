// Nuxt 靜態產出體積基線與預算：量測 pilot/nuxt/site/notes。
// 用法：node scripts/size-baseline.mjs [--write] [dir]
//   預設比對 docs/baselines/size-baseline.json 的 budget，超過即失敗；
//   --write 以目前產出重寫 baseline（budget = 實測 × headroom），只在刻意接受體積變動的 PR 使用。
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const write = args.includes('--write');
const dir = resolve(args.find(a => !a.startsWith('--')) ?? resolve(repo, 'pilot/nuxt/site/notes'));
const baselineFile = resolve(repo, 'docs/baselines/size-baseline.json');
const HEADROOM = 1.1;
if (!existsSync(dir)) { console.error(`FAIL: 找不到 ${dir}，請先 pnpm build:static`); process.exit(1); }

const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(resolve(d, e.name)) : [resolve(d, e.name)]);
const files = walk(dir).map(f => { const b = readFileSync(f); return { path: relative(dir, f), bytes: b.length, gzip: ['.html', '.js', '.css', '.json', '.xml', '.txt', '.svg'].includes(extname(f)) ? gzipSync(b).length : b.length, buf: b }; });
const sum = (xs, k) => xs.reduce((n, x) => n + x[k], 0);
const byExt = ext => files.filter(f => f.path.endsWith(ext));

// 各頁 JS/CSS = HTML 內 <script src>、modulepreload 與 stylesheet 實際參照者。
const refs = html => [...new Set([...html.matchAll(/(?:src|href)="\/notes\/(_nuxt-pilot\/[^"]+\.(?:js|css))"/g)].map(m => m[1]))];
const pages = {};
for (const f of byExt('.html')) {
  const used = refs(f.buf.toString('utf8')).map(p => files.find(x => x.path === p)).filter(Boolean);
  const js = used.filter(u => u.path.endsWith('.js')), css = used.filter(u => u.path.endsWith('.css'));
  pages[f.path] = { htmlGzip: f.gzip, htmlBytes: f.bytes, jsBytes: sum(js, 'bytes'), jsGzip: sum(js, 'gzip'), cssBytes: sum(css, 'bytes'), cssGzip: sum(css, 'gzip') };
}
const measured = {
  totalBytes: sum(files, 'bytes'),
  fileCount: files.length,
  jsBytes: sum(byExt('.js'), 'bytes'), jsGzip: sum(byExt('.js'), 'gzip'),
  cssBytes: sum(byExt('.css'), 'bytes'), cssGzip: sum(byExt('.css'), 'gzip'),
  htmlBytes: sum(byExt('.html'), 'bytes'),
  imageBytes: sum(files.filter(f => /\.(png|jpe?g|webp|svg|gif|ico)$/.test(f.path)), 'bytes'),
  maxPageJsGzip: Math.max(...Object.values(pages).map(p => p.jsGzip)),
  maxPageCssGzip: Math.max(...Object.values(pages).map(p => p.cssGzip)),
  maxPageHtmlGzip: Math.max(...Object.values(pages).map(p => p.htmlGzip)),
};
const largest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 8).map(f => ({ path: f.path, bytes: f.bytes, gzip: f.gzip }));

if (write) {
  const budget = Object.fromEntries(Object.entries(measured).filter(([k]) => k !== 'fileCount').map(([k, v]) => [k, Math.ceil(v * HEADROOM / 1024) * 1024]));
  writeFileSync(baselineFile, JSON.stringify({ note: 'node scripts/size-baseline.mjs --write 產生；budget 為實測 ×1.1 並進位到 KiB。', measured, budget, largest, pages }, null, 2) + '\n');
  console.log('baseline written: ' + relative(repo, baselineFile));
}
const { budget } = JSON.parse(readFileSync(baselineFile, 'utf8'));
let failed = false;
for (const [k, limit] of Object.entries(budget)) {
  const ok = measured[k] <= limit;
  if (!ok) failed = true;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${k}: ${measured[k]} / budget ${limit}`);
}
console.log('largest:', largest.slice(0, 5).map(l => `${l.path}(${l.bytes})`).join(', '));
process.exit(failed ? 1 : 0);
