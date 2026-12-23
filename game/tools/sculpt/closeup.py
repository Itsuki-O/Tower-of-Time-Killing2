# オープニングの顔の寄り: ゲーム中のキャラと同じ立体から、開いた目・閉じた目・叫びの3枚
from face import *
import json
G='/home/claude/tower-of-time-killing2/game/public/sprites_hd/';sc=4.37;L=[]
for x,k in((None,{}),('close',{}),('shout',{'head':.12})):
  im,ox,oy=fig('base',x,sc,.42,.1,**k);b=im.getbbox();y1=int(oy-30*sc);c=im.crop((b[0],b[1],b[2],y1));L.append((c,ox-b[0],oy-b[1]))
W=sum(c.width+3 for c,_,_ in L)+2;H=max(c.height for c,_,_ in L)+2;P=lambda n:next(q for q in(256,512,1024) if n<=q);o=Image.new('RGBA',(P(W),P(H)));x=1;R=[]
for c,ax,ay in L:o.paste(c,(x,1));R.append([0,x,1,c.width,c.height,round(float(ax),1),round(float(ay),1)]);x+=c.width+3
o.save(G+'intro-close2_0.webp',lossless=True);json.dump({'d':5.2,'pages':[list(o.size)],'rects':R,'layout':{'close':[0],'close_blink':[1],'close_shout':[2]}},open(G+'intro-close2.atlas.json','w'))
m=json.load(open(G+'manifest.json'));m['files']=sorted(set(m['files'])|{'intro-close2.atlas.json','intro-close2_0.webp'});json.dump(m,open(G+'manifest.json','w'),separators=(',',':'))
print(R,o.size);show([c for c,_,_ in L],'/tmp/hd/close.png',2)
