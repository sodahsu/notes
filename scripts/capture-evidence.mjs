// 以 HTTP 服務 dist/，對六頁各截桌機 1280 與手機 390 全頁圖。
// 用法：PW_CHANNEL=chrome node scripts/capture-evidence.mjs [輸出資料夾] [頁面名稱…]
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { browserOptions } from '../tests/helpers.mjs';

const dist = resolve('dist');
const out = resolve(process.argv[2] || 'docs/vue-tailwind-lab-evidence');
const all = ['learning', 'index', 'guide', 'claude-guide', 'codex-models', 'luna-ultracode-guide'];
const names = process.argv.length > 3 ? process.argv.slice(3) : all;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const file = resolve(dist, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(dist + sep)) return res.writeHead(403).end();
  try { res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(await readFile(file)); }
  catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
await mkdir(out, { recursive: true });
const browser = await chromium.launch(browserOptions({ headless: true }));
try {
  for (const [label, viewport] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 390, height: 844 }]]) {
    const page = await (await browser.newContext({ viewport })).newPage();
    await page.route('https://fontsapi.zeoseven.com/**', route => route.abort());
    for (const name of names) {
      await page.goto(`http://127.0.0.1:${server.address().port}/${name}.html`, { waitUntil: 'networkidle' });
      await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
      await page.screenshot({ path: join(out, `${name}-${label}.png`), fullPage: true });
      console.log(`${name}-${label}`, await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
    }
  }
} finally { await browser.close(); server.close(); }
