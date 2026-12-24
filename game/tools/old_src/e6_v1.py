# 頂の元英雄 アステル(ゼロから新デザイン)
# 若い頃は、いまの主人公と同じ道を登った英雄。塔の頂で、数えきれない夜を過ごした。
#  ・色あせた象牙色の長外套と、金の縁取り。すその片側はほつれている
#  ・待ちつづけた夜空がそのまま布になった、星のまたたく片マント
#  ・左腕は星の結晶に変わっている
#  ・背には、壊れて止まった大きな時計の輪
#  ・折れた大剣。失った刃の先を、星あかりのかけらがつないでいる
#  ・淡い金の長い髪を片側で束ね、額に欠けた冠。左のほおに古い傷
from rigs import *
import head2,facepaint
SKIN=0xf2d2b8;HAIR=0xe6d2a0;EYE=0xd89428
def aster(s,P,x=None,x_eye=None):
  mood=x;sit=P.k=='sit';iv=s.mat(0xefe6d6,sh=0x6e6486,hi=0xffffff);iv2=s.mat(0xd8cab4,sh=0x5c5070);g=s.mat(0xe6b450,sh=0x74422c,hi=0xfff0b4,spec=.9,gloss=18);dk=s.mat(0x28304e,sh=0x0a0c22);lt=s.mat(0x6a4a38,sh=0x281820);cr=s.mat(0x9c3440,sh=0x3c1028)
  night=s.mat(0x24306e,sh=0x0a0c30,hi=0x5a6cc0,pat=11,pf=.46,pa=1.,pc=0xfff4c8);xt=s.mat(0x6ab4e8,sh=0x24408c,hi=0xf4ffff,spec=1.2,gloss=40,emi=.18);gl=s.glow(0xffe6a0);gb=s.glow(0xbfe8ff);sk=head2.skinmat(s,SKIN);st=s.metal(0xc4ccdc)
  if sit:P.d=.86;P.br=sin(P.t)
  b=Bip(s,P,leg=25,tor=15.5,sw=6.2,hip=2.9,lt=2.0,hunch=-.42 if sit else .02,style='slash',al=18,stride=8);T=b.T;up=getattr(P,'raise_',0)
  # 構えていない時は、剣先を斜め下へ流して持つ
  calm=max(0,1-P.w*1.6-P.a*1.6-P.d) if not sit else 0;b.dR=nz(lerp(nz(b.dR),(.60,-.40,.52),calm)+A(0,0,1e-3));b.hR=lerp(b.hR,b.hR+A(2.4,1.6,-3.2),calm);b.elR=ik(b.shR,b.hR,9.6,9.6,(.8,-.6,-.6))
  if sit:
    h=A(2.4,b.y+7,b.z+13);b.hR,b.hL=h,h+A(-3.2,.6,-1);b.dR=A(0,-1,.02);b.elR=ik(b.shR,b.hR,9.6,9.6,(1,-.6,0));b.elL=ik(b.shL,b.hL,9.6,9.6,(-1,-.6,0));b.Rh=ry(.24)@rx(.42)
  if up:
    b.hR=lerp(b.hR,b.shR+A(3,16.5,3),up);b.dR=nz(lerp(b.dR,(.05,1,.12),up));b.elR=ik(b.shR,b.hR,9.6,9.6,(1,-.2,-.4));b.hL=lerp(b.hL,b.shL+A(-12,-4,6),up);b.elL=ik(b.shL,b.hL,9.6,9.6,(-.8,-.6,-.6));b.Rh=ry(.25)@rx(-.16*up)
  sw=sin(P.t+.6)*(1.3 if P.k in('idle','sit') or P.ph is not None else 0)+P.a*-6-P.w*1.5+(2.4 if P.ph is not None else 0)+up*3.5;t=b.tor
  # --- 脚: 細身の白い脚甲と革の長靴
  for x,hp,kn,f in b.legs:
    s.g('leg%d'%x);s.cap(hp,kn,2.9,2.2,dk,k=.8,disp=CLOTH,amp=.25,f=.9);s.cap(kn,f+A(0,1.5,0),2.2,1.7,lt,k=.6);bu=nz(kn-f);s.cone(f+bu*2.4,f+bu*10.6,2.2,2.7,lt,k=.3);s.el(f+A(0,-.1,1.7),(2.1,1.6,3.6),lt,k=.8)
    s.g('gv%d'%x);s.cone(f+bu*4.2+A(0,0,.7),f+bu*11.2+A(0,0,.6),2.0,2.6,iv,k=.2);s.tor(f+bu*11,2.65,.42,g,R=basis(bu));s.tor(f+bu*4,2.2,.34,g,R=basis(bu));s.cone(kn+A(0,-1.6,1.5),kn+A(0,2.2,2.0),1.35,.2,iv,k=.6);s.cap(kn+A(0,-1.5,3.0),kn+A(0,1.9,2.75),.24,.14,g)
  # --- 背の輪: 止まった大時計。ところどころ欠け、数の印が星のように光る
  c=T((0,t+5.5,-7.5));ho=1+.10*up+.02*sin(P.t);Rr=14.2*ho;rot=.10*sin(P.t)+up*.5;fr=b.R if not sit else ry(.1);s.g('ring');gap=((.42,.86),(2.55,2.86),(4.1,4.75))
  P2=lambda a,r,z=0:c+fr@A(sin(a)*r,cos(a)*r,z)
  if not sit:
    n=44
    for i in range(n):
      a=2*pi*i/n;q=(a)%(2*pi)
      if any(u<q<v for u,v in gap):continue
      s.cap(P2(a+rot,Rr),P2(a+2*pi/n+rot,Rr),.62,.62,g,k=.15)
      if i%2==0:s.cap(P2(a+rot,Rr-2.6),P2(a+4*pi/n+rot,Rr-2.6),.26,.26,g)
    for i in range(12):
      a=2*pi*i/12+rot;q=(2*pi*i/12)
      if any(u-.05<q<v+.05 for u,v in gap):s.g('rs%d'%i);s.el(P2(a,Rr+.6+sin(P.t+i)*.6),(.9,.9,.4),g,R=rz(i));continue
      s.g('rk');s.cap(P2(a,Rr-2.4),P2(a,Rr+(2.2 if i%3==0 else .9)),.34 if i%3 else .5,.2,g)
      if i%3==0:s.g('rg');s.el(P2(a,Rr+3.1),.85,gl)
    s.g('rn');s.cap(P2(rot-.52,2),P2(rot-.52,Rr-3.4),.42,.1,g);s.cap(P2(rot+1.2,2),P2(rot+1.2,Rr-6.4),.55,.12,g)
  # --- 夜空の片マント(左肩から背へ)
  s.g('cape');L=b.y+t*.82
  for x in(-2.3,-1.4,-.5,.4,1.3):
    a=T((x*2.5,t-.4,-2.9));e=A(a[0]+x*2.6-1.2+sw*.25,max(1.0,a[1]-L*(1.0-.03*abs(x))),a[2]-6-abs(sw)*.9-(1.2-abs(x+.5))*.8);s.bez(a,(a+e)/2+A(-.4,0,-3-sw*.35),e,2.5,2.3,night,k=1.8,bul=.3,disp=CLOTH,amp=.5,f=.7)
  a=T((-5.4,t-.6,-1));e=A(a[0]-5.4+sw*.2,max(3,a[1]-L*.72),a[2]-3.4-sw*.4);s.bez(a,(a+e)/2+A(-3.4,2,-.4),e,2.6,1.5,night,k=1.8,bul=.4,disp=CLOTH,amp=.5,f=.7)
  # --- 長外套のすそ: 五枚に分かれ、右はほつれている
  for i,(x,ln,m) in enumerate(((-1.75,.80,iv),(-.95,.90,iv2),(.95,.84,iv2),(1.75,.68,iv),(2.45,.60,iv))):
    s.g('ct%d'%(i//2 if i<4 else 9));a=T((x*2.2,2.2,2.4-abs(x)*1.3));q=abs(x);e=A(a[0]+x*2.5,max(2.6,b.y*(1-ln)+2+(sin(P.t+i)*.5)),a[2]+(1.6 if q<1.2 else -1.4)-sw*.45);s.bez(a,(a+e)/2+A(x*1.3,0,.7),e,2.5,2.0,m,k=1.0,bul=.2,disp=CLOTH,amp=.4,f=.8);s.g('ctt%d'%i);s.el(e+A(0,.1,.1),(1.9,.5,1.5),g,k=.2)
  # --- 胴: 夜色の胴着の上に、前の開いた象牙の上衣
  s.push(b.o,b.R);s.g('bd');s.el((0,t*.62,.2),(5.0,t*.42,3.7),dk,k=2,disp=CLOTH,amp=.2,f=.8);s.el((0,t*.2,0),(4.0,t*.34,3.2),dk,k=2)
  for x in(-1,1):s.g('jk%d'%x);s.el((x*3.0,t*.66,.1),(3.3,t*.42,4.0),iv,k=.9,disp=CLOTH,amp=.28,f=.8);s.el((x*2.6,t*.22,0),(2.7,t*.32,3.5),iv,k=1.2);s.g('tr%d'%x);s.bez((x*1.3,t*.98,3.4),(x*1.9,t*.55,4.55),(x*2.4,0,3.6),.36,.34,g);s.bez((x*3.4,t*.95,3.1),(x*3.9,t*.7,3.9),(x*3.0,t*.42,4.2),.26,.2,g)
  s.g('em')
  for y,r in((t*.72,.62),(t*.5,.5),(t*.3,.42)):s.el((0,y,3.95),(r,r,.3),gl)
  s.g('bl');s.tor((0,.6,0),4.0,.9,lt);s.tor((0,.6,0),4.15,.34,g);s.el((0,.6,4.4),(1.3,1.3,.5),g);s.el((0,.6,4.8),(.7,.7,.3),gb)
  # 立てた襟と、色あせた赤の襟巻き(主人公と同じ色だったもの)
  s.g('scf');s.tor((0,t+.6,.3),3.1,1.25,cr,k=1.1,disp=CLOTH,amp=.35,f=.8);s.g('cl')
  for x in(-1,1):s.bez((x*3.9,t-.2,1.7),(x*4.7,t+2.5,-.4),(x*3.0,t+4.6,-2.5),1.0,.55,iv,k=.5);s.bez((x*4.1,t-.1,1.9),(x*4.95,t+2.8,-.3),(x*3.2,t+5.2,-2.6),.26,.22,g)
  s.g('sct')
  for i,x in enumerate((2.2,3.5)):s.bez((x,t+.2,-2.6),(x+2.6,t-1-i,-6-sw*.5),(x+3.4+sw*.3,t-9-i*3+up*4,-8.6-sw*1.1),1.25,.5,cr,k=.6,disp=CLOTH,amp=.35,f=.8)
  s.pop()
  # --- 腕: 右=象牙の袖と白い篭手 / 左=星の結晶
  dv=nz(b.hR-b.elR);s.g('ar');s.cap(b.shR,b.elR,2.2,1.9,iv,k=.6,disp=CLOTH,amp=.25,f=.9);s.cap(b.elR,b.hR,1.8,1.5,iv,k=.4);s.g('ga');s.cone(lerp(b.elR,b.hR,.22),lerp(b.elR,b.hR,.86),2.25,1.85,st,k=.2);s.tor(lerp(b.elR,b.hR,.26),2.25,.36,g,R=basis(dv));s.tor(lerp(b.elR,b.hR,.84),1.9,.32,g,R=basis(dv));s.g('hr');s.el(b.hR,(1.7,1.7,1.7),lt)
  s.g('pr');q=b.shR+b.R@A(1.1,1.2,0)
  for i in range(3):s.el(q+b.R@A(.75*i,-1.45*i,0),(3.2-.25*i,2.0-.15*i,3.2-.2*i),iv,k=.12,R=b.R@rz(-.4))
  s.g('pg');s.tor(q+b.R@A(1.5,-2.9,0),2.7,.36,g,R=b.R@rz(-.62));s.el(q+b.R@A(.7,1.5,2.2),(.8,.8,.5),gb)
  dv=nz(b.hL-b.elL);s.g('al');s.cap(b.shL,b.elL,2.0,1.6,night,k=.3);s.cap(b.elL,b.hL,1.9,1.4,xt,k=.4,disp=PLATE,amp=.3,f=.4);s.el(b.hL,(1.55,1.6,1.55),xt,k=.4);[s.cone(b.hL+dv*1+A(i*.8,0,0),b.hL+dv*3.6+A(i*1.0,-.3,.2),.5,.08,xt) for i in(-1,0,1)]
  s.g('cs')
  for i,(u,o,l) in enumerate(((.12,(-1.5,1.5,-.5),4.6),(.30,(-1.9,.5,.6),3.6),(.5,(-1.9,.2,-.7),2.8),(.0,(-.6,1.9,-1.2),3.8),(.02,(-.9,1.6,1.2),3.0))):p0=lerp(b.shL,b.elL,u);d_=nz(A(*o)+A(0,.5,0));s.cone(p0,p0+d_*(l+1.4),1.05,.07,xt,k=.2,o=.05)
  # --- 頭
  hk=1.10
  with b.head(hk,3.7*hk):
    e_=mood if mood is not None else('close' if sit else 'shout' if P.a>.5 else 'grimt' if P.h>.3 else 'grim' if P.w>.2 else None)
    head2.skull(s,sk,SKIN,False,jaw=1.10);facepaint.put(s,'exhero',e_,dict(hair=0x8a6a48,eye=EYE,skin=SKIN),head2.SMALL[0])
    h=head2.Hair(s,HAIR,0x7c5e6c,hi=0xfffaf0);lk=h.lk;t2=sw*.5;h.g('cap');s.el((0,2.55,-.95),(4.6,4.3,4.55),h.m,k=.9)
    h.g('bk')
    for i,x_,z in head2.ring(8,pi*.52,pi*1.48):lk((x_*3.7,3,z*3.5),(x_*4.7-t2*.3,-4,z*4.8-1),(x_*3.4-t2*1.0-(1.0 if x_<0 else 0),-13.5+(i%3)*1.7,z*4.6-2.6-abs(t2)*.8),1.65,.08,bul=.12,fine=2)
    h.g('sd')
    lk((3.5,3.8,1.4),(4.6,.4,2.0),(4.0-t2*.2,-5.4,2.1),1.1,.05);lk((-3.5,3.8,1.4),(-4.7,.6,2.0),(-4.3-t2*.2,-3.6,2.0),1.1,.05)
    # 束ねた髪: 左の肩から前へ
    lk((-3.4,-1.6,-1.6),(-6.0,-4.8,1.4),(-4.6-t2*.3,-12.8,4.0),1.35,.10,bul=.45,fine=3);s.g('ti');s.tor((-5.0,-4.0,.7),1.45,.42,g,R=basis(nz(A(-.5,-1,.9))))
    h.g('fr')
    for i,(x_,y) in enumerate(((-3.3,.1),(-2.3,1.0),(-1.2,1.75),(1.4,1.85),(2.5,.7),(3.4,-.5))):sg=-1 if i<3 else 1;lk((.35,6.4,1.2),(x_*.86,6.0,4.4),(x_*1.12,y+.8,4.72-abs(x_)*.30),1.18,.04,fine=2)
    lk((.4,6.4,1.6),(1.4,4.6,5.1),(.55,1.5,4.9),.62,.04,fine=0)
    # 欠けた冠: 右はまっすぐ残り、左は折れている
    s.g('cw');cy=3.55
    for i in range(15):
      a=-1.5+3.0*i/14;a2=a+3.0/14
      if -1.02<a<-.62:continue
      p1,p2=[A(sin(q)*4.95,cy+cos(q)*.35,cos(q)*4.95-.75) for q in(a,a2)];s.cap(p1,p2,.34,.34,g,k=.2)
    for a,l in((-1.35,1.0),(-.42,1.7),(0,3.0),(.42,2.3),(.84,1.8),(1.26,1.4)):p1=A(sin(a)*4.95,cy+cos(a)*.35,cos(a)*4.95-.75);s.cone(p1,p1+A(sin(a)*.5,l,cos(a)*.3),.42,.05,g)
    s.g('cg');s.el((0,cy+.35,4.35),(.42,.6,.3),gb)
  # --- 折れた大剣
  h0,d=b.hR,b.dR;sd=(1,0,0) if abs(d[0])<.8 else(0,1,0);s.push(h0,basis(d,sd)@ry(pi/2));K=.62 if sit else 1.
  s.g('gr');s.cap((0,-4.2,0),(0,1.6,0),.62,.66,lt,disp=RIB,amp=.12,f=.9);s.el((0,-4.9,0),(1.05,1.05,1.05),g);s.el((0,-4.9,.8),(.5,.5,.4),gb)
  s.g('gd');[s.bez((0,2.2,0),(x*3.2,1.6,0),(x*5.2,4.4+(1.2 if x>0 else 0),0),.95,.16,g,k=.3,bul=.2) for x in(-1,1)];s.el((0,2.5,0),(1.5,1.3,1.0),g,k=.3);s.el((0,2.5,.9),(.75,.75,.4),gb)
  s.g('bd1');s.box((0,8.2*K+1,0),(1.75,5.6*K,.42),st,o=.38);s.g('bd2');s.box((0,8.2*K+1,0),(.55,5.7*K,.52),dk,o=.2);s.g('bd3');s.cone((-.55,13*K+1,0),(-1.05,17.2*K+1,0),1.15,.1,st,o=.05)
  s.g('bg');s.cap((0,13*K,0),(0,32*K,0),.42,.16,gl);w=sin(P.t)*.25
  for i,(y,x_,sz,r) in enumerate(((17.6,.75,1.55,.12),(21.4,-.45,1.75,-.10),(25.2,.4,1.55,.08),(28.8,-.1,1.35,0))):
    s.g('sh%d'%i);z0=y*K+1+w*(1 if i%2 else -1);R_=rz(r+w*.1)
    if i<3:s.box((x_,z0,0),(sz*.92,1.55*K,.38),xt,R=R_,o=.36,tp=-.12)
    else:s.cone((x_,z0-1.6*K,0),(x_*.5,z0+3.6*K,0),sz,.08,xt,o=.05)
  s.pop()
def nz(v):v=np.asarray(v,float);return v/(np.linalg.norm(v)+1e-9)
# ================= コマをまとめて1枚の絵にする: python3 e6.py =================
def PZ(k='idle',u=0,**q):
  p=Pose(k,u,w=q.get('w',0),a=q.get('a',0),h=q.get('h',0),d=q.get('d',0),j=.2);p.raise_=q.get('r',0);return p
def frames6():
  F=[];an={}
  def add(n,ps,ms):an[n]=[[len(F)+i,m] for i,m in enumerate(ms if isinstance(ms,list) else [ms]*len(ps))];F.extend(ps)
  add('idle',[PZ('idle',i/10) for i in range(10)],130);add('walk',[PZ('walk',i/10) for i in range(10)],74)
  add('wind',[PZ(w=.3),PZ(w=.7),PZ(w=1),PZ('idle',.1,w=.94),PZ('idle',.6,w=1)],[60,70,90,130,130]);w=an['wind'];an['wind']=w[:3]+[w[3],w[4]]*3+[[w[4][0],9000]]
  add('atk',[PZ(w=.45,a=.35),PZ(a=.75),PZ('idle',.2,a=1),PZ('idle',.3,a=.94),PZ('idle',.4,a=.86)],[36,42,70,90,9000]);add('rec',[PZ(a=.62),PZ(a=.38),PZ(a=.18),PZ(a=.06)],[90,90,100,9000])
  add('stun',[PZ(h=1),PZ('idle',.3,h=.7),PZ('idle',.5,h=.5)],[110,120,9000]);add('die',[PZ(h=.9),PZ(h=.9,d=.25),PZ(h=.7,d=.55),PZ(h=.5,d=.82),PZ(h=.4,d=.95),PZ(h=.36,d=.9)],[100,110,120,130,150,9000])
  add('phase',[PZ(r=.25),PZ(r=.6),PZ(r=.9),PZ('idle',.15,r=1),PZ('idle',.4,r=.97),PZ('idle',.65,r=1),PZ(r=.6),PZ(r=.2)],[80,80,90,170,170,170,90,110]);add('sit',[PZ('sit',i/6) for i in range(6)],300);add('stand',[PZ(d=.80),PZ(d=.6),PZ(d=.38),PZ(d=.18),PZ('idle',0)],[130,130,130,120,9000])
  an['guard']=[[an['wind'][1][0],9000]];an['stone']=[[0,9000]];return F,an
D=2.;SC=1.16
def one(p):
  from build import outline
  s=S();aster(s,p);r,ox,oy=render(s,pi/4 if p.k!='sit' else .2,.38,D*SC,tones=9);r=outline(np.pad(r,((2,2),(2,2),(0,0))));b=Image.fromarray(r).getbbox();return r[b[1]:b[3],b[0]:b[2]],b[0]-ox-2,b[1]-oy-2
if __name__=='__main__':
  import json,sys
  from multiprocessing import Pool
  G='/home/claude/tower-of-time-killing2/game/public/sprites_hd/e/';F,an=frames6()
  with Pool(2) as pl:R=pl.map(one,F,2)
  g=max(y+i.shape[0] for i,x,y in R[:10]);g=min(g,int(4*D));Q=[(i,x,y-max(0,y+i.shape[0]-g-(0 if j<20 else 6))) for j,(i,x,y) in enumerate(R)]
  hx=max(max(-x,x+i.shape[1]) for i,x,y in Q);y0=min(y for i,x,y in Q);dn=max(y+i.shape[0] for i,x,y in Q);W=int(np.ceil(hx))*2+2;H=int(np.ceil(dn-y0))+3;n=len(Q);cols=min(n,4000//W);rows=-(-n//cols);C=np.zeros((rows*H,cols*W,4),np.uint8)
  for j,(i,x,y) in enumerate(Q):X=j%cols*W+W//2+int(round(x));Y=j//cols*H+1+int(round(y-y0));C[Y:Y+i.shape[0],X:X+i.shape[1]]=i
  Image.fromarray(C).save(G+'exhero2.webp',lossless=True,quality=85,method=5);M=json.load(open(G+'meta.json'));m=M['exhero'];m.update(file='exhero2',cw=W/D,ch=H/D,d=D,cols=cols,rows=rows,ground=(g-y0+1)/D,anims=an,bh=66,bw=36,hue0=.11);J_=json.dumps(M,separators=(',',':'),default=float);open(G+'meta.json','w').write(J_);q=json.load(open(G+'../manifest.json'));q['files']=sorted(set(q['files'])|{'e/exhero2.webp'});open(G+'../manifest.json','w').write(json.dumps(q,separators=(',',':')));print(C.shape,n,W,H,g)
