// HUB-06 字體切分：哪些字進預載的首屏份。
import test from 'node:test';
import assert from 'node:assert/strict';
import { splitText, unicodeRange } from '../scripts/fonts.mjs';

const page = `<head><title>甲</title></head><body><style>乙</style><noscript>丙</noscript><h1>大標</h1><p>${'文'.repeat(400)}後段</p></body>`;

test('first-screen font takes the opening Han text and every other character; the rest keeps JS-only text', () => {
  const { first, rest } = splitText([page], ['點我才出現 → A']);
  for (const char of ['大', '標', '文', '→', 'A']) assert.ok(first.includes(char), char);
  // 開頭以後的字、head 與不顯示的區塊、只寫在 JavaScript 裡的字，都留在其餘那份。
  for (const char of ['後', '段', '甲', '乙', '丙', '點', '我']) assert.ok(rest.includes(char), char);
  assert.ok(first.every(char => !rest.includes(char)));
});

test('unicode-range covers exactly the first-screen characters the site uses', () => {
  const split = splitText([page], ['點我才出現 → A']);
  const spans = unicodeRange(split).split(',').map(span => span.slice(2).split('-').map(hex => parseInt(hex, 16)));
  const inRange = char => spans.some(([from, to = from]) => char.codePointAt(0) >= from && char.codePointAt(0) <= to);
  for (const char of split.first) assert.ok(inRange(char), char);
  for (const char of split.rest) assert.ok(!inRange(char), char);
});
