// 換頁矩陣與耐久：每一組有向頁面配對、連續 60 次換頁、快速改變目的地。
import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, webkit } from 'playwright';
import { pages } from '../src/pages.js';
import { artifacts, blockExternal, ready, serveSite, settle } from './site-server.mjs';

const out = await artifacts('transitions');
// 轉址頁（HUB-23）載入即離開；404.html 沒有站內連結會通往它（HUB-39），兩者都不參與矩陣。
const routes = pages.map(([name]) => name).filter(name => !['luna-ultracode-guide.html', '404.html'].includes(name));
const pairCount = routes.length * (routes.length - 1);

async function headings(browser, base) {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    await blockExternal(context, base);
    const page = await context.newPage(), map = {};
    for (const route of routes) {
      await page.goto(base + route); // 與下面的逐格取樣同樣讀 textContent：innerText 會把 <br> 算成空白，兩邊就對不起來。
      map[route] = (await page.locator('h1').textContent()).replace(/\s+/g, ' ').trim();
    }
    assert.equal(new Set(Object.values(map)).size, routes.length, 'headings must identify each page');
    return map;
  } finally { await context.close(); }
}
// Euler circuit of all directed edges, so every ordered pair appears exactly once.
function circuit(nodes) {
  const edges = new Map(nodes.map(a => [a, nodes.filter(b => b !== a)])), stack = [nodes[0]], result = [];
  while (stack.length) { const a = stack.at(-1), next = edges.get(a).shift(); if (next) stack.push(next); else result.push(stack.pop()); }
  return result.reverse();
}
const walk = circuit(routes);
test('transition matrix covers every directed cross-page pair', () => {
  const edges = walk.slice(1).map((b, i) => walk[i] + ' -> ' + b);
  assert.equal(edges.length, pairCount); assert.equal(new Set(edges).size, pairCount);
});

// 換頁後舊文件的取樣器就消失，由每份新文件各自記錄最初幾個畫格。
function sampleFirstFrames() {
  const frames = window.__notesFrames = [];
  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const visible = e => { if (!e) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility === 'visible' && s.display !== 'none' && Number(s.opacity) > 0; };
  const tick = () => {
    const h1 = document.querySelector('h1'), main = document.querySelector('main'), nav = document.querySelector('nav[aria-label="全站導覽"]');
    const band = document.querySelector('.lab-hero-band,.pilot-band,[data-hero-band]');
    frames.push({
      url: location.pathname, html: document.documentElement.dataset.page, heading: norm(h1?.textContent),
      h1: document.querySelectorAll('h1').length, main: document.querySelectorAll('main').length,
      title: visible(h1), content: visible(main), nav: visible(nav),
      canvas: getComputedStyle(document.documentElement).backgroundColor,
      bandAnimation: band ? getComputedStyle(band).animationName : null,
      bandColor: band ? getComputedStyle(band).backgroundColor : null,
    });
    if (frames.length < 5) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
async function navigate(page, dest) {
  return page.evaluate(dest => {
    const expected = new URL(dest, location.href);
    const anchors = [...document.querySelectorAll('nav[aria-label="全站導覽"] a[href]'), ...document.querySelectorAll('a[href]')];
    const a = anchors.find(a => {
      if (a.closest('noscript') || a.hasAttribute('download') || a.target || !a.getClientRects().length) return false;
      const u = new URL(a.href); return u.origin === expected.origin && u.pathname === expected.pathname && !u.search && !u.hash;
    });
    // 延後到 evaluate 回傳之後才離開，否則執行環境會在回傳前被銷毀。
    if (a) { setTimeout(() => a.click()); return { method: 'anchor', label: a.textContent.trim() }; }
    // 介面上沒有直接連結的配對改用網址導向，不為測試另外塞連結。
    setTimeout(() => location.assign(expected));
    return { method: 'assign' };
  }, dest);
}
async function arrive(page, base, dest, expected, failures, phase) {
  await page.waitForURL(base + dest);
  await ready(page);
  await page.waitForFunction(() => window.__notesFrames.length >= 3);
  await settle(page);
  const frames = await page.evaluate(() => window.__notesFrames);
  const bad = frames.filter(f => !f.title || !f.content || !f.nav || f.h1 !== 1 || f.main !== 1 || f.html !== dest || f.heading !== expected[dest]
    || f.canvas !== 'rgb(228, 228, 226)' || (f.bandAnimation && f.bandAnimation !== 'none') || (f.bandColor && f.bandColor !== 'rgb(255, 74, 28)'));
  if (bad.length) failures.push(phase + ' ' + dest + ': blank/mixed/style/animation frames ' + JSON.stringify(bad.slice(0, 2)));
  return frames.length;
}
async function run(launcher, viewport, label) {
  const server = await serveSite({ delay: 150 }), browser = await launcher.launch();
  let context;
  const failures = [], moves = [], errors = [];
  try {
    const expected = await headings(browser, server.base);
    context = await browser.newContext({ viewport, hasTouch: viewport.width < 500, recordVideo: { dir: out, size: viewport }, reducedMotion: 'no-preference' });
    await blockExternal(context, server.base);
    const page = await context.newPage();
    await page.addInitScript(sampleFirstFrames);
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (/hydration.*mismatch/i.test(m.text())) errors.push(m.text()); });
    await page.goto(server.base + walk[0]); await ready(page);
    for (let i = 1; i < walk.length; i++) {
      const from = walk[i - 1], dest = walk[i], phase = 'pair-' + i;
      const start = Date.now(), method = await navigate(page, dest);
      const frames = await arrive(page, server.base, dest, expected, failures, phase);
      moves.push({ from, dest, phase, ...method, frames, ms: Date.now() - start });
    }
    // Long session: repeat a cross-topic route cycle (60 transitions).
    let current = walk.at(-1);
    for (let i = 0; i < 60; i++) {
      let dest = routes[(i + 1) % routes.length];
      if (dest === current) dest = routes[(i + 2) % routes.length];
      await navigate(page, dest); await arrive(page, server.base, dest, expected, failures, 'soak-' + i);
      current = dest;
    }
    // 連續改變目的地：不等前一次換頁完成，最後一次要贏。
    for (let i = 0; i < 10; i++) {
      const others = routes.filter(name => name !== current);
      const seq = [others[i % others.length], others[(i + 1) % others.length], others[(i + 2) % others.length]];
      await page.evaluate(seq => { seq.forEach((name, n) => setTimeout(() => location.assign(name), 25 * (n + 1))); }, seq);
      // 這裡不能直接用 waitForURL：前兩次本來就會被取消，而任何一次導覽失敗都會讓它 reject（不比對網址）。
      // 網址相符後 arrive() 裡的 waitForURL 只等 load，不再監看導覽事件。
      const target = server.base + seq[2], deadline = Date.now() + 30000;
      while (page.url() !== target) {
        if (Date.now() > deadline) throw new Error('rapid-' + i + ': expected ' + target + ', still at ' + page.url());
        await new Promise(r => setTimeout(r, 25));
      }
      await page.waitForLoadState('load');
      await arrive(page, server.base, seq[2], expected, failures, 'rapid-' + i);
      current = seq[2];
    }
  } catch (e) { failures.push(String(e.stack || e)); }
  finally {
    if (moves.length !== pairCount) failures.push('Incomplete pair matrix: ' + moves.length);
    if (errors.length) failures.push('Browser errors: ' + JSON.stringify(errors));
    await writeFile(resolve(out, label + '.json'), JSON.stringify({ label, moves, errors, failures }, null, 2));
    await context?.close(); await browser.close(); await server.close();
  }
  assert.deepEqual(failures, [], label + '; see transition JSON and video');
}
for (const [name, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    test(name + ' ' + viewport.width + ' full transition matrix, soak and rapid switch', { timeout: 300000 }, () => run(launcher, viewport, name + '-' + viewport.width));
  }
}
