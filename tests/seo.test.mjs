import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./seo_contract.py", import.meta.url));
function run(args) {
  const result = spawnSync(process.env.PYTHON || "python3", [script, ...args], { encoding: "utf8" });
  assert.ifError(result.error);
  assert.equal(result.status, 0, (result.stdout || "") + (result.stderr || ""));
}
test("SEO checker passes positive and negative fixtures", () => run(["--self-test"]));
test("SEO contract covers Nuxt output, sitemap, robots and internal links", { skip: !process.env.SEO_REQUIRED && !existsSync(new URL("../pilot/nuxt/site/notes/sitemap.xml", import.meta.url)) }, () => run([]));
