import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const spec = read('SPEC.md');
const title = '模型、推理、協作：三件不同的事';
const headings = ['模型', '推理', '協作'];
const sourceSections = {
  'codex-models.html': [['models'], ['effort'], ['ultra']],
};

function sectionFor(html, id) {
  const anchor = html.indexOf(`id="${id}"`);
  assert.notEqual(anchor, -1, `Missing #${id}`);
  const start = html.lastIndexOf('<', anchor);
  const containers = [];
  for (const tag of html.matchAll(/<(\/?)(section|details)\b[^>]*>/g)) {
    if (tag[1]) {
      const opening = containers.pop();
      if (opening?.index <= start && tag.index > start) {
        return html.slice(opening.index, tag.index + tag[0].length);
      }
    } else {
      containers.push(tag);
    }
  }
  assert.fail(`Missing section for #${id}`);
}

const contract = spec.match(/<!-- hub-frame-contract:start -->([\s\S]*?)<!-- hub-frame-contract:end -->/);
assert.ok(contract, 'Missing hub-frame-contract');
const pages = [...contract[1].matchAll(/^\| ([\w-]+\.html) \| ([\w-]+) \|$/gm)];
for (const page of Object.keys(sourceSections)) {
  assert.ok(pages.some(([, path]) => path === page), `Missing ${page} from hub-frame-contract`);
}
assert.equal(new Set(pages.map(([, path]) => path)).size, pages.length, 'Duplicate contract page');

const plainText = html => html.replace(/<[^>]*>/g, '').trim();
const normalized = text => plainText(text).replace(/[\p{P}\s]/gu, '');
function isSubsequence(text, source) {
  let next = 0;
  for (const character of source) {
    if (character === text[next]) next++;
  }
  return next === text.length;
}

for (const [, path, id] of pages) {
  test(`${path} has one static framework table in #${id}`, () => {
    const html = read(path);
    const frames = [...html.matchAll(/<div\b[^>]*\bclass="(?:[^"]*\s)?frame-table(?:\s[^"]*)?"[^>]*>([\s\S]*?)<\/div>/g)];
    assert.equal(frames.length, 1, 'Expected exactly one .frame-table');
    const [frame, content] = frames[0];
    assert.ok(sectionFor(html, id).includes(frame), `.frame-table must be inside #${id}`);
    assert.equal(plainText(content.match(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/)?.[1] ?? ''), title);

    const tables = [...content.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)];
    assert.equal(tables.length, 1);
    const [, table] = tables[0];
    const headers = [...table.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)];
    assert.deepEqual(headers.map(([, value]) => plainText(value)), headings);
    const bodies = [...table.matchAll(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/g)];
    assert.equal(bodies.length, 1, 'Expected one tbody');
    const rows = [...bodies[0][1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)];
    assert.equal(rows.length, 1, 'Expected one body row');
    const cells = [...rows[0][1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)];
    assert.equal(cells.length, headings.length);

    assert.doesNotMatch(frame, /localStorage|sessionStorage|document\.cookie|<script\b/i);
    // Styles live in same-origin bundles rather than inline <style>.
    const stylesheet = [...html.matchAll(/href="\.\/([^"]+\.css)"/g)].map(([, file]) => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')).join('\n');
    const styles = [...stylesheet.matchAll(/\.frame-table\b[^{}]*\{([^{}]*)\}/g)].map(([, css]) => css).join('\n');
    assert.match(styles, /overflow-x:\s*auto\b/);
    const colors = styles.match(/#[0-9a-f]+\b|(?:rgba?|hsla?|hwb|oklch|color)\([^)]*\)/gi) ?? [];
    assert.ok(colors.length, 'Expected explicit palette colors');
    const palette = ['#E4E4E2', '#F4F4F2', '#111111', '#111', '#4A4A48', '#C4C4C1', '#FF4A1C', '#A82C0C', '#FFF', '#FFFFFF'];
    for (const color of colors) assert.ok(palette.includes(color.toUpperCase()), `Unexpected color ${color}`);

    for (const [index, [, cell]] of cells.entries()) {
      const sentences = plainText(cell).split('。').filter(Boolean);
      assert.ok(sentences.length >= 1 && sentences.length <= 2, `${headings[index]} must have 1–2 sentences`);
      const sources = sourceSections[path]?.[index];
      if (path === 'codex-models.html') {
        // Codex 的三欄表是這三句說明唯一的出處，段落不再重複（HUB-14）
        assert.equal(normalized(html).split(normalized(cell)).length - 1, 1, `${headings[index]} must be stated only here`);
      } else if (sources) {
        const original = sources.map(source => sectionFor(html, source).replace(frame, '')).join('');
        assert.ok(isSubsequence(normalized(cell), normalized(original)), `${headings[index]} must come from ${sources.join(', ')}`);
      }
    }
  });
}

test('Claude states the three framework points in its own chapters instead of a table (HUB-14)', () => {
  const claude = read('claude-guide.html');
  assert.doesNotMatch(claude, /class="[^"]*\bframe-table\b/);
  const said = (id, sentence) => assert.ok(plainText(sectionFor(claude, id)).includes(sentence), `#${id}: ${sentence}`);
  said('ch2', '依工作難度及結果品質選擇，不是模型越貴越好。');
  said('ch2', '模型決定能力上限；推理程度決定投入多少思考。');
  said('ch2', '選較強模型、調高推理程度也不會增加權限。');
  said('ch2', '回答、金額、日期、法律和合約解讀都可能錯');
  // 第 8 章只連到對照區，提問和交辦的分別由對照區的圖說
  for (const words of ['提問：你一句，它一句', '交辦：你給目標，它交回一疊']) said('compare', words);
  said('ch11', '可要求 Claude 在功能支援時使用子代理人；由主代理人彙整結果。');
});

test('Codex keeps Luna × UltraCode as its own sections with the HUB-03 distinctions (HUB-23)', () => {
  const codex = read('codex-models.html');
  assert.match(sectionFor(codex, 'ultra'), /Ultra 不等於 Ultrafast/);
  // Orca 派工與 Luna 同在「把工作分給多個 AI」這一列
  const luna = sectionFor(codex, 'dispatch');
  assert.match(luna, /UltraCode 是一種做法：[^。]+。[\s\S]*UltraCode 不是新模型，也不是官方的 Ultra 功能/);
  assert.match(luna, /Luna 不支援 Ultra，能力也不等於 Astra/);
  assert.match(sectionFor(codex, 'dispatch'), /<summary[^>]*>[\s\S]*第一次用可以先跳過[\s\S]*<\/summary>/);
  assert.match(luna, /可能比較快，但不保證更準確/);
  // Luna 的推理程度自成一個收合區，排在適合的任務之後、派工配置之前
  assert.match(luna, /id="luna-tasks"[\s\S]*<details[^>]*id="luna-effort"[\s\S]*Luna 的推理程度怎麼選[\s\S]*Luna 支援到 Max，不支援 Ultra[\s\S]*<\/details>[\s\S]*id="luna-fleet"/);
  assert.doesNotMatch(sectionFor(codex, 'effort'), /id="luna-effort"|Luna 適用情境/);
  for (const id of ['luna-tasks', 'luna-effort', 'luna-fleet', 'luna-rules']) sectionFor(codex, id);
  assert.match(sectionFor(codex, 'luna-fleet'), /拆解：Sol High[\s\S]*執行：Luna × UltraCode[\s\S]*審查：Sol High/);
  // 選型建議只留一處：選模型的對照表
  assert.equal(codex.split('切版（把設計稿做成網頁）、畫面、介面操作、局部修正</td>').length - 1, 1);
  assert.doesNotMatch(codex, /以下比較表可用來核對選擇/);
  assert.match(spec, /模型、推理、Ultra、速度及編排分開/);
  assert.match(spec, /Luna × UltraCode 不是新的模型或保證原生 Ultra，適用範圍以官方事實為準/);
});
