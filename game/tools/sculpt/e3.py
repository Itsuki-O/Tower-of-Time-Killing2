from rigs import *
from e1 import cog,skel_base
from e2 import flame,horns
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
# ================= 四足 =================
class Quad:
  def __init__(q,s,P,L=17,H=16,ch=6.4,hp=5,w=4.4,lt=2.2,neck=(7,7),stride=6.5,low=0):
    q.s,q.P,q.lt,q.L=s,P,lt,L;q.hs=[];wk=P.ph is not None;ph=P.ph or 0;bob=(cos(2*ph)*.9 if wk else P.br*.3)-P.h*2-P.d*H*.5
    # 溜め=前を低く沈める  攻撃=前へ伸び上がって飛びつく
    fy,fz=H+bob-3.2*P.w+4*P.a,L*.5-1.5*P.w+7*P.a;ry_,rz_=H+bob+1.2*P.w-1.5*P.a,-L*.5-2.5*P.w+3.5*P.a
    q.F,q.B=A(0,fy,fz),A(0,ry_,rz_);q.ch,q.hp=ch,hp;q.legs=[]
    for i,(x,fr) in enumerate(((1,1),(-1,1),(1,0),(-1,0))):
      o=(0,pi,pi,0)[i]+(.5 if not fr else 0);base=q.F if fr else q.B;hpv=base+A(x*w,-ch*.15,0);z0=(L*.5+1 if fr else -L*.5-1.5)
      if wk:f=A(x*w,1.2+max(0,cos(ph+o))*3.4,z0+sin(ph+o)*stride)
      else:f=A(x*w*(1.05+.3*P.w),1.2+(7*P.a if fr else 0),z0+(x*1.4)+(11*P.a if fr else -3*P.a)+(2.5*P.w if fr else 0)-P.h*2)
      an=f+A(0,3.4,-1.6 if fr else -2.4);l=np.linalg.norm(hpv-an);kn=ik(hpv,an,max(H*.46,l*.505),max(H*.46,l*.505),(x*.15,0,-1 if fr else 1));q.legs.append((x,fr,hpv,kn,an,f))
    q.nk=neck;ny=neck[0]-5*P.w-3*P.a-3*P.h-P.d*5+(sin(ph*2)*.6 if wk else P.br*.4);nz=neck[1]+2.5*P.a+1*P.w-1.5*P.h;q.hc=q.F+A(0,ny,nz);q.Rh=ry(.38*(1-.6*P.a))@rx(.12+.1*P.w-.12*P.a+.25*P.h)
  def head(q,k=1):return q.s.push(q.hc,q.Rh,k)
  def body(q,m,belly=None,D=None,kk=3.2,neckr=None,hair=1.):
    s=q.s;D=D if D is not None else FURD;s.g('bd');F,B=q.F,q.B;ch,hp=q.ch,q.hp;s.el(F+A(0,0,-1),(ch*.82,ch,ch*1.05),m,k=kk,**D);s.el(B+A(0,.3,0),(hp*.9,hp*1.02,hp*1.1),m,k=kk,**D);M=(F+B)/2;s.cap(F+A(0,-.5,-2),B+A(0,.2,1),ch*.78,hp*.82,m,k=kk,**D)
    if belly is not None:s.el(M+A(0,-ch*.55,1),(ch*.55,ch*.42,q.L*.5),belly,k=1.5,op=2)
    nr=neckr or ch*.72;s.cap(F+A(0,ch*.3,ch*.3),q.hc+A(0,-1,-1.6),nr*1.1,nr*.78,m,k=kk,**D)
  def legs_(q,m,paw=None,claw=None,kind='paw',D=None,k=1.6):
    s=q.s;t=q.lt;D=D if D is not None else FURD
    for i,(x,fr,h,kn,an,f) in enumerate(q.legs):
      s.g('lg%d'%i);s.cap(h,kn,t*(1.55 if fr else 1.95),t*1.05,m,k=k,**D);s.cap(kn,an,t*.98,t*.62,m,k=k*.7,**{**D,'amp':D.get('amp',0)*.5});s.cap(an,f+A(0,.2,.2),t*.62,t*.62,m if kind=='paw' else(paw or m),k=k*.5)
      if kind=='paw':
        s.el(f+A(0,-.1,1),(t*.85,1.2,t*1.15),paw if paw is not None else m,k=.8)
        for j in(-1,0,1):s.cone(f+A(j*t*.5,-.1,t*1.7),f+A(j*t*.55,-1,t*2.5),.45,.08,claw if claw is not None else s.mat(DARK,spec=.5))
      else:s.cone(f+A(0,1.4,.1),f+A(0,-1.1,.5),t*.68,t*1.0,paw)
  def tail(q,m,ln=13,r=2.2,up=3,bush=1.,D=None,m2=None):
    s=q.s;P=q.P;w=sin(P.t if P.ph is None else P.ph)*2.4;a=q.B+A(0,q.hp*.5,-q.hp*.8);e=a+A(w,up-4*P.h,-ln);s.g('tail');s.bez(a,a+A(w*.3,up*.9-2,-ln*.5),e,r*.7,r*.35,m,k=1.5,bul=.9*bush,**(D if D is not None else FURD))
    if m2 is not None:s.bez(lerp(a,e,.72),lerp(a,e,.86)+A(0,.4,0),e+A(0,.8,-2),r*.95,.3,m2,k=.8,**(D if D is not None else FURD))
    return e
def wolf_head(q,m,m2=None,eye=0x60d0ff,k=1.1,ear=1.,D=None,sab=0,snout=1.):
  s,P=q.s,q.P;D=D if D is not None else dict(FURD,amp=.7);dk=s.mat(0x180a10);bn=s.mat(0xf4eed8,spec=.5);m2=m2 if m2 is not None else m
  with q.head(k):
    s.g('hd');s.el((0,1.6,0),(4.1,3.9,4.4),m,k=1.4,**D);s.bez((0,1.4,2.6),(0,1.4,6*snout),(0,.5,8.6*snout),2.6,1.55,m2,k=1.4)
    for x in(-1,1):s.el((x*3.1,.2,1),(1.8,2.4,2.4),m2,k=1.2,**D)
    s.el((0,1.1,9.8*snout),(.95,.8,.8),dk);s.g('jaw');s.push((0,-.4,2),rx(.06+P.j*.62));s.bez((0,-.8,0),(0,-1.2,3*snout),(0,-.7,5.8*snout),1.7,.95,m2,k=.6);s.el((0,.0,3.2*snout),(1,.4,2.8*snout),s.mat(0xc04858));[s.cone((x*.8,-.4,5.4*snout),(x*.85,1.4,5.6*snout),.36,.06,bn) for x in(-1,1)];s.pop();s.g('hd');s.el((0,-.9,6.2),(1.6,.35+P.j*.7,3.4),dk,op=1,k=.2)
    for x in(-1,1):
      [s.cone((x*1.25,.3,(7.4-i*1.5)*snout),(x*1.25,-1.1-sab*(i==0)*3.4,(7.6-i*1.5)*snout),.42+sab*.15*(i==0),.06,bn) for i in range(3)]
      s.cap((x*.7,3.3,3.9),(x*3.1,4.2,2.2),.85,.7,m,k=.8);s.el((x*1.95,2.5,3.7),(1.1,.75,.95),dk);s.el((x*1.95,2.5,4.2),(.8,.52,.5),s.glow(eye));s.g('er%d'%x);s.cone((x*2.6,4.2,-.8),(x*(3.6),9.4*ear,-2),1.8,.15,m);s.cone((x*2.7,4.6,-.2),(x*3.4,8*ear,-1.3),1.0,.1,s.mat(shade(0x9a6070,.9)));s.g('hd')
def mane(q,m,n=9,r=7,ln=6,D=None,z=0):
  s=q.s;s.g('mane');c=lerp(q.F,q.hc,.45)+A(0,1,z)
  for i in range(n):a=(i/(n-1)-.5)*2*pi*.86;s.bez(c+A(sin(a)*r*.5,cos(a)*r*.55,0),c+A(sin(a)*r*1.0,cos(a)*r*1.1,-1),c+A(sin(a)*(r+ln*.3),cos(a)*(r+ln*.3)-ln*.2,-ln),2.3,.4,m,k=1.2,**(D if D is not None else FURD))
def spine(q,m,n=6,h=6,r=1.4,nm='sp'):
  s=q.s;s.g(nm)
  for i in range(n):p=lerp(q.F+A(0,q.ch*.8,2),q.B+A(0,q.hp*.8,-2),i/(n-1));k=.65+.35*sin(pi*(i+.6)/n);s.cone(p,p+A(0,h*k,-h*.55*k),r,.1,m)
@en('frostWolf')
def _(s,P):
  m=s.mat(0xc4d8ec,sh=0x4a6492);w=s.mat(0xf4f8ff);ic=s.mat(0x7ad0f8,spec=1,gloss=40,sss=.6);q=Quad(s,P);q.body(m,w);q.legs_(m,w);q.tail(m,14,2.4,m2=w);mane(q,w,9,5.4,5);wolf_head(q,m,w,0x40c0ff);spine(q,ic,5,6.5)
@en('iceWolf')
def _(s,P):
  m=s.mat(0xdcecfa,sh=0x5474a8);w=s.mat(0xffffff);ic=s.mat(0x6ac8f8,spec=1.2,gloss=44,sss=.6);q=Quad(s,P,29,27,11,8.6,7.2,3.6,(12,12),10);q.body(m,w,dict(disp=FUR,amp=1.8,f=.6));q.legs_(m,w);q.tail(m,24,4.2,6,m2=w);mane(q,w,11,10,10);wolf_head(q,m,w,0x40c0ff,1.85,sab=1);spine(q,ic,8,15,2.4)
  with q.head(1.85):horns(s,ic,2.4,4.6,4.4,6,-1.6,1.1,4)
@en('R32_shadowWolf')
def _(s,P):
  m=s.mat(0x4a3c66);w=s.mat(0x7a5aa8);q=Quad(s,P);q.body(m,None);q.legs_(m,m,s.mat(0xc060ff,emi=.4));mane(q,s.mat(0x33284a),9,5.4,6.5);wolf_head(q,m,s.mat(0x5c4c7c),0xe060ff,ear=1.15);s.g('sm');sm=s.mat(0x8a50d0,emi=.5)
  for i in range(3):a=q.B+A(0,3,-4);s.g('tl%d'%i);s.bez(a,a+A((i-1)*3,5+sin(P.t+i)*1.5,-8),a+A((i-1)*6,3+i*2+sin(P.t+i)*2,-16),2.2,.25,(m,sm,m)[i],k=1,bul=.6,**FURD)
  spine(q,sm,6,5,1.2)
@en('R32_B_wolfKing')
def _(s,P):
  m=s.mat(0xb8cce8,sh=0x3e5690);w=s.mat(0xf6f8ff);ic=s.mat(0x5ac0ff,spec=1.2,gloss=44,sss=.6);g=s.metal(0xd8b050);q=Quad(s,P,28,26,11.4,8.4,7.2,3.6,(13,11),10);q.body(m,w,dict(disp=FUR,amp=1.9,f=.6));q.legs_(m,w);q.tail(m,24,4.6,8,m2=w);mane(q,w,13,11,12);wolf_head(q,m,w,0x60e0ff,1.85,sab=1.4);spine(q,ic,6,12,2.2)
  with q.head(1.85):crown(s,ic,4.4,3,7,6.5,z=-1)
  for x in(-1,1):s.g('ar%d'%x);c=q.F+A(x*8.8,3,0);[s.el(c+A(x*(.8-i*.1),-i*4,-1),(3.4,4.4,6.4-i*.8),s.metal(0x7a90b8),k=.2,R=rz(x*.25)) for i in range(2)];s.el(c+A(x*3.8,0,-1),(1,1.8,1.8),s.glow(0x60e0ff))
  s.g('cl');s.tor(lerp(q.F,q.hc,.62),7.2,1.2,g,R=basis(q.hc-q.F))
def thunder(s,P,big):
  m=s.mat(0x3c4c8c,pat=STRIPE,pf=.2,pa=.55,pc=0x222a58);y=s.mat(0xf8d040,spec=.6,emi=.15);q=Quad(s,P,*((17,16) if not big else (29,26,11,8.6,7.2,3.7,(12,12),10)));k=1.1 if not big else 1.85;q.body(m,None,None if not big else dict(disp=FUR,amp=1.7,f=.6));q.legs_(m,y,y);mane(q,s.mat(0x5a78c8),9 if not big else 12,5.4 if not big else 10,5.5 if not big else 10);wolf_head(q,m,s.mat(0x5468b0),0xfff060,k,sab=.8*big);e=s.glow(0xffe860);r=1.7 if big else 1
  a=q.B+A(0,3*r,-4*r);s.g('bt');P0=[a,a+A(1,6,-5)*A(r,r,r),a+A(0,3,-7)*A(r,r,r),a+A(2,12,-14)*A(r,r,r)];[s.cap(P0[i],P0[i+1],(1.4-.2*i)*r,(1.2-.25*i)*r,y) for i in range(3)];s.el(P0[3],2.3*r,e)
  with q.head(k):
    if not big:horns(s,y,2.6,4.8,4,6,-.6,1.2,-1)
    else:
      for x in(-1,1):s.g('an%d'%x);s.bez((x*2.4,4.6,-.6),(x*7,8,-2),(x*8.4,15,-1),1.1,.2,y);[s.bez((x*(4.6+i*1.5),7+i*2.4,-1.4),(x*(6.5+i*1.5),8+i*2.6,1.4),(x*(7+i*1.7),11.4+i*2.6,2.4),.75,.1,y) for i in range(3)]
  s.g('sp')
  for i in range(3+3*big):p=lerp(q.F,q.B,i/(2+3*big))+A((-1)**i*(q.ch+2),(4+i%2*3)*r,0);s.cap(p,p+A(1,-3,1)*A(r,r,r),.5,.4,e);s.cap(p+A(1,-3,1)*A(r,r,r),p+A(-.6,-6,0)*A(r,r,r),.42,.1,e)
@en('thunderBeast')
def _(s,P):thunder(s,P,0)
@en('R32_B_stormBeast')
def _(s,P):thunder(s,P,1)
@en('N88_rustHound')
def _(s,P):
  m=s.metal(0xa06038,pat=SPOTS,pf=.4,pa=.7,pc=0x5a3a30);t=s.metal(0x7c8494);D=dict(disp=PLATE,amp=.5,f=.4);q=Quad(s,P);q.body(m,None,D,1.2);q.legs_(t,m,t,D=dict(disp=0),k=.4);wolf_head(q,m,t,0xff8030,D=D);s.g('tl');a=q.B+A(0,3,-3.6);[s.el(a+A(sin(P.t)*i*.3,i*1.2,-i*2.2),1.6-i*.18,t) for i in range(6)];spine(q,t,6,4.6,1.2);cog(s,q.B+A(5.4,0,0),3.6,s.metal(0xc89a40),P.t,rz(pi/2),8,'hc',.8);cog(s,q.F+A(6,0,0),3.6,s.metal(0xc89a40),-P.t,rz(pi/2),8,'fc',.8)
@en('N42_gearGnawer')
def _(s,P):
  m=s.metal(0xc08848);t=s.metal(0x6c7888);D=dict(disp=PLATE,amp=.5,f=.4);q=Quad(s,P,15,12,6.6,6,4.6,2.1,(4,8));q.body(m,t,D,1.4);q.legs_(t,t,D=dict(disp=0),k=.4);cog(s,(q.F+q.B)/2+A(0,6,0),7,s.metal(0xe0b050),P.t*1.5,rz(pi/2),12,'bg',1.4);s.g('tl');a=q.B+A(0,1,-5);s.bez(a,a+A(3,2,-6),a+A(sin(P.t)*3,-3,-13),1.1,.3,t,disp=RIB,amp=.3,f=.8)
  with q.head(1.1):
    s.g('hd');s.el((0,1.6,0),(4.2,3.9,4.4),m,k=1,**D);s.bez((0,1.4,2),(0,1.2,5),(0,.4,8),2.9,1.5,m,k=1);s.el((0,.8,9),.9,s.mat(DARK));[s.box((x*.8,-1.6,7.6),(.65,1.9,.4),s.mat(0xf4f0dc),o=.15) for x in(-1,1)]
    for x in(-1,1):s.el((x*2,2.6,3.3),(1.1,.9,1),s.mat(0x140c10));s.el((x*2,2.6,3.9),(.75,.6,.5),s.glow(0x60f0e0));cog(s,(x*4,6,-.6),2.7,s.metal(0xe0b050),0,rx(pi/2),8,'er%d'%x,.6)
@en('N33_unicorn')
def _(s,P):
  m=s.mat(0xf0f0fa,sh=0x7c80b0);g=s.metal(0xf0c850);h=s.mat(0x6a9cf0);q=Quad(s,P,27,30,10,9,6.6,3.0,(20,10),10);D=dict(disp=NOISE,amp=.2,f=.3);q.body(m,None,D,4,6.4);q.legs_(m,g,kind='hoof',D=D);s.g('mn')
  for i in range(8):c=lerp(q.hc+A(0,6,-3),q.F+A(0,9,-4),i/7);s.bez(c,c+A(2.4,1+sin(P.t+i)*.6,-4),c+A(4.6,-7,-7),2.3,.4,h if i%2 else s.mat(0xa0c8ff),k=.8,disp=FUR,amp=.5,f=.5)
  a=q.B+A(0,6,-7);[s.bez(a,a+A(x*3,5,-9),a+A(x*4+sin(P.t)*2,-15,-13),3,.5,h if x else s.mat(0xa0c8ff),k=1,disp=FUR,amp=.5,f=.5) for x in(-1,0,1)]
  with q.head(1.7):
    s.g('hd');s.el((0,1.8,0),(3.5,3.7,4),m,k=1.4);s.bez((0,1.4,2),(0,.2,6),(0,-1.4,8.8),2.9,1.8,m,k=1.6);s.g('hn');s.cone((0,4.6,3),(0,15,6.6),1.05,.1,g,disp=RIB,amp=.2,f=.9);[(s.el((x*2.5,2.4,3),(.8,1,1),s.mat(0x181430)),s.el((x*2.8,2.7,3.7),.35,s.glow(0xffffff)),s.cone((x*2,4.4,-.8),(x*3,8.6,-1.4),1.2,.1,m),s.el((x*1.3,-1,9.6),(.4,.5,.4),s.mat(0x7a6a90))) for x in(-1,1)]
  s.g('ar');s.tor(q.F+A(0,3,3),8.6,1.2,g,R=rx(.9));s.el(q.F+A(0,0,11),(2,2.6,1.2),s.glow(0x80c0ff))
@en('N33_salamander')
def _(s,P):
  m=s.mat(0xd04838,pat=SPOTS,pf=.35,pa=.8,pc=0x6a1420);bl=s.mat(0xf0a058);D=dict(disp=SCALE,amp=.5,f=.8);q=Quad(s,P,18,7.5,5,4.6,6.4,1.9,(1.4,8),4.5);q.body(m,bl,D);q.legs_(m,m,s.mat(DARK),D=D);e=q.tail(m,19,2.8,-1,.3,D);flame(s,e+A(0,0,0),2.6,P,'tf',h=2.4);s.g('sp')
  for i in range(7):p=lerp(q.F+A(0,4.6,3),q.B+A(0,4.6,-5),i/6);s.cone(p,p+A(0,3.4,-2.2),1.1,.1,s.mat(0xffb040,emi=.35))
  with q.head(1.15):
    s.g('hd');s.el((0,1.4,1),(4.4,2.9,4.4),m,k=1.4,**D);s.el((0,.6,5),(3.5,1.9,3.8),m,k=1.6,**D);s.g('jw');s.push((0,-.6,1),rx(P.j*.5));s.el((0,-.5,3.6),(3.2,1.1,4),bl);s.pop();[(s.el((x*2.8,3.6,2),1.5,m,k=.6),s.eye((x*3.1,3.8,2.7),1.05,0xffd030,(x*.5,.1,1),glow=0,slit=True,white=0xffe880)) for x in(-1,1)]
@en('N90_dreamSheep')
def _(s,P):
  w=s.mat(0xe8e0f4,sh=0x6a5c98);k=s.mat(0x342c48);q=Quad(s,P,24,24,9.4,9.4,6.6,2.4,(8,14),8);q.legs_(k,k,kind='hoof',D=dict(disp=0));s.g('wl');M=(q.F+q.B)/2
  for i in range(46):y=1-(i+.5)/23;r=math.sqrt(max(0,1-y*y));a=i*2.4;s.el(M+A(sin(a)*r*9.6,y*9.4+1,cos(a)*r*17),4.1+(i%3)*.6,w,k=.5)
  s.el(M+A(0,1,0),(10,10,17),w)
  for i in range(5):a=i*1.35+.3;p=M+A(cos(a)*3+9.6,sin(a*2)*4+2,(i-2)*6.4);s.g('ey%d'%i);s.el(p,(2,2.5,2.6),s.mat(0xf4f0e0));s.el(p+A(1.4,.2,.7),(1,1.4,1.4),s.glow(0xffc040));s.el(p+A(2.2,.2,1.1),(.5,1.3,.5),s.mat(0x180c20))
  with q.head(1.9):
    s.g('hd');s.el((0,1.4,0),(3.3,3.5,3.6),k,k=1);s.bez((0,1.2,2),(0,.4,5),(0,-.8,7.4),2.6,1.7,k,k=1.2);s.el((0,-2.0,6.4),(1.7,.3+P.j*.8,2),s.mat(0x9a2848));[s.cone((i*.6,-1.4,7.9-abs(i)*.5),(i*.6,-2.6,8),.3,.05,s.mat(0xf4f0e0)) for i in(-2,-1,0,1,2)]
    for x in(-1,1):s.bez((x*3,2.2,-.6),(x*6,2.6,-1),(x*7.4,.4,-1.4),1.3,.3,k);s.el((x*1.9,2.4,3),(.95,.6,.7),s.glow(0xff5060));s.g('hn%d'%x);s.bez((x*2,4.4,-1),(x*8,8,-3),(x*6.6,1.4,2.4),1.4,.25,s.mat(0xc8b080),disp=RIB,amp=.3,f=.7);s.g('hd')
    s.g('nc');nc=s.mat(0x5a68b8,pat=DOTS,pf=.3,pa=.9,pc=0xffe890);s.bez((0,4,-.6),(0,11,-2),(3,10,-7),3.4,.5,nc,k=1);s.tor((0,4.2,-.4),3.4,.9,w);s.el((3.2,9.4,-7.6),1.4,w)
# ================= くも・むし =================
def spider(s,P,c,c2,eye,big=0,leg=None,marks=None,fang=0xf0e6cc,hourg=None,D=None,crys=None,pat=None,H=9,nleg=4,ab=True,headk=1.):
  k=1+big*.09;m=s.mat(c,**(pat or {}));m2=s.mat(c2);lg=s.mat(leg if leg is not None else shade(c,.7),pat=STRIPE,pf=.28/k,pa=.6,pc=shade(c2,1.1));D=D if D is not None else dict(disp=FUR,amp=.8*k,f=.7/k);bob=(sin(2*P.ph)*.5 if P.ph is not None else P.br*.4)-P.h*2-P.d*5+P.w*2.5-P.a*2;o=A(0,(H+bob)*k,(P.a*7-P.w*3)*k);s.push(o,rx(-.32*P.w+.18*P.a+.2*P.d),k)
  s.g('th');s.el((0,0,2),(4.6,3.6,5),m2,k=1.4,**D)
  if ab:
    s.g('ab');s.push((0,2.6,-4),rx(.32+P.br*.03-.5*P.a));s.el((0,2,-6.6),(7.4,6.8,8.4),m,k=1,**D)
    if marks is not None:s.el((0,8.4,-6),(1.6,1.2,3),marks);[s.el((x*3.4,7.4,-6-i*3),(1.1,1,1.3),marks) for x in(-1,1) for i in(-1,.6)]
    s.cone((0,.4,-14),(0,-1,-16.6),1.6,.3,m2)
    if crys is not None:s.g('cy');[s.cone((x,6.4-abs(x)*.4,z),(x*1.8,14-abs(x)*.6,z-3.4),1.6,.1,crys) for x,z in((0,-3),(-3,-6),(3,-6),(0,-9.4),(-2.4,-11),(2.6,-11))]
    s.pop()
  s.g('hd');s.el((0,.6,6.8),(3.6*headk,3.2*headk,3.4*headk),m2,k=1,**{**D,'amp':.4})
  for x in(-1,1):
    s.bez((x*1.4,-.8,9.4),(x*2.4,-2.6,11.6+P.a*2),(x*1.1,-5.6,10.6+P.a*2.4),1.25,.12,s.mat(fang,spec=.7));s.el((x*1.5,-.4,9.4),(1.4,1.6,1.4),m2,k=.6);[s.el((x*ex,ey,ez),r,s.glow(eye)) for ex,ey,ez,r in((1.0,1.5,10,.72),(2.5,1.7,8.9,.5),(1.15,3.3,9,.42),(2.6,3.1,7.6,.34))]
  s.pop();inv=1/k
  for i in range(nleg):
    for x in(-1,1):
      a=(.95,.3,-.35,-1.0)[i] if nleg==4 else (.8,0,-.8)[i];o2=(i*pi+(0 if x>0 else pi))+i*.4;ph=P.ph;hip=o+A(x*3.4,.6,3.4-i*1.9)*k;R=(17-abs(a)*1.5)*k;f=A(x*cos(a)*R,0,(sin(a)*R+2*k)+(P.a*3-P.w*2)*k*(i<2))
      if ph is not None:f=f+A(0,max(0,cos(ph+o2))*3*k,sin(ph+o2)*3.6*k)
      if P.w and i==0:f=f+A(-x*4,13,3)*k*P.w
      if P.a and i==0:f=f+A(-x*6,2,7)*k*P.a
      if P.d:f=lerp(f,hip+A(x*7,-3,2)*k,P.d*.8)
      kn=(hip+f)/2+A(x*2.4,8.6-abs(a)*.6,0)*k;an=lerp(kn,f,.62)+A(x*.9,1.0,0)*k;s.g('l%d%d'%(i,x));s.cap(hip,kn,1.45*k,1.05*k,lg,k=.7*k,disp=FUR,amp=.35*k,f=.9/k);s.cap(kn,an,1.05*k,.7*k,lg,k=.5*k,disp=FUR,amp=.3*k,f=.9/k);s.cone(an,f,.68*k,.14*k,s.mat(shade(c2,.6)) if 0 else lg)
  return o,k
@en('spider')
def _(s,P):spider(s,P,0x6a4a94,0x3a2c4c,0xff4858,marks=s.mat(0x70c858),fang=0xf0e6cc)
@en('R32_venomSpider')
def _(s,P):spider(s,P,0x4e9440,0x2c4a2a,0xd0ff50,marks=s.mat(0xb050d0,emi=.3),fang=0xb070d8)
@en('spiderQueen')
def _(s,P):
  o,k=spider(s,P,0x4a3a44,0x2c2028,0xff3040,17,marks=s.mat(0xd02838,emi=.2),H=10);s.push(o+A(0,3.4,4.6)*k,rx(.1*P.w*-1+.3*P.a),k*.62);sk=s.mat(0xd8c4cc);r=s.mat(0xa01c34);s.g('qb');s.cone((0,0,0),(0,9,0),3.4,3.8,r,k=1);s.el((0,10,.4),(4,3,3.2),r,k=1);s.el((0,13,0),(1.6,2,1.5),sk,k=.8)
  for x in(-1,1):h=A(x*8,6+P.w*9-P.a*2,6+P.a*6);s.g('qa%d'%x);s.cap((x*4,11.4,0),(x*7.6,7.4,1),1.2,1,sk,k=.5);s.cap((x*7.6,7.4,1),h,1,.8,sk,k=.5);[s.cone(h,h+A(x*.6+i,-.6,3),.45,.06,s.mat(DARK)) for i in(-1,0,1)]
  s.push((0,14.2,0),ry(.4));face(s,P,sk,0xff3040,female=True,brow=0x2a1420);s.g('qh');hm=s.mat(0x2c1c2c);s.el((0,6.6,-.8),(4.8,4.2,4.8),hm);[s.bez((x*3,7,-1),(x*6.4,2,-2),(x*5,-6,-2),2,.4,hm,k=.8) for x in(-1,1)];crown(s,s.metal(0xd03848),8.6,3.8,6,4.6,s.glow(0xff5060));s.pop();s.pop()
@en('R32_B_abyssQueen')
def _(s,P):
  o,k=spider(s,P,0x3c2c5c,0x1e162e,0xd060ff,15,marks=s.mat(0x9a50ff,emi=.6),H=10,crys=s.mat(0x8a4ae0,spec=1,gloss=40,sss=.5,emi=.2));s.push(o+A(0,3.6,8)*k,I3,k*.62);crown(s,s.metal(0x9a70d0),0,3.8,7,6,s.glow(0xe080ff));s.pop()
@en('bombBug')
def _(s,P):
  o,k=spider(s,P,0x34323e,0x54525e,0xff8040,-1,ab=False,D=dict(disp=0),fang=0xc0a060);s.push(o+A(0,3,-5)*k,rx(-.4*P.a),k);s.g('bm');s.el((0,2.4,-3),8.2,s.mat(0x2a2834,spec=1,gloss=26));s.cone((0,9.6,-3),(0,12.4,-3),2.4,2.6,s.metal(0xc89a3c));s.tor((0,2.4,-3),8.1,.7,s.metal(0xc83830));s.bez((0,12,-3),(0,16,-3),(2.4,17.6,-4),.55,.45,s.mat(0xe0d0a0));s.pop();flame(s,o+A(2.6,21+sin(P.t)*.4,-9)*k,1.7*k,P,'fu',0xffa030,0xfff0a0,4,1.8)
@en('R32_crystalBug')
def _(s,P):spider(s,P,0x5cb0d8,0x3a6c98,0xffffff,-.5,D=dict(disp=PLATE,amp=.4,f=.4),crys=s.mat(0xb0f0ff,spec=1.3,gloss=46,sss=.6),fang=0xd0f4ff,nleg=3)
@en('N88_springSpider')
def _(s,P):
  o,k=spider(s,P,0xc09858,0x707888,0x60f0ff,0,leg=0x8a92a4,D=dict(disp=0),fang=0xd0d8e8,pat=dict(metal=.8,spec=.8,gloss=24));t=s.metal(0xc8d0e0);s.g('spr');c=o+A(0,11.4,-10);h=1.7-.9*P.w+1.0*P.a
  [s.tor(c+A(0,i*h,0),2.8,.55,t,R=rx(.15)) for i in range(6)];s.el(c+A(0,6*h+1,0),(3.4,1.6,3.4),s.mat(0xc83838,spec=.8,gloss=20))
@en('N33_crab')
def _(s,P):
  m=s.mat(0xd85838,pat=SPOTS,pf=.4,pa=.5,pc=0x8a2420,spec=.5,gloss=18);bl=s.mat(0xf0c090);bob=(sin(2*P.ph)*.5 if P.ph is not None else P.br*.4)-P.h*2-P.d*4-P.w*1;o=A(0,8+bob,P.a*4-P.w*2);D=dict(disp=WART,amp=.5,f=.5);s.push(o,rx(.1-.2*P.w+.2*P.a));s.g('sh');s.el((0,1.4,0),(11.4,5.4,7.8),m,k=1,**D);s.el((0,-1.4,1),(9.8,3.4,6.6),bl);[s.cone((x,3.6-abs(x)*.22,-3),(x*1.25,8-abs(x)*.3,-5),1.1,.1,m) for x in(-8,-4,0,4,8)]
  for x in(-1,1):s.g('ey%d'%x);s.cap((x*2.8,3,6),(x*3.4,8.4,7.4),.75,.65,m);s.eye((x*3.4,9.6,7.8),1.5,0x201018,(x*.3,.1,1),glow=0,white=0xffe060)
  s.g('mo');s.el((0,-.4,7.4),(2.4,.8+P.j,1),s.mat(0x501418));s.pop()
  for x in(-1,1):
    big=1.25 if x>0 else 1.;sh=o+A(x*9.6,.6,3.6);h=o+lerp(lerp((x*13,1.4,11),(x*15,13,6),P.w),(x*6,2,18),P.a)+A(0,P.br*.5,0);el=o+A(x*16.6,2+4*P.w,5);s.g('cl%d'%x);s.cap(sh,el,1.7,1.7,m,k=.5);s.cap(el,h,1.7,1.9,m,k=.5);d=h-el;d=d/np.linalg.norm(d);d=lerp(d,(0,.25,1),.6);R=basis(d,(1,0,0) if 0 else (0,1,0));op=.25+.5*P.j
    s.push(h,R,big);s.el((0,3,0),(2.6,4.2,3.6),m,k=.8,**D);s.push((0,5,1.6),rx(op*.7));s.cone((0,0,0),(0,8,-.6),2.4,.4,m,k=.6);s.pop();s.push((0,5,-1.6),rx(-op*.7));s.cone((0,0,0),(0,7,.6),1.9,.35,bl,k=.6);s.pop();s.pop()
    for i in range(3):
      a=(.25,-.3,-.85)[i];ph=P.ph;f=A(x*(16.4+i%2),0,sin(a)*15-1);
      if ph is not None:o2=i*pi+(0 if x>0 else pi);f=f+A(sin(ph+o2)*2.4,max(0,cos(ph+o2))*2.4,0)
      hp=o+A(x*9,-1,1-i*3);kn=(hp+f)/2+A(x*1.5,5.4,0);s.g('l%d%d'%(i,x));s.cap(hp,kn,1.3,1.1,m,k=.5);s.cone(kn,f,1.1,.15,m)
# ================= はうもの =================
def crawler(s,P,c,hc,n=9,r=4.4,seg=5,leg=None,eye=0xff5040,D=None,pat=None,mand=True,k=1.,rear=0,head='bug',glowbelly=None):
  m=s.mat(c,**(pat or {}));h=s.mat(hc,**(pat or {}) if head!='bug' else {'spec':.5});lg=s.mat(leg if leg is not None else shade(c,.6));D=D if D is not None else dict(disp=PLATE,amp=.4,f=.5);t=P.ph if P.ph is not None else P.t;amp=1.4 if P.ph is not None else .5;pts=[]
  for i in range(n):
    u=i/(n-1);z=(n/2-i)*seg*.9+(P.a*7 if i<3 else 0)-(P.w*4 if i<3 else 0);y=r*.95+max(0,sin(t-i*.9))*amp+(rear*(1-P.d)+P.w*9-P.a*1.5-P.h*2)*max(0,1-i/2.6)**1.3;x=sin(t*1-i*.75)*amp*1.3;pts.append(A(x,y,z)*k)
  for i,p in enumerate(pts[1:],1):
    q=r*(1-.45*max(0,(i/(n-1)-.45))/.55)*(.92+.08*(i%2))*k;s.g('sg%d'%i);s.el(p,(q*1.05,q*.98,seg*.72*k),m,k=.8,**D);s.tor(p+A(0,0,seg*.32*k),q*.86,.4*k,lg,R=rx(pi/2))
    if glowbelly is not None:s.el(p+A(0,-.2*k,-seg*.5*k),(q*.9,q*.86,1*k),s.glow(glowbelly))
    for x in(-1,1):o=t*1-i*.9+(0 if x>0 else pi);w=P.ph is not None;f=A(p[0]+x*(q+4.4*k),max(0,cos(o))*(1.8 if w else 0)*k,p[2]+sin(o)*(2 if w else .4)*k);kn=A(p[0]+x*(q+3*k),p[1]+1.4*k,p[2]);s.g('lg%d%d'%(i,x));s.cap(p+A(x*q*.8,-.6,0),kn,.8*k,.65*k,lg,k=.3);s.cone(kn,f,.65*k,.14*k,lg)
  s.push(pts[0]+A(0,.4,2)*k,ry(.35)@rx(-.2*P.w+.1*P.a),k*1.05);return s,pts,m,h,lg
def bug_head(s,P,h,lg,eye,r=4.6,mand=0x5a3420,ant=True):
  s.g('hd');s.el((0,.6,1.6),(r,r*.96,r*1.02),h,k=1)
  for x in(-1,1):s.eye((x*r*.46,r*.38,r*1.0),r*.24,eye,(x*.4,.1,1),glow=0);s.g('md%d'%x);q=.4+P.j*1.4;s.bez((x*r*.42,-r*.34,r*1.05),(x*(r*.5+q*2),-r*.5,r*1.7),(x*(.4+q),-r*.62,r*1.95),r*.2,.08,s.mat(mand,spec=.6))
  if ant:
    for x in(-1,1):s.g('an%d'%x);s.bez((x*r*.35,r*.95,1.6),(x*r*.9,r*2,3),(x*r*1.5+sin(P.t),r*1.8,6),.42,.2,lg);s.el((x*r*1.5+sin(P.t),r*1.8,6),.6,h)
@en('himamushi')
def _(s,P):
  _,p,m,h,lg=crawler(s,P,0xd8c48c,0xf0a040,8,4.4,5);bug_head(s,P,h,lg,0x402818);s.pop()
@en('N88_lavaCentipede')
def _(s,P):
  _,p,m,h,lg=crawler(s,P,0x54343a,0xe85c28,10,4.4,4.6,D=dict(disp=ROCK,amp=.6,f=.5),pat=dict(pat=VEIN,pf=.22,pa=1,pc=0xff8a30),glowbelly=0xff7020,rear=3);bug_head(s,P,h,lg,0xffe060,mand=0xf0c060);s.pop()
@en('N33_rockWorm')
def _(s,P):
  _,p,m,h,lg=crawler(s,P,0x86807a,0x86807a,7,6.6,6.4,D=dict(disp=ROCK,amp=1,f=.4),pat=dict(pat=SPOTS,pf=.2,pa=.4,pc=0x4a4644),head='worm',rear=5);D=dict(disp=ROCK,amp=.9,f=.4);dk=s.mat(0x6a2030);s.g('hd');s.el((0,.6,1),(7.4,7,6.6),h,k=1,**D);s.el((0,-.2,8.6),(4+P.j*1.4,3.4+P.j*2,4.4),dk,op=1,k=.8);s.g('mt');s.el((0,-.2,4.4),(4,3.6,1.6),dk)
  for i in range(10):a=i*pi/5;q=4.2+P.j*1.4;s.cone((sin(a)*q,-.2+cos(a)*q*.9,6.8),(sin(a)*q*.45,-.2+cos(a)*q*.4,8.2),.9,.08,s.mat(0xf0e6cc))
  [s.el((x*4.6,4.6,5),(1.2,.95,.9),s.glow(0xff8030)) for x in(-1,1)];s.pop()
# ================= 鳥・こうもり =================
def flyz(P,h):return 0 if P.land else h
def bat(s,P,c,w,eye,extra=None):
  m=s.mat(c);wm=s.mat(w,pat=VEIN,pf=.18,pa=.4,pc=shade(w,1.5));H=(8.6 if P.land else 17)+(0 if P.land else sin(P.t)*1.4)-P.cr*1.6-P.d*8;f=(.1 if P.land else .25+.75*sin(P.t+.8)) if P.k!='hurt' else -.2;f+=P.w*.9-P.a*.6;sp=.22 if P.land else .95-.4*P.a-.35*P.d;o=A(0,H,P.a*7-P.w*3);s.push(o,rx(.25*P.a-.3*P.w+.5*P.d))
  s.g('bd');s.el((0,0,0),(4.4,5.2,4.2),m,k=1,**dict(FURD,amp=1));s.el((0,-.6,2),(2.8,3.6,2.6),s.mat(shade(c,1.4)),k=.8,**dict(FURD,amp=.8))
  for x in(-1,1):batwing(s,x,(x*2.6,1.8,-.8),wm,s.mat(shade(w,.6)),sp,f,.78);s.g('ft%d'%x);s.cap((x*1.6,-4,0),(x*1.8,-7,.6),.7,.5,m);[s.cone((x*1.8+i*.7,-7,.8),(x*1.8+i*.9,-8.4,2),.35,.06,s.mat(DARK)) for i in(-1,0,1)]
  s.push((0,4.6,2),ry(.4)@rx(.1),.9);s.g('hd');s.el((0,1.4,0),(4.2,3.9,3.9),m,k=1,**dict(FURD,amp=.8));s.el((0,.2,3.2),(1.9,1.5,1.5),s.mat(shade(c,1.4)),k=.6)
  for x in(-1,1):s.g('er%d'%x);s.cone((x*2.6,3.4,-.6),(x*5,10.6,-1.4),2.3,.2,m);s.cone((x*2.8,4,.4),(x*4.8,9,-.4),1.4,.1,s.mat(0xc07088));s.g('hd');s.el((x*1.7,1.9,3.2),(1.1,.85,.7),s.mat(0x100810));s.el((x*1.7,1.9,3.7),(.85,.6,.45),s.glow(eye));s.cone((x*.8,-.8,4),(x*.8,-2.8,4.2),.42,.06,s.mat(0xf8f4e8))
  s.el((0,-1.1,3.9),(1.3,.3+P.j*.8,.8),s.mat(0x601828));s.pop()
  if extra:extra(s,P,o)
  s.pop()
@en('bat')
def _(s,P):bat(s,P,0x5a4c78,0x3c3060,0xffd040)
@en('R32_vampBat')
def _(s,P):bat(s,P,0x6a2434,0x941c30,0xff5060)
@en('R32_stormBat')
def _(s,P):
  def ex(s,P,o):
    e=s.glow(0xffee70);s.g('bz');[(s.cap((x,y,3),(x+1.4,y-2.6,3),.4,.35,e),s.cap((x+1.4,y-2.6,3),(x-.4,y-3,3),.35,.35,e),s.cap((x-.4,y-3,3),(x+1,y-6,3),.38,.08,e)) for x,y in((9,2),(-9,1))]
  bat(s,P,0x3c5a9c,0x2c4a94,0xfff060,ex)
def bird(s,P,c,c2,beak,eye,k=1.,tip=None,crest=None,tailc=None,flames=False,longtail=0,hood=None):
  m=s.mat(c);m2=s.mat(c2);bk=s.mat(beak,spec=.6);D=dict(disp=FEATH,amp=.6,f=.7);H=(12 if P.land else 21)*k+(0 if P.land else sin(P.t)*1.6*k)-P.cr*3*k-P.d*11*k;f=.12 if P.land else .2+.7*sin(P.t+.8);f=f+P.w*.9-P.a*.7 if P.k!='hurt' else -.3;sp=.12 if P.land else 1-.45*P.a-.5*P.d;s.push((0,H,(P.a*9-P.w*4)*k),rx((-.55 if P.land else .0)-.5*P.w+.35*P.a+.4*P.d),k)
  s.g('bd');s.el((0,0,0),(4.9,5,8),m,k=2,**D);s.el((0,-1.4,2.6),(4,4,5.6),m2 if hood is None else s.mat(hood),k=2,**D);s.cap((0,2,5),(0,5.4,8.6),3.5,2.7,m,k=2,**D)
  for x in(-1,1):
    birdwing(s,x,(x*3.4,2.4,2),m,m2,sp,f,1.0,tip)
    s.g('lg%d'%x);a=A(x*2.2,-3.4,-.6);b_=a+(A(0,-6.4,1.6) if P.land else lerp(A(0,-3.4,-3),A(0,-5.4,7),max(P.w*.5,P.a)));s.cap(a,b_,1.5,.75,m,k=1,**D);[s.cone(b_,b_+A(i*1.2,-1.2 if P.land else -1.8,2.6-abs(i)*.4),.55,.08,bk) for i in(-1,0,1)];s.cone(b_,b_+A(0,-1.2,-2),.5,.08,bk)
  s.g('tl')
  for i in range(5):x=(i-2);s.bez((x*.9,.4,-6),(x*2,.9,-11),(x*(3.2+longtail*.12)+sin(P.t+i)*longtail*.12,-1-longtail*.16*(1+(i%2)*.4),-15-longtail),1.7,.5,tailc if tailc is not None else(tip if tip is not None and i%2 else m2),k=.4,bul=.5)
  s.push((0,6.6,9.8),ry(.36)@rx((.5 if P.land else .0)+.45*P.w-.2*P.a));s.g('hd');s.el((0,.8,0),(3.1,3,3.3),m,k=1,**dict(D,amp=.35));s.bez((0,.8,2.4),(0,1.2,5),(0,-1.4,7),1.6,.2,bk);s.push((0,-.4,2.2),rx(P.j*.6));s.cone((0,0,0),(0,-.7,3.4),1.0,.15,bk);s.pop()
  for x in(-1,1):s.el((x*1.8,1.6,2),.85,s.mat(0x140c14));s.el((x*1.95,1.6,2.45),.62,s.glow(eye));s.cap((x*.6,2.6,2.6),(x*2.5,2.7,1.2),.45,.4,m)
  if crest is not None:s.g('cr');[s.bez((0,3-i*.4,-i*1.2),(0,6.4-i*.4,-1.4-i*1.8),(sin(i)*.8,8.4-i*1.4,-4.4-i*2.2),1.0,.12,crest,k=.4) for i in range(4)]
  s.pop();s.pop()
@en('N33_thunderbird')
def _(s,P):bird(s,P,0x34509a,0x5078c8,0xf0c040,0xfff060,1,s.mat(0xf4cc40,emi=.15),s.mat(0xf4cc40,emi=.2))
@en('B55_roc')
def _(s,P):bird(s,P,0x7a5636,0xa87c4c,0xe8b050,0xff6030,1.9,s.mat(0x4a3024),s.mat(0xc83c38),hood=0xe8dcc4)
@en('N88_phoenix')
def _(s,P):
  g=s.mat(0xffc840,emi=.45);bird(s,P,0xe8582c,0xff9434,0xffd860,0xffffff,1.9,g,g,g,longtail=14)
  for i in range(3):flame(s,A((i-1)*12,36+4*sin(P.t+i)-P.d*20,-12-i*2) if not P.land else A((i-1)*8,25,-8),2.4,P,'pf%d'%i)
@en('N90_paperEagle')
def _(s,P):
  w=s.mat(0xf2ece4,sh=0x8a88a8);r=s.mat(0xd04038);g=s.mat(0xc8c0c4);k=1.75;H=(16 if P.land else 24)*k+sin(P.t)*(0 if P.land else 2)-P.d*18;f=(.1 if P.land else .3+.6*sin(P.t+.8))+P.w*.8-P.a*.7;sp=.35 if P.land else 1.;s.push((0,H,P.a*14-P.w*6),rx(-.35*P.w+.35*P.a-(.4 if P.land else 0)),k)
  T=lambda n,a,b,c,m:(s.g(n),s.tri(a,b,c,m,th=.4))
  for x in(-1,1):
    T('b%d'%x,(0,3,8),(0,3,-9),(x*4.4,-3,-1),w if x>0 else g);T('c%d'%x,(0,-4.4,1),(0,3,8),(x*4.4,-3,-1),g);T('n%d'%x,(0,3,7),(0,10,12),(x*2.2,3,4),w);T('m%d'%x,(0,1,9),(0,10,12),(x*2.2,3,4),g);T('h%d'%x,(0,10.6,11),(x*2,9,12.6),(0,6.4,13),w);T('k%d'%x,(0,10,13),(x*1.1,8.6,13),(0,6.6+0,19),r)
    ca,sa_=cos(f),sin(f);p=lambda r_,z:(x*(3+r_*ca*sp),1+r_*sa_,z);T('w%d'%x,p(0,6),p(13,2),p(0,-6),w);T('v%d'%x,p(13,2),p(24,-6),p(8,-7),g);T('r%d'%x,p(17,-1.6),p(24,-6),p(15,-6.6),r);T('t%d'%x,(0,2.6,-8),(x*6,4,-20),(0,1,-16),(w,r)[x>0]);s.g('e%d'%x);s.el((x*1.3,9.2,12.7),.6,s.glow(0xffb030));s.g('l%d'%x);[s.tri((x*2,-3,0),(x*(2+i),-11,3+P.a*4+i),(x*2.4,-3,-1.6),r,th=.3) for i in(-1,1)]
  s.pop()
# ================= 竜 =================
def dragon(s,P,c,bl,wc,eye,k=1.6,heads=1,horn=0xe0d0a0,spk=None,pat=None,c2=None,wing=1,extra=None,thin=1.):
  m=s.mat(c,**(pat or {}));b=s.mat(bl);w=s.mat(wc,pat=VEIN,pf=.1,pa=.35,pc=shade(wc,.6));hn=s.mat(horn,spec=.6);sp=s.mat(spk if spk is not None else horn,spec=.5);D=dict(disp=SCALE,amp=.55,f=.75);fly=0 if P.land or P.k in('idle','walk') and 0 else 0;air=0 if P.land else 1
  q=Quad(s,P,20,17,8*thin,7.4*thin,6.4,2.7,(11,8),6.5) if 0 else None
  s.push((0,0,0),I3,k);q=Quad(s,P,20,16.5,7.8*thin,7*thin,6.2,2.6,(11,8),6.5);q.body(m,b,D,3.4,neckr=.1);q.legs_(m,m,hn,D=D,k=1.6)
  # 尾
  t=P.t if P.ph is None else P.ph;a=q.B+A(0,2,-5);w1=sin(t)*3;e1=a+A(3+w1*.5,-6,-13);e2=a+A(17+w1,-12+3*P.a,-18);s.g('tl');s.bez(a,(a+e1)/2+A(-2,-1,-2),e1,5,3,m,k=2,**D);s.bez(e1,e1+A(4,-5,-8),e2,3,.7,m,k=1.5,**D);[s.cone(p,p+A(0,3.2,-1.6),1,.1,sp) for p in(lerp(a,e1,.3)+A(0,3.4,0),lerp(a,e1,.75)+A(0,2.6,0),lerp(e1,e2,.4)+A(1,1.4,0))];s.cone(e2+A(-1,-.4,0),e2+A(6,3,1),2.3,.1,sp)
  if wing:
    f=.55+.22*sin(P.t)+.55*P.w-.75*P.a-.5*P.h;[batwing(s,x,q.F+A(x*4,6.4,-3),w,m,(.92 if air else .6)-.35*P.d,f,1.25) for x in(-1,1)]
  s.g('spn');[s.cone(p,p+A(0,4.4,-2.2),1.4,.1,sp) for p in [lerp(q.F+A(0,7.4,1),q.B+A(0,6.6,-3),i/4) for i in range(5)]]
  for h in range(heads):
    x0=0 if heads==1 else(h*2-1)*5.6;sw=sin(P.t+h*2)*1.0;hc=q.hc+A(x0*1.5+sw,5.6-(h*4 if heads>1 else 0),3+(h*2));base=q.F+A(x0*.4,4,4);mid=base+A(x0*.4,9-3*P.w,1.6-5*P.w+3*P.a);D2={**D,'amp':.4};s.g('nk%d'%h);s.bez(base,mid,hc+A(0,-.4,-2),5*(.85 if heads>1 else 1),2.7,m,k=2,**D2);s.bez(base+A(0,-1.4,1.8),mid+A(0,-1.2,1.8),hc+A(0,-1.6,-.6),3.2,1.7,b,k=.4,disp=RIB,amp=.3,f=.5);[s.cone(p,p+A(0,2.8,-2.4),1,.1,sp) for p in [lerp(lerp(base,mid,u),lerp(mid,hc,u),u)+A(0,2.4,-2) for u in(.35,.65,.9)]]
    s.push(hc,ry(.34*(1-.6*P.a)+(h-.5)*.3*(heads>1))@rx(.14+.2*P.w),1.18);s.g('hd%d'%h);s.el((0,1.4,0),(3.5,3.1,4),m,k=1.3,**D2);s.bez((0,1.4,2.4),(0,1.8,6),(0,.6,9),2.6,1.7,m,k=1.3);[s.el((x*1,1.9,9.6),(.6,.5,.6),m,k=.5) for x in(-1,1)];s.g('jw%d'%h);s.push((0,-.6,1.6),rx(.06+P.j*.7));s.bez((0,-.6,0),(0,-1,4),(0,-.2,6.8),1.8,1.1,b,k=.6);s.el((0,.3,4),(.9,.35,2.8),s.mat(0xc04050));[s.cone((x*1,.1,6),(x*1,1.7,6.2),.4,.06,hn) for x in(-1,1)];s.pop();s.g('hd%d'%h)
    for x in(-1,1):[s.cone((x*1.3,.2,8.4-i*1.7),(x*1.35,-1.4,8.6-i*1.7),.45,.06,s.mat(0xf6f0dc)) for i in range(3)];s.cap((x*.8,3.2,3.6),(x*3,4.2,1.4),.9,.7,m,k=.7);s.el((x*2.1,2.5,3),(1.1,.75,.9),s.mat(0x140810));s.el((x*2.2,2.5,3.5),(.85,.55,.5),s.glow(eye));s.g('hn%d%d'%(h,x));s.bez((x*2.2,3.6,-1.4),(x*4.4,6.4,-4),(x*4,8.4,-10),1.3,.12,hn,disp=RIB,amp=.2,f=.7);s.cone((x*3.2,1,-1),(x*6,1.4,-4.4),1,.1,hn);s.g('hd%d'%h)
    if P.a>.5 and extra is not None:pass
    s.pop()
  if extra:extra(s,P,q)
  s.pop()
@en('B_stormDragon')
def _(s,P):
  def ex(s,P,q):
    e=s.glow(0xffee70);s.g('bz')
    for i in range(5):c=q.F+A((-1)**i*(9+i*2),2+(i*5)%9,-i*6+4);s.cap(c,c+A(1.6,-4,0),.5,.42,e);s.cap(c+A(1.6,-4,0),c+A(-.6,-4.6,0),.42,.42,e);s.cap(c+A(-.6,-4.6,0),c+A(1.2,-9,0),.46,.1,e)
  dragon(s,P,0x3c5690,0xb8c4e0,0x2c3c78,0xfff060,2.3,horn=0xf0c848,extra=ex)
@en('B55_dragon')
def _(s,P):dragon(s,P,0x4a4450,0x8a6a5a,0x3a2830,0xff6030,1.9,horn=0x9a9098,spk=0xd05830,pat=dict(pat=VEIN,pf=.14,pa=.8,pc=0xe05a28))
@en('B_twinDragon')
def _(s,P):dragon(s,P,0xe0e2ee,0xf4e8c8,0x7a90c8,0x60b0ff,2.2,2,horn=0xf0c048,spk=0xf0c048)
def coil(s,P,m,sp,hc,k=1.,D=None,r=3.6,b=None,bone=False):
  t=P.ph if P.ph is not None else P.t;pts=[]
  for i in range(27):
    u=i/26
    if u<.62:a=u/.62*2*pi*1.35+1.2;R=(15-5*u)*k;pts.append(A(sin(a)*R+sin(t+a)*.7,r*k*(.9+u*1.5),cos(a)*R*.9-3*k))
    else:v=(u-.62)/.38;p0=pts[int(.62*26)];p1=A(-7*k,22*k,-9*k);pts.append(p0*(1-v)**2+2*v*(1-v)*p1+A(*hc)*v*v)
  s.g('bd')
  for i in range(26):
    q=r*k*(.3+.7*min(1,i/9))*(1-.25*max(0,(i-16)/10))
    if bone:s.g('v%d'%i);s.el(pts[i],q*.8,m,disp=RIB,amp=.3,f=.5);s.cap(pts[i],pts[i+1],q*.5,q*.5,m,k=.5);d=pts[i+1]-pts[i];R=basis(d);s.push(pts[i],R);[s.bez((x*q*.4,0,0),(x*q*1.7,.4,q*.4),(x*q*1.2,.6,q*1.9),q*.24,.12,m) for x in(-1,1)];s.cone((0,0,-q*.4),(0,-.4,-q*1.5),q*.28,.08,m);s.pop()
    else:
      s.cap(pts[i],pts[i+1],q,q,m,k=.6,**(D or {}))
      if i%2==0 and sp is not None:s.g('sp');s.cone(pts[i]+A(0,q*.7,-q*.3),pts[i]+A(0,q*1.9,-q*1.1),q*.34,.08,sp);s.g('bd')
  return pts
@en('N33_boneSerpent')
def _(s,P):
  m=s.mat(BONE,spec=.3);hc=A(2,40-12*P.w-16*P.a-8*P.h-26*P.d+P.br,8-9*P.w+18*P.a);coil(s,P,m,None,hc,1.35,r=4.8,bone=True);s.push(hc,ry(.4)@rx(.15+.2*P.w),2.5);dk=s.mat(0x140c18,spec=0);s.g('hd');s.el((0,1.6,0),(3.6,3.1,4.2),m,k=1.2);s.bez((0,1.4,2),(0,1.5,5.6),(0,.4,8.8),2.6,1.5,m,k=1.2);[(s.el((x*2.1,2.2,3),(1.3,1.1,1.5),dk,op=1,k=.3),s.el((x*1.1,1.4,9.2),(.5,.5,.8),dk,op=1),s.el((x*2.6,.0,2),(1,.8,1.4),dk,op=1,k=.3)) for x in(-1,1)];s.g('ey');[s.el((x*2,2.2,2.6),.75,s.glow(0x70ffb0)) for x in(-1,1)];s.g('hd')
  for x in(-1,1):[s.cone((x*1.4,.1,8-i*1.6),(x*1.4,-1.9+.3*i,8.3-i*1.6),.42,.05,m) for i in range(4)];s.g('hn%d'%x);s.bez((x*2.4,3.4,-1.6),(x*5.6,6,-4),(x*5,7,-10),1.1,.1,m,disp=RIB,amp=.2,f=.7);s.g('hd')
  s.g('jw');s.push((0,-.4,0),rx(.12+P.j*.6));[s.cap((x*2.6,-.6,0),(x*.8,-1.4,7),.75,.6,m,k=.5) for x in(-1,1)];[s.cone((x*1.1,-.9,6.4-i*1.6),(x*1.1,.6,6.6-i*1.6),.36,.05,m) for x in(-1,1) for i in range(3)];s.pop();s.pop()
@en('N88_eel')
def _(s,P):
  m=s.mat(0x3a6a94,spec=.7,gloss=24,pat=GRAD,pf=0);y=s.mat(0xf4d040,emi=.25);t=P.ph if P.ph is not None else P.t;H=11-P.d*7;n=13;pts=[A(sin(t-i*.62)*(1+i*.28),H+cos(t-i*.6)*1.0+(P.w*(-3+i*.4) if i>4 else P.w*3),12-i*3.3+P.a*8*(i<6)-P.w*4*(i<5)) for i in range(n)];s.g('bd')
  for i in range(n-1):q=3.9*(1-.72*(i/n)**1.5);s.cap(pts[i],pts[i+1],q,3.9*(1-.72*((i+1)/n)**1.5),m,k=.8);
  s.g('fn')
  for i in range(1,n-1):q=3.6*(1-.7*i/n);s.tri(pts[i]+A(0,q*.7,0),pts[i+1]+A(0,q*.6,0),pts[i]+A(0,q*.8+3.6,-2.8),y,th=.4)
  s.g('st');[s.cap(pts[i]+A(3.3*(1-.6*i/n),0,.8),pts[i]+A(3.3*(1-.6*i/n),1,-1.4),.6,.5,y) for i in range(1,n-2)];s.tri(pts[-1]+A(0,0,1),pts[-1]+A(0,5,-6),pts[-1]+A(0,-4,-5),y,th=.4)
  s.push(pts[0]+A(0,.6,1.6),ry(.35));s.g('hd');s.el((0,.6,1),(4.1,3.8,5),m,k=1);s.el((0,1,5),(2.9,2.1,3.6),m,k=1.2);s.g('jw');s.push((0,-1,1),rx(.08+P.j*.6));s.el((0,-.8,3.6),(2.7,1.1,4),s.mat(0xb8d0dc));[s.cone((x*1.5,-.2,6-i*1.4),(x*1.5,1.4,6.2-i*1.4),.36,.05,s.mat(0xf8f4e4)) for x in(-1,1) for i in range(3)];s.pop();[s.eye((x*2.7,2.4,4),1.15,0xffe040,(x*.6,.1,1),glow=1) for x in(-1,1)];[s.tri((x*3.4,0,0),(x*8,2+sin(P.t)*1,-4),(x*3.4,-2,-3),y,th=.4) for x in(-1,1)];s.pop()
