# 会話の立ち絵: ゲームと同じ立体から、近くで見た大きな上半身を、表情ごとに作る
# 表情: n ふつう / b まばたき / t 話す / s ほほえむ / st 笑って話す / g 真剣 / gt 真剣に話す / d 悲しい / dt / u 驚く
import os,sys,json
from hero import *
import rigs
from rigs import Pose
D=json.load(open('/tmp/hd/pose_base.json'));P0=D['fr'][D['L']['sword|idle_f'][0]]
SC=2.6;UP=2;import sc as sc_;head2.SMALL[0]=False;sc_.EDGE[0]=.5
HX={'n':None,'b':'close','t':'talk','s':'smile','st':'smilet','g':'grim','gt':'grimt','d':'sad','dt':'sadt','u':'surprise'}
RX={'n':{},'b':{'closed':True},'t':{'m':'t'},'s':{'m':'smile'},'st':{'m':'grin'},'g':{'brow':.8,'eye':.8,'m':'flat'},'gt':{'brow':.8,'eye':.8,'m':'t'},'d':{'brow':-.8,'by':.2,'m':'frown'},'dt':{'brow':-.8,'by':.2,'m':'t'},'u':{'eye':1.3,'by':.7,'m':'o'}}
def job(a):
  who,e=a;s=S()
  if who=='hero':
    p=dict(P0);p.update(x=HX[e],ty='ap',ap=True);build(s,p,'base');r,ox,oy=render(s,.42,.12,SC,tones=5)
  else:
    X=dict(RX[e])
    if who=='guide':
      if e in('u','g','gt'):X['closed']=False
      if e=='n':X['m']='flat'
    else:
      if e=='n':X['m']='flat'
    rigs.X.clear();rigs.X.update(X)
    if who=='guide':import pets;pets.GX[0]=HX[e];pets.guide(s,Pose('idle',0));yaw=.38
    else:
      import e6;P_=Pose('idle',0);yaw=.4
      if who=='exhood':P_.hood=1.
      e6.aster(s,P_,HX[e])
    r,ox,oy=render(s,yaw,.14,SC,tones=5)
  r=outline(np.pad(r,((2,2),(2,2),(0,0))));return who,e,Image.fromarray(r),ox+2,oy+2
if __name__=='__main__':
  from multiprocessing import Pool
  N='/home/claude/tower-of-time-killing2/game/public/ui_px2/bust/';os.makedirs(N,exist_ok=True);out={}
  who=sys.argv[1:] or ['hero','guide','exhero','exhood']
  with Pool(2) as pl:
    for w,e,im,ox,oy in pl.imap(job,[(w,e) for w in who for e in HX]):out.setdefault(w,{})[e]=(im,ox,oy)
  for w,E in out.items():
    x0=min(im.getbbox()[0]-ox for im,ox,oy in E.values());x1=max(im.getbbox()[2]-ox for im,ox,oy in E.values());y0=min(im.getbbox()[1]-oy for im,ox,oy in E.values());x0,x1,y0=int(x0),int(x1),int(y0);h=int((x1-x0)*1.18) if w!='hero' else int((x1-x0)*1.35)
    h=min(h,int(-y0+4))
    for e,(im,ox,oy) in E.items():
      f=Image.new('RGBA',(x1-x0,h));f.paste(im,(int(-ox-x0),int(-oy-y0)));f=f.resize((f.width*UP,f.height*UP),0);f.save(N+f'{w}_{e}.webp',lossless=True)
    print(w,(x1-x0,h),sum(os.path.getsize(N+f'{w}_{e}.webp') for e in E)//1024,'KB')
