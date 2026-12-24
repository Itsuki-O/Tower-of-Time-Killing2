# 着せ替え6着 × 武器: 立つ・走る・攻撃2コマ・回避・被弾
from lib import *
from PIL import Image
import io
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate;rows=[];WS=['sword','spear','hammer','bow','fan','whip']
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5,w:'sword'})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm,.tpanel').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.party.spawn([]);await __run(.3)}")
    for i,o in enumerate(['base','knight','mage','kimono','coat','noble']):
      w=WS[i];print(o,w,await E("async([o,w])=>{SAVE.d.outfit=o;await GAME.W.hero.reloadOutfit();await GAME.W.hero.setWeapon(w);await __run(.3);const H=GAME.W.hero;H.x=0;H.z=0;return [Object.keys(H.a.anims).length,H.a.sheet.key||'']}",[o,w]));r=[]
      for js,t in(("0",.2),("__bot.key('KeyD',1)",.3),("__bot.key('KeyD',0);await __run(.5);GAME.W.hero.startStep(0)",.1),("0",.1),("await __run(.6);GAME.W.hero.startStep(1)",.14),("await __run(.6);__bot.key('KeyA',1);__bot.key('Space',1)",.12),("__bot.key('KeyA',0);__bot.key('Space',0);await __run(.7);GAME.W.hero.inv=0;W_=GAME.W;W_.hero.pose&&W_.hero.pose('win',.95)",.5)):
        await E("async()=>{%s;await __run(%f);const H=GAME.W.hero;GAME.R.focus={x:H.x,z:H.z-1.2,zoom:.3,k:1,tk:1};__step(1);GAME.R.render=__rnd;__step(1000/60);GAME.R.render=()=>{}}"%(js.replace('W_','window.W_'),t));r.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=92))).convert('RGB').crop((330,110,630,430)))
      rows.append(r)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(7*225,6*240))
  for j,r in enumerate(rows):
    for i,f in enumerate(r):o.paste(f.resize((225,240),1),(i*225,j*240))
  o.save('/tmp/qa/ofit.png')
asyncio.run(main())
