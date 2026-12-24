from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,vp=(320,180),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:24})")
    print(await E("""async()=>{__auto=false;const G=GAME,W=G.W,R=G.R.r;W.test.stay=true;W.test.atk=.02;BUILD.addW('sword',9999);for(let k=0;k<6;k++)for(const n of BUILD.tree('sword').nodes)BUILD.learn('sword',n.id);G.cleared=true;G.waveLeft=99;const mobs=Object.values(ASSETS.roster.enemies).filter(e=>!e.boss&&!e.basement&&e.floor>=18&&e.floor<=30).slice(0,14);for(const m of mobs){await ASSETS.sheet(m.sheet);G.testSpawn(m.id,(Math.random()-.5)*14)}await __run(3,__bot.ui);R.info.autoReset=false;let best=0,o=null;
     const src=new Map();for(let i=0;i<1500;i++){__bot.tick();if(i%40==0)W.skills.cds=[0,0,0,0];__step(1000/60);if(i%3)continue;let n=0;const c={};G.R.scene.traverseVisible(q=>{if((q.isMesh||q.isSprite)&&q.material){let r=q;while(r.parent&&r.parent!==G.R.scene)r=r.parent;if(r===W.room.group)return;n++;const k=(q.isSprite?'Sprite':q.geometry.type)+'/'+q.material.type.replace('Material','')+(q.material.blending==2?'+':'');c[k]=(c[k]||0)+1}});if(n>best){best=n;o=c}}
     return best+' '+JSON.stringify(Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,16))}"""));
    print(await E("""async()=>{const m=new Map();const c0=THREE_=null;return 1}""") if 0 else '')
    await b.close()
asyncio.run(main())
