import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium, webkit } from 'playwright';
const root=resolve('site'), out=resolve('artifacts');
const names=['learning.html','luna-ultracode-guide.html'];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
test('SSG output retains metadata, content and exact legacy URLs',async()=>{
  for (const [i,name] of names.entries()){
    const html=await readFile(resolve(root,'notes',name),'utf8');
    assert.match(html,/<h1\b/);
    assert.match(html, i===0 ? /AI 實務學習與應用指南/ : /Luna × UltraCode/);
    assert.ok(html.includes('https://sodahsu.github.io/notes/'+name));
    assert.match(html, /_nuxt-pilot\//);
    assert.match(html, /rel="canonical"/);
  }
  assert.deepEqual(await readFile(resolve(root,'notes/index.html')),await readFile(resolve(root,'notes/orca-openspec-designer-guide-with-ui.html')));
});
test('Chromium and WebKit: persistent shell, cold and warm navigation, hashes and no JS',async()=>{
  await mkdir(out,{recursive:true});
  const server=createServer(async(req,res)=>{
    try{
      let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(pathname.endsWith('/')) pathname+='index.html';
      const file=resolve(root,'.'+pathname);
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const body=await readFile(file);
      res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});
      res.end(body);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port+'/notes/';
  try{
    for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
      const browser=await launcher.launch({headless:true});
      try{
        for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
          const context=await browser.newContext({viewport});
          try{
            await context.route('**/*',async route=>{
              if(!route.request().url().startsWith(base)) return route.abort();
              if(route.request().url().includes('/_nuxt-pilot/'))await new Promise(r=>setTimeout(r,100));
              await route.continue();
            });
            const page=await context.newPage(), errors=[], documents=[];
            page.on('pageerror',e=>errors.push(e.message));
            page.on('console',m=>{if(/hydration.*mismatch/i.test(m.text()))errors.push(m.text())});
            page.on('request',r=>{if(r.resourceType()==='document')documents.push(r.url())});
            await page.goto(base+names[0]);
            await page.locator('[data-pilot-ready=true]').waitFor();
            await page.locator('.lab-nav').evaluate(el=>el.dataset.identity='nav');
            await page.locator('.lab-footer').evaluate(el=>el.dataset.identity='footer');
            await page.screenshot({path:resolve(out,engine+'-'+viewport.width+'-learning.png')});
            await page.locator('.lab-nav a').filter({hasText:/^Luna$/}).click();
            await page.waitForURL(base+names[1]);
            await page.locator('.luna-main').waitFor();
            await page.waitForFunction(()=>document.documentElement.dataset.page==='luna-ultracode-guide.html');
            assert.equal(await page.locator('.lab-nav').getAttribute('data-identity'),'nav');
            assert.equal(await page.locator('.lab-footer').getAttribute('data-identity'),'footer');
            assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).animationName),'none');
            assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 74, 28)');
            await page.screenshot({path:resolve(out,engine+'-'+viewport.width+'-luna.png')});
            await page.locator('.lab-nav a').filter({hasText:/^學習中心$/}).click();
            await page.waitForURL(base+names[0]);
            await page.locator('.learning-main').waitFor();
            await page.locator('.task-card[href$="#tasks-title"]').click();
            await page.waitForURL(base+names[1]+'#tasks-title');
            await page.locator('#tasks-title').waitFor();
            await page.goBack();
            await page.waitForURL(base+names[0]);
            assert.equal(documents.length,1,'client routing must not request another document');
            assert.deepEqual(errors,[]);
            await page.goto(base+names[1]+'?sample=1#tasks-title');
            assert.equal(new URL(page.url()).search,'?sample=1');
            await page.locator('#tasks-title').waitFor();
          }finally{await context.close()}
          const offline=await browser.newContext({viewport,javaScriptEnabled:false});
          try{
            const page=await offline.newPage();
            await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
            for(const name of names){
              await page.goto(base+name);
              await page.locator('h1').waitFor();
              assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://sodahsu.github.io/notes/'+name);
            }
          }finally{await offline.close()}
        }
      }finally{await browser.close()}
    }
  }finally{await new Promise(r=>server.close(r))}
});
