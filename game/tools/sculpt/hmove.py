# 主人公の動きを全部、姿勢から新しく組む(待機・構え・歩き・走り・踏み出し・停止・振り向き・攻撃・回避・跳び・被弾・吹き飛び・倒れ・起き上がり・勝利・詠唱・驚き)
# 体重移動 → 予備動作 → 本動作 → 行きすぎ → 戻り。布と髪は、体の速さから少し遅れてついてくる
import sys,json,copy,time
from hero import *
from multiprocessing import Pool
TAU=2*pi
WS='sword,dagger,spear,bow,gadget,hammer,staff,brush,axe,boomerang,fan,fist,gunlance,harp,hero,kusari,scythe,shield,tome,umbrella,whip'.split(',')
B0=json.load(open('/tmp/hd/pose_base.json'));_c={}
def src(w):
  if w+'|idle_f' in B0['L']:return B0
  if w not in _c:_c[w]=json.load(open('/tmp/hd/pose_%s.json'%w))
  return _c[w]
V=lambda *a:np.array(a,float)
def ss(k):k=max(0,min(1,k));return k*k*(3-2*k)
def nzz(v):v=V(*v);return v/(np.linalg.norm(v)+1e-9)
POLE={'spear','staff','gunlance','scythe','umbrella','brush'};HEAVY={'hammer','axe'};TWO={'dagger','bow','gadget','fist','harp','tome','kusari'}
def idle0(w,di):
  E=src(w if w!='none' else 'sword');n=w if w!='none' else 'sword';p=copy.deepcopy(E['fr'][E['L'][n+'|idle_'+di][0]])
  if w=='none':p.update(w='none',ap=True,R=[8.3,24.5,0],d=None,K={})
  p['blink']=False;return p
def mk(p0,**k):
  p=copy.deepcopy(p0);p['ty']='anim'
  for a,v in k.items():p[a]=[float(x) for x in v] if isinstance(v,(np.ndarray,tuple,list)) and a not in('ank',) else ([[float(x) for x in q] for q in v] if a=='ank' else v)
  return p
def hipat(Y,z=0,x=0):return V(x,Y+22,z)
# ---- 武器の持ち方(走るとき・構えるとき)
def carry(w,p0,sw,run=1):
  R0,L0=V(*p0['R']),V(*p0['L']);d0=nzz(p0['d']) if p0['d'] else None
  if w=='none':return V(8.2,27+2.4*abs(sw),-7.5*sw*run),V(-8.2,27+2.4*abs(sw),7.5*sw*run),None,None
  if w in POLE:return V(7.8,26+.6*abs(sw),-1-2.4*sw),V(-7.8,27+2.2*abs(sw),7*sw*run),nzz((.04,.30,.95)) if w not in('scythe','umbrella') else nzz((.12,.55,-.82)),None
  if w in HEAVY:return V(7,34,2.6-1.0*sw),V(-7.8,27+2.2*abs(sw),7*sw*run),d0,None
  if w=='dagger':return V(8.4,27,-5-2.6*sw),V(-8.4,27,-5+2.6*sw),nzz((.2,-.2,-.96)),nzz((-.2,-.2,-.96))
  if w in('fist',):return V(7.4,31+2*max(0,-sw),1-7*sw),V(-7.4,31+2*max(0,sw),1+7*sw),V(0,0,1),None
  if w in TWO:return R0+V(0,.8*abs(sw),-1.4*sw),L0+V(0,.8*abs(sw),-1.4*sw),d0,(nzz(p0['dL']) if p0['dL'] else None)
  if w in('sword','hero'):return V(8.2,25.4,-4.6-2.2*sw),V(-7.8,27+2.2*abs(sw),7*sw*run),nzz((.22,-.16,-.96)),None
  if w=='whip':return R0+V(0,1,-3-2*sw),V(-7.8,27+2.2*abs(sw),7*sw*run),nzz((.1,-.5,-.85)),None
  return R0+V(0,-1.5+.6*abs(sw),-2.4-2*sw),V(-7.8,27+2.2*abs(sw),7*sw*run),d0,None
def out(p,R,L,d,dL):p['R']=list(map(float,R));p['L']=list(map(float,L));p['d']=None if d is None else list(map(float,d));p['dL']=None if dL is None else list(map(float,dL));return p
# ---- 待機(8) : 息・重心のゆれ・布と髪の遅れ
def idle(w,di):
  p0=idle0(w,di);r=[]
  for i in range(8):
    a=TAU*i/8;b=sin(a);c=sin(a-.7);q=mk(p0,Y=3.4+.42*b,ln=.6*c,tw=.05*sin(a-.4)+.10,hip=hipat(3.3+.34*b,0,.45*sin(a)),ank=[(-3.5,3.4,-1.3),(3.6,3.4,1.5)],fl=1.0*sin(a-1.1),back=1.0+.8*sin(a-1.4),tf=.9*sin(a-1.5),head=.015*c,blink=i==6)
    out(q,V(*p0['R'])+V(.2*b,.75*c,0),V(*p0['L'])+V(-.2*b,.75*c,.3*b),nzz(p0['d'])+V(0,.03*c,0) if p0['d'] else None,p0['dL']);r.append(q)
  return r
# ---- 構え(8): 腰を落とし、足を前後に開き、武器を相手へ向ける
def stance(w,di):
  p0=idle0(w,di);r=[];R0,L0=V(*p0['R']),V(*p0['L']);d0=nzz(p0['d']) if p0['d'] else None
  for i in range(8):
    a=TAU*i/8;b=sin(a);c=sin(a-.8);Y=1.0+.5*b
    if w in POLE and w not in('scythe','umbrella','brush'):R,L,d=V(7.4,26,-3.4),V(-4.2,28.4,8.6),nzz((-.34,.16,.92))
    elif w in HEAVY or w=='scythe':R,L,d=V(8,30.6,-1),V(2.6,26.4,6.4),nzz((.30,.62,-.72))
    elif w in('sword','hero'):R,L,d=V(7.2,27.6,5.4),V(-7.2,29.6,3.4),nzz((-.12,.62,.77))
    elif w=='fist':R,L,d=V(4.6,34.6,6.4),V(-4.6,35.6,10),V(0,0,1)
    elif w=='dagger':R,L,d=V(7.6,28,6),V(-6.4,31,8),nzz((-.3,.2,.93))
    elif w in TWO:R,L,d=R0+V(0,.6,1),L0+V(0,.6,1),d0
    else:R,L,d=R0+V(-.4,1.4,2.4),V(-7,30,4),d0
    q=mk(p0,Y=Y,ln=4+.8*c,tw=.34+.03*b,hip=hipat(Y-.1,-.5,.3*b),ank=[(-4.6,3.4,5.2),(4.4,3.4,-4.6)],fl=1.5*sin(a-1.),back=2.2+1.2*sin(a-1.3),tf=1.2*sin(a-1.3),head=.02,pole=None)
    dl=nzz((.3,.25,.92)) if w=='dagger' else (nzz(p0['dL']) if p0['dL'] else None);h=V(0,.8*c,.35*b);out(q,R+h,L+h,d,dl);r.append(q)
  return r
def leg(ph,st,lift,kick=0):
  ph%=1
  if ph<.42:k=ph/.42;return st*(1-2*k),3.4
  k=(ph-.42)/.58;e=ss(k);return -st+2*st*e-kick*sin(pi*k)*(1-k)*2.2,3.4+lift*sin(pi*min(1,k*1.12))**.9*(1.1-.35*k)
def gait(w,di,n,st,lift,ln,Y0,bob,back,kick,tw,run):
  p0=idle0(w,di);r=[]
  for i in range(n):
    t=i/n;s=sin(TAU*(t+.16));zL,yL=leg(t,st,lift,kick);zR,yR=leg(t+.5,st,lift,kick);b=cos(2*TAU*(t-.21));Y=Y0-bob*b;air=max(0,-b)
    if run:yL+=1.0*air;yR+=1.0*air
    R,L,d,dL=carry(w,p0,-s,run)
    q=mk(p0,walk=False,Y=Y,ln=ln-.9*b,tw=tw*s,hip=hipat(Y-.2,ln*.12,.35*s),ank=[(-2.9,yL,zL),(2.9,yR,zR)],fl=(1.9 if run else 1.1)*sin(TAU*t-1.1),back=back+1.3*cos(2*TAU*t-1.),tf=(3.2 if run else 1.3)+1.0*sin(2*TAU*t-1.2),head=.05 if run else 0,pole=(0,.35,1))
    out(q,R+V(0,-.5*b,0),L+V(0,-.5*b,0),d,dL);r.append(q)
  return r
walk=lambda w,di:gait(w,di,8,5.0,3.0,1.6,3.3,.55,2.8,0,.14,.62)
run=lambda w,di:gait(w,di,10,8.4,8.2,7.6,2.7,1.05,8.6,3.4,.30,1)
# ---- 踏み出し(2)・停止(4)・振り向き(3)
def start(w,di):
  p0=idle0(w,di);R,L,d,dL=carry(w,p0,.4);r=[]
  for k,(Y,ln,h,za,ya,zb,yb,bk) in enumerate(((.6,5,-1.6,3.4,3.4,-3.6,3.4,-1.2),(1.8,10,2.2,6.0,6.6,-7.6,4.6,4))):r.append(out(mk(p0,Y=Y,ln=ln,tw=-.2+.35*k,hip=hipat(Y,h),ank=[(-3,ya,za),(3,yb,zb)],back=bk,fl=-1.4,tf=-1.6+3*k,head=.04),R,L,d,dL))
  return r
def stop(w,di):
  p0=idle0(w,di);r=[];R1,L1,d1,dL1=carry(w,p0,-.6);R0,L0=V(*p0['R']),V(*p0['L']);d0=nzz(p0['d']) if p0['d'] else None
  for k,(Y,ln,h,zf,zb,bk,tf,hd) in enumerate(((.4,-7,-2.6,7.4,-2.2,-3.4,-4.4,-.1),(-.4,-3.6,-1.6,6.4,-2.6,-4.8,-5.2,-.03),(1.6,1.8,.3,3.8,-2.2,-2.0,-1.6,.03),(3.0,.8,.1,1.8,-1.6,.6,.9,.0))):
    e=(0,.35,.75,1)[k];q=mk(p0,Y=Y,ln=ln,tw=.36*(1-e)+.1,hip=hipat(Y,h),ank=[(-3.5,3.4,zf),(3.6,3.4,zb)],back=bk,fl=(-1.8,-2.4,-.8,.6)[k],tf=tf,head=hd);d=None if d0 is None else nzz(d1*(1-e)+d0*e)
    out(q,R1*(1-e)+R0*e+V(0,2.2*(1-e),2.6*(1-e)),(V(-10.5,31,5) if w not in TWO else L0)*(1-e)+L0*e,d,p0['dL']);r.append(q)
  return r
TA={'f':.55,'s':0.,'b':2.15}
def turn(w,di):
  p0=idle0(w,di);R,L,d,dL=carry(w,p0,.2);q=mk(p0,a=TA[di],HY=.42,Y=1.4,ln=2.5,tw=-.42,hip=hipat(1.3,0),ank=[(-3.2,3.4,2.4),(3.4,4.6,-2.6)],fl=-3.0,back=2.6,tf=-3.4,head=.0);return [out(q,R,L,d,dL)]
# ---- 攻撃(10): もとの6つの鍵の姿勢を滑らかにつなぎ、腰と足の踏みこみ・溜め・行きすぎを足す
def lerpP(a,b,t):
  q=copy.deepcopy(a if t<.5 else b)
  for k in('Y','ln','tw','cr','fl','back','head','HY','a'):q[k]=a[k]*(1-t)+b[k]*t
  for k in('hip','R','L'):q[k]=list(map(float,lerp(a[k],b[k],t)))
  q['ank']=[list(map(float,lerp(x,y,t))) for x,y in zip(a['ank'],b['ank'])]
  for k in('d','dL'):
    if a[k] and b[k]:
      u,v=nzz(a[k]),nzz(b[k]);c=max(-1,min(1,float(u@v)))
      if c>-.97:w=np.arccos(c);m=(u*sin((1-t)*w)+v*sin(t*w))/sin(w) if w>1e-3 else u
      else:m=u*(1-t)+v*t+V(0,.8,0)*sin(pi*t)
      q[k]=list(map(float,nzz(m)))
  return q
STEP=dict(sword=6,hero=6,dagger=7,spear=7,hammer=5,axe=5.5,fist=6,scythe=5,gunlance=5,kusari=4.5,shield=6,umbrella=5.5,whip=4,fan=4.5,boomerang=5,bow=2.5,gadget=3,staff=3.5,brush=4.5,tome=2.5,harp=2.5)
def atk(w,k,di):
  E=src(w);F=[E['fr'][i] for i in E['L'][f'{w}|{w}_{k}_{di}']];n=10;r=[];st=STEP[w]*(1.25 if k==3 else 1.1 if k==2 else .85);sg=-1 if k==1 else 1;tws=[]
  for i in range(n):
    x=i/(n-1)*(len(F)-1);j=min(len(F)-2,int(x));q=lerpP(F[j],F[j+1],x-j);u=x/(len(F)-1)*3
    pre=sin(pi*min(1,u/1.0)) if u<1 else 0;go=ss((u-.62)/.5);ret=ss((u-2.0)/1.0);m=go*(1-ret);over=sin(pi*max(0,min(1,(u-1.1)/.9)))
    dy=-1.0*pre-2.3*m;q['Y']+=dy*.9;q['ln']+=-3.2*pre+4.2*m+1.4*over;q['tw']+=(-.12*pre+.10*over)*sg
    hz=-1.7*pre+st*.42*m;q['hip']=[q['hip'][0]+.5*sg*(m-pre),q['hip'][1]+dy,q['hip'][2]+hz];hz2=hz*.8;q['R'][2]+=hz2;q['L'][2]+=hz2;q['R'][1]+=dy*.9;q['L'][1]+=dy*.9
    if q['K'].get('R') is not None:q['K']=dict(q['K'],R=q['R'])
    lift=2.6*sin(pi*max(0,min(1,(u-.55)/.55)));f,b=(0,1) if sg>0 else (1,0);A0=q['ank'];A0[f]=[A0[f][0]*1.15,3.4+lift,A0[f][2]*.4+st*m-.8*pre];A0[b]=[A0[b][0]*1.2,3.4+(1.2*m if k!=1 else .6*m),A0[b][2]*.4-st*.72*m-1.0*pre]
    tws.append((q['tw'],q['ln'],hz));q['blink']=False;q['x']='shout' if (k>=2 and .8<u<1.9) else ('grim' if u<2.3 else None);r.append(q)
  for i,q in enumerate(r):
    a,b=tws[max(0,i-1)],tws[min(n-1,i+1)];vt=(b[0]-a[0]);vz=(b[2]-a[2]);q['fl']=float(np.clip(-vt*4.2,-4.5,4.5))+.5*sin(i);q['back']=float(np.clip(1.4+vz*1.5+abs(vt)*2.2,-3,10));q['tf']=float(np.clip(vz*.9-vt*2.4,-4,5))
  return r
# ---- 共通(武器をしまった動き)
def KF(p0,keys,n):
  """keys: [(t, 姿勢)] を n 枚に補間"""
  r=[]
  for i in range(n):
    t=i/(n-1)*keys[-1][0];j=0
    while j<len(keys)-2 and t>keys[j+1][0]:j+=1
    a,b=keys[j],keys[j+1];k=ss((t-a[0])/(b[0]-a[0]));q=lerpP(a[1],b[1],k)
    ra,rb=a[1].get('root'),b[1].get('root')
    if ra or rb:ra=ra or [0]*6;rb=rb or [0]*6;q['root']=[x*(1-k)+y*k for x,y in zip(ra,rb)]
    q['x']=(a if k<.5 else b)[1].get('x');q['blink']=(a if k<.5 else b)[1]['blink'];r.append(q)
  return r
def P(p0,Y=3.4,ln=0,tw=0,h=(0,0),aL=(-3.4,3.4,0),aR=(3.4,3.4,0),R=(8.4,24.5,0),L=(-8.4,24.5,0),fl=0,back=1,tf=0,head=0,root=None,x=None,cl=False,pole=None):
  q=mk(p0,Y=Y,ln=ln,tw=tw,hip=hipat(Y,h[1],h[0]),ank=[aL,aR],fl=fl,back=back,tf=tf,head=head,pole=pole,x=x);q['blink']=cl;q['root']=list(root) if root else None;return out(q,R,L,None,None)
def RR(rt):return ry(rt[4])@rz(rt[5])@rx(rt[3])
def pv(ang,cy,cz=0,c=(0,20,5),ax='x'):
  'からだの中心 c を軸に ang 回して、中心を (cy,cz) に置く'
  rt=[0,0,0,ang,0,0] if ax=='x' else [0,0,0,0,0,ang];o=V(0,cy,cz)-RR(rt)@V(*c);return [float(x) for x in o]+rt[3:]
def common(di):
  side_=di=='s'
  p=idle0('none',di);G={};S0=P(p);cr=dict(Y=-6,ln=12,h=(0,-1),aL=(-4,3.4,3),aR=(4,3.4,-3.4),R=(7,16,7),L=(-7,16,7))
  tuck=lambda ang,y,z:dict(P(p,Y=-9,ln=19,h=(0,-3),aL=(-3,9,9),aR=(3,9,7.6),R=(5,15,13),L=(-5,15,13),back=1,fl=1,tf=1,head=.45,root=pv(ang,y,z,(0,21,7)),cl=True),capeV=[0,-13,-8])
  # 前転: 沈む → 肩から回る → 足が着く → 立つ
  G['dodge']=(KF(p,[(0,P(p,Y=-1,ln=14,h=(0,1),aL=(-3,3.4,5),aR=(3,5.5,-7),R=(7,22,12),L=(-7,22,12),back=7,tf=3)),(1,tuck(.9,17,2)),(2.1,tuck(2.7,14.5,3)),(3.2,tuck(4.4,14.5,2)),(4.3,tuck(5.8,16,0)),(5.3,P(p,back=-2,tf=-3,**cr)),(6.4,P(p,Y=1.2,ln=4,aL=(-3.4,3.4,4),aR=(3.4,3.4,-3),back=2,tf=1))],8),42)
  # 身をひるがえす(低い横すべり)
  G['step']=(KF(p,[(0,P(p,Y=0,ln=8,tw=-.3,h=(0,-1),aL=(-3,3.4,3),aR=(3,3.4,-3),R=(9,26,-4),L=(-6,28,6),back=2)),(1,P(p,Y=-2.4,ln=17,tw=.3,h=(0,3),aL=(-3,4.4,9.5),aR=(3,5.5,-9.5),R=(9,25,-10),L=(-9,25,-9),back=12,tf=5,fl=1)),(2.4,P(p,Y=-2.2,ln=15,tw=.2,h=(0,2.6),aL=(-3,3.6,9),aR=(3,6.2,-9),R=(9,26,-9),L=(-9,26,-10),back=11,tf=4,fl=-1.4)),(3.6,P(p,Y=.6,ln=-3,h=(0,-1),aL=(-3.6,3.4,6),aR=(3.6,3.4,-3),R=(10,29,2),L=(-10,29,2),back=-3,tf=-4,fl=1))],6),48)
  # 跳びこえ(宙で体をひねる)
  G['hop']=(KF(p,[(0,P(p,back=-1,**cr)),(1,P(p,Y=5,ln=6,aL=(-3,6,-2),aR=(3,8,3),R=(9.5,40,2),L=(-9.5,40,2),back=-3,tf=-3)),(2,P(p,Y=5,ln=10,tw=.5,aL=(-3,11,3),aR=(3,13,6),R=(10,30,5),L=(-10,30,-4),back=5,tf=2,fl=3,root=(0,0,0,0,1.5,0))),(3,P(p,Y=5,ln=4,tw=-.3,aL=(-3,9,1),aR=(3,10,4),R=(11,34,2),L=(-11,34,2),back=2,tf=-2,fl=-3,root=(0,0,0,0,4.6,0))),(4,P(p,back=-2,tf=-4,root=(0,0,0,0,6.283,0),**cr)),(5,P(p,Y=1.4,ln=3,aL=(-3.4,3.4,3),aR=(3.4,3.4,-2),back=2))],7),46)
  # 跳躍して打ちおろす技の空中
  G['jump']=(KF(p,[(0,P(p,back=-1,**cr)),(1,P(p,Y=5.4,ln=3,aL=(-2.6,3.4,-4),aR=(2.6,6,1),R=(8,46,0),L=(-8,44,0),back=-3,tf=-4)),(2.4,P(p,Y=5,ln=-6,aL=(-3,11,-5),aR=(3,12,4),R=(6,48,-5),L=(-6,48,-5),back=1,tf=-1,fl=2)),(3.6,P(p,Y=4,ln=16,aL=(-3,9,6),aR=(3,8,-3),R=(5,24,14),L=(-5,24,14),back=9,tf=5)),(4.4,P(p,back=5,tf=3,**cr))],7),70)
  hit=P(p,Y=1.6,ln=-13,tw=.42,h=(0,-2.4),aL=(-3.6,3.4,2),aR=(3.8,3.4,-3.6),R=(12.6,34,-4),L=(-11,37,-1),back=-4,tf=4.5,fl=-2,head=-.34,x='surprise')
  G['hurt']=(KF(p,[(0,hit),(1,P(p,Y=.2,ln=-8,tw=.3,h=(0,-3),aL=(-3.6,3.4,3),aR=(4,3.4,-6),R=(10.6,30,-2),L=(-9.6,31,1),back=5,tf=-2,fl=1.5,head=-.2,cl=True)),(2,P(p,Y=-.4,ln=9,tw=.1,h=(0,-1),aL=(-3.6,3.4,2.6),aR=(4,3.4,-4.4),R=(4,27,7),L=(-8.6,24,3),back=2.6,tf=2.4,head=.12,x='grim',cl=True)),(3,P(p,Y=2,ln=3,aR=(3.6,3.4,-2),back=0,tf=-1,x='grim'))],5),58)
  # 吹き飛び: のけぞって宙へ → 背中から落ちて跳ねる → 仰向け
  lie=lambda y,rz,**k:dict(P(p,Y=3,ln=0,aL=(-4.6,5.5,k.get('a',1.5)),aR=(4.4,3.8,k.get('b',-.5)),R=(15,30,k.get('c',-2)),L=(-13.5,38,k.get('c',-2)),back=.4,fl=2,tf=k.get('t',-1),head=k.get('h',-.1),root=(pv(-1.5+rz,y+1.4,0,(0,24,0)) if side_ else pv(1.5-rz,y+1.4,0,(0,24,0),'z')),x=k.get('x'),cl=k.get('cl',True)),capeV=[0,-24,-1.4])
  G['blow']=(KF(p,[(0,hit),(1,P(p,Y=5,ln=-16,h=(0,-1),aL=(-4,9,9),aR=(4,12,11),R=(13,40,6),L=(-13,41,6),back=-7,tf=5,head=-.3,root=(pv(-.55,28,0,(0,22,0)) if side_ else pv(.5,28,0,(0,22,0),'z')),x='surprise')),(2.2,P(p,Y=5,ln=-12,h=(0,0),aL=(-5,11,8),aR=(4.6,8,6),R=(14,42,7),L=(-14,40,8),back=-6,tf=4,head=-.2,root=(pv(-1.15,22,0,(0,22,0)) if side_ else pv(1.1,22,0,(0,22,0),'z')),x='grim')),(3.2,lie(4.2,0,a=5,b=7,c=7,t=4,h=.2)),(4,lie(7,.12,a=7,b=4,c=4,t=2)),(5,lie(4,0)),(5.6,lie(3.8,0))],9),66)
  G['lie']=([lie(3.8,0),lie(4.0,.01,h=-.07)],420)
  knee=P(p,Y=-9.4,ln=9,h=(0,-2),aL=(-4,3.4,6.6),aR=(4,3.2,-10),R=(5,15,8),L=(-6.5,14,9),back=1.5,head=.16,pole=(0,.1,1))
  # 起き上がり: 肘をつく → 片ひざ → 前へ重心を移して立つ → 首を振って構える
  G['getup']=(KF(p,[(0,lie(3.8,0,cl=True)),(1,P(p,Y=2,ln=12,aL=(-4,8,10),aR=(4,4.5,7),R=(9,19,-9),L=(-8,24,-6),back=0,head=.2,root=(pv(-.95,10,0,(0,18,0)) if side_ else pv(.9,10,0,(0,18,0),'z')),x='grim')),(2,P(p,Y=-6,ln=18,h=(0,-3),aL=(-4,3.4,9),aR=(4.4,3.8,5),R=(9.6,8,-7),L=(-9,14,-3),back=1,tf=1,head=.1,root=(pv(-.3,10,0,(0,16,0)) if side_ else pv(.28,10,0,(0,16,0),'z')),x='grim')),(3.1,knee),(4.2,P(p,Y=-3,ln=15,h=(0,2),aL=(-3.8,3.4,5.6),aR=(4,3.4,-5.6),R=(5,18,9),L=(-5.6,19,9.4),back=5,tf=3,head=.2,x='grim')),(5.2,P(p,Y=4,ln=-3,aL=(-3.4,3.4,1),aR=(3.6,3.4,-1.4),R=(9,27,-1),L=(-9,27,-1),back=-1,tf=-3,head=-.05)),(6,S0)],10),68)
  # 倒れる: よろめく → ひざが落ちる → 横倒し → 動かない
  side=lambda k,cl=True:dict(P(p,Y=1,ln=14,aL=(-3,5.5,1),aR=(3.2,5,-5),R=(4,24,11),L=(-6,20,9),back=2,fl=2.4,tf=1.4*k,head=.16,root=(pv(1.42,4.8+.3*k,3,(0,24,5)) if side_ else pv(-1.42,5.4,0,(0,24,2),'z')),cl=cl),capeV=[0,-24,-2])
  G['down']=(KF(p,[(0,hit),(1,P(p,Y=.6,ln=7,tw=-.2,h=(1,-1),aL=(-4,3.4,4),aR=(4.4,3.4,-5),R=(6,26,8),L=(-9,25,3),back=1,tf=2,head=.2,x='grim',cl=True)),(2.2,P(p,Y=-10.4,ln=6,h=(0,-2),aL=(-3.8,3.2,-9),aR=(3.8,3.2,-9.6),R=(7.4,14,3),L=(-7.4,14,3),back=-1,tf=-2.5,head=.3,cl=True)),(3.2,P(p,Y=-10.4,ln=11,h=(0,-2),aL=(-3.8,3.2,-9),aR=(3.8,3.2,-9.6),R=(7.8,12,6),L=(-7.8,12,6),back=2,tf=2,head=.36,cl=True)),(4.3,P(p,Y=-7,ln=15,h=(0,-2),aL=(-3.4,4,-8),aR=(3.6,4,-9),R=(5,16,12),L=(-7,14,9),back=3,fl=3,tf=3,head=.2,root=(pv(.8,9,2,(0,16,0)) if side_ else pv(-.8,9,0,(0,16,0),'z')),cl=True)),(5.1,side(2)),(5.7,side(-1)),(6.6,side(0))],11),82)
  # 驚き・警戒・勝利・詠唱・うなずき・指さし
  G['surprise']=(KF(p,[(0,S0),(.6,P(p,Y=2,ln=4,back=1)),(1.3,P(p,Y=5.2,ln=-8,h=(0,-1.6),aL=(-3.6,4.6,1.5),aR=(3.8,4.2,-3),R=(11.5,33,4),L=(-11.5,34,4),back=-4,tf=-4,head=-.16,x='surprise')),(2.2,P(p,Y=2,ln=-4,h=(0,-1.6),aL=(-3.6,3.4,2),aR=(3.8,3.4,-4),R=(10,29,4),L=(-10,30,4),back=2,tf=2,head=-.05,x='surprise')),(3.2,P(p,Y=2.2,ln=-2.6,h=(0,-1.4),aL=(-3.6,3.4,2),aR=(3.8,3.4,-4),R=(9.6,28,4),L=(-9.6,29,4),back=1,tf=0,x='surprise'))],7),70)
  G['wary']=([P(p,Y=1.6+.3*sin(i*TAU/6),ln=5,tw=.5*sin(i*TAU/6),h=(0,-.6),aL=(-4.2,3.4,3.6),aR=(4.2,3.4,-3.4),R=(8,29,5),L=(-7.4,31,6),back=1+.6*sin(i),fl=sin(i*1.05-1),tf=sin(i*1.05-1.4),x='grim') for i in range(6)],190)
  G['win']=(KF(p,[(0,S0),(1,P(p,Y=-1,ln=7,aL=(-4,3.4,2),aR=(4,3.4,-2),R=(6,20,6),L=(-7,20,5),back=-1,tf=1)),(2,P(p,Y=5.4,ln=-4,tw=.2,aL=(-3.6,5,2),aR=(3.6,6.4,-2.5),R=(6,55,2),L=(-10,25,-1),back=4,tf=-4,head=-.14,x='smilet')),(3,P(p,Y=2.4,ln=-2,tw=.2,aL=(-4.2,3.4,1),aR=(4.2,3.4,-1),R=(6.4,53,1),L=(-8.6,26,4),back=-2,tf=3,head=-.08,x='smilet')),(4.4,P(p,Y=3.6,ln=-2,tw=.2,aL=(-4.2,3.4,1),aR=(4.2,3.4,-1),R=(6.2,54,1),L=(-8.6,26,4),back=1.4,tf=0,head=-.1,x='smile'))],9),92)
  G['cast']=(KF(p,[(0,P(p,Y=.4,ln=6,aL=(-4,3.4,3),aR=(4,3.4,-3),R=(4,25,5),L=(-4,25,5),back=0,tf=1,cl=True)),(1,P(p,Y=2,ln=1,aL=(-4,3.4,3),aR=(4,3.4,-3),R=(3,33,8),L=(-3,33,8),back=4,tf=3,cl=True)),(2,P(p,Y=5,ln=-7,aL=(-4,3.4,3),aR=(4,3.4,-3),R=(9,50,4),L=(-9,50,4),back=8,tf=-4,x='shout')),(3.2,P(p,Y=3.4,ln=2,aL=(-4,3.4,4),aR=(4,3.4,-3.6),R=(9,38,11),L=(-9,38,11),back=5,tf=2,x='shout'))],7),70)
  G['guard']=(KF(p,[(0,P(p,Y=.6,ln=5,tw=.3,aL=(-4.4,3.4,4),aR=(4.4,3.4,-4.4),R=(3,33,9),L=(-4,35,9.4),back=-1,x='grim',cl=True)),(1,P(p,Y=-.4,ln=8,tw=.3,h=(0,-1.6),aL=(-4.4,3.4,4),aR=(4.4,3.4,-5.4),R=(2.4,34,8.6),L=(-3.6,36,9),back=3,tf=-2,x='grim'))],3),70)
  G['nod']=(KF(p,[(0,S0),(1,P(p,head=.26,ln=2)),(2,P(p,head=-.02)),(3,P(p,head=.2,ln=1.4)),(4,S0)],7),90)
  G['point']=(KF(p,[(0,S0),(1,P(p,Y=2.6,ln=3,R=(7,26,-3),back=0)),(2,P(p,Y=3.6,ln=2,tw=.36,aL=(-3.8,3.4,2.6),aR=(3.8,3.4,-2),R=(5,37.6,15.6),L=(-9,25,-2),back=3,tf=-2,x='talk')),(3.2,P(p,Y=3.4,ln=1.4,tw=.32,aL=(-3.8,3.4,2.6),aR=(3.8,3.4,-2),R=(5,37,15.2),L=(-8.8,24.6,-1),back=1,x='talk'))],6),80)
  sit=lambda b:P(p,Y=-13.6+.3*b,ln=5,h=(0,-3),aL=(-5.4,3.2,8),aR=(5.4,3.2,8),R=(5,17,9),L=(-5,17,9),back=0,head=.1,cl=True,pole=(0,.6,1));G['rest']=([sit(0),sit(.7),sit(1),sit(.4)],420)
  return G
def fr5(a):
  p,O,ups=a;s=S();rt=p.get('root')
  if rt:s.push((rt[0],rt[1],rt[2]),ry(rt[4])@rz(rt[5])@rx(rt[3]))
  if p['a']>1.1:p=dict(p,HY=p['HY']+.44)  # 横向きは、顔を少しだけこちらへ向ける(目もとが髪に隠れない)
  build(s,p,O);r,ox,oy=render(s,p['a'],p.get('el',.38),SC*ups,tones=6);r=np.pad(r,((2,2),(2,2),(0,0)));r=outline(r);i=Image.fromarray(r);b=i.getbbox();H=b[3]-b[1];ay=oy+2-b[1]
  if rt and H-ay>3:ay=H-3  # 寝ている・回っている絵は、床に埋まらないように持ち上げる
  return r[b[1]:b[3],b[0]:b[2]],ox+2-b[0],ay
MS=dict(idle=170,stance=120,walk=78,run=52,start=46,stop=62,turn=40)
def sheet(w):
  """w='move'(共通) または武器名 → (姿勢の並び, 名前→番号, 名前→ms)"""
  F,L,M=[],{},{}
  def add(n,ps,ms):L[n]=list(range(len(F),len(F)+len(ps)));M[n]=ms;F.extend(ps)
  for di in 'fbs':
    if w=='move':
      for k,(ps,ms) in common(di).items():add(f'{k}_{di}',ps,ms)
      for k,f in(('run',run),('stop',stop)):add(f'{k}_{di}',f('none',di),MS[k])
    else:
      for k,f in(('idle',idle),('stance',stance),('walk',walk),('run',run),('start',start),('stop',stop),('turn',turn)):add(f'{w}|{k}_{di}',f(w,di),MS[k])
      for k in range(4):add(f'{w}|{w}_{k}_{di}',atk(w,k,di),90)
  return F,L,M
if __name__=='__main__' and sys.argv[1]=='view':
  w=sys.argv[2];O=sys.argv[4] if len(sys.argv)>4 else 'base';F,L,M=sheet(w);N=sys.argv[3].split(',');N=[n if w=='move' else (w+'|'+n) for n in N];W,H=108,118
  with Pool(2) as pl:im=[pl.map(fr5,[(F[i],O,1) for i in L[n]]) for n in N]
  C=max(len(x) for x in im);o=Image.new('RGB',(W*C,H*len(N)),(92,84,120))
  for j,x in enumerate(im):
    for i,(a,ax,ay) in enumerate(x):q=Image.fromarray(a);o.paste(q,(int(i*W+W/2-ax),int(j*H+H-16-ay)),q)
  o.resize((o.width*2,o.height*2),0).save('/tmp/qa/hm.png');print(o.size,len(F))
