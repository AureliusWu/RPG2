const R=require('../src/engine'),W=require('../src/world'),assert=require('assert/strict');
let audit={};
function play(seed,hero,hard,policy,line,cb,manager=true){
 const d=R.blank();d.wins=line||hard?1:0;d.runs=2;
 R.newRun(d,seed,line,hard,hero);let s=d.run,n=0,check;
 const act=q=>{if(cb)cb(d,q);let flag=R.act(d,q);assert(flag,q);return flag};
 while(!s.over&&++n<420){
  let b=s.b;
  switch(s.stage){
   case 'route':act('go:'+(manager&&s.step&&s.step<5&&s.hp>43&&s.step<=2?1:0));break;
   case 'fight':{
    let options=[];
    for(let z of (['look','full'].includes(policy)?[0,-1,1,-2,2,-3,3,-4,4]:[0])){
     let a=R.turned(b.board,z),seen=new Set();
     for(let j=0;j<20;j++){
     if(seen.has(j))continue;
     let r=R.calc(s,j,z);for(let x of r.cells)seen.add(x);
     let delta=r.amount-r.regain,loss=r.hurt-r.fixed;
     let sc=policy==='random'?((Math.imul(j+3,seed*13+77+n*7)>>>3)%193):policy==='big'?r.n:policy==='rush'||policy==='look'?delta:delta-1.7*loss+Math.min(12,r.shield)*.72+Math.min(5,r.energy)*2+.7*r.extra;
     if(!['big','random'].includes(policy))sc+=(r.win?180:0)-(r.lost?500:0);
     options.push({r,z,j,sc});
     }
    }
    let best=options.sort((a,b)=>b.sc-a.sc)[0];if(best.z)act('shift:'+best.z);act('tile:'+best.j);
    let out=act('fire');assert.deepEqual(out.cells,best.r.cells);assert.equal(out.hp,best.r.hp);assert.equal(out.shield,best.r.shield);assert.equal(out.energy,best.r.energy);assert.equal(out.enemy,best.r.enemy);break
   }
   case 'loot':act(s.hp<s.max-13&&s.hp<30?'repair':s.gear.length<s.slots?'install':'salvage');break;
   case 'join':act('hire:'+(manager?(s.offer.find(v=>R.pairs(s,v).length)??s.offer[0]):s.offer[0]));break;
   case 'story':{let e=W.events[s.event],choice=s.hp<=s.max-12&&e[9]==='fix'?1:e[5]==='risk'&&s.hp<18?1:0;act('choice:'+choice);break}
   case 'shop':
    if(!manager){act('leave');break}
    let t=[0,2,3,1].find(i=>!R.canBuy(s,i)&&(i!==0||s.hp<=s.max-9));act(t===undefined?'leave':'buy:'+t);break;
   case 'last':act('end:'+(seed%2));break;
   default:throw Error(s.stage);
  }
 }
 assert(s.over);return s
}
if(require.main===module){
let N=+process.argv[2]||50;
for(let [hard,type] of [[0,'random'],[0,'big'],[0,'rush'],[0,'safe'],[0,'look'],[0,'full'],[1,'full']]){
 let vals=[];
 for(let h=0;h<3;h++){
 let rows=Array.from({length:N},(_,i)=>play(79343+987347*i,h,hard,type,0)),win=rows.filter(r=>r.won);
 let mean=(arr,key)=>+(arr.reduce((p,s)=>p+s[key],0)/arr.length).toFixed(1);
 vals.push([Math.round(win.length/N*100)+'%',mean(rows,'kills'),mean(win,'hp'),mean(win,'beat')]);
 }
 console.log(hard?'暴雨':'正常',type,JSON.stringify(vals));
}}
module.exports=play;
