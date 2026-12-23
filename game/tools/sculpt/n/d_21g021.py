from lib import *
@d('g021','砂に沈む大灯籠守','迷った隊商を招く灯。招かれた先は、いつも流砂。',118,0xffb850,'boss','灯火の招き:q9;灯籠おとし:t2.6,3!burn;流砂:p5,slow;鎖灯籠:c5,2.6!burn;砂底の晩灯:R9,1.2!burn',sig='砂底の晩灯')
def _(s,P):
  c=s.mat(0xc09058);r=s.mat(0x8a3444);g=s.metal(GOLD);sa=s.mat(0xe8bc70);l=s.glow(0xffd070);k=s.mat(0x2a1c20);t=P.t;b=bip(s,P,leg=8,tor=22,sw=11,hip=7,lt=2.8,style='staff',al=20,hunch=.2);s.g('sa');z=b.z*.3;s.cone((0,0,z),b.T((0,2,0)),17,8,sa,k=3,o=2,**NO);[s.el((sin(a)*15,1.4,cos(a)*14+z),(5,2.4+sin(t+a)*.4,5),sa,k=3) for a,_,_ in ring(7)];tors(b,'coat',c,g);b.cape(r,20,1.4);arms(b,'sleeve',c,s.mat(0x7a4a38))
  with b.torso():s.g('sc');s.tor((0,20,0),8,2.6,r,**CL);[strip(s,(x,19,7),P,16,2,r,2,x) for x in(-3,2)]
  with b.head(1.4):H(s,P,'hood',c,None,0xffc050,eye='mad',pk=2);s.g('tb');s.tor((0,7.4,0),5.6,1.4,r,R=rx(-.15),**CL);s.el((0,8.4,5.4),1.5,s.mat(0x40e0d0,emi=.4,spec=1.4))
  def LP(p,q,j):
    s.g('L%d'%j);s.cone(p+A(0,q,0),p+A(0,q*1.7,0),q*1.3,.3,g,o=.2);s.cone(p-A(0,q*1.3,0),p-A(0,q,0),q*.8,q*1.1,g,o=.2);s.el(p,(q*.85,q*1.05,q*.85),l);[s.bez(p+A(x*q*.8,-q,zz*q*.8),p+A(x*q*1.25,0,zz*q*1.25),p+A(x*q*.8,q,zz*q*.8),q*.14,q*.14,g) for a,x,zz in ring(6)];s.tor(p+A(0,q*1.9,0),q*.3,q*.12,g,R=rx(pi/2))
  h=A(*b.hR);tp=h+A(0,24,4)+A(0,-12,12)*P.a;s.g('st');s.cap(h-A(0,h[1]-1,0)*(1-P.a),h,1.2,1.2,s.mat(WOOD));s.cap(h,tp,1.2,1,s.mat(WOOD));s.bez(tp,tp+A(0,6,4),tp+A(0,1,8),1,.8,s.mat(WOOD));LP(tp+A(sin(t),-9,8),5.4,0);chain(s,tp+A(0,1,8),tp+A(sin(t),1.4,8),g,3,0,.6)
  for j,(x,y,zz) in enumerate(((-15,18,3),(-11,26,-6),(12,28,-9))):LP(b.T((x+sin(t+j)*1.4,y+cos(t+j)*1.2,zz)),2.8,j+1)
@d('g022','流砂に立つ双面の门番'.replace('门','門'),'前の顔は通せと言い、後ろの顔は通すなと言う。',120,0xe8c890,'boss','通せの剣:c4.8,2.6;通すなの盾:a3.8;ふりむき:k2+c4,3;問答:h3!curse;ふたつの答え:t2.4,2+W',sig='ふたつの答え')
def _(s,P):
  st=s.mat(0xd8b078,pat=VEIN,pf=.09,pa=.5,pc=0x8a6438);bl=s.mat(0x2a6aa0);g=s.metal(GOLD);r=s.mat(0xb8443a);b=bip(s,P,leg=14,tor=22,sw=12,hip=6.4,lt=3.4,style='slash',al=22,hunch=.04);legs(b,'stone',st,st);tors(b,'vee',st,None,NO);arms(b,'plate',g,st)
  with b.torso():
    s.g('kl');[s.box((0,-1-j*3.4,0),(8-j*.3+.4*j,1.6,6),(g,bl)[j%2],o=.4) for j in range(4)];s.tri((-3.6,1,7),(3.6,1,7),(0,-15,8),r,th=.8);s.g('co');[s.tor((0,19-j*2.1,.6),7+j*1.5,1,(g,bl,r)[j%3],R=rx(.22),fl=1.3) for j in range(4)]
    for x in(-1,1):s.g('wg%d'%x);[s.bez((x*7,18-j*3,-6),(x*(17+j),26-j*6,-10),(x*(24-j*2),14-j*8+sin(P.t+j),-10),2.4,.8,(g,bl)[j%2],k=.5,bul=1) for j in range(4)]
  with b.head(1.45):
    s.push((0,0,0),ry(.1));s.g('h');s.el((0,5,0),(5,6,5.4),st,k=1);
    for q,e,kd in((1,0x60e0ff,'glow'),(-1,0xff6040,'mad')):s.push((0,0,0),ry(0 if q>0 else 1.75));s.g('f%d'%q);s.el((0,4.4,3),(3.6,4.6,3),st,k=1);eyes(s,1.7,5.4,5.3,1.1,e,kd,.2);s.cone((0,4.8,5.2),(0,3,6.4),.6,1,st,k=.5);s.el((0,1.8,5.4),(1.5,.4+P.j,.5),s.mat(0x5a3018));s.g('bd%d'%q);s.cone((0,.6,5),(0,-4,6),1.2,.8,(g,bl)[q<0]);s.pop()
    s.g('ne');[s.tri((x*4,10,1),(x*9,8,-1),(x*8,-3,1),(bl),th=1.6) for x in(-1,1)];[s.box((x*7.4,6-j*2.6,0),(1.4,.6,1.6),g,o=.2) for x in(-1,1) for j in range(4)];s.tor((0,9.4,0),5.4,1,g);s.bez((0,10,5),(0,16,6),(0,15,10),1.1,.4,g);s.cone((0,10,0),(0,21,-1),4.4,1.6,(r),o=.8);s.el((0,21,-1),2,g);s.pop()
  h,dv=b.hR,n_(b.dR);s.g('kh')
  with W(s,h,dv):s.cap((0,-4,0),(0,8,0),1.1,1.1,bl);s.bez((0,8,0),(0,14,8),(0,28,1),2.6,.5,g,bul=.7)
  s.g('sd');c=A(*b.hL)+A(-1,2,3);s.push(c,ry(.2)@rx(.1));s.box((0,0,0),(5.6,9,1),g,o=1.6);s.box((0,0,.8),(4.2,7.4,.8),bl,o=1);s.eye((0,1,1.4),2.4,0xffd060,(0,0,1),glow=0,slit=True);s.pop()
@d('g023','蜃気楼の浮き御殿','近づくほど遠ざかる宮殿。中の宴会だけは本物。',116,0xc0a0ff,'boss','幻の矢:B18,2;ずれる御殿:k2.6;宴の酔い:p5,curse;天幕なだれ:t2.6,3;ありもしない宮:W+k2.6',sig='ありもしない宮')
def _(s,P):
  w=s.mat(0xf4e4cc,sss=.5);v=s.mat(0x8a6ad8,spec=.8,sss=.4);g=s.metal(GOLD);p=s.mat(0xf0a0c0,sss=.5);l=s.glow(0xffe0a0);m=s.mat(0xc8e0ff,sss=1.,spec=1.2);t=P.t
  with flo(s,P,11,2.,.6):
    s.push((0,0,0),ry(.12));[(s.g('m%d'%(i%2)),s.tor((0,-6-i*1.6,0),15-i*2.6+sin(t+i)*1.4,1.5,m,fl=.6)) for i in range(4)];s.g('b');s.cone((0,-5,0),(0,0,0),11,16,w,k=1,o=.8);s.tor((0,0,0),16,1.2,g);s.cone((0,0,0),(0,9,0),12,11,w,o=.6);s.tor((0,9,0),11.4,1.2,g);[(s.push((x,4.4,z),ry(a)),s.box((0,0,0),(1.9,3,.8),s.mat(0x4a2a6a),o=1),s.el((0,2.4,.2),(1.9,1.9,.9),s.mat(0x4a2a6a)),s.box((0,0,.6),(1.1,2.2,.4),l,o=.6),s.pop()) for a,x,z in ring(9,12)]
    def dome(x,z,y,r,mm,j):s.g('d%d'%j);s.cone((x,y,z),(x,y+r*.8,z),r*.8,r*.8,w,o=.3);s.el((x,y+r*1.6,z),(r,r*1.02,r),mm,k=1,disp=RIB,amp=.0);s.cone((x,y+r*2.2,z),(x,y+r*3.2,z),r*.6,.15,mm,k=1.6);s.el((x,y+r*3.2,z),r*.16,g);s.tor((x,y+r*.85,z),r*.84,r*.13,g)
    dome(0,-1,9,7.6,v,0);[dome(x*13,zz,0,3.6,p if zz>0 else v,j+1) for j,(x,zz) in enumerate(((-1,6),(1,6),(1,-7),(-1,-7)))]
    s.push((0,19,-1),ry(.3));s.g('fc');s.el((0,2,7),(5,3.6,2),s.mat(0x3a1c58));eyes(s,2.6,2.8,8.2,1.8,0xffe080,'mad',.2);s.bez((-3,0,8.4),(0,-1.4-P.j*2,9),(3,0,8.4),.6,.6,g);s.pop()
    for x in(-1,1):e=A(x*(22-9*P.a),6+sin(t+x)*1.4+11*P.w,9+11*P.a);s.g('a%d'%x);s.bez((x*12,7,2),(x*20,11,3),e,2.2,1.8,v,k=1,**CL);s.tor(lerp((x*20,11,3),e,.8),2.2,.6,g,R=basis(n_(e-A(x*20,11,3))));s.el(e,2.2,w);[s.cap(e,e+A(j*1.5,-1,3),.8,.6,w) for j in(-1,0,1)]
    s.pop()
@d('g024','百年断食のらくだ行者','こぶの中に寺がある。断食が明ける日、世界を食べる。',118,0xf0c890,'boss','行者の杖:r6;砂経文:B18,2,s!curse;こぶ寺の鐘:v5;断食の胃:q9;明けの大食:t3,4+c5,3.4',sig='明けの大食')
def _(s,P):
  m=s.mat(0xb88a58);w=s.mat(0xf0e0c0);r=s.mat(0xd8703a);g=s.metal(GOLD);wd=s.mat(0x7a3a28);q=quad(s,P,L=22,H=17,ch=8,hp=7.4,w=5.6,lt=2.4,neck=(12,12),stride=7);qbody(q,'bulk',m,None,dict(FU,amp=.6));qlegs(q,'hoof',m,s.mat(0x5a4030));qtail(q,'tuft',m,s.mat(0x5a3a28),12);M=(q.F+q.B)/2;s.g('rb');[s.bez(M+A(x*7.4,2,z),M+A(x*8.6,-2,z),M+A(x*6,-6,z),.6,.4,s.mat(0x8a6238)) for x in(-1,1) for z in(-6,-2,2,6)]
  s.g('tp');s.el(M+A(0,7,0),(8.4,5,10),r,k=1,**CL);s.push(M+A(0,12,0),I3)
  for j,(y,rr) in enumerate(((0,8.4),(7.4,6.4),(14,4.6))):s.g('p%d'%j);s.box((0,y+2.4,0),(rr*.7,2.8,rr*.7),w,o=.3);s.box((0,y+2.2,rr*.72),(1.3,1.8,.3),s.mat(0x3a1c18),o=.2);s.g('r%d'%j);[s.tri((x*rr*1.3,y+5,-rr*1.3),(x*rr*1.3,y+5,rr*1.3),(0,y+8.4,0),wd,th=.8) for x in(-1,1)];[s.tri((-rr*1.3,y+5,z*rr*1.3),(rr*1.3,y+5,z*rr*1.3),(0,y+8.4,0),wd,th=.8) for z in(-1,1)];[s.el((x*rr*1.35,y+4.4,z*rr*1.35),.8,g) for x in(-1,1) for z in(-1,1)]
  s.g('sp');s.cap((0,21,0),(0,30,0),.7,.3,g);[s.tor((0,23+j*1.8,0),1.6-j*.3,.35,g) for j in range(4)];s.pop()
  with q.head(1.45):s.g('h');s.el((0,3,0),(3.2,3.6,3.8),m,k=1);s.cone((0,2.6,1.6),(0,1,8),2.7,2,m,k=1,o=.9);s.push((0,.4,3),rx(P.j*.8));s.el((0,-.8,3),(1.9,1,3),m,k=.4);s.pop();[s.bez((x*.9,4.6,3),(x*1.9,3.9,2.8),(x*2.9,4.8,2),.45,.3,s.mat(DARK)) for x in(-1,1)];s.g('e3');s.eye((0,6.4,2.6),1.3,0xff8030,(0,.3,1),glow=0);s.g('bd');[s.bez((x,-1,5),(x*1.4,-6,6),(x*.6,-13+abs(x),4),1.1,.2,w,k=.7) for x in(-1.8,0,1.8)];s.g('jz');[s.el((sin(a)*4.6,-3-1.6*cos(a),-1+cos(a)*4),1.1,wd) for a,_,_ in ring(11)];s.tor((0,6.6,0),3.6,1,r,**CL);[s.el((x*3,6,-1),(1,1.7,.7),m) for x in(-1,1)]
@d('g025','千夜の語り部ジンの大瓶','物語が終わるまで瓶に戻れない。だから終わらせない。',122,0x60d0f0,'boss','語りの拳:t2.6,3;絨毯すべり:d11,3;煙の章:p5,slow;三つの願い:s3,.4+B14,1!curse;千一夜目:k2.6+a5',sig='千一夜目')
def _(s,P):
  v=s.mat(0x3a8ad0,sss=.5,spec=.6);g=s.metal(GOLD);r=s.mat(0xc83a5a);k=s.mat(0x1c1830);sm=s.mat(0x70c0f0,sss=.9);t=P.t;y=22+sin(t)*1.2-P.d*13;z=P.a*10-P.w*5;s.g('bt');s.el((0,6.4,-3),(9.4,6.4,9.4),g,k=1);s.cone((0,11,-3),(0,16,-3),4,2.4,g,k=1.5);s.tor((0,16,-3),3,.8,g);s.cone((0,1.4,-3),(0,0,-3),5,8,g,o=.4);s.tor((0,6.4,-3),9.4,.8,r);[s.el((x,6.4,zz-3),1.4,s.mat((0x40e0a0,0xff6080)[i%2],spec=1.5)) for i,(a,x,zz) in enumerate(ring(8,9.6))]
  s.g('b');s.bez((0,15,-3),(sin(t)*5,20,-7),(0,y+2,z),2.4,7.4,sm,k=3);s.bez((0,16,-3),(9+sin(t),19,2),(6,y,z+3),1.6,3,sm,k=2)
  s.push((0,y,z),rx(.2*P.a-.2*P.w));s.g('b');s.el((0,2,0),(8.4,6,7),v,k=3);s.el((0,13,0),(13.6,8,8),v,k=3);s.g('sh');s.tor((0,2,0),8.6,2,r,**CL);strip(s,(5,1,7),P,12,2.4,r,1)
  for x in(-1,1):h=A(x*(15-6*P.a),7+16*P.w*(x>0),10+12*P.a*(1 if x>0 else .4));s.g('a%d'%x);s.cap((x*13,15,0),(x*20,8,1),5,4,v,k=1);s.cap((x*20,8,1),h,3.9,3.2,v,k=1);s.el(h,4,v,k=1);[s.cap(h+A(j*1.9,-1,2),h+A(j*2,-2,4.4),1.3,1.1,v,k=.6) for j in(-1,0,1)];s.g('br%d'%x);s.cone(lerp((x*20,8,1),h,.45),lerp((x*20,8,1),h,.85),4.3,3.9,g,o=.5)
  with hd(s,(0,18,1),P,1.45):s.g('h');s.el((0,4.4,0),(4.8,5.2,4.8),v,k=1);eyes(s,1.9,5.4,4.3,1.2,0xfff080,'mad');s.cone((0,4.8,4),(0,3.2,6),.7,1.2,v,k=.6);mouth(s,1.4,4.4,2.6,P,5);s.g('bd');s.bez((0,-.6,4),(0,-6,6),(sin(t)*2,-9,3),2,.2,k,k=.8);[s.bez((x*.4,2.8,5),(x*3,3,5.4),(x*5,5,3.6),.7,.12,k) for x in(-1,1)];s.g('ha');s.el((0,9.4,-1),(2.4,2.2,2.4),k);s.bez((0,10,-1),(0,18,-3),(sin(t)*3,14,-11),2,.4,k);s.tor((0,10.4,-1),2,.7,g);[s.tor((x*4.9,2,0),1.5,.4,g,R=rx(pi/2)) for x in(-1,1)]
  s.pop()
@d('g026','玉座ごと来た幼王','座ったまま即位し、座ったまま侵略する。床に足がつかない。',120,0xffc060,'boss','王の指差し:x8;玉座けり:d10,3;近衛の壺:l5!burn;わがまま:a4;だだこねの勅命:B24,2+v4',sig='だだこねの勅命')
def _(s,P):
  g=s.metal(GOLD);bl=s.mat(0x2456a8);r=s.mat(0xc8343c);w=s.mat(0xf8f0e0);sk=s.mat(0xc08a60);k=s.mat(0x1c1c30)
  with walk(s,P,4,14,10,g,bl,3,'claw',R0=10,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.16));s.g('th');s.box((0,2,-1),(12,3.4,11),g,o=1);s.box((0,5.8,0),(9.4,1.4,9),r,o=1,**CL);s.box((0,24,-10),(11,19,2),g,o=1);s.box((0,23,-8),(8.6,16,1.2),bl,o=.8);s.tor((0,40,-8),7,1.7,g,R=rx(pi/2));s.el((0,40,-8),5.6,s.mat(0xff8a30,emi=.5,hi=0xffe0a0));[s.bez((x*5,40,-9),(x*14,46,-10),(x*22,38+sin(P.t),-10),2.4,.5,(g),k=.4,bul=1.4) for x in(-1,1)];[s.bez((x*5,38,-9),(x*13,40,-10),(x*18,32,-10),2,.5,bl,k=.4,bul=1.2) for x in(-1,1)]
    for x in(-1,1):s.g('ar%d'%x);s.box((x*11,11,0),(1.9,1.6,9),g,o=.7);s.push((x*11,11,10),I3,.95);s.el((0,2,0),(2.9,2.9,3),g,k=.6);s.cone((0,1.4,2),(0,1,5),1.8,1.1,g,k=.6);eyes(s,1.4,2.8,2.4,.7,0xff4040);[s.el((sin(a)*3.4,2+cos(a)*3.4,-1.4),1.5,bl) for a,_,_ in ring(9)];s.pop()
    s.push((0,7,0),rx(.2*P.a-.12*P.w));s.g('b');s.cone((0,0,0),(0,8,-1),5.4,3.6,w,k=1,**CL);s.el((0,8,-1),(4.8,3,3.6),w,k=1);[s.tor((0,10-j*1.2,-.6),3.6+j*1.2,.7,(g,bl)[j%2],R=rx(.25)) for j in range(3)];q=sin(P.t*2);[(s.cap((x*2.6,.6,4),(x*2.8,0,9),1.7,1.4,sk),s.cap((x*2.8,0,9),(x*2.8,-4.4+q*x*.9,10+1.4*abs(q)),1.3,1.1,sk),s.el((x*2.8,-5+q*x*.9,11+1.4*abs(q)),(1.4,1,2.2),g)) for x in(-1,1)]
    h=A(8-3*P.a,8+9*P.w,5+11*P.a);s.g('a');s.bez((4.4,9,-1),(8.4,7,1),h,1.6,1.2,sk);s.el(h,1.5,sk);s.bez((-4.4,9,-1),(-8,7,1),(-9,6,5),1.6,1.2,sk);s.g('sc');s.cap(h-A(0,3,0),h+A(0,10-5*P.a,6*P.a),.8,.7,g);s.el(h+A(0,11-5*P.a,7*P.a),1.9,s.mat(0x40e0ff,emi=.4,spec=1.5))
    with hd(s,(0,9.4,-.4),P,1.5):H(s,P,'face',sk,None,0x40a0e0,brow=0x181428,mo=0);s.g('mm');s.el((0,1.8,4),(1.4,.4+P.j*1.4,.6),s.mat(0x6a1c20));s.g('nm');s.el((0,7,-.6),(5,4,5),(bl));[s.tri((x*3.8,9,1.4),(x*7.6,3,.6),(x*5,-3,2),(g),th=1.3) for x in(-1,1)];s.tor((0,7.4,0),4.9,.7,g);s.bez((0,8,4.6),(0,12,5.4),(0,11,8),.9,.3,g)
    s.pop();s.pop()
@d('g027','砂上の処刑獅子舞','十二人がかりの獅子。中には誰もいない。',118,0xff7050,'boss','獅子がぶり:r6.4;布うねり:c5.4,3.2;太鼓の拍子:v4+v4;爆竹:R8,1!burn;千秋楽の大噛み:d12,3+t2.8,2',sig='千秋楽の大噛み')
def _(s,P):
  r=s.mat(0xd8383c);g=s.metal(GOLD);w=s.mat(0xfaf0dc);bl=s.mat(0x2c5ab0);k=s.mat(0x1c1420);C=s.mat(0xd8383c,pat=SPOTS,pf=.14,pa=1,pc=0xf8d060);t=ph(P);n=7;pt=[A(sin(t-i*.8)*(1+i*.7),15-i*.5+sin(t*2-i)*1.2-P.d*8,11-i*5.4+(P.a*7-P.w*4)*max(0,1-i/3)) for i in range(n)]
  for i in range(n-1):
    a,b_=pt[i],pt[i+1];s.g('c');s.el((a+b_)/2,(11-i*.6,8.4-i*.5,4.4),C,k=2.4,**CL);[s.bez((a+b_)/2+A(x*9,2,0),(a+b_)/2+A(x*12,-4,0),(a+b_)/2+A(x*(11.4+sin(t+i)),-10,0),1.7,.7,(w,g)[i%2],k=.6) for x in(-1,1)]
    if i in(1,4,5):
      for x in(-1,1):q=t+i+(x>0)*pi;f=A((a+b_)[0]/2+x*6,max(0,sin(q))*3*(P.ph is not None),(a+b_)[2]/2+cos(q)*2.4*(P.ph is not None));s.g('l%d%d'%(i,x));s.cap(((a+b_)/2)+A(x*5,-4,0),f+A(0,1,0),2.4,1.7,bl,**CL);s.el(f+A(0,1,1),(2,1.6,3),w)
    s.g('sp');[s.tor((a+b_)/2+A(0,8.4-i*.5,0),2.2,.8,(g,bl)[i%2],R=rx(pi/2))]
  s.g('tl');e=pt[-1];[s.bez(e,e+A(x*3,6,-5),e+A(x*7+sin(t+x),14,-7),2.4,.4,(w,g,bl)[j%3],bul=.6) for j,x in enumerate((-1.6,-.8,0,.8,1.6))]
  s.push(pt[0]+A(0,6+4*P.w-2*P.a,5+4*P.a),ry(.3)@rx(.14*P.w-.05));s.g('h');s.box((0,5,0),(9,5,7),r,o=2,k=1);s.box((0,4.4,8.4),(7.6,2,3.6),r,o=1.4,k=1);s.el((0,6.6,12),(2.8,1.8,1.4),g);[s.box((u*2.1,2.2,11.4),(1,1.1,.6),g,o=.2) for u in(-3,-2,-1,0,1,2,3)];s.g('jw');s.push((0,1.4,-2),rx(.12+P.j*.6+.08*sin(P.t*2)));s.box((0,-1.6,6.4),(7.4,1.4,7),k,o=.8);s.box((0,-.4,7),(6.4,.6,6.4),s.mat(0xe06a5a),o=.4);[s.box((u*2.1,.5,13),(1,1.1,.5),g,o=.2) for u in(-3,-2,-1,0,1,2,3)];s.pop();eyes(s,5,9,7,2.4,0x201018,'big',.2);[s.bez((x*2,11.6,7),(x*6,14,7),(x*10,10,5),1.5,.5,w,k=.6,**FU) for x in(-1,1)];s.g('mn');[s.bez((sin(a)*8,6+cos(a)*6,-3),(sin(a)*12,8+cos(a)*9,-4),(sin(a)*14+sin(t+a),4+cos(a)*13,-7),2.4,.5,(w,g)[i%2],k=1,**FU) for i,(a,_,_) in enumerate(ring(13,1,0,2.4))];[s.bez((x*5,10,-1),(x*8,18,-1),(x*5,22,2),1.9,.3,g) for x in(-1,1)];s.pop()
@d('g028','蠍尾の天秤宰相','罪の重さを尾で量る。皿に乗せられた者は、たいてい重い。',118,0xb8a0ff,'boss','天秤の鉄槌:t2.4,2+t2.4,2;罪の針:r7!poison;毒の判例:p5,poison;書類の砂嵐:B20,3,s;最終量刑:q9+r7!curse',sig='最終量刑')
def _(s,P):
  v=s.mat(0x4a3478,spec=.4);m=s.mat(0x2c2440,spec=1.1,gloss=30);g=s.metal(GOLD);w=s.mat(0xf0e4d0);r=s.mat(0xc8344c);sk=s.mat(0xa88a78);t=P.t
  with walk(s,P,8,17,9,m,g,1.6,'claw',up=.8,lean=.4,hz=-3):
    s.g('ab');[s.el((0,1.4,-1-j*3.6),(8.4-j*.5,5-j*.3,3.2),(m),k=.3) for j in range(5)];tl=[A(0,3,-18),A(0,12,-26),A(0,25,-27),A(0,36+2*P.w,-19+4*P.a),A(sin(t)*1.5,40+2*P.w-8*P.a,-6+14*P.a)];[(s.g('t'),s.cap(tl[j],tl[j+1],3.4-j*.4,3-j*.4,m,k=.4),s.g('tr'),s.tor(tl[j+1],3.2-j*.4,.7,g,R=basis(n_(tl[j+1]-tl[j])))) for j in range(4)];s.g('st');e=tl[4];s.el(e,(3,3,3.6),r,k=.5);s.bez(e+A(0,0,2),e+A(0,1,8),e+A(0,-6,10),1.7,.1,g)
    s.push((0,3,5),rx(.14*P.a-.12*P.w));s.g('b');s.cone((0,-2,0),(0,13,0),7.4,5,v,k=1,o=.6,**CL);s.el((0,13,0),(8.4,4.4,5),v,k=1);[s.cone((x*7,14,0),(x*13,19,-1),3.4,1.6,v,**CL) for x in(-1,1)];s.g('fr');s.tri((-3,14,5),(3,14,5),(0,-1,8.4),w,th=1);[s.el((0,10-j*3,6.4+j*.6),.8,g) for j in range(3)]
    H_=[A(x*(13-3*P.a),17+3*sin(t+x*1.2)+(8*P.w-7*P.a)*(1 if x>0 else -.5),6+6*P.a) for x in(-1,1)]
    for x,h in zip((-1,1),H_):s.g('a%d'%x);s.cap((x*7.4,13,0),(x*13,9,1),2.2,2.2,v,**CL);s.cone((x*13,9,1),h,2.2,3.4,v,**CL);s.el(h,1.8,sk);s.g('pn%d'%x);s.cap(h+A(0,1.6,0),h+A(0,3,0),.7,.7,g);[s.cap(h+A(0,1,0),h+A(sin(a)*5,-9,cos(a)*5),.25,.25,g) for a,_,_ in ring(3)];s.el(h+A(0,-9.4,0),(5.6,2.2,5.6),g);s.el(h+A(0,-8,0),(4.8,2,4.8),g,op=1);(s.el(h+A(0,-7,0),(2.6,2.6,2.6),s.mat(BONE)),eyes(s,1,0,0,0) if 0 else 0) if x>0 else [s.box(h+A(0,-8.4+j*1.3,0),(2.8-j*.3,.55,2),w,R=ry(j*.5),o=.1) for j in range(3)]
    with hd(s,(0,14.6,.6),P,1.35):H(s,P,'face',sk,None,0xa050ff,brow=0xe8e0e8);s.g('bd');[s.bez((x,1,3.6),(x*1.2,-4,5),(x*.5,-9+abs(x),4),1.2,.2,w,k=.7) for x in(-1.6,0,1.6)];s.g('ht');[s.tor((0,8+j*1.8,-.4),4.6-j*.5,1.4,(v,g)[j%2],**CL) for j in range(4)];[s.bez((x*4,7,-1),(x*7,3,0),(x*6,-3,2),1.6,1,w,**CL) for x in(-1,1)]
    s.pop()
@d('g029','灼けた図書館の獏スフィンクス','問いを食べ、答えを食べ、最後に答えた人を食べる。',124,0xffa870,'boss','問いかけ:h3!curse;書架なぎ:c5.4,3;まちがい:t3,3!burn;夢すい:q10;答えのない問い:B26,3+a4.6',sig='答えのない問い')
def _(s,P):
  st=s.mat(0xd8a868,pat=LINES,pf=.16,pa=.4,pc=0x9a6a38);bl=s.mat(0x2a5a9a);g=s.metal(GOLD);r=s.mat(0xb03a34);pg=s.mat(0xf4e8cc,pat=LINES,pf=.9,pa=.4,pc=0x8a7450);b_=s.mat(0xff8a40,emi=.5);q=quad(s,P,L=24,H=15,ch=9.4,hp=9,w=7,lt=3.4,neck=(8,8),stride=6);qbody(q,'bulk',st,None,NO);qlegs(q,'paw',st,g);qtail(q,'tuft',st,b_,18);M=(q.F+q.B)/2
  C=[0xa83a3a,0x2c5a8a,0xd09a3a,0x4a7a4a]
  for x in(-1,1):
    f=.35+.1*sin(P.t)+.7*P.w-.5*P.a;s.push(M+A(x*8,7,1),rz(x*(f+.35))@ry(-x*.35));s.g('w%d'%x)
    for j in range(7):l=20-j*1.7;s.push((x*2,1.4+j*-.2,-j*3.2+3),ry(x*j*.13));s.box((x*l*.5,0,0),(l*.5,.8,1.5),s.mat(C[j%4]),o=.3);s.box((x*l*.5,0,.35),(l*.48,.5,1.4),pg,o=.1);s.pop()
    s.pop()
  s.g('cl');[s.tor(q.F+A(0,5-j*1.4,3+j*.7),8+j*.7,1,(g,bl,r)[j%3],R=rx(.5)) for j in range(3)]
  with q.head(1.75):s.g('h');s.el((0,4,0),(4.6,5,4.6),st,k=1);eyes(s,1.9,5,4,1.2,0xffb050,'mad');s.bez((0,3.6,4),(sin(P.t)*1,2,9),(sin(P.t)*2,-3+5*P.w+3*P.a,9+4*P.a),2,1.2,st,k=1,**RB);[s.bez((x*1.6,1.6,4),(x*2.6,.4,6.4),(x*2.4,2.4,8),.6,.08,s.mat(0xffffff)) for x in(-1,1)];s.g('nm');s.el((0,7.6,-.6),(5.4,4.4,5.4),bl);[(s.tri((x*4,10,1),(x*10,5,-1),(x*6.4,-5,2),bl,th=1.4),[s.cap((x*(5+k*.7),7-k*2.8,1.6-k*.1),(x*(8.4-k*.6),6-k*2.6,0),.5,.5,g) for k in range(4)]) for x in(-1,1)];s.tor((0,7.4,0),5.2,.8,g);fire(s,(0,11.6,0),3.2,P,h=2);s.bez((0,8.4,4.8),(0,11,6),(0,10,8),.8,.3,g)
@d('g030','時の墓守 サハラ・ノクス','砂漠の夜そのもの。昼に葬られた者を、毎晩ひとりずつ起こす。',142,0xffd070,'boss','夜の砂鎌:c6,3.6!bleed;星降る墓標:R11,1.2;目ざめの手:p5,curse;砂時計返し:q11!slow;ミイラの行軍:W;千年のまばたき:B28,3,s+a5',sig='千年のまばたき')
def _(s,P):
  n=s.mat(0x24245c,pat=DOTS,pf=.2,pa=1,pc=0xffe8a0);g=s.metal(0xe8b848);w=s.mat(0xe0d0a8,pat=STRIPE,pf=.3,pa=.5,pc=0x9a8458);sa=s.mat(0xf0c070);l=s.glow(0xffe080);k=s.mat(0x140e24);t=P.t;b=bip(s,P,leg=16,tor=24,sw=12,hip=6.4,lt=3,style='slash',al=26,hunch=.12);gown(b,n,g,17,s.mat(0x4a2a6a),0,dict(CL,amp=1.),1);b.cape(n,30,1.8);tors(b,'vee',w,None,RB);arms(b,'tube',w,None,hand=g);[(s.g('bg%d'%x),s.cone(lerp(el,h,.3),lerp(el,h,.85),3.4,3,g,o=.5)) for x,el,h in((1,b.elR,b.hR),(-1,b.elL,b.hL))]
  with b.torso():
    s.g('co');[s.tor((0,21-j*2,.6),7+j*2,1.1,(g,s.mat(0x2a8a9a),g,s.mat(0xc84a3a))[j%4],R=rx(.25),fl=1.3) for j in range(4)];s.g('hg');s.push((0,8,9),I3);[s.cone((0,y,0),(0,y+1,0),4,4,g,o=.2) for y in(-6,5)];s.el((0,-2.4,0),(3,3,3),s.mat(0xc0e8ff,spec=2,sss=.9),k=1);s.el((0,3,0),(3,3,3),s.mat(0xc0e8ff,spec=2,sss=.9),k=1);s.el((0,-3,.8),(2.4,2,2.6),s.glow(0xffc850));s.pop()
    for x in(-1,1):s.g('sh%d'%x);s.el((x*14,20,0),(5.4,4,5.4),g,k=.6);s.bez((x*14,22,0),(x*20,30,-3),(x*15,37,-2),2.2,.3,g)
  with b.head(1.55):s.g('h');s.el((0,4.4,0),(4,4.8,4.4),k,k=1);s.cone((0,3.8,2),(0,1.6,10),2.5,1.2,k,k=1.2,o=.6);s.push((0,1.8,2),rx(P.j*.6));s.cone((0,-.4,0),(0,-.6,6.4),1.7,.7,k);s.pop();[s.cone((x*2.2,7,-1),(x*3.4,18,-2),1.9,.2,k) for x in(-1,1)];[s.cone((x*2.2,8,0),(x*3.2,16,-1),1.1,.1,g) for x in(-1,1)];eyes(s,2.2,5,3.2,1.2,0xffd050,'mad');s.g('nm');[(s.tri((x*3.6,8,-1),(x*8.6,4,-3),(x*6.4,-7,0),n,th=1.6),[s.cap((x*(4+j*.7),6-j*3,-.6),(x*(7.6-j*.4),4.4-j*3,-1.8),.5,.5,g) for j in range(4)]) for x in(-1,1)];s.g('mo');s.tor((0,14,-5),8,1.1,g,R=rx(pi/2));s.el((0,14,-5),(6.6,6.6,.8),s.mat(0xf4ecc0,emi=.45));[s.cone((sin(a)*8.6,14+cos(a)*8.6,-5),(sin(a)*12,14+cos(a)*12,-5),1.1,.1,g) for a,_,_ in ring(12)]
  h,dv=b.hR,n_(b.dR);s.g('sy')
  with W(s,h,dv):s.cap((0,-15,0),(0,20,0),1.2,1.1,s.mat(0x3a2a4a));s.bez((0,19,0),(0,29,10),(0,12,25),2.6,.2,g,bul=1.4);s.bez((0,18.4,1),(0,25,10),(0,12,24),.7,.2,s.metal(0xffffff));s.el((0,20,0),2.4,s.mat(0x40e0ff,emi=.5,spec=1.4))
  s.g('or');o=A(*b.hL)+A(-1,5+sin(t),3);s.el(o,3.4+P.w,s.mat(0xffd070,emi=.6,hi=0xffffff));[s.el(o+A(sin(t+j*2.1)*6,cos(t+j*2.1)*2,cos(t+j*2.1)*6),1.1,l) for j in range(3)]
@d('g031','返却期限切れの大蔵書票','三百年返されていない本の山が、借り主を迎えに来た。',116,0xf0b080,'boss','延滞本の山:t3,4;しおり紐しばり:q8!slow;背表紙パンチ:c4.4,2.8;督促状:s9,.18!curse;全巻一括返却:W+v5',sig='全巻一括返却')
def _(s,P):
  C=[0xa83a3a,0x2c5a90,0xd09a3a,0x4a7a4a,0x7a4a8a,0xc86a3a,0x2a8a8a];pg=s.mat(0xf4e8cc,pat=LINES,pf=.9,pa=.5,pc=0x9a8a68);g=s.metal(GOLD);r=s.mat(0xe03c4c);t=P.t
  def bk(p,z,c,R,op=0):s.push(p,R);s.box((0,0,0),z,s.mat(c),o=.5);s.box((.3,0,.4),(z[0]*.96,z[1]*.7,z[2]*.96),pg,o=.1);s.box((-z[0]*.4,0,z[2]*.98),(.5,z[1]*1.02,.3),g,o=.1);s.pop()
  b=bip(s,P,leg=12,tor=22,sw=11,hip=6,lt=3,style='smash',al=21,hunch=.12)
  for x,h,kn,f in b.legs:s.g('l%d'%x);bk(lerp(h,kn,.5),(3.4,2.4,3),C[1+x],ry(.3));bk(lerp(kn,f,.3),(3.8,2.4,3.2),C[3+x],ry(-.2));bk(f+A(0,1.4,1),(4.6,1.7,5),C[5],ry(.1))
  with b.torso():
    for j in range(8):s.g('t%d'%j);bk((sin(j*2.1)*1.6,1+j*2.8,cos(j*1.7)*1),(8.6+3*sin(j/7*pi)+(j>4)*1.6,1.35,6.4),C[(j*3)%7],ry(sin(j*1.3)*.3+.02*sin(t+j))@rz(.04*(-1)**j))
    s.g('rb');[s.bez((x,22,6),(x*1.6,12,10.4),(x*2+sin(t+x),-3,9),1.1,.9,r,bul=.2) for x in(-3,3)]
    [(s.g('s%d'%x),bk((x*13,21,0),(4.4,1.9,4.4),C[3+x],rz(x*.4)),bk((x*13.4,24,0),(3.6,1.6,3.8),C[5-x],rz(x*.2))) for x in(-1,1)]
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);[bk(lerp(a_,b_,u),(2.6,1.4,2.4),C[(j+x)%7],basis(n_(b_-a_))@ry(j)) for j,(a_,b_,u) in enumerate(((sh,el,.35),(sh,el,.8),(el,h,.3),(el,h,.7)))];bk(h,(4.4,3,4),C[2+x],ry(.4))
  with b.head(1.5):s.g('h');s.push((0,5.4,0),rx(-.1-.25*P.j));s.box((0,1.6,2),(6.4,1.1,5.6),s.mat(0x6a2434),o=.3);s.box((0,.4,2.2),(5.8,.9,5.2),pg,o=.1);s.pop();s.push((0,2,0),rx(.1+.45*P.j));s.box((0,-.6,2),(6.4,.9,5.6),s.mat(0x6a2434),o=.3);s.box((0,.4,2.2),(5.8,.8,5.2),pg,o=.1);s.pop();s.cap((-6.2,3.8,-3.6),(6.2,3.8,-3.6),1.9,1.9,s.mat(0x6a2434));eyes(s,3,9.4,4.4,1.7,0xffc040,'mad');[s.tor((x*3,9.4,5.6),2.4,.4,g,R=rx(pi/2)) for x in(-1,1)];s.bez((2,3.6,7),(3,-1,10),(5+sin(t),-6,9),1,.7,r)
@d('g032','活版印刷の王城機関','同じ文章を百万部刷り、逆らう者の名を誤植で消す。',118,0xb0b8d0,'boss','プレス:t2.8,3;活字散弾:s10,.16;ローラー轢き:d11,3;インク霧:p5,curse;百万部:R12,1',sig='百万部')
def _(s,P):
  i=s.metal(0x4a5268);g=s.metal(GOLD);w=s.mat(0x6a4228);pp=s.mat(0xf4ecd8,pat=LINES,pf=1,pa=.6,pc=0x24203c);k=s.mat(0x1c1a30,spec=1.4);r=s.mat(0xb83a44);t=P.t+(P.ph or 0)+P.a*4;pr=6*P.w-5*P.a+.5*sin(P.t)
  with walk(s,P,4,13,8,i,g,2.6,'claw',R0=11,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.16));s.g('b');s.box((0,2,0),(13,3.4,11),w,o=.6);s.box((0,6.4,1),(10.4,1,9),i,o=.3);[s.cap((x*11,5,-3),(x*11,36,-3),2.2,1.9,i,**dict(RIB and RB)) for x in(-1,1)];s.box((0,36,-3),(15,3.2,4.4),w,o=.8);s.box((0,40,-3),(10,1.4,3.4),g,o=.4);[s.cone((x,41,-3),(x,46-abs(x)*.3,-3),1.6,.1,g) for x in(-8,-4,0,4,8)]
    s.g('sc');s.cap((0,20+pr,0),(0,40,-2),2.4,2.4,i,**RB);s.g('pl');s.box((0,18+pr,1),(10,2.4,8),i,o=.5);[s.box((x*2.6,15.2+pr,1+z*3),(1,.7,1),k,o=.1) for x in(-3,-2,-1,0,1,2,3) for z in(-2,-1,0,1,2)];s.g('hd');s.push((0,28+pr*.6,-2),ry(t*.3));s.cap((-13,0,0),(13,0,0),1.1,1.1,w);[s.el((x*13,0,0),2,g) for x in(-1,1)];s.pop()
    s.push((0,36,1.6),ry(.14));eyes(s,4,.2,1,1.9,0xffa040,'mad',.1);s.pop();s.g('ro');[s.cap((-9,9.4,13+q*3),(9,9.4,13+q*3),1.9,1.9,(k,r)[q]) for q in(0,1)];s.g('pp');pt=[A(0,8,3),A(0,8.6,12),A(0,5+sin(P.t),19+4*P.a),A(0,-3,21+5*P.a),A(0,-9,16+6*P.a)];[(s.tri(a+A(-7,0,0),a+A(7,0,0),b_+A(-7,0,0),pp,th=.4),s.tri(a+A(7,0,0),b_+A(-7,0,0),b_+A(7,0,0),pp,th=.4)) for a,b_ in zip(pt,pt[1:])];gear(s,(14,12,-3),6,g,t,rz(pi/2),12,1.3,'g1');gear(s,(14,23,-3),4.4,i,-t*1.4,rz(pi/2),9,1.3,'g2')
    for x in(-1,1):e=A(x*(22-9*P.a),13+14*P.w,9+11*P.a);s.g('a%d'%x);s.cap((x*13,30,-2),(x*21,22,1),2,1.8,i);s.el((x*21,22,1),2.6,g);s.cap((x*21,22,1),e,1.8,1.6,i);s.box(e,(3.4,2.6,3.4),k,o=.8);s.box(e-A(0,2.6,0),(2.8,.6,2.8),r,o=.2)
    s.pop()
@d('g033','双つ栞の対話集姉弟','片方が問い、片方が答える。会話が途切れると本が閉じる。',116,0xa0c0ff,'boss','姉の問い:h2!slow+s3,.3;弟の答え:c4,2.6+c4,2.6;手つなぎ旋回:a4.2;頁の境い目:x8!bleed;閉じる見開き:q9+t3,3',sig='閉じる見開き')
def _(s,P):
  pg=s.mat(0xf6ecd4,pat=LINES,pf=.9,pa=.5,pc=0x8a7a98);cv=s.mat(0x3a2c6a);g=s.metal(GOLD);t=P.t;ky=[(-1,s.mat(0x4a7ae0),s.mat(0xe8d8f8),0x4080ff,s.mat(0x24306a),1),(1,s.mat(0xe05a78),s.mat(0xf8dcd0),0xff4070,s.mat(0x6a2438),0)]
  y0=(abs(sin(P.ph))*1.6 if P.ph is not None else P.br*.3)-P.d*4;s.push((0,y0,P.a*8-P.w*3),rx(.1*P.a-.1*P.w));o=.2+.06*sin(t)-.3*P.a+.15*P.w
  for x in(-1,1):s.push((0,4,0),rz(-x*(o-.2))@ry(-x*.25));s.g('bk%d'%x);s.box((x*11,0,0),(11,1.2,14),cv,o=.6);s.box((x*10.6,1.7,0),(10,1.1,13),pg,o=.5);[s.cone((x*20,-.4,z*12.4),(x*22,1,z*14),1.7,.9,g) for z in(-1,1)];s.pop()
  s.g('sp');s.cap((0,3.4,-13),(0,3.4,13),2,2,cv);[(s.g('lg'),s.cap((x*12,3,z),(x*13,0,z*1.1),2,1.6,g)) for x in(-1,1) for z in(-9,9)]
  for x,c,sk,e,hr,fem in ky:
    q=sin(t+x*1.4);lean_=x*(-.05+.12*q*.3);s.push((x*8.4,6.4,1),rz(lean_)@ry(-x*.12));s.g('r%d'%x);s.cone((0,0,0),(0,17,0),6.6,3.6,c,k=1,o=.8,**CL);s.el((0,17,0),(5.4,3.4,4),c,k=1);s.tor((0,4,0),6,.7,g);strip(s,(x*2,-1,6),P,7,2,c,5)
    ho=A(x*(9-3*P.a),14+11*P.w,7+11*P.a);hi=A(-x*6.6,13+q*.3+3*P.w,7+5*P.a);s.bez((x*5,17,0),(x*9,14,2),ho,1.8,1.4,c);s.el(ho,1.5,sk);s.bez((-x*5,17,0),(-x*7,13,3),hi,1.8,1.4,c);s.el(hi,1.5,sk)
    with hd(s,(0,18.4,.4),P,1.35):H(s,P,'face',sk,None,e,fem=1);hairs(s,P,hr,15 if fem else 5,9,1.2,5,0 if fem else .8);s.g('bm%d'%x);s.box((0,10.6,-1),(3.6,.8,3.6),cv,o=.2);strand(s,(3,10.4,2),P,6,g,.6)
    s.g('wp%d'%x);tool(s,'pen',ho,(0,-.8-.0*P.a,.3-1.*P.a),g,s.mat(0xffffff),k=1.3) if fem else (s.push(ho,basis(n_((0,.8-.5*P.a,.4+.8*P.a)))),s.cap((0,-3,0),(0,3,0),.9,.9,g),s.box((0,13,0),(.4,10,1.7),s.metal(0xd8e0f0),o=.4),s.pop());s.pop()
  s.pop()
@d('g034','禁帯出の番犬書庫','鎖につながれた書庫が犬の形で唸る。貸出不可。',118,0xf0a050,'boss','書庫牙:r6.4;鎖の届く先:c5.6,3;錠前の鼻先:d10,2.8;本を投げる:l6;絶対禁帯出:q10+a4.6',sig='絶対禁帯出')
def _(s,P):
  w=s.mat(0x5e3422,pat=LINES,pf=.25,pa=.5,pc=0x341a10);i=s.metal(0x6a7288);g=s.metal(GOLD);C=[0xa83a3a,0x2c5a90,0xd09a3a,0x4a7a4a,0x7a4a8a,0xe0d4c0];q=quad(s,P,L=24,H=17,ch=9,hp=8,w=7.4,lt=3,neck=(8,12),stride=8);M=(q.F+q.B)/2;s.push(M,I3);s.g('b');s.box((0,1,0),(1.4,8.4,17),w,o=.4);[s.box((0,y,0),(8.4,1.1,17.4),w,o=.4) for y in(-7.4,1.4,10)];[s.box((0,1,z*17),(8.4,9,1.1),w,o=.4) for z in(-1,1)]
  for x in(-1,1):
    for r in(0,1):
      for j in range(10):h=2.6+((j*7+r*3+x)%4)*.45;s.g('k%d%d%d'%(x,r,j%2));s.box((x*(5+(2.4*P.a if (j+r)%4==0 else 0)),-6+r*8.8+h,-14+j*3.1),(3.2,h,1.3),s.mat(C[(j*3+r+x)%6]),o=.3)
  chain(s,(8.8,8,-15),(8.8,-6,15),i,13,0,1.4);chain(s,(8.8,-6,-15),(8.8,8,15),i,13,0,1.4);s.g('lk');s.box((10,1,0),(1.4,3,3.2),g,o=.6);s.bez((10,4,-2),(10,9,0),(10,4,2),.8,.8,i);s.el((11.4,1.4,0),(.5,1,1),s.mat(DARK));s.pop()
  for j,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%j);s.box(lerp(h,kn,.5),(2.6,5,2.8),w,R=basis(n_(kn-h)),o=.7);s.el(kn,2.6,g);s.box(lerp(kn,f,.5),(2,4.6,2.2),w,R=basis(n_(f-kn)),o=.5);s.box(f+A(0,.8,1.4),(3.2,1.8,4.4),w,o=.8);[s.cone(f+A(j2*1.8,.6,5),f+A(j2*2.2,-.8,8),.9,.1,g) for j2 in(-1,0,1)]
  a=q.B+A(0,8,-8);s.g('t');s.bez(a,a+A(0,2,-8),a+A(sin(P.t*2)*5,12,-10),2,1,w,k=1);s.g('n');s.cap(q.F+A(0,5,4),q.hc+A(0,1,-2),5,4,w,k=1);s.tor(lerp(q.F+A(0,5,4),q.hc,.6),5.8,1.5,i,R=rx(.7));[s.cone(lerp(q.F+A(0,5,4),q.hc,.6)+A(sin(a_)*6,cos(a_)*3,cos(a_)*5),lerp(q.F+A(0,5,4),q.hc,.6)+A(sin(a_)*9.4,cos(a_)*4,cos(a_)*7.4),1,.1,g) for a_,_,_ in ring(8)]
  with q.head(1.7):s.g('h');s.box((0,3.4,0),(4.4,3.8,4.4),w,o=1);s.box((0,3,5.6),(3.2,1.9,3.6),w,o=.7);s.box((0,3.6,9.4),(1.6,1.2,.5),s.mat(DARK),o=.3);s.push((0,.8,1.6),rx(P.j*.65));s.box((0,-.6,4),(2.9,.9,4),s.mat(0xa83a3a),o=.4);s.box((0,.4,4.2),(2.5,.5,3.6),s.mat(0xf4e8cc),o=.1);s.pop();[s.cone((x*2.6,1.4,5+k*2),(x*2.6,-.8,5.2+k*2),.6,.06,s.mat(0xffffff)) for x in(-1,1) for k in(0,1)];eyes(s,2.6,5,4,1.3,0xff9030,'mad');[s.box((x*4.6,7,-1),(.8,3.4,2.2),s.mat((0x2c5a90,0xa83a3a)[x>0]),R=rz(x*-.4),o=.4) for x in(-1,1)]
@d('g035','終章だけの黙示魔本','最後の章しかない本。始まりを読もうとすると、世界が終わる。',118,0xff5070,'boss','終章の一節:b14!curse;頁の刃:s10,.2!bleed;文字ぐるま:B22,3,s;飲みこむ見開き:q10;おしまい:t3.6,4+v6',sig='おしまい')
def _(s,P):
  c=s.mat(0x3a1424,pat=VEIN,pf=.12,pa=.7,pc=0x8a2c44);g=s.metal(0xc89a48);pg=s.mat(0xe8d8b8,pat=LINES,pf=1,pa=.6,pc=0x5a1c28);r=s.mat(0xff3858,emi=.6,hi=0xffd0d0);k=s.mat(0x100a14);t=P.t;o=.5+.07*sin(t)+.25*P.w-.35*P.a
  with flo(s,P,24,2.2,.8):
    s.push((0,0,0),rx(-.15)@ry(.2))
    for x in(-1,1):
      s.push((0,0,-2),ry(-x*o));s.g('c%d'%x);s.box((x*12.4,0,0),(12.4,17,1.4),c,o=.8);[s.box((x*23,y*15,.4),(2.4,2.4,1.6),g,o=.4) for y in(-1,1)];s.box((x*11.6,0,2),(11,15.4,1.6),pg,o=.6);s.g('t%d'%x)
      [s.box((x*(5+j%3*5),10-j*2.4,3.8),(1.9-(j%3)*.3,.5,.25),k,o=.1) for j in range(9)] if x<0 else [s.cone((x*12,0,3.6),(x*12+sin(a)*8,cos(a)*8,3.8),1.2,.2,r) for a,_,_ in ring(9,1,t*.2)]
      s.pop()
    s.g('sp');s.cap((0,-17,-2),(0,17,-2),2.4,2.4,c);s.g('ey');s.el((0,2,1),(6.4,8.4,3.4),k,k=1);s.eye((0,4,2.4),4.4,0xff3050,(0,0,1),glow=0,slit=True);s.el((0,-5,3.4),(4.6,1.4+P.j*3,1.6),s.mat(0x6a1024));[s.cone((u*1.7,-3.8+P.j*2,4.6),(u*1.7,-6,5),.6,.06,pg) for u in(-2,-1,0,1,2)]
    for j in range(6):a=t*.4+j*pi/3;s.push((sin(a)*26,sin(a*2)*8,cos(a)*10+4),ry(a)@rz(.4*sin(a)));s.g('p%d'%(j%2));s.box((0,0,0),(3,4,.25),pg,o=.1);s.pop()
    for x in(-1,1):e=A(x*(19-9*P.a),-12+16*P.w,13+13*P.a);s.g('h%d'%x);s.bez((x*9,-14,0),(x*19,-20,4),e,2.4,1.8,k,k=1);[s.bez(e,e+A(j*2,1,3),e+A(j*2.6,-3,6),1,.12,r) for j in(-1.2,-.4,.4,1.2)]
    s.g('rb');[s.bez((x*2,-16,2),(x*4,-24,4),(x*3+sin(t+x)*3,-31,0),1.4,.7,r) for x in(-1,1)];s.pop()
@d('g036','灯りを消してまわる館長の外套','外套の中に夜を飼う館長。閉館の時刻は、いつも今。',120,0x9090ff,'boss','ステッキの一喝:r7;外套の夜:p5,curse;消灯巡回:k2.8;懐中時計投げ:s3,.4+s3,.4;閉館のお知らせ:q10+B24,2',sig='閉館のお知らせ')
def _(s,P):
  k=s.mat(0x1c1c34);n=s.mat(0x24245a,pat=DOTS,pf=.3,pa=1,pc=0xf0f0ff);g=s.metal(GOLD);w=s.mat(0xf0e8dc);r=s.mat(0x8a2c44);t=P.t;b=bip(s,P,leg=16,tor=24,sw=10,hip=5.4,lt=2.2,style='thrust',al=23,hunch=.12);legs(b,'peg',k,k);s.g('nt');s.cone((0,2,b.z*.3-3),b.T((0,18,-1)),17,8,n,k=1,o=1);opn=.55+.08*sin(t)+.3*P.a
  for x in(-1,1):s.g('c%d'%x);[s.bez(b.T((x*9,21,1)),b.T((x*(17+j*2)*(.7+opn*.5),6,6-j*5)),A(x*(19+j)*(.6+opn*.6)+sin(t+j),1,b.z*.4+9-j*7),3.4,1.7,k,k=1.6,bul=.5,**CL) for j in range(4)]
  tors(b,'coat',k,g);arms(b,'sleeve',k,w);
  with b.torso():s.g('cl');[s.cone((x*4,20,0),(x*9,29,-4),5,1.6,k,**CL) for x in(-1,1)];s.tri((-3.4,20,6.4),(3.4,20,6.4),(0,7,7.4),r,th=.9);[s.tri((0,19,7.4),(x*4.4,21.4,7.4),(x*4.4,16.4,7.4),w,th=.8) for x in(-1,1)];s.g('ch');s.bez((-6,8,8),(0,4,10),(6,9,8),.5,.5,g);[lamp(s,(x*(11+j*3)+sin(t+j),3-j*7,8-j*5),2.2,g,(0x9090ff,0xffd080)[(j+(x>0))%2]) for x in(-1,1) for j in(0,1)]
  with b.head(1.4):s.g('h');s.el((0,4.6,0),(3.8,5.4,4),w,k=1);s.cone((0,4.6,3.4),(0,2.8,7),1.2,.6,w,k=.7);eyes(s,1.7,5.4,3.6,1,0x8080ff,'mad');s.tor((1.9,5.4,4.4),1.7,.35,g,R=rx(pi/2));[s.bez((x*.3,2.2,4.2),(x*2.6,2,4.8),(x*4.4,4,3.6),.8,.12,k) for x in(-1,1)];hairs(s,P,s.mat(0xc8c8d8),7,8,1.1,0);s.g('ht');s.cone((0,8.6,0),(0,9.4,0),7.4,7.2,k,o=.3);s.cone((0,9,0),(0,21,-1),4.4,5.4,k,o=.5);s.tor((0,10.4,0),4.6,1,r);s.el((0,21.4,-1),(5,.8,5),n)
  s.g('st')
  with W(s,b.hR,b.dR):s.cap((0,-5,0),(0,24,0),1,.8,k);s.el((0,-6.4,0),2.2,g);s.cone((0,24,0),(0,29,0),1.3,.1,g)
  c=A(*b.hL)+A(0,-6+sin(t),2);s.g('wt');s.cap(b.hL,c+A(0,3,0),.3,.3,g);s.tor(c,3.2,.7,g,R=rx(pi/2));s.el(c,(2.8,2.8,.9),w);s.cap(c+A(0,0,1),c+A(sin(t*2)*2,cos(t*2)*2,1),.25,.2,k)
@d('g037','墨絵の昇り虎屏風','屏風から出てきた虎。戻る絵は、もう塗りつぶした。',120,0xc0c0d0,'boss','墨爪:c4.8,3!bleed+c4.8,3!bleed;屏風返し:k2.6;筆勢の跳躍:j3.6;にじみ:p5,slow;落款:t3.4,3!curse',sig='落款')
def _(s,P):
  w=s.mat(0xf4f0e4,pat=STRIPE,pf=.19,pa=1,pc=0x181622);k=s.mat(0x181622,spec=.9);g=s.mat(0xe0b858,pat=LINES,pf=.2,pa=.3,pc=0xc09030);r=s.mat(0xd0343c);wd=s.mat(0x3a1c1c);q=quad(s,P,L=23,H=17,ch=8.4,hp=7.6,w=6,lt=3,neck=(6,9),stride=9);qbody(q,'bulk',w,None,dict(FU,amp=.5));qlegs(q,'paw',w,k,dict(FU,amp=.4));a=q.B+A(0,4,-6);s.g('t');s.bez(a,a+A(3,2,-12),a+A(sin(P.t)*5,16,-13),2.4,1.6,w,k=1);s.bez(a+A(sin(P.t)*5,16,-13),a+A(sin(P.t)*7,22,-11),a+A(sin(P.t)*3,24,-7),1.9,.2,k,k=1)
  s.push((0,0,q.B[2]-7),ry(.12));[(s.push(((j-1.5)*13,24,-(j%2)*3.4),ry((-1)**j*.28)),s.g('by%d'%j),s.box((0,0,0),(7,23,1),wd,o=.3),s.box((0,0,.9),(6.2,21.6,.5),g,o=.1),s.g('pt%d'%j),[s.bez((-4+j2*3,-16+j2*5,1.6),(j2*2-2,-4+j*3,1.6),(3-j2,6+j2*4,1.6),1.2,.2,k,bul=.6) for j2 in range(3)] if j!=1 else s.el((0,8,1.4),(4.4,4.4,.4),r),s.pop()) for j in range(4)];s.pop()
  s.g('sm');[s.bez(lerp(q.F,q.B,u)+A(x*4,8,0),lerp(q.F,q.B,u)+A(x*9,15+sin(P.t+u*9),-4),lerp(q.F,q.B,u)+A(x*6,20+sin(P.t+u*9)*2,-11),2.2,.2,k,bul=.5) for u,x in((0,1),(.3,-1),(.55,1),(.9,-1))]
  with q.head(1.6):s.g('h');s.el((0,3.4,0),(5.2,4.8,4.8),w,k=1,**dict(FU,amp=.4));s.el((0,1.8,3.8),(3.2,2.3,2.4),s.mat(0xfaf6ec),k=.8);s.el((0,3,5.8),(1.3,.8,.7),r);mouth(s,.2,5.2,2.4,P,4,h=1.4);[s.cone((x*1.7,1.4,5.4),(x*1.7,-1.4,6),.6,.08,s.mat(0xffffff)) for x in(-1,1)];eyes(s,2.4,4.8,4,1.3,0xffd040,'mad');[(s.el((x*4.2,7.8,-.8),(1.9,1.9,1),k),s.bez((x*4,3,2),(x*7,2,0),(x*8,-1,-2),1.7,.3,s.mat(0xfaf6ec),k=.8)) for x in(-1,1)];s.g('mk');[s.cap((-1.6+abs(y)*.4,7+y,4.4-y*.5),(1.6-abs(y)*.4,7+y,4.4-y*.5),.4,.4,k) for y in(-.9,.4,1.7)];s.cap((0,5.6,4.9),(0,9,3.6),.4,.4,k)
@d('g038','索引の迷路をひく番人蝸牛','殻が迷路の図書館。入った者は「あ」の棚から出られない。',118,0xa0e0b0,'boss','迷路ひき:d9,3.4!slow;索引の壁:y4+x7;角の一瞥:h3;棚くずし:t2.6,4;出口なし:q10+W',sig='出口なし')
def _(s,P):
  m=s.mat(0x7a9a70,spec=.8,sss=.4,pat=DOTS,pf=.3,pa=.4,pc=0xc0d8a0);w=s.mat(0x7a4a2c,pat=LINES,pf=.3,pa=.4,pc=0x4a2814);g=s.metal(GOLD);pg=s.mat(0xf0e4c8);l=s.glow(0xffe0a0);C=[0xa83a3a,0x2c5a90,0xd09a3a,0x4a7a4a,0x7a4a8a];t=ph(P);z=P.a*8-P.w*4;s.g('b');[s.el((0,4+sin(t+i)*.6,13-i*5.4+z*max(0,1-i/3)),(8.4-abs(i-2)*.9,4.6-abs(i-2)*.4,5),m,k=3) for i in range(7)];s.el((0,1.2,-2),(10,1.7,20),s.mat(0xa8c090,spec=.9),k=2)
  c=A(0,24-P.d*6+P.br*.4,-4+z*.3);s.push(c,ry(-.32)@rx(-.12*P.w+.15*P.a));s.g('s');s.cone((-7,0,0),(7,0,0),18,18,w,o=1.4) if 0 else 0
  for j in range(34):a=j*.42;r=17.6-j*.46;s.box((7*0,cos(a)*r,sin(a)*r),(8.4-j*.05,1.2,4.2-j*.07),w,R=rx(a),o=.4)
  s.el((0,0,0),(6.4,16,16),s.mat(0x4a2c1c))
  for x in(-1,1):
    for j in range(26):a=j*.42+.2;r=14.4-j*.42;s.g('k%d%d'%(x,j%2));s.push((x*6.6,cos(a)*r,sin(a)*r),rx(a));s.box((0,0,0),(1.6,1.7+(j%3)*.25,1.2),s.mat(C[j%5]),o=.2);s.pop()
  s.g('wn');[(s.box((8.4,cos(a)*17.4,sin(a)*17.4),(.6,1.2,1.2),l,R=rx(a),o=.1)) for a,_,_ in ring(9)];s.g('dr');s.push((8.4,0,0),I3);s.el((0,0,0),(1.4,3.6,3.6),g);s.eye((1,0,0),2.4,0xffc040,(1,0,.3),glow=0,slit=True);s.pop();s.g('rf');s.box((0,18,0),(4,3,4),pg,o=.3);s.cone((0,21,0),(0,28,0),6,.2,s.mat(0x2a6a5a));s.box((0,18,4.1),(1,1.4,.3),l);s.pop()
  h=A(0,14-5*P.d+4*P.w-2*P.a,20+z);s.g('b');s.bez((0,5,12+z*.6),(0,8,19+z),h,5.4,4.4,m,k=2)
  with hd(s,h,P,1.4):H(s,P,'snail',m,None,0xffb030);s.g('gl');[s.tor((x*3.7,11.6,4.2),2,.35,g,R=rx(pi/2)) for x in(-1,1)];mouth(s,1,3.4,2,P,4);s.g('bw');[s.tri((0,-2,3),(x*5,0,2),(x*5,-4.4,2),s.mat(0xc83c44),th=.9) for x in(-1,1)]
@d('g039','写し絵の貴婦人ドッペルガラ','肖像画の額縁が、覗いた者の姿を塗り替える。',116,0xffb0e0,'boss','塗り替え:h3!curse;扇の額縁:c5,3.2;もう一枚の私:k2.4+k2.4;絵の具の涙:p5,slow;未完成のあなた:q9+t3,3',sig='未完成のあなた')
def _(s,P):
  g=s.metal(0xe0b050);sk=s.mat(0xf8dcd0);d1=s.mat(0xc83a7a);d2=s.mat(0xf8a8c8);cv=s.mat(0x8ab0c8,pat=NOISE and SPOTS,pf=.1,pa=.6,pc=0xf0c0a0);h_=s.mat(0xf0e4f4);t=P.t;PC=[s.mat(c,spec=1.4) for c in(0xff5080,0x40b0ff,0xffd040,0x60d080,0xa060e0)];b=bip(s,P,leg=12,tor=16,sw=6,hip=5,lt=1.5,style='cast',al=18,hunch=.04)
  s.g('sk');z=b.z*.3;s.el((0,8,z),(17,9,14),d1,k=3,**dict(CL,amp=.9));s.cone((0,0,z),(0,9,z),19,17,d1,k=3,o=1.4,**dict(CL,amp=.9));s.tor((0,1.4,z),19,1.1,g);[s.bez((sin(a)*16,13,cos(a)*13+z),(sin(a+.2)*20,8,cos(a+.2)*17+z),(sin(a+.4)*16,5,cos(a+.4)*14+z),1.9,1.9,d2,k=.6) for a,_,_ in ring(9)];[strand(s,(x,3,zz+z),P,3,PC[i%5],1.5,0,0,i) for i,(a,x,zz) in enumerate(ring(12,19))];s.cone((0,10,z),b.T((0,2,0)),13,4,d1,k=2,**CL)
  tors(b,'vee',d1);arms(b,'tube',sk);s.g('sl');[s.el(p,(3.4,2.8,3.4),d2,k=.6,**CL) for p in(b.shR,b.shL)]
  with b.torso():[s.tri((0,13-j*3,4.4),(x*2.6,14-j*3,4.4),(x*2.6,11.6-j*3,4.4),d2,th=.7) for x in(-1,1) for j in range(3)]
  s.push(b.T((0,30,-5)),ry(.18)@rz(.02*sin(t)));s.g('fr');s.tor((0,0,0),17,2,g,R=rx(pi/2)@I3);s.el((0,0,-.6),(16,16,.8),cv);[s.bez((sin(a)*17,cos(a)*17,0),(sin(a+.12)*22,cos(a+.12)*22,0),(sin(a+.3)*18.4,cos(a+.3)*18.4,1),2,.6,g) for a,_,_ in ring(12)];s.g('sm');[s.bez((x,y,.8),(x+3,y+3,1),(x+6,y-1,1),1.7,1,PC[j],bul=.4) for j,(x,y) in enumerate(((-13,3),(6,8),(-11,-7),(7,-6),(-2,11)))];s.pop()
  with b.head(1.25):H(s,P,'face',sk,None,0xe040a0,fem=1,brow=0xb0a0c0);s.g('hr');s.el((0,8,-1),(5,4,5),h_,k=1);s.el((0,14,-1.4),(5.4,7,5.4),h_,k=1);[s.tor((x*5,7-j*3.4,-1),1.7,1.1,h_,R=rz(pi/2)) for x in(-1,1) for j in range(3)];s.g('hf');s.push((2,19,1),rz(-.3));s.cone((0,0,0),(0,.7,0),5.4,5,d1,o=.3);s.bez((0,1,0),(-5,6,-1),(-9,3,-3),1.6,.4,d2,bul=.8,**FE);s.pop();s.g('hm');s.box((0,5.4,4.4),(3.6,1.3,.5),PC[4],o=.6);eyes(s,1.8,5.4,4.8,.8,0xffffff)
  s.g('br')
  with W(s,b.hR,b.dR):s.cap((0,-5,0),(0,11,0),.8,.7,s.mat(WOOD));s.tor((0,11,0),1.2,.4,g);s.bez((0,11,0),(0,15,0),(0,20,1),1.7,.2,PC[int(P.w>0)],bul=1)
  s.g('pl');c=A(*b.hL)+A(-1,1,3);s.push(c,rx(-.5)@ry(.4));s.el((0,0,0),(6,.8,4.6),s.mat(0xc89058));[s.el((sin(a)*3.8,.9,cos(a)*2.8),1.2,m) for m,(a,_,_) in zip(PC,ring(5))];s.pop()
@d('g040','万巻の主 ビブリオマギア','書庫のすべての本を同時に読み終えた存在。次に読むのは、あなた。',142,0xffc860,'boss','万巻の環:B28,3,s;活字の彗星:s11,.18;叡智の光柱:b15;書き換え:h4!curse;書架の壁:W;読了:q11+t4,5',sig='読了')
def _(s,P):
  rb=s.mat(0x5a2468);rb2=s.mat(0x8a3a8a);g=s.metal(0xe8b850);pg=s.mat(0xf8ecd0,pat=LINES,pf=.9,pa=.5,pc=0x8a7450);l=s.mat(0xffd870,emi=.65,hi=0xffffff);C=[0xa83a3a,0x2c5a90,0xd09a3a,0x4a7a4a,0x7a4a8a,0x2a8a8a];sk=s.mat(0xe0c8b0);t=P.t
  with flo(s,P,7,1.8,.6):
    s.g('gd');s.cone((0,24,0),(0,-3,-4),7,18,rb,k=1,o=1,**dict(CL,amp=1.));s.tor((0,-2,-4),17.6,1.3,g);[s.bez((x*5,22,6),(x*7,10,10),(x*10,-2,12),2,1.6,g) for x in(-1,1)];s.tri((-4,22,6.4),(4,22,6.4),(0,-2,15),rb2,th=1);s.el((0,28,0),(12,6.4,7.4),rb,k=2,**CL)
    [(s.g('sh%d'%x),s.push((x*13,31,-1),rz(-x*.35)),[s.box((x*j*.6,j*2,0),(5.6-j*.7,.9,4.6-j*.4),s.mat(C[(j+x)%6]),o=.3) for j in range(4)],s.box((0,-.6,0),(5.8,.4,5),g),s.pop()) for x in(-1,1)]
    for x in(-1,1):
      s.push((x*8,28,-6),ry(x*.2)@rz(x*(.12+.08*sin(t)+.4*P.w-.3*P.a)));s.g('w%d'%x)
      for j in range(9):a=.95-j*.24;L=30-j*2;s.push((0,0,-j*.8),rz(x*(a-.0)));s.g('w%d%d'%(x,j%2));s.tri((x*3,0,0),(x*L,3.4,-2),(x*L*.95,-3.4,-2),pg,th=.5);s.cap((x*3,0,.3),(x*L*.97,2.4,-1.6),.45,.25,g);s.pop()
      s.pop()
    for x in(-1,1):
      e=A(x*(16-7*P.a),20+13*P.w,12+11*P.a);s.g('a%d'%x);s.cap((x*11,28,0),(x*18,20,2),3.2,3.2,rb,k=1,**CL);s.cone((x*18,20,2),lerp((x*18,20,2),e,.9),3,5.6,rb,k=1,**CL);s.tor(lerp((x*18,20,2),e,.9),5.4,.7,g,R=basis(n_(e-A(x*18,20,2))));s.el(e,2.2,sk);[s.cap(e,e+A(j*1.7,2.6,1),.8,.55,sk) for j in(-1,0,1)]
    e=A(16-7*P.a,20+13*P.w,12+11*P.a);s.g('bk');s.push(e+A(0,7+sin(t),2),ry(.4)@rx(.5));[(s.push((0,0,0),rz(-x*.3)),s.box((x*4.6,-.6,0),(4.8,.5,6),s.mat(0x7a1c34),o=.2),s.box((x*4.4,.3,0),(4.2,.7,5.4),pg,o=.2),s.pop()) for x in(-1,1)];s.el((0,3.4,0),1.7,l);s.pop()
    for r,(R_,n,y,sp,ti) in enumerate(((25,10,14,.35,.18),(20,7,40,-.5,-.25))):
      s.push((0,y,0),rx(ti));s.g('o%d'%r);s.tor((0,0,0),R_,.35,l)
      for j in range(n):a=j*2*pi/n+t*sp+P.a*sp*3;s.push((sin(a)*R_,sin(a*2+t)*1.2,cos(a)*R_),ry(a)@rx(.2));s.g('b%d%d'%(r,j%3));s.box((0,0,0),(2.4,3.2,1),s.mat(C[j%6]),o=.3);s.box((.3,0,0),(2.3,2.9,.7),pg,o=.1);s.pop()
      s.pop()
    with hd(s,(0,31,1.4),P,1.55):H(s,P,'face',sk,None,0xffc040,brow=0xf0f0f0);hairs(s,P,s.mat(0xf0f0f4),12,9,1.2,0);s.g('bd');[s.bez((x,1,3.6),(x*1.5,-6,6),(x*.9+sin(t+x)*.6,-14+abs(x)*1.4,4),1.6,.25,s.mat(0xf0f0f4),k=.9) for x in(-3.4,-1.7,0,1.7,3.4)];[s.tor((x*1.85,4.3,4.4),1.5,.3,g,R=rx(pi/2)) for x in(-1,1)];s.g('cr');s.push((0,9,-.6),rx(-.1));s.box((0,0,0),(5.4,1.3,4.6),s.mat(0x7a1c34),o=.3);s.box((0,2,0),(5,.9,4.2),pg,o=.1);s.box((0,3.6,0),(5.4,.9,4.6),s.mat(0x7a1c34),o=.3);[s.cone((x*2.4,4.4,0),(x*3.4,11-abs(x)*1.4,0),1.2,.1,g) for x in(-2,-1,0,1,2)];s.el((0,1.9,4.8),1.4,s.mat(0x60e0ff,emi=.5,spec=1.5));s.pop();s.tor((0,6,-6),11,.8,l,R=rx(pi/2))
