from lib import *
# 番人 1-20
@d('g001','朽ち門のかんぬき王','塔のいちばん最初の扉。千年、開けさせないことだけを誇りにしてきた。',118,0xffb050,'boss','城門つき:r5.4;扉うち:c4,3.2;閂おろし:t2,2;蝶番はじき:s5,.24;開かずの門:q8+a3.4',sig='開かずの門')
def _(s,P):
  w=s.mat(0x7a5030,pat=VSTR,pf=.22,pa=.6,pc=0x442816);i=s.metal(0x5a6074);g=s.metal(GOLD);k=s.mat(0x120c14);o=.12+.05*sin(P.t)+.75*P.w-.1*P.a
  with walk(s,P,2,7,7,s.mat(0x8a8488),None,3.4,'ball',o=pi/2,lean=.7):
    s.push((0,0,0),ry(.26));s.g('fr');s.bez((-14,0,0),(0,60,0),(14,0,0),3,3,s.mat(0x9a9298),**RK);[s.box((x*14,12,0),(3,13,3.4),s.mat(0x9a9298),o=.8,**dict(RK,amp=.7)) for x in(-1,1)];s.g('in');s.el((0,17,-1),(11,15,.8),k);eyes(s,3.6,21,.6,2,0xffb040,'mad',.1)
    for x in(-1,1):s.push((x*11.4,0,1.4),ry(-x*o));s.g('d%d'%x);s.box((-x*5.6,13,0),(5.6,13.4,1.4),w,o=.5);[s.box((-x*5.6,y,1.4),(5.8,1.1,.6),i,o=.3) for y in(5,20)];[s.el((-x*(1.6+j*2.7),y,2.2),.7,g) for j in range(4) for y in(5,20)];s.tor((-x*8.4,12,2.4),1.9,.5,g,R=rx(pi/2));s.pop()
    s.g('br');y=12-1*P.w;z=4+11*P.a-3*P.w;s.push((0,y+4*P.w,z),rz(.06*sin(P.t)-.9*P.w));s.box((0,0,0),(17,2,2),w,o=.4);[s.box((x*15,0,0),(2,2.5,2.5),i,o=.4) for x in(-1,1)];s.pop();s.g('cr');[s.cone((x*4.4,30-abs(x)*2.4,0),(x*5.6,38-abs(x)*3,0),1.7,.2,g) for x in(-2,-1,0,1,2)]
    for x in(-1,1):e=A(x*13,y+6*P.w,z);s.g('a%d'%x);s.bez((x*15,20,0),(x*23,16,3),e,2.4,2,s.mat(0x8a8488),k=1,**RK);s.el(e,3,s.mat(0x8a8488),**RK)
    s.pop()
@d('g002','つなぎ囚人の大合唱','同じ鎖につながれた七人が、ひとつの体として歩く。',116,0xd8a878,'boss','七人の拳:c3.8,3;鎖の輪唱:a3.2;頭突きの雨:t1.4,4;ひきずり行進:d9,2.6;釈放の叫び:v5!curse',sig='釈放の叫び')
def _(s,P):
  C=[s.mat(c) for c in(0xb08a70,0x8a9a78,0xa87860,0x9a8aa0,0xc8a888,0x7a8a90,0xb89a80)];c=s.mat(0x4a4238,pat=STRIPE,pf=.2,pa=.8,pc=0x8a8070);i=s.metal(0x7a8296);b=bip(s,P,leg=12,tor=20,sw=13,hip=6.4,lt=3.6,style='claw',al=22,hunch=.18);legs(b,'bell',c,C[0]);tors(b,'belly',c,None,CL);arms(b,'tube',C[0])
  with b.torso():
    for j,(x,y,z,m,kd) in enumerate(((-7,19,3,1,'mad'),(7.4,19.6,3,2,'sad'),(0,13,11,3,'glow'),(-9,10,7,4,'glow'),(9.4,10.6,7.4,5,'mad'),(0,27,0,6,'mad'))):
      with hd(s,(x+sin(P.t+j)*.5,y-3+cos(P.t+j)*.4,z+(3*P.a)),P,1.05 if j==5 else .86,.35+x*.03):s.g('h%d'%j);s.el((0,4,0),(4.2,5,4.4),C[m],k=1);eyes(s,1.7,5,3.8,1,(0xffc040,0xff8040,0xfff0a0)[j%3],kd);s.el((0,2,4),(1.6,.7+P.j*1.6+.3*max(0,sin(P.t*2+j)),1),s.mat(0x3a1018));j%2 and tuft(s,(0,8.4,0),(0,1,0),4,1.1,s.mat((0x5a3a2a,0x3a3a4a,0xc8c0b0)[j//2]),6,.8,'t%d'%j)
    for x in(-1,1):a=A(x*11,12,-1);e=a+A(x*(8-2*P.a),-6+9*P.w,8+9*P.a);s.g('x%d'%x);s.bez(a,a+A(x*9,-4,0),e,2.2,1.8,C[2+x],k=1);s.el(e,2.6,C[2+x]);s.tor(lerp(a,e,.86),2.4,.8,i,R=basis(n_(e-a)))
    chain(s,(-15,16,2),(15,6,4),i,13,-3,1.3);chain(s,(-13,4,8),(14,15,8),i,12,3,1.3);s.g('rg');s.tor((0,1,0),13,1.5,i)
@d('g003','大食らいの配膳台','食堂の主。残した皿の数だけ、口が増えた。',112,0xffa060,'boss','大口はさみ:r4.6;皿ふぶき:s8,.2!bleed;スープ津波:w8!burn;給仕車突撃:d10,2.8;おかわりの晩餐:R8,1.2!burn',sig='おかわりの晩餐')
def _(s,P):
  w=s.mat(0x8a4a30,pat=LINES,pf=.25,pa=.5,pc=0x54261a);cl=s.mat(0xf4ecdc);r=s.mat(0xc83844);g=s.metal(0xd8c898);dk=s.mat(0x3a1016);t=s.mat(0xf6ecd0);s2=s.metal(GOLD)
  with walk(s,P,4,13,9,w,s2,2.4,'claw',R0=11,o=pi/4,lean=.6):
    s.g('b');s.box((0,4,0),(14,5,9.4),w,o=1);s.box((0,10,0),(15.4,1,10.8),cl,o=.6);[s.tri((x*3.1-1.6,9.6,11),(x*3.1+1.6,9.6,11),(x*3.1,4+abs(x)%2*1.4,11.4),cl,th=.5,**CL) for x in range(-4,5)]
    s.push((0,0,0),ry(.2));s.g('m');s.el((0,3,9.4),(11,2.4+P.j*3,3.4),dk,op=1);s.box((0,3,6.4),(10,3+P.j*2,.6),s.mat(0x8a1c28));[(s.cone((x*2.2,5+P.j*2.4,10),(x*2.2,2.2+P.j,10.6),1,.1,t),s.cone((x*2.2+1,.6-P.j*2.4,10),(x*2.2+1,3.2-P.j,10.6),.9,.1,t)) for x in(-4,-3,-2,-1,0,1,2,3,4)];s.g('tg');s.bez((0,2,8),(1,1,13+4*P.a),(sin(P.t)*3,-3-3*P.a,16+8*P.a),2.6,1.6,r,k=1);s.pop()
    s.g('dm');s.cone((0,11,0),(0,12,0),9.4,9.4,g,o=.3);lift=2.4+.5*sin(P.t)+7*P.w;s.push((0,12+lift*.5,-2),rx(-.12*lift));s.el((0,0,0),(8.6,8,8.6),g);s.el((0,-4.6,0),(9.6,4.4,9.6),g,op=1);s.tor((0,0,0),8.6,.7,s2);s.el((0,8.8,0),1.6,s2);s.pop();s.g('ch');s.el((0,14,1),(6,3.6,5.6),s.mat(0xb8642c,spec=1));eyes(s,2.6,15,6,1.6,0xffe070,'mad',.2)
    for x in(-1,1):s.g('cn%d'%x);s.cap((x*12,11,-3),(x*12,17,-3),.8,.8,s2);s.bez((x*9,20,-3),(x*12,14,-3),(x*15,20,-3),.7,.7,s2);[s.cap((x*(12+q*3),20,-3),(x*(12+q*3),23,-3),1,1,cl) for q in(-1,1)];[s.el((x*(12+q*3),24.6+.3*sin(P.t*2+q),-3),(.9,1.6,.9),s.glow(0xffd060)) for q in(-1,1)]
    for x in(-1,1):e=A(x*(20-8*P.a),12+9*P.w,9+9*P.a);s.g('a%d'%x);s.bez((x*14,6,3),(x*22,7,3),e,2,1.7,w);tool(s,('fork','blade')[x>0],e,(0,.9-.5*P.a,.5+.6*P.a),g,g,k=1.2,L_=11) if x<0 else (s.g('kn'),s.push(e,basis(n_((0,.9-.5*P.a,.5+.6*P.a)))),s.cap((0,-3,0),(0,4,0),1.1,1.1,s2),s.box((0,12,.5),(.5,8.4,2.4),g,o=.4),s.pop())
@d('g004','地下牢の弓引き蜘蛛像','八本の腕で四張りの弓を引く、祭壇の石像。',118,0xb0c8a0,'boss','四張り射ち:s4,.3;石の矢ぶすま:s9,.14;弓なぎ:c4.4,2.6;いしゆみ落とし:t1.2,5;八臂の満月:B22,2',sig='八臂の満月')
def _(s,P):
  st=s.mat(0x8a9080,pat=VEIN,pf=.1,pa=.5,pc=0x4a6a48);d2=s.mat(0x6a7064);g=s.metal(GOLD);l=s.mat(0xb0ff90,emi=.6)
  with walk(s,P,6,17,10,st,d2,2.2,'claw',up=.75,lean=.5):
    s.g('ab');s.el((0,4,-9),(9.4,8.4,10),st,k=1,**RK);[s.box((x*4,8.6,-9+z*5),(1.4,.7,1.4),l,o=.2) for x in(-1,0,1) for z in(-1,0,1) if abs(x)+abs(z)<2];s.push((0,2,2),rx(.16*P.a-.16*P.w));s.g('t');s.el((0,2,0),(6.4,6,5),st,k=2);s.el((0,12,0),(9,7,5.6),st,k=2,**dict(NO,amp=.5));s.tor((0,4,0),6.4,1,g);[s.tor((0,16.4-j*2,1.4),4+j*1.6,.6,g,R=rx(.35)) for j in(0,1)]
    for j in range(4):
      x=1 if j%2 else -1;u=j//2;y=15-u*7;hb=A(x*(13+u*2),y+(7 if u==0 else -5)+sin(P.t+j)*.5,9+2*P.a);pl=A(x*(6+u),y+(3 if u==0 else -2),(6-8*P.w));s.g('a%d'%j);s.bez((x*7,y,0),(x*(14),y+2-u*3,1),hb,2,1.5,st);s.bez((x*7,y-2,0),(x*(12),y-5,-3),pl,1.8,1.4,d2);s.g('b%d'%j);[s.bez(hb,hb+A(x*1,q*6,1),hb+A(x*2,q*11,-3),1,.35,g) for q in(-1,1)];z=pl if P.w else hb+A(0,0,-3);[s.cap(hb+A(x*2,q*11,-3),z,.22,.22,s.mat(0xffffff)) for q in(-1,1)];(not P.a) and (s.cap(pl if P.w else hb-A(0,0,4),hb+A(0,0,6),.5,.5,l),s.cone(hb+A(0,0,6),hb+A(0,0,9),1.3,.1,l))
    with hd(s,(0,17,1),P,1.35):H(s,P,'mask',st,g,0xb0ff80,st=4);[s.cone((x*q*1.8,9,0),(x*q*3.6,15-q*2,-1),1.2,.15,g) for x in(-1,1) for q in(1,2)];s.cone((0,9,0),(0,17,-1),1.4,.15,g)
    s.pop()
@d('g005','錠前師ギルドの大金庫蛙','飲みこんだ鍵は三万本。どれが自分の錠かは忘れた。',114,0xf0c050,'boss','舌の鍵束:r6.4;金庫プレス:j3.2;鍵の雨:R8,1.1;施錠:q7!slow;三万本の解錠:B24,2',sig='三万本の解錠')
def _(s,P):
  i=s.metal(0x5a6a5a);m=s.mat(0x5a8a4a);g=s.metal(GOLD);b_=s.mat(0xd8d0a0);k=s.mat(0x181420);q=sq(P)
  with hop(s,P,0,6,.8):
    s.g('b');s.el((0,12*q,-2),(15,12*q,14),m,k=2,**WA);s.el((0,9*q,3),(12.6,8.4*q,11),b_,k=1);s.push((0,10*q,10),ry(.22)@rx(-.12));s.g('sf');s.box((0,0,0),(8.4,8,2.4),i,o=.8);s.push((0,0,2.8),rz(P.t*.6+3*P.a));s.tor((0,0,0),4.6,.9,g,R=rx(pi/2));[s.cap((-x*5.8,-z*5.8,0),(x*5.8,z*5.8,0),.7,.7,g) for a,x,z in ring(3)[:3]];s.pop();s.el((0,0,3),1.9,k);[s.el((x*7,y*6.6,2.6),.9,g) for x in(-1,1) for y in(-1,1)];s.pop()
    [(s.g('l%d'%x),s.el((x*13,5,-5),(6,6.4,8),m,k=2,**WA),s.cap((x*11,8,8),(x*14,1.6,13),2.8,2.4,m,k=1),[s.cap((x*14,1.2,13),(x*14+j*3,.8,17),1.2,.9,m) for j in(-1,0,1)]) for x in(-1,1)]
    with hd(s,(0,19*q,2),P,1.75,.3):H(s,P,'toad',m,b_,0xffc030);s.g('tg');P.a and s.bez((0,2,5),(0,2,14),(0,0,20),1.4,1.6,s.mat(0xd85868));s.g('kr');s.tor((0,2,7),3,.45,g,R=rx(.2));[s.push((sin(a)*3,1.6,7+cos(a)*3),rz(sin(a)*.5+.2*sin(P.t+j)),.42) and 0 or (s.cap((0,0,0),(0,-9,0),.9,.9,g),s.tor((0,1,0),2,.8,g,R=rx(pi/2)),s.box((1.8,-8,0),(1.6,.8,.6),g),s.pop()) for j,(a,_,_) in enumerate(ring(6))];cap_(s,'crown',g,s.mat(0xe04050,spec=1.4),8)
@d('g006','折れ槍の墓標騎馬','戦場の墓標が馬の形に集まり、名もなき兵を乗せて駆ける。',120,0xc0c8f0,'boss','墓標の突撃:d11,2.6;折れ槍つき:r6.4!bleed;蹄の弔砲:v4;槍の林:y4;名もなき軍勢:W',sig='名もなき軍勢')
def _(s,P):
  st=s.mat(0x9a98a4,pat=VEIN,pf=.12,pa=.5,pc=0x5a5868);w=s.mat(0x6a5444);i=s.metal(0x9aa4b8);c=s.mat(0x4a3a6a);l=s.glow(0xb0c8ff);q=quad(s,P,L=22,H=17,ch=8,hp=7.4,w=5.6,lt=2.5,neck=(11,10),stride=9);M=(q.F+q.B)/2;s.g('b')
  for j in range(7):u=j/6;p=lerp(q.F+A(0,1,2),q.B+A(0,1,-3),u);s.push(p,rz((-1)**j*.12)@rx(.1*(j%3-1)));s.g('t%d'%(j%2));s.box((0,0,0),(6.4-abs(j-3)*.4,6.4+(j%2),1.6),st,o=.9,**dict(RK,amp=.4));s.box((0,3,1.8),(.6,2.6,.3),s.mat(0x3a3848),o=.1);s.box((0,3.8,1.8),(1.8,.6,.3),s.mat(0x3a3848),o=.1);s.pop()
  s.g('co');s.el(M,(4,4,12),l)
  for j,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%j);s.box(lerp(h,kn,.5),(2.4,4.4,1.6),st,R=basis(n_(kn-h)),o=.6);s.cap(kn,f+A(0,1,0),1.4,1.2,w);s.box(f+A(0,.8,.6),(2.2,1.6,2.6),st,o=.5)
  s.g('n');[s.box(lerp(q.F+A(0,5,2),q.hc+A(0,1,-2),u),(3.8-u,2.2,3),st,R=rx(.4),o=.6) for u in(.1,.45,.8)];back_=[s.cap(M+A(x*3,5,z),M+A(x*7,20+abs(z)*.4,z-6),.7,.6,w) for x,z in((1,-6),(-1,-8),(1,-11),(-1,-3))];s.g('sp');[s.cone(M+A(x*7,20+abs(z)*.4,z-6),M+A(x*8,25+abs(z)*.4,z-8),1.3,.1,i) for x,z in((1,-6),(-1,-3))]
  with q.head(1.35):s.g('h');s.box((0,3,0),(3,3.6,3),st,o=1);s.push((0,2,3),rx(.35));s.box((0,0,2),(2.4,2.2,4),st,o=.8);s.pop();eyes(s,2.8,4.4,1.8,1.3,0xb0d0ff,'mad',.8);[s.cone((x*1.8,6.4,-1),(x*2.6,11,-1),1.2,.2,st) for x in(-1,1)]
  o=M+A(0,7,1);s.push(o,rx(.16*P.a-.12*P.w));s.g('r');s.cone((0,0,0),(0,11,0),5,4,c,k=1,**CL);s.el((0,11,0),(6.4,3.4,4),i,k=.6);[s.bez((x*3,0,0),(x*8,-1,4),(x*7,-9,3),2,1.5,i) for x in(-1,1)];h=A(8,8+4*P.w,4+5*P.a);s.bez((6,11,0),(10,8,-2),h,1.8,1.4,i);s.bez((-6,11,0),(-9,7,3),(-3,6,8),1.8,1.4,i);v=n_(A(0,.14+.5*P.w-.1*P.a,1));s.g('la');s.cap(h-v*13,h+v*19,.9,.9,w);s.cone(h+v*18,h+v*27,2,.1,i);s.g('fl');s.tri(h+v*15,h+v*9,h+v*8+A(0,-1,0)+A(0,9+sin(P.t),-2),c,th=.4,**CL)
  with hd(s,(0,13,0),P,1.1):s.g('hm');s.el((0,4,0),(4.2,4.8,4.4),i);s.box((0,4.4,3.8),(3.2,.8,1.2),s.mat(0x14101c),o=.2);eyes(s,1.5,4.4,4,.7,0xb0d0ff);tuft(s,(0,8.4,-1),(0,.7,-1),9,1.6,c,6)
  s.pop()
@d('g007','地下水脈の大井戸婆','井戸の底からのぞく顔。のぞき返すと、そのまま引かれる。',116,0x80c0e0,'boss','つるべ落とし:t2.2,2;井戸水あふれ:p4,slow;長い腕:r6.6;手桶まわし:c4.4,2.4;底なしの呼び声:q10!curse',sig='底なしの呼び声')
def _(s,P):
  st=s.mat(0x8a8a92);w=s.mat(0x6a4a30);wt=s.mat(0x4aa0d8,spec=1.6,gloss=50,sss=.8);sk=s.mat(0x9ab8b8);h_=s.mat(0x1c2430);r=s.mat(0xd8c090);z=P.a*5-P.w*2;y0=(abs(sin(P.ph))*1.6 if P.ph is not None else 0);s.push((0,y0-P.d*2,z),rz(.04*sin(ph(P))))
  s.g('w')
  for l in range(4):[s.box((x,2.2+l*3.6,zz),(3.6,1.7,1.8),(st,s.mat(0x74747e))[(i+l)%3==0],R=ry(a),o=.6,**dict(RK,amp=.5)) for i,(a,x,zz) in enumerate(ring(11,13,l*.28))]
  s.el((0,14.6,0),(12,1.4,12),wt);[s.cap((x*13,12,-3),(x*13,44,-3),1.3,1.2,w) for x in(-1,1)];s.g('rf');[s.tri((-18,42,q*11-3),(18,42,q*11-3),(0,51,-3),w,th=1.4) for q in(-1,1)];s.cap((-13,37,-3),(13,37,-3),1.9,1.9,w,**RB)
  h=A(sin(P.t)*1.4,25-6*P.a+2*P.w-7*P.d,3+9*P.a-5*P.w);s.g('b');s.bez((0,11,0),(0,18,-3),h,6,4.6,sk,k=2);
  for x in(-1,1):e=A(x*(16-7*P.a),17+12*P.w,13+12*P.a);s.g('a%d'%x);s.bez(h+A(x*5,-1,-1),A(x*20,25+4*P.w,3),e,2.1,1.6,sk,k=1);[s.bez(e,e+A(j*1.7,0,3),e+A(j*2.2,-3.4,5.4),.9,.15,sk,k=.5) for j in(-1.2,-.4,.4,1.2)]
  with hd(s,h,P,1.5):H(s,P,'face',sk,None,0x60e0ff,fem=1,brow=0x2a3a48);s.g('mm');s.el((0,1.8,4),(1.7,1.1+P.j*1.8,.9),s.mat(0x0c1420));hairs(s,P,h_,18,12,1.25,7);[strand(s,(x,7,4-abs(x)*.4),P,9,h_,.9,0,1,x) for x in(-3.4,3.4)]
  s.g('bk');b_=A(9+sin(P.t)*2,24-8*P.a,2);s.cap((9,37,-3),b_,.35,.35,r);s.cone(b_-A(0,5.4,0),b_,2.8,3.6,w,o=.4);s.tor(b_-A(0,1.4,0),3.4,.4,s.metal(IRON));s.g('dr');[strand(s,(x,14,zz),P,8+i%3,wt,1.3,x*.1,zz*.1,i) for i,(a,x,zz) in enumerate(ring(8,13.4,.2))];s.pop()
@d('g008','ねずみ王国の投石機','ねずみ百匹が動かす攻城兵器。命令は多数決。',116,0xe0b070,'boss','大投石:t3,2;ねずみ弾:l5;多数決の突撃:d9,3;歯止めはずし:a3.6;百匹総出:W',sig='百匹総出')
def _(s,P):
  w=s.mat(0x9a6c3c,pat=LINES,pf=.3,pa=.5,pc=0x5e3c1c);i=s.metal(0x6a7080);m=s.mat(0x8a7a70);p=s.mat(0xe8a8a0);r=s.mat(0xc83c3c);g=s.metal(GOLD);t=(P.ph or 0)+P.a;y0=(abs(sin(P.ph))*.8 if P.ph is not None else 0)-P.d*4
  s.push((0,y0,P.a*5-P.w*3),rx(-.05*P.w+.06*P.a));[(s.g('w%d%d'%(x,z)),s.tor((x*12,6,z),4.8,1.2,w,R=rz(pi/2)),[s.cap((x*12,6,z),(x*12,6+u*4.6,z+v*4.6),.6,.5,w) for a,u,v in ring(6,1,t)],s.el((x*12.6,6,z),1.6,i)) for x in(-1,1) for z in(-10,10)];s.g('f');[s.box((x*8,8,0),(1.5,1.7,16),w,o=.3) for x in(-1,1)];[s.box((0,8,z),(9,1.3,1.4),w,o=.3) for z in(-13,-4,5,13)];[s.cap((x*8,8,q),(x*8,27,-1),1.3,1.1,w) for x in(-1,1) for q in(-9,8)];s.cap((-9.4,27,-1),(9.4,27,-1),1.6,1.6,i)
  a=.35+.45*P.w-2.*P.a+.04*sin(P.t);s.push((0,27,-1),rx(-a));s.g('ar');s.cap((0,-1,11),(0,1,-21),1.7,1.2,w);s.box((0,-5,11),(5,5,4),i,o=.6);s.g('sp');s.el((0,2,-22),(4.6,2.6,4.6),w);not P.a and s.el((0,5,-22),4.4,s.mat(0x8a8488),**RK);s.pop()
  def rat(c,yaw,k=.7,q=0,hat=0):
    s.push(c,ry(yaw),k);s.g('r%d'%q);b=abs(sin(P.t*2+q))*1.;s.el((0,4+b,0),(3.4,4.2,3.4),m,k=1);s.el((0,9+b,1.4),(3,2.8,3.2),m,k=1);s.cone((0,8.6+b,3),(0,8+b,7),1.7,.4,m,k=1);s.el((0,8+b,7.2),.6,p);[s.el((x*3,11.6+b,0),(2,2,.6),p) for x in(-1,1)];eyes(s,1.5,9.8+b,3.6,.7,0,'dot');s.bez((0,2,-3),(3,1,-7),(5+sin(P.t+q),4,-8),.5,.2,p);[s.cap((x*2.6,5+b,1),(x*4,8+b+(2*sin(P.t*2+q)),4),.8,.6,m) for x in(-1,1)]
    if hat:s.cone((0,11+b,0),(0,13+b,0),2.2,2.6,g);[s.cone((sin(a_)*2.4,13+b,cos(a_)*2.4),(sin(a_)*3,16+b,cos(a_)*3),.6,.08,g) for a_,_,_ in ring(5)]
    s.pop()
  rat((0,9.4,11),.4,1.15,1,1);rat((-6,9.4,4),.2,.8,2);rat((6,9.4,3),.7,.8,3);rat((9,9.4,-7),1.2,.75,4);rat((-3,28.6,-1),.4,.6,5);s.g('bn');s.cap((-8,27,-1),(-8,43,-1),.6,.5,w);s.tri((-8,43,-1),(-8,35,-1),(-8+sin(P.t),40,-11),r,th=.5,**CL);s.pop()
@d('g009','燭台千本の夜会長','ろうそくの火が一本消えるごとに、招待客もひとり消える。',118,0xffc870,'boss','火のワルツ:B20,2,s!burn;ろう足のステップ:d7,1.8+c3.4,2.6;消灯:a4!curse;燭台なぎ:c5,2.4!burn;千本目の灯:t2.6,4!burn',sig='千本目の灯')
def _(s,P):
  g=s.metal(0xc89838);w=s.mat(0xf4e8cc,sss=.6);d2=s.mat(0x4a1c34);t=P.t;b=bip(s,P,leg=12,tor=20,sw=8.6,hip=5,lt=2,style='cast',al=20,hunch=.02);gown(b,d2,g,14,s.mat(0x7a2c48),0,dict(CL,amp=1.),1);tors(b,'spin',g,None);arms(b,'stick',g,g)
  s.g('cn')
  def can(p,h=3.6,k=1.):s.cone(p,A(*p)+A(0,1,0),1.4*k,2.4*k,g);s.cap(A(*p)+A(0,1,0),A(*p)+A(0,1+h,0),1.1*k,1*k,w);f=A(*p)+A(0,h+3.2*k,0);s.el(f+A(sin(t*2+p[0])*.2,0,0),(1.*k,2.1*k,1.*k),s.glow(0xffc850));s.el(f-A(0,.5*k,0),(1.3*k,1.5*k,1.3*k),s.mat(0xff8a30,emi=.7))
  for r,y,n,o in((12,2.4,9,0),(9.4,9,7,.3)):[can((x,y,z+b.z*(.3+y*.02)),2.6+(i%3),.9) for i,(a,x,z) in enumerate(ring(n,r,o))]
  for x in(-1,1):[(s.bez(b.T((x*7,18-j*3,-1)),b.T((x*(14+j*2),14-j*5,0)),b.T((x*(17-j),22-j*8+sin(t+j)*.6,2+4*P.a)),1.1,.9,g),can(b.T((x*(17-j),22-j*8+sin(t+j)*.6,2+4*P.a)),4,1.1)) for j in(0,1)]
  for h in(b.hR,b.hL):can(A(*h)+A(0,1,0),5,1.3)
  with b.head(1.3):H(s,P,'mask',s.mat(0xf8f0e0),g,0xff8030,st=1);s.g('hd2');s.el((0,5,-2),(5,6,4.4),d2,**CL);s.g('cn');s.tor((0,10,-1),6,.7,g);[can((x,10,z-1),4+2*(i%2),1.) for i,(a,x,z) in enumerate(ring(7,6))]
@d('g010','鉄仮面の獄長ガレオン','牢という牢の鍵を体に打ちこみ、囚人を背負って出航した獄船長。',134,0xff9050,'boss','獄門斬り:c5.2,2.8!bleed;錨の判決:r6.4+a3;砲門いっせい:s9,.2!burn;絞首の縄:q9!slow;最後の出航:d12,3.2+v5',sig='最後の出航')
def _(s,P):
  i=s.metal(0x5a6078);g=s.metal(GOLD);c=s.mat(0x7a2434);k=s.mat(0x241c28);w=s.mat(0x6a4426,pat=LINES,pf=.25,pa=.5,pc=0x3c2212);sl=s.mat(0xd8c8a8,pat=SPOTS,pf=.1,pa=.5,pc=0x8a7450);b=bip(s,P,leg=14,tor=22,sw=13.4,hip=6.6,lt=3.5,style='slash',al=24,hunch=.1);legs(b,'plate',i,k);tors(b,'slab',i,None,PL);arms(b,'plate',i,k)
  with b.torso():
    s.g('ct');[s.tri((x*5,3,7),(x*13,3,2),(x*11+sin(P.t),-15,-4),c,th=1,**CL) for x in(-1,1)];s.g('bl');s.tor((0,2,0),9.4,1.6,w);s.box((0,2,9),(3,2.4,.8),g,o=.4);s.g('kh');s.el((0,13,8),(3,3,1),g);s.el((0,13.4,8.8),1.1,s.glow(0xff8030));s.cone((0,13,8.9),(0,10.6,8.9),.5,1,s.glow(0xff8030))
    [(s.g('sh%d'%x),s.cone((x*15,20,0),(x*18,15,0),5.6,7,i,o=1),[s.cone((x*(16+j),22-j*2,(j-1)*4),(x*(20+j),26-j*2,(j-1)*5),1.2,.1,g) for j in range(3)]) for x in(-1,1)]
    s.g('hu');s.bez((-11,2,-10),(0,-8,-15),(11,2,-10),5,5,w,bul=.6,k=1);s.box((0,8,-11),(11,6,3),w,o=.8);[s.cone((x*4.6,8,-12) if 0 else (x*12,9-j*5,-9),(x*17,9-j*5,-8),1.7,2,i,o=.3) for x in(-1,1) for j in(0,1)];s.cap((0,8,-11),(0,42,-13),1.2,.9,w);s.cap((-13,36,-13),(13,36,-13),.8,.8,w);s.g('sl');f=2*sin(P.t);[s.tri(a,b_,c_,sl,th=.6,**CL) for a,b_,c_ in(((-12,36,-13),(12,36,-13),(-13,19,-15+f)),((12,36,-13),(-13,19,-15+f),(13,19,-15+f)))];s.g('fl');s.tri((0,46,-13),(0,41,-13),(f,44,-22),c,th=.5)
  with b.head(1.4):H(s,P,'mask',i,g,0xff8030,st=2);s.g('b2');s.el((0,4.6,-1.6),(5,5.4,4.4),i);s.g('ht');s.push((0,9,-.6),rx(-.1));s.bez((-10,1,0),(0,8,1),(10,1,0),1.6,1.6,k,bul=1.8);s.box((0,1.6,0),(8,2,3.6),k,o=1.4);s.cap((-9,1.8,3),(9,1.8,3),.6,.6,g);tuft(s,(5,4,0),(.5,1,-.6),10,1.7,s.mat(0xe04040),6);s.pop()
  h,dv=b.hR,n_(b.dR);s.g('sw')
  with W(s,h,dv):s.cap((0,-4,0),(0,3,0),1.2,1.2,k);s.bez((0,-3,1),(0,0,5),(0,4,1),.8,.8,g);s.bez((0,3,0),(0,16,-4),(0,29,4),2.8,.3,s.metal(0xc0c8dc),bul=.8)
  chain(s,b.hL,b.hL+A(-2,-12,4),i,6,0,1.2);tool(s,'anchor',b.hL+A(-2,-13,4),(0,-1,.2),i,k=.75,L_=13)
@d('g011','沈黙の大噴水姫','水の歌を失った噴水の女神像。奪った声で歌う。',118,0x80e0ff,'boss','水柱の輪:R8,1;声うばい:h3!curse;翼水なぎ:c5,3;浸水:p5,slow;うたう大噴水:v6',sig='うたう大噴水')
def _(s,P):
  st=s.mat(0xd0d4e0,spec=.5,pat=VEIN,pf=.1,pa=.4,pc=0x8a9ab8);w=s.mat(0x50b8f8,spec=1.6,gloss=50,sss=.8,hi=0xffffff);g=s.metal(GOLD);t=P.t;b=bip(s,P,leg=13,tor=17,sw=7.4,hip=5,lt=1.9,style='cast',al=18,hunch=0);s.g('bs');z=b.z*.2;s.cone((0,0,z),(0,5,z),13,18,st,o=1);s.tor((0,5,z),17.4,1.6,st);s.el((0,5.4,z),(16,1.2,16),w);[s.el((x,3.6,zz+z),(1.6,1.9,1.6),g) for a,x,zz in ring(8,16.6)]
  s.g('gw');s.cone((0,5,b.z*.3),b.T((0,3,0)),9.4,4.4,st,k=1.5,o=1,**dict(CL,amp=.7));tors(b,'vee',st);arms(b,'tube',st)
  with b.torso():s.g('dr');s.bez((-7,17,2),(0,8,8),(6,2,5),2,1.6,st,**CL)
  for x in(-1,1):s.g('w%d'%x);[s.bez(b.T((x*4,14,-4)),b.T((x*(12+j*2),30-j*5+4*P.w+sin(t+j),-7)),b.T((x*(21-j*2+3*P.a),24-j*9+5*P.w+sin(t+j)*2,-9+9*P.a)),2.2,.7,w,k=1.2,bul=.8) for j in range(4)]
  s.g('j')
  for h in(b.hR,b.hL):s.bez(h,A(*h)+A(0,9,2),A(*h)+A(0,-9-4*P.a,8+3*P.a),1.6,1.5,w,k=1)
  with b.head(1.25):H(s,P,'face',st,None,0x40a0f0,fem=1,brow=0x8a9ab8);hairs(s,P,st,14,9,1.2,5);cap_(s,'crown',g,s.mat(0x40a0ff,spec=1.5),8.6);s.g('jt');[s.bez((0,12,0),(x*4,20+2*P.w,zz*4),(x*8,8,zz*8),1.1,.9,w,k=.8) for a,x,zz in ring(6)]
@d('g012','錆びた水門の双璧','左右の扉がそれぞれ別の心をもつ。息が合うと水が止まる。',118,0x90b8c0,'boss','双璧うち:c3.6,3.4+c3.6,3.4;水門びらき:b13!slow;鉄砲水の壁:W!slow;歯車止め:a3.6;水圧のとどめ:q9+a4',sig='水圧のとどめ')
def _(s,P):
  i=s.metal(0x5a7a80,pat=SPOTS,pf=.2,pa=.7,pc=0x8a4a2c);r=s.metal(0xa8583a);g=s.metal(BRASS);w=s.mat(0x50b0f0,spec=1.5,gloss=46,sss=.8);st=s.mat(0x7a8088);o=7+1.2*sin(P.t)+7*P.w-6*P.a
  for x in(-1,1):
    t=P.ph;q=(t or 0)+(x>0)*pi;y=max(0,cos(q))*2.4 if t is not None else P.br*.3*x;zz=(sin(q)*3 if t is not None else 0)+P.a*8-P.w*3
    s.push((x*(9+o*.6),y-P.d*2,zz+x*1.4),ry(-x*.12)@rz(-x*P.d*.5));s.g('l%d'%x);[s.box((q2*4,1.8,1),(3,2,4),st,o=.8,**RK) for q2 in(-1,1)];s.g('d%d'%x);s.box((0,21,0),(8.4,18,2.4),i,o=.8);[s.box((0,yy,2.8),(8.6,1.1,.8),r,o=.3) for yy in(8,21,34)];[s.el((q2*7,yy,3.8),.9,g) for q2 in(-1,0,1) for yy in(8,21,34)];s.cap((-7,9.4,2.6),(7,19.6,2.6),.9,.9,r)
    s.push((0,27.4,2.4),ry(.24));eyes(s,3,0,1.6,1.8,(0x80f0ff if x<0 else 0xffb060),('sad' if x<0 else 'mad'),.1);mouth(s,-4,1.6,3.2,P,5,h=1.4);s.pop();gear(s,(x*2,41,0),6,g,(P.t+P.a*4)*x,rx(pi/2),10,1.2,'g%d'%x);s.g('a%d'%x);e=A(x*(15-9*P.a),20+13*P.w,9+9*P.a);s.bez((x*8.4,26,0),(x*17,24,2),e,2.6,2.2,r,k=.6);s.box(e,(3.4,3.4,3.4),i,o=1);s.pop()
  s.g('wt');[s.bez((u*o*.35,34-abs(u)*4,P.a*6-2),(u*o*.4,16,P.a*6),(u*(o*.6+2),1,P.a*7+5),2.4,3,w,k=2) for u in(-1,-.3,.3,1)];s.el((0,1,6+P.a*6),(o*.9+3,1.6,9),w,k=2)
@d('g013','潮だまりの市場女王','貝も魚も人も、同じ台にならべて値をつける。',116,0xff9a80,'boss','値切り包丁:c4.4,2!bleed+c4.4,2!bleed;氷ばらまき:s8,.24!slow;たこ壺なげ:l4;大漁びき:q8;本日の目玉:t2.8,4',sig='本日の目玉')
def _(s,P):
  sk=s.mat(0xd87868,spec=.7);ap=s.mat(0xf4f0e4);bl=s.mat(0x2c6a9a,pat=CHECK,pf=.18,pa=.5,pc=0xe8f0f8);g=s.metal(GOLD);w=s.mat(WOOD,pat=LINES,pf=.3,pa=.5,pc=0x3e2814);ic=s.mat(0xc8ecff,spec=1.7,sss=.7);b=bip(s,P,leg=10,tor=20,sw=11,hip=6,lt=2.8,style='slash',al=20,hunch=.05);gown(b,bl,None,14,ap,0,CL,1);tors(b,'belly',bl,ap,CL);arms(b,'tube',sk)
  with b.torso():
    s.push((0,21,-10),rx(-.1));s.g('st');s.box((0,-14,-2),(17,2,6),w,o=.4);s.el((0,-11.6,-1),(16,2,6),ic,**RK);[s.cap((x*16,-14,-7),(x*16,13,-7),.9,.9,w) for x in(-1,1)];[s.cap((x*16,-14,3),(x*16,9,3),.9,.9,w) for x in(-1,1)];[(s.g('aw%d'%(j%2)),s.tri((-17+j*4.25,14,-8),(-17+(j+1)*4.25,14,-8),(-17+j*4.25,8,7),s.mat((0xe04848,0xf8f0e4)[j%2]),th=.8,**CL),s.tri((-17+(j+1)*4.25,14,-8),(-17+j*4.25,8,7),(-17+(j+1)*4.25,8,7),s.mat((0xe04848,0xf8f0e4)[j%2]),th=.8,**CL)) for j in range(8)]
    [(s.g('f%d'%j),s.el((x,-8.6,-1),(1.5,2,4.6),s.mat(c,spec=1),**SC_),s.tri((x,-8.6,-5),(x+2,-6,-8),(x-2,-6,-8),s.mat(c),th=.5),s.el((x+1.4,-7.4,2.4),.6,s.mat(DARK))) for j,(x,c) in enumerate(((-13,0x5a9ad8),(-9,0xf08a60),(9.4,0xa0b8c8),(13.4,0xe0c050)))];s.pop()
  for x in(-1,1):s.g('tt%d'%x);[s.bez(b.T((x*8,3-j*2,2)),b.T((x*(15+j*2),-3-j,6)),b.T((x*(19-j*2)+sin(P.t+j)*1.4,5+j*2+7*P.w,12+6*P.a)),2.2,.4,sk,k=1) for j in(0,1)]
  with b.head(1.45):s.g('h');s.el((0,4,0),(5,4.8,4.6),sk,k=1);s.el((0,10.4,-2.4),(5.6,6.4,6),sk,k=2);eyes(s,2.2,5,4,1.5,0xffe060,'slit');s.g('lp');s.el((0,1.6,4.6),(1.9,.8+P.j,.8),s.mat(0xb02848));s.g('tn');s.tor((0,7,-.6),5,1.2,s.mat(0x2c6a9a),R=rx(-.2),**CL);[s.tor((x*5,2,0),1.3,.4,g,R=rx(pi/2)) for x in(-1,1)]
  s.g('kn')
  with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,3,0),1.2,1.2,w);s.box((0,12,1.6),(.6,9.4,4.4),s.metal(0xc8d4e4),o=.6);s.cone((0,20,-1),(0,27,0),2.4,.1,s.metal(0xc8d4e4))
@d('g014','難破船のうわばみ','船を丸呑みにした大蛇。いまは船のほうが頭になっている。',126,0x80d0b0,'boss','船首がみ:r6.6;帆柱なぎ:c5.4,3;積み荷はき:l6;うねり突き:d11,2.8;渦巻く難所:q10+a4',sig='渦巻く難所')
def _(s,P):
  m=s.mat(0x2c7a68,pat=STRIPE,pf=.2,pa=.5,pc=0xd8c070,spec=.7);w=s.mat(0x7a4e2c,pat=LINES,pf=.3,pa=.6,pc=0x42260e);g=s.metal(GOLD);sl=s.mat(0xd8d0b0);p=snake(P,12,5.6,6.4,26,5.4,1.6,-3);rope(s,p,6.4,m,None,.75,D=SC_)
  h=p[0]+A(0,2,3);s.push(h,ry(.32*(1-.5*P.a))@rx(.12*P.w-.05-.1*P.a+.3*P.d));k=P.j
  for q,rr in((1,-.1-k*.32),(-1,.06+k*.4)):
    s.push((0,q*1.4,-5),rx(rr));s.g('h%d'%q)
    if q>0:
      for i in range(8):u=i/7;z=-3+u*24;r=8*(1-max(0,u-.35)**2*2.);s.el((0,3.4+u*2,z),(r,4.4-u*1.4,3.2),w,k=1);
      s.box((0,7.6,5),(6.4,.9,9),w,o=.4);s.bez((0,6,20),(0,8,25),(0,13,25),1.6,.4,g);[s.cone((x*(6.6-j*1.1),1,7+j*3.4),(x*(6.2-j*1.1),-4,8+j*3.4),1.1,.1,s.mat(BONE)) for x in(-1,1) for j in range(4)];s.g('ms');s.cap((0,8,3),(0,33,-1),1.1,.8,w);s.cap((-10,26,0),(10,26,0),.7,.7,w);f=sin(P.t)*2;s.tri((-9.4,26,0),(9.4,26,0),(-8,14,-3+f),sl,th=.5,**CL);s.tri((-4,14,-3+f),(9.4,26,0),(9,17,-3+f),sl,th=.5,**CL);eyes(s,6.6,5.4,9,2.2,0xffd040,'slit',.9)
    else:
      for i in range(7):u=i/6;z=-2+u*19;r=7*(1-max(0,u-.35)**2*2.);s.el((0,-1,z),(r,2.4,3),m,k=1)
      [s.cone((x*(5.4-j),0,7+j*3.4),(x*(5.2-j),4.4,8+j*3.4),1,.1,s.mat(BONE)) for x in(-1,1) for j in range(3)];s.bez((0,1,4),(0,1,13),(sin(P.t)*3,-1+2*k,20+5*k),1.2,.5,s.mat(0xe05070))
    s.pop()
  s.pop()
@d('g015','海底郵便局のたこ局長','八本の手で八通の手紙を書き、七通に毒を塗る。',116,0xffb0a0,'boss','消印うち:t1.6,4;封筒手裏剣:s8,.2;吸盤ぎめ:q7!slow;赤いポスト砲:b13!burn;料金不足:B20,2!curse',sig='料金不足')
def _(s,P):
  m=s.mat(0xc84a4a,spec=.8,gloss=24);n=s.mat(0xf4c8b8);k=s.mat(0x24305a);g=s.metal(GOLD);w=s.mat(0xfaf4e4);t=ph(P);y=17+P.br*.5-P.d*10;z=P.a*6-P.w*3
  for i,(a,x,zz) in enumerate(ring(8,1,pi/8)):
    q=t+i*pi*.75;f=A(x*17,1+max(0,sin(q))*(3 if P.ph is not None else .6),zz*15+(sin(q+1)*3 if P.ph is not None else 0));
    if zz>.5:f=f+A(0,13,-2)*P.w+A(-x*5,5,12)*P.a
    if i in(1,6,3):f=A(x*19,16+sin(P.t+i)*2+8*P.w,zz*9+8+8*P.a)
    kn=A(x*15,y-3,zz*13+z*.5);s.g('t%d'%i);s.bez((x*5,y-3,zz*5+z),kn,f,3.2,1.2,m,k=1.6);[s.el(lerp(kn,f,u)+A(0,-1.3,0) if 0 else lerp(lerp((x*5,y-3,zz*5+z),kn,u),lerp(kn,f,u),u)+A(x*.6,-1.8,zz*.6),1-.4*u,n) for u in(.45,.6,.75,.9)]
    if i in(1,6,3):s.g('e%d'%i);s.push(f+A(0,1.6,1.4),ry(.4)@rx(-.3)@rz(.1*sin(P.t+i)));s.box((0,0,0),(3.8,2.6,.35),w,o=.1);s.el((0,0,.5),1,s.mat(0xd83c44));s.pop()
  s.push((0,y,z),rx(.16*P.a-.2*P.w));s.g('b');s.el((0,1,0),(8.4,6,7.4),m,k=2);s.g('ct');s.cone((0,-2,0),(0,8,0),8.6,6.4,k,k=1,o=.6,**CL);[s.el((0,j*2.6,7.8-j*.5),.8,g) for j in range(3)];[s.tri((0,8,6),(x*5,10,5),(x*3,4,7),w,th=.6) for x in(-1,1)]
  with hd(s,(0,8,0),P,1.35):s.g('h');s.el((0,4,0),(5.4,4.8,5),m,k=1);s.el((0,12,-3),(7.4,8,8),m,k=2.4,**dict(WA,amp=.4));eyes(s,2.6,5,4.2,1.9,0xffe070,'slit');s.el((0,1.4,4.8),(1.8,1+P.j,1.2),s.mat(0xa03038));s.g('cp');s.push((0,18,-3),rx(-.12));s.cone((0,-1,0),(0,3,0),6.4,7.2,k,o=.5);s.cone((0,-1,2.6),(0,-1.6,7),6,5.4,s.mat(DARK),o=.2);s.tor((0,-.4,0),6.5,.8,s.mat(0xd83c44));s.el((0,1.4,6.8),(1.6,1.6,.7),g);s.pop();[s.bez((x*1,2.8,5),(x*4,3,6),(x*7,5,4),.8,.12,w) for x in(-1,1)]
  s.pop()
@d('g016','満潮の巨人タイダル','満ち引きを命令できる巨人。ただし月には頭が上がらない。',130,0x60a8ff,'boss','満潮の拳:t3,2!slow;引き潮:q10;波なぎ:c5.4,3.2;高波:W!slow;月への土下座:j4+v5',sig='月への土下座')
def _(s,P):
  w=s.mat(0x3a90e8,spec=1.6,gloss=50,sss=.8,hi=0xffffff,pat=GRAD,pf=0);f=s.mat(0xe8f8ff,sss=.7);r=s.mat(0x5a6078);g=s.metal(GOLD);co=s.mat(0xf08a70);b=bip(s,P,leg=14,tor=23,sw=14,hip=7,lt=4.4,style='smash',al=25,hunch=.14);t=P.t;D=dict(disp=NOISE,amp=.6,f=.3)
  s.g('b');[(s.cone(f_+A(0,0,0),h,5.4,4.4,w,k=2,o=1,**D),s.el(f_+A(0,1,1),(6.4,2,7),f,k=1)) for x,h,k,f_ in b.legs];s.el(b.T((0,5,0)),(11,9,9),w,k=3,**D);s.el(b.T((0,17,0)),(15,8.4,9.4),w,k=3,**D)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.bez(sh,el,h,5.4,4.6,w,k=2,**D);s.el(h,(6,5.6,6),w,k=1.4,**D);[s.bez(h+A(sin(a)*5,1,cos(a)*5),h+A(sin(a)*8,4,cos(a)*8),h+A(sin(a+.6)*8,0+sin(t+a),cos(a+.6)*8),1.7,.4,f,k=.8) for a,_,_ in ring(6)]
  with b.torso():
    s.g('fm');[s.bez((x*9,22,0),(x*16,28+sin(t+x),-2),(x*19,21,3),3,.5,f,k=1) for x in(-1,1)];s.g('rk');[s.el((x*13,22,-2),(4.4,3,4.4),r,k=.8,**RK) for x in(-1,1)];[s.bez((x*13,24,-2),(x*(15+j*2),29,-3+j*2),(x*(14+j*3),33-j*2,-4+j*3),1,.4,co) for x in(-1,1) for j in(-1,0,1)];s.g('sp');s.box((0,9,8),(3,4,1),s.mat(0x7a5030),o=.3,R=rz(.3));s.cap((0,9,8),(6,17,8),.6,.5,s.mat(0x7a5030));s.tor((0,16,7),6.4,.7,g,R=rx(.6));s.push((0,10.4,11),I3);s.el((0,0,0),2.2,s.mat(0xffe8a0,emi=.4));s.pop()
  with b.head(1.5):s.g('h');s.el((0,4,0),(5,5.2,5),w,k=1,**D);eyes(s,2.2,5,4.6,1.4,0xfff0a0,'mad');s.el((0,1.6,4.8),(2.6,.8+P.j*1.6,1),s.mat(0x103060));s.g('hr');[s.bez((sin(a)*3,8,cos(a)*3-1),(sin(a)*7,13+sin(t+a*2),cos(a)*6-2),(sin(a)*9,8+2*sin(t+a*2),cos(a)*7-5),2.4,.3,f,k=1.2) for a in np.linspace(1.6,4.7,8)];s.bez((0,8,3),(0,15,3),(0,14,9),2.6,.4,f,k=1);s.g('bd');[s.bez((x,1,4),(x*1.4,-5,6),(x*.8+sin(t+x),-11+abs(x),5),2,.3,f,k=1) for x in(-3,-1,1,3)]
@d('g017','竜宮の借金取り亀','玉手箱の利息を、三百年ぶん取り立てに来た。',120,0x90d890,'boss','取り立て台帳:s7,.24;甲羅金庫プレス:j3.4;玉手箱の煙:p5,curse;杖つき三回:v3+v3+v3;三百年の利息:B22,3!slow',sig='三百年の利息')
def _(s,P):
  m=s.mat(0x5a8a5a);sh=s.mat(0x8a6a3a);g=s.metal(GOLD);bn=s.mat(0xe8e0b0);k=s.mat(0x2c2434);r=s.mat(0xb83a4a);w=s.mat(0xf4f0e8);b=bip(s,P,leg=8,tor=20,sw=9.4,hip=6,lt=3.2,style='staff',al=16,hunch=.24);legs(b,'fur' if 0 else 'scale',m,bn);tors(b,'belly',k,s.mat(0x4a3a54),CL);arms(b,'sleeve',k,m)
  with b.torso():
    s.g('sh');s.push((0,13,-8),rx(-.25));s.el((0,0,-1),(16,17,9.4),sh,k=1,**dict(PL,amp=.8,f=.22));s.tor((0,0,1),15.4,1.9,s.mat(0xc8a858),R=rx(pi/2));[s.cone((x,y,-8),(x*1.2,y*1.2,-14),2,.2,g) for x,y in((0,0),(7,6),(-7,6),(7,-6),(-7,-6),(0,11),(0,-11))];s.pop();s.g('gc');s.bez((-4,14,7),(0,8,10),(5,12,8),.6,.6,g);s.tri((-3,18,6),(3,18,6),(0,9,8),w,th=.8);s.tri((-1,17,7),(1,17,7),(0,8,9),r,th=.8)
  s.g('nk');s.bez(b.T((0,17,2)),b.hc+A(0,-1,7),b.hc+A(0,5-3*P.a,6+6*P.a),4,3.2,m,k=1.4,**SC_)
  with hd(s,b.hc+A(0,3.4-3*P.a,7+6*P.a),P,1.35):H(s,P,'tort',m,bn,0xffc040,D=SC_);s.g('gl');[s.tor((x*2.5,4.6,4.4),1.7,.35,g,R=ry(x*.4)@rx(pi/2)) for x in(-1,1)];s.g('bd');[s.bez((x,.4,5),(x*1.4,-4,6),(x*.8,-10+abs(x),4.4),1.2,.2,w,k=.6) for x in(-2,0,2)];cap_(s,'top',k,r,6.6)
  h=b.hR;s.g('cn');s.cap(h-A(0,h[1]-1,0),h+A(0,8,0),1.2,1.1,s.mat(WOOD));s.el(h+A(0,10,0),2.4,g)
  s.g('bx');c=A(*b.hL)+A(-1,1,3);s.push(c,ry(.5));s.box((0,0,0),(5,3.4,3.8),s.mat(0x1c1420,spec=1.2),o=.5);s.push((0,3.4,-3.6),rx(-.5-.4*P.a-.1*sin(P.t)));s.box((0,.8,3.6),(5.2,1.2,4),s.mat(0x1c1420,spec=1.2),o=.5);s.pop();s.cap((-5,0,3.9),(5,0,3.9),.7,.7,r);[s.el((sin(P.t+j*2)*3,6+j*3+3*P.a,1),2.2+.5*j,s.mat(0xd8c8f0,sss=1.),k=1) for j in range(3)];s.pop()
@d('g018','深海の釣鐘潜水長','中にいるのは誰か。のぞき窓からは、こちらの顔しか見えない。',118,0xffd070,'boss','鐘ごと落下:j3.6;ホース鞭:c5.4,2;泡魚雷:s4,.34;深度千の圧:q8+a3.6;潜水病:B20,2!poison',sig='潜水病')
def _(s,P):
  g=s.metal(0xb8863c,pat=SPOTS,pf=.16,pa=.6,pc=0x3a7a68);g2=s.metal(0xe0b860);i=s.metal(0x5a6a78);gl=s.mat(0x90f0ff,emi=.35,spec=2,gloss=60);k=s.mat(0x2a2a34);t=P.t
  with walk(s,P,4,13,9,i,g2,2.4,'pipe',R0=9,o=pi/4,lean=.7):
    s.g('b');s.cone((0,-1,0),(0,17,0),14.6,11.4,g,o=1.4,k=1);s.el((0,18,0),(11.6,8.4,11.6),g,k=1);s.tor((0,0,0),14.6,1.7,g2);s.tor((0,15,0),12,1,g2);[s.el((x,0,z),1.1,i) for a,x,z in ring(14,15.6)];s.g('tp');s.cone((0,25,0),(0,29,0),4,3.4,g2,o=.4);s.tor((0,31.6,0),2.6,.8,i,R=rx(pi/2));chain(s,(0,33,0),(0,46,-3),i,7,0,1.5)
    s.push((0,0,0),ry(.36));s.g('w');s.tor((0,10,12.6),5.4,1.4,g2,R=rx(pi/2));s.el((0,10,11.6),(5,5,2),gl);s.g('ey');s.el((0,10+.4*sin(t),13),(3.4,4,1),k);eyes(s,1.5,10.6,13.8,1.2,0xffffff,'hole',.1);[s.el((x*1.5,10.6,14),.6,s.glow(0xff6040)) for x in(-1,1)];s.pop();[(s.g('sw%d'%x),s.tor((x*12.4,9,4),3,.9,g2,R=rz(pi/2)),s.el((x*12,9,4),(1.6,2.8,2.8),gl)) for x in(-1,1)]
    for x in(-1,1):
      e=A(x*(21-10*P.a),7+14*P.w,11+12*P.a);s.g('a%d'%x);n=9;pt=[(1-u)**2*A(x*13,14,-1)+2*u*(1-u)*A(x*25,16,3)+u*u*e for u in np.linspace(0,1,n)];[s.tor(pt[j],2.6,1.1,(k,i)[j%2],R=basis(n_(pt[j+1]-pt[j]))) for j in range(n-1)];s.g('c%d'%x);s.el(e,3.2,g2);[s.bez(e,e+A(q*4,0,4),e+A(q*(.6+1.6*P.w),0,9),1.9,.4,g2) for q in(-1,1)]
    [(s.g('bb%d'%j),s.el((sin(t+j*1.7)*9,34+j*3,4+cos(t+j)*5),1.9-j*.25,s.mat(0xb0f0ff,spec=2,sss=1.))) for j in range(4)]
@d('g019','溺れた都の測量巨塔','沈んだ都の塔が足を得て、陸との境を測りなおしている。',126,0x90b0d0,'boss','塔のひと踏み:v5;尖塔おとし:t2.6,4;境界線:x8!slow;窓あかり乱射:s10,.2;都ごと傾ぐ:a5+W',sig='都ごと傾ぐ')
def _(s,P):
  st=s.mat(0xa8b0c0,pat=LINES,pf=.28,pa=.4,pc=0x6a7690);r=s.mat(0x2c6a80,pat=VSTR,pf=.6,pa=.5,pc=0x184050);g=s.metal(GOLD);wd=s.glow(0xffe090);sw=s.mat(0x4a8a5a);w=s.mat(0x50a8e0,spec=1.5,sss=.8);k=s.mat(0x182030)
  with walk(s,P,3,15,15,st,s.mat(0x8a90a0),2.6,'stilt' if 0 else 'claw',R0=8,o=pi/3,up=.45,lean=.6):
    s.push((0,0,0),ry(.1)@rz(.03*sin(P.t)));s.g('b');s.cone((0,-4,0),(0,2,0),7,13,st,k=1,o=1);s.cone((0,2,0),(0,16,0),10.4,9.4,st,o=.6);s.tor((0,2,0),12.6,1.3,g);s.tor((0,16,0),10,1.1,g);[(s.push((x,8,z),ry(a)),s.box((0,0,0),(1.7,3.2,.8),k,o=.6),s.box((0,-.4,.5),(1.2,2.4,.5),wd,o=.4),s.pop()) for a,x,z in ring(8,10)]
    for j,(x,z,h,rr) in enumerate(((0,-1,20,5.6),(-9,2,11,3.6),(9,1,13,3.8),(4,8,7,2.8))):s.g('t%d'%j);s.cone((x,15,z),(x,15+h,z),rr,rr*.92,st,o=.4);s.cone((x,15+h,z),(x,15+h+rr*2.4,z),rr*1.35,.1,r,o=.2);s.el((x,15.6+h+rr*2.4,z),.9,g);s.push((x,15+h*.62,z),ry(.35));s.box((0,0,rr*.95),(rr*.28,rr*.45,.6),wd,o=.3);s.pop()
    s.push((0,29,-1),ry(.35));s.g('ck');s.tor((0,0,5.4),3.4,.6,g,R=rx(pi/2));s.pop();s.push((0,25,-1),ry(.35));eyes(s,2.2,3,5.4,1.4,0x60e0ff,'mad',.1);mouth(s,-1.4,5.6,2.6,P,5);s.pop();[strand(s,(x,2,z),P,10+i%3*2,sw,1.5,x*.1,z*.1,i) for i,(a,x,z) in enumerate(ring(7,12.6,.3))];s.g('wt');[s.bez((x,2,z),(x*1.2,-3,z*1.2),(x*1.1,-9,z*1.1),1.4,.4,w) for a,x,z in ring(4,11,.9)]
    for x in(-1,1):e=A(x*(23-9*P.a),9+13*P.w,8+12*P.a);s.g('a%d'%x);s.bez((x*10,12,0),(x*21,16,0),e,2.4,2,st,k=1);s.g('dv%d'%x);v=n_(A(0,-1+1.2*P.a+.6*P.w,.4+P.a));[s.cone(e,e+v*13+A(q*3.4,0,0),1.1,.1,g) for q in(-1,1)];s.el(e,2.6,g)
    s.pop()
@d('g020','深き神殿の主 オオワダツミ','水没した神殿そのものを冠にいただく、海の総代。',142,0x60d8ff,'boss','大渦の裁き:q11+a4.4;三叉の海割り:r7.6+y4;潮の玉座:R10,1.2;珊瑚の檻:p5,slow;海鳴り:v7;わだつみの帰還:W!slow',sig='わだつみの帰還')
def _(s,P):
  m=s.mat(0x2c6a90,spec=.8,gloss=26,pat=GRAD,pf=0);b_=s.mat(0xc8e8e0,spec=.6);g=s.metal(0xe0b848);f=s.mat(0x60e0d8,sss=.7);st=s.mat(0xe0e0d8);co=s.mat(0xf07a78);p_=s.mat(0xf8f0ff,spec=1.6,sss=.6);t=ph(P);b=bip(s,P,leg=16,tor=22,sw=13,hip=7,lt=3.4,style='thrust',al=24,hunch=.08)
  # 下半身 = うねる海竜の尾
  tl=[b.T((0,2,0)),A(sin(t)*2,12-P.d*5,b.z*.5-3),A(9+sin(t)*2,5,1),A(4,3.6,12),A(-11,3.6,10),A(-16+sin(t)*2,4,-3),A(-9,6+sin(t)*2,-15),A(3+sin(t)*3,13+sin(t)*2,-19)];s.g('tl');[s.bez(lerp(tl[j],tl[j+1],0),(tl[j]+tl[j+1])/2,tl[j+1],8-j*.8,7.2-j*.8,m,k=2,**SC_) for j in range(7)];[s.tri(tl[7],tl[7]+A(x*9,9,-5),tl[7]+A(x*2,2,-8),f,th=.6) for x in(-1,1)];s.g('bl');[s.el(lerp(tl[j],tl[j+1],.5)+A(0,0,3 if j<4 else 0),(4.6-j*.4,3-j*.2,3.4),b_,k=1) for j in(1,2)]
  tors(b,'vee',m,None,SC_);arms(b,'scale',m,g)
  with b.torso():
    s.g('ch');s.el((0,15,6),(9,5.4,4),b_,k=1);s.g('nk');[s.tor((0,20-j*1.8,1.6),6.4+j*1.8,.8,(g,p_)[j%2],R=rx(.35)) for j in range(3)];s.el((0,14.4,10.4),2.2,s.mat(0x40f0ff,emi=.5,spec=1.6));[(s.g('sh%d'%x),s.el((x*14,20,0),(5.6,4,5.6),g,k=.6),[s.bez((x*14,22,(j-1)*3),(x*(18+j),26,(j-1)*4),(x*(19+j*2),32-j*2,(j-1)*5-2),1.4,.4,co) for j in range(3)]) for x in(-1,1)];s.tor((0,1,0),7.4,1.6,g)
    for x in(-1,1):s.g('fn%d'%x);[s.tri((x*5,17-j*4,-6),(x*(20+4*P.w-j*2),30-j*9+sin(P.t+j),-12+6*P.a),(x*(17-j*2),17-j*9,-14+5*P.a),f,th=.6) for j in range(3)]
  with b.head(1.55):
    s.g('h');s.el((0,4.4,0),(4.4,5,4.6),m,k=1);s.el((0,3.4,2.6),(3.2,3.6,2.6),b_,k=.8);eyes(s,1.8,5.2,4.2,1.2,0xfff080,'mad');s.el((0,2,5),(1.8,.5+P.j*1.2,.8),s.mat(0x18304a));[s.tri((x*4,6,0),(x*11,9+sin(P.t),-3),(x*4,1,-2),f,th=.6) for x in(-1,1)];s.g('bd');[s.bez((x,1,4),(x*1.6,-5,6),(x*1+sin(P.t+x),-12+abs(x),4),1.5,.25,b_,k=.8) for x in(-3.4,-1.7,0,1.7,3.4)]
    s.g('tm');s.box((0,9.6,-1),(6.6,1,5.6),st,o=.2);[s.cap((x*5.4,10,z*4.4-1),(x*5.4,16,z*4.4-1),.8,.7,st) for x in(-1,0,1) for z in(-1,1)];s.box((0,16.6,-1),(7,.9,6),st,o=.2);[s.tri((-7.4,17.4,z*5.4-1),(7.4,17.4,z*5.4-1),(0,22,z*5.4-1),st,th=.9) for z in(-1,1)];s.tri((-7.4,17.4,4.4),(0,22,4.4),(0,22,-6.4),s.mat(0x2c8a98),th=.7);s.tri((7.4,17.4,4.4),(0,22,4.4),(0,22,-6.4),s.mat(0x2c8a98),th=.7);s.tri((7.4,17.4,4.4),(7.4,17.4,-6.4),(0,22,-6.4),s.mat(0x2c8a98),th=.7);s.el((0,13,-1),2.4,s.glow(0x80f0ff))
  tool(s,'trident',b.hR,b.dR,g,g,k=1.5,L_=16)
