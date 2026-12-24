# ミルラの7択: 本当に指で押して、押した番号が返るか。キー操作も
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(852,393),render=False);E=pg.evaluate
    await pg.add_style_tag(content=':root{--sl:59px!important;--sr:59px!important;--sb:21px!important}')
    await E("async()=>{document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};GAME.enterLobby(true);await __run(4);__auto=false}")
    C=['訓練場へ連れて行って','遊び方','武器のこと','SPと成長','お供','チュートリアル','なんでもない'];ok=[]
    for i in range(7):
      await E("async(c)=>{window.__r=null;GAME.ui.dialog('案内人ミルラ',['何を聞きたい?'],c).then(r=>window.__r=r);await __run(3)}",C)
      q=await E("i=>{const r=document.querySelectorAll('.dialog .choices .btn')[i].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",i);await pg.touchscreen.tap(*q);await E("__run(.6)");ok.append(await E("window.__r"))
    print('指',ok);K=[]
    for ks in(['KeyS'],['KeyS','KeyD'],['KeyS','KeyS','KeyS','KeyS'],['KeyW']):
      await E("async(c)=>{window.__r=null;GAME.ui.dialog('案内人ミルラ',['何を聞きたい?'],c).then(r=>window.__r=r);await __run(3)}",C)
      for k in ks+['Enter']:await pg.keyboard.press(k)
      await E("__run(.6)");K.append(await E("window.__r"))
    print('キー',K,await E("[document.querySelectorAll('.dialog').length,__errs.slice(0,2)]"));await b.close()
asyncio.run(main())
