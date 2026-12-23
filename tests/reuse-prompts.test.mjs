import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';
import { ASSETS, CASES } from '../src/pages/claude-guide/data.js';
import { caseSwapLine } from '../src/pages/claude-guide/case-swap.js';
import { missions } from '../src/pages/index/data.js';
import tutorials from '../src/pages/guide/tutorials.json' with { type: 'json' };

const guide = readFileSync('guide.html', 'utf8');
const home = readFileSync('index.html', 'utf8');
const claude = readFileSync('claude-guide.html', 'utf8');
const decode = html => html.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&');

// 加欄位前的 12 段 Prompt 本文指紋（sha256 前 16 碼）。刻意改寫本文時才更新。
const originalBodies = {
  'role-pm': 'dfb238fbb76b0892', 'role-po': '25a9064bdb73eb90', 'role-sa': '1f834d7699aee8b8', 'role-ux': '8a6859e5c9d375d2',
  'role-frontdesign': '5f52998ec5901c5f', 'role-frontend': 'b7e2d09a4b3e5abf', 'role-backend': 'd55ab6ebe192cb93', 'role-qa': 'a9950f9662780a2f',
  'role-security': '7775131595caa62c', 'role-devops': '501d15268824fa13', 'role-support': '00bdf681c82df4d3', 'role-lead': '1403fd3e3b156323',
};

test('ROLE-05: 12 role prompts start with 1-3 fill-in fields and keep the original body', () => {
  assert.match(guide, /先把【】換成自己的內容；機敏資料先去識別化。/);
  for (const [id, hash] of Object.entries(originalBodies)) {
    const block = guide.split(`id="${id}"`)[1]?.split('</details>')[0];
    assert.ok(block, id);
    const pre = block.match(/<div class="role-prompt"><pre class="code">([\s\S]*?)<\/pre>/);
    assert.ok(pre, id + ' prompt');
    const text = decode(pre[1]).replaceAll('\r\n', '\n');
    const gap = text.indexOf('\n\n');
    const fields = text.slice(0, gap).split('\n');
    assert.ok(fields.length >= 1 && fields.length <= 3, id + ' field count ' + fields.length);
    for (const field of fields) assert.match(field, /^[^：【】]+：【[^【】]+】$/, id + ' field format');
    assert.equal(createHash('sha256').update(text.slice(gap + 2)).digest('hex').slice(0, 16), hash, id + ' original body changed');
    assert.doesNotMatch(block, /<button/, id + ': no copy button without JavaScript');
  }
});

test('LANDING-04 LANDING-10: landing prompt is editable and every scenario says what to replace', () => {
  const textarea = home.match(/<textarea id="missionPrompt"[^>]*>/)?.[0];
  assert.ok(textarea);
  assert.doesNotMatch(textarea, /\breadonly\b/);
  assert.match(textarea, /autocomplete="off"/);
  assert.ok(home.includes(missions[0].swap), 'selected scenario hint is visible');
  for (const mission of missions) {
    assert.match(mission.swap, /虛構/, mission.id);
    assert.match(mission.swap, /換/, mission.id);
    const noscript = home.split('class="nojs-missions"')[1];
    assert.ok(noscript.includes(mission.swap), mission.id + ' no-JS hint');
  }
});

test('TUTORIAL-12: every tutorial case says what is fictional and what to replace', () => {
  for (const item of tutorials) {
    assert.match(item.swap, /虛構示範/, item.id);
    assert.match(item.swap, /換成/, item.id);
    assert.ok(guide.includes(`<p>${item.swap}</p>`), item.id + ' no-JS hint');
  }
  assert.match(guide, new RegExp(`id="tutorialSwap"[^>]*>(?:<!--\\[-->)?<p>${tutorials[0].swap.slice(0, 12)}`));
});

test('HUB-27: all 18 guided cases list the files and fields to replace, from one data source', () => {
  const cases = Object.values(CASES);
  assert.equal(cases.length, 18);
  for (const c of cases) {
    const line = caseSwapLine(c);
    assert.match(line, /^改用自己的資料時要換：檔名 .+；欄位 .+。只用公司核准的資料。$/, c.key);
    for (const id of c.files) assert.ok(line.includes(ASSETS[id].name), c.key + ' ' + ASSETS[id].name);
    // CSV 素材的欄位名稱與日期要和素材內容一致
    for (const id of c.files.filter(id => ASSETS[id].name.endsWith('.csv'))) {
      const [header, ...rows] = Buffer.from(ASSETS[id].b64, 'base64').toString('utf8').replace('\uFEFF', '').trim().split(/\r?\n/);
      if (header.split(',')[0] === 'date') assert.ok(c.swapDates?.includes(rows[0].split(',')[0]), c.key + ' date');
      assert.ok(header.split(',').some(column => c.swapFields.includes(column)), c.key + ' columns ' + header);
    }
    assert.ok(claude.includes(`<p class="case-swap">${line}</p>`), c.key + ' no-JS line');
  }
  assert.equal((claude.match(/class="case-swap"/g) || []).length, cases.length + 1, '18 no-JS lines plus the guided flow');
});
