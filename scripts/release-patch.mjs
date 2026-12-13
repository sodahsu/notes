import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {BUILD_INPUTS,BASELINE_COMMIT,checkReleasePatch,PATCH_PATH} from '../tests/ssg-reference-release-check.mjs';

const repo=process.cwd();
const patchPath=resolve(repo,PATCH_PATH);
const previous=readFileSync(patchPath);
const generated=execFileSync('git',[
  '-C',repo,'diff','--no-renames','--binary',BASELINE_COMMIT,'HEAD','--',...BUILD_INPUTS,
],{encoding:'buffer',maxBuffer:256*1024*1024});
const changed=!previous.equals(generated);

writeFileSync(patchPath,generated);
try{
  checkReleasePatch(repo);
}catch(error){
  console.error(`發布閘門補丁自我驗證失敗：${error.message}`);
  process.exit(1);
}

console.log(`發布閘門補丁：${generated.length} bytes；${changed?'已更新':'無變動'}（來源為 HEAD 建置輸入；未提交的工作區變更不會納入）`);
