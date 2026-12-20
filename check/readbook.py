from pathlib import Path
import json,fitz,sys,os,re
from fontTools import subset
from fontTools.ttLib import TTFont
ROOT=Path(__file__).resolve().parent.parent
T=ROOT/'check';U=T/'proof';U.mkdir(exist_ok=True)
O=ROOT/'out'
v=json.loads((T/'content.json').read_text())
res=json.loads((T/'results.json').read_text())
stack=[]
def page(tag,heading,deck=''):
 global b
 b=[];stack.append((tag,heading,deck,b))
def h(t):b.append(('h',t))
def para(t):b.append(('p',t))
def aside(t):b.append(('note',t))
def name(n,t):b.append(('say',n,t))
def visual(n,w,y):b.append(('image',n,w,y))
def decorate(kind,i,head,line,rows,sw=72):
 b.append(('bio',kind,i,head,line,rows,sw))
def table(cols,rows):
 b.append(('table',cols,rows))
def event(e):
 ev=v['events'][e];h(ev[0]+'   /   '+v['crew'][ev[1]][0])
 para(ev[2])
 for n,j in enumerate([3,7]):
  name('甲乙'[n],ev[j]+'　·　'+ev[j+1])
  name('回声',ev[j+3])
def rx(n,j):
 f=v['radio'][n][j];h(f'{n+1}.{j+1}　'+f[0]);aside(f[1])
 for who,say in f[2:]:name(who,say)
page('发车指南','拨一格，看看这一手值不值','你是七路的车长小江。车开过城市上空，每一场战斗都靠你亲手把一盘打散的车票接起来。')
visual('preview',395,209)
h('第一手，试试勇者乔夏')
para('首次发车选乔夏，点第二排左箭头，再点任一连起来的红票。六张红票各打 4 点，六连再补 6 点，共 30 点。鸽子还有 8 点力气，会回敬你 3 点。')
para('点一次预览，再点选中区域或“打出”确认。可以换选其他票，也可换一个方向重排。箭头只试移一排一格，不会累加。每场有一次九斤提示，用了仍能改主意。')
h('故事怎么读')
para('三条线路各有五段车载广播。前五战结束时点“广播”，或到菜单和随车日记中回看已解锁的段落。广播是文字剧情。耳朵里听到的铃声和战斗音可以单独关闭。')
aside('第 3 页是行车流程。第 4–12 页含三线全部剧情和结局。第 13–18 页收录乘客与支线。第 19–22 页可查规则、平衡测试和试卖办法。')
page('导演手册','一趟夜车怎么开','动身时挑一位搭档。战斗中你做两种决定，眼前要打哪一组票，下一站愿意为哪一件零件冒险。')
table([73,177,210],[['阶段','玩家决定','当段结果'],['第 1 战','选乔夏、乌墨或阿弧。','快递鸽送来失物单。招第二位搭档。'],['第 2 战','常规路或险路。','随机遇见一件小事，再进车场。'],['第 3 战','选要追的敌人和可拆零件。','从三人中请最后一位乘客上车。'],['第 4 战','决定是否冒险。','触发线路专属事件，最后一次进车场。'],['第 5 战','在两件高级零件之间选。','完成最后一次替换或维修。'],['第 6 战','处理鲸、鹿或星幕鳐的危机。','通关后二选一，留下一张结局小票。']])
h('每次获胜都要做的选择')
para('前五战都先结算战利金。之后可以装上敌方零件、熔成 6 金，或修复最多 12 点。车上起初有两格，满载后需要换下旧件。用金币扩建一次加一格，最多四格。')
h('开第二趟的理由')
para('开新一趟会更换牌面、沿途对手、乘客候选和小事件。原班次重跑沿用旧种子和首发，可以复盘那一次失利。首线通关后开放另两条线路和暴雨难度。')
para('车况、装备、金币与搭档随本趟结束。手账会留下招过的人、装过的零件、结局、到站次数和最高分。存档在当前浏览器本机，清理数据或更换设备可能丢失。')
aside('横屏与竖屏共用一套进度。结算前可中途退出并续玩。新开一趟会替换当前行程，结局收藏保留。')
for n,g in enumerate(v['lines']):
 tag=f'线路 0{n+1}    /    '+g['name']
 page(tag,g['tag'],g['start'])
 rx(n,0);name('站台',g['clues'][0]);rx(n,1);rx(n,2);name('站台',g['clues'][1])
 page(tag,'第四站的选择',g['rule'])
 rx(n,3);event(n+6);rx(n,4)
 page(tag,'终点   /   '+g['target'],g['reveal'])
 f=v['foes'][g['boss']]
 decorate('enemy',g['boss'],f[0],g['order'],[('收音机',f[6])],94)
 h('战斗时要留心')
 para(['第一回合锚链绷紧，挡住 7 点直接伤害。第二回合落锚，在普通难度下基础撞击为 26。打红票抢攻前，先看看下一回合还有没有一片蓝票能接住这一下。','新芽会回复 10 点。结冰时会挡住 5 点直接伤害。看见恰好四张的票，先想想要不要保留这次开花，把 4 点修复用在受伤之后。','透光无视护盾，下回合又会挡住 9 点直接伤害。试着把最后一种颜色留到暗幕时打出。三色连映的 18 点追加伤害能够越过挡板。'][n])
 h('玩家决定　'+g['ask'])
 for j,story in enumerate(g['ends']):
  name('甲乙'[j],story[0]+'　/　'+story[1])
  para(story[2]);name('尾声',story[3])
 aside('本线两个尾声都由到站后的选择决定。第四站的决定会改变后续战斗，并在随车日记中追加一段对应的回忆。')
for n in range(3):
 page('乘客图鉴    /    '+str(n+1)+' 组',['三位首发','夜里的常客','生意与手艺'][n],['乔夏、乌墨和阿弧都能带队。没选中的人，还有机会在站台上遇见。','每次招募三选一。有人能与现有队员配合时，卡片会亮金边。','阿绯想保住车里的钱，金姨擅长打小组合，铜豆更喜欢把一车电用在同一拳。'][n])
 for i in range(n*3,n*3+3):
  c=v['crew'][i]
  decorate('crew',i,c[0]+'   /   '+c[1],c[2],[('上车',c[3]),('到站',c[4])],85)
page('车厢对白','两个人坐到了一起','两人同队，能力立刻生效。可以同时激活多组搭档。点战斗里的乘客头像，就能看见他们之间发生的事。')
for a,j,label,wh,t in v['bonds']:
 name(label,v['crew'][a][0]+' × '+v['crew'][j][0]+'　·　'+wh)
 aside(t)
for k in range(2):
 page('沿途事件    /    0'+str(k+1),['路边的小买卖','桥头，炉边，雨里'][k],'第二战后随机遇到六件事中的一件。每个决定都有即时效果，之后会在随车日记里留下一句话。')
 for n in range(3):event(k*3+n)
page('对手与零件','拆掉它的绝活','岔道上能看见两个敌人的战利品。若需要某个零件，先想清楚赢了愿不愿意腾一格给它。')
table([93,103,264],[['对手','可拆零件','安装结果']]+[[f[0],f[2],f[3]] for f in v['foes'][:9]])
h('三种尝试')
name('反击','乌墨、白夜和蟹钳护板。先积盾，预判重击时出蓝，护板和魔王可以同时反击。')
name('放电','阿弧、铜豆和引雷尾。一组八张黄票能凑 10 能，放电两次，单算放电就有 66 点，还会因并联锅炉获得 10 盾。')
name('小连击','乔夏、金姨和二重唱。连用红票时，把一大块拆成三张、四张来打有机会触发更多加成。但对手也多了一次出手机会。')
aside('前五战按顺序给 3、3、4、4、5 金。第 2–5 战走险路，敌方强度乘 1.16 后取整，基础攻击加 2，额外给 5 金。尾站解决危机，不再拆零件。')
page('战斗手册','每一步怎么结算','初始耐久 52，钱包 3 金。棋盘 5 列 4 行，只计算上下左右。选一张也可以打。打完余票下落，新票从顶端补入。')
table([91,125,244],[['车票','单张基础效果','额外规则'],['剑 · 红','打 3 点','勇者在队，每张加 1。'],['盾 · 蓝','打 1 点，加 2 盾','先结算新盾。余盾可留到本战下一拍。'],['电 · 黄','打 1 点，充 1 能','满 7 能放电打 24。阿弧在场只需 5 能。']])
h('伤害顺序')
para('一次打 6 张及以上，追加 6 点直接伤害和 1 金。先积盾、修车、蓄能，再扣敌方挡板。放电、灼伤和线路追加伤害能越过挡板。余电可带到下一战。')
para('敌方被击破时不会反击。否则先扣车盾，再扣耐久，穿透直接伤车。吞金鲤实际打伤才偷钱。反击在承伤后触发，同时归零按翻车处理。第八回合起，敌人有攻击的回合逐渐加重。')
h('进站补给')
table([112,92,256],[['车场项目','价格','效果']]+[[row[0],'9 或 12 金' if i==1 else str(row[1])+' 金',row[2]] for i,row in enumerate(v['goods'])])
aside('普通线敌方强度依次为 38、60、85、111、146、222。暴雨模式强度乘 1.25，基础攻击再加 3。每个车场项目每站可购一次，扩建第三格收 9 金，第四格收 12 金。')
page('规则验证','怎样才值得换轨','相同的一百个班次，三条线路、三种首发、三组策略与难度，共 2,700 局。下表只用于找数值问题，没有真人参与。')
rows=[['线路','打法与难度','乔夏','乌墨','阿弧']]
for q in res:
 rows.append([v['lines'][q['line']]['name'],('暴雨 · 试移' if q['hard'] else '普通 · 最大块' if q['policy']=='big' else '普通 · 试移')]+list(map(str,q['wins'])))
table([104,146,70,70,70],rows)
aside('表格数字是每 100 局中的通关次数。模拟跳过固定的首局教学棋盘。每条线路共享 100 个班次种子。')
h('两种打法差在哪里')
para('最大块策略不换轨，每回合只出数量最多的同色票。试移策略枚举不动与八种左右移法，给伤害、受伤、盾和能量打分，选当前一步得分最高的动作。两者用同样的补给和招募规则。')
para('差距包含换轨和攻防判断两部分。普通模式熟练后可能偏容易。暴雨模式下，三色连映的收益高，阿弧强于乔夏。先观察真人会不会发现这些搭配，再决定是否削弱。')
aside('另用打包脚本模拟输入，验证六个尾声、重跑、横竖排版切换和存档恢复。已检查矢量界面渲染，尚未在真实浏览器与手机上验收触控和性能。')
page('试卖计划','第一趟结束后，他会再开一趟吗','先把当前三条线交给没有看过剧本的人。第一轮只看他怎么选择，先别解释组合，也别提醒他点“再开一趟”。')
h('找 20 位陌生试玩者')
para('一半平时不常玩 RPG。每人第一次独立体验一次，记录是否能自己完成第一击、到没到第二站、停在哪一战、第一趟结束后是否自愿再开。没有完成首趟的人也计入 20 人。')
table([194,266],[['小样本观察','下一次修改'],['不到 14 人独立打完第一战','观察是否困在左右箭头、连票定义或二次确认。改动后换一批人再测。'],['20 人里不到 6 人主动再开','问他们觉得第几战开始重复，先改敌人和能改变玩法的零件。'],['至少 6 人再开，并有人主动问价格','展示一段新线路样片，单独验证购买意向。暂时不扩充全套内容。']])
h('把试价放在体验之后')
para('车库的“夜班手账”里有反馈页。只在本机显示累计出发、通关、翻车和直接再开次数。测试者自愿截图即可。多次操作是人次，不能拿总次数代替人数。')
para('当前三条线都能免费玩。手账询问的是将来另做三条新线和三位搭档，合计卖 6 元。没有付款入口。例算新增成本 4,000 元，扣费后每份余 4 元，需卖 1,000 份。若再花 2 元获客，需要 2,000 份。')
aside('人数、价格和成本是试验假设。发售前仍需核对素材许可、完成平台适配与实际付费测试。一次问卷无法证明能回本。')
assert len(stack)==21,len(stack)
def markdown():
 a=['# 七路夜行','> 把终点站开回来　 /　原创轻策略 RPG　 /　全路线游戏剧本 2.0','**小满**　站牌还在。我就抱着它。','**小江**　你能看见附近有什么？','**小满**　嗯……一架飞机。往下看才能看见。']
 for i,(tag,title,deck,blocks) in enumerate(stack,2):
  a+=['---','## '+tag+'　/　'+title,'> '+deck]
  for row in blocks:
   k=row[0]
   if k=='p':a.append(row[1])
   if k=='note':a.append('> '+row[1])
   if k=='h':a.append('### '+row[1])
   if k=='say':a.append('**'+row[1]+'**　'+row[2])
   if k=='bio':
    a+=['### '+row[3],row[4]]+['**'+i+'**　'+j for i,j in row[5]]
   if k=='table':
    rows=row[2];a+=['\n'.join(['| '+' | '.join(rows[0])+' |','|'+'---|'*len(rows[0])]+['| '+' | '.join(r)+' |' for r in rows[1:]])]
 a+=['---','文字版与原型脚本共用数据。概念插画采用生成式美术。游戏音效由程序合成。']
 (O/'七路夜行-全路线剧本.md').write_text('\n\n'.join(a)+'\n')
markdown()
if '--md' in sys.argv:sys.exit()
def faceset():
 chars=(O/'七路夜行-全路线剧本.md').read_text()+Path(__file__).read_text()+''.join(chr(n) for n in range(32,127))+'展览每次路线细节江灯电车局叙事档案文字回放硬币亮灯出发收工可玩版剧情开发笔记作品全线路试作第页轻策略剧情角色扮演游戏七路夜行把终点站开回来·重构版试读交互剧本电台广播原创随车夜班插图概念全部分支档期'
 def run(job):
  sym,fam=job
  path=U/(sym+'.otf')
  if not path.is_file() or '--renew' in sys.argv:
   face=TTFont('/usr/share/fonts/opentype/noto/'+fam+'.ttc',fontNumber=2)
   opts=subset.Options();opts.retain_gids=True;opts.layout_features=[];ss=subset.Subsetter(options=opts);ss.populate(text=chars);ss.subset(face);fontpath=path.with_suffix('.tmp');face.save(fontpath);fontpath.replace(path)
  return str(path),fitz.Font(fontfile=str(path))
 return {sym:run((sym,face)) for sym,face in [('r','NotoSerifCJK-Bold'),('b','NotoSansCJK-Bold'),('s','NotoSansCJK-Regular')]}
F=faceset()
if '--font' in sys.argv:sys.exit()
import functools
def rgb(c):return tuple(int(c[i:i+2],16)/255 for i in (0,2,4))
navy=rgb('0a2338');dark=rgb('081c2f');fg=rgb('142e41');body=rgb('1d3441');blue=rgb('105b62');muted=rgb('456370');amber=rgb('fab849');orange=rgb('a34c18');pale=rgb('fff2d7');rule=rgb('c6d5d2');sky=rgb('eaf3f1');white=rgb('fffdf6');jade=rgb('6cead2')
W,H=532,774;X=36;R=W-X;A=460
D=fitz.open();toc=[]
pictures={}
for name,file in [('crew',ROOT/'art/crew.png'),('enemy',ROOT/'art/foes.png'),('cover',ROOT/'art/cover.png'),('preview',T/'frames/preview.png')]:
 f=fitz.open(file);pictures[name]=fitz.open('pdf',f.convert_to_pdf())
def image(n,x,y,width,height,k=None):
 art=pictures[n];r=art[0].rect
 if k is not None:
  cnt=3 if n=='crew' else 4
  ww=r.width/cnt;hh=r.height/3
  p0=k%cnt*ww;p1=k//cnt*hh
  r=fitz.Rect(p0+ww*.02,p1+hh*.02,p0+ww*.98,p1+hh*.98)
 pageobj.show_pdf_page(fitz.Rect(x,y,x+width,y+height),art,0,clip=r)
def box(x,y,w,h,c):pageobj.draw_rect(fitz.Rect(x,y,x+w,y+h),fill=c,color=None)
def ln(x,y,x2,y2,c=rule,sw=.6):pageobj.draw_line((x,y),(x2,y2),color=c,width=sw)
@functools.lru_cache(maxsize=65000)
def wid(t,s,f='s'):return F[f][1].text_length(t,fontsize=s)
missing=set()
def txt(x,y,t,s=12,c=fg,f='s',align='l'):
 if not t:return
 for ch in t:
  if not ch.isspace() and not F[f][1].has_glyph(ord(ch)):missing.add(ch)
 size=wid(t,s,f)
 if align=='r':x-=size
 if align=='c':x-=size/2
 if x<0 or x+size>W+.2:raise ValueError((x,t,size))
 pageobj.insert_text((x,y),t,fontsize=s,fontname='CJK'+f,fontfile=F[f][0],color=c)
@functools.lru_cache(maxsize=10000)
def wrap(t,width,s,f='s'):
 out=[]
 for para in t.split('\n'):
  a=''
  for ch in para:
   if a and wid(a+ch,s,f)>width:
    if ch in '。，！？、…）〉」”’：·％）,.!?%』' or a[-1] in '「“『《（':out.append(a[:-1]);a=a[-1]
    else:out.append(a);a=''
   a+=ch
  if a:out.append(a)
 return out
def start(title):
 global pageobj
 pageobj=D.new_page(width=W,height=H);toc.append([1,title,len(D)]);box(0,0,W,H,white)
def drawcover():
 start('七路夜行');box(0,0,W,H,dark)
 txt(X,41,'江 灯 电 车 局',12,amber,'b');txt(R,41,'07    /    全路线剧本    2.0',11,white,'b','r')
 image('cover',0,66,W,300);box(0,366,W,2,amber)
 txt(X,418,'轻策略     /     剧情     /     RPG',12,jade,'b')
 txt(X-2,507,'七路夜行',68,white,'r')
 txt(X,554,'把终点站开回来',24,amber,'r')
 ln(X,589,R,589,muted,.65)
 for i,(a,t) in enumerate(v['radio'][0][0][-3:]):
  y=623+i*29;txt(X,y,a,11,jade if i==1 else amber,'b');txt(X+54,y,t,15,white,'s')
 ln(X,716,R,716,muted,.65)
 txt(X,744,'3 条线路　    9 位乘客　    15 段广播　    6 个结局',10,white,'s')
 txt(R,744,'2.0     /     22',10,jade,'b','r')
def bookpage(n,article):
 tag,title,deck,blocks=article
 start(tag+'   ·   '+title)
 box(X,24,41,22,blue);txt(X+20.5,39.6,f'{n:02}',11,white,'b','c')
 txt(X+53,40,'七路夜行',11,navy,'b');txt(R,40,tag,10.5,muted,'b','r')
 ln(X,57,R,57)
 txt(X,96,title,min(24.8,24.8*A/max(wid(title,24.8,'r'),A)),navy,'r')
 ln(X,732,R,732);txt(X,751,'江灯电车局   /   07    ·    全路线剧本   2.0',9,muted)
 txt(R,751,f'{n:02}   /   22',9.4,blue,'b','r')
 def lay(fs,sp,d):
  y=113
  def out(t,x,width,size,c,f='s',gap=1.43,margin=6):
   nonlocal y
   for s in wrap(t,width,size,f):
    if d:txt(x,y+size,s,size,c,f)
    y+=gap*size*sp
   y+=margin*sp
  for row in [('deck',deck)]+blocks:
   kind=row[0]
   if kind=='deck':
    v0=y;out(row[1],X+12,A-14,fs*1.075,navy,'r',1.43,11)
    if d:ln(X+1,v0+1,X+1,y-14*sp,amber,2.6)
   if kind=='image':
    _,pic,w,h=row
    if d:image(pic,(W-w)/2,y,w,h)
    y+=h+8*sp
   if kind=='h':
    y+=4*sp;out(row[1],X,A,fs*1.17,blue,'b',1.38,4.6)
   if kind=='p':out(row[1],X,A-1,fs,body,'s',1.49,7)
   if kind=='note':
    y0=y
    out(row[1],X+10,A-14,fs*.92,muted,'s',1.4,6.5)
    if d:ln(X+1,y0+1,X+1,y-8*sp,rule,1.9)
   if kind=='say':
    who,t=row[1:];nx=max(53,12+wid(who,fs*.92,'b'))
    if who in ['甲','乙']:nx=37
    if d:txt(X,y+fs,who,fs*.92,orange if who not in ['站台','回声','尾声','小江'] else blue,'b')
    out(t,X+nx,A-nx-1,fs,fg,'s',1.38,3.9)
   if kind=='table':
    cols,rows=row[1:];sz=fs*.912
    assert sum(cols)==A
    for j,row1 in enumerate(rows):
     f='s' if j else 'b';ls=[wrap(tt,ww-14,sz,f) for tt,ww in zip(row1,cols)]
     height=(max(map(len,ls))*1.38+.8)*sz*sp
     if d:
      box(X,y,A,height,navy if j==0 else (sky if j%2==1 else white))
      xx=X
      for cell,ww in zip(ls,cols):
       for i,tt in enumerate(cell):txt(xx+7,y+sz*sp*(1.4+i*1.38),tt,sz,white if j==0 else body,f)
       xx+=ww
     y+=height
    if d:ln(X,y,R,y)
    y+=9*sp
   if kind=='bio':
    _,pic,idx,label,ability,voices,side=row;yy=y
    if d:
     image(pic,X,yy,side,side,idx)
     txt(X+side+16,y+fs*1.33,label,fs*1.24,blue,'b')
    y+=fs*2.1*sp;out(ability,X+side+16,A-side-19,fs,navy,'b',1.44,4)
    for u,rr in voices:
     if d:txt(X+side+16,y+fs*.934,u,fs*.91,orange,'b')
     out(rr,X+side+58,A-side-61,fs*.934,body,'s',1.4,4)
    y=max(yy+side+9,y+5*sp)
    if d:ln(X,y,R,y)
    y+=14*sp
  return y
 fs=13.55 if n not in [16,17,18] else 12.7
 while lay(fs,1,False)>714:fs=round(fs-.1,2)
 assert fs>9.1,fs
 lo=1.0;hi=1.32
 for _ in range(12):
  mid=(lo+hi)/2
  if lay(fs,mid,False)>714:hi=mid
  else:lo=mid
 bottom=lay(fs,lo,True)
 print(n,fs,round(lo,2),round(bottom),flush=True)
drawcover()
for n,article in enumerate(stack,2):bookpage(n,article)
print('Missing glyphs',missing)
D.set_toc(toc);D.set_metadata({'title':'七路夜行 · 全路线剧本','subject':'把终点站开回来  /  游戏剧本、机制与试玩验证 2.0'})
dest=O/'七路夜行-全路线剧本.pdf';D.save(dest,garbage=4,deflate=True,clean=True)
pdf=fitz.open(dest)
for i,p in enumerate(pdf):p.get_pixmap(matrix=fitz.Matrix(.63,.63)).save(U/('p%02d.png'%(i+1)))
norm=lambda x:re.sub(r'\s','',x)
full=norm(''.join(p.get_text() for p in pdf))
md=norm((O/'七路夜行-全路线剧本.md').read_text());verify=[]
for _tag,_title,_deck,blocks in stack:
 verify+=[_title,_deck]
 for line1 in blocks:
  if line1[0]=='table':verify+=sum(line1[2],[])
  elif line1[0]=='bio':verify+=[line1[3],line1[4]]+[tt for who,tt in line1[5]]
  elif line1[0]!='image':verify.append(line1[-1])
unseen=[p for p in verify if norm(p) not in full or norm(p) not in md]
print('Content checks',len(verify),'missing',len(unseen),unseen[:2]);assert not missing and not unseen
