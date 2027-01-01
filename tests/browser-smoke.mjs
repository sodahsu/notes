import { browserOptions } from './helpers.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, sep } from 'node:path';
import { after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { chromium } from 'playwright';

const spec = readFileSync(resolve('SPEC.md'), 'utf8');
function contractIds(name, pattern) {
  const startTag = '<!-- ' + name + ':start -->';
  const endTag = '<!-- ' + name + ':end -->';
  const start = spec.indexOf(startTag);
  const end = spec.indexOf(endTag, start);
  assert.ok(start >= 0 && end > start, 'missing spec contract ' + name);
  return spec.slice(start + startTag.length, end).split('\n')
    .map(line => line.split('|')[1]?.trim()).filter(value => value && pattern.test(value));
}
const navigation = contractIds('chapter-group-contract', /^(?!id$)[a-z][a-z0-9-]*$/);
const sections = contractIds('page-section-contract', /^(?!id$)[a-z][a-z0-9-]*$/);
const roles = contractIds('role-contract', /^role-[a-z0-9-]+$/);
const problemCases = contractIds('problem-case-contract', /^(?!id$)[a-z][a-z0-9-]*$/);
const root = resolve(process.env.TEST_HTML_ROOT || 'dist');
const server = createServer(async (req,res) => {
  // 網址結尾是 / 時回該資料夾的 index.html，和正式主機一樣（站內連到入門頁寫 ./）。
  const path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/$/, '/index.html'));
  if (!path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
  try { const data=await readFile(path); const type={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png'}[extname(path)] || 'application/octet-stream'; res.writeHead(200,{'Content-Type':type}).end(data); } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
after(() => server.close());
const getPageUrl = path => `http://127.0.0.1:${server.address().port}/${path}`;
const pageUrl = getPageUrl('guide.html');
const homeUrl = getPageUrl('index.html');
async function serveDist() {
  const root = resolve(process.env.TEST_HTML_ROOT || 'dist');
  const server = createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + pathname.replace(/\/$/, '/index.html'));
    if (!file.startsWith(root + sep) && file !== root) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = readFileSync(file);
      const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.css') ? 'text/css; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'application/octet-stream';
      response.writeHead(200, {'content-type': type}).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolveListen);
  });
  const address = server.address();
  return {server, origin: `http://127.0.0.1:${address.port}`};
}
// HUB-06：唯一的第三方腳本是正式站上的 GA4。把正式網址換成本機候選站，Google 的請求全部攔下，不送出任何資料。
test('HUB-06 real Chromium: the production URL loads GA4 and no other third party', async () => {
  const browser = await chromium.launch(browserOptions({ headless: true }));
  try {
    const external = [];
    const serve = context => context.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin === 'https://sodahsu.github.io' && url.pathname.startsWith('/notes/')) {
        const file = resolve(root, url.pathname.slice('/notes/'.length) || 'index.html');
        const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' }[extname(file)];
        return route.fulfill({ body: readFileSync(file), contentType: type });
      }
      external.push(url.href);
      return route.fulfill({ body: '', contentType: 'text/javascript' });
    });
    // 自動瀏覽器本來就不載入 GA4；要驗證讀者的情況，得先蓋掉自動化標記。
    const robot = await browser.newContext();
    await serve(robot);
    const robotPage = await robot.newPage();
    await robotPage.goto('https://sodahsu.github.io/notes/', { waitUntil: 'networkidle' });
    await robotPage.waitForTimeout(1000);
    assert.deepEqual(external, [], 'automated browser');
    const context = await browser.newContext();
    await context.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
    await serve(context);
    const page = await context.newPage();
    for (const path of ['', 'learning.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'workflow.html', 'system-analysis.html']) {
      external.length = 0;
      await page.goto('https://sodahsu.github.io/notes/' + path, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => window.gtag);
      await page.waitForLoadState('networkidle');
      assert.deepEqual(external, ['https://www.googletagmanager.com/gtag/js?id=G-0W97NGQBF3'], path);
    }
  } finally { await browser.close(); }
});

const viewports = [
  { name: 'desktop', viewport: { width: 1280, height: 800 } },
  { name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true },
];

for (const device of viewports) {
  test('real Chromium ' + device.name + ': user journey, role prompts and watchdog', async () => {
    const browser = await chromium.launch(browserOptions({ headless: true }));
    try {
      const context = await browser.newContext({
        viewport: device.viewport,
        isMobile: Boolean(device.isMobile),
        hasTouch: Boolean(device.isMobile),
      });
      const page = await context.newPage();
      const exceptions = [];
      page.on('pageerror', error => exceptions.push(error.message));
      await page.goto(pageUrl, { waitUntil: 'networkidle' });

      // HUB-12：章節列就是目錄；只有「第一次開始」攤開
      const rows = page.locator('details.chapter-row');
      assert.deepEqual(await rows.evaluateAll(all => all.map(d => d.id)), navigation.filter(id => id !== 'quickstart'));
      assert.equal(await page.locator('details.chapter-row[open]').count(), 0);
      assert.equal(await page.locator('#quickstart h2').isVisible(), true);

      // HUB-22：hero 只留第一個任務一個行動
      assert.equal(await page.locator('.hero a.entry, .hero .cta-row').count(), 0);
      const cta = page.locator('[data-hero-band] a[href="#quickstart"]');
      assert.equal(await cta.count(), 1);
      await cta.click();
      await page.waitForFunction(() => location.hash === '#quickstart');
      const openChapter = async id => {
        await page.locator('#' + id + ' > summary').click();
        assert.equal(await page.locator('#' + id).evaluate(el => el.open), true, '#' + id + ' opens');
      };

      const journey = page.locator('#journey');
      const examples = journey.locator('article.card');
      assert.equal(await examples.count(), 3, 'three practical task examples');
      await openChapter('journey');
      await page.locator('#tutorial-practice > summary').click();
      // 三個案例的步驟只在互動教學留一份，順序與案例卡一致
      const walkthroughs = JSON.parse(await page.locator('#tutorialData').textContent());
      for (let i = 0; i < 3; i++) {
        const text = await examples.nth(i).innerText();
        assert.ok(text.includes('成果：'), 'example must show an output');
        assert.ok(text.includes('適合：'), 'example must say when it fits');
        assert.ok(walkthroughs[i].steps.length >= 3 && (text + JSON.stringify(walkthroughs[i].steps)).length > 150, 'example must explain the work, not just name a feature');
      }
      const levels = journey.locator('.grid.four a.entry');
      assert.equal(await levels.count(), 4, 'four progressive learning levels');

      const tutorial = page.locator('#tutorialLab');
      const tabs = tutorial.locator('[role="tab"]');
      const expectedTutorialIds = ["tutorial-pm-sa", "tutorial-design", "tutorial-engineering"];
      assert.equal(await tabs.count(), expectedTutorialIds.length, "three interactive tutorial tabs");
      assert.equal(await tabs.nth(0).getAttribute("aria-selected"), "true");
      assert.equal(await page.locator("#tutorialPanel").getAttribute("aria-labelledby"), expectedTutorialIds[0]);
      assert.ok((await page.locator("#tutorialPrompt").inputValue()).length > 30);
      assert.equal(await page.locator("#tutorialPrev").isDisabled(), true);

      // Free reading: no completion tracking or prerequisite to advance.
      assert.equal(await page.locator("#tutorialComplete, #tutorialProgress, #tutorialProgressText").count(), 0);
      assert.equal(await page.locator("#tutorialNext").isEnabled(), true);
      const firstPrompt = await page.locator("#tutorialPrompt").inputValue();
      await page.locator("#tutorialNext").click();
      assert.ok((await page.locator("#tutorialStepIndex").innerText()).includes("2 / 4"));
      await page.locator("#tutorialPrev").click();
      assert.equal(await page.locator("#tutorialPrompt").inputValue(), firstPrompt);

      // Missing clipboard support must be honest and leave selectable text.
      await page.evaluate(() => {
        Object.defineProperty(navigator, "clipboard", {configurable: true, value: undefined});
      });
      await page.locator("#tutorialCopy").click();
      assert.ok((await page.locator("#tutorialCopyStatus").innerText()).includes("無法自動複製"));
      const selected = await page.locator("#tutorialPrompt").evaluate(el =>
        el.selectionEnd - el.selectionStart === el.value.length);
      assert.equal(selected, true);

      // Switching cases resets the displayed step without tracking completion.
      await tabs.nth(1).click();
      assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
      assert.equal(await tabs.nth(0).getAttribute("aria-selected"), "false");
      assert.equal(await page.locator("#tutorialPanel").getAttribute("aria-labelledby"), expectedTutorialIds[1]);
      assert.ok((await page.locator("#tutorialStepIndex").innerText()).includes("1 / 4"));
      assert.notEqual(await page.locator("#tutorialPrompt").inputValue(), firstPrompt);

      // Exercise success path with a deterministic stub, not system clipboard.
      await page.evaluate(() => {
        window.__copiedTutorialPrompt = "";
        Object.defineProperty(navigator, "clipboard", {configurable: true, value: {
          writeText: async text => {window.__copiedTutorialPrompt = text;}
        }});
      });
      await page.locator("#tutorialCopy").click();
      assert.ok((await page.locator("#tutorialCopyStatus").innerText()).includes("已複製"));
      assert.equal(
        await page.evaluate(() => window.__copiedTutorialPrompt),
        await page.locator("#tutorialPrompt").inputValue()
      );

      // Arrow-key access follows WAI-ARIA tabs behavior and updates focus.
      await tabs.nth(1).focus();
      await page.keyboard.press("ArrowRight");
      assert.equal(await tabs.nth(2).getAttribute("aria-selected"), "true");
      assert.equal(await tabs.nth(2).evaluate(el => document.activeElement === el), true);
      assert.ok((await page.locator("#tutorialStepIndex").innerText()).includes("1 / 5"));
      for (let i = 1; i < 5; i++) {
        await page.locator("#tutorialNext").click();
        assert.ok((await page.locator("#tutorialStepIndex").innerText()).includes((i+1) + " / 5"));
      }
      assert.equal(await page.locator("#tutorialNext").isDisabled(), true);
      assert.ok((await page.locator("#tutorialReview").innerText()).includes("人工"));
      await tabs.nth(0).click();
      assert.ok((await page.locator("#tutorialStepIndex").innerText()).includes("1 / 4"));

      const quickstart = page.locator('#quickstart');
      assert.ok((await quickstart.innerText()).includes('只整理文件、不改檔案？不用開工作樹'));
      const lesson = page.locator('#git-worktree');
      assert.equal(await lesson.isVisible(), true, 'Git lesson visible without expanding');
      assert.equal(await lesson.evaluate(el => Boolean(el.closest('details'))), false);
      assert.equal(await lesson.locator('.flow-map').isVisible(), true);
      assert.equal(await lesson.evaluate(el => Boolean(el.compareDocumentPosition(document.querySelector('#orca-ui-first-loop')) & Node.DOCUMENT_POSITION_FOLLOWING)), true, 'lesson precedes the first task');

      await openChapter('problems');
      const problemButtons = page.locator('#problemNav button');
      assert.equal(await problemButtons.count(), problemCases.length);
      for (let i = 0; i < problemCases.length; i++) {
        await problemButtons.nth(i).click();
        assert.equal((await page.locator('#problemKicker').innerText()).trim(), '痛點 ' + (i + 1));
        assert.equal(await problemButtons.nth(i).getAttribute('aria-current'), 'true');
        assert.ok((await page.locator('#problemPrompt').innerText()).length > 10);
      }

      await openChapter('crossroles');
      const roleFolds = page.locator('#crossroles details[id^="role-"]');
      assert.equal(await roleFolds.count(), roles.length, 'all contracted roles');
      for (let i = 0; i < roles.length; i++) {
        await page.locator('#' + roles[i] + ' > summary').click();
        assert.equal(await page.locator('#' + roles[i]).evaluate(el => el.open), true);
        assert.ok((await page.locator('#' + roles[i] + ' pre.code').innerText()).length > 20);
      }

      const uiGuide = page.locator('#orchestration');
      const uiGuideText = await uiGuide.textContent();
      const quickstartText = await page.locator('#quickstart').textContent();
      const firstTask = await page.locator('#orca-ui-first-loop').innerText();
      for (const term of ['第一個任務', '15–20 分鐘', 'Add Repo', 'orca-ui-practice', '只在 README 新增一個小節', 'AI 說完成不算，你看過才算']) {
        assert.ok(firstTask.includes(term), 'first task must be visible without expanding: ' + term);
      }
      for (const term of ['每一步的細節', 'Workspace Launcher', '不是即時執行看板']) {
        assert.ok(quickstartText.includes(term), 'quickstart first task missing ' + term);
      }
      for (const term of ['Agents Feed', 'Annotate AI Diff', 'Activity Center', 'Structured Chat']) {
        assert.ok(uiGuideText.includes(term), 'current Orca UI guide missing ' + term);
      }
      await openChapter('orchestration');
      const visualGuide = page.locator('#orca-ui-visual-guide');
      await visualGuide.locator('summary').click();
      assert.equal(await visualGuide.locator('img').count(), 5, 'five official UI reference images should render');
      for (const img of await visualGuide.locator('img').all()) {
        assert.ok(await img.getAttribute('alt'), 'Orca screenshot must have alt text');
        const imgSrc = (await img.getAttribute('src')) || '';
        assert.ok(['https://media.orca.dev/', 'https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/']
          .some(prefix => imgSrc.startsWith(prefix)),
          'Orca screenshots must use official, version-pinned media sources');
      }
      for (const term of ['Agents Feed', 'Activity Center', 'Structured Chat', 'v1.4.316', 'Cmd+F', 'Unreads', 'Select', '新手不要照抄', '舊版手機 Home']) {
        assert.ok((await visualGuide.innerText()).includes(term), 'visual guide missing ' + term);
      }
      for (const term of ['Threads view', 'Agent Launcher', '需同時啟用 Settings → Experimental 的 App rail 與 Activity Center', 'New folder']) {
        assert.ok(uiGuideText.includes(term), 'orchestration chapter missing ' + term);
      }
      const orchestration = page.locator('#orchestration');
      for (const term of ['模型中立的協調者', '禁止雙重派工', 'Orca Task 不等於 Git Task',
        '先確認 Codex 的 hooks 來自你信任的來源', '不要略過 hooks 硬啟動', '查不到就先不派新工作', '不能合併計算']) {
        assert.ok(uiGuideText.includes(term), 'orchestration missing ' + term);
      }
      const orchestrationSize = await orchestration.evaluate(el => ({
        scrollWidth: el.scrollWidth, clientWidth: el.clientWidth,
      }));
      assert.ok(orchestrationSize.scrollWidth <= orchestrationSize.clientWidth + 2,
        device.name + ' orchestration horizontal overflow ' + JSON.stringify(orchestrationSize));

      const watchdog = page.locator('#watchdog');
      await openChapter('watchdog');
      await watchdog.locator('details').evaluateAll(all => all.forEach(d => { d.open = true; }));
      for (const term of ['Worker Heartbeat', 'Agent Dashboard', 'Mobile Heartbeat',
        'Runtime Supervisor', 'Healthy', 'Stale', 'Unknown／Fenced', 'consumer_fenced',
        'outcome_unknown', 'worker-stop', '--retry-of']) {
        assert.ok((await watchdog.innerText()).includes(term), 'watchdog missing ' + term);
      }

      await page.locator('#role-pm').evaluate(el => { el.open = false; });
      const firstSummary = page.locator('#role-pm summary');
      await firstSummary.focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#role-pm').evaluate(el => el.open), true);
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#role-pm').evaluate(el => el.open), false);

      const size = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      assert.ok(size.scrollWidth <= size.viewportWidth + 2,
        device.name + ' horizontal overflow ' + JSON.stringify(size));
      assert.deepEqual(exceptions, [], 'no page JavaScript exceptions');
      await context.close();
    } finally {
      await browser.close();
    }
  });
}


for (const device of viewports) {
  test('real Chromium ' + device.name + ': short landing invites exploration and preserves deep links', async () => {
    const staticSite = await serveDist();
    const browser = await chromium.launch(browserOptions({headless: true}));
    try {
      const context = await browser.newContext({
        viewport: device.viewport,
        isMobile: Boolean(device.isMobile),
        hasTouch: Boolean(device.isMobile),
      });
      const page = await context.newPage();
      const exceptions = [];
      page.on('pageerror', error => exceptions.push(error.message));
      await page.goto(staticSite.origin + '/index.html', {waitUntil: 'domcontentloaded'});

      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('h1').innerText(), 'Orca × OpenSpec\n開發協作入門');
      assert.equal(await page.locator('section#journey').count(), 1);
      assert.equal(await page.locator('#missionPanel').getAttribute('role'), 'tabpanel');
      const tabs = page.locator('.mission-tab');
      assert.equal(await tabs.count(), 3);
      assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true');
      const missions = JSON.parse(await page.locator('#missionData').textContent());
      assert.equal(await page.locator('#' + 'reveal' + 'Mission').count(), 0);
      assert.equal(await page.locator('.' + 'skele' + 'ton').count(), 0);
      for (let i = 0; i < missions.length; i++) {
        await tabs.nth(i).click();
        assert.equal(await page.locator('#missionResult').isVisible(), true);
        assert.equal(await page.locator('#missionAfterTitle').innerText(), missions[i].afterTitle);
        assert.deepEqual(await page.locator('#missionOutputs li').allTextContents(), missions[i].outputs.map(([label, text]) => label + text));
      }

      await tabs.nth(1).click();
      assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
      assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'false');
      assert.equal(await page.locator('#missionPanel').getAttribute('aria-labelledby'), 'mission-design');
      assert.ok((await page.locator('#missionBefore').innerText()).includes('手機版'));
      assert.equal(await page.locator('#missionResult').isVisible(), true);
      assert.ok((await page.locator('#missionGuide').getAttribute('href')).includes('case=tutorial-design'));

      // Keyboard navigation changes the mission and preserves focus.
      await tabs.nth(1).focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await tabs.nth(2).getAttribute('aria-selected'), 'true');
      assert.equal(await tabs.nth(2).evaluate(el => document.activeElement === el), true);
      assert.ok((await page.locator('#missionGuide').getAttribute('href')).includes('case=tutorial-engineering'));

      // Clipboard success and failure must be distinguishable.
      await page.locator('#missionPromptDetails summary').click();
      const prompt = await page.locator('#missionPrompt').inputValue();
      assert.ok(prompt.length > 40);
      await page.evaluate(() => {
        window.__copiedMission = '';
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {writeText: async value => {window.__copiedMission = value;}}
        });
      });
      await page.locator('#copyMission').click();
      assert.ok((await page.locator('#missionCopyStatus').innerText()).includes('已複製'));
      assert.equal(await page.evaluate(() => window.__copiedMission), prompt);
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {configurable: true, value: undefined});
      });
      await page.locator('#copyMission').click();
      assert.ok((await page.locator('#missionCopyStatus').innerText()).includes('無法自動複製'));
      assert.equal(await page.locator('#missionPrompt').evaluate(el => el.selectionEnd - el.selectionStart === el.value.length), true);

      const size = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      assert.ok(size.scroll <= size.viewport + 2, 'landing has unintended horizontal overflow: ' + JSON.stringify(size));

      // The learning link opens the matching detailed guide tutorial.
      await page.locator('#missionGuide').click();
      await page.waitForURL(/guide\.html\?case=tutorial-engineering#tutorialLab$/);
      await page.waitForFunction(() => document.querySelector('#tutorial-engineering')?.getAttribute('aria-selected') === 'true');
      assert.equal(await page.locator('#tutorial-engineering').getAttribute('aria-selected'), 'true');
      assert.ok((await page.locator('#tutorialStepIndex').innerText()).includes('1 / 5'));

      // Existing bookmarked URLs must not lead to an empty short landing.
      await page.goto(staticSite.origin + '/index.html#watchdog');
      await page.waitForURL(/guide\.html#watchdog$/);
      assert.equal(await page.locator('#watchdog').count(), 1);
      await page.goto(staticSite.origin + '/index.html#role-sa');
      await page.waitForURL(/guide\.html#role-sa$/);
      assert.equal(await page.locator('#role-sa').count(), 1);
      await page.waitForFunction(() => document.getElementById('role-sa')?.open === true);
      assert.equal(await page.locator('#role-sa').evaluate(el => el.open), true);
      assert.deepEqual(exceptions, [], 'no JavaScript errors on landing or guide');
      await context.close();
    } finally {
      await browser.close();
      await new Promise(resolveClose => staticSite.server.close(resolveClose));
    }
  });
}


// 全站同一套字體（HUB-06）；字實際有沒有用它畫出來，由 browser-readability.mjs 驗。
async function assertReadableTypography(page, path) {
  const families=await page.evaluate(()=>{
    const font=el=>getComputedStyle(el).fontFamily;
    const technical=document.querySelector('#guide-prompt-text, #missionPrompt, .tutorial-prompt textarea, code, pre');
    return {body:font(document.body),heading:font(document.querySelector('h1')),technical:technical?font(technical):null};
  });
  for(const [key,family] of Object.entries(families).filter(([,family])=>family)){
    assert.ok(family.startsWith('"Notes Maple"'),path+' '+key+' must use the site font: '+family);
    assert.ok(family.includes('Noto Sans TC'),path+' '+key+' needs a Traditional Chinese fallback: '+family);
  }
}

// Learning Hub: keep the original Orca browser tests and exercise supplemental entry points.
const hubEntries = readFileSync('SPEC.md', 'utf8').match(/<!-- hub-topic-contract:start -->([\s\S]*?)<!-- hub-topic-contract:end -->/)[1]
  .trim().split('\n').slice(2).map(row => row.split('|')[1].trim());
for (const device of viewports) {
  test('learning hub and standalone guides '+device.name, async () => {
    // Prerendered Vue pages load same-origin ES modules when these fixtures use file URLs.
    const browser=await chromium.launch(browserOptions({headless:true,args:['--allow-file-access-from-files']}));
    try {
      const context=await browser.newContext({viewport:device.viewport,isMobile:Boolean(device.isMobile),hasTouch:Boolean(device.isMobile)});
      const page=await context.newPage();
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      const local=getPageUrl('learning.html');
      await page.goto(local,{waitUntil:'domcontentloaded'});
      const paths=hubEntries;
      assert.equal(await page.locator('.topic-link').count(),paths.length);
      assert.equal(await page.locator('.task-card').count(),0);
      assert.deepEqual(await page.locator('.topic-group > h3').allInnerTexts(),['辦公應用','AI 開發','寫規格之前','完整示範']);
      assert.equal(await page.locator('.lab-nav a[aria-current="page"]').count(),1);
      const useAccordion=page.locator('#how details');
      const accordionSummary=useAccordion.locator('summary');
      // 資料與權限提醒不展開就看得到；其餘說明預設收合，展開後可讀（停用 JavaScript 亦同）。
      assert.ok(await page.locator('#how aside').isVisible());
      assert.match(await page.locator('#how aside').innerText(),/正式資料、權限與執行結果/);
      assert.equal(await useAccordion.getAttribute('open'),null);
      assert.equal(await useAccordion.locator('p').first().isVisible(),false);
      await accordionSummary.click();
      assert.equal(await useAccordion.getAttribute('open'),'');
      assert.ok(await useAccordion.locator('p').first().isVisible(),'learning content remains readable without JavaScript');
      await accordionSummary.click();
      assert.equal(await useAccordion.getAttribute('open'),null);
      await assertReadableTypography(page,'learning.html');
      for (const card of await page.locator('.topic-card').all()) {
        assert.ok(await card.locator('.question').isVisible());
        assert.ok(await card.locator('.audience').isVisible());
        assert.ok(await card.locator('.topic-link').isVisible());
      }
      for(const path of paths){
        await page.goto(local,{waitUntil:'domcontentloaded'});
        await page.locator('.topic-link[href="'+path+'"]').click();
        await page.waitForURL(url=>url.pathname.endsWith('/'+path.replace('./','')));
        const size=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth,ink:getComputedStyle(document.body).color,font:getComputedStyle(document.body).fontFamily}));
        assert.equal(size.ink,'rgb(46, 46, 45)',path+' primary text');
        await assertReadableTypography(page,path);
        assert.ok(size.s<=size.w+2,path+' overflows '+JSON.stringify(size));
        if(path==='claude-guide.html'){
          const compare=page.locator('#compare');
          const isOpen=locator=>locator.evaluate(el=>el.open);
          for(const id of ['compare','advanced','library','quiz-panel']){
            const row=page.locator('#'+id);
            assert.equal(await isOpen(row),false,id+' starts as one row');
            assert.ok((await row.locator(':scope > summary').boundingBox()).height>=56,id+' row height');
          }
          assert.equal(await page.locator('#compare .flow-map').isVisible(),false);
          await page.locator('.lab-page-header nav a[href="#compare"]').click();
          await page.waitForURL(/#compare$/);
          assert.equal(await isOpen(compare),true,'page menu opens the compare row');
          for(const part of ['.flow-map','.callout','#compare-table .compare-card.cowork'])
            assert.equal(await page.locator('#compare '+part).isVisible(),true,'no second fold: '+part);
          await page.locator('.lab-page-header nav a[href="#office-safety"]').click();
          await page.waitForURL(/#office-safety$/);
          assert.equal(await page.locator('#office-safety h2').isVisible(),true);
          for(const rule of ['不要貼、不要上傳','送出後收不回','只用公司核准的帳號和服務','看得到就關掉','只換姓名不算匿名','要由負責的人覆核'])
            assert.ok((await page.locator('#office-safety').innerText()).includes(rule),'visible without expanding: '+rule);
          assert.ok((await page.locator('#guide > div > .callout').innerText()).includes('不要放真的公司資料'),'reminder above the first exercise');
          await page.locator('#office-safety summary').first().click();
          assert.match(await page.locator('#office-safety').innerText(),/不是強制阻擋/);
          const promptFold=page.locator('#office-safety .prompt-fold');
          assert.equal(await promptFold.evaluate(el=>el.open),false,'safety instructions collapsed by default');
          await promptFold.locator('summary').click();
          const safetyPrompt=await page.locator('#office-safety-instructions').innerText();
          await promptFold.locator('summary').click();
          assert.ok(safetyPrompt.includes('不捏造資料'),'full instructions');
          await page.evaluate(()=>{
            window.__copiedSafety='';
            Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{window.__copiedSafety=value;}}});
          });
          await page.locator('#office-safety-copy').click();
          assert.equal(await page.evaluate(()=>window.__copiedSafety),safetyPrompt);
          await page.evaluate(()=>{
            Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined});
            document.execCommand=()=>false;
          });
          await page.locator('#office-safety-copy').click();
          assert.equal(await promptFold.evaluate(el=>el.open),true,'failed copy opens the instructions');
          assert.equal(await page.evaluate(()=>window.getSelection().toString()),safetyPrompt);
          const downloadPromise=page.waitForEvent('download');
          await page.locator('#office-safety-download').click();
          const download=await downloadPromise;
          assert.equal(download.suggestedFilename(),'office-safety.zip');
          const asset=(await import('../src/pages/claude-guide/office-safety-asset.js')).OFFICE_SAFETY_ASSET;
          assert.deepEqual(readFileSync(await download.path()),Buffer.from(asset.b64,'base64'));
          assert.match(await page.locator('#office-safety-practice').innerText(),/全部使用下列虛構情境文字/);
          assert.match(await page.locator('#office-safety-it').innerText(),/資料已進入 Anthropic 服務/);
          const safetySize=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));
          assert.ok(safetySize.s<=safetySize.w+2,'office safety section overflows '+JSON.stringify(safetySize));
          // 安全入門的下一段就是引導式操作（HUB-33）。
          assert.equal(await page.locator('#office-safety').evaluate(el=>el.nextElementSibling?.id),'guide');
          for(const [role,result] of [['admin','有主旨、有期限'],['finance','合計應該是 950 元'],['hr','寫著「待確認」']]){
            const card=page.locator('[data-start-role="'+role+'"]');
            assert.match(await card.innerText(),/請 Claude (寫|算)一/,role+' card says what you get');
            await card.click();
            await page.locator('#guide-result').waitFor({state:'visible'});
            assert.equal((await page.locator('#step-title').innerText()).trim(),'送出你的第一個提示詞');
            assert.ok((await page.locator('#guide-result').innerText()).includes(result),role+' expected result');
            assert.equal(await page.locator('#guide-instructions a[href="https://claude.ai"]').isVisible(),true);
          }
          await page.locator('.lab-page-header nav a[href="#guide"]').click();
          await page.waitForURL(/#guide$/);
          await page.locator('#step-title').waitFor({state:'visible'});
          assert.ok((await page.locator('#step-title').innerText()).trim());
          assert.equal(await page.locator('#guide-check, #case-done, #reset-progress, [data-done], [role="progressbar"]').count(),0);
          assert.equal(await page.locator('#guide-count, .progress-chip, .progress-track').count(),0);
          assert.equal(await page.locator('input[type="checkbox"]').count(),0);
          assert.equal(await page.locator('#guide-next').isEnabled(),true);
          await page.locator('[data-guide-stage="3"]').click();
          await page.locator('#practice').waitFor({state:'visible'});
          // 交辦的資料夾與權限提醒，要在切到交辦的當下看得到。
          await page.locator('#practice .guide-options > summary').click();
          await page.locator('#practice [data-mode="cowork"]').click();
          assert.match(await page.locator('#cowork-notes').innerText(),/僅授權[\s\S]*手動核准/);
          await page.locator('#practice [data-mode="chat"]').click();
          await page.locator('#guide-next').click();
          await page.locator('#guide-next').click();
          const answer=page.locator('#case-answer');
          await answer.locator('summary').click();
          assert.equal(await answer.getAttribute('open')!==null,true,'reference answers are available without a completion gate');
          assert.ok((await page.locator('#expected-answer').innerText()).trim());
          await page.locator('[data-guide-stage="0"]').click();
          assert.equal(await page.locator('#roles').isVisible(),true,'topic navigation can jump back directly');
          await page.goto(getPageUrl(path)+'#ch2',{waitUntil:'domcontentloaded'});
          await page.locator('#ch2-s2').waitFor({state:'visible'});
          // 第 16 章被篩選藏起來時，第 2 章的連結也要到得了。
          await page.locator('.filter[data-stage="初階"]').click();
          assert.equal(await page.locator('#ch16').isHidden(),true);
          await page.locator('#ch2 a[href="#claude-model-effort"]').click();
          const modelSection=page.locator('#claude-model-effort');
          await modelSection.waitFor({state:'visible'});
          assert.equal(await page.locator('#ch16').getAttribute('open')!==null,true);
          const matrix=modelSection.locator('[aria-labelledby="claude-effort-matrix"]');
          await matrix.focus();
          assert.equal(await matrix.evaluate(el=>document.activeElement===el),true);
          const modelSize=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));
          assert.ok(modelSize.s<=modelSize.w+2,'Claude model comparison overflows '+JSON.stringify(modelSize));
          // 重新整理或從別頁帶錨點進來：收合的目標要展開，而且在畫面內。
          for(const id of ['compare','advanced','library','quiz-panel','quiz','office-safety-setup','office-safety-it']){
            const fresh=await context.newPage();
            await fresh.goto(getPageUrl(path)+'#'+id,{waitUntil:'networkidle'});
            await fresh.waitForFunction(target=>{
              const el=document.getElementById(target);
              for(let d=el.closest('details');d;d=d.parentElement.closest('details')) if(!d.open) return false;
              const box=el.getBoundingClientRect();
              return box.height>0&&box.top>=-40&&box.top<innerHeight;
            },id,{timeout:5000}).catch(()=>assert.fail('deep link #'+id));
            await fresh.close();
          }
          await page.locator('.lab-page-header nav a[href="#guide"]').click();
          await page.locator('#step-title').waitFor({state:'visible'});
          const before=await page.locator('#step-title').innerText();
          await page.locator('#guide-next').click();
          assert.notEqual(await page.locator('#step-title').innerText(),before);
          await page.locator('#guide-back').click();
          assert.equal(await page.locator('#step-title').innerText(),before);
        }
        assert.ok(await page.locator('a[href="learning.html"]').count());
      }
      for(const path of ['guide.html','orca-openspec-designer-guide-with-ui.html']){
        await page.goto(getPageUrl(path),{waitUntil:'domcontentloaded'});
        await assertReadableTypography(page,path);
      }
      // HUB-23：舊 Luna 網址帶著舊錨點進來，要落在 Codex 頁的對應章節，且不留在瀏覽紀錄裡
      for(const [from,to] of [['','luna'],['#tasks-title','luna-tasks'],['#metrics-title','luna-rules'],['#models-title','models']]){
        await page.goto(local,{waitUntil:'domcontentloaded'});
        await page.goto(getPageUrl('luna-ultracode-guide.html')+from);
        await page.waitForURL(url=>url.pathname.endsWith('/codex-models.html')&&url.hash==='#'+to);
        await page.locator('#'+to).waitFor({state:'attached'});
        await page.goBack({waitUntil:'domcontentloaded'});
        assert.ok(page.url().endsWith('/learning.html'),'redirect replaces the old URL in history: '+page.url());
      }
      assert.deepEqual(errors,[]);await context.close();
    } finally {await browser.close();}
  });
}


// 回查與接續動線：以下各項改壞時必須失敗（TUTORIAL-08、WEB-02）
async function onGuide(device, contextOptions, run) {
  const browser = await chromium.launch(browserOptions({headless: true}));
  try {
    const context = await browser.newContext({viewport: device.viewport, isMobile: Boolean(device.isMobile), hasTouch: Boolean(device.isMobile), ...contextOptions});
    const page = await context.newPage();
    const exceptions = [];
    page.on('pageerror', error => exceptions.push(error.message));
    await run(page);
    assert.deepEqual(exceptions, [], 'no page JavaScript exceptions');
  } finally { await browser.close(); }
}
const typeOf = locator => locator.evaluate(el => {
  const style = getComputedStyle(el);
  return {size: parseFloat(style.fontSize), weight: Number(style.fontWeight), color: style.color, pad: parseFloat(style.paddingLeft)};
});
const titleUncovered = page => page.evaluate(() => {
  const title = document.getElementById('tutorialStepTitle');
  const box = title.getBoundingClientRect();
  return box.top >= 0 && box.bottom <= innerHeight && document.elementFromPoint(box.left + 4, box.top + box.height / 2) === title;
});

for (const device of viewports) {
  // 字貼到框線看起來像破版：量每個字到自己方塊內緣的實際距離
  test('HUB-31 ' + device.name + ': worktree picture keeps its words off the box lines', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const gaps = await page.locator('#quickstart .flow-map').evaluate(svg => {
      for (let el = svg.parentElement; el; el = el.parentElement) if (el.tagName === 'DETAILS') el.open = true;
      return [...svg.querySelectorAll('g')].flatMap(g => {
        const box = g.querySelector('rect'), outer = box.getBoundingClientRect();
        const line = parseFloat(getComputedStyle(box).strokeWidth) / 2;
        return [...g.querySelectorAll('text')].map(text => {
          const inner = text.getBoundingClientRect();
          return {text: text.textContent, gap: Math.min(inner.left - outer.left, outer.right - inner.right) - line};
        });
      });
    });
    assert.equal(gaps.length, 8);
    for (const {text, gap} of gaps) assert.ok(gap >= 8, text + ' 離框線只有 ' + gap.toFixed(1) + 'px');
  }));
}

for (const device of viewports) {
  test('TUTORIAL-08 WEB-02 ' + device.name + ': tutorial and problem hierarchy', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const body = await typeOf(page.locator('#tutorialInput'));
    const title = await typeOf(page.locator('#tutorialStepTitle'));
    assert.ok(title.size >= body.size + 4 && title.weight >= 700, 'step title must outrank body text');
    const label = await typeOf(page.locator('.tutorial-field .label').first());
    assert.ok(label.weight >= 700 && label.color !== body.color, 'field name must differ from body text');
    assert.ok((await typeOf(page.locator('.tutorial-heading h3'))).size > body.size, 'tutorial heading');
    await page.locator('#problems').evaluate(el => { el.open = true; });
    for (const button of await page.locator('#problemNav button').all()) {
      assert.ok((await typeOf(button)).pad >= 12, 'problem button text must not touch the edge');
    }
    assert.ok((await typeOf(page.locator('#problemTitle'))).size > (await typeOf(page.locator('#problemPlain'))).size, 'problem title');
    assert.ok((await typeOf(page.locator('#problemPanel .label').first())).weight >= 700, 'problem field name');
  }));

  for (const reducedMotion of ['no-preference', 'reduce']) {
    test('TUTORIAL-08 ' + device.name + ' ' + reducedMotion + ': step switch brings the title into view and keeps focus', () => onGuide(device, {reducedMotion}, async page => {
      await page.addInitScript(() => {
        const original = Element.prototype.scrollIntoView;
        window.__scrolls = [];
        Element.prototype.scrollIntoView = function (options) {
          if (this.id === 'tutorialStepTitle') window.__scrolls.push(options?.behavior);
          return original.call(this, options);
        };
      });
      await page.goto(pageUrl, {waitUntil: 'networkidle'});
      assert.equal(await page.evaluate(() => scrollY), 0, 'first load does not scroll');
      await page.locator('#journey, #tutorial-practice').evaluateAll(all => all.forEach(el => { el.open = true; }));
      const next = page.locator('#tutorialNext');
      // 連續 10 個畫格 scrollY 不變才算靜止，上一輪平滑捲動的尾段不會干擾下一次
      const settled = () => page.evaluate(() => new Promise(done => {
        let last = -1, still = 0;
        const tick = () => { still = scrollY === last ? still + 1 : 0; last = scrollY; still >= 10 ? done() : requestAnimationFrame(tick); };
        tick();
      }));
      const pressOffscreen = async button => {
        await button.evaluate(el => { el.scrollIntoView({block: 'start', behavior: 'instant'}); el.focus({preventScroll: true}); });
        await settled();
        assert.equal(await titleUncovered(page), false, 'precondition: step title out of view');
        await page.keyboard.press('Enter');
        // 停在 scroll-margin 的位置才算捲完；平滑捲動途中就按下一次會互相干擾
        await page.waitForFunction(() => Math.abs(document.getElementById('tutorialStepTitle').getBoundingClientRect().top - 64) < 2);
        assert.equal(await titleUncovered(page), true, 'step title must not be covered');
      };
      const focused = () => page.evaluate(() => document.activeElement.id);
      await pressOffscreen(next);
      assert.equal(await focused(), 'tutorialNext', 'focus stays on the pressed button');
      assert.deepEqual(await page.evaluate(() => window.__scrolls), [reducedMotion === 'reduce' ? 'auto' : 'smooth']);

      // 標題已在畫面內時不捲動
      await page.locator('#tutorialStepTitle').evaluate(el => el.scrollIntoView({block: 'start', behavior: 'instant'}));
      await page.evaluate(() => { window.__scrolls = []; });
      await next.evaluate(el => el.click());
      await page.waitForFunction(() => document.getElementById('tutorialStepIndex').textContent.includes('3 / 4'));
      assert.deepEqual(await page.evaluate(() => window.__scrolls), []);

      // 到首末步時按鈕停用，焦點改到步驟標題
      await pressOffscreen(next);
      assert.equal(await next.isDisabled(), true);
      assert.equal(await focused(), 'tutorialStepTitle');
      const prev = page.locator('#tutorialPrev');
      await pressOffscreen(prev);
      assert.equal(await focused(), 'tutorialPrev');
      await pressOffscreen(prev);
      await pressOffscreen(prev);
      assert.equal(await prev.isDisabled(), true);
      assert.equal(await focused(), 'tutorialStepTitle');
    }));
  }

  test('TUTORIAL-08 ' + device.name + ': ?case= deep link keeps its original position', () => onGuide(device, {reducedMotion: 'reduce'}, async page => {
    await page.goto(pageUrl + '?case=tutorial-design#tutorialLab', {waitUntil: 'networkidle'});
    await page.waitForFunction(() => document.querySelector('#tutorial-design')?.getAttribute('aria-selected') === 'true');
    assert.ok(Math.abs((await page.locator('#tutorialLab').boundingBox()).y) < 4, 'deep link still lands on the tutorial');
    assert.notEqual(await page.evaluate(() => document.activeElement.id), 'tutorialStepTitle');
  }));
}

// 停用 JavaScript 時頁面的 rAF 不會跑，waitForFunction 不會重新輪詢，改由 Node 端輪詢
const inView = async (page, selector) => {
  for (const deadline = Date.now() + 15000; ; await new Promise(done => setTimeout(done, 100))) {
    const {top, height} = await page.evaluate(s => ({top: document.querySelector(s).getBoundingClientRect().top, height: innerHeight}), selector);
    if (top >= -1 && top < height) return;
    assert.ok(Date.now() < deadline, selector + ' never came into view, top=' + top);
  }
};
const isOpen = locator => locator.evaluate(el => el.open);

for (const device of viewports) {
  test('PLAN-09 WATCH-05 ' + device.name + ': direct links reach the first task and the check commands', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const follow = async (link, target) => {
      const details = page.locator(target);
      // 第二輪 hash 沒變、不會有 hashchange，仍須展開
      for (let round = 0; round < 2; round++) {
        await details.evaluate(el => { el.open = false; });
        await link.click();
        assert.equal(await isOpen(details), true, target + ' must open (round ' + round + ')');
        await inView(page, target + ' > summary');
      }
    };
    // 第一個任務直接攤開，別章的連結只需把它帶進視窗
    await page.locator('#orchestration > summary').click();
    await page.locator('#orchestration a[href="#orca-ui-first-loop"]').first().click();
    await inView(page, '#orca-ui-first-loop h3');
    assert.match(await page.locator('#orca-ui-first-loop h3').innerText(), /第一個任務：請 AI 幫專案寫一段說明/);
    assert.equal(await page.locator('#orca-ui-first-loop').evaluate(el => Boolean(el.closest('details'))), false, 'first task is not folded');
    const copy = page.locator('#orca-ui-first-loop .role-prompt button');
    await copy.click();
    await page.locator('#orca-ui-first-loop .role-prompt [role="status"]').filter({hasText: /./}).waitFor();
    assert.match(await page.locator('#orca-ui-first-loop .role-prompt [role="status"]').innerText(), /已複製提示詞|已選取文字，請手動複製/);

    await page.locator('#problems > summary').click();
    const commandLink = page.locator('#problemPanel a[href="#watchdog-check-commands"]');
    const buttons = page.locator('#problemNav button');
    for (let i = 0; i < problemCases.length; i++) {
      await buttons.nth(i).click();
      assert.equal(await commandLink.count(), problemCases[i] === 'worker-watch' ? 1 : 0, 'command link only on the worker case: ' + problemCases[i]);
    }
    await buttons.nth(problemCases.indexOf('worker-watch')).click();
    assert.equal((await commandLink.innerText()).trim(), '看檢查指令 →');
    await follow(commandLink, '#watchdog-check-commands');
    assert.match(await page.locator('#watchdog-check-commands pre').innerText(), /worker-show[\s\S]*worker-read/);
  }));

  test('WATCH-05 ' + device.name + ': symptom table opens the watchdog chapter and only repeats inspect commands', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    await page.locator('#watchdog > summary').click();
    const table = page.locator('#watchdog .watchdog-triage table').first();
    assert.deepEqual((await table.locator('thead th').allTextContents()).map(text => text.trim()), ['看到什麼', '先做什麼']);
    const technical = page.locator('#watchdog-check-commands .watchdog-triage table');
    assert.deepEqual((await technical.locator('thead th').allTextContents()).map(text => text.trim()), ['症狀', '先查什麼', '指令']);
    assert.equal(await page.evaluate(() => Boolean(document.querySelector('#watchdog .watchdog-triage')
      .compareDocumentPosition(document.querySelector('#watchdog .grid')) & Node.DOCUMENT_POSITION_FOLLOWING)), true, 'table sits at the chapter head');
    const chapter = (await page.locator('#watchdog pre').allTextContents()).join('\n');
    const commands = (await technical.locator('code').allTextContents()).filter(text => text.startsWith('orca '));
    assert.ok(commands.length >= 3);
    for (const command of commands) assert.ok(chapter.includes(command), 'command must already exist in this chapter: ' + command);
    assert.doesNotMatch(await table.innerText(), /worker-stop|worker-start|retry-of|hooks on/);
    assert.doesNotMatch(await technical.textContent(), /worker-stop|worker-start|retry-of|hooks on/);
    const visible = await page.locator('#watchdog').innerText();
    for (const rule of ['沒有回應，不等於停了', '確認前一個真的停了，才能重試']) assert.ok(visible.includes(rule), 'visible without expanding: ' + rule);
    assert.match(await page.locator('#watchdog .watchdog-triage + .note').innerText(), /沒有保證[^。]*自動停止、重啟或重派/);
    const size = await page.evaluate(() => ({view: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth}));
    assert.ok(size.scroll <= size.view + 2, 'table must not overflow ' + JSON.stringify(size));
  }));

  test('PLAN-09 WATCH-05 ' + device.name + ': direct links work without JavaScript', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(pageUrl, {waitUntil: 'domcontentloaded'});
    await page.locator('#orchestration > summary').click();
    await page.locator('#orchestration a[href="#orca-ui-first-loop"]').first().click();
    await page.waitForURL(url => url.hash === '#orca-ui-first-loop');
    await inView(page, '#orca-ui-first-loop h3');
    assert.ok(await page.locator('#orca-ui-first-loop .role-prompt pre').isVisible(), 'prompt readable without JavaScript');
    assert.equal(await page.locator('#orca-ui-first-loop button').count(), 0);
    const target = '#watchdog-check-commands';
    await page.locator('#problems > summary').click();
    await page.locator('#problems a[href="' + target + '"]').first().click();
    await page.waitForURL(url => url.hash === target);
    await inView(page, target + ' > summary');
    await page.locator(target + ' > summary').click();
    assert.equal(await isOpen(page.locator(target)), true, target + ' opens without JavaScript');
  }));
}

const guideChapters = sections.filter(id => id !== 'closing');
const claudeChapters = contractIds('claude-chapter-group-contract', /^ch\d+$/);
const backLinks = (page, selector) => page.evaluate(s => [...document.querySelectorAll(s)].map(box => {
  const last = box.lastElementChild;
  return {href: last?.matches('.chapter-back') ? last.querySelector('a')?.getAttribute('href') : null, text: last?.textContent.trim()};
}), selector);
const height = async locator => (await locator.boundingBox()).height;

for (const device of viewports) {
  for (const javaScriptEnabled of [true, false]) {
    const mode = javaScriptEnabled ? 'with JavaScript' : 'without JavaScript';
    test('HUB-12 ' + device.name + ' ' + mode + ': every guide chapter can be closed from its end', () => onGuide(device, {javaScriptEnabled}, async page => {
      await page.goto(pageUrl, {waitUntil: javaScriptEnabled ? 'networkidle' : 'domcontentloaded'});
      const folded = guideChapters.filter(id => id !== 'quickstart');
      assert.equal(folded.length, 14);
      assert.deepEqual(await backLinks(page, folded.map(id => '#' + id + ' > div').join()),
        folded.map(id => ({href: '#' + id, text: '收起這章 ↑'})));
      const chapter = page.locator('#watchdog');
      const summary = chapter.locator(':scope > summary');
      const link = chapter.locator(':scope > div > .chapter-back a');
      await summary.click();
      assert.ok(await height(link) >= 44, 'touch target');
      assert.equal(await link.evaluate(el => getComputedStyle(el.closest('p')).position), 'static', 'not a floating button');
      await link.click();
      if (javaScriptEnabled) {
        assert.equal(await isOpen(chapter), false, 'chapter closes');
        assert.equal(await summary.evaluate(el => document.activeElement === el), true, 'focus returns to the row');
      } else {
        await page.waitForURL(url => url.hash === '#watchdog');
      }
      await inView(page, '#watchdog > summary');
    }));

    test('HUB-12 ' + device.name + ' ' + mode + ': every Claude chapter returns to the chapter index', () => onGuide(device, {javaScriptEnabled}, async page => {
      await page.goto(getPageUrl('claude-guide.html'), {waitUntil: javaScriptEnabled ? 'networkidle' : 'domcontentloaded'});
      assert.equal(claudeChapters.length, 16);
      assert.deepEqual(await backLinks(page, claudeChapters.map(id => '#' + id + ' > .lesson-body').join()),
        claudeChapters.map(() => ({href: '#chapter-index', text: '回章節索引'})));
      await page.locator('#library > summary').click();
      await page.locator('#ch16 > summary').click();
      const link = page.locator('#ch16 .chapter-back a');
      assert.ok(await height(link) >= 44, 'touch target');
      await link.click();
      await page.waitForURL(/#chapter-index$/);
      await inView(page, '#chapter-index');
      await inView(page, '.reader-nav h3');
      if (javaScriptEnabled) {
        await page.locator('#search').fill('回章節索引');
        await page.waitForFunction(() => !document.querySelector('#empty').hidden);
        assert.equal(await page.locator('.lesson:visible').count(), 0, 'back link text must not match the chapter search');
      }
    }));
  }
}


// Orca 手冊收合（HUB-22）：長度上限、錨點展開、無 JavaScript 可讀
const maxScreens = {desktop: 21.2, mobile: 26};

for (const device of viewports) {
  test('HUB-22 ' + device.name + ': only 第一次開始 is open and rows stay readable', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const rows = await page.locator('details.chapter-row > summary').evaluateAll(all => all.map(el => ({
      id: el.parentElement.id, height: el.getBoundingClientRect().height,
      title: el.querySelector('h2').getBoundingClientRect(), text: el.querySelector('span').getBoundingClientRect(),
    })));
    assert.equal(rows.length, 14);
    for (const row of rows) {
      assert.ok(row.height >= 56, row.id + ' row height ' + row.height);
      // 桌機一列一行：標題左、說明右；手機標題上、說明下
      if (device.name === 'desktop') assert.ok(row.height < 60 && row.text.left >= row.title.right, row.id + ' is one line');
      else assert.ok(row.text.top >= row.title.bottom - 1, row.id + ' description sits under the title');
    }
  }));

  test('HUB-22 ' + device.name + ': guide stays within the length budget', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
    assert.ok(screens <= maxScreens[device.name], device.name + ' guide is ' + screens.toFixed(2) + ' screens');
  }));

  test('HUB-22 ' + device.name + ': folded anchors open from deep links, reload and repeated clicks', () => onGuide(device, {reducedMotion: 'reduce'}, async page => {
    const revealed = async id => {
      assert.equal(await page.evaluate(id => {
        for (let d = document.getElementById(id).closest('details'); d; d = d.parentElement.closest('details')) if (!d.open) return false;
        return true;
      }, id), true, '#' + id + ' must be expanded');
      await inView(page, '#' + id);
    };
    for (const id of ['why', 'safety', 'reference', 'role-sa', 'tutorialLab', 'orca-ui-visual-guide', 'orca-ui-first-loop', 'watchdog-check-commands']) {
      await page.goto(pageUrl + '#' + id, {waitUntil: 'networkidle'});
      await revealed(id);
      await page.reload({waitUntil: 'networkidle'});
      await revealed(id);
      await page.goto('about:blank');
    }
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    await page.locator('#journey > summary').click();
    const link = page.locator('#journey a[href="#role-sa"]');
    for (let round = 0; round < 2; round++) {
      await page.locator('#role-sa').evaluate(el => { el.open = false; });
      await link.click();
      await revealed('role-sa');
    }
  }));

  test('HUB-22 ' + device.name + ' without JavaScript: every folded block opens natively', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(pageUrl, {waitUntil: 'domcontentloaded'});
    assert.equal(await page.locator('main details details details').count(), 0, 'chapter rows hold one level of folding');
    assert.equal(await page.locator('#why, #planning, #openspec, #designer, #frontend, #safety, #reference').locator('details').count(), 0, 'short chapters are flat');
    for (const details of await page.locator('main details').all()) {
      const summary = details.locator(':scope > summary');
      assert.equal(await summary.isVisible(), true);
      if (!(await isOpen(details))) await summary.click();
      assert.equal(await details.locator(':scope > :not(summary)').first().isVisible(), true, await summary.innerText());
    }
  }));
}

// 拿到 Prompt 之後怎麼換成自己的（ROLE-05、LANDING-04、LANDING-10、TUTORIAL-12、HUB-27）
const stubClipboard = (page, mode) => page.evaluate(mode => {
  window.__copied = null;
  const value = mode === 'missing' ? undefined : {writeText: async text => {
    if (mode === 'reject') throw new Error('denied');
    window.__copied = text;
  }};
  Object.defineProperty(navigator, 'clipboard', {configurable: true, value});
  if (mode !== 'ok') document.execCommand = () => false;
}, mode);
const selection = page => page.evaluate(() => window.getSelection().toString());

for (const device of viewports) {
  test('ROLE-05 ' + device.name + ': role prompts copy whole text and never fake success', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    await page.locator('#crossroles > summary').click();
    assert.match(await page.locator('#crossroles').innerText(), /先把【】換成自己的內容；機敏資料先去識別化。/);
    for (const id of roles) {
      await page.locator('#' + id).evaluate(el => { el.open = true; });
      const button = page.locator('#' + id + ' .role-prompt button');
      const pre = page.locator('#' + id + ' .role-prompt pre');
      const status = page.locator('#' + id + ' .role-prompt [role="status"]');
      const text = await pre.textContent();
      assert.match(text, /^[^\n：]+：【[^】]+】\n/, id + ' starts with a fill-in field');
      assert.ok(await height(button) >= 44, id + ' touch target');
      await stubClipboard(page, 'ok');
      await button.click();
      assert.equal(await page.evaluate(() => window.__copied), text, id + ' copies fields and body');
      assert.equal(await status.innerText(), '已複製提示詞');
    }
    const id = roles[0];
    const text = await page.locator('#' + id + ' pre').textContent();
    for (const mode of ['missing', 'reject']) {
      await page.evaluate(() => window.getSelection().removeAllRanges());
      await stubClipboard(page, mode);
      await page.locator('#' + id + ' .role-prompt button').click();
      assert.equal(await page.locator('#' + id + ' .role-prompt [role="status"]').innerText(), '已選取文字，請手動複製', mode);
      assert.equal((await selection(page)).replaceAll('\r', ''), text, mode + ': whole prompt selected');
    }
    const size = await page.evaluate(() => ({view: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth}));
    assert.ok(size.scroll <= size.view + 2, JSON.stringify(size));
  }));

  test('ROLE-05 ' + device.name + ' without JavaScript: no dead button, prompts stay readable', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(pageUrl, {waitUntil: 'domcontentloaded'});
    assert.equal(await page.locator('#crossroles .role-prompt button').count(), 0);
    await page.locator('#crossroles > summary').click();
    await page.locator('#role-qa > summary').click();
    assert.ok(await page.locator('#role-qa .role-prompt pre').isVisible());
  }));

  test('WEB-02 ' + device.name + ' without JavaScript: every problem case keeps its number', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(pageUrl, {waitUntil: 'domcontentloaded'});
    const titles = await page.locator('#problemNav button').evaluateAll(buttons => buttons.map(b => b.childNodes[0].textContent.trim()));
    await page.locator('#problems > summary').click();
    const cases = page.locator('#problems noscript article');
    assert.equal(await cases.count(), problemCases.length);
    for (let i = 0; i < problemCases.length; i++) {
      assert.match(await cases.nth(i).innerText(), new RegExp('^\\s*痛點 ' + (i + 1) + '\\s'), 'case ' + (i + 1));
      assert.equal(await cases.nth(i).locator('h3').textContent(), titles[i]);
    }
  }));

  test('LANDING-04 LANDING-10 ' + device.name + ': edited prompt is what gets copied and resets per scenario', () => onGuide(device, {}, async page => {
    await page.goto(getPageUrl('index.html'), {waitUntil: 'networkidle'});
    const missions = JSON.parse(await page.locator('#missionData').textContent());
    const tabs = page.locator('.mission-tab');
    const field = page.locator('#missionPrompt');
    const open = () => page.locator('#missionPromptDetails').evaluate(el => { el.open = true; });
    await open();
    assert.equal((await page.locator('#missionSwap').innerText()).replace(/\n+/g, '').startsWith(missions[0].swap), true);
    await field.fill('請整理【我的專案】的需求');
    await tabs.nth(0).click();
    await open();
    assert.equal(await field.inputValue(), '請整理【我的專案】的需求', 'reselecting the same scenario keeps the edit');
    await stubClipboard(page, 'ok');
    await page.locator('#copyMission').click();
    assert.equal(await page.evaluate(() => window.__copied), '請整理【我的專案】的需求');
    await stubClipboard(page, 'missing');
    await page.locator('#copyMission').click();
    assert.match(await page.locator('#missionCopyStatus').innerText(), /無法自動複製/);
    assert.equal(await field.evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd)), '請整理【我的專案】的需求');
    await tabs.nth(1).click();
    await open();
    assert.equal(await field.inputValue(), missions[1].prompt);
    assert.ok((await page.locator('#missionSwap').innerText()).replace(/\n+/g, '').startsWith(missions[1].swap));
    assert.equal(await page.locator('#missionExpect').innerText(), missions[1].expect);
    await tabs.nth(0).click();
    await open();
    assert.equal(await field.inputValue(), missions[0].prompt, 'switching back restores the original');
    await field.fill('暫時的內容');
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, '']);
    await page.reload({waitUntil: 'networkidle'});
    assert.equal(await field.inputValue(), missions[0].prompt, 'nothing is kept across reloads');
  }));

  test('TUTORIAL-12 ' + device.name + ': replacement hint follows the selected case', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'networkidle'});
    const data = JSON.parse(await page.locator('#tutorialData').textContent());
    await page.locator('#journey > summary').click();
    await page.locator('#tutorial-practice > summary').click();
    const tabs = page.locator('#tutorialLab [role="tab"]');
    for (let i = 0; i < data.length; i++) {
      await tabs.nth(i).click();
      assert.equal((await page.locator('#tutorialSwap').innerText()).replace(/\n+/g, ''), data[i].swap);
      assert.equal(await page.locator('#tutorialPrompt').inputValue(), data[i].steps[0].prompt);
      assert.equal(await page.locator('#tutorialPrompt').getAttribute('readonly'), '');
    }
  }));

  test('HUB-27 ' + device.name + ': guided flow shows the files to replace for every case', () => onGuide(device, {}, async page => {
    await page.goto(getPageUrl('claude-guide.html'), {waitUntil: 'networkidle'});
    let seen = 0;
    for (const role of ['admin', 'finance', 'hr']) {
      await page.locator('[data-guide-stage="0"]').click();
      await page.locator('[data-role="' + role + '"]').click();
      await page.locator('[data-guide-stage="3"]').click();
      await page.locator('#practice .guide-options').evaluate(el => { el.open = true; });
      for (const value of await page.locator('#case-select option').evaluateAll(options => options.map(o => o.value))) {
        await page.locator('#case-select').selectOption(value);
        const files = await page.locator('#case-downloads button').evaluateAll(buttons => buttons.map(b => b.textContent.replace('下載', '').trim()));
        const line = await page.locator('#role-swap').textContent();
        assert.match(line, /^改用自己的資料時要換：檔名 /);
        for (const file of files) assert.ok(line.includes(file), value + ' ' + file);
        seen++;
      }
    }
    assert.equal(seen, 18);
    await page.locator('#guide-next').click();
    assert.ok(await page.locator('#role-swap').isVisible());
  }));

  test('HUB-27 ' + device.name + ' without JavaScript: all 18 cases carry the hint', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(getPageUrl('claude-guide.html'), {waitUntil: 'domcontentloaded'});
    assert.equal(await page.locator('.nojs-case .case-swap').count(), 18);
  }));
}

for (const device of viewports) {
  test('HUB-28 ' + device.name + ': library search lists chapters, subsections and cases', () => onGuide(device, {}, async page => {
    const requests = [];
    await page.goto(getPageUrl('claude-guide.html'), {waitUntil: 'networkidle'});
    page.on('request', request => requests.push(request.url()));
    await page.locator('#library > summary').click();
    const search = page.locator('#search');
    const status = page.locator('#search-status');
    const chapters = () => page.locator('.lesson:not([hidden])').evaluateAll(items => items.map(item => item.id));
    const sections = () => page.locator('.section-link').evaluateAll(links => links.map(a => a.getAttribute('href').slice(1)));
    assert.equal(await status.textContent(), '');

    for (const query of ['額度用完', '配額', '用量']) {
      await search.fill(query);
      assert.ok((await chapters()).includes('ch3'), query);
    }
    await search.fill('附件上傳失敗');
    assert.deepEqual(await chapters(), ['ch5']);
    assert.deepEqual(await sections(), [], 'synonym-only match lists the chapter itself');
    assert.equal(await status.textContent(), '找到 1 章、0 個職務案例');

    // 每章都插入的職務練習文字不算內容
    await search.fill('依職務練習');
    assert.deepEqual(await chapters(), []);

    await search.fill('附件 失敗');
    assert.ok((await sections()).includes('ch5-s4'));
    const link = page.locator('.section-link[href="#ch5-s4"]');
    assert.ok(await height(link) >= 44, 'touch target');
    await link.click();
    await page.waitForURL(/#ch5-s4$/);
    assert.equal(await page.locator('#ch5').evaluate(el => el.open), true);
    await inView(page, '#ch5-s4');
    assert.equal(await search.inputValue(), '附件 失敗', 'opening a subsection keeps the query');

    await search.fill('附件');
    const count = await page.locator('.case-result').count();
    assert.ok(count > 0);
    assert.equal(await status.textContent(), '找到 ' + (await chapters()).length + ' 章、' + count + ' 個職務案例');
    const above = await page.evaluate(() => document.querySelector('#case-search-results').getBoundingClientRect().top
      < document.querySelector('.chapter-nav').getBoundingClientRect().top);
    assert.ok(above, 'case results come before the chapter list');

    await search.fill('zzz-no-such-word');
    assert.ok(await page.locator('#empty').isVisible());
    const suggestions = page.locator('#empty .suggest button');
    for (let i = 0; i < await suggestions.count(); i++) {
      await search.fill('zzz-no-such-word');
      const term = (await suggestions.nth(i).textContent()).trim();
      assert.ok(await height(suggestions.nth(i)) >= 44, term);
      await suggestions.nth(i).click();
      assert.equal(await search.inputValue(), term);
      assert.ok((await chapters()).length > 0, term);
    }
    const size = await page.evaluate(() => ({view: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth}));
    assert.ok(size.scroll <= size.view + 2, JSON.stringify(size));
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, '']);
    assert.ok(requests.every(url => !/[?&](q|query|search)=/.test(url)), requests.join());
    assert.equal(new URL(page.url()).search, '');
  }));
}

// 章節索引的排版：固定內距、號碼對齊首行、最多兩行、手機不顯示說明。
for (const width of [1280, 1024, 768, 390, 320]) {
  test('claude chapter index layout ' + width + ': even rows, aligned numbers, no split or clipped titles', () => onGuide({viewport: {width, height: 900}}, {}, async page => {
    await page.goto(getPageUrl('claude-guide.html'), {waitUntil: 'networkidle'});
    await page.locator('#library > summary').click();
    await page.evaluate(() => document.fonts.ready);
    const rows = await page.locator('.chapter-link').evaluateAll(links => links.map(a => {
      const [num, title] = a.children;
      const box = a.getBoundingClientRect();
      const style = getComputedStyle(a);
      // 只量看得到的字：螢幕閱讀器專用的冒號與手機上的說明不算
      const chars = [];
      const walker = document.createTreeWalker(title ?? a, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        if (getComputedStyle(node.parentElement).position === 'absolute') continue;
        for (let i = 0; i < node.length; i++) {
          const range = document.createRange();
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const rect = range.getClientRects()[0];
          if (rect) chars.push({c: node.data[i], top: Math.round(rect.top), left: rect.left, right: rect.right});
        }
      }
      const tops = [...new Set(chars.map(x => x.top))];
      const desc = a.querySelector('.chapter-desc');
      return {
        id: a.dataset.chapter,
        nameWeight: getComputedStyle(a.querySelector('.chapter-name') ?? a).fontWeight,
        text: a.textContent.replace(num?.textContent ?? '', '').trim(),
        height: box.height,
        padding: [parseFloat(style.paddingTop), parseFloat(style.paddingBottom)],
        border: style.borderBottomWidth,
        numOffset: num && title ? Math.abs(num.getBoundingClientRect().top - title.getBoundingClientRect().top) : null,
        textLeft: title ? Math.round(title.getBoundingClientRect().left - box.left) : null,
        lines: tops.map(top => chars.filter(x => x.top === top).map(x => x.c).join('')),
        clipped: a.scrollWidth > a.clientWidth || chars.some(x => x.left < box.left - 1 || x.right > box.right + 1),
        descWidth: desc ? desc.getBoundingClientRect().width : null,
      };
    }));
    assert.equal(rows.length, 16);
    for (const row of rows) {
      assert.ok(row.padding[0] >= 8 && row.padding[0] === row.padding[1], row.id + ' padding ' + row.padding);
      assert.ok(row.height >= 44, row.id + ' touch target');
      assert.equal(row.border, '1px', row.id);
      assert.ok(row.numOffset !== null && row.numOffset < 2, row.id + ' number aligns with first line');
      assert.ok(row.lines.length <= 2, row.id + ' ' + row.lines.join(' / '));
      assert.equal(row.clipped, false, row.id);
      if (row.descWidth !== null) assert.equal(row.descWidth > 1, width >= 768, row.id + ' description');
    }
    assert.equal(new Set(rows.map(row => row.textLeft)).size, 1, 'title column');
    assert.deepEqual([...new Set(rows.map(row => row.nameWeight))], ['400'], 'every name has the same weight');
    assert.equal(rows.find(row => row.id === 'ch10').text, '技能（Skill）：讓 Claude 記住工作方法');
    for (const [id, word] of [['ch5', '基本驗收'], ['ch15', '可重複']]) {
      const {lines} = rows.find(row => row.id === id);
      assert.ok(lines.some(line => line.includes(word)), id + ' splits ' + word + ': ' + lines.join(' / '));
    }
    const size = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(size[0] <= size[1], 'horizontal overflow ' + size);
  }));
}

const keywordTargets = readFileSync(new URL('../SPEC.md', import.meta.url), 'utf8')
  .split('<!-- hub-keyword-contract:start -->')[1].split('<!-- hub-keyword-contract:end -->')[0]
  .trim().split('\n').slice(2).map(line => line.split('|')[2].trim());

for (const device of viewports) {
  for (const javaScriptEnabled of [true, false]) {
    const mode = javaScriptEnabled ? 'with JavaScript' : 'without JavaScript';
    test('HUB-29 ' + device.name + ' ' + mode + ': every keyword lands on visible content', () => onGuide(device, {javaScriptEnabled}, async page => {
      // 不同關鍵字可能指向同一段（Git 與工作樹），同一目標走一次，每個連結都量高度。
      for (const href of new Set(keywordTargets)) {
        // 停用 JavaScript 時 domcontentloaded 不等樣式檔，太早量高度會量到無樣式的連結。
        await page.goto(getPageUrl('learning.html'), {waitUntil: 'load'});
        const link = page.locator('#keywords a[href="' + href + '"]');
        for (const item of await link.all()) assert.ok(await height(item) >= 44, href);
        await link.first().click();
        const [path, id] = href.split('#');
        await page.waitForURL(url => url.pathname.endsWith('/' + path) && url.hash === '#' + id);
        await page.waitForLoadState(javaScriptEnabled ? 'networkidle' : 'load');
        const target = page.locator('#' + id);
        // 無 JavaScript 時，收合章節本身維持原生行為：標題列要看得到、點一下可展開。
        await target.waitFor({state: 'visible'});
        // 停用 JavaScript 時 waitForFunction 不會執行，改由測試端輪詢；部分頁面是平滑捲動。
        let inWindow = false;
        for (let tries = 0; tries < 80 && !inWindow; tries++) {
          inWindow = await target.evaluate(el => {
            const box = el.getBoundingClientRect();
            return box.top < innerHeight - 40 && box.bottom > 40 && box.top > -innerHeight / 2;
          });
          if (!inWindow) await page.waitForTimeout(100);
        }
        assert.ok(inWindow, href + ' is not scrolled into view');
        if (javaScriptEnabled) {
          assert.ok(await target.evaluate(el => {
            for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) if (!d.open) return false;
            return true;
          }), href + ' stays collapsed');
        }
      }
    }));
  }
}

for (const device of viewports) {
  test('HUB-30 ' + device.name + ': first screen shows the first topic card and the first scenario', () => onGuide(device, {}, async page => {
    const bottom = locator => locator.evaluate(el => el.getBoundingClientRect().bottom);
    for (const [path, selector] of [['learning.html', '.topic-card h4'], ['index.html', '.mission-tab strong']]) {
      await page.goto(getPageUrl(path), {waitUntil: 'networkidle'});
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => scrollY), 0);
      assert.ok(await bottom(page.locator(selector).first()) <= device.viewport.height, path + ' first title below the fold');
    }
    // HUB-13：桌機三張入口卡並排、手機單欄；卡片任何位置都點得到同一個連結。
    await page.goto(getPageUrl('learning.html'), {waitUntil: 'networkidle'});
    const tops = await page.locator('.topic-card').evaluateAll(cards => cards.map(card => Math.round(card.getBoundingClientRect().top)));
    assert.equal(new Set(tops).size, device.viewport.width < 768 ? 3 : 1, 'topic card columns: ' + tops);
    for (const card of await page.locator('.topic-card').all()) {
      await card.locator('.question').scrollIntoViewIfNeeded();
      assert.ok(await card.locator('.question').evaluate(el => {
        const box = el.getBoundingClientRect();
        const hit = document.elementFromPoint(box.left + 4, box.top + 4);
        return hit === el.closest('.topic-card').querySelector('.topic-link');
      }), 'whole card opens its topic');
    }
    // 完整示範是一列連結：掛在自己的 h3 下，整列可點，手機不撐出畫面。
    const row = page.locator('.topic-group:has(> h3#group-example) > a.topic-link');
    assert.equal(await row.getAttribute('href'), 'workflow.html');
    await row.scrollIntoViewIfNeeded();
    assert.ok(await row.evaluate(el => {
      const box = el.getBoundingClientRect();
      const inside = [[box.left + 2, box.top + 2], [box.right - 2, box.bottom - 2]].every(([x, y]) => el.contains(document.elementFromPoint(x, y)));
      return inside && box.height >= 56 && document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    }), 'the whole demo row is clickable and fits');
    if (device.viewport.width < 768) {
      await page.goto(getPageUrl('learning.html'), {waitUntil: 'networkidle'});
      const cta = page.locator('[data-hero-band] a > span:last-child');
      assert.ok(await cta.isVisible());
      assert.equal(await cta.innerText(), '瀏覽學習專題');
      const overlap = await page.evaluate(() => {
        const box = s => document.querySelector(s).getBoundingClientRect();
        const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        const art = box('.lab-hero-art .hero-art');
        return hit(art, box('[data-hero-band] a > span:last-child')) || hit(art, box('[data-hero-band] .lab-arrow'));
      });
      assert.equal(overlap, false, 'hero art overlaps the call to action');
    }
  }));
}

// HUB-23：Codex 頁的長度上限、錨點展開與無 JavaScript 可讀。
const codexAnchors = ['models', 'effort', 'ultra', 'cost', 'dispatch', 'luna', 'luna-tasks', 'luna-effort', 'luna-fleet', 'luna-rules', 'sources'];
const landed = async (page, id) => {
  await page.waitForFunction(id => {
    const el = document.getElementById(id);
    for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) if (!d.open) return false;
    const top = el.getBoundingClientRect().top;
    return top > -2 && top < innerHeight - 40;
  }, id, {timeout: 5000});
};
for (const device of viewports) {
  const limit = device.viewport.width < 768 ? 9 : 7;
  test('HUB-23 ' + device.name + ': Codex page stays within ' + limit + ' screens', () => onGuide(device, {}, async page => {
    await page.goto(getPageUrl('codex-models.html'), {waitUntil: 'networkidle'});
    await page.evaluate(() => document.fonts.ready);
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
    assert.ok(screens <= limit, 'too long: ' + screens);
  }));

  test('HUB-23 ' + device.name + ': anchors open collapsed lessons on load, reload, menu and repeat clicks', () => onGuide(device, {reducedMotion: 'reduce'}, async page => {
    const url = getPageUrl('codex-models.html');
    for (const id of codexAnchors) {
      await page.goto('about:blank');
      await page.goto(url + '#' + id, {waitUntil: 'networkidle'});
      await landed(page, id);
    }
    await page.goto('about:blank');
    await page.goto(url + '#cost', {waitUntil: 'networkidle'});
    await page.reload({waitUntil: 'networkidle'});
    await landed(page, 'cost');
    // 頁內沒有指向收合區的現成連結，用暫時連結驗證「同一個連結再點一次」。
    await page.evaluate(() => document.querySelector('#models h2').insertAdjacentHTML('afterend', '<a id="again" href="#cost">cost</a>'));
    await page.evaluate(() => { document.getElementById('cost').closest('details').open = false; });
    await page.locator('#again').click();
    await landed(page, 'cost');
    for (const link of await page.locator('nav[aria-label="本頁選單"] a').all()) {
      await link.click();
      await landed(page, (await link.getAttribute('href')).slice(1));
    }
  }));

  test('HUB-23 ' + device.name + ' without JavaScript: collapsed lessons stay readable', () => onGuide(device, {javaScriptEnabled: false}, async page => {
    await page.goto(getPageUrl('codex-models.html'), {waitUntil: 'load'});
    for (const id of codexAnchors) assert.equal(await page.locator('#' + id).count(), 1, id);
    // 章節列裡還有長表格的內層收合：照 DOM 順序由外往內打開，只點自己的 summary。
    for (const section of await page.locator('main details').all()) {
      const body = section.locator(':scope > :not(summary)').first();
      assert.equal(await body.isVisible(), false, 'collapsed in the static page');
      await section.locator(':scope > summary').click();
      assert.equal(await body.isVisible(), true);
    }
  }));
}

// HUB-30：768px 的橘帶上，主視覺插畫不可蓋住行動文字。
test('HUB-30 768: learning hero art stays clear of the call to action', () => onGuide({viewport: {width: 768, height: 900}}, {}, async page => {
  await page.goto(getPageUrl('learning.html'), {waitUntil: 'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({content: '*,*::before,*::after{animation:none!important}'});
  const overlap = await page.evaluate(() => {
    const box = el => el.getBoundingClientRect();
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const targets = [...document.querySelectorAll('[data-hero-band] a > span')].map(box);
    const art = box(document.querySelector('.lab-hero-art .hero-art'));
    return targets.filter(target => hit(art, target)).length;
  });
  assert.equal(overlap, 0);
  assert.equal(await page.locator('[data-hero-band] a > span').count(), 2, 'arrow and label were measured');
}));

// HUB-32：插畫是裝飾，不可蓋住任何文字，也不可被裁掉或撐出水平捲動。
for (const [width, height] of [[320, 700], [390, 844], [768, 900], [1024, 768], [1280, 800]]) {
  test('HUB-32 ' + width + ': hero art covers no text on any page', () => onGuide({viewport: {width, height}}, {}, async page => {
    for (const path of ['learning.html', 'index.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'workflow.html', 'system-analysis.html']) {
      await page.goto(getPageUrl(path), {waitUntil: 'load'});
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({content: '*,*::before,*::after{animation:none!important}'});
      const result = await page.evaluate(() => {
        const holder = document.querySelector('.lab-hero-art');
        const art = holder.querySelector('.hero-art').getBoundingClientRect();
        const covered = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent.trim() || holder.contains(node) || !node.parentElement.checkVisibility({visibilityProperty: true})) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          if ([...range.getClientRects()].some(r => r.width > 1 && r.left < art.right - 1 && r.right > art.left + 1 && r.top < art.bottom - 1 && r.bottom > art.top + 1)) covered.push(node.textContent.trim());
        }
        return {covered, hidden: holder.getAttribute('aria-hidden'), width: art.width, right: art.right, overflow: document.documentElement.scrollWidth - innerWidth};
      });
      assert.deepEqual(result.covered, [], path + ' hero art covers text');
      assert.equal(result.hidden, 'true', path);
      assert.ok(result.width >= 150 && result.right <= width + 1, path + ' hero art size ' + JSON.stringify(result));
      assert.ok(result.overflow <= 1, path + ' overflows');
    }
  }));
}

// HUB-06：樣式在 <head> 載入。延遲本站 CSS，逐影格記錄外觀，換頁時不得先畫出無樣式內容。
for (const device of viewports) {
  test('HUB-06 ' + device.name + ': content is styled from the first painted frame', () => onGuide(device, {}, async page => {
    await page.route(url => url.hostname === '127.0.0.1' && url.pathname.endsWith('.css'), async route => {
      await new Promise(done => setTimeout(done, 400));
      await route.continue();
    });
    await page.addInitScript(() => {
      window.__frames = [];
      const tick = () => {
        if (document.querySelector('h1')) {
          const style = getComputedStyle(document.body);
          const nav = document.querySelector('nav');
          window.__frames.push([style.backgroundColor, style.fontFamily, nav ? getComputedStyle(nav).display : 'none'].join(' | '));
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    const flashes = [];
    for (const path of ['learning.html', 'index.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'workflow.html', 'system-analysis.html']) {
      await page.goto(getPageUrl(path), {waitUntil: 'load'});
      // 沒記到影格代表沒有觀察到任何事，不能當成通過。
      await page.waitForFunction(() => window.__frames.length >= 5);
      const looks = await page.evaluate(() => [...new Set(window.__frames)]);
      if (looks.length !== 1) flashes.push({path, looks});
    }
    assert.deepEqual(flashes, []);
  }));
}

// 介面一致性（HUB-11、HUB-15、HUB-21）：以下各項改壞時必須失敗
const consistencyPages = ['learning.html', 'claude-guide.html', 'index.html', 'guide.html', 'codex-models.html', 'workflow.html', 'system-analysis.html'];
for (const width of [1280, 768, 390]) {
  const device = {viewport: {width, height: width < 768 ? 844 : 900}};
  test('HUB-21 HUB-11 ' + width + ': only off-site menu links show an arrow and the current topic looks the same', () => onGuide(device, {}, async page => {
    const current = [];
    for (const path of consistencyPages) {
      await page.goto(getPageUrl(path), {waitUntil: 'load'});
      const menu = await page.locator('nav[aria-label="本頁選單"] a').evaluateAll(links => links.map(a => ({
        href: a.getAttribute('href'), arrow: getComputedStyle(a, '::after').content.includes('↗'),
      })));
      assert.ok(menu.length, path + ' page menu');
      for (const link of menu) assert.equal(link.arrow, /^https?:/.test(link.href), path + ' ' + link.href);
      current.push(await page.locator('nav[aria-label="全站導覽"] a[aria-current="page"]').evaluate(a => {
        const style = getComputedStyle(a);
        return [style.color, style.textDecorationLine, style.borderBottomWidth, style.borderBottomStyle].join(' | ');
      }));
      const underlined = await page.locator('nav[aria-label="全站導覽"] a, .lab-page-header a, .lab-arrow, [data-hero-band] a').evaluateAll(
        links => links.filter(a => getComputedStyle(a).textDecorationLine !== 'none').map(a => a.textContent.trim()));
      assert.deepEqual(underlined, [], path + ' chrome links must not be text-underlined');
    }
    assert.deepEqual(current, consistencyPages.map(() => 'rgb(17, 17, 17) | none | 2px | solid'));
  }));

  test('HUB-15 ' + width + ': guide band reaches the viewport edge with a legible arrow and hero art', () => onGuide(device, {}, async page => {
    await page.goto(pageUrl, {waitUntil: 'load'});
    const band = page.locator('[data-hero-band]');
    await band.scrollIntoViewIfNeeded();
    const hero = await band.evaluate(el => {
      const box = node => node.getBoundingClientRect();
      const edge = document.documentElement.clientWidth;
      const arrow = el.querySelector('.lab-arrow');
      const hit = document.elementFromPoint(edge - 1, box(el).top + box(el).height / 2);
      const label = el.querySelector('a > span:last-child');
      return {
        reachesEdge: el.contains(hit) && Math.abs(box(el).right - edge) <= 1,
        inset: edge - box(document.querySelector('.lab-hero-art')).right,
        gap: box(label).left - box(arrow).right,
        offCentre: Math.abs((box(label).top + box(label).bottom) / 2 - (box(arrow).top + box(arrow).bottom) / 2),
        arrowColor: getComputedStyle(arrow).color,
        overflow: document.documentElement.scrollWidth - edge,
      };
    });
    assert.ok(hero.reachesEdge, 'band is clipped before the viewport edge');
    // 手機插畫貼齊畫面右緣，桌機內縮對齊內容欄。
    assert.ok(width < 768 ? Math.abs(hero.inset) <= 1 : hero.inset >= 20, 'hero art inset: ' + hero.inset);
    assert.ok(hero.gap >= 8, 'arrow and label need space: ' + hero.gap);
    assert.ok(hero.offCentre <= 2, 'label not centred on arrow: ' + hero.offCentre);
    assert.equal(hero.arrowColor, 'rgb(255, 255, 255)');
    assert.ok(hero.overflow <= 1, 'horizontal overflow: ' + hero.overflow);
  }));
}

// HUB-34：打開章節列就把網址換成那一章，整頁重新載入時才回得去。
for (const device of viewports) {
  test('HUB-34 ' + device.name + ': opening a row puts its anchor in the URL without new history', () => onGuide(device, {reducedMotion: 'reduce'}, async page => {
    const openRow = async (file, id) => {
      await page.goto(getPageUrl(file), {waitUntil: 'networkidle'});
      const length = await page.evaluate(() => history.length);
      await page.locator('#' + id + ' > summary').click();
      await page.waitForFunction(id => location.hash === '#' + id, id);
      assert.equal(await page.evaluate(() => history.length), length, file + ': no new history entry');
    };
    await openRow('claude-guide.html', 'library');
    await openRow('codex-models.html', 'effort');
    await openRow('guide.html', 'watchdog');
    // 章節內文沒有連到別頁的同站連結，從這一章裡用全站導覽離開。
    await page.locator('#watchdog').evaluate(el => el.scrollIntoView());
    await page.evaluate(() => { const link = document.querySelector('nav[aria-label="全站導覽"] a[href*="claude-guide"]'); setTimeout(() => link.click()); });
    await page.waitForURL(url => url.pathname.endsWith('/claude-guide.html'));
    await page.waitForLoadState('load');
    await page.goBack({waitUntil: 'networkidle'});
    assert.equal(await isOpen(page.locator('#watchdog')), true, 'the row is still open after going back');
    await inView(page, '#watchdog > summary');
    // 深層連結自動展開外層章節時，網址維持原樣。
    await page.goto(getPageUrl('guide.html') + '#role-pm', {waitUntil: 'networkidle'});
    assert.equal(new URL(page.url()).hash, '#role-pm');
  }));
}

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
  test(`workflow example popover opens, fits and closes at ${viewport.width}`, { timeout: 60000 }, async () => {
    const browser = await chromium.launch(browserOptions({ headless: true }));
    try {
      for (const javaScriptEnabled of [true, false]) {
        const context = await browser.newContext({ viewport, javaScriptEnabled });
        const page = await context.newPage();
        await page.goto(getPageUrl('workflow.html'), { waitUntil: 'networkidle' });
        await page.locator('#feature-flow > summary').click();
        const open = page.locator('#feature-flow button[popovertarget="flow-example"]').first();
        const title = page.locator('#flow-example-title');
        assert.equal(await title.isVisible(), false, 'hidden before opening');
        await open.click();
        assert.equal(await title.isVisible(), true, `opens (JavaScript ${javaScriptEnabled})`);
        if (javaScriptEnabled) {
          assert.deepEqual(await page.evaluate(() => [document.documentElement, ...document.querySelectorAll('#flow-example, #flow-example *')]
            .filter(e => (e === document.documentElement ? e.scrollWidth - innerWidth : /auto|scroll/.test(getComputedStyle(e).overflowX) ? e.scrollWidth - e.clientWidth : 0) > 1)
            .map(e => e.tagName + ' ' + e.className)), [], 'no sideways scrolling');
          if (viewport.width < 500) {
            // 捲到最底後關閉鈕要還在原位而且點得到
            assert.equal(await page.evaluate(() => {
              const panel = document.querySelector('#flow-example [popovertargetaction="hide"] ~ div');
              panel.scrollTop = panel.scrollHeight;
              const button = [...panel.querySelectorAll('button')].find(e => e.textContent.trim() === '關閉'), r = button.getBoundingClientRect();
              return panel.scrollTop > 0 && r.top >= 0 && r.bottom <= innerHeight && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === button;
            }), true, 'close button stays reachable after scrolling to the bottom');
          }
          const closers = [
            ['Escape', () => page.keyboard.press('Escape')],
            ['close button', () => page.getByRole('button', { name: '關閉' }).click()],
            ['outside click', () => page.mouse.click(3, 3)],
          ];
          for (const [name, close] of closers) {
            if (!await title.isVisible()) await open.click();
            await close();
            assert.equal(await title.isVisible(), false, `${name} closes`);
            assert.equal(await open.evaluate(e => e === document.activeElement), true, `${name} returns focus`);
          }
        }
        await context.close();
      }
    } finally { await browser.close(); }
  });
}

// HUB-38：各頁剛打開的高度上限。全部展開後必定超過，用來證明量得出超標
const openingHeights = [
  ['learning.html', 1995, 3286],
  ['index.html', 2137, 2622],
  ['codex-models.html', 2489, 2835],
  ['claude-guide.html', 3105, 3833],
  ['workflow.html', 5200, 7450],
  ['guide.html', 3755, 5026],
  ['system-analysis.html', 2200, 2560],
];
test('HUB-38: pages stay short when they open', { timeout: 120000 }, async () => {
  const browser = await chromium.launch(browserOptions({ headless: true }));
  try {
    for (const [path, wide, narrow] of openingHeights) {
      for (const [width, limit] of [[1280, wide], [390, narrow]]) {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        await page.goto(getPageUrl(path), { waitUntil: 'networkidle' });
        const assertShort = async () => {
          const height = await page.evaluate(() => document.fonts.ready.then(() => document.documentElement.scrollHeight));
          assert.ok(height <= limit, `${path} ${width}px 高 ${height}px，上限 ${limit}px`);
        };
        await assertShort();
        await page.evaluate(() => document.querySelectorAll('main details').forEach(details => { details.open = true; }));
        await assert.rejects(assertShort, /上限/);
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});
