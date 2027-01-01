import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { seoHead } from "../scripts/seo.mjs";

const script = fileURLToPath(new URL("./seo_contract.py", import.meta.url));
function run(args) {
  const result = spawnSync(process.env.PYTHON || "python3", [script, ...args], { encoding: "utf8" });
  assert.ifError(result.error);
  assert.equal(result.status, 0, (result.stdout || "") + (result.stderr || ""));
}
test("SEO checker passes positive and negative fixtures", () => run(["--self-test"]));
test("SEO contract covers built output, sitemap, robots and internal links", { skip: !process.env.SEO_REQUIRED && !existsSync(new URL("../dist/sitemap.xml", import.meta.url)) }, () => run([]));
test("build error for an unusable description names the file and the fix", () => {
  const seo = { base: "https://example.test/", siteName: "s", meta: { "guide.html": { name: "手冊", ogNote: "n", type: "LearningResource", audience: [] } } };
  for (const head of ["", '<meta name="description" content="A &amp; B">'])
    assert.throws(() => seoHead(seo, "guide.html", head), /^Error: guide\.html: .*；修正：.*head\.html/);
});
test("anchor inventory failures name the file and the fix", () => {
  const dir = mkdtempSync(join(tmpdir(), "anchor-"));
  try {
    const pages = ["learning.html", "index.html", "orca-openspec-designer-guide-with-ui.html", "guide.html", "claude-guide.html", "codex-models.html", "luna-ultracode-guide.html", "workflow.html", "system-analysis.html"];
    for (const page of pages) writeFileSync(join(dir, page), "");
    const baseline = Object.fromEntries(pages.map(page => [page, { ids: page === "guide.html" ? ["gone"] : [], links: page === "index.html" ? ["#gone"] : [] }]));
    writeFileSync(join(dir, "baseline.json"), JSON.stringify(baseline));
    const tool = fileURLToPath(new URL("../scripts/anchor-inventory.py", import.meta.url));
    const result = spawnSync(process.env.PYTHON || "python3", [tool, "compare", "--directory", dir, "--baseline", join(dir, "baseline.json")], { encoding: "utf8" });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, /guide\.html: 修正：補回.*ids/);
    assert.match(result.stdout, /index\.html: 修正：補回.*links/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
