# 主の登場を時刻ごとに撮る  intr.py out 階,階,… [m|p]
from lib import *
from PIL import Image
async def main():
  out=sys.argv[1];FL=[int(x) for x in sys.argv[2].split(',')];mob=len(sys.argv)>3;por='p' in sys.argv[3:];vp=(393,852) if por else (852,393) if mob else (960,540)
  TM=[.9,2.2,3.3,3.95,4.9,6.4,7.9];rows=[]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:%d})"%FL[0]);await E("__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none');0")
    for fl in FL:
      info=await E("async(fl)=>{GAME.run.floor=fl;GAME.floor=fl;GAME.run.room=GAME.run.rooms-1;document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;let d=false;GAME.buildTowerRoom().then(()=>d=true);for(let i=0;i<400&&!d;i++){await __run(.1);await __slp(30)}await __run(3,()=>GAME.W.bossT.show);if(!GAME.W.bossT.show){for(const e of [...GAME.W.enemies])e.dispose();GAME.W.enemies.length=0;const id='g'+fl;await ASSETS.sheetsFor([GAME.edef(id).sheet]);GAME.spawnGuard(id);await __run(.1)}const s=GAME.W.bossT.show;return s?[s.e.d.name,s.way,s.f,s.H]:null}",fl);print(fl,info);row=[]
      if not info: continue
      for i,t in enumerate(TM):
        await E("async(t)=>{await __run(4,()=>!GAME.W.bossT.show||GAME.W.bossT.show.t>=t);if(t>7.7)await __run(.6);GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(1000/60);await __slp(60)}GAME.R.render=()=>{}}",t);f=f'/tmp/qa/_i.jpg';await pg.screenshot(path=f,type='jpeg',quality=92);row.append(Image.open(f).convert('RGB').copy())
      print(await E("[GAME.W.hero.lock,GAME.W.enemies.map(e=>e.state),document.body.className,document.querySelectorAll('.bossintro').length]"));rows.append(row)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  W=280 if por else 560;H=round(W*vp[1]/vp[0]);C=7 if por else 4;L=[im for r in rows for im in (r+([] if por else [Image.new('RGB',vp)]))];o=Image.new('RGB',(W*C,H*-(-len(L)//C)))
  for i,f in enumerate(L):o.paste(f.resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.jpg',quality=90)
asyncio.run(main())
