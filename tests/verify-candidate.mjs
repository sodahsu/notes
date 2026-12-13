// Verify the exact standalone candidate over HTTP, without publishing anything.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve,sep,extname } from 'node:path';
import { spawn } from 'node:child_process';
const root=resolve(process.argv[2]||'pilot/nuxt/site/notes');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith('/notes/')){res.writeHead(404).end();return}
    const file=resolve(root,path.slice(7)||'index.html');
    if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
    const body=await readFile(file);
    res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});
    res.end(req.method==='HEAD'?undefined:body);
  }catch{if(!res.headersSent)res.writeHead(404);res.end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
  const code=await new Promise((ok,fail)=>{
    const child=spawn(process.execPath,['scripts/verify-live.mjs','--format','nuxt','--base-url','http://127.0.0.1:'+server.address().port+'/notes/','--dist',root,'--timeout-seconds','20','--initial-backoff-ms','100'],{stdio:'inherit'});
    child.on('error',fail);child.on('close',ok);
  });
  if(code!==0)process.exitCode=1;
}finally{await new Promise(r=>server.close(r))}
