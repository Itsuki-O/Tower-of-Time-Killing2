# チュートリアルの画面を、スマホの大きさで撮る: tut.py out "0,3,6,10" [w h] [device]
from lib import *
from PIL import Image
async def main():
  out=sys.argv[1];T=[int(x) for x in sys.argv[2].split(',')];W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (844,390);dv=sys.argv[5] if len(sys.argv)>5 else 'mobile'
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+dv,vp=(W,H),render=True);E=pg.evaluate;F=[]
    await E("window.__auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    print(await E("async()=>{SAVE.d.seenIntro=true;SAVE.d.tut={done:[],fin:false};document.querySelector('.title')?.remove();GAME.enterLobby(true);await __run(2.5);document.querySelectorAll('.dialog').forEach(e=>e.remove());GAME.startTutorial(0);for(let i=0;i<40&&!window.TUT;i++){await __run(.3);await __slp(60)}await __run(1.2);return [GAME.mode,!!window.TUT,GAME.paused,GAME.ui.modal]}"))
    for k in T:
      await E("async k=>{if(!window.TUT){GAME.startTutorial(k);await __run(.2)}else{TUT.i=k;TUT.doneT=0;TUT.begin()}await __run(1);TUT.point();GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(16);await __slp(60)}GAME.R.render=()=>{}}",k)
      r=await E("(()=>{const q=document.querySelector('.tut').getBoundingClientRect();return [Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height),Math.round(q.width*q.height/innerWidth/innerHeight*100)+'%']})()");print(k,r)
      f=f'/tmp/qa/tut_{k}.png';await pg.screenshot(path=f);F.append(f)
    print(await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
  C=2;o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H)),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
