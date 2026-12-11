import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pages } from '../src/pages.js';

test('all generated pages load render-blocking local CSS in head before markup', async () => {
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
  const client = manifest['src/client.js'];
  for (const [name, modulePath] of [...pages, ['orca-openspec-designer-guide-with-ui.html', '/src/pages/index/Page.vue']]) {
    const html = await readFile('dist/' + name, 'utf8');
    const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1];
    assert.ok(head, name);
    assert.match(head, /<style>html\{background:#e4e4e2\}<\/style>/, name);
    const expected = [...new Set([...(client.css || []), ...(manifest[modulePath.slice(1)].css || [])])];
    assert.ok(expected.length > 0, name);
    const actual = [...head.matchAll(/<link rel="stylesheet" href="\.\/([^"]+)">/g)].map(m => m[1]);
    assert.deepEqual(actual, expected, name);
    assert.doesNotMatch(html.slice(html.indexOf('</head>')), /<link rel="stylesheet" href="\.\/assets\//, name);
    for (const file of expected) {
      const css = await readFile('dist/' + file, 'utf8');
      assert.doesNotMatch(css, /animation(?:-name)?\s*:[^;}]*\blab-(?:band|rise)\b/, name);
    }
  }
  assert.deepEqual(await readFile('dist/index.html'), await readFile('dist/orca-openspec-designer-guide-with-ui.html'));
});
