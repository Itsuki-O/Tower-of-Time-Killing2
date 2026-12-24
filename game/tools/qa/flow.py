# 拠点→門番の会話→武器選択→塔、をスマホ横の本物の流れで撮る
from lib import *
async def main():
  out=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(852,393),virt=False,render=True);E=pg.evaluate
    await E("SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title .menu button').click()");await pg.wait_for_timeout(6000)
    await pg.screenshot(path=f'/tmp/qa/{out}_0.png')
    for i in range(6):
      s=await E("(()=>{const q=s=>document.querySelector(s);if(q('.wse'))return 'wse';const G=GAME;if(!q('.dialog')){const s=G.spots.filter(s=>!s.when||s.when())[0];G.W.hero.x=s.x;G.W.hero.z=s.z+1;return 'move '+G.spots.map(s=>s.label||s.n||'').join()}const c=[...q('.dialog').querySelectorAll('.choices .btn,.choices button')];if(c.length){c[0].click();return c.map(x=>x.textContent).join()}q('.dialog').click();return 'dlg'})()");print(i,s)
      if s=='wse':break
      if s.startswith('move'):
        await pg.wait_for_timeout(700);await E("INP.press('act');setTimeout(()=>INP.release('act'),90)")
      await pg.wait_for_timeout(1500)
    await pg.wait_for_timeout(2500);print(await E("[document.body.className,getComputedStyle(document.querySelector('.touch')).visibility]"))
    await pg.screenshot(path=f'/tmp/qa/{out}_1.png');await b.close()
asyncio.run(main())
