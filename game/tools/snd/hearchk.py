# できた曲を耳のかわりに数で調べる: 1小節ごとに、鳴っている音の高さが譜面(和音+旋律)と合っている割合・継ぎ目の段差・無音・割れ
import numpy as np,sys
from orch import *
import songs4 as songs3
for n in ([a for a in sys.argv[1:] if a!='-v'] or songs3.S):
  s=songs3.S[n];y=np.load(OUT+n+'.npy');m=s['m'];u=60/s['bpm']*s['u'];sc=SC[s['sc']];t=0;R=[]
  for f in s['form']:
    T=s['T'][f[0]];C=chords(T[0],sc,m);M=mel(T[1],sc,m);nb=len(T[0].split())
    for b in range(nb):
      a=int((t+b*m*u)*SR);z=y[:,a:a+int(m*u*SR)].mean(0);S=np.abs(np.fft.rfft(z*np.hanning(len(z))))**2;fr=np.fft.rfftfreq(len(z),1/SR);k=(fr>110)&(fr<1100);p=69+12*np.log2(fr[k]/440);ch=np.bincount(np.round(p).astype(int)%12,S[k],12);ok={(s['key']+x)%12 for c in C if b*m<=c[0]<(b+1)*m for x in c[3]}|{(s['key']+x[2])%12 for x in M if x[0]<(b+1)*m and x[0]+x[1]>b*m};R.append(ch[list(ok)].sum()/ch.sum());
      if '-v' in sys.argv and R[-1]<.45:print('  音階の番号',sorted(ok),'強い音',[(int(i),round(float(ch[i]/ch.sum()),2)) for i in np.argsort(-ch)[:4]],b+1)
    t+=nb*m*u
  if '-v' in sys.argv:print([(i//8,i%8+1,round(float(r),2)) for i,r in enumerate(R) if r<.6])
  h=int(.4*SR);e=np.sqrt((y[:,:y.shape[1]//h*h].reshape(2,-1,h)**2).mean((0,2)));print('%-9s 譜面と合う割合 平均%.2f 最低%.2f | 継ぎ目 %.3f(ふだんの段差 %.3f) | いちばん静かな所 %.3f | 割れ %d'%(n,np.mean(R),min(R),abs(y[:,0]-y[:,-1]).max(),np.abs(np.diff(y)).max(),e.min(),int((np.abs(y)>.985).sum())))
