/* 海报、立绘与战斗按钮的矢量排版。用纯函数输出，便于快速检查每一屏。 */
const Ink=(()=>{
'use strict';
const ink='#102036',paper='#fff6de',gold='#ffc55e',mint='#64e7cd',coral='#ff8c76',pale='#bdd0df',water='#142d45',line='#35516a',lav='#cfbfff';
const textfont='Noto Sans CJK SC, PingFang SC, Microsoft Yahei, system-ui, sans-serif';
function defs(art){
 const gr=(id,p,vert=false)=>'<linearGradient id="'+id+'" x1="0%" y1="0%" x2="'+(vert?'0%':'100%')+'" y2="'+(vert?'100%':'0%')+'">'+p.map(([n,c,x])=>'<stop offset="'+n+'%" stop-color="'+c+'" stop-opacity="'+x+'"/>').join('')+'</linearGradient>';
 let f=gr('haze',[[0,'#04182d',.97],[28,'#051b32',.8],[64,'#0e2436',.04],[100,'#091c35',0]])+gr('dawn',[[0,'#001526',.09],[20,'#061d37',0],[48,'#061c36',.54],[67,'#05192b',1],[100,'#091f31',1]],true)+gr('card',[[0,'#1c3b55',1],[100,'#10273e',1]],true)+gr('tap',[[0,'#ffd47d',1],[100,'#ffab44',1]],true)+gr('shade',[[0,'#091b32',0],[100,'#061524',.91]],true);
 for(let [i,key,x,y] of [[0,'bg',1600,900],[1,'heroes',300,300],[2,'enemy',400,300]]){
 f+='<image id="'+key+'" width="'+x+'" height="'+y+'" preserveAspectRatio="none" xlink:href="'+art[i]+'"/>'}
 return '<defs>'+f+'</defs>'
}
function esc(a){return String(a).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function rect(x,y,w,h,r=0,c=water,b='none',stroke=1,opacity=1){return '<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+stroke+'" opacity="'+opacity+'"/>'}
function dot(x,y,r,c,b='none',sw=1){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'"/>'}
function path(d,c='none',b='none',sw=1){return '<path d="'+d+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function weight(s){let l=0;for(let c of String(s))l+=(/[ -~]/.test(c)?' .,il·'.includes(c)?.34:'MW'.includes(c)?.95:.632:1.01);return l}
function fit(a,z,w){return w?Math.min(z,w/Math.max(1,weight(a))):z}
function tx(x,y,a,z=20,c=paper,b=600,an='start',width=0,attrs=''){
 let sz=fit(a,z,width);return '<text x="'+x+'" y="'+(y+sz*.35)+'" fill="'+c+'" font-size="'+sz+'" font-weight="'+b+'" text-anchor="'+an+'" '+attrs+'>'+esc(a)+'</text>'}
const ct=(x,y,a,z=20,c=paper,b=700,width=0)=>tx(x,y,a,z,c,b,'middle',width);
const rt=(x,y,a,z=20,c=paper,b=600,width=0)=>tx(x,y,a,z,c,b,'end',width);
function wrap(a,n){
 let out=[];for(let p of String(a).split('\n')){
 let t='';for(let ch of p){
 if(t&&weight(t+ch)>n){
 if('，。、《》！？……、”」）'.includes(ch)||'（“「'.includes(t.at(-1))){out.push(t.slice(0,-1));t=t.slice(-1)}else{out.push(t);t=''}}
 t+=ch}
 if(t)out.push(t)
 }return out
}
function words(x,y,w,h,str,z=20,c=pale,b=500,an='start',spacing=1.38){
 let a=wrap(str,w/z);while(z>10&&((a.length-1)*spacing+1)*z>h){z-=.5;a=wrap(str,w/z)}
 return a.map((t,i)=>tx(x,y+(i-(a.length-1)/2)*z*spacing,t,z,c,b,an,w)).join('')
}
let seq=0;function reset(){seq=0}
function crop(name,x,y,w,h,scale,dx,dy,r=0){
 let id='pic'+(seq++);
 return '<clipPath id="'+id+'" clipPathUnits="userSpaceOnUse">'+rect(x,y,w,h,r)+'</clipPath><g clip-path="url(#'+id+')"><use xlink:href="#'+name+'" transform="translate('+dx+' '+dy+') scale('+scale+')"/></g>'
}
function pic(foe,i,x,y,size,r=14){
 let n=foe?4:3,u=size/96,v=100*u;return crop(foe?'enemy':'heroes',x,y,size,size,u,x-(i%n)*v-2*u,y-Math.floor(i/n)*v-2*u,r)+rect(x,y,size,size,r,'none','#fff3cd',1.25,.36)}
function sky(w,h,focus=.62){
 let scale=Math.max(w/1600,h/900);
 return crop('bg',0,0,w,h,scale,(w-1600*scale)*focus,(h-900*scale)*.5)}
function tap(code,x,y,w,h,inside,title){
 if(!code)return '<g opacity=".52">'+inside+'</g>';
 return '<g role="button" aria-label="'+esc(title||code)+'" tabindex="0" data-k="'+code+'">'+inside+rect(x,y,w,h,10,'transparent').replace('<rect ','<rect class="hot" ')+'</g>'
}
function button(x,y,w,h,label,code,kind=0,z=22){
 let [c,t,b]=[['url(#tap)',ink,'#ffe5a0'],['#173654',paper,'#55718a'],['#63e3c1',ink,'#abffe9'],['#572c38','#ffddd6','#ba6c6d'],['#103243',mint,'#33776e']][kind];
 return tap(code,x,y,w,h,rect(x,y+3,w,h,Math.min(13,h/4),'#041422')+rect(x,y,w,h,Math.min(13,h/4),c,b,1.3)+ct(x+w/2,y+h/2,label,z,t,800,w-20),label)}
function wrapG(x,y,body,scale=1,cls=''){return '<g transform="translate('+x+' '+y+') scale('+scale+')" class="'+cls+'">'+body+'</g>'}
function icon(kind,x,y,z,c=paper){
 let a='';
 if(kind===0)a=path('M5 35L17 23L24 30L12 42L7 43Z',c)+path('M12 20L27 35M10 31L15 36','none',c,4)+path('M16 18L35 2L46 2L43 13L26 28Z',c)+path('M23 21L39 6','none','#fff7de',2.2);
 if(kind===1)a=path('M24 2L43 9L41 25Q38 37 24 46Q8 37 7 25L5 9Z',c)+path('M24 8L36 13L35 24Q33 31 24 38Z','#d4fffc');
 if(kind===2)a=path('M26 2L43 2L28 19L42 19L12 47L20 27L6 27Z',c);
 if(kind===3)a=path('M23 43L5 25Q-3 10 11 6Q18 3 24 12Q30 3 39 7Q52 14 42 26Z',c);
 if(kind===4)a=dot(24,24,19,c)+dot(24,24,13,'none','#b67832',2)+rect(19,19,10,10,1,'#80531f');
 if(kind===5)a=path('M5 18H12L23 9V39L12 30H5Z',c)+path('M30 17Q38 24 30 31M36 10Q51 24 36 38','none',c,3);
 if(kind===6)a=path('M5 18H12L23 9V39L12 30H5Z',c)+path('M30 18L42 30M42 18L30 30','none',c,3.5);
 if(kind===7)a=rect(8,4,32,40,8,'none',c,4)+rect(14,10,20,15,3,c)+path('M10 45L4 48M37 45L43 48','none',c,4)+dot(16,34,3,c)+dot(32,34,3,c);
 return wrapG(x-z/2,y-z/2,a,z/48)}
const inkData={ink,paper,gold,mint,coral,pale,water,line,lav,textfont,defs,esc,rect,dot,path,weight,fit,tx,ct,rt,wrap,words,reset,crop,pic,sky,tap,button,wrapG,icon};
return inkData;
})();
if(typeof module!=='undefined'&&module.exports) module.exports=Ink;
