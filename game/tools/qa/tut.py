# チュートリアルを初めから終わりまで。各段の表示を撮る   tut.py out [m|p]
from lib import *
from PIL import Image
import io
async def main():
  out=sys.argv[1];mob=len(sys.argv)>2;por='p' in sys.argv[2:];vp=(393,852) if por else (852,393) if mob else (1100,620)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if mob else 'pc'),vp=vp,render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.enterLobby(true);0");await E("__run(3)");await E("GAME.askTutorial();__run(.6)");print(await E("[...document.querySelectorAll('.dialog')].map(e=>e.innerText)"))
    ims=[]
    for i in range(40):
      s=await E("async()=>{const c=[...document.querySelectorAll('.dialog .choices .btn')];if(c.length){c[0].click()}else if(document.querySelector('.dialog'))document.querySelector('.dialog').click();await __run(.8);return window.TUT?[TUT.i,TUT.t.title,TUT.hl.length]:null}")
      if s:break
    if not s:
      await E("import('/x').catch(()=>{});0");print('出ない',await E("[GAME.mode,document.body.innerText.slice(0,200)]"));return
    last=-1;t0=time.time()
    while time.time()-t0<200:
      s=await E("window.TUT?[TUT.i,TUT.t.title,TUT.hl.length,TUT.t.hl||'']:null")
      if not s:break
      if s[0]!=last:last=s[0];print(s);await E("async()=>{await __run(.5);GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(17);await __slp(50)}GAME.R.render=()=>{}}");ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=88))).convert('RGB'))
      await E("async()=>{const T=window.TUT;const n=T.el.querySelector('[data-a=next]')||T.el.querySelector('[data-a=skip]');if(n)n.click();else T.next();await __run(.6)}")
    print('終わり',await E("[SAVE.d.tut.fin,GAME.mode,__errs.slice(0,3)]"),pg.perr[:2]);await b.close()
  C=5 if por else 3;W=260 if por else 560;H=round(W*vp[1]/vp[0]);o=Image.new('RGB',(W*C,H*-(-len(ims)//C)))
  for i,f in enumerate(ims):o.paste(f.resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.jpg',quality=90)
asyncio.run(main())
