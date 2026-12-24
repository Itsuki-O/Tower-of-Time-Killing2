# 主人公の新しい動きの絵(hero6_*)をまとめて作る  hmake.py [服,服…]
from hmove import *
import hatlas
OUT=hatlas.OUT
if __name__=='__main__':
  OS=sys.argv[1].split(',') if len(sys.argv)>1 else list(OF)
  with Pool(2) as pl:
    for O in OS:
      for w in (sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='-f' else ['move']+WS):
        nm='hero6_'+w+('' if O=='base' else '-'+O)
        if os.path.exists(OUT+nm+'.atlas.json') and '-f' not in sys.argv:continue
        t=time.time();F,L,M=sheet(w);o=pl.map(fr5,[(p,O,4/3) for p in F],8);n=hatlas.atlas(nm,o,L,2);j=json.load(open(OUT+nm+'.atlas.json'));j['ms']=M;open(OUT+nm+'.atlas.json','w').write(json.dumps(j,separators=(',',':')));print(nm,len(o),n,round(time.time()-t,1),flush=True)
