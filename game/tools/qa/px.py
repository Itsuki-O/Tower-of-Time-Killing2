# 1コマの描画時間を、前の版と今の版で同じ部屋・同じ条件でくらべる(ソフト描画・画面まで描きおわる時間)
from lib import *
async def main():
  async with async_playwright() as p:
   for u in sys.argv[1:]:
    b,pg=await open_(p,u+'?device=mobile',vp=(852,393),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;GAME.R.setPR(1);window.__rnd=GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0");await E("("+START+")({god:true,atk:.02,floor:5,room:0})")
    print(u,await E("""async()=>{__auto=false;GAME.maybePick=()=>{};GAME.paused=false;const R=GAME.R,g=R.r.getContext(),px=new Uint8Array(4),o={};const T=()=>{const a=[];for(let i=0;i<9;i++){R.r.shadowMap.needsUpdate=false;const t=__real();__rnd.call(R);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);a.push(__real()-t)}a.sort((x,y)=>x-y);return Math.round(a[4])};
     const S=async(n,f,rm,act)=>{GAME.run.floor=f;GAME.floor=f;GAME.run.room=rm;let d=0;GAME.buildTowerRoom().then(()=>d=1);for(let i=0;i<300&&!d;i++){await __run(.1);await __slp(20)}await __run(3);const v=[];T();for(let k=0;k<4;k++){if(act){GAME.W.skills.cds=[0,0,0,0];for(let i=0;i<4;i++)GAME.W.skills.tryCast(i);GAME.W.hero.startStep(k%3)}await __run(.35);v.push(T())}o[n]=Math.round(v.reduce((a,b)=>a+b)/v.length)};
     await S('5層',5,0);await S('5層+技',5,0,1);await S('30層+技',30,0,1);await S('65層+技',65,0,1);await S('95層+技',95,0,1);await S('25層の主+技',25,GAME.run.rooms-1,1);return JSON.stringify(o)}"""),await E("__errs.slice(0,2)"));await b.close()
asyncio.run(main())
