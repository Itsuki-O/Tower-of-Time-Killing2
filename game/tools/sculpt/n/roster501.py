# 新しい501体の名簿を作る。階層・体力・編成はそのまま、名前・説明・姿・動き・技を新デザインに差しかえる
import sys,importlib,glob,os,json,re,hashlib,copy,colorsys,collections;sys.path[:0]=['/home/claude/work/sculpt','/home/claude/work/sculpt/n']
from lib import ALL
for f in sorted(glob.glob('/home/claude/work/sculpt/n/d_*.py')):importlib.import_module(os.path.basename(f)[:-3])
G='/home/claude/tower-of-time-killing2/game/public/';OLD=G+'data/roster_old.json';CUR=G+'data/roster.json'
if not os.path.exists(OLD):open(OLD,'w').write(open(CUR).read())
R=json.load(open(OLD));E=R['enemies'];SL=json.load(open('/home/claude/work/sculpt/n/slots.json'));MT=json.load(open(G+'sprites_hd/n/meta.json'))
STC=dict(burn=0xff7a30,poison=0x9ae050,slow=0x90d8ff,shock=0xffe850,curse=0xb070ff,bleed=0xff4868)
def rnd(key,a=.93,b=1.07):return a+(b-a)*(int(hashlib.md5(key.encode()).hexdigest()[:8],16)/0xffffffff)
def tint(c,key,am=.03):
  h,l,s=colorsys.rgb_to_hls((c>>16)/255,(c>>8&255)/255,(c&255)/255);h=(h+(rnd(key,-am,am)))%1;l=min(.85,max(.35,l));r,g,b=colorsys.hls_to_rgb(h,l,s);return round(r*255)<<16|round(g*255)<<8|round(b*255)
def one(tok,key,boss,col,power):
  mm=re.match(r'^([dcratsahbljkpqwvxyRBWSHzhl])([\d.,a-z]*)(?:!(\w+))?$',tok);assert mm,(key,tok);c,arg,st=mm.groups();A=[x for x in arg.split(',') if x];f=[float(x) for x in A if re.match(r'^[\d.]+$',x)];w=[x for x in A if not re.match(r'^[\d.]+$',x)]
  J=lambda v,i:round(v*rnd(key+str(i)),2);F=lambda i,dv:f[i] if len(f)>i else dv
  B=lambda b_,m_:b_ if boss else m_
  o={};D=B(15,10)
  if c=='d':L=J(F(0,6),1);o=dict(shape='rect',len=L,wid=J(F(1,1.4),2),wind=J(B(.8,.65),3),dash=round(min(.55,max(.24,L*.05)),2),dspd=round(min(24,L/max(.24,min(.55,L*.05))*1.15),1),dmg=D,kb=B(9,6),rec=B(.9,.85),cd=B(4.4,3),range=round(max(2.4,L*.95),2))
  elif c=='c':L=J(F(0,2.6),1);o=dict(shape='cone',len=L,arc=J(F(1,1.8),2),wind=J(B(.72,.58),3),dmg=D,kb=B(7,5),rec=.7,cd=B(3,2.2),range=round(L*.92,2))
  elif c=='r':L=J(F(0,3),1);o=dict(shape='rect',len=L,wid=J(B(1.7,1),2),wind=J(B(.7,.55),3),dmg=D+1,kb=6,rec=.65,cd=B(2.9,2.1),range=round(L*.95,2))
  elif c=='a':r=J(F(0,2),1);o=dict(kind='aoe',shape='circle',at='self',rad=r,wind=J(B(.9,.75),3),dmg=D+2,kb=9,rec=.8,cd=B(4.6,3.6),range=round(r+.4,2))
  elif c=='t':o=dict(kind='aoe',shape='circle',at='target',rad=J(F(0,1.4),1),multi=int(F(1,1)),wind=J(B(.95,.85),3),dmg=D+1,kb=6,rec=.7,cd=B(5,4),range=B(18,9))
  elif c=='s':n=int(F(0,1));o=dict(kind='shot',shape='rect',n=n,spread=round(F(1,.2),3),spd=J(B(10.5,9.5),1),size=J(.42 if n>4 else .5,2),wind=J(B(.7,.62),3),dmg=B(10,8),rec=.5,cd=B(3.4,2.8),len=9,range=B(14,9))
  elif c=='h':o=dict(kind='shot',shape='rect',n=int(F(0,1)),spread=.5,spd=J(6.6,1),home=1.5,life=3,size=J(.55,2),wind=J(.75,3),dmg=B(10,8),rec=.5,cd=B(4.4,3.6),len=8,range=B(15,10))
  elif c=='b':L=J(F(0,9),1);o=dict(kind='beam',shape='rect',len=L,wid=J(B(1.7,1),2),wind=J(B(.95,.95),3),dmg=D+2,rec=.7,cd=B(5,4.4),range=round(L*.95,1))
  elif c=='l':o=dict(kind='lob',shape='circle',at='target',rad=J(B(1.7,1.4),1),multi=int(F(0,1)),flight=J(.62,2),wind=J(.75,3),dmg=D,rec=.55,cd=B(4.2,3.8),min=2.4,range=B(16,9.5))
  elif c=='p':z=(w or ['curse'])[0];o=dict(kind='place',shape='circle',at='target',multi=int(F(0,1)),rad=J(B(1.5,1.3),1),wind=.8,dmg=B(8,6),rec=.45,cd=B(6.4,5),range=B(18,9),hz=dict(type={'burn':'fire','slow':'ice','poison':'poison','curse':'curse','bleed':'curse','shock':'curse'}.get(z,'curse'),r=J(B(1.5,1.3),1),life=B(5,4),dmg=2,st=z));st=st or z
  elif c=='j':o=dict(kind='leap',shape='circle',at='target',rad=J(F(0,1.8),1),flight=J(B(.6,.52),2),wind=J(B(.85,.7),3),dmg=D+2,kb=9,rec=.85,cd=B(5,4),range=B(12,7.5))
  elif c=='k':o=dict(kind='blink',shape='circle',at='target',rad=J(F(0,1.6),1),behind=1,wind=J(B(.65,.6),3),dmg=D-1,kb=5,rec=.75,cd=B(5,4.4),min=2,range=B(16,11))
  elif c=='q':L=J(F(0,6),1);o=dict(kind='pull',shape='cone',len=L,arc=J(2.2,2),wind=J(.85,3),dmg=B(10,8),rec=.5,cd=B(6.4,5),range=round(L*.95,1))
  elif c=='w':L=J(F(0,6),1);o=dict(kind='wind',shape='cone',len=L,arc=J(1.5,2),push=J(B(11,8),3),wind=J(.78,4),dmg=B(9,7),rec=.6,cd=B(5.4,4.2),range=round(L*.9,1))
  elif c=='v':o=dict(kind='waves',shape='ring',n=min(5,max(2,int(F(0,3)*.7+.5))),rad=J(B(4.6+F(0,3)*.55,3.2+F(0,2)*.7),1),wind=J(.95,3),dmg=D,rec=.75,cd=B(6,5),range=B(9,5))
  elif c=='x':o=dict(kind='cross',shape='rect',len=J(F(0,6)*1.3,1),wid=J(B(1.4,.95),2),wind=J(1.0,3),dmg=D,rec=.65,cd=B(6,5),range=B(13,7))
  elif c=='y':n=int(F(0,1));o=dict(kind='spikeLine',shape='circle',at='target',n=B(9,6),step=J(1.2,1),gap=.055,rad=J(B(1.15,.95),2),fan=n,fanA=round(min(.6,3.4/max(1,n)),2),wind=J(B(.85,.9),3),dmg=D,rec=.65,cd=B(5,4.2),range=B(14,8))
  elif c=='R':n=int(F(0,6));o=dict(kind='strikeRing',shape='circle',at='target',n=n,ring=J(1.7+n*.16,1),rad=J(F(1,1),2),wind=J(B(.9,.88),3),dmg=B(14,9),rec=.6,cd=B(6,5),range=B(18,9.5))
  elif c=='B':o=dict(kind='barrage',shape='ring',n=min(B(24,12),int(F(0,10))),waves=min(3,int(F(1,1))),pat='spiral' if 's' in w else 'ring',rad=J(2,1),inner=.8,wind=J(.9,3),dmg=B(9,7),rec=.6,cd=B(6,5),range=B(18,8))
  elif c=='W':o=dict(kind='sweepWall',shape='circle',cols=B(7,5),rows=B(6,4),gap=J(.19,1),rad=1,wind=J(1.05,2),dmg=D,rec=.8,cd=B(7,6),range=B(16,8))
  elif c=='S':o=dict(kind='buff',buff='shield',shape='circle',amt=J(F(0,20),1),rad=8,wind=.6,rec=.5,cd=B(12,9),range=30)
  elif c=='H':o=dict(kind='buff',buff='heal',shape='circle',rad=8,wind=.7,rec=.5,cd=B(13,10),range=30)
  if st:o['st']=st
  cc=tint(STC[st] if st else col,key+tok);o['col']=o['tcol']=cc
  if 'dmg' in o:o['dmg']=round(o['dmg']*power*rnd(key+'d',.95,1.05),1)
  return o
def moves(d,key,pre='',extra=''):
  out=[];boss=d['ai']=='boss';L=d['mv'].split(';')
  for i,q in enumerate(L):
    nm,body=q.split(':',1);tk=body.split('+');pw=1 if len(tk)==1 else .82 if len(tk)==2 else .7;ch=[one(t,f'{key}/{i}/{j}',boss,d['col'],pw) for j,t in enumerate(tk)]
    for j,m in enumerate(ch):m['id']=f'{key}_{i}'+(f'_{j}' if j else '');m['name']=pre+nm
    rec=ch[-1].get('rec',.6)
    for j in range(len(ch)-1,0,-1):ch[j]['wind']=round(max(.3,ch[j]['wind']*(.5 if ch[j].get('kind','melee')=='melee' else .66)),2);ch[j-1]['then']=ch[j];ch[j-1]['rec']=.1
    m=ch[0];m['cd']=round((m['cd']+(.7*(len(ch)-1)))*(1+.12*i)*rnd(key+'cd'+str(i),.92,1.08),2)
    if d['sig']==nm:m['sig']=pre+nm;m['cd']=round(max(8,m['cd']+2),2)
    out.append(m)
  return out
def put(e,d,sheet,key,pre='',size=None):
  sc=(.95 if e['id']=='bg100' else .9) if d['ai']=='boss' else .82;wd=MT.get(sheet,dict(bw=d['size']))['bw']*sc/24
  e.update(name=pre+re.sub(r'^第\d+刻 ','',d['name']) if pre else d['name'],desc=d['desc'],sheet=sheet,hue=0,sat=1,bri=1,hueMode='rel',scale=sc,r=round(min(2.4,max(1.,wd*.3)) if d['ai']=='boss' else min(1.5,max(.38,wd*.29)),2),fly=bool(d['fly']),col=d['col'],base=sheet,moves=moves(d,key,pre),split=None,summonT=None)
  if d['ai']!='boss':e['ai']={'assassin':'melee','swarm':'melee'}.get(d['ai'],d['ai'])
  if d['sig']:e['sig']=pre+d['sig']
  elif 'sig' in e:del e['sig']
  if d['ai']=='boss':
    s=[m.get('st') for m in e['moves']];e['orn']='flames' if s.count('burn')>=2 else ('motes','runes')[int(rnd(key+'o',0,2))%2]
  else:e.pop('orn',None)
used=set()
for bid,L in SL.items():
  for i,rid in enumerate(L):
    k=('g%03d'%(i+1)) if bid=='g' else f'{bid}_{i:02d}';assert k in ALL,k;d=ALL[k];used.add(k);put(E[rid],d,k,rid)
    if bid!='g' and d['fly'] and d['ai'] in('melee','assassin'):E[rid]['ai']='flyer'
put(E['bg100'],ALL['bg100'],'bg100','bg100');E['bg100']['orn']='motes';used.add('bg100')
assert used==set(ALL),set(ALL)-used
# 地下: 塔の敵の色違い(影)
wr=lambda v:v-round(v)
def shade(e,src,k,i,boss):
  h0=MT.get(k,{}).get('hue0',.1);hu=(.62+.11*((i*5)%7)+ (i%3)*.03)%1
  if abs(wr(hu-h0))<.16:hu=(h0+.33+.04*(i%4))%1
  e.update(hue=round(hu*360) or 1,sat=(.75,.9,.62)[i%3],bri=(.8,.86,.74)[i%3],hueMode='abs',shadow=1)
  r,g,b=colorsys.hls_to_rgb(hu,.66,.8);c=round(r*255)<<16|round(g*255)<<8|round(b*255);e['col']=c
DSC=['地下に落ちた「%s」の影。もとの持ち主より、少しだけ執念深い。','塔の「%s」が忘れていった影。光に当たると、輪郭からほどける。','「%s」とよく似ているが、鏡に映らないのはこちら。','沈んだ階で「%s」を待っている影。迎えは、まだ来ない。']
bi=0
for id_,e in E.items():
  if not e.get('basement') or id_=='bg100':continue
  boss=e['boss'];src=E[('g'+id_[2:]) if boss else id_[5:]];k=src['sheet'];d=dict(ALL[k]);shade(e,src,k,bi,boss);keep={q:e[q] for q in('hue','sat','bri','hueMode','col')};d['col']=keep['col'];put(e,d,k,id_,'影の');e.update(keep);nm=re.sub(r'^第\d+刻 ','',ALL[k]['name']);e['desc']=DSC[bi%4]%nm;bi+=1
  if not boss and d['fly'] and d['ai'] in('melee','assassin'):e['ai']='flyer'
  # 影は最後の技に呪いがまじる
  m=e['moves'][-1]
  while m.get('then'):m=m['then']
  if 'dmg' in m:m['st']='curse';m['col']=m['tcol']=0xb070ff
assert bi==65,bi
# 出番のなかった敵も、どこかの部屋に必ず出す
pl=collections.Counter(x for F in list(R['floors'].values())+list(R['basement'].values()) for q in F['rooms'] for w in q['waves'] for x in w)
for id_,e in E.items():
  if e['boss'] or e.get('basement') or id_ in pl:continue
  bid=id_.split('_')[0];best=None
  for fl,F in R['floors'].items():
    if F['biome']!=bid:continue
    for q in F['rooms']:
      for w in q['waves']:
        for j,x in enumerate(w):
          if pl[x]>1:
            sc=abs(int(fl)-e['floor'])+abs(E[x]['hp']-e['hp'])/max(E[x]['hp'],e['hp'])*4-(w.count(x)>1)*2
            if best is None or sc<best[0]:best=(sc,fl,w,j)
  _,fl,w,j=best;pl[w[j]]-=1;w[j]=id_;pl[id_]=1;print('配置:',e['name'],'第%s層'%fl)
names=[e['name'] for e in E.values()];assert len(set(names))==501,[n for n,c in collections.Counter(names).items() if c>1]
sig=lambda ms:json.dumps([{a:(b if a!='then' else sig([b])) for a,b in m.items() if a not in('id','name','col','tcol','sig')} for m in ms],sort_keys=True)
S=[sig(e['moves']) for e in E.values()];mn=[m.get('name') for e in E.values() for m in e['moves'] if m.get('name')];kinds=set()
print('敵',len(E),'姿',len(set((e['sheet'],e['hue']) for e in E.values())),'絵',len(set(e['sheet'] for e in E.values())),'技構成の種類',len(set(S)),'技の数',sum(len(e['moves']) for e in E.values()),'技名の重複',[n for n,c in collections.Counter(mn).items() if c>1])
un=[i for i,e in E.items() if not e['boss'] and i not in pl];print('未配置',un)
open(CUR,'w').write(json.dumps(R,ensure_ascii=False,separators=(',',':')))
