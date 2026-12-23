import time
from inst import *
for k,f in INST.items():
  t=time.time();y=f(62,.6,.8);dt=time.time()-t;F=np.abs(np.fft.rfft(y*np.hanning(len(y))));fr=np.fft.rfftfreq(len(y),1/SR);lo=(fr>250)&(fr<330);pk=fr[lo][F[lo].argmax()]
  print(f'{k:9s} {dt*1000:5.0f}ms peak {abs(y).max():.2f} rms {np.sqrt((y**2).mean()):.3f} nan {np.isnan(y).any()} f0 {pk:.1f} ({1200*np.log2(pk/hz(62)):+.0f}c) cent {(F*fr).sum()/F.sum():.0f}Hz')
