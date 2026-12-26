import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync as read } from 'node:fs';
import { readFileSync } from './helpers.mjs';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

const spec = read(new URL('../SPEC.md', import.meta.url), 'utf8');
const hub = stripSlotBoundaries(readFileSync('learning.html', 'utf8'));
const rows = spec.split('<!-- hub-keyword-contract:start -->')[1].split('<!-- hub-keyword-contract:end -->')[0]
  .trim().split('\n').slice(2).map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));

test('HUB-29: the keyword list follows its contract and every target id exists', () => {
  assert.ok(rows.length >= 10 && rows.length <= 15, String(rows.length));
  const section = hub.split('<section id="keywords"')[1]?.split('</section>')[0];
  assert.ok(section, 'missing #keywords');
  assert.doesNotMatch(section, /\bborder-/, 'keyword links are underlined, so rows carry no extra rule');
  const links = [...section.matchAll(/<a href="([^"]+)" class="keyword-link[^"]*">([^<]+)<\/a>/g)];
  assert.deepEqual(links.map(([, href, term]) => [term, href]), rows);
  for (const [term, href] of rows) {
    const [page, id] = href.split('#');
    assert.ok(id, term + ': links to a section, not to a topic home page');
    assert.match(readFileSync(page, 'utf8'), new RegExp(`\\sid="${id}"`), `${term}: missing ${href}`);
  }
  const at = id => hub.indexOf(`id="${id}"`);
  assert.ok(at('topics') < at('keywords') && at('keywords') < at('how'), 'after the topic cards, before the usage notes');
});
