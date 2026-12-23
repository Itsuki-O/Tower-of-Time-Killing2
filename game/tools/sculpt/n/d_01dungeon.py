from lib import *
# 朽ちた地下牢 45体
@d('dungeon_00','鍵しっぽ','しっぽの先が牢の鍵になったヤモリ。看守の腰から抜け落ちた鍵に化けていた。',46,0xffd070,'melee','しっぽ鍵突き:r3;ひっかけ回し:c2.2,2.6')
def _(s,P):
  m=s.mat(0x8a9a5a,pat=SPOTS,pf=.3,pa=.6,pc=0x4a5a2a);b=s.mat(0xd8d0a0);q=quad(s,P,L=15,H=7,ch=4.2,hp=3.8,w=4,lt=1.6,neck=(2.5,7));qbody(q,'long',m);qlegs(q,'splay',m,b)
  with q.head(1.):H(s,P,'tort',m,b,0xffc030,D=NO)
  t=q.B+A(0,2,-4);u=t+A(4,14+sin(ph(P))*2+6*P.w,-6+16*P.a);s.g('ta');s.bez(t,t+A(0,2,-14),u,2.2,1.,m,k=1);tool(s,'key',u,(0,1,.3+P.a),s.metal(GOLD),k=.62,L_=11)
@d('dungeon_01','居残り大鍋','食堂に置き去りにされた鍋。底に残った汁をまだ煮ている。',52,0xffa050,'melee','煮汁はね:t1.4,2!burn;かぶせ込み:d4,1.8')
def _(s,P):
  i=s.metal(0x4a4e5c);r=s.metal(0x7a5a4a)
  with walk(s,P,3,8,10,i,r,1.4,'claw',up=.35):
    s.g('p');s.el((0,7,0),(10,8.4,10),i,k=1,**NO);s.el((0,14,0),(8.4,5,8.4),i,op=1);s.tor((0,12.6,0),8.6,1,r);s.g('so');s.el((0,11.6,0),(8,1.4,8),s.mat(0xc86a30,emi=.35,spec=1));[s.el((sin(P.t+k*2)*5,13+k%2,cos(k*2)*4),1.3+k*.2,s.mat(0xe89040,emi=.3,spec=1)) for k in range(4)];[s.tor((x*10.4,10,0),2,.6,r,R=ry(pi/2)) for x in(-1,1)]
    s.push((0,0,0),ry(.45));eyes(s,3.4,7.6,9,1.5,0xffb040,'mad');mouth(s,3.6,8.6,3.4,P,5);s.pop();tool(s,'ladle',(6,14,-2),(.4+.8*P.a,1,-.3-.5*P.w+1.2*P.a),s.metal(0xb8a890),k=.8,L_=12)
@d('dungeon_02','ふとっちょ牢番','鍵束と帽子だけは手放さない、かえる顔の牢番。',60,0xc8d060,'melee','舌なめずり:r4.2!slow;鍵束ふり:c2.4,2.8;腹ばいとび:j1.8')
def _(s,P):
  m=s.mat(0x7a8a3e);b_=s.mat(0xe0d49a);c=s.mat(0x3a4468);b=bip(s,P,leg=9,tor=15,sw=8,hip=4.6,lt=2.4,style='slash',al=15,hunch=.12);legs(b,'web',m,b_);tors(b,'belly',c,b_,CL);arms(b,'tube',m,hand=m)
  with b.torso():s.g('bl');s.tor((0,3,0),9,1,s.mat(0x4a2c20));[(s.tor((5+k*1.2,0,6.6-k),1.2,.35,s.metal(GOLD)),) for k in range(3)]
  with b.head(1.05,-1):H(s,P,'toad',m,b_,0xffd040);cap_(s,'top',c,s.metal(GOLD),8.4)
  tool(s,'key',b.hR,b.dR,s.metal(0xa8a090),k=.9)
@d('dungeon_03','燭蛾','ろうそくの火に恋をして、ろうそくになった蛾。',44,0xffb050,'flyer','火の粉はらい:s3,.4!burn;ろう垂らし:p1,slow',fly=1)
def _(s,P):
  w=s.mat(0xe8dcc0,sss=.3)
  with flo(s,P,13):
    s.g('b');s.cone((0,-6,0),(0,3,0),2.6,3.2,w,o=.8,**NO);[s.bez((sin(a)*2.8,2,cos(a)*2.8),(sin(a)*3.4,-3,cos(a)*3.4),(sin(a)*2.4,-9-k%2*2,cos(a)*2.4),.9,.3,w,k=.5) for k,(a,_,_) in enumerate(ring(6))]
    for x in(-1,1):wing(s,x,(x*2,1,-1),'moth',s.mat(0xb88a5a,pat=STRIPE,pf=.3,pa=.5,pc=0x6a4030),s.mat(0xf0c060),flap(P),17)
    with hd(s,(0,3,1),P,.9):H(s,P,'moth',s.mat(0xf0e4d0),w,0xffc040);fire(s,(0,8.4,-.4),1.8,P,h=2.8)
@d('dungeon_04','錠前虫','錠前に羽が生えた虫。かじりついた相手に鍵をかけてしまう。',46,0xd8c080,'flyer','施錠がじり:r2.6!slow;鎖むち:c2.8,1.8',fly=1)
def _(s,P):
  m=s.metal(0xa07a48);d2=s.metal(0x6a6e7c)
  with flo(s,P,13):
    s.g('b')
    with hd(s,(0,-3,0),P,1.05,.5):H(s,P,'lock',m,d2,0xff6040)
    for x in(-1,1):wing(s,x,(x*4,3,-2),'fly',s.mat(0xc8d8d0,spec=1.2,gloss=40,sss=.6),None,flap(P,.8),17)
    chain(s,A(0,-4,0),A(sin(P.t)*3,-14,-4+9*P.a),d2,6,0,1.)
@d('dungeon_05','首輪はげ鷹','牢の外で囚人を待つ、首輪のはまった鷹。',60,0xd0a0a0,'flyer','鎖引き:q6;くちばし落とし:d5,1.1;羽根まき:B8,1',fly=1)
def _(s,P):
  m=s.mat(0x4a4250);h=s.mat(0xd08a80);i=s.metal(IRON)
  with flo(s,P,20,1.8):
    s.g('b');s.el((0,0,0),(5,5.4,8),m,k=2,**FE);[s.bez((x*1.4,0,-6),(x*2,-1,-11),(x*3,-3,-16),1.8,.6,m,k=.5,bul=.4) for x in(-1.4,0,1.4)]
    for x in(-1,1):wing(s,x,(x*3.4,2.4,1),'feath',m,s.mat(0x6a5e70),flap(P),21,1-.3*P.a);s.g('t%d'%x);s.cap((x*2,-4,1),(x*2.4,-9,3),.8,.6,h);[s.cone((x*2.4,-9,3),(x*2.4+j,-11,5),.45,.06,s.mat(DARK)) for j in(-1,0,1)]
    s.g('nk');s.bez((0,3,6),(0,9,8),(0,8,12),2.2,1.7,h,k=1)
    with hd(s,(0,7,13),P,1.):H(s,P,'vult',h,s.mat(0xe0c070),0xffd040,ruff=s.mat(0xd8d0d0));s.tor((0,-.6,-.6),3,.8,i)
    chain(s,A(0,7,11),A(2,-6,12),i,6,-1,.9)
@d('dungeon_06','ずだ袋','中身をだれも確かめたことのない袋。縛り口から目がのぞく。',42,0xd8b888,'melee','のしかかり:d3.4,1.6;口しばり:p1,slow')
def _(s,P):
  m=s.mat(0xb09468,pat=LINES,pf=.5,pa=.35,pc=0x6a5434);r=s.mat(0x5a3c28);k=sq(P)
  with hop(s,P):
    s.g('b');s.el((0,8,0),(9.4/k**.5,8.6*k,8.8/k**.5),m,k=1.5,**CL);[s.el((x*7,2,2),(3,2.4,3.4),m,k=2,**CL) for x in(-1,1)];s.cone((0,16,0),(0,21,-1),2.4,5,m,k=1,**CL);s.tor((0,16.4,0),2.8,1,r);s.bez((2.4,16,1),(6,14,4),(5+sin(P.t),9,7),.7,.4,r)
    s.push((0,0,0),ry(.45));s.g('ho');s.el((0,9.4,8),(4.4,2.2,1.6),s.mat(0x1a1018));eyes(s,1.9,9.4,8.8,1.,0xffe060);[s.cap((u*3,3.6,8.2-abs(u)),(u*3+1.6,5.6,8.2-abs(u)),.3,.3,r) for u in(-1,0,1)];s.pop()
@d('dungeon_07','鉄球ひきずり','縞の囚人服のまま、鉄球を武器に変えた脱獄囚。',56,0xc8c8d8,'melee','鉄球なげ:l1;ひきずり回し:a2.4')
def _(s,P):
  f=s.mat(0x7a4a34);c=s.mat(0xe0dcd0,pat=LINES,pf=.16,pa=1,pc=0x2c3048);b=bip(s,P,leg=11,tor=13,sw=7.4,lt=2.4,style='smash',al=18,hunch=.35);legs(b,'fur',c,f);tors(b,'pear',c,None,CL);arms(b,'fur',f,s.mat(0xc89878))
  with b.head(1.05):H(s,P,'ape',f,s.mat(0xc89878),0xffe060);cap_(s,'pot',c,c,8.6)
  i=s.metal(0x4a4e5c);e=A(*b.hR)+A(2,4,-2)*(1-P.a)+A(0,-6,8)*P.a if P.w or P.a else A(11,4,-4);chain(s,b.hR,e,i,5,2);s.g('ba');s.el(e,4.6,i)
@d('dungeon_08','首かせ兄弟','ひとつの首かせに二つの頭。どちらが前か、いつももめている。',58,0xe0b070,'melee','ふたり頭突き:d5,1.6;板まわし:c2.8,3.6;いがみ合い:a2.2+c2,2')
def _(s,P):
  sk=s.mat(0xb8a080);c=s.mat(0x6a5a48);w=s.mat(WOOD,pat=LINES,pf=.25,pa=.5,pc=0x3e2814);b=bip(s,P,leg=13,tor=14,sw=9,lt=2.1,style='claw',al=9,hunch=.2);legs(b,'bell',c,sk);tors(b,'slab',c,None,CL)
  with b.torso():
    s.push((0,15,2),rx(.12));s.g('bd');s.box((0,0,0),(15,1.4,5.6),w,o=.4);[s.tor((x*13.6,0,0),1.6,.7,s.metal(IRON),R=rx(pi/2)) for x in(-1,1)];s.g('hh');[s.cap((x*13,0,3),(x*13,2,6),1.7,1.4,sk) for x in(-1,1)];s.pop()
  for x,e,kd in((5.6,0xffd040,'mad'),(-5.6,0x80d8ff,'sad')):
    with hd(s,b.T((x,16,2)),P,.92,.35+x*.03):s.g('q%d'%x);s.el((0,4.6,0),(4,4.8,4.2),sk,k=1);eyes(s,1.7,5.2,3.6,.9,e,kd);mouth(s,2,3.2,1.7,P,4);tuft(s,(0,8.6,0),(0,1,x*.05),5,1.2,s.mat(0x7a3a24 if x>0 else 0x3a3a4a),6,.8,'h%d'%x)
@d('dungeon_09','はきだめ箒','夜の廊下をひとりで掃く箒。ちりと一緒に人も掃き出す。',54,0xe0c070,'melee','ちり旋風:v3;掃き出し:w6')
def _(s,P):
  st=s.mat(0xd8b050,pat=VSTR,pf=.7,pa=.5,pc=0x8a6428);w=s.mat(WOOD);c=s.mat(0x5a6a8a);sw=sin(ph(P))*.2
  with hop(s,P,0,2.4):
    s.push((0,0,0),rz(sw)@rx(-.3*P.w+.5*P.a));s.g('br');s.cone((0,0,0),(0,13,0),8.4,3.4,st,o=1,disp=FUR,amp=1.4,f=.6);s.tor((0,12,0),3.6,.8,s.mat(0xb03a34));s.tor((0,9.6,0),4.6,.7,s.mat(0xb03a34));s.g('ha');s.cap((0,12,0),(0,34,0),1.2,1,w);s.cap((-11,22,0),(11,22+sw*8,2),.9,.8,w)
    for x in(-1,1):s.g('gl%d'%x);s.cone((x*6,22,1),(x*11,22,2),2.6,3.4,c,**CL);[s.cap((x*11,22,2),(x*14,20+j*1.6,3),.6,.4,st) for j in(-1,0,1)]
    with hd(s,(0,29,.6),P,.95):H(s,P,'jug',s.mat(0xc8a878),w,0xffe080,D=CL);cap_(s,'wide',c,w,9)
    s.pop()
@d('dungeon_10','頭巾の首切り役','名簿にない首まで落とす、せっかちな役人。',60,0xe06050,'melee','丸のこ切り:c2.6,2.2!bleed;のこ投げ:s1')
def _(s,P):
  c=s.mat(0x9a2c34);sk=s.mat(0xc89a7a);b=bip(s,P,leg=12,tor=15,sw=9.4,lt=2.6,style='slash',hunch=.16);legs(b,'boot',s.mat(0x4a3a3a),s.mat(0x3a2622));tors(b,'vee',sk);arms(b,'tube',sk,side=(1,-1));s.g('ap')
  strip(s,b.T((0,12,8)),P,20,5,s.mat(0x7a4a34),2)
  with b.head(1.):H(s,P,'hood',c,None,0xffffff,pk=3)
  tool(s,'saw',b.hR,b.dR,s.metal(0xb8bccc),k=1.)
@d('dungeon_11','車輪づとめ','刑場の車輪。まわるうちに顔ができた。',54,0xe0a860,'melee','轢きまわし:d7,1.4;火花すべり:d4,1.4+d4,1.4;輻なげ:s3,.3')
def _(s,P):
  w=s.mat(0x7a5434,pat=LINES,pf=.2,pa=.5,pc=0x3c2414);i=s.metal(IRON);t=(P.ph or 0)*1.+P.a*3-P.w*1.5
  s.push((0,14-P.d*9,P.a*9-P.w*4),ry(-.35)@rz(P.d*1.1+.05*sin(P.t)));s.push((0,0,0),rx(t));s.g('r');s.tor((0,0,0),12,2,w,R=rz(pi/2),fl=1.3);s.tor((0,0,0),13.4,.8,i,R=rz(pi/2));[s.cap((0,0,0),(0,y,z),1.1,.9,w) for a,y,z in ring(8,12)];[s.cone((0,y,z),(0,y*1.22,z*1.22),1,.1,i) for a,y,z in ring(8,13,.4)];s.pop()
  s.push((2.6,0,0),ry(pi/2-.1));s.g('f');s.el((0,0,0),(5.4,5.4,2.8),s.mat(0xb88a58));eyes(s,2,1.2,2.2,1.1,0xff7040,'mad');mouth(s,-1.8,2,2.6,P,5);s.pop();s.pop()
@d('dungeon_12','吹き矢のつぼ','つぼに住む小人。顔は見せず、筒だけを出す。',44,0x90d070,'ranged','しびれ吹き矢:s1!poison;つぼ転がり:d3,1.2')
def _(s,P):
  c=s.mat(0xb8603c,pat=STRIPE,pf=.18,pa=.7,pc=0xf0d8a8);g=s.mat(0x7a8a4a)
  with walk(s,P,2,3.4,4,g,g,1.5,'ball',o=pi/2):
    s.g('p');s.el((0,8,0),(8.4,8.4,8.2),c,k=1);s.cone((0,14,0),(0,18,0),4.4,6,c,k=1,o=.5);s.el((0,18.6,0),(4.8,1.6,4.8),s.mat(0x180e14),op=1);[s.bez((x*7,11,0),(x*12,12,0),(x*8.6,5,0),.9,.9,c) for x in(-1,1)]
    with hd(s,(0,15,0),P,.8):s.g('hh');s.el((0,3.4,0),(3.6,3.4,3.6),g);eyes(s,1.6,4.2,3,1.1,0xffe060,'big');leaf(s,(0,6,0),(3,10,-2),3,s.mat(0x4a8a3a));s.g('pi');s.cap((0,2,3),(0,2.4+2*P.w,15-3*P.a),1.,1.1,s.mat(0xc8b070));s.tor((0,2.4+2*P.w,14.6-3*P.a),1.1,.4,s.mat(0x8a5a30))
@d('dungeon_13','石かぞえ烏','囚人の日数を石で数えるカラス。数え終わると投げてくる。',56,0xb0b0c8,'ranged','日かぞえ石:l2;羽ばたき退き:w5')
def _(s,P):
  m=s.mat(0x34344e,spec=.4);b=bip(s,P,leg=12,tor=12,sw=5.6,lt=1.8,style='throw',al=15,hunch=.3);legs(b,'bird',m,s.mat(0xc88a40));tors(b,'egg',m,None,FE);arms(b,'wing',m,s.mat(0x4a4a70));b.cape(s.mat(0x6a5a78),17,.8)
  with b.head(1.1):H(s,P,'bird',m,s.mat(0x8a8a98),0xffe050,nc=3);s.tor((0,-.4,-.4),4,1.2,s.mat(0x8a3a3a),**CL)
  r=s.mat(0x9a949c);s.g('rk');s.el(b.hR+A(0,2,1),(2.8,2.3,2.6),r,**RK);[s.el(b.T((x,3-abs(x)*.3,6)),1.4,r,**RK) for x in(-2.4,0,2.4)]
@d('dungeon_14','石弓いす','座ると背もたれが弓を引く、だれも座らない椅子。',58,0xd0a070,'ranged','背もたれ射ち:s3,.12;脚ばらい:c2,3;連射すわり:s1+s1')
def _(s,P):
  w=s.mat(0x6a4030,pat=LINES,pf=.22,pa=.5,pc=0x341c14);i=s.metal(IRON);r=s.mat(0x9a2c3c)
  with walk(s,P,4,8.4,13,w,i,1.3,'peg',R0=8,o=pi/4,lean=.6):
    s.g('se');s.box((0,1,0),(8,1.4,8),w,o=.5);s.box((0,2.8,.4),(6.8,1,6.6),r,o=.8);[s.box((x*7,12,-7),(1.1,11,1.1),w,o=.3) for x in(-1,1)];s.box((0,17,-7),(7,4.4,.9),w,o=.6);[s.el((x*7,24,-7),1.7,i) for x in(-1,1)];eyes(s,2.6,18,-5.8,1.3,0xff8040,'mad');s.box((0,14.6,-5.8),(3,.6+P.j,.5),s.mat(0x180c10),o=.2)
    z=-4*P.w;s.g('bw');s.box((0,8,2),(1.2,1,9),w,o=.3);[s.bez((0,8,9),(x*7,8,9),(x*12,8,4-2*P.w),1,.5,i) for x in(-1,1)];[s.cap((x*12,8,4-2*P.w),(0,8.4,2+z),.25,.25,s.mat(0xe8e0c8)) for x in(-1,1)];s.g('bo');s.cap((0,9.2,2+z),(0,9.2,13+z),.5,.5,s.mat(0xd8b080));s.cone((0,9.2,13+z),(0,9.2,16+z),1.2,.08,i)
@d('dungeon_15','天井ひる','天井から落ちて、立ち上がるひる。',40,0xd06080,'ranged','血つぶ吐き:s1!bleed;のび吸い:r3.4!curse')
def _(s,P):
  m=s.mat(0x8a3a4c,spec=1,gloss=30,pat=STRIPE,pf=.35,pa=.5,pc=0x4a1a30)
  with stalk(s,P,18,3,3.4,m,-5,RB):H(s,P,'worm',m,None,0xffffff,n=9)
  s.g('bs');s.el((0,1,0),(6.4,1.8,6),m,k=1);s.bez((0,1.4,-3),(4,1,-9),(9+sin(P.t),1,-10),2.6,.4,m,k=1)
@d('dungeon_16','燐光なめくじ','背のこぶが光る。暗い牢では、これが囚人の灯りだった。',44,0x80f0b0,'ranged','燐の玉:s2,.3!poison;ぬめり道:p1,poison')
def _(s,P):
  m=s.mat(0x5a6a88,spec=1,gloss=30,sss=.4);g=s.mat(0x80f0b0,emi=.7,hi=0xe8fff0);t=ph(P);s.g('b');[s.el((0,3.6+sin(t+i)*.4+(2 if i==0 else 0),7-i*4.4+P.a*5*(i<2)),(5.4-abs(i-2)*.7,4.2-abs(i-2)*.5,4.4),m,k=3) for i in range(5)];s.el((0,.9,-2),(6.4,1.4,13),s.mat(0x8a9ab0,spec=1),k=1);s.g('gl');[s.el((x,7.6-abs(z)*.12,-z),r,g) for x,z,r in((0,2,2.4),(2.8,5,1.6),(-2.4,6,1.8),(0,9,1.5),(3,0,1.2))]
  with hd(s,(0,5,10+P.a*5),P,1.05):H(s,P,'snail',m,None,0x90ffc0)
@d('dungeon_17','苔玉吐き','壁の苔を食べすぎて丸くなった。食べた分だけ吐く。',50,0x90c050,'ranged','苔だま:l1!slow;胞子けむり:a2.4!poison;さかさ転がり:d4,1.8')
def _(s,P):
  m=s.mat(0x5a8a34,pat=FLECK,pf=.5,pa=.5,pc=0xa8c850);f=s.mat(0xe8d8a0)
  with walk(s,P,2,5,5,f,f,1.7,'ball',o=pi/2):
    s.g('b');s.el((0,9,0),(11.4,10.6,11),m,k=1,disp=FUR,amp=1.8,f=.7);s.push((0,0,0),ry(.45));mouth(s,6.4,10,5.4,P,8,h=1.6);eyes(s,4,13,8.8,1.7,0xffd050,'big');s.pop();[strand(s,(sin(a)*10,6,cos(a)*10),P,7,m,1.2,sin(a),cos(a),i) for i,(a,_,_) in enumerate(ring(6,1,1.2))];[(s.cap((x,18,z),(x*1.2,22,z),.4,.3,f),s.el((x*1.2,22.6,z),1.2,s.mat(0xf0a0b0))) for x,z in((-3,-2),(2,-5),(4,1))]
@d('dungeon_18','されこうべ転がし','自分の五倍ほどの玉を、うしろ足で押す甲虫。',42,0xe0d8b0,'melee','玉おし:d4,1.3')
def _(s,P):
  k=s.mat(0x3a4a6a,spec=1,gloss=28);b=s.mat(BONE);t=(P.ph or 0)+P.a*2
  with walk(s,P,6,8,5.4,k,k,.9,'claw',up=.6,hz=-4):
    s.g('b');s.el((0,2,-5),(5.4,4.6,6.6),k,k=.6);s.cap((0,6.4,-1),(0,4,-11),.3,.3,s.mat(0x141828))
    with hd(s,(0,0,1),P,.72,.3):H(s,P,'ant',k,s.mat(0xc8a050),0xff9040)
  s.push((0,8.6,9.6+P.a*7),rx(t));s.g('sk');s.el((0,0,0),(7.6,7.4,7.4),b,**NO);[s.el((x*2.8,1.4,6),(2,2,2.6),s.mat(0x1c1018),op=1) for x in(-1,1)];s.el((0,-1.6,7),(.9,1.3,1.4),s.mat(0x1c1018),op=1);[s.box((u*1.4,-4.6,5.4),(.5,1.1,.6),b,o=.15) for u in(-1.5,-.5,.5,1.5)];s.pop()
@d('dungeon_19','いしうじ','石ころをつないだような虫。踏むと、踏んだほうが痛い。',38,0xb8b0a8,'melee','そりかえり打ち:c1.8,2.4')
def _(s,P):
  C=[s.mat(c) for c in(0x9a948c,0x7a7680,0xb0a490)];p=snake(P,7,5,1.6,7,4.2);[(s.g('s%d'%i),s.el(q,(4.6-i*.4,4.2-i*.4,3.4),C[i%3],**RK)) for i,q in enumerate(p)]
  with hd(s,p[0]+A(0,-1,2),P,.8):s.g('f');s.el((0,2,0),(4.6,4,4),C[2],**RK);eyes(s,1.8,2.6,3.6,.9,0xffa040);[s.cone((x*1.6,-.4,3),(x*.8,-1.8,5.4),1,.1,C[1]) for x in(-1,1)]
@d('dungeon_20','くさび蚤','ひと跳びで壁から壁へ。頭がくさびの形をしている。',44,0xe09060,'melee','くさび跳び:j1.1!bleed')
def _(s,P):
  m=s.mat(0x8a4a30,spec=.8,gloss=22);i=s.metal(0x8a90a0);q=quad(s,P,L=9,H=12,ch=4.4,hp=5.4,w=4,lt=1.5,neck=(-1,5));s.g('bd');[s.el(lerp(q.F,q.B+A(0,1,-3),u),(3.8,4.6+u*1.6,3.4),m,k=.3) for u in np.linspace(0,1,5)];qlegs(q,'talon',m,s.mat(0x4a2418));[s.bez(q.B+A(x*3,0,-1),q.B+A(x*8,12,-8),q.B+A(x*6,-10,-12),1.6,.3,m) for x in(-1,1)]
  with q.head(1.):s.g('w');s.cone((0,1,-2),(0,0,10),4.4,.3,i,o=.2);eyes(s,2.8,2.6,2.6,1.2,0xffd040);[s.cap((x*1.4,4,0),(x*4,8,3),.3,.15,m) for x in(-1,1)]
@d('dungeon_21','兜かたつむり','騎士の兜を家にしている。面頬を閉じると、もう何も通さない。',44,0xa0b8e0,'melee','面頬はさみ:r2.2;ころげ込み:d3.6,1.3')
def _(s,P):
  m=s.mat(0xc8a888,spec=.8,sss=.4);i=s.metal(0x9aa8c4);g=s.metal(GOLD);s.g('b');s.el((0,2.4,3+P.a*4),(4.4,2.6,8),m,k=2);s.bez((0,2,-3),(0,1.6,-9),(2+sin(P.t),1,-14),3.4,.6,m,k=2)
  with hd(s,(0,3.4,8+P.a*6-P.w*5),P,.95):H(s,P,'snail',m,None,0x60a0ff)
  s.push((0,10+P.br*.3+abs(sin(P.ph or 0))*.6,-2+P.a*2),ry(-.25)@rx(-.15*P.w));s.g('h');s.el((0,0,0),(7.6,8,8.4),i,k=1);s.cone((0,-2,2),(0,-3,8.6),6.4,1.6,i,k=1.4);[s.box((0,.6-j*2,8.4-abs(j)*.6),(3.4-j,.4,1.6),s.mat(0x12101c),o=.1) for j in(0,1)];s.cap((0,-3,8.8),(0,8,2),.7,.8,g);[tuft(s,(0,8-i*1.4,-1-i*2.6),(0,.9,-1),7,1.6,s.mat(0xc83848),4,.4,'p%d'%i) for i in range(3)];s.pop()
@d('dungeon_22','置き靴','持ち主を失った片足だけの長靴。いつも相棒を探している。',44,0xd09060,'melee','ふみつけ:j1.4;つま先げり:r2.6')
def _(s,P):
  m=s.mat(0x8a5230,spec=.6,gloss=18);t=s.mat(0x3c2418)
  with hop(s,P,0,6):
    s.g('b');s.cone((0,4,-3),(0,20,-3),5.4,6.6,m,o=1.2,k=2,**CL);s.el((0,4.4,4),(5.6,4.4,8.6),m,k=3);s.el((0,21,-3),(5.6,2.6,5.6),s.mat(0x1c1014),op=1);s.tor((0,19.4,-3),6.8,1.3,s.mat(0xc8a070),**CL);s.g('so');s.box((0,.6,1),(5.8,1,11),t,o=.8);[s.cone((x*3,.6,z),(x*3,-1.4,z),.8,.2,s.metal(IRON)) for x in(-1,1) for z in(-5,2,8)];s.push((0,0,0),ry(.35));eyes(s,2.6,8.6,8,1.6,0xffe060,'big');mouth(s,4,11.6,3.6,P,6);s.pop();s.g('tg');[s.cap((-3,10+i*3,3.6-i*.4),(3,11.6+i*3,3.6-i*.4),.45,.45,s.mat(0xe0c890)) for i in range(3)]
@d('dungeon_23','針山いす虫','尋問用の針の椅子に手足が生えたもの。',48,0xc0c0d0,'melee','針はなち:B10,1;はりつき座り:j1.6!bleed;とげ膝:r2.4')
def _(s,P):
  w=s.mat(0x5a3a30);i=s.metal(0xb0b8c8)
  with walk(s,P,4,9,8,w,i,1.2,'claw',o=pi/4,up=.6):
    s.g('b');s.el((0,3,0),(9,4.6,9),s.mat(0x9a3040),k=1,**CL);[s.cone((sin(a)*r,5.6-r*.12,cos(a)*r),(sin(a)*r*1.35,12-r*.3+3*P.w,cos(a)*r*1.35),.75,.06,i) for r,n in((0,1),(3.6,6),(7,10)) for a,_,_ in ring(n)];s.tor((0,1,0),9,1.2,w)
    s.push((0,0,0),ry(.45));eyes(s,2.8,2,9,1.3,0xffc040,'mad');mouth(s,-.8,9,2.4,P,4);s.pop()
@d('dungeon_24','のぞき小窓','独房の扉の小窓だけが、ふわりとついてくる。',46,0xffc060,'flyer','じろり:s1!curse;ばたん:c1.8,3',fly=1)
def _(s,P):
  w=s.mat(0x7a5236,pat=VSTR,pf=.25,pa=.6,pc=0x3a2416);i=s.metal(0x6a7080)
  with flo(s,P,12,2.):
    s.push((0,0,0),ry(.4));s.g('d');s.box((0,8,0),(9,11,1.6),w,o=.4);[s.box((0,y,0),(9.6,1,2),i,o=.3) for y in(0,16)];[s.el((x*7,y,2),.9,i) for x in(-1,1) for y in(0,16)];s.box((0,9.4,1.4),(5.6,3,1),s.mat(0x0e0a14),o=.3);eyes(s,2.6,9.4,1.8,1.7,0xffc040,'slit');[s.cap((x,6.2,2.6),(x,12.6,2.6),.5,.5,i) for x in(-3.7,0,3.7)];s.g('sl');s.box((0,13.4+2*P.br-3*P.h,2.4),(6.4,1.2,.6),i,o=.3);s.tor((5,3,2.4),1.5,.45,i,R=rx(pi/2));s.pop()
@d('dungeon_25','壁の耳','壁にあった耳。聞いた秘密を、ささやきで返す。',44,0xe0a0a0,'flyer','ひそひそ声:h1!curse;耳打ち:k1.3',fly=1)
def _(s,P):
  m=s.mat(0xd8a088,sss=.5);d2=s.mat(0x9a5a58)
  with flo(s,P,14,2.2):
    f=.3*sin(P.t*2)
    for x in(-1,1):
      s.push((x*2.4,0,0),ry(x*(.9-f+.4*P.w-.5*P.a)));s.g('e%d'%x);s.el((x*6,4,0),(6.6,9,2.6),m,k=1);s.el((x*5.6,4.4,1.8),(4.6,6.6,2),d2,op=1,k=.8);s.g('i%d'%x);s.el((x*5.6,4.4,.6),(4.6,6.6,1.2),d2);s.bez((x*2,8,1.6),(x*7,8,2),(x*7,1,1.6),1,.7,m);s.el((x*4.6,-5,.4),(2.4,2.6,1.8),m,k=1);s.tor((x*4.6,-7.6,.4),1.5,.4,s.metal(GOLD),R=rx(pi/2));s.pop()
    s.g('m');s.el((0,2,0),(2.6,5,2.6),m,k=1);eyes(s,1.1,4.6,2.2,.8,0xff5050);mouth(s,.6,2.2,1.4,P,3)
@d('dungeon_26','持ち主なしの手袋','看守長の手袋。命令のしぐさだけが残っている。',58,0xb0a0e0,'flyer','手刀おとし:r3.2;にぎりつぶし:p1,curse;指さし:b7',fly=1)
def _(s,P):
  m=s.mat(0x4a4468);g=s.metal(GOLD);w=s.mat(0xe8e0d0)
  for x in(-1,1):
    s.push((x*11-x*5*P.a,16+sin(P.t+x)*1.8+8*P.w*(x>0)-P.d*12,2*x+P.a*10-P.w*3),ry(.4-x*.3)@rx(.2+.9*P.a-.5*P.w));s.g('h%d'%x);s.box((0,0,0),(4,4,2.2),m,o=1.6,k=1)
    c=.3+.9*P.a if x>0 else .5+.3*sin(P.t)
    for j in range(4):u=(j-1.5)*2.1;a=A(u,3.6,0);b_=a+A(u*.12,4.6*cos(c*.5),4.6*sin(c*.5));e=b_+A(u*.05,3.8*cos(c*1.4),3.8*sin(c*1.4));s.cap(a,b_,1.2,1.05,m,k=.4);s.cap(b_,e,1.05,.75,m,k=.4)
    s.bez((-x*3.4,-1,.6),(-x*7,1,2),(-x*6.4,4.4,3),1.3,.8,m,k=.6);s.g('c%d'%x);s.cone((0,-3.4,0),(0,-9,0),4,6,w,**CL);s.tor((0,-4,0),4.1,.7,g);s.el((0,-.4,2.4),1.2,s.mat(0xc04050,spec=1));s.pop()
@d('dungeon_27','石畳がめ','床にまぎれて眠る亀。知らずに踏むと起きる。',62,0xc8c0b0,'melee','床めくり:y1;甲羅まわり:a2.6')
def _(s,P):
  m=s.mat(0x7a7a52);st=s.mat(0x9a948e);q=quad(s,P,L=16,H=9,ch=7,hp=6.6,w=6.6,lt=2.4,neck=(1,8),stride=4);qbody(q,'dome',st,s.mat(0xc8b888),RK);qlegs(q,'pillar',m,s.mat(BONE),WA)
  M=(q.F+q.B)/2;s.g('sl');[s.box(M+A(x*6,8.6-abs(x)*1.4-abs(z)*1.1,z*5.4),(2.7,1.2,2.5),s.mat((0xb0a8a0,0x8a8690,0xa09688)[(i*2)%3]),o=.4,R=rz(-x*.4)@rx(z*.35)) for i,(x,z) in enumerate((x,z) for x in(-1,0,1) for z in(-1,0,1))];tuft(s,M+A(2,8,-4),(0,1,0),5,.7,s.mat(0x6aa03a),5)
  with q.head(1.05):H(s,P,'tort',m,s.mat(BONE),0xffc040)
@d('dungeon_28','あるく壁','牢の壁が一枚、逃げた囚人を追いかけている。',68,0xc8b8a8,'melee','たおれかかり:r4+a2;れんが落とし:l2')
def _(s,P):
  st=s.mat(0x8a7e80);b2=s.mat(0xa89a94);mo=s.mat(0x5a8a3c)
  with walk(s,P,2,6,8,st,st,2.4,'ball',o=pi/2,lean=1.6):
    s.push((0,0,0),ry(.3));s.g('w');s.box((0,13,0),(13,13,2.8),st,o=.4,**NO)
    for r in range(5):
      for c in range(4):x=(c-1.5)*6.4+(1.6 if r%2 else -1.4);s.box((x,3+r*5.2,1.2),(2.9,2.2,2.4),(b2,st)[(r*3+c)%3==0],o=.5) if not(r==4 and c in(0,)) else 0
    s.g('f');s.box((0,16,3.4),(7,2.4,1),s.mat(0x140e16),o=.4);eyes(s,3.2,16,4,1.4,0xff9040,'mad');mouth(s,8.6,3.6,4.4,P,6,h=1.4);[strand(s,(x,26,2.6),P,5+abs(x),mo,1.1,0,1.5,x) for x in(-9,-5,8)];s.g('ch');[s.tor((x*11,12-i*2,4),1.1,.4,s.metal(IRON),R=ry(i*1.5)) for x in(-1,1) for i in range(4)];s.pop()
@d('dungeon_29','牢屋しょい','背負った檻に、つかまえた者を入れて持ち帰る大男。',76,0xd8b070,'melee','つかみ取り:q5;檻おとし:j2.4;足ぶみ:v2')
def _(s,P):
  sk=s.mat(0x8a9a80);c=s.mat(0x5a4438);i=s.metal(0x5a6070);b=bip(s,P,leg=11,tor=17,sw=10.5,hip=5,lt=3.2,style='claw',al=22,hunch=.42);legs(b,'boot',c,s.mat(0x3a2a24));tors(b,'pear',sk);arms(b,'tube',sk);belt=s.mat(0x7a4a2c)
  with b.torso():
    s.g('s');[s.cap((x*6,0,6),(x*7,17,-4),1.1,1.1,belt) for x in(-1,1)];s.push((0,16,-12),rx(-.42));s.g('c');[s.box((0,y,0),(10,.9,8),i,o=.3) for y in(-9,9)];[s.cap((x*9.4,-9,z*7.4),(x*9.4,9,z*7.4),.7,.7,i) for x in(-1,-.33,.33,1) for z in(-1,1)];[s.cap((x*9.4,-9,z*7.4),(x*9.4,9,z*7.4),.7,.7,i) for x in(-1,1) for z in(-.33,.33)];s.g('in');s.el((0,-3,0),(5,6,4.6),s.mat(0x3a3048));eyes(s,1.8,0,4,1,0x90e0ff,'dot');s.pop()
  with b.head(.95):H(s,P,'cyc',sk,None,0xd89030,t=4);horn(s,s.mat(BONE),'down',.6)
@d('dungeon_30','早鐘うし','頭が鐘になった牛。火事のたびに鳴らされ、もう止まらない。',66,0xf0c860,'melee','早鐘突き:d6,1.8;ごーん:v3')
def _(s,P):
  m=s.mat(0x6a4a44);g=s.metal(0xc89a40);q=quad(s,P,L=18,H=15,ch=7.6,hp=6.4,w=5,lt=2.4,neck=(3,8));qbody(q,'hump',m,None,FU);qlegs(q,'hoof',m,s.mat(DARK));qtail(q,'tuft',m,s.mat(0x3a2424),12)
  with q.head(1.2):H(s,P,'bell',g,s.metal(0x8a5a28),0xff5030);horn(s,s.mat(BONE),'bull',.9,6,4)
@d('dungeon_31','樽ばら看守','腹の樽には没収した酒。栓を抜くと手がつけられない。',72,0xe08858,'melee','酒しぶき:w5!burn;酔いどれ頭突き:d5,1.6;栓とばし:s1')
def _(s,P):
  w=s.mat(0x9a6438,pat=VSTR,pf=.35,pa=.5,pc=0x5a3218);i=s.metal(IRON);sk=s.mat(0xe0a080);b=bip(s,P,leg=9,tor=17,sw=10,hip=5,lt=2.6,style='slash',al=17,hunch=.05);legs(b,'boot',s.mat(0x3e4a6a),s.mat(0x3a2622));tors(b,'barrel',w,i);arms(b,'sleeve',s.mat(0x3e4a6a),sk)
  with b.torso():s.g('ta');s.cap((0,6,9),(0,6,13),1.1,1,i);s.el((0,6,13),(1.8,.8,.8),i);strand(s,(0,5,12.6),P,5,s.mat(0xd04a50,spec=1),.8)
  with b.head(1.05):H(s,P,'face',sk,None,0x5a3a2a,mo=1);s.g('no');s.el((0,3.4,5),1.6,s.mat(0xe06050));s.g('be');[s.bez((x,1.4,3.4),(x*1.4,-3,5),(x*.9,-7+abs(x),4),1.5,.3,s.mat(0xc0602c),k=.7) for x in(-3,-1.5,0,1.5,3)];cap_(s,'top',s.mat(0x3e4a6a),s.metal(GOLD),8)
  tool(s,'hammer',b.hR,b.dR,w,s.mat(0x4a3020),k=.75)
@d('dungeon_32','抱きしめ棺','扉をひらいて近づいてくる鉄の棺。内側は針だらけ。',74,0xc080a0,'melee','だきしめ:r3!bleed+a2;針とびら:s5,.25;ひらき歩き:c3,3')
def _(s,P):
  i=s.metal(0x6a6476);r=s.metal(0xa04a50);op=.25+.08*P.br+1.15*P.w-.2*P.a
  with walk(s,P,2,4,3,i,i,2,'ball',o=pi/2,lean=1):
    s.push((0,0,0),ry(.25));s.g('b');s.cone((0,0,-2),(0,20,-2),7.4,9.4,i,o=1.4);s.el((0,14,3),(7,14,7),s.mat(0x2a0c18),op=1,k=.4);s.g('in');s.el((0,12,-2),(6.6,11,3),s.mat(0x501828));[s.cone((x*3,5+y*4.4,1),(x*3.2,5+y*4.4,5),.7,.06,s.metal(0xd8d8e0)) for x in(-1,0,1) for y in range(4)]
    for x in(-1,1):
      s.push((x*8.6,0,1),ry(x*op*1.5));s.g('d%d'%x);s.cone((-x*4.2,1,3),(-x*4.2,20,3),4.4,5,i,o=.8);s.el((-x*4.2,11,-1.4),(5.4,12,3.4),i,op=1);s.box((-x*4.2,12,7.4),(.5,8,.6),r,o=.2);[s.el((-x*4.2,4+j*8,8),.9,r) for j in range(3)];s.pop()
    s.push((0,20,-2),I3,1.15);H(s,P,'face',s.mat(0xc8c0cc,metal=.4,spec=.8),None,0xc03050,shut=1,fem=1,brow=0x6a6476);s.g('hd');s.el((0,6.4,-1.4),(5.6,5,5),i);s.tor((0,6,1),5.4,.8,r,R=rx(pi/2-.2));s.pop();s.pop()
@d('dungeon_33','縄ぬけ','ほどけた縄が、縛っていた相手のまねをしている。',52,0xe0c890,'melee','むすび目打ち:c2.4,2;しばり上げ:q4!slow')
def _(s,P):
  m=s.mat(0xc8a468,pat=STRIPE,pf=.9,pa=.5,pc=0x7a5a30);D=dict(disp=RIB,amp=.4,f=.9);p=snake(P,14,3.2,2.6,20,2);rope(s,p,2.2,m,None,.35,D=D);s.g('kn');[s.tor(p[i],2.8,1.2,m,R=rx(i)@rz(.6),**D) for i in(5,10)]
  h=p[0]
  with hd(s,h+A(0,-2,0),P,.95):s.g('h');s.el((0,4,0),(4,4.4,4),m,k=1,**D);s.tor((0,7.6,0),2.4,1.1,m,R=rx(pi/2),**D);eyes(s,1.6,4.6,3.6,.95,0xff7040,'mad')
  for x in(-1,1):e=h+lerp(lerp((x*9,-7,5),(x*10,6,-2),P.w),(x*3,-4,15),P.a);s.g('a%d'%x);s.bez(h+A(0,-2,-1),h+A(x*8,-1,-1),e,1.3,1.1,m,**D);tuft(s,e,(x*.3,-.5,1),4,.5,m,6,.7,'u%d'%x)
@d('dungeon_34','夜番ねこ','目が提灯になった、痩せた大猫。足音はしない。',54,0xffc070,'melee','提灯にらみ:s2,.24;うしろ忍び:k1.5!bleed')
def _(s,P):
  m=s.mat(0x3a3a5c);l=s.glow(0xffb850);q=quad(s,P,L=17,H=16,ch=4.6,hp=4.4,w=3.4,lt=1.7,neck=(6,6),stride=7);qbody(q,'lean',m,None,dict(FU,amp=.5));qlegs(q,'paw',m,s.mat(0xe8e0e0));a=q.B+A(0,3,-4);s.g('t');w=sin(ph(P))*3;s.bez(a,a+A(w,14,-10),a+A(5-w,17,2),1.4,1,m,k=1);lamp(s,a+A(5-w,13.6,3),2.,s.metal(0x4a3a30),0xffa040)
  with q.head(1.1):s.g('h');s.el((0,2,0),(4.8,4.2,4.2),m,k=1);s.el((0,.6,3),(2,1.5,1.8),s.mat(0xe8e0e0),k=.5);[s.cone((x*3,4.6,-.4),(x*4.4,9.6,-1),2,.15,m) for x in(-1,1)];[(s.el((x*2.3,2.8,3.2),(1.9,1.8,1.4),l),s.el((x*2.5,2.8,4.6),(.35,1.4,.3),s.mat(0x301008))) for x in(-1,1)];mouth(s,-.6,3.6,1.5,P,3)
@d('dungeon_35','爪とぎ囚人','壁に刻んだ日数の数だけ、爪が伸びた。',64,0xe07070,'melee','五本すじ:c2.8,2.2!bleed;壁づたい:k1.6+c2,2;爪の雨:R5,.9')
def _(s,P):
  sk=s.mat(0xa8a0a8);w=s.mat(0xd8d0bc);b=bip(s,P,leg=15,tor=13,sw=6.4,lt=1.7,style='claw',al=24,hunch=.5);legs(b,'stick',sk,w);tors(b,'vee',sk,None,dict(disp=RIB,amp=.5,f=.6));arms(b,'stick',sk,w,hand=w)
  for h,x in((b.hR,1),(b.hL,-1)):[s.g('c%d'%x) and s.bez(h,h+A(j*1.4+x,-1,4),h+A(j*2.2,-7-abs(j),8+4*P.a),.7,.08,s.mat(0xe8dca8,spec=.8)) for j in(-1.5,-.5,.5,1.5)]
  s.g('ra');[strip(s,b.T((x,1,3)),P,9+x,2,w,1,x) for x in(-3,0,3)]
  with b.head(1.):s.g('h');s.el((0,4.4,0),(3.8,5.2,4.2),sk,k=1);[s.tor((0,4+i*2,0),4.2,.9,w,R=rx(.3*(-1)**i)) for i in range(3)];eyes(s,1.6,4.6,3.8,.9,0xff4040);mouth(s,1.2,3.6,2,P,7);hairs(s,P,s.mat(0x3a3440),14,7,1.1,0)
@d('dungeon_36','残飯ぶた','桶に頭をつっこんだまま大きくなった豚。',50,0xe8a0a0,'melee','桶つき:d4,1.6;はねちらし:c2,3!slow')
def _(s,P):
  m=s.mat(0xd8948c);w=s.mat(WOOD,pat=VSTR,pf=.4,pa=.5,pc=0x3e2814);q=quad(s,P,L=14,H=9,ch=7.2,hp=7,w=4.6,lt=2,neck=(1,8),stride=4);qbody(q,'egg',m,None,NO);qlegs(q,'hoof',m,s.mat(0x5a3434));a=q.B+A(0,3,-7);s.g('t');[s.tor(a+A(0,i*.7,-i*1.1),1.4,.5,m,R=rx(.6)) for i in range(3)]
  with q.head(1.1):s.g('h');s.el((0,2,0),(4.8,4.6,4.6),m,k=1);[s.cone((x*3,5.4,0),(x*6,7,2.4),2,.3,m) for x in(-1,1)];s.g('bk');s.cone((0,1.6,2),(0,.4,11),4.4,5.4,w,o=.5);s.tor((0,1.4,4),4.7,.5,s.metal(IRON),R=rx(pi/2+.13));s.tor((0,.6,9.6),5.2,.5,s.metal(IRON),R=rx(pi/2+.13));s.el((0,.4,11),(4.6,4.6,2),s.mat(0x2a1814),op=1);s.g('sl');s.el((0,.2,9),(4.4,4.2,1),s.mat(0x9a9a4a,spec=1));eyes(s,1.8,1.4,9.8,.9,0xffffff,'dot')
@d('dungeon_37','裁きの天秤','軽いほうを罰する天秤。どちらに乗っても軽い。',56,0xf0d070,'melee','皿おとし:t1.4,2;つりあい回し:a2.6')
def _(s,P):
  g=s.metal(0xc8983c);i=s.metal(0x6a6478)
  with hop(s,P,0,2):
    s.g('st');s.cone((0,0,0),(0,3,0),7,5,i,o=.6);s.cone((0,3,0),(0,25,0),2,1.3,g,o=.3);s.el((0,14,0),(2.8,2,2.8),g);t=.16*sin(ph(P))+.5*P.a-.4*P.w
    with hd(s,(0,23,0),P,.9):H(s,P,'mask',s.metal(0xe0c070),i,0xffffff,st=3)
    s.push((0,22,0),ry(.35)@rz(t));s.g('be');s.cap((-15,0,0),(15,0,0),1,1,g);[s.el((x*15,0,0),1.4,g) for x in(-1,1)];s.pop()
    for x in(-1,1):
      e=ry(.35)@A(x*15*cos(t),x*15*sin(t),0)+A(0,22,0);s.g('p%d'%x);[s.cap(e,e+A(sin(a)*5,-10,cos(a)*5),.25,.25,g) for a,_,_ in ring(3)];s.el(e+A(0,-10,0),(5.6,2,5.6),g);s.el(e+A(0,-8.6,0),(4.8,1.8,4.8),g,op=1);s.g('o%d'%x)
      if x>0:s.el(e+A(0,-8.4,0),2.4,s.mat(0xd04050,spec=.8));s.el(e+A(0,-6,0),.5,g)
      else:leaf(s,e+A(-2,-9,0),e+A(4,-7,1),3,s.mat(0xf0f0f8))
@d('dungeon_38','墓ほりもぐら','墓穴を先に掘っておく、段取りのよいもぐら。',58,0xd0a878,'melee','土もぐり:y1;すきの一撃:c2.6,1.8;穴あけ:p2,slow')
def _(s,P):
  m=s.mat(0x4c4048);p=s.mat(0xe0a0a0);v=s.mat(0x8a4a3a);b=bip(s,P,leg=8,tor=14,sw=8,hip=4.4,lt=2.6,style='smash',al=16,hunch=.25);legs(b,'fur',m,p);tors(b,'pear',m,None,FU);arms(b,'fur',m,p)
  with b.torso():s.g('v');[s.el((x*4.4,8,3.4),(4.6,6.4,5.4),v,**CL) for x in(-1,1)]
  with b.head(1.):s.g('h');s.el((0,3.6,0),(4.8,4.6,4.8),m,k=1,**FU);s.cone((0,3,3),(0,2.6,8.6),2.8,1.2,p,k=1);[s.cone((0,2.6,8),(sin(a)*2.6,2.6+cos(a)*2.6,9.6),.7,.2,p) for a,_,_ in ring(7)];[s.tor((x*2,5.6,3.4),1.5,.45,s.metal(BRASS),R=rx(pi/2)@rz(-x*.3)) for x in(-1,1)];eyes(s,2,5.6,3.2,1.1,0xa0e0ff);cap_(s,'wide',s.mat(0xb89a58),v,8.4)
  s.g('sh')
  with W(s,b.hR,b.dR):s.cap((0,-5,0),(0,12,0),.8,.8,s.mat(WOOD));s.box((0,17,.4),(3.6,5,.6),s.metal(0xa8b0c0),o=.5);s.cone((0,21,.4),(0,24.6,.4),3,.6,s.metal(0xa8b0c0),o=.2)
@d('dungeon_39','さびた風見鶏','塔の外で風を読んでいた。いまは侵入者の向きを読む。',52,0xe08850,'melee','向き変え突き:d5,1;くるり風切り:a2.2')
def _(s,P):
  r=s.metal(0xb06034,pat=SPOTS,pf=.3,pa=.7,pc=0x5a3428);i=s.metal(0x5a5e6c)
  with hop(s,P,0,5):
    s.g('po');s.cap((0,0,0),(0,15,0),1,1,i);s.cone((0,0,0),(0,2,0),4,1.4,i);s.push((0,9,0),ry(.2+P.t*.17));[s.cap((0,0,0),(x*7,0,z*7),.5,.5,i) for x,z in((1,0),(-1,0),(0,1),(0,-1))];[s.cone((x*7,0,z*7),(x*10,0,z*10),1.5,.1,i) for x,z in((1,0),(0,1))];s.pop()
    s.push((0,16,0),ry(-.35)@rx(.25*P.a-.2*P.w));s.g('b');s.el((0,4,0),(2.6,5.6,7),r,k=1,**FE);[s.bez((0,5,-5),(0,14-i*2,-7-i*2),(0,13-i*4,-14-i),2,.6,r,k=.5,bul=.5) for i in range(4)];s.bez((0,6,5),(0,11,6),(0,13,7),2.6,2,r,k=1.5);s.push((0,12,7),ry(.25));H(s,P,'bird',r,s.metal(GOLD),0xffe060,nc=0);s.g('co');[s.el((0,8.6-i*.6,2-i*2),(.8,2,1.6),s.mat(0xd83c34),k=.5) for i in range(4)];s.el((0,0,4.4),(.8,2,1.2),s.mat(0xd83c34));s.pop();s.pop()
@d('dungeon_40','格子かじり','鉄格子をかじって育った。糞は釘になる。',54,0xb8a088,'melee','鉄前歯:r2.4!bleed;釘まき:p2,bleed')
def _(s,P):
  m=s.mat(0x8a6844);i=s.metal(0xa8b4c8);q=quad(s,P,L=12,H=9,ch=6.6,hp=7.4,w=4.6,lt=2.1,neck=(4,6),stride=5);qbody(q,'egg',m,None,FU);qlegs(q,'paw',m,s.mat(0x4a3428),FU);a=q.B+A(0,-1,-7);s.g('t');s.el(a+A(sin(P.t),0,-6),(5,1.4,7),s.metal(0x6a6e7c),**dict(disp=SCALE,amp=.5,f=.9))
  with q.head(1.25):s.g('h');s.el((0,2,0),(4.6,4.2,4.4),m,k=1,**FU);s.el((0,.6,3.4),(2.8,2.2,2.4),s.mat(0xc8a884),k=.8);s.el((0,1.8,5.8),(.9,.7,.7),s.mat(0x1c1014));[s.box((x*.85,-2.2-P.j*.4,5),(.75,2.2,.4),i,o=.2) for x in(-1,1)];eyes(s,2.4,3.6,3.2,.9,0xffb040);[s.el((x*3.8,5,-.6),1.6,m) for x in(-1,1)]
@d('dungeon_41','ぎろちん小僧','はしごの足で歩く断頭台。刃はいつも研ぎたて。',70,0xe05858,'melee','おとし刃:r3.4!bleed;はしごげり:c2.4,2;ばさり連打:r3+r3')
def _(s,P):
  w=s.mat(0x7a4838,pat=VSTR,pf=.3,pa=.5,pc=0x3c1c18);i=s.metal(0xc8d0e0)
  with walk(s,P,4,8,9,w,s.metal(IRON),1.4,'peg',R0=6,o=pi/4):
    s.push((0,0,0),ry(.35));s.g('f');[s.box((x*7,15,0),(1.2,15,1.4),w,o=.3) for x in(-1,1)];s.box((0,30,0),(9.4,1.4,2),w,o=.4);s.box((0,3,1),(8.4,2.6,2.6),w,o=.4);s.el((0,5.4,1),(2.6,2.6,4),s.mat(0x1c1014),op=1);y=23+3*P.br*.3+3*P.w-14*P.a;s.g('bl');s.box((0,y,0),(6,3.4,.6),i,o=.2);s.tri((-6,y-3,0),(6,y-3,0),(6,y-9,0),i,th=.5);s.box((0,y+3.4,0),(6.2,1.2,1.4),s.metal(0x5a5e70),o=.3);s.cap((0,y+4,0),(0,29,0),.35,.35,s.mat(0xd8c090));s.g('ey');eyes(s,2.4,y+.6,1,1,0xff5040,'mad');[(s.cone((x*7,31,0),(x*7,36,0),1.4,.1,s.metal(GOLD))) for x in(-1,1)]
    s.g('ar');[(s.bez((x*7,14,1),(x*13,14,2),(x*11,8+6*P.w,8+6*P.a),1,.8,w),[s.cap((x*11,8+6*P.w,8+6*P.a),(x*11+j,6+6*P.w,11+6*P.a),.5,.3,w) for j in(-1,0,1)]) for x in(-1,1)];s.pop()
@d('dungeon_42','祈りのろう人形','看守が身代わりに作らせた人形。祈りだけはほんもの。',48,0xffe0a0,'ranged','守りの祈り:S20;ろうの涙:l1!slow')
def _(s,P):
  w=s.mat(0xf0dcb0,sss=.7,spec=.8,gloss=26);b=bip(s,P,leg=11,tor=12,sw=5,lt=1.7,style='hold',al=12,hunch=.12);gown(b,w,None,8.4,D=dict(disp=NOISE,amp=.7,f=.35));tors(b,'egg',w);arms(b,'sleeve',w,w);s.g('dr');[s.bez(b.T((sin(a)*4.6,9,cos(a)*4)),b.T((sin(a)*7,4,cos(a)*6.4)),b.T((sin(a)*7.4,-3-(i%3)*2,cos(a)*7)),1.3,.8,w,k=.8) for i,(a,_,_) in enumerate(ring(9))]
  with b.head(1.05):H(s,P,'face',w,None,0x8a5030,shut=1,fem=1,brow=0xc89a60);s.g('hh');s.el((0,6,-1.6),(5,5.4,4.6),w,**NO);fire(s,(0,12.6,-1),1.7,P,h=2.8);s.cap((0,11,-1),(0,12.4,-1),.25,.25,s.mat(DARK))
@d('dungeon_43','煎じ薬やぎ','ひげを煎じて薬にする山羊の医者。仲間しか診ない。',56,0x90d8a0,'ranged','にがい薬:H;薬びん:l1!poison')
def _(s,P):
  m=s.mat(0xd8d0c8);c=s.mat(0x4a6a50);h=s.mat(0x8a7450);b=bip(s,P,leg=13,tor=13,sw=6.2,lt=1.9,style='staff',hunch=.28);legs(b,'peg',m,s.mat(DARK));tors(b,'coat',c,s.metal(GOLD));arms(b,'sleeve',c,m)
  with b.head(1.):H(s,P,'ram',m,h,0xf0b030);s.g('be');[s.bez((x,.2,6),(x*1.2,-4,7),(x*.6,-9+abs(x),5.6),1.1,.15,s.mat(0xf0ece4),k=.5) for x in(-1,0,1)]
  s.g('sf');s.cap(b.hR-A(0,b.hR[1]-1,0),b.hR+A(0,17,0),.8,.7,s.mat(WOOD),**BK);[(s.g('v%d'%i),s.el(b.hR+A(x,12-i*4,1.4),(1.8,2,1.8),s.mat(k,emi=.35,spec=1.2)),s.cap(b.hR+A(x,14-i*4,1.4),b.hR+A(x,15.4-i*4,1.4),.7,.8,s.mat(0xc8b088))) for i,(x,k) in enumerate(((3,0x60e080),(-3,0xe080c0),(3,0x70b0ff)))]
@d('dungeon_44','墓守ふくろう神父','葬った者の名を全部そらんじている。間違えると怒る。',62,0xc0a8ff,'ranged','弔いの輪:S28;名をよぶ:h2!curse;羽のお経:R6,1')
def _(s,P):
  m=s.mat(0x7a6a78);w=s.mat(0xe8dcc8);c=s.mat(0x2c2a44);g=s.metal(GOLD);b=bip(s,P,leg=12,tor=14,sw=7,lt=1.8,style='staff',hunch=.12);gown(b,c,g,9.6,s.mat(0x8a3048));tors(b,'egg',c,None,CL);arms(b,'wing',m,s.mat(0x9a8a98))
  with b.torso():s.g('st');[s.cap((x*2.6,13,5),(x*2.6,0,7),1.2,1.3,s.mat(0xc8a040)) for x in(-1,1)]
  with b.head(1.15):H(s,P,'owl',m,w,0xffb020);cap_(s,'mitre',s.mat(0x8a3048),g,9)
  s.g('sf');h=b.hR;s.cap(h-A(0,h[1]-1,0),h+A(0,16,0),.8,.8,s.metal(0x6a6478));s.box(h+A(0,20,0),(.8,5,.8),g,o=.2);s.box(h+A(0,21,0),(3.4,.8,.8),g,o=.2);lamp(s,h+A(0,13,3),1.7,g,0xb090ff)
