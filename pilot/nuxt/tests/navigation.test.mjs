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
async function withBrowser(launcher, viewport, run, {serverDelay=0}={}) {
  await mkdir(out,{recursive:true});
  const server=createServer(async(req,res)=>{
    try{
      let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(pathname.endsWith('/')) pathname+='index.html';
      const file=resolve(root,'.'+pathname);
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const body=await readFile(file);
      if(serverDelay&&pathname.includes('/_nuxt-pilot/'))await new Promise(r=>setTimeout(r,serverDelay));
      res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});
      res.end(body);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  try{
    const browser=await launcher.launch({headless:true});
    try{await run(browser,'http://127.0.0.1:'+server.address().port+'/notes/',viewport)}
    finally{await browser.close()}
  }finally{await new Promise(r=>server.close(r))}
}
async function withPage(browser,base,viewport,label,run,{javaScriptEnabled=true,delay=0,interceptLocal=true}={}){
  const context=await browser.newContext({viewport,javaScriptEnabled});
  try{
    await context.route(interceptLocal?'**/*':new RegExp('^(?!'+base.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\    await context.route('**/*',async route=>{')+')'),async route=>{
      if(!route.request().url().startsWith(base))return route.abort();
      if(delay&&route.request().url().includes('/_nuxt-pilot/'))await new Promise(r=>setTimeout(r,delay));
      await route.continue();
    });
    const page=await context.newPage(),errors=[],documents=[];
    page.on('crash',()=>console.error(label+' renderer crashed: '+page.url()));
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(/hydration.*mismatch/i.test(m.text()))errors.push(m.text())});
    page.on('request',r=>{if(r.resourceType()==='document')documents.push(r.url())});
    await context.tracing.start({screenshots:true,snapshots:true});
    try{await run(page,errors,documents)}
    finally{await context.tracing.stop({path:resolve(out,label+'.zip')}).catch(e=>console.error(label+' trace: '+e.message))}
  }finally{await context.close()}
}
async function ready(page){
  await page.locator('[data-pilot-ready=true]').waitFor();
}
async function checkUrl(page,expected){
  await ready(page);
  assert.equal(page.url(),expected,'full URL must survive hydration exactly');
  const hash=new URL(expected).hash;
  if(hash)await page.locator('[id='+JSON.stringify(decodeURIComponent(hash.slice(1)))+']').waitFor();
}
async function assertShell(page){
  assert.equal(await page.locator('.lab-nav').getAttribute('data-identity'),'nav');
  assert.equal(await page.locator('.lab-footer').getAttribute('data-identity'),'footer');
}
async function exerciseInternal(page,base,errors,documents,label){
  await page.goto(base+names[0]);
  await ready(page);
  await page.locator('.lab-nav').evaluate(el=>el.dataset.identity='nav');
  await page.locator('.lab-footer').evaluate(el=>el.dataset.identity='footer');
  await page.screenshot({path:resolve(out,label+'-learning.png')});
  await page.locator('.lab-nav a').filter({hasText:/^Luna$/}).click();
  await page.waitForURL(base+names[1]);
  await page.locator('.luna-main').waitFor();
  await page.waitForFunction(()=>document.documentElement.dataset.page==='luna-ultracode-guide.html');
  await assertShell(page);
  assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 74, 28)');
  await page.screenshot({path:resolve(out,label+'-luna.png')});
  await page.locator('.lab-nav a').filter({hasText:/^學習中心$/}).click();
  await page.waitForURL(base+names[0]);
  await page.locator('.learning-main').waitFor();
  await page.locator('.task-card[href$="#tasks-title"]').click();
  await page.waitForURL(base+names[1]+'#tasks-title');
  await page.locator('#tasks-title').waitFor();
  await page.goBack();
  await page.waitForURL(base+names[0]);
  await page.locator('.learning-main').waitFor();
  await page.waitForFunction(()=>document.documentElement.dataset.page==='learning.html');
  await assertShell(page);
  assert.equal(documents.length,1,'client routing must not request another document');
  assert.deepEqual(errors,[]);
}
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width;
    test(label+' internal routing / persistent shell',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-internal',(page,errors,documents)=>exerciseInternal(page,base,errors,documents,label),{delay:100})));
    test(label+' same-tab query/hash after history navigation',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-same-tab',async(page,errors,documents)=>{
        await exerciseInternal(page,base,errors,documents,label+'-same-tab');
        const expected=base+names[1]+'?sample=1#tasks-title';
        await page.goto(expected);
        await checkUrl(page,expected);
        assert.deepEqual(errors,[]);
      },{delay:100})));
    for(const [variant,suffix] of [['query','?sample=1'],['hash','#tasks-title'],['combined','?sample=1#tasks-title']]){
      test(label+' fresh '+variant+' and reload',()=>withBrowser(launcher,viewport,(browser,base,v)=>
        withPage(browser,base,v,label+'-fresh-'+variant,async(page,errors)=>{
          await page.addInitScript(()=>{
            const original=history.replaceState.bind(history);
            window.__notesHistoryWrites=[];
            history.replaceState=function(state,unused,url){
              if(url!=null)window.__notesHistoryWrites.push(new URL(String(url),location.href).href);
              return original(state,unused,url);
            };
          });
          const expected=base+names[1]+suffix;
          await page.goto(expected);
          await checkUrl(page,expected);
          assert.ok((await page.evaluate(()=>window.__notesHistoryWrites)).every(url=>url===expected),'initial hydration must not rewrite URL');
          await page.reload();
          await checkUrl(page,expected);
          assert.ok((await page.evaluate(()=>window.__notesHistoryWrites)).every(url=>url===expected),'reload hydration must not rewrite URL');
          assert.deepEqual(errors,[]);
        })));
    }
    test(label+' static content without JS',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-no-js',async(page)=>{
        for(const name of names){
          await page.goto(base+name);
          await page.locator('h1').waitFor();
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://sodahsu.github.io/notes/'+name);
        }
      },{javaScriptEnabled:false})));
  }
}

// Keep the original failing test above; add independent controls to distinguish
// intercepted asset delivery from actual HTTP latency and normal navigation.
for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  for(const [variant,serverDelay] of [['unintercepted',0],['http-latency',100]]){
    const label='webkit-'+viewport.width+'-'+variant;
    test(label+' same-tab query/hash after history navigation',()=>withBrowser(webkit,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await exerciseInternal(page,base,errors,documents,label);
        const expected=base+names[1]+'?sample=1#tasks-title';
        const response=await page.goto(expected);
        assert.equal(response?.status(),200);
        await checkUrl(page,expected);
        assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay}));
  }
}
