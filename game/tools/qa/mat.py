from lib import *
async def main():
  out=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1500,1000),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("""async()=>{__auto=false;document.querySelectorAll('.pickm,.hud,.tpanel,.banner,.toast,.vignette,.achT').forEach(e=>e.remove());const S=__SOLID,G=GAME,sc=G.R.scene;G.titleS?.close();G.titleS=null;G.R.pass.scene=sc;G.R.pass.camera=G.R.cam;G.W.clearEntities();G.W.room.group.visible=false;sc.background.set(0x30303c);sc.fog=null;const M=G.R.hd.uniforms;M.uBlur.value=0;
     const Q={ice:['icicle#0','icicle#1','icicle#2','crystal#1','crystal#3','sword','boulder#1'],lava:['ember#0','ember#1','ember#2','boulder#0','sword','dragon','rock#2'],bolt:['bolt','drone','sword','star','ember#1'],toxic:['drop','snake','blot','crystal#2','ember#2'],shadow:['soul','hand','skull','claw','ember#3'],thorn:['thornvine#0','thornvine#1','leaf','bamboo','log'],rock:['spire#0','spire#1','rock#0','boulder#3','tomb','fist'],rune:['rune','crystal#0','crystal#2','moon','page'],blade:['sword','katana','axe','shield','gear','scythe'],ink:['blot','dragon','drop','fan','hand'],petal:['petal','butterfly','fan','bird'],wind:['ember#0','bird','fan','tube'],water:['drop','ember#2','dragon','crystal#3','blot'],light:['star','sun','sword','ember#0','moon']};
     const C=G.R.scene.children.find(c=>c.isMesh)?.constructor||Object;let r=0;for(const f in Q){Q[f].forEach((o,i)=>{const [k,v]=o.split('#');const m=new C(S.obj(k,+(v||0)),S.sm(f));const col=r%2,row=r>>1;m.position.set(col*8.2-7.2+i*1.12,6.1-row*1.72,0);m.scale.setScalar(1.45);m.rotation.set(.25,.5,0);sc.add(m)});r++}
     G.R.fixed=null;G.R.cam.position.set(0,1,17);G.R.cam.lookAt(0,1,0);G.R.cam.fov=38;G.R.cam.updateProjectionMatrix();for(let i=0;i<2;i++){G.R.comp.render();await __slp(200)}}""")
    await pg.screenshot(path=out+'.png');print(await E("__errs.slice(0,3)"),pg.perr[:2]);await b.close()
asyncio.run(main())
