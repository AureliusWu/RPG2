// 可重复的规则试跑，三个对照策略共用同一组班次。无真实玩家数据。
const play=require('./sim');
const sets=[];
const n=100;
for(let line=0;line<3;line++)for(let [policy,hard] of [['big',false],['full',false],['full',true]]){
 let a={line,policy,hard,n,wins:[],lengths:[]};
 for(let captain=0;captain<3;captain++){
  let wins=0,beats=0;
  for(let i=0;i<n;i++){
   const r=play(i*987347+79343,captain,hard,policy,line);
   if(r.won){wins++;beats+=r.beat}
  }
  a.wins.push(wins);a.lengths.push(wins?+(beats/wins).toFixed(1):null)
 }
 sets.push(a);
}
console.log(JSON.stringify(sets,null,2));
