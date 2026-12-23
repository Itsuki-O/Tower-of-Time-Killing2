import sys,importlib,json,time
from rigs import *
from multiprocessing import Pool
def allE():
  E={}
  for m in('e1','e2','e3','e4','e5'):
    try:E.update(importlib.import_module(m).E)
    except ModuleNotFoundError as e:
      if e.name!=m:raise
  return E
def one(a):
  n,i=a;s=S();P=frames(0)[i][1];
  try:allE()[n](s,P);return render(s)[0]
  except Exception as e:import traceback;print(n,i,traceback.format_exc()[-400:]);return np.zeros((4,4,4),np.uint8)
if __name__=='__main__':
  E=allE();ks=[k for k in(sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else E)];fi=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [0]
  t=time.time()
  with Pool(2) as p:o=p.map(one,[(k,i) for k in ks for i in fi],1)
  print(len(ks),show(o,sys.argv[1],z=int(sys.argv[4]) if len(sys.argv)>4 else 2,cols=int(sys.argv[5]) if len(sys.argv)>5 else 11),round(time.time()-t,1))
