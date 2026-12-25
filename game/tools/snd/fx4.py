# 曲の中で鳴らす「その場所の音」。雑音っぽく聞こえないよう、息や風の成分は細くやわらかくし、音程のある鳴りを主にする
from inst import *
from functools import lru_cache
ROOT=[0]  # いま鳴らす曲の主音(0〜11)。音程のある物の音は、曲の高さに合わせる
def near(base,add=0):
  # base(midi)にいちばん近い主音 + add 半音
  d=(ROOT[0]-base+6)%12-6;return hz(base+d+add)
def N(s):return int(s*SR)
def R_(k,r):return np.random.RandomState(abs(sum(map(ord,k))*131+r*17)%(2**31))
def gl(f,e,h=(1,)):
  p=2*np.pi*np.cumsum(f)/SR;return sum(a*np.sin(p*(i+1)) for i,a in enumerate(h))*e
def tail(y,rt=1.2,wet=.35,k='t'):
  n=int(rt*SR);u=T(n);ir=svf(R_(k,n%97).randn(n),2600,.6)*np.exp(-6.9*u/rt);ir/=np.sqrt((ir**2).sum());L=2**int(np.ceil(np.log2(len(y)+n)));w=np.fft.irfft(np.fft.rfft(y,L)*np.fft.rfft(ir,L),L)[:len(y)+n];w*=wet;w[:len(y)]+=y;return w
def whale(r):
  R=R_('wh',r);n=N(3.4);t=T(n)/3.4;a=near(51,(0,3,-5)[r%3]);f=a*(1+.75*np.sin(np.pi*t**(.7+.5*R.rand()))*(1 if r%3 else -.42));f*=1+.012*np.sin(2*np.pi*4.6*t*3.4);e=np.sin(np.pi*t)**1.2*(.8+.2*np.sin(2*np.pi*7*t));return tail(gl(f,e,(1,.45,.22,.1)),2.4,.7,'wh')
def abyss(r):  # 深い所から響く、うなり
  R=R_('ab',r);n=N(3.8);t=T(n)/3.8;f=near(33)*(1+(.335 if r%2 else -.109)*np.sin(np.pi*t)**4);y=saw(f,.2)+.7*saw(f*1.007,.6);y=svf(y,220+700*np.sin(np.pi*t)**2,1.6);return tail(np.tanh(y*1.6)*np.sin(np.pi*t)**.8,2.2,.5,'ab')
def bubble(r):
  R=R_('bu',r);y=np.zeros(N(1.1))
  for i in range(4+r%3):
    f=R.uniform(320,820);n=N(.09);u=T(n);s=gl(f*(1+1.3*u/.09),np.sin(np.pi*np.clip(u/.09,0,1))**.7);k=int(R.rand()*.7*SR);y[k:k+n]+=s*R.uniform(.4,1)
  return tail(y,1.,.35,'bu')
def surf(r):  # 寄せては返す波。高い所を削り、息の長いうねりに
  n=N(6.);t=T(n)/6;x=R_('su',r).randn(n);e=np.where(t<.42,(t/.42)**2.2,np.exp(-(t-.42)*5.2));return svf(svf(x,180+900*e,.6),130,.7,'hp')*e
def drip(r):
  f=(1180,1480,990,1320,1760)[r%5];n=N(.12);u=T(n);return tail(gl(f*(1+.5*(1-np.exp(-u/.02))),np.exp(-u/.03)*np.clip(u/.002,0,1)),1.8,.6,'dr')
def met(k,r,f0,rs_,d,cl=3,sp=.09):
  R=R_(k,r);y=np.zeros(N(1.4))
  for i in range(cl):
    f=f0*R.uniform(.9,1.12);n=N(d*4);u=T(n);s=sum(a*np.sin(2*np.pi*f*q*u+R.rand()*6)*np.exp(-u/(d*b)) for q,a,b in rs_)*np.clip(u/.0008,0,1);j=int((i*sp+R.rand()*.03)*SR);s=s[:len(y)-j];y[j:j+len(s)]+=s*R.uniform(.5,1)
  return y
def chain(r):return tail(met('ch',r,820,((1,1,1),(1.52,.6,.7),(2.41,.5,.5),(3.3,.25,.35)),.05,4+r%2,.085),1.3,.4,'ch')
def door(r):n=N(1.6);u=T(n);f=70+50*np.exp(-u/.04);return tail(gl(f,np.exp(-u/.28),(1,.5,.3))+met('do',r,310,((1,.4,1),(1.7,.3,.7),(2.6,.2,.5)),.12,1)[:1].sum()*0,2.,.6,'do')
def stone(r):return tail(met('st',r,330+40*(r%3),((1,1,1),(1.8,.5,.6),(2.9,.25,.4)),.022,4,.11),1.2,.4,'st')
def gust(r):  # 風の笛(音程のあるうなり)
  R=R_('gu',r);n=N(3.);t=T(n)/3;f=R.uniform(330,460)*(1+.5*np.sin(np.pi*t)**2);x=svf(svf(R.randn(n),f,9,'bp'),f,5,'bp');return tail(x*np.sin(np.pi*t)**1.5+gl(f,.012*np.sin(np.pi*t)**2),1.6,.4,'gu')
def thunder(r):
  R=R_('th',r);n=N(3.4);u=T(n);x=svf(R.randn(n),260*np.exp(-u/1.1)+60,.7);e=np.exp(-u/.9)*(1+.7*np.sin(u*9+R.rand()*6)*np.exp(-u/1.4));y=np.tanh(x*3.)*e+.8*gl(58+40*np.exp(-u/.05),np.exp(-u/.5));return tail(y,2.,.4,'th')
def page(r):
  R=R_('pa',r);n=N(.34);t=T(n)/.34;return svf(R.randn(n),1300+1500*np.sin(np.pi*t),1.4,'bp')*np.sin(np.pi*t)**1.6
def wood(f,d=.03):n=N(.3);u=T(n);return tail((np.sin(2*np.pi*f*u)+.45*np.sin(2*np.pi*f*2.57*u)*np.exp(-u/.012))*np.exp(-u/d)*np.clip(u/.0008,0,1),.7,.25,'wo')
tick=lambda r:wood(1240,.016)
tock=lambda r:wood(880,.02)
def tower(r):  # 時計塔の鐘
  n=N(4.6);u=T(n);f=near(54);R=R_('to',1);return sum(a*np.sin(2*np.pi*f*q*u+R.rand()*6)*np.exp(-u/d) for q,a,d in((.5,.6,2.),(1,1,1.4),(1.2,.5,1.),(1.5,.4,.8),(2,.6,.7),(2.67,.25,.4),(3.01,.2,.3)))*np.clip(u/.002,0,1)
def blip(r):
  f=near(84,(0,7,12,7,0)[r%5]);n=N(1.6);u=T(n);y=np.zeros(n)
  for i in range(4):
    j=int(i*.23*SR);m=n-j;v=T(m);y[j:]+=np.sin(2*np.pi*f*v)*np.exp(-v/.05)*np.clip(v/.004,0,1)*.55**i
  return tail(y,2.4,.5,'bl')
def riser(r):  # 下から迫り上がる、うねり
  n=N(3.);t=T(n)/3;f=60*2**(2.2*t*t);y=svf(saw(f,.1)+saw(f*1.012,.5),200+1500*t*t,1.2);return y*t**2*np.exp(-np.clip(t-.97,0,None)*180)
def heart(r):
  y=np.zeros(N(.9))
  for j,g in((0,1),(.24,.7)):n=N(.5);u=T(n);i=int(j*SR);y[i:i+n]+=g*gl(46+38*np.exp(-u/.03),np.exp(-u/.09)*np.clip(u/.002,0,1),(1,.35))
  return y
def sub(r):n=N(1.8);u=T(n);return np.tanh(1.8*gl(38+70*np.exp(-u/.12),np.exp(-u/.55)*np.clip(u/.002,0,1),(1,.3)))
def hammer(r):return tail(met('ha',r,540,((1,1,1),(2.1,.7,.7),(3.4,.4,.4),(5.2,.2,.25)),.16,1)+np.pad(sub(0)[:N(.5)]*.5,(0,N(1.4)-N(.5))),1.4,.35,'ha')
def crystal(r):
  f=near(96,(0,7,12,-5,7)[r%5]);n=N(1.2);u=T(n);y=np.zeros(n)
  for i in range(3):j=int(i*.07*SR);v=T(n-j);y[j:]+=np.sin(2*np.pi*f*(1,1.5,2)[i]*v)*np.exp(-v/.18)*np.clip(v/.002,0,1)
  return tail(y,2.,.5,'cr')
def wind_up(r):
  y=np.zeros(N(1.))
  for i in range(9):s=wood(1500+30*i,.006)[:N(.05)];j=int(i*.085*SR);y[j:j+len(s)]+=s
  return y
def sheep(r):  # 羊の鈴
  return tail(met('sh',r,1420,((1,1,1),(2.7,.35,.4),(4.1,.15,.2)),.11,2,.21),1.6,.4,'sh')
F=dict(whale=whale,abyss=abyss,bubble=bubble,surf=surf,drip=drip,chain=chain,door=door,stone=stone,gust=gust,thunder=thunder,page=page,tick=tick,tock=tock,tower=tower,blip=blip,riser=riser,heart=heart,sub=sub,hammer=hammer,crystal=crystal,windup=wind_up,sheep=sheep)
# ---- 音程のある、足した楽器 ----
def msaw(m,d,v):  # のこぎりを弓で弾いたような、ゆらぐ声
  f=hz(m);n=int((d+.4)*SR);t=T(n);fr=vib(n,f,5.7,.012,.12,rs(('ms',m)),.0008)*(1-.05*np.exp(-t/.06));return gl(fr,1,(1,.12,.05))*env(n,.09,.6,.9,.26,d)*.42
def ney(m,d,v):
  f=hz(m);n=int((d+.22)*SR);R=rs(('ny',m,round(d,2)));fr=vib(n,f,5.0,.010,.2,R,.0015)*(1-.03*np.exp(-T(n)/.05));y=gl(fr,1,(1,.55,.28,.16,.07));y+=svf(svf(R.randn(n),f*2,6,'bp'),f*2,4,'bp')*.10;return svf(y,3200,.7)*env(n,.05,.4,.9,.14,d)*.34
def gbass(m,d,v):  # うなる低音
  f=hz(m);n=int((d+.12)*SR);t=T(n);y=saw(np.full(n,f),0)+.8*saw(np.full(n,f*1.008),.4)+.6*np.sin(2*np.pi*f/2*t);y=svf(y,260+1500*np.exp(-t/.12)*(.4+.6*v),2.2);return np.tanh(y*1.3)*env(n,.005,.3,.7,.07,d)*.42
INST4=dict(msaw=msaw,ney=ney,gbass=gbass)
SYN4=dict(msaw=(.02,.1,1.3,.9),ney=(.02,-.15,1.1,.95),gbass=(.0,.05,.4,1.))
@lru_cache(300)
def get(k,rr,root=0):
  ROOT[0]=root
  y=np.asarray(F[k](rr),float);y=y/np.abs(y).max();f=min(len(y),N(.15));y[-f:]*=np.linspace(1,0,f);w=N(.011);z=np.concatenate([np.zeros(w),y]);y=np.concatenate([y,np.zeros(w)]);return np.stack([y+.45*z,y*.0+z*.9+.5*y]).astype(np.float32)/1.45
