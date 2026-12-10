import assert from "node:assert/strict";
import {readFileSync, pagePath} from "./helpers.mjs";
import {dirname, join} from "node:path";
import {test} from "node:test";
const read=p=>readFileSync(p,"utf8");
const spec=read("SPEC.md"), hub=read("learning.html"), home=read("index.html"), claude=read("claude-guide.html"), guide=read("guide.html"), codex=read("codex-models.html"), luna=read("luna-ultracode-guide.html");
const rows=spec.split("<!-- hub-topic-contract:start -->")[1].split("<!-- hub-topic-contract:end -->")[0].split("\n").map(line=>line.split("|")[1]?.trim()).filter(x=>x?.endsWith(".html"));
test("four topics follow contract and preserve original entry",()=>{assert.equal(rows.length,4);for(const path of rows){assert.ok(hub.includes('href="'+path+'"'),path);assert.ok(read(path).length>1000);assert.ok(read("README.md").includes(path)||path==="index.html");}assert.equal(home,read("orca-openspec-designer-guide-with-ui.html"));assert.ok(home.includes('href="learning.html"'));assert.equal((home.match(/class="mission-tab"/g)||[]).length,3);});
test("supplemental pages retain return routes, canonical and inline content",()=>{for(const path of ["learning.html","claude-guide.html","codex-models.html","luna-ultracode-guide.html"]){const html=read(path);assert.ok(html.includes('https://sodahsu.github.io/notes/'+path));assert.ok(!/<script[^>]+src\s*=\s*["'](?:https?:)?\/\//i.test(html));if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'));}assert.equal((claude.match(/src="\.\/claude-guide-assets\/screen-\d+\.png"/g)||[]).length,15);for(const id of ["guide","guide-next","guide-back","step-title","case-bundle","library","search"])assert.ok(claude.includes('id="'+id+'"'),id);assert.doesNotMatch(claude,/id="(?:guide-check|case-done|reset-progress|top-progress)"/);for(const section of ["models","effort","ultra","cost","dispatch","sources"])assert.ok(codex.includes('id="'+section+'"'));assert.match(codex,/Ultra 不等於 Ultrafast/);assert.match(luna,/不是官方 benchmark/);});

test("shared Claude palette, optional font and unified introduction",()=>{
  for(const path of ["learning.html","claude-guide.html","index.html","guide.html","codex-models.html","luna-ultracode-guide.html","orca-openspec-designer-guide-with-ui.html"]){
    const html=read(path);
    const styles = [
      ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(([, css]) => css),
      ...[...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="(\.\/[^"?#]+)"/gi)]
        .map(([, href]) => readFileSync(join(dirname(pagePath(path)), href), "utf8")),
    ].join("\n");
    if (/\bdata-page=/.test(html)) {
      assert.match(styles,/#e4e4e2/i);assert.match(styles,/#111(?:111)?\b/i);assert.match(styles,/#ff4a1c/i);
      assert.match(styles,/--font-sans:\s*"?Noto Sans TC"?,\s*"?PingFang TC"?,\s*"?Microsoft JhengHei"?,\s*system-ui/);
      assert.match(styles,/--font-mono:\s*"?Maple Mono NF CN"?/);
      assert.match(styles,/--default-font-family:\s*var\(--font-sans\)/);
      assert.match(styles,/--default-mono-font-family:\s*var\(--font-mono\)/);
      if (path === 'index.html') assert.match(styles,/\.index-page textarea[^}]*var\(--font-mono\)/);
    } else {
      // Transitional copies retain their original palette until individually migrated.
      assert.match(styles,/--notes-accent:#b63b15/);assert.match(styles,/--notes-ink:#2a0e0a/);assert.match(styles,/--notes-paper:#f7efe4/);
      assert.match(styles,/--notes-font:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui/);
      assert.match(styles,/--notes-mono:"Maple Mono NF CN"/);
      assert.match(styles,/body,button,input,textarea,select\{font-family:var\(--notes-font\)\}/);
      assert.match(styles,/code,pre,kbd,samp(?:,#missionPrompt)?\{font-family:var\(--notes-mono\)\}/);
    }
    assert.ok(html.includes('https://fontsapi.zeoseven.com/442/main/result.css'));assert.doesNotMatch(html,/<script[^>]+src\s*=\s*["'](?:https?:)?\/\//i);
    if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'),path);
  }
  assert.match(hub,/<h1>AI 實務學習與應用指南<\/h1>/);assert.equal((hub.match(/學習成果：/g)||[]).length,4);assert.match(hub,/教材使用說明/);
  const readme=read("README.md");assert.match(readme,/^# AI Learning Hub/);assert.match(readme,/Noto Sans TC/);assert.match(readme,/Maple Mono NF CN/);assert.match(readme,/dev/);assert.match(readme,/第三方靜態資源/);
});

// The four existing cards explain a concrete task, its result, and the next action.
test("learning entry supports task-first reading and next actions",()=>{
  const cards=[...hub.matchAll(/<article class="lab-card topic-card">([\s\S]*?)<\/article>/g)].map(m=>m[1]);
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
