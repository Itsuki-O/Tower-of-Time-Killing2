from lib import *
def bt(s,p,r,m,k):s.push(p,ry(.0));s.g('b%d'%int(p[0]*5+p[1]));s.el((0,0,0),(r,r,r*.35),m);[s.el((x*r*.3,y*r*.3,r*.35),r*.15,k) for x in(-1,1) for y in(-1,1)];s.pop()
@d('toys_00','びっくり箱の道化師長','ふたが開くまで三秒。だれも三秒待てなかった。',62,0xff60a0,'assassin','びよん頭突き:r5;とびだし拳:s1+r3;ふた閉じ:a2.2;すりかえ箱:k2')
def _(s,P):
  C=[s.mat(0xe8485c),s.mat(0x4a80e0),s.mat(0xf8d050)];sp=s.metal(0xb8c0d0);w=s.mat(0xfaf0e8)
  with hop(s,P,0,3.4,.4):
    s.g('b');s.box((0,6,0),(7.4,6,7.4),C[0],o=.7);[s.box((x*7.5,6,z*7.5),(.8,6.2,.8),C[2],o=.2) for x in(-1,1) for z in(-1,1)];bt(s,(3.4,6,7.6),2.6,C[2],s.mat(DARK));s.g('ld');s.push((0,12,-7.4),rx(-1.9-.2*sin(P.t)+1.2*P.d));s.box((0,0,7.4),(7.8,.7,7.8),C[1],o=.3);s.pop()
  h=A(sin(P.t)*2.4,28+4*P.w-12*P.a-14*P.d,2-4*P.w+19*P.a);b0=A(0,9,P.a*6);s.g('sp');n=13
  [s.tor((1-u)**2*b0+2*u*(1-u)*(b0*.5+h*.5+A(0,6,-3))+u*u*h,2.7,.55,sp,R=basis(n_(h-b0+A(.01,0,0)))@rx(.12)) for u in np.linspace(0,.94,n)]
  with hd(s,h-A(0,1,0),P,1.15):H(s,P,'face',w,None,0x30a060,brow=0xe8485c,mo=0);s.g('ns');s.el((0,3.4,5),1.6,C[0]);mouth(s,1.4,3.8,2.4,P,6);[s.el((x*3,2.6,3.6),(1.1,.8,.5),s.mat(0xf890b0)) for x in(-1,1)];cap_(s,'jest',C[1],C[2],8.4);s.g('rf');[s.tri((0,0,0),(sin(a)*7,-1.6,cos(a)*7),(sin(a+.5)*7,-1.6,cos(a+.5)*7),C[i%3],th=.5) for i,(a,_,_) in enumerate(ring(12))]
@d('toys_01','積み木くずし職人','崩れるために積まれている。積み直しは自分でする。',64,0xffb040,'assassin','くずれ落ち:t1.4,3;積みなおし:k2;三角とばし:s3,.24;アーチくぐり:d7,1.6')
def _(s,P):
  C=[s.mat(c) for c in(0xe04a4a,0x3a80d8,0x48b060,0xf4c440,0xf0e0c8)];t=sin(ph(P));y=abs(sin(P.ph))*2 if P.ph is not None else 0;L=[((0,0,0),'arch',1,(8,5,5)),((0,8,0),'box',0,(6.4,3.4,5)),((0,14,0),'cyl',3,(5.6,2.8,5)),((0,20,0),'box',4,(5,4.4,4.6)),((0,26,0),'tri',2,(6.4,4,4.6))]
  for i,(p,k,c,z) in enumerate(L):
    q=i*(t*.35)+(-1)**i*(1.4*P.w-.4*P.a);s.push((q+(-1)**i*P.d*9,p[1]*(1-.75*P.d)+y*(i*.3)+P.w*i*.9,(P.a*(4+i*2.6)-P.w*i*.8)),ry(.2+.12*(-1)**i*i*.5)@rz(-q*.02));s.g('k%d'%i);m=C[c]
    if k=='arch':[s.box((x*5.6,2.4,0),(2.4,2.6+0,z[2]),m,o=.4) for x in(-1,1)];s.box((0,4,0),(z[0],1.6,z[2]),m,o=.4)
    elif k=='box':s.box((0,0,0),z,m,o=.5)
    elif k=='cyl':s.cone((0,-2.8,0),(0,2.8,0),z[0],z[0],m,o=.5)
    elif k=='tri':[s.tri((-6.4,-1.6,q_),(6.4,-1.6,q_),(0,5,q_),m,th=1.4) for q_ in(-3,-1,1,3)]
    if i==3:eyes(s,2.1,.8,4.6,1.5,0x3060c0,'big',.1);mouth(s,-2,4.4,2.4,P,5)
    if i==2:[(s.g('a%d'%x),s.cap((x*5,0,0),(x*11,3+5*P.w,3+4*P.a),1.4,1.4,C[(x+4)%5]),s.box((x*11,3+5*P.w,3+4*P.a),(2.4,2.4,2.4),C[(x+2)%5],o=.4)) for x in(-1,1)]
    s.pop()
@d('toys_02','ラッパ兵アルト','電池が切れても行進をやめない鼓笛隊のひとり。',60,0xff7060,'ranged','ファンファーレ:w6;三連符:s3,.12;突撃の合図:v2')
def _(s,P):
  r=s.mat(0xd83c48);w=s.mat(0xf4f0e4);g=s.metal(GOLD);k=s.mat(0x24243c);sk=s.mat(0xe8b890);b=bip(s,P,leg=13,tor=13,sw=6.4,lt=2,style='hold',al=13,hunch=0);legs(b,'boot',w,k);tors(b,'drum',r,g);arms(b,'tube',r,w)
  with b.torso():[s.cone((x*7,12.6,0),(x*7,14,0),2.6,3,g,o=.3) for x in(-1,1)];[strand(s,(x*8,12.4,z),P,3,g,.5) for x in(-1,1) for z in(-1,1)];s.g('ky');s.push((0,7,-7),rx(pi/2)@ry(P.t));s.cap((0,2,0),(0,-3,0),.8,.8,g);[s.tor((x*2.4,-4,0),2,.7,g,R=I3) for x in(-1,1)];s.pop()
  with b.head(1.05):H(s,P,'face',sk,None,0x3060a0,mo=0);s.g('ht');s.cone((0,7,0),(0,16,0),4.4,5,k,o=.5);s.cone((0,7,2),(0,6.6,4.4),4.4,4.4,k,o=.2);s.el((0,11.4,5),(1.7,2,.7),g);tuft(s,(0,16,3),(0,1,0),5,1.4,r,6);[s.el((x*2.6,2.8,3.8),(1,.7,.5),s.mat(0xf08080)) for x in(-1,1)]
  h=(A(*b.hR)+b.hL)/2+A(0,1.4,0);s.g('tr');m=b.hc+A(1.6,3.4,5.4);e=m+A(1,2+4*P.w,15+2*P.a);s.cap(m,e,.7,.8,g);s.push(e,basis(n_(e-m)));s.cone((0,-1,0),(0,5,0),.9,4.4,g,o=.2);s.pop();s.tor(lerp(m,e,.5)-A(0,1.8,0),2.4,.6,g,R=rz(pi/2))
@d('toys_03','着せかえ紙箱姫','服のほうが先に来る。中身はその日の気分しだい。',62,0xffa0d0,'ranged','着がえ:k1.8;リボンしばり:q6!slow;型紙カッター:s5,.2!bleed;おすまし:H')
def _(s,P):
  p=s.mat(0xf8a8c8);w=s.mat(0xfff4f0);bl=s.mat(0x80b8f0);g=s.mat(0xf8d050);cb=s.mat(0xd8b088);sk=s.mat(0xffe0cc)
  with hop(s,P,1,3,.6):
    s.push((0,0,0),ry(.3));s.g('st');[s.tri((x*1,-1,q),(x*6,-1,q),(x*1,5,q),cb,th=.6) for x in(-1,1) for q in(-2,)];s.g('d');[s.tri((-3+0,17,0),(3,17,0),(x*11,1,0),p,th=.7) for x in(-1,1)];s.tri((-11,1,0),(11,1,0),(0,17,0),p,th=.7);[s.el((u*3.4,1.4,.6),(1.9,1.3,.5),w) for u in range(-3,4)];[s.el((x,6+abs(x)%3,1),(.9,.9,.4),bl) for x in(-5,-2,1.4,4.6)];s.box((0,16.4,.6),(3.4,1,.8),bl,o=.2);[s.box((x*2.6,20,-.4),(.7,3,.3),w,o=.1) for x in(-1,1)]
    for x in(-1,1):e=A(x*(9-3*P.a),13+7*P.w,1+7*P.a);s.g('a%d'%x);s.tri((x*2.6,17,0),(x*3,14,0),e,sk,th=.6);s.tri((x*2.4,18,.5),(x*2.6,14,.5),(x*7,14.6,.7),p,th=.7);s.el(e,1.1,sk)
    s.g('h');s.el((0,23.6,0),(4.8,5.2,.9),sk);eyes(s,1.9,23.8,1,1.2,0xe04080,'big',0);s.bez((-1,21,1.2),(0,20.4,1.4),(1,21,1.2),.3,.3,s.mat(0xd04060));s.g('hr');s.el((0,26.4,-.6),(6,4.4,.8),g);[s.bez((x*4.4,26,-.4),(x*9,24,-.4),(x*8+sin(P.t),15,-.4),2.4,.8,g) for x in(-1,1)];s.g('rb');[s.tri((x*.4,29.6,1),(x*5,32.4,1),(x*5,27.4,1),(bl),th=.7) for x in(-1,1)];s.el((0,29.6,1.4),1.2,w);[s.box((x*4,17.4-abs(x),-1.4),(1,1.6,.3),cb,o=.1) for x in(-1.6,1.6)];s.pop()
@d('toys_04','ぜんまいザリガニ','お風呂用のおもちゃ。お湯が冷めても泳ぎつづけた。',46,0xff6040,'melee','ぱちんばさみ:c1.8,1.6;後ろとび:w3')
def _(s,P):
  r=s.mat(0xe84a34,spec=1.2,gloss=36);y=s.mat(0xf8c840);k=s.metal(BRASS);w=s.mat(0xffffff)
  with walk(s,P,6,9,4,r,y,1,'claw',lean=.5):
    s.g('b');s.el((0,2,1),(5.4,4,7),r,k=1);[s.el((0,1.6-i*.3,-6-i*2.6),(4.2-i*.6,2.8-i*.4,2),(y,r)[i%2]) for i in range(4)];[s.el((x*3,1,-16),(2,.6,2.8),r,R=ry(-x*.4)) for x in(-1,0,1)];s.push((0,6,-2),ry(P.t*2));s.cap((0,0,0),(0,3,0),.7,.7,k);[s.tor((x*1.9,4.6,0),1.6,.6,k,R=rx(pi/2)) for x in(-1,1)];s.pop();s.push((0,0,7),ry(.35));[s.cap((x*2,3,-1),(x*2.6,6.4,1),.6,.6,r) for x in(-1,1)];eyes(s,2.7,7.4,1.2,1.6,0x204060,'big',.2);[s.bez((x*1.4,2,1),(x*5,6,6),(x*8+sin(P.t),2,10),.3,.12,y) for x in(-1,1)];s.pop()
    for x in(-1,1):e=A(x*7,2+5*P.w,12+5*P.a);s.g('c%d'%x);s.cap((x*4,1,5),e,1.2,1.6,r);[s.bez(e,e+A(q*3.4,.6,2.4),e+A(q*(.4+1*P.w),.6,7),1.9,.4,(r,y)[q>0],bul=.6) for q in(-1,1)]
@d('toys_05','よっぱらい起き上がりこぼし','何度倒しても起きる。起き上がるたび機嫌が悪い。',52,0xf04848,'melee','起き上がり頭突き:r3+a1.6;千鳥ごろごろ:d6,1.6;大あくび:w4')
def _(s,P):
  r=s.mat(0xd83438,spec=.9,gloss=24);w=s.mat(0xfaf2e4);g=s.mat(0xf0c040);k=s.mat(0x1c1820);t=ph(P);a=.28*sin(t)+(.0);s.push((sin(t)*2.4,0,P.a*8-P.w*4),rz(-a+P.d*1.2)@rx(.7*P.a-.6*P.w+.5*P.h));s.push((0,10,0),ry(.36));s.g('b');s.el((0,0,0),(9.4,10.4,9.4),r,k=1);s.el((0,2.2,5.6),(6.6,6,4.6),w,k=.5);eyes(s,2.8,3.6,9.6,1.7,0x201820,'big',.1);[s.bez((x*1,6.6,9.6),(x*3,9,8.8),(x*5.6,6.4,8),1,.3,k,bul=.5) for x in(-1,1)];[s.bez((x*.6,.6,10.4),(x*3,.4,10.2),(x*4.4,-2,8.6),.7,.15,k) for x in(-1,1)];mouth(s,-1,9.6,1.8,P,3);[s.el((x*4.6,1.4,8.4),(1.2,.8,.5),s.mat(0xf08878)) for x in(-1,1)];s.g('gd');[s.bez((x*2,-3,9.4),(x*4,-6,8.4),(x*2,-8.4,6),.6,.6,g) for x in(-1,1)];s.el((0,-5.4,8.6),(1.6,2,.8),g);s.bez((-8,8,2),(0,12,4),(8,8,2),1.2,1.2,s.mat(0x3a70c8,pat=DOTS,pf=.4,pa=.9,pc=0xffffff),**CL) if 1 else 0;s.pop();s.pop()
@d('toys_06','がらがら赤ちゃん軍','はいはいで突進してくる。泣くと床が鳴る。',42,0xffd0a0,'swarm','がらがら打ち:c1.6,2')
def _(s,P):
  c=s.mat(0x90d0f0);sk=s.mat(0xffd8c0);w=s.mat(0xffffff);y=s.mat(0xf8c840);t=P.ph;q=sin(t or 0) if t is not None else 0;z=P.a*6-P.w*2;s.push((0,5-2*P.d,z),rx(-.4*P.w+.2*P.a));s.g('b');s.el((0,0,-3),(4.8,4.6,6),c,k=1,**CL);s.el((0,1,-7),(5,4.8,4),w,k=1);[s.cap((x*3,-1,2),(x*3.6,-4.4,5+q*x*2.4+(6*P.w if x>0 else 0)),1.7,1.4,c,k=.6) for x in(-1,1)];[s.el((x*3.6,-4.4+(8*P.w if x>0 else 0),5+q*x*2.4),1.5,sk) for x in(-1,1)];[s.cap((x*3,-1,-7),(x*4.4,-4.2,-9-q*x*2.4),2,1.6,c,k=.6) for x in(-1,1)]
  with hd(s,(0,1,4),P,1.15):s.g('h');s.el((0,4.4,0),(5.2,5,5),sk,k=1);eyes(s,2,4.4,4.2,1.2,0x3a5080,'big',.4);[s.el((x*3.4,2.6,3.6),(1,.7,.5),s.mat(0xf8a0a0)) for x in(-1,1)];s.g('pf');s.tor((0,2,5.2),1.3,.5,y,R=rx(pi/2));s.bez((0,9,1),(1.4,11.6,2),(-.4,11.4,3.4),.5,.2,s.mat(0xc88a50));s.g('bn');[s.tri((0,9.4,-1),(x*4.4,12,-1),(x*4,7.6,-1),y,th=.8) for x in(-1,1)]
  h=A(6,0+9*P.w,8+3*P.a);s.g('gg');s.cap(h,h+A(1,5,2),.6,.6,y);s.el(h+A(1.3,7,2.6),2.6,s.mat(0xf06080));s.tor(h+A(1.3,7,2.6),2.6,.6,w);s.pop()
@d('toys_07','ビー玉うさぎ','おなかの中でビー玉が転がる。色で強さが決まる。',46,0x80f0c0,'swarm','ビー玉はじき:s1;ころころ体当たり:d5,1.2')
def _(s,P):
  gl=s.mat(0xb8f0e0,spec=2,gloss=60,sss=.9);C=[s.mat(c,spec=1.6,gloss=50) for c in(0xff5060,0x4080ff,0xffd040,0x50d070)];w=s.mat(0xf8f4ff);t=P.t+(P.ph or 0)
  with hop(s,P,0,5):
    s.g('fr');[s.tor((0,8,0),7,.55,w,R=ry(i*.8)@rx(pi/2)) for i in range(4)];s.tor((0,8,0),7,.55,w);[(s.g('m%d'%i),s.el((sin(t+i*1.6)*3.4,5.4+(i%2)*3+cos(t*1.4+i),cos(t+i*1.6)*3.4),2.4,C[i])) for i in range(4)];[(s.g('f%d'%x),s.el((x*4,1,3),(2.2,1.4,3.4),w)) for x in(-1,1)]
    with hd(s,(0,13.4,1),P,1.):s.g('h');s.el((0,3.4,0),(4.2,3.8,4),w,k=1);cap_(s,'long',w,w,6.6);eyes(s,1.9,3.8,3.4,1.2,0x20a070,'big',.3);s.el((0,2.6,4),.6,s.mat(0xf08090));s.box((0,1.2,3.8),(.9,.9,.3),s.mat(0xffffff),o=.1)
@d('toys_08','くぎ付け人形使い','あやつり糸の上にいるのは、いつも別の人形。',62,0xc090ff,'assassin','糸くり:q6;人形うち:c3,2+r3;舞台うら:k2')
def _(s,P):
  w=s.mat(0xc89058,pat=LINES,pf=.25,pa=.4,pc=0x8a5a30);j=s.mat(0x7a4a28);c=s.mat(0x7a4ab8);y=s.mat(0xf0c850);st=s.mat(0xffffff);b=bip(s,P,leg=14,tor=12,sw=6,lt=1.7,style='slash',al=15,hunch=.1)
  for x,h,k,f in b.legs:s.g('l%d'%x);s.cap(h,k,1.7,1.4,c);s.el(k,1.7,j);s.cap(k,f+A(0,1,0),1.3,1.1,w);s.el(f+A(0,.2,1.4),(1.6,1.4,3),j)
  tors(b,'spin',c,y,CL)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.el(sh,1.9,j);s.cap(sh,el,1.4,1.2,c);s.el(el,1.5,j);s.cap(el,h,1.1,1,w);s.el(h,1.5,w)
  with b.head(1.1):H(s,P,'face',w,None,0xb040ff,brow=0x5a3018,mo=0);s.g('jw');[s.cap((x*1.4,3,4),(x*1.4,-.4,3.2),.25,.25,j) for x in(-1,1)];s.box((0,.8-P.j*1.4,3.4),(1.3,1,.8),w,o=.3);hairs(s,P,s.mat(0xe06030),5,8,1.2,4,.8);cap_(s,'cone',c,y,8)
  T=A(0,46+sin(P.t)*1.4,b.z+4*P.a);s.g('cr');s.cap(T+A(-9,0,0),T+A(9,0,0),.9,.9,j);s.cap(T+A(0,0,-7),T+A(0,0,7),.9,.9,j);[s.cap(p,q,.18,.18,st) for p,q in((T+A(9,0,0),b.hR),(T+A(-9,0,0),b.hL),(T+A(0,0,-7),b.hc+A(0,8,0)),(T+A(0,0,7),b.legs[0][2]))]
@d('toys_09','のりもの合体チャッピー','消防車と飛行機とクレーンを無理にくっつけた。',66,0xff9040,'assassin','放水:b9;クレーン吊り:q6;プロペラ薙ぎ:a2.6;タイヤ走り:d8,1.8')
def _(s,P):
  r=s.mat(0xe0383c,spec=1.2,gloss=34);y=s.mat(0xf8c030,spec=1);bl=s.mat(0x3a78d0,spec=1);k=s.mat(0x24242e);g=s.metal(0xc0c8d4);w=s.mat(0xb8e8ff,spec=1.8);y0=(abs(sin(P.ph))*1 if P.ph is not None else 0)-P.d*3
  s.push((0,y0,P.a*8-P.w*3),rx(-.12*P.w+.12*P.a));[(s.g('w%d%d'%(x,z)),s.tor((x*7.4,3.6,z*6.4),2.7,1.2,k,R=rz(pi/2)),s.el((x*7.8,3.6,z*6.4),(1,1.6,1.6),y)) for x in(-1,1) for z in(-1,1)];s.g('b');s.box((0,8,0),(7,4,11),r,o=1.2);s.box((0,14,5),(6.4,3.6,5),r,o=1.2);s.box((0,14.4,9.4),(5.4,2.4,1),w,o=.6);s.el((0,18.4,4),(1.8,1.8,1.8),s.glow(0x60a0ff));s.push((0,0,0),ry(0));eyes(s,3,14.6,10.4,1.7,0x203050,'big',.1);mouth(s,8,11,4,P,5,h=1.4);s.pop()
  for x in(-1,1):s.g('wg%d'%x);s.box((x*13,12,-1),(6.4,.8,3),bl,o=.5,R=rz(x*(.12+.1*sin(P.t))));s.push((x*13,13,2.4),rz(P.t*3+P.a*4));[s.cap((0,0,0),(q*4.4,0,.4),.6,.9,g) for q in(-1,1)];s.pop();s.el((x*13,13,2.6),1.2,y)
  s.g('cn');e=A(0,30+3*P.w-8*P.a,10*P.a+2);s.box((0,15,-6),(3.4,2.6,3.4),y,o=.6);s.cap((0,16,-6),e,1.3,1,y);s.cap(e,e+A(0,-6,2),.3,.3,k);s.bez(e+A(0,-6,2),e+A(0,-9,2),e+A(0,-9,5),.7,.4,g);s.pop()
@d('toys_10','めんこ小僧','地面に自分をたたきつけて相手をひっくり返す。',40,0xffc060,'swarm','めんこ打ち:j1.4')
def _(s,P):
  r=s.mat(0xd84a3c);w=s.mat(0xf8eed0);k=s.mat(0x24202c);y=s.mat(0xf4c040);sk=s.mat(0xffd8b0)
  with hop(s,P,0,5):
    [s.cap((x*2.4,5,0),(x*2.8,.8,.6),1.1,1.2,k) for x in(-1,1)];s.push((0,12,0),ry(.36)@rx(.9*P.a-.2*P.w));s.g('c');s.cone((0,0,-.6),(0,0,.6),8.6,8.6,r,o=.3) if 0 else s.el((0,0,0),(8.8,8.8,1.4),r);s.tor((0,0,.2),8,.6,y,R=rx(pi/2));s.el((0,0,.7),(6.6,6.6,1),w);s.el((0,-.4,1.2),(4.8,5,1.2),sk);s.g('h');s.el((0,3.6,1.4),(4.8,2.6,1.2),k);[s.cone((x*2,5,1.4),(x*2.8,8,1.4),1.2,.2,k) for x in(-1,1)];eyes(s,2,.6,2.2,1,0,'dot',0);[s.bez((x*.8,2.4,2.4),(x*2,3.4,2.6),(x*3.4,2,2.4),.5,.2,k) for x in(-1,1)];mouth(s,-2.4,2,1.6,P,3);[(s.g('a%d'%x),s.bez((x*8,0,0),(x*11,2,2),(x*10,5+3*P.w,4),1.2,1,sk)) for x in(-1,1)];s.pop()
@d('toys_11','かみなり消しゴム','まちがいを消すためなら、床も消す。',44,0x80c0ff,'swarm','ごしごし:d4,1.4;消しかす:s3,.4!slow')
def _(s,P):
  w=s.mat(0xfafafa);b=s.mat(0x2c60c0);k=s.mat(0x1c1c28);t=sin(ph(P));e=s.mat(0xb8b8c8)
  with walk(s,P,2,3.6,4,k,None,1.4,'ball',o=pi/2):
    s.push((0,0,0),ry(.36)@rz(.08*t));s.g('b');s.box((0,8,0),(5.6,9,3.4),w,o=1.4);s.box((0,5,0),(6,5.6,3.8),b,o=.5);[s.box((0,5+y*4.4,0),(6.1,.7,3.9),(w,k)[y>0],o=.2) for y in(-1,1)];s.g('z');s.tri((-1,8.6,4),(2.4,8.6,4),(-1.6,4.6,4),s.mat(0xffe040,emi=.3),th=.5);s.tri((1.4,5.6,4),(-1.6,5.6,4),(1.2,1.6,4),s.mat(0xffe040,emi=.3),th=.5);eyes(s,2.3,13.4,3.4,1.4,0x3060c0,'mad',.1);mouth(s,11.2,3.4,2,P,4);s.el((4.4,16.6,0),(3,1.6,3.6),s.mat(0x9a9aa8));s.pop();[(s.g('a%d'%x),s.cap((x*5.6,8,1),(x*9,6+6*P.w,4+4*P.a),1.1,1.3,k)) for x in(-1,1)];s.g('kz');[s.cap((sin(i*2.2)*9,-2.6,cos(i*2.2)*8),(sin(i*2.2)*9+1.6,-2.4,cos(i*2.2)*8+.6),.6,.6,e) for i in range(5)]
@d('toys_12','貯金ぶた大納言','割られる前に割りにくる。中身はボタンばかり。',58,0xffa0b8,'melee','小銭ばらまき:s7,.2;がちゃん:j2;へそくり守り:S18')
def _(s,P):
  p=s.mat(0xf49ab0,spec=1.4,gloss=40);g=s.metal(GOLD);k=s.mat(0x2a2038);b=s.mat(0x4a3a9a);q=quad(s,P,L=11,H=8,ch=8.4,hp=8,w=4.8,lt=2,neck=(1,8),stride=4);qbody(q,'egg',p);qlegs(q,'pillar',p,s.mat(0xd87090));M=(q.F+q.B)/2;s.g('sl');s.box(M+A(0,9.4,0),(.8,.8,3.4),k,o=.1);s.cone(M+A(0,10+3*P.br*.5,0),M+A(0,14,0),.1,.1,g) if 0 else s.el(M+A(0,12+P.br,0),(.7,3.2,3.2),g);s.g('fl');[s.el(M+A(x*9.2,1,z),(1,2,2),s.mat(0xffffff)) for x in(-1,1) for z in(-3,3)];[s.tor(q.B+A(0,2,-8-i*.9),1.4,.5,p,R=rx(.5)) for i in range(3)]
  with q.head(1.15):s.g('h');s.el((0,2.4,0),(5,4.8,4.4),p,k=1);s.cone((0,1.6,3),(0,1.4,6.4),2.6,2.4,s.mat(0xd87090),o=.6);[s.el((x*.9,1.4,6.6),(.5,.8,.3),k) for x in(-1,1)];[s.cone((x*3,6,0),(x*5,8.4,2.4),1.8,.3,p) for x in(-1,1)];eyes(s,2.6,3.8,3.6,1,0,'dot');s.g('bo');s.el((0,8,-1),(3,1.4,3),k);s.cone((0,8,-1),(0,13,-2),1.6,2.2,k,o=.4);[s.bez((x*.6,2.8,6),(x*2,3.4,6.4),(x*3.4,1.6,5.4),.4,.15,k) for x in(-1,1)]
@d('toys_13','すごろく旅の一座','サイコロを振って動く。出た目だけ殴る。',68,0xffe070,'melee','さいの目打ち:c2.2,2+c2.2,2+c2.2,2;ふりだしに戻る:w7;一回休み:p2,slow;あがり:j2.6')
def _(s,P):
  w=s.mat(0xf8f4e8);r=s.mat(0xe03c44);k=s.mat(0x24202c);bd=s.mat(0x4a9a58,pat=CHECK,pf=.12,pa=.9,pc=0xf0e0a0);C=[r,s.mat(0x3a78d8),s.mat(0xf4c030)];b=bip(s,P,leg=11,tor=15,sw=8.4,hip=4.6,lt=2.3,style='smash',al=16,hunch=.08)
  for x,h,kn,f in b.legs:s.g('l%d'%x);m=C[x>0];s.cone(f+A(0,-.6,.4),f+A(0,8,.2),3.2,1.1,m,o=.6);s.el(f+A(0,9.6,.2),2.2,m);s.cap(f+A(0,9,.2),h,1.2,1.4,k)
  tors(b,'coat',bd,s.metal(GOLD));arms(b,'tube',bd,w,hand=w)
  with b.torso():s.g('bg');s.push((0,8,-7),rx(-.12));s.box((0,0,0),(9,9,.9),bd,o=.3);s.pop()
  with b.head(1.25):H(s,P,'cube',w,r,0xe03040,eye='mad')
  for h,n in((b.hR,1),(b.hL,0)):s.push(A(*h)+A(0,1,1.6),ry(.4+P.t*.3*n)@rx(.4));s.g('d%d'%n);s.box((0,0,0),(2.6,2.6,2.6),w,o=.6);[s.el((u,v,2.6),(.5,.5,.3),k) for u,v in((-1,-1),(1,1),(0,0))];[s.el((2.6,v,0),(.3,.6,.6),r) for v in(0,)];[s.el((u,2.6,u),(.5,.3,.5),k) for u in(-1,1)];s.pop()
@d('toys_14','なわとび幽閉','縄を回す手だけがあり、跳ぶ子を探している。',60,0xa0ff90,'melee','大縄まわし:a3.2;二重とび:v2+v2;縄しばり:p1,slow')
def _(s,P):
  g=s.mat(0x58b858,pat=STRIPE,pf=.3,pa=.8,pc=0xf8f8e8);w=s.mat(0xffffff);sk=s.mat(0xf0c8a0);t=(P.ph or P.t)+P.a*3-P.w;
  with flo(s,P,3,1,.3):
    for x in(-1,1):s.push((x*13,12+sin(t+x)*1.,0),rz(-x*.3));s.g('h%d'%x);s.cone((0,-9,0),(0,-2,0),3.4,2.6,g,**CL);s.tor((0,-2,0),2.8,.8,w);s.box((0,1.4,0),(2.4,2.6,1.7),sk,o=1.1);[s.bez((j*1.3,3,1),(j*1.4,4.4,2.4),(j*1.2,2.2,3),.8,.7,sk) for j in(-1,0,1)];s.cap((-x*1,1.4,2),(-x*4,2.6,2),.9,.9,s.mat(0xe04858));s.pop()
    s.g('rp');a=t*1.;p=[A(u*12,14+cos(a)*16*(1-u*u)-(0),sin(a)*13*(1-u*u)) for u in np.linspace(-1,1,13)];[s.cap(p[i],p[i+1],.75,.75,s.mat((0xe04858,0xffffff)[i%2])) for i in range(12)]
    s.push((0,12+abs(sin(t))*4,0),ry(.4));s.g('gh');s.el((0,2,0),(4.4,4.8,3.6),s.mat(0xd0f8d0,sss=1.),k=1);s.cone((0,2,0),(0,-6,-1),4,1.2,s.mat(0xd0f8d0,sss=1.),k=2);eyes(s,1.7,3,3.2,1.1,0x206030,'hole');s.el((0,.4,3.4),(1,.8+P.j,.6),s.mat(0x204a28));[s.bez((x*3.6,5,0),(x*6.4,5,0),(x*6,1,0),1.2,.6,s.mat(0xe8b848)) for x in(-1,1)];s.pop()
@d('toys_15','ままごと厨房長','泥のハンバーグを残すと、皿ごと飛んでくる。',66,0xe0b080,'melee','フライパン往復:c2.6,2.4+c2.6,2.4;泥団子:l3!slow;火あそび:p2,burn;おかたづけ:q6')
def _(s,P):
  w=s.mat(0xfaf6ee);p=s.mat(0xf08098);sk=s.mat(0xd8a070,pat=SPOTS,pf=.3,pa=.4,pc=0xa87040);k=s.mat(0x34303c);t=s.mat(0x58c0c8);b=bip(s,P,leg=8,tor=15,sw=9,hip=4.8,lt=2.6,style='slash',al=16,hunch=.06);legs(b,'fur',sk,sk);tors(b,'belly',sk,w,FU);arms(b,'fur',sk,sk)
  with b.torso():s.g('ap');s.el((0,6,3),(9.4,8,8.4),t,k=1,**CL);[s.el((x*3.4,3,11),(1.4,1.4,.6),p) for x in(-1,0,1)];s.tor((0,12,0),7.6,.7,w);[s.bez((x*1,4,-9),(x*6,7,-11),(x*5,1,-11),1.6,1,t,bul=.5) for x in(-1,1)]
  with b.head(1.25):s.g('h');s.el((0,4,0),(5,4.6,4.6),sk,k=1,**FU);s.el((0,2.8,3.6),(2.4,1.8,2),w,k=.8);s.el((0,3.4,5.6),.9,k);eyes(s,2.2,4.8,3.9,1.,0,'dot');[(s.el((x*4,8,-.6),2,sk),s.el((x*4,8,.4),(1.2,1.2,1),p)) for x in(-1,1)];s.g('ct');s.cone((0,8,0),(0,11,0),3.6,3.8,w,o=.3);[s.el((sin(a)*2.6,13,cos(a)*2.6),2.6,w,k=1) for a,_,_ in ring(5)];s.el((0,14.6,0),2.8,w,k=1);mouth(s,1.6,4.8,1.2,P,2)
  s.g('fp')
  with W(s,b.hR,b.dR):s.cap((0,-3,0),(0,7,0),.9,.7,k);s.cone((-.8,12.4,0),(1,12.4,0),5.6,6.2,k,o=.3);s.el((1.1,12.4,0),(.6,3.2,3.4),w);s.el((1.6,12.6,0),(.8,1.3,1.3),s.mat(0xf8b830))
