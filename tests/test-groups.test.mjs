import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { browserGroups, ciJobs } from '../scripts/test-groups.mjs';

// 測試名稱多半是迴圈組出來的：把 node:test 換成只記名字的替身再載入檔案，不用開瀏覽器就拿得到。
const data = code => 'data:text/javascript,' + encodeURIComponent(code);
const stub = data('export default function test(name) { globalThis.names.push(name); }\nexport { test };\nexport function after() {}');
const hooks = data(`export const resolve = (specifier, context, next) => specifier === 'node:test' ? { url: ${JSON.stringify(stub)}, shortCircuit: true } : next(specifier, context);`);
const collect = `import { register } from 'node:module';
register(${JSON.stringify(hooks)});
const found = {};
for (const file of process.argv.slice(1)) { globalThis.names = []; await import(new URL(file, 'file://' + process.cwd() + '/')); found[file] = globalThis.names; }
// 測試檔最上層可能留著沒關的東西（after 是空的），名單寫完就直接結束。
process.stdout.write(JSON.stringify(found), () => process.exit(0));`;
const files = readdirSync('tests').filter(name => /^browser-.*\.mjs$/.test(name)).map(name => 'tests/' + name);
const names = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', collect, ...files], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000, killSignal: 'SIGKILL' }));

const flag = (args, key) => args.find(arg => arg.startsWith(key + '='))?.slice(key.length + 1);
function selected(args) {
  const only = flag(args, '--test-name-pattern'), skip = flag(args, '--test-skip-pattern');
  return names[args.at(-1)].filter(name => (!only || new RegExp(only).test(name)) && !(skip && new RegExp(skip).test(name)));
}
// 每個測試要剛好被一個 CI 工作跑到一次；回傳漏掉或重複的。
function misrun(jobs, groups = browserGroups) {
  const times = new Map(files.flatMap(file => names[file].map(name => [file + ' › ' + name, 0])));
  for (const { groups: list } of Object.values(jobs)) for (const group of list) {
    for (const name of selected(groups[group])) { const key = groups[group].at(-1) + ' › ' + name; times.set(key, times.get(key) + 1); }
  }
  return [...times].filter(([, count]) => count !== 1).map(([name, count]) => name + '（' + count + ' 次）');
}

test('CI jobs together run every browser test exactly once', () => {
  for (const file of files) assert.ok(names[file].length, 'no test names found in ' + file);
  assert.deepEqual(misrun(ciJobs), []);
  for (const [name, args] of Object.entries(browserGroups)) assert.ok(selected(args).length, name + ' matches nothing');
});

test('the check turns red when a group is dropped or repeated', () => {
  const { mobile, ...rest } = ciJobs;
  assert.ok(misrun(rest).length);
  assert.ok(misrun({ ...ciJobs, again: mobile }).length);
});

test('the workflow matrix lists exactly the CI jobs', () => {
  const yaml = readFileSync('.github/workflows/verify-guide.yml', 'utf8');
  const listed = yaml.match(/^        suite:\n((?:          - .+\n)+)/m)[1].trim().split('\n').map(line => line.trim().slice(2));
  assert.deepEqual(listed, Object.keys(ciJobs));
});

test('each CI job installs the engines its tests are named after', () => {
  for (const [job, { browsers, groups }] of Object.entries(ciJobs)) {
    for (const name of groups.flatMap(group => selected(browserGroups[group]))) {
      for (const engine of ['chromium', 'webkit']) if (name.startsWith(engine + ' ') || name.startsWith(engine + '-')) assert.ok(browsers.includes(engine), job + ' lacks ' + engine);
      // 只裝 webkit 的工作不能混進沒標引擎的測試；矩陣涵蓋檢查不開瀏覽器。
      if (browsers === 'webkit') assert.ok(name.startsWith('webkit') || name === 'transition matrix covers every directed cross-page pair', job + ': ' + name);
    }
  }
});
