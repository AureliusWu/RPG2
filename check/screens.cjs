const R=require('../src/engine'),Ink=require('../src/ink'),V=require('../src/view'),fs=require('node:fs'),sharp=require('sharp'),sim=require('./sim'),assert=require('node:assert/strict');
const base='art/';
const uris=['cover','crew','foes'].map(i=>'data:image/png;base64,'+fs.readFileSync(base+fs.readdirSync(base).find(z=>z.includes(i))).toString('base64'));
const defs=Ink.defs(uris);
const keys={};const dir='check/frames/';fs.mkdirSync(dir,{recursive:true});
function take(name,d,stack=[],extra={}){
 if(keys[name])return;
 keys[name]=[R.copy(d),{stack,line:0,page:0,book:0,...extra}]
}
let first=R.blank();take('home',first,['home']);take('plan',first,['home','plan']);R.newRun(first,7012,0,0,0);take('fight',first);
R.act(first,'shift:-2');R.act(first,'tile:0');take('preview',first);R.act(first,'fire');take('fall',first);
function gather(d,key){let s=d.run;
 if(s.stage==='fight')take('f'+s.step,d);
 else take(s.stage,d);
 if(s.stage==='shop')take('menu',d,['menu']);
 if(s.stage==='last'){take('radio',d,['radio'],{index:3});take('team',d,['team']);take('parts',d,['team'],{equip:true})}
}
for(let j=0;j<8;j++){
 let s=sim(7012+j,0,0,'full',j%3,gather);
 if(s.won){let d=R.blank();d.run=s;d.ends=[0,1,4];d.wins=1;d.high=s.score;d.people=[1,2,3,4,6,7,8];d.parts=[0,1,3,5,6,7,8];take('finish',d);take('memo',d,['memo']);take('plan2',d,['plan'],{line:2,hard:true});take('book',d,['book']);take('gearbook',d,['book'],{book:1});}
 else take('lost', {run:s,high:0});
}
 take('poll',first,['book'],{book:3});take('help',first,['help']);console.log(Object.keys(keys));
(async()=>{
let chosen=process.argv.slice(2);
for(let [n,[d,u]] of Object.entries(keys)){
 if(chosen.length&&!chosen.includes(n))continue;
 for(let p of [false,true]){
 let [w,h]=V.size(p),svg=V.draw(d,u,p);
 assert(!/NaN|undefined|Infinity/.test(svg),n);
 let xml='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" font-family="'+Ink.textfont+'">'+defs+svg+'</svg>';
 await sharp(Buffer.from(xml),{unlimited:true}).png().toFile(dir+n+(p?'P':'')+'.png')
 }
}})().catch(e=>{console.error(e);process.exit(1)})
