from rigs import *
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
def beard(s,m,n=5,ln=7,y=2,z=3.4):
  s.g('beard')
  for i in range(n):
    x=(i-(n-1)/2);s.bez((x*1.1,y,z-abs(x)*.4),(x*1.2,y-ln*.5,z+1.4),(x*.5,y-ln*(1-.08*abs(x)),z+.6),1.3,.25,m,k=1,disp=FUR,amp=.5,f=.7)
def hair(s,m,ln=6,n=9,spike=False,z=0,y=6.6,r=4.7,front=True):
  s.g('hair');s.el((0,y,-.6),(r,r*.86,r),m,k=1,disp=FUR,amp=.5,f=.6)
  for i in range(n):
    a=pi*(.32+1.36*i/(n-1));x,q=sin(a)*r*.95,cos(a)*r*.95
    if spike:s.bez((x*.7,y+1,q*.7),(x*1.5,y+3,q*1.5-1),(x*1.9,y+2+ln*.4,q*1.9-3),1.6,.12,m,k=.6)
    else:s.bez((x,y,q),(x*1.25,y-ln*.5,q*1.25),(x*1.1,y-ln,q*1.1),1.7,.35,m,k=.8,disp=FUR,amp=.4,f=.7)
  if front:
    for i in range(5):x=(i-2)*1.7;s.bez((x*.8,y+3,3.1),(x*1.1,y+2,5.2),(x*1.25,y-.8-.5*(i%2),4.5-abs(x)*.25),1.2,.2,m,k=.5)
# ---------------- 骸骨
def skel_base(s,P,style,bc=BONE,eye=0x58d8ff,**k):
  m=s.mat(bc,spec=.3,pat=VEIN,pf=.35,pa=.35,pc=0x5a4a3a);b=Bip(s,P,leg=17,tor=14,sw=6.2,hip=3,lt=2,hunch=.16,style=style,**k);b.legs_(m,m,'bone');b.arms_(m,m,'bone');t_ribs(b,m,s.mat(0x1c1420,spec=0));return b,m
@en('skel')
def _(s,P):
  b,m=skel_base(s,P,'slash');rag=s.mat(0x7a2830);belt_cloth(b,rag,9);ir=s.metal(0x8a8894,pat=SPOTS,pf=.35,pa=.7,pc=0x7a4a2c)
  with b.head(1.05):
    h_skull(s,P,m);s.g('cap');s.el((0,7.2,-.4),(4.9,3.6,5.4),ir,disp=NOISE,amp=.3,f=.5);s.el((0,2.6,1),(5.6,3.6,6.4),ir,op=1);s.tor((0,6.3,-.3),4.8,.55,ir);s.cone((0,10,-.4),(0,13.4,-1),.9,.12,ir)
  b.pauld(ir,3.2);sword(s,b.hR,b.dR,15,1.5,m=ir);shield(s,b.hL,s.mat(0x6a4a30,disp=0) if 0 else s.mat(0x74502e,pat=LINES,pf=.18,pa=.5,pc=0x3e2814),ir,'round',6.6)
@en('skelArcher')
def _(s,P):
  b,m=skel_base(s,P,'bow',0xd8d0b0,0x70f090);g=s.mat(0x3e5a3a);belt_cloth(b,g,8);b.cape(g,20,.9)
  with b.torso():
    s.g('qv');s.cone((3,2,-4.5),(-2,15,-6.5),2.1,2.6,s.mat(LEA),disp=RIB,amp=.3,f=.3)
    for i in range(4):s.cap((-2+i*.7,14,-6.5),(-3+i*1.1,20,-7.4),.3,.3,s.mat(WOOD));s.el((-3+i*1.1,20,-7.4),(.8,1.6,.5),s.mat(0xd8d0c0))
  with b.head(1.05):h_skull(s,P,m,0x70f090);s.g('hood');s.el((0,6,-1.8),(5.6,5.6,5.2),g,disp=CLOTH,amp=.4,f=.7);s.el((0,3.4,4),(4.4,5.2,5.4),g,op=1,k=.4);s.bez((0,10,-3),(0,12,-6),(0,9,-9),2,.4,g,k=2)
  dr=P.w;bow(s,b.hL,pull=lerp(A(*b.hL)+A(0,0,-4),b.hR,max(P.w,.0)) if P.w>.3 else None)
@en('R32_armorSkel')
def _(s,P):
  ir=s.metal(0x687084,pat=SPOTS,pf=.3,pa=.6,pc=0x6a4430);b=Bip(s,P,leg=17,tor=15,sw=7.6,lt=2.4,hunch=.14,style='smash');m=s.mat(0xcfc6aa);b.legs_(ir,ir,'armor');b.arms_(ir,ir,'armor');t_armor(b,ir,s.metal(0x9a7a3a),emb=s.glow(0x60e8ff));b.pauld(ir,4.6,s.metal(0x9a7a3a),2)
  with b.head(1.08):h_skull(s,P,m,0x50e0ff);s.g('cap');s.el((0,7,-.6),(5.1,4,5.6),ir);s.el((0,2.6,2),(5.8,3.9,7),ir,op=1);[s.bez((x*4,8,0),(x*8,10,-1),(x*8.4,15,0),1.3,.15,m) for x in(-1,1)]
  axe(s,b.hR,b.dR,14,sz=1.05);belt_cloth(b,s.mat(0x37506a),9)
@en('R32_skelMage')
def _(s,P):
  b=Bip(s,P,leg=16,tor=14,sw=6,hunch=.2,style='staff');m=s.mat(BONE);r=s.mat(0x5a3590,pat=GRAD,pf=0);g=s.metal(GOLD);b.arms_(r,m,'robe');b.robe(r,g,5,9.6,s.mat(0x32205a));t_cloth(b,r);b.cape(s.mat(0x3a2468),22);b.legs_(m,m,'bone')
  with b.head(1.08):
    h_skull(s,P,m,0xd070ff);s.g('hood');s.el((0,5.6,-1.6),(5.7,6,5.4),r,disp=CLOTH,amp=.4,f=.7);s.el((0,3.2,4.2),(4.5,5.2,5.4),r,op=1,k=.4);s.tor((0,-1.8,0),5,1.2,r,k=1);crown(s,g,8.6,4.4,5,3.6,s.glow(0xd070ff))
  staff(s,b.hR,b.dR,18,orb=0xc060ff,kind='skull')
@en('bigKnight')
def _(s,P):
  m=s.mat(0xd8ceb0);ir=s.metal(0x4a5470);g=s.metal(GOLD);b=Bip(s,P,leg=20,tor=18,sw=9,hip=4.4,lt=2.9,hunch=.1,style='smash');b.legs_(ir,ir,'armor');b.arms_(ir,ir,'armor');t_armor(b,ir,g,emb=s.glow(0x60e0ff));b.pauld(ir,6,g,3,g);b.cape(s.mat(0x7a1c2c,pat=GRAD,pf=0),32,1.2)
  with b.head(1.3):h_skull(s,P,m,0x60e8ff);crown(s,g,8,4.3,6,3.6,s.glow(0x60c0ff))
  sword(s,b.hR,b.dR,25,2.6,glow=s.glow(0x70d8ff));belt_cloth(b,s.mat(0x7a1c2c),12,4)
# ---------------- 小鬼
def gob(s,P,c,style='slash',**k):
  m=s.mat(c,pat=SPOTS,pf=.3,pa=.35,pc=shade(c,.6));b=Bip(s,P,leg=12,tor=12,sw=6.2,hip=3.6,lt=2.1,hunch=.3,style=style,al=14,**k);lt=s.mat(LEA);b.legs_(m,None,'beast');b.arms_(m,m,'beast',claws=s.mat(DARK));t_beast(b,m,s.mat(shade(c,1.25)),fat=1.12);return b,m,lt
@en('goblin')
def _(s,P):
  b,m,lt=gob(s,P,0x5f9a3a);belt_cloth(b,s.mat(0x7a4a2c),7,4)
  with b.torso():s.g('st');s.cap((-6,11.5,2),(5,2,5.5),.9,.9,lt);s.tor((0,1,0),5.4,1,lt);s.el((-3.4,0,5.4),(1.9,1.8,1.2),lt)
  with b.head(1.12):h_goblin(s,P,m,hair=s.mat(0x2c1c20))
  b.pauld(s.metal(0x7c6a5a),3);axe(s,b.hR,b.dR,10,s.metal(0x8c929c),.8,False)
@en('R32_bomberGoblin')
def _(s,P):
  b,m,lt=gob(s,P,0x8a9a3a,'throw');belt_cloth(b,s.mat(0x35406a),7,4)
  with b.torso():
    s.g('st');s.cap((-6,11.5,2),(5,2,5.5),.9,.9,lt);s.cap((6,11.5,2),(-5,2,5.5),.9,.9,lt)
    for i in range(4):s.g('sb%d'%i);s.el((-3.6+i*2.3,3+i*1.5,6.4),1.35,s.mat(0x26242e,spec=.8,gloss=20))
    s.g('bag');s.el((0,8,-6.5),(5.4,6,4),lt,disp=CLOTH,amp=.5,f=.6)
  with b.head(1.12):
    h_goblin(s,P,m);s.g('gog');s.tor((0,7.2,0),4.8,.7,lt);[(s.tor((x*2,7.6,4.3),1.5,.55,s.metal(GOLD),R=rx(pi/2)),s.el((x*2,7.6,4.2),(1.3,1.3,.6),s.mat(0x70d0e8,spec=1,gloss=40))) for x in(-1,1)]
  s.g('bomb');h=b.hR+A(0,3.6,0);s.el(h,3.9,s.mat(0x24222c,spec=.9,gloss=24));s.cone(h+A(0,3.2,0),h+A(0,4.8,0),1.2,1.2,s.metal(GOLD));s.bez(h+A(0,4.6,0),h+A(0,7.5,0),h+A(2,8.6,0),.3,.25,s.mat(0xd8c8a0));s.el(h+A(2.2,9,0),1.1,s.glow(0xffb030))
def shaman(s,P,sk,rb,trim,orb,kind,big=0,horn=0):
  b=Bip(s,P,leg=15+big,tor=13+big,sw=6+big*.5,hunch=.26,style='staff');m=s.mat(sk);r=s.mat(rb);b.robe(r,trim,5+big*.4,9+big,s.mat(shade(rb,.6)),tat=True);t_cloth(b,r);b.arms_(r,m,'robe',claws=s.mat(DARK));b.legs_(m,None,'beast')
  fz=s.mat(shade(rb,1.35))
  with b.torso():
    s.g('mant')
    for i in range(9):a=(i-4)*.62;s.bez((sin(a)*3,12.5+big,cos(a)*3),(sin(a)*8,11+big,cos(a)*7),(sin(a)*8.6,4.5+big,cos(a)*7.8),2.2,.6,fz,k=1.2,disp=FEATH,amp=.6,f=.5)
    s.g('neck');[s.cone((sin(a)*5,9.5+big,cos(a)*5),(sin(a)*6.6,6.5+big,cos(a)*7),.8,.1,s.mat(BONE)) for a in(-.8,-.4,0,.4,.8)]
  with b.head(1.1+big*.03):
    h_hood(s,P,s.mat(shade(rb,.75)),None);mk=s.mat(BONE,pat=VEIN,pf=.3,pa=.5,pc=0x4a3626);s.g('mask');s.el((0,4.4,4),(3.5,5.2,1.9),mk,k=.5);s.cone((0,2.4,5),(0,.6,8.8),1.4,.4,mk,k=.8)
    for x in(-1,1):s.el((x*1.5,5.2,5.4),(.95,.7,1),s.mat(0x100a10),op=1);s.el((x*1.5,5.2,5.0),(.62,.5,.5),s.glow(orb));s.g('hn%d'%x);s.bez((x*2.6,8.4,2.6),(x*(6+horn*2),11,2),(x*(5+horn*2),15+horn*2,-1),1.2,.15,mk,disp=RIB,amp=.25,f=.6);s.g('mask')
    s.g('fth');[s.bez((i*1.3,9,1.4),(i*2.4,14,0),(i*3.4,18-abs(i),-3),.9,.25,s.mat(c),bul=.7) for i,c in((-2,0xc83c30),(-1,0xe8a030),(0,0xc83c30),(1,0xe8a030),(2,0xc83c30))]
  staff(s,b.hR,b.dR,17+big,orb=orb,kind=kind);return b
@en('shaman')
def _(s,P):shaman(s,P,0x9a7a58,0x6a5a34,s.mat(0xc04830),0x50f0b0,'orb')
@en('chiefShaman')
def _(s,P):
  b=shaman(s,P,0x9a7a58,0x7a3226,s.metal(GOLD),0x50f0b0,'skull',3,2);b.cape(s.mat(0x4c6a34,disp=0) if 0 else s.mat(0x4c6a34),26,1.1)
@en('R32_bloodShaman')
def _(s,P):
  shaman(s,P,0x8a5a5a,0x7a1424,s.mat(0x2a0a14),0xff3040,'skull',1,1)
@en('R32_B_ancestor')
def _(s,P):
  b=shaman(s,P,0xb0a888,0x3a4436,s.metal(GOLD),0x60ffa0,'skull',7,4);b.cape(s.mat(0x24302a),38,1.3);s.g('orbs')
  for i in range(6):a=i*pi/3+P.t*.17;s.el(A(sin(a)*17,34+sin(a*2)*3,cos(a)*15-4),1.5,s.glow(0x60ffa0))
# ---------------- 騎士
def knight(s,P,c,trim,eye,helm='knight',style='slash',sz=0,plume=None,cape=None,sash=None,pauld=0,emb=None,metal=True,pat=None,**k):
  m=s.metal(c,**(pat or {})) if metal else s.mat(c,spec=.6,gloss=20,**(pat or {}));t=s.metal(trim);b=Bip(s,P,leg=17+sz,tor=15+sz*.8,sw=7.6+sz*.45,hip=3.8+sz*.15,lt=2.5+sz*.1,style=style,**k);b.legs_(m,m,'armor',t);b.arms_(m,m,'armor',t);t_armor(b,m,t,emb=emb);b.pauld(m,4.6+sz*.3,t,pauld,t)
  if cape is not None:b.cape(s.mat(cape,pat=GRAD,pf=0),None,1.1)
  if sash is not None:belt_cloth(b,s.mat(sash),10+sz*.5,3.6)
  with b.head(1.08+sz*.02):h_helm(s,P,m,t,eye,helm,None if plume is None else s.mat(plume))
  return b,m,t
@en('knight')
def _(s,P):
  b,m,t=knight(s,P,0xb4bcd0,GOLD,0x70d0ff,plume=0xc83038,cape=0x2c4c9a,sash=0x2c4c9a);sword(s,b.hR,b.dR,17,1.7);shield(s,b.hL,s.mat(0x2c4c9a,spec=.5),t,'kite',6.4,t)
@en('R32_phantomKnight')
def _(s,P):
  b,m,t=knight(s,P,0x5a6e8c,0x8ab0c8,0x60ffff,'wing',fl=5,cape=0x304a66,sash=0x304a66,emb=s.glow(0x60ffff));sword(s,b.hR,b.dR,20,1.9,m=s.mat(0x8ae8ff,emi=.8,hi=0xffffff));s.g('ws')
  for i in range(7):a=i*.9;q=sin(P.t+i)*1.5;s.bez((sin(a)*4,9,cos(a)*3),(sin(a)*6+q,4,cos(a)*4-3),(sin(a)*4-q,.8,cos(a)*4-8),1.6,.2,s.mat(0x6ad8f0,emi=.55),k=1)
@en('N88_drownedKnight')
def _(s,P):
  rs=dict(pat=SPOTS,pf=.28,pa=.8,pc=0x3c6a4a);b,m,t=knight(s,P,0x5e7e80,0x8a7440,0x60ffd0,'bucket','thrust',sash=0x2c5048,pat=rs,hunch=.2);sw=s.mat(0x3f8a50);s.g('weed')
  for p,q in((b.shR,0),(b.shL,1),(b.hc,2),(b.elR,3)):
    for i in range(3):s.bez(A(*p)+A(i-1,1.5,1),A(*p)+A(i*2-2,-2,4),A(*p)+A(i*2-2+sin(P.t+q+i),-9-i*2,3),1.1,.3,sw,k=.5,bul=.4)
  s.g('barn');[s.el(A(*b.shR)+A(1+i,3-i,2),(1.1,.9,1.1),s.mat(0xd8d0b8)) for i in range(3)]
  s.g('wpn');w=s.metal(0x9aa8a0,**rs)
  with W(s,b.hR,b.dR):
    s.cap((0,-13,0),(0,21,0),.65,.65,s.mat(0x4a4a3c));[s.bez((0,20,0),(0,21,z*3.4),(0,29-abs(z)*1,z*2.6),.8,.15,w) for z in(-1,0,1)]
@en('N88_cogKnight')
def _(s,P):
  b,m,t=knight(s,P,0xb08a44,0xe0c070,0x60f0e0,'bucket',sash=None,emb=s.glow(0x60f0e0));cog(s,b.T((0,9,-7)),6.5,s.metal(0xc89a3c),P.t,rx(pi/2));s.g('key');k=b.T((0,9,-9));s.cap(k,k+A(0,0,-4),.8,.8,t);[s.tor(k+A(x*2.3,0,-6),1.7,.6,t,R=rx(pi/2)) for x in(-1,1)];sword(s,b.hR,b.dR,17,2,style='long');shield(s,b.hL,m,t,'round',6)
def cog(s,c,r,m,t=0,R=I3,n=10,nm='cog',th=1.1):
  s.g(nm);s.push(c,R@ry(t));s.tor((0,0,0),r*.72,r*.2,m,fl=1.2);s.el((0,0,0),(r*.24,th,r*.24),m)
  for i in range(4):a=i*pi/2;s.cap((0,0,0),(sin(a)*r*.7,0,cos(a)*r*.7),.5,.5,m)
  for i in range(n):a=i/n*2*pi;s.box((sin(a)*r*.94,0,cos(a)*r*.94),(r*.13,th*.8,r*.16),m,R=ry(a),o=.15)
  s.pop()
@en('gearSoldier')
def _(s,P):
  br=s.metal(0xb88a44,pat=SPOTS,pf=.3,pa=.5,pc=0x6a4a2a);ir=s.metal(0x6a6e7c);b=Bip(s,P,leg=15,tor=13,sw=7,lt=2.3,style='thrust',hunch=.05);b.legs_(ir,br,'armor',br);b.arms_(ir,br,'armor',br)
  with b.torso():
    s.g('chest');s.cone((0,1,0),(0,12,0),5,6.8,br,k=.5,o=1.2);s.el((0,12.4,0),(6.6,2.4,6),br,k=1);[s.tor((0,y,0),5.3+y*.12,.5,ir) for y in(2,11)];s.g('win');s.el((0,7,5.4),(3,3,1.8),s.mat(0x1a1420));s.g('b');s.cap((0,1,-6),(0,14,-6),2,2,ir);[s.cone((x*3,12,-5),(x*3,18,-6),1,1.2,ir) for x in(-1,1)]
  cog(s,b.T((0,7,6.6)),2.8,s.metal(GOLD),P.t+ (P.u*2 if P.ph else 0),rx(pi/2),8,'cg',.7);b.pauld(br,3.8,ir)
  with b.head(1.05):
    s.g('head');s.cone((0,0,0),(0,8,0),4,3.6,br,o=1);s.el((0,8.2,0),(3.7,2.2,3.7),br,k=.6);s.g('v');s.box((0,4.8,3),(3,1.1,1.3),s.mat(0x140f16),o=.3);[s.el((x*1.4,4.8,3.9),.75,s.glow(0x60f0ff)) for x in(-1,1)];s.g('t');s.cap((0,9.8,0),(0,13.5,0),.4,.4,ir);s.el((0,14,0),.95,s.glow(0xffb040));s.g('m');[s.box((i*.9,2,3.6),(.25,1,.4),ir,o=.1) for i in(-2,-1,0,1,2)]
  spear(s,b.hR,b.dR,18,big=1.1,sh=ir)
@en('N42_mirrorKnight')
def _(s,P):
  b,m,t=knight(s,P,0xd8e6f4,0x90b8e8,0xa0e0ff,'wing',sash=0x5a78b8,cape=0x7a98d0,plume=0xf0f4ff);sword(s,b.hR,b.dR,18,1.6);gl=s.mat(0xb8e8ff,spec=1.2,gloss=50,metal=.9);s.g('shd');s.push(A(*b.hL)+A(0,1,3),ry(-.3));s.el((0,0,0),(7,9.5,1.2),gl);s.tor((0,0,0),8.2,.95,t,R=rx(pi/2));[s.cone((0,y*8.6,0),(0,y*12,0),1.2,.1,t) for y in(-1,1)];s.pop()
@en('N33_shadowLancer')
def _(s,P):
  b,m,t=knight(s,P,0x3c3450,0x7a50c0,0xd060ff,'horn','thrust',cape=0x241a38,sash=0x4a2878,pauld=1,emb=s.glow(0xb050ff));spear(s,b.hR,b.dR,19,s.metal(0x9a80d8),1.6,sh=s.mat(0x2a2038));shield(s,b.hL,m,t,'kite',5.4)
@en('N42_aegisWarden')
def _(s,P):
  b,m,t=knight(s,P,0xe4e6f0,GOLD,0xffe080,'knight','slash',9,plume=0xf0c040,cape=0xb03040,sash=0xb03040,pauld=2,emb=s.glow(0xffd050));s.g('halo');c=b.hc+A(0,7,-8);s.tor(c,12,.8,t,R=rx(pi/2));[s.cone(c+A(sin(a)*12,cos(a)*12,0),c+A(sin(a)*18,cos(a)*18,0),1,.1,t) for a in np.arange(10)*pi/5];mace(s,b.hR,b.dR,14,t,4.2);shield(s,b.hL,m,t,'tower',9.5,s.glow(0x60c8ff),z=3)
@en('N33_thunderLord')
def _(s,P):
  b,m,t=knight(s,P,0x34549a,0xf0c840,0xfff080,'horn','smash',8,cape=0x20305e,sash=0xe8c040,pauld=3,emb=s.glow(0xfff060));mace(s,b.hR,b.dR,17,s.metal(0xe8c850),4.4);s.g('bolt');e=s.glow(0xfff080)
  for i in range(5):a=i*1.26+.4;c=A(sin(a)*15,26+7*cos(a*2),cos(a)*13);s.cap(c,c+A(2,-3,0),.5,.4,e);s.cap(c+A(2,-3,0),c+A(-.6,-3.6,0),.4,.4,e);s.cap(c+A(-.6,-3.6,0),c+A(1.4,-7.4,0),.45,.1,e)
@en('B_fallenSword')
def _(s,P):
  b,m,t=knight(s,P,0x3a3a48,0x8a2030,0xff3028,'horn','smash',14,cape=0x5a1018,sash=0x5a1018,pauld=3,emb=s.glow(0xff3020),hunch=.2);bl=s.metal(0x5a5a6c,pat=VEIN,pf=.16,pa=.9,pc=0xff4030);sword(s,b.hR,b.dR,40,4.6,m=bl,gd=s.metal(0x8a2030),glow=s.glow(0xff4030));s.g('chn')
  for i in range(7):p=lerp(b.shL,b.T((6,2,9)),i/6);s.tor(p,1.1,.4,s.metal(0x70707c),R=rz(i*1.5)@rx(i))
@en('R32_B_shadowLord')
def _(s,P):
  b,m,t=knight(s,P,0x241c34,0x9a1c3c,0xff2050,'horn','claw',12,cape=0x140c20,pauld=3,emb=s.glow(0xff2050),fl=4);b.robe(s.mat(0x1c1428),t,6,13,tat=True);sm=s.mat(0x32204c,emi=.25)
  for x in(-1,1):
    for i in range(4):q=sin(P.t+i)*2;s.g('tn%d%d'%(x,i));s.bez(b.T((x*3,14-i*2,-5)),b.T((x*(12+i*3),24-i*6+q,-9)),b.T((x*(20+i*1.5+P.a*3),16-i*9-q,2+P.a*8)),2.2,.2,sm,disp=RIB,amp=.4,f=.4)
# ---------------- 影・術士
@en('assassin')
def _(s,P):
  c=s.mat(0x3a364a);b=Bip(s,P,leg=17,tor=13,sw=6.2,lt=1.9,hunch=.34,style='slash',stride=7);b.legs_(c,s.mat(0x221f2c),'cloth');b.arms_(c,s.mat(0x221f2c),'cloth');t_cloth(b,c,belt=s.mat(0x9a2030));b.cape(s.mat(0x2a2636),20,.9);b.pauld(s.metal(0x50506a),2.9)
  with b.torso():s.g('st');s.cap((-5,11,3),(4.6,2,4.8),.8,.8,s.mat(LEA));[s.cone((-3+i*2.2,8.6-i*2.3,5.4),(-3.4+i*2.2,5-i*2.3,6.4),.5,.1,s.metal(IRON)) for i in range(3)]
  with b.head(1.05):h_hood(s,P,c,0xff3040);s.g('mk');s.el((0,2,4),(3.2,2.3,1.8),s.mat(0x9a2030),disp=CLOTH,amp=.3,f=1)
  q=sin(P.t)*1.5;s.g('sc');n=b.hc;[s.bez(n+A(x,0,-3),n+A(x*3,2+q,-10),n+A(x*4,-3-q+x*2,-18),1.7,.4,s.mat(0xb0283a),k=.8,disp=CLOTH,amp=.3,f=.6) for x in(-1,.6)]
  sword(s,b.hR,b.dR*A(1,.3,1)+A(0,-.3,.5),11,1.1,style='curve');sword(s,b.hL,A(-.2,-.2,1),11,1.1,style='curve')
def caster(s,P,rb,trim,style='staff',leg=16,tor=13,sw=5.8,cape=None,front=None,skin=0xf0c8a8,big=0,**k):
  b=Bip(s,P,leg=leg+big,tor=tor+big*.7,sw=sw+big*.3,style=style,hunch=k.pop('hunch',.06),**k);r=s.mat(rb,pat=GRAD,pf=0);b.robe(r,trim,4.8+big*.3,9.4+big*.75,front);t_cloth(b,r);sk=s.mat(skin,sh=shade(skin,.6),sss=.3);b.arms_(r,sk,'robe')
  if cape is not None:b.cape(s.mat(cape,pat=GRAD,pf=0),None,1.05)
  return b,r,sk
def hat(s,m,band,y=8.4,r=9,h=13,bend=1):
  s.g('hat');s.cone((0,y-.5,0),(0,y+.3,0),r,r*.96,m,o=.35,disp=CLOTH,amp=.25,f=.4);s.bez((0,y,0),(0,y+h*.7,-.5),(0,y+h*.8,-6*bend),4.9,.5,m,k=1.5,disp=CLOTH,amp=.4,f=.5);s.g('bd');s.tor((0,y+1.4,0),4.4,.85,band);s.el((0,y+1.6,4.6),1.1,s.metal(GOLD))
@en('N33_witch')
def _(s,P):
  b,r,k=caster(s,P,0x9a2838,s.metal(GOLD),front=s.mat(0x3a1420),cape=0x4a1626)
  with b.head(1.15):face(s,P,k,0xe05030,female=True);hair(s,s.mat(0xd87028),13,11);hat(s,s.mat(0x4a1c30),s.metal(GOLD))
  staff(s,b.hR,b.dR,17,orb=0xff8030)
@en('N33_frostMage')
def _(s,P):
  b,r,k=caster(s,P,0x4a86c0,s.mat(0xe8f4ff),front=s.mat(0xd8ecff),cape=0xa8d0ee,skin=0xc8dcec);w=s.mat(0xf0f6ff)
  with b.torso():s.g('fur');s.tor((0,12,0),5,2.2,w,disp=FUR,amp=1.1,f=.8)
  with b.head(1.1):h_hood(s,P,r,0x90f0ff);beard(s,w,5,9);s.g('ic');[s.cone((i*2,8.5,2),(i*3.4,14-abs(i)*1.4,0),1,.1,s.mat(0xa8ecff,spec=1,gloss=40,sss=.5)) for i in(-2,-1,0,1,2)]
  staff(s,b.hR,b.dR,16,wd=s.mat(0x9ab4cc),orb=0xc0f8ff,kind='ice')
def priest(s,P,big=0):
  g=s.metal(0xb09048);b,r,k=caster(s,P,0x6e6a70,g,front=s.mat(0x3c383e),cape=0x3a363c,skin=0x9a9090,big=big,hunch=.14)
  with b.torso():s.g('stole');[s.cap((x*2.4,12+big*.7,4.4),(x*2.2,-2,6.4),1.3,1.4,s.mat(0xb8542a),k=.3) for x in(-1,1)]
  return b,r,g
@en('N88_ashPriest')
def _(s,P):
  b,r,g=priest(s,P)
  with b.head(1.1):h_hood(s,P,s.mat(0x55505a),0xff8a30)
  staff(s,b.hR,b.dR,17,orb=0xff8030);s.g('em');[s.el(b.hR+A(sin(P.t+i*2)*3,8+i*3.4,cos(i*2)*3),.6,s.glow(0xffa040)) for i in range(4)]
@en('N88_ashBishop')
def _(s,P):
  b,r,g=priest(s,P,9);w=s.mat(0xd8d0c8)
  with b.head(1.25):
    face(s,P,s.mat(0xa89c98),0xff8030);beard(s,s.mat(0xc8c4c4),7,12);s.g('mit');s.cone((0,7,0),(0,11,0),4.6,5,w,o=.4);s.el((0,12.5,0),(5.2,7,2.6),w,k=2);s.box((0,12,2.6),(.7,6,.5),g,o=.2);s.box((0,13,2.6),(2.8,.7,.5),g,o=.2);s.tor((0,7.6,0),4.8,.7,g)
  staff(s,b.hR,b.dR,22,orb=0xff8030,kind='cross');s.g('cns');c=A(*b.hL)+A(0,-7,2);s.cap(b.hL,c+A(0,2,0),.3,.3,g);s.el(c,2.8,g);s.el(c+A(0,.4,1.4),1.6,s.glow(0xff7020));s.g('sm');[s.el(c+A(sin(P.t+i)*2.4,5+i*3.6,-1),1.7+i*.35,s.mat(0x8a8488)) for i in range(4)]
@en('N88_starSeer')
def _(s,P):
  g=s.metal(0xe8c860);b,r,k=caster(s,P,0x28367e,g,front=s.mat(0x151c4c,pat=DOTS,pf=.16,pa=.8,pc=0xffe890),cape=0x1c2460,big=9)
  with b.head(1.25):face(s,P,k,0x5080ff,brow=0xe8e8f0);w=s.mat(0xe8eaf4);beard(s,w,7,16);hair(s,w,8,9,front=False);hat(s,r,g,h=17);s.g('stz');[s.el((sin(a)*4.6,10+i*1.6,cos(a)*4.4-i*.4),.62,s.glow(0xffe890)) for i,a in enumerate((.2,1.0,-.7,.5))]
  staff(s,b.hR,b.dR,22,orb=0xfff0a0,kind='moon');s.g('arm');c=A(*b.hL)+A(0,7,3);[s.tor(c,5.4,.4,g,R=rx(a+P.t*.15)@rz(a*2)) for a in(0,1,2.1)];s.el(c,2.1,s.glow(0x80b0ff));s.g('pl');[s.el(b.hc+A(sin(P.t*.3+i*1.3)*19,6+sin(i*2)*8,cos(P.t*.3+i*1.3)*17),1.3+.4*(i%3),s.mat((0xe89050,0x70b0e8,0xd8c080,0xb070e0,0x80e0b0)[i],spec=.6)) for i in range(5)]
def lady(s,P,dr,trim,skin,hr,eye,big=8,style='staff',puff=1.,**k):
  b=Bip(s,P,leg=17+big,tor=12+big*.55,sw=5+big*.2,hip=3,style=style,hunch=.0,lt=1.7,al=15+big*.6,**k);r=s.mat(dr,pat=GRAD,pf=0);r2=s.mat(shade(dr,1.3));b.robe(r,trim,4.4+big*.2,(10+big*.9)*puff,None,folds=1.1);bt=b.T((0,0,0));s.g('ov')
  for x in(-1,1):s.bez(bt+A(x*2,1,2),bt+A(x*(8+big*.7)*puff,-2,2),A(bt[0]+x*(9+big*.9)*puff,3,3),3.4,3.0,r2,k=1.4,disp=CLOTH,amp=.7,f=.6);s.bez(bt+A(x*2,1,-2),bt+A(x*(7+big*.6)*puff,-1,-5),A(bt[0]+x*(8+big*.8)*puff,3,-8),3.4,3,r2,k=1.4,disp=CLOTH,amp=.7,f=.6)
  t_cloth(b,r,belt=trim,chest=.95);sk=s.mat(skin,sh=shade(skin,.6),sss=.3);b.arms_(sk,sk,'cloth')
  with b.torso():s.g('dec');s.el((0,b.tor*.92,1.6),(3.2,2,2.4),sk,k=.5)
  s.g('puf');[s.el(p,(3.1+big*.1),r2,disp=CLOTH,amp=.5,f=.6) for p in(b.shR,b.shL)];return b,r,r2,sk
@en('B_empress')
def _(s,P):
  g=s.metal(0xe8c050);b,r,r2,k=lady(s,P,0x6a3aa8,g,0xf0dcec,0xe8e4f4,0xb060ff,12);b.cape(s.mat(0x32185c),46,1.2)
  with b.torso():s.g('col');[s.bez((sin(a)*4,17,cos(a)*3-1),(sin(a)*8,22,cos(a)*4-4),(sin(a)*10,28,cos(a)*3-6),2.2,.4,s.mat(0x8a54cc),k=.8) for a in np.linspace(1.7,4.6,8)]
  with b.head(1.3):face(s,P,k,0xb050ff,female=True,brow=0xb0a8c8);hair(s,s.mat(0xe4e0f2),16,11);crown(s,g,9.4,4,7,5.5,s.glow(0xc070ff))
  staff(s,b.hR,b.dR,26,wd=s.metal(0xc8a050),orb=0xc070ff,kind='orb')
@en('N33_crystalQueen')
def _(s,P):
  ic=s.mat(0x90e0ff,spec=1.2,gloss=44,sss=.5,pat=VEIN,pf=.22,pa=.5,pc=0xf0ffff);b,r,r2,k=lady(s,P,0x6ab8e0,ic,0xd8ecfa,0,0,10);s.g('skc')
  for i in range(14):a=i/14*2*pi;q=(i%3);s.cone(b.o+A(sin(a)*(9+q),-9-q*3,cos(a)*(9+q)),b.o+A(sin(a)*(21+q*3),-5-q*5,cos(a)*(21+q*3)),2,.1,ic)
  with b.head(1.28):face(s,P,k,0x40b0f0,female=True,brow=0x90c0e0);hair(s,s.mat(0xb8e4fa),18,11);s.g('cr');[s.cone((i*1.5,9,1.5-abs(i)*.4),(i*3,18-abs(i)*2,-1),1.1,.1,ic) for i in(-3,-2,-1,0,1,2,3)]
  s.g('bk');[s.cone(b.T((x*3,12,-4)),b.T((x*(10+i*4),26-i*8,-12)),2,.1,ic) for x in(-1,1) for i in range(3)];staff(s,b.hR,b.dR,24,wd=ic,orb=0xe0ffff,kind='ice')
@en('N90_kaleido')
def _(s,P):
  g=s.metal(0xe8d8f0);b,r,r2,k=lady(s,P,0xc06ab0,g,0xf4e0f0,0,0,10,'cast');C=[0xff6a8a,0xffd05a,0x6ae0a0,0x5ab0ff,0xb07aff];s.g('gm')
  for i in range(20):a=i/20*2*pi;y=-6-(i%4)*5;q=8+(i%4)*3.6;s.box(b.o+A(sin(a)*q,y,cos(a)*q),(1.5,2.2,.6),s.mat(C[i%5],spec=1.2,gloss=40,sss=.5),R=ry(a)@rx(-.4)@rz(.78),o=.2)
  with b.head(1.28):face(s,P,k,0xc050d0,female=True,brow=0x8a5a90);hair(s,s.mat(0x7a4aa8),18,11);crown(s,g,9,4,5,5,s.glow(0xff90d0))
  for i in range(8):a=i/8*2*pi+P.t*.13;c=b.T((0,16,-7))+A(sin(a)*17,cos(a)*17,0);s.g('kp%d'%i);s.box(c,(2.4,4.4,.8),s.mat(C[i%5],spec=1.2,gloss=40,sss=.6),R=rz(-a),o=.3);s.tor(c,0.1,.1,g)
def twin(s,P,c,c2,eye,flip):
  g=s.metal(0xe0c060);b=Bip(s,P,leg=24,tor=20,sw=7.4,style='hold',hunch=.05,fl=0);r=s.mat(c,pat=GRAD,pf=0);b.robe(r,g,6,14,s.mat(c2));t_cloth(b,r);b.arms_(r,s.mat(0xe8d0c0),'robe');b.cape(s.mat(c2),40,1.1);b.pauld(r,4.6,g)
  with b.head(1.35):h_hood(s,P,r,eye,peak=1.7);s.g('ep');s.tor((0,1,0),6.3,.6,g)
  s.g('bk');h=(A(*b.hR)+A(*b.hL))/2+A(0,2,2);pg=s.mat(0xf0e6cc,pat=LINES,pf=.5,pa=.5,pc=0x9a8a70);cv=s.mat(shade(c2,1.2))
  for x in(-1,1):s.push(h,rx(-.5)@rz(x*.28));s.box((x*4.4,.6,0),(4.2,.8,5.4),pg,o=.3);s.box((x*4.5,-.6,0),(4.7,.5,5.9),cv,o=.3);s.pop()
  for i in range(5):a=i/5*2*pi+P.t*.2;c0=b.T((0,12,0))+A(sin(a)*18,sin(a*2)*5,cos(a)*17);s.g('fb%d'%i);R=ry(a)@rx(.3);s.box(c0,(3,4,1),cv,R=R,o=.3);s.box(c0+R@A(.4,0,0),(2.9,3.6,.72),pg,R=R,o=.2);s.el(c0+R@A(0,0,1.1),(1,1,.4),s.glow(eye))
@en('B_twinA')
def _(s,P):twin(s,P,0x3a62c8,0x1c2c6c,0x80e8ff,0)
@en('B_twinB')
def _(s,P):twin(s,P,0xc83a40,0x641420,0xffa080,1)
@en('B_oblivion')
def _(s,P):
  g=s.metal(GOLD);b=Bip(s,P,leg=26,tor=20,sw=8.6,style='cast',hunch=.16,fl=6);r=s.mat(0x3a2a56,pat=GRAD,pf=0);b.robe(r,g,7,16,s.mat(0x181026),tat=True);t_cloth(b,r);m=s.mat(0xd8ccc0);b.arms_(r,m,'robe',claws=s.mat(DARK));b.cape(s.mat(0x1c1230),44,1.3);b.pauld(g,5,None,3,g)
  with b.head(1.45):
    h_hood(s,P,r,None,peak=.8);s.g('mk');s.el((0,4.2,3.8),(3.4,5,1.9),s.mat(0xf0ece4,spec=.7));[s.cap((x*.9,4.7,5.6),(x*2.6,5.1,4.8),.42,.3,s.mat(0x0c0810)) for x in(-1,1)];s.cap((1.6,4.4,5.4),(1.8,.8,4.9),.25,.15,s.glow(0xa060ff));crown(s,g,9.4,4.8,7,5)
  s.g('orb');o=(A(*b.hR)+A(*b.hL))/2+A(0,5,3);s.el(o,4,s.mat(0x7a40e0,emi=.7,hi=0xf0d0ff));[s.tor(o,6.4,.4,g,R=rx(a)@rz(a+P.t*.2)) for a in(.3,1.6)]
@en('B_ruler')
def _(s,P):
  g=s.metal(0xe8b848);b=Bip(s,P,leg=34,tor=27,sw=12,hip=5,lt=3.6,style='staff',hunch=.04,al=27);r=s.mat(0x2a2058,pat=GRAD,pf=0);b.robe(r,g,9,22,s.mat(0x6a1c40),folds=1.3);m=s.metal(0x3a3c5c);t_armor(b,m,g,emb=s.glow(0xffd860));b.arms_(m,m,'armor',g);b.pauld(m,8.5,g,3,g);b.cape(s.mat(0x7a1830,pat=GRAD,pf=0),64,1.5,False,1.3);s.g('erm');[s.el(b.T((sin(a)*9.5,25,cos(a)*7.4)),3.2,s.mat(0xf0ece4,pat=DOTS,pf=.3,pa=.9,pc=0x201820),k=1.5,disp=FUR,amp=.9,f=.6) for a in np.arange(11)*2*pi/11]
  with b.head(1.75):h_helm(s,P,m,g,0xffe070,'knight');beard(s,s.mat(0xe0dce8),7,12,0,4);crown(s,g,9,5,9,6,s.glow(0xff5060))
  staff(s,b.hR,b.dR,36,wd=g,orb=0xffe880,kind='cross');s.g('clk');c=b.T((0,26,-14));s.tor(c,22,1.1,g,R=rx(pi/2));s.tor(c,18.5,.6,g,R=rx(pi/2));[s.box(c+A(sin(a)*20.2,cos(a)*20.2,0),(.7,2.2,.8),g,R=rz(-a),o=.2) for a in np.arange(12)*pi/6];[s.cone(c,c+A(sin(a)*l,cos(a)*l,.6),1.1,.2,s.glow(0xffe890)) for a,l in((P.t*.17,16),(1.9,11))]
