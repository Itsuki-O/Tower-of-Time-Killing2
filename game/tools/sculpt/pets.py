from rigs import *
import head2,facepaint
from e1 import caster,hair,beard
from build import outline
import json,math
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
def cute(s,y,z,sx,r=1.,col=0x241828,blush=0xf09aa8,mouth='w',P=None,cl=False,k=1.):
  dk=s.mat(col,spec=1,gloss=40);s.g('ce')
  for x in(-1,1):
    if cl:s.bez((x*sx-1.1*k,y+.3,z),(x*sx,y-.9*k,z+.5),(x*sx+1.1*k,y+.3,z),.32*k,.32*k,dk)
    else:s.el((x*sx,y,z),(1.0*k,1.4*k,.7*k),dk);s.el((x*sx-.3*k,y+.55*k,z+.55*k),(.42*k,.46*k,.25*k),s.mat(0xffffff,spec=0,sss=1))
    if blush:s.el((x*(sx+1.5*k),y-1.9*k,z-.3*k),(.95*k,.55*k,.5*k),s.mat(blush,sss=.6))
  if mouth=='w':[s.bez((x*.05,y-1.7*k,z+.6*k),(x*.7*k,y-2.6*k,z+.6*k),(x*1.3*k,y-1.8*k,z+.4*k),.2*k,.2*k,dk) for x in(-1,1)]
def hopy(P):return abs(sin(P.ph))*4 if P.ph is not None else P.br*.4+.4
def sq(P):return 1+(P.br*.03 if P.ph is None else -.07*cos(2*P.ph))
def feet(s,m,P,x=3.4,z=2,r=(2.2,1.5,3)):
  s.g('ft')
  for q in(-1,1):t=0 if P.ph is None else sin(P.ph+(0 if q>0 else pi))*2.4;s.el((q*x,1.3,z+t),r,m)
@en('pyon')
def _(s,P):
  w=s.mat(0xfaf4f8,sh=0x9a88b4,sss=.3);p=s.mat(0xf4a8bc);y=hopy(P);s.push((0,y,0),I3);feet(s,w,P,3,2,(2.4,1.6,4));s.g('bd');s.el((0,7,0),(5.8,6.4*sq(P),5.4),w,k=1.4,**dict(FURD,amp=.6));s.el((0,2.6+3.4,-5.4),2.3,w,**dict(FURD,amp=.8));[s.el((x*5,7.6,2.4),(1.6,2.6,1.8),w,k=.8,R=rz(x*.4)) for x in(-1,1)];s.push((0,15.6,.6),ry(.3));s.g('hd');s.el((0,0,0),(6.6,5.8,6),w,k=1,**dict(FURD,amp=.5));e=sin(P.t)*.8
  for x in(-1,1):s.g('er%d'%x);s.bez((x*2.4,4.6,-.6),(x*3.8,11,-1.6),(x*3.4+e,18,-1-(3 if P.ph is not None else 0)),1.7,1.3,w,bul=.5);s.bez((x*2.5,6,.6),(x*3.9,11,-.3),(x*3.5+e,16.4,.1-(3 if P.ph is not None else 0)),1.0,.6,p,bul=.5)
  cute(s,.4,5.6,2.6);s.el((0,-.9,6.1),(.7,.5,.5),p);s.pop();s.g('rb');s.tor((0,11.4,.4),3.6,1,s.mat(0xe84868));s.pop()
@en('hinoko')
def _(s,P):
  m=s.mat(0xf0803a,sh=0x7a2430,pat=SPOTS,pf=.2,pa=.3,pc=0xd05828);b=s.mat(0xffe0a8);y=hopy(P);s.push((0,y,0),I3);feet(s,m,P,3.6);s.g('bd');s.el((0,7.4,0),(6.4,6.6*sq(P),6),m,k=1.6);s.el((0,6.6,2.4),(4.6,5.2,4.2),b,k=.6);[s.el((x*5.6,8,2.6),(1.5,2.4,1.7),m,k=.7,R=rz(x*.5)) for x in(-1,1)];s.g('tl');q=sin(P.t);s.bez((0,4,-4),(1,3,-10),(2+q,8,-13),2.6,1.2,m,k=1);from e2 import flame;flame(s,(2+q,9.4,-13),2.4,P,'tf',h=2.2)
  for x in(-1,1):batwing(s,x,(x*2.4,10,-3.4),s.mat(0xd83838),m,.7,.5+.4*sin(P.t*2),.42,'pw')
  s.push((0,16.4,.8),ry(.3));s.g('hd');s.el((0,0,0),(6.8,6,6.2),m,k=1);s.el((0,-1.6,3.6),(4,2.8,3.4),b,k=1.2);[s.cone((x*3,4.6,-1),(x*4.8,9.6,-2.6),1.3,.12,s.mat(0xfff0d0)) for x in(-1,1)];cute(s,.8,5.8,3);[s.cone((x*1.4,-1.9,6.6),(x*1.4,-3.2,6.7),.45,.06,s.mat(0xffffff)) for x in(-1,1)];s.pop();s.pop()
@en('kiraboshi')
def _(s,P):
  m=s.mat(0xffd83c,sh=0xa85a1c,spec=.8,gloss=26,sss=.3);y=13+sin(P.t)*1.4;s.push((0,y,0),ry(.45)@rz(sin(P.t)*.12));s.g('bd')
  for i in range(5):a=i*1.2566;s.cone((0,0,0),(sin(a)*12.6,cos(a)*12.6,0),6,1.5,m,k=2.4)
  s.el((0,0,0),(6.6,6.4,4.6),m,k=2);cute(s,1,6.3,2.8);s.g('tw');[s.el((sin(P.t*.5+i*2.1)*14,8*cos(i*2.4),cos(P.t*.5+i*2.1)*6+2),.9,s.glow(0xfff4a0)) for i in range(4)];s.pop()
@en('mofu')
def _(s,P):
  w=s.mat(0xf8f2ea,sh=0x9c86a8,sss=.3);b=s.mat(0xc49a7c,sh=0x5c3848);y=hopy(P)*.7;s.push((0,y,0),I3)
  for x in(-1,1):
    for z in(-3.6,3.6):t=0 if P.ph is None else sin(P.ph+(x*z>0)*pi)*1.8;s.g('l%d%d'%(x,z));s.cap((x*3.4,5,z),(x*3.4,1.2,z+t),1.5,1.4,b)
  s.g('wl');[s.el((sin(i*2.4)*math.sqrt(1-(1-(i+.5)/13)**2)*6.4,9.4+(1-(i+.5)/13)*5.4*sq(P),cos(i*2.4)*math.sqrt(1-(1-(i+.5)/13)**2)*7),3.3,w,k=.5) for i in range(26)];s.el((0,9.4,0),(6.6,5.6,7),w);s.push((0,11.4,7.4),ry(.35));s.g('hd');s.el((0,0,0),(4.2,4.2,3.6),b,k=.6);[s.el((x*5,.6,-.6),(2.2,1.1,1.1),b,R=rz(-x*.4)) for x in(-1,1)];s.g('tf');[s.el((x*2,4,.2),2.2,w,k=.5) for x in(-1,0,1)];s.g('hn');[s.tor((x*4.4,3,-1),1.7,.8,s.mat(0xf0d8a0),R=rz(pi/2)@rx(.4),disp=RIB,amp=.2,f=.9) for x in(-1,1)];cute(s,.2,3.3,1.9,k=.85);s.pop();s.pop()
@en('kame')
def _(s,P):
  g=s.mat(0xa0d850,sh=0x386a30);sh=s.mat(0x3c9448,sh=0x143c34,spec=.6,gloss=20);y=0 if P.ph is not None else P.br*.3;s.push((0,y,0),I3)
  for x in(-1,1):
    for z in(-4,4):t=0 if P.ph is None else sin(P.ph+(x*z>0)*pi)*2;s.g('l%d%d'%(x,z));s.cap((x*5,4,z),(x*6.4,1.5,z+t),1.9,1.7,g)
  s.g('sh');s.el((0,6.4,-1),(8.4,7.2,8.8),sh,k=1,disp=PLATE,amp=0);s.el((0,2.2,-1),(8,2.4,8.2),s.mat(0xf0e0a0));s.g('pl');[s.el((sin(a)*5.2,10.6,-1+cos(a)*5.6),(2.4,1.7,2.4),s.mat(0x68b858,spec=.6)) for a in np.arange(6)*1.047];s.el((0,12.9,-1),(2.8,1.6,2.8),s.mat(0x68b858,spec=.6));s.g('rm');s.tor((0,4,-1),8.6,1,s.mat(0xb88a4c));s.g('tl');s.cone((0,4,-9),(0,4.4,-12),1.2,.2,g);s.push((0,9,8.4+P.br*.4),ry(.35));s.g('hd');s.el((0,0,0),(4.6,4.4,4.4),g,k=1);s.cap((0,-2,-2),(0,-4,-6),2.4,2.6,g,k=1.5);cute(s,.4,4.1,2.1,k=.9);s.g('lf');s.bez((0,4.2,0),(.6,7,-1),(3.4,8,-1),.9,.2,s.mat(0x50b048),bul=1.4);s.pop();s.pop()
@en('hotaru')
def _(s,P):
  k=s.mat(0x4a4488,sh=0x181440,spec=.8,gloss=24);y=12+sin(P.t)*1.4;s.push((0,y,0),I3);s.g('bd');s.el((0,-1,-3),(4.4,4.4,5.4),k,k=1);s.g('gl');s.el((0,-2.6,-8.4),(4.6,4.4,4.8),s.mat(0xc8ff50,emi=.8,hi=0xffffd0));wg=s.mat(0xd0f0ff,spec=1.2,gloss=40,sss=.7);f=sin(P.t*2)*.5
  for x in(-1,1):s.g('w%d'%x);s.bez((x*2,3,-2),(x*7,8+f*3,-5),(x*12,10+f*6,-8),1.2,.6,wg,bul=2.4)
  s.push((0,2.4,3),ry(.35));s.g('hd');s.el((0,0,0),(5.4,5,4.8),k,k=1);s.el((0,-.6,2),(4.2,3.8,3.4),s.mat(0xf8e0c8));cute(s,.3,5,2.1,k=.9);s.g('an');[(s.bez((x*2,4.4,0),(x*3,8,1),(x*5,9.4,2.4),.42,.3,k),s.el((x*5,9.6,2.5),1.1,s.glow(0xe0ff80))) for x in(-1,1)];s.pop();s.pop()
@en('kumo')
def _(s,P):
  m=s.mat(0xb0a0e8,sh=0x4a3c88,sss=.2);y=6+hopy(P)*.3;s.g('bd');s.el((0,y+3,-3),(6.6,6,6.4),m,k=1,**dict(FURD,amp=.8));s.el((0,y+8.6,-3),(1.8,1,2.6),s.mat(0xffb0c8));s.push((0,y+1,4),ry(.35));s.g('hd');s.el((0,0,0),(5,4.6,4.4),m,k=1,**dict(FURD,amp=.6));cute(s,.6,4.1,2.2,k=.9);[s.el((x*1.2,3,3.6),.55,s.mat(0x241828,spec=1)) for x in(-1,1)];s.g('rb');[s.el((x*1.7,4.8,.4),(1.7,1.2,.8),s.mat(0xf06088),R=rz(x*.4)) for x in(-1,1)];s.el((0,4.8,.7),.8,s.mat(0xf06088));s.pop()
  for i in range(4):
    for x in(-1,1):t=0 if P.ph is None else sin(P.ph+i*1.6+(x>0)*pi);a=(.8,.25,-.3,-.9)[i];h=A(x*3.6,y+1,1.6-i*1.6);f=A(x*(9.5+cos(a)),max(0,t)*1.6,sin(a)*9+t*1.2);k=(h+f)/2+A(x*1,5,0);s.g('l%d%d'%(i,x));s.cap(h,k,1.1,1,m);s.cap(k,f+A(0,.7,0),1,.8,s.mat(0x8a78d0))
@en('yuki')
def _(s,P):
  w=s.mat(0xf6faff,sh=0x8098d0,sss=.4,spec=.3);b=s.mat(0x4878d8,sh=0x1c2c78);r=s.mat(0xe04048);y=hopy(P);s.push((0,y,0),rz(sin(P.t)*.05));s.g('bd');s.el((0,6.4,0),(7,6.4*sq(P),6.6),w,k=1,disp=NOISE,amp=.3,f=.5);[s.el((0,y2,6.4),.7,s.mat(0x3a3450)) for y2 in(4.4,7.2)];s.g('ar')
  for x in(-1,1):h=A(x*11,10+sin(P.t+x)*1.2,2);s.cap((x*5.6,8,1),h,.6,.5,s.mat(0x7a5030));s.cap(h,h+A(x*1.6,1.8,0),.4,.3,s.mat(0x7a5030))
  s.g('sc');s.tor((0,12.4,0),4.4,1.6,r,disp=CLOTH,amp=.3,f=.8);s.cap((2.4,11.6,4.4),(3.2,6.6,5.8),1.4,1.2,r);s.push((0,16.6,.4),ry(.32));s.g('hd');s.el((0,0,0),(5.6,5.2,5.4),w,k=1,disp=NOISE,amp=.25,f=.5);cute(s,.4,5,2.2,mouth=None,k=.95);s.cone((0,-.8,5),(0,-1.2,8.4),.95,.12,s.mat(0xf08a30));s.g('ht');s.cone((0,2.6,-.2),(0,8.6,-.6),5.4,3.2,b,o=1.6,disp=CLOTH,amp=.3,f=.7);s.tor((0,3,-.2),5.2,1.4,s.mat(0xf0f4ff));s.el((0,10,-.7),2,s.mat(0xf0f4ff),disp=FUR,amp=.6,f=.8);s.pop();s.pop()
@en('nemu')
def _(s,P):
  m=s.mat(0xf4b8d0,sh=0x8a4a88,sss=.2);w=s.mat(0xfff4f4);b=s.mat(0x5468c8,pat=DOTS,pf=.3,pa=.9,pc=0xffe890);y=hopy(P)*.8;s.push((0,y,0),I3);feet(s,w,P,3);s.g('bd');s.el((0,7,0),(5.4,6.4*sq(P),5),m,k=1.4,**dict(FURD,amp=.6));s.el((0,6.4,2.6),(3.4,4.4,3),w,k=.6);[s.el((x*4.6,8,2.4),(1.4,2.4,1.6),m,k=.7,R=rz(x*.5)) for x in(-1,1)];s.g('tl');q=sin(P.t)*2;s.bez((0,3,-4),(4,4,-10),(6+q,11,-9),1.5,1.2,m,k=1);s.push((0,15.6,.6),ry(.32));s.g('hd');s.el((0,0,0),(6.4,5.4,5.6),m,k=1,**dict(FURD,amp=.5));s.el((0,-1.8,4),(2.6,1.7,2.2),w,k=.6);[(s.cone((x*4,3.4,-.6),(x*6,9,-1.4),2.1,.2,m),s.cone((x*4.1,3.8,.2),(x*5.7,7.8,-.4),1.2,.1,s.mat(0xf08aa8))) for x in(-1,1)];cute(s,.4,5.3,2.7,cl=True);s.el((0,-1,6.2),(.6,.45,.4),s.mat(0xe06080));s.g('wh');[s.cap((x*2.4,-1.4,5.4),(x*7.4,-1+i*1.2,4),.14,.1,w) for x in(-1,1) for i in(-1,1)];s.g('nc');s.bez((0,4,-.6),(0,11,-2),(4.6,9.6,-5),4.2,.6,b,k=1);s.tor((0,4.2,-.4),4.2,1.1,w);s.el((4.8,9.2,-5.4),1.5,w);s.pop();s.pop()
@en('gaogao')
def _(s,P):
  m=s.mat(0xf4b050,sh=0x8a4a28);mn=s.mat(0xb8602c,sh=0x4c1c20);y=hopy(P);s.push((0,y,0),I3);feet(s,m,P,3.2);s.g('bd');s.el((0,6.6,0),(5.2,5.8*sq(P),4.8),m,k=1.4);s.el((0,6,2.4),(3.4,4,3),s.mat(0xffe4b0),k=.6);[s.el((x*4.6,7.4,2.4),(1.4,2.4,1.6),m,k=.7,R=rz(x*.5)) for x in(-1,1)];s.g('tl');q=sin(P.t)*2;s.bez((0,3,-4),(3,3,-9),(5+q,9,-9),.8,.7,m);s.el((5+q,10,-9),2,mn,disp=FUR,amp=.6,f=.8);s.push((0,15,.4),ry(.32));s.g('mn');[s.bez((sin(a)*4,cos(a)*4,-1),(sin(a)*7.4,cos(a)*7.4,0),(sin(a)*9.8,cos(a)*9.8,-2.4),2.6,.5,mn,k=1,disp=FUR,amp=.7,f=.7) for a in np.arange(13)*.4833];s.g('hd');s.el((0,0,1),(5.6,5.2,5),m,k=1);s.el((0,-1.8,5),(2.6,1.7,2),s.mat(0xffecc8),k=.5);[s.el((x*4.6,4.6,1.4),(1.7,1.7,1),m) for x in(-1,1)];cute(s,.7,5.7,2.5);s.el((0,-1,7),(.9,.6,.5),s.mat(0x5a2c28));s.pop();s.pop()
@en('piyo')
def _(s,P):
  m=s.mat(0xffe050,sh=0xb8702c,sss=.3);o=s.mat(0xf08a30);y=hopy(P);s.push((0,y,0),I3);s.g('ft')
  for x in(-1,1):t=0 if P.ph is None else sin(P.ph+(x>0)*pi)*2.4;[s.cap((x*2.4,1.4,t),(x*2.4+i*1.4,.7,t+2.8),.6,.45,o) for i in(-1,0,1)]
  s.push((0,9.4,0),ry(.32));s.g('bd');s.el((0,0,0),(8,7.8*sq(P),7.4),m,k=2,**dict(FURD,amp=.8));f=.4*sin(P.t*2)
  for x in(-1,1):s.g('w%d'%x);s.el((x*8,-.6+f,-.4),(1.9,3.8,3),m,R=rz(x*(.5+f)),disp=FEATH,amp=.6,f=.8)
  s.g('tl');[s.cone((i*1.2,-1,-6.6),(i*2,2,-10),1.2,.2,m,k=.5) for i in(-1,0,1)];cute(s,1.8,6.9,3.1,mouth=None);s.g('bk');s.cone((0,.4,6.8),(0,.1,9.8),1.5,.15,o);s.push((0,0,6.6),rx(.3+.2*sin(P.t*2)));s.cone((0,-.4,0),(0,-.8,2.4),1.1,.12,o);s.pop();s.g('tf');[s.bez((0,7,0),(i*1.2,10,0),(i*2.8,11.4,-1.4),.9,.15,m) for i in(-1,0,1)];s.g('nt');n=s.mat(0x5a6ad8);c=A(-9.4,9+sin(P.t)*1.4,3);s.el(c,(1.4,1.1,.8),n);s.cap(c+A(-1.1,0,0),c+A(-1.1,4.6,0),.35,.35,n);s.cap(c+A(-1.1,4.6,0),c+A(-3,3.4,0),.5,.3,n);s.pop();s.pop()
@en('kogane')
def _(s,P):
  g=s.metal(0xf0b830);k=s.mat(0x40387c,sh=0x181440,spec=.8);y=5+hopy(P)*.3
  for i in range(3):
    for x in(-1,1):t=0 if P.ph is None else sin(P.ph+i*2+(x>0)*pi);h=A(x*4.4,y,3-i*3);f=A(x*8.6,max(0,t)*1.4,4.6-i*4.6+t);kn=(h+f)/2+A(x*1,2.4,0);s.g('l%d%d'%(i,x));s.cap(h,kn,.9,.8,k);s.cap(kn,f+A(0,.6,0),.8,.6,k)
  s.g('sh');s.el((0,y+3.4,-2),(7.6,6.4,8),g,k=1);s.g('ln');s.cap((0,y+9.7,2),(0,y+7,-9),.4,.4,k);[s.el((x*3.8,y+8.2,-1-i*3.4),(1.3,.7,1.3),k) for x in(-1,1) for i in(0,1)];s.push((0,y+1.6,6.6),ry(.35));s.g('hd');s.el((0,0,0),(4.6,4.3,4),k,k=1);s.el((0,-.6,1.6),(3.6,3.3,2.9),s.mat(0xf8dcc0));cute(s,.2,4.2,1.8,k=.85);s.g('hn');s.bez((0,3.6,1),(0,7.4,3),(0,8.8,6.4),1.1,.5,g);[s.cap((0,8.4,5.8),(x*2,10,7),.6,.3,g) for x in(-1,1)];s.pop()
# ---- 案内人(緑の頭巾・銀の髪・角灯の杖・帳面)
GX=[None]
def guide(s,P,talk=0.):
  P.j=.1+talk;b,r,k=caster(s,P,0x1f6a50,s.metal(GOLD),front=s.mat(0x8a2848),cape=0x164a40,skin=0xe8b898,big=2,hunch=.2)
  with b.torso():s.g('mt');s.cone((0,9,0),(0,15,.4),8.6,4,s.mat(0x1f6a50),k=1,disp=CLOTH,amp=.5,f=.7);s.tor((0,9.2,0),8.4,.55,s.metal(GOLD));s.g('br');s.el((0,13.4,5),1.4,s.mat(0x50d0a0,spec=1.2));s.tor((0,13.4,4.8),1.7,.45,s.metal(GOLD),R=rx(pi/2))
  with b.head(1.28):
    x=GX[0];x=x if x is not None else('talk' if talk>.3 else None);s.push((0,4.7,-.1),I3,1.02);sk=head2.skinmat(s,0xf4cda8);head2.skull(s,sk,0xf4cda8,True,ear=False,jaw=.98);facepaint.put(s,'guide',x,dict(hair=0x9aa8b4,eye=0x4a8a6a,skin=0xf4cda8),head2.SMALL[0],ov=None if x in('grim','grimt','surprise') else {'shut':True});s.pop();h=s.mat(0xdce8ea,sh=0x7a90a4);s.g('hair');s.el((0,6.6,-.6),(4.8,4.2,4.9),h);[s.bez((x*2.6,9.6,2.4),(x*4.6,7,4),(x*4.7,1,3),1.4,.7,h,k=.6) for x in(-1,1)];[s.bez((x*4.6,2,2.4),(x*5.4,-4,3),(x*4.4,-11,4),1.5,.5,h,k=.6,disp=RIB,amp=.4,f=.5) for x in(-1,1)];s.g('hd2');g=s.mat(0x1f6a50);s.el((0,6,-2),(6.2,6.4,5.6),g,disp=CLOTH,amp=.35,f=.7);s.el((0,3.8,4.4),(5.3,6.6,7),g,op=1,k=.4);s.tor((0,5,1.2),5.6,.6,s.metal(GOLD),R=rx(pi/2-.1));s.g('gl');[s.tor((x*1.8,4.3,4.6),1.2,.15,s.mat(0xd8a848),R=rx(pi/2)) for x in(-1,1)]
  hp=b.hR;s.g('stf');wd=s.mat(WOOD);s.cap(hp-A(0,hp[1]-1,0),hp+A(0,22,0),.85,.8,wd,disp=BARK,amp=.2,f=.6);s.bez(hp+A(0,22,0),hp+A(0,30,0),hp+A(5,28,3),.8,.6,wd);s.bez(hp+A(5,28,3),hp+A(7,26,4),hp+A(6,24,4),.6,.4,wd);l=hp+A(6,18+sin(P.t)*.4,4);g=s.metal(GOLD);s.g('lt');s.cap(l+A(0,6,0),l+A(0,3.4,0),.25,.25,g);s.cone(l+A(0,2.4,0),l+A(0,4,0),2.4,.6,g);s.cone(l-A(0,3.2,0),l-A(0,2.2,0),2.2,2.2,g);s.cone(l-A(0,2.2,0),l+A(0,2.4,0),1.7,1.7,s.glow(0xffc860));[s.cap(l+A(x*1.6,-2.4,z*1.6),l+A(x*1.6,2.6,z*1.6),.28,.28,g) for x in(-1,1) for z in(-1,1)]
  q=b.hL+A(0,2.4,2.4);s.g('bk');s.push(q,ry(.3)@rx(-.6));[(s.box((x*2.9,.2,0),(2.7,.5,3.8),s.mat(0xf4e8cc),R=rz(x*.2),o=.2),s.box((x*3,-.5,0),(3.1,.3,4.2),s.mat(0x8a4a2c),R=rz(x*.2),o=.15)) for x in(-1,1)];s.pop()
G='/home/claude/tower-of-time-killing2/game/public/'
def sheet(R,cols=8,d=1.5):
  low=max(y+i.shape[0] for i,x,y in R[:4]);hx=max(max(-x,x+i.shape[1]) for i,x,y in R);y0=min(y for i,x,y in R);dn=max(y+i.shape[0] for i,x,y in R);W=int(np.ceil(hx))*2+2;H=int(np.ceil(dn-y0))+3;n=len(R);cols=min(cols,n);C=np.zeros((-(-n//cols)*H,cols*W,4),np.uint8)
  for j,(i,x,y) in enumerate(R):X=j%cols*W+W//2+int(round(x));Y=j//cols*H+1+int(round(y-y0));C[Y:Y+i.shape[0],X:X+i.shape[1]]=i
  return C,dict(cw=W/d,ch=H/d,ground=float(low-y0+1)/d,cols=cols,rows=-(-n//cols),d=d)
def shot(f,P,sc,yaw=pi/4):
  s=S();f(s,P);r,ox,oy=render(s,yaw,.38,sc);r=outline(np.pad(r,((2,2),(2,2),(0,0))));b=Image.fromarray(r).getbbox();return r[b[1]:b[3],b[0]:b[2]],b[0]-ox-2,b[1]-oy-2
if __name__=='__main__':
  import sys
  if sys.argv[1]=='t':
    o=[]
    for k,f in E.items():o+=[shot(f,Pose('idle',0),1.5)[0],shot(f,Pose('walk',.15),1.5)[0],shot(f,Pose('idle',0),3,.35)[0]]
    o+=[shot(guide,Pose('idle',0),1.6,0)[0],shot(guide,Pose('idle',0),1.6,1.1)[0],shot(guide,Pose('idle',.5),1.6,pi)[0]];print(show(o,'/tmp/hd/pets.png',2,cols=18))
  else:
    M=json.load(open(G+'sprites_hd/meta.json'))
    for k,f in E.items():
      R=[shot(f,Pose('idle',i/4),1.5*1.12) for i in range(4)]+[shot(f,Pose('walk',i/8),1.5*1.12) for i in range(8)]+[shot(f,Pose('idle',i/4),1.5*1.12,0) for i in range(4)];C,m=sheet(R,16);Image.fromarray(C).save(G+f'sprites_hd/pet_{k}.webp',lossless=True);M['pet_'+k].update(m)
      a=Image.fromarray(shot(f,Pose('idle',0),3.2,.2)[0]);q=max(a.size);b=Image.new('RGBA',(q+2,q+2));b.paste(a,((q+2-a.width)//2,q+1-a.height));b.resize((b.width*2,b.height*2),0).save(G+f'ui_hd/face_pet_{k}.webp',lossless=True)
    L=M['guide']['layout'];n=M['guide']['cols']*M['guide']['rows'];R=[None]*(max(max(v) for v in L.values())+1);Y={'f':0,'b':pi,'s':1.1}
    for nm,cells in L.items():
      a,d=nm.rsplit('_',1) if '_' in nm else (nm,'f')
      for i,c in enumerate(cells):R[c]=shot((lambda s,P,t=(.55 if i%2 else .1) if a=='talk' else 0.:guide(s,P,t)),Pose('walk' if a=='walk' else 'idle',i/len(cells)),1.6,Y.get(d,0))
    for i in range(len(R)):R[i]=R[i] or R[0]
    C,m=sheet(R,11);Image.fromarray(C).save(G+'sprites_hd/guide.webp',lossless=True);M['guide'].update(m)
    a,_,_=shot(guide,Pose('idle',0),4.2,.35);a=Image.fromarray(a);print(a.size);cx=a.width*.55;a.crop((int(cx-52),0,int(cx+52),104)).resize((208,208),0).save(G+'ui_hd/face_guide.webp',lossless=True);a.resize((a.width*2,a.height*2),0).save(G+'ui_hd/guide.webp',lossless=True)
    open(G+'sprites_hd/meta.json','w').write(json.dumps(M,separators=(',',':'),default=float))
