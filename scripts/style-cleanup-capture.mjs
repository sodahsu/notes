// Capture and compare full-page screenshots. Usage: PW_CHANNEL=chrome node scripts/style-cleanup-capture.mjs capture OUTPUT or compare BASELINE OUTPUT
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { browserOptions } from '../tests/helpers.mjs';
const [mode, first, second] = process.argv.slice(2);
if (!['capture','compare'].includes(mode) || !first || (mode === 'compare' && !second)) throw Error('capture OUTPUT | compare BASELINE OUTPUT');
const pages=process.argv[mode === 'capture' ? 4 : 5]?.split(',') || ['learning','index','guide','claude-guide','codex-models','luna-ultracode-guide'];
const widths=[1280,1920,390];
const browser=await chromium.launch(browserOptions({headless:true}));
let server;
try {
 if(mode==='capture') {
  const dist=resolve('dist'), out=resolve(first); await mkdir(out,{recursive:true});
  const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png'};
  server=createServer(async(req,res)=>{const file=resolve(dist,'.'+decodeURIComponent(new URL(req.url,'http://x').pathname));if(!file.startsWith(dist+sep))return res.writeHead(403).end();try{const data=await readFile(file);res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(data)}catch{res.writeHead(404).end()}});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  for(const width of widths) {const context=await browser.newContext({viewport:{width,height:width===390?844:800},deviceScaleFactor:1,reducedMotion:'reduce'});const page=await context.newPage();
   for(const name of pages){await page.goto(`http://127.0.0.1:${server.address().port}/${name}.html`,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}'});await page.screenshot({path:join(out,`${name}-${width}.png`),fullPage:true});console.log(`${name} ${width} captured`)}await context.close()}
 } else {
  const page=await browser.newPage();const rows=[];
  for(const name of pages)for(const width of widths){const filename=`${name}-${width}.png`;const a=await readFile(join(first,filename));const b=await readFile(join(second,filename));const result=await page.evaluate(async([a,b])=>{const load=s=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src='data:image/png;base64,'+s});const [x,y]=await Promise.all([load(a),load(b)]);const w=Math.max(x.width,y.width),h=Math.max(x.height,y.height);const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(x,0,0);const p=ctx.getImageData(0,0,w,h).data;ctx.clearRect(0,0,w,h);ctx.drawImage(y,0,0);const q=ctx.getImageData(0,0,w,h).data;let different=0;for(let i=0;i<p.length;i+=4)if(p[i]!==q[i]||p[i+1]!==q[i+1]||p[i+2]!==q[i+2]||p[i+3]!==q[i+3])different++;return {different,baseline:[x.width,x.height],current:[y.width,y.height]}},[a.toString('base64'),b.toString('base64')]);rows.push({page:name,width,...result});console.log(`${name} ${width} ${result.different} ${result.baseline} ${result.current}`)}await writeFile(join(second,'comparison.json'),JSON.stringify(rows,null,2)+'\n');
 }
} finally {await browser.close();if(server)server.close()}
