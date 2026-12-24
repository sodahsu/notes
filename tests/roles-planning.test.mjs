import assert from "node:assert/strict";
import { readFileSync } from "./helpers.mjs";
import { test } from "node:test";

const pages = ["guide.html"];
const spec = readFileSync("SPEC.md", "utf8");
const agents = readFileSync("AGENTS.md", "utf8");
const readme = readFileSync("README.md", "utf8");
const prTemplate = readFileSync(".github/pull_request_template.md", "utf8");

function contractIds(name, pattern) {
  const startTag = "<!-- " + name + ":start -->";
  const endTag = "<!-- " + name + ":end -->";
  const start = spec.indexOf(startTag);
  const end = spec.indexOf(endTag, start);
  assert.ok(start >= 0 && end > start, "missing spec contract: " + name);
  const block = spec.slice(start + startTag.length, end);
  const ids = block.split("\n").map(line => line.split("|")[1]?.trim())
    .filter(value => value && pattern.test(value));
  assert.ok(ids.length > 0, "empty contract: " + name);
  assert.equal(new Set(ids).size, ids.length, name + " IDs duplicated in SPEC.md");
  return ids;
}
const navigation = contractIds("chapter-group-contract", /^(?!id$)[a-z][a-z0-9-]*$/);
const sections = contractIds("page-section-contract", /^(?!id$)[a-z][a-z0-9-]*$/);
const roles = contractIds("role-contract", /^role-[a-z0-9-]+$/);
const problemCases = contractIds("problem-case-contract", /^(?!id$)[a-z][a-z0-9-]*$/);

test("Short landing and its legacy alias remain byte-identical", () => {
  assert.equal(readFileSync("dist/index.html", "utf8"), readFileSync("dist/orca-openspec-designer-guide-with-ui.html", "utf8"));
});

test("SPEC defines a user-first journey and all supported entry paths", () => {
  assert.ok(navigation.includes("journey"), "actual-work examples must be a primary entry");
  assert.ok(sections.includes("journey"));
  assert.ok(roles.includes("role-pm") && roles.includes("role-sa"));
  assert.ok(roles.includes("role-frontdesign") && roles.includes("role-security"));
  assert.ok(roles.includes("role-devops") && roles.includes("role-support"));
  assert.ok(problemCases.includes("worker-watch"));
});

for (const page of pages) {
  test(page + ": primary navigation and all page sections match SPEC.md", () => {
    const html = readFileSync(page, "utf8");
    const pageIds = [...html.matchAll(/<(?:section|details)\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]).filter(id => sections.includes(id));
    assert.deepEqual(pageIds, navigation, "chapter list does not match SPEC.md");
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, "duplicate IDs on page");
    const allAnchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
    for (const id of allAnchors) assert.ok(ids.includes(id), "broken anchor: #" + id);
    assert.deepEqual(pageIds, sections, "page section order does not match SPEC.md");
    for (const section of sections) {
      assert.ok(allAnchors.includes(section), "page section must be reachable from a link: #" + section);
    }
  });

  test(page + ": user-first hero and practical task examples are present", () => {
    const html = readFileSync(page, "utf8");
    const hero = html.slice(html.indexOf('<main'), html.indexOf('id="chapter-toc"'));
    const headings = [...hero.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(headings.length, 1, "hero needs one main heading");
    assert.ok(headings[0][1].replace(/<[^>]*>/g, "").trim(), "hero heading must be readable text");
    // HUB-12：章節列本身就是目錄，hero 只留第一個任務一個行動
    assert.deepEqual([...hero.matchAll(/href="#([^"]+)"/g)].map(m => m[1]), ["quickstart"]);
    assert.ok(hero.includes("Orca 讓多個 AI 助手分頭做事，再由你檢查。它不是 AI 模型，也不是專案管理工具。"));
    assert.doesNotMatch(hero, /先說清楚/);
    // HUB-22：手冊 hero 不重複價值說明卡（同樣三個成果在 #journey 以完整案例呈現），主要行動是第一個任務
    for (const label of ["把需求變清楚", "把畫面做出來", "讓 AI 工作可管理"]) {
      assert.ok(!hero.includes(label), "hero must not repeat the value cards: " + label);
    }
    assert.match(hero, /data-hero-band[^>]*>[\s\S]*?<a href="#quickstart"/, "primary hero action starts the first task");
    const journeyStart = html.indexOf('id="journey"');
    const journeyEnd = html.indexOf('id="crossroles"', journeyStart);
    const journey = html.slice(journeyStart, journeyEnd);
    for (const label of ["PM／SA", "UX／Design", "Engineering", "成果：", "適合：", "LEVEL 1", "LEVEL 2", "LEVEL 3", "LEVEL 4"]) {
      assert.ok(journey.includes(label), "journey missing: " + label);
    }
    assert.ok(journey.includes('href="#role-sa"'));
    assert.ok(journey.includes('href="#role-ux"'));
    assert.ok(journey.includes('href="#orchestration"'));
  });

  test(page + ": quickstart separates document work from code work", () => {
    const html = readFileSync(page, "utf8");
    const start = html.indexOf('<section id="quickstart"');
    const end = html.indexOf("</section>", start);
    const quickstart = html.slice(start, end);
    // 文件分流在第一行，直接連到 PM／SA 提示詞；改畫面或程式走工作樹
    assert.match(quickstart, /只整理文件、不改檔案？不用開工作樹，直接用 <a[^>]*href="#role-pm"[\s\S]*?href="#role-sa"/);
    for (const label of ["只整理文件：", "改畫面或程式：", "開工作樹", "開一個功能 Worktree"]) {
      assert.ok(quickstart.includes(label), "quickstart missing: " + label);
    }
    for (const href of ["https://orca.dev/download", "https://code.claude.com/docs/zh-TW/quickstart", "https://learn.chatgpt.com/docs/codex/cli"]) {
      assert.ok(quickstart.includes('href="' + href + '"'), "install link missing: " + href);
    }
    assert.doesNotMatch(html, /developers\.openai\.com\/codex\/cli|agent-statuses\.jpg/, "moved or missing URLs");
  });

  test(page + ": every contracted role has a scenario, prompt and human reviewer", () => {
    const html = readFileSync(page, "utf8");
    const blocks = [...html.matchAll(/<details class="lab-accordion" id="(role-[^"]+)">([\s\S]*?)<\/details>/g)];
    assert.deepEqual(blocks.map(m => m[1]), roles, "role detail IDs and order must match SPEC.md");
    for (const [, id, content] of blocks) {
      assert.match(content, /<summary>[\s\S]*?<\/summary>/, id + " missing summary");
      for (const label of ["輸入", "交付", "人工驗收"]) {
        assert.ok(content.includes(label), id + " missing: " + label);
      }
      assert.match(content, /<pre class="code">[\s\S]*?<\/pre>/, id + " missing reusable prompt");
    }
    // 職能收合區本身就是入口，不再另列第二份索引；其他章節的職能捷徑必須指到存在的職能
    const shortcuts = [...html.matchAll(/<a class="role-jump[^"]*" href="#(role-[^"]+)"/g)].map(m => m[1]);
    assert.ok(shortcuts.length >= 2);
    for (const id of shortcuts) assert.ok(roles.includes(id), "shortcut to unknown role: " + id);
    for (const fact of ["不讓 AI 自行承諾時程", "Mock、API 整合", "共用元件與工程品質", "資料最小化與供應商資料處理界線", "維運交接"]) {
      assert.ok(html.includes(fact), "role responsibility lost: " + fact);
    }
  });

  test(page + ": current Orca orchestration and safe dispatch boundaries remain visible", () => {
    const html = readFileSync(page, "utf8");
    for (const label of ["模型中立的協調者", "禁止雙重派工", "Orca Task 不等於 Git Task",
      "先確認 Codex 的 hooks 來自你信任的來源", "不要略過 hooks 硬啟動", "查不到就先不派新工作", "不能合併計算",
      "consumer_fenced", "outcome_unknown",
      "不得直接 release、stop 或 retry"]) {
      assert.ok(html.includes(label), page + " missing current Orca guidance: " + label);
    }
    // 站主自己的腳本與內部單號只屬於維護端，公開手冊只寫通用原則
    assert.doesNotMatch(html, /Ai-agent|scripts\/orca|quota[- ]pacer|dispatch-workers|verified\.sh|#1516|#1539/i);
    assert.match(spec, /PLAN-07[\s\S]*?外部 dispatcher/);
    assert.match(spec, /FLOW-05[\s\S]*?Git branch/);
    assert.match(spec, /FLOW-06[\s\S]*?Hook Trust Preflight/);
    assert.match(spec, /WATCH-10[\s\S]*?consumer_fenced/);
    assert.match(spec, /WATCH-11[\s\S]*?outcome_unknown/);
    assert.match(spec, /SAFE-06[\s\S]*?fail closed/);
  });

  test(page + ": watchdog retry example never bare-launches Codex or defaults to the current worktree", () => {
    const html = readFileSync(page, "utf8");
    const retry = [...html.matchAll(/<pre class="code">([\s\S]*?)<\/pre>/g)]
      .map(m => m[1].replaceAll("&quot;", '"')).filter(code => code.includes("--retry-of"));
    assert.equal(retry.length, 1, "expected exactly one retry example");
    assert.doesNotMatch(retry[0], /--worktree\s+current\b/);
    assert.doesNotMatch(retry[0], /--agent[\s=]+codex\b/);
    assert.match(retry[0], /--task &lt;taskId&gt; --retry-of &lt;dispatchId&gt;/);
    assert.match(retry[0], /--worktree "id:&lt;repo-id&gt;::&lt;worktree-path&gt;"/);
  });

  test(page + ": UI-first Orca onboarding reflects current desktop workflow", () => {
    const html = readFileSync(page, "utf8");
    for (const label of ["Agents Feed", "Annotate AI Diff", "Activity Center", "Structured Chat", "手機新 Home"]) {
      assert.ok(html.includes(label), page + " missing current UI workflow: " + label);
    }
    // 第一個任務與練習在「第一次開始」做得完，多 Agent 章只留連回去的一行
    const quickstart = html.slice(html.indexOf('<section id="quickstart"'), html.indexOf('id="journey"'));
    // 第一個任務之前先教 Git 與工作樹，且不收合
    const lessonAt = quickstart.indexOf('id="git-worktree"');
    const taskAt = quickstart.indexOf('id="orca-ui-first-loop"');
    assert.ok(lessonAt > -1 && lessonAt < taskAt, "Git lesson comes before the first task");
    const lesson = quickstart.slice(lessonAt, taskAt);
    assert.doesNotMatch(lesson, /<details/, "Git lesson is not folded");
    assert.doesNotMatch(quickstart.slice(0, lessonAt), /<details(?![\s\S]*<\/details>)/, "Git lesson is not inside a fold");
    for (const label of ["先懂兩個詞：Git 和工作樹", "把版本存下來（Commit），改壞了能回到存過的那一版。沒存的可能救不回。",
      "每個 AI 一個獨立資料夾，各改各的。同一份檔案不要交給兩個 AI，合併時會衝突。", "工作樹擋不住 AI 碰到電腦裡的其他資料。", 'href="#safety"']) {
      assert.ok(lesson.includes(label), "Git lesson missing: " + label);
    }
    // 名詞速查查得到分支、修改對照、存檔、合併，Git 與工作樹同一套說法
    const reference = html.slice(html.indexOf('id="reference"'));
    for (const label of ["把版本存下來（Commit），改壞了能回到存過的那一版。沒存的可能救不回。", "每個 AI 一個獨立資料夾，各改各的。同一份檔案不要交給兩個 AI，合併時會衝突。",
      "分支（Branch）", "修改對照（Diff）", "存檔（Commit）", "合併（Merge）"]) {
      assert.ok(reference.includes(label), "glossary missing: " + label);
    }
    assert.doesNotMatch(html, /記下每一次修改/, "only saved versions can be restored");
    // 第一個任務不收合：在第一個收合區之外看得到步驟、提示詞與成功判斷
    const task = quickstart.slice(quickstart.indexOf('id="orca-ui-first-loop"'), quickstart.indexOf("<details", quickstart.indexOf('id="orca-ui-first-loop"')));
    for (const label of ["第一個任務：請 AI 幫專案寫一段說明（15–20 分鐘）", "Add Repo", "orca-ui-practice", "Manual 或 Ask（會先問你）",
      "裡面不能有密碼、金鑰、個資、客戶資料，也不能是正在使用的系統。",
      "只在 README 新增一個小節，說明這個專案的用途。不要安裝套件、不要執行部署、不要修改其他檔案。",
      "改到別的檔案就不要存，請它還原。", "AI 說完成不算，你看過才算。部署、刪除、付款、對外寄送，都要由人核准。"]) {
      assert.ok(task.includes(label), "first task must stay visible: " + label);
    }
    for (const label of ["每一步的細節與進階用法", "Workspace Launcher", "origin/dev", "CLI 適合需要完整終端控制", "三個介面位置先記住",
      "不是即時執行看板", "確認無未提交成果後才清理", "不需要 Push、開 PR 或部署", "放回原本的版本叫合併（Merge），第一次不用做",
      "合併時會衝突，要由人決定留哪一個", "不滿意可以在那一行留言"]) {
      assert.ok(quickstart.includes(label), "quickstart lost a first-task fact: " + label);
    }
    const orchestration = html.slice(html.indexOf('id="orchestration"'), html.indexOf('id="safety"'));
    assert.match(orchestration, /href="#orca-ui-first-loop"/);
    assert.match(spec, /PLAN-09[\s\S]*?UI-first/);
    assert.match(spec, /PLAN-10[\s\S]*?Activity Center/);
  });

  test(page + ": Orca visual guide includes sourced screenshots and a safe beginner exercise", () => {
    const html = readFileSync(page, "utf8");
    const start = html.indexOf('id="orca-ui-visual-guide"');
    const end = html.indexOf("</details>", start);
    const section = html.slice(start, end);
    for (const src of [
      "https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg",
      "https://media.orca.dev/docs/posters/default-agent-opening.jpg",
      "https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/chat-or-terminal.poster.jpg",
      "https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/annotate-ai-diffs.poster.jpg",
      "https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall/mobile-companion-app-showcase.jpg"
    ]) assert.ok(section.includes(src), "missing official Orca screenshot: " + src);
    assert.equal((section.match(/<img\b/g) || []).length, 5, "five sourced official images expected");
    assert.equal((section.match(/alt="/g) || []).length, 5, "every image needs alt text");
    assert.equal((section.match(/<figcaption>/g) || []).length, 5, "every image needs a caption");
    assert.equal((section.match(/<\/figcaption>/g) || []).length, 5, "every image caption must close");
    for (const label of ["Agents Feed", "Activity Center", "Structured Chat", "新版手機 Home", "固定版本", "Manual／Auto／Yolo", "v1.4.316", "Cmd+F", "Unreads", "Select", "popover"]) {
      assert.ok(section.includes(label), "visual guide missing: " + label);
    }
    for (const caption of section.match(/<figcaption>[\s\S]*?<\/figcaption>/g)) {
      assert.match(caption, /來源：<a href="https:/, "caption needs its source");
      const words = caption.replace(/<[^>]+>|\s/g, "").length;
      assert.ok(words <= 140, "caption too long: " + words);
    }
    assert.ok((section.match(/Full access/g) || []).length >= 2, "both full-access pictures need the warning");
    assert.ok(section.includes("2026-12-24 取用"), "image access date missing");
    assert.ok(section.includes("舊版手機 Home"), "old phone image must be labelled as old");
    assert.ok(html.includes("畫面對不上或按了沒反應"), "UI failure fallback missing");
    // 下列說明寫在同一收合區的「新版功能」清單。
    for (const label of ["Threads view", "Agent Launcher", "需同時啟用 Settings → Experimental 的 App rail 與 Activity Center", "New folder"]) {
      assert.ok(html.includes(label), "chapter missing: " + label);
    }
    assert.match(spec, /HUB-26[\s\S]*?官方介面圖/);
  });

  test(page + ": watchdog product boundaries remain visible", () => {
    const html = readFileSync(page, "utf8");
    for (const label of ["Worker Heartbeat", "Agent Dashboard", "Mobile Heartbeat",
      "Runtime Supervisor", "Healthy", "Slow", "Stale", "Failed", "Blocked",
      "worker-show", "worker-read", "worker-stop", "--retry-of", "check --run",
      "preamble 明確要求時", "不是個別 Worker", "沒有承諾"]) {
      assert.ok(html.includes(label), page + " missing guidance: " + label);
    }
    assert.ok(html.includes('href="https://orca.dev/docs/cli/orchestration"'));
    assert.ok(html.includes('href="https://orca.dev/docs/remote-servers"'));
    assert.match(readFileSync('src/client.js', 'utf8'), /closest\('details'\)/, "deep link opening regression");
    assert.ok(readFileSync('src/pages/guide/Content.vue', 'utf8').includes('role-jump[href^='), "role jump opening regression");
  });
}

test("Watchdog capability boundaries are explicit in SPEC.md", () => {
  assert.match(spec, /WATCH-01[\s\S]*?沒有承諾/);
  assert.match(spec, /WATCH-03[\s\S]*?不是 Worker heartbeat/);
  assert.match(spec, /WATCH-06[\s\S]*?不可描述為個別 Worker/);
  assert.match(spec, /WATCH-07[\s\S]*?不是業務交付狀態/);
});

test("Spec synchronization policy is documented for future changes", () => {
  assert.match(spec, /同一 PR/);
  assert.match(spec, /openspec\/changes\//);
  assert.match(spec, /openspec\/specs\//);
  assert.match(agents, /同步修改規格/);
  assert.match(readme, /SPEC\.md/);
  assert.match(prTemplate, /規格同步檢查/);
});
