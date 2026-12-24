from sc import *
class Pose:
  def __init__(p,k='idle',u=0,w=0,a=0,h=0,d=0,j=.1):p.k,p.u,p.w,p.a,p.h,p.d,p.j=k,u,w,a,h,d,j;p.br=sin(2*pi*u) if k=='idle' else 0;p.ph=2*pi*u if k in('walk','gwalk') else None;p.t=2*pi*u;p.land=k in('gwalk','crouch');p.cr=1 if k=='crouch' else 0
def frames(wing):
  F=[('idle',Pose('idle',i/6)) for i in range(6)]+[('walk',Pose('walk',i/8)) for i in range(8)]
  F+=[('wind',Pose('wind',0,w=.55,j=.3)),('wind',Pose('wind',.1,w=1,j=.45)),('wind',Pose('wind',.6,w=.94,j=.5)),('atk',Pose('atk',0,a=.6,j=1)),('atk',Pose('atk',.2,a=1,j=1)),('atk',Pose('atk',.4,a=.88,j=.8)),('rec',Pose('rec',0,a=.45,j=.4)),('rec',Pose('rec',.3,a=.16,j=.2)),('stun',Pose('hurt',0,h=1,j=.8)),('stun',Pose('hurt',.3,h=.6,j=.4)),('die',Pose('die',0,h=.8,d=.45,j=.9)),('die',Pose('die',.3,h=.6,d=1,j=.6))]
  if wing:F+=[('land',Pose('gwalk',i/4)) for i in range(4)]+[('crouch',Pose('crouch',0))]
  return F
GOLD=0xd8a23a;IRON=0x8a92a4;DARK=0x2c2a38;BONE=0xe2d6b6;LEA=0x6e4628;WOOD=0x7a5230
def shade(c,k):
  r=[(c>>16)&255,(c>>8)&255,c&255];r=[int(max(0,min(255,x*k if k<1 else x+(255-x)*(k-1)))) for x in r];return r[0]<<16|r[1]<<8|r[2]
FURD=dict(disp=FUR,amp=1.3,f=.8)
# ================= 二足の体 =================
ARMS={'brute':dict(i=((11.5,9,5),(.2,.8,.5),(-11.5,9,6)),w=((6,42,-3),(0,.55,-.83),(-6,42,-3)),a=((3.5,8,15),(0,-.2,.98),(-3.5,8,15))),
'slash':dict(i=((9,17,7),(.15,.86,.5),(-8.5,18,6)),w=((12,37,-5),(.25,.7,-.68),(-8,22,8)),a=((2,15,15.5),(-.35,-.3,.9),(-10,20,-2))),
 'thrust':dict(i=((8,20,2),(-.05,.42,.9),(-4,22,9)),w=((9.5,23,-7),(0,.1,1),(-3,23,5)),a=((5,22,13),(0,.0,1),(-6,22,9))),
 'staff':dict(i=((14,19,1),(0,1,.08),(-8.5,17,5)),w=((14,28,0),(.12,.97,-.2),(-8,29,6)),a=((8,26,14),(0,.82,.57),(-6,27,14))),
 'bow':dict(i=((5,19,7),(0,1,0),(-6,22,11)),w=((1.5,30,1),(0,1,0),(-3,29,15)),a=((8,31,-4),(0,1,0),(-3,29,16))),
 'claw':dict(i=((9.5,14,7),(0,0,1),(-9.5,14,7)),w=((14,35,-1),(0,1,0),(-14,35,-1)),a=((4,14,16),(0,-.4,1),(-4,16,16))),
 'smash':dict(i=((7,17,8),(.2,.8,.5),(3,15,9)),w=((3,42,-4),(0,.55,-.83),(-1,40,-3)),a=((2,13,16),(0,-.2,.98),(-2,14,14))),
 'throw':dict(i=((8,20,8),(0,1,0),(-8.5,16,5)),w=((9,40,-5),(0,1,0),(-7,26,9)),a=((3,24,16),(0,.5,.8),(-9,18,-2))),
 'cast':dict(i=((8.5,19,7),(0,1,.2),(-8.5,19,7)),w=((9,36,4),(0,1,0),(-9,36,4)),a=((6,27,15),(0,.3,1),(-6,27,15))),
 'hold':dict(i=((5,21,10),(0,1,0),(-5,21,10)),w=((6,28,8),(0,1,0),(-6,28,8)),a=((5,25,15),(0,1,.3),(-5,25,15)))}
class Bip:
  """leg:股の高さ tor:胴の長さ sw:肩幅の半分 lt:手足の太さ hunch:前かがみ style:腕の構え"""
  def __init__(b,s,P,leg=18,tor=15,sw=7,hip=3.6,lt=2.2,hunch=.08,style='claw',stride=5.5,al=16,fl=0,step=True):
    b.s,b.P=s,P;b.leg,b.tor,b.sw,b.lt=leg,tor,sw,lt;wk=P.ph is not None;ph=P.ph or 0
    bob=(abs(cos(ph))*1.1-.6) if wk else P.br*.35;bob-=P.a*2.0+P.w*.8+P.d*leg*.55+P.h*1;fly=fl+(sin(P.t)*1.2 if fl else 0)
    b.y=leg+bob+fly;b.lean=hunch+(.08 if wk else 0)-.22*P.w+.38*P.a-.35*P.h+.55*P.d;b.tw=-.45*P.w+.5*P.a+(sin(ph)*.12 if wk else 0)
    b.z=(-1.6*P.w+4*P.a-2.5*P.h);b.R=ry(-b.tw)@rx(b.lean);b.o=A(0,b.y,b.z);b.hipw=hip;b.legs=[]
    for x in(-1,1):
      sg=x
      if wk:f=A(x*hip*1.15,1.6+max(0,-x*cos(ph)*-1)*3.2*(1),x*stride*sin(ph))
      else:f=A(x*hip*(1.25+.25*P.a+.2*P.w),1.6,(-3.4 if x>0 else 3)*(.45+.9*P.w)+(-6 if x>0 else 5)*P.a+(-3 if x>0 else 2)*P.h)
      if fl:f=A(x*hip*.8,fly+1.5+2*(x>0),-3-2*(x>0))
      hp=A(x*hip,b.y,b.z);L1=leg*.53;kn=ik(hp,f+A(0,1.2,0),L1,L1,(x*.25,0,1));b.legs.append((x,hp,kn,f))
    q=ARMS[style];ky=(leg+tor)/33;ka=al/16
    def sc_(v):return A(v[0]*(sw/7*.6+ka*.4),v[1]*ky,v[2]*ka)
    def mixp(j):
      r=sc_(q['i'][j]);r=lerp(r,sc_(q['w'][j]),P.w);r=lerp(r,sc_(q['a'][j]),P.a);return r
    hR,hL=mixp(0),mixp(2);d=lerp(lerp(q['i'][1],q['w'][1],P.w),q['a'][1],P.a)
    if wk:hR=hR+A(0,abs(sin(ph))*.8,-3.2*sin(ph));hL=hL+A(0,abs(sin(ph))*.8,3.2*sin(ph))
    hR=hR+A(0,P.br*.5+fly,b.z*.5);hL=hL+A(0,P.br*.5+fly,b.z*.5)
    if P.h:hR=hR+A(4,4,-3)*P.h;hL=hL+A(-4,5,-3)*P.h
    if P.d:hR=lerp(hR,(12,3,8),P.d);hL=lerp(hL,(-12,3,6),P.d);d=lerp(d,(.5,.0,.9),P.d)
    b.dR=d/np.linalg.norm(d);b.hR,b.hL=hR,hL
    b.shR=b.T((sw,tor-1.5,0));b.shL=b.T((-sw,tor-1.5,0));b.al=al
    b.elR=ik(b.shR,hR,al*.52,al*.52,(.8,-.6,-.6));b.elL=ik(b.shL,hL,al*.52,al*.52,(-.8,-.6,-.6))
    b.Rh=ry(.42*(1-.6*P.a)-b.tw*.35)@rx(b.lean*.35-.12*P.a+.25*P.h+.35*P.d);b.hc=b.T((0,tor+1.6,1+hunch*4))
  def T(b,p):return b.o+b.R@A(*p)
  def torso(b):return b.s.push(b.o,b.R)
  def head(b,k=1.,up=0):return b.s.push(b.hc+b.R@A(0,up,0),b.Rh,k)
  # ---- 手足の見た目
  def legs_(b,m,boot,kind='cloth',knee=None,skirt=None):
    s=b.s;t=b.lt
    for x,hp,kn,f in b.legs:
      s.g('leg%d'%x)
      if kind=='bone':
        s.cap(hp,kn,.95,.8,m,k=.3);s.el(kn,(1.5,1.4,1.5),m,k=.6);s.cap(kn+A(.5*x,0,0),f+A(.4*x,1.4,0),.75,.6,m,k=.3);s.cap(kn-A(.6*x,0,.3),f+A(-.4*x,1.4,-.3),.5,.45,m);s.el(hp,1.5,m,k=.5)
        for i in(-1,0,1):s.cap(f+A(i*.8,.2,0),f+A(i*1.1,-.9,4),.6,.4,m,k=.4)
        s.el(f+A(0,.2,-.6),(1.3,1.2,1.6),m,k=.5)
      elif kind=='armor':
        s.cap(hp,kn,t*1.35,t*1.1,m,k=.3,disp=PLATE,amp=.35,f=.22);s.cap(lerp(kn,f,.12),f+A(0,1.5,0),t*1.2,t*.95,m,k=.3);s.el(kn+A(0,0,t*.5),(t*1.15,t*1.15,t*1.05),knee or m,k=.2);s.cone(kn+A(0,.4,t*1.2),kn+A(0,1.6,t*2.2),t*.6,.2,knee or m,k=.4)
        s.el(f+A(0,-.1,1.4),(t*1.05,1.6,t*1.8),boot or m,k=.4,disp=PLATE,amp=.25,f=.6);s.cone(f+A(0,-.6,t*2),f+A(0,-.9,t*2.9),t*.7,.25,boot or m,k=.5)
      elif kind=='hoof':
        an=f+A(0,4.5,-2.5);s.cap(hp,kn,t*1.7,t*1.2,m,k=1.5,**FURD);s.cap(kn,an,t*1.1,t*.75,m,k=1,disp=FUR,amp=.7,f=.8);s.cap(an,f+A(0,1,0),t*.75,t*.8,m,k=.8);s.cone(f+A(0,1.2,.2),f+A(0,-1.4,.8),t*.8,t*1.15,boot or s.mat(DARK,spec=.5))
      elif kind=='beast':
        s.cap(hp,kn,t*1.6,t*1.15,m,k=1.5,disp=BARK,amp=.35,f=.6);s.cap(kn,f+A(0,1.6,-.6),t*1.05,t*.7,m,k=1.2);s.el(f+A(0,0,1.2),(t*1.1,1.4,t*1.7),m,k=1)
        for i in(-1,0,1):s.cone(f+A(i*t*.55,-.1,t*1.9),f+A(i*t*.75,-1.2,t*2.9),.7,.12,boot or s.mat(BONE,spec=.4))
      elif kind=='fur':
        s.cap(hp,kn,t*1.8,t*1.5,m,k=1.6,**FURD);s.cap(kn,f+A(0,1,0),t*1.4,t*1.3,m,k=1.4,**FURD);s.el(f+A(0,0,1.6),(t*1.35,1.8,t*1.9),boot or m,k=1.2)
        for i in(-1,0,1):s.cone(f+A(i*t*.7,-.2,t*2.4),f+A(i*t*.8,-1.3,t*3.3),.7,.12,s.mat(DARK,spec=.5))
      else:
        s.cap(hp,kn,t*1.35,t*1.05,m,k=.8,disp=CLOTH,amp=.4,f=1.2);s.cap(kn,f+A(0,2,0),t*1.0,t*.8,m,k=.8,disp=CLOTH,amp=.3,f=1.2)
        if boot is not None:s.cone(lerp(kn,f,.38),f+A(0,.6,0),t*1.15,t*.95,boot,k=.3);s.tor(lerp(kn,f,.4),t*1.1,.45,boot,k=.3);s.el(f+A(0,-.2,1.5),(t*.95,1.4,t*1.65),boot,k=.8)
        else:s.el(f+A(0,-.2,1.3),(t*.9,1.3,t*1.6),m,k=.8)
  def arms_(b,m,hand,kind='cloth',up=None,claws=None,side=(1,-1)):
    s=b.s;t=b.lt*.86
    for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):
      if x not in side:continue
      s.g('arm%d'%x)
      if kind=='bone':
        s.cap(sh,el,.9,.7,m,k=.3);s.el(el,1.15,m,k=.5);s.cap(el+A(.35,0,0),h+A(.3,0,0),.6,.5,m);s.cap(el-A(.35,0,0),h-A(.3,0,0),.5,.45,m);s.el(sh,1.5,m,k=.5)
      elif kind=='armor':s.cap(sh,el,t*1.15,t,m,k=.3);s.cap(lerp(el,h,.05),lerp(el,h,.85),t*1.3,t*1.0,m,k=.3,disp=PLATE,amp=.3,f=.3);s.el(el,t*1.2,up or m,k=.3)
      elif kind=='fur':s.cap(sh,el,t*1.8,t*1.5,m,k=1.6,**FURD);s.cap(el,h,t*1.6,t*1.35,m,k=1.4,**dict(FURD,amp=1.7))
      elif kind=='robe':s.cap(sh,el,t*1.35,t*1.4,m,k=1,disp=CLOTH,amp=.45,f=1);s.cone(el,lerp(el,h,.92),t*1.3,t*2.3,m,k=1,disp=CLOTH,amp=.5,f=1)
      elif kind=='beast':s.cap(sh,el,t*1.5,t*1.1,m,k=1.4,disp=BARK,amp=.35,f=.6);s.cap(el,h,t*1.35,t*.85,m,k=1.2,disp=BARK,amp=.25,f=.6)
      else:s.cap(sh,el,t*1.2,t*1.0,m,k=.8,disp=CLOTH,amp=.3,f=1.2);s.cap(el,h,t*1.05,t*.85,m,k=.8,disp=CLOTH,amp=.25,f=1.2)
      if hand is not None:
        s.el(h,(t*.95,t*1.0,t*.95),hand,k=.6)
        dv=h-el;dv=dv/np.linalg.norm(dv)
        for i in(-1,0,1):
          sd=np.cross(dv,(0,1,.01));sd=sd/np.linalg.norm(sd);b0=h+sd*i*t*.55+dv*t*.5
          if claws is not None:s.cap(h,b0+dv*t*.5,.55,.45,hand,k=.4);s.cone(b0+dv*t*.5,b0+dv*t*2.1+A(0,-t*.4,0),t*.32,.1,claws)
          else:s.cap(h+dv*t*.4+sd*i*t*.5,h+dv*t*.7+sd*i*t*.5-A(0,t*.5,0),.5,.42,hand,k=.3)
  def pauld(b,m,r=4,trim=None,spike=0,sm=None):
    s=b.s
    for x,sh in((1,b.shR),(-1,b.shL)):
      s.g('pa%d'%x);c=sh+b.R@A(x*r*.25,r*.22,0)
      for i in range(3):s.el(c+b.R@A(x*r*.13*i,-r*.42*i,0),(r*(.92-.06*i),r*(.62-.05*i),r*(.95-.06*i)),m,k=.15,R=rz(-x*(.3+.12*i)))
      if trim is not None:s.tor(c+b.R@A(x*r*.3,-r*.95,0),r*.78,r*.1,trim,R=rz(-x*.55))
      for i in range(spike):s.cone(c+b.R@A(x*r*.4,r*.3,(i-(spike-1)/2)*r*.6),c+b.R@A(x*r*1.2,r*1.35,(i-(spike-1)/2)*r*.9),r*.24,.12,sm if sm is not None else m)
  def cape(b,m,ln=None,w=1.,tat=True,flare=1.):
    s=b.s;P=b.P;ln=ln or b.leg+b.tor*.75;s.g('cape');sw=sin(P.t+.8)*(1.6 if P.ph is not None or P.k=='idle' else 0)+P.a*-5+(3 if P.ph is not None else 0)-P.w*1
    for x in(-2,-1,0,1,2):
      a=b.T((x*b.sw*.42*w,b.tor-.8,-2.6));e=A(a[0]*1.0+x*b.sw*.36*w*flare,max(1.2,a[1]-ln*(1-.06*abs(x)-(.07*(x%2) if tat else 0))),a[2]-4.5*flare-abs(sw)-(2-abs(x))*.7+sw*.3*x*.3);mid=(a+e)/2+A(0,0,-2.2-sw*.4)
      s.bez(a,mid,e,2.4*w,(.8 if tat else 2.5)*w,m,k=1.8,bul=.35,disp=CLOTH,amp=.5,f=.8)
  def robe(b,m,trim=None,r0=5,r1=9.5,front=None,tat=False,len_=None,folds=.8):
    s=b.s;P=b.P;s.g('robe');top=b.T((0,1.5,0));y1=.8 if not tat else 2.5;sw=(sin(P.ph)*1.3 if P.ph is not None else 0)
    if len_:y1=b.y-len_
    bot=A(sw*.4,y1,b.z*.25-(1.5 if P.ph is not None else 0)-P.a*2);s.cone(bot,top,r1,r0*.92,m,k=1.5,disp=CLOTH,amp=folds,f=.7,o=.8)
    s.el(lerp(bot,top,.72),(r1*.74,b.leg*.36,r1*.7),m,k=3,disp=CLOTH,amp=folds,f=.7)
    if trim is not None:
      d=(top-bot);u=d/np.linalg.norm(d);s.tor(bot+u*1.4,r1*.99,.75,trim,R=basis(u),disp=CLOTH,amp=.0)
    if tat:
      for i in range(13):
        a=i/13*2*pi;c=bot+A(sin(a)*r1,-.5,cos(a)*r1);s.cone(c-A(0,1.5,0),c+A(0,3+(i*7%5),0),1.7,.3,-1 if False else m,op=1,k=.2)
    if front is not None:s.tri(b.T((0,2,r0*.9)),bot+A(-r1*.38,0,r1*.98),bot+A(r1*.38,0,r1*.98),front,th=.7)
# ---- 胴
def t_ribs(b,m,dark=None):
  s=b.s;t=b.tor
  with b.torso():
    s.g('ribs');s.cap((0,0,-1),(0,t+1,-1),1.05,.9,m,disp=RIB,amp=.4,f=.6)
    for i in range(5):
      y=t*.42+i*t*.125;r=b.sw*(.62+.09*min(i,3));s.tor((0,y,.4),r*.86,.62,m,R=rx(.28),fl=1);
    s.cap((0,t*.45,b.sw*.72),(0,t*.95,b.sw*.72),.9,1.1,m)
    s.cap((-b.sw,t-.6,0),(0,t,b.sw*.5),.7,.7,m);s.cap((b.sw,t-.6,0),(0,t,b.sw*.5),.7,.7,m)
    s.el((0,.2,0),(b.hipw*1.35,2.2,2.6),m,k=.6);s.el((0,.6,2),(1.6,1.6,1.4),m,k=.4,op=1)
    if dark is not None:s.g('in');s.el((0,t*.68,-.1),(b.sw*.62,t*.3,b.sw*.5),dark)
def t_armor(b,m,trim=None,belt=None,emb=None,skirt=None):
  s=b.s;t=b.tor;w=b.sw
  with b.torso():
    s.g('chest');s.el((0,t*.66,.6),(w*.96,t*.42,w*.74),m,k=1.2);s.el((0,t*.3,.3),(w*.72,t*.32,w*.6),m,k=1.6,disp=PLATE,amp=.4,f=.32)
    for x in(-1,1):s.el((x*w*.42,t*.74,w*.42),(w*.44,t*.21,w*.36),m,k=.9)
    s.cap((0,t*.38,w*.76),(0,t*.9,w*.74),.5,.5,m,k=.9);s.tor((0,t*.99,.3),w*.5,.95,trim if trim is not None else m,k=.3)
    if trim is not None:s.g('trim');s.tor((0,t*.5,.45),w*.9,.42,trim,R=rx(.12),fl=.8)
    if emb is not None:s.g('emb');s.el((0,t*.62,w*.92),(1.5,2,.8),emb)
    s.g('belt');s.tor((0,t*.06,0),w*.68,1.05,belt if belt is not None else s.mat(LEA));s.box((0,t*.06,w*.78),(1.4,1.3,.6),trim if trim is not None else s.metal(GOLD),o=.25)
    for i in range(7):
      a=(i-3)*.62;c=A(sin(a)*w*.72,-t*.16,cos(a)*w*.66);s.g('tas%d'%i);s.box(c,(w*.26,t*.25,.55),skirt if skirt is not None else m,R=ry(a)@rx(-.28),o=.35)
def t_cloth(b,m,belt=None,chest=.8,vest=None,open_=False):
  s=b.s;t=b.tor;w=b.sw
  with b.torso():
    s.g('chest');s.el((0,t*.68,.2),(w*.95,t*.38,w*.62*chest/.8),m,k=2,disp=CLOTH,amp=.4,f=.8);s.el((0,t*.25,.1),(w*.72,t*.38,w*.55),m,k=2.5,disp=CLOTH,amp=.5,f=.8)
    if vest is not None:
      for x in(-1,1):s.g('v%d'%x);s.el((x*w*.5,t*.55,w*.18),(w*.5,t*.46,w*.56),vest,k=.8,disp=CLOTH,amp=.3,f=.8)
    s.g('belt');s.tor((0,t*.08,0),w*.72,.95,belt if belt is not None else s.mat(LEA));s.box((0,t*.08,w*.8),(1.2,1.2,.5),s.metal(GOLD),o=.25)
def t_beast(b,m,belly=None,disp=BARK,amp=.45,f=.5,fat=1.):
  s=b.s;t=b.tor;w=b.sw
  with b.torso():
    s.g('chest');s.el((0,t*.7,.2),(w*1.02,t*.38,w*.75),m,k=2.5,disp=disp,amp=amp,f=f);s.el((0,t*.22,.4*fat),(w*.78*fat,t*.42,w*.66*fat),belly if belly is not None else m,k=3,disp=disp,amp=amp*.7,f=f)
    for x in(-1,1):s.el((x*w*.42,t*.76,w*.48),(w*.42,t*.2,w*.3),m,k=1.2);s.el((x*w*.62,t*1.0,-.5),(w*.5,t*.2,w*.42),m,k=2,disp=disp,amp=amp,f=f)
def belt_cloth(b,m,ln=9,w=3.4):
  s=b.s;s.g('loin')
  for z in(1,-1):
    a=b.T((0,.8,z*b.sw*.62));s.tri(a+A(-w,0,0),a+A(w,0,0),A(a[0],a[1]-ln,a[2]+z*1.2),m,th=.55,disp=CLOTH,amp=.3,f=.8);s.tri(a+A(-w,0,0),a+A(w*.2,0,0),A(a[0]-w*.6,a[1]-ln*.86,a[2]+z*1.1),m,th=.5);s.tri(a+A(-w*.2,0,0),a+A(w,0,0),A(a[0]+w*.7,a[1]-ln*.8,a[2]+z*1.1),m,th=.5)
# ================= 頭 (中心=首の付け根。yは上) =================
def h_skull(s,P,m,eye=0x60d8ff,horn=None,dark=None,jaw=True):
  dk=s.mat(0x140e18,spec=0);s.g('head');s.el((0,5.6,-.4),(4.5,4.4,5.1),m,k=1.2);s.el((0,3.4,2.4),(3.5,2.9,3),m,k=1.5);s.el((0,1.7,3.3),(2.4,1.7,2),m,k=1)
  for x in(-1,1):
    s.el((x*3,3.1,2.8),(1.3,1,1.6),m,k=.9);s.cap((x*.9,5.9,4.3),(x*3.3,5.7,3.2),.75,.6,m,k=.8);s.el((x*1.75,4.3,4.6),(1.4,1.35,1.8),dk,op=1,k=.35);s.el((x*2.9,2.0,2.4),(.8,.9,1.2),dk,op=1,k=.3)
  s.el((0,2.7,5.3),(.6,1,.8),dk,op=1,k=.2)
  for i in(-2,-1,0,1,2):s.box((i*.72,.5,4.5-abs(i)*.28),(.27,.6,.3),m,o=.1)
  if jaw:
    s.g('jaw');s.push((0,1.2,0),rx(.12+P.j*.5));s.cap((-2.6,-1,.6),(-1.2,-2.2,4),.75,.8,m,k=.7);s.cap((2.6,-1,.6),(1.2,-2.2,4),.75,.8,m,k=.7);s.cap((-1.2,-2.2,4),(1.2,-2.2,4),.8,.8,m,k=.7)
    for i in(-2,-1,0,1,2):s.box((i*.62,-1.2,4.3-abs(i)*.22),(.24,.45,.26),m,o=.1)
    s.pop()
  s.g('eyes')
  for x in(-1,1):s.el((x*1.75,4.3,3.9),(.62,.62,.6),s.glow(eye))
def h_goblin(s,P,m,eye=0xffd830,ear=1.,hair=None):
  dk=s.mat(0x200c14);bn=s.mat(BONE,spec=.4);s.g('head');s.el((0,4.8,0),(4.9,4.3,4.7),m,k=1.5);s.el((0,2.4,2.2),(3.8,2.5,3.2),m,k=1.6);s.bez((0,4.2,4),(0,4.2,7.4),(0,2.2,8.4),1.3,.9,m,k=1)
  for x in(-1,1):
    s.bez((x*4,4.8,-.4),(x*8,6.4,-1.8),(x*12.5*ear,8.4*ear,-4.4),1.7,.25,m,k=1.2);s.bez((x*4.6,4.8,.4),(x*8,6,-.9),(x*11*ear,7.6*ear,-3.4),.8,.15,s.mat(0xb0605a))
    s.cap((x*.9,5.6,4.4),(x*3.9,6.8,3),.95,.8,m,k=.9);s.eye((x*2.1,4.5,3.9),1.0,eye,(x*.3,-.05,1),glow=0,slit=True,white=0xf8e890);s.cone((x*1.5,.6+0,4.8),(x*1.7,3,5.6),.5,.1,bn);s.el((x*3.1,3.1,2.9),(1.4,1.1,1.3),m,k=1)
  s.el((0,.9,4.6),(2.7,.45+P.j*.9,1.5),dk,op=1,k=.3)
  for i in(-1,0,1):s.cone((i*1.0,1.5+P.j*.6,5.1),(i*1.0,.7+P.j*.3,5.2),.32,.08,bn)
  if hair is not None:
    for i in range(5):s.bez((0,8.4-i*.6,1-i*1.6),(0,11.5,-.5-i*2),(sin(i)*1,11.6-i*1.1,-3.5-i*2),1.0,.15,hair,k=.4)
def h_helm(s,P,m,trim,eye=0x70e0ff,kind='knight',plume=None):
  dk=s.mat(0x0c0a12,spec=0);s.g('head');s.el((0,4.8,0),(4.7,5.2,5),m,k=1);s.cone((0,-.6,.1),(0,4,.1),3.9,4.6,m,k=.8)
  if kind=='knight':
    s.cone((0,2.6,2.6),(0,2.0,6.4),3.9,.9,m,k=.9);s.g('vis');s.box((0,4.5,3.9),(3.5,.5,1.7),dk,o=.2);s.cap((0,2.6,6.1),(0,9.8,3.2),.5,.6,trim,k=.3);s.bez((0,9.6,3),(0,11.4,-1.6),(0,6,-5.4),.9,.6,trim)
    for x in(-1,1):s.el((x*1.7,4.5,4.6),(1.0,.36,.9),s.glow(eye));[s.el((x*(1+i*.8),1.5,5.2-i*.7),(.22,.5,.4),dk) for i in range(3)];s.el((x*4.6,4.4,.4),(.8,1.6,1.6),trim)
  elif kind=='bucket':
    s.cone((0,-1,.2),(0,9.4,.2),4.4,4.3,m,k=.5,disp=NOISE,amp=.2,f=.6);s.g('vis');s.box((0,5.1,3.8),(3.4,.55,1.3),dk,o=.15);s.box((0,3.6,4.6),(.45,4.4,.45),trim,o=.15);s.tor((0,9,.2),4.1,.5,trim);s.tor((0,-.6,.2),4.3,.5,trim)
    for x in(-1,1):s.el((x*1.7,5.1,4.4),(.95,.4,.8),s.glow(eye));[s.el((x*(1.3+(i%2)*1),2.6-(i//2)*1.1,4.5),(.28,.28,.4),dk) for i in range(4)]
  elif kind=='horn':
    s.cone((0,2.2,2.4),(0,.4,5.4),4,1.6,m,k=.9);s.g('vis')
    for x in(-1,1):s.box((x*1.9,4.5,4.3),(1.5,.5,1.2),dk,R=rz(x*.35),o=.2);s.el((x*1.8,4.5,4.9),(.9,.32,.7),s.glow(eye),R=rz(x*.35));s.g('h%d'%x);s.bez((x*3.8,6.6,0),(x*10,8.5,0),(x*9.4,15.5,1.5),1.8,.2,trim,disp=RIB,amp=.35,f=.55);s.g('vis')
    s.cap((0,2,5.5),(0,9.8,1.8),.55,.6,trim,k=.3)
  elif kind=='wing':
    s.g('vis');s.box((0,4.2,4),(3.2,.5,1.3),dk,o=.2);s.cap((0,0,4.6),(0,4.4,5.2),.8,.6,m,k=.4)
    for x in(-1,1):
      s.el((x*1.7,4.2,4.8),(.95,.36,.7),s.glow(eye));s.g('w%d'%x)
      for i in range(4):s.bez((x*4.3,5+i*.6,0),(x*(6.4+i*.3),8+i*1.2,-1.5-i),(x*(5.8-i*.2),14-i*2,-3-i*1.6),1.1,.2,trim,k=.5)
  if plume is not None:
    s.g('plume');q=sin(P.t)*1.0
    for i in range(4):s.bez((0,9.6-i*.3,1.5-i*1.6),(q*.4,14.5-i*.6,-2-i*2),(q,7-i*1.2,-9-i*1.6),1.5,.5,plume,k=1,bul=.4,disp=FUR,amp=.7,f=.6)
def h_hood(s,P,m,eye=0xff4040,face=None,peak=1.,dark=True):
  dk=s.mat(0x0c0810,spec=0);s.g('head');s.el((0,4.4,-.4),(5.3,5.6,5.5),m,k=1.5,disp=CLOTH,amp=.35,f=.7);s.bez((0,8,-1),(0,12*peak,-3.5),(0,9*peak,-7),2.8,.6,m,k=2.5);s.cone((0,-2.4,0),(0,2,0),6.2,4.6,m,k=2,disp=CLOTH,amp=.5,f=.7)
  s.el((0,3.9,4.6),(3.3,4,3.4),dk,op=1,k=.5);s.g('face');s.el((0,3.8,1.6),(3.3,3.9,2.6),face if face is not None else dk);s.g('eyes')
  if eye is not None:
    for x in(-1,1):s.el((x*1.35,4.3,4.05),(.75,.5,.5),s.glow(eye),R=rz(x*.25))
X={} # 表情: eye(開き) brow(眉の傾き) m(口の形)
def face(s,P,skin,iris=0x4a80d0,mouth=True,brow=0x3a2a28,k=1.,female=False,closed=False,ear=True):
  if X:closed=X.get('closed',closed)
  eo=X.get('eye',1.);bt=X.get('brow',0.);by=X.get('by',0.);ms=X.get('m')
  dk=s.mat(0x181018,spec=0);w=s.mat(0xf6f2ec);s.g('head');s.el((0,5.3,0),(4.4,4.7,4.5),skin,k=1);s.el((0,2.6,1.2),(3.1,2.7,3.1),skin,k=1.8);s.el((0,1.2,2.4),(1.4,1.1,1.4),skin,k=1.2);s.el((0,3.5,4.5),(.55,.8,.7),skin,k=.6)
  for x in(-1,1):
    if ear:s.el((x*4.3,4.2,-.2),(.7,1.3,1),skin,k=.4)
    if closed:s.cap((x*1.0,4.3,4.25),(x*2.7,4.35,3.5),.24,.24,dk)
    else:
      s.el((x*1.85,4.4,3.75),(1.05,(1.05 if female else .8)*eo,.7),w);s.el((x*1.8,4.35,4.2),(.68,(.9 if female else .72)*min(eo,1.1),.45),s.mat(iris,hi=0xc8f0ff));s.el((x*1.8,4.3,4.5),(.33,.45,.25),dk);s.el((x*1.55,4.75,4.62),(.24,.24,.15),s.glow(0xffffff));s.cap((x*.9,4.4+.95*eo,4.35),(x*2.85,4.4+.8*eo,3.4),.27,.3,dk)
    s.cap((x*.8,6.3+by-bt*.7,4.3),(x*2.9,6.6+by+bt*.5,3.3),.26,.2,s.mat(brow))
  if ms:
    mm=s.mat(0x7a2430)
    if ms=='o':s.el((0,1.8,3.95),(.62,.72,.35),mm)
    elif ms=='t':s.el((0,1.85,3.95),(.85,.42,.35),mm)
    elif ms=='smile':s.bez((-1.25,2.2,3.7),(0,1.35,4.2),(1.25,2.2,3.7),.16,.16,mm)
    elif ms=='grin':s.bez((-1.25,2.3,3.7),(0,1.2,4.2),(1.25,2.3,3.7),.36,.36,mm)
    elif ms=='flat':s.cap((-.8,1.85,3.95),(.8,1.85,3.95),.13,.13,mm)
    elif ms=='frown':s.bez((-1.0,1.6,3.75),(0,2.2,4.1),(1.0,1.6,3.75),.15,.15,mm)
  elif mouth:s.el((0,1.9,3.9),(.85,.12+P.j*.7,.35),s.mat(0x7a2430))
def crown(s,m,y=9,r=3.6,n=6,h=3.4,gem=None,z=-.2):
  s.g('crown');s.cone((0,y,z),(0,y+1.6,z),r,r*1.08,m,o=.2);s.el((0,y+1.8,z),(r*.86,1.2,r*.86),m,op=1)
  for i in range(n):
    a=i/n*2*pi;s.cone((sin(a)*r,y+1,z+cos(a)*r),(sin(a)*r*1.25,y+1.6+h,z+cos(a)*r*1.25),.95,.12,m,k=.3);s.el((sin(a)*r*1.27,y+1.7+h,z+cos(a)*r*1.27),.45,gem if gem is not None else m)
  if gem is not None:s.el((0,y+.9,z+r*1.05),(.9,.8,.5),gem)
# ================= 武器 (h=握り d=向き) =================
def W(s,h,d,roll=0,sc=1.,side=(0,0,1)):
  B=basis(d,side);return s.push(h,B@ry(roll),sc)
def sword(s,h,d,L_=17,w=1.5,m=None,gd=None,glow=None,style='long'):
  m=m if m is not None else s.metal(0xc8d2e4);gd=gd if gd is not None else s.metal(GOLD);s.g('wpn')
  with W(s,h,d):
    lt=s.mat(LEA);s.cap((0,-2.4,0),(0,2.2,0),.62,.62,lt,disp=RIB,amp=.2,f=.9);s.el((0,-3.2,0),1.0,gd);s.cap((0,2.4,-3),(0,2.4,3),.62,.62,gd,k=.3);s.el((0,2.5,0),(.9,1,1.1),gd,k=.5)
    for z in(-1,1):s.el((0,2.7,z*3.2),.85,gd)
    if style=='curve':s.bez((0,3,0),(0,L_*.65,1),(0,L_+2,L_*.34),w*.8,.15,m,bul=.5)
    else:
      R0=None;s.box((0,3+L_*.45,0),(.42,L_*.45,w),m,o=.3,tp=-.12);s.box((0,3+L_*.45,0),(.62,L_*.42,w*.32),glow if glow is not None else m,o=.2);s.cone((0,3+L_*.88,0),(0,4+L_*1.05,0),w*.62,.1,m)
def axe(s,h,d,L_=15,m=None,sz=1.,dbl=True):
  m=m if m is not None else s.metal(0xaab4c6);s.g('wpn')
  with W(s,h,d):
    s.cap((0,-5,0),(0,L_,0),.7,.75,s.mat(WOOD),disp=BARK,amp=.15,f=.8);s.el((0,L_+.8,0),1.1,m)
    for z in((1,-1) if dbl else(1,)):s.tri((0,L_-3.5*sz,z*.6),(0,L_-6*sz,z*6.4*sz),(0,L_+2*sz,z*6.8*sz),m,th=.55);s.tri((0,L_-.5*sz,z*.6),(0,L_-6*sz,z*6*sz),(0,L_+3*sz,z*6.4*sz),m,th=.6)
    s.tor((0,L_-2.6,0),.8,.45,s.metal(GOLD))
def spear(s,h,d,L_=22,m=None,big=1.,flag=None,sh=None):
  m=m if m is not None else s.metal(0xc8d2e4);s.g('wpn')
  with W(s,h,d):
    s.cap((0,-14,0),(0,L_,0),.62,.62,sh if sh is not None else s.mat(WOOD),disp=BARK,amp=.12,f=.8);s.cone((0,L_,0),(0,L_+8*big,0),1.7*big,.1,m);s.el((0,L_+.6,0),(1.0*big,1.3,1.9*big),m);s.tor((0,L_-1,0),.8,.42,s.metal(GOLD))
    if flag is not None:s.tri((0,L_-2,0),(0,L_-9,0),(0,L_-6,-8),flag,th=.35,disp=CLOTH,amp=.4,f=.8)
def mace(s,h,d,L_=12,m=None,r=3.2,sp=True):
  m=m if m is not None else s.metal(0x9aa2b4);s.g('wpn')
  with W(s,h,d):
    s.cap((0,-4,0),(0,L_,0),.7,.7,s.mat(WOOD));s.el((0,L_+r*.6,0),r,m)
    if sp:
      for i in range(12):
        y=1-(i+.5)/6;q=math.sqrt(max(0,1-y*y));a=i*2.4;v=A(sin(a)*q,y,cos(a)*q);s.cone(A(0,L_+r*.6,0)+v*r*.8,A(0,L_+r*.6,0)+v*r*1.55,r*.26,.1,m)
def club(s,h,d,L_=15,m=None):
  m=m if m is not None else s.mat(WOOD);s.g('wpn')
  with W(s,h,d):s.cap((0,-3,0),(0,L_*.4,0),.8,1.2,m,k=1,disp=BARK,amp=.3,f=.5);s.cap((0,L_*.4,0),(0,L_,0),1.4,2.9,m,k=1.5,disp=BARK,amp=.6,f=.45);[s.cone((sin(a)*2,L_*(.7+.08*i),cos(a)*2),(sin(a)*4.4,L_*(.72+.08*i),cos(a)*4.4),.5,.08,s.metal(IRON)) for i,a in enumerate((0,1.6,3.1,4.7))]
def staff(s,h,d,L_=17,wd=None,orb=0x60e0a0,kind='orb',mt=None):
  wd=wd if wd is not None else s.mat(WOOD);mt=mt if mt is not None else s.metal(GOLD);s.g('wpn')
  with W(s,h,d):
    y0=-min(18,h[1]-1) if d[1]>.6 else -13;s.cap((0,y0,0),(0,L_*.6,0),.7,.8,wd,k=.5,disp=BARK,amp=.25,f=.5);s.cap((0,L_*.6,0),(0,L_-2,0),.8,1.0,wd,k=.5,disp=BARK,amp=.25,f=.5)
    if kind=='orb':
      for a in(0,2.1,4.2):s.bez((0,L_-3,0),(sin(a)*4,L_-1,cos(a)*4),(sin(a)*1.6,L_+4.5,cos(a)*1.6),.75,.2,mt)
      s.el((0,L_+1.2,0),2.0,s.glow(orb))
    elif kind=='skull':
      s.g('stk');b=s.mat(BONE);s.el((0,L_+1.6,.2),(2.3,2.3,2.6),b);s.el((0,L_,1.4),(1.6,1.2,1.3),b,k=.6);[s.el((x*.95,L_+1.5,2.3),(.62,.7,.7),s.glow(orb)) for x in(-1,1)];[s.bez((x*1.8,L_+2.8,0),(x*5,L_+4,0),(x*4,L_+8,0),.7,.12,b) for x in(-1,1)]
    elif kind=='moon':s.g('stk');s.tor((0,L_+3,0),3.4,.75,mt,R=rx(0)@rz(pi/2)@rx(0));s.el((0,L_+3,0),1.7,s.glow(orb))
    elif kind=='ice':s.g('stk');c=s.mat(0x9adcf8,spec=1,gloss=40,sss=.5);[s.cone((0,L_-2,0),(sin(a)*l*.45,L_+l,cos(a)*l*.45),1.2,.1,c) for a,l in((0,7),(1.9,5),(3.4,5.5),(5,4.5))];s.el((0,L_+1,0),1.2,s.glow(orb))
    elif kind=='cross':s.g('stk');s.box((0,L_+2,0),(.7,4.6,.7),mt,o=.3);s.box((0,L_+3,0),(.7,.8,3),mt,o=.3);s.tor((0,L_+3,0),2.3,.42,mt,R=rz(pi/2));s.el((0,L_+3,0),1.1,s.glow(orb))
def bow(s,h,m=None,str_=True,pull=None,P=None):
  m=m if m is not None else s.mat(WOOD);s.g('wpn');h=A(*h);t,b=h+A(0,11,-4),h+A(0,-11,-4);s.bez(h,h+A(0,7,2.4),t,1.0,.45,m);s.bez(h,h+A(0,-7,2.4),b,1.0,.45,m);s.tor(h,1.1,.42,s.metal(GOLD));st=s.mat(0xe8e0c8);q=A(*pull) if pull is not None else h+A(0,0,-4);s.cap(t,q,.22,.22,st);s.cap(b,q,.22,.22,st)
  if pull is not None:s.cap(q,h+A(0,0,6),.35,.35,s.mat(WOOD));s.cone(h+A(0,0,6),h+A(0,0,9.5),1.0,.08,s.metal(0xc8d2e4))
def shield(s,h,m,trim,kind='round',r=7,emb=None,yaw=-.35,z=2):
  s.g('shd');s.push(A(*h)+A(-1,0,z),ry(yaw))
  if kind=='round':
    s.el((0,0,0),(r,r,1.6),m,disp=NOISE,amp=.2,f=.4);s.tor((0,0,.3),r*.96,.75,trim,R=rx(pi/2));s.el((0,0,1.4),(r*.28,r*.28,1.4),trim)
    for i in range(6):a=i*pi/3;s.el((sin(a)*r*.68,cos(a)*r*.68,1.4),.55,trim)
  elif kind=='kite':
    s.el((0,1.5,0),(r*.82,r*.95,1.7),m,k=1);s.cone((0,0,-.1),(0,-r*1.55,-.4),r*.72,.3,m,k=1.6);s.tor((0,1.5,.2),r*.8,.65,trim,R=rx(pi/2));s.box((0,-.5,1.5),(.6,r*1.0,.5),trim,o=.2);s.box((0,1.8,1.6),(r*.6,.6,.5),trim,o=.2)
  elif kind=='tower':
    s.box((0,0,0),(r*.78,r*1.35,1.1),m,o=.7,disp=NOISE,amp=.15,f=.4);[s.box((x*r*.76,0,.4),(.6,r*1.36,.9),trim,o=.25) for x in(-1,1)];[s.box((0,y*r*1.3,.4),(r*.8,.6,.9),trim,o=.25) for y in(-1,1)]
  if emb is not None:s.el((0,0,2.1),(r*.32,r*.4,.9),emb)
  s.pop()
# ================= つばさ =================
def batwing(s,x,root,m,bn,spread=1.,flap=0.,sz=1.,name='w'):
  s.g(name+str(x));root=A(*root);a=flap;
  fw=.5*spread if x<0 else 0
  def pt(r,h,z):return root+A(x*r*(.35+.65*spread)*cos(a*.8),h+r*sin(a)*.9,z-(1-spread)*r*.5+fw*r)*A(sz,sz,sz)
  el=pt(9,7,-3);wr=pt(17,13,-2);tips=[pt(28,6,-8),pt(23,-3,-9),pt(15,-7,-9),pt(6,-7,-7)]
  s.cap(root,el,1.5*sz,1.1*sz,bn,k=.6);s.cap(el,wr,1.1*sz,.8*sz,bn,k=.6);s.cone(wr,wr+A(x*1.5,4,1)*sz,.7*sz,.1,bn)
  pr=root+A(0,-3,-3)*sz
  for i,t in enumerate(tips):
    s.cap(wr,t,.75*sz,.18*sz,bn,k=.3)
    if i:q=(tips[i-1]+t)/2*.72+wr*.28;s.tri(wr,tips[i-1],q,m,th=.3);s.tri(wr,q,t,m,th=.3)
  s.tri(el,wr,tips[-1],m,th=.3);s.tri(el,tips[-1],pr,m,th=.3);s.tri(root,el,pr,m,th=.3)
def birdwing(s,x,root,m,m2,spread=1.,flap=0.,sz=1.,tip=None,n=8):
  s.g('w%d'%x);root=A(*root);a=flap
  fw=.34*spread if x<0 else 0
  def pt(r,h,z):return root+A(x*r*(.3+.7*spread)*cos(a*.8),h+r*sin(a),z-(1-spread)*r*.75+fw*r)*sz
  wr=pt(11,4,1);tp=pt(20,5,-2);s.bez(root,pt(6,4,2),wr,2.6*sz,1.7*sz,m,k=1.2,disp=FEATH,amp=.6,f=.7);s.cap(wr,tp,1.7*sz,.8*sz,m,k=1,disp=FEATH,amp=.5,f=.8)
  for i in range(n):
    u=i/(n-1);b=lerp(root,wr,min(1,u*1.7)) if u<.6 else lerp(wr,tp,(u-.6)/.4);ln=(9+9*u)*sz;dr=A(x*(.12+.95*u*u)*(.4+.6*spread)*(1 if x>0 else .55),-.35+.12*u+sin(a)*.5*u,-1+.25*u);dr/=np.linalg.norm(dr);e=b+dr*ln
    s.bez(b,b+dr*ln*.5+A(0,.8,0),e,1.5*sz,.45*sz,tip if(tip is not None and u>.55) else m2,k=.35,bul=.5,disp=0);s.bez(b+A(0,.8,.6)*sz,b+dr*ln*.3+A(0,1.4,.4)*sz,b+dr*ln*.55+A(0,.7,0)*sz,1.4*sz,.5*sz,m,k=.4,bul=.4)
