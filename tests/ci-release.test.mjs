import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
const dir='.github/workflows/';
const browserSuites=readdirSync('tests').filter(n=>/^browser-.*\.mjs$/.test(n));
const workflows=Object.fromEntries(readdirSync(dir).filter(n=>/\.ya?ml$/.test(n)).map(n=>[dir+n,readFileSync(dir+n,'utf8')]));
function validate(files){
  const errors=[], base=".github/workflows/", names=["deploy-pages.yml","build.yml","verify-guide.yml","seo.yml","baselines.yml"];
  const keys=Object.keys(files).filter(k=>k.startsWith(base)&&/\.ya?ml$/.test(k)).sort();
  const expected=names.map(n=>base+n).sort();
  if(JSON.stringify(keys)!==JSON.stringify(expected))errors.push("unexpected workflow file");
  const root=files[base+"deploy-pages.yml"]||"";
  for(const n of names){
    const t=files[base+n]||"";
    const on=t.match(/^on:\n([\s\S]*?)(?=^[^\s#]|\s*$)/m);
    // Read top-level on block using indentation; reject extra event/filter lines.
    const lines=t.split("\n"),i=lines.indexOf("on:");
    const events=[];
    if(i>=0)for(let j=i+1;j<lines.length&&(/^\s/.test(lines[j])||lines[j]==="");j++){if(lines[j].trim()&&!lines[j].trim().startsWith("#"))events.push(lines[j]);}
    const want=n==="deploy-pages.yml"?["  push:","    branches: [main]"]:["  workflow_call:"];
    if(JSON.stringify(events)!==JSON.stringify(want))errors.push(n+" invalid triggers");
    if(/^on\s*:/gm.test(t)&&[...t.matchAll(/^on\s*:/gm)].length!==1)errors.push(n+" duplicate on");
  }
  function jobs(t){const j={};const lines=t.split("\n");let current=null;for(const l of lines.slice(lines.indexOf("jobs:")+1)){const m=l.match(/^  ([\w-]+):\s*$/);if(m){current=m[1];j[current]=[];}else if(current)j[current].push(l);}return Object.fromEntries(Object.entries(j).map(([k,v])=>[k,v.join("\n")]));}
  const j=jobs(root);
  const required={build:[],guide:["build"],seo:["build"],baselines:["build"],package:["guide","build","seo","baselines"],deploy:["guide","build","seo","baselines","package"],"verify-live":["package","deploy"]};
  for(const [k,want] of Object.entries(required)){
    const t=j[k]||"", n=t.match(/^    needs: (.+)$/m)?.[1]||"", got=n.replace(/[\[\]]/g,"").split(",").map(s=>s.trim()).filter(Boolean);
    if(!(k in j)||JSON.stringify(got.sort())!==JSON.stringify([...want].sort()))errors.push(k+" missing required dependencies");
    if(/^    (if|continue-on-error):/m.test(t))errors.push(k+" overrides success-only gate");
  }
  for(const [job,filename] of Object.entries({guide:"verify-guide.yml",build:"build.yml",seo:"seo.yml",baselines:"baselines.yml"})){
    if(!(j[job]||"").includes("uses: ./.github/workflows/"+filename))errors.push(job+" missing reusable workflow");
  }
  for(const n of names.slice(1)){
    const t=files[base+n]||"";if(/^    (if|continue-on-error):/m.test(t)||/^\s+continue-on-error:/m.test(t))errors.push(n+" permits a skipped/failed job");
  }
  for(const [k,cmd] of [["package","actions/upload-pages-artifact@v3"],["deploy","actions/deploy-pages@v4"],["verify-live","node scripts/verify-live.mjs"]])if(!(j[k]||"").includes(cmd))errors.push(k+" missing required step");
  if(/pages: write|id-token: write/.test(root.slice(0,root.indexOf("jobs:"))))errors.push("excess workflow permissions");
  for(const [k,t] of Object.entries(j))if(k!=="deploy"&&/pages: write|id-token: write/.test(t))errors.push(k+" excess permissions");
  const candidate="name: notes-static-candidate";
  for(const n of ["build.yml","verify-guide.yml","seo.yml","baselines.yml"])if(!(files[base+n]||"").includes(candidate))errors.push(n+" missing shared candidate");
  if(!(j.package||"").includes(candidate))errors.push("package missing shared candidate");
  const commands={"build.yml":["npm run build","node --test tests/*.test.mjs","node tests/verify-candidate.mjs","include-hidden-files: true","if-no-files-found: error"],"verify-guide.yml":["run: ${{ matrix.run }}","playwright install --with-deps chromium webkit",...browserSuites.map(n=>"tests/"+n)],"seo.yml":["node --test tests/seo.test.mjs","SEO_REQUIRED: '1'"],"baselines.yml":["node scripts/dependency-audit.mjs","node scripts/size-baseline.mjs","node --test tests/baselines.test.mjs"]};
  for(const [n,cmds] of Object.entries(commands))for(const cmd of cmds)if(!(files[base+n]||"").includes(cmd))errors.push(n+" missing "+cmd);
  // 部署的必須是驗證過的同一份產物：只有 build 可以建置。
  for(const n of names.filter(n=>n!=="build.yml"))if(/npm run build|npm test/.test(files[base+n]||""))errors.push(n+" rebuilds the candidate");
  const scripts=JSON.parse(readFileSync("package.json","utf8")).scripts;
  for(const suite of ["browser-navigation","browser-mobile","browser-transitions"])if(!scripts["test:navigation"]?.includes("tests/"+suite+".mjs"))errors.push("test:navigation missing "+suite);
  return errors;
}
test('main push is the sole external trigger and all release gates are mandatory',()=>assert.deepEqual(validate(workflows),[]));
test('reject accidental PR or schedule triggers',()=>{for(const event of ['pull_request','schedule','workflow_dispatch']){const f={...workflows,[dir+'seo.yml']:workflows[dir+'seo.yml'].replace('  workflow_call:','  '+event+':')};assert.ok(validate(f).some(e=>e.includes('invalid triggers')));}});
test('reject missing dependency or permissive deployment condition',()=>{const k=dir+'deploy-pages.yml';for(const changed of [workflows[k].replace('needs: [guide, build, seo, baselines, package]','needs: package'),workflows[k].replace('  deploy:\n','  deploy:\n    if: always()\n'),workflows[k].replace('needs: [guide, build, seo, baselines]','needs: build')])assert.ok(validate({...workflows,[k]:changed}).length);});
test('reject a second build outside the build job',()=>{const k=dir+'seo.yml';assert.ok(validate({...workflows,[k]:workflows[k]+'      - run: npm run build\n'}).some(e=>e.includes('rebuilds')));});
test('reject removal of required verification',()=>{const k=dir+'baselines.yml';assert.ok(validate({...workflows,[k]:workflows[k].replace('node scripts/dependency-audit.mjs','echo skipped')}).length);});
test('every browser suite runs in CI and in npm run test:all',()=>{
  const all=readFileSync('scripts/test-all.mjs','utf8');assert.equal(browserSuites.length,5);
  for(const n of browserSuites)assert.ok(all.includes(`'${n}'`),'test:all missing '+n);
  const k=dir+'verify-guide.yml';for(const n of browserSuites)assert.ok(validate({...workflows,[k]:workflows[k].replace('tests/'+n,'')}).some(e=>e.includes(n)),n);
});
