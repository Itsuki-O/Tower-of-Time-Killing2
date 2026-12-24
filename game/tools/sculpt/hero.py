# 主人公(6つの服)を、これまでと同じ姿勢のまま新しい造形で作り直す
import sys,json,os,time
from rigs import *
import wp
from build import outline
nz=lambda v:np.asarray(v,float)/ (np.linalg.norm(v)+1e-9)
OF={'base':dict(hair=0x2446b4,hs=0x0c1648,skin=0xf6cfae,eye=0x2c68d8),
 'knight':dict(hair=0x9a6844,hs=0x3c2030,skin=0xf6cfae,eye=0x3c70c0),
 'mage':dict(hair=0xc0a4ec,hs=0x5a3c94,skin=0xf8d8c4,eye=0x9a50d8),
 'kimono':dict(hair=0x34304a,hs=0x0c0a1c,skin=0xf8d4bc,eye=0x3860c0),
 'coat':dict(hair=0xb03c2c,hs=0x4a1424,skin=0xf0c4a0,eye=0xc06a30),
 'noble':dict(hair=0xecc468,hs=0x8a5a34,skin=0xf8d4b8,eye=0x3c80d0)}
def build(s,p,O):
  C=OF[O];w=p['w'];ty=p['ty'];Y,ln,tw=p['Y'],p['ln'],p['tw'];fl,back=p['fl'],p['back'];K=p['K'] if isinstance(p['K'],dict) else {}
  def T(q,k=1.):r=ry(tw*k)@A(*q);return A(r[0],r[1]+Y,r[2]+ln*(q[1]-20)/22)
  RT=ry(tw);cl=dict(disp=CLOTH,amp=.45,f=.7);sk=s.mat(C['skin'],sh=shade(C['skin'],.7),sss=.8,hi=0xfff0dc);g=s.metal(0xe0ac48);lt=s.mat(0x7a4a2c,sh=0x2e1620);bt=s.mat(0x6a4028,sh=0x26141c)
  hip=A(*p['hip']);R,L=A(*p['R']),A(*p['L']);shR,shL=T((5.9,36.6,0)),T((-5.9,36.6,0));t=fl
  # --- 色
  red=s.mat(0xd03038,sh=0x5a0c28);gold=g
  if O=='base':top=s.mat(0x24708c,sh=0x0c2848);arm=s.mat(0xf4ecdc,sh=0x8a80a0);pant=s.mat(0x38344c,sh=0x120e22);cape=red
  if O=='knight':top=s.mat(0xd4dcee,spec=1,gloss=22,metal=.3,sh=0x4c5880);arm=top;pant=s.mat(0xb8c2d8,spec=.9,gloss=22,metal=.35,sh=0x3c466c);cape=s.mat(0x2c5cc8,sh=0x0c1c5a)
  if O=='mage':top=s.mat(0x5a34a8,sh=0x1c0c4c);arm=top;pant=s.mat(0x3a2468);cape=top
  if O=='kimono':top=s.mat(0x2850b8,sh=0x0c1850);arm=s.mat(0xf2f0f8,sh=0x8488b8);pant=top;cape=arm
  if O=='coat':top=s.mat(0x8a5434,sh=0x341620);arm=top;pant=s.mat(0x5a3c30,sh=0x20101a);cape=red
  if O=='noble':top=s.mat(0x322e3e,sh=0x0c0a16);arm=top;pant=s.mat(0x2a2634,sh=0x0c0a14);cape=red
  # --- 脚
  long_=O in('mage','kimono');yh=hip[1]
  for x,an in zip((-1,1),p['ank']):
    an=A(*an);H=A(x*2.9,yh,hip[2]);kn=ik(H,an,11.8,11.2,p['pole'] or (x*.12,.2,1));s.g('leg%d'%x);bu=nz(kn-an)
    if O=='knight':
      s.cap(H,kn,3.1,2.5,pant,k=.4);s.cap(kn,an,2.5,2.0,pant,k=.4);s.el(kn+A(0,0,1),(2.6,2.7,2.2),top,k=.2);s.cone(kn+A(0,.4,2),kn+A(0,1.6,3.6),1.3,.3,top,k=.3);s.el(an+A(0,-1.4,1.6),(2.5,1.9,3.9),top,k=.4);s.tor(an+bu*5,2.5,.45,g,R=basis(bu))
    else:
      s.cap(H,kn,3.2 if O!='coat' else 3.6,2.5,pant,k=.8,disp=CLOTH,amp=.3,f=.9);s.cap(kn,an,2.4,1.9,pant,k=.8,disp=CLOTH,amp=.25,f=.9)
      if O=='kimono':s.el(an+A(0,-1.6,1.4),(2.1,1.5,3.5),s.mat(0xf0ece8),k=.6);s.el(an+A(0,-2.8,1.4),(2.4,.7,3.8),lt)
      else:
        h=9.4 if O!='mage' else 5;s.cone(an+bu*h,an,2.75,2.25,bt,k=.5,disp=CLOTH,amp=.2,f=1);s.tor(an+bu*h,2.7,.6,lt,R=basis(bu));s.el(an+A(0,-1.4,1.7),(2.4,1.8,3.9),bt,k=.9);s.tor(an+bu*3.4,2.4,.4,lt,R=basis(bu));s.el(an+bu*3.4+A(x*1,0,2.2),.6,g)
  # --- 胴
  c0=A(hip[0],yh+.6,hip[2]);sway=(abs(sin(p['ph']))*.6 if p['walk'] else 0)
  s.g('body');s.el(c0,(4.7,3.4,3.9),pant if not long_ else top,k=1.4)
  s.push(T((0,30.6,.2)),RT@rx(ln*.02));s.el((0,2.4,0),(5.7,5.6,4.1),top,k=1.6,**(cl if O!='knight' else {}));s.el((0,-3.2,0),(4.6,4.8,3.6),top,k=2,**(cl if O!='knight' else {}))
  if O=='knight':[s.el((x*2.3,3,2.4),(2.6,2.9,1.9),top,k=.7) for x in(-1,1)]
  s.pop()
  def skirt(y0,y1,r0,r1,m,trim=None,front=None,name='sk',zb=1.):
    a=T((0,y0,0));b=A(a[0]*.6,y1+sway if y1<14 else y1+Y+sway,hip[2]*.6-back*.28-(1 if p['walk'] else 0));s.g(name);s.cone(b,a,r1,r0,m,k=.8,o=.6,disp=CLOTH,amp=.7,f=.55);u=nz(a-b)
    if trim is not None:s.tor(b+u*.8,r1*.985,.62,trim,R=basis(u))
    if front is not None:s.tri(a+RT@A(0,0,r0*.86),b+RT@A(-r1*.34,.4,r1*.96),b+RT@A(r1*.34,.4,r1*.96),front,th=.55)
    return a,b
  if O=='base':
    skirt(25.4,15.6,5.0,7.6,top,g)
    s.push(T((0,30.6,.2)),RT);s.g('trm');[s.cap((x*1.3,6.4,3.9),(x*1.5,-4,4.3),.45,.45,g) for x in(-1,1)];s.box((0,1.2,4.1),(.9,5,.5),s.mat(0xf4ecdc),o=.2);s.g('bld');s.cap((-5,6.6,2.6),(4,-4.4,3.9),.85,.85,lt);s.pop()
  if O=='knight':
    skirt(25.4,17.2,5.0,6.9,s.metal(0xa8b0c8),g);s.push(T((0,30.6,.2)),RT);s.g('trm');s.tor((0,7,.2),3.9,1.2,cape,k=.4);s.el((0,3.4,4.5),(1.1,1.4,.6),g);s.cap((0,-2,4.1),(0,1.4,4.6),.4,.4,g);s.pop();s.g('tab');a=T((0,24.8,4.8));s.tri(a+A(-2.6,0,0),a+A(2.6,0,0),a+A(0,-11,1.2),cape,th=.5)
  if O=='mage':
    skirt(27,3.4,4.8,10.2,top,g,s.mat(0xe8dcc8,sh=0x8a7a94));s.push(T((0,33.6,.2)),RT);s.g('mtl');s.cone((0,-1.8,0),(0,4.6,0),8.6,3.4,top,k=1,disp=CLOTH,amp=.6,f=.7);s.tor((0,-1.6,0),8.4,.55,g);s.g('gm');s.el((0,2.6,4.8),1.25,s.mat(0xb070ff,emi=.5,hi=0xffffff));s.tor((0,2.6,4.6),1.5,.4,g,R=rx(pi/2));s.pop()
  if O=='kimono':
    skirt(27,3.6,4.8,9.8,top,None,s.mat(0xf2f0f8,sh=0x8488b8));s.push(T((0,30.6,.2)),RT);s.g('trm');[s.cap((x*3.2,7,2.6),(-x*.6,-.4,4.4),.75,.75,arm) for x in(-1,1)];s.tor((0,-3.4,0),4.6,1.35,s.mat(0x1c2c78));s.el((0,-3.4,4.8),(1.3,1.3,.7),g);[s.bez((x*3.4,7,0),(x*6.4,2,-1),(x*5.4,-7,-2.4),2.2,2.6,arm,k=.8,disp=CLOTH,amp=.4,f=.7) for x in(-1,1)];s.pop()
  if O=='coat':
    a,b=T((0,27,0)),None;s.g('ct')
    for i in range(9):
      an_=pi*(.22+1.56*i/8);x,z=sin(an_),cos(an_);e=A(x*7.6*1.12-t*.4,8.4+Y+sway,z*6.6-back*(.9 if z<0 else .3));s.bez(T((x*4.2,28,z*3.4)),T((x*5.8,20,z*4.8)),e,2.4,2.5,top,k=1.4,disp=CLOTH,amp=.45,f=.8)
    s.push(T((0,30.6,.2)),RT);s.g('trm');s.box((0,2,4),(1.6,5,.5),s.mat(0xd8c4a0),o=.2);[s.cap((x*2,6.6,3.7),(x*1.7,-5,4.1),.7,.7,top) for x in(-1,1)];s.g('bld');s.cap((5,6.6,2.6),(-4,-4.4,3.9),.8,.8,lt);s.pop();s.push(T((0,35.4,-.2)),RT);s.g('mt');s.cone((0,-2.6,0),(0,3,0),7.8,3.8,top,k=1,disp=CLOTH,amp=.6,f=.7);s.pop()
  if O=='noble':
    s.g('tl')
    for i in range(7):
      an_=pi*(.36+1.28*i/6);x,z=sin(an_),cos(an_);e=A(x*6.8-t*.4,11+Y+sway,z*6-back*.8);s.bez(T((x*4.2,27,z*3.4)),T((x*5.4,20,z*4.6)),e,2.3,2.0,top,k=1.3,disp=CLOTH,amp=.4,f=.8);s.el(e,(1.4,.5,1.4),g,k=.3)
    s.push(T((0,30.6,.2)),RT);s.g('trm');[s.cap((x*2.0,6.4,3.7),(x*1.2,-5,4.1),.42,.42,g) for x in(-1,1)];s.box((0,3.4,4),(1.2,3,.5),s.mat(0xf4f0ec),o=.2);[s.el((x*1.9,y,4.3),.5,g) for x in(-1,1) for y in(0,-2.4)];s.pop()
  if O!='mage' and O!='kimono':
    s.push(T((0,25.2,.2)),RT);s.g('blt');s.tor((0,0,0),4.75,.95,lt);s.box((0,0,4.8),(1.2,1.1,.5),g,o=.2)
    if O in('base','coat'):s.el((4.6,-1,2),(1.6,2,1.5),lt)
    s.pop()
  # --- 腕
  for x,sh,h in((1,shR,R),(-1,shL,L)):
    el=ik(sh,h,8.7,8.2,(x*.7,-.6,-.4));s.g('arm%d'%x);dv=nz(h-el)
    if O=='knight':s.cap(sh,el,2.1,1.9,arm,k=.3);s.cap(lerp(el,h,.05),lerp(el,h,.85),2.3,2.0,arm,k=.3);s.el(el,2.1,g);s.g('pd%d'%x);[s.el(sh+RT@A(x*(.6+.3*i),1.2-1.5*i,0),(3.6-.3*i,2.4-.2*i,3.6-.3*i),top,k=.15,R=RT@rz(-x*.35)) for i in range(3)];s.tor(sh+RT@A(x*1.5,-2.2,0),2.9,.42,g,R=RT@rz(-x*.6));hand=top
    elif O in('mage','kimono'):s.cap(sh,el,2.4,2.4,arm,k=.8,disp=CLOTH,amp=.35,f=.9);s.cone(el,lerp(el,h,.92),2.3,4.2,arm,k=.8,disp=CLOTH,amp=.5,f=.9);s.tor(lerp(el,h,.9),4.05,.5,g if O=='mage' else top,R=basis(dv));hand=sk
    else:
      s.cap(sh,el,2.35,2.0,arm,k=.7,disp=CLOTH,amp=.3,f=1);s.cap(el,h,2.0,1.7,arm if O!='base' else sk,k=.7);hand=lt if O!='noble' else s.mat(0x2a2430)
      if O=='base':s.g('br%d'%x);s.cone(lerp(el,h,.25),lerp(el,h,.9),2.2,1.95,lt,disp=RIB,amp=.2,f=.6);s.tor(lerp(el,h,.3),2.15,.4,g,R=basis(dv));s.g('arm%d'%x)
      if O=='coat':s.cone(lerp(el,h,.45),lerp(el,h,.9),2.3,2.7,arm,k=.3);s.g('br%d'%x);s.tor(lerp(el,h,.86),2.3,.5,lt,R=basis(dv))
      if O=='noble':s.g('br%d'%x);s.tor(lerp(el,h,.8),1.9,.6,g,R=basis(dv));s.el(sh+RT@A(x*.8,1.4,0),(2.8,1.1,2.8),g,R=RT@rz(-x*.3))
    s.g('hd%d'%x);s.el(h,(1.75,1.75,1.75),hand);s.cap(h,h+dv*1.2,1.4,1.1,hand,k=.6)
  # --- マント・えり巻き
  def cp(xs,ytop,yb,m,r0=2.4,r1=3.0,wide=1.7,tr=None):
    s.g('cape');
    for x in xs:
      a=T((x*2.1,ytop,-2.9))
      if p.get('capeV'):b=a+A(x*(1.2+p['capeS']*.5),0,0)+A(*p['capeV'])
      else:b=A(a[0]+x*wide-t*.7,yb+Y+back*.7+(abs(x)%2)*.9,a[2]-5-back*1.15-t*.9)
      md=(a+b)/2+A(0,1.2,-2.2-back*.35+t*.5);s.bez(a,md,b,r0,r1*.62,m,k=1.7,bul=.35,disp=CLOTH,amp=.55,f=.7)
      if tr is not None:s.g('ctr');s.el(b,(1.5,.6,1.5),tr);s.g('cape')
  if O=='base':cp((-2,-1,0,1,2),35.6,9,cape)
  if O=='knight':cp((-2,-1,0,1,2),36,8,cape)
  if O=='noble':cp((-2,-1,0),36,12,cape)
  if O=='coat':cp((0,1),36,20,cape,1.7,1.4,2.2)
  if O in('base','coat','noble'):
    s.g('scf');s.push(T((0,37.4,.5)),RT);s.tor((0,0,0),3.7,1.9 if O!='noble' else 1.4,cape,k=1.2,disp=CLOTH,amp=.45,f=.8);
    if O!='noble':s.cone((0,-3,.4),(0,1,.4),6.6,3.8,cape,k=1.2,disp=CLOTH,amp=.55,f=.7)
    s.g('cls');s.el((-1.8,-1.6,5.4),1.15,g);s.pop()
  if O=='kimono':s.g('scf');s.push(T((0,37.4,.4)),RT);s.tor((0,0,0),3.0,1.3,top,k=1);s.pop()
  # --- 頭
  hy=p['HY'];hc=T((0,43.6,1.0+p['head']*-4),.8);s.g('nk');s.cap(T((0,36,.2)),hc+A(0,-3,-.6),1.8,1.7,sk);female=O in('mage','kimono')
  s.push(hc,ry(tw*.6+hy)@rx(-p['head']*.9+ln*.012),1.56);x_=p['x'];closed=p['blink'] or x_=='close' or ty=='sit'
  dk=s.mat(0x1c1020,spec=0);wh=s.mat(0xfaf6f2,sh=0xb8b0c4,sss=.6,spec=0);s.g('head');s.el((0,1,0),(4.2,4.3,4.2),sk,k=1);s.el((0,-1.6,1.1),(2.9,2.4,2.8),sk,k=1.8);s.el((0,-2.9,2.0),(1.2,.9,1.1),sk,k=1.1);s.el((0,-.6,4.2),(.4,.6,.5),sk,k=.5)
  ir=s.mat(shade(C['eye'],.8),sh=shade(C['eye'],.45),hi=C['eye'],spec=0);sh_=x_ in('shout','surprise');e_=1.15 if x_=='surprise' else .8 if x_ in('grim','grimt') else 1.;bt={'grim':.6,'grimt':.6,'sad':-.55,'sadt':-.55}.get(x_,0);by=.5 if x_=='surprise' else 0
  for x in(-1,1):
    s.el((x*4.1,.1,-.2),(.6,1.2,.9),sk,k=.4)
    if closed:s.bez((x*.95,.35,4.05),(x*1.8,-.15,3.9),(x*2.75,.45,3.2),.22,.2,dk)
    else:
      s.el((x*1.8,.35,3.45),(.98,1.05*e_,.7),wh);s.el((x*1.72,.2,3.95),(.72,1.0*e_,.42),ir);s.el((x*1.7,.0,4.22),(.4,.62,.22),dk);s.el((x*1.5,.75,4.3),(.26,.26,.12),wh);s.cap((x*.85,1.3*e_,4.05),(x*2.8,1.2*e_,3.15),.32,.38,dk)
    s.cap((x*.8,(2.4 if not sh_ else 2.2)-bt*.7+by,3.95),(x*2.7,2.6+bt*.4+by,3.2),.2,.16,s.mat(shade(C['hair'],.6)))
  if sh_:s.el((0,-2.0,3.75),(.6,.6,.35),s.mat(0x641420))
  elif x_ in('talk','grimt','sadt'):s.el((0,-1.98,3.78),(.62,.34,.32),s.mat(0x7a2430))
  elif x_=='smile':s.bez((-.95,-1.72,3.62),(0,-2.35,3.95),(.95,-1.72,3.62),.14,.14,s.mat(0x9a3a40))
  elif x_=='smilet':s.bez((-.95,-1.66,3.62),(0,-2.5,3.95),(.95,-1.66,3.62),.32,.32,s.mat(0x7a2430))
  else:s.bez((-.5,-1.95,3.78),(0,-1.98,4.0),(.5,-1.95,3.78),.1,.1,s.mat(0xb8645c,sss=.5))
  hr=s.mat(C['hair'],sh=C['hs'],spec=.35,gloss=16);HD=dict(k=.55);t2=(p['tf'] if p['tf'] is not None else fl*1.2+(2 if p['walk'] else 0)+(-tw*3 if ty=='atk' else 0))*.45;s.g('hair')
  def lk(a,m,b,r0=1.4,r1=.1):s.bez(a,m,b,r0,r1,hr,**HD)
  s.el((0,2.5,-.75),(4.75,4.35,4.75),hr,k=1)
  if O in('base','coat','noble'):
    for i in range(6):x=(i-2.5)*1.15;lk((x*.9,2,-3.6),(x*1.1,-.8,-4.9),(x*1.05+(.3 if i%2 else -.3),-3.4+abs(x)*.25+(i%2)*.6,-3.9),1.5,.25)
  if O in('base','coat'):
    k=1.15 if O=='coat' else 1.
    for i in range(13):a=pi*(.36+1.28*i/12);x,z=sin(a),cos(a);u=(i%3);lk((x*3.6,4.2,z*3.4),(x*5.6*k,3.6+u*.5,z*5.4*k),(x*(6.6+u*.5)*k,1.4+u*1.5-(1.8 if i%2 else 0),z*(6.4+u*.4)*k-.6),1.75,.1)
    for i in range(7):a=i*.9+.3;lk((sin(a)*1.8,5.2,cos(a)*1.6-1),(sin(a)*3.6,7.4,cos(a)*3-1.8),(sin(a)*5.4,6.8+(i%2)*1.5,cos(a)*3.8-3.4),2.1,.1)
    for i,(x,y) in enumerate(((-3.3,-.2),(-2,1.0),(-.7,-.3),(.7,1.1),(2,.1),(3.2,1.0))):lk((x*.55,6.2,1.6),(x*1.05,5.0,4.9),(x*1.15+.7,y+.9,4.75-abs(x)*.32),1.35,.1)
  if O=='knight':
    for i in range(11):a=pi*(.36+1.28*i/10);x,z=sin(a),cos(a);lk((x*3.7,4,z*3.5),(x*5.2,2.4,z*5.1),(x*(5.0+.4*(i%2)),-1.8+(i%3)*.8,z*5.2),1.7,.3)
    for i,(x,y) in enumerate(((-3.2,.3),(-1.8,1.2),(-.3,.9),(1.2,1.6),(2.6,1.0),(3.6,.2))):lk((x*.4-1,6.4,1.4),(x*1.0,5.4,4.7),(x*1.1+1,y+1,4.7-abs(x)*.3),1.4,.15)
    lk((-1,6.4,-1),(-2,8.4,-1.4),(-4,8,-2.4),1.2,.1)
  if O=='noble':
    for i in range(11):a=pi*(.36+1.28*i/10);x,z=sin(a),cos(a);lk((x*3.6,4,z*3.4),(x*4.9,2.2,z*4.9),(x*4.5,-1.2+(i%2)*.7,z*4.7),1.6,.4)
    for i,(x,y) in enumerate(((-3.4,-.4),(-2.2,.8),(-.8,1.6),(.8,2.2),(2.3,2.0),(3.5,1.0))):lk((1.6,6.3,1.2),(x*.9+.4,6.0,4.6),(x*1.12-.5,y+.8,4.75-abs(x)*.32),1.35,.12)
  if O in('mage','kimono'):
    ln_=17 if O=='mage' else 21
    for i in range(9):a=pi*(.42+1.16*i/8);x,z=sin(a),cos(a);lk((x*3.8,3,z*3.6),(x*5.4-t2*.4,-5,z*5-back*.25),(x*4.8-t2,-ln_*(1-.1*(i%2)),z*5.2-back*.55-1),1.9,.35)
    for x in(-1,1):lk((x*3.6,4,1.4),(x*4.7,-2,2.6),(x*4.2-t2*.3,-9.6,2.6),1.35,.2)
    for i in range(7):x=(i-3)*1.1;y=.9 if O=='kimono' else(-.1 if abs(x)>2 else 1.4);lk((x*.6,6.2,1.6),(x*1.02,5,4.9),(x*1.12,y+.9,4.8-abs(x)*.3),1.2,.25)
    if O=='kimono':
      s.g('rb');rb=s.mat(0xf4f6ff);[s.el((x*1.5-3.4,4.4,-4.2),(1.6,1.1,.8),rb,R=rz(x*.5)) for x in(-1,1)];s.el((-3.4,4.4,-4.6),.8,s.mat(0x3060d0));[s.bez((-3.4,4,-4.6),(-4.4+x,0,-5.4),(-4+x*1.6-t2*.4,-4,-6),.7,.4,s.mat(0x3060d0)) for x in(-.5,.7)]
    else:
      s.g('hat');hm=s.mat(0x5a34a8,sh=0x1c0c4c);s.push((0,4.9,-.4),rx(-.14));s.cone((0,-.4,0),(0,.3,0),9.6,9.2,hm,o=.3,disp=CLOTH,amp=.3,f=.5);s.tor((0,-.1,0),9.5,.42,g);s.bez((0,0,0),(0,8,-.6),(1.6-t2*.3,14.6,-5.4),5.0,.4,hm,k=1,disp=CLOTH,amp=.35,f=.6);s.g('hb');s.tor((0,1.4,0),4.6,.75,g);s.el((0,1.6,4.8),1.1,s.mat(0xb070ff,emi=.5,hi=0xffffff));s.el((1.6-t2*.3,14.6,-5.4),.9,g);s.pop()
  s.pop()
  if ty in('dodge','hurt') or p['ap']:return
  weapon(s,w,p,K,R,L)
def held(s,k,h,d,side=(0,0,1),sc=1.,off=(0,0,0),roll=0):
  wp.HELD[0]=True;s.push(h,basis(d,side)@ry(roll),sc);s.push(off);wp.E[k](s);s.pop();s.pop();wp.HELD[0]=False
GL=0xc0e8ff
def weapon(s,w,p,K,R,L):
  g=s.metal(0xe0ac48);d=nz(p['d']) if p['d'] else A(0,0,1);dL=nz(p['dL']) if p['dL'] else A(0,0,1);atk=p['ty']=='atk'
  if p['ty']=='sit':return held(s,'hero',A(11,2,-2),(.1,.05,1),(0,1,0))
  # 刃の広い面を見せる向き
  sd=(1,0,0) if abs(d[0])<.8 else(0,1,0)
  if w in('sword','hero'):held(s,w,R,d,sd,1.05 if w=='sword' else 1.15,(0,1.6,0),pi/2)
  elif w=='dagger':
    m=s.metal(0xc8d2e4);
    for h,dd,n in((R,d,'a'),(L,dL,'b')):
      s.g('dg'+n);s.push(h,basis(dd,(1,0,0)));s.cap((0,-2.6,0),(0,1.2,0),.75,.75,s.mat(0x5a2c20));s.box((0,1.6,0),(.8,.6,2.4),g,o=.3);s.bez((0,2,0),(0,8,.3),(0,14,-1),1.5,.12,wp.ST(s),bul=.4);s.pop()
  elif w in('spear',):held(s,w,R,d,sd,1.12,(0,3,0),pi/2)
  elif w=='hammer':held(s,w,R,d,sd,1.05,(0,9,0),pi/2)
  elif w=='axe':held(s,w,R,d,sd,1.0,(0,9,0),pi/2)
  elif w=='scythe':held(s,w,R,d,sd,1.15,(0,6,0),pi/2)
  elif w=='gunlance':
    held(s,w,R,d,sd,1.05,(0,4,0),pi/2)
    if K.get('fire'):s.g('fi');s.el(R+d*34,3.4,s.glow(0xffb050));s.el(R+d*37,2.0,s.glow(0xfff0b0))
  elif w=='umbrella':
    op=K.get('glow') or K.get('spin') is not None
    if not op:held(s,w,R,d,sd,1.0,(0,8,0))
    else:
      s.g('um');s.push(R,basis(d));s.cap((0,-7,0),(0,24,0),.6,.6,s.mat(0x6a4028));r=s.mat(0xd83858);wh=s.mat(0xf8e8e0)
      for i in range(10):a=i*.628;s.g('um%d'%i);s.tri((0,24,0),(sin(a)*12,17,cos(a)*12),(sin(a+.628)*12,17,cos(a+.628)*12),(r,wh)[i%2],th=.45)
      s.g('ue');s.cone((0,24,0),(0,28,0),.9,.1,g);s.tor((0,17,0),12,.4,g);s.pop()
  elif w=='staff':
    held(s,w,R,d,sd,1.05,(0,5,0))
    if K.get('glow'):s.g('gw');s.el(R+d*21,3.6,s.glow(0xb0e0ff))
  elif w=='brush':
    held(s,w,R,d,sd,1.15,(0,7,0))
    if K.get('ink'):s.g('ik');[s.el(R+d*(34-i*1.5)-A(0,i*1.4,i*2.2),1.5-i*.22,s.mat(0x28243c,spec=1.2,gloss=34)) for i in range(5)]
  elif w=='bow':
    aim=A(0,K['up'],1) if K.get('up') else A(*(K.get('aim') or (0,0,1)));fw=nz(aim);bu=nz(A(0,1,0)-fw*fw[1]);G=L;P=lambda u,f:G+bu*u+fw*f;wd=s.mat(0x9a5a2c,spec=.4);s.g('bw')
    for y in(-1,1):s.bez(P(0,0),P(y*9,2.8),P(y*16,-3.4),1.15,.55,wd,k=.4);s.bez(P(y*16,-3.4),P(y*17.6,-3.6),P(y*18.6,-1.8),.6,.25,g)
    s.g('bg');s.cap(P(-2,0),P(2,0),1.3,1.3,s.mat(0x3a5a9a));st=s.mat(0xf0e8d0);q=R if K.get('draw') else P(0,-4 if K.get('rel') else -3.4);s.g('st');s.cap(P(16.6,-3.6),q,.24,.24,st);s.cap(P(-16.6,-3.6),q,.24,.24,st)
    if K.get('draw'):s.cap(q,P(0,7),.4,.4,s.mat(0xc89a5c));s.cone(P(0,7),P(0,10.6),1.1,.08,wp.ST(s));[s.tri(q,q+fw*3,q+fw*.4+bu*y*1.6,s.mat(0xd83848),th=.25) for y in(-1,1)]
    T=lambda v:A(v[0],v[1]+p['Y'],v[2]);s.g('qv');s.cone(T((3.6,24,-5.4)),T((-2.6,38,-5.6)),1.7,2.1,s.mat(0x7a4a2c));[(s.cap(T((-2.6+i*.9,38,-5.6)),T((-3.8+i*1.2,43,-6)),.3,.3,wd),s.el(T((-3.8+i*1.2,43,-6)),(.7,1.4,.5),s.mat(0xe84848))) for i in range(3)]
  elif w=='gadget':
    s.push(R+d*2,basis(d,(0,1,0)));m=wp.ST(s);w_=s.mat(0x7a4a2a,pat=LINES,pf=.25,pa=.4,pc=0x4a2818);s.g('gb');s.box((0,0,0),(3.4,4.6,3.6),w_,o=.8);[s.box((0,y,0),(3.7,.7,3.9),g,o=.3) for y in(-3.6,3.6)];s.g('gt');s.cap((0,4,0),(0,13,0),2.3,2.1,m);[s.tor((0,y,0),2.4,.6,g) for y in(6,10,13.4)];s.el((0,14,0),1.5,s.mat(0x181420));s.g('ge');s.el((0,0,4),1.5,s.glow(0x60f0ff));s.tor((0,0,3.6),1.9,.5,g,R=rx(pi/2));from_=0;s.pop()
    if K.get('fire'):s.g('fi');s.el(R+d*19,3.2,s.glow(0xffb050));s.el(R+d*22,1.9,s.glow(0xfff0b0))
  elif w=='whip':
    l=s.mat(0x9a4a28,spec=.4);s.g('wg');s.cap(R-d*2.4,R+d*3,1.1,.95,s.mat(0x4a2418));s.tor(R+d*3,1.1,.4,g,R=basis(d));q=R+d*3;ex=1 if atk else .42;s.g('wh')
    for i in range(13):n=q+d*(2.5*ex+.6)+A(sin(i*.9+p['fl'])*(.5 if atk else 1.2),-(1.3 if ex<1 else .05*i),0);s.cap(q,n,.85-i*.045,.8-i*.045,l,k=.2);q=n
    s.cone(q,q+d*2.4,.8,.1,wp.ST(s))
  elif w=='fist':
    m=s.metal(0xa8b4cc)
    for h,n in((R,'a'),(L,'b')):s.g('fs'+n);s.el(h,(2.7,2.5,2.9),s.mat(0xb02c34),k=.4);s.el(h+A(0,.3,1.4),(2.5,2.2,1.9),m,k=.4);s.g('kn'+n);[s.cone(h+A(x*1.2,.8,2.6),h+A(x*1.3,1.1,4.6),.6,.08,g) for x in(-1.2,0,1.2)]
  elif w=='boomerang':
    c=R+d*2.4;s.push(c,basis(d,(1,0,0))@rz(.0)@ry(pi/2),.62);wp.E['boomerang'](s);s.pop()
  elif w=='tome':
    b=L if L is not None else R;s.push(b+A(0,2.2,2),ry(.25)@rx(-.55));cv=s.mat(0x5a2c9a);pg=s.mat(0xf4ead0,pat=LINES,pf=.5,pa=.35,pc=0xa8987c)
    for x in(-1,1):s.g('tm%d'%x);s.push((0,0,0),rz(x*.24));s.box((x*3.4,.5,0),(3.2,.6,4.4),pg,o=.25);s.box((x*3.5,-.4,0),(3.6,.35,4.8),cv,o=.2);s.el((x*6.4,-.3,4),(.7,.5,.7),g);s.pop()
    s.pop();s.g('tg');s.el(R+(d*3.5 if K.get('glow') else A(0,2.4,.6)),2.7 if K.get('glow') else 1.2,s.glow(0x90d8ff))
  elif w=='fan':
    s.push(R,basis(d,(1,0,0))@ry(pi/2),.86);s.push((0,9.6,0));wp.E['fan'](s);s.pop();s.pop()
  elif w=='kusari':
    m=wp.ST(s);s.g('kh');s.cap(R-d*2.6,R+d*6,.85,.8,s.mat(0x6a3a24),disp=RIB,amp=.15,f=.9);c=nz(np.cross(d,(1,0,0) if abs(d[0])<.9 else(0,1,0)));s.g('kb');s.bez(R+d*6,R+d*9.6-c*5,R+d*4-c*9.4,1.4,.1,m,bul=.4);s.el(R+d*6,1.1,g);a=R-d*2.6
    for i in range(11):u=(i+.5)/11;q=lerp(a,L,u)-A(0,sin(pi*u)*3.4,0);s.g('kc%d'%(i%2));s.tor(q,.72,.3,m,R=rx(i*1.57)@rz(i))
    s.g('kw');e=L+(nz(L-R)*4 if atk else A(0,-4,0));s.cap(L,e,.3,.3,m);s.el(e,1.9,s.metal(0x6a7490));[s.cone(e+v*1.4,e+v*3.2,.7,.08,m) for v in(A(1,0,0),A(-1,0,0),A(0,1,0),A(0,-1,0),A(0,0,1))]
  elif w=='shield':
    s.push(R+d*2.6,basis(A(0,1,0),nz(A(d[0],0,max(.05,d[2]) if abs(d[2])<.05 else d[2]))),.92);wp.E['shield'](s);s.pop()
  elif w=='harp':
    s.push(L+A(.4,8.4,2.4),ry(.9),.86);wp.E['harp'](s);s.pop()
    if K.get('glow'):s.g('hg');s.el(R,2,s.glow(0xfff0a0))
SC=1.2608695652173911
def fr(a):
  p,O,ups=a
  s=S();build(s,p,O);r,ox,oy=render(s,p['a'],.38,SC*ups,tones=9);r=np.pad(r,((2,2),(2,2),(0,0)));r=outline(r);i=Image.fromarray(r);b=i.getbbox();return r[b[1]:b[3],b[0]:b[2]],ox+2-b[0],oy+2-b[1]
if __name__=='__main__':
  D=json.load(open('/tmp/hd/pose_base.json'));o=[]
  if sys.argv[1]=='o':
    for O in OF:
      for n,i in(('sword|idle_f',0),('sword|idle_s',0),('sword|idle_b',0),('sword|walk_s',2),('sword|sword_0_s',2),('sword|sword_1_s',4),('cast_s',3),('win_f',3),('down_s',3),('hurt_s',0)):o.append(fr((D['fr'][D['L'][n][i]],O,1))[0])
    print(show(o,'/tmp/hd/h1.png',2,cols=10))
  else:
    for w in 'dagger,spear,bow,gadget,hammer,staff,brush,axe,boomerang,fan,fist,gunlance,harp,hero,kusari,scythe,shield,tome,umbrella,whip'.split(','):
      E=D if w+'|idle_f' in D['L'] else json.load(open('/tmp/hd/pose_%s.json'%w))
      for n,i in((w+'|idle_f',0),(w+'|idle_s',0),(w+'|%s_0_s'%w,3)):o.append(fr((E['fr'][E['L'][n][i]],'base',1))[0])
    print(show(o,'/tmp/hd/h2.png',2,cols=15))
