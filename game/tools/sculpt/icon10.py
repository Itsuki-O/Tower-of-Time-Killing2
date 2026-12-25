# アプリの絵(アイコン)12代目(マントは左へ流し、塔をふもとまで見せる): 主人公は、ゲームとオープニングで使っている立体・顔の型・髪・ドットの大きさをそのまま使う(原作どおり)。背景と塔はこれまでの夕陽
from icon2 import *
from icon import tower as tower_a
import hero as hero_m
head2.SMALL[0]=False
YAW,EL,SC=.50,-.06,6.2
PART=['all']
def hair_i(s,O,C,t2,back,g):
  # 風を受けて流れる、とがった毛束。画面の右うしろへなびく
  h=head2.Hair(s,0x2348c0,0x0a1450,hi=0x6fa4ff,band=5.2);lk0=h.lk;fr=[False]
  def lk(*q):
    if (PART[0]=='front')==fr[0]:lk0(*q)
  if PART[0]!='front':h.cap((0,2.7,-1.75),(4.7,4.35,4.1))
  h.g('bk')
  for a,m,b,r0 in(((-1.6,5.2,-3.0),(-6.2,5.6,-3.0),(-8.8,1.6,-2.6),1.9),((-2.4,3.4,-3.2),(-6.6,2.0,-2.8),(-9.6,-2.2,-3.0),1.9),((-2.6,1.0,-3.2),(-5.8,-1.6,-2.6),(-9.4,-5.0,-3.4),1.8),((-2.0,-.8,-3.2),(-4.2,-3.8,-2.8),(-7.2,-7.0,-3.4),1.6),((0,-1.0,-3.8),(-1.0,-4.4,-4.4),(-3.6,-7.2,-4.6),1.6),((2.6,.4,-3.0),(3.8,-2.8,-3.4),(2.8,-6.2,-3.6),1.6),((3.6,2.4,-2.2),(5.4,-.4,-2.0),(4.8,-4.4,-2.2),1.6)):lk(a,m,b,r0,.06)
  h.g('sd');fr[0]=True
  for a,m,b,r0 in(((3.7,4.2,.8),(5.3,1.4,1.4),(4.7,-3.6,1.9),1.35),((3.6,4.4,-1.2),(5.9,1.4,-1.0),(6.2,-2.0,-1.4),1.5),((-3.7,4.2,.8),(-5.1,1.6,1.2),(-5.0,-2.6,1.3),1.2),((-3.5,4.6,-1.2),(-6.2,2.4,-1.6),(-7.4,-.6,-2.8),1.4)):lk(a,m,b,r0,.05)
  h.g('fr')
  for a,m,b,r0 in(((2.2,6.0,1.4),(4.5,4.8,3.4),(4.3,-.6,3.3),1.15),((1.9,6.3,1.8),(3.4,5.6,4.7),(2.9,.5,4.7),1.25),((1.6,6.5,1.9),(1.9,6.3,5.3),(1.05,.4,5.2),1.2),((1.4,6.5,1.9),(-.2,6.6,5.4),(-.75,2.0,5.2),1.15),((1.2,6.5,1.8),(-2.1,6.6,4.8),(-2.7,2.5,4.8),1.15),((1.0,6.4,1.6),(-3.9,6.3,3.5),(-4.6,.5,3.0),1.15)):lk(a,m,b,r0,.05)
  h.g('top');fr[0]=False
  for a,m,b,r0 in(((1.8,6.3,-.4),(.0,8.0,-1.2),(-3.8,7.6,-2.6),1.0),((.4,6.6,-.2),(-2.4,8.0,-.4),(-6.6,6.4,-1.2),1.05),((2.6,5.8,-1.0),(2.4,7.6,-2.0),(-.4,8.6,-3.6),.8)):lk(a,m,b,r0,.05)
Z=2  # 主人公の1ドット = 背景の2ドット(本編の顔の細かさに合わせる)
def body():
  p=idle0('sword','s');p.update(ty='anim',w='hero',a=YAW,HY=.25,Y=3.4,ln=-1.5,tw=-.20,hip=[0,25.4,0],ank=[[-5,3.4,2],[5,3.4,-2]],fl=3,back=9,tf=3,head=.0,x=None,blink=False,capeV=[25,-23,-20],capeS=9.)
  out(p,V(13.2,30,10),V(-9.4,23,4),nzz((.21,.97,.02)),None);s=S();hero_m.build(s,p,'base');return s
def grid(s,yaw=YAW,el=EL,sc=SC,tones=7):
  s.px=None;r,ox,oy=render(s,yaw,el,sc,tones=tones);r=r.copy();a=r[...,3]>110;r[~a]=0;r[a,3]=255;return r,ox,oy
NE=['...KKKKKKKK.....','.KKKKKKKKKKKKK..','KKKKKKKKKKKKKKK.','.KKKKDDDDDKKKKKK','.KvvDWWDDDDDvvKK','K.wDDWWWPPDDDw..','..wDDDWPPPPDDw..','..wDEDPPPPPDEw..','..wDEEPPPPEEDw..','..wwDEEEEEEDww..','...wDEELLEEDw...','...wwELLLLEww...','....wwLLLLww....','.....wwwwww.....','......SSSSS.....']
FE=['...KKKKKKK.','.KKKKKKKKKK','KKKKKKKKKKK','KKKDDDDKKKK','KvDWWDDDvvK','.wDWWWPDDw.','.wDDWPPPDw.','.wDDPPPPEw.','.wDEPPPEDw.','.wDEEEEEDw.','.wwDELLDww.','..wELLLEw..','..wwLLLww..','...wwwww...','....SSSS...']
NB=['....BBBBBB......','..BBBBBBBBBBB...','BBBBBBBBBBBBBBB.','BB......BBBBBBBB','............BBB.'];FB=['......BBB..','...BBBBBBB.','.BBBBBBBBBB','BBBBBB....B','.BB........']
CO={'K':(20,14,44),'D':(18,44,120),'P':(10,18,66),'E':(46,124,226),'L':(142,224,255),'W':(255,255,255),'w':(246,244,252),'v':(176,178,214),'B':(18,26,84),'m':(140,58,58),'n':(222,150,122),'r':(196,96,90),'o':(228,178,150),'S':(196,128,112),'h':(246,176,160)}
def face(r,ox,oy):
  """目・眉・口を1ドットずつ打つ。髪がかかる所は髪を残す"""
  a=r.astype(int);sk=(a[...,3]>0)&(a[...,0]>150)&(a[...,0]>=a[...,1])&(a[...,1]>a[...,2]-6)&(a[...,2]>90);P=lambda q:q
  def put(rows,x,y,force=False):
    for j,l in enumerate(rows):
      for i,c in enumerate(l):
        if c!='.':
          v,u=y+j,x+i
          if force or sk[v,u]:r[v,u,:3]=CO[c]
  return put
def rim(im,col,w=2,dx=1,dy=0,k=.85,only=None):
  """右うしろの夕陽が、輪郭の右がわだけを光らせる"""
  a=np.asarray(im).astype(np.float32).copy();m=a[...,3]>0;o=np.zeros_like(m)
  for q in range(1,w+1):s_=np.roll(np.roll(m,-dx*q,1),-dy*q,0);o|=m&~s_
  l=a[...,:3].mean(-1)>18
  z=o&l;a[z,:3]=a[z,:3]*(1-k)+np.array(col)*k;return Image.fromarray(a.clip(0,255).astype(np.uint8))
def outline_(im,c=(24,10,40,255)):
  a=im.split()[3];o=a.filter(ImageFilter.MaxFilter(3));b=Image.new('RGBA',im.size,c);b.putalpha(o);b.alpha_composite(im);return b
def hero_im():
  import dotface;dotface.SNAP[0]=True;sc_.EDGE[0]=.6;head2.SMALL[0]=False
  r,ox,oy=render(body(),YAW,EL,SC/Z,tones=6);r=np.pad(r,((3,3),(3,3),(0,0))).copy();a=r[...,3]>110;r[~a]=0;r[a,3]=255;return r,ox+3,oy+3
HX,HY_=104,384
def art4(k=1.):
  sx,sy,sr=170,104,80;d=np.hypot(X-sx,Y-sy)
  bg=ramp(np.clip(Y/N*.86+np.clip(1-d/170,0,1)*.24,0,1),[(20,14,58),(64,24,98),(150,40,112),(236,88,92),(255,164,96),(255,214,140)],14);a=bg
  u=np.arctan2(Y-sy,X-sx);ray=((np.sin(u*11+.9)>.55)&(d>sr+4))*np.clip(1-(d-sr)/170,0,1);a=a+(np.round(ray*4)/4)[...,None]*np.array([44,22,20])
  for w,g in((14,20),(7,32)):a[d<sr+w]+=np.array([g,g*.7,g*.3])
  sun=ramp(np.clip((Y-sy+sr)/(2*sr),0,1),[(255,252,226),(255,232,164),(255,196,104),(255,146,92)],8);m=d<sr
  for i,(y0,h) in enumerate(((112,2),(124,3),(137,4),(151,5),(166,7))):m=m&~((Y>=y0)&(Y<y0+h))  # 夕陽を横切る、細い雲のすじ
  a[m]=sun[m];I=Image.fromarray(a.clip(0,255).astype(np.uint8)).convert('RGBA');D=ImageDraw.Draw(I);R=np.random.RandomState(3)
  for _ in range(34):x,y=int(R.randint(0,N)),int(R.randint(0,84));(np.hypot(x-sx,y-sy)>sr+16) and D.point((x,y),fill=(255,226,240,255))
  for x,y,q in((20,26,2),(46,60,1),(238,14,2)):star(D,x,y,q,(255,232,244,255))
  # 塔: 夕陽の中の影絵に近い色で、窓だけが灯る
  t,ox,oy=lay(tower_a(),.5,-.08,1.80,8);ta=np.asarray(t).astype(np.float32).copy();c=ta[...,:3];l=c.mean(-1,keepdims=True);lit=(c[...,0]>225)&(c[...,1]>195)
  g=np.clip(l/200,0,1);n=np.array([44,18,72])*(1-g)+np.array([196,96,120])*g;n[lit]=c[lit];ta[...,:3]=n;t=rim(Image.fromarray(ta.clip(0,255).astype(np.uint8)),(255,206,140),2,-1);T=Image.new('RGBA',(N,N));T.alpha_composite(t,(max(0,209-ox),max(0,248-oy)));I.alpha_composite(T)
  I=cloudband(I,218,[(255,190,150),(214,92,116),(140,46,112),(84,28,92)],8,10,30)
  I=cloudband(I,246,[(255,160,140),(170,62,118),(104,34,104),(60,20,80)],15,6,26)
  R=np.random.RandomState(11);D=ImageDraw.Draw(I)
  for _ in range(34):  # 風に流れる火の粉(人物のうしろ)
    x,y=int(R.randint(4,250)),int(R.randint(60,250));D.line((x,y,x+R.randint(1,4),y-R.randint(0,2)),fill=[(255,236,170,255),(255,196,110,255)][R.randint(2)])
  r,ox,oy=hero_im();a=r.astype(np.float32);yy=np.mgrid[0:a.shape[0],0:a.shape[1]][0]*Z+(HY_-int(oy*Z));g=np.clip((yy-176)/90,0,1)[...,None]*.55;a[...,:3]=a[...,:3]*(1-g)+a[...,:3]*np.array([.62,.30,.62])*g  # 足もとは夕闇へ
  im=outline_(rim(Image.fromarray(a.clip(0,255).astype(np.uint8)),(255,196,120),1,1,0));im=im.resize((im.width*Z,im.height*Z),0);F=Image.new('RGBA',(N,N));x0,y0=HX-int(ox*Z),HY_-int(oy*Z);F.alpha_composite(im.crop((max(0,-x0),max(0,-y0),im.width,min(im.height,N-y0))),(max(0,x0),max(0,y0)))
  sh=F.split()[3].filter(ImageFilter.GaussianBlur(6));w=Image.new('RGBA',(N,N),(40,8,60,0));w.putalpha(sh.point(lambda v:int(v*.5)));I.alpha_composite(w);I.alpha_composite(F)
  tip=np.argwhere(np.asarray(F)[...,3]>0);tip=tip[tip[:,1]<42][0];gx,gy=int(tip[1])+6,int(tip[0])+22  # 刃のきらめき
  for q,al in((9,70),(5,130)):
    z=Image.new('RGBA',(N,N));ImageDraw.Draw(z).ellipse((gx-q,gy-q,gx+q,gy+q),fill=(255,244,214,al));I.alpha_composite(z)
  D=ImageDraw.Draw(I);[D.line(l,fill=(255,255,255,255)) for l in((gx-13,gy,gx+13,gy),(gx,gy-15,gx,gy+15))];D.polygon([(gx-3,gy),(gx,gy-5),(gx+3,gy),(gx,gy+5)],fill=(255,255,255,255))
  return I.convert('RGB')
def cloudband(I,y0,c,seed,amp,step):
  import icon3;return icon3.cloudband(I,y0,c,seed,amp,step)
if __name__=='__main__':
  m=big(art4());m.save('/tmp/qa/icon.png')
  if 'make' in sys.argv:
    sm=m.crop((40,70,700,730))
    for n in(1024,512,384,256,192,180,167,152,120,96,72,48,32,16):
      q=m if n==1024 else m.resize((n,n),Image.NEAREST if n in(512,256) else Image.LANCZOS)
      if n<=48:q=sm.resize((n,n),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,80,0))
      q.save(OUT+f'icon-{n}.png')
    for n in(192,512):m.resize((n,n),Image.LANCZOS if n<512 else Image.NEAREST).save(OUT+f'maskable-{n}.png')
    sm.resize((48,48),Image.LANCZOS).save(OUT+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
