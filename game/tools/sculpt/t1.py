from sc import *;import time
def wolf(c=0x8a94a8,c2=0xd8dce4,eye=0x7ae0ff):
  s=S();F=s.mat(c,pat=GRAD,pf=0);B=s.mat(c2);D=s.mat(0x3a3e50);bone=s.mat(0xe8dcc0,spec=.4)
  fur=dict(disp=FUR,amp=1.5,f=.75)
  s.g('body')
  s.el((0,25,9),(8.5,10.5,10),F,k=5,R=rx(pi/2),**fur);s.el((0,24.5,-3),(7,12,8.5),F,k=6,R=rx(pi/2),**fur);s.el((0,25,-14),(7,8,8),F,k=6,R=rx(pi/2),**fur)
  s.el((0,20,2),(5.5,11,6),B,k=5,R=rx(pi/2),**fur)
  s.cap((0,29,13),(0,37,22),9,6.5,F,k=6,**dict(fur,amp=2.4,f=.55))
  for i,(z,y) in enumerate([(16,38),(10,35),(4,33.5),(-2,32.5)]):
    s.bez((0,y-4,z),(0,y+3,z-4),(0,y+5-i*.6,z-11),4.5-i*.4,.3,D,k=2,**dict(fur,f=.5))
  # 頭
  s.g('head');s.push((0,40,25),rx(.12))
  s.el((0,0,0),(6,5.6,6.6),F,k=3,disp=FUR,amp=.7,f=.8);s.cap((0,-1.4,4),(0,-2.6,13),3.9,2.5,F,k=3);s.el((0,.6,8),(2.2,1.8,5),F,k=2)
  s.cap((0,-5,3),(0,-6.6,11),2.6,1.6,B,k=1.5);s.el((0,-1.4,14.6),(1.5,1.2,1.2),s.mat(0x181420,spec=.8,gloss=20))
  for x in(-1,1):
    s.el((x*4.6,-2.4,1),(3,4.5,4),B,k=3,disp=FUR,amp=1.2,f=.7)
    s.bez((x*3.6,3.5,-1),(x*5,9,-2),(x*5.2,12.5,-3.5),2.6,.3,F,k=1.6);s.el((x*4.3,6.6,.6),(1.1,2.8,.8),s.mat(0x7a5560))
    s.eye((x*3.5,1.1,4.6),1.15,eye,(x*.5,.05,1));s.cap((x*1.6,1.9,6.6),(x*4.8,3.7,3.2),1.05,.9,D,k=1)
    for i in range(3):s.cone((x*(1.9-i*.1),-4.3+i*.1,11.8-i*2.6),(x*(1.8-i*.1),-6.3+i*.5,11.9-i*2.6),.55,.08,bone)
    s.cone((x*1.4,-6,10.4),(x*1.5,-4,10.7),.5,.08,bone)
  s.pop()
  for n,(x,z,fz) in enumerate([(-5,10,12),(5,10,8),(-5,-14,-16),(5,-14,-12)]):
    s.g('leg%d'%n);fr=n<2;hip=A(x,22 if fr else 23,z);ft=A(x*1.05,1.8,fz);kn=ik(hip,ft,11,11.5,(0,0,-1 if fr else 1))
    if not fr:
      hk=ft+A(0,8,-4);kn=ik(hip,hk,10,8.5,(0,0,1));s.cap(hip,kn,5.2,3.2,F,k=2,**fur);s.cap(kn,hk,2.9,1.7,F,k=1.5,disp=FUR,amp=.6,f=.8);s.cap(hk,ft,1.7,1.6,B,k=1.5)
    else:s.cap(hip,kn,4.6,2.6,F,k=2,**fur);s.cap(kn,ft,2.4,1.7,B,k=1.5,disp=FUR,amp=.4,f=.8)
    s.el(ft+A(0,-.1,1.4),(2.5,1.7,3.4),B,k=1.2)
    for i in(-1,0,1):s.cone(ft+A(i*1.3,-.4,3.8),ft+A(i*1.5,-1.3,5.6),.55,.1,D)
  s.g('tail');s.bez((0,28,-20),(0,34,-34),(0,20,-42),3.2,1,F,k=2,bul=1.1,**dict(fur,amp=2.2,f=.45));s.el((0,22,-40),(1.8,1.8,3),B,k=2,disp=FUR,amp=1)
  return s
def slime(c=0x46b85a):
  s=S();m=s.mat(c,spec=.95,gloss=40,sss=.8,pat=GRAD,pf=0);d=s.mat(0x2a7a48,spec=.8,gloss=30,sss=.6);k=s.mat(0x0e2418,spec=.6);bone=s.mat(0xe6dcc0)
  s.g('a');s.el((0,9,0),(15,11,14),m,k=5);s.el((0,17,-1),(10,9,9.5),m,k=6);s.bez((0,22,-1),(0,30,-2),(5,33,-5),5,.8,m,k=5)
  import random;R=random.Random(4)
  for i in range(11):
    a=i/11*2*pi;r=15+R.random()*4;s.el((sin(a)*r,1.6,cos(a)*r),(4+R.random()*2,2,4),m,k=5)
  for a in(.3,1.4,-1.1,2.6,-2.3):s.bez((sin(a)*11,16,cos(a)*10),(sin(a)*15.5,13,cos(a)*14.5),(sin(a)*16,6,cos(a)*15),2,1.6,m,k=2.5)
  for i in range(9):
    a=R.random()*6.28;y=6+R.random()*13;r=13.6*math.sqrt(max(.05,1-((y-10)/13)**2));s.el((sin(a)*r,y,cos(a)*r),.8+R.random()*1.3,m,k=.5)
  s.el((0,7.4,14),(6.5,2.6,4),k,k=.8,op=1)
  for i in range(-3,4):s.cone((i*1.7,9.6,13.2-abs(i)*.4),(i*1.7,7.4,14-abs(i)*.4),.8,.1,bone)
  for x in(-1,1):s.eye((x*5.6,14.4,10.6),2.5,0xffd040,(x*.35,.05,1),glow=0,slit=True,white=0xf4f0c0);s.cap((x*2.6,17,12.2),(x*8.4,19,8),1.5,1.1,d,k=1.5)
  return s
if __name__=='__main__':
  t=time.time();o=[]
  for f in(wolf,slime):
    for sc in(1.5,):o.append(render(f(),sc=sc)[0])
  print(time.time()-t);o.append(render(wolf(),sc=3)[0]);o.append(render(slime(),sc=3)[0]);print(show(o,'t1.png',z=4,cols=4))
