# 主人公の動きのコマ送り  mv.py out weapon
from lib import *
from PIL import Image
import io
async def main():
  out=sys.argv[1];w=sys.argv[2]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate;rows=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:false,atk:1,floor:5,w:'%s'})"%w)
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm,.tpanel').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.R.focus={x:0,z:0,zoom:.28,k:1,tk:1};W.hero.x=-1;W.hero.z=0;await __run(.3)}")
    async def strip(name,js,n,step):
      await E(js);r=[]
      for i in range(n):
        s=await E("async()=>{await __run(%f);const H=GAME.W.hero;if(GAME.R.focus)Object.assign(GAME.R.focus,{x:H.x,z:H.z-1.5,k:1,tk:1});GAME.R.render=__rnd;__step(1000/60);GAME.R.render=()=>{};return H.a.cur+' '+H.a.fi}"%step)
        im=Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=93))).convert('RGB').crop((350,130,610,430));r.append((im,s))
      print(name,[x[1] for x in r]);rows.append([x[0] for x in r])
    K="__bot.key('%s',%d);"
    await strip('run right',K%('KeyD',1),12,.05);await strip('turn down',K%('KeyD',0)+K%('KeyS',1),12,.034);await strip('turn left',K%('KeyS',0)+K%('KeyA',1),12,.034);await strip('stop',K%('KeyA',0),12,.034)
    await strip('dodge',K%('KeyD',1)+K%('Space',1),12,.02);await E(K%('KeyD',0)+K%('Space',0)+"0");await E("__run(1)")
    await strip('hit',"GAME.W.hero.hurt(3,GAME.W.hero.x+1,GAME.W.hero.z)",12,.02);await E("__run(1)")
    await strip('blow',"GAME.W.hero.hp=100;GAME.W.hero.hurt(60,GAME.W.hero.x+1,GAME.W.hero.z)",12,.075);await E("__run(1)")
    await strip('leap',"GAME.W.hero.leapTo(GAME.W.hero.x-3,GAME.W.hero.z,.45)",12,.045);await strip('win',"GAME.W.hero.pose('win',.95)",12,.06)
    await E("async()=>{await __run(1);window.__fd=GAME.W.onHeroDead;GAME.W.onHeroDead=()=>{}}");await strip('down',"GAME.W.hero.fall()",12,.075)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(12*150,len(rows)*173))
  for j,r in enumerate(rows):
    for i,im in enumerate(r):o.paste(im.resize((150,173),Image.LANCZOS),(i*150,j*173))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
