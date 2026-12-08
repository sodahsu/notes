import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
const read=p=>readFileSync(p,"utf8");
const spec=read("SPEC.md"), hub=read("learning.html"), home=read("index.html"), claude=read("claude-guide.html"), guide=read("guide.html"), codex=read("codex-models.html"), luna=read("luna-ultracode-guide.html");
const rows=spec.split("<!-- hub-topic-contract:start -->")[1].split("<!-- hub-topic-contract:end -->")[0].split("\n").map(line=>line.split("|")[1]?.trim()).filter(x=>x?.endsWith(".html"));
test("four topics follow contract and preserve original entry",()=>{assert.equal(rows.length,4);for(const path of rows){assert.ok(hub.includes('href="'+path+'"'),path);assert.ok(read(path).length>1000);assert.ok(read("README.md").includes(path)||path==="index.html");}assert.equal(home,read("orca-openspec-designer-guide-with-ui.html"));assert.ok(home.includes('href="learning.html"'));assert.equal((home.match(/class="mission-tab"/g)||[]).length,3);});
test("supplemental pages retain return routes, canonical and inline content",()=>{for(const path of ["learning.html","claude-guide.html","codex-models.html","luna-ultracode-guide.html"]){const html=read(path);assert.ok(html.includes('https://sodahsu.github.io/notes/'+path));assert.ok(!/<script[^>]+src\s*=/i.test(html));if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'));}assert.equal((claude.match(/data:image\//g)||[]).length,15);for(const id of ["guide","guide-next","guide-back","step-title","case-bundle","library","search"])assert.ok(claude.includes('id="'+id+'"'),id);assert.doesNotMatch(claude,/id="(?:guide-check|case-done|reset-progress|top-progress)"/);for(const section of ["models","effort","ultra","cost","dispatch","sources"])assert.ok(codex.includes('id="'+section+'"'));assert.match(codex,/Ultra 不等於 Ultrafast/);assert.match(luna,/不是官方 benchmark/);});

test("shared Claude palette, optional font and unified introduction",()=>{
  for(const path of ["learning.html","claude-guide.html","index.html","guide.html","codex-models.html","luna-ultracode-guide.html","orca-openspec-designer-guide-with-ui.html"]){
    const html=read(path);assert.match(html,/--notes-accent:#087b70/);assert.match(html,/--notes-ink:#173b39/);assert.match(html,/--notes-paper:#f4faf7/);assert.match(html,/--notes-font:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui/);assert.match(html,/--notes-mono:"Maple Mono NF CN"/);assert.match(html,/body,button,input,textarea,select\{font-family:var\(--notes-font\)\}/);assert.match(html,/code,pre,kbd,samp(?:,#missionPrompt)?\{font-family:var\(--notes-mono\)\}/);assert.ok(html.includes('https://fontsapi.zeoseven.com/442/main/result.css'));assert.doesNotMatch(html,/<script[^>]+src\s*=/i);
    if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'),path);
  }
  assert.match(hub,/AI 實務學習<br><em>與應用指南/);assert.equal((hub.match(/學習成果：/g)||[]).length,4);assert.match(hub,/教材使用說明/);
  const readme=read("README.md");assert.match(readme,/^# AI Learning Hub/);assert.match(readme,/Noto Sans TC/);assert.match(readme,/Maple Mono NF CN/);assert.match(readme,/dev/);assert.match(readme,/第三方靜態資源/);
});

// The four existing cards explain a concrete task, its result, and the next action.
test("learning entry supports task-first reading and next actions",()=>{
  const cards=[...hub.matchAll(/<article class="card">([\s\S]*?)<\/article>/g)].map(m=>m[1]);
  assert.equal(cards.length,rows.length);
  for(const [i,card] of cards.entries()){
    assert.match(card,/<p class="question">[^<]+<\/p>/);
    assert.match(card,/<p class="audience">適合：[^<]+<\/p>/);
    assert.match(card,/<p class="outcome"><strong>學習成果：<\/strong>[^<]+<\/p>/);
    assert.ok(card.includes('href="'+rows[i]+'"'),rows[i]);
  }
  assert.match(spec,/HUB-08/);
});

test("model and orchestration guides provide a first-use example",()=>{
  assert.match(codex,/第一次選模型/);
  assert.match(luna,/第一次試用/);
});

test("Claude entrance and practice explain the first action and manual verification",()=>{
  assert.match(claude,/從第一次操作開始/);
  assert.match(claude,/查看參考答案（可直接查看）/);
  assert.match(claude,/先閱讀 Claude 的回答或產出檔案，再開啟參考答案。逐項核對結果。/);
  assert.match(claude,/依工作需要選學進階功能/);
});

test("four topics contain no completion tracking, storage, scoring, or gated answers",()=>{
  for(const path of rows){
    const html=read(path);
    assert.doesNotMatch(html,/<progress\b|role="progressbar"|type="checkbox"|data-done=/i,path);
    assert.doesNotMatch(html,/localStorage|sessionStorage|記錄學習進度|完成\s*\d+\s*\/\s*\d+\s*章|重設學習進度/i,path);
  }
  assert.doesNotMatch(claude,/progress-chip|progress-track|progress-fill|guide-count|guide-check|case-done|reset-progress|自學驗收|勾選完成|先完成練習/i);
  assert.match(claude,/查看參考答案（可直接查看）/);
  assert.match(claude,/不評分/);
  assert.match(claude,/資安限制/);
  assert.match(guide,/人工核准|人工驗收/);
  assert.match(guide,/資安|安全/);
  assert.match(spec,/HUB-10/);
});

// #34: the hub is the editorial-style sample for the site; guard the agreed style limits.
test("learning hub follows the editorial style sample (HUB-11)",()=>{
  const style=hub.slice(hub.indexOf("<style>"),hub.indexOf("</style>"));
  assert.doesNotMatch(style,/box-shadow|gradient\(/,"no shadows or gradients");
  assert.doesNotMatch(style,/letter-spacing:-/,"no negative tracking on CJK headings");
  for(const w of style.match(/font-weight:\d+/g)||[])assert.match(w,/font-weight:(400|500|700)$/,w);
  for(const r of style.match(/border-radius:[^;}]+/g)||[])assert.match(r,/border-radius:(var\(--r-(sm|lg)\)|999px)$/,r);
  assert.match(hub,/<div class="toc">/);
  assert.match(hub,/<h2 class="section-title" id="how">教材使用說明<\/h2>/);
  assert.doesNotMatch(hub,/<details class="help-panel"/,"usage guidance is readable without expanding");
  const footer=hub.slice(hub.lastIndexOf("<footer"));
  for(const path of rows)assert.ok(footer.includes('href="'+path+'"'),"footer links "+path);
  assert.match(spec,/HUB-11/);
});
