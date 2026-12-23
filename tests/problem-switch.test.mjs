import assert from "node:assert/strict";
import { readFileSync, pagePath } from "./helpers.mjs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, resolve, extname, sep } from "node:path";
import { chromium } from "playwright";
import { after } from "node:test";
import { test } from "node:test";

const spec = readFileSync("SPEC.md", "utf8");
const problemBlockStart = spec.indexOf("<!-- problem-case-contract:start -->");
const problemBlockEnd = spec.indexOf("<!-- problem-case-contract:end -->", problemBlockStart);
if (problemBlockStart < 0 || problemBlockEnd < 0) throw new Error("missing problem-case-contract in SPEC.md");
const problemCaseCount = spec.slice(problemBlockStart, problemBlockEnd).split("\n").filter(line => { const value = line.split("|")[1]?.trim(); return value && value !== "id" && /^[a-z][a-z0-9-]*$/.test(value); }).length;
const roleBlockStart = spec.indexOf("<!-- role-contract:start -->");
const roleBlockEnd = spec.indexOf("<!-- role-contract:end -->", roleBlockStart);
if (roleBlockStart < 0 || roleBlockEnd < 0) throw new Error("missing role-contract in SPEC.md");
const roleCount = spec.slice(roleBlockStart, roleBlockEnd).split("\n").filter(line => { const value = line.split("|")[1]?.trim(); return value && /^role-[a-z0-9-]+$/.test(value); }).length;
import { Script } from "node:vm";

const pages = ["guide.html"];
const root = dirname(pagePath('guide.html'));
const server = createServer(async (req,res)=>{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep))return res.writeHead(403).end();try{const data=await readFile(p);res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css'}[extname(p)]||'application/octet-stream')}).end(data)}catch{res.writeHead(404).end()}});
await new Promise(done=>server.listen(0,'127.0.0.1',done));after(()=>server.close());
async function withPage(mobile,fn){let browser;try{browser=await chromium.launch(process.env.PW_CHANNEL?{headless:true,channel:process.env.PW_CHANNEL}:{headless:true})}catch(error){if(process.env.PW_CHANNEL)throw error;browser=await chromium.launch({headless:true,channel:'chrome'})}try{const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:800}});await page.route('https://fontsapi.zeoseven.com/**',route=>route.abort());await page.goto(`http://127.0.0.1:${server.address().port}/guide.html`,{waitUntil:'networkidle'});await fn(page)}finally{await browser.close()}}

const ids = [
  "problemNav", "problemPanel", "problemTitle", "problemFeature",
  "problemPlain", "problemEngineer", "problemLocation", "problemMedia",
  "problemSteps", "problemOpenSpec", "problemPrompt", "problemVerify",
  "problemKicker"
];

class MockElement {
  constructor(name) {
    this.name = name;
    this.children = [];
    this.attributes = new Map();
    this.events = new Map();
    this._innerHTML = "";
    this.textContent = "";
    this.scrollCalls = 0;
    this.open = false;
  }

  set innerHTML(value) {
    this._innerHTML = value;
    this.children = [];
  }

  get innerHTML() {
    return this._innerHTML;
  }

  appendChild(child) {
    this.children.push(child);
    return child;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  removeAttribute(name) {
    this.attributes.delete(name);
  }

  addEventListener(event, handler) {
    this.events.set(event, handler);
  }

  click() {
    const handler = this.events.get("click");
    assert.equal(typeof handler, "function");
    handler();
  }

  scrollIntoView() {
    this.scrollCalls += 1;
  }
}

function mountPage(html, { mobile = false } = {}) {
  for (const id of ids) {
    assert.ok(html.includes('id="' + id + '"'), "missing element #" + id);
  }
  const nodes = Object.fromEntries(ids.map((id) => [id, new MockElement(id)]));
  const navHtml = html.match(/<nav class="topnav"[^>]*>([\s\S]*?)<\/nav>/i)?.[1];
  assert.ok(navHtml, "top navigation exists");
  const sectionLinks = [...navHtml.matchAll(/<a href="(#[^"]+)"/g)].map((match) => {
    const link = new MockElement("a");
    link.setAttribute("href", match[1]);
    return link;
  });
  const crossrolesStart = html.indexOf('<section id="crossroles"');
  const crossrolesEnd = html.indexOf("</section>", crossrolesStart);
  const roleSection = html.slice(crossrolesStart, crossrolesEnd);
  const roleJumps = [...roleSection.matchAll(/<a class="role-jump(?: [^"]*)?" href="#(role-[^"]+)"/g)].map((match) => {
    const link = new MockElement("a");
    link.setAttribute("href", "#" + match[1]);
    return link;
  });
  assert.ok(roleJumps.length >= 12, "missing role jump links");
  const roleDetails = Object.fromEntries(roleJumps.map((link) => [
    link.getAttribute("href").slice(1), new MockElement("details")
  ]));
  const listeners = new Map();
  const document = {
    getElementById: (id) => nodes[id] ?? roleDetails[id] ?? null,
    createElement: (tag) => new MockElement(tag),
    querySelectorAll: (selector) => {
      if (selector === '.topnav a[href^="#"]') return sectionLinks;
      if (selector === '.role-jump[href^="#role-"]') return roleJumps;
      throw new Error("unexpected selector " + selector);
    }
  };
  const window = {
    location: { hash: "" },
    addEventListener: (event, callback) => listeners.set(event, callback),
    matchMedia: (query) => {
      assert.equal(query, "(max-width: 920px)");
      return { matches: mobile };
    }
  };
  nodes.sectionLinks = sectionLinks;
  nodes.roleJumps = roleJumps;
  nodes.roleDetails = roleDetails;
  nodes.setHash = (hash) => {
    window.location.hash = hash;
    const change = listeners.get("hashchange");
    assert.equal(typeof change, "function");
    change();
  };
  const match = html.match(/<script>([\s\S]*?)<\/script>/i);
  assert.ok(match, "missing inline script");
  new Script(match[1]).runInNewContext({ document, window }, { timeout: 5000 });
  return nodes;
}

test("Short landing and its legacy alias remain byte-identical", () => {
  assert.equal(readFileSync("dist/index.html", "utf8"), readFileSync("dist/orca-openspec-designer-guide-with-ui.html", "utf8"));
});

for (const page of pages) {
  test(page + ": switching cases changes content without recreating buttons", async () => withPage(false, async p => {
    await p.locator('#problems > summary').click();
    const buttons=p.locator('#problemNav button');assert.equal(await buttons.count(),problemCaseCount);
    await buttons.first().evaluate(el=>el.dataset.identity='kept');const titles=new Set();
    for(let i=problemCaseCount-1;i>=0;i--){await buttons.nth(i).click();assert.equal((await p.locator('#problemKicker').innerText()).trim(),'痛點 '+(i+1));titles.add(await p.locator('#problemTitle').innerText());assert.ok(await p.locator('#problemFeature').innerText());assert.equal(await buttons.nth(i).getAttribute('aria-controls'),'problemPanel');for(let j=0;j<problemCaseCount;j++)assert.equal(await buttons.nth(j).getAttribute('aria-current'),String(i===j))}
    assert.equal(titles.size,problemCaseCount);assert.match(await p.locator('#problemTitle').innerText(),/AI 做到一半/);assert.equal(await buttons.first().getAttribute('data-identity'),'kept');
  }));
  test(page + ": switching on mobile brings the new content into view", async () => withPage(true,async p=>{await p.locator('#problems > summary').click();await p.locator('#problemNav button').nth(3).click();assert.equal((await p.locator('#problemKicker').innerText()).trim(),'痛點 4');assert.ok(Math.abs((await p.locator('#problemPanel').boundingBox()).y)<100)}));
}

test("All internal navigation links resolve and navigation stays stable", () => {
  const html = readFileSync(pages[0], "utf8");
  const chapterSpec = spec.split("<!-- chapter-group-contract:start -->")[1].split("<!-- chapter-group-contract:end -->")[0]
    .trim().split("\n").slice(2).map(line => line.split("|")[1].trim());
  const sectionIds = new Set([...html.matchAll(/<(?:section|details)\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]));
  const allIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const links = [...html.matchAll(/<a\b[^>]*href="#([^"]+)"/g)].map((m) => m[1]);

  assert.ok(chapterSpec.length >= 8, "chapter list remains available");
  for (const id of chapterSpec) assert.ok(sectionIds.has(id), "chapter list must hold: #" + id);
  for (const id of links) assert.ok(allIds.has(id), "missing anchor target: " + id);
  assert.match(readFileSync("src/pages/guide/Problems.vue", "utf8"), /behavior:\s*["']auto["']/, "avoid unstable animated jumps");
  assert.match(html, /id="problemTitle" aria-live="polite"/);
});

test("Native accordions remain structurally toggleable", () => {
  const html = readFileSync(pages[0], "utf8");
  const opens = [...html.matchAll(/<details(?:\s[^>]*)?>/g)];
  const closes = [...html.matchAll(/<\/details>/g)];
  const summaries = [...html.matchAll(/<summary(?=[\s>])[^>]*>/g)];
  const summaryCloses = [...html.matchAll(/<\/summary>/g)];
  assert.ok(opens.length >= 8, "existing FAQ accordions must remain");
  assert.equal(opens.length, closes.length, "every details is closed");
  assert.equal(opens.length, summaries.length, "every details has a summary");
  assert.equal(summaries.length, summaryCloses.length);
});

test("External and button-styled links have valid destinations", () => {
  const html = readFileSync(pages[0], "utf8");
  const external = [...html.matchAll(/<a\b[^>]*href="(https:\/\/[^"]+)"[^>]*>/g)];
  const actions = [...html.matchAll(/<a\s+class="btn[^"]*"\s+href="([^"]+)"[^>]*>/g)];
  assert.ok(external.length >= 5, "official reference links must remain");
  assert.ok(actions.length >= 3, "primary action links must remain");
  for (const [, url] of external) assert.match(url, /^https:\/\//);
  for (const [, url] of actions) assert.ok(url.startsWith("https://") || url.startsWith("#"));
});

for (const page of pages) {
 test(page + ": every chapter row opens, then 收起這章 closes it and returns focus to the row", async () => withPage(false,async p=>{const rows=p.locator('details.chapter-row');assert.equal(await rows.count(),14);for(let i=0;i<14;i++){const row=rows.nth(i),summary=row.locator(':scope > summary');await summary.click();assert.equal(await row.evaluate(el=>el.open),true);const back=row.locator(':scope > div > .chapter-back a');for(let round=0;round<2;round++){await row.evaluate(el=>{el.open=true});await back.click();assert.equal(await row.evaluate(el=>el.open),false,'closes (round '+round+')');assert.equal(await summary.evaluate(el=>document.activeElement===el),true);const y=(await summary.boundingBox()).y;assert.ok(y>=-1&&y<800,'row in view '+y)}}}));
 test(page + ": a link to the current chapter still opens it after 收起這章", async () => withPage(false,async p=>{const row=p.locator('#safety'),link=p.locator('#git-worktree a[href="#safety"]');for(let round=0;round<2;round++){await link.click();await p.waitForFunction(()=>document.getElementById('safety').open);await row.locator(':scope > div > .chapter-back a').click();assert.equal(await row.evaluate(el=>el.open),false)}}));
 test(page + ": every role fold and role link opens the matching prompt on desktop and mobile", async () => {for(const mobile of [false,true])await withPage(mobile,async p=>{await p.locator('#crossroles > summary').click();const folds=p.locator('#crossroles details[id^="role-"]');assert.equal(await folds.count(),roleCount);for(let i=0;i<roleCount;i++){const fold=folds.nth(i);await fold.locator(':scope > summary').click();assert.equal(await fold.evaluate(el=>el.open),true);assert.ok(await fold.locator('pre.code').isVisible())}const links=p.locator('a.role-jump[href^="#role-"]'),count=await links.count();assert.ok(count>=2,'journey keeps its role shortcuts');for(let i=0;i<count;i++){const link=links.nth(i),href=await link.getAttribute('href');await p.locator(href).evaluate(el=>{el.open=false});await p.evaluate(()=>document.querySelectorAll('#journey, #journey details').forEach(el=>{el.open=true}));await link.click();assert.equal(await p.locator(href).evaluate(el=>el.open),true)}})});
}
