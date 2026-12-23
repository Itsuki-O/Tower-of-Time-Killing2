# 星脈の回路の実演(技・奥義)を時間順に並べる  demo.py out weapon idx,idx,... [o]
from lib import *
from PIL import Image
async def main():
  out,w=sys.argv[1],sys.argv[2];ks=[int(x) for x in sys.argv[3].split(',')]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none');const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.openStar();await __slp(900);await GAME.stage.weapon('%s');await __run(.5)}"%w)
    for k in ks:
      await E("async()=>{const lib=BUILD.lib('%s'),S=GAME.stage;if(%d<100){const s=lib.skills[%d];S.skill(BUILD.skill('%s',s.id).t,s.n)}else{const o=lib.ougi[%d];S.ougi(o.name||o.n,0xffd27a,o.elem)}}"%(w,k,k%100,w,k%100))
      for dt in ([.45,.2,.2,.3] if k<100 else [.7,.6,.7,.8]):
        await E("async()=>{await __run(%f);GAME.R.render=__rnd;__step(16);await __slp(60);GAME.R.render=()=>{}}"%dt)
        f=f'/tmp/qa/d_{len(F)}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(500*4,281*(len(F)//4)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((500,281)),(i%4*500,i//4*281))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
