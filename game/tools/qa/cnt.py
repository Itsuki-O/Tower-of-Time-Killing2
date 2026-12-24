from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4173/?device=pc&lowgfx',vp=(320,180),render=True);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:2})")
    for f,rm in ((3,0),(14,0),(23,2),(34,0),(44,0),(52,0),(57,0),(66,0),(75,0),(78,0),(88,0),(95,0),(100,2),(101,2)):
      print(f,rm,await E("""async(o)=>{__auto=false;const G=GAME,R=G.R.r;G.run.floor=o[0];G.floor=o[0];G.run.room=o[1];let d=0;G.ui.wipe(async()=>{await G.buildTowerRoom()}).then(()=>d=1);await __run(12,()=>d);await __run(1);const g=G.W.room.group;const c={};let m=0,l=0,sm=0;const mats=new Map();g.traverse(o=>{if(o.isPointLight&&o.visible)l++;if((o.isMesh||o.isPoints||o.isSprite)&&o.visible){m++;const k=o.material.type+(o.isInstancedMesh?'I':'')+(o.material.transparent?'T':'');c[k]=(c[k]||0)+1;mats.set(o.material,(mats.get(o.material)||0)+1);if(o.castShadow)sm++}});R.info.autoReset=false;R.info.reset();G.R.r.shadowMap.needsUpdate=false;G.R.render();const a=R.info.render.calls;return JSON.stringify({描画:a,物:m,材質:mats.size,影:sm,灯:l,三角k:Math.round(R.info.render.triangles/1000),c})}""",[f,rm]))
    await b.close()
asyncio.run(main())
