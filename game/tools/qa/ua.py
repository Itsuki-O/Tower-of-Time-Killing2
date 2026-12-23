# 全部の主の必殺を2回ずつ、最後まで回して失敗がないか確かめる   ua.py 開始 終了
from lib import *
async def main():
  a,z=int(sys.argv[1]),int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(480,270));E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:8})")
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.timers=[];GAME.cleared=true;GAME.waveLeft=99;GAME.party.spawn([]);window.__ids=Object.values(ASSETS.roster.enemies).filter(e=>e.boss).map(e=>e.id)}""")
    n=await E("__ids.length");bad=0
    for i in range(a,min(z,n)):
      r=await E("""async(i)=>{const W=GAME.W,id=__ids[i],d=ASSETS.roster.enemies[id];const o=[id];const e0=__errs.length;await ASSETS.sheet(d.sheet);for(const n of [1,2]){W.bossT.reset();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.clearEntities();GAME.testSpawn(id,0);for(let q=0;q<60&&!W.enemies.length;q++)await __slp(30);await __run(1.4);const e=W.enemies[0],H=W.hero;H.x=2;H.z=1.5;H.state='free';e.dtN=n-1;e.gcd=99;W.bossT.start(e);const T0=W.time;W.bossT.hits=0;let hit=0;const h0=H.hurt;H.hurt=function(...a){hit++;return h0.apply(this,a)};let mx=0;for(let k=0;k<40&&W.bossT.on;k++){await __run(.25);mx=Math.max(mx,GAME.R.scene.children.length)}H.hurt=h0;const R=W.room;o.push([W.bossT.on?'STUCK':'ok',+(W.time-T0).toFixed(1),hit,e.state,mx,isFinite(H.x)&&H.x>=R.x0-1&&H.x<=R.x1+1&&H.z>=R.z0-1&&H.z<=R.z1+1?'':'HEROOUT',e.a.mesh.visible?'':'HIDDEN'])}await __run(1.2);o.push(GAME.R.scene.children.length,__errs.slice(e0,e0+2));return o}""",i)
      if 'STUCK' in str(r) or 'HERO' in str(r) or 'HIDD' in str(r) or r[-1]: bad+=1;print('BAD',r,flush=True)
      elif i%10==0: print(r,flush=True)
    print('done',a,z,'bad',bad,pg.perr[:3],flush=True);await b.close()
asyncio.run(main())
