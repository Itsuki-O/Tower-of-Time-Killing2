import json,sys
from PIL import Image
# usage: install_sprite.py composeDir srcKey dstName layout.json gameSpritesDir
cd,sk,dn,lay,gd=sys.argv[1:6]
m=json.load(open(cd+'/meta.json'))[sk];im=Image.open(cd+'/'+sk+'.png').convert('RGBA')
L=json.load(open(lay)) if lay!='-' else None
d=m['d'];cw,ch,cols=m['cw']*d,m['ch']*d,m['cols']
frames=[]
if L:
  for k,v in L.items():
    if k.startswith('idle') or k.startswith('walk'):frames+=v
else: frames=[f for a in ('idle','walk') for f,_ in m['anims'].get(a,[])]
low=0;a=im.getchannel('A')
for f in frames:
  x,y=(f%cols)*cw,(f//cols)*ch;c=a.crop((x,y,x+cw,y+ch)).point(lambda v:255 if v>127 else 0);bb=c.getbbox()
  if bb:low=max(low,bb[3])
m['ground']=low/d
if L:m['layout']=L
mm=json.load(open(gd+'/meta.json'));mm[dn]=m;json.dump(mm,open(gd+'/meta.json','w'))
im.save(gd+'/'+dn+'.webp',lossless=True,quality=100,method=6);print(dn,m['cw'],m['ch'],m['ground'],m['cols'],m['rows'])
