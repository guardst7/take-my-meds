import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'src');
const output = join(root, 'dist');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const license = await readFile(join(root, 'LICENSE'));
async function list(dir) { const out=[]; for (const e of await readdir(dir,{withFileTypes:true})) { const p=join(dir,e.name); if(e.isDirectory()) out.push(...await list(p)); else if(e.isFile()) out.push(p); } return out; }
const files=[]; const hash=createHash('sha256');
hash.update(pkg.version + '\0');
for(const file of (await list(source)).sort()) { const name=relative(source,file).split(sep).join('/'); const content=await readFile(file); hash.update(name+'\0'); hash.update(content); files.push({name,content}); }
const buildHash=hash.digest('hex').slice(0,16);
const assets=[];
async function write(name, content) { const path=join(output,name); await mkdir(dirname(path),{recursive:true}); await writeFile(path,content); }
await write('LICENSE',license);
for(const {name,content} of files) {
  if(name==='sw.template.js') continue;
  const assetUrl='./'+name + (/\.(?:js|css)$/.test(name) ? `?v=${buildHash}` : '');
  let data=content.toString();
  if(name==='release.js') data=data.replace('__RELEASE__',pkg.version);
  if(name.endsWith('.html')) data=data.replace(/\b(src|href)="(\.\/[\w./-]+\.(?:js|css))"/g,(_,attr,url)=>`${attr}="${url}?v=${buildHash}"`);
  if(name.endsWith('.js')) data=data.replace(/(\b(?:from|import)\s+)(['"])(\.\/[\w.-]+\.js)\2/g,(_,kw,q,url)=>`${kw}${q}${url}?v=${buildHash}${q}`);
  if(name!=='sw.template.js') { assets.push(assetUrl); await write(name,data); }
}
const worker=(await readFile(join(source,'sw.template.js'),'utf8')).replace('__RELEASE__',JSON.stringify(pkg.version)).replace('__ASSETS__',JSON.stringify(assets));
await write('sw.js',worker);
console.log(`Built Take My Meds ${pkg.version} (${buildHash}) with ${assets.length} offline assets.`);
