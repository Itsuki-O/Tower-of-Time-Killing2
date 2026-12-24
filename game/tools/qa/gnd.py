from lib import *
async def main():
  out=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1400,900),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("""async()=>{__auto=false;document.querySelectorAll('.pickm,.hud,.tpanel,.banner,.toast,.vignette,.achT').forEach(e=>e.remove());const S=__SOLID,G=GAME;G.titleS?.close();G.titleS=null;G.W.clearEntities();G.W.hero.a.group&&0;G.R.pass.scene=G.R.scene;G.R.pass.camera=G.R.cam;G.R.hd.uniforms.uBlur.value=0;const F=['lava','ice','bolt','toxic','shadow','thorn','rock','rune','blade','ink','petal','wind','water','light'];F.forEach((f,i)=>{for(const e of [0,1]){const q=S.patch(-9.6+(i%7)*3.2,-7+Math.floor(i/7)*6.4+(e?0:2.9),1.4,f,e);q.material.uniforms.uA.value=1;q.position.y=.06}});G.W.hero.x=0;G.W.hero.z=30;
     const c=G.R.cam;c.position.set(0,19,9);c.lookAt(0,0,-2);c.fov=38;c.updateProjectionMatrix();for(let i=0;i<2;i++){G.R.comp.render();await __slp(150)}}""")
    await pg.screenshot(path=out+'.png');print(await E("__errs.slice(0,3)"),pg.perr[:2]);await b.close()
asyncio.run(main())
