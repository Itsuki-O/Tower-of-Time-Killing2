import sys,json,os,time
from hero import *
from multiprocessing import Pool
OUT='/home/claude/tower-of-time-killing2/game/public/sprites_hd/'
def atlas(name,items,L,d,PAGE=2048):
  order=sorted(range(len(items)),key=lambda i:-items[i][0].shape[0]);pages=[];rects=[None]*len(items);x=y=h=0;pages.append(np.zeros((PAGE,PAGE,4),np.uint8))
  for i in order:
    im,ax,ay=items[i];H,W=im.shape[:2]
    if x+W+2>PAGE:x=0;y+=h;h=0
    if y+H+2>PAGE:pages.append(np.zeros((PAGE,PAGE,4),np.uint8));x=y=h=0
    pages[-1][y+1:y+1+H,x+1:x+1+W]=im;rects[i]=[len(pages)-1,x+1,y+1,W,H,round(float(ax),1),round(float(ay),1)];x+=W+2;h=max(h,H+2)
  hh=next((q for q in(256,512,1024) if y+h<=q),PAGE) if PAGE==2048 else PAGE
  pages[-1]=pages[-1][:hh];sz=[]
  for f in os.listdir(OUT):
    if f.startswith(name+'_') and f[len(name)+1:-5].isdigit() and f.endswith('.webp'):os.remove(OUT+f)
  for i,p in enumerate(pages):Image.fromarray(p).save(OUT+f'{name}_{i}.webp',lossless=True,quality=80,method=4);sz.append([p.shape[1],p.shape[0]])
  open(OUT+name+'.atlas.json','w').write(json.dumps({'d':d,'pages':sz,'rects':rects,'layout':L},separators=(',',':')));return len(pages)
if __name__=='__main__':
  J=['base','axe','boomerang','fan','fist','gunlance','harp','hero','kusari','scythe','shield','tome','umbrella','whip'];OS=sys.argv[1].split(',') if len(sys.argv)>1 else list(OF)
  with Pool(2) as pl:
    for O in OS:
      for j in J:
        t=time.time();D=json.load(open('/tmp/hd/pose_%s.json'%j));o=pl.map(fr,[(p,O,1) for p in D['fr']],8);nm='hero3'+('' if j=='base' else '_'+j)+('' if O=='base' else '-'+O);print(nm,len(o),atlas(nm,o,D['L'],1.5),round(time.time()-t,1),flush=True)
