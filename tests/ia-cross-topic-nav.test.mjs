import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';
import { stripSlotBoundaries } from './ssr-link-markup.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const spec = read('SPEC.md');

function contract(name) {
  const table = spec.split(`<!-- ${name}:start -->`)[1]?.split(`<!-- ${name}:end -->`)[0];
  assert.ok(table, `Missing ${name}`);
  const rows = table.trim().split('\n').slice(2);
  assert.ok(rows.length > 0, `Empty ${name}`);
  return rows.map(row => row.split('|').slice(1, -1).map(cell => cell.trim().replaceAll('`', '')));
}

const topics = contract('hub-site-nav-contract').map(([id, label, href, pages]) => ({
  id, label, href, pages: pages.split('、'),
}));
const next = contract('hub-next-topic-contract');
const owners = new Map(topics.flatMap(topic => topic.pages.map(page => [page, topic.id])));
const mirror = 'orca-openspec-designer-guide-with-ui.html';
const colors = new Set(['#e4e4e2', '#f4f4f2', '#111111', '#111', '#2e2e2d', '#0000', '#4a4a48', '#c4c4c1', '#ff4a1c', '#a82c0c', '#fff', '#ffffff']);
const storage = /\b(?:localStorage|sessionStorage|indexedDB)\b|document\.cookie/i;

for (const [page, owner] of owners) {
  test(`${page}: site navigation and next topics match SPEC.md`, () => {
    const html = read(page);
    const navs = [...html.matchAll(/<nav class="([^"]*\b(?:site-nav|lab-nav)\b[^"]*)" aria-label="全站導覽">([\s\S]*?)<\/nav>/g)];
    assert.equal(navs.length, 1);
    const [nav, classes, links] = navs[0];
    assert.ok(!classes.split(/\s+/).includes('topnav'));
    assert.ok(classes.split(/\s+/).includes('lab-nav'), 'every page uses the same lab-nav with the learn. wordmark (HUB-23)');
    const topicLinks = classes.split(/\s+/).includes('lab-nav') ? links.match(/<div>([\s\S]*?)<\/div>/)?.[1] ?? '' : links;
    assert.deepEqual(
      [...topicLinks.matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)]
        .map(([, href, current, label]) => [href, label, Boolean(current)]),
      topics.map(topic => [topic.href, topic.label, topic.id === owner]),
    );
    assert.equal((nav.match(/\baria-current=/g) ?? []).length, 1);
    {
      // The compatibility mirror is a byte-identical copy of index.html, so it carries index.html's page key.
      assert.match(html, new RegExp(`data-page="${(page === mirror ? 'index.html' : page).replaceAll('.', '\\.')}"`));
      assert.match(html, /<link rel="stylesheet" href="\.\/assets\/[^"]+\.css">/);
      const bundled = [...html.matchAll(/href="\.\/([^"]+\.css)"/g)].map(([, file]) => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8')).join('\n');
      for (const color of bundled.match(/#[a-f\d]{3,8}\b/gi) ?? []) {
        // Minified translucent colours (e.g. a dialog backdrop) serialise as #rrggbbaa; the base colour must still be on-palette.
        const base = color.length === 9 ? color.slice(0, 7) : color;
        assert.ok(colors.has(base.toLowerCase()), `Unexpected color ${color}`);
      }
    }

    const asides = [...html.matchAll(/<aside class="(?:lab-next|next-topic)(?: next-topic)?" aria-labelledby="next-topic-title">([\s\S]*?)<\/aside>/g)];
    const expected = next.filter(([source]) => source === (page === mirror ? 'index.html' : page))
      .map(([, href, title, description]) => [href, title, description]);
    // 學習中心與轉址頁沒有「接著學」（HUB-11）。
    if (page === 'learning.html' || page === 'luna-ultracode-guide.html') {
      assert.equal(asides.length, 0);
    } else {
      assert.equal(asides.length, 1);
      assert.match(asides[0][1], /<h2 id="next-topic-title">接著學<\/h2>/);
      assert.deepEqual(
        [...stripSlotBoundaries(asides[0][1]).matchAll(/<a href="([^"]+)"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)]
          .map(([, href, title, description]) => [href, title, description]),
        expected,
      );
      const targets = expected.map(([href]) => {
        const [path, id] = href.split('#');
        const target = path === './' ? 'index.html' : path; // 入門頁的連結寫 ./（HUB-11）
        assert.ok(owners.has(target), `Unknown destination ${href}`);
        const targetHtml = read(target);
        if (id) assert.ok(targetHtml.includes(` id="${id}"`), `Missing anchor ${href}`);
        return target;
      });
      assert.ok(targets.some(target => target !== 'learning.html' && owners.get(target) !== owner),
        'Expected a link to another topic');
    }

    assert.doesNotMatch(nav + (asides[0]?.[0] ?? ''), storage);
  });
}
