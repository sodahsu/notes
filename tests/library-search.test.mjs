import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';
import { CHAPTER_SYNONYMS, matchesChapter, searchTerms, SUGGESTED_TERMS } from '../src/pages/claude-guide/search.js';

const html = readFileSync('claude-guide.html', 'utf8');
const lessons = new Map(html.split(/(?=<details class="lab-accordion lesson)/).slice(1).map(chunk => {
  const body = chunk.split('<p class="chapter-back">')[0];
  const id = chunk.match(/\sid="(ch\d+)"/)[1];
  return [id, { body, text: body.replace(/<div class="role-context"[\s\S]*?<\/div>/g, '').replace(/<[^>]+>/g, '').toLocaleLowerCase() }];
}));
const find = query => [...lessons].filter(([id, { text }]) => matchesChapter(text, id, searchTerms(query))).map(([id]) => id);

test('HUB-28: everyday wording finds the quota and attachment chapters', () => {
  assert.equal(lessons.size, 16);
  for (const query of ['額度用完', '配額', '用量']) assert.ok(find(query).includes('ch3'), query);
  for (const query of ['上傳失敗', '附件上傳失敗', '讀不到檔案']) assert.ok(find(query).includes('ch5'), query);
  assert.deepEqual(find('zzz-no-such-word'), []);
  assert.deepEqual(find('MCP　zzz-no-such-word'), [], 'every term must match, full-width space included');
  for (const term of SUGGESTED_TERMS) assert.ok(find(term).length > 0, 'suggestion without results: ' + term);
  for (const id of Object.keys(CHAPTER_SYNONYMS)) assert.ok(lessons.has(id), id);
});

test('HUB-28: every chapter subsection has a stable unique id and synonyms stay off the page', () => {
  const ids = [];
  for (const [id, { body }] of lessons) {
    for (const [, attrs] of body.matchAll(/<h3([^>]*)>/g)) {
      const own = attrs.match(/\sid="([^"]+)"/)?.[1];
      assert.ok(own, id + ' h3 without id');
      ids.push(own);
    }
  }
  assert.equal(new Set(ids).size, ids.length);
  assert.match(lessons.get('ch5').body, /<h3 id="ch5-s4"[^>]*>附件失敗怎麼辦</);
  assert.doesNotMatch(html, /讀不到檔案|傳不上去/);
  assert.match(html, /<p[^>]*id="search-status"[^>]*role="status"[^>]*><\/p>/);
});
