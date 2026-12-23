# 曲の演奏と仕上げ: 音符→楽器→残響→音量そろえ→mp3。終わりの余韻を頭に回りこませ、切れ目なく繰り返せるようにする
import re,sys,os,subprocess,json
from multiprocessing import Pool
from inst import *
from songs import S,SC
PERC={'piano','harp','lute','koto','harpsi','pizz','cbass','celesta','mbox','glock','bell','marimba','timp'}
_ref={}
def ref(i):
  if i not in _ref:
    y=INST[i](62 if i not in('bowbass','cbass','timp') else 42,.8,.8);_ref[i]=(.42/np.abs(y).max()) if i in PERC else .13/np.sqrt((y[:int(.8*SR)]**2).mean())
  return _ref[i]
@lru_cache(4000)
def nt(i,m,d,v):return INST[i](m,d,v)*ref(i)
def chord(tok,sc):
  m=re.match(r"([b#]?)([1-7])(M7|M|m|7|)$",tok);a,d,q=m.groups();d=int(d)-1;r=sc[d]+(-1 if a=='b' else 1 if a=='#' else 0)
  if q in('M','M7'):c=[0,4,7]+([10] if q=='M7' else [])
  elif q=='m':c=[0,3,7]
  else:c=[(sc[(d+k)%7]+12*((d+k)//7))-sc[d] for k in((0,2,4,6) if q=='7' else (0,2,4))]
  return r%12 if r>=0 else r+12,[r+x for x in c]
def parse(s,sc):
  # → [(開始, 長さ, 半音)] (単位は8分音符)
  out=[];t=0.;u=1.
  for m in re.finditer(r"([b#]?[1-7][',]*)|(-)|(\.)|(\()|(\))",s):
    a,dash,rest,op,cl=m.groups()
    if op:u=.5
    elif cl:u=1.
    elif dash:out[-1][1]+=u;t+=u
    elif rest:t+=u
    else:
      ac=(-1 if a[0]=='b' else 1 if a[0]=='#' else 0);k=int(re.search('[1-7]',a)[0])-1;out.append([t,u,sc[k]+ac+12*(a.count("'")-a.count(','))]);t+=u
  return out,t
def voice(pcs,c,n=3):
  # 和音を中心の高さ c の近くに、なめらかに並べる
  return sorted(min((p%12+12*o for o in range(1,9)),key=lambda x:abs(x-c-i*3.2)) for i,p in enumerate(pcs[:4] if n>3 else pcs))
def arpnotes(pcs,c):
  b=sorted({p%12 for p in pcs});L=[x+12*o for o in range(2,9) for x in b if x+12*o>=c-6];return L[:8]
def check(n):
  s=S[n];bad=0;sc=SC[s['scale']]
  for th,(ch,ml) in s['T'].items():
    bars=ml.split();cs=ch.split();assert len(bars)==len(cs)==8,(n,th,len(bars),len(cs))
    for i,(b,c) in enumerate(zip(bars,cs)):
      ns,t=parse(b,sc);assert t==s['m'],(n,th,i,b,t);r,pc=chord(c,sc);pc={x%12 for x in pc}
      for a,l,p in ns:
        if a in((0,4) if s['m']==8 else (0,3)) and p%12 not in pc and l>=1:bad+=1;print('  ',n,th,i+1,b,'音',p%12,'和音',c,sorted(pc))
  return bad
def play(n):
  s=S[n];sc=SC[s['scale']];u=60/s['bpm']/2;m=s['m'];bars=8*len(s['form']);N=int(round(bars*m*u*SR));dry=np.zeros((2,N+8*SR));wet=np.zeros((2,N+8*SR));R=np.random.RandomState(len(n)*7+3)
  def put(y,t,g,pan,rv):
    i=max(0,int(t*SR));a=(pan+1)*np.pi/4;L,Q=np.cos(a)*1.2*g,np.sin(a)*1.2*g;e=min(len(y),dry.shape[1]-i);dry[0,i:i+e]+=y[:e]*L;dry[1,i:i+e]+=y[:e]*Q;wet[0,i:i+e]+=y[:e]*L*rv;wet[1,i:i+e]+=y[:e]*Q*rv
  hum=lambda x=.006:R.randn()*x
  tot=len(s['form'])
  for si,(th,lay) in enumerate(s['form']):
    cs=s['T'][th][0].split();ml=s['T'][th][1].split();t0=si*8*m*u;key=s['key'];base=key+12*round((62-key)/12) # 旋律は中央のドの近くから
    mel=[(b*m+a,l,p) for b,w in enumerate(ml) for a,l,p in parse(w,sc)[0]];C=[chord(c,sc) for c in cs];sw=lambda q:(s['sw']*2 if abs(q%2-1)<.01 else 0)
    for ly in lay:
      k,ins,v=ly[:3]
      if k=='lead' or k=='harm':
        o,pan=ly[3],ly[4]
        for i,(a,l,p) in enumerate(mel):
          if k=='harm':
            r,pc=C[int(a//m)];pcs={x%12 for x in pc};p=next((p-d for d in range(3,10) if (p-d)%12 in pcs),p-12)
          mm=base+p+o;fr=a/(8*m);dy=.72+.2*np.sin(np.pi*fr)+(.07 if a%m==0 else 0)+(.05 if l>=3 else 0);d=l*u*(.94 if ins not in PERC else 1)
          put(nt(ins,mm,round(d,3),round(min(1,dy),1)),t0+(a+sw(a))*u+hum(.005),v*dy*1.05,pan+(.0 if k=='lead' else .22),s['rev']*1.05)
      elif k=='guide':
        c,pan=ly[3],ly[4];last=c
        for b,(r,pc) in enumerate(C):
          q=pc[1] if b%2==0 else pc[-1];mm=min((key%12+q%12+12*o for o in range(2,9)),key=lambda x:abs(x-(last+c)/2));last=mm
          put(nt(ins,mm,round(m*u*.96,3),.6),t0+b*m*u+hum(),v*.85,pan-.25,s['rev']*1.2)
      elif k=='pad':
        c,pan=ly[3],ly[4]
        for b,(r,pc) in enumerate(C):
          vs=voice([(key+x)%12 for x in pc],c) if ins!='bowbass' else [key+r-12*((key+r)//12)+36]
          for j,x in enumerate(vs):put(nt(ins,x,round(m*u,3),.6),t0+b*m*u+hum(.01),v*.62*(.85+.15*np.sin(np.pi*b/7)),pan+(j-1)*.42,s['rev']*1.25)
      elif k=='arp':
        pat,c,pan,un=ly[3:];st=un/2;nn=int(m/st)
        for b,(r,pc) in enumerate(C):
          L=arpnotes([(key+x)%12 for x in pc],c)
          for i in range(nn):
            q=pat[i%len(pat)]
            if q=='.':continue
            a=i*st;ac=1 if i%(4 if un==1 else 2)==0 else .74;put(nt(ins,L[min(int(q),len(L)-1)],round(st*u*(1.5 if ins in PERC else .9),3),round(.55+.3*ac,1)),t0+(b*m+a+sw(a))*u+hum(.004),v*ac,pan+R.randn()*.05,s['rev']*.9)
      elif k=='bass':
        pat=ly[3]
        for b,(r,pc) in enumerate(C):
          i=0
          while i<len(pat):
            q=pat[i];j=i+1
            while j<len(pat) and pat[j]=='-':j+=1
            if q in '1358':
              x={'1':pc[0],'3':pc[1],'5':pc[2],'8':pc[0]+12}[q];mm=key+x;mm-=12*((mm-28)//12)
              if ins in('organ','pizz'):mm+=12
              put(nt(ins,mm,round((j-i)*u*.93,3),.8),t0+(b*m+i)*u+hum(.004),v*(1.05 if i==0 else .85),0,s['rev']*.45)
            i=j
      elif k=='drum':
        pat,pan=ly[3],ly[4]
        for b in range(8):
          for i,q in enumerate(pat[:m*2]):
            if q=='.':continue
            g=v*(1 if q=='x' else .5)*(1.1 if i==0 else .92+R.rand()*.12);t=t0+(b*m+i*.5+sw(i*.5))*u+hum(.003)
            if ins=='timp':mm=key+C[b][0];mm-=12*((mm-36)//12);put(nt('timp',mm,.8,.8),t,g*1.5,.1,s['rev'])
            else:put(drum(ins),t,g*.6,pan,s['rev']*.7)
      elif k=='hit':
        b,bt=ly[3],ly[4];y=drum(ins);t=t0+(b*m+bt)*u;t=t+(m-bt)*u-2.05 if ins=='swell' else t;put(y,max(0,t),v*.7,-.1,s['rev'])
  # 余韻を頭へ回す
  for q in(dry,wet):
    tl=q[:,N:].copy();q[:,:tl.shape[1]]+=tl
  dry=dry[:,:N];wet=wet[:,:N]
  # 残響: 早い反射+高い音から先に消える響き(輪になるように畳みこむ)
  n_=int(3.4*SR);t=T(n_);Rr=np.random.RandomState(99);out=np.zeros_like(dry);rt=1.1+2.6*s['rev']
  for c in(0,1):
    ir=np.zeros(n_)
    for lo,hi,q in((90,500,1.),(500,2200,.85),(2200,7000,.42)):ir+=svf(svf(Rr.randn(n_),hi),lo,.7,'hp')*np.exp(-6.9*t/(rt*q))
    ir*=np.clip(t/.018,0,1);ir/=np.sqrt((ir**2).sum())
    for k in range(9):ir[int(SR*(.011+.0087*k+Rr.rand()*.006))]+=.16*(.85**k)*(1 if Rr.rand()>.4 else -1)
    I_=np.fft.rfft(np.pad(ir,(0,N-n_)));src=wet[c]*.8+wet[1-c]*.2;out[c]=dry[c]+np.fft.irfft(np.fft.rfft(src)*I_,N)*1.5
  # 仕上げ: 低すぎる音を切り、耳に痛い帯域を少しおさえ、音量をそろえる
  F=np.fft.rfftfreq(N,1/SR);Pw=np.abs(np.fft.rfft(out[0]+out[1]))**2;low=Pw[F<150].sum()/Pw.sum();ls=min(1,(.36/max(low,.01))**.5*1.0);shelf=(ls+(1-ls)/(1+(130/np.maximum(F,1))**4))*(1+.75/(1+(3000/np.maximum(F,1))**3));eq=shelf*1/(1+(32/np.maximum(F,1))**4)*(1+.18*np.exp(-((np.log2(np.maximum(F,1)/110))**2)/.5))*(1-.2*np.exp(-((np.log2(np.maximum(F,1)/3300))**2)/.25))*1;out=np.array([np.fft.irfft(np.fft.rfft(x)*eq,N) for x in out])
  mid=(out[0]+out[1])/2;sd=(out[0]-out[1])/2*1.15;out=np.array([mid+sd,mid-sd]);k=np.array([1.])
  w=1/(1+(120/np.maximum(F,1))**2)*(1+.58/(1+(1700/np.maximum(F,1))**4));kw=np.array([np.fft.irfft(np.fft.rfft(x)*w,N) for x in out]);rms=np.sqrt((kw**2).mean()*2);g=10**(-17/20)/rms;l,r=limiter(out[0]*g,out[1]*g,.84);y=np.array([l,r]);q=np.abs(y);return np.where(q>.78,np.sign(y)*(.78+.16*np.tanh((q-.78)/.16)),y),N
OUT='/home/claude/work/snd/out/'
def job(n):
  import json as J
  if os.path.exists('gain.json'):
    for (th,ly),g in zip(S[n]['form'],J.load(open('gain.json'))[n]):
      for i,x in enumerate(ly):
        if x[0]=='lead' or (x[0]=='harm' and g>1):ly[i]=(x[0],x[1],x[2]*g)+x[3:]
  y,N=play(n);p=int(.12*SR);z=np.concatenate([y[:,-p:],y,y[:,:p]],1);os.makedirs(OUT,exist_ok=True);np.save(OUT+n+'.npy',y.astype(np.float32))
  subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a','5','-joint_stereo','1',OUT+f'bgm_{n}.mp3'],input=z.T.astype(np.float32).tobytes(),check=True)
  return n,N/SR,float(np.abs(y).max()),float(np.sqrt((y**2).mean())),os.path.getsize(OUT+f'bgm_{n}.mp3')
if __name__=='__main__':
  L=sys.argv[1:] or list(S)
  print('強拍で和音から外れる音',sum(check(n) for n in L))
  with Pool(2) as p:
    r=p.map(job,L,1)
  for q in r:print('%-9s %5.1f秒 最大%.2f 実効%.3f %dKB'%(q[0],q[1],q[2],q[3],q[4]/1024))
  json.dump({q[0]:round(q[1],6) for q in r},open(OUT+'len.json','w'));print('計',sum(q[4] for q in r)/1e6,'MB')
