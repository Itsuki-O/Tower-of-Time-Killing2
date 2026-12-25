# チュートリアルを、指で実際に最初から最後まで通す。途中の説明の板・星脈の目印も撮る
from lib import *
from PIL import Image
async def main():
  W,H=int(sys.argv[1]),int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile&lowgfx',vp=(W,H),render=True);E=pg.evaluate;F=[];cdp=await pg.context.new_cdp_session(pg)
    await E("window.__auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    await E("async()=>{SAVE.d.seenIntro=true;SAVE.d.tut={done:[],fin:false};document.querySelector('.title')?.remove();GAME.enterLobby(true);await __run(2.5);document.querySelectorAll('.dialog').forEach(e=>e.remove());GAME.startTutorial(0);for(let i=0;i<40&&!window.TUT;i++){await __run(.3);await __slp(60)}await __run(1.2)}")
    async def tch(t,pts):await cdp.send('Input.dispatchTouchEvent',dict(type=t,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in pts.items()]))
    async def c(sel):return await E("s=>{const e=document.querySelector(s);if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}",sel)
    async def tap(sel,hold=.08):
      q=await c(sel);
      if not q:print('ない',sel);return
      await tch('touchStart',{0:q});await E("s=>__run(s)",hold);await tch('touchEnd',{});await E("__run(.1)")
    async def shot(n):
      await E("async()=>{window.TUT?.point();GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(16);await __slp(50)}GAME.R.render=()=>{}}");f=f'/tmp/qa/tp_{n}.png';await pg.screenshot(path=f);F.append(f)
    I=lambda:E("window.TUT?TUT.i:-1")
    async def until(k,fn,n=14):
      for _ in range(n):
        if await I()!=k:break
        await fn()
      for _ in range(8):
        if await I()!=k:break
        await E("__run(.4)")
      print('項目',k+1,'→',await I(),flush=True)
    async def walk(dx,dy,s=.7):
      await tch('touchStart',{0:(120,H-100)});await tch('touchMove',{0:(120+dx,H-100+dy)});await E("s=>__run(s)",s);await tch('touchEnd',{});await E("__run(.05)")
    await shot('0');q=await c('.tut [data-a=more]');await pg.touchscreen.tap(*q);await E("__run(.2)");await shot('d');print('説明を開く',await E("[!!document.querySelector('.tutd'),GAME.paused]"));q=await c('.tutd [data-a=close]');await pg.touchscreen.tap(*q);await E("__run(.2)");print('閉じる',await E("[!!document.querySelector('.tutd'),GAME.paused,GAME.ui.modal]"))
    await until(0,lambda:walk(40,-10,.8))
    await E("()=>{const d=TUT.doll();const D=GAME.W.enemies.find(e=>e.d.id==='dummy'&&e.x===d.x);GAME.W.hero.x=D.x-1.3;GAME.W.hero.z=D.z+.1}");await until(1,lambda:tap('.touch .attack'))
    await until(2,lambda:tap('.touch .attack',1.4))
    async def dg():await tap('.touch .dodge');await E("__run(.6)")
    await until(3,dg);await until(4,lambda:tap('.touch .dodge'));await until(5,lambda:E("__run(1)"))
    async def ju():
      await E("async()=>{const f=TUT.foe;if(!f)return;for(let i=0;i<400&&!(f.state==='wind'&&f.t>f.move?.wind-.12);i++)await __run(1/60)}");await tap('.touch .dodge',.03);await E("__run(.5)")
    await E("__run(1)");await until(6,ju,25)
    if await I()==6:print('見切りは自動では決まらず: とばす');q=await c('.tut [data-a=skip]');await pg.touchscreen.tap(*q);await E("__run(.3)")
    q=await c('.tut [data-a=next]');await pg.touchscreen.tap(*q);await E("__run(.3)");print('次へ→',await I())
    async def sk():await tap('.touch .sk1');await E("__run(.7)");await tap('.touch .sk2');await E("__run(.7)")
    await until(8,sk);await E("__run(.5)");await until(9,lambda:tap('.touch .ougi'));await E("__run(4)")
    await shot('10');await tap('.touch [data-k=treeBtn]');await E("__run(1)");await shot('c');print('星脈の画面',await E("[!!document.querySelector('.cir'),document.querySelector('.tutmk').className]"))
    await E("document.querySelector('.cir [data-m=w]').click()");await E("__run(.3)");await E("document.querySelector('.cir .close').click()");await E("__run(2)");print('項目11→',await I())
    await tap('.touch [data-k=treeBtn]');await E("__run(1)");await E("document.querySelector('.cir [data-m=c]').click()");await E("__run(.3)");await E("document.querySelector('.cir .close')?.click()");await E("__run(2)");print('項目12→',await I())
    for _ in range(2):q=await c('.tut [data-a=next]');await pg.touchscreen.tap(*q);await E("__run(.3)")
    print('終わり',await E("[!!window.TUT,document.querySelectorAll('.tut,.tutmk,.tutd').length,document.body.classList.contains('tut-on'),JSON.stringify(SAVE.d.tut),GAME.paused,GAME.ui.modal]"));print(await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(W*2,H*2))
  for i,f in enumerate(F[:4]):o.paste(Image.open(f).convert('RGB').resize((W,H)),(i%2*W,i//2*H))
  o.save('/tmp/qa/tutp.png')
asyncio.run(main())
