from lib import *
ST=0xfff0b0
NIGHT=lambda s,c=0x1c1c48,e=0xd0e0ff:s.mat(c,pat=DOTS,pf=.3,pa=1,pc=e)
@d('space_00','はぐれ人工衛星ポチ','帰還命令が届かなくなって久しい。まだ「待て」をしている。',58,0x90c0ff,'ranged','電波ほえ:s2,.14!shock;太陽光パネル:c3.2,2;骨の信号:v2',fly=1)
def _(s,P):
  g=s.metal(0xd8dce8);b=s.mat(0x2c50a8,pat=CHECK,pf=.5,pa=.4,pc=0x80b0ff,spec=1.4);y=s.metal(0xe0a840);r=s.glow(0xff5050)
  with flo(s,P,15,1.8):
    s.g('b');s.cone((0,0,-6),(0,0,6),4.6,4.6,y,o=.6);[s.tor((0,0,z),4.7,.5,g,R=rx(pi/2)) for z in(-5,0,5)]
    for x in(-1,1):s.g('p%d'%x);s.push((x*5,0,0),rz(x*.1*sin(P.t)));s.cap((0,0,0),(x*3,0,0),.6,.6,g);s.box((x*10,0,0),(6.4,.4,4),b,o=.1,R=rx(.35));s.pop()
    [(s.g('l%d%d'%(x,z)),s.cap((x*3,-3,z),(x*4,-8,z+sin(P.t+x+z)*2),.6,.5,g),s.el((x*4,-8.4,z+sin(P.t+x+z)*2),1.1,g)) for x in(-1,1) for z in(-4,4)];s.g('t');s.cap((0,3,-6),(sin(P.t*2)*3,9,-9),.35,.25,g);s.el((sin(P.t*2)*3,9.4,-9),1,r)
    with hd(s,(0,2,7),P,1.05):s.g('h');s.cone((0,3,-2),(0,3,4),3.8,3.4,g,o=.8);s.cone((0,2.4,4),(0,2,7),2.2,1.7,y,o=.5);s.el((0,2.4,7.4),.9,s.mat(DARK));eyes(s,2,4.4,3.6,1.1,0x60d0ff,'glow',.3);[s.push((x*3.4,6,0),rz(-x*.5)) and 0 or (s.cone((0,0,0),(0,3,0),1,3,g,o=.2),s.pop()) for x in(-1,1)]
@d('space_01','惑星ころがしの曲馬師','土星にまたがる軽業師。輪はフラフープがわり。',72,0xf0c080,'ranged','輪なげ:s2,.5;惑星まり:l2;宙返り惑星:j2.2;投げキッス彗星:h2',fly=1)
def _(s,P):
  p=s.mat(0xe0a868,pat=STRIPE,pf=.22,pa=.7,pc=0xa86a48);g=s.mat(0xf4dca8,spec=1);c=s.mat(0x7050d0);w=s.mat(0xffffff);sk=s.mat(0x90d0c0);t=P.t
  with flo(s,P,15,1.6):
    s.push((0,0,0),rz(.24));s.g('p');s.el((0,0,0),(8.4,8,8.4),p,k=1);s.g('r');[s.tor((0,sin(t)*1.4,0),r,.8,m,fl=.35) for r,m in((12,g),(14.4,s.mat(0xc89a70)),(16.4,g))];s.pop();s.push((0,0,0),ry(.42));eyes(s,3,-1,7.6,1.5,0x503018,'mad');mouth(s,-4.4,7,2.4,P,3);s.pop()
    s.push((0,8,0),rx(.2*P.a-.2*P.w)@rz(.08*sin(t)));s.g('b');[s.bez((x*1.6,2,0),(x*6,3,3),(x*7.4,-4,2),1.7,1.2,c) for x in(-1,1)];s.cone((0,1,0),(0,8,0),2.6,3.6,c,k=1);[s.bez((x*3,8,0),(x*7,8+3*P.w,1),(x*9,13+2*P.w-5*P.a,2+5*P.a),1.2,1,sk) for x in(-1,1)];s.g('ru');[s.tri((0,8.6,0),(sin(a)*4.4,7.6,cos(a)*4.4),(sin(a+.6)*4.4,7.6,cos(a+.6)*4.4),(w,s.mat(0xf06080))[i%2],th=.6) for i,(a,_,_) in enumerate(ring(10))]
    with hd(s,(0,8.4,0),P,.9):s.g('h');s.el((0,4,0),(4,4.4,4),sk,k=1);s.eye((0,5,3),2.2,0x7040d0,(0,0,1),glow=0);mouth(s,1.8,3.6,2,P,4);[s.bez((x*1.6,7.4,0),(x*3,11,1),(x*5,12+sin(t+x),1),.6,.4,sk) for x in(-1,1)];[s.el((x*5,12.6+sin(t+x),1),1.2,s.glow(0xffe080)) for x in(-1,1)]
    s.pop()
@d('space_02','彗星の尾をひく花嫁','七十六年に一度、式の途中で通りすぎる。',74,0xc0e0ff,'ranged','長い尾:c4.4,2!slow;ブーケ彗星:t1.6,3;七十六年目:d10,1.8;指輪の軌道:B16,1;誓いのことば:h2!curse',fly=1)
def _(s,P):
  w=s.mat(0xf0f8ff,sss=.8);bl=s.mat(0x90c8ff,sss=.9,emi=.25,hi=0xffffff);sk=s.mat(0xd8d8f8);g=s.metal(0xd8e0f0);t=P.t
  with flo(s,P,12,2.2,1.2):
    s.push((0,0,0),rx(.2));s.g('d');s.cone((0,5,0),(0,-7,-4),3.4,7.4,w,k=1,**CL);s.el((0,8,0),(4.2,4.4,3.4),w,k=1)
    for i in range(7):u=i/6;x=(u-.5)*2;s.g('tl');s.bez((x*5,-4,-5),(x*8+sin(t+i)*1.6,-6+3*sin(t+i*.8),-15),(x*7+sin(t+i)*3,1+4*sin(t+i*.8),-27-3*(i%2)),2.4,.3,bl,k=1.4)
    for x in(-1,1):e=A(x*(6-3*P.a)*(1-.5*(1-P.a)*(1-P.w)),8+7*P.w,6+6*P.a);s.g('a%d'%x);s.bez((x*3.6,10,0),(x*8,7,2),e,1.3,1,w);s.el(e,1.1,sk)
    s.g('bq');h=A(0,8+7*P.w,7+7*P.a);[s.el(h+A(sin(a)*2.4,1+cos(a)*1.6,1+cos(a*2)),1.7,s.mat(c)) for (a,_,_),c in zip(ring(6),(0xffffff,0xa0d0ff,0xffe0a0,0xffffff,0xc0b0ff,0xa0ffe0))];s.cone(h,h-A(0,4,0),1.6,.6,s.mat(0x60b090))
    with hd(s,(0,11,.4),P,1.):H(s,P,'face',sk,None,0x5090ff,fem=1,brow=0x90a0d0);hairs(s,P,s.mat(0xc8d8ff),12,8,1.2,5);s.g('vl');s.el((0,6.6,-1.6),(5.6,5.2,5.4),s.mat(0xe8f4ff,sss=1.),k=1);s.tor((0,8.8,0),4.6,.6,g);[s.cone((x*1.8,9,3.4),(x*2.4,13,3),.8,.1,s.glow(ST)) for x in(-1,0,1)];s.g('v2');[s.bez((x*4,7,-2),(x*8,4,-7),(x*9+sin(t+x),-7,-13),2.4,1,s.mat(0xe8f4ff,sss=1.),k=1) for x in(-1,0,1)]
    s.pop()
@d('space_03','星屑ひろいのちりとり','落ちた星を掃き集めて売っている。あなたも星屑になる。',52,0xffe090,'ranged','星屑はね:s4,.24;ちりとり返し:c2.6,2.2',fly=1)
def _(s,P):
  m=s.mat(0xd84a60,spec=1.2);g=s.metal(0xc8d0e0);y=s.glow(ST)
  with flo(s,P,14,2.2):
    s.push((0,0,0),ry(.25)@rx(-.3*P.w+.6*P.a));s.g('p');s.box((0,-3,2),(7.4,.7,6),m,o=.4);s.box((0,0,-4),(7.4,3.6,.8),m,o=.4);[s.tri((x*7.2,-3,8),(x*7.2,-3,-4),(x*7.2,3.4,-4),m,th=.9) for x in(-1,1)];s.g('hn');s.cap((0,3,-4),(0,13,-8),1.1,1,g);s.tor((0,14.4,-8.6),1.6,.6,g,R=rz(pi/2));s.push((0,0,-3),ry(.1));eyes(s,2.8,.6,0,1.4,0xffe080,'big',.1);s.pop();s.g('st')
    for i in range(6):c=A(sin(i*2.1)*4.6,-1+.6*(i%2)+1.4*abs(sin(P.t+i)),3+cos(i*1.7)*3);s.push(c,ry(i)@rx(i),.34);[s.cone((0,0,0),(sin(a)*6,cos(a)*6,0),2.6,.4,y) for a,_,_ in ring(5)];s.pop()
    s.pop();s.g('br');s.cap((11,-6+4*P.w,4),(12,6+4*P.w,1),.6,.6,s.mat(WOOD));s.cone((11,-6+4*P.w,4),(10.6,-11+4*P.w,5),1.4,2.6,s.mat(0xe0b860),**FU)
@d('space_04','逆行する水星の郵便屋','昨日のあなたに、明日の手紙を届ける。',58,0xa0f0f0,'ranged','あべこべ便:h2!slow;未来の消印:t1.2,2;逆もどり:k1.8',fly=1)
def _(s,P):
  m=s.mat(0xb0c8d0,spec=2,gloss=60,metal=.6);c=s.mat(0x3a6a9a);w=s.mat(0xffffff);g=s.metal(GOLD)
  with flo(s,P,6,2.,.7):
    b=bip(s,P,leg=13,tor=12,sw=5.6,lt=1.6,style='throw',al=14,hunch=.18);legs(b,'tube',m,c);[wing(s,x,f+A(x*1.6,2,-1),'feath',w,None,flap(P,.4,.4),6,.8,nm='fw') for x,_,_,f in b.legs];tors(b,'coat',c,g);arms(b,'tube',m,m)
    with b.torso():s.g('bg');s.box((-6.4,1,2),(2,4,4.6),s.mat(0x9a5a34),o=.8);s.cap((-6,5,2),(5,13,0),.7,.7,s.mat(0x6a3a20));[s.tri((-7-j,5+j*1.2,j*1.4),(-5-j,8+j,3),(-6,4,4),w,th=.4) for j in(0,1)]
    with b.head(1.03):s.g('h');s.el((0,4.2,0),(4,4.8,4.2),m,k=1);eyes(s,1.7,4.8,3.8,1,0x40f0f0,'glow');s.g('cp');s.el((0,8,0),(4.8,2.4,4.8),c);s.cone((0,7.4,2),(0,7,5),4.6,4.4,c,o=.2);s.el((0,8.6,4.4),(1.1,1.1,.6),g);[wing(s,x,(x*4,7.4,0),'feath',w,None,flap(P,.5,.5),8,.8,nm='hw') for x in(-1,1)]
    s.g('lt');s.push(A(*b.hR)+A(0,1.6,1.4),ry(.4)@rx(-.3));s.box((0,0,0),(3.6,2.4,.35),w,o=.1);[s.box((x*2.7,1.4,.4),(.6,.7,.2),s.mat(0x50c0c0)) for x in(1,)];s.pop()
@d('space_05','土星の輪職人','輪を削り、磨き、投げて、また拾いに行く。',66,0xf0b070,'ranged','三連輪:s3,.3;削りかす:p2,bleed;大輪くぐり:q6;のみ打ち:r4!bleed',fly=1)
def _(s,P):
  c=s.mat(0x5a4a78);sk=s.mat(0xc89870);C=[s.metal(0xe8b860),s.metal(0xc0c8e0),s.metal(0xd88a60)];t=P.t
  with flo(s,P,7,1.6,.6):
    b=bip(s,P,leg=9,tor=15,sw=8.4,lt=2.2,style='smash',al=17,hunch=.16);tors(b,'pear',c,None,CL);arms(b,'tube',sk);s.g('ls');s.cone(b.T((0,1,0)),A(sin(t),-3,-6),6.4,.6,s.mat(0x5a4a78,sss=.6),k=1,**CL);strip(s,b.T((0,8,6.4)),P,15,4.4,s.mat(0x8a5a38),1.6)
    s.g('rg');[s.tor(b.T((0,3+i*3.6,0)),11.4-i*1.2+(1.6*P.w),.95,C[i],R=rx(.16*sin(t+i))@rz(.2*cos(t+i)),fl=.6) for i in range(3)]
    with b.head(1.1):H(s,P,'face',sk,None,0xe09030,brow=0xf0f0f0,mo=0);s.g('bd');[s.bez((x,1.6,3.4),(x*1.5,-3,5),(x*1.1,-8+abs(x),4),1.5,.3,s.mat(0xf0f0f0),k=.7) for x in(-3,-1.5,0,1.5,3)];s.tor((0,6.8,0),4.6,1,s.mat(0xe06050),**CL);[s.tor((x*1.8,4.2,4.3),1.5,.4,C[0],R=rx(pi/2)) for x in(-1,1)]
    h=A(*b.hL);s.g('hr');s.tor(h+A(0,4.4,0),4.4,.9,C[1],R=rx(pi/2)@rz(.2));tool(s,'hammer',b.hR,b.dR,C[2],k=.7)
@d('space_06','双眼望遠の魔女ノクテ','遠くの星を見ていると言うが、見ているのはあなたの家。',62,0xb090ff,'ranged','狙い見:b11;星図めくり:B12,1;星おとし:t1.4,2',fly=1)
def _(s,P):
  n=NIGHT(s,0x3a2c78,0xf0e090);k=s.mat(0x241c48);sk=s.mat(0xd8c8f0);g=s.metal(BRASS);b_=s.mat(0xf09040)
  with flo(s,P,9,2,.7):
    s.g('d');s.cone((0,7,0),(0,-7,-3),3.4,8.4,n,k=1,o=.8,**CL);s.el((0,8,0),(4.6,4,3.6),n,k=1);h=A(1,13+2*P.w,9+2*P.a);[s.bez((x*4,9,0),(x*8,7,4),h+A(x*2,-1,-1),1.4,1.1,n) for x in(-1,1)];[s.el(h+A(x*2,-1,0),1.2,sk) for x in(-1,1)]
    with hd(s,(0,10,0),P,.98):H(s,P,'face',sk,None,0x9060ff,fem=1);hairs(s,P,b_,13,9,1.4,4,.5);s.g('ht');s.cone((0,8,0),(0,8.8,0),9,8.4,k,o=.3);s.cone((0,8.4,0),(2,17,-2),4.4,1.6,k,k=1,**CL);s.cone((2,17,-2),(6,19,-5),1.6,.2,k,k=1);s.tor((0,9.2,0),4.4,.8,g);s.el((0,9.4,4.6),1.2,s.glow(ST));s.g('tl');v=n_(A(0,.12*P.w,1));[(s.cap(A(x*1.9,4.2,4),A(x*1.9,4.2,4)+v*4,1.5,1.7,g),s.cap(A(x*1.9,4.2,4)+v*4,A(x*1.9,4.2,4)+v*(11+2*P.a),1.8,2.1,k),s.tor(A(x*1.9,4.2,4)+v*(11+2*P.a),2.1,.5,g,R=basis(v)),s.el(A(x*1.9,4.2,4)+v*(10.8+2*P.a),1.8,s.mat(0x90c0ff,spec=2,emi=.3))) for x in(-1,1)]
@d('space_07','流れ星の終着駅長','願いごとの荷物をさばく駅長。未配達が山ほどある。',70,0xffc060,'ranged','出発進行:d9,1.8;切符ばさみ:c2.4,2+s3,.3;到着ベル:v3;願いの荷くずれ:l3',fly=1)
def _(s,P):
  c=s.mat(0x24306a);g=s.metal(GOLD);r=s.mat(0xd84050);y=s.mat(0xffe480,emi=.5,hi=0xffffff);k=s.mat(0x1c1c2c)
  with flo(s,P,6,1.8,.6):
    b=bip(s,P,leg=12,tor=14,sw=7,lt=1.8,style='throw',al=15,hunch=.02);legs(b,'boot',c,k);tors(b,'coat',c,g);arms(b,'tube',c,s.mat(0xffffff))
    with b.torso():[s.cone((x*7.4,14,0),(x*7.4,15.6,0),2.8,3,g,o=.3) for x in(-1,1)];s.g('ch');s.bez((-3,9,5.6),(0,6,7),(4,9,5),.35,.35,g)
    with b.head(1.05):H(s,P,'star',y,None,0x302060,eye='dot');s.g('ms');[s.bez((x*.2,3.6,3),(x*2,3.8,3.6),(x*3.4,2.4,2.6),.7,.15,k) for x in(-1,1)];s.g('cp');s.cone((0,9,0),(0,11.4,0),3.8,4.8,c,o=.4);s.cone((0,9,1.6),(0,8.6,4),3.6,3.6,k,o=.2);s.tor((0,9.4,0),3.9,.5,r);s.el((0,10.4,4.2),(1,1,.5),g)
    s.g('lp');h=A(*b.hR);lamp(s,h-A(0,4.4,-1),2.2,k,0x60ff90);s.g('fl');h2=A(*b.hL);s.cap(h2-A(0,2,0),h2+A(0,7,1),.5,.5,s.mat(WOOD));s.tri(h2+A(0,7,1),h2+A(0,2.4,.4),h2+A(-7+sin(P.t),5,3),r,th=.5,**CL)
    s.g('tl');[s.bez(b.T((x*3,6,-5)),b.T((x*6,8+sin(P.t+x),-13)),b.T((x*5+sin(P.t),13,-21)),2,.2,y) for x in(-1,0,1)]
@d('space_08','星雲を煮る錬金王','鍋の中には生まれたての銀河。味見をすると百年たつ。',82,0xe080ff,'ranged','銀河よそい:l3!curse;超新星あく取り:B20,1;煮こぼれ:p4,burn;賢者の匙:c3.6,2.4;百年の味見:H',fly=1)
def _(s,P):
  n=NIGHT(s,0x4a1c68,0xffd0ff);g=s.metal(GOLD);v=s.mat(0xe070ff,emi=.6,hi=0xffffff);b_=s.mat(0x60c0ff,emi=.6);sk=s.mat(0xb0a0d8);w=s.mat(0xf0e8ff);t=P.t
  with flo(s,P,9,1.6,.5):
    s.g('d');s.cone((0,14,-4),(0,-7,-6),4,11,n,k=1,o=1,**CL);s.el((0,15,-4),(7,4.6,5),n,k=1);[s.cone((x*5,17,-4),(x*12,21,-5),3.4,1,n,**CL) for x in(-1,1)]
    s.g('ct');s.el((0,0,8),(9.4,8,9),s.metal(0x4a4668),k=1);s.tor((0,6,8),8.4,1.2,g);[s.tor((x*9.6,3,8),1.9,.6,g,R=ry(pi/2)@rx(pi/2)) for x in(-1,1)];s.el((0,6,8),(8,1.2,8),s.mat(0x24104a));s.g('gx')
    for i in range(16):a=i*.52+t*.6;r=1+i*.42;[s.el((sin(a+q)*r,7+.3*sin(i),8+cos(a+q)*r),1.2-.03*i,(v,b_)[q>0]) for q in(0,pi)]
    s.el((0,7.6,8),1.9,s.glow(0xffffff));[(s.g('sm%d'%i),s.el((sin(t+i*2)*4,11+i*3.4,8+cos(t+i)*2),1.9-i*.4,(v,b_,v)[i],sss=0) if 0 else s.el((sin(t+i*2)*4,11+i*3.4,8+cos(t+i)*2),1.9-i*.4,(v,b_,v)[i])) for i in range(3)]
    for x in(-1,1):e=A(x*(9-4*P.a),13+7*P.w*(x>0),6+7*P.a*(x>0));s.g('a%d'%x);s.bez((x*6,16,-4),(x*13,12,0),e,2.4,1.9,n,**CL);s.el(e,1.6,sk)
    h=A(9-4*P.a,13+7*P.w,6+7*P.a);tool(s,'ladle',h,(-.3,-.9+1.2*P.w,.4+.5*P.a),g,k=.9,L_=11)
    with hd(s,(0,18.4,-3.6),P,1.15):H(s,P,'face',sk,None,0xff60ff,brow=0xf0e8ff,mo=0);s.g('bd');[s.bez((x,1.4,3.4),(x*1.5,-4,5),(x*.9,-10+abs(x)*1.3,4),1.7,.3,w,k=.8) for x in(-3,-1.5,0,1.5,3)];hairs(s,P,w,9,8,1.2,0);cap_(s,'crown',g,v,8)
@d('space_09','くらげ座の案内係','ゆらゆら光って方角を示す。だいたい間違っている。',58,0x80f0e0,'ranged','方角びかり:x4;足もとの星:p2,shock;ゆらぎ波:v2',fly=1)
def _(s,P):
  # くらげ型ではなく、傘を持たない「星座の線」で出来た案内人形
  l=s.mat(0x90ffe8,emi=.6);st=s.glow(ST);n=s.mat(0x14304a,sss=.4);t=P.t
  with flo(s,P,15,2.2):
    J={'h':(0,13,2),'n':(0,8,0),'a':(-9,9+sin(t)*1.4,3),'b':(-15,14+sin(t+1)*2+3*P.w,5+7*P.a),'c':(9,9+cos(t)*1.4,3),'d':(15,5+cos(t+1)*2+7*P.w,6+8*P.a),'p':(0,0,0),'q':(-6,-7,1+sin(t)),'r':(-4,-14,-3+sin(t)*2),'u':(6,-7,1-sin(t)),'v':(5,-14,-3-sin(t)*2)};s.g('l');[s.cap(J[a],J[b],.42,.42,l) for a,b in('hn','na','ab','nc','cd','np','pq','qr','pu','uv','qu','ap','cp')];s.g('n');s.el((0,4,-1),(5,6,2),n);[(s.push(p,ry(.4),.32 if k!='h' else .2),s.g('s'+k),[s.cone((0,0,0),(sin(a)*6,cos(a)*6,0),2.6,.4,st) for a,_,_ in ring(5)],s.pop()) for k,p in J.items()]
    with hd(s,(0,11,1),P,.9):s.g('h');s.el((0,4,0),(5,5,4.6),n,k=1);s.tor((0,4,0),5.2,.5,l,R=rx(pi/2));eyes(s,1.9,4.6,4.2,1.4,0x80ffe0,'big');s.g('ar');s.cone((0,9,0),(0,15,0),2.4,.1,s.mat(0xff6070,emi=.4));s.cap((0,9,0),(0,5,0),.5,.5,l)
@d('space_10','静かの海のうさぎ兵','月で餅をついていた。いまは侵入者をついている。',64,0xf0f0ff,'ranged','杵うち:r3.6+a2;月の餅:l2!slow;うさぎ跳び:j1.8;月面砲:s1',fly=1)
def _(s,P):
  w=s.mat(0xf4f4fa);i=s.metal(0xb8c0d8);r=s.mat(0xe06070);gl=s.mat(0xa0d8ff,spec=2,gloss=60,sss=.9);b=None
  with flo(s,P,3,1.4,.5):
    b=bip(s,P,leg=9,tor=13,sw=7.4,lt=2.3,style='smash',al=14,hunch=.1);legs(b,'boot',w,i);tors(b,'pear',w,None,dict(CL,amp=.8));arms(b,'tube',w,i)
    with b.torso():s.g('p');s.box((0,8,6.4),(3.4,2.4,1),i,o=.3);[s.el((x*1.8,8,7.4),.7,s.glow(c)) for x,c in((-1,0xff6060),(0,0x60ff90),(1,0x60a0ff))];s.box((0,8,-7),(5,6,3),i,o=1)
    with b.head(1.2):s.g('h');s.el((0,3.8,0),(3.8,3.6,3.8),w,k=1);cap_(s,'long',w,r,6.6);eyes(s,1.8,4.2,3.3,1.1,0xe03050,'big');s.el((0,2.8,3.8),.6,r);s.g('hm');s.tor((0,.6,0),4.8,1,i);s.tor((0,4,0),5.6,.45,gl,R=rx(pi/2));s.tor((0,4,0),5.6,.45,gl,R=rz(pi/2))
    s.g('kn')
    with W(s,b.hR,b.dR):s.cap((0,-5,0),(0,13,0),.9,.9,s.mat(WOOD));s.cone((0,14,-5.6),(0,14,5.6),2.8,2.8,s.mat(0xd8b080),o=.6);[s.tor((0,14,z*4),2.9,.5,i,R=rx(pi/2)) for z in(-1,1)]
@d('space_11','ブラックホールの喫茶店主','注文も客もすべて吸い込む。会計だけは吐き出す。',76,0xa060ff,'ranged','すいこみカップ:q9;事象の地平線:a3.4!curse;重力ラテ:p3,slow;お会計:s6,.24;閉店:B20,2',fly=1)
def _(s,P):
  k=s.mat(0x08060f,spec=0);v=s.mat(0xb060ff,emi=.7,hi=0xffffff);o_=s.mat(0xffa040,emi=.8,hi=0xffffff);w=s.mat(0xf4ecf0);c=s.mat(0x3a2434);r=s.mat(0xd04060);t=P.t
  with flo(s,P,9,1.6,.6):
    b=bip(s,P,leg=8,tor=13,sw=6.8,lt=1.6,style='cast',al=16,hunch=.02);tors(b,'coat',c,s.metal(GOLD));arms(b,'sleeve',w,c);s.g('ls');s.cone(b.T((0,1,0)),A(sin(t)*2,-6,-4),6,.4,c,k=1,**CL)
    with b.torso():s.g('ap');s.el((0,6,2),(5.8,7,4.6),w,**CL);[s.tri((0,14,5.6),(x*3.4,15.6,5.6),(x*3.4,12.4,5.6),r,th=.8) for x in(-1,1)]
    with b.head(1.25):s.push((0,5,0),ry(.0));s.g('bh');s.el((0,0,0),5,k);s.push((0,0,0),rx(.35)@rz(.2));s.g('dk');[s.tor((0,0,0),q,.75,m,fl=.4) for q,m in((7,o_),(8.7,v),(10.4,s.mat(0x6a40c0,emi=.5)))];s.pop();s.tor((0,0,-.4),5.6,.6,o_,R=rx(pi/2));eyes(s,1.8,.6,4.6,1,0xffe0a0,'mad',.2);s.pop();[s.el((sin(t+i*1.3)*(10+i%3),5+sin(t*.7+i)*3,cos(t+i*1.3)*(9+i%3)),.7,v) for i in range(7)]
    h=A(*b.hR);s.g('cu');s.push(h+A(0,2,2),rx(.3*P.a));s.cone((0,0,0),(0,.6,0),3.6,4.4,w,o=.2);s.cone((0,.8,0),(0,4.6,0),2,3.2,w,o=.5);s.tor((3.4,2.8,0),1.4,.45,w,R=rx(pi/2));s.el((0,4.6,0),(2.8,.6,2.8),k);s.tor((0,4.8,0),1.6,.4,v);s.pop()
@d('space_12','こぼれ星の子','落ちてきたばかり。まだ熱い。',40,0xffe880,'swarm','ちかちか体当たり:d4,1.2')
def _(s,P):
  y=s.mat(0xffe070,emi=.45,hi=0xffffff);k=s.mat(0x8a4a30);t=ph(P)
  with hop(s,P,0,5):
    s.push((0,9,0),ry(.36)@rz(.14*sin(t)));s.g('b');[s.cone((0,0,0),(sin(a+pi)*9.4 if 0 else sin(a)*9.4,cos(a)*9.4,(3*P.a if i in(1,4) else 0)),5,1.3,y,k=1.4,o=.4) for i,(a,_,_) in enumerate(ring(5))];s.el((0,0,0),(5.4,5.2,3.8),y,k=1);eyes(s,1.9,1,3.4,1.4,0,'dot',.1);mouth(s,-2,3.6,1.6,P,0);[s.el((x*3.4,-.8,3),(1,.6,.4),s.mat(0xff9070)) for x in(-1,1)];s.pop();s.g('sm');[s.el((sin(P.t+i*2)*2,19+i*2.4,-2),1.2-i*.3,s.mat(0xd8d0e0,sss=.8)) for i in range(3)]
@d('space_13','無重力まんじゅう蟹','甲羅が宇宙食の缶。開けると中身が浮かぶ。',46,0x90e0a0,'swarm','缶ぶたカッター:s1!bleed;横すべり:d5,1.4')
def _(s,P):
  i=s.metal(0xc8d0dc);g=s.mat(0x40a868);w=s.mat(0xffffff);r=s.mat(0xe06050)
  with walk(s,P,6,10,5,r,None,1,'claw',lean=.6):
    s.g('c');s.cone((0,-1,0),(0,8,0),6.6,6.6,i,o=.4);s.cone((0,1,0),(0,6,0),6.8,6.8,g,o=.1);[s.tor((0,y,0),6.6,.6,i) for y in(-1,8)];s.g('lid');s.push((0,8.4,-6),rx(-.9-.4*P.w));s.cone((0,0,6),(0,.5,6),6.2,6.2,i,o=.1);s.tor((0,1,9),1.1,.35,i);s.pop();s.g('in');[s.el((sin(P.t+j*2)*2.6,10+j*1.6+sin(P.t+j),cos(P.t+j*2)*2.6),1.6-.2*j,s.mat(0xf0d8a8)) for j in range(3)];s.push((0,0,0),ry(.36));s.box((0,3.6,6.8),(3.4,1.9,.4),w,o=.2);eyes(s,1.6,3.8,7,1,0,'dot',.1);s.pop()
    for x in(-1,1):e=A(x*9,3+5*P.w,9+4*P.a);s.g('a%d'%x);s.cap((x*5.6,2,3),e,1,1.2,r);[s.bez(e,e+A(q*2.4,.6,2),e+A(q*.5,.6,5),1.4,.2,r) for q in(-1,1)]
@d('space_14','プリズム三角坊','光を七つに分けて歩く。機嫌も七色。',44,0xffffff,'swarm','七色びーむ:b6;角つつき:r2')
def _(s,P):
  g=s.mat(0xd8f0ff,spec=2,gloss=60,sss=.9);C=[0xff5050,0xffa040,0xffe850,0x60e070,0x50b0ff,0x8070ff]
  with hop(s,P,0,5):
    s.push((0,1,0),ry(.36)@rz(.08*sin(ph(P))));s.g('b');s.tri((-8,0,3.6),(8,0,3.6),(0,14,3.6),g,th=.9);s.tri((-8,0,-3.6),(8,0,-3.6),(0,14,-3.6),g,th=.9);s.tri((-8,0,0),(8,0,0),(0,14,0),g,th=3.4);eyes(s,1.9,5.4,4.2,1.3,0x4060c0,'big',.1);mouth(s,2.6,4.2,1.8,P,3);s.g('ry');[s.bez((6,6,0),(9,6.4-i*.9,1),(14,9-i*2.6+sin(P.t)*.6,2),.7,.7,s.mat(c,emi=.6)) for i,c in enumerate(C)];s.cap((-13,8,-1),(-5,7,0),.5,.5,s.glow(0xffffff));[s.el((x*3.6,-.4,3),(1.6,1,2),g) for x in(-1,1)];s.pop()
@d('space_15','宇宙遊泳の忘れ物','命綱の切れた手袋、くつ、水筒が連れだっている。',54,0xe0e8f0,'ranged','工具ばらまき:s5,.3;命綱しばり:q5;酸素もれ:w5',fly=1)
def _(s,P):
  w=s.mat(0xf0f2f8);i=s.metal(0xa8b0c4);o=s.mat(0xf08a40);bl=s.mat(0x4a80d0);t=P.t;L=[A(0,14+sin(t),2+4*P.a),A(-9,8+sin(t+1)*1.4,3),A(10,9+sin(t+2)*1.4+4*P.w,5+7*P.a),A(-5,-1+sin(t+3)*1.4,-2),A(6,-2+sin(t+4)*1.4,0)]
  with flo(s,P,12,1.2):
    s.g('ln');[s.bez(L[a],(L[a]+L[b])/2+A(sin(t+a)*2,-3,-2),L[b],.45,.45,o) for a,b in((0,1),(0,2),(1,3),(2,4),(3,4))]
    with s.push(L[0],ry(.38)@rz(.12*sin(t))):s.g('hm');s.el((0,0,0),(6.4,6,6),w,k=1);s.el((0,0,3.2),(5,4.2,3.8),s.mat(0x1c2448,spec=2,gloss=60));eyes(s,2,.4,6.4,1.2,0xffc040);s.tor((0,-5,0),4.4,1,i);[s.el((x*6,0,0),(1.2,2,2),i) for x in(-1,1)];s.pop()
    s.push(L[2],rx(.8*P.a)@rz(-.3));s.g('gl');s.box((0,0,0),(2.6,2.8,1.7),w,o=1);[s.cap((j*1.4,2.4,0),(j*1.9,5.6,.6),.8,.7,w) for j in(-1.4,-.5,.5,1.4)];s.cap((2.6,0,0),(4.8,1.6,.6),.9,.7,w);s.tor((0,-3,0),2.3,.8,o);s.pop()
    s.push(L[1],rz(.4)@rx(.3));s.g('bt');s.cap((0,3,-1),(0,-1,-1),2.4,2.4,w);s.el((0,-2,1.4),(2.6,1.9,4),w);s.box((0,-3.8,1.4),(2.7,.6,4),i,o=.4);s.tor((0,3,-1),2.4,.7,bl);s.pop()
    s.push(L[3],rz(-.5));s.g('bo');s.cap((0,-2,0),(0,2,0),2.3,2.3,bl);s.cone((0,4,0),(0,6,0),1.3,1.1,i);s.pop();s.push(L[4],rz(.9+t*.1));s.g('wr');s.cap((0,-4,0),(0,4,0),.8,.8,i);s.tor((0,5.4,0),1.9,.7,i,R=rx(pi/2));s.pop()
@d('space_16','電波塔のつばめ巣','電波に乗って届いた歌が、巣の中で卵をかえした。',66,0xff9090,'ranged','混信ノイズ:B14,2!shock;電波ジャック:h2;ひなの大合唱:v3;アンテナ突き:r4.4',fly=1)
def _(s,P):
  r=s.mat(0xe04848);w=s.mat(0xf4f0f0);n=s.mat(0x9a7a4a);k=s.mat(0x2c3458);b=s.mat(0xf8c040);t=P.t
  with flo(s,P,6,1.4,.7):
    s.push((0,0,0),ry(.3)@rz(.06*sin(t)));s.g('t');[s.cap((x*7*(1-u*.8),u*26-4,z*7*(1-u*.8)),(x*7*(1-(u+.25)*.8),(u+.25)*26-4,z*7*(1-(u+.25)*.8)),.8,.7,(r,w)[int(u*4)%2]) for x in(-1,1) for z in(-1,1) for u in(0,.25,.5,.75)];[s.cap((x*7*(1-u*.8),u*26-4,q*7*(1-u*.8)),(-x*7*(1-(u+.25)*.8),(u+.25)*26-4,q*7*(1-(u+.25)*.8)),.4,.4,w) for x in(-1,1) for q in(-1,1) for u in(0,.25,.5)];s.cap((0,22,0),(0,33,0),.5,.3,r);s.el((0,33.4,0),1.4,s.glow(0xff5050));[s.tor((0,33.4,0),3+i*2.4+sin(t)*.6,.35,s.mat(0xff9090,emi=.6),R=rx(pi/2)) for i in range(2)]
    s.g('ne');s.el((0,18,0),(7.6,3,7.6),n,k=1,disp=FUR,amp=1.4,f=.9);s.el((0,20,0),(5.8,2,5.8),s.mat(0x4a3420))
    for i,(x,z) in enumerate(((-3.4,2.4),(3,3.4),(0,-2.4))):s.push((x,21+sin(t*2+i)*.8,z),ry(x*.1),.75);s.g('c%d'%i);s.el((0,2,0),(3,3.4,3),k,k=1);s.el((0,1,1.6),(2.2,2.2,2),w,k=.4);[s.push((0,2.4,2.4),rx(q*(.3+.5*abs(sin(t*2+i))))) and 0 or (s.cone((0,0,0),(0,0,3),1.5,.2,b),s.pop()) for q in(-1,1)];eyes(s,1.6,3.6,2.2,.8,0,'dot');s.pop()
    s.push((0,6,5.4),I3);eyes(s,2.4,0,1,1.7,0xffe060,'mad',.1);s.pop();s.pop()
@d('space_17','銀河ピアノの幽鍵盤','弾き手のいない鍵盤が、星座の楽譜をめくる。',80,0xb0b0ff,'ranged','和音おとし:t1.4,4;アルペジオ星:B18,3,s;白鍵なぎ:c4.6,2.4;黒鍵の雨:R9,1;無音の間:p4,curse',fly=1)
def _(s,P):
  n=NIGHT(s,0x20204a);w=s.mat(0xf8f4f0,spec=1);k=s.mat(0x1c1c28,spec=1.2);g=s.metal(GOLD);t=P.t;p=[]
  with flo(s,P,15,1.6,.8):
    for i in range(18):u=(i-8.5)/8.5;x=u*19;y=5*sin(u*3+t)+u*u*3+2;z=6-u*u*12+3*P.a*(1-abs(u));p.append(A(x,y,z));d_=.9*max(0,sin(t*2+i*1.4))+(2.4*P.a if i%3==0 else 0);s.push((x,y-d_,z),ry(-u*.9)@rx(.12*d_));s.g('w%d'%(i%2));s.box((0,0,2),(1,1,5),w,o=.2);s.pop();(i%7 not in(2,6)) and (s.push((x+1,y+1.2-d_*.4,z-1),ry(-u*.9)),s.g('k%d'%(i%2)),s.box((0,0,1),(.6,.8,3),k,o=.2),s.pop())
    s.g('bd');[s.cap(p[i]-A(0,1.4,3),p[i+1]-A(0,1.4,3),1.9,1.9,n) for i in range(17)];[s.el(p[i]-A(0,1.4,3),2.8,g) for i in(0,17)]
    s.g('sh');s.push((0,13,-3),rx(-.2)@ry(.2));s.box((0,0,0),(7.4,4.6,.4),n,o=.2);[s.cap((-6.4,-2.4+j*1.3,.6),(6.4,-2.4+j*1.3,.6),.16,.16,s.mat(0xa0a0e0)) for j in range(5)];[s.el((-5+j*2.4,-1.6+(j*7%5)*.9,.9),.9,s.glow(ST)) for j in range(5)];s.pop();s.g('g');s.el((0,8,-4),(4.6,5,3.4),n,k=1);eyes(s,1.8,8.6,-1,1.2,0xb0b0ff,'sad');[(s.g('h%d'%x),s.bez((x*4,8,-4),(x*10,12+3*P.w,-1),(x*8,6+6*P.w-3*P.a,7),1.5,1.2,s.mat(0xd8d8ff,sss=1.)),[s.cap((x*8,6+6*P.w-3*P.a,7),(x*8+j*1.3,3.4+6*P.w-3*P.a,9),.55,.35,s.mat(0xd8d8ff,sss=1.)) for j in(-1,0,1)]) for x in(-1,1)]
@d('space_18','軌道エレベーターの車掌','上へまいります、しか言わない。止まる階はない。',84,0x80a0ff,'melee','扉ばさみ:c3,2.8;急上昇:j3;満員です:q8;緊急停止:v4!shock')
def _(s,P):
  i=s.metal(0x8a98b8);d2=s.mat(0x24305a);g=s.metal(GOLD);l=s.glow(0xffe8a0);r=s.mat(0xd84858);o=.06*P.br+.55*P.w-.1*P.a
  with walk(s,P,4,8,6,i,g,2,'pipe',R0=7,o=pi/4,lean=.6):
    s.push((0,0,0),ry(.24));s.g('b');s.box((0,15,-1),(10,15.6,7),i,o=1.2);s.box((0,14,6),(8,12.6,1),s.mat(0xf4ecd0,emi=.35),o=.2)
    s.g('in');s.box((0,10,5.6),(3.4,7,1.6),d2,o=1);s.el((0,19.4,5.8),(2.9,3.2,2),s.mat(0xe8c8b0));s.cone((0,21.4,5.8),(0,24.4,5.8),2.7,3.2,d2,o=.3);s.box((0,21.6,8),(2.4,.4,1),s.mat(DARK),o=.2);eyes(s,1.1,19.4,7.6,.6,0xff4040,'glow',.1);s.box((0,17.6,7.6),(.9,.25+P.j*.7,.3),s.mat(0x5a1c20),o=.1)
    for x in(-1,1):s.g('d%d'%x);s.box((x*(5.6+3*o),14,7.6),(2.6,12.4,.7),d2,o=.3);s.box((x*(5.6+3*o)-x*2.2,14,8.4),(.4,3,.4),g,o=.1)
    s.g('dl');s.tor((0,29.4,6.4),3.4,.5,g,R=rx(pi/2));s.el((0,29.4,6),(3,3,.7),s.mat(0xf8f0d8));s.cap((0,28.4,6.8),(sin(P.t+P.a*2)*2.6,28.4+abs(cos(P.t+P.a*2))*2.6,6.8),.35,.2,r);[s.el((8.8,12+j*2.4,7),.8,(l,r)[j==1]) for j in range(3)];s.g('cb');[s.cap((x*2,30,-1),(x*1,44,-1),.6,.5,i) for x in(-1,1)];gear(s,(0,34,-1),4,g,P.t+P.a*3,rx(pi/2),8);s.pop()
@d('space_19','かに星雲の宇宙漁船','網にかかったのは星だった。はさみで値札をつける。',88,0xff9070,'melee','底引き網:q9!slow;はさみ錨:c4,2.6!bleed;大漁旗:S30;船首つき:d10,2.4;星の水揚げ:t2,4')
def _(s,P):
  h_=s.mat(0xd8483c,spec=.8);w=s.mat(0xf4f0e8);bl=s.mat(0x2c4a8a);g=s.metal(GOLD);wd=s.mat(0x8a5a38,pat=LINES,pf=.4,pa=.5,pc=0x5a3620);y=s.glow(ST)
  with walk(s,P,6,17,9,h_,w,1.7,'claw',up=.7,lean=.6):
    s.g('hl')
    for i in range(9):u=i/8;z=-13+u*30;r=7.4*(1-max(0,u-.45)**2*2.6);s.el((0,-1+max(0,u-.6)*12,z),(r,4.6+u,3.4),wd,k=1)
    s.box((0,3.4,-1),(7.4,.8,11),h_,o=.4);s.cap((0,6,15),(0,9,23),1.6,.6,wd);s.g('cb');s.box((0,8.4,-6),(5,4.4,5),w,o=.5);s.box((0,9.4,-.8),(3.8,1.6,.5),s.mat(0x90d0ff,spec=2),o=.2);s.box((0,13.4,-6),(5.8,.8,5.8),bl,o=.3);s.cone((0,13,-9),(0,18,-9),1.6,1.6,h_);s.g('ms');s.cap((0,13,-4),(0,31,-4),.8,.6,wd);f=sin(P.t);s.tri((0,30,-4),(0,21,-4),(f*2,28,-18),s.mat(0xf4c040),th=.5,**CL);s.tri((0,21,-4),(f*2,28,-18),(f*2,21,-17),s.mat(0xe04858),th=.5,**CL)
    s.g('nt');[s.bez((x*7,3,-3),(x*12,-1+sin(P.t+z),z),(x*9,-6,z*1.2),.3,.3,w) for x in(-1,) for z in(-8,-4,0,4)];s.el((-9,-2,-3),(3.4,4.4,5),s.mat(0xc8c0a0,sss=.6),disp=PLATE,amp=.5,f=.8);[s.el((-10+j,-1+j*1.4,-4+j*2),1.3,y) for j in range(3)];s.push((0,3,12),ry(.35));[s.cap((x*3,2,0),(x*3.6,6,1.4),.8,.7,h_) for x in(-1,1)];eyes(s,3.6,6.8,1.6,1.7,0x203060,'big',.2);s.pop()
    for x in(-1,1):e=A(x*14,4+7*P.w,16+7*P.a);s.g('c%d'%x);s.cap((x*6,1,8),A(x*14,3+3*P.w,8),2,2,h_);s.cap(A(x*14,3+3*P.w,8),e,2,2.4,h_);[s.bez(e,e+A(q*4.6,1,4),e+A(q*(.8+1.6*P.w),1,11),2.8,.3,h_,bul=.5) for q in(-1,1)]
@d('space_20','恒星採掘の古竜重機','星を掘る機械に、掘り出された竜の骨が宿った。',96,0xffa050,'melee','採掘ドリル牙:r5.4!bleed;恒星炉ブレス:b12!burn;尾のバケット:c4.6,3.4;踏み固め:v5;爆破掘削:t2.4,4')
def _(s,P):
  y=s.mat(0xe8a030,spec=.8);i=s.metal(0x5a6278);b=s.mat(BONE);l=s.mat(0xff7a30,emi=.8,hi=0xffe090);k=s.mat(0x24242e);q=quad(s,P,L=23,H=17,ch=9,hp=8,w=8,lt=3,neck=(9,11),stride=6);M=(q.F+q.B)/2;s.g('b');s.box(M+A(0,0,-1),(7.4,6,13),y,o=1.2);[s.box(M+A(7.6,1,z),(.4,4,1),k,R=rx(.5),o=.1) for z in(-9,-4,1,6)];s.el(M+A(0,6,1),(5,3.4,6),l);[(s.g('r'),s.bez(M+A(0,10,z),M+A(x*9,9,z),M+A(x*8,2,z+1),1.1,.8,b)) for x in(-1,1) for z in(-7,-2,3,8)];[s.el(M+A(0,10.4,-10+j*3.4),1.9,b) for j in range(7)];[s.cone(M+A(x*4,5,-12),M+A(x*4,14,-14),1.7,1.9,i,o=.3) for x in(-1,1)]
  for j,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%j);s.box(lerp(h,kn,.5),(2.6,5,2.6),y,R=basis(n_(kn-h)),o=.7);s.el(kn,3.2,i);s.cap(kn,f+A(0,2,0),1.9,1.7,i);s.box(f+A(0,.6,1),(3.6,1.7,4.4),k,o=.8);[s.cone(f+A(j2*2.2,.4,4),f+A(j2*2.6,-.8,7.4),1.,.1,b) for j2 in(-1,0,1)]
  s.g('n');[s.el(lerp(q.F+A(0,6,2),q.hc+A(0,3,-3),u)+A(0,sin(u*pi)*2,0),(2.4,2.6,2.2),b) for u in(0,.25,.5,.75,1)];s.cap(q.F+A(3,2,3),q.hc+A(2,0,-2),.9,.8,i);s.cap(q.F+A(-3,2,3),q.hc+A(-2,0,-2),.9,.8,i)
  a=q.B+A(0,4,-6);t=sin(ph(P))*4;s.g('t');T=[a,a+A(t*.3,2,-7),a+A(t*.8,7,-12),a+A(t*1.2,13,-11)];[s.cap(T[j],T[j+1],1.7,1.5,(i,b)[j%2]) for j in range(3)];s.push(T[3],rx(-.6));s.box((0,2,2),(4.4,3,2.8),y,o=.5);s.box((0,4,2),(3.8,2,2.2),k,o=.3);[s.cone((x*1.6,4,4.4),(x*1.6,7.4,5),.8,.2,i) for x in(-2,-1,0,1,2)];s.pop()
  with q.head(1.55):s.g('h');s.el((0,4.4,-.6),(3.8,3.4,4),b,k=1);s.box((0,4,2.4),(3,2,2.4),b,o=.8,k=1);s.push((0,3.6,4),rz((P.t+P.a*4)));s.cone((0,0,0),(0,0,10),3.4,.15,i,disp=RIB,amp=.6,f=.6);[s.cone((sin(a_)*2.6,cos(a_)*2.6,1.6),(sin(a_)*3.8,cos(a_)*3.8,3.4),.6,.08,y) for a_,_,_ in ring(5)];s.pop();s.push((0,1.6,1),rx(P.j*.7));s.box((0,-.6,3.6),(2.6,.9,3.6),b,o=.5);s.pop();eyes(s,2.8,5.6,2.4,1.3,0,'hole');[s.el((x*2.7,5.6,2.2),.9,s.glow(0xffa040)) for x in(-1,1)];horn(s,b,'back',1.1,7,2.4)
@d('space_21','真空がえりの暗殺者','音のない場所で鍛えた刃は、振っても音がしない。',62,0x8090d0,'assassin','無音斬り:d8,1.2!bleed;真空溜め:q5;背後の宙:k2;三日月返し:c3.2,2')
def _(s,P):
  k=s.mat(0x24284a,spec=.6);v=s.mat(0x8090ff,emi=.5);i=s.metal(0x9aa4d0);b=bip(s,P,leg=15,tor=12,sw=6,lt=1.5,style='slash',al=15,hunch=.4);legs(b,'tube',k,i);tors(b,'vee',k);arms(b,'tube',k,i)
  with b.torso():s.g('ln');[s.cap((x*1.4,0,2.8),(x*3.6,12,3.6),.35,.35,v) for x in(-1,1)];s.el((0,7,4),1.3,s.glow(0xa0b0ff));s.box((0,8,-5),(2.8,5,1.8),i,o=.8);[strip(s,(x*2,13,-4),P,15,1.7,s.mat(0x4a50a0),-13,x*2,'s%d'%x) for x in(-1,1)]
  with b.head(1.03):s.g('h');s.el((0,4.4,0),(4,5,4.4),k,k=1);s.cone((0,5,-2),(0,7,-8),3,.6,k,k=1);s.box((0,4.6,3.8),(3.2,.6,.8),v,o=.2);s.cap((0,2.6,4),(0,1,3.6),.35,.35,v)
  for h,dv in((b.hR,b.dR),(b.hL,(-.4,-.3,-.9))):
    with W(s,h,dv):s.g('w%d'%int(h[0]));s.cap((0,-2.4,0),(0,1.4,0),.7,.7,i);s.bez((0,1.4,0),(0,9,-3),(0,17,1),1.4,.12,s.mat(0xb0c0ff,emi=.4,spec=1.4),bul=.7)
@d('space_22','日食を編む蜘蛛うた姫','太陽にかけた糸が一本でも切れると、朝が来ない。',72,0xffb060,'assassin','日食の糸:q7!curse;八つ影さし:r4.6+c3,2.6;金環の舞:B16,2;朝を隠す:k2.2')
def _(s,P):
  k=s.mat(0x2a1a38,spec=.8);g=s.metal(GOLD);r=s.mat(0xd8503c);sk=s.mat(0xe8c8b0);t=P.ph;y=(P.br*.4 if t is None else abs(sin(t)))+13-P.d*8;z=P.a*7-P.w*3
  for i in range(6):
    x=1 if i%2 else -1;j=i//2;an=(j-1)*.75;q=(t or 0)+j*2+(x>0)*pi;f=A(x*(15-abs(j-1)*2),max(0,cos(q))*2.6 if t is not None else 0,sin(an)*15+(sin(q)*3 if t is not None else 0));
    if j==2:f=f+A(0,9,2)*P.w+A(-x*7,2,9)*P.a
    h=A(x*3.4,y,z-3+j*2);kn=A(x*12,y+10-abs(j-1),z+sin(an)*8);s.g('l%d'%i);s.cap(h,kn,1.,.9,k);s.tor(kn,1.2,.4,g,R=basis(n_(f-kn)));s.cone(kn,f,.9,.1,g if j==2 else k)
  s.g('ab');s.el((0,y+3,z-9),(7,7,8),k,k=1);s.push((0,y+4,z-14),rx(.3));s.pop();s.el((0,y+9,z-10),(4.4,1.4,4.4),s.mat(0x0c0814));s.tor((0,y+9.6,z-10),4.6,.7,s.glow(0xffc050));[s.cone((sin(a)*5,y+9.4,z-10+cos(a)*5),(sin(a)*7.6,y+9.6+1*sin(P.t+a),z-10+cos(a)*7.6),.9,.1,s.glow(0xffa040)) for a,_,_ in ring(12)]
  s.push((0,y,z),rx(.2*P.a-.2*P.w));s.g('to');s.cone((0,-1,0),(0,8,1),4.4,3.4,r,k=1,**CL);s.el((0,9,1),(4.4,3,3.2),r,k=1);s.tor((0,3,.4),4.2,1.1,g)
  for x in(-1,1):e=A(x*(7-2*P.a),9+4*P.w,8+6*P.a);s.g('a%d'%x);s.bez((x*4,10,1),(x*8,6,3),e,1.4,1,r);s.cone(lerp((x*8,6,3),e,.2),e,1.4,2.8,r,**CL);s.el(e,1.1,sk);s.cap(e,A(0,10+4*P.w,10+6*P.a),.2,.2,s.glow(0xffe0a0))
  with hd(s,(0,10.4,1),P,1.):H(s,P,'face',sk,None,0xff8020,fem=1);hairs(s,P,k,16,9,1.2);s.g('su');s.tor((0,7,-4.6),7.4,.9,g,R=rx(pi/2));[s.cone((sin(a)*7.6,7+cos(a)*7.6,-4.6),(sin(a)*11,7+cos(a)*11,-4.6),.9,.1,g) for a in np.linspace(-1.9,1.9,9)]
  s.pop()
@d('space_23','暗黒物質の仕立て屋','見えない布で、見えない服を縫う。針だけは見える。',74,0xc070ff,'assassin','見えない布:p3,slow;待ち針の雨:R9,.9!bleed;裁ちばさみ:c3.6,2+c3.6,2;試着:k2.4;寸法どり:r5.8!curse')
def _(s,P):
  k=s.mat(0x140e28,spec=.8);v=s.mat(0xc070ff,emi=.5);w=s.mat(0xf0e8f8);g=s.metal(GOLD);i=s.metal(0xd8d0f0);b=bip(s,P,leg=17,tor=15,sw=7,lt=1.4,style='slash',al=18,hunch=.2);legs(b,'peg',k,v);tors(b,'coat',k,v)
  with b.torso():s.g('tm');s.bez((-5,15,1),(0,17,5),(5,15,1),.9,.9,s.mat(0xf0d050,pat=LINES,pf=.8,pa=.8,pc=0x402010));[strip(s,(x*4.6,14.6,3),P,12+x*2,1,s.mat(0xf0d050,pat=LINES,pf=.8,pa=.8,pc=0x402010),2,x,'m%d'%x) for x in(-1,1)];s.g('pc');s.el((-6,6,4),(2.6,2.4,2.4),s.mat(0xd84060),**CL);[s.cap((-6+sin(a)*1.4,8,4+cos(a)*1.4),(-6+sin(a)*3,11,4+cos(a)*3),.2,.2,i) for a,_,_ in ring(6)]
  arms(b,'stick',k,w,hand=w);q=P.t
  for x in(-1,1):a=b.T((x*6,9,-1));e=a+A(x*9,2+2*sin(q+x)+4*P.w,3);h=e+A(x*1,-5+3*P.w,7+4*P.a);s.g('x%d'%x);s.cap(a,e,.8,.7,k);s.cap(e,h,.7,.6,k);s.el(h,1.3,w);s.cap(h-A(0,4,0),h+A(0,8,2),.35,.08,i)
  s.g('cl');c=b.T((-13,6,3));[s.bez(c+A(j*2,8,0),c+A(j*3+sin(q+j),0,2),c+A(j*3.6+sin(q+j)*2,-11,1),1.6,1,s.mat(0x3a2070,pat=DOTS,pf=.4,pa=1,pc=0xd0a0ff),k=1.4) for j in(-1,0,1)]
  with b.head(1.05):s.g('h');s.el((0,4.4,0),(3.6,5.2,3.8),k,k=1);s.el((0,4.6,2.6),(2.9,4.2,1.7),w,k=.3);[s.el((x*1.3,5.4,4.1),(.9,.9,.4),k) for x in(-1,1)];[s.cap((x*1.3,5.4-.7,4.5),(x*1.3,5.4+.7,4.5),.18,.18,v) for x in(-1,1)];s.bez((-1.8,2.4,4),(0,1.4,4.6),(1.8,2.4,4),.3,.3,s.mat(0xd84060));cap_(s,'top',k,v,8.4)
  tool(s,'scis',b.hR,b.dR,i,g,k=1.05)
@d('space_24','隕石ころがしの羊飼い','隕石を群れにして放牧する。一頭も数えたことはない。',72,0xf0a060,'melee','隕石追い:t1.6,3;杖かえし:c3.4,2;群れの暴走:W;呼び笛:H')
def _(s,P):
  c=s.mat(0x6a4a7a);w=s.mat(0xe0d8f0);rk=s.mat(0x6a5a58,pat=VEIN,pf=.2,pa=1,pc=0xff8030);sk=s.mat(0x80a8a0);wd=s.mat(WOOD);b=bip(s,P,leg=13,tor=14,sw=7,lt=1.9,style='staff',al=15,hunch=.16);gown(b,c,None,9);tors(b,'coat',c,s.metal(GOLD));arms(b,'sleeve',c,sk);s.g('cl');s.el(b.T((0,13,0)),(8,3.4,6),w,k=1,**FU)
  with b.head(1.05):s.g('h');s.el((0,4.2,0),(3.8,4.8,4),sk,k=1);s.eye((0,5,3.2),1.8,0xffa040,(0,0,1),glow=0);[s.bez((x,1.4,3.4),(x*1.3,-2,4.4),(x*.8,-6,3.6),1.1,.2,w,k=.5) for x in(-1.6,0,1.6)];cap_(s,'wide',s.mat(0x9a8a5a),c,7.6)
  h=b.hR;s.g('sf');s.cap(h-A(0,h[1]-1,0),h+A(0,14,0),.9,.8,wd);s.bez(h+A(0,14,0),h+A(0,24,0),h+A(0,19,7),.8,.8,wd);s.bez(h+A(0,19,7),h+A(0,15,7),h+A(0,16,4),.8,.6,wd)
  for i,(x,z) in enumerate(((-11,6),(10,-7),(-8,-8))):yy=5+abs(sin((P.ph or P.t)*1+i*1.4))*4;s.push((x+(3*P.a if i==0 else 0),yy,z+9*P.a*(i==0)),ry(.4));s.g('m%d'%i);s.el((0,0,0),(5-i*.4,4.6-i*.4,5-i*.4),rk,k=1,**RK);eyes(s,1.5,.6,4.2-i*.4,.9,0xffe080);[s.tor((x2*4,1.6,0),1.4,.6,s.mat(0x4a4048),R=rz(pi/2)) for x2 in(-1,1)];s.pop()
@d('space_25','三日月あごの大食漢','月を半分たべたのはこの男。残り半分を探している。',80,0xf0e080,'melee','あご落とし:r4;ひとかじり:c3.2,3!bleed;食べかす隕石:l4;もたれかかり:j3;月のげっぷ:w8')
def _(s,P):
  m=s.mat(0xf0dc90,emi=.12);cr=s.mat(0xc8a860);c=s.mat(0x3a3a78);r=s.mat(0xd85060);sk=m;b=bip(s,P,leg=8,tor=16,sw=11,hip=5.4,lt=2.8,style='smash',al=18,hunch=.1);legs(b,'bell',c,s.mat(0x24243c));tors(b,'belly',c,s.mat(0xf4ecd8),CL);arms(b,'tube',m)
  with b.torso():s.g('su');[s.cap((x*5,6,10.4),(x*7,16,2),1.1,1.1,r) for x in(-1,1)];s.g('nk');s.tri((-6,17,5),(6,17,5),(0,8,12.4),s.mat(0xffffff),th=.8,**CL)
  with b.head(1.4):
    s.push((0,6,0),ry(.0));s.g('m');jw=P.j*2.6
    p=[A(0,cos(a)*8.4+(-jw if a>1.9 else 0),-3.4+sin(a)*3*0+(1-cos(a*1.0+.0))*0+[0,0][0]+ (abs(a-1.55)**2)*4.6) for a in np.linspace(-.0,3.1,11)];[s.cap(p[i],p[i+1],1+4.2*sin((i+.3)/10*pi),1+4.2*sin((i+1.3)/10*pi) if i<9 else .8,m,k=1) for i in range(10)];s.el((0,0,2.4),(3.4,1.4+jw*.8,2.4),s.mat(0x5a2030));[s.cone((x*1.5,2.4,4.4),(x*1.5,.2,4.8),.7,.1,s.mat(0xffffff)) for x in(-1,0,1)];eyes(s,2.8,4,2.6,1.2,0x403018,'mad',.3);[s.el(v,(1,1,1),cr) for v in((4.4,1,-1),(-4,-1,-2),(3.6,-3.4,-2))];s.cap((0,2.4,2.6),(0,1.6,5.4),1,1.1,m);s.pop();s.g('mo');s.cone((0,16,3),(0,19,0),2.6,3,c,o=.4)
  tool(s,'fork',b.hR,b.dR,s.metal(0xd8d8e8),s.metal(0xd8d8e8),k=1.1,L_=9);s.g('kn')
  with W(s,b.hL,(-.2,.8,.7)):s.cap((0,-3,0),(0,3,0),.8,.8,s.metal(GOLD));s.box((0,10,.4),(.4,7,1.7),s.metal(0xd8d8e8),o=.4)
@d('space_26','宇宙の端の番犬柱','ここから先は何もない、と書かれた柱。先に行こうとすると噛む。',94,0x9080ff,'melee','行き止まり:S34;果ての牙:r5.4+r5.4;無の足跡:p4,curse;三つ首の柵:c4.8,3.4;端っこ崩し:W;ここまで:B22,2')
def _(s,P):
  st=NIGHT(s,0x3a2c7a,0xffffff);g=s.metal(GOLD);v=s.mat(0xa080ff,emi=.6,hi=0xffffff);k=s.mat(0x181230)
  with walk(s,P,4,11,7,st,g,3,'ball',R0=7,o=pi/4,lean=.7):
    s.g('p');s.cone((0,0,-2),(0,26,-2),8,6,st,o=.8,disp=RIB,amp=.0);[s.tor((0,y,-2),r,1,g) for y,r in((1,8.4),(14,7.4),(26,6.6))];s.g('rn');s.push((0,0,-2),ry(.35));[s.box((0,4+j*2.6,7.6-j*.2),(3-(j%2)*1.2,.5,.6),v,o=.1) for j in range(3)];s.pop();s.g('or');s.el((0,33,-2),4.4,k);s.tor((0,33,-2),5.4,.6,v,R=rx(.5+P.t*.2));s.tor((0,33,-2),6.6,.5,g,R=rz(.5+P.t*.2))
    for i,(x,yy) in enumerate(((0,19),(-9,13),(9,14))):
      q=sin(P.t+i*2);e=A(x+q*.6,yy+2*P.w-3*P.a,9+q*.6+9*P.a-4*P.w);s.g('n%d'%i);s.bez((x*.3,yy-2,0),(x*.9,yy+4,2),e,3.6,2.8,st,k=1)
      with hd(s,e-A(0,2.4,0),P,1.15 if i==0 else .95,.35+x*.03):s.g('h%d'%i);s.el((0,3,0),(4,3.8,4),st,k=1);s.box((0,2,4.4),(2.2,1.6,3),st,o=.9,k=1);s.push((0,.6,1.6),rx(P.j*.7));s.box((0,-.6,3),(1.9,.8,2.8),k,o=.5);s.pop();[s.cone((x2*1.6,1.2,6.4),(x2*1.6,-1.2,6.8),.55,.06,s.mat(0xffffff)) for x2 in(-1,1)];eyes(s,2.2,4.4,3.4,1.1,0xd0c0ff,'mad');[s.cone((x2*2.4,5.4,-.4),(x2*3.6,11,-1),1.6,.15,st) for x2 in(-1,1)];s.g('cl%d'%i);s.tor((0,-.4,-1.6),3.9,.9,g,R=rx(.5))
@d('space_27','北極星をかつぐ旅商人','旅人が迷わないよう売り歩く、最後のひとつ。',84,0xfff0b0,'melee','星あかり:v4;荷下ろし:j3;方位棒:c3.8,2.2;北へ帰る:d10,2')
def _(s,P):
  c=s.mat(0x2c6a78,pat=CHECK,pf=.16,pa=.6,pc=0xe0c060);w=s.mat(0xe8dcc0);sk=s.mat(0xa87858);y=s.mat(0xffe880,emi=.65,hi=0xffffff);wd=s.mat(WOOD);b=bip(s,P,leg=11,tor=16,sw=9,hip=5,lt=2.5,style='staff',al=17,hunch=.42);legs(b,'boot',w,s.mat(0x5a3a28));tors(b,'coat',c,s.metal(GOLD));arms(b,'sleeve',c,sk)
  with b.torso():
    s.g('fr');[s.cap((x*6,0,-8),(x*6,22,-10),.9,.8,wd) for x in(-1,1)];[s.cap((-7,y_,-9),(7,y_,-9),.7,.7,wd) for y_ in(2,20)];s.g('ro');s.push((0,22,-11),ry(.3)@rz(P.t*.12+P.a*.6));[s.cone((0,0,0),(sin(a)*(15 if i%2==0 else 8),cos(a)*(15 if i%2==0 else 8),0),3.6,.2,y,k=.6) for i,(a,_,_) in enumerate(ring(8))];s.el((0,0,0),(4.4,4.4,3),s.glow(0xffffff));s.pop();[s.bez((x*8,8,2),(x*10,18,-6),(x*5,27,-9),.6,.6,s.mat(0xd84848)) for x in(-1,1)]
  with b.head(1.15):H(s,P,'face',sk,None,0xf0c040,brow=0x4a2c20);s.g('bd');[s.bez((x,1.4,3.4),(x*1.5,-2,5),(x*1.1,-6+abs(x),4),1.5,.3,s.mat(0x5a3424),k=.7) for x in(-3,-1.5,0,1.5,3)];cap_(s,'turb',w,y,7.6)
  h=b.hR;s.g('sf');s.cap(h-A(0,h[1]-1,0),h+A(0,15,0),1,.9,wd);s.push(h+A(0,16,0),ry(.4));s.tor((0,2,0),3,.6,s.metal(GOLD),R=rx(pi/2));s.cone((0,2,0),(0,5.4,0),1,.1,s.mat(0xe04040));s.cone((0,2,0),(0,-1.4,0),1,.1,w);s.pop()
@d('space_28','白鳥座の失速艦','羽根の形の帆で光を受ける船。もう五千年、墜落の途中。',98,0xd0e0ff,'melee','帆ばたき:c5,3.6;光子の卵:t2.4,5!burn;墜落コース:d11,3;首まげ砲:b13;救難信号:v5')
def _(s,P):
  w=s.mat(0xf0f4ff,spec=.9);i=s.metal(0x9aa8d0);g=s.metal(GOLD);l=s.glow(0x90d0ff);bl=s.mat(0x4a6ac0);t=P.t
  with hop(s,P,3,2.4,.8):
    s.push((0,0,0),rz(.06*sin(t)));s.g('h');s.el((0,8,-3),(8,6.4,14),w,k=2,**dict(PL,amp=.4));s.cone((0,9,-13),(0,14,-25),5,1,w,k=2);[s.box((x*7.6,8,z),(.8,1.2,1.2),l,o=.3) for x in(-1,1) for z in(-9,-5,-1,3)];s.tor((0,8,-3),8.6,.7,g,R=rx(pi/2));s.g('sk');[(s.bez((x*4,3,z),(x*9,1,z),(x*8,-2,z+2),1.3,1,i)) for x in(-1,1) for z in(-8,4)];s.g('en');[s.cone((x*5,8,-15),(x*5,8,-20),2.6,3.2,i,o=.4) for x in(-1,1)];[s.el((x*5,8,-19.6),2.4,s.glow(0xffb060)) for x in(-1,1)]
    for x in(-1,1):f=flap(P,.25,.35);wing(s,x,(x*6,11,-1),'feath',w,s.mat(0xb8c8f0),f,30,.85);s.g('ms%d'%x);s.cap((x*6,11,-1),(x*17,24+14*f,-2),.7,.4,g)
    N=A(0,30-6*P.a,15+9*P.a-5*P.w);s.g('n');s.bez((0,11,8),(0,17,20),(0,24-3*P.a,14+6*P.a),4,2.8,w,k=1.5);s.cap((0,24-3*P.a,14+6*P.a),N,2.8,2.6,w,k=1);[s.tor(lerp((0,24-3*P.a,14+6*P.a),N,u),2.9,.5,g,R=basis(n_(N-A(0,24-3*P.a,14+6*P.a)))) for u in(0,.8)]
    with hd(s,N-A(0,1.4,1),P,1.3,.35):s.g('hd');s.el((0,2.4,0),(3.2,3,4),w,k=1);s.cone((0,1.8,3),(0,.6,10.4),2,.5,g);s.el((0,3.6,4),(1.4,1.4,1.2),bl);s.box((0,5.4,-1),(2.2,1.6,2),i,o=.5);s.box((0,5.6,1),(1.8,.7,.4),l,o=.1);eyes(s,2.5,3,2.4,.9,0x60c0ff);s.cap((0,6.4,-1),(0,11,-2),.35,.25,g)
    s.pop()
@d('space_29','宇宙の卵をあたためる者','次の宇宙が孵るまで、いまの宇宙に立ちふさがる。',104,0xffc0f0,'melee','胎動:v5;銀河の羽衣:c5,3.4!curse;卵のまもり:S36;生まれない星々:R10,1.2;孵化の兆し:b13;宇宙の鼓動:B24,3,s')
def _(s,P):
  n=NIGHT(s,0x2c1c5c,0xffe0ff);g=s.metal(0xf0c868);eg=s.mat(0xfff0f8,emi=.25,spec=1.4,gloss=44,sss=.8,pat=VEIN,pf=.12,pa=1,pc=0xff80d0);v=s.mat(0xff90e0,emi=.6,hi=0xffffff);sk=s.mat(0xc8b8f0);t=P.t;b=bip(s,P,leg=12,tor=22,sw=11,hip=6,lt=2.6,style='hold',al=20,hunch=.06);gown(b,n,g,15,None,0,dict(CL,amp=1.),1);tors(b,'vee',n,None,CL)
  with b.torso():s.g('eg');k=1+.03*sin(t*2)+.06*P.w;s.el((0,8,9),(8*k,10.4*k,8*k),eg,k=1);s.g('gl');s.tor((0,8,9),9.6,.5,v,R=rx(1.1+.2*sin(t))@rz(.3));s.tor((0,8,9),10.6,.45,g,R=rx(.5)@rz(-.4+.2*cos(t)))
  for x,sh in((1,b.shR),(-1,b.shL)):s.g('a%d'%x);e=b.T((x*(14-3*P.a),8,3));h=b.T((x*(7+4*P.w),2+x*3,17+5*P.a));s.cap(sh,e,2.9,2.7,n,k=1,**CL);s.cone(e,lerp(e,h,.8),2.6,4.4,n,k=1,**CL);s.el(h,2.2,sk);[s.cap(h,h+A(-x*2.6,j*1.4,1),.8,.6,sk) for j in(-1,0,1)]
  for x in(-1,1):[(s.g('w%d'%x),s.bez(b.T((x*5,18,-5)),b.T((x*(16+j*2),34-j*9+sin(t+j)*2,-9)),b.T((x*(24-j*2),24-j*15+sin(t+j)*3,-13+8*P.a)),2.6,.4,(n,v)[j%2],k=1,bul=.9)) for j in range(3)]
  with b.head(1.3):H(s,P,'face',sk,None,0xff80e0,shut=1,fem=1,brow=0xf0c868);hairs(s,P,n,22,10,1.4,4);s.g('ha');s.tor((0,8,-4),10,.6,g,R=rx(pi/2));[s.el((sin(a+t*.2)*10,8+cos(a+t*.2)*10,-4),1.5,(v,s.glow(ST),s.mat(0x80d0ff,emi=.6))[i%3]) for i,(a,_,_) in enumerate(ring(9))];horn(s,g,'back',.9)
