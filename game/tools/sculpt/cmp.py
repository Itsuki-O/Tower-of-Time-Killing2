import sc,ctypes,time,sys
import go
from rigs import *
def ren(lib):
  sc.L=ctypes.CDLL(lib);fp=sc.fp;sc.L.render.argtypes=[ctypes.c_int,fp,fp,ctypes.c_float,ctypes.c_float,ctypes.c_float,ctypes.c_int,ctypes.c_int,ctypes.c_float,ctypes.c_float,ctypes.c_int,ctypes.POINTER(ctypes.c_ubyte),fp]
  o=[]
  for k in('B_empress','B_stormDragon','skel','slimeKing'):
    s=S();go.allE()[k](s,frames(0)[0][1]);t=time.time();r=render(s,sc=2.);o.append(r[0]);print(lib,k,len(s.p),round(time.time()-t,2))
  return o
a=ren('/tmp/hd/libold.so');b=ren('./libsculpt2.so')
for x,y in zip(a,b):print((np.abs(x.astype(int)-y).max(2)>8).mean(),(x[...,3]!=y[...,3]).sum())
