# 画面を開いて撮る   scr.py out "js1;;js2;;…" [m] [階]
from lib import *
from PIL import Image
import os;BP=os.environ.get('BP','')
async def main():
  out=sys.argv[1];J=sys.argv[2].split(';;');mob='m' in sys.argv[3:] or 'p' in sys.argv[3:];por='p' in sys.argv[3:];vp=(393,852) if por else (852,393) if mob else (1280,720)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/'+BP+'?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;BUILD.addC(60);BUILD.addW(W.hero.w.id,60);document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none')}")
    for i,j in enumerate(J):
      try:
        await E("async()=>{%s;await __run(1.4);GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(1000/60);await __slp(120)}GAME.R.render=()=>{}}"%j)
      except Exception as e: print('ERR',j[:60],str(e)[:200])
      f=f'/tmp/qa/{out}_{i}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  C=5 if por else 2;W=400 if por else 1000;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
