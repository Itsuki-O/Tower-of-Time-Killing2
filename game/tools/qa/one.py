# 1つの武器の技をひとつずつ。記憶の量も出す  one.py whip
from lib import *
async def main():
  w=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:12})")
    n=await E("""async(w)=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;W.timers=[];GAME.cleared=true;GAME.waveLeft=99;const H=W.hero;await H.setWeapon(w);BUILD.addW(w,99999);BUILD.addC(99999);for(let k=0;k<6;k++)for(const n of BUILD.tree(w).nodes)BUILD.learn(w,n.id);H.refresh();for(let i=0;i<4;i++)GAME.testSpawn('dungeon_01',i-2);await __slp(300);await __run(1.5);return BUILD.lib(w).skills.length}""",w)
    for i in list(range(100,105))+list(range(n)):
      try:
        r=await asyncio.wait_for(E("""async(i)=>{const W=GAME.W,H=W.hero;if(i>=100){const o=BUILD.lib(H.w.id).ougi[i-100];const B0=BUILD.ougi;const r0=__real();H.state='free';H.x=0;H.z=1.5;BUILD.ougi=()=>({...o,k:'ougi'});W.skills.gauge=100;W.skills.ougiT=0;W.skills.ougi();await __run(5.6);BUILD.ougi=B0;return [o.name||o.n,Math.round(__real()-r0),Math.round(performance.memory.usedJSHeapSize/1e6),W.fx.list.length,W.skills.objs.length,__errs.slice(0,2)]}const s=BUILD.lib(H.w.id).skills[i];const t=BUILD.skill(H.w.id,s.id).t;H.state='free';H.x=0;H.z=1.5;const a=performance.now();const r0=__real();H.skillPose(t.m,.42);W.skills.run(t,{src:'skill',name:s.n});await __run(3);return [s.n,t.m,Math.round(__real()-r0),Math.round(performance.memory.usedJSHeapSize/1e6),W.enemies.length,W.fx.list.length,W.skills.objs.length,__errs.length]}""",i),40);print(i,r,flush=True)
      except Exception as e:print(i,'!!',str(e)[:120],flush=True);break
    await b.close()
asyncio.run(main())
