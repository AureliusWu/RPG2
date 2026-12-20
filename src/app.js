/* 屏幕导航、输入、存档与声音。运行时不访问网络。 */
const TrainApp=((R,W,V,I)=>{
'use strict';
const storage='night07.v2.0';const polls=['愿意','有兴趣，会等一等','不考虑','暂不回答'];
function create(env){
 const doc=env.document,find=x=>doc.getElementById(x),box=find('frame'),stage=find('stage'),svg=find('cab'),flash=find('flash'),read=find('read');
 let d=R.blank(),u={stack:['home'],book:0,page:0,equip:false,line:0,hard:false,fail:false};
 try{
  const file=JSON.parse(env.localStorage.getItem(storage)||'null');
  if(file&&file.v===2&&Array.isArray(file.ends)&&Array.isArray(file.people)&&Array.isArray(file.parts)){
   if(file.run&&(!W.lines[file.run.line]||!Array.isArray(file.run.crew)||!['fight','route','shop','loot','join','story','finish','swap','last'].includes(file.run.stage)))throw Error('旧存档');
   d={...d,...file}
  }
 }catch(e){u.fail=true}
 let sound=null,portrait=false,press=null,ignoreClick=false,lockedUntil=0,fxTimeout=0,prev='';
 const now=()=>Date.now();
 function save(){
  try{env.localStorage.setItem(storage,JSON.stringify(d));u.fail=false}catch(e){u.fail=true}
 }
 function play(notes){
  if(!d.sound)return;
  try{
   if(!sound)sound=new (env.AudioContext||env.webkitAudioContext)();
   sound.resume();
   notes.forEach((f,i)=>{
    let o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime+i*.078;
    o.type='sine';o.frequency.setValueAtTime(f,t);o.connect(g);g.connect(sound.destination);
    g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.092,t+.009);
    g.gain.exponentialRampToValueAtTime(.0001,t+.35);o.start(t);o.stop(t+.36)
   })
  }catch(e){}
 }
 function effect(r){
  if(!r||d.fast)return;
  let p=portrait,v='',col=['#ff9778','#8affec','#ffda63'][r.col];
  if(!r.win&&!r.lost){
   for(let cell of r.cells){
    let cx=(p?52:521)+(cell%5+.5)*(p?68:107.8),cy=(p?318:123)+(Math.floor(cell/5)+.5)*(p?69:79);
    for(let j=0;j<6;j++){
     let theta=Math.PI*j/3+cell,dx=Math.cos(theta)*44,dy=Math.sin(theta)*44;
     v+='<g class="spoke" style="--x:'+dx.toFixed(1)+'px;--y:'+dy.toFixed(1)+'px">'+I.dot(cx,cy,3.6,j%2?col:'#fff8d4')+'</g>'
    }
   }
   let x=p?81:102,y=p?145:174;
   v+='<g class="fly">'+I.rect(x-49,y-23,98,46,14,'#061628','#ffe3a2',1.7,.93)+I.ct(x,y,'−'+r.amount,28,col,900,89)+'</g>';
  }
  flash.innerHTML=v;
  fxTimeout=env.setTimeout(()=>{flash.innerHTML=''},700)
 }
 function redraw(fx=null){
  portrait=box.clientHeight>box.clientWidth*1.03;
  let [w,h]=V.size(portrait);svg.setAttribute('viewBox','0 0 '+w+' '+h);
  let name=u.stack.at(-1)||d.run?.stage||'home';
  let focused=doc.activeElement?.getAttribute?.('data-k');
  let scene=V.draw(d,u,portrait,d.fast?null:fx);
  if(name!==prev&&!d.fast)scene='<g class="route">'+scene+'</g>';
  stage.innerHTML=scene;
  if(focused)stage.querySelector('[data-k="'+focused+'"]')?.focus({preventScroll:true});
  env.clearTimeout(fxTimeout);flash.innerHTML='';
  if(fx){effect(fx);read.textContent=R.report(fx)}else if(prev!==name){read.textContent=(stage.textContent||'').slice(0,108)}
  prev=name;
 }
 function seed(){
  return (Math.floor(Math.random()*4294967296)^now())>>>0
 }
 function action(key){
  let [a,y]=key.split(':'),n=Number(y),s=d.run,old=u.stack.at(-1)||s?.stage||'home',fx=null,sfx=[670],ok=true;
  switch(a){
   case 'home':u.stack=['home'];break;
   case 'resume':if(!s)return;u.stack=[];break;
   case 'radio':case 'archive':
    if(!s?.kills)return;
    u.index=a==='archive'?0:Math.min(4,s.kills-1);u.stack.push('radio');sfx=[499,660];break;
   case 'earlier':u.index=Math.max(0,u.index-1);break;
   case 'later':u.index=Math.min(4,s.kills-1,u.index+1);break;
   case 'menu':case 'confirm':case 'memo':case 'help':case 'book':case 'team':
    u.page=0;u.book=0;u.equip=false;u.stack.push(a);break;
   case 'back':if(u.stack.length)u.stack.pop();if(!u.stack.length&&!s)u.stack=['home'];break;
   case 'sound':d.sound=!d.sound;sfx=[523,784];break;
   case 'fast':d.fast=!d.fast;break;
   case 'tab':u.book=n;break;
   case 'poll':d.ask=polls[n];break;
   case 'page':u.page=1;break;
   case 'parts':case 'roster':u.equip=a==='parts';break;
   case 'plan':
    u.direct=old==='finish';
    u.line=s?.over&&s.won?(s.line+1)%3:(s?.line??0);u.hard=!!s?.hard;
    if(!d.wins){u.line=0;u.hard=false}
    u.stack.push('plan');break;
   case 'hard':if(d.wins)u.hard=!u.hard;break;
   case 'line':if(d.wins)u.line=(u.line+1)%3;break;
   case 'start':
    if(old!=='plan'||!R.newRun(d,seed(),u.line,u.hard,n))return;
    if(u.direct)d.immediate++;u.stack=[];sfx=[440,659,880];break;
   case 'again':
    if(old!=='finish'||!s?.over)return;
    R.newRun(d,s.seed,s.line,s.hard,s.captain,!!s.intro);
    d.immediate++;d.same++;u.stack=[];sfx=[440,659,880];break;
   default:{
    if(u.stack.length||!s)return;
    const r=R.act(d,key);if(!r)return;
    if(typeof r==='object'){
     fx=r;
     sfx=r.lost?[300,218,146]:r.win?[523,659,784,1046]:r.bolt?[660,987,1320]:r.large?[545,660,880]:[[440,660],[247,330],[740,990]][r.col];
    }else if(a==='shift')sfx=[343,459];
    else if(a==='tile')sfx=[580];
    else if(['hire','install','remove','buy','end','go'].includes(a))sfx=[523,784,987];
   }
  }
  const current=u.stack.at(-1)||d.run?.stage;
  // 连点打票时，别让下一次触碰误领战利品。
  if(current!==old)lockedUntil=now()+185;
  save();play(sfx);redraw(fx);return true
 }
 function target(e){return e.target?.closest?.('[data-k]')?.getAttribute('data-k')}
 function pointerStart(e){
  if(e.isPrimary===false)return;
  ignoreClick=false;press=null;
  let k=target(e);if(!k||!k.startsWith('tile:')||now()<lockedUntil)return;
  press={x:e.clientX,y:e.clientY,id:e.pointerId,row:Math.floor(+k.split(':')[1]/5)+1};
 }
 function pointerEnd(e){
  if(!press||press.id!==e.pointerId)return;
  let q=press;press=null;
  const dx=e.clientX-q.x,dy=e.clientY-q.y;
  let unit=Math.min(box.clientWidth/V.size(portrait)[0],box.clientHeight/V.size(portrait)[1]);
  if(Math.abs(dx)>Math.max(14,unit*24)&&Math.abs(dx)>1.24*Math.abs(dy)){
   e.preventDefault();ignoreClick=true;action('shift:'+(q.row*Math.sign(dx)));
  }else if(Math.abs(dy)>28)ignoreClick=true
 }
 svg.addEventListener('pointerdown',pointerStart);
 svg.addEventListener('pointerup',pointerEnd);
 svg.addEventListener('pointercancel',()=>{press=null});
 svg.addEventListener('click',e=>{
  let k=target(e);
  if(ignoreClick){ignoreClick=false;return}
  if(k&&now()>=lockedUntil){e.preventDefault();action(k)}
 });
 doc.addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  let k=target(e);
  if(e.key==='Escape'){if(u.stack.length&&u.stack.at(-1)!=='home')action('back');else if(!u.stack.length)action(d.run?.over?'home':'menu')}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(k)action(k);else if(!u.stack.length)action('fire')}
  if(e.key==='?'&&u.stack.at(-1)!=='help')action('help')
 });
 env.addEventListener('resize',()=>{if(portrait!==(box.clientHeight>box.clientWidth*1.03))redraw()});
 if(env.ResizeObserver)new env.ResizeObserver(()=>{if(portrait!==(box.clientHeight>box.clientWidth*1.03))redraw()}).observe(box);
 redraw();find('loading').hidden=true;
 return {action,redraw,state:()=>({d,u})}
}
return {create};
})(typeof Rail!=='undefined'?Rail:require('./engine'),typeof World!=='undefined'?World:require('./world'),typeof View!=='undefined'?View:require('./view'),typeof Ink!=='undefined'?Ink:require('./ink'));
if(typeof module!=='undefined'&&module.exports)module.exports=TrainApp;
if(typeof window!=='undefined'&&window.document)TrainApp.create(window);
