# アプリの絵(アイコン)5代目: 大きな月を背に、下から見上げた塔ひとつ。金に光る螺旋の道が、てっぺんの星まで続く。
# 人物は載せない(決まりごと)。256×256 のドット絵を4倍にする
from icon2 import *
H=143
rad=lambda y:47-36.5*(np.clip(y,0,H)/H)**.72
def tower3():
  s=S();st=s.mat(0x4a58a4,sh=0x10123e,hi=0xb0c8ff,spec=.12);sd=s.mat(0x3c4688,sh=0x10123a,hi=0x9cb4f0);gd=s.metal(0xffc24a);wn=s.glow(0xffd66a);pt=s.glow(0xffc552);rf=s.mat(0xd0483c,sh=0x541238,hi=0xffb07a)
  s.g('b');s.cone((0,-16,0),(0,4,0),62,49,sd,disp=ROCK,amp=.9,f=.25)
  K=9
  for k in range(K):y0,y1=H*k/K,H*(k+1)/K;s.g('t%d'%k);s.cone((0,y0,0),(0,y1,0),rad(y0),rad(y1),st,disp=SCALE,amp=.45,f=.26)
  # 螺旋の道: 石の張り出しの上に、光る帯
  n=300;T=4.0;ph=2.2
  for i in range(n):
    u=(i/n);y=6+(H-12)*u**.86;a=u**.8*T*TAU+ph;r=rad(y);w=4.6-3.0*u;s.g('s%d'%(i//12));s.box((sin(a)*(r+w*.55),y,cos(a)*(r+w*.55)),(w*1.25,1.9-1.0*u,w),sd,R=ry(a),o=.2);s.g('p%d'%(i//12));s.box((sin(a)*(r+w*.9),y+2.1-1.1*u,cos(a)*(r+w*.9)),(w*1.25,1.05-.45*u,w*.75),pt,R=ry(a),o=.2)
  # 窓: 道と道のあいだ
  for i in range(30):
    u=(i+.5)/30;y=6+(H-12)*u**.86;a=u**.8*T*TAU+ph+pi;r=rad(y);q=1.7-1.05*u
    s.g('w%d'%i);s.box((sin(a)*(r+.2),y,cos(a)*(r+.2)),(2.5*q,4.0*q,1.),sd,R=ry(a),o=.6);s.box((sin(a)*(r+1.),y,cos(a)*(r+1.)),(1.6*q,3.1*q,.8),wn,R=ry(a),o=.6)
  # 門
  s.g('dr');s.box((0,8,rad(8)+1),(8.5,11,2.5),sd,o=1);s.el((0,19,rad(18)+1.2),(8.5,8,2.5),sd);s.g('dg');s.box((0,6.5,rad(8)+3.6),(5.4,9.5,1.),wn,o=.6);s.el((0,16,rad(16)+3.4),(5.4,5.6,1.),wn)
  # 頂: 張り出した見張り台と、赤い屋根
  s.g('cp');s.cone((0,H-1,0),(0,H+5,0),10.6,15.5,sd,o=.3);s.tor((0,H+5,0),15.2,1.5,gd)
  for j in range(11):a=j*TAU/11;s.box((sin(a)*14.6,H+8,cos(a)*14.6),(2.0,2.8,1.6),st,R=ry(a),o=.2)
  s.g('dm');s.cone((0,H+5,0),(0,H+15,0),9.0,8.6,st,o=.2);s.g('dw');[s.box((sin(a)*8.8,H+10.5,cos(a)*8.8),(1.4,2.8,.8),wn,R=ry(a),o=.4) for a in(-.75,.0,.75)]
  s.g('rf');s.cone((0,H+15,0),(0,H+42,0),13,.4,rf,disp=SCALE,amp=.35,f=.4);s.tor((0,H+15,0),12.8,1.1,gd);return s
def cloudband(I,y0,c,seed,amp=15,step=26):
  # もくもくした雲: 丸をいくつも重ね、上のふちだけを明るくする
  R=np.random.RandomState(seed);a=np.asarray(I).copy();P=[]
  for x in np.arange(-14,N+24,step):
    P.append((x+R.uniform(-6,6),y0+R.uniform(-.5,.5)*amp,step*R.uniform(.62,1.0)))
  P.sort(key=lambda p:p[1])
  for x,y,r in P:
    d=np.hypot(X-x,(Y-y)*1.12);m=(d<r)|((np.abs(X-x)<r)&(Y>y));sh=np.clip(((Y-y)+r)/(r*2.4)+(X-x)/r*.12,0,1);q=ramp(sh,c[1:],5,.7);a[m,:3]=q[m];e=(d<r)&(np.hypot(X-x-1.2,(Y-y-2.2)*1.12)>=r)&(Y<y+r*.1);a[e]=(*c[0],255)
  m=Y>y0+step*.7;b=ramp(np.clip((Y-y0-step*.7)/34,0,1),[c[-2],c[-1]],5,.9);a[m,:3]=b[m];return Image.fromarray(a)
def art3(k=1.):
  mx,my,mr=128,104,84;d=np.hypot(X-mx,Y-my)
  bg=ramp(np.clip(Y/N*.75+np.clip(1-d/190,0,1)*.42,0,1),[(6,16,40),(8,40,70),(14,84,104),(44,142,142),(126,206,182)],12)
  I=Image.fromarray(np.clip(bg,0,255).astype(np.uint8)).convert('RGBA');D=ImageDraw.Draw(I);R=np.random.RandomState(12)
  for _ in range(60):
    x,y=int(R.randint(0,N)),int(R.randint(0,150))
    if np.hypot(x-mx,y-my)>mr+10:D.point((x,y),fill=(206,244,236,255))
  for x,y,r in((22,30,3),(236,40,3),(18,112,2),(240,120,2),(52,14,2),(206,14,2)):star(D,x,y,r,(200,246,236,255))
  a=np.asarray(I).copy()
  for w,g in((16,26),(9,40)):m=(d<mr+w);a[m,:3]=np.clip(a[m,:3].astype(int)+np.array([g,g,int(g*.7)]),0,255)
  mo=ramp(np.clip(((X-mx)*.5+(Y-my))/(mr*2.1)+.5,0,1),[(255,253,232),(255,240,190),(255,216,138)],7);m=d<mr;a[m,:3]=mo[m]
  for cx,cy,r in((74,84,15),(180,60,9),(186,112,17),(70,132,8),(94,46,6),(163,152,7)):  # 月の模様
    q=np.hypot(X-cx,Y-cy);z=(q<r)&m;a[z,:3]=(a[z,:3]*np.array([.955,.925,.86])).astype(np.uint8);z=(q<r)&(np.hypot(X-cx-1.6,Y-cy-1.6)>=r-.4)&m;a[z,:3]=(a[z,:3]*np.array([.95,.9,.82])).astype(np.uint8)
  I=Image.fromarray(a);I=cloudband(I,208,[(214,236,250),(142,184,222),(92,132,190),(58,88,150)],5,12,24)
  t,ox,oy=lay(tower3(),0,.0,1.0*k,8);F=Image.new('RGBA',(N,N));by=int(236 if k==1 else 128+(238-128)*k);F.alpha_composite(t,(max(0,CX-ox),by-oy));al=np.asarray(F.split()[3]);yt=int(np.where(al.max(1)>0)[0][0])
  g=np.asarray(F.split()[3].filter(ImageFilter.GaussianBlur(4)),np.float32)/255;g=np.round(g*4)/4;w=Image.new('RGBA',(N,N),(10,40,70,0));w.putalpha(Image.fromarray((g*70).astype(np.uint8)));I.alpha_composite(w);I.alpha_composite(F)
  # てっぺんの星
  D=ImageDraw.Draw(I);sy=yt-5;r=max(6,int(11*k))
  for q,c in((r,(255,255,255,90)),(int(r*.66),(255,255,255,170))):
    z=Image.new('RGBA',(N,N));ImageDraw.Draw(z).ellipse((CX-q,sy-q,CX+q,sy+q),fill=c);I.alpha_composite(z)
  D=ImageDraw.Draw(I);o=(120,34,60,255);h=int(r*1.5);D.polygon([(CX,sy-h-1),(CX+5,sy-5),(CX+h+1,sy),(CX+5,sy+5),(CX,sy+h+1),(CX-5,sy+5),(CX-h-1,sy),(CX-5,sy-5)],fill=o);D.polygon([(CX,sy-h+2),(CX+3,sy-4),(CX+h-2,sy),(CX+3,sy+4),(CX,sy+h-2),(CX-3,sy+4),(CX-h+2,sy),(CX-3,sy-4)],fill=(255,206,74,255));q=h-5;D.polygon([(CX,sy-q),(CX+1,sy-2),(CX+q,sy),(CX+1,sy+2),(CX,sy+q),(CX-1,sy+2),(CX-q,sy),(CX-1,sy-2)],fill=(255,255,236,255))
  return cloudband(I,int(250 if k==1 else 238),[(255,255,255),(232,242,255),(178,204,240),(112,144,204)],21,10,27).convert('RGB')
if __name__=='__main__':
  m=big(art3());m.save('/tmp/qa/icon.png')
  if 'make' in sys.argv:
    z=big(art3(.80));sm=m.crop((92,30,932,870))
    for n in(1024,512,384,256,192,180,167,152,120,96,72,48,32,16):
      q=m if n==1024 else m.resize((n,n),Image.NEAREST if n in(512,256) else Image.LANCZOS)
      if n<=48:q=sm.resize((n,n),Image.LANCZOS).filter(ImageFilter.UnsharpMask(.6,80,0))
      q.save(OUT+f'icon-{n}.png')
    for n in(192,512):z.resize((n,n),Image.LANCZOS if n<512 else Image.NEAREST).save(OUT+f'maskable-{n}.png')
    sm.resize((48,48),Image.LANCZOS).save(OUT+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
  o=Image.new('RGB',(1500,800),(40,40,48));o.paste(m.resize((768,768),Image.NEAREST),(10,10));r=Image.new('L',(300,300),0);ImageDraw.Draw(r).rounded_rectangle((0,0,299,299),66,fill=255);o.paste(m.resize((300,300),Image.LANCZOS),(800,10),r);r=Image.new('L',(300,300),0);ImageDraw.Draw(r).ellipse((0,0,299,299),fill=255);o.paste(big(art3(.80)).resize((300,300),Image.LANCZOS),(1130,10),r);x=800
  for n in(180,120,72,48,32,16):q=m.resize((n,n),Image.LANCZOS);o.paste(q,(x,340));x+=n+14
  o.save('/tmp/qa/icon_v.png')
