from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:8,floor:2})");await E("__auto=false;Math.__r=Math.random;0")
    print(await E("""async()=>{const G=GAME;G.run.room=1;const r=Math.random;Math.random=()=>.1;let d=0;G.buildTowerRoom().then(()=>d=1);await __run(3,()=>d);Math.random=r;const out=[G.W.room.door.open,G.trial,G.spots.map(s=>s.label)];await __run(2,__bot.ui);await __run(1.5,__bot.tick);for(let i=0;i<9;i++){await __run(.017,__bot.tick);out.push([+G.W.hero.x.toFixed(1),G.W.hero.z,G.W.hero.vz,G.W.hero.state,JSON.stringify(__bot.st),G.busy,G.run.room])}return out}"""))
    await b.close()
asyncio.run(main())
