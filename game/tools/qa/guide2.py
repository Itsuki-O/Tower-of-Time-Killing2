import sys,os;os.chdir('/home/claude/tower-of-time-killing2/game/tools/sculpt');sys.path.insert(0,'.')
from pets import *
import pets,json
G='/home/claude/tower-of-time-killing2/game/public/'
M=json.load(open(G+'sprites_hd/meta.json'));L=M['guide']['layout'];R=[None]*(max(max(v) for v in L.values())+1);Y={'f':0,'b':pi,'s':1.1}
for nm,cells in L.items():
  a,d=nm.rsplit('_',1)
  for i,c in enumerate(cells):
    pets.GX[0]='talk' if a=='talk' and i%2 else None
    R[c]=shot((lambda s,P,t=(.55 if i%2 else .1) if a=='talk' else 0.:guide(s,P,t)),Pose('walk' if a=='walk' else 'idle',i/len(cells)),1.6,Y.get(d,0))
C,m=sheet(R,11);Image.fromarray(C).save(G+'sprites_hd/guide2.webp',lossless=True);M['guide'].update(m);M['guide']['file']='guide2'
open(G+'sprites_hd/meta.json','w').write(json.dumps(M,separators=(',',':'),default=float))
q=json.load(open(G+'sprites_hd/manifest.json'));q['files']=sorted(set(q['files'])|{'guide2.webp'});open(G+'sprites_hd/manifest.json','w').write(json.dumps(q,separators=(',',':')))
i=Image.fromarray(C);print(i.size);i.resize((i.width*2,i.height*2),0).crop((0,0,1200,980)).save('/tmp/qa/g2.png')
