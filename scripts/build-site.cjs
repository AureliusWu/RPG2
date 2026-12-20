'use strict';
// Build the browser version of the same game. Keep full-size art in the offline edition.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
process.chdir(path.resolve(__dirname, '..'));
const ink = require('../src/ink');
const source = fs.readFileSync('out/七路夜行-离线试玩版.html', 'utf8');
const ext = [];
const dir = 'dist';
fs.rmSync(dir,{recursive:true, force:true});
fs.mkdirSync(dir+'/site/assets',{recursive:true});
for (const base of ['cover','crew','foes']) {
  const rel = 'site/assets/'+base+'.webp';
  const data = fs.readFileSync(rel);
  assert.equal(data.subarray(8,12).toString(), 'WEBP');
  const stamp = crypto.createHash('sha256').update(data).digest('hex').slice(0,12);
  fs.writeFileSync(dir+'/'+rel,data);
  ext.push('./'+rel+'?v='+stamp);
}
const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a2338"/>'+ink.icon(7,32,31,48,'#ffc55e')+'</svg>';
const head = [
  '<meta name="description" content="夜班电车驶上云端。移动一排车票，凑出连击，招募乘客，追上驮走终点站的鲸。单人轻策略 RPG，三条线路，六个结局。">',
  '<meta name="application-name" content="七路夜行">',
  '<link rel="icon" href="data:image/svg+xml;base64,'+Buffer.from(icon).toString('base64')+'">',
  '<link rel="preload" href="'+ext[0]+'" fetchpriority="high" as="image">'
].join('\n');
let html = source.replace(/<defs>[\s\S]*?<\/defs>/,()=>ink.defs(ext))
  .replace('</head>',()=>head+'\n</head>')
  .replace('若长时间停在这里，请下载文件，用浏览器打开并允许脚本运行。','请稍候，正在载入夜班电车。<noscript><br>请先允许浏览器运行 JavaScript。</noscript>');
assert(html.includes('id="stage"') && html.includes('id="cab"'));
assert(!html.includes('data:image/png') && !html.includes('__SCRIPTS__'));
assert.equal(html.slice(html.indexOf('<script>')), source.slice(source.indexOf('<script>')));
assert.equal((html.slice(0,html.indexOf('<script>')).match(/<image id=/g)||[]).length,3);
for(const url of ext) assert(html.includes('xlink:href="'+url+'"'));
fs.writeFileSync(dir+'/index.html',html);
const n = Buffer.byteLength(html)+ext.map(f=>fs.statSync(f.split('?')[0]).size).reduce((s,t)=>s+t,0);
console.log('Pages index and art',n,'bytes. Standalone version',Buffer.byteLength(source),'bytes.');
