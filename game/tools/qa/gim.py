# 水の主・溶岩の主の大技  gim.py out floor
from lib import *
from PIL import Image
import io
async def main():
  out=sys.argv[1];fl=int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:%d})"%fl)
    r=await E("""async(fl)=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;GAME.run.room=GAME.roomsPer||2;let dn=0;GAME.ui.wipe(async()=>{await GAME.buildTowerRoom()}).then(()=>dn=1);await __run(12,()=>dn);await __run(8,()=>W.enemies.some(e=>e.gim));await __run(3);const st=document.createElement('style');st.textContent='.hud,.tpanel,.banner,.dmg,.achT,.skname,.dtban,.sigcall,.bossintro{display:none!important}';document.head.appendChild(st);const e=W.enemies.find(e=>e.gim);if(!e)return 'no gim '+W.enemies.length;W.bossT.reset?.();e.gim.start();return e.d.name}""",fl);print(r)
    for t in [1.6,1.2,1.4,1.6,1.2,.8,1.2,1.2,1.4,1.2,1.2,1.2]:
      await E("async(d)=>{await __run(d);GAME.R.render=__rnd;__step(1000/60);await __slp(60);GAME.R.render=()=>{}}",t);F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
    await E("async()=>{await __run(8)}");print(await E("[GAME.W.enemies.find(e=>e.gim)?.gim.active,__errs.slice(0,4)]"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(480*4,270*3))
  for i,f in enumerate(F):o.paste(f.resize((480,270)),(i%4*480,i//4*270))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
