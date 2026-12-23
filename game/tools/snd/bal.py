import render as Q,numpy as np
from render import *
def lvl(y):
  F=np.fft.rfftfreq(y.shape[1],1/SR);b=(F>250)&(F<5000);Y=np.fft.rfft(y[0]+y[1]);return Y,b
def go(n):
  s=S[n];full=s['form'];out=[]
  def raw(form):
    S[n]['form']=form;y,N=play(n);S[n]['form']=full;return y,N
  # 仕上げの音量そろえを打ち消すため、旋律あり・なしの全体から差をとる
  import copy
  y,N=raw(full);sec=N//len(full);rm=[float(np.sqrt((y[:,i*sec:(i+1)*sec]**2).mean())) for i in range(len(full))]
  # 旋律だけ/伴奏だけを、同じ目盛りで
  g=[]
  for i,(th,ly) in enumerate(full):
    le=[(th,[x for x in ly if x[0] in('lead',)])];ac=[(th,[x for x in ly if x[0] not in('lead','harm')])]
    r=[]
    for f in(le,ac):
      S[n]['form']=f;Q._raw=True;r.append(np.sqrt((mixraw(n)**2).mean()));S[n]['form']=full
    g.append(20*np.log10(r[0]/r[1]))
  edge=float(np.abs(y[:,0]-y[:,-1]).max());step=float(np.abs(np.diff(y)).max());F=np.fft.rfftfreq(N,1/SR);P=np.abs(np.fft.rfft(y[0]))**2;tot=P.sum();bd=[P[(F>=a)&(F<b)].sum()/tot for a,b in((0,150),(150,600),(600,2500),(2500,16000))]
  return n,[round(x,1) for x in g],[round(x,3) for x in rm],round(edge,3),round(step,3),[round(float(x)*100) for x in bd]
# 仕上げ前の音(250〜5000Hz)だけを取り出す
import inspect,re
src=inspect.getsource(Q.play);src=src.replace('def play(n)','def mixraw(n)');i=src.index("  # 仕上げ:");src=src[:i]+"  F=np.fft.rfftfreq(N,1/SR);b=(F>250)&(F<5000);return np.array([np.fft.irfft(np.fft.rfft(x)*b,N) for x in out])\n"
exec(src)
if __name__=='__main__':
  L=sys.argv[1:] or list(S)
  G={}
  with Pool(2) as p:
    for r in p.imap(go,L,1):
      G[r[0]]=[float(10**((min(1.5,max(-1.5,x))-x)/20)) for x in r[1]];print(r[0],'旋律/伴奏dB',r[1],'区切り音量',r[2],'継ぎ目',r[3],'最大段差',r[4],'帯域%',r[5],flush=True)
  json.dump(G,open('gain.json','w'))
