// 發布前的完整測試：彼此無關的分組同時跑，約 3 分鐘；照單逐一跑要 16 分鐘以上。
// 用法：npm run test:all。每組的完整輸出與截圖留在最後印出的資料夾。
// CI 用 `node scripts/test-all.mjs <工作名>` 只跑一台機器的份；`--browsers <工作名>` 印出要裝的瀏覽器。
import { execFileSync, spawn } from 'node:child_process';
import { closeSync, mkdtempSync, openSync, readFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';
import { browserGroups, ciJobs } from './test-groups.mjs';

const [first, second] = process.argv.slice(2);
const jobName = first === '--browsers' ? second : first;
if (first && !Object.hasOwn(ciJobs, jobName)) { console.error(`沒有這個工作：${jobName}`); process.exit(1); }
if (first === '--browsers') { console.log(ciJobs[jobName].browsers); process.exit(0); }

const out = mkdtempSync(join(tmpdir(), 'notes-test-all-'));
const suite = file => ['--test', `tests/${file}`];
const group = name => [name, browserGroups[name]];
// 一條 lane 內逐一跑，lane 之間同時跑。
const stages = [
  [[['build', ['scripts/build.mjs']]]],
  [
    [['unit', suite('*.test.mjs')]],
    ...['smoke-1', 'smoke-2', 'smoke-3', 'smoke-rest', 'readability', 'not-found', 'workflow'].map(name => [group(name)]),
    [['seo', suite('seo.test.mjs')]],
    [['candidate', ['tests/verify-candidate.mjs', 'dist']]],
    [['size', ['scripts/size-baseline.mjs']]],
    [['dependencies', ['scripts/dependency-audit.mjs']]],
  ],
  // 換頁與手機效能會量時間，放到最後、少組並行，數字才不受其他測試影響。
  [
    [group('transitions-chromium-1280'), group('transitions-chromium-390')],
    [group('transitions-webkit-1280'), group('transitions-rest')],
    [group('navigation-chromium')],
    [group('navigation-rest')],
    [group('mobile')],
  ],
];

function run([name, args]) {
  const log = join(out, name + '.log'), started = Date.now(), fd = openSync(log, 'w');
  const env = { ...process.env, SEO_REQUIRED: '1' };
  if (!jobName) Object.assign(env, { BROWSER_ARTIFACT_DIR: join(out, name), READABILITY_ARTIFACT_DIR: join(out, name) });
  // Node 22 輸出不是終端機時預設 TAP，下面數通過項數要固定用 spec。
  const nodeArgs = args[0] === '--test' ? ['--test-reporter=spec', ...args] : args;
  return new Promise(done => {
    const child = spawn(process.execPath, nodeArgs, { env, stdio: ['ignore', fd, fd] });
    child.on('error', error => { console.error(error.message); done({ name, ok: false, text: '' }); });
    child.on('exit', code => {
      closeSync(fd);
      const text = readFileSync(log, 'utf8'), count = key => Number(text.match(new RegExp(`^ℹ ${key} (\\d+)`, 'm'))?.[1] ?? 0);
      // 樣式一條都沒比對到時 node 仍回報成功，還把檔案本身算成通過一項；看到那一行就是沒跑到。
      const ok = code === 0 && (args[0] !== '--test' || (count('pass') > 0 && !text.includes(`✔ ${args.at(-1)} (`)));
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(28)}${args[0] === '--test' ? `${count('pass')} 過 ${count('fail')} 敗` : ''}  ${Math.round((Date.now() - started) / 1000)} 秒`);
      if (jobName) process.stdout.write(text);
      done({ name, ok, text });
    });
  });
}

if (jobName) {
  let ok = true;
  for (const name of ciJobs[jobName].groups) ok = (await run(group(name))).ok && ok;
  process.exit(ok ? 0 : 1);
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
console.log(`commit ${git('rev-parse', 'HEAD')}${git('status', '--porcelain') ? '（有未提交的修改，結果不能當這個 commit 的證據）' : ''}`);
const limit = Math.max(2, Math.floor(availableParallelism() / 2)), results = [];
for (const stage of stages) {
  const queue = [...stage];
  await Promise.all(Array.from({ length: limit }, async () => { while (queue.length) for (const item of queue.shift()) results.push(await run(item)); }));
  if (stage === stages[0] && !results[0].ok) break;
}
const failed = results.filter(result => !result.ok);
for (const { name, text } of failed) console.log(`\n${name}\n${[...new Set(text.split('\n').filter(line => line.startsWith('✖') && !line.includes('failing tests')))].join('\n')}`);
console.log(`\n${failed.length ? `${failed.length} 組沒過` : '全部通過'}，紀錄在 ${out}`);
process.exit(failed.length ? 1 : 0);
