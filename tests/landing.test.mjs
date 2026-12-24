import assert from "node:assert/strict";
import { readFileSync } from "./helpers.mjs";
import { test } from "node:test";
import { missions, oldSections } from "../src/pages/index/data.js";
import { stripSlotBoundaries } from "./ssr-link-markup.mjs";

const spec = readFileSync("SPEC.md", "utf8");
const home = readFileSync("index.html", "utf8");
const alias = readFileSync("orca-openspec-designer-guide-with-ui.html", "utf8");
const guide = readFileSync("guide.html", "utf8");

function missionIds() {
  const start = spec.indexOf("<!-- landing-mission-contract:start -->");
  const end = spec.indexOf("<!-- landing-mission-contract:end -->", start);
  assert.ok(start >= 0 && end > start, "landing-mission-contract is required");
  return spec.slice(start, end).split("\n")
    .map(line => line.split("|")[1]?.trim())
    .filter(value => /^mission-[a-z0-9-]+$/.test(value ?? ""));
}

const pageSource = readFileSync("src/pages/index/Content.vue", "utf8");

test("short homepage preserves detailed guide and legacy alias", () => {
  assert.equal(home, alias, "alias must remain identical to the short homepage");
  // 圖片已外移為獨立檔案，HTML 不再含 base64；門檻以純內容長度為準。
  assert.ok(guide.length > 60_000, "full technical guide must remain available");
  assert.ok(home.length < 32_000, "landing should be dramatically shorter than the original guide");
  assert.ok(home.length * 4 < guide.length, "home should not repeat a long technical article");
  assert.ok(home.includes('href="guide.html"'), "full guide should be one click away");
  assert.match(stripSlotBoundaries(home), /<h1[^>]*><span class="md:whitespace-nowrap">Orca × OpenSpec<\/span> <br>開發協作入門<\/h1>/);
  assert.ok(!home.includes('id="watchdog"'), "watchdog belongs in the second level");
  assert.ok(guide.includes('id="watchdog"'), "watchdog guide remains accessible");
  assert.ok(guide.includes('id="tutorialLab"'), "deep interactive tutorial remains accessible");
  assert.ok(guide.includes('href="./"'), "the guide has a route back home");
});

test("pages expose canonical and Open Graph metadata", () => {
  for (const page of [home, alias]) {
    assert.match(page, /<link rel="canonical" href="https:\/\/sodahsu\.github\.io\/notes\/">/);
    assert.match(page, /<meta property="og:title" content="Orca × OpenSpec｜AI 開發協作入門教學">/);
    assert.match(page, /<meta property="og:description" content="給 PM、SA、設計師與工程師的 Orca 入門：從需求整理、手機版介面修改、多 AI 分工三種情境看示範成果，複製第一句 Prompt 練習。">/);
    assert.match(page, /<meta property="og:url" content="https:\/\/sodahsu\.github\.io\/notes\/">/);
    assert.match(page, /<meta property="og:type" content="website">/);
  }
  assert.match(guide, /<link rel="canonical" href="https:\/\/sodahsu\.github\.io\/notes\/guide\.html">/);
  assert.match(guide, /<meta property="og:title" content="Orca × OpenSpec 完整手冊｜AI 協作開發教學">/);
  assert.match(guide, /<meta property="og:description" content="給 PM、設計師、工程師與主管的 Orca 使用教學：依職能找 Prompt、照案例實作，學 Worktree、多 Agent 協作、Worker 心跳與安全權限。">/);
  assert.match(guide, /<meta property="og:url" content="https:\/\/sodahsu\.github\.io\/notes\/guide\.html">/);
  assert.match(guide, /<meta property="og:type" content="website">/);
  assert.match(home, /<meta property="og:image" content="https:\/\/sodahsu\.github\.io\/notes\/og\/index\.png">/);
  assert.match(guide, /<meta property="og:image" content="https:\/\/sodahsu\.github\.io\/notes\/og\/guide\.png">/);
  assert.doesNotMatch(home + guide, /rel="shortcut icon"/);
  for (const page of [home, alias, guide]) {
    assert.match(page, /<link rel="icon" href="\.\/favicon\.svg" type="image\/svg\+xml">/, "favicon must resolve under the /notes/ base path");
  }
});

test("exactly three mission tabs match the SPEC and have specific short examples", () => {
  assert.deepEqual(missionIds(), ["mission-pm", "mission-design", "mission-team"]);
  assert.deepEqual(missions.map(mission => mission.id), missionIds());
  const buttons = [...home.matchAll(/<button\b[^>]*role="tab"[^>]*>/g)];
  assert.equal(buttons.length, missions.length);
  for (const mission of missions) {
    assert.ok(home.includes('id="' + mission.id + '"'), "mission tab id missing");
    // PM 情境的成果標題和「AI 整理後」重複，留空
    assert.equal(typeof mission.afterTitle, "string");
    for (const key of ["label", "title", "before", "prompt", "guide"]) {
      assert.ok(typeof mission[key] === "string" && mission[key].trim().length >= (key === "label" ? 2 : 4),
        "incomplete scenario " + mission.id + ":" + key);
    }
    assert.equal(mission.outputs.length, 3, "a short tangible output needs three examples");
    assert.ok(mission.prompt.length < 280, "first prompt must be brief");
    assert.ok(mission.guide.startsWith("tutorial-"), "mission must open a specific full tutorial");
  }
  for (let i = 1; i <= 8; i++) assert.ok(spec.includes("LANDING-0" + i));
});

test("short home shows results immediately without pretending to execute AI", () => {
  assert.match(home, /示範情境，不是真實執行/);
  assert.match(home, /想自己動手？[\s\S]*完整手冊從安裝、第一個任務，教到多個 AI 分工。[\s\S]*href="guide\.html#quickstart"[^>]*>(?:<!--\[-->)?從安裝開始 →/);
  assert.match(home, /id="missionResult"(?![^>]*style="display:\s*none)/);
  assert.ok(!home.includes('id="reveal' + 'Mission"'));
  assert.ok(!home.includes('class="' + 'skele' + 'ton"'));
  assert.ok(home.includes('role="tabpanel"'));
  assert.ok(home.includes('role="tablist"'));
  assert.match(home, /id="missionCopyStatus"[^>]*role="status" aria-live="polite"/);
  assert.ok(pageSource.includes("navigator.clipboard?.writeText"), "copy should be implemented in Vue");
  assert.ok(pageSource.includes("promptField.value?.select()"), "failure must still permit manual copy");
  assert.ok(pageSource.includes("ArrowRight") && pageSource.includes("ArrowLeft"), "tab keyboard controls must remain");
  assert.ok(!/localStorage|sessionStorage|fetch\s*\(/.test(home), "home should not store or transmit demo data");
  assert.ok(home.includes('guide.html?case='), "deep tutorial link must be case specific");
  assert.ok(readFileSync("src/pages/guide/Tutorial.vue", "utf8").includes("new URLSearchParams(location.search)"), "full guide must select deep-linked case");
});

test("legacy fragment links continue to the full guide, local fragments are valid", () => {
  assert.ok(pageSource.includes("window.location.replace('guide.html' + window.location.hash)"));
  assert.ok(pageSource.includes("id.startsWith('role-')"), "legacy role shortcuts should continue");
  for (const old of ["watchdog", "orchestration", "quickstart", "crossroles", "reference"]) {
    assert.ok(oldSections.includes(old), "missing legacy anchor forwarding for " + old);
  }
  const ids = [...home.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const localLinks = [...home.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, "homepage ids must be unique");
  for (const id of localLinks) assert.ok(ids.includes(id), "missing homepage anchor #" + id);
});

test("sample prompts carry their own scenario and keep the three guard rails (LANDING-02)", () => {
  const [pm, design, team] = missions;
  for (const mission of missions) {
    assert.match(mission.prompt, /^這是一(段|個)虛構的/, mission.id);
    assert.doesNotMatch(mission.prompt, /示範|Repo|Worktree|Worker/, mission.id + " must not rely on things the reader lacks");
    assert.ok(home.includes(`<p id="missionExpect">`) && home.includes(`<p>${mission.expect}</p>`), mission.id + " expected result without JavaScript");
  }
  assert.ok(home.includes(`<p id="missionExpect">${pm.expect}</p>`));
  assert.match(pm.prompt, /不要修改任何檔案[\s\S]*還沒決定的事不要自己猜/);
  assert.match(design.prompt, /只檢查、先不要修改程式/);
  assert.match(team.prompt, /只檢查，不要啟動或停掉任何 AI[\s\S]*沒有回覆不代表已經停了/);
});
