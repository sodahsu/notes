import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
// 問題句在頓號處分成幾個 span 只為了換行，比對文字前先拿掉。
const joinQuestions = html => html.replace(/<p class="question[^"]*">[\s\S]*?<\/p>/g, p => p.replace(/<!--[\s\S]*?-->|<span class="inline-block">|<\/span>/g, ''));
const hub = joinQuestions(stripSlotBoundaries(read('../learning.html')));
const spec = read('../SPEC.md');
const topics = spec.match(/<!-- hub-topic-contract:start -->([\s\S]*?)<!-- hub-topic-contract:end -->/)[1]
  .trim().split('\n').slice(2).map(row => row.split('|')[1].trim());
const cards = topics.filter(path => !['workflow.html', 'system-analysis.html'].includes(path));

test('學習中心只用一種入口：兩組專題卡加寫規格之前、完整示範各一列，不再有任務入口（HUB-13）', () => {
  assert.doesNotMatch(hub, /class="task-entry"|class="task-card"|我想做什麼/);
  assert.doesNotMatch(spec, /hub-task-entry-contract/);
  const topicStart = hub.indexOf('id="topics"');
  const section = hub.slice(topicStart, hub.indexOf('id="how"'));
  const groups = [...section.matchAll(/<section class="topic-group[^"]*"[^>]*><h3 id="group-(\w+)"[^>]*>([^<]+)<\/h3>([\s\S]*?)<\/section>/g)]
    .map(([, id, title, body]) => ({ id, title, hrefs: [...body.matchAll(/<a href="([^"]+)" class="topic-link[^"]*">/g)].map(m => m[1]) }));
  assert.deepEqual(groups.map(({ id, title }) => [id, title]), [['office', '辦公應用'], ['dev', 'AI 開發'], ['before', '寫規格之前'], ['example', '完整示範']]);
  assert.deepEqual(groups.flatMap(group => group.hrefs), topics, '專題卡順序與 hub-topic-contract 一致');
  assert.deepEqual(groups[0].hrefs, ['claude-guide.html']);
  assert.deepEqual(groups[2].hrefs, ['system-analysis.html']);
  assert.deepEqual(groups[3].hrefs, ['workflow.html']);
  // 寫規格之前與完整示範不算第四套教材：只有三張卡，這兩組各是一列連結。
  const before = section.slice(section.indexOf('<h3 id="group-before"'), section.indexOf('<h3 id="group-example"'));
  assert.doesNotMatch(before, /<article\b/);
  assert.match(stripSlotBoundaries(before), /系統分析入門[\s\S]*先問清楚需求/);
  const example = section.slice(section.indexOf('<h3 id="group-example"'));
  assert.doesNotMatch(example, /<article\b/);
  assert.match(stripSlotBoundaries(example), /我的 AI 工作流程[\s\S]*從一句話做到上線/);
  assert.equal((section.match(/<article class="topic-card[^"]*">/g) || []).length, cards.length);
  for (const card of section.split('<article class="topic-card').slice(1)) {
    // 卡片先寫讀者手上的工作（問題句），再寫適合對象與行動連結
    assert.match(card, /<h4[^>]*>[^<]+<\/h4><p class="what[^"]*">[^<]+<\/p><p class="question[^"]*">[^<]+<\/p>[\s\S]*class="audience[\s\S]*class="topic-link/);
    assert.doesNotMatch(card, /學習成果/);
  }
  assert.match(hub, /<div class="lab-hero-art[^"]*" aria-hidden="true"><svg class="hero-art"/);
});
