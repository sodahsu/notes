import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const spec = read('SPEC.md');
const title = '模型、推理、協作：三件不同的事';
const headings = ['模型', '推理', '協作'];
const sourceSections = {
  'claude-guide.html': [['ch2'], ['ch2'], ['ch8', 'ch11']],
  'codex-models.html': [['models'], ['effort'], ['ultra']],
  'luna-ultracode-guide.html': [['definition-title'], ['effort-title'], ['definition-title']],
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
    // Migrated pages keep their styles in same-origin bundles rather than inline <style>.
    const stylesheet = /\bdata-page=/.test(html)
      ? [...html.matchAll(/href="\.\/([^"]+\.css)"/g)].map(([, file]) => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')).join('\n')
      : html;
    const styles = [...stylesheet.matchAll(/\.frame-table\b[^{}]*\{([^{}]*)\}/g)].map(([, css]) => css).join('\n');
    assert.match(styles, /overflow-x:\s*auto\b/);
    const colors = styles.match(/#[0-9a-f]+\b|(?:rgba?|hsla?|hwb|oklch|color)\([^)]*\)/gi) ?? [];
    assert.ok(colors.length, 'Expected explicit palette colors');
    // Unmigrated pages retain the legacy inline palette until their prerender is merged.
    const palette = ['#B63B15', '#2A0E0A', '#5B3D34', '#F3B99C', '#F7EFE4', '#E9C9B4', '#E4E4E2', '#F4F4F2', '#111111', '#111', '#4A4A48', '#C4C4C1', '#FF4A1C', '#A82C0C', '#FFF', '#FFFFFF'];
    for (const color of colors) assert.ok(palette.includes(color.toUpperCase()), `Unexpected color ${color}`);

    for (const [index, [, cell]] of cells.entries()) {
      const sentences = plainText(cell).split('。').filter(Boolean);
      assert.ok(sentences.length >= 1 && sentences.length <= 2, `${headings[index]} must have 1–2 sentences`);
      const sources = sourceSections[path]?.[index];
      if (sources) {
        const original = sources.map(source => sectionFor(html, source).replace(frame, '')).join('');
        assert.ok(isSubsequence(normalized(cell), normalized(original)), `${headings[index]} must come from ${sources.join(', ')}`);
      }
    }
  });
}

test('Codex and Luna retain the distinctions in HUB-03', () => {
  const codex = read('codex-models.html');
  const luna = read('luna-ultracode-guide.html');
  assert.match(sectionFor(codex, 'ultra'), /Ultra 不等於 Ultrafast/);
  assert.match(sectionFor(luna, 'models-title'), /模型怎麼選/);
  const definition = sectionFor(luna, 'definition-title').replace(/<div class="frame-table"[\s\S]*?<\/div>/, '');
  assert.match(definition, /UltraCode 是工作方式的稱呼，不是 Luna 的新模型版本/);
  assert.match(definition, /不表示 Luna 原生支援 Ultra/);
  assert.match(definition, /有機會在相同時間內完成更多獨立工作，但不保證每個模型的判斷更準確/);
  assert.match(luna.split(/<section\b[^>]*aria-labelledby="definition-title"/)[0], /實務派工定位｜暫定評級/);
  assert.match(spec, /模型、推理、Ultra、速度及編排分開/);
  assert.match(spec, /Luna × UltraCode 不是新的模型或保證原生 Ultra，評級為暫定內部建議。/);
});
