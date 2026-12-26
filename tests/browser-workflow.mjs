// HUB-36：「我的 AI 工作流程」頁的互動。兩種瀏覽器都跑，中文斷行和格線在 Safari 會不一樣。
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { browserOptions } from './helpers.mjs';
import { blockExternal, ready, serveSite } from './site-server.mjs';

async function open(engine, options, run) {
  const server = await serveSite(), browser = await (engine === 'webkit' ? webkit.launch() : chromium.launch(browserOptions()));
  try {
    const context = await browser.newContext(options);
    await blockExternal(context, server.base);
    // 複製一律失敗，才會出現最長的那句訊息。
    await context.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(Error('denied')) } }));
    const page = await context.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(server.base + 'workflow.html');
    if (options.javaScriptEnabled !== false) { await ready(page); await page.evaluate(() => document.fonts.ready); }
    await run(page);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); await server.close(); }
}

for (const engine of ['chromium', 'webkit']) {
  for (const width of [1280, 768, 390, 320]) {
    test(`${engine} ${width} copy message: it never covers the prompt title, button or text`, { timeout: 60000 }, () => open(engine, { viewport: { width, height: 844 } }, async page => {
      const boxes = page.locator('.prompt-box');
      assert.equal(await boxes.count(), 3);
      for (const box of await boxes.all()) {
        await box.getByRole('button', { name: '複製' }).click();
        await box.getByRole('status').filter({ hasText: '請手動複製' }).waitFor();
        assert.deepEqual(await box.evaluate(el => {
          const text = node => { const range = document.createRange(); range.selectNodeContents(node); return [...range.getClientRects()]; };
          const message = text(el.querySelector('[role=status]'));
          const others = { 標題: text(el.firstElementChild), 按鈕: [el.querySelector('button').getBoundingClientRect()], 文字框: [el.querySelector('textarea').getBoundingClientRect()] };
          return Object.keys(others).filter(name => others[name].some(a => message.some(b => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)));
        }), []);
      }
    }));
  }
}
