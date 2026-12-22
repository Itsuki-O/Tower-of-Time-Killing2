import json,base64,sys
sys.path.insert(0,'/home/claude/work/tools')
from outline import outline
from PIL import Image
src,outdir,name=sys.argv[1:4];PAGE=2048
D=json.load(open(src));fr=D['fr'];L=D['L']
items=[]
for i,f in enumerate(fr):
  im=Image.frombytes('RGBA',(f['W'],f['H']),base64.b64decode(f['img']));im=outline(im,w=2)
  a=im.getchannel('A').point(lambda v:255 if v>100 else 0);bb=a.getbbox() or (0,0,1,1)
  im=im.crop(bb);items.append((i,im,f['ox']-bb[0],f['oy']-bb[1]))
order=sorted(items,key=lambda t:-t[1].height)
pages=[];rects=[None]*len(fr);pg=None
def newpage():
  pages.append(Image.new('RGBA',(PAGE,PAGE),(0,0,0,0)));return [0,0,0]
st=newpage()
for i,im,ax,ay in order:
  w,h=im.width+2,im.height+2
  if st[0]+w>PAGE: st=[0,st[1]+st[2],0]
  if st[1]+h>PAGE: st=newpage()
  p=len(pages)-1;pages[p].paste(im,(st[0]+1,st[1]+1))
  rects[i]=[p,st[0]+1,st[1]+1,im.width,im.height,round(ax,1),round(ay,1)]
  st[0]+=w;st[2]=max(st[2],h)
# 最後のページは使った高さで切る
last=pages[-1];used=st[1]+st[2];hh=1
while hh<used:hh*=2
pages[-1]=last.crop((0,0,PAGE,hh))
for k,p in enumerate(pages):p.save(f'{outdir}/{name}_{k}.webp',lossless=True,method=6)
json.dump({'d':2,'pages':[[p.width,p.height] for p in pages],'rects':rects,'layout':L},open(f'{outdir}/{name}.atlas.json','w'),separators=(',',':'))
print(len(pages),[p.size for p in pages])
