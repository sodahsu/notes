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
  assert.match(html, /<html lang="zh-Hant-TW" data-page="luna-ultracode-guide\.html">/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /id="main-title"[^>]*>Luna × UltraCode/);
  assert.match(html, /<h1[^>]*>Luna × UltraCode<\/h1>/);
  assert.match(html, /不是官方 benchmark/);
  assert.match(html, /Luna 支援到 Max，不支援 Ultra/);
  assert.match(html, /UltraCode 亦不是 Luna 的原生推理等級/);
  for (const [, id] of html.matchAll(/aria-labelledby="([^"]+)"/g)) {
    assert.ok(html.includes('id="' + id + '"'), "missing section heading " + id);
  }
  assert.match(html, /aria-current="page">Luna</);
  assert.match(html, /class="lab-table frame-table"[^>]*role="region"[^>]*tabindex="0"/);
  assert.match(html, /class="lab-footer"><strong>learn\.<\/strong>/);
  assert.doesNotMatch(html, /<script\b[^>]*src="https?:/i, "the page must not load third-party scripts");
  assert.match(html, /<script type="module" src="\.\/assets\//, "hydration uses a same-origin bundle");
});
