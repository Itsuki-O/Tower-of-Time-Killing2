from lib import *
@d('desert_00','砂かき穴熊','砂を後ろへ蹴り上げ、追う者の目をつぶす。',54,0xe8c070,'melee','砂けり:w4!slow;穴ほり牙:d4,1.6')
def _(s,P):
  m=s.mat(0xc8a468);d2=s.mat(0x4a3a38);w=s.mat(0xf0e4c8);q=quad(s,P,L=16,H=8,ch=6,hp=6.4,w=5.4,lt=2.3,neck=(1,8),stride=5);qbody(q,'egg',m,None,FU);qlegs(q,'talon',d2,w);qtail(q,'stub',m)
  with q.head(1.15):s.g('h');s.el((0,2.4,0),(4,3.8,4.6),w,k=1);s.cone((0,2,2),(0,1.4,8),2.6,1.1,w,k=1,o=.6);[s.el((x*2,3.6,1.4),(1.4,2.2,4.4),d2,k=.4) for x in(-1,1)];s.el((0,1.8,8.4),1,s.mat(DARK));eyes(s,2.4,3.8,4,.8,0xffa030);[s.el((x*3.4,5.6,-1),1.2,d2) for x in(-1,1)]
@d('desert_01','首ふり埴輪馬','墓から逃げた馬の焼き物。ひびから砂がこぼれる。',58,0xe09060,'melee','焼き首ふり:c2.8,2;かけ足くだき:d7,1.5')
def _(s,P):
  c=s.mat(0xc87848,pat=VEIN,pf=.12,pa=.5,pc=0x6a3420);g=s.mat(0xf0d0a0);q=quad(s,P,L=16,H=14,ch=6,hp=5.6,w=4.6,lt=2.4,neck=(10,5),stride=5);qbody(q,'box',c,None,NO);
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%i);s.cone(h,f,2.4,3,c,o=.4);s.tor(lerp(h,f,.6),2.9,.5,g)
  M=(q.F+q.B)/2;s.g('sd');s.el(M+A(0,6,0),(6.4,1.8,5.6),g);s.tor(M+A(0,7.4,-4),3,1,c,R=rx(pi/2))
  with q.head(1.1):s.g('h');s.cone((0,3.4,-2),(0,1,8),3.2,2.6,c,o=.6);[s.cone((x*1.8,6,-1),(x*2.6,10,-1),1.2,.6,c) for x in(-1,1)];eyes(s,2.7,4,2.4,1.1,0xffd060,'hole');s.g('br');s.tor((0,2,4),3.1,.5,g,R=rx(pi/2+.25));[s.box((0,8-i*2.2,-2.8-i*1.2),(.8,1.3,1.2),g,o=.3) for i in range(4)]
@d('desert_02','かげろう剣士','暑さが見せる幻。斬られた傷だけが本物。',58,0xffc890,'melee','ゆらぎ斬り:k1.4;陽炎三太刀:c2.2,1.8+c2.2,1.8;熱風:w5!burn')
def _(s,P):
  r=s.mat(0xe89a50,sss=.6,emi=.12,pat=GRAD,pf=0);w=s.mat(0xfff0d0);b=bip(s,P,leg=14,tor=13,sw=6.4,lt=1.8,style='slash',al=16,hunch=.2);b.cape(r,24,1.2);tors(b,'coat',r,s.metal(GOLD));arms(b,'sleeve',w,s.mat(0x8a5a3a));s.g('lw');t=P.t
  for i in range(3):y=11-i*4;s.tor((sin(t+i)*1.4,y,b.z*(1-i*.3)-i),4.6-i*1.1,1.5-i*.3,(r,w)[i%2],R=rz(.14*sin(t+i)),**CL)
  with b.head(1.):H(s,P,'hood',w,None,0xff8030,eye='mad');cap_(s,'turb',r,s.mat(0x40c0e0,spec=1.3),7.4)
  h,dv=b.hR,n_(b.dR);s.g('sw')
  with W(s,h,dv):s.cap((0,-3,0),(0,2,0),.8,.8,s.metal(GOLD));s.bez((0,2,0),(0,12,-3),(0,20,5),1.3,.15,s.metal(0xf0d8b0,emi=.15),bul=.6)
@d('desert_03','ひきつぶし蛇','輪になって転がる蛇。坂がなくても転がる。',50,0xf0c060,'assassin','わっか転がり:d8,1.2;ほどけ噛み:r3.4!poison')
def _(s,P):
  m=s.mat(0xd8a040,pat=CHECK,pf=.2,pa=.7,pc=0x6a3a20);t=(P.ph or 0)+P.a*3+P.t*.15;c=A(0,12.4-P.d*8,P.a*9-P.w*4);s.push(c,ry(-.35)@rz(P.d*1.2+.05*sin(P.t))@rx(t));s.g('r')
  for i in range(18):a=i/19*2*pi;b_=(i+1)/19*2*pi;r=1.+2*sin(min(1,(i+1)/12)*pi/2);s.cap((0,cos(a)*9.6,sin(a)*9.6),(0,cos(b_)*9.6,sin(b_)*9.6),r,r,m,k=.8,**SC_)
  s.push((0,cos(6.1)*9.6,sin(6.1)*9.6),rx(-.1));s.g('h');s.el((0,1,2),(3.6,2.8,4.6),m,k=1,**SC_);eyes(s,2.4,2.6,4,1.1,0xff5030,'slit');mouth(s,.2,5,2.4,P,4);s.pop();s.pop()
@d('desert_04','扉絵の猫','墓の扉絵から抜け出した平たい猫。正面から見ると線。',56,0xf0c040,'assassin','絵すべり:k1.6;ひら爪:c2.6,2!bleed')
def _(s,P):
  k=s.mat(0x2a2438,spec=.8);g=s.metal(GOLD);b=s.mat(0x30a0b0);q=quad(s,P,L=15,H=17,ch=4.6,hp=4.6,w=2.4,lt=1.6,neck=(9,3),stride=7);s.g('b');M=(q.F+q.B)/2;s.box(M+A(0,.6,0),(2,4.6,10.4),k,o=1.6);s.cap(q.F+A(0,3,1),q.hc,3,2.2,k,k=1)
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%i);s.cap(h,kn,2,1.4,k,k=1);s.cap(kn,f,1.3,1.1,k);s.box(f+A(0,0,1.4),(1.3,1,2.4),k,o=.6);s.tor(lerp(kn,f,.5),1.6,.5,g)
  a=q.B+A(0,3,-4);w=sin(ph(P))*2;s.bez(a,a+A(0,4,-10),a+A(w,18,-8),1.3,1,k,k=1);[s.tor(a+A(w*.7,11+i*3,-9+i*.4),1.4,.45,g,R=rx(.3)) for i in range(2)]
  with q.head(1.15):s.g('h');s.el((0,2.4,0),(3.6,3.8,4),k,k=1);s.cone((0,1.6,2),(0,1,5.4),2.2,1.2,k,k=1);[(s.cone((x*2.2,5,-.6),(x*3,11.4,-1),1.8,.2,k),s.tor((x*2.8,8,-.4),.9,.25,g)) for x in(-1,1)];eyes(s,2.2,3,3,1.1,0xffc030,'slit');[s.cap((x*2.4,3,3.6),(x*4,2.2,1),.35,.2,g) for x in(-1,1)];s.g('cl');s.tor((0,-2,-1),3.6,1.2,b);s.tor((0,-3.2,-.6),4.2,.8,g)
@d('desert_05','さそり騎手','自分の尾を手綱がわりに握る、上半身だけの騎手。',62,0xe06a40,'assassin','尾針づき:r5!poison;はさみ走り:d6,1.7;砂もぐり奇襲:k1.8')
def _(s,P):
  m=s.mat(0x8a3a2c,spec=.8,gloss=22);l=s.mat(0xd87848);c=s.mat(0xe8d0a0)
  with walk(s,P,6,13,8,m,l,1.2,'claw',lean=.4):
    s.g('b');[s.el((0,1-i*.2,5-i*4),(6-i*.6,3.2,3.4),m,k=.3) for i in range(4)];h=A(4*sin(P.t)*.3,22-6*P.a+3*P.w,0+16*P.a-3*P.w);s.g('t');pts=[A(0,1,-9),A(0,6,-15),A(0,13,-16),A(0,20,-11-2*P.w+6*P.a),h];[s.cap(pts[i],pts[i+1],2.4-i*.3,2.1-i*.3,m,k=.3) for i in range(4)];[s.el(p,2.5-i*.25,l) for i,p in enumerate(pts)];s.cone(h,h+A(0,-3,5),1.5,.1,s.mat(0xf0e060,emi=.3))
    for x in(-1,1):e=A(x*9,2+4*P.w,13+5*P.a);s.g('c%d'%x);s.cap((x*4,0,7),e,1.3,1.7,m);[s.bez(e,e+A(q*3.6,1,3),e+A(q*.6,1,8),1.8,.2,l,bul=.5) for q in(-1,1)]
    s.push((0,3,3),rx(.3*P.a-.2*P.w));s.g('rd');s.el((0,4,0),(4,5,3.2),c,k=1.5,**CL);[s.bez((x*4,7,0),(x*7,4,3),(x*2,3,7),1.1,.9,m) for x in(-1,1)]
    with hd(s,(0,8.4,.4),P,.85):H(s,P,'hood',c,None,0xffa030);cap_(s,'turb',l,s.metal(GOLD),7.2)
    s.pop()
@d('desert_06','砂丘鯨','砂の海を泳ぐ鯨。背中が見えたら、もう口の上にいる。',92,0xf0c880,'heavy','砂丘おとし:j3;大口:r4.4;潮砂:l3!slow')
def _(s,P):
  m=s.mat(0xb89058,pat=SPOTS,pf=.14,pa=.4,pc=0x7a5a38);b=s.mat(0xf0e0b8,pat=LINES,pf=.3,pa=.5,pc=0xb09468);t=sin(ph(P));y=13+t-P.d*6+3*P.w;s.push((0,y,P.a*8-P.w*4),rx(-.16*P.w+.2*P.a+.03*t));s.g('b');s.el((0,1,3),(11.6,11,14),m,k=2,**NO);s.cone((0,1,-6),(0,3+t,-25),9,2.4,m,k=5);s.el((0,-4,8),(9.6,6,12),b,k=1.5);[s.bez((0,3+t,-24),(x*6,6+t,-26),(x*11,5+t*2,-31),2.4,.4,m,k=1.5,bul=1) for x in(-1,1)];[s.bez((x*9,-3,5),(x*17,-5+t,4),(x*20,-9+t*2,-4),3,.6,m,k=1.6,bul=.8) for x in(-1,1)]
  s.push((0,-1,8),ry(.0));s.g('m');s.el((0,-1.4,9),(8.6,.8+P.j*3,7),s.mat(0x4a1c20),op=1);[s.cone((u*8,1+P.j*2,13-u*u*6),(u*8,-2+P.j*2,13.6-u*u*6),.8,.1,s.mat(BONE)) for u in np.linspace(-1,1,8)];s.pop();eyes(s,9.6,1.4,10,1.4,0xffa030,'glow',1.2);[s.el((x*3,10.6,z),1.6,s.mat(0xd8c8a0),**WA) for x,z in((-1,2),(1,5),(.5,-3))];s.pop();sd=s.mat(0xe0b870);[(s.g('s'),s.el((sin(a)*14,1,cos(a)*18-3),(5.5+t*(-1)**i,2.4,5.5),sd,k=2,**NO)) for i,(a,_,_) in enumerate(ring(9))]
@d('desert_07','王墓かつぎ','ミイラになった象が、主の棺を千年はこんでいる。',94,0xe0c070,'heavy','棺おとし:j2.8;包帯鼻:c3.6,2.6!slow;地ならし:v3')
def _(s,P):
  w=s.mat(0xd8c8a0,pat=STRIPE,pf=.35,pa=.5,pc=0x8a7450);g=s.metal(GOLD);bl=s.mat(0x2a6ab0);q=quad(s,P,L=20,H=17,ch=9,hp=8.4,w=6.6,lt=3.2,neck=(2,9),stride=5);qbody(q,'bulk',w,None,dict(RB,amp=.6));qlegs(q,'pillar',w,s.mat(0x6a5a40),dict(RB,amp=.5));M=(q.F+q.B)/2;s.g('cl');s.box(M+A(0,7.6,0),(8.4,1.4,7),s.mat(0x9a2c3c),o=.6);s.push(M+A(0,14,0),rx(-pi/2+.0));s.g('co');s.cone((0,-10,0),(0,6,0),3.4,5.2,g,o=.8);s.el((0,9,0),(4,4.6,3.6),bl);s.el((0,9,2),(2.8,3.4,2.4),g);[s.tor((0,-7+i*4,0),3.9+i*.55,.5,bl) for i in range(4)];eyes(s,1.2,9.6,4.2,.6,0xffffff,'dot');s.pop();[strip(s,M+A(x*8,2,z),P,9,1,w,0,z) for x,z in((1,4),(1,-5),(-1,2))]
  with q.head(1.4):H(s,P,'eleph',w,w,0x60e0ff,D=dict(RB,amp=.4),bone=0xe8d8a8);s.g('hd2');s.el((0,8.6,2),(3,2,2.4),g);s.bez((0,9,4),(0,13,5),(0,12,7),.8,.3,g)
@d('desert_08','日どけい巨兵','影で時を刻む巨兵。影が長くなると、腕も長くなる。',94,0xffd890,'heavy','影ばり:y3;日ざし焼き:b10!burn;針おとし:r5;文字盤まわし:a3')
def _(s,P):
  st=s.mat(0xd8b480,pat=VEIN,pf=.1,pa=.4,pc=0x8a6a40);d2=s.mat(0xb08a58);g=s.metal(GOLD);b=bip(s,P,leg=15,tor=21,sw=12,hip=5.6,lt=3.6,style='smash',al=25,hunch=.12);legs(b,'stone',st,d2);tors(b,'slab',st,None,RK);arms(b,'stone',st,d2)
  with b.torso():
    s.push((0,11,7),rx(pi/2-.1));s.g('di');s.cone((0,0,0),(0,1.8,0),9,9,g,o=.3);s.cone((0,1.6,0),(0,2.2,0),7.6,7.6,s.mat(0xf4e6c0),o=.1);[s.box((x,2.4,z),(.4,.4,1),s.mat(0x4a2c20),R=ry(a),o=.1) for a,x,z in ring(12,6.4)];s.tri((0,2,-4.4),(0,2,3.4),(0,8,-4.4),g,th=.5);s.pop()
  with b.head(1.05):s.g('h');s.box((0,4.4,0),(4.6,5,4),st,o=.8);s.box((0,9.6,0),(5.6,1,5),g,o=.3);s.box((0,5,4),(3.6,1.2,1),s.mat(0x20141c),o=.2);eyes(s,1.8,5,4.2,.9,0xffe080);[s.box((x*5,3,-.6),(1,6,3),s.mat(0x2a7a9a),o=.4) for x in(-1,1)]
@d('desert_09','はらぺこ禿げ鰐鳥','走るのも飛ぶのも下手。かむのだけは一流。',56,0xe0a868,'melee','首のばし:r4;ばたつき:c2.4,3')
def _(s,P):
  m=s.mat(0xb88858);f=s.mat(0x6a4a3a);b=bip(s,P,leg=15,tor=11,sw=6,lt=2,style='claw',al=11,hunch=.4);legs(b,'bird',f,s.mat(0xe0b060));tors(b,'egg',f,m,FE);arms(b,'wing',m,f);h=b.hc+A(0,5-3*P.a,5+4*P.a);s.g('n');s.bez(b.T((0,b.tor-2,1)),b.hc+A(0,2,-3),h,2.6,2,m,k=1)
  with hd(s,h+A(0,-2,0),P,.95):H(s,P,'croc',m,s.mat(0xe8d0a0),0xffe040);tuft(s,(0,7,-2),(0,1,-.7),6,.8,s.mat(0xd84a30),5,.6)
@d('desert_10','こぶ水筒','こぶの中は水。飲ませてくれるかは機嫌しだい。',62,0xd8b078,'melee','つば吐き:s1!slow;ひざげり:d5,1.6')
def _(s,P):
  m=s.mat(0xd0a468);c=s.mat(0xb8343c,pat=CHECK,pf=.16,pa=.7,pc=0xf0c850);q=quad(s,P,L=16,H=18,ch=6,hp=5.4,w=4,lt=1.8,neck=(9,9),stride=8);qbody(q,'bulk',m,None,FU);qlegs(q,'hoof',m,s.mat(0x6a4a34),FU);qtail(q,'tuft',m,s.mat(0x7a5434),9);M=(q.F+q.B)/2;s.g('hu');s.el(M+A(0,8,1),(5,7,5),s.mat(0x9a6a3a),k=1,**CL);s.cone(M+A(0,14,1),M+A(0,18,1),1.6,2,s.mat(0xe8d8b0));s.g('sa');s.el(M+A(0,3,1),(6.8,4.6,6.6),c,k=.5,**CL);[strand(s,M+A(6.4,1,z),P,4,s.mat(0xf0c850),.7,0,0,z) for z in(-4,0,4)]
  with q.head(1.1):s.g('h');s.el((0,3,0),(3,3.4,3.6),m,k=1);s.cone((0,2.6,1.4),(0,1,8),2.6,2,m,k=1,o=.9);s.el((0,-.6-P.j,6.4),(1.8,.9,2.2),m,k=.4);[s.el((x*2.6,6,-1.4),(1,1.6,.7),m) for x in(-1,1)];eyes(s,2.4,4.4,2.4,1.,0,'sad');s.tor((0,2,4),2.7,.5,c,R=rx(pi/2+.2));tuft(s,(0,6,-1),(0,1,.3),3,1,s.mat(0x7a5434),4)
@d('desert_11','はえとり銅鑼','日干しになった楽団の銅鑼。鳴らすたび、ひとり客が減る。',58,0xf0b040,'melee','大銅鑼:v2;ばち連打:c2.2,2+c2.2,2;余韻:a3!slow')
def _(s,P):
  w=s.mat(0x8a3a2c);g=s.metal(0xd8a038);b=bip(s,P,leg=13,tor=16,sw=9,lt=1.8,style='slash',al=14);legs(b,'stick',w,g);arms(b,'stick',w,g,side=(1,))
  with b.torso():s.g('fr');[s.cap((x*9.4,-2,0),(x*9.4,19,0),1.1,1,w) for x in(-1,1)];s.bez((-12,18,0),(0,21,0),(12,18,0),1.2,1.2,w);q=.12*sin(P.t*2)+.3*P.a;s.push((0,8.6,0),rx(q));s.g('g');s.cone((0,0,-1.2),(0,0,1.2),8.4,8,g,o=.5) if 0 else s.el((0,0,0),(8.4,8.4,1.8),g);s.tor((0,0,.6),7.9,.9,g,R=rx(pi/2));s.el((0,0,1.2),(3.4,3.4,1.6),s.metal(0xf0c868));eyes(s,3.6,2.4,1.6,1.4,0xff4020,'mad');mouth(s,-3.6,1.8,3,P,6);s.pop()
  s.g('ml');h,dv=b.hR,n_(b.dR);s.cap(h,h+dv*9,.6,.6,s.mat(WOOD));s.el(h+dv*10,2.6,s.mat(0xe8d8b0),**CL)
@d('desert_12','針ねずみサボ','さぼてんになじみすぎたはりねずみ。花も咲く。',48,0x90c850,'melee','とげ玉:d6,1.4!bleed;花さぼ針:B9,1')
def _(s,P):
  m=s.mat(0x5a9a40);f=s.mat(0xe8d0a0);q=quad(s,P,L=9,H=5,ch=6.4,hp=6.8,w=4,lt=1.5,neck=(-1,6),stride=3.5);M=(q.F+q.B)/2;s.g('b');s.el(M+A(0,3,-1),(8.6,8,9.6),m,k=1,disp=RIB,amp=.8,f=.42);qlegs(q,'paw',f,f);sp=s.mat(0xfff4d0)
  for i in range(46):y=1-(i+.5)/30;r=math.sqrt(max(0,1-y*y));v=A(sin(i*2.4)*r,y,cos(i*2.4)*r-.15);s.cone(M+A(0,3,-1)+v*A(8,7.6,9),M+A(0,3,-1)+v*(13+2.4*P.w),.5,.05,sp) if M[1]+3+v[1]*12>0 and not(v[2]>.55 and v[1]<.4) else 0
  s.g('fl');c=M+A(3,11.4,1);[s.bez(c,c+A(sin(a)*2,1,cos(a)*2),c+A(sin(a)*3.4,1.6,cos(a)*3.4),.9,.3,s.mat(0xf060a0),bul=.8) for a,_,_ in ring(7)];s.el(c+A(0,1,0),1,s.mat(0xffe060))
  with q.head(1.):s.g('h');s.el((0,2,1),(4,3.6,4),f,k=1);s.cone((0,1.6,3),(0,1.4,8),2.2,.6,f,k=1);s.el((0,1.6,8.2),.9,s.mat(DARK));eyes(s,2,3.2,4,.9,0,'dot');[s.el((x*3.2,4.6,.6),1.3,f) for x in(-1,1)]
@d('desert_13','陶片ばばあ','割れた皿を着た老婆。皿の数だけ、文句がある。',56,0xe0a080,'melee','皿なげ:s2,.3!bleed;かけら裾:a2.4')
def _(s,P):
  C=[s.mat(c,pat=pp,pf=.2,pa=.7,pc=pc) for c,pp,pc in((0xc87048,STRIPE,0x2c4a7a),(0xe8d8b8,CHECK,0x9a4a34),(0x3a7a90,DOTS,0xf0e0c0))];sk=s.mat(0xb08a70);b=bip(s,P,leg=9,tor=12,sw=6,lt=1.7,style='throw',al=13,hunch=.4);gown(b,s.mat(0x6a4a50),None,8.4);tors(b,'egg',C[1],None,CL);arms(b,'sleeve',C[0],sk)
  for r in range(3):
    for i,(a,x,z) in enumerate(ring(10,1,r*.3)):R_=9.6-r*1.4;y=3+r*4;s.g('p%d'%r);s.box((x*R_,y,z*R_+b.z*(.3+r*.2)),(2.2,2.4,.4),C[(i+r)%3],R=ry(a)@rx(-.3)@rz(i),o=.3)
  with b.head(1.05):H(s,P,'face',sk,None,0xc06020,brow=0xf0f0f0);s.g('n');s.bez((0,3.6,4),(0,3,7),(0,1.4,6.6),1.2,.7,sk);hairs(s,P,s.mat(0xe8e4e0),8,8,1.1,3);s.g('ht');s.cone((0,8.6,0),(0,10.6,0),3,7.4,C[2],o=.3)
  s.g('ds');s.cone(b.hR+A(0,1,1),b.hR+A(0,2.4,1),2,4.6,C[0],o=.2)
@d('desert_14','砂ぶろ熊手','砂風呂の番頭の熊手。客を埋めたまま帰らせない。',54,0xe8b880,'melee','かき寄せ:q6;熊手おとし:r3.8;砂まくら:p2,slow')
def _(s,P):
  w=s.mat(0xb88040,pat=VSTR,pf=.4,pa=.5,pc=0x6a4420);i=s.metal(0x8a90a0);r=s.mat(0xc83838)
  with hop(s,P,0,4):
    s.push((0,0,0),rx(-.5*P.w+.9*P.a));s.g('p');s.cap((0,0,0),(0,26,0),1.3,1.2,w);s.g('rk');s.bez((-8,28,2),(0,31,-1),(8,28,2),1.2,1.2,w);[s.bez((u*8,29.4-abs(u)*1.4,1),(u*9.6,30-abs(u),5),(u*10.4,24-abs(u),7),.75,.2,i) for u in np.linspace(-1,1,7)];s.push((0,17,0),ry(.42));s.g('f');s.el((0,2,1),(4,4.6,3),w,k=1);eyes(s,1.7,3.2,3.4,1.1,0xffd060,'mad');mouth(s,.2,3.6,1.8,P,4);s.pop();s.g('hc');s.tor((0,22.6,0),2.2,1,r,**CL);[strip(s,(x,22,-1.6),P,7,1,r,-4,x) for x in(-1,1)];s.g('tw');s.box((0,11,.4),(4.4,3,2),s.mat(0xf0ece0,pat=STRIPE,pf=.3,pa=.8,pc=0x3a6ab0),o=.6,**CL)
    for x in(-1,1):s.g('a%d'%x);s.bez((x*1,15,0),(x*7,12,2),(x*8,17+4*P.w,6+3*P.a),.9,.7,w);s.el((x*8,17+4*P.w,6+3*P.a),1.5,w)
    s.pop()
@d('desert_15','かぎ爪砂どかげ','二本足で砂をけり、走りながら引っかく。',58,0xd89a50,'melee','走りざまの爪:d7,1.4!bleed;尾ばらい:c3,3')
def _(s,P):
  m=s.mat(0xc08040,pat=STRIPE,pf=.22,pa=.6,pc=0x5a3420);w=s.mat(0xf0dcb0);b=bip(s,P,leg=15,tor=10,sw=5.2,lt=2.2,style='claw',al=12,hunch=.75);legs(b,'scale',m,w);tors(b,'egg',m,w,SC_);arms(b,'claw',m,w);t=sin(ph(P))*4
  with b.torso():s.g('t');s.bez((0,1,-2),(t*.4,-6,-12),(t,-4,-22),3.6,.4,m,k=2,**SC_);[s.cone((0,3+i*3,-3.6),(0,5+i*3,-7),1.2,.1,s.mat(0xe05830)) for i in range(3)]
  with b.head(1.05,3):H(s,P,'drag',m,w,0xffe050,slit=1);s.g('fr');[s.bez((0,7.6-abs(j),-1),(j*2,11,-5),(j*4,9-abs(j),-10),1,.12,s.mat(0xe05830)) for j in(-1,0,1)]
@d('desert_16','黒曜の番犬像','台座ごと歩いてくる黒い犬の像。',66,0x9080c0,'melee','台座ずらし:d5,2;黒牙:r3;番のほえ:v2')
def _(s,P):
  k=s.mat(0x24203a,spec=1.4,gloss=44);g=s.metal(GOLD);c=s.mat(0xc8a878);y=abs(sin(P.ph))*2 if P.ph is not None else P.br*.3;r=sin(P.ph)*.08 if P.ph is not None else 0
  s.push((0,y-P.d*3,P.a*9-P.w*3),rz(r)@rx(.15*P.a-.15*P.w+.3*P.d));s.g('p');s.box((0,3,0),(7,3,11),c,o=.4);[s.box((0,y1,0),(7.5,.6,11.5),g,o=.2) for y1 in(.6,5.8)];[s.box((7.1,3,z),(.3,1.2,.8),s.mat(0x7a4a30),o=.1) for z in(-8,-4,0,4,8)]
  s.g('b');s.cap((0,9,-6),(0,14,3),4.4,4.2,k,k=2);s.el((0,9,-7),(5,4,5),k,k=2);[s.cap((x*3,13,4),(x*3,7,9),1.8,1.4,k,k=1) for x in(-1,1)];[s.box((x*3,7,10.4),(1.5,1,2.4),k,o=.6) for x in(-1,1)];s.bez((0,8,-10),(5,7,-14),(7.4,4,-10),1.3,.6,k,k=1);s.cap((0,15,4),(0,21,5),3.2,2.6,k,k=1.4);s.tor((0,18,4.6),3.4,1,g,R=rx(.2))
  with hd(s,(0,19.6,6),P,1.1):s.g('h');s.el((0,3,0),(3,3.4,3.6),k,k=1);s.cone((0,2.6,2),(0,1.4+0,11),2.2,.9,k,k=1);s.push((0,1.4,2),rx(P.j*.6));s.cone((0,-.4,0),(0,-.6,7),1.4,.5,k);s.pop();[(s.cone((x*2,5,-1),(x*2.8,14,-1.6),1.7,.15,k),s.cone((x*2,5.6,-.2),(x*2.7,12.4,-.8),1,.1,g)) for x in(-1,1)];eyes(s,2,3.6,2.6,.8,0xffc040,'mad')
  s.pop()
@d('desert_17','砂時計の双子','上と下でくっついた双子。ひっくり返ると性格が入れかわる。',68,0xffd0a0,'melee','ひっくり返し:j2.2;時のこぼれ砂:p2,slow;上の子の拳:r3.2+r3.2;下の子の蹴り:c2.6,3.4')
def _(s,P):
  gl=s.mat(0x90c8d8,spec=1.6,gloss=50,sss=.8);sa=s.mat(0xf0c060);w=s.metal(0xb87838);b=bip(s,P,leg=10,tor=26,sw=8,hip=5,lt=2.2,style='claw',al=16);legs(b,'tube',s.mat(0xd86a50),w);arms(b,'tube',s.mat(0x4a90c0),w)
  with b.torso():
    s.g('fr');[s.cone((0,y,0),(0,y+1.8,0),9,9,w,o=.4) for y in(-1,25)];[s.cap((x,0,z),(x,26,z),.7,.7,w) for a,x,z in ring(4,8,.78)];s.g('g');s.el((0,7,0),(7,6.4,7),gl,k=2);s.el((0,19.6,0),(7,6.4,7),gl,k=2);s.g('sa');s.el((0,4.4,1.6),(6.2,3.4,6),sa);s.cone((0,20,1.6),(0,14.6,1),5.4,.6,sa);s.push((0,0,0),ry(.42));eyes(s,2.4,8.4,6.6,1.2,0xff7040,'mad');mouth(s,5.6,6.8,2,P,4);s.g('u');eyes(s,2.4,20.4,6.6,1.2,0x3060d0,'sad');s.el((0,17.4,6.8),(1.2,.5+P.j,.6),s.mat(0x5a1824));s.pop()
@d('desert_18','からくり曲芸壺','三つ重ねの壺。いちばん上の壺が指図している。',60,0xf0a060,'ranged','壺ころがし:l2;中身ぶちまけ:c2.6,3!burn')
def _(s,P):
  C=[s.mat(0xb85a34,pat=STRIPE,pf=.2,pa=.7,pc=0xf0d090),s.mat(0x3a7aa0,pat=CHECK,pf=.15,pa=.7,pc=0xf0e0c0),s.mat(0xe0b050,pat=DOTS,pf=.3,pa=.8,pc=0x8a3030)];t=sin(ph(P))
  with walk(s,P,2,4,4,C[0],None,1.8,'ball',o=pi/2):
    x=0
    for i,(r,h) in enumerate(((8,0),(6.4,11.6),(5,21))):
      x=t*(i*1.4)+(-2*P.w+4*P.a)*i*.6;s.push((x*.5,h+4,x if P.a or P.w else 0),rz(-t*.06*i));s.g('p%d'%i);s.el((0,2,0),(r,r*.86,r),C[i],k=.6);s.cone((0,r*.7+2,0),(0,r*.95+3,0),r*.5,r*.72,C[i],o=.4,k=.6);[s.bez((q*r*.9,3.4,0),(q*r*1.5,4,0),(q*r*.9,-.4,0),.7,.7,C[i]) for q in(-1,1)]
      if i==2:
        s.push((0,0,0),ry(.42));eyes(s,2,3,4.6,1.4,0xffe060,'big');mouth(s,0,4.8,2,P,3);s.pop();s.g('fl');[leaf(s,(0,7,0),(q*4,13,q),2.4,s.mat(0xe04060)) for q in(-1,0,1)]
      s.pop()
@d('desert_19','星よみ駱駝僧','夜空で道を決める僧。星が動けば、地面のほうを動かす。',62,0x9080f0,'ranged','流れ星:t1.4,3;方角ちがい:h2!curse;砂の座禅:S18')
def _(s,P):
  m=s.mat(0xc8a070);r=s.mat(0x3a3a80,pat=DOTS,pf=.18,pa=1,pc=0xfff0a0);g=s.metal(GOLD);b=bip(s,P,leg=13,tor=14,sw=6.8,lt=1.9,style='staff',hunch=.2);gown(b,r,g,9.6);tors(b,'coat',r,g);arms(b,'sleeve',r,m);s.g('n');s.bez(b.T((0,13,0)),b.hc+A(0,-2,4),b.hc+A(0,4,2),2.6,2.2,m,k=1,**FU)
  with hd(s,b.hc+A(0,2.6,2),P,.95):s.g('h');s.el((0,3,0),(3,3.2,3.4),m,k=1);s.cone((0,2.6,1.4),(0,1,7.4),2.5,1.9,m,k=1,o=.8);eyes(s,2.3,4.4,2.4,.9,0xa0b0ff);[s.el((x*2.6,6.2,-1),(1,1.6,.7),m) for x in(-1,1)];cap_(s,'turb',s.mat(0xe8e0f0),s.mat(0x8060f0,spec=1.4),6.6)
  h=b.hR;s.g('sf');s.cap(h-A(0,h[1]-1,0),h+A(0,15,0),.8,.8,s.mat(WOOD));s.push(h+A(0,20,0),ry(P.t*.4));s.tor((0,0,0),4.4,.45,g,R=rx(pi/2));s.tor((0,0,0),4.4,.45,g,R=rx(.4));s.push((0,-4.6,0),I3,.55);s.g('st');[s.cone((0,8,0),(sin(a)*5,8+cos(a)*5,0),2.2,.3,s.glow(0xfff0a0)) for a,_,_ in ring(5)];s.pop();s.pop()
@d('desert_20','乾いた泉の歌鳥','水のかわりに声をためた壺を、首からさげた鳥。',58,0x60d8d0,'ranged','かわき声:B11,2;ひとしずく:l1!slow;壺の反響:v2')
def _(s,P):
  m=s.mat(0xd0608a);f=s.mat(0xf8b0c0);w=s.mat(0x40b0c0,spec=1);b=bip(s,P,leg=20,tor=9,sw=5.4,lt=1.4,style='claw',al=9,hunch=.3);legs(b,'bird',m,s.mat(0xf0a0a0));tors(b,'egg',m,f,FE);arms(b,'wing',m,f);h=b.hc+A(0,9-3*P.a,2+7*P.a-3*P.w);s.g('n');s.bez(b.T((0,8,2)),b.hc+A(0,3,8),h,2,1.5,m,k=1)
  with hd(s,h,P,.95):s.g('h');s.el((0,2,0),(2.6,2.7,3),m,k=1);s.bez((0,2,2),(0,2,8),(0,-3,8),1.7,.4,s.mat(0x2c2030));s.cone((0,1.6,2),(0,1.4-P.j*2,5),1.2,.4,s.mat(0xf0d8c0));eyes(s,1.9,2.8,1.8,.9,0xffe060,'big',1);[s.bez((0,4.4,-1),(q*2,8,-2),(q*3,9,-4),.6,.1,s.mat(0xf0d050)) for q in(-1,0,1)]
  s.g('po');c=b.T((0,2,8));s.el(c,(3.6,3.8,3.6),w,k=.5);s.cone(c+A(0,3,0),c+A(0,5.4,0),1.8,2.6,w);[s.cap(c+A(x*2,4,0),b.T((x*3,9,2)),.3,.3,s.metal(GOLD)) for x in(-1,1)]
@d('desert_21','がれき龍骨','竜の骨組みだけの荷車。車輪が背骨になっている。',90,0xe8d8a8,'heavy','骨車ひき:d7,2.4;あばら閉じ:q4;骨の雨:R6,1.2')
def _(s,P):
  b=s.mat(BONE,spec=.4);w=s.mat(0x7a4a2c);q=quad(s,P,L=22,H=13,ch=8,hp=7,w=9,lt=2.6,neck=(5,10),stride=0);t=(P.ph or 0)
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('w%d'%i);c=A(x*11,6.4,q.F[2]-1 if fr else q.B[2]+1);s.tor(c,5.6,1,w,R=rz(pi/2));[s.cap(c,c+A(0,u,v),.6,.5,b) for a,u,v in ring(6,5.4,t)];s.el(c,1.5,s.metal(IRON))
  s.g('sp');[s.el(lerp(q.F,q.B,u)+A(0,3+sin(u*pi)*3,0),(2,2,1.9),b) for u in np.linspace(0,1,8)];s.cap(q.F+A(-11,-6.6,-1),q.F+A(11,-6.6,-1),.8,.8,w);s.cap(q.B+A(-11,-6.6,1),q.B+A(11,-6.6,1),.8,.8,w);[(s.g('r'),s.bez(lerp(q.F,q.B,u)+A(0,3+sin(u*pi)*3,0),lerp(q.F,q.B,u)+A(x*(12-3*P.a),4,0),lerp(q.F,q.B,u)+A(x*5,-7,2),1.1,.5,b)) for u in np.linspace(.05,.85,5) for x in(-1,1)];s.el((q.F+q.B)/2+A(0,-1,0),(3.6,3.6,6),s.mat(0xe06a30,emi=.35),**NO);a=q.B+A(0,3,-1);[s.el(a+A(sin(ph(P)-i)*i*.6,-i*.7,-i*3),1.9-i*.25,b) for i in range(6)]
  s.g('n');[s.el(lerp(q.F+A(0,3,0),q.hc+A(0,2,-1),u)+A(0,sin(u*pi)*2,0),1.9,b) for u in(.2,.5,.8)]
  with q.head(1.6):H(s,P,'bskull',b,None,0xffa030,bone=0xe8dcb8);horn(s,b,'back',1.,6,2)
@d('desert_22','蟻塚の主','塚がまるごと立ち上がった。中にはまだ住人がいる。',92,0xe0985a,'heavy','塚くずし:t2,3;蟻の行列:y3!poison;どっしん:a3.4')
def _(s,P):
  m=s.mat(0xa86a3c);d2=s.mat(0x2a1410);an=s.mat(0x4a2018,spec=1);b=bip(s,P,leg=11,tor=24,sw=13,hip=6,lt=2.3,style='claw',al=25,hunch=0);D=dict(disp=ROCK,amp=1.4,f=.3);legs(b,'fur',m,m);arms(b,'fur',m,m)
  with b.torso():
    s.g('b');s.cone((0,-2,0),(0,18,0),12,8.6,m,k=2,o=2,**D);[s.cone((x,12,z),(x*1.3,28+h,z*1.2),4,1.6,m,k=2.4,o=.8,**D) for x,z,h in((0,-1,6),(-6,1,0),(6.4,0,2),(2,-6,3),(-4,-5,1))];[s.el(v,(2,2.2,2.2),d2,op=1) for v in((5,4,10),(-4,8,9.6),(9,10,5),(-9,3,6))]
    s.push((0,12,2.4),ry(.36));s.g('fc');s.el((0,0,8.4),(5.4,2.6,2.4),d2,op=1,k=.6);s.el((0,0,7),(5,2.6,1.6),d2);eyes(s,3,2.4,10.6,2.2,0xffb030,'mad',.2);mouth(s,-6,9.8,4.4,P,5,h=1.4);s.pop()
    [(s.g('a%d'%i),s.el(v,(.9,.9,1.6),an),s.el(A(*v)+A(0,.5,1.8),.9,an)) for i,v in enumerate(((3,9+2*sin(P.t),10.6),(-6,5+sin(P.t+1),10),(8,15+sin(P.t+2),6),(0,2,12.4)))]
@d('desert_23','日蝕えぐり','黒い太陽を頭にのせた巨漢。昼でも影が二つできる。',96,0xffa840,'heavy','蝕の腕:r4.4!curse;黒陽:t2,2!burn;影二つ:c3,3.6+c3,3.6;日おとし:j3')
def _(s,P):
  sk=s.mat(0x4a3048,spec=.5);g=s.metal(GOLD);r=s.mat(0xc84a30);b=bip(s,P,leg=14,tor=20,sw=12.4,hip=5.4,lt=3.8,style='claw',al=25,hunch=.3);legs(b,'fur',sk,g);tors(b,'vee',sk,None,PL);arms(b,'claw',sk,g)
  with b.torso():s.g('bt');s.tor((0,1,0),7.4,1.8,g);s.g('ki');[s.tri((-5+i*3.4,1,6),(-1.6+i*3.4,1,6),(-3.4+i*3.4,-12+abs(i-1),8+P.a*2),r,th=.7,**CL) for i in range(3)];[s.cone((x*11,17,0),(x*16,24,-2),3,.2,g) for x in(-1,1)]
  with b.head(1.):s.g('n');s.cap((0,0,0),(0,4,0),3,2.4,sk);s.push((0,10,0),rz(.0));s.g('su');s.el((0,0,0),6.4,s.mat(0x140a18,spec=.6));s.g('co');[s.bez((sin(a)*6,cos(a)*6,-1),(sin(a+.2)*9,cos(a+.2)*9,-1.4),(sin(a+.5+.1*sin(P.t+a))*(12+2*(i%2)),cos(a+.5)*(12+2*(i%2)),-2),1.6,.12,s.glow((0xffb040,0xff7020)[i%2])) for i,(a,_,_) in enumerate(ring(14))];s.tor((0,0,.6),6.4,.6,s.glow(0xffe0a0),R=rx(pi/2));eyes(s,2.4,1,5.8,1.3,0xffe080,'mad');s.pop()
@d('desert_24','帯すがた','包帯だけが人の形をおぼえている。中はからっぽ。',56,0xf0e0b0,'assassin','からみ帯:q5!slow;ほどけ抜け:k1.4')
def _(s,P):
  w=s.mat(0xe8d8b0,pat=LINES,pf=.5,pa=.4,pc=0x9a8458);b=bip(s,P,leg=14,tor=14,sw=7,lt=1.9,style='claw',al=17,hunch=.2)
  for (x,h,k_,f) in b.legs:s.g('l%d'%x);[s.tor(lerp(lerp(h,k_,u),lerp(k_,f,u),u),2-.4*u,.75,w,R=rx(.3*(-1)**i),fl=1.5) for i,u in enumerate(np.linspace(.05,.8,6))];s.el(f+A(0,0,1),(1.7,1.3,2.8),w)
  with b.torso():s.g('b');[s.tor((0,1+i*2.4,0),(4+2.4*sin(i/5*pi*.7)),.95,w,R=rx(.22*(-1)**i)@rz(.12*(i%3-1)),fl=1.6) for i in range(6)];s.g('gl');s.el((0,8,0),2.4,s.glow(0x70e0b0));[strip(s,(x,3+x,4),P,11,1.2,w,3,x) for x in(-3,2)]
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);[s.tor(lerp(lerp(sh,el,u),lerp(el,h,u),u),1.7,.7,w,R=basis(n_(h-sh))@rx(.3*(-1)**i),fl=1.5) for i,u in enumerate(np.linspace(0,.95,7))];strip(s,h,P,12,1.2,w,-5+8*P.a,x*2,'q%d'%x)
  with b.head(1.05):s.g('h');[s.tor((0,.6+i*1.9,0),2.6+1.9*sin((i+.8)/5*pi),1,w,R=rx(.25*(-1)**i)@rz(.1*i),fl=1.5) for i in range(5)];s.el((0,9.4,0),(2.4,1.4,2.4),w);eyes(s,1.7,4.6,2.6,1.1,0x60ffb0);[strip(s,(2,7,-3.4),P,9,1,w,-6,x*3,'z') for x in(0,1)]
@d('desert_25','はさみ砂すべり','板にのって砂丘を滑り、両手のはさみで首をねらう。',56,0xf08860,'assassin','すべり切り:d8,1.2!bleed;ちょきちょき:c2,1.6+c2,1.6')
def _(s,P):
  r=s.mat(0xe06a40);k=s.mat(0x3a3050);w=s.mat(0xd8a860);i=s.metal(0xd0d8e8);b=bip(s,P,leg=11,tor=12,sw=6,lt=1.8,style='claw',al=14,hunch=.5);legs(b,'bell',r,k);tors(b,'egg',k,r,CL);arms(b,'sleeve',r,k);b.cape(s.mat(0xf0d080),14,.8);s.g('bd');s.push((0,1.2,b.z*.4),rx(-.05));s.box((0,0,1),(4,.6,12),w,o=.5);s.bez((0,0,12),(0,.6,15),(0,4,17),2.4,1.2,w,k=1,bul=.6);s.tor((0,3.6,16.6),1.6,.5,s.metal(GOLD));s.pop()
  for x,h,dv in((1,b.hR,b.dR),(-1,b.hL,A(-.4,.5,1))):
    s.g('c%d'%x)
    with W(s,h,dv,pi/2*0):[s.bez((0,0,0),(0,5,z*(2.6-P.a)),(0,13,z*.8),1.1,.1,i,bul=.5) for z in(-1,1)];s.tor((0,-1,0),1.6,.6,r,R=rz(pi/2))
  with b.head(1.05):H(s,P,'hood',k,None,0xffe050,eye='mad');s.g('gg');s.tor((0,7,0),5.4,.8,w,R=rx(-.2));[(s.tor((x*2,7.8,4.6),1.6,.5,s.metal(BRASS),R=rx(pi/2)),s.el((x*2,7.8,4.5),1.4,s.mat(0x60d0e0,spec=1.6))) for x in(-1,1)]
@d('desert_26','夜どろぼう狐','月のない夜だけ歩く。盗むのは財布と、足音。',58,0xf0c890,'assassin','足音ぬすみ:k1.8;ひったくり:d6,1.2;九つ玉:B9,1')
def _(s,P):
  m=s.mat(0xe0a860);w=s.mat(0xfff0d8);k=s.mat(0x2c2c4a);b=bip(s,P,leg=13,tor=12,sw=5.8,lt=1.7,style='slash',al=13,hunch=.35);legs(b,'fur',k,m);tors(b,'coat',k,s.metal(GOLD));arms(b,'sleeve',k,m)
  with b.torso():s.g('t');[s.bez((0,1,-4),(x*5+sin(P.t+x)*1.4,2,-10),(x*8+sin(P.t+x)*2.4,11-abs(x)*2,-11),2.4,.5,m if abs(x)<1.5 else w,k=1.4,bul=.8,**FU) for x in(-1.6,-.6,.6,1.6)]
  with b.head(1.):s.g('h');s.el((0,4,0),(3.8,3.6,3.8),m,k=1);s.cone((0,3.4,2),(0,2.4,8.4),2.4,.6,w,k=1);s.el((0,2.6,8.6),.8,s.mat(DARK));[(s.cone((x*2.6,6,-.4),(x*6,16,-1),2.4,.2,m,k=.5),s.cone((x*2.8,6.8,.6),(x*5.7,14.4,.2),1.5,.15,w)) for x in(-1,1)];s.tor((0,4.8,0),4,1.3,k,**CL);eyes(s,2,4.8,3.4,.9,0xffd040,'mad');[strip(s,(-1,4.4,-4),P,7,.9,k,-5,x) for x in(0,1)]
  s.g('sk');s.el(b.hL+A(-1,5,-4),(4.6,5,4.4),s.mat(0xc8b890),k=1,**CL);tool(s,'blade',b.hR,b.dR,k=.7,L_=11)
@d('desert_27','鏡はがし','墓の鏡をはがして身につけた盗掘屋。うしろ姿しか映らない。',60,0xa0e0f0,'assassin','反射のひとつき:r4.2;光めくらまし:x4;鏡うつり:k2;宙がえり切り:j1.6')
def _(s,P):
  c=s.mat(0x7a4a5a);sk=s.mat(0xa87850);mi=s.mat(0xb8e8f8,spec=2,gloss=60,metal=.5);g=s.metal(GOLD);b=bip(s,P,leg=14,tor=13,sw=6.6,lt=1.9,style='thrust',al=14,hunch=.3);legs(b,'boot',c,s.mat(0x3a2a30));tors(b,'vee',c,None,CL);arms(b,'tube',c,sk)
  def mir(p,R,r):s.push(p,R);s.g('m%d'%int(p[0]*3+p[1]));s.el((0,0,0),(r,r*1.2,.6),g);s.el((0,0,.4),(r*.8,r*.98,.5),mi);s.pop()
  for v,R,r in((b.T((0,8,6)),rx(-.3),3.4),(b.shR+A(2,1,0),ry(1.1),3),(b.shL+A(-2,1,1),ry(-.7),3),(lerp(b.legs[0][1],b.legs[0][2],.5)+A(0,0,2.4),rx(-.2),2.2)):mir(v,R,r)
  with b.head(1.05):s.g('h');s.el((0,4,0),(4,4.6,4),sk,k=1);s.tor((0,2,0),4,1.5,c,**CL);mir(A(0,4.8,4),rx(0),3.3);[s.cone((sin(a)*3.4,4.8+cos(a)*4,3.6),(sin(a)*5.6,4.8+cos(a)*6.4,3),.7,.1,g) for a,_,_ in ring(9)];hairs(s,P,s.mat(0x4a2030),8,7,1.1,0)
  tool(s,'blade',b.hR,b.dR,mi,g,k=.95,L_=15)
@d('desert_28','砂つぶ蜂起','無数の砂粒が、怒ったときだけ人になる。',60,0xf0c870,'assassin','砂の腕のび:r5.4;くずれ移り:k2.2!slow;砂あらし:B12,2,s')
def _(s,P):
  m=s.mat(0xe0b060,pat=FLECK,pf=.8,pa=.4,pc=0xfff0c0);D=dict(disp=NOISE,amp=1.5,f=.55);b=bip(s,P,leg=15,tor=14,sw=8,lt=2.4,style='claw',al=20,hunch=.3);s.g('b');z=b.z*.4;s.cone((0,0,z*.3),b.T((0,1,0)),7.6,3.4,m,k=3,o=1,**D);s.el((0,1,z*.3),(10,1.8,9),m,k=2,**D);s.el(b.T((0,6,0)),(5,6,4.4),m,k=3,**D);s.el(b.T((0,12,0)),(8,4,5),m,k=3,**D)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('b');s.bez(sh,el,h,3,3.4,m,k=2,**D);[s.el(h+A(sin(i*2+P.t)*3,-3-i*2,cos(i*2)*2),1.2-i*.2,m,k=.8) for i in range(4)]
  with b.head(1.1):s.g('h');s.el((0,4.4,0),(4.6,5.4,4.6),m,k=1,**D);eyes(s,1.8,5.2,3.8,1.3,0xff6020);s.el((0,1.8,4.4),(2,.6+P.j*1.6,1),s.mat(0x4a2010));s.g('sw');[s.el((sin(P.t*.7+i)*(8+i%3),8+i*1.2-4,cos(P.t*.7+i)*(8+i%3)),.8+.3*(i%2),m) for i in range(9)]
@d('desert_29','隊商の亡主','積み荷を守って倒れた商人。値切ると怒る。',66,0xf0b0c0,'assassin','取り立て:d6,1.6;金貨ばらまき:s6,.18;値切り封じ:p2,curse;夜逃げ:k2')
def _(s,P):
  r=s.mat(0x8a3a78);g=s.metal(GOLD);bn=s.mat(BONE);b=bip(s,P,leg=12,tor=15,sw=7.4,lt=1.9,style='slash',al=14,hunch=.22);gown(b,r,g,9,s.mat(0xe0b050));tors(b,'belly',r,g,CL);arms(b,'sleeve',r,bn);s.g('bg');s.push(b.T((0,12,-9)),rx(-.1));s.box((0,0,0),(8,6,4),s.mat(0x9a6a3a),o=1,**CL);s.cap((-9,7.4,0),(9,7.4,0),2.4,2.4,s.mat(0x3a7a8a,pat=STRIPE,pf=.3,pa=.8,pc=0xf0c050));[lamp(s,(x*9,-1,2),1.5,g,0xffa0c0) for x in(-1,1)];s.pop()
  with b.head(1.05):s.g('h');s.el((0,5,0),(3.8,4,4),bn,k=1);s.el((0,2,1.4),(2.6,2,2.6),bn,k=1);eyes(s,1.6,4.8,3.2,1.3,0,'hole');[s.el((x*1.6,4.8,3),.7,s.glow(0xff80c0)) for x in(-1,1)];mouth(s,1.6,3.4,1.8,P,5);s.g('bd');[s.bez((x,1,3),(x*1.4,-3,4),(x*.6,-7,3),1,.2,s.mat(0x4a3040),k=.5) for x in(-1.4,0,1.4)];cap_(s,'turb',s.mat(0xe8d0f0),s.mat(0x40e0c0,spec=1.4),8)
  h,dv=b.hR,n_(b.dR);s.g('sw')
  with W(s,h,dv):s.cap((0,-3,0),(0,2,0),.8,.8,g);s.bez((0,2,0),(0,13,-4),(0,19,6),1.8,.15,s.metal(0xc8d0e0),bul=.7)
@d('desert_30','蹴りうさぎ騎士','耳の長さで風を読む砂うさぎ。蹴り一発で岩が割れる。',54,0xf0d0a0,'assassin','跳びげり:j1.5;連続げり:r2.2+r2.2')
def _(s,P):
  m=s.mat(0xd8b080);w=s.mat(0xfff0dc);c=s.mat(0x3a7a6a);b=bip(s,P,leg=14,tor=11,sw=5.4,lt=2.3,style='claw',al=10,hunch=.36);legs(b,'fur',m,w);[(s.g('ft%d'%x),s.el(f+A(0,-.2,3),(2.2,1.4,5),w,k=1)) for x,_,_,f in b.legs];tors(b,'pear',m,None,FU);arms(b,'fur',m,w)
  with b.torso():s.g('v');s.el((0,8,.6),(5.6,4.6,5),c,**CL);s.el((0,0,-5),2.4,w,**FU)
  with b.head(1.05):s.g('h');s.el((0,3.8,0),(3.8,3.8,4),m,k=1);s.el((0,2.4,3),(2.4,1.8,2),w,k=.6);s.el((0,3,4.8),.7,s.mat(0xe08080));eyes(s,2.4,4.6,2.6,1.1,0xff6040,'big',.8);cap_(s,'long',m,w);s.g('gg');s.tor((0,6.4,0),4,.7,c)
@d('desert_31','毒砂の舞姫','踊りを見終えた者はいない。終わる前に眠ってしまうから。',58,0xe080e0,'assassin','眠り粉:w5!poison;くるくる刃:a2.6!bleed;袖の流れ:c3.4,2.4')
def _(s,P):
  sk=s.mat(0xb07850);v=s.mat(0xb050c0,sss=.4);v2=s.mat(0xf0a0d0,sss=.5);g=s.metal(GOLD);b=bip(s,P,leg=14,tor=11,sw=4.6,hip=3.4,lt=1.5,style='slash',al=14,hunch=.06);legs(b,'bell',v2,g);tors(b,'vee',sk)
  with b.torso():s.g('t');[s.el((x*1.9,8,2.4),(2.2,2,1.8),g) for x in(-1,1)];s.tor((0,1,0),4,.9,g);[(s.g('sk'),s.bez((sin(a)*3.6,1,cos(a)*3.6),(sin(a)*8,-3,cos(a)*8),(sin(a+.4)*(10+sin(P.t+i)),-10,cos(a+.4)*10),1.6,.6,(v,v2)[i%2],bul=1)) for i,(a,_,_) in enumerate(ring(8))]
  arms(b,'tube',sk);[(s.g('rb%d'%x),s.bez(h,h+A(x*5,6,-6),h+A(x*(9+sin(P.t)),-4,-12),1,.5,v2,bul=1.2),s.tor(h,1.7,.5,g)) for x,h in((1,b.hR),(-1,b.hL))]
  with b.head(.95):H(s,P,'face',sk,None,0xc050ff,fem=1,mo=0);s.g('vl');s.el((0,1.6,2.2),(3.4,2.6,3),v,k=.4);hairs(s,P,s.mat(0x2a1830),17,8);s.tor((0,7.4,0),4.6,.5,g);s.el((0,7.6,4.6),.9,s.mat(0xff4060,spec=1.4))
  tool(s,'blade',b.hR,b.dR,k=.7,L_=12)
@d('desert_32','影踏みラクシャ','影をふんだ相手の背後に、もう立っている。',62,0xd05a50,'assassin','影ふみ:k2;四つ手斬り:c2.4,2.2+c2.4,2.2!bleed;投げ輪:s2,.4;夜の口:r3.6!curse')
def _(s,P):
  sk=s.mat(0x7a3a5a);g=s.metal(GOLD);r=s.mat(0xe0a030);b=bip(s,P,leg=15,tor=14,sw=7.4,lt=2,style='slash',al=16,hunch=.24);legs(b,'bell',r,sk);tors(b,'vee',sk);arms(b,'tube',sk);i=s.metal(0xe0e4f0)
  for x in(-1,1):a=b.T((x*6,8,-1));e=a+A(x*8,-3+8*P.w,2);h=e+A(x*1,7-6*P.a,6+5*P.a);s.g('x%d'%x);s.cap(a,e,1.6,1.3,sk,k=.6);s.cap(e,h,1.3,1.1,sk,k=.6);s.el(h,1.5,sk);s.tor(h+A(0,3.4,1),3.6,.5,i,R=ry(x*.6)@rx(pi/2));s.tor(lerp(e,h,.7),1.6,.5,g,R=basis(n_(h-e)))
  with b.torso():s.g('nk');[s.tor((0,12.6-j*1.6,1),4+j*1.2,.5,g,R=rx(.3)) for j in range(3)]
  with b.head(1.1):H(s,P,'mask',s.mat(0xd84a3a),g,0xfff080,st=2);hairs(s,P,s.mat(0x241428),12,9,1.3,0,.6);cap_(s,'crown',g,s.mat(0x40c0ff),8.4)
  tool(s,'blade',b.hR,b.dR,i,g,k=.9,L_=14);tool(s,'blade',b.hL,(-.3,.7,.8),i,g,k=.8,L_=13)
@d('desert_33','吹き筒の砂とび','長い筒で砂の弾を飛ばす小人。筒は自分より長い。',50,0xe0d080,'ranged','砂だん:s1!slow;のろし:t1.2,2')
def _(s,P):
  c=s.mat(0xc8483a);w=s.mat(0xf0e0c0);sk=s.mat(0x7a5a48);b=bip(s,P,leg=8,tor=11,sw=6,lt=2,style='hold',al=12,hunch=.1);legs(b,'bell',w,sk);tors(b,'puff',c,None,CL);arms(b,'sleeve',c,sk)
  with b.head(1.1):s.g('h');s.el((0,4,0),(4.6,4.2,4.4),sk,k=1);eyes(s,2,4.8,3.6,1.4,0xffe060,'big');cap_(s,'cone',w,c,6.6);s.g('tb');q=.25*P.w-.05;s.push((0,2,4),rx(-q));s.cap((0,0,0),(0,0,20-3*P.a),1,1.2,s.mat(0xc8a858,pat=STRIPE,pf=.25,pa=.7,pc=0x6a4a24));s.cone((0,0,19-3*P.a),(0,0,23-3*P.a),1.2,2.6,s.metal(BRASS));s.pop()
@d('desert_34','三つ頭の見張り鷺','ひとつが見て、ひとつが食べ、ひとつが撃つ。',62,0xf0e0c0,'ranged','三本くちばし矢:s3,.16;みはり輪:R5,1;つつきおろし:r4')
def _(s,P):
  m=s.mat(0xe8dcc8);k=s.mat(0x4a4a5a);b_=s.mat(0xe08840);b=bip(s,P,leg=19,tor=10,sw=6.4,lt=1.5,style='claw',al=11,hunch=.3);legs(b,'bird',m,b_);tors(b,'egg',m,k,FE);arms(b,'wing',m,k)
  for i,(x,dy,dz) in enumerate(((0,9,3),(-6,5,1),(6,4,5))):
    q=sin(P.t+i*2);h=b.hc+A(x+q*.6,dy-2-3*P.a,dz+7*P.a*(1 if i!=1 else .4)-3*P.w);s.g('n%d'%i);s.bez(b.T((x*.4,9,1)),b.hc+A(x*1.2,1,-4),h,1.8,1.4,m,k=1)
    with hd(s,h+A(0,-2,0),P,.8,.42+x*.05):s.push((0,0,0),I3);H(s,P,'heron',m,b_,(0xffd040,0xff5040,0x60d0ff)[i],cr=k);s.pop()
@d('desert_35','天幕の主','テントの中に住んでいるのではない。テントが主だ。',70,0xf0a0a0,'ranged','杭うち:t1,4!slow;幕びらき:w6;客まねき:q6;ランプ投げ:l1!burn')
def _(s,P):
  C=[s.mat(0xd84a44),s.mat(0xf4e4c4)];g=s.metal(GOLD);w=s.mat(WOOD)
  with walk(s,P,4,9,4,w,g,1.2,'peg',o=pi/4,lean=.5):
    k=1+.04*P.br;s.g('t');n=12;[s.tri((sin(a)*2,26,cos(a)*2),(sin(a)*12*k,8,cos(a)*12*k),(sin(a+2*pi/n)*12*k,8,cos(a+2*pi/n)*12*k),C[i%2],th=.8,**CL) for i,(a,_,_) in enumerate(ring(n))];[s.tri((sin(a)*12*k,8,cos(a)*12*k),(sin(a+2*pi/n)*12*k,8,cos(a+2*pi/n)*12*k),(sin(a+pi/n)*10.6,-3,cos(a+pi/n)*10.6),C[i%2],th=.7,**CL) for i,(a,_,_) in enumerate(ring(n))];s.cone((0,6,0),(0,-1,0),10.4,10,C[0]);s.g('po');s.cap((0,24,0),(0,31,0),.7,.7,w);s.tri((0,31,0),(0,27,0),(sin(P.t),29,-8),C[0],th=.4);s.el((0,31.4,0),1.2,g)
    s.push((0,0,0),ry(.42));s.g('f');s.el((0,5,11),(4.6,6,3),s.mat(0x1c1018),op=0);eyes(s,2.2,7,13,1.5,0xffc040);mouth(s,2,13.2,2.6,P,5);s.pop();[lamp(s,(sin(a)*12.6,4+sin(P.t+a),cos(a)*12.6),1.4,g) for a in(1.5,-.7)]
@d('desert_36','石棺うらがえし','ふたの裏に人の顔が彫ってある。ふたのほうが本体。',70,0xe0c060,'melee','ふた落とし:r3.6+a1.8;棺すべり:d6,2;守りの刻印:S22')
def _(s,P):
  st=s.mat(0xc0a078,pat=VEIN,pf=.1,pa=.5,pc=0x7a5c3c);g=s.metal(GOLD);bl=s.mat(0x2c5aa8)
  with walk(s,P,2,5,4,st,st,2.4,'ball',o=pi/2):
    s.push((0,0,0),ry(.22)@rx(-.1));s.g('b');s.box((0,14,-3),(8,14,3.4),st,o=.6);s.push((3*P.a+1.4,0,1+5*P.a),ry(-.1-.3*P.w)@rx(.25*P.a));s.g('l');s.box((0,14,2),(8.6,14.6,1.6),g,o=1.2);s.el((0,22,3.6),(5,5.6,3),bl);s.el((0,21.4,5),(3.4,4.2,2.6),g);[s.el((x*1.3,22,7.2),(.9,.45,.4),s.glow(0x60ffe0)) for x in(-1,1)];s.el((0,19.6,7),(1,.3+P.j,.4),s.mat(0x4a2c10));s.cone((0,18,5.4),(0,13.6,6.4),.9,.7,bl);[s.bez((x*6,15,4),(x*2,14,6.4),(-x*3,17-0,6),1.4,1.1,g,k=.5) for x in(-1,1)];[s.box((0,10-i*3,3.6),(6.4-i*.8,.5,.5),(bl,s.mat(0xc83a34))[i%2],o=.1) for i in range(4)];s.pop();s.pop()
@d('desert_37','鎧ありじごく','甲冑を食べて育ったありじごく。口は罠のかたち。',68,0xd8a060,'melee','すり鉢:q6!slow;大あぎと:r3.4!bleed;砂はじき:l2')
def _(s,P):
  i=s.metal(0x8a7a68);m=s.mat(0xb07a48);bn=s.mat(0xf0dcae)
  with walk(s,P,6,13,6,m,bn,1.5,'claw',up=.8):
    s.g('b');[s.el((0,2.6+sin(u*3)*1.4,1-u*14),(9-abs(u-.4)*6,7.4-abs(u-.4)*5,4.6),i,k=.3,**PL) for u in np.linspace(0,1,5)];[s.cone((x*6,6,-3-j*4),(x*9,11,-5-j*4),1.3,.1,bn) for x in(-1,1) for j in range(3)]
    with hd(s,(0,-1,8),P,1.15,.3):s.g('h');s.box((0,3,1),(5,3,4),i,o=1.2);eyes(s,4,5.4,3.4,1.3,0xff8030,'glow',.7);o=.6+.5*P.w-.5*P.a;[(s.bez((x*3,2,4),(x*(8+o*3),2,9),(x*(1+o*4),2,16),1.6,.15,bn),[s.cone((x*(5.6+o*2.4-j),2,9+j*2),(x*(3+o*2-j),2,10+j*2),.7,.08,bn) for j in range(3)]) for x in(-1,1)]
@d('desert_38','千の手ぎれ像','手だけがもげて残った神像。拾った手を継いでいる。',74,0xe8c890,'melee','千手うち:c2.8,2.6+c2.8,2.6;合掌つぶし:r3.6;手のひら光:b9;落ちた手:t1.2,3')
def _(s,P):
  st=s.mat(0xd8b888,pat=VEIN,pf=.12,pa=.4,pc=0x8a6a4a);g=s.metal(GOLD);C=[st,s.mat(0x9a7a60),s.mat(0xb8a898)];b=bip(s,P,leg=13,tor=18,sw=8.4,lt=2.6,style='claw',al=18,hunch=.04);gown(b,st,g,9.4,None,0,NO);tors(b,'egg',st,None,NO)
  with b.torso():
    for i in range(10):
      x=1 if i%2 else -1;u=i//2;a=(.35+u*.42)+.08*sin(P.t+i)-.25*P.a+.2*P.w;s.g('h%d'%i);p=A(x*6,13-u*.6,-2);e=p+A(x*sin(a)*8,cos(a)*8,-1);h=e+A(x*sin(a-.3)*7,cos(a-.3)*7,3+6*P.a);m=C[i%3];s.cap(p,e,1.6,1.3,m,k=.4);s.cap(e,h,1.3,1.1,m,k=.4);s.box(h+A(0,1.4,.6),(1.4,1.8,.8),m,o=.6);[s.cap(h+A(j*.8,2.6,.6),h+A(j*1.1,5,1),.45,.35,m) for j in(-1,0,1)];s.tor(lerp(e,h,.7),1.6,.4,g,R=basis(n_(h-e)))
    s.g('pr');[s.box((x*1.1,9,8+3*P.a),(.9,3,1.6),st,o=.6,R=rz(x*.1)) for x in(-1,1)];[s.bez((x*7,13,1),(x*9,7,5),(x*1.4,7,8+3*P.a),1.7,1.3,st,k=.5) for x in(-1,1)]
  with b.head(1.05):H(s,P,'face',st,None,0xffe080,shut=1,fem=1,brow=0xc8a040);s.g('ht');[s.el((0,8.4+i*2.2,-.4),(4-i*1,1.6,4-i*1),(g,st)[i%2]) for i in range(4)];s.el((0,6.6,4.4),.8,s.glow(0x80ffe0));[s.el((x*4.6,1.4,0),(1,2.6,1),st) for x in(-1,1)]
@d('desert_39','太陽の車輪獅子','たてがみが車輪。走ると砂が硝子になる。',90,0xffb040,'heavy','日輪がけ:d8,2.2!burn;たてがみ投げ:s5,.25;獅子吼:w6;火の粉:R5,1!burn')
def _(s,P):
  m=s.mat(0xd89038);g=s.metal(0xf0b840);w=s.mat(0xf8e0b0);q=quad(s,P,L=19,H=17,ch=8,hp=6.4,w=5.4,lt=2.7,neck=(6,8),stride=8);qbody(q,'bulk',m,None,dict(FU,amp=.6));qlegs(q,'paw',m,w);qtail(q,'tuft',m,s.mat(0xff7020,emi=.5),15)
  with q.head(1.45):
    s.push((0,3,-1),rz((P.ph or P.t*.3)*.5+P.a*2));s.g('wh');s.tor((0,0,0),7.6,1.2,g,R=rx(pi/2));[s.cap((x*3,z*3,0),(x*7.4,z*7.4,0),.6,.6,g) for a,x,z in ring(8)];[s.bez((x*7.6,z*7.6,0),(x*10+z,z*10-x,-.6),(x*12.4,z*12.4,-1.6),1.6,.12,s.mat(0xff8a28,emi=.6,hi=0xffe080)) for a,x,z in ring(14)];s.pop()
    s.g('h');s.el((0,3,1),(4.6,4.4,4),m,k=1);s.el((0,1.6,4.4),(2.8,2,2.4),w,k=.8);s.el((0,2.8,6.6),(1.2,.8,.6),s.mat(0x4a2018));eyes(s,2.2,4.4,4.4,.95,0xfff0a0,'mad');mouth(s,.2,5.6,2.2,P,4,h=1.3)
@d('desert_40','ピラミッド喰い','墓を喰う虫。腹の中に部屋が七つある。',94,0xc8a0e0,'heavy','丸のみ穴:t2.6,1;のたうち:c4,3;石はき:l3;もぐり津波:y3')
def _(s,P):
  m=s.mat(0x8a6a90,spec=.5);p_=s.mat(0xd8b070,pat=LINES,pf=.35,pa=.5,pc=0x8a6a40);t=sin(ph(P))
  s.g('sa');[s.el((sin(a)*9,1,cos(a)*8-6),(5,2.4+.4*sin(P.t+i),5),s.mat(0xe0b870),k=2,**NO) for i,(a,_,_) in enumerate(ring(8))]
  h=A(t*2,30-14*P.a+3*P.w-20*P.d,6+18*P.a-8*P.w);p=[bz(A(0,0,-6),A(-2,24+4*P.w,-16+6*P.a),h,u) for u in np.linspace(0,1,8)] if 0 else [(1-u)**2*A(0,0,-6)+2*u*(1-u)*A(-2,26+4*P.w,-16+6*P.a)+u*u*h for u in np.linspace(0,1,8)];s.g('b')
  for i in range(7):s.cap(p[i],p[i+1],8.6-i*.35,8.3-i*.35,m,k=.8,**RB)
  for i in(1,2,3,4,5):v=n_(p[i+1]-p[i]);nn=n_(np.cross(v,(1,0,0)));nn=nn if nn[1]>0 or nn[2]<0 else -nn;c=p[i]+nn*7.4;s.push(c,basis(nn));s.g('y%d'%i);s.box((0,2,0),(4.6-i*.3,3.4,4.6-i*.3),p_,o=.1,tp=-.9);s.pop()
  with hd(s,h+A(0,-3,2),P,1.55,.4):H(s,P,'worm',m,None,0,n=11);[s.box((sin(a)*4.6,3+cos(a)*4.6,4),(1.1,1.1,1.4),p_,o=.2) for a,_,_ in ring(9)];eyes(s,4.6,7.6,1.4,1.1,0xffe060)
@d('desert_41','砂あらしの御者','竜巻に手綱をつけた御者。降り方は考えていない。',96,0xf0d090,'heavy','たつまき乗り:d8,2.6;手綱うち:c4,2.4;つむじ三つ:s3,.4!slow;砂の壁:W')
def _(s,P):
  m=s.mat(0xe0b870,sss=.4,pat=FLECK,pf=.6,pa=.4,pc=0xfff0c8);r=s.mat(0x7a3a4a);g=s.metal(GOLD);t=(P.ph or P.t);z=P.a*10-P.w*4;s.g('w')
  for i in range(8):u=i/7;y=1.5+i*3.4*(1-.5*P.d);R_=3.4+u*u*11;x=sin(t*1.+i*.9)*(1.6-u);s.tor((x,y,z*u),R_,1.7+u*.7,m,R=rx(.12*sin(i+t))@rz(.12*cos(i+t)),k=.8,fl=1.1,**dict(disp=NOISE,amp=.9,f=.5))
  s.g('db');[s.box((sin(t+i*1.3)*(8+i%3*3),6+i*3,cos(t+i*1.3)*(8+i%3*3)),(1.1,1.1,1.1),(s.mat(0x8a6a48),s.mat(0xc8a070))[i%2],R=ry(i+t)@rx(i),o=.2) for i in range(7)]
  y=1.5+7*3.4*(1-.5*P.d);s.push((0,y,z),rx(.25*P.a-.25*P.w)@rz(.08*sin(t)));s.g('rd');s.cone((0,0,0),(0,9,0),5.4,3.6,r,k=1,**CL);s.el((0,10,0),(4.6,3.4,3.6),r,k=1.4,**CL)
  for x in(-1,1):h=A(x*5,9+5*P.w,7+3*P.a);s.g('a%d'%x);s.bez((x*4,11,0),(x*8,8,3),h,1.7,1.3,r,**CL);s.el(h,1.4,s.mat(0x8a5a40));s.bez(h,(x*9,4,12),(x*11,-5,5),.4,.4,g)
  with hd(s,(0,12,1),P,1.05):H(s,P,'hood',s.mat(0xf0e0c0),None,0xff8030,eye='mad');cap_(s,'wide',r,g,8)
  s.pop()
