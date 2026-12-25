# 予告の円や線が、技のあとに床へ残らないか
import os
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:%s/?device=pc&lowgfx'%os.environ.get('PORT','4173'));E=pg.evaluate
    await E("window.__auto=false;0");await E(START,dict(floor=5,room=2,god=True,atk=.0001))
    print(await E("""async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(200);await __run(.2)}const W=GAME.W,H=W.hero;const cnt=()=>{let n=0;GAME.R.scene.traverse(o=>{if(o.userData&&o.userData.area)n++});return n};const g0=GAME.R.r.info.memory.geometries;
      const e=W.enemies.find(e=>e.boss),D=e.d;const A=Object.values(GAME.RS.enemies).filter(x=>x.id!=='dummy');const kinds={};for(const d of A)for(const m of d.moves||[])(kinds[m.kind||'melee']||=[]).push([d,m]);const bad=[];let n=0;
      for(const k in kinds)for(let i=0;i<5;i++){const [d,m]=kinds[k][Math.floor((i+.5)*kinds[k].length/5)];e.d={...D,moves:[m],col:d.col,elem:d.elem};e.state='chase';e.x=0;e.z=(W.room.z0+W.room.z1)/2;H.x=2;H.z=e.z+3;e.hp=e.max;GAME.party.clear();const c0=cnt();e.startMove(m);await __run(9);const c=cnt()-e.late.length-e.teles?.length||0;n++;const left=cnt();for(let j=0;j<20&&cnt()>0;j++){e.d={...D,moves:[]};e.gcd=9;await __run(1)}if(cnt()>0)bad.push([k,m.name,cnt(),W.enemies.length,e.state,e.hp|0,GAME.mode+GAME.run.floor+'/'+GAME.run.room]);W.fx.clearAll();}
      return [n,bad.slice(0,20),__errs.splice(0,5),W.enemies.length]}"""),pg.perr[:3]);await b.close()
asyncio.run(main())
