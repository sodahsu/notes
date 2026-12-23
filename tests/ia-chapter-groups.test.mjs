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

// 章節列就是目錄（HUB-12）：依 DOM 順序讀出組別小標與每一章
const chapterList = orca.slice(orca.indexOf('id="chapter-toc"'), orca.indexOf("<aside"));
const chapters = [];
let currentGroup;
for (const [, group, tag, attrs] of chapterList.matchAll(/<p class="chapter-group">([^<]+)<\/p>|<(details|section)\b([^>]*\bid="[^"]+"[^>]*)>/g)) {
  if (group) { currentGroup = group; continue; }
  const id = attrs.match(/\bid="([^"]+)"/)[1];
  if (sectionIds.includes(id)) chapters.push({ id, group: currentGroup, tag, attrs });
}

test("Orca chapter rows cover the section contract in order, grouped, with #chapter-toc around them", () => {
  assert.ok(orca.includes('id="chapter-toc"'), "missing #chapter-toc");
  const heroEnd = orca.indexOf("</section>", orca.indexOf("data-hero-band"));
  assert.ok(heroEnd > 0 && orca.indexOf('id="chapter-toc"') > heroEnd, "chapter list follows the hero");
  assert.deepEqual(chapters.map(c => c.id), sectionIds, "chapter order");
  assert.deepEqual(chapters.map(c => [c.id, c.group]), orcaContract.map(([id, group]) => [id, group]));
});

test("Orca chapter rows use the contract title and one-line description; only 第一次開始 is open", () => {
  for (const [id, , label, description] of orcaContract) {
    assert.ok([...label.replace(/\s/g, "")].length <= 10, `#${id} short label exceeds ten characters`);
    const chapter = chapters.find(c => c.id === id);
    if (id === "quickstart") {
      assert.equal(chapter.tag, "section", "第一次開始 is laid out open");
      assert.match(chapterList, new RegExp(`<section id="quickstart"[\\s\\S]{0,400}?<h2[^>]*>${label}</h2>`));
      continue;
    }
    // id 放在 details 本身：client.js 只展開目標自己或外層
    assert.equal(chapter.tag, "details", `#${id} must be the details element`);
    assert.doesNotMatch(chapter.attrs, /\sopen\b/, `#${id} starts collapsed`);
    const row = chapterList.slice(chapterList.indexOf(chapter.attrs)).match(/<summary[^>]*>([\s\S]*?)<\/summary>/)[1].replace(/<!--.*?-->/g, "");
    assert.equal(row, `<h2>${label}</h2><span>${description}</span>`, `#${id} row`);
    assert.ok(chapterList.includes(`<a href="#${id}">收起這章 ↑</a>`), `#${id} closes itself`);
  }
  assert.doesNotMatch(orca, /chapter-subtitle|chapter-quick-links|data-n=|回本頁目錄|本頁目錄/);
});

test("Orca chapter rows are the only chapter navigation (HUB-21)", () => {
  assert.doesNotMatch(orca, /<nav[^>]*class="(?:[^"]* )?(?:topnav|chapter-toc)[ "]/, "no second chapter index");
  const sectionNavs = [...orca.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)].map(([html]) => html)
    .filter(html => links(html).filter(([id]) => sectionIds.includes(id)).length >= 5);
  assert.equal(sectionNavs.length, 0, "no separate navigation lists the chapters");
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
  assert.deepEqual(chapters.map(c => c.id), sectionIds);
});

test("Claude compare row starts closed and opens with no second fold (HUB-21)", () => {
  const start = claude.indexOf('id="compare"');
  const open = claude.slice(claude.lastIndexOf("<", start), claude.indexOf(">", start) + 1);
  assert.match(open, /^<details\b/, "#compare is the chapter row itself");
  assert.doesNotMatch(open, /\sopen\b/, "#compare is closed by default");
  const row = claude.slice(start, claude.lastIndexOf("<details", claude.indexOf('id="advanced"')));
  assert.doesNotMatch(row, /<details\b/, "nothing inside is folded again");
  assert.match(row, /<summary\b[^>]*><!--\[--><h2\b[\s\S]*?<\/h2><span>一問一答用提問；檔案多、步驟多用交辦<\/span>/);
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
