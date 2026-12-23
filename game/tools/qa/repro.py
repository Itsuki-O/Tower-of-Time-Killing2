from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate
    print(await E("("+START+")({god:true,atk:1,floor:5})"))
    # 1. 奥義の最中に部屋を移る
    print('奥義中に部屋移動→敵の停止:',await E("""async()=>{__auto=false;const W=GAME.W,w=W.hero.w.id;const L=BUILD.lib(w);const o=L.ougi[0];const B0=BUILD.ougi.bind(BUILD);BUILD.ougi=()=>({...o,k:'ougi'});W.skills.gauge=100;await __run(2);W.skills.gauge=100;W.skills.ougi();await __run(.5);let d=false;GAME.run.room=1;GAME.ui.slide(async()=>{await GAME.buildTowerRoom()}).then(()=>d=true);await __run(8,()=>d);await __run(8,__bot.ui);const e=W.enemies.map(e=>[e.x,e.z,e.t]);await __run(3,__bot.ui);const mv=W.enemies.filter((q,i)=>e[i]&&Math.hypot(q.x-e[i][0],q.z-e[i][1])>.05||false).length;BUILD.ougi=B0;return {freezeT:W.freezeT,enemies:W.enemies.length,states:W.enemies.map(e=>e.state).join(),moved:mv};}"""))
    # 2. 主の間を片づけたあと中断→再開
    print('主撃破後の中断→再開:',await E("""async()=>{const W=GAME.W;W.freezeT=0;GAME.run.room=2;let d=false;GAME.ui.slide(async()=>{await GAME.buildTowerRoom()}).then(()=>d=true);await __run(8,()=>d);await __run(5,__bot.ui);W.enemies.filter(e=>e.boss).forEach(e=>{e.hp=1;e.die()});__bot.noclick=false;await __run(14,()=>{__bot.tick();return !!GAME.stairs});const st=!!GAME.stairs;GAME.paused=false;GAME.suspendRun();await __run(4);GAME.resumeRun();await __run(9,__bot.ui);return {前:st,後の階段:!!GAME.stairs,敵:W.enemies.length,扉:!!GAME.W.room.door,cleared:GAME.cleared,mode:GAME.mode};}"""))
    print('errs',await E("__errs.slice(0,6)"),pg.perr[:3]);await b.close()
asyncio.run(main())
