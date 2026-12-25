# アプリの絵(アイコン)10代目(少年向けの、たくましい主人公): 夕陽を背にした主人公と塔。頭身を上げ、剣を構えて見据える。顔は起伏(額・ほお・鼻・くちびる・あご)を計算し、体と同じ左上からの光で陰影をつける。髪も体と同じ立体の塗りにする
from icon2 import *
from icon import tower as tower_a
import hero as hero_m
head2.SMALL[0]=False
YAW,EL,SC=.50,-.06,6.5
PART=['all']
def hair_i(s,O,C,t2,back,g):
  # 風を受けて流れる、とがった毛束。画面の右うしろへなびく
  h=head2.Hair(s,0x2348c0,0x0a1450,hi=0x6fa4ff,band=5.2);lk0=h.lk;fr=[False];h.m=s.mat(0x2450c4,sh=0x081040,spec=.42,gloss=22,hi=0x74a4f6)
  def lk(*q):
    if (PART[0]=='front')==fr[0]:lk0(*q)
  if PART[0]!='front':h.cap((0,2.7,-1.75),(4.7,4.35,4.1))
  h.g('bk')
  for a,m,b,r0 in(((-1.6,5.4,-3.0),(-6.0,6.8,-2.8),(-9.6,5.6,-2.4),1.9),((-2.4,3.6,-3.2),(-6.6,3.6,-2.6),(-9.8,1.8,-2.6),1.9),((-2.6,1.2,-3.2),(-5.8,.2,-2.4),(-8.6,-1.8,-2.8),1.8),((-2.0,-.6,-3.2),(-4.4,-2.2,-2.6),(-6.2,-4.0,-3.0),1.6),((0,-.8,-3.8),(-1.0,-3.0,-4.2),(-2.6,-4.6,-4.2),1.6),((2.6,.6,-3.0),(3.8,-1.6,-3.2),(3.4,-3.8,-3.2),1.6),((3.6,2.6,-2.2),(5.6,.8,-2.0),(6.0,-1.6,-2.0),1.6)):lk(a,m,b,r0,.06)
  h.g('sd');fr[0]=True
  for a,m,b,r0 in(((3.4,4.6,1.4),(5.2,2.6,2.6),(4.7,-2.4,2.9),1.4),((3.6,4.6,-1.2),(6.2,2.8,-1.0),(7.0,.6,-1.2),1.5),((-3.5,4.6,1.2),(-5.1,2.8,2.0),(-4.9,-1.6,2.0),1.2),((-3.5,4.8,-1.2),(-6.4,3.8,-1.4),(-7.8,2.0,-2.2),1.4)):lk(a,m,b,r0,.05)
  h.g('fr')
  for a,m,b,r0 in(((2.2,6.0,1.4),(4.8,5.4,3.4),(4.6,.6,3.6),1.25),((1.9,6.3,1.8),(3.7,6.2,4.7),(3.1,1.5,4.8),1.35),((1.6,6.5,1.9),(2.1,6.8,5.2),(1.1,1.7,5.3),1.3),((1.4,6.5,1.9),(-.3,7.0,5.3),(-1.2,2.3,5.3),1.25),((1.2,6.5,1.8),(-2.2,6.8,4.7),(-3.1,1.7,4.7),1.25),((1.0,6.4,1.6),(-3.9,6.4,3.5),(-4.8,.8,3.0),1.2)):lk(a,m,b,r0,.05)
  h.g('top');fr[0]=False
  for a,m,b,r0 in(((1.8,6.3,-.4),(.0,8.0,-1.2),(-3.8,7.6,-2.6),1.0),((.4,6.6,-.2),(-2.4,8.0,-.4),(-6.6,6.4,-1.2),1.05),((2.6,5.8,-1.0),(2.4,7.6,-2.0),(-.4,8.6,-3.6),.8)):lk(a,m,b,r0,.05)
def body(sword=True):
  p=idle0('sword','s');p.update(ty='anim',w='hero',a=YAW,HY=.02,Y=3.4,ln=-1.5,tw=-.26,hip=[0,25.4,0],ank=[[-5,3.4,2],[5,3.4,-2]],fl=-8,back=9,tf=-5.5,head=.04,x=None,capeV=[-30,-14,-20],capeS=7.,hs=1.34,hcy=43.6)
  out(p,V(12.2,29.5,10),V(-9.4,23,4),nzz((.225,.97,.03)),None);p['ap']=not sword;s=S();o=head2.hair;head2.hair=hair_i
  try:hero_m.build(s,p,'base')
  finally:head2.hair=o
  return s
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
  global PART
  PART[0]='back';B=body();r,ox,oy=grid(B);F=B.face[6];M=np.array(F[:9],float).reshape(3,3);o=np.array(F[9:12],float);q=float(F[12]);ca,sa,ce,se=cos(YAW),sin(YAW),cos(EL),sin(EL);ex=np.array([-ca,0,sa]);ey=np.array([-se*sa,ce,-se*ca])
  p=o+M@np.array((0,0,0.))*q;cx,cy=int(round(ox+p@ex*SC)),int(round(oy-p@ey*SC));H_,W_=r.shape[:2];yy,xx=np.mgrid[0:H_,0:W_]
  # 剣だけの形を取り出しておく(剣のある絵と、ない絵の違い)。髪を重ねたあと、いちばん手前へ戻す
  n_,nx,ny=grid(body(False));dx,dy=int(round(ox-nx)),int(round(oy-ny));Q=np.zeros_like(r);h_,w_=min(H_-max(0,dy),n_.shape[0]-max(0,-dy)),min(W_-max(0,dx),n_.shape[1]-max(0,-dx));Q[max(0,dy):max(0,dy)+h_,max(0,dx):max(0,dx)+w_]=n_[max(0,-dy):max(0,-dy)+h_,max(0,-dx):max(0,-dx)+w_]
  sw=(np.abs(Q.astype(int)-r.astype(int)).max(-1)>6)&(r[...,3]>0)&(xx<cx-12)&((xx+HX-int(ox)<38+(yy+HY_-int(oy))*.19)|(yy+HY_-int(oy)>150));m_=Image.fromarray((sw*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3));import cv2;_,lb,st_,_c=cv2.connectedComponentsWithStats((np.asarray(m_)>0).astype(np.uint8),connectivity=4);sw=(lb==1+int(np.argmax(st_[1:,4])))&(r[...,3]>0);SWD=r.copy()  # いちばん大きなかたまり=剣だけ
  # もとの顔(肌)を消してから、輪郭を描く
  a=r[...,:3].astype(int);hd=(np.abs(xx-cx)<44)&(yy>cy-34)&(yy<cy+31)
  im=Image.fromarray(r);D=ImageDraw.Draw(im);P=lambda L:[(cx+x,cy+y) for x,y in L]
  sk,s1,s2,ln=(253,229,206,255),(238,192,162,255),(214,156,138,255),(120,58,66,255)
  old=(a[...,0]>185)&(a[...,1]>140)&(a[...,2]>110)&(a[...,0]>a[...,2]+14)&((xx>cx-24)|((a[...,0]>a[...,2]+34)&(yy<cy+22)))&(yy>cy-30)&(yy<cy+36)&(xx>cx-36)&(xx<cx+43);q_=np.asarray(im).copy();q_[old,:3]=(12,24,92);im=Image.fromarray(q_);D=ImageDraw.Draw(im)
  poly=[(-29,-36),(-30,3),(-28,13),(-22,23),(-11,31),(0,35),(13,35),(21,31),(29,22),(33,11),(35,2),(36,-8),(35,-36)]
  fm=Image.new('L',(W_,H_),0);ImageDraw.Draw(fm).polygon(P(poly),fill=255);fm=np.asarray(fm)>0;nm=Image.new('L',(W_,H_),0);ImageDraw.Draw(nm).polygon(P([(-22,14),(-21,34),(-10,42),(6,45),(20,41),(25,16)]),fill=255);nm=(np.asarray(nm)>0)&~fm
  u,v=(xx-cx).astype(np.float32),(yy-cy).astype(np.float32);G_=lambda x,y,w,h,a:a*np.exp(-((u-x)/w)**2-((v-y)/h)**2)
  # 起伏: 頭の丸み + 眉の骨・目のくぼみ・鼻すじ・ほお・くちびる・あご
  hz_=36*np.sqrt(np.clip(1-((u-4)/38.)**2-((v+1)/43.)**2,.02,1))
  nx_=8.6+np.clip((v+4)/18,0,1)*2.2;ridge=np.exp(-((u-nx_)/(2.9+np.clip((v+2)/16,0,1)*1.9))**2)*np.clip((v+8)/22,0,1)**.9*np.where(v>14.5,np.exp(-((v-14.5)/1.8)**2),1)*2.6
  hz_=hz_+ridge+G_(-6,-8,11,3.6,2.4)+G_(23,-8,8,3.6,2.2)-G_(-8,2,10,6,1.6)-G_(24,2,8,6,1.5)+G_(-15,12,10,7,1.8)+G_(29,12,6,6,1.2)+G_(7.5,25.2,4.4,1.6,.7)-G_(7.5,28,5.5,1.4,.7)+G_(7,32,7.5,3.6,2.0)
  gy_,gx_=np.gradient(hz_);nn=np.stack([-gx_,-gy_,np.full_like(gx_,1.25)],-1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True);Lk=np.array([-.52,-.50,.69]);lam=np.clip((nn*Lk).sum(-1),0,1);bk=np.clip((nn*np.array([.86,.10,.35])).sum(-1),0,1)
  lum=.48+.60*lam+G_(7,31,8,4,.06);SK=[(84,36,50),(136,70,66),(182,112,86),(214,152,114),(238,188,146),(250,214,176),(255,232,204)]
  def shade_(l,m,n=13):
    b=np.tile(BA,(H_//4+1,W_//4+1))[:H_,:W_];q=np.clip(np.round(np.clip(l,0,1)*n+b*.34)/n,0,1);k=np.linspace(0,1,len(SK));C_=np.array(SK,np.float32);c=np.stack([np.interp(q,k,C_[:,i]) for i in range(3)],-1);a2=np.asarray(im).copy();a2[m,:3]=c[m];return a2
  # 前髪と横髪を上に重ねる
  PART[0]='front';o_=head2.skull;fp=head2.facepaint.put;head2.skull=lambda *q,**k:None
  try:
    S2=S();C_=hero_m.OF['base'];S2.push(o,M,q);hair_i(S2,'base',C_,-2.,9,None);S2.pop()
  finally:head2.skull=o_
  PART[0]='all';f,fx,fy=render(S2,YAW,EL,SC,tones=7);f=f.copy();al=f[...,3]>110
  dx,dy=int(round(ox-fx)),int(round(oy-fy));L=np.zeros_like(r);y0,x0=max(0,dy),max(0,dx);h_=min(H_-y0,f.shape[0]-(y0-dy));w_=min(W_-x0,f.shape[1]-(x0-dx));sub=f[y0-dy:y0-dy+h_,x0-dx:x0-dx+w_].copy();sub[sub[...,3]<=110]=0;sub[sub[...,3]>0,3]=255;L[y0:y0+h_,x0:x0+w_]=sub
  FL=outline_(Image.fromarray(L),(10,16,60,255));al=(np.asarray(FL.split()[3])>0).astype(np.float32);cs=np.asarray(Image.fromarray((np.roll(np.roll(al,5,0),2,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)),np.float32)/255
  lum=lum*(1-.26*cs)-np.clip((u-20)/14,0,1)*.05;r=shade_(lum,fm);im=Image.fromarray(r);ln_=(.34+.24*np.clip((-(u-2))/14,0,1))*(1-.42*np.clip((40-v)/8,0,1));r=shade_(ln_,nm).copy()
  # 夕陽の照り返し: 顔の右のふちに、暖かい光をうすくのせる
  z=fm&(u>31.5)&(v>-4)&(v<20);r[z,:3]=(r[z,:3]*.55+np.array([255,178,120])*.45).astype(np.uint8)
  def px(x,y,c,k=1.):
    x,y=int(round(cx+x)),int(round(cy+y));r[y,x,:3]=(r[y,x,:3]*(1-k)+np.array(c)*k).astype(np.uint8)
  def eye(x0,y0,w,h,ix,ri,near):
    for j in range(-int(h)-7,int(h)+6):
      for i in range(-w-3,w+4):
        t=i/float(w);g=max(0.,1-t*t);sk_=.45*t*(1 if near else -1);top=-h*g**.40+sk_*1.1;bot=h*.72*g**.8+sk_*.3
        if abs(t)<=1 and top<=j<=bot:
          d_=(j-top)/max(1e-3,bot-top);c=np.array([238,232,236])*(.62+.38*min(1,d_*2.1))*(1-.16*max(0,t));q=np.hypot((i-ix)/1.0,(j+.2)/1.22)
          if q<ri:
            e=np.clip((j+ri*1.1)/(2.3*ri),0,1);c=np.array([[18,44,116],[34,92,186],[70,150,222],[120,196,240]],np.float32);c=np.array([np.interp(e,[0,.45,.8,1],c[:,q_]) for q_ in range(3)])
            if q>ri-1.0:c=c*.62
            if np.hypot(i-ix,(j+.1)/1.25)<2.3:c=np.array([12,26,84])
            if d_<.22:c=c*.62
          px(x0+i,y0+j,c)
        elif (abs(t)<=1.0 or (abs(t)<=1.12 and (t<0)==near)) and top-1.9<=j<top:px(x0+i,y0+j,(24,14,44) if j>=top-1.3 else (84,48,62),.97)      # まつげの線
        elif abs(t)<=.8 and top-5.4<=j<top-4.4:px(x0+i,y0+j,(170,104,90),.42)                                 # 二重
        elif abs(t)<=.75 and bot<j<=bot+1:px(x0+i,y0+j,(176,108,92),.42)                                   # 下まぶた
    s_=-1;[px(x0+ix+a_,y0-3+b_,(255,255,255)) for a_,b_ in((-2,0),(-1,0),(-2,1),(-1,1))];0
    o_=-1 if near else 1
    px(x0+o_*(w+1),y0-1,(40,24,46),.8)
  eye(-7,3,8,5.2,1,5.1,True);eye(24,3,7,5.2,0,4.6,False)
  # まゆ: 骨の丸みに沿った、濃淡のある毛
  for x_,L_,y_,d_ in((-7,10,-9,.12),(25,7,-9,-.13)):
    for i in range(-L_,L_+1):
      t=i/L_;y=y_-1.5*(1-t*t)+d_*i-1.4;th=3.0*(1-abs(t-(.25 if L_>8 else -.25))**2.4)+.6
      for j in range(int(np.ceil(th))):px(x_+i,y+j,(14,22,70) if j else (34,52,126),.92)
  # 鼻先・鼻の穴・くちびる
  for x_,y_,k in((7,15,.45),(8,16,.5),(10,17,.55),(11,17,.55),(12,17,.5),(14,16,.6),(15,15,.5),(15,14,.4),(14,13,.3),(6,14,.3)):px(x_,y_,(150,78,62),k)
  for x_,y_,k in((-27,-7,.5),(-26,-8,.5),(-25,-8,.5),(-24,-7,.55),(-24,-6,.6),(-24,-5,.6),(-25,-4,.5),(-26,-2,.5),(-26,-1,.5),(-25,1,.5),(-24,2,.5),(-24,3,.45),(-25,5,.5),(-26,6,.45),(-23,8,.4),(-23,9,.45),(-24,11,.5),(-22,-8,.35),(-22,-7,.4),(-22,-6,.4)):px(x_,y_,(150,78,62),k)  # 耳
  for x_,y_,k in((10,12,.75),(10,13,.8),(11,13,.6),(9,9,.35),(9,6,.3)):px(x_,y_,(255,246,226),k)
  for i in range(-5,6):px(8+i,24,(112,46,50),.92 if abs(i)<5 else .55)      # 結んだ口
  [px(8+i,25,(206,126,104),.5) for i in range(-3,4)];[px(8+i,27,(176,104,80),.4) for i in range(-2,3)]
  im=Image.fromarray(r);im.alpha_composite(FL);r=np.asarray(im).copy();a=r[...,:3].astype(int)
  hr=(a[...,2]>a[...,0]+40)&(a[...,2]>a[...,1]+24)&(r[...,3]>0)&(yy<cy+42)&(np.abs(xx-cx)<60)&~((yy>cy-7)&(yy<cy+9)&(xx>cx-9)&(xx<cx+28)&(L[...,3]==0))&((a[...,2]-a[...,0]>88)|((a[...,0]<46)&(a[...,2]<150)&(np.abs(xx-cx-4)<46)));t=np.clip((yy-(cy-40))/80,0,1);t=np.round(t*6+np.tile(BA,(H_//4+1,W_//4+1))[:H_,:W_]*.8)/6;f_=(1.12-.30*np.clip(t,0,1))[...,None];v=r[...,:3].astype(np.float32)*f_+np.array([10,14,0])*(1-np.clip(t,0,1))[...,None];r[hr,:3]=v[hr].clip(0,255)
  eg=np.asarray(Image.fromarray((sw*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>0;eg&=~sw&(r[...,3]>0)&(yy<cy+34);r[eg,:3]=(18,16,52);r[sw]=SWD[sw]
  pass
  return r,ox,oy
HX,HY_=96,398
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
  R=np.random.RandomState(11);D=ImageDraw.Draw(I)
  for _ in range(34):  # 風に流れる火の粉(人物のうしろ)
    x,y=int(R.randint(4,250)),int(R.randint(60,250));D.line((x,y,x+R.randint(1,4),y-R.randint(0,2)),fill=[(255,236,170,255),(255,196,110,255)][R.randint(2)])
  r,ox,oy=hero_im();im=Image.fromarray(r)
  a=np.asarray(im).astype(np.float32).copy();yy=np.mgrid[0:a.shape[0],0:a.shape[1]][0]+(HY_-int(oy));g=np.clip((yy-168)/90,0,1)[...,None]*.62;a[...,:3]=a[...,:3]*(1-g)+a[...,:3]*np.array([.62,.30,.62])*g  # 足もとへ向かって、夕闇に沈める
  im=Image.fromarray(a.clip(0,255).astype(np.uint8));im=rim(im,(255,196,120),2,1);im=outline_(im);F=Image.new('RGBA',(N,N));x0,y0=HX-int(ox),HY_-int(oy);F.alpha_composite(im.crop((max(0,-x0),max(0,-y0),im.width,min(im.height,N-y0))),(max(0,x0),max(0,y0)))
  sh=F.split()[3].filter(ImageFilter.GaussianBlur(6));w=Image.new('RGBA',(N,N),(40,8,60,0));w.putalpha(sh.point(lambda v:int(v*.5)));I.alpha_composite(w);I.alpha_composite(F)
  tip=np.argwhere(np.asarray(F)[...,3]>0);tip=tip[tip[:,1]<60][0];gx,gy=int(tip[1])+6,int(tip[0])+22  # 刃のきらめき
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
