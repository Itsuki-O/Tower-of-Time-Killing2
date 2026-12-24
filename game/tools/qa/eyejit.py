import json,numpy as np
from PIL import Image
D='/home/claude/tower-of-time-killing2/game/public/sprites_hd/'
for nm in ('pv_close2','pv_close3','pv_hero2','pv_hero3'):
  j=json.load(open(D+nm+'.atlas.json'));im=[np.array(Image.open(D+nm+f'_{i}.webp').convert('RGBA')).astype(int) for i in range(len(j['pages']))]
  for a in ('c_look','c_wide','c_awe','c_smile','look','awe_w','resolve'):
    if a not in j['layout']:continue
    P=[]
    for c in j['layout'][a]:
      pg,x,y,w,h,ax,ay=j['rects'][c];q=im[pg][y:y+h,x:x+w];r,g,b,al=[q[...,k] for k in range(4)];m=(al>200)&(b>190)&(g>95)&(g<215)&(b-r>70)&(np.arange(h)[:,None]<h*.75)
      m[:int(h*.22)]=False;ys,xs=np.nonzero(m)
      if len(xs)<4:continue
      cx=np.median(xs);L=xs[xs<cx].mean() if (xs<cx).any() else cx;R=xs[xs>=cx].mean();P.append((L-ax,R-ax,ys.mean()-ay))
    P=np.array(P);print(nm,a,len(P),'コマ間の動き(px) 左%.2f 右%.2f 上下%.2f / 目の間隔のぶれ %.2f'%(*np.abs(np.diff(P,axis=0)).mean(0),(P[:,1]-P[:,0]).std()))
