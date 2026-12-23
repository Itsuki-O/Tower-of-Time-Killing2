import sys,importlib,glob,os,json,time;sys.path[:0]=['/home/claude/work/sculpt','/home/claude/work/sculpt/n']
from lib import *;from rigs import frames
from multiprocessing import Pool
FR=frames(0)
for f in sorted(glob.glob('/home/claude/work/sculpt/n/d_*.py')):importlib.import_module(os.path.basename(f)[:-3])
def one(a):
  k,i=a;e=ALL[k];s=S();s.DF=1.6 if e['size']>=95 else 1.
  try:
    e['fn'](s,FR[i][1]);r,ox,oy=render(s,sc=1.);b=Image.fromarray(r).getbbox();q=1.5*(e['size'] if a[1]==0 or 1 else 1)/(b[3]-b[1])
    if i:s0=S();s0.DF=s.DF;e['fn'](s0,FR[0][1]);r0,_,_=render(s0,sc=1.);b0=Image.fromarray(r0).getbbox();q=1.5*e['size']/(b0[3]-b0[1])
    return k,render(s,sc=q)[0],(b[2]-b[0])*q/1.5,len(s.p)
  except Exception as x:import traceback;print(k,i,traceback.format_exc()[-330:]);return k,np.zeros((8,8,4),np.uint8),0,0
def sheet(ks,fi,path,W=1900,z=1):
  from PIL import ImageDraw,ImageFont
  with Pool(2) as p:o=p.map(one,[(k,i) for k in ks for i in fi],1)
  C=Image.new('RGBA',(W,9000),(70,72,88,255));D=ImageDraw.Draw(C);x=y=h=0
  try:F=ImageFont.truetype(FONT,12)
  except Exception:F=None
  for k,r,w,n in o:
    i=Image.fromarray(r);bb=i.getbbox() or(0,0,1,1);i=i.crop(bb);i=i.resize((i.width*z,i.height*z),0);cw=max(i.width,64)
    if x+cw>W:x=0;y+=h+4;h=0
    C.alpha_composite(i,(x,y+14));D.text((x,y),k.split('_',1)[0][:2]+k[-9:] if F is None else ALL[k]['name'],font=F,fill=(240,240,240,255));x+=cw+5;h=max(h,i.height+14)
  C.crop((0,0,W,y+h+4)).convert('RGB').save(path);print(len(ks),(W,y+h),'wide:',[(k[-14:],int(w)) for k,_,w,_ in o if w>ALL[k]['size']*2.1][:12])
import subprocess
FONT=subprocess.run("echo /usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",shell=True,capture_output=True,text=True).stdout.strip()
if __name__=='__main__':
  pre=sys.argv[2];ks=[k for k in ALL if any(k.startswith(p) for p in pre.split(','))];t=time.time();sheet(ks,[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '0').split(',')],sys.argv[1],z=int(sys.argv[4]) if len(sys.argv)>4 else 1);print(round(time.time()-t,1),'s')
