// 系統分析入門（#154）：章節、七章必備欄位、待確認標示、追溯、狀態轉換與站內連結。
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';
import * as data from '../src/pages/system-analysis/case.js';
import { chapters, promptRule } from '../src/pages/system-analysis/data.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('system-analysis.html').replace(/<!--[\s\S]*?-->/g, '');
const main = html.match(/<main\b[^>]*\bsystem-main\b[\s\S]*<\/main>/)?.[0] ?? '';
const text = part => part.replace(/<[^>]+>/g, '');

// 章節順序、名稱與哪幾章是完整一課，以 SPEC 的 system-analysis-chapter-contract 為準。
const contract = read('SPEC.md').match(/<!-- system-analysis-chapter-contract:start -->([\s\S]*?)<!-- system-analysis-chapter-contract:end -->/)[1]
  .trim().split('\n').slice(2).map(row => row.split('|').slice(1, -1).map(cell => cell.trim()));
const ids = contract.map(([id]) => id);
const lessons = contract.filter(([, , kind]) => kind === '完整一課').map(([id]) => id);
const parts = ['學習目的', '白話解釋', '看圖', '練習', '常見錯誤', '驗收條件', '可以複製給 AI'];

// 章節列裡還有「看參考解答」的 details，所以切到下一個章節列為止
const starts = source => [...source.matchAll(/<details\b[^>]*class="(?:[^"]* )?chapter-row(?: [^"]*)?"[^>]*>/g)];
const chapter = (id, source = main) => {
  const rows = starts(source);
  const at = rows.findIndex(([tag]) => tag.includes(` id="${id}"`));
  assert.ok(at >= 0, `#${id} 章節列`);
  return source.slice(rows[at].index, rows[at + 1]?.index ?? source.indexOf('</section>', rows[at].index));
};

test('章節的 id 與順序固定，一進來全部收合', () => {
  assert.deepEqual(starts(main).map(([tag]) => tag.match(/ id="([^"]+)"/)?.[1]), ids);
  assert.doesNotMatch(main, /<details\b[^>]*\sopen\b/);
  for (const id of ids) {
    const summary = chapter(id).match(/<summary[\s\S]*?<\/summary>/)[0];
    assert.match(summary, /<h3\b[^>]*>[^<]+<\/h3><span\b[^>]*>[^<]{6,}<\/span>/, `#${id} 標題加一句說明`);
  }
});

test('第一個練習與安全提醒直接攤開，排在章節之前', () => {
  const first = main.slice(main.indexOf(' id="first"'), main.indexOf(' id="chapters"'));
  assert.ok(first.length > 100, '#first');
  const visible = text(first.replace(/<details\b[\s\S]*?<\/details>/g, ''));
  assert.match(visible, /虛構/);
  assert.match(visible, /不要把公司文件、客戶資料或真實個資/);
});

const assertLesson = (id, body) => {
  for (const part of parts) assert.match(body, new RegExp(`<h4\\b[^>]*>${part}[^<]*</h4>`), `#${id} 缺「${part}」`);
  assert.match(body, /<details\b[^>]*class="(?:[^"]* )?answer[ "][\s\S]*?看參考解答/, `#${id} 缺參考解答`);
  assert.match(body, /<svg\b[^>]*\srole="img"[^>]*\saria-label="示意圖：[^"]{10,}"|<svg\b[^>]*\saria-label="示意圖：[^"]{10,}"[^>]*\srole="img"/, `#${id} 缺圖或替代說明`);
  assert.match(body, /<textarea\b/, `#${id} 缺提示詞`);
};

test('explore 到 spec 七章都有同一組欄位', () => {
  assert.deepEqual(chapters.filter(item => item.goal).map(item => item.id), lessons);
  for (const id of lessons) assertLesson(id, chapter(id));
  for (const item of chapters.filter(entry => entry.goal))
    for (const key of ['goal', 'plain', 'figure', 'exercise', 'answer', 'mistakes', 'checks', 'prompt'])
      assert.ok(item[key]?.length, `${item.id}.${key}`);
  // 拿掉任何一欄都要失敗
  const body = chapter('rules');
  for (const part of parts) assert.throws(() => assertLesson('rules', body.replace(new RegExp(`<h4\\b[^>]*>${part}[^<]*</h4>`), '')), new RegExp(part));
  assert.throws(() => assertLesson('rules', body.replace(/<svg\b[\s\S]*?<\/svg>/, '')), /缺圖/);
});

test('提示詞要求推論標「待確認」、不自行補規則', () => {
  const prompts = [...main.matchAll(/<textarea\b[^>]*>([\s\S]*?)<\/textarea>/g)].map(([, value]) => value);
  assert.equal(prompts.length, lessons.length);
  for (const value of prompts) assert.ok(value.includes(promptRule), value.slice(0, 30));
  assert.match(promptRule, /不要自行補規則/);
  assert.match(promptRule, /推論.*「待確認」/);
});

// Q1–Q3 沒有人拍板：提到編號或原句的那一列、那一段、那行圖中文字，都要同時標「待確認」
const blocks = /<(li|tr|p|text|h\d)\b[^>]*>[\s\S]*?<\/\1>/g;
const mentions = value => /\bQ\d/.test(value) || data.questions.some(q => value.includes(q.text));
const assertPending = source => {
  // 列、清單項目裡可能再包一層 p，先看外層
  const rest = source.replace(/<textarea\b[\s\S]*?<\/textarea>/g, '').replace(blocks, block => {
    if (mentions(text(block))) assert.ok(text(block).includes('待確認'), `沒標待確認：${text(block)}`);
    return '';
  });
  assert.ok(!mentions(text(rest)), `段落外提到待確認事項：${text(rest).match(/.{0,20}\bQ\d.{0,20}/)?.[0]}`);
  for (const [, label] of source.matchAll(/\saria-label="([^"]*)"/g)) if (mentions(label)) assert.ok(label.includes('待確認'), label);
};

test('待確認事項到哪裡都標「待確認」，也不寫成規則或需求', () => {
  assertPending(main);
  for (const q of data.questions) assert.ok(text(main).includes(q.text), q.id);
  for (const item of [...data.rules, ...data.requirements]) assert.ok(!mentions(item.text), item.id);
  assert.ok(data.rules.every(item => item.confirmed), '未確認的事放 questions，不放 rules');
  // 拿掉標示要失敗：清單項目、表格列、圖中文字
  for (const tag of ['li', 'tr', 'text']) {
    const found = [...main.matchAll(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, 'g'))].find(([block]) => /\bQ\d/.test(text(block)));
    assert.ok(found, tag);
    assert.throws(() => assertPending(main.replace(found[0], found[0].replaceAll('待確認', ''))), /待確認/, tag);
  }
});

const assertTrace = ({ rules, requirements }) => {
  const confirmed = rules.filter(rule => rule.confirmed);
  for (const rule of confirmed) {
    const linked = requirements.filter(req => req.rules.includes(rule.id));
    assert.ok(linked.length, `${rule.id} 沒有需求`);
    assert.ok(linked.some(req => req.tests.length), `${rule.id} 沒有測試`);
  }
  for (const req of requirements) {
    assert.ok(req.rules.length && req.tests.length, `${req.id} 缺規則或測試`);
    for (const id of req.rules) assert.ok(confirmed.some(rule => rule.id === id), `${req.id} 指到沒確認的規則 ${id}`);
  }
  const tests = requirements.flatMap(req => req.tests);
  assert.equal(new Set(tests.map(item => item.id)).size, tests.length, '測試編號重複');
  for (const kind of ['正常', '例外', '未授權']) assert.ok(tests.some(item => item.kind === kind), `缺${kind}測試`);
  for (const item of tests) for (const key of ['given', 'when', 'then']) assert.ok(item[key], `${item.id}.${key}`);
};

test('追溯沒有斷鏈：規則、需求、測試', () => {
  assertTrace(data);
  const without = id => data.requirements.filter(req => req.id !== id);
  assert.throws(() => assertTrace({ ...data, requirements: without('REQ-2') }), /R3 沒有需求/);
  assert.throws(() => assertTrace({ ...data, requirements: data.requirements.map(req => ({ ...req, tests: req.tests.filter(item => item.kind !== '未授權') })) }), /沒有測試|缺規則或測試|缺未授權/);
  assert.throws(() => assertTrace({ ...data, requirements: [...data.requirements, { id: 'REQ-9', rules: ['Q1'], tests: [] }] }), /REQ-9/);
  // 頁面上的追溯表列出每一條規則、需求、測試
  const table = chapter('spec').match(/<table\b(?:(?!<\/table>)[\s\S])*?追溯表[\s\S]*?<\/table>/)?.[0] ?? '';
  for (const req of data.requirements) {
    assert.ok(table.includes(req.id), req.id);
    for (const item of req.tests) assert.ok(text(table).includes(`${item.id} ${item.kind}`), item.id);
  }
  for (const item of [...data.rules, ...data.questions]) assert.ok(text(table).includes(`${item.id} ${item.text}`), item.id);
});

test('頁面提到的規則、需求、測試編號都在 case.js', () => {
  const known = new Set([...data.rules, ...data.questions, ...data.requirements, ...data.requirements.flatMap(req => req.tests)].map(item => item.id));
  for (const [id] of text(main).matchAll(/\bREQ-\d+|(?<![A-Za-z-])[RQT]\d+/g)) assert.ok(known.has(id), id);
  // 權限章的解答只把 REQ-2 的未授權測試算進去；別條需求加了未授權測試，解答要跟著改
  for (const req of data.requirements) if (req.id !== 'REQ-2') assert.ok(req.tests.every(item => item.kind !== '未授權'), req.id);
});

const assertStates = ({ states, finalStates, transitions, illegal, roles, rules }) => {
  for (const t of transitions) {
    assert.ok(states.includes(t.from) && states.includes(t.to), `未定義的狀態：${t.from} → ${t.to}`);
    assert.ok(roles.some(role => role.id === t.by), `未定義的角色：${t.by}`);
    for (const [id] of t.guard.matchAll(/R\d+/g)) assert.ok(rules.some(rule => rule.id === id), `未定義的規則：${id}`);
    assert.ok(!finalStates.includes(t.from), `結束狀態有出口：${t.from}`);
  }
  for (const item of illegal) {
    assert.ok(states.includes(item.from) && states.includes(item.to), `未定義的狀態：${item.from} → ${item.to}`);
    assert.ok(!transitions.some(t => t.from === item.from && t.to === item.to), `非法轉換出現在轉換表：${item.from} → ${item.to}`);
  }
  // 每個狀態都從第一個狀態走得到
  const reached = new Set([states[0]]);
  for (let size = 0; size !== reached.size;) {
    size = reached.size;
    for (const t of transitions) if (reached.has(t.from)) reached.add(t.to);
  }
  assert.deepEqual(states.filter(name => !reached.has(name)), [], '走不到的狀態');
};

test('狀態轉換只用已定義狀態，結束狀態沒有出口，非法轉換不在轉換表', () => {
  assertStates(data);
  const add = t => ({ ...data, transitions: [...data.transitions, { by: 'manager', guard: '', ...t }] });
  assert.throws(() => assertStates(add({ from: '通過', to: '待審核' })), /結束狀態有出口/);
  assert.throws(() => assertStates(add({ from: '草稿', to: '通過' })), /非法轉換/);
  assert.throws(() => assertStates(add({ from: '草稿', to: '暫停' })), /未定義的狀態/);
  assert.throws(() => assertStates({ ...data, transitions: data.transitions.filter(t => t.to !== '待補件') }), /走不到/);
  const svg = chapter('states').match(/<svg\b[\s\S]*?<\/svg>/)[0];
  for (const name of data.states) assert.ok(svg.includes(`>${name}</text>`), `狀態圖缺 ${name}`);
  for (const t of data.transitions) assert.ok(svg.includes(`>${t.event}</text>`), `狀態圖缺事件 ${t.event}`);
});

const assertDecisions = ({ conditions, cases }) => {
  for (let bits = 0; bits < 2 ** conditions.length; bits++) {
    const input = conditions.map((_, i) => (bits >> i & 1 ? '是' : '否'));
    const hits = cases.filter(item => item.when.every((value, i) => value === '不用看' || value === input[i]));
    assert.equal(hits.length, 1, `決策表 ${input.join('、')} 符合 ${hits.length} 列`);
  }
};

test('決策表不重疊、不遺漏', () => {
  assertDecisions(data.submitTable);
  const { cases } = data.submitTable;
  assert.throws(() => assertDecisions({ ...data.submitTable, cases: cases.slice(1) }), /符合 0 列/);
  assert.throws(() => assertDecisions({ ...data.submitTable, cases: [...cases, cases[0]] }), /符合 2 列/);
});

test('角色與權限一一對應', () => {
  assert.deepEqual(data.access.map(item => item.role), data.roles.map(role => role.id));
  for (const item of data.access) assert.ok(item.can && item.scope && item.deny, item.role);
});

test('推理程度與規格章連到既有教材，OpenSpec 不寫成 Orca 內建', () => {
  assert.match(chapter('effort'), /href="codex-models\.html#effort"/);
  assert.match(chapter('spec'), /href="workflow\.html#spec"/);
  assert.match(text(chapter('spec')), /不是 Orca 內建/);
  assert.doesNotMatch(text(main), /推理等級|推理強度|思考程度/);
  assert.match(text(chapter('path')), /非強制/);
  assert.match(text(chapter('path')), /不是業界認證/);
  assert.match(text(chapter('path')), /不保證能獨立負責大型專案/);
});

test('站內連結的頁面與錨點都存在', () => {
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^[a-z]+:/i.test(href)) continue;
    const [path, id] = href.split('#');
    const file = path.replace(/^\.\//, '') || (href.startsWith('#') ? 'system-analysis.html' : 'index.html');
    assert.ok(existsSync(new URL(`../dist/${file}`, import.meta.url)), href);
    if (id) assert.ok(read(file).includes(` id="${id}"`), href);
  }
});

test('自由閱讀：沒有勾選、進度或瀏覽器儲存；不用 v-html；沒有 JavaScript 時藏起複製鈕', () => {
  assert.doesNotMatch(main, /<input\b|<progress\b|<meter\b|role="progressbar"/);
  const folder = new URL('../src/pages/system-analysis/', import.meta.url);
  for (const name of readdirSync(folder)) {
    const source = readFileSync(new URL(name, folder), 'utf8');
    assert.doesNotMatch(source, /v-html|localStorage|sessionStorage|indexedDB|document\.cookie/, name);
  }
  assert.match(html, /<noscript><style>\.lab-prompt button\{display:none!important\}<\/style><\/noscript>/);
});

test('沒有 email 與作者中繼資料', () => {
  assert.doesNotMatch(html, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  assert.doesNotMatch(html, /name="author"|rel="author"|article:author|"author"\s*:/i);
});

test('章節名稱與 SPEC 契約一致', () => {
  assert.equal(lessons.length, 7);
  assert.deepEqual(ids.map(id => text(chapter(id).match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)[1])), contract.map(([, title]) => title));
});

// HUB-21：標題不得同名，只有各章共用的欄位小標例外
const duplicates = source => {
  const names = [...source.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map(([, , body]) => text(body).trim());
  return [...new Set(names.filter((name, i) => names.indexOf(name) !== i && !parts.some(part => name.startsWith(part))))];
};
test('HUB-21：除了各章共用的欄位小標，同一頁的標題不同名', () => {
  assert.deepEqual(duplicates(html), []);
  assert.deepEqual(duplicates(`${html}<h3>認識案例</h3>`), ['認識案例']);
});

test('HUB-40：圖靠左和文字對齊；Given／When／Then 寫法一致', () => {
  const figures = [...main.matchAll(/<svg\b[^>]*aria-label="示意圖：[^>]*>/g)];
  assert.ok(figures.length >= lessons.length);
  for (const [tag] of figures) assert.doesNotMatch(tag, /\bmx-auto\b/);
  assert.doesNotMatch(html, /Given／When\/Then|Given\/When/);
});

test('補件後重新送出受不受報名期間限制，還沒有人決定', () => {
  const resend = data.transitions.find(item => item.event === '重新送出');
  assert.match(resend.guard, /要不要在報名期間內也待確認/);
  assert.doesNotMatch(resend.guard, /R1/);
  assert.ok(text(chapter('states')).includes(resend.guard));
});

test('學習中心、關鍵字與 workflow 規格段落都連得到本頁', () => {
  const hub = read('learning.html');
  assert.match(hub, /<a href="system-analysis\.html" class="topic-link/);
  assert.match(hub, /href="system-analysis\.html#explore"/);
  const workflow = read('workflow.html');
  assert.match(workflow.slice(workflow.indexOf(' id="spec"'), workflow.indexOf(' id="dispatch"')), /href="system-analysis\.html"/);
});

const levels = ['L1 介面設計', 'L2 功能分析', 'L3 系統分析', 'L4 跨系統分析', 'L5 方案規劃'];
const rows = part => [...part.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(([, row]) => [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(([, cell]) => text(cell).trim()));

test('L1–L5 名稱照 SPEC，自訂框架、非業界認證，L4 談外部系統與失敗', () => {
  assert.ok(read('SPEC.md').includes(levels.join('、')));
  const table = rows(chapter('path')).filter(([level]) => /^L\d$/.test(level));
  assert.deepEqual(table.map(([level, name]) => `${level} ${name}`), levels);
  assert.match(table[3][2], /外部系統[\s\S]*API 介接[\s\S]*失敗情境/);
  assert.match(text(chapter('path')), /不是業界認證/);
  assert.match(rows(chapter('path')).find(([week]) => week === '第 7 週')[2], /確認過的 Mock/);
});

// 提到 Q 編號的那一列或那一項要寫「待確認」，也不能同時寫成已經確認或同意
const assertUndecided = part => {
  const mentioned = [...part.matchAll(/<(li|tr|p)\b[^>]*>[\s\S]*?<\/\1>/g)].map(([block]) => text(block)).filter(block => /Q\d/.test(block));
  assert.ok(mentioned.length >= 2);
  for (const block of mentioned) {
    assert.match(block, /待確認/);
    assert.doesNotMatch(block, /已確認|已同意/);
  }
};

test('HUB-40：#spec 寫需求之前先用 Mock 確認，待確認的事沒寫成已確認', () => {
  const body = chapter('spec');
  const from = body.search(/<h4\b[^>]*>先看 Mock/), to = body.search(/<h4\b[^>]*>Use Case/);
  assert.ok(from > 0 && to > from, 'Mock 段排在 Use Case 與需求之前');
  const part = body.slice(from, to), visible = text(part);
  for (const phrase of ['還沒接真資料的示意畫面', '要求補件', '看得到缺什麼', '沒權限時的樣子', '錯誤與空白狀態', '誰：', '何時：', '哪一版：', '畫面看起來對，不等於規則已經確認'])
    assert.ok(visible.includes(phrase), phrase);
  for (const q of data.questions) assert.ok(visible.includes(q.id), q.id);
  assertUndecided(part);
  assert.throws(() => assertUndecided(part.replaceAll('待確認', '已確認')));
});

test('HUB-40：分清系統分析、系統體驗設計與 AI 工作流程', () => {
  const body = text(chapter('case'));
  assert.match(body, /系統分析是[^；。]*規則與流程；系統體驗設計決定[^；。]*；AI 工作流程是[^。]*規格交給 AI 做/);
  assert.match(chapter('case'), /href="workflow\.html"/);
});

test('HUB-40：需求範圍分三類，利害關係人不混進系統角色', () => {
  assert.deepEqual(rows(chapter('explore')).map(([kind]) => kind).filter(kind => ['第一版做', '不做', '以後再談'].includes(kind)), ['第一版做', '不做', '以後再談']);
  assert.match(text(chapter('explore')), /虛構案例的範圍/);
  assert.match(text(chapter('explore')), /分得出第一版做、不做、以後再談/);
  const body = text(chapter('process'));
  assert.match(body, /利害關係人[\s\S]*受影響或要點頭的人[\s\S]*不是系統角色/);
  for (const name of ['寄通知信的單位', '被打電話問進度的櫃台']) {
    assert.ok(body.includes(name), name);
    assert.ok(!data.roles.some(role => role.name.includes(name)), name);
  }
  assert.match(text(chapter('states')), /生命週期/);
  assert.match(text(chapter('rules')), /包括限制/);
});

test('HUB-40：推理程度不把快速模式當選項，人工確認不能省，選項名稱有核對日期', () => {
  const body = text(chapter('effort'));
  assert.match(body, /規則和測試結果都還是要人確認，調高推理程度也不能省/);
  assert.match(body, /快速模式（Fast）調的是速度，不是推理程度/);
  assert.match(body, /選項名稱 2027-01-01 對照官方文件/);
  for (const row of rows(chapter('effort'))) assert.doesNotMatch(row.at(-1) ?? '', /快速|Fast/);
});
