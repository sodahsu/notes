// Compare actual generated HTML, not framework templates. No app JS required.
// Usage: node tests/ssg-parity.mjs <baseline dir> <candidate dir>
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
// Resolve the runner from the explicitly selected package, so browser binaries
// match its Playwright version (root baseline and Nuxt pilot are independent).
const { chromium } = createRequire(resolve(process.env.SSG_PARITY_PACKAGE_JSON || 'package.json'))('playwright');
const names=['index.html','orca-openspec-designer-guide-with-ui.html','learning.html','guide.html','claude-guide.html','codex-models.html','luna-ultracode-guide.html'];
const [baseline,candidate]=process.argv.slice(2);
if(!baseline||!candidate)throw Error('Usage: node tests/ssg-parity.mjs <baseline dir> <candidate dir>');
const sha=s=>createHash('sha256').update(s).digest('hex');
async function serve(dir){
  const root=resolve(dir);
  const server=createServer(async(req,res)=>{
    try{
      const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(!pathname.startsWith('/notes/')){res.writeHead(404).end();return}
      const rel=pathname.slice('/notes/'.length)||'index.html';
      const file=resolve(root,rel);
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const body=await readFile(file);
      res.writeHead(200,{'content-type':extname(file)==='.html'?'text/html; charset=utf-8':'application/octet-stream'});
      res.end(body);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {url:'http://127.0.0.1:'+server.address().port+'/notes/',close:()=>new Promise(r=>server.close(r))};
}
async function snapshot(page,base,name){
  const response=await page.goto(base+name,{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200,name);
  const raw=await page.evaluate(()=>{
    const norm=s=>(s||'').replace(/\s+/g,' ').trim();
    const list=(selector,fn)=>Array.from(document.querySelectorAll(selector),fn);
    const value=(s,a)=>list(s,e=>e.getAttribute(a)||'');
    const text=e=>norm(e.textContent);
    const url=s=>{
      if(!s)return '';
      const u=new URL(s,location.href);
      return u.origin===location.origin?u.pathname+u.search+u.hash:u.href;
    };
    const main=document.querySelector('main');
    const frameworkId=e=> (e.parentElement===document.body && e.tagName==='DIV' && ['app','__nuxt','teleports'].includes(e.id)) || (e.tagName==='SCRIPT' && e.id==='__NUXT_DATA__');
    return {
      lang:document.documentElement.lang,
      title:document.title,
      descriptions:value('meta[name=description]','content'),
      canonical:value('link[rel=canonical]','href'),
      og:list('meta[property^="og:"]',e=>[e.getAttribute('property'),e.getAttribute('content')]).sort(),
      mainText:norm(main?.textContent),
      headings:list('h1,h2,h3,h4,h5,h6',e=>[e.tagName,text(e)]),
      ids:list('[id]',e=>frameworkId(e)?null:e.id).filter(Boolean).sort(),
      frameworkIds:list('[id]',e=>frameworkId(e)?e.id:null).filter(Boolean).sort(),
      nav:list('nav[aria-label="全站導覽"] a[href]',e=>[text(e),url(e.getAttribute('href')),e.getAttribute('aria-current')]),
      links:list('a[href]',e=>[text(e),url(e.getAttribute('href')),e.hasAttribute('download')]).sort(),
      images:list('img',e=>[url(e.getAttribute('src')),e.getAttribute('alt')]).sort(),
      controls:list('button,input,textarea,select,summary',e=>[e.tagName,e.getAttribute('id'),e.getAttribute('type'),e.getAttribute('aria-label'),text(e)]).sort(),
    };
  });
  // Keep artifact compact; compare exact normalized text/data URLs by hash.
  raw.mainText={length:raw.mainText.length,sha256:sha(raw.mainText)};
  raw.images=raw.images.map(([src,alt])=>[src.startsWith('data:')?'data-sha256:'+sha(src):src,alt]);
  return raw;
}
function differences(before,after){
  return Object.keys(before).filter(key=>key!=='frameworkIds' && JSON.stringify(before[key])!==JSON.stringify(after[key]));
}
const a=await serve(baseline),b=await serve(candidate);
let browser,context;
const results=[];
try{
  browser=await chromium.launch({headless:true});
  context=await browser.newContext({javaScriptEnabled:false});
  await context.route('**/*',r=>r.request().resourceType()==='document'&&(r.request().url().startsWith(a.url)||r.request().url().startsWith(b.url))?r.continue():r.abort());
  const page=await context.newPage();
  for(const name of names){
    const before=await snapshot(page,a.url,name),after=await snapshot(page,b.url,name);
    assert.ok(before.mainText.length>0,name+' baseline missing main');
    assert.ok(before.headings.some(([tag])=>tag==='H1'),name+' baseline missing h1');
    // Positive/negative comparator checks. A missing link or content change must fail.
    assert.deepEqual(differences(before,structuredClone(before)),[]);
    const changed=structuredClone(before);changed.mainText.sha256='changed';
    assert.deepEqual(differences(before,changed),['mainText']);
    const missingId=structuredClone(before);missingId.ids.push('missing-author-anchor');assert.deepEqual(differences(before,missingId),['ids']);
    if(before.links.length){const removed=structuredClone(before);removed.links.pop();assert.deepEqual(differences(before,removed),['links'])}
    results.push({name,differences:differences(before,after),before,after});
  }
  const mirror=await Promise.all([readFile(resolve(candidate,names[0])),readFile(resolve(candidate,names[1]))]);
  const mirrorIdentical=mirror[0].equals(mirror[1]);
  const output=process.env.SSG_PARITY_OUTPUT||'artifacts/ssg-parity.json';
  await mkdir(resolve(output,'..'),{recursive:true});
  await writeFile(output,JSON.stringify({mirrorIdentical,results},null,2));
  console.log(JSON.stringify({mirrorIdentical,pages:results.map(({name,differences})=>({name,differences}))}));
  assert.ok(mirrorIdentical,'index and mirror must be byte-identical');
  assert.ok(results.every(r=>!r.differences.length),'SSG content/metadata regression; inspect '+output);
}finally{
  await context?.close();await browser?.close();await a.close();await b.close();
}
