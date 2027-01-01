import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';

test('HUB-06: every built page loads local stylesheets in <head>, after the template styles', () => {
  const pages = ['learning.html', 'index.html', 'orca-openspec-designer-guide-with-ui.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html', 'workflow.html', 'system-analysis.html', '404.html'];
  const local = /<link\b[^>]*rel="stylesheet"[^>]*href="\.\/[^"]+\.css"[^>]*>/g;
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    const end = html.indexOf('</head>');
    const head = html.slice(0, end);
    const links = [...head.matchAll(local)];
    assert.ok(end > 0 && links.length > 0, page + ': no local stylesheet in <head>');
    assert.equal([...html.slice(end).matchAll(local)].length, 0, page + ': stylesheet left in <body>');
    assert.ok(head.lastIndexOf('</style>') < links[0].index, page + ': must follow the template <style> to keep the cascade');
  }
});
