import assert from "node:assert/strict";
import {readFileSync, pagePath} from "./helpers.mjs";
import {dirname, join} from "node:path";
import {test} from "node:test";
import {inflateRawSync} from "node:zlib";
import {stripSlotBoundaries} from "./ssr-link-markup.mjs";
const read=p=>readFileSync(p,"utf8");
// 問題句在頓號處分成幾個 span 只為了換行，比對文字前先拿掉。
const joinQuestions = html => html.replace(/<p class="question[^"]*">[\s\S]*?<\/p>/g, p => p.replace(/<!--[\s\S]*?-->|<span class="inline-block">|<\/span>/g, ''));
const spec=read("SPEC.md"), hub=joinQuestions(read("learning.html")), home=read("index.html"), claude=read("claude-guide.html"), guide=read("guide.html"), codex=read("codex-models.html"), workflow=read("workflow.html");
const rows=spec.split("<!-- hub-topic-contract:start -->")[1].split("<!-- hub-topic-contract:end -->")[0].split("\n").map(line=>line.split("|")[1]?.trim()).filter(x=>x==="./"||x?.endsWith(".html"));
// 專題表寫的是連結；入門頁的連結是 ./，對應的輸出檔是 index.html。
const fileOf=path=>path==="./"?"index.html":path;
// 寫規格之前與完整示範不算第四套教材：只放一列連結，不做卡片（HUB-13）。
const linkRows=["workflow.html","system-analysis.html"];
test("topic entries follow contract and preserve original entry",()=>{assert.equal(rows.length,(hub.match(/class="topic-link[ "]/g)||[]).length);for(const path of rows){assert.ok(hub.includes('href="'+path+'"'),path);assert.ok(read(fileOf(path)).length>1000);assert.ok(read("README.md").includes(path)||path==="./");}assert.equal(home,read("orca-openspec-designer-guide-with-ui.html"));assert.ok(home.includes('href="learning.html"'));assert.equal((home.match(/class="mission-tab[ "]/g)||[]).length,3);});
test("supplemental pages retain return routes, canonical and inline content",()=>{for(const path of ["learning.html","claude-guide.html","codex-models.html","workflow.html","system-analysis.html"]){const html=read(path);assert.ok(html.includes('https://sodahsu.github.io/notes/'+path));assert.ok(!/<script[^>]+src\s*=\s*["'](?:https?:)?\/\//i.test(html));if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'));}const screens=claude.match(/src="\.\/claude-guide-assets\/screen-\d+\.png"/g)||[];assert.equal(new Set(screens).size,15);assert.equal(screens.length,16,"15 lesson figures plus the first-step figure");assert.match(claude,/<img id="guide-image-src" src="\.\/claude-guide-assets\/screen-02\.png"/);for(const id of ["guide","guide-next","guide-back","step-title","case-bundle","library","search"])assert.ok(claude.includes('id="'+id+'"'),id);assert.doesNotMatch(claude,/id="(?:guide-check|case-done|reset-progress|top-progress)"/);for(const section of ["models","effort","ultra","cost","dispatch","luna","luna-tasks","luna-effort","luna-fleet","luna-rules","sources"])assert.ok(codex.includes('id="'+section+'"'));assert.match(codex,/Ultra 不等於 Ultrafast/);assert.match(codex,/不是官方 benchmark/);});

test("shared palette, self-hosted font and unified introduction",()=>{
  for(const path of ["learning.html","claude-guide.html","index.html","guide.html","codex-models.html","luna-ultracode-guide.html","orca-openspec-designer-guide-with-ui.html","workflow.html","system-analysis.html","404.html"]){
    const html=read(path);
    const styles = [
      ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(([, css]) => css),
      ...[...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="(\.\/[^"?#]+)"/gi)]
        .map(([, href]) => readFileSync(join(dirname(pagePath(path)), href), "utf8")),
    ].join("\n");
    assert.match(html,/\bdata-page=/,path);
    {
      assert.match(styles,/#e4e4e2/i);assert.match(styles,/#111(?:111)?\b/i);assert.match(styles,/#ff4a1c/i);
      assert.match(styles,/--font-sans:\s*"?Notes Maple"?,\s*"?Noto Sans TC"?,\s*"?PingFang TC"?,\s*"?Microsoft JhengHei"?,\s*system-ui/);
      assert.match(styles,/--font-mono:\s*"?Notes Maple"?/);
      assert.match(styles,/@font-face\{font-family:"Notes Maple"[^}]*url\("\.\/fonts\//);
      assert.match(styles,/--default-font-family:\s*var\(--font-sans\)/);
      assert.match(styles,/--default-mono-font-family:\s*var\(--font-mono\)/);
      if (path === 'index.html') { assert.match(html,/<textarea id="missionPrompt" class="[^"]*\bfont-mono\b/); assert.match(styles,/\.font-mono\{[^}]*var\(--font-mono[,)]/); }
    }
    assert.doesNotMatch(html,/<link\b[^>]*rel="(?:stylesheet|preload|preconnect|dns-prefetch)"[^>]*href="(?:https?:)?\/\//i);assert.doesNotMatch(html,/<script[^>]+src\s*=\s*["'](?:https?:)?\/\//i);
    if(path!=="learning.html")assert.ok(html.includes('href="learning.html"'),path);
  }
  assert.match(stripSlotBoundaries(hub),/<h1[^>]*>AI 實務<wbr>學習中心<\/h1>/);assert.doesNotMatch(hub,/學習成果|第一次來，這樣開始|learning-intro/);assert.match(hub,/教材使用說明/);
  const readme=read("README.md");assert.match(readme,/^# AI Learning Hub/);assert.match(readme,/\n## 為什麼有這個網站\n/);assert.match(readme,/網頁的字體與程式都由本站提供。本站用 Google Analytics 統計瀏覽次數，會用 Cookie 分辨是不是同一位訪客，不會傳送你輸入的內容。/);assert.match(readme,/\]\(docs\/maintaining\.md\)/);
  // 字體與分支規範是維護者資訊，由 README 連到的維護文件承載。
  const docs=read("docs/maintaining.md");assert.match(docs,/Maple Mono/);assert.match(docs,/scripts\/make-fonts\.py/);assert.match(docs,/`dev`/);
});

// Every entry card explains a concrete task, its result, and the next action.
test("learning entry supports task-first reading and next actions",()=>{
  const cards=[...hub.matchAll(/<article class="topic-card[^"]*">([\s\S]*?)<\/article>/g)].map(m=>m[1]);
  assert.equal(cards.length,rows.filter(path=>!linkRows.includes(path)).length);
  const cardPaths=rows.filter(path=>!linkRows.includes(path));
  for(const [i,card] of cards.entries()){
    assert.match(card,/<p class="question[^"]*">[^<]+<\/p>/);
    assert.match(card,/<p class="audience[^"]*">適合：[^<]+<\/p>/);
    assert.ok(card.includes('href="'+cardPaths[i]+'"'),cardPaths[i]);
  }
  assert.match(spec,/HUB-08/);
});

test("model and orchestration guides provide a first-use example",()=>{
  assert.match(codex,/Codex 是 OpenAI 的<span[^>]*>寫程式 AI。<\/span>/);
  assert.match(codex,/可選模型依方案而異。<\/p>[\s\S]*現在試一次<\/h3><ol[^>]*><li>[^<]*\/model。還沒裝？<a[^>]*href="https:\/\/learn\.chatgpt\.com\/docs\/codex\/cli"[^>]*>看官方安裝說明 ↗<\/a><\/li><li>選 GPT-6\.1 Terra 和 Low。<\/li><li>[^<]*只改這個檔案[^<]*<\/li><li>打開 README，確認只多了那一句。<\/li><\/ol>[\s\S]*id="effort"/);
  assert.doesNotMatch(codex,/主代理/);
  assert.match(stripSlotBoundaries(hub),/<a[^>]*href="claude-guide\.html#guide"[^>]*>(<!--[^>]*-->)*<span[^>]*>第一次用 AI？<\/span><span[^>]*>先請 Claude 幫你寫一封信 →<\/span>/);
  assert.equal((hub.match(/<p class="what [^"]*">[^<]+<\/p>/g)||[]).length,rows.filter(path=>!linkRows.includes(path)).length);
  assert.match(codex,/第一次試用/);
});

test("Claude entrance and practice explain the first action and manual verification",()=>{
  assert.match(claude,/第一個練習/);
  assert.match(claude,/查看參考答案（可直接查看）/);
  assert.match(claude,/先看 Claude 的結果，再逐項核對。/);
  assert.match(claude,/依工作需要選學進階功能/);
});

test("topics and the worked example contain no completion tracking, storage, scoring, or gated answers",()=>{
  for(const path of rows){
    const html=read(fileOf(path));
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


test("Claude safety entrance preserves freely accessible teaching and states its boundaries",()=>{
  const section=claude.match(/<section[^>]*id="office-safety"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.ok(claude.indexOf(section)<claude.indexOf('id="guide"'));
  assert.ok(claude.includes('href="#office-safety"'));
  for(const id of ["office-safety-copy","office-safety-instructions","office-safety-download","office-safety-practice","office-safety-it"])assert.ok(section.includes('id="'+id+'"'),id);
  for(const phrase of ["不是強制阻擋","送出後收不回","只換姓名不算匿名","全部使用下列虛構情境文字","資料已進入 Anthropic 服務","行政","人資","財務","Manually approve","2026-12-23","機密資料仍要先在本機處理"])assert.ok(section.includes(phrase),phrase);
  // 兩種額度各自重設：用時間例子說明五小時額度何時回來
  assert.ok(claude.includes("例如：上午 09:00 開始使用，12:00 用完 5 小時額度，14:00 才會重設。"),"ch3 quota example");
  // 上傳前一定要知道的規則不能藏在收合區裡。
  const visible=section.replace(/<details\b[\s\S]*<\/details>/g,"").replace(/<[^>]+>/g,"");
  for(const phrase of [
    "不要貼、不要上傳圖中六種資料。送出後收不回。",
    "只用公司核准的帳號和服務。桌面版「設定 → 功能（或系統）→ 電腦控制」看得到就關掉。",
    "用公司資料要先取得核准，在自己的電腦拿掉姓名、證號、電話、帳號；只換姓名不算匿名。再查隱藏工作表、修訂紀錄、檔案屬性，和欄位合起來會不會認出人。",
    "人事、財務、稅務、法律的結果，要由負責的人覆核。",
  ])assert.ok(visible.includes(phrase),"visible: "+phrase);
  // 第一句只說「圖中六種資料」，所以六個詞要在圖上看得到，也要寫進替代文字。
  const shown=section.replace(/<details\b[\s\S]*<\/details>/g,"");
  const assertSecrets=markup=>{
    const picture=(markup.match(/<svg\b[\s\S]*?<\/svg>/g)??[]).find(svg=>svg.includes("不能貼、不能傳"))??"";
    const label=picture.match(/aria-label="([^"]*)"/)?.[1]??"";
    const words=[...picture.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(([,word])=>word.trim());
    for(const secret of ["個資","薪資","銀行帳號","密碼","正式帳冊","機密合約"]){
      assert.ok(words.includes(secret),"圖裡看得到："+secret);
      assert.ok(label.includes(secret),"替代文字："+secret);
    }
  };
  assertSecrets(shown);
  // 圖或替代文字少任何一個詞都要失敗
  for(const secret of ["個資","薪資","銀行帳號","密碼","正式帳冊","機密合約"]){
    assert.throws(()=>assertSecrets(shown.replace(new RegExp(">\\s*"+secret+"\\s*</text>"),"></text>")),new RegExp("圖裡看得到："+secret));
    assert.throws(()=>assertSecrets(shown.replace(/aria-label="[^"]*"/g,label=>label.replace(secret,""))),new RegExp("替代文字："+secret));
  }
  // 職務卡會越過安全區直接跳到練習，練習最上面要自己提醒一次。
  const practice=claude.slice(claude.indexOf('id="guide"'),claude.indexOf('id="guide-stages"'));
  assert.ok(practice.includes("只用公司核准的帳號和本頁的虛構資料，不要放真的公司資料。"));
  // 交辦的資料夾與權限，用到的那一步要看得到。
  const notes=claude.slice(claude.indexOf('id="cowork-notes"'),claude.indexOf('id="role-skill"'));
  for(const phrase of ["僅授權","父資料夾","手動核准","只是提醒，不是強制阻擋"])assert.ok(notes.includes(phrase),"practice: "+phrase);
  const ch8=claude.slice(claude.indexOf('id="ch8-s3"'),claude.indexOf('id="ch8-s4"'));
  for(const phrase of ["僅授權練習資料夾","手動（Manual）","只是提醒，不是強制阻擋"])assert.ok(ch8.includes(phrase),"ch8: "+phrase);
  for(const phrase of ["只選專用資料夾","手動（Manual）"])assert.ok(section.includes(phrase),"full settings: "+phrase);
  assert.match(section,/data-asset="office-safety"/);
  assert.doesNotMatch(section,/<input[^>]*type="checkbox"|<progress\b|<form\b/);
  assert.match(spec,/HUB-16/);
  assert.match(spec,/HUB-19/);
  assert.match(read("README.md"),/claude-guide\.html#office-safety/);
});

test("Claude first screen says what Claude is and what each role will get (HUB-33)",async()=>{
  const at=id=>claude.indexOf(' id="'+id+'"');
  const sequence=["start","office-safety","guide","compare","advanced","library","quiz-panel"].map(at);
  assert.ok(sequence.every((v,i)=>v>=0&&(i===0||v>sequence[i-1])),"page order "+sequence);
  // 章節 id 要在 <details> 本身，從連結進來才會展開。
  for(const id of ["compare","advanced","library","quiz-panel"])assert.match(claude,new RegExp('<details\\b[^>]*\\sid="'+id+'"'),id);
  const menu=claude.match(/<header class="lab-page-header[\s\S]*?<\/header>/)?.[0]??claude;
  const order=["#office-safety","#guide","#compare","#advanced","#library"].map(href=>menu.indexOf('href="'+href+'"'));
  assert.ok(order.every((at,i)=>at>=0&&(i===0||at>order[i-1])),"page menu order "+order);
  assert.ok(claude.includes("Claude 是聽得懂中文的 AI 助理，會寫信、整理表格、讀文件。"));
  assert.match(claude,/id="step-title"[^>]*>送出你的第一個提示詞</,"the first prompt is open on arrival");
  assert.match(claude,/先試一次/);
  assert.doesNotMatch(claude,/接著開始辦公應用教學|開始學習|上市優惠規則|完整圖解教學/);
  const {FIRST_PROMPTS}=await import("../src/pages/claude-guide/data.js");
  for(const [role,{cta,result}] of Object.entries(FIRST_PROMPTS)){
    const card=claude.match(new RegExp('data-start-role="'+role+'"[\\s\\S]*?</a>'))?.[0]??"";
    assert.equal(card.split(cta).length-1,2,role+" card states the outcome for narrow and wide screens");
    assert.ok(claude.includes("<p>"+result+"</p>"),role+" expected result without JavaScript");
  }
});

test("Office Safety download is a single safe ZIP skill and preserves original practice assets",async()=>{
  const {ASSETS:original}=await import("../src/pages/claude-guide/data.js");
  assert.equal(Object.keys(original).length,49);
  const {OFFICE_SAFETY_ASSET:asset}=await import("../src/pages/claude-guide/office-safety-asset.js");
  assert.equal(asset.name,"office-safety.zip");
  assert.equal(asset.mime,"application/zip");
  const zip=Buffer.from(asset.b64,"base64");
  assert.equal(zip.readUInt32LE(0),0x04034b50);
  assert.equal(zip.readUInt16LE(8),8,"deflate");
  const compressedSize=zip.readUInt32LE(18), uncompressedSize=zip.readUInt32LE(22);
  const filenameLength=zip.readUInt16LE(26),extraLength=zip.readUInt16LE(28);
  assert.equal(zip.subarray(30,30+filenameLength).toString("utf8"),"office-safety/SKILL.md");
  const start=30+filenameLength+extraLength;
  const payload=inflateRawSync(zip.subarray(start,start+compressedSize));
  assert.equal(payload.length,uncompressedSize);
  const skill=payload.toString("utf8");
  assert.match(skill,/^---\nname: office-safety\ndescription: [^\n]+\n---\n/);
  assert.match(skill,/不是 DLP/);
  assert.match(skill,/不能撤回已送出的文字或附件/);
  assert.match(skill,/不要要求上傳敏感資料/);
  for(const name of ["行政","人資","財務"])assert.ok(skill.includes(name));
  assert.doesNotMatch(skill,/https?:\/\/|<script\b|\b(?:curl|wget|powershell)\b/i);
  const end=zip.length-22;
  assert.equal(zip.readUInt32LE(end),0x06054b50);
  assert.equal(zip.readUInt16LE(end+8),1);
  assert.equal(zip.readUInt16LE(end+10),1);
  assert.equal(zip.readUInt16LE(end+20),0);
  const central=zip.readUInt32LE(end+16);
  assert.equal(central,start+compressedSize);
  assert.equal(zip.readUInt32LE(central),0x02014b50);
  assert.equal(zip.readUInt32LE(central+16),zip.readUInt32LE(14));
  const nameLength=zip.readUInt16LE(central+28);
  assert.equal(zip.subarray(central+46,central+46+nameLength).toString(),"office-safety/SKILL.md");
  assert.equal(central+zip.readUInt32LE(end+12),end);
});

test("HUB-03 HUB-13: keywords follow the topic cards and Codex states its check date and terms",()=>{
  assert.ok(hub.indexOf('id="keywords"')>hub.lastIndexOf('<article class="topic-card')&&hub.includes('<article class="topic-card'),'keyword index comes after the topic cards');
  assert.match(codex,/資料核對日 2026-12-22/);
  assert.match(spec,/資料核對日 2026-12-22/);
  assert.match(codex,/切版（把設計稿做成網頁）、畫面、介面操作、局部修正<\/td><td[^>]*><strong[^>]*>GPT-6\.1 Terra<\/strong>/);
  assert.match(codex,/UltraCode 是一種做法/);
  // 表格前的結論要和表格列出的模型、起步推理一致（SEO-08）。
  assert.match(codex,/寫功能和找錯誤用 GPT-6\.2 Sol（Medium）；切版用 Terra、資料整理用 Luna，都從 Low 起步。[\s\S]*?GPT-6\.2 Sol<\/strong>Medium[\s\S]*?GPT-6\.1 Terra<\/strong>Low 起步[\s\S]*?GPT-6 Luna<\/strong>Low 起步/);
  assert.match(hub,/從手上的工作，選一套教材開始。<\/span><span class="inline-block">免費閱讀，不用註冊。<\/span>/);
  assert.doesNotMatch(codex,/Commander/);assert.match(codex,/id="dispatch"[\s\S]*負責分派工作的 AI 用 GPT-6\.2 Sol · Medium；其他工作照<a[^>]*href="#models"/);
  assert.ok(codex.indexOf('Worker（接手子任務的子代理）')===codex.indexOf('Worker'),'first Worker is explained');
});

test("README、授權檔和每頁頁尾一致：文字和圖 CC BY 4.0、程式 MIT",()=>{
  const readme=read("README.md");assert.match(readme,/\]\(LICENSE\)/);assert.match(readme,/\]\(LICENSE-MIT\)/);assert.doesNotMatch(readme,/保留一切權利/);
  assert.match(read("LICENSE"),/^Attribution 4\.0 International/);assert.match(read("LICENSE-MIT"),/^MIT License/);
  const pages=["learning.html","index.html","orca-openspec-designer-guide-with-ui.html","guide.html","claude-guide.html","codex-models.html","luna-ultracode-guide.html","workflow.html","system-analysis.html","404.html"];
  for(const page of pages)assert.match(read(page).match(/<footer[\s\S]*?<\/footer>/)?.[0]??"",/<a\b[^>]*rel="license"/,page);
});
