# 主の間へ入ったとき、階層ごとの戦いの曲が鳴るか
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate;er=pg.perr;await E('SFX.unlock();0')
    print(await E(START,dict(floor=5,room=0,god=True,atk=1)))
    for k,f in [('tower',x) for x in (5,15,25,35,45,53,60,65,73,78,85,95,100)]+[('basement',5),('endless',7),('endless',10)]:
      r=await E("""async([k,f])=>{GAME.run.kind=k;GAME.run.floor=f;GAME.floor=f;GAME.run.room=0;GAME.guardGone=false;await Promise.race([GAME.buildTowerRoom(),__slp(8000)]);const a=BGM.cur;GAME.run.room=GAME.run.rooms-1;GAME.guardGone=false;await Promise.race([GAME.buildTowerRoom(),__slp(8000)]);const t=performance.now();for(let i=0;i<40&&BGM.on!==BGM.cur;i++)await __slp(100);return [k,f,GAME.biomeOf(f).name,'道中',a,'主',BGM.cur,'鳴っている',BGM.on,Math.round(performance.now()-t)+'ms']}""",[k,f]);print(*r,flush=True)
    print(await E("__errs.splice(0,5)"),er[:3]);await b.close()
asyncio.run(main())
