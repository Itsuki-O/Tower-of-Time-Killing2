import numpy as np,ctypes,math,os
from PIL import Image
L=ctypes.CDLL(os.path.join(os.path.dirname(os.path.abspath(__file__)),'libsculpt3.so'));fp=ctypes.POINTER(ctypes.c_float)
L.setface.argtypes=[ctypes.c_char_p,ctypes.c_int,ctypes.c_int,ctypes.c_float,ctypes.c_float,ctypes.c_float,fp,ctypes.c_float]
L.setedge.argtypes=[ctypes.c_float];L.setmask.argtypes=[ctypes.c_void_p]
L.render.argtypes=[ctypes.c_int,fp,fp,ctypes.c_float,ctypes.c_float,ctypes.c_float,ctypes.c_int,ctypes.c_int,ctypes.c_float,ctypes.c_float,ctypes.c_int,ctypes.POINTER(ctypes.c_ubyte),fp]
A=lambda *a:np.array(a,float)
FUR,SCALE,ROCK,PLATE,CLOTH,BARK,WART,FEATH,NOISE,CRACK,RIB=1,2,3,4,5,6,7,8,9,10,11
SPOTS,STRIPE,DOTS,VEIN,FLECK,VSTR,CHECK,GRAD,LINES=1,2,3,4,5,6,7,8,9
pi=math.pi;sin=math.sin;cos=math.cos
INTO=[False]
def rx(a):c,s=cos(a),sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a):c,s=cos(a),sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a):c,s=cos(a),sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
I3=np.eye(3)
def lerp(a,b,t):return np.asarray(a,float)*(1-t)+np.asarray(b,float)*t
def ik(a,c,l1,l2,pole):
  a,c=np.asarray(a,float),np.asarray(c,float);d=c-a;D=np.linalg.norm(d);D=min(D,(l1+l2)*.999);u=d/ (np.linalg.norm(d)+1e-9);x=(l1*l1-l2*l2+D*D)/(2*D);h=math.sqrt(max(0,l1*l1-x*x));p=np.asarray(pole,float);p=p-u*p.dot(u);p/=np.linalg.norm(p)+1e-9;return a+u*x+p*h
def basis(y,z=(0,0,1)):
  y=np.asarray(y,float);y/=np.linalg.norm(y);z=np.asarray(z,float);x=np.cross(y,z)
  if np.linalg.norm(x)<1e-4:x=np.cross(y,[1,0,0])
  x/=np.linalg.norm(x);z=np.cross(x,y);return np.array([x,y,z]).T
class S:
  DF=1.
  def __init__(s):s.p=[];s.m=[];s.mk={};s.T=[(I3,np.zeros(3),1.0)];s.grp=0;s.gn={};s.d=dict(k=0,disp=0,amp=0,f=.5)
  # ---- 材質
  def mat(s,c,spec=.15,gloss=12,emi=0,pat=0,pf=.2,pa=.6,pc=None,sss=0,metal=0,sh=None,hi=None,con=1.):
    key=repr((c,spec,gloss,emi,pat,pf,pa,pc,sss,metal,sh,hi,con))
    if key in s.mk:return s.mk[key]
    H=lambda h:np.array([(h>>16)&255,(h>>8)&255,h&255],float)
    b=H(c);l=b.max();sd=H(sh) if sh is not None else (b*.30*(2-con)+np.array([30,16,62])*.42);h=H(hi) if hi is not None else np.clip(b+(np.array([255,244,205])-b)*(.40 if l>90 else .26)*con+b*.12,0,255)
    s.m.append(list(sd)+list(b)+list(h)+[spec,gloss,emi,pat,pf,pa]+list(H(pc) if pc is not None else b*.5)+[sss,metal]);s.mk[key]=len(s.m)-1;return len(s.m)-1
  def metal(s,c=0xb8c0d0,**k):return s.mat(c,spec=.9,gloss=26,metal=.85,**k)
  def glow(s,c,e=1):
    r=[(c>>16)&255,(c>>8)&255,c&255];h=[int(x+(255-x)*.5) for x in r];return s.mat(c,emi=e,hi=h[0]<<16|h[1]<<8|h[2],sh=c)
  # ---- 座標
  def push(s,t=(0,0,0),R=I3,sc=1.):
    M,o,q=s.T[-1];s.T.append((M@R,o+M@(np.asarray(t,float)*q),q*sc));return s
  def pop(s):s.T.pop()
  def __enter__(s):return s
  def __exit__(s,*a):s.pop()
  def X(s,p):M,o,q=s.T[-1];return o+M@(np.asarray(p,float)*q)
  def g(s,n):s.grp=s.gn.setdefault(n,len(s.gn));return s
  def _add(s,t,m,params,c,R,k,op,disp,amp,f):
    q=s.T[-1][2];r=np.zeros(40,np.float32);r[0]=t;r[1]=m;r[2]=s.grp;r[3]=k*q;r[4]=op;r[5]=disp;r[6]=amp*q/s.DF**.6;r[7]=f/q*s.DF;r[8:8+len(params)]=params;r[36:39]=c;r[39]=R+amp*q*1.2+.3;s.p.append(r)
  def el(s,c,r,m,k=0,disp=0,amp=0,f=.5,R=None,op=0):
    M,o,q=s.T[-1];r=np.broadcast_to(np.asarray(r,float),3)*q;c=s.X(c);B=M@(R if R is not None else I3);s._add(0,m,list(c)+list(r)+list(B.T.flatten()),c,r.max(),k,op,disp,amp,f)
  def cap(s,a,b,r1,r2,m,k=0,disp=0,amp=0,f=.5,op=0):
    q=s.T[-1][2];a,b=s.X(a),s.X(b);s._add(1,m,list(a)+list(b)+[r1*q,r2*q],(a+b)/2,np.linalg.norm(a-b)/2+max(r1,r2)*q,k,op,disp,amp,f)
  def cone(s,a,b,r1,r2,m,k=0,disp=0,amp=0,f=.5,op=0,o=.3):
    q=s.T[-1][2];a,b=s.X(a),s.X(b);s._add(4,m,list(a)+list(b)+[r1*q,r2*q,min(o,r1*.9,r2*.9)*q],(a+b)/2,np.linalg.norm(a-b)/2+max(r1,r2)*q,k,op,disp,amp,f)
  def box(s,c,h,m,k=0,disp=0,amp=0,f=.5,R=None,o=.4,tp=0,op=0):
    M,_,q=s.T[-1];h=np.asarray(h,float)*q;c=s.X(c);B=M@(R if R is not None else I3);s._add(2,m,list(c)+list(h)+list(B.T.flatten())+[o*q,tp],c,np.linalg.norm(h)*(1+abs(tp)),k,op,disp,amp,f)
  def tor(s,c,Rr,r,m,k=0,disp=0,amp=0,f=.5,R=None,fl=1,op=0):
    M,_,q=s.T[-1];c=s.X(c);B=M@(R if R is not None else I3);s._add(3,m,list(c)+[Rr*q,r*q,fl]+list(B.T.flatten()),c,(Rr+r)*q,k,op,disp,amp,f)
  def tri(s,a,b,c,m,th=.35,k=0,disp=0,amp=0,f=.5,op=0):
    q=s.T[-1][2];a,b,c=s.X(a),s.X(b),s.X(c);ce=(a+b+c)/3;s._add(5,m,list(a)+list(b)+list(c)+[th*q],ce,max(np.linalg.norm(x-ce) for x in(a,b,c))+th*q,k,op,disp,amp,f)
  def bez(s,a,b,c,r0,r1,m,k=0,bul=0,disp=0,amp=0,f=.5,op=0):
    q=s.T[-1][2];a,b,c=s.X(a),s.X(b),s.X(c);ce=(a+b*2+c)/4;s._add(6,m,list(a)+list(b)+list(c)+[r0*q,r1*q,bul],ce,max(np.linalg.norm(x-ce) for x in(a,(a+b*2+c)/4,c,(a+b)/2,(b+c)/2))+max(r0,r1)*q*(1+max(0,bul)),k,op,disp,amp,f)
  # 眼: くぼみ+白目/光る瞳+ハイライト
  def eye(s,c,r,iris,look=(0,0,1),glow=1,slit=False,lid=None,white=0xe8e4d8):
    c=np.asarray(c,float);l=np.asarray(look,float);l/=np.linalg.norm(l);dk=s.mat(0x120c16,spec=0)
    if glow:s.el(c-l*r*.15,r*1.3,dk);s.el(c+l*r*.35,r,s.glow(iris))
    else:
      s.el(c-l*r*.1,r*1.22,dk);s.el(c+l*r*.25,r,s.mat(white,spec=.6,gloss=30));s.el(c+l*r*.72,r*.68,s.mat(iris,spec=.5));s.el(c+l*r*1.12,(r*.18 if slit else r*.36,r*.5 if slit else r*.36,r*.36),dk)
      s.el(c+l*r*1.2+np.array([-.3,.42,0])*r,r*.2,s.glow(0xffffff))
    if lid is not None:s.el(c+np.array([0,r*.75,0])-l*r*.1,(r*1.45,r*.6,r*1.3),lid)
  def arr(s):
    o=sorted(range(len(s.p)),key=lambda i:(s.p[i][2],s.p[i][4]));return np.array([s.p[i] for i in o],np.float32),np.array(s.m,np.float32)
def bounds(P,yaw,elev):
  ca,sa,ce,se=cos(yaw),sin(yaw),cos(elev),sin(elev);q=P[P[:,4]==0];x,y,z,r=q[:,36],q[:,37],q[:,38],q[:,39];X=-x*ca+z*sa;Z=x*sa+z*ca;Y=y*ce-Z*se;return (X-r).min(),(X+r).max(),(Y-r).min(),(Y+r).max()
EDGE=[.8]
def render(s,yaw=pi/4,elev=.38,sc=1.5,tones=9):
  P,M=s.arr();x0,x1,y0,y1=bounds(P,yaw,elev);W=int((x1-x0)*sc)+6;H=int((y1-y0)*sc)+6;ox=-x0*sc+3;oy=y1*sc+3
  if INTO[0]:ox=float(np.ceil(ox));oy=float(np.ceil(oy));W+=1;H+=1  # コマごとに点の格子がずれないよう、基準を整数にそろえる
  out=np.zeros((H,W,4),np.uint8);P=np.ascontiguousarray(P);M=np.ascontiguousarray(M)
  L.setedge(EDGE[0]);px=getattr(s,'px',None)
  if getattr(s,'face',None):b,w,h,u,v_,pp,m,r=s.face;L.setface(b,w,h,u,v_,pp,m.ctypes.data_as(fp),r)
  else:L.setface(None,0,0,0,0,1,None,4)
  mk=np.zeros((H,W),np.uint8);L.setmask(mk.ctypes.data_as(ctypes.c_void_p) if px else None)
  L.render(len(P),P.ctypes.data_as(fp),M.ctypes.data_as(fp),yaw,elev,sc,W,H,ox,oy,tones,out.ctypes.data_as(ctypes.POINTER(ctypes.c_ubyte)),None);L.setmask(None)
  if px:
    import dotface;dotface.stamp(out,mk,px,s.face[6],yaw,elev,sc,ox,oy)
  return out,ox,oy
def show(ims,path,z=3,bg=(58,60,74,255),cols=8):
  ims=[Image.fromarray(i) if not isinstance(i,Image.Image) else i for i in ims];ims=[i.crop(i.getbbox() or(0,0,1,1)) for i in ims];rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
  W=max(sum(i.width+6 for i in r) for r in rows);H=sum(max(i.height for i in r)+6 for r in rows);c=Image.new('RGBA',(W,H),bg);y=0
  for r in rows:
    h=max(i.height for i in r);x=0
    for i in r:c.alpha_composite(i,(x,y+h-i.height));x+=i.width+6
    y+=h+6
  c.resize((W*z,H*z),0).save(path);return c.size
