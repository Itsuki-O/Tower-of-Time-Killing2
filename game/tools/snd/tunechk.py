# 全楽器を半音ずつ鳴らして、狙った高さとのずれ(セント)とオクターブ違いを調べる
from orch import *
def f0err(y,m,sr=SR):
  y=y.mean(0);a=.5 if y.shape[0]>2*sr else .05;s=y[int(a*sr):int(a*sr)+22050];s=np.pad(s,(0,22050-len(s)));S=np.abs(np.fft.rfft(s*np.hanning(22050),1<<18));f=lambda q:np.interp(q*(1<<18)/sr,np.arange(len(S)),S);h=np.arange(1,7);W_=np.array([1,.9,.8,.7,.6,.5]);b=None
  for o in(-12,0,12):
    for c in np.arange(-.7,.71,.02):
      q=440*2**((m+o+c-69)/12);v=np.sum(np.sqrt(f(q*h)+1e-9)*W_)-.62*np.sum(np.sqrt(f(q*(h-.5))+1e-9)*W_)
      if b is None or v>b[0]:b=(v,o,c)
  return b[1],b[2]
for i in list(P_)+list(SYN):
  if i in IDX:lo,hi=int(min(r['m'] for r in IDX[i])),int(max(r['m'] for r in IDX[i]))
  else:lo,hi=48,84
  E=[(m,)+f0err(note(i,m,.6 if i in PLK else 2.4,.7)[0],m) for m in range(lo,hi+1,2)];bad=[(m,o,round(c*100)) for m,o,c in E if o or abs(c)>.16];print(i,lo,hi,'中央',round(float(np.median([c for _,_,c in E]))*100) if 0 else round(float(np.median([c*100 for _,_,c in E]))),'外れ',bad[:8],flush=True)
