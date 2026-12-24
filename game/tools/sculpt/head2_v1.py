# 頭をゼロから作り直したもの: なめらかな頭とあご、描いた目鼻口、毛束を重ねた髪。引きでも寄りでも同じ人に見える
from rigs import *
import facepaint
nz=lambda v:np.asarray(v,float)/(np.linalg.norm(v)+1e-9)
SMALL=[True]  # 引きの絵(ゲーム中)=True / 寄りの絵(顔・立ち絵)=False
def skull(s,sk,skin,fem=False,ear=True,jaw=1.):
  s.g('head');s.el((0,1.1,-.25),(4.15,4.25,4.3),sk,k=1.4);s.el((0,-.55,.75),(3.38*(.97 if fem else 1),3.15,3.2),sk,k=1.8)
  for x in(-1,1):s.el((x*1.38,-1.5,1.8),(1.62,1.5,1.72),sk,k=1.6)
  s.el((0,-3.0*jaw,2.3),(1.12 if not fem else .88,1.02,1.15),sk,k=1.5);s.el((0,-1.42,3.98),(.30,.40,.40),sk,k=.7)
  if ear:
    pk=s.mat(shade(skin,.88),sh=shade(skin,.72),sss=.9)
    for x in(-1,1):s.el((x*4.0,-.5,-.35),(.55,1.25,.85),sk,k=.35,R=ry(x*.35)@rx(-.15));s.g('ear');s.el((x*4.42,-.42,-.22),(.20,.62,.36),pk,R=ry(x*.35)@rx(-.15));s.g('head')
def skinmat(s,c):return s.mat(c,sh=shade(c,.66),sss=.75,hi=0xfff2e2,spec=.05,pat=10)
class Hair:
  def __init__(h,s,c,hs,hi=None):
    h.s=s;h.big=not SMALL[0];h.m=s.mat(c,sh=hs,spec=.42,gloss=22,hi=hi);h.c=c;h.n=0;r=np.random.RandomState(7);h.r=r
    l=lambda k:tuple(int(max(0,min(255,x*k))) for x in((c>>16)&255,(c>>8)&255,c&255));q=l(1.18);h.a=s.mat(q[0]<<16|q[1]<<8|q[2],sh=c,spec=.5,gloss=22);q=l(.72);h.d=s.mat(q[0]<<16|q[1]<<8|q[2],sh=hs,spec=.2)
  def g(h,n):h.s.g('h_'+n);return h
  # 毛束: 太い束と、その上を走る細い毛すじ
  def lk(h,a,m,b,r0=1.4,r1=.1,bul=.18,mat=None,k=.35,fine=2):
    s=h.s;a,m,b=A(*a),A(*m),A(*b);kw=dict(disp=CLOTH,amp=.09*min(1,r0),f=.3) if h.big else {}
    s.bez(a,m,b,r0,r1,mat if mat is not None else h.m,k=k,bul=bul,**kw)
    if h.big and fine:
      o=nz(m-A(0,1.2,-.4));sd=nz(np.cross(o,b-a));
      for i in range(fine):
        t=(i-(fine-1)/2)*r0*.78+h.r.uniform(-.12,.12);e=r0*.70;s.bez(a+sd*t*.5+o*e*.55,m+sd*t+o*e*.98,b+sd*t*.55+o*.10,r0*.24,.05,h.a if (i+h.n)%2 else h.d,k=.12)
    h.n+=1
def ring(n,a0,a1):return [(i,sin(a0+(a1-a0)*i/(n-1)),cos(a0+(a1-a0)*i/(n-1))) for i in range(n)]
def hair(s,O,C,t2,back,g):
  h=Hair(s,C['hair'],C['hs']);lk=h.lk
  h.g('cap');s.el((0,2.55,-.95),(4.72,4.35,4.62),h.m,k=.9,**(dict(disp=CLOTH,amp=.12,f=.2) if h.big else {}))
  if O in('base','coat'):
    k=1.0 if O=='base' else 1.12;up=0 if O=='base' else .8
    h.g('bk')
    for i,x,z in ring(7,pi*.62,pi*1.38):lk((x*3.4,2.4,z*3.4),(x*5.0,-.2,z*5.2),(x*4.6+(.4 if i%2 else -.4),-3.6+(i%2)*1.1,z*4.4),1.65,.12)
    h.g('mid')
    for i,x,z in ring(11,pi*.40,pi*1.60):u=i%3;lk((x*3.5,4.0,z*3.3),(x*5.5*k,3.3+u*.6,z*5.3*k),(x*(6.7+u*.5)*k,.9+u*1.5+up-(1.5 if i%2 else 0),z*(6.4+u*.4)*k-.5),1.7,.06)
    h.g('top')
    for i in range(7):a=i*.9+.3;lk((sin(a)*1.7,5.3,cos(a)*1.5-1),(sin(a)*3.4,7.3+up*.6,cos(a)*2.9-1.7),(sin(a)*5.3,6.6+(i%2)*1.6+up,cos(a)*3.8-3.3),1.95,.06)
    h.g('sd')
    for x in(-1,1):lk((x*3.6,3.2,1.2),(x*4.6,.8,1.9),(x*4.1,-2.2 if O=='base' else -1.6,1.6),.95,.06)
    h.g('fr')
    F=((-3.3,-.35),(-2.1,.85),(-.95,.10),(.35,1.15),(1.75,.35),(3.05,.75)) if O=='base' else ((-3.3,.5),(-1.9,-.1),(-.5,1.2),(.9,1.5),(2.2,.5),(3.4,1.1))
    for i,(x,y) in enumerate(F):lk((x*.5,6.1,1.5),(x*1.02,5.0,4.75),(x*1.12+.65,y+1.0,4.72-abs(x)*.30),1.22,.04,fine=2)
  if O=='knight':
    h.g('bk')
    for i,x,z in ring(11,pi*.38,pi*1.62):lk((x*3.6,4,z*3.4),(x*5.15,2.0,z*5.05),(x*(4.7+.5*(i%2)),-2.0+(i%3)*.8,z*4.9),1.65,.14)
    h.g('sd')
    for x in(-1,1):lk((x*3.5,3.6,1.1),(x*4.6,1.0,1.8),(x*4.1,-1.9,1.5),1.05,.06)
    h.g('fr')
    for i,(x,y) in enumerate(((-3.35,.0),(-2.2,.9),(-.9,.6),(.5,1.4),(1.9,1.15),(3.2,.4))):lk((x*.35-1.1,6.4,1.3),(x*.98,5.5,4.6),(x*1.08+.95,y+1.0,4.68-abs(x)*.28),1.28,.05)
    h.g('top');lk((-1.4,6.5,-.6),(-2.2,8.2,-1.2),(-4.2,7.7,-2.6),1.05,.06);lk((-.4,6.6,-1),(.6,7.9,-2),(1.6,7.2,-3.8),1.05,.06)
  if O=='noble':
    h.g('bk')
    for i,x,z in ring(11,pi*.38,pi*1.62):lk((x*3.5,4,z*3.3),(x*4.95,1.9,z*4.9),(x*4.35,-1.7+(i%2)*.7,z*4.5),1.6,.2)
    h.g('sd')
    for x in(-1,1):lk((x*3.5,3.4,1.1),(x*4.5,.9,1.8),(x*4.0,-1.9,1.5),1.0,.06)
    h.g('fr')
    for i,(x,y) in enumerate(((-3.55,-.4),(-2.75,.6),(-1.7,1.35),(-.4,1.9),(1.0,2.3))):lk((1.7,6.3,1.1),(x*.88+.4,6.1,4.5),(x*1.08-.3,y+.9,4.72-abs(x)*.30),1.25,.05)
    for i,(x,y) in enumerate(((2.4,2.0),(3.5,.7))):lk((1.8,6.3,1.1),(x*.95+.4,5.6,4.4),(x*1.1,y+.9,4.6-abs(x)*.30),1.2,.05)
    h.g('top');lk((1.7,6.2,-.6),(-.6,7.6,.4),(-3.6,6.0,1.0),1.4,.1)
  if O in('mage','kimono'):
    ln_=17 if O=='mage' else 21;h.g('bk')
    for i,x,z in ring(9,pi*.42,pi*1.58):lk((x*3.8,3,z*3.6),(x*5.3-t2*.4,-5,z*5-back*.25),(x*4.7-t2,-ln_*(1-.1*(i%2)),z*5.2-back*.55-1),1.85,.3 if O=='kimono' else .12,bul=.1,fine=3)
    h.g('sd')
    for x in(-1,1):
      if O=='mage':lk((x*3.6,4,1.7),(x*4.75,-1.6,2.9),(x*3.9-t2*.3,-10.2,2.9),1.25,.08);lk((x*3.3,3.4,2.6),(x*4.2,0,3.4),(x*3.5-t2*.2,-4.4,3.5),.62,.05,fine=1)
      else:lk((x*3.6,4,1.6),(x*4.6,.4,2.7),(x*4.15,-3.7,2.9),1.2,.62,bul=0)
    h.g('fr')
    if O=='kimono':
      for i in range(8):x=(i-3.5)*.93;lk((x*.62,6.2,1.5),(x*1.02,5.1,4.75),(x*1.08,1.42+(i%2)*.16,4.85-abs(x)*.28),1.0,.42,bul=0,fine=1)
      s.g('rb');rb=s.mat(0xf4f6ff);[s.el((x*1.5-3.4,4.4,-4.2),(1.6,1.1,.8),rb,R=rz(x*.5)) for x in(-1,1)];s.el((-3.4,4.4,-4.6),.8,s.mat(0x3060d0));[s.bez((-3.4,4,-4.6),(-4.4+x,0,-5.4),(-4+x*1.6-t2*.4,-4,-6),.7,.4,s.mat(0x3060d0)) for x in(-.5,.7)]
    else:
      for i,(x,y) in enumerate(((-3.2,-.5),(-2.2,.7),(-1.1,.35),(0,1.2),(1.1,.55),(2.2,.95),(3.2,-.3))):lk((x*.55,6.0,1.5),(x*1.02,5.0,4.75),(x*1.12+.25,y+.9,4.78-abs(x)*.29),1.02,.04,fine=1)
      s.g('hat');hm=s.mat(0x5a34a8,sh=0x1c0c4c);s.push((0,4.9,-.4),rx(-.14));s.cone((0,-.4,0),(0,.3,0),9.6,9.2,hm,o=.3,disp=CLOTH,amp=.3,f=.5);s.tor((0,-.1,0),9.5,.42,g);s.bez((0,0,0),(0,8,-.6),(1.6-t2*.3,14.6,-5.4),5.0,.4,hm,k=1,disp=CLOTH,amp=.35,f=.6);s.g('hb');s.tor((0,1.4,0),4.6,.75,g);s.el((0,1.6,4.8),1.1,s.mat(0xb070ff,emi=.5,hi=0xffffff));s.el((1.6-t2*.3,14.6,-5.4),.9,g);s.pop()
def head(s,O,C,x,t2,back,g):
  sk=skinmat(s,C['skin']);skull(s,sk,C['skin'],O in('mage','kimono'));facepaint.put(s,O,x,dict(hair=C['hair'],eye=C['eye'],skin=C['skin']),SMALL[0]);hair(s,O,C,t2,back,g)
