import sys;sys.path.insert(0,'/home/claude/work/tools')
from pixport import *
from wp import *
import pickle,os,shutil,glob
U='/home/claude/tower-of-time-killing2/game/public/ui/';N='/home/claude/tower-of-time-killing2/game/public/ui_hd/'
if not os.path.exists(N):shutil.copytree(U,N)
FG=[(.12,.06,.88,1,cv2.GC_PR_FGD),(.3,.2,.68,.98,cv2.GC_FGD)]
BX={'base':(14,0,272,330),'knight':(520,0,790,340),'mage':(1003,0,1372,345),'kimono':(6,520,300,850),'coat':(520,520,800,845),'noble':(1012,520,1280,845)}
def clean(c):
  # 首まわりなどに残った背景(とても明るく無彩色で、輪郭につながる部分)を落とす
  v=c[...,:3].astype(int);br=((v.min(2)>222)&(v.max(2)-v.min(2)<14)).astype(np.uint8);al=c[...,3]>0;n,l,st,_=cv2.connectedComponentsWithStats(br)
  edge=cv2.dilate((~al).astype(np.uint8),np.ones((3,3),np.uint8))>0
  for i in range(1,n):
    q=l==i
    if st[i,4]>25 and (q&edge).any():c[q]=0
  return c
B={k:cut(S1,b,FG) for k,b in BX.items()}
for k in('base','noble','kimono','coat'):B[k]=clean(B[k])
EX=cut(S2,(645,0,905,293),None)
def wpn(k,h):
  s=S();E[k](s);r,_,_=render(s,.18,.12,1.);b=Image.fromarray(r).getbbox();sc=h/max(b[2]-b[0],b[3]-b[1]);r,_,_=render(s,.18,.12,sc);im=Image.fromarray(outline(np.pad(r,((2,2),(2,2),(0,0)))));return im.crop(im.getbbox())
up=lambda i,k:i.resize((i.width*k,i.height*k),0)

RC={'base':(.28,.52,.47,.70),'kimono':(.60,.48,.80,.72),'noble':(.62,.48,.78,.66),'knight':(.54,.47,.68,.58)}
def bust(k,W):
  c=B[k] if k!='ex' else EX
  if k in RC:
    c=c.copy();al=np.argwhere(c[...,3]>0);y0,x0=al.min(0);y1,x1=al.max(0);h,w=y1-y0,x1-x0;a,b,d,e=RC[k];X0,X1,Y0,Y1=int(x0+a*w),int(x0+d*w),int(y0+b*h),int(y0+e*h);q=c[Y0:Y1,X0:X1];v=q[...,:3].astype(int);m=(v.min(2)>150)&(v[...,2]>=v[...,0]-4)
    m=cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8))>0;q[m]=0
  p=pix(c,W,48,1);p=np.array(p.crop(p.getbbox()))
  if k in RC:
    h,w=p.shape[:2];a,b,d,e=RC[k];q=p[int((b-.05)*h):int((e+.05)*h),int((a-.05)*w):int((d+.05)*w)]
    for _ in range(4):
      v=q[...,:3].astype(int);dk=(q[...,3]==0)|((v.max(2)<45));near=cv2.dilate(dk.astype(np.uint8),np.ones((3,3),np.uint8))>0;q[near&(v.min(2)>165)&(v[...,2]>v[...,0]-(50 if k=='noble' else 22))]=0
  if k=='base':
    h,w=p.shape[:2];col=np.argwhere(p[:,w-4,3]>0);y0=col[len(col)//3][0] if len(col) else 0;y0=int(h*.58)
    for y in range(y0,h):tt=min(1,(y-y0)/26);p[y,int(w-3-9*(1-tt)**2):]=0
  p=p*(p[...,3:]>0);o=p[...,3]>0;p=np.pad(p,((1,1),(1,1),(0,0)));o=p[...,3]>0;dl=cv2.dilate(o.astype(np.uint8),np.array([[0,1,0],[1,1,1],[0,1,0]],np.uint8))>0;p[dl&~o]=(22,16,34,255);p=Image.fromarray(p);return p.crop(p.getbbox())
def calm(b,blink=False):
  p=b.load();A_=(255,199,183,255);B_=(253,217,203,255)
  for y in range(81,95):
    for x in range(58,75):
      if x>49+(y-85)*1.05:p[x,y]=A_ if x<63+(y-81)*.35 else B_
  for x in range(60,71):p[x,87 if x<63 or x>68 else 88]=(150,66,72,255)
  p[59,86]=(190,104,100,255);p[71,86]=(190,104,100,255)
  for x in range(63,68):p[x,91]=(240,170,156,255)
  if blink:
    for y in range(70,77):
      for x in range(41,52):p[x,y]=A_
    for x in range(40,52):p[x,[72,73,74,75,75,75,75,75,74,74,73,72][x-40]]=(40,22,40,255);p[x,69]=p[x,68] if x<42 else A_
    for y in range(55,65):
      for x in range(64,81):
        if y>54:p[x,y]=B_
    for x in range(64,80):yy=[60,61,62,63,63,64,64,64,64,64,63,63,62,61,60,59][x-64];p[x,yy]=(40,22,40,255);p[x,yy-1]=(110,60,70,255) if 66<x<77 else p[x,yy-1]
  return b
def paste(C,i,x,y):C.alpha_composite(i,(max(0,x),max(0,y)),(max(0,-x),max(0,-y)))
if __name__=='__main__':
  sv=lambda i,p:(os.makedirs(os.path.dirname(N+p),exist_ok=True),i.save(N+p,lossless=True) if p.endswith('webp') else i.save(N+p))
  WI={k:wpn(k,60) for k in E};WB={k:wpn(k,150) for k in E}
  for k in E:sv(up(WI[k],2),k+'.webp')
  F=pickle.load(open('/tmp/hd/fig.pkl','rb'));sheet=[]
  # 顔: 頭を中心に56ドット四方
  CX={'base':(.56,60,0),'knight':(.52,78,0),'mage':(.52,92,2),'kimono':(.56,78,0),'coat':(.56,82,0),'noble':(.56,74,0),'ex':(.5,60,0)}
  for k,(cx,W,dy) in CX.items():
    b=calm(bust(k,118)) if k=='base' else bust(k,W);S_=108 if k=='base' else 56;f=Image.new('RGBA',(S_,S_));x=int(b.width*cx-S_/2);paste(f,b,-x,1-dy)
    if k=='ex':sv(up(b.crop((max(0,x),0,max(0,x)+56,70)).copy(),3),'portrait_exhero.png');continue
    g=up(f,2);sv(g,f'face_{k}.webp');sheet.append(g)
    if k=='base':
      sv(g,'face_hero.webp');b=bust(k,118);f=Image.new('RGBA',(108,108));paste(f,b,-int(b.width*cx-54),1-dy);a=np.array(f).astype(float);y=np.linspace(0,1,108)[:,None];a[...,0]*=1.0;a[...,1]*=(.86-.18*y);a[...,2]*=(.86-.14*y);a=np.clip(a,0,255).astype(np.uint8);d=Image.fromarray(a)
      for px,py in((56,66),(57,67),(58,68),(59,69),(60,70),(57,66),(58,67),(59,68)):d.putpixel((px,py),(170,30,44,255))
      h=up(d,2);sv(h,'face_hero_hurt.webp');sheet.append(h)
  for k,c in F.items():
    if k=='ex':i=pix(c,118,48,2);sv(i.crop(i.getbbox()),'exhero_full.webp')
    else:
      s=196/c.shape[0]*.0+146/ (np.argwhere(c[...,3]>0)[:,0].ptp() if hasattr(np.ndarray,'ptp') else np.ptp(np.argwhere(c[...,3]>0)[:,0]));i=pix(c,max(20,round(c.shape[1]*s)),44,2);i=i.crop(i.getbbox());sv(i,f'outfit_{k}.webp');sheet.append(i)
  n=0
  for k in BX:
    b=bust(k,118);
    for w in list(E):
      C=Image.new('RGBA',(168,176));v=WB[w];paste(C,v,max(0,int(112-v.width/2)),2);paste(C,b,2,176-b.height+1);i=up(C,2);n+=1;sv(i,f'cut/{k}_{w}.webp')
      if w in('sword','bow','tome') and k in('base','mage','noble','kimono') and len(sheet)<24:sheet.append(i)
      if w=='sword':sv(i,f'cut_{k}.webp');k=='base' and sv(i,'cut_hero.webp')
  T=Image.new('RGBA',(1700,1500),(58,60,84,255));x=y=h=0
  for i in sheet+[Image.open(N+'exhero_full.webp').convert('RGBA'),Image.open(N+'portrait_exhero.png').convert('RGBA')]:
    if x+i.width>1700:x=0;y+=h+4;h=0
    T.alpha_composite(i,(x,y));x+=i.width+4;h=max(h,i.height)
  T.crop((0,0,1700,min(1500,y+h))).save('/tmp/hd/uinew.png');print(n)

  # オープニングの顔の寄り
  c=calm(bust('base',118));z=calm(bust('base',118),True);W,H=c.size;o=np.zeros((512,512,4),np.uint8);o[1:1+H,1:1+W]=np.array(c);o[1:1+H,W+3:W+3+W]=np.array(z);G=N.replace('ui_hd/','sprites_hd/');Image.fromarray(o).save(G+'intro-close_0.webp',lossless=True)
  import json;d=5.2;ax,ay=66,72+39.0*d;json.dump({'d':d,'pages':[[512,512]],'rects':[[0,1,1,W,H,ax,ay],[0,W+3,1,W,H,ax,ay]],'layout':{'close':[0],'close_blink':[1],'close_shout':[0]}},open(G+'intro-close.atlas.json','w'))
  T=Image.new('RGBA',(800,420),(58,60,84,255));T.alpha_composite(up(c,2),(0,0));T.alpha_composite(up(z,2),(260,0));T.alpha_composite(up(Image.open(N+'face_base.webp').convert('RGBA'),2),(520,0));T.save('/tmp/hd/cl.png')
