const fs=require('node:fs'),path=require('node:path');process.chdir(__dirname);
const I=require('./src/ink');
let art=['cover','crew','foes'].map(k=>'data:image/png;base64,'+fs.readFileSync('art/'+k+'.png').toString('base64'));
const body=['world','engine','ink','view','app'].map(s=>fs.readFileSync('src/'+s+'.js','utf8')).join('\n;\n');
const markup=fs.readFileSync('src/shell.html','utf8').replace('__DEFS__',()=>I.defs(art)).replace('__SCRIPTS__',()=>body);
const dest=path.join('out','七路夜行-离线试玩版.html');fs.mkdirSync('out',{recursive:true});fs.writeFileSync(dest,markup);
console.log(dest,fs.statSync(dest).size,'bytes');
