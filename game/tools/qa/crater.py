from lib import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    F=[]
    for fl in map(int,(sys.argv[1] if len(sys.argv)>1 else '3,13,24,45,65,85').split(',')):
      b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1100,620),render=True);E=pg.evaluate
      await E("GAME.R.auto=false;window.__rnd=window.__rnd||GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0");await E("("+START+")({god:true,atk:.01,floor:%d,room:0})"%fl)
      await E("""async()=>{const W=GAME.W;const H=W.hero;await __slp(1200);await __run(1.5);document.querySelector('.pickm [data-p=later]')?.click();await __run(1);await __slp(300);W.enemies.forEach(e=>{e.x=H.x+8;e.z=H.z-5;e.update=()=>{}});SOLID_.scar(H.x-4,H.z-1.5,2.6,'thorn',6);SOLID_.scar(H.x+4.2,H.z-.5,3.4,'lava',6);SOLID_.scar(H.x+.4,H.z-3.8,1.5,'shadow',6);SOLID_.scar(H.x-.8,H.z+2.6,1.1,'ice',6);BIG_.fissure(H.x+1,H.z+2.5,H.x+7,H.z+3,1,4,'toxic');await __run(.8);GAME.R.render=__rnd;__step(16);__step(16);GAME.R.render=()=>{}}""")
      f=f'/tmp/qa/cr{fl}.png';await pg.screenshot(path=f);F.append(f);print(fl,await E('GAME.mode+GAME.busy'),await E("__errs.splice(0,3)"),pg.perr[:2],flush=True);await b.close()
    o=Image.new('RGB',(1640,462*-(-len(F)//2)))
    for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((820,462),1),(i%2*820,i//2*462))
    o.save('/tmp/qa/crater.png')
asyncio.run(main())
