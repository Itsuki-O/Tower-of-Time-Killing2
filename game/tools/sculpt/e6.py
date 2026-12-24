# 頂の元英雄 アステル(新デザイン)
# 鎧も冠も飾りも持たない。洗いざらしの生成りの衣に、土色の長い外衣を重ねただけの、静かな剣士。
# 力を見せる必要がもう無い人なので、構えは低くゆるく、目もとは穏やか。手にした英雄剣だけが、昔のまま光っている。
#  ・前を重ね合わせた衣と広い革帯  ・ゆったりした袖と、足もとまでの外衣  ・座っている間は頭巾をかぶり、立つと後ろへ落ちる
#  ・肩までの灰まじりの茶髪を後ろで束ね、短く整えたひげ
from rigs import *
import head2,facepaint,wp
SKIN=0xecc6a4;HAIR=0xb4b0a8;EYE=0x5a94b8
def nz(v):v=np.asarray(v,float);return v/(np.linalg.norm(v)+1e-9)
def aster(s,P,x=None):
  mood=x;sit=P.k=='sit';hood=getattr(P,'hood',1. if sit else 0.);up=getattr(P,'raise_',0)
  ro=s.mat(0x7c5636,sh=0x32201c,hi=0xb08254);ro2=s.mat(0x684628,sh=0x281816,hi=0x946a42);cr=s.mat(0xe4d8bc,sh=0x8a7868,hi=0xfffaea);cr2=s.mat(0xcfc0a0,sh=0x786656,hi=0xf0e6cc);lt=s.mat(0x5a3a28,sh=0x22140f,hi=0x86583a);bu=s.mat(0xb89058,sh=0x5a3c24,hi=0xf0d49a);pt=s.mat(0x9a8a72,sh=0x4a3c36);sk=head2.skinmat(s,SKIN)
  if sit:P.d=.86;P.br=sin(P.t)
  b=Bip(s,P,leg=25,tor=15.5,sw=5.8,hip=2.7,lt=1.9,hunch=-.42 if sit else .0,style='slash',al=18,stride=7.5);T=b.T;b.dR=nz(b.dR)
  if sit:h=A(1.6,b.y+7,b.z+12.6);b.hR,b.hL=h,h+A(-2.6,1.5,.2);b.dR=A(0,-1,.02);b.elR=ik(b.shR,b.hR,9.6,9.6,(1,-.6,0));b.elL=ik(b.shL,b.hL,9.6,9.6,(-1,-.6,0));b.Rh=ry(.22)@rx(.36)
  calm=max(0,1-P.w*1.6-P.a*1.6-P.d) if not sit else 0
  b.dR=nz(lerp(b.dR,(.44,-.62,.56),calm)+A(0,0,1e-3));b.hR=lerp(b.hR,b.shR+A(3.0,-13.6,3.0),calm);b.hL=lerp(b.hL,b.shL+A(-1.6,-14.4,2.0),calm);b.elR=ik(b.shR,b.hR,9.6,9.6,(.6,-.3,-.8));b.elL=ik(b.shL,b.hL,9.6,9.6,(-.6,-.3,-.8))
  if up:b.hR=lerp(b.hR,b.shR+b.R@A(.2,-5.2,10.5),up);b.dR=nz(lerp(b.dR,(-.12,1,.42),up));b.hL=lerp(b.hL,b.hR+A(-1.2,-2.4,.4),up);b.elR=ik(b.shR,b.hR,9.6,9.6,(1,-.8,-.2));b.elL=ik(b.shL,b.hL,9.6,9.6,(-1,-.8,-.2));b.Rh=lerp(b.Rh,ry(.3),up)
  sw=sin(P.t+.6)*(1.1 if P.k in('idle','sit') or P.ph is not None else 0)+P.a*-6-P.w*1.5+(2.6 if P.ph is not None else 0)+up*1.6;t=b.tor
  # --- 脚: 粗い布のズボンと、使いこんだ革の長靴
  for x,hp,kn,f in b.legs:
    s.g('leg%d'%x);s.cap(hp,kn,2.8,2.3,pt,k=.8,disp=CLOTH,amp=.2,f=.9);u=nz(kn-f);s.cap(kn,f+A(0,1.5,0),2.2,1.8,pt,k=.6);s.g('bt%d'%x);s.cone(f+u*.6,f+u*9.6,2.1,2.55,lt,k=.4);s.tor(f+u*9.4,2.5,.35,lt,R=basis(u));s.el(f+A(0,-.1,1.7),(2.05,1.6,3.6),lt,k=.8)
  # --- 衣のすそ(前は開き、ひざ上まで)
  s.g('tn')
  for i,x in enumerate((-1.6,-.7,.7,1.6)):a=T((x*1.9,1.4,2.3-abs(x)*.9));e=A(a[0]+x*1.7,b.y*.50+(0 if abs(x)<1 else 1.2),a[2]+1.6-abs(x)*.9-sw*.25);s.bez(a,(a+e)/2+A(x*.6,0,.9),e,2.2,2.0,cr2 if i in(0,3) else cr,k=1.1,bul=.1,disp=CLOTH,amp=.22,f=.6)
  # --- 外衣: 肩から足首まで、まっすぐ落ちる
  L=b.y+t*.82;s.g('rb')
  for x in(-1.9,-.95,0,.95,1.9):
    a=T((x*2.3,t-.8,-2.4));e=A(a[0]+x*1.7,max(1.6,a[1]-L*.97),a[2]-3.6-abs(sw)*.8-(1.9-abs(x))*.5);s.bez(a,(a+e)/2+A(x*.4,0,-1.8-sw*.4),e,2.7,2.7,ro,k=2.0,bul=.12,disp=CLOTH,amp=.34,f=.55)
  for x in(-1,1):
    s.g('rf%d'%x);a=T((x*4.2,t-1.4,1.2));e=A(a[0]+x*2.8,max(1.8,a[1]-L*.95),a[2]-.4-sw*.5);s.bez(a,(a+e)/2+A(x*1.1,0,.8),e,2.2,2.5,ro,k=1.6,bul=.12,disp=CLOTH,amp=.3,f=.55)
  # --- 胴: 重ね合わせた生成りの衣、広い革帯
  s.push(b.o,b.R);s.g('bd');s.el((0,t*.64,.2),(5.0,t*.42,3.6),cr,k=2,disp=CLOTH,amp=.16,f=.7);s.el((0,t*.2,0),(4.1,t*.32,3.3),cr,k=2)
  s.g('lp1');s.bez((3.0,t*1.02,2.0),(2.2,t*.72,4.0),(.4,t*.44,4.0),1.3,1.2,cr2,k=.3);s.g('lp2');s.bez((-3.0,t*1.02,2.0),(-1.6,t*.66,4.5),(2.4,t*.14,3.7),1.5,1.3,cr,k=.3)
  s.g('bl');rd=s.mat(0x9a3a44,sh=0x4a1a2c,hi=0xc86a68);s.cone((0,-.2,0),(0,3.0,0),4.25,4.15,rd,k=.2,o=.5);s.g('kn');s.el((2.2,1.3,3.8),(1.0,1.1,.7),rd);[s.bez((2.2,1.2,3.9),(2.8+q*.6,-1.6,4.8),(2.9+q*1.1-sw*.12,-5.4-q,4.4),.75,.6,rd,k=.2) for q in(0,1)];s.g('bk');s.tor((0,1.4,0),4.3,.34,lt)
  for x in(-1,1):s.g('mt%d'%x);s.el((x*3.9,t*.72,-.3),(3.0,t*.36,3.5),ro,k=1.2,disp=CLOTH,amp=.2,f=.7);s.bez((x*2.7,t*1.02,1.4),(x*3.6,t*.7,3.2),(x*4.2,1.0,2.7),1.35,1.3,ro2,k=.6)
  if hood<.5:s.g('hd');s.tor((0,t+.5,-1.2),4.2,2.0,ro2,k=1.6,R=rx(.22),disp=CLOTH,amp=.3,f=.6);s.el((0,t-.6,-4.7),(4.6,4.2,2.7),ro2,k=2.2,disp=CLOTH,amp=.3,f=.6);s.el((0,t+1.2,-5.0),(3.0,1.5,1.3),ro2,op=1,k=.6)
  s.pop()
  # --- 腕: ゆったりした外衣の袖から、生成りの袖口がのぞく
  for n,sh,el,h in(('r',b.shR,b.elR,b.hR),('l',b.shL,b.elL,b.hL)):
    dv=nz(h-el);s.g('ar'+n);s.cap(sh,el,2.6,2.5,ro,k=.9,disp=CLOTH,amp=.24,f=.8);s.cone(el,lerp(el,h,.70),2.4,3.35,ro,k=1.0,disp=CLOTH,amp=.26,f=.7,o=.6);s.g('sl'+n);s.cone(lerp(el,h,.4),lerp(el,h,.86),1.9,1.75,cr,k=.2);s.g('hn'+n);s.el(h,(1.55,1.6,1.55),sk,k=.4);s.cap(h,h+dv*1.1,1.25,1.0,sk,k=.5)
  # --- 頭
  hk=1.10
  with b.head(hk,3.7*hk):
    e_=mood if mood is not None else('close' if sit else 'grimt' if P.h>.3 else 'grim' if P.w>.2 or P.a>.3 else None)
    head2.skull(s,sk,SKIN,False,jaw=1.08);facepaint.put(s,'exhero',e_,dict(hair=HAIR,eye=EYE,skin=SKIN),head2.SMALL[0])
    t2=sw*.5;h=head2.Hair(s,HAIR,0x7a7684);lk=h.lk;h.cap()
    if hood<.5:
      h.g('bk')
      for i,x_,z in head2.ring(7,pi*.54,pi*1.46):lk((x_*3.6,3.0,z*3.7),(x_*4.9,-.4,z*4.8),(x_*3.4-t2*.3,-4.8+(i%2)*.5,z*4.2-.6),1.7)
      h.g('tl');lk((0,2.6,-4.6),(0,.6,-6.6),(-t2*.5,-3.2,-5.8),1.2,bul=.4)
      h.g('sd')
      for x_ in(-1,1):lk((x_*3.6,4.0,.2),(x_*4.9,1.0,.4),(x_*4.5,-3.0,.2),1.3)
      h.g('fr')
      for x_ in(-1,1):lk((x_*.5,6.2,1.6),(x_*3.4,6.4,2.4),(x_*4.5,2.4,-1.0),1.3);lk((x_*.4,6.3,1.4),(x_*2.2,7.2,.8),(x_*3.4,5.2,-3.2),1.3)
      lk((-.3,6.0,2.4),(-2.6,5.6,4.7),(-3.5,1.1,3.7),.72);lk((.2,6.0,2.4),(2.4,5.6,4.7),(3.7,.3,3.3),.72)
    else:
      # 頭巾: 顔の上半分に影が落ちる
      h.g('fr')
      for x_ in(-1,1):lk((x_*.4,5.8,2.2),(x_*2.6,5.2,4.4),(x_*3.4,.4,3.4),.85)
      s.g('hod');s.el((0,1.9,-1.3),(6.0,6.0,6.0),ro2,k=1.4,disp=CLOTH,amp=.22,f=.5);s.el((0,-3.6,-1.4),(6.0,3.0,5.2),ro2,k=2.4);s.el((0,.1,4.4),(4.35,5.0,5.0),ro2,op=1,k=.5);s.g('hdt');s.tor((0,.7,2.2),4.85,.75,ro,R=rx(pi/2-.16),fl=.85)
  # --- 英雄剣
  d=b.dR;sd=(1,0,0) if abs(d[0])<.8 else(0,1,0);wp.HELD[0]=True;s.push(b.hR,basis(d,sd)@ry(pi/2 if not up else 0),.80);s.push((0,2.4,0));wp.E['hero'](s);s.pop();s.pop();wp.HELD[0]=False
# ================= コマをまとめて1枚の絵にする: python3 e6.py =================
def PZ(k='idle',u=0,**q):
  p=Pose(k,u,w=q.get('w',0),a=q.get('a',0),h=q.get('h',0),d=q.get('d',0),j=.2);p.raise_=q.get('r',0);return p
def HD(p):p.hood=1.;return p
def frames6():
  F=[];an={}
  def add(n,ps,ms):an[n]=[[len(F)+i,m] for i,m in enumerate(ms if isinstance(ms,list) else [ms]*len(ps))];F.extend(ps)
  add('idle',[PZ('idle',i/10) for i in range(10)],130);add('walk',[PZ('walk',i/10) for i in range(10)],74)
  add('wind',[PZ(w=.3),PZ(w=.7),PZ(w=1),PZ('idle',.1,w=.94),PZ('idle',.6,w=1)],[60,70,90,130,130]);w=an['wind'];an['wind']=w[:3]+[w[3],w[4]]*3+[[w[4][0],9000]]
  add('atk',[PZ(w=.45,a=.35),PZ(a=.75),PZ('idle',.2,a=1),PZ('idle',.3,a=.94),PZ('idle',.4,a=.86)],[36,42,70,90,9000]);add('rec',[PZ(a=.62),PZ(a=.38),PZ(a=.18),PZ(a=.06)],[90,90,100,9000])
  add('stun',[PZ(h=1),PZ('idle',.3,h=.7),PZ('idle',.5,h=.5)],[110,120,9000]);add('die',[PZ(h=.9),PZ(h=.9,d=.25),PZ(h=.7,d=.55),PZ(h=.5,d=.82),PZ(h=.4,d=.95),PZ(h=.36,d=.9)],[100,110,120,130,150,9000])
  add('phase',[PZ(r=.25),PZ(r=.6),PZ(r=.9),PZ('idle',.15,r=1),PZ('idle',.4,r=.97),PZ('idle',.65,r=1),PZ(r=.6),PZ(r=.2)],[80,80,90,170,170,170,90,110]);add('sit',[PZ('sit',i/6) for i in range(6)],300);add('stand',[HD(PZ(d=.80)),HD(PZ(d=.6)),HD(PZ(d=.38)),PZ(d=.18),PZ('idle',0)],[130,130,130,120,9000])
  an['guard']=[[an['wind'][1][0],9000]];an['stone']=[[0,9000]];return F,an
D=2.;SC=1.16
def one(p):
  from build import outline
  s=S();aster(s,p);r,ox,oy=render(s,pi/4 if p.k!='sit' else .2,.38,D*SC,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));b=Image.fromarray(r).getbbox();return r[b[1]:b[3],b[0]:b[2]],b[0]-ox-2,b[1]-oy-2
if __name__=='__main__':
  import json,sys
  from multiprocessing import Pool
  G='/home/claude/tower-of-time-killing2/game/public/sprites_hd/e/';F,an=frames6()
  with Pool(2) as pl:R=pl.map(one,F,2)
  g=max(y+i.shape[0] for i,x,y in R[:10]);g=min(g,int(4*D));Q=[(i,x,y-max(0,y+i.shape[0]-g-(0 if j<20 else 6))) for j,(i,x,y) in enumerate(R)]
  hx=max(max(-x,x+i.shape[1]) for i,x,y in Q);y0=min(y for i,x,y in Q);dn=max(y+i.shape[0] for i,x,y in Q);W=int(np.ceil(hx))*2+2;H=int(np.ceil(dn-y0))+3;n=len(Q);cols=min(n,4000//W);rows=-(-n//cols);C=np.zeros((rows*H,cols*W,4),np.uint8)
  for j,(i,x,y) in enumerate(Q):X=j%cols*W+W//2+int(round(x));Y=j//cols*H+1+int(round(y-y0));C[Y:Y+i.shape[0],X:X+i.shape[1]]=i
  Image.fromarray(C).save(G+'exhero3.webp',lossless=True,quality=85,method=5);M=json.load(open(G+'meta.json'));m=M['exhero'];m.update(file='exhero3',cw=W/D,ch=H/D,d=D,cols=cols,rows=rows,ground=(g-y0+1)/D,anims=an,bh=66,bw=36,hue0=.07);J_=json.dumps(M,separators=(',',':'),default=float);open(G+'meta.json','w').write(J_);q=json.load(open(G+'../manifest.json'));q['files']=sorted(set(q['files'])|{'e/exhero3.webp'});open(G+'../manifest.json','w').write(json.dumps(q,separators=(',',':')));print(C.shape,n,W,H,g)
