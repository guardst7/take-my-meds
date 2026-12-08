import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const basePath=process.env.BASE_PATH || '/take-my-meds/';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
export async function serve(port=4173, base=basePath, directory=root) {
 const assets=resolve(directory);
 const server=createServer(async(req,res)=>{ try {
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!path.startsWith(base)){res.writeHead(404).end();return;}
  const relativePath='/'+path.slice(base.length);
  const file=resolve(assets,'.'+(relativePath==='/'?'/index.html':relativePath));
  if(!file.startsWith(assets+sep)){res.writeHead(404).end();return;}
  const info=await stat(file); if(!info.isFile()||!mime[extname(file)]){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':mime[extname(file)],'Content-Length':info.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
  if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
 }catch{res.writeHead(404).end();}});
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(port,'127.0.0.1',ok);});
 return {server,origin:`http://127.0.0.1:${server.address().port}`};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){const {origin}=await serve(Number(process.env.PORT||4173));console.log(`Take My Meds preview at ${origin}/take-my-meds/`);}
