# 楽器: すべて計算で作る(録音素材や既存の曲は使わない)
import numpy as np, ctypes
from functools import lru_cache
SR=44100
_C=ctypes.CDLL(__file__.rsplit('/',1)[0]+'/dsp.so' if '/' in __file__ else './dsp.so');P=np.ctypeslib.ndpointer(dtype=np.float64,flags='C');D=ctypes.c_double;I=ctypes.c_int
_C.svf.argtypes=[P,P,D,I,P,I,D];_C.ks.argtypes=[P,D,D,D,P,I];_C.saw.argtypes=[P,D,P,I,D];_C.limiter.argtypes=[P,P,I,D,D]
def A(x):return np.ascontiguousarray(x,dtype=np.float64)
def svf(x,fc,q=.7,m='lp'):
  x=A(x);fc=A(np.broadcast_to(fc,x.shape));y=np.zeros_like(x);_C.svf(x,fc,q,{'lp':0,'bp':1,'hp':2}[m],y,len(x),SR);return y
def ks(x,dl,g,damp):x=A(x);y=np.zeros_like(x);_C.ks(x,dl,g,damp,y,len(x));return y
def saw(f,ph=0.):f=A(f);y=np.zeros_like(f);_C.saw(f,ph,y,len(f),SR);return y
def limiter(l,r,th=.89,rel=.00008):l,r=A(l).copy(),A(r).copy();_C.limiter(l,r,len(l),th,rel);return l,r
hz=lambda m:440*2**((m-69)/12)
def T(n):return np.arange(n)/SR
def env(n,a,d,s,r,hold):
  # 立ち上がり・落ち着き・余韻
  t=T(n);e=np.where(t<a,(t/max(a,1e-4))**.8,s+(1-s)*np.exp(-(t-a)/max(d,1e-3)));k=np.clip((t-hold)/max(r,1e-3),0,None);return e*np.exp(-k*4.6)*(k<1.6)
def rs(k):return np.random.RandomState(abs(hash(k))%(2**31))
def vib(n,f,rate,depth,delay,R,j=.0015):
  t=T(n);ph=R.rand()*6.28;w=np.clip((t-delay)/.35,0,1);dr=np.interp(t,np.linspace(0,max(t[-1],.01),12),R.randn(12)*j);return f*(1+w*depth*np.sin(2*np.pi*rate*t+ph)+dr)
def strings(m,d,v,n_=6,cut=1.,att=.16,rel=.32,R=None):
  f=hz(m);n=int((d+rel*1.7)*SR);R=R or rs(('st',m,round(d,2),n_));y=np.zeros(n)
  for i in range(n_):y+=saw(vib(n,f*2**(R.randn()*.055/12),5+R.rand()*.9,.0045,.25+R.rand()*.2,R),R.rand())
  y/=n_**.7;nb=svf(R.randn(n),f*3+900,.8,'bp')*.05;y=svf(y+nb,min(9000,(1300+f*2.4)*(.55+.75*v)*cut),.7);y+=svf(y,520,1.4,'bp')*.35+svf(y,2700,1.8,'bp')*.22;return svf(y,140 if m>52 else 45,.7,'hp')*env(n,att,.6,.86,rel,d)*.5
def spicc(m,d,v):return strings(m,min(d,.09),v,4,1.25,.008,.16)
def tremolo(m,d,v):y=strings(m,d,v,6);t=T(len(y));return y*(.62+.38*np.abs(np.sin(2*np.pi*6.3*t+np.sin(t*3)*.6)))
def violin(m,d,v):
  f=hz(m);n=int((d+.28)*SR);R=rs(('vn',m,round(d,2)));fr=vib(n,f,5.6,.0075,.14,R,.001);fr*=1-.012*np.exp(-T(n)/.035);y=saw(fr,.1);y=svf(y,min(9500,(1700+f*2.2)*(.6+.7*v)),.8);y=y*.6+svf(y,470,2.2,'bp')*.5+svf(y,1150,2.5,'bp')*.38+svf(y,3100,2,'bp')*.42;return (y+svf(R.randn(n),4200,1,'bp')*.012)*env(n,.055,.4,.84,.2,d)*.52
def cello(m,d,v):y=violin(m,d,v*.8);return svf(y,1900+hz(m)*2,.7)*1.25
def additive(m,d,v,amps,a=.05,dec=.5,s=.85,r=.18,vr=5.2,vd=.004,vdl=.3,noise=0,nf=1,seed=0):
  f=hz(m);n=int((d+r*1.7)*SR);R=rs(('ad',seed,m,round(d,2)));ph=2*np.pi*np.cumsum(vib(n,f,vr,vd,vdl,R,.0012))/SR;y=np.zeros(n)
  for i,q in enumerate(amps):
    if q and f*(i+1)<15000:y+=q*np.sin(ph*(i+1)+R.rand()*6)*(1 if i<2 else np.clip(T(n)/(a*(1+i*.25)),0,1)*(.55+.6*v))
  if noise:y+=svf(R.randn(n),f*nf,2.5,'bp')*noise*(1+1.6*np.exp(-T(n)/.05))
  return y*env(n,a,dec,s,r,d)
def flute(m,d,v):return additive(m,d,v,[1,.34,.13,.05,.02],.055,.5,.9,.14,5.1,.0055,.22,.11,1.5,1)*.42
def ocarina(m,d,v):return additive(m,d,v,[1,.07,.1,.02],.045,.5,.92,.12,4.8,.005,.2,.06,2,2)*.46
def clarinet(m,d,v):return additive(m,d,v,[1,.06,.55,.05,.32,.04,.17,.03,.08,.02,.04],.04,.5,.9,.12,4.6,.002,.3,.012,2,3)*.34
def oboe(m,d,v):return svf(additive(m,d,v,[.5,.75,1,.62,.5,.34,.22,.14,.09,.06,.04],.035,.5,.88,.12,5.4,.005,.2,.01,3,4),5200,.8)*.26
def brass(m,d,v):
  f=hz(m);n=int((d+.3)*SR);R=rs(('br',m,round(d,2)));y=sum(saw(vib(n,f*2**(R.randn()*.03/12),5,.003,.35,R)*(1-.02*np.exp(-T(n)/.04)),R.rand()) for _ in range(3))/2.1
  t=T(n);e=np.clip(t/.07,0,1)*np.exp(-np.clip(t-d,0,None)/.08)*(.72+.28*np.exp(-t/.25));y=svf(y,350+f*1.2+(1400+f*3.2)*e*(.35+.85*v),.9);return svf(y,1300,.9,'bp')*.32+y*env(n,.045,.3,.82,.17,d)*.62
def horn(m,d,v):y=brass(m,d,v*.45);return svf(y,900+hz(m)*1.8,.7)*1.25
def choir(m,d,v,vow='a'):
  f=hz(m);r=.4;n=int((d+r*1.7)*SR);R=rs(('ch',m,round(d,2),vow));y=np.zeros(n)
  for i in range(7):y+=saw(vib(n,f*2**(R.randn()*.09/12),4.8+R.rand(),.007,.2+R.rand()*.3,R,.002),R.rand())
  y=svf(y/4,4000,.7)+R.randn(n)*.02;F={'a':((720,6,1),(1150,8,.62),(2800,9,.26),(3500,9,.14)),'u':((340,5,1.2),(720,7,.42),(2500,9,.07)),'o':((460,5,1.1),(850,7,.6),(2650,9,.12))}[vow];return sum(svf(y,a,q,'bp')*g for a,q,g in F)*env(n,.22,.8,.9,r,d)*.95
def pluck(m,d,v,bright=.5,g=.996,damp=.25,pos=.18,body=(190,420),ring=2.2,seed=0):
  f=hz(m);n=int(min(max(d*1.2,.35)+ring*.6,ring+.8)*SR);R=rs(('pl',m,seed));dl=SR/f-.5-damp;N=int(SR/f)+2;x=np.zeros(n);b=R.uniform(-1,1,N);x[:N]=b;x=svf(x,min(15000,(1200+9000*bright)*(.45+.65*v)),.7);k=int(N*pos)+1;x[k:]-=x[:-k].copy()*.85;y=ks(x,dl,g,damp);y+=sum(svf(y,q,1.6,'bp') for q in body)*.22;e=np.exp(-np.clip(T(n)-d*1.15,0,None)/.35);e[-400:]*=np.linspace(1,0,400);return y*e*.85
def harp(m,d,v):return pluck(m,d+1.1,v,.32,.9975,.2,.3,(220,480),2.8,1)
def lute(m,d,v):return pluck(m,d+.35,v,.55,.9945,.3,.16,(170,390),1.7,2)
def koto(m,d,v):
  y=pluck(m,d+.6,v,.8,.9958,.24,.09,(260,900),2,3);n=len(y);return y+svf(rs(('kt',m)).randn(n),2600,1,'bp')*np.exp(-T(n)/.012)*.35*v
def harpsi(m,d,v):y=pluck(m,d+.1,.95,1,.9955,.12,.06,(300,1500),1.6,4);u=pluck(m+12,d+.1,.9,1,.994,.12,.08,(500,2200),1.4,5);n=min(len(y),len(u));return svf(y[:n]*.6+u[:n]*.32,220,.7,'hp')
def pizz(m,d,v):return pluck(m,.12,v,.28,.985,.42,.24,(200,460),.7,6)*1.35
def cbass(m,d,v):
  y=pluck(m,d,v,.22,.9965,.4,.22,(90,180),1.5,7);s=np.sin(2*np.pi*hz(m)*T(len(y)))*np.exp(-T(len(y))/.5)*.35*env(len(y),.008,.8,.6,.12,d);return y*.8+s
def bowbass(m,d,v):return svf(strings(m,d,v,4,.7,.07,.2),1100,.7)*1.35
def modal(m,modes,v,ring,strike=.0,seed=0):
  f=hz(m);n=int(ring*SR);R=rs(('mo',m,seed));t=T(n);y=sum(a*np.sin(2*np.pi*f*r*t+R.rand()*.4)*np.exp(-t/(tau*ring)) for r,a,tau in modes if f*r<16000)
  if strike:y+=svf(R.randn(n),3500,.8,'bp')*np.exp(-t/.006)*strike*v
  y[-600:]*=np.linspace(1,0,600);return y*np.clip(t/.0012,0,1)
def celesta(m,d,v):return modal(m,[(1,1,.34),(2.0,.1,.2),(4.0,.34*v,.1),(9.1,.08*v,.03)],v,1.9,.12,1)*.42
def mbox(m,d,v):return modal(m,[(1,1,.3),(2.01,.16,.2),(5.4,.22*v,.08),(9.6,.08,.04)],v,1.7,.2,2)*.4
def glock(m,d,v):return modal(m,[(1,1,.34),(2.76,.42*v,.16),(5.4,.2*v,.07)],v,2.2,.1,3)*.34
def bell(m,d,v):return modal(m,[(.5,.35,.34),(1,1,.24),(1.19,.42,.2),(1.5,.3,.18),(2,.55,.16),(2.52,.22*v,.1),(3.01,.2*v,.08),(4.1,.12*v,.05)],v,4.6,.2,4)*.32
def marimba(m,d,v):return modal(m,[(1,1,.22),(3.93,.3*v,.07),(9.4,.12*v,.025)],v,1.1,.3,5)*.6
def piano(m,d,v):
  f=hz(m);n=int((d+.9)*SR);t=T(n);R=rs(('pn',m));y=np.zeros(n);B=.00035*2**((m-60)/14);life=3.4*2**(-(m-50)/20)
  for k in range(1,18):
    q=f*k*np.sqrt(1+B*k*k)
    if q>13000:break
    a=(1/k**(1.05+.9*(1-v)))*abs(np.sin(np.pi*k*.12))*1.7
    for dt in(-.0004,.0004):y+=a*np.sin(2*np.pi*q*(1+dt*R.rand())*t+R.rand()*6)*(np.exp(-t*(1+k*.22)/life)*.8+.2*np.exp(-t*.5/life))
  y+=svf(R.randn(n),1800,.7,'bp')*np.exp(-t/.01)*.25*v;return y*np.clip(t/.002,0,1)*np.exp(-np.clip(t-d-.05,0,None)/.16)*.26
def organ(m,d,v):
  f=hz(m);n=int((d+.25)*SR);t=T(n);R=rs(('og',m));y=sum(a*np.sin(2*np.pi*f*k*t+R.rand()*6+.02*np.sin(2*np.pi*5.8*t)) for k,a in((.5,.5),(1,1),(2,.7),(3,.35),(4,.42),(6,.18),(8,.2)) if f*k<14000);return y*env(n,.03,1,1,.13,d)*.22
def glass(m,d,v):
  f=hz(m);r=.9;n=int((d+r*1.7)*SR);t=T(n);R=rs(('gl',m,round(d,2)));y=sum(a*np.sin(2*np.pi*f*k*(1+R.randn()*.0009)*t+R.rand()*6) for k,a in((1,1),(1,.8),(2,.28),(2,.2),(3,.12),(5,.04)));return y*(1+.15*np.sin(2*np.pi*.7*t+R.rand()*6))*env(n,.5,1,.95,r,d)*.24
def warm(m,d,v):
  f=hz(m);r=.7;n=int((d+r*1.7)*SR);t=T(n);R=rs(('wm',m,round(d,2)));y=sum(saw(np.full(n,f*2**(c/1200)),R.rand()) for c in(-9,-4,3,8))/3;return svf(y,(500+f*1.3)*(1+.4*np.sin(2*np.pi*.18*t+R.rand()*6)),.9)*env(n,.4,1,.95,r,d)*.42
def synth(m,d,v):
  f=hz(m);n=int((d+.35)*SR);t=T(n);R=rs(('sy',m));y=saw(vib(n,f,5.2,.004,.2,R),0)*.5+saw(np.full(n,f*1.006),.4)*.4;return svf(y,700+3800*np.exp(-t/.35)*v+f,1.6)*env(n,.012,.35,.6,.22,d)*.42
# 打楽器
def _n(k,n):return rs(('dr',k)).randn(n)
@lru_cache(None)
def drum(k):
  def S(sec):return int(sec*SR)
  if k=='kick':n=S(.45);t=T(n);return np.sin(2*np.pi*(48*t+ (110*.03)*(1-np.exp(-t/.03))))*np.exp(-t/.13)*1.1+svf(_n(k,n),2500,.7,'bp')*np.exp(-t/.004)*.3
  if k=='taiko':n=S(1.4);t=T(n);f=62+46*np.exp(-t/.05);p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)*np.exp(-t/.34)+.45*np.sin(p*1.59+1)*np.exp(-t/.16)+.25*np.sin(p*2.3)*np.exp(-t/.08))*1.05+svf(_n(k,n),700,.6,'bp')*np.exp(-t/.02)*.9
  if k=='taiko2':n=S(.7);t=T(n);f=128+60*np.exp(-t/.03);p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)*np.exp(-t/.13)+.4*np.sin(p*1.6)*np.exp(-t/.07))*.85+svf(_n(k,n),1500,.7,'bp')*np.exp(-t/.014)*.8
  if k=='rim':n=S(.12);t=T(n);return svf(_n(k,n),1900,3,'bp')*np.exp(-t/.012)*1.3+np.sin(2*np.pi*860*t)*np.exp(-t/.014)*.5
  if k=='snare':n=S(.4);t=T(n);return svf(_n(k,n),3300,.5,'bp')*np.exp(-t/.075)*1.1+(np.sin(2*np.pi*188*t)+.6*np.sin(2*np.pi*331*t))*np.exp(-t/.05)*.5
  if k=='march':n=S(.3);t=T(n);return svf(_n(k,n),4200,.6,'bp')*np.exp(-t/.05)*.85+np.sin(2*np.pi*240*t)*np.exp(-t/.03)*.4
  if k=='hat':n=S(.09);t=T(n);return svf(_n(k,n),8200,.8,'hp')*np.exp(-t/.016)*.5
  if k=='ohat':n=S(.5);t=T(n);return svf(_n(k,n),7600,.8,'hp')*np.exp(-t/.13)*.4
  if k=='shaker':n=S(.14);t=T(n);return svf(_n(k,n),6200,1.2,'bp')*np.sin(np.pi*np.clip(t/.1,0,1))**1.5*.55
  if k=='tamb':n=S(.35);t=T(n);return sum(np.sin(2*np.pi*f*t+f)*np.exp(-t/.06) for f in(5200,6350,7900,9100,10400))*.12+svf(_n(k,n),8000,1,'hp')*np.exp(-t/.05)*.4
  if k=='frame':n=S(.6);t=T(n);p=2*np.pi*np.cumsum(92+30*np.exp(-t/.03))/SR;return np.sin(p)*np.exp(-t/.15)+svf(_n(k,n),1100,.7,'bp')*np.exp(-t/.02)*.6
  if k=='tek':n=S(.18);t=T(n);return svf(_n(k,n),2600,1.6,'bp')*np.exp(-t/.022)*1.2+np.sin(2*np.pi*430*t)*np.exp(-t/.03)*.35
  if k=='wood':n=S(.16);t=T(n);return (np.sin(2*np.pi*920*t)+.5*np.sin(2*np.pi*2450*t))*np.exp(-t/.022)*.8
  if k=='wood2':n=S(.16);t=T(n);return (np.sin(2*np.pi*690*t)+.5*np.sin(2*np.pi*1840*t))*np.exp(-t/.026)*.8
  if k=='tick':n=S(.06);t=T(n);return svf(_n(k,n),4300,4,'bp')*np.exp(-t/.006)*1.6
  if k=='tock':n=S(.07);t=T(n);return svf(_n(k,n),2700,4,'bp')*np.exp(-t/.008)*1.6
  if k=='anvil':n=S(1.2);t=T(n);return sum(a*np.sin(2*np.pi*f*t+f)*np.exp(-t/d) for f,a,d in((1180,.5,.3),(2130,.45,.22),(3370,.4,.15),(4710,.3,.1),(6200,.2,.06)))*.5+svf(_n(k,n),5000,.7,'hp')*np.exp(-t/.008)*.5
  if k=='crash':n=S(2.6);t=T(n);x=_n(k,n);return (svf(x,5200,.6,'hp')*.5+svf(x,3300,1.4,'bp')*.5+sum(np.sin(2*np.pi*f*t+f) for f in(3170,4230,5410,6870,8240))*.05)*np.exp(-t/.62)*np.clip(t/.003,0,1)*.6
  if k=='swell':n=S(2.2);t=T(n);return svf(_n(k,n),1500+5200*(t/2.2)**2,.8,'bp')*np.clip(t/2.05,0,1)**2.6*np.exp(-np.clip(t-2.05,0,None)/.05)*.75
  if k=='gong':n=S(4);t=T(n);R=rs('gong');return sum(np.sin(2*np.pi*f*(1+.004*np.exp(-t))*t+R.rand()*6)*np.exp(-t/d)*np.clip(t/a,.0,1)*g for f,g,d,a in((78,.9,1.6,.004),(131,.6,1.2,.01),(203,.5,1,.05),(311,.35,.8,.12),(478,.3,.6,.2),(733,.2,.5,.25),(1120,.12,.4,.3)))*.55
  raise KeyError(k)
def timp(m,d,v):
  f=hz(m);n=int(1.6*SR);t=T(n);y=sum(a*np.sin(2*np.pi*f*r*(1+.02*np.exp(-t/.04))*t)*np.exp(-t/q) for r,a,q in((1,1,.42),(1.5,.55,.3),(1.99,.35,.2),(2.44,.18,.12)));return (y+svf(_n('timp',n),500,.7,'bp')*np.exp(-t/.015)*1.2*v)*.62
INST=dict(strings=strings,trem=tremolo,spicc=spicc,violin=violin,cello=cello,flute=flute,ocarina=ocarina,clarinet=clarinet,oboe=oboe,brass=brass,horn=horn,choir=choir,choiru=lambda m,d,v:choir(m,d,v,'u'),choiro=lambda m,d,v:choir(m,d,v,'o'),harp=harp,lute=lute,koto=koto,harpsi=harpsi,pizz=pizz,cbass=cbass,bowbass=bowbass,celesta=celesta,mbox=mbox,glock=glock,bell=bell,marimba=marimba,piano=piano,organ=organ,glass=glass,warm=warm,synth=synth,timp=timp)
