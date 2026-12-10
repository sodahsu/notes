import assert from 'node:assert/strict';
import { readFileSync } from './helpers.mjs';
import { test } from 'node:test';

const mirror = 'orca-openspec-designer-guide-with-ui.html';
const migrated = new Set(['index.html', mirror]);
const read = file => migrated.has(file)
  ? readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8')
  : readFileSync(new URL('../' + file, import.meta.url), 'utf8');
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
const colors = new Set(['#b63b15', '#2a0e0a', '#5b3d34', '#f3b99c', '#f7efe4', '#e9c9b4', '#e4e4e2', '#f4f4f2', '#111111', '#4a4a48', '#c4c4c1', '#ff4a1c', '#a82c0c', '#fff', '#ffffff']);
const storage = /\b(?:localStorage|sessionStorage|indexedDB)\b|document\.cookie/i;
const stylePattern = /<style>\s*\/\* #36 ia-cross-topic-nav \*\/[\s\S]*?<\/style>/;
const sharedStyle = read(topics[0].href).match(stylePattern)?.[0];

for (const [page, owner] of owners) {
  test(`${page}: site navigation and next topics match SPEC.md`, () => {
    const html = read(page);
    if (migrated.has(page)) {
      const navMatch = html.match(/<nav class="lab-nav" aria-label="全站導覽">([\s\S]*?)<\/nav>/);
      assert.ok(navMatch, 'migrated site nav exists');
      const nav = navMatch[0];
      const links = navMatch[1].match(/<div>([\s\S]*?)<\/div>/)?.[1] ?? '';
      assert.deepEqual(
        [...links.matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)]
          .map(([, href, current, label]) => [href, label, Boolean(current)]),
        topics.map(topic => [topic.href, topic.label, topic.id === owner]),
      );
      assert.equal((nav.match(/aria-current=/g) ?? []).length, 1);
      const asides = [...html.matchAll(/<aside class="lab-next" aria-labelledby="next-topic-title">([\s\S]*?)<\/aside>/g)];
      const expected = next.filter(([source]) => source === (page === mirror ? 'index.html' : page))
        .map(([, href, title, description]) => [href, title, description]);
      assert.equal(asides.length, 1);
      assert.match(asides[0][1], /<h2 id="next-topic-title">接著學<\/h2>/);
      assert.deepEqual(
        [...asides[0][1].matchAll(/<a href="([^"]+)"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)]
          .map(([, href, title, description]) => [href, title, description]),
        expected,
      );
      assert.doesNotMatch(nav + asides[0][0], storage);
      return;
    }
    const navs = [...html.matchAll(/<nav class="([^"]*\bsite-nav\b[^"]*)" aria-label="全站導覽">([\s\S]*?)<\/nav>/g)];
    assert.equal(navs.length, 1);
    const [nav, classes, links] = navs[0];
    assert.ok(!classes.split(/\s+/).includes('topnav'));
    assert.deepEqual(
      [...links.matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)]
        .map(([, href, current, label]) => [href, label, Boolean(current)]),
      topics.map(topic => [topic.href, topic.label, topic.id === owner]),
    );
    assert.equal((nav.match(/\baria-current=/g) ?? []).length, 1);
    const style = html.match(stylePattern)?.[0];
    assert.ok(style);
    assert.equal(style, sharedStyle);
    assert.ok(html.slice(0, html.indexOf(nav)).trimEnd().endsWith(style));
    for (const color of style.match(/#[a-f\d]{3,8}\b/gi) ?? []) {
      assert.ok(colors.has(color.toLowerCase()), `Unexpected color ${color}`);
    }

    const asides = [...html.matchAll(/<aside class="next-topic" aria-labelledby="next-topic-title">([\s\S]*?)<\/aside>/g)];
    const expected = next.filter(([source]) => source === (page === mirror ? 'index.html' : page))
      .map(([, href, title, description]) => [href, title, description]);
    if (page === 'learning.html') {
      assert.equal(asides.length, 0);
    } else {
      assert.equal(asides.length, 1);
      assert.match(asides[0][1], /<h2 id="next-topic-title">接著學<\/h2>/);
      assert.deepEqual(
        [...asides[0][1].matchAll(/<a href="([^"]+)"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)]
          .map(([, href, title, description]) => [href, title, description]),
        expected,
      );
      const targets = expected.map(([href]) => {
        const [target, id] = href.split('#');
        assert.ok(owners.has(target), `Unknown destination ${href}`);
        const targetHtml = read(target);
        if (id) assert.ok(targetHtml.includes(` id="${id}"`), `Missing anchor ${href}`);
        return target;
      });
      assert.ok(targets.some(target => target !== 'learning.html' && owners.get(target) !== owner),
        'Expected a link to another topic');
    }

    assert.doesNotMatch(style + nav + (asides[0]?.[0] ?? ''), storage);
  });
}
