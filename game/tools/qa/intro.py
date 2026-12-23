from lib import *
from PIL import Image
import io
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(640,360),render=True,init="window.__nd=false;for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){if(!window.__nd)return o.apply(this,a)}}");E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;0");await E("async()=>{__auto=false;SAVE.d.seenIntro=false;document.querySelector('[data-a=start]').click();await __slp(1500);}")
    for i in range(24):
      await E("async()=>{__nd=true;for(let i=0;i<40;i++){__step(1000/20);if(i%10==9)await __slp(5)}__nd=false;__step(16);await __slp(80)}");F.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').resize((400,225)))
      if await E("GAME.mode")=='lobby':break
    print(len(F),await E("[GAME.mode,!!document.querySelector('.intro'),__errs.slice(0,3)]"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(400*5,225*-(-len(F)//5)))
  for i,f in enumerate(F):o.paste(f,(i%5*400,i//5*225))
  o.save('/tmp/qa/intro.png')
asyncio.run(main())
