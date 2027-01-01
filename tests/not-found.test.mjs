// HUB-39：GitHub Pages 對任何找不到的網址回 404.html，這裡檢查建置出來的那一份。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { topicLinks } from '../src/navigation.js';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

const html = stripSlotBoundaries(readFileSync('404.html', 'utf8'));
const main = html.match(/<main\b[\s\S]*<\/main>/)[0];

test('HUB-39: resources and links resolve from the site root at any depth', () => {
  const base = html.indexOf('<base href="/notes/">');
  assert.ok(base > 0, 'base tag');
  assert.ok(base < html.search(/(?:href|src)="\.\/|url\("\.\//), 'base must precede every relative URL');
  assert.match(html, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(html, /rel="canonical"|og:url|application\/ld\+json/);
  // <base> 之下「#x」會跳到首頁。
  assert.doesNotMatch(html, /href="#/);
  // 只有這一頁可以加 <base>。
  for (const page of ['learning.html', 'guide.html', 'index.html']) assert.doesNotMatch(readFileSync(page, 'utf8'), /<base\b/, page);
});

test('HUB-39: exits come from the site navigation and are readable without JavaScript', () => {
  assert.match(main, /<h1[^>]*>找不到<wbr>這一頁<\/h1>/);
  assert.match(main, /網址可能打錯，或頁面已經搬走。/);
  // 系統分析入門不另放卡：從學習中心進入，四張卡才能維持在第一屏（HUB-39）。
  for (const [id, , href] of topicLinks) assert.equal(main.includes(`href="${href}"`), id !== 'system-analysis', href);
  assert.equal((main.match(/class="nf-post /g) ?? []).length, 4);
  assert.match(main, /回學習中心/);
  // 預先產生的是待命狀態：結果要等讀者按下去，沒有 JavaScript 時整組控制項收起。
  assert.doesNotMatch(main, /我這邊沒有|這一頁不存在/);
  assert.match(main, /<p class="nf-verdict [^"]*" role="status" aria-live="polite"/);
  assert.match(html, /<noscript><style>\.nf-dispatch,\.nf-verdict,\.nf-report\{display:none!important\}<\/style><\/noscript>/);
});

test('HUB-39: the page adds no image, script or tracking of its own', () => {
  assert.doesNotMatch(main, /<img\b/);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc="(?:https?:)?\/\//);
  assert.doesNotMatch(html, /gtag|G-0W97NGQBF3/);
});
