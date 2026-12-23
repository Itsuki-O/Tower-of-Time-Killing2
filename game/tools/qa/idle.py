# 全武器の正面立ち姿を並べる
from lib import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none');const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.openStar();await __slp(900);await __run(.5)}")
    ids='sword dagger spear bow gadget hammer staff brush axe scythe whip fist tome fan gunlance kusari shield umbrella harp boomerang hero'.split()
    ids='sword dagger spear bow gadget hammer staff brush axe scythe whip fist tome fan gunlance kusari shield umbrella harp boomerang hero'.split()
    print(ids)
    for w in ids:
      await E("async()=>{for(const n of BUILD.tree('%s').nodes);await GAME.stage.weapon('%s');await __slp(200);await __run(1.6);GAME.R.render=__rnd;__step(16);await __slp(80);GAME.R.render=()=>{}}"%(w,w))
      f=f'/tmp/qa/idle_{w}.png';await pg.screenshot(path=f,clip=dict(x=520,y=230,width=240,height=320));F.append(f)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(240*8,320*-(-len(F)//8)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB'),(i%8*240,i//8*320))
  o.save('/tmp/qa/idle.png')
asyncio.run(main())
