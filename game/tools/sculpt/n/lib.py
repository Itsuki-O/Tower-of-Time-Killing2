import sys;sys.path.insert(0,'/home/claude/work/sculpt')
from sc import *
import sc
from rigs import Pose,Bip,basis,shade
ALL={}
def d(id,name,desc,size,col,ai,mv,fly=0,elem=None,sig=None):
  def f(fn):
    assert id not in ALL,id
    ALL[id]=dict(id=id,name=name,desc=desc,size=size,col=col,ai=ai,mv=mv,fly=fly,elem=elem,sig=sig,fn=fn);return fn
  return f
GOLD=0xd8a23a;IRON=0x8a92a4;DARK=0x2c2a38;BONE=0xe2d6b6;WOOD=0x7a5230;BRASS=0xc08a3c;COP=0xb06a40
FU=dict(disp=FUR,amp=1.2,f=.8);SC_=dict(disp=SCALE,amp=.55,f=.75);RK=dict(disp=ROCK,amp=1.,f=.4);CL=dict(disp=CLOTH,amp=.5,f=.7);BK=dict(disp=BARK,amp=.5,f=.5);WA=dict(disp=WART,amp=.6,f=.5);FE=dict(disp=FEATH,amp=.7,f=.6);NO=dict(disp=NOISE,amp=.35,f=.45);PL=dict(disp=PLATE,amp=.5,f=.35);RB=dict(disp=RIB,amp=.35,f=.5)
n_=lambda v:np.asarray(v,float)/(np.linalg.norm(v)+1e-9)
def ring(n,r=1.,o=0.,arc=None):
  'n個の (角度,sin,cos)'
  return [(a,sin(a)*r,cos(a)*r) for a in ([o+i*2*pi/n for i in range(n)] if arc is None else np.linspace(o-arc,o+arc,n))]
ph=lambda P:P.ph if P.ph is not None else P.t
# ================= 体の動かし方(どれも with で使う。中は体の座標) =================
def flo(s,P,h=14,bob=1.4,lean=1.,yaw=0,sc=1.):
  return s.push((0,h+sin(P.t)*bob-P.d*h*.8+P.w*1.5-P.a*2,(P.a*9-P.w*4-P.h*3)),ry(yaw)@rx(lean*(.34*P.a-.3*P.w+.55*P.d-.25*P.h))@rz(.06*sin(P.t)),sc)
def hop(s,P,h=0,k=4.5,lean=1.,yaw=0,sc=1.):
  y=abs(sin(P.ph))*k if P.ph is not None else P.br*.35
  return s.push((0,h*(1-.7*P.d)+y+P.a*3-P.w*1.2,P.a*9-P.w*3-P.h*2),ry(yaw)@rx(lean*(.26*P.a-.2*P.w+.6*P.d-.25*P.h+(.1*cos(2*P.ph) if P.ph is not None else 0))),sc)
def sq(P):return 1+(P.br*.035 if P.ph is None else -.08*cos(2*P.ph))-.16*P.w+.12*P.a
def walk(s,P,n,R,H,m,m2=None,r=1.4,kind='peg',R0=None,o=.4,up=.5,hz=0,lean=1.,arms=0,sc=1.):
  '''n本足で歩く台。kind: peg棒 claw爪 root根 pipe管 tent触手 stilt竹馬 ball丸足'''
  t=P.ph;m2=m2 if m2 is not None else m;R0=R0 if R0 is not None else R*.45;b=(abs(sin(t))*1. if t is not None else P.br*.4)-P.d*H*.72-P.w*H*.1-P.h*1.5;O=A(0,H+b,P.a*6-P.w*3)
  for i in range(n):
    a=o+i*2*pi/n;x,z=sin(a),cos(a);hp_=O+A(x*R0,-r*.3,z*R0+hz);f=A(x*R,0,z*R+hz)
    if t is not None:q=t+i*pi*(1 if n%2==0 or n==2 else 2/n*1.0);f=f+A(0,max(0,cos(q))*2.6,sin(q)*3)
    if P.a and z>.3:f=f+A(-x*3,2,7)*P.a
    if P.w and z>.3:f=f+A(x*2,6,-1)*P.w
    if P.d:f=f+A(x*R*.3,0,z*R*.3)*P.d
    kn=(hp_+f)/2+A(x*R*.32,H*up*(1-.5*P.d),z*R*.32);s.g('L%d'%i)
    if kind=='peg':s.cap(hp_,f+A(0,.6,0),r,r*.8,m);s.el(f+A(0,.5,0),(r*1.25,r*.7,r*1.25),m2)
    elif kind=='claw':s.cap(hp_,kn,r*1.15,r,m,k=.5);s.el(kn,r*1.2,m2,k=.3);s.cone(kn,f,r*.95,.14,m2)
    elif kind=='root':s.bez(hp_,kn,f,r*1.5,r*.35,m,k=1.2,**BK);s.bez(lerp(kn,f,.5),f+A(x*2,2,z*2),f+A(x*4-z*2,0,z*4+x*2),r*.7,.15,m,k=.6)
    elif kind=='pipe':s.bez(hp_,kn,f+A(0,1.4,0),r,r,m,**RB);s.cone(f+A(0,1.6,0),f,r*1.2,r*1.9,m2);s.tor(lerp(hp_,kn,.6),r*1.1,r*.3,m2,R=basis(n_(kn-hp_)))
    elif kind=='tent':s.bez(hp_,kn,f,r*1.5,r*.6,m,k=1.2);s.bez(f,f+A(x*3,.4,z*3),f+A(x*3-z*2,3,z*3+x*2),r*.65,.15,m,k=.5);[s.el(lerp(kn,f,u)+A(x*.8,-.2,z*.8),r*.42,m2) for u in(.35,.6,.85)]
    elif kind=='stilt':s.cap(hp_,f,r*.55,r*.45,m);s.cone(f+A(0,1.6,0),f,r*.6,r*1.1,m2);s.tor(lerp(hp_,f,.35),r*.7,r*.25,m2)
    elif kind=='ball':s.cap(hp_,f+A(0,r,0),r*.8,r*.7,m,k=.4);s.el(f+A(0,r*.7,z*.6),(r*1.5,r*.95,r*1.7),m2,k=.3)
    elif kind=='hoof':s.cap(hp_,kn*.5+(hp_+f)*.25,r*1.4,r,m,k=.8);s.cap(kn*.5+(hp_+f)*.25,f+A(0,1.6,0),r,r*.7,m,k=.6);s.cone(f+A(0,1.8,0),f,r*.8,r*1.15,m2)
  return s.push(O,ry(0)@rx(lean*(.2*P.a-.22*P.w+.25*P.d-.15*P.h)),sc)
def snake(P,n=10,seg=4.,amp=2.,rear=0,y0=3.,curl=0,z0=0,k=1.):
  'うねる体の点列(0が頭)'
  t=ph(P);wk=1. if P.ph is not None else .45;o=[]
  for i in range(n):
    u=i/(n-1);up=(rear*(1-.85*P.d)*(1+.35*P.w-.55*P.a)-P.h*2)*max(0,1-i/(n*.42))**1.5;z=z0+(n*.42-i)*seg*(1-.35*max(0,1-i/(n*.42))*(rear>6))+(P.a*10-P.w*5)*max(0,1-i/(n*.5));x=sin(t-i*.8)*amp*wk*(.4+u)+curl*sin(u*2.4)*8*u;o.append(A(x,y0*(1-.4*u)+up,z)*k)
  return o
def rope(s,pts,r,m,m2=None,taper=.7,nm='bd',D=None,every=0,k=.8):
  s.g(nm);n=len(pts)
  for i in range(n-1):
    q=lambda j:r*(1-taper*(j/(n-1))**1.4);s.cap(pts[i],pts[i+1],q(i),q(i+1),m2 if(every and i%every==0 and m2 is not None) else m,k=k,**(D or {}))
def stalk(s,P,H=26,fw=6,r=2.4,m=0,bend=-7,D=None,lunge=1.,nm='st',sc=1.,x0=0):
  '根もとから伸びる首。先の座標で with'
  q=sin(ph(P))*1.5;t=A(x0+q,H*(1-.3*P.w-.35*P.a*lunge-.62*P.d)+P.br*.8,fw-8*P.w+17*P.a*lunge-3*P.h);s.g(nm);s.bez((x0,0,0),(x0-3,H*.55,bend+4*P.a),t,r,r*.8,m,k=1,**(D or {}));return s.push(t,ry(.42*(1-.5*P.a))@rx(-.15*P.w+.18*P.a+.35*P.d+.2*P.h),sc)
def hd(s,p,P,k=1.,yaw=.42):return s.push(p,ry(yaw*(1-.6*P.a))@rx(.1*P.w-.1*P.a+.22*P.h+.3*P.d),k)
# ================= 二足 =================
def bip(s,P,**k):return Bip(s,P,**k)
def legs(b,kind,m,m2=None):
  s,t=b.s,b.lt;m2=m2 if m2 is not None else m
  for x,hp_,kn,f in b.legs:
    s.g('lg%d'%x)
    if kind=='stick':s.cap(hp_,kn,t*.5,t*.42,m);s.el(kn,t*.8,m2);s.cap(kn,f+A(0,1,0),t*.42,t*.38,m);s.el(f+A(0,0,1),(t*.9,1.2,t*1.5),m2,k=.4)
    elif kind=='tube':s.bez(hp_,kn+A(x*1.5,0,0),f+A(0,1.2,0),t,t*.85,m,k=1);s.el(f+A(0,0,1.4),(t*1.2,1.7,t*1.9),m2,k=.6)
    elif kind=='bell':s.cone(hp_,f+A(0,1.6,0),t*1.1,t*2.1,m,k=.8,disp=CLOTH,amp=.5,f=.6);s.el(f+A(0,0,2),(t*1.1,1.4,t*1.8),m2)
    elif kind=='root':s.bez(hp_,kn,f,t*1.5,t*.8,m,k=1.5,**BK);[s.bez(f+A(0,1.6,0),f+A(j*2,1.4,2.4),f+A(j*3.4,-1,4.6-abs(j)),t*.6,.2,m,k=.8) for j in(-1,0,1)]
    elif kind=='bird':an=f+A(0,5.2,-3.4);s.cap(hp_,kn+A(0,-1,1),t*1.5,t*.8,m,k=1,disp=FEATH,amp=.5,f=.7);s.cap(kn+A(0,-1,1),an,t*.7,t*.45,m2);s.cap(an,f,t*.42,t*.38,m2);[s.cone(f,f+A(j*1.7,-1,3.8-abs(j)*.5),t*.4,.1,m2) for j in(-1,0,1)];s.cone(f,f+A(0,-1,-2.4),t*.38,.1,m2)
    elif kind=='stone':s.box(lerp(hp_,kn,.6),(t*1.1,t*1.6,t*1.1),m,o=t*.4,R=basis(n_(kn-hp_)),**RK);s.box(lerp(kn,f,.55),(t*1.35,t*1.7,t*1.35),m2,o=t*.4,**RK);s.box(f+A(0,.2,1),(t*1.5,1.6,t*2),m,o=.6)
    elif kind=='ring':[s.tor(lerp(hp_,f,u),t*.8,t*.42,m if i%2 else m2,R=basis(n_(f-hp_))) for i,u in enumerate(np.linspace(.08,.86,7))];s.el(f+A(0,0,1),(t*1.2,1.5,t*1.7),m2)
    elif kind=='boot':s.cap(hp_,kn,t*1.1,t*.95,m,k=.5,**CL);s.cone(kn+A(0,-.5,0),f+A(0,.4,0),t*1.3,t*1.1,m2,o=.5);s.el(f+A(0,-.1,1.8),(t*1.15,1.7,t*2),m2,k=.8);s.tor(kn+A(0,-.6,0),t*1.2,.5,m2)
    elif kind=='web':s.cap(hp_,kn,t*1.4,t,m,k=1);s.cap(kn,f+A(0,1,0),t*.9,t*.6,m,k=.8);[s.tri(f+A(0,.8,-.6),f+A(j*2.6,-.8,4.6-abs(j)*.6),f+A((j+1)*2.6,-.8,4.6-abs(j+1)*.6),m2,th=.45) for j in(-1,0)]
    elif kind=='peg':s.cap(hp_,kn,t*1.2,t,m,k=.5);s.cone(kn,f,t*.9,t*.35,m2)
    elif kind=='fur':s.cap(hp_,kn,t*1.8,t*1.5,m,k=1.6,**FU);s.cap(kn,f+A(0,1,0),t*1.4,t*1.2,m,k=1.4,**FU);s.el(f+A(0,0,1.6),(t*1.3,1.7,t*1.9),m2,k=1)
    elif kind=='scale':s.cap(hp_,kn,t*1.7,t*1.1,m,k=1.4,**SC_);s.cap(kn,f+A(0,1.4,-.6),t,t*.75,m,k=1,**SC_);[s.cone(f+A(j*t*.6,.4,1),f+A(j*t*.9,-1.1,t*2.4),t*.5,.1,m2,k=.4) for j in(-1,0,1)]
    elif kind=='plate':s.cap(hp_,kn,t*1.2,t*1.1,m2);s.cone(lerp(hp_,kn,.1),lerp(hp_,kn,.85),t*1.6,t*1.3,m,o=.5);s.cone(lerp(kn,f,.1),f+A(0,1,0),t*1.45,t*1.2,m,o=.5);s.el(kn+A(0,0,t*.6),t*1.15,m2);s.box(f+A(0,0,1.6),(t*1.1,1.5,t*1.9),m,o=.6)
def arms(b,kind,m,m2=None,side=(1,-1),hand=None):
  s,t=b.s,b.lt*.88;m2=m2 if m2 is not None else m;hm=hand if hand is not None else m2
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):
    if x not in side:continue
    s.g('ar%d'%x);dv=n_(h-el);sd=n_(np.cross(dv,(0,1,.01)))
    if kind=='stick':s.cap(sh,el,t*.5,t*.4,m);s.el(el,t*.75,m2);s.cap(el,h,t*.42,t*.36,m);s.el(h,t*.85,hm)
    elif kind=='tube':s.bez(sh,el,h,t,t*.8,m,k=1);s.el(h,t*1.15,hm,k=.4)
    elif kind=='sleeve':s.cap(sh,el,t*1.2,t*1.3,m,k=1,**CL);s.cone(el,lerp(el,h,.94),t*1.3,t*2.5,m,k=1,**CL);s.el(h,t*.95,hm)
    elif kind=='root':s.bez(sh,el,h,t*1.4,t*.8,m,k=1.4,**BK);[s.bez(h,h+dv*2+sd*j,h+dv*5+sd*j*2.6-A(0,1,0),t*.5,.12,m,k=.6) for j in(-1,0,1)]
    elif kind=='wing':s.bez(sh,el,h,t*1.2,t*.6,m,k=1,**FE);[s.bez(lerp(sh,h,u),lerp(sh,h,u)+A(x*1.5,-4,-2),lerp(sh,h,u)+A(x*2.5,-9-u*3,-3),1.4,.3,m2,k=.4,bul=.5) for u in(.2,.4,.6,.8,1.)]
    elif kind=='stone':s.box(lerp(sh,el,.5),(t*1.1,t*1.7,t*1.1),m2,o=t*.4,R=basis(n_(el-sh)),**RK);s.box(lerp(el,h,.4),(t*1.5,t*2,t*1.5),m,o=t*.5,R=basis(dv),**RK);s.box(h+dv*t*.6,(t*1.6,t*1.2,t*1.6),m,o=t*.5,R=basis(dv))
    elif kind=='ring':[s.tor(lerp(lerp(sh,el,u),lerp(el,h,u),u),t*.8,t*.42,m if i%2 else m2,R=basis(n_(h-sh))) for i,u in enumerate(np.linspace(.06,.9,8))];s.el(h,t*1.15,hm)
    elif kind=='claw':s.cap(sh,el,t*1.3,t,m,k=1.2);s.cap(el,h,t*1.2,t*.8,m,k=1);[s.bez(h,h+dv*2.4+sd*j*1.2,h+dv*5.4+sd*j*1.5-A(0,1.4,0),t*.5,.08,hm) for j in(-1,0,1)]
    elif kind=='scythe':s.cap(sh,el,t*1.1,t*.9,m,k=.6);s.cap(el,h,t*.9,t*1.1,m,k=.5);s.bez(h,h+dv*7+A(0,5,0),h+dv*12-A(0,6,0),t*1.2,.1,hm,bul=.5)
    elif kind=='fur':s.cap(sh,el,t*1.8,t*1.5,m,k=1.6,**FU);s.cap(el,h,t*1.6,t*1.3,m,k=1.3,**FU);s.el(h,t*1.15,hm,k=.5);[s.cap(h,h+dv*2.6+sd*j*1.3,.7,.5,hm,k=.3) for j in(-1,0,1)]
    elif kind=='scale':s.cap(sh,el,t*1.4,t*1.1,m,k=1.2,**SC_);s.cap(el,h,t*1.2,t*.85,m,k=1,**SC_);[s.cone(h,h+dv*3.4+sd*j*1.3,t*.45,.08,hm,k=.3) for j in(-1,0,1)]
    elif kind=='plate':s.cap(sh,h,t*.8,t*.7,m2) if 0 else s.cap(sh,el,t*.9,t*.9,m2);s.cone(lerp(sh,el,.15),lerp(sh,el,.9),t*1.4,t*1.15,m,o=.4);s.cap(el,h,t*.85,t*.8,m2);s.cone(lerp(el,h,.05),lerp(el,h,.85),t*1.2,t*1.6,m,o=.4);s.el(h,t*1.1,hm)
    elif kind=='fin':s.bez(sh,el,h,t*1.3,t*.5,m,k=1);s.tri(lerp(sh,el,.4),h+dv*5,lerp(el,h,.4)+A(x*1,-6,-2),m2,th=.45);s.tri(sh,h+dv*3,el+A(0,-5,-3),m2,th=.45)
    elif kind=='cannon':s.cap(sh,el,t*1.1,t*1.1,m2);s.cone(el,h+dv*4,t*1.3,t*2.,m,o=.5);s.tor(h+dv*4,t*1.7,t*.4,m2,R=basis(dv));s.el(h+dv*4.2,t*1.2,hm)
def tors(b,kind,m,m2=None,D=None):
  '胴。中の座標は腰が0、肩が b.tor'
  s=b.s;t,w=b.tor,b.sw;m2=m2 if m2 is not None else m;D=D or {}
  with b.torso():
    s.g('to')
    if kind=='pot':s.el((0,t*.45,0),(w*1.05,t*.5,w*.98),m,k=1,**D);s.cone((0,t*.8,0),(0,t*1.08,0),w*.5,w*.78,m,k=1);s.tor((0,t*1.06,0),w*.74,w*.13,m2);s.tor((0,t*.45,0),w*1.03,w*.1,m2)
    elif kind=='barrel':s.cap((0,t*.3,0),(0,t*.7,0),w,w,m,k=1,**D);[s.tor((0,t*y,0),w*1.0,w*.11,m2) for y in(.18,.5,.82)]
    elif kind=='egg':s.el((0,t*.5,0),(w,t*.62,w*.92),m,k=1,**D)
    elif kind=='pear':s.el((0,t*.28,.3),(w*1.15,t*.42,w*1.05),m,k=3,**D);s.el((0,t*.75,0),(w*.72,t*.36,w*.62),m,k=3,**D)
    elif kind=='slab':s.box((0,t*.5,0),(w*.95,t*.52,w*.55),m,o=w*.2,**D)
    elif kind=='vee':s.el((0,t*.75,0),(w*1.1,t*.34,w*.72),m,k=2,**D);s.el((0,t*.25,0),(w*.52,t*.4,w*.45),m,k=2.5,**D)
    elif kind=='cage':
      s.el((0,t*.5,0),(w*.5,t*.34,w*.5),m2)
      for a,x,z in ring(8,w*.95):s.g('cg');s.bez((x*.45,0,z*.45),(x*1.35,t*.5,z*1.35),(x*.45,t,z*.45),w*.11,w*.11,m)
      s.tor((0,0,0),w*.45,w*.16,m);s.tor((0,t,0),w*.45,w*.16,m)
    elif kind=='spin':s.cone((0,0,0),(0,t*.5,0),w*.3,w*1.05,m,o=.5,**D);s.cone((0,t*.5,0),(0,t,0),w*1.05,w*.35,m,o=.5,**D);s.tor((0,t*.5,0),w*1.02,w*.14,m2)
    elif kind=='shell':s.el((0,t*.5,-w*.25),(w*1.15,t*.62,w*1.05),m,k=1,**(D or PL));s.el((0,t*.45,w*.4),(w*.75,t*.5,w*.55),m2,k=.6)
    elif kind=='col':s.cone((0,0,0),(0,t,0),w*.8,w*.72,m,o=.6,**(D or dict(disp=RIB,amp=0)));s.tor((0,.6,0),w*.86,w*.16,m2);s.tor((0,t,0),w*.8,w*.18,m2)
    elif kind=='puff':[s.el((x*.55,t*(.3+.4*(i%2)),z*.55),(w*.72,t*.36,w*.72),m,k=1,**D) for i,(a,x,z) in enumerate(ring(6,w))]
    elif kind=='drum':s.cone((0,t*.1,0),(0,t*.9,0),w*1.05,w*1.05,m,o=.5,**D);s.tor((0,t*.12,0),w*1.05,w*.13,m2);s.tor((0,t*.88,0),w*1.05,w*.13,m2);[s.cap((x,t*.15,z),(sin(a+.3)*w*1.08,t*.85,cos(a+.3)*w*1.08),w*.06,w*.06,m2) for a,x,z in ring(10,w*1.08)]
    elif kind=='coat':s.el((0,t*.7,0),(w,t*.36,w*.7),m,k=2,**CL);s.cone((0,-t*.35,0),(0,t*.6,0),w*1.35,w*.8,m,k=2,**CL);s.g('bt');[s.el((0,t*y,w*(.72+.3*(1-y))),w*.12,m2) for y in(.25,.45,.65)]
    elif kind=='belly':s.el((0,t*.42,.6),(w*1.18,t*.55,w*1.12),m,k=2,**D);s.g('be');s.el((0,t*.38,w*.62),(w*.8,t*.42,w*.62),m2)
def gown(b,m,m2=None,r=10,front=None,tat=0,D=None,y1=.8):
  '床まで広がる衣'
  s=b.s;P=b.P;top=b.T((0,b.tor*.2,0));bt=A((sin(P.ph) if P.ph is not None else 0),y1,b.z*.3-P.a*2);s.g('gw');s.cone(bt,top,r,b.sw*.62,m,k=1.5,o=.8,**(D or dict(CL,amp=.8)))
  if m2 is not None:s.tor(bt+A(0,.7,0),r*.99,.7,m2)
  if front is not None:s.g('gf');s.tri(top+A(0,0,b.sw*.5),bt+A(-r*.36,.3,r*.97),bt+A(r*.36,.3,r*.97),front,th=.6)
  if tat:s.g('gw');[s.cone(bt+A(x,-1.5,z),bt+A(x*.96,3.4+(i*5%3),z*.96),1.6,.25,m,op=1,k=.2) for i,(a,x,z) in enumerate(ring(12,r))]
def cape(b,m,ln=None,w=1.,x=(-2,-1,0,1,2)):b.cape(m,ln,w)
# ================= 武器・持ち物 (h握り d向き) =================
def W(s,h,dv,roll=0,k=1.,side=(0,0,1)):return s.push(h,basis(n_(dv),side)@ry(roll),k)
def tool(s,kind,h,dv,m=None,m2=None,k=1.,L_=16):
  m=m if m is not None else s.metal(0xb8c2d4);m2=m2 if m2 is not None else s.mat(WOOD);s.g('tl')
  with W(s,h,dv,0,k):
    if kind=='pick':s.cap((0,-4,0),(0,L_,0),.7,.7,m2);s.bez((0,L_-1,-7),(0,L_+3,0),(0,L_-1,7),.2,.2,m,bul=5)
    elif kind=='sickle':s.cap((0,-3,0),(0,5,0),.8,.8,m2);s.bez((0,5,0),(0,14,8),(0,6,13),1.2,.1,m,bul=.5)
    elif kind=='trident':s.cap((0,-12,0),(0,L_,0),.6,.6,m2);[s.bez((0,L_-1,0),(0,L_+1,z*3.6),(0,L_+8,z*2.8),.75,.1,m) for z in(-1,0,1)]
    elif kind=='anchor':s.cap((0,-5,0),(0,L_,0),1,1,m);s.bez((0,L_-5,-8),(0,L_+6,0),(0,L_-5,8),1.1,1.1,m,bul=.4);[s.cone((0,L_-6,z*8),(0,L_-1,z*8.6),1.8,.1,m) for z in(-1,1)];s.tor((0,-6,0),2,.6,m,R=rz(pi/2))
    elif kind=='key':s.cap((0,-3,0),(0,L_,0),.9,.9,m);s.tor((0,-6,0),3.2,1,m,R=rz(pi/2));[s.box((0,L_-y,2.4),(.6,1,2),m,o=.2) for y in(1,5)]
    elif kind=='oar':s.cap((0,-12,0),(0,L_-4,0),.7,.7,m2);s.box((0,L_+2,0),(.5,7,2.8),m2,o=.4)
    elif kind=='saw':s.cap((0,-3,0),(0,2,0),1,1,m2);s.tor((0,10,0),7,.4,m,R=rz(pi/2));s.el((0,10,0),(.45,7,7),m);[s.cone((0,10+x*.98,z*.98),(0,10+x*1.25,z*1.25),1.1,.1,m) for a,x,z in ring(12,7)]
    elif kind=='flail':s.cap((0,-4,0),(0,8,0),.8,.8,m2);e=A(0,8,0);q=A(0,11,7);[s.tor(lerp(e,q,u),.8,.3,m,R=rx(u*9)) for u in(.2,.45,.7)];s.el(q,2.8,m);[s.cone(q+n_(v)*2.2,q+n_(v)*4.4,.8,.08,m) for v in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,1,1))]
    elif kind=='ladle':s.cap((0,-5,0),(0,L_,0),.6,.6,m);s.el((0,L_+2,2),(3.4,2.6,3.4),m);s.el((0,L_+4,2),(2.8,2.4,2.8),m,op=1)
    elif kind=='fork':s.cap((0,-10,0),(0,L_,0),.6,.6,m2);s.cap((0,L_,-3),(0,L_,3),.6,.6,m);[s.cone((0,L_,z*1.5),(0,L_+7,z*1.5),.5,.12,m) for z in(-2,-.7,.7,2)]
    elif kind=='banner':s.cap((0,-14,0),(0,L_+4,0),.6,.6,m2);s.cone((0,L_+4,0),(0,L_+8,0),1,.1,m);s.tri((0,L_+3,0),(0,L_-9,0),(0,L_-2,-11),m,th=.4,**CL);s.tri((0,L_-9,0),(0,L_-2,-11),(0,L_-11,-9),m,th=.4,**CL)
    elif kind=='wand':s.cap((0,-4,0),(0,9,0),.6,.35,m2);s.cone((0,9,0),(0,12.5,0),1.4,.1,m);s.cone((0,9,0),(0,7.4,0),1.4,.1,m)
    elif kind=='blade':s.cap((0,-3,0),(0,1.6,0),.8,.8,m2);s.box((0,2,0),(.7,.5,2.6),m2,o=.2);s.box((0,2+L_*.48,0),(.4,L_*.48,1.5),m,o=.25,tp=-.15);s.cone((0,L_*.9+2,0),(0,L_+4,0),.9,.08,m)
    elif kind=='great':s.cap((0,-5,0),(0,2,0),1,1,m2);s.box((0,3,0),(1,.9,4),m2,o=.3);s.box((0,3+L_*.5,0),(.7,L_*.5,3),m,o=.4);s.cone((0,L_+2,0),(0,L_+7,0),2.2,.1,m)
    elif kind=='hook':s.cap((0,-4,0),(0,L_-3,0),.7,.7,m2);s.bez((0,L_-3,0),(0,L_+8,1),(0,L_+3,7),.9,.1,m);s.bez((0,L_+3,7),(0,L_-1,8),(0,L_-1,4),.6,.1,m)
    elif kind=='hammer':s.cap((0,-5,0),(0,L_,0),.9,.9,m2);s.box((0,L_+2,0),(3,3,5.4),m,o=.7);[s.box((0,L_+2,z*5),(3.4,3.4,.8),m2,o=.3) for z in(-1,1)]
    elif kind=='scis':[(s.bez((0,0,0),(0,8,z*3),(0,20,z*1.2),1.2,.1,m,bul=.3),s.tor((0,-4,z*2.6),2,.7,m2,R=rz(pi/2))) for z in(-1,1)];s.el((0,4,0),1,m2)
    elif kind=='needle':s.cone((0,-4,0),(0,L_+8,0),.8,.08,m);s.tor((0,-5,0),1.3,.4,m,R=rz(pi/2))
    elif kind=='pen':s.bez((0,-4,0),(0,6,-1),(0,L_+2,-5),.8,.2,m2,bul=2.4,**FE);s.cone((0,-3,0),(0,-9,0),1,.1,m)
def lamp(s,c,r,g,col=0xffc860,k=1.):
  c=A(*c);s.g('lp%d'%int(c[0]*7+c[1]*3));s.cone(c+A(0,r,0),c+A(0,r*1.7,0),r*1.05,r*.3,g);s.cone(c-A(0,r*1.2,0),c-A(0,r,0),r,r,g);s.cone(c-A(0,r,0),c+A(0,r,0),r*.75,r*.75,s.glow(col));[s.cap(c+A(x,-r,z),c+A(x,r,z),r*.12,r*.12,g) for a,x,z in ring(4,r*.8,.78)];s.tor(c+A(0,r*1.9,0),r*.35,r*.12,g,R=rx(pi/2))
def chain(s,a,b,m,n=6,sag=3,r=.9):
  s.g('ch');[s.tor(lerp(a,b,i/(n-1))-A(0,sin(pi*i/(n-1))*sag,0),r,r*.36,m,R=rx(pi/2 if i%2 else .3)@rz(i)) for i in range(n)]
def gear(s,c,r,m,t=0,R=I3,n=10,th=1.,nm='ge'):
  s.g(nm);s.push(c,R@ry(t));s.tor((0,0,0),r*.7,r*.2,m,fl=1.2);s.el((0,0,0),(r*.25,th*1.2,r*.25),m);[s.cap((0,0,0),(x,0,z),r*.07,r*.07,m) for a,x,z in ring(4,r*.65)];[s.box((x,0,z),(r*.12,th*.8,r*.16),m,R=ry(a),o=.15) for a,x,z in ring(n,r*.94)];s.pop()
def fire(s,c,r,P,c1=0xff7020,c2=0xffd860,h=2.2,nm='f',n=5):
  c=A(*c);s.g(nm);m=s.mat(c1,emi=.8,hi=c2)
  for i in range(n):a=i/n*2*pi;w=sin(P.t+i*2.3);s.bez(c+A(sin(a)*r*.55,0,cos(a)*r*.55),c+A(sin(a)*r*.9,r*.9,cos(a)*r*.9),c+A(sin(a)*r*.3+w*r*.25,r*(h*(.7+.15*((i*7)%3))),cos(a)*r*.3),r*.55,.12,m,k=1,bul=.4)
  s.el(c,(r*.8,r*.7,r*.8),m,k=1);s.g(nm+'i');s.bez(c,c+A(0,r*.7,0),c+A(sin(P.t)*r*.2,r*h*.62,0),r*.5,.15,s.glow(c2),bul=.5)
def cry(s,c,h,r,m,v=(0,1,0),nm='cy'):c=A(*c);v=n_(v);s.g(nm);s.cone(c-v*h*.15,c+v*h*.55,r*.7,r,m,o=.1);s.cone(c+v*h*.55,c+v*h,r,.08,m,o=.05)
def tuft(s,c,v,l,r,m,n=5,sp=.5,nm='tf',D=None):
  c,v=A(*c),n_(v);b=basis(v);s.g(nm);[s.bez(c,c+(v+b[:,0]*sin(a)*sp*.4+b[:,2]*cos(a)*sp*.4)*l*.55,c+n_(v+b[:,0]*sin(a)*sp+b[:,2]*cos(a)*sp)*l,r,.12,m,k=.5,bul=.4,**(D or {})) for a,_,_ in ring(n)]
def leaf(s,a,b,w,m,up=1.5):a,b=A(*a),A(*b);s.bez(a,(a+b)/2+A(0,up,0),b,w*.4,.15,m,k=.4,bul=1.6)
def strand(s,a,P,ln,m,r=1.,dx=0,dz=0,q=0,nm='sd'):
  a=A(*a);w=sin(P.t+q)*1.4;s.g(nm);s.bez(a,a+A(dx*.5+w*.4,-ln*.5,dz*.5),a+A(dx+w,-ln,dz),r,r*.35,m,k=.5)
def strip(s,a,P,ln,w,m,dz=1.,q=0,nm='sp'):
  a=A(*a);f=sin(P.t+q)*1.2;s.g(nm);b=a+A(f,-ln,dz);s.tri(a+A(-w,0,0),a+A(w,0,0),b+A(-w,0,0),m,th=.35,**CL);s.tri(a+A(w,0,0),b+A(-w,0,0),b+A(w,-1.2,0),m,th=.35,**CL)
# 羽 (x=-1,1 root) 種類で形が変わる
def wing(s,x,root,kind,m,m2=None,f=0.,L_=16,sp=1.,nm='wg'):
  m2=m2 if m2 is not None else m;s.g(nm+str(x));a=A(*root);fw=(.45 if x<0 else 0)*sp;u=lambda r,h,z:a+A(x*r*sp*cos(f*.8),h+r*sin(f),z+fw*r)
  if kind=='moth':s.bez(u(0,0,0),u(L_*.5,L_*.3,-1),u(L_,L_*.35,-3),1.4,1.2,m,bul=3.2);s.bez(u(0,-1,-1),u(L_*.4,-L_*.25,-3),u(L_*.65,-L_*.5,-5),1.2,1.,m,bul=2.6);s.g(nm+'e%d'%x);s.el(u(L_*.72,L_*.3,-1.2),(L_*.13,L_*.13,.9),m2);s.el(u(L_*.72,L_*.3,-.5),(L_*.06,L_*.07,.8),s.mat(0x181020))
  elif kind=='fly':s.bez(u(0,0,0),u(L_*.6,L_*.35,-2),u(L_,L_*.2,-5),.7,.4,m,bul=2.4);s.bez(u(0,-.5,-1),u(L_*.5,0,-4),u(L_*.75,-L_*.1,-8),.6,.3,m,bul=2.2)
  elif kind=='fin':[s.tri(u(0,0,0),u(L_*q,L_*.45*(1-q*.6),-1-i*2),u(L_*.8*q,-L_*.1-i*2.6,-3-i*2),(m,m2)[i%2],th=.35) for i,q in enumerate((1,.82,.6))]
  elif kind=='blade':[s.cone(u(1,i*-1.2,-i),u(L_*(1-.17*i),L_*.35-i*3.4,-3-i*2.2),1.1,.12,(m,m2)[i%2]) for i in range(5)]
  elif kind=='feath':
    w=u(L_*.55,L_*.28,-1);t=u(L_,L_*.36,-3);s.bez(u(0,0,0),u(L_*.3,L_*.25,0),w,2.,1.4,m,k=1,**FE);s.cap(w,t,1.4,.7,m,k=.8,**FE);n=8
    for i in range(n):q=i/(n-1);b=lerp(u(1,0,0),w,min(1,q*1.8)) if q<.55 else lerp(w,t,(q-.55)/.45);ln=L_*(.4+.45*q);s.bez(b,b+A(x*ln*.2*q,-ln*.35,-ln*.45),b+A(x*ln*.62*q,-ln*(.55-.25*q)+sin(f)*ln*.3*q,-ln*.72),1.3,.35,m2,k=.3,bul=.5)
  elif kind=='page':[s.tri(u(0,0,-i),u(L_*(1-.12*i),L_*(.5-.24*i),-2-i*1.6),u(L_*(.85-.1*i),-L_*(.05+.18*i),-3-i*1.6),(m,m2)[i%2],th=.3) for i in range(4)]
  elif kind=='leaf':[leaf(s,u(0,0,0),u(L_*q,L_*h,-3-i),L_*.2,(m,m2)[i%2]) for i,(q,h) in enumerate(((1,.45),(.95,.05),(.7,-.35)))]
  elif kind=='skin':
    w=u(L_*.5,L_*.42,-1);T=[u(L_,L_*.2,-5),u(L_*.8,-L_*.2,-6),u(L_*.42,-L_*.32,-5)];s.cap(u(0,0,0),w,1.2,.8,m2,k=.4);[s.cap(w,t,.6,.18,m2,k=.2) for t in T];s.tri(w,T[0],T[1],m,th=.3);s.tri(w,T[1],T[2],m,th=.3);s.tri(w,T[2],u(0,-1,-2),m,th=.3)
  elif kind=='glass':[cry(s,u(1+i,i*-1.4,-i),L_*(1-.16*i),1.6,(m,m2)[i%2],(x*cos(f)*sp,.6-i*.35+sin(f),-.35+fw),nm+str(x)) for i in range(4)]
flap=lambda P,a=.6,b=.2:b+a*sin(P.t*1+.8)+P.w*.7-P.a*.6-P.h*.4
# ================= 目・口 =================
def eyes(s,x,y,z,r,col=0xffd040,kind='glow',dx=.35,n=(-1,1)):
  dk=s.mat(0x140c16,spec=0)
  for q in n:
    c=A(q*x,y,z);l=n_((q*dx,0,1))
    if kind=='glow':s.el(c-l*r*.2,(r*1.35,r*1.2,r),dk);s.el(c+l*r*.45,(r*.95,r*.8,r*.8),s.glow(col))
    elif kind=='slit':s.eye(c,r,col,l,glow=0,slit=True,white=0xf8f0b0)
    elif kind=='big':s.eye(c,r,col,l,glow=0)
    elif kind=='dot':s.el(c,(r,r*1.15,r*.8),s.mat(0x1c1420,spec=1,gloss=40));s.el(c+l*r*.7+A(-r*.25,r*.4,0),r*.28,s.glow(0xffffff))
    elif kind=='mad':s.el(c,(r*1.4,r*.8,r),dk,R=rz(q*.45));s.el(c+l*r*.5,(r*1.1,r*.45,r*.7),s.glow(col),R=rz(q*.45))
    elif kind=='sad':s.el(c,(r*1.3,r*.9,r),dk,R=rz(-q*.4));s.el(c+l*r*.5,(r*.9,r*.5,r*.7),s.glow(col),R=rz(-q*.4))
    elif kind=='hole':s.el(c,(r,r*1.2,r*1.2),dk,op=1,k=.2)
    elif kind=='x':[s.cap(c+A(-r,-r*u,0),c+A(r,r*u,0),r*.25,r*.25,dk) for u in(-1,1)]
def mouth(s,y,z,w,P,n=5,c=0x5a1824,t=0xf6ecd6,h=1.):
  s.g('mo');s.el((0,y,z),(w,h*(.35+P.j*1.5),w*.6),s.mat(c));[(s.cone((u*w*.8,y+h*(.3+P.j*1.1),z+w*.45*(1-u*u*.6)),(u*w*.8,y-h*.35,z+w*.5*(1-u*u*.6)),w*.15,.05,s.mat(t))) for u in np.linspace(-1,1,n)] if n else 0
# ================= 頭 (首の付け根が原点、中心は高さ4、前が+z) =================
def H(s,P,k,m,m2=None,e=0xffd040,**o):
  m2=m2 if m2 is not None else m;bn=s.mat(o.get('bone',0xece0c0),spec=.4);dk=s.mat(0x180e18,spec=0);s.g('hd');j=P.j
  if k=='fish':s.el((0,4,0),(3.6,5,5.4),m,k=1,**SC_);s.el((0,3,4.2),(2.8,3,2.6),m,k=1);s.el((0,2.4,6.6),(2,1.+j*1.4,1.6),dk,op=1,k=.4);s.g('lp');s.tor((0,2.4,6),2.1,.6,m2,R=rx(pi/2));s.tri((0,8,2),(0,12.5,-3),(0,6.6,-5),m2,th=.45);eyes(s,3,5,2.6,1.7,e,o.get('eye','big'),1.4)
  elif k=='angler':s.el((0,4,0),(5.6,5.6,5.6),m,k=1,**WA);s.el((0,2.6,5),(4.8,2+j*2,3),dk,op=1,k=.5);[s.cone((u*4.4,1-j,4.6-abs(u)),(u*4.5,4.4-j,5.4-abs(u)),.5,.05,bn) for u in np.linspace(-1,1,6)];[s.cone((u*4,5.2+j,4.6-abs(u)),(u*4,2.4+j,5.4-abs(u)),.45,.05,bn) for u in np.linspace(-1,1,5)];eyes(s,3.2,7,3.4,1.1,e,'glow');s.g('lu');q=sin(P.t);s.bez((0,9,1),(0,15,3),(q,12,8),.55,.35,m2);s.el((q,11.4,8.4),1.7,s.glow(e))
  elif k=='boar':s.el((0,4,0),(4.6,4.6,4.6),m,k=1.4,**FU);s.cone((0,3.6,2),(0,2.6,8.4),3.2,2.2,m2,k=1.4,o=.8);[s.el((x*.8,2.8,8.6),(.5,.7,.4),dk) for x in(-1,1)];[s.bez((x*2,1.6,6),(x*4.4,1.4,8),(x*4,5.4,8.6),.9,.1,bn) for x in(-1,1)];eyes(s,2.8,5.4,3,.8,e,'mad');[s.cone((x*3,7.4,-1),(x*5,11,-2),1.6,.15,m) for x in(-1,1)];tuft(s,(0,8,-1),(0,1,-.6),6,1.2,m2,5,.4,'mn')
  elif k=='ram':s.el((0,4,0),(3.8,4.2,4.2),m,k=1.2);s.cone((0,3.6,2),(0,1.4,7.2),3,1.8,m,k=1.4,o=.7);eyes(s,2.7,4.8,3,.9,e,o.get('eye','slit'),.7);[s.tor((x*5.4,4,-.6),3.6,1.5,m2,R=rz(pi/2)@rx(x*.3),disp=RIB,amp=.3,f=.8) for x in(-1,1)];[s.cone((x*7,1.4,1),(x*8.6,3.6,3.4),1.3,.1,m2) for x in(-1,1)]
  elif k=='stag':s.el((0,4,0),(3.4,3.8,4),m,k=1.2);s.cone((0,3.6,2),(0,1.6,8),2.7,1.4,m,k=1.4,o=.6);s.el((0,1.8,8.6),.9,dk);eyes(s,2.4,4.8,2.6,.8,e,o.get('eye','glow'),.8);[s.bez((x*3,5,-1),(x*5.6,6.6,-2),(x*7,5.4,-3),1.2,.2,m) for x in(-1,1)];antler(s,m2,o.get('hs',1.))
  elif k=='toad':s.el((0,3.4,0),(6.6,4,5.4),m,k=1,**WA);s.el((0,1.4,1),(6.2,2.6,5),m2,k=.6);s.el((0,2.2,4),(5.6,.4+j*2,3.4),dk,op=1,k=.3);[s.el((x*3.6,6.6,1.4),2.1,m,k=.8) for x in(-1,1)];eyes(s,3.8,7,2.4,1.5,e,o.get('eye','slit'),.5)
  elif k=='croc':s.el((0,4,-1),(4,3.6,4),m,k=1.2,**SC_);s.box((0,4,6),(2.6,1.2,5.4),m,o=.9,k=1.2);s.push((0,2.6,0),rx(j*.55));s.box((0,-.4,6),(2.5,.9,5),m2,o=.7);[s.cone((x*2.2,.2,z),(x*2.2,1.7,z),.4,.05,bn) for x in(-1,1) for z in(3,6,9)];s.pop();[s.cone((x*2.5,3,z),(x*2.6,1.2,z),.45,.05,bn) for x in(-1,1) for z in(4,7,10)];eyes(s,2.2,6.8,1.4,1.1,e,'slit',.7);[s.cone((0,7,-1-i*2),(0,9.4,-2.4-i*2),1,.1,m2) for i in range(3)]
  elif k=='heron':s.el((0,4,0),(2.7,2.8,3.2),m,k=1,**FE);s.cone((0,4,2),(0,2.8,13),1.5,.12,m2,o=.1);s.cone((0,3.2,2),(0,1.6-j*2,11),1.1,.1,m2,o=.1);eyes(s,2,4.8,1.7,.85,e,'big',1.);[s.bez((x*.6,6,-1),(x*1.4,8,-5),(x*2,5.6,-10),.7,.1,o.get('cr',m)) for x in(-1,0,1)]
  elif k=='vult':s.el((0,4.4,0),(2.8,3,3.3),m,k=1);s.bez((0,4.6,2.2),(0,5.4,6.4),(0,1.4,7),1.6,.12,m2);s.tor((0,.4,-.6),3.8,2,o.get('ruff',bn),disp=FUR,amp=.9,f=.7);eyes(s,2,5.2,2,.8,e,'mad')
  elif k=='owl':s.el((0,4.6,0),(5.4,5,4.8),m,k=1,**FE);[s.el((x*2.4,4.8,3.4),(2.7,2.9,1.5),m2) for x in(-1,1)];eyes(s,2.4,4.8,4.8,1.6,e,'big',.25);s.cone((0,4.2,5),(0,1.8,6.2),.9,.1,s.mat(0xd89030));[s.cone((x*3.4,8,1),(x*5.6,12.4,-1),1.5,.1,m) for x in(-1,1)]
  elif k=='rhino':s.el((0,4,0),(4.6,4.4,4.8),m,k=1.2,**(o.get('D') or PL));s.cone((0,3.4,2),(0,2.2,8.2),3.4,2.7,m,k=1.4,o=.9);s.bez((0,4,8),(0,7,10.4),(0,13,9.6),1.7,.1,m2);s.cone((0,6,4.8),(0,9.6,5),1.1,.1,m2);eyes(s,3.2,4.6,3.4,.75,e,'mad');[s.cone((x*3.4,7,-1.4),(x*5,10.6,-2),1.3,.3,m) for x in(-1,1)]
  elif k=='eleph':s.el((0,5,0),(4.8,5,4.8),m,k=1.2,**(o.get('D') or {}));q=sin(P.t)*1.5;s.bez((0,4,4),(q,-2,10),(q,-9+9*P.w+5*P.a,7+7*P.a),2.4,1.,m,k=1.2,disp=RIB,amp=.3,f=.7);[s.bez((x*2.4,2.6,4),(x*4,-1,8),(x*3.2,2,12),.9,.1,bn) for x in(-1,1)];[s.el((x*7,5,-1),(3.4,5,.8),m2,R=ry(-x*.5)) for x in(-1,1)];eyes(s,3,6,3.6,.8,e,o.get('eye','glow'))
  elif k=='mantis':s.el((0,3.4,1),(2,3.4,2),m,k=1.4);[s.el((x*2.8,6,1),(1.9,2.3,2),m2) for x in(-1,1)];s.el((0,5.6,0),(3,2,2),m,k=1);eyes(s,3.1,6.2,2.7,.7,e,'glow',.6);[s.bez((x*.8,7.4,1),(x*2.4,12,4),(x*5,13+sin(P.t),1),.3,.12,m) for x in(-1,1)];[s.cone((x*.8,.8,2.4),(x*.3,-1.4-j,3.4),.5,.08,bn) for x in(-1,1)]
  elif k=='beetle':s.el((0,3.4,0),(4.6,3.6,4),m,k=1);s.bez((0,4.6,3),(0,7,9),(0,13,9),1.4,.7,m2);[s.bez((0,12,9.2),(x*2,14,9.4),(x*3.6,14.6,10.4),.7,.12,m2) for x in(-1,1)];eyes(s,3.4,3.6,2.8,1.,e,'glow',.8);[s.bez((x*1.4,1,3.4),(x*2.6,0,5.6),(x*(.4+j),-.4,6.8),.6,.1,bn) for x in(-1,1)]
  elif k=='stagb':s.el((0,3.4,0),(4.6,3.4,4),m,k=1);[(s.bez((x*2,3.6,3),(x*(6+j*3),5,8),(x*(1.4+j*3),5,14),1.2,.12,m2),s.cone((x*(3.6+j*2),4.6,8),(x*(1.4+j*2),4.6,9.4),.7,.08,m2)) for x in(-1,1)];eyes(s,3.6,3.8,2.4,.9,e,'glow',.8)
  elif k=='moth':s.el((0,4,0),(3.8,3.8,3.6),m,k=1,**FU);[s.el((x*2.6,4.2,2),(1.7,2.2,1.7),s.mat(o.get('ec',0x2a1c30),spec=1.2,gloss=40)) for x in(-1,1)];eyes(s,2.9,4.6,3.6,.45,e,'glow');[(s.bez((x*1,7,1),(x*3.4,12,2),(x*7,12.4+sin(P.t)*.6,1),.45,.12,m2),[s.cap((x*(1.6+i*1.1),8.4+i*1.0,1.6),(x*(1.4+i*1.2),10.4+i*.9,2.4),.22,.12,m2) for i in range(5)]) for x in(-1,1)]
  elif k=='ant':s.el((0,4,0),(3.6,3.8,4.2),m,k=1);eyes(s,2.8,5,2,1.1,e,'glow',.9);[(s.bez((x*1.4,1.6,3.4),(x*(3.4+j*2),.4,6),(x*(.4+j),-.2,7.4),.8,.1,m2),s.cap((x*1.2,6.8,1.6),(x*3.4,10.4,2.4),.35,.3,m),s.cap((x*3.4,10.4,2.4),(x*4.6,9,6),.3,.18,m)) for x in(-1,1)]
  elif k=='snail':[(s.bez((x*1.6,2,0),(x*3,7,1),(x*3.6+sin(P.t+x)*.5,11,2.4),.9,.7,m,k=.8)) for x in(-1,1)];s.el((0,2,0),(3,2.8,3.4),m,k=1.4);eyes(s,3.6,11.6,2.8,1.5,e,'big');[s.cap((x*1.4,.8,2.4),(x*2.2,-.4,5),.5,.3,m) for x in(-1,1)]
  elif k=='seal':s.el((0,4,0),(4.6,4.2,4.8),m,k=1.2);[s.el((x*1.3,2.8,4.4),(1.8,1.5,1.7),m2,k=.5) for x in(-1,1)];s.el((0,4,5.6),(.9,.7,.7),dk);eyes(s,2.2,5.2,3.8,1.,e,'dot');[s.cap((x*2,2.8,5),(x*6,2.4+i,4.6),.14,.08,bn) for x in(-1,1) for i in(-1,0,1)];[s.cone((x*1.4,1.8,5),(x*1.6,-3.4,5.6),.7,.08,bn) for x in(-1,1)] if o.get('tusk') else 0
  elif k=='ape':s.el((0,4.4,0),(4.8,4.8,4.4),m,k=1.2,**FU);s.el((0,3.6,2.8),(3.5,3.4,2.4),m2,k=.8);s.el((0,2,4),(2.6,1.9,1.9),m2,k=1);s.cap((-2.6,5.8,3.8),(2.6,5.8,3.8),.9,.9,m2,k=.6);eyes(s,1.5,4.8,4.3,.6,e,'glow');s.el((0,1.4,5.4),(1.9,.3+j,1),dk);[s.el((x*4.9,4.4,0),(1,1.6,1.4),m2) for x in(-1,1)]
  elif k=='mask':mask(s,P,m,m2,e,o.get('st',0),bn)
  elif k=='bell':g=m;s.cone((0,1,0),(0,8,0),5.6,2.6,g,o=1.2,k=.8);s.tor((0,1,0),5.5,.8,m2);s.el((0,8,0),(2.6,1.8,2.6),g,k=.8);s.tor((0,10.6,0),1.4,.5,m2,R=rx(pi/2));s.el((sin(P.t)*1.6,-.6,1),1.6,m2);eyes(s,1.9,4.6,4,1.,e,o.get('eye','mad'))
  elif k=='lock':s.box((0,3.6,0),(4.6,4.2,2.6),m,o=1);s.bez((-3,7.4,0),(0,16,0),(3,7.4,0),1,1,m2);s.g('kh');s.el((0,4.6,2.6),(1.5,1.5,.8),s.glow(e));s.cone((0,4.4,2.7),(0,.8,2.7),.7,1.3,s.glow(e));[s.el((x*3.6,y,2.6),.5,m2) for x in(-1,1) for y in(.8,6.4)]
  elif k=='candle':w=m;s.cone((0,0,0),(0,8,0),3.6,3.2,w,o=.8,**NO);[s.bez((sin(a)*3,7.4,cos(a)*3),(sin(a)*3.9,5,cos(a)*3.9),(sin(a)*3.8,2+i%3,cos(a)*3.8),.9,.7,w,k=.5) for i,(a,_,_) in enumerate(ring(6,1,.5))];eyes(s,1.6,4.4,3.1,.9,e,o.get('eye','sad'));s.cap((0,8,0),(0,9.4,0),.25,.25,dk);fire(s,(0,10.2,0),1.9,P,h=2.6,nm='cf',c1=o.get('fc',0xff9030))
  elif k=='bskull':s.el((0,4.6,0),(3.4,3.4,3.8),bn,k=1);s.bez((0,4.4,2.4),(0,4.6,8),(0,1.4,12),1.9,.12,bn,k=.8);s.bez((0,2.4,1.6),(0,1.4-j,6),(0,.4-j*1.6,9.4),1,.12,bn);eyes(s,2.1,4.8,2,1.3,e,'hole');[s.el((x*2,4.8,1.8),.6,s.glow(e)) for x in(-1,1)]
  elif k=='dskull':s.el((0,5,0),(3.2,3.4,3.6),bn,k=1);s.cone((0,4.4,2),(0,1.4,8.4),2.4,1.3,bn,k=1,o=.6);[s.el((x*.6,1.8,8.6),(.4,.8,.5),dk,op=1) for x in(-1,1)];eyes(s,2,5,2.4,1.2,e,'hole');[s.el((x*1.9,5,2.2),.6,s.glow(e)) for x in(-1,1)];antler(s,m2,o.get('hs',1.))
  elif k=='diver':s.el((0,4.4,0),5.2,m,k=.6);s.tor((0,-.2,0),4.8,1,m2);[(s.tor(c,2.1,.6,m2,R=R),s.el(c,(1.9,1.9,1.9),s.mat(o.get('gl',0x204050),spec=1.4,gloss=50))) for c,R in(((0,4.8,4.8),rx(pi/2)),((4.9,4.8,0),rz(pi/2)),((-4.9,4.8,0),rz(pi/2)))];s.el((0,4.8,6),(.9,.9,.6),s.glow(e));s.cone((0,9,0),(0,11,0),1.4,1.6,m2);[s.el((sin(a)*4.8,-.2,cos(a)*4.8),.5,m2) for a,_,_ in ring(8)]
  elif k=='plague':s.el((0,4.2,0),(4,4.4,4),m,k=1);s.bez((0,4,3),(0,3.8,8),(0,-.6,12.4),2.1,.25,m,k=1);[(s.tor((x*1.9,5.2,3.4),1.2,.45,m2,R=ry(x*.4)@rx(pi/2)),s.el((x*1.9,5.2,3.3),(1.1,1.1,.6),s.glow(e))) for x in(-1,1)];s.g('ht');h=o.get('hat',dk);s.cone((0,7.6,0),(0,8.4,0),7.6,7.4,h,o=.3);s.cone((0,8,0),(0,13,0),4.2,3.6,h,o=.6);s.tor((0,8.8,0),4.2,.6,m2)
  elif k=='kabuto':s.el((0,3.6,0),(3.8,4,3.8),dk);s.el((0,6,-.4),(5.2,4,5.4),m);s.el((0,3,3),(6,3.4,6),m,op=1);[s.tor((0,3.6-i*1.7,-1),5.4+i*.7,.9,(m,m2)[i%2],fl=1.4) for i in range(3)];s.el((0,0,4),(4.6,5,4),m,op=1) if 0 else 0;s.g('cr');[s.bez((x*1.4,7.6,3.4),(x*6,10,3.6),(x*6.8,16,1.4),1.1,.12,m2,bul=.4) for x in(-1,1)];s.el((0,7.6,4.6),1.3,m2);s.g('mp');s.el((0,1.6,3),(3,2.2,1.6),m2);eyes(s,1.6,4,3.4,.8,e,'mad')
  elif k=='flower':
    n=o.get('n',9);[s.bez((sin(a)*2.4,4+cos(a)*2.4,.6),(sin(a)*6,4+cos(a)*6,2),(sin(a)*(9+i%2),4+cos(a)*(9+i%2),-.6),1.6,.4,(m,m2)[i%2] if o.get('two') else m,k=.4,bul=.8) for i,(a,_,_) in enumerate(ring(n))];s.g('fc');s.el((0,4,.8),(3.8,3.8,2.4),o.get('c',m2),**WA);eyes(s,1.4,4.8,3.,.75,e,o.get('eye','glow'));s.el((0,2.8,3),(1.6,.35+j*1.1,.8),dk)
  elif k=='clock':s.cone((0,4.6,-1.6),(0,4.6,1.6),1,1,m) if 0 else s.el((0,4.6,0),(5.6,5.6,2.4),m);s.tor((0,4.6,1.4),5.3,.8,m2,R=rx(pi/2));s.el((0,4.6,1.4),(4.8,4.8,1.6),s.mat(0xf4ead0));[s.box((sin(a)*3.9,4.6+cos(a)*3.9,2.9),(.22,.7,.2),dk,R=rz(-a),o=.05) for a,_,_ in ring(12)];s.cap((0,4.6,3.2),(sin(P.t)*3,4.6+cos(P.t)*3,3.2),.32,.2,dk);s.cap((0,4.6,3.2),(1.5,5.6,3.2),.4,.3,dk);eyes(s,1.7,5.4,2.9,.55,e,'glow');[s.el((x*3.4,10,0),(1.8,1.6,1.8),m2) for x in(-1,1)]
  elif k=='book':c,pg=m,s.mat(0xf0e4c4,pat=LINES,pf=.8,pa=.5,pc=0xa08c68);[(s.push((0,4.4+y*(1.4+j*1.4),-1),rx(-y*(.08+j*.35))),s.box((0,y*.2,2),(5,1.1,4.4),pg,o=.2),s.box((0,y*1.4,1.8),(5.6,.5,5),c,o=.3),s.pop()) for y in(-1,1)];s.cap((-5.4,4.4,-3.6),(5.4,4.4,-3.6),1.4,1.4,c);eyes(s,2.4,8.4,3.6,1.1,e,'mad') if 0 else [(s.el((x*2.4,7.9+j*1.4,4.6),(1.4,.9,1),dk),s.el((x*2.4,8.2+j*1.4,5.2),(1,.6,.7),s.glow(e))) for x in(-1,1)]
  elif k=='crys':[cry(s,(x,1,z),l,2.3,m,(x*.09,1,z*.09)) for x,z,l in((0,0,13),(-2.4,.6,9),(2.4,.8,10),(0,2.4,7.4),(0,-2.4,9))];s.g('ce');eyes(s,1.4,4.6,3.8,.8,e,'mad')
  elif k=='moon':s.push((0,5,0),ry(-.5));s.tor((0,0,0),4,2,m,R=rx(pi/2));s.el((3.4,1.6,0),(4.4,4.4,4),m,op=1,k=.3);s.pop();eyes(s,1.4,5.4,2.6,.7,e,'sad')
  elif k=='sun':s.el((0,4.6,0),(4.4,4.4,2.8),m);[s.cone((sin(a)*4,4.6+cos(a)*4,0),(sin(a)*(7.4+1.4*(i%2)),4.6+cos(a)*(7.4+1.4*(i%2)),0),1.5,.12,m2) for i,(a,_,_) in enumerate(ring(12))];eyes(s,1.6,5.4,2.6,.8,e,o.get('eye','mad'));mouth(s,2.8,2.4,1.6,P,0)
  elif k=='star':[s.cone((0,4.6,0),(sin(a)*8,4.6+cos(a)*8,0),3.6,.5,m,k=1) for a,_,_ in ring(5)];s.el((0,4.6,0),(3.6,3.6,2.4),m,k=1);eyes(s,1.4,5.2,2.3,.8,e,o.get('eye','dot'))
  elif k=='cube':s.box((0,4.4,0),(4.4,4.4,4.4),m,o=.9);D_=[(-1,-1),(1,1),(0,0),(-1,1),(1,-1)];[s.el((4.5,4.4+a*2.2,b*2.2),(.5,.9,.9),m2) for a,b in D_[:3]];[s.el((a*2.2,8.9,b*2.2),(.9,.5,.9),m2) for a,b in D_];eyes(s,1.9,5.2,4.4,1.1,e,o.get('eye','glow'));mouth(s,2.2,4.2,1.8,P,3)
  elif k=='pump':[s.el((sin(a)*2.4,4,cos(a)*2.4),(3,4,3),m,k=.4) for a,_,_ in ring(8)];s.g('st');s.bez((0,7,0),(0,9.6,0),(2,10.6,-1),1,.6,m2);s.g('fc');[s.cone((x*1.9,5.8,4.6),(x*1.9,3.8,5.2),.12,1.2,s.glow(e)) for x in(-1,1)];[s.box((u*1.3,2.2-abs(u)*-.4,5.1-abs(u)*.3),(.55,.6+j*.5,.4),s.glow(e),o=.1) for u in(-2,-1,0,1,2)]
  elif k=='drill':s.cone((0,4,-3),(0,4,2),4.6,4.6,m2,o=.8);s.cone((0,4,2),(0,4,13),4.2,.15,m,disp=RIB,amp=.6,f=.55);[s.tor((0,4,3+i*2.4),3.8-i*.9,.5,m,R=rx(pi/2+.25)) for i in range(4)];eyes(s,2.6,8,-.4,1.1,e,'glow')
  elif k=='jug':s.el((0,4.4,0),(4.4,4.6,4.4),m,k=.8,**(o.get('D') or {}));s.cone((0,8,0),(0,11,0),2,2.8,m,k=.6);s.tor((0,11,0),2.7,.6,m2);[s.bez((x*2,10,0),(x*6.4,9.6,0),(x*4.2,4.6,0),.7,.7,m2) for x in(-1,1)];eyes(s,1.7,4.8,3.9,1.,e,o.get('eye','hole') if o.get('eye')!='hole' else 'hole');[s.el((x*1.7,4.8,3.6),.6,s.glow(e)) for x in(-1,1)] if o.get('eye','hole')=='hole' else 0
  elif k=='cyc':s.el((0,4.4,0),(4.6,5,4.6),m,k=1.2,**(o.get('D') or {}));s.eye((0,5.2,3.6),2.5,e,(0,0,1),glow=0,slit=o.get('slit',False));s.cap((-3,8,3.4),(3,8,3.4),1.1,1.1,m,k=.8);mouth(s,1.2,3.6,2.4,P,o.get('t',4))
  elif k=='hood':s.el((0,4.4,-.6),(5,5.4,5),m,k=1.4,**CL);s.el((0,3.8,4),(3.2,3.9,3.6),m,op=1,k=.5);s.g('in');s.el((0,4,1),(3.4,4,2.6),dk);eyes(s,1.3,4.6,3.5,.75,e,o.get('eye','glow'));s.g('hd');s.bez((0,8,-1),(0,12+o.get('pk',0),-3),(0,9+o.get('pk',0),-7),2.6,.4,m,k=2)
  elif k=='bird':s.el((0,4,0),(3.6,3.6,3.8),m,k=1,**FE);s.bez((0,4.2,2.6),(0,4.6,6),(0,1.6,7.4),1.6,.15,m2);eyes(s,2.4,5,2.2,.9,e,o.get('eye','glow'));[s.bez((0,6.6-i*.4,-i),(0,10-i*.6,-2-i*1.6),(sin(i)*.8,10-i*1.6,-5-i*2),.9,.1,o.get('cr',m),k=.3) for i in range(o.get('nc',4))]
  elif k=='tort':s.el((0,3.4,1),(3.6,3.2,4.6),m,k=1.2,**(o.get('D') or WA));s.cone((0,3,4),(0,1.6,7.2),2.2,.5,m2,k=.6);eyes(s,2.5,4.6,3.4,.8,e,o.get('eye','glow'),.7);s.push((0,1.6,2),rx(j*.5));s.el((0,-.3,2),(2.2,.7,2.8),m2);s.pop()
  elif k=='worm':s.el((0,3,0),(5,5,5),m,k=1,**(o.get('D') or RB));q=2.6+j*1.6;s.el((0,3,5),(q,q,4),dk,op=1,k=.5);s.g('in');s.el((0,3,2),(q,q,1),s.mat(0x8a2838));[s.cone((sin(a)*q,3+cos(a)*q,4.4),(sin(a)*q*.4,3+cos(a)*q*.4,6),.7,.06,bn) for a,_,_ in ring(o.get('n',8))]
  elif k=='skelfish':s.el((0,4,0),(2.4,3.6,4.4),bn,k=1);s.push((0,2.4,1),rx(j*.5));s.el((0,-.6,3),(1.9,.8,3.4),bn);s.pop();[s.cone((x*1.4,3,3+i*1.3),(x*1.4,1.4,3.2+i*1.3),.35,.05,bn) for x in(-1,1) for i in range(3)];eyes(s,2,4.8,1.6,1.1,e,'hole');[s.el((x*1.7,4.8,1.6),.55,s.glow(e)) for x in(-1,1)]
  elif k=='horse':s.el((0,4.4,0),(3.2,4,3.8),m,k=1.2);s.cone((0,4,1.6),(0,.2,8.4),2.7,1.7,m,k=1.4,o=.8);[s.cone((x*1.8,7.4,-.6),(x*2.6,11,-.6),1.1,.1,m) for x in(-1,1)];eyes(s,2.4,5,2.2,.8,e,o.get('eye','glow'),.8);[s.el((x*1,.4,9.4),.4,dk) for x in(-1,1)];s.g('mn');[s.bez((0,8-i*2,-1.6-i*.8),(1.4,8.6-i*2,-4-i),(2.6,5-i*2,-5-i),1.4,.2,m2,k=.5) for i in range(4)]
  elif k=='face':human(s,P,m,e,**{q:v for q,v in o.items() if q in('fem','shut','brow','mo')})
  elif k=='drag':s.el((0,4,0),(3.6,3.3,4.2),m,k=1.2,**SC_);s.bez((0,4,2.4),(0,4.4,6),(0,3,9.4),2.7,1.7,m,k=1.2);s.push((0,2,1.4),rx(.06+j*.65));s.bez((0,-.4,0),(0,-.8,4),(0,0,7),1.8,1,m2,k=.5);[s.cone((x*.9,.2,6),(x*.9,1.8,6.2),.4,.05,bn) for x in(-1,1)];s.pop();[s.cone((x*1.4,2.8,8.6-i*1.8),(x*1.4,1.2,8.8-i*1.8),.45,.05,bn) for x in(-1,1) for i in range(3)];eyes(s,2.1,5.2,3.1,.95,e,'slit' if o.get('slit') else 'mad',.6)
def antler(s,m,k=1.,y=7):
  for x in(-1,1):s.g('at%d'%x);s.bez((x*1.6,y,-.6),(x*7*k,y+3*k,-3),(x*7.4*k,y+12*k,-1),1.,.3,m);[s.bez((x*(3.4+i*1.5)*k,y+(1.8+i*2.6)*k,-1.6),(x*(4+i*1.6)*k,y+(4+i*2.4)*k,1),(x*(4.4+i*1.4)*k,y+(6.4+i*2.6)*k,1.6),.65,.1,m) for i in range(3)]
def horn(s,m,kind='up',k=1.,y=7,x0=2.6,z=0):
  for x in(-1,1):
    s.g('ho%d'%x);b=A(x*x0,y,z);D=dict(disp=RIB,amp=.22,f=.7)
    if kind=='up':s.bez(b,b+A(x*3,3,0)*k,b+A(x*2,9,-1)*k,1.2*k,.1,m,**D)
    elif kind=='bull':s.bez(b,b+A(x*7,0,1)*k,b+A(x*7.4,7,2)*k,1.6*k,.1,m,**D)
    elif kind=='back':s.bez(b,b+A(x*1.5,4,-3)*k,b+A(x*3,3,-10)*k,1.3*k,.1,m,**D)
    elif kind=='down':s.bez(b,b+A(x*6,2,0)*k,b+A(x*6,-7,3)*k,1.5*k,.1,m,**D)
    elif kind=='curl':s.tor(b+A(x*2.6,-1,-1)*k,2.8*k,1.1*k,m,R=rz(pi/2)@rx(x*.3),**D);s.cone(b+A(x*4,-3.4,1)*k,b+A(x*5.4,-1.4,3)*k,1*k,.1,m)
    elif kind=='spiral':[s.tor(b+A(x*(.6+i*.7),i*1.9,-i*.3)*k,(1.5-i*.22)*k,.6*k,m) for i in range(5)];s.cone(b+A(x*3.4,8.4,-1.4)*k,b+A(x*4.4,13,-2)*k,.8*k,.1,m)
def mask(s,P,m,m2,e,st,bn):
  dk=s.mat(0x140c14,spec=0);j=P.j
  if st==0:s.el((0,4.4,1.4),(4.2,5.6,2),m);eyes(s,1.7,5.4,3.2,.9,e,'mad');s.bez((-2,2,3.1),(0,.4-j,3.8),(2,2,3.1),.4,.4,dk);s.cap((0,6,3.4),(0,3.4,3.9),.6,.8,m,k=.5)       # 笑い面
  elif st==1:s.el((0,4.4,1.4),(3.6,6.6,1.8),m);[s.el((x*1.6,6,3),(.7,1.6,.6),s.glow(e)) for x in(-1,1)];s.el((0,1.6,3),(.8,1.4+j,.6),dk);[s.cap((x*2.2,8.4,2.4),(x*2.2,1,2.8),.25,.25,m2) for x in(-1,1)]  # 泣き面
  elif st==2:s.cone((0,4.4,0),(0,4.4,2.4),5.2,4.6,m,o=.5);[s.tor((x*1.9,5.4,2.8),1.3,.45,m2,R=rx(pi/2)) for x in(-1,1)];eyes(s,1.9,5.4,2.8,.7,e,'glow');s.box((0,2,2.8),(2.4,.8+j*.5,.5),dk,o=.2);[s.box((u,2,3.2),(.35,.7+j*.4,.3),bn,o=.1) for u in(-1.6,-.6,.4,1.4)];[s.cone((sin(a)*4.6,4.4+cos(a)*4.6,1),(sin(a)*8,4.4+cos(a)*8,0),1.1,.2,m2) for a,_,_ in ring(9,1,0,2.2)]  # 羽根の祭り面
  elif st==3:s.cone((0,-2,1.8),(0,9,1.8),1.2,4.6,m,o=.6);s.box((0,4,3.6),(.5,4.6,.5),m2,o=.2);eyes(s,2,5.6,3,.9,e,'mad');[s.cone((x*3,8,1.6),(x*5.4,13.4,0),1.2,.1,m2) for x in(-1,1)]  # 盾の面
  elif st==4:s.el((0,4.4,1),(5,5,2.4),m);s.eye((0,5,2.4),2.4,e,(0,0,1),glow=0);[s.cap((sin(a)*3.6,5+cos(a)*3.6,3),(sin(a)*4.8,5+cos(a)*4.8,2.6),.3,.2,m2) for a,_,_ in ring(10)]  # 一つ目の面
def human(s,P,sk,iris=0x4a80d0,fem=0,shut=0,brow=0x3a2a28,mo=1):
  dk=s.mat(0x181018,spec=0);s.g('hd');s.el((0,5,0),(4.2,4.6,4.4),sk,k=1);s.el((0,2.4,1.2),(2.9,2.6,3),sk,k=1.8);s.el((0,1,2.3),(1.3,1,1.4),sk,k=1.1);s.el((0,3.4,4.3),(.5,.75,.6),sk,k=.5)
  for x in(-1,1):
    s.el((x*4.1,4,-.2),(.6,1.2,.9),sk,k=.4)
    if shut:s.bez((x*.95,4.3,4.1),(x*1.8,3.9,4),(x*2.7,4.4,3.3),.22,.2,dk)
    else:s.el((x*1.8,4.2,3.55),(1.05,1.1 if fem else .8,.7),s.mat(0xf6f2ec));s.el((x*1.75,4.15,4.),(.72,.95 if fem else .7,.42),s.mat(iris));s.el((x*1.75,4.1,4.28),(.35,.5,.22),dk);s.cap((x*.9,5.1,4.15),(x*2.8,5,3.3),.27,.3,dk)
    s.cap((x*.8,6.1,4.1),(x*2.8,6.4,3.2),.24,.2,s.mat(brow))
  if mo:s.el((0,1.8,3.7),(.8,.14+P.j*.7,.35),s.mat(0x7a2430))
def hairs(s,P,m,ln=8,n=9,wide=1.,front=5,wild=0):
  s.g('ha');s.el((0,6.6,-.7),(4.7,4.1,4.8),m,k=1);[s.bez((sin(a)*4.2,6.4,cos(a)*4.2),(sin(a)*5.6*wide,6.4-ln*.45+wild*3,cos(a)*5.4),(sin(a)*(5+wild*2)*wide+sin(P.t+i)*.5,6.4-ln*(1-.12*(i%2)),cos(a)*5-1),1.6,.25,m,k=.7) for i,(a,_,_) in enumerate(ring(n,1,pi,pi*.68))]
  for i in range(front):x=(i-(front-1)/2)*1.6;s.bez((x*.7,9.6,2),(x*1.05,8.4,5),(x*1.2,5.2-.5*(i%2),4.6-abs(x)*.25),1.2,.15,m,k=.4)
def cap_(s,k,m,m2,y=8):
  'かぶりもの'
  s.g('cp')
  if k=='crown':s.cone((0,y,0),(0,y+1.8,0),3.6,3.9,m,o=.2);[(s.cone((sin(a)*3.7,y+1.2,cos(a)*3.7),(sin(a)*4.6,y+6,cos(a)*4.6),.95,.1,m),s.el((sin(a)*4.6,y+6.2,cos(a)*4.6),.5,m2)) for a,_,_ in ring(6)]
  elif k=='cone':s.cone((0,y,0),(0,y+13,-2),4.4,.2,m,**CL);s.tor((0,y+.4,0),4.4,.8,m2);s.el((0,y+13,-2),1.2,m2)
  elif k=='wide':s.cone((0,y+3.4,0),(0,y-.6,0),.6,10,m,o=.3,**dict(RB,amp=.2));s.el((0,y+3.6,0),1,m2)
  elif k=='top':s.cone((0,y,0),(0,y+.6,0),6.4,6.2,m,o=.25);s.cone((0,y,0),(0,y+8,0),4,4.6,m,o=.4);s.tor((0,y+1.4,0),4,.7,m2)
  elif k=='turb':[s.tor((0,y-1+i*1.5,0),4.4-i*.8,1.5,m,R=rx(.2*(-1)**i)) for i in range(4)];s.el((0,y+1.6,4.4),1.2,m2);s.bez((0,y+2,4.4),(0,y+7,4),(0,y+9,1),.9,.2,m2)
  elif k=='mitre':s.el((0,y+4,0),(4.4,7,2.4),m);s.box((0,y+4,2.2),(.6,5,.4),m2,o=.15);s.box((0,y+4.6,2.2),(2.4,.6,.4),m2,o=.15);s.tor((0,y-.4,0),4.4,.7,m2)
  elif k=='jest':[(s.bez((x*2,y,0),(x*7,y+7,z),(x*10,y+1,z*2),2.8,.7,(m,m2)[i%2],k=.6),s.el((x*10.2,y,z*2),1.2,s.metal(GOLD))) for i,(x,z) in enumerate(((-1,1),(1,1),(.2,-3)))]
  elif k=='halo':s.tor((0,y+5,0),4.6,.55,s.glow(0xffe890),R=rx(.15))
  elif k=='ears':[(s.cone((x*3,y-.6,0),(x*5,y+6,-1),2,.2,m),s.cone((x*3.1,y-.2,.8),(x*4.8,y+4.6,0),1.1,.1,m2)) for x in(-1,1)]
  elif k=='long':[(s.bez((x*2,y-.6,-.4),(x*3.4,y+7,-1.6),(x*4.4,y+12,-5),1.6,1.,m,bul=.5)) for x in(-1,1)]
  elif k=='pot':s.cone((0,y-1,0),(0,y+5,0),5,4.4,m,o=.6);s.tor((0,y-1,0),5,.6,m2);s.bez((4,y+3,0),(8,y+4,0),(9,y+2,0),.7,.6,m2)
# ================= 四足 =================
from e3 import Quad
def quad(s,P,**k):return Quad(s,P,**k)
def qbody(q,kind,m,m2=None,D=None,nk=None):
  s=q.s;F,B,c,h=q.F,q.B,q.ch,q.hp;M=(F+B)/2;D=D if D is not None else {};s.g('bd');m2=m2 if m2 is not None else m
  if kind=='bulk':s.el(F+A(0,1,-1),(c*1.05,c*1.15,c*1.1),m,k=3,**D);s.el(B,(h,h,h*1.1),m,k=3,**D);s.cap(F,B,c*.85,h*.85,m,k=3,**D)
  elif kind=='lean':s.el(F,(c*.7,c*1.05,c*.95),m,k=3,**D);s.el(B,(h*.72,h*.9,h),m,k=3,**D);s.cap(F+A(0,1,-2),B+A(0,1.4,1),c*.55,h*.5,m,k=3,**D)
  elif kind=='dome':s.el(M+A(0,c*.55,0),(c*1.25,c*1.2,q.L*.5+c*.9),m,k=1,**(D or PL));s.el(M-A(0,c*.35,0),(c*1.1,c*.5,q.L*.5+c*.7),m2,k=.6)
  elif kind=='box':s.box(M+A(0,1,0),(c*.95,c*.85,q.L*.5+c*.55),m,o=c*.22,**D)
  elif kind=='hump':s.cap(F,B,c*.85,h*.85,m,k=3,**D);s.el(M+A(0,c*.9,-1),(c*.72,c*1.0,q.L*.3),m,k=3,**D);s.el(F,(c*.9,c,c),m,k=3,**D)
  elif kind=='egg':s.el(M+A(0,.6,0),(c*1.1,c*1.05,q.L*.5+c*.8),m,k=1,**D)
  elif kind=='long':[s.el(lerp(F,B,u)+A(0,sin(u*pi)*1.5,0),c*(1-.2*u),m,k=2,**D) for u in np.linspace(0,1,5)]
  s.cap(F+A(0,c*.3,c*.4),q.hc+A(0,2,-1.6),(nk or c*.62)*1.1,(nk or c*.62)*.8,m,k=2.4,**D)
def qlegs(q,kind,m,m2=None,D=None):
  s=q.s;t=q.lt;D=D if D is not None else {};m2=m2 if m2 is not None else m
  for i,(x,fr,hp_,kn,an,f) in enumerate(q.legs):
    s.g('ql%d'%i)
    if kind=='pillar':s.cap(hp_,f+A(0,2,0),t*1.7,t*1.35,m,k=1.6,**D);s.el(f+A(0,1,.4),(t*1.6,1.8,t*1.7),m,k=.8);[s.el(f+A(j*t*.8,.2,t*1.5),(t*.4,.8,.7),m2) for j in(-1,0,1)]
    elif kind=='hoof':s.cap(hp_,kn,t*1.6,t,m,k=1.6,**D);s.cap(kn,an,t*.85,t*.55,m,k=.8);s.cap(an,f+A(0,1,.2),t*.55,t*.6,m,k=.5);s.cone(f+A(0,1.6,.1),f+A(0,-1.1,.5),t*.7,t*1.05,m2)
    elif kind=='paw':s.cap(hp_,kn,t*1.7,t*1.1,m,k=1.6,**D);s.cap(kn,an,t,t*.7,m,k=1,**D);s.cap(an,f,t*.65,t*.65,m,k=.7);s.el(f+A(0,0,1),(t*.95,1.3,t*1.4),m2,k=.6)
    elif kind=='talon':s.cap(hp_,kn,t*1.6,t,m,k=1.4,**D);s.cap(kn,an,t*.9,t*.6,m,k=.8,**D);s.cap(an,f,t*.6,t*.55,m,k=.5);[s.cone(f+A(j*t*.4,.2,.4),f+A(j*t*1.2,-1,t*2.4-abs(j)*.6),t*.42,.08,m2) for j in(-1,0,1)]
    elif kind=='splay':k2=hp_+A(x*t*3.4,1.5,(1 if fr else -1)*1.5);f2=A(f[0]+x*t*2.8,.6+max(0,f[1]-1.2),f[2]);s.cap(hp_,k2,t*1.3,t,m,k=1.2,**D);s.cap(k2,f2,t*.95,t*.7,m,k=.8,**D);[s.cone(f2,f2+A(x*.6+j*1.5,-.4,2.8),t*.45,.1,m2) for j in(-1,0,1)]
    elif kind=='stilt':s.cap(hp_,kn,t*.7,t*.45,m);s.el(kn,t*.75,m2);s.cap(kn,f,t*.42,t*.35,m);s.el(f,(t*.7,.8,t*.8),m2)
    elif kind=='block':s.box(lerp(hp_,f,.35),(t*1.2,q.F[1]*.26,t*1.2),m,o=.6,**D);s.box(lerp(hp_,f,.8),(t*1.4,q.F[1]*.2,t*1.4),m2,o=.6,**D)
    elif kind=='wheel':c=A(hp_[0]+x*t*.8,t*2.2,f[2]);s.cap(hp_,c,t*.7,t*.6,m);s.tor(c,t*1.7,t*.5,m2,R=rz(pi/2));[s.cap(c+A(0,u,v),c-A(0,u,v),t*.2,t*.2,m) for a,u,v in ring(3,t*1.7,q.P.ph or 0)]
def qtail(q,kind,m,m2=None,ln=14,r=2.):
  s,P=q.s,q.P;w=sin(ph(P))*2.4;a=q.B+A(0,q.hp*.4,-q.hp*.85);s.g('ta');m2=m2 if m2 is not None else m;e=a+A(4+w,-3,-ln)
  if kind=='whip':s.bez(a,a+A(-2,-5,-ln*.5),e,r*.7,.2,m,k=1)
  elif kind=='club':s.bez(a,a+A(-2,-5,-ln*.5),e,r,r*.7,m,k=1.4);s.el(e,r*1.7,m2,k=.4);[s.cone(e+n_(v)*r,e+n_(v)*r*2.8,r*.5,.08,m2) for v in((1,.4,0),(-1,.4,0),(0,1,-.3),(0,0,-1))]
  elif kind=='tuft':s.bez(a,a+A(1,-4,-ln*.4),e,.8,.6,m);tuft(s,e,(.2,-.8,-1),6,1.3,m2,5,.4,'tt')
  elif kind=='up':s.bez(a,a+A(0,2,-ln*.7),a+A(w,ln*.8,-ln*.5),r,r*.6,m,k=1.4);s.el(a+A(w,ln*.8,-ln*.5),r*1.3,m2,k=.6)
  elif kind=='fan':[s.bez(a,a+A(x*3,4,-4),a+A(x*7,8-abs(x)*2+w*.3,-8),1.3,.5,(m,m2)[i%2],bul=.7) for i,x in enumerate((-1.6,-.8,0,.8,1.6))]
  elif kind=='fluke':s.bez(a,a+A(0,-1,-ln*.5),e,r*1.2,r*.6,m,k=1.6);[s.tri(e,e+A(x*7,2,-5),e+A(0,0,-4),m2,th=.5) for x in(-1,1)]
  elif kind=='stub':s.el(a+A(0,1,-.6),r*1.2,m2,k=.6)
  return e
def back(q,kind,m,n=6,h=6,r=1.4,m2=None):
  s=q.s;s.g('sp')
  for i in range(n):
    u=i/(n-1) if n>1 else .5;p=lerp(q.F+A(0,q.ch*.85,1),q.B+A(0,q.hp*.8,-1),u);k=.6+.4*sin(pi*(i+.6)/n)
    if kind=='spike':s.cone(p,p+A(0,h*k,-h*.5*k),r,.1,m)
    elif kind=='sail':s.tri(p,p+A(0,h*k,-1),lerp(q.F+A(0,q.ch*.85,1),q.B+A(0,q.hp*.8,-1),min(1,u+1/n)),m,th=.45);s.cap(p,p+A(0,h*k,-1),.4,.15,m2 if m2 is not None else m)
    elif kind=='cry':[cry(s,p+A(x*r*1.6,-.6,0),h*k*(1-.25*abs(x)),r,m,(x*.4,1,-.3),'sp') for x in(-1,0,1)]
    elif kind=='shroom':[(s.cap(p+A(x*2.4,-1,0),p+A(x*2.8,h*k*.6,0),r*.5,r*.4,m2 if m2 is not None else m),s.el(p+A(x*2.8,h*k*.7,0),(r*1.5,r*.9,r*1.5),m)) for x in((-1,1)[i%2],)]
    elif kind=='slab':s.box(p+A(0,h*.2*k,0),(r*1.8,h*.4*k,r*.7),m,o=.3,R=rx(-.3))
    elif kind=='ball':s.el(p,r*(1+k*.5),m,k=.5)
