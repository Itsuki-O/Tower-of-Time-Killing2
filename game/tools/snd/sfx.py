# 効果音: 物の鳴り方(風切り・刃・打撃・石・水・火・雷…)を組み立てて作る。1つの音につき3種類の違いを用意し、同じ音の繰り返しに聞こえないようにする
from inst import *
import sys,json,subprocess,os
class Mk:
  def __init__(s,seed):s.R=np.random.RandomState(seed);s.y=np.zeros(int(6*SR));s.end=0
  def add(s,x,t=0,g=1):
    i=int(max(0,t)*SR);x=x[:len(s.y)-i];s.y[i:i+len(x)]+=x*g;s.end=max(s.end,i+len(x));return s
  def j(s,x,k=.06):return x*(1+s.R.uniform(-k,k))
  # 風切り: 雑音の通り道を f0→f1→f2 と動かす
  def wh(s,d,f0,f1,f2,q=1.6,g=.5,t=0,pk=.45,m='bp'):
    n=int(d*SR);u=T(n)/d;f=np.where(u<pk,f0*(f1/f0)**(u/pk),f1*(f2/f1)**((u-pk)/(1-pk)));e=np.sin(np.pi*np.clip(np.where(u<pk,u/pk*.5,.5+(u-pk)/(1-pk)*.5),0,1))**1.4;return s.add(svf(s.R.randn(n),f*s.j(1),q,m)*e,t,g)
  def nz(s,d,f,q=.8,g=.5,t=0,m='bp',a=.001,f1=None):
    n=int(d*4.5*SR);u=T(n);fc=f if f1 is None else f1+(f-f1)*np.exp(-u/d*1.2);return s.add(svf(s.R.randn(n),np.broadcast_to(np.asarray(fc,float),(n,)),q,m)*np.exp(-u/d)*np.clip(u/a,0,1),t,g)
  def tn(s,f0,f1,d,g=.4,t=0,a=.002,h=(1,),glide=None,vb=0):
    n=int(d*4.5*SR);u=T(n);gl=glide or d*.6;f=f1+(f0-f1)*np.exp(-u/gl);f=f*(1+vb*np.sin(2*np.pi*6*u));ph=2*np.pi*np.cumsum(f)/SR;return s.add(sum(k*np.sin(ph*(i+1)) for i,k in enumerate(h))*np.exp(-u/d)*np.clip(u/a,0,1),t,g)
  def mo(s,f,ms,d,g=.4,t=0):
    n=int(d*5*SR);u=T(n);f=s.j(f,.03);return s.add(sum(a*np.sin(2*np.pi*f*r*u+s.R.rand()*6)*np.exp(-u/(d*k)) for r,a,k in ms if f*r<17000)*np.clip(u/.0006,0,1),t,g)
  def thump(s,f,d,g=.8,t=0):return s.tn(f*2.3,f,d,g,t,.001,(1,.25),.022)
  def crumbs(s,n,sp,f,g=.2,t=0,d=.012):
    for _ in range(n):s.nz(s.j(d,.5),f*s.R.uniform(.5,1.7),2.2,g*s.R.uniform(.3,1),t+sp*s.R.rand()**1.3)
    return s
  def tune(s,ins,notes,st,d=.3,g=.4,t=0,v=.8):
    for i,m in enumerate(notes):
      if m is not None:s.add(INST[ins](m,d,v),t+i*st,g)
    return s
  def verb(s,wet=.3,rt=1.2,pre=.01):
    n=int(rt*1.3*SR);u=T(n);ir=svf(s.R.randn(n),6500*np.exp(-u/rt*1.4)+900,.7)*np.exp(-6.9*u/rt);ir/=np.sqrt((ir**2).sum());L=s.end+n+1;w=np.fft.irfft(np.fft.rfft(s.y[:s.end],2*L)*np.fft.rfft(ir,2*L),2*L)[:L];return s.add(w,pre,wet)
METAL=((1,1,1),(2.76,.7,.6),(5.4,.5,.4),(8.93,.3,.25),(11.3,.2,.16));STEEL=((1,.7,1),(1.51,.5,.8),(2.32,.6,.7),(3.17,.5,.5),(4.41,.4,.36),(6.2,.3,.22));GLASS=((1,1,1),(2.3,.6,.5),(3.9,.5,.35),(6.1,.3,.2));WOOD=((1,1,1),(2.57,.5,.5),(4.9,.25,.3))
F={}
def sfx(k,vol=1.,n=3,lim=2):
  def w(f):F[k]=(f,vol,n,lim);return f
  return w
# --- 振り ---
@sfx('sw_blade')
def _(s):s.wh(.2,900,4200,1500,1.5,.6);s.wh(.13,3500,9000,5000,2.5,.22,.03);s.mo(2900,STEEL,.05,.03,.06)
@sfx('sw_light')
def _(s):s.wh(.13,1600,6200,2600,1.8,.55);s.wh(.08,5000,11000,7000,2,.18,.02)
@sfx('sw_heavy')
def _(s):s.wh(.38,150,900,240,1.2,1.,0,.55);s.wh(.3,500,2200,700,1.2,.4,.04,.55);s.tn(70,46,.12,.3,.1,.05)
@sfx('sw_bow')
def _(s):s.add(pluck(43,.05,1,.5,.97,.4,.3,(180,300),.4,s.R.randint(99)),0,.8);s.wh(.16,2200,6000,2600,2,.45,.012,.2);s.nz(.012,2300,1.5,.5)
@sfx('sw_magic')
def _(s):s.tune('celesta',[84+s.R.randint(3),91,96],.03,.05,.4);s.wh(.3,1500,5200,8000,2.2,.3);s.tn(420,900,.09,.12,0,.01)
@sfx('sw_gadget')
def _(s):s.mo(1500,WOOD,.02,.4);s.mo(2600,METAL,.02,.25,.03);s.nz(.03,2600,1.4,.5,.035);s.thump(120,.05,.4,.035)
@sfx('sw_fist')
def _(s):s.wh(.12,300,1500,500,1.1,.8);s.nz(.02,900,.8,.25,.05)
@sfx('sw_whip')
def _(s):s.wh(.22,500,2600,7000,2,.45,0,.8);s.nz(.012,5200,.7,1.1,.2,'hp');s.nz(.05,2400,.8,.5,.202)
@sfx('sw_spear')
def _(s):s.wh(.15,700,3600,2400,2.2,.62,0,.65);s.wh(.1,3000,8000,6000,3,.2,.05)
@sfx('sw_axe')
def _(s):s.wh(.32,200,1300,380,1.3,.95,0,.5);s.mo(900,STEEL,.06,.05,.12)
@sfx('sw_scythe')
def _(s):s.wh(.34,400,2600,900,2.6,.7,0,.55);s.wh(.3,2600,7400,3600,4,.26,.02,.5);s.mo(2200,STEEL,.12,.04,.14)
@sfx('sw_fan')
def _(s):s.nz(.018,2500,1.2,.5);s.crumbs(5,.05,3800,.35,.01,.006);s.wh(.2,500,2100,900,1,.5,.02)
@sfx('sw_tome')
def _(s):
  for i in range(3):s.wh(.07,1200,4200,2200,1.1,.4,i*.045)
  s.tune('glock',[88,93],.05,.05,.15,.06)
@sfx('sw_brush')
def _(s):s.wh(.24,600,1900,800,1,.55);s.nz(.05,900,.8,.35,.14);s.crumbs(5,.12,1500,.3,.12,.01)
@sfx('sw_chain')
def _(s):
  s.wh(.26,400,2400,900,1.4,.5)
  for i in range(7):s.mo(2600+s.R.rand()*1900,METAL,.018,.14,i*.026+s.R.rand()*.01)
@sfx('sw_shield')
def _(s):s.wh(.28,200,900,300,1.1,.9,0,.55);s.mo(520,STEEL,.09,.1,.13)
@sfx('sw_umbrella')
def _(s):s.wh(.18,400,1700,600,.9,.7);s.nz(.03,700,.8,.6,.1);s.mo(1700,WOOD,.015,.2,.1)
@sfx('sw_harp')
def _(s):r=s.R.randint(3);s.tune('harp',[69+r*2,74+r*2,81],.028,.2,.55);s.wh(.2,900,2600,1500,1.4,.2)
@sfx('sw_boomerang')
def _(s):
  for i in range(4):s.wh(.09,500,1700+i*150,700,1.6,.6*(.85**i),i*.075)
@sfx('sw_gun')
def _(s):s.wh(.24,220,1100,400,1.2,.7);s.mo(1200,METAL,.02,.25,.02);s.nz(.03,3200,.9,.35,.03)
@sfx('swing')
def _(s):s.wh(.2,600,2600,900,1.3,.7)
# --- 当たり ---
@sfx('hit_blade')
def _(s):s.nz(.018,5200,.8,.8);s.nz(.06,1700,.8,.75,.004,f1=700);s.mo(2300,STEEL,.05,.16);s.thump(105,.05,.55);s.crumbs(3,.07,2600,.2,.03)
@sfx('hit_blunt')
def _(s):s.thump(72,.11,1.1);s.nz(.05,420,.8,1.,0,'lp');s.nz(.02,1500,.9,.6);s.crumbs(4,.1,900,.25,.03,.018)
@sfx('hit_magic')
def _(s):s.mo(1250,GLASS,.09,.28);s.nz(.05,3600,.9,.5,f1=1400);s.thump(120,.05,.5);s.tune('glock',[91+s.R.randint(4)],.1,.05,.16)
@sfx('hit_pierce')
def _(s):s.nz(.012,6200,.9,.9);s.nz(.035,2600,1.6,.7,.003);s.thump(130,.04,.5);s.mo(3100,STEEL,.03,.12)
@sfx('hit')
def _(s):s.nz(.03,2400,.8,.8);s.thump(110,.06,.7);s.nz(.05,800,.9,.4,.004)
@sfx('crit',1.05)
def _(s):s.nz(.02,6500,.8,1.);s.nz(.09,2300,.8,.8,.004,f1=800);s.thump(82,.12,1.1);s.mo(1900,STEEL,.16,.3);s.mo(2850,GLASS,.1,.12,.012)
@sfx('kill')
def _(s):s.thump(66,.14,.9);s.nz(.12,1300,.7,.7,f1=300);s.crumbs(12,.35,2300,.4,.05,.016);s.wh(.4,900,2600,5200,1.4,.25,.08);s.tune('glock',[86,93],.06,.1,.12,.06)
@sfx('hurt')
def _(s):s.thump(88,.1,1.);s.nz(.05,700,.8,.9);s.nz(.025,2600,.9,.5);s.tn(320,150,.09,.22,.01,.004,(1,.5,.3))
@sfx('slam',1.,3,2)
def _(s):s.thump(46,.2,1.25);s.nz(.14,260,.7,1.2,0,'lp');s.nz(.05,1300,.7,.6);s.crumbs(14,.55,900,.45,.05,.02);s.verb(.22,.9)
@sfx('thud')
def _(s):s.thump(40,.24,1.2);s.nz(.2,160,.7,1.2,0,'lp');s.crumbs(8,.4,600,.3,.05,.02);s.verb(.2,.8)
@sfx('slash')
def _(s):s.wh(.17,1100,5600,2000,1.6,.75);s.mo(2500,STEEL,.12,.12,.05);s.nz(.03,6000,.9,.35,.06)
@sfx('cut',1.,2)
def _(s):s.wh(.26,900,6800,2400,1.7,.9);s.mo(1700,STEEL,.45,.26,.09);s.nz(.05,5200,.8,.7,.09);s.thump(70,.1,.7,.09);s.verb(.3,1.2)
@sfx('charge')
def _(s):s.wh(.5,200,800,1800,1.4,.8,0,.85);s.tn(60,120,.28,.4,0,.12);s.crumbs(8,.4,700,.25,0,.015)
@sfx('wind',.7)
def _(s):s.wh(.42,300,900,1500,2.2,.5,0,.8);s.tn(180,300,.16,.14,.05,.1)
@sfx('shot')
def _(s):s.nz(.03,1900,.9,.7);s.thump(140,.05,.6);s.wh(.22,3800,2000,900,1.8,.4,.01,.1)
@sfx('shoot')
def _(s):s.wh(.18,2600,5200,1800,2,.6,0,.18);s.nz(.012,3200,1,.5)
@sfx('beam')
def _(s):s.wh(.6,600,2400,1500,1.6,.8,0,.3);s.tn(110,82,.3,.45,0,.03,(1,.7,.5,.4,.3));s.nz(.2,4800,.8,.25,.03)
@sfx('zap')
def _(s):
  for i in range(5):s.nz(.012,s.R.uniform(2500,7000),1.2,.7,i*.022+s.R.rand()*.012)
  s.nz(.07,900,.8,.4,.02)
@sfx('fall')
def _(s):s.wh(.7,2600,900,300,1.6,.6,0,.1);s.thump(50,.16,1.,.62);s.nz(.12,500,.7,.9,.62,'lp');s.crumbs(10,.4,1100,.35,.66)
@sfx('skill')
def _(s):s.wh(.3,700,3800,1700,1.5,.65);s.tune('glock',[81,88],.04,.08,.16);s.thump(95,.07,.5,.03)
@sfx('ougi',1.,1,1)
def _(s):s.add(drum('taiko'),0,.9);s.add(drum('gong')[:int(2.4*SR)]*np.linspace(1,0,int(2.4*SR))**.6,0,.5);s.wh(1.1,200,1400,4800,1.4,.7,.02,.8);s.tune('brass',[50,57,62],.0,.9,.16,.05,.9);s.add(drum('crash')[:int(1.4*SR)]*np.linspace(1,0,int(1.4*SR)),.02,.4);s.verb(.3,1.8)
# --- 属性(技・奥義・敵の技の素材ごと) ---
@sfx('el_fire',.9)
def _(s):s.wh(.6,250,900,320,.9,1.,0,.25);s.nz(.22,2400,.7,.3,.02,f1=900);s.crumbs(16,.55,3400,.4,.03,.005);s.thump(62,.13,.7)
@sfx('el_ice',.85)
def _(s):
  for i in range(8):s.mo(s.R.uniform(1500,5200),GLASS,.06,.2,s.R.rand()**1.6*.22)
  s.nz(.05,5200,.8,.7);s.nz(.14,2600,.7,.3,.02);s.thump(120,.05,.4)
@sfx('el_thunder',1.,3,2)
def _(s):
  s.nz(.02,4200,.6,1.2)
  for i in range(7):s.nz(.02,s.R.uniform(1200,5000),.9,.8,.01+s.R.rand()*.12)
  n=int(1.5*SR);u=T(n);s.add(svf(s.R.randn(n),np.interp(u,np.linspace(0,1.5,14),s.R.uniform(90,420,14)),.8)*np.exp(-u/.38),.03,2.);s.thump(44,.2,.9,.01)
@sfx('el_water',.9)
def _(s):
  s.wh(.5,400,1300,500,.8,.9,0,.25);s.nz(.1,2800,.6,.4,.02)
  for i in range(9):f=s.R.uniform(420,1500);s.tn(f,f*1.7,.022,.16,.05+s.R.rand()*.42,.004,(1,),.03)
@sfx('el_rock',.95)
def _(s):s.thump(54,.16,1.);s.nz(.1,380,.8,1.1,0,'lp');s.nz(.03,1500,.8,.7);s.crumbs(20,.6,1000,.6,.03,.02)
@sfx('el_wind',.8)
def _(s):s.wh(.75,260,1100,380,2.4,1.,0,.45);s.wh(.6,900,2600,1100,3.2,.4,.08,.4)
@sfx('el_light',.8)
def _(s):s.tune('glock',[79,86,91,98],.035,.1,.2,.06);s.wh(.5,2200,6200,9000,1.8,.3,0,.7);s.mo(1320,GLASS,.3,.12)
@sfx('el_dark',.9)
def _(s):s.wh(.7,700,260,120,1.6,1.,0,.3);s.tn(92,58,.3,.5,0,.05,(1,.6,.4,.2),.4,.03);s.wh(.5,1600,700,400,3,.25,.05)
@sfx('el_poison',.8)
def _(s):
  s.nz(.12,700,1.2,.5)
  for i in range(12):f=s.R.uniform(180,620);s.tn(f,f*2.1,.03,.26,s.R.rand()*.45,.006,(1,.2),.045)
@sfx('el_metal',.8)
def _(s):
  for i in range(5):s.mo(s.R.uniform(700,2300),STEEL,.16,.2,i*.05+s.R.rand()*.03)
  s.nz(.02,4800,.9,.6);s.thump(90,.06,.5)
@sfx('el_plant',.75)
def _(s):s.wh(.4,700,2600,1200,.8,.5);s.crumbs(16,.4,3000,.4,0,.007);s.mo(420,WOOD,.05,.35,.03)
@sfx('el_ink',.75)
def _(s):s.wh(.3,500,1500,600,.9,.7);s.nz(.05,700,.9,.6,.12);s.crumbs(8,.3,1200,.35,.12,.012)
@sfx('el_music',.8)
def _(s):r=[0,2,5][s.R.randint(3)];s.tune('harp',[62+r,69+r,74+r,78+r,81+r],.035,.3,.5);s.wh(.4,1200,3000,1600,1.4,.16)
@sfx('el_soul',.8)
def _(s):s.wh(.7,500,900,420,5,.9,0,.4);s.add(INST['choiru'](67+s.R.randint(4),.4,.6),0,.5);s.wh(.6,1300,2100,1100,5,.35,.06)
@sfx('el_gear',.8)
def _(s):
  for i in range(8):s.mo(1100+300*(i%2),METAL,.012,.35,i*.04);s.nz(.006,3200,1.4,.4,i*.04)
  s.mo(480,STEEL,.12,.2,.05)
# --- 守り・回避・状態 ---
@sfx('dodge')
def _(s):s.wh(.24,400,2300,900,1.2,.8,0,.35);s.nz(.03,500,.8,.4,.02)
@sfx('dodgel')
def _(s):s.wh(.18,900,3600,1700,1.3,.7,0,.35)
@sfx('dodgeh')
def _(s):s.wh(.34,180,900,300,1.1,1.,0,.4);s.thump(70,.07,.5,.2);s.nz(.05,420,.8,.5,.2,'lp')
@sfx('blinkd')
def _(s):s.wh(.16,5200,1800,900,2.4,.5,0,.2);s.wh(.18,900,2600,7000,2.4,.5,.12,.8);s.mo(2100,GLASS,.06,.12,.12)
@sfx('just',1.,2)
def _(s):s.tune('glock',[88,95,100],.045,.2,.3,0);s.mo(1760,GLASS,.35,.14);s.wh(.5,6000,1800,700,1.6,.35,0,.1);s.verb(.35,1.)
@sfx('guard')
def _(s):s.mo(620,STEEL,.2,.5);s.mo(1480,STEEL,.1,.25);s.nz(.02,2800,.8,.8);s.thump(95,.06,.8)
@sfx('denied',.7,1)
def _(s):s.mo(210,WOOD,.05,.7);s.mo(176,WOOD,.06,.7,.09)
@sfx('regen',.6)
def _(s):s.tune('celesta',[79,83,86],.05,.1,.4);s.wh(.3,2400,5000,7000,1.6,.1)
@sfx('spawn')
def _(s):s.wh(.7,260,700,1500,2,.7,0,.8);s.tn(70,130,.3,.4,.05,.2,(1,.5,.3));s.nz(.07,1200,.8,.5,.62);s.crumbs(6,.25,1500,.3,.6)
# --- 主 ---
@sfx('boss',1.,3,1)
def _(s):
  # 遠吠え: 声の通り道を動かした低いうなり
  n=int(1.7*SR);u=T(n);f=s.j(78,.12)*(1+.35*np.sin(np.pi*np.clip(u/1.5,0,1)))*(1+.03*np.interp(u,np.linspace(0,1.7,60),s.R.randn(60)));x=saw(f)+.7*saw(f*1.507)+s.R.randn(n)*.5;y=svf(x,420+520*np.sin(np.pi*np.clip(u/1.4,0,1)),3,'bp')+svf(x,1150+500*np.sin(np.pi*u/1.7),4,'bp')*.5;s.add(np.tanh(y*1.4)*np.clip(u/.12,0,1)*np.exp(-np.clip(u-.9,0,None)/.24),.05,.8);s.add(drum('taiko'),0,1.);s.verb(.35,1.8)
@sfx('bossdown',1.,1,1)
def _(s):s.thump(38,.4,1.2);s.nz(.35,300,.7,1.2,0,'lp');s.crumbs(40,1.7,900,.6,.08,.025);s.add(drum('gong')*np.linspace(1,0,len(drum('gong')))**.5,.02,.5);s.tune('choir',[62,66,69],0,1.3,.35,.55,.7);s.tune('glock',[86,90,93,98],.09,.3,.22,.6);s.verb(.35,2.)
@sfx('phase',1.,1,1)
def _(s):s.wh(1.,160,900,3000,1.4,1.,0,.85);s.add(drum('taiko'),.86,1.);s.add(drum('crash')[:int(1.2*SR)]*np.linspace(1,0,int(1.2*SR)),.86,.45);s.verb(.3,1.5)
# --- 画面 ---
@sfx('ui',.5,3)
def _(s):s.mo(1250,WOOD,.014,.8);s.nz(.004,3600,1.2,.4)
@sfx('ok',.65,1)
def _(s):s.mo(980,WOOD,.02,.5);s.tune('celesta',[79,86],.055,.12,.6,.004)
@sfx('cancel',.6,1)
def _(s):s.mo(700,WOOD,.02,.6);s.tune('celesta',[79,74],.05,.1,.4)
@sfx('tab',.45,3)
def _(s):s.wh(.08,1500,3800,2600,1.2,.6);s.nz(.005,2400,1,.5,.05)
@sfx('equip',.8,2)
def _(s):s.mo(1500,METAL,.05,.35);s.nz(.03,1100,.8,.5,.03);s.mo(820,STEEL,.09,.3,.075);s.nz(.01,3600,.9,.4,.075)
@sfx('unlock',.9,1)
def _(s):s.mo(1900,METAL,.03,.3);s.tune('harp',[62,69,74,78,81,86],.045,.4,.5,.02);s.tune('glock',[86,90,93],.08,.3,.25,.22);s.wh(.6,2400,7000,9000,1.5,.18,.05,.7);s.verb(.35,1.3)
@sfx('levelup',.9,1)
def _(s):s.tune('brass',[62,66,69,74],.09,.16,.32);s.tune('glock',[86,90,93,98],.09,.3,.25,.02);s.tune('strings',[62,69,74],0,.7,.25,.3);s.verb(.3,1.3)
@sfx('coin',.6)
def _(s):s.mo(3100,METAL,.09,.35);s.mo(4150,METAL,.13,.35,.06)
@sfx('orb',.55)
def _(s):r=s.R.randint(4);s.tune('celesta',[84+r,91+r],.04,.08,.5)
@sfx('open',.9,1)
def _(s):s.mo(420,WOOD,.05,.6);s.wh(.4,300,800,500,3,.4,.03);s.mo(1300,METAL,.03,.2,.3);s.tune('harp',[69,74,78,81],.05,.3,.45,.3);s.verb(.3,1.1)
@sfx('gacha',.9,1,1)
def _(s):
  t=0
  for i in range(26):s.mo(1250+(i%2)*260,WOOD,.014,.5,t);t+=.035+.0034*i
  s.wh(1.8,300,900,3200,1.8,.4,0,.9)
@sfx('reveal',1.,1,1)
def _(s):s.add(drum('crash')[:int(1.6*SR)]*np.linspace(1,0,int(1.6*SR)),0,.5);s.tune('brass',[62,69,74,78],0,.9,.22);s.tune('glock',[86,90,93,98,102],.07,.4,.28,.04);s.tune('harp',[62,66,69,74,78,81,86],.035,.5,.35);s.thump(60,.18,.8);s.verb(.35,1.8)
@sfx('clear',1.,1,1)
def _(s):
  for i,(m,d) in enumerate(((62,.16),(66,.16),(69,.16),(74,.7))):s.add(brass(m,d,.9),i*.17,.4);s.add(brass(m-5 if i<3 else 66,d,.8),i*.17,.26)
  s.tune('glock',[86,90,93,98],.17,.3,.22);s.add(drum('crash')[:int(1.6*SR)]*np.linspace(1,0,int(1.6*SR)),.51,.4);s.add(timp(38,.5,.9),.51,.6);s.tune('strings',[57,62,66],0,.8,.25,.51);s.verb(.35,1.6)
@sfx('dead',1.,1,1)
def _(s):
  for i,m in enumerate((62,60,58,57)):s.add(cello(m,.5 if i<3 else 1.2,.7),i*.46,.55)
  s.add(bell(50,1,.8),1.38,.5);s.add(strings(45,1.6,.5),1.38,.35);s.verb(.4,2.)
# --- 場所・足音 ---
@sfx('step',.55,4)
def _(s):s.nz(.018,900,.9,.7);s.thump(120,.02,.45);s.nz(.03,2600,.8,.14,.012)
@sfx('st_wood',.55,4)
def _(s):s.mo(230,WOOD,.03,.7);s.nz(.014,1300,.9,.4)
@sfx('st_grass',.5,4)
def _(s):s.nz(.05,3000,.7,.4);s.crumbs(4,.05,3800,.3,0,.006);s.thump(90,.02,.3)
@sfx('st_snow',.5,4)
def _(s):s.crumbs(12,.09,2200,.5,0,.007);s.nz(.04,1100,.9,.4)
@sfx('st_water',.5,4)
def _(s):s.nz(.05,1500,.7,.5);s.tn(500,900,.02,.2,.02,.004);s.tn(700,1300,.02,.14,.05,.004)
@sfx('st_sand',.5,4)
def _(s):s.nz(.06,1900,.6,.5,0,'bp',.012);s.nz(.03,600,.8,.3)
@sfx('st_metal',.45,4)
def _(s):s.mo(740,STEEL,.05,.3);s.nz(.012,1800,.9,.5);s.thump(130,.02,.3)
@sfx('leaf',.5)
def _(s):s.wh(.4,2600,5200,3200,.8,.35);s.crumbs(8,.3,4600,.25,0,.005)
@sfx('rustle',.8,2)
def _(s):s.wh(1.1,1400,3200,1800,.7,.4);s.crumbs(34,1.,3600,.32,0,.007)
@sfx('gust',.9,1)
def _(s):s.wh(3.2,240,760,280,2,1.1,0,.45);s.wh(2.8,700,1700,800,3.4,.3,.2,.45)
@sfx('bird',.55,3)
def _(s):
  for i in range(3+s.R.randint(3)):f=s.R.uniform(2600,3600);s.tn(f,f*s.R.uniform(1.15,1.5),.026,.35,i*.1+s.R.rand()*.03,.006,(1,.1),.03)
@sfx('drone',.9,1)
def _(s):s.add(choir(38,5,.5,'u'),0,.8);s.add(strings(26,5,.5),0,.7);s.wh(5,120,220,130,2,.5)
@sfx('slip',.9,1)
def _(s):s.wh(.5,900,1700,500,1,.8,0,.3);s.crumbs(22,.6,1000,.5,.03,.018)
@sfx('tumble',.9)
def _(s):s.thump(80,.07,.8);s.nz(.09,500,.8,.8,0,'lp');s.crumbs(8,.2,1300,.35)
@sfx('swell',1.,1)
def _(s):
  for i,m in enumerate((38,50,57,62,66,69,74)):s.add(strings(m,5.4,.5+.05*i,6,1,1.8+i*.3,1.),0,.26)
  s.add(horn(50,3,.8),2.1,.3);s.add(horn(57,3,.8),2.4,.26);s.add(drum('swell'),2.2,.4)
@sfx('creak',.9,1)
def _(s):
  n=int(2.4*SR);u=T(n);r=np.interp(u,np.linspace(0,2.4,9),s.R.uniform(16,60,9));p=np.cumsum(r)/SR;x=np.zeros(n);k=np.flatnonzero(np.diff(np.floor(p)))
  x[k]=s.R.uniform(.5,1,len(k));y=sum(svf(x*60,f,14,'bp')*g for f,g in((310,1),(720,.7),(1350,.4),(2300,.2)));s.add(y/np.abs(y).max()*np.sin(np.pi*u/2.4)**.6,0,.7);s.verb(.4,1.6)
@sfx('door',.95,1)
def _(s):s.thump(62,.12,.8);s.nz(.6,260,.8,.9,.05,'lp',.1);s.crumbs(26,.9,700,.3,.05,.02);s.mo(380,STEEL,.2,.25);s.thump(46,.2,1.,.95);s.nz(.15,300,.7,.8,.95,'lp');s.verb(.4,1.7)
@sfx('bigdoor',1.,1)
def _(s):s.nz(1.4,180,.8,1.3,0,'lp',.3);s.crumbs(50,2.2,600,.35,0,.025);s.thump(36,.4,1.3,2.2);s.nz(.4,220,.7,1.3,2.2,'lp');s.add(choir(62,1.6,.6),2.4,.4);s.add(choir(69,1.6,.6),2.5,.35);s.verb(.4,2.2)
@sfx('climb',.8,1)
def _(s):
  for i in range(5):s.nz(.018,900,.9,.6*(.9**i),i*.17);s.thump(120-i*4,.02,.45,i*.17)
  s.verb(.35,1.2)
@sfx('pet',.6,4)
def _(s):f=s.R.uniform(900,1500);s.tn(f,f*1.45,.05,.4,0,.01,(1,.25),.04);s.tn(f*1.2,f*1.6,.05,.35,.1,.01,(1,.25),.04)
@sfx('heart',.8,1)
def _(s):s.thump(48,.07,1.);s.thump(44,.08,.75,.2)
# --- 環境の小さな音 ---
@sfx('a_drip',.5,4)
def _(s):f=s.R.uniform(700,1500);s.tn(f,f*2,.03,.5,0,.002,(1,),.02);s.verb(.7,1.4)
@sfx('a_ember',.4,4)
def _(s):s.crumbs(5,.3,3400,.6,0,.005)
@sfx('a_ice',.4,4)
def _(s):
  for i in range(3):s.mo(s.R.uniform(2400,5200),GLASS,.12,.3,s.R.rand()*.4)
  s.verb(.5,1.4)
@sfx('a_bubble',.4,4)
def _(s):
  for i in range(3+s.R.randint(3)):f=s.R.uniform(260,700);s.tn(f,f*1.9,.03,.4,s.R.rand()*.5,.005,(1,),.04)
@sfx('a_page',.4,4)
def _(s):s.wh(.3,1200,3600,1700,.9,.5);s.nz(.008,2300,1,.3,.24)
@sfx('a_tick',.35,2)
def _(s):s.mo(2100,WOOD,.01,.8);s.verb(.4,.8)
@sfx('a_chime',.4,4)
def _(s):s.tune('glock',[s.R.choice([74,79,81,86,88])],.1,.3,.5,0,.5);s.verb(.7,2.4)
@sfx('a_stone',.45,4)
def _(s):s.crumbs(9,.6,1100,.6,0,.016);s.verb(.5,1.6)
@sfx('a_howl',.5,3)
def _(s):s.wh(2.4,300,s.R.uniform(520,760),260,7,1.3,0,.45);s.verb(.4,1.8)
# 途切れなく続く環境音(4.5秒の輪)
def loop(kind):
  R=np.random.RandomState(len(kind)*13+5);n=int(4.5*SR);x=R.randn(n);X=np.fft.rfft(x);Fq=np.fft.rfftfreq(n,1/SR);H=lambda pts:np.interp(np.log2(np.maximum(Fq,1)),np.log2([p[0] for p in pts]),[p[1] for p in pts]);t=T(n)/4.5*2*np.pi
  B=lambda pts,sd=0:np.fft.irfft(np.fft.rfft(np.random.RandomState(sd+7).randn(n))*H(pts),n)
  m=lambda a,k,p=0:1+a*np.sin(k*t+p)
  y={'dungeon':lambda:B(((20,0),(90,1),(260,.6),(900,.08),(9000,.01)))*m(.35,1)+B(((200,0),(420,.4),(520,0),(9000,0)),1)*m(.8,2,1)*.6,
  'sand':lambda:B(((60,0),(300,.4),(700,1),(1500,.4),(9000,.03)))*m(.5,1)*m(.25,3,1),
  'ice':lambda:B(((200,0),(900,.3),(1500,1),(1900,.3),(9000,.05)))*m(.6,1)+B(((60,0),(150,.8),(400,.1),(9000,0)),1)*.7,
  'magma':lambda:B(((20,0),(50,1),(140,.9),(400,.15),(9000,.01)))*m(.3,2)*m(.2,5,1),
  'water':lambda:B(((100,0),(400,.5),(900,1),(2600,.5),(9000,.08)))*m(.2,3)*m(.15,7,2),
  'forest':lambda:B(((100,0),(700,.4),(2200,1),(5000,.4),(12000,.1)))*m(.5,1)*m(.2,4,1),
  'void':lambda:B(((40,0),(110,1),(170,.3),(230,.9),(300,.1),(9000,0)))*m(.5,1)+B(((900,0),(1300,.12),(1700,0),(9000,0)),2)*m(.9,2,2),
  'clock':lambda:B(((40,0),(200,1),(500,.3),(9000,.02)))*m(.2,1),
  'hall':lambda:B(((30,0),(120,1),(380,.5),(1000,.06),(9000,.02)))*m(.3,1)}[kind]();return y/np.sqrt((y**2).mean())*.12
AMBK=['dungeon','sand','ice','magma','water','forest','void','clock','hall']
OUT='/home/claude/work/snd/out/'
GR=dict(intro='leaf rustle gust bird drone slip tumble swell creak bigdoor'.split(),jingle='gacha reveal clear dead levelup bossdown open door climb'.split())
def grp(k):return next((g for g,v in GR.items() if k in v),'amb' if k.startswith('a_') else 'core')
def one(k,i):
  f,vol,n,lim=F[k];s=Mk(hash_(k)+i*101);f(s);y=s.y[:s.end];y=svf(y,34,.7,'hp');th=np.abs(y).max()*(.004 if grp(k) in('intro','jingle') else .013);e=np.flatnonzero(np.abs(y)>th)[-1]+1;y=y[:e];q=min(700,len(y)//3);y[-q:]*=np.linspace(1,0,q)
  # 大きさは「聞こえ方」(いちばん大きい50ミリ秒の実効値)でそろえる
  w=int(.05*SR);c=np.cumsum(np.r_[0,svf(y,180,.7,'hp')**2+.35*y**2]);r=np.sqrt((c[w:]-c[:-w]).max()/w) if len(y)>w else np.sqrt((y**2).mean()*len(y)/w);y=y*(.2/max(r,1e-6))*vol;y=np.tanh(y*1.05)/1.05;return y*min(1,.97/np.abs(y).max())
def make():
  J=dict(s={},amb={},f={})
  for g in('core','jingle','intro','amb'):
    mk=np.zeros(int(.25*SR));mk[int(.05*SR)]=.95;mk[int(.05*SR)+1]=-.9;buf=[np.zeros(int(.05*SR)),mk];pos0=len(buf[0])+int(.05*SR);pos=len(buf[0])+len(mk);gap=np.zeros(int(.03*SR))
    for k,(f,vol,n,lim) in F.items():
      if grp(k)!=g:continue
      v=[]
      for i in range(n):y=one(k,i);v.append([round((pos-pos0)/SR,4),round(len(y)/SR,4)]);buf+=[y,gap];pos+=len(y)+len(gap)
      J['s'][k]=dict(g=g,v=v,m=lim)
    if g=='amb':
      for k in AMBK:y=loop(k);p=int(.1*SR);z=np.concatenate([y[-p:],y,y[:p]]);J['amb'][k]=[round((pos+p-pos0)/SR,4),4.5];buf+=[z,gap];pos+=len(z)+len(gap)
    a=np.concatenate(buf).astype(np.float32);subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-q:a','3',OUT+f'se_{g}.mp3'],input=a.tobytes(),check=True);J['f'][g]=round(pos0/SR,5);print(g,round(len(a)/SR),'秒',os.path.getsize(OUT+f'se_{g}.mp3')//1024,'KB 展開',round(len(a)/SR*48000*4/1e6),'MB')
  json.dump(J,open(OUT+'se.json','w'),separators=(',',':'));print(len(F),'種')
import zlib
def hash_(k):return zlib.crc32(k.encode())%100000
if __name__=='__main__':make()
