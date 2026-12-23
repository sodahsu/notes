import assert from "node:assert/strict";
import { readFileSync } from "./helpers.mjs";
import { test } from "node:test";

const spec = readFileSync("SPEC.md", "utf8");
const orca = readFileSync("guide.html", "utf8");
const claude = readFileSync("claude-guide.html", "utf8");

// Pre-grouping anchors and headings are compatibility fixtures. New chapters
// get coverage through the contract tables without adding to these fixtures.
const orcaIds = `why journey tutorialLab tutorial-pm-sa tutorial-design tutorial-engineering tutorialPanel
tutorialCaseLabel tutorialSummary tutorialStepIndex tutorialStepTitle tutorialInput tutorialAction
tutorialOutput tutorialReview tutorialPrompt tutorialCopy tutorialCopyStatus tutorialPrev
tutorialNext tutorialData crossroles role-pm role-po role-sa role-ux role-frontdesign role-frontend
role-backend role-qa role-security role-devops role-support role-lead teamwork quickstart planning
openspec designer frontend problems problemNav problemPanel problemKicker problemTitle
problemFeature problemPlain problemEngineer problemLocation problemMedia problemSteps
problemOpenSpec problemPrompt problemVerify orchestration watchdog safety mobile reference`.split(/\s+/);
const originalSubtitles = new Map([
  ["why", "什麼時候值得使用 Orca？"],
  ["journey", "從需求、畫面到程式：三個實際工作案例"],
  ["crossroles", "先選你要完成的工作，不必先學完整個 Orca"],
  ["teamwork", "每一棒都有負責人、交付物與驗收證據"],
  ["quickstart", "裝好 Orca、準備一個練習專案，就能做第一個任務"],
  ["planning", "先把問題與驗收寫清楚，再決定要不要派 AI"],
  ["openspec", "Orca 帶 AI 做事，OpenSpec 記下該做成什麼"],
  ["designer", "不用先變工程師，先學會「指、看、改、驗」"],
  ["frontend", "每天照這個順序做"],
  ["problems", "我現在遇到這個問題，要用哪個 Orca 功能？"],
  ["orchestration", "不只同時開很多 AI，還要知道每個 AI 在做什麼、誰負責"],
  ["watchdog", "不要只知道 AI 在跑；要知道它是否還活著、是否卡住，以及如何安全恢復"],
  ["safety", "先確認 AI 能做什麼，再決定放手到什麼程度"],
  ["mobile", "先判斷你要測哪一種手機情境"],
  ["reference", "看到術語不用怕，先翻成白話"],
]);
// g、w、sh 是已刪除的隱藏插畫內部漸層／濾鏡 id，沒有對外錨點用途，故不列入。
const claudeIds = `main top guide guide-title guide-stages guide-card guide-kicker step-title step-desc
guide-body roles role-intro practice case-role case-title practice-download case-downloads
case-bundle case-select case-recommend cowork-notes role-skill role-schedule practice-prompt
mode-help role-prompt practice-check role-checks case-answer expected-answer case-errors role-risk
guide-instructions guide-visual guide-image guide-image-src guide-image-caption guide-prompt
guide-prompt-text guide-back guide-next guide-help guide-help-text guide-reference advanced
advanced-grid library compare lessons search case-search-results case-results-list expand collapse
empty ch1 ch2 ch3 ch4 ch5 ch6 ch7 ch8 ch9 ch10 skill-downloads ch11 ch12 ch13 ch14 ch15 ch16
quiz-panel quiz quiz-form quiz-result toast image-dialog image-dialog-title close-image zoomed-image
guide-role-risk guide-verify-first`.split(/\s+/);

function contract(name) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  assert.ok(spec.includes(start) && spec.includes(end), `missing ${name}`);
  const rows = spec.split(start)[1].split(end)[0].trim().split("\n").slice(2)
    .map(line => line.split("|").slice(1, -1).map(cell => cell.trim()));
  assert.ok(rows.length, `empty ${name}`);
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length, `duplicate IDs in ${name}`);
  return rows;
}

function nav(html, className) {
  const match = html.match(new RegExp(`<nav[^>]*class="(?:[^"]* )?${className}(?: [^"]*)?"[^>]*>[\\s\\S]*?</nav>`));
  assert.ok(match, `missing nav.${className}`);
  return match[0];
}

function links(html) {
  return [...html.matchAll(/<a\b[^>]*href="#([^"]+)"[^>]*>(.*?)<\/a>/g)]
    .map(([, id, label]) => [id, label]);
}

function groupedLinks(html, groupClass) {
  const pattern = new RegExp(`<div class="${groupClass}(?: [^"]*)?">\\s*<p[^>]*>([^<]+)</p>([\\s\\S]*?)</div>`, "g");
  const groups = [...html.matchAll(pattern)];
  const rows = groups.flatMap(([, group, content]) =>
    links(content).map(([id, label]) => [id, group, label]));
  assert.equal(new Set(groups.map(([, group]) => group)).size, groups.length, "duplicate group title");
  assert.equal(links(html).length, rows.length, "index link outside a group");
  assert.ok(groups.every(([, , content]) => links(content).length > 0), "empty group");
  return rows;
}

const orcaContract = contract("chapter-group-contract");
const claudeContract = contract("claude-chapter-group-contract");
const sectionIds = contract("page-section-contract").map(([id]) => id);

test("Orca chapter index covers the section contract in DOM order within each group", () => {
  const toc = nav(orca, "chapter-toc");
  assert.match(toc, /aria-label="本頁目錄"/);
  // 預設展開：本頁目錄是唯一章節導覽，無 JavaScript 時桌機也要看得到；窄螢幕由腳本收合（HUB-12）
  assert.match(toc, /<details class="lab-accordion" open(?:="")?>\s*<summary>本頁目錄<\/summary>/);
  const heroStart = orca.indexOf('data-hero-band');
  assert.ok(heroStart >= 0, "missing Orca hero");
  const heroEnd = orca.indexOf("</section>", heroStart);
  assert.ok(orca.indexOf(toc) > heroEnd && orca.indexOf(toc) < orca.indexOf(`<section id="${sectionIds[0]}"`),
    "chapter index belongs between the hero and first chapter");
  assert.deepEqual(orcaContract.map(([id]) => id).sort(), [...sectionIds].sort(), "chapter assignment");
  const groups = Map.groupBy(orcaContract, ([, group]) => group);
  const expected = [...groups.values()].flatMap(rows =>
    rows.toSorted(([left], [right]) => sectionIds.indexOf(left) - sectionIds.indexOf(right)));
  assert.deepEqual(groupedLinks(toc, "chapter-toc-group"), expected);
  // 章首不放編號（HUB-12），編號只在目錄，仍須依章節順序 01–15
  assert.deepEqual([...toc.matchAll(/data-n="(\d+)"/g)].map(([, n]) => n), sectionIds.map((_, i) => String(i + 1).padStart(2, "0")));
});

test("Orca headings and quick links use contract labels and use plain-language subtitles", () => {
  const headings = new Map([...orca.matchAll(
    /<section id="([^"]+)" class="section(?: [^"]*)?">\s*<div[^>]*>(?:\s|<!--.?-->)*<div[^>]*>\s*<div>[\s\S]*?<h2[^>]*>([^<]+)<\/h2>[\s\S]*?<p class="chapter-subtitle(?: [^"]*)?">([^<]+)<\/p>/g,
  )].map(([, id, heading, subtitle]) => [id, { heading, subtitle }]));
  for (const [id, , label] of orcaContract) {
    assert.ok([...label.replace(/\s/g, "")].length <= 10, `#${id} short label exceeds ten characters`);
    assert.equal(headings.get(id)?.heading, label, `#${id} short label`);
  }
  for (const [id, subtitle] of originalSubtitles) {
    assert.equal(headings.get(id)?.subtitle, subtitle, `#${id} original subtitle`);
  }

  const quickLinks = nav(orca, "chapter-quick-links");
  const lookupGroup = orcaContract.find(([id]) => id === "reference")[1];
  assert.ok(quickLinks.includes(`aria-label="${lookupGroup}"`));
  assert.deepEqual(links(quickLinks), orcaContract.filter(([, group]) => group === lookupGroup)
    .map(([id, , label]) => [id, label]));
  assert.ok(orca.indexOf(quickLinks) > orca.lastIndexOf("</section>"), "quick links belong below the chapters");
});

test("Orca chapter index is the only chapter navigation (HUB-21)", () => {
  assert.doesNotMatch(orca, /<nav[^>]*class="(?:[^"]* )?topnav[ "]/, "duplicate quick navigation must stay removed");
  const sectionNavs = [...orca.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)].map(([html]) => html)
    .filter(html => links(html).filter(([id]) => sectionIds.includes(id)).length >= 5);
  assert.equal(sectionNavs.length, 1, "one navigation lists the chapters");
  assert.match(sectionNavs[0], /class="chapter-toc/);
});

test("Claude index groups exactly the reference lessons and retains their anchor targets", () => {
  const toc = nav(claude, "chapter-nav");
  const expected = [...Map.groupBy(claudeContract, ([, group]) => group).values()].flat();
  assert.deepEqual(groupedLinks(toc, "chapter-nav-group").map(([id, group]) => [id, group]), expected);
  const lessonIds = [...claude.matchAll(/<details class="[^"]*\blesson\b[^"]*"[^>]*\sid="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(claudeContract.map(([id]) => id).sort(), lessonIds.sort(), "lesson assignment");
  for (const [id] of claudeContract) {
    assert.ok(toc.includes(`data-chapter="${id}" href="#${id}"`), `#${id} filter lookup`);
  }
});

test("Both pages preserve existing IDs and the Orca section order", () => {
  for (const [page, html, originalIds] of [["Orca", orca, orcaIds], ["Claude", claude, claudeIds]]) {
    const ids = [...html.matchAll(/<[a-z][^<>]*?\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, `${page} duplicate IDs`);
    for (const id of originalIds) {
      assert.ok(ids.includes(id), `${page} lost #${id}`);
    }
  }
  assert.deepEqual([...orca.matchAll(/<section\b[^>]*\sid="([^"]+)"/g)].map(([, id]) => id), sectionIds);
});

test("Claude compare row starts closed and opens with no second fold (HUB-21)", () => {
  const start = claude.indexOf('id="compare"');
  const open = claude.slice(claude.lastIndexOf("<", start), claude.indexOf(">", start) + 1);
  assert.match(open, /^<details\b/, "#compare is the chapter row itself");
  assert.doesNotMatch(open, /\sopen\b/, "#compare is closed by default");
  const row = claude.slice(start, claude.lastIndexOf("<details", claude.indexOf('id="advanced"')));
  assert.doesNotMatch(row, /<details\b/, "nothing inside is folded again");
  assert.match(row, /<summary\b[^>]*><!--\[--><h2\b[\s\S]*?<\/h2>\s*一問一答用提問；檔案多、步驟多用交辦/);
  const table = row.indexOf('id="compare-table"');
  assert.ok(table > -1 && row.indexOf("compare-grid") > table, "both cards are in #compare-table");
  const rule = row.indexOf('class="flow-map"');
  assert.ok(rule > -1 && rule < table, "selection diagram comes before the table");
  for (const phrase of ["一問一答", "直接提問", "檔案多、步驟多", "交辦整件工作", "要寫程式", "交給 IT 評估 Claude Code"]) {
    assert.ok(row.slice(rule, table).includes(phrase), phrase);
  }
  assert.ok(row.indexOf('class="callout"') < table, "Cowork lesson link stays above the table");
});

test("Claude chapter index runs 01–16 in order and its groups match each chapter's difficulty (HUB-12)", () => {
  const ids = [...nav(claude, "chapter-nav").matchAll(/data-chapter="(ch\d+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids, Array.from({ length: 16 }, (_, i) => `ch${i + 1}`));
  for (const [id, group] of claudeContract) {
    assert.match(claude, new RegExp(`data-stage="${group}" id="${id}"`), `#${id} group must equal its stage label`);
  }
});
