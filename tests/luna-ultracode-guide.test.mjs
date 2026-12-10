import assert from "node:assert/strict";
import { readFileSync } from "./helpers.mjs";
import { test } from "node:test";

const path = "luna-ultracode-guide.html";
const html = readFileSync(path, "utf8");
const readme = readFileSync("README.md", "utf8");
const spec = readFileSync("SPEC.md", "utf8");

test("standalone dispatch guide has a discoverable entry and explicit scope", () => {
  assert.ok(readme.includes("https://sodahsu.github.io/notes/" + path));
  assert.ok(spec.includes(path));
  assert.match(html, /<html lang="zh-Hant-TW">/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<h1 id="main-title">Luna/);
  assert.match(html, /不是官方 benchmark/);
  assert.match(html, /未確認 Luna/);
  assert.match(html, /UltraCode 亦不是 Luna 的原生推理等級/);
  for (const [, id] of html.matchAll(/aria-labelledby="([^"]+)"/g)) {
    assert.ok(html.includes('id="' + id + '"'), "missing section heading " + id);
  }
  assert.ok(!/<script\b/i.test(html), "standalone guide should remain static");
});
