import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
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
  // Real #64 artifact 16524978405: all four WebKit transitions contained
  // a new h1 but the prior page's CSS key for one animation frame.
  const titleKeys={'AI 實務學習與應用指南':'learning.html','Luna × UltraCode':'luna-ultracode-guide.html'};
  assert.ok(samples.every(s=>titleKeys[s.titleText]===s.page),'new content rendered under previous page CSS scope; inspect frame evidence');
}
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-paint-continuity';
    test(label,()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+names[0]);
        await ready(page);
        await page.screenshot({path:resolve(out,label+'-learning-before.png')});
        await sampleTransition(page,names[1],base+names[1],'Luna × UltraCode',label+'-to-luna');
        await page.screenshot({path:resolve(out,label+'-luna.png')});
        await sampleTransition(page,names[0],base+names[0],'AI 實務學習與應用指南',label+'-to-learning');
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
        assert.equal(await nav.getAttribute('class'),'site-nav');
        assert.equal(await page.locator('.pilot-band').evaluate(el=>getComputedStyle(el).animationName),'none');
        assert.equal(await page.locator('.pilot-band').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 74, 28)');
        await page.screenshot({path:resolve(out,label+'.png')});
        await nav.locator('a').filter({hasText:/^Luna$/}).click();
        await page.waitForURL(base+names[1]);
        await page.locator('.luna-main').waitFor();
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
        await page.locator('#revealMission').click();assert.equal(await page.locator('#missionResult').isVisible(),true);
        await page.locator('#missionPromptDetails summary').click();
        assert.ok((await page.locator('#missionPrompt').inputValue()).length>30);
        await page.locator('#missionGuide').click();await page.waitForURL(base+'guide.html?case=tutorial-design#tutorialLab');
        await page.locator('#tutorial-design[aria-selected=true]').waitFor();
        const first=await page.locator('#tutorialPrompt').inputValue();
        await page.locator('#tutorialNext').click();assert.notEqual(await page.locator('#tutorialPrompt').inputValue(),first);
        await page.locator('#tutorialPrev').click();assert.equal(await page.locator('#tutorialPrompt').inputValue(),first);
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
        await page.locator('.task-card[href$="#ch7"]').click();await page.waitForURL(base+'claude-guide.html#ch7');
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
      for(const [name,canonical] of [['',''],['index.html',''],['orca-openspec-designer-guide-with-ui.html',''],['guide.html','guide.html'],['claude-guide.html','claude-guide.html'],['codex-models.html','codex-models.html'],['learning.html','learning.html'],['luna-ultracode-guide.html','luna-ultracode-guide.html']]){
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
        await page.getByRole('link',{name:'延伸：Luna × UltraCode 派工指南 →',exact:true}).click();
        await page.waitForURL(base+'luna-ultracode-guide.html');
        await page.locator('.luna-main').waitFor();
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

// Expand atomic content/style sampling to all six lessons, including the
// different Codex shell and the Orca full guide. The old page may remain
// while an async chunk loads, but its CSS must match the actual rendered h1.
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const label=engine+'-'+viewport.width+'-atomic-all-pages';
    test(label,()=>withBrowser(launcher,viewport,(browser,base,v)=>
      withPage(browser,base,v,label,async(page,errors,documents)=>{
        await page.goto(base+'learning.html');await ready(page);
        const titleKeys={'AI 實務學習與應用指南':'learning.html','AI 開發協作與工作流程':'index.html','從一件你想完成的工作開始':'guide.html','Claude App':'claude-guide.html','Codex 模型與推理程度':'codex-models.html','Luna × UltraCode':'luna-ultracode-guide.html'};
        const nav=page.locator('nav[aria-label="全站導覽"]');
        await nav.evaluate(el=>el.dataset.identity='atomic-nav');
        await page.evaluate(()=>{
          const frames=[];const original=document.querySelector('nav[aria-label="全站導覽"]');
          const state={frames,id:0};
          const visible=el=>!!el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none';
          const tick=()=>{
            const title=document.querySelector('h1'),nav=document.querySelector('nav[aria-label="全站導覽"]');
            const band=document.querySelector('.lab-hero-band,.pilot-band');
            frames.push({t:performance.now(),path:location.pathname,page:document.documentElement.dataset.page,title:title?.textContent?.replace(/\s+/g,' ').trim()||'',titleVisible:visible(title),navSame:nav===original,navVisible:visible(nav),bandAnimation:band?getComputedStyle(band).animationName:null});
            state.id=requestAnimationFrame(tick);
          };
          window.__atomicFrames=state;state.id=requestAnimationFrame(tick);
        });
        const move=async(label,path,title)=>{
          await nav.getByRole('link',{name:label,exact:true}).click();
          await page.waitForURL(base+path);
          await page.locator('h1').filter({hasText:title}).waitFor();
          await page.waitForFunction(key=>document.documentElement.dataset.page===key,path);
          await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        };
        let frames=[];
        try{
          await move('Claude','claude-guide.html','Claude App');
          await move('Orca','index.html','AI 開發協作與工作流程');
          await page.getByRole('link',{name:'查看完整操作手冊 →',exact:true}).click();
          await page.waitForURL(base+'guide.html');
          await page.locator('h1').filter({hasText:'從一件你想完成的工作開始'}).waitFor();
          await page.waitForFunction(()=>document.documentElement.dataset.page==='guide.html');
          await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
          await move('Codex','codex-models.html','Codex 模型與推理程度');
          await move('Luna','luna-ultracode-guide.html','Luna × UltraCode');
          await move('學習中心','learning.html','AI 實務學習與應用指南');
        }finally{
          frames=await page.evaluate(()=>{const s=window.__atomicFrames;if(!s)return [];cancelAnimationFrame(s.id);delete window.__atomicFrames;return s.frames}).catch(()=>[]);
          await writeFile(resolve(out,label+'-frames.json'),JSON.stringify(frames,null,2));
        }
        assert.ok(frames.length>=12,'missing frame evidence');
        assert.equal(new Set(frames.map(f=>f.title)).size,6,'all six lessons must be observed');
        assert.ok(frames.every(f=>titleKeys[f.title]===f.page&&f.titleVisible&&f.navSame&&f.navVisible),'page content/CSS scope or shell inconsistent during navigation');
        assert.ok(frames.every(f=>f.bandAnimation===null||f.bandAnimation==='none'),'hero animation replayed');
        assert.equal(documents.length,1);assert.deepEqual(errors,[]);
      },{interceptLocal:false}),{serverDelay:150}));
  }
}
