import sys,json,time
sys.path.insert(0,'/home/claude/tower-of-time-killing2/game/tools/sculpt')
from hero import *
D=json.load(open('/tmp/hd/pose_base.json'))
for k in ['sword|idle_f','sword|idle_b','sword|idle_s','run_f','run_b']:
  p=D['fr'][D['L'][k][0]];print(k,p['a'],p['HY'],p['back'],p['fl'])
for w in 'sword,dagger,spear,bow,gadget,hammer,staff,brush,axe,boomerang,fan,fist,gunlance,harp,hero,kusari,scythe,shield,tome,umbrella,whip'.split(','):
  E=D if w+'|idle_f' in D['L'] else json.load(open('/tmp/hd/pose_%s.json'%w));p=E['fr'][E['L'][w+'|idle_s'][0]]
  f=lambda v:None if v is None else [round(x,1) for x in v]
  print(w,f(p['R']),f(p['L']),f(p['d']),f(p['dL']),p['K'],[E['fr'][i]['u'] for i in E['L'][w+'|%s_0_s'%w]])
print('run',[[f(D['fr'][i][k]) for k in('ank',)] if 0 else (f(D['fr'][i]['ank'][0]),f(D['fr'][i]['ank'][1]),round(D['fr'][i]['Y'],1)) for i in D['L']['run_s']])
t=time.time();im=fr((p,'base',1));print(time.time()-t,im[0].shape)
