# 頂上の元英雄: 休む→話す→戦う を順に撮る
from lib import *
from PIL import Image
S='''const shot=async()=>{GAME.R.render=__rnd;for(let i=0;i<4;i++){GAME.R.r.shadowMap.needsUpdate=true;__step(1000/60);await __slp(100)}GAME.R.render=()=>{};document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none')};'''
async def main():
  mob='m' in sys.argv[1:];vp=(852,393) if mob else (1280,720)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate;F=[]
    await E("window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    async def sh(n):
      await E("async()=>{%sawait shot()}"%S);f=f'/tmp/qa/rf_{n}.png';await pg.screenshot(path=f);F.append(f)
    print(await E(START,dict(floor=101,god=True,atk=.02)));await E("async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1.5);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;await __run(1)}")
    print(await E("[GAME.W.enemies.map(e=>[e.d.id,e.d.name,e.state,e.x,e.z]),GAME.spots.map(s=>[s.label,s.x,s.z])]"))
    await sh('0');await E("async()=>{const s=GAME.spots[0];if(s){GAME.W.hero.x=s.x;GAME.W.hero.z=s.z+1.6}await __run(1)}");await sh('1')
    await E("async()=>{const s=GAME.spots[0];s&&s.act();await __run(1.6)}");await sh('2')
    for i in range(8):
      await E("async()=>{(document.querySelector('.dialog .choices button')||document.querySelector('.dialog'))?.click();await __run(.7);document.querySelector('.dialog')?.click();await __run(.7)}")
      if i in(1,3):await sh('d%d'%i)
      if await E("GAME.W.enemies[0]?.state==='chase'"):break
    await E("__run(.5)");await sh('3');last=''
    seen={}
    for i in range(int(__import__('os').environ.get('N','500'))):
      s=await E("async()=>{await __run(.1);const e=GAME.W.enemies[0];if(!e)return 'none';GAME.W.hero.hp=GAME.W.hero.st?.hp||100;const T=(window.__tt=(window.__tt||0)+.1);GAME.W.hero.x=Math.sin(T*.5)*9;GAME.W.hero.z=(GAME.W.room.z0+GAME.W.room.z1)/2+Math.cos(T*.4)*9;return e.state+':'+(e.atk?.id||e.cur?.id||e.a?.cur||e.a?.key||'')+':'+(e.atk?.name||e.cur?.name||e.skill?.name||'')}")
      if s not in seen and len(F)<18 and i>2:seen[s]=i;await sh('f%d'%len(F));print(i,s)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  C=3;W=660;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save('/tmp/qa/rf.png')
  fs=[f for f in F if '_f' in f or '_3' in f];q=Image.new('RGB',(500*4,281*-(-len(fs)//4)))
  for i,f in enumerate(fs):q.paste(Image.open(f).convert('RGB').resize((500,281)),(i%4*500,i//4*281))
  q.save('/tmp/qa/rf2.png')
asyncio.run(main())
