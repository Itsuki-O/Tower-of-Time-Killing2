from lib import *
LAV=lambda s,e=.7:s.mat(0xff6a20,emi=e,hi=0xffe070)
def smk(s,c,r,q=0x6a606c):s.g("sm");s.el(c,(r,r*.8,r),s.mat(q,sss=.6),k=2,disp=NOISE,amp=1.2,f=.4)
@d('g061','火縄砦の砲身犀','角のかわりに大筒を生やした犀。導火線はいつも短い。',118,0xff8040,'boss','角砲:b14!burn;砦の突進:d13,3.4;散らし弾:s10,.2!burn;足がため:v5;火薬庫ごと:a5!burn+t3,4!burn',sig='火薬庫ごと')
def _(s,P):
  m=s.mat(0x5a4a4c);i=s.metal(0x4a4e60);g=s.metal(GOLD);w=s.mat(0x8a5a34,pat=LINES,pf=.3,pa=.5,pc=0x54341c);r=s.mat(0xc83a2c);k=s.mat(0x201a20);q=quad(s,P,L=24,H=14,ch=10,hp=9,w=7.4,lt=3.4,neck=(2,12),stride=6);qbody(q,'bulk',m,None,dict(PL,amp=.8,f=.25));qlegs(q,'pillar',m,i);qtail(q,'tuft',m,k,10);M=(q.F+q.B)/2
  s.push(M+A(0,8,-2),I3);s.g('ft');s.box((0,2,0),(9.4,2.4,12),w,o=.4);[s.box((x*9,7,z),(1,3.4,2),w,o=.3) for x in(-1,1) for z in(-9,-3,3,9)];[s.box((x,7,z*11.4),(2,3.4,1),w,o=.3) for x in(-6,0,6) for z in(-1,1)];s.g('tw');s.box((0,10,-5),(5,8,5),w,o=.4);[s.tri((x*8,18,-12),(x*8,18,2),(0,24,-5),r,th=1.2) for x in(-1,1)];[s.tri((-8,18,z),(8,18,z),(0,24,-5),r,th=1.2) for z in(-12,2)];s.box((0,12,.2),(2.4,1.6,.4),s.glow(0xffb050),o=.2);[(s.g('kg%d'%x),s.cap((x*5,5,5),(x*5,9.4,5),2.4,2.4,s.mat(0x7a3a28)),s.tor((x*5,7,5),2.5,.5,i)) for x in(-1,1)];s.g('fl');s.cap((0,23,-5),(0,33,-5),.5,.4,k);s.tri((0,33,-5),(0,27,-5),(sin(P.t),31,-13),r,th=.5,**CL);s.pop()
  with q.head(1.7):s.g('h');s.el((0,3.4,0),(5,4.6,5),m,k=1.2,**PL);s.cone((0,2.6,2),(0,1.4,7),3.6,3,m,k=1.4,o=.9);eyes(s,3.2,4.6,3.6,1.1,0xffb040,'mad');[s.cone((x*3.4,7,-1.4),(x*5.6,11,-2),1.6,.4,m) for x in(-1,1)];s.g('cn');v=n_(A(0,.42+.2*P.w,1));o=A(0,5,5)-v*2*P.a;s.cone(o,o+v*17,2.9,2.5,i,o=.4);[s.tor(o+v*u,2.9-.02*u,.7,g,R=basis(v)) for u in(2,8,15)];s.cone(o+v*15,o+v*18,2.6,3.4,i,o=.4);s.el(o+v*18,2.2,LAV(s,1.));fire(s,o+v*(19+4*P.a),2+2.4*P.a,P,h=1.4);s.g('fu');s.bez(o+A(0,3,0),o+A(1,8,-2),o+A(3,8+sin(P.t),-3),.5,.5,s.mat(0xe8dcc0));s.el(o+A(3,8.4+sin(P.t),-3),1.1,s.glow(0xffe080))
@d('g062','急須竜 センジビ','地熱で沸く竜の急須。注がれたお茶は、骨までしみる。',120,0x80d0a0,'boss','熱湯注ぎ:w10!burn;湯気の幕:p5,slow;蓋シンバル:c5.4,3;茶葉つぶて:s9,.26!poison;一番煎じ:R11,1.2!burn+q9',sig='一番煎じ')
def _(s,P):
  c=s.mat(0x3a7a6a,spec=1.3,gloss=38,pat=SPOTS,pf=.12,pa=.5,pc=0x70c0a0);g=s.metal(GOLD);cr=s.mat(0xe8e0c8,spec=1);l=LAV(s,.9);t=ph(P);wd=s.mat(0x6a4028);y=P.br*.4;st=s.mat(0xf0f8f8,sss=1.)
  with walk(s,P,4,15,9,c,g,3,'claw',R0=9,o=pi/4,lean=.5):
    s.g('b');s.el((0,8,-1),(16,12.4,15),c,k=1.4);s.tor((0,16,-1),9.4,1.3,cr);[s.bez((sin(a)*15.4,8,cos(a)*14.4-1),(sin(a+.3)*16,12,cos(a+.3)*15-1),(sin(a+.6)*13,15,cos(a+.6)*12-1),1.1,.3,g) for a,_,_ in ring(9)];[s.cone((x,1.4,z),(x*1.02,-3,z*1.02),1.2,.2,g) for a,x,z in ring(12,11)]
    o=1.6+.7*sin(t*2)+7*P.w;s.push((0,17+o,-1),rx(-.06*o)@rz(.05*sin(t*2)));s.g('ld');s.el((0,0,0),(9,3.4,9),c);s.tor((0,-.4,0),9,.9,g);s.g('kn');s.el((0,4.4,0),(2.6,2.6,2.6),g);[s.cone((sin(a)*2,5.6,cos(a)*2),(sin(a)*3.4,9.4,cos(a)*3.4),.8,.1,g) for a,_,_ in ring(5)];s.pop();[s.el((sin(t+j)*8,20+j*2.4,cos(t+j)*8-1),2+j*.4,st,k=1.4) for j in range(4)] if P.w or P.a else [s.el((sin(t+j*2)*4,28+j*4,-1),1.8+j*.6,st,k=1.4) for j in range(3)]
    s.g('hn');s.bez((0,12,-15),(0,32,-29),(0,18,-8),1.9,1.7,wd,k=.6,**RB)
    N=A(sin(t)*1.4,30-7*P.a+4*P.w,21+10*P.a-5*P.w);s.g('sp');s.bez((0,8,12),(0,10,27),(0,20,18+3*P.a),5.4,3.6,c,k=2);s.cap((0,20,18+3*P.a),N,3.6,3.2,c,k=1.4);[s.tor(lerp(A(0,20,18+3*P.a),N,u),3.7,.6,g,R=basis(n_(N-A(0,20,18+3*P.a)))) for u in(.1,.7)];[s.cone(lerp(A(0,14,15),N,u)+A(0,1,-3),lerp(A(0,14,15),N,u)+A(0,5,-7),1.3,.1,cr) for u in(.1,.4,.7,1)]
    with hd(s,N-A(0,2,0),P,1.45,.32):H(s,P,'drag',c,cr,0xffd050);[s.bez((x*2,7,-1),(x*4,12,-3),(x*8,12+sin(t+x),-7),1.2,.1,g) for x in(-1,1)];[s.bez((x*1.4,4,9),(x*6,6,11),(x*10,2+sin(t+x)*2,8),.45,.12,g) for x in(-1,1)];s.g('bd');[s.bez((x,.4,5),(x*1.3,-3,6),(x*.8,-7,4),.9,.15,cr) for x in(-1.4,0,1.4)];s.g('tw');[s.el((sin(t*2+j)*.6,1-j*2,10+j*3+2*P.a),1+.5*j,st,k=1) for j in range(3)]
@d('g063','炎輪の車大工鬼 ワンニュウ','自分で作った車輪にはまって三百年。いちばん出来のいい車輪だった。',120,0xff6a30,'boss','大車輪:d13,3!burn;輻ぬき:c5.4,2.6!burn;火の轍:p5,burn;ノミの雨:R10,1!bleed;三百年目の一回転:a5!burn+d13,3!burn',sig='三百年目の一回転')
def _(s,P):
  w=s.mat(0x6a3a20,pat=LINES,pf=.3,pa=.5,pc=0x3a1c0c);i=s.metal(0x5a5a68);sk=s.mat(0xd04a30);g=s.metal(GOLD);k=s.mat(0x1c1218);f=s.mat(0xff7020,emi=.8,hi=0xffe070);t=(P.ph or P.t*.3)*1.+P.a*3-P.w*1.4;s.push((0,29-P.d*16,P.a*10-P.w*5),ry(-.45)@rz(.05*sin(P.t)+P.d*.9))
  s.push((0,0,0),rx(t));s.g('r');s.tor((0,0,0),24,3,w,R=rz(pi/2),fl=1.3);s.tor((0,0,0),26.6,1.2,i,R=rz(pi/2));[s.box((0,y,z),(3.4,.9,2.4),i,R=rx(a),o=.2) for a,y,z in ring(12,24)]
  for j,(a,y,z) in enumerate(ring(16,27)):s.g('f%d'%(j%2));s.bez((0,y,z),(sin(j*2+P.t)*2,y*1.12-z*.1,z*1.12+y*.1),(sin(j*2+P.t)*3,y*1.18-z*.3,z*1.18+y*.3),3,.2,f,k=1.4)
  [(s.g('sp'),s.cap((0,y*.45,z*.45),(0,y,z),1.2,1.1,w)) for a,y,z in ring(8,22,.2)];s.pop()
  s.push((4,0,0),ry(pi/2-.3));s.g('hd');s.el((0,-1,0),(12,12,8),sk,k=2);s.el((0,-7,2),(9,6.4,7),sk,k=2);s.g('ey');eyes(s,4.6,3,6.6,2.4,0xffe060,'big',.2);[s.cap((x*1,6,7.4),(x*8.4,8.4,5),1.9,1.2,k,k=.6) for x in(-1,1)];s.cone((0,2,7),(0,-2,10.4),1.6,3,sk,k=1.4);mouth(s,-6.4,8.4,6,P,6,h=2.2);[s.cone((x*4,-7.4,10),(x*4.6,-1.6,11),1.2,.1,s.mat(0xfff4dc)) for x in(-1,1)];s.g('hn');[s.bez((x*6,8,1),(x*9,15,1),(x*7,20,-1),2.4,.2,s.mat(0xf0e0b8),**RB) for x in(-1,1)];s.g('hr');[s.bez((sin(a)*10,cos(a)*10-1,-2),(sin(a)*14,cos(a)*14,-3),(sin(a+.2)*17+sin(P.t+a),cos(a+.2)*16,-5),3,.4,k,k=1.4) for a in np.linspace(1.2,5.1,11)];s.tor((0,8,0),10,1.2,s.mat(0xf4f0e4),R=rx(-.1),**CL)
  for x in(-1,1):e=A(x*(16-6*P.a),-8+15*P.w,11+8*P.a);s.g('a%d'%x);s.bez((x*10,-4,0),(x*19,-6,4),e,3.4,2.8,sk,k=1);s.el(e,3.6,sk);(s.g('ml'),s.cap(e-A(0,4,0),e+A(0,12,3),1.1,1.1,w),s.box(e+A(0,14,3.4),(3.4,3.4,6),i,o=.8)) if x>0 else (s.g('cs'),s.cap(e-A(0,3,0),e+A(0,4,2),1.3,1.3,w),s.box(e+A(0,10,4),(1.6,5.4,.6),s.metal(0xc8d0e0),o=.2))
  s.pop();s.pop()
@d('g064','鋳型を割れなかった戦士長','冷える前に目を覚ました鋳物の英雄。まだ半分、型の中。',118,0xffb040,'boss','溶けた拳:t2.8,3!burn;鋳型ばさみ:c4.4,3.6;湯こぼし:p5,burn;型抜き突き:r7!burn;鋳直し:q9+a4.8!burn',sig='鋳直し')
def _(s,P):
  sa=s.mat(0x7a6058,pat=FLECK,pf=.6,pa=.3,pc=0xa88a78);l=s.mat(0xff8a28,emi=.6,hi=0xfff0a0,spec=1.2);i=s.metal(0x5a5c70);g=s.metal(GOLD);b=bip(s,P,leg=13,tor=21,sw=12,hip=6,lt=3.4,style='claw',al=22,hunch=.12);legs(b,'boot',l,i);tors(b,'vee',l,None,NO);arms(b,'tube',l,l,side=(1,))
  with b.torso():
    s.g('ab');[s.el((x*3,6+j*4,6.4),(2.6,1.9,1.6),s.mat(0xffb050,emi=.6,hi=0xffffff),k=.6) for x in(-1,1) for j in range(3)]
    # 背と左半身に残る鋳型(箱)
    o=.12+.05*sin(P.t)+.5*P.w-.2*P.a;s.push((-6,10,-5),ry(-.2-o)@rz(.06));s.g('md');s.box((-8,2,0),(9,17,8),sa,o=1,**dict(NO,amp=.7));[s.box((-8,y,0),(9.8,1.3,8.8),i,o=.3) for y in(-11,2,15)];[s.el((-17.4,y,z),1.1,g) for y in(-11,2,15) for z in(-6,0,6)];s.g('gt');s.cone((-8,19,0),(-8,25,0),2.4,4.4,sa,o=.6);s.el((-8,25,0),(3.6,1,3.6),LAV(s,1.));s.g('in');s.el((1,3,4),(4,13,5),s.mat(0xff7a20,emi=.9),k=1);s.pop()
    s.g('cr');[s.box(v,z,sa,R=ry(a)@rz(a),o=.6,**RK) for v,z,a in(((10,20,-2),(4,3,4),.4),((8,2,-6),(3.4,4,3),.8),((13,16,2),(2.4,2.4,2.4),1.2))];[s.bez((x,-1,5),(x*1.1,-6,7),(x*1.1,-10-abs(x)%3,6),1.7,.5,l,k=.8) for x in(-4,0,4)]
  s.g('ar2');h=A(*b.hL);s.box(lerp(b.elL,h,.6),(4.4,4.4,7),sa,R=basis(n_(h-b.elL),(0,1,0)),o=.8,**NO);[s.tor(lerp(b.elL,h,u),4.6,.8,i,R=basis(n_(h-b.elL))) for u in(.3,.9)];s.el(h+n_(h-b.elL)*5,3.4,l)
  with b.head(1.4):s.g('h');s.el((0,4.4,0),(4.4,5,4.6),l,k=1);eyes(s,1.8,5.4,3.9,1.2,0x401008,'hole');mouth(s,1.8,4.2,2.4,P,0,c=0x5a1808);s.g('hm');s.push((-1.6,5.4,-.6),rz(.1));s.box((-2,.6,0),(4,5.6,5.4),sa,o=1,**NO);s.pop();s.g('cs');[s.cone((0,9-j*.6,1-j*2.4),(0,16-j*1.4,-1-j*3),1.7,.2,l) for j in range(3)];s.tor((0,7,0),4.8,.7,g,R=rz(-.1))
  s.g('sw')
  with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,3,0),1.3,1.3,i);s.box((0,3.6,0),(1.4,1.2,5.4),i,o=.4);s.box((0,16,0),(1,12.4,3.4),l,o=.8);s.cone((0,27,0),(0,34,0),2.8,.2,l);[s.box((.0,y,3),(1.6,2,1.4),sa,o=.5) for y in(9,17)]
@d('g065','双頭鍛冶 トンとテン','兄が打ち、弟が合いの手。注文の品は、まだ一度も完成していない。',120,0xffa050,'boss','トン:t3,2;テン:v5;相槌:t2.4,3+v4;火花の刃:s10,.24!burn;会心の一振り:c6.4,3.8!burn+a4.6',sig='会心の一振り')
def _(s,P):
  sk=s.mat(0xa85a40);k=s.mat(0x2c2028);i=s.metal(0x6a6e80);ap=s.mat(0x6a4030);g=s.metal(GOLD);l=LAV(s,.9);w=s.mat(0xf4f0e8,pat=DOTS,pf=.4,pa=.9,pc=0x3a5aa0);b=bip(s,P,leg=11,tor=20,sw=14,hip=7,lt=3.8,style='smash',al=22,hunch=.14);legs(b,'boot',k,ap);tors(b,'vee',sk,None,NO);arms(b,'tube',sk)
  with b.torso():s.g('ap');s.el((0,5,2),(10,9,8),ap,k=1,**CL);[s.cap((x*6,10,9),(x*7,21,2),1.2,1.2,k) for x in(-1,1)];[s.el((x*6,10,9.6),1.1,g) for x in(-1,1)];[(s.g('tl%d'%x),s.cap((x*7.4,3,8),(x*8,-4,10),.7,.7,i)) for x in(-1,1)]
  for x,e,hc,kd in((1,0xffc040,s.mat(0xc83a28),'mad'),(-1,0x60d0ff,s.mat(0x3a5aa8),'big')):
    with hd(s,b.T((x*7.4,b.tor+1-(x<0)*1,3)),P,1.25,.4+x*.12):s.g('h%d'%x);s.cap((0,-3,-1),(0,2,0),3.4,3,sk);s.el((0,4.4,0),(4.6,5,4.6),sk,k=1);eyes(s,1.8,5.2,4,1.2,e,kd);s.cone((0,4.6,4),(0,3,6),.9,1.5,sk,k=.6);mouth(s,1.4,4.4,2.4,P,5);s.g('bd%d'%x);[s.bez((q,.6,3.6),(q*1.4,-3,5),(q*.8,-6+abs(q),4),1.7,.3,hc,k=.8) for q in(-2.8,-1,1,2.8)];s.tor((0,7.4,0),4.8,1.3,w,R=rx(-.12),**CL);tuft(s,(0,8.4,-1),(0,1,-.2),5,1.7,hc,6,.7,'t%d'%x)
  s.g('an');s.push(A(-1,0,b.z+17),ry(.2));s.box((0,3,0),(4.4,3.4,3.6),i,o=.8);s.box((0,8.4,0),(8.4,2.4,4.2),i,o=.7);s.cone((8,8.8,0),(16,9.6,0),3,.3,i);s.g('hot');s.box((0,11.4,0),(5.4,.8,1.4),l,o=.3);[s.cone((0,12,0),(sin(a)*(4+9*P.a),12+(3+7*P.a)*abs(cos(a)),cos(a)*3),.6,.06,s.glow(0xffe080)) for a,_,_ in ring(7)];s.pop()
  h,dv=A(*b.hR),n_(b.dR if (P.w or P.a) else (.75,.8,-.6));s.g('hm')
  with W(s,h,dv):s.cap((0,-6,0),(0,17,0),1.3,1.3,ap);s.box((0,20,0),(5,5,9),i,o=1);[s.box((0,20,z*8.4),(5.6,5.6,1.4),g,o=.5) for z in(-1,1)]
  s.g('tg');h2=A(*b.hL);[s.bez(h2,h2+A(q*2,5,4),h2+A(q*.6,3,13),.8,.6,i) for q in(-1,1)];s.box(h2+A(0,3,15),(1.4,1.4,4),l,o=.3)
@d('g066','煙突街のガス公 モックモク','町ひとつぶんの煙が、公爵をなのって歩きだした。',118,0xc0a0c0,'boss','煤の手:r7!poison;十二本煙突:t2,5!burn;スモッグ:p6,poison;黒煙巻き:B22,3,s!poison;夜のない町:q9!curse+W!poison',sig='夜のない町')
def _(s,P):
  m=s.mat(0x4a4450,sss=.4);m2=s.mat(0x7a707e,sss=.5);b_=s.mat(0xa85a40,pat=CHECK,pf=.5,pa=.4,pc=0x7a3a28);r=s.mat(0x4a4a62);l=s.glow(0xffc860);g=s.metal(GOLD);t=P.t;D=dict(disp=NOISE,amp=1.8,f=.3);z=P.a*8-P.w*4;y=P.br*.5-P.d*6;s.g('b');s.el((0,9+y,z*.5),(17,10,14),m,k=4,**D);[s.el((sin(a+t*.2)*15,4+sin(t+a*2),cos(a+t*.2)*13+z*.3),(7,4.4,7),(m,m2)[j%2],k=3,**D) for j,(a,_,_) in enumerate(ring(9))];s.el((0,21+y,z),(13,10,11),m,k=4,**D)
  for x in(-1,1):e=A(x*(22-9*P.a),13+13*P.w+y,11+12*P.a);s.g('a%d'%x);s.bez((x*11,21+y,z),(x*22,20,3),e,5,4.4,m,k=2,**D);s.el(e,(5.4,5,5.4),m2,k=2,**D);[s.bez(e,e+A(j*3,1,4),e+A(j*3.4,-3,7),1.9,.6,m2,k=1) for j in(-1,0,1)]
  s.push((0,29+y,z),rx(.12*P.a-.1*P.w)@rz(.04*sin(t)));s.g('tn')
  for j,(x,zz,h,w_) in enumerate(((0,-1,9,5),(-9,1,6,4),(9,1,7,4),(-5,8,4.4,3.4),(5,8,5,3.4),(-6,-8,8,4),(7,-8,7,4))):
    s.g('h%d'%j);s.box((x,h*.5,zz),(w_,h*.6,w_*.9),b_,o=.2);[s.tri((x+q*w_*1.25,h+1,zz-w_),(x+q*w_*1.25,h+1,zz+w_),(x,h+w_*1.2,zz),r,th=.8) for q in(-1,1)];s.box((x,h+w_*.3,zz+w_*.85),(w_*.8,w_*.4,.5),b_,o=.1);s.box((x-1.2,h*.5,zz+w_*.95),(.8,1.1,.3),l,o=.1);s.box((x+1.4,h*.5,zz+w_*.95),(.8,1.1,.3),l,o=.1)
    s.cone((x+w_*.5,h+2,zz-1),(x+w_*.5,h+9+j%3*3,zz-1),1.5,1.7,b_,o=.3);s.g('sm%d'%(j%2));[s.el((x+w_*.5+sin(t+j+q)*(1+q),h+12+j%3*3+q*4+3*P.a,zz-1-q*1.4),1.9+q*.9,(m2,m)[j%2],k=2,**dict(NO,amp=.8)) for q in range(2 if j%2 else 3)]
  s.pop()
  s.push((0,18+y,z),ry(.36));s.g('f');eyes(s,4.4,4,10.4,2.4,0xffb040,'mad',.2);s.el((0,-3.4,10.4),(5,1.6+P.j*3,2.4),s.mat(0xff7030,emi=.7,hi=0xffe090));[s.bez((x*.6,-.4,11.6),(x*6,.4,12.4),(x*10,4.4,9),1.9,.3,m2,k=.6) for x in(-1,1)];s.g('mo');s.tor((4.4,4,12),3.4,.5,g,R=rx(pi/2));s.bez((7,2,12),(10,-4,11),(9,-9,10),.3,.3,g);s.pop()
@d('g067','火口湖の大鯰 ユラシ','身じろぎするたび地震になる。ひげに触れたら、もう遅い。',122,0xff9a50,'boss','地震:v7;雷ひげ:c6,2.4!shock;溶岩はね:l6!burn;湖ごと丸のみ:q10+r6.4;震度七:v7+W+v5',sig='震度七')
def _(s,P):
  m=s.mat(0x3a3440,spec=1.1,gloss=30,pat=SPOTS,pf=.13,pa=.8,pc=0xff6a28);b_=s.mat(0xc8a898,spec=.8);l=LAV(s,1.);r=s.mat(0x4a3a3c);t=ph(P);T=P.t;s.g('la');s.el((0,1,-3),(25,2,22),l,k=1,**NO);[s.el((sin(a)*24,1.6,cos(a)*21-3),(6,3,6),r,**RK) for a,_,_ in ring(10)];[s.el((sin(a+T*.2)*17,2.4+sin(T+a),cos(a+T*.2)*15-3),2-.8*abs(sin(T+a)),l) for a,_,_ in ring(5)]
  y=11+sin(T)*.8+5*P.w-3*P.a-7*P.d;z=P.a*9-P.w*4;s.push((0,y,z),rx(-.3*P.w+.2*P.a-.05)@rz(.04*sin(T)));s.g('b');s.el((0,1,2),(16,11,14),m,k=3);s.cone((0,0,-6),(sin(T)*5,5+4*sin(T),-25),12,3.4,m,k=5);s.bez((sin(T)*5,5+4*sin(T),-25),(sin(T)*7,12,-28),(sin(T)*9,20+3*sin(T),-26),3.4,1,m,k=2);[s.tri((sin(T)*8,12,-27),(sin(T)*9+x*9,25+3*sin(T),-27),(sin(T)*9,18,-27),m,th=.8) for x in(-1,1)];s.tri((0,11,3),(0,21,-6),(0,8,-10),m,th=1)
  s.el((0,-4,8),(13,5.4,9),b_,k=1.6);[s.bez((x*14,-1,4),(x*23,2+sin(T+x)*2,0),(x*25,-6,-5),3,.6,m,k=1.6,bul=1) for x in(-1,1)]
  s.g('m');s.el((0,-1,12),(12.4,1.6+P.j*5,7),s.mat(0x5a1418),op=1);s.g('in');s.el((0,-1,8),(11.4,1.4+P.j*4.6,5),l);s.g('lp');[s.bez((-12.4,-1,11),(0,-1+q*(3.4+P.j*8),20),(12.4,-1,11),1.7,1.7,(m,b_)[q<0],k=.6) for q in(-1,1)];eyes(s,9.4,8,10,1.7,0xffd050,'glow',.6)
  for x in(-1,1):
    for j,(ln,yy) in enumerate(((23,6),(15,-3))):s.g('wh%d%d'%(x,j));p0=A(x*(10-j*4),1-j*3,15);p1=A(x*(ln+3),yy+10*P.w+3*sin(T+x+j),20);p2=A(x*(ln+1-10*P.a),yy-9+13*P.w+4*sin(T*1.3+j),22+13*P.a);s.bez(p0,p1,p2,1.5,.3,m,k=.8);s.el(p2,1.5,s.glow(0xffe080))
  s.g('cr');s.el((0,12,-1),(5,2.4,6),r,**RK);fire(s,(0,14,-1),2.6,P,h=2);s.pop()
@d('g068','百顔提灯の祭り櫓','祭りが終わっても灯りが消えない。帰りそびれた客の顔が、提灯に増えていく。',122,0xff8060,'boss','提灯ころがし:l7!burn;櫓太鼓:v5+v4;盆踊りの輪:B24,2;客引き:q10;送り火:R13,1.1!burn',sig='送り火')
def _(s,P):
  w=s.mat(0x7a4a2c);r=s.mat(0xd8382c);wh=s.mat(0xf8f0e0);g=s.metal(GOLD);k=s.mat(0x1c1418);t=P.t;L=[s.mat(c,emi=.45,hi=0xfff0c0,disp=0) if 0 else s.mat(c,emi=.42,hi=0xfff0c0) for c in(0xff6a40,0xffa040,0xffd070)]
  def lan(c,q,j,big=0):
    c=A(*c)+A(sin(t+j)*.7,0,0);s.g('ln%d'%j);s.el(c,(q,q*1.2,q),L[j%3],k=.4,disp=RIB,amp=.28*q/3,f=2.4/q);[s.cone(c+A(0,y*q*1.05,0),c+A(0,y*q*1.4,0),q*.62,q*.55,k,o=.2) for y in(-1,1)];s.push(c,ry(.3+.2*sin(j*2)),q/4.2);kd=('glow','sad','mad','big')[j%4];[s.el((x*1.5,.9,3.9),(1.1,.55 if kd!='sad' else .9,.5),k,R=rz(x*(.35 if kd=='mad' else -.35))) for x in(-1,1)];s.el((0,-1.4,4),(1.5,.45+.6*max(0,sin(t*2+j)),.5),k);s.pop()
  with walk(s,P,4,15,9,w,g,2.4,'stilt' if 0 else 'peg',R0=12,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.12)@rz(.03*sin(ph(P))));s.g('y');[s.cap((x*13,-2,z*11),(x*8,31,z*7),1.4,1.2,w) for x in(-1,1) for z in(-1,1)];[(s.box((0,y,0),(q,.9,q*.86),w,o=.3)) for y,q in((1,14),(14,11.4),(27,9.4))];[s.box((0,y+1.6,z*q*.86),(q,1.2,.3),(r,wh)[(z>0)],o=.1) for y,q in((1,14),(14,11.4)) for z in(-1,1)];[s.box((x*q,y+1.6,0),(.3,1.2,q*.86),r,o=.1) for y,q in((1,14),(14,11.4)) for x in(-1,1)]
    s.g('tk');s.push((0,20.4,1),ry(.2));s.cap((-3.4,0,0),(3.4,0,0),5.4,5.4,s.mat(0x9a3c28));[(s.tor((x*6,0,0),4.8,.7,k,R=rz(pi/2)),s.el((x*7,0,0),(1.4,4.6,4.6),wh)) for x in(-1,1)];s.pop();s.g('rf');[s.tri((x*14,29,-12),(x*14,29,12),(0,38,0),r,th=1.4) for x in(-1,1)];[s.tri((-14,29,z*12),(14,29,z*12),(0,38,0),r,th=1.4) for z in(-1,1)];s.el((0,38.6,0),1.8,g);s.pop()
    [lan((x*(16+(j%2)*1.4),25-j*8,8-j*1),3.4,j*2+(x>0)) for x in(-1,1) for j in range(3)];[lan((x*5.4,8.4+(j%2)*13,14-(j%2)*3),3.1,6+j*2+(x>0)) for x in(-1,1) for j in(0,)];lan((0,45,0),7,12)
    for x in(-1,1):e=A(x*(24-10*P.a),12+15*P.w,12+12*P.a);s.g('a%d'%x);s.bez((x*11,22,0),(x*24,21,3),e,2.4,2,wh,**CL);s.el(e,2.7,s.mat(0xe8b890));s.g('fn%d'%x);s.cap(e,e+A(0,5,2),.6,.6,w);s.el(e+A(0,9,3),(5,5,.6),(r,s.mat(0x3a6ac0))[x>0],R=ry(x*.3))
@d('g069','火の楽団長 アッチェレランド','楽譜どおりに燃やす。だんだん速く、だんだん激しく。',118,0xffd050,'boss','指揮棒:s4,.3!burn;火の管楽:w9!burn;速く:c3.6,2+c3.6,2+c3.6,2;もっと激しく:B20,2!burn;終楽章:R12,1!burn+v6',sig='終楽章')
def _(s,P):
  k=s.mat(0x24182c);w=s.mat(0xfaf0e4);f=s.mat(0xff7828,emi=.75,hi=0xffe890);g=s.metal(GOLD);r=s.mat(0xb82c38);t=P.t;b=bip(s,P,leg=14,tor=20,sw=8.6,hip=5,lt=2.1,style='slash',al=22,hunch=.03);legs(b,'peg',k,k);tors(b,'vee',k,None,CL);arms(b,'tube',k,w)
  with b.torso():s.g('sh');s.tri((-4.4,20,6),(4.4,20,6),(0,6,6),w,th=1);[s.tri((0,19,7),(x*4,21,7),(x*4,17,7),r,th=.9) for x in(-1,1)];s.g('tl');[s.bez((x*4,4,-4),(x*8,-5,-9),(x*7+sin(t+x)*2,-17,-11+6*P.a),3.4,1,k,k=1,bul=.6,**CL) for x in(-1,1)]
  with b.head(1.4):s.g('h');s.el((0,4.6,0),(3.8,4.8,4),w,k=1);[s.bez((x*.8,5.6,3.9),(x*1.9,4.8,3.9),(x*3,5.8,3),.4,.35,k) for x in(-1,1)];s.el((0,2,3.8),(1.6,.5+P.j*1.4,.8),s.mat(0x6a1c20));[s.bez((x*.2,3,4.2),(x*2,3.2,4.6),(x*3.4,4.6,3.6),.6,.1,k) for x in(-1,1)];s.g('hr');[s.bez((sin(a)*3,7,cos(a)*3-1),(sin(a)*7,11,cos(a)*6-2),(sin(a)*(9+2*sin(t*2+a)),14+4*abs(cos(a*2+t)),cos(a)*7-4),2.6,.2,f,k=1.4) for a in np.linspace(1.1,5.2,10)];s.el((0,7,-1),(4.4,3.4,4.4),f,k=1)
  # 炎のパイプオルガンの翼
  for x in(-1,1):
    for j in range(5):p=b.T((x*(10+j*4.4),6-j*1.4,-8-j*.6));h=25-j*3.6;s.g('p%d%d'%(x,j));s.cone(p,p+A(x*1.2,h,-1),1.7,1.9,g,o=.4);s.cone(p,p-A(0,4,0),1.7,.4,g);s.box(p+A(x*.4,5,1.7),(1,1.1,.5),k,o=.1);fire(s,p+A(x*1.2,h+1,-1),1.5+1.2*P.a+.4*sin(t*2+j),P,h=2.2,nm='pf%d%d'%(x,j),n=3)
    s.g('br%d'%x);s.cap(b.T((x*6,12,-6)),b.T((x*29,10,-10)),1,.9,g)
  s.g('bt')
  with W(s,b.hR,b.dR):s.el((0,0,0),1.6,s.mat(WOOD));s.cone((0,0,0),(0,17,0),.6,.2,w);s.el((0,17.6,0),1.6,f)
  s.g('nt');h=A(*b.hR);[(s.el(h+A(sin(t+j*1.3)*(6+j*2),5+j*3,cos(t+j*1.3)*4),(1.7,1.3,1.3),f),s.cap(h+A(sin(t+j*1.3)*(6+j*2)+1.4,5+j*3,cos(t+j*1.3)*4),h+A(sin(t+j*1.3)*(6+j*2)+1.4,11+j*3,cos(t+j*1.3)*4),.4,.4,f)) for j in range(4)]
  s.g('st');c=A(0,0,b.z+15);s.cap(c,c+A(0,13,0),.6,.6,g);[s.cap(c,c+A(sin(a)*5,-0,cos(a)*5),.5,.4,g) for a,_,_ in ring(3)];s.push(c+A(0,16,0),rx(-.4));s.box((0,0,0),(7,4.6,.5),k,o=.2);s.box((0,.3,.6),(6.2,3.8,.3),w,o=.1);s.pop()
@d('g070','炉心の鍛神 ヴォルカヌス','塔の火をはじめて灯した神。最後のひと打ちのために、世界を金床に置いた。',146,0xff7030,'boss','神槌:t3.8,5!burn;熔鉄の鎖:c6.8,3.4!burn;炉のひらき:w12!burn;金床落とし:j4.4+v6;火の民:l8!burn;世界を打つ:v8+W!burn+R12,1.4!burn',sig='世界を打つ')
def _(s,P):
  r=s.mat(0x3a2c32,pat=VEIN,pf=.09,pa=1,pc=0xff6a20);l=LAV(s,1.);i=s.metal(0x5a5a6c);g=s.metal(0xe8a838);k=s.mat(0x1c1418);f=s.mat(0xff7a28,emi=.75,hi=0xfff0a0);t=P.t;b=bip(s,P,leg=14,tor=26,sw=17,hip=9,lt=4.8,style='smash',al=27,hunch=.16);D=dict(disp=ROCK,amp=1.6,f=.2);legs(b,'plate',i,r);tors(b,'slab',r,None,D);arms(b,'stone',r,i)
  with b.torso():
    s.g('fu');s.box((0,10,9),(8.4,8,3),i,o=1.4);s.el((0,10,12),(6.6,6.6,2.4),s.mat(0x3a0c08),op=1);s.el((0,10,9.6),(6.2,6.2,2),l);[s.cap((x*2.6,4,12.4),(x*2.6,16,12.4),.7,.7,i) for x in(-2,-1,0,1,2)];fire(s,(0,6,11.4),3.6,P,h=2)
    s.g('bl');s.tor((0,0,0),11.4,2,g);[s.box((x*4.4,-5,9),(2,5.4,.7),k,o=.3) for x in(-2,-1,0,1,2)];[s.box((x*4.4,-8,9.8),(1.4,1,.4),g,o=.2) for x in(-2,-1,0,1,2)]
    for x in(-1,1):s.g('an%d'%x);s.push((x*20,27,0),rz(-x*.25));s.box((0,0,0),(8,2.6,5.4),i,o=.8);s.cone((x*7,.6,0),(x*17,2,0),3.4,.3,i);s.box((0,-3,0),(5,2,4.4),i,o=.6);s.g('al%d'%x);s.box((0,2.8,0),(6,.6,3),l,o=.2);s.pop()
    s.g('ch');[s.cone((x*7,24,-9),(x*9,43+j,-13),3.4,4,i,o=.6) for j,x in enumerate((-1,1))];[s.tor((x*9,43+j,-13),3.8,.9,g) for j,x in enumerate((-1,1))];[fire(s,(x*9,44+j,-13),3.4,P,h=2.2,nm='cf%d'%x) for j,x in enumerate((-1,1))]
  with b.head(1.65):s.g('h');s.el((0,4.4,0),(4.6,5.2,4.8),r,k=1,**D);eyes(s,2,5.4,4.2,1.4,0xffe070,'mad');s.cap((-3.6,7.4,4),(3.6,7.4,4),1.3,1.3,r,k=.8);mouth(s,1.6,4.6,2.8,P,4,c=0xff5a10);s.g('bd');[s.bez((x,.8,4),(x*1.6,-4,6.4),(x*1.1+sin(t+x)*.6,-11+abs(x)*1.2+sin(t*2+x),5),2.1,.2,f,k=1.2) for x in(-3.8,-2.4,-1,1,2.4,3.8)];s.g('cr');s.tor((0,8.4,0),5.2,1.3,g);[s.cone((sin(a)*5,9,cos(a)*5),(sin(a)*7,17-2*(j%2),cos(a)*7),1.4,.1,(g,l)[j%2]) for j,(a,_,_) in enumerate(ring(10))];fire(s,(0,9.4,0),4.4,P,h=2,nm='hf')
  h,dv=A(*b.hR),n_(b.dR if (P.w or P.a) else (.75,.8,-.6));s.g('hm')
  with W(s,h,dv):s.cap((0,-8,0),(0,19,0),1.7,1.6,k);[s.tor((0,y,0),1.8,.6,g) for y in(-7,0,8,16)];s.box((0,24,0),(7,6.4,11),i,o=1.4);[s.box((0,24,z*11),(7.8,7.2,1.6),g,o=.7) for z in(-1,1)];s.box((7.1,24,0),(.6,3,6),l,o=.3);s.box((-7.1,24,0),(.6,3,6),l,o=.3)
  chain(s,b.hL,b.hL+A(-4,-12,5),l,7,-2,1.6)
@d('g071','賽の河原の石積み婆','積んでは崩し、崩しては積む。今日は、あなたの骨で積む。',118,0xc0c0d8,'boss','石くずし:l6;もう一度積む:t2.4,4;三途の杖:c5.4,2.6;小石の亡者:s10,.28!curse;一つ積んでは:v4+v5+v6',sig='一つ積んでは')
def _(s,P):
  st=[s.mat(c) for c in(0x9a98a4,0x7a7888,0xb0aab0)];sk=s.mat(0xb8b0a0);c=s.mat(0x8a86a0,pat=LINES,pf=.2,pa=.3,pc=0x5a5670);r=s.mat(0xc83c3c);h_=s.mat(0xe4e4ec);w=s.mat(WOOD);t=P.t;b=bip(s,P,leg=8,tor=17,sw=10,hip=7,lt=2.8,style='staff',al=20,hunch=.46);gown(b,c,None,16,None,0,dict(CL,amp=1.2),1);tors(b,'coat',c,r);arms(b,'sleeve',c,sk)
  with b.torso():s.g('bi');s.tri((-6,18,5),(6,18,5),(0,8,10),r,th=1.2,**CL)
  def pile(p,n,q,j0):
    y=0
    for j in range(n):rr=q*(1-j/(n+1.5));s.g('s%d'%((j+j0)%3));s.el(A(*p)+A(sin(j*2+j0)*.6+sin(t+j)*.12*j*(1+3*P.w),y+rr*.5,cos(j*1.7)*.5),(rr,rr*.56,rr*.9),st[(j+j0)%3],**dict(NO,amp=.5));y+=rr*1.02
    return y
  s.g('bk');bp=b.T((0,12,-9));pile(bp+A(0,-3,-2),8,8.4,0);pile((-17,0,7),5,4.4,1);pile((16,0,-9),6,5,2);pile((13,0,15+3*P.a),4,3.6,0)
  with b.head(1.6):H(s,P,'face',sk,None,0xe04040,brow=0xf0f0f0);s.g('n');s.bez((0,3.8,4),(0,3,8.4),(0,.4,7.6),1.3,.6,sk);mouth(s,1,4,2,P,2);hairs(s,P,h_,17,11,1.4,3,.9);s.g('jz');[s.el((sin(a)*5.4,-2.4-1.4*cos(a),-.6+cos(a)*5),1.2,st[j%3]) for j,(a,_,_) in enumerate(ring(12))]
  h=b.hR;s.g('sf');s.cap(h-A(0,h[1]-1,0),h+A(0,19,0),1.2,1,w,**BK);pt=h+A(0,20,0);s.tor(pt+A(0,2,0),3.4,.7,s.metal(IRON),R=rx(pi/2));[s.tor(pt+A(x*3,-.6,0),1.3,.35,s.metal(IRON),R=rx(pi/2)) for x in(-1,0,1)]
  e=A(*b.hL)+A(0,2,2);s.g('st');s.el(e,(4,3,3.6),st[2],**RK);[(s.g('gh%d'%j),s.el((sin(t*.6+j*2.1)*20,14+j*7+sin(t+j)*2,cos(t*.6+j*2.1)*13),(2.6,3,2.4),s.mat(0xc8d8ff,sss=1.,emi=.15)),s.cone((sin(t*.6+j*2.1)*20,13+j*7+sin(t+j)*2,cos(t*.6+j*2.1)*13),(sin(t*.6+j*2.1-.3)*20,8+j*7,cos(t*.6+j*2.1-.3)*13),2.2,.2,s.mat(0xc8d8ff,sss=1.,emi=.15),k=1)) for j in range(3)]
@d('g072','彫りかけの大首像','彫刻家がやめたのは、目を彫った瞬間だった。',124,0xe0d0b0,'boss','大首ころがし:d12,3.6;のみ跡:s11,.2!bleed;見開き:b14!curse;首だけ跳び:j4.4;未完のまま:W+a5',sig='未完のまま')
def _(s,P):
  st=s.mat(0xd8d0c0,pat=VEIN,pf=.07,pa=.4,pc=0x9a9080);rg=s.mat(0xa89c8c);w=s.mat(0x9a7040);i=s.metal(0x8a92a4);g=s.metal(GOLD);t=P.t;D=dict(disp=ROCK,amp=1.8,f=.18);y=(abs(sin(P.ph))*3 if P.ph is not None else P.br*.4)+4*P.a-2*P.w-P.d*3;s.push((0,y,P.a*10-P.w*4),rx(.16*P.a-.14*P.w+.25*P.d)@rz(.05*sin(ph(P))))
  s.g('b');s.box((0,5,-3),(16,7,13),rg,o=2,k=2,**D);s.el((0,27,-3),(17,21,16),st,k=3);s.box((-9,31,-7),(10,17,11),rg,o=2,k=2,**D);s.el((0,14,5),(12,9,11),st,k=3)
  s.push((0,0,0),ry(.24));s.g('f');s.el((0,10.4,12),(6,4.4,5),st,k=2);s.cone((0,31,11.4),(0,21,16.6),2,3.6,st,k=2,o=1);[s.el((x*2.6,20.6,15),(1.7,1.5,1.6),st,k=1) for x in(-1,1)];[s.bez((x*2,34,12.4),(x*7,38,12),(x*13,33,7),2,1,st,k=1.4) for x in(-1,1)];eyes(s,6.4,29.6,11.6,3.4,0xffb040,'big',.18,n=(1,));s.el((-6.4,29.6,11.4),(4,2.6,2.4),st,k=.8);s.bez((-9.6,29,13),(-6.4,27.6,14.4),(-3,29,13.6),.5,.5,rg);s.g('m');s.el((0,15.4,14.4),(6,1.4+P.j*3.4,2.6),s.mat(0x4a342c));[s.bez((-6.4,15.4,14),(0,15.4+q*(2.4+P.j*5),18),(6.4,15.4,14),1.4,1.4,st,k=.8) for q in(-1,1)];s.pop()
  s.g('er');s.el((17,27,-1),(2.4,6.4,4),st,k=1);s.g('hr');[s.el((sin(a)*13,42+cos(a*3)*1.4,cos(a)*11-3),(4.4,4,4.4),st,k=1.4) for a in np.linspace(-.6,2.2,7)]
  s.g('sc');[s.cap((-20,0-y,z),(-20,49,z),.8,.8,w) for z in(-13,6)];[s.cap((-8,40,z),(-20,40,z),.6,.6,w) for z in(-13,6)];[s.box((-19,yy,-3.4),(3.4,.6,10.4),w,o=.2) for yy in(14,30,45)];[s.cap((-20,14,-13),(-20,30,6),.5,.5,w)];s.g('ld');[s.cap((-16+q,0-y,10),(-17+q,44,7),.45,.45,w) for q in(0,4)];[s.cap((-16-j*.12,3+j*5,9.8-j*.35),(-12-j*.12,3+j*5,9.8-j*.35),.35,.35,w) for j in range(8)]
  for x in(-1,1):
    e=A(x*(24-9*P.a)+(1 if x>0 else -3),10+16*P.w+sin(t+x),17+10*P.a);s.g('h%d'%x);s.box(e,(4.4,3.4,4.4),st,o=1.4);[s.cap(e+A(j*2.2,1,3),e+A(j*2.4,-1.4,6),1.2,1,st,k=.6) for j in(-1.2,-.4,.4,1.2)]
    (s.g('ch'),s.cap(e+A(0,-7,2),e+A(0,6,-1),1.1,1.2,i),s.cone(e+A(0,-7,2),e+A(0,-11,3),1.1,.3,i)) if x<0 else (s.g('ml'),s.cap(e+A(0,0,0),e+A(0,13,3),1,1,w),s.box(e+A(0,14,3),(3.4,3.4,6),i,o=.6))
  s.pop()
@d('g073','廃墟桜 チリヌル','塔が崩れるたびに咲く。いちばん美しいのは、いま。',122,0xffb0d0,'boss','花吹雪:B26,3,s;根のひと突き:y5+t2,3;枝垂れ:c6,3;花びらの刃:s12,.2!bleed;散りぬるを:W!bleed+a5',sig='散りぬるを')
def _(s,P):
  w=s.mat(0x5a3c3a);p=s.mat(0xffb8d4,sss=.6);p2=s.mat(0xff88b4,sss=.6);wh=s.mat(0xfff0f6,sss=.6);st=s.mat(0x9a949c);sk=s.mat(0xf8e4dc);t=P.t;k=s.mat(0x2c1c28);r=s.mat(0xc83060)
  with walk(s,P,7,18,8,w,None,2.6,'root',R0=6,lean=.45):
    s.g('rk');[s.box((sin(a)*13,-4+(j%2)*2,cos(a)*12),(3.6,3,3),st,R=ry(j)@rz(.3*(-1)**j),o=.6,**RK) for j,(a,_,_) in enumerate(ring(6,1,.3))];s.g('b');s.bez((0,-3,0),(-5,14,-3),(2,27,-2),8.4,5,w,k=2,**BK)
    B=[((2,26,-2),(-13,37,-4),(-24,34+sin(t),2)),((2,27,-2),(9,40,-6),(21,40+sin(t+1),-3)),((0,28,-2),(-3,42,-6),(-6,49+sin(t+2),-4)),((2,27,-2),(12,33,6),(23,29+sin(t+3)+6*P.w,12+6*P.a)),((0,24,-1),(-11,28,8),(-19,22+sin(t+4)+5*P.w,14+8*P.a)),((2,28,-3),(8,44,-9),(11,50,-10))]
    for j,(a,m,e) in enumerate(B):
      s.g('br%d'%j);s.bez(a,m,e,3.4,1,w,k=1.4,**BK);e=A(*e);m=A(*m);s.g('fl%d'%(j%3))
      for q,(o,rr) in enumerate(((A(0,2,0),6.4),(A(-5,0,2),4.6),(A(5,1,-1),5),(A(1,4,-4),4.6),((m-e)*.6+A(0,4,0),5.4))):s.el(e+o,(rr,rr*.74,rr),(p,p2,wh,p,p2)[(q+j)%5],k=1.4,disp=FEATH,amp=1.,f=.8)
      j in(0,1,3,4) and [strand(s,e+A(x,-1,2),P,13+x%3*2,p,1.5,0,1,j+x,'st%d'%j) for x in(-4,0,4)]
    s.push((1,14+P.br*.3,5),rx(.2*P.a-.2*P.w)@ry(.0));s.g('g');s.cone((0,-3,-1),(0,8,0),5.6,3.6,r,k=2,**CL);s.el((0,8,0),(4.8,3,3.6),r,k=1,**CL);s.tor((0,3,0),4.6,1.2,s.metal(GOLD))
    for x in(-1,1):e=A(x*(9-3*P.a),8+9*P.w,9+8*P.a);s.g('ha%d'%x);s.cap((x*4.4,8,0),(x*9,4,3),1.9,2,r,**CL);s.cone((x*9,4,3),e,2,4,r,**CL);s.el(e,1.4,sk)
    with hd(s,(0,9.4,.6),P,1.15):H(s,P,'face',sk,None,0xe04080,fem=1);hairs(s,P,k,17,9,1.25,5);s.g('kz');[s.el((x*3.4+sin(a)*1.6,9+cos(a)*1.6,2),1.1,(p,wh)[x>0]) for x in(-1,1) for a,_,_ in ring(5)]
    s.pop();s.g('pt');[s.el((sin(t*.6+j*1.1)*(20+j%3*3),44-((t*7+j*9)%48),cos(t*.6+j*1.1)*14),(1.2,.4,.9),(p,p2)[j%2]) for j in range(12)]
@d('g074','崩落橋の両岸兄弟','谷をはさんで仲たがいした二つの塔。橋だけが、まだふたりをつないでいる。',118,0xd0b080,'boss','東の拳:t3,2;西の拳:t3,2;橋うち:c6.4,3.4;板おとし:R9,1;和解:q10+a5.4',sig='和解')
def _(s,P):
  st=s.mat(0xa8a09c,pat=LINES,pf=.3,pa=.4,pc=0x6a6464);w=s.mat(0x9a6c3c);rp=s.mat(0xd0b880);C=(s.mat(0xb8463c,pat=VSTR,pf=.6,pa=.5,pc=0x7a2c28),s.mat(0x3a6aa0,pat=VSTR,pf=.6,pa=.5,pc=0x244468));l=(0xffb040,0x70d8ff);t=P.ph;T=P.t;top=[]
  for j,x in enumerate((-1,1)):
    q=(t or 0)+j*pi;y=(max(0,cos(q))*3 if t is not None else P.br*.4*x)-P.d*4;z=(sin(q)*3 if t is not None else 0)+P.a*7-P.w*3+x*1.4;o=17-6*P.a+2*P.w;s.push((x*o,y,z),rz(-x*(.05+.1*P.d-.08*P.a))@ry(-x*.18));s.g('f%d'%x);[s.box((q2*4.6,2,1),(3.6,2.4,5),st,o=1,**RK) for q2 in(-1,1)];s.g('t%d'%x);s.cone((0,3,0),(0,30,0),10,8,st,o=.6,k=1,**dict(RK,amp=.5));s.tor((0,30,0),8.6,1.6,st);[s.box((sin(a)*8.6,33,cos(a)*8.6),(1.8,2.2,1.2),st,R=ry(a),o=.3) for a,_,_ in ring(7)];s.g('r%d'%x);s.cone((0,31,0),(0,43,0),7.4,.4,C[j],o=.4);s.el((0,43.4,0),1.2,s.metal(GOLD));s.push((0,19,0),ry(.36));eyes(s,3.4,2,8,2,l[j],('mad','sad')[j],.2);mouth(s,-4,9,3.4,P,5,h=1.4);s.pop()
    e=A(x*(14-3*P.a),10+16*P.w*(1 if j else .6),9+11*P.a);s.g('a%d'%x);s.bez((x*8,22,0),(x*17,20,2),e,3.4,2.9,st,k=1,**RK);s.box(e,(4.4,4,4.4),st,o=1.2,**RK);top.append(A(x*o,y+25,z));s.pop()
  a,b_=top[0]+A(6,0,3),top[1]+A(-6,0,3);n=9
  for z in(-3.4,3.4):s.g('rp');p=[lerp(a,b_,u)-A(0,sin(u*pi)*(9+2*sin(T))-0,-z) for u in np.linspace(0,1,n)];[s.cap(p[i],p[i+1],.55,.55,rp) for i in range(n-1)];[s.cap(p[i]+A(0,5,0),p[i+1]+A(0,5,0),.45,.45,rp) for i in range(n-1)];[s.cap(p[i],p[i]+A(0,5,0),.3,.3,rp) for i in range(n)]
  [(s.g('pl%d'%(i%2)),s.box(lerp(a,b_,(i+.5)/11)-A(0,sin((i+.5)/11*pi)*(9+2*sin(T)),0),(1.1,.45,3.8),w,R=rz(.1*sin(i*3+T)),o=.1)) for i in range(11) if i!=6]
@d('g075','世界の底の支え主 アトラ・ルイナ','崩れた塔のすべてを肩で支えている。手を離せるのは、あなたを殴るときだけ。',142,0xd8c090,'boss','肩ずらし:v7;瓦礫の天蓋:R12,1.4;片手の一撃:t4,3;都市なげ:l9;膝をつく:j4+a5;手を離す:W+v8+R10,1.6',sig='手を離す')
def _(s,P):
  sk=s.mat(0x8a7a70,pat=VEIN,pf=.08,pa=.6,pc=0xd8b060);st=[s.mat(0xb0a8a0),s.mat(0x8a8488),s.mat(0xc8b898)];g=s.metal(GOLD);c=s.mat(0x7a3a34);mo=s.mat(0x5a8a48);t=P.t;b=bip(s,P,leg=13,tor=22,sw=16,hip=8,lt=5,style='claw',al=22,hunch=.3);legs(b,'tube',sk);D=dict(NO,amp=.6);tors(b,'vee',sk,None,D)
  with b.torso():s.g('cl');s.cone((0,-9,0),(0,3,0),11,8.4,c,k=1,**dict(CL,amp=1.));s.tor((0,3,0),9,1.6,g);[s.el((x*5,17,8),(5.4,3.6,3),sk,k=1.6) for x in(-1,1)];[s.el((x*2.6,6+j*4,7),(2.8,2,1.8),sk,k=1) for x in(-1,1) for j in range(2)]
  C=b.T((0,24,-6))+A(0,9+.4*sin(t)+2*P.w,0)
  for x in(-1,1):
    sh=b.T((x*15,20,0));up=C+A(x*20,2,4);
    if x>0 and (P.a or P.w):el=sh+A(12,2+8*P.w,2);h=el+A(-4*P.a,13*P.w-6*P.a,7+13*P.a)
    else:el=sh+A(x*13,3,3);h=up
    s.g('a%d'%x);s.cap(sh,el,6,5,sk,k=2,**D);s.cap(el,h,5,4,sk,k=2,**D);s.el(h,(5,4.4,5),sk,k=1);[s.cap(h+A(j*2.4,1,2),h+A(j*2.6,3 if not(x>0 and P.a) else -2,5),1.6,1.3,sk,k=.6) for j in(-1,0,1)];s.tor(lerp(el,h,.72),4.7,1,g,R=basis(n_(h-el)))
  s.push(C,rz(.05*sin(t)-.1*P.a)@ry(.2));s.g('rk');s.cone((0,3,0),(0,-7,0),24,9,st[1],k=2,o=2,**dict(RK,amp=2.2,f=.18));s.el((0,3.4,0),(24,3,20),mo,k=1.4,**NO)
  for j,(x,z,h,w_,kd) in enumerate(((0,-3,21,5,'t'),(-12,2,13,4.4,'h'),(11,3,11,4.6,'h'),(-5,11,8,4,'h'),(6,-12,15,4,'t'),(-16,-6,9,3.4,'p'),(17,-5,10,3,'p'),(8,12,6,3.4,'p'))):
    s.g('r%d'%j);m=st[j%3];tl=rz((-1)**j*(.05+.03*(j%3)))
    s.push((x,4,z),tl)
    if kd=='t':s.cone((0,0,0),(0,h,0),w_,w_*.86,m,o=.4,**dict(RK,amp=.4));[s.box((sin(a)*w_*.8,h+1,cos(a)*w_*.8),(1.3,1.5,1),m,R=ry(a),o=.2) for a,_,_ in ring(6)];s.box((0,h*.6,w_*.9),(1,1.8,.6),s.glow(0xffd080),o=.3)
    elif kd=='h':s.box((0,h*.4,0),(w_,h*.4,w_),m,o=.3);[s.tri((q*w_*1.2,h*.8,-w_*1.2),(q*w_*1.2,h*.8,w_*1.2),(0,h*1.3,0),c,th=.8) for q in(-1,1)];s.box((0,h*.4,w_),(1.1,1.4,.3),s.glow(0xffd080),o=.2)
    else:s.cone((0,0,0),(0,h,0),w_*.6,w_*.5,m,o=.3);s.box((0,h,0),(w_*.8,1,w_*.8),m,o=.2)
    s.pop()
  s.pop()
  with b.head(1.6,-1):s.g('h');s.el((0,3.4,1),(4.6,5,4.8),sk,k=1,**D);eyes(s,1.9,4.4,5,1.2,0xffd060,'mad');mouth(s,1,5.4,2.4,P,5);s.g('bd');[s.bez((x,.2,4.6),(x*1.5,-4,6.6),(x*.9,-10+abs(x),5.4),1.7,.3,s.mat(0xd8d0c4),k=.9) for x in(-3.4,-1.7,0,1.7,3.4)]
@d('g076','眠りの砂売り ザン・トゥーム','目にひとつまみ。朝になっても、もう誰も起こせない。',118,0xffe0a0,'boss','ひとつまみ:s8,.3!slow;砂袋ふり:c5.4,3.2;まどろみ:p5,slow;月の鎌ゆび:r7;永眠の一袋:B26,2,s!slow+q9',sig='永眠の一袋')
def _(s,P):
  n=s.mat(0x2c2c68,pat=DOTS,pf=.2,pa=1,pc=0xfff0b0);sk=s.mat(0xd0c8e8);sa=s.mat(0xffe090,emi=.35,pat=FLECK,pf=.8,pa=.4,pc=0xffffff);bg=s.mat(0x7a5a9a);g=s.metal(GOLD);w=s.mat(0xf4f0ff);t=P.t
  with flo(s,P,10,2.4,.8):
    s.g('d');s.cone((0,24,0),(0,-8,-5),5,13,n,k=1.4,o=1,**dict(CL,amp=1.2));[s.bez((sin(a)*11,-6,cos(a)*11-5),(sin(a)*14,-11,cos(a)*13-6),(sin(a+.3)*11+sin(t+a)*2,-17,cos(a+.3)*10-9),3,.3,n,k=1.4) for a,_,_ in ring(9)];s.el((0,25,0),(9.4,5,6.4),n,k=1.6,**CL)
    s.g('bg');s.push((-7,23,-10),rz(.2+.05*sin(t)));s.el((0,0,0),(13,14+.6*sin(t),11),bg,k=2,**dict(CL,amp=1.));s.cone((0,13,0),(0,18,1),4,7,bg,k=1,**CL);s.tor((0,13,0),4.2,1.1,g);s.el((0,18,1),(5.6,2,5.6),sa,**NO);s.push((0,0,11),ry(.3));[s.bez((x*1.6,2,0),(x*3.4,.6,.6),(x*5.4,2,-.6),.7,.6,w) for x in(-1,1)];s.pop();[s.el((sin(t+j)*5-6-j*2,18-j*4,4+j*2),1.8-.2*j,sa) for j in range(5)];s.pop()
    for x in(-1,1):e=A(x*(16-6*P.a),18+14*P.w,13+12*P.a);s.g('a%d'%x);s.cap((x*8.4,25,0),(x*17,20,3),2.6,2.6,n,**CL);s.cone((x*17,20,3),lerp((x*17,20,3),e,.8),2.6,4.6,n,**CL);s.el(e,1.9,sk);[s.bez(e,e+A(j*2,3,3),e+A(j*2.6,1,8),.8,.15,sk) for j in(-1,-.3,.4,1.1)]
    e=A(16-6*P.a,18+14*P.w,13+12*P.a);s.g('sd');[s.el(e+A(sin(t+j)*2,-3-j*3,4+cos(t+j)*2),1.4-.15*j,sa) for j in range(6)]
    with hd(s,(0,27,1),P,1.5):s.g('h');s.el((0,4.6,0),(4,5.4,4.2),sk,k=1);s.bez((0,4.6,3.6),(0,4,8),(0,1.6,9),1.1,.3,sk,k=.8);[s.bez((x*.8,5.8,3.9),(x*1.9,5,3.9),(x*3.2,6,2.8),.45,.35,s.mat(DARK)) for x in(-1,1)];s.bez((-2.4,2,3.6),(0,.4-P.j,4.4),(2.4,2,3.6),.4,.4,s.mat(0x4a3060));s.g('bd');[s.bez((x,.4,3.4),(x*1.2,-4,4.6),(x*.4,-9,3),1,.15,w,k=.6) for x in(-1.4,0,1.4)];s.g('ht');s.tor((0,8.4,0),4.8,1.5,w,**FU);s.bez((0,9,0),(0,24,-3),(10,17+sin(t),-6),4.6,1,n,k=1,**CL);s.push((10.4,13+sin(t),-6),ry(.5)@rz(.3));s.tor((0,0,0),3,1.4,s.mat(0xffe890,emi=.5),R=rx(pi/2));s.el((2.4,1,0),(3,3,3),s.mat(0xffe890),op=1);s.pop()
@d('g077','真夜中のお茶会 ミセス・マーチ','招待状の日付は、いつも「きのう」。遅刻した客が、お茶うけになる。',118,0xffb0c0,'boss','ポットの熱湯:w9!burn;カップ乱れ撃ち:s11,.2;席替え:k2.6+c4.4,3;ケーキ爆弾:l6!poison;お茶会は終わらない:B26,3+t3.4,4',sig='お茶会は終わらない')
def _(s,P):
  cl=s.mat(0xfaf4f4,pat=CHECK,pf=.12,pa=.5,pc=0xf0a0b8);w=s.mat(0x7a4a5a);f=s.mat(0xe8d8c8);d1=s.mat(0x7a3a78);g=s.metal(GOLD);pk=s.mat(0xf8a0b8);po=s.mat(0xffffff,spec=1.3,gloss=40);bl=s.mat(0x70b0e0,spec=1.2);r=s.mat(0xe04858);tea=s.mat(0xb8642c,spec=1.2);t=P.t;y0=(abs(sin(P.ph))*1.8 if P.ph is not None else 0);z=P.a*8-P.w*4
  s.push((0,y0-P.d*4,z+10),rz(.03*sin(ph(P))));s.g('tb');s.cone((0,12,0),(0,13.4,0),18,18,w,o=.4);s.cone((0,3.4,0),(0,13.8,0),17.6,18.4,cl,o=.8,k=1,**dict(CL,amp=1.2));[s.cap((x*11,0,zz*9),(x*9,6,zz*8),1.6,1.9,w) for x in(-1,1) for zz in(-1,1)]
  s.g('ck');s.cone((9,14,3),(9,18,3),5,5,s.mat(0xf8e0b0),o=.4);s.cone((9,18,3),(9,19.6,3),5.4,5.2,pk,o=.7);[s.el((9+sin(a)*3.6,20.6,3+cos(a)*3.6),1.1,r) for a,_,_ in ring(5)];s.cone((9,19,3),(9,23,3),3.2,3.2,s.mat(0xf8e0b0),o=.4);s.cone((9,23,3),(9,24.4,3),3.6,3.4,po,o=.6);s.el((9,25.6,3),1.3,r)
  for j,(x,zz) in enumerate(((-11,6),(-3,12),(3,8))):s.push((x,14.2+abs(sin(t*2+j))*(.5+5*P.w),zz),rz(.15*sin(t*2+j)));s.g('cu%d'%j);s.cone((0,0,0),(0,.6,0),3.4,4,po,o=.2);s.cone((0,.8,0),(0,4,0),1.7,2.8,(po,bl,pk)[j],o=.4);s.el((0,4,0),(2.4,.5,2.4),tea);s.tor((3,2.4,0),1.2,.4,po,R=rx(pi/2));s.pop()
  s.pop()
  s.push((0,14+y0-P.d*8,z-7),rx(.2*P.a-.16*P.w));s.g('b');s.cone((0,-14,-1),(0,6,0),12,5.6,d1,k=1.4,**dict(CL,amp=1.));s.el((0,9,0),(7,7,5.6),d1,k=1.4,**CL);s.g('fr');[s.el((sin(a)*5.6,14,cos(a)*4.4),(2.4,1.7,2.4),po,k=.6) for a,_,_ in ring(9)];s.el((0,12,5.4),1.6,s.mat(0x60d0a0,spec=1.6));[(s.el((x*8.4,12,0),(4,3.6,4),d1,k=.8,**CL)) for x in(-1,1)]
  hR=A(13-3*P.a,14+10*P.w,11+12*P.a);hL=A(-13,12+sin(t),11);s.g('a');s.bez((8.4,11,0),(15,8,3),hR,2,1.6,f,**FU);s.el(hR,2,f);s.bez((-8.4,11,0),(-15,8,3),hL,2,1.6,f,**FU);s.el(hL,2,f)
  s.g('pt');s.push(hR+A(0,1,2),rx(.2+.7*P.a-.3*P.w)@ry(-.1));s.el((0,4,0),(6,5.4,6),bl,k=1);s.tor((0,4,0),6.05,.5,g);s.bez((0,3,5),(0,4,10),(0,9,12),1.7,.9,bl,k=1);s.bez((0,7,-5),(0,9,-11),(0,1,-5),.8,.8,bl);s.el((0,9.4,0),(3.4,1.4,3.4),po);s.el((0,11.2,0),1.2,g);P.a and s.bez((0,9,12),(0,10,16),(0,2,19),1.1,1.7,tea);s.pop();s.g('cp');s.cone(hL+A(0,1,2),hL+A(0,5,2),1.9,3,po,o=.4);s.el(hL+A(0,5,2),(2.6,.6,2.6),tea)
  with hd(s,(0,14.6,.6),P,1.4):s.g('h');s.el((0,4,0),(4.6,4.4,4.6),f,k=1,**dict(FU,amp=.7));[s.el((x*1.3,2.6,4),(1.9,1.6,1.8),po,k=.6) for x in(-1,1)];s.el((0,3.8,5.4),(.9,.6,.5),r);[s.box((x*.6,.8-P.j*.4,5),(.5,1.1,.3),po,o=.1) for x in(-1,1)];eyes(s,2.4,5.4,3.6,1.5,0xf04080,'big',.4);[(s.bez((x*2.4,8,-1),(x*4,17,-1),(x*(6+1.4*sin(t+x)),24 if x>0 else 19,(-3 if x>0 else 4)),2.1,1.2,f,bul=.6),s.bez((x*2.4,9,0),(x*4,16.4,0),(x*(5.6+1.4*sin(t+x)),21 if x>0 else 18,(-2 if x>0 else 4)),1.1,.6,pk,bul=.6)) for x in(-1,1)];s.g('ht');s.push((-2,9,0),rz(.24));s.cone((0,0,0),(0,.7,0),7,6.6,d1,o=.3);s.cone((0,.4,0),(0,7,0),4,5,d1,o=.4);s.tor((0,1.6,0),4.2,.8,g);s.box((3.4,5,3),(1.7,2.4,.3),po,R=rz(-.2),o=.1);s.pop()
  s.pop()
@d('g078','抜け歯の妖精女王 デンタリア','枕の下に入れた歯で、城と冠と槍をこしらえた。まだ足りない。',118,0xe0f0ff,'boss','抜歯ペンチ:q8+r6!bleed;乳歯の雨:R11,1;犬歯の槍:r7.6!bleed;歯ぐるみ乱舞:B24,2;生えかわり:H+t3.6,4!bleed',sig='生えかわり')
def _(s,P):
  tt=s.mat(0xfaf6ea,spec=1.3,gloss=40);gm=s.mat(0xf08a9a,spec=.8);g=s.metal(GOLD);w=s.mat(0xb0e8ff,sss=.8,spec=1);sk=s.mat(0xf0d8e8);d1=s.mat(0x7a70d0);t=P.t
  def th(p,q,R=I3,up=1):s.push(p,R);s.el((0,0,0),(q,q*.8,q*.9),tt,k=q*.5);[s.el((x*q*.5,q*.5*up,z*q*.4),(q*.5,q*.45,q*.45),tt,k=q*.4) for x in(-1,1) for z in(-1,1)];[s.cone((x*q*.5,-q*.3*up,0),(x*q*.6,-q*1.7*up,0),q*.45,q*.1,tt,k=q*.4) for x in(-1,1)];s.pop()
  with flo(s,P,11,2.2,.8):
    s.g('d');s.cone((0,18,0),(0,-3,-2),4,13,gm,k=1.4,o=1.2,**dict(NO,amp=.6));[(s.g('t%d'%(j%2)),th((sin(a)*13,-3,cos(a)*13-2),2.7,ry(a),-1)) for j,(a,_,_) in enumerate(ring(12))];[(s.g('u%d'%(j%2)),th((sin(a)*8.6,7,cos(a)*8.6-1),1.9,ry(a),-1)) for j,(a,_,_) in enumerate(ring(10,1,.2))];s.g('b');s.el((0,18,0),(6,5.4,4.6),d1,k=1.4);[s.el((sin(a)*6,21,cos(a)*4.6),1.7,tt) for a,_,_ in ring(11)]
    for x in(-1,1):
      f=flap(P,.5,.25);s.g('w%d'%x);[s.bez((x*3,18,-3),(x*(13+j*3)*cos(f*.6),32-j*13+12*f,-7),(x*(26-j*5)*cos(f*.6),30-j*21+20*f,-10),1.6,1.2,w,bul=5.4-j) for j in(0,1)];s.g('v%d'%x);[s.bez((x*3,18,-2.4),(x*(12+j*3)*cos(f*.6),30-j*12+12*f,-5),(x*(24-j*5)*cos(f*.6),28-j*19+19*f,-8.4),.6,.25,g) for j in(0,1)]
      e=A(x*(14-5*P.a),16+13*P.w*(x>0),10+13*P.a*(x>0));s.g('a%d'%x);s.bez((x*6,20,0),(x*14,15,2),e,1.9,1.4,sk);s.tor(lerp((x*14,15,2),e,.8),1.8,.5,g,R=basis(n_(e-A(x*14,15,2))));s.el(e,1.6,sk)
    h=A(14-5*P.a,16+13*P.w,10+13*P.a);v=n_(A(0,1-1.1*P.a,.3+P.a));s.g('sp');s.cap(h-v*12,h+v*13,.9,.9,g);s.g('sq');s.cone(h+v*13,h+v*28,3,.1,tt,k=1);[s.cone(h+v*13,h+v*20+A(x*5,0,0),1.8,.1,tt,k=1) for x in(-1,1)];s.tor(h+v*13,2.8,.9,gm,R=basis(v))
    h2=A(-14,16,10);s.g('pl');[s.bez(h2+A(q*2,-6,-2),h2+A(q*.6,1,2),h2+A(-q*(2.6-1.6*P.a),5,6),.8,.8,s.metal(0xc8d4e4)) for q in(-1,1)];[s.bez(h2+A(q*2.6,5,6),h2+A(q*2.4,8,9),h2+A(q*.4,9,11),.9,.4,s.metal(0xc8d4e4)) for q in(-1,1)]
    with hd(s,(0,22,.4),P,1.35):H(s,P,'face',sk,None,0x8060e0,fem=1,mo=0);s.g('mm');s.el((0,1.8,3.9),(2.4,.6+P.j*1.2,.8),s.mat(0x8a2c48));[s.box((u*.8,2.1,4.5),(.34,.5,.2),tt,o=.1) for u in(-2,-1,0,1,2)];hairs(s,P,s.mat(0xf8c8e0),14,9,1.4,5,.6);s.g('cr');s.tor((0,8.6,0),4.7,.9,gm);[th((sin(a)*4.9,11.4+(1.6 if j%2==0 else 0),cos(a)*4.9),1.5 if j%2==0 else 1.1,ry(a)) for j,(a,_,_) in enumerate(ring(8))]
    [(s.g('ot%d'%j),th((sin(t*.6+j*1.26)*23,10+sin(t+j)*4,cos(t*.6+j*1.26)*17),2.1,ry(t+j)@rz(j))) for j in range(5)]
@d('g079','追いかけてくる廊下','振りむくたびに、さっきより近い。突きあたりの扉は口の形。',120,0xa0c0a0,'boss','迫る扉:d13,3.6;部屋番号四:h4!curse;のびる壁:y5+y4;ランプ落とし:R11,1!burn;突きあたり:q11+a5.2',sig='突きあたり')
def _(s,P):
  wl=s.mat(0x4a7a68,pat=VSTR,pf=.35,pa=.5,pc=0x2c5046);w=s.mat(0x6a3c28);cp=s.mat(0xb02c3c,pat=CHECK,pf=.3,pa=.5,pc=0xe0b050);g=s.metal(GOLD);k=s.mat(0x100c14);l=s.glow(0xffd880);cl=s.mat(0xd8ccb8);t=ph(P);T=P.t;n=6;O=[]
  for i in range(n):u=i/(n-1);O.append((A(sin(t-i*.8)*(1+i*1.),17+sin(t*2-i)*1.2-P.d*7-i*.5,13-i*7.4+(P.a*10-P.w*5)*(1-u)),ry(cos(t-i*.8)*.12)@rz(sin(t-i)*.06+(.12*sin(T+i))),1-u*.32))
  for i,(o,R,q) in enumerate(O):
    s.push(o,R,q);z=4;s.g('w%d'%i);[s.box((x*12.4,0,0),(1,15,z+.8),wl,o=.3) for x in(-1,1)];[s.box((x*12.2,-9,0),(1.3,5,z+.9),w,o=.3) for x in(-1,1)];s.box((0,15,0),(13.4,1.2,z+.9),cl,o=.4);s.box((0,-15,0),(13.4,1.2,z+.8),w,o=.4);s.g('cp%d'%i);s.box((0,-13.4,0),(6,.5,z+1),cp,o=.1)
    if i%2:[(s.g('dr%d%d'%(i,x)),s.box((x*13.6,-3,0),(.6,9.4,3),s.mat(0x8a5030),o=.2),s.el((x*14.4,-3,2),.8,g),s.box((x*14.3,5,0),(.3,1.2,1.2),g)) for x in(-1,1)]
    else:[(s.g('lp%d%d'%(i,x)),s.cap((x*13,3,0),(x*16,4,0),.6,.6,g),s.cone((x*16,4.4,0),(x*16,8,0),1.3,2.2,l)) for x in(-1,1)]
    for x in(-1,1):f=t+i*1.3+(x>0)*pi;s.g('lg%d%d'%(i,x));y1=-(o[1])/q;s.cap((x*10,-15,0),(x*13,-15.5+(0 if P.ph is None else 0),1),1.6,1.4,w);s.cone((x*13,-15,1),(x*14,y1+(max(0,sin(f))*3 if P.ph is not None else 0),2+cos(f)*2.4*(P.ph is not None)),1.5,.5,w)
    s.pop()
  o,R,q=O[0];s.push(o+R@A(0,0,5),R);s.g('fr');s.box((0,14.4,0),(13.4,2,1.4),w,o=.5);[s.box((x*12.4,0,0),(1.9,15,1.4),w,o=.5) for x in(-1,1)];op=.35+.12*sin(T)+.8*P.w+.2*P.a
  s.g('in');s.box((0,-1,-3),(10.6,13,.5),k);[s.el((x*(3+j*2.4),5-j*4+sin(T+j),-2.2),(1,.7,.4),s.glow(0xff5050)) for x in(-1,1) for j in range(2)];s.g('tn');s.bez((0,-10,-2),(0,-11,8),(sin(T)*3,-13+4*P.w,14+13*P.a),3.4,2,cp,k=1)
  for x in(-1,1):s.push((x*10.6,0,0),ry(x*op*1.2));s.g('dd%d'%x);s.box((-x*5.2,-1,0),(5.2,12.8,.9),s.mat(0x8a4a2c),o=.4);[s.box((-x*5.2,y,1),(3.4,3.8,.4),w,o=.3) for y in(6,-6)];s.el((-x*9,-1,1.6),1.2,g);[s.cone((-x*10.2,y,.4),(-x*13,y,1.4),1.2,.1,s.mat(BONE)) for y in(-10,-5,0,5,10)];s.el((-x*5.2,6,1.6),(2.4,1.7,.5),k);s.el((-x*5.2,6,2),(1.4,1.1,.4),s.glow(0xffd040));s.pop()
  s.g('nb');s.box((0,14.6,1.6),(3.4,1.4,.4),g,o=.2);s.pop()
@d('g080','夢の主 ララバイ・モルフェ','すべての夢を抱いて眠る大きな揺りかご。起こせば夢は消え、起こさなければ、あなたが消える。',144,0xc8a0ff,'boss','子守唄:h4!slow+v6;夢のつぶて:s12,.26;揺りかごゆすり:c6.8,4;羊雲の群れ:W!slow;金色の目覚まし:t3.6,5;永遠の二度寝:B30,3,s!slow+q11',sig='永遠の二度寝')
def _(s,P):
  c=s.mat(0xe8dcff,sss=.7);c2=s.mat(0xb8a0f0,sss=.6);n=s.mat(0x4a3a9a,pat=DOTS,pf=.16,pa=1,pc=0xffe8a0);g=s.metal(GOLD);w=s.mat(0xfffaff);sk=s.mat(0xf4dce8);h_=s.mat(0x8ad0f0,sss=.5);wd=s.mat(0x9a6ab0,spec=.7);t=P.t;q=.1*sin(ph(P))-.14*P.w+.2*P.a
  with flo(s,P,9,1.8,.5):
    s.g('cl')
    for j,(a,_,_) in enumerate(ring(11)):s.el((sin(a)*20,-3+1.2*sin(t+a*2),cos(a)*15),(8,5,7.4),(c,c2)[j%2],k=3,disp=NOISE,amp=.9,f=.35)
    s.el((0,-2,0),(18,6,13),c,k=3);s.push((0,4,0),rz(q));s.g('cr');[s.bez((-17,8,z),(0,-9,z),(17,8,z),1.7,1.7,g) for z in(-10,10)];s.g('bk')
    for j in range(9):a=-1.25+j*.31;s.cap((sin(a)*17,5-cos(a)*8+4,-10),(sin(a)*17,5-cos(a)*8+4,10),2,2,wd,k=.4)
    [s.cap((x*17,8,-11),(x*17,8,11),1.8,1.8,g) for x in(-1,1)];[(s.el((x*17,10.6,z*11),2.2,g)) for x in(-1,1) for z in(-1,1)]
    s.g('bl');s.el((0,8,2),(15,6,10.6),n,k=2,**dict(CL,amp=1.));[s.el((x,6.4+2*sin(x),11),(4,2.4,2),w,k=1,**CL) for x in(-10,-5,0,5,10)];s.g('pw');s.el((0,13,-8),(12,8,4.4),w,k=1,**CL)
    s.g('bd');s.el((0,12,-1),(8.4,8,6.6),n,k=2,**CL)
    for x in(-1,1):e=A(x*(15-6*P.a),14+16*P.w+sin(t+x),12+13*P.a);s.g('a%d'%x);s.cap((x*7.4,16,-1),(x*16,14,3),3,3,n,k=1,**CL);s.cone((x*16,14,3),lerp((x*16,14,3),e,.85),3,4.6,n,k=1,**CL);s.el(e,2.5,sk);[s.cap(e,e+A(j*1.8,-.6,3.4),1,.7,sk) for j in(-1,0,1)]
    with hd(s,(0,18,-1),P,1.9):H(s,P,'face',sk,None,0x8060d0,shut=1 if not P.w and not P.a else 0,fem=1,brow=0x6ab0d8);hairs(s,P,h_,11,9,1.35,6,.6);s.g('ht');s.tor((0,8,0),5,1.6,w,**FU);s.bez((0,9,0),(3,22,-2),(13,14+sin(t),-3),4.8,1.4,n,k=1,**CL);s.el((13.4,12.6+sin(t),-3),2.2,g);s.g('bb');s.el((1.4,1.4,5),1.9+.8*P.br,s.mat(0xd8f0ff,spec=2,gloss=60,sss=1.))
    s.pop()
    s.g('mb');s.bez((-16,8,-13),(-21,52,-11),(0,50,1),1.4,1,g);R_=ry(t*.5+P.a*1.5);s.push((0,46,1),R_);s.tor((0,0,0),12,.7,g);[s.cap((x,0,z),(0,3.4,0),.35,.35,g) for a,x,z in ring(6,12)]
    for j,(a,x,z) in enumerate(ring(6,12)):
      y=-7-(j%2)*3+sin(t+j);s.cap((x,0,z),(x,y+2,z),.22,.22,w);s.g('mm%d'%j);m=(s.mat(0xffe890,emi=.5),w,s.mat(0xff90b0),s.mat(0xffe890,emi=.5),c,s.mat(0x80d0ff))[j]
      if j in(0,3):s.push((x,y-1,z),ry(-t*.5));[s.cone((0,0,0),(sin(b)*4,cos(b)*4,0),1.9,.3,m,k=.5) for b,_,_ in ring(5)];s.pop()
      elif j in(1,4):[s.el((x+q2*2,y-1+(q2==0),z),(2,1.7,1.8),m,k=.8) for q2 in(-1,0,1)];s.el((x+3,y-.6,z+1),1.2,s.mat(0x4a3a60))
      else:s.tor((x,y-1,z),2.2,1,m,R=rx(pi/2)) if j==2 else s.el((x,y-1,z),(2.4,2.4,2.4),m)
    s.pop()
