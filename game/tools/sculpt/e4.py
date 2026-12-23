from rigs import *
from e1 import cog,sword
from e2 import flame,horns
from e3 import spider
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
# ================= スライム =================
def slime(s,P,c,eye=0xffe040,k=1.,hi=None,crown_=None,D=None,pat=None,point=.0,spec=1.1,drip=True,bub=True,mouth=0x3a1430,emi=0):
  m=s.mat(c,spec=spec,gloss=38,sss=.75,hi=hi,emi=emi,**(pat or {}));mi=s.mat(shade(c,1.35),spec=1,gloss=30,sss=.8,emi=emi);hop=abs(sin(P.ph))*5 if P.ph is not None else 0;sq=(P.br*.05 if P.ph is None else -.14*cos(2*P.ph))-.34*P.w+.26*P.a+.2*P.h*0-.3*P.h-.6*P.d;sy,sx=1+sq,1-sq*.55;y=hop+P.a*2;z=P.a*9-P.w*3;D=D or {};s.push((0,y*k,z*k),rx(.18*P.a-.12*P.w),k)
  def e(x,yy,zz):return A(x*sx,yy*sy,zz*sx)
  s.g('bd');s.el(e(0,8.4,0),(11.6*sx,9*sy,10.8*sx),m,k=3,**D);s.el(e(0,4.2,0),(14*sx,4.6*sy,13*sx),m,k=4,**D)
  if point:s.bez(e(0,13,-.6),e(0,19,-1),e(1.5*sin(P.t),20+point,-3),6,.8,m,k=4,**D)
  if drip and hop<1:[s.el(e(sin(a)*13,1.4,cos(a)*12),(4.4,1.9,4.2),m,k=2.5) for a in np.arange(9)*.7+.2]
  s.g('fc')
  for x in(-1,1):s.el(e(x*4.4,9.6,9.4),(2.1,2.5*(1-.5*P.a-.5*P.h),1.6),s.mat(0x1c0c20));s.el(e(x*4.5,9.8,10.4),(1.45,1.8*(1-.5*P.a-.5*P.h),1.1),s.glow(eye));s.el(e(x*4.6,9.8,11.2),(.42,1.3*(1-.5*P.a-.5*P.h),.5),s.mat(0x1c0c20));s.cap(e(x*2.4,11.6,10),e(x*6.6,13.2,8.4),1.1,.8,m,k=.8)
  s.g('bd');s.el(e(0,5.2,11.8),(3.6+P.j,.7+P.j*2.2,2.4),s.mat(mouth),op=1,k=.6);s.g('th');[s.cone(e(x*1.8,6.2+P.j*1.4,11.2),e(x*1.8,4.4+P.j*1.0,11.8),.55,.08,s.mat(0xfff8e8)) for x in(-1,1)]
  if bub:s.g('bb');[s.el(e(sin(i*2.2+.6)*10.4,7+((i*3+P.t*1.2)%8),cos(i*2.2+.6)*8.6),.9+.35*(i%2),mi) for i in range(5)]
  s.pop();return m,lambda x,yy,zz:e(x,yy,zz)*k+A(0,y*k,z*k)
@en('slime')
def _(s,P):slime(s,P,0x58c860,point=1)
@en('R32_poisonSlime')
def _(s,P):
  m,e=slime(s,P,0x9a50c8,0xc8ff50,pat=dict(pat=SPOTS,pf=.2,pa=.55,pc=0x60b848),point=0);g=s.mat(0x70c850,spec=1,sss=.6);s.g('ps');[s.el(e(x,y,z),r,g) for x,y,z,r in((-3,17,-2,2.6),(3,17.6,0,2.0),(.4,18,-4,2.2),(8,13,4,1.5),(9.6,9,3,1.1))]
@en('R32_magmaSlime')
def _(s,P):
  m,e=slime(s,P,0xe05a24,0xfff0a0,spec=.6,pat=dict(pat=VEIN,pf=.13,pa=1,pc=0xffc840),D=dict(disp=ROCK,amp=.5,f=.35),emi=.15,mouth=0xffd060,point=0);s.g('cr');k=s.mat(0x3c2428);[s.el(e(sin(a)*8,14.4+cos(a*3)*1.4,cos(a)*7-1),(3.6,1.8,3.2),k,disp=ROCK,amp=.8,f=.5) for a in np.arange(5)*1.26];flame(s,e(0,16,-1),3.4,P,'mf',h=2.6)
@en('N88_inkBlob')
def _(s,P):
  m,e=slime(s,P,0x34304a,0x80a0ff,spec=1.4,point=0,mouth=0x9098d0);s.g('sp');i=s.mat(0x34304a,spec=1.4,gloss=38,sss=.6);[s.bez(e(sin(a)*8,8,cos(a)*8),e(sin(a)*16,14+3*sin(P.t+a*3),cos(a)*15),e(sin(a)*19,3,cos(a)*17),2.6,.9,i,k=1) for a in(.9,2.6,4.2,5.5)];s.g('pn');w=A(-2,15,-2);s.cap(w,w+A(-6,14,-5),.9,.7,s.mat(0xc83848));s.cone(w,w+A(1.3,-3.4,1),.9,.1,s.metal(0xd8c080))
@en('N42_tarMaw')
def _(s,P):
  m=s.mat(0x4c4638,spec=1.3,gloss=34,pat=GRAD,pf=0);hop=abs(sin(P.ph))*3 if P.ph is not None else 0;op=.35+.2*P.br+P.w*.6-P.a*.2+P.h*.2;s.push((0,hop-P.d*2,P.a*9-P.w*3),rx(-.2*P.w+.15*P.a));s.g('lo');s.el((0,6,0),(13,6.4,12),m,k=2,disp=NOISE,amp=.5,f=.3);s.el((0,9.4,1.5),(10.4,3.4,10.6),s.mat(0x7a2430),op=1);s.g('gm');s.el((0,8,1),(10.4,1.6,10),s.mat(0xa03848));s.bez((0,9,-2),(2,11,8),(3+sin(P.t)*2,6,18),3,1.4,s.mat(0xd86070,spec=.8),k=.4);tw=s.mat(0xf0e4c4,spec=.6)
  [s.cone((sin(a)*10.8,9.4,cos(a)*10),(sin(a)*10.2,13.6,cos(a)*9.4),1.5,.1,tw) for a in np.linspace(-1.9,1.9,11)];s.push((0,10,-7),rx(-op));s.g('up');s.el((0,4.4,7.4),(13,7.6,12),m,k=2,disp=NOISE,amp=.5,f=.3);s.el((0,-.6,9),(10.6,4,11),s.mat(0x7a2430),op=1);s.g('ut');[s.cone((sin(a)*10.6,.6,cos(a)*10+7.4),(sin(a)*10.2,-4,cos(a)*9.6+7.4),1.5,.1,tw) for a in np.linspace(-1.8,1.8,10)]
  for x in(-1,1):s.g('ey%d'%x);s.el((x*5.4,8.4,16),(2.4,1.9,1.8),s.mat(0x18100c));s.el((x*5.6,8.4,17.1),(1.7,1.3,1.1),s.glow(0xffd040))
  s.pop();s.pop();s.g('dr');[s.el((sin(a)*14.5,.8,cos(a)*13.5),(4.4,1.4,4),m,k=2) for a in np.arange(9)*.7]
@en('slimeKing')
def _(s,P):
  m,e=slime(s,P,0x4cc45c,k=2.5);g=s.metal(0xf0c040);s.push(e(0,16.6,-1),rx(.05),2.4);crown(s,g,0,3.9,7,5,s.glow(0xff4060),z=0);s.pop();s.g('mt');r=s.mat(0xb82c40,pat=GRAD,pf=0);[s.bez(e(sin(a)*8,14,cos(a)*8),e(sin(a)*15,9,cos(a)*14),e(sin(a)*16.6,1,cos(a)*15.6),8,7,r,k=3,disp=CLOTH,amp=.9,f=.3) for a in np.linspace(1.75,4.6,7)];s.g('er');[s.el(e(sin(a)*10,14.4,cos(a)*9.4),6,s.mat(0xf4f0ec),k=2,disp=FUR,amp=1.4,f=.4) for a in np.linspace(1.5,4.9,7)];h=e(15.5,9,4)+A(0,16*P.w,8*P.a);s.g('sc');s.cap(h+A(0,-19,0),h+A(0,24,0),1.4,1.4,g);s.el(h+A(0,27,0),4.4,s.glow(0xff5070));[s.tor(h+A(0,22,0),2.4,.8,g),s.el(h,(4,4,4),m)]
@en('R32_B_slimeEmperor')
def _(s,P):
  m,e=slime(s,P,0x2cae94,0xffd860,k=2.6,pat=dict(pat=VEIN,pf=.05,pa=.25,pc=0xa0ffe8));g=s.metal(0xf0c040);s.push(e(0,16.4,-1),rx(.05),2.7);crown(s,g,0,4,8,7,s.glow(0x60e0ff),z=0);s.g('cp');s.el((0,2.6,0),(3.5,3.6,3.5),s.mat(0x7a2a8a));s.el((0,6.6,0),1.1,g);s.pop();s.g('mn')
  for i in range(4):a=i*1.6+.5;p=e(sin(a)*18.5,2.6+abs(sin(P.t+i))*3,cos(a)*17);s.g('mn%d'%i);s.el(p,(6.4,5.4,6),m,k=1);[s.el(p+A(x*2.2,1.4,5),(1,1.3,.8),s.glow(0xffe060)) for x in(-1,1)]
# ================= 霊 =================
@en('ghost')
def _(s,P):
  m=s.mat(0xb8cce8,sss=.8,emi=.12,sh=0x4c62a0);y=16+sin(P.t)*1.4-P.d*10;s.push((0,y,P.a*8-P.w*3),rx(.3*P.a-.25*P.w+.3*P.d));s.g('bd');s.el((0,16,0),(5.6,6.2,5.4),m,k=2,disp=CLOTH,amp=.35,f=.6);s.cone((0,2,0),(0,14,0),8,5.2,m,k=3,disp=CLOTH,amp=.8,f=.5)
  for i in range(9):a=i*.7;q=sin(P.t+i*1.3)*1.4;s.bez((sin(a)*6,3,cos(a)*6),(sin(a)*8,-4,cos(a)*7-1),(sin(a)*7+q,-11-(i*5%4),cos(a)*6-3),2.8,.3,m,k=1.6,disp=CLOTH,amp=.4,f=.6)
  s.el((0,15.4,5),(3.6,4.4,3),s.mat(0x141c3c),op=1,k=.5);s.g('vd');s.el((0,15.4,1.8),(3.8,4.6,2.8),s.mat(0x141c3c));s.g('ey');[s.el((x*1.6,16.4,4.4),(.95,1.1,.6),s.glow(0x80f0ff)) for x in(-1,1)];s.el((0,13.6,4.4),(.8,.4+P.j*1.4,.5),s.glow(0x80f0ff))
  for x in(-1,1):h=lerp(lerp((x*8.6,8,7),(x*10,22,2),P.w),(x*5,12,14),P.a)+A(0,P.br,0);s.g('ar%d'%x);s.bez((x*4.6,11.4,0),(x*9,10,1),h,2.6,3.0,m,k=1.6,disp=CLOTH,amp=.5,f=.6);[s.cone(h,h+A(i*1.1,-1.4,4.4),.7,.12,m,k=.6) for i in(-1,0,1)]
  h=lerp(lerp((8.6,8,7),(10,22,2),P.w),(5,12,14),P.a)+A(0,-5.6,3);s.g('ln');g=s.metal(0x7a7060);s.cap(h+A(0,5,0),h+A(0,3,0),.35,.35,g);s.cone(h+A(0,2,0),h+A(0,3.6,0),2.6,.6,g);s.cone(h+A(0,-2.6,0),h+A(0,-1.8,0),2.2,2.2,g);s.cone(h+A(0,-1.8,0),h+A(0,2,0),1.6,1.6,s.glow(0x60f0d0));s.pop()
def spirit(s,P,c1,c2,c3,eye,kind):
  y=13+sin(P.t)*1.2-P.d*9;s.push((0,y,P.a*8-P.w*3),rx(.35*P.a-.3*P.w));m=s.mat(c1,emi=.55,hi=c2);m2=s.mat(c2,emi=.8,hi=0xffffff);s.g('bd');s.el((0,8,0),(5,6,4.8),m,k=2);s.el((0,14.5,.6),(4.6,4.6,4.4),m,k=2)
  for i in range(7):a=i*.9;q=sin(P.t*1+i*1.7)*1.8;s.bez((sin(a)*2.8,7,cos(a)*2.8),(sin(a)*6,0,cos(a)*5-1),(sin(a)*2.4+q,-9-(i%3)*1.5,cos(a)*2-3),2.8,.2,m,k=1.6)
  for i in range(7):a=i*.9+.4;q=sin(P.t+i*2.1)*1.6;s.bez((sin(a)*2.6,17,cos(a)*2.4-.6),(sin(a)*5.6,20,cos(a)*4.6-1.6),(sin(a)*2.6+q,24+(i*5%4)*1.4,cos(a)*2-3.6),2.2,.12,m if i%2 else m2,k=1.2)
  s.g('co');s.el((0,7.6,3.6),(2.4,3,2),m2)
  for x in(-1,1):h=lerp(lerp((x*9.4,7,5.6),(x*9,21,0),P.w),(x*5,10,13),P.a)+A(0,P.br,0);s.g('ar%d'%x);s.bez((x*4,11,0),(x*9,12,1),h,2,1.4,m,k=1);s.el(h,2.0,m2)
  s.g('fc');[s.el((x*1.8,15,4.2),(1.4,1.15,.9),s.mat(c3),R=rz(x*.35)) for x in(-1,1)];[s.el((x*1.8,15,4.9),(.95,.75,.5),s.glow(eye),R=rz(x*.35)) for x in(-1,1)];s.el((0,12.4,4.4),(1.6,.5+P.j*1.2,.8),s.mat(c3))
  if kind=='bolt':
    s.g('bz')
    for i in range(4):a=i*1.57+P.t*.3;c=A(sin(a)*11,9+4*cos(a*2),cos(a)*9);s.cap(c,c+A(1.6,-3,0),.5,.42,m2);s.cap(c+A(1.6,-3,0),c+A(-.6,-3.6,0),.42,.42,m2);s.cap(c+A(-.6,-3.6,0),c+A(1.2,-7,0),.45,.08,m2)
  else:s.g('em');[s.el((sin(P.t*.5+i*1.3)*10,4+i*5,cos(P.t*.5+i*1.3)*8),.75,m2) for i in range(5)]
  s.pop()
@en('fireSpirit')
def _(s,P):spirit(s,P,0xf05a20,0xffc040,0x5a1410,0xfff4b0,'ember')
@en('R32_thunderSpirit')
def _(s,P):spirit(s,P,0x3c58d0,0xffe860,0x101848,0xfff8a0,'bolt')
@en('N33_wisp')
def _(s,P):spirit(s,P,0x3c80e0,0xa8e8ff,0x10204c,0xf0ffff,'ember')
# ================= 植物 =================
def leaf(s,a,b,w,m,vm=None,up=2):
  a,b=A(*a),A(*b);s.bez(a,(a+b)/2+A(0,up,0),b,w*.4,.2,m,k=.6,bul=1.6)
@en('maneater')
def _(s,P):
  g=s.mat(0x3c8a3c,pat=STRIPE,pf=.15,pa=.35,pc=0x245a2c);lf=s.mat(0x58b048);r=s.mat(0xd83c78,pat=SPOTS,pf=.25,pa=.7,pc=0xffb0d0,spec=.5);q=sin(P.t if P.ph is None else P.ph)*1.4;hc=A(q,33-10*P.w-9*P.a-5*P.h-20*P.d+P.br,5-9*P.w+16*P.a);s.g('st');s.bez((0,1,-1),(-5,15,-10+4*P.a),hc+A(0,-2,-3),3,2.3,g,k=1);[s.cone(lerp(lerp((0,1,-1),(-5,15,-10),u),lerp((-5,15,-10),hc,u),u),lerp(lerp((0,1,-1),(-5,15,-10),u),lerp((-5,15,-10),hc,u),u)+A(4.4,1,1.6),.9,.08,s.mat(0xe8e0b0)) for u in(.25,.45,.65)]
  s.g('lf')
  for i in range(9):a=i*.7+.2;s.g('lf%d'%i);l=15 if i%2 else 12;leaf(s,(sin(a)*2,2,cos(a)*2),(sin(a)*l,1.2+(i%2)*2,cos(a)*l),3.6,lf if i%2 else g,up=5+(i%3))
  for x in(-1,1):h=A(x*12,17+P.w*10-P.a*5+P.br,4+P.a*10-P.w*3);s.g('ar%d'%x);s.bez((x*1,7,-3),(x*9,8,-2),h,1.7,.8,g,k=.8);leaf(s,h,h+A(x*5,3,6),3,lf)
  s.push(hc,ry(.42)@rx(-.1*P.w+.15*P.a+.2*P.h),1.05);op=.25+P.j*.9;D=dict(disp=NOISE,amp=.3,f=.5)
  for sg in(1,-1):s.push((0,0,-2),rx(-sg*op*.6));s.g('jw%d'%sg);s.el((0,sg*3.2,5),(8,5.2,8.6),r,k=1,**D);s.el((0,-sg*1.4,6.6),(6.8,3.6,8),s.mat(0x6a1434),op=1);s.g('tt%d'%sg);[s.cone((sin(a)*7,sg*.9,5+cos(a)*7.6),(sin(a)*6.8,-sg*2.6,5.6+cos(a)*7.8),.95,.07,s.mat(0xfff4dc)) for a in np.linspace(-1.7,1.7,9)];s.pop()
  s.g('tg');s.bez((0,-1,2),(0,1,10),(1+q,-3,15),1.7,.6,s.mat(0xff90a8,spec=.8));s.g('pt')
  for i in range(8):a=i*.785;leaf(s,(sin(a)*5,cos(a)*5,-1.6),(sin(a)*13,cos(a)*13,-4.6),4,s.mat(0xf070a0),up=0)
  s.pop()
@en('N33_myconid')
def _(s,P):
  st=s.mat(0xe8dcc0);cp=s.mat(0xc84434,pat=SPOTS,pf=.13,pa=1,pc=0xfff0e0,spec=.5);b=Bip(s,P,leg=8,tor=11,sw=6.2,hip=3.6,lt=2.4,style='claw',al=12);b.legs_(st,st,'cloth');b.arms_(st,st,'beast');s.g('chest')
  with b.torso():s.el((0,5,0),(6.6,8.4,6),st,k=2,disp=NOISE,amp=.4,f=.4);s.g('sk');[s.bez((sin(a)*4,11.6,cos(a)*4),(sin(a)*8,10.8,cos(a)*7.6),(sin(a)*8.4,7,cos(a)*8),1.8,.4,s.mat(0xf6eedc),k=1) for a in np.arange(9)*.7]
  with b.head(1.1):
    s.g('fc');s.el((0,2.4,0),(5,5,4.8),st,k=1);[s.el((x*1.9,3,4.2),(1,1.4,.7),s.mat(0x2a1820)) for x in(-1,1)];[s.el((x*1.9,3.2,4.8),(.5,.7,.3),s.glow(0xffc040)) for x in(-1,1)];s.el((0,.4,4.5),(1.6,.3+P.j,.6),s.mat(0x5a2430));s.g('cp');s.el((0,7.4,-.4),(12.4,8.4,12),cp,k=1);s.el((0,1,-.4),(14,7,14),cp,op=1,k=.8);s.g('gl');s.cone((0,7.4,-.4),(0,8.6,-.4),11.2,9,s.mat(0xe8c8a0,pat=VSTR,pf=.6,pa=.5,pc=0x9a6a50))
  s.g('bm');[(s.cap(b.T((x,9,-4)),b.T((x*1.4,13,-7)),.7,.6,st),s.el(b.T((x*1.4,14,-7)),(2.4,1.6,2.4),cp)) for x in(-4,4)]
@en('R32_B_worldTree')
def _(s,P):
  bk=s.mat(0x6a4a34,pat=VSTR,pf=.12,pa=.5,pc=0x38241c);D=dict(disp=BARK,amp=1.4,f=.28);pu=s.mat(0x8a4ab8,pat=SPOTS,pf=.18,pa=.6,pc=0xc080e8);t=P.t if P.ph is None else P.ph;ln=-3*P.w+8*P.a;s.g('tr');s.cone((0,0,0),(sin(t)*.6,42-P.d*8,ln),12,9,bk,k=3,o=2,**D);s.el((sin(t)*.6,42-P.d*8,ln),(10.4,8,10),bk,k=4,**D)
  for i in range(9):a=i*.7;w=sin(t+i)*1.6;s.g('rt%d'%i);s.bez((sin(a)*8,9,cos(a)*8),(sin(a)*18,9+w,cos(a)*17),(sin(a)*25,0,cos(a)*24),4.6,.8,bk,k=2,**{**D,'amp':.8})
  s.g('br')
  for x in(-1,1):h=lerp(lerp((x*25,26,12),(x*24,64,-4),P.w),(x*11,20,30),P.a)+A(0,P.br,0);m=A(x*22,42+P.w*10,2);s.g('ar%d'%x);s.bez((x*8,38,0),m,h,5.4,3.2,bk,k=2,**{**D,'amp':.9});[s.bez(h,h+A(x*i*2,-3,6),h+A(x*i*3,-8+abs(i)*2,9),1.9,.2,bk,k=1) for i in(-1,0,1)];s.el(m+A(0,4,0),(6.4,4.6,6),pu,disp=FEATH,amp=1.4,f=.35)
  s.g('cn');c=A(sin(t)*1.2,60-P.d*14,ln-1);[s.g('cn%d'%i) and s.el(c+A(*p),r,(pu,s.mat(0x7238a0,pat=SPOTS,pf=.18,pa=.5,pc=0xb070e0))[i%2],k=2,disp=FEATH,amp=2,f=.28) for i,(p,r) in enumerate((((0,6,0),(18,11,17)),((-15,0,2),(12,8,12)),((15,0,-2),(12,8,12)),((4,-1,14),(12,7.6,10)),((-4,1,-14),(13,9,11)),((0,13,-2),(11,8,11))))]
  s.g('tr');s.push((0,30,ln+9.6),ry(.3));dk=s.mat(0x180a14);
  for x in(-1,1):s.el((x*4.6,7,1.4),(3,2,3.4),dk,op=1,k=.8,R=rz(x*.4))
  s.el((0,-3.4,2),(5.6,2.6+P.j*3.4,4),dk,op=1,k=1);s.g('in');s.el((0,2,-3),(8,12,3),dk);s.g('ey');[s.el((x*4.6,7,1.2),(1.7,1.2,1),s.glow(0xd070ff),R=rz(x*.4)) for x in(-1,1)];[s.cone((i*2,-1+P.j*2.4,1.6),(i*2,-3.4+P.j*1.4,2),.8,.1,bk) for i in(-2,-1,0,1,2)];[s.cone((i*2+1,-6-P.j*3,1.6),(i*2+1,-3.8-P.j*2,2),.8,.1,bk) for i in(-2,-1,0,1)];s.pop()
  s.g('fr');[(s.cap(c+A(x,-6,z),c+A(x,-12,z),.3,.3,bk),s.el(c+A(x,-14+sin(t+x)*.5,z),(1.9,2.4,1.9),s.glow(0xffb0f0))) for x,z in((-13,10),(9,17),(18,4),(-2,18))]
@en('B_nursery')
def _(s,P):
  t=P.t if P.ph is None else P.ph;gr=s.mat(0x4c9440,pat=STRIPE,pf=.08,pa=.4,pc=0x2c5a2c);pu=s.mat(0x7a3c68,pat=VEIN,pf=.08,pa=.5,pc=0xd070a0,spec=.6);y=28-P.d*12+P.br;k=2.
  for i in range(8):
    a=i*.785+.2;w=sin(t+i*1.4);r=26+(i%2)*6;s.g('st%d'%i);f=A(sin(a)*r,1.5,cos(a)*r);tp=A(sin(a)*(r+3)+w*3,66+(i%3)*8-P.d*30+P.w*6,cos(a)*(r+1))+(A(-sin(a)*12,-22,14) if P.a else A(0,0,0))*P.a;s.bez(f,A(sin(a)*(r+9),34,cos(a)*(r+9)),tp,4,2.2,gr,k=1.5,disp=BARK,amp=.4,f=.4);s.el(tp+A(0,3,0),(5.4,5.8,5.4),s.mat(0x90e050,emi=.35,spec=.8,hi=0xf0ffb0));[leaf(s,tp+A(0,-1,0),tp+A(sin(b)*9,-3,cos(b)*9),3,s.mat(0x5cb048),up=2) for b in(0,2.1,4.2)]
  s.g('rt');[s.bez((sin(a)*8,10,cos(a)*8),(sin(a)*19,9+sin(t+a*3)*2,cos(a)*18),(sin(a)*25,1,cos(a)*24),5,1,s.mat(0x5a2c50),k=2,disp=BARK,amp=.6,f=.4) for a in np.arange(10)*.63];s.push((0,y,P.a*6-P.w*4),ry(.3)@rx(-.1*P.w+.12*P.a));op=.18+P.j*.7
  for sg in(1,-1):s.push((0,0,-6),rx(-sg*op*.6));s.g('jw%d'%sg);s.el((0,sg*8,7),(21,13.6,19),pu,k=2,disp=RIB,amp=.8,f=.16);s.el((0,-sg*3,11),(17.6,9,17),s.mat(0x4a1030),op=1);s.g('tt%d'%sg);[s.cone((sin(a)*18.6,sg*2.6,7+cos(a)*17),(sin(a)*18.4,-sg*5,8+cos(a)*17.4),2.1,.12,s.mat(0xf8ecd0)) for a in np.linspace(-1.7,1.7,11)];s.pop()
  s.g('ey');[(s.el((x,15+op*8-abs(x)*.25,17-abs(x)*.35),(3.2,2.7,2),s.mat(0x200c18)),s.el((x,15+op*8-abs(x)*.25,18.8-abs(x)*.35),(2.2,1.8,1.2),s.glow(0xb0ff50))) for x in(-12,-4,4,12)];s.g('cr');[leaf(s,(sin(a)*7,20+op*8,cos(a)*7),(sin(a)*17,31+op*8,cos(a)*15),6,s.mat(0xd05890),up=1) for a in np.arange(8)*.785];s.pop()
# ================= 触手 =================
def tent(s,P,o,n,m,sk,r0,ln,k,t,spread=1.,up=.6,D=None,tip=None,rise=0):
  for i in range(n):
    a=i/n*2*pi+.25;w=sin(t+i*1.7);f=A(sin(a)*ln*spread*k,1.2*k,cos(a)*ln*spread*k);
    if P.a and cos(a-.4)>.2:f=f+A(0,3,12)*k*P.a
    if P.w and cos(a-.4)>.2:f=f+A(sin(a)*3,20*k,-2)*P.w
    f=f+A(w*2*k,(abs(w)*1.4+rise)*k,0);a0=o+A(sin(a)*r0*1.6,-1,cos(a)*r0*1.6)*k;md=(a0+f)/2+A(sin(a)*3,ln*up+w*1.5,cos(a)*3)*k;s.g('tc%d'%i);s.bez(a0,md,f,r0*k,.5*k,m,k=1.5*k,**(D or {}));e=f+A(sin(a+1)*3,2+w,cos(a+1)*3)*k;s.bez(f,f+A(sin(a)*3,.4,cos(a)*3)*k,e,.62*k,.15*k,m,k=.4*k)
    for j in range(4):
      u=.35+j*.17;p=lerp(lerp(a0,md,u),lerp(md,f,u),u);s.el(p+A(sin(a)*.2,-r0*(1-u)*.8-.2,cos(a)*.2)*k+A(.7,0,.7)*r0*(1-u)*.8*k,(.95-.12*j)*k,sk)
    if tip is not None:s.el(e,.9*k,tip)
@en('tentacle')
def _(s,P):
  t=P.t if P.ph is None else P.ph;m=s.mat(0x6a3a80,spec=.7,gloss=22,pat=SPOTS,pf=.2,pa=.5,pc=0xc070a8);o=A(0,24+P.br-P.d*12-P.h*3,P.a*6-P.w*3);tent(s,P,o,8,m,s.mat(0xe0a0c0),3.4,19,1,t,D=dict(disp=NOISE,amp=.25,f=.6));s.push(o,ry(.3)@rx(-.2*P.w+.2*P.a));s.g('hd');s.el((0,9,-2),(11.5,12.5,11.5),m,k=2,disp=NOISE,amp=.5,f=.3);s.el((0,-1,1),(9,6.4,8.6),m,k=3);s.el((0,-.4,10),(5,2.4+P.j*2.6,5),s.mat(0x380c28),op=1,k=.8);s.g('tt');[s.cone((sin(a)*4.4,-.4+cos(a)*(2.4+P.j*2.4),8.6),(sin(a)*2,-.4+cos(a)*(1+P.j*1.2),9.6),.75,.07,s.mat(0xfff0dc)) for a in np.arange(12)*.524]
  s.g('ey');[(s.el((x,y,z),r*1.25,s.mat(0x200c28)),s.el((x*1.03,y,z+r*.6),r,s.glow(0xffe040)),s.el((x*1.05,y,z+r*1.4),(r*.22,r*.7,r*.4),s.mat(0x180818))) for x,y,z,r in((-4,8,8.6,1.9),(4,8,8.6,1.9),(-7.4,12.6,5.4,1.3),(7.4,12.6,5.4,1.3),(0,13.4,8.4,1.4))];s.pop()
@en('N88_inkKraken')
def _(s,P):
  t=P.t if P.ph is None else P.ph;m=s.mat(0x3a3458,spec=.9,gloss=26,pat=SPOTS,pf=.1,pa=.6,pc=0x2c7a8c);cy=s.glow(0x60f0e0);k=2.1;o=A(0,25*k*.9+P.br-P.d*24-P.h*5,P.a*10-P.w*6);tent(s,P,o,9,m,s.mat(0x9a90c8),3.8,24,k,t,1.0,.62,D=dict(disp=NOISE,amp=.4,f=.3),tip=cy);s.push(o,ry(.3)@rx(-.25*P.w+.2*P.a),k);s.g('hd');s.el((0,2,0),(9.4,7,8.6),m,k=3);s.cone((0,4,-1),(0,25,-6),9.6,4.6,m,k=3,o=3,disp=RIB,amp=.3,f=.2);s.el((0,27,-6.4),(5,5,5),m,k=3);[s.g('fn%d'%x) and s.tri((x*4,28,-7),(x*15,20,-8),(x*7,15,-5),m,th=.8,disp=RIB,amp=.2,f=.4) for x in(-1,1)]
  s.g('ey');[(s.el((x*6.6,4,6),(2.6,3,2.2),s.mat(0x100c20)),s.el((x*7,4,7.4),(1.9,2.2,1.6),s.glow(0xffe050)),s.el((x*7.3,4,8.7),(.5,1.7,.6),s.mat(0x100818))) for x in(-1,1)];s.g('bk');s.cone((0,-1,7.4),(0,-4.4-P.j,10.6),2.4,.2,s.mat(0xe0b050,spec=.8));s.g('gl');[s.el((sin(a)*8.4,8+i*3.2,cos(a)*7.6-i*.5),1,cy) for i,a in enumerate((.3,1.0,-.4,.7,.1,1.3))];s.pop()
@en('N88_starJelly')
def _(s,P):
  t=P.t if P.ph is None else P.ph;p=1+.07*sin(t)-.12*P.a+.1*P.w;y=24+sin(t)*1.4-P.d*14+P.w*4-P.a*6;m=s.mat(0x6c88e4,spec=1.1,gloss=36,sss=.8,pat=DOTS,pf=.16,pa=.9,pc=0xffe880);l=s.mat(0xb4ccff,spec=.6,sss=.8,emi=.2);s.push((0,y,P.a*5-P.w*3),rx(.2*P.a-.15*P.w))
  for i in range(9):a=i*.7;s.g('tn%d'%i);w=sin(t+i*1.3)*2;s.bez((sin(a)*7,0,cos(a)*7),(sin(a)*8+w,-9,cos(a)*8),(sin(a)*6-w,-20-(i%3)*2+P.a*8,cos(a)*6+P.a*9),1.3,.3,l,k=.5)
  s.g('or');[s.bez((x,0,z),(x+sin(t+x)*2,-7,z),(x-1,-14,z),2.2,.5,s.mat(0xf0a0e0,emi=.25,sss=.6),k=1,disp=NOISE,amp=.6,f=.6) for x,z in((-2,1),(2,1),(0,-2))];s.g('bl');s.el((0,1.4,0),(11.4*p,9.4/p,11.4*p),m,k=1);s.el((0,-6.4,0),(12,6.2,12),m,op=1,k=1);[s.el((sin(a)*10.6*p,-.4,cos(a)*10.6*p),(2.2,1.7,2.2),m,k=1.4) for a in np.arange(12)*.524]
  s.g('fc');s.push((0,2.4,0),ry(.42));[(s.el((x*3.4,1,10.6*p),(1.2,1.7,.9),s.mat(0x141c50)),s.el((x*3.2,1.7,11.4*p),(.5,.6,.3),s.glow(0xffffff))) for x in(-1,1)];s.pop();s.g('st');[s.cone((0,10,0),(sin(a)*4.4,10+cos(a)*4.4,0),1.3,.1,s.glow(0xffe870)) for a in np.arange(5)*1.257];s.pop()
# ================= 目玉 =================
def eyeball(s,c,r,iris,look,P,vein=True,lid=None,nm='eb',slit=True,white=0xf0e8e4):
  c=A(*c);l=A(*look);l/=np.linalg.norm(l);R=basis(np.cross(np.cross(l,(0,1,0)),l) if 1 else (0,1,0),l);R=np.array([np.cross(R[:,1],l),R[:,1],l]).T;s.g(nm);s.push(c,R);s.el((0,0,0),r,s.mat(white,spec=1,gloss=36,sss=.4,**(dict(pat=VEIN,pf=.9/r,pa=.7,pc=0xd03848) if vein else {})),k=0);s.g(nm+'i');s.el((0,0,r*.55),(r*.6,r*.6,r*.52),s.mat(iris,spec=1,gloss=30,hi=shade(iris,1.7),emi=.25));q=.22 if slit else .32;s.el((0,0,r*.82),(r*(q if slit else .3),r*(.46 if slit else .3),r*.3),s.mat(0x0c0810));s.el((-r*.22,r*.28,r*1.02),(r*.13,r*.13,r*.08),s.glow(0xffffff))
  if lid is not None:
    bl=.25+.5*P.w*0+.4*P.h+.35*P.a*0;s.g(nm+'l');s.el((0,0,0),r*1.12,lid,disp=NOISE,amp=r*.03,f=2/r);s.el((0,-r*(.1+bl*.0),r*.9),(r*1.0,r*(.86-bl*.8),r*1.0),lid,op=1,k=r*.06)
  s.pop()
def darkeye(s,P,k,main=True):
  t=P.t if P.ph is None else P.ph;m=s.mat(0x2c2038,spec=.7,gloss=20,pat=VEIN,pf=.1/k*1.6,pa=.6,pc=0x8a2040);y=(26+sin(t)*1.6-P.d*12)*k;o=A(0,y,(P.a*8-P.w*5)*k);s.push(o,rx(-.2*P.w+.2*P.a),k);s.g('bd');s.el((0,0,0),(12.4,12,12),m,k=2,disp=NOISE,amp=.6,f=.35);ld=ry(.5)@A(0,0,1);s.pop();s.push(o+A(0,0,0),ry(.5)@rx(-.1*P.w),k);s.g('bd');s.el((0,0,11),(9,6.4+P.j*1.4-P.h*3,6),m,op=1,k=1);eyeball(s,(0,0,4.6),8.4,0xe02838,(0,0,1),P,white=0xf4e0dc);s.pop();s.push(o,rx(-.2*P.w+.2*P.a),k);D=dict(disp=NOISE,amp=.2,f=.6)
  for i in range(11):a=i*.571+.3;b=(.4,.95,.65)[i%3];d=A(sin(a)*cos(b),sin(b),cos(a)*cos(b));
  for i in range(14):
    a=i*2.4;v=.95-i*.075;q=math.sqrt(max(0,1-v*v));d=A(sin(a)*q,v,cos(a)*q)
    if d.dot(A(.48,0,.88))>.72:continue
    w=sin(t+i)*.8;s.g('sp%d'%i);s.bez(d*10.4,d*16+A(0,1.4,0),d*(22+w)+A(0,2.6+w,0),2.5,.14,m,k=1.4)
    if i%3==0:s.el(d*12.2+A(0,-1,0),1.3,s.glow(0xff4050))
  for i in range(9):a=i*.7;w=sin(t+i*1.5)*2.4;s.g('tn%d'%i);s.bez((sin(a)*6,-8,cos(a)*6),(sin(a)*11+w,-16,cos(a)*9),(sin(a)*7-w,-24+(i%3)*2+P.a*6,cos(a)*7+P.a*10*(cos(a)>0)),2.3,.25,m,k=1.4)
  s.pop()
@en('B_bloodEye')
def _(s,P):darkeye(s,P,2.4)
@en('B_eyelet')
def _(s,P):darkeye(s,P,1.15)
@en('B_observer')
def _(s,P):
  t=P.t if P.ph is None else P.ph;c=s.mat(0x9298ac,sh=0x3c4068);y=54+sin(t)*2.4-P.d*24;s.push((0,y,P.a*10-P.w*6),rx(-.12*P.w+.12*P.a))
  for i in range(17):a=i*.74;r=24+(i%3)*3;s.g('cl');s.el((sin(a)*r,-6+(i*7%5)*1.6+sin(t+i)*.6,cos(a)*r*.72-3),(11-(i%3)*1.4,9-(i%2)*1.4,10),c,k=1.6,disp=NOISE,amp=.6,f=.2)
  s.el((0,-6,-3),(26,10,18),c,k=3);s.push((0,0,0),ry(.45));eyeball(s,(0,7,4),21,0x3078f0,(0,-.02,1),P,vein=False,lid=None,nm='me',slit=False,white=0xf8f8ff);s.g('ld');ld=s.mat(0x787e98);s.el((0,8,3.4),(23,23,22.6),ld,disp=NOISE,amp=.5,f=.2);s.el((0,3-P.h*8,14),(24,19-P.h*9+P.w*2,30),ld,op=1,k=1.4);s.el((0,-14,3),(30,12,30),ld,op=1);s.pop();g=s.metal(0xe0c060);s.g('sc');q=A(-6,20,24);s.pop()
  e=s.glow(0xffe860)
  for i in range(5):a=(i-2)*.62+.35;z=A(sin(a)*24,y-14,cos(a)*17);l=11+P.a*7;s.g('bz%d'%i);w=(i%2)*2-1;s.cap(z,z+A(3*w,-l*.8,0),1.3,1.1,e);s.cap(z+A(3*w,-l*.8,0),z+A(-2.4*w,-l*1.0,0),1.1,1.1,e);s.cap(z+A(-2.4*w,-l*1.0,0),z+A(1.6*w,-l*2.2,0),1.1,.2,e)
@en('B_eyes')
def _(s,P):
  t=P.t if P.ph is None else P.ph;m=s.mat(0x44304c,spec=.5,pat=VEIN,pf=.05,pa=.5,pc=0xa03060);g=s.metal(0xe0b858);y=46+sin(t)*2-P.d*22;s.push((0,y,P.a*12-P.w*6),rx(-.15*P.w+.15*P.a));s.g('bd');s.el((0,0,0),(23,20,21),m,k=3,disp=WART,amp=1.2,f=.25);eyeball(s,A(11,1,17),10,0xe04030,(.55,0,.83),P,lid=m,nm='e0')
  for i,(d,r,c) in enumerate(((A(-.35,.3,.88),6.4,0xf0b020),(A(.9,.45,.2),6,0xf0b020),(A(.25,.86,.5),5.6,0x40c0f0),(A(.0,-.62,.8),5,0x60d060),(A(.86,-.5,.35),4.6,0xc060f0),(A(-.75,.75,.2),5,0xe04030),(A(.62,.78,-.1),4,0xf0b020))):d=d/np.linalg.norm(d);eyeball(s,d*A(21,18.6,19.4),r,c,d*A(1,1,1)+A(.35,0,.35),P,nm='e%d'%(i+1),lid=m)
  for i in range(13):
    a=i*2.4;v=.9-i*.12;q=math.sqrt(max(0,1-v*v));d=A(sin(a)*q,v,cos(a)*q)
    if d.dot(A(.6,.1,.79))>.35:continue
    s.g('sp%d'%i);s.bez(d*19,d*32,d*(45+2*sin(t+i))+A(0,3,0),3.4,.2,m,k=2,disp=RIB,amp=.3,f=.4)
  [s.tor((0,0,0),32+i*4,1.1,g,R=rx(.35+i*.5)@rz(.3-i*.7+sin(t)*.05)) for i in range(2) if not s.g('rg%d'%i) is None];s.pop()
# ================= 装置・物 =================
@en('B_core')
def _(s,P):
  t=P.t if P.ph is None else P.ph;st=s.mat(0x54464c,pat=VEIN,pf=.07,pa=.95,pc=0xff7a30);D=dict(disp=ROCK,amp=1.2,f=.18);cr=s.mat(0xff7030,emi=.55,spec=1.2,gloss=40,hi=0xfff0a0);s.g('bs');[s.box((0,4+i*8,0),(30-i*7,4.6,30-i*7),st,o=1.6,**D) for i in range(3)]
  for x in(-1,1):
    for z in(-1,1):s.g('pl%d%d'%(x,z));s.cone((x*22,6,z*22),(x*19,46-P.d*10,z*19),5.4,3,st,k=1,o=1,**D);s.cone((x*19,46-P.d*10,z*19),(x*17,56-P.d*10,z*17),3,.3,cr)
  y=54+sin(t)*2.4-P.d*24+P.w*6;R=ry(t*.25+.4);s.g('cr');sc=1+.12*P.w+.05*P.br;s.push((0,y,0),R,sc);s.cone((0,0,0),(0,27,0),11.6,.4,cr,o=.1);s.cone((0,0,0),(0,-20,0),11.6,.4,cr,o=.1);s.pop();s.g('ey');e=A(.68,0,.73);s.el(A(0,y+2,0)+e*9,(5,5.6,5),s.mat(0x4a1410),R=ry(.75));s.el(A(0,y+2,0)+e*11.6,(3,4,3),s.glow(0xfff0a0),R=ry(.75));s.el(A(0,y+2,0)+e*14.4,(.8,2.8,.8),s.mat(0x3a1008),R=ry(.75))
  s.g('rg');s.tor((0,y,0),20+P.a*8,1.2,s.metal(0xd89040),R=rx(.3+sin(t)*.1)@rz(.2));[s.g('sh%d'%i) and s.cone(A(sin(t*.3+i*1.05)*(26+P.a*10),y+sin(i*2)*9,cos(t*.3+i*1.05)*(24+P.a*10)),A(sin(t*.3+i*1.05)*(26+P.a*10),y+sin(i*2)*9+9,cos(t*.3+i*1.05)*(24+P.a*10)),3,.2,st) for i in range(6)]
@en('B_engine')
def _(s,P):
  t=P.t if P.ph is None else P.ph;m=s.metal(0x4c5468);lt=s.glow(0x50e8ff);tr=s.metal(0xa8b4c8);y=62+sin(t)*1.4-P.d*20;s.g('ft');s.cone((0,0,0),(0,6,0),22,18,m,o=1.6);s.cone((0,6,0),(0,26-P.d*10,0),8,6,m,o=1);s.tor((0,7,0),18,1.4,tr);[s.g('cb%d'%i) and s.bez((sin(a)*17,4,cos(a)*17),(sin(a)*20,24,cos(a)*18),(sin(a)*11,36-P.d*10,cos(a)*8),2,1.8,s.mat(0x28242e),disp=RIB,amp=.3,f=.5) for i,a in enumerate((.3,1.5,2.7,3.9,5.1))]
  s.push((0,y,P.a*6-P.w*4),ry(.4)@rx(-.1*P.w+.12*P.a));s.g('bd');s.cone((0,0,-9),(0,0,9),1,1,m) if 0 else None
  for sg in(-1,1):s.cone((0,0,0),(0,sg*30,0),25,14,m,k=2,o=3)
  s.box((0,0,13),(17,27,9),m,o=4,k=2);s.g('pn');s.box((0,0,21.6),(13,23,1.6),s.mat(0x181c2c,spec=.8),o=2);s.g('ey');s.el((0,3,22.6),(8,8,2),tr);s.el((0,3,23.6),(6,6,2),s.mat(0x0c1424));s.el((0,3,25),(3.2+P.w*1.4,3.2+P.w*1.4,1.2),lt)
  s.g('ln');[s.box((x*10.6,0,23.4),(.7,20,.6),lt,o=.2) for x in(-1,1)];[s.box((0,-10-i*3.4,23.4),(5-i,.7,.6),lt,o=.2) for i in range(3)];s.box((0,16,23.4),(6,.8,.6),lt,o=.2);cog(s,(0,3,20.4),13,s.metal(0x8892a8),t*.5,rx(pi/2),14,'cg',1.4)
  for x in(-1,1):s.g('fin%d'%x);[s.box((x*(25+i*1),12-i*12,2),(4,4.4,9),tr,o=1) for i in range(3)]
  s.pop();[s.g('cu%d'%i) and s.box(A(sin(t*.3+i*2.09)*(39-6*P.a),y+sin(t+i)*6,cos(t*.3+i*2.09)*(36+P.a*8)),(4.4,4.4,4.4),(lt,m,lt)[i],R=ry(t*.5+i)@rx(.6),o=.8) for i in range(3)]
@en('B_himaShard')
def _(s,P):
  t=P.t if P.ph is None else P.ph;y=48+sin(t)*2.4-P.d*22;k=1-.12*P.a+.1*P.w;c=s.mat(0xa8e8ec,spec=1.4,gloss=46,sss=.8,pat=VEIN,pf=.05,pa=.4,pc=0xffffff);g=s.metal(0xf0c860);s.push((0,y,P.a*9-P.w*6),ry(.35)@rz(sin(t)*.06)@rx(-.15*P.w+.15*P.a));s.g('sh')
  s.cone((0,0,0),(0,38*k,0),21,3,c,o=1);s.cone((0,0,0),(0,-34*k,0),21,3,c,o=1);[s.cone((x*11,yy,4),(x*(22+abs(yy)*.2),yy*2.2,2),7,.4,c,k=.6,o=.1) for x,yy in((-1,14),(1,12),(-1,-12),(1,-14))];s.g('co');s.el((0,2,17),(11,14,7),s.mat(0x186878));s.el((0,2,21),(7.6,10,4.4),s.mat(0x50e0d0,emi=.6,hi=0xffffff));s.el((0,2,24.6),(2.2,7,1.8),s.mat(0x0c2430));s.tor((0,2,20),12.6,1.5,g,R=rx(pi/2));s.pop();C=[0xc080f0,0xff90b8,0xffd870,0x80b8ff,0x90f0b0,0xffa070]
  for i in range(6):a=i*1.047+t*.2;p=A(sin(a)*(38+8*P.a),y+sin(a*2+t)*9,cos(a)*(34+8*P.a));m=s.mat(C[i],spec=1.3,gloss=44,sss=.8);s.g('pc%d'%i);R=rz(sin(i)*.6);s.cone(p,p+R@A(0,13,0),5,.3,m,o=.1);s.cone(p,p+R@A(0,-9,0),5,.3,m,o=.1)
def mimic(s,P,k,king):
  wd=s.mat(0x8a5430,pat=LINES,pf=.22/k,pa=.45,pc=0x4a2818,spec=.25);g=s.metal(0xe0a838);hop=abs(sin(P.ph))*4 if P.ph is not None else 0;op=.42+P.br*.05+P.w*.65-P.a*.25+P.h*.3-P.d*.3;s.push((0,hop*k,(P.a*8-P.w*3)*k),rx(.14*P.a-.16*P.w),k);s.g('bx');s.box((0,7,0),(14,7,10),wd,o=.8);s.box((0,12,0),(12.4,6,8.4),s.mat(0x2c0c18),op=1,o=.5);s.g('in');s.box((0,9.4,0),(12.8,1,8.8),s.mat(0x7a1c38));s.g('br');[s.box((x*13,7,z*9.4),(1.8,7.6,1.4),g,o=.4) for x in(-1,1) for z in(-1,1)];s.box((0,13.4,9.8),(14.4,1.1,1),g,o=.3);s.box((14,13.4,0),(1,1.1,10.4),g,o=.3);s.box((0,.9,9.9),(14.2,1.2,.9),g,o=.3);tw=s.mat(0xfff2d8,spec=.6);s.g('tt');[s.cone((x,13.8,9),(x*1.02,18,9.8),1.4,.08,tw) for x in(-11,-7.4,-3.8,3.8,7.4,11)];[s.cone((13.4,13.8,z),(14,17.4,z),1.4,.08,tw) for z in(-5,-1,3)]
  s.g('tg');q=sin(P.t)*2;s.bez((0,11,-2),(1,20,10),(3+q,9,17+P.a*8),3,2.4,s.mat(0xe05878,spec=.9,gloss=24),k=.6);s.bez((3+q,9,17+P.a*8),(3+q,5,19+P.a*10),(1+q*1.4,2,20+P.a*13),2.4,1,s.mat(0xe05878,spec=.9,gloss=24),k=1);s.push((0,14.4,-9.6),rx(-op));s.g('ld');s.box((0,2,10),(14.2,2.4,10.4),wd,o=.8);s.bez((-14,3.4,10),(0,11,10),(14,3.4,10),0.1,0.1,wd) if 0 else None;s.cone((-14,3.4,10),(14,3.4,10),7.8,7.8,wd,o=1);s.box((0,-4.4,10),(16,4.2,12),wd,op=1);s.g('lb');[s.cone((x-1.4,3.4,10),(x+1.4,3.4,10),8.5,8.5,g,o=.3) for x in(-12.6,0,12.6)];s.box((0,-6,10),(18,5.6,12),g,op=1);s.box((0,.4,20),(14.4,1.1,1),g,o=.3);s.g('ut');[s.cone((x,0,19.4),(x,-4.4,19.8),1.4,.08,tw) for x in(-10,-6,-2,2,6,10)];[s.cone((13,0,z),(13.4,-4,z),1.4,.08,tw) for z in(6,10,14)];s.g('ey');[(s.el((x*6,5.4,17.4),(2.8,2.3,2),s.mat(0x180c10)),s.el((x*6.1,5.6,18.9),(2,1.6,1.1),s.glow(0xffe050)),s.el((x*6.2,5.6,19.8),(.5,1.2,.5),s.mat(0x180c10))) for x in(-1,1)]
  if king:s.push((0,11.4,9),I3,1.5);crown(s,g,0,4,7,4.6,s.glow(0xff5070),z=0);s.pop()
  s.pop();s.g('co');[s.el((sin(i*2.4)*(3+i*.7),14+(i%2),-3+cos(i*2.4)*4),(1.5,.6,1.5),g) for i in range(9)]
  if king:[s.g('cn%d'%(i%3)) and s.el((sin(i*2.4)*(15+i*.35),.7,cos(i*2.4)*(13+i*.3)),(1.7,.8,1.7),(g,s.mat(0x50b0f0,spec=1.2),s.mat(0xf05070,spec=1.2),g)[i%4]) for i in range(20)]
  s.pop()
@en('N88_mimic')
def _(s,P):mimic(s,P,1.,0)
@en('N88_mimicKing')
def _(s,P):mimic(s,P,2.3,1)
@en('N88_pageEater')
def _(s,P):
  t=P.t if P.ph is None else P.ph;cv=s.mat(0x7a2834,pat=VEIN,pf=.2,pa=.4,pc=0x3a1018,spec=.4);g=s.metal(GOLD);pg=s.mat(0xf0e4c4,pat=LINES,pf=.7,pa=.4,pc=0xb09a70);y=(3 if P.d else 13)+sin(t)*1.6-P.d*2;op=.5+.12*sin(t)+P.w*.5-P.a*.2;s.push((0,y,P.a*9-P.w*4),ry(.15)@rx(-.15-.3*P.w+.2*P.a))
  for sg in(1,-1):
    s.push((0,0,-8),rx(-sg*op*.55));s.g('cv%d'%sg);s.box((0,sg*3.6,9),(11,.9,10.4),cv,o=.4);s.box((0,sg*1.7,9),(10,1.5,9.4),pg,o=.3);[s.box((x*10,sg*4,z),(1.6,1,1.8),g,o=.3) for x in(-1,1) for z in(.8,17.4)];s.g('tt%d'%sg);[s.cone((x,sg*.4,17.6),(x,-sg*3.4,18.6),1.1,.07,s.mat(0xfff6e0)) for x in(-8.4,-5,-1.7,1.7,5,8.4)];[s.cone((10,sg*.4,z),(10.6,-sg*3,z),1.0,.07,s.mat(0xfff6e0)) for z in(4,8,12)]
    if sg>0:s.g('ey');[(s.el((x*4.4,5.4,13),(2.4,1.9,2.4),s.mat(0x200c10)),s.el((x*4.4,6.4,14.4),(1.7,1.2,1.4),s.glow(0xffd040))) for x in(-1,1)];s.el((0,4.8,5),(2,.7,2),g)
    s.pop()
  s.g('sp');s.cap((-11,0,-8.6),(11,0,-8.6),2.2,2.2,cv);s.g('tg');s.bez((0,0,0),(0,3,14),(2+sin(t)*2,-6,20),1.9,.8,s.mat(0xe05070,spec=.8));s.g('pf');[s.box((sin(t*.4+i*2.1)*17,6+i*3,cos(t*.4+i*2.1)*14),(2.6,.25,3.2),pg,R=ry(i+t*.3)@rx(.5+sin(t+i)*.4),o=.1) for i in range(3)];s.g('bk');s.tri((-3,-2,8),(-1,-2,8),(-2,-10,9+sin(t)*2),s.mat(0xc83040),th=.35);s.pop()
@en('N90_hourglass')
def _(s,P):
  t=P.t if P.ph is None else P.ph;wd=s.mat(0x6a4a34,pat=LINES,pf=.1,pa=.4,pc=0x38241a,spec=.4);g=s.metal(GOLD);gl=s.mat(0xa8d0e4,spec=1.4,gloss=50,sss=.6,pat=GRAD,pf=0);sd=s.mat(0xf0c868,pat=FLECK,pf=.5,pa=.5,pc=0xfff0b0);b=Bip(s,P,leg=13,tor=44,sw=13,hip=6,lt=2.6,style='claw',al=34,hunch=.02);b.legs_(g,wd,'armor');b.arms_(s.mat(0xd8c8a4),None,'bone');s.g('hn');[[s.cone(h,h+A(i*1.8,-2,6),1.1,.1,s.mat(0xd8c8a4)) for i in(-1,0,1)] for h in(b.hR,b.hL)]
  with b.torso():
    s.g('fr');s.box((0,2,0),(14.4,2.6,11),wd,o=.8);s.box((0,46,0),(14.4,2.6,11),wd,o=.8);[s.g('ps%d%d'%(x,z)) and s.cap((x*12,3,z*8.6),(x*12,45,z*8.6),1.2,1.2,g,disp=RIB,amp=.4,f=.3) for x in(-1,1) for z in(-1,1)];s.g('sd');s.cone((0,5,0),(0,15,0),8.6,2,sd);s.cone((0,29,0),(0,37,0),2,8,sd);s.cap((0,15,0),(0,29,0),.6,.6,s.glow(0xffe890));s.g('gl');s.el((0,36,0),(9.6,9.6,9),gl,k=2);s.el((0,14,0),(9.6,9.6,9),gl,k=2);s.cap((0,20,0),(0,30,0),2.2,2.2,gl,k=5);s.g('sn');s.el((0,34,0),(9.75,5.4,9.15),sd);s.el((0,41,0),(11,6,11),gl,op=1);s.g('sn2');s.el((0,10,0),(9.75,5.6,9.15),sd);s.g('hl');[s.bez((x,y0+5,z),(x-1,y0,z+1.4),(x,y0-5,z),.6,.3,s.glow(0xf4fcff)) for x,z,y0 in((3,9,37),(3,9,14))]
  with b.head(2.1,up=1):
    s.g('hd');s.el((0,4,0),(4.4,4.6,4.4),s.mat(0x3a3040,spec=.6),k=1);s.g('ey');[(s.el((x*1.7,4.2,3.8),(1.2,.8,.7),s.glow(0xffd050),R=rz(x*.3))) for x in(-1,1)];[s.cone((i*1.1,2,4.2),(i*1.1,.8-P.j,4.4),.4,.05,s.mat(0xf4ecd8)) for i in(-1,0,1)];crown(s,g,7.4,3.4,6,3.6,s.glow(0xffa040))
@en('N90_chessKing')
def _(s,P):
  t=P.t if P.ph is None else P.ph;w=s.mat(0xf0e8d8,spec=.9,gloss=26);k=s.mat(0x3a3444,spec=.9,gloss=26);ck=s.mat(0xf0e8d8,spec=.6,pat=CHECK,pf=.115,pa=1,pc=0x342e40);g=s.metal(GOLD);s.g('bd');s.box((0,1.6,0),(30,1.6,30),ck,o=.4);s.box((0,.8,0),(31.4,1.4,31.4),g,o=.4);s.push((0,3.2+(abs(sin(P.ph))*4 if P.ph is not None else 0),P.a*10-P.w*4),rx(-.14*P.w+.2*P.a+.3*P.d));s.g('bs');[s.cone((0,yy,0),(0,yy+h,0),r,r2,w,o=1) for yy,h,r,r2 in((0,5,17,16),(5,3,14,13))];s.cone((0,8,0),(0,36,0),11.4,8,ck,o=1);s.tor((0,9,0),11.4,1.6,g);s.tor((0,36,0),8.6,2,g);s.cone((0,37,0),(0,41,0),11,9,w,o=1)
  s.g('hd');s.push((0,42,0),ry(.45)@rx(-.1*P.w+.1*P.a));s.bez((0,-1,-2),(0,14,-6),(0,24,2),8.4,6,w,k=2);s.bez((0,23,2),(0,22,9),(0,16,14+P.a*3),6,3.4,w,k=2);[(s.cone((x*3,28,-1),(x*4,35,-2),2.2,.2,w),s.el((x*4,23,7),(1.6,1.4,1.8),s.mat(0x180c18)),s.el((x*4.6,23.2,8),(1,.9,1),s.glow(0xff4050)),s.el((x*1.6,16,16.6),(.7,.9,.7),k)) for x in(-1,1)];s.el((0,13.6-P.j,15),(2.4,.5+P.j,2.4),s.mat(0x5a1828),op=1);s.g('mn');[s.bez((0,29-i*4,-4-i*.9),(0,31-i*4,-10-i),(0,24-i*4,-12-i*.6),2.6,.4,k,k=.8) for i in range(6)];s.push((0,28.4,-.4),I3,1.1);crown(s,g,0,4,6,4.6,s.glow(0xff4060),z=0);s.pop();s.pop();h=lerp(lerp((17,24,8),(18,46,-4),P.w),(10,26,24),P.a);d=lerp(lerp((0,1,.05),(.1,.7,-.7),P.w),(-.1,.15,1),P.a);s.g('gl');s.el(h,4,w);s.pop();s.push((0,3.2,P.a*10),I3);spear(s,h,d,24,s.metal(0xd8dce8),1.8,sh=g);s.pop()
  for i in range(4):a=i*1.57+.7;p=A(sin(a)*24,3.2+abs(sin(t+i))*2,cos(a)*24);m=(w,k)[i%2];s.g('pn%d'%i);s.cone(p,p+A(0,2.4,0),4,3.6,m);s.cone(p+A(0,2.4,0),p+A(0,8,0),2.6,1.4,m);s.el(p+A(0,10,0),2.8,m)
