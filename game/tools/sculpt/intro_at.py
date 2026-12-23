import json
from hatlas import *
if __name__=='__main__':
  D=json.load(open('/tmp/hd/pose_intro.json'))
  with Pool(2) as pl:o=pl.map(fr,[(p,'base',2) for p in D['fr']],6)
  print(atlas('intro-anim',o,D['L'],3))
  F=[o[D['L'][k][i]][0] for k,i in(('walk_fq',2),('run_s',2),('idle_f',0),('look',5),('startle',4),('fall',12),('fall',26),('wake',30),('wake',50),('awe_fq',5))];print(show(F,'/tmp/hd/ia.png',1,cols=10))
