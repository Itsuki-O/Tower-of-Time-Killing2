# 通常版: はじめは2〜数曲だけ・進み具合に応じて増える・塔で流れた曲が加わる
import asyncio,json,sys
from playwright.async_api import async_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:4191/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
    for nm,sv in (('はじめて',None),('第12層まで',dict(seenIntro=True,bestFloor=12,runs=3)),('踏破済み',dict(seenIntro=True,bestFloor=100,runs=30,firstClear=True,roofClear=True,bestBase=9,bestEndless=14))):
      c=await b.new_context(viewport=dict(width=844,height=390));pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
      if sv:await pg.add_init_script("if(!localStorage.getItem('t2.save.v1'))localStorage.setItem('t2.save.v1',%s)"%json.dumps(json.dumps(sv)))
      await pg.goto(U+'?device=mobile&lowgfx');await pg.wait_for_selector('.title [data-a=music]',timeout=90000);await pg.evaluate("document.querySelector('.title [data-a=music]').click()");await asyncio.sleep(1.5);R=[await pg.evaluate("document.querySelector('.musm header small').textContent")]
      for t in range(6):
        await pg.evaluate(f"document.querySelectorAll('.musm nav button')[{t}].click()");await asyncio.sleep(.15);R.append(await pg.evaluate("[...document.querySelectorAll('.mso:not(:disabled)')].length+'/'+document.querySelectorAll('.mso').length"))
      print(nm,*R,er[:2],flush=True)
      if nm=='第12層まで':await pg.evaluate("document.querySelectorAll('.musm nav button')[1].click()");await asyncio.sleep(.5);await pg.screenshot(path='/tmp/qa/mrn.png')
      await c.close()
    await b.close()
asyncio.run(main())
