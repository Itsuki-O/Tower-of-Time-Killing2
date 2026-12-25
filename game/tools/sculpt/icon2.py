# アプリの絵(アイコン)4代目: 砂時計のくびれを突きぬけて立つ、螺旋階段の塔。下は砂と夕映え、上は星空。
# 256×256 の一枚のドット絵として組み立て、最後に4倍へ拡大する(どの部分もドットの大きさが同じになる)
import sys,os
from hero import *
from hmove import idle0,out,V,nzz
from PIL import ImageFilter,ImageDraw
import sc as sc_;head2.SMALL[0]=True
TAU=2*pi;N=256;CX=128;NK=99;OUT='/home/claude/tower-of-time-killing2/game/public/icons/'
Y,X=np.mgrid[0:N,0:N].astype(np.float32)
BA=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],np.float32)/16-.5
def ramp(t,cols,n=9,dit=.9):  # 段のある色の移り変わり(市松のにじみつき)
  C=np.array(cols,np.float32);d=np.tile(BA,(N//4,N//4));q=np.clip(np.round(t*n+d*dit)/n,0,1);k=np.linspace(0,1,len(C));return np.stack([np.interp(q,k,C[:,c]) for c in range(3)],-1)
def halfw(y):  # ガラスの半分の幅
  y=np.asarray(y,np.float32);up=np.clip((NK-y)/(NK-38),0,1.2);dn=np.clip((y-NK)/(216-NK),0,1.2);k=np.where(y<NK,up,dn);R=np.where(y<NK,66,76)
  return 12+(R-12)*np.clip(np.sin(np.pi*.5*np.clip(k*1.32,0,1))**1.35,0,1)*np.where(k>.8,np.sqrt(np.clip(1-((k-.8)/.34)**2,0,1))*.12+.88,1)
def tower():
  s=S();st=s.mat(0xd8b894,sh=0x5a2c4c,hi=0xfff0cc,spec=.1);sd=s.mat(0xa06a58,sh=0x3c1a3c,hi=0xf8cc98);gd=s.metal(0xf8c050);wn=s.glow(0xfff0a0);rf=s.mat(0x2f6fc0,sh=0x141c5c,hi=0xa8e0ff)
  H=92;rad=lambda y:17.5-11.0*(y/H)**.92
  s.g('b');s.cone((0,-10,0),(0,3,0),24,19.5,sd,disp=ROCK,amp=.8,f=.3)
  for k in range(6):
    y0,y1=H*k/6,H*(k+1)/6;s.g('t%d'%k);s.cone((0,y0,0),(0,y1,0),rad(y0),rad(y1),st,disp=SCALE,amp=.3,f=.4)
  # 外をめぐる螺旋階段
  n=150;T=4.6
  for i in range(n):
    u=i/n;a=u*T*TAU+.6;y=2+u*(H-7);r=rad(y)+1.7-u*.5;s.g('s%d'%(i//10));s.box((sin(a)*r,y,cos(a)*r),(2.3-1.*u,1.05,2.3-.8*u),sd,R=ry(a),o=.15)
  for i in range(20):
    u=(i+.5)/20;a=u*T*TAU+.6+pi*.9;y=6+u*(H-14);r=rad(y);s.g('w%d'%i);s.box((sin(a)*(r+.1),y,cos(a)*(r+.1)),(1.9-.7*u,3.-.9*u,.9),sd,R=ry(a),o=.5);s.box((sin(a)*(r+.6),y,cos(a)*(r+.6)),(1.25-.4*u,2.3-.7*u,.7),wn,R=ry(a),o=.5)
  s.g('rf');s.cone((0,H,0),(0,H+4,0),9.2,8.2,sd,o=.2);s.tor((0,H+4,0),8.6,.9,gd)
  for j in range(8):a=j*pi/4;s.box((sin(a)*8.2,H+6,cos(a)*8.2),(1.2,1.8,1.2),st,R=ry(a),o=.2)
  s.cone((0,H+4,0),(0,H+30,0),6.2,.3,rf,disp=SCALE,amp=.3,f=.5);return s
def frame(top):
  s=S();g=s.metal(0xf0b040);w=s.mat(0x8c4a34,sh=0x34122c,hi=0xf0a868,spec=.35,gloss=18);j=s.mat(0x38c8d8,emi=.35,hi=0xffffff,spec=1,gloss=30)
  if top:
    s.g('a');s.cone((0,0,0),(0,8,0),35,36,w,o=.8);s.g('g');s.tor((0,0,0),34.6,1.9,g);s.tor((0,8.4,0),36,2.1,g);s.cone((0,8,0),(0,10,0),30,24,w,o=.6)
  else:
    s.g('a');s.cone((0,-9,0),(0,0,0),39,36,w,o=.8);s.g('g');s.tor((0,0,0),35.6,1.9,g);s.tor((0,-9.4,0),39.4,2.5,g)
  for k in range(5):
    a=(k-2)*.62;y=4 if top else -4.6;r=36.2 if top else 38.2;s.g('j%d'%k);s.el((sin(a)*r,y,cos(a)*r),(2.7,2.7,1.8),g,R=ry(a));s.el((sin(a)*(r+1.4),y,cos(a)*(r+1.4)),(1.7,1.7,1.2),j,R=ry(a))
  return s
def post():
  s=S();g=s.metal(0xf0b040);w=s.mat(0x9c5438,sh=0x3a142c,hi=0xffb878,spec=.35,gloss=18);H=95
  s.g('p');s.cone((0,0,0),(0,H,0),3.3,3.3,w,o=.3);s.g('q')
  for y,r in((2,4.4),(H-2,4.4),(H*.3,3.9),(H*.7,3.9)):s.tor((0,y,0),r-.6,1.3,g)
  s.el((0,H*.5,0),(5.6,7.5,5.6),w,k=1);s.tor((0,H*.5,0),5.4,1.2,g);return s
def hero():
  p=idle0('sword','s');p.update(ty='anim',a=2.5,HY=.0,Y=3.4,ln=-2,tw=.1,hip=[0,25.4,0],ank=[[-4.4,3.4,2],[4.4,3.4,-2]],fl=5.5,back=7,tf=3.2,head=-.35,x=None,capeV=[15,-20,-10],capeS=2.6);out(p,V(11,47,3),V(-8.4,25,2),nzz((.12,1,.1)),None)
  s=S();build(s,p,'base');return s
def lay(s,yaw,el,sc,tones=6,ol=True):
  r,ox,oy=render(s,yaw,el,sc,tones=tones);r=np.pad(r,((2,2),(2,2),(0,0)));im=Image.fromarray(r);a=im.split()[3].point(lambda v:255 if v>110 else 0);im.putalpha(a)
  if ol:
    o=a.filter(ImageFilter.MaxFilter(3));b=Image.new('RGBA',im.size,(26,12,40,255));b.putalpha(o);b.alpha_composite(im);im=b
  return im,int(round(ox))+2,int(round(oy))+2
def warm(im):  # 金具の端に出る灰色の照り返しを、金色の光に寄せる
  a=np.asarray(im).astype(np.float32).copy();c=a[...,:3];mx,mn=c.max(-1),c.min(-1);l=c.mean(-1);yy=np.arange(a.shape[0])[:,None]*np.ones_like(l);m=(a[...,3]>0)&((c[...,2]>c[...,0]*.62)&(c[...,2]<c[...,0]*1.18))&(l>60);a[m,:3]=np.clip(l[m][:,None]*np.array([1.42,1.02,.46]),0,255);return Image.fromarray(a.astype(np.uint8))
def star(D,x,y,r,c):D.line((x-r,y,x+r,y),fill=c);D.line((x,y-r,x,y+r),fill=c);D.point((x,y),fill=(255,255,255,255))
def art(k=1.):
  # 背景: 深い青から、足もとの金へ。砂時計の後ろから光
  d=np.hypot((X-CX)/1.0,(Y-112)/1.12);bg=ramp(np.clip(1-d/176,0,1)**1.25,[(10,12,42),(18,28,84),(30,66,140),(64,134,186),(150,212,214)],11)
  a=np.arctan2(Y-112,X-CX);ray=((np.sin(a*14+.4)>.25)&(d>40))*np.clip(1-abs(d-105)/95,0,1);bg=bg+(np.round(ray*4)/4)[...,None]*np.array([26,34,34])
  I=Image.fromarray(np.clip(bg,0,255).astype(np.uint8)).convert('RGBA');D=ImageDraw.Draw(I);R=np.random.RandomState(4)
  for _ in range(46):
    x,y=R.randint(0,N,2)
    if np.hypot(x-CX,y-112)>92:D.point((int(x),int(y)),fill=(210,232,255,255))
  for x,y,r in((26,44,3),(232,70,3),(20,150,2),(238,168,2),(222,22,2),(40,12,2)):star(D,x,y,r,(190,226,255,255))
  F=Image.new('RGBA',(N,N));
  def pst(im,ox,oy,x,y):F.alpha_composite(im,(int(x-ox),int(y-oy)))
  # 奥の柱
  p,ox,oy=lay(post(),0,.0,1.84);
  # ガラスの中
  hw=halfw(Y);ins=(np.abs(X-CX)<hw)&(Y>34)&(Y<217);up=Y<NK
  skyU=ramp(np.clip((Y-34)/(NK-34),0,1),[(14,10,52),(32,26,104),(64,52,160),(126,92,196)],8);skyD=ramp(np.clip((Y-NK)/(205-NK),0,1),[(120,60,140),(206,84,120),(250,146,96),(255,214,130)],9)
  g=np.where(up[...,None],skyU,skyD);dd=np.hypot(X-150,(Y-168));sun=dd<27;g[sun]=(255,244,196);g[(dd>=27)&(dd<30)]=(255,226,150)
  rs=np.random.RandomState(9)
  for (y0,c0,c1) in((176,(236,120,110),(255,186,130)),(188,(196,78,112),(240,132,112))):  # 遠い雲
    t=y0+3*np.sin(X*.09+y0)+4*np.abs(np.sin(X*.06+y0*2));m=(Y>t)&~up;g[m]=c0;g[m&(Y<t+2)]=c1
  G=Image.fromarray(np.clip(g,0,255).astype(np.uint8)).convert('RGBA');GD=ImageDraw.Draw(G)
  for _ in range(34):x,y=rs.randint(66,190),rs.randint(42,92);GD.point((x,y),fill=(226,232,255,255))
  for x,y,r in((88,60,2),(170,52,3),(158,78,2),(100,82,2)):star(GD,x,y,r,(214,224,255,255))
  # 上の砂(くびれへ吸いこまれる、光る輪)
  tw,tx,ty=lay(tower(),.35,.10,1.17,7);sp=Image.new('RGBA',(N,N))
  gl=Image.new('RGBA',(N,N));gl.paste(tw,(CX-tx,203-ty));al=np.asarray(gl.split()[3].filter(ImageFilter.GaussianBlur(5)),np.float32)/255;al=np.round(al*5)/5;h_=Image.new('RGBA',(N,N),(255,236,170,0));h_.putalpha(Image.fromarray((al*150).astype(np.uint8)));G.alpha_composite(h_);G.alpha_composite(gl)
  GD=ImageDraw.Draw(G);tip=np.asarray(gl.split()[3]);yt=int(np.where(tip.max(1)>0)[0][0])
  for r,c in((9,(150,210,255,120)),(6,(200,236,255,190))):
    q=Image.new('RGBA',(N,N));ImageDraw.Draw(q).ellipse((CX-r,yt-2-r,CX+r,yt-2+r),fill=c);G.alpha_composite(q)
  GD=ImageDraw.Draw(G);GD.line((CX-13,yt-2,CX+13,yt-2),fill=(236,250,255,255));GD.line((CX,yt-17,CX,yt+9),fill=(236,250,255,255));GD.polygon([(CX-3,yt-2),(CX,yt-8),(CX+3,yt-2),(CX,yt+4)],fill=(255,255,255,255))
  # 下の砂の山
  t=203-13*np.exp(-((X-CX)/40)**2)+2.2*np.sin(X*.13)+1.1*np.sin(X*.31+1);m=(Y>t)&~up;sa=ramp(np.clip((Y-t)/22,0,1),[(255,226,140),(246,186,92),(206,122,72),(150,70,66)],6);ga=np.asarray(G).copy();ga[m,:3]=sa[m];ga[m&(Y<t+1.2),:3]=(255,248,206);sp_=np.random.RandomState(2).rand(N,N);ga[m&(sp_>.94),:3]=(255,238,170);ga[m&(sp_<.05),:3]=(190,110,72)
  # 落ちる砂
  for i in range(70):
    y=int(NK-6+rs.rand()*96);x=int(CX+rs.randn()*(3+max(0,y-NK)*.22));
    if 0<=x<N and abs(x-CX)<halfw(y)-3 and y>NK-6:ga[y,x,:3]=(255,232,150)
  G=Image.fromarray(ga)
  he,hx_,hy_=lay(hero(),2.5,.05,.88,6);G.alpha_composite(he,(82-hx_,207-hy_))
  mask=Image.fromarray((ins*255).astype(np.uint8));
  for x in(41,215):pst(p,ox,oy,x,214)
  F.paste(G,(0,0),mask)
  # ガラスのふちと照り
  fa=np.asarray(F).copy().astype(np.float32);e=hw-np.abs(X-CX);L=(Y>34)&(Y<217)
  def mix(m,c,k):fa[m,:3]=fa[m,:3]*(1-k)+np.array(c)*k;fa[m,3]=255
  mix(L&(e>0)&(e<1.6),(236,252,255),.95);mix(L&(e>=1.6)&(e<4.6),(150,214,240),.5);mix(L&(e<=0)&(e>-1.5),(24,16,56),1);mix(L&(X<CX)&(e>7)&(e<11)&(((Y>46)&(Y<76))|((Y>146)&(Y<186))),(255,255,255),.72);mix(L&(X<CX)&(e>7)&(e<10)&(((Y>79)&(Y<83))|((Y>189)&(Y<193))),(255,255,255),.6);mix(L&(X>CX)&(e>6)&(e<8.4)&(((Y>52)&(Y<84))|((Y>158)&(Y<200))),(190,232,255),.45)
  F=Image.fromarray(np.clip(fa,0,255).astype(np.uint8))
  b,ox,oy=lay(frame(False),0,.065,2.62,8);F.alpha_composite(warm(b),(CX-ox,217-oy));b,ox,oy=lay(frame(True),0,-.05,2.62,8);F.alpha_composite(warm(b),(CX-ox,37-oy))
  if k!=1:
    n=int(N*k);F=F.resize((n,n),Image.LANCZOS) if 0 else F.resize((n,n),Image.NEAREST);z=Image.new('RGBA',(N,N));z.paste(F,((N-n)//2,(N-n)//2));F=z
  sh=F.split()[3].filter(ImageFilter.GaussianBlur(5));w=Image.new('RGBA',(N,N),(6,6,30,0));w.putalpha(sh.point(lambda v:int(v*.6)));I.alpha_composite(w,(0,0));I.alpha_composite(F);return I.convert('RGB')
def big(im):return im.resize((1024,1024),Image.NEAREST)
if __name__=='__main__':
  m=big(art());m.save('/tmp/qa/icon.png')
  if 'make' in sys.argv:
    z=big(art(.80))
    for n in(1024,512,384,256,192,180,167,152,120,96,72,48,32,16):
      q=m if n==1024 else m.resize((n,n),Image.NEAREST if n in(512,256) else Image.LANCZOS)
      if n<=48:q=m.crop((92,20,932,860+0)).resize((n,n),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,80,0))
      q.save(OUT+f'icon-{n}.png')
    for n in(192,512):z.resize((n,n),Image.LANCZOS if n<512 else Image.NEAREST).save(OUT+f'maskable-{n}.png')
    m.crop((92,20,932,860)).resize((48,48),Image.LANCZOS).save(OUT+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
  o=Image.new('RGB',(1500,800),(40,40,48));o.paste(m.resize((768,768),Image.NEAREST),(10,10));r=Image.new('L',(300,300),0);ImageDraw.Draw(r).rounded_rectangle((0,0,299,299),66,fill=255);o.paste(m.resize((300,300),Image.LANCZOS),(800,10),r);x=800
  for n in(180,120,72,48,32,16):q=m.resize((n,n),Image.LANCZOS);o.paste(q,(x,340));x+=n+14
  o.save('/tmp/qa/icon_v.png')
