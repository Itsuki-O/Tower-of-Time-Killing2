from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(640,360));E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:5})")
    print(await E("""async()=>{__auto=false;const W=GAME.W,S=W.skills,H=W.hero;W.test.stay=true;W.test.atk=.0001;await H.setWeapon('sword');BUILD.addW('sword',99999);BUILD.addC(9999);for(let k=0;k<6;k++)for(const n of BUILD.tree('sword').nodes)BUILD.learn('sword',n.id);const o=[];for(let i=0;i<4;i++){S.clear();await __run(.3);S.gauge=100;S.ougiT=0;o.push(['pre',S.ougiOn,S.canOugi(),H.state,!!BUILD.ougi('sword')]);S.ougi();await __run(1);o.push(['mid',S.ougiOn,S.objs.length,W.freezeT]);await __run(2.4)}return o.concat(__errs.slice(0,4))}"""));await b.close()
asyncio.run(main())
