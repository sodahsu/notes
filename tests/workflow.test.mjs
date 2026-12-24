// HUB-36：完整示範頁的段落、步驟標示、站內連結與不得出現的資料。
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const rows = read('SPEC.md').split('<!-- workflow-section-contract:start -->')[1].split('<!-- workflow-section-contract:end -->')[0]
  .trim().split('\n').slice(2).map(row => row.split('|').slice(1, -1).map(cell => cell.trim()));
const html = read('workflow.html').replace(/<!--[\s\S]*?-->/g, '');
const main = html.match(/<main\b[^>]*\bworkflow-main\b[\s\S]*<\/main>/)?.[0] ?? '';
const text = part => part.replace(/<[^>]+>/g, '').trim();
// 編號方塊和步驟名稱是分開的元素，中間的空白不影響讀者看到的內容
const squash = part => text(part).replace(/\s/g, '');
const headings = level => [...main.matchAll(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)</h${level}>`, 'g'))].map(([, inner]) => squash(inner));
// 章節列沒有巢狀的 details，所以取到第一個結束標籤就是整列
const chapter = id => main.match(new RegExp(`<details\\b[^>]*\\sid="${id}"[\\s\\S]*?</details>`))?.[0] ?? '';
const caseSteps = () => {
  const flow = main.match(/<section\b[^>]*\sid="flow"[\s\S]*?<\/section>/)?.[0] ?? '';
  const lists = [...flow.matchAll(/<ol\b[^>]*class="(?:[^"]* )?steps(?: [^"]*)?"[^>]*>([\s\S]*?)<\/ol>/g)];
  assert.equal(lists.length, 1);
  return lists[0][1].split(/<li\b/).slice(1).map(step => text('<li' + step));
};

test('段落的 id、標題、順序與開合依 workflow-section-contract', async () => {
  const { updated } = await import('../src/pages/workflow/steps.js');
  assert.ok(rows.length > 0 && main, 'contract and <main class="workflow-main">');
  let last = -1;
  for (const [id, title, summary] of rows) {
    const at = main.indexOf(` id="${id}"`);
    assert.ok(at > last, `#${id} missing or out of order`);
    last = at;
    assert.equal(squash(main.slice(at).match(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/)?.[2] ?? ''), title.replace(/\s/g, ''), id);
    const row = main.match(new RegExp(`<details\\b[^>]*\\sid="${id}"[^>]*>\\s*<summary[\\s\\S]*?</summary>`))?.[0];
    if (summary === '（直接攤開）') assert.equal(row, undefined, `#${id} stays open`);
    else assert.ok(row && text(row).endsWith(summary.replace('{updated}', updated)), `#${id} row: ${summary}`);
  }
});

test('真實案例五步，兩步由我決定、三步 AI 做', () => {
  const steps = caseSteps();
  assert.equal(steps.length, 5);
  assert.equal(steps.filter(step => step.includes('由我決定')).length, 2);
  assert.equal(steps.filter(step => step.includes('AI 做')).length, 3);
});

test('流程圖、五個大段、真實案例的步驟名稱與順序一致', async () => {
  // 在測試裡才載入：少了這個檔案時只有這一條失敗
  const { steps } = await import('../src/pages/workflow/steps.js');
  assert.equal(steps.length, 5);
  const labels = steps.map((step, i) => `${i + 1}${step.name}`.replace(/\s/g, ''));

  const overview = main.match(/<section\b[^>]*\sid="overview"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? '';
  const cells = [...overview.matchAll(/<a\b[^>]*\shref="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.deepEqual(cells.map(([, id]) => id), steps.map(step => step.id), '流程圖每一格依序連到各步');
  cells.forEach(([, , inner], i) => assert.ok(squash(inner).startsWith(labels[i]), `流程圖第 ${i + 1} 格：${squash(inner)}`));

  assert.deepEqual(headings(2).filter(heading => /^\d/.test(heading)), labels, '大段標題');

  const names = caseSteps().map(step => step.replace(/\s/g, '').replace(/^\d+[.、]?/, ''));
  assert.equal(names.length, labels.length);
  names.forEach((step, i) => assert.ok(step.startsWith(steps[i].name.replace(/\s/g, '')), `真實案例第 ${i + 1} 步：${step}`));
});

test('站內連結的頁面與錨點都存在', () => {
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^[a-z]+:/i.test(href)) continue;
    const [path, id] = href.split('#');
    const file = path.split('?')[0].replace(/^\.\//, '') || (href.startsWith('#') ? 'workflow.html' : 'index.html');
    assert.ok(existsSync(new URL(`../dist/${file}`, import.meta.url)), href);
    if (id) assert.ok(read(file).includes(` id="${id}"`), href);
  }
});

test('沒有 email 與作者中繼資料', () => {
  assert.doesNotMatch(text(main), /場對話|次派工|中位數|天的紀錄|凌晨/);
  assert.doesNotMatch(html, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(html, /name="author"|rel="author"|article:author|"author"\s*:/i);
});

test('頁首和 #sources 的日期都等於 steps.js 的 updated', async () => {
  const { updated } = await import('../src/pages/workflow/steps.js');
  assert.match(updated ?? '', /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(text(main).match(/資料更新：(\d{4}-\d{2}-\d{2})/)?.[1], updated, '頁首');
  const row = main.match(/<details\b[^>]*\sid="sources"[^>]*>\s*<summary[\s\S]*?<\/summary>/)?.[0] ?? '';
  assert.equal(row.match(/(\d{4}-\d{2}-\d{2}) 更新/)?.[1], updated, '#sources 列');
});

test('虛構的例子和看門狗的界線寫在該列裡', () => {
  assert.match(text(chapter('backoffice').split('</summary>')[1]?.match(/<p\b[\s\S]*?<\/p>/)?.[0] ?? ''), /虛構/, '#backoffice 第一段');
  assert.match(text(chapter('watch')), /Orca 沒有內建/);
  assert.match(text(chapter('watch')), /不會自己關掉或重派/);
});

test('派工分級表依序是主調度、S、M、L、XL，XL 先問我', () => {
  const body = chapter('levels').match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
  const levels = [...body.matchAll(/<tr\b[^>]*>\s*<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(([, cell]) => squash(cell));
  assert.deepEqual(levels, ['主調度', 'S', 'M', 'L', 'XL先問我']);
});

test('每張圖不是有替代說明，就是對讀屏隱藏', () => {
  // Hero 插畫由外層的 aria-hidden 隱藏，連外層一起拿掉再查
  const rest = main.replace(/<div\b[^>]*\saria-hidden="true"[^>]*><svg\b[\s\S]*?<\/svg><\/div>/g, '');
  const tags = rest.match(/<svg\b[^>]*>/g) ?? [];
  assert.ok(tags.length > 10, `只找到 ${tags.length} 張`);
  for (const tag of tags)
    assert.ok(/\saria-hidden="true"/.test(tag) || (/\srole="img"/.test(tag) && /\saria-label="[^"]+"/.test(tag)), tag);
});
