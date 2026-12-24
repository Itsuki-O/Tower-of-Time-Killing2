from lib import *
async def main():
  async with async_playwright() as p:
    for n,dev,vp in(('a','pc',(1280,720)),('b','mobile',(852,393)),('c','mobile',(393,852))):
      b,pg=await open_(p,'http://localhost:4173/?device='+dev,vp=vp,render=True);E=pg.evaluate
      await E("async()=>{GAME.R.auto=false;const r=GAME.R.render;GAME.R.render=()=>{};await __run(9);GAME.R.render=r;for(let i=0;i<6;i++){__step(17);await __slp(60)}GAME.R.render=()=>{};GAME.R.r.info.autoReset=true}")
      await pg.screenshot(path=f'/tmp/qa/tt_{n}.png');print(n,await E("__errs.slice(0,3)"),pg.perr[:3]);await b.close()
asyncio.run(main())
