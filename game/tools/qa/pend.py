# 増援が残っている時に中断→再開: 残りの敵が全部来て、倒すと先へ進めるか
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,render=False);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:12})")
    print(await E("""async()=>{__auto=false;const o=[];const G=GAME,W=G.W;for(let i=0;i<6;i++){await __run(.5);for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];G.cleared=false;G.waveIdx=0;G.waveLeft=0;G.pend=[];G.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());G.paused=false;
     G.spawnWave();await __run(.5+i*.35);const a=[W.enemies.length,G.pend.length,G.waveLeft,G.waveIdx];G.suspendRun();for(let k=0;k<200&&(G.mode!=='lobby'||G.busy);k++){await __slp(20);await __run(.1)}await __run(1);G.resumeRun();for(let k=0;k<200&&(G.mode!=='tower'||G.loading||G.busy);k++){await __slp(30);await __run(.1)}await __run(8);const c=[W.enemies.length,G.pend.length,G.waveLeft];
     for(let k=0;k<60&&!G.cleared;k++){for(const e of [...W.enemies])if(e.state!=='dying')e.hit(1e9,false,0,0);await __run(.5);document.querySelectorAll('.pickm').forEach(e=>e.remove());G.paused=false}o.push([a,c,G.cleared])}return o}"""),pg.perr[:3],await E("__errs.slice(0,3)"));await b.close()
asyncio.run(main())
