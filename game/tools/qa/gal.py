from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1400,900),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("""async()=>{__auto=false;document.querySelectorAll('.pickm,.hud,.tpanel,.banner,.toast,.vignette,.achT').forEach(e=>e.remove());const S=__SOLID,G=GAME,sc=G.R.scene;G.titleS?.close();G.titleS=null;G.R.pass.scene=sc;G.R.pass.camera=G.R.cam;G.W.clearEntities();G.W.room.group.visible=false;sc.background.set(0x4a4c5c);sc.fog=null;const M=G.R.hd.uniforms;M.uBlur.value=0;const fs=['blade','light','lava','ice','shadow','thorn','rock','water','petal','rune','toxic','ink','wind','bolt'];const own={petal:'petal',butterfly:'petal',leaf:'thorn',icicle:'ice',snow:'ice',drop:'water',blot:'ink',ember:'lava',boulder:'rock',rock:'rock',spire:'rock',soul:'shadow',hand:'shadow',bolt:'bolt',bamboo:'thorn',thornvine:'thorn',log:'thorn',stump:'thorn',star:'light',moon:'light',sun:'light',note:'light',snake:'toxic',wall:'rock',tomb:'rock',crystal:'rune',rune:'rune',page:'light',talisman:'lava',gate:'lava',wolf:'blade',dragon:'lava',claw:'lava',doll:'shadow'};
     S.OBJS.forEach((o,i)=>{const m=new (GAME.R.scene.children.find(c=>c.isMesh)?.constructor||Object)(S.obj(o),S.sm(own[o]||'blade'));const c=i%13,r=Math.floor(i/13);m.position.set((c-6)*1.75,0,0);m.scale.setScalar(1.45);const y=(2-r)*2+1;m.position.set((c-6)*1.75,y,0);m.rotation.set(.25,.5,0);sc.add(m)});
     G.R.fixed=null;G.R.cam.position.set(0,1.5,17);G.R.cam.lookAt(0,1.2,0);G.R.cam.fov=38;G.R.cam.updateProjectionMatrix();for(let i=0;i<2;i++){G.R.comp.render();await __slp(200)}}""")
    await pg.screenshot(path='gal.png');print(await E("__SOLID.OBJS.join(' ')"),pg.perr);await b.close()
asyncio.run(main())
