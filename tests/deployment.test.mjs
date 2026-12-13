import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const clean={...process.env};for(const key of ['SITE_URL','VERCEL','VERCEL_URL','VERCEL_PROJECT_PRODUCTION_URL'])delete clean[key];
const profiles=[
 ['GitHub Pages',{},'https://dylannjuguna351-spec.github.io/logniville/'],
 ['Vercel production',{VERCEL:'1',VERCEL_PROJECT_PRODUCTION_URL:'logniville.vercel.app',VERCEL_URL:'logniville-build.vercel.app'},'https://logniville.vercel.app/'],
 ['Vercel fallback',{VERCEL:'1',VERCEL_URL:'logniville-build.vercel.app'},'https://logniville-build.vercel.app/'],
 ['Custom domain',{VERCEL:'1',VERCEL_URL:'logniville-build.vercel.app',SITE_URL:'https://logniville.com/'},'https://logniville.com/']
];
try{for(const [name,overrides,expected]of profiles){const env={...clean,...overrides};execFileSync(process.execPath,['build.mjs'],{env,stdio:'pipe'});execFileSync(process.execPath,['tests/site.test.mjs'],{env,stdio:'pipe'});const home=fs.readFileSync('dist/index.html','utf8');assert.ok(home.includes(`<link rel="canonical" href="${expected}">`),name);assert.ok(fs.readFileSync('dist/sitemap.xml','utf8').includes(`<loc>${expected}</loc>`),name);assert.ok(fs.readFileSync('dist/robots.txt','utf8').includes(`Sitemap: ${expected}sitemap.xml`),name);const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));assert.ok(fs.statSync(config.outputDirectory).isDirectory());console.log('Passed deployment profile:',name)}}finally{execFileSync(process.execPath,['build.mjs'],{env:clean,stdio:'pipe'})}
