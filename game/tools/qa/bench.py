from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(852,393),virt=False);E=pg.evaluate
    await E("SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title')?.remove();GAME.enterLobby(true);0");await pg.wait_for_timeout(3000)
    await E("document.querySelector('.tpt').click();document.querySelector('[data-a=bench]').click();0");await pg.wait_for_selector('.sheetv pre',timeout=200000);print(await E("document.querySelector('.sheetv pre').textContent"));await pg.screenshot(path='bench.png');print(pg.perr[:3]);await b.close()
asyncio.run(main())
