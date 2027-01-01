// 手機寬度逐頁檢查：水平溢出、正文、導覽與觸控換頁；Chromium 與 WebKit 各四種寬度。
import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium, webkit } from 'playwright';
import { pages } from '../src/pages.js';
import { artifacts, blockExternal, ready, serveSite, settle } from './site-server.mjs';

const out = await artifacts('mobile');
for (const [engine, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  for (const width of [320, 375, 390, 430]) {
    test(engine + ' ' + width + ' mobile reading, touch and lab performance audit', { timeout: 120000 }, async () => {
      const server = await serveSite({ delay: 100 }), browser = await launcher.launch(), report = [], failures = [];
      try {
        for (const [filename] of pages) {
          const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
          try {
            await blockExternal(context, server.base);
            await context.addInitScript(() => {
              const supported = PerformanceObserver.supportedEntryTypes || [];
              const data = { lcp: null, cls: null, supported: [...supported] };
              window.__mobilePerf = data;
              if (supported.includes('largest-contentful-paint')) new PerformanceObserver(list => { for (const e of list.getEntries()) data.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
              if (supported.includes('layout-shift')) {
                data.cls = 0; let first = 0, last = 0, sum = 0;
                new PerformanceObserver(list => {
                  for (const e of list.getEntries()) {
                    if (e.hadRecentInput) continue;
                    if (!first || e.startTime - last > 1000 || e.startTime - first > 5000) { first = e.startTime; sum = 0; }
                    last = e.startTime; sum += e.value; data.cls = Math.max(data.cls, sum);
                  }
                }).observe({ type: 'layout-shift', buffered: true });
              }
            });
            const page = await context.newPage(), errors = [];
            page.on('pageerror', e => errors.push(e.message));
            await page.goto(server.base + filename);
            // 轉址頁（HUB-23）載入後立即離開；等它抵達目的頁再量，否則量到一半執行環境會被銷毀。
            if (filename === 'luna-ultracode-guide.html') await page.waitForURL(url => url.pathname.endsWith('/codex-models.html'));
            await ready(page);
            await page.evaluate(() => document.fonts.ready); await settle(page);
            const metrics = await page.evaluate(() => {
              const visible = e => e.getClientRects().length && getComputedStyle(e).visibility === 'visible' && getComputedStyle(e).display !== 'none';
              const nav = [...document.querySelectorAll('nav[aria-label="全站導覽"] a')].filter(visible).map(e => { const r = e.getBoundingClientRect(); return { text: e.textContent.trim(), w: r.width, h: r.height, x: r.x, y: r.y }; });
              const targets = [...document.querySelectorAll('main button,main summary,main a[href]')].filter(visible).map(e => { const r = e.getBoundingClientRect(); return { text: e.textContent.trim().slice(0, 60), w: r.width, h: r.height, tag: e.tagName }; }).filter(x => x.w < 24 || x.h < 24);
              const blocks = [...document.querySelectorAll('main table,main pre')].filter(visible).map(e => { let box = e; while (box.parentElement && box !== document.body && !/auto|scroll/.test(getComputedStyle(box).overflowX)) box = box.parentElement; return { tag: e.tagName, width: e.scrollWidth, contained: box !== document.body }; });
              const images = [...document.querySelectorAll('main img')].map(e => ({ src: e.getAttribute('src')?.slice(0, 100), loading: e.loading, width: e.getAttribute('width'), height: e.getAttribute('height'), ratio: getComputedStyle(e).aspectRatio, complete: e.complete, naturalWidth: e.naturalWidth }));
              // 「接著學」末行不得只剩一兩個字（含標點）：逐字量位置才看得出實際換行。
              const orphans = [...document.querySelectorAll('.lab-next a :is(strong,span)')].filter(visible).map(element => {
                const lines = [], walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), range = document.createRange();
                let top = null;
                for (let node; (node = walker.nextNode());) {
                  let offset = 0;
                  for (const char of node.data) {
                    range.setStart(node, offset); range.setEnd(node, offset += char.length);
                    const rect = [...range.getClientRects()].pop();
                    if (!rect?.width) continue;
                    if (top === null || rect.top - top > rect.height / 2) { lines.push(''); top = rect.top; }
                    lines[lines.length - 1] += char;
                  }
                }
                const last = [...(lines.at(-1) || '').trim()];
                return lines.length > 1 && last.length <= 2 ? last.join('') : null;
              }).filter(Boolean);
              const p = window.__mobilePerf;
              return { viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, bodyWidth: document.body.scrollWidth, nav, smallTargets: targets, orphans, blocks, images, lcp: p.lcp, cls: p.cls, supported: p.supported, mainText: document.querySelector('main')?.textContent.trim().length || 0 };
            });
            // 實驗室樣本，不是現場數據：用真的觸控點跨專題導覽連結。
            const target = filename === 'learning.html' ? 'codex-models.html' : 'learning.html';
            const link = page.locator('nav[aria-label="全站導覽"] a[href$="' + target + '"]').last();
            const before = Date.now(); await link.tap();
            await page.waitForURL(server.base + target);
            await ready(page); await settle(page);
            report.push({ filename, ...metrics, tapToSettledMs: Date.now() - before, errors });
            if (metrics.documentWidth > metrics.viewport + 2) failures.push(filename + ' horizontal overflow: ' + metrics.documentWidth + ' > ' + metrics.viewport);
            // 404 頁本來就只有幾句話（HUB-39）。
            if (metrics.mainText < (filename === '404.html' ? 50 : 100) || errors.length) failures.push(filename + ' missing content or browser error');
            if (metrics.orphans.length) failures.push(filename + ' next-topic orphan line: ' + metrics.orphans.join('、'));
            if (metrics.nav.length < 4) failures.push(filename + ' missing navigation');
          } catch (e) { failures.push(filename + ': ' + String(e.stack || e)); }
          finally { await context.close(); }
        }
      } finally {
        await writeFile(resolve(out, engine + '-' + width + '.json'), JSON.stringify({ engine, width, networkDelayMs: 100, fontNetwork: 'blocked equally; fallback', report, failures }, null, 2));
        await browser.close(); await server.close();
      }
      assert.equal(report.length, pages.length, 'incomplete mobile audit'); assert.deepEqual(failures, []);
    });
  }
}

// 收合區全部打開後，指令框不能超出畫面又捲不動。只量有 pre 的頁面。
for (const [engine, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  test(engine + ' 320 expanded code blocks stay inside the screen or scroll', { timeout: 60000 }, async () => {
    const server = await serveSite(), browser = await launcher.launch();
    try {
      const context = await browser.newContext({ viewport: { width: 320, height: 844 }, isMobile: true, hasTouch: true });
      await blockExternal(context, server.base);
      const page = await context.newPage();
      for (const filename of ['claude-guide.html', 'guide.html']) {
        await page.goto(server.base + filename);
        await ready(page);
        const { shown, clipped } = await page.evaluate(() => {
          document.querySelectorAll('details').forEach(d => d.open = true);
          const blocks = [...document.querySelectorAll('pre')].filter(pre => pre.getClientRects().length);
          const scrolls = e => { for (; e && e !== document.body; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
          // 換行後行尾的空白會懸掛在框外、看不到，容許 3px。
          return { shown: blocks.length, clipped: blocks.filter(pre => !scrolls(pre) && (pre.scrollWidth > pre.clientWidth + 3 || pre.getBoundingClientRect().right > innerWidth + 1)).map(pre => pre.textContent.trim().slice(0, 40)) };
        });
        assert.ok(shown > 0, filename + ' has no visible code block');
        assert.deepEqual(clipped, [], filename);
      }
    } finally { await browser.close(); await server.close(); }
  });
}

// WCAG 1.4.12：讀者把行高、字距、詞距調大時，手冊大標不能撐出畫面。
for (const [engine, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  test(engine + ' guide headline fits with WCAG text spacing', { timeout: 60000 }, async () => {
    const server = await serveSite(), browser = await launcher.launch();
    try {
      for (const width of [320, 390, 768, 1280]) {
        const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 768, hasTouch: width < 768 });
        await blockExternal(context, server.base);
        const page = await context.newPage();
        await page.goto(server.base + 'guide.html');
        await page.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}' });
        await page.evaluate(() => document.fonts.ready); await settle(page);
        const [content, view] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        assert.ok(content <= view, width + 'px overflows: ' + content + ' > ' + view);
        await context.close();
      }
      // 沒調字距時大標維持兩行：不換行的範圍放寬，窄欄會多折出第三行。
      const page = await browser.newPage();
      await blockExternal(page.context(), server.base);
      for (const width of [320, 768, 1024, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(server.base + 'guide.html');
        await page.evaluate(() => document.fonts.ready); await settle(page);
        const lines = await page.locator('h1').evaluate(e => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
        assert.equal(lines, 2, width + 'px headline lines');
      }
    } finally { await browser.close(); await server.close(); }
  });
}

// 鍵盤使用者第一次按 Tab 就能略過導覽（HUB-11）。404 用打錯的深層網址開，<base> 才會起作用。
for (const [engine, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  test(engine + ' skip link is the first Tab stop and moves focus to main', { timeout: 60000 }, async () => {
    const server = await serveSite(), browser = await launcher.launch();
    try {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await blockExternal(context, server.base);
      const page = await context.newPage();
      for (const filename of [...pages.map(([name]) => name).filter(name => !['404.html', 'luna-ultracode-guide.html'].includes(name)), 'no/such/page']) {
        await page.goto(server.base + filename);
        await ready(page);
        const address = page.url();
        assert.equal(await page.locator('a.skip').count(), 1, filename);
        assert.ok(await page.locator('a.skip').evaluate(e => e.getBoundingClientRect().bottom <= 0), filename + ' skip link stays off screen');
        // WebKit 預設 Tab 不停在連結上，要按 Alt+Tab（和 macOS Safari 相同）。
        await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
        assert.equal(await page.evaluate(() => document.activeElement.textContent), '跳至主要內容', filename);
        assert.ok(await page.locator('a.skip').evaluate(e => e.getBoundingClientRect().top >= 0), filename + ' skip link shows on focus');
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(() => document.activeElement.tagName), 'MAIN', filename);
        assert.equal(page.url(), address, filename);
      }
    } finally { await browser.close(); await server.close(); }
  });
}

// 關掉 JavaScript 時，按了沒反應的控制項要藏起來，內容和操作圖不能跟著不見。
for (const [engine, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  test(engine + ' without JavaScript shows no dead control and keeps the content', { timeout: 120000 }, async () => {
    const server = await serveSite(), browser = await launcher.launch();
    try {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
      await blockExternal(context, server.base);
      const page = await context.newPage();
      for (const filename of ['learning.html', 'index.html', 'guide.html', 'codex-models.html', 'workflow.html', 'system-analysis.html', 'claude-guide.html']) {
        await page.goto(server.base + filename);
        for (let round = 0; round < 3; round++) {
          for (const summary of await page.locator('details:not([open]) > summary').all()) if (await summary.isVisible()) await summary.click();
        }
        // popovertarget 是原生行為，沒有 JavaScript 也能開。
        const dead = await page.locator('button:not([popovertarget]), input[type=search]').evaluateAll(list => list
          .filter(e => e.checkVisibility() && e.getClientRects().length).map(e => e.id || e.className || e.textContent.trim()));
        assert.deepEqual(dead, [], filename);
        // 藏掉「複製」鈕之後，提示詞原文要留著、讀得到。
        if (['workflow.html', 'system-analysis.html'].includes(filename)) {
          const prompts = await page.locator('.lab-prompt textarea').evaluateAll(list => list.map(e => e.checkVisibility() && e.value.length > 0));
          assert.ok(prompts.length > 0 && prompts.every(Boolean), filename + ' prompts stay readable');
        }
      }
      // 最後一頁是 Claude：兩種放大按鈕裡的操作圖都要看得到。
      for (const selector of ['.zoom-image img', '.guide-image img']) {
        const image = page.locator(selector).first();
        // 章節裡的圖延遲載入，捲到才有尺寸。
        await image.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await page.waitForFunction(e => e.complete && e.getBoundingClientRect().width > 200, await image.elementHandle(), { polling: 100 });
      }
      await page.goto(server.base + 'index.html');
      for (const label of ['PM／SA', '設計師', '工程／主管']) assert.ok(await page.getByText(label, { exact: true }).locator('visible=true').count(), label);
    } finally { await browser.close(); await server.close(); }
  });
}
