from lib import *
def cl_(s,c,r,m,n=6,q=0,fl=.6,nm='cl'):
  s.g(nm);c=A(*c);s.el(c,(r*.85,r*fl,r*.75),m,k=2);[s.el(c+A(sin(a)*r*.7,.2*sin(a*3+q)*r,cos(a)*r*.55),(r*.45,r*.42,r*.42),m,k=2) for a,_,_ in ring(n,1,q)]
@d('dream_00','ねむり羊の数え係','一匹ずつ柵を越える羊を数えている。あなたで最後。',56,0xc0b0ff,'ranged','ひつじが一匹:s1!slow;ひつじが二匹:s2,.3!slow;おやすみ雲:p2,slow',fly=1)
def _(s,P):
  w=s.mat(0xf4ecff,sss=.6);k=s.mat(0x5a4a78);g=s.mat(0xffe080,emi=.4);p=s.mat(0x9a80e0)
  with flo(s,P,13,2.4):
    cl_(s,(0,0,-1),9.4,w,9,.3,.7);cl_(s,(0,4,-1),6.4,w,6,1,.7,'cl');[(s.g('l'),s.cap((x*3.4,-4,z),(x*3.6,-9+sin(P.t+x+z),z+sin(P.t+x*z)*1.4),1.2,1,k)) for x in(-1,1) for z in(-4,3)]
    with hd(s,(0,1,7),P,1.05):s.g('h');s.el((0,3,0),(3.4,4.2,3.6),k,k=1);[s.bez((x*1,3.8,3.2),(x*1.7,3.2,3.3),(x*2.4,3.8,2.8),.35,.3,s.mat(0xffffff)) for x in(-1,1)];s.el((0,1.4,3.4),(.7,.5+P.j,.4),s.mat(0xe090b0));[s.bez((x*3,4,0),(x*6,4,0),(x*6.4,1,1),1.2,.5,k) for x in(-1,1)];s.g('cp');s.cone((0,6,0),(2,14,-3),4,.8,p,k=1,**CL);s.tor((0,6,0),4,1.1,w);s.el((2,14.4,-3),1.6,g)
    s.g('zz');[(lambda c,r:[s.cap(c+A(*a)*r,c+A(*b)*r,.4,.4,g) for a,b in(((-1,1,0),(1,1,0)),((-1,1,0),(1,-1,0)),((-1,-1,0),(1,-1,0)))])(A(7+i*3,11+i*4+sin(P.t+i),4),1.2+i*.4) for i in range(2)]
@d('dream_01','逆さま傘の気球娘','傘をひっくり返して乗っている。降り方を夢の中に忘れた。',62,0xff90c0,'ranged','風船の雨:R6,1;傘くるり:a2.4;おみやげ:l2!poison;ふわり退き:k1.8',fly=1)
def _(s,P):
  C=[s.mat(0xf070a0),s.mat(0xfff0f4)];g=s.metal(GOLD);sk=s.mat(0xffe0d0);c=s.mat(0x60a0e0);t=P.t
  with flo(s,P,12,2.4,.6):
    s.push((0,0,0),ry(.2*sin(t))@rz(.08*sin(t)));s.g('u');n=10;[(s.bez((0,-8,0),(x*.8,-7,z*.8),(x,3,z),.6,.4,g),s.tri((0,-7.6,0),(x*.8,-3.4,z*.8),(sin(a+2*pi/n)*8.6,-3.4,cos(a+2*pi/n)*8.6),C[i%2],th=.6),s.tri((x*.8,-3.4,z*.8),(x,3,z),(sin(a+2*pi/n)*8.6,-3.4,cos(a+2*pi/n)*8.6),C[i%2],th=.6),s.tri((x,3,z),(sin(a+2*pi/n)*8.6,-3.4,cos(a+2*pi/n)*8.6),(sin(a+2*pi/n)*10.8,3,cos(a+2*pi/n)*10.8),C[i%2],th=.6)) for i,(a,x,z) in enumerate(ring(n,10.8))];s.cap((0,-8,0),(0,-13,0),.6,.6,g);s.bez((0,-13,0),(0,-16,1),(0,-13.6,3),.7,.7,g)
    s.g('gb');s.cone((0,-2,0),(0,7,0),4.6,2.6,c,k=1,**CL);h=A(3,14+3*P.w,2+5*P.a);s.bez((2.4,6,0),(5,9,1),h,1.1,.9,sk);s.bez((-2.4,6,0),(-6,5,3),(-7,3,6),1.1,.9,sk)
    with hd(s,(0,7,0),P,.9):H(s,P,'face',sk,None,0xe05090,fem=1,brow=0xb06030);hairs(s,P,s.mat(0xe08840),8,8,1.4,5,.8);[s.tri((x*3,9,0),(x*7,11,0),(x*6,6.6,0),C[0],th=.8) for x in(-1,1)]
    s.pop();[(s.g('bn%d'%i),s.el(p,(3,3.6,3),m),s.cap(p-A(0,3.6,0),h,.18,.18,s.mat(0xffffff))) for i,(p,m) in enumerate(((A(1+sin(t),27,0),C[0]),(A(7+sin(t+1),25,2),s.mat(0x80d0ff)),(A(-3+sin(t+2),24,3),s.mat(0xffe070))))]
@d('dream_02','ほろ酔い三日月船頭','月を小舟にして、眠った人の屋根をめぐる。',60,0xffe890,'ranged','櫂しぶき:c3,2!slow;月光さし:b9;いびき波:v2',fly=1)
def _(s,P):
  m=s.mat(0xffe488,emi=.3,spec=.6);n=s.mat(0x3a3a80);w=s.mat(0xf4ecff);sk=s.mat(0xe8c0a0);wd=s.mat(0x7a4a2c)
  with flo(s,P,12,2.4,.8):
    s.push((0,0,0),rx(.08*sin(P.t))@ry(.0));s.g('mn');p=[A(0,abs(u)**2.2*17-5,u*17) for u in np.linspace(-1,1,13)];[s.cap(p[i],p[i+1],.6+4.6*(1-((i-5.5)/6)**2),.6+4.6*(1-((i-4.5)/6)**2),m,k=1) for i in range(12)];s.g('fc');s.push((4.4,-3,3),ry(1.2));eyes(s,1.8,.6,0,1.,0,'dot');s.pop();s.g('ct');s.cone((0,-2,-2),(0,8,-1),4.6,3.2,n,k=1,**CL);s.el((0,8,-1),(4.6,3,3.4),n,k=1);h=A(5,8+4*P.w,4+4*P.a);s.bez((3.6,8,-1),(7,6,1),h,1.4,1.1,n);s.bez((-3.6,8,-1),(0,5,4),h+A(-1,5,-1),1.4,1.1,n);s.g('oar');v=n_(A(.5,-1,.4-1.2*P.w+1.6*P.a));s.cap(h-v*10,h+v*12,.6,.6,wd);s.push(h+v*15,basis(v));s.box((0,0,0),(1.9,4.4,.5),wd,o=.5);s.pop()
    with hd(s,(0,9.4,-.6),P,.98):s.g('h');s.el((0,4.2,0),(4,4.4,4),sk,k=1);[s.bez((x*1,4.8,3.8),(x*1.8,4.2,3.7),(x*2.7,4.9,3),.35,.3,s.mat(DARK)) for x in(-1,1)];s.el((0,3.4,4.2),(1.3,1,1),s.mat(0xe08070));s.bez((-1.6,1.6,3.6),(0,.6,4),(1.6,1.6,3.6),.35,.35,s.mat(0x7a2c30));[s.el((x*2.8,2.8,3.2),(1,.6,.4),s.mat(0xf09080)) for x in(-1,1)];cap_(s,'cone',n,m,7.4)
    s.pop()
@d('dream_03','あべこべ鏡の双頭白鳥','右の首は嘘を、左の首は夢を話す。',74,0xa0e0ff,'ranged','嘘のさえずり:h2!curse;夢のさえずり:h2!slow;首くらべ:c3.8,2.2;羽の鏡:B14,1',fly=1)
def _(s,P):
  w=s.mat(0xf8f8ff);k=s.mat(0x3a3a58);o=s.mat(0xf09040);t=P.t
  with flo(s,P,15,2):
    s.g('b');[s.el((x*3.2,0,-1),(5,5.4,9.4),m,k=1,**FE) for x,m in((1,w),(-1,k))]
    for x,m in((1,w),(-1,k)):
      wing(s,x,(x*5,2,1),'feath',m,s.mat(0xc8d8f8) if x>0 else s.mat(0x6a5a9a),flap(P),20);s.g('n%d'%x);h=A(x*(6+sin(t+x)),18-5*P.a*(x>0)+2*P.w,9+9*P.a*(1 if x>0 else .5));s.bez((x*2.6,2,6),(x*3,9,15),(x*6,13,8),2.6,1.8,m,k=1);s.bez((x*6,13,8),(x*7,18,4),h,1.8,1.6,m,k=1)
      with hd(s,h-A(0,1,0),P,.9,.42+x*.12):s.g('h%d'%x);s.el((0,2,.6),(2.9,2.8,3.6),m,k=1);s.cone((0,1.4,3),(0,.2,9),1.7,.5,o if x>0 else s.mat(0xe04060));s.el((0,2.8,3.8),(1.2,1.4,1),s.mat(0x24203a));eyes(s,1.9,2.6,2.5,.8,(0x60c0ff if x>0 else 0xff5080));s.tor((0,5,0),2.2,.5,s.metal(GOLD))
      s.g('t%d'%x);[s.cone((x*(1.4+j*1.6),2,-9),(x*(2+j*2.4),6-j,-15),1.4,.2,m) for j in(0,1)]
@d('dream_04','まくらもとの灯台守','悪い夢が座礁しないよう照らす、小さな灯台。',66,0xffd080,'ranged','みちびきの光:b10;霧笛:v3!slow;座礁いわ:t1.6,2;灯火まもり:H',fly=1)
def _(s,P):
  w=s.mat(0xf8f4ee);r=s.mat(0xe05058);k=s.mat(0x3a4a7a);g=s.metal(GOLD);l=s.glow(0xfff0a0);wv=s.mat(0x80a8f0,spec=1,sss=.8)
  with flo(s,P,7,2.,.6):
    s.g('is');s.cone((0,-1,0),(0,-7,0),8.4,2,s.mat(0x8a86a8),o=1,**RK);s.tor((0,0,0),8.6,1.7,wv);s.g('t');[s.cone((0,i*4.4,0),(0,i*4.4+4.4,0),5.6-i*.45,5.2-i*.45,(w,r)[i%2],o=.2) for i in range(5)];s.tor((0,22,0),4.6,.7,k);[s.cap((x,22,z),(x,25,z),.3,.3,k) for a,x,z in ring(8,4.8)];s.g('lm');s.cone((0,22,0),(0,28,0),2.8,2.8,l);s.g('rf');s.cone((0,28,0),(0,33,0),4.4,.4,r);s.el((0,33.4,0),1,g);a=P.t*.8+P.a*2;[s.cone((sin(a+q)*3,25,cos(a+q)*3),(sin(a+q)*15,25,cos(a+q)*15),1.4,4.4,s.mat(0xfff4b0,emi=.8,sss=1.)) for q in(0,)] if P.w or P.a else 0;s.push((0,0,0),ry(.42));eyes(s,2.2,13,4.6,1.4,0x3060a0,'big',.2);[s.bez((x*.8,9.6,5),(x*2,9.2,5.2),(x*3,10.4,4.6),.6,.2,s.mat(0xd8d8e0)) for x in(-1,1)];s.box((0,2.4,5.4),(1.4,2.4,.5),k,o=.4);s.pop()
    for x in(-1,1):e=A(x*(11-3*P.a),11+6*P.w,4+7*P.a);s.g('a%d'%x);s.bez((x*4.6,13,0),(x*10,14,1),e,1.1,1.1,k);s.el(e,1.5,w)
@d('dream_05','眠り繭の糸つむぎ姫','繭の中で見た夢を糸にする。切ると、あなたの夢が覚めなくなる。',78,0xe0c0ff,'ranged','夢糸からめ:q8!slow;繭とじ:S28;悪夢の羽化:B18,3,s!curse;糸車の輪:s4,.4;二度寝:H',fly=1)
def _(s,P):
  w=s.mat(0xf0e4ff,sss=.7);D=dict(disp=RIB,amp=.4,f=.8);v=s.mat(0xb080f0,sss=.7);g=s.metal(GOLD);sk=s.mat(0xf8e4ec);t=P.t;o=.4*P.w
  with flo(s,P,16,2.,.7):
    s.g('c');s.cone((0,-14,-2),(0,-4,0),1.2,6.4,w,k=2,o=.6,**D);s.el((0,-3,0),(6.6,6,6.4),w,k=2,**D);[s.bez((x*5,-2,1),(x*(9+4*o),6,2),(x*(5+4*o),13,-3),2.6,.6,w,k=1,bul=.5,**D) for x in(-1,1)];s.g('b');s.cone((0,0,1),(0,8,1),3.4,2.6,v,k=1,**CL);s.el((0,8,1),(4,2.6,3),v,k=1)
    for x in(-1,1):
      e=A(x*(8-3*P.a),7+5*P.w,8+7*P.a);s.g('a%d'%x);s.bez((x*3.4,8,1),(x*7,5,3),e,1.2,1,sk);s.el(e,1.1,sk);s.bez(e,e+A(-x*4,-3,2),A(0,3,12+5*P.a),.25,.25,g)
      s.g('w%d'%x);f=flap(P,.3,.2);[s.bez((x*2,6,-2),(x*(12+4*j)*cos(f*.5),16-j*9+9*f,-6),(x*(20-j*4),14-j*17+12*f,-9),1.2,.8,(v,w)[j],bul=4.6-j) for j in(0,1)];s.el((x*15,14+9*f*.7,-6.4),(2.4,2.4,1.4),g)
    s.g('sp');s.push((0,3,13+5*P.a),rz(t+P.a*3));s.tor((0,0,0),3.4,.6,g,R=rx(pi/2));[s.cap((0,0,0),(x*3.4,z*3.4,0),.3,.3,g) for a,x,z in ring(6)];s.pop()
    with hd(s,(0,9.4,1.4),P,1.):H(s,P,'face',sk,None,0x9050e0,shut=1,fem=1,brow=0x9070c0);hairs(s,P,w,20,10,1.3,5);[s.bez((x*1,10,1),(x*4,16,2),(x*8,17+sin(t+x),0),.45,.15,g) for x in(-1,1)];cap_(s,'crown',g,v,9)
@d('dream_06','パジャマ靴下ふたご','片方だけなくなる靴下の、なくなったほう。',42,0xa0f0c0,'swarm','ぽふん:j1.2')
def _(s,P):
  C=[s.mat(0x70d0a0,pat=STRIPE,pf=.35,pa=.9,pc=0xffffff),s.mat(0xf09060)]
  with hop(s,P,0,5):
    k=sq(P);s.g('b');s.cone((0,4,-3),(0,14*k,-3),4,4.4,C[0],k=2,o=1,**CL);s.el((0,4,2),(4.4,4,7),C[0],k=3,**CL);s.el((0,3.8,7),(3.8,3.4,3),C[1],k=.6);s.el((0,3.4,-5),(3.6,3.4,2.6),C[1],k=.6);s.tor((0,14*k,-3),4.4,1.4,C[1],disp=RIB,amp=.4,f=1);s.el((0,14.4*k,-3),(3.6,1,3.6),s.mat(0x2a2038),op=1);s.push((0,14*k,-3),ry(.4));eyes(s,1.9,.6,2.6,1.4,0xffffff,'big',.2);s.pop();s.push((0,0,0),ry(.35));eyes(s,2.2,6.4,6.2,1.2,0,'dot');s.el((0,4.4,9.4),(1.2,.5+P.j,.5),s.mat(0x5a2030));s.pop()
@d('dream_07','ゆめくい金平糖','夢のかけらを食べて、とげが甘くなった。',46,0xffb0ff,'swarm','甘いとげ:B8,1;ころり:d5,1.3')
def _(s,P):
  m=s.mat(0xffa8e0,spec=1.6,gloss=44,sss=.8);w=s.mat(0xffffff,spec=1.4)
  with hop(s,P,0,5):
    k=sq(P);o=A(0,8.6*k,0);s.push(o,ry(.0)@rx((P.ph or 0)*0));s.g('b');s.el((0,0,0),(6.8,6.8*k,6.8),m,k=1)
    for i in range(22):y=1-(i+.5)/11;q=math.sqrt(max(0,1-y*y));v=A(sin(i*2.4)*q,y,cos(i*2.4)*q);s.cone(v*5,v*(9+.5*sin(P.t+i)+1.6*P.w),2.4,1.1,m,k=1.2)
    s.push((0,0,0),ry(.42));eyes(s,2.2,1,6.6,1.5,0x8030a0,'big',.3);mouth(s,-2.4,6.6,2.2,P,4);[s.el((x*4,-1.2,6.2),(1.1,.7,.5),s.mat(0xff6090)) for x in(-1,1)];s.pop();s.pop();[(s.g('s%d'%i),s.el((sin(P.t+i*2)*11,6+i*4,cos(P.t+i*2)*9),1.1,(w,s.mat(0x90e0ff,spec=1.4),s.mat(0xffe880,spec=1.4))[i])) for i in range(3)]
@d('dream_08','かくれんぼの鬼だるま車','もういいかい、と言い続けて百年。まだ数えている。',76,0xf09070,'melee','もういいかい:v3;みいつけた:d9,1.8;目かくし手:r4;だるまさん転がり:a3')
def _(s,P):
  r=s.mat(0xd84a40);sk=s.mat(0xf0c8a0);k=s.mat(0x24203a);y=s.mat(0xf4c850);w=s.mat(0xf8f0e8);b=bip(s,P,leg=8,tor=18,sw=10.4,hip=5,lt=2.8,style='smash',al=18,hunch=.1);legs(b,'tube',sk,sk);tors(b,'pear',s.mat(0x4a70c0,pat=DOTS,pf=.25,pa=1,pc=0xfff0c0),None,CL);s.g('hh');cov=1-max(P.a,P.w)
  with b.torso():s.g('bi');s.tor((0,17,0),6,1.7,w,**CL)
  with b.head(1.5):s.g('h');s.el((0,4.4,0),(5.4,5.2,5),sk,k=1);eyes(s,2.2,5,4.4,1.7,0xe04030,'big',.2);mouth(s,1.6,4.6,3,P,6);s.g('hr');s.el((0,8,-.6),(5,2.6,5),k,k=.6);s.el((0,11,-.6),2,k);[s.cone((x*3,8,1),(x*4.6,13.4,.4),1.4,.1,y) for x in(-1,1)];[s.el((x*3.8,3,3.8),(1.1,.8,.5),s.mat(0xf08070)) for x in(-1,1)]
  hc=b.hc+A(0,8,7)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):e=lerp(h,hc+A(x*3.4+3,0,0),cov);s.g('a%d'%x);s.bez(sh,lerp(el,A(*sh)+A(x*7,0,3),cov),e,2.9,2.3,sk,k=1);s.el(e,(2.7,2.6,1.7),sk,k=.6);[s.cap(e,e+A(j*1.7,3.4,.2),.95,.8,sk,k=.4) for j in(-1,0,1)]
@d('dream_09','パレードの巨きな風船犬','紐を放された祭りの風船。家より大きくなってもまだ膨らむ。',84,0x80c0ff,'melee','ふくらみ押し:a3.4;弾みのり:j3;しっぽ風船:c4,2.8;割れたら困る:B16,1;空気ぬけ突進:d9,2.4')
def _(s,P):
  C=s.mat(0x4a9af0,spec=1.9,gloss=60,sss=.4);R_=s.mat(0xf05070,spec=1.6,gloss=50);w=s.mat(0xffffff);kq=1+.03*P.br+.08*P.w;q=quad(s,P,L=17,H=15,ch=7.4,hp=7,w=6,lt=2,neck=(7,6),stride=6);s.g('b');M=(q.F+q.B)/2;s.cap(q.F,q.B,6.8*kq,6.6*kq,C,k=1)
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%i);s.cap(h,f+A(0,3.6,0),4,3.8,C);s.el(lerp(h,f,.1),2,C)
  s.g('n');s.cap(q.F+A(0,4,2),q.hc+A(0,2,-1),3.8,3.6,C);a=q.B+A(0,4,-5);s.g('t');s.cap(a,a+A(sin(P.t)*2,9,-4),2.4,2,C);s.el(a+A(sin(P.t)*2.4,11,-4.6),1.2,C)
  with q.head(1.25):s.g('h');s.cap((0,3,1),(0,2.4,8),3.6,3.2,C);s.el((0,2.4,12),1.1,C);[s.cap((x*2.4,6,-1),(x*4,13,-2),2.4,2.2,C) for x in(-1,1)];s.tor((0,3,-2),3,1,C,R=rx(pi/2));eyes(s,2.8,4.6,5,1.4,0x202040,'big',.6)
  s.g('sc');s.tor(q.F+A(0,6,3),4.8,1.3,R_,R=rx(.6));[s.tri(q.F+A(0,3,8),q.F+A(x*5,5.4,8),q.F+A(x*5,0,8),R_,th=1) for x in(-1,1)];s.g('st');[s.bez(M+A(x*5,5,z),M+A(x*13,-3,z),A(x*(15+sin(P.t+z)),1,z*1.4),.25,.25,w) for x in(-1,1) for z in(-5,5)]
@d('dream_10','まぼろし給仕の三毛','夢の喫茶店の給仕。注文は、もう通っている。',58,0xffc890,'melee','お盆ななめ:c2.6,2;熱いのを:l1!burn;おかわりいかが:d5,1.4')
def _(s,P):
  w=s.mat(0xfff8f0);o=s.mat(0xe89850);k=s.mat(0x3a3040);v=s.mat(0x3a3a6a);r=s.mat(0xd04858);g=s.metal(0xd0d8e8);b=bip(s,P,leg=12,tor=12,sw=5.8,lt=1.7,style='slash',al=13,hunch=.06);legs(b,'fur',v,w);tors(b,'vee',v,None,CL);arms(b,'sleeve',w,w)
  with b.torso():s.g('sh');s.tri((-2.6,12,4.4),(2.6,12,4.4),(0,4,3.6),w,th=.8);[s.tri((0,12.4,5),(x*3,14,5),(x*3,11,5),r,th=.8) for x in(-1,1)];s.g('t');s.bez((0,1,-3),(4,-2,-10),(8+sin(P.t)*2,8,-11),1.6,1.1,o,k=1);s.el((8+sin(P.t)*2,8,-11),1.4,k);strip(s,(0,2,4),P,9,3,w,1.6)
  with b.head(1.1):s.g('h');s.el((0,4,0),(4.6,4.2,4.2),w,k=1);s.el((2.6,6.4,0),(2.8,2.6,3.6),o,k=.3);s.el((-2.8,6,-.6),(2.4,2.6,3.4),k,k=.3);[s.cone((x*2.8,6.8,0),(x*4,12,-.6),1.9,.2,(o if x>0 else k)) for x in(-1,1)];eyes(s,2,4.6,3.6,1.3,0x60b060,'slit',.3);s.el((0,3,4.2),(.6,.4,.4),r);[s.cap((x*1.6,2.6,4),(x*6,2.4+j,3.4),.13,.08,k) for x in(-1,1) for j in(-1,0,1)]
  h=A(*b.hR);s.g('tr');s.push(h+A(0,2.2,2),rx(.5*P.a));s.cone((0,0,0),(0,.7,0),6,6.4,g,o=.2);s.cone((-1.6,.8,0),(-1.6,3.8,0),1.6,2.2,w,o=.4);s.el((-1.6,3.8,0),(1.9,.5,1.9),s.mat(0x6a3a20));s.cone((3,1,1),(3,4,1),2,1.4,s.mat(0xf8e0b0),o=.3);s.el((3,4.6,1),1.6,s.mat(0xe04860,spec=1.2));s.pop()
@d('dream_11','三時のおやつ怪盗','予告状どおり三時に現れ、甘いものと時間を盗む。',62,0xe0a0ff,'melee','予告状:s3,.2;ステッキ飴:r4.2;煙玉ミルク:p2,slow;おやつどろん:k2')
def _(s,P):
  v=s.mat(0x7a4ab0);w=s.mat(0xfff4f8);r=s.mat(0xf05070);k=s.mat(0x2c2040);sk=s.mat(0xf8dcc8);g=s.metal(GOLD);b=bip(s,P,leg=14,tor=12,sw=6,lt=1.6,style='thrust',al=15,hunch=.1);legs(b,'boot',w,k);tors(b,'coat',v,g);b.cape(k,22,1.35);arms(b,'sleeve',v,w)
  with b.torso():s.g('jb');[s.el((0,12-i*1.6,4.6),(2.4-i*.4,1.2,1.2),w,k=.4) for i in range(3)];s.el((0,13,5.4),1,s.mat(0x60e0b0,spec=1.6))
  with b.head(1.02):H(s,P,'face',sk,None,0x9040e0,brow=0xc06090);hairs(s,P,s.mat(0xf0a0c0),6,8,1.1,5);s.g('mk');s.box((0,4.4,4),(3.6,1.2,.8),k,o=.6);eyes(s,1.8,4.4,4.6,.7,0xfff080);s.g('ck');s.cone((0,8.4,0),(0,13,0),5,4.6,s.mat(0xf8d8a0),o=.6);s.cone((0,12.6,0),(0,14,0),5,4.8,w,o=.7,k=.5);[s.el((x,12.6-(i%2),z),1.3,w,k=.5) for i,(a,x,z) in enumerate(ring(8,4.6))];s.el((0,15.4,0),1.9,s.mat(0xe03048,spec=1.4))
  s.g('st')
  with W(s,b.hR,b.dR):c=s.mat(0xffffff,pat=STRIPE,pf=.35,pa=1,pc=0xf04060);s.cap((0,-5,0),(0,14,0),1.1,1.1,c);s.bez((0,14,0),(0,21,1),(0,16,5.4),1.1,1.1,c)
@d('dream_12','天蓋つき寝台の騎士','ベッドが甲冑を着た。眠りを守るために眠らせない。',82,0xa090e0,'melee','枕投げ乱打:s5,.24;天蓋おとし:j2.8;ベッドがけ:d9,2.4;子守唄の盾:S28')
def _(s,P):
  w=s.mat(0x6a3c2c);c=s.mat(0x5a4ab0,pat=DOTS,pf=.2,pa=1,pc=0xffe890);sh=s.mat(0xf4f0ff);g=s.metal(GOLD);i=s.metal(0x9aa0c0)
  with walk(s,P,4,11,7,w,g,1.8,'claw',R0=9,o=pi/4,lean=.7):
    s.push((0,0,0),ry(.1));s.g('b');s.box((0,1,0),(8.4,1.6,13),w,o=.5);s.box((0,4.4,0),(7.8,2.2,12.4),sh,o=1.4);s.box((0,6.4,3),(8.4,1.4,10),c,o=1,**CL);s.el((0,7.6,-9),(5.4,2.4,3),sh,**CL);[s.cap((x*8,0,z*12.4),(x*8,34,z*12.4),1,.9,w) for x in(-1,1) for z in(-1,1)];[s.el((x*8,35,z*12.4),1.7,g) for x in(-1,1) for z in(-1,1)];s.g('cn');s.box((0,33.4,0),(9,.8,13.4),c,o=.4);[s.el((x*8.6,31.6,z),(1.2,1.9,1.9),c,k=.5) for x in(-1,1) for z in(-10,-5,0,5,10)];[s.el((x,31.6,13.4),(1.9,1.9,1),c,k=.5) for x in(-6,-2,2,6)]
    s.g('kt');s.push((0,8,4),rx(.2*P.a-.2*P.w));s.el((0,4,0),(5.4,5.4,4),i,k=1);[s.el((x*5.6,7,0),(3,2.6,3),i) for x in(-1,1)];h=A(8,6+5*P.w,7+5*P.a);s.cap((5.6,6,0),(9,3,3),1.5,1.4,i);s.cap((9,3,3),h,1.4,1.2,i);s.cap((-5.6,6,0),(-8,3,5),1.5,1.2,i);s.g('ln');v=n_(A(-.1,.2-.2*P.a+.5*P.w,1));s.cap(h-v*6,h+v*14,.7,.7,g);s.cone(h+v*14,h+v*19,1.4,.1,g);s.g('pw');s.box((-8.4,4,8),(3.4,4.4,1.2),sh,o=1,**CL)
    with hd(s,(0,8.6,0),P,.95):s.g('h');s.el((0,4,0),(4.2,4.8,4.2),i);s.box((0,4.6,3.6),(3.2,.7,1),s.mat(0x181428),o=.2);eyes(s,1.4,4.6,3.7,.6,0xffe080);tuft(s,(0,8,0),(0,.6,-1),6,1.4,c,5)
    s.pop();s.pop()
@d('dream_13','子ども部屋の月球儀王','おもちゃ箱でいちばん偉い。月の裏側を見せてくれる。',92,0xffe0a0,'melee','月おとし:t2.4,3;満ち欠けの剣:c4.2,2.6;重力半分:j3.4;月の裏側:k2.4!curse;星くず叙勲:R9,1')
def _(s,P):
  r=s.mat(0xb83a68);g=s.metal(GOLD);w=s.mat(0xfaf6ff);m=s.mat(0xf4e4b0,emi=.12,**{});cr=s.mat(0xd0b880);b=bip(s,P,leg=11,tor=18,sw=10,hip=5.4,lt=2.6,style='slash',al=19,hunch=.05);legs(b,'boot',w,r);tors(b,'belly',r,w,CL);b.cape(s.mat(0x3a3a90,pat=DOTS,pf=.16,pa=1,pc=0xfff0a0),24,1.4);arms(b,'sleeve',r,w)
  with b.torso():s.g('fu');[s.el((sin(a)*8.4,17,cos(a)*6),2.6,w,k=.8,**FU) for a,_,_ in ring(11)];s.tor((0,3,0),11,1,g);[s.cone((0,9,10.6),(sin(a)*2.6,9+cos(a)*2.6,11),1.1,.2,g) for a,_,_ in ring(5)]
  with b.head(1.45):s.g('h');s.el((0,5,0),(6.4,6.4,6.4),m,k=1,**NO);[(s.el(n_(v)*6.2+A(0,5,0),q,cr)) for v,q in(((1,.4,.3),1.7),((.6,-.6,.8),1.3),((-.7,.7,.6),1.5),((.2,1,.2),1.2),((-1,-.2,.3),1.6))];eyes(s,2.2,5.6,5.6,1.4,0x4a50c0,'big',.2);s.bez((-2.4,2.4,5.8),(0,1.2-P.j,6.4),(2.4,2.4,5.8),.45,.45,s.mat(0x7a4a50));[s.bez((x*.4,3.6,6.4),(x*2.4,4,6.6),(x*4,2.6,5.8),.8,.2,w) for x in(-1,1)];cap_(s,'crown',g,s.mat(0x60a0ff,spec=1.4),10.6)
  s.g('sw')
  with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,2,0),1,1,g);s.box((0,2.6,0),(1,.8,3.4),g,o=.3);s.bez((0,3,0),(0,14,-6),(0,24,3),1.6,.2,s.mat(0xfff4c0,emi=.45,spec=1.2),bul=1.2)
@d('dream_14','うわごと貝の歌口','耳にあてると、自分の寝言が聞こえてくる。',58,0xa0d0ff,'ranged','寝言ささやき:h1!curse;貝の子守唄:v2!slow;あぶくの歌:B9,2',fly=1)
def _(s,P):
  m=s.mat(0xf0c8d8,spec=1.2,gloss=40,sss=.5,pat=STRIPE,pf=.2,pa=.5,pc=0xa080c8);p=s.mat(0xfff0f8,spec=1.4,sss=.6);l=s.mat(0xe06080,spec=1)
  with flo(s,P,15,2.2):
    s.push((0,0,0),ry(.3)@rx(.1));s.g('s')
    for i in range(16):a=i*.62;r=7.6*math.exp(-i*.115);s.el((sin(a)*r*.75,cos(a)*r*.75+1,-2-i*.35),(r*.62,r*.62,r*.8),m,k=.5)
    [s.cone((sin(a)*7,cos(a)*7+1,-2),(sin(a)*11,cos(a)*11+1,-4),1.4,.1,p) for a,_,_ in ring(7,1,.4)];s.g('ap');s.el((0,-2,4),(5.4,5,4),p,k=1);s.el((0,-2.4,7.4),(4,1.4+P.j*2.4+.3*P.br,2),s.mat(0x5a1c38),op=1);s.g('li');[s.bez((-4.4,-2.4,6.6),(0,(-2.4+q*(3+P.j*3)),9),(4.4,-2.4,6.6),1,1,l,bul=.5) for q in(-1,1)];eyes(s,2.6,2.6,6.6,1.2,0x8060e0,'sad');s.pop();[(s.g('nt%d'%i),s.el((8+i*3,4+i*4+sin(P.t+i),7),(1.3,1,1),l),s.cap((9+i*3,4+i*4+sin(P.t+i),7),(9+i*3,8.4+i*4+sin(P.t+i),7),.3,.3,l)) for i in range(2)]
@d('dream_15','忘れられた遊園地の馬車雲','回転木馬の馬が一頭、雲に乗って逃げた。',68,0xffa0d0,'ranged','くるくる蹄:c3,2.6;オルゴール弾:s5,.4;回転木馬の夢:B14,3,s;逃げ足雲:k2',fly=1)
def _(s,P):
  w=s.mat(0xfff8fa,spec=.9);p=s.mat(0xf080b0);g=s.metal(GOLD);bl=s.mat(0x70b0f0);c=s.mat(0xe8e0ff,sss=.7);t=P.t;y=sin(ph(P))*2
  with flo(s,P,10,1.2,.8):
    cl_(s,(0,-3,0),12,c,9,t*.1,.36);cl_(s,(0,-5,2),8,c,6,1,.36);s.push((0,y+2,0),rx(-.16*P.w+.22*P.a+.08*sin(ph(P))));s.g('po');s.cap((0,-4,0),(0,30-y,0),.8,.8,g,disp=RIB,amp=.3,f=1);s.el((0,31-y,0),1.8,g);s.g('b');s.el((0,5,0),(4.8,5,9),w,k=1.5);s.el((0,6,5),(4.4,5,4.6),w,k=2);s.bez((0,7,7),(0,13,10),(0,17,10),4,2.6,w,k=1.5)
    for j,(x,z,kz,fz) in enumerate(((1,7,12,8),(-1,6,9,13),(1,-6,-10,-13),(-1,-7,-9,-14))):kn=A(x*3,-1,kz+4*P.a*(z>0));f=A(x*3,-6+3*(z>0),fz+7*P.a*(z>0));s.g('l%d'%j);s.cap((x*3,3,z),kn,1.9,1.3,w,k=.8);s.cap(kn,f,1.2,.9,w);s.cone(f+A(0,1,0),f-A(0,1.4,0),1,1.6,g)
    s.g('sd');s.el((0,8,0),(5,2.4,4.6),p);s.tor((0,5,3),5,.6,bl,R=rx(pi/2));s.tor((0,5,-4),5,.6,bl,R=rx(pi/2));[s.el((x*4.8,6,3),(.8,1.2,1.2),s.mat(0xffe060,spec=1.4)) for x in(-1,1)];s.g('tl');[s.bez((0,7,-9),(j*2,10+sin(t),-14),(j*3+sin(t+j),0,-17),1.6,.3,p,bul=.5) for j in(-1,0,1)]
    with hd(s,(0,14,11),P,1.05,.3):H(s,P,'horse',w,p,0x6090ff,eye='big');s.g('br');s.tor((0,2,4.6),2.8,.4,g,R=rx(pi/2+.4));tuft(s,(0,10,-.6),(0,1,-.3),6,1.2,bl,5)
    s.pop()
