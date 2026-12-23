import sys,json,os,time
from rigs import *
import go
from multiprocessing import Pool
G='/home/claude/tower-of-time-killing2/game/public/'
OUT=G+'sprites_hd/e/';OM=json.load(open(G+'sprites/e/meta.json'));FR=frames(0)
FLY=set()
def _w(o):
  if isinstance(o,dict):
    if o.get('fly') and 'sheet' in o:FLY.add(o['sheet'])
    [_w(v) for v in o.values()]
  elif isinstance(o,list):[_w(v) for v in o]
_w(json.load(open(G+'data/roster.json')))
def old(k):
  if k=='exhero':return 40,60
  m=OM[k];im=Image.open(G+'sprites/e/'+k+'.webp').convert('RGBA').crop((0,0,round(m['cw']*m['d']),round(m['ch']*m['d'])));b=im.getbbox();return (b[2]-b[0])/m['d'],(b[3]-b[1])/m['d']
OV={'R32_B_shadowLord':115,'R32_B_ancestor':118,'R32_B_infernal':118,'exhero':62,'B_eyelet':60,'B_gearQueen':150,'B_ruler':190,'B_himaTrue':128,'B_himaShard':130,'B_twinA':112,'B_twinB':112,'N90_paperEagle':100,'B55_roc':110,'N88_phoenix':105,'B55_dragon':140,'B_stormDragon':175,'B_twinDragon':170,'N88_inkKraken':140,'B_core':130,'B_observer':120,'B_eyes':125,'B_engine':135,'N33_boneSerpent':105,'N90_doodle':100,'N88_pageEater':26,'R32_B_worldTree':150,'R32_B_magmaTitan':115,'R32_B_stormBeast':105,'R32_B_gargoyleLord':120}
def target(k,nw,nh):
  ow,oh=old(k)
  if k in OV:t=OV[k]
  elif oh>=70 or k.startswith(('B_','R32_B_')):t=min(max(oh*.92,nh),150);t=min(t,nh*max(1,ow*1.25/nw)) if nw>1.25*ow else t
  else:t=nh if oh<=nh else min((nh*oh)**.5,nh*1.35)
  if t<72 and k!='exhero':t*=1.2
  return t,ow,oh
def outline(im):
  a=im[...,3]>0;H,W=a.shape;o=im.copy();acc=np.zeros((H,W,3));n=np.zeros((H,W))
  for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
    s=np.roll(np.roll(im,dy,0),dx,1);sa=(s[...,3]>0)&~a;acc+=s[...,:3]*sa[...,None];n+=sa
  e=(~a)&(n>0);c=acc[e]/n[e][:,None]*.24+np.array([8,5,16]);o[e,:3]=np.clip(c,0,255).astype(np.uint8);o[e,3]=255;return o
def model(k,p):s=S();go.allE()[k](s,p);return s
def build(k):
  t0=time.time();r,ox,oy=render(model(k,FR[0][1]),sc=1.);b=Image.fromarray(r).getbbox();nw,nh=b[2]-b[0],b[3]-b[1];t,ow,oh=target(k,nw,nh);sc=1.5*t/nh
  R=[];fr=FR+([('sit',Pose('sit',0)),('sit',Pose('sit',.25)),('sit',Pose('sit',.5))] if k=='exhero' else [])
  for a,p in fr:
    try:im,ox,oy=render(model(k,p),sc=sc)
    except Exception as e:print('ERR',k,a,e);return None
    im=np.pad(im,((2,2),(2,2),(0,0)));im=outline(im);bb=Image.fromarray(im).getbbox();R.append((im[bb[1]:bb[3],bb[0]:bb[2]],bb[0]-ox-2,bb[1]-oy-2))
  low=max(y+i.shape[0] for i,x,y in R[:6]);g=low if k in FLY else max(low,0)
  Q=[]
  for i,x,y in R:q=y+i.shape[0]-g;Q.append((i,x,y-max(0,q)))
  hx=max(max(-x,x+i.shape[1]) for i,x,y in Q);y0=min(y for i,x,y in Q);W=int(np.ceil(hx))*2+2;H=int(np.ceil(g-y0))+3;n=len(Q);cols=max(1,min(n,4000//W));
  while cols>1 and cols*W>1.6*H*np.ceil(n/cols):cols-=1
  rows=-(-n//cols);C=np.zeros((rows*H,cols*W,4),np.uint8)
  for j,(i,x,y) in enumerate(Q):X=j%cols*W+W//2+int(round(x));Y=j//cols*H+1+int(round(y-y0));c=C[Y:Y+i.shape[0],X:X+i.shape[1]];c[:]=i[:c.shape[0],:c.shape[1]]
  Image.fromarray(C).save(OUT+k+'.webp',lossless=True,quality=85,method=5)
  h=lambda *a:[[f,ms] for f,ms in a];an={'idle':[[i,175] for i in range(6)],'walk':[[6+i,95] for i in range(8)],'wind':h((14,90),(15,150),(16,130),(15,130),(16,130),(15,130),(16,9000)),'atk':h((17,55),(18,90),(19,9000)),'rec':h((20,140),(21,9000)),'stun':h((22,130),(23,9000)),'die':h((22,90),(24,130),(25,9000)),'guard':h((14,9000)),'stone':h((0,9000))}
  if k=='exhero':an['sit']=h((26,700),(27,500),(28,700),(27,500))
  m=dict(OM.get(k,{'key':k,'wing':0,'drag':0}),cw=W/1.5,ch=H/1.5,d=1.5,cols=cols,rows=rows,ground=(g-y0+1)/1.5,anims=an,bh=t,bw=min(nw*t/nh,W/1.5));return k,m,(nw*t/nh,t,ow,oh),(C.shape[1],C.shape[0]),os.path.getsize(OUT+k+'.webp'),time.time()-t0
if __name__=='__main__':
  ks=sys.argv[1].split(',') if len(sys.argv)>1 else list(OM)+['exhero'];mp=OUT+'meta.json';M=json.load(open(mp)) if os.path.exists(mp) else {}
  t=time.time();tot=0
  with Pool(2) as p:
    for r in p.imap_unordered(build,ks,1):
      if not r:continue
      k,m,z,sz,by,dt=r;M[k]=m;open(mp,'w').write(json.dumps(M,separators=(',',':'),default=float));tot+=by;print(k,'new %dx%d old %dx%d'%z,sz,by//1024,'KB %.1fs'%dt,flush=True)
  open(mp,'w').write(json.dumps(M,separators=(',',':'),default=float));os.system('python3 /home/claude/work/tools/hue0.py');print('total MB',tot/1e6,'sec',time.time()-t)
