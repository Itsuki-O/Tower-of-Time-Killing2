import numpy as np
from PIL import Image
def outline(im,w=2,k=0.32,tint=(18,12,30)):
  a=np.asarray(im.convert('RGBA')).astype(np.int32);A=a[...,3]>100
  out=a.copy();cur=A.copy();col=a[...,:3].copy()
  for it in range(w):
    nb=np.zeros_like(cur);acc=np.zeros(col.shape,np.int32);cnt=np.zeros(cur.shape,np.int32)
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
      s=np.roll(np.roll(cur,dy,0),dx,1);c=np.roll(np.roll(col,dy,0),dx,1)
      acc+=c*s[...,None];cnt+=s
    edge=(~cur)&(cnt>0)
    avg=acc//np.maximum(cnt,1)[...,None]
    oc=(avg*k+np.array(tint)*(1-k)).astype(np.int32)
    out[edge,:3]=oc[edge];out[edge,3]=255;col[edge]=avg[edge];cur=cur|edge
  return Image.fromarray(out.astype(np.uint8),'RGBA')
if __name__=='__main__':
  import sys;outline(Image.open(sys.argv[1])).save(sys.argv[2])
