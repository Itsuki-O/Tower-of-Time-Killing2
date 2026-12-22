import numpy as np
from PIL import Image
src='/home/claude/work/t2assets/field_2_'
col=np.asarray(Image.open(src+'fl_col.png').convert('RGB')).astype(np.float32)
nor=np.asarray(Image.open(src+'fl_nor.png').convert('RGB')).astype(np.float32)
H,W=col.shape[:2]
# 暖色寄りの石畳に
lum=col.mean(2,keepdims=True)
col=col*0.55+lum*0.45
col=col*np.array([1.12,1.0,0.86])*1.08
yy,xx=np.mgrid[0:H,0:W]
X=xx/32-32; Z=yy/32-22
rng=np.random.default_rng(3)
noise=rng.random((H,W)).astype(np.float32)
def n2(s):
  a=rng.random((H//s+2,W//s+2)).astype(np.float32);return np.asarray(Image.fromarray((a*255).astype(np.uint8)).resize((W+2*s,H+2*s),Image.BICUBIC))[s:s+H,s:s+W]/255.
fab=n2(4)*0.5+n2(16)*0.5
# じゅうたん
cx0,cx1,cz0,cz1=-2.3,2.3,-13.5,9.5
inC=(X>cx0)&(X<cx1)&(Z>cz0)&(Z<cz1)
dE=np.minimum(np.minimum(X-cx0,cx1-X),np.minimum(Z-cz0,cz1-Z))
red=np.array([118,22,34],np.float32);red2=np.array([150,34,46],np.float32);gold=np.array([214,164,70],np.float32);dg=np.array([120,80,30],np.float32)
c=red[None,None,:]*(0.85+0.3*fab[...,None])
# ひし形の柄
u=np.abs(((Z-cz0)%2.0)-1.0)+np.abs(X)*1.0
dia=(np.abs(u-0.75)<0.07)
c=np.where(dia[...,None],red2*(0.9+0.2*fab[...,None]),c)
cen=(u<0.22);c=np.where(cen[...,None],gold*0.85,c)
bor=(dE<0.32)&(dE>0.12);c=np.where(bor[...,None],gold*(0.9+0.2*fab[...,None]),c)
edge=(dE<0.12);c=np.where(edge[...,None],dg,c)
inner=(np.abs(dE-0.42)<0.03);c=np.where(inner[...,None],gold*0.8,c)
col=np.where(inC[...,None],c,col)
# じゅうたんの影(縁)
sh=(~inC)&(dE>-0.18)&(np.abs(X)<2.5);col=np.where(sh[...,None],col*0.72,col)
nC=np.zeros_like(nor);nC[...]=[128,128,255]
nC[...,0]+=((fab-0.5)*30);nC[...,1]+=((n2(3)-0.5)*30)
nor=np.where(inC[...,None],nC,nor)
# 中央のモザイク円(拠点の紋章)
mx,mz=0,-1.5;r=np.hypot(X-mx,Z-mz);a=np.arctan2(Z-mz,X-mx)
ring=(r<3.4)&(r>2.9);col=np.where(ring[...,None],gold*(0.8+0.3*fab[...,None]),col)
ring2=(r<2.9)&(r>2.6);col=np.where(ring2[...,None],np.array([40,70,92])*(0.8+0.4*fab[...,None]),col)
spk=(r<2.6)&(r>0.8)&(np.abs(((a*8/np.pi)%2)-1)<0.18);col=np.where(spk[...,None],gold*0.75,col)
cc=(r<0.8);col=np.where(cc[...,None],np.array([70,40,110])*(0.8+0.4*fab[...,None]),col)
cc2=(np.abs(r-0.8)<0.08);col=np.where(cc2[...,None],gold,col)
mm=(r<3.4)&~inC
nor=np.where(((np.abs(r-3.4)<0.06)|(np.abs(r-2.6)<0.05))[...,None],np.array([128,128,200]),nor)
col=np.clip(col,0,255).astype(np.uint8);nor=np.clip(nor,0,255).astype(np.uint8)
out='/home/claude/tower-of-time-killing2/game/public/field/'
Image.fromarray(col).save(out+'lobby_fl_col.webp',quality=92,method=6)
Image.fromarray(nor).save(out+'lobby_fl_nor.webp',quality=92,method=6)
wc=np.asarray(Image.open('/home/claude/work/t2assets/field_7_wl_col.png').convert('RGB')).astype(np.float32)
wl=wc.mean(2,keepdims=True);wc=(wc*0.7+wl*0.3)*np.array([1.05,0.97,0.88])
Image.fromarray(np.clip(wc,0,255).astype(np.uint8)).save(out+'lobby_wl_col.webp',quality=92,method=6)
Image.open('/home/claude/work/t2assets/field_7_wl_nor.png').convert('RGB').save(out+'lobby_wl_nor.webp',quality=92,method=6)
Image.fromarray(col).crop((640,256,1408,1024)).resize((384,384)).save('/tmp/lobbyfl.png')
