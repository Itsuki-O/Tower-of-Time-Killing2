# 画面ひととおり   ui.py out [m]
from lib import *
from PIL import Image,ImageDraw
async def main():
  out=sys.argv[1];mob='m' in sys.argv[2:]
  vp=(852,393) if mob else (1280,720)
  async with async_playwright() as p:
    b,pg=await open_(p,f'http://localhost:4173/?device={"mobile" if mob else "pc"}',vp=vp,render=True);E=pg.evaluate;F=[]
    async def snap(n):
      await E("async()=>{__auto=false;for(let i=0;i<6;i++){__step(1000/60);await __slp(60)}}");f=f'/tmp/qa/{out}_{len(F)}.png';await pg.screenshot(path=f);F.append((n,f));print(n,flush=True)
    await E("GAME.R.auto=false");await E("async()=>{await __slp(1500)}");await snap('title')
    await E("window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("GAME.R.render=__rnd;__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;0")
    print(await E("[Object.getOwnPropertyNames(GAME.ui.__proto__).join(' '),Object.getOwnPropertyNames(GAME.__proto__).join(' ')]"))
    for n,js in [('tree',"GAME.ui.openTree?.()")]:
      await E("async()=>{%s;await __run(1.2)}"%js);await snap(n)
    print(await E("document.body.innerHTML.length"),pg.perr[:3]);await b.close()
  W=1000;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*2,H*-(-len(F)//2)))
  for i,(n,f) in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%2*W,i//2*H))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
