import sys,os;os.chdir('/home/claude/tower-of-time-killing2/game/tools/sculpt');sys.path.insert(0,'.')
from hero import *
import hero,sc,e6,pets
from build import outline
from multiprocessing import Pool
from rigs import Pose
import json
D=json.load(open('/tmp/hd/pose_base.json'));P0=D['fr'][D['L']['sword|idle_f'][0]]
def f3(a):
  O,yaw,el,k,x,z,n=a;sm=k<2.2;head2.SMALL[0]=sm;sc.EDGE[0]=.8 if sm else .5;s=S()
  if O=='ex':e6.aster(s,Pose('idle',0),x)
  elif O=='exh':
    p=Pose('idle',0);p.hood=1.;e6.aster(s,p,x)
  elif O=='gd':pets.GX[0]=x;pets.guide(s,Pose('idle',0))
  else:p=dict(P0);p.update(x=x,ty='ap',ap=not sm);build(s,p,O)
  r,ox,oy=render(s,yaw,el,k,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));im=Image.fromarray(r)
  if n:c=Image.new('RGBA',(n,n),(92,86,116,255));y=int(oy+2-49.*k-n*.5);x0=int(ox+2-n/2);c.alpha_composite(im.crop((x0,y,x0+n,y+n)));im=c
  return im.resize((im.width*z,im.height*z),0)
if __name__=='__main__':
  A=OF if isinstance(OF,list) else list(OF);A=A+['ex','exh']
  J=[(O,.42,.12,2.6,None,4,60) for O in A]+[(O,1.0,.12,2.6,x,4,60) for O,x in zip(A,('smilet','grim','close','surprise','shout','sad','talk','close'))]+[(O,y,.38,2,None,2,0) for y in(.42,1.55) for O in A]
  with Pool(2) as pl:R=pl.map(f3,J,1)
  o=Image.new('RGB',(8*244,2*244+2*230),(92,86,116));n=8
  for i,r in enumerate(R):
    if i<16:o.paste(r,(i%8*244,i//8*244))
    else:o.paste(r,(i%8*244+40,488+(i-16)//8*230),r)
  o.save('/tmp/qa/hd4.png')
