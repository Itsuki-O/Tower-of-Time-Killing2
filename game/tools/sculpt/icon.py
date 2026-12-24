# アプリの絵(アイコン): 夕陽を背負った塔と、剣を掲げる主人公。立体から描き、空と光は手続きで描く
import sys,json,os
from hero import *
from hmove import idle0,out,V,nzz
from PIL import ImageFilter,ImageDraw,ImageChops
import sc as sc_;head2.SMALL[0]=False
N=1024
def tower():
  s=S();st=s.mat(0xb07a5c,sh=0x3c1a3c,hi=0xffd9a0,spec=.1);sd=s.mat(0x8a5a50,sh=0x2c1434,hi=0xf0b888);gd=s.metal(0xf0b850);wn=s.glow(0xffe08a);rf=s.mat(0x4a3a8c,sh=0x181040,hi=0xa8a0ff)
  y=0;r=15.5;s.g('b');s.cone((0,-12,0),(0,4,0),21,16.5,sd,disp=ROCK,amp=.9,f=.3)
  for k in range(5):
    h=19-k*1.6;r2=r-1.7;s.g('t%d'%k);s.cone((0,y,0),(0,y+h,0),r,r2,st,o=.2,disp=SCALE,amp=.35,f=.42)
    s.g('l%d'%k);s.tor((0,y+h,0),r2+.5,1.25,sd);s.tor((0,y+h+1.1,0),r2-.1,.55,gd)
    for j in range(8):
      a=j*pi/4+k*.39;x,z=sin(a),cos(a);q=r2+.2
      s.g('c%d%d'%(k,j));s.box((x*(q+.7),y+h+1.9,z*(q+.7)),(1.0,1.5,1.0),st,R=ry(a),o=.2)
    for j in range(5):
      a=(j-2)*.72+(k%2)*.36;x,z=sin(a),cos(a);rm=(r+r2)/2;s.g('w%d%d'%(k,j));yy=y+h*.5
      s.box((x*rm,yy,z*rm),(1.75,3.5,1.1),sd,R=ry(a),o=.5);s.el((x*rm,yy+3.0,z*rm),(1.75,1.5,1.1),sd,R=ry(a));s.box((x*(rm+.75),yy,z*(rm+.75)),(1.05,2.9,.6),wn,R=ry(a),o=.4);s.el((x*(rm+.75),yy+2.8,z*(rm+.75)),(1.05,1.1,.6),wn,R=ry(a))
    y+=h+.4;r=r2-1.0
  s.g('rf');s.cone((0,y,0),(0,y+3,0),r+1.8,r+.8,sd,o=.2);s.cone((0,y+3,0),(0,y+25,0),r+1.2,.3,rf,disp=SCALE,amp=.4,f=.5);s.tor((0,y+3,0),r+1.4,.7,gd)
  s.g('cr');s.cone((0,y+25,0),(0,y+31,0),.2,2.6,s.glow(0xc8f4ff),o=.05);s.cone((0,y+31,0),(0,y+38,0),2.6,.1,s.glow(0xf4ffff),o=.05)
  s.g('hl');s.tor((0,y+31,0),9.5,.85,gd,R=rx(.35));return s
def heroicon():
  p=idle0('sword','s');p.update(ty='anim',a=.62,HY=-.14,Y=3.4,ln=-2,tw=.22,hip=[0,25.4,0],ank=[[-4.4,3.4,2],[4.4,3.4,-2]],fl=-5.5,back=6,tf=-3.2,head=-.05,x='grim',capeV=[-15,-19,-9],capeS=2.2);out(p,V(12.4,46,5),V(-7.4,27,7),nzz((.30,.88,.62)),None)
  s=S();build(s,p,'base');hg=s.gn.get('hair')
  for r in s.p:
    if r[2]==hg:r[3]*=.3
  for m in s.m:
    b=m[3:6]
    if m[19]>0 and b[2]>b[0] and max(b)>150:m[0:3]=[112,126,172];m[6:9]=[255,255,255]
    if b==[246.,207.,174.]:m[0:3]=[222,150,122]
  return s
def sky():
  Y,X=np.mgrid[0:N,0:N].astype(np.float32);t=Y/N;C=np.array([[24,18,74],[62,28,122],[150,46,128],[238,104,92],[255,186,96],[255,222,150]],np.float32);k=np.array([0,.22,.44,.62,.76,1.])
  im=np.stack([np.interp(t,k,C[:,c]) for c in range(3)],-1);cx,cy=640,450;d=np.hypot(X-cx,Y-cy);sun=np.clip((372-d)/4,0,1)[...,None];g=np.clip(1-(Y-cy+372)/744,0,1)[...,None];sc=np.array([255,214,120])*(1-g)+np.array([255,250,220])*g
  im=im+np.clip(1-d/760,0,1)[...,None]**2*np.array([130,80,30]);a=np.arctan2(Y-cy,X-cx);ray=(np.sin(a*18+.6)>.35)*np.clip(1-abs(d-520)/420,0,1);im=im+ray[...,None]*np.array([46,30,18]);im=im*(1-sun)+sc*sun
  return np.clip(im,0,255)
def clouds(seed,y0,h,c0,c1,n,rr):
  rs=np.random.RandomState(seed);Y,X=np.mgrid[0:N,0:N].astype(np.float32);xs=np.arange(N,dtype=np.float32);top=np.full(N,y0+h*.35,np.float32)
  for i in range(n):
    x=(i+rs.uniform(.2,.8))/n*(N+120)-60;r=rs.uniform(*rr);y=y0+rs.uniform(-.35,.35)*h-abs(x-N/2)/N*h*.8;dx=np.clip(1-((xs-x)/r)**2,0,None);top=np.where(dx>0,np.minimum(top,y-np.sqrt(dx)*r*.62+r*.3),top)
  d=Y-top[None,:];M=np.clip(d/2+.5,0,1);k=np.clip(d/(N-y0),0,1)[...,None]**.7;col=np.array(c1)*(1-k)+np.array(c0)*k;lit=np.exp(-np.clip(d,0,None)/13)[...,None];band=np.exp(-((d-52)/20)**2)[...,None]
  return col+lit*np.array([60,58,44])-band*np.array([12,14,2]),M[...,None]
def layer(s,yaw,elev,sc,tones,ol,Z=1):  # Z: 1ドットの大きさ。人も塔も、ゲームと同じドット絵として描いてから拡大する
  r,ox,oy=render(s,yaw,elev,sc/Z,tones=tones);r=np.repeat(np.repeat(r,Z,0),Z,1);r=np.pad(r,((8,8),(8,8),(0,0)));im=Image.fromarray(r);a=im.split()[3];o=a.filter(ImageFilter.MaxFilter(ol*2+1));b=Image.new('RGBA',im.size,(20,10,34,255));b.putalpha(o);b.alpha_composite(im);return b,ox*Z+8,oy*Z+8
def compose(k=1.):
  q=lambda x,y:(512+(x-512)*k,560+(y-560)*k)
  im=sky();c,m=clouds(3,760,120,(120,40,110),(255,158,126),11,(80,150));im=im*(1-m*.9)+c*m*.9;I=Image.fromarray(np.clip(im,0,255).astype(np.uint8)).convert('RGBA')
  t,ox,oy=layer(tower(),.5,-.10,8.1*k,10,6,4);f=Image.new('RGBA',(N,N));f.paste(t,(int(q(705,980)[0]-ox),int(q(705,980)[1]-oy)));gl=f.split()[3].filter(ImageFilter.GaussianBlur(26));w=Image.new('RGBA',(N,N),(255,238,190,0));w.putalpha(gl.point(lambda v:int(v*.75)));I.alpha_composite(w);I.alpha_composite(f)
  c,m=clouds(8,905,90,(58,20,84),(206,84,120),13,(60,120));I=Image.fromarray(np.clip(np.asarray(I)[...,:3]*(1-m)+c*m,0,255).astype(np.uint8)).convert('RGBA')
  h,ox,oy=layer(heroicon(),.55,.04,20.5*k,6,6,7);f=Image.new('RGBA',(N,N));f.paste(h,(int(q(372,1390)[0]-ox),int(q(372,1390)[1]-oy)));sh=f.split()[3].filter(ImageFilter.GaussianBlur(20));w=Image.new('RGBA',(N,N),(18,8,40,0));w.putalpha(sh.point(lambda v:int(v*.55)));I.alpha_composite(w);I.alpha_composite(f)
  return I
if __name__=='__main__':
  OUT='/home/claude/tower-of-time-killing2/game/public/icons/';os.makedirs(OUT,exist_ok=True)
  m=compose().convert('RGB');z=compose(.80).convert('RGB');m.save('/tmp/qa/icon.png')
  for n in(1024,512,384,256,192,180,167,152,120,96,72,48,32,16):
    q=m.resize((n,n),Image.LANCZOS) if n<1024 else m
    if n<=48:q=m.crop((60,10,960,910)).resize((n,n),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,70,0))
    (q if n in(180,167,152,120) else q).save(OUT+f'icon-{n}.png',optimize=False)
  for n in(192,512):z.resize((n,n),Image.LANCZOS).save(OUT+f'maskable-{n}.png')
  m.resize((48,48),Image.LANCZOS).save(OUT+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
  o=Image.new('RGB',(1500,800),(40,40,48));o.paste(m.resize((640,640)),(10,10));r=Image.new('L',(300,300),0);ImageDraw.Draw(r).ellipse((0,0,299,299),fill=255);o.paste(z.resize((300,300)),(670,10),r);r=Image.new('L',(300,300),0);ImageDraw.Draw(r).rounded_rectangle((0,0,299,299),66,fill=255);o.paste(m.resize((300,300),Image.LANCZOS),(990,10),r);x=670
  for n in(180,120,72,48,32,16):o.paste(Image.open(OUT+f'icon-{n}.png'),(x,340));x+=n+14
  o.save('/tmp/qa/icon_v.png')
