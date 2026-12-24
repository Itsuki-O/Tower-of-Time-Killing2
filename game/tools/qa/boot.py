# 起動して題字の画面が出るまでの時間と、題字→拠点の移りかわり
from lib import *
async def main():
  async with async_playwright() as p:
    for port in ('4177/Tower-of-Time-Killing2/test','4173'):
      t=time.time();b,pg=await open_(p,'http://localhost:'+port+'/?device=pc',vp=(960,540),virt=False,render=True);print(port,'題字まで',round(time.time()-t,1),await pg.evaluate("[Math.round(performance.memory.usedJSHeapSize/1e6),GAME.titleS.me?1:0]"));
      if port=='4173':
        await pg.wait_for_timeout(3000);await pg.screenshot(path='/tmp/qa/bt0.png')
        await pg.evaluate("SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title .menu button').click()");await pg.wait_for_timeout(9000);print(await pg.evaluate("[GAME.mode,!!GAME.R.alt,GAME.R.r.info.memory.geometries,GAME.R.r.info.memory.textures,GAME.titleS]"),pg.perr);await pg.screenshot(path='/tmp/qa/bt1.png')
      await b.close()
asyncio.run(main())
