// 發布閘門的 baseline 參考版 = BASELINE_COMMIT + tests/ssg-reference-release.patch。
// 補丁只承載「上次發布後、本次發布前」已審核的內容與版面改動；若補丁與 HEAD 對應路徑
// 不一致，parity／visual 比對的就不是真正要上線的內容，必須讓閘門失敗而不是靜默放行。
//
// 下次發布流程：把 BASELINE_COMMIT（本檔與兩個 workflow 的 REFERENCE_COMMIT）前移到
// 本次發布 commit，並把 tests/ssg-reference-release.patch 清空（0 byte）。
// 改了建置輸入後，先讓變更成為 HEAD，再執行 `npm run release-patch` 重產補丁；本檢查只比對 HEAD。
// 需要 fetch-depth: 0，baseline commit 不在歷史中時會明確失敗。
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync,statSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const BASELINE_COMMIT='8d8482be5a6112d3164680c860a96f995e8d3a1e';
// scripts/build.mjs、vite.config.js 與 package*.json 會決定建置輸出；根目錄 *.html 由 build 複製進 dist。
export const BUILD_INPUTS=['src','public','scripts/build.mjs','vite.config.js','package.json','package-lock.json',
  'index.html','learning.html','guide.html','claude-guide.html','codex-models.html','luna-ultracode-guide.html','orca-openspec-designer-guide-with-ui.html'];
export const PATCH_PATH='tests/ssg-reference-release.patch';

const git=(args,env={})=>execFileSync('git',args,{encoding:'utf8',env:{...process.env,...env},maxBuffer:256*1024*1024});

export function checkReleasePatch(repo=process.cwd()){
  const patch=resolve(repo,PATCH_PATH);
  const run=(args,env)=>git(['-C',repo,...args],env);
  try{run(['cat-file','-e',`${BASELINE_COMMIT}^{commit}`])}
  catch{throw Error(`baseline ${BASELINE_COMMIT} 不在歷史中（需要 fetch-depth: 0）`)}
  const tmp=mkdtempSync(join(tmpdir(),'ssg-release-patch-'));
  try{
    const env={GIT_INDEX_FILE:join(tmp,'index')};
    run(['read-tree',BASELINE_COMMIT],env);
    if(statSync(patch).size>0)run(['apply','--cached',patch],env);
    const tree=run(['write-tree'],env).trim();
    // 語意比對：baseline + 補丁 套出的 tree，其建置輸入必須與 HEAD 完全相同。
    const drift=run(['diff','--no-renames','--name-status',tree,'HEAD','--',...BUILD_INPUTS]).trim();
    if(drift)throw Error(`補丁套用後與 HEAD 的建置輸入不一致：\n${drift}\n請重新產生：node tests/ssg-reference-release-check.mjs --regenerate`);
  }finally{rmSync(tmp,{recursive:true,force:true})}
}

if(process.argv.includes('--regenerate')){
  writeFileSync(resolve(PATCH_PATH),git(['diff','--no-renames','--binary',BASELINE_COMMIT,'HEAD','--',...BUILD_INPUTS]));
  console.log(`已重新產生 ${PATCH_PATH}`);
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  checkReleasePatch();
  const size=readFileSync(resolve(PATCH_PATH)).length;
  console.log(`release patch OK: baseline ${BASELINE_COMMIT.slice(0,7)} + ${size} bytes patch == HEAD build inputs`);
}
