import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { pages } from './src/pages.js';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { fontHead } from './scripts/fonts.mjs';
import { markMain, navigationHead } from './scripts/navigation-head.mjs';

// 指令裡的 --選項 包成不換行：瀏覽器會在兩個連字號中間斷行，照著打就打錯。
const keepFlagsTogether = {
  name: 'keep-flags-together',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('.vue')) return;
    return code.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/g, block => block.replace(/<[^>]+>|--[a-z][\w-]*/g,
      hit => hit.startsWith('<') ? hit : `<span class="whitespace-nowrap">${hit}</span>`));
  }
};

export default defineConfig({
  base: './',
  plugins: [
    keepFlagsTogether,
    // 元件範本裡的註解是給開發者看的，不輸出到網頁
    vue({ template: { compilerOptions: { comments: false } } }), tailwindcss(), {
    name: 'prerendered-pages-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const filename = decodeURIComponent((req.url || '').split('?')[0].replace(/^\//, '')) || 'index.html';
        const entry = pages.find(([name]) => name === filename);
        if (!entry) return next();
        try {
          const Page = (await server.ssrLoadModule(entry[1])).default;
          const markup = markMain(await renderToString(createSSRApp(Page)));
          const head = await readFile(entry[2], 'utf8');
          // 開發伺服器原本等 JavaScript 才注入樣式；先在 <head> 連結同一批 CSS，首次繪製就有樣式（HUB-06）。
          const css = ['/src/styles/main.css', entry[1].replace(/Page\.vue$/, 'page.css')]
            .filter(path => existsSync(new URL(`.${path}`, import.meta.url)))
            .map(path => `<link rel="stylesheet" href="${path}">`).join('');
          const html = `<!doctype html><html lang="zh-Hant-TW" data-page="${filename}"><head>${head}${navigationHead}${fontHead(name => `/src/fonts/${name}.woff2`)}${css}</head><body><div id="app">${markup}</div><script type="module" src="/src/client.js"></script></body></html>`;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url, html));
        } catch (error) { next(error); }
      });
    }
  }],
  build: { manifest: true, rollupOptions: { input: 'src/client.js' } }
});
