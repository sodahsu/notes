// HUB-39：打錯網址時的 404 頁。伺服器照 GitHub Pages 回應，所以深層路徑的資源與連結錯了測得出來。
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { browserOptions } from './helpers.mjs';
import { blockExternal, ready, serveSite, settle } from './site-server.mjs';

const exits = ['[data-hero-band] a', '.nf-dispatch', '.nf-post'];

async function open(run, options = {}) {
  const server = await serveSite(), browser = await chromium.launch(browserOptions({ headless: true }));
  try {
    const context = await browser.newContext(options);
    await blockExternal(context, server.base);
    const page = await context.newPage(), errors = [], responses = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => responses.push([response.url(), response.status()]));
    const response = await page.goto(server.base + 'a/b/c');
    assert.equal(response.status(), 404);
    await run({ page, context, server, errors, responses });
    assert.deepEqual(errors, []);
  } finally { await browser.close(); await server.close(); }
}

test('HUB-39 chromium deep path loads styles, scripts and fonts, and every link works', { timeout: 60000 }, () =>
  open(async ({ page, server, responses }) => {
    await ready(page);
    // 有範圍的是預載的首屏字，一定要到；「其餘字」這一頁用不到就不下載（HUB-06）。
    const fonts = await page.evaluate(() => document.fonts.ready.then(all => [...all].map(font => [font.unicodeRange !== 'U+0-10FFFF', font.status])));
    assert.deepEqual(fonts.filter(([first]) => first).map(([, status]) => status), ['loaded', 'loaded']);
    assert.ok(fonts.every(([, status]) => status === 'loaded' || status === 'unloaded'), JSON.stringify(fonts));
    const kinds = responses.map(([url]) => url.split('.').pop());
    for (const kind of ['css', 'js', 'woff2']) assert.ok(kinds.includes(kind), kind + ' was not requested');
    assert.deepEqual(responses.filter(([url, status]) => status >= 400 && url !== server.base + 'a/b/c'), []);
    // 樣式真的套用了，不只是下載到。
    assert.equal(await page.locator('.nf-post').first().evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(244, 244, 242)');
    const links = await page.$$eval('a[href]', anchors => anchors.map(a => a.href));
    const internal = [...new Set(links.filter(href => href.startsWith(new URL(server.base).origin)))];
    for (const name of ['learning.html', 'claude-guide.html', '', 'codex-models.html', 'system-analysis.html', 'workflow.html']) assert.ok(internal.includes(server.base + name), name);
    for (const href of internal) assert.equal((await page.request.get(href)).status(), 200, href);
    await page.locator('[data-hero-band] a').click();
    await page.waitForURL(server.base + 'learning.html');
  }));

for (const [width, height] of [[320, 844], [375, 812], [390, 844], [768, 1024], [1280, 800], [1440, 900], [667, 375], [844, 390]]) {
  test(`HUB-39 chromium ${width}x${height} keeps the exits on the first screen`, { timeout: 60000 }, () =>
    open(async ({ page }) => {
      await ready(page); await page.evaluate(() => document.fonts.ready); await settle(page);
      const measure = () => page.evaluate(selectors => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        boxes: selectors.flatMap(selector => [...document.querySelectorAll(selector)].map(el => { const r = el.getBoundingClientRect(); return { selector, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; })),
        small: [...document.querySelectorAll('main a,main button,footer a')].filter(el => el.getClientRects().length).map(el => el.getBoundingClientRect()).filter(r => r.width < 44 || r.height < 44).length,
        // 插畫不得蓋住標題、副標與返回連結（HUB-32）。
        covered: [...document.querySelectorAll('main h1,main h1+p,[data-hero-band] a')].filter(el => {
          const a = document.querySelector('.hero-art').getBoundingClientRect(), range = document.createRange();
          range.selectNodeContents(el);
          return [...range.getClientRects()].some(b => b.left < a.right && b.right > a.left && b.top < a.bottom && b.bottom > a.top);
        }).map(el => el.tagName),
      }), exits);
      const before = await measure();
      assert.equal(before.boxes.length, 6);
      for (const box of before.boxes) assert.ok(box.bottom <= height && box.height >= 44, `${box.selector} 超出首屏或太小 ${JSON.stringify(box)}`);
      assert.deepEqual([before.overflow, before.small, before.covered], [0, 0, []]);
      await page.locator('.nf-dispatch').click();
      await page.locator('.nf-verdict[data-phase=done]').waitFor();
      const after = await measure();
      assert.deepEqual([after.overflow, after.small], [0, 0]);
      // 結果出現時入口不能被往下推。
      assert.deepEqual(after.boxes.map(box => box.top), before.boxes.map(box => box.top));
    }, { viewport: { width, height } }));
}

test('HUB-39 chromium mouse dispatch reports one robot at a time, ends within 5s and can repeat', { timeout: 60000 }, () =>
  open(async ({ page }) => {
    await ready(page);
    const button = page.locator('.nf-dispatch'), reports = page.locator('.nf-report'), verdict = page.getByRole('status');
    assert.deepEqual(await reports.allTextContents(), Array(4).fill('待命'));
    assert.equal(await verdict.textContent(), '');
    const start = Date.now();
    await button.click();
    assert.deepEqual(await reports.allTextContents(), ['尋找中…', '待命', '待命', '待命']);
    await page.locator('.nf-post').nth(1).and(page.locator('[data-state=searching]')).waitFor();
    assert.deepEqual(await reports.allTextContents(), ['我這邊沒有', '尋找中…', '待命', '待命']);
    assert.match(await verdict.textContent(), /Claude：我這邊沒有。/);
    await page.locator('.nf-verdict[data-phase=done]').waitFor();
    const took = Date.now() - start;
    assert.ok(took > 3500 && took < 6000, `took ${took}ms`);
    assert.deepEqual(await reports.allTextContents(), Array(4).fill('我這邊沒有'));
    assert.match(await verdict.textContent(), /結論：這一頁不存在。/);
    assert.equal(await button.textContent(), '再派一次');
    await button.click();
    assert.deepEqual(await reports.allTextContents(), ['尋找中…', '待命', '待命', '待命']);
  }));

test('HUB-39 chromium keyboard reaches every exit with visible focus and keeps it while searching', { timeout: 60000 }, () =>
  open(async ({ page }) => {
    await ready(page);
    const seen = [];
    for (let i = 0; i < 14 && seen.filter(item => item.main).length < 6; i++) {
      await page.keyboard.press('Tab');
      seen.push(await page.evaluate(() => { const el = document.activeElement; return { main: !!el.closest('main'), name: el.textContent.trim(), outline: getComputedStyle(el).outlineStyle }; }));
    }
    const inMain = seen.filter(item => item.main);
    assert.equal(inMain.length, 6);
    assert.ok(seen.every(item => item.outline === 'solid'), JSON.stringify(seen));
    await page.locator('.nf-dispatch').focus();
    await page.keyboard.press('Enter');
    await page.locator('.nf-dispatch[aria-disabled=true]').waitFor();
    // 尋找中再按一次不重來。
    await page.locator('.nf-post').nth(1).and(page.locator('[data-state=searching]')).waitFor();
    await page.keyboard.press('Space');
    assert.equal(await page.locator('.nf-report').first().textContent(), '我這邊沒有');
    await page.locator('.nf-verdict[data-phase=done]').waitFor();
    assert.ok(await page.locator('.nf-dispatch').evaluate(el => el === document.activeElement));
  }));

test('HUB-39 chromium reduced motion lists the result at once without animation', { timeout: 60000 }, () =>
  open(async ({ page }) => {
    await ready(page);
    await page.locator('.nf-verdict[data-phase=done]').waitFor({ timeout: 1000 });
    assert.deepEqual(await page.locator('.nf-report').allTextContents(), Array(4).fill('我這邊沒有'));
    assert.equal(await page.locator('.nf-dispatch').isVisible(), false);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  }, { reducedMotion: 'reduce' }));

test('HUB-39 chromium without JavaScript still explains the page and offers the exits', { timeout: 60000 }, () =>
  open(async ({ page, server }) => {
    assert.ok(await page.getByText('網址可能打錯，或頁面已經搬走。').isVisible());
    for (const selector of ['.nf-dispatch', '.nf-verdict', '.nf-report']) assert.equal(await page.locator(selector).first().isVisible(), false, selector);
    assert.equal(await page.locator('.nf-post:visible').count(), 4);
    assert.equal(await page.locator('.nf-post').first().evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(244, 244, 242)');
    await page.locator('.nf-post').first().click();
    await page.waitForURL(server.base + 'claude-guide.html');
  }, { javaScriptEnabled: false }));
