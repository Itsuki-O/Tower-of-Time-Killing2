from lib import *
CLD=dict(disp=NOISE,amp=.9,f=.4)
def cloud(s,c,r,m,n=7,q=0,nm='cl',fl=.62):
  s.g(nm);c=A(*c);s.el(c,(r*.9,r*fl,r*.8),m,k=2,**CLD);[s.el(c+A(sin(a)*r*.75,(.25*sin(a*3+q))*r*.5,cos(a)*r*.6),(r*(.42+.12*((i*3)%2)),r*.44,r*.42),m,k=2,**CLD) for i,(a,_,_) in enumerate(ring(n,1,q))]
@d('storm_00','入道ぐも相撲','雲のまわしをしめた力士。四股をふむと落雷する。',74,0xc0d8ff,'flyer','つっぱり:r2.8+r2.8+r2.8;雷四股:v2!shock;ぶちかまし:d6,2.2',fly=1)
def _(s,P):
  w=s.mat(0xf0f4ff,sss=.5);b_=s.mat(0x8aa8e0);k=s.mat(0x24283c);y=s.mat(0xffe050,emi=.4)
  with flo(s,P,13,1.6,.7):
    s.g('b');s.el((0,2,0),(10,8.6,9),w,k=2,**CLD);[s.el((x*5.6,9,1),(4.6,4.4,4.4),w,k=2,**CLD) for x in(-1,1)];s.g('mw');s.tor((0,-2.6,0),9,1.6,b_);s.box((0,-6,8.4),(2.2,3.4,.8),b_,o=.4);[strand(s,(x*2,-3,9.6),P,5,y,.45,0,0,x) for x in(-2,-1,0,1,2)]
    for x in(-1,1):e=A(x*(13-4*P.a),7+4*P.w*(x>0),8+8*P.a*(1 if x>0 else .3));s.g('a%d'%x);s.bez((x*8,10,0),(x*15,8,2),e,3.4,2.4,w,k=1.5,**CLD);s.el(e,(2.8,3,2),w,k=1);s.bez((x*5,-5,0),(x*9,-9,3),(x*7,-12,3),3.6,2,w,k=1.5,**CLD)
    with hd(s,(0,11,1),P,1.2):s.g('h');s.el((0,3.6,0),(4.8,4.4,4.6),w,k=1);eyes(s,1.9,4.2,4,.9,0xffd040,'mad');mouth(s,1.6,4.2,1.8,P,4);s.g('mg');s.el((0,7,-.6),(4.4,2,4.4),k);s.bez((0,8,-2),(0,12,-1),(0,10,4),1.4,.9,k)
@d('storm_01','風袋のいたち医者','袋から三種類の風を出す。効くのは一つだけ。',62,0xa0f0d0,'flyer','かまいたち:c3.4,1.8!bleed;袋のくち:w8;つむじ薬:p2,slow;三枚風:s3,.4',fly=1)
def _(s,P):
  m=s.mat(0xc8a070);w=s.mat(0xfff4e0);c=s.mat(0x3a8a78);bg=s.mat(0xe8dcc0,pat=SPOTS,pf=.2,pa=.4,pc=0xb8a880)
  with flo(s,P,13,2,.8):
    s.g('bg');k=1+.1*P.br+.25*P.w-.2*P.a;s.bez((-14,6,0),(0,24*k,-9),(14,6,0),1.4,1.4,bg,bul=3.8,k=2,**CL);[s.cone((x*13,7,0),(x*15,4,3+3*P.a),2.2,3,bg) for x in(-1,1)];s.g('b');s.bez((0,8,0),(0,0,-2),(0,-7,-7),4,2.6,m,k=1,**FU);s.el((0,3,1.6),(3,5,2.8),w,k=1);s.bez((0,-7,-7),(0,-9,-13),(5+sin(P.t)*2,-3,-17),2.6,.6,m,k=1.5,bul=.5,**FU);s.g('co');s.el((0,5,0),(5,4,4.4),c,k=.6,**CL)
    for x in(-1,1):e=A(x*12,5+5*P.w,5+9*P.a);s.g('a%d'%x);s.bez((x*4,7,1),(x*8,4,4),e,1.6,1.2,c);s.el(e,1.4,m);s.bez((x*2,-5,-5),(x*5,-9,-2),(x*4,-12,-3),2,1,m)
    s.g('kn');h=A(12,5+5*P.w,5+9*P.a);s.bez(h,h+A(3,7,3),h+A(-1,10,9),1,.1,s.metal(0xd0f0e8),bul=.8)
    with hd(s,(0,9,1.4),P,1.):s.g('h');s.el((0,3,0),(3.8,3.4,4),m,k=1);s.cone((0,2.2,2),(0,1.4,7),2.2,.7,w,k=1);s.el((0,1.6,7.2),.7,s.mat(DARK));[s.el((x*3,6,-.8),1.3,m) for x in(-1,1)];eyes(s,2,3.8,3.2,.9,0x30c090,'mad');s.tor((0,5.4,0),3.7,.7,c);s.el((0,5.8,3.8),(1.5,1.5,.6),s.metal(0xd8e0e8))
@d('storm_02','避雷針こうもり傘','さした人だけに雷が落ちる傘。骨は一本多い。',56,0xffe060,'ranged','呼び雷:t1.2,2!shock;傘ひらき:a2.2;しずく切り:s4,.24',fly=1)
def _(s,P):
  k=s.mat(0x2c2c58,spec=.8);y=s.mat(0xffe050,emi=.4);g=s.metal(GOLD);o=1-.3*P.w+.15*P.a
  with flo(s,P,16,2.2):
    s.push((0,4,0),rz(.06*sin(P.t))@rx(-.1));s.g('u');n=9;R_=13*o;[(s.tri((0,12,0),(sin(a)*R_,3,cos(a)*R_),(sin(a+2*pi/n)*R_,3,cos(a+2*pi/n)*R_),(k,s.mat(0x3c3c78,spec=.8))[i%2],th=.7),s.cap((sin(a)*R_,3,cos(a)*R_),(sin(a)*R_*1.08,0,cos(a)*R_*1.08),.45,.1,g)) for i,(a,_,_) in enumerate(ring(n))];s.g('t');s.cap((0,12,0),(0,18,0),.8,.5,g);s.el((0,18.4,0),1.4,y);s.g('sh');s.cap((0,11,0),(0,-13,0),.8,.8,s.mat(WOOD));s.bez((0,-13,0),(0,-18,1),(0,-15,5),.9,.9,s.mat(WOOD));s.push((0,-6,1),ry(.42));s.g('f');s.el((0,3,1),(4.8,4.4,3.6),k,k=1);eyes(s,2,3.6,4.2,1.6,0xffe050,'big');s.el((0,.6,4.4),(1.6,.5+P.j,.6),s.mat(0xe04870));s.pop();s.pop();s.g('zz');[s.bez((x*12,2,4),(x*14,-2+sin(P.t*3),4),(x*11,-6,5),.5,.15,s.glow(0xfff0a0)) for x in(-1,1)]
@d('storm_03','ふうじん凧','糸の切れた凧。だれが揚げていたのかは凧も知らない。',72,0xf06050,'ranged','大風袋:w8;凧糸からめ:q7;尾ひれ鞭:c4,1.8;急降下:j2.2',fly=1)
def _(s,P):
  w=s.mat(0xf8f0dc);r=s.mat(0xe04038);k=s.mat(0x1c1c2c);b=s.mat(0x2c60b0);y=s.mat(0xf0c040)
  with flo(s,P,20,2.6,.7):
    s.push((0,3,0),ry(.36)@rx(-.12));s.g('k');s.box((0,0,0),(9.6,12,.5),w,o=.3);[s.box((0,yy,.6),(9.8,1.4,.3),r,o=.1) for yy in(-11,11)];[s.box((x*9.2,0,.6),(1,12,.3),b,o=.1) for x in(-1,1)];s.bez((-13,12,-1),(0,16,-4),(13,12,-1),.7,.7,s.mat(WOOD));s.g('fc');s.el((0,1,1),(6.8,7,1.2),r);[s.bez((x*1,4.6,2.4),(x*4,8,2.4),(x*7,4,1.8),1.2,.3,k,bul=.5) for x in(-1,1)];eyes(s,3,2.2,2.2,2,0x202028,'big',.1);s.el((0,-.4,2.2),(1.6,1.2,1),y);s.el((0,-4,1.8),(4,1.3+P.j,.8),k);[s.box((u*1.4,-3.6+P.j*.5,2.6),(.6,.7,.3),w,o=.1) for u in(-2,-1,0,1,2)];[s.cone((x*4,7.4,1),(x*5.4,12.4,1.6),1.2,.1,y) for x in(-1,1)]
    for x in(-1,0,1):
      p=[A(x*7+sin(P.t+i*.9+x)*(1+i*.5),-12-i*3.4,-i*.6+3*P.a*i*.4) for i in range(5)];s.g('t%d'%x);[(s.tri(p[i]+A(-1.4,0,0),p[i]+A(1.4,0,0),p[i+1]+A(-1.4,0,0),(r,w)[i%2],th=.4),s.tri(p[i]+A(1.4,0,0),p[i+1]+A(-1.4,0,0),p[i+1]+A(1.4,0,0),(r,w)[i%2],th=.4)) for i in range(4)]
    s.pop()
@d('storm_04','いなびかりの一筆','雷が筆のように空へ線を引き、線が生き物になった。',58,0xffff80,'ranged','ひと筆雷:b10!shock;とめ・はね:s2,.3;はらい:c3.2,2.2;書き損じ:k1.8',fly=1)
def _(s,P):
  y=s.mat(0xfff060,emi=.75,hi=0xffffff);v=s.mat(0x8060f0,emi=.4);t=ph(P)
  with flo(s,P,17,1.6):
    pt=[A(sin(i*2.1+0)*(5+i*.4)*(1 if i else .4),13-i*4.6,3-i*1.4+cos(i*2+t)*1.) for i in range(7)];s.g('o');[s.cap(pt[i],pt[i+1],3.2-i*.4,2.8-i*.4,v) for i in range(6)];s.g('b');[s.cap(pt[i]+A(0,0,1.6),pt[i+1]+A(0,0,1.6),2-i*.25,1.7-i*.25,y) for i in range(6)]
    for x,j in((1,1),(-1,1),(1,3),(-1,3)):a=pt[j];q=sin(t*2+x+j);e=a+A(x*(9-j),3+q+4*P.w,2+8*P.a);s.g('b%d%d'%(x,j));s.cap(a,(a+e)/2+A(0,2+q,0),1.2,.9,y);s.cap((a+e)/2+A(0,2+q,0),(a+e)/2+A(x*2,-1,1),.9,.8,y);s.cone((a+e)/2+A(x*2,-1,1),e,.9,.1,y)
    with hd(s,pt[0]+A(0,-1,1),P,1.):s.g('h');s.el((0,3,0),(4,3.4,3.6),v,k=1);s.el((0,3,1.4),(3.2,2.6,3),y);eyes(s,1.7,3.4,4,1.1,0x4020c0,'mad');[s.cone((x*2,5,0),(x*6,11+sin(P.t+x),-2),1.3,.1,y) for x in(-1,1)]
@d('storm_05','天気図の魔女','前線を引き、低気圧を置く。傘は忘れさせる。',64,0x90a0ff,'ranged','寒冷前線:x6!slow;低気圧うず:B14,2,s;にわか雨:R8,1;台風の目:q8!shock',fly=1)
def _(s,P):
  c=s.mat(0x3a4a90,pat=LINES,pf=.18,pa=.6,pc=0x90b0ff);w=s.mat(0xf0f4ff);r=s.mat(0xf05060);sk=s.mat(0xe0d0e8);b_=s.mat(0x4080ff)
  with flo(s,P,8,2,.7):
    s.g('d');s.cone((0,-7,-1),(0,7,0),9,3,c,k=1,o=.8,**CL);[s.tri((sin(a)*9,-6,cos(a)*9-1),(sin(a+.5)*9,-6,cos(a+.5)*9-1),(sin(a+.25)*10,-10.6,cos(a+.25)*10-1),(b_,r)[i%2],th=.6) for i,(a,_,_) in enumerate(ring(12))];s.el((0,8,0),(4.6,4,3.6),c,k=1)
    for x in(-1,1):e=A(x*(9-3*P.a),9+7*P.w,5+8*P.a);s.g('a%d'%x);s.bez((x*4,10,0),(x*9,8,1),e,1.5,1.2,c);s.cone(lerp((x*9,8,1),e,.3),e,1.6,3,c,**CL);s.el(e,1.3,sk)
    with hd(s,(0,10.6,0),P,1.):H(s,P,'face',sk,None,0x5060ff,fem=1,brow=0x8090c0);hairs(s,P,w,15,9,1.3,5,.4);s.g('ht');s.push((0,9,0),rx(-.1));s.el((0,0,0),(9,1.2,9),c);cloud(s,(0,4,0),6.4,w,7,P.t*.2,'hc',.7);s.cone((1,7,0),(3,13,-2),3,.4,w,k=1,**CLD);s.pop()
    s.g('sw');[s.tor((13*sin(P.t*.6+i*2.1),4+i*4,13*cos(P.t*.6+i*2.1)),2.4,.6,(r,b_,w)[i],R=rx(pi/2)@ry(i),fl=.8) for i in range(3)]
@d('storm_06','ひょう砲の雲亀','甲羅は積乱雲。首をひっこめると、ひょうが飛び出す。',78,0x90b0e0,'melee','ひょう砲:s7,.24;甲羅あらし:a3;のしのし雷:y2!shock')
def _(s,P):
  w=s.mat(0xd8e0f4,sss=.5);dk=s.mat(0x6a7aa8,sss=.4);m=s.mat(0x4a7a8a);b=s.mat(0xe0dcb8);y=s.glow(0xfff080);i=s.mat(0xd8f4ff,spec=1.6);q=quad(s,P,L=18,H=9,ch=7.6,hp=7,w=6.6,lt=2.6,neck=(1,10),stride=4);M=(q.F+q.B)/2;s.g('b');s.el(M+A(0,1,0),(9,5,14),m,k=1);s.cap(q.F,q.hc+A(0,1.6,-1),3.6,3,m,k=1.5);qlegs(q,'pillar',m,b,SC_);cloud(s,M+A(0,6,0),14,dk,9,0,'c1',.4);cloud(s,M+A(0,11,-1),11,w,8,1,'c2',.6);cloud(s,M+A(0,17,-1),6.4,w,6,2,'c3',.7);s.g('z');[s.cap(a_,b_,.5,.4,y) for a_,b_ in((M+A(12,5,3),M+A(13,2,4)),(M+A(13,2,4),M+A(11.6,1.6,5)),(M+A(11.6,1.6,5),M+A(12.6,-2,6)))];[(s.g('ho%d'%j),s.tor(M+A(sin(a)*8,12,cos(a)*8+1),2,.7,dk,R=basis(n_(A(sin(a),.5,cos(a))))),s.el(M+A(sin(a)*8.4,12.2,cos(a)*8.4+1),1.5,i)) for j,a in enumerate((.1,1.,-1.2))]
  with q.head(1.25):H(s,P,'tort',m,b,0xffe060,D=SC_);[s.cone((x*1.4,6,0),(x*2.4,9,-1.4),.9,.1,y) for x in(-1,1)]
@d('storm_07','らいめい三連太鼓牛','背の三つの太鼓が勝手に鳴る。鳴るたび走る。',80,0xffc860,'melee','三連雷:t1.6,3!shock;太鼓突き:d9,2;角ふりあげ:c3,2.6;とどろき:v4')
def _(s,P):
  m=s.mat(0x3a3a68);w=s.mat(0xf4ead4);r=s.mat(0xc83840);g=s.metal(GOLD);y=s.mat(0xffe050,emi=.4);q=quad(s,P,L=20,H=15,ch=8.6,hp=7,w=5.6,lt=2.7,neck=(3,9),stride=7);qbody(q,'bulk',m,None,FU);qlegs(q,'hoof',m,y,FU);qtail(q,'tuft',m,y,13);M=(q.F+q.B)/2
  s.g('ring');s.push(M+A(0,14,-2),rx(-.1));s.tor((0,0,0),13,.9,g,R=rx(pi/2)) if 0 else s.bez((-14,-6,0),(0,20,0),(14,-6,0),.9,.9,g)
  for j,(x,yy) in enumerate(((-11,1),(0,7.6),(11,1))):p=A(x,yy+(P.br*.4 if j==1 else 0),0);s.push(p,rx(pi/2)@I3);s.g('d%d'%j);s.cone((0,-2.6,0),(0,2.6,0),5,5,r,o=.5);[s.cone((0,z*2.8,0),(0,z*3.2,0),5,4.8,w,o=.2) for z in(-1,1)];[s.tor((sin(a)*2,3.4,cos(a)*2),1.4,.4,s.mat(DARK)) for a,_,_ in ring(3)];s.pop()
  s.pop()
  with q.head(1.35):s.g('h');s.el((0,3,0),(4.4,4.4,4.4),m,k=1,**FU);s.cone((0,2,2),(0,.6,7.4),3.2,2.6,s.mat(0x7a7aa8),k=1.4,o=.8);s.tor((0,-.4,8.4),1.5,.4,g,R=rx(.3));eyes(s,2.8,4.4,3.2,1,0xffe050,'mad');[(s.cap((x*3,6,0),(x*8,7,1),1.5,1.1,y),s.cap((x*8,7,1),(x*7,11,2),1.1,.8,y),s.cone((x*7,11,2),(x*11,16,2),.9,.1,y)) for x in(-1,1)];tuft(s,(0,7,0),(0,1,.5),5,1.6,s.mat(0x5a5a98),6)
@d('storm_08','羽衣の気流乗り','一枚の布で嵐を乗りこなす。落ちたことはまだない。',60,0xffb0e0,'flyer','急上昇げり:j1.6;羽衣流し:c4,2;気流返し:w6',fly=1)
def _(s,P):
  sk=s.mat(0xe8c0a0);c=s.mat(0xe05a90);w=s.mat(0xffd0ec,sss=.8);h_=s.mat(0x2c2448);g=s.metal(GOLD);t=P.t
  with flo(s,P,15,2.6,1.2):
    s.push((0,0,0),rx(.25-.5*P.a));s.g('b');s.el((0,6,0),(4,4,3),c,k=1);s.cone((0,4,0),(0,-3,-2),3.4,4.4,c,k=1,**CL);[(s.g('l%d'%x),s.bez((x*1.8,-2,-2),(x*2.4,-7,-3-x*2+4*P.a*(x>0)),(x*2,-10+6*P.a*(x>0),-8-x*2+18*P.a*(x>0)),1.7,1,sk),s.el((x*2,-10+6*P.a*(x>0),-8-x*2+18*P.a*(x>0)),1.4,g)) for x in(-1,1)]
    H_=[A(x*(10-2*P.a),11+3*P.w+sin(t+x)*1.,1-3*P.a) for x in(-1,1)];[(s.g('a%d'%i),s.bez((x*3.4,8,0),(x*7,7,2),H_[i],1.2,1,sk),s.el(H_[i],1.2,sk)) for i,x in enumerate((-1,1))]
    s.g('ro');p=[H_[0]+A(-8,-9+sin(t),-6),H_[0],A(-7,20+sin(t+1),-9),A(0,23+sin(t+2),-11),A(7,20+sin(t+3),-9),H_[1],H_[1]+A(9,-8+sin(t+2),-7),H_[1]+A(14,-3+sin(t+3)*2,-14)];[(s.tri(p[i],p[i+1],p[i]+A(0,-3.4,1),w,th=.4),s.tri(p[i+1],p[i]+A(0,-3.4,1),p[i+1]+A(0,-3.4,1),w,th=.4)) for i in range(7)]
    with hd(s,(0,9.4,.6),P,.98):H(s,P,'face',sk,None,0xd04090,fem=1);hairs(s,P,h_,7,8,1,5);s.g('bn');[s.tor((x*3,11,-1),1.9,.9,h_,R=rx(pi/2)) for x in(-1,1)];s.bez((-4.4,8.4,2),(0,10,4.8),(4.4,8.4,2),.5,.5,g)
    s.pop()
@d('storm_09','せんこう天馬の骨笛','骨だけの天馬の胸で風が鳴る。聞こえたらもう通りすぎている。',78,0xd0e0ff,'flyer','閃光がけ:d10,1.6!shock;骨笛:v3!curse;翼ばらい:c4,2.6;蹄いかずち:t1.4,2!shock',fly=1)
def _(s,P):
  b=s.mat(0xe8ecf8,spec=.6);y=s.mat(0xa0c0ff,emi=.6);t=P.t;P2=P
  with flo(s,P,14,2.,.8):
    s.g('sp');F=A(0,4,8);B=A(0,3,-9);[s.el(lerp(F,B,u)+A(0,sin(u*pi)*1.4,0),(1.5,1.6,1.4),b) for u in np.linspace(0,1,9)];[(s.g('r'),s.bez(lerp(F,B,u)+A(0,1,0),lerp(F,B,u)+A(x*6.4,-2,0),lerp(F,B,u)+A(x*2,-8,1),.75,.3,b)) for u in(0,.14,.28,.42,.56) for x in(-1,1)];s.g('co');s.el((0,0,4),(2.2,2.2,3.4),y)
    for j,(x,fr) in enumerate(((1,1),(-1,1),(1,0),(-1,0))):q=sin(t+j*1.7)*2;h=A(x*2.6,0,7 if fr else -8);k=h+A(x*1,-5,(4 if fr else -3)+q+5*P.a*fr);f=k+A(0,-7+3*P.a*fr,(-4 if fr else -2)+q+7*P.a*fr);s.g('l%d'%j);s.cap(h,k,1,.8,b);s.el(k,1.3,b);s.cap(k,f,.8,.7,b);s.cone(f+A(0,1,0),f-A(0,1.6,0),.9,1.5,y)
    N=A(0,13+2*P.w,14+3*P.a);s.g('n');[s.el(lerp(F+A(0,1,0),N,u)+A(0,sin(u*pi)*1.5,0),(1.5,1.6,1.5),b) for u in(.15,.35,.55,.75,.95)];[s.bez(lerp(F,N,u)+A(0,2,-1),lerp(F,N,u)+A(0,6,-4),lerp(F,N,u)+A(sin(t+u*5)*2,5,-9),1.2,.1,y) for u in(.3,.55,.8,1)];s.bez(B,B+A(0,2,-6),B+A(sin(t)*4,-5,-13),1.4,.1,y,bul=.7)
    for x in(-1,1):s.g('w%d'%x);f=flap(P);w=A(x*9*cos(f*.7),9+9*sin(f),2);r=A(x*2,5,4);s.cap(r,w,1.1,.9,b);T=A(x*20*cos(f*.7),8+20*sin(f),-3);s.cap(w,T,.9,.5,b);[s.bez(lerp(w,T,u),lerp(w,T,u)+A(x*2,-6,-3),lerp(w,T,u)+A(x*(3+u*3),-13+u*4,-6),.65,.1,(b,y)[j%2]) for j,u in enumerate((-.6,-.2,.1,.4,.7,1.))]
    with hd(s,N-A(0,1,0),P,1.05,.35):H(s,P,'dskull',b,y,0x80b0ff,bone=0xf0f4ff,hs=.5) if 0 else (s.g('h'),s.el((0,4,0),(2.8,3.2,3.4),b,k=1),s.cone((0,3.4,2),(0,-1,9),2.2,1.3,b,k=1,o=.6),eyes(s,1.9,4.2,2,1.1,0,'hole'),[s.el((x*1.7,4.2,1.8),.7,s.glow(0x80b8ff)) for x in(-1,1)],s.push((0,-.6,1),rx(P.j*.6)),s.cone((0,0,0),(0,-3,7),1.5,.8,b),s.pop(),s.cone((0,6.4,2),(0,16,7),1,.08,y))
@d('storm_10','かみ鳴り忍','稲光の一瞬だけ姿が見える。見えたときは三人いる。',58,0xc0a0ff,'assassin','分身三連:k1.6+k1.6;手裏雷:s3,.2!shock;落ち身:j1.4',fly=1)
def _(s,P):
  k=s.mat(0x2a2450);y=s.mat(0xfff060,emi=.6);v=s.mat(0x6a50c0);b_=s.metal(0xc0c8e8)
  with flo(s,P,6,1.8,.6):
    b=bip(s,P,leg=13,tor=12,sw=6,lt=1.7,style='slash',al=14,hunch=.4);legs(b,'tube',k,v);tors(b,'vee',k,None,CL);arms(b,'tube',k,v)
    with b.torso():s.g('z');[s.cap(a,c,.5,.4,y) for a,c in(((-4,12,4),(-1,8,5)),((-1,8,5),(2,9,5)),((2,9,5),(0,2,4)))];s.g('sf');[strip(s,(x*2,13,-4),P,17,1.4,y,-14,x*2,'s%d'%x) for x in(-1,1)];s.tor((0,2,0),4.6,1,v)
    with b.head(1.05):s.g('h');s.el((0,4,0),(4.2,4.4,4.2),k,k=1);s.box((0,4.8,3.2),(3,1.1,1),s.mat(0xe0c0a8),o=.3);eyes(s,1.6,4.8,4.1,.8,0xfff060,'mad');s.box((0,7.2,3.4),(3.4,1,.8),b_,o=.2);[s.cone((x*3,7,0),(x*4.6,14,-2),1.2,.1,y) for x in(-1,1)]
    for h,dv in((b.hR,b.dR),(b.hL,A(-.3,.5,1))):
      s.g('k%d'%int(h[0]));dv=n_(dv);p=[h,h+dv*5+A(1.4,0,0),h+dv*6-A(1.4,0,0),h+dv*14];s.cap(p[0]-dv*2,p[1],1,1,y);s.cap(p[1],p[2],1,.9,y);s.cone(p[2],p[3],1.2,.08,y)
@d('storm_11','乱気流の処刑飛行士','墜ちた飛行船の船長。まだ降下の指示を出している。',72,0xe0a070,'assassin','急降下斬り:j2+c3,2.4;爆撃線:y1+t1.4,3;背面とび:k2.2;絶望の警笛:v3!curse',fly=1)
def _(s,P):
  c=s.mat(0x6a4430);k=s.mat(0x24242e);g=s.metal(BRASS);sc=s.mat(0xe8e0d0);bn=s.mat(BONE)
  with flo(s,P,8,2.,.8):
    b=bip(s,P,leg=12,tor=14,sw=7.4,lt=2,style='slash',al=16,hunch=.28);legs(b,'boot',c,k);tors(b,'coat',c,g);arms(b,'tube',c,k);s.g('fu');s.tor(b.T((0,13,0)),5.4,2,s.mat(0xd8c8a8),**FU);[strip(s,b.T((x*2,13,-4)),P,15,1.4,sc,-13,x,'q%d'%x) for x in(-1,1)]
    with b.torso():
      s.g('en');[s.cone((x*3.4,4,-7),(x*3.4,12,-7),2,2.4,g,o=.4) for x in(-1,1)];s.tor((0,8,-10),4.4,.6,g,R=rx(pi/2));s.push((0,8,-11),rz(P.t*4));[s.cone((0,0,0),(sin(a)*9,cos(a)*9,0),.8,1.5,s.mat(WOOD)) for a,_,_ in ring(3)];s.pop()
      for x in(-1,1):f=flap(P,.3,.1);s.g('wg%d'%x);r=A(x*5,10,-6);s.cap(r,r+A(x*17,8+12*f,-3),.8,.4,g);[s.tri(r+A(x*(17*u),(8+12*f)*u,-3*u),r+A(x*17*min(1,u+.33),(8+12*f)*min(1,u+.33),-3),r+A(x*(17*u+2),(8+12*f)*u-11+u*4,-6),s.mat(0xc8b48c),th=.4) for u in(0,.33,.66)]
    with b.head(1.05):s.g('h');s.el((0,4.8,0),(3.6,4,4),bn,k=1);s.el((0,2,1.4),(2.6,2,2.6),bn,k=1);s.el((0,6,-.6),(4.6,4,4.6),c);[s.el((x*4,4,-.4),(1.4,2.6,1.8),c) for x in(-1,1)];[(s.tor((x*1.9,5,3.8),1.6,.5,g,R=rx(pi/2)),s.el((x*1.9,5,3.7),1.3,s.glow(0xff8040))) for x in(-1,1)];mouth(s,1.6,3.6,1.8,P,5)
    s.g('pr')
    with W(s,b.hR,b.dR):s.cap((0,-3,0),(0,4,0),.9,.9,g);s.box((0,12,0),(.5,8.6,2),s.mat(0x8a5a38),o=.6,R=ry(.3));s.cone((0,20,0),(0,25,0),1.6,.2,s.metal(0xc0c8d4))
@d('storm_12','しぐれ小坊主','ひと粒ずつが小坊主。集まると念仏になる。',50,0x90d0f0,'flyer','ひと粒念仏:R4,.8;笠まわし:a2',fly=1)
def _(s,P):
  w=s.mat(0x78b8f0,spec=1.6,gloss=50,sss=.8);c=s.mat(0xe0c078);g=s.mat(0x4a5a7a)
  with flo(s,P,12,2.4):
    s.g('b');s.el((0,-1,0),(5.4,5.8,5.4),w,k=1);s.cone((0,2,0),(0,9,0),4.8,.6,w,k=1);s.g('r');s.el((0,-3.4,0),(5.8,3.6,5.8),g,k=.6,**CL);s.push((0,0,0),ry(.42));eyes(s,1.9,1.2,4.6,1,0,'dot');s.el((0,-1,5.2),(.8,.4+P.j,.4),s.mat(0x203a60));s.pop();s.g('k');s.push((0,6+2*P.w,0),ry(P.t+P.a*3)@rz(.08));s.cone((0,3.4,0),(0,0,0),.6,10,c,o=.3,**dict(RB,amp=.25));s.pop();[(s.g('d%d'%i),s.el((sin(P.t*.6+i*2.1)*11,-3+i*2,cos(P.t*.6+i*2.1)*11),(1.3,1.6,1.3),w),s.cone((sin(P.t*.6+i*2.1)*11,-2+i*2,cos(P.t*.6+i*2.1)*11),(sin(P.t*.6+i*2.1)*11,2+i*2,cos(P.t*.6+i*2.1)*11),1.1,.1,w)) for i in range(3)];s.g('sj');s.cap((6,2,3),(6,-8,5),.5,.5,s.mat(WOOD));s.tor((6,4,3),1.8,.4,s.metal(GOLD),R=rx(pi/2))
@d('storm_13','旗竿の風見竜','船旗が竜のふりをしているうちに、竜になった。',70,0x60d0b0,'flyer','旗なびき:w7;竿おとし:r4.6;信号旗:s4,.3!shock;とぐろ嵐:a3',fly=1)
def _(s,P):
  C=[s.mat(c) for c in(0x30b090,0xf8f0d8,0xe04850,0xf4c040,0x3060b0)];g=s.metal(GOLD);t=P.t
  with flo(s,P,16,1.8,.6):
    p=[A(sin(i*.9+t)*(3+i*.5),9-i*1.6+cos(i*.8+t)*2.4,11-i*4) for i in range(9)]
    for i in range(8):
      a,b=p[i],p[i+1];h=5.4-i*.45;s.g('f');[s.tri(a+A(0,h*q,0),b+A(0,h*q,0),a+A(0,h*(q-.5),0),C[(i+j)%2 if i%3 else 2],th=.8) for j,q in enumerate((1,.5,0,-.5))];[s.tri(b+A(0,h*q,0),a+A(0,h*(q-.5),0),b+A(0,h*(q-.5),0),C[(i+j)%2 if i%3 else 2],th=.8) for j,q in enumerate((1,.5,0,-.5))];s.tri(a+A(0,h,0),b+A(0,h,0),(a+b)/2+A(0,h+4,-1),C[3],th=.5)
    s.g('po');s.cap((0,-12,2),(0,22,-3),.9,.9,s.mat(WOOD));s.el((0,22.6,-3),1.7,g)
    with hd(s,p[0]+A(0,-2,2+4*P.a),P,1.15):s.g('h');s.box((0,3.6,0),(3.4,3.4,3.6),C[0],o=1.2,**CL);s.push((0,2,2),rx(-.1));s.box((0,1.6,3.4),(3,1.3,4),C[1],o=.6);s.pop();s.push((0,1.4,1),rx(P.j*.7));s.box((0,-.4,3.6),(2.6,.8,3.6),C[2],o=.4);s.pop();eyes(s,2.5,5.6,3,1.5,0xffe040,'slit');[s.tri((x*2,6.6,0),(x*5,13,-3),(x*2,6,-3),C[3],th=.7) for x in(-1,1)];[s.bez((x*2,3,7),(x*7,5,9),(x*10,3+sin(t+x)*2,3),.4,.12,C[3]) for x in(-1,1)]
