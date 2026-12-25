# 音楽室: 題名・拠点から開く / 全曲が鳴る / 閉じると元の曲 / 通常版の解放
import os
from lib import *
async def main():
  url=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4173/?device=mobile';norm='norm' in sys.argv
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);er=[]
    pg=await b.new_page(viewport=dict(width=844,height=390));pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.goto(url);E=pg.evaluate;await pg.wait_for_selector('.title [data-a=music]',timeout=90000);await asyncio.sleep(2);await pg.screenshot(path='/tmp/qa/mr0.png')
    await E("window.GAME&&(GAME.R.render=()=>{});0")
    await E("document.querySelector('.title [data-a=music]').click()");await asyncio.sleep(1.5);R=[]
    for t in range(6):
      await E(f"document.querySelectorAll('.musm nav button')[{t}].click()");await asyncio.sleep(.2);R.append(await E("[document.querySelectorAll('.mso').length,document.querySelectorAll('.mso:not(:disabled)').length,document.querySelector('.musm header small').textContent]"))
    print(R,flush=True)
    await E("document.querySelectorAll('.musm nav button')[1].click()");await asyncio.sleep(.3)
    if not norm:
      bad=[];ids=[]
      for t in range(6):
        await E(f"document.querySelectorAll('.musm nav button')[{t}].click()")
        for i in range(await pg.locator('.mso').count()):
          await E(f"document.querySelectorAll('.mso')[{i}].click()")
          for _ in range(40):
            await asyncio.sleep(.1)
            if await E("BGM.on===document.querySelector('.mso.on')?.dataset.m"):break
          else:bad.append((t,i))
          ids.append(await E("BGM.on"))
      print('鳴った曲',len(set(ids)),'だめ',bad,flush=True)
      await E("document.querySelectorAll('.musm nav button')[1].click();document.querySelectorAll('.mso')[1].click()");await asyncio.sleep(3)
    await pg.screenshot(path='/tmp/qa/mr1.png')
    if not norm:
      await E("document.querySelector('[data-ch]').click();BGM.t0-=BGM.len(BGM.on)");await asyncio.sleep(2.5);print('順に流す→',await E("[BGM.on,document.querySelector('.mpl b').textContent]"));await E("document.querySelector('[data-stop]').click()");await asyncio.sleep(.5);print('止める',await E("[BGM.cur,document.querySelector('.mpl b').textContent]"))
    await E("document.querySelector('.musm [data-x]').click()");await asyncio.sleep(1.5);print('閉じる→',await E("[window.BGM?.on,window.BGM?.room,document.querySelectorAll('.scr').length]") if not norm else await E("localStorage.getItem('t2.save.v1')?.match(/\"songs\":[^\\]]*/)?.[0]"));print(er[:3]);await b.close()
asyncio.run(main())
