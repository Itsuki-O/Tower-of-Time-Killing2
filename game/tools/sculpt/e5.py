from rigs import *
from e1 import hair
E={}
def exhero(s,P):
  sit=P.k=='sit';bk=s.metal(0x3c4056);g=s.metal(0xb89a58);cl=s.mat(0x2c2a62,pat=GRAD,pf=0,sh=0x100c2c);clo=s.mat(0x1e1c34);sk=s.mat(0xe8c8b8,sh=0x9a7080);w=s.mat(0xc4c8d8)
  if sit:P.d=.9;P.br=sin(P.t)
  b=Bip(s,P,leg=23,tor=16,sw=6.6,hip=3.3,lt=2.0,hunch=-.42 if sit else .06,style='slash',al=18,stride=7)
  if sit:
    h=A(1.5,b.y+6,b.z+13);b.hR,b.hL=h,h+A(-1.4,1.4,0);b.dR=A(0,-1,0);b.elR=ik(b.shR,b.hR,9.6,9.6,(1,-.6,0));b.elL=ik(b.shL,b.hL,9.6,9.6,(-1,-.6,0));b.Rh=ry(.3)@rx(.55)
  b.legs_(bk,bk,'armor',g);b.arms_(clo,bk,'armor',bk);t_armor(b,bk,g,emb=s.mat(0x5080f0,spec=1.2,gloss=40));b.pauld(bk,3.8,g,1);b.cape(cl,None,1.25,True,1.35)
  s.g('frt');a=b.T((0,1,5));[s.bez(a+A(x*2.2,0,0),a+A(x*3.4,-8,2.4),A(a[0]+x*3.8,max(3,a[1]-17),a[2]+1.4+sin(P.t)*.5),2.1,1.3,m,k=.6,disp=CLOTH,amp=.4,f=.8) for x,m in((-1,cl),(1,cl),(0,w))]
  with b.torso():
    s.g('scf');s.tor((0,15.6,0),4.6,2,cl,k=1.4,disp=CLOTH,amp=.5,f=.7);[s.bez((x*1,15,3),(x*7,15.4,2),(x*8.6,10,-3),2.4,1.8,cl,k=1.4,disp=CLOTH,amp=.5,f=.7) for x in(-1,1)];s.g('br');s.el((2.6,14.6,5.4),1.1,g)
  with b.head(1.0,.4):
    face(s,P,sk,0x2448b0,brow=0xb0b4c8,mouth=False,closed=sit);hr=s.mat(0xdfe4f4,sh=0x6a72a4,spec=.3);s.g('hair');s.el((0,6.8,-.7),(4.8,4.3,4.9),hr,k=1)
    for i in range(12):
      a=pi*(.34+1.32*i/11);x,q=sin(a)*4.4,cos(a)*4.4;s.bez((x*.8,8,q*.8),(x*1.35,7+sin(i*2)*.8,q*1.4),(x*(1.45+.12*(i%3)),1.4+(i*5%4),q*1.5-.6),1.7,.12,hr,k=.6)
    for i in range(6):x=(i-2.5)*1.45;s.bez((x*.6,10,1.6),(x*1.1,8.8,5),(x*1.25+.5,4.7+.7*(i%2),4.9-abs(x)*.25),1.25,.1,hr,k=.4)
    for i in range(5):a=i*1.25;s.bez((sin(a)*1.4,10,cos(a)*1.4-1),(sin(a)*2.8,12.4,cos(a)*2.4-1.6),(sin(a)*4.8,12.2-(i%2)*1.2,cos(a)*3.6-3),1.3,.1,hr,k=.6)
  bl=s.mat(0x9ad8ff,emi=.5,spec=1.2,gloss=40,hi=0xffffff);sword(s,b.hR,b.dR,12.5 if sit else 25,1.45,m=bl,gd=s.metal(0x9aa0b8),glow=s.glow(0xd8f4ff))
E['exhero']=exhero
