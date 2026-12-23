from lib import *
ICE=0xa8dcf8;SNOW=0xf0f6ff
ic=lambda s,c=ICE:s.mat(c,spec=1.8,gloss=54,sss=.8,hi=0xffffff)
@d('ice_00','スケート靴のきつね','片足だけの靴で滑る。止まり方を知らない。',56,0xa0d8ff,'melee','八の字すべり:d7,1.3!bleed;回転げり:a2.4')
def _(s,P):
  m=s.mat(0xe8f0fa);b_=s.mat(0x5a8ac8);r=s.mat(0xd84858);b=bip(s,P,leg=14,tor=11,sw=5.4,lt=1.8,style='claw',al=12,hunch=.36);legs(b,'fur',m,s.mat(0x7a4a3a));[(s.g('sk%d'%x),s.box(f+A(0,-1.6,1),(.4,1.2,4.6),s.metal(0xd0e0f0),o=.2)) for x,_,_,f in b.legs];tors(b,'pear',m,None,FU);arms(b,'fur',m,b_)
  with b.torso():s.g('m');s.tor((0,12,0),4.4,1.6,r,**CL);strip(s,(2,12,-3),P,9,1.6,r,-9);s.g('t');s.bez((0,1,-4),(3+sin(P.t),1,-12),(1,9,-17),3.4,.8,m,k=2,bul=.7,**FU)
  with b.head(1.05):s.g('h');s.el((0,4,0),(4,3.8,4),m,k=1);s.cone((0,3.2,2),(0,2,8),2.4,.6,m,k=1);s.el((0,2.2,8.2),.8,s.mat(DARK));cap_(s,'ears',m,b_,7);eyes(s,2.2,4.8,3.2,1,0x3080ff,'mad')
@d('ice_01','つらら編み','つららを二本の編み針にして、霜のマフラーを編む。',54,0xc0e8ff,'melee','編み針二本:r3+r3!slow;霜のあみ目:p1,slow')
def _(s,P):
  w=s.mat(0x7a9ad0,disp=0) if 0 else s.mat(0x7a9ad0,pat=STRIPE,pf=.4,pa=.6,pc=0xf0f4ff);sk=s.mat(0xc8dcf0);b=bip(s,P,leg=8,tor=13,sw=7,lt=1.8,style='claw',al=13,hunch=.24);gown(b,w,None,9,None,0,dict(RIB and dict(disp=RIB,amp=.5,f=.6)));tors(b,'pear',w,None,dict(disp=RIB,amp=.5,f=.6));arms(b,'sleeve',w,sk)
  with b.head(1.1):H(s,P,'mask',sk,s.mat(0x4a6ab0),0x4090ff,st=0);s.g('hd2');s.el((0,5,-1),(5,5.4,4.6),w,disp=RIB,amp=.4,f=.6);s.el((0,11.4,-1),2.6,s.mat(SNOW),**FU)
  tool(s,'needle',b.hR,b.dR,ic(s),k=.9,L_=12);tool(s,'needle',b.hL,(.3,.4,1),ic(s),k=.9,L_=12);s.g('sc');s.bez(b.hL,(b.hL+b.hR)/2-A(0,4,-2),b.hR,1.6,1.6,s.mat(0xe8f4ff),bul=.4);strip(s,(A(*b.hL)+b.hR)/2-A(0,2,-3),P,10,2.6,s.mat(0xe8f4ff,pat=LINES,pf=.6,pa=.5,pc=0x7ab0e8),2)
@d('ice_02','鼻高ゆきだるま騎兵','雪だるまの胴にそりの足。にんじんは槍がわり。',62,0xff9040,'melee','にんじん槍:r4.4;そり突撃:d8,1.8;雪玉つぶて:s3,.24!slow')
def _(s,P):
  w=s.mat(SNOW);wd=s.mat(0x6a4a34);r=s.mat(0xc8343c);o=s.mat(0xf08030);y=(abs(sin(P.ph))*1.4 if P.ph is not None else P.br*.3)-P.d*4
  s.push((0,y,P.a*9-P.w*4),rx(.18*P.a-.2*P.w+.3*P.d));s.g('sl');[s.bez((x*7,0,-11),(x*7,-.4,6),(x*7,7,13),.9,.7,r) for x in(-1,1)];[s.cap((x*7,.4,z),(x*6,5,z),.7,.7,wd) for x in(-1,1) for z in(-7,3)];s.box((0,5,-2),(7,.8,8),wd,o=.3);s.g('b');s.el((0,11.4,-2),(8.4,7.4,8),w,k=1,**NO);s.el((0,21.4,-1),(6.6,5.8,6.2),w,k=1,**NO);[s.el((0,17+i*3,5.8-abs(i-1)*.6),.9,s.mat(DARK)) for i in range(3)];s.g('sc');s.tor((0,25.6,-1),4.6,1.5,r,**CL);strip(s,(3,25,-5),P,11,1.7,r,-8)
  with hd(s,(0,26,-1),P,1.1):s.g('h');s.el((0,3.6,0),(4.8,4.6,4.6),w,k=1,**NO);s.cone((0,3.6,3.6),(0,2.8,17+4*P.a),1.6,.12,o,disp=RIB,amp=.3,f=.8);eyes(s,1.9,5.6,3.8,.9,0,'dot');[s.el((u*.9,1.6-abs(u)*-.3,4.3-abs(u)*.2),.4,s.mat(DARK)) for u in(-2,-1,0,1,2)];cap_(s,'pot',s.mat(0x4a5a7a),s.metal(GOLD),7.4)
  for x in(-1,1):e=A(x*(14-6*P.a),20+6*P.w,4+9*P.a);s.g('a%d'%x);s.cap((x*5.4,22,0),e,.8,.6,wd,**BK);[s.cap(e,e+A(x*2.4,j*2,1.4),.4,.2,wd) for j in(-1,0,1)]
  s.pop()
@d('ice_03','吹雪マンモス塚','氷漬けのまま歩きだした。背中の氷に、まだ狩人がいる。',96,0xa0c8f0,'heavy','牙なぎ:c4,2.6;氷塊おとし:t2.4,3;吹雪鼻:w7!slow')
def _(s,P):
  m=s.mat(0x6a4a44);i=ic(s);b=s.mat(BONE);q=quad(s,P,L=20,H=16,ch=9.6,hp=8.4,w=6.6,lt=3.4,neck=(3,9),stride=5);qbody(q,'hump',m,None,dict(FU,amp=1.6,f=.5));qlegs(q,'pillar',m,b,FU);M=(q.F+q.B)/2;[cry(s,M+A(x,9,z),h,4.4,i,(x*.05,1,z*.04)) for x,z,h in((0,-1,17),(-5,3,11),(5,-5,12),(4,4,9))];s.g('hn');s.el(M+A(0,15,-1),(1.8,3,1.4),s.mat(0x3a4a6a));s.el(M+A(0,18.6,-1),1.7,s.mat(0xd8b090));[strand(s,M+A(x*8,-2,z),P,8,m,2,0,0,z) for x,z in((1,6),(1,0),(1,-6),(-1,3))]
  with q.head(1.4):H(s,P,'eleph',m,s.mat(0x5a3c38),0x80d0ff,D=FU,bone=0xf0e8d0);s.g('tk');[s.bez((x*2.6,2.4,4),(x*7,-4,11),(x*3.4,5,17),1.5,.15,b) for x in(-1,1)];tuft(s,(0,9,1),(0,1,.4),4,2,m,6)
@d('ice_04','氷橇の砦','四頭分の氷の足で動く砦。暖炉のある部屋が一つだけある。',98,0x90d0ff,'heavy','砲門びらき:l3!slow;城門のしかかり:d6,2.6;槍ぶすま:y3;凍て鐘:v3')
def _(s,P):
  i=ic(s);i2=ic(s,0x6ab0e8);w=s.mat(SNOW);g=s.metal(0x8a98b8);f=s.glow(0xffb050)
  with walk(s,P,4,13,9,i,i2,2.4,'claw',R0=9,o=pi/4,lean=.7):
    s.push((0,0,0),ry(.15));s.g('b');s.box((0,8,0),(12,8.4,10),i2,o=.8,**dict(RK,amp=.5));s.box((0,16.6,0),(13,1.2,11),w,o=.8,**NO);[s.box((x*4.6,19,10),(1.5,1.8,1.2),i,o=.3) for x in(-2.4,-1.2,0,1.2,2.4)];[(s.g('t%d'%j),s.cone((x*11,2,z*9),(x*11,24,z*9),4,3.6,i,o=.4),s.cone((x*11,24,z*9),(x*11,33,z*9),4.6,.2,w,o=.3),s.box((x*11.6,17,z*9+3.4),(.9,1.6,1),f,o=.2)) for j,(x,z) in enumerate(((-1,1),(1,1),(1,-1),(-1,-1)))];s.cone((0,17,-2),(0,30,-2),4.6,4.2,i2,o=.4);s.cone((0,30,-2),(0,41,-2),5.4,.2,g,o=.3);s.tri((0,41,-2),(0,37,-2),(sin(P.t),39,-9),s.mat(0xd84858),th=.4)
    s.g('g');s.box((0,5,10.4),(5.4,5.4-3*P.a,1.4),s.mat(0x141c38),o=1.4);[s.cone((x*1.8,9.6,11.4),(x*1.8,4-2*P.j,11.8),.8,.1,w) for x in(-2,-1,0,1,2)];eyes(s,6,12.4,10.6,1.9,0xffb040,'mad',.2);s.pop()
@d('ice_05','眠れる冬の女王像','目を閉じたまま動く、氷河から彫り出された巨像。',100,0xc8e8ff,'heavy','冬の抱擁:c3.6,3.4!slow;氷河まくら:j3;白い息:w7!slow;吹雪の円舞:B14,2,s;夢うつつ:k2.4')
def _(s,P):
  i=ic(s,0xb0d8f4);i2=ic(s,0x5a98d8);w=s.mat(SNOW);b=bip(s,P,leg=14,tor=22,sw=10,hip=6,lt=2.8,style='claw',al=22,hunch=.04);gown(b,i2,w,15,i,1,dict(RK,amp=.6));tors(b,'vee',i,None,dict(NO,amp=.5));arms(b,'sleeve',i2,i);s.g('fu');[s.el(b.T((sin(a)*8.4,20+cos(a)*1.4,cos(a)*5.4)),3.4,w,k=1,**FU) for a,_,_ in ring(10)];[cry(s,b.T((x*(9+j*2),20,-3)),13-j*4,1.7,i,(x*(.5+j*.5),1,-.3),'sh%d'%x) for x in(-1,1) for j in(0,1,2)]
  with b.head(1.4):H(s,P,'face',i,None,0x60a0ff,shut=1,fem=1,brow=0x5a98d8);hairs(s,P,w,22,10,1.3,5);[cry(s,(sin(a)*4.4,8,cos(a)*4-.6),9 if abs(a)<.2 else 6.4,1.1,i2,(sin(a)*.4,1,cos(a)*.1)) for a in np.linspace(-1.3,1.3,7)]
@d('ice_06','ふぶき太鼓','叩かれるたび雪が降る大太鼓。二本足で行進する。',72,0xf0b0b0,'melee','どどん:v3;ばち払い:c2.8,2;雪おろし:t1.6,3!slow')
def _(s,P):
  r=s.mat(0xb8343c);g=s.metal(GOLD);w=s.mat(0xf4ecd8);bk=s.mat(0x2c2c44);b=bip(s,P,leg=11,tor=20,sw=9,hip=5,lt=2.6,style='smash',al=16,hunch=0);legs(b,'boot',s.mat(0xe8ecf8),bk);arms(b,'sleeve',s.mat(0xe8ecf8),bk)
  with b.torso():
    s.push((0,10,0),ry(.35)@rx(pi/2));s.g('d');s.cone((0,-7,0),(0,7,0),10.4,10.4,r,o=.8);s.el((0,0,0),(11.6,5,11.6),r,k=1);[s.cone((0,y*7.4,0),(0,y*8,0),10.4,10,w,o=.3) for y in(-1,1)];[s.el((x,y*6.4,z),.9,g) for y in(-1,1) for a,x,z in ring(16,10.8)];s.pop();s.push((0,10,0),ry(.35));[s.bez((sin(a)*2,cos(a)*2,8.4),(sin(a+1)*5,cos(a+1)*5,8.4),(sin(a+1.8)*7,cos(a+1.8)*7,8.4),1.7,.2,bk,bul=.4) for a,_,_ in ring(3)];eyes(s,3.6,3.4,8.4,1.3,0xffc040,'mad',.1);s.pop();s.g('sn');s.el((0,21,0),(8,2.4,6),s.mat(SNOW),k=1,**NO)
  for h,dv in((b.hR,b.dR),(b.hL,A(-.2,.6,.9))):s.g('b%d'%int(h[0]));dv=n_(dv);s.cap(h-dv*3,h+dv*10,.9,1.2,s.mat(0xd8b080))
@d('ice_07','氷屋のくま車','かき氷を売る荷車くま。シロップは四色、毒は一色。',78,0x80e0ff,'melee','削りとばし:s6,.16!slow;シロップがけ:p3,poison;荷車どん:d6,2.2;のれん返し:c3,3')
def _(s,P):
  m=s.mat(0xf0f0f4);w=s.mat(0x9a6438);bl=s.mat(0x3a7ac0);r=s.mat(0xd84048);q=quad(s,P,L=22,H=12,ch=7.6,hp=6.4,w=5.6,lt=2.7,neck=(2,9),stride=6);qbody(q,'lean',m,None,FU);qlegs(q,'paw',m,s.mat(0x6a6a80),FU);M=q.B+A(0,7,2);s.g('ct');s.box(M,(8,3,8),w,o=.4);[s.cap(M+A(x*7.4,2,z*7.4),M+A(x*7.4,17,z*7.4),.7,.7,w) for x in(-1,1) for z in(-1,1)];[s.tri(M+A(-9,17+0,z*9),M+A(9,17,z*9),M+A(0,22,0),(r,s.mat(0xffffff))[z>0],th=.8,**CL) for z in(-1,1)];[s.tri(M+A(x*9,17,-9),M+A(x*9,17,9),M+A(0,22,0),r,th=.8,**CL) for x in(-1,1)];[s.tor(M+A(x*8.6,-1.4,-3),4.4,.9,s.mat(0x5a3420),R=rz(pi/2)) for x in(-1,1)];s.g('ic');s.cone(M+A(0,3,1),M+A(0,5,1),2.4,4,bl,o=.3);s.el(M+A(0,8,1),(4,4.6,4),s.mat(SNOW),**NO);s.el(M+A(0,10.4,1),(2.6,2.4,2.6),s.mat(0xff5080,spec=1));[s.cap(M+A(8.4,3.4,-4+j*3),M+A(8.4,6.6,-4+j*3),1,.6,s.mat(c,spec=1.2)) for j,c in enumerate((0xff5080,0x60d060,0xffd040,0x9050e0))]
  with q.head(1.35):s.g('h');s.el((0,3,0),(4.6,4.2,4.6),m,k=1,**FU);s.cone((0,2,3),(0,1.4,7.6),2.4,1.6,m,k=1,o=.8);s.el((0,2.4,8.2),1,s.mat(DARK));[s.el((x*3.6,6.6,-.6),1.6,m) for x in(-1,1)];eyes(s,2,4,4,.8,0,'dot');s.tor((0,6,0),4.4,.9,bl,R=rx(-.1),**CL);s.g('tn');s.el((1,-.2,7.4),(.9,.4,1.6),s.mat(0x4080e0))
@d('ice_08','鏡面くじゃく像','羽の一枚一枚が氷の鏡。映った自分が先に凍る。',76,0xb0f0ff,'melee','扇びらき:c4,3.4!slow;氷鏡の乱反射:B16,1;くちばし氷柱:r3.8!bleed;映し身:k2')
def _(s,P):
  i=ic(s,0x60a8e8);i2=ic(s,0xd0f0ff);g=s.metal(0xc0c8e0);b=bip(s,P,leg=14,tor=12,sw=7,lt=1.8,style='claw',al=9,hunch=.3);legs(b,'bird',i,g);tors(b,'egg',i,None,FE);o=.14*P.br+.5*P.w-.1*P.a
  for j,a in enumerate(np.linspace(-1.35-o*.3,1.35+o*.3,11)):l=27-abs(a)*3;e=b.T((sin(a)*l,8+cos(a)*l,-9-3*cos(a)));s.g('f%d'%j);s.bez(b.T((0,3,-5)),b.T((sin(a)*l*.5,5+cos(a)*l*.5,-8)),e,.8,.7,g);s.push(e,rz(-a));s.el((0,0,0),(3,4.4,.8),i);s.el((0,.4,.5),(2.1,3,.7),i2);s.el((0,0,1),(.9,1.3,.5),s.mat(0x2040a0,spec=1.6));s.pop()
  h=b.hc+A(0,6-3*P.a,3+7*P.a-3*P.w);s.g('n');s.bez(b.T((0,9,2)),b.hc+A(0,1,8),h,2.4,1.7,i,k=1,**FE)
  with hd(s,h-A(0,1.6,0),P,.95):H(s,P,'heron',i,g,0xffffff,cr=i2);[(s.cap((0,6,-.4),(x*2,11,-1),.25,.25,g),s.el((x*2,11.6,-1),1,i2)) for x in(-1,0,1)]
@d('ice_09','ゆきうさぎ玉','南天の目、葉っぱの耳。丸いので転がるほうが速い。',46,0xff6070,'ranged','雪つぶて:s2,.2!slow;ころがり:d5,1.4',fly=1)
def _(s,P):
  w=s.mat(SNOW);l=s.mat(0x3a8a48);r=s.mat(0xe03040,spec=1.4)
  with flo(s,P,11,2.4):
    s.g('b');s.el((0,0,0),(7.4,6.4,9),w,k=1,**NO);s.g('f');eyes(s,3.6,1.6,7.2,1.3,0xe03040,'dot',.6);[s.el((x*3.8,1.6,7.4),1.3,r) for x in(-1,1)];[leaf(s,(x*2,5.4,1),(x*(4+2*P.a),12-3*P.a+sin(P.t+x),-6),2.2,l,2) for x in(-1,1)];s.g('sn');[s.el((sin(P.t+i*1.3)*11,sin(P.t*2+i)*4,cos(P.t+i*1.3)*11),.8+.3*(i%2),w) for i in range(6)];s.el((0,-.4,8.8),(.8,.5,.4),s.mat(0xf0a0a8))
@d('ice_10','凍て風船守り','氷の風船を配る。割れると中の寒さが出てくる。',54,0xa0c0ff,'ranged','寒さの風船:l1!slow;割れ氷:B12,1;ひもくくり:q4',fly=1)
def _(s,P):
  c=s.mat(0x4a5a9a);C=[ic(s,c_) for c_ in(0x90c8ff,0xd0a8f0,0xa0f0e0)]
  with flo(s,P,11,2.2,.6):
    s.g('b');s.cone((0,-9,0),(0,1,0),3.6,2.4,c,k=1,**CL);s.el((0,0,0),(3.4,2.6,3),c,k=1);h=A(1,8+2*P.w,4+4*P.a);[s.bez((x*2.6,0,0),(x*5,3,2),h,1.1,.8,c) for x in(-1,1)]
    with hd(s,(0,2,0),P,.8):H(s,P,'hood',s.mat(0xe8f0ff),None,0x4080ff)
    for i,(x,y,z,r) in enumerate(((0,25,0,5.4),(-8,20,2,4.6),(8,19,-1,4.8))):p=A(x+sin(P.t+i)*1.2,y+cos(P.t+i)*.8,z);s.g('g%d'%i);s.el(p,(r,r*1.15,r),C[i]);s.cone(p-A(0,r*1.1,0),p-A(0,r*1.4,0),.4,1,C[i]);s.bez(p-A(0,r*1.3,0),lerp(p,h,.6)+A(1,0,1),h,.2,.2,s.mat(0xffffff));eyes(s,r*.36,0,0,0,0) if 0 else None
@d('ice_11','氷柱しゃんでりあ','舞踏会が終わっても、天井からおりてこなかった照明。',62,0xc0f0ff,'ranged','つららの雨:R7,1!slow;灯火ばらまき:s5,.3;くさり揺すり:c3,3.2;氷の輝き:x6',fly=1)
def _(s,P):
  g=s.metal(0xb8c4dc);i=ic(s);t=P.t
  with flo(s,P,18,1.4):
    s.push((0,0,0),ry(t*.12)@rz(.08*sin(t)+.2*P.a));s.g('b');s.cap((0,-4,0),(0,12,0),1.2,.8,g);s.el((0,-1,0),(3,3.4,3),g);s.tor((0,2,0),10.4,.7,g);s.tor((0,8,0),5.6,.6,g)
    for a,x,z in ring(8,10.4):s.g('c%d'%int(a*10));s.bez((0,0,0),(x*.6,-3,z*.6),(x,2,z),.6,.6,g);s.cap((x,2,z),(x,5,z),.9,.8,i);s.el((x,6.6+.2*sin(t*2+a),z),(.8,1.4,.8),s.glow(0xa0e0ff));s.cone((x,1,z),(x,-7-2*P.w,z),1.2,.08,i)
    for a,x,z in ring(5,5.6,.4):s.g('d%d'%int(a*10));s.cap((x,8,z),(x,11,z),.7,.6,i);s.el((x,12.4,z),(.7,1.2,.7),s.glow(0xffffff));s.cone((x,7,z),(x,-1,z),.9,.08,i)
    s.g('ce');s.cone((0,-3,0),(0,-14,0),3,.1,i);s.pop();s.push((0,0,0),ry(.42));eyes(s,1.6,-.6,2.6,1.,0x3060e0,'mad');s.pop();chain(s,(0,12,0),(0,21,-1),g,5,0,.9)
@d('ice_12','かちこち番台','凍った銭湯の番台。のれんの奥から冷気がくる。',68,0x70a0e0,'melee','のれん冷気:w6!slow;桶おとし:l2;どっこい:j2.2')
def _(s,P):
  w=s.mat(0xb8804a,pat=VSTR,pf=.3,pa=.4,pc=0x7a4e28);bl=s.mat(0x2c4a9a);i=ic(s);sn=s.mat(SNOW);r=s.mat(0x4a5a7a)
  with walk(s,P,4,8,4,w,None,2,'ball',o=pi/4):
    s.push((0,0,0),ry(.2));s.g('b');s.box((0,9,0),(9,9.6,7),w,o=.4);s.box((0,8,6.4),(6.4,7.4,1),s.mat(0x101830),o=.3);s.g('rf');[s.tri((-12,18,z*10),(12,18,z*10),(0,26,z*2),r,th=1.2) for z in(-1,1)];[s.tri((x*12,18,-10),(x*12,18,10),(0,26,0),r,th=1.2) for x in(-1,1)];s.el((0,25,0),(6,2.4,4.4),sn,**NO);[s.cone((x,18,9.6),(x,12-abs(x)%3-2*P.w,9.8),.9,.06,i) for x in(-10,-7,7,10)];s.g('nr');[s.box((x*4.1,12.6+P.a*1.4,8.4+sin(P.t+x)*.3+P.a*3),(1.9,3.6,.4),bl,R=rx(-.7*P.a),o=.2,**CL) for x in(-1,0,1)];[s.tor((0,13.4,9+P.a*3),1.6,.35,sn,R=rx(pi/2))];eyes(s,2.6,5.4,7.4,1.4,0x80e0ff,'mad',.1);s.g('ok');[s.cone((x*9.6,1+j*3.4,4),(x*9.6,4+j*3.4,4),2.2,2.6,s.mat(0xe0c080),o=.3) for x in(1,) for j in range(3)];s.pop()
@d('ice_13','大根おろし鬼','氷をすりおろして雪を作る鬼。腕がおろし金。',74,0xff8080,'melee','おろし腕:r3.4!bleed;粉雪けむり:p2,slow;金棒大根:j2;はりて:c2.6,2.8')
def _(s,P):
  sk=s.mat(0x4a7ab8);i=s.metal(0xb0bcd0);h_=s.mat(0xe8e8f4);ti=s.mat(0xf0c040,pat=STRIPE,pf=.25,pa=1,pc=0x2c2430);b=bip(s,P,leg=12,tor=17,sw=11,hip=5.4,lt=3,style='smash',al=20,hunch=.22);legs(b,'tube',sk);tors(b,'vee',sk);arms(b,'tube',sk,side=(1,))
  with b.torso():s.g('pn');s.cone((0,-3,0),(0,4,0),7.4,6,ti,k=1,**CL)
  s.g('gr');s.cap(b.shL,b.elL,2.8,2.4,sk);dv=n_(b.hL-b.elL);R_=basis(dv);s.push(lerp(b.elL,b.hL,.8),R_);s.box((0,2,0),(3.4,7,1.1),i,o=.5);[s.cone((x*1.6,y*2.2+2,1),(x*1.6,y*2.2+2.8,2.4),.6,.08,i) for x in(-1.4,-.5,.5,1.4) for y in(-2.4,-1.2,0,1.2,2.4)];s.pop()
  with b.head(1.15):H(s,P,'cyc',sk,None,0xffd040,t=5);horn(s,s.mat(0xf0e4c0),'up',1.1);hairs(s,P,h_,5,8,1.2,4,1.)
  h,dv=b.hR,n_(b.dR);s.g('dk')
  with W(s,h,dv):s.cone((0,-3,0),(0,14,0),1.2,3.8,s.mat(0xf8f8f0),o=1.4);[s.bez((0,14,0),(x*2,18,z*2),(x*5,21,z*5),1,.4,s.mat(0x50a050),bul=.6) for a,x,z in ring(5)]
@d('ice_14','冬将軍の具足','中にいるのは寒波そのもの。兜の下から息が白い。',80,0x90b8ff,'melee','寒波の太刀:c3.6,2.6!slow;三段氷突き:r4+r4+r4;白い軍配:w6;陣太鼓:S26;雪崩の構え:y3')
def _(s,P):
  a_=s.metal(0x6a8ac8);r=s.mat(0xe8eef8);g=s.metal(0xd0d8e8);i=ic(s);k=s.mat(0x1c2440);b=bip(s,P,leg=13,tor=17,sw=10,hip=5,lt=2.9,style='slash',al=19,hunch=.12);legs(b,'plate',a_,k);tors(b,'slab',a_,None,PL);arms(b,'plate',a_,k);b.cape(r,24,1.2)
  with b.torso():s.g('sd');[s.box((x*13,14-j*2.6,0),(1.1,1.5,4.6),(a_,r)[j%2],o=.4,R=rz(x*.3)) for x in(-1,1) for j in range(4)];s.g('ks');[s.box((sin(a)*8,-3-j*2.6,cos(a)*6),(2.8,1.4,.7),(a_,r)[j%2],R=ry(a),o=.3) for a in(-.9,0,.9) for j in range(3)];s.g('ob');s.tor((0,0,0),7.4,1.2,g)
  with b.head(1.15):H(s,P,'kabuto',a_,g,0x80e0ff);[cry(s,(x*(1+j*2),9,1),9-j*2.4,1,i,(x*j*.3,1,0)) for x in(-1,1) for j in(0,1)];s.g('br');[s.el((sin(P.t+j)*1,1+j*.4,5.4+j*1.6),1+.4*j,s.mat(0xe8f4ff,sss=1)) for j in range(3)]
  tool(s,'great',b.hR,b.dR,i,g,k=1.05,L_=19)
@d('ice_15','流氷どりの水先案内','氷の海で道を教える鳥。正しい道かは別の話。',56,0xf0d060,'ranged','旗ふり:s3,.3!slow;腹すべり:d6,1.5;笛の合図:v2')
def _(s,P):
  k=s.mat(0x2c3458);w=s.mat(0xf4f4f8);o=s.mat(0xf0a030);r=s.mat(0xd84040);b=bip(s,P,leg=5,tor=17,sw=7,hip=3.4,lt=1.8,style='throw',al=12,hunch=.04);legs(b,'web',o,o);tors(b,'belly',k,w);[(s.g('f%d'%x),s.bez(sh,(A(*sh)+h)/2+A(x*2,0,0),h,2.4,1,k,k=1,bul=.6)) for x,sh,h in((1,b.shR,b.hR),(-1,b.shL,b.hL))]
  with b.head(1.05):s.g('h');s.el((0,3.6,0),(4.2,4,4.2),k,k=1);[s.el((x*1.9,3.8,2.4),(1.9,2,2),w,k=.4) for x in(-1,1)];s.cone((0,3.2,3.6),(0,2.4,8),1.4,.2,o);eyes(s,2,4.4,3.8,.8,0,'dot');[s.bez((x*3,6,1.6),(x*5.6,8,-1),(x*8,7,-4),.7,.1,s.mat(0xffe050)) for x in(-1,1)];cap_(s,'pot',s.mat(0xf8f8ff),r,7)
  tool(s,'banner',b.hR,A(*b.dR)*A(1,1,.6)+A(0,.6,0),r,k=.75,L_=13);s.g('ld');s.tor(b.T((0,14,0)),6,.8,r,**CL)
@d('ice_16','湖底の釣り人','穴釣りの穴から出てきた。釣っていたのは向こう側。',60,0x80c0d0,'ranged','逆さ釣り:q7;仕掛け針:l1!bleed;凍みる水音:p2,slow')
def _(s,P):
  c=s.mat(0x3a6a8a);f=s.mat(0xe8e0d8);sk=s.mat(0x7ab0a8);i=ic(s);b=bip(s,P,leg=9,tor=14,sw=7.4,lt=2.2,style='staff',al=14,hunch=.22);legs(b,'boot',c,s.mat(0x4a3a30));tors(b,'pear',c,None,dict(CL,amp=.9));arms(b,'sleeve',c,sk);s.g('sn');s.el(b.T((0,13,0)),(8,3,6),f,k=1,**FU)
  with b.head(1.05):H(s,P,'angler',sk,s.mat(0x4a7a78),0xffe080);s.g('hd2');s.tor((0,4.4,-1),6,2,f,R=rx(pi/2),**FU);s.el((0,5,-3),(6,6.4,4),c,**CL)
  h=A(*b.hR);e=h+A(0,20-5*P.a+4*P.w,16+4*P.a-8*P.w);s.g('rd');s.bez(h-A(0,4,3),h+A(0,12,4),e,.8,.3,s.mat(WOOD));s.cap(e,e+A(0,-12+sin(P.t),2),.15,.15,s.mat(0xffffff));q=e+A(0,-13+sin(P.t),2);s.bez(q,q+A(0,-3,0),q+A(0,-1,2.4),.5,.1,s.metal(0xd0d8e0));s.tor(h+A(0,2,2),1.4,.6,s.metal(BRASS),R=rz(pi/2));s.g('ic');s.tor((0,.6,0),9,1.4,i)
@d('ice_17','オーロラ織りの山羊婆','空から帯を引きずり下ろして織る。織り残しは人で埋める。',66,0x90ffc0,'ranged','極光の帯:b10!slow;機織り:q6;夜空の裾:v3;織り糸ばり:x5')
def _(s,P):
  m=s.mat(0xe8e8f0);c=s.mat(0x2c3a6a,pat=CHECK,pf=.2,pa=.5,pc=0x6a8ad0);h_=s.mat(0x9a9ab0);b=bip(s,P,leg=11,tor=14,sw=6.8,lt=1.8,style='cast',al=16,hunch=.26);gown(b,c,s.metal(0xc0d0e8),10);tors(b,'coat',c,s.metal(0xc0d0e8));arms(b,'sleeve',c,m)
  for j,cc in enumerate((0x60ffb0,0x60c0ff,0xd080ff)):
    s.g('au%d'%j);t=P.t+j;m_=s.mat(cc,emi=.5,sss=.9,hi=0xffffff);p=[A(-17+i*4.8,27+j*2.6+sin(t+i*.8)*2.4-5*P.a,-7+cos(t*.7+i*.9)*3+j*-2+i*.8*P.a) for i in range(8)];[(s.tri(p[i],p[i+1],p[i]-A(0,8-j,0),m_,th=.35),s.tri(p[i+1],p[i]-A(0,8-j,0),p[i+1]-A(0,8-j,0),m_,th=.35)) for i in range(7)]
  with b.head(1.05):H(s,P,'ram',m,h_,0x40ff90);s.g('sh');s.el((0,5,-2),(5,5.4,4),s.mat(0x8a4a7a),**CL);s.g('be');[s.bez((x,.4,6),(x,-4,6),(x*.6,-8+abs(x),5),1,.2,m) for x in(-1,0,1)]
  tool(s,'wand',b.hR,b.dR,s.glow(0xb0ffd0),k=.9)
@d('ice_18','みぞれ小鬼','半分雪で半分雨。いつもべしゃべしゃ。',40,0x90c0f0,'swarm','べしゃ投げ:l1!slow')
def _(s,P):
  w=s.mat(SNOW);b_=s.mat(0x70b0e8,spec=1.5,sss=.8);k=sq(P)
  with hop(s,P,0,4):
    s.g('b');s.el((0,7*k,0),(6.4/k**.5,7*k,6.2),b_,k=2);s.el((0,10*k,0),(6,5,5.8),w,k=2,**NO);[s.bez((sin(a)*5.4,8,cos(a)*5.4),(sin(a)*6.6,5,cos(a)*6.6),(sin(a)*6.4,1.4,cos(a)*6.4),1.4,.5,b_,k=1) for a,_,_ in ring(7)];s.push((0,0,0),ry(.42));eyes(s,2.4,9.4,5.4,1.4,0x204080,'big');mouth(s,5.4,6,2.4,P,3);[s.cone((x*2.6,13.6,0),(x*4.4,18,-1),1.4,.1,b_) for x in(-1,1)];s.pop();[(s.g('a%d'%x),s.bez((x*5,8,0),(x*9,8,2),(x*9,6+7*P.w,5+3*P.a),1.4,1.2,b_)) for x in(-1,1)];s.g('sb');s.el((9,8+7*P.w,5+3*P.a),2.4*(1-P.a),w) if P.w else 0
@d('ice_19','こおり独楽','ひもなしで回り続ける。止まるときは誰かにぶつかったとき。',42,0xb0f0ff,'swarm','ぶつかり独楽:d6,1.3')
def _(s,P):
  i=ic(s,0x80c8f8);i2=ic(s,0xe8f8ff);r=s.mat(0xe85060);t=P.t*1.+(P.ph or 0)*2+P.a*4;y=abs(sin(P.ph))*1 if P.ph is not None else 0
  s.push((0,y,P.a*9-P.w*3),rz(.14*sin(P.t)+P.d*1.)@rx(.1*cos(P.t)+.2*P.a));s.push((0,0,0),ry(t));s.g('b');s.cone((0,0,0),(0,8,0),.4,8.4,i,o=.3);s.cone((0,8,0),(0,11,0),8.4,6,i2,o=.3);s.tor((0,8,0),8.2,.9,r);[s.box((x,9.8,z),(.7,.6,2.4),r,R=ry(a),o=.1) for a,x,z in ring(6,5)];s.cap((0,11,0),(0,17,0),1.1,.9,i2);s.pop();s.push((0,0,0),ry(.42));eyes(s,2.2,5.4,5,1.3,0xfff080,'mad');s.pop();s.pop()
@d('ice_20','雪ぐつ組','左右そろった雪ぐつ。中身を入れたくてたまらない。',46,0xf0d0a0,'swarm','交互ふみ:c1.6,2+c1.6,2')
def _(s,P):
  w=s.mat(0xd8b070,pat=VSTR,pf=.7,pa=.5,pc=0x8a6830);r=s.mat(0xc83c44);sn=s.mat(SNOW);t=P.ph
  for x in(-1,1):
    q=(t or 0)+(x>0)*pi;y=max(0,cos(q))*3 if t is not None else P.br*.2+.2*(x>0);z=sin(q)*3 if t is not None else x*1.
    if x>0:y+=9*P.w+2*P.a;z+=8*P.a
    s.push((x*5,y,z),rx(-.4*P.w*(x>0)));s.g('b%d'%x);s.cone((0,2,-2),(0,13,-2),3.6,4.2,w,o=.6,k=1.6);s.el((0,2.6,2.4),(3.8,2.8,5.4),w,k=1.6);s.tor((0,13,-2),4,1,sn,**FU);s.el((0,13,-2),(3.2,1,3.2),s.mat(0x1c1420),op=1);[s.cap((-2.4,5+j*2.4,1.6),(2.4,6.4+j*2.4,1.2),.4,.4,r) for j in range(3)];s.push((0,0,0),ry(.3));eyes(s,1.6,4.6,6.6,1.1,0xffffff,'big' if x>0 else 'mad');s.pop();s.pop()
  s.g('rp');s.bez((-5,11,1),(0,7+sin(P.t),4),(5,11,1),.45,.45,r)
@d('ice_21','かんじき山姥','吹雪の夜にだけ小屋の灯りをともす。鍋はいつも火にかかっている。',64,0xe0b0a0,'melee','包丁さばき:c2.6,1.8+c2.6,1.8!bleed;鍋ぶた:S16;山おろし:w6')
def _(s,P):
  c=s.mat(0xb08850,pat=VSTR,pf=.7,pa=.5,pc=0x6a4e28);sk=s.mat(0xb8a8a0);h_=s.mat(0xe8e8ec);r=s.mat(0x7a3a4a);b=bip(s,P,leg=11,tor=13,sw=7,lt=1.9,style='slash',al=15,hunch=.34);legs(b,'boot',r,c);[(s.g('kj%d'%x),s.tor(f+A(0,-.6,1),4.4,.6,s.mat(WOOD)),s.cap(f+A(-4,-.6,1),f+A(4,-.6,1),.35,.35,s.mat(0xd8c090))) for x,_,_,f in b.legs];tors(b,'coat',r,c);b.cape(c,16,1.2);arms(b,'sleeve',r,sk);s.g('mi');s.cone(b.T((0,6,-1)),b.T((0,15,-1)),9.4,4,c,**dict(FUR and FU))
  with b.head(1.1):H(s,P,'face',sk,None,0xff6030,brow=0xc0c0c8);s.g('nz');s.bez((0,3.6,4),(0,3,7),(0,1,6.6),1.1,.5,sk);mouth(s,1.4,3.6,2,P,3);hairs(s,P,h_,16,10,1.3,3,1.)
  tool(s,'blade',b.hR,b.dR,k=.95,L_=11);s.g('nb');s.cone(b.hL,b.hL+A(0,0,1),5,5,s.mat(WOOD),o=.3) if 0 else s.push(A(*b.hL)+A(0,0,1.6),rx(pi/2)@rz(.2));s.cone((0,0,0),(0,1,0),5,4.8,s.mat(0x8a5c34),o=.3);s.box((0,1.6,0),(3,.6,.8),s.mat(0x5a3a20),o=.2);s.pop()
@d('ice_22','はく息の獣','氷点下の息だけでできた獣。吸い込むと内側から噛まれる。',68,0xd0e8ff,'melee','白い牙:r3.4!slow;息とけこみ:k2;凍える遠吠え:v3;霧の足跡:p3,slow')
def _(s,P):
  m=s.mat(0xd8e8fa,sss=1.,pat=GRAD,pf=0);c=s.mat(0x90b8f0,sss=1.);t=P.t;D=dict(disp=NOISE,amp=1.4,f=.4);q=quad(s,P,L=18,H=15,ch=7,hp=5,w=4.4,lt=2,neck=(7,8),stride=8);s.g('b');s.el(q.F,(7,8,8),m,k=3,**D);s.el(q.B,(5,5.4,6),m,k=3,**D);s.cap(q.F,q.B,5.6,4.6,m,k=3,**D);s.cap(q.F+A(0,3,2),q.hc,5,4,m,k=3,**D)
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.bez(h,kn,f+A(0,1,0),2.8,1.2,m,k=2,**D);s.el(f+A(0,.8,.6),(2.4,1,2.8),c,k=1)
  s.g('w');[s.bez(lerp(q.F,q.B,u)+A(x*2,5,0),lerp(q.F,q.B,u)+A(x*4,10+sin(t+i),-4),lerp(q.F,q.B,u)+A(x*3,12+sin(t+i)*2,-10),2.6,.5,c,k=1.6) for i,(u,x) in enumerate(((0,1),(.2,-1),(.5,1),(.7,-1),(1,0)))];a=q.B+A(0,3,-3);s.bez(a,a+A(3,6,-9),a+A(sin(t)*4,12,-16),3.6,.5,c,k=2,**D)
  with q.head(1.3):s.g('h');s.el((0,3,0),(4.4,4,4.6),m,k=1.5);s.cone((0,2.6,2),(0,1.6,9),2.8,1.4,m,k=1.5,o=.8);s.push((0,.6,1.4),rx(P.j*.6));s.cone((0,-.4,0),(0,-.4,7),1.8,.9,c);s.pop();[s.cone((x*1.4,1.4,5+j*1.6),(x*1.4,-.6,5.4+j*1.6),.45,.05,s.mat(0xffffff)) for x in(-1,1) for j in(0,1)];eyes(s,2.3,4.4,3.4,1.1,0x3070ff,'mad');[s.bez((x*2.4,6,-1),(x*4,10,-4),(x*5,11+sin(t+x),-9),1.6,.2,c) for x in(-1,1)]
@d('ice_23','樹氷のいのしし','樹氷の森がひとかたまり、猪の形で走ってくる。',70,0xb0d8e8,'melee','樹氷突進:d9,2.2;枝ふるい:B12,1!slow;鼻ならし:c2.6,2.4;霜ふみ:y2')
def _(s,P):
  m=s.mat(0x5a5a70);sn=s.mat(SNOW);i=ic(s);q=quad(s,P,L=18,H=10,ch=9,hp=7,w=5.4,lt=2.4,neck=(0,9),stride=6);qbody(q,'hump',m,None,BK);qlegs(q,'hoof',m,s.mat(DARK),BK)
  for j,(u,x,h) in enumerate(((0,0,13),(.1,1,10),(.15,-1,11),(.4,0,14),(.5,1,10),(.55,-1,9),(.8,0,10),(.9,1,7),(.95,-1,7))):p=lerp(q.F,q.B,u)+A(x*4,8,0);e=p+A(x*3,h,-2);s.g('t%d'%j);s.cap(p,e,1.2,.5,m);[s.el(lerp(p,e,v)+A(sin(j+v*9)*1,0,0),(3.4-v*2,1.8,3.4-v*2),sn,k=.8,**FU) for v in(.35,.6,.85,1.)]
  with q.head(1.3):H(s,P,'boar',m,s.mat(0x7a7a94),0x80e0ff,bone=0xd8f0ff)
@d('ice_24','なだれ背負い','山の斜面をひとつ背負って歩く。くしゃみが怖い。',100,0xd0e8ff,'heavy','なだれ:W!slow;山くずし:t3,3;足うらプレス:j3')
def _(s,P):
  m=s.mat(0x4a5a7a);sn=s.mat(SNOW);tr=s.mat(0x2c5a4a);b=bip(s,P,leg=9,tor=17,sw=13,hip=7,lt=4,style='smash',al=20,hunch=.5);legs(b,'fur',m,sn);tors(b,'belly',m,s.mat(0x6a7a9a),FU);arms(b,'fur',m,sn)
  with b.torso():
    s.g('mt');s.push((0,17,-10),rx(-.45));s.cone((0,-6,0),(0,19,0),17,2.4,s.mat(0x7a86a0),k=1,o=2,**dict(RK,amp=1.8,f=.22));s.cone((0,5,0),(0,20,0),11.4,2,sn,k=1,o=1.6,**NO);[(s.g('tr%d'%i),s.cone((x,y,z),(x*1.05,y+5,z*1.05),2.2,.1,tr),s.cone((x,y+2.4,z),(x*1.05,y+7,z*1.05),1.6,.1,sn)) for i,(x,y,z) in enumerate(((10,0,7),(-11,1,6),(4,1,12),(13,-1,-3),(-5,3,10)))];s.g('ho');s.box((0,8,10),(2,1.6,1.6),s.mat(0x8a5a38),o=.2);s.tri((-3,9.6,11.6),(3,9.6,11.6),(0,12.4,10),sn,th=.9);s.el((0,8,11.8),.7,s.glow(0xffc060));s.pop()
  with b.head(1.3,2):H(s,P,'ape',s.mat(0xe8f0fa),m,0x60c0ff)
@d('ice_25','溶けない祝祭馬','氷像コンテストの優勝作品。表彰式の途中で逃げた。',98,0xb0e0ff,'heavy','氷蹄おとし:j3;たてがみ氷刃:s6,.22!bleed;雪煙がけ:d9,2.4!slow')
def _(s,P):
  i=ic(s,0x9ad0f8);i2=ic(s,0xe0f6ff);g=s.metal(GOLD);r=s.mat(0xd83c50);q=quad(s,P,L=22,H=20,ch=8,hp=7.4,w=5,lt=2.4,neck=(13,9),stride=9);qbody(q,'bulk',i,None,dict(RK,amp=.35));qlegs(q,'hoof',i,i2);M=(q.F+q.B)/2;s.g('mn');[cry(s,lerp(q.F+A(0,7,2),q.hc+A(0,5,-2),u)+A(0,0,-2),9-u*3,1.5,i2,(sin(u*20)*.5,.7,-1),'mn') for u in np.linspace(0,1,7)];a=q.B+A(0,5,-5);[cry(s,a,17-j*2,1.6,i2,(sin(P.t*.5+j)*.3+(j-2)*.2,-.3+.2*j,-1),'tl') for j in range(5)];s.g('sa');s.el(M+A(0,6.4,0),(7.4,3.4,7),r,**CL);[s.tor(M+A(0,1,z),8,.6,g,R=rx(pi/2)) for z in(-5,5)];s.g('rb');s.cone(q.F+A(5,3,7),q.F+A(5.6,3,8),4,3.6,g,o=.3) if 0 else (s.el(q.F+A(3,2,7.4),(3.2,3.2,1),g),[s.tri(q.F+A(3,0,7.6),q.F+A(1+j*3,-9,8),q.F+A(3+j*3,-9,8),r,th=.4) for j in(-.4,.6)])
  with q.head(1.35):H(s,P,'horse',i,i2,0xffffff);cry(s,(0,8,2),11,1.2,g,(0,1,.6),'hn')
@d('ice_26','氷河の胃袋','氷河が十年に一度だけ、口をあける。',102,0x70b0f0,'heavy','ひと呑み:q7;氷河われめ:y4;消化液の雪解け:p4,slow;氷山がえし:t3.4,2;冷たいげっぷ:w7')
def _(s,P):
  i=ic(s,0x5a9ae0);i2=ic(s,0xb8e4ff);sn=s.mat(SNOW);k=1+.04*P.br;o=1+.9*P.w+1.5*P.j
  with walk(s,P,6,17,5,i,i2,2.6,'claw',R0=11,up=.6,lean=.5):
    s.g('b');s.el((0,8,-2),(16,13*k,15),i,k=2,**dict(RK,amp=1.8,f=.25));[cry(s,(x,14,z),h,4.6,i2,(x*.06,1,z*.05),'cr%d'%j) for j,(x,z,h) in enumerate(((0,-4,20),(-9,-2,14),(9,-6,15),(5,3,11),(-5,4,10),(-2,-12,13)))];s.g('sn');s.el((0,18,-3),(12,4,11),sn,k=2,**NO)
    s.push((0,0,0),ry(.25));s.g('m');s.el((0,7,12),(11.4,3.4+2.6*o,6),s.mat(0x141c48),op=1,k=1);s.g('in');s.el((0,7,7),(10,3+2.4*o,3),s.mat(0x2a3a90,emi=.2));[(s.cone((x*2.6,9+2.6*o,13-abs(x)*.9),(x*2.6,5.6+1.2*o,14-abs(x)*.9),1.3,.1,i2),s.cone((x*2.6+1.2,4-2.4*o,13-abs(x)*.9),(x*2.6+1.2,7.4-1.6*o,14-abs(x)*.9),1.2,.1,i2)) for x in(-3,-2,-1,0,1,2,3)];eyes(s,7,16.4,11,1.9,0xffe080,'mad');s.pop()
@d('ice_27','三つ首の寒椿','雪の下で咲く椿の首が三つ。落ちた花ほど凶暴。',96,0xff6080,'heavy','首おとし:t1.6,3;花びら刃:s7,.2!bleed;枝がらみ:q6')
def _(s,P):
  br=s.mat(0x5a4038);f=s.mat(0xd82c50,sss=.3);f2=s.mat(0xff90a8,sss=.3);l=s.mat(0x2c6a44,spec=.8);sn=s.mat(SNOW);y=s.mat(0xffd850)
  with walk(s,P,5,14,10,br,br,2.2,'root',lean=.5):
    s.g('b');s.el((0,2,0),(9,8,9),br,k=2,**BK);s.el((0,8,-1),(9,3.4,8.6),sn,k=1,**NO)
    for i,(x,h,z) in enumerate(((0,24,3),(-14,14,4),(13,16,6))):
      e=A(x+sin(P.t+i*2)*1.4,h-4*P.a+2*P.w,z+13*P.a-4*P.w);s.g('n%d'%i);s.bez((x*.3,5,0),(x*.9,h*.6,-5),e,3.2-.3*abs(i),2,br,k=1,**BK);[leaf(s,lerp((x*.6,h*.5,-2),e,u),lerp((x*.6,h*.5,-2),e,u)+A((-1)**j*8,2,2),3,l,2) for j,u in enumerate((.2,.5,.8))]
      with hd(s,e,P,.95 if i==0 else .78,.35+x*.02):
        s.g('q%d'%i);[s.el((sin(a)*r,4+cos(a)*r,z_),(3.4,3.4,1.6),(f,f2)[j%2],k=.3) for r,n,z_ in((6,8,0),(3.8,6,1.6)) for j,(a,_,_) in enumerate(ring(n,1,r))];s.el((0,4,2.6),(2.6,2.6,1.6),y,**WA);eyes(s,2.8,6.4,3.4,1.2,0xffffff,'mad');s.el((0,2.2,3.8),(2.2,.6+P.j*1.4,1),s.mat(0x3a0c18));s.el((0,10,-.6),(5,1.4,2.4),sn,**NO)
@d('ice_28','霧氷のケンタウレ','下半身は氷の橇、上半身は弓を引く狩人。',98,0xa0c0ff,'heavy','大氷矢:b11;ばら射ち:s7,.3!slow;橇ひき:d9,2.4;踏みわり:v3')
def _(s,P):
  i=ic(s,0x80b8f0);i2=ic(s,0xd8f2ff);m=s.mat(0x3a4a7a);f=s.mat(0xe8ecf8);g=s.metal(0xb8c8e8);q=quad(s,P,L=20,H=17,ch=7.6,hp=7.4,w=5.4,lt=2.4,neck=(8,3),stride=8);qbody(q,'bulk',m,None,FU,3);qlegs(q,'hoof',m,i2,FU);a=q.B+A(0,4,-5);s.g('t');s.bez(a,a+A(3,1,-8),a+A(sin(P.t)*4,-12,-12),3,.6,f,k=1,bul=.6,**FU);back(q,'cry',i2,5,7,1.5)
  o=q.F+A(0,6,2);s.push(o,rx(.12*P.a-.16*P.w));s.g('to');s.el((0,2,0),(5.4,6,5),m,k=2);s.el((0,10,0),(8.4,6,5.4),i,k=2,**dict(RK,amp=.4));[s.el((x*8.6,13,0),(4,3.4,4),f,k=.6,**FU) for x in(-1,1)];hb=A(3,12,15);pull=A(4,12,5-7*P.w+3*P.a);s.g('a');s.bez((-8,12,0),(-7,11,8),hb,2.1,1.6,i);s.bez((8,12,0),(13,10,1),pull,2.1,1.6,i);s.g('bw');[s.bez(hb,hb+A(0,y*9,2),hb+A(0,y*16,-4),1.3,.4,i2) for y in(-1,1)];z=pull if P.w else hb+A(0,0,-4);[s.cap(hb+A(0,y*16,-4),z,.22,.22,s.mat(0xffffff)) for y in(-1,1)];(s.cap(pull,hb+A(0,0,9),.5,.5,i2),cry(s,hb+A(0,0,8),6,1.4,i2,(0,0,1),'ar')) if not P.a else 0
  with hd(s,(0,16,0),P,1.2):H(s,P,'stag',f,i2,0x60a0ff,hs=1.1)
  s.pop()
@d('ice_29','永久凍土の案山子','掘り出された畑の番人。いまも一万年前の麦を守っている。',100,0xc8d8a0,'heavy','凍て鎌:c4.4,3!bleed;案山子まわし:a3.6;鳥追い:B18,1;根こそぎ:t2.6,2;番人の目:h2!curse')
def _(s,P):
  w=s.mat(0x6a5444);st=s.mat(0xc8b878,pat=VSTR,pf=.7,pa=.5,pc=0x7a6a38);c=s.mat(0x4a5a8a,pat=CHECK,pf=.18,pa=.5,pc=0x8a9ac8);i=ic(s);sn=s.mat(SNOW)
  with hop(s,P,0,5,.7):
    s.push((0,0,0),rz(.05*sin(ph(P))));s.g('p');s.cone((0,0,0),(0,28,0),1.8,2.4,w,**BK);[cry(s,(x,0,z),9-i_%2*3,2.4,i,(x*.12,1,z*.12),'f') for i_,(a,x,z) in enumerate(ring(7,5))];s.push((0,27,0),ry(.1+.5*P.w-.7*P.a)@rx(.1*P.a));s.g('ar');s.cap((-21,1,0),(21,1,0),1.7,1.7,w,**BK);s.g('co');s.cone((0,-15,0),(0,4,0),11,6.4,c,k=2,**dict(CL,amp=1.));[s.cone((x*5,1,0),(x*17,1,0),4.4,5.4,c,k=2,**dict(CL,amp=1.)) for x in(-1,1)];[tuft(s,(x*17,1,0),(x,-.2,0),6,1.2,st,8,.8,'h%d'%x) for x in(-1,1)];tuft(s,(0,-14,0),(0,-1,0),6,1.8,st,10,1.1,'sk');[s.cone((x,0,1),(x,-8-abs(x)%4,1),1.1,.06,i) for x in(-15,-11,-7,7,11,15)];s.g('sn');[s.el((x*11,4.6,0),(6,1.6,3.6),sn,**NO) for x in(-1,1)];s.g('sc');s.push((20,1,2),rx(.4));s.cap((0,-14,0),(0,14,0),1,1,w);s.bez((0,13,0),(0,19,11),(0,6,20),2,.15,i,bul=1.2);s.pop()
    with hd(s,(0,4,0),P,1.35):s.g('h');s.el((0,4.4,0),(5,5,4.8),s.mat(0xd8c8a0),k=1,**CL);s.tor((0,.4,0),3.4,1,w);eyes(s,2,5.4,4.2,1.4,0xa0ffe0,'hole');[s.el((x*2,5.4,3.9),.8,s.glow(0xa0ffe0)) for x in(-1,1)];[s.cap((u-.5,2.6+(j%2)*.8,4.6-abs(u)*.3),(u+.5,3.4-(j%2)*.8,4.6-abs(u)*.3),.3,.3,s.mat(0x3a2a28)) for j,u in enumerate((-2,-1,0,1,2))];cap_(s,'wide',st,c,8);s.el((0,12,0),(5.4,1.6,5.4),sn,**NO)
    s.pop();s.pop()
@d('ice_30','氷枕どうじ','熱のある子の夢に入って、そのまま住みついた。',66,0xa0b0ff,'melee','ひんやり添い寝:d4,2!slow;まくら投げ:l2;悪夢ばらい:a2.4;寝返り:j2')
def _(s,P):
  p=s.mat(0xb8c8f8,pat=STRIPE,pf=.2,pa=.6,pc=0xffffff);sk=s.mat(0x90b0e8);i=ic(s);b=bip(s,P,leg=8,tor=14,sw=8.4,hip=4.6,lt=2.6,style='smash',al=14,hunch=.06);legs(b,'tube',p,sk);tors(b,'pear',p,None,CL);arms(b,'sleeve',p,sk)
  with b.head(1.35):s.g('h');s.el((0,4.4,0),(5.2,4.8,4.8),sk,k=1);[s.bez((x*1,4.8,4.6),(x*2,4,4.6),(x*3.2,4.8,3.8),.35,.3,s.mat(DARK)) for x in(-1,1)];s.el((0,2.2,4.6),(1.1,.5+P.j,.6),s.mat(0x3a4a8a));[s.el((x*3.2,3,3.8),(1.1,.7,.5),s.mat(0xf0a0c0)) for x in(-1,1)];cap_(s,'cone',p,s.mat(0xffffff),7.6)
  h=(A(*b.hR)+b.hL)/2 if P.a else A(*b.hR);s.g('pl');s.push(h+A(0,4,2),rx(.3)@rz(.2));s.box((0,0,0),(7,4.4,2.2),i,o=1.8,k=1);s.tor((-5.8,0,0),.9,.4,s.metal(0xd0d8f0),R=rx(pi/2));[s.cone((x*6.4,y*4,0),(x*8.6,y*6,0),1.2,.3,i) for x in(-1,1) for y in(-1,1)];s.pop()
@d('ice_31','氷室の大福番','氷室で冷やしすぎた大福。もう歯が立たない。',74,0xffc0d8,'melee','もちつき:j2.4;のび頬:c3.2,2.4;あん爆ぜ:B14,1;粉ふぶき:p3,slow')
def _(s,P):
  w=s.mat(0xfaf0f4,sss=.6);an=s.mat(0x5a2c3c);i=ic(s);r=s.mat(0xe85a78);k=sq(P)
  with walk(s,P,2,5,3,w,None,2.6,'ball',o=pi/2):
    s.g('b');s.el((0,10*k,0),(13/k**.4,10.4*k,12/k**.4),w,k=1,**NO);s.el((7,12*k,8),(3.4,3,3.4),an,k=.4);[cry(s,(x,18*k,z),h,1.9,i,(x*.1,1,z*.1),'ic') for x,z,h in((0,-2,9),(-4,0,7),(4,-3,6))];s.push((0,0,0),ry(.42));eyes(s,3.4,12.4*k,10.4,1.5,0,'dot');mouth(s,9*k,11.4,2.6,P,4);[s.el((x*6.6,9.6*k,9),(1.8,1.2,.8),s.mat(0xf8a0b8)) for x in(-1,1)];s.pop();s.g('lf');s.bez((-9,3,4),(0,-1,13),(10,3,3),3,3,s.mat(0x4a8a50),bul=.3)
    for x in(-1,1):e=A(x*(15-5*P.a),10+8*P.w,5+8*P.a);s.g('a%d'%x);s.bez((x*10,11,0),(x*16,11,2),e,3,2.6,w,k=1.5)
    s.g('ml');h=A(15-5*P.a,10+8*P.w,5+8*P.a);s.cap(h,h+A(0,13-9*P.a,2+8*P.a),.9,.9,s.mat(WOOD));q=h+A(0,14-9*P.a,2+8*P.a);s.cone(q-A(0,0,4.6),q+A(0,0,4.6),3.4,3.4,s.mat(0xc89058),o=.6)
@d('ice_32','吹きだまりの門番犬','雪の吹きだまりに埋まった石段ごと、門を守っている犬。',82,0x80c0ff,'melee','三つ門の牙:r3.6+c2.8,2.4;雪だまり返し:W!slow;鎖ちぎり:d9,1.8;凍る遠吠え:v4;門前払い:w7')
def _(s,P):
  m=s.mat(0xd8e4f4);d2=s.mat(0x5a78b0);i=ic(s);g=s.metal(0x7a88a8);q=quad(s,P,L=20,H=17,ch=9,hp=6.6,w=5.6,lt=2.8,neck=(5,9),stride=8);qbody(q,'bulk',m,None,dict(FU,amp=1.6,f=.5));qlegs(q,'talon',d2,i,FU);qtail(q,'up',m,d2,16,3);back(q,'cry',i,6,8,1.7)
  with q.head(1.5):
    s.g('h');s.el((0,3,0),(4.8,4.4,4.6),m,k=1,**FU);s.box((0,2,5),(2.8,1.8,3.4),m,o=1,k=1);s.el((0,3.2,8.6),(1.4,1,.8),s.mat(0x1c2848));s.push((0,.6,1.6),rx(P.j*.6));s.box((0,-.8,3.4),(2.4,.8,3),d2,o=.6);[s.cone((x*2,-.2,5.6),(x*2,2.4,6),.6,.06,i) for x in(-1,1)];s.pop();[s.cone((x*2.2,1.4,7),(x*2.2,-1.6,7.4),.7,.06,i) for x in(-1,1)];eyes(s,2.6,4.6,3.8,1.1,0x40a0ff,'mad');[s.cone((x*3,6,-.6),(x*4.8,12,-1),1.9,.2,d2) for x in(-1,1)];s.g('cl');s.tor((0,-1.6,-2.4),6,1.4,g,R=rx(.5));[s.cone((sin(a)*6,-1.6+0,-2.4+cos(a)*6),(sin(a)*9,-1.6,-2.4+cos(a)*9),.9,.08,g) for a,_,_ in ring(9)]
  chain(s,q.F+A(4,-1,6),(9,1,q.F[2]+8),g,6,1,1.1)
