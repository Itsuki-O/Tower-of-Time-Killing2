# 主人公の動きのコマ送り(走る・止まる・向き変え・3段・回避・被弾)  mot.py out weapon
from lib import *
from PIL import Image
async def main():
  out,w=sys.argv[1],sys.argv[2]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate;F=[]
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());document.querySelectorAll('.tpanel,.hud').forEach(e=>e.style.display='none');GAME.paused=false;const W=GAME.W;W.test.stay=true;W.timers=[];for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.cleared=true;await W.hero.setWeapon('%s');W.hero.x=-3;W.hero.z=2;await __run(1)}"""%w)
    async def snap(n,k,js=''):
      if js: await E("()=>{%s}"%js)
      for i in range(n):
        await E("async()=>{for(let i=0;i<%d;i++)__step(1000/60);GAME.R.render=__rnd;GAME.R.render();GAME.R.render=()=>{}}"%k)
        q=await E("()=>{const s=(()=>{const p=GAME.W.hero.a.mesh.position.clone();p.y+=1.1;p.project(GAME.R.cam);return {x:(p.x+1)*640,y:(1-p.y)*360}})();return [s.x,s.y]}");f=f'/tmp/qa/m_{len(F)}.png';await pg.screenshot(path=f,clip=dict(x=max(0,min(1100,q[0]-90)),y=max(0,min(560,q[1]-80)),width=180,height=160));F.append(f)
    I="Object.getPrototypeOf"
    await E("async()=>{window.INP=null}")
    dn=lambda k:"dispatchEvent(new KeyboardEvent('keydown',{code:'%s',key:'d'}))"%k
    up=lambda k:"dispatchEvent(new KeyboardEvent('keyup',{code:'%s',key:'d'}))"%k
    await snap(8,3,dn('KeyD'));await snap(4,3,up('KeyD'));await snap(4,3,dn('KeyA'));await E("()=>{%s}"%up('KeyA'));await E("async()=>{await __run(.4)}")
    await snap(12,2,"GAME.W.hero.fx=1;GAME.W.hero.fz=0;GAME.W.hero.startStep(0)");await snap(8,2,"GAME.W.hero.fx=1;GAME.W.hero.startStep(2)");await snap(4,3,"GAME.W.hero.state='free';GAME.W.hero.startDodge({x:1,y:0})")
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  o=Image.new('RGB',(180*8,160*-(-len(F)//8)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB'),(i%8*180,i//8*160))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
