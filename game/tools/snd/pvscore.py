# オープニングの曲: 映像の秒に合わせて書いた1本(71秒)。森(問いかけ)→ 霧(張りつめる)→ 転落 → 静けさ → ひとりのピアノ → 光 → 塔(主題の全奏)→ 決意 → 題字の一打
import sys,json,os
from render import *
SRt=74.;N=int(SRt*SR);dry=np.zeros((2,N+8*SR));wet=np.zeros((2,N+8*SR));R=np.random.RandomState(5)
def put(y,t,g,pan=0,rv=.35):
  i=max(0,int(t*SR));a=(pan+1)*np.pi/4;L,Q=np.cos(a)*1.2*g,np.sin(a)*1.2*g;e=min(len(y),dry.shape[1]-i)
  if e<=0:return
  dry[0,i:i+e]+=y[:e]*L;dry[1,i:i+e]+=y[:e]*Q;wet[0,i:i+e]+=y[:e]*L*rv;wet[1,i:i+e]+=y[:e]*Q*rv
def n(i,m,t,d,v=.7,g=.5,pan=0,rv=.35):put(nt(i,m,round(d,3),v),t+R.randn()*.004,g,pan,rv)
def d(k,t,g=.6,pan=0,rv=.35):put(drum(k),t,g,pan,rv)
def mel(ins,s,t0,u,key,sc,g,pan=0,o=0,rv=.4,v=.75):
  t=t0
  for a,l,p in parse(s,SC[sc])[0]:n(ins,key+p+o,t0+a*u,l*u*.96,v,g*(1.05 if l>=2 else .95),pan,rv)
A3=57
# ---- 一: 深い森 (0-14.8)
for t,l in((0,7.4),(7.4,7.4)):n('bowbass',33,t+.3,l,.5,.34,0,.3);n('strings',45,t+.6,l,.45,.13,-.3,.5);n('strings',52,t+.9,l,.4,.11,.3,.5)
for t,m,l in((.6,64,6),(4,71,5),(7.6,69,5),(11,67,4)):n('glass',m,t,l,.5,.20,.3 if m>68 else -.3,.6)
for i,(t,m) in enumerate(((1.2,57),(1.75,64),(2.3,69),(2.85,72),(4.9,57),(5.45,64),(6.0,67),(6.55,71),(8.4,53),(8.95,60),(9.5,65),(10.05,69),(12.0,52),(12.55,59),(13.1,64),(13.65,68))):n('harp',m,t,1.2,.55,.30,-.35+.05*(i%4),.55)
mel('flute','5,-1-2-3---5--43-2-------',2.6,.52,69,'min',.30,.1,rv=.6)       # 塔の主題の、ためらいがちな断片
mel('clarinet','5-3-2-----',10.6,.44,57,'min',.30,-.15,rv=.5)
# ---- 二: 鳥 (14.8) → 顔 (17.4) : はじける弦、すぐに静けさ
for i in range(12):n('pizz',69+[0,3,5,7,10,12,15,17,19,22,24,27][i],14.8+i*.045,.2,.8,.32,-.4+i*.07,.4);n('harp',57+[0,3,7,10,12,15,19,22,24,27,31,34][i],14.82+i*.05,.5,.7,.24,.4-i*.06,.5)
n('trem',76,14.82,1.5,.8,.17,.2);n('trem',70,14.82,1.4,.8,.15,-.2);d('taiko2',14.8,.5);n('strings',81,16.6,3.4,.35,.10,.25,.6);n('strings',76,17.0,3.2,.35,.09,-.25,.6);n('celesta',88,18.4,1,.4,.14,.3,.7);n('celesta',83,19.1,1,.4,.12,-.2,.7)
# ---- 三: 霧 (20-24.4) → 崖 (24.4-27.9)
for k,m in enumerate((45,46,51,57)):n('trem',m,20+k*.9,8-k*.9,.55,.10+.012*k,-.5+.33*k,.4)
n('bowbass',33,20,8,.6,.36,0,.3);n('choiru',57,21.4,6,.5,.12,0,.6);n('choiru',58,23.2,4.4,.5,.10,.2,.6)
t=20.2;g=.18
while t<27.6:d('taiko',t,g,0,.4);d('taiko',t+.24,g*.6,0,.4);st=1.25 if t<24 else .9 if t<26 else .62;t+=st;g=min(.52,g+.045)
for i,m in enumerate((69,70,75,74,69,70,76,75)):n('oboe',m,20.8+i*.5,.6,.45,.13,.15,.55)
for i in range(26):n('spicc',57+[0,1,0,6][i%4]+(12 if i>14 else 0),24.8+i*.12,.1,.5+.015*i,.10+.006*i,-.3,.3)
n('brass',46,25.95,1.0,.9,.20,-.2);n('brass',52,25.95,1.0,.9,.18,.2);d('taiko',25.92,.7);n('trem',82,26,2.0,.9,.15,.3);n('trem',81,26,2.0,.9,.15,-.3);d('swell',25.8,.34)
# ---- 四: 転落 (27.9-31.4)
for i in range(24):m=93-i*1.7;n('spicc',int(round(m)),27.95+i*.105,.09,.95,.24,.35-i*.03,.3);n('spicc',int(round(m))-12,27.95+i*.105+.05,.09,.9,.2,-.35+i*.03,.3)
for q in range(4):d('taiko',28.05+q*.58,.72,(-1)**q*.15);d('taiko2',28.28+q*.58,.4,.3);n('brass',50-q*2,28.05+q*.58,.35,.95,.18,-.1)
d('gong',30.5,.62,0,.5);d('taiko',30.5,1.0);n('timp',33,30.5,.9,.95,.8,0,.5);n('bowbass',28,30.5,2.2,.8,.4)
# (31.6-33.6 は無音に近い余韻だけ)
# ---- 五: 目覚め (33.4-40.6) ひとりのピアノ
for t,s in((33.8,'5,---1-2-3-------'),(37.4,'2---1-7,-6,-------')):mel('piano',s,t,.42,69,'min',.42,0,rv=.6,v=.5)
for t,m in((35.0,45),(36.7,52),(38.4,41),(39.8,48)):n('piano',m,t,2.2,.4,.28,-.1,.6)
n('strings',57,36.6,4.2,.35,.09,-.3,.6);n('strings',60,37.4,3.4,.35,.09,.3,.6);n('cello',53,38.2,2.6,.5,.16,.1,.5)
# ---- 六: 光 (40.6-43.6) → 駆けだす (43.6-47.6)  長調へひらく
for m,p in((57,-.4),(61,0),(64,.4),(69,.2)):n('strings',m,40.7,3.1,.45,.12,p,.6)
for i in range(14):n('harp',57+[0,4,7,12,16,19,24][i%7],40.8+i*.2,.8,.55+.01*i,.24,-.4+.06*i,.6);n('celesta',81+[0,4,7,12][i%4],40.9+i*.2,.5,.45,.11,.4,.7) if i%2 else None
n('glock',93,41.0,1,.5,.16,.3,.7);mel('violin','5,-1-2-3-',41.9,.42,69,'maj',.26,.05,rv=.6)
B0=47.6;U=60/106/2;BAR=8*U                                           # 塔: ♩=106。8小節で題字の「2」に当たる
for b in range(2):
  t=B0-2*BAR+b*BAR*1.0;L=((50,54,57,62),(52,56,59,64))[b]
  if t<43.0:t=43.5
  for j,m in enumerate(L):n('strings',m,t,(BAR if b else B0-BAR-43.5),.6+.15*b,.15+.05*b,-.45+.3*j,.5);n('trem',m+12,t,(BAR if b else B0-BAR-43.5),.6+.15*b,.08+.05*b,.45-.3*j,.4)
k=0;t=43.6
while t<B0-.05:n('spicc',(57,61,64,69,66,64,69,73)[k%8]+(12 if t>45.4 else 0),t,.1,.55+.4*(t-43.6)/4,.13+.17*(t-43.6)/4,-.3+.6*(k%2),.35);k+=1;t+=U
for i,m in enumerate((62,64,66,69,71,73,74,76)):n('horn',m,B0-8*U*1.0+i*U,U*1.05,.7+.03*i,.2+.02*i,-.15,.5)
t=45.4;k=0
while t<B0-.02:n('timp',40 if t<46.6 else 40,t,.2,.5+.45*(t-45.4)/2.2,.12+.5*((t-45.4)/2.2)**2,.1,.5);t+=.075
d('swell',B0-2.05,.8,0,.5);d('crash',B0,.62,.15,.6);d('taiko',B0,1.1);d('gong',B0,.34,0,.5)
# ---- 七: 塔。主題の全奏(8小節)
CH=['1','5','6','4','1','5','4','5'];TH=['5,-1-2-3-','5--43-2-','1-3-5-6-','6--54-6-',"5-1'-2'-3'-","5'--4'3'-2'-","1'--76-1'-","2'---5-7-"]
for b in range(8):
  t0=B0+b*BAR;r,pc=chord(CH[b],SC['maj']);quiet=b in(5,6);f=.62 if quiet else 1.;pp=[(A3+x)%12 for x in pc]
  for j,m in enumerate(voice(pp,62)):n('strings',m,t0,BAR,.85,.20*f,-.45+.45*j,.5);n('choir',m+(12 if b>3 else 0),t0,BAR,.8,(.15 if b<4 else .19)*f,.45-.45*j,.6)
  for j,m in enumerate(voice(pp,50)):n('horn',m,t0,BAR,.75,.13*f,-.25+.25*j,.45)
  bm=A3+pc[0];bm-=12*((bm-28)//12);n('bowbass',bm,t0,BAR*.97,.85,.46*f,0,.25);n('cbass',bm,t0,.8,.9,.4*f,0,.25);n('timp',bm+12 if bm<34 else bm,t0,.8,.9,.62*f,.1,.5)
  AN=arpnotes(pp,64)
  for i in range(16):n('harp',AN[[0,1,2,3,4,5,4,3][i%8]%len(AN)]+(12 if b>3 else 0),t0+i*U/2,.5,.6,.17*(1 if i%4 else 1.3),-.45,.5)
  if not quiet:
    for i in range(16):n('spicc',AN[[0,2,1,2,3,2,1,2][i%8]%len(AN)],t0+i*U/2,.09,.7 if i%4 else .9,.15 if i%4 else .2,.4,.3)
    for i,q in enumerate('x..xx.x.'):
      if q=='x':d('taiko' if i==0 else 'taiko2',t0+i*U,(.62 if i==0 else .3),(0 if i==0 else .3))
    for i in range(8):d('march',t0+i*U+(U/2 if i==7 else 0),.10 if i%2 else .16,-.3)
  mel('violin',TH[b],t0,U,A3+12,'maj',(.36 if b<4 else .40)*(.9 if quiet else 1),.12,rv=.55,v=.9);mel('horn',TH[b],t0,U,A3,'maj',.32*f,-.2,rv=.5,v=.9)
  if not quiet:mel('brass',TH[b],t0,U,A3,'maj',.20 if b<4 else .25,-.05,rv=.45,v=.85)
  if b>=4:mel('flute',TH[b],t0,U,A3+24,'maj',.14,.3,rv=.6);mel('violin',TH[b],t0,U,A3,'maj',.2,-.3,rv=.5)
  if b in(2,4):d('crash',t0,.34,.2,.6)
t=B0+7*BAR
while t<B0+8*BAR-.02:q=(t-B0-7*BAR)/BAR;n('timp',40,t,.2,.5+.45*q,.1+.5*q*q,.1,.5);d('snare',t,.02+.12*q*q,-.1,.4);t+=.07
d('swell',B0+8*BAR-2.05,.8,0,.5)
# ---- 八: 題字の一打と余韻
E=B0+8*BAR;print('一打',round(E,3))
for m,p in((45,-.4),(52,.3),(57,-.2),(61,.2),(64,-.4),(69,.4),(73,0),(76,.2)):n('strings',m,E,3.4,.95,.2,p,.6);n('choir',m if m>52 else m+12,E,3.2,.9,.13,-p,.7)
for m in(45,52,57,61,64):n('brass',m,E,2.6,.95,.17,-.1,.5)
n('bowbass',33,E,3.4,.9,.5);n('timp',33,E,1.4,.95,.95,0,.5);d('taiko',E,1.2);d('crash',E,.72,0,.7);d('gong',E,.5,0,.5)
for i,m in enumerate((69,73,76,81,85,88,93,97)):n('glock',m,E+.5+i*.14,1,.55,.15,-.3+.08*i,.7);n('harp',m-12,E+.45+i*.14,1.4,.6,.2,.3-.08*i,.6)
mel('celesta',"5,-1-2-3-----",E+2.2,.4,81,'maj',.18,.2,rv=.7)
# ---- 残響と仕上げ(曲と同じ考え方。強弱の幅は残す)
dry=dry[:,:N];wet=wet[:,:N];n_=int(3.8*SR);t=T(n_);Rr=np.random.RandomState(99);out=np.zeros_like(dry)
for c in(0,1):
  ir=np.zeros(n_)
  for lo,hi,q in((90,500,1.),(500,2200,.85),(2200,7000,.42)):ir+=svf(svf(Rr.randn(n_),hi),lo,.7,'hp')*np.exp(-6.9*t/(2.4*q))
  ir*=np.clip(t/.02,0,1);ir/=np.sqrt((ir**2).sum());M=2**int(np.ceil(np.log2(N+n_)));src=wet[c]*.8+wet[1-c]*.2;out[c]=dry[c]+np.fft.irfft(np.fft.rfft(src,M)*np.fft.rfft(ir,M),M)[:N]*1.5
out=np.array([svf(x,34,.7,'hp') for x in out]);g=10**(-15.5/20)/np.sqrt((out[:,int(48*SR):int(66*SR)]**2).mean());out*=g
# 小さい場面を少し持ち上げる(静けさは残す)
e=np.sqrt(np.convolve((out**2).mean(0)[::441],np.ones(60)/60,'same'));k=np.interp(np.arange(N),np.arange(len(e))*441,np.clip((.09/np.maximum(e,.004))**.34,1,1.75));out*=k
l,r=limiter(out[0],out[1],.84);y=np.array([l,r]);q=np.abs(y);y=np.where(q>.78,np.sign(y)*(.78+.16*np.tanh((q-.78)/.16)),y);fo=np.clip((SRt-T(N))/1.6,0,1);y*=fo;p=int(.12*SR);z=np.concatenate([np.zeros((2,p)),y],1)
OUT='/home/claude/work/snd/out/';subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a','5','-joint_stereo','1',OUT+'bgm_pv.mp3'],input=z.T.astype(np.float32).tobytes(),check=True)
import shutil;G='/home/claude/tower-of-time-killing2/game/public/snd/';shutil.copy(OUT+'bgm_pv.mp3',G);J=json.load(open(G+'snd.json'));J['bgm']['pv']=600;open(G+'snd.json','w').write(json.dumps(J,separators=(',',':')))
rm=lambda a,b:round(float(np.sqrt((y[:,int(a*SR):int(b*SR)]**2).mean())),3)
print('最大',round(float(np.abs(y).max()),2),[(a,b,rm(a,b)) for a,b in((1,7),(8,14),(14.8,16.5),(17.4,20),(20,24),(25,28),(28,31),(32,33.5),(34,40),(41,43.5),(44,47.5),(47.6,53),(53,58),(58.9,63.4),(63.5,65.6),(65.7,68),(69,71))],os.path.getsize(G+'bgm_pv.mp3')//1024)
