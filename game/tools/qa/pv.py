# オープニングを、決めた秒のところで止めて撮る  pv.py out "秒,秒,…" [m|p]
from lib import *
from PIL import Image
import io
async def main():
  out=sys.argv[1];TS=[float(x) for x in sys.argv[2].split(',')];mob=len(sys.argv)>3;por='p' in sys.argv[3:];vp=(393,852) if por else (852,393) if mob else (960,540)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate
    pg.on('console',lambda m:m.type in('error','warning') and print('LOG',m.text[:300]))
    await E("GAME.R.auto=false;window.__auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.mode='lobby';0")
    await E("(async()=>{GAME.playIntro()})();0");t=time.time()
    while time.time()-t<240:
      await E("(async()=>{for(let i=0;i<12;i++){__step(30);await __slp(20)}})()")
      if await E("!!window.__pv"):break
    print('load',round(time.time()-t,1));ims=[]
    for q in TS:
      # 数コマ前から進めて、粒やカメラの追従も再現する
      await E("async(q)=>{const S=Math.max(0,q-1);for(let t=S;t<q;t+=1/20){__pvAt=t;__pv&&__pv.frame()}__pvAt=q;__pv.frame();GAME.R.wake(9);GAME.R.render=__rnd;GAME.R.render();GAME.R.render();GAME.R.render=()=>{};await __slp(30)}",q)
      ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=92))).convert('RGB'))
    print(await E("[GAME.R.r.info.render.calls,GAME.R.r.info.render.triangles,__errs.slice(0,4)]"),pg.perr[:3]);await b.close()
  C=7 if por else 3;W=280 if por else 660;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*C,H*-(-len(ims)//C)))
  for i,f in enumerate(ims):o.paste(f.resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.jpg',quality=90)
asyncio.run(main())
