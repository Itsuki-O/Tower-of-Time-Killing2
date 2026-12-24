import sys,os;sys.path.insert(0,'/home/claude/tower-of-time-killing2/game/tools/sculpt');os.chdir('/home/claude/tower-of-time-killing2/game/tools/sculpt')
from e6 import *
from build import outline
from multiprocessing import Pool
def f(a):
  P,yaw,el,sc,x,sm=a;head2.SMALL[0]=sm;import sc as sc_;sc_.EDGE[0]=.8 if sm else .22;s=S();aster(s,P,x);r,ox,oy=render(s,yaw,el,sc,tones=5 if not sm else 6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));return Image.fromarray(r)
def RA(u):p=Pose('idle',.2);p.raise_=u;return p
if __name__=='__main__':
  J=[(Pose('idle',0),.42,.14,7,None,False),(Pose('idle',0),pi/4,.38,4,'smile',False),(Pose('wind',0,w=1),pi/4,.38,1.9,None,True),(Pose('atk',0,a=1),pi/4,.38,1.9,None,True),(Pose('walk',.2),pi/4,.38,1.9,None,True),(RA(1),pi/4,.38,1.9,None,True),(Pose('sit',0),.2,.38,1.9,None,True),(Pose('idle',0),pi,.38,1.9,None,True),(Pose('die',0,h=.8,d=.6),pi/4,.38,1.9,None,True)]
  with Pool(2) as pl:R=pl.map(f,J,1)
  o=Image.new('RGB',(1900,1000),(92,86,116));o.paste(R[0],(0,0),R[0]);o.paste(R[1],(640,0),R[1]);x=950;y=0
  for i,r in enumerate(R[2:]):
    r=r.resize((r.width*2,r.height*2),0)
    if x+r.width>1900:x=640 if y else 950;y+=340
    o.paste(r,(x,y),r);x+=r.width+4
  o.save('/tmp/qa/z.png');print([r.size for r in R])
