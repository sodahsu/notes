// 導覽類瀏覽器測試共用：以正式站的子路徑 /notes/ 提供 dist/，子路徑錯誤才測得出來。
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';

export const dist = resolve(process.env.TEST_HTML_ROOT || 'dist');
const artifactRoot = resolve(process.env.BROWSER_ARTIFACT_DIR || join(tmpdir(), 'notes-browser-artifacts'));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };

export async function artifacts(name) {
  const directory = join(artifactRoot, name);
  await mkdir(directory, { recursive: true });
  return directory;
}

// delay 模擬真實 HTTP 延遲；換頁問題只在資源晚到時才看得出來。
export async function serveSite({ delay = 0 } = {}) {
  const server = createServer(async (request, response) => {
    try {
      let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (!path.startsWith('/notes/')) { response.writeHead(404).end(); return; }
      path = path.slice('/notes/'.length) || 'index.html';
      const file = resolve(dist, path);
      if (!file.startsWith(dist + sep)) { response.writeHead(403).end(); return; }
      const body = await readFile(file);
      if (delay) await new Promise(r => setTimeout(r, delay));
      response.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
      response.end(body);
    } catch {
      // 照 GitHub Pages：找不到的路徑回 404 狀態，內容是站台的 404.html。
      const body = await readFile(join(dist, '404.html')).catch(() => '');
      if (!response.headersSent) response.writeHead(404, { 'content-type': mime['.html'] });
      response.end(body);
    }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return {
    base: `http://127.0.0.1:${server.address().port}/notes/`,
    close: () => new Promise(r => { server.closeAllConnections(); server.close(r); }),
  };
}

// 外部字體一律擋掉：結果不能取決於第三方 CDN。
export const blockExternal = (context, base) => context.route(url => !url.href.startsWith(base), route => route.abort());

// 靜態 HTML 一到就看得到內容；互動要等 client.js 掛載完成。
export const ready = page => page.locator('html[data-ready=true]').waitFor();
export const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
