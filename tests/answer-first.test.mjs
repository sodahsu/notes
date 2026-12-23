// SPEC SEO-08：標題是問句時，標題後第一個內容必須直接回答：一段文字，或附文字替代說明的流程圖。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// 出現在標題後就代表答案沒有排在最前面的內容。
const BLOCK = new Set(['article', 'blockquote', 'button', 'canvas', 'details', 'dl', 'figure', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'ol', 'pre', 'svg', 'table', 'ul', 'video']);
const TOKEN = /<!--[\s\S]*?-->|<\/?([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+|<)/g;

// 只留讀得到的內容：略過 script／style／template／noscript，以及裝飾用的 aria-hidden 節點。
function tokens(html) {
  const out = [];
  const stack = [];
  for (const [raw, name, attrs, text] of html.matchAll(TOKEN)) {
    const hidden = stack.some(entry => entry.hidden);
    if (text !== undefined) {
      if (!hidden && text.trim()) out.push({ type: 'text', text });
      continue;
    }
    if (!name) continue;
    const tag = name.toLowerCase();
    if (raw.startsWith('</')) {
      const at = stack.findLastIndex(entry => entry.tag === tag);
      if (at < 0) continue;
      const wasHidden = stack.slice(0, at + 1).some(entry => entry.hidden);
      stack.length = at;
      if (!wasHidden) out.push({ type: 'close', tag });
      continue;
    }
    const skip = ['script', 'style', 'template', 'noscript'].includes(tag) || /\saria-hidden="true"/.test(attrs);
    if (!hidden && !skip) out.push({ type: 'open', tag, attrs });
    if (!VOID.has(tag) && !raw.endsWith('/>')) stack.push({ tag, hidden: skip });
  }
  return out;
}

function unanswered(html) {
  const list = tokens(html);
  const failures = [];
  let questions = 0;
  for (let i = 0; i < list.length; i++) {
    const { type, tag, attrs } = list[i];
    if (type !== 'open' || !/^h[234]$/.test(tag)) continue;
    let end = i + 1;
    let title = '';
    for (; end < list.length && !(list[end].type === 'close' && list[end].tag === tag); end++) title += list[end].text ?? '';
    title = title.trim();
    if (!title.endsWith('？')) continue;
    questions++;
    // 緊接在標題後的裸文字（沒有任何元素包著）本身就是一段回答。
    if (list[end + 1]?.type === 'text') continue;
    // 章節列：標題在 summary 裡、緊接著的 span 說明就是回答。
    const inSummary = list.slice(0, i).findLast(t => t.tag === 'summary')?.type === 'open';
    if (inSummary && list[end + 1]?.type === 'open' && list[end + 1].tag === 'span' && list[end + 2]?.text?.trim()) continue;
    const next = list.slice(end + 1).findIndex(t => t.type === 'text' || (t.type === 'open' && (t.tag === 'p' || BLOCK.has(t.tag))));
    const at = next < 0 ? -1 : end + 1 + next;
    const first = list[at];
    let answer = '';
    if (first?.type === 'open' && first.tag === 'p') {
      for (let j = at + 1; j < list.length && !(list[j].type === 'close' && list[j].tag === 'p'); j++) answer += list[j].text ?? '';
    }
    // 流程圖要有非空的 aria-label 才算回答；aria-hidden 的圖在 tokens() 就略過了。
    if (first?.tag === 'svg' && /\srole="img"/.test(first.attrs) && /\saria-label="[^"]*[^"\s][^"]*"/.test(first.attrs)) continue;
    if (!answer.trim()) {
      const id = attrs.match(/\sid="([^"]*)"/)?.[1];
      failures.push(`${title}${id ? ` #${id}` : ''} → ${first?.tag ?? `文字「${first?.text.trim().slice(0, 20)}」`}`);
    }
  }
  return { questions, failures };
}

test('通則：有文字替代說明的流程圖算回答，沒說明或隱藏的不算', () => {
  const page = svg => `<h2>可以嗎？</h2><div>${svg}</div><table></table>`;
  assert.deepEqual(unanswered(page('<svg role="img" aria-label="可以，直接做"></svg>')).failures, []);
  for (const svg of ['<svg role="img"></svg>', '<svg role="img" aria-label=" "></svg>', '<svg aria-label="可以"></svg>',
    '<svg role="img" aria-label="可以" aria-hidden="true"></svg>']) assert.equal(unanswered(page(svg)).failures.length, 1, svg);
});

test('通則：抓得到表格、卡片文字與下一個標題，放行段落', () => {
  const bad = ['<table></table>', '<div><strong>卡片</strong></div>', '<h3>下一節</h3>', '<p> </p>'];
  for (const body of bad) assert.equal(unanswered(`<h2>可以嗎？</h2>${body}`).failures.length, 1, body);
  assert.deepEqual(unanswered('<summary><h2>可以嗎？</h2><span>可以。</span></summary>').failures, []);
  assert.equal(unanswered('<h2>可以嗎？</h2><span>卡片</span>').failures.length, 1);
  assert.deepEqual(unanswered('<h2>可以嗎？</h2><div><svg aria-hidden="true"></svg><p>可以。</p></div>').failures, []);
});

for (const page of ['guide.html', 'claude-guide.html', 'codex-models.html']) {
  test(`SEO-08：${page} 的問句標題後先直接回答`, () => {
    const { questions, failures } = unanswered(readFileSync(new URL(`../${page}`, import.meta.url), 'utf8'));
    assert.ok(questions > 0, '找不到任何問句標題');
    assert.deepEqual(failures, []);
  });
}
