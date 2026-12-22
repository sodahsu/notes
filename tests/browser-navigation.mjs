// 跨頁導覽、返回鍵、query／hash、舊錨點、無 JS、換頁畫面連續性與版面對齊。測的是 dist/。
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { chromium, webkit } from 'playwright';
import { siteLinks } from '../scripts/navigation-head.mjs';
import { artifacts, blockExternal, ready, serveSite, settle } from './site-server.mjs';

const out = await artifacts('navigation');
const engines = [['chromium', chromium], ['webkit', webkit]];
const viewports = [{ width: 1280, height: 800 }, { width: 390, height: 844 }];
// Luna 併入 Codex 後（HUB-23），第二頁改用 Orca 入門頁：同樣使用 lab-nav、lab-footer 與 Hero 橘帶。
const names = ['learning.html', 'index.html'];
const canonicalOf = name => 'https://sodahsu.github.io/notes/' + (name === 'index.html' ? '' : name);
const orange = 'rgb(255, 74, 28)';
const canvas = 'rgb(228, 228, 226)';

async function withBrowser(launcher, viewport, run, { delay = 0, launch = {} } = {}) {
  const server = await serveSite({ delay });
  try {
    const browser = await launcher.launch(launch);
    try { await run(browser, server.base, viewport); }
    finally { await browser.close(); }
  } finally { await server.close(); }
}

async function withPage(browser, base, viewport, label, run, { javaScriptEnabled = true, reducedMotion = 'no-preference' } = {}) {
  const context = await browser.newContext({ viewport, javaScriptEnabled, reducedMotion });
  try {
    await blockExternal(context, base);
    const page = await context.newPage(), errors = [];
    page.on('crash', () => console.error(label + ' renderer crashed: ' + page.url()));
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (/hydration.*mismatch/i.test(m.text())) errors.push(m.text()); });
    await context.tracing.start({ screenshots: true, snapshots: true });
    try { await run(page, errors, context); }
    finally { await context.tracing.stop({ path: resolve(out, label + '.zip') }).catch(e => console.error(label + ' trace: ' + e.message)); }
  } finally { await context.close(); }
}

// 平滑捲動途中連結仍在移動，點擊會落在空白處；等捲動位置連續 10 個畫格不變再操作。
async function scrollSettled(page) {
  await page.evaluate(() => new Promise(done => {
    let last = scrollY, still = 0;
    const check = () => { still = scrollY === last ? still + 1 : 0; last = scrollY; if (still >= 10) done(); else requestAnimationFrame(check); };
    requestAnimationFrame(check);
  }));
}
async function checkUrl(page, expected) {
  await ready(page);
  assert.equal(page.url(), expected, 'full URL must survive hydration exactly');
  const hash = new URL(expected).hash;
  if (hash) await page.locator('[id=' + JSON.stringify(decodeURIComponent(hash.slice(1))) + ']').waitFor();
}
async function assertShell(page) {
  assert.equal(await page.locator('nav[aria-label="全站導覽"]').isVisible(), true);
  assert.equal(await page.locator('footer').isVisible(), true);
}
const heroStyle = (page, selector) => page.locator(selector).evaluate(el => [getComputedStyle(el).animationName, getComputedStyle(el).backgroundColor]);

async function exerciseInternal(page, base, errors, label) {
  await page.goto(base + names[0]);
  await ready(page);
  await page.screenshot({ path: resolve(out, label + '-learning.png') });
  await page.locator('.lab-nav a').filter({ hasText: /^Orca$/ }).click();
  await page.waitForURL(base + names[1]);
  await page.locator('#journey').waitFor();
  await ready(page);
  await assertShell(page);
  assert.deepEqual(await heroStyle(page, '.lab-hero-band'), ['none', orange]);
  await page.screenshot({ path: resolve(out, label + '-orca.png') });
  await page.locator('.lab-nav a').filter({ hasText: /^學習中心$/ }).click();
  await page.waitForURL(base + names[0]);
  await page.locator('.learning-main').waitFor();
  await ready(page);
  await page.locator('.topic-link[href$="codex-models.html"]').click();
  await page.waitForURL(base + 'codex-models.html');
  await page.locator('#luna-tasks').waitFor();
  await page.goBack();
  await page.waitForURL(base + names[0]);
  await page.locator('.learning-main').waitFor();
  await ready(page);
  await assertShell(page);
  assert.deepEqual(errors, []);
}

for (const [engine, launcher] of engines) {
  for (const viewport of viewports) {
    const label = engine + '-' + viewport.width;
    test(label + ' cross-page navigation and back button', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-internal', (page, errors) => exerciseInternal(page, base, errors, label)), { delay: 100 }));
    for (const delay of [0, 100]) {
      test(label + ' same-tab query/hash after history navigation, latency ' + delay, () => withBrowser(launcher, viewport, (browser, base, v) =>
        withPage(browser, base, v, label + '-same-tab-' + delay, async (page, errors) => {
          await exerciseInternal(page, base, errors, label + '-same-tab-' + delay);
          const expected = base + names[1] + '?sample=1#journey';
          const response = await page.goto(expected);
          assert.equal(response?.status(), 200);
          await checkUrl(page, expected);
          assert.deepEqual(errors, []);
        }), { delay }));
    }
    for (const [variant, suffix] of [['query', '?sample=1'], ['hash', '#journey'], ['combined', '?sample=1#journey']]) {
      test(label + ' fresh ' + variant + ' and reload', () => withBrowser(launcher, viewport, (browser, base, v) =>
        withPage(browser, base, v, label + '-fresh-' + variant, async (page, errors) => {
          await page.addInitScript(() => {
            const original = history.replaceState.bind(history);
            window.__notesHistoryWrites = [];
            history.replaceState = function (state, unused, url) {
              if (url != null) window.__notesHistoryWrites.push(new URL(String(url), location.href).href);
              return original(state, unused, url);
            };
          });
          const expected = base + names[1] + suffix;
          await page.goto(expected);
          await checkUrl(page, expected);
          assert.ok((await page.evaluate(() => window.__notesHistoryWrites)).every(url => url === expected), 'initial hydration must not rewrite URL');
          await page.reload();
          await checkUrl(page, expected);
          assert.ok((await page.evaluate(() => window.__notesHistoryWrites)).every(url => url === expected), 'reload hydration must not rewrite URL');
          assert.deepEqual(errors, []);
        })));
    }
    test(label + ' static content without JS', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-no-js', async page => {
        for (const name of names) {
          await page.goto(base + name);
          await page.locator('h1').waitFor();
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonicalOf(name));
        }
      }, { javaScriptEnabled: false })));
  }
}

// 換頁畫面連續性（#51）：每份新文件從第一個可繪製的畫格起就要有樣式、導覽與標題。
// 舊文件的取樣器換頁後就不存在，所以由 init script 讓每份文件各自記錄。
// DOM／樣式取樣只是代理指標，不能證明實體 Safari 合成出的像素。
function sampleFirstFrames() {
  const frames = window.__notesFrames = [];
  addEventListener('pagereveal', e => { window.__notesViewTransition = Boolean(e.viewTransition); });
  const visible = e => {
    if (!e) return false;
    const r = e.getBoundingClientRect(), style = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0;
  };
  const tick = () => {
    const band = document.querySelector('.lab-hero-band,[data-hero-band]');
    frames.push({
      t: performance.now(), path: location.pathname,
      nav: visible(document.querySelector('.lab-nav')), title: visible(document.querySelector('h1')),
      band: visible(band), bandColor: band ? getComputedStyle(band).backgroundColor : null,
      bandAnimation: band ? getComputedStyle(band).animationName : null,
      canvas: getComputedStyle(document.documentElement).backgroundColor,
    });
    if (frames.length < 20) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
async function navigateAndSample(page, base, name, heading, label) {
  await page.locator('.lab-nav a[href$="' + name + '"]').first().click();
  await page.waitForURL(base + name);
  await page.locator('h1').filter({ hasText: heading }).waitFor();
  await page.waitForFunction(() => window.__notesFrames.length >= 5);
  const { frames, viewTransition } = await page.evaluate(() => ({ frames: window.__notesFrames, viewTransition: window.__notesViewTransition }));
  await writeFile(resolve(out, label + '-frames.json'), JSON.stringify(frames, null, 2));
  assert.ok(frames.every(f => f.nav && f.title && f.band), 'blank or partial frame after navigation; see frame evidence');
  assert.ok(frames.every(f => f.bandColor === orange && f.canvas === canvas), 'unstyled frame after navigation');
  assert.ok(frames.every(f => f.bandAnimation === 'none'), 'hero animation replays after navigation');
  return viewTransition;
}
for (const [engine, launcher] of engines) {
  for (const viewport of viewports) {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const label = engine + '-' + viewport.width + '-paint-continuity-' + reducedMotion;
      test(label, () => withBrowser(launcher, viewport, (browser, base, v) =>
        withPage(browser, base, v, label, async (page, errors) => {
          await page.addInitScript(sampleFirstFrames);
          await page.goto(base + names[0]);
          await ready(page);
          await page.screenshot({ path: resolve(out, label + '-learning-before.png') });
          const expected = reducedMotion === 'no-preference';
          const first = await navigateAndSample(page, base, names[1], 'AI 開發協作與工作流程', label + '-to-orca');
          assert.equal(first, expected, 'view transition must follow prefers-reduced-motion');
          await page.screenshot({ path: resolve(out, label + '-orca.png') });
          const second = await navigateAndSample(page, base, names[0], 'AI 實務學習中心', label + '-to-learning');
          assert.equal(second, expected);
          await page.screenshot({ path: resolve(out, label + '-learning-after.png') });
          assert.deepEqual(errors, []);
        }, { reducedMotion }), { delay: 150 }));
    }
  }
}

// Codex 有自己的頁首與頁尾樣式，兩個方向與冷啟動都要走一次。
for (const [engine, launcher] of engines) {
  for (const viewport of viewports) {
    const label = engine + '-' + viewport.width + '-codex';
    test(label + ' route, shell, query/hash and reload', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label, async (page, errors) => {
        await page.goto(base + names[0]); await ready(page);
        const nav = page.locator('nav[aria-label="全站導覽"]');
        await nav.locator('a').filter({ hasText: /^Codex$/ }).click();
        await page.waitForURL(base + 'codex-models.html');
        await page.locator('#models').waitFor();
        await ready(page);
        await assertShell(page);
        assert.equal(await nav.getAttribute('class'), 'lab-nav');
        assert.deepEqual(await heroStyle(page, '.pilot-band'), ['none', orange]);
        await page.screenshot({ path: resolve(out, label + '.png') });
        await nav.locator('a').filter({ hasText: /^Orca$/ }).click();
        await page.waitForURL(base + names[1]);
        await page.locator('#journey').waitFor();
        await ready(page);
        await assertShell(page);
        await page.goBack(); await page.waitForURL(base + 'codex-models.html');
        await page.locator('#models').waitFor();
        assert.deepEqual(errors, []);
        const expected = base + 'codex-models.html?sample=1#models';
        await page.goto(expected); await checkUrl(page, expected);
        await page.reload(); await checkUrl(page, expected);
        assert.deepEqual(errors, []);
      }), { delay: 100 }));
    test(label + ' static content without JS', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-no-js', async page => {
        await page.goto(base + 'codex-models.html#models');
        await page.locator('#models').waitFor();
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonicalOf('codex-models.html'));
      }, { javaScriptEnabled: false })));
  }
}

// 有狀態的教材：實際換頁、直接進入／重新整理、舊網址別名。
for (const [engine, launcher] of engines) {
  for (const viewport of viewports) {
    const label = engine + '-' + viewport.width + '-all-lessons';
    test(label + ' Orca missions, case query and guide details', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-orca', async (page, errors) => {
        await page.goto(base + names[0]); await ready(page);
        await page.locator('nav[aria-label="全站導覽"] a').filter({ hasText: /^Orca$/ }).click();
        await page.waitForURL(base + 'index.html'); await ready(page);
        await page.locator('#mission-design').click();
        assert.equal(await page.locator('#missionPanel').getAttribute('aria-labelledby'), 'mission-design');
        assert.equal(await page.locator('#missionResult').isVisible(), true);
        await page.locator('#missionPromptDetails summary').click();
        assert.ok((await page.locator('#missionPrompt').inputValue()).length > 30);
        await page.locator('#missionGuide').click(); await page.waitForURL(base + 'guide.html?case=tutorial-design#tutorialLab');
        await ready(page);
        await page.locator('#tutorial-design[aria-selected=true]').waitFor();
        const first = await page.locator('#tutorialPrompt').inputValue();
        await page.locator('#tutorialNext').click(); assert.notEqual(await page.locator('#tutorialPrompt').inputValue(), first);
        await page.locator('#tutorialPrev').click(); assert.equal(await page.locator('#tutorialPrompt').inputValue(), first);
        await page.locator('#crossroles summary', { hasText: '12 種職能各負責什麼' }).click();
        await page.locator('#crossroles a.role-jump[href="#role-sa"]').click();
        assert.equal(await page.locator('#role-sa').evaluate(el => el.open), true);
        await assertShell(page);
        assert.deepEqual(errors, []);
      })));
    test(label + ' Claude practice, image dialog, deep links and return', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-claude', async (page, errors) => {
        await page.goto(base + names[0]); await ready(page);
        const nav = page.locator('nav[aria-label="全站導覽"]');
        await nav.locator('a').filter({ hasText: /^Claude$/ }).click(); await page.waitForURL(base + 'claude-guide.html');
        await ready(page);
        await page.locator('#guide-next').waitFor();
        const step = await page.locator('#step-title').innerText();
        await page.locator('#guide-next').click(); assert.notEqual(await page.locator('#step-title').innerText(), step);
        const image = page.locator('#guide-image'); await image.waitFor(); await image.click();
        await page.locator('#image-dialog[open]').waitFor();
        await page.locator('#close-image').click(); await page.locator('#image-dialog').waitFor({ state: 'hidden' });
        assert.equal(await image.evaluate(el => el === document.activeElement), true);
        await nav.locator('a').filter({ hasText: /^學習中心$/ }).click(); await page.waitForURL(base + names[0]);
        await ready(page);
        // 學習中心不再有直達章節的任務卡（HUB-13）；改從專題卡進 Claude，再用章節索引直達 #ch7。
        await page.locator('.topic-link[href$="claude-guide.html"]').click(); await page.waitForURL(base + 'claude-guide.html');
        await ready(page);
        await page.locator('.lab-page-header nav a[href$="#library"]').click(); await page.waitForURL(base + 'claude-guide.html#library');
        await scrollSettled(page);
        await page.locator('.chapter-nav a[href$="#ch7"]').click(); await page.waitForURL(base + 'claude-guide.html#ch7');
        await page.locator('#ch7').waitFor({ state: 'attached' });
        assert.equal(await page.locator('#ch7').evaluate(el => el.tagName === 'DETAILS' ? el.open : !el.closest('details') || el.closest('details').open), true);
        assert.deepEqual(errors, []);
      })));
    test(label + ' aliases and old anchors', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label + '-aliases', async (page, errors) => {
        for (const alias of ['', 'index.html', 'orca-openspec-designer-guide-with-ui.html']) {
          await page.goto(base + alias); await ready(page);
          assert.equal(page.url(), base + alias);
          assert.equal(await page.locator('.mission-tab').count(), 3);
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://sodahsu.github.io/notes/');
          await page.goto(base + alias + '#role-sa'); await page.waitForURL(base + 'guide.html#role-sa');
          await ready(page); assert.equal(await page.locator('#role-sa').evaluate(el => el.open), true);
        }
        const expected = base + 'guide.html?case=tutorial-engineering#tutorialLab';
        await page.goto(expected); await checkUrl(page, expected);
        await page.locator('#tutorial-engineering[aria-selected=true]').waitFor();
        await page.reload(); await checkUrl(page, expected);
        await page.locator('#tutorial-engineering[aria-selected=true]').waitFor();
        assert.deepEqual(errors, []);
      })));
  }
}

for (const [engine, launcher] of engines) {
  test(engine + ' all static entries including home aliases without JavaScript', () => withBrowser(launcher, viewports[1], (browser, base, v) =>
    withPage(browser, base, v, engine + '-all-no-js', async page => {
      for (const [name, canonical] of [['', ''], ['index.html', ''], ['orca-openspec-designer-guide-with-ui.html', ''], ['guide.html', 'guide.html'], ['claude-guide.html', 'claude-guide.html'], ['codex-models.html', 'codex-models.html'], ['learning.html', 'learning.html'], ['luna-ultracode-guide.html', 'codex-models.html']]) {
        await page.goto(base + name);
        await page.locator('h1').waitFor();
        assert.ok((await page.locator('main').textContent()).trim().length > 100, name + ' missing main content');
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://sodahsu.github.io/notes/' + canonical);
        if (canonical === '') assert.equal(await page.locator('.mission-tab').count(), 3);
      }
    }, { javaScriptEnabled: false })));
}

for (const [engine, launcher] of engines) {
  for (const viewport of viewports) {
    const label = engine + '-' + viewport.width + '-codex-inline';
    test(label + ' inline links: anchors stay in the document, cross-topic links land on the section', () => withBrowser(launcher, viewport, (browser, base, v) =>
      withPage(browser, base, v, label, async (page, errors) => {
        await page.goto(base + 'codex-models.html'); await ready(page);
        await page.evaluate(() => window.__notesInlineDocument = 1);
        await page.getByRole('link', { name: '延伸：Luna × UltraCode 分工 →', exact: true }).click();
        await page.waitForURL(base + 'codex-models.html#luna');
        await page.locator('#luna').waitFor();
        assert.equal(await page.evaluate(() => window.__notesInlineDocument), 1, 'same-page anchor must not reload');
        await page.goBack(); await page.waitForURL(base + 'codex-models.html');
        await page.getByRole('link', { name: 'Orca 完整協作教學 →', exact: true }).click();
        await page.waitForURL(base + 'guide.html#orchestration');
        await ready(page);
        await page.locator('#orchestration').waitFor();
        assert.deepEqual(errors, []);
      }), { delay: 100 }));
  }
  test(engine + ' inline Codex links work without JS', () => withBrowser(launcher, viewports[1], (browser, base, v) =>
    withPage(browser, base, v, engine + '-codex-inline-no-js', async page => {
      await page.goto(base + 'codex-models.html');
      await page.getByRole('link', { name: 'Orca 完整協作教學 →', exact: true }).click();
      await page.waitForURL(base + 'guide.html#orchestration');
      assert.equal(await page.locator('#orchestration').count(), 1);
    }, { javaScriptEnabled: false })));
}

for (const [engine, launcher] of engines) {
  test(engine + ' speculation rules cover same-site pages only', () => withBrowser(launcher, viewports[0], (browser, base, v) =>
    withPage(browser, base, v, engine + '-speculation-selector', async page => {
      await page.goto(base + 'codex-models.html'); await ready(page);
      const { matched, skipped } = await page.evaluate(selector => {
        const all = [...document.querySelectorAll('a[href]')];
        const href = a => a.getAttribute('href');
        return { matched: all.filter(a => a.matches(selector)).map(href), skipped: all.filter(a => !a.matches(selector)).map(href) };
      }, siteLinks);
      for (const nav of ['learning.html', 'claude-guide.html', 'index.html']) assert.ok(matched.includes(nav), nav + ' not preloadable');
      assert.ok(matched.every(href => /^[\w-]+\.html([?#]|$)/.test(href)), JSON.stringify(matched));
      assert.ok(skipped.some(href => href.startsWith('https://')) && skipped.some(href => href.startsWith('#')), 'external and in-page links must be skipped');
    })));
}
// 自動化連線會讓 Chromium 停用 prerender（PrerenderingDisabledByDevTools），
// 能驗的是「表達意圖時瀏覽器有依規則嘗試預載目標頁」。headless shell 不含此功能，用完整版。
test('chromium navigation intent attempts to preload Claude before click', () => withBrowser(chromium, viewports[0], (browser, base, v) =>
  withPage(browser, base, v, 'chromium-intent-preload', async (page, errors, context) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Preload.enable');
    const attempts = [];
    cdp.on('Preload.prerenderStatusUpdated', event => attempts.push(event.key.url));
    await page.goto(base + 'learning.html'); await ready(page);
    assert.deepEqual(attempts, [], 'no preload before intent');
    await page.locator('nav[aria-label="全站導覽"] a').filter({ hasText: /^Claude$/ }).hover();
    for (let i = 0; i < 100 && !attempts.length; i++) await page.waitForTimeout(50);
    assert.deepEqual([...new Set(attempts)], [base + 'claude-guide.html']);
    assert.equal(page.url(), base + 'learning.html');
    assert.deepEqual(errors, []);
  }), { launch: { channel: 'chromium' } }));

// #68: screenshot-visible mission card alignment, across actual breakpoints.
for (const [engine, launcher] of engines) {
  for (const width of [320, 390, 768, 1024, 1280, 1440]) {
    const label = engine + '-' + width + '-mission-alignment';
    test(label, () => withBrowser(launcher, { width, height: 900 }, (browser, base, v) =>
      withPage(browser, base, v, label, async (page, errors) => {
        await page.goto(base + 'index.html#journey'); await ready(page);
        await page.evaluate(() => document.fonts.ready); await settle(page);
        const measure = () => page.evaluate(() => {
          const rect = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; };
          const section = document.querySelector('#journey'), meta = section.querySelector('.lab-section-meta');
          return { viewport: innerWidth, overflow: document.documentElement.scrollWidth - innerWidth, meta: rect(meta), label: rect(meta.querySelector('span')), eyebrow: rect(meta.querySelector('small')), cards: [...section.querySelectorAll('.mission-tab')].map(e => ({ box: rect(e), number: rect(e.querySelector('.mission-n')), title: rect(e.querySelector('strong')), hint: rect(e.querySelector('small')) })) };
        });
        const verify = m => {
          assert.equal(m.cards.length, 3); assert.ok(m.overflow <= 2, 'horizontal overflow');
          for (const x of [m.meta, m.label, m.eyebrow, ...m.cards.flatMap(c => [c.box, c.number, c.title, c.hint])]) assert.ok(x.x >= -1 && x.right <= m.viewport + 1, 'element outside viewport: ' + JSON.stringify(x));
          if (width >= 768) {
            for (const key of ['box', 'number', 'title', 'hint']) {
              const ys = m.cards.map(c => c[key].y); assert.ok(Math.max(...ys) - Math.min(...ys) <= 2, key + ' row misaligned ' + JSON.stringify(ys));
            }
          } else {
            assert.ok(m.cards.every((c, i) => i === 0 || c.box.y >= m.cards[i - 1].box.bottom - 1), 'mobile cards overlap');
            assert.ok(m.cards.every(c => Math.abs(c.box.x - m.cards[0].box.x) <= 1), 'mobile not single column');
          }
        };
        const initial = await measure(); verify(initial);
        await page.locator('#journey').screenshot({ path: resolve(out, label + '-initial.png'), animations: 'disabled' });
        const tabs = page.locator('.mission-tab');
        for (let i = 0; i < 3; i++) {
          await tabs.nth(i).click(); assert.equal(await tabs.nth(i).getAttribute('aria-selected'), 'true');
          assert.equal(await page.locator('#missionResult').isVisible(), true);
          const mission = JSON.parse(await page.locator('#missionData').textContent())[i];
          assert.equal(await page.locator('#missionAfterTitle').innerText(), mission.afterTitle);
          assert.deepEqual(await page.locator('#missionOutputs li').allTextContents(), mission.outputs.map(([name, text]) => name + text));
          assert.equal(await page.locator('#' + 'reveal' + 'Mission').count(), 0); assert.equal(await page.locator('.' + 'skele' + 'ton').count(), 0);
          verify(await measure());
        }
        await tabs.nth(2).focus(); await tabs.nth(2).press('Home'); assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true'); assert.equal(await page.locator('#missionResult').isVisible(), true);
        verify(await measure());
        await writeFile(resolve(out, label + '.json'), JSON.stringify({ initial, final: await measure() }, null, 2));
        assert.deepEqual(errors, []);
      })));
  }
}

// #72: verify actual text bounds, not just card boxes (overflow:clip can hide overflow).
async function assertJourneyReflow(page, label) {
  await page.evaluate(() => document.fonts.ready); await settle(page);
  const m = await page.evaluate(() => {
    const section = document.querySelector('#journey'), vv = visualViewport;
    const rect = r => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width });
    const texts = [];
    const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim() || node.parentElement.closest('.sr-only,noscript,[aria-hidden=true]')) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      for (const r of range.getClientRects()) if (r.width && r.height) texts.push({ text: node.textContent.trim().slice(0, 80), ...rect(r) });
    }
    const cards = [...section.querySelectorAll('.mission-tab')].map(e => rect(e.getBoundingClientRect()));
    const root = section.closest('.index-page');
    const container = section.closest('.lab-container');
    const box = selector => rect(section.querySelector(selector).getBoundingClientRect());
    return { wide: matchMedia('(min-width: 768px)').matches, columnGap: parseFloat(getComputedStyle(section).columnGap) || 0, container: rect(container.getBoundingClientRect()), missions: box('.missions'), panel: box('.try-panel'), desc: box('.section-desc'), innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, dpr: devicePixelRatio, cssZoom: getComputedStyle(document.documentElement).zoom, visual: { width: vv.width, scale: vv.scale, left: vv.offsetLeft }, section: rect(section.getBoundingClientRect()), root: rect(root.getBoundingClientRect()), meta: rect(section.querySelector('.lab-section-meta').getBoundingClientRect()), title: rect(section.querySelector('.lab-section-title').getBoundingClientRect()), cards, texts };
  });
  await writeFile(resolve(out, label + '.json'), JSON.stringify(m, null, 2));
  assert.ok(m.scrollWidth <= m.clientWidth + 2, 'document overflow');
  assert.ok(m.section.left >= 8 && m.section.right <= m.clientWidth - 8, 'missing reading gutter ' + JSON.stringify(m.section));
  assert.ok(Math.abs(m.section.left - m.container.left) <= 1 && Math.abs(m.section.right - m.container.right) <= 1, 'reading area does not match outer container ' + JSON.stringify({ section: m.section, container: m.container }));
  assert.ok(m.section.width <= 1201, 'reading area exceeds max width');
  assert.ok(Math.abs(m.section.left - (m.clientWidth - m.section.right)) <= 2, 'reading area not centered');
  const blocks = { title: m.title, desc: m.desc, missions: m.missions, panel: m.panel };
  let contentLeft = m.section.left;
  if (m.wide) {
    assert.ok(m.meta.right <= m.title.left + 1, 'chapter label should be left of title');
    assert.ok(Math.abs(m.meta.top - m.title.top) <= 2, 'chapter label and title should share a row');
    assert.ok(Math.abs(m.meta.left - m.section.left) <= 1, 'chapter label should start at section edge');
    // 第 4 欄左緣＝三個欄寬加三個欄距。
    contentLeft = m.section.left + 3 * ((m.section.width - 11 * m.columnGap) / 12 + m.columnGap);
  } else {
    assert.ok(m.meta.bottom <= m.title.top + 1, 'chapter label should be above title');
    for (const [name, b] of Object.entries(blocks)) if (name !== 'desc') assert.ok(Math.abs(b.right - m.section.right) <= 1, name + ' should fill single column');
  }
  for (const [name, b] of Object.entries(blocks)) assert.ok(Math.abs(b.left - contentLeft) <= 2, name + ' left edge misaligned ' + JSON.stringify({ expected: contentLeft, actual: b.left }));
  if (m.wide) for (const name of ['title', 'missions', 'panel']) assert.ok(Math.abs(blocks[name].right - m.section.right) <= 1, name + ' should end at section edge');
  else assert.ok(m.cards.every((c, i) => Math.abs(c.left - m.cards[0].left) <= 1 && (i === 0 || c.top >= m.cards[i - 1].bottom - 1)), 'mission cards not single column');
  for (const x of [...m.cards, ...m.texts]) assert.ok(x.left >= m.section.left - 1 && x.right <= m.section.right + 1, 'clipped text or control ' + JSON.stringify(x));
  return m;
}
for (const [engine, launcher] of engines) {
  for (const width of [820, 960, 1128, 1200, 1536]) {
    const label = engine + '-' + width + '-journey-reflow';
    test(label, () => withBrowser(launcher, { width, height: 900 }, (browser, base, v) =>
      withPage(browser, base, v, label, async (page, errors) => {
        await page.goto(base + 'index.html#journey'); await ready(page);
        const tabs = page.locator('.mission-tab');
        for (let i = 0; i < 3; i++) { await tabs.nth(i).click(); await assertJourneyReflow(page, label + '-' + i); }
        await page.locator('#missionPromptDetails summary').click(); await assertJourneyReflow(page, label + '-prompt');
        await page.locator('#journey').scrollIntoViewIfNeeded(); await page.screenshot({ path: resolve(out, label + '-viewport.png') });
        assert.deepEqual(errors, []);
      })));
  }
}
for (const zoom of [1.25, 1.5, 2]) {
  const label = 'chromium-real-zoom-' + Math.round(zoom * 100) + '-journey';
  test(label, { timeout: 90000 }, () => withBrowser(chromium, viewports[0], async (_, base) => {
    const profile = await mkdtemp(resolve(tmpdir(), 'notes-journey-zoom-'));
    let context;
    try {
      await mkdir(resolve(profile, 'Default'));
      await writeFile(resolve(profile, 'Default/Preferences'), JSON.stringify({ partition: { default_zoom_level: { x: Math.log(zoom) / Math.log(1.2) } } }));
      context = await chromium.launchPersistentContext(profile, { channel: 'chromium', headless: true, viewport: null, args: ['--window-size=1280,900'] });
      await blockExternal(context, base);
      const page = context.pages()[0] || await context.newPage();
      await page.goto(base + 'index.html#journey'); await ready(page);
      const m = await assertJourneyReflow(page, label + '-initial');
      assert.ok(Math.abs(m.dpr - zoom) < .05 && m.visual.scale === 1 && m.cssZoom === '1', 'real browser zoom not applied: ' + JSON.stringify({ dpr: m.dpr, visual: m.visual, cssZoom: m.cssZoom }));
      await page.locator('.mission-tab').nth(2).click();
      await assertJourneyReflow(page, label + '-selected');
      await page.evaluate(() => document.querySelector('#journey').scrollIntoView({ block: 'start', inline: 'nearest' }));
      const cdp = await context.newCDPSession(page);
      try {
        const v = (await cdp.send('Page.getLayoutMetrics')).cssVisualViewport;
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
        const png = Buffer.from(data, 'base64');
        assert.ok(Math.abs(png.readUInt32BE(16) - Math.round(v.clientWidth * m.dpr)) <= 1, 'screenshot does not cover physical viewport');
        await writeFile(resolve(out, label + '.png'), png);
      } finally { await cdp.detach(); }
    } finally { await context?.close(); await rm(profile, { recursive: true, force: true }); }
  }));
}
