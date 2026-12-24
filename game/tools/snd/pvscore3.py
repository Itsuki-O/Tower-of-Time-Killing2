# オープニングの曲(3代目): 映像の秒に合わせて書いた1本。森のクラリネット → 羽音 → 霧と鼓動 → 転落 → ひとりのピアノ → 光 → 塔(主題の全奏・6/8) → 題字の一打
import sys
from orch import *
import orch
T_=74.;N=int(T_*SR);dry=np.zeros((2,N+9*SR),np.float32);wet=np.zeros_like(dry);R=np.random.RandomState(8);cnt={}
def put(y,t,g,pan,rv,wd=.55):
  i=max(0,int(t*SR));a=(np.clip(pan,-1,1)+1)*np.pi/4;md=(y[0]+y[1])*.5;sd=(y[0]-y[1])*.5*wd;e=min(y.shape[1],dry.shape[1]-i)
  if e<=0:return
  l=((md+sd)*np.cos(a)*1.3*g)[:e];r=((md-sd)*np.sin(a)*1.3*g)[:e];dry[0,i:i+e]+=l*.75;dry[1,i:i+e]+=r*.75;wet[0,i:i+e]+=l*rv;wet[1,i:i+e]+=r*rv
def n(i,m,t,d,v=.6,g=.6,pan=None,rv=1.):
  q=P_.get(i) or (0,0)+SYN[i][1:];cnt[i]=cnt.get(i,0)+1;y,pre=note(i,int(m),round(float(d),2),round(float(v),1),cnt[i]%4);put(y,t-pre+R.randn()*.004,g*q[4],q[2] if pan is None else pan,q[3]*.62*rv)
def d(k,t,v=.7,g=.6,pan=0):put(drum(k,round(v,1),int(t*10)%5),t,g,pan,.55,.9)
def ti(m,t,v,g):put(timp(m,round(v,1),int(t*20)%2),t,g,.05,.7)
def me(i,s,t0,u,key,sc,g,v=.6,o=0,pan=None):
  M=parse(s,SC[sc])[0]
  for j,(a,l,p) in enumerate(M):n(i,key+p+o,t0+a*u,l*u*1.03,v*(1.05 if l>=2 else .92),g,pan)
F4=65;D4=62
# 一 深い森 0〜14.8 (ニ短調)
for t,l in((.2,7.4),(7.4,7.6)):
  n('cb',38,t,l,.3,.4)
  for m,i in((50,'vc'),(57,'vla'),(65,'vla')):n(i,m,t+.4,l,.3,.26)
n('vln',81,3.4,5,.2,.13);n('vln',79,9.2,5.4,.2,.13)
for i,(t,m) in enumerate(((1.1,50),(1.6,57),(2.1,62),(2.6,65),(4.8,53),(5.3,60),(5.8,65),(6.3,69),(8.3,46),(8.8,53),(9.3,58),(9.8,62),(12.1,45),(12.6,52),(13.1,57),(13.6,61))):n('harp',m,t,1.4,.5,.5)
me('cl','1--2-35--3--',2.5,.42,D4,'min',.62,.5);me('fl','6---532---',8.6,.42,D4,'min',.5,.5,12);me('ob','5,--1-2',12.6,.36,D4,'min',.38,.4)
# 二 鳥 14.8 → 顔 17.4
for i in range(14):
  n('vlnz',[62,65,69,70,74,77,81][i%7]+(12 if i>6 else 0)-(12 if i<3 else 0),14.8+i*.042,.15,.9,.5);n('harp',[50,57,62,65,69,74,77][i%7]+12*(i//7),14.82+i*.045,.5,.8,.4)
for i in range(9):n('pics' if i%2 else 'fls',[86,89,93,88,91,94,89,93,98][i]-(0 if i%2 else 12),14.95+i*.085,.08,.8,.3)
n('vlnt',74,14.82,1.5,.8,.3);n('vlnt',68,14.82,1.5,.8,.3);d('taiko2',14.8,.8,.6);d('susst',14.8,.6,.35)
n('vln',81,16.7,3.4,.2,.2);n('vln',74,17.,3.2,.2,.16);n('celesta',86,18.3,1,.4,.3);n('celesta',81,18.95,1,.4,.26);n('vla',64,17.4,2.8,.3,.2)
# 三 霧 20〜27.9
for k,m in enumerate((38,44,50,57)):n('vct',m,20+k*.8,8-k*.8,.4+.1*k,.26+.02*k)
n('cb',38,20,8,.5,.6);n('choiru',57,21.6,6,.5,.3);n('choiru',58,23.4,4.6,.5,.26)
t=20.2;g=.4
while t<27.5:d('taiko',t,g,.55);d('taiko',t+.24,g*.6,.36);t+=1.2 if t<24 else .88 if t<26 else .6;g=min(.95,g+.05)
me('bn','1-b2-1-#7,-1-',20.7,.42,50,'har',.5,.5);me('cls','(1.b2.3.b2.1.b2.4.3.)',23.2,.5,62,'har',.4,.5)
for i in range(28):n('vlas' if i<14 else 'vlns',50+[0,1,0,6][i%4]+(12 if i>13 else 0),24.7+i*.114,.09,.4+.02*i,.26+.012*i)
for m in(44,50,56):n('tb',m,25.95,1.1,.9,.42)
d('taiko',25.92,1,.8);n('vlnt',80,26,2,.9,.36);n('vlnt',74,26,2,.9,.3);d('sus',25.95,.9,.4)
# 四 転落 27.9〜31.4
for i in range(25):m=int(round(91-i*1.55));n('vlns' if m>=67 else 'vlas' if m>=55 else 'vcs',m,27.93+i*.1,.08,1,.55-i*.006);n('vlns' if m>79 else 'vlas' if m-7>=50 else 'vcs',m-7,27.98+i*.1,.08,.9,.42)
for q in range(4):d('taiko',28.02+q*.58,1,.9,(-1)**q*.2);d('taiko2',28.28+q*.58,.8,.5,.3);n('tbs',50-q*2,28.02+q*.58,.3,1,.6);n('tus',38-q*2 if 38-q*2>=33 else 33,28.02+q*.58,.3,1,.6)
for i in range(20):ti(45,29.1+i*.07,.3+.03*i,.1+.03*i)
d('bd',30.5,1,1.1);d('gong',30.5,.95,.9);d('taiko',30.5,1,1.);ti(38,30.5,1,.9);n('tu',34,30.5,1.6,.9,.6);n('cbs',29,30.5,.6,1,.8)
# 五 ひとりのピアノ 33.4〜40.6
me('pf','5,---1-2-3-----',33.7,.36,D4,'min',.95,.4);me('pf','6---532-----',37.1,.36,D4,'min',.95,.4)
for t,m in((34.4,38),(35.1,45),(35.9,50),(36.8,41),(38.1,46),(38.8,53),(39.7,48),(40.1,55)):n('pf',m,t,1.8,.3,.62)
n('vc',50,36.4,2.2,.3,.36);n('vc',46,38.2,2,.4,.38);n('vla',62,38.2,2.6,.3,.26);n('vla',64,39.8,1.6,.4,.26)
# 六 光 40.6 → 走りだす 43.6〜47.6 (へ長調へひらく)
for m,i in((53,'vc'),(60,'vla'),(65,'vln'),(69,'vln'),(72,'vln')):n(i,m,40.6,3.3,.4,.36)
for i in range(16):n('harp',[53,57,60,65,69,72,77,81][i%8]+(12 if i>7 else 0),40.7+i*.09 if i<8 else 41.6+(i-8)*.11,.8,.6,.45)
n('glk',89,41.1,1,.5,.26);n('glk',84,41.7,1,.5,.22);me('fl','5--3--',41.7,.36,F4,'maj',.5,.5,12);n('hn',60,42.2,1.5,.4,.36)
B0=47.6;U=2.264/6;BAR=6*U;t1=B0-2*BAR
for b,(ms,bs) in enumerate((((58,62,65,70),46),((60,64,67,70),48))):
  t=43.4 if b==0 else t1+BAR;l=(t1+BAR-43.4) if b==0 else BAR
  for j,m in enumerate(ms):n(('vc','vla','vln','vln')[j] if m>=55 or j<2 else 'vla',m,t,l,.5+.2*b,.36+.12*b);n('vlnt',m+12,t,l,.5+.2*b,.16+.1*b)
  n('cb',bs-12+12*(bs<40),t,l,.5+.2*b,.5+.15*b)
t=43.4;k=0
while t<B0-.05:q=(t-43.4)/4.2;ch=(58,62,65,70,74,70,65,62) if t<t1+BAR else (60,64,67,70,76,70,67,64);n('vlas',ch[k%8],t,.09,.4+.5*q,.3+.32*q);n('vcs',ch[k%8]-12,t,.09,.4+.5*q,.22+.3*q) if k%2==0 else None;d('hand',t,.4+.4*q,.16+.3*q) if k%3==0 else None;k+=1;t+=U/2
for i,p in enumerate((58,60,62,65,67,69,70,72,74,76,77,79)):n('hn' if p<72 else 'tp',p,B0-12*U+i*U,U*1.05,.5+.04*i,.3+.03*i)
for i in range(30):q=i/30;ti(48,B0-2.25+i*.075,.2+.75*q,.1+.75*q*q)
y=SY.drum('swell').astype(np.float32);put(np.stack([y,y])*.5,B0-2.05,.8,0,.5)
# 七 塔: 主題の全奏 8小節
CH=chords("1 1/7 6 5 4 5 3|6 2|5",SC['maj'],6);ME="1--2-3 5--3-- 6---53 2---5,- 6---71' 2'--7-- 1'--3'-- 2'---5'-"
d('crash',B0,1,.85);d('bd',B0,1,.9);d('gong',B0,.7,.4)
f=lambda t:.68 if B0+5*BAR-.05<=t<B0+7*BAR-.05 else 1.12 if t>=B0+7*BAR-.05 else 1.
for a,l,b,p in CH:
  t=B0+a*U;q=f(t);pc=[F4+x for x in p]
  for j,m in enumerate(voic(pc,57,4)):n(('vc','vla','vln','vln')[j] if m>=55 or j<2 else 'vla',m,t,l*U,.8*q,.46*q)
  for j,m in enumerate(voic(pc,52,3)):n('tb' if j<2 else 'hn',m,t,l*U,.7*q,.34*q)
  for m in voic(pc,64,3):n('choir',m,t,l*U,.8,.26*q)
  bm=F4+b;bm-=12*((bm-28)//12);bm-=12 if bm>39 else 0;bm+=12 if bm<28 else 0;n('cb',bm,t,l*U,.8,.75*q);n('tu',max(29,bm),t,l*U*.9,.7*q,.5*q);ti(F4+b-12*((F4+b-38)//12),t,.8*q,.7*q)
for i in range(48*2):
  t=B0+i*U/2;q=f(t);c=[c for c in CH if c[0]<=i/2+1e-6][-1];Ls=[x+12*z for z in range(3,8) for x in sorted({(F4+y)%12 for y in c[3]}) if x+12*z>=60];n('harp',Ls[[0,1,2,3,4,5,6,5,4,3,2,1][i%12]],t,.5,.6,.34*q)
  if q>.9:n('vlas',Ls[[0,1,2,1][i%4]],t,.08,.6 if i%3 else .8,.3)
  if q>.9 and i%2==0:
    k=(i//2)%6
    if k in(0,3,5):d('taiko' if k==0 else 'taiko2',t,.95 if k==0 else .6,.75 if k==0 else .42,0 if k==0 else .3)
M=mel(ME,SC['maj'],6)
for a,l,p in M:
  t=B0+a*U;q=f(t);dd=l*U*1.03;n('vln',F4+p+12,t,dd,.9*q,.8*q);n('vln',F4+p,t,dd,.8*q,.45*q);n('hn',F4+p if F4+p<78 else F4+p-12,t,dd,.9*q,.72*q)
  if q>.9:n('tp',F4+p,t,dd,.8,.42)
  if a>=24:n('fl',F4+p+12,t,dd,.7,.3)
for b in(4,7):d('crash',B0+b*BAR,.8,.45)
for i in range(30):q=i/30;ti(48,B0+8*BAR-2.2+i*.072,.2+.75*q,.1+.75*q*q);d('snare',B0+8*BAR-2.2+i*.072,.2+.5*q,.03+.16*q*q)
put(np.stack([y,y])*.5,B0+8*BAR-2.05,.8,0,.5)
# 八 題字の一打
E_=B0+8*BAR;print('一打',round(E_,2))
for m,i in((41,'vc'),(48,'vc'),(53,'vla'),(60,'vla'),(65,'vln'),(69,'vln'),(72,'vln'),(77,'vln')):n(i,m,E_,3.6,.9,.5)
for m in(41,48,53,57):n('tb',m,E_,2.8,.95,.42)
for m in(60,65,69):n('hn',m,E_,2.8,.95,.42);n('choir',m,E_,3.2,.9,.28)
n('tp',72,E_,2.6,.9,.4);n('cb',29,E_,3.6,.9,.8);n('tu',29,E_,2.6,.9,.6);ti(41,E_,1,1.);d('bd',E_,1,1.1);d('crash',E_,1,1.);d('gong',E_,.8,.6)
for i,m in enumerate((77,81,84,89,93,96,101)):n('glk',m,E_+.5+i*.13,1,.6,.24);n('harp',m-12,E_+.45+i*.13,1.4,.7,.45)
me('celesta','1--2-35----',E_+2.5,.34,F4+12,'maj',.34,.5)
out,_=master(dry[:,:N],wet[:,:N],N,dict(rev=.62,rt=2.6),loop=False,lvl=-18.5)
out*=np.clip((T_-np.arange(N)/SR)/1.8,0,1);p=int(.12*SR);z=np.concatenate([np.zeros((2,p)),out],1);os.makedirs(OUT,exist_ok=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a','4','-joint_stereo','1',OUT+'bgm_pv.mp3'],input=z.T.astype(np.float32).tobytes(),check=True)
np.save(OUT+'pv.npy',out.astype(np.float32));rm=lambda a,b:round(float(np.sqrt((out[:,int(a*SR):int(b*SR)]**2).mean())),3)
print('最大',round(float(np.abs(out).max()),2),[(a,b,rm(a,b)) for a,b in((1,7),(8,14),(14.8,16.5),(17.4,20),(20,24),(25,28),(28,31),(32,33.5),(34,40),(41,43.4),(44,47.5),(47.6,53),(53,58),(58.9,63.4),(63.5,65.6),(65.7,68),(69,71))],os.path.getsize(OUT+'bgm_pv.mp3')//1024)
