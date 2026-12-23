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
    const navStart = html.indexOf('<nav class="chapter-toc');
    const navEnd = html.indexOf("</nav>", navStart);
    assert.ok(navStart >= 0 && navEnd > navStart, "chapter navigation missing");
    const topNav = html.slice(navStart, navEnd);
    const navLinks = [...topNav.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(navLinks, navigation, "chapter index does not match SPEC.md");
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, "duplicate IDs on page");
    const allAnchors = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
    for (const id of allAnchors) assert.ok(ids.includes(id), "broken anchor: #" + id);
    const pageIds = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(pageIds, sections, "page section order does not match SPEC.md");
    for (const section of sections) {
      assert.ok(allAnchors.includes(section), "page section must be reachable from a link: #" + section);
    }
  });

  test(page + ": user-first hero and practical task examples are present", () => {
    const html = readFileSync(page, "utf8");
    const hero = html.slice(html.indexOf('<main'), html.indexOf('<nav class="chapter-toc'));
    const headings = [...hero.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(headings.length, 1, "hero needs one main heading");
    assert.ok(headings[0][1].replace(/<[^>]*>/g, "").trim(), "hero heading must be readable text");
    for (const target of ["quickstart", "crossroles", "journey", "problems"]) {
      assert.ok(hero.includes('href="#' + target + '"'), "hero missing first action: #" + target);
    }
    // HUB-22：依角色進入改由「依職能找用法」一個按鈕帶到 12 種職能，不在 hero 另列 4 張角色卡
    assert.doesNotMatch(hero, /href="#role-/, "hero must not duplicate the role chapter");
    // HUB-22：手冊 hero 不重複價值說明卡（同樣三個成果在 #journey 以完整案例呈現），主要行動是第一個任務
    for (const label of ["把需求變清楚", "把畫面做出來", "讓 AI 工作可管理"]) {
      assert.ok(!hero.includes(label), "hero must not repeat the value cards: " + label);
    }
    assert.match(hero, /data-hero-band[^>]*>[\s\S]*?<a href="#quickstart"/, "primary hero action starts the first task");
    const journeyStart = html.indexOf('<section id="journey"');
    const journeyEnd = html.indexOf('<section id="crossroles"', journeyStart);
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
    assert.ok(quickstart.includes("路線 A · PM／PO（業務負責人）／SA（系統分析）"));
    assert.ok(quickstart.includes("路線 B · 設計與開發"));
    assert.ok(quickstart.includes("這條路徑不需要工作樹（Worktree，這份工作專用的獨立資料夾）"));
    assert.ok(quickstart.includes("開工作樹"));
    assert.ok(quickstart.includes("開一個功能 Worktree"));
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
    const quickstart = html.slice(html.indexOf('<section id="quickstart"'), html.indexOf('<section id="journey"'));
    // 第一個任務之前先教 Git 與工作樹，且不收合
    const lessonAt = quickstart.indexOf('id="git-worktree"');
    const taskAt = quickstart.indexOf('id="orca-ui-first-loop"');
    assert.ok(lessonAt > -1 && lessonAt < taskAt, "Git lesson comes before the first task");
    const lesson = quickstart.slice(lessonAt, taskAt);
    assert.doesNotMatch(lesson, /<details/, "Git lesson is not folded");
    assert.doesNotMatch(quickstart.slice(0, lessonAt), /<details(?![\s\S]*<\/details>)/, "Git lesson is not inside a fold");
    for (const label of ["先懂兩件事：Git 和工作樹", "幫專案記下每一次修改的工具。看得到改了什麼，改壞了也能回到之前存下的版本。",
      "同一個專案，多開一個獨立的資料夾。每個 AI 在自己的資料夾裡改，不會互相蓋掉。", "分支（Branch）", "修改對照（Diff）", "存檔（Commit）", "合併（Merge）",
      "工作樹不是保護措施。", "擋不住 AI 碰到電腦裡的其他資料", "合併時會衝突，要由人決定留哪一個", 'href="#safety"']) {
      assert.ok(lesson.includes(label), "Git lesson missing: " + label);
    }
    // 第一個任務不收合：在第一個收合區之外看得到步驟、提示詞與成功判斷
    const task = quickstart.slice(quickstart.indexOf('id="orca-ui-first-loop"'), quickstart.indexOf("<details", quickstart.indexOf('id="orca-ui-first-loop"')));
    for (const label of ["第一個任務：請 AI 幫測試專案寫一段說明（15–20 分鐘）", "Add Repo", "orca-ui-practice", "Manual／Ask",
      "只在 README 新增一個小節，說明這個專案的用途。不要安裝套件、不要執行部署、不要修改其他檔案。",
      "第一次不用上傳，也不用部署", "AI 說完成不算完成"]) {
      assert.ok(task.includes(label), "first task must stay visible: " + label);
    }
    for (const label of ["每一步的細節", "Workspace Launcher", "不要用正式專案或含客戶資料的資料夾", "origin/dev",
      "CLI 適合需要完整終端控制", "三個介面位置先記住", "不是即時執行看板", "確認無未提交成果後才清理", "不需要 Push、開 PR 或部署"]) {
      assert.ok(quickstart.includes(label), "quickstart lost a first-task fact: " + label);
    }
    const orchestration = html.slice(html.indexOf('<section id="orchestration"'), html.indexOf('<section id="safety"'));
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
    assert.ok(readFileSync('src/pages/guide/Content.vue', 'utf8').includes('function updateNav()'), "navigation state regression");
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
