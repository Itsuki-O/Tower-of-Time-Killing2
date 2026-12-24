from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:12})")
    print(await E("""async()=>{__auto=false;GAME.maybePick=()=>{};GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.cleared=true;await __run(4);const S0=new Set(GAME.R.scene.children);const out=[];const add=GAME.R.scene.add.bind(GAME.R.scene);GAME.R.scene.add=(...o)=>{out.push(new Error().stack.split('\\n').slice(2,7).map(s=>s.trim().slice(0,60)).join(' < '));return add(...o)};GAME.openStar();await __slp(900);await __run(.3);const S=GAME.stage;for(const w of ['bow','brush','harp','sword']){await S.weapon(w);const L=BUILD.lib(w);for(const s of L.skills){S.skill(BUILD.skill(w,s.id).t,s.n);await __run(3)}for(const o of L.ougi){S.ougi(o.name||o.n,1,o.elem);await __run(5)}}const c={};for(const q of out)c[q]=(c[q]||0)+1;return Object.entries(c).slice(0,8)}"""));await b.close()
asyncio.run(main())
