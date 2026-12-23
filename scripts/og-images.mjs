// 產生分享預覽圖 public/og/<頁>.png（1200×630）。插畫沿用 HeroArt.vue，改插畫、頁名或副標後手動重跑：
//   node scripts/og-images.mjs        （本機沒有 Playwright 瀏覽器時加 PW_CHANNEL=chrome）
// 產出隨 repo 版控，不接進 npm run build：建置機器不需要瀏覽器。字體用網站自己的那一份，在哪台電腦重跑都一樣。
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { crc32, deflateSync } from 'node:zlib';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { fontHead } from './fonts.mjs';

// 圖片體積預算所剩不多（docs/baselines），全彩 PNG 放不下，壓成索引色。
const COLORS = 24;
const seo = JSON.parse(await readFile('seo-pages.json', 'utf8'));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const FONTS = 'https://fonts.test/';
const card = (meta, art) => `<!doctype html><meta charset="utf-8">${fontHead(name => FONTS + name)}<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#e4e4e2;color:#111;font-family:"Notes Maple",sans-serif}
.brand{position:absolute;left:64px;top:52px;font-size:34px;font-weight:800}
h1{position:absolute;left:64px;top:150px;font-size:${Math.max(...meta.ogLines.map(line => line.length)) > 12 ? 62 : 84}px;line-height:1.25;white-space:nowrap}
.art{position:absolute;right:40px;bottom:120px;width:560px}
.art svg{display:block;width:100%;height:auto}
.hero-art-name{font-weight:800}
.band{position:absolute;left:0;right:0;bottom:0;height:120px;background:#ff4a1c;padding:0 64px;display:flex;align-items:center;font-size:40px;font-weight:600}
</style><div class="brand">learn.</div><h1>${meta.ogLines.map(escape).join('<br>')}</h1><div class="art">${art}</div><div class="band">${escape(meta.ogNote)}</div>`;

// 取出現次數最多、彼此夠不同的顏色當色盤；圖面是平塗色塊，這樣就足夠保住邊緣的反鋸齒。
function encode(rgba, width, height) {
  const counts = new Map();
  for (let i = 0; i < rgba.length; i += 4) {
    const color = rgba.readUIntBE(i, 3);
    counts.set(color, (counts.get(color) || 0) + 1);
  }
  const channels = color => [color >> 16, color >> 8 & 255, color & 255];
  const distance = (a, b) => channels(a).reduce((sum, v, i) => sum + (v - channels(b)[i]) ** 2, 0);
  const palette = [];
  for (const [color] of [...counts].sort((a, b) => b[1] - a[1])) {
    if (palette.every(other => distance(color, other) > 900)) palette.push(color);
    if (palette.length === COLORS) break;
  }
  const nearest = new Map([...counts.keys()].map(color => {
    let best = 0;
    for (let i = 1; i < palette.length; i++) if (distance(color, palette[i]) < distance(color, palette[best])) best = i;
    return [color, best];
  }));
  const rows = Buffer.alloc((width + 1) * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) rows[y * (width + 1) + 1 + x] = nearest.get(rgba.readUIntBE((y * width + x) * 4, 3));
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
    return out;
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4); header.set([8, 3, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header),
    chunk('PLTE', Buffer.from(palette.flatMap(channels))), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
try {
  const HeroArt = (await server.ssrLoadModule('/src/components/HeroArt.vue')).default;
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.route(FONTS + '*', async route => route.fulfill({
    body: await readFile(`src/fonts/${route.request().url().slice(FONTS.length)}.woff2`), contentType: 'font/woff2', headers: { 'access-control-allow-origin': '*' },
  }));
  await mkdir('public/og', { recursive: true });
  for (const [name, meta] of Object.entries(seo.meta)) {
    await page.setContent(card(meta, await renderToString(createSSRApp(HeroArt, { name: meta.art }))));
    await page.evaluate(() => document.fonts.ready);
    const shot = (await page.screenshot()).toString('base64');
    const pixels = await page.evaluate(async source => {
      const image = new Image();
      image.src = `data:image/png;base64,${source}`;
      await image.decode();
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d');
      context.drawImage(image, 0, 0);
      const bytes = context.getImageData(0, 0, image.width, image.height).data;
      let binary = '';
      for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
      return btoa(binary);
    }, shot);
    const png = encode(Buffer.from(pixels, 'base64'), 1200, 630);
    const file = `public/og/${name.replace('.html', '.png')}`;
    await writeFile(file, png);
    console.log(`${file} ${png.length}`);
  }
} finally {
  await browser.close();
  await server.close();
}
