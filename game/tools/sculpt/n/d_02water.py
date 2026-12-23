from lib import *
@d('water_00','飛びいお槍','水面から水面へ跳ぶうち、空を泳げるようになった魚。頭が槍になっている。',48,0x70c8ff,'flyer','一直線:d7,.9;水切り:c2.4,2',fly=1)
def _(s,P):
  m=s.mat(0x3a7ac8,spec=.9,gloss=26,pat=GRAD,pf=0);b=s.mat(0xe0f0f8,spec=.8)
  with flo(s,P,13,1.8):
    s.g('b');p=[A(sin(ph(P)-i*.7)*(.4+i*.35),0,8-i*4) for i in range(6)];[s.cap(p[i],p[i+1],(3.4,4.2,3.6,2.6,1.6)[i],(4.2,3.6,2.6,1.6,.9)[i],m,k=1.4,**SC_) for i in range(5)];s.el((0,-1.6,1),(2.6,2.4,8),b,k=1);s.cone((0,0,10),(0,.4,22),1.7,.1,s.metal(0xc8d8e8));[s.tri(p[5],p[5]+A(0,q*7,-6),p[5]+A(0,q*1,-3),m,th=.4) for q in(-1,1)];eyes(s,2.8,1.2,9,1.4,0xffe060,'big',1.2)
    for x in(-1,1):wing(s,x,(x*3,1,4),'fin',s.mat(0x90d8f8,sss=.6,spec=1),s.mat(0x5ab0e8,sss=.6),flap(P),17)
@d('water_01','敷物えい','神殿の床に敷かれた絨毯そっくりの模様をもつエイ。',52,0x8090ff,'flyer','裾はたき:c3,2.4;しっぽ毒針:r4.4!poison',fly=1)
def _(s,P):
  m=s.mat(0x4a4ab0,pat=CHECK,pf=.12,pa=.7,pc=0xd8b050);w=s.mat(0xe8e4f4);f=sin(P.t)*.35+.5*P.w-.4*P.a
  with flo(s,P,13,1.6):
    s.g('b');s.el((0,0,0),(7,2.6,10),m,k=2);
    for x in(-1,1):s.tri((x*3,.4,9),(x*(19-abs(f)*5),f*15+(4 if x<0 else 0),-1),(x*3,.4,-9),m,th=1.2,k=2);[s.cone((x*(5+j*3),f*(3+j*3),7-j*3),(x*(5.4+j*3),f*(3+j*3)-3,8-j*3),.5,.2,s.metal(GOLD)) for j in range(4)]
    s.bez((0,0,-9),(0,2+4*P.w,-18),(sin(P.t)*4,6-3*P.a+8*P.w,-20+34*P.a),1.3,.3,m,k=1);s.push((0,1,8),ry(.4));eyes(s,3,1.6,1,1.5,0xffd040,'slit');mouth(s,-1,2,2.4,P,4);s.pop()
@d('water_02','潮笛たつのこ','口が笛になったタツノオトシゴ。音色で潮を呼ぶ。',52,0x70f0d0,'ranged','潮よびの音:h1!slow;渦の調べ:B9,2,s',fly=1)
def _(s,P):
  m=s.mat(0x38a890,pat=STRIPE,pf=.35,pa=.5,pc=0xf0d080,spec=.6);f=s.mat(0xf0a060,sss=.5)
  with flo(s,P,15,1.8):
    s.g('b');s.bez((0,12,0),(0,4,8),(0,-3,0),4,4.2,m,k=1.5,**RB);s.bez((0,-3,0),(0,-10,-6),(0,-13,3),3.6,1.4,m,k=1,**RB);s.tor((0,-10.6,3.4),2.4,.9,m,R=rz(pi/2));[s.tri((0,9-i*4,-1-i*.6),(0,11-i*4,-7),(0,5-i*4,-3),f,th=.4) for i in range(3)];s.push((0,14,1),ry(.4)@rx(.1-.2*P.w));s.g('h');s.el((0,2,0),(3.4,3.6,4),m,k=1);s.cone((0,1.4,3),(0,1.2,13),1.5,1.1,s.metal(GOLD));s.cone((0,1.2,12),(0,1.2,14.6),1.1,2.6,s.metal(GOLD));[s.el((0,2.6,6+i*2),.4,s.mat(DARK)) for i in range(3)];eyes(s,2.6,3,2,1.3,0xffffff,'big',1.);[s.cone((x*1.4,5,-1-abs(x)),(x*3,10,-2-abs(x)),.9,.1,f) for x in(-1,0,1)];s.pop()
    for x in(-1,1):wing(s,x,(x*3,3,2),'fin',f,None,flap(P,.8),7)
@d('water_03','大あぎと貝','神殿の門柱のかわりに置かれた貝。通る者をはさんで閉じる。',68,0xb0a0ff,'melee','はさみ閉じ:r2.8+a2;真珠うち:l1')
def _(s,P):
  m=s.mat(0x7a86a8,pat=LINES,pf=.35,pa=.5,pc=0x4a4a78);f=s.mat(0xb060a0,spec=1,sss=.6);op=.55+.08*P.br+.5*P.w-.6*P.a
  with walk(s,P,4,10,4,s.mat(0x6a7090),None,2,'claw',o=pi/4,up=1.1):
    s.push((0,0,0),ry(.2))
    for q in(1,-1):
      s.push((0,3,-8),rx(-op*.6 if q>0 else .05));s.g('s%d'%q)
      for i in range(7):u=(i-3)/3;s.bez((u*3,q*1.4,0),(u*11,q*(8 if q>0 else 4),8),(u*14.5,q*1.0,17-u*u*7),2.4,2.8,m,k=1,**NO)
      s.g('f%d'%q);[s.el((u*11,q*1.6+sin(u*9+P.t)*.7,15-u*u*7),(2.4,1.2,2.4),f,k=.8) for u in np.linspace(-1,1,9)];s.pop()
    s.g('pe');s.el((0,5,3),4.2,s.mat(0xf4ecf8,spec=1.4,gloss=50,sss=.5));eyes(s,1.7,6,6.4,1.1,0x9060ff);s.pop()
@d('water_04','祭壇わに','祭壇に刻まれていた鰐の像。供え物が絶えて、自分で獲りに来る。',72,0x80d090,'melee','石のあぎと:r3.6;祭壇おとし:j2.2')
def _(s,P):
  st=s.mat(0x7a8a80,pat=SPOTS,pf=.2,pa=.5,pc=0x4a7a50);g=s.metal(0xc0a050);q=quad(s,P,L=17,H=10,ch=6.4,hp=5.8,w=6,lt=2.4,neck=(0,8),stride=4);qbody(q,'box',st,None,NO);qlegs(q,'block',st,s.mat(0x9aa89a),NO);M=(q.F+q.B)/2;s.g('al');s.box(M+A(0,8,0),(4.6,2,6),st,o=.4);s.box(M+A(0,10.6,0),(6,.9,7.4),g,o=.3);fire(s,M+A(0,12.4,0),2.6,P,0x40e0a0,0xd0fff0)
  a=q.B+A(0,-1,-5);s.g('t');[s.box(a+A(sin(ph(P)-i)*i*.6,-i*.9,-i*3.6),(3.6-i*.7,2.4-i*.4,2.2),st,o=.5) for i in range(4)]
  with q.head(1.25):H(s,P,'croc',st,g,0x60ffb0)
@d('water_05','神殿せおい','海亀の背に、小さな神殿がまるごと残っている。',74,0xa0d8ff,'melee','柱たおし:y1+a2;潮のみ回し:v2;ひれ打ち:c2.8,2.6')
def _(s,P):
  m=s.mat(0x4a7a7a,pat=PLATE and SPOTS,pf=.3,pa=.6,pc=0x2a4a58);b=s.mat(0xd8d8b0);w=s.mat(0xd8d4c8);q=quad(s,P,L=18,H=8,ch=7.6,hp=7,w=6.4,lt=2,neck=(1,10),stride=5);qbody(q,'dome',s.mat(0x5a6a50),b)
  for x,fr,hp_,kn,an,f in q.legs:s.g('f%d%d'%(x,fr));s.bez(hp_,hp_+A(x*8,1,3 if fr else -2),A(f[0]+x*9,1+max(0,f[1]-1.2),f[2]+(3 if fr else -4)),2.6,.8,m,k=1.4,bul=.5,**SC_)
  M=(q.F+q.B)/2+A(0,10.6,0);s.push(M,rx(.05*sin(P.t)));s.g('te');[s.box((0,i*1.2,0),(7.6-i,.7,9-i),w,o=.2) for i in range(2)];[s.cap((x*5,1.6,z*6.4),(x*5,10,z*6.4),1,.9,w,disp=RIB,amp=0) for x in(-1,1) for z in(-1,0,1)];s.box((0,11,0),(6.8,.9,8.4),w,o=.2);s.g('rf');[s.tri((-6.8,12,z),(6.8,12,z),(0,16.4,z),w,th=.8) for z in(-8,8)];[s.tri((x*7,12,8),(x*7,12,-8),(0,16.6,8),s.mat(0x3a8a98),th=.6) for x in(-1,1)];[s.tri((x*7,12,-8),(0,16.6,-8),(0,16.6,8),s.mat(0x3a8a98),th=.6) for x in(-1,1)];s.g('or');s.el((0,5,0),2.4,s.glow(0x70e0ff));s.pop()
  with q.head(1.2):H(s,P,'tort',m,b,0x80f0ff,D=SC_)
@d('water_06','いかり担ぎ','沈んだ船の錨を振りまわすセイウチの老水夫。',68,0xa0b0d0,'melee','錨おとし:r3.6+a1.8;錨ぶんまわし:a2.8;牙つき:d4,1.4')
def _(s,P):
  m=s.mat(0x8a6a60,spec=.5);b_=s.mat(0xc8a898);c=s.mat(0x2c4a7a);b=bip(s,P,leg=8,tor=18,sw=10,hip=5,lt=2.8,style='smash',al=18,hunch=.16);legs(b,'web',m,m);tors(b,'belly',m,b_);arms(b,'tube',m)
  with b.torso():s.g('v');[s.el((x*6,11,1),(5,7,8),c,**CL) for x in(-1,1)];s.g('sf');s.tor((0,17,1),6,1.6,s.mat(0xd84a40),**CL)
  with b.head(1.3):H(s,P,'seal',m,b_,0,tusk=1);cap_(s,'pot',s.mat(0xf0f0f0),c,7.6)
  tool(s,'anchor',b.hR,b.dR,s.metal(0x6a7a8a,pat=SPOTS,pf=.3,pa=.5,pc=0x7a4a30),k=.95,L_=17)
@d('water_07','底なし水がめ','割れ目から水がもれ続けるのに、決して空にならない。',70,0x60c0f0,'melee','鉄砲水:b8!slow;かめ割り込み:d5,2;水たまり:p2,slow')
def _(s,P):
  c=s.mat(0xc8885a,pat=STRIPE,pf=.12,pa=.8,pc=0x2c4a7a);w=s.mat(0x50b0f0,spec=1.4,gloss=44,sss=.8);b=bip(s,P,leg=9,tor=22,sw=11,hip=5,lt=3,style='claw',al=17,hunch=.02);legs(b,'ring',c,s.mat(0xe8c890));tors(b,'pot',c,s.mat(0xe8c890));
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('w%d'%x);s.bez(sh,el,h,3,3.4,w,k=1,**NO);s.el(h,(4,3.6,4),w,k=1,**NO)
  with b.torso():
    s.g('wt');s.el((0,23,0),(7.4,3+P.br*.4,7.4),w,**NO);[s.bez((sin(a)*7,23,cos(a)*7),(sin(a)*11,24,cos(a)*11),(sin(a)*11.6,14-(i%3)*3,cos(a)*11.6),1.3,.6,w,k=1) for i,(a,_,_) in enumerate(ring(5,1,.4))];s.push((0,10,0),ry(.4));eyes(s,3.6,2,10,1.8,0x80e8ff,'mad');s.g('cr');[s.cap(a,b2,.3,.2,s.mat(0x3a1c18)) for a,b2 in(((3,-2,11),(5,-5,10.4)),((5,-5,10.4),(4,-8,10)),((5,-5,10.4),(8,-6,8)))];s.pop()
@d('water_08','空っぽ潜水服','中の人はとっくに上がってしまった。服だけが、まだ潜っている。',70,0xf0c060,'melee','重り靴:j2;圧縮空気:w6;ドリル手:r3.4!bleed')
def _(s,P):
  c=s.mat(0xb08a50);g=s.metal(0xc89a48);b=bip(s,P,leg=11,tor=16,sw=9.4,hip=5,lt=3.2,style='thrust',al=18,hunch=.12);legs(b,'boot',c,s.metal(0x6a6e7c));tors(b,'egg',c,None,dict(CL,amp=.9));arms(b,'tube',c,hand=s.mat(0x5a4030))
  with b.torso():s.g('p');s.box((0,8,8.6),(4,3,1),g,o=.4);[s.el((x*3,8,9.8),.7,s.mat(0xd04040)) for x in(-1,1)];s.g('tk');[s.cap((x*3,2,-9),(x*3,14,-9),2.8,2.8,s.metal(0x5a7a8a)) for x in(-1,1)];s.tor((0,3,0),9,1,s.mat(0x4a2c20))
  with b.head(1.4):H(s,P,'diver',g,s.metal(0x8a6a3a),0x90ffe0)
  s.g('ho');h=b.hc;s.bez(h+A(0,12,-3),h+A(-6,24+sin(P.t)*2,-10),h+A(-14,16,-16),1.1,.9,s.mat(0x3a3a44),**RB);s.g('dr');s.cone(b.hR,b.hR+b.dR*3,2.6,2.8,g);s.cone(b.hR+b.dR*3,b.hR+b.dR*12,2.8,.1,s.metal(0xb8c0cc),disp=RIB,amp=.6,f=.8)
@d('water_09','ふくれ提灯魚','怒ると膨らみ、膨らむとよけいに怒る。',50,0xffe080,'ranged','針とばし:B10,1;ふくれ当たり:a2',fly=1)
def _(s,P):
  k=1+.22*P.w-.16*P.a+.03*P.br;m=s.mat(0xe0b850,pat=SPOTS,pf=.25,pa=.7,pc=0x8a5a28,sss=.4);b=s.mat(0xf8f0d8);f=s.mat(0xf0d080,sss=.6)
  with flo(s,P,13,1.6):
    s.g('b');r=8.8*k;s.el((0,0,0),(r,r*.95,r),m,k=1);s.el((0,-2*k,1.4),(r*.9,r*.78,r*.9),b,k=1)
    for i in range(44):y=1-(i+.5)/22;q=math.sqrt(1-y*y);v=A(sin(i*2.4)*q,y,cos(i*2.4)*q);s.cone(v*r*.95,v*r*(1.12+.3*P.w+.12*P.br),.6,.05,b)
    s.push((0,0,0),ry(.42));eyes(s,4.6*k,2.6,7*k,2,0x60c0ff,'big',.5);s.g('m');s.tor((0,-1,r),1.6+P.j,.8,s.mat(0xe08a70),R=rx(pi/2));s.pop();s.g('t');s.tri((0,0,-r),(0,5,-r-7),(0,-5,-r-7+sin(P.t)),f,th=.4)
    for x in(-1,1):wing(s,x,(x*r*.9,0,0),'fin',f,None,flap(P,.9,0),6)
@d('water_10','泡のお守り','大きな泡の中で育った稚魚。割ると泣きながら怒る。',46,0xa0f0ff,'ranged','泡だま:s3,.35!slow;ぱちん:a2.2+B8,1',fly=1)
def _(s,P):
  w=s.mat(0x90d8f0,spec=1.6,gloss=50,sss=.9);f=s.mat(0xf08a50,spec=.6,pat=STRIPE,pf=.3,pa=.8,pc=0xfff4e8)
  with flo(s,P,13,2.):
    for i in range(3):s.g('r%d'%i);s.tor((0,0,0),10.4-abs(i-1)*.0,.75,w,R=ry(i*1.05+.3)@rx(pi/2+.3*i))
    s.g('hl');s.bez((3,8.4,5),(6.4,6,5.4),(7.6,2,5.6),.9,.3,s.glow(0xffffff));s.push((0,sin(P.t+1),0),ry(.35+.3*sin(P.t))@rx(.3*P.a));s.g('f');s.el((0,0,0),(3.8,5,6),f,k=1);s.el((0,-1,4),(3,3,2.6),f,k=1);[s.tri((0,0,-5),(0,q*6,-10),(sin(P.t*2)*2,q*1.4,-7),f,th=.4) for q in(-1,1)];s.tri((0,4,2),(0,9,-2),(0,4,-4),f,th=.4);eyes(s,2.8,.8,4.2,1.8,0x3060d0,'big',.8);s.el((0,-1.8,6.4),(.9,.6+P.j,.6),s.mat(0x702030));s.pop();[(s.g('b%d'%i),s.tor((sin(P.t*.5+i*2)*13,-6+i*6,cos(P.t*.5+i*2)*9),1.8-i*.3,.4,w,R=ry(.8)@rx(pi/2))) for i in range(3)]
@d('water_11','葉っぱうみうし','背中の葉で光を食べる、羊に似たうみうし。',44,0x90ff90,'ranged','緑の胞子:p2,poison;ひかり返し:b7',fly=1)
def _(s,P):
  m=s.mat(0xe8f0f0,spec=.8,sss=.6);g=s.mat(0x50c070,sss=.5,pat=GRAD,pf=0);t=ph(P)
  with flo(s,P,10,1.5):
    s.g('b');[s.el((0,sin(t+i*.8)*.8,8-i*4),(4-abs(i-1.5)*.6,3.4-abs(i-1.5)*.4,3.6),m,k=2.5) for i in range(5)]
    for i in range(5):
      for x in(-1,1):
        for h in(0,1):a=A(x*(1.6+h),2.4,6-i*3.6);s.g('l');leaf(s,a,a+A(x*(3+h*4),8-h*3+sin(t+i+h),-3-h),2.6,g if (i+h)%2 else s.mat(0x90e070,sss=.5),1)
    with hd(s,(0,0,9),P,.9):s.g('h');s.el((0,2,0),(4,3.4,3.6),m,k=1);[s.bez((x*1.6,4,1),(x*4,8,1),(x*7,8+sin(t)*.6,2),1.2,.9,s.mat(0x4a4a58)) for x in(-1,1)];eyes(s,1.7,2.4,3.2,.8,0,'dot');[s.el((x*3,.8,2.8),(.9,.6,.5),s.mat(0xf0a0b0)) for x in(-1,1)]
@d('water_12','かんむり磯花','王の冠に根をおろした磯ぎんちゃく。触れる者はみな家臣。',52,0xff90c0,'ranged','家臣まねき:q6;しびれ触れ:c2.6,6!shock')
def _(s,P):
  g=s.metal(GOLD);m=s.mat(0xc84a80,sss=.4,spec=.6);p=s.mat(0xffa0c8,sss=.6);t=ph(P);s.g('c');s.cone((0,0,0),(0,5,0),7.4,9,g,o=.4);[s.cone((x*.98,4,z*.98),(x*1.25,12,z*1.25),2,.2,g) for a,x,z in ring(7,8.6)];[s.el((x*1.02,2.6,z*1.02),1.2,s.mat((0x40a0ff,0xff4060)[i%2],spec=1.3)) for i,(a,x,z) in enumerate(ring(7,8.4,.4))]
  l=4*P.a-3*P.w;s.g('b');s.cone((0,3,0),(0,16-P.d*8,l),6.4,7,m,k=1,o=1,**NO);s.el((0,16.4-P.d*8,l),(5.4,1.6,5.4),s.mat(0x5a1838))
  for i,(a,x,z) in enumerate(ring(13,6)):w=sin(t+i*1.3)*1.6;s.g('t%d'%i);s.bez((x,16-P.d*8,z+l),(x*1.9,22+w+4*P.w-P.d*12,z*1.9+l+6*P.a),(x*2.5+w,17+4*(i%2)+8*P.w-6*P.a-P.d*13,z*2.5+l+11*P.a),1.5,1,p,k=.6);s.el((x*2.5+w,17+4*(i%2)+8*P.w-6*P.a-P.d*13,z*2.5+l+11*P.a),1.5,s.mat(0xf8f0a0,emi=.3))
  s.push((0,0,0),ry(.45));eyes(s,2.8,10.4,6.2,1.4,0xfff0a0,'mad');s.pop()
@d('water_13','つぼ入りうつぼ','つぼを何個も割られ、いまのつぼは三代目。',52,0xc0e060,'ranged','とびだし噛み:r5!bleed;つぼの水鉄砲:s1+s2,.2')
def _(s,P):
  c=s.mat(0x9a5a48,pat=CHECK,pf=.14,pa=.6,pc=0xe0c090);m=s.mat(0x8a8a3a,pat=SPOTS,pf=.4,pa=.8,pc=0x3a3a18,spec=.7);s.g('p');s.el((0,7,0),(8.6,8,8.6),c,k=1);s.cone((0,13,0),(0,16.4,0),5,6.2,c,k=1,o=.5);s.tor((0,16,0),6,.9,s.mat(0xe0c090));s.el((0,16.8,0),(5,1.4,5),s.mat(0x140c10),op=1)
  t=sin(ph(P))*2;h=A(t,30-9*P.w-13*P.a-13*P.d,5-6*P.w+18*P.a);s.g('n');s.bez((0,12,0),(-2,28-4*P.a,-7),h,3.6,2.8,m,k=1);[s.tri(lerp((0,18,-3),h,u)+A(0,0,-3),lerp((0,18,-3),h,u)+A(0,3,-7),lerp((0,18,-3),h,u+.25)+A(0,1,-3),s.mat(0xd8c050),th=.4) for u in(.1,.4,.7)]
  with hd(s,h,P,1.):s.g('h');s.el((0,1,0),(3.6,3.6,4),m,k=1);s.cone((0,1.6,2),(0,1.4,9),3,1.5,m,k=1,o=.8);s.push((0,0,1),rx(.15+P.j*.7));s.cone((0,-1,1),(0,-1,8),2.2,1.2,m,o=.7);[s.cone((x*1.3,-.4,3+i*2),(x*1.3,1.8,3.4+i*2),.4,.05,s.mat(0xf4f0dc)) for x in(-1,1) for i in range(3)];s.pop();eyes(s,2.5,3,3,1.1,0xffffff,'slit',.8)
@d('water_14','さんご庭師','自分の枝を刈りそろえるのが趣味の珊瑚。切りくずは凶器。',56,0xff8a70,'melee','枝ばさみ:c2.8,2!bleed;枝の雨:R7,1;根づき:p2,slow')
def _(s,P):
  m=s.mat(0xe8604a,sss=.4);k=s.mat(0xffb090,sss=.5);b=bip(s,P,leg=10,tor=13,sw=5.6,lt=1.8,style='slash',al=15,hunch=.1);legs(b,'root',m);tors(b,'spin',m,k,WA);arms(b,'root',m)
  with b.torso():
    s.g('br')
    for i,(a,x,z) in enumerate(ring(7,1,.2)):e=A(x*(9+i%3),20+(i*5%7),z*6-3);s.bez((x*3,10,z*2),(x*9,12,z*6-2),e,1.6,1,m,k=.8);[(s.bez(lerp((x*3,10,z*2),e,.7),e+A(q*2,-2,1),e+A(q*4,3,1),.9,.6,m,k=.5),s.el(e+A(q*4,3.4,1),1.1,k)) for q in(-1,1)];s.el(e,1.3,k)
  with b.head(1.):H(s,P,'mask',s.mat(0xffe0c8),m,0xffffff,st=0);[(s.bez((x*2,8,0),(x*4,13,-1),(x*7,16,0),1.2,.7,m,k=.5),s.el((x*7,16.4,0),1.1,k)) for x in(-1,0,1)]
  tool(s,'scis',b.hR,b.dR,k=.75,m2=s.mat(0x40a0a0))
@d('water_15','どろ跳ね小僧','泥の上なら誰にも負けない、二本足のむつごろう。',50,0xc0a080,'melee','どろはね:c2.4,2.4!slow;ぬるり滑り:d6,1.1')
def _(s,P):
  m=s.mat(0x7a7a6a,pat=DOTS,pf=.3,pa=.8,pc=0x60d8ff,spec=.8,gloss=26);b_=s.mat(0xd8ccb0);b=bip(s,P,leg=9,tor=12,sw=6,lt=2,style='claw',al=12,hunch=.34);legs(b,'web',m,b_);tors(b,'pear',m,b_);arms(b,'fin',m,s.mat(0x50b8e8,sss=.6))
  with b.torso():s.g('fn');[s.tri((0,11-i*3,-4),(0,15-i*3+sin(P.t+i),-11),(0,8-i*3,-5),s.mat(0x50b8e8,sss=.6),th=.4) for i in range(3)];s.bez((0,1,-3),(0,-2,-10),(4+sin(P.t),1,-15),2.6,.6,m,k=1)
  with b.head(1.1):s.g('h');s.el((0,3,0),(6,4,5.4),m,k=1);s.el((0,1.4,2),(5.4,2,4.4),b_,k=.6);[s.el((x*2.6,7.4,1),2,m,k=.6) for x in(-1,1)];eyes(s,2.8,7.8,2.4,1.5,0xffb040,'big',.4);mouth(s,2,5,4,P,0)
@d('water_16','歩きふんすい','神殿の中庭から歩いて出てきた噴水。止め方をだれも知らない。',58,0x80d8ff,'ranged','噴き上げ:t1.5,3;しぶき輪:B12,1;みずびたし:p2,slow')
def _(s,P):
  st=s.mat(0xb8b8c8);w=s.mat(0x60c0f8,spec=1.5,gloss=46,sss=.8);g=s.mat(0x5a8a6a)
  with walk(s,P,4,7,5,st,st,2,'ball',o=pi/4):
    s.g('b');s.cone((0,0,0),(0,4,0),8,13,st,o=.8);s.tor((0,4,0),12.6,1.2,st);s.el((0,4.4,0),(11.6,1,11.6),w);s.cone((0,3,0),(0,14,0),3,2,st,o=.5);s.cone((0,13,0),(0,16,0),2.4,7.4,st,o=.6);s.el((0,16.4,0),(6.6,.9,6.6),w);j=1+.5*P.w+.08*P.br;s.g('w');[s.bez((0,16,0),(x*.6,26*j-(1-1)*3,z*.6),(x*1.2,5,z*1.2),1.2,1.2,w,k=.8) for a,x,z in ring(6,9,.3)];s.cap((0,16,0),(0,22*j,0),1.6,1.2,w,k=1);s.push((0,0,0),ry(.42));s.g('f');s.el((0,9,2.2),(3.4,3.8,2.4),st,k=.6);eyes(s,1.4,9.8,4.4,.8,0x40a0ff,'sad');s.el((0,7.4,4.5),(.9,.7+P.j,.5),s.mat(0x1c2438));s.pop();[strand(s,(x,4,z),P,6,g,1,x*.1,z*.1,a) for a,x,z in ring(3,12.6,.2)]
@d('water_17','三つまた漁師','獲物を選ばない漁師。人の重さなら銛二本。',58,0x70c0a0,'melee','三つまた突き:r4.6!bleed;投網:p1,slow;銛なげ:s1')
def _(s,P):
  m=s.mat(0x4a8a8a,spec=.6);f=s.mat(0xe0a050,sss=.5);n=s.mat(0xd8d0a8);b=bip(s,P,leg=14,tor=13,sw=6.8,lt=2,style='thrust',hunch=.22);legs(b,'web',m,f);tors(b,'vee',m,None,SC_);arms(b,'scale',m,f)
  s.g('nt');[s.bez(b.T((-6,14,2)),b.T((-9,6-i*2,5)),b.T((3+i*2,2-i*2,6)),.4,.4,n) for i in range(4)];[s.bez(b.T((-7+i*3,12-i*2,4)),b.T((-7+i*3,6,7)),b.T((-9+i*3,-2,5)),.35,.35,n) for i in range(5)]
  with b.head(1.05):H(s,P,'fish',m,f,0xffe040)
  tool(s,'trident',b.hR,b.dR,s.metal(0x90c8c0),k=1.,L_=15)
@d('water_18','ほら貝入道','頭がほら貝の僧。吹くたびに床が水びたしになる。',68,0xe0c0a0,'melee','大ほら:v3;数珠なげ:s4,.2;錫杖つき:r4')
def _(s,P):
  sh=s.mat(0xe0b890,pat=STRIPE,pf=.22,pa=.6,pc=0x9a5a4a,spec=.7);r=s.mat(0x2c5a6a);sk=s.mat(0x7ab0a8);b=bip(s,P,leg=13,tor=17,sw=9,lt=2.6,style='staff',hunch=.08);gown(b,r,s.mat(0xe0c060),11);tors(b,'egg',s.mat(0xd8a040),None,CL);arms(b,'sleeve',r,sk)
  with b.torso():s.g('bd');[s.el((sin(a)*8,13-abs(cos(a/2))*-3-6*(1+cos(a))/2,cos(a)*7.4),1.5,s.mat(0x5a2c30,spec=.9)) for a,_,_ in ring(13)]
  with b.head(1.25):
    s.push((0,3,0),rx(.2));s.g('h');[s.el((0,1+i*2.6,-1-i*1.6),(6.2-i*1.2,3.2-i*.4,6-i*1.2),sh,k=.4) for i in range(5)];[s.cone((sin(a)*5.4,2.4,cos(a)*5.4-1),(sin(a)*8.6,5,cos(a)*8.6-1),1.2,.1,sh) for a,_,_ in ring(7)];s.el((0,.6,5),(3.8,4,2.4),s.mat(0xf0c0b0),k=.6);s.el((0,.6,6.6),(2.9,3,2),s.mat(0x24101c),op=1);s.g('i');s.el((0,.4,4),(3,3,1.4),s.mat(0x24101c));eyes(s,1.2,1,5.4,.8,0xffe070);s.pop()
  h=b.hR;s.g('sf');s.cap(h-A(0,h[1]-1,0),h+A(0,16,0),.8,.8,s.mat(WOOD));s.tor(h+A(0,19,0),3.4,.7,s.metal(GOLD),R=rx(pi/2));[s.tor(h+A(x*3,16.6,0),1.2,.35,s.metal(GOLD),R=rx(pi/2)) for x in(-1,1)]
@d('water_19','藻かぶり熊','沈んだ森の熊。毛はもう全部、藻になっている。',70,0x70b060,'melee','藻の抱擁:c2.6,3!slow;どしん:j2.4')
def _(s,P):
  m=s.mat(0x3a6a44);l=s.mat(0x6aa050);b_=s.mat(0xb8b08a);b=bip(s,P,leg=9,tor=19,sw=11,hip=5.4,lt=3.4,style='claw',al=20,hunch=.24);legs(b,'fur',m,b_);tors(b,'pear',m,None,FU);arms(b,'fur',m,b_);[strand(s,b.T((x,y,z)),P,ln,l if i%2 else m,1.5,x*.15,z*.3,i,'s%d'%i) for i,(x,y,z,ln) in enumerate(((8,19,4,16),(-8,19,4,14),(4,18,8,11),(-4,16,9,13),(10,16,-2,15),(0,12,10,11),(-10,15,0,13)))]
  for p,q in((b.elR,1),(b.elL,2),(b.hR,3)):[strand(s,A(*p)+A(j*1.6,0,1),P,9,l,1.1,0,0,q+j,'t%d%d'%(q,j)) for j in(-1,1)]
  with b.head(1.25):s.g('h');s.el((0,4,0),(5.2,4.8,4.8),m,k=1,**FU);s.el((0,2.4,4),(2.6,2.2,2.6),b_,k=.8);s.el((0,3.4,6.4),(1.1,.8,.7),s.mat(DARK));[s.el((x*4,8,-.6),(1.8,1.8,1),m) for x in(-1,1)];eyes(s,2,5,4,.8,0xfff080);mouth(s,1,5.4,1.6,P,4);s.g('st');s.el((-2,9.4,1),(2.6,1.2,2.6),s.mat(0xf08a70),**WA)
@d('water_20','唐獅子ころばし','門の左右にいた獅子の、水に沈んだほう。玉をまだ離さない。',70,0x80c8e0,'melee','玉ころがし:d6,2;獅子がえり:a2.6;わうん:w6')
def _(s,P):
  st=s.mat(0x5a9aa0,spec=.4);c=s.mat(0x3a6a88);g=s.metal(GOLD);q=quad(s,P,L=15,H=14,ch=8,hp=6.6,w=5.4,lt=2.7,neck=(4,6),stride=5);qbody(q,'bulk',st,None,NO);qlegs(q,'pillar',st,g);a=q.B+A(0,5,-5);s.g('t');[s.el(a+A(sin(i*1.3)*3,4+cos(i*1.3)*3,-2),2.4,c,k=.4) for i in range(5)]
  with q.head(1.35):s.g('h');s.box((0,2.4,1),(5,4.4,4.6),st,o=2);s.el((0,1.4,5),(3.6,2.4,2.4),st,k=1);s.el((0,2.8,7),(1.4,1,.8),c);mouth(s,-.4,6,3,P,6,h=1.3);eyes(s,2.4,4.6,5,1.4,0xffe060,'big');[s.el((sin(a)*6,3+cos(a)*6,-1.4),2.3,c,k=.4) for a,_,_ in ring(11,1,0,2.3)];[s.cap((x*1,6.4,5),(x*4,7.4,3.4),.9,.7,c) for x in(-1,1)]
  s.g('bl');p=A(4,4.4,q.F[2]+9+6*P.a);s.push(p,rx((P.ph or 0)+P.a*3));s.tor((0,0,0),3.2,1.5,g);s.tor((0,0,0),3.2,1.5,s.mat(0xc84040),R=rz(pi/2));s.el((0,0,0),4,g);s.pop()
@d('water_21','二刀かわうそ','貝割り石のかわりに、二本の短刀を抱いて寝る。',50,0xd8a878,'melee','貝割り二連:c2.2,1.8+c2.2,1.8!bleed;水くぐり:k1.4')
def _(s,P):
  m=s.mat(0x7a5238);b_=s.mat(0xe0c8a0);c=s.mat(0x2c5a9a);b=bip(s,P,leg=8,tor=16,sw=5.6,lt=2,style='slash',al=13,hunch=.2);legs(b,'fur',m,m);tors(b,'egg',m,b_,dict(FU,amp=.6));arms(b,'fur',m,m)
  with b.torso():s.g('b');s.el((0,8,3),(3.6,7,3),b_,k=.6);s.tor((0,3,0),5.6,1.2,c,**CL);s.bez((0,1,-4),(0,-5,-9),(5+sin(P.t)*2,-6,-13),2.4,1,m,k=1)
  with b.head(1.):s.g('h');s.el((0,3.4,0),(4.8,4,4.6),m,k=1);s.el((0,2,3.4),(2.8,1.8,2),b_,k=.6);s.el((0,2.8,5.2),(1,.7,.6),s.mat(DARK));eyes(s,2.2,4.4,3.4,.9,0,'dot');[s.el((x*4.2,5.8,-1),1.3,m) for x in(-1,1)];s.tor((0,6.6,0),4.4,.7,c,**CL);[strip(s,(0,6,-4.4),P,6,1,c,-3,x) for x in(0,1)]
  tool(s,'blade',b.hR,b.dR,s.metal(0xb0d8e8),k=.72,L_=13);tool(s,'blade',b.hL,(-.2,.6,.8),s.metal(0xb0d8e8),k=.72,L_=13)
@d('water_22','あめんぼ飛脚','水面をけって手紙を運ぶ。宛先不明の客は蹴り落とす。',56,0xf0b060,'melee','つっ走り:d8,.9;長あし払い:c3.4,1.8')
def _(s,P):
  m=s.mat(0x4a3a50,spec=.7);r=s.mat(0xe07038);w=s.mat(0xf0e8d0)
  with walk(s,P,6,15,13,m,s.mat(0xb08a50),.8,'claw',R0=2.6,up=.7):
    s.g('b');s.el((0,1,0),(2.8,3,8),m,k=1);s.el((0,3.4,-1),(3.4,2.4,5.4),r,**CL);s.g('bx');s.box((0,7,-5),(3,3.4,3),s.mat(0xb0804a),o=.4);s.box((0,7,-5),(.6,3.6,3.2),s.mat(0xc83838),o=.2);s.push((0,1,7),I3)
    with hd(s,(0,0,0),P,.95):s.g('h');s.el((0,3,0),(3.4,3.6,3.4),m,k=1);eyes(s,2.4,4,2,1.6,0xffe080,'glow',.7);s.cone((0,1.6,2.4),(0,-1.4,8),.8,.1,s.mat(0xc8a060));s.tor((0,5.4,0),3.6,.8,w,**CL);[strip(s,(2.4,5.2,-2.6),P,7,.9,w,-4,x*2) for x in(0,1)]
    s.pop();s.g('lt');s.box((6,6+sin(P.t),6+4*P.a),(2.6,.25,1.8),w,R=rz(.4)@ry(.5),o=.1);s.el((6,6.4+sin(P.t),6+4*P.a),.6,s.mat(0xc83838))
@d('water_23','ふか頭','鮫の頭に、鍛えた人の体。本人は逆だと言い張る。',60,0x90a8c8,'melee','かみ砕き:r3!bleed;背びれ切り:d6,1.2;血のにおい:k1.6')
def _(s,P):
  m=s.mat(0x5a7898,spec=.6,gloss=20);w=s.mat(0xe0e8ec);b=bip(s,P,leg=13,tor=15,sw=9,lt=2.5,style='claw',al=16,hunch=.36);legs(b,'bell',s.mat(0x3a3a4a),m);tors(b,'vee',m,w);arms(b,'claw',m,w)
  with b.torso():s.g('bl');s.el((0,8,4),(5.4,6.4,3.4),w,k=.8);s.g('fi');s.tri((0,16,-5),(0,22,-13),(0,7,-7),m,th=.9)
  with b.head(1.2):s.g('h');s.el((0,4,1),(4.6,4.4,6),m,k=1);s.cone((0,5,4),(0,5.6,13),4,.8,m,k=2,o=.6);s.el((0,2,3),(3.8,2.4,4.6),w,k=.6);s.el((0,2,7),(3.2,1+P.j*1.8,3.6),s.mat(0x6a1c2c),op=1);[(s.cone((x*2.4*cos(u),3.2+P.j,6+u*3),(x*2.4*cos(u),1-P.j*.2,6.6+u*3),.5,.05,w),s.cone((x*2.2*cos(u),.6-P.j,5.6+u*3),(x*2.2*cos(u),2.4-P.j,6+u*3),.45,.05,w)) for x in(-1,1) for u in(0,.45,.9)];eyes(s,4,5.4,4,.7,0xffffff,'dot',1.2);[s.cap((x*4.6,3+i,-1-i*1.4),(x*4.4,.4+i,-1-i*1.4),.25,.25,s.mat(0x2c3c54)) for x in(-1,1) for i in range(3)]
@d('water_24','はす傘ひめ','はすの葉を傘にした、つぼみの中の娘。',52,0xffb0d8,'ranged','花びら舞い:B9,2,s;傘のしずく:l2!slow')
def _(s,P):
  g=s.mat(0x4a9a58);p=s.mat(0xf0a0c8,sss=.6);w=s.mat(0xfff0f4,sss=.6);sk=s.mat(0xd8f0d0);q=sin(P.t);o=.55+.1*P.br+.5*P.a-.35*P.w
  with hop(s,P,0,2.5):
    s.g('p');[s.bez((x*.3,1,z*.3),(x*(.9+o*.5),6,z*(.9+o*.5)),(x*(.6+o),13-o*5,z*(.6+o)),2.6,.4,(p,w)[i%2],k=.4,bul=.9) for i,(a,x,z) in enumerate(ring(11,8))];s.g('b');s.cone((0,2,0),(0,13,0),3.4,2.4,s.mat(0x90d8a0),k=1)
    with hd(s,(0,12,0),P,.9):H(s,P,'face',sk,None,0xe060a0,fem=1,brow=0x4a8a58);hairs(s,P,s.mat(0xf890c0),11,8)
    s.g('u');h=A(8,12+4*P.w,4+6*P.a);s.bez((2,10,1),(7,8,2),h,.9,.7,sk);s.bez(h-A(0,10,0),h+A(0,8,0),h+A(-5,17+q*.5,-3),.7,.6,g);s.push(h+A(-5,17+q*.5,-3),rx(.15+.5*P.a)@rz(.1*q));s.cone((0,1.8,0),(0,-.6,0),1,12,g,o=.3,disp=RIB,amp=.3,f=.3);[s.el((x,-1.6,z),(.7,1.2,.7),s.glow(0xa0f0ff)) for a,x,z in ring(3,11.6,q*.3)];s.pop()
@d('water_25','水くみ婆','頭のかめに、海を少しずつ汲み出している。',58,0x90b8e0,'ranged','海の水かけ:w6!slow;しわがれ呪い:h1!curse;ひしゃく打ち:c2.2,2')
def _(s,P):
  r=s.mat(0x5a4a7a);w=s.mat(0x50b0e8,spec=1.4,gloss=44,sss=.8);c=s.mat(0xc88a58,pat=STRIPE,pf=.2,pa=.7,pc=0x5a2c28);sk=s.mat(0x9ab0a0);b=bip(s,P,leg=10,tor=12,sw=6,lt=1.7,style='staff',hunch=.45);gown(b,r,s.mat(0xc0a060),9,tat=1);tors(b,'coat',r,c);arms(b,'sleeve',r,sk)
  with b.head(1.05):
    H(s,P,'face',sk,None,0xf0d040,brow=0xe0e0e0);s.g('n');s.bez((0,3.6,4),(0,3,7.6),(0,1,7),1.2,.6,sk);hairs(s,P,s.mat(0xd0d0d8),13,9,1.2,3,.4);s.push((0,10,-.6),rx(-.1));s.g('k');s.tor((0,-1,0),3.4,1.1,s.mat(0xe0d0a0),**CL);s.el((0,4,0),(5.6,5.4,5.6),c,k=1);s.cone((0,8,0),(0,11,0),3.4,4.6,c,k=1,o=.4);s.g('w');s.el((0,11.2,0),(4.2,1.2,4.2),w);s.bez((3,11,2),(7,11,3),(7,1+sin(P.t),3.6),1.1,.7,w);s.pop()
  tool(s,'ladle',b.hR,b.dR+A(0,0,.2),s.mat(WOOD),k=.8,L_=12)
@d('water_26','鐘やどかり','沈んだ鐘を背負うやどかり。歩くたび、水の底で時を告げる。',58,0xd8c070,'melee','底の鐘:v2!slow;はさみ割り:c2.4,1.6;引きこもり:S16')
def _(s,P):
  g=s.metal(0x7a9a70,pat=SPOTS,pf=.25,pa=.7,pc=0xb08a40);m=s.mat(0xd86848,spec=.6);b=s.mat(0xf0d8b0)
  with walk(s,P,6,12,6,m,b,1.2,'claw',hz=2,up=.8):
    s.push((0,3,-3),rx(-.55-.25*P.w+.3*P.a));s.g('be');s.cone((0,0,0),(0,14,0),10,5,g,o=1.4,k=1);s.el((0,14,0),(5,3.4,5),g,k=1);s.tor((0,0,0),10,1.3,g);s.tor((0,5,0),8.7,.5,g);s.tor((0,18,0),1.8,.6,g,R=rx(pi/2));s.el((0,0,0),(8.6,1.4,8.6),s.mat(0x140c10),op=1);[s.cone((sin(a)*8,y,cos(a)*8),(sin(a)*9.4,y+.6,cos(a)*9.4),1.2,.6,b) for a,y in((.3,7),(.8,9),(1.3,5),(-.3,4))];s.pop()
    s.g('h');s.el((0,2,8),(4.6,3.4,4.4),m,k=1);s.push((0,0,8),ry(.35));[s.cap((x*1.8,4,1),(x*2.4,9,2.6),.6,.5,m) for x in(-1,1)];eyes(s,2.4,9.8,3,1.4,0,'dot');s.pop()
    for x,k in((1,1.4),(-1,.9)):e=A(x*8,1+8*P.w,15+5*P.a);s.g('c%d'%x);s.cap((x*4,1,9),e,1.6,2,m,k=.5);[s.bez(e,e+A(q*3.4*k,1,3*k),e+A(q*.6*k,1,8*k),2*k,.2,m,k=.5) for q in(-1,1)]
@d('water_27','宝石かわせみ','くちばしを水に刺すつもりで、人を刺す。',46,0x40d0ff,'flyer','さかおとし:d8,.8!bleed;しぶき散らし:s3,.3',fly=1)
def _(s,P):
  m=s.mat(0x1c7ad8,spec=.9,gloss=26);o=s.mat(0xf08a38);w=s.mat(0x40d0e8,spec=.9)
  with flo(s,P,14,2):
    s.push((0,0,0),rx(-.35+.5*P.a));s.g('b');s.el((0,0,0),(4.4,6,5),m,k=1,**FE);s.el((0,-.6,2),(3.6,5,3.8),o,k=1);[s.cone((x,-4,-3),(x*1.6,-11,-5),1.4,.5,w) for x in(-1,0,1)];s.push((0,6.4,1.4),ry(.35));s.g('h');s.el((0,1.6,0),(4.2,4,4.2),m,k=1);s.el((0,-.6,2.6),(2.6,2,2.2),s.mat(0xffffff),k=.6);s.cone((0,1.4,3),(0,.4,15),1.5,.08,s.mat(0x2c2430,spec=.8),o=.1);eyes(s,2.8,2.4,2.4,1.1,0,'dot',.9);[s.bez((x*.6,4.6,-2),(x,8,-5),(x*1.6,6.6,-9),1,.1,w) for x in(-1,0,1)];s.pop();s.pop()
    for x in(-1,1):wing(s,x,(x*3.6,3,0),'feath',m,w,flap(P,.9),14)
@d('water_28','さまよう舵輪','船が沈んでも、舵輪だけが航路を守っている。',56,0xe0b060,'flyer','面舵いっぱい:c3.2,3;とりかじ当て:d6,1.6;羅針の光:x5',fly=1)
def _(s,P):
  w=s.mat(0x8a5230,pat=LINES,pf=.3,pa=.4,pc=0x4a2414);g=s.metal(GOLD);t=P.t*.5+P.a*2-P.w*1.6+(P.ph or 0)*.3
  with flo(s,P,17,1.6):
    s.push((0,0,0),ry(.3));s.push((0,0,0),rz(t));s.g('w');s.tor((0,0,0),9.6,1.6,w,R=rx(pi/2),fl=1.2);s.tor((0,0,.6),9.6,.6,g,R=rx(pi/2));[(s.cap((x*2,z*2,0),(x*9,z*9,0),.9,.9,w),s.cap((x*10,z*10,0),(x*15,z*15,0),.9,1.3,w),s.el((x*15.4,z*15.4,0),1.4,w)) for a,x,z in ring(8)];s.pop()
    s.g('c');s.el((0,0,0),(4.4,4.4,2.4),g);s.eye((0,0,1.6),2.4,0x40c0ff,(.1,0,1),glow=0);s.g('sw');[strand(s,(x,-6,0),P,9+abs(x),s.mat(0x4a8a5a),1.1,0,-2,x) for x in(-7,-2,5)];s.pop()
@d('water_29','骨飛びうお','食べ終わった骨が、皿の上から飛び立った。',48,0xf0f0d0,'flyer','骨ばらい:c2.4,2.4!bleed;小骨ふぶき:s5,.2',fly=1)
def _(s,P):
  b=s.mat(BONE,spec=.4);t=ph(P)
  with flo(s,P,14,1.8):
    p=[A(sin(t-i*.6)*(.3+i*.35),0,6-i*3) for i in range(8)];s.g('s');[s.cap(p[i],p[i+1],.9,.8,b) for i in range(7)];
    for i in range(1,7):l=6.4-i*.7;s.g('r%d'%i);[s.bez(p[i],p[i]+A(x*1.4,q*l*.7,-1),p[i]+A(x*.6,q*l,-3),.55,.15,b) for x in(-1,1) for q in(1,-1)]
    s.g('t');[s.cone(p[7],p[7]+A(0,q*7,-5),1,.15,b) for q in(-1,-.4,.4,1)]
    with hd(s,(0,-3.6,8),P,1.2,.35):H(s,P,'skelfish',b,None,0x60e0ff,bone=0xf0e8d0)
    for x in(-1,1):s.g('w%d'%x);f=flap(P);[s.bez((x*1.4,1,3),(x*(6+i),5+f*8-i,1-i),(x*(13-i*1.4),6+f*14-i*4,-2-i*2),.6,.12,b) for i in range(4)]
@d('water_30','うに砲台','動かない。動く必要がない。',50,0xa080e0,'ranged','全方位とげ:B14,1;ねらい撃ち:s1!poison;とげ床:p2,bleed')
def _(s,P):
  m=s.mat(0x2c2448,spec=.8);t=s.mat(0x7a5ab8,spec=.8);k=1-.16*P.w+.2*P.a-.3*P.d;o=A(0,8*(1-.3*P.d),0);s.g('b');s.el(o,8,m)
  for i in range(80):y=1-(i+.5)/43;q=math.sqrt(max(0,1-y*y));v=A(sin(i*2.4)*q,y,cos(i*2.4)*q);l=(15+3*sin(i*1.7)+sin(P.t+i)*.6)*k;s.cone(o+v*6,o+v*l,.75,.06,t if i%3 else m) if o[1]+v[1]*l>0 else 0
  s.g('e');d2=A(.62,.18,.77);s.eye(o+d2*7.6,3.,0xffe040,d2,glow=0,slit=True)
@d('water_31','ひとで占い師','五本の腕で運勢を占う。凶しか出ない。',52,0xffa060,'ranged','凶の札:s5,1.256!curse;腕ひとつ投げ:l1;ひろがる星:x4')
def _(s,P):
  m=s.mat(0xe87848,pat=DOTS,pf=.3,pa=.6,pc=0xffe0a0);t=ph(P);b=(abs(sin(t))*1.4 if P.ph is not None else 0);s.push((0,13+b+P.br*.3-P.d*9,P.a*6-P.w*3),ry(.3)@rx(.1+.3*P.a-.2*P.w+1.1*P.d)@rz(.08*sin(t)))
  s.g('b')
  for i,(a,x,z) in enumerate(ring(5)):q=sin(t+i*1.5)*1.2+(4 if P.w and i in(1,4) else 0);s.bez((0,0,0),(x*8,z*8,1),(x*14+q*z,z*13.4+q*.4,3+4*P.a),5.4,1.5,m,k=2,**WA)
  s.g('or');s.tor((0,0,4),4.4,1,s.metal(GOLD),R=rx(pi/2));s.el((0,0,4),3.8,s.mat(0x9070f0,emi=.5,spec=1.4,hi=0xffffff));s.eye((0,0,6.6),1.7,0xfff0a0,(0,0,1),glow=0,slit=True);s.pop();s.g('cd');[s.box((sin(P.t*.4+i*1.57)*16,16+4*sin(P.t+i),cos(P.t*.4+i*1.57)*13),(1.7,2.6,.25),s.mat((0xf0e8d8,0xc83848)[i%2]),R=ry(i+P.t*.3),o=.1) for i in range(4)]
@d('water_32','石の白鳥','水盤の彫刻だった白鳥。石なのに、いちばん優雅に泳ぐ。',58,0xe0e8ff,'melee','くび薙ぎ:c3,2.2;石つぶて羽:s4,.2;かたい抱卵:S20')
def _(s,P):
  st=s.mat(0xd0d0dc,spec=.4,pat=VEIN,pf=.12,pa=.5,pc=0x7a8098);w=s.mat(0x60b8f0,spec=1.4,sss=.8);g=s.metal(GOLD)
  with hop(s,P,0,1.6,.6):
    s.g('w');s.tor((0,1,0),10,1.6,w);s.g('b');s.el((0,7,-1),(7,6,10),st,k=1);s.bez((0,8,-9),(0,11,-13),(0,15,-14),3.6,.4,st,k=2)
    for x in(-1,1):s.g('w%d'%x);[s.bez((x*4,8,4-i*2),(x*(9+3*P.w),13+i*1.4+5*P.w,1-i*3),(x*(7+5*P.w),17-i*2+7*P.w,-8-i*2),2.4,.5,st,k=.8,bul=.5) for i in range(4)]
    s.g('n');h=A(0,25-7*P.a-3*P.w,9+9*P.a-4*P.w);s.bez((0,9,7),(0,14,15),(0,22-5*P.a,7+4*P.a),3,2,st,k=1.5);s.cap((0,22-5*P.a,7+4*P.a),h,2,2,st,k=1)
    with hd(s,h,P,.9):s.g('h');s.el((0,1,.6),(3,3,3.8),st,k=1);s.cone((0,.6,3),(0,-.6,9),1.7,.5,g);s.el((0,2,4),(1.2,1.4,1.2),s.mat(0x3a3a4a));eyes(s,2,1.6,2.6,.8,0x60c0ff);cap_(s,'crown',g,s.mat(0x4080e0),2.6)
@d('water_33','はき戻し海鼠','内臓を投げて逃げる。投げられたほうは忘れられない。',46,0xe08090,'melee','はらわた投げ:l1!poison;のしかかりなまこ:d3,1.8')
def _(s,P):
  m=s.mat(0x6a4a5a,spec=.7);n=s.mat(0xe0a0a8,sss=.6);p=snake(P,6,5,1.4,5,5);rope(s,p,5.6,m,None,.35,D=WA,k=2);s.g('w');[s.cone(q+A(x*3.6,3.4,0),q+A(x*5.6,7,0),1.2,.2,n) for i,q in enumerate(p) for x in(-1,1) if i]
  with hd(s,p[0]+A(0,-2,3),P,1.):s.g('m');s.el((0,2,0),(4.8,4.8,3.6),m,k=1);s.el((0,2,3.6),(2.6+P.j,2.6+P.j,2),s.mat(0x3a1020),op=1);[s.bez((sin(a)*2.6,2+cos(a)*2.6,2.6),(sin(a)*5,2+cos(a)*5,5),(sin(a+.4)*(7+P.a*3),2+cos(a+.4)*(7+P.a*3)+sin(P.t+a),6+5*P.a),1,.4,n,k=.3) for a,_,_ in ring(8)];eyes(s,3.4,6.4,1.6,1.,0xffff90)
@d('water_34','よろい船虫','甲板の下に千年いた虫。板よりかたくなった。',42,0x90a0b8,'melee','甲ころがり:d6,1.4')
def _(s,P):
  m=s.metal(0x5a6a80);l=s.mat(0xc0b090);p=snake(P,8,3.2,1.2,2,4.4)
  for i,q in enumerate(p):s.g('s%d'%i);w=7.4-abs(i-3)*.9;s.el(q,(w,4.6-abs(i-3)*.5,2.8),m,k=.2);[(s.cap(q+A(x*w*.8,-1,0),q+A(x*(w+2.6),-1.4,0),.6,.5,l),s.cone(q+A(x*(w+2.6),-1.4,0),A(q[0]+x*(w+3.4),0,q[2]+sin((P.ph or 0)+i+x)*1.4),.5,.1,l)) for x in(-1,1)]
  s.push(p[0]+A(0,-1,1.4),ry(.3));s.g('h');s.el((0,1,0),(5,3.4,2.8),m,k=.5);eyes(s,3.4,1.8,1.6,1.3,0xffd040,'glow',.6);[s.bez((x*2,2,2),(x*6,5,6),(x*10+sin(P.t),1,9),.5,.12,l) for x in(-1,1)];s.pop();[s.bez(p[-1],p[-1]+A(x*3,1,-3),p[-1]+A(x*5,2,-8),.7,.1,l) for x in(-1,1)]
@d('water_35','えび大将','ゆでると赤くなると聞いて、自分で赤く塗った。',58,0xff7050,'melee','ひげ鞭:c3.6,1.4;三段突き:r3.6+r3.6;しりとび退き:w5')
def _(s,P):
  m=s.mat(0xd84830,spec=.8,gloss=24);w=s.mat(0xf8d8c0);g=s.metal(GOLD);b=bip(s,P,leg=11,tor=15,sw=6.4,lt=1.7,style='thrust',hunch=.18);legs(b,'stick',m,w);
  with b.torso():s.g('t');[s.el((0,1+i*3,-.4*i),(5+i*.5,2.4,4.6+i*.3),m,k=.2) for i in range(5)];[s.cap((x*3,1+i*3,4),(x*4.4,-.4+i*3,7),.45,.3,w) for x in(-1,1) for i in range(4)];s.bez((0,1,-3),(0,-3,-9),(0,2,-14),4.2,2,m,k=1,**RB);[s.bez((0,2,-14),(x*2,5,-17),(x*4,7,-18),1.6,.5,m,bul=.5) for x in(-1.4,0,1.4)]
  arms(b,'stick',m,w)
  with b.head(1.05):H(s,P,'kabuto',m,g,0xffe040);s.g('hg');[s.bez((x*2,4,5),(x*8,16,8),(x*16,8+sin(P.t+x)*2,-4),.7,.15,m) for x in(-1,1)]
  tool(s,'trident',b.hR,b.dR,g,m,k=.95,L_=14)
@d('water_36','みずでっぽう長','口から撃つ水は、百歩先の葉も落とす。',56,0x80e0f0,'ranged','百歩撃ち:b10;水だま三つ:s3,.14;みはりの目:k1.2')
def _(s,P):
  m=s.mat(0xd8d8b0,pat=STRIPE,pf=.16,pa=.9,pc=0x3a3a3a,spec=.6);f=s.mat(0xe0b040,sss=.5);c=s.mat(0x4a5a3a);b=bip(s,P,leg=13,tor=12,sw=6,lt=1.7,style='hold',al=12,hunch=.2);legs(b,'boot',c,s.mat(0x3a2c20));tors(b,'coat',c,f);arms(b,'fin',m,f)
  with b.head(1.1):s.g('h');s.el((0,5,-1),(3.6,5.4,6),m,k=1);s.cone((0,4.4,3),(0,4+2*P.w,12-P.a*2),2.6,1.3,m,k=1.4,o=.5);s.tor((0,4+2*P.w,12-P.a*2),1.3,.5,f,R=rx(pi/2));s.tri((0,9,0),(0,14,-6),(0,7,-7),f,th=.4);eyes(s,3.1,6.4,2.2,1.7,0x40a0c0,'big',.8);s.g('ct');s.el((0,10,-.6),(4.2,1.8,4.4),c);s.cone((0,9.4,3),(0,9,6.4),3.4,2.6,c,o=.2)
  with b.torso():s.g('tk');s.cap((0,2,-7),(0,12,-7),3.4,3.4,s.mat(0x60b8e8,spec=1.4,sss=.6));s.bez((0,14,-7),(6,20,-4),(4,18,3),.7,.6,s.mat(DARK),**RB)
@d('water_37','竪琴のうみへび姫','歌がうまいのではない。聞いた者が、ほかの歌を忘れるのだ。',66,0xb0a0ff,'ranged','忘れ歌:h2!curse;音の波:v3;尾びれ打ち:c3,2')
def _(s,P):
  m=s.mat(0x3a8aa8,pat=GRAD,pf=0,spec=.8);sk=s.mat(0xc8e0e8);h_=s.mat(0x6a4ad0);t=sin(ph(P));y=20-P.d*12+P.br*.4;z=P.a*6-P.w*3;p=[A(sin(i*.9)*(3+i*1.3),max(1.8,y-3-i*3.4),cos(i*.9)*(2+i)-3+z*.5) for i in range(9)];rope(s,p,4,m,None,.8,D=SC_);s.g('fl');[s.tri(p[-1],p[-1]+A(x*7,4+t,-5),p[-1]+A(x*1,1,-7),s.mat(0x90e0e0,sss=.6),th=.4) for x in(-1,1)]
  s.push((0,y,z),rx(.14*P.a-.14*P.w));s.g('b');s.el((0,0,0),(4.2,4,3.6),m,k=1.5,**SC_);s.el((0,6,0),(3.8,4.4,3),sk,k=2);[s.el((x*1.7,7.4,2.2),(1.8,1.7,1.4),s.metal(0xe0c070)) for x in(-1,1)];s.g('ar');hp_=A(4,7,8);[s.bez((x*4,9,0),(x*8,5,3),hp_+A(x*2-2,x*2,0),1.1,.8,sk) for x in(-1,1)]
  g=s.metal(GOLD);s.g('hp');s.bez(hp_+A(0,-6,0),hp_+A(5,2,2),hp_+A(3,9,0),1,.9,g);s.bez(hp_+A(3,9,0),hp_+A(-2,12,0),hp_+A(-5,6,0),.9,.7,g);s.bez(hp_+A(0,-6,0),hp_+A(-4,-1,0),hp_+A(-5,6,0),1.2,.9,g);[s.cap(hp_+A(-.5-i*1,-4+i*2.2,0),hp_+A(2-i*1.6,9.2,0),.16,.16,s.glow(0xe0f0ff)) for i in range(4)]
  with hd(s,(0,11,0),P,.95):H(s,P,'face',sk,None,0x9060ff,fem=1,brow=0x4a3a90);hairs(s,P,h_,18,10,1.2);[s.bez((x*3.6,6,-.6),(x*7,9,-2),(x*9,6+t,-3),1.2,.3,s.mat(0x90e0e0,sss=.6),bul=1.) for x in(-1,1)]
  s.pop()
@d('water_38','しおふき貝柱','殻の中で潮をため、まっすぐ噴く。わりと当たる。',46,0xf0c0b0,'ranged','まっすぐ潮:b8!slow;殻とじ跳び:j1.6')
def _(s,P):
  m=s.mat(0xb8a890,pat=LINES,pf=.4,pa=.6,pc=0x6a5a4a);f=s.mat(0xf0b8a0,sss=.7,spec=.8)
  with hop(s,P,0,4):
    for x in(-1,1):s.push((x*1.4,0,-2),rz(-x*(.16+.12*P.a)));s.g('s%d'%x);s.el((x*2,7,0),(3.6,8,9.4),m,k=1);s.pop()
    q=sin(P.t);e=A(q,17+5*P.w-3*P.a,9-6*P.w+10*P.a);s.g('n');s.bez((0,6,4),(0,16+3*P.w,3),e,3.4,2.6,f,k=1,**RB);dv=n_(A(0,.5-.4*P.a,1));s.tor(e,2.4,.9,f,R=basis(dv));s.el(e+dv*.4,1.9,s.mat(0x4a1c24));s.push(e-dv*3.4+A(0,1.6,0),ry(.3));eyes(s,1.8,1.6,1.6,1.2,0,'dot');s.pop();s.g('ft');s.el((0,1.4,5),(3,1.4,4),f)
@d('water_39','流木じか','流れ着いた木が、鹿だったころを思い出した。',62,0xc8b890,'melee','枝角あらし:d6,1.8;ひづめ波:v2')
def _(s,P):
  w=s.mat(0xb8a890,pat=VSTR,pf=.4,pa=.5,pc=0x7a6a58);g=s.mat(0x5a9a5a);q=quad(s,P,L=17,H=20,ch=5.6,hp=5,w=3.8,lt=1.6,neck=(12,7),stride=8);s.g('b');[s.bez(q.F+A(x*2.4,y,2),(q.F+q.B)/2+A(x*4,y+1.6,0),q.B+A(x*2,y*.6,-3),1.7,.8,w,k=.5,**BK) for x in(-1,1) for y in(3,-2)];s.bez(q.F+A(0,4,2),(q.F+q.B)/2+A(0,6,0),q.B+A(0,2,-3),2.6,1.8,w,k=1,**BK);s.bez(q.F+A(0,2,2),q.F+A(0,8,4),q.hc+A(0,1,0),3,2,w,k=1,**BK);s.g('co');s.el((q.F+q.B)/2,2.6,s.glow(0x80e8c0));qlegs(q,'stilt',w,w);[strand(s,(q.F+q.B)/2+A(x*3,-3,z),P,7,g,1,0,0,z) for x,z in((1,3),(-1,-2),(1,-5))]
  with q.head(1.15):H(s,P,'stag',w,w,0x80ffd0,hs=1.15)
@d('water_40','大はんざき','半分に裂けても生きていると噂の大山椒魚。',64,0xa89070,'melee','丸のみ:r3.4;水しょうろ:p2,slow;しっぽ津波:v2')
def _(s,P):
  m=s.mat(0x6a5444,pat=SPOTS,pf=.35,pa=.7,pc=0x34281c,spec=.8,gloss=24);b_=s.mat(0xb09a80);q=quad(s,P,L=20,H=6,ch=6,hp=5.4,w=5,lt=2,neck=(0,8),stride=4);qbody(q,'long',m,None,WA,4.6);qlegs(q,'splay',m,b_);a=q.B+A(0,1,-4);s.g('t');t=sin(ph(P))*4;s.bez(a,a+A(t,0,-9),a+A(6-t,-2,-18),4.4,1,m,k=2,bul=.3);s.tri(a,a+A(t*.6,5,-9),a+A(6-t,0,-18),m,th=.8)
  with q.head(1.35):s.g('h');s.el((0,1.4,1),(7,3.4,6),m,k=1,**WA);s.el((0,-.6,2),(6.4,1.8,5.6),b_,k=.6);s.el((0,.4,5.4),(6,.4+P.j*2,3.4),s.mat(0x5a1c28),op=1);eyes(s,4.6,4,4,.6,0xfff0a0);[s.bez((x*6,2,-3),(x*9,4,-5),(x*11+sin(P.t),3,-8),1,.2,s.mat(0xd86a60),k=.3) for x in(-1,1)]
@d('water_41','水かがみ','水面に映った、映るはずのない人影。',58,0x80d0ff,'melee','写しとり:k1.5;鏡うち:c2.6,2+c2.6,2;水の腕:r5!slow')
def _(s,P):
  w=s.mat(0x58b0f0,spec=1.6,gloss=50,sss=.9,pat=GRAD,pf=0,hi=0xf4ffff);l=s.mat(0xc0ecff,spec=1.4,emi=.25);b=bip(s,P,leg=13,tor=14,sw=6.6,lt=2,style='claw',al=17,hunch=.1);t=P.t;s.g('p');s.el((0,.6,0),(13,1,12),w,**NO);s.tor((0,1,0),10+sin(t)*1.6,.45,l);s.g('b');s.cone((0,.4,0),b.T((0,2,0)),9,4,w,k=3,o=1,**NO);s.el(b.T((0,6,0)),(5,6,4),w,k=3,**NO);s.el(b.T((0,12,0)),(7,4,4.4),w,k=3,**NO)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.bez(sh,el,h,2.4,1.9,w,k=1.5);[s.bez(h,h+A(j,-2,2),h+A(j*1.6,-5-abs(j)+sin(t+j),3),.9,.3,w,k=.6) for j in(-1.4,0,1.4)]
  with b.head(1.1):s.g('h');s.el((0,4,0),(4.2,5.2,4.2),w,k=1,**NO);s.g('m');s.el((0,4.2,2.6),(3.2,4,2),l);[s.el((x*1.4,5,4.4),(.8,.5,.5),s.mat(0x123050)) for x in(-1,1)];s.el((0,2.4,4.3),(.8,.3+P.j,.4),s.mat(0x123050));s.g('hr');[s.bez((x,8,-1),(x*1.8,8,-5),(x*2.2+sin(t),-2,-6),1.8,.5,w,k=1) for x in(-3,-1,1,3)]
