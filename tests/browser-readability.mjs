import { pagePath, pageUrl, browserOptions } from './helpers.mjs';
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { blockExternal, serveSite } from './site-server.mjs';

// Additional #15/#17 evidence. Full tutorial interactions stay in browser-smoke.mjs.
const output = resolve(process.env.READABILITY_ARTIFACT_DIR || join(tmpdir(), 'notes-readability'));
mkdirSync(output, { recursive: true });
const pages = [
  ['learning.html', '[data-hero-band] a'],
  ['claude-guide.html', '[data-hero-band] a'],
  ['index.html', '[data-hero-band] a'],
  ['guide.html', '[data-hero-band] a[href="#quickstart"]'],
  ['codex-models.html', 'nav[aria-label="本頁選單"] a[href="#models"]'],
];
// Check usable width (border box minus horizontal padding), not just absence of overflow.
const wideContainers = {
  'learning.html': ['main.learning-main #topics > div'],
  'claude-guide.html': ['#start > div', '#office-safety > .on-dark > div'],
  'index.html': ['main.index-main #journey > div'],
  'guide.html': ['#why', '#quickstart > .ui-page'],
  'codex-models.html': ['main.codex-main #models > div'],
};
const report = { source: process.env.GITHUB_SHA || null, browser: null, layout: [], zoom: {}, font: {} };
after(() => writeFileSync(join(output, 'readability-results.json'), JSON.stringify(report, null, 2) + '\n'));

async function measurements(page) {
  return page.evaluate(() => ({
    innerWidth, innerHeight, outerWidth, dpr: devicePixelRatio,
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    visualScale: visualViewport.scale,
    cssZoom: getComputedStyle(document.documentElement).zoom,
    bodyFont: getComputedStyle(document.body).fontFamily,
    headingFont: getComputedStyle(document.querySelector('h1')).fontFamily,
  }));
}

async function saveScreen(page, file, timeout = 5000) {
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  await page.screenshot({ path: join(output, file), animations: 'disabled', timeout });
}

async function chineseBodyFonts(page, context) {
  const sample = await page.evaluate(() => {
    const element = [...document.querySelectorAll('main p, .hero p')].find(el =>
      el.getClientRects().length && [...el.childNodes].some(node =>
        node.nodeType === Node.TEXT_NODE && /[\u3400-\u9fff]/.test(node.textContent)));
    if (!element) return null;
    element.setAttribute('data-reading-font-sample', '');
    return element.textContent.trim().slice(0, 80);
  });
  assert.ok(sample, 'A visible Chinese paragraph is required for font evidence');
  const cdp = await context.newCDPSession(page);
  try {
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const root = (await cdp.send('DOM.getDocument')).root.nodeId;
    const nodeId = (await cdp.send('DOM.querySelector', { nodeId: root, selector: '[data-reading-font-sample]' })).nodeId;
    return { sample, fonts: (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts };
  } finally { await cdp.detach(); }
}

test('readability: five pages at seven widths with font CDN unavailable', { timeout: 180000 }, async () => {
  const browser = await chromium.launch(browserOptions({ headless: true }));
  report.browser = browser.version();
  try {
    const context = await browser.newContext();
    await context.route('https://fontsapi.zeoseven.com/**', route => route.abort());
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [320, 375, 390, 768, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      for (const [path, action] of pages) {
        errors.length = 0;
        const result = { path, requestedWidth: width, status: 'NOT_RUN' };
        report.layout.push(result);
        try {
          await page.goto(pageUrl(path), { waitUntil: 'domcontentloaded', timeout: 5000 });
          await page.evaluate(() => document.fonts.ready);
          Object.assign(result, await measurements(page));
          result.chineseText = await chineseBodyFonts(page, context);
          assert.ok(result.chineseText.fonts.some(font =>
            /CJK|Noto Sans TC|PingFang|JhengHei|Heiti|Hiragino|WenQuanYi/i.test(font.familyName) && font.glyphCount > 0),
          `${path}: no actual Chinese system-font glyphs; install a CJK sans-serif font before judging the layout`);
          assert.ok(result.scrollWidth <= result.width + 2, `${path} at ${width}px: page overflows (${result.scrollWidth})`);
          // Hero alignment: art sits 64px inside the content container's right edge and the band reaches the viewport edge.
          // The band enters with a scaleX animation; measure its settled geometry.
          await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important}' });
          result.hero = await page.evaluate(() => {
            const art = document.querySelector('.lab-hero-art');
            const band = document.querySelector('.lab-hero-band,.pilot-band,[data-hero-band]');
            if (!art || !band) throw new Error('Missing hero art or band');
            const vw = document.documentElement.clientWidth;
            const gutter = Math.min(64, Math.max(20, vw * 0.05));
            const containerRight = (vw + Math.min(1200, vw - 2 * gutter)) / 2;
            const artRight = art.getBoundingClientRect().right;
            return { vw, artRight, bandRight: band.getBoundingClientRect().right, expectedArtRight: containerRight - 64 };
          });
          if (width >= 1280) {
            assert.ok(Math.abs(result.hero.artRight - result.hero.expectedArtRight) <= 2,
              `${path} at ${width}px: hero art right edge ${result.hero.artRight}, expected ${result.hero.expectedArtRight}`);
            assert.ok(Math.abs(result.hero.bandRight - result.hero.vw) <= 2, `${path} at ${width}px: hero band right edge ${result.hero.bandRight}, expected ${result.hero.vw}`);
          } else if (width < 768) {
            assert.ok(result.hero.artRight <= result.hero.vw, `${path} at ${width}px: hero art overflow (${result.hero.artRight})`);
          }
          if (width >= 1440) {
            result.contentWidths = await page.evaluate(selectors => selectors.map(selector => {
              const el = document.querySelector(selector);
              if (!el) throw new Error('Missing desktop container: ' + selector);
              const css = getComputedStyle(el);
              const usableWidth = el.getBoundingClientRect().width - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
              return { selector, usableWidth };
            }), wideContainers[path]);
            for (const container of result.contentWidths) {
              // All five pages share the one 1200px max grid.
              const minimum = 1000;
              const maximum = 1200;
              assert.ok(container.usableWidth >= minimum && container.usableWidth <= maximum,
                `${path}: ${container.selector} usable width ${container.usableWidth} at ${width}px`);
            }
          }
          assert.ok(await page.locator('h1').isVisible(), `${path}: heading must be readable`);
          // Trial click checks visibility, enabled state and whether the first entry can receive input.
          await page.locator(action).first().click({ trial: true, timeout: 3000 });
          assert.deepEqual(errors, [], `${path} at ${width}px: JavaScript errors`);
          result.status = 'PASS';
        } catch (error) {
          result.status = 'FAIL';
          result.reason = error.message;
        } finally {
          result.errors = [...errors];
          if (result.status === 'FAIL' || width === 390 || width === 1280 || width === 1920) {
            const file = `${path.replace('.html', '')}-${width}.png`;
            try {
              await saveScreen(page, file, 3000);
              result.screenshot = file;
              if (path === 'claude-guide.html' && (width === 390 || width === 1280 || width === 1920)) {
                result.firstStepScreenshot = `claude-first-step-${width}.png`;
                await page.locator('#guide-card').screenshot({ path: join(output, result.firstStepScreenshot), animations: 'disabled', timeout: 3000 });
              }
            } catch (error) {
              result.screenshot = { status: 'NOT_RUN', reason: error.message };
            }
          }
        }
      }
    }
    await context.close();
    const failures = report.layout.filter(result => result.status !== 'PASS');
    assert.deepEqual(failures, [], 'Readability matrix has failures; see JSON and screenshots.');
  } finally { await browser.close(); }
});

test('readability: actual Chromium browser zoom at 200 percent', { timeout: 60000 }, async t => {
  const profile = mkdtempSync(join(tmpdir(), 'notes-zoom-'));
  mkdirSync(join(profile, 'Default'));
  // Chrome's browser preference: no CSS zoom, device-scale override or emulated viewport.
  writeFileSync(join(profile, 'Default', 'Preferences'), JSON.stringify({
    partition: { default_zoom_level: { x: Math.log(2) / Math.log(1.2) } },
  }));
  let context;
  try {
    context = await chromium.launchPersistentContext(profile, browserOptions({
      channel: 'chromium', headless: true, viewport: null, args: ['--window-size=1280,900'],
    }));
    await context.route('https://fontsapi.zeoseven.com/**', route => route.abort());
    const page = context.pages()[0] || await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    report.zoom = { status: 'NOT_RUN', method: 'Chromium default_zoom_level preference; 1280px window, viewport:null', pages: [] };
    for (const [path, action] of pages) {
      errors.length = 0;
      await page.goto(pageUrl(path), { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => document.fonts.ready);
      const result = { path, ...await measurements(page), errors: [...errors] };
      report.zoom.pages.push(result);
      const realZoom = result.dpr > 1.95 && result.dpr < 2.05 && result.innerWidth > 620 && result.innerWidth < 660
        && result.visualScale === 1 && result.cssZoom === '1';
      if (!realZoom) {
        report.zoom.reason = 'Runtime did not expose the expected real browser zoom metrics; no zoom PASS claimed.';
        t.skip(report.zoom.reason);
        return;
      }
      assert.ok(result.scrollWidth <= result.width + 2, `${path} at browser zoom 200%: page overflows`);
      assert.deepEqual(result.errors, [], `${path} at browser zoom 200%: JavaScript errors`);
      await page.locator(action).first().click({ trial: true, timeout: 5000 });
      await page.evaluate(() => new Promise(resolve => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }));
      const cdp = await context.newCDPSession(page);
      try {
        // Playwright's CSS-sized clip crops the physical viewport at real browser zoom.
        // Omitting clip captures the complete viewport without changing its zoom.
        const dpr = await page.evaluate(() => devicePixelRatio);
        const before = (await cdp.send('Page.getLayoutMetrics')).cssVisualViewport;
        const { data } = await cdp.send('Page.captureScreenshot', {
          format: 'png', fromSurface: true, captureBeyondViewport: false,
        });
        const after = (await cdp.send('Page.getLayoutMetrics')).cssVisualViewport;
        const png = Buffer.from(data, 'base64');
        const width = png.readUInt32BE(16), height = png.readUInt32BE(20);
        const file = `${path.replace('.html', '')}-zoom200.png`;
        writeFileSync(join(output, file), png);
        result.screenshot = { file, width, height, dpr, before, after, scope: 'viewport', method: 'CDP capture without clip' };
        assert.ok(Math.abs(before.clientWidth - after.clientWidth) <= 0.5 && Math.abs(before.clientHeight - after.clientHeight) <= 0.5,
          `${path}: viewport changed while capturing zoom evidence`);
        // CDP retains fractional CSS pixels; window.innerHeight rounds them to integers.
        assert.ok(Math.abs(width - Math.round(before.clientWidth * dpr)) <= 1, `${path}: zoom screenshot must include the full viewport width`);
        assert.ok(Math.abs(height - Math.round(before.clientHeight * dpr)) <= 1, `${path}: zoom screenshot must include the full viewport height`);
      } finally { await cdp.detach(); }
      result.status = 'PASS';
    }
    report.zoom.status = 'PASS';
  } catch (error) {
    report.zoom.status = 'FAIL';
    report.zoom.reason = error.message;
    throw error;
  } finally {
    if (context) await context.close();
    rmSync(profile, { recursive: true, force: true });
  }
});

test('readability: report real HTTP font loading separately from fallback', { timeout: 35000 }, async t => {
  // Serve the real dist/ tree: answering every URL with guide.html would hand the page HTML in place of its own
  // stylesheet, so pre.code would render in the browser default (Courier) and never request Maple Mono.
  const distRoot = dirname(pagePath('guide.html'));
  const contentTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
  const server = createServer((request, response) => {
    const file = resolve(distRoot, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    if (!file.startsWith(distRoot + sep)) { response.writeHead(403).end(); return; }
    try {
      const body = readFileSync(file);
      response.writeHead(200, { 'Content-Type': contentTypes[extname(file)] || 'application/octet-stream' }).end(body);
    } catch { response.writeHead(404).end(); }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  const result = report.font = { status: 'BLOCKED', requests: [], responses: [], failures: [], fontFaces: [], actualFonts: [] };
  const started = Date.now();
  try {
    browser = await chromium.launch(browserOptions({ headless: true }));
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    page.on('request', r => { if (/fontsapi\.zeoseven\.com/.test(r.url())) result.requests.push(r.url()); });
    page.on('response', r => { if (/fontsapi\.zeoseven\.com/.test(r.url())) result.responses.push({ url: r.url(), status: r.status() }); });
    page.on('requestfailed', r => result.failures.push({ url: r.url(), error: r.failure()?.errorText }));
    const url = `http://127.0.0.1:${server.address().port}/guide.html`;
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 8000 });
    // Wait for the imported stylesheet to register Maple before requesting its glyphs.
    // An empty FontFaceSet before CSS arrives must not be mistaken for a font failure.
    await page.waitForFunction(() => [...document.fonts].some(f => /Maple Mono/i.test(f.family)), null, { timeout: 5000 });
    const prompt = page.locator('pre.code').first();
    await prompt.waitFor({ state: 'attached', timeout: 8000 });
    const fullText = await prompt.evaluate(el => {
      for (let p = el.parentElement; p; p = p.parentElement) if (p.matches('details')) p.open = true;
      return el.textContent;
    });
    result.sample = fullText.slice(0, 80);
    // The CDN splits Maple into unicode-range subsets, so request the element's own text rather than a generic sample.
    result.load = await page.evaluate(async text => {
      try {
        return await Promise.race([
          document.fonts.load('16px "Maple Mono NF CN"', text).then(faces => ({ faces: faces.map(f => ({ family: f.family, status: f.status })) })),
          new Promise(resolve => setTimeout(() => resolve({ timeout: true }), 7000)),
        ]);
      } catch (error) { return { error: String(error) }; }
    }, fullText);
    // Let the layout that follows the font swap settle before asking CDP which fonts produced glyphs.
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    result.fontFaces = await page.evaluate(() => [...document.fonts].map(f => ({ family: f.family, status: f.status })));
    // CDP reports fonts that actually produced glyphs, unlike computed font-family declarations.
    const cdp = await context.newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const root = (await cdp.send('DOM.getDocument')).root.nodeId;
    const nodeId = (await cdp.send('DOM.querySelector', { nodeId: root, selector: 'pre.code' })).nodeId;
    // Re-layout after the swap is not synchronous with the rAF; poll briefly (bounded) instead of trusting the first answer.
    const mapleGlyphs = fonts => fonts.some(f => /Maple Mono/i.test(f.familyName) && f.glyphCount > 0 && f.isCustomFont);
    for (const delay of [0, 250, 250, 500, 500, 1000]) {
      await page.waitForTimeout(delay);
      result.actualFonts = (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts;
      if (mapleGlyphs(result.actualFonts)) break;
    }
    await cdp.detach();
    const usedMaple = mapleGlyphs(result.actualFonts);
    const loadedMaple = result.fontFaces.some(f => /Maple Mono/i.test(f.family) && f.status === 'loaded');
    result.status = usedMaple && loadedMaple ? 'PASS' : 'BLOCKED';
    result.reason = result.status === 'PASS' ? 'Loaded Maple Mono FontFace and actual custom-font glyphs confirmed.' : 'Maple Mono actual rendering was not confirmed; inspect network/font evidence. Fallback matrix remains separate.';
    try { await prompt.screenshot({ path: join(output, 'font-http-prompt.png'), timeout: 3000 }); }
    catch (error) { result.screenshot = { status: 'NOT_RUN', reason: error.message }; }
    await context.close();
  } catch (error) {
    result.reason = error.message;
  } finally {
    result.elapsedMs = Date.now() - started;
    if (browser) await browser.close();
    server.close(); await once(server, 'close');
  }
  t.diagnostic(`Maple Mono actual rendering: ${result.status}. See readability-results.json; diagnostic completion is not font PASS.`);
});

// HUB-24：要讀的句子 16px 以上、每行不超過 40 個中文字、對比至少 4.5:1。
// 只量 main 內有 30 字以上的段落、清單、定義與表格儲存格；註解類（.small、.footnote 等）屬輔助文字，計入比例但不逐一要求 16px。
async function typeScale(page) {
  return page.evaluate(() => {
    const luminance = color => {
      const [r, g, b] = color.match(/[\d.]+/g).slice(0, 3).map(value => {
        value /= 255;
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const background = element => {
      for (let node = element; node; node = node.parentElement) {
        const parts = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
        if (parts && (parts.length < 4 || Number(parts[3]) > 0.5)) return getComputedStyle(node).backgroundColor;
      }
      return 'rgb(228, 228, 226)';
    };
    let total = 0, body = 0;
    const longLines = [], lowContrast = [];
    for (const element of document.querySelectorAll('main :is(p, li, dd, td)')) {
      if (!element.getClientRects().length || element.closest('[aria-hidden="true"], pre, textarea')) continue;
      const characters = (element.innerText.match(/[\u3400-\u9fff]/g) || []).length;
      if (characters < 30) continue;
      const style = getComputedStyle(element);
      const size = parseFloat(style.fontSize);
      total += characters;
      if (size >= 16) body += characters;
      const perLine = element.getBoundingClientRect().width / size;
      if (element.matches('p, li, dd') && perLine > 40) longLines.push(`${element.className || element.tagName} ${Math.round(perLine)}字`);
      const [light, dark] = [luminance(style.color), luminance(background(element))].sort((a, b) => b - a);
      if ((light + 0.05) / (dark + 0.05) < 4.5) lowContrast.push(element.className || element.tagName);
    }
    return { bodyShare: total ? body / total : 1, longLines: longLines.slice(0, 5), lowContrast: lowContrast.slice(0, 5) };
  });
}

test('readability: body type scale, line length and contrast (HUB-24)', { timeout: 120000 }, async () => {
  const browser = await chromium.launch(browserOptions({ headless: true }));
  report.typeScale = [];
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.route('https://fontsapi.zeoseven.com/**', route => route.abort());
      const page = await context.newPage();
      for (const [path] of pages) {
        await page.goto(pageUrl(path), { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => document.querySelectorAll('details').forEach(detail => { detail.open = true; }));
        const result = { path, width, ...await typeScale(page) };
        report.typeScale.push(result);
        assert.ok(result.bodyShare >= 0.8, `${path} at ${width}px: only ${Math.round(result.bodyShare * 100)}% of reading text is 16px or larger`);
        assert.deepEqual(result.longLines, [], `${path} at ${width}px: lines longer than 40 Chinese characters`);
        assert.deepEqual(result.lowContrast, [], `${path} at ${width}px: text below 4.5:1 contrast`);
      }
      await context.close();
    }
  } finally { await browser.close(); }
});

// HUB-34：第一眼的份量。算法：1280px、main 內、不展開任何收合區（summary 算），扣掉空白後的字數。
const firstViewBudget = { 'learning.html': 460, 'index.html': 330, 'claude-guide.html': 800, 'codex-models.html': 700, 'guide.html': 1450 };

test('HUB-34: each page opens within its visible-character budget', { timeout: 120000 }, async () => {
  // 走 HTTP：file:// 不會掛載 client.js，字數和讀者看到的不同。
  const server = await serveSite(), browser = await chromium.launch(browserOptions({ headless: true }));
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await blockExternal(context, server.base);
    const page = await context.newPage();
    const counts = {};
    for (const path of Object.keys(firstViewBudget)) {
      await page.goto(server.base + path, { waitUntil: 'networkidle' });
      counts[path] = await page.evaluate(() => {
        let total = 0;
        const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const parent = walker.currentNode.parentElement;
          if (parent.closest('script,style,noscript') || (parent.closest('details:not([open])') && !parent.closest('summary'))) continue;
          if (parent.checkVisibility({ checkVisibilityCSS: true })) total += walker.currentNode.data.replace(/\s/g, '').length;
        }
        return total;
      });
    }
    report.firstView = counts;
    for (const [path, limit] of Object.entries(firstViewBudget)) assert.ok(counts[path] > 0 && counts[path] <= limit, path + ': ' + counts[path] + ' > ' + limit);
  } finally { await browser.close(); await server.close(); }
});

// HUB-35：收合區全部打開後，量手機上每一段的行數與清單項目的間距。
test('HUB-35: opened sections stay readable on a phone', { timeout: 120000 }, async () => {
  const server = await serveSite(), browser = await chromium.launch(browserOptions({ headless: true }));
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await blockExternal(context, server.base);
    const page = await context.newPage(), problems = [];
    for (const path of Object.keys(firstViewBudget)) {
      await page.goto(server.base + path, { waitUntil: 'networkidle' });
      problems.push(...await page.evaluate(name => {
        const found = [], short = e => name + ' ' + e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40);
        for (const d of document.querySelectorAll('main details')) d.open = true;
        const block = 'p,ul,ol,div,table,pre,dl,figure';
        for (const e of document.querySelectorAll('main :is(p,li,dd)')) {
          if (!e.checkVisibility() || e.querySelector(block) || e.closest('pre,textarea,.sr-only')) continue;
          const text = e.textContent.trim(), links = [...e.querySelectorAll('a')].reduce((n, a) => n + a.textContent.length, 0);
          if (e.tagName === 'P' && /^(\d+\.\s|・)/.test(text)) found.push('用段落排清單：' + short(e));
          const range = document.createRange(); range.selectNodeContents(e);
          const lines = new Set([...range.getClientRects()].filter(r => r.width > 1).map(r => Math.round((r.top + r.bottom) / 2 / 8))).size;
          if (links < text.length / 2 && lines > 6 && e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight) > 6.5) found.push('一段超過 6 行：' + short(e));
        }
        for (const list of document.querySelectorAll('main :is(ul:not([class]),ol:not([class]),.steps)')) {
          if (!list.checkVisibility() || getComputedStyle(list).display !== 'block') continue;
          for (const [a, b] of [...list.children].slice(1).map((li, i) => [list.children[i], li])) {
            if (b.getBoundingClientRect().top - a.getBoundingClientRect().bottom < 11.5) { found.push('清單項目太近：' + short(b)); break; }
          }
        }
        for (const e of document.querySelectorAll('main p+p, main :is(ul,ol)+p, main p+:is(ul,ol)')) {
          const before = e.previousElementSibling;
          if (!e.checkVisibility() || !before.checkVisibility() || e.closest('.sr-only')) continue;
          const a = before.getBoundingClientRect(), b = e.getBoundingClientRect();
          if (b.top >= a.top + 4 && b.left < a.right && b.top - a.bottom < 3.5) found.push('兩段貼在一起：' + short(e));
        }
        return found;
      }, path));
    }
    report.crowded = problems;
    assert.deepEqual(problems, []);
  } finally { await browser.close(); await server.close(); }
});
