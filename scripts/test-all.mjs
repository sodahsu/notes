// 發布前的完整測試：彼此無關的分組同時跑，約 3 分鐘；照單逐一跑要 16 分鐘以上。
// 用法：npm run test:all。每組的完整輸出與截圖留在最後印出的資料夾。
import { execFileSync, spawn } from 'node:child_process';
import { closeSync, mkdtempSync, openSync, readFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';

const out = mkdtempSync(join(tmpdir(), 'notes-test-all-'));
const suite = (file, ...args) => ['--test', ...args, `tests/${file}`];
const only = pattern => `--test-name-pattern=${pattern}`;
const except = pattern => `--test-skip-pattern=${pattern}`;

// 同一個檔案拆組時，最後一組用「其餘全部」，之後新增的測試才不會漏跑。
const smoke = ['learning hub and standalone|real Chromium|HUB-06|HUB-30', 'HUB-29|HUB-34|HUB-27', 'HUB-22|HUB-23|HUB-12|HUB-28'];
const serial = '--test-concurrency=1';
const stages = [
  [['build', ['scripts/build.mjs']]],
  [
    ['unit', suite('*.test.mjs')],
    ...smoke.map((pattern, i) => [`smoke-${i + 1}`, suite('browser-smoke.mjs', only(pattern))]),
    ['smoke-rest', suite('browser-smoke.mjs', except(smoke.join('|')))],
    ['readability', suite('browser-readability.mjs')],
    ['seo', suite('seo.test.mjs')],
    ['candidate', ['tests/verify-candidate.mjs', 'dist']],
    ['size', ['scripts/size-baseline.mjs']],
    ['dependencies', ['scripts/dependency-audit.mjs']],
  ],
  // 換頁與手機效能會量時間，放到最後、少組並行，數字才不受其他測試影響。
  [
    ['transitions-chromium', suite('browser-transitions.mjs', serial, only('^chromium'))],
    ['transitions-rest', suite('browser-transitions.mjs', serial, except('^chromium'))],
    ['navigation-chromium', suite('browser-navigation.mjs', only('^chromium'))],
    ['navigation-rest', suite('browser-navigation.mjs', except('^chromium'))],
    ['mobile', suite('browser-mobile.mjs', serial)],
  ],
];

function run([name, args]) {
  const log = join(out, name + '.log'), started = Date.now(), fd = openSync(log, 'w');
  const env = { ...process.env, SEO_REQUIRED: '1', BROWSER_ARTIFACT_DIR: join(out, name), READABILITY_ARTIFACT_DIR: join(out, name) };
  return new Promise(done => {
    const child = spawn(process.execPath, args, { env, stdio: ['ignore', fd, fd] });
    child.on('error', error => { console.error(error.message); done({ name, ok: false, text: '' }); });
    child.on('exit', code => {
      closeSync(fd);
      const text = readFileSync(log, 'utf8'), count = key => Number(text.match(new RegExp(`^ℹ ${key} (\\d+)`, 'm'))?.[1] ?? 0);
      // 樣式比對不到任何測試時 node 也回報成功，所以測試組至少要有一項通過。
      const ok = code === 0 && (args[0] !== '--test' || count('pass') > 0);
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(22)}${args[0] === '--test' ? `${count('pass')} 過 ${count('fail')} 敗` : ''}  ${Math.round((Date.now() - started) / 1000)} 秒`);
      done({ name, ok, text });
    });
  });
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
console.log(`commit ${git('rev-parse', 'HEAD')}${git('status', '--porcelain') ? '（有未提交的修改，結果不能當這個 commit 的證據）' : ''}`);
const limit = Math.max(2, Math.floor(availableParallelism() / 2)), results = [];
for (const stage of stages) {
  const queue = [...stage];
  await Promise.all(Array.from({ length: limit }, async () => { while (queue.length) results.push(await run(queue.shift())); }));
  if (stage === stages[0] && !results[0].ok) break;
}
const failed = results.filter(result => !result.ok);
for (const { name, text } of failed) console.log(`\n${name}\n${[...new Set(text.split('\n').filter(line => line.startsWith('✖') && !line.includes('failing tests')))].join('\n')}`);
console.log(`\n${failed.length ? `${failed.length} 組沒過` : '全部通過'}，紀錄在 ${out}`);
process.exit(failed.length ? 1 : 0);
