from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate;R=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5,w:'hero'})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm,.tpanel').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];GAME.cleared=true;await __run(.3)}")
    from PIL import Image;import io
    for js,t in(("0",.2),("__bot.key('KeyS',1);await __run(.2);__bot.key('KeyS',0)",.5),("__bot.key('KeyD',1)",.4),("__bot.key('KeyD',0);await __run(.5);GAME.W.hero.startStep(0)",.12),("await __run(.6);GAME.W.hero.startStep(2)",.2),("0",.8)):
      await E("async()=>{%s;await __run(%f);const H=GAME.W.hero;GAME.R.focus={x:H.x,z:H.z-1.2,zoom:.26,k:1,tk:1};__step(1);GAME.R.render=__rnd;__step(1000/60);GAME.R.render=()=>{}}"%(js,t));R.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB').crop((280,90,680,450)))
    print(await E("[GAME.W.hero.w.id,__errs.slice(0,3)]"));await b.close();o=Image.new('RGB',(1200,720))
    for i,r in enumerate(R):o.paste(r,(i%3*400,i//3*360))
    o.save('/tmp/qa/hsg.png')
asyncio.run(main())
