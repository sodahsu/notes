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
    const page = await context.newPage(), errors = [], scripted = options.javaScriptEnabled !== false;
    page.on('pageerror', error => errors.push(error.message));
    if (scripted) await page.clock.install({ time: 0 });
    await page.goto(server.base + 'workflow.html');
    if (scripted) { await ready(page); await page.evaluate(() => document.fonts.ready); }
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

// 第 3 步的互動圖。時間由測試推進，每個狀態才停得住。
async function play(page) {
  await page.clock.pauseAt(60000);
  const root = page.locator('.play'), say = root.getByRole('status');
  const folder = name => root.getByRole('button', { name: new RegExp(`^${name}：`) });
  const heard = words => say.filter({ hasText: words }).waitFor({ timeout: 5000 });
  return {
    root, say, folder, heard,
    tick: ms => page.clock.runFor(ms),
    states: () => root.locator('.play-folder').evaluateAll(all => all.map(e => e.dataset.state).join(' ')),
    merged: () => root.locator('.play-chip').evaluateAll(all => all.map(e => e.textContent.trim())),
  };
}

for (const engine of ['chromium', 'webkit']) {
  for (const width of [1280, 640, 390, 320]) {
    const touch = width < 768;
    test(`${engine} ${width} skill play: only tested work reaches the integration branch, one at a time`, { timeout: 60000 }, () => open(engine, { viewport: { width, height: 844 }, isMobile: touch, hasTouch: touch }, async page => {
      const { root, say, folder, heard, tick, states, merged } = await play(page);
      const layout = () => page.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth, ...[...document.querySelectorAll('.play > *')].map(e => Math.round(e.getBoundingClientRect().height))]);
      // 記號連同線寬都要在資料夾的框裡。
      const clipped = () => root.locator('.play-body').evaluateAll(all => all.filter(body => {
        const outer = body.getBoundingClientRect();
        return [...body.querySelectorAll('.play-pic > path')].some(mark => { const { left, right } = mark.getBoundingClientRect(); return left < outer.left + 3.5 || right > outer.right - 3.5; });
      }).length);
      const start = await layout();
      const check = async (label, expected, inside) => {
        assert.equal(await states(), expected, label);
        assert.deepEqual(await merged(), inside, label);
        assert.deepEqual(await layout(), start, '版面位移：' + label);
        const lines = await say.evaluate(el => { const range = document.createRange(); range.selectNodeContents(el); return new Set([...range.getClientRects()].map(r => Math.round(r.top / 8))).size; });
        assert.ok(lines <= 2, `訊息 ${lines} 行：${label}`);
      };
      // 還不能按的資料夾標 aria-disabled，但按了要有回應，所以略過 Playwright 的可按檢查。
      const press = async (target, words) => { await target[touch ? 'tap' : 'click']({ force: true }); await heard(words); };
      const call = root.getByRole('button', { name: /^(呼叫|重來)$/ });

      assert.match(await say.textContent(), /^\/feature-worktree-flow 做報名後台（虛構）$/);
      assert.equal(await root.getByRole('button').evaluateAll(all => all.filter(e => e.getBoundingClientRect().height < 44).length), 0, '有按鈕不到 44px');
      await press(folder('名單'), '先按「呼叫」');
      await check('還沒呼叫', 'wait wait wait', []);
      await press(call, '你當主調度');
      await check('同時開工', 'work work work', []);
      await press(folder('名單'), '還沒測完');
      await check('沒測完不能合併', 'work work work', []);
      await tick(3000);
      await heard('審核沒過');
      await check('各自測完', 'pass fail pass', []);
      // 機器人往左讓的位移要 0.3 秒，等到定位再判斷。
      for (let i = 0; i < 30 && await clipped(); i++) await page.waitForTimeout(50);
      assert.equal(await clipped(), 0, '打勾或打叉被切掉');
      await press(folder('名單'), '整合分支再測一次');
      await check('收一份', 'merged fail pass', ['名單 在測']);
      await press(folder('統計'), '先等這一條測完');
      await check('合一條測一次', 'merged fail pass', ['名單 在測']);
      await tick(1700);
      await press(folder('審核'), '退回去');
      await check('沒過的退回去', 'merged work pass', ['名單']);
      await tick(1800);
      await heard('審核、統計測過了');
      for (const name of ['統計', '審核']) { await press(folder(name), `${name}合進去了`); await tick(1100); }
      await heard('三份都合好');
      await check('全部合好', 'merged merged merged', ['名單', '審核', '統計']);
      assert.ok(await root.getByText('我看預覽').isVisible());
      await press(folder('名單'), '已經合併');
      await press(call, '你當主調度');
      await check('重來', 'work work work', []);
      await tick(3000);
      await heard('名單沒過');
      await check('換一份沒過', 'fail pass pass', []);
    }));
  }
}

test('chromium skill play: the keyboard alone finishes it, with no motion when the reader asked for less', { timeout: 60000 }, () => open('chromium', { reducedMotion: 'reduce' }, async page => {
  const { root, folder, heard, tick, states } = await play(page);
  const enter = async (name, words) => {
    assert.match(await page.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent), name);
    await page.keyboard.press('Enter');
    await heard(words);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  };
  await root.getByRole('button', { name: '呼叫' }).focus();
  await enter(/^呼叫$/, '你當主調度');
  await tick(3000);
  await page.keyboard.press('Tab');
  await enter(/^名單：測過了，合併$/, '名單合進去了');
  assert.equal(await folder('名單').evaluate(e => e === document.activeElement && e.getAttribute('aria-label')), '名單：已經合併，資料夾收掉了', '焦點留在剛按的那一顆');
  await tick(1100);
  await page.keyboard.press('Tab');
  await enter(/^審核：測試沒過，退回去$/, '退回去');
  await tick(1800);
  await enter(/^審核：測過了，合併$/, '審核合進去了');
  await tick(1100);
  await page.keyboard.press('Tab');
  await enter(/^統計：測過了，合併$/, '統計合進去了');
  await tick(1100);
  await heard('三份都合好');
  assert.equal(await states(), 'merged merged merged');
}));

test('chromium skill play: it hides without JavaScript and the step keeps its text', { timeout: 60000 }, () => open('chromium', { javaScriptEnabled: false }, async page => {
  assert.equal(await page.locator('.play').isVisible(), false);
  assert.ok(await page.locator('#worktree').getByText('Worktree 只隔開檔案').isVisible());
}));
