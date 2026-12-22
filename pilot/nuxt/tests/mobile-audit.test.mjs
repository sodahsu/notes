import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium,webkit} from 'playwright';
import {pilotRoutes} from '../route-registry.mjs';
const root=resolve('site'),out=resolve('artifacts/mobile');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
async function serve(){
  const server=createServer(async(req,res)=>{
    try{
      let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(path.endsWith('/'))path+='index.html';
      const file=resolve(root,'.'+path);
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const bytes=await readFile(file);
      if(path.includes('/_nuxt-pilot/'))await new Promise(r=>setTimeout(r,100));
      res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});res.end(bytes);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {base:'http://127.0.0.1:'+server.address().port+'/notes/',close:()=>new Promise(r=>server.close(r))};
}
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
  for(const width of [320,375,390,430]){
    test(engine+' '+width+' mobile reading, touch and lab performance audit',{timeout:120000},async()=>{
      await mkdir(out,{recursive:true});
      const server=await serve(),browser=await launcher.launch(),report=[],failures=[];
      try{
        for(const {filename} of pilotRoutes){
          const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
          try{
            await context.route(url=>!url.href.startsWith(server.base),r=>r.abort());
            await context.addInitScript(()=>{
              const supported=PerformanceObserver.supportedEntryTypes||[];
              const data={lcp:null,cls:null,events:[],supported:[...supported]};
              window.__mobilePerf=data;
              if(supported.includes('largest-contentful-paint'))new PerformanceObserver(list=>{for(const e of list.getEntries())data.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});
              if(supported.includes('layout-shift')){
                data.cls=0;let first=0,last=0,sum=0;
                new PerformanceObserver(list=>{for(const e of list.getEntries()){
                  if(e.hadRecentInput)continue;
                  if(!first||e.startTime-last>1000||e.startTime-first>5000){first=e.startTime;sum=0}
                  last=e.startTime;sum+=e.value;data.cls=Math.max(data.cls,sum);
                }}).observe({type:'layout-shift',buffered:true});
              }
              if(supported.includes('event'))new PerformanceObserver(list=>{for(const e of list.getEntries())if(e.interactionId)data.events.push({id:e.interactionId,duration:e.duration,name:e.name})}).observe({type:'event',buffered:true,durationThreshold:16});
            });
            const page=await context.newPage(),errors=[];
            page.on('pageerror',e=>errors.push(e.message));
            await page.goto(server.base+filename);
            // 轉址頁（HUB-23）載入後立即離開；等它抵達目的頁再量，否則量到一半執行環境會被銷毀。
            if(filename==='luna-ultracode-guide.html')await page.waitForURL(url=>url.pathname.endsWith('/codex-models.html'));
            await page.locator('[data-pilot-ready=true]').waitFor();
            await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
            const metrics=await page.evaluate(()=>{
              const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).display!=='none';
              const nav=[...document.querySelectorAll('nav[aria-label="全站導覽"] a')].filter(visible).map(e=>{const r=e.getBoundingClientRect();return {text:e.textContent.trim(),w:r.width,h:r.height,x:r.x,y:r.y}});
              const targets=[...document.querySelectorAll('main button,main summary,main a[href]')].filter(visible).map(e=>{const r=e.getBoundingClientRect();return {text:e.textContent.trim().slice(0,60),w:r.width,h:r.height,tag:e.tagName}}).filter(x=>x.w<24||x.h<24);
              const blocks=[...document.querySelectorAll('main table,main pre')].filter(visible).map(e=>{let box=e;while(box.parentElement&&box!==document.body&&!/auto|scroll/.test(getComputedStyle(box).overflowX))box=box.parentElement;return {tag:e.tagName,width:e.scrollWidth,contained:box!==document.body}});
              const images=[...document.querySelectorAll('main img')].map(e=>({src:e.getAttribute('src')?.slice(0,100),loading:e.loading,width:e.getAttribute('width'),height:e.getAttribute('height'),ratio:getComputedStyle(e).aspectRatio,complete:e.complete,naturalWidth:e.naturalWidth}));
              const p=window.__mobilePerf;
              return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,nav,smallTargets:targets,blocks,images,lcp:p.lcp,cls:p.cls,supported:p.supported,mainText:document.querySelector('main')?.textContent.trim().length||0};
            });
            // This is a lab sample, not field INP. Capture a real touch on a
            // visible cross-topic nav link and event timing when supported.
            const target=filename==='learning.html'?'codex-models.html':'learning.html';
            const link=page.locator('nav[aria-label="全站導覽"] a[href$="'+target+'"]').last();
            const before=Date.now();await link.tap();
            await page.waitForURL(server.base+target);
            await page.waitForFunction(name=>document.documentElement.dataset.page===name,target);
            await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
            const interaction=await page.evaluate(()=>window.__mobilePerf.events);
            report.push({filename,...metrics,tapToSettledMs:Date.now()-before,eventTimingSamples:interaction,errors});
            if(metrics.documentWidth>metrics.viewport+2)failures.push(filename+' horizontal overflow: '+metrics.documentWidth+' > '+metrics.viewport);
            if(metrics.mainText<100||errors.length)failures.push(filename+' missing content or browser error');
            if(metrics.nav.length<4)failures.push(filename+' missing navigation');
          }catch(e){failures.push(filename+': '+String(e.stack||e))}
          finally{await context.close()}
        }
      }finally{
        await writeFile(resolve(out,engine+'-'+width+'.json'),JSON.stringify({engine,width,networkDelayMs:100,fontNetwork:'blocked equally; fallback',report,failures},null,2));
        await browser.close();await server.close();
      }
      assert.equal(report.length,6,'incomplete mobile audit');assert.deepEqual(failures,[]);
    });
  }
}
