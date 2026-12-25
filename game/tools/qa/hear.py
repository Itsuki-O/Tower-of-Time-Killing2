from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate;await E('SFX.unlock();0');await E(START,dict(floor=15,room=0,god=True,atk=1));await E("async()=>{GAME.run.room=GAME.run.rooms-1;GAME.guardGone=false;await GAME.buildTowerRoom();for(let i=0;i<40&&BGM.on!==BGM.cur;i++)await __slp(100)}");print(await E("[SAVE.d.songs,__errs.splice(0,3)]"),pg.perr[:2]);await b.close()
asyncio.run(main())
