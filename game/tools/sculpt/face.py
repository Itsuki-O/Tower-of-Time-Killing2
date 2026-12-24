# 顔のアイコン: ゲームの中のキャラと同じ立体から、近くで見たドット絵を作る(写真や画風の違う絵は使わない)
from hero import *
import sc as sc_;head2.SMALL[0]=False;sc_.EDGE[0]=.5  # 寄りの絵: まつげ・瞳の中・毛すじまで描く
D=json.load(open('/tmp/hd/pose_base.json'));P0=D['fr'][D['L']['sword|idle_f'][0]]
def fig(O,x=None,sc=3.0,yaw=.42,elev=.12,**k):
  p=dict(P0);p.update(x=x,ty='ap',ap=True,**k);s=S();build(s,p,O);r,ox,oy=render(s,yaw,elev,sc,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));return Image.fromarray(r),ox+2,oy+2
def head(O,n=72,sc=3.0,dy=0,x=None,**k):
  im,ox,oy=fig(O,x,sc,**k);cy=oy-(50.4+dy)*sc;f=Image.new('RGBA',(n,n));f.paste(im,(int(n/2-ox),int(n*.5-cy)));return f
def bustw(O,w):
  J=w if w in('axe','boomerang','fan','fist','gunlance','harp','hero','kusari','scythe','shield','tome','umbrella','whip') else 'base';E=D if J=='base' else json.load(open('/tmp/hd/pose_%s.json'%J));p=dict(E['fr'][E['L'][w+'|idle_f'][0]])
  s=S();build(s,p,O);sc=3.0;r,ox,oy=render(s,.42,.12,sc,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));im=Image.fromarray(r);f=Image.new('RGBA',(168,176));f.paste(im,(int(70-ox-2),int(74-(oy+2-50.4*sc))));return f
def full(O):
  p=dict(P0);s=S();build(s,p,O);r,_,_=render(s,.42,.16,2.0,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));i=Image.fromarray(r);return i.crop(i.getbbox())
def job(a):
  k,O,w=a;up=lambda i,n:i.resize((i.width*n,i.height*n),0)
  if k=='f':
    f=head(O,72,2.6 if O!='mage' else 2.3,dy=1.2 if O!='mage' else 4.5);return [('face_%s.webp'%O,up(f,3))]+([('face_hero.webp',up(f,3))] if O=='base' else [])
  if k=='h':
    f=head('base',72,2.6,1.2,x='shout',head=.35,ln=-3);a=np.array(f).astype(float);sk=(a[...,3]>0);a[sk,1]*=.84;a[sk,2]*=.86;f=Image.fromarray(a.clip(0,255).astype(np.uint8));return [('face_hero_hurt.webp',up(f,3))]
  if k=='o':return [('outfit_%s.webp'%O,up(full(O),3))]
  if k=='c':return [('cut/%s_%s.webp'%(O,w),up(bustw(O,w),3))]+([('cut_%s.webp'%O,up(bustw(O,w),3))] if w=='sword' else [])
if __name__=='__main__':
  from multiprocessing import Pool
  import pets,e6
  N='/home/claude/tower-of-time-killing2/game/public/ui_px2/';os.makedirs(N+'cut',exist_ok=True)
  W='sword,dagger,spear,bow,gadget,hammer,staff,brush,axe,boomerang,fan,fist,gunlance,harp,hero,kusari,scythe,shield,tome,umbrella,whip'.split(',')
  J=[('f',O,0) for O in OF]+[('h',0,0)]+[('o',O,0) for O in OF]+[('c',O,w) for O in OF for w in W]
  with Pool(2) as pl:
    for r in pl.imap_unordered(job,J,4):
      for n,i in r:i.save(N+n,lossless=True)
  up=lambda i,n:i.resize((i.width*n,i.height*n),0)
  def crop(a,n,cx,top):f=Image.new('RGBA',(n,n));f.paste(a,(int(n/2-cx*a.width),int(top)));return f
  from rigs import Pose
  a=Image.fromarray(pets.shot(pets.guide,Pose('idle',0),2.6,.35)[0]);up(crop(a,72,.55,3),3).save(N+'face_guide.webp',lossless=True);a=Image.fromarray(pets.shot(pets.guide,Pose('idle',0),3.15,.35)[0]);up(a,4).save(N+'guide.webp',lossless=True)
  s=S();e6.aster(s,Pose('idle',0),'smile');r,ox,oy=render(s,.42,.14,2.6,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));im=Image.fromarray(r);c=Image.new('RGBA',(72,72));c.paste(im,(int(37-ox-2),int(33-(oy+2-49*2.6))));up(c,3).save(N+'portrait_exhero.png')
  for k,f in pets.E.items():
    a=Image.fromarray(pets.shot(f,Pose('idle',0),1.6,.3)[0]);q=max(a.size);sc=1.6*66/q;a=Image.fromarray(pets.shot(f,Pose('idle',0),sc,.3)[0]);c=Image.new('RGBA',(72,72));c.paste(a,((72-a.width)//2,71-a.height));up(c,3).save(N+f'face_pet_{k}.webp',lossless=True)
  o=[Image.open(N+x).convert('RGBA') for x in ['face_%s.webp'%O for O in OF]+['face_hero_hurt.webp','face_guide.webp','portrait_exhero.png']+['face_pet_%s.webp'%k for k in pets.E]+['cut/%s_%s.webp'%q for q in(('base','sword'),('base','bow'),('mage','staff'),('noble','gunlance'),('kimono','fan'),('coat','fist'),('knight','shield'))]+['outfit_%s.webp'%O for O in OF]]
  show(o,'/tmp/hd/face.png',1,cols=9)
