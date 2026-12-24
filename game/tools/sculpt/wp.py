from rigs import *
from build import outline
E={}
def en(n):
  def d(f):E[n]=f;return f
  return d
R45=rz(-.42)
# 画面では x+ が左になるので、先端を右上へ向ける
HELD=[False]
def P_(s):return s.push((0,0,0),I3 if HELD[0] else R45)
def grip(s,y0,y1,r=.8,c=0x6e3a24):s.g('gr');s.cap((0,y0,0),(0,y1,0),r,r,s.mat(c),disp=RIB,amp=.22,f=.85)
def blade(s,y0,y1,w,m,core=None,th=.55,tip=3):
  s.g('bl');s.box((0,(y0+y1)/2,0),(w,(y1-y0)/2,th),m,o=.25,tp=-.1);s.cone((0,y1-.6,0),(0,y1+tip,0),w*.86,.08,m,k=.2);s.g('fu');s.box((0,(y0+y1)/2-1,th*.7),(w*.26,(y1-y0)/2-1.4,.3),core if core is not None else s.mat(0x5a6884),o=.1)
ST=lambda s,c=0xc8d2e4:s.mat(c,spec=1,gloss=22,metal=.32,sh=0x3c4666)
G=lambda s:s.metal(0xe0a83c)
@en('sword')
def _(s):
  with P_(s):
    m,g=ST(s),G(s);blade(s,2,21,2.0,m);grip(s,-6,1);s.g('gd');s.bez((-6.4,2.6,0),(0,.4,0),(6.4,2.6,0),1.0,1.0,g,k=.2);[s.el((x*6.6,2.9,0),1.25,g) for x in(-1,1)];s.el((0,1.4,.6),(1.7,1.7,1.3),g,k=.5);s.g('gm');s.el((0,1.4,1.7),.95,s.mat(0x3070e0,spec=1.2,gloss=40));s.g('pm');s.el((0,-7.4,0),1.7,g)
@en('hero')
def _(s):
  # 英雄剣: まっすぐ伸びた幅広の両刃。金の鍔、青い宝玉、青い柄。飾りはそれだけ
  with P_(s):
    g=s.mat(0xecb84c,sh=0x7a4426,hi=0xfff2b8,spec=.9,gloss=20);m=s.mat(0xdfe8f6,sh=0x5a6a94,hi=0xffffff,spec=1.1,gloss=26,metal=.18);b=s.mat(0x2c4cb4,sh=0x101c58)
    # 刃: 中央の稜線を境に、左右の面の明るさが変わる
    q=.82 if HELD[0] else 1  # 手に持つときは、切っ先が床に刺さらない長さに
    m1=s.mat(0xeef4ff,sh=0x8ea0c8,hi=0xffffff,spec=.6,gloss=30);m2=s.mat(0xa4b6da,sh=0x5a6c9c,hi=0xdfe8fa,spec=.4,gloss=30)
    for x,mm in((1,m1),(-1,m2)):s.g('bl%d'%x);s.tri((0,2.4,.25),(x*2.55,2.4,0),(0,26*q,.25),mm,th=.36,k=.1);s.tri((x*2.55,2.4,0),(x*2.15,26*q,0),(0,26*q,.25),mm,th=.36,k=.1);s.tri((0,26*q-.1,.25),(x*2.15,26*q-.1,0),(0,26*q+6.8*(1 if q==1 else .9),.1),mm,th=.34,k=.1)
    s.g('fu');bl=s.mat(0x7cacf0,sh=0x3a5aa8,hi=0xe8f6ff);s.box((0,3.4+8.8*q,.5),(.42,8.8*q,.3),bl,o=.2);s.tri((-.42,3+17.6*q,.5),(.42,3+17.6*q,.5),(0,3+20.6*q,.5),bl,th=.28)
    s.g('gd')
    for x in(-1,1):s.bez((x*.6,2.2,0),(x*4.4,1.9,0),(x*7.6,4.0,0),1.25,.78,g,k=.4);s.el((x*7.7,4.1,0),(1.0,1.0,.95),g)
    s.box((0,2.4,0),(1.7,1.7,1.25),g,o=.6);s.g('gm');s.el((0,2.5,1.35),1.12,s.mat(0x3f8cff,sh=0x143a90,hi=0xe0f4ff,spec=1.3,gloss=36))
    s.g('gr');s.cap((0,-5.8,0),(0,.8,0),.86,.9,b,disp=RIB,amp=.18,f=.85);s.g('pm');s.tor((0,.3,0),.95,.3,g);s.el((0,-6.9,0),(1.55,1.55,1.3),g);s.el((0,-6.9,1.1),(.7,.7,.4),s.mat(0x3f8cff,sh=0x143a90,hi=0xe0f4ff,spec=1.3,gloss=36))
@en('dagger')
def _(s):
  m,g=ST(s),G(s)
  for x in(1,-1):
    s.push((x*1.6,0,x*2),rz(x*.7));s.g('b%d'%x);s.bez((0,1,0),(0,8,0),(-x*2.2,16,0),1.9,.15,m,bul=.5);s.cap((0,-5.4,0),(0,0,0),.95,.9,s.mat(0x5a2c20),disp=RIB,amp=.22,f=.9);s.box((0,.6,0),(3,.7,1.1),g,o=.3);s.el((0,-6.2,0),1.4,g);s.el((0,.7,1.2),.7,s.mat(0xd83048,spec=1.2));s.pop()
@en('spear')
def _(s):
  with P_(s):
    m,g=ST(s),G(s);s.g('sh');s.cap((0,-17,0),(0,15,0),.75,.75,s.mat(0x7a4a2c),disp=BARK,amp=.15,f=.7);s.g('hd');s.bez((0,15,0),(0,20,0),(0,28,0),1.1,.1,m,bul=2.6);s.cone((0,14,0),(0,16.4,0),1.3,1.6,g);[s.bez((x*1,15.6,0),(x*4,15.4,0),(x*4.6,19.4,0),.7,.1,g) for x in(-1,1)];s.g('ts');[s.bez((x,13.6,.4),(x*2.6,11,1),(x*2,7.6,.6),1.1,.2,s.mat(0xc83040),k=.4) for x in(-1,0,1)];s.g('en');s.cone((0,-17,0),(0,-20,0),1,.2,g)
@en('bow')
def _(s):
  with P_(s):
    w,g=s.mat(0x8a5028,spec=.4),G(s);s.g('bw');[(s.bez((-3,0,0),(-5.6,y*9,0),(2.4,y*17,0),1.5,.6,w,k=.5,disp=BARK,amp=.12,f=.7),s.bez((2.4,y*17,0),(4,y*18.4,0),(3,y*20.4,0),.65,.3,g)) for y in(-1,1)];s.g('gp');s.cap((-3.1,-2.4,0),(-3.1,2.4,0),1.75,1.75,s.mat(0x3a5a9a),disp=RIB,amp=.2,f=.9);[s.tor((-3.4,y*3.2,0),1.7,.45,g) for y in(-1,1)];s.g('st');st=s.mat(0xf0e8d0);q=A(7,0,0);[s.cap((3,y*18.6,0),q,.26,.26,st) for y in(-1,1)];s.g('ar');s.cap(q,(-9,0,1.6),.42,.42,s.mat(0xc89a5c));s.cone((-9,0,1.6),(-13,0,1.6),1.4,.08,ST(s));[s.tri((q[0],y*.3,.2),(q[0]-3.6,y*.3,.4),(q[0]+.6,y*2.2,.2),s.mat(0xd83848),th=.25) for y in(-1,1)]
@en('gadget')
def _(s):
  w=s.mat(0x7a4a2a,pat=LINES,pf=.25,pa=.4,pc=0x4a2818);g,m=G(s),ST(s);s.push((0,0,0),ry(.5)@rx(.1));s.g('bx');s.box((0,0,0),(7,5.4,5),w,o=.8);[s.box((x*6.4,0,0),(1,5.8,5.4),g,o=.3) for x in(-1,1)];s.box((0,4.8,0),(7.4,.8,5.4),g,o=.3);s.g('cg');
  from e1 import cog
  cog(s,(0,0,5.6),4,s.metal(0xf0c050),.2,rx(pi/2),10,'c1',.7);s.g('ey');s.el((0,0,6.6),1.5,s.glow(0x60f0ff));cog(s,(-5.6,6.6,2),3,m,.1,rx(pi/2),9,'c2',.7);s.g('ps');s.cap((4,5,-1),(5.6,10,-1),1.1,1.1,m);s.cone((5.6,10,-1),(6,11.6,-1),1.9,2.1,g);s.g('ha');s.cap((-7,-1,1),(-12,2.6,1.6),1,1,m);s.tor((-13.4,3.8,1.8),1.9,.75,m,R=rx(pi/2));s.pop()
@en('hammer')
def _(s):
  with P_(s):
    m,g=ST(s,0xa8b4cc),G(s);s.g('sh');s.cap((0,-15,0),(0,11,0),1.05,1.05,s.mat(0x7a4a2c),disp=BARK,amp=.18,f=.7);s.cap((0,-14,0),(0,-7,0),1.3,1.3,s.mat(0x5a2c20),disp=RIB,amp=.2,f=.9);s.g('hd');s.box((0,14,0),(6,4.4,4.4),m,o=.9);[s.box((x*7.4,14,0),(2,5.4,5.4),m,o=.8) for x in(-1,1)];s.g('tr');[s.box((x*5.2,14,0),(.6,5,5),g,o=.3) for x in(-1,1)];s.box((0,14,4.4),(2.2,2.2,.6),g,R=rz(.785),o=.2);s.el((0,14,5.2),1.2,s.mat(0xe04838,spec=1.2));s.g('en');s.el((0,-16,0),1.7,g);s.cone((0,18.4,0),(0,21,0),1.6,.4,g)
@en('staff')
def _(s):
  with P_(s):
    w,g=s.mat(0x7a5030),G(s);s.g('sh');s.bez((0,-18,0),(.8,-4,0),(0,11,0),.9,1.15,w,disp=BARK,amp=.25,f=.6);s.g('cl');[s.bez((0,9.6,0),(sin(a)*6.4,13,cos(a)*6.4),(sin(a)*2.4,20.6,cos(a)*2.4),1.1,.15,g,k=.4) for a in(1.57,-1.57,0,3.14)];s.g('or');s.el((0,14.8,0),3.5,s.mat(0x58c8ff,emi=.6,spec=1.2,gloss=40,hi=0xffffff));s.g('bd');s.tor((0,8,0),1.5,.55,g);s.tor((0,-10,0),1.2,.45,g)
@en('brush')
def _(s):
  with P_(s):
    g=G(s);r=s.mat(0xb82c38,spec=.8,gloss=26);s.g('sh');s.cap((0,-18,0),(0,8,0),1.0,1.4,r);[s.tor((0,y,0),1.35,.4,g) for y in(-15,-6,5)];s.g('fr');s.cone((0,8,0),(0,11,0),1.7,2.3,g);s.g('br');s.bez((0,11,0),(0,17,0),(1.4,25,0),2.5,.2,s.mat(0xf0e8dc),bul=.8,disp=FUR,amp=.4,f=.9);s.g('ik');s.bez((.3,18,0),(.6,21,0),(1.5,25.4,0),2.8,.2,s.mat(0x28243c,spec=1.2,gloss=34),bul=.2)
@en('axe')
def _(s):
  with P_(s):
    m,g=ST(s,0xb8c4d8),G(s);s.g('sh');s.cap((0,-17,0),(0,17,0),.95,1.05,s.mat(0x7a4a2c),disp=BARK,amp=.18,f=.7);s.cap((0,-15.6,0),(0,-9,0),1.25,1.25,s.mat(0x5a2c20),disp=RIB,amp=.2,f=.9)
    for x in(1,-1):s.g('b%d'%x);z=1 if x>0 else .72;s.tri((x*.6,14.6,0),(x*8.6*z,19.6*z+3*(1-z),0),(x*8.6*z,5+4*(1-z),0),m,th=.7);s.bez((x*7.6*z,20+2*(1-z)*-1,0),(x*12*z,12.4,0),(x*7.6*z,4+5*(1-z),0),1.0,.8,s.metal(0xf0f4ff))
    s.g('hb');s.box((0,12.4,0),(1.9,3.4,1.7),g,o=.4);s.el((0,12.4,1.9),1.1,s.mat(0x40b070,spec=1.2));s.cone((0,17,0),(0,21,0),1.2,.1,m);s.el((0,-17.6,0),1.5,g)
@en('boomerang')
def _(s):
  w=s.mat(0xc83838,spec=.7,gloss=24);g=G(s)
  for x in(-1,1):s.g('a');s.bez((0,6,0),(x*6,5,0),(x*15,-6,0),3,1.9,w,k=1);s.g('t%d'%x);s.bez((x*11.6,-1.6,.6),(x*13.6,-3.8,.6),(x*16,-7,.6),2.5,1.2,g,k=.5);s.tor((x*7.6,2.6,0),2.9,.6,g,R=rz(-x*.95))
  s.g('gm');s.el((0,5.4,2.4),(2.2,2.2,1.2),g);s.el((0,5.4,3.4),1.3,s.mat(0x50c8ff,spec=1.2,gloss=40))
@en('fan')
def _(s):
  g=G(s);A1=s.mat(0xe84058,spec=.4);B=s.mat(0xf8ecd8);s.g('l')
  for i in range(11):
    a=(i-5)*.25;d=A(-sin(a),cos(a),0);n=A(cos(a),sin(a),0);z=(i%2)*.7;p=A(0,-10,z);s.g('p%d'%i);s.tri(p+d*5,p+d*21+n*2.9,p+d*21-n*2.9,A1 if i%2 else B,th=.35);s.cap(p,p+d*21.6,.35,.35,g);s.el(p+d*21.8,.75,g)
  s.g('ci');s.el((0,4.4,1.6),(3.6,3.6,.5),g);s.g('pv');s.el((0,-10,1.4),1.4,g);s.g('ts');[s.bez((x*.4,-11,1),(x*2,-14,1),(x*1.4,-18,1),.7,.3,s.mat(0xe84058)) for x in(-1,0,1)]
@en('fist')
def _(s):
  m,g=ST(s,0x9aa6c0),G(s);r=s.mat(0xb02c34);s.push((0,0,0),ry(-.35)@rx(.2)@rz(-.3));s.g('cf');s.cone((0,-13,0),(0,-5,0),5.6,4.6,r,disp=CLOTH,amp=.4,f=.7);[s.tor((0,y,0),5.3-(y+12)*.12,.8,g) for y in(-12,-5.6)];s.g('hd');s.box((0,1.4,0),(5.8,5.4,4.4),m,o=2);s.g('fg');[s.box((x*2.8-1.4*0,5.2,3.2),(1.35,3,2),m,o=1,R=rx(.2)) for x in(-1.5,-.5,.5,1.5)];s.g('kn');[s.cone((x*2.8,7.4,3.6),(x*2.8,11,6.4),1.3,.12,g) for x in(-1.5,-.5,.5,1.5)];s.g('th');s.cap((-5.6,-1,3),(-1.4,1.6,5.6),1.7,1.5,m);s.g('gm');s.el((1.6,-1,4.6),(2,2,1),g);s.el((1.6,-1,5.4),1.2,s.glow(0xff8040));s.pop()
@en('gunlance')
def _(s):
  with P_(s):
    m,k,g=ST(s),s.metal(0x5a6278),G(s);r=s.mat(0xb02c34,spec=.6);s.g('sh');s.cap((0,-17,0),(0,-4,0),1.1,1.1,s.mat(0x4a2c20),disp=RIB,amp=.2,f=.8);s.g('bd');s.cone((0,-5,0),(0,6,0),4,3.2,r,o=.8);[s.tor((0,y,0),3.8-(y+5)*.07,.7,g) for y in(-4.4,5.6)];s.g('br');s.cap((0,6,0),(0,17,0),2.1,2,k);s.tor((0,17,0),1.7,.7,g);s.el((0,17.8,0),1.2,s.glow(0xffa040));s.g('bl');s.bez((-3,6,0),(-4.4,15,0),(-2,27,0),1.7,.1,m,bul=.8);s.g('dr');s.cone((3,-2,2.6),(3,3,2.6),2.2,2.2,k,o=.3);[s.el((3+x,3.2,2.6+z),.5,g) for x,z in((-1,0),(1,0),(0,1))]
@en('harp')
def _(s):
  g=G(s);w=s.mat(0x9a5a2c,spec=.6);s.push((0,0,0),ry(-.25));s.g('fr');s.bez((6,-12,0),(10,4,0),(7,13,0),1.5,1.2,g);s.bez((7,13,0),(1,16,0),(-4,9,0),1.2,1.4,g,k=.4);s.bez((-4,9,0),(-8,5,0),(-11,9,0),1.4,.7,g,k=.4);s.el((-11.4,9.4,0),1.4,g,k=.3);s.bez((6,-12,0),(-2,-8,0),(-9.6,6,0),2.2,1.5,w,k=.4);s.el((7,14.4,0),1.8,g);s.g('st');st=s.glow(0xe8f8ff)
  for i in range(7):u=.1+i*.12;a=lerp(lerp((6,-12,0),(-2,-8,0),u),lerp((-2,-8,0),(-9.6,6,0),u),u);v=u;b=lerp(lerp((7,13,0),(1,16,0),v),lerp((1,16,0),(-4,9,0),v),v);s.cap(a,b,.2,.2,st)
  s.g('gm');s.el((7,14.4,1.6),.9,s.mat(0x50b0ff,spec=1.2));s.g('ft');s.el((6,-13,0),(3,1.4,2),g);s.pop()
@en('kusari')
def _(s):
  with P_(s):
    m,g=ST(s),G(s);s.g('sh');s.cap((0,-13,0),(0,9,0),1.15,1.05,s.mat(0x6a3a24),disp=RIB,amp=.2,f=.7);s.g('bl');s.bez((0,9.4,0),(-9,15,0),(-13.6,4,0),2.1,.1,m,bul=.5);s.g('hb');s.tor((0,8.4,0),1.3,.6,g);s.el((0,10,0),1.6,g);s.g('en');s.tor((0,-14.4,0),1.3,.5,m,R=rx(pi/2))
    for i in range(12):u=i/11;p=lerp(lerp((0,-15.6,0),(12,-19,1),u),lerp((12,-19,1),(9.6,4,1),u),u);s.g('c%d'%(i%2));s.tor(p,.95,.38,m,R=rx(pi/2 if i%2 else .5)@rz(i))
    s.g('wt');s.el((9.4,6.6,1),(2.4,3.2,2.4),s.metal(0x6a7490));[s.cone((9.4+x*1.6,6.6+y*2,1),(9.4+x*4,6.6+y*4,1),.9,.1,m) for x,y in((-1,1),(1,1),(1,-1),(-1,-1))]
@en('scythe')
def _(s):
  with P_(s):
    m,g=ST(s,0xb0bcd8),G(s);k=s.mat(0x3a2c40,spec=.4);s.g('sh');s.bez((1,-19,0),(-1.4,0,0),(1,17,0),1.0,1.1,k,disp=BARK,amp=.15,f=.6);s.cap((-1.6,-5,0),(-4.4,-5.4,2),.8,.8,k);s.g('bl');s.bez((1,17,0),(-9,24,0),(-17,8,0),2.8,.1,m,bul=.5);s.bez((1,18.4,0),(-8,25,0),(-16.6,9,0),.7,.1,s.metal(0xf4f6ff));s.g('sk');b=s.mat(BONE);s.el((1,17.4,.6),(2.6,2.5,2.4),b);s.el((1,15.4,1.6),(1.8,1.2,1.4),b,k=.5);[s.el((1+x*1,17.4,2.6),(.7,.75,.6),s.glow(0xb060ff)) for x in(-1,1)];s.g('en');s.cone((1,-19,0),(1.4,-22,0),1.2,.1,g);s.tor((0,-9,0),1.3,.45,g)
@en('shield')
def _(s):
  b=s.mat(0x2c58c0,spec=.7,gloss=22);g,m=G(s),ST(s);s.push((0,0,0),ry(-.3));s.g('bd');s.el((0,3,0),(10.4,9.6,2.4),b,k=2);s.cone((0,2,-.2),(0,-15,-.4),8.8,.6,b,k=3);s.g('rm');P=[(0,13.6),(8,12),(11.4,5),(9.4,-4),(5,-11),(0,-16.4)];
  for x in(-1,1):[s.cap((x*P[i][0],P[i][1],.4),(x*P[i+1][0],P[i+1][1],.4),1.15,1.15,g,k=.4) for i in range(5)]
  s.g('cr');s.box((0,0,2.8),(1,10.6,.7),g,o=.3);s.box((0,3.6,2.8),(7.4,1,.7),g,o=.3);s.g('st');s.el((0,3.6,3.4),(3.4,3.4,1.4),m);s.g('gm');s.el((0,3.6,4.8),1.9,s.mat(0xe83848,spec=1.3,gloss=40));[s.el((x*7.4,9,1.8),.9,m) for x in(-1,1)];s.pop()
@en('tome')
def _(s):
  c=s.mat(0x5a2c9a,spec=.4);g=G(s);pg=s.mat(0xf0e4c4,pat=LINES,pf=.8,pa=.4,pc=0xb8a078);s.push((0,0,0),rz(-.16)@ry(-.55)@rx(.12));s.g('pg');s.box((-.5,0,0),(7.6,10.4,2.5),pg,o=.3);s.g('cv');[s.box((0,0,z*2.9),(8.6,11.4,.65),c,o=.4) for z in(-1,1)];s.cap((8.2,-11,0),(8.2,11,0),3.2,3.2,c);s.g('go');[s.box((x*7.4,y*10.2,3.5),(1.9,1.9,.6),g,o=.3) for x in(-1,1) for y in(-1,1)];s.g('em');s.tor((0,1,3.6),4.2,.55,g,R=rx(pi/2));[s.cap((sin(a)*4.2,1+cos(a)*4.2,3.7),(sin(a+2.51)*4.2,1+cos(a+2.51)*4.2,3.7),.32,.32,g) for a in np.arange(5)*1.257];s.g('gm');s.el((0,1,4),1.6,s.glow(0x80e0ff));s.g('bm');s.tri((-3,-10,0),(-5,-10,0),(-4,-16,0),s.mat(0xd83040),th=.35);s.pop()
@en('umbrella')
def _(s):
  with P_(s):
    r=s.mat(0xd83858,spec=.4);w=s.mat(0xf8e8e0);g=G(s);s.g('sh');s.cap((0,-14,0),(0,20,0),.7,.7,s.mat(0x6a4028));s.g('hk');s.bez((0,-14,0),(0,-19.6,0),(4,-18,0),1.1,.9,s.mat(0x8a5030,spec=.5));s.g('cn')
    for i in range(10):a=i*.628;s.g('cn%d'%i);s.bez((sin(a)*.6,19,cos(a)*.6),(sin(a)*3.4,8,cos(a)*3.4),(sin(a)*3,-4,cos(a)*3),.9,1.4,r if i%2 else w,k=.3,bul=.3)
    s.g('bd');s.tor((0,-1,0),3.7,.7,g);s.cone((0,19,0),(0,24,0),1.1,.1,g);s.g('rb');[s.bez((0,-1,3.6),(x*3,0,5),(x*4,-4.4,4.4),.9,.4,g) for x in(-1,1)]
@en('whip')
def _(s):
  l=s.mat(0x9a4a28,spec=.4);g=G(s);s.g('gr');s.cap((8,-12,1),(2.4,-1,1),1.7,1.4,s.mat(0x4a2418),disp=RIB,amp=.25,f=.8);s.el((8.8,-13.4,1),2,g);s.tor((2.2,-.6,1),1.6,.6,g,R=basis((-5.6,11,0)));p=[]
  for i in range(46):u=i/45;a=-.5+u*13;r=12-u*6.4;p.append(A(sin(a)*r-1,3+cos(a)*r*.82,-u*4+1.4))
  p[0]=A(2,0,1);s.g('wh');[s.g('w%d'%(i//6)) and 0 or s.cap(p[i],p[i+1],1.3-i*.017,1.28-i*.017,l,k=.3,disp=RIB,amp=.15,f=1.1) for i in range(45)];s.g('tp');s.cone(p[-1],p[-1]+A(-4,-3,0),1,.1,ST(s))
if __name__=='__main__':
  import sys;o=[]
  for k,f in E.items():
    s=S();f(s);r,_,_=render(s,0.18,.12,1.);b=Image.fromarray(r).getbbox();sc=62/max(b[2]-b[0],b[3]-b[1]);r,_,_=render(s,.18,.12,sc);r=outline(np.pad(r,((2,2),(2,2),(0,0))));im=Image.fromarray(r);im=im.crop(im.getbbox());E[k]=im;o.append(im)
  import pickle;pickle.dump({k:np.array(v) for k,v in E.items()},open('wp.pkl','wb'));print(show(o,'wp.png',3,cols=11))
