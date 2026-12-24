from lib import *
async def main():
  async with async_playwright() as p:
   for d in('pc','mobile'):
    b,pg=await open_(p,'http://localhost:4173/?device='+d,vp=(320,180),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.mode='lobby';0")
    await E("(async()=>{GAME.playIntro()})();0")
    for _ in range(200):
      await E("(async()=>{for(let i=0;i<12;i++){__step(30);await __slp(10)}})()")
      if await E("!!window.__pv"):break
    for q in(3,22,46,50,56,66):
      print(d,q,await E("(q)=>{const R=GAME.R,r=R.r;__pvAt=q;__pv.frame();r.info.autoReset=false;R.busyT=9;R.pinT=5;__rnd.call(R);r.info.reset();const o=r.shadowMap;o.needsUpdate=true;R.comp.render();const a=[r.info.render.calls,Math.round(r.info.render.triangles/1000)+'k'];r.info.reset();o.needsUpdate=false;R.comp.render();a.push(r.info.render.calls,Math.round(r.info.render.triangles/1000)+'k');r.info.autoReset=true;return a}",q))
    await b.close()
asyncio.run(main())
