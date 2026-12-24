# 101層の必殺を、時刻を決めて撮る: ult.py A "0.8,2.5,..." [m]
from lib import *
from PIL import Image
async def main():
  K=sys.argv[1];TS=[float(x) for x in sys.argv[2].split(',')];mob='m' in sys.argv[3:];vp=(852,393) if mob else (1100,620)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate;F=[]
    await E("window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    await E(START,dict(floor=101,god=True,atk=.0001));await E("async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1.5);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;for(let i=0;i<40&&!GAME.W.enemies.length;i++){await __slp(300);await __run(.2)}await __run(1);document.querySelectorAll('.tpanel,.tpanel-tab').forEach(e=>e.style.display='none');const e=GAME.W.enemies[0];e.seat=0;e.rise=-1;e.state='chase';e.gcd=1;GAME.duelCam(e);GAME.W.hero.x=0;GAME.W.hero.z=(GAME.W.room.z0+GAME.W.room.z1)/2+6;await __run(1.2);e.dtN=%d;e.hp=e.max*%s;window.__t0=0;for(let i=0;i<30&&!GAME.W.bossT.on;i++)await __run(1/60)}"%((0,'.6') if K=='A' else (1,'.3')))
    await E("window.__mv=0;0")
    for t in TS:
      await E("async(t)=>{const B=GAME.W.bossT,H=GAME.W.hero;while(B.on&&B.t<t){const a=B.t*.7+.6,c=(GAME.W.room.z0+GAME.W.room.z1)/2;if(window.__walk!==0){H.x=Math.cos(a)*7.5;H.z=c+Math.sin(a)*7.5}await __run(1/30)}GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(8);await __slp(60)}GAME.R.render=()=>{}}",t)
      f=f'/tmp/qa/ul_{K}{t}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("__errs.slice(0,4)"),pg.perr[:3],await E("GAME.W.bossT.hits"));await b.close()
  C=3;W=600;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/ul{K}.png')
asyncio.run(main())
