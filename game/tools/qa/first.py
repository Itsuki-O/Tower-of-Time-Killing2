# 通常版: はじめて開いた人の流れ(本物の速さ)。題字→映像→拠点→案内→塔。読めないファイルも調べる
from lib import *
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await (await b.new_context(viewport={'width':852,'height':393},has_touch=True,is_mobile=True)).new_page();bad=[];er=[]
    pg.on('response',lambda r:r.status>=400 and bad.append((r.status,r.url[-60:])));pg.on('requestfailed',lambda r:'google' not in r.url and bad.append(('fail',r.url[-60:],r.failure)));pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:m.type=='error' and 'google' not in m.text and er.append(m.text[:200]))
    await pg.goto('http://localhost:4191/');n=0
    async def shot(t):
      nonlocal n;await pg.screenshot(path=f'/tmp/qa/shots/first_{n}.jpg',type='jpeg',quality=85);print(n,t,await pg.evaluate("[window.GAME?.mode,[...document.querySelectorAll('body>*')].map(e=>e.className).filter(Boolean).join('|').slice(0,140)]"),flush=True);n+=1
    await pg.wait_for_selector('.title .menu button',timeout=90000);await pg.wait_for_timeout(2500);await shot('題字')
    print('テスト欄',await pg.evaluate("document.querySelectorAll('.tpanel,.tpanel-tab').length"))
    await pg.tap('[data-a=start]');await pg.wait_for_timeout(9000);await shot('はじまり')
    
    s=await pg.query_selector('text=とばす');print('飛ばす',s and await s.inner_text())
    if s:await s.tap(force=True)
    for i in range(12):
      await pg.wait_for_timeout(5000);await shot('その後');d=await pg.query_selector('.dialog .choices .btn')
      if d:print('  選択',await pg.evaluate("[...document.querySelectorAll('.dialog .choices .btn')].map(e=>e.textContent)"));L=await pg.query_selector_all('.dialog .choices .btn');await L[-1 if i<5 else 0].tap()
      elif await pg.query_selector('.dialog'):await pg.tap('.dialog')
      elif await pg.query_selector('[data-a=ok]'):await pg.tap('[data-a=ok]')
      elif i>=4 and await pg.evaluate("GAME.mode")=='lobby':await pg.evaluate("(()=>{const G=GAME,s=G.spots[0];G.W.hero.x=s.x;G.W.hero.z=s.z+.6;setTimeout(()=>{INP.press('act');setTimeout(()=>INP.release('act'),90)},900)})()")
    print('不足',bad[:10],'エラー',er[:6]);await b.close()
asyncio.run(main())
