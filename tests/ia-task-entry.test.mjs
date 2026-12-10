import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const hub = read('../learning.html');
const spec = read('../SPEC.md');
const contract = spec.match(/<!-- hub-task-entry-contract:start -->([\s\S]*?)<!-- hub-task-entry-contract:end -->/)?.[1];
assert.ok(contract, 'SPEC.md 必須包含 hub-task-entry-contract');

const entries = contract.trim().split('\n').slice(2).map(row => {
  const [, label, situation, href] = row.split('|').map(cell => cell.trim());
  return { label, situation, href: href.replaceAll('`', '') };
});

test('任務入口依契約順序放在專題說明後、工具卡前', () => {
  const topicStart = hub.indexOf('id="topics"');
  const description = hub.indexOf('class="section-desc"', topicStart);
  const taskStart = hub.indexOf('class="task-entry"', topicStart);
  const gridStart = hub.indexOf('class="learning-grid"', topicStart);
  const block = hub.slice(taskStart, gridStart);
  assert.ok(topicStart >= 0 && description > topicStart && taskStart > description && gridStart > taskStart, '任務區必須在專題說明後、工具卡前');
  assert.match(block, /<h3\b[^>]*>我想做什麼<\/h3>/);
  assert.doesNotMatch(block, /<article\b[^>]*\bclass="[^"]*\bcard\b|學習成果：/);
  assert.equal((hub.match(/<article class="lab-card topic-card">/g) || []).length, 4);

  const cards = [...hub.matchAll(/<a class="task-card" href="([^"]+)"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)];
  assert.equal((block.match(/<a\b/g) || []).length, entries.length);
  assert.ok(cards.every(([markup]) => block.includes(markup)));
  assert.ok(entries.length > 0);
  assert.deepEqual(cards.map(([, href, label, situation]) => ({ label, situation, href })), entries);
});

for (const { label, href } of entries) {
  test(`${label}直達教材章節（${href}）`, () => {
    const target = href.match(/^([\w-]+\.html)#([\w-]+)$/);
    assert.ok(target, `${label} → ${href} 必須包含檔案與錨點`);
    const [, file, id] = target;
    let html;
    assert.doesNotThrow(() => { html = read(`../${file}`); }, `${label} → ${href} 的檔案無法讀取`);
    const anchors = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map(match => match[1]);
    assert.ok(anchors.includes(id), `${label} → ${href} 缺少對應 id`);
  });
}
