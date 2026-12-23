from lib import *
@d('crumble_00','足場ぐらし','崩れかけの足場に手足が生えた。登ると必ず揺れる。',78,0xd0b080,'melee','足場おとし:t1.8,3;鉄管ふりまわし:c3.4,2.4;ゆさぶり:v2')
def _(s,P):
  i=s.metal(0x8a92a0);w=s.mat(0xb08850,pat=LINES,pf=.35,pa=.5,pc=0x6a4a28);y=s.mat(0xf0c030);t=ph(P)
  with walk(s,P,4,10,9,i,y,1.1,'pipe',R0=8,o=pi/4):
    s.push((0,0,0),ry(.2)@rz(.05*sin(t)));k=1-.3*P.d
    for l in range(3):
      y0=l*9*k;s.g('f%d'%l);s.push((sin(t+l)*l*.5,0,l*(1.4*P.a-.8*P.w)),I3);s.box((0,y0,0),(8.4,.7,5.6),w,o=.2);[s.cap((x*8,y0,z*5),(x*8,y0+9*k,z*5),.65,.65,i) for x in(-1,1) for z in(-1,1)];s.cap((-8,y0,5),(8,y0+9*k,5),.5,.5,i) if l!=1 else 0;s.cap((8,y0,-5),(8,y0+9*k,5),.5,.5,i);s.pop()
    s.g('hd');s.box((sin(t),31*k,1),(4.6,4,3.4),y,o=.8);s.push((sin(t),31*k,1),ry(.2));eyes(s,2,.8,3.4,1.2,0x40a0ff,'mad',.1);mouth(s,-2,3.4,2.4,P,4);s.el((0,3.8,0),(5,2.6,4.6),s.mat(0xf8f8f8));s.cone((0,3.4,2),(0,3,4),4.6,4.6,s.mat(0xf8f8f8),o=.2);s.pop()
    for x in(-1,1):e=A(x*(16-6*P.a),14+10*P.w*(x>0),5+10*P.a);s.g('a%d'%x);s.cap((x*8,20*k,1),(x*14,17,2),1,1,i);s.cap((x*14,17,2),e,1,1,i);s.el((x*14,17,2),1.7,y);s.el(e,1.8,y)
    h=A(16-6*P.a,14+10*P.w,5+10*P.a);s.cap(h-A(0,6,0),h+A(0,12-6*P.a,6*P.a),1.1,1.1,i);s.pop()
@d('crumble_01','ずれた大黒柱','家をまるごと支えていた柱。もう誰も支えたくない。',84,0xc89060,'melee','倒れこみ:r5+a2.4;礎石けり:l2;木目のわな:p2,slow;大黒ごま:a3.2')
def _(s,P):
  w=s.mat(0x9a6a3c,pat=VSTR,pf=.35,pa=.6,pc=0x5a3a1c);st=s.mat(0x9a969c);r=s.mat(0xb83a34);g=s.metal(GOLD);b=bip(s,P,leg=9,tor=31,sw=8,hip=5,lt=2.8,style='smash',al=17,hunch=.02);legs(b,'stone',st,st);arms(b,'root',w)
  with b.torso():
    s.g('p');s.cone((0,-2,0),(0,32,0),7,6.4,w,o=.5,**BK);s.tor((0,2,0),7.2,1.2,g);s.g('sm');s.tor((0,24,0),6.8,1.5,s.mat(0xe8dcb8),disp=RIB,amp=.4,f=.6);[s.tri((sin(a)*8,22,cos(a)*8),(sin(a)*8+1.4,20,cos(a)*8.4),(sin(a)*8-1,17,cos(a)*8.6),s.mat(0xffffff),th=.5) for a,_,_ in ring(6)];s.g('tp');s.box((0,33,0),(9,1.8,3),w,o=.3,R=rz(.12));s.box((0,36,0),(3,1.6,10),w,o=.3,R=rz(.12));[s.cone((x*9,36,0),(x*13,38,0),1.6,.2,g) for x in(-1,1)]
    s.push((0,12,0),ry(.42));s.g('f');s.cap((-3.6,4.4,6.2),(3.6,4.4,6.2),1.1,1.1,w,k=.6);eyes(s,2.4,2,6.6,1.5,0xffb040,'mad');s.cone((0,2,6),(0,-1,8.4),1.1,1.3,w);mouth(s,-3,6.6,3,P,5);s.pop()
@d('crumble_02','とりこわし鉄球熊','解体の予定表にない建物まで壊す。',102,0xffc040,'heavy','大鉄球:t3,2;振り子なぎ:c4.6,3;瓦礫はね:l4;解体宣告:y3')
def _(s,P):
  y=s.mat(0xf0b428,spec=.8);k=s.mat(0x2a2a34);i=s.metal(0x5a6070);fu=s.mat(0x7a5a40);gl=s.mat(0x90d0f0,spec=1.6);t=(P.ph or 0)+P.a*2
  y0=(abs(sin(P.ph))*.8 if P.ph is not None else 0)-P.d*4;s.push((0,y0,P.a*5-P.w*3),rx(.06*P.a-.08*P.w));[(s.g('tr%d'%x),s.box((x*10,4.6,0),(3.4,4.4,14),k,o=2),[s.tor((x*13.2,4.4,z),2.6,.7,i,R=rz(pi/2)) for z in(-9,-3,3,9)],[s.box((x*10,.3+(9*(j%2)),-12+((j*3.4+t*3)%25)),(3.7,.6,.9),i,o=.1) for j in range(8)]) for x in(-1,1)]
  s.g('b');s.box((0,11,-3),(10,4,10),y,o=1);[s.box((x,11,7.2),(1.2,3.4,.4),k,R=rz(.5),o=.1) for x in(-7,-2.4,2.2,6.8)]
  s.push((0,15,-2),ry(.25*P.w-.4*P.a));s.g('be');s.el((-3,7,0),(8,8.4,7),fu,k=2,**FU);[s.bez((x*7-3,11,1),(x*12-3,8,5),(x*7-3,6,10),2.6,2.2,fu,k=1,**FU) for x in(-1,1)]
  with hd(s,(-3,13,2),P,1.35):s.g('h');s.el((0,3.6,0),(4.8,4.4,4.6),fu,k=1,**FU);s.cone((0,2.6,3),(0,2,7.2),2.4,1.6,s.mat(0xc8a884),k=1,o=.8);s.el((0,3,7.8),1.1,k);[s.el((x*3.8,6.6,-1),1.6,fu) for x in(-1,1)];eyes(s,2.1,4.6,4,1,0xffb030,'mad');mouth(s,1,6.4,1.6,P,4);s.g('hl');s.el((0,7.4,-.4),(5,2.8,5),y);s.cone((0,6.8,2),(0,6.4,4.4),4.8,4.6,y,o=.2)
  s.g('cr');a=1.05+.35*P.w-.25*P.a;tip=A(8,sin(a)*30,cos(a)*22+2);[s.cap(A(8+q,-1,1),tip+A(q*.3,0,0),.9,.7,y) for q in(-1.8,1.8)];[s.cap(lerp(A(6.2,-1,1),tip,u),lerp(A(9.8,-1,1),tip,u+.12),.4,.4,y) for u in np.linspace(.05,.8,7)];L=16-3*P.w;sw=A(sin(P.t)*1.5,-L,6*P.a-7*P.w+sin(P.t));chain(s,tip,tip+sw*.72,i,7,0,1.1);s.g('bl');s.el(tip+sw,5.6,i,**dict(disp=NOISE,amp=.4,f=.3));s.pop();s.pop()
@d('crumble_03','天守くずれの大百足','くずれた天守をつなぎ合わせて足にした百足。',104,0xe09060,'heavy','屋根瓦の雨:R9,1.2;城下ふみ:y4;石垣あぎと:r4.6!bleed;巻き天守:q8;落城:a4.2')
def _(s,P):
  w=s.mat(0xf0ece0);r=s.mat(0x4a5a78,pat=VSTR,pf=.6,pa=.5,pc=0x2a3448);st=s.mat(0x8a8078);wd=s.mat(0x6a3a28);g=s.metal(GOLD);p=snake(P,8,8.4,3.4,17,7,1.2,-2);t=P.ph or 0
  for i in range(7,-1,-1):
    q=p[i];k=1-.07*abs(i-1.4);d_=n_(p[max(0,i-1)]-p[min(7,i+1)]);s.push(q,basis(d_,(0,1,0))@rx(-pi/2) if 0 else ry(math.atan2(d_[0],d_[2]))@rx(-math.asin(max(-1,min(1,d_[1])))*.8),k);s.g('s%d'%i);s.box((0,-1.4,0),(6.6,3,4),st,o=.8,**dict(RK,amp=.6));s.box((0,3.4,0),(5.6,2.6,3.4),w,o=.2);[s.box((x*5.7,3.4,z),(.3,1.4,.7),s.mat(DARK),o=.1) for x in(-1,1) for z in(-1.6,1.6)];[s.tri((x*8.6,5.2,z*5),(0,9.4,z*3),(x*8.6,5.2,-z*5),r,th=.8) for x in(-1,1) for z in(-1,1)];s.tri((-8.6,5.2,4.6),(8.6,5.2,4.6),(0,9.6,2.6),w,th=.6);s.cap((0,9.6,-3),(0,9.6,3),.8,.8,g);s.pop()
    for x in(-1,1):
      a=q+A(x*6*k,-2,0);z=sin(t+i*1.1+(x>0)*pi)*3 if P.ph is not None else 0;up=max(0,cos(t+i*1.1+(x>0)*pi))*2 if P.ph is not None else 0
      if q[1]<13:s.g('l%d%d'%(i,x));kn=a+A(x*5,3,z*.5);s.cap(a,kn,1.4,1.2,wd);s.cone(kn,A(q[0]+x*14*k,up,q[2]+z),1.3,.2,wd)
      else:s.g('l%d%d'%(i,x));s.cap(a,a+A(x*5,1,3),1.4,1.2,wd);s.cone(a+A(x*5,1,3),a+A(x*6,-4,7+4*P.a),1.2,.1,wd)
  with hd(s,p[0]+A(0,1,5),P,1.4,.3):s.g('h');s.box((0,3,0),(4.8,3.6,4.4),st,o=1.2,**dict(RK,amp=.5));eyes(s,2.8,4.4,4.4,1.5,0xff9030,'mad');[s.bez((x*3,1,4),(x*(7+3*P.w-3*P.a),0,8),(x*(1.6+3*P.w-1.4*P.a),-.6,12),1.5,.2,wd) for x in(-1,1)];[(s.tri((x*7,6,-4),(x*7,6,5),(0,11,0),r,th=1)) for x in(-1,1)];[s.bez((x*4,10,2),(x*7,15,2),(x*4,17,-1),1.4,.2,g) for x in(-1,1)];[s.bez((x*2,5,4),(x*8,12,10),(x*14,7+sin(P.t+x)*2,14),.5,.15,wd) for x in(-1,1)]
@d('crumble_04','抜けない要石','これを抜くと塔が落ちる。だから誰も触らない。',86,0xb8a8d0,'melee','要のひと押し:r3.8+w6;石組みほどき:B12,2;重しおとし:j2.8;支えの光柱:x7')
def _(s,P):
  st=s.mat(0x9a90a8,pat=VEIN,pf=.12,pa=.5,pc=0x5a5070);l=s.mat(0xc0a0ff,emi=.7);b=bip(s,P,leg=9,tor=20,sw=9,hip=4.6,lt=3,style='smash',al=17,hunch=0);legs(b,'stone',st,st)
  with b.torso():
    f=sin(P.t)*.5;s.g('k');s.cone((0,-2,0),(0,20,0),7.4,14,st,o=.6,**dict(RK,amp=.6));s.g('rn');s.push((0,0,0),ry(.35));[s.cap(A(*a)+A(0,0,0),A(*c),.6,.6,l) for a,c in(((-3,16,13),(3,16,13)),((0,18,13.2),(0,9,11.2)),((-4,12,12.2),(0,9,11.4)),((4,12,12.2),(0,9,11.4)))] if 0 else 0;s.box((0,15,10.4),(8,3.4,3),s.mat(0x2a2440),o=.6);eyes(s,3.4,15,13,1.8,0xd0a0ff,'mad',.15);mouth(s,8.6,10.8,4,P,6,h=1.4);s.pop()
    [(s.g('ar%d'%j),s.box((sin(a)*(17+2*P.w-2*P.a),25+f*(-1)**j-abs(a)*7,-1),(3.4,4,4.6),st,o=.6,R=rz(-a*.8),**dict(RK,amp=.5))) for j,a in enumerate((-1.35,-.8,.8,1.35))];s.g('gl');s.el((0,23,0),(10,1.4,6),l) if 0 else s.tor((0,21,0),10,.7,l)
  for x,h in((1,b.hR),(-1,b.hL)):s.g('h%d'%x);s.box(h+A(x*3,1,0),(4,4,4),st,o=1,**dict(RK,amp=.6));[s.tor(lerp(b.shR if x>0 else b.shL,h,u)+A(x*3,0,0),1.4,.5,l) for u in(.4,.7)]
@d('crumble_05','よせあつめ瓦礫紳士','拾い集めた廃材で正装した。ネクタイは鉄筋。',88,0xd0a0a0,'melee','ステッキ鉄骨:r5;ご挨拶:w6;廃材タックル:d8,2.4;帽子とばし:s2,.4;崩れお辞儀:a3.4')
def _(s,P):
  C=[s.mat(0x8a8088),s.mat(0xa86a4c,pat=CHECK,pf=.16,pa=.5,pc=0x7a4a38),s.mat(0x7a5a3c,pat=LINES,pf=.3,pa=.5,pc=0x4a3420),s.mat(0xc8c0b0)];i=s.metal(0x9a5a3c);D=dict(RK,amp=.7);b=bip(s,P,leg=14,tor=17,sw=10,hip=5,lt=2.8,style='thrust',al=20,hunch=.05)
  for x,h,k,f in b.legs:s.g('l%d'%x);s.box(lerp(h,k,.5),(2.4,4,2.4),C[(x>0)],R=basis(n_(k-h)),o=.3,**D);s.box(lerp(k,f,.5),(2.6,4,2.6),C[2],R=basis(n_(f-k))@ry(.4),o=.3);s.box(f+A(0,.4,1.6),(3,1.8,4.6),C[0],o=.5)
  with b.torso():
    for j,(p,z,c,r) in enumerate((((0,2,0),(6,3.4,4.6),1,.2),((-3,8,1),(5,3.6,4.4),0,-.15),((4,8.6,0),(4.6,4,4.6),2,.2),((0,14.6,0),(10,3.2,5),0,.06),((-7,14,0),(4,3.6,4.6),1,.3),((7,15,0),(4,3.4,4.4),3,-.25))):s.g('t%d'%j);s.box(p,z,C[c],R=rz(r)@ry(r),o=.4,**D)
    s.g('sh');s.tri((-3.4,17,5.4),(3.4,17,5.4),(0,5,6),C[3],th=.8);s.g('nt');s.cap((0,15,6.6),(0,6,7.4),1,1.4,i,disp=RIB,amp=.4,f=1.2);[s.tri((0,16,6.6),(x*3.6,18,6.6),(x*3.6,14,6.6),i,th=.9) for x in(-1,1)]
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.box(lerp(sh,el,.55),(2.2,4.4,2.2),C[1 if x>0 else 2],R=basis(n_(el-sh)),o=.3,**D);s.box(lerp(el,h,.5),(2.4,4.4,2.4),C[0],R=basis(n_(h-el))@ry(.5),o=.3,**D);s.el(h,2.6,C[3])
  with b.head(1.25):s.g('h');s.box((0,4.4,0),(4.4,4.8,4.2),C[3],o=.7,**dict(RK,amp=.4));eyes(s,2,5.4,4.2,1.1,0xffd060,'glow',.2);s.tor((2,5.4,4.8),1.7,.3,s.metal(GOLD),R=rx(pi/2));[s.bez((x*.4,2.6,4.8),(x*3,3,5),(x*4.4,4.6,4.4),.8,.15,i) for x in(-1,1)];cap_(s,'top',C[0],C[1],9)
  s.g('st')
  with W(s,b.hR,b.dR):s.box((0,4,0),(1.2,15,.5),i,o=.1);[s.box((0,4,z),(1.2,15,.3),i,o=.1) for z in(-1.4,1.4)]
@d('crumble_06','すき間風のねじれ女','壁のひびから吹きこむ風が、髪の長い女に見える。',66,0xc0b0ff,'assassin','ひび抜け:k2;髪の渦:c3.8,2.4!slow;すきま指:r5.4;凍える囁き:h2!curse')
def _(s,P):
  sk=s.mat(0xd8d4e8,sss=.8);h_=s.mat(0x2c2840);c=s.mat(0x8a80b8,sss=.8,pat=GRAD,pf=0);t=P.t;b=bip(s,P,leg=12,tor=15,sw=5,lt=1.3,style='claw',al=20,hunch=.24);s.g('g')
  [s.tor((sin(t+i*.7)*(2.4-i*.2),1.4+i*2.6,b.z*(i/9)+cos(t+i*.7)*1.6),6.4-i*.55,1.5,c,R=rx(.24*sin(i+t))@rz(.24*cos(i+t)),fl=1.3,k=1) for i in range(6)];s.cone(b.T((0,-2,0)),b.T((0,14,0)),3.4,4.4,c,k=2,**CL)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.bez(sh,el,h,1.4,.9,sk,k=1);[s.bez(h,h+A(j*1.2,1,3),h+A(j*1.8,-2,8+2*P.a),.5,.08,sk) for j in(-1,0,1)]
  with b.head(1.05):s.g('h');s.el((0,4.2,0),(3.6,5.2,3.8),sk,k=1);eyes(s,1.5,5,3.2,1.2,0,'hole');[s.el((x*1.5,5,2.9),.5,s.glow(0xd0b0ff)) for x in(-1,1)];s.el((0,1.4,3.4),(1,1.4+P.j*1.4,1),s.mat(0x1c1428),op=1);s.g('hr');[s.bez((sin(a)*3.4,8,cos(a)*3-1),(sin(a)*8,6+sin(t+i)*2,cos(a)*7-4),(sin(a+.6)*(12+2*sin(t+i)),-6+6*(i%2)+7*P.w,cos(a+.6)*9-6+6*P.a),2,.25,h_,k=.8,bul=.3) for i,(a,_,_) in enumerate(ring(11,1,pi,pi*.78))];s.el((0,7,-1),(4.4,3.8,4.4),h_,k=.8)
@d('crumble_07','折れ階段の逆立ち男','階段が上下逆になってから、ずっとこの姿勢。',70,0x90d090,'assassin','逆さかかと:r4.4;逆さ回転げり:a3;踏みはずし:t1.4,2;段とばし:k2;手のひら歩き:d7,1.6')
def _(s,P):
  sk=s.mat(0xd8b890);c=s.mat(0x4a8a5a,pat=STRIPE,pf=.3,pa=.7,pc=0xf0e8c0);k=s.mat(0x3a2c28);r=s.mat(0xd84a3c);t=P.ph;y=(abs(sin(t))*1.2 if t is not None else P.br*.3);z=P.a*7-P.w*3
  for x in(-1,1):q=(t or 0)+(x>0)*pi;f=A(x*5.4,max(0,cos(q))*3 if t is not None else 0,(sin(q)*4 if t is not None else 0)+z*.6+1);s.g('a%d'%x);s.bez((x*5,15+y-P.d*8,z),(x*9,8,z-2),f+A(0,1,0),1.9,1.5,sk,k=.8);[s.cap(f+A(0,.8,0),f+A(j*1.6,.4,3),.8,.6,sk,k=.4) for j in(-1,0,1)]
  with s.push((0,13+y-P.d*7,z),ry(.42)@rx(.2)):s.g('h');s.el((0,-4.6,0),(4,4.4,4),sk,k=1);eyes(s,1.7,-5.6,3.4,1.1,0x204020,'big');mouth(s,-2.6,3.6,1.8,P,4);[s.bez((sin(a)*3,-8,cos(a)*3),(sin(a)*5,-10,cos(a)*5),(sin(a)*4.4,-12.4,cos(a)*4.4),1.2,.2,r) for a,_,_ in ring(8)];s.bez((-2,-3.4,4),(0,-2,5),(2,-3.4,4),.7,.7,k)
  s.push((0,14+y-P.d*7,z),rx(-.35*P.w+.7*P.a)@rz(.06*sin(P.t)));s.g('to');s.el((0,1,0),(6.8,4.4,4.8),c,k=2,**CL);s.el((0,9,0),(5,7,4.4),c,k=2,**CL);s.tor((0,14,0),4.4,1,k)
  for x in(-1,1):s.g('l%d'%x);kn=A(x*(4+2*sin(P.t+x)),24,-3+(6*P.a if x>0 else 0));f=A(x*(3+4*P.w),34-6*P.a*(x>0),2+(13*P.a if x>0 else -3));s.cap((x*2.4,14,0),kn,2.4,2,k,k=1,**CL);s.cap(kn,f,1.9,1.5,k,k=.6);s.el(f+A(0,.8,1.6),(1.8,1.6,3.6),r)
  s.pop()
@d('crumble_08','はがれ壁画の天女','壁から剥がれるとき、顔だけ置いてきた。',68,0xffb0a0,'assassin','剥落:t1.2,3;彩色の袖:c4,2.4;壁もどり:k2.2;空白の顔:h2!curse',fly=1)
def _(s,P):
  c=s.mat(0xc86a58,pat=VEIN,pf=.14,pa=.7,pc=0xf0e0c8);bl=s.mat(0x4a8a90,pat=VEIN,pf=.14,pa=.7,pc=0xf0e0c8);g=s.mat(0xe0b050);pl=s.mat(0xe8dcc8,pat=VEIN,pf=.12,pa=.8,pc=0x8a7a68);t=P.t
  with flo(s,P,11,2,.9):
    s.push((0,0,0),rx(.15));s.g('d');s.cone((0,6,0),(-1,-6,-5),3.6,7,c,k=1,**CL);s.cone((-1,-5,-5),(-3+sin(t),-10,-12),6.4,3,bl,k=1,**CL);s.el((0,8,0),(4.6,5,3.6),c,k=1);s.tor((0,4.4,0),4,1,g);[s.bez((x*3,10,0),(x*12,16+sin(t+x)*2,-5),(x*16,2+sin(t+x)*3,-12+12*P.a),1.6,.8,bl,bul=1.4) for x in(-1,1)]
    for x in(-1,1):e=A(x*(8-3*P.a),9+6*P.w,6+8*P.a);s.g('a%d'%x);s.bez((x*4,10,0),(x*8,7,3),e,1.4,1.1,pl);s.cone(lerp((x*8,7,3),e,.2),e-A(0,1,0),1.8,3.4,c,**CL);s.el(e,1.2,pl)
    with hd(s,(0,12,.6),P,1.05):s.g('h');s.el((0,4.4,0),(4,5,4.2),pl,k=1);s.el((0,4.6,3.8),(3,3.8,1.2),s.mat(0xf8f0e4),k=.3);[s.cap((x*.8,7.4,4.6),(x*2.6,7.8,3.8),.35,.2,s.mat(DARK)) for x in(-1,1)];s.el((0,6.6,4.8),.5,s.mat(0xd04040));s.g('hr');s.el((0,7,-1.4),(4.6,4,4),s.mat(0x2c2434),k=.8);s.tor((0,12.4,-1),2.8,1.2,s.mat(0x2c2434),R=rx(pi/2));s.bez((-4.4,8.4,2),(0,10,4.4),(4.4,8.4,2),.5,.5,g);s.tor((0,6,-4.4),8.4,.8,g,R=rx(pi/2))
    s.g('fl');[s.box((sin(t+i*1.1)*(9+i%3),-4+i*3.4,cos(t+i*1.1)*8),(1.4,1.1,.3),(pl,c,bl)[i%3],R=ry(i+t)@rz(i),o=.1) for i in range(7)];s.pop()
@d('crumble_09','かしぐ鐘楼の撞き手','鐘楼ごと傾いて飛ぶ。時を告げるたび、階がひとつ消える。',76,0xf0c070,'assassin','撞木突き:r5.4;余命の鐘:v4!curse;鐘楼ごと落ち:j3;消えた階:k2.4;弔いの鳩:s5,.24',fly=1)
def _(s,P):
  w=s.mat(0x8a5a3c);r=s.mat(0x4a7a7a,pat=VSTR,pf=.6,pa=.5,pc=0x2c4a50);g=s.metal(0x9a8a50);st=s.mat(0x9a9098);k=s.mat(0x3a3448)
  with flo(s,P,13,2,.7):
    s.push((0,0,0),rz(.13+.05*sin(P.t))@ry(.15));s.g('bs');s.cone((0,-5,0),(0,-12,0),9,2,st,o=1,**RK);s.box((0,-4,0),(10,1.2,9),w,o=.3);[s.cap((x*8.4,-4,z*7.4),(x*8.4,16,z*7.4),1,1,w) for x in(-1,1) for z in(-1,1)];[s.cap((-8.4,1,z*7.4),(8.4,1,z*7.4),.6,.6,w) for z in(-1,1)];s.g('rf');[s.tri((x*13,15,-11),(x*13,15,11),(0,24,0),r,th=1.2) for x in(-1,1)];[s.tri((-13,15,z*11),(13,15,z*11),(0,24,0),r,th=1.2) for z in(-1,1)];s.el((0,25,0),1.8,s.metal(GOLD));q=.1*sin(P.t*2)+.4*P.a;s.push((0,14,0),rx(q));s.g('be');s.cone((0,0,0),(0,-10,0),3.6,5.4,g,o=1);s.tor((0,-9.6,0),5.3,.8,g);s.tor((0,-3,0),4.1,.4,g);s.push((0,0,0),ry(.3));eyes(s,1.9,-5,4.6,1.2,0xff7040,'mad');s.pop();s.pop()
    s.g('mn');z=-11-5*P.w+4*P.a;s.cone((9,-2,z+4),(9,6,z+4),2.8,2.4,k,k=1,**CL);s.el((9,9.4,z+4),(2.8,3,2.8),k,k=.6);[s.el((9+j,9.6,z+6.6),.5,s.glow(0xffc060)) for j in(-1,1)];s.bez((9,5,z+4),(6,6,z+5),(2,5,z+6),1,.9,k);s.g('lg');s.cap((0,5,-14-4*P.w+9*P.a),(0,5,-4-5*P.w+10*P.a),1.5,1.7,s.mat(WOOD));s.pop()
@d('crumble_10','がけ端の一軒家','崖っぷちに建っていた家が、崖ごと歩いてきた。',104,0x90c0a0,'heavy','崖くずれ:W;煙突砲:l4!burn;庭木なぎ:c4.4,3;地すべり:d9,3;戸締まり:S30')
def _(s,P):
  st=s.mat(0x8a7a68);gr=s.mat(0x6a9a48);w=s.mat(0xf0e4c8,pat=LINES,pf=.3,pa=.3,pc=0xc0b090);r=s.mat(0xb84a3a,pat=VSTR,pf=.6,pa=.5,pc=0x7a2c28);wd=s.mat(0x6a4a30);y=s.glow(0xffd070);D=dict(disp=ROCK,amp=1.7,f=.24)
  with walk(s,P,4,13,9,st,None,3.6,'ball',R0=8,o=pi/4,lean=.6):
    s.g('c');s.cone((0,-6,0),(0,7,0),8,14,st,k=1,o=2,**D);s.el((0,8,0),(14.6,2.6,13.6),gr,k=1,**NO);[strand(s,(x,8,z),P,6,gr,1.4,x*.06,z*.06,a) for a,x,z in ring(7,13.6)];s.push((-1,9,-2),ry(.3));s.g('h');s.box((0,6,0),(7.4,6,6),w,o=.2);[s.tri((-9.4,11.6,z*7.4),(9.4,11.6,z*7.4),(0,19.6,0),r,th=1.1) for z in(-1,1)];[s.tri((x*9.4,11.6,-7.4),(x*9.4,11.6,7.4),(0,19.6,0),r,th=1.1) for x in(-1,1)];[s.box((x*3.8,7.6,6),(1.7,1.9,.5),y,o=.2) for x in(-1,1)];[s.box((x*3.8,9.8-1*P.a,6.4),(2.1,.6,.6),wd,R=rz(x*.35),o=.1) for x in(-1,1)];s.box((0,2.4,6.2),(1.8,2.6+P.j,.6),wd,o=.3);s.el((1,2.4,7),.4,s.metal(GOLD));s.cone((5,14,-2),(5,22,-2),1.7,1.7,st,o=.3);[s.el((5+sin(P.t+i),24+i*2.6,-2),1.6+i*.6,s.mat(0xe0dcd8,sss=.8),k=1) for i in range(3)];s.pop();s.g('tr');s.cap((9,8,5),(10,17,5),1.1,.8,wd);[s.el((10+x,18+y_,5+z),3.4,gr,k=1,**FU) for x,y_,z in((0,2,0),(-2.4,0,1),(2.4,0,0))]
    [(s.g('f%d'%i),s.cap((x,9,12.6),(x,12,12.6),.5,.5,w)) for i,x in enumerate((-9,-6,-3))];s.cap((-10,11,12.6),(-2,11,12.6),.35,.35,w)
@d('crumble_11','塔の抜けがら','塔が脱皮したあとの皮。中にはまだ階段が続いている。',106,0xb0c0d0,'heavy','ぬけがら締め:q9;渦階段:B20,3,s;窓からの腕:t1.8,4;がらんどう:v5;崩落:j3.6')
def _(s,P):
  st=s.mat(0xb8b4b0,pat=LINES,pf=.24,pa=.5,pc=0x7a7680);d2=s.mat(0x1c1a28);bl=s.mat(0x5a7a9a);ar=s.mat(0x8a90b0,sss=.6);t=P.t;p=[A(sin(t*.6+i*.55)*(i*.5)+1.6*sin(ph(P)-i*.4),2+i*5.4*(1-.55*P.d)*(1-.05*P.w),(P.a*2.2-P.w*1.1)*i*.75) for i in range(9)]
  for i in range(8):
    a,b=p[i],p[i+1];r=10.4-i*.75;s.g('t');s.cone(a,b+A(0,.6,0),r,r-.6,st,o=.4,k=.4)
    if i%2==0:s.tor(b,r+.2,.8,bl)
    for j in range(3):an=j*2.1+i*1.3;c=lerp(a,b,.5)+A(sin(an)*(r-.4),0,cos(an)*(r-.4));s.push(c,ry(an));s.el((0,0,.6),(1.6,2.2,1.6),d2,op=1);s.pop()
  s.g('ga');[s.el(lerp(p[k],p[k+1],.3)+A(x*6,0,z*8),(3.4,4.6,3.4),d2,op=1) for k,x,z in((2,1,.7),(5,-.5,.8))]
  h=p[8];s.push(h,ry(.35)@rx(.25*P.a-.1*P.w));s.g('cr');s.tor((0,0,0),5.4,1.2,st);[s.box((x,2,z),(1.2,1.7,1),st,R=ry(a),o=.2) for a,x,z in ring(7,5.2)];s.g('rf');s.cone((-2,3,-2),(-6,14,-5),5.4,.3,bl,o=.4);s.g('f');s.el((0,2,2),(3.4,4,3.4),d2);eyes(s,1.6,3,5,1.3,0x90e0ff);s.pop()
  for k,(i,x) in enumerate(((3,1),(4,-1),(6,1))):a=lerp(p[i],p[i+1],.5)+A(x*6,0,5);e=a+A(x*(6-3*P.a),-3+sin(t+k)*1.5+7*P.w,6+9*P.a);s.g('a%d'%k);s.bez(a,a+A(x*7,3,1),e,1.9,1.3,ar);[s.bez(e,e+A(j*1.6,0,2.4),e+A(j*2,-2.4,4),.7,.15,ar) for j in(-1,0,1)]
@d('crumble_12','ひび割れ万華鏡','割れた窓が集まって、飛びながら景色を並べ替える。',62,0x90e0f0,'flyer','破片の雨:R5,1!bleed;映りかえ:k1.6;乱反射:x5',fly=1)
def _(s,P):
  C=[s.mat(c,spec=1.8,gloss=56,sss=.8) for c in(0xff7090,0x60c0ff,0xffe060,0x80f0a0,0xc090ff)];g=s.metal(0x3a3a4a);t=P.t
  with flo(s,P,17,1.8):
    s.push((0,0,0),ry(.35)@rz(t*.15+P.a));s.g('g');n=10
    for i,(a,x,z) in enumerate(ring(n)):o=1+.1*sin(t+i)+.3*P.w-.1*P.a;a2=a+2*pi/n;s.g('p%d'%(i%2));s.tri((x*3*o,z*3*o,1),(x*10*o,z*10*o,0),(sin(a2)*10*o,cos(a2)*10*o,0),C[i%5],th=.8);s.tri((x*11*o,z*11*o,-.5),(sin(a+.3)*15*o,cos(a+.3)*15*o,-1),(sin(a2)*11*o,cos(a2)*11*o,-.5),C[(i+2)%5],th=.6);s.g('ld');s.cap((x*3*o,z*3*o,1.2),(x*10.4*o,z*10.4*o,.2),.45,.45,g)
    s.tor((0,0,.6),10.2,.6,g,R=rx(pi/2));s.pop();s.push((0,0,0),ry(.35));s.g('ey');s.el((0,0,1),(4,4,2.4),g);s.eye((0,0,2),3,0xe0f8ff,(0,0,1),glow=0,slit=True);s.pop()
@d('crumble_13','屋根はがしの大鷲','瓦を羽根のかわりに生やした鷲。飛ぶたび一枚ずつ落ちる。',78,0xe08070,'flyer','瓦おとし:t1.4,4;軒さき爪:d8,1.8!bleed;つむじ屋根:a3.4;鬼瓦のにらみ:b10',fly=1)
def _(s,P):
  t=s.mat(0x9a4a3a,spec=.7);t2=s.mat(0x6a5a70,spec=.7);f=s.mat(0x5a4438);w=s.mat(0xf0e8d8);g=s.mat(0xe8b040)
  with flo(s,P,19,2.2):
    s.g('b');s.el((0,0,0),(5.4,5.4,9),f,k=1,**FE);s.el((0,1.4,3),(4.8,4.4,5),w,k=1,**FE);[s.box((x*2.4,-1-abs(x)*.6,-12),(1.6,.6,4),(t,t2)[j%2],R=ry(-x*.12),o=.5) for j,x in enumerate((-1.6,-.6,.6,1.6))]
    for x in(-1,1):
      f_=flap(P);s.g('w%d'%x);w0=A(x*3,2,2);el=A(x*13*cos(f_*.7),5+13*sin(f_),1);tp=A(x*27*cos(f_*.6),6+26*sin(f_),-4);s.cap(w0,el,2.2,1.7,f,k=1,**FE);s.cap(el,tp,1.6,.7,f,k=1,**FE)
      for r in range(2):
        for i in range(7):u=i/6;p=lerp(w0,el,u*2) if u<.5 else lerp(el,tp,u*2-1);s.box(p+A(0,-1-r*3.4,-3-r*4.2-u*r*2),(1.9,.6,3.6),(t,t2)[(i+r)%2],R=ry(-x*(.1+u*.5))@rx(-.3+.1*r)@rz(x*f_*.7),o=.5)
    for x in(-1,1):s.g('t%d'%x);k=A(x*2.6,-4,2);e=k+A(0,-5+2*P.w,2+6*P.a);s.cap(k,e,1.6,.9,f);[s.bez(e,e+A(j*1.6,0,2.6),e+A(j*1.8,-2.4,3.4),.7,.08,g) for j in(-1,0,1)]
    with hd(s,(0,1.4,10),P,1.25):H(s,P,'bird',w,g,0xffc020,nc=0,eye='mad');s.g('on');s.box((0,7,-1),(4.4,1,3.4),t2,o=.4);[s.bez((x*3,7.6,0),(x*5,11,0),(x*3.6,13,-1),1,.1,t2) for x in(-1,1)]
@d('crumble_14','土のう積みの古参兵','決壊をとめ続けて八十年。水はもうどこにもない。',72,0xc8b080,'melee','土のう投げ:l2!slow;土塁きずき:S26;銃剣づき:d6,1.4;総員まもれ:v3')
def _(s,P):
  sb=s.mat(0xb89a68,pat=LINES,pf=.6,pa=.4,pc=0x7a6440);c=s.mat(0x5a6a48);sk=s.mat(0xc8a080);i=s.metal(0x6a7068);w=s.mat(0x6a4a30);b=bip(s,P,leg=10,tor=16,sw=8.6,hip=4.8,lt=2.6,style='thrust',al=16,hunch=.18);legs(b,'boot',c,s.mat(0x4a3a2c));tors(b,'pear',c,None,CL);arms(b,'tube',c,sk)
  with b.torso():
    for r in range(4):
      for j in range(3 if r%2==0 else 2):x=(j-(1 if r%2==0 else .5))*6.4;s.g('s%d%d'%(r,j));s.el((x,1+r*4.4,-9+abs(x)*.1),(4,2.7,3.4),sb,k=1,**CL);s.cap((x+3.4,1+r*4.4,-9),(x+4.8,1.6+r*4.4,-9),1,1.4,sb)
    [s.cap((x*5,0,6.6),(x*6,16,1),1,1,w) for x in(-1,1)];s.g('sh');[s.el((x*8.6,17,0),(4.6,2.8,3.8),sb,k=1,**CL) for x in(-1,1)]
  with b.head(1.1):H(s,P,'face',sk,None,0x5a7a40,brow=0xd8d8d0,mo=0);s.g('ms');[s.bez((x*.3,2.4,4.6),(x*2.4,2.6,4.8),(x*4,.4,3.8),1.1,.25,s.mat(0xe0dcd0)) for x in(-1,1)];s.g('hl');s.el((0,7,-.4),(5.4,3.8,5.8),i);s.cone((0,6.6,0),(0,5.8,.4),5.6,7,i,o=.3)
  s.g('gn')
  with W(s,b.hR,b.dR):s.box((0,0,0),(1.1,8,1.4),w,o=.4);s.cap((0,6,.4),(0,15,.4),.7,.7,i);s.box((0,18.4,.4),(.3,4,.9),s.metal(0xd8dce4),o=.2)
@d('crumble_15','重力わすれの金庫','落ちることを忘れた金庫。中身は自分の墓。',80,0x90a0c0,'melee','金庫おとし:t2.4,2;ダイヤル回し:B14,2;かんぬき突き:r4.8;重さ思い出し:j3.2;暗証ちがい:q7!curse')
def _(s,P):
  i=s.metal(0x5a6680);g=s.metal(GOLD);k=s.mat(0x1c1c28);t=P.t+P.a*3-P.w*2;rk=s.mat(0x8a8088)
  with hop(s,P,5,3,.6):
    s.push((0,sin(P.t)*1.2,0),rz(.06*sin(P.t))@ry(.25));s.g('b');s.box((0,11,0),(11,11,8.4),i,o=1);[s.box((x*10,y,8),(1.4,1.4,1.2),g,o=.4) for x in(-1,1) for y in(2,20)];o=.1*P.br+.5*P.w*0;s.g('dr');s.box((0,11,8.6),(8.6,8.6,1),s.metal(0x7a88a4),o=.6);s.push((0,11,10),rz(t));s.g('dl');s.tor((0,0,0),4,.9,g,R=rx(pi/2));[s.cap((0,0,0),(x*5.6,z*5.6,0),.6,.6,g) for a,x,z in ring(3)];[s.el((x*5.8,z*5.8,0),1.1,g) for a,x,z in ring(3)];s.pop();s.eye((0,11,9.8),2.2,0xff5040,(0,0,1),glow=0,slit=True);[s.cap((x*8.8,11+y,8),(x*(11.4+3*P.a),11+y,8),.9,.9,g) for x in(-1,1) for y in(-5,0,5)]
    for x in(-1,1):e=A(x*(18-6*P.a),9+8*P.w,6+9*P.a);s.g('a%d'%x);[s.tor(lerp((x*11,13,0),e,u)+A(x*sin(u*pi)*2,0,0),1.6,.6,i,R=basis(n_(e-A(x*11,13,0)))) for u in np.linspace(.05,.85,6)];s.box(e,(2.6,2.8,2.6),i,o=.8)
    s.pop();[(s.g('r%d'%j),s.el((sin(P.t*.5+j*1.3)*15,-2+j*5.4,cos(P.t*.5+j*1.3)*12),1.4+.3*(j%3),rk,**RK)) for j in range(5)]
