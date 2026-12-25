# オープニング用の主人公: 近くで映しても耐える大きさで、場面ごとのカメラの角度に合わせて一コマずつ描く
from hmove import *
import hmove,hatlas
from PIL import ImageFilter
import sc as sc_
NM=lambda p,**k:dict(p,**k)
base=idle0('none','s')
def PP(a,hy=0.,**k):q=P(base,**k);q['a']=a;q['HY']=hy;return q
def seq(keys,n,a):
  r=KF(base,keys,n)
  for i,q in enumerate(r):
    q['a']=a
  return r
def KY(t,q,hy=0):q=dict(q);q['HY']=hy;return (t,q)
def fixhy(keys,n,a):
  r=KF(base,keys,n);
  for q in r:q['a']=a
  return r
def gaitA(a,n,run):
  r=gait('none','s',n,*((8.6,8.6,8.2,2.7,1.15,9.2,3.6,.32,1) if run else (5.4,3.2,2.0,3.3,.6,3.0,0,.16,.7)))
  for q in r:q['a']=a;q['HY']=.12 if .3<a<2 else 0
  return r
def wind(a,n,Y=3.4,amp=1.,hy=0,x=None,head=0,ln=0,**k):
  r=[]
  for i in range(n):
    t=TAU*i/n;q=PP(a,hy,Y=Y+.25*sin(t),ln=ln+.3*sin(t-.6),fl=amp*(2.2*sin(t-1)+1.1*sin(2*t)),back=amp*(4+2.2*sin(t-1.4)),tf=amp*(1.6*sin(t-1.2)+.9*sin(2*t-.5)),head=head,x=x,h=(.2*sin(t),0),aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),R=(8.6,24.6+.3*sin(t-.7),.6),L=(-8.6,24.6+.3*sin(t-.7),.4),**k);r.append(q)
  return r
G={}
def add(n,ps,ms):G[n]=(ps,ms)
add('walk_s',gaitA(1.30,16,0),66);add('walk_fq',gaitA(.62,16,0),66);add('walk_bq',gaitA(2.45,16,0),66);add('walk_b',gaitA(2.95,16,0),66)
add('run_b',gaitA(3.02,14,1),42);add('run_bq',gaitA(2.5,14,1),42);add('run_s',gaitA(1.35,14,1),42)
# 立ち止まる → 左右を見回す(頭が先、肩が遅れてついてくる) → 眉をひそめる
s0=dict(Y=3.2,aL=(-3.4,3.4,2.4),aR=(3.6,3.4,-2.2))
add('look',fixhy([KY(0,PP(.62,Y=1.6,ln=2.6,aL=(-3.2,3.4,4),aR=(3.4,4.6,-4),back=3,tf=2),.1),KY(1,PP(.62,ln=-1.2,back=-2,tf=-2,**s0),0),KY(1.8,PP(.62,ln=.2,back=1,**s0),0),KY(3,PP(.62,tw=-.25,ln=.6,fl=1.4,tf=1.4,**s0),-.75),KY(4.4,PP(.62,tw=-.34,ln=1.2,head=-.05,fl=.4,**s0),-.95),KY(5.2,PP(.62,tw=-.30,ln=1,head=-.02,cl=True,**s0),-.6),KY(6.4,PP(.62,tw=.24,ln=.8,fl=-2,tf=-2,**s0),.72),KY(8,PP(.62,tw=.34,ln=1.4,head=-.04,x='sad',**s0),.92),KY(9.2,PP(.62,tw=.05,ln=1.4,head=.10,x='sad',fl=.8,**s0),.1),KY(10,PP(.62,ln=1.6,head=.12,x='sad',**s0),.0)],34,.62),92)
# 鳥の羽音に跳ねる → 身を低くして身構える
add('startle',fixhy([KY(0,PP(.62,ln=1.6,head=.1,x='sad',**s0),0),KY(.5,PP(.62,Y=1.2,ln=4,aL=(-3.6,3.4,2),aR=(3.8,3.4,-2),R=(9,27,2),L=(-9,27,2),x='surprise',back=-1),.3),KY(1.2,PP(.62,Y=6.2,ln=-9,h=(0,-2.4),aL=(-3.8,6,0),aR=(4,5,-4.6),R=(12.6,36,4),L=(-12,38,5),back=-5,tf=-4.6,fl=-2,head=-.2,x='surprise'),.5),KY(2,PP(.62,Y=.4,ln=-4,h=(0,-3.2),aL=(-4.4,3.4,2.4),aR=(4.6,3.4,-6.4),R=(9,33,6),L=(-7,37,9),back=5,tf=3,fl=2,head=-.12,x='surprise'),.5),KY(3.4,PP(.62,Y=-.6,ln=3.4,h=(0,-3),aL=(-4.6,3.4,3),aR=(4.8,3.4,-6.4),R=(8.6,31,6),L=(-6,35,9.4),back=1,tf=-1.4,x='surprise',head=-.16),.4),KY(5,PP(.62,Y=.4,ln=2.4,h=(0,-2.4),aL=(-4.4,3.4,3),aR=(4.6,3.4,-5.4),R=(8.8,29,5),L=(-7,32,7),back=1.6,x='grim',head=-.1),.1),KY(6.4,PP(.62,Y=2.4,ln=1,h=(0,-1),aL=(-4,3.4,2.6),aR=(4,3.4,-3.4),R=(9,25,1.6),L=(-9,25,1.6),back=.6,x='grim'),0)],26,.62),62)
# 崖の縁: 踏み抜く → 腕を回してこらえる → 前へつんのめる
ed=dict(aL=(-3,3.4,1),aR=(3.2,3.4,-1))
a=1.36
wm=[]
for i in range(5):
  t=i;sg=1 if i%2 else -1;an=i*1.9;wm.append(KY(1.6+i*.72,PP(a,Y=1.4-.2*i,ln=(-8 if i%2 else 7)+i*.8,h=(0,(-1.6 if i%2 else 1.8)),aL=(-3,3.4+(2.4 if i%2 else 0),2.6),aR=(3.2,3.4,-.6),R=(10,34+11*cos(an),11*sin(an)),L=(-10,34+11*cos(an+2.4),11*sin(an+2.4)),back=5*sg,tf=4.5*sg,fl=2*sg,head=.12*sg,x='surprise'),.1))
add('teeter',fixhy([KY(0,PP(a,Y=2.6,ln=2,aL=(-3,3.4,4.6),aR=(3,4.2,-4.6),back=3,tf=1),.1),KY(.6,PP(a,Y=2.6,ln=2.4,aL=(-3,3.4,3),aR=(3,3.4,-2),back=2),.1),KY(1.1,PP(a,Y=.2,ln=9,h=(0,1.4),aL=(-3,-1.6,5.4),aR=(3,3.4,-2),R=(9,31,9),L=(-9,31,9),back=6,tf=4,x='surprise'),.1)]+wm+[KY(5.4,PP(a,Y=-1,ln=16,h=(0,4),aL=(-3,1,-1),aR=(3.2,4,-4),R=(10,40,14),L=(-10,42,13),back=9,tf=6,x='surprise',root=[0,0,0,.35,0,0]),.1),KY(6.2,PP(a,Y=0,ln=14,h=(0,3),aL=(-3,6,-6),aR=(3.2,9,-9),R=(8,46,16),L=(-8,48,15),back=6,tf=7,x='surprise',root=pv(1.25,19,10,(0,24,4)),cl=True),.1)],38,a),66)
# 転がる(1回転ぶん。くり返して使う)・最後に投げ出される
tk=lambda ang,k:NM(PP(a,Y=-9,ln=19,h=(0,-3),aL=(-3.4-k,9+2*k,9+k),aR=(3+k,8,7.6-k),R=(6+2*k,16+k*3,13),L=(-6-2*k,15,12+k),back=1,fl=1,tf=2*sin(ang),head=.45,cl=True),root=pv(ang,13.5+1.6*sin(ang*2),0,(0,21,7)),capeV=[2*sin(ang),-12-5*k,-9-4*k])
add('roll',[tk(.3+TAU*i/14,.5+.5*sin(TAU*i/7)) for i in range(14)],38)
li=lambda y,rz,c,**k:NM(PP(a,Y=3,ln=0,aL=(-4.6,5.5+k.get('u',0),1.5),aR=(4.4,3.8,k.get('b',-.5)),R=(k.get('rx',14),30+k.get('ry',0),c),L=(-13,k.get('ly',38),k.get('lz',-2)),back=.4,fl=2,tf=k.get('t',-1),head=k.get('h',-.1),cl=k.get('cl',True),x=k.get('x')),root=pv(-1.5+rz,y+1.4,0,(0,24,0)),capeV=[0,-24,-1.4],HY=k.get('hy',.3))
add('land',fixhy([(0,tk(-.9,.8)),(1,li(9,.32,8,t=5,u=5)),(2,li(3.9,-.02,-1,t=-3)),(2.6,li(5.2,.06,3,t=2,u=2)),(3.4,li(3.8,0,-2)),(4,li(3.8,0,-2))],12,a),60)
# 目覚め: 指が動く → 額に手 → ひじ → 上体 → 片ひざ → 立つ → ほこりを払って息をつく
# (からだを起こす姿勢は、手と足を「地面の上の場所」で決める。腕と脚が体より先に伸びないように、腰と肩の高さから合わせる)
def GP(rt,R=None,L=None,aL=None,aR=None,hipw=None,rest=None,**k):
  """rt: からだ全体の傾き(ang, 腰の高さ, 腰の前後)。R,L,aL,aR は地面から見た場所"""
  ang,hy,hz=rt;root=pv(ang,hy,hz,(0,20,0));M_=RR(root);o=V(*root[:3]);inv=lambda q:[float(x) for x in M_.T@(V(*q)-o)]
  d=dict(Y=-2,ln=0,h=(0,0));d.update(k)
  for n,q in(('R',R),('L',L),('aL',aL),('aR',aR)):
    if q is not None:d[n]=inv(q)
  return dict(NM(PP(a,**d),root=root),HY=0)
lie_=lambda c=0,**k:NM(li(3.8,0,-3.2,rx=8.6,ry=-8.6+c,**k))
wk=[(0,lie_()),(1.1,lie_()),(1.4,lie_(1.2)),(1.7,lie_()),(2.3,lie_(cl=False,x='sad',h=-.06)),(2.7,lie_(cl=True,x='sad')),
 (4.0,li(4,.05,7.4,rx=2.6,ry=19,cl=True,x='sad',h=.02)),(5.2,li(4,.05,7.2,rx=2.4,ry=19,cl=False,x='sad',h=.04)),
 # ひじをついて、肩を浮かせる
 (6.4,GP((-1.12,5.6,0),R=(9.4,2.2,-13),L=(-7,13,-9),aL=(-4,3.4,20),aR=(4.2,3.4,16),x='grim',head=.24,back=1,tf=-1,pole=(0,1,.2))),
 # 手で地面を押して、上体が起きる(腰は地面についたまま)
 (7.6,GP((-.62,5.0,0),R=(9.4,2.0,-14),L=(-8,12,3),aL=(-4.2,3.4,18.5),aR=(4.4,3.4,14.5),x='grim',head=.18,back=2,tf=-1.4,pole=(0,1,.2))),
 # 座って、頭に手をやる
 (9.0,GP((-.10,5.0,0),R=(9.6,3.2,-4),L=(-6,33,9.4),aL=(-4.4,3.4,16.5),aR=(4.6,3.4,13),ln=5,x='sad',cl=True,head=.2,back=1.4,tf=1.2,pole=(0,1,.2))),
 (10.4,GP((-.06,5.0,0),R=(9.6,3.2,-3.6),L=(-5.6,32.6,9.6),aL=(-4.4,3.4,16.5),aR=(4.6,3.4,13),ln=6,x='sad',head=.22,back=1.2,tf=-.6,pole=(0,1,.2))),
 # 足を引き寄せて、片ひざ立ちへ。手はひざに置く
 (11.6,PP(a,Y=-12.4,ln=13,h=(0,-3),aL=(-4,3.4,8.4),aR=(4.2,3.2,1),R=(6.6,15,11),L=(-6,18,12),back=1.6,tf=1.4,head=.2,pole=(0,.7,1),x='grim')),
 (12.8,PP(a,Y=-9.6,ln=11,h=(0,-2),aL=(-4,3.4,6.6),aR=(4,3.2,-8.6),R=(5.6,17,9),L=(-5.6,18.6,10),back=1.5,head=.18,pole=(0,.1,1),x='grim')),
 (13.6,PP(a,Y=-9.2,ln=10.4,h=(0,-2),aL=(-4,3.4,6.6),aR=(4,3.2,-8.6),R=(5.6,17,9),L=(-5.6,18.8,10),back=1.8,head=.16,pole=(0,.1,1),x='grim')),
 # ひざを押して立ち上がる
 (14.8,PP(a,Y=-3.4,ln=13,h=(0,1.2),aL=(-3.8,3.4,5.6),aR=(4,3.4,-4.6),R=(6,20,9),L=(-5.6,20,9.4),back=4.4,tf=2.6,head=.18,x='grim')),
 (16,PP(a,Y=3.6,ln=-1.4,aL=(-3.5,3.4,1.6),aR=(3.6,3.4,-1.4),R=(8.8,25,-.6),L=(-8.8,25,-.6),back=-1.4,tf=-2,head=-.03)),
 (17.2,PP(a,Y=2.9,ln=2.4,aL=(-3.6,3.4,1.4),aR=(3.6,3.4,-1.4),R=(8.2,24.4,1.6),L=(-8.2,24.4,1.6),back=1,tf=1,head=.11,cl=True)),(18.2,PP(a,Y=3.4,ln=.4,aL=(-3.6,3.4,1.4),aR=(3.6,3.4,-1.4),back=.6))]
def shz(q,y,z=0):return V(0,y+q['Y'],z+q['ln']*(y-20)/22)
def KFW(keys,n,a):
  """手・足・マントの先を「地面から見た場所」で補間する。手や足が地面をすべったり、マントが地面へ刺さったりしない"""
  r=fixhy(keys,n,a);W=[]
  def rt(q):
    t=q.get('root');return (RR(t),V(*t[:3])) if t else (np.eye(3),V(0,0,0))
  for t,q in keys:
    M_,o=rt(q);sh=M_@shz(q,35.6,-2.9)+o;c=q.get('cw')
    cw=V(0,*c) if c else sh+V(0,9+q['back']*.7-35.6,-5-q['back']*1.15)
    W.append((t,[M_@V(*x)+o for x in(q['R'],q['L'],*q['ank'])]+[cw]))
  for i,q in enumerate(r):
    t=i/(n-1)*keys[-1][0];j=0
    while j<len(W)-2 and t>W[j+1][0]:j+=1
    k=ss((t-W[j][0])/(W[j+1][0]-W[j][0]));M_,o=rt(q);w=[M_.T@(x*(1-k)+y*k-o) for x,y in zip(W[j][1],W[j+1][1])]
    q['R'],q['L']=map(lambda v:[float(x) for x in v],w[:2]);q['ank']=[[float(x) for x in v] for v in w[2:4]];q['capeV']=[float(x) for x in w[4]-shz(q,35.6,-2.9)];q['capeS']=1.
  return r
for _t,_q in wk:
  _q['cw']=(3.,3.) if _t<5.9 else (2.6,-9) if _t<6.6 else (2.6,-15) if _t<8 else (2.6,-16) if _t<11 else (3.2,-15) if _t<12 else (3.4,-15) if _t<14 else (6,-13) if _t<15 else None
add('wake',KFW(wk,60,a),103)
# 光に気づいて振り向く → 息をのむ
aw=[]
b=[KY(0,PP(1.3,Y=3.2,head=.1,**{k:v for k,v in s0.items() if k!='Y'}),0),KY(1,PP(1.3,Y=2.8,ln=1,tw=-.3,head=.02,x='surprise',aL=(-3.4,3.4,2),aR=(3.6,3.4,-2)),-.5),KY(2.4,PP(.7,Y=2.2,ln=1.4,tw=-.4,aL=(-3.4,4.4,2),aR=(3.6,3.4,-2),fl=-3,back=2.4,tf=-3,x='surprise'),-.3),KY(3.6,PP(.5,Y=3.6,ln=-2.6,h=(0,-1),aL=(-3.8,3.4,1),aR=(3.8,3.4,-2.6),R=(9.6,26,2),L=(-9.6,26,2),fl=2,back=-1,tf=2.4,head=-.16,x='surprise'),0),KY(5.4,PP(.5,Y=3.2,ln=-1.6,h=(0,-.8),aL=(-3.8,3.4,1),aR=(3.8,3.4,-2.6),R=(9,25.4,2),L=(-9,25.4,2),fl=.6,back=1.4,tf=-.6,head=-.20,x='surprise'),0)]
r=KF(base,b,20)
for i,q in enumerate(r):q['a']=float(np.interp(i/19*5.4,[0,1,2.4,3.6,5.4],[1.3,1.3,.8,.5,.5]))
add('awe',r,78)
add('awe_w',wind(.5,12,Y=3.2,amp=.9,head=-.2,ln=-1.6,x='surprise'),96)
# 駆け足から、だんだん歩みをゆるめて立ち止まり、見上げる(背中)
r=KF(base,[(0,PP(3.02,Y=2,ln=5,aL=(-3,3.4,5),aR=(3,6,-6),R=(8,28,-4),L=(-8,28,5),back=7,tf=3)),(1,PP(3.02,Y=1.2,ln=-3,h=(0,-1.6),aL=(-3.4,3.4,5.4),aR=(3.4,3.4,-1.4),R=(10,30,2),L=(-10,30,2),back=-2,tf=-4)),(2.2,PP(3.02,Y=3,ln=1,aL=(-3.5,3.4,2),aR=(3.6,3.4,-1.4),back=2,tf=1.4)),(4,PP(3.02,Y=3.4,ln=-2.2,aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),back=3,tf=-1,head=-.22)),(5.4,PP(3.02,Y=3.4,ln=-3,aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),back=4,tf=.4,head=-.3))],22)
for q in r:q['a']=3.02
add('halt_b',r,72)
# 歩きから、そのまま足をそろえて立ち止まり、ゆっくり見上げる(背中)
w0=gaitA(2.95,16,0)[0]
r=KF(base,[(0,w0),(1.2,PP(2.95,Y=2.4,ln=1.6,aL=(-3.3,3.4,2.6),aR=(3.4,3.4,-1.8),back=2.4,tf=1.2)),(2.4,PP(2.95,Y=3.2,ln=.4,aL=(-3.5,3.4,1.5),aR=(3.6,3.4,-1.3),back=1.6,tf=.4)),(4.4,PP(2.95,Y=3.4,ln=-1.4,aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),back=2.6,tf=-.6,head=-.18)),(6.4,PP(2.95,Y=3.4,ln=-3,aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),back=4,tf=.4,head=-.3))],26)
for q in r:q['a']=2.95;q['HY']=0
add('stop_b',r,78)
add('wind_b',wind(3.02,16,amp=1.35,head=-.3,ln=-3),92);add('wind_fq',wind(.45,16,amp=1.2,x=None,head=-.05),92)
# こぶしを握って前を向く
add('resolve',fixhy([KY(0,PP(.45,ln=-1.4,head=-.16,x='surprise',**s0),0),KY(1.2,PP(.45,head=.08,cl=True,**s0),0),KY(2.4,PP(.45,ln=1,R=(6.4,33,8),head=.02,x='grim',**s0),0),KY(3.2,PP(.45,Y=3.0,ln=1.6,R=(6.0,34.4,8.4),head=.0,x='smile',fl=2,back=4,aL=(-3.8,3.4,2.4),aR=(3.8,3.4,-2.2)),0),KY(4.6,PP(.45,Y=3.3,ln=1,R=(6.0,34,8.2),x='smile',fl=-1.4,back=5,tf=1.5,aL=(-3.8,3.4,2.4),aR=(3.8,3.4,-2.2)),0)],22,.45),80)
def close(x,n,hy=0,head=0,amp=1.,a=.42,**k):
  # 顔の大写し: 頭と肩は動かさず、髪と襟巻きだけが風に揺れる(目や口が動いて見えないように)
  r=wind(a,n,amp=amp,x=x,head=head,hy=hy,**k)
  for q in r:q.update(Y=3.4,ln=0.,h=(0,0),aL=(-3.5,3.4,1.4),aR=(3.6,3.4,-1.3),R=(8.6,24.6,.6),L=(-8.6,24.6,.4))
  return r
C={}
C['c_look']=([*close('sad',12,hy=.1,amp=.55)],110);C['c_blink']=([dict(q,blink=True) for q in close('sad',2,hy=.1,amp=.55)],90);C['c_wide']=(close('surprise',12,hy=.05,amp=.8,head=-.05),100);C['c_awe']=(close('surprise',12,hy=-.05,amp=1.2,head=-.18),100);C['c_smile']=(close('smile',12,amp=1.3,head=-.04),96);C['c_grim']=(close('grim',12,amp=.7,hy=.08),100)
for _v in C.values():
  for _q in _v[0]:_q['el']=.06
K_=1.6;KC=2.0
import dotface
def stl(nm):dotface.SNAP[0]=True;sc_.INTO[0]=True;head2.SMALL[0]=False;sc_.EDGE[0]=.6
def f1(q):p,ups=q;return fr5((p,'base',ups))
if __name__=='__main__':
  if sys.argv[1]=='view':
    N=sys.argv[2].split(',');stl('pv_hero4')
    with Pool(2) as pl:im=[pl.map(fr5,[(q,'base',1.) for q in (G.get(n) or C[n])[0]]) for n in N]
    W,H=112,120;CC=26;rows=sum(-(-len(x)//CC) for x in im);o=Image.new('RGB',(W*CC,H*rows),(70,96,84));y=0
    for x in im:
      for i,(m,ax,ay) in enumerate(x):q=Image.fromarray(m);o.paste(q,(int(i%CC*W+W/2-ax),int((y+i//CC)*H+H-22-ay)),q)
      y+=-(-len(x)//CC)
    o.save('/tmp/qa/pvh.png');print(o.size)
  else:
    for nm,D,ups in(('pv_hero4',G,K_),('pv_close3',C,KC)):
      if len(sys.argv)>2 and sys.argv[2]!=nm:continue
      F,L,M=[],{},{}
      for n,(ps,ms) in D.items():L[n]=list(range(len(F),len(F)+len(ps)));M[n]=ms;F+=ps
      t=time.time();stl(nm)
      with Pool(2) as pl:o=pl.map(fr5,[(q,'base',ups) for q in F],4)
      if nm=='pv_close3':  # (版2: 新しい顔と髪)
         # 胸から上だけ残す
        o=[(r[:int(ay-26*1.5*ups*.44)],ax,ay) for r,ax,ay in o]
      n=hatlas.atlas(nm,o,L,1.5*ups);j=json.load(open(hatlas.OUT+nm+'.atlas.json'));j['ms']=M;open(hatlas.OUT+nm+'.atlas.json','w').write(json.dumps(j,separators=(',',':')));print(nm,len(o),n,round(time.time()-t),flush=True)
