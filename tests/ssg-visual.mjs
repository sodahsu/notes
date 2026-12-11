// A strict geometry/style regression gate with screenshot evidence.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createRequire } from 'node:module';
const { chromium,webkit } = createRequire(resolve(process.env.SSG_PARITY_PACKAGE_JSON || 'package.json'))('playwright');
const [baseline,candidate]=process.argv.slice(2);
if(!baseline||!candidate)throw Error('Usage: node tests/ssg-visual.mjs <baseline> <candidate>');
const out=resolve(process.env.SSG_VISUAL_OUTPUT||'artifacts/visual');
const names=['index.html','learning.html','guide.html','claude-guide.html','codex-models.html','luna-ultracode-guide.html'];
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
const a=await serve(baseline),b=await serve(candidate);
const results=[];
async function capture(page,base,name,tag){
  await page.goto(base+name,{waitUntil:'load'});
  await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'});
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,tag+'.png'),animations:'disabled'});
  return page.evaluate(()=>{
    const selectors=['nav[aria-label="全站導覽"]','.lab-page-header,.page-bar','h1','.lab-hero-band,.pilot-band','main','footer'];
    const metrics=selectors.map(selector=>{
      const el=document.querySelector(selector);if(!el)return {selector,missing:true};
      const r=el.getBoundingClientRect(),s=getComputedStyle(el);
      return {selector,rect:[r.x,r.y,r.width,r.height],style:{color:s.color,background:s.backgroundColor,font:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,border:s.borderTopColor,display:s.display}};
    });
    return {metrics,body:getComputedStyle(document.body).backgroundColor,overflow:document.documentElement.scrollWidth-window.innerWidth};
  });
}
try{
  for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
    const browser=await launcher.launch();
    try{
      for(const width of [390,768,1280]){
        const context=await browser.newContext({viewport:{width,height:900},javaScriptEnabled:true,reducedMotion:'reduce'});
        try{
          await context.route('**/*',r=>[a.base,b.base].some(base=>r.request().url().startsWith(base))?r.continue():r.abort());
          const page=await context.newPage();
          for(const name of names){
            const label=engine+'-'+width+'-'+name.replace('.html','');
            const before=await capture(page,a.base,name,label+'-before'),after=await capture(page,b.base,name,label+'-after');
            const differences=[];
            if(before.body!==after.body)differences.push('body background');
            if(after.overflow>Math.max(1,before.overflow))differences.push('new horizontal overflow');
            for(let i=0;i<before.metrics.length;i++){
              const x=before.metrics[i],y=after.metrics[i];
              if(x.missing||y.missing){if(x.missing!==y.missing)differences.push(x.selector+' missing');continue}
              for(const key of Object.keys(x.style))if(x.style[key]!==y.style[key])differences.push(x.selector+' '+key);
              // Position and dimensions must remain stable; 2px allows rounding only.
              if(x.rect.some((v,j)=>Math.abs(v-y.rect[j])>2))differences.push(x.selector+' geometry');
            }
            results.push({engine,width,name,differences,before,after});
          }
        }finally{await context.close()}
      }
    }finally{await browser.close()}
  }
  await writeFile(resolve(out,'report.json'),JSON.stringify(results,null,2));
  console.log(JSON.stringify(results.map(({engine,width,name,differences})=>({engine,width,name,differences}))));
  assert.ok(results.every(r=>!r.differences.length),'Visual geometry/style changed; inspect report and paired screenshots. Do not redesign or silently relax gate.');
}finally{await a.close();await b.close()}
