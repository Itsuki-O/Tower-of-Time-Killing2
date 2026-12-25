# 層を登る場面を、時間を刻んで撮る: asc.py FLOOR t1,t2,.. [w h] out
import os
from lib import *
from PIL import Image
async def main():
  fl=int(sys.argv[1]);ts=[float(x) for x in sys.argv[2].split(',')];W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (844,390);out=sys.argv[5] if len(sys.argv)>5 else 'asc'
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:%s/?device=pc'%os.environ.get('PORT','4173'),vp=(W,H),render=True);E=pg.evaluate;F=[]
    await E("window.__noIntro=1;window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E(START,dict(floor=fl,room=2,god=True,atk=.0001));await E("async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(200);await __run(.2)}await __run(.5);GAME.guardGone=true;GAME.cleared=true;for(const e of GAME.W.enemies)e.dispose?.();GAME.W.enemies.length=0;GAME.spawnStairs();await __slp(1500);await __run(1);}")
    await E("GAME.busy=false;window.__p=GAME.nextRoom(true);0")
    await E("async()=>{for(let i=0;i<200&&!document.querySelector('.asc');i++){await __run(1/60);await __slp(4)}}");t=0
    await E("()=>{document.getAnimations().forEach(a=>{try{a.pause()}catch{}});0}")
    for q in ts:
      n=round((q-t)*60);t=q
      await E("async(n)=>{for(let i=0;i<n;i++){await __run(1/60);document.getAnimations().forEach(a=>{try{a.pause();a.currentTime=(a.currentTime||0)+16.7}catch{}});if(i%8==0)await __slp(3)}GAME.R.render=__rnd;__step(1);GAME.R.render=()=>{};await __slp(60)}",n)
      f=f'/tmp/qa/asc_{len(F)}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("[GAME.run.floor,GAME.busy,__errs.splice(0,4),document.querySelectorAll('.asc').length]"),pg.perr[:3]);await b.close()
  C=3;w=620;h=w*H//W;o=Image.new('RGB',(w*C,h*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS),(i%C*w,i//C*h))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
