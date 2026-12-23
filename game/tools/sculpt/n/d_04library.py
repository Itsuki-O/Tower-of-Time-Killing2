from lib import *
INK=0x24203c;PAPER=0xf0e4c8
@d('library_00','しおり燕','ページの間から飛び立つ、紙としおり紐の燕。',46,0xff8080,'flyer','紙切り飛び:d8,.9!bleed;しおりはさみ:s2,.2',fly=1)
def _(s,P):
  m=s.mat(PAPER,pat=LINES,pf=.8,pa=.5,pc=0x7a6a58);r=s.mat(0xd83848);k=s.mat(0x3a4a7a)
  with flo(s,P,14,2):
    s.push((0,0,0),rx(-.2+.4*P.a));s.g('b');s.el((0,0,0),(3.4,3.4,6),k,k=1);s.el((0,-1,1),(2.8,2.6,5),m,k=.6);[s.tri((x*1,0,-5),(x*6,1,-15),(x*2.6,0,-6),k,th=.5) for x in(-1,1)];s.g('hd');s.el((0,2,6),(3,2.8,3),k,k=1);s.cone((0,1.6,8),(0,1,11.4),1,.1,s.mat(0xe0b040));eyes(s,2,2.8,7.6,.8,0xffe060);s.el((0,.6,7.4),(2,1.4,1.6),r);strip(s,(0,0,-5),P,13,1,r,-9);s.pop()
    for x in(-1,1):wing(s,x,(x*2,1,2),'page',m,k,flap(P,.8),18)
@d('library_01','ひとり歩き脚注','ページの下から逃げた小さな注釈。本文より口うるさい。',42,0x90a0ff,'flyer','つっこみ:r2.6;補足:s1,0+s1,0',fly=1)
def _(s,P):
  k=s.mat(INK,spec=.9);g=s.metal(GOLD)
  with flo(s,P,13,2.4):
    s.g('b')
    for i in range(3):a=i*pi/3+.1*sin(P.t);v=A(sin(a),cos(a),0)*9;s.push((0,2,0),ry(.35));s.cone((0,0,0),v,1.6,3.2,k,k=1);s.cone((0,0,0),-v,1.6,3.2,k,k=1);s.pop()
    s.push((0,2,0),ry(.35));s.el((0,0,1),(4,4,3),k,k=1);eyes(s,1.6,.8,3.4,1.2,0xc0d0ff,'mad');mouth(s,-1.6,3.4,1.6,P,3);s.g('gl');s.tor((-1.7,.8,4),1.9,.3,g,R=rx(pi/2));s.pop();[strip(s,(x*7,-4,0),P,6,.8,s.mat(PAPER),-1,x) for x in(-1,1)]
@d('library_02','巻物りゅうのおとしご','読みかけの巻物。終わりから読むと怒る。',56,0xe8c080,'flyer','巻きつき:q5!slow;墨文字ながし:w5!curse;ひろげ打ち:c3.4,2',fly=1)
def _(s,P):
  p=s.mat(0xf4e6c0,pat=LINES,pf=.55,pa=.6,pc=0x4a4058);r=s.mat(0xa83040);g=s.metal(GOLD);t=ph(P)
  with flo(s,P,16,1.6):
    pts=[A(sin(t-i*.55)*3.4,9-i*2.6,4+cos(i*.9)*3.6-P.a*0) for i in range(9)];s.g('b')
    for i in range(8):a,b_=pts[i],pts[i+1];s.tri(a+A(-4.4,0,0),a+A(4.4,0,0),b_+A(-4.4,0,0),p,th=.5);s.tri(a+A(4.4,0,0),b_+A(-4.4,0,0),b_+A(4.4,0,0),p,th=.5)
    for q,rr in((0,2.6),(8,1.8)):c=pts[q];s.g('r%d'%q);s.cap(c+A(-4.6,0,0),c+A(4.6,0,0),rr,rr,p,**NO);[(s.cap(c+A(x*5,0,0),c+A(x*7,0,0),.9,.9,r),s.el(c+A(x*7.4,0,0),1.5,g)) for x in(-1,1)]
    c=pts[0];s.g('f');eyes(s,1.8,c[1]+.8,c[2]+2.4,1.1,0xff5040,'mad') if 0 else None;s.push(c+A(0,3.4,0),ry(.4));s.el((0,0,0),(3,2.6,3),p,k=1);eyes(s,1.5,.6,2.4,1.1,0xff5040);[s.bez((x*1.4,2,0),(x*3,5,-1),(x*6,6,-3),.7,.15,g) for x in(-1,1)];s.bez((0,-.4,2),(0,-.6,5),(0,.6,7),1.6,.8,p,k=1);s.pop()
@d('library_03','踏み台こぞう','高い棚の本を取ってくれる。落とすこともある。',50,0xc89058,'melee','踏み台ごっつん:r2.8;本おとし:t1.2')
def _(s,P):
  w=s.mat(0xa06a3c,pat=LINES,pf=.3,pa=.5,pc=0x5a3418);C=[s.mat(c) for c in(0xb83a40,0x3a6aa8,0x4a8a50)]
  with walk(s,P,4,9,8,w,None,1.4,'peg',R0=6.5,o=pi/4):
    s.g('st');[s.box((0,y,-4+i*3.4),(7,.9,3),w,o=.3) for i,y in enumerate((8,4,0))];[s.box((x*7,3,-1),(.8,6,5),w,o=.4) for x in(-1,1)];s.push((0,0,0),ry(.35));eyes(s,2.8,5.6,3,1.4,0xffe080,'big',.2);mouth(s,1.4,6,3,P,4);s.pop();s.g('bk');[s.box((sin(i*3)*.8,10+i*2.4,-4),(5,1.1,3.8),C[i],o=.2,R=ry(i*.4)) for i in range(3)];[s.box((sin(i*3)*.8,10+i*2.4,-3.6),(4.7,.8,3.8),s.mat(PAPER),R=ry(i*.4)) for i in range(3)]
@d('library_04','背表紙ならべ','本をぴったり並べるのが生きがい。すきまに人をはさむ。',62,0xc85a48,'melee','はさみ並べ:c2.6,3;倒し本:y1;背おし:d5,2')
def _(s,P):
  C=[0xa83a3a,0x2c5a8a,0xd09a3a,0x4a7a4a,0x7a4a8a,0xc86a3a,0x3a8a8a];g=s.metal(GOLD)
  with walk(s,P,2,4.4,5,s.mat(0x5a3a2a),None,2.2,'ball',o=pi/2):
    s.push((0,0,0),ry(.3))
    for i in range(7):x=(i-3)*3.4;h=9+((i*5)%4)*1.4;q=sin(P.t+i)*.3+(P.a*3 if i in(0,6) else 0);s.push((x*(1+.12*P.w-.08*P.a),h,q-abs(x)*.12),rz(-x*.006));s.g('b%d'%i);m=s.mat(C[i]);s.box((0,0,0),(1.55,h,6),m,o=.8);s.box((0,.0,-.6),(1.2,h+.1,5.6),s.mat(PAPER,pat=LINES,pf=.9,pa=.4,pc=0xa08a68),o=.1) if 0 else s.box((0,h-.2,-.4),(1.1,.6,5),s.mat(PAPER),o=.1);[s.box((0,y*h,6),(1.4,.3,.4),g,o=.1) for y in(-.7,.78)];s.pop()
    eyes(s,3.6,14,6.6,1.6,0xffe070,'mad');mouth(s,9.4,6.6,4.4,P,5,h=1.4);s.pop()
    for x in(-1,1):e=A(x*(16-6*P.a),8+3*P.w,8+4*P.a);s.g('a%d'%x);s.bez((x*11,11,0),(x*17,10,2),e,1.4,1.2,s.mat(0x5a3a2a));s.box(e,(.9,2.6,2.6),s.metal(BRASS),o=.4)
@d('library_05','インクだまり侯','インクつぼから立ち上がった貴族。体のほうが染みになる。',66,0x7070ff,'melee','墨の剣:c3,2.4!curse;染みひろげ:p2,slow;にじみ出:k1.8;書きなぐり:d6,1.4')
def _(s,P):
  k=s.mat(0x1c1a40,spec=1.5,gloss=50,hi=0x8090ff);g=s.metal(GOLD);w=s.mat(PAPER);b=bip(s,P,leg=12,tor=15,sw=7.4,lt=2,style='slash',al=17,hunch=.06);s.g('b');z=b.z*.3;s.el((0,.8,z),(11,1.2,10),k,k=1);s.cone((0,.6,z),b.T((0,3,0)),7.6,4,k,k=2.5);s.el(b.T((0,8,0)),(6.6,7,5),k,k=2);[s.bez(b.T((x*6,13,0)),b.T((x*11,16,-1)),b.T((x*13,12+sin(P.t),-1)),2.4,.4,k,k=1) for x in(-1,1)];s.g('jb');[s.bez(b.T((0,12-i*2.4,5)),b.T((x*3,11-i*2.4,7)),b.T((x*3.6,9-i*2.4,5.6)),1.2,.6,w,bul=.6) for i in range(3) for x in(-1,1)];arms(b,'tube',k)
  with b.head(1.05):s.g('h');s.el((0,4,0),(4.2,5,4.2),k,k=1);s.el((0,4.4,2.4),(3.2,3.8,2.2),w,k=.4);eyes(s,1.4,5.2,4.2,.8,0x5060ff,'mad');s.bez((-2.4,2.6,4.2),(0,3.4,5),(2.4,2.6,4.2),.4,.2,k,bul=.8);cap_(s,'top',k,g,8.6)
  tool(s,'pen',b.hR,-n_(b.dR),g,s.mat(0xf0f0ff),k=1.4);s.g('dr');[s.el(b.hR+n_(b.dR)*(12+i*2)-A(0,i*1.2,0),1-.2*i,k) for i in range(3)]
@d('library_06','しみ虫行列','本を食べる銀色の虫。食べた文章をしゃべる。',38,0xd0d8e8,'swarm','かじり読み:r1.8')
def _(s,P):
  m=s.mat(0xb8c0d0,spec=1.4,gloss=36);p=snake(P,6,3.4,2,0,3.4);s.g('b');[s.el(q,(4.2-i*.55,3-i*.4,2.6),m,k=.4) for i,q in enumerate(p)];[s.bez(p[-1],p[-1]+A(x*2,1,-4),p[-1]+A(x*5,2,-8),.4,.1,m) for x in(-1,0,1)];[s.cap(q+A(x*3,-1,0),A(q[0]+x*5.6,0,q[2]+sin((P.ph or 0)+i+x)),.35,.2,m) for i,q in enumerate(p[:4]) for x in(-1,1)]
  s.push(p[0]+A(0,.4,2),ry(.35));eyes(s,1.9,.8,.8,.9,0x2040a0,'dot');[s.bez((x,1,1),(x*4,5,4),(x*7+sin(P.t+x),4,8),.35,.1,m) for x in(-1,1)];s.g('pg');s.tri((-2,-1.6,1.4),(2.6,-1,1.6),(.6,-2.6,5),s.mat(PAPER,pat=LINES,pf=1,pa=.6,pc=INK),th=.3);s.pop()
@d('library_07','へのへの紙人形','習字の半紙でできた人形。顔はへのへのもへじ。',42,0xffffff,'swarm','ひらり手刀:c1.8,1.8!bleed')
def _(s,P):
  w=s.mat(0xf6f2e8);k=s.mat(0x1c1a28);r=s.mat(0xd83c3c);t=sin(ph(P))
  with hop(s,P,1,3):
    s.push((0,0,0),ry(.35)@rz(.1*t));s.g('b');s.tri((-3,18,0),(3,18,0),(0,2,0),w,th=.5);s.tri((-3,18,0),(-6,1,0),(6,1,0),w,th=.5);s.tri((3,18,0),(-6,1,0),(6,1,0),w,th=.5);[s.tri((x*2,17,0),(x*2,13,0),(x*12,14+4*P.w-t*x*1.4,5*P.a),w,th=.5) for x in(-1,1)];s.g('h');s.el((0,23,0),(5,5.4,.8),w)
    F=lambda a,b_:s.cap(A(*a)+A(0,18,1.1),A(*b_)+A(0,18,1.1),.36,.3,k);[(F((x*3.4,7,0),(x*2,8.2,0)),F((x*2,8.2,0),(x*.8,6.8,0)),s.tor((x*2,5.2,0)+A(0,18,1.1),.9,.3,k,R=rx(pi/2))) for x in(-1,1)];F((0,6,0),(-.4,3.6,0));F((-.4,3.6,0),(.9,3.4,0));F((-1.6,2,0),(1.6,2,0));F((1.6,2,0),(0,1,0));s.g('ob');s.box((0,10,.4),(3.6,1.3,.6),r,o=.2);s.box((0,5,.6),(.5,2.6,.3),k,o=.2);s.pop()
@d('library_08','文鎮がえる','たいくつな紙の上にのしかかるのが仕事。',46,0xd0a040,'swarm','文鎮おとし:j1.4;舌ふで:r3!slow')
def _(s,P):
  m=s.metal(0xb88a3a);d2=s.metal(0x7a5a30);k=sq(P)
  with hop(s,P,0,6):
    s.g('b');s.el((0,6*k,-1),(7.4,6*k,7.4),m,k=1);[s.tor((0,6*k,-1),7.2-abs(i)*.8,.4,d2,R=rx(.0)) for i in(0,)];s.tor((0,10.6*k,-2),2.6,.6,d2);[s.el((x*6,3,-3),(3,3.4,4.4),m,k=1) for x in(-1,1)];[(s.cap((x*4.6,5,5),(x*6,1,8),1.4,1.1,m,k=.6),[s.cap((x*6,.8,8),(x*6+j*1.6,.5,10.4),.6,.5,m) for j in(-1,0,1)]) for x in(-1,1)]
    with hd(s,(0,6*k,3),P,1.):H(s,P,'toad',m,d2,0x40d0a0,D=NO)
@d('library_09','てがみ梟','読まれなかった手紙を、宛先でない人に届ける。',54,0xe8b070,'ranged','速達:s1;親展:p1,curse;返送:s3,.2')
def _(s,P):
  m=s.mat(0xa87848);w=s.mat(0xf4e8d0);r=s.mat(0xc83840);b=s.mat(0x3a4a7a)
  with hop(s,P,3,3.4):
    s.g('b');s.el((0,8,0),(6.6,8.4,6),m,k=1,**FE);s.el((0,7,3),(4.8,6.4,3.6),w,k=.8,**FE);[(s.cap((x*2.4,1,1),(x*2.4,-2.6,1.4),.8,.7,s.mat(0xe0a040)),[s.cone((x*2.4,-2.4,1.4),(x*2.4+j,-3,4),.5,.1,s.mat(0xe0a040)) for j in(-1,0,1)]) for x in(-1,1)]
    for x in(-1,1):wing(s,x,(x*5.4,11,0),'feath',m,s.mat(0x7a5232),flap(P,.5,.0)-.5+(P.w*.6),13,.7)
    with hd(s,(0,13,.6),P,1.05):H(s,P,'owl',m,w,0xffa020);cap_(s,'pot',b,s.metal(GOLD),9)
    s.g('bg');s.box((4.6,4,5),(3.4,3,1.8),s.mat(0x8a4a2c),o=.6,R=ry(.5));s.bez((5,7,4),(0,12,6),(-5,14,0),.6,.6,s.mat(0x6a3a20));s.g('l');s.push((0,2.4-1*P.a,8+6*P.a),ry(.4)@rx(-.2));s.box((0,0,0),(3.6,2.4,.3),w,o=.1);s.el((0,0,.4),.9,r);s.pop()
@d('library_10','目録ひきだし','四十八の引き出しが勝手に開く。ひとつは口。',60,0xd8a060,'ranged','カード切り:s5,.16;ひきだし突き:r3;しまいこみ:q5')
def _(s,P):
  w=s.mat(0x8a5630,pat=LINES,pf=.25,pa=.5,pc=0x4a2814);w2=s.mat(0xa86c3e);g=s.metal(BRASS);cd=s.mat(PAPER)
  with walk(s,P,4,8,6,w,g,1.5,'peg',R0=7,o=pi/4):
    s.push((0,0,0),ry(.18));s.g('b');s.box((0,11,0),(9,11.4,5),w,o=.4);s.box((0,22.6,0),(9.8,.9,5.8),w2,o=.3)
    for r in range(4):
      for c in range(3):
        o=(1.6+1.4*sin(P.t+r*2+c*3) if (r*3+c)%4==1 else .3)+(7*P.a if (r,c)==(1,1) else 0)+(4*P.a if (r+c)%2 else 0);x=(c-1)*5.6;y=3+r*5.4;s.g('d%d%d'%(r,c));s.box((x,y,5+o*.5),(2.5,2.3,o*.5+.5),w2,o=.3);s.tor((x,y-.4,5.8+o),.8,.3,g,R=rx(pi/2));o>1.4 and s.box((x,y+1.6,4+o*.5),(2,1.6,o*.4),cd,o=.1)
    eyes(s,4.6,19.6,6,1.5,0xffd060,'mad',.1);mouth(s,14,6.2,3,P,5);s.pop()
@d('library_11','活字ひろい','活字を組んで呪文にする職工。誤植がいちばん痛い。',62,0xb0c0e0,'ranged','活版うち:l2;誤植:h1!curse;大見出し:b8;校正の赤:x5')
def _(s,P):
  c=s.mat(0x4a5a7a);sk=s.mat(0x9a8a88);i=s.metal(0x8a92a4);b=bip(s,P,leg=11,tor=14,sw=7.4,lt=2,style='throw',al=16,hunch=.3);legs(b,'boot',c,s.mat(0x3a2a28));tors(b,'pear',c,None,CL);arms(b,'tube',s.mat(0xe8e0d0),sk);s.g('ap');strip(s,b.T((0,10,7)),P,17,5,s.mat(0x5a4030),1.4)
  with b.torso():
    s.push((0,8,-9),I3);s.g('cs');s.box((0,0,0),(8,8,2.4),s.mat(0x7a4e2c),o=.4);[s.box((x*3.6,y*3.6,-2.2),(1.5,1.5,.8),i,o=.1) for x in(-1.6,-.5,.5,1.6) for y in(-1.6,-.5,.5,1.6)];s.pop()
  with b.head(1.05):H(s,P,'cube',i,s.mat(0x24202c),0xffb040);s.g('vz');s.cone((0,8,1),(0,7.4,2.4),5.4,7,s.mat(0x3a8a60,spec=1.2),o=.2)
  s.g('tp');s.box(b.hR+A(0,2.4,1),(2,3,2),i,o=.2);s.box(b.hR+A(0,5.6,1),(1.3,.4,1.3),s.mat(0x24202c),o=.1)
@d('library_12','ふせん蝶','気になるところに貼りつく。はがすと跡が残る。',42,0xffe060,'assassin','ぺたり:k1!slow;ひらひら:s3,.4',fly=1)
def _(s,P):
  C=[s.mat(c) for c in(0xffe060,0xff90b0,0x80e0a0,0x80c8ff)]
  with flo(s,P,14,2.6):
    s.g('b');s.cap((0,-3,-1),(0,3,1),1.4,1.2,s.mat(0x4a4a58));f=flap(P,1.)
    for x in(-1,1):
      for i in range(4):a=A(x*1,1-i*.4,-i*.6);u=A(x*cos(f)*(5+i*2.4),(4-i*4)*.7+sin(f)*7,-1-i*1.4);s.g('w%d%d'%(x,i));s.push(a+u,ry(x*.3)@rz(x*(f*.6-i*.2)));s.box((0,0,0),(3.6,3.6,.3),C[(i+(x>0)*2)%4],o=.1);s.box((0,2.6,.1),(3.6,1,.35),s.mat(0xffffff),o=.1) if i==0 else 0;s.pop()
    s.push((0,4.4,1.6),ry(.4));s.g('h');s.el((0,0,0),(2.4,2.4,2.4),s.mat(0x4a4a58),k=1);eyes(s,1.4,.4,1.6,1.1,0xfff080);[s.bez((x*.6,2,0),(x*2,5,1),(x*4,6,2),.3,.15,s.mat(0x4a4a58)) for x in(-1,1)];s.pop()
@d('library_13','ペーパーナイフ燕尾','封を切るように首を切る、燕尾服の紳士。頭が封筒。',60,0xb0b0ff,'assassin','開封:d7,1!bleed;三つ折り:c2.4,1.8+c2.4,1.8;ひるがえり:k1.6',fly=1)
def _(s,P):
  c=s.mat(0x2c2c44);w=s.mat(0xf4ecd8);r=s.mat(0xc83848);g=s.metal(GOLD)
  with flo(s,P,3,1.6,.6):
    b=bip(s,P,leg=14,tor=13,sw=6,lt=1.5,style='slash',al=15,hunch=.14);legs(b,'peg',c,s.mat(0x181822));tors(b,'vee',c,None,CL);arms(b,'tube',c,w)
    with b.torso():s.g('sh');s.tri((-2.4,13,4.4),(2.4,13,4.4),(0,5,4),w,th=.5);[s.tri((x*1,13,5),(x*3.6,14.4,5),(x*3.6,11.6,5),r,th=.6) for x in(-1,1)];s.g('tl');[s.tri((x*1,4,-3),(x*5,4,-2.4),(x*5+sin(P.t),-13,-8),c,th=.6,**CL) for x in(-1,1)]
    with b.head(1.):s.push((0,5,1),rx(-.05));s.g('h');s.box((0,0,0),(6.4,4.6,1),w,o=.2);s.tri((-6.2,4.5,1.2),(6.2,4.5,1.2),(0,-1,1.6),s.mat(0xe0d4b8),th=.4);s.el((0,-1,2),(1.6,1.6,.7),r);eyes(s,3,-.6,1.4,.9,0x6060ff,'mad',.1);s.pop();cap_(s,'top',c,r,9.4)
    s.g('kn')
    with W(s,b.hR,b.dR):s.cap((0,-4,0),(0,2,0),1,.9,g);s.el((0,-5,0),1.4,r);s.box((0,10,0),(.35,8.4,1.4),s.metal(0xd8e0f0),o=.3);s.cone((0,18,0),(0,22,0),1.1,.1,s.metal(0xd8e0f0))
@d('library_14','影文字の羽','文字だけが本から抜けて、人の形に集まった。',60,0xc0a0ff,'assassin','字あざむき:k2!curse;ばらけ飛び:B12,1;一行斬り:r5;行間もぐり:d7,1.2',fly=1)
def _(s,P):
  k=s.mat(0x241c48,spec=.9);v=s.mat(0xa890ff,emi=.6);t=P.t
  with flo(s,P,6,1.6,.7):
    b=bip(s,P,leg=11,tor=14,sw=7,lt=1.5,style='claw',al=17,hunch=.16);s.g('b')
    def gl(p,r,q,m=k):
      s.push(p,ry(.4)@rz(.4*sin(q*2.1)),r);[s.cap(a,b_,.32,.28,m) for a,b_ in (((-1,1,0),(1,1,0)),((0,1.6,0),(0,-1.4,0)),((-1,-.2,0),(1,-.2,0)),((0,-.2,0),(-1.2,-1.6,0)),((0,-.2,0),(1.2,-1.6,0)))[(int(q)%2):4+int(q)%2]];s.pop()
    for i in range(24):y=i/24*20-8;x=sin(i*2.4)*(6.4-abs(y-8)*.35);z=cos(i*2.4)*3.4;gl(b.T((x+sin(t+i)*.4,y,z)),2.1,i,k if i%5 else v)
    for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):[gl(lerp(lerp(sh,el,u),lerp(el,h,u),u),1.8,i+7*x,k if i%3 else v) for i,u in enumerate(np.linspace(0,1.1,7))]
    s.g('co');s.el(b.T((0,8,0)),(2.6,4,2),s.mat(0x181030))
    with b.head(1.05):H(s,P,'mask',s.mat(PAPER,pat=LINES,pf=.7,pa=.5,pc=INK),k,0xb090ff,st=1);[gl(A(sin(a)*6,5+cos(a)*6,-1),1.7,i,k) for i,(a,_,_) in enumerate(ring(9,1,0,2))]
    for x in(-1,1):s.g('w%d'%x);f=flap(P);[gl(b.T((x*(7+i*3.4),13+i*1.8*(1+f)-(j*3.4),-4-i)),2.2,i+j*3+x,k if (i+j)%3 else v) for i in range(4) for j in range(3-i//2)]
@d('library_15','柱どけい百科','時計の胴に百科事典をつめこんだ巨漢。引くと時刻も出る。',72,0xe0b060,'melee','振り子うち:c3.2,2.8;正時の鐘:v3;百科おとし:l3;索引:S20')
def _(s,P):
  w=s.mat(0x7a4426,pat=VSTR,pf=.3,pa=.4,pc=0x4a2414);g=s.metal(GOLD);C=[s.mat(c) for c in(0xa83a3a,0x2c5a8a,0x4a7a4a)];b=bip(s,P,leg=9,tor=24,sw=9.4,hip=5,lt=2.6,style='smash',al=19,hunch=0);legs(b,'boot',w,g);arms(b,'tube',w,g)
  with b.torso():s.g('b');s.box((0,11,0),(8.6,12.4,6),w,o=.7);s.box((0,11,5.4),(6,10,1),s.mat(0x2a1a18),o=.3);[s.box((x*3.6,3+j*6,5.6),(1,2.6,1.4),C[(j+x)%3],o=.2) for x in(-1,0,1) for j in range(1)];q=sin(P.t*2)*.35+.8*P.a;s.push((0,20,6.6),rz(q));s.g('pn');s.cap((0,0,0),(0,-9,0),.4,.4,g);s.el((0,-10,0),(2.8,2.8,1),g);s.pop();[s.box((x*9,y,0),(.8,1,6.6),g,o=.2) for x in(-1,1) for y in(0,23)]
  with b.head(1.25):H(s,P,'clock',w,g,0xff5030);s.g('rf');s.tri((-6.6,9.4,0),(6.6,9.4,0),(0,14.6,0),w,th=2.6)
@d('library_16','図版の熊','図鑑の挿絵の熊。説明文どおりにしか動かない。',74,0xc89070,'melee','挿絵の爪:c2.8,2.8!bleed;図版ひらき:w5;体当たり参照:d7,2;折りたたみ:k1.6')
def _(s,P):
  m=s.mat(0xd8c094,pat=LINES,pf=.7,pa=.6,pc=0x5a4030);k=s.mat(0x4a3428);r=s.mat(0xb83a34);q=quad(s,P,L=18,H=13,ch=8.4,hp=8,w=5.6,lt=3,neck=(2,9),stride=6);qbody(q,'bulk',m,None,FU);qlegs(q,'paw',m,k,FU);qtail(q,'stub',m);M=(q.F+q.B)/2;s.g('fr');s.push(M+A(0,2,-1),rx(0));[s.cap(A(x*12,-9,z*13)*1,A(x*12,12,z*13)*1,.9,.9,s.metal(GOLD)) for x in(-1,) for z in(-1,1)];[s.cap((-12,y,-13),(-12,y,13),.9,.9,s.metal(GOLD)) for y in(-9,12)];s.tri((-12.4,-9,-13),(-12.4,-9,13),(-12.4,12,-13),s.mat(PAPER),th=.4);s.tri((-12.4,12,13),(-12.4,-9,13),(-12.4,12,-13),s.mat(PAPER),th=.4);s.pop()
  with q.head(1.4):s.g('h');s.el((0,3,0),(4.8,4.4,4.6),m,k=1,**FU);s.cone((0,2,3),(0,1.4,7.4),2.4,1.7,m,k=1,o=.8);s.el((0,2.4,8.2),(1.1,.8,.6),k);[s.el((x*3.8,6.8,-.6),(1.7,1.7,1),m) for x in(-1,1)];eyes(s,2,4,4.2,.8,0xff4030);mouth(s,.2,6.6,1.6,P,4);s.g('lb');s.bez((4,6,0),(8,11,0),(10,13,0),.25,.2,k);s.box((13,13.6,0),(3.4,1.6,.3),s.mat(PAPER),o=.1)
@d('library_17','大辞典の城','ひらくと城が飛び出す仕掛け絵本。いまはずっと開いている。',78,0xffc070,'melee','飛び出す塔:t2,3;紙の兵隊:s5,.3;表紙とじ:a3;落とし橋:r4.6')
def _(s,P):
  c=s.mat(0x3a5a9a);g=s.metal(GOLD);p=s.mat(PAPER,pat=LINES,pf=.8,pa=.4,pc=0x9a8a6a);w=s.mat(0xf8f0dc,pat=LINES,pf=.35,pa=.4,pc=0xb0a080);r=s.mat(0xd84a48);k=1+.05*P.br+.35*P.w-.3*P.a-.5*P.d
  with walk(s,P,4,9,5,c,g,1.8,'ball',o=pi/4):
    s.push((0,0,0),ry(.12));[(s.push((0,1,0),rz(x*(.12+.25*P.a))),s.g('bk%d'%x),s.box((x*8,0,0),(8,1,9),c,o=.4),s.box((x*7.6,1.8,0),(7.4,1.4,8.2),p,o=.5),s.pop()) for x in(-1,1)]
    s.g('cs');s.box((0,3+5*k,-3),(5,5.4*k,1.2),w,o=.1);s.box((0,3+3*k,2),(7.4,3*k,1),w,o=.1);[s.box((x,3+6.6*k,2),(1.2,1.2,1),w,o=.1) for x in(-6,-3,0,3,6)]
    for x,z,h in((-6.6,-3,11),(6.6,-3,13),(0,-5,17)):s.g('t%d'%x);s.cone((x,3,z),(x,3+h*k,z),2.4,2.4,w,o=.2);s.cone((x,3+h*k,z),(x,3+(h+6)*k,z),3.2,.1,r,o=.1);s.tri((x,3+(h+6)*k,z),(x,3+(h+4)*k,z),(x+sin(P.t)*.5,3+(h+5)*k,z-4),g,th=.3)
    s.g('ey');s.box((0,3+3*k,3.2),(2,2.6*k,.4),s.mat(0x2a1a28),o=.1);eyes(s,4,3+4*k,3.2,1.2,0xff7040,'mad',.1);s.pop()
@d('library_18','読みあげ蓄音機','だれかの声で、だれかの遺言を読みあげる。',52,0xf0c060,'ranged','遺言の声:v2!curse;針とび:s2,.1;大音量:w6',fly=1)
def _(s,P):
  g=s.metal(0xd8a040);w=s.mat(0x7a4028);k=s.mat(0x1c1c2a,spec=1)
  with flo(s,P,9,1.8,.6):
    s.g('b');s.box((0,0,0),(6.4,3.4,6.4),w,o=.6);s.push((0,4.4,0),ry(P.t+P.a));s.cone((0,-.4,0),(0,.4,0),6,6,k,o=.2);s.el((0,.4,0),(1.8,.4,1.8),s.mat(0xd84a48));s.el((3.6,.5,0),(1.6,.2,.4),s.mat(0x6a6a88));s.pop();s.g('hn');h=A(0,17,2+3*P.a);s.bez((0,5,-6),(0,16,-10),h,1,2.4,g);v=n_(A(.45,.1,1));s.cone(h-v*2,h+v*5,2.2,8.4+P.a*1.4,g,o=.3,disp=RIB,amp=.4,f=.5);s.el(h+v*5.6,(7.4,7.4,7.4),s.mat(0x4a1c20),op=1,k=.3) if 0 else s.push(h+v*3.4,basis(v));s.cone((0,1.8,0),(0,2.4,0),7.4,7.6,s.mat(0x5a2018),o=.1);[s.el((x*2.6,2.6,-1.6),(1.5,.7,1.5),s.glow(0xffe080)) for x in(-1,1)];s.pop();[s.cone((x*5,-3,z*5),(x*6,-6,z*6),1,.4,g) for x in(-1,1) for z in(-1,1)];s.cap((6.4,0,0),(9,0,0),.5,.5,g);s.cap((9,0,0),(9,3*cos(P.t),3*sin(P.t)),.5,.6,g)
@d('library_19','めがね梯子の精','置き忘れた眼鏡の持ち主を、いまも探している。',54,0xa0f0e0,'ranged','度ちがい:b9;くもりレンズ:p2,slow;二重に見える:s2,.5',fly=1)
def _(s,P):
  g=s.metal(GOLD);l=s.mat(0x90e8e0,spec=2,gloss=60,sss=.6);k=s.mat(0x3a3a58)
  with flo(s,P,16,1.8):
    s.push((0,0,0),ry(.35));s.g('b')
    for x in(-1,1):
      s.g('l%d'%x);s.tor((x*7,0,0),5.6,1,g,R=rx(pi/2));s.el((x*7,0,0),(5,5,.9),l);s.g('p%d'%x);s.el((x*7+sin(P.t),.2,1.2),(2.4,2.9*(1-.5*P.h),.7),k);s.el((x*7+sin(P.t)-.8,1.4,1.8),.8,s.glow(0xffffff));s.cap((x*(3.4),6.6+1.4*P.w,.6),(x*9,7.4-2*P.a,.6),.7,.5,k);s.bez((x*12.6,1,0),(x*14,2,-8),(x*12,-5,-15-sin(P.t+x)),.8,.6,g);s.bez((x*12,1,-6),(x*(17),-3+5*P.w,0),(x*(15-5*P.a),-6+7*P.w,8+6*P.a),.8,.6,k);[s.cap((x*(15-5*P.a),-6+7*P.w,8+6*P.a),(x*(15-5*P.a)+j,-8+7*P.w,10+6*P.a),.45,.35,k) for j in(-1,0,1)]
    s.bez((-1.8,.6,0),(0,2.4,1),(1.8,.6,0),.8,.8,g);s.g('ch');[s.bez((x*12.6,0,-1),(x*10,-9,-3),(0,-11+sin(P.t),-2),.35,.35,g) for x in(-1,1)];s.g('mu');s.bez((-6,-7,2),(0,-9.4,4),(6,-7,2),1.8,.4,k,bul=.8);s.pop()
@d('library_20','天文図の伯爵','天井画の星座から降りてきた。線だけでできている。',60,0x90b0ff,'ranged','星座むすび:x6!shock;流星群:R6,1;黄道の輪:B12,2;新月:k1.6',fly=1)
def _(s,P):
  n=s.mat(0x1c2458,pat=DOTS,pf=.35,pa=1,pc=0xc0d8ff);st=s.glow(0xfff4c0);li=s.mat(0x90b0ff,emi=.6);g=s.metal(GOLD)
  with flo(s,P,3,1.6,.6):
    b=bip(s,P,leg=13,tor=14,sw=7,lt=1.8,style='cast',al=16,hunch=.05);gown(b,n,g,9,None,1);tors(b,'coat',n,g);b.cape(n,22,1.1);arms(b,'sleeve',n,s.mat(0xc8d0f0))
    with b.torso():s.g('cl');[s.cone((x*4,13,-1),(x*8,20,-2),3.4,1.4,s.mat(0x3a4a9a),**CL) for x in(-1,1)]
    with b.head(1.05):
      s.g('h');P_=[A(sin(a)*4.6*(1+.15*(i%2)),4.6+cos(a)*5.4,1.4+.8*(i%3)) for i,(a,_,_) in enumerate(ring(8))];[(s.el(p,.9,st),s.cap(p,P_[(i+1)%8],.3,.3,li)) for i,p in enumerate(P_)];s.el((0,4.6,0),(4,4.8,3),s.mat(0x141a40));eyes(s,1.6,5.2,2.8,1.1,0xffffff);s.g('or');s.tor((0,5,0),8.4,.45,g,R=rx(.35)@rz(.2));s.el(ry(P.t)@A(8.4,0,0)@np.eye(3)+A(0,5,0),1.4,s.mat(0xf08a50))
    h=b.hR;s.g('sp');s.tor(h+A(0,5,1),4,.4,g,R=rx(pi/2));s.tor(h+A(0,5,1),4,.4,g,R=ry(P.t));s.el(h+A(0,5,1),2.2,s.mat(0x60a0ff,emi=.4,spec=1.4))
@d('library_21','しおれ司書草','日の当たらない閲覧席で育った。本の栞を根から吸う。',50,0xa0d070,'ranged','静かに花粉:H;葉のしおり:s2,.3;根ばり:p1,slow')
def _(s,P):
  g=s.mat(0x4a8a48);f=s.mat(0xf0a0d0,sss=.5);po=s.mat(0x7a4a8a,pat=LINES,pf=.4,pa=.5,pc=0xd8b050);s.g('p');[s.box((sin(i*2)*.7,1.4+i*2.6,0),(6.4-i*.3,1.2,5),s.mat((0xa83a3a,0x2c5a8a,0x7a4a8a)[i]),R=ry(i*.4),o=.3) for i in range(3)];[s.box((sin(i*2)*.7+.2,1.4+i*2.6,.3),(6-i*.3,.8,5),s.mat(PAPER),R=ry(i*.4),o=.1) for i in range(3)]
  with stalk(s,P,24,4,1.7,g,-5) :H(s,P,'flower',f,s.mat(0xffe080),0xff5080,n=8);s.g('gl');[s.tor((x*1.4,4.8,3.6),1.3,.3,s.metal(GOLD),R=rx(pi/2)) for x in(-1,1)]
  t=sin(P.t);[(s.g('lf'),leaf(s,(0,9+i*3,-2),(x*(11-i),11+i*4+t+5*P.w*(i==0),4+6*P.a),3,g,3)) for i in range(2) for x in(-1,1)];[(s.g('ro'),s.bez((x*3,7,3),(x*7,4,6),(x*8,0,8),.8,.2,g)) for x in(-1,1)]
@d('library_22','貸出カード婆','返却期限を決して忘れない。利子は命で取る。',60,0xffa0a0,'ranged','延滞料:s3,.2!curse;期限切れ:t1.4,2;判こ:r2.6;静粛に:S18')
def _(s,P):
  c=s.mat(0x7a3a5a);sk=s.mat(0xe0c0a8);h_=s.mat(0xd0c8d8);g=s.metal(GOLD);b=bip(s,P,leg=10,tor=13,sw=6.4,lt=1.7,style='slash',al=14,hunch=.3);gown(b,c,s.mat(0xf0e0d0),9);tors(b,'coat',c,g);arms(b,'sleeve',c,sk)
  with b.torso():s.g('sh');s.el((0,11,0),(8,4,6),s.mat(0xe8dcc8,pat=CHECK,pf=.3,pa=.5,pc=0xb08a90),k=1,**FU)
  with b.head(1.1):H(s,P,'face',sk,None,0x6a2a3a,brow=0xa8a0b0);hairs(s,P,h_,4,8,1,5);s.g('bn');s.el((0,12,-2),(3.4,3.2,3.4),h_,k=.4,disp=RIB,amp=.4,f=.6);s.cap((-5,12.6,-1),(5,11.4,-3),.3,.3,g);[s.tor((x*1.8,4.2,4.4),1.4,.3,g,R=rx(pi/2)) for x in(-1,1)];s.bez((3,4,4.4),(6,2,1),(4,-2,1),.2,.2,g)
  s.g('st');h=b.hR;s.cap(h+A(0,1,1),h+A(0,5,1.4),1,1.3,s.mat(WOOD));s.box(h-A(0,1.4,-1),(2.6,1,2),s.mat(0xc83838),o=.3);s.g('cd');[s.box(b.hL+A(j*1.4,3,1),(1.4,2.6,.25),s.mat(PAPER),R=rz(-j*.35),o=.1) for j in(-1,0,1)]
@d('library_23','羽根ペンの女王蜘','八本の羽根ペンで、同時に八つの物語を書く。',66,0xb0a0f0,'ranged','八つの結末:B16,1;物語の糸:q6;書き直し:H;終章:b10!curse')
def _(s,P):
  k=s.mat(0x2c2448,spec=.8);w=s.mat(0xf4f0ff);g=s.metal(GOLD);r=s.mat(0xb03a5a);t=P.ph;y=17+P.br*.4-P.d*11;z=P.a*6-P.w*3
  for i in range(8):
    x=1 if i%2 else -1;j=i//2;a=(j-1.5)*.55;f=A(x*(13+(j%2)*3),0,(1.5-j)*7+2);q=(t or 0)+j*1.6+(x>0)*pi
    if t is not None:f=f+A(0,max(0,cos(q))*3,sin(q)*3)
    if P.w and j==0:f=f+A(0,11,3)*P.w
    if P.a and j==0:f=f+A(-x*6,3,9)*P.a
    kn=A(x*(10+j%2*2),y+9-j,z+(1.5-j)*4);s.g('p%d'%i);s.cone(f,f+n_(kn-f)*3.4,.15,.8,g);s.bez(f+n_(kn-f)*3,lerp(f,kn,.6)+A(x*2,1,0),kn,.7,.6,w,bul=1.8,**FE);s.cap(kn,(x*3,y+1,z),.6,.8,k)
  s.g('b');s.el((0,y+2,z-7),(6.4,6,8),k,k=1,**NO);s.g('ink');s.el((0,y+4,z-8),(4.6,5,6),s.mat(0x4a40b0,spec=1.6,sss=.6));s.push((0,y,z),rx(.2*P.a-.2*P.w));s.g('to');s.cone((0,-1,0),(0,8,1),4,3.4,r,k=1,**CL);[s.tor((0,8.6,1),3.6,1.1,w,**CL)]
  with hd(s,(0,9,1),P,.95):H(s,P,'face',s.mat(0xe0d8f0),None,0x8040c0,fem=1,brow=INK);hairs(s,P,k,9,8,1.2);[s.el((x*(1+j*.9),6.8+j*.4,4-j*.5),.45,s.glow(0xff6080)) for x in(-1,1) for j in(0,1)];cap_(s,'crown',g,s.mat(0x9060ff),8.6)
  s.pop()
@d('library_24','あぶみ書架','書架が馬のように歩く。乗ろうとすると本が降ってくる。',72,0xd09060,'melee','本なだれ:l3;棚あし:d6,2;ほこり払い:w5!slow;書架どし:a3')
def _(s,P):
  w=s.mat(0x7a4a2c,pat=LINES,pf=.25,pa=.5,pc=0x4a2814);C=[0xb03a3a,0x2c5a90,0xd09a3a,0x4a7a4a,0x7a4a8a,0xe0d8c8];q=quad(s,P,L=18,H=12,ch=8,hp=7,w=6.4,lt=2.4,neck=(9,9),stride=5);M=(q.F+q.B)/2;s.g('b');s.push(M+A(0,5,0),I3);s.box((0,0,0),(1,10,13),w,o=.3);[s.box((0,y,0),(6.4,.8,13.4),w,o=.3) for y in(-9.4,-.4,9.4)];[s.box((0,0,z*13),(6.4,10,.9),w,o=.3) for z in(-1,1)]
  for x in(-1,1):
    for r in(0,1):
      for i in range(8):h=3+((i*7+r*3+x)%4)*.5;s.g('k%d%d'%(x,r));s.box((x*(3.6+(1.6*P.a if i%3==0 else 0)),-8.4+r*9+h,-10.4+i*3),(2.4,h,1.25),s.mat(C[(i*3+r+x)%6]),o=.3)
  s.pop()
  for i,(x,fr,h,kn,an,f) in enumerate(q.legs):s.g('l%d'%i);s.cap(h,f+A(0,1,0),1.8,1.4,w);s.el(lerp(h,f,.5),2,w);s.el(f+A(0,.8,0),(2.2,1.4,2.4),s.metal(BRASS))
  s.g('n');s.cap(q.F+A(0,8,3),q.hc,3,2.4,w,k=1);[s.tri(lerp(q.F+A(0,10,2),q.hc+A(0,3,-2),u),lerp(q.F+A(0,10,2),q.hc+A(0,3,-2),u)+A(3,3,-5),lerp(q.F+A(0,10,2),q.hc+A(0,3,-2),u)+A(1,-2,-6),s.mat(PAPER,pat=LINES,pf=.8,pa=.4),th=.3) for u in(.1,.5,.9)]
  with q.head(1.15):s.g('h');s.box((0,2.4,2),(3,3,5.4),w,o=1);s.box((0,1.4,6.4),(2.4,2.2,1.6),s.mat(0xa06a3c),o=.8);eyes(s,2.8,4,3.4,1.1,0xffc040,'mad',.9);[s.cone((x*1.6,5,-1),(x*2.4,8.6,-1),1,.2,w) for x in(-1,1)]
@d('library_25','地球儀おとこ','頭の地球儀が回ると、足もとの床も回る。',74,0x70c0e0,'melee','大陸ずらし:y2;地軸まわし:a3;緯度なげ:s3,.3;海こぼし:p2,slow')
def _(s,P):
  c=s.mat(0x6a4a34,pat=CHECK,pf=.2,pa=.5,pc=0x8a6a4a);g=s.metal(BRASS);b=bip(s,P,leg=12,tor=16,sw=9.6,hip=5,lt=2.7,style='smash',al=19,hunch=.1);legs(b,'boot',s.mat(0x3a4a5a),s.mat(0x3a2620));tors(b,'belly',c,s.mat(0xe0d0b0),CL);arms(b,'sleeve',c,s.mat(0xd8a888))
  with b.torso():s.g('bw');[s.tri((0,16,8),(x*3.4,17.6,8),(x*3.4,14.4,8),s.mat(0xd84040),th=.7) for x in(-1,1)];s.g('ch');s.bez((-3,8,10),(0,5,11.4),(4,8,10),.4,.4,s.metal(GOLD))
  with b.head(1.3):
    s.g('st');s.cap((0,-1,0),(0,1,0),2,1.4,g);s.push((0,7,0),rz(.4));s.g('gl');s.push((0,0,0),ry(P.t*.5+P.a*2+(P.ph or 0)*.5));s.el((0,0,0),6.6,s.mat(0x3a8ad0,spec=1));[s.el(n_(v)*5.4,r,s.mat(0x6aa84a),**NO) for v,r in(((1,.3,.4),(2.6,3,2.4)),((-.3,.5,1),(2.2,1.8,1.7)),((-1,-.2,.2),(1.6,3,2.6)),((.2,-.4,-1),(3,2.4,1.6)),((.4,1,0),(2.4,1.3,2)),((.3,-.6,.9),(1.4,1.8,1.4)))];s.pop();s.g('ar');s.tor((0,0,0),7.8,.6,g,R=rz(pi/2)@rx(0));[s.el((0,y*7.8,0),1.1,g) for y in(-1,1)];s.pop();s.g('ey');s.push((0,7,0),ry(0));eyes(s,2.4,1.2,6.2,1.3,0xfff0a0,'mad');s.bez((-3,-2,6.4),(0,-1,7.4),(3,-2,6.4),1.2,.3,s.mat(0xe0d8d0),bul=.8);s.pop()
@d('library_26','禁書のくさり番','鎖でしばられた禁書を、体の中に閉じこめている巨人。',78,0xff6080,'melee','鎖ぶん回し:a3.2;禁句:h2!curse;封じ手:r4!slow;ほどける封印:B14,2')
def _(s,P):
  c=s.mat(0x4a3a5a);i=s.metal(0x7a8094);r=s.mat(0xa82c40);b=bip(s,P,leg=12,tor=19,sw=11,hip=5.4,lt=3,style='smash',al=21,hunch=.16);legs(b,'plate',i,c);tors(b,'cage',i,None);arms(b,'plate',i,c)
  with b.torso():s.g('bk');s.push((0,9,1),ry(.3)@rx(.1*sin(P.t)));s.box((0,0,0),(5,6.4,2.4),r,o=.4);s.box((.6,0,0),(4.8,6,1.8),s.mat(PAPER),o=.2);s.g('e');s.eye((0,.6,2.4),2.4,0xffd040,(0,0,1),glow=0,slit=True);s.pop();[chain(s,A(x*9,16,3),A(-x*7,2,7),i,8,-1,1.2) for x in(-1,1)];s.g('pd');[s.el((x*10,18,0),(5,4,5),i,**PL) for x in(-1,1)]
  with b.head(1.05):H(s,P,'mask',i,s.metal(0xb03a50),0xff4060,st=3);s.g('b2');s.el((0,4.6,-1.4),(4.6,5,4),c)
  chain(s,b.hL,b.hL+A(-2,-13,2),i,7,0,1.2)
@d('library_27','虫めがねとんぼ','日光を集めて字を焦がす、いたずらなとんぼ。',48,0xffd060,'ranged','焦がし:b8!burn;焦点あわせ:t1',fly=1)
def _(s,P):
  g=s.metal(GOLD);w=s.mat(0xa05a34);l=s.mat(0xb0f0ff,spec=2,gloss=60,sss=.7);t=sin(ph(P))
  with flo(s,P,16,1.8):
    s.g('b');s.el((0,0,0),(2.8,2.8,3.6),w,k=1);[s.cap((sin(t+i)*.3,0-i*.3,-3-i*2.4),(0,-.3-i*.3,-5-i*2.4),1.3-i*.12,1.2-i*.12,(w,g)[i%2]) for i in range(6)]
    s.push((0,2+2*P.w,7+3*P.a),ry(.35));s.g('l');s.tor((0,0,0),6,.9,g,R=rx(pi/2));s.el((0,0,0),(5.4,5.4,1.2),l);s.eye((0,0,.6),2.8,0xd07020,(0,0,1),glow=0);s.pop();s.cap((0,0,2),(0,1,6),1,.8,g)
    for x in(-1,1):wing(s,x,(x*2,2,-1),'fly',s.mat(0xf0e8c0,spec=1,sss=.6),None,flap(P,.7),18);s.g('g%d'%x);[s.bez((x*1.6,-2,1-i*2),(x*4,-4,2-i*2),(x*3,-7,3-i*2),.4,.15,w) for i in range(2)]
@d('library_28','ことわざの釣鐘草','鈴の数だけことわざを知っている。どれも当てにならない。',54,0xb0a0ff,'ranged','鳴りことば:v2;石の上の三年:p2,slow;三つの教え:s3,.35',fly=1)
def _(s,P):
  f=s.mat(0x7a70d8,sss=.4);g=s.mat(0x4a8a58);t=P.t
  with flo(s,P,22,1.6):
    s.g('st');s.bez((-9,-4,-3),(0,7,0),(9,-3,2),1.3,1,g,k=.5);[leaf(s,(x*3,2,0),(x*7,8+sin(t),-4),3,g,2) for x in(-1,1)]
    for i,(p,k) in enumerate(((A(-9,-4,-3),.8),(A(0,1.4,1),1.25),(A(9,-3,2),.8))):
      s.push(p,ry(.4)@rx(.12*sin(t+i*2)+.4*P.a*(i==1)),k);s.g('f%d'%i);s.cone((0,0,0),(0,-7,0),2.4,5,f,o=1,k=1);[s.cone((sin(a)*4.4,-6.6,cos(a)*4.4),(sin(a)*7,-9,cos(a)*7),1.8,.2,f,k=.8) for a,_,_ in ring(6)];s.el((0,-7.4,0),(4,1.4,4),s.mat(0x2c1c58));s.el((0,-9+sin(t+i),0),1.4,s.mat(0xffe070,emi=.3));eyes(s,1.7,-3.4,3.6,.9,0xfff0a0,('sad','glow','mad')[i]);s.pop()
@d('library_29','句読点の旅団','「、」と「。」と「！」が三人組で飛びまわる。',56,0xff9070,'ranged','読点の雨:R5,.8;句点の輪:B10,1;感嘆の一撃:b9;疑問の鎌:c3.4,2.4',fly=1)
def _(s,P):
  k=s.mat(INK,spec=.9);r=s.mat(0xe04a4a,spec=.8);b=s.mat(0x4a70e0,spec=.8);t=P.t
  with flo(s,P,17,1.):
    s.push((0,sin(t)*1.4,4*P.a),ry(.35));s.g('ex');s.cone((0,11,0),(0,0,0),3.6,1.8,r,o=1);s.el((0,-5+P.a*-3,0),2.6,r);eyes(s,1.5,8,3,1.1,0xffffff,'mad');s.pop()
    s.push((-10,sin(t+2)*1.8-2,2),ry(.35));s.g('ma');s.tor((0,0,0),4,1.6,k,R=rx(pi/2));eyes(s,1.8,1.4,1,1.1,0xffe080);s.pop()
    s.push((10,sin(t+4)*1.8-1,2),ry(.35));s.g('te');s.bez((2,-5,0),(4,1,0),(-1,4,0),.6,3,b,k=1);s.el((-.6,3.4,0),3.4,b,k=1);eyes(s,1.4,4,2.8,1,0xffffff,'sad');s.pop();s.g('ln');[s.bez((-6,0,2),(0,-9,-4),(6,0,2),.4,.4,s.mat(PAPER))]
@d('library_30','閲覧室のランプ女','緑の傘のランプ。灯りの輪の中では、だれも声を出せない。',56,0x80f0a0,'ranged','しずかな灯:H;灯りの輪:a3!slow;緑の光:b8')
def _(s,P):
  g=s.metal(GOLD);gr=s.mat(0x2c9a60,spec=1.4,gloss=44,emi=.12);b=bip(s,P,leg=13,tor=12,sw=4.6,lt=1.3,style='cast',al=14,hunch=.04);s.g('bs');s.cone((0,0,b.z*.2),(0,3,b.z*.2),7.6,5,g,o=.8);s.cone((0,2,b.z*.2),b.T((0,1,0)),2,1.4,g);tors(b,'spin',g,gr);arms(b,'stick',g,g)
  with b.head(1.1):s.g('h');s.el((0,1.6,0),(2.6,3.2,2.6),s.glow(0xfff4c0));eyes(s,1.1,1.6,2.4,.7,0x206040,'dot');s.g('sh');s.cone((0,8,0),(0,3.6,0),3,9,gr,o=1.,k=.5);s.tor((0,3.4,0),8.8,.5,g);s.el((0,9,0),(1.6,1.2,1.6),g);[strand(s,(x,3.4,z),P,3,g,.4,0,0,a) for a,x,z in ring(10,8.6)];s.bez((3,3,3),(4,-3,4),(4+sin(P.t),-7,4),.25,.25,g);s.el((4+sin(P.t),-7.6,4),.8,g)
@d('library_31','写本修道ねずみ','写した本は三千冊。全部、一行目だけ間違えている。',54,0xc0a070,'ranged','写し守り:S22;誤写:h1!curse;インクつぼ:l1!slow')
def _(s,P):
  r=s.mat(0x7a5638);m=s.mat(0xa89a90);p=s.mat(0xf0b0b0);b=bip(s,P,leg=9,tor=13,sw=6.4,lt=1.7,style='hold',al=12,hunch=.26);gown(b,r,None,8.6);tors(b,'pear',r,None,CL);arms(b,'sleeve',r,p);s.g('rp');s.tor(b.T((0,3,0)),6.8,.8,s.mat(0xe8dcb8));strip(s,b.T((2,3,7)),P,9,.6,s.mat(0xe8dcb8));s.g('t');s.bez(b.T((0,0,-6)),(5,2,-14),(9+sin(P.t)*2,6,-12),.9,.3,p)
  with b.head(1.05):s.g('h');s.el((0,3.8,0),(4,3.8,4.2),m,k=1,**FU);s.cone((0,3,2.4),(0,2,8),2.4,.6,m,k=1);s.el((0,2,8.2),.8,p);[s.el((x*4,7.4,-.6),(3.2,3.2,.9),m) for x in(-1,1)];[s.el((x*4,7.4,.2),(2.3,2.3,.6),p) for x in(-1,1)];eyes(s,2.1,4.6,3,.9,0,'dot');s.g('tn');s.tor((0,7,-1),3,.9,r)
  s.g('bk');c=(A(*b.hR)+A(*b.hL))/2+A(0,1.6,1);[s.push(c,rz(x*.28)) and 0 or (s.box((x*3.4,0,0),(3.4,.5,4),s.mat(PAPER,pat=LINES,pf=.9,pa=.6,pc=INK),o=.1),s.box((x*3.4,-.7,0),(3.7,.4,4.4),s.mat(0x8a2c3c),o=.1),s.pop()) for x in(-1,1)];tool(s,'pen',b.hR+A(1,3,0),(.4,-1,.1),s.metal(GOLD),s.mat(0xffffff),k=.7)
@d('library_32','朗読台の説教師','聖書台に翼が生えた。聞き終わるまで帰してくれない。',62,0xffd890,'ranged','ありがたい話:h2!slow;翼の庇護:S26;ページの嵐:B10,2,s;結びのことば:b10')
def _(s,P):
  g=s.metal(GOLD);w=s.mat(0x6a3a28);p=s.mat(PAPER,pat=LINES,pf=.8,pa=.5,pc=INK)
  with hop(s,P,0,2.4,.6):
    s.g('b');s.cone((0,0,0),(0,3,0),7.4,4,w,o=.6);s.cone((0,3,0),(0,15,0),2.4,1.8,g,o=.4,disp=RIB,amp=.4,f=.7);s.el((0,9,0),(3.4,2,3.4),g);[s.cone((x,1,z),(x*1.3,0,z*1.3),1.8,1.2,g) for a,x,z in ring(4,6.4,.78)]
    s.g('e');s.el((0,17,1),(4,4.6,4),g,k=1,**FE)
    for x in(-1,1):wing(s,x,(x*3,18,0),'feath',g,s.metal(0xf0c868),flap(P,.35,.25),18)
    with hd(s,(0,18,3),P,.95):H(s,P,'bird',g,s.metal(0xf8e0a0),0x60e0ff,nc=5)
    s.push((0,30+sin(P.t)*.6+3*P.w,1+6*P.a),ry(.25)@rx(.9-.4*P.w));s.g('bk');[(s.push((0,0,0),rz(x*.22)),s.box((x*5,0,0),(5,.9,6),p,o=.3),s.box((x*5,-1.2,0),(5.4,.4,6.6),s.mat(0xa82c40),o=.1),s.pop()) for x in(-1,1)];s.g('rb');s.box((0,1.2,1),(.5,.2,7),s.mat(0xe04050),o=.1);s.pop()
@d('library_33','紙ふぶき剣客','折り紙の武者。折り目のところで斬れ味が変わる。',58,0xff7070,'assassin','折り目斬り:c2.6,1.8!bleed;山折り谷折り:d5,1+d5,1;千羽:B9,1')
def _(s,P):
  r=s.mat(0xd84a50);w=s.mat(0xf6f0e4);g=s.mat(0xe8b848);b=bip(s,P,leg=14,tor=13,sw=7,lt=1.8,style='slash',al=15,hunch=.24)
  for x,h,k,f in b.legs:s.g('l%d'%x);s.tri(h+A(-2.4,1,0),h+A(2.4,1,0),k+A(x*3,0,3),r,th=.8);s.tri(h+A(-2,1,0),k+A(x*3,0,3),f+A(0,0,-1),w,th=.8);s.tri(k+A(x*3,0,3),f+A(-2,0,3),f+A(2,0,3),r,th=.7)
  with b.torso():s.g('b');s.tri((-8,13,0),(8,13,0),(0,0,3),r,th=1.6);s.tri((-8,13,0),(0,13,5),(0,0,3),w,th=1);s.tri((8,13,0),(0,13,5),(0,0,3),g,th=1);s.g('sk');[s.tri((x*.5,2,2),(x*7,-5,1),(x*2,-7,4),r,th=.8) for x in(-1,1)];[s.tri((x*6,14,0),(x*13,13,0),(x*8,9,2),g,th=1.2) for x in(-1,1)]
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.tri(sh+A(0,1.6,0),sh-A(0,2,0),el,w,th=.8);s.tri(el+A(0,1.6,0),el-A(0,1.6,0),h,r,th=.8);s.el(h,1.1,w)
  with b.head(1.05):s.g('h');s.tri((-4.4,6,1),(4.4,6,1),(0,.4,3),w,th=1.6);s.g('k');s.tri((-6,6.4,1),(6,6.4,1),(0,9.6,3.4),r,th=1.2);[s.tri((x*2,7,2.6),(x*5,8,2),(x*7.4,16,0),g,th=.8) for x in(-1,1)];s.tri((-6,6.4,0),(6,6.4,0),(0,11,-3),r,th=1);s.tri((-6,6.4,0),(6,6.4,0),(0,2,-6),r,th=1);eyes(s,1.8,4.6,3.4,.9,0xff3040,'mad')
  s.g('sw')
  with W(s,b.hR,b.dR):s.cap((0,-3,0),(0,2,0),.8,.8,g);s.tri((0,2,-1.6),(0,2,1.8),(0,21,0),w,th=.5);s.tri((0,2,0),(0,2,1.8),(0,21,0),g,th=.7)
@d('library_34','糸綴じの刺客','背を糸でかがった布人形。針で縫うのは、もっぱら他人。',58,0xf080a0,'assassin','ぬい針:r4.8!bleed;返し縫い:k1.4+r3;糸くくり:q5!slow;かがり車:s3,.3')
def _(s,P):
  c=s.mat(0x8a4a5a,pat=CHECK,pf=.25,pa=.4,pc=0x5a2c40);c2=s.mat(0xd8b890,**{});t=s.mat(0xf0e8d8);b=bip(s,P,leg=14,tor=12,sw=5.4,lt=1.5,style='thrust',al=16,hunch=.3);legs(b,'tube',c2,c);tors(b,'pear',c,None,CL);arms(b,'tube',c2,c)
  with b.torso():s.g('st');[s.cap((-1.6,1+i*2.4,5-i*.4),(1.6,2.2+i*2.4,5-i*.4),.35,.35,t) for i in range(5)];s.g('sk');[s.bez((x*3,2,z*3),(x*7,-2,z*7),(x*8+sin(P.t+a),-6,z*8),2,.4,c,bul=.6) for a,x,z in ring(8)]
  with b.head(1.05):s.g('h');s.el((0,4.4,0),(5,4.8,4.6),c2,k=1);s.cap((0,9,3),(0,1,4.4),.25,.25,t);[s.cap((-1,1.6+i*1.8,4.8-abs(i-1.6)*.4),(1,2+i*1.8,4.8-abs(i-1.6)*.4),.25,.25,t) for i in range(4)];eyes(s,2.4,5,3.8,1.4,0,'x',n=(-1,));s.g('bt');s.el((2.4,5,4),(1.7,1.7,.7),s.mat(0xe04060,spec=1.3));[s.el((2.4+q,5,4.7),.3,s.mat(0x4a1020)) for q in(-.5,.5)];s.g('hr');[s.bez((sin(a)*3,8,cos(a)*3-1),(sin(a)*7,9,cos(a)*6-1),(sin(a)*8+sin(P.t+a),1,cos(a)*7-2),1,.6,s.mat(0xd8405a)) for a in np.linspace(1.4,4.9,8)]
  tool(s,'needle',b.hR,b.dR,k=1.1,L_=15);s.g('th');e=b.hR-n_(b.dR)*5.4;s.bez(e,e+A(-3,8,-6),b.T((0,9,-7)),.25,.25,s.mat(0xff5070));s.cap(b.T((-2,9,-7)),b.T((2,9,-7)),2.6,2.6,s.mat(0xff5070),**RB);[s.cone(b.T((x*2.4,9,-7)),b.T((x*3.4,9,-7)),3,3.4,s.mat(WOOD),o=.2) for x in(-1,1)]
@d('library_35','つぎの犠牲者の頁','名前が書かれたページをめくると、後ろに立っている。',66,0xc05060,'assassin','名ざし:t1.4,2!curse;めくり現れ:k2.2;大鎌しおり:c3.6,3!bleed;白紙にする:b10;最後の頁:v2')
def _(s,P):
  k=s.mat(0x241c2c);p=s.mat(0xe8d8b8,pat=LINES,pf=.8,pa=.6,pc=0x5a1c28);r=s.mat(0xb02838);b=bip(s,P,leg=16,tor=16,sw=7,lt=1.5,style='slash',al=18,hunch=.3)
  for r_ in range(4):
    for i,(a,x,z) in enumerate(ring(9,1,r_*.35)):R_=8.6-r_*1.2;y=2+r_*5;s.g('pg%d'%r_);s.box((x*R_+sin(P.t+i)*.3,y,z*R_+b.z*(.3+r_*.2)),(2.6,3.6,.3),p if (i+r_)%3 else k,R=ry(a)@rx(-.18)@rz(.2*sin(i*2+P.t*.5)),o=.1)
  s.g('co');s.cone((0,1,b.z*.3),b.T((0,14,0)),7.4,4.4,k,k=1,**CL);arms(b,'stick',k,s.mat(BONE),hand=s.mat(BONE));[(s.g('sl%d'%x),s.tri(sh,e_,sh+A(x*2,-11,-2),p,th=.4)) for x,sh,e_ in((1,b.shR,b.elR),(-1,b.shL,b.elL))]
  with b.head(1.05):s.g('hd');[s.tri((x*1,10,-2),(x*7,4,-1),(x*2,-2,3),p,th=.6) for x in(-1,1)];s.tri((-5,8,1),(5,8,1),(0,14,-4),p,th=.6);s.el((0,4.6,-1),(4,5,3.4),k);s.box((0,4.4,2.4),(3.4,4.4,.4),s.mat(0xf4ead0),o=.1);[s.cap((x,6.6-j*1.4,3),(x+1.4,6.4-j*1.4,3),.22,.22,r) for x in(-2.2,.6) for j in range(3)];s.el((0,3,3),(1.9,1,.4),r) if 0 else eyes(s,1.7,5,2.8,1,0xff3040,'mad')
  s.g('sc')
  with W(s,b.hR,b.dR):s.cap((0,-12,0),(0,16,0),.7,.7,s.metal(0x4a4454));s.bez((0,15,0),(0,20,9),(0,9,17),1.4,.1,r,bul=1.2);s.bez((0,14.6,-1),(0,18,8),(0,9,16),.4,.1,s.metal(0xe8e8f0))
@d('library_36','かべ紙すりぬけ','壁紙の模様にまぎれる。花柄の部屋がいちばん怖い。',58,0xf0a0b0,'assassin','柄がくれ:k1.8;べりべり:c2.8,2.2!bleed;のり足:p1,slow')
def _(s,P):
  w=s.mat(0xb8d0b0,pat=DOTS,pf=.16,pa=.9,pc=0xe07090);b2=s.mat(0xe8dcc0);b=bip(s,P,leg=14,tor=14,sw=7,lt=2,style='claw',al=17,hunch=.18);s.g('b');s.push(b.T((0,8,0)),ry(.1));s.box((0,0,0),(6.4,9,.9),w,o=.5);s.cap((-6,9.4,-1),(6,9.4,-1),1.9,1.9,b2,**NO);s.pop()
  for x,h,k,f in b.legs:s.g('l%d'%x);s.box(lerp(h,k,.5),(1.9,5,.7),w,R=basis(n_(k-h)),o=.3);s.box(lerp(k,f,.5),(1.7,4.6,.7),w,R=basis(n_(f-k)),o=.3);s.cap(f+A(-1.6,.6,1),f+A(1.6,.6,1),1.2,1.2,b2)
  for x,sh,el,h in((1,b.shR,b.elR,b.hR),(-1,b.shL,b.elL,b.hL)):s.g('a%d'%x);s.box(lerp(sh,el,.5),(1.7,5,.6),w,R=basis(n_(el-sh)),o=.3);s.box(lerp(el,h,.5),(1.5,5,.6),w,R=basis(n_(h-el)),o=.3);[s.tri(h+A(-1,0,0),h+A(1,0,0),h+n_(h-el)*5+A(j*2.4,-1,0),w,th=.4) for j in(-1,0,1)]
  with b.head(1.05):s.push((0,4.6,1),ry(.1));s.g('h');s.box((0,0,0),(4.8,5.4,.8),w,o=.6);s.bez((-4.6,5.4,0),(0,8,-2),(4.8,4.6,-2),1.4,1.8,b2);[s.el((x*1.9,.8,.6),(1.3,1.6,1),s.mat(0x2a1a28),op=1) for x in(-1,1)];eyes(s,1.9,.8,.2,1.,0xff5070);s.el((0,-2.8,.8),(1.8,.5+P.j,.5),s.mat(0x6a1c30));s.pop()
@d('library_37','ルーペ探偵の影','犯人は、いつも読んでいるあなただと言い張る。',60,0xd0a060,'assassin','犯人はお前だ:b9!curse;尾行:k1.8;杖ばらい:c2.8,1.6;証拠品:l2')
def _(s,P):
  c=s.mat(0x9a7a4a,pat=CHECK,pf=.3,pa=.5,pc=0x5a4428);k=s.mat(0x201c30);g=s.metal(GOLD);b=bip(s,P,leg=15,tor=14,sw=6.6,lt=1.6,style='thrust',al=15,hunch=.26);legs(b,'peg',k,k);tors(b,'coat',c,g);b.cape(c,14,1.15);arms(b,'sleeve',c,k)
  with b.torso():s.g('cc');s.cone((0,9,0),(0,15,0),9,4,c,k=1,**CL)
  with b.head(1.05):s.g('h');s.el((0,4,0),(3.8,4.4,4),k,k=1);s.cone((0,3.4,3),(0,3,6.4),1.2,.5,k,k=.8);eyes(s,1.7,4.8,3.4,.9,0xffd040,'mad');s.g('ca');s.el((0,7,0),(4.6,3,4.8),c);[s.cone((0,6.6,q*3.4),(0,5.4,q*8),3.6,2.4,c,o=.2) for q in(-1,1)];[s.el((x*4.2,6.4,0),(1.2,2.2,2),c) for x in(-1,1)];s.el((0,10,0),.8,g);s.g('pi');s.bez((1,2.4,4.4),(3,1,7),(3,2.4,9),.5,.5,s.mat(0x5a2c1c));s.cone((3,2,9),(3,5,9),1.3,1.6,s.mat(0x5a2c1c));[s.el((3+sin(P.t+i),7+i*2,9),.9+i*.4,s.mat(0xd8d8e0,sss=.5)) for i in range(2)]
  s.g('lo')
  with W(s,b.hR,b.dR):s.cap((0,-3,0),(0,5,0),.9,.7,s.mat(WOOD));s.tor((0,9.4,0),4.4,.7,g,R=rz(pi/2));s.el((0,9.4,0),(.5,4,4),s.mat(0xa0e8ff,spec=2,gloss=60,sss=.6))
@d('library_38','ゼンマイ司祭と鴉','ねじを巻く鴉がいないと動けない。鴉のほうが賢い。',68,0x90a0c0,'assassin','鴉の合図:s3,.3!curse;ぜんまい突き:d7,1.4;ねじ切れ舞:a3;黒い羽の幕:k2.4;鳴き声三つ:v2')
def _(s,P):
  c=s.mat(0x34405a);g=s.metal(BRASS);w=s.mat(0xe8e0d8);k=s.mat(0x1c1c28,spec=.8);b=bip(s,P,leg=15,tor=15,sw=7,lt=1.8,style='thrust',al=17,hunch=.18);legs(b,'ring',g,s.metal(0x6a6e80));gown(b,c,g,8,w,0,None,5) ;tors(b,'egg',c,None,CL);arms(b,'ring',g,s.metal(0x6a6e80))
  with b.torso():s.g('ky');s.push((0,9,-7),rx(pi/2)@ry(P.t));s.cap((0,3,0),(0,-3,0),.9,.9,g);[s.tor((x*2.8,-4,0),2.4,.8,g,R=rx(pi/2)@rx(pi/2)) for x in(-1,1)];s.pop();gear(s,(0,9,6.4),3.4,g,P.t,rx(pi/2),8)
  with b.head(1.05):H(s,P,'mask',w,c,0x60c0ff,st=1);s.g('co');s.el((0,5,-1.4),(4.6,6,4),c,**CL);cap_(s,'mitre',c,g,9.4)
  s.push(b.shL+A(-1.4,2.4,0),ry(.4),.8);s.g('cw');s.el((0,3,-1),(2.6,3,4),k,k=1,**FE);s.cone((0,2,-4),(0,1,-9),1.8,.6,k);H(s,P,'bird',k,s.mat(0x8a8a98),0xff4040,nc=2) if 0 else s.push((0,4,1.4),I3,.7);H(s,P,'bird',k,s.mat(0x9a9aa8),0xff4040,nc=2);s.pop();s.pop()
  tool(s,'needle',b.hR,b.dR,g,k=1.,L_=16)
