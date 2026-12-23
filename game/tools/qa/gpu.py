# どの部品が重いか: 部屋に物を足し引きして1コマの描画時間を測る(ソフト描画)
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(852,393),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;GAME.R.setPR(1);window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:30,room:2})")
    print(await E("""async()=>{__auto=false;GAME.maybePick=()=>{};GAME.paused=false;await __run(4);const R=GAME.R,g=R.r.getContext(),px=new Uint8Array(4);const T=(f)=>{f&&f();const a=[];for(let i=0;i<7;i++){R.r.shadowMap.needsUpdate=false;const t=__real();__rnd.call(R);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);a.push(__real()-t)}a.sort((x,y)=>x-y);return Math.round(a[3])};
      const G=GAME.W.room.group,o={};T();o.全部=T();const inst=G.children.filter(c=>c.userData.dyn);inst.forEach(c=>c.visible=false);o.草木なし=T();inst.forEach(c=>c.visible=true);const far=G.children.filter(c=>!c.isLight&&c.position.z<GAME.W.room.z0-1);far.forEach(c=>c.visible=false);o.奥の景色なし=T();far.forEach(c=>c.visible=true);const tr=[];G.traverse(c=>{const m=c.material;if(m&&m.transparent&&c.visible){tr.push(c)}});tr.forEach(c=>c.visible=false);o.半透明なし=T();tr.forEach(c=>c.visible=true);const L=[];G.traverse(c=>{if(c.isPointLight)L.push(c)});o.点光源=L.length;R.nopost=true;o.後処理なし=T();R.nopost=false;G.visible=false;o.部屋なし=T();return o}"""));await b.close()
asyncio.run(main())
