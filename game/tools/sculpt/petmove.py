# お供の動きを新しく: 息づかい・走る・飛びかかる・特技・ひるむ・気絶・起きる・よろこぶ
from pets import *
from multiprocessing import Pool
TAU=2*pi
def ss(k):k=max(0,min(1,k));return k*k*(3-2*k)
def frame(a):
  k,P,rt=a;f=E[k];s=S();x,y,z,rX,rY,rZ,cy=rt
  # からだの中心 cy を軸に傾ける
  R=ry(rY)@rz(rZ)@rx(rX);c=np.array([0,cy,0.]);o=c+np.array([x,y,z])-R@c;s.push(tuple(o),R);f(s,P);s.pop()
  r,ox,oy=render(s,pi/4,.38,1.5*1.12);r=outline(np.pad(r,((2,2),(2,2),(0,0))));b=Image.fromarray(r).getbbox();return r[b[1]:b[3],b[0]:b[2]],b[0]-ox-2,b[1]-oy-2
FLY={'hotaru','kiraboshi','kogane','hinoko'}
def seq(k):
  I=lambda t:Pose('idle',t%1);W=lambda t:Pose('walk',t%1);C=8.;F=k in FLY;hv=2.2 if F else 0
  o={}
  o['idle']=([(k,I(i/8),(0,.35*sin(TAU*i/8)*(3 if F else 1),0,.025*sin(TAU*i/8+.6),0,.02*sin(TAU*i/8),C)) for i in range(8)],150)
  L=[]
  for i in range(10):
    t=i/10;b=abs(sin(TAU*t));L.append((k,W(t),(0,b*(3.4 if not F else 1.2),0,.10+.10*cos(2*TAU*t),0,.05*sin(TAU*t),C)))
  o['walk']=(L,52)
  key=lambda K,n,ms,ph=lambda u:I(u):([(k,ph(i/(n-1)),tuple(float(np.interp(i/(n-1),[q[0] for q in K],[q[1][j] for q in K])) for j in range(7))) for i in range(n)],ms)
  z=(0,0,0,0,0,0,C)
  o['attack']=key([(0,z),(.22,(0,-.6,-3.2,-.30,0,0,C)),(.42,(0,5.5+hv,3,.42,0,0,C)),(.6,(0,1.2,5.4,.62,0,0,C)),(.78,(0,0,2.4,.12,0,0,C)),(1,z)],8,46,lambda u:W(.1+u*.6))
  o['skill']=key([(0,z),(.2,(0,-.8,-1.4,.22,0,0,C)),(.42,(0,8,0,-.42,.2,0,C)),(.62,(0,9.4,0,-.30,TAU*.5,0,C)),(.82,(0,3,0,.1,TAU,0,C)),(1,(0,0,0,0,TAU,0,C))],11,58,lambda u:W(u))
  o['hurt']=key([(0,(0,1.4,-2.4,-.46,0,.18,C)),(.4,(0,0,-3.4,-.24,0,.1,C)),(1,z)],4,64)
  o['down']=key([(0,(0,2,-2,-.5,0,.3,C)),(.35,(0,1.2,-1,-.2,0,1.0,C)),(.6,(0,-1.4,0,0,0,1.5,C)),(.75,(0,-.6,0,0,0,1.4,C)),(1,(0,-1.4,0,0,0,1.5,C))],7,80,lambda u:I(0))
  o['getup']=key([(0,(0,-1.4,0,0,0,1.5,C)),(.3,(0,-.8,0,0,0,1.2,C)),(.5,(0,1.6,0,0,0,.4,C)),(.66,(0,0,0,.2,0,-.2,C)),(.82,(0,0,0,-.06,0,.14,C)),(1,z)],8,72,lambda u:I(u))
  o['happy']=key([(0,z),(.14,(0,-.7,0,.14,0,0,C)),(.3,(0,7,0,-.2,0,.22,C)),(.46,(0,0,0,.1,0,0,C)),(.6,(0,8,0,-.2,0,-.22,C)),(.78,(0,0,0,.12,0,0,C)),(1,z)],12,62,lambda u:W(u*2))
  return o
if __name__=='__main__':
  M=json.load(open(G+'sprites_hd/meta.json'));V=[]
  with Pool(2) as pl:
    for k in E:
      o=seq(k);F=[];A={}
      for n,(L,ms) in o.items():A[n]=[[len(F)+i,ms] for i in range(len(L))];F+=L
      n0=len(F);R=pl.map(frame,F,4)+[shot(E[k],Pose('idle',i/4),1.5*1.12,0) for i in range(4)];Cc,m=sheet(R,16);Image.fromarray(Cc).save(G+f'sprites_hd/pet5_{k}.webp',lossless=True);q=M['pet_'+k];q.update(m);q['anims']=A;q['layout']={'idle':[c for c,_ in A['idle']],'walk':[c for c,_ in A['walk']],'idle_f':[n0+i for i in range(4)]};q['file']='pet5_'+k;V.append([Image.fromarray(R[j][0]) for j in(0,9,13,20,21,22,23,28,30,32,38,43,45,50,55,58,62)]);print(k,len(R),Cc.shape,flush=True)
  open(G+'sprites_hd/meta.json','w').write(json.dumps(M,separators=(',',':'),default=float))
  m=json.load(open(G+'sprites_hd/manifest.json'));m['files']=sorted(set(m['files'])|{f'pet5_{k}.webp' for k in E});json.dump(m,open(G+'sprites_hd/manifest.json','w'),separators=(',',':'))
  o=Image.new('RGB',(17*72,12*64),(84,76,104))
  for j,r in enumerate(V):
    for i,im in enumerate(r):o.paste(im,(i*72+36-im.width//2,j*64+60-im.height),im)
  o.resize((o.width*2,o.height*2),0).save('/tmp/qa/pet.png')
