import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// HUB-25：專題名稱與「推理程度（Effort）」用語全站一致
const read = (f) => readFileSync("dist/" + f, "utf8");
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");

test("each topic keeps one name across title and page header (HUB-25)", () => {
  for (const [file, name] of [["learning.html", "AI 實務學習中心"], ["index.html", "Orca × OpenSpec"], ["guide.html", "Orca × OpenSpec 完整手冊"], ["claude-guide.html", "Claude App"], ["codex-models.html", "Codex 模型與派工"], ["workflow.html", "我的 AI 工作流程"], ["system-analysis.html", "系統分析入門"]]) {
    const html = read(file);
    assert.match(html, new RegExp(`<title>${name}[｜|]`), `${file} title starts with ${name}`);
    assert.ok(html.includes(`<strong>${name}</strong>`) || html.includes(`${name}<small>`), `${file} page header shows ${name}`);
  }
  assert.doesNotMatch(read("claude-guide.html"), /Claude Learning Hub/);
});

test("effort is called 推理程度 everywhere; 努力程度 only names the Claude UI label (HUB-25)", () => {
  for (const file of ["learning.html", "index.html", "guide.html", "claude-guide.html", "codex-models.html", "workflow.html", "system-analysis.html"]) {
    assert.doesNotMatch(text(read(file)), /推理等級|推理強度/, file);
  }
  const claude = text(read("claude-guide.html"));
  const uiLabel = [...claude.matchAll(/.{0,24}努力程度.{0,24}/g)].map(([m]) => m);
  for (const m of uiLabel) {
    assert.match(m, /模型選單 →|選「努力程度」：|即推理程度|介面上標示為|模型與努力程度|點擊輸入框/, "unexpected 努力程度 in prose: " + m);
  }
});
