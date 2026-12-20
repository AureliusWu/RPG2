const View=((V,R,W)=>{
'use strict';
const {ink,paper,gold,mint,coral,pale,water,line,lav,rect,dot,path,tx,ct,rt,words,pic,sky,tap,button:B,wrapG,icon}=V;
const {crew,bonds,foes,lines,events,rules}=W;
const {ids}=R;
const ticket=['剑','盾','电'],hue=['#ff8169','#53dada','#ffcc51'],shade=['#852e2a','#075569','#885112'];
const two=n=>String(n).padStart(2,'0');
const panel=(x,y,w,h,b=line,c='url(#card)',r=18)=>rect(x,y,w,h,r,c,b,1.4);
const pill=(x,y,str,w,c=mint,z=16)=>rect(x,y-14,w,28,14,c)+ct(x+w/2,y,str,z,ink,800,w-12);
const num=v=>v>0?'+'+v:String(v);
function goal(s){return lines[s.line]}
function routeName(s){return (s.hard?'暴雨':'夜行')+' · '+goal(s).name}
function readI(i){return crew[i][0]+' · '+crew[i][1]}
function size(port){return port?[444,814]:[1136,600]}
function draw(d,u,port,fx=null){
 V.reset();let [w,h]=size(port),p=port,s=d.run,b=s?.b,screen=u.stack.at(-1)||(s?s.stage:'home');
 let x=p?16:28,r=w-x,a=w-2*x,out='';
 const add=v=>out+=v,btn=(...v)=>add(B(...v)),t=(...v)=>add(tx(...v)),m=(...v)=>add(ct(...v)),e=(...v)=>add(rt(...v));
 const panelAt=(...v)=>add(panel(...v)),para=(...v)=>add(words(...v)),art=(...v)=>add(pic(...v));
 function top(tag,cancel='back'){
  add(rect(0,0,w,65,0,'#071a2e','none',0,.96)+rect(0,64,w,1,0,'#294762'));
  add(icon(7,x+16,32,32,mint));t(x+43,31,tag,p?20:23,paper,800,'start',a-155);
  btn(r-91,10,91,42,'返回',cancel,1,18)
 }
 function header(){
  add(rect(0,0,w,65,0,'#07192c')+rect(0,64,w,1,0,'#41617a'));
  if(p){
   add(pill(13,32,two(s.step+1)+' / 6',69,gold,16));
   add(icon(3,105,32,23,coral));t(121,31,s.hp+'/'+s.max,17,paper,800,'start',61);
   add(icon(2,197,32,24,gold));t(212,31,s.energy+'/'+R.capacity(s),17);
   add(icon(4,270,32,24,gold));t(286,31,s.cash,17,gold);
   btn(335,10,96,42,'列车  ☰','menu',1,17)
  }else{
   add(icon(7,x+17,32,34,gold));t(x+46,31,goal(s).name,24,paper,800);
   t(194,33,two(s.step+1)+' / 06',19,mint,700);
   for(let j=0;j<6;j++)add(rect(277+j*21,27,16,9,3,j<s.step?mint:j===s.step?gold:line));
   add(icon(3,451,32,28,coral));t(473,31,'耐久 '+s.hp+' / '+s.max,20);
   add(icon(2,643,32,28,gold));t(663,31,'能量 '+s.energy+' / '+R.capacity(s),20);
   add(icon(4,840,32,29,gold));t(860,31,s.cash+' 金',20,gold);
   btn(940,10,63,42,'？','help',1,21);btn(1015,10,96,42,'菜单','menu',1,19)
  }
 }
 function title(big,sub=''){
  t(x,p?99:107,big,p?27:32,paper,900,'start',a);
  if(sub)para(x,p?149:150,a,p?62:54,sub,p?18:21,pale,500)
 }
 function solo(title,sub,i,level=0){
  top(title);
  para(x,105,a,61,sub,19,pale);
 }
 function home(){
  if(p){
   let k=490/900;
   add(V.crop('bg',0,0,w,490,k,(w-1600*k)*.96,0));
  }else add(sky(w,h));
  add(rect(0,0,w,h,0,p?'url(#dawn)':'url(#haze)'));
  if(p)add(rect(0,0,w,75,0,'#071b2d','none',1,.67));
  let sx=p?22:52,ty=p?431:220;
  add(icon(7,sx+17,40,34,gold));t(sx+42,39,'江 灯 电 车   /   07',17,paper,800);
  add(tap('sound',w-138,15,51,48,panel(w-138,15,51,48,'#96b9d3','#0c2739',15)+icon(d.sound?5:6,w-113,39,29,paper),d.sound?'关闭音效':'开启音效'));
  btn(w-77,15,52,46,'？','help',1,23);
  add(path('M'+sx+' '+(ty-66)+'h46m7 0h8','none',gold,4));
  t(sx+74,ty-66,'把 终 点 站 开 回 来',p?16:20,gold,800);
  t(sx-3,ty+5,'七路夜行',p?72:94,'#062338',900);
  add(tx(sx-3,ty,'七路夜行',p?72:94,paper,900,'start',0,'font-family="Noto Serif CJK SC, Songti SC, SimSun, serif"'));
  t(sx,ty+(p?63:86),'六站路，三名搭档，一趟追鲸的夜班。',p?19:22,paper,600,'start',p?396:492);
  let yy=p?552:369,cw=p?400:400;
  let active=s&&!s.over;
  btn(sx,yy,cw,67,active?'继续乘车  /  第 '+(s.step+1)+' 站  ›':s?.over?'再开一趟   ›':'检票上车   ›',active?'resume':'plan',0,26);
  btn(sx,yy+83,(cw-12)/2,54,active?'重新发车':s?.over?'上趟小票':'乘车指南',active?'confirm':s?.over?'resume':'help',1,20);
  btn(sx+(cw+12)/2,yy+83,(cw-12)/2,54,'夜班手账  '+d.ends.length+'/6','book',1,20);
  t(sx,h-39,u.fail?'暂时无法存档，请保持窗口打开。':d.runs?'已发 '+d.runs+' 趟　·　到站 '+d.wins+' 趟　·　纪录 '+d.high:'单人离线　 /　 自动存档　 /　 试作 2.0',p?15:17,u.fail?coral:pale,500,'start',p?w-44:480)
 }
 function teamCard(i,v,hire){
  let c=crew[v],code=hire?'hire:'+v:'start:'+v,sy=hire?R.pairs(s,v):[],bond=sy.length?bonds[sy[0]]:null;
  let q='';
  if(!p){
   let gap=18,cw=(a-2*gap)/3,xx=x+i*(cw+gap),yy=hire?193:208,hh=574-yy;
   q+=panel(xx,yy,cw,hh,bond?gold:line);
   let l=hire?117:125;
   q+=pic(false,v,xx+16,yy+16,l,16);
   q+=tx(xx+l+33,yy+45,c[0],30,paper,900);
   q+=tx(xx+l+33,yy+83,c[1],19,mint,600);
   q+=words(xx+19,yy+181,cw-38,59,c[2],21,paper,700);
   q+=words(xx+19,yy+247,cw-38,70,bond?bond[2]+' '+bond[3]:'“'+c[3]+'”',17,bond?gold:pale,500);
   q+=rect(xx+14,yy+hh-69,cw-28,54,12,hire?'#79ebd2':'url(#tap)');
   q+=ct(xx+cw/2,yy+hh-43,hire?'请'+c[0]+'上车':'带'+c[0]+'出发',21,ink,800);
   add(tap(code,xx,yy,cw,hh,q,c[0]+c[2]));
  }else{
   let yy=(hire?209:244)+i*(hire?195:180),hh=hire?181:167;
   q+=panel(x,yy,a,hh,bond?gold:line);
   q+=pic(false,v,x+12,yy+13,91);
   q+=tx(x+118,yy+26,c[0],23,paper,800)+rt(r-16,yy+26,c[1],16,mint);
   q+=words(x+118,yy+74,a-131,62,c[2],17,paper);
   q+=words(x+14,yy+hh-34,a-97,54,bond?bond[2]+' · '+bond[3]:'“'+c[3]+'”',15,bond?gold:pale,500);
   q+=rect(r-78,yy+hh-57,66,45,12,'url(#tap)')+ct(r-45,yy+hh-35,hire?'招募':'出发',18,ink);
   add(tap(code,x,yy,a,hh,q,c[0]+c[2]));
  }
 }
 function plan(){
  top('选择搭档，开出七路');
  let z=lines[u.line],on=d.wins>0;
  add(pill(x,103,'线路 '+two(u.line+1),92,gold,17));
  t(x+107,103,z.name,p?21:25,paper,800);
  if(on){btn(r-(p?170:294),79,p?78:134,45,'换线','line',1,19);btn(r-(p?82:146),79,p?82:146,45,u.hard?'暴雨':'普通','hard',u.hard?3:4,19)}
  else e(r,103,'通关解锁另两线',p?15:18,pale,500,p?134:240);
  para(x,p?163:161,a,p?58:51,z.start,p?18:21,paper);
  if(u.line){
   m(w/2,p?211:192,z.rule,p?16:17,mint,700,a)
  }else if(p)m(w/2,213,'选一位首发　·　途中还可再招募两位',16,mint,500);
  for(let i=0;i<3;i++)teamCard(i,i,false)
 }
 function join(){
  title('站台上还有三位乘客',goal(s).clues[s.step===0?0:1]);
  if(p)m(w/2,190,'本次只能带一位　·　金色表示能搭档',15,gold);
  else e(r,106,'本次只能带一位  /  金色表示能搭档',18,gold);
  s.offer.forEach((v,i)=>teamCard(i,v,true))
 }
 function roads(){
  if(s.step===5){
   let g=goal(s),i=g.boss;
   title('终点前的最后一战',g.reveal);
   let q=R.route(s,0);
   let xx=p?101:50,yy=p?209:199,l=p?242:335;
   art(true,i,xx,yy,l,25);
   let ax=p?x:427,ww=p?a:r-450;
   t(ax,p?492:237,foes[i][0],p?28:36,paper,900);
   e(ax+ww,p?492:238,'强度 '+q.hp,p?20:23,coral);
   para(ax,p?554:315,ww,76,foes[i][5+1],p?18:22,pale);
   para(ax,p?644:397,ww,66,g.order,p?21:24,mint,700);
   btn(ax,p?714:463,ww,65,'追上去　›','go:0',0,24);
   return
  }
  title('前方岔道，挑一条路','赢了能把对手的零件装上车。走险路多赚 5 金。');
  [0,1].forEach(j=>{
   let q=R.route(s,j),i=q.foe,f=foes[i],ww=p?a:(a-20)/2,hh=p?276:345,xx=p?x:x+(ww+20)*j,yy=p?207+j*293:196;
   let z=panel(xx,yy,ww,hh,q.red?'#bc735b':line);
   let l=p?105:135,lx=xx+17,ly=yy+18,xx2=lx+l+18;
   z+=pic(true,i,lx,ly,l)+tx(xx2,ly+18,f[1],p?23:27,paper,850)+pill(xx+ww-97,ly+18,q.red?'险路':'常规',80,q.red?coral:mint);
   z+=tx(xx2,ly+(p?57:73),f[0]+'  ·  强度 '+q.hp,p?17:22,pale);
   z+=tx(xx2,ly+(p?88:112),'战利金  +'+q.reward,19,gold);
   z+=tx(lx,yy+(p?151:189),'可拆  /  '+f[2],p?18:22,mint,800);
   z+=words(lx,yy+(p?188:238),ww-38,p?46:60,f[3],p?17:20,paper);
   z+=rect(lx,yy+hh-(p?59:70),ww-34,p?44:54,11,q.red?'#ffab7d':'#71e8cf')+ct(xx+ww/2,yy+hh-(p?37:43),'开往'+f[1]+'　›',20,ink,800);
   add(tap('go:'+j,xx,yy,ww,hh,z,'开往'+f[1]))
  });
  if(!p)m(w/2,573,'本趟搭档　'+s.crew.map(i=>crew[i][0]).join('　/　')+'　　　零件槽　'+s.gear.length+' / '+s.slots,18,pale);
 }
 function ticketCell(k,col,x0,y0,cw,ch,active,sleep){
  let f=hue[col],br=shade[col],wd=cw-7,ht=ch-8,mid=ht/2;
  let z=rect(0,4,wd,ht,10,br)+rect(0,0,wd,ht,10,f,active?'#fff9df':'none',active?3.9:0);
  z+=dot(0,mid,4.5,'#0b2035')+dot(wd,mid,4.5,'#0b2035');
  let pad=p?7:10;
  for(let j=0;j<5;j++)z+=rect(wd-pad,9+(ht-22)*j/4,1.7,3,1,br,'none',0,.7);
  z+=icon(col,wd*.46,mid,Math.min(ht*.70,wd*.68),br);
  if(active)z+=dot(10,10,5,paper);
  if(sleep)z+=rect(0,0,wd,ht,10,'#0c1c35','none',0,.38);
  let drop=fx?.drop?.[k]||0;
  if(drop>0)z='<g class="drop" style="--d:-'+Math.min(105,drop*36)+'px">'+z+'</g>';
  z=wrapG(x0+3.5,y0+1,z);
  add(tap('tile:'+k,x0,y0,cw,ch,z,'第'+(1+Math.floor(k/5))+'行第'+(k%5+1)+'列 '+ticket[col]+'票'))
 }
 function battle(){
  let b=s.b,j=b.foe,f=foes[j],cur=R.intent(s,b),nxt=R.intent(s,b,1),pick=b.pick,tiles=R.turned(b.board,b.shift);
  let pre=pick>=0?R.calc(s,pick,b.shift):null;
  const left=p?x:22,ww=p?a:423,y0=p?77:86,hh=p?138:170;
  panelAt(left,y0,ww,hh);
  let len=p?111:133,dx=left+len+(p?25:29),extra=ww-len-(p?40:48);
  art(true,j,left+13,y0+(hh-len)/2,len,15);
  t(dx,y0+28,b.boss?goal(s).target:f[0],p?22:24,paper,900,'start',extra-113);
  e(left+ww-14,y0+28,b.hp+' / '+b.max,p?19:20,coral,800,116);
  let sy=y0+(p?52:61);
  add(rect(dx,sy,extra,10,5,'#071728')+rect(dx,sy,extra*b.hp/b.max,10,5,'#f67462'));
  if(pre&&b.hp>pre.enemy)add(rect(dx+extra*pre.enemy/b.max,sy,extra*(b.hp-pre.enemy)/b.max,10,4,'#ffd891'));
  function alert(i){
   let v=[];v.push(i.name+' '+i.hit);if(i.armor)v.push('挡 '+i.armor);if(i.steal)v.push('伤车偷 '+i.steal+' 金');if(i.regen)v.push('回 '+i.regen);return v.join(' · ')
  }
  t(dx,y0+(p?84:104),'本回合  '+alert(cur),p?18:21,gold,800,'start',extra);
  t(dx,y0+(p?116:138),'下一回  '+alert(nxt),p?16:18,pale,500,'start',extra);
  if(!p){
   panelAt(left,271,ww,111);t(left+17,300,'车盾  '+b.shield,22,mint,800);
   let fg=b.fire?'灼伤 '+b.fire+' / 回合':b.colour!==-1?'上次  '+ticket[b.colour]+'票':'第 '+(b.turn+1)+' 回合';
   e(left+ww-16,300,fg,18,pale);
   for(let i=0;i<3;i++){let xx=left+19+i*132;
    add(icon(i,xx+14,348,30,hue[i]));t(xx+36,348,[R.has(s,0)?'打 4':'打 3','打 1 盾 2','打 1 能 1'][i],17,hue[i],700,'start',92)}
  }
  let hy=p?228:398,py=p?49:72;
  let crewBox=panel(left,hy,ww,py);
  s.crew.forEach((n,i)=>crewBox+=pic(false,n,left+9+i*(p?42:59),hy+6,p?37:57,10));
  if(p)crewBox+=tx(left+151,hy+24,'盾 '+b.shield,18,mint,800)+tx(left+219,hy+24,b.fire?'火 '+b.fire+'/回合':'第 '+(b.turn+1)+' 回',16,gold);
  crewBox+=rt(left+ww-13,hy+py/2,p?'列车详情 ›':'零件 '+s.gear.length+'/'+s.slots+' · 查看列车 ›',p?15:19,pale,700);
  add(tap('team',left,hy,ww,py,crewBox,'查看列车与搭档'));
  let boardX=p?7:463,boardY=p?318:123,boardW=p?w-14:w-boardX-18,ah=p?45:58,cw=(boardW-2*ah)/5,ch=p?69:79;
  let prompt='每回合可换轨一次　·　点箭头或左右滑动';
  if(!s.step&&b.turn===0&&s.intro)prompt='点第二排左箭头，再选连起来的红票';
  if(s.line===1&&!b.bloom)prompt='四叶草　·　恰好出 4 张，额外打 10、修 4';
  if(s.line===2)prompt='三色连映　·　还差 '+ticket.filter((_,i)=>!(b.reel&(1<<i))).join('、')+'　·　集齐打 18';
  if(b.shift)prompt='已移第 '+Math.abs(b.shift)+' 排　·　再点同一箭头还原';
  if(pre)prompt=pre.large?'六连奖励　·　额外打 6 点，获得 1 金':'再点选中的票，或按下方按钮打出';
  if(pre?.special)prompt=pre.special===10?'四叶草开花　·　额外伤害 10，修复 4':'三色连映　·　额外伤害 18';
  m(boardX+boardW/2,boardY-22,prompt,p?16.5:19,pre?.large?gold:mint,700,boardW-12);
  add(rect(boardX+ah-4,boardY-6,cw*5+8,ch*4+9,15,'#081b30'));
  for(let row=0;row<4;row++){
   for(let dir of [-1,1]){
    let X=boardX+(dir<0?0:boardW-ah),Y=boardY+row*ch,shift=dir*(row+1),on=b.shift===shift;
    let mark=s.intro&&s.step===0&&b.turn===0&&shift===-2&&!b.shift&&b.pick===-1;
    let arr=rect(X+4,Y+1,ah-8,ch-5,10,on?mint:mark?gold:'#20435e',on?mint:mark?paper:'#38647d',1.3);
    arr+=wrapG(X+ah/2,Y+ch/2-2,path('M'+(-5*dir)+' -10 L'+(5*dir)+' 0 L'+(-5*dir)+' 10','none',on||mark?ink:paper,4));
    add(tap('shift:'+shift,X,Y,ah,ch,arr,'第'+(1+row)+'排'+(dir<0?'左移':'右移')))
   }
  }
  for(let i=0;i<20;i++)ticketCell(i,tiles[i],boardX+ah+(i%5)*cw,boardY+Math.floor(i/5)*ch,cw,ch,!!pre?.cells.includes(i),pre&&!pre.cells.includes(i));
  if(!p){
   if(pre)btn(left+ww-86,542,86,39,'撤销','clear',1,16);
   let log=b.feedback||(!s.step&&s.intro?'选票只预览，不会出手。先打中一组，再看车盾。':f[6]);
   para(left+4,pre?508:530,ww-9,pre?59:80,log,19,pale,500);
  }else{
   let log=b.feedback||'红票打 3　蓝票打 1 挡 2　黄票打 1 充 1';
   if(!b.feedback&&R.has(s,0))log=log.replace('打 3','打 4');
   m(w/2,608,log,15,pale,500,w-24);
  }
  let boxX=p?x:boardX,boxY=p?628:454,boxW=p?a:boardW,boxH=p?93:121;
  if(pre){
   const hit=pre.win?'击破！':pre.lost?'会翻车':pre.hurt?'挨 '+pre.hurt+' 点':'不掉血';
   panelAt(boxX,boxY,boxW,boxH,pre.lost?coral:pre.win?mint:line);
   t(boxX+16,boxY+(p?26:35),ticket[pre.col]+' × '+pre.n+'  ·  打 '+pre.amount+'  ·  '+hit,p?22:23,pre.lost?coral:pre.win?mint:gold,800,'start',boxW-(p?32:196));
   let effect=['剩盾 '+pre.shield,'能 '+pre.energy];
   if(pre.bolt)effect.push('放电 '+pre.bolt);if(pre.pause)effect.push('定身');
   if(pre.fixed)effect.push('修 '+pre.fixed);if(pre.regain)effect.push('敌回 '+pre.regain);
   if(pre.extra)effect.push(num(pre.extra)+' 金');
   t(boxX+16,boxY+(p?63:83),effect.join(' · '),p?16:18,pale,600,'start',boxW-(p?32:188));
   btn(p?124:boxX+boxW-165,p?735:boxY+24,p?304:148,p?58:71,pre.lost?'仍要打出':pre.win?'击破  ›':'打出  ›','fire',pre.lost?3:pre.win?2:0,23)
  }else{
   panelAt(boxX,boxY,boxW,boxH);
   t(boxX+16,boxY+(p?28:34),'点同色票预览，再点一次打出',p?20:22,paper,800,'start',boxW-(p?32:151));
   t(boxX+16,boxY+(p?64:81),'上下左右相连　·　凑 6 张有奖励',p?16:18,gold,700,'start',boxW-(p?32:146));
   if(p)btn(124,735,304,58,b.hinted?'本战已提示':'九斤提示  ·  每战一次',b.hinted?'':'hint',4,19);
   else btn(boxX+boxW-138,boxY+28,119,61,b.hinted?'已提示':'提示 ×1',b.hinted?'':'hint',4,19)
  }
  if(p)btn(x,735,97,58,pre||b.shift?'撤销':'规则',pre||b.shift?'clear':'help',1,19);
 }
 function loot(){
  let j=b.foe,f=foes[j],full=s.gear.length===s.slots,showPay=b.fixed?'  /  修复 '+b.fixed:'';
  t(x,p?99:107,'击破'+f[0]+'，拆点什么？',p?24:32,paper,900,'start',a-(p?126:222));
  btn(r-(p?113:207),p?79:82,p?113:207,p?41:48,p?'广播 '+s.kills+' ›':'车载广播  /  '+two(s.kills)+'  ›','radio',4,p?16:19);
  para(x,p?157:156,a,p?57:52,'第 '+b.turn+' 回合收工　/　战利金 +'+b.paid+showPay+'　/　'+b.feedback,p?17:20,pale);
  let xx=p?x:28,yy=p?202:206,ww=p?a:513,l=p?99:155;
  panelAt(xx,yy,ww,p?213:335);
  art(true,j,xx+16,yy+17,l,16);
  let ax=xx+34+l,aw=ww-l-49;
  t(ax,yy+(p?38:49),'战利品   /   '+s.gear.length+' 格已用',p?16:18,mint,700);
  t(ax,yy+(p?77:103),f[2],p?25:32,gold,900,'start',aw);
  para(xx+17,yy+(p?159:243),ww-34,p?72:110,f[3],p?20:24,paper,700);
  let buttons=[
   [full?'拆旧换新':'装上列车',full?'保留新零件，挑一个旧件换掉。':'本趟生效，还剩 '+(s.slots-s.gear.length)+' 个空槽。',full?'replace':'install',gold],
   ['熔成 6 金','存钱，进车场买强化或扩建车厢。','salvage',mint],
   ['修复 '+Math.min(12,s.max-s.hp)+' 点',s.hp<s.max?'用零件补车身，最多修 12 点。':'本车耐久已满。',s.hp<s.max?'repair':'',pale]];
  let bx=p?x:562,bw=r-bx;
  buttons.forEach(([a,b,code,c],i)=>{
   let y=(p?444:201)+(p?113:120)*i,hh=p?100:105;
   add(tap(code,bx,y,bw,hh,panel(bx,y,bw,hh,i?line:gold)+tx(bx+18,y+28,a,22,c,800)+tx(bx+18,y+69,b,18,paper,500,'start',bw-62)+rt(bx+bw-18,y+hh/2,'›',30,c),a))
  })
 }
 function swap(){
  title('用'+foes[b.foe][2]+'换掉哪一件？',foes[b.foe][3]);
  s.gear.forEach((j,i)=>{
   let y=(p?204:188)+i*(p?121:80),l=p?65:53,q=panel(x,y,a,p?110:70);
   q+=pic(true,j,x+13,y+(p?22:8),l,10);
   q+=tx(x+l+29,y+(p?24:34),foes[j][2],p?19:21,gold,800);
   q+=words(p?x+l+29:x+267,y+(p?72:35),p?a-l-83:a-360,p?56:54,foes[j][3],p?16:19,paper);
   q+=rt(r-15,y+(p?24:35),p?'换掉':'替换  ›',p?16:19,mint);
   add(tap('remove:'+i,x,y,a,p?110:70,q,'换掉'+foes[j][2]))
  });
  btn(x,h-82,a,54,'不换了，返回战利品','keep',1)
 }
 function story(){
  let ev=events[s.event],i=ev[1];
  title('中途站  /  '+ev[0],'');
  let xx=p?x:32,yy=p?148:170,ll=p?112:180;
  art(false,i,xx,yy,ll);
  t(xx+ll+19,yy+18,crew[i][0],22,mint,800);
  para(xx+ll+19,yy+(p?76:96),p?a-ll-20:264,p?92:139,ev[2],p?17:23,paper,600);
  if(!p){
    t(x,431,'随车日记',18,gold);
    para(x,490,448,88,crew[s.crew.at(-1)][3],19,pale)
  }else{
    para(x,322,a,72,crew[s.crew.at(-1)][0]+'上车时说，“'+crew[s.crew.at(-1)][3]+'”',16,pale)
  }
  let ax=p?x:560,ay=p?389:174,ww=r-ax,hh=p?158:160;
  for(let j=0;j<2;j++){
   let y=ay+j*(hh+22),n=3+j*4,can=ev[n+2]!=='risk'||s.hp>5;
   let box=panel(ax,y,ww,hh,can?line:'#643842')+pill(ax+18,y+39,j?'乙':'甲',43,j?mint:gold,17);
   box+=tx(ax+78,y+39,ev[n],p?22:24,paper,800)+rt(r-22,y+39,'›',30,gold);
   box+=words(ax+20,y+104,ww-40,65,can?ev[n+1]:'耐久不足，不能选这条路。',p?19:21,j?mint:gold,600);
   add(tap(can?'choice:'+j:'',ax,y,ww,hh,box,ev[n]+' '+ev[n+1]))
  }
  if(p)m(w/2,775,'这次决定会写进结束小票。',16,pale)
 }
 function shop(){
  title('七路车场   /   '+(s.step===1?'上半夜':'下半夜'),s.msg||(s.step===3?'这是最后一次进车场。剩下的金只在本趟有效。':'每项商品本站只卖一次。剩下的金可以留到下一站。'));
  if(s.step===3&&!s.msg)para(x,p?149:150,a,55,'',16);
  let state='零件 '+s.gear.length+'/'+s.slots+'　·　伤害 +'+s.edge+'　·　黄票充能 +'+s.volt;
  for(let i=0;i<4;i++){
    let col=p?0:i%2,row=p?i:Math.floor(i/2),ww=p?a:(a-18)/2,xx=x+col*(ww+18),yy=(p?198:179)+row*(p?117:136),hh=p?105:120;
    let dis=R.canBuy(s,i),cost=R.price(s,i),goods=R.goods[i];
    let body=panel(xx,yy,ww,hh,dis?line:'#6e8c92')+tx(xx+17,yy+30,goods[0],p?21:23,paper,800);
    body+=rt(xx+ww-17,yy+30,dis?dis+' · '+cost+' 金':cost+' 金   ＋',p?18:20,dis?pale:gold,800);
    body+=tx(xx+17,yy+(p?75:83),goods[2],p?17:20,dis?pale:mint,500,'start',ww-34);
    add(tap(dis?'':'buy:'+i,xx,yy,ww,hh,body,goods[0]+' '+cost+'金'))
  }
  m(w/2,p?686:468,state,p?16:19,pale,600,a);
  btn(x,p?724:505,a,61,'离开车场，前往第 '+(s.step+2)+' 战　›','leave',0,22)
 }
 function last(){
  let g=goal(s);title('终点到了。最后一件事',g.ask);
  let l=p?232:336,xx=p?(w-l)/2:x,yy=p?213:197;
  art(true,g.boss,xx,yy,l,25);
  let ax=p?x:424,ay=p?499:214,ww=r-ax;
  if(!p)t(ax,ay+15,'完好到站　 /　剩余耐久 '+s.hp+'　 /　'+s.beat+' 回合',20,mint);
  else m(w/2,ay-20,'完好到站　 /　选择一个结局',18,mint);
  g.ends.forEach((o,i)=>{
   let y=ay+(p?16:58)+i*(p?117:129),seen=d.ends.includes(s.line*2+i);
   let z=panel(ax,y,ww,103,i?line:gold)+tx(ax+21,y+32,o[0],p?20:24,paper,800,'start',ww-50)+tx(ax+21,y+73,seen?'已读  /  '+o[1]:'尚未收录',p?16:18,i?mint:gold)+rt(r-15,y+51,'›',30,gold);
   add(tap('end:'+i,ax,y,ww,103,z,o[0]))
  })
 }
 function finish(){
  let win=s.won,g=goal(s),end=win?g.ends[s.terminal]:null;
  top(win?'到站小票　 /　'+g.name:'停驶记录　 /　第 '+(s.step+1)+' 战','home');
  if(win){
   t(x,p?114:122,end[1],p?31:41,gold,900);
   para(x,p?196:213,p?a:685,p?108:112,end[2],p?20:25,paper,600);
   para(x,p?293:316,p?a:685,p?74:75,end[3],p?18:23,mint,700);
   if(!p)art(true,g.boss,788,91,278,25)
  }else{
   t(x,p?116:126,'在'+foes[b.foe][1]+'翻车了',p?29:34,coral,900);
   let hint=s.hp===0&&b.hp===0?'你和对手同时倒下。反击会先承伤，下一趟试试提前放电。':b.foe===10?'星幕鳐的穿透能绕过盾。试着带青苔回血，在散场前多存一点电。':b.foe===11?'先把蓝票留给落锚那拍，第一拍可以充能。放电能穿透敌方的挡板。':s.best<7?'左右换轨能把小块连成大片。每次 6 连都多打 6 点、给 1 金。':'预览时看会损失多少耐久。存住蓝票挡重击，看到“击破”就放心打。';
   para(x,p?196:211,p?a:675,110,hint,p?20:24,paper,600);
   para(x,p?291:305,p?a:680,77,'对手剩 '+b.hp+' 点。'+b.feedback,p?18:21,gold);
   if(!p)art(true,b.foe,788,91,278,25)
  }
  let stat=(p?'打出 ':'打票 ')+s.beat+' 回合　·　最高 '+s.best+' 连　·　单次 '+s.peak+' 伤';
  panelAt(x,p?356:385,a,p?98:70);
  t(x+17,p?385:419,stat,p?17:21,paper,700,'start',a-32);
  if(p)t(x+17,425,'得分 '+s.score+'　·　纪录 '+d.high+'　·　结局 '+d.ends.length+'/6',16,gold);
  else e(r-20,419,'得分 '+s.score+'　·　最佳 '+d.high+'　·　结局 '+d.ends.length+'/6',20,gold);
  let note=win&&d.wins===1?'新线已开通，去云上苗圃或倒挂影院。':win?'换一条路线，或者挑战暴雨。':'原班次可重跑，换轨和选路由你重新决定。';
  if(p){
   para(x,507,a,75,note,18,pale);
   btn(x,580,a,60,'换搭档，开新一趟','plan',0);
   btn(x,654,(a-12)/2,55,'原班次重跑','again',1,19);
   btn(x+(a+12)/2,654,(a-12)/2,55,'随车日记','memo',1,19);
   btn(x,724,a,54,'收工，回车库','home',4,19)
  }else{
   t(x,483,note,18,pale);
   let bw=(a-42)/4;
   ['换搭档，开新一趟','原班次重跑','随车日记','收工，回车库'].forEach((n,i)=>btn(x+i*(bw+14),512,bw,59,n,['plan','again','memo','home'][i],i===0?0:i===3?4:1,20))
  }
 }
 function stackRows(rows,sy,ey){
  let count=rows.length,dy=(ey-sy)/count;
  rows.forEach(([lab,v,color],i)=>{
    let yy=sy+dy*i,xy=p?x+14:x+19;
    panelAt(x,yy,a,dy-9);
    if(p){
     t(xy,yy+21,lab,17,color||gold,800,'start',a-30);
     para(xy,yy+31+(dy-48)/2,a-28,dy-50,v,16,paper)
    }else{
     t(xy,yy+dy/2-5,lab,20,color||gold,800,'start',232);
     para(x+265,yy+dy/2-5,a-289,dy-19,v,19,paper)
    }
  })
 }
 function radio(){
  let j=u.index,v=W.radio[s.line][j],total=Math.min(5,s.kills);
  top('车载广播　/　文字回放');
  let prevIndex=j===0, atEnd=j===total-1;
  t(x,p?110:104,v[0],p?26:31,gold,900,'start',a-88);
  e(r,p?110:104,two(j+1)+' / '+two(total),18,mint);
  para(x,p?177:156,a,p?82:58,v[1],p?18:20,pale);
  let dy=p?92:61;
  for(let [i,[who,speech]] of v.slice(2).entries()){
   let yy=(p?239:194)+i*dy,own=who==='小江',sz=p?17:20;
   add(rect(x,yy,a,dy-7,11,own?'#104145':'#122d46',own?'#2e6860':line));
   t(x+13,yy+dy/2-3,who,sz,own?mint:gold,800,'start',p?61:87);
   para(x+(p?84:128),yy+dy/2-3,a-(p?99:146),dy-18,speech,sz,paper,500)
  }
  let cw=(a-22)/3;
  [ ['上一段',prevIndex?'':'earlier',1],['返回','back',0],['下一段',atEnd?'':'later',1] ].forEach(([l,k,c],i)=>btn(x+i*(cw+11),h-82,cw,53,l,k,c,19));
 }
 function memo(){
  top('随车日记　 /　班次 '+s.seed);
  let a=s.crew.map(i=>[crew[i][0],s.won?crew[i][4]:crew[i][3],mint]);
  for(let [ev,j] of s.choices)a.push([events[ev][0]+' · '+events[ev][3+4*j],events[ev][6+4*j],gold]);
  stackRows(a,94,h-86);
  if(s.kills>0){
   btn(x,h-77,(w-x*2-12)/2,50,'回到小票','back',1,19);
   btn(w/2+6,h-77,(w-x*2-12)/2,50,'广播回放','archive',2,19)
  }else btn(x,h-77,w-x*2,50,'回到小票','back',1,20)
 }
 function team(){
  top('本趟列车　/　'+(u.equip?'设备':'搭档'));
  let sy=p?149:142;
  let a1=(a-12)/2;
  btn(x,79,a1,47,'搭档与羁绊','roster',u.equip?1:2,18);
  btn(x+a1+12,79,a1,47,'零件 '+s.gear.length+'/'+s.slots,'parts',u.equip?2:1,18);
  let rows=[];
  if(u.equip){
   if(s.line)rows.push([goal(s).tag,goal(s).rule,mint]);
   for(let v of s.gear)rows.push([foes[v][2],foes[v][3]]);
   if(!s.gear.length)rows.push(['零件槽还是空的','赢下战斗就能把对手的招牌零件装上车。']);
   rows.push(['车场改装','直接伤害 +'+s.edge+'。每组黄票额外充 '+s.volt+'。接下来 '+s.guard+' 战，开局另加 6 盾。',mint]);
  }else{
   s.crew.forEach(i=>rows.push([readI(i),crew[i][2],mint]));
   for(let i of R.pairs(s))rows.push([bonds[i][2],bonds[i][3]+' '+bonds[i][4],gold]);
   if(!R.pairs(s).length)rows.push(['羁绊','招募乘客时，金边代表他能和现有搭档解锁新能力。'])
  }
  stackRows(rows,sy,h-26)
 }
 function book(){
  top('夜班手账　 /　'+['乘客','零件','结局','反馈'][u.book]);
  let tabs=['乘客 '+d.people.length+'/9','零件 '+d.parts.length+'/9','结局 '+d.ends.length+'/6','反馈'],tw=(a-24)/4,cw=(a-20)/3;
  tabs.forEach((v,j)=>btn(x+j*(tw+8),77,tw,46,v,'tab:'+j,u.book===j?2:1,p?15:19));
  if(u.book===3){
   let info='出发 '+d.runs+' 趟　·　通关 '+d.wins+' 趟　·　翻车 '+(d.played-d.wins)+' 趟';
   t(x,170,info,p?19:24,mint,800,'start',a);
   t(x,p?213:219,'结算页直接再开 '+d.immediate+' 趟，其中原班次 '+d.same+' 趟。',p?17:20,paper,600,'start',a);
   para(x,p?299:292,a,p?102:77,'假如以后增加三条全新线路和三位搭档，合计 6 元一次买断，你会考虑买吗？',p?21:24,paper,700);
   let choices=['愿意','有兴趣，会等一等','不考虑','暂不回答'];
   choices.forEach((lbl,i)=>{let wd=p?a:(a-45)/4;
    btn(p?x:x+i*(wd+15),p?380+i*75:354,wd,57,(d.ask===lbl?'已选　':'')+lbl,'poll:'+i,d.ask===lbl?2:1,p?18:19)
   });
   para(x,p?742:487,a,p?96:107,'仅作假设，不收款。此页统计和回答只保留在本机。你可以随时改选，或自愿截图给制作者。',p?16:19,pale);
   return
  }
  if(u.book===2){
   let rows=R.ids(6).map(i=>{let l=lines[Math.floor(i/2)];return [l.name+'  /  '+(i%2?'乙':'甲'),d.ends.includes(i)?l.ends[i%2][1]+'　'+l.ends[i%2][3]:'通关这条线路，在最后选择第'+(i%2?'二':'一')+'项。',d.ends.includes(i)?gold:pale]});
   stackRows(rows,145,h-15);
  }else{
   let gear=u.book===1;
   for(let i=0;i<9;i++){
    let row=Math.floor(i/3),col=i%3,xx=x+col*(cw+10),yy=145+row*(p?210:145);
    panelAt(xx,yy,cw,p?199:134);
    let got=(gear?d.parts:d.people).includes(i),label=gear?foes[i][2]:crew[i][0],info=gear?foes[i][3]:crew[i][2];
    let l=p?75:82,ax=p?xx+(cw-l)/2:xx+11,ay=yy+(p?11:25);
    art(gear,i,ax,ay,l);
    if(!got)add(rect(ax,ay,l,l,13,'#06182b','none',1,.64)+ct(ax+l/2,ay+l/2,'？',23,paper));
    if(p){
     m(xx+cw/2,yy+105,label,16,got?gold:pale,800,cw-12);
     para(xx+cw/2,yy+156,cw-14,65,got?info:gear?'拆取自'+foes[i][0]:'招募后收录',14,got?paper:pale,500,'middle',1.22);
    }else{
     t(xx+107,yy+35,label,21,got?gold:pale,800);
     para(xx+107,yy+84,cw-122,66,got?info:gear?'拆取自'+foes[i][0]:'招募后收录',17,got?paper:pale)
    }
   }
  }
 }
 function menu(){
  top('第 '+(s.step+1)+' 战　/　'+routeName(s));
  title('临时停靠','班次 '+s.seed+'　·　'+s.beat+' 回合　·　最高 '+s.best+' 连');
  if(s.kills)btn(r-145,81,145,42,'广播回放','archive',4,18);
  let opts=[['继续','back',0],['本趟列车','team',2],['乘车指南','help',1],['夜班手账','book',1],[d.sound?'音效　开':'音效　关','sound',1],[d.fast?'动效　简洁':'动效　完整','fast',1],['重新发车','confirm',3],['返回车库','home',1]];
  opts.forEach(([v,c,k],i)=>{
   let ww=(a-16)/2;
   btn(x+(ww+16)*(i%2),(p?229:191)+Math.floor(i/2)*(p?110:82),ww,p?88:66,v,c,k,20)
  });
  m(w/2,h-49,u.fail?'暂时无法存档。请保持窗口打开。':'进度自动保存在这台设备。不联网，不扣款。',p?15:18,pale,500,a)
 }
 const pop={radio,team,home,plan,menu,memo,book,confirm:()=>{
  top('重新发车');
  m(w/2,h/2-80,'放弃这一趟的进度？',p?25:32,gold);
  m(w/2,h/2-14,'已收录的乘客、零件和结局会保留。',p?18:22,paper);
  let ww=Math.min(a/2-6,245);
  btn(w/2-ww-6,h/2+50,ww,63,'继续这一趟','back',2,20);
  btn(w/2+6,h/2+50,ww,63,'去选新搭档','plan',3,20)
 },help:()=>{
  top('乘车指南　/　'+(u.page+1)+' 张，共 2 张');
  let rows=u.page?rules.slice(4):rules.slice(0,4);
  stackRows(rows,86,h-100);
  btn(x,h-85,a,55,u.page?'知道了':'敌人、经营与存档  ›',u.page?'back':'page',0,20)
 }};
 if(screen==='home'){home()}
 else{
  add(sky(w,h)+rect(0,0,w,h,0,'#06172b','none',1,screen==='fight'?.91:.85));
  if(pop[screen])pop[screen]();
  else if(screen==='finish')finish();
  else{header();({route:roads,fight:battle,loot,join,swap,shop,story,last})[screen]()}
 }
 return out
}
return {draw,size};
})(typeof Ink!=='undefined'?Ink:require('./ink'),typeof Rail!=='undefined'?Rail:require('./engine'),typeof World!=='undefined'?World:require('./world'));
if(typeof module!=='undefined'&&module.exports) module.exports=View;
