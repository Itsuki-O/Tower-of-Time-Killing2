# 録音ひとつひとつが、名前どおりの音か(名札の付けまちがい・雑音まじり)を調べ、だめな物を bad.json に書く
import json,numpy as np
from samples import *
def one(r):
  x,sr=load(ROOT+r['p']);y=x.mean(0);a=r['on']+int(.05*sr);L=32768 if r['d']>1.2 else 11025;s=y[a:a+L];s=np.pad(s,(0,L-len(s)));S=np.abs(np.fft.rfft(s*np.hanning(L),1<<18));f=lambda q:np.interp(q*(1<<18)/sr,np.arange(len(S)),S);h=np.arange(1,9);w=np.array([1,.9,.8,.7,.6,.5,.4,.3]);m0=r['m']
  sc={}
  for c in np.arange(-13,13.01,.1):
    f0=440*2**((m0+c-69)/12);sc[round(float(c),1)]=float(np.sum(np.sqrt(f(f0*h)+1e-9)*w)-.62*np.sum(np.sqrt(f(f0*(h[:6]-.5))+1e-9)*w[:6]))
  b=max(sc,key=sc.get);near=max(v for k,v in sc.items() if abs(k)<=.4);oc=max(v for k,v in sc.items() if abs(abs(k)-12)<=.4)
  return r['p'],r['i'],r['m'],b,round(max(near,oc)/sc[b],2)
if __name__=='__main__':
  J=json.load(open(IDX))
  with Pool(2) as P:R=P.map(one,J,8)
  bad=[x for x in R if x[4]<.9 or (abs(x[3])>.5 and abs(abs(x[3])-12)>.5 and x[4]<.97)];print(len(R),'中',len(bad))
  for x in bad:print(x[1],x[0].split('/')[-1],x[2],'ずれ',x[3],x[4])
  json.dump([x[0] for x in bad],open('/home/claude/work/snd2/bad.json','w'))
