# 楽器の録音(VSCO 2 Community Edition / CC0 = 著作権放棄)を調べて、音の高さ・立ち上がり・大きさの一覧を作る
import os,re,json,sys,numpy as np,soundfile as sf
from multiprocessing import Pool
ROOT='/home/claude/work/vsco/r/';IDX='/home/claude/work/snd2/idx.json'
I={ # 名前: (フォルダ, 名前の条件, 強さの並び)
 'vln':('Strings/Violin Section/susVib','.'),'vlnz':('Strings/Violin Section/Pizz','.'),'vlns':('Strings/Violin Section/Spic','.'),'vlnt':('Strings/Violin Section/Trem','.'),
 'vla':('Strings/Viola Section/susvib','.'),'vlas':('Strings/Viola Section/spic','.'),'vlaz':('Strings/Viola Section/pizz','.'),
 'vc':('Strings/Cello Section/susvib','.'),'vcs':('Strings/Cello Section/spic','.'),'vcz':('Strings/Cello Section/pizzT','.'),'vct':('Strings/Cello Section/trem','.'),
 'cb':('Strings/Solo Contrabass/SusVib','.'),'cbz':('Strings/Solo Contrabass/Pizz','.'),'cbs':('Strings/Solo Contrabass/Spic','.'),
 'sv':('Strings/Solo Violin/Arco Vib','.'),'harp':('Strings/Harp','.'),
 'hn':('Brass/F Horn/sus','.'),'hns':('Brass/F Horn/stac','.'),'tp':('Brass/Trumpet/sus','.'),'tps':('Brass/Trumpet/stac','.'),'tb':('Brass/Tenor Trombone/sus','.'),'tbs':('Brass/Tenor Trombone/stac','.'),'tu':('Brass/Tuba/sus','.'),'tus':('Brass/Tuba/stac','.'),
 'fl':('Woodwinds/Flute/susvib','.'),'fls':('Woodwinds/Flute/stac','.'),'ob':('Woodwinds/Oboe/Vib','.'),'obs':('Woodwinds/Oboe/Stacc','.'),'cl':('Woodwinds/Clarinet/susLong','.'),'cls':('Woodwinds/Clarinet/stac','.'),'bn':('Woodwinds/Bassoon/vib','.'),'bns':('Woodwinds/Bassoon/stac','.'),'pic':('Woodwinds/Piccolo/Sus','.'),'pics':('Woodwinds/Piccolo/Stac','.'),
 'pf':('Keys/Upright Nr1','.'),'glk':('Percussion/Glock','.'),'mar':('Percussion/Marimba','.'),'xyl':('Percussion/Xylo','.')}
NN=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def load(p):
  x,sr=sf.read(p,always_2d=True);x=x.T.astype(np.float32)
  if x.shape[0]==1:x=np.repeat(x,2,0)
  return x[:2],sr
def ana(a):
  inst,p=a;b=os.path.basename(p)
  m=re.findall(r"(?:^|_)([A-G])(#?)(\d)(?=_|\.|$)",b)
  if not m:return None
  n,s,o=m[0];pc=(NN[n]+(1 if s else 0));o=int(o);x,sr=load(p);y=x.mean(0);e=np.sqrt(np.convolve(y*y,np.ones(256)/256,'same'));pk=e.max()
  if pk<1e-5:return None
  on=int(np.argmax(e>pk*.06));on=max(0,on-int(.004*sr));seg=y[on+int(.06*sr):on+int(.06*sr)+32768]
  if len(seg)<32768:seg=np.pad(seg,(0,32768-len(seg)))
  S=np.abs(np.fft.rfft(seg*np.hanning(32768),131072));f=lambda q:np.interp(q*131072/sr,np.arange(len(S)),S)
  # 長い音は、立ち上がりの後の数か所で測って真ん中の値をとる(ビブラートや、はじめのずり上がりに引っぱられないように)
  def est(seg,ocs,cs):
    S=np.abs(np.fft.rfft(seg*np.hanning(len(seg)),131072));f=lambda q:np.interp(q*131072/sr,np.arange(len(S)),S);best=None;h=np.arange(1,9);w=np.array([1,.9,.8,.7,.6,.5,.4,.3])
    for oc in ocs:
      m0=pc+12*oc
      if not 20<=m0<=110:continue
      for c in cs:
        f0=440*2**((m0+c-69)/12);v=np.sum(np.sqrt(f(f0*h)+1e-9)*w)-.62*np.sum(np.sqrt(f(f0*(h[:6]-.5))+1e-9)*w[:6])
        if best is None or v>best[0]:best=(v,m0+c,oc)
    return best
  best=est(seg,range(o,o+3),np.arange(-.6,.61,.04));n0=len(y)-on
  if n0>3.2*sr:
    E=[est(y[on+int(t*sr):on+int(t*sr)+22050],[best[2]],np.arange(-.5,.51,.02))[1] for t in(.35,.7,1.05,1.4,1.75,2.1,2.45)];best=(0,float(np.median(E)),best[2])
  v=0
  vm=re.search(r'_v(\d)|_(ppp|pp|p|mp|mf|f|ff|fff|loud|quiet)(?=_|\.)',b,re.I)
  if vm:v=int(vm.group(1)) if vm.group(1) else dict(ppp=0,pp=1,p=1,quiet=1,mp=2,mf=2,f=3,loud=3,ff=4,fff=4)[vm.group(2).lower()]
  a0=int(.25*sr);r=float(np.sqrt((y[on+a0//4:on+a0*3]**2).mean()));dur=(len(y)-on)/sr
  last=len(y)-int(np.argmax(e[::-1]>pk*.05))
  return dict(i=inst,p=p[len(ROOT):],m=round(float(best[1]),2),nm=pc+12*o,oc=best[2]-o,v=v,on=on,rms=r,pk=float(np.abs(x).max()),d=round((last-on)/sr,2),sr=sr)
if __name__=='__main__':
  J=[]
  for k,(d,c) in I.items():
    if os.path.isdir(ROOT+d):J+=[(k,ROOT+d+'/'+f) for f in sorted(os.listdir(ROOT+d)) if f.endswith('.wav')]
  with Pool(2) as P:R=[r for r in P.map(ana,J,8) if r]
  # 楽器ごとに、オクターブの読み方を多数決でそろえる
  from collections import Counter
  for k in I:
    q=[r for r in R if r['i']==k]
    if not q:print(k,'なし');continue
    c=Counter(r['oc'] for r in q);oc=c.most_common(1)[0][0]
    for r in q:
      if r['oc']!=oc:r['m']=r['nm']+12*oc
    ms=sorted({round(r['m']) for r in q});print(k,len(q),'oct',dict(c),'音域',ms[0],ms[-1],'強さ',sorted({r['v'] for r in q}),'長さ',round(np.median([r['d'] for r in q]),1),'ずれ',round(max(abs(r['m']-round(r['m'])) for r in q),2))
  json.dump(R,open(IDX,'w'))
