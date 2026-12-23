import sys,importlib,glob,os,json,time;sys.path[:0]=['/home/claude/work/sculpt','/home/claude/work/sculpt/n']
from lib import *;from rigs import frames
from build import outline
from multiprocessing import Pool
OUT='/home/claude/tower-of-time-killing2/game/public/sprites_hd/n/';os.makedirs(OUT,exist_ok=True);FR=frames(0)
for f in sorted(glob.glob('/home/claude/work/sculpt/n/d_*.py')):importlib.import_module(os.path.basename(f)[:-3])
def model(k,p):
  s=S();s.DF=1.6 if ALL[k]['size']>=95 else 1.;ALL[k]['fn'](s,p);return s
def build(k):
  t0=time.time();e=ALL[k];r,ox,oy=render(model(k,FR[0][1]),sc=1.);b=Image.fromarray(r).getbbox();nw,nh=b[2]-b[0],b[3]-b[1];t=e['size'];sc=1.5*t/nh;R=[]
  for a,p in FR:
    try:im,ox,oy=render(model(k,p),sc=sc)
    except Exception as x:print('ERR',k,a,x,flush=True);return None
    im=np.pad(im,((2,2),(2,2),(0,0)));im=outline(im);bb=Image.fromarray(im).getbbox();R.append((im[bb[1]:bb[3],bb[0]:bb[2]],bb[0]-ox-2,bb[1]-oy-2))
  low=max(y+i.shape[0] for i,x,y in R[:6]);g=low if e['fly'] else max(low,0);Q=[]
  for i,x,y in R:q=y+i.shape[0]-g;Q.append((i,x,y-max(0,q)))
  hx=max(max(-x,x+i.shape[1]) for i,x,y in Q);y0=min(y for i,x,y in Q);W=int(np.ceil(hx))*2+2;H=int(np.ceil(g-y0))+3;n=len(Q);cols=max(1,min(n,4000//W))
  while cols>1 and cols*W>1.6*H*np.ceil(n/cols):cols-=1
  rows=-(-n//cols);C=np.zeros((rows*H,cols*W,4),np.uint8)
  for j,(i,x,y) in enumerate(Q):X=j%cols*W+W//2+int(round(x));Y=j//cols*H+1+int(round(y-y0));c=C[Y:Y+i.shape[0],X:X+i.shape[1]];c[:]=i[:c.shape[0],:c.shape[1]]
  Image.fromarray(C).save(OUT+k+'.webp',lossless=True,quality=80,method=4)
  h=lambda *a:[[f,ms] for f,ms in a];an={'idle':[[i,175] for i in range(6)],'walk':[[6+i,95] for i in range(8)],'wind':h((14,90),(15,150),(16,130),(15,130),(16,130),(15,130),(16,9000)),'atk':h((17,55),(18,90),(19,9000)),'rec':h((20,140),(21,9000)),'stun':h((22,130),(23,9000)),'die':h((22,90),(24,130),(25,9000)),'guard':h((14,9000)),'stone':h((0,9000))}
  o=R[0][0];o=o[o[...,3]>0][:,:3].astype(float)/255;mx,mn=o.max(1),o.min(1);d=mx-mn+1e-9;hu=np.where(mx==o[:,0],((o[:,1]-o[:,2])/d)%6,np.where(mx==o[:,1],(o[:,2]-o[:,0])/d+2,(o[:,0]-o[:,1])/d+4))/6;s=d/(mx+1e-9);wt=s*mx*(s>.18);hh=np.histogram(hu,36,(0,1),weights=wt)[0];hh=hh+np.roll(hh,1)+np.roll(hh,-1)
  return k,dict(key=k,wing=0,drag=0,dir='n',cw=W/1.5,ch=H/1.5,d=1.5,cols=cols,rows=rows,ground=(g-y0+1)/1.5,anims=an,bh=t,bw=min(nw*t/nh,W/1.5),hue0=round(float((hh.argmax()+.5)/36),3)),(C.shape[1],C.shape[0]),os.path.getsize(OUT+k+'.webp'),time.time()-t0
if __name__=='__main__':
  ks=[k for k in ALL if len(sys.argv)<2 or any(k.startswith(p) for p in sys.argv[1].split(','))];mp=OUT+'meta.json';M=json.load(open(mp)) if os.path.exists(mp) else {};t=time.time();tot=0;px=0
  if 'miss' in sys.argv:ks=[k for k in ks if k not in M]
  with Pool(2) as p:
    for r in p.imap_unordered(build,ks,1):
      if not r:continue
      k,m,z,by,dt=r;M[k]=m;tot+=by;px+=z[0]*z[1];open(mp,'w').write(json.dumps(M,separators=(',',':'),default=float));print(k,z,by//1024,'KB %.1fs'%dt,flush=True)
  print('done',len(ks),'MB',tot/1e6,'px',px/1e6,'sec',time.time()-t)
