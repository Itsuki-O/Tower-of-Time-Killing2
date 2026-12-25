# 曲の演奏と仕上げ(3代目)。ほんものの楽器の録音(VSCO 2 CE / CC0)を音符ごとに鳴らし、足りない楽器だけ計算で作る(inst.py)。
# 終わりの余韻を頭へ回して、切れ目なく繰り返せるようにする。
import os,re,sys,json,glob,subprocess
if os.environ.get('PYTHONHASHSEED')!='0':os.environ['PYTHONHASHSEED']='0';os.execv(sys.executable,[sys.executable]+sys.argv)  # 乱数の種を、いつも同じに
from multiprocessing import Pool
from functools import lru_cache
import numpy as np,soundfile as sf
import inst as SY,fx4
from inst import svf,limiter,SR
ROOT='/home/claude/work/vsco/r/';W='/home/claude/work/snd2/';OUT=W+'out/'
IDX={};BAD=set(json.load(open(W+'bad.json')))
for r in json.load(open(W+'idx.json')):
  if 'susLong_F#5' in r['p']:r['m']=89.  # 名札のまちがい(実際はファ)
  if r['p'] in BAD and r['i']!='cl':continue
  if abs(r['m']-round(r['m']))<=.3 or r['i']=='harp':IDX.setdefault(r['i'],[]).append(r)
# 楽器の性格: 早めに鳴らし始める秒 / 余韻 / 左右 / 奥行き(響きの量) / 大きさ
P_=dict(vln=(.055,.30,-.42,.9,1.),vlnt=(.05,.30,-.42,.9,.8),vlns=(.012,.2,-.42,.9,1.),vlnz=(.004,.3,-.4,.9,1.1),vla=(.055,.30,.12,1.,1.),vlas=(.012,.2,.12,1.,1.),vlaz=(.004,.3,.12,1.,1.1),vc=(.05,.30,.38,.95,1.),vcs=(.012,.22,.38,.95,1.),vcz=(.004,.4,.38,.95,1.1),vct=(.05,.3,.38,.95,.8),
 cb=(.05,.35,.5,.8,1.),cbz=(.004,.5,.42,.7,1.2),cbs=(.012,.25,.5,.8,1.),sv=(.03,.28,-.15,.85,1.),harp=(.0,.9,-.55,1.,1.1),hn=(.03,.3,-.3,1.25,1.),hns=(.01,.22,-.3,1.25,1.),tp=(.02,.2,.28,1.1,.9),tps=(.006,.18,.28,1.1,.9),tb=(.02,.22,.45,1.1,1.),tbs=(.008,.2,.45,1.1,1.),tu=(.02,.25,.5,1.,1.),tus=(.008,.2,.5,1.,1.),
 fl=(.03,.2,-.12,1.,.95),fls=(.008,.18,-.12,1.,.95),ob=(.025,.18,.1,1.,.85),obs=(.008,.16,.1,1.,.85),cl=(.03,.2,-.05,1.,.95),cls=(.008,.18,-.05,1.,.95),bn=(.025,.2,.2,1.,1.),bns=(.008,.18,.2,1.,1.),pic=(.02,.18,-.2,1.,.7),pics=(.006,.15,-.2,1.,.7),pf=(.0,.32,0,.7,1.1),glk=(.0,1.4,.3,1.1,.8),mar=(.0,.8,.25,.9,1.),xyl=(.0,.5,.3,.9,.8))
SYN=dict(lute=(.0,-.25,.8,1.),koto=(.0,.25,.8,1.),harpsi=(.0,-.1,.8,.8),mbox=(.0,.15,1.,.8),celesta=(.0,.3,1.,.8),glass=(.12,0,1.2,.9),warm=(.1,0,1.,.9),synth=(.0,.1,.8,.8),choir=(.1,0,1.3,1.),choiru=(.1,0,1.3,1.),choiro=(.1,0,1.3,1.),organ=(.01,0,1.2,.9),bell=(.0,.2,1.2,.8),ocarina=(.01,0,1.,.9))
SY.INST.update(fx4.INST4);SYN.update(fx4.SYN4)
PLK={'gbass','vlnz','vlaz','vcz','cbz','harp','pf','glk','mar','xyl','lute','koto','harpsi','mbox','celesta','bell','vlns','vlas','vcs','cbs','hns','tps','tbs','tus','fls','obs','cls','bns','pics'}
@lru_cache(48)
def raw(p):
  x,sr=sf.read(ROOT+p,always_2d=True);x=x.T.astype(np.float32);return (x[:2] if x.shape[0]>1 else np.repeat(x,2,0))
def interp(x,pos):
  i=pos.astype(np.int64);f=(pos-i).astype(np.float32);i=np.clip(i,1,x.shape[1]-3);a,b,c,d=x[:,i-1],x[:,i],x[:,i+1],x[:,i+2];return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
@lru_cache(420)
def note(i,m,d,v,rr=0):
  # 戻り: (音, 早め出し秒)。v 0〜1
  if i in SYN:
    y=SY.INST[i](m,d,v);k=ref(i);y=np.stack([y,y]).astype(np.float32)*k;return y,SYN[i][0]
  L=IDX[i];vs=sorted({r['v'] for r in L});tv=vs[min(len(vs)-1,int(v*len(vs)*.999))]
  C=sorted(L,key=lambda r:abs(r['m']-m)*1.+abs(r['v']-tv)*2.2);b=C[0];al=[r for r in C if abs(r['m']-b['m'])<.6 and r['v']==b['v']];b=al[rr%len(al)]
  pre,rel=P_[i][0],P_[i][1];x=raw(b['p']);rt=2**((m-b['m'])/12)*b['sr']/SR;plk=i in PLK;need=(d+rel*2.2 if not plk or i=='pf' else max(d,.12)+rel*2.6);n=int(need*SR);on=b['on'];end=min(x.shape[1]-4,on+int(b['d']*b['sr'])+(2000 if plk else 0))
  sk=0
  if not plk and d<.34:sk=int(.03*b['sr'])                       # 速い音は、立ち上がりを少し詰める
  pos=on+sk+np.arange(n)*rt
  if pos[-1]>end-10 and not plk:                                  # 足りない長さは、真ん中を行き来して伸ばす
    lo,hi=on+int(1.6*b['sr']),end-int(.5*b['sr'])
    if hi-lo>b['sr']:
      q=pos-lo;L2=hi-lo;q=np.where(q<0,q,np.abs((q+L2)%(2*L2)-L2)*-1+L2 if False else q);over=pos>hi;tri=(pos-hi)%(2*L2);pos=np.where(over,hi-np.where(tri<L2,tri,2*L2-tri),pos)
  k=pos<end-3;pos=np.minimum(pos,end-4);y=interp(x,pos);y=y*k
  t=np.arange(n)/SR;e=np.ones(n)
  if not plk:e=np.minimum(1,t/.012 if sk else t/.004)
  h=d+(0 if not plk else (.05 if i in('pf',) else rel));e=e*np.exp(-np.clip(t-h,0,None)/rel*(3.2 if not plk else 2.4));e[-300:]*=np.linspace(1,0,300)
  return (y*e/max(b['rms'],1e-5)*.06*(.35+.65*v)).astype(np.float32),pre
@lru_cache(None)
def ref(i):
  if i in PLK:y=SY.INST[i](62,.8,.8);return .06/np.sqrt((y[:int(.5*SR)]**2).mean())
  # のばす楽器は、落ち着いたところの大きさで、いくつかの高さの平均からそろえる
  return .06/float(np.mean([np.sqrt((SY.INST[i](m,3.,.7)[int(.7*SR):int(2.7*SR)]**2).mean()) for m in(55,62,69,76)]))
# ---- 打楽器 ----
DR={'bd':('Percussion/BDrumNewhit_v{v}_*',6,1.5),'taiko':('VSCO 1 Percussion/drums/other/ethnic/giant/mallet/*',0,2.),'taiko2':('VSCO 1 Percussion/drums/other/ethnic/giant/sticks/*',0,1.4),'hand':('VSCO 1 Percussion/drums/other/ethnic/giant/hand/*',0,1.),'conga':('Percussion/Conga-HitN*',0,.8),'quinto':('Percussion/Quinto-HitN*',0,.6),'tumba':('Percussion/Tumba-HitN*',0,.9),'tap':('Percussion/Tumba-Tap1*',0,.4),
 'snare':('Percussion/Snare2-HitSN*',0,.6),'field':('Percussion/Snare2-HitNS*',0,.6),'roll':('Percussion/Snare2-rollSN*',0,3.),'crash':('Percussion/cymbal-crash1*',0,4.),'sus':('Percussion/susCymb1-hit_*',0,3.),'susst':('Percussion/susCymb1-hitstick*',0,2.),'ride':('Percussion/susCymb1-hit-bell*',0,1.5),'gong':('Percussion/gongHit*',0,5.),'tri':('Percussion/Triangle6-Hit_*',0,1.6),'trim':('Percussion/Triangle6-HitM*',0,.4),'tamb':('Percussion/Tamb1-Hit*',0,.5),'tambr':('Percussion/Tamb1-Roll*',0,1.6),'anvil':('Percussion/Anvil*',0,1.6),'brake':('Percussion/BrakeDrum1*',0,1.),'clave':('Percussion/Claves1*',0,.3),'cow':('Percussion/Cowbell1*',0,.5),'logl':('Percussion/LogDrumLo*',0,.8),'logh':('Percussion/LogDrumHi*',0,.7),'belltree':('Percussion/BellTree*',0,3.),'sleigh':('Percussion/Sleighbells*',0,.8),'wind':('Percussion/gongscrape*',0,4.),'ratchet':('Percussion/Ratchet1*',0,1.),
 'shaker':('VSCO 1 Percussion/varWood/Camo*/*',0,.3)}
TARGET=dict(shaker=.03,tri=.05,trim=.04,tamb=.05,tap=.05,ride=.05,clave=.06,sleigh=.05,tambr=.05)
@lru_cache(None)
def dfiles(k):
  g,vn,_=DR[k];F=[]
  if '{v}' in g:
    for v in range(1,vn+1):F.append(sorted(glob.glob(glob.escape(ROOT)+g.format(v=v)+'.wav')))
    return [f for f in F if f]
  F=sorted(f for f in glob.glob(glob.escape(ROOT)+g) if f.endswith('.wav'));q=[]
  for f in F:
    x,sr=sf.read(f,always_2d=True);q.append((float(np.abs(x).max()),f))
  q.sort();n=3 if len(q)>=6 else 2 if len(q)>=3 else 1;s=max(1,len(q)//n);return [[f for _,f in q[i*s:(i+1)*s if i<n-1 else None]] for i in range(n)]
KEY=[0]
@lru_cache(300)
def drum(k,v,rr):
  if k in fx4.F:return fx4.get(k,rr,KEY[0])*.55*(.3+.7*v)
  F=dfiles(k)
  if not F:return SY.drum(dict(shaker='shaker',tap='tek',clave='wood',ratchet='tick').get(k,'rim')).astype(np.float32)[None].repeat(2,0)*.5
  L=F[min(len(F)-1,int(v*len(F)*.999))];x,sr=sf.read(L[rr%len(L)],always_2d=True);x=x.T.astype(np.float32);x=x[:2] if x.shape[0]>1 else np.repeat(x,2,0)
  if sr!=SR:x=interp(x,np.arange(int(x.shape[1]*SR/sr)-4)*sr/SR)
  y=np.abs(x).max(0);on=max(0,int(np.argmax(y>y.max()*.08))-60);n=min(x.shape[1]-on,int(DR[k][2]*SR));x=x[:,on:on+n].copy();f=min(n,int(.12*SR));x[:,-f:]*=np.linspace(1,0,f);return x/np.abs(x).max()*.55*(.3+.7*v)
@lru_cache(None)
def timpidx():
  R=[]
  for f in sorted(glob.glob(glob.escape(ROOT)+'Percussion/Timpani/*_Hit_*.wav')):
    x,sr=sf.read(f,always_2d=True);y=x.mean(1);on=int(np.argmax(np.abs(y)>np.abs(y).max()*.1));s=y[on+3000:on+3000+65536];S=np.abs(np.fft.rfft(s*np.hanning(len(s)),262144));fr=np.arange(len(S))*sr/262144;a=(fr>60)&(fr<200);f0=fr[a][np.argmax(S[a])];v=int(re.search(r'_v(\d)',f).group(1));R.append((69+12*np.log2(f0/440),v,f,sr,on))
  return R
@lru_cache(200)
def timp(m,v,rr=0):
  R=timpidx();vm=max(r[1] for r in R);b=sorted(R,key=lambda r:abs(r[0]-m)+abs(r[1]-1-v*(vm-1))*1.1)[rr%2];x,sr=sf.read(b[2],always_2d=True);x=x.T.astype(np.float32);x=x[:2] if x.shape[0]>1 else np.repeat(x,2,0);rt=2**((m-b[0])/12)*b[3]/SR;n=min(int(1.9*SR),int((x.shape[1]-b[4]-8)/rt));y=interp(x,b[4]+np.arange(n)*rt)
  y[:,-4000:]*=np.linspace(1,0,4000);return y/np.abs(y).max()*.6*(.25+.75*v)
# ---- 譜面を読む ----
SC=dict(maj=[0,2,4,5,7,9,11],min=[0,2,3,5,7,8,10],dor=[0,2,3,5,7,9,10],lyd=[0,2,4,6,7,9,11],mix=[0,2,4,5,7,9,10],phr=[0,1,3,5,7,8,10],pd=[0,1,4,5,7,8,10],hun=[0,2,3,6,7,8,11],har=[0,2,3,5,7,8,11])
def chord1(tok,sc):
  tok,_,bs=tok.partition('/');m=re.match(r"([b#]?)([1-7])(M7|m7|sus|add|dim|M|m|7|)$",tok);a,d,q=m.groups();d=int(d)-1;r=sc[d]+(-1 if a=='b' else 1 if a=='#' else 0)
  c={'M':[0,4,7],'M7':[0,4,7,10],'m':[0,3,7],'m7':[0,3,7,10],'dim':[0,3,6]}.get(q)
  if c is None:
    st=lambda k:(sc[(d+k)%7]+12*((d+k)//7))-sc[d];c=[st(k) for k in {'7':(0,2,4,6),'sus':(0,3,4),'add':(0,2,4,8),'':(0,2,4)}[q]]
  b=r if not bs else sc[int(bs[-1])-1]+(-1 if bs[0]=='b' else 1 if bs[0]=='#' else 0);return b%12,[r+x for x in c]
def chords(s,sc,m):
  # 小節ごと。「1|5」のように | で半分ずつに割れる → [(開始, 長さ, 低音, 音)]
  o=[]
  for b,w in enumerate(s.split()):
    q=w.split('|');l=m/len(q)
    for i,t in enumerate(q):r,p=chord1(t,sc);o.append((b*m+i*l,l,r,p))
  return o
def parse(s,sc):
  out=[];t=0.;u=1.;st=[]
  for g in re.finditer(r"([b#]?[1-7][',]*)|(-)|(\.)|(\()|(\))|(\{)|(\})",s):
    a,dash,rest,op,cl,t3,t3e=g.groups()
    if op:st.append(u);u*=.5
    elif t3:st.append(u);u*=2/3
    elif cl or t3e:u=st.pop()
    elif dash:out[-1][1]+=u;t+=u
    elif rest:t+=u
    else:ac=(-1 if a[0]=='b' else 1 if a[0]=='#' else 0);k=int(re.search('[1-7]',a)[0])-1;out.append([t,u,sc[k]+ac+12*(a.count("'")-a.count(','))]);t+=u
  return out,round(t,4)
def mel(bars,sc,m):
  # 「-」で始まる小節は、前の音をのばす
  o=[]
  for b,w in enumerate(bars.split()):
    lead=re.match(r'-+',w);k=len(lead.group()) if lead else 0
    if k and o:o[-1][1]+=k
    n,t=parse(w[k:],sc);assert abs(t+k-m)<1e-6,('長さ',w,t+k,m)
    for a,l,p in n:o.append([b*m+k+a,l,p])
  return o
def voic(p,c,n):
  # 開いた並べ方: 中心 c のまわりに n 声、なめらかに
  pcs=sorted({x%12 for x in p},key=lambda x:[y%12 for y in p].index(x));L=sorted(x+12*o for o in range(2,9) for x in pcs);i=min(range(len(L)),key=lambda j:abs(L[j]-c));lo=max(0,i-n//2);return L[lo:lo+n]
def check(n,s):
  sc=SC[s['sc']];bad=0
  for k,T in s['T'].items():
    C=chords(T[0],sc,s['m']);nb=len(T[0].split())
    for q in T[1:]:
      if not q:continue
      M=mel(q,sc,s['m']);assert len(q.split())==nb,(n,k,len(q.split()),nb)
      for a,l,p in M:
        c=[x for x in C if x[0]<=a<x[0]+x[1]][0]
        if (a%s['m'] in s['st']) and l>=1.5 and p%12 not in {x%12 for x in c[3]}:bad+=1;print('  ',n,k,'小節',int(a//s['m'])+1,'拍',a%s['m'],'音',p%12,'和音',sorted({x%12 for x in c[3]}))
  return bad
def play(n,s,solo=None,raw_=False,gl=None):
  if KEY[0]!=s['key']%12:KEY[0]=s['key']%12;drum.cache_clear()
  sc=SC[s['sc']];u=60/s['bpm']*s['u'];m=s['m'];key=s['key'];bars=sum(len(s['T'][f[0]][0].split()) for f in s['form']);N=int(round(bars*m*u*SR));dry=np.zeros((2,N+9*SR),np.float32);wet=np.zeros((2,N+9*SR),np.float32);R=np.random.RandomState(sum(map(ord,n)));cnt={}
  def put(y,t,g,pan,rv,wd=.55):
    i=int(t*SR)
    if i<0:i+=N
    a=(np.clip(pan,-1,1)+1)*np.pi/4;Lg,Rg=np.cos(a)*1.3,np.sin(a)*1.3;md=(y[0]+y[1])*.5;sd=(y[0]-y[1])*.5*wd;e=min(y.shape[1],dry.shape[1]-i)
    l,r=((md+sd)*Lg*g)[:e],((md-sd)*Rg*g)[:e];d=1-.28*min(1.3,rv);dry[0,i:i+e]+=l*d;dry[1,i:i+e]+=r*d;wet[0,i:i+e]+=l*rv;wet[1,i:i+e]+=r*rv
  def nt(i,mm,d,v,t,g,pan=None,rv=1.):
    q=(P_.get(i) or (0,0)+SYN[i][1:]);cnt[i]=cnt.get(i,0)+1;y,pre=note(i,int(mm),round(float(d),2),round(float(np.clip(v,.05,1)),1),cnt[i]%4);put(y,t-pre+R.randn()*.005,g*q[4],q[2] if pan is None else pan,q[3]*rv*s['rev'])
  rng=lambda i:(min(r['m'] for r in IDX[i])-3,max(r['m'] for r in IDX[i])+(8 if i=='vln' else 4)) if i in IDX else (20,110)
  LO=dict(fl=67,ob=60,tp=55,hn=43,sv=57)                         # きれいに鳴る、いちばん低い音
  def line(i,xs):
    # 旋律は、一つの節をまるごと同じ高さの段で弾く(途中でオクターブが折れないように)
    lo,hi=rng(i);lo=max(lo,LO.get(i,0));best=min((-12,0,12,24,-24),key=lambda o:(sum(not lo<=x+o<=hi for x in xs),abs(o)));return best
  def fit(i,x):
    lo,hi=rng(i)
    while x<lo:x+=12
    while x>hi:x-=12
    return x
  t0=0.
  for si,f in enumerate(s['form']):
    th,lay=f[0],f[1];dy=f[2] if len(f)>2 else 1.;dy=dy if isinstance(dy,tuple) else (dy,dy);T=s['T'][th];nb=len(T[0].split());C=chords(T[0],sc,m);tot=nb*m;base=key+12*round((64-key)/12);ph=s.get('ph',4)*m
    D_=lambda a:(dy[0]+(dy[1]-dy[0])*a/tot);tm=lambda a:t0+(a+(s['sw'] if abs(a%1-.5)<.01 or (s['swu'] and abs(a%2-1)<.01) else 0))*u
    at=lambda a:[c for c in C if c[0]<=a+1e-6][-1]
    for ly in lay:
      k,ins,v=ly[:3];o=ly[3:]
      if solo and k not in solo:continue
      if gl and k in('L','C'):v=v*gl[si]
      if k in('L','C'):
        src=T[1 if k=='L' else 2];oc=o[0] if o else 0;pan=o[1] if len(o)>1 else None;Ms=mel(src,sc,m);oc+=line(ins,[base+p+oc for _,_,p in Ms])
        for j,(a,l,p) in enumerate(Ms):
          x=(a%ph)/ph;w=.66+.24*np.sin(np.pi*min(1,x*1.15))+(.06 if a%m==0 else 0)+(.05 if l>=2 else 0);nx=Ms[j+1] if j+1<len(Ms) else None;leg=nx is not None and abs(nx[0]-a-l)<.01;d=l*u*(1.03 if leg else .93)
          if l<=.5 and not leg:d=l*u*.85
          nt(ins,fit(ins,base+p+oc),d,w*D_(a),tm(a),v*w*D_(a)*1.1,pan)
      elif k=='H':
        oc,pan=(o+(0,None))[:2];oc+=line(ins,[base+p-4+oc for _,_,p in mel(T[1],sc,m)])
        for a,l,p in mel(T[1],sc,m):
          pc={x%12 for x in at(a)[3]};h=next((p-d for d in (3,4,5,6,7,8,9) if (p-d)%12 in pc),p-12) if l>=1 or a%2==0 else p-12+7;nt(ins,fit(ins,base+h+oc),l*u*1.0,.62*D_(a),tm(a),v*D_(a)*.95,pan)
      elif k=='G':
        c=o[0] if o else 60;pan=o[1] if len(o)>1 else None;last=c;Ms=mel(T[1],sc,m);pv=0
        for j,(a,l,b,p) in enumerate(C):
          mp=[x for x in Ms if x[0]<=a+.01];mpc=(base+mp[-1][2])%12 if mp else -1;cd=[x for z in range(1,9) for q in p for x in((key+q)%12+12*z,) if abs(x-c)<=9]
          x=min(cd,key=lambda x:abs(x-last)+(2.2 if x==last else 0)+(2.5 if x%12==mpc else 0)+.25*abs(x-c)-(1. if (x-last)*pv>0 else 0));nxl=l
          if j+1<len(C) and l>=4:nxl=l
          pv=x-last;last=x;nt(ins,fit(ins,x),nxl*u*1.02,.55*D_(a),tm(a),v*D_(a),pan)
      elif k=='P':
        c,n_=(o+(60,3))[:2] if len(o)>1 else (o[0],3);I_=ins if isinstance(ins,tuple) else (ins,)
        for a,l,b,p in C:
          V=voic([key+x for x in p],c,n_*1)
          for j,x in enumerate(V):q=I_[min(len(I_)-1,j*len(I_)//len(V))];nt(q,fit(q,x),l*u*1.02,.5*D_(a)+.12,tm(a),v*D_(a)*(1/np.sqrt(len(V)))*1.25)
      elif k=='K':
        pat,c,n_=o[0],o[1],o[2] if len(o)>2 else 3;I_=ins if isinstance(ins,tuple) else (ins,);st=m/len(pat) if len(pat)<=m*2 else .5
        for b in range(nb):
          for i,q in enumerate(pat):
            if q in '.-':continue
            a=b*m+i*st;cc=at(a);V=voic([key+x for x in cc[3]],c,n_);le=1
            while i+le<len(pat) and pat[i+le]=='-':le+=1
            for j,x in enumerate(V):z=I_[min(len(I_)-1,j*len(I_)//len(V))];nt(z,fit(z,x),le*st*u*.9,(.8 if q=='x' else .5)*D_(a),tm(a),v*(1 if q=='x' else .62)*D_(a)/np.sqrt(len(V))*1.2)
      elif k=='A':
        pat,c=o[0],o[1];un=o[2] if len(o)>2 else 1;pan=o[3] if len(o)>3 else None;st=.5*un
        for i in range(int(round(tot/st))):
          a=i*st;q=pat[i%len(pat)] if not s.get('patbar') else pat[int(round((a%m)/st))%len(pat)]
          if q=='.':continue
          cc=at(a);b=sorted({(key+x)%12 for x in cc[3]});L_=[x+12*z for z in range(2,9) for x in b if x+12*z>=c-5];ac=1 if (a%m) in s['st'] else .78;nt(ins,fit(ins,L_[int(q)]),st*u*(2.2 if ins in('harp','pf','lute','koto','mbox','celesta','glk') else .95),(.42+.3*ac)*D_(a),tm(a),v*ac*D_(a)*(.93+.14*R.rand()),pan)
      elif k=='B':
        pat=o[0];oc=o[1] if len(o)>1 else 0;st=m/len(pat) if len(pat)<=m*2 else .5
        for b in range(nb):
          i=0
          while i<len(pat):
            q=pat[i];j=i+1
            while j<len(pat) and pat[j]=='-':j+=1
            if q in '1358':
              a=b*m+i*st;cc=at(a);x={'1':cc[2],'3':cc[3][1]%12,'5':cc[3][2]%12,'8':cc[2]+12}[q];mm=key+x;mm-=12*((mm-28)//12)
              if q!='8' and mm>39:mm-=12
              if mm<28:mm+=12
              nt(ins,fit(ins,mm+oc),(j-i)*st*u*(.98 if ins not in PLK else 1),(.72 if i==0 else .6)*D_(a),tm(a),v*(1.05 if i==0 else .88)*D_(a))
            i=j
      elif k=='D':
        pat=o[0];pan=o[1] if len(o)>1 else 0;nbp=o[2] if len(o)>2 else 1;st=m*nbp/len(pat)
        for i in range(int(round(tot/st))):
          q=pat[i%len(pat)]
          if q=='.':continue
          a=i*st;g={'x':1,'o':.6,'-':.36}[q]
          if ins=='timp':cc=at(a);mm=key+cc[2];mm-=12*((mm-38)//12);y=timp(mm,round(.35+.6*g*D_(a),1),i%2);put(y,tm(a)+R.randn()*.003,v*g*D_(a)*.9,.05,1.1*s['rev'])
          else:put(drum(ins,round(min(1,.25+.75*g*D_(a)),1),i%5),tm(a)+R.randn()*.003,v*(.35+.65*g)*D_(a)*.62,pan,.85*s['rev'],.8)
      elif k=='X':
        b,bt=o[0],o[1] if len(o)>1 else 0;t=t0+(b*m+bt)*u
        if ins=='timproll':
          L_=o[2] if len(o)>2 else m;r=.075;c0=int(L_*u/r)
          for i in range(c0):q=i/c0;cc=at(b*m+bt);mm=key+cc[2];mm-=12*((mm-38)//12);put(timp(mm,round(.2+.6*q,1),i%2),t+i*r,v*(.12+.6*q*q),.05,1.1*s['rev'])
        elif ins=='swell':
          y=SY.drum('swell').astype(np.float32);put(np.stack([y,y])*.5,t-2.05,v,-.1,s['rev'])
        elif ins=='gliss':
          up=(o[2] if len(o)>2 else 1);S_=[x+12*z for z in range(4,8) for x in sorted({(key+q)%12 for q in at(b*m+bt)[3]})];S_=S_ if up>0 else S_[::-1];
          for i,x in enumerate(S_):nt('harp',x,.5,.5,t+i*.045,v*(.5+.5*i/len(S_)))
        elif ins=='riser':put(drum(ins,.95,b),t0+(b+1)*m*u-2.96,v*.55,0,.6*s['rev'],.9)  # 区切りの終わりで、ちょうど昇りつめる
        else:put(drum(ins,.95,b),t,v*.8,-.1,s['rev'],.9)
    t0+=tot*u
  for q in(dry,wet):
    tl=q[:,N:].copy();q[:,:tl.shape[1]]+=tl
  if raw_:return dry[:,:N]+wet[:,:N]*.8
  return master(dry[:,:N],wet[:,:N],N,s)
def bal(n,s):
  # 旋律が、伴奏に埋もれも浮きもしない大きさか(300〜5000Hz)。区切りごとに直す倍率を返す
  bp=lambda y:np.sqrt((svf(svf(y.mean(0).astype(np.float64),300,.7,'hp'),5000,.7)**2).mean())+1e-9;g=[];d0=[]
  for f in s['form']:
    q=dict(s,form=[f]);a=bp(play(n,q,('L',),True));b=bp(play(n,q,('G','H','P','K','A','B','D'),True));r=20*np.log10(a/b);d0.append(round(float(r),1));t=min(s.get('mx',4.5),max(s.get('mn',1.5),r));g.append(float(10**(np.clip(t-r,-9,9)/20)))
  return g,d0
def master(dry,wet,N,s,loop=True,lvl=-17.):
  n_=int(4.2*SR);t=np.arange(n_)/SR;Rr=np.random.RandomState(77);rt=s.get('rt',1.5+1.5*s['rev']);out=np.zeros((2,N));irs=[]
  for c in(0,1):
    ir=np.zeros(n_)
    for lo,hi,q in((110,450,1.05),(450,1800,1.),(1800,5200,.66),(5200,11000,.36)):ir+=svf(svf(Rr.randn(n_),hi),lo,.7,'hp')*np.exp(-6.9*t/(rt*q))*(.9 if lo<2000 else .75)
    ir*=np.clip((t-.012)/.03,0,1);ir/=np.sqrt((ir**2).sum())
    for k in range(10):ir[int(SR*(.013+.0077*k+Rr.rand()*.007))]+=.13*(.84**k)*(1 if Rr.rand()>.4 else -1)
    irs.append(ir)
  M=N if loop else 2**int(np.ceil(np.log2(N+n_)))
  for c in(0,1):
    a=np.fft.rfft((wet[c]*.78+wet[1-c]*.22).astype(np.float64),M);ir=irs[c];f=np.zeros(M)
    if n_<=M:f[:n_]=ir
    else:f[:]=ir[:M]
    out[c]=dry[c]+np.fft.irfft(a*np.fft.rfft(f),M)[:N]*1.05
  F=np.fft.rfftfreq(N,1/SR);Fm=np.maximum(F,1);lg=np.log2
  eq=1/(1+(30/Fm)**4)*(1-.16*np.exp(-(lg(Fm/300)**2)/.5))*(1-.14*np.exp(-(lg(Fm/3000)**2)/.35))*(1+.22/(1+(6500/Fm)**2));Pw=np.abs(np.fft.rfft(out[0]+out[1]))**2;low=Pw[F<110].sum()/Pw.sum();ls=min(1,(.30/max(low,.01))**.5);eq*=ls+(1-ls)/(1+(115/Fm)**4)
  out=np.array([np.fft.irfft(np.fft.rfft(x)*eq,N) for x in out]);w=1/(1+(120/Fm)**2)*(1+.58/(1+(1700/Fm)**4));kw=np.array([np.fft.irfft(np.fft.rfft(x)*w,N) for x in out]);rms=np.sqrt((kw**2).mean()*2)
  g=10**(lvl/20)/rms;out*=g;  # ゆるい圧縮: 大きい所を少し下げ、小さい所を少し上げる
  h=int(.05*SR);pw=(out**2).mean(0);pd=np.concatenate([pw,np.zeros((-len(pw))%h)]).reshape(-1,h).mean(1);kk=np.ones(9)/9;pd=np.convolve(np.concatenate([pd[-4:],pd,pd[:4]]),kk,'valid');lev=np.sqrt(pd)+1e-6;tg=np.median(lev[lev>lev.max()*.1]);gg=np.clip((tg/lev)**.28,.72,1.45);gg=np.interp(np.arange(N),(np.arange(len(gg))+.5)*h,gg);out*=gg
  l,r=limiter(out[0],out[1],.86);y=np.array([l,r]);q=np.abs(y);return np.where(q>.8,np.sign(y)*(.8+.15*np.tanh((q-.8)/.15)),y),N
def save(n,y,q='5'):
  p=int(.12*SR);z=np.concatenate([y[:,-p:],y,y[:,:p]],1);os.makedirs(OUT,exist_ok=True)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a',q,'-joint_stereo','1',OUT+f'bgm_{n}.mp3'],input=z.T.astype(np.float32).tobytes(),check=True)
def job(a):
  n,=a;import songs4 as songs3;s=songs3.S[n];gl,d0=bal(n,s);y,N=play(n,s,gl=gl);save(n,y);np.save(OUT+n+'.npy',y.astype(np.float32));F=np.fft.rfftfreq(N,1/SR);P=np.abs(np.fft.rfft(y[0]+y[1]))**2;tot=P.sum();bd=[round(float(P[(F>=a)&(F<b)].sum()/tot*100)) for a,b in((0,150),(150,600),(600,2500),(2500,16000))]
  k=len(s['form']);se=[round(float(np.sqrt((y[:,N*i//k:N*(i+1)//k]**2).mean())),3) for i in range(k)];return n,round(N/SR,6),round(float(np.abs(y).max()),2),'旋律差dB',d0,'区切り',se,'帯域',bd,os.path.getsize(OUT+f'bgm_{n}.mp3')//1024
if __name__=='__main__':
  import songs4 as songs3
  L=sys.argv[1:] or list(songs3.S);bad=sum(check(n,songs3.S[n]) for n in L);print('強い拍で和音から外れた音',bad,flush=True)
  if bad and '-f' in sys.argv:pass
  with Pool(2,maxtasksperchild=1) as P:
    for r in P.imap_unordered(job,[(n,) for n in L if n!='-f'],1):print(*r,flush=True)
