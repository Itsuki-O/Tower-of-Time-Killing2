from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate;print('open',flush=True)
    await E("("+START+")({god:true,atk:1,floor:12})");print('start',flush=True)
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};GAME.paused=false;const W=GAME.W;W.test.stay=true;W.timers=[];GAME.cleared=true;GAME.waveLeft=99}""");print('a',flush=True)
    await E("async()=>{await GAME.W.hero.setWeapon('whip')}");print('b',flush=True)
    await E("async()=>{BUILD.addW('whip',99999);BUILD.addC(99999)}");print('c',flush=True)
    await E("async()=>{for(let k=0;k<6;k++)for(const n of BUILD.tree('whip').nodes)BUILD.learn('whip',n.id);GAME.W.hero.refresh()}");print('d',flush=True)
    for i in range(8):
      r=await E("async()=>{const W=GAME.W;const ids=Object.keys(ASSETS.roster.enemies).filter(x=>!ASSETS.roster.enemies[x].boss);const id=ids[(Math.random()*300)|0];GAME.testSpawn('dummy',0);GAME.testSpawn(id,Math.random()*6-3);await __slp(40);await __run(.2);return [id,W.enemies.map(e=>e.d.id+':'+e.state)]}");print(r,flush=True)
    await b.close()
asyncio.run(main())
