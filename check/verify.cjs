'use strict';
process.chdir(__dirname+'/..');
const vm=require('node:vm'),fs=require('node:fs'),A=require('node:assert/strict'),R=require('../src/engine'),W=require('../src/world'),V=require('../src/view'),I=require('../src/ink'),sim=require('./sim');
const html=fs.readFileSync('./out/七路夜行-离线试玩版.html','utf8'),script=html.split('<script>')[1].split('</script>')[0];
A.equal((html.match(/data:image\/png;base64,/g)||[]).length,3);
A(!/fetch\(|XMLHttpRequest|WebSocket|eval\(|__SCRIPTS__|__DEFS__/.test(html));
A(!/\b(?:src|href)=["']https?:/.test(html));
for(let [j,raw] of Array.from(html.matchAll(/data:image\/png;base64,([a-zA-Z0-9+/=]+)/g)).entries()){
 A(Buffer.from(raw[1],'base64').equals(fs.readFileSync('art/'+['cover','crew','foes'][j]+'.png')))
}
let clicks=0,frameCount=0;
function tester(store={},w=421,h=891,deny=false){
 let clock=2000;
 const nodes={},ev={},mk=id=>nodes[id]={
  id,clientWidth:w,clientHeight:h,innerHTML:'',querySelector(){return null},setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},
  addEventListener(k,fn){ev[k]=fn}
 };
 for(let id of ['frame','stage','flash','read','loading','cab'])mk(id);
 const ctx={Date:{now:()=>clock},setTimeout(){return 0},clearTimeout(){},localStorage:{setItem:(k,v)=>{if(deny)throw Error('blocked');store[k]=v},getItem:k=>{if(deny)throw Error('blocked');return store[k]}},
 addEventListener:(k,f)=>ev[k]=f,document:{getElementById:n=>nodes[n],addEventListener:(k,f)=>ev[k]=f}};
 ctx.window=ctx;
 new vm.Script(script).runInNewContext(ctx);
 const scene=()=>nodes.stage.innerHTML,data=()=>JSON.parse(store['night07.v2.0']||'null');
 let act=(q,wait=260,swipe=0)=>{
  clock+=wait;
  A(scene().includes('data-k="'+q+'"'),'missing '+q+' on screen '+scene().replace(/<[^>]*>/g,'').slice(0,150));
  let el={getAttribute(n){return q}};
  let e={pointerId:1,clientX:100,clientY:250,isPrimary:true,preventDefault(){},target:{closest(){return el}}};
  ev.pointerdown(e);ev.pointerup({...e,clientX:100+swipe});ev.click(e);clicks++;
  A(!/NaN|undefined|Infinity/.test(scene()),q);
 };
 return {nodes,ev,store,act,scene,data,resize:(x,y)=>{nodes.frame.clientWidth=x;nodes.frame.clientHeight=y;ev.resize()}};
}
let z=tester(),a=z.act;
a('help');a('page');a('back');a('sound');a('sound');a('plan');a('start:0');
a('tile:6',240,-40);A.equal(z.data().run.b.shift,-2);a('tile:0');A(z.scene().includes('打 30'));
let snap=z.data();z=tester(z.store,1110,570);a=z.act;a('resume');A.deepEqual(z.data(),snap);
a('fire');A.equal(z.data().run.b.hp,8);A.equal(z.data().run.b.turn,1);
a('hint');A.equal(z.data().hints,1);a('clear');A(!z.scene().includes('data-k="hint"'));
a('menu');a('book');a('tab:3');a('poll:0');A.equal(z.data().ask,'愿意');a('poll:3');a('tab:1');a('tab:2');a('back');a('team');a('parts');a('roster');a('back');a('fast');a('confirm');a('back');a('back');
z.resize(391,874);A.equal(z.nodes.cab.viewBox,'0 0 444 814');
let restricted=tester({},400,850,true);A(restricted.scene().includes('无法存档'));restricted.act('plan');restricted.act('start:2');restricted.act('hint');restricted.act('fire');
console.log('PASS   图片嵌入、离线范围、滑动、预览、存档恢复、提示次数、日记、反馈、方向切换、存储受限');
let stages=new Set(),gifts=new Set(),relations=new Set(),cards=new Set(),endings=new Set(),encounters=new Set(),checked=false;
function best(s){
 let top=null;
 for(let n=-4;n<=4;n++){
  let seen=new Set();for(let j=0;j<20;j++){
   if(seen.has(j))continue;
   let r=R.calc(s,j,n);
   r.cells.forEach(t=>seen.add(t));
   let value=(r.win?1000:r.lost?-1000:0)+r.amount-r.regain-r.hurt*1.6+r.fixed+Math.min(14,r.shield)*.7+r.energy*2;
   if(!top||value>top.value)top={n,j,value}
  }
 }return top
}
function runPath(line,end,cap,seed,hard=false,lose=false){
 let m=R.blank();
 let cold=line===0&&!hard;
 if(!cold){m.wins=1;m.played=1;m.runs=1}
 let zz=tester({'night07.v2.0':JSON.stringify(m)},end?1190:420,end?650:900),press=zz.act;
 press('plan');for(let j=0;j<line;j++)press('line');if(hard)press('hard');
 press('start:'+cap);
 m=zz.data();R.newRun(Object.assign(R.blank(),{wins:cold?0:1,runs:cold?0:1}),seed,line,hard,cap);
 // Replace only the current seeded run in the saved store to test a repeatable whole route.
 let base=Object.assign(R.blank(),{runs:cold?0:1,wins:cold?0:1,played:cold?0:1});
 R.newRun(base,seed,line,hard,cap);
 zz=tester({'night07.v2.0':JSON.stringify(base)},end?1180:420,end?640:880);press=zz.act;
 press('resume');
 let orig=zz.data().run,step=0;
 while(!zz.data().run.over&&++step<400){
  let s=zz.data().run,b=s.b;
  stages.add(s.stage);
  if(step%5===0)zz.resize(step%2?1200:425,step%2?617:897);
  switch(s.stage){
   case 'route':press('go:'+(s.step!==5&&s.hp>33&&s.step<3?1:0));break;
   case 'fight':{
    let q=lose?{n:0,j:0}:best(s);
    if(q.n!==b.shift)press('shift:'+q.n);
    let predicted=R.calc(s,q.j,q.n);
    press('tile:'+q.j);press(step%2?'fire':'tile:'+q.j);
    let f=zz.data().run;A.equal(f.b.hp,predicted.enemy);A.equal(f.hp,predicted.hp);A.equal(f.energy,predicted.energy);
    if(f.stage==='loot'&&!checked){
     let state=zz.data();press(f.gear.length===f.slots?'replace':'install',5);A.deepEqual(zz.data(),state);checked=true
    }
    break
   }
   case 'loot':press('radio');press('back');press(s.hp<29?'repair':s.gear.length<s.slots?'install':(s.step===4?'replace':'salvage'));break;
   case 'swap':press('remove:0');break;
   case 'join':press('hire:'+(s.offer.find(i=>R.pairs(s,i).length)??s.offer[0]));break;
   case 'story':press('choice:'+(W.events[s.event][5]==='risk'&&s.hp<=5?1:W.events[s.event][9]==='fix'?1:0));break;
   case 'shop':{let g=[0,2,3,1].find(i=>!R.canBuy(s,i)&&(i||s.hp<s.max-6));press(g===undefined?'leave':'buy:'+g);break}
   case 'last':press('end:'+end);break;
   default:throw Error(s.stage)
  }
 }
 let f=zz.data().run;A(f.over);
 if(f.won){A.equal(f.terminal,end);A(zz.data().ends.includes(line*2+end));endings.add(line*2+end)}
 press('memo');if(f.kills){press('archive');for(let j=1;j<Math.min(5,f.kills);j++)press('later');if(f.kills>=2)press('earlier');press('back')}press('back');
 press('again');A.equal(zz.data().immediate,1);A.equal(zz.data().same,1);A.deepEqual(zz.data().run,orig);
 return f.won
}
for(let j=0;j<6;j++){let good=false;
 for(let k=0;k<15&&!good;k++)good=runPath(j>>1,j%2,j%3,20017+7919*k);
 A(good,'ending '+j)
}
A(!runPath(0,0,1,817,true,true));A(checked);
A.equal(endings.size,6);
console.log('PASS   6 个结局、失败、阻止误点、原局重跑。触发打包文件内事件 '+clicks+' 次。实际经过 '+[...stages].join('/'));
function checkFrame(d,q){
 let s=d.run;
 if(!s)return;
 let sc=s.stage;
 if(sc==='fight')encounters.add(s.b.foe);
 s.gear.forEach(v=>cards.add(v));R.pairs(s).forEach(v=>relations.add(v));
 for(let [x,y] of s.choices)gifts.add(x*2+y);
 if(frameCount<700){
  for(let p of [false,true]){
   let dom=V.draw(d,{stack:[]},p);
   A(dom.includes('data-k="'+q+'"'),'无按钮 '+q+' / '+sc);A(!/NaN|undefined|Infinity/.test(dom));frameCount++
  }
 }
}
for(let i=0;i<210;i++){
 let r=sim(6136+523*i,i%3,i%4===0,'full',Math.floor(i/3)%3,checkFrame);
 A(r.kills<=6&&r.gear.length<=r.slots&&r.cash>=0&&r.hp>=0&&r.hp<=r.max);
}
for(let j=0;j<18;j++){
 let d=R.blank();R.newRun(d,77);d.run.event=j>>1;d.run.stage='story';A(R.act(d,'choice:'+j%2));A.equal(d.run.stage,'shop');
 checkFrame(d,'leave');
}
A.equal(gifts.size,18);A.equal(encounters.size,12);A.equal(cards.size,9);
let d1=R.blank();R.newRun(d1,31);
for(let j=0;j<W.bonds.length;j++){
 let s=d1.run;s.crew=W.bonds[j].slice(0,2);A(R.pairs(s).includes(j));
 for(let k=0;k<20;k++){
 let frozen=JSON.stringify(s),rr=R.calc(s,k,1);A.equal(JSON.stringify(s),frozen);
 let t=R.copy(s);let a=R.calc(t,k,1,true);delete a.drop;A.deepEqual(a,rr);
 }
}
console.log('PASS   '+frameCount+' 帧按钮与动作、12 种对手、9 个零件、11 组羁绊、18 个事件选择、210 趟独立检验');
