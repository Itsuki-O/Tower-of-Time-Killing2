import sys;sys.path.insert(0,'/home/claude/tower-of-time-killing2/game/tools/sculpt')
from hmove import *
J=[]
for w in WS:
  F,L,M=sheet(w)
  for n,i in(('idle_f',0),('stance_f',0),('stance_s',0),('run_s',1),('run_s',5),('stop_s',0),('turn_s',0),(w+'_0_s',2),(w+'_0_s',4),(w+'_1_s',4),(w+'_2_s',4),(w+'_3_s',5)):J.append(F[L[w+'|'+n][i]])
with Pool(2) as pl:im=pl.map(fr5,[(p,'base',1) for p in J],6)
W,H=112,120;C=24;o=Image.new('RGB',(W*C,H*11),(92,84,120))
for k,(a,ax,ay) in enumerate(im):q=Image.fromarray(a);o.paste(q,(int(k%C*W+W/2-ax),int(k//C*H+H-18-ay)),q)
o.save('/tmp/qa/hv.png');print(o.size)
