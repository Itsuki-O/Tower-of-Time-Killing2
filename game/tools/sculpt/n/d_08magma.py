from lib import *
LAV=lambda s,e=.7:s.mat(0xff6a20,emi=e,hi=0xffe070)
def cloud_(s,c,r):s.g("sm");s.el(c,(r,r*.8,r),s.mat(0x6a606c,sss=.6),k=2,disp=NOISE,amp=1.2,f=.4)
@d('magma_00','炉ばたの火搔き','いろりの火搔き棒と灰が組んだ、口の悪いやつ。',58,0xff8030,'melee','火搔き突き:r3.6!burn;灰けり:w4!slow;熾火まき:p2,burn')
def _(s,P):
  a=s.mat(0x4a4450,pat=FLECK,pf=.5,pa=.7,pc=0xff7030);i=s.metal(0x5a5e6c);b=bip(s,P,leg=11,tor=13,sw=7,lt=2,style='thrust',al=15,hunch=.24);legs(b,'fur',a,i);tors(b,'pear',a,None,FU);arms(b,'fur',a,i)
  with b.torso():s.g('co');s.el((0,6,5),(3.4,4,2.6),LAV(s),**NO)
  with b.head(1.1):s.g('h');s.el((0,4,0),(4.6,4.4,4.4),a,k=1,**FU);eyes(s,1.8,4.8,3.8,1.2,0xffe060,'mad');mouth(s,1.8,4.2,2.2,P,4,c=0xff6020);fire(s,(0,7.4,-.6),3,P,h=2.2)
  s.g('pk')
  with W(s,b.hR,b.dR):s.cap((0,-8,0),(0,14,0),.8,.7,i);s.tor((0,-10,0),1.7,.5,i,R=rz(pi/2));s.bez((0,14,0),(0,19,1),(0,17,5),.9,.2,s.mat(0xff7030,emi=.6))
@d('magma_01','よろい団子炭','まるまると焼けた炭の玉。割ると中がまだ赤い。',62,0xff6040,'melee','炭ころがり:d7,1.6!burn;爆ぜ割れ:B12,1;熱い抱擁:a2.4!burn')
def _(s,P):
  k=s.mat(0x2c2830,pat=VEIN,pf=.16,pa=1,pc=0xff6020);D=dict(disp=ROCK,amp=1.3,f=.32);b_=s.metal(0x6a4a40);kq=sq(P)
  with walk(s,P,2,6,5,k,None,2.4,'ball',o=pi/2):
    s.g('b');s.el((0,9*kq,0),(10.4,10*kq,10),k,k=1,**D);s.g('cr');s.push((0,0,0),ry(.42));eyes(s,3.4,11.4,9,1.8,0xffc040,'mad');s.el((0,6.4,9.2),(4.4,1.2+P.j*1.6,2),LAV(s,.9));[s.cone((u*3.4,7.6+P.j,10.4-abs(u)),(u*3.4,5.6,10.6-abs(u)),.8,.1,k) for u in(-1,-.3,.3,1)];s.pop();[(s.g('a%d'%x),s.el((x*(13-5*P.a),7+7*P.w,5+7*P.a),3.8,k,**D)) for x in(-1,1)];[(s.g('s%d'%i),s.el((sin(P.t+i*2)*3,21+i*2.6+sin(P.t*2+i),cos(P.t+i)*2),1.6-i*.35,s.mat(0x7a7480,sss=.6))) for i in range(3)]
@d('magma_02','鍛冶ばさみ蟹','はさみは火ばさみ。打つ鉄がないときは客を打つ。',66,0xffa050,'melee','焼きばさみ:c2.4,1.8!burn;金床おとし:j1.8;火花ちらし:s5,.24;焼き入れ:r3.4')
def _(s,P):
  m=s.mat(0xa03828,spec=.8,gloss=20);i=s.metal(0x7a7e8c);l=LAV(s)
  with walk(s,P,6,14,7,m,i,1.4,'claw',up=.8):
    s.g('b');s.el((0,2,0),(10,5.4,7.4),m,k=1,**WA);s.g('an');s.box((0,8,-1),(3,2,2.4),i,o=.4);s.box((0,11,-1),(6.4,1.8,3.4),i,o=.5);s.cone((6,11.4,-1),(12,12,-1),2.2,.3,i);s.g('hot');s.box((-1,13.4,-1),(3,.7,1),l,o=.2);s.push((0,0,6),ry(.3));[s.cap((x*2.4,3,0),(x*3,7.4,1.6),.7,.6,m) for x in(-1,1)];eyes(s,3,8,1.8,1.4,0xffe060,'glow',.2);mouth(s,1,1.6,2.4,P,3);s.pop()
    for x in(-1,1):e=A(x*12,3+5*P.w,11+5*P.a);s.g('c%d'%x);s.cap((x*8,2,4),e,1.8,1.8,m);[s.bez(e,e+A(q*2.6,3,4),e+A(q*(1.4+P.w),2,11),1.4,.8,i) for q in(-1,1)];s.el(e+A(0,2.4,11),(1.8,1.2,1.4),l)
@d('magma_03','噴煙の山車','祭りの山車がそのまま噴火した。引き手はもういない。',94,0xff7040,'heavy','噴石:l3!burn;山車くずし:d8,2.6;火の粉おどり:R7,1!burn')
def _(s,P):
  w=s.mat(0x8a2c28);g=s.metal(GOLD);r=s.mat(0x3a3038,pat=VEIN,pf=.13,pa=1,pc=0xff6a20);k=s.mat(0x24202c);y0=(abs(sin(P.ph))*.8 if P.ph is not None else 0);s.push((0,y0-P.d*4,P.a*9-P.w*4),rz(.03*sin(P.t)+.2*P.d)@rx(.1*P.a-.1*P.w))
  for x in(-1,1):
    for z in(-7,7):s.g('w%d%d'%(x,z));s.tor((x*11,5.4,z),4.6,1.1,k,R=rz(pi/2));[s.cap((x*11,5.4,z),(x*11,5.4+u*4.6,z+v*4.6),.6,.5,g) for a,u,v in ring(5,1,(P.ph or 0)+P.a*2)]
  s.g('b');s.box((0,9,0),(10,2.4,12),w,o=.4);[s.box((0,y,0),(10.6,.6,12.6),g,o=.2) for y in(6.8,11.4)];[s.cap((x*9,11,z*11),(x*9,19,z*11),.7,.7,w) for x in(-1,1) for z in(-1,1)];[lamp(s,(x*10.6,15+sin(P.t+z),z*12),1.9,g,0xffa040) for x in(-1,1) for z in(1,)]
  s.g('mt');s.cone((0,11,-1),(0,31,-1),10.4,4.4,r,k=1,o=1.6,disp=ROCK,amp=1.7,f=.24);s.el((0,31.6,-1),(3.6,2,3.6),LAV(s,1.));[s.bez((sin(a)*3,31,cos(a)*3-1),(sin(a)*6,26,cos(a)*6-1),(sin(a+.2)*8.6,18-i,cos(a+.2)*8.6-1),1.2,.5,LAV(s,.8),k=.6) for i,(a,_,_) in enumerate(ring(5,1,.3))];s.push((0,0,-1),ry(.4));eyes(s,3.4,21.6,8,2,0xffd040,'mad');s.el((0,16.4,9),(4.6,1.4+P.j*2,2.4),LAV(s,1.));s.pop();[cloud_(s,A(sin(P.t+i)*2,35+i*4+P.w*2,-1-i*1.4),3.6+i*1.2) for i in range(3)];s.pop()
def cloud_(s,c,r):s.g('sm');s.el(c,(r,r*.8,r),s.mat(0x6a606c,sss=.6),k=2,disp=NOISE,amp=1.2,f=.4)
@d('magma_04','焼きがま一家の父','三段の登り窯。奥の段ほど機嫌が悪い。',96,0xffa060,'heavy','窯びらき:w8!burn;皿の嵐:s8,.24!bleed;薪くべ:H;登り窯くずし:y3')
def _(s,P):
  c=s.mat(0xb87850,pat=LINES,pf=.3,pa=.5,pc=0x6a3c28);d2=s.mat(0x8a5438);l=LAV(s,1.);g=s.mat(0x70b0a8,spec=1.2)
  with walk(s,P,6,12,6,d2,None,2.6,'ball',lean=.6):
    for i,(z,h,r) in enumerate(((7,6,8),(-2,11,9.4),(-12,16,8))):s.g('k%d'%i);y=h-6+P.br*.3*(i+1);s.el((0,y,z),(r+2,r,r),c,k=.8,**NO);s.el((0,y-1,z+r*.72),(4.2-i*.4,3.6-i*.3,3),s.mat(0x2a1010),op=1);s.el((0,y-1,z+r*.5),(3.8-i*.4,3.2-i*.3,1.6),l)
    s.push((0,0,7),ry(.3));eyes(s,3.6,5.6,7,1.7,0xffd040,'mad');[s.cone((u*2.8,1.8,8.4),(u*2.8,-.4-P.j,8.8),.7,.1,c) for u in(-1,0,1)];s.pop()
    s.g('ch');s.cone((3,20,-14),(3,31,-14),3,2.2,d2,o=.5);s.tor((3,31,-14),2.4,.7,c);cloud_(s,A(3+sin(P.t)*2,36,-15),3.6);[(s.g('v%d'%i),s.el(p,(1.9,2.3,1.9),g),s.cone(A(*p)+A(0,2,0),A(*p)+A(0,3.6,0),1,1.5,g)) for i,p in enumerate(((-5,20,-1),(5,20.6,-3),(0,21.6,-4)))]
    for x in(-1,1):e=A(x*(17-5*P.a),6+9*P.w,9+7*P.a);s.g('a%d'%x);s.bez((x*10,6,0),(x*17,7,3),e,3,2.6,c,k=1,**NO);s.el(e,3.2,d2)
@d('magma_05','千年ふいごの肺','炉を育てつづけた巨大なふいご。息をすうだけで火が寄ってくる。',98,0xff9050,'heavy','大息:w9!burn;吸いよせ:q8;火だるま弾:l4!burn;胸つぶし:a4;深呼吸:B18,2')
def _(s,P):
  le=s.mat(0x8a4a34);w=s.mat(0x5a3428);g=s.metal(BRASS);l=LAV(s,1.);k=1+.12*P.br+.45*P.w-.35*P.a-.3*P.d
  with walk(s,P,4,15,7,s.metal(0x5a5e6c),g,2.2,'pipe',R0=7,o=pi/4,lean=.6):
    s.push((0,4,0),ry(.1));s.g('b');s.push((0,0,0),rx(0));n=6
    for i in range(n):y=i*3.6*k;s.g('b');s.tor((0,y+1,0),11.4-abs(i-2.5)*.4,1.9,le,k=.8);s.el((0,y+2.6*k,0),(10.4,2.6*k,10.4),s.mat(0x5a2a20),k=.6)
    T=n*3.6*k+1;s.g('t');s.cone((0,T,0),(0,T+2,0),12.4,12,w,o=.5);s.cone((0,-1.6,0),(0,.4,0),12.4,12.4,w,o=.5);[s.el((x,T+2.2,z),1,g) for a,x,z in ring(8,10)];[s.cap((x*4,T+2,-3),(x*4,T+9,-12),1.6,1.3,w) for x in(-1,1)];s.cap((-5,T+9,-12),(5,T+9,-12),1.5,1.5,g);s.pop()
    s.g('nz');s.cone((0,6,9),(0,5,20+2*P.a),5,2.2,g,o=.6);s.tor((0,5,19.6+2*P.a),2.4,.7,g,R=rx(pi/2));s.el((0,5,20+2*P.a),1.9,l);fire(s,(0,5,21+4*P.a),1.6+2*P.a,P,h=1.4) if P.a or 1 else 0;eyes(s,4.4,13*k,10.4,2,0xffd050,'mad',.3);s.pop()
@d('magma_06','火のれん金魚','縁日の金魚が火をのみこんだ。尾びれがのれんになって燃える。',52,0xff7050,'ranged','ひれ火の粉:s3,.3!burn;ぷくぷく火泡:l1!burn',fly=1)
def _(s,P):
  r=s.mat(0xf04a30,spec=1);w=s.mat(0xfff0e0);f=s.mat(0xff9040,sss=.8,emi=.35,hi=0xffe080);t=P.t
  with flo(s,P,14,2):
    s.g('b');s.el((0,0,2),(6,6.4,7.6),r,k=1,**SC_);s.el((0,-2,3),(5,4.6,6.4),w,k=1);[s.bez((0,0,-4),(x*4,3+sin(t+x)*1.4,-11),(x*8,-4+sin(t+x)*2,-19),2,.8,f,bul=1.8) for x in(-1.2,-.4,.4,1.2)];s.bez((0,6,2),(0,12,-1),(0,8,-8),1.6,.4,f,bul=1.4)
    for x in(-1,1):wing(s,x,(x*5,-1,3),'fin',f,None,flap(P,.6,-.2),9)
    s.push((0,0,2),ry(.4));[s.el((x*4.4,2,5),2.6,r,k=.6) for x in(-1,1)];eyes(s,5,2.2,6.4,1.9,0x201020,'big',.4);s.el((0,-1.6,8),(1.4,1+P.j,.8),s.mat(0x6a1420));s.pop();[(s.g('bb%d'%i),s.el((sin(t+i)*2,6+i*3.4,11+i),1.4-i*.3,LAV(s,.8))) for i in range(3)]
@d('magma_07','やけど消防士','火を消しに来たはずが、火のほうに気に入られた。',62,0xffb060,'ranged','逆流ホース:b9!burn;はしごのばし:r5;火消しの鐘:v2',fly=1)
def _(s,P):
  c=s.mat(0x3a3a48);y=s.mat(0xf0c840);r=s.mat(0xd83a34);l=LAV(s,.9);g=s.metal(BRASS)
  with flo(s,P,6,1.8,.6):
    b=bip(s,P,leg=11,tor=13,sw=7.4,lt=2.1,style='hold',al=14,hunch=.12);tors(b,'coat',c,y);arms(b,'sleeve',c,y);s.g('sm');s.cone(b.T((0,0,0)),A(0,1,-3),5.4,1,l,k=2,**NO);fire(s,A(0,5,-1),4,P,h=-1.6) if 0 else None
    with b.torso():[s.tor((0,y_,0),r_,.7,y) for y_,r_ in((1,8.4),(9,7))];s.g('tk');[s.cap((x*2.8,2,-7),(x*2.8,12,-7),2.6,2.6,r) for x in(-1,1)]
    with b.head(1.08):s.g('h');s.el((0,4,0),(3.8,4,3.8),l,k=1);eyes(s,1.7,4.4,3.2,1.1,0x3a1010,'hole');fire(s,(0,2,-2),3,P,h=1.4);s.g('hm');s.el((0,7.4,-.4),(5,3.4,5.4),r);s.cone((0,6.4,-1),(0,5.6,-1),5.4,7,r,o=.3);s.box((0,9.4,2),(.7,2,3),y,o=.3);s.el((0,8,4.8),(1.6,2,.6),g)
    m=(A(*b.hR)+b.hL)/2;d_=n_(A(0,.1*P.w,1));s.g('ho');s.bez(b.T((3,4,-7)),b.T((14,-3,-2)),m,1.1,1.1,s.mat(0xe0d8c0),**RB);s.cone(m-d_*2,m+d_*8,1.6,1.1,g);s.tor(m+d_*8,1.3,.5,g,R=basis(d_));fire(s,m+d_*9,1.2+2*P.a,P,h=1.2,nm='jf')
@d('magma_08','溶鉱炉ぼたる','おしりの炉で鉄を溶かす蛍。群れると工場になる。',66,0xffd060,'ranged','溶鉄おとし:t1.3,3!burn;明滅:B12,2;火尻つき:r3.2;鋳型ばめ:p2,slow',fly=1)
def _(s,P):
  m=s.mat(0x3a2c34,spec=1,gloss=30);r=s.mat(0xb83a2c,spec=.8);g=s.metal(0x6a6e7c);l=LAV(s,.8+.2*sin(P.t))
  with flo(s,P,16,2):
    s.g('b');s.el((0,1,3),(4.6,4.4,4.6),m,k=1);s.el((0,3,3),(5.4,3,4.4),r,k=.6);s.g('fu');s.cone((0,0,-1),(0,-3+5*P.w,-13),5.4,6.4,g,o=1);[s.tor((0,-.4-i*1.1+i*1.6*P.w,-3-i*4),6,.7,m,R=rx(pi/2-.24)) for i in range(3)];s.el((0,-3+5*P.w,-12.6),(5.2,5.2,3.4),l,**NO);[s.box((x*6.2,-1.4,-7),(.6,2.4,2),LAV(s,1.),o=.2) for x in(-1,1)];s.g('pi');s.cap((0,4,-8),(0,10,-9),1.4,1.6,g);cloud_(s,A(sin(P.t),14,-10),2.6)
    for x in(-1,1):s.g('el%d'%x);s.bez((x*2,4,3),(x*8,11+6*flap(P,.4),0),(x*13,9+9*flap(P,.4),-5),2.6,1.6,r,bul=.9);wing(s,x,(x*2,4,1),'fly',s.mat(0xffe0a0,sss=.8,spec=1),None,flap(P,.8)-.1,17,nm='wi')
    [s.cap((x*3,-2,3+j*2),(x*5,-6+sin(P.t+j),4+j*2.4),.6,.3,m) for x in(-1,1) for j in(-1,0,1)]
    with hd(s,(0,0,7),P,.95):H(s,P,'ant',m,s.mat(0xe0a050),0xffe060)
@d('magma_09','灰かぶり司厨','煮えた溶岩をよそってくれる。おかわり自由。',56,0xff9060,'ranged','溶岩よそい:l1!burn;おかわり:l2!burn;鍋のふた:S14')
def _(s,P):
  c=s.mat(0x6a6470);w=s.mat(0xc8c0c4);i=s.metal(0x4a4e5c);l=LAV(s,.9);sk=s.mat(0xa07868);b=bip(s,P,leg=9,tor=13,sw=6.6,lt=1.8,style='throw',al=14,hunch=.2);gown(b,c,None,8.4,w);tors(b,'pear',c,None,CL);arms(b,'sleeve',c,sk)
  with b.head(1.05):H(s,P,'face',sk,None,0xe06020,fem=1);hairs(s,P,s.mat(0x7a7078),11,8,1.2,4,.5);s.g('kc');s.el((0,8,-1),(5,2.8,4.8),w,**CL);[s.tri((0,8,-4),(x*4,5,-7),(x*1,3,-6),w,th=.6) for x in(-1,1)]
  s.g('po');p=A(*b.hL)+A(-1,0,2);s.el(p,(4.4,3.6,4.4),i,k=.6);s.el(p+A(0,2.6,0),(3.6,1.2,3.6),l);s.tor(p+A(0,2.4,0),4,.6,i);tool(s,'ladle',b.hR,b.dR,i,k=.75,L_=11);h=b.hR+n_(b.dR)*10;s.g('lv');s.el(h+A(0,1,1),2,l)
@d('magma_10','火打ち石の双子','ふたりでぶつかって火を出す。けんかではない。',60,0xffc080,'ranged','かちん:B9,1!burn;石つぶて:s2,.5;仲なおり:H')
def _(s,P):
  A1=s.mat(0x6a6a7c,pat=FLECK,pf=.4,pa=.6,pc=0xc0c0d8);B1=s.mat(0x9a5a48,pat=FLECK,pf=.4,pa=.6,pc=0xf0b080);D=dict(disp=ROCK,amp=1.,f=.45);t=P.ph
  for x,m,e in((1,A1,'mad'),(-1,B1,'big')):
    q=(t or 0)+(x>0)*pi;y=max(0,sin(q))*3 if t is not None else P.br*.3;o=8.4-5*P.a+3*P.w;s.push((x*o,y,2*x+P.a*7),ry(-x*.35*(P.w+P.a))@rz(x*.1));s.g('b%d'%x);s.cone((0,2,0),(0,11,0),5.4,6.4,m,o=1.6,**D);s.cone((0,11,0),(x*-1,19,0),6,1.2,m,o=.6,**D);[s.el((u*2.8,.9,1),(2.2,1.2,2.8),m) for u in(-1,1)];s.push((0,0,0),ry(.42));eyes(s,2.2,10,5.4,1.4,0xffc040,e);mouth(s,6.4,5.6,2.2,P,3);s.pop();[(s.g('h%d%d'%(x,u)),s.cap((u*5.6,8,0),(u*8,6+4*P.w,3),1.2,1.5,m)) for u in(-1,1)];s.pop()
  s.g('sk');[s.cap(A(0,14+sin(P.t)*1,4+P.a*7),A(sin(a)*(5+6*P.a),14+cos(a)*(5+6*P.a),5+P.a*7),.5,.1,s.glow(0xffe080)) for a,_,_ in ring(7)]
@d('magma_11','花火師の化け玉','打ち上げそこねた尺玉。導火線は自分で噛む。',68,0xff80c0,'ranged','大輪:B18,1;しだれ柳:R7,1!burn;ねずみ花火:s3,.5;連発:t1.2,3')
def _(s,P):
  p=s.mat(0xc89a5a,pat=LINES,pf=.35,pa=.5,pc=0x8a5a30);k=s.mat(0x24204a);r=s.mat(0xe03c50);C=[0xff5080,0x60d0ff,0xffe050,0x80ff90];b=bip(s,P,leg=10,tor=13,sw=7,lt=2,style='cast',al=15,hunch=.05);legs(b,'bell',k,p);tors(b,'coat',k,r);arms(b,'sleeve',k,p)
  with b.torso():s.g('hp');s.tor((0,1,0),7.4,1.2,r);[s.cap((x*7,-1,2),(x*7,6,2),1.5,1.5,s.mat(C[j]),**CL) for j,x in enumerate((-1,1))]
  with b.head(1.4):s.g('h');s.el((0,4.4,0),(6.4,6.4,6.4),p,k=1);s.tor((0,4.4,0),6.4,.7,r);s.tor((0,4.4,0),6.4,.7,r,R=rz(pi/2));eyes(s,2.4,6.4,5.4,1.4,0xff4080,'big');mouth(s,2,6,2.4,P,4);s.g('fu');q=sin(P.t);s.bez((0,10.4,0),(q,14,-1),(3+q,16,1),.6,.5,s.mat(0xe8dcc0));s.g('sp');[s.cone((3+q,16,1),(3+q+sin(a)*4.4,16+cos(a)*4.4,1+sin(a*3)),.7,.08,s.glow((0xffe080,0xffffff)[i%2])) for i,(a,_,_) in enumerate(ring(9,1,P.t))]
  for h,j in((b.hR,2),(b.hL,3)):s.g('st%d'%j);s.cap(h,A(*h)+A(0,7,3),.5,.5,s.mat(WOOD));[s.cone(A(*h)+A(0,8,3.4),A(*h)+A(sin(a)*4,8+cos(a)*4,3.4),.8,.1,s.glow(C[(i+j)%4])) for i,(a,_,_) in enumerate(ring(8,1,P.t))]
@d('magma_12','焼き印うし番','だれの牛か覚えられず、会う者みなに印を押す。',62,0xff7050,'melee','焼き印:r3.4!burn;牛追い:d6,1.6;革むち:c3.6,1.4')
def _(s,P):
  sk=s.mat(0x8a4a38);c=s.mat(0xc89a60,pat=SPOTS,pf=.14,pa=.9,pc=0x4a2c24);k=s.mat(0x34262a);b=bip(s,P,leg=12,tor=14,sw=8,lt=2.2,style='thrust',al=16,hunch=.18);legs(b,'fur',c,k);tors(b,'vee',sk);arms(b,'tube',sk,k)
  with b.torso():s.g('v');[s.el((x*5.4,8,.4),(3.6,6.4,5.4),c,k=.5) for x in(-1,1)];s.tor((0,1,0),5.6,1.1,k);s.el((0,1,5.6),(1.6,1.4,.7),s.metal(GOLD))
  with b.head(1.):H(s,P,'boar',sk,s.mat(0xc88870),0xffb040);cap_(s,'wide',c,k,8);s.g('nk');s.tri((-4,1,3),(4,1,3),(0,-5,5),s.mat(0xd83c34),th=1)
  s.g('br')
  with W(s,b.hR,b.dR):s.cap((0,-6,0),(0,14,0),.7,.7,s.metal(IRON));s.tor((0,16,0),3,.8,s.mat(0xff6020,emi=.8,hi=0xffe080),R=rx(0)@rz(0));s.cap((-2.6,16,0),(2.6,16,0),.6,.6,LAV(s,1.))
@d('magma_13','ひびわれ拳骨','拳だけが溶岩からつき出て、殴る相手を探している。',68,0xff8050,'melee','げんこつ:t1.6,2;うらけん:c3,2.6;地鳴り突き:y2;鉄拳連打:r3+r3+r3')
def _(s,P):
  r=s.mat(0x4a3c42,pat=VEIN,pf=.15,pa=1,pc=0xff6a20);l=LAV(s,.9);D=dict(disp=ROCK,amp=1.,f=.32);t=sin(ph(P));H_=26+3*P.w-8*P.a-12*P.d;c=A(t*1.6,H_,2-6*P.w+15*P.a);s.g('po');s.el((0,1,0),(11,1.6,10),l,k=1,**NO);[s.el((sin(a)*10,1.4,cos(a)*9),(3,2,3),r,**D) for a,_,_ in ring(7)]
  s.g('w');s.bez((0,-1,0),(-2,14,-4*(1-P.a)),c-A(0,4,2),7,5.4,r,k=1,**D);s.push(c,ry(.35)@rx(.1-.3*P.w+.9*P.a));s.g('f');s.box((0,1,0),(6.4,5.6,5),r,o=1.8,k=.8,**D)
  for j in range(4):x=(j-1.5)*3.3;s.g('k%d'%j);s.cap((x,5.4,2),(x,6,6),1.9,1.8,r,**D);s.cap((x,6,6),(x,1.6,7.4),1.8,1.6,r,**D)
  s.g('th');s.cap((-6.4,-1,2),(-6,1,7),2.1,1.8,r,**D);s.cap((-6,1,7),(0,.6,9.4),1.9,1.6,r,**D);s.g('ey');[s.el((x*2.6,-2.4,5.6),(1.7,1,1),l) for x in(-1,1)];eyes(s,2.6,-2.2,5.8,1.1,0xffe080,'mad');s.pop()
@d('magma_14','炎上する肖像画の番人','燃えているのに燃え尽きない額縁を守る。',68,0xffb050,'melee','額縁ふりおろし:j2.2;燃える視線:b9!burn;絵の具ほのお:p2,burn;もう一枚の顔:k1.8')
def _(s,P):
  g=s.metal(GOLD);cv=s.mat(0x5a2c30);sk=s.mat(0xe8b888);k=s.mat(0x2c2434)
  with walk(s,P,2,5,8,k,g,1.9,'ball',o=pi/2):
    s.push((0,0,0),ry(.32)@rx(-.06));s.g('fr');s.box((0,14,0),(10.6,13.6,1.6),g,o=.6);s.box((0,14,1),(8.4,11.4,1.4),cv,o=.2);[s.el((x*10,y,1),(2,2,1.4),g) for x in(-1,1) for y in(1.4,14,26.6)];[s.el((0,y,1),(2.4,1.8,1.4),g) for y in(.8,27.2)];s.g('po');s.el((0,7,2),(6.4,5,1.4),k);s.el((0,14.6,2),(4.4,5.4,1.8),sk);s.el((0,18.4,2),(5,3.4,1.8),s.mat(0xd8d0c8));eyes(s,1.8,15.4,3.4,1.1,0xff6020,'mad',.1);s.bez((-2,12,3.6),(0,11.4-P.j,4),(2,12,3.6),.4,.4,s.mat(0x8a2c30));[s.bez((x*.4,13,3.8),(x*2.4,13.4,3.8),(x*3.6,14.8,3.4),.5,.12,s.mat(0xd8d0c8)) for x in(-1,1)];fire(s,(-7,27,0),2.6,P,h=2.4,nm='f1');fire(s,(6,27,0),3.2,P,h=2.4,nm='f2');fire(s,(9.4,8,0),2,P,h=2.2,nm='f3')
    for x in(-1,1):e=A(x*(15-6*P.a),12+9*P.w,5+9*P.a);s.g('a%d'%x);s.bez((x*11,15,0),(x*16,13,1),e,1.6,1.4,k);s.el(e,2.2,g)
    s.pop()
@d('magma_15','炭焼きの影ぬい','相手の影に火のついた釘を打つ。影が燃えると本人も燃える。',60,0xff6050,'assassin','影ぬい釘:p2,burn;炭の小太刀:c2.4,1.8;煙うつり:k1.8;焼けすじ:d7,1.2!burn')
def _(s,P):
  k=s.mat(0x28242c,pat=VEIN,pf=.2,pa=.9,pc=0xe05020);r=s.mat(0x9a2c24);l=LAV(s,.9);b=bip(s,P,leg=14,tor=12,sw=6.2,lt=1.7,style='slash',al=15,hunch=.42);legs(b,'bell',s.mat(0x3a3440),k);tors(b,'vee',k,None,RK);arms(b,'tube',k)
  with b.torso():s.tor((0,2,0),4.6,1.2,r);s.g('mi');s.cone((0,5,-1),(0,14,-1),8.4,3.6,s.mat(0x7a6a48,pat=VSTR,pf=.7,pa=.5,pc=0x4a3c28),k=1,**FU);[strip(s,(x,2,-4),P,9,1.2,r,-5,x) for x in(-2,1)]
  with b.head(1.05):s.g('h');s.el((0,4,0),(4,4.4,4),k,k=1);s.box((0,2.4,2.6),(3.4,2,1.8),r,o=.8,**CL);eyes(s,1.7,5,3.6,1.,0xffb040,'mad');[s.bez((sin(a)*2.4,7.4,cos(a)*2.4),(sin(a)*4,11,cos(a)*4-1),(sin(a)*4+sin(P.t+a),14,cos(a)*3-4),1.1,.12,l) for a,_,_ in ring(6)]
  tool(s,'blade',b.hR,b.dR,l,k,k=.85,L_=12);s.g('kg');[s.cone(b.hL+A(j*1.2,0,0),b.hL+A(j*2.4,2,8),.6,.08,l) for j in(-1,0,1)]
@d('magma_16','紅蓮の踏み絵師','足跡がすべて絵になる。描き終わると火になる。',62,0xff5080,'assassin','紅の一歩:d6,1.4!burn;大輪の足跡:t1.4,3!burn;筆おろし:c3.4,2;塗りつぶし:p3,burn')
def _(s,P):
  sk=s.mat(0xf0d0b0);r=s.mat(0xd82c48);w=s.mat(0xf8f0e8,pat=SPOTS,pf=.12,pa=.9,pc=0xe04050);k=s.mat(0x1c1824);b=bip(s,P,leg=14,tor=12,sw=6,lt=1.6,style='slash',al=16,hunch=.16);legs(b,'bell',r,sk);tors(b,'coat',w,r);arms(b,'sleeve',w,sk)
  with b.torso():s.g('ob');s.tor((0,3,0),5.4,1.7,k,**CL);[s.tri((x*.4,4,-5),(x*7,8,-7),(x*6,0,-7),r,th=.9) for x in(-1,1)]
  with b.head(1.02):H(s,P,'mask',s.mat(0xfcf4ea),r,0xff3060,st=0);hairs(s,P,k,14,9,1.2,0);[s.cone((x*2.4,9,1),(x*4.4,15,0),1.1,.1,r) for x in(-1,1)]
  s.g('br')
  with W(s,b.hR,b.dR):s.cap((0,-14,0),(0,13,0),1,1,s.mat(0x7a4a2c));s.tor((0,13,0),1.5,.5,s.metal(GOLD));s.bez((0,13,0),(0,17,0),(0,24,2),2,.15,LAV(s,.7),bul=1.6,**FUR and FU)
  s.g('fp');[s.el((sin(i*2)*6,.4,-5-i*5),(1.8,.4,2.8),LAV(s,.8)) for i in range(3)]
@d('magma_17','竈の三つ目狐','三つめの目は火の中にしか開かない。いま開いている。',70,0xffc040,'assassin','三つ目の火:s3,.24!burn;尾の竈:B14,2,s;狐火うつり:k2;化かし牙:r3.4;竈くぐり:d8,1.6!burn')
def _(s,P):
  m=s.mat(0xe06a2c);w=s.mat(0xfff0d8);k=s.mat(0x3a2428);l=LAV(s,.8);q=quad(s,P,L=17,H=16,ch=5.4,hp=4.8,w=4,lt=1.9,neck=(7,7),stride=8);qbody(q,'lean',m,None,FU);qlegs(q,'paw',m,k,FU);a=q.B+A(0,2,-4)
  for j,x in enumerate((-2,-1,0,1,2)):e=a+A(x*7+sin(P.t+x)*1.6,15-abs(x)*3+sin(P.t+x*2),-9);s.g('t%d'%j);s.bez(a,a+A(x*4,2,-12),e,2.4,1.4,m,k=1,bul=.7,**FU);fire(s,e,2.4,P,h=2,nm='tf%d'%j)
  with q.head(1.15):s.g('h');s.el((0,3,0),(4,3.8,4),m,k=1);s.cone((0,2.2,2),(0,1.2,9),2.4,.6,w,k=1);s.el((0,1.4,9.2),.8,k);[s.cone((x*2.6,5.4,-.4),(x*4.4,14,-1),2.1,.15,m) for x in(-1,1)];[s.cone((x*2.7,6,.6),(x*4.2,12.6,0),1.3,.1,k) for x in(-1,1)];eyes(s,2.1,3.8,3.4,.9,0xffe050,'mad');s.g('e3');s.push((0,6,3.4),rz(pi/2));s.eye((0,0,0),1.4,0xff4020,(0,0,1),glow=0,slit=True);s.pop();[s.bez((x*3,2.4,3),(x*4.6,2,1),(x*4.6,0,-1),1.2,.2,w) for x in(-1,1)]
@d('magma_18','焦土をひく農夫','畑にするため、世界をいちど焼く。種はまだ持っていない。',98,0xff7a30,'heavy','焼き鋤:y3!burn;大鍬:r4.6+a2.4;火の種まき:l4!burn;あぜ道崩し:W')
def _(s,P):
  sk=s.mat(0x5a4038,pat=VEIN,pf=.12,pa=1,pc=0xff6a20);st=s.mat(0xc89a50,pat=VSTR,pf=.6,pa=.5,pc=0x7a5a2c);c=s.mat(0x3a4a5a);b=bip(s,P,leg=13,tor=20,sw=12.4,hip=6,lt=3.7,style='smash',al=24,hunch=.32);legs(b,'boot',c,s.mat(0x3a2820));tors(b,'pear',sk,None,RK);arms(b,'scale',sk,s.mat(0x2c2024))
  with b.torso():s.g('ov');s.el((0,4,1),(12,7.4,11),c,k=1,**CL);[s.cap((x*5,9,9),(x*6.4,20,1),1.3,1.3,c) for x in(-1,1)];s.g('mi');s.cone((0,12,-3),(0,23,-3),11.4,5,st,k=1,**FU)
  with b.head(1.15):s.g('h');s.el((0,4,0),(4.6,4.8,4.6),sk,k=1,**RK);eyes(s,2,5,4,1.1,0xffc040,'mad');mouth(s,1.6,4.6,2.6,P,4,c=0xff5a10);cap_(s,'wide',st,c,8.6);[s.bez((x,1,4),(x*1.4,-3,5),(x,-6+abs(x),4),1.2,.15,LAV(s,.6)) for x in(-2,0,2)]
  s.g('kw')
  with W(s,b.hR,b.dR):s.cap((0,-9,0),(0,20,0),1.2,1.2,s.mat(WOOD));s.box((0,20,5),(4.6,1,5.4),s.metal(0x6a6e80),o=.4,R=rx(.35));s.box((0,18.4,10.4),(4.6,.8,1.2),LAV(s,1.),o=.3,R=rx(.35))
@d('magma_19','逆さ火山','山頂を下にして歩く火山。上には根が生えている。',100,0xff9030,'heavy','下噴き:a4.2!burn;根のつかみ:q8;噴石さかさ雨:R9,1.2;溶岩だまり:p4,burn;山おとし:j3.2')
def _(s,P):
  r=s.mat(0x4a3a40,pat=VEIN,pf=.1,pa=1,pc=0xff6a20);l=LAV(s,1.);rt=s.mat(0x6a4a34);D=dict(disp=ROCK,amp=1.8,f=.22);y=13+P.br*.5+(abs(sin(P.ph))*2 if P.ph is not None else 0)-P.d*8+3*P.w;s.push((0,y,P.a*7-P.w*3),rz(.04*sin(P.t))@rx(.14*P.a-.1*P.w));s.g('la');s.cone((0,-3,0),(0,-13,0),3.4+1.4*P.a,5.4+3*P.a,l,k=1,o=1,**NO);s.el((0,-12.4,0),(8+4*P.a,1.4,8+4*P.a),l,k=1);s.g('m');s.cone((0,-4,0),(0,17,0),4,15,r,k=1,o=2,**D);s.el((0,18,0),(14,3.4,14),s.mat(0x5a6a3a),k=1.5,**NO)
  s.g('rt');[s.bez((x*.6,18,z*.6),(x*1.1,27+(i%3)*3,z*1.1),(x*1.7+sin(P.t+i)*2,24+(i%2)*7,z*1.7+(8*P.a if z>0 else 0)),2.4,.4,rt,k=1.4,**BK) for i,(a,x,z) in enumerate(ring(8,9))];s.push((0,0,0),ry(.4));eyes(s,4.2,10,10.4,2.1,0xffd040,'mad');s.el((0,4,9),(4,1.2+P.j*2,2.4),l);[s.cone((u*3,5.4+P.j,10),(u*3,3,10.4),.8,.1,r) for u in(-1,-.3,.3,1)];s.pop()
  for x in(-1,1):e=A(x*(19-6*P.a),4+10*P.w,6+10*P.a);s.g('a%d'%x);s.bez((x*10,9,0),(x*19,9,1),e,3.4,2.8,r,k=1,**D);s.el(e,(3.8,3.6,3.8),r,**D)
  s.pop()
@d('magma_20','太陽を飲んだ河馬','日没のたびに太陽をひと口ずつ。もうじき夜しかなくなる。',102,0xffb030,'heavy','日輪げっぷ:b12!burn;丸のみ夕焼け:r5+q6;灼熱腹:a4!burn;夕立の汗:R8,1.2;西へ沈む:j3.4')
def _(s,P):
  m=s.mat(0x7a4a58);b_=s.mat(0xffa040,emi=.55,hi=0xfff0a0);q=quad(s,P,L=20,H=11,ch=11,hp=10.4,w=7.4,lt=3.4,neck=(1,11),stride=5);qbody(q,'egg',m,None,NO);M=(q.F+q.B)/2;s.g('su');s.el(M+A(0,-2.4,0),(11.6,8.4,15.4),b_,k=1);[s.bez(M+A(x*11,-1,z),M+A(x*12.4,2,z),M+A(x*11.4,6,z*1.1),1.6,.2,b_,k=.6) for x in(-1,1) for z in(-9,-4,1,6)];qlegs(q,'pillar',m,s.mat(BONE));qtail(q,'stub',m)
  with q.head(1.7):s.g('h');s.el((0,3,0),(4.6,4.2,4.6),m,k=1);s.push((0,2.4,2),rx(-.15-P.j*.35));s.box((0,.4,4.6),(4.6,1.7,3.6),m,o=1.5,k=1.4);[s.el((x*2,2.2,7),.7,s.mat(DARK)) for x in(-1,1)];[s.cone((x*2.6,-.6,7),(x*2.6,-3,7.4),.9,.3,s.mat(BONE)) for x in(-1,1)];s.pop();s.push((0,.4,1.4),rx(.1+P.j*.5));s.box((0,-.6,4.4),(4.2,1.2,3.6),m,o=1.1,k=1);[s.cone((x*2.8,.2,6.6),(x*2.8,3.4,7),1.,.3,s.mat(BONE)) for x in(-1,1)];s.pop();s.g('mo');s.el((0,1.4,4),(3.6,1+P.j*1.4,3),LAV(s,1.));[s.el((x*2.8,6.4,.4),1.5,m,k=.5) for x in(-1,1)];eyes(s,3,6.8,1.4,1,0xffd040,'mad');[s.el((x*3.8,6.4,-2.4),(1.2,1.4,.8),m) for x in(-1,1)]
@d('magma_21','火鉢ねずみ','火鉢を背負い、寒い人を見つけると押しつける。',50,0xffa060,'melee','火鉢ごと:d5,1.6!burn;灰めくら:w4!slow;熱湯ちろり:l1!burn')
def _(s,P):
  m=s.mat(0x9a8070);b_=s.mat(0x3a6a9a,pat=CHECK,pf=.2,pa=.6,pc=0xe8e8f0,spec=.9);l=LAV(s,.9);p=s.mat(0xf0b0a8);q=quad(s,P,L=11,H=7,ch=5.6,hp=6.4,w=4.4,lt=1.7,neck=(2,7),stride=4.4);qbody(q,'egg',m,None,FU);qlegs(q,'paw',m,p);a=q.B+A(0,0,-6);s.g('t');s.bez(a,a+A(3,-3,-8),a+A(-3+sin(P.t)*3,4,-14),1,.3,p);M=(q.F+q.B)/2+A(0,6,-1);s.g('hb');s.cone(M,M+A(0,6,0),5,6.4,b_,o=.8,k=.6);s.tor(M+A(0,6,0),6.2,1.1,b_);s.el(M+A(0,6.4,0),(5.4,1.4,5.4),s.mat(0xb0a8a8),**NO);s.el(M+A(0,7.2,0),(3,1.2,3),l,**RK);fire(s,M+A(0,7.6,0),2,P,h=2);[s.cap(M+A(3,6,2),M+A(5+j,14,3),.35,.35,s.metal(IRON)) for j in(0,1.4)]
  with q.head(1.05):s.g('h');s.el((0,3,0),(4,3.6,4),m,k=1,**FU);s.cone((0,2.4,2),(0,1.4,7.4),2.4,.7,m,k=1);s.el((0,1.4,7.6),.8,p);[s.el((x*3.6,6.4,-1),(2.4,2.4,.8),p) for x in(-1,1)];eyes(s,2.1,3.8,3,1,0,'dot');s.g('hk');s.tor((0,4.8,0),4.1,.7,s.mat(0xe8e8f0),R=rx(-.2),**CL)
@d('magma_22','ふんどし火男','火吹き竹をくわえた踊り手。踊り終わると火事。',58,0xff9050,'melee','火吹き:w6!burn;ひょっとこ足:c2.4,2.8;踊りくるい:a2.4+a2.4')
def _(s,P):
  sk=s.mat(0xe0a070);r=s.mat(0xe03c34);w=s.mat(0xf8f4e8,pat=DOTS,pf=.4,pa=.9,pc=0x3a60b0);b=bip(s,P,leg=12,tor=13,sw=7,lt=1.9,style='claw',al=14,hunch=-.05);legs(b,'tube',sk);tors(b,'pear',sk);arms(b,'tube',sk)
  with b.torso():s.g('fu');s.tor((0,1,0),7.4,1.2,r,**CL);strip(s,(0,1,7),P,9,3,r,2);s.el((0,3,6.4),.6,s.mat(0x8a5030))
  with b.head(1.15):s.g('h');s.el((0,4.2,0),(4.6,4.8,4.4),sk,k=1);s.bez((0,2,3.4),(1.6,1.2,6),(3.4,1.6,7.4),1.5,1.2,sk,k=.8);s.tor((3.6,1.7,7.6),1.1,.5,s.mat(0xc05048),R=basis((.7,.1,.7)));eyes(s,1.8,5,3.6,1.2,0x302020,'big');[s.bez((x*.8,7,4),(x*2,8.4,3.8),(x*3.6,6.6,2.8),.4,.2,s.mat(DARK)) for x in(-1,1)];s.g('tn');s.tor((0,6.8,0),4.5,1.3,w,R=rx(-.15),**CL);s.g('tk');s.bez((-2,9,3),(0,10.4,4),(2,9,3),1,1,w);v=n_(A(.55,.1,1));s.g('bt');s.cap(A(3.8,1.8,8),A(3.8,1.8,8)+v*8,.8,.8,s.mat(0x7a9a50),**RB);fire(s,A(3.8,1.8,8)+v*9.4,1.4+1.8*P.a,P,h=1.8)
@d('magma_23','マグマおでん番長','串に刺さった三人組。いちばん下がいちばん熱い。',66,0xffb060,'melee','串つき:r4.4!burn;だし汁:p2,burn;三位一体:c2.2,2+c2.4,2.4+c2.8,3;からし投げ:l2!poison')
def _(s,P):
  k=s.mat(0x8a7a88,pat=DOTS,pf=.35,pa=.7,pc=0x3a3040);e=s.mat(0xe0a860,spec=.8);d2=s.mat(0xf8ecd0);w=s.mat(WOOD);t=ph(P)
  with hop(s,P,0,4,.7):
    s.g('sk');s.cap((0,-1,0),(0,37,0),.8,.6,w)
    for i,(y,kd) in enumerate(((6.4,'d'),(17,'e'),(27.6,'t'))):
      s.push((sin(t-i*.7)*(.4+i*.4),y,0),ry(.42+.14*sin(t+i)));s.g('p%d'%i)
      if kd=='d':s.cone((0,-5.4,0),(0,5.4,0),7.4,7.8,d2,o=1.4);[s.cap((x*4,5.8,z*4),(-x*4,5.8,-z*4),.3,.3,e) for x,z in((1,1),(1,-1))];s.el((0,4.6,0),(7.2,1.4,7.2),LAV(s,.4),op=0,k=.5) if 0 else 0
      elif kd=='e':s.el((0,0,0),(6.4,5.6,6),e,k=1)
      else:[s.tri((-6.6,-4,q),(6.6,-4,q),(0,6,q),k,th=1.6) for q in(-1.6,0,1.6)]
      eyes(s,2.3,.6-(kd=='t')*1.6,(7.4,5.4,3.2)[i],1.3,(0x402020,0xffe060,0xffe060)[i],('big','mad','mad')[i],.2);mouth(s,(-2.4,-2,-3.4)[i],(7.4,5.4,3.2)[i],2,P,3);s.pop()
    s.g('st');fire(s,(0,-1,0),5,P,h=.9);[(s.g('a%d'%x),s.bez((x*6,17,0),(x*11,16,2),(x*(11-3*P.a),14+8*P.w,6+7*P.a),1.4,1.6,e)) for x in(-1,1)]
@d('magma_24','赤熱の処刑靴','履かされた者の数だけ踊りを覚えた、焼けた鉄の靴。',58,0xff5040,'assassin','焼け足ステップ:d4,1.2!burn+d4,1.2!burn;かかと落とし:j1.6;死ぬまで踊れ:a2.6!burn')
def _(s,P):
  i=s.mat(0xff5020,emi=.55,hi=0xffe080,metal=.4,spec=1);k=s.metal(0x4a4048);w=s.mat(0xe8d8e8,sss=1.);t=P.ph if P.ph is not None else P.t*1.
  L=[]
  for x in(-1,1):
    q=t+(x>0)*pi;y=max(0,sin(q))*(4 if P.ph is not None else 1.4);z=cos(q)*(4 if P.ph is not None else .6)*x
    if x>0:y+=11*P.w+4*P.a;z+=-3*P.w+12*P.a
    s.push((x*4.4,y,z),rx(-.3*P.w*(x>0)+.35*P.a*(x>0)));s.g('s%d'%x);s.bez((0,6,-3),(0,3,2),(0,1.4,8),2.8,1.8,i,k=1,bul=.3);s.cone((0,1,8),(0,2.6,13),1.6,.2,i,k=1);s.cone((0,5,-4),(0,0,-4.6),1.6,.6,k);s.tor((0,7,-3),2.8,.8,k);s.pop();a=A(x*4.4,y+7,z-3);L.append(a)
  h=A(0,23+2*P.w-3*P.a-8*P.d,-2+5*P.a);s.g('gh');[s.bez(a,(a+h)/2+A(x*2,0,3),h+A(x*2,0,0),1.7,2,w,k=1.4) for a,x in zip(L,(-1,1))];s.cone(h,h+A(0,9,0),5,2.6,w,k=2,**CL);[s.bez(h+A(x*2,8,0),h+A(x*8,9+3*sin(t+x),2),h+A(x*11,13+3*sin(t+x),1),1.2,.7,w,k=1) for x in(-1,1)]
  with hd(s,h+A(0,9,0),P,.95):H(s,P,'mask',s.mat(0xf8f0f4),i,0xff5020,st=1);hairs(s,P,w,13,8,1.3,0,.4)
@d('magma_25','溶鉄のしずく騎手','しずくがしずくに乗っている。落ちる場所は決めてある。',64,0xffa030,'assassin','しずく槍:r5!burn;とけ落ち:k2!burn;跳ねっぱ:j1.6;鉄の雨:R6,1!burn')
def _(s,P):
  l=s.mat(0xff7a20,emi=.6,hi=0xfff0a0,spec=1.4,gloss=44);k=s.metal(0x4a4452);l2=s.mat(0xffc040,emi=.7,hi=0xffffff);kq=sq(P)
  with hop(s,P,0,6):
    s.g('m');s.el((0,7*kq,1),(8.4/kq**.5,7*kq,11),l,k=2,**NO);s.cone((0,9,6),(0,17*kq,12),5,2.6,l,k=2);s.push((0,17*kq,12),ry(.35));s.el((0,0,0),(3.6,3.4,4.6),l,k=1.5);eyes(s,2.4,1,3.4,1.1,0x401010,'mad');s.pop();[s.bez((sin(a)*7,5,cos(a)*8),(sin(a)*9.4,3,cos(a)*10),(sin(a)*8.6,.4,cos(a)*9.4),1.8,.6,l,k=1) for a,_,_ in ring(7)];s.bez((0,8,-9),(0,11,-14),(sin(P.t)*3,6,-18),3,.4,l,k=1.6);s.g('rn');s.bez((-2,13,2),(0,15,8),(0,17,11),.4,.4,k)
    s.push((0,13*kq,-1),rx(.2*P.a-.2*P.w));s.g('r');s.cone((0,-1,0),(0,8,0),3.8,4.4,k,k=1);s.el((0,9,0),(5,2.8,3.4),k,k=1);[s.bez((x*3,0,0),(x*7,-2,3),(x*6,-7,2),1.6,1.2,k) for x in(-1,1)];h=A(7,8+3*P.w,3+4*P.a);s.bez((4.6,9,0),(8,6,-1),h,1.4,1.2,k);s.bez((-4.6,9,0),(-7,6,2),(-2,4,6),1.4,1.2,k);s.g('la');v=n_(A(0,.25-.3*P.a+.6*P.w,1));s.cap(h-v*8,h+v*12,.8,.8,k);s.cone(h+v*11,h+v*20,2.2,.1,l2)
    with hd(s,(0,10.4,0),P,.95):s.g('h');s.el((0,4,0),(4.2,4.6,4.2),k);s.cone((0,7,0),(0,13,-2),3,.2,l2,k=1);s.box((0,4.4,3.8),(3,.7,1),l2,o=.2);s.cap((0,1,4),(0,4,4.4),.5,.5,l2)
    s.pop()
@d('magma_26','焔の外科医','切ったそばから焼いて塞ぐ。患者は減る一方。',66,0xff7060,'assassin','焼灼メス:c2.6,1.8!burn+r3.4!bleed;縫合の火糸:q5!burn;執刀:k2;麻酔の煙:p3,slow;摘出:r4.8!bleed')
def _(s,P):
  c=s.mat(0xe8e0dc);r=s.mat(0xc83430);k=s.mat(0x2c2430);l=LAV(s,.9);g=s.metal(BRASS);b=bip(s,P,leg=15,tor=14,sw=6.6,lt=1.7,style='slash',al=17,hunch=.22);legs(b,'peg',k,k);gown(b,c,r,7,r,1,None,4);tors(b,'coat',c,r);arms(b,'sleeve',c,k,hand=r)
  with b.torso():s.g('bl');s.tor((0,2,0),6,.9,k);[s.cap((x,1,6.4),(x,4,6.4),.6,.4,s.mat(q,emi=.4)) for x,q in((-3,0xff6030),(-1,0x60ff90),(1,0xff6030),(3,0x80a0ff))];s.g('tk');s.cap((0,3,-7),(0,13,-7),3,3,g);s.el((0,14,-7),(2,1.4,2),r)
  with b.head(1.05):H(s,P,'plague',s.mat(0x4a3034),g,0xff8030,hat=k);fire(s,(0,14,0),2.2,P,h=2);s.g('tb');s.bez((0,3,-3),(0,-2,-7),(0,-3,-8),.7,.7,k)
  s.g('ms')
  with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,5,0),.7,.6,g);s.bez((0,5,0),(0,9,1.8),(0,14,0),.9,.1,l,bul=.6)
  s.g('ms2')
  with W(s,b.hL,(-.2,.7,.8)):[s.cap((0,-2,0),(0,8,z*1.2),.4,.3,g) for z in(-1,1)];s.el((0,8.6,0),1.2,l)
