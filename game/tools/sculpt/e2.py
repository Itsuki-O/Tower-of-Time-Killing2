from rigs import *
from e1 import beard,hair,cog,knight,lady,caster,hat
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
def horns(s,m,x=3,y=8,w=6,h=7,z=0,r=1.4,back=0):
  for q in(-1,1):s.g('hn%d'%q);s.bez((q*x,y,z),(q*(x+w),y+h*.2,z-back*.4),(q*(x+w*.8),y+h,z-back),r,.15,m,disp=RIB,amp=.25,f=.6)
def tail(s,b,m,tip=None,ln=16,r=1.6,fl=False):
  s.g('tail');a=b.T((0,1,-3));q=sin(b.P.t)*2;e=a+A(4+q,-6,-ln);s.bez(a,a+A(-3,-8,-ln*.6),e,r,.5,m,k=1,disp=BARK,amp=.2,f=.6)
  if tip=='spade':s.cone(e+A(0,-1,0),e+A(1.5,4.5,-2.5),2.2,.15,m)
  elif tip=='fire':flame(s,e,3.4,b.P,'tf')
def flame(s,c,r,P,nm='fl',c1=0xff7020,c2=0xffd860,n=5,h=2.2):
  c=A(*c);s.g(nm);m=s.mat(c1,emi=.8,hi=0xffc060);
  for i in range(n):
    a=i/n*2*pi;w=sin(P.t*1+i*2.3);s.bez(c+A(sin(a)*r*.55,0,cos(a)*r*.55),c+A(sin(a)*r*.9,r*.9,cos(a)*r*.9),c+A(sin(a)*r*.3+w*r*.25,r*(h*(.7+.3*((i*7)%3)/2)),cos(a)*r*.3),r*.55,.12,m,k=1,bul=.4)
  s.el(c,(r*.8,r*.7,r*.8),m,k=1);s.g(nm+'i');s.bez(c,c+A(0,r*.7,0),c+A(sin(P.t)*r*.2,r*h*.62,0),r*.5,.15,s.glow(c2),bul=.5)
def beast_head(s,P,m,kind='demon',eye=0xffd030,dk=None,teeth=True,sc=1):
  dk=s.mat(0x1c0a10);bn=s.mat(0xf0e6cc,spec=.5);s.g('head');s.el((0,5,0),(4.4,4,4.6),m,k=1.4,disp=BARK,amp=.25,f=.7);s.el((0,3,3.4),(2.9,2.3,3.4),m,k=1.6);s.g('jaw');s.push((0,2,1),rx(.1+P.j*.6));s.el((0,-1,2.4),(2.7,1.2,3.3),m,k=.8);[s.cone((x*1.7,-.4,4.4),(x*1.8,2.1,4.7),.6,.08,bn) for x in(-1,1)];s.pop();s.g('head');s.el((0,1.7,4.4),(2.2,.5+P.j*.8,2.4),dk,op=1,k=.3)
  for x in(-1,1):
    s.cap((x*.7,5.6,4.2),(x*3.4,7,2.8),1,.8,m,k=1);s.el((x*1.9,4.7,3.9),(1.15,.75,1),dk);s.el((x*1.9,4.7,4.4),(.85,.55,.6),s.glow(eye));s.bez((x*3.8,5,-.5),(x*6,6.4,-1.5),(x*8,8,-3.5),1.2,.15,m,k=.8)
    if teeth:s.cone((x*1.3,1.9,5.6),(x*1.4,.2,5.8),.45,.06,bn)
# ---- 石像鬼・悪魔
def garg(s,P,c,wc,eye,big=0,crown_=None,fire=False,style='claw',horn=None,op=1.):
  m=s.mat(c,pat=VEIN,pf=.3,pa=.35,pc=shade(c,.5),spec=.2);b=Bip(s,P,leg=15+big,tor=14+big,sw=7+big*.55,hip=4+big*.2,lt=2.4+big*.13,hunch=.26,style=style,al=17+big);cl=s.mat(0x3a3440 if not fire else 0x1c1014,spec=.5);b.legs_(m,cl,'beast');b.arms_(m,m,'beast',claws=cl);t_beast(b,m,s.mat(shade(c,1.18)) if not fire else s.mat(shade(c,.8),pat=VEIN,pf=.22,pa=1,pc=0xff8030),disp=ROCK if not fire else BARK,amp=.4,f=.4)
  fl=(.35+.25*sin(P.t))+(.75*P.w-.5*P.a);w=s.mat(wc,pat=VEIN,pf=.15,pa=.4,pc=shade(wc,1.35 if fire else .6))
  for x in(-1,1):batwing(s,x,b.T((x*2.6,b.tor*.86,-3.4)),w,m,.62*op,fl,1.05+big*.045)
  tail(s,b,m,'fire' if fire else 'spade',15+big)
  with b.head(1.15+big*.035):beast_head(s,P,m,eye=eye);horns(s,s.mat(horn if horn is not None else 0x55505c,spec=.5),3,7.4,6,8,back=2)
  return b,m
@en('gargoyle')
def _(s,P):garg(s,P,0x8a8896,0x5c5a6c,0xffb040)
@en('R32_B_gargoyleLord')
def _(s,P):
  b,m=garg(s,P,0x6e6488,0x57307e,0xd070ff,10,horn=0xc89a3c);g=s.metal(GOLD);b.pauld(g,5.6,None,2,g);belt_cloth(b,s.mat(0x57307e),13,4.6)
  with b.torso():s.g('col');s.tor((0,b.tor*.95,0),6.6,1.4,g);s.el((0,b.tor*.7,8.6),(2,2.6,1.2),s.glow(0xd070ff))
  with b.head(1.5):crown(s,g,8.6,3.6,6,4,s.glow(0xd070ff))
@en('fireDemon')
def _(s,P):
  b,m=garg(s,P,0x9a3420,0xc8481c,0xffe060,10,fire=True,horn=0x2a1a1e,style='claw')
  with b.head(1.5):
    for i in range(4):flame(s,(0,8-i*1.2,.5-i*2.4),2.6-.2*i,P,'mn%d'%i,n=4)
  flame(s,b.hR+A(0,1,1),3.4,P,'hf');flame(s,b.hL+A(0,1,1),3.4,P,'hf2')
@en('R32_B_infernal')
def _(s,P):
  b,m,t=knight(s,P,0x4a2430,0xe0a030,0xffc040,'horn','smash',11,sash=0xc84818,pauld=2,emb=s.glow(0xff8030))
  for i in range(5):a=pi+(i-2)*.5;flame(s,b.T((sin(a)*5,12-abs(i-2)*3,cos(a)*5-1)),5.2,P,'cp%d'%i,n=5,h=2.6)
  with b.head(1.4):flame(s,(0,9.4,-1),3.6,P,'hd',h=2.8)
  sword(s,b.hR,b.dR,24,2.6,m=s.metal(0x5a4048),glow=s.glow(0xff9030));s.g('wf')
@en('N88_candleImp')
def _(s,P):
  m=s.mat(0xc83c40);b=Bip(s,P,leg=11,tor=11,sw=5.6,lt=1.9,hunch=.24,style='staff',al=14);cl=s.mat(DARK);b.legs_(m,cl,'beast');b.arms_(m,m,'beast',claws=cl);t_beast(b,m,s.mat(0xe88068),fat=1.15);belt_cloth(b,s.mat(0x3a2430),6);tail(s,b,m,'spade',12,1.1)
  for x in(-1,1):batwing(s,x,b.T((x*2,9,-2.6)),s.mat(0x7a2030),m,.6,.4+.4*sin(P.t)+.5*P.w,.62)
  with b.head(1.25):beast_head(s,P,m,eye=0xffe060);horns(s,cl,2.8,7.6,3,5)
  s.g('cd')
  with W(s,b.hR,b.dR):w=s.mat(0xf4ead0,sss=.4);s.cap((0,-5,0),(0,2,0),.9,1.2,s.metal(GOLD));s.cone((0,2,0),(0,3,0),3,3.2,s.metal(GOLD));s.cone((0,3,0),(0,13,0),2,1.8,w,disp=NOISE,amp=.3,f=.5);[s.cap((sin(a)*1.9,11.5,cos(a)*1.9),(sin(a)*2.1,7-i,cos(a)*2.1),.7,.5,w,k=.6) for i,a in enumerate((.4,2,3.8))]
  h=b.hR+b.dR*14;flame(s,h,2.2,P,'cf',0xffa030,0xfff0a0,h=2.8)
@en('N88_flameImp')
def _(s,P):
  m=s.mat(0xb03c20,pat=VEIN,pf=.3,pa=.8,pc=0xffa040);b=Bip(s,P,leg=11,tor=11,sw=5.8,lt=2,hunch=.24,style='throw',al=14);cl=s.mat(0x2a1418);b.legs_(m,cl,'beast');b.arms_(m,m,'beast',claws=cl);t_beast(b,m,s.mat(0xe87838));tail(s,b,m,'fire',11,1.1)
  for x in(-1,1):batwing(s,x,b.T((x*2,9,-2.6)),s.mat(0xe06020),m,.6,.4+.4*sin(P.t)+.5*P.w,.62)
  with b.head(1.25):beast_head(s,P,m,eye=0xfff080);horns(s,cl,2.8,7,3,5);flame(s,(0,8.4,-.6),2.8,P,'hd',h=2.4)
  flame(s,b.hR+A(0,2.4,0),2.8,P,'hf')
@en('N88_glassAngel')
def _(s,P):
  gl=s.mat(0xa8d8f4,spec=1.2,gloss=50,sss=.6,pat=VEIN,pf=.2,pa=.3,pc=0xffffff);g=s.metal(GOLD);b=Bip(s,P,leg=17,tor=12,sw=5,lt=1.7,style='thrust',hunch=.0,fl=4);b.robe(gl,g,4.4,8.6,folds=1.1);t_cloth(b,gl,belt=g);b.arms_(gl,gl,'cloth');w=s.mat(0xe4f4ff,spec=.8,gloss=40,sss=.5)
  for x in(-1,1):birdwing(s,x,b.T((x*2,10,-3)),w,s.mat(0x9cd0f8,spec=1,gloss=40,sss=.6),.85,.55+.35*sin(P.t)+.6*P.w-.5*P.a,.95)
  with b.head(1.12):face(s,P,s.mat(0xd8eefa,spec=.8,gloss=40),0x5090e0,female=True,closed=True,brow=0x90b8d8);hair(s,s.mat(0xc8e8fc,spec=.7),9,9);s.g('ha');s.tor((0,13.4,0),4.6,.6,s.glow(0xffe080),R=rx(.12))
  spear(s,b.hR,b.dR,16,gl,1.2,sh=g)
@en('N88_iceFairy')
def _(s,P):
  b=Bip(s,P,leg=13,tor=9,sw=4,hip=2.2,lt=1.4,style='cast',al=11,fl=7);d=s.mat(0x70c8f0,spec=.5);sk=s.mat(0xe8f0f8,sh=0x90a8c8);b.legs_(sk,sk,'cloth');b.arms_(sk,sk,'cloth');t_cloth(b,d);s.g('sk');[s.bez(b.T((sin(a)*2.4,1,cos(a)*2.4)),b.T((sin(a)*7,-1,cos(a)*7)),b.T((sin(a)*8,-7+(i%2)*2,cos(a)*8)),1.8,.3,d,k=1) for i,a in enumerate(np.arange(10)*pi/5)]
  gl=s.mat(0xc0f0ff,spec=1.2,gloss=40,sss=.7,emi=.2);f=sin(P.t*2)*.3+P.w*.5;s.g('wg')
  for x in(-1,1):
    for h,l in((9,15),(-5,11)):s.g('w%d%d'%(x,h));a=b.T((x*1,6,-2));e=a+A(x*l*(.9-.2*f),h+f*8,-4);s.bez(a,(a+e)/2+A(0,1,0),e,.8,.3,gl,bul=3.2)
  with b.head(1.2):face(s,P,sk,0x40a0f0,female=True,brow=0x90b0d8);hair(s,s.mat(0xa0e0fc),8,9,spike=False);s.g('ic');[s.cone((i*1.7,9,1),(i*3,14-abs(i)*1.6,0),.9,.08,gl) for i in(-1,0,1)]
  s.g('fl');[s.box(A(*h)+A(0,3.4+sin(P.t)*.6,1),(1.5,1.5,.4),s.glow(0xb0f4ff),R=rz(.78),o=.1) for h in(b.hR,b.hL)]
def yeti(s,P,c,sk,big=0,king=False):
  m=s.mat(c,sh=0x7088b0);f=s.mat(sk);b=Bip(s,P,leg=13+big*.8,tor=17+big*1.2,sw=9.5+big*.6,hip=4.6+big*.25,lt=3.1+big*.18,hunch=.3,style='smash' if king else 'claw',al=22+big*1.3);b.legs_(m,f,'fur');b.arms_(m,f,'fur',claws=s.mat(DARK,spec=.5))
  with b.torso():s.g('chest');s.el((0,b.tor*.62,0),(b.sw*1.08,b.tor*.5,b.sw*.9),m,k=2,**dict(FURD,amp=2));s.el((0,b.tor*.2,.6),(b.sw*.92,b.tor*.4,b.sw*.84),m,k=3,**dict(FURD,amp=1.8));[s.el((x*b.sw*.4,b.tor*.66,b.sw*.72),(b.sw*.38,b.tor*.17,2),f,k=1.4) for x in(-1,1)]
  with b.head(1.25+big*.05):
    s.g('head');s.el((0,5,-.6),(5.2,5.4,5.2),m,k=1.4,**dict(FURD,amp=1.6));s.g('fc');s.el((0,4.2,3),(3.5,3.6,2.8),f,k=.8);s.el((0,2.2,4.4),(2.8,1.9,1.8),f,k=1);s.el((0,1.8,5.6),(2,.4+P.j,1.3),s.mat(0x200c18),op=1,k=.3)
    for x in(-1,1):s.cap((x*.4,5.6,5.2),(x*2.8,6.4,4.2),.8,.6,f,k=.7);s.el((x*1.4,4.7,5.2),(.8,.6,.6),s.glow(0x60d8ff));s.cone((x*1.3,1+0,5.6),(x*1.4,3,6.2),.45,.06,s.mat(0xf4f0e4))
  return b,m,f
@en('N88_yeti')
def _(s,P):yeti(s,P,0xe4ecf6,0x6a8ab4)
@en('N88_yetiKing')
def _(s,P):
  b,m,f=yeti(s,P,0xd4e4f6,0x5078a8,10,True);ic=s.mat(0x8adcff,spec=1,gloss=40,sss=.6);b.cape(s.mat(0x2c4c86),40,1.3)
  with b.head(1.75):horns(s,ic,3.8,7,6,8);s.g('ic');[s.cone((i*1.6,9,2-abs(i)*.4),(i*2.6,15.5-abs(i)*1.6,1),1.1,.08,ic) for i in(-2,-1,0,1,2)]
  for x,p in((1,b.shR),(-1,b.shL)):s.g('sp%d'%x);[s.cone(A(*p)+A(x*(1+i),3,-i*2),A(*p)+A(x*(4+i*3),13-i*2,-2-i*3),2,.1,ic) for i in range(3)]
  club(s,b.hR,b.dR,24,ic)
@en('N88_ratKing')
def _(s,P):
  m=s.mat(0x9a8a80);g=s.metal(GOLD);pk=s.mat(0xe0a0a0);b=Bip(s,P,leg=17,tor=20,sw=9,hip=5,lt=2.8,hunch=.26,style='staff',al=24);b.legs_(m,pk,'fur');b.arms_(m,pk,'fur',claws=s.mat(BONE))
  with b.torso():s.g('chest');s.el((0,12,0),(9,9,8),m,k=2,**FURD);s.el((0,4,2),(9.6,8.6,9),s.mat(0xc8b8a4),k=3,**FURD)
  b.cape(s.mat(0x8a2038,pat=GRAD,pf=0),36,1.3);s.g('erm');[s.el(b.T((sin(a)*8,19,cos(a)*6.6)),2.8,s.mat(0xf4f0ea),k=1.4,disp=FUR,amp=.8,f=.7) for a in np.arange(9)*2*pi/9];s.g('tl');a=b.T((0,1,-6));s.bez(a,a+A(-10,-14,-14),A(12,2,-24+sin(P.t)*2),2.2,.5,pk,disp=RIB,amp=.3,f=.6)
  with b.head(1.5):
    s.g('head');s.el((0,5,0),(4.4,4,4.6),m,k=1.5,**dict(FURD,amp=.8));s.bez((0,4.4,3),(0,4,7),(0,2.8,10.4),3,1.0,m,k=1.6);s.el((0,3,11.2),1.0,pk);s.g('jw');s.el((0,1.6-P.j,5.6),(1.6,.8,3),m);s.box((0,1.7,9.2),(.9,1.1,.35),s.mat(0xf4f0dc),o=.15)
    for x in(-1,1):s.g('er%d'%x);s.el((x*4.6,9,-1.4),(3.3,3.6,.9),m,R=ry(x*.3));s.el((x*4.6,9,-.7),(2.5,2.8,.7),pk,R=ry(x*.3));s.g('head');s.el((x*2.3,5.6,3.6),.95,s.glow(0xff4040));s.g('wh');[s.cap((x*1,3.4,9),(x*6,3.4+i*1.6,8),.16,.1,s.mat(0xe8e0d8)) for i in(-1,0,1)]
    crown(s,g,8.4,3.6,6,4.4,s.glow(0xff5060),z=0)
  staff(s,b.hR,b.dR,20,wd=g,orb=0xffe060,kind='orb');s.g('pil')
  for i in range(16):a=i*2.4;r=8+i*.75;s.el((sin(a)*r,1.2,cos(a)*r-2),(1.6,.9,1.6),(g,s.mat(0xd8cdb0),s.mat(0xc05070,spec=.8))[i%3])
@en('N90_jester')
def _(s,P):
  r=s.mat(0xc83048);w=s.mat(0xf0ecf4);p=s.mat(0x5a2c8a);g=s.metal(GOLD);b=Bip(s,P,leg=22,tor=16,sw=7,lt=2.1,style='throw',hunch=.1,al=20);b.legs_(r,p,'cloth');b.arms_(p,w,'cloth',side=(1,));b.arms_(r,w,'cloth',side=(-1,));t_cloth(b,s.mat(0xd8d0e4,pat=CHECK,pf=.22,pa=1,pc=0x4a2470),belt=g)
  s.g('rf');[s.cone(b.T((sin(a)*3,b.tor,cos(a)*3)),b.T((sin(a)*9.5,b.tor-1.6-(i%2)*1.4,cos(a)*8.5)),2,.8,(w,r)[i%2]) for i,a in enumerate(np.arange(12)*pi/6)];s.g('sk');[s.cone(b.T((sin(a)*4,1,cos(a)*4)),b.T((sin(a)*8.5,-7,cos(a)*8)),2.6,.3,(p,r)[i%2]) for i,a in enumerate(np.arange(10)*pi/5)]
  with b.head(1.4):
    face(s,P,w,0xe03050,brow=0x4a2470,mouth=False);s.el((0,3.4,5.2),1.1,s.mat(0xe83040,spec=.8));s.bez((-2.8,2.6,3.4),(0,.2-P.j,5.6),(2.8,2.6,3.4),.45,.45,s.mat(0xc02040));[s.cone((x*1.9,5.4,4.3),(x*1.9,8.4,3.4),.6,.1,s.mat(0x3060c0)) for x in(-1,1)];s.g('hat');s.el((0,7.6,-.6),(4.9,3.2,5),p,k=1)
    for i,(x,z,c) in enumerate(((-1,0,r),(1,0,p),(0,-1,w))):q=sin(P.t+i)*1.2;s.g('ht%d'%i);s.bez((x*2,8.4,z*2),(x*8,16,z*6),(x*(12)+q*.4,9+q,z*11),3.2,.7,c,k=1);s.el((x*12.4+q*.4,8+q,z*11.4),1.4,g)
  B=[0xff5060,0xffd050,0x50d090,0x50a0ff];s.g('jg')
  for i in range(4):a=P.t*(1 if P.k=='idle' else .5)+i*pi/2;s.el(b.T((0,b.tor+10,11))+A(cos(a)*11,sin(a)*8-4,0),2.3,s.mat(B[i],spec=.9,gloss=24))
@en('N90_doodle')
def _(s,P):
  pp=s.mat(0xf4efe0,pat=LINES,pf=.25,pa=.5,pc=0x90b0d8);bl=s.mat(0x3050c0);rd=s.mat(0xd83838);b=Bip(s,P,leg=20,tor=20,sw=9,hip=4,lt=1.6,style='claw',al=25,hunch=.05)
  for x,hp,kn,f in b.legs:s.g('l%d'%x);s.cap(hp,kn,1.3,1.3,bl,disp=NOISE,amp=.5,f=.6);s.cap(kn,f,1.3,1.3,bl,disp=NOISE,amp=.5,f=.6);s.el(f+A(0,-.2,1.4),(2.4,1.6,3.4),rd)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.cap(sh,el,1.3,1.3,bl,disp=NOISE,amp=.5,f=.6);s.cap(el,h,1.3,1.3,bl,disp=NOISE,amp=.5,f=.6);[s.cap(h,h+A(x*q*1.2,-1.5+abs(q),5),.8,.5,rd) for q in(-2,-1,0,1,2)]
  with b.torso():s.g('ch');s.box((0,11,0),(9.6,12,2.2),pp,o=.4,disp=NOISE,amp=.5,f=.25);s.g('dr');cr=s.mat(0xe87030);s.tor((0,12,2.6),4,.6,cr,R=rx(pi/2));[s.cap((sin(a)*5,12+cos(a)*5,2.6),(sin(a)*7.4,12+cos(a)*7.4,2.6),.5,.4,cr) for a in np.arange(8)*pi/4];s.cap((-6,2,2.5),(6,3,2.5),.6,.6,s.mat(0x40a050))
  with b.head(1.9):
    s.g('head');s.el((0,5,0),(5.6,5.4,3),pp,disp=NOISE,amp=.4,f=.4);k=s.mat(0x201828)
    for x in(-1,1):s.tor((x*2.2,6,2.8),1.5,.38,k,R=rx(pi/2));s.tor((x*2.2,6,2.9),.65,.35,k,R=rx(pi/2))
    s.bez((-3.6,3,2.4),(0,.2-P.j*1.4,3.8),(3.6,3,2.4),.6,.6,rd);s.g('hr');[s.cap((i*1.4,9.6,0),(i*2.4+sin(i*3),14-abs(i),0),.4,.35,k) for i in(-3,-2,-1,0,1,2,3)]
@en('N90_kendama')
def _(s,P):
  wd=s.mat(0xc88a4c,pat=LINES,pf=.2,pa=.3,pc=0x8a5a2c,spec=.4);rd=s.mat(0xc83038,spec=.9,gloss=24);b=Bip(s,P,leg=16,tor=19,sw=9,hip=4.6,lt=2.7,style='smash',al=22);b.legs_(rd,wd,'armor',wd);b.arms_(rd,wd,'armor')
  with b.torso():s.g('ch');s.cone((0,0,0),(0,20,0),4.6,3.6,wd);s.tor((0,3,0),5,1.2,rd);s.g('cp');s.cone((0,11,0),(-13,11,0),3.4,6,wd);s.cone((0,11,0),(13,11,0),3.4,5.2,wd);[s.el((x*14,11,0),(2.4,4.6,4.6),s.mat(0x5a3820),op=1) for x in(-1,1)]
  with b.head(1.6):
    s.g('head');s.cone((0,-.5,0),(0,6,0),2.4,4.4,wd,o=.6);s.el((0,6,0),(4.4,2,4.4),wd,k=.4);s.cone((0,7,0),(0,15,0),1.7,.2,wd);s.g('ey');[s.el((x*1.7,3.8,3),(.95,.7,.7),s.mat(0x180c10)) for x in(-1,1)];[s.el((x*1.7,3.8,3.5),(.6,.45,.4),s.glow(0xffd040)) for x in(-1,1)];horns(s,rd,3.4,6,5,5)
  o=b.hR+b.dR*(13+4*P.a);s.g('st');s.cap(b.hR,o,.4,.4,s.mat(0xf0ece0));s.g('bl');s.el(o,7,rd);e=A(.5,.1,.85);s.el(o+e*5.2,(3.4,3.4,2.6),s.mat(0xf4f0e8));s.el(o+e*7.3,1.7,s.glow(0xffc030));s.el(o+e*8.4,.75,s.mat(0x100808))
@en('B_gearQueen')
def _(s,P):
  g=s.metal(0xe0b050);cp=s.metal(0xb87840);b,r,r2,k=lady(s,P,0xa87838,g,0xf0dcc0,0,0,12,puff=1.05)
  s.g('dsk');[cog(s,A(b.o[0]+sin(a)*(13+y*.0),8+(i%3)*8,cos(a)*(15-(i%3)*3)),4.4-(i%3)*.5,(g,cp)[i%2],P.t*(1 if i%2 else -1)*.6,ry(a)@rx(pi/2-.3),9,'dg%d'%i,.8) for i,a in enumerate(np.linspace(-1.2,2.6,8)) for y in(0,)]
  cog(s,b.T((0,17,-9)),17,g,P.t*.35,rx(pi/2),16,'halo',1.4);cog(s,b.T((0,17,-11)),10,cp,-P.t*.5,rx(pi/2),12,'halo2',1.4)
  with b.head(1.3):face(s,P,k,0x30b0a0,female=True,brow=0x8a5a30);hair(s,s.mat(0x9a5a30),12,11);crown(s,g,9.4,4,8,4.6,s.glow(0x60f0e0))
  staff(s,b.hR,b.dR,26,wd=cp,orb=0x60f0e0,kind='orb');cog(s,b.hR+b.dR*27,5,g,P.t,basis(b.dR)@rx(pi/2) if 0 else rx(pi/2),10,'stg',.7)
@en('B_foreman')
def _(s,P):
  y=s.metal(0xe0a830);ir=s.metal(0x606878);b=Bip(s,P,leg=19,tor=22,sw=11,hip=5,lt=3.4,style='smash',al=25);b.legs_(ir,y,'armor',y);b.arms_(ir,y,'armor',y)
  with b.torso():
    s.g('ch');s.cone((0,0,0),(0,20,0),8.6,10.6,y,o=2.4);s.el((0,20,0),(10,3.4,8.6),y,k=1);s.tor((0,3,0),9,1.1,ir);s.g('fr');s.box((0,9,8.6),(5,4.4,2.2),ir,o=.6);[s.box((0,6.4+i*1.8,10.7),(4,.5,.5),s.glow(0xff8a30),o=.15) for i in range(4)]
    for i,x in enumerate((-5,0,5)):s.g('pp%d'%i);s.cone((x,15,-8),(x,34+3*(i==1),-9),2.6,2.6,ir,disp=RIB,amp=.2,f=.35);s.tor((x,34+3*(i==1),-9),2.6,.9,y);[s.el((x+sin(P.t+j+i)*1.4,38+3*(i==1)+j*3.6,-9-j),2.2+j*.5,s.mat(0x8a8a94)) for j in range(2)]
    [s.box((x*7,17,7.4),(.9,4,.6),s.mat(0x28242c),R=rz(x*.4),o=.1) for x in(-1,1)]
  b.pauld(y,6.4,ir,0)
  with b.head(1.7):s.g('head');s.el((0,4,0),(4.4,4.6,4.4),ir);s.box((0,4,3.6),(3,.9,1.2),s.mat(0x100c10),o=.2);[s.el((x*1.4,4,4.5),(.9,.6,.5),s.glow(0xffc040)) for x in(-1,1)];s.g('hm');s.el((0,6.6,-.2),(5.4,4.4,5.6),y);s.el((0,4,2),(6,2.4,8),y,op=1);s.cone((0,6.2,.8),(0,6.8,.8),6.3,6,y);s.cap((0,11,-2),(0,9.6,4.4),.7,.6,y,k=.4);s.el((0,8.6,5),1.2,s.glow(0xfff0a0));s.g('mus');[s.bez((0,1.8,4.6),(x*2,2,5),(x*4.4,.4,3.6),1.1,.3,s.mat(0xd8d0c4)) for x in(-1,1)]
  s.g('wpn')
  with W(s,b.hR,b.dR):s.cap((0,-7,0),(0,20,0),1.1,1.1,s.mat(WOOD));s.box((0,23,0),(4,4,7.4),ir,o=.7);[s.box((0,23,z*6.8),(4.4,4.4,.9),y,o=.3) for z in(-1,1)]
@en('N88_clockKeeper')
def _(s,P):
  wd=s.mat(0x7a4a28,pat=LINES,pf=.12,pa=.35,pc=0x4a2a18,spec=.3);g=s.metal(GOLD);b=Bip(s,P,leg=12,tor=34,sw=9,hip=5,lt=2.4,style='claw',al=26,hunch=.02);b.legs_(g,wd,'armor');b.arms_(g,g,'armor')
  with b.torso():
    s.g('cs');s.box((0,1.5,0),(9.6,2.2,6.6),wd,o=.5);s.box((0,16,0),(7.6,13,5.2),wd,o=.5);s.box((0,33,0),(10.4,9.4,6.4),wd,o=.8);s.g('tp');s.bez((-10,42,0),(0,54,0),(10,42,0),2.4,2.4,wd);s.el((0,49.5,0),2.4,g);[s.cone((x*10,42,0),(x*10,47,0),1.4,.2,g) for x in(-1,1)]
    s.g('fc');s.el((0,33,6),(7.6,7.6,1.4),s.mat(0xf4ecd4));s.tor((0,33,6.6),7.8,.9,g,R=rx(pi/2));k=s.mat(0x201820);[s.box((sin(a)*6,33+cos(a)*6,7.2),(.35,1,.3),k,R=rz(-a),o=.1) for a in np.arange(12)*pi/6];[s.el((x*2.6,34.6,7.3),(1.2,1.4,.6),k) for x in(-1,1)];[s.el((x*2.6,34.6,7.8),(.7,.8,.4),s.glow(0xff5040)) for x in(-1,1)];s.cap((0,33,7.6),(sin(P.t)*5,33+cos(P.t)*5,7.6),.45,.25,k);s.cap((0,33,7.6),(-2.6,30.4,7.6),.55,.3,k);s.bez((-3,29.6,7),(0,28-P.j*2,7.4),(3,29.6,7),.4,.4,k)
    s.g('wn');s.box((0,15.5,4.6),(4.8,9.4,1.4),s.mat(0x1c1420),o=.3);[s.box((x*4.9,15.5,5.6),(.5,9.8,.5),g,o=.1) for x in(-1,1)];s.g('pd');q=sin(P.t)*.4;s.cap((0,24,6.2),(sin(q)*13,24-cos(q)*13,6.2),.4,.4,g);s.el((sin(q)*13,24-cos(q)*13,6.4),(2.6,2.6,.9),g)
@en('B_himaTrue')
def _(s,P):
  k=s.mat(0x2a2440,spec=.6,gloss=18,pat=DOTS,pf=.12,pa=.8,pc=0xc0a0ff);w=s.mat(0xf6f4fa);g=s.glow(0xffe890);y=2+sin(P.t)*1-P.d*0;s.push((0,y,-P.w*2+P.a*5),rx(-.12*P.w+.3*P.a+.6*P.d-.25*P.h));s.g('bd');s.el((0,22,0),(16,22,14.5),k,k=2);s.el((0,14,0),(18,15,16),k,k=5);s.g('fc');s.el((0,31,8),(10.5,8.8,7.4),w,k=1)
  for x in(-1,1):s.el((x*3.8,32,14.6),(1.7,2.5,1.1),s.mat(0x1c1430));s.el((x*3.8-.4,33,15.5),(.7,.8,.4),s.glow(0xffffff));s.el((x*6.6,28.6,13.4),(1.6,.9,.8),s.mat(0xf0a8c0))
  s.el((0,28,15.2),(1.2,.5+P.j*1.4,.7),s.mat(0x40203c));f=.5+.3*sin(P.t)+P.w*1.2-P.a*.6
  for x in(-1,1):s.g('w%d'%x);a=A(x*15,24,0);s.bez(a,a+A(x*8*f,-4+6*f,1),a+A(x*(6+8*f),-14+22*f,2),5,2.4,k,k=1)
  s.g('ft');[s.el((x*7,1,4),(5,2.2,6.4),s.mat(0xe0a050)) for x in(-1,1)];s.g('br');s.el((0,15,14.6),(3.4,3.4,1.4),g);s.g('st');[s.el((sin(i*2.1)*12,8+i*2.4,13-abs(sin(i*2.1))*5),.7,g) for i in range(7)];s.pop();s.g('ha');s.tor((0,55+y,-2),10,1.3,g,R=rx(.18));C=[0xff80a0,0xffd060,0x70e0b0,0x70b0ff,0xc080ff]
  for i in range(8):a=i*pi/4+P.t*.25;s.g('ob%d'%i);s.el((sin(a)*27,24+sin(a*2)*7,cos(a)*24),2.2,s.mat(C[i%5],emi=.7,hi=0xffffff))
# ---- 岩巨人・機械
def golem(s,P,c,crk=None,big=0,moss=None,disp=ROCK,amp=1.2,crystal=None,eye=0x60e0ff,spec=.15,style='brute',sss=0,fists=True):
  m=s.mat(c,spec=spec,gloss=20,sss=sss,**(dict(pat=VEIN,pf=.09 if big>8 else .12,pa=1,pc=crk) if crk is not None else dict(pat=SPOTS,pf=.2,pa=.3,pc=shade(c,.6))));k=1+big*.045;b=Bip(s,P,leg=13*k,tor=20*k,sw=12.5*k,hip=6*k,lt=4*k,style=style,al=26*k,hunch=.2);D=dict(disp=disp,amp=amp*k**.5,f=.34/k**.5)
  for x,hp,kn,f in b.legs:s.g('lg%d'%x);s.el(lerp(hp,kn,.5),(5.2*k,5.4*k,5.2*k),m,k=.6,**D);s.box(lerp(kn,f,.55)+A(0,.6*k,0),(4.6*k,4.6*k,4.8*k),m,o=2*k,**D);s.box(f+A(0,.4*k,1.8*k),(5*k,2.2*k,6.4*k),m,o=1.4*k,k=.6,**D)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):
    s.g('sh%d'%x);s.el(sh+b.R@A(x*2*k,1*k,0),(7.4*k,6.8*k,7*k),m,**D);s.g('ar%d'%x);s.cap(sh,el,3.8*k,3.6*k,m,**D);R=basis(h-el);s.g('fa%d'%x);s.box(lerp(el,h,.42),(4.8*k,6.4*k,4.8*k),m,o=2*k,R=R,**D);s.g('fs%d'%x);s.box(h+(h-el)/np.linalg.norm(h-el)*3*k,(5.4*k,4*k,5.6*k),m,o=2*k,R=R,**D)
  with b.torso():
    s.g('ch');s.box((0,13*k,0),(10.6*k,8*k,7.6*k),m,o=3.4*k,**D);s.g('bl');s.box((0,4*k,0),(8*k,5*k,6.4*k),m,o=2.6*k,**D)
    if crystal is not None:s.g('cy');cy=s.mat(crystal,spec=1.2,gloss=40,sss=.6,emi=.15);[s.cone((x*k,16*k,-4*k),(x*1.7*k,(28-abs(x)*.7)*k,(-9)*k),2.4*k,.1,cy) for x in(-6,-2,3,7)]
    if moss is not None:s.g('ms');mm=s.mat(moss);[s.el(p,r,mm,disp=FUR,amp=.7,f=.6) for p,r in(((-5*k,20*k,0),(6*k,1.8*k,6*k)),((5*k,20.4*k,-1*k),(5*k,1.6*k,5*k)))];[s.bez((x*k,19*k,7*k),(x*k,14*k,10*k),(x*1.05*k,(6+i*2)*k,9*k),.9*k,.3,mm,disp=FUR,amp=.4,f=.8) for i,x in enumerate((-7,-3,4,8))]
  with b.head(k,up=-2*k):
    s.g('hd');s.box((0,4.4,3),(5.6,4.8,5.4),m,o=2,**{**D,'amp':amp*.7});s.box((0,7.4,7.2),(5,1.1,1.4),m,o=.6,k=.6);s.g('hv');s.box((0,4.9,7.8),(4.4,1.3,1.1),s.mat(0x120c14),o=.3);[s.el((x*2.2,4.9,8.8),(1.35,.95,.6),s.glow(eye)) for x in(-1,1)];s.g('hd');s.box((0,1.4,7.9),(3.4,.5+P.j*.6,1),s.mat(0x181018),op=1,o=.2)
  return b,m,k
@en('golem')
def _(s,P):golem(s,P,0x9a948c)
@en('caveGiant')
def _(s,P):golem(s,P,0x7c7468,big=16,moss=0x5a8a3c,crystal=0xb070e8,eye=0xffc040)
@en('R32_magmaGolem')
def _(s,P):golem(s,P,0x4a3034,0xff7a28,eye=0xffe060)
@en('R32_iceGolem')
def _(s,P):golem(s,P,0x88c8ec,spec=.9,sss=.4,disp=PLATE,amp=.9,crystal=0xc8f4ff,eye=0xffffff)
@en('R32_B_magmaTitan')
def _(s,P):
  b,m,k=golem(s,P,0x3c262c,0xff8a30,big=20,eye=0xfff080)
  with b.torso():
    for i,x in enumerate((-7,0,7)):flame(s,(x*k,21*k,-3*k),6*(1.2 if i==1 else .9),P,'vf%d'%i,h=2.8)
@en('N33_colossus')
def _(s,P):
  b,m,k=golem(s,P,0x8a92a0,big=17,disp=PLATE,amp=.7,eye=0xff5040);g=s.metal(GOLD);bl=s.mat(0xb03038)
  with b.torso():
    s.g('cas');[s.box((x*k,22*k,z*k),(2*k,2.4*k,2*k),m,o=.5) for x in(-8,-3,3,8) for z in(-5,5)];s.g('fg');s.cap((-9*k,18*k,-6*k),(-9*k,42*k,-6*k),.9,.8,s.mat(WOOD));s.tri((-9*k,41*k,-6*k),(-9*k,31*k,-6*k),(-24*k,(36+sin(P.t)*1.5)*k,-8*k),bl,th=.5,disp=CLOTH,amp=.5,f=.5);s.g('gt');s.box((0,8*k,7.6*k),(4*k,5*k,.8*k),s.mat(WOOD,pat=VSTR,pf=.3,pa=.4,pc=0x3a2414),o=.4);s.tor((0,12*k,7.8*k),4*k,.9*k,g,R=rx(pi/2))
  for x,p in((1,b.shR),(-1,b.shL)):s.g('sg%d'%x);s.tor(A(*p)+A(x*2*k,1*k,0),7.6*k,.9*k,g,R=rz(pi/2-x*.5))
def machine(s,P,c,tr,big,eye,style='brute',**k):
  m=s.metal(c,pat=SPOTS,pf=.16,pa=.45,pc=0x6a4028);t=s.metal(tr);q=1+big*.045;b=Bip(s,P,leg=14*q,tor=19*q,sw=11*q,hip=5*q,lt=3.2*q,style=style,al=25*q,hunch=.1);b.legs_(t,m,'armor',m);b.arms_(t,None,'armor',m);b.pauld(m,6.4*q,t)
  for x,el,h in((1,b.elR,b.hR),(-1,b.elL,b.hL)):s.g('fs%d'%x);R=basis(h-el);s.box(h,(4*q,3.4*q,4.2*q),m,R=R,o=.9);[s.cap(h+R@A(i*2.4*q,2*q,2*q),h+R@A(i*2.8*q,5.6*q,1*q),1.1*q,.8*q,t) for i in(-1,0,1)]
  return b,m,t,q
@en('gearGuardian')
def _(s,P):
  b,m,t,q=machine(s,P,0xc89448,0x7a8090,17,0x60f0ff)
  with b.torso():
    s.g('ch');s.box((0,11*q,0),(9.6*q,9.4*q,7*q),m,o=2.4*q);s.box((0,1.6*q,0),(7*q,2.6*q,5.6*q),t,o=1);s.tor((0,20*q,0),7*q,1*q,t);s.g('co');s.el((0,11*q,7*q),(4*q,4*q,1.6*q),s.mat(0x181420));s.el((0,11*q,8*q),2.2*q,s.glow(0x60f0ff))
  cog(s,b.T((0,11*q,8*q)),5*q,s.metal(0xe8c060),P.t,rx(pi/2),12,'cg',.9);cog(s,b.T((-6*q,20*q,-7*q)),8*q,m,P.t*.7,rx(pi/2),12,'c2',1.5);cog(s,b.T((7*q,17*q,-7*q)),6*q,t,-P.t,rx(pi/2),10,'c3',1.5)
  with b.head(1.7):s.g('hd');s.box((0,3.6,1),(4.6,3.8,4.4),m,o=1.2);s.box((0,4,5),(3.6,.9,.9),s.mat(0x100c14),o=.2);s.el((sin(P.t)*1.6,4,5.6),(1.1,.75,.5),s.glow(0x60f0ff));[s.cone((x*4.4,5,0),(x*6.6,10,-1),1,.2,t) for x in(-1,1)]
@en('B_junk')
def _(s,P):
  b,m,t,q=machine(s,P,0xa87850,0x7c8494,24,0,'claw')
  with b.torso():
    s.g('ch');s.cone((0,0,0),(0,20*q,0),8.4*q,9.4*q,m,o=1.6*q);[s.tor((0,y*q,0),(8.7+y*.05)*q,.7*q,t) for y in(3,17)];s.g('rv');[s.el((sin(a)*9*q,y*q,cos(a)*9*q),.8*q,t) for a in(-.6,0,.6,1.2,1.8) for y in(6,14)];s.g('pt');s.box((3*q,10*q,8.4*q),(3.6*q,3.4*q,.7*q),s.metal(0x8a6a8a),R=ry(.35),o=.3);s.g('gg');s.el((-3.4*q,11*q,8.6*q),(2.8*q,2.8*q,1*q),s.mat(0xf0e8d0));s.cap((-3.4*q,11*q,9.6*q),(-4.8*q,12.8*q,9.6*q),.5,.3,s.mat(0xc02020));s.g('ch');[s.cone((x*4*q,19*q,-5*q),(x*4*q,(27+x*2)*q,-5.6*q),1.8*q,2*q,t) for x in(-1,1)]
  with b.head(2.1):s.g('hd');s.cone((0,0,0),(0,6,0),4.4,3.8,t,o=.8);s.el((0,6,0),(3.8,2.4,3.8),t);s.g('ey');s.tor((-1.4,3.6,4),1.6,.5,m,R=rx(pi/2));s.el((-1.4,3.6,4),(1.3,1.3,.7),s.glow(0xffc040));s.tor((2,3.4,3.5),1.1,.45,m,R=rx(pi/2)@rz(-.4));s.el((2,3.4,3.6),(.8,.8,.6),s.glow(0xff5030));s.g('an');s.cap((1,8,0),(2,12.4,0),.35,.3,t);s.el((2,13,0),1,s.glow(0xff5030));s.g('jw');s.box((0,.4-P.j,3.4),(3,1,1.6),m,o=.3)
@en('B_junkKing')
def _(s,P):
  b,m,t,q=machine(s,P,0x9a5c38,0x707888,32,0,'smash');r=s.metal(0xb04030);C=[r,s.metal(0x4a7a8a),s.metal(0xc89a40),t,m]
  with b.torso():
    s.g('ch');s.box((0,11*q,0),(9.6*q,9.6*q,7.6*q),m,o=1.2*q)
    for i in range(9):a=i*2.4;s.g('pl%d'%i);s.box((sin(a)*7*q,(4+i*1.9)*q,(5+abs(cos(a))*2.4)*q),((2.2+i%3)*q,(1.6+i%2)*q,1.2*q),C[i%5],R=rz(a)@ry(sin(a)*.4),o=.3)
    s.g('fu');s.box((0,9*q,8.6*q),(3.6*q,3*q,.8*q),s.mat(0x140c10),o=.3);[s.box((i*1.4*q,9*q,9.3*q),(.4*q,2.8*q,.4*q),t,o=.1) for i in(-2,-1,0,1,2)];s.el((0,8*q,8.7*q),(2.6*q,1.8*q,.7*q),s.glow(0xff7020));s.g('sp');[s.cone((x*q,19*q,-5*q),(x*1.4*q,(29-abs(x)*.6)*q,-8*q),1.3*q,.9*q,C[i%5]) for i,x in enumerate((-7,-3,2,6))]
  with b.head(2.5):s.g('hd');s.box((0,3.6,.6),(4.4,3.8,4.2),t,o=.6);s.box((0,4.4,4.4),(3.6,1.1,.8),s.mat(0x100c10),o=.2);[s.el((x*1.7,4.4,5),(.95,.7,.5),s.glow(0xff4030)) for x in(-1,1)];s.box((0,.6-P.j*.6,4),(3,.8,1),C[2],o=.2);crown(s,C[2],7.2,3.6,6,4.4,s.glow(0xff6030))
  s.g('wpn')
  with W(s,b.hR,b.dR):s.cap((0,-8,0),(0,24,0),1.4,1.4,t);s.box((0,29,0),(6,6,9),C[0],o=1);s.box((0,29,10),(5,5,1.6),t,o=.5);cog(s,(0,29,-9),6,C[2],0,rx(pi/2),9,'wg',2)
  s.g('pil');[s.box((sin(i*2.4)*(10+i*1.5),1.8,cos(i*2.4)*(10+i*1.5)-3),(2.6,1.6,2.2),C[i%5],R=ry(i),o=.3) for i in range(12)]
@en('N90_blocks')
def _(s,P):
  C=[s.mat(c,spec=.5,gloss=18) for c in(0xe05048,0xf0b838,0x48a868,0x4880d0,0xb068c0,0xe88040)];b=Bip(s,P,leg=16,tor=26,sw=14,hip=8,lt=4,style='smash',al=30,hunch=.04)
  bx=lambda g,c,h,m,R=None:(s.g(g),s.box(c,h,m,R=R,o=.9))
  for x,hp,kn,f in b.legs:bx('l%d'%x,lerp(hp,f,.3),(5,5,5),C[x%6]);bx('f%d'%x,f+A(0,2.6,1),(6,4,7),C[(x+3)%6])
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('sb%d'%x);s.el(sh+A(x*3,0,0),6,C[(x+2)%6]);bx('u%d'%x,el,(4.4,5,4.4),C[(x+4)%6],basis(el-sh));s.g('h%d'%x);s.cone(lerp(el,h,.5),h+(h-el)/np.linalg.norm(h-el)*4,4,5.6,C[(x+1)%6],o=.8)
  with b.torso():
    k=0
    for y in(4,14,24):
      for x in(-6.2,6.2):bx('t%d'%k,(x,y,0),(6,4.8,6.6),C[(k*5+1)%6]);k+=1
    s.g('ar');s.box((0,9,6),(4,7,2),s.mat(0x2a1c30),op=0,o=2);[s.box((i*2.2,9,8),(.4,6.4,.4),s.metal(IRON),o=.1) for i in(-1,0,1)]
    for i,(x,h) in enumerate(((-9,0),(9,2),(0,8))):bx('tw%d'%i,(x,31+h*.6,-1 if x else -3),(4.4,5+h*.6,4.4),C[(i*2)%6]);s.g('rf%d'%i);s.cone((x,36+h*1.2,-1 if x else -3),(x,46+h*1.2,-1 if x else -3),6,.3,C[(i*2+3)%6])
    s.g('ey');[s.el((x*6,24,7),(2.4,2,1),s.mat(0x181020)) for x in(-1,1)];[s.el((x*6,24,7.8),(1.4,1.1,.6),s.glow(0xffe060)) for x in(-1,1)]
