import os
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate
    await E("window.__auto=false;0");await E(START,dict(floor=5,room=2,god=True,atk=1))
    for tap in (0,1):
      print(tap,await E("""async(tap)=>{document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(100);await __run(.2)}GAME.guardGone=true;GAME.cleared=true;GAME.run.room=GAME.run.rooms-1;let done=false,f=0;GAME.busy=false;GAME.nextRoom(true).then(()=>done=true);while(!done&&f<900){await __run(1/60);f++;if(tap&&document.querySelector('.asc')&&f%10===0)dispatchEvent(new PointerEvent('pointerdown'));await __slp(2)}const H=GAME.W.hero;await __run(1);return ['かかった秒(中の時間)',+(f/60).toFixed(2),GAME.run.floor,GAME.run.room,H.lock,GAME.busy,document.querySelectorAll('.asc').length,document.body.className,GAME.R.alt===null,__errs.splice(0,3)]}""",tap),pg.perr[:3]);
      await asyncio.sleep(1);await E("(async()=>{GAME.run.room=GAME.run.rooms-1;await GAME.buildTowerRoom()})()")
    await b.close()
asyncio.run(main())
