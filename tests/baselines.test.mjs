import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const run = (script, args) => spawnSync('node', [script, ...args], { encoding: 'utf8' });

test('size budget: 超過門檻的產出會失敗（負向對照）', () => {
  const dir = mkdtempSync(join(tmpdir(), 'size-'));
  mkdirSync(join(dir, '_nuxt-pilot'));
  writeFileSync(join(dir, 'index.html'), '<h1>x</h1>');
  writeFileSync(join(dir, '_nuxt-pilot/big.js'), 'a'.repeat(5 * 1024 * 1024));
  const r = run('scripts/size-baseline.mjs', [dir]);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /FAIL totalBytes/);
});

test('size budget: 缺少產出目錄時失敗而非靜默通過', () => {
  assert.equal(run('scripts/size-baseline.mjs', [join(tmpdir(), 'no-such-dir-33')]).status, 1);
});

test('license policy: allow 清單不含強 copyleft', () => {
  const p = JSON.parse(readFileSync('security/license-policy.json', 'utf8'));
  for (const l of ['GPL-2.0', 'GPL-3.0', 'AGPL-3.0', 'LGPL-3.0']) assert.ok(!p.allow.includes(l), l);
});
