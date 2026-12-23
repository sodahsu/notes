import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const hub = stripSlotBoundaries(read('../learning.html'));
const spec = read('../SPEC.md');
const topics = spec.match(/<!-- hub-topic-contract:start -->([\s\S]*?)<!-- hub-topic-contract:end -->/)[1]
  .trim().split('\n').slice(2).map(row => row.split('|')[1].trim());

test('學習中心只用一種入口：兩組專題卡，不再有任務入口（HUB-13）', () => {
  assert.doesNotMatch(hub, /class="task-entry"|class="task-card"|我想做什麼/);
  assert.doesNotMatch(spec, /hub-task-entry-contract/);
  const topicStart = hub.indexOf('id="topics"');
  const section = hub.slice(topicStart, hub.indexOf('id="how"'));
  const groups = [...section.matchAll(/<section class="topic-group[^"]*"[^>]*><h3 id="group-(\w+)"[^>]*>([^<]+)<\/h3>([\s\S]*?)<\/section>/g)]
    .map(([, id, title, body]) => ({ id, title, hrefs: [...body.matchAll(/<a href="([^"]+)" class="topic-link[^"]*">/g)].map(m => m[1]) }));
  assert.deepEqual(groups.map(({ id, title }) => [id, title]), [['office', '辦公應用'], ['dev', 'AI 開發']]);
  assert.deepEqual(groups.flatMap(group => group.hrefs), topics, '專題卡順序與 hub-topic-contract 一致');
  assert.deepEqual(groups[0].hrefs, ['claude-guide.html']);
  assert.equal((section.match(/<article class="topic-card[^"]*">/g) || []).length, topics.length);
  for (const card of section.split('<article class="topic-card').slice(1)) {
    // 卡片先寫讀者手上的工作（問題句），再寫適合對象與行動連結
    assert.match(card, /<h4[^>]*>[^<]+<\/h4><p class="what[^"]*">[^<]+<\/p><p class="question[^"]*">[^<]+<\/p>[\s\S]*class="audience[\s\S]*class="topic-link/);
    assert.doesNotMatch(card, /學習成果/);
  }
  assert.match(hub, /<div class="lab-hero-art[^"]*" aria-hidden="true"><svg class="hero-art"/);
});
