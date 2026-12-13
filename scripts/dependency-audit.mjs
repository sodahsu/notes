// 依賴漏洞稽核與離線授權清點：根目錄 npm 與 pilot/nuxt pnpm 各跑一次。
// 用法：node scripts/dependency-audit.mjs [--licenses-only] [--audit-only]
// 漏洞：high 以上且不在 security/audit-allowlist.json 即失敗；allowlist 只收「已查證、僅 build-time」的項目並要附理由。
// 授權：讀已安裝套件的 package.json（離線），不在 security/license-policy.json allow 清單者失敗。
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const policy = JSON.parse(readFileSync(resolve(repo, 'security/license-policy.json'), 'utf8'));
const allowlist = JSON.parse(readFileSync(resolve(repo, 'security/audit-allowlist.json'), 'utf8'));
const FAIL_RANK = { high: 3, critical: 4 };
const targets = [
  { name: 'root (npm)', dir: repo, pm: 'npm' },
  { name: 'pilot/nuxt (pnpm)', dir: resolve(repo, 'pilot/nuxt'), pm: 'pnpm' },
];
let failed = false;
const fail = msg => { failed = true; console.error('FAIL: ' + msg); };

function run(cmd, cmdArgs, cwd) {
  // audit 有漏洞時 exit code 非 0，但 stdout 仍是完整 JSON。
  try { return execFileSync(cmd, cmdArgs, { cwd, encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch (e) { if (e.stdout) return e.stdout; throw e; }
}

function findings(t) {
  if (t.pm === 'npm') {
    const j = JSON.parse(run('npm', ['audit', '--json'], t.dir));
    return Object.values(j.vulnerabilities ?? {}).flatMap(v =>
      (v.via ?? []).filter(x => typeof x === 'object').map(x => ({
        id: String(x.url ?? x.source).split('/').pop(), severity: x.severity, pkg: x.name, title: x.title })));
  }
  const j = JSON.parse(run('pnpm', ['audit', '--json'], t.dir));
  return Object.values(j.advisories ?? {}).map(a => ({
    id: a.github_advisory_id, severity: a.severity, pkg: a.module_name, title: a.title }));
}

function auditTarget(t) {
  const all = findings(t);
  const count = {};
  for (const f of all) count[f.severity] = (count[f.severity] ?? 0) + 1;
  console.log(`[audit] ${t.name}: ${all.length} advisories ${JSON.stringify(count)}`);
  const allowed = new Map(allowlist.entries.filter(e => e.target === t.name).map(e => [e.id, e]));
  const today = new Date().toISOString().slice(0, 10);
  for (const f of all.filter(f => (FAIL_RANK[f.severity] ?? 0) >= 3)) {
    const a = allowed.get(f.id);
    if (!a) fail(`${t.name}: ${f.severity} ${f.pkg} ${f.id} — ${f.title}（未列入 allowlist）`);
    else if (a.expires < today) fail(`${t.name}: ${f.id} 的 allowlist 已於 ${a.expires} 到期，需重新評估`);
  }
  // 過期或已不存在的 allowlist 項目要清掉，避免它變成永久豁免。
  const seen = new Set(all.map(f => f.id));
  for (const e of allowed.values()) if (!seen.has(e.id)) fail(`${t.name}: allowlist 的 ${e.id} 已無對應 advisory，請移除`);
}

function packageDirs(t) {
  const out = [];
  const scan = nm => {
    if (!existsSync(nm)) return;
    for (const d of readdirSync(nm)) {
      if (d.startsWith('.')) continue;
      const p = resolve(nm, d);
      if (d.startsWith('@')) { for (const s of readdirSync(p)) out.push(resolve(p, s)); } else out.push(p);
    }
  };
  if (t.pm === 'npm') scan(resolve(t.dir, 'node_modules'));
  else {
    const store = resolve(t.dir, 'node_modules/.pnpm');
    if (existsSync(store)) for (const d of readdirSync(store)) scan(resolve(store, d, 'node_modules'));
  }
  return out;
}

function normalize(expr) {
  return expr.replace(/[()]/g, ' ').split(/\s+(?:AND|OR)\s+/i).map(s => s.trim()).filter(Boolean);
}

function licenseTarget(t) {
  const seen = new Map();
  for (const dir of packageDirs(t)) {
    const file = resolve(dir, 'package.json');
    if (!existsSync(file) || !statSync(file).isFile()) continue;
    let pkg; try { pkg = JSON.parse(readFileSync(file, 'utf8')); } catch { continue; }
    if (!pkg.name || !pkg.version) continue;
    let lic = pkg.license ?? (Array.isArray(pkg.licenses) ? pkg.licenses.map(l => l.type).join(' OR ') : undefined);
    if (lic && typeof lic === 'object') lic = lic.type;
    seen.set(`${pkg.name}@${pkg.version}`, lic ?? 'UNKNOWN');
  }
  const byLicense = {};
  for (const [id, lic] of seen) (byLicense[lic] ??= []).push(id);
  const summary = Object.entries(byLicense).map(([l, v]) => `${l}=${v.length}`).sort().join(', ');
  console.log(`[license] ${t.name}: ${seen.size} packages — ${summary}`);
  if (!seen.size) return fail(`${t.name}: 找不到已安裝套件，請先安裝依賴（npm ci／pnpm install --frozen-lockfile）`);
  for (const [lic, ids] of Object.entries(byLicense)) {
    // OR 表示可擇一，只要有一項在 allow 清單即通過；AND 則全部都要。
    const ok = /\sAND\s/i.test(lic) ? normalize(lic).every(l => policy.allow.includes(l)) : normalize(lic).some(l => policy.allow.includes(l));
    // exceptions 以套件名（不含版本與平台後綴子套件前綴）比對，附理由。
    const isExc = id => Object.keys(policy.exceptions).some(n => id.startsWith(n + '@') || id.startsWith(n + '-'));
    const exc = ids.filter(isExc);
    const bad = ids.filter(id => !isExc(id));
    if (!ok && bad.length) fail(`${t.name}: 授權 "${lic}" 不在 allow 清單：${bad.slice(0, 8).join(', ')}${bad.length > 8 ? ' …' : ''}`);
    if (!ok && exc.length) console.log(`  exception: ${lic} → ${exc.join(', ')}`);
  }
}

for (const t of targets) {
  if (!args.has('--licenses-only')) auditTarget(t);
  if (!args.has('--audit-only')) licenseTarget(t);
}
process.exit(failed ? 1 : 0);
