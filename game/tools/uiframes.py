# 画面の枠・ボタン(金属・石・革・宝石のドット絵)を作り、styles/frames_data.css に埋めこむ
from PIL import Image
import random,io,base64,sys
random.seed(7);H=lambda h,a=255:((h>>16)&255,(h>>8)&255,h&255,a)
mix=lambda a,b,t:tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))+(255,)
OUT=H(0x0a0812);IM={}
GOLD=[0xfff0b8,0xe8b858,0xb07a2c,0x6a4216,0x3a2210];STEEL=[0xe8f0ff,0xa8b4d0,0x6c7898,0x3e4664,0x20263c]
def rect(im,x0,y0,x1,y1,c):
  for y in range(y0,y1+1):
    for x in range(x0,x1+1):im.putpixel((x,y),c)
def ring(im,i,hi,lo,cut=0,mid=None):
  # 1ドットの縁(上と左が明るく、下と右が暗い)
  n,m=im.size
  for x in range(i+cut,n-i-cut):im.putpixel((x,i),hi);im.putpixel((x,m-1-i),lo)
  for y in range(i+cut,m-i-cut):im.putpixel((i,y),hi);im.putpixel((n-1-i,y),lo)
  for k in range(cut):
    im.putpixel((i+cut-1-k,i+k),hi) if cut else 0;im.putpixel((n-i-cut+k,m-1-i-k),lo);im.putpixel((n-i-cut+k,i+k),mid or hi);im.putpixel((i+cut-1-k,m-1-i-k),mid or lo)
def clearc(im,cut):
  n,m=im.size
  for y in range(m):
    for x in range(n):
      if min(x,n-1-x)+min(y,m-1-y)<cut:im.putpixel((x,y),(0,0,0,0))
def gem(im,cx,cy,c):
  c=[H(x) for x in c]
  for dy in range(-2,3):
    for dx in range(-2,3):
      if abs(dx)+abs(dy)<=2:im.putpixel((cx+dx,cy+dy),c[0] if dx+dy<-1 else c[1] if dx+dy<=0 else c[2])
  for dx,dy in((-3,0),(3,0),(0,-3),(0,3),(-2,-1),(-1,-2),(1,-2),(2,-1),(-2,1),(-1,2),(1,2),(2,1)):im.putpixel((cx+dx,cy+dy),H(0x3a2210))
def panel(M=GOLD,g=(0xe0f4ff,0x5aa8ff,0x1c4cae),fill=0x141836):
  im=Image.new('RGBA',(40,40),H(fill));g_=[H(x) for x in M]
  ring(im,0,OUT,OUT,3);ring(im,1,g_[0],g_[2],3,g_[1]);ring(im,2,g_[1],g_[3],3,g_[2]);ring(im,3,g_[2],g_[4],3,g_[3]);ring(im,4,OUT,OUT,2)
  ring(im,5,H(0x2c3468),H(0x0c0e22),1);ring(im,6,H(0x1c2248),H(0x101430),0)
  clearc(im,3)
  # 角の飾り板と宝石
  for sx in(0,1):
    for sy in(0,1):
      X=lambda x:39-x if sx else x
      Y=lambda y:39-y if sy else y
      for y in range(1,12):
        for x in range(1,12):
          if x+y<4 or x+y>15:continue
          e=x==1 or y==1 or x+y==4;f=x+y>=15 or x==11 or y==11
          im.putpixel((X(x),Y(y)),g_[4] if f else (g_[0] if not(sx or sy) else g_[1]) if e else g_[1] if x+y<10 else g_[2])
      gem(im,X(6),Y(6),g)
  return im
def button(face,edge,hi=.22,lo=.35,press=False,n=24,m=22):
  im=Image.new('RGBA',(n,m));f=H(face);e=[H(x) for x in edge];w=(255,255,255);k=(0,0,12)
  for y in range(m):
    t=y/(m-1);c=mix(f,w,hi*(1-t*1.7)) if t<.55 else mix(f,k,lo*(t-.4)*1.4)
    if press:c=mix(f,k,.34-.2*t)
    for x in range(n):im.putpixel((x,y),c)
  ring(im,0,OUT,OUT,2);ring(im,1,e[0] if not press else e[3],e[2] if not press else e[1],2,e[1]);ring(im,2,e[1] if not press else e[3],e[3] if not press else e[2],1,e[2]);ring(im,3,mix(f,k,.6) if press else mix(f,w,.3),mix(f,k,.55),0)
  clearc(im,2)
  return im
IM['panel']=panel();IM['panelr']=panel(g=(0xffe0d0,0xff5a5a,0x8a1424));IM['btn']=button(0x2a3674,STEEL);IM['btnh']=button(0x3e58b8,GOLD,.34);IM['btnp']=button(0x222c60,GOLD,press=True)
IM['gold']=button(0xe0a440,GOLD,.5,.4);IM['goldh']=button(0xf4c060,[0xffffff,0xffe6a0,0xc08a34,0x7a4c18,0x3a2210],.6);IM['goldp']=button(0xb87c28,GOLD,press=True);IM['red']=button(0x9a2836,STEEL,.26);IM['redh']=button(0xc83c48,GOLD,.34);IM['dis']=button(0x34364a,[0x7a7e92,0x5a5e72,0x44485a,0x34384a,0x20222e],.08)
def slot(M,fill,g=None):
  im=Image.new('RGBA',(24,24),H(fill));e=[H(x) for x in M]
  for y in range(24):
    for x in range(24):im.putpixel((x,y),mix(H(fill),(0,0,10),.45*(1-y/23)))
  ring(im,0,OUT,OUT,2);ring(im,1,e[0],e[2],2,e[1]);ring(im,2,e[2],e[3],1);ring(im,3,H(0x06060e),mix(H(fill),(255,255,255),.12),0);clearc(im,2);return im
IM['slot']=slot(STEEL,0x1a2046);IM['slotg']=slot(GOLD,0x3a2c1c)
def parch():
  im=Image.new('RGBA',(40,40),H(0xeadcb8));w=[H(x) for x in(0xb07a4a,0x7a4a28,0x4e2c18,0x2c180e)];g_=[H(x) for x in GOLD]
  ring(im,0,OUT,OUT,2);ring(im,1,w[0],w[1],2);ring(im,2,w[1],w[2],1);ring(im,3,w[1],w[2],0);ring(im,4,w[3],w[3],0);ring(im,5,H(0xc4ae7c),H(0xf6ecd0),0);ring(im,6,H(0xdccb9c),H(0xeee2c2),0);clearc(im,2)
  for sx in(0,1):
    for sy in(0,1):
      for y in range(0,10):
        for x in range(0,10):
          if x+y<2 or x+y>12:continue
          p=(39-x if sx else x,39-y if sy else y);im.putpixel(p,OUT if x==0 or y==0 or x+y in(2,12) else g_[0] if (x==1 or y==1) and not(sx and sy) else g_[1] if x+y<8 else g_[2])
      p=(39-5 if sx else 5,39-5 if sy else 5);im.putpixel(p,g_[4]);im.putpixel((p[0],p[1]-1),g_[0])
  return im
IM['parch']=parch()
def tex(n,base,k,line=None):
  # ならべて敷ける石・革の地
  im=Image.new('RGB',(n,n));b=H(base);v=[[0.]*n for _ in range(n)]
  for _ in range(n*2):
    cx,cy,r,s=random.randrange(n),random.randrange(n),random.randint(2,7),random.choice((-1,1))*random.random()*k
    for dy in range(-r,r+1):
      for dx in range(-r,r+1):
        if dx*dx+dy*dy<=r*r:v[(cy+dy)%n][(cx+dx)%n]+=s*.5
  for y in range(n):
    for x in range(n):
      q=round(max(-k,min(k,v[y][x]+random.random()*k*.5))*18)/18;im.putpixel((x,y),tuple(max(0,min(255,int(c*(1+q)))) for c in b[:3]))
  if line:
    for y in range(n):
      for x in range(n):
        o=(n//2 if (y//(n//2))%2 else 0);a=(x+o)%n==0 or y%(n//2)==0;c=(x+o)%n==1 or y%(n//2)==1
        if a:im.putpixel((x,y),H(line)[:3])
        elif c:im.putpixel((x,y),tuple(min(255,int(q*1.18)) for q in im.getpixel((x,y))))
  return im
IM['stone']=tex(64,0x1c2148,.11,0x10132c);IM['leather']=tex(48,0x40281f,.38);IM['paper']=tex(64,0xeadcb8,.09)
def bar():
  im=Image.new('RGBA',(24,14),H(0x0c0a14));g_=[H(x) for x in GOLD];ring(im,0,OUT,OUT,2);ring(im,1,g_[0],g_[2],2,g_[1]);ring(im,2,g_[2],g_[3],1);ring(im,3,OUT,OUT,0);clearc(im,2);return im
IM['bar']=bar()
def u(im):b=io.BytesIO();im.save(b,'PNG');return "url(data:image/png;base64,"+base64.b64encode(b.getvalue()).decode()+")"
open('src/styles/frames_data.css','w').write('/* tools/uiframes.py が作る(手で直さない) */\n:root{'+';'.join(f'--fr-{k}:{u(v)}' for k,v in IM.items())+'}\n')
if len(sys.argv)>1:
  W=Image.new('RGBA',(1000,520),(70,90,80,255));x=y=0
  for k,v in IM.items():
    q=v.convert('RGBA').resize((v.width*4,v.height*4),0)
    if x+q.width>1000:x=0;y+=170
    W.paste(q,(x,y),q);x+=q.width+8
  W.save('/tmp/qa/frames.png')
