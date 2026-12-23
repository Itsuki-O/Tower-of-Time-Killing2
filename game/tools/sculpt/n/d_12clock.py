from lib import *
BR=0xc08a3c;ST_=0xfff0b0
@d('clock_00','鳩時計の家出娘','決まった時間に出るのが嫌になって飛び出した。',68,0x90d0a0,'ranged','ぽっぽ:s2,.2;ぶらさがり重り:l1;とび出し扉:r4.6')
def _(s,P):
  w=s.mat(0x8a5a34,pat=LINES,pf=.3,pa=.5,pc=0x5a3418);g=s.mat(0x4a8a4a);r=s.mat(0xd84848);y=s.metal(GOLD);bd=s.mat(0x60b0e0);o=.5+.4*sin(P.t)*.3+7*P.a-.5*P.w
  with walk(s,P,2,4.4,8,s.mat(0xe0a040),None,1.5,'claw',o=pi/2):
    s.push((0,0,0),ry(.32));s.g('h');s.box((0,8,0),(7,8,4.4),w,o=.4);[s.tri((-10,15,z),(10,15,z),(0,23,z),w,th=1.4) for z in(-3,0,3)];s.g('lf');[leaf(s,(x*3,20-abs(x)*3,5),(x*10,13-abs(x),5.4),2.6,g,1) for x in(-1,1)];[leaf(s,(x*2,21,5),(x*6,25,4),2.2,g,1) for x in(-1,1)];s.el((0,22,5),1.4,r);s.g('dl');s.tor((0,5.4,4.6),4,.7,y,R=rx(pi/2));s.el((0,5.4,4.4),(3.6,3.6,.7),s.mat(0xf8f0dc));s.cap((0,5.4,5.2),(sin(P.t)*2.6,5.4+cos(P.t)*2.6,5.2),.3,.2,s.mat(DARK));s.cap((0,5.4,5.2),(1.6,6.4,5.2),.35,.3,s.mat(DARK))
    s.g('dr');[s.push((x*2.6,14,4.6),ry(x*(1.1))) and 0 or (s.box((x*1.3,0,0),(1.4,2.4,.3),r,o=.1),s.pop()) for x in(-1,1)];s.box((0,14,4.2),(2.4,2.4,.7),s.mat(0x1c1018),o=.2);s.cap((0,13,3),(0,13,5+o),.4,.4,y);s.push((0,12,6+o),I3,.8);s.g('bb');s.el((0,2.4,0),(3.4,3.6,4),bd,k=1,**FE);s.cone((0,3,3),(0,2.6+0,6.4+P.j),1.1,.2,s.mat(0xf0a030));eyes(s,1.8,4,2.8,1.1,0,'dot');[s.bez((x*3,3,0),(x*7,5+4*sin(P.t+.5),-1),(x*8,2+5*sin(P.t+.5),-3),1.2,.4,bd,bul=.8) for x in(-1,1)];s.pop()
    s.g('wt');[(chain(s,(x*3,0,1),(x*3,-6+sin(P.t+x)*1.4,1),y,4,0,.5),s.el((x*3,-8+sin(P.t+x)*1.4,1),(1.1,2.1,1.1),y,disp=SCALE,amp=.3,f=1.2)) for x in(-1,1)];s.pop()
@d('clock_01','日付変更線の測量士','今日と昨日の境目を、杭と縄で引きなおす。',72,0xa0c0ff,'ranged','境界の縄:x7!slow;境界くい:t1.2,3;昨日へどうぞ:h2!curse;三脚げり:c2.8,2')
def _(s,P):
  c=s.mat(0xd8a850);k=s.mat(0x3a4a6a);g=s.metal(BR);sk=s.mat(0xd8b090);w=s.mat(0xf4ecd8);b=bip(s,P,leg=14,tor=14,sw=7,lt=1.8,style='staff',al=16,hunch=.1);legs(b,'boot',k,s.mat(0x4a3020));tors(b,'coat',c,g);arms(b,'sleeve',c,sk)
  with b.torso():s.g('rp');s.tor((-6,8,-2),4,1,w,R=ry(.6)@rx(pi/2),**RB);s.cap((-4,14,2),(5,3,5),.7,.7,s.mat(0x6a3a24));s.g('mp');[s.cap((x,4,-7),(x*1.6,20,-9),1.3,1.3,w) for x in(-2,2)]
  with b.head(1.05):s.g('h');s.el((0,4.4,0),(4.4,4.6,4.4),g,k=1);s.tor((0,4.4,3.4),3.6,.7,s.metal(0xe0c060),R=rx(pi/2));s.el((0,4.4,3.2),(3.2,3.2,1),w);s.cap((0,4.4,4.4),(sin(P.t*2)*2.6,4.4+cos(P.t*2)*2.6,4.4),.35,.1,s.mat(0xd84040));[s.el((sin(a)*2.6,4.4+cos(a)*2.6,4.2),.35,s.mat(DARK)) for a,_,_ in ring(8)];s.g('ht');s.cone((0,8,0),(0,8.7,0),7,6.8,c,o=.3);s.el((0,9.4,0),(4.2,3,4.2),c)
  h=A(*b.hR);T=h+A(0,12,2);s.g('tp');[s.cap(T,A(T[0]+sin(a)*7,0,T[2]+cos(a)*7),.6,.5,s.mat(WOOD)) for a in(0,2.1,4.2)] if not(P.a or P.w) else [s.cap(T,T+n_(A(sin(a)*.4,-1+1.*P.a,cos(a)*.4+1.2*P.a))*20,.6,.5,s.mat(WOOD)) for a in(0,2.1,4.2)];s.box(T+A(0,1.6,0),(1.8,1.8,2.6),g,o=.4);s.cap(T+A(0,1.6,2),T+A(0,1.6,6),1.3,1.6,k);s.el(T+A(0,1.6,6),1.3,s.mat(0x80c0ff,spec=2))
@d('clock_02','十二支からくり大門','干支が一匹ずつ顔を出す門。十三匹めを待っている。',106,0xe0b060,'heavy','寅の爪:c4.4,3;丑の突進:d10,2.8;酉の刻:v5;門ばさみ:q8+a3;十三匹め:t3,3!curse')
def _(s,P):
  r=s.mat(0xa82c34);w=s.mat(0xf4ead8);g=s.metal(GOLD);t=s.mat(0x3a5a60,pat=VSTR,pf=.6,pa=.5,pc=0x203438);k=s.mat(0x201820);o=.35+.1*sin(P.t)+.9*P.w-.3*P.a
  with walk(s,P,4,13,7,r,g,2.6,'hoof',R0=10,o=pi/4,lean=.5):
    s.push((0,0,0),ry(.2));s.g('p');[s.cap((x*11,-2,0),(x*11,24,0),2.4,2.2,r) for x in(-1,1)];[s.tor((x*11,y,0),2.6,.7,g) for x in(-1,1) for y in(0,20)];s.box((0,20,0),(14,1.6,2.4),r,o=.4);s.box((0,24,0),(15,1,3.4),g,o=.3);s.g('rf');[s.tri((-19,26,z*8),(19,26,z*8),(0,33,z*2),t,th=1.6) for z in(-1,1)];s.box((0,32.6,0),(10,1.2,1.6),t,o=.4);[s.bez((x*17,26,0),(x*21,27,0),(x*22,32,0),1.7,.4,t) for x in(-1,1)];[s.bez((x*9,33,0),(x*12,34,0),(x*11,39,0),1.4,.3,g) for x in(-1,1)]
    for x in(-1,1):s.push((x*9,9,0),ry(-x*o));s.g('d%d'%x);s.box((-x*4.4,0,0),(4.4,10,.9),r,o=.3);[s.el((-x*(1.6+3*i),y,1.2),.8,g) for i in(0,1,2) for y in(-7,-2,3,8)];s.tor((-x*7,0,1.8),1.5,.4,g,R=rx(pi/2));s.pop()
    s.g('in');s.box((0,9,-3),(8,10,.6),s.mat(0x401010,emi=.2));z=3+7*P.a;s.push((0,7,z-4*P.w),I3,1.25);s.g('tg');T_=s.mat(0xf0a040,pat=STRIPE,pf=.3,pa=.9,pc=0x2a1a18);s.el((0,3.6,0),(4.6,4.4,4.2),T_,k=1);s.el((0,2,3.4),(2.4,1.8,1.6),w,k=.6);s.el((0,3,4.9),.7,k);[s.el((x*3.4,7.4,-.6),1.5,T_) for x in(-1,1)];eyes(s,1.8,4.6,3.7,1,0x60e060,'mad');mouth(s,1,4.6,1.7,P,4);s.pop();s.cap((0,8,-3),(0,8,z-4),1.4,1.4,g)
    n=12;s.g('zz');[(s.el((sin(a)*6.6+0,29+cos(a)*4.4*1,5+.0),1.5,s.mat((0xd8d8e0,0x8a6a4a,0xf0a040,0xffffff,0x60b070,0x50a050,0xa86a40,0xf0e8e0,0xb87850,0xf0c040,0xc89a60,0xe08090)[i])),s.el((sin(a)*6.6,29+cos(a)*4.4,6.4),.45,k)) for i,(a,_,_) in enumerate(ring(n,1,P.t*.15))];s.pop()
@d('clock_03','日めくり城の巨大な管理人','一日を一枚ずつ破り捨てる。最後の一枚は、あなたの名前。',110,0xffb0a0,'heavy','日めくり:s8,.22!bleed;月替わり:c5,3.4;年の瀬:v6;大安吉日:S34;仏滅:p5,curse;締切日:t3,4')
def _(s,P):
  w=s.mat(0xfaf4e8);r=s.mat(0xd84040);k=s.mat(0x24202c);wd=s.mat(0x6a4a34);g=s.metal(GOLD);b=bip(s,P,leg=12,tor=30,sw=18,hip=7,lt=3.2,style='claw',al=26,hunch=0);legs(b,'boot',k,wd);arms(b,'sleeve',k,s.mat(0xe0b890))
  with b.torso():
    s.g('bk');s.box((0,15,-1),(15,17,3.4),wd,o=.8);[s.box((0,15,2.6+i*.7),(13.4-i*.05,15-i*.1,.4),w,o=.2) for i in range(3)];s.g('hd');s.box((0,27,5),(13.4,2.8,.6),r,o=.2);[s.tor((x*7,31.4,3),1.7,.5,g,R=rz(pi/2)) for x in(-1,1)]
    # 大きな「31」
    F=lambda a,c:s.cap(A(*a)*A(-1,1,1)+A(0,14,5.2),A(*c)*A(-1,1,1)+A(0,14,5.2),1.2,1.2,k);[F(a,c) for a,c in(((-9,8,0),(-2.6,8,0)),((-2.6,8,0),(-5.4,1,0)),((-5.4,1,0),(-2.4,-3,0)),((-2.4,-3,0),(-3.4,-7,0)),((-3.4,-7,0),(-9,-7,0)),((4,5,0),(6.6,8.4,0)),((6.6,8.4,0),(6.6,-7.4,0)))]
    s.g('cl');q=sin(P.t);s.tri((13,1,5.4),(4,.6,5.4),(12+q,9,7.4),s.mat(0xe8dcc8),th=.4)
  with b.head(1.5):s.g('h');s.el((0,4.4,0),(4.4,4.6,4.2),s.mat(0xe0b890),k=1);eyes(s,1.8,5,3.7,.9,0x604020,'mad');[s.tor((x*1.9,5,4.3),1.6,.3,k,R=rx(pi/2)) for x in(-1,1)];s.el((0,3.4,4.6),1,s.mat(0xe09070));[s.bez((x*.2,2,4),(x*2.4,2.2,4.4),(x*4,.6,3.4),.8,.15,w) for x in(-1,1)];s.g('cp');s.cone((0,8,0),(0,10.4,0),4.2,5.2,k,o=.4);s.cone((0,8,1.6),(0,7.4,4.6),4,4,k,o=.2);s.el((0,9.6,4.6),(1.2,1.2,.5),g)
  [(s.g('f%d'%i),s.box((sin(P.t*.6+i*1.6)*21,14+i*6+sin(P.t+i)*2,cos(P.t*.6+i*1.6)*14),(2.6,3,.25),w,R=ry(i+P.t*.5)@rx(i),o=.1)) for i in range(4)]
@d('clock_04','振り子に乗る老ブランコ','同じ場所を行き来して千年。降りると時間が止まる。',84,0xc0e0b0,'melee','大振り子:c4.6,2.8;戻り振り:d9,2.2;千年の退屈:p3,slow;ぎいこぎいこ:v4')
def _(s,P):
  w=s.mat(0x7a5a3a,pat=LINES,pf=.3,pa=.5,pc=0x4a3420);g=s.metal(BR);c=s.mat(0x7a8a6a);sk=s.mat(0xd8c0a8);h_=s.mat(0xf0f0f0);q=.32*sin(P.t)+(0 if P.ph is None else .28*sin(P.ph))-.9*P.w+1.05*P.a
  with walk(s,P,4,12,2,w,g,1.6,'peg',R0=11,o=pi/4,lean=.25):
    s.g('f');[s.cap((x*13,0,z*7),(x*11,38,0),1.4,1.2,w) for x in(-1,1) for z in(-1,1)];s.cap((-14,38,0),(14,38,0),1.7,1.7,w);[s.el((x*14.6,38,0),2.4,g) for x in(-1,1)];[s.cap((x*13,2,-7),(x*13,2,7),1,1,w) for x in(-1,1)]
    s.push((0,37,0),rx(-q));[s.cap((x*5.4,0,0),(x*5.4,-27,0),.45,.45,g) for x in(-1,1)];s.g('pd');s.cone((0,-27.6,0),(0,-29.4,0),8.4,8.4,g,o=.7);s.push((0,-27,0),rx(.12*sin(P.t)));s.g('b');s.cone((0,0,0),(0,8,0),5.4,3.6,c,k=1,**CL);s.el((0,8,0),(4.8,3,3.6),c,k=1);[(s.bez((x*4,9,0),(x*7,8,3),(x*5.4,12,1),1.4,1.1,c),s.el((x*5.4,12.4,.6),1.3,sk)) for x in(-1,1)];[(s.cap((x*2.4,1,3),(x*2.8,.6,8+2*P.a),1.7,1.4,s.mat(0x4a4a50)),s.cap((x*2.8,.6,8+2*P.a),(x*2.8,-4+5*P.a,9+4*P.a),1.3,1.1,s.mat(0x4a4a50))) for x in(-1,1)]
    with hd(s,(0,9,.6),P,1.1):H(s,P,'face',sk,None,0x60a060,brow=0xffffff);s.g('bd');[s.bez((x,1.6,3.4),(x*1.4,-3,5),(x*.8,-9+abs(x),4),1.5,.3,h_,k=.7) for x in(-3,-1.5,0,1.5,3)];s.g('ha');[s.bez((x*3.6,7,-1),(x*7,8,-2),(x*8,5,-3),1.7,.4,h_,k=.6) for x in(-1,1)]
    s.pop();s.pop()
@d('clock_05','真鍮オルガンの調律鬼','狂った音を許さない。耳障りな者から黙らせる。',92,0xf0b858,'melee','調律ハンマー:r5.4;パイプ熱風:w8!burn;不協和音:B18,2;足ペダル:y3;静まれ:h3!curse')
def _(s,P):
  g=s.metal(BR);g2=s.metal(0xe0b860);w=s.mat(0x5a2c24);iv=s.mat(0xf4ecd8);sk=s.mat(0x9a4a3a);b=bip(s,P,leg=11,tor=20,sw=11.4,hip=5.4,lt=3,style='smash',al=20,hunch=.1);legs(b,'pipe' if 0 else 'ring',g,g2);tors(b,'belly',w,None,CL);arms(b,'tube',sk)
  with b.torso():
    s.g('pp')
    for i in range(9):x=(i-4)*3.2;h=30-abs(i-4)*3.4+(i%2);s.cone((x,8,-8),(x,h,-9),1.4,1.6,(g,g2)[i%2],o=.3);s.box((x,h*.6+3,-7),(.9,1.1,.8),s.mat(DARK),o=.1);(P.w or P.a) and s.el((x,h+2+sin(P.t+i),-9),1.4+.6*P.a,s.mat(0xf0e8e0,sss=1.))
    s.box((0,11,-8),(15,1.2,2.4),w,o=.4);s.g('kb');[s.box(((i-4.5)*2,5.4-1*(sin(P.t*2+i)>.5),12.6),(.9,.5,2.4),iv,o=.15) for i in range(10)];[s.box(((i-4)*2,6.3,11.8),(.5,.5,1.4),s.mat(DARK),o=.1) for i in range(9) if i%4!=3];s.box((0,3.8,11.4),(11,1,3),w,o=.4)
  with b.head(1.2):H(s,P,'cyc',sk,None,0xffc050,t=5,slit=True);horn(s,iv,'bull',.8,6.4,3);s.g('tn');[s.bez((x*3.4,1,3),(x*5,-2,4),(x*4,-5,3),.8,.1,s.mat(0x3a2020)) for x in(-1,1)]
  s.g('fk')
  with W(s,b.hR,b.dR):s.cap((0,-6,0),(0,6,0),.9,.9,g2);[s.bez((0,6,0),(0,8,z*4.4),(0,20,z*3),1,1,g2) for z in(-1,1)]
@d('clock_06','秒針の細剣士','一秒につき一回しか突かない。ただし絶対に外さない。',64,0xff8080,'assassin','一秒突き:r5!bleed;六十連撃:r3+r3+r3;秒読み:t1.2,2;針返し:k1.8')
def _(s,P):
  k=s.mat(0x2a2438);g=s.metal(0xe0b860);r=s.mat(0xd83848);w=s.mat(0xf4ecdc);b=bip(s,P,leg=17,tor=12,sw=5.4,lt=1.4,style='thrust',al=16,hunch=.14);legs(b,'peg',k,g);tors(b,'vee',k,None,CL);arms(b,'tube',k,w)
  with b.torso():[s.el((0,3+i*3,3.4+i*.6),.6,g) for i in range(3)];s.g('sa');s.cap((-4,13,3),(4,2,4),.9,.9,r);s.g('hf');s.bez((-5,14,-1),(-10,8,-6),(-9+sin(P.t),-6,-9),2.4,1.4,r,bul=1,**CL)
  with b.head(1.):s.g('h');s.tor((0,4.6,0),4.8,.8,g,R=rx(pi/2));s.el((0,4.6,0),(4.6,4.6,2),w);[s.box((sin(a)*3.7,4.6+cos(a)*3.7,2),(.2,.6,.2),k,R=rz(-a),o=.05) for a,_,_ in ring(12)];s.cap((0,4.6,2.2),(sin(P.t*1)*3.4,4.6+cos(P.t*1)*3.4,2.2),.3,.15,r);eyes(s,1.7,5.4,2,.6,0xff3040,'mad',.1);s.g('ht');s.push((0,9,0),rz(-.14));s.cone((0,0,0),(0,.7,0),6.4,6.2,k,o=.3);s.cone((0,.4,0),(0,3.4,0),3.8,3.4,k,o=.5);s.bez((-3,2,0),(-8,7,-2),(-11,2,-5),1.1,.2,r,bul=.8);s.pop()
  s.g('sw')
  with W(s,b.hR,b.dR):s.cap((0,-3,0),(0,2,0),.7,.7,g);s.tor((0,2.4,0),2,.5,g);s.cone((0,2,0),(0,24,0),.8,.08,r);s.tor((0,17,0),1.5,.4,r,R=rz(pi/2))
@d('clock_07','うるう日の来ない影','四年に一度しか存在しない。今日がその日。',70,0xa080e0,'assassin','四年ぶり:k2.4;いない日:p2,curse;余分な一日:t1.6,3;消えた二月:d10,1.6;二十九の爪:c3.8,2.6!bleed')
def _(s,P):
  k=s.mat(0x1c1430,sss=.4);v=s.mat(0x9a70f0,emi=.5);w=s.mat(0xf0ecff);t=P.t;b=bip(s,P,leg=16,tor=14,sw=7,lt=1.5,style='claw',al=20,hunch=.36);s.g('b');s.cone((0,.4,b.z*.3-3),b.T((0,8,0)),8.4,3.6,k,k=2,o=.6,**CL);s.el(b.T((0,11,0)),(6.6,5,4.4),k,k=2,**CL);arms(b,'claw',k,None,hand=w)
  s.g('cal')
  for i in range(14):a=i*.45+t*.25;y=2+i*1.9;r=11-i*.35;m=w if i!=5 else s.mat(0xff5070,emi=.4);s.push((sin(a)*r,y,cos(a)*r+b.z*.5),ry(a)@rx(.15*sin(t+i)));s.box((0,0,0),(1.9,1.8,.25),m,o=.1);s.box((0,.2,.35),(.9,.3,.1),k,o=.05);s.pop()
  with b.head(1.05):s.g('h');s.el((0,4.4,0),(3.8,5,4),k,k=1);s.box((0,4.8,2.8),(3.6,3.6,.7),w,o=.2);s.box((0,7.6,3),(3.6,.9,.8),v,o=.1);eyes(s,1.6,5,3.6,1,0xb080ff,'hole',.1);[s.el((x*1.6,5,3.8),.5,s.glow(0xc090ff)) for x in(-1,1)];s.g('hn');[s.bez((x*2.4,8.4,0),(x*5,13,-2),(x*3+sin(t+x),18,-6),1.6,.1,k,k=.6) for x in(-1,1)]
@d('clock_08','時報ラッパの群れ鶏','首が十二本。一本ずつ違う時刻を叫ぶ。',78,0xff9060,'ranged','十二の時報:B12,3;早鐘くちばし:s4,.2;朝を呼ぶ声:w8;羽ばたき秒針:R6,1')
def _(s,P):
  r=s.mat(0xb84a2c);g=s.metal(GOLD);w=s.mat(0xf4e4c8);d2=s.mat(0x2a6a5a);rd=s.mat(0xe03838);t=P.t;b=bip(s,P,leg=14,tor=11,sw=9,hip=4.6,lt=2,style='claw',al=6,hunch=.24);legs(b,'bird',r,s.mat(0xe0a838));tors(b,'egg',r,w,FE);s.g('t');[s.bez(b.T((x,3,-6)),b.T((x*2.4,16,-14)),b.T((x*3.4+sin(t+x),5,-21)),1.7,.4,(d2,r)[i%2],bul=.6) for i,x in enumerate((-3,-1.5,0,1.5,3))]
  for x in(-1,1):s.g('w%d'%x);[s.bez(b.T((x*8,9,0)),b.T((x*(13+3*P.w),8-i*2+6*P.w,-3)),b.T((x*(11+4*P.w),2-i*2+7*P.w,-9)),2.2,.5,(r,w)[i%2],bul=.6) for i in range(3)]
  for i in range(7):
    a=(i-3)/3;q=sin(t+i*1.7);e=b.T((a*15+q*.6,24-abs(a)*7+(i%2)*4+2*P.w-5*P.a,3+4*(i%2)+9*P.a));s.g('n%d'%i);s.bez(b.T((a*5,9,1)),b.T((a*11,15,-3)),e,2.1,1.3,(r,w)[i%2],k=1,**FE)
    with hd(s,e-A(0,1.6,0),P,.62,.42+a*.4):s.g('h%d'%i);s.el((0,3,0),(3.6,3.6,3.8),(r,w)[i%2],k=1);s.cone((0,2.8,2.4),(0,3,9),1,1,g);s.cone((0,3,8),(0,3,12),1,3.6,g,o=.2);[s.el((0,7-j*.4,1.4-j*2),(.8,1.8,1.4),rd,k=.4) for j in range(3)];s.el((0,-.4,2.4),(.9,1.8,1),rd);eyes(s,2.4,4.4,2,1.1,0,'dot')
@d('clock_09','砂漏の双胎占星師','生まれる前と死んだあとが、同じ体に住んでいる。',80,0xffd0ff,'ranged','生まれる前の光:b12;死んだあとの砂:p4,slow;星の逆流:B20,2,s;胎内返し:H;二つの終わり:t2,2+t2,2')
def _(s,P):
  g=s.metal(GOLD);gl=s.mat(0xc0e0f0,spec=2,gloss=60,sss=.9);L=s.mat(0xffe8c0,emi=.3);D=s.mat(0x3a2a50);t=P.t;b=bip(s,P,leg=6,tor=26,sw=8,hip=5,lt=1.8,style='cast',al=16,hunch=0);gown(b,D,g,10,None,0,None,1);
  with b.torso():
    s.g('fr');[s.cone((0,y,0),(0,y+1.6,0),8.4,8.4,g,o=.4) for y in(3,26)];[s.cap((x,4,z),(x,27,z),.6,.6,g) for a,x,z in ring(4,7.6,.78)];s.g('gl');s.el((0,9.4,0),(6.6,5.8,6.6),gl,k=2);s.el((0,21,0),(6.6,5.8,6.6),gl,k=2)
    s.push((0,0,0),ry(.42));s.g('u');s.el((0,20.6,2.4),(4,3.8,4.4),L,k=.8);eyes(s,1.6,21.4,6.6,.8,0xf0a040,'sad');s.el((0,19,6.8),(.7,.3+P.j*.5,.3),s.mat(0xa04030));s.g('dn');s.el((0,9.8,2.4),(4,3.8,4.4),D,k=.8);s.el((0,9.8,5),(3,3.2,2),s.mat(BONE),k=.4);eyes(s,1.3,10.2,6.6,1,0x9060ff,'hole');[s.el((x*1.3,10.2,6.6),.4,s.glow(0xb080ff)) for x in(-1,1)];mouth(s,7.6,6.4,1.4,P,4);s.pop();s.g('sa');s.cap((0,18,0),(0,13,0),.7,.5,s.glow(0xffe090))
    s.g('hl');s.push((0,30,0),rx(.25)@ry(t*.4));s.tor((0,0,0),8,.5,g);[s.cone((x,0,z),(x,4.4+(i%2)*2,z),1.1,.1,(s.glow(ST_) if i%2 else g)) for i,(a,x,z) in enumerate(ring(8,8))];s.pop()
  for x,sh,el,h,m,k_ in((1,b.shR,b.elR,b.hR,L,0xfff0c0),(-1,b.shL,b.elL,b.hL,D,0xa070ff)):s.g('a%d'%x);o=A(x*2,0,0);s.cap(sh+o,el+o,1.7,1.7,m,**CL);s.cone(el+o,lerp(el,h,.9)+o,1.7,3.4,m,**CL);s.el(h+o,1.4,s.mat(0xe8d8d0));s.el(h+o+A(0,3.4+.4*sin(t),1),2.1+.8*P.a,s.mat(k_,emi=.7,hi=0xffffff))
ST_=0xfff0b0
@d('clock_10','ねじ回しの剪定人','時間のねじを一本ずつ締めて、世界をきつくする。',72,0x90e0d0,'melee','ねじ締め:r4.6+a2;ばね跳ね:j2.2;外れたねじ:s5,.24;締めすぎ:q6!slow')
def _(s,P):
  g=s.metal(BR);t=s.mat(0x3a8a80);i=s.metal(0xa8b4c8);k=s.mat(0x2c2a34);w=s.mat(0xf0e8d8);b=bip(s,P,leg=12,tor=14,sw=7.6,lt=2.2,style='thrust',al=16,hunch=.18);tors(b,'barrel',t,g);arms(b,'ring',i,g)
  for x,h,kn,f in b.legs:s.g('l%d'%x);[s.tor(lerp(h,f,u),2.4,.6,i,R=basis(n_(f-h))@rx(.15)) for u in np.linspace(.05,.8,7)];s.el(f+A(0,0,1.2),(2.8,1.8,4),k)
  with b.torso():s.g('ap');s.box((0,5,7.6),(4.6,4.4,.6),s.mat(0x6a4a30),o=.4);[s.cap((x,6,8.6),(x,10,8.6),.5,.6,(g,i)[j%2]) for j,x in enumerate((-3,-1,1,3))]
  with b.head(1.1):s.g('h');s.cone((0,0,0),(0,6,0),3,4.4,i,o=.6);s.cone((0,6,0),(0,8.6,0),5.6,5,i,o=.6);s.box((0,8.8,0),(4.4,.7,.8),k,o=.1);s.box((0,8.8,0),(.8,.7,4.4),k,o=.1);eyes(s,1.8,3.8,3.6,1.3,0x60ffe0,'big',.2);[s.tor((0,1+j*1.2,0),3.2+j*.2,.35,g) for j in range(3)]
  s.g('sd')
  with W(s,b.hR,b.dR):s.cap((0,-5,0),(0,3,0),1.9,1.7,s.mat(0xd84848));s.cap((0,3,0),(0,17,0),.8,.8,i);s.box((0,18.4,0),(.5,1.8,1.7),i,o=.1);s.push((0,20,0),ry(P.t*2+P.a*4));s.g('sc');s.cone((0,0,0),(0,1.4,0),2.6,2.4,g,o=.3);s.cone((0,1.4,0),(0,8,0),1.2,.1,g,disp=RIB,amp=.4,f=1.1);s.pop()
@d('clock_11','歯車ぐるみの大熊座','星座の熊が歯車に巻きこまれ、一緒に回りだした。',88,0xb0a0ff,'melee','歯車爪:c3.4,3!bleed;北斗七連:s7,.16;軸ずれ:a3;冬眠ゼンマイ:S30;噛みあい牙:r3.8+r3.8')
def _(s,P):
  n=s.mat(0x2c2a64,pat=DOTS,pf=.3,pa=1,pc=0xe0e8ff);g=s.metal(BR);g2=s.metal(0xe0c070);st=s.glow(0xfff0b0);q=quad(s,P,L=19,H=15,ch=9.4,hp=8.4,w=6,lt=3.2,neck=(3,10),stride=6);qbody(q,'hump',n,None,dict(FU,amp=.8));qlegs(q,'paw',n,g2,dict(FU,amp=.6));M=(q.F+q.B)/2;t=P.t+(P.ph or 0)+P.a*3
  gear(s,M+A(9.4,3,2),8,g,t,rz(pi/2),12,1.2,'g1');gear(s,M+A(9.8,1,-9),5.4,g2,-t*1.5,rz(pi/2),9,1.2,'g2');gear(s,M+A(0,17,-3),7,g2,t,rz(.2)@rx(pi/2),11,1.2,'g3');gear(s,q.F+A(5,5,8),4,g,-t,rx(pi/2)@I3,8,1,'g4');s.g('ns');p=[M+A(8+0,9,8),M+A(6,13,3),M+A(3,16,-2),M+A(1,18,-8),M+A(4,13,-14)];[s.cap(p[i],p[i+1],.3,.3,st) for i in range(4)];[s.el(x,1.2,st) for x in p]
  with q.head(1.45):s.g('h');s.el((0,3.4,0),(5,4.6,4.8),n,k=1,**FU);s.cone((0,2.4,3),(0,1.8,8),2.7,1.9,s.mat(0x5a58a0),k=1,o=.8);s.el((0,2.8,8.6),1.2,s.mat(DARK));[s.el((x*4,7.4,-.6),(2,2,1.1),n) for x in(-1,1)];eyes(s,2.2,4.8,4.3,1.1,0xffe080,'mad');mouth(s,.4,7.4,1.8,P,4);s.g('mk');[s.cone((0,7,3.6),(sin(a)*2.6,7+cos(a)*2.6,3.4),.9,.1,st) for a,_,_ in ring(5)]
@d('clock_12','十三時の処刑台','存在しない時刻に鳴る。その音を聞いた者は、いなかったことになる。',100,0xff6070,'melee','十三の刃:c5,3.2!bleed;存在しない刻:t3,3!curse;断頭の針:r6.4+r6.4;鐘のない鐘:v6;執行猶予:S30;最後の一分:B22,2')
def _(s,P):
  w=s.mat(0x3a2430,pat=VSTR,pf=.3,pa=.5,pc=0x201018);g=s.metal(0xd0a040);i=s.metal(0xd8dce8);r=s.mat(0xc02838);iv=s.mat(0xf0e4cc);t=P.t;ang=-.5-.9*P.w+2.0*P.a+.05*sin(t)
  with walk(s,P,4,11,8,w,g,2.2,'claw',R0=8,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.24));s.g('b');s.box((0,2,0),(10,2.6,8),w,o=.5);[s.cap((x*8,3,0),(x*7,38,0),1.7,1.5,w) for x in(-1,1)];s.box((0,39,0),(10,1.8,3),w,o=.5);[s.cone((x*9,40,0),(x*11,48,0),1.7,.1,g) for x in(-1,1)];s.cone((0,40,0),(0,50,0),2.4,.1,g);s.tor((0,43,0),2,.5,g,R=rx(pi/2))
    s.g('d');s.tor((0,24,1.4),11,1.6,g,R=rx(pi/2));s.el((0,24,1),(10.4,10.4,1.7),iv);[s.box((sin(a)*8.4,24+cos(a)*8.4,3),(.45,1.5,.35),(s.mat(DARK),r)[j==12],R=rz(-a),o=.1) for j,(a,_,_) in enumerate(ring(13))];eyes(s,3.6,26,3.4,1.9,0xff3040,'mad',.1);mouth(s,19.4,3.2,3.8,P,7,h=1.5)
    s.push((0,24,4.4),rz(-ang));s.g('n1');s.cap((0,0,0),(0,8,0),.9,.8,s.metal(0x4a4454));s.bez((0,8,0),(3,14,0),(-4,19,0),2.6,.2,i,bul=1.);s.pop();s.push((0,24,4.8),rz(1.9+.05*sin(t)));s.cap((0,0,0),(0,7.4,0),.9,.7,r);s.cone((0,7,0),(0,11,0),2,.1,r);s.pop();s.el((0,24,5),1.7,g)
    s.g('bk');s.cone((0,4.6,7),(0,8,7),3.4,4,s.mat(0x6a4a34),o=.4);s.tor((0,7,7),3.8,.4,g);chain(s,(-8,36,2),(-10,14,4),g,8,0,1);chain(s,(8,36,2),(10,14,4),g,8,0,1);[s.el((x*10,12,4),(2,2.6,2),g) for x in(-1,1)];s.pop()
@d('clock_13','時を食べる紙魚の大司書','暦の隅から食べ進み、歴史に穴をあける。',104,0xd0c0a0,'melee','歴史の穴:t2.6,4!curse;暦かじり:r5.6+r4;紙くず津波:W;長い触角:c5.4,2.2;虫食い年表:y5;閉館:q9')
def _(s,P):
  m=s.mat(0xb8b4c8,spec=1.2,gloss=34);d2=s.mat(0x6a6480);p_=s.mat(0xf0e4c4,pat=LINES,pf=.8,pa=.5,pc=0x5a4a3a);g=s.metal(GOLD);r=s.mat(0x7a2c3c);t=P.t
  p=snake(P,10,5.6,2.2,24,7,1.4,-2)
  for i,q in enumerate(p):
    k=1-.075*abs(i-2.4);s.g('s%d'%i);s.el(q,(8.4*k,6.6*k,4.6),m,k=.3);s.tor(q,7.6*k,.7,d2,R=rx(pi/2)@I3,fl=.8) if i%2 else 0
    for x in(-1,1):
      if q[1]<15:s.cap(q+A(x*6*k,-2,0),A(q[0]+x*12*k,0,q[2]+sin((P.ph or 0)+i+x)*2),1,.4,d2)
      elif i<4:e=q+A(x*(11-3*P.a),-1+sin(t+i)*1+5*P.w,6+5*P.a);s.cap(q+A(x*6,0,0),e,1.2,.7,d2);s.g('pg%d%d'%(i,x));s.push(e+A(0,1.4,1),ry(x*.5)@rx(-.4));s.box((0,0,0),(2.8,3.4,.3),p_,o=.1);s.pop()
  [s.bez(p[-1],p[-1]+A(x*3,2,-7),p[-1]+A(x*7+sin(t+x)*2,5,-15),1,.15,d2) for x in(-1,0,1)]
  s.g('cp');s.cone(p[1]+A(0,-6,-1),p[0]+A(0,-1,0),10,5.6,r,k=1,o=.6,**CL);s.tor(p[0]+A(0,-2,0),6.4,1.2,g)
  with hd(s,p[0]+A(0,0,3),P,1.55,.38):s.g('h');s.el((0,3.4,0),(4.6,4.4,4.6),m,k=1);eyes(s,2.6,4.6,3.6,1.5,0x302040,'big',.4);[s.tor((x*2.7,4.6,4.6),1.9,.35,g,R=ry(x*.4)@rx(pi/2)) for x in(-1,1)];[s.bez((x*1.4,.8,3.6),(x*(3.4+2*P.j),-.6,6),(x*(.5+P.j),-1.6,7),1,.12,d2) for x in(-1,1)];s.g('an');[s.bez((x*1.6,7,2),(x*7,13+2*P.w,4),(x*(12-3*P.a)+sin(t+x),5+5*P.w,12+6*P.a),.6,.12,m) for x in(-1,1)];s.g('mb');s.box((0,9,-.6),(5.4,.6,5.4),s.mat(0x3a2434),R=ry(.7),o=.2);s.cone((0,6.6,-.6),(0,9,-.6),4,3.6,s.mat(0x3a2434),o=.3);strand(s,(4,9,3),P,5,g,.6,1,1);s.g('bd');[s.bez((x,-.6,3.4),(x*1.3,-5,4.4),(x*.7,-9+abs(x),3),1,.2,s.mat(0xf0f0f0),k=.6) for x in(-1.6,0,1.6)]
