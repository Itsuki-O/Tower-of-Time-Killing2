from lib import *
NIGHT=lambda s,c=0x1c1c48,e=0xd0e0ff:s.mat(c,pat=DOTS,pf=.3,pa=1,pc=e)
ST=0xfff0b0
@d('g081','宇宙の迷子 ベビー・コスモ','親とはぐれた星の赤子。あやしてくれる人を、銀河じゅうで探している。',116,0xffd0f0,'boss','がらがら惑星:c5.2,3.2;夜泣き:v6;よだれ隕石:l5!slow;はいはい突進:d12,3.4;だっこ:q10+a4.8',sig='だっこ')
def _(s,P):
  w=s.mat(0xf6f6fc);i=s.metal(0xb0b8d0);sk=s.mat(0xc8b8ff,pat=DOTS,pf=.22,pa=.8,pc=0xffffff,sss=.5);p=s.mat(0xf090b8);g=s.metal(GOLD);gl=s.mat(0xb0f0ff,spec=2,gloss=60,sss=1.);t=P.ph;T=P.t;z=P.a*8-P.w*4;q=sin(t or 0) if t is not None else 0;y=8+P.br*.4-P.d*3
  s.push((0,y,z),rx(-.18*P.w+.14*P.a));s.g('b');s.el((0,4,-6),(12,10.4,13),w,k=2,**dict(CL,amp=.7));s.el((0,6,-14),(11,10,8),w,k=2);s.g('st');[s.tor((0,4,zz),11.4-abs(zz+6)*.2,.9,p,R=rx(pi/2)) for zz in(-12,-1)];s.box((0,14.4,-8),(4.4,2,4.4),i,o=.8);s.el((0,16.4,-8),1.4,s.glow(0xff6080))
  for x in(-1,1):
    s.g('l%d'%x);s.cap((x*8,0,-13),(x*13,-5,-13-q*x*4),5,4.2,w,k=1);s.el((x*14,-5.6,-9-q*x*4),(4,3,5),i)
    h=A(x*11,-5+(18*P.w-2*P.a if x>0 else 0),9+q*x*4+(9*P.a if x>0 else 0));s.g('a%d'%x);s.cap((x*8.4,4,2),h,4,3.4,w,k=1);s.tor(lerp((x*8.4,4,2),h,.82),3.6,.9,i,R=basis(n_(h-A(x*8.4,4,2))));s.el(h,3.6,sk);[s.cap(h,h+A(j*2,0,3.6),1.2,1,sk,k=.5) for j in(-1,0,1)]
  h=A(11,-5+18*P.w-2*P.a,9+9*P.a);s.g('gg');v=n_(A(.4,.9-.7*P.a,.4+P.a));s.cap(h,h+v*11,1,.9,g);c=h+v*16;s.el(c,5,s.mat(0xe0a060,pat=STRIPE,pf=.3,pa=.7,pc=0xa86040));s.tor(c,7.4,.7,s.mat(0xf8e0a0),R=rz(.4),fl=.5)
  s.pop()
  with hd(s,(0,y+10,z+6),P,2.5,.4):s.g('h');s.el((0,4.4,0),(5,4.8,4.8),sk,k=1);s.el((0,2.6,1),(4.6,3,4.2),sk,k=1);eyes(s,2.1,4.4,4.2,1.5,0x6040c0,'big',.35);[s.el((x*3.4,2.4,3.8),(1.1,.8,.5),p) for x in(-1,1)];s.g('pc');s.tor((0,1.6,5),1.5,.6,p,R=rx(pi/2));s.el((0,1.6,5.4),.9,g);s.g('hr');s.bez((0,8.6,2),(1.6,11.4,3),(-.6,11,5),.7,.2,s.glow(ST));s.g('hm');s.tor((0,0,-.4),5.2,1,i);[s.tor((0,4.4,0),6.2,.35,gl,R=ry(a)@rx(pi/2)) for a in(.2,1.8)];[s.el((x*6,4.4,0),(.9,1.7,1.7),i) for x in(-1,1)]
  [(s.g('s%d'%j),s.push((sin(T*.5+j*1.57)*24,24+j*6+sin(T+j)*2,cos(T*.5+j*1.57)*16),ry(T+j),.45),[s.cone((0,0,0),(sin(a)*6,cos(a)*6,0),2.6,.4,s.glow(ST)) for a,_,_ in ring(5)],s.pop()) for j in range(4)]
@d('g082','十二宮の合成獣 ゾディアルケー','星座をぜんぶ混ぜたら、だれにも名づけられない獣になった。',122,0xffd070,'boss','獅子の牙:r6.6;射手の雨:R12,1!bleed;蠍の一刺し:t2,3!poison;水瓶ながし:w10!slow;十二宮めぐり:B30,3,s+v5',sig='十二宮めぐり')
def _(s,P):
  n=NIGHT(s,0x2a2a68);g=s.metal(GOLD);st=s.glow(ST);fu=s.mat(0xe0a040);w=s.mat(0xf4f0e8);r=s.mat(0xd04848);sc=s.mat(0x4a9ac0);T=P.t;q=quad(s,P,L=23,H=17,ch=8.6,hp=7.4,w=6,lt=2.7,neck=(8,10),stride=8);qbody(q,'bulk',n,None,dict(FU,amp=.5));qlegs(q,'paw' if 0 else 'talon',n,g);M=(q.F+q.B)/2
  a=q.B+A(0,3,-5);s.g('tl');TT=[a,a+A(0,4,-8),a+A(sin(T),14,-12),a+A(sin(T)*1.5,24,-7+6*P.a),a+A(sin(T)*2,27-4*P.a,2+11*P.a)];[(s.cap(TT[j],TT[j+1],2.7-j*.3,2.4-j*.3,r,k=.4),s.tor(TT[j+1],2.5-j*.3,.5,g,R=basis(n_(TT[j+1]-TT[j])))) for j in range(4)];s.el(TT[4],(2.6,2.4,3),r);s.bez(TT[4],TT[4]+A(0,1,6),TT[4]+A(0,-4,7),1.3,.1,g)
  for x in(-1,1):wing(s,x,M+A(x*6,6,4),'feath',n,w,flap(P,.4,.3),24,.8)
  s.push(M+A(0,8,1),rx(.15*P.a-.15*P.w));s.g('ar');s.el((0,6,0),(4.6,6,4),n,k=2);s.el((0,11,0),(6.4,3.4,4),n,k=1.4);hb=A(-7,12,11);s.bez((-5.6,11,0),(-9,10,5),hb,1.7,1.3,n);pl=A(7,12,2-6*P.w);s.bez((5.6,11,0),(11,10,-1),pl,1.7,1.3,n);s.g('bw');[s.bez(hb,hb+A(-1,k*8,1),hb+A(-1,k*13,-4),1,.3,g) for k in(-1,1)];[s.cap(hb+A(-1,k*13,-4),pl,.2,.2,st) for k in(-1,1)];s.cap(pl,hb+A(0,0,6),.4,.4,st);s.cone(hb+A(0,0,5),hb+A(0,0,9),1.4,.1,st)
  with hd(s,(0,13,0),P,.95):s.g('h2');s.el((0,4,0),(3.6,4.4,3.8),n,k=1);eyes(s,1.5,4.6,3.2,1,0xfff0a0);s.tor((0,7,0),4,.6,g);[s.bez((x*2.4,7,0),(x*6,9,0),(x*5,14,1),1.1,.1,g) for x in(-1,1)]
  s.pop()
  for x in(-1,1):e=q.F+A(x*13,1+7*P.w,9+7*P.a);s.g('cl%d'%x);s.bez(q.F+A(x*6,1,3),q.F+A(x*14,4,2),e,1.7,1.7,r);[s.bez(e,e+A(k*3.4,1,3),e+A(k*(.6+P.w),1,8),1.9,.2,r,bul=.5) for k in(-1,1)]
  with q.head(1.45):
    s.push((0,3,-1.4),I3);s.g('mn')
    for j,(a_,_,_) in enumerate(ring(12,1,T*.1)):s.g('z%d'%(j%3));s.cap((sin(a_)*5,cos(a_)*5,0),(sin(a_)*8.4,cos(a_)*8.4,-.6),1.9,1.5,fu,k=1.);s.el((sin(a_)*9.4,cos(a_)*9.4,-.4),1.6,(g,st)[j%2])
    s.tor((0,0,-.8),9.4,.4,st,R=rx(pi/2));s.pop();s.g('h');s.el((0,3,1),(4.4,4.2,4),fu,k=1);s.el((0,1.6,4.4),(2.6,2,2.4),w,k=.8);s.el((0,2.8,6.4),(1.2,.8,.6),s.mat(DARK));eyes(s,2,4.2,4.2,1,0x60e0ff,'mad');mouth(s,.2,5.4,2.2,P,4,h=1.3);[s.tor((x*5.4,5.6,-.4),2.4,1,w,R=rz(pi/2)@rx(x*.3),**RB) for x in(-1,1)]
  s.g('cs');p=[M+A(9,5,9),M+A(9.6,1,3),M+A(9,5,-2),M+A(9.6,0,-7),M+A(8,4,-12)];[s.cap(p[j],p[j+1],.3,.3,st) for j in range(4)];[s.el(x,1.1,st) for x in p]
@d('g083','無重力の茶室 センノ・ゼロ','畳四枚半の宇宙船。にじり口から入った者は、正座のまま星になる。',118,0xc0e0a0,'boss','柄杓打ち:r7;熱い一服:l4!burn;畳返し:t2.6,4;静寂:p6,slow;一期一会:q10+R12,1.2',sig='一期一会')
def _(s,P):
  tt=s.mat(0xa8b870,pat=VSTR,pf=.8,pa=.3,pc=0x7a8a48);w=s.mat(0x5a3a28);sh=s.mat(0xfaf4e0,emi=.35);r=s.mat(0x6a5a40,pat=VSTR,pf=.7,pa=.5,pc=0x3e3424);k=s.mat(0x24242c);i=s.metal(0x5a5a68);g=s.metal(GOLD);gr=s.mat(0x7ac050);T=P.t
  with flo(s,P,14,2.2,.6):
    s.push((0,0,0),ry(.16)@rz(.04*sin(T)));s.g('fl');s.box((0,0,0),(16,1.6,14),w,o=.6);[(s.g('tm%d'%(j%2)),s.box((x*7.4,1.9,z*6.6),(7,.5,6.2),tt,o=.1)) for j,(x,z) in enumerate(((-1,-1),(1,-1),(1,1),(-1,1)))];s.g('un');[s.cone((x*11,-1.4,z*9),(x*11,-6,z*9),2.6,1.6,i,o=.4) for x in(-1,1) for z in(-1,1)];[s.cone((x*11,-6,z*9),(x*11,-11-2*sin(T*3+x),z*9),1.6,.2,s.mat(0x80d0ff,emi=.7,hi=0xffffff)) for x in(-1,1) for z in(-1,1)];s.g('wl');[s.cap((x*15,1,z*13),(x*15,29,z*13),1.1,1,w) for x in(-1,1) for z in(-1,1)];s.box((0,15,-13),(14.4,13,.6),sh);s.box((-14.8,15,0),(.6,13,12.6),sh);[s.box((x*5,12,-12.2),(.3,10,.3),w) for x in(-2,-1,0,1,2)];[s.box((0,y,-12.2),(14.4,.3,.3),w) for y in(6,12,18)];s.g('rf');[s.tri((x*19,28,-17),(x*19,28,17),(0,38,0),r,th=1.8) for x in(-1,1)];[s.tri((-19,28,z*17),(19,28,z*17),(0,38,0),r,th=1.8) for z in(-1,1)];s.el((0,38.4,0),(3,1.6,3),w)
    s.g('kt');s.box((8,3.4,2),(3.4,1.6,3.4),k,o=.3);s.el((8,7,2),(3.6,3,3.6),i);s.tor((8,8.4,2),2.4,.5,i);s.bez((5,9,2),(8,14,2),(11,9,2),.5,.5,i);[s.el((8+sin(T+j)*1.4,12+j*3,2),1.2+j*.4,s.mat(0xe8f4f8,sss=1.)) for j in range(2)];s.g('kk');s.box((0,15,-12),(2.4,6.4,.3),s.mat(0xffffff));s.tor((0,15,-11.6),1.7,.45,k,R=rx(pi/2))
    s.push((-3,2.4,3),rx(.3*P.a-.14*P.w)@ry(.2));s.g('b');s.cone((0,0,0),(0,10,0),8.4,4.6,k,k=1.4,o=1,**CL);s.el((0,10,0),(6,3.6,4.6),k,k=1,**CL);s.tri((-2,11,4),(2,11,4),(0,3,6),s.mat(0xf0f0f0),th=.8)
    h=A(9-2*P.a,9+12*P.w,9+13*P.a);h2=A(-4,6,9);s.g('a');s.cap((5.4,10,0),(10,6,3),2.4,2.4,k,**CL);s.cone((10,6,3),h,2.4,4.4,k,**CL);s.cap((-5.4,10,0),(-9,6,4),2.4,2.4,k,**CL);s.cone((-9,6,4),h2,2.4,4,k,**CL);[s.el(x,1.7,i) for x in(h,h2)];s.g('cw');s.cone(h2+A(0,.4,1.6),h2+A(0,4.6,1.6),2,3.4,s.mat(0x3a2a2a,spec=1.2),o=.6);s.el(h2+A(0,4.6,1.6),(2.9,.6,2.9),gr);s.g('hs');v=n_(A(0,.6-.6*P.a,.8));s.cap(h-v*3,h+v*15,.5,.5,s.mat(0xd8c080));s.cone(h+v*15-A(0,1.4,0),h+v*15+A(0,1.4,0),1.9,2,s.mat(0xd8c080))
    with hd(s,(0,12,.6),P,1.3):s.g('h');s.el((0,4.4,0),(4.4,4.8,4.4),i,k=1);s.box((0,5,3.4),(3.4,1.4,1.4),k,o=.7);[s.el((x*1.5,5,4.8),.8,s.glow(0x90ff70)) for x in(-1,1)];s.g('hc');s.el((0,8,-.4),(4.6,2.8,4.6),k,**CL);s.cone((0,8.4,0),(0,11.4,0),4.4,4,k,o=.6);s.g('bd');[s.bez((x,1,3.8),(x,-2,4.6),(x*.6,-5,3.8),.8,.15,s.mat(0xe8e8e0)) for x in(-1,0,1)]
    s.pop();s.pop()
@d('g084','隕石砲の土竜艦長 ズリ','地面がない場所でも穴を掘る。掘った穴は、たまに別の銀河につながる。',118,0xff9060,'boss','隕石砲:t3,3!burn;ドリル潜行:k2.8+a4;星くずシャベル:c5,3;岩盤散弾:s12,.18;銀河の抜け穴:q11+d13,3.6',sig='銀河の抜け穴')
def _(s,P):
  r=s.mat(0x7a5a5a,pat=SPOTS,pf=.16,pa=.6,pc=0x4a3438);i=s.metal(0x7a88a0);y=s.mat(0xf0b030,spec=.9);k=s.mat(0x24242e);m=s.mat(0x4a3c4a);p=s.mat(0xf0a0a8);g=s.metal(BRASS);bl=s.glow(0x70e0ff);T=P.t;t=(P.ph or 0)+T*.5+P.a*5;D=dict(disp=ROCK,amp=1.6,f=.2)
  with walk(s,P,6,17,9,i,y,2.2,'claw',up=.7,lean=.5):
    s.g('ro');s.el((0,2,-2),(16,9,15),r,k=2,**D);[s.el((x,yy,z),(3,1.4,3),k,op=1,k=.6) for x,yy,z in((-9,9,-5),(8,9,-9),(13,4,3))];s.g('dr');s.push((0,2,13),rz(t));s.cone((0,0,-2),(0,0,3),7.4,7.4,i,o=1);s.cone((0,0,3),(0,0,19),6.8,.2,y,disp=RIB,amp=1.,f=.5);[s.cone((sin(a)*5,cos(a)*5,5),(sin(a)*7.4,cos(a)*7.4,8),1.1,.1,i) for a,_,_ in ring(6)];s.pop()
    s.g('ck');s.cone((0,8,-1),(0,13,-1),9,8,i,o=.8);s.tor((0,13,-1),8,1,y)
    a=.5+.25*P.w-.2*P.a;s.push((11,13,-6),rx(-a+.0)@ry(.12));s.g('cn');s.el((0,0,0),(4.6,4.4,4.6),i);s.cone((0,0,2-3*P.a),(0,0,21-4*P.a),3,3.8,k,o=.5);[s.tor((0,0,z-3*P.a),3.4+z*.02,.8,y,R=rx(pi/2)) for z in(6,13,20)];s.el((0,0,21-4*P.a),(3,3,1.6),s.mat(0xff8030,emi=.8,hi=0xfff0a0));P.w and s.el((0,0,23),4,r,**RK);s.pop()
    s.push((-1,12,0),rx(.16*P.a-.16*P.w));s.g('ml');s.el((0,7,0),(8,8.4,7),m,k=1,**FU);s.g('jk');s.el((0,5,-.4),(8.8,6.4,7.8),s.mat(0x3a4a8a),k=1,**CL);[s.el((x*2.4,5+j*3-1,7.4),.8,g) for x in(-1,1) for j in range(2)]
    for x in(-1,1):e=A(x*(12-4*P.a),6+10*P.w*(x<0),9+8*P.a);s.g('a%d'%x);s.cap((x*7,9,0),e,3,2.8,s.mat(0x3a4a8a),k=1,**CL);s.el(e,(3.6,3,2.4),p,k=.6);[s.cone(e+A(j*1.6,0,1),e+A(j*2.4,-.6,6),1,.1,p) for j in(-1.4,-.5,.5,1.4)]
    with hd(s,(0,13,1),P,1.4):s.g('h');s.el((0,4,0),(4.8,4.4,4.6),m,k=1,**FU);s.cone((0,3.4,2.4),(0,3,9),2.8,1.3,p,k=1);[s.cone((0,3,8.4),(sin(a)*3,3+cos(a)*3,10.4),.8,.2,p) for a,_,_ in ring(9)];[(s.tor((x*2.1,6,3.4),1.8,.55,g,R=ry(x*.3)@rx(pi/2)),s.el((x*2.1,6,3.2),1.5,bl)) for x in(-1,1)];mouth(s,.4,4.6,1.7,P,3);s.g('cp');s.cone((0,7.6,0),(0,10.4,0),4.4,5.6,s.mat(0x3a4a8a),o=.5);s.cone((0,7.8,2),(0,7.2,5),4.4,4.2,k,o=.2);s.el((0,9.4,4.8),(1.4,1.4,.5),g)
    s.pop()
@d('g085','反物質の双貌将軍 ポジ・ネガ','白い半身と黒い半身。触れあった部分だけが、いつも消えつづけている。',120,0xe0a0ff,'boss','白の斬撃:c5.2,2.4;黒の斬撃:c5.2,2.4!curse;反転:k2.6;対消滅弾:s2,.6+B18,1;完全対消滅:q10+a6',sig='完全対消滅')
def _(s,P):
  W_=s.metal(0xe8ecf8);K=s.metal(0x24202e);wl=s.mat(0xffffff,emi=.6);kl=s.mat(0x0a0810,spec=0);v=s.mat(0xe060ff,emi=.8,hi=0xffffff);T=P.t;b=bip(s,P,leg=16,tor=20,sw=11,hip=6,lt=2.9,style='slash',al=22,hunch=.08);M_={1:(W_,wl),-1:(K,s.mat(0x8040c0,emi=.5))}
  for x,h,kn,f in b.legs:m,l=M_[1 if x>0 else -1];s.g('l%d'%x);s.cone(h,kn,3.4,2.8,m,o=.5);s.el(kn,3.1,l);s.cone(kn,f+A(0,1,0),2.8,3.6,m,o=.5);s.box(f+A(0,.4,1.8),(3.2,1.8,5.4),m,o=1);s.cone(kn+A(0,0,2),kn+A(0,5,4),1.4,.1,m)
  with b.torso():
    for x in(-1,1):m,l=M_[x];s.g('t%d'%x);s.el((x*5.2,14,0),(6.6,6.6,6.4),m,k=.6);s.el((x*3.8,5,0),(4.4,6,5),m,k=.6);[s.cap((x*2.6,4+j*4.4,6),(x*8,6+j*4.4,4.4),.6,.4,l) for j in range(3)];s.g('sh%d'%x);s.el((x*14,20,0),(6,4.6,6),m,k=.6);[s.cone((x*(14+j*2),22,(j-1)*3),(x*(20+j*3),30-j*3,(j-1)*4-2),1.6,.1,m) for j in range(3)];s.g('cp%d'%x);[s.bez((x*(3+j*4),18,-6),(x*(6+j*5),6+sin(T+j)*2,-13),(x*(5+j*6)+sin(T+j)*3,-13+j*2,-17),3.4,1.4,(wl if x>0 else kl),k=1.4,**CL) for j in range(2)]
    s.g('sm');n=9;[s.bez((0,j*2.6-2,6.4),(sin(j*2.3+T*2)*2.4,j*2.6-.8,8),(0,j*2.6+.6,6.4),1.1,.8,v,k=.6) for j in range(n)]
  arms(b,'plate',W_,wl,side=(1,));arms(b,'plate',K,s.mat(0x8040c0,emi=.5),side=(-1,))
  with b.head(1.45):
    for x in(-1,1):m,l=M_[x];s.g('h%d'%x);s.el((x*2,4.4,0),(2.9,5.2,4.8),m,k=.5);s.box((x*2,4.8,4.2),(1.7,.7,.9),kl if x>0 else l,o=.2,R=rz(x*.2));s.el((x*2,4.9,4.9),.5,s.glow((0x4060ff,0xff4080)[x<0]));[s.bez((x*3,7,-1-j),(x*(8+j*2),12-j*3,-3),(x*(9+j*3),20-j*5,-6),1.5,.12,m) for j in(0,1)];s.cone((x*1.4,.4,3.6),(x*.6,-3,5),1.3,.2,m)
    s.g('mk');[s.el((sin(T*3+j)*.7,j*1.7-1,4.8-abs(j-3)*.3),.8,v) for j in range(7)]
  for h,dv,m,l in((b.hR,b.dR,wl,W_),(b.hL,(-.5,.5,.9),kl,K)):
    with W(s,h,dv):s.g('w%d'%int(h[0]));s.cap((0,-4,0),(0,3,0),1.2,1.2,l);s.bez((0,3,-3.4),(0,2,0),(0,3,3.4),1,1,v);s.box((0,15,0),(.6,12,2),m,o=.6);s.cone((0,26,0),(0,33,0),1.9,.1,m);s.g('we%d'%int(h[0]));[s.cone((0,6+j*5,1.6),(0,8+j*5,4.4),1,.1,v) for j in range(4)]
@d('g086','赤色巨星の老帝 ベテル','膨らみすぎて、自分の玉座も飲みこんだ。最後のくしゃみを、千年こらえている。',124,0xff5030,'boss','老帝の掌:t3.4,3!burn;太陽風:w12!burn;赤い巨体:j4.4!burn;紅炎の鞭:c6,2.8!burn;千年目のくしゃみ:a7!burn+W!burn',sig='千年目のくしゃみ')
def _(s,P):
  R1=s.mat(0xe04020,emi=.35,hi=0xffd060,pat=VEIN,pf=.14,pa=.8,pc=0xffb040);f=s.mat(0xff8030,emi=.75,hi=0xffe080);g=s.metal(GOLD);w=s.mat(0xffe8d0,emi=.2);dk=s.mat(0x5a1410);T=P.t;k=1+.02*P.br+.07*P.w-.03*P.a
  with walk(s,P,2,7,5,s.mat(0x9a2c1c),g,4,'ball',o=pi/2,lean=.7):
    s.push((0,17,0),rz(.03*sin(T)),k);s.g('b');s.el((0,0,0),(21,20,19),R1,k=1,**dict(NO,amp=1.4,f=.2));s.g('co')
    for j,(a,_,_) in enumerate(ring(15,1,T*.05)):h=6+3*sin(T+j*2.3)+3*P.a;s.bez((sin(a)*19,cos(a)*18.4,-3),(sin(a+.1)*(23+h*.4),cos(a+.1)*(22+h*.4),-4),(sin(a+.3)*(22+h),cos(a+.3)*(21+h),-6),3.4,.2,f,k=1.4)
    [s.bez((sin(a)*17,y,cos(a)*16),(sin(a+.3)*26,y+8,cos(a+.3)*24),(sin(a+.6)*17,y+1,cos(a+.6)*16),1.4,1.2,f,k=.6) for a,y in((1.2,5),(-.9,-9),(.7,-12))]
    s.push((0,0,0),ry(.36));s.g('f');eyes(s,6.4,5,17.4,2.8,0xffe080,'sad',.3);[s.bez((x*2.4,11,17),(x*7,12.4,16.4),(x*12,8,13),1.9,.5,w,k=.6) for x in(-1,1)];s.g('ns');s.el((0,-.4,19.6),(3.4,3+P.w,3),R1,k=1);[s.el((x*1.3,-2,21.6),.7,dk) for x in(-1,1)];s.g('mo');s.el((0,-8,17.4),(5,1+P.j*4,2.4),dk);s.g('bd');[s.bez((x*1.2,-4.6,20),(x*7,-4.4,21),(x*13,-9+sin(T+x),16),2.4,.5,w,k=.8) for x in(-1,1)];[s.bez((x,-11,16),(x*1.4,-17,18),(x*.8+sin(T+x),-24+abs(x),14),2.4,.3,w,k=1) for x in(-6,-3,0,3,6)];s.pop()
    s.g('cr');s.cone((0,17.4,0),(0,21,0),9.4,10,g,o=.4);[(s.cone((sin(a)*9.6,20,cos(a)*9.6),(sin(a)*12.4,29,cos(a)*12.4),2,.2,g),s.el((sin(a)*12.4,29.4,cos(a)*12.4),1.2,s.glow(0xffe0a0))) for a,_,_ in ring(8)]
    for x in(-1,1):e=A(x*(27-10*P.a),-4+17*P.w,13+13*P.a);s.g('a%d'%x);s.bez((x*17,3,2),(x*28,1,5),e,4,3.4,R1,k=1.4);s.el(e,4.6,R1,k=1);[s.cap(e,e+A(j*2.4,0,5),1.6,1.3,R1,k=.8) for j in(-1,0,1)];s.tor(lerp((x*28,1,5),e,.6),4,1,g,R=basis(n_(e-A(x*28,1,5))))
    s.pop()
@d('g087','パルサーの曲芸道化 ピコピコ','一秒に三十回まわって、一度も目を回さない。まわりは全員、目を回す。',118,0x80ffe0,'boss','点滅:k2+k2+k2;電波ジャグリング:s6,.5!shock;ビームなわとび:x8!shock;球のり:d12,3;高速自転:B32,4,s!shock+a5',sig='高速自転')
def _(s,P):
  a_=s.mat(0x4a3ad0,spec=.8);b_=s.mat(0xf8f4ff);c=s.mat(0xff50a0,spec=.8);y=s.glow(0xfff080);bm=s.mat(0x80ffe8,emi=.85,hi=0xffffff);g=s.metal(GOLD);T=P.t;t=(P.ph or 0)+P.a*3;sp=T*1.+P.a*2;y0=(abs(sin(P.ph))*2 if P.ph is not None else 0);z=P.a*9-P.w*4;s.push((0,11+y0-P.d*3,z),rx(t));s.g('bl');s.el((0,0,0),11,s.mat(0x24306a,pat=STRIPE,pf=.14,pa=1,pc=0xf0f4ff,spec=1.3));s.pop();s.g('br');s.push((0,11+y0-P.d*3,z),rz(.35));s.tor((0,0,0),14.4,.9,bm,fl=.5);s.pop()
  s.push((0,22+y0-P.d*8+P.br*.3,z),rz(.08*sin(T))@rx(.2*P.a-.2*P.w));s.g('l')
  for x in(-1,1):f=A(x*4+2*sin(T+x)*0,0,1.4*sin(T+x));s.g('l%d'%x);s.bez((x*2.4,13,0),(x*6,7,2),f,2,1.7,(a_,c)[x>0],k=.8);s.el(f+A(0,.6,2.4),(2,1.6,4),(c,a_)[x>0]);s.bez(f+A(0,.6,5),f+A(0,1,8),f+A(0,4,7),1.2,.5,(c,a_)[x>0]);s.el(f+A(0,4.4,7),1.1,g)
  s.g('b');s.el((-2.4,17,0),(4.4,6,4.6),a_,k=.6);s.el((2.4,17,0),(4.4,6,4.6),c,k=.6);s.el((0,23,0),(6,3,4.4),b_,k=1);[s.el((0,14+j*3.4,4.8),1.2,y) for j in range(3)];s.g('rf');[s.tri((0,25,0),(sin(a)*9,23+1.2*(j%2),cos(a)*8),(sin(a+.45)*9,23+1.2*((j+1)%2),cos(a+.45)*8),(b_,c,a_)[j%3],th=.7) for j,(a,_,_) in enumerate(ring(14))]
  H_=[]
  for x in(-1,1):e=A(x*(14-3*P.a),23+4*sin(T*1.+x)+6*P.w,4+9*P.a);H_.append(e);s.g('a%d'%x);s.bez((x*6,22,0),(x*12,17,2),e,2,1.7,(c,a_)[x>0]);s.el(e,2.2,b_,k=.6);[s.cap(e,e+A(j*1.4,2,1.4),.8,.6,b_) for j in(-1,0,1)]
  for j in range(7):u=j/7;an=u*2*pi+T*1.;p=A(sin(an)*17,33+cos(an)*11,5+2*sin(an*2));s.g('j%d'%(j%3));s.el(p,2.2,(bm,s.mat(0xff90c0,emi=.6),s.mat(0xffe870,emi=.6))[j%3])
  with hd(s,(0,24.4,.4),P,1.35):
    H(s,P,'face',b_,None,0x40e0c0,mo=0,brow=0x4a3ad0);s.g('nz');s.el((0,3.4,5),1.6,c);mouth(s,1.4,3.9,2.7,P,6);[s.cone((x*1.8,7,4.2),(x*1.8,1,4.4),.7,.1,(a_,c)[x>0]) for x in(-1,1)];s.g('ht');[s.bez((x*2,8,0),(x*(8+j),16-j*2,z_),(x*(11+j)+sin(T+x),8-j*2,z_*1.6),3,.8,(a_,c,b_)[(j+(x>0))%3],k=.8) for x in(-1,1) for j,z_ in((0,1),(1,-4))]
    [s.el((x*(11.4+j)+sin(T+x),7-j*2,z_*1.6),1.6,y) for x in(-1,1) for j,z_ in((0,1),(1,-4))];s.push((0,5,0),ry(sp)@rz(.4));s.g('bm');[s.cone((0,q*6,0),(0,q*(17+7*P.a),0),.6,3+P.a,bm) for q in(-1,1)] if P.w or P.a else [s.cone((0,q*6,0),(0,q*13,0),.5,1.6,bm) for q in(-1,1)];s.pop()
  s.pop()
@d('g088','ワームホールの太公望','竿を別の宇宙に垂らし、釣れたものを、この宇宙で料理する。',118,0x70b0ff,'boss','釣り針:q10;次元の抜き打ち:t1.8,5;竿しなり:c6.2,2.4;釣果ばらまき:l7;大物:q11+t4,2+v5',sig='大物')
def _(s,P):
  c=s.mat(0x3a5a8a,pat=CHECK,pf=.2,pa=.4,pc=0x5a80b0);st=s.mat(0xd8b870,pat=VSTR,pf=.7,pa=.4,pc=0x9a7c3c);sk=s.mat(0xc0a890);w=s.mat(0xf4f4f8);g=s.metal(GOLD);v=s.mat(0x9060ff,emi=.75,hi=0xffffff);k=s.mat(0x0a0814,spec=0);T=P.t
  def hole(p,R,q,j):
    s.push(p,R);s.g('wh%d'%j);s.el((0,0,0),(q,q,.6),NIGHT(s,0x100a28,0xffffff));[s.tor((0,0,0),q*(1+.12*i),q*.09,(v,s.mat(0x50c0ff,emi=.75,hi=0xffffff))[i%2],R=rx(pi/2)) for i in range(2)];[s.bez((sin(a+T)*q*1.1,cos(a+T)*q*1.1,0),(sin(a+T+.4)*q*1.35,cos(a+T+.4)*q*1.35,0),(sin(a+T+.9)*q*1.3,cos(a+T+.9)*q*1.3,0),q*.1,.1,v) for a,_,_ in ring(6)];s.pop()
  with flo(s,P,9,2,.6):
    s.g('rk');s.cone((0,-1,-3),(0,-9,-4),14,3,s.mat(0x7a7488),k=1,o=1.4,**dict(RK,amp=1.6));s.el((0,0,-3),(14,2.4,12),s.mat(0x5a8a6a),k=1,**NO);s.cap((-8,2,-8),(-8,8,-8),1.4,1.2,s.mat(WOOD));s.el((-8,11,-8),(5,4,5),s.mat(0x4a8a5a),k=1,**FU)
    s.g('b');s.push((0,2,-2),rx(.15*P.a-.2*P.w));[(s.g('lg%d'%x),s.bez((x*3.4,2,1),(x*10,3,5),(x*2,1.4,9),2.7,2,c,k=1,**CL),s.el((x*1.4,1.6,10),(2.6,1.4,1.8),sk)) for x in(-1,1)];s.g('b');s.cone((0,0,0),(0,12,0),7,5,c,k=1,**CL);s.el((0,12,0),(6.6,3.6,4.6),c,k=1,**CL);s.g('mn');s.cone((0,5,-1),(0,15,-1),11,4,st,k=1,**FU)
    h=A(9-3*P.a,9+7*P.w,8+5*P.a);s.g('a');s.bez((6,11,0),(11,7,2),h,2.4,1.9,c,**CL);s.el(h,1.9,sk);s.bez((-6,11,0),(-9,6,4),h+A(-4,-3,-2),2.4,1.9,c,**CL);s.el(h+A(-4,-3,-2),1.9,sk)
    tip=h+A(5-2*P.a,25+5*P.w-17*P.a,17-24*P.w+14*P.a);s.g('rd');s.bez(h-A(1,4,3),lerp(h,tip,.6)+A(0,5,-3),tip,1.1,.3,s.mat(0x8a5a30));[s.tor(lerp(h,tip,u)+A(0,4*u*(1-u)*3,-3*u*(1-u)*2),.8,.25,g) for u in(.3,.6)]
    with hd(s,(0,12.6,.6),P,1.4):H(s,P,'face',sk,None,0x4080ff,brow=0xf4f4f8,mo=0);s.g('bd');[s.bez((x,1.4,3.6),(x*1.4,-4,5.4),(x*.8+sin(T+x)*.5,-12+abs(x)*1.4,4),1.5,.2,w,k=.8) for x in(-3,-1.5,0,1.5,3)];s.g('ht');s.cone((0,12.4,0),(0,8,0),.6,8.6,st,o=.3,**dict(RB,amp=.2));s.el((0,12.4,0),1.2,c);s.g('st');s.bez((1.4,1.6,4.6),(5,2,7),(8,4,7),.25,.2,s.mat(0x60a050));leaf(s,(8,4,7),(11,6,7),1.2,s.mat(0x60a050),1)
    s.pop()
    tp=A(0,2,-2)+tip;hc=tp+A(3+sin(T),-20+6*P.w,7);hole(hc,rx(1.25)@ry(.1),6.4,0);s.g('ln');s.cap(tp,hc,.18,.18,s.mat(0xffffff));hole(A(-21,27+sin(T)*1.4,-7),ry(.5),7,1);s.g('fs');q=A(-18,26+sin(T)*1.4,-3);s.push(q,ry(.8)@rx(.2*sin(T*2)));s.el((0,0,4),(3.4,4.4,7),s.mat(0xf08a70,spec=1),k=1,**SC_);eyes(s,2.8,1,8.4,1.5,0xffffff,'big',.9);s.el((0,-1.4,10.6),(1.7,1+.8*abs(sin(T*2)),1),s.mat(0x5a1420));[s.tri((x*3,0,3),(x*8,2+2*sin(T*2),0),(x*3,-2,0),s.mat(0xffc090),th=.5) for x in(-1,1)];s.pop()
@d('g089','最後の探査機 ヴォイドジャー翁','届くあてのない挨拶を、まだ送りつづけている。返事をしたのが、間違いだった。',120,0xffe090,'boss','五十五の言語で:h4!curse;黄金の円盤:s3,.4!bleed+c5,2;アンテナ照射:b15!shock;磁気の腕:c6.4,2.6;こちら、地球:v7!shock+B24,2',sig='こちら、地球')
def _(s,P):
  w=s.metal(0xe0e4ee);g=s.metal(0xf0c050);k=s.mat(0x2a2a34);r=s.mat(0xc83a3a);bl=s.mat(0x2c4a98,pat=CHECK,pf=.4,pa=.5,pc=0x90b0ff);bd=s.mat(0xf0f0f0);rs=s.mat(0x9a6a48);l=s.glow(0xffe8a0);T=P.t
  with flo(s,P,20,2.2,.8):
    s.push((0,12,-4),ry(.25)@rx(-.2+.35*P.a-.3*P.w));s.g('ds');s.cone((0,0,-1),(0,0,6),2.4,21,w,o=.5) if 0 else None
    for j in range(5):s.tor((0,0,j*1.8-3+.35*j*j*.4),4+j*4.2,1.7,w,R=rx(pi/2),k=1,fl=.8)
    s.el((0,0,-3),(5,5,2.4),w,k=1);[s.cap((sin(a)*19,cos(a)*19,5),(0,0,19),.5,.5,k) for a,_,_ in ring(4,1,.6)];s.g('fd');s.cone((0,0,17),(0,0,21),2.4,3,k,o=.4);s.el((0,0,21),2.2,l);s.tor((0,0,6),21,.9,r,R=rx(pi/2));s.pop()
    s.g('bs');s.cone((0,-6,2),(0,3,2),9,9,k,o=1);[s.box((sin(a)*9,-1.6,2+cos(a)*9),(2.6,3.2,.7),(w,g)[j%2],R=ry(a),o=.2) for j,(a,_,_) in enumerate(ring(8))];s.tor((0,3,2),9,.8,g);s.tor((0,-6,2),9,.8,g)
    s.push((0,-1.6,11.4),ry(.2+.0));s.g('gd');s.push((0,0,1),rz(T));s.cone((0,0,0),(0,0,.9),7,7,g,o=.3);[s.tor((0,0,1),2+i*1.3,.15,s.metal(0xb88a30),R=rx(pi/2)) for i in range(4)];[s.cap((0,0,1.2),(sin(a)*(3+j),cos(a)*(3+j),1.2),.18,.18,k) for j,(a,_,_) in enumerate(ring(5))];s.el((0,0,1.1),1.2,k);s.pop();s.pop()
    with hd(s,(0,3,7),P,1.35):s.g('h');s.box((0,4.4,0),(4.6,4.4,4.2),w,o=1.2);s.box((0,5,4),(3.8,2.4,.6),k,o=.6);[s.el((x*1.7,5,4.6),(1.3,1.3,.6),s.mat(0xffc040,emi=.6)) for x in(-1,1)];[s.bez((x*.6,8,4),(x*2.4,8.8,4.4),(x*4.6,7,3.6),.9,.3,bd,k=.5) for x in(-1,1)];s.g('bd');[s.bez((x,1.4,4),(x*1.5,-3,6),(x*1+sin(T+x)*.5,-10+abs(x),5),1.3,.2,bd,k=.7) for x in(-3.4,-1.7,0,1.7,3.4)];s.el((0,2.4,4.6),(1.6,.3+P.j,.5),k);s.box((4.7,6,0),(.4,1.6,1.6),rs,o=.2)
    for x in(-1,1):
      e=A(x*(31-9*P.a),(9 if x>0 else -3)+sin(T+x)*2+13*P.w*(x>0),7+15*P.a);md=A(x*19,6 if x>0 else -7,2);s.g('bm%d'%x);a=A(x*8,-1,2)
      for p,q in((a,md),(md,e)):[s.cap(p+A(0,o,0),q+A(0,o,0),.45,.45,g) for o in(-1.4,1.4)];[s.cap(lerp(p,q,u)+A(0,-1.4,0),lerp(p,q,u+.16)+A(0,1.4,0),.3,.3,g) for u in(0,.17,.34,.51,.68,.84)]
      s.el(md,2.2,k)
      if x>0:s.g('hd');s.el(e,2.6,w);[s.bez(e,e+A(j*3,1,3),e+A(j*1.4,0,8),1,.5,w) for j in(-1,0,1)]
      else:s.g('rt');[s.cone(e+A(x*j*4,0,0),e+A(x*(j*4+3.6),0,0),2.2,2.2,k,o=.3) for j in range(3)];[s.box(e+A(x*(j*4+1.8),0,0),(.4,3.4,3.4),rs,o=.1) for j in range(3)]
    s.g('sp');[s.box((x*13,-13-abs(x)*2,0),(6,.4,4),bl,R=rz(-x*.4),o=.1) for x in(-1,1)];[s.cap((x*5,-5,1),(x*9,-11,0),.7,.7,g) for x in(-1,1)]
@d('g090','天球儀の支配者 オルレリウス','九つの惑星を腕に従え、九つの運命を回す。あなたの星は、もう止められている。',146,0x90a8ff,'boss','惑星うち:t3.6,4;公転:c7,3.8+c7,3.8;土星の輪刃:s4,.5!bleed;太陽核:b16!burn;重力崩し:q12!slow;惑星直列:B32,3,s+R13,1.6',sig='惑星直列')
def _(s,P):
  g=s.metal(0xd8a040);g2=s.metal(0xf4d080);k=s.metal(0x2c2c4c);n=NIGHT(s,0x1c1c58,0xffffff);su=s.mat(0xffb030,emi=.75,hi=0xffffff);l=s.glow(0x90d0ff);T=P.t;t=T*.5+P.a*1.6-P.w*.5
  with walk(s,P,3,17,12,g,k,2.8,'claw',R0=7,o=pi/3,lean=.6):
    s.g('bs');s.cone((0,-3,0),(0,3,0),9,12,k,o=1);s.tor((0,3,0),12,1.4,g);[s.box((sin(a)*12.4,0,cos(a)*12.4),(1.4,1.4,.8),g2,R=ry(a),o=.2) for a,_,_ in ring(12)];gear(s,(0,6,0),11,g,t,I3,16,1.4,'gg');s.g('cl');s.cone((0,5,0),(0,15,0),5,3.4,g,o=.6)
    s.push((0,24,0),rx(.1*P.a-.08*P.w));s.g('sn');s.el((0,0,0),10,su,k=1);[s.bez((sin(a)*9,cos(a)*9,0),(sin(a+.1)*12.4,cos(a+.1)*12.4,0),(sin(a+.35)*14.4+0,cos(a+.35)*14.4,-1),2,.2,su,k=1) for a,_,_ in ring(12,1,T*.2)];s.g('cg');[s.tor((0,0,0),12.6,.9,g,R=ry(a)@rx(pi/2)) for a in(.2,1.25,2.3)];s.tor((0,0,0),12.6,.9,g)
    PL_=[(17,1.9,0xb0a8a0,.15,1.7),(21,2.6,0xf0c080,-.2,1.3),(25.5,2.9,0x4a90e0,.1,1.),(29.5,2.3,0xe06040,-.12,.8)]
    for j,(R_,q,c,ti,sp) in enumerate(PL_):
      s.push((0,1-j*1.2,0),rx(ti)@rz(ti*.8));s.g('r%d'%j);s.tor((0,0,0),R_,.55,(g,g2)[j%2]);a=t*sp+j*1.9;p=A(sin(a)*R_,0,cos(a)*R_);s.g('p%d'%j);s.el(p,q*1.35,s.mat(c,spec=.8,pat=SPOTS,pf=.3,pa=.5,pc=shade(c,.6) if 0 else (0x5aa050 if j==2 else 0x8a5a40)));s.pop()
    # 大腕(木星・土星)
    for x in(-1,1):
      e=A(x*(28-11*P.a),-3+19*P.w,17+15*P.a) if x>0 else A(-(27-9*P.a),3+7*sin(T)*.3+12*P.w,15+9*P.a);md=A(x*25,5,3);s.g('a%d'%x);s.cap((x*11,2,1),md,2.4,2.2,g);s.el(md,3.6,k);s.tor(md,3.6,.7,g2,R=rz(pi/2));s.cap(md,e,2.2,2,g);v=n_(e-md)
      if x>0:s.g('ju');s.el(e+v*7,8,s.mat(0xe0a878,pat=STRIPE,pf=.18,pa=.8,pc=0xa85a40,spec=.6));s.el(e+v*7+A(4,-2,5),(2.4,1.6,2.4),s.mat(0xc84a30))
      else:s.g('sa');s.el(e+v*5,5.6,s.mat(0xf0d8a0,pat=STRIPE,pf=.25,pa=.4,pc=0xc8a060));s.push(e+v*5,rz(.4)@rx(.2));s.tor((0,0,0),9.4,1.5,g2,fl=.3);s.tor((0,0,0),12,.7,s.mat(0xc8b088),fl=.3);s.pop()
    with hd(s,(0,11,2),P,1.55):s.g('h');s.cone((0,0,0),(0,8,0),3.4,4.4,k,o=1);s.el((0,8,0),(4.6,3.4,4.6),k,k=1);s.push((0,4.6,3.4),I3);s.g('fc');s.el((0,0,0),(4,4.6,1.6),g2);eyes(s,1.7,.8,1.4,1.1,0x60c0ff,'mad',.1);s.cone((0,.6,1.2),(0,-1.4,2.4),.5,.9,g2);s.box((0,-2.6,1.4),(1.7,.4+P.j,.4),k,o=.1);s.pop();[s.bez((x,0,4),(x*1.3,-4,5),(x*.6,-8+abs(x),4),1.1,.2,g,k=.4) for x in(-2,0,2)];s.g('cr');s.tor((0,10.4,0),4.4,.9,g);[s.cap((x,10.4,z),(0,18,0),.5,.4,g2) for a,x,z in ring(6,4.4)];s.push((0,18,0),I3);s.g('mo');s.tor((0,0,0),3.4,1.3,s.mat(0xf4ecc0,emi=.4),R=ry(.5)@rx(pi/2));s.el((2.8,1,0),(3.6,3.6,3),n,op=1);s.pop()
    s.pop()
@d('g091','第1刻 目覚まし公爵 リンリン','塔のすべてを起こす役。起きなかった者は、二度と起きなくする。',118,0xffc040,'boss','ベル連打:v3+v4+v5;短針の突き:r7;五分後にもう一度:k2.6+c4.6,3;ぜんまい逆回し:a4.6;起床の刻:B28,3+R11,1.2',sig='起床の刻')
def _(s,P):
  r=s.mat(0xd83c3c,spec=1.2,gloss=36);g=s.metal(0xe0b048);w=s.mat(0xfaf4e4);k=s.mat(0x24202c);T=P.t;sk=sin(T*6)*(.03+.07*P.a);b=bip(s,P,leg=11,tor=6,sw=8,hip=8,lt=2.6,style='thrust',al=9,hunch=0);legs(b,'boot',k,g)
  c=A(0,b.hy+17 if hasattr(b,'hy') else 30,b.z)
  c=b.T((0,15,0));s.push(c,rz(sk)@ry(.28*(1-.4*P.a))@rx(.1*P.a-.1*P.w+.3*P.d));s.g('b');s.cone((0,0,-7),(0,0,6),18,18,r,o=2);s.tor((0,0,6),17.4,2,g,R=rx(pi/2));s.el((0,0,6.4),(16.4,16.4,1.2),w);[s.box((sin(a)*13.4,cos(a)*13.4,7.8),(.7,2 if j%3==0 else 1.1,.3),k,R=rz(-a),o=.1) for j,(a,_,_) in enumerate(ring(12))]
  eyes(s,5,4.4,7,2.6,0xffb030,'mad',.1);s.g('mo');s.el((0,-6.4,7.4),(5.4,1.4+P.j*3.4,1.2),s.mat(0x5a1420));[s.box((u*1.9,-5.2+P.j*2,8.4),(.8,1,.4),w,o=.1) for u in(-2,-1,0,1,2)];[s.bez((x*.8,-2.4,8),(x*5,-2,8.6),(x*9,1.4,7.4),1.5,.25,k,k=.6) for x in(-1,1)];s.g('hn');s.push((0,0,9),rz(-.6-T*.1));s.cap((0,0,0),(0,8.4,0),1,.7,k);s.cone((0,8,0),(0,12,0),2,.1,k);s.pop();s.el((0,0,9.4),1.7,g)
  for x in(-1,1):s.push((x*11,17,0),rz(-x*.5+sin(T*6+x)*(.05+.2*P.a)));s.g('bl%d'%x);s.cap((0,0,0),(0,4,0),1,1,g);s.el((0,7,0),(8,5.6,8),g,k=1);s.el((0,3.6,0),(8.6,2.6,8.6),g,op=1);s.el((0,12.8,0),1.3,r);s.pop()
  s.g('hm');s.push((0,18,0),rz(sin(T*6)*(.3+.4*P.a)));s.cap((0,0,0),(0,8,0),.8,.8,k);s.cap((-2.6,9,0),(2.6,9,0),2,2,k);s.pop();s.g('hd');s.bez((-6,24,0),(0,33,0),(6,24,0),1.2,1.2,g);s.g('ky');s.push((0,0,-8),rz(T));s.cap((0,0,0),(0,0,-5),1.1,1.1,g);[s.tor((x*3.4,0,-6),3,.9,g,R=rx(pi/2)) for x in(-1,1)];s.pop();s.pop()
  for x in(-1,1):
    e=c+A(x*(27-9*P.a),-8+17*P.w*(x>0)+3*sin(T+x),9+16*P.a*(x>0));s.g('a%d'%x);[s.tor((1-u)**2*(c+A(x*17,1,0))+2*u*(1-u)*(c+A(x*29,2,2))+u*u*e,2,.8,(g,k)[j%2],R=basis(n_(e-c-A(x*17,1,0)))) for j,u in enumerate(np.linspace(0,.94,9))];s.el(e,3,w)
    if x>0:v=n_(A(0,.6-.6*P.a+.4*P.w,1));s.g('sw');s.cap(e-v*3,e+v*14,1,.8,k);s.cone(e+v*13,e+v*25,3,.1,s.metal(0xd0d8e8));s.tor(e+v*2,2.6,.7,g,R=basis(v))
@d('g092','第2刻 柱時計のグランマ','子どもたちを胴の中に隠した。数えてみたら、一人多い。',120,0xd8a060,'boss','振り子ふり:c6,3;胴の扉:q9;隠した子ら:s7,.4;鳩の伝令:h4;ひとり多い:t3.4,5!curse+q9',sig='ひとり多い')
def _(s,P):
  w=s.mat(0x7a4426,pat=VSTR,pf=.25,pa=.5,pc=0x4a2414);w2=s.mat(0x9a5c34);g=s.metal(GOLD);iv=s.mat(0xf8f0dc);k=s.mat(0x140c14);h_=s.mat(0xf0ecf4);sh=s.mat(0x7a4a8a,pat=CHECK,pf=.25,pa=.5,pc=0xc8a0d8);sk=s.mat(0xe8ccb8);T=P.t
  with walk(s,P,4,11,5,w,g,2.4,'claw',R0=9,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.16)@rz(.02*sin(T)));s.g('b');s.box((0,3,0),(12,4,9),w,o=.8);s.box((0,20,-1),(9.4,14,7),w,o=.6);s.box((0,34,0),(12,2,9),w2,o=.6);s.g('dr');s.box((0,19,6.4),(6.8,11.4,.6),k,o=.4);op=.3+.1*sin(T)+.7*P.w;s.push((-7,19,6.6),ry(op*1.3-.0));s.box((6.6,0,0),(6.8,11.6,.5),w2,o=.3);s.box((6.6,0,.3),(5.2,9.6,.5),s.mat(0xa0d8e8,spec=2,sss=.9),o=.2);s.el((12,0,.9),.9,g);s.pop()
    for j,(x,y) in enumerate(((-3.6,12),(3.4,13),(-3,20),(3.6,21),(0,27))):s.g('ch%d'%j);s.el((x+sin(T+j)*.3,y,6.6+(2*P.a)),(2.4,2.6,1.8),s.mat((0xf0d0b8,0xc89878,0xf8e0d0,0xd8b090,0x3a3048)[j]),k=.6);eyes(s,0,0,0,0) if 0 else [s.el((x+sin(T+j)*.3+q*.9,y+.3,8.3+2*P.a),.42,(s.mat(DARK) if j<4 else s.glow(0xff4040))) for q in(-1,1)]
    s.push((0,31,7.4),rz(.4*sin(T)+1.2*P.a-.6*P.w));s.g('pd');s.cap((0,0,0),(0,-19,0),.6,.6,g);s.el((0,-21,0),(4.4,4.4,1.4),g);s.el((0,-21,1),(2.4,2.4,.7),s.metal(0xf8e0a0));s.pop()
    s.g('hd');s.box((0,46,0),(11.4,11,8),w,o=1.4);[s.bez((x*12,56,0),(x*6,64,0),(0,58,0),2.4,1.4,w2,k=1) for x in(-1,1)];s.el((0,61,0),2.2,g);s.g('fc');s.tor((0,46,7.6),8.6,1.2,g,R=rx(pi/2));s.el((0,46,7.2),(8.2,8.2,1),iv);[s.box((sin(a)*6.8,46+cos(a)*6.8,8.4),(.3,.9,.2),k,R=rz(-a),o=.05) for a,_,_ in ring(12)];s.push((0,46,0),I3);[s.tor((x*2.9,1.4,8.8),2.1,.35,g,R=rx(pi/2)) for x in(-1,1)];eyes(s,2.9,1.4,8.2,1.2,0x7a4a30,'sad',.1);s.g('ns');s.cone((0,1,8.6),(0,-1.4,11),.6,1.2,iv,k=.4);s.el((0,-4,8.4),(2.2,.5+P.j*1.6,.6),s.mat(0x7a2c30));s.pop();s.g('hr');[s.el((sin(a)*11,55+cos(a*2)*1.4,cos(a)*7),(4,3.6,4),h_,k=1.4) for a,_,_ in ring(9)];s.el((0,60,-3),(5,4.4,5),h_,k=1.4)
    s.g('sw');s.bez((-14,37,3),(0,30,13),(14,37,3),3.4,3.4,sh,bul=.2,**FU);s.pop()
    for x in(-1,1):e=A(x*(22-9*P.a),17+15*P.w+sin(T+x),13+14*P.a);s.g('a%d'%x);s.cap((x*11,33,1),(x*20,24,3),3,2.8,sh,k=1,**CL);s.cap((x*20,24,3),e,2.7,2.2,sh,k=1,**CL);s.el(e,2.5,sk);[s.cap(e,e+A(j*1.7,-.6,3),.9,.7,sk) for j in(-1,0,1)]
    e=A(22-9*P.a,17+15*P.w+sin(T+1),13+14*P.a);s.g('kn');[s.cap(e+A(q*1,-2,0),e+A(q*3,9,6),.4,.15,s.metal(0xd8dce8)) for q in(-1,1)]
@d('g093','第3刻 懐中時計の三月騎兵','遅刻だ、と叫びながら三百年走っている。目的地は忘れた。',118,0x80c0ff,'boss','遅刻突撃:d13,3!bleed;蓋の盾:S34;三連蹴り:r3.6+r3.6+r3.6;鎖時計なげ:c6.4,2.4;大遅刻:d13,3+d13,3+v5',sig='大遅刻')
def _(s,P):
  f=s.mat(0xf0e8dc);d1=s.mat(0x2c4a9a);g=s.metal(GOLD);r=s.mat(0xd84050);w=s.mat(0xffffff);k=s.mat(0x24202c);pk=s.mat(0xf0a0a8);wd=s.mat(0xa86a48);T=P.t;q=quad(s,P,L=20,H=17,ch=7.4,hp=8.6,w=5.6,lt=2.8,neck=(7,9),stride=10);M=(q.F+q.B)/2;qbody(q,'bulk',wd,None,dict(FU,amp=.7))
  for j,(x,fr,h,kn,an,ft) in enumerate(q.legs):s.g('l%d'%j);s.cap(h,kn,3.4 if fr else 5.4,2.4 if fr else 3.2,wd,k=1.4,**FU);s.cap(kn,ft+A(0,1.6,-1),2.4,1.9,wd,k=1,**FU);s.el(ft+A(0,1,2),(2.4,1.7,5.4 if not fr else 3.4),f,k=1)
  s.g('tl');s.el(q.B+A(0,4,-9),(4,4,3.4),f,**FU);s.g('sd');s.el(M+A(0,6,0),(7.4,3,7),r,**CL);[s.tor(M+A(0,1,z),7.8,.7,g,R=rx(pi/2)) for z in(-4,5)]
  with q.head(1.35):s.g('h');s.el((0,3.4,0),(4.2,4,4.6),wd,k=1,**FU);[s.el((x*1.2,2,4),(1.7,1.4,1.7),f,k=.6) for x in(-1,1)];s.el((0,3,5.4),.8,pk);eyes(s,2.6,4.6,2.8,1.3,0x60a0ff,'big',.7);[(s.bez((x*1.8,7,-1),(x*3,14,-4),(x*4,16+sin(T+x),-11),1.9,1,wd,bul=.6),s.bez((x*1.8,8,-.4),(x*3,13.4,-3),(x*3.8,15+sin(T+x),-9),1,.6,pk,bul=.6)) for x in(-1,1)];s.g('br');s.tor((0,2.4,2.4),3.3,.45,g,R=rx(pi/2+.3))
  o=M+A(0,8,-1);s.push(o,rx(.2*P.a-.16*P.w));s.g('b');[s.bez((x*3,0,0),(x*8,-1,5),(x*7,-9,3),2.1,1.7,w) for x in(-1,1)];[s.el((x*7,-10,4),(1.9,1.5,3.4),k) for x in(-1,1)];s.g('bb');s.cone((0,0,0),(0,11,0),5.4,4.4,d1,k=1,**CL);s.el((0,11,0),(6.4,3.4,4.4),d1,k=1);[s.el((x*1.7,3+j*3,5-j*.2),.7,g) for x in(-1,1) for j in range(3)];[s.cone((x*6.4,12,0),(x*6.8,13.6,0),2.4,2.8,g,o=.3) for x in(-1,1)]
  h=A(9,8+5*P.w,5+6*P.a);s.g('a');s.bez((6,11,0),(11,8,-2),h,1.9,1.6,d1);s.el(h,1.8,f);v=n_(A(-.05,.12+.5*P.w-.1*P.a,1));s.g('la');s.cap(h-v*11,h+v*18,.9,.8,w);s.cone(h+v*17,h+v*28,1.9,.1,k);s.cone(h+v*2,h+v*4,2.4,1,g);s.g('pn');s.tri(h+v*17,h+v*11,h+v*9+A(0,4+sin(T),-2),r,th=.4,**CL)
  s.g('sh');c=A(-11,8+sin(T)*.4,6);s.bez((-6,11,0),(-10,9,2),c,1.9,1.6,d1);s.push(c+A(0,0,1.6),ry(.35));s.cone((0,0,0),(0,0,1.8),7.4,7.4,g,o=.4);s.el((0,0,1.8),(6.4,6.4,.7),w);[s.box((sin(a)*5,cos(a)*5,2.5),(.25,.8,.2),k,R=rz(-a),o=.05) for a,_,_ in ring(12)];s.cap((0,0,2.7),(sin(T*3)*4.4,cos(T*3)*4.4,2.7),.3,.15,r);s.cap((0,0,2.7),(1.4,2.4,2.7),.4,.3,k);s.tor((0,9,0),1.7,.5,g,R=rx(pi/2));s.push((0,-7.4,.6),rx(-1.9));s.cone((0,0,7),(0,.9,7),7,7,g,o=.3) if 0 else None;s.pop();s.pop()
  with hd(s,(0,12.4,.4),P,1.2):s.g('hh');s.el((0,3.8,0),(3.9,3.8,3.9),f,k=1);[s.el((x*1.1,2.4,3.2),(1.5,1.2,1.4),w,k=.5) for x in(-1,1)];s.el((0,3.2,4.4),.7,pk);eyes(s,1.9,4.6,3.1,1.1,0xe04050,'mad');[(s.bez((x*1.6,7,0),(x*2.6,14,0),(x*(4+sin(T+x)*.6),20,-3),1.6,.9,f,bul=.5)) for x in(-1,1)];s.g('hm');s.cone((0,5.8,0),(0,9,0),4.4,3.6,d1,o=.6);s.cone((0,6.4,1.6),(0,5.6,4.6),4.2,4,k,o=.2);s.el((0,7.6,4),(1.2,1.4,.4),g)
  s.pop()
@d('g094','第4刻 漏刻の河童仙人','水時計の水が、頭の皿とつながっている。こぼすと時間が乱れる。',118,0x70e0b0,'boss','皿の水かけ:w9!slow;漏刻おとし:t3,3!slow;甲羅相撲:d11,3.2+c3.6,3;時の滴:R11,1!slow;満水の刻:W!slow+q10',sig='満水の刻')
def _(s,P):
  m=s.mat(0x4a9a70,spec=.7);b_=s.mat(0xe0dca8);sh=s.mat(0x6a5a34);w=s.mat(0x58b8f4,spec=1.6,gloss=50,sss=.8,hi=0xffffff);br=s.metal(0xb88a48);k=s.mat(0x2c3a34);g=s.metal(GOLD);y=s.mat(0xe8b040);wh=s.mat(0xf4f4ec);T=P.t;b=bip(s,P,leg=8,tor=19,sw=10,hip=6.4,lt=3,style='staff',al=19,hunch=.2);legs(b,'web',m,y);tors(b,'belly',m,b_);arms(b,'tube',m,y,hand=m)
  with b.torso():s.g('sh');s.push((0,11,-8),rx(-.2));s.el((0,0,0),(13,14,7.4),sh,k=1,**dict(PL,amp=.9,f=.22));s.tor((0,0,1),12.6,1.6,s.mat(0xa89058),R=rx(pi/2));s.pop();s.g('rb');s.tri((-8,18,4),(8,18,4),(-3,2,12),s.mat(0x7a3a5a),th=1,**CL);s.g('jz');[s.el((sin(a)*8.4,15-2.4*(1+cos(a)),1+cos(a)*8),1.5,s.mat(0x8a3a30,spec=1)) for a,_,_ in ring(13)]
  with b.head(1.55):s.g('h');s.el((0,3.8,0),(5,4.4,4.8),m,k=1);s.bez((0,3.4,3.6),(0,3.8,7.4),(0,2,9),2.8,1,y,k=.8);s.push((0,1.6,3),rx(P.j*.5));s.cone((0,0,0),(0,-.4,5),2,.7,y);s.pop();eyes(s,2.5,5,3.8,1.4,0xffd040,'big',.4);[s.bez((x,1,3),(x*1.3,-4,5),(x*.5,-10+abs(x),4),1,.2,wh,k=.6) for x in(-1.8,0,1.8)];s.g('hr');[s.cone((sin(a)*4,7.4,cos(a)*4),(sin(a)*7.4,5,cos(a)*7),1.4,.2,k) for a,_,_ in ring(13)];s.g('ds');s.cone((0,7.6,0),(0,9.6,0),4,6.4,wh,o=.4);s.el((0,9.6,0),(5.8,.9,5.8),w);[s.bez((sin(a)*5.6,9.6,cos(a)*5.6),(sin(a)*8,10,cos(a)*8),(sin(a)*8.4,4+sin(T+a),cos(a)*8.4),1,.6,w,k=.7) for a in(.6,2.4,4.4)]
  # 漏刻(三段の水槽)を背後にうかべる
  s.g('ws')
  for j,(x,y0,z,q) in enumerate(((-17,38,-9,5),(-21,24,-2,5.4),(-18,8,8,6.4))):p=A(x+sin(T+j)*.4,y0+b.z*0+cos(T+j)*.6,z);s.g('tk%d'%j);s.box(p,(q,q*.72,q),br,o=.5);s.box(p+A(0,q*.7,0),(q*1.1,.7,q*1.1),g,o=.2);s.box(p+A(0,q*.72,0),(q*.9,.4,q*.9),w);s.push(p+A(0,0,q),I3);s.tor((0,0,.2),q*.4,.35,g,R=rx(pi/2));s.pop();j<2 and (s.g('wt'),s.bez(p+A(-1,-1,q),p+A(-2,-3,q+2.4),p+A(-2.4,-(10 if j==0 else 12),q+3),1,.8,w))
  h=b.hR;s.g('st');s.cap(h-A(0,h[1]-1,0),h+A(0,20,0),1.2,1,s.mat(WOOD),**BK);s.push(h+A(0,24,0),ry(.4));s.tor((0,0,0),4.6,.9,g,R=rx(pi/2));[s.box((sin(a)*3.4,cos(a)*3.4,0),(.3,.8,.3),g,R=rz(-a)) for a,_,_ in ring(8)];s.el((0,0,0),2,w);s.pop()
@d('g095','第5刻 そろばん尼僧 イチノタマ','一珠はじくごとに、誰かの寿命が一日へる。計算は合っている。',118,0xffb060,'boss','珠はじき:s13,.14;そろばん橇:d12,3;ご破算:a5;利息の列:y5!curse;総決算:R14,1.1+t3.6,3',sig='総決算')
def _(s,P):
  k=s.mat(0x2a2030);w=s.mat(0xf8f4ee);wd=s.mat(0x8a4a28,spec=.8);r=s.mat(0xb83a30,spec=1);g=s.metal(GOLD);sk=s.mat(0xf0d4bc);T=P.t;b=bip(s,P,leg=8,tor=18,sw=8,hip=6,lt=2,style='cast',al=19,hunch=.06);gown(b,k,g,13,w,0,dict(CL,amp=.9),1);tors(b,'coat',k,g);arms(b,'sleeve',k,sk)
  with b.torso():s.g('ks');s.tri((-7,18,5),(6,16,5),(5,-2,10),s.mat(0xc89840,pat=CHECK,pf=.4,pa=.5,pc=0x8a5a28),th=1.2,**CL);s.g('jz');[s.el((sin(a)*7.4,14.4-3.4*(1+cos(a)),1+cos(a)*7),1.5,r) for a,_,_ in ring(14)]
  with b.head(1.4):H(s,P,'face',sk,None,0xd08030,fem=1,brow=0x6a5048);s.g('cw');s.el((0,5.4,-1.4),(5.6,6.2,5),w,k=1);s.bez((-5,7,1),(0,11,3.4),(5,7,1),1.4,1.4,w);[s.bez((x*4.6,5,0),(x*6.4,-2,1),(x*5,-9,2),2.4,1.6,w,k=1,**CL) for x in(-1,1)];s.el((0,7.4,4.4),.7,r)
  # 背後の巨大そろばん=光背
  s.push(b.T((0,24,-9)),ry(.16)@rz(.03*sin(T)));s.g('fr');[s.box((0,y,0),(23,1.5,2),wd,o=.5) for y in(-17,17)];[s.box((x*22,0,0),(1.5,18,2),wd,o=.5) for x in(-1,1)];s.box((0,6,0),(22,.9,1.5),wd,o=.3);[s.el((x*22,y,1.4),1.5,g) for x in(-1,1) for y in(-17,17)]
  for j in range(9):
    x=(j-4)*4.8;s.g('rd%d'%(j%3));s.cap((x,-17,0),(x,17,0),.35,.35,g);u=int((T*.7+j*2.3)%2);s.cone((x,11+(u*3)-1.2,0),(x,11+(u*3),0),1,2.2,r,o=.3);s.cone((x,11+u*3,0),(x,12.2+u*3,0),2.2,1,r,o=.3);gap=int((j*3+int(T*.9))%5)
    for q in range(4):y=-15+q*3.6+(5 if q>=gap else 0);s.cone((x,y-1.2,0),(x,y,0),1,2.2,(wd if j%3 else r),o=.3);s.cone((x,y,0),(x,y+1.2,0),2.2,1,(wd if j%3 else r),o=.3)
  s.pop()
  for x,h in((1,b.hR),(-1,b.hL)):s.g('fb%d'%x);[s.push(A(*h)+A(sin(T+j*2.1)*4.4,4+cos(T+j*2.1)*3,3+j*2+6*P.a),rx(T+j)) and 0 or (s.cone((0,-1.3,0),(0,0,0),1,2.4,r,o=.3),s.cone((0,0,0),(0,1.3,0),2.4,1,r,o=.3),s.pop()) for j in range(3)]
@d('g096','第6刻 将棋倒しの行進王','一枚が倒れると、次が立つ。だれも最後の一枚を見たことがない。',118,0xf0f0ff,'boss','ドミノ倒し:y6;牌の壁:t2.2,5;ぞろ目:c4,3+c4,3;逆行する列:d12,3.4;最後の一枚:W+t4,4',sig='最後の一枚')
def _(s,P):
  w=s.mat(0xf8f4ea,spec=1);k=s.mat(0x24202e,spec=1);r=s.mat(0xc83440);g=s.metal(GOLD);T=P.t;t=ph(P)
  def tile(p,R,q,a,b_,m,d_):
    s.push(p,R,q);s.g('t');s.box((0,0,0),(5,10,1.7),m,o=.7);s.box((0,0,1.7),(4,.35,.25),d_,o=.1);PT={0:[],1:[(0,0)],2:[(-1,1),(1,-1)],3:[(-1,1),(0,0),(1,-1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(1,1),(-1,1),(1,-1),(-1,0),(1,0)]};[s.el((u*2.3,5+v*2.6,1.7),(1,1,.4),d_) for u,v in PT[a]];[s.el((u*2.3,-5+v*2.6,1.7),(1,1,.4),d_) for u,v in PT[b_]];s.pop()
  n=9
  for i in range(n):a=pi*.62+i*(1.78*pi/n);an=(a+T*0);wv=max(0,sin(t*1.-i*.7))**3;R_=20;s.g('q%d'%i);tl=(.5*wv+1.1*P.a*(i<5)*(1-i*.12)-.2*P.w);p=A(sin(an)*R_,10.4*cos(min(1.3,tl))*1.05+0,cos(an)*R_*.8-3);tile(p,ry(an+pi/2)@rx(tl),1.,(i*2+1)%7,(i*5+3)%7,(k,w)[i%2],(w,k)[i%2])
  y=(abs(sin(P.ph))*2.4 if P.ph is not None else P.br*.3)-P.d*4;z=P.a*9-P.w*4;s.push((0,y,z+3),ry(.24)@rz(.04*sin(t))@rx(.22*P.a-.18*P.w+.3*P.d))
  [(s.g('lg%d'%x),s.cap((x*5,8,0),(x*5.4,2,0),2.2,2,k),s.el((x*5.6,1.4,1.4),(2.8,1.7,4),r)) for x in(-1,1)];s.g('b');s.box((0,27,0),(12,20,4),w,o=1.6);s.box((0,27,4.1),(10,.7,.5),k,o=.2);[s.el((u*6,15.6+v*5,4.2),(2.2,2.2,.6),k) for u,v in((-1,-1),(1,1),(-1,1),(1,-1),(-1,0),(1,0))];s.g('f');eyes(s,5,38,4.4,2.6,0xff4050,'mad',.1);s.el((0,31.4,4.4),(4.6,1+P.j*2.4,1),s.mat(0x6a1420));[s.box((u*1.8,32.4+P.j,5.2),(.7,.8,.3),w,o=.1) for u in(-2,-1,0,1,2)];s.g('cp');s.el((0,46,-1),(13,3.4,5.4),s.mat(0xffffff),k=1,**FU);[s.bez((x*10,45,-3),(x*15,26+sin(T+x),-9),(x*13+sin(T+x)*2,6,-12),5,2.4,r,k=1.4,**CL) for x in(-1,0,1)];s.g('cr');s.cone((0,48,0),(0,51,0),7.4,8,g,o=.4);[(s.cone((sin(a)*7.6,50,cos(a)*5),(sin(a)*9.4,58,cos(a)*6),1.7,.2,g),s.el((sin(a)*9.4,58.4,cos(a)*6),1.1,r)) for a,_,_ in ring(7)]
  for x in(-1,1):e=A(x*(21-8*P.a),21+17*P.w*(x>0)+sin(T+x),9+14*P.a);s.g('a%d'%x);s.bez((x*12,34,0),(x*21,31,2),e,2.4,2,k);s.el(e,3,s.mat(0xffffff));(tile(e+A(0,8-5*P.a,3+4*P.a),rx(1.1*P.a-.2)@rz(.1*sin(T)),.8,6,6,k,w) if x>0 else (s.g('sc'),s.cap(e-A(0,8,0),e+A(0,9,0),.9,.9,g),s.box(e+A(0,12,0),(2.2,3.4,.9),w,o=.4),s.el(e+A(0,12,1),.9,r)))
  s.pop()
@d('g097','第7刻 オルゴールの踊り子砲台','ふたを開けると踊りだす。曲が終わるまで、扉は開かない。',120,0xffb0e0,'boss','櫛歯の音弾:s14,.12;つま先旋回:a4.4+a4.4!bleed;シリンダー轢き:d12,3.4;ワルツの輪:B26,2,s;終わらない曲:h4+R12,1+v6',sig='終わらない曲')
def _(s,P):
  w=s.mat(0x6a2c4a,spec=.8,pat=SPOTS,pf=.12,pa=.4,pc=0x9a4a6a);g=s.metal(0xe8b850);v=s.mat(0xc83a5a);iv=s.mat(0xfff4f0);p=s.mat(0xffb8dc,sss=.6);sk=s.mat(0xf8e0d4);st=s.metal(0xb8c4d8);T=P.t;t=T+P.a*3
  with walk(s,P,4,14,6,g,w,2.4,'claw',R0=11,o=pi/4,lean=.5):
    s.push((0,0,0),ry(.14));s.g('bx');s.box((0,5,0),(16,6.4,12),w,o=1.4);[s.box((0,y,0),(16.6,.9,12.6),g,o=.4) for y in(-1,11)];[s.el((x*15.6,5,z*11.6),(1.7,6.8,1.7),g) for x in(-1,1) for z in(-1,1)];s.g('fc');eyes(s,6,7,11.6,2,0xffd070,'mad',.1);s.box((0,1.4,12),(7,2.4+P.j,.7),s.mat(0x24101c),o=.4);[s.box((-6+j*1.7,1.4+.7*max(0,sin(T*3+j*1.4)),12.8),(.6,2,.4),st,o=.1) for j in range(8)];s.g('cy');s.push((0,12.4,6.4),rx(t*2));s.cap((-10,0,0),(10,0,0),3,3,g);[s.el((-9+j*1.5,cos(j*2.1)*3.2,sin(j*2.1)*3.2),.55,st) for j in range(13)];s.pop()
    s.push((0,11,-12),rx(-.35-.05*sin(T)+.3*P.d));s.g('ld');s.box((0,11,0),(16,11.4,1.7),w,o=1);s.box((0,11,1.6),(14,9.4,.5),s.mat(0xa8d8f0,spec=2,metal=.4),o=.6);s.tor((0,11,1.6),0,0,g) if 0 else None;[s.el((x*14.6,y,1.4),1.4,g) for x in(-1,1) for y in(1.4,21)];s.pop()
    s.g('ky');s.push((17,5,0),rx(t));s.cap((0,0,0),(5,0,0),1.1,1.1,g);[s.tor((6,0,q*3),2.7,.9,g,R=rz(pi/2)) for q in(-1,1)];s.pop()
    s.g('pl');s.cone((0,11.6,-3),(0,13.6,-3),8.4,7.6,v,o=.4);s.tor((0,13,-3),8.2,.7,g);[s.tor((0,14+j*1.3,-3),2,.5,st) for j in range(4)]
    s.push((0,18,-3+4*P.a),ry(.4+(t*.8 if P.a else .25*sin(T)))@rx(.16*P.a));s.g('d');s.cap((0,0,0),(0,9,0),1,1.6,sk);s.cone((0,0,0),(0,-1.4,0),.8,.3,p);s.bez((.6,9,0),(5,8,-5),(3+3*P.a,2+7*P.a,-3-8*P.a),1.6,.9,sk);s.g('tt');[s.tri((0,12,0),(sin(a)*11.4,9.4+1.4*(j%2)+1.4*P.a,cos(a)*11.4),(sin(a+2*pi/18)*11.4,9.4+1.4*((j+1)%2)+1.4*P.a,cos(a+2*pi/18)*11.4),(p,iv)[j%2],th=.7) for j,(a,_,_) in enumerate(ring(18))];s.el((0,11.4,0),(5,2,5),p,k=1);s.g('b');s.cone((0,11,0),(0,18,0),2.4,3.4,v,k=1);s.el((0,18.4,0),(3.6,2,2.6),sk,k=1)
    for x in(-1,1):s.g('a%d'%x);s.bez((x*3.4,18.6,0),(x*9,21,2),(x*(4+4*P.a),30-6*P.a,2+3*P.a),1.1,.9,sk);s.el((x*(4+4*P.a),30-6*P.a,2+3*P.a),1.1,sk);strip(s,(x*(4+4*P.a),30-6*P.a,2+3*P.a),P,9,.9,v,-6,x)
    with hd(s,(0,19,.2),P,1.05,.2):H(s,P,'face',sk,None,0xe04090,fem=1,shut=0 if P.a or P.w else 1);hairs(s,P,s.mat(0x7a3a2c),4,8,1,5);s.g('bn');s.el((0,11.6,-1.4),(3,2.8,3),s.mat(0x7a3a2c));cap_(s,'crown',g,p,8.6)
    s.pop();s.pop()
@d('g098','第8刻 やり直しの残像 リトライア','何度目の挑戦かを覚えているのは、こちらだけ。あなたの負け方は、ぜんぶ見た。',118,0x80fff0,'boss','前回の太刀:c5,2.4+c5,2.4;前々回の突き:r7;巻きもどし:H+k2.8;知っている間合い:k2+t2.4,4;何度でも:B28,3+c5,2.4+r7',sig='何度でも')
def _(s,P):
  T=P.t;g=s.metal(GOLD);b=bip(s,P,leg=16,tor=16,sw=8,hip=4.8,lt=2.1,style='slash',al=19,hunch=.12)
  # 残像: 遅れて動く薄い自分を三つ
  for j,(c,dx,dz) in enumerate(((0x60e8ff,-9,-7),(0xa080ff,10,-10),(0xff80d0,-3,-16))):
    m=s.mat(c,sss=1.,emi=.35,hi=0xffffff);Q=Pose(**{**P.__dict__,'t':P.t-1.2*(j+1),'ph':(P.ph-.9*(j+1)) if P.ph is not None else None,'w':P.w*(.7-.2*j) if P.w else .5*P.a,'a':P.a*(.5-.15*j)}) if 0 else P
    s.push((dx+sin(T+j)*1.2,2+j*2,dz),rz(.06*(j-1))@ry(.1*(j-1)),.94-j*.05);s.g('z%d'%j);s.cone((0,3,0),(0,30,0),7,3,m,k=1.4,o=1,**dict(CL,amp=1.));s.el((0,31,0),(6,4,4),m,k=1.4);s.el((0,40,0),(4.6,5.4,4.8),m,k=1);h=A(9,22+17*(j%2),6+4*j);s.bez((5,31,0),(11,27,0),h,1.7,1.3,m);v=n_(A(.2,1-.9*(j%2),.6+.5*j));s.cone(h,h+v*22,1.3,.1,m);s.bez((-5,31,0),(-10,25,1),(-7,20,6),1.7,1.3,m);s.pop()
  k=s.mat(0x1c2a3c);w=s.mat(0xe8f8fa);v=s.mat(0x40f0e0,emi=.7,hi=0xffffff);r=s.mat(0x2a5a70);legs(b,'boot',k,r);tors(b,'coat',w,g);arms(b,'sleeve',w,k);b.cape(r,24,1.2)
  with b.torso():s.g('ck');s.push((0,11,6),I3);s.tor((0,0,0),4.4,.9,g,R=rx(pi/2));s.el((0,0,-.2),(4,4,.8),s.mat(0x0c1c24));s.g('rw');[s.tri((x0,0,1),(x0+3.4,2.4,1),(x0+3.4,-2.4,1),v,th=.6) for x0 in(-3.6,-.2)];s.pop();s.g('sh');[(s.el((x*9,16,0),(4,3,4),k,k=.6),s.tor((x*9,16,0),3.9,.5,v)) for x in(-1,1)]
  with b.head(1.25):s.g('h');s.el((0,4.4,0),(4.2,5,4.4),k,k=1);s.el((0,4.6,2.8),(3.2,3.9,1.9),w,k=.3);s.g('sp')
  with b.head(1.25):
    s.g('sw');[s.bez((sin(a+T)*(.8+j*.55),4.8+cos(a+T)*(.8+j*.55),4.8),(sin(a+.4+T)*(1+j*.6),4.8+cos(a+.4+T)*(1+j*.6),4.9),(sin(a+.8+T)*(1.1+j*.62),4.8+cos(a+.8+T)*(1.1+j*.62),4.7),.35,.35,v) for j,a in enumerate(np.linspace(0,3.6,5))];s.g('hd');s.bez((-5,3,-1),(0,12,-3),(5,3,-1),3,3,w,k=1,bul=.6,**CL);s.el((0,5,-2.4),(5.6,6.4,4.4),w,k=1.4,**CL);s.g('hl');s.push((0,5,-5),rz(-T));s.tor((0,0,0),10,.6,v,R=rx(pi/2));[s.tri((sin(a)*10,cos(a)*10,0),(sin(a+.3)*13,cos(a+.3)*13,0),(sin(a+.35)*8,cos(a+.35)*8,0),v,th=.6) for a,_,_ in ring(4)];s.pop()
  s.g('bl')
  with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,2,0),1,1,k);s.tor((0,3,0),2.4,.6,g);s.box((0,15,0),(.6,12,1.7),w,o=.5);s.cone((0,26,0),(0,32,0),1.6,.1,w);[s.box((.0,6+j*5,1.7),(.7,1.4,.4),v,o=.1) for j in range(5)]
@d('g099','第9刻 世界時計の巨神 クロノグランデ','胸の文字盤が止まるとき、世界中の時計も止まる。いま、あと一分。',146,0xffd060,'boss','長針の薙ぎ:c7.4,3.8;短針の杭:t3.6,5;歯車の翼:s8,.4!bleed;時の逆流:q12!slow;正午の鐘:v8;世界停止:B34,4,s!slow+W',sig='世界停止')
def _(s,P):
  g=s.metal(0xc8923c);g2=s.metal(0xf0d088);i=s.metal(0x4a4e68);iv=s.mat(0xfaf2dc);k=s.mat(0x201a28);bl=s.mat(0x60d8ff,emi=.75,hi=0xffffff);T=P.t;t=T*.5+(P.ph or 0)*.3+P.a*2;b=bip(s,P,leg=16,tor=27,sw=22,hip=8,lt=3.8,style='claw',al=30,hunch=.02)
  for x,h,kn,f in b.legs:s.g('l%d'%x);s.cone(h,kn,4.6,4,i,o=.8);gear(s,kn+A(x*2,0,0),5.6,g,t*x,rz(pi/2),10,2,'kg%d'%x);s.g('m%d'%x);s.cone(kn,f+A(0,2,0),4,5.4,g,o=.8);s.box(f+A(0,.8,1.6),(5.4,2.4,7),i,o=1.2);[s.cap((f+A(q*3,3,3)),kn+A(q*2,-2,2),.8,.8,g2) for q in(-1,1)]
  with b.torso():
    s.g('b');s.cone((0,-2,0),(0,5,0),8,6.4,i,o=.8);[s.tor((0,j*1.8-1,0),7,.7,g) for j in range(3)];s.push((0,16,0),ry(.0));s.cone((0,0,-7),(0,0,6),15.4,15.4,i,o=2);s.tor((0,0,6),14.6,2,g,R=rx(pi/2));s.g('fc');s.el((0,0,6.4),(13.6,13.6,1.2),iv);[s.box((sin(a)*11.4,cos(a)*11.4,7.8),(.8,2 if j%3==0 else 1.2,.35),k,R=rz(-a),o=.1) for j,(a,_,_) in enumerate(ring(12))];s.tor((0,0,7.4),8.4,.35,g,R=rx(pi/2));s.push((0,0,8.6),rz(-T*.3-P.a*3));s.cap((0,0,0),(0,8,0),.9,.7,k);s.cone((0,8,0),(0,12.4,0),1.9,.1,k);s.pop();s.push((0,0,8.8),rz(-1-T*.03));s.cap((0,0,0),(0,5,0),1.1,.9,k);s.cone((0,5,0),(0,8.4,0),2,.1,k);s.pop();s.el((0,0,9),2,bl);s.pop()
    for x in(-1,1):s.g('sh%d'%x);gear(s,(x*19,25,0),9,g,-t*x,rz(.5*-x),13,2.4,'sg%d'%x);s.el((x*18,25,0),(6,5,6),i,k=.6)
    for x in(-1,1):
      for j,(rx_,ry_,R_) in enumerate(((17,34,11),(31,26,8),(37,38,6),(27,46,7))):gear(s,(x*rx_,ry_+sin(T+j)*1,-10-j*1.6+9*P.a*(j>0)*.5),R_,(g,g2,i,g)[j],t*(-1)**j*(1+.3*j),rx(pi/2)@I3,12-j,1.4,'w%d%d'%(x,j))
      s.g('ws%d'%x);s.cap((x*9,24,-7),(x*31,26,-11),1.2,1,i);s.cap((x*17,34,-10),(x*27,46,-15),1,.9,i)
  arms(b,'plate',i,g2)
  with b.head(1.7):s.g('h');s.cone((0,0,0),(0,8,0),4,4.6,i,o=1.4);s.el((0,8,0),(4.7,3.6,4.7),i,k=1);s.g('mk');s.box((0,4.4,4),(3.8,4,1),g2,o=.9);eyes(s,1.8,5.2,4.8,1.1,0x60e0ff,'mad',.1);s.cone((0,5,5),(0,3,6.2),.5,1,g2);[s.box((u*1.1,1.8-P.j*.6,5),(.4,.9,.4),k,o=.1) for u in(-1.5,-.5,.5,1.5)];s.g('bd');[s.box((x*1.5,-1-abs(x)*-.4,4),(.65,3.4-abs(x)*.7,.8),g,o=.3) for x in(-2,-1,0,1,2)];s.g('cr');s.tor((0,10.4,0),5,1.1,g);[s.cone((sin(a)*5,11,cos(a)*5),(sin(a)*6.4,18+3*(j%3==0),cos(a)*6.4),1.3,.1,(g2,g)[j%2]) for j,(a,_,_) in enumerate(ring(12))]
  h,dv=A(*b.hR),n_(b.dR if (P.w or P.a) else (.6,.85,-.35));s.g('hd')
  with W(s,h,dv):s.cap((0,-13,0),(0,20,0),1.5,1.4,k);[s.tor((0,y,0),1.7,.6,g2) for y in(-12,-4,8,19)];s.bez((0,20,0),(5,28,0),(0,36,0),1.6,1.4,k);s.bez((0,20,0),(-5,28,0),(0,36,0),1.6,1.4,k);s.cone((0,34,0),(0,46,0),4,.1,k);s.el((0,28,0),2,bl);s.tor((0,-14,0),2.6,.8,g2,R=rz(pi/2))
@d('g100','塔の王','塔そのものが王の体。石のひとつひとつが、登ってきた者たちの時間でできている。',188,0xffd890,'boss','王剣・百階落とし:c7.6,4!bleed;玉座の圧:v9;百の窓の灯:R14,1.6!burn;王の回廊:b17+x9;階を閉ざす:q12!slow+a6;番人たちの記憶:B36,4,s;塔の終わり:W!curse+t4.4,7+v9',sig='塔の終わり')
def _(s,P):
  st=s.mat(0x8c86a0,pat=LINES,pf=.2,pa=.4,pc=0x5a5470);d2=s.mat(0x5c5674,pat=LINES,pf=.22,pa=.4,pc=0x3c3854);g=s.metal(0xf0b840);g2=s.metal(0xffe090);r=s.mat(0x9a1c38);r2=s.mat(0x5a0f28);w=s.mat(0xf4ecf4);l=s.glow(0xffd880);k=s.mat(0x0c0a14);e_=s.mat(0xffc860,emi=.8,hi=0xffffff);h_=s.mat(0xe8e4f0);T=P.t;b=bip(s,P,leg=14,tor=29,sw=19,hip=9,lt=4.6,style='slash',al=30,hunch=.02);D=dict(RK,amp=.5)
  def win(p,R,q=1.):s.push(p,R,q);s.box((0,0,0),(1.5,2.4,.7),k,o=.7);s.box((0,-.2,.5),(1,1.8,.4),l,o=.5);s.pop()
  def bat(p,R_,m,n=8,q=1.):[s.box(A(*p)+A(sin(a)*R_,1.4*q,cos(a)*R_),(1.7*q,1.9*q,1.2*q),m,R=ry(a),o=.2) for a,_,_ in ring(n)]
  # 脚 = 二本の塔
  for x,h,kn,f in b.legs:
    s.g('l%d'%x);s.cone(h,kn,6,5.4,st,o=.6,**D);s.tor(kn,5.8,1.4,g,R=basis(n_(kn-h)));s.cone(kn,f+A(0,2,0),5.4,6.6,d2,o=.6,**D);s.box(f+A(0,.8,1.8),(6.4,2.4,7.4),st,o=1.2,**D);[win(lerp(kn,f,u)+A(x*1.4,0,5.4),ry(.25),.8) for u in(.35,)];s.cone(kn+A(0,0,3),kn+A(0,6,7),2.2,.2,g)
  # マント
  s.g('cp');[s.bez(b.T((x*3.6,27,-9)),b.T((x*6.4,6+sin(T+x)*1.6,-20)),A(x*7.6+sin(T+x)*2,1,b.z*.3-25+9*P.a*0),7,4,(r if x%2 else r2),k=2,bul=.4,**dict(CL,amp=1.2)) for x in(-3,-2,-1,0,1,2,3)];[s.el(A(x*7.6+sin(T+x)*2,1.6,b.z*.3-25),(5.4,2.4,3.4),w,k=1.4,**FU) for x in(-3,-2,-1,0,1,2,3)]
  with b.torso():
    # 胴 = 主塔
    s.g('t');s.cone((0,-4,0),(0,27,0),11,14.4,st,o=1,**D);s.tor((0,-3,0),11.6,2.2,g);s.tor((0,8,0),12,1.3,d2);s.tor((0,27,0),14.4,1.8,d2);[win((sin(a)*(12+y*.09),y,cos(a)*(12+y*.09)),ry(a),1.05) for y in(2.4,20) for a in(-1.2,-.4,.4,1.2)]
    # 胸の大扉と王の心臓
    s.push((0,13,13.4),I3);s.g('dr');s.box((0,0,0),(6.4,7.4,1.4),g,o=2.4);s.box((0,-.4,1),(4.8,6,1),k,o=2);op=.35+.12*sin(T)+.6*P.w;s.el((0,0,1.4),(4*op+1,5.4,.8),e_);[(s.push((x*4.9,-.4,1.6),ry(x*op*1.4)),s.box((-x*2.3,0,0),(2.3,5.9,.6),s.mat(0x6a3a24),o=.5),s.el((-x*3.9,0,.8),.7,g2),s.pop()) for x in(-1,1)];s.pop()
    # 肩 = 物見櫓
    for x in(-1,1):
      s.push((x*20,26,0),rz(-x*.12));s.g('sh%d'%x);s.el((0,-2,0),(9,6.4,9),g,k=1);s.cone((0,0,0),(0,10,0),7,6.4,st,o=.5,**D);bat((0,10,0),6.6,st,7);win((0,5,6.7),I3,1.1);win((x*6.4,5,1.4),ry(x*1.3),1.);s.g('sr%d'%x);s.cone((0,11,0),(0,22,0),5.4,.3,r,o=.3);s.el((0,22.4,0),1.1,g2);[s.cone((sin(a)*8.6,-2,cos(a)*8.6),(sin(a)*13,1,cos(a)*13),1.7,.1,g) for a in(x*1.6-.6,x*1.6,x*1.6+.6)];s.g('fg%d'%x);s.tri((0,29,0),(0,24,0),(sin(T+x),27,-9),r,th=.5,**CL);s.cap((0,22,0),(0,29,0),.4,.3,g2);s.pop()
    s.g('fu');[s.el((sin(a)*13,28.4+cos(a)*.6,cos(a)*10),(4.6,3.4,4.4),w,k=1.4,**FU) for a,_,_ in ring(14)];[s.el((sin(a)*13.6,28,cos(a)*10.8),.8,k) for a,_,_ in ring(9,1,.3)];s.g('nk');s.tor((0,25,4),9.4,1.1,g2,R=rx(.5));s.el((0,20.6,14.4),2,s.mat(0xff4060,emi=.4,spec=1.6))
  # 腕
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.cap(sh,el,4.6,4.2,d2,k=1);s.cone(lerp(el,h,.05),lerp(el,h,.86),4.6,6.4,st,o=.6,**D);s.tor(lerp(el,h,.86),6.4,1.2,g,R=basis(n_(h-el)));s.el(el,4.7,g);s.box(h,(4.2,3.9,4.2),d2,o=1.4);[s.cap(h+A(j*2,-1,3),h+A(j*2.2,-3,5),1.3,1.1,d2,k=.6) for j in(-1,0,1)]
  with b.head(1.95):
    # 顔 = 古い王
    s.g('h');s.el((0,4.6,0),(4,5,4.4),s.mat(0x4a4460),k=1);s.el((0,4.2,1.6),(3.5,4.4,3.4),s.mat(0xb8b0c4),k=1);s.cone((0,5,4.4),(0,2.8,6),.6,1,s.mat(0xb8b0c4),k=.6);s.cap((-3,6.8,3.8),(3,6.8,3.8),.9,.9,s.mat(0xb8b0c4),k=.8);eyes(s,1.6,5.4,4.2,1,0xffd060,'mad',.2);s.el((0,1.8,4.6),(1.5,.4+P.j*1.4,.6),k);s.g('bd');[s.bez((x,1,4),(x*1.6,-5,6.4),(x*1.1+sin(T+x)*.5,-14+abs(x)*1.3,5),1.7,.25,h_,k=1) for x in(-3.6,-2.4,-1.2,0,1.2,2.4,3.6)];[s.bez((x*.3,2.8,5),(x*2.6,2.4,6),(x*4.6,-1,5),.9,.2,h_,k=.6) for x in(-1,1)];[s.bez((x*3.8,6,-1),(x*7,1,-2),(x*6+sin(T+x),-8,-3),2,.4,h_,k=1) for x in(-1,1)]
    # 冠 = 塔のてっぺん
    s.g('cr');s.cone((0,8,0),(0,11,0),5.4,6,g,o=.4);s.tor((0,8,0),5.5,.9,g2);[s.el((sin(a)*5.8,9.6,cos(a)*5.8),1,s.mat((0xff4060,0x50b0ff)[j%2],spec=1.6,emi=.3)) for j,(a,_,_) in enumerate(ring(8))]
    [(s.g('ct%d'%(j%2)),s.cone((sin(a)*5.2,10.4,cos(a)*5.2),(sin(a)*5.6,15+(2 if j%2==0 else 0),cos(a)*5.6),1.4,1.2,st,o=.2),s.cone((sin(a)*5.6,15+(2 if j%2==0 else 0),cos(a)*5.6),(sin(a)*5.8,20+(2.4 if j%2==0 else 0),cos(a)*5.8),1.8,.1,g,o=.1)) for j,(a,_,_) in enumerate(ring(8))]
    s.g('cc');s.cone((0,10.4,0),(0,19,0),3.2,2.7,st,o=.3);bat((0,19,0),2.8,st,6,.55);win((0,15,2.9),I3,.7);s.cone((0,20,0),(0,28,0),2.4,.1,r,o=.2);s.el((0,28.4,0),.7,g2);s.push((0,17,-3.4),rz(T*.12));s.g('hl');s.tor((0,0,0),10,.45,e_,R=rx(pi/2));[s.box((sin(a)*10,cos(a)*10,0),(.5,1.7 if j%3==0 else 1,.4),e_,R=rz(-a),o=.1) for j,(a,_,_) in enumerate(ring(12))];s.pop()
  # 剣 = 細長い塔
  h,dv=A(*b.hR),n_(b.dR if (P.w or P.a) else (.8,.9,.1));s.g('sw')
  with W(s,h,dv):
    s.cap((0,-8,0),(0,4,0),1.6,1.6,r2);s.el((0,-9.4,0),2.6,g);s.box((0,5,0),(2,1.7,8.4),g,o=.7);[s.cone((0,5,z*8),(0,9,z*11),1.6,.1,g2) for z in(-1,1)];s.g('bl');s.box((0,24,0),(1.7,18,3.9),st,o=.6,**D);s.cone((0,41,0),(0,53,0),3.4,.1,g,o=.2);s.g('be');[s.box((0,24,z*4),(.8,18,.6),g2,o=.2) for z in(-1,1)];[(s.box((1.8,12+j*7,0),(.4,1.9,1.1),l,o=.4),s.box((-1.8,12+j*7,0),(.4,1.9,1.1),l,o=.4)) for j in range(4)]
  # まわりを回る石片と灯
  [(s.g('or%d'%(j%2)),s.box((sin(T*.35+j*.9)*31,14+j*8+sin(T+j)*2,cos(T*.35+j*.9)*24),(2.4-(j%2)*.8,2,1.8),st,R=ry(j+T*.3)@rx(j),o=.4)) for j in range(6)]
@d('bg100','底なしの虚(うろ)','塔が呑みこんだものの、行きつく先。覗いた目の数だけ、向こうからも覗いている。',165,0xb060ff,'boss','虚の口:q13!curse+r7.4;千の手:t2.2,8!curse;呑まれた声:h5!curse;暗い根:y6+y6;目の雨:R14,1.4!curse;底が抜ける:p7,curse+v8;何もない:B36,4,s!curse+a7',sig='何もない')
def _(s,P):
  k=s.mat(0x06040c,spec=0);v=s.mat(0x7a40d0,emi=.6,hi=0xe8d0ff);v2=s.mat(0x3a2060,sss=.4,pat=VEIN,pf=.12,pa=.9,pc=0x9050e0);rt=s.mat(0x241a30,pat=VEIN,pf=.1,pa=.7,pc=0x5a3090);bn=s.mat(0xc8c0d0);pa=s.mat(0xa898c0,sss=.6);T=P.t;q=P.w*.18-P.a*.1+.03*P.br;t=ph(P);z=P.a*9-P.w*5;Y=30-P.d*15+sin(T)*.8;O=(1+q)
  # 根のような脚
  for j,(a,x,zz) in enumerate(ring(9,1,.2)):
    c=(t+j*1.4);f=A(x*30,max(0,sin(c))*(4 if P.ph is not None else .6),zz*24-3+(cos(c)*4 if P.ph is not None else 0));
    if zz>.5:f=f+A(0,14,-3)*P.w+A(-x*7,6,13)*P.a
    s.g('r%d'%j);kn=A(x*25,20+6*sin(j*2),zz*20-3);s.bez((x*13,Y-12,zz*6-3+z*.5),kn,f,5.4-(j%3)*.6,1.1,rt,k=2,**BK);s.bez(lerp(kn,f,.5),lerp(kn,f,.6)+A(x*6,4,zz*4),lerp(kn,f,.7)+A(x*9,-3+2*sin(T+j),zz*7),1.7,.2,rt,k=1,**BK)
  s.push((0,Y,z-3),ry(.34*(1-.4*P.a))@rx(.14*P.a-.12*P.w+.2*P.d)@rz(.03*sin(T)))
  # 虚の輪
  s.g('w');n=16
  for j,(a,x,y) in enumerate(ring(n)):R_=(25+2.4*sin(j*2.7))*O;s.el((x*R_,y*R_*1.04,-1+sin(j*3)*2),(7.4+1.4*sin(j*1.9),7+1.2*cos(j*2.3),8.4),(rt,v2)[j%3==0],k=3.4,**dict(BK,amp=1.6,f=.28))
  [s.bez((x*28*O,y*29*O,0),(x*34*O+3*sin(T+j),y*36*O,3),(x*(33+5*sin(j*2))*O+4*sin(T+j),y*(43+4*cos(j*3))*O,-2),3.4,.3,rt,k=2,**BK) for j,(a,x,y) in enumerate(ring(11,1,.14))]
  # 奥の闇と渦
  s.g('in');s.el((0,0,-7),(23*O,24*O,3),k);s.g('sp');[s.bez((sin(a+T*.6+j*.35)*(5+j*2.7)*O,cos(a+T*.6+j*.35)*(5+j*2.7)*O,-4.4),(sin(a+T*.6+j*.35+.2)*(6.4+j*2.7)*O,cos(a+T*.6+j*.35+.2)*(6.4+j*2.7)*O,-4.2),(sin(a+T*.6+j*.35+.38)*(7.4+j*2.7)*O,cos(a+T*.6+j*.35+.38)*(7.4+j*2.7)*O,-4.4),.35+j*.12,.35+j*.12,v) for a in(0,2.1,4.2) for j in range(6)]
  # 中心の巨大な目
  s.g('ey');s.eye((sin(T)*.6,1,-1),8.4*(1-.55*P.h),0xb050ff,(0,0,1),glow=0,slit=True);[s.bez((-11,1,0),(0,1+u*13*(1-.6*P.h),4),(11,1,0),2.4,2.4,v2,k=.8) for u in(-1,1)]
  # 牙
  s.g('tt');[s.cone((x*23*O,y*24*O,4),(x*(15.6-3*P.a)*O,y*(16.4-3*P.a)*O,7),1.9,.1,bn) for a,x,y in ring(22,1,.07)]
  # まわりの小さな目
  for j,(a,R_,e) in enumerate(((.5,27,2.4),(1.25,29,1.8),(2.1,27,2.8),(2.9,29,1.7),(3.8,27.6,2.4),(4.5,29,1.9),(5.3,27,2.6),(6,30,1.6))):s.g('e%d'%j);bl=1 if sin(T*1.+j*2.2)>-.8 else .2;s.eye((sin(a)*R_*O,cos(a)*R_*O,7.4),e*1.1*max(.5,bl),(0xff5080,0xffd050,0x60e0ff)[j%3],n_((sin(a)*.3,cos(a)*.3,1)),glow=0,slit=j%2==0)
  # 伸びる無数の手
  for j,(a,ln) in enumerate(((.9,17),(1.7,21),(2.5,18),(3.3,16),(4.1,20),(4.9,18),(5.6,15))):
    e=A(sin(a)*(13+2*sin(T+j))*O,cos(a)*(12+2*cos(T+j))*O-3+7*P.w,ln*.55+3*sin(T*1.2+j)+14*P.a-4*P.w);s.g('h%d'%j);s.bez((sin(a)*17*O,cos(a)*17*O,-4),(sin(a)*21*O,cos(a)*19*O,6),e,1.8,1.3,pa,k=1);vv=n_(A(-sin(a)*.4,-cos(a)*.3,1));s.el(e,1.9,pa,k=.6);[s.bez(e,e+vv*2.4+A(cos(a)*jj*1.4,-sin(a)*jj*1.4,0),e+vv*5+A(cos(a)*jj*1.9,-sin(a)*jj*1.9-.6,0),.7,.2,pa,k=.5) for jj in(-1.3,-.4,.5,1.4)]
  # 呑まれた者たちの面
  for j,(x,y) in enumerate(((-16,-15),(15,-17),(-19,13),(18,15))):s.push((x*O,y*O,6),ry(x*.02)@rz(.2*sin(T+j)),.72);s.g('m%d'%j);s.el((0,0,0),(4,5.2,1.8),bn);[s.el((u*1.5,1,1.4),(.9,1.3,.8),k) for u in(-1,1)];s.el((0,-2.6,1.4),(1,.7+.9*abs(sin(T*1.4+j)),.7),k);s.pop()
  s.pop()
  # 足もとの滲み
  s.g('pd');[s.el((sin(a)*19,.6,cos(a)*14+z*.3),(8,1.1,6),s.mat(0x140c24,spec=1),k=2,**NO) for a,_,_ in ring(7)];s.g('mt');[s.el((sin(T*.5+j)*(27+j%3*4),7+((T*3+j*8)%46),cos(T*.5+j)*16),1.1+.4*(j%3),(v,rt)[j%2]) for j in range(10)]
