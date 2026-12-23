import assert from "node:assert/strict";
import { readFileSync } from "./helpers.mjs";
import { test } from "node:test";

const path = "luna-ultracode-guide.html";
const html = readFileSync(path, "utf8");
const codex = readFileSync("codex-models.html", "utf8");
const docs = readFileSync("docs/maintaining.md", "utf8");
const spec = readFileSync("SPEC.md", "utf8");
const seo = JSON.parse(readFileSync("seo-pages.json", "utf8"));
const source = readFileSync("src/pages/luna-ultracode/Content.vue", "utf8");

test("old Luna URL is a redirect page into the Codex page (HUB-23)", () => {
  assert.ok(docs.includes("https://sodahsu.github.io/notes/" + path));
  assert.ok(spec.includes(path));
  assert.equal(seo.redirects[path], "codex-models.html");
  assert.ok(!seo.pages.includes(path), "redirect pages stay out of the sitemap");
  assert.match(html, /<html lang="zh-Hant-TW" data-page="luna-ultracode-guide\.html">/);
  assert.match(html, /<link rel="canonical" href="https:\/\/sodahsu\.github\.io\/notes\/codex-models\.html">/);
  assert.match(html, /<meta property="og:url" content="https:\/\/sodahsu\.github\.io\/notes\/codex-models\.html">/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /aria-current="page">Codex</);
  assert.doesNotMatch(html, />Luna<\/a>/, "Luna is no longer a site-wide topic");
  // 無 JavaScript 時也能從連結到達每個新章節
  for (const id of ["luna", "luna-effort", "luna-tasks", "luna-fleet", "luna-rules"]) {
    assert.match(html, new RegExp(`href="codex-models\\.html#${id}"`));
    assert.ok(codex.includes(`id="${id}"`), `codex-models.html is missing #${id}`);
  }
  const moved = Object.fromEntries([...source.matchAll(/'([\w-]+)': '([\w-]+)'/g)].map(([, from, to]) => [from, to]));
  assert.deepEqual(moved, {
    "definition-title": "luna", "models-title": "models", "effort-title": "luna-effort", "tasks-title": "luna-tasks",
    "fleet-title": "luna-fleet", "rules-title": "luna-rules", "metrics-title": "luna-rules",
  });
  for (const id of Object.values(moved)) assert.ok(codex.includes(`id="${id}"`), `codex-models.html is missing #${id}`);
  assert.match(source, /location\.replace\('codex-models\.html#' \+ id\)/);
  assert.doesNotMatch(html, /<script\b[^>]*src="https?:/i, "the page must not load third-party scripts");
  assert.match(html, /<script type="module" src="\.\/assets\//, "hydration uses a same-origin bundle");
});
