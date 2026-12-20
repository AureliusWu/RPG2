const fs=require('node:fs'),W=require('../src/world'),R=require('../src/engine');
let d=R.blank();R.newRun(d,7);
const patterns=W.foes.map((f,j)=>{
 let s=d.run,b=s.b;b.foe=j;b.atk=([9,10,11].includes(j)?16:10);
 return R.ids(j===11?4:j===2||j===4||j===5?2:3).map(k=>{
  let v=R.intent(s,b,k);
  return v.name+v.hit+(v.armor?' 挡'+v.armor:'')+(v.steal?' 偷'+v.steal:'')+(v.regen?' 回'+v.regen:'')
 }).join(' / ')
});
fs.writeFileSync('check/content.json',JSON.stringify({...W,goods:R.goods,patterns}));
