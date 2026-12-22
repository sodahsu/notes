import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { pages } from './src/pages.js';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { navigationHead } from './scripts/navigation-head.mjs';

// HUB-15：網站不自動重播橘帶 scaleX 進場與內容淡入上移。src/ 仍保留定義，只在輸出時移除。
const noHeroAutoplay = {
  postcssPlugin: 'hub-15-no-hero-autoplay',
  Declaration: { animation(decl) { if (/\blab-(band|rise)\b/.test(decl.value)) decl.remove(); } },
  AtRule: { keyframes(rule) { if (/^lab-(band|rise)$/.test(rule.params)) rule.remove(); } },
};

export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss(), {
    name: 'prerendered-pages-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const filename = decodeURIComponent((req.url || '').split('?')[0].replace(/^\//, ''));
        const entry = pages.find(([name]) => name === filename);
        if (!entry) return next();
        try {
          const Page = (await server.ssrLoadModule(entry[1])).default;
          const markup = await renderToString(createSSRApp(Page));
          const head = await readFile(entry[2], 'utf8');
          // 開發伺服器原本等 JavaScript 才注入樣式；先在 <head> 連結同一批 CSS，首次繪製就有樣式（HUB-06）。
          const css = ['/src/styles/main.css', entry[1].replace(/Page\.vue$/, 'page.css')]
            .filter(path => existsSync(new URL(`.${path}`, import.meta.url)))
            .map(path => `<link rel="stylesheet" href="${path}">`).join('');
          const html = `<!doctype html><html lang="zh-Hant-TW" data-page="${filename}"><head>${head}${navigationHead}${css}</head><body><div id="app">${markup}</div><script type="module" src="/src/client.js"></script></body></html>`;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url, html));
        } catch (error) { next(error); }
      });
    }
  }],
  css: { postcss: { plugins: [noHeroAutoplay] } },
  build: { manifest: true, rollupOptions: { input: 'src/client.js' } }
});
