import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/verify-live.mjs', import.meta.url));
const names = ['index.html', 'learning.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html', 'orca-openspec-designer-guide-with-ui.html', 'workflow.html', 'system-analysis.html', '404.html'];
const good = '<html><head><link rel="canonical" href="https://example.test/notes/"><script src="./assets/site.js"></script><link href="./claude-guide-assets/font.css"></head><body class="lab-page"><main><h1>教材</h1></main></body></html>';

async function setup({ missingAsset = false, mirrorDiff = false, initial404 = 0, pageDiff = false, missingStatus = 404, missingBody = good } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'verify-live-'));
  await mkdir(join(dir, 'assets'));
  await mkdir(join(dir, 'claude-guide-assets'));
  for (const name of names) await writeFile(join(dir, name), name === names[6] && mirrorDiff ? good + 'different' : good);
  if (missingAsset) await writeFile(join(dir, 'guide.html'), good.replace('</html>', '<script src="./assets/not-exist.js"></script></html>'));
  const counts = new Map();
  const server = createServer(async (req, res) => {
    if (req.url === '/notes/assets/not-exist.js') { res.writeHead(404); res.end(); return; }
    if (req.url === '/notes/assets/site.js' || req.url === '/notes/claude-guide-assets/font.css') {
      res.writeHead(missingAsset && req.url.includes('not-exist') ? 404 : 200); res.end(req.method === 'HEAD' ? undefined : 'ok'); return;
    }
    const name = req.url?.split('/').at(-1) || 'index.html';
    const n = (counts.get(name) ?? 0) + 1; counts.set(name, n);
    if (n <= initial404) { res.writeHead(404); res.end('not ready'); return; }
    if (!names.includes(name)) { res.writeHead(missingStatus); res.end(missingBody); return; }
    const file = join(dir, name);
    try { const { readFile } = await import('node:fs/promises'); res.writeHead(200, { 'content-type': 'text/html' }); res.end((await readFile(file)).toString() + (pageDiff && name === 'guide.html' ? 'online-change' : '')); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}/notes/`;
  return { dir, server, url };
}

function run(url, dir, timeout = 3, backoff = 5) {
  return new Promise(resolve => {
    const child = spawn(process.execPath, [script, '--base-url', url, '--dist', dir, '--timeout-seconds', String(timeout), '--initial-backoff-ms', String(backoff)]);
    let output = '';
    child.stdout.on('data', chunk => output += chunk);
    child.stderr.on('data', chunk => output += chunk);
    child.on('close', code => resolve({ code, output }));
  });
}

async function scenario(options, modify = async () => {}, expectedCode) {
  const fixture = await setup(options);
  try { await modify(fixture.dir); return await run(fixture.url, fixture.dir, 3, 5); }
  finally { fixture.server.close(); await rm(fixture.dir, { recursive: true, force: true }); }
}

test('verify-live accepts all matching pages and resources', async () => {
  const result = await scenario({}, async () => {}, 0);
  assert.equal(result.code, 0, result.output);
});

test('verify-live rejects page bytes that differ from dist', async () => {
  const result = await scenario({ pageDiff: true });
  assert.equal(result.code, 1); assert.match(result.output, /逐位元組不符/);
});

test('verify-live rejects a missing referenced resource', async () => {
  const result = await scenario({ missingAsset: true });
  assert.equal(result.code, 1); assert.match(result.output, /HTTP 404/);
});

test('verify-live rejects a missing font that only @font-face references', async () => {
  const result = await scenario({}, async dir => {
    await writeFile(join(dir, 'guide.html'), good.replace('</head>', '<style>@font-face{src:url("./fonts/gone.woff2")}</style></head>'));
  });
  assert.equal(result.code, 1); assert.match(result.output, /fonts\/gone\.woff2: HTTP 404/);
});

test('verify-live rejects a differing index mirror', async () => {
  const result = await scenario({ mirrorDiff: true });
  assert.equal(result.code, 1); assert.match(result.output, /與 index.html 內容不同/);
});

test('verify-live rejects a missing URL that does not answer with the site 404 page', async () => {
  const soft = await scenario({ missingStatus: 200 });
  assert.equal(soft.code, 1); assert.match(soft.output, /不存在的網址應回 404/);
  const fallback = await scenario({ missingBody: 'GitHub default page' });
  assert.equal(fallback.code, 1); assert.match(fallback.output, /與 dist\/404\.html 逐位元組不符/);
});

test('verify-live retries initial 404 responses until the site is ready', async () => {
  const result = await scenario({ initial404: 2 });
  assert.equal(result.code, 0, result.output);
});

async function shellFixture({ missingChunk = false, empty = false, wrongRoot = false } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'verify-shell-'));
  const html = empty ? good.replace('<main><h1>教材</h1></main>', '') : good;
  await mkdir(join(dir, 'assets'));
  await mkdir(join(dir, 'claude-guide-assets'));
  await writeFile(join(dir, 'assets', 'site.js'), 'entry');
  await writeFile(join(dir, 'assets', 'lazy.js'), 'lazy');
  for (const name of names) await writeFile(join(dir, name), html);
  const server = createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/notes/assets/lazy.js' && missingChunk) { res.writeHead(404); res.end(); return; }
    if (pathname.startsWith('/notes/assets/') || pathname.startsWith('/notes/claude-guide-assets/')) { res.writeHead(200); res.end('asset'); return; }
    if (pathname === '/notes/' || names.includes(pathname.split('/').at(-1))) {
      res.writeHead(200); res.end(html + (wrongRoot && pathname === '/notes/' ? 'different' : ''));
    } else { res.writeHead(404); res.end(html); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  try { return await run('http://127.0.0.1:' + server.address().port + '/notes/', dir, 3, 5); }
  finally { await new Promise(r => server.close(r)); await rm(dir, { recursive: true, force: true }); }
}
test('release verifier accepts SSR pages, aliases and dynamic assets', async () => {
  const x = await shellFixture(); assert.equal(x.code, 0, x.output);
});
test('release verifier rejects missing dynamic chunk even if not linked in HTML', async () => {
  const x = await shellFixture({ missingChunk: true }); assert.equal(x.code, 1); assert.match(x.output, /lazy\.js: HTTP 404/);
});
test('release verifier rejects empty client-only shell', async () => {
  const x = await shellFixture({ empty: true }); assert.equal(x.code, 1); assert.match(x.output, /\/notes\/guide\.html: 缺少 SSR 正文或 canonical；修正：.*head\.html/);
});
test('release verifier rejects a root response different from index.html', async () => {
  const x = await shellFixture({ wrongRoot: true }); assert.equal(x.code, 1); assert.match(x.output, /dist\/index\.html 逐位元組不符/);
});
