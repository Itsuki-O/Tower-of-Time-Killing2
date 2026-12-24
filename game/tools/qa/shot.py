# 層ごとの画面写真(実時間)。使い方: shot.py 出力名 url引数 層:部屋,層:部屋… [m]
from lib import *
from PIL import Image
async def main():
  out,q,rooms=sys.argv[1:4];mob='m' in sys.argv[4:]
  async with async_playwright() as p:
    vp=(852,393) if mob else (1280,720);b,pg=await open_(p,f'http://localhost:4173/?device={"mobile" if mob else "pc"}'+q,vp=vp,render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:2})");await E("__auto=false;GAME.paused=false;document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.maybePick=()=>{};0");F=[]
    for i,r in enumerate(rooms.split(',')):
      f,rm=map(int,r.split(':'));print('go',r,time.time()%1000,flush=True);await E("""async(o)=>{const G=GAME;G.run.floor=o[0];G.floor=o[0];G.run.room=o[1];let d=0;const r=__rnd;G.R.render=()=>{};G.ui.wipe(async()=>{await G.buildTowerRoom()}).then(()=>d=1);await __run(12,()=>d);await __run(o[2]);G.R.render=r;await __run(.05);for(let i=0;i<2;i++){G.R.render();await __slp(250)}G.R.render=()=>{};document.querySelectorAll('.banner,.toast,.achT,.tpanel').forEach(e=>e.style.display='none')}""",[f,rm,float(4)]);fn=f'/tmp/qa/{out}_{i}.png';print('built',time.time()%1000,flush=True);await pg.screenshot(path=fn);F.append(fn)
    print(await E("__errs.slice(0,3)"),pg.perr[:3]);await b.close()
  W=1000;H=round(W*vp[1]/vp[0]);c=2;o=Image.new('RGB',(W*c,H*-(-len(F)//c)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%c*W,i//c*H))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
