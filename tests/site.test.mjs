import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve('dist');let pages=0,links=0;
const base=new URL(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<link rel="canonical" href="([^"]+)"/)[1]);
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name==='index.html'){
const s=fs.readFileSync(f,'utf8');pages++;assert.equal((s.match(/<h1[ >]/g)||[]).length,1,f);assert.match(s,/<meta name="description" content="[^"]{30,}"/);assert.match(s,/<link rel="canonical" href="https:\/\//);assert.match(s,/<html lang="en-KE">/);
for(const m of s.matchAll(/(?:href|src)="([^"#]+)"/g)){const u=m[1];if(!u.startsWith(base.pathname)||u.startsWith('//'))continue;let target=path.join(root,u.slice(base.pathname.length).split('#')[0]);if(u.endsWith('/'))target=path.join(target,'index.html');assert.ok(fs.existsSync(target),'Missing '+u+' in '+f);links++}
for(const m of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g))JSON.parse(m[1]);
if(/\/(terms|privacy|acceptable-use|refunds|cookies|data-processing)\//.test(f.replaceAll('\\','/')))assert.match(s,/noindex,follow/);
}}}walk(root);assert.equal(pages,13);assert.ok(!fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').includes('/terms/'));assert.match(fs.readFileSync(path.join(root,'robots.txt'),'utf8'),/Sitemap: https:/);console.log(`Passed: ${pages} pages; ${links} local links/assets; metadata, structured data, draft policy indexing.`);
