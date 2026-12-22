// A strict geometry/style regression gate with screenshot evidence.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createRequire } from 'node:module';
const { chromium,webkit } = createRequire(resolve(process.env.SSG_PARITY_PACKAGE_JSON || 'package.json'))('playwright');
const [baseline,candidate,original]=process.argv.slice(2);
if(!baseline||!candidate)throw Error('Usage: node tests/ssg-visual.mjs <baseline> <candidate>');
const out=resolve(process.env.SSG_VISUAL_OUTPUT||'artifacts/visual');
// luna-ultracode-guide.html 是轉址頁（HUB-23），載入即離開，不做截圖比對；內容由 codex-models.html 涵蓋。
const names=['index.html','learning.html','guide.html','claude-guide.html','codex-models.html'];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2'};
async function serve(dir){
  const root=resolve(dir);
  const server=createServer(async(req,res)=>{
    try{
      const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(!path.startsWith('/notes/')){res.writeHead(404).end();return}
      const file=resolve(root,path.slice(7)||'index.html');
      if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
      const body=await readFile(file);res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});res.end(body);
    }catch{if(!res.headersSent)res.writeHead(404);res.end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {base:'http://127.0.0.1:'+server.address().port+'/notes/',close:()=>new Promise(r=>server.close(r))};
}
await mkdir(out,{recursive:true});
const a=await serve(baseline),b=await serve(candidate),o=original?await serve(original):null;
const results=[];
async function capture(page,base,name,tag,isCandidate){
  await page.goto(base+name,{waitUntil:'load'});
  if(isCandidate)await page.locator('[data-pilot-ready=true]').waitFor();
  await page.locator('h1').waitFor();
  await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'});
  await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const png=await page.screenshot({path:resolve(out,tag+'.png'),animations:'disabled'});
  const metrics=await page.evaluate(()=>{
    const selectors=['nav[aria-label="全站導覽"]','.lab-page-header,.page-bar','.lab-page-header small,.page-bar .page-brand small','h1','.lab-hero-band,.pilot-band','main','footer'];
    const metrics=selectors.map(selector=>{
      const el=document.querySelector(selector);if(!el)return {selector,missing:true};
      const r=el.getBoundingClientRect(),s=getComputedStyle(el);
      return {selector,rect:[r.x,r.y,r.width,r.height],style:{color:s.color,background:s.backgroundColor,font:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,border:s.borderTopColor,display:s.display}};
    });
    return {metrics,body:getComputedStyle(document.body).backgroundColor,overflow:document.documentElement.scrollWidth-window.innerWidth};
  });
  return {...metrics,png};
}
// Compare pixels from paired screenshots in the same browser, not across engines.
async function comparePixels(page,before,after){
  return page.evaluate(async({before,after})=>{
    const pixels=async base64=>{
      const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
      const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
      const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;
      const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);bitmap.close();
      return ctx.getImageData(0,0,canvas.width,canvas.height).data;
    };
    const a=await pixels(before),b=await pixels(after);if(a.length!==b.length)throw Error('different screenshot size');
    let changed=0,substantial=0,sum=0;
    for(let i=0;i<a.length;i+=4){const r=Math.abs(a[i]-b[i]),g=Math.abs(a[i+1]-b[i+1]),bDiff=Math.abs(a[i+2]-b[i+2]);const max=Math.max(r,g,bDiff);if(max)changed++;if(max>10)substantial++;sum+=r+g+bDiff;}
    return {changedRatio:changed/(a.length/4),substantialRatio:substantial/(a.length/4),meanChannelDifference:sum/(a.length/4*3)};
  },{before:before.toString('base64'),after:after.toString('base64')});
}
try{
  for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
    const browser=await launcher.launch();
    try{
      for(const width of [390,768,1280]){
        const context=await browser.newContext({viewport:{width,height:900},javaScriptEnabled:true,reducedMotion:'reduce'});
        try{
          await context.route('**/*',r=>[a.base,b.base,...(o?[o.base]:[])].some(base=>r.request().url().startsWith(base))?r.continue():r.abort());
          const page=await context.newPage();
          for(const name of names){
            const label=engine+'-'+width+'-'+name.replace('.html','');
            if(o&&name==='index.html'){
              await capture(page,o.base,name,label+'-original',false);
              await page.locator('#journey').screenshot({path:resolve(out,label+'-original-journey.png'),animations:'disabled'});
            }
            const {png:beforePng,...before}=await capture(page,a.base,name,label+'-before',false);
            const journeyBefore=name==='index.html'?await page.locator('#journey').screenshot({path:resolve(out,label+'-before-journey.png'),animations:'disabled'}):null;
            const {png:afterPng,...after}=await capture(page,b.base,name,label+'-after',true);
            const journeyAfter=name==='index.html'?await page.locator('#journey').screenshot({path:resolve(out,label+'-after-journey.png'),animations:'disabled'}):null;
            const pixels=await comparePixels(page,beforePng,afterPng);
            const differences=[];
            const journeyPixels=journeyBefore?await comparePixels(page,journeyBefore,journeyAfter):null;
            if(journeyPixels&&journeyPixels.substantialRatio>0.001)differences.push('journey pixel difference exceeds 0.1%');
            if(pixels.substantialRatio>0.001)differences.push('pixel difference exceeds 0.1%');
            if(before.body!==after.body)differences.push('body background');
            if(after.overflow>Math.max(1,before.overflow))differences.push('new horizontal overflow');
            for(let i=0;i<before.metrics.length;i++){
              const x=before.metrics[i],y=after.metrics[i];
              if(x.missing||y.missing){if(x.missing!==y.missing)differences.push(x.selector+' missing');continue}
              for(const key of Object.keys(x.style))if(x.style[key]!==y.style[key])differences.push(x.selector+' '+key);
              // Position and dimensions must remain stable; 2px allows rounding only.
              if(x.rect.some((v,j)=>Math.abs(v-y.rect[j])>2))differences.push(x.selector+' geometry');
            }
            results.push({engine,width,name,differences,pixels,journeyPixels,before,after});
          }
        }finally{await context.close()}
      }
    }finally{await browser.close()}
  }
  await writeFile(resolve(out,'report.json'),JSON.stringify(results,null,2));
  console.log(JSON.stringify(results.map(({engine,width,name,differences})=>({engine,width,name,differences}))));
  assert.ok(results.every(r=>!r.differences.length),'Visual geometry/style changed; inspect report and paired screenshots. Do not redesign or silently relax gate.');
}finally{await a.close();await b.close();await o?.close()}
