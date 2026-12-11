import { build, createServer } from 'vite';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { pages } from '../src/pages.js';

const legacy = ['learning.html', 'index.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html'];
await build();
await mkdir('dist', { recursive: true });
for (const name of legacy) await copyFile(name, `dist/${name}`);
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const client = manifest['src/client.js'];
if (!client) throw new Error('Vite client entry missing from manifest');
const sharedCss = client.css || [];
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
try {
  for (const [name, modulePath, headPath] of pages) {
    const Page = (await server.ssrLoadModule(modulePath)).default;
    const markup = await renderToString(createSSRApp(Page));
    const head = await readFile(headPath, 'utf8');
    const pageEntry = manifest[modulePath.replace(/^\//, '')];
    if (!pageEntry) throw new Error(`Missing manifest entry: ${modulePath}`);
    const css = [...new Set([...sharedCss, ...(pageEntry.css || [])])].map(file => `<link rel="stylesheet" href="./${file}">`).join('');
    const html = `<!doctype html><html lang="zh-Hant-TW" data-page="${name}"><head><style>html{background:#e4e4e2}</style>${head}${css}</head><body><div id="app">${markup}</div><script type="module" src="./${client.file}"></script></body></html>`;
    await writeFile(`dist/${name}`, html);
  }
} finally { await server.close(); }
await copyFile('dist/index.html', 'dist/orca-openspec-designer-guide-with-ui.html');
