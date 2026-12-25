# ふつうの敵の技を、当たる瞬間に撮る
import os
from lib import *
from PIL import Image
K=['aoe','shot','waves','pull','barrage','place','lob','strikeRing','leap','wind','sweepWall','beam','spikeLine','buff','cross','dash','cone','blink']
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:%s/?device=pc'%os.environ.get('PORT','4173'),vp=(1000,560),render=True);E=pg.evaluate;F=[]
    await E("window.__noIntro=1;window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E(START,dict(floor=int(sys.argv[1]),room=2,god=True,atk=.0001));await E("async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(200);await __run(.2)}await __run(1.5);document.querySelectorAll('.tpanel,.tpanel-tab').forEach(e=>e.style.display='none');window.__E=GAME.W.enemies.find(e=>e.boss);window.__D=__E.d}")
    for k in K:
      for ph in (0,1):
        await E("""async([k,ph])=>{const e=__E,W=GAME.W,H=W.hero;const A=Object.values(GAME.RS.enemies).filter(x=>x.id!=='dummy');if(ph===0){W.fx.clearAll();const f=m=>k==='dash'?m.dash:k==='cone'?m.shape==='cone'&&(m.kind||'melee')==='melee':m.kind===k;const c=A.filter(d=>(d.moves||[]).some(f));const d=c[Math.floor(c.length*SEED)%c.length];const m={...d.moves.find(f),then:undefined};e.d={...__D,moves:[m],cds:{},col:d.col,elem:d.elem};e.clearTeles();e.late=[];e.state='chase';e.t=0;e.x=0;e.z=(W.room.z0+W.room.z1)/2-3;H.x=2.5;H.z=e.z+4;e.hp=e.max;e.startMove(m);window.__M=m;let g=0;while(e.state==='wind'&&e.t<m.wind*.75&&g++<300)await __run(1/60)}
          else{let g=0;while((e.state==='wind'||e.state==='leap')&&g++<200)await __run(1/60);const n=k==='shot'||k==='barrage'?22:k==='lob'?36:k==='dash'?10:k==='sweepWall'||k==='spikeLine'||k==='waves'?14:3;for(let i=0;i<n;i++)await __run(1/60)}
          GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(3);await __slp(40)}GAME.R.render=()=>{};return __M.name}""".replace('SEED',sys.argv[2]),[k,ph])
        f=f'/tmp/qa/em_{k}{ph}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
  C=4;W=460;H=258;o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save('/tmp/qa/emove.png')
asyncio.run(main())
