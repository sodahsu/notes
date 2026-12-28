// 螢幕報讀器的地標清單要分得出哪一個：表格區域與重複的提示框各有自己的名稱。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

for (const page of ['guide.html', 'claude-guide.html', 'codex-models.html']) {
  test(`${page}: every region and aside has its own name`, () => {
    const html = stripSlotBoundaries(readFileSync(page, 'utf8')).replace(/<noscript\b[\s\S]*?<\/noscript>/g, '');
    const text = id => html.match(new RegExp(`<(\\w+)\\b[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</\\1>`))?.[2].replace(/<[^>]*>/g, '').trim();
    const marks = [...html.matchAll(/<(?:aside\b|[a-z]+\b(?=[^>]*\srole="region"))[^>]*>/g)].map(([tag]) =>
      tag.match(/\saria-label="([^"]+)"/)?.[1] ?? text(tag.match(/\saria-labelledby="([^"]+)"/)?.[1]) ?? '');
    assert.ok(marks.length > 1, 'no landmarks found');
    assert.deepEqual(marks.filter((name, i) => !name || marks.indexOf(name) !== i), []);
  });
}
