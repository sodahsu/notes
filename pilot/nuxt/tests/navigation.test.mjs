import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, extname, sep } from 'node:path';
import { chromium, webkit } from 'playwright';
const root=resolve('site'), out=resolve('artifacts');
// Luna 併入 Codex 後（HUB-23），第二頁改用 Orca 入門頁：同樣使用 lab-nav、lab-footer 與 Hero 橘帶。
const names=['learning.html','index.html'];
const canonicalOf=name=>'https://sodahsu.github.io/notes/'+(name==='index.html'?'':name);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
test('SSG output retains metadata, content and exact legacy URLs',async()=>{
  for (const [i,name] of names.entries()){
    const html=await readFile(resolve(root,'notes',name),'utf8');
    assert.match(html,/<h1\b/);
    assert.match(html, i===0 ? /AI 實務學習中心/ : /AI 開發協作與工作流程/);
    assert.ok(html.includes(canonicalOf(name)));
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
    await context.route(interceptLocal ? '**/*' : (url => !url.href.startsWith(base)), async route=>{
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
// 平滑捲動途中連結仍在移動，點擊會落在空白處；等捲動位置連續 10 個畫格不變再操作。
async function scrollSettled(page){
  await page.evaluate(()=>new Promise(done=>{
    let last=scrollY,still=0;
    const check=()=>{still=scrollY===last?still+1:0;last=scrollY;if(still>=10)done();else requestAnimationFrame(check)};
    requestAnimationFrame(check);
  }));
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
  await page.locator('.lab-nav a').filter({hasText:/^Orca$/}).click();
  await page.waitForURL(base+names[1]);
  await page.locator('#journey').waitFor();
  await page.waitForFunction(()=>document.documentElement.dataset.page==='index.html');
  await assertShell(page);
  assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.equal(await page.locator('.lab-hero-band').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 74, 28)');
  await page.screenshot({path:resolve(out,label+'-orca.png')});
  await page.locator('.lab-nav a').filter({hasText:/^學習中心$/}).click();
  await page.waitForURL(base+names[0]);
  await page.locator('.learning-main').waitFor();
  await page.locator('.topic-link[href$="codex-models.html"]').click();
  await page.waitForURL(base+'codex-models.html');
  await page.locator('#luna-tasks').waitFor();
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
        const expected=base+names[1]+'?sample=1#journey';
        await page.goto(expected);
        await checkUrl(page,expected);
        assert.deepEqual(errors,[]);
      },{delay:100})));
    for(const [variant,suffix] of [['query','?sample=1'],['hash','#journey'],['combined','?sample=1#journey']]){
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
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonicalOf(name));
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
        const expected=base+names[1]+'?sample=1#journey';
        const response=await page.goto(expected);
        assert.equal(response?.status(),200);
        await checkUrl(page,expected);
        assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay}));
  }
}

// Sample renderable shell/content across animation frames during actual client
// navigation. This is a DOM/style continuity proxy, not a proof about pixels
// composited by physical Safari. Traces and endpoint screenshots remain evidence.
async function sampleTransition(page,href,expected,heading,label){
  await page.evaluate(()=>{
    const samples=[];
    const visible=e=>{
      if(!e)return false;
      const r=e.getBoundingClientRect(),style=getComputedStyle(e);
      return r.width>0&&r.height>0&&style.display!=='none'&&style.visibility!=='hidden'&&Number(style.opacity)>0;
    };
    const tick=()=>{
      const nav=document.querySelector('.lab-nav');
      const title=document.querySelector('h1');
      const band=document.querySelector('.lab-hero-band');
      samples.push({t:performance.now(),path:location.pathname,page:document.documentElement.dataset.page,
        nav:visible(nav),title:visible(title),titleText:title?.textContent?.trim()||'',
        band:visible(band),bandAnimation:band?getComputedStyle(band).animationName:null,
        canvas:getComputedStyle(document.documentElement).backgroundColor,
        navSame:nav===window.__pilotFrameCheck.nav});
      window.__pilotFrameCheck.raf=requestAnimationFrame(tick);
    };
    window.__pilotFrameCheck={samples,nav:document.querySelector('.lab-nav'),raf:0};
    window.__pilotFrameCheck.raf=requestAnimationFrame(tick);
  });
  let samples=[];
  try {
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await page.locator('.lab-nav a[href$="'+href+'"]').first().click();
    await page.waitForURL(expected);
    await page.locator('h1').filter({hasText:heading}).waitFor();
    await page.waitForFunction(name=>document.documentElement.dataset.page===name,href);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  } finally {
    samples=await page.evaluate(()=>{
      const state=window.__pilotFrameCheck;
      if(!state)return [];
      cancelAnimationFrame(state.raf);
      const samples=state.samples;
      delete window.__pilotFrameCheck;
      return samples;
    }).catch(()=>[]);
    await writeFile(resolve(out,label+'-frames.json'),JSON.stringify(samples,null,2));
  }
  assert.ok(samples.length>=2,'missing animation-frame evidence');
  assert.ok(samples.every(s=>s.nav&&s.navSame&&s.title&&s.band),'missing renderable shell/content during transition; see frame evidence');
  assert.ok(samples.every(s=>s.canvas==='rgb(228, 228, 226)'),'unexpected canvas color during transition');
  assert.ok(samples.every(s=>s.bandAnimation==='none'),'hero animation replays during transition');
}
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-paint-continuity';
    test(label,()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+names[0]);
        await ready(page);
        await page.screenshot({path:resolve(out,label+'-learning-before.png')});
        await sampleTransition(page,names[1],base+names[1],'AI 開發協作與工作流程',label+'-to-orca');
        await page.screenshot({path:resolve(out,label+'-orca.png')});
        await sampleTransition(page,names[0],base+names[0],'AI 實務學習中心',label+'-to-learning');
        await page.screenshot({path:resolve(out,label+'-learning-after.png')});
        assert.equal(documents.length,1,'paint-continuity test must use client routing');
        assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay:150}));
  }
}

// Codex keeps its existing special nav/footer presentation while reusing the
// same DOM shell and native lesson source. Exercise both directions and cold load.
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-codex';
    test(label+' client route, persistent shell, query/hash and reload',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+names[0]);await ready(page);
        const nav=page.locator('nav[aria-label="全站導覽"]'),footer=page.locator('footer');
        await nav.evaluate(el=>el.dataset.identity='nav');
        await footer.evaluate(el=>el.dataset.identity='footer');
        await nav.locator('a').filter({hasText:/^Codex$/}).click();
        await page.waitForURL(base+'codex-models.html');
        await page.locator('#models').waitFor();
        await page.waitForFunction(()=>document.documentElement.dataset.page==='codex-models.html');
        assert.equal(await nav.getAttribute('data-identity'),'nav');
        assert.equal(await footer.getAttribute('data-identity'),'footer');
        assert.equal(await nav.getAttribute('class'),'lab-nav');
        assert.equal(await page.locator('.pilot-band').evaluate(el=>getComputedStyle(el).animationName),'none');
        assert.equal(await page.locator('.pilot-band').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 74, 28)');
        await page.screenshot({path:resolve(out,label+'.png')});
        await nav.locator('a').filter({hasText:/^Orca$/}).click();
        await page.waitForURL(base+names[1]);
        await page.locator('#journey').waitFor();
        assert.equal(await nav.getAttribute('data-identity'),'nav');
        assert.equal(await footer.getAttribute('data-identity'),'footer');
        assert.equal(documents.length,1);
        await page.goBack();await page.waitForURL(base+'codex-models.html');
        await page.locator('#models').waitFor();
        assert.deepEqual(errors,[]);
        const expected=base+'codex-models.html?sample=1#models';
        await page.goto(expected);await checkUrl(page,expected);
        await page.reload();await checkUrl(page,expected);
        assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay:100}));
    test(label+' static content without JS',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-no-js',async(page)=>{
        await page.goto(base+'codex-models.html#models');
        await page.locator('#models').waitFor();
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://sodahsu.github.io/notes/codex-models.html');
      },{javaScriptEnabled:false})));
  }
}

// All previously verified cases remain mandatory. Exercise stateful lessons
// with actual router transitions and direct-entry/reload/legacy alias URLs.
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-all-lessons';
    test(label+' Orca missions, case query, guide details and persistent shell',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-orca',async(page,errors,documents)=>{
        await page.goto(base+names[0]);await ready(page);
        const nav=page.locator('nav[aria-label="全站導覽"]'),footer=page.locator('footer');
        await nav.evaluate(el=>el.dataset.identity='nav');await footer.evaluate(el=>el.dataset.identity='footer');
        await nav.locator('a').filter({hasText:/^Orca$/}).click();await page.waitForURL(base+'index.html');
        await page.locator('#mission-design').click();
        assert.equal(await page.locator('#missionPanel').getAttribute('aria-labelledby'),'mission-design');
        assert.equal(await page.locator('#missionResult').isVisible(),true);
        await page.locator('#missionPromptDetails summary').click();
        assert.ok((await page.locator('#missionPrompt').inputValue()).length>30);
        await page.locator('#missionGuide').click();await page.waitForURL(base+'guide.html?case=tutorial-design#tutorialLab');
        await page.locator('#tutorial-design[aria-selected=true]').waitFor();
        const first=await page.locator('#tutorialPrompt').inputValue();
        await page.locator('#tutorialNext').click();assert.notEqual(await page.locator('#tutorialPrompt').inputValue(),first);
        await page.locator('#tutorialPrev').click();assert.equal(await page.locator('#tutorialPrompt').inputValue(),first);
        await page.locator('#crossroles summary',{hasText:'12 種職能各負責什麼'}).click();
        await page.locator('#crossroles a.role-jump[href="#role-sa"]').click();
        assert.equal(await page.locator('#role-sa').evaluate(el=>el.open),true);
        assert.equal(await nav.getAttribute('data-identity'),'nav');assert.equal(await footer.getAttribute('data-identity'),'footer');
        assert.equal(documents.length,1);assert.deepEqual(errors,[]);
      },{interceptLocal:false})));
    test(label+' Claude practice, image dialog, deep links and return',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-claude',async(page,errors,documents)=>{
        await page.goto(base+names[0]);await ready(page);
        const nav=page.locator('nav[aria-label="全站導覽"]');
        await nav.evaluate(el=>el.dataset.identity='nav');
        await nav.locator('a').filter({hasText:/^Claude$/}).click();await page.waitForURL(base+'claude-guide.html');
        await page.locator('#guide-next').waitFor();
        const step=await page.locator('#step-title').innerText();
        await page.locator('#guide-next').click();assert.notEqual(await page.locator('#step-title').innerText(),step);
        const image=page.locator('#guide-image');await image.waitFor();await image.click();
        await page.locator('#image-dialog[open]').waitFor();
        await page.locator('#close-image').click();await page.locator('#image-dialog').waitFor({state:'hidden'});
        assert.equal(await image.evaluate(el=>el===document.activeElement),true);
        await nav.locator('a').filter({hasText:/^學習中心$/}).click();await page.waitForURL(base+names[0]);
        // 學習中心不再有直達章節的任務卡（HUB-13）；改從專題卡進 Claude，再用章節索引直達 #ch7。
        await page.locator('.topic-link[href$="claude-guide.html"]').click();await page.waitForURL(base+'claude-guide.html');
        await page.locator('.lab-page-header nav a[href$="#library"]').click();await page.waitForURL(base+'claude-guide.html#library');
        await scrollSettled(page);
        await page.locator('.chapter-nav a[href$="#ch7"]').click();await page.waitForURL(base+'claude-guide.html#ch7');
        await page.locator('#ch7').waitFor({state:'attached'});
        assert.equal(await page.locator('#ch7').evaluate(el=>el.tagName==='DETAILS'?el.open:!el.closest('details')||el.closest('details').open),true);
        assert.equal(await nav.getAttribute('data-identity'),'nav');assert.equal(documents.length,1);assert.deepEqual(errors,[]);
      },{interceptLocal:false})));
    test(label+' aliases and old anchors',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label+'-aliases',async(page,errors)=>{
        for(const alias of ['', 'index.html','orca-openspec-designer-guide-with-ui.html']){
          await page.goto(base+alias);await ready(page);
          assert.equal(page.url(),base+alias);
          assert.equal(await page.locator('.mission-tab').count(),3);
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://sodahsu.github.io/notes/');
          await page.goto(base+alias+'#role-sa');await page.waitForURL(base+'guide.html#role-sa');
          await ready(page);assert.equal(await page.locator('#role-sa').evaluate(el=>el.open),true);
        }
        const expected=base+'guide.html?case=tutorial-engineering#tutorialLab';
        await page.goto(expected);await checkUrl(page,expected);
        await page.locator('#tutorial-engineering[aria-selected=true]').waitFor();
        await page.reload();await checkUrl(page,expected);
        await page.locator('#tutorial-engineering[aria-selected=true]').waitFor();
        assert.deepEqual(errors,[]);
      },{interceptLocal:false})));
  }
}

for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  test(engine+' all static entries including home aliases without JavaScript',()=>withBrowser(launcher,{width:390,height:844},(browser,base,v)=>
    withPage(browser,base,v,engine+'-all-no-js',async page=>{
      for(const [name,canonical] of [['',''],['index.html',''],['orca-openspec-designer-guide-with-ui.html',''],['guide.html','guide.html'],['claude-guide.html','claude-guide.html'],['codex-models.html','codex-models.html'],['learning.html','learning.html'],['luna-ultracode-guide.html','codex-models.html']]){
        await page.goto(base+name);
        await page.locator('h1').waitFor();
        assert.ok((await page.locator('main').textContent()).trim().length>100,name+' missing main content');
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://sodahsu.github.io/notes/'+canonical);
        if(canonical==='')assert.equal(await page.locator('.mission-tab').count(),3);
      }
    },{javaScriptEnabled:false})));
}

// Regression: inline lesson cross-links must not bypass the Nuxt router.
// Preserve native anchor behavior when JS is unavailable.
for (const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]) {
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-codex-inline';
    test(label+' cross-topic inline links preserve document and shell',()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+'codex-models.html');await ready(page);
        const nav=page.locator('nav[aria-label="全站導覽"]');
        await nav.evaluate(el=>el.dataset.identity='inline-nav');
        await page.evaluate(()=>window.__notesInlineDocument=1);
        await page.getByRole('link',{name:'延伸：Luna × UltraCode 分工 →',exact:true}).click();
        await page.waitForURL(base+'codex-models.html#luna');
        await page.locator('#luna').waitFor();
        assert.equal(await nav.getAttribute('data-identity'),'inline-nav');
        await page.goBack();await page.waitForURL(base+'codex-models.html');
        await page.getByRole('link',{name:'Orca 完整協作教學 →',exact:true}).click();
        await page.waitForURL(base+'guide.html#orchestration');
        await page.locator('#orchestration').waitFor();
        assert.equal(await nav.getAttribute('data-identity'),'inline-nav');
        assert.equal(await page.evaluate(()=>window.__notesInlineDocument),1);
        assert.equal(documents.length,1,'inline links must not request a new HTML document');
        assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay:100}));
  }
  test(engine+' inline Codex links work without JS',()=>withBrowser(launcher,{width:390,height:844},(browser,base,v)=>
    withPage(browser,base,v,engine+'-codex-inline-no-js',async page=>{
      await page.goto(base+'codex-models.html');
      await page.getByRole('link',{name:'Orca 完整協作教學 →',exact:true}).click();
      await page.waitForURL(base+'guide.html#orchestration');
      assert.equal(await page.locator('#orchestration').count(),1);
    },{javaScriptEnabled:false})));
}

// The custom navigation anchor must explicitly opt into Nuxt's slot prefetch.
// Read hashed module URLs from the built HTML rather than hardcode chunk names.
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  test(engine+' navigation intent prefetches Claude before click',()=>withBrowser(launcher,{width:1280,height:800},(browser,base,v)=>
    withPage(browser,base,v,engine+'-intent-prefetch',async(page,errors,documents)=>{
      const modulePaths=async name=>{
        const html=await readFile(resolve(root,'notes',name),'utf8');
        return [...html.matchAll(/<link\b[^>]*rel="modulepreload"[^>]*href="([^"]+\.js)"/g)].map(m=>m[1]);
      };
      const initial=new Set(await modulePaths('learning.html'));
      const target=(await modulePaths('claude-guide.html')).filter(p=>!initial.has(p));
      assert.ok(target.length,'expected at least one Claude-specific module');
      const loaded=new Set();
      page.on('response',r=>{if(r.ok())loaded.add(new URL(r.url()).pathname)});
      await page.goto(base+'learning.html');await ready(page);
      const link=page.locator('nav[aria-label="全站導覽"] a').filter({hasText:/^Claude$/});
      await link.focus();
      await page.waitForFunction(paths=>paths.some(p=>performance.getEntriesByType('resource').some(e=>new URL(e.name).pathname===p)),target);
      assert.ok(target.some(p=>loaded.has(p)),'target module must respond before navigation');
      assert.equal(page.url(),base+'learning.html');
      await link.click();await page.waitForURL(base+'claude-guide.html');
      await page.locator('#guide-next').waitFor();
      assert.equal(documents.length,1);assert.deepEqual(errors,[]);
    },{interceptLocal:false}),{serverDelay:150}));
}

// #68: screenshot-visible mission card alignment, across actual breakpoints.
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const width of [320,390,768,1024,1280,1440]){
    const label=engine+'-'+width+'-mission-alignment';
    test(label,()=>withBrowser(launcher,{width,height:900},(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+'index.html#journey');await ready(page);
        await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
        const measure=()=>page.evaluate(()=>{
          const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
          const section=document.querySelector('#journey'),meta=section.querySelector('.lab-section-meta');
          return {viewport:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,meta:rect(meta),label:rect(meta.querySelector('span')),eyebrow:rect(meta.querySelector('small')),cards:[...section.querySelectorAll('.mission-tab')].map(e=>({box:rect(e),number:rect(e.querySelector('.mission-n')),title:rect(e.querySelector('strong')),hint:rect(e.querySelector('small'))}))};
        });
        const verify=m=>{
          assert.equal(m.cards.length,3);assert.ok(m.overflow<=2,'horizontal overflow');
          for(const x of [m.meta,m.label,m.eyebrow,...m.cards.flatMap(c=>[c.box,c.number,c.title,c.hint])])assert.ok(x.x>=-1&&x.right<=m.viewport+1,'element outside viewport: '+JSON.stringify(x));
          if(width>=768){
            for(const key of ['box','number','title','hint']){
              const ys=m.cards.map(c=>c[key].y);assert.ok(Math.max(...ys)-Math.min(...ys)<=2,key+' row misaligned '+JSON.stringify(ys));
            }
          }else{
            assert.ok(m.cards.every((c,i)=>i===0||c.box.y>=m.cards[i-1].box.bottom-1),'mobile cards overlap');
            assert.ok(m.cards.every(c=>Math.abs(c.box.x-m.cards[0].box.x)<=1),'mobile not single column');
          }
        };
        const initial=await measure();verify(initial);
        await page.locator('#journey').screenshot({path:resolve(out,label+'-initial.png'),animations:'disabled'});
        const tabs=page.locator('.mission-tab');
        for(let i=0;i<3;i++){
          await tabs.nth(i).click();assert.equal(await tabs.nth(i).getAttribute('aria-selected'),'true');
          assert.equal(await page.locator('#missionResult').isVisible(),true);
          const mission=JSON.parse(await page.locator('#missionData').textContent())[i];
          assert.equal(await page.locator('#missionAfterTitle').innerText(),mission.afterTitle);
          assert.deepEqual(await page.locator('#missionOutputs li').allTextContents(),mission.outputs.map(([label,text])=>label+text));
          assert.equal(await page.locator('#'+'reveal' + 'Mission').count(),0);assert.equal(await page.locator('.'+'skele' + 'ton').count(),0);
          verify(await measure());
        }
        await tabs.nth(2).focus();await tabs.nth(2).press('Home');assert.equal(await tabs.nth(0).getAttribute('aria-selected'),'true');assert.equal(await page.locator('#missionResult').isVisible(),true);
        verify(await measure());
        await writeFile(resolve(out,label+'.json'),JSON.stringify({initial,final:await measure()},null,2));
        assert.equal(documents.length,1);assert.deepEqual(errors,[]);
      },{interceptLocal:false})));
  }
}

// #72: verify actual text bounds, not just card boxes (overflow:clip can hide overflow).
async function assertJourneyReflow(page,label){
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const metrics=await page.evaluate(()=>{
    const section=document.querySelector('#journey'),vv=visualViewport;
    const rect=r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width});
    const sectionRect=rect(section.getBoundingClientRect());
    const texts=[];
    const walker=document.createTreeWalker(section,NodeFilter.SHOW_TEXT);
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      if(!node.textContent.trim()||node.parentElement.closest('.sr-only,noscript,[aria-hidden=true]'))continue;
      const range=document.createRange();range.selectNodeContents(node);
      for(const r of range.getClientRects())if(r.width&&r.height)texts.push({text:node.textContent.trim().slice(0,80),...rect(r)});
    }
    const cards=[...section.querySelectorAll('.mission-tab')].map(e=>rect(e.getBoundingClientRect()));
    const root=section.closest('.index-page');
    const container=section.closest('.lab-container');
    const box=selector=>rect(section.querySelector(selector).getBoundingClientRect());
    return {wide:matchMedia('(min-width: 768px)').matches,columnGap:parseFloat(getComputedStyle(section).columnGap)||0,container:rect(container.getBoundingClientRect()),missions:box('.missions'),panel:box('.try-panel'),desc:box('.section-desc'),innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,dpr:devicePixelRatio,cssZoom:getComputedStyle(document.documentElement).zoom,visual:{width:vv.width,scale:vv.scale,left:vv.offsetLeft},section:sectionRect,root:rect(root.getBoundingClientRect()),meta:rect(section.querySelector('.lab-section-meta').getBoundingClientRect()),title:rect(section.querySelector('.lab-section-title').getBoundingClientRect()),cards,texts};
  });
  await writeFile(resolve(out,label+'.json'),JSON.stringify(metrics,null,2));
  const m=metrics;
  assert.ok(m.scrollWidth<=m.clientWidth+2,'document overflow');
  assert.ok(m.section.left>=8&&m.section.right<=m.clientWidth-8,'missing reading gutter '+JSON.stringify(m.section));
  assert.ok(Math.abs(m.section.left-m.container.left)<=1&&Math.abs(m.section.right-m.container.right)<=1,'reading area does not match outer container '+JSON.stringify({section:m.section,container:m.container}));
  assert.ok(m.section.width<=1201,'reading area exceeds max width');
  assert.ok(Math.abs(m.section.left-(m.clientWidth-m.section.right))<=2,'reading area not centered');
  const blocks={title:m.title,desc:m.desc,missions:m.missions,panel:m.panel};
  let contentLeft=m.section.left;
  if(m.wide){
    assert.ok(m.meta.right<=m.title.left+1,'chapter label should be left of title');
    assert.ok(Math.abs(m.meta.top-m.title.top)<=2,'chapter label and title should share a row');
    assert.ok(Math.abs(m.meta.left-m.section.left)<=1,'chapter label should start at section edge');
    // 第 4 欄左緣＝三個欄寬加三個欄距。
    contentLeft=m.section.left+3*((m.section.width-11*m.columnGap)/12+m.columnGap);
  }else{
    assert.ok(m.meta.bottom<=m.title.top+1,'chapter label should be above title');
    for(const [name,b] of Object.entries(blocks))if(name!=='desc')assert.ok(Math.abs(b.right-m.section.right)<=1,name+' should fill single column');
  }
  for(const [name,b] of Object.entries(blocks))assert.ok(Math.abs(b.left-contentLeft)<=2,name+' left edge misaligned '+JSON.stringify({expected:contentLeft,actual:b.left}));
  if(m.wide)for(const name of ['title','missions','panel'])assert.ok(Math.abs(blocks[name].right-m.section.right)<=1,name+' should end at section edge');
  else assert.ok(m.cards.every((c,i)=>Math.abs(c.left-m.cards[0].left)<=1&&(i===0||c.top>=m.cards[i-1].bottom-1)),'mission cards not single column');
  for(const x of [...m.cards,...m.texts])assert.ok(x.left>=m.section.left-1&&x.right<=m.section.right+1,'clipped text or control '+JSON.stringify(x));
  return m;
}
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const width of [820,960,1128,1200,1536]){
    const label=engine+'-'+width+'-journey-reflow';
    test(label,()=>withBrowser(launcher,{width,height:900},(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+'index.html#journey');await ready(page);
        const tabs=page.locator('.mission-tab');
        for(let i=0;i<3;i++){
          await tabs.nth(i).click();await assertJourneyReflow(page,label+'-'+i);
        }
        await page.locator('#missionPromptDetails summary').click();await assertJourneyReflow(page,label+'-prompt');
        await page.locator('#journey').scrollIntoViewIfNeeded();await page.screenshot({path:resolve(out,label+'-viewport.png')});
        assert.equal(documents.length,1);assert.deepEqual(errors,[]);
      },{interceptLocal:false})));
  }
}
for(const zoom of [1.25,1.5,2]){
  const label='chromium-real-zoom-'+Math.round(zoom*100)+'-journey';
  test(label,{timeout:90000},()=>withBrowser(chromium,{width:1280,height:900},async(_,base)=>{
    const profile=await mkdtemp(resolve(tmpdir(),'notes-journey-zoom-'));
    let context;
    try{
      await mkdir(resolve(profile,'Default'));
      await writeFile(resolve(profile,'Default/Preferences'),JSON.stringify({partition:{default_zoom_level:{x:Math.log(zoom)/Math.log(1.2)}}}));
      context=await chromium.launchPersistentContext(profile,{channel:'chromium',headless:true,viewport:null,args:['--window-size=1280,900']});
      await context.route(url=>!url.href.startsWith(base),r=>r.abort());
      const page=context.pages()[0]||await context.newPage();
      await page.goto(base+'index.html#journey');await ready(page);
      const m=await assertJourneyReflow(page,label+'-initial');
      assert.ok(Math.abs(m.dpr-zoom)<.05&&m.visual.scale===1&&m.cssZoom==='1','real browser zoom not applied: '+JSON.stringify({dpr:m.dpr,visual:m.visual,cssZoom:m.cssZoom}));
      await page.locator('.mission-tab').nth(2).click();
      await assertJourneyReflow(page,label+'-selected');
      await page.evaluate(()=>document.querySelector('#journey').scrollIntoView({block:'start',inline:'nearest'}));
      const cdp=await context.newCDPSession(page);
      try{
        const v=(await cdp.send('Page.getLayoutMetrics')).cssVisualViewport;
        const {data}=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
        const png=Buffer.from(data,'base64');
        assert.ok(Math.abs(png.readUInt32BE(16)-Math.round(v.clientWidth*m.dpr))<=1,'screenshot does not cover physical viewport');
        await writeFile(resolve(out,label+'.png'),png);
      }finally{await cdp.detach()}
    }finally{await context?.close();await rm(profile,{recursive:true,force:true})}
  }));
}
