import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/verify-live.mjs', import.meta.url));
const names = ['index.html', 'learning.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html', 'orca-openspec-designer-guide-with-ui.html'];
const good = '<html class="lab-page"><script src="./assets/site.js"></script><link href="./claude-guide-assets/font.css"></html>';

async function setup({ missingAsset = false, mirrorDiff = false, initial404 = 0, pageDiff = false } = {}) {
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
    const name = req.url?.split('/').at(-1);
    const n = (counts.get(name) ?? 0) + 1; counts.set(name, n);
    if (n <= initial404) { res.writeHead(404); res.end('not ready'); return; }
    const file = join(dir, name);
    try { const { readFile } = await import('node:fs/promises'); res.writeHead(200, { 'content-type': 'text/html' }); res.end((await readFile(file)).toString() + (pageDiff && name === 'guide.html' ? 'online-change' : '')); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}/notes/`;
  return { dir, server, url };
}

function run(url, dir, timeout = 1, backoff = 5) {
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
  try { await modify(fixture.dir); return await run(fixture.url, fixture.dir, 1, 5); }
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

test('verify-live rejects a differing index mirror', async () => {
  const result = await scenario({ mirrorDiff: true });
  assert.equal(result.code, 1); assert.match(result.output, /與 index.html 內容不同/);
});

test('verify-live retries initial 404 responses until the site is ready', async () => {
  const result = await scenario({ initial404: 2 });
  assert.equal(result.code, 0, result.output);
});
