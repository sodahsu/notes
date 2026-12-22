import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium,webkit} from 'playwright';
import {pilotRoutes} from '../route-registry.mjs';

const root=resolve('site'),out=resolve('artifacts/transitions');
const routes=pilotRoutes.filter(r=>!r.redirect).map(r=>r.filename);
const pairCount=routes.length*(routes.length-1);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const settle=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
async function serve(delay){
  const server=createServer(async(req,res)=>{
    try{
      let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(path.endsWith('/'))path+='index.html';
      const file=resolve(root,'.'+path);
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const bytes=await readFile(file);
      if(delay&&path.includes('/_nuxt-pilot/'))await new Promise(r=>setTimeout(r,delay));
      res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream','cache-control':'no-store'});res.end(bytes);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {base:'http://127.0.0.1:'+server.address().port+'/notes/',close:()=>new Promise(r=>server.close(r))};
}
async function headings(browser,base){
  const ctx=await browser.newContext({javaScriptEnabled:false});
  try{
    const page=await ctx.newPage(),map={};
    await ctx.route(url=>!url.href.startsWith(base),r=>r.abort());
    for(const route of routes){
      await page.goto(base+route);map[route]=(await page.locator('h1').innerText()).replace(/\s+/g,' ').trim();
    }
    assert.equal(new Set(Object.values(map)).size,routes.length,'headings must identify each page');
    return map;
  }finally{await ctx.close()}
}
// Euler circuit of all directed edges, so every ordered pair appears exactly once.
function circuit(nodes){
  const edges=new Map(nodes.map(a=>[a,nodes.filter(b=>b!==a)])),stack=[nodes[0]],result=[];
  while(stack.length){const a=stack.at(-1),next=edges.get(a).shift();if(next)stack.push(next);else result.push(stack.pop())}
  return result.reverse();
}
const walk=circuit(routes);
test('transition matrix covers every directed cross-page pair',()=>{
  const edges=walk.slice(1).map((b,i)=>walk[i]+' -> '+b);
  assert.equal(edges.length,pairCount);assert.equal(new Set(edges).size,pairCount);
});
async function installSampler(page,expected){
  await page.evaluate(expected=>{
    const norm=s=>(s||'').replace(/\s+/g,' ').trim();
    const visible=e=>{if(!e)return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility==='visible'&&s.display!=='none'&&Number(s.opacity)>0};
    const state={frames:[],nav:document.querySelector('nav[aria-label="全站導覽"]'),raf:0,phase:'initial'};
    const tick=()=>{
      const h=document.querySelector('h1'),main=document.querySelector('main'),nav=document.querySelector('nav[aria-label="全站導覽"]');
      const band=document.querySelector('.lab-hero-band,.pilot-band');
      const text=norm(h?.textContent),key=Object.keys(expected).find(k=>expected[k]===text)||null;
      const html=document.documentElement.dataset.page;
      state.frames.push({t:performance.now(),phase:state.phase,url:location.pathname,key,html,
        h1:document.querySelectorAll('h1').length,main:document.querySelectorAll('main').length,
        title:visible(h),content:visible(main),nav:visible(nav),sameNav:nav===state.nav,
        canvas:getComputedStyle(document.documentElement).backgroundColor,
        bandAnimation:band?getComputedStyle(band).animationName:null,
        scrollY:window.scrollY});
      state.raf=requestAnimationFrame(tick);
    };
    window.__notesTransition=state;state.raf=requestAnimationFrame(tick);
  },expected);
}
async function navigate(page,dest){
  return page.evaluate(dest=>{
    const expected=new URL(dest,location.href);
    const anchors=[...document.querySelectorAll('nav[aria-label="全站導覽"] a[href]'),...document.querySelectorAll('a[href]')];
    const a=anchors.find(a=>{
      if(a.closest('noscript')||a.hasAttribute('download')||a.target||!a.getClientRects().length)return false;
      const u=new URL(a.href);return u.origin===expected.origin&&u.pathname===expected.pathname&&!u.search&&!u.hash;
    });
    if(a){const label=a.textContent.trim();const href=a.href;a.click();return {method:'anchor',label,href}}
    // Not all direct page pairs are exposed in the UI. Test the same router
    // programmatically for these pairs, without adding artificial visible links.
    const router=document.querySelector('#__nuxt')?.__vue_app__?.config.globalProperties.$router;
    if(!router)throw Error('Nuxt router unavailable');
    void router.push('/'+dest);
    return {method:'router'};
  },dest);
}
async function waitPage(page,base,dest,expected){
  await page.waitForURL(base+dest);
  await page.waitForFunction(({dest,heading})=>document.documentElement.dataset.page===dest&&document.querySelector('h1')?.textContent.replace(/\s+/g,' ').trim()===heading,{dest,heading:expected[dest]});
  await settle(page);
}
async function run(launcher,viewport,delay,label){
  await mkdir(out,{recursive:true});
  const server=await serve(delay),browser=await launcher.launch();
  let context,page;const failures=[],moves=[],errors=[],documents=[],events=[],attempts=[],historyWrites=[];
  try{
    const expected=await headings(browser,server.base);
    context=await browser.newContext({viewport,hasTouch:viewport.width<500,recordVideo:{dir:out,size:viewport},reducedMotion:'no-preference'});
    await context.route(url=>!url.href.startsWith(server.base),r=>r.abort());
    page=await context.newPage();
    await page.exposeBinding('recordNotesHistoryWrite',(_,event)=>historyWrites.push(event));
    await page.addInitScript(()=>{
      for(const method of ['pushState','replaceState']){
        const original=history[method].bind(history);
        history[method]=function(...args){
          try{const result=original(...args);void window.recordNotesHistoryWrite({method,t:Date.now(),url:location.pathname,ok:true});return result}
          catch(e){void window.recordNotesHistoryWrite({method,t:Date.now(),url:location.pathname,ok:false,error:String(e)});throw e}
        };
      }
    });
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(/hydration.*mismatch/i.test(m.text()))errors.push(m.text());if(['warning','error'].includes(m.type()))events.push({type:m.type(),text:m.text(),url:page.url()})});
    page.on('requestfailed',r=>{if(r.url().startsWith(server.base))events.push({type:'requestfailed',url:r.url(),error:r.failure()?.errorText})});
    page.on('request',r=>{if(r.resourceType()==='document')documents.push(r.url())});
    await page.goto(server.base+walk[0]);await page.locator('[data-pilot-ready=true]').waitFor();await settle(page);
    await installSampler(page,expected);
    // Keep all evidence even if a particular transition fails.
    for(let i=1;i<walk.length;i++){
      const from=walk[i-1],dest=walk[i],phase='pair-'+i;
      await page.evaluate(p=>window.__notesTransition.phase=p,phase);
      const start=Date.now(),method=await navigate(page,dest);
      attempts.push({phase,dest,...method});
      await waitPage(page,server.base,dest,expected);
      moves.push({from,dest,phase,...method,ms:Date.now()-start});
    }
    // Long session: repeat a cross-topic route cycle 10 times (60 transitions).
    for(let i=0;i<60;i++){
      const dest=routes[(i+1)%routes.length],phase='soak-'+i;
      await page.evaluate(p=>window.__notesTransition.phase=p,phase);
      attempts.push({phase,dest,...await navigate(page,dest)});await waitPage(page,server.base,dest,expected);
    }
    // Overlapping real navigation intents, deliberately do not await route settle.
    for(let i=0;i<10;i++){
      const phase='rapid-'+i;
      await page.evaluate(p=>window.__notesTransition.phase=p,phase);
      const dest=routes[(i+2)%routes.length];
      const seq=[routes[(i+4)%routes.length],routes[(i+5)%routes.length],dest];
      await page.evaluate(async seq=>{
        const router=document.querySelector('#__nuxt')?.__vue_app__?.config.globalProperties.$router;
        if(!router)throw Error('Nuxt router unavailable');
        for(const name of seq){
          const a=[...document.querySelectorAll('nav a[href]')].find(a=>new URL(a.href).pathname.endsWith('/'+name));
          if(a)a.click();else void router.push('/'+name);
          await new Promise(r=>setTimeout(r,25));
        }
      },seq);
      await waitPage(page,server.base,dest,expected);
    }
  }catch(e){failures.push(String(e.stack||e))}
  finally{
    if(page){
      const frames=await page.evaluate(()=>{
        const state=window.__notesTransition;if(!state)return [];
        cancelAnimationFrame(state.raf);return state.frames;
      }).catch(()=>[]);
      // Identify mixed old/new styles or blank content on each sampled rAF.
      const bad=frames.filter(f=>!f.title||!f.content||!f.nav||!f.sameNav||f.h1!==1||f.main!==1||!f.key||f.key!==f.html||f.canvas!=='rgb(228, 228, 226)'||(f.bandAnimation&&f.bandAnimation!=='none'));
      const invalidPairs=moves.filter(m=>!frames.some(f=>f.phase===m.phase&&f.key===m.dest)||frames.some(f=>f.phase===m.phase&&f.key!==m.from&&f.key!==m.dest));
      if(moves.length!==pairCount)failures.push('Incomplete pair matrix: '+moves.length);
      if(!frames.length||bad.length)failures.push('Blank/mixed/style/animation frame count: '+bad.length+' of '+frames.length);
      if(invalidPairs.length)failures.push('Unexpected old or third page in pair: '+JSON.stringify(invalidPairs));
      if(documents.length!==1)failures.push('Unexpected HTML documents: '+documents.length);
      if(errors.length)failures.push('Browser errors: '+JSON.stringify(errors));
      const quotaErrors=events.filter(e=>/SecurityError.*history\.|history\.(?:pushState|replaceState).*100 times/i.test(e.text||e.error||''));
      if(quotaErrors.length||historyWrites.some(e=>!e.ok))failures.push('History API quota/write error');
      if(!historyWrites.length)failures.push('Missing History API instrumentation');
      const maxWrites10s=historyWrites.reduce((max,e)=>Math.max(max,historyWrites.filter(x=>x.t>=e.t-9999&&x.t<=e.t).length),0);
      await writeFile(resolve(out,label+'.json'),JSON.stringify({label,delay,moves,frames,bad,invalidPairs,documents,errors,events,attempts,historyWrites,maxWrites10s,failures},null,2));
      const video=page.video();
      await context.close();context=null;
      if(video)await video.saveAs(resolve(out,label+'.webm'));
    }
    await context?.close();await browser.close();await server.close();
  }
  assert.deepEqual(failures,[],label+'; see transition JSON and video');
}
for(const [name,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    test(name+' '+viewport.width+' full transition matrix, soak and rapid switch',{timeout:180000},()=>run(launcher,viewport,150,name+'-'+viewport.width));
  }
}
