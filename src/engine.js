/* 同一规则函数处理预览和实战。随机种子、场次与战斗随机流分开，改选不会刷掉敌人的动作。 */
const Rail = ((w)=>{
'use strict';
const {crew,bonds,foes,lines,events}=w;
const CAP=52;
const ids=(n)=>Array.from({length:n},(_,i)=>i);
const copy=x=>JSON.parse(JSON.stringify(x));
function rand(s,n){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return Math.floor((s.rng/4294967296)*n)}
function mix(s,arr){arr=arr.slice();for(let k=arr.length-1;k>0;k--){let z=rand(s,k+1);[arr[z],arr[k]]=[arr[k],arr[z]]}return arr}
function blank(){return {v:2,ends:[],people:[],parts:[],runs:0,wins:0,high:0,more:0,immediate:0,same:0,played:0,ask:'',hints:0,sound:false,fast:false,run:null}}
function add(a,n){if(!a.includes(n))a.push(n)}
function newRun(d,seed,line=0,hard=false,captain=0,intro=(d.runs===0)){
 if(!Number.isInteger(line)||!Number.isInteger(captain)||line<0||line>=lines.length||captain<0||captain>2||(!d.wins&&(line||hard)))return false;
 const s={intro,stage:'route',seed:seed>>>0,rng:seed>>>0,line,hard:!!hard,captain,crew:[captain],gear:[],slots:2,hp:CAP,max:CAP,cash:3,energy:0,step:0,kills:0,beat:0,best:0,peak:0,score:0,track:[],choices:[],edge:0,volt:0,guard:0,b:null,spent:0,shop:[],terminal:null,msg:'',over:false};
 d.runs++;if(d.run?.over)d.more++;
 d.run=s;add(d.people,captain);
 let e=mix(s,ids(6));s.incidents=[e[0],6+line];
 const arr=mix(s,[1,2,3,4]),alt=mix(s,[5,6,7,8]);
 s.roads=[[[0,0]],[ [arr[0],0],[arr[1],1] ],[[arr[2],0],[alt[0],1]],[[arr[3],0],[alt[1],1]],[[alt[2],0],[alt[3],1]],[[lines[line].boss,0]]];
 s.guests=[mix(s,ids(crew.length)),mix(s,ids(crew.length))];
 
 depart(d,0);
 return true
}
const has=(s,n)=>s.crew.includes(n),item=(s,n)=>s.gear.includes(n);
const linked=(s,i)=>has(s,bonds[i][0])&&has(s,bonds[i][1]);
const pairs=(s,who)=>ids(bonds.length).filter(i=>who==null?linked(s,i):(bonds[i][0]===who&&has(s,bonds[i][1]))||(bonds[i][1]===who&&has(s,bonds[i][0])));
const capacity=s=>has(s,2)?5:7;
function heal(s,n){let last=s.hp;s.hp=Math.min(s.max,s.hp+n);return s.hp-last}
function route(s,index){
 let [foe,red]=s.roads[s.step][index],boss=s.step===5;
 let hp=Math.round([38,60,85,111,146,222][s.step]*(1+.16*red)*(s.hard?1.25:1));
 let atk=[5,7,9,11,14,16][s.step]+red*2+(s.hard?3:0);
 let reward=3+Math.floor(s.step/2)+red*5;
 return {foe,red,boss,hp,atk,reward}
}
function depart(d,i){
 let s=d.run,t=route(s,i);
 s.track.push(i);
 const b={...t,max:t.hp,rng:(s.seed^Math.imul(s.step+7,0x85ebca6b)^Math.imul(t.foe+2,0x27d4eb2f))>>>0,
  turn:0,bloom:false,reel:0,colour:-1,shield:(has(s,5)?10:0)+(s.guard>0?6:0),fire:0,used:false,shift:0,pick:-1,feedback:'',board:[]};
 if(s.guard>0)s.guard--;
 b.board=s.intro&&!s.step?[0,0,1,2,2,1,2,0,0,1,2,0,0,1,2,1,1,2,2,0]:ids(20).map(()=>rand(b,3));
 if(linked(s,6))s.energy+=3;
 let z=zap(s,b);if(z){b.hp-=z;b.feedback='春雷抢先放电，打掉 '+z+' 点'}
 s.b=b;s.stage='fight';s.msg='';
}
function intent(s,b,offset=0){
 let t=b.turn+offset, code=foes[b.foe][4],base=b.atk,hit=base,armor=0,steal=0,pierce=false,regen=0,name='撞击';
 // 连战越久对方越急，防止通过无伤空转刷钱。
 let fatigue=Math.max(0,t-6)*3;
 switch(code){
 case 'rush':if(t%3===0){hit=base-2;name='投信'}else if(t%3===1){hit+=3;name='俯冲'}break;
 case 'fire':if(t%3===0){hit=0;name='添煤'}else{hit+=4;name='炎拳'}break;
 case 'shell':if(t%2===0){armor=8;hit-=3;name='缩壳'}else{hit+=3;name='钳击'}break;
 case 'bolt':if(t%3===0){pierce=true;hit=Math.ceil(base*.65);name='穿透'}else if(t%3===2){hit+=4;name='雷击'}break;
 case 'steal':if(t%2===0){steal=3;name='捞钱';hit-=2}else hit+=1;break;
 case 'mask':if(t%2===1){hit+=6;name='亮嗓'}else{hit-=4;armor=6;name='换脸'}break;
 case 'rhino':if(t%3===0){hit=0;armor=7;name='磨角'}else{hit+=6;name='冲锋'}break;
 case 'rewind':if(t%3===1){regen=12;name='倒带';hit-=5}else hit+=2;break;
 case 'tiger':if(t%3===2){hit+=9;name='撕咬'}else{hit-=1;name='虎啸'}break;
 case 'whale':
 if(t%4===0){hit=5;armor=7;name='绷紧'}
 if(t%4===1){hit+=10;name='落锚'}
 if(t%4===2){hit-=6;name='涨潮'}
 if(t%4===3){hit+=3;name='横扫'}break;
 case 'deer':if(t%3===0){hit-=6;regen=10;name='新芽'}else if(t%3===1){hit+=5;armor=5;name='结冰'}else{hit+=2;name='踏雪'}break;
 case 'ray':if(t%3===0){pierce=true;hit-=6;name='透光'}else if(t%3===1){hit-=8;armor=9;name='暗幕'}else{hit+=10;name='散场'}break;
 }
 if(hit)hit+=fatigue+(item(s,8)?2:0);
 return {hit,armor,steal,pierce,regen,name}
}
function turned(board,n){
 if(!n)return board;
 const r=(Math.abs(n)-1)*5,sign=Math.sign(n),a=board.slice();
 for(let j=0;j<5;j++)a[r+j]=board[r+(j+5-sign)%5];
 return a
}
function cluster(a,k){
 if(k<0||k>=20)return [];
 let set=new Set([k]);
 for(let i of set){for(let j of [i-5,i+5,...(i%5?[i-1]:[]),...(i%5<4?[i+1]:[])])if(a[i]===a[j])set.add(j)}
 return Array.from(set)
}
function refill(b,a,cells){
 const cut=new Set(cells),drop=[];
 for(let col=0;col<5;col++){
 let y=3;
 for(let row=3;row>=0;row--){let j=5*row+col;if(!cut.has(j)){b.board[5*y+col]=a[j];drop[5*y+col]=y-row;y--}}
 let fallen=y+1;
 while(y>=0){b.board[5*y+col]=rand(b,3);drop[5*y+col]=fallen;y--}
 }
 return drop
}
function zap(s,b){
 const n=Math.floor(s.energy/capacity(s));s.energy-=n*capacity(s);
 if(n&&linked(s,2))b.shield+=n*5;
 if(n&&linked(s,8))s.cash+=n*3;
 return n*(24+(has(s,8)?9:0))
}
function calc(state,k,shift,apply=false){
 // Pure previews are shallow copies. The resolution mutates only immediate state and b.
 let s=apply?state:{...state,b:{...state.b}},b=s.b;
 const a=turned(b.board,shift),cells=cluster(a,k),n=cells.length,col=a[k];
 if(!n)throw Error('无效票位');
 let before={money:s.cash,hp:s.hp,shield:b.shield,enemy:b.hp};
 const it=intent(s,b),large=n>=6,small=n===3||n===4,opener=b.turn===0;
 let atk=(col===0?3+(has(s,0)?1:0):1)*n+s.edge,
 block=col===1?2*n:0,charge=col===2?n:0,fix=0,extra=0;
 if(large){atk+=6+(item(s,6)?12:0);extra++}
 if(has(s,3)&&n>=5)extra+=2;
 if(has(s,4)&&col===2&&n>=4)fix+=4;
 if(has(s,6))atk+=Math.min(6,Math.floor(s.cash/5));
 if(has(s,7)&&small)atk+=7;
 if(linked(s,0)&&col===0)block+=4;
 if(linked(s,1)&&col===1)block+=4;
 if(linked(s,4)&&small)fix+=2;
 if(linked(s,5)&&small&&col===0)atk+=8;
 if(linked(s,7)&&opener)atk+=9;
 if(linked(s,10)&&col===0)charge++;
 if(item(s,0)&&opener)atk+=8;
 if(item(s,1)&&col===0)b.fire+=3;
 if(col===2)charge+=s.volt+(item(s,3)?2:0);
 if(item(s,4)&&col===1)extra+=2;
 if(item(s,5)&&b.colour===col)atk+=10;
 if(item(s,8))atk+=8;
 let special=0;
 if(s.line===1&&n===4&&!b.bloom){b.bloom=true;special=10;fix+=4}
 if(s.line===2){b.reel|=1<<col;if(b.reel===7){special=18;b.reel=0}}
 let pause=large&&item(s,7)&&!b.used;
 if(pause)b.used=true;
 s.cash+=extra;s.energy+=charge;
 b.shield+=block;
 let fixed=heal(s,fix),bolt=zap(s,b);
 let direct=Math.max(0,atk-it.armor),damage=direct+bolt+b.fire+special;
 b.hp-=damage;
 let hurt=0,counter=0,barrier=0,regain=0,stolen=0;
 if(b.hp>0&&!pause){
 barrier=it.pierce?0:Math.min(b.shield,it.hit);b.shield-=barrier;
 hurt=it.hit-barrier;s.hp=Math.max(0,s.hp-hurt);
 if(hurt>0){stolen=Math.min(it.steal,s.cash);s.cash-=stolen}
 counter=(item(s,2)?barrier:0)+(has(s,1)&&col===1?Math.ceil(barrier/2):0);
 b.hp-=counter;
 if(b.hp>0&&it.regen){regain=Math.min(b.max-b.hp,it.regen);b.hp+=regain}
 }
 let amount=damage+counter,win=b.hp<=0&&s.hp>0,lost=s.hp===0;
 b.hp=Math.max(0,b.hp);
 let r={cells,col,n,special,amount,block,bolt,fixed,hurt,regain,stolen,large,counter,pause,win,lost,extra:s.cash-before.money,shield:b.shield,hp:s.hp,energy:s.energy,enemy:b.hp,fire:b.fire};
 if(apply){
 b.turn++;s.beat++;b.pick=-1;b.shift=0;b.colour=col;
 s.best=Math.max(s.best,n);s.peak=Math.max(s.peak,amount);s.score+=Math.min(before.enemy,amount)+n*n;
 r.drop=refill(b,a,cells);
 b.feedback=report(r);
 }
 return r
}
function report(r){
 let x=[r.n+'连',r.amount+' 伤'];
 if(r.special)x.push(r.special===10?'开花 +10':'连映 +18');
 if(r.bolt)x.push('放电 '+r.bolt);
 if(r.counter)x.push('反击 '+r.counter);
 if(r.pause)x.push('停敌一拍');
 if(r.stolen)x.push('丢 '+r.stolen+' 金');
 if(r.regain)x.push('敌回 '+r.regain);
 if(r.fixed)x.push('修 '+r.fixed);
 if(r.hurt)x.push('受伤 '+r.hurt);
 return x.join(' · ')
}
function giveHint(d){
 let s=d.run,b=s.b;if(b.hinted)return false;
 let best=null;
 for(let move of [0,-1,1,-2,2,-3,3,-4,4]){
  let seen=new Set();
  for(let i=0;i<20;i++){
   if(seen.has(i))continue;
   let q=calc(s,i,move);q.cells.forEach(k=>seen.add(k));
   let score=(q.lost?-500:0)+(q.win?190:0)+q.amount-q.hurt*1.5+q.energy+Math.min(12,q.shield)*.5;
   if(!best||score>best.score)best={score,move,i}
  }
 }
 b.shift=best.move;b.pick=best.i;b.hinted=true;d.hints++;
 b.feedback='九斤提议'+(best.move?'把第 '+Math.abs(best.move)+' 行向'+(best.move<0?'左':'右')+'拨一格。':'直接打这组。')+'你也可以改选。';
 return true
}
function settle(d,win){
 let s=d.run;
 s.over=true;s.stage='finish';s.won=win;
 if(win){s.score+=500+5*s.hp;d.wins++;add(d.ends,s.line*2+s.terminal)}
 d.high=Math.max(d.high,s.score);d.played++;
}
function play(d){
 let s=d.run,b=s.b,r=calc(s,b.pick,b.shift,true);
 if(r.lost){settle(d,false)}
 else if(r.win){
  s.kills++;s.score+=100+b.red*100;
  b.paid=b.reward+(item(s,4)?3:0);
  s.cash+=b.paid;
  b.fixed=heal(s,(linked(s,9)?5:0));
  s.stage=s.step===5?'last':'loot';
 }
 return r
}
function next(s){
 s.step++;s.stage='route';s.b=null;s.msg='';
}
function afterLoot(s){
 if(s.step===0||s.step===2){
  s.stage='join';let order=s.guests[s.step/2].filter(v=>!has(s,v));
  let match=order.find(v=>pairs(s,v).length);
  s.offer=match===undefined?order.slice(0,3):[match,...order.filter(v=>v!==match).slice(0,2)];
  // 保留随机顺序，让候选人的位置不泄露推荐结论。
  s.offer=mix(s,s.offer);
 }else if(s.step===1||s.step===3){
  s.stage='story';s.event=s.incidents[(s.step-1)/2];
 }else next(s);
}
function loot(d,key){
 let s=d.run,b=s.b,i=b.foe;
 if(key==='install'&&s.gear.length<s.slots){s.gear.push(i);add(d.parts,i)}
 else if(key==='salvage')s.cash+=6;
 else if(key==='repair'&&s.hp<s.max)heal(s,12);
 else if(key==='replace'&&s.gear.length===s.slots&&s.gear.length){s.stage='swap';return true}
 else return false;
 afterLoot(s);return true
}
function decide(s,q){
 let type=events[s.event][5+q*4];
 if(type==='risk'&&s.hp<=5)return false;
 if(type==='cash')s.cash+=7;
 if(type==='risk'){s.hp-=5;s.cash+=10}
 if(type==='guard')s.guard+=2;
 if(type==='fix')heal(s,12);
 if(type==='edge')s.edge+=2;
 if(type==='max'){s.max+=8;s.hp+=8}
 if(type==='volt')s.volt++;
 s.choices.push([s.event,q]);
 s.stage='shop';s.shop=[];return true
}
const goods=[
 ['焊补车身',5,'修复 18 点耐久。每站一次。'],
 ['扩建车厢',9,'多装一个零件。最多四格。'],
 ['强化撞角',8,'本趟每次直接伤害加 3。每站一次。'],
 ['更换底盘',6,'上限和耐久同时加 10。每站一次。']
];
function price(s,i){return goods[i][1]+(i===1&&s.slots===3?3:0)}
function canBuy(s,i){
 if(s.shop.includes(i))return '已购';
 if(i===1&&s.slots===4)return '满格';
 if(i===0&&s.max===s.hp)return '已满';
 if(price(s,i)>s.cash)return '缺钱';
 return ''
}
function purchase(s,i){
 if(canBuy(s,i))return false;
 let cost=price(s,i)-(linked(s,3)?2:0);
 s.cash-=cost;s.spent+=cost;s.shop.push(i);
 if(i===0)heal(s,18);
 if(i===1)s.slots++;
 if(i===2)s.edge+=3;
 if(i===3){s.max+=10;s.hp+=10}
 s.msg=goods[i][0]+'已完成'+(linked(s,3)?'，九斤找回 2 金。':'。');return true
}
function act(d,key){
 const s=d.run;if(!s||s.over)return false;
 let [a,arg]=key.split(':'),n=Number(arg),b=s.b,k=Number.isInteger(n)&&n>=0;
 switch(s.stage){
 case 'route':if(a==='go'&&k&&n<s.roads[s.step].length){depart(d,n);return true}break;
 case 'fight':
 if(a==='hint')return giveHint(d);
 if(a==='shift'&&Number.isInteger(n)&&Math.abs(n)<=4){b.shift=n===b.shift?0:n;b.pick=-1;return true}
 if(a==='tile'&&k&&n<20){
 if(b.pick>=0&&cluster(turned(b.board,b.shift),b.pick).includes(n))return play(d);
 b.pick=n;return true}
 if(a==='fire'&&b.pick>=0)return play(d);
 if(a==='clear'){b.pick=-1;b.shift=0;return true}break;
 case 'loot':return loot(d,a);
 case 'swap':
 if(a==='keep'){s.stage='loot';return true}
 if(a==='remove'&&k&&n<s.gear.length){s.gear[n]=b.foe;add(d.parts,b.foe);afterLoot(s);return true}break;
 case 'join':
 if(a==='hire'&&k&&s.offer.includes(n)){s.crew.push(n);add(d.people,n);next(s);return true}break;
 case 'story':if(a==='choice'&&k&&n<2)return decide(s,n);break;
 case 'shop':if(a==='buy'&&k&&n<goods.length)return purchase(s,n);
 if(a==='leave'){next(s);return true}break;
 case 'last':if(a==='end'&&k&&n<2){s.terminal=n;settle(d,true);return true}break;
 }
 return false
}
return {ids,blank,newRun,has,item,copy,linked,pairs,capacity,route,intent,turned,cluster,calc,report,price,goods,canBuy,act};
})(typeof World!=='undefined'?World:require('./world'));
if(typeof module!=='undefined'&&module.exports) module.exports=Rail;
