# スマホ横の画面を、いろいろな大きさと切り欠きで: ボタンのすき間・体力表示の重なりを測って撮る
from lib import *
SZ=[(852,393,59),(667,375,0),(932,430,59),(780,360,30),(844,340,47)]
async def main():
  async with async_playwright() as p:
    for (w,h,s) in SZ:
      b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(w,h),render=True);E=pg.evaluate
      await pg.add_style_tag(content=':root{--sl:%dpx!important;--sr:%dpx!important}'%(max(14,s),max(14,s)));await E("dispatchEvent(new Event('resize'))")
      await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0");await E("("+START+")({god:true,atk:1,floor:20,room:9})")
      r=await E("""async()=>{__auto=false;await __run(4);const W=GAME.W;document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.setBoss('時の番人・刻みの大時計',.7);await __run(.1);GAME.R.render=__rnd;__step(16);__step(16);GAME.R.render=()=>{};
       const q=s=>document.querySelector(s).getBoundingClientRect();const T=[...document.querySelectorAll('.touch [data-k]')].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.k,r.x+r.width/2,r.y+r.height/2,r.width/2]});let mn=999,wh='';for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const d=Math.hypot(T[i][1]-T[j][1],T[i][2]-T[j][2])-T[i][3]-T[j][3];if(!(/treeBtn|menu/.test(T[i][0])&&/treeBtn|menu/.test(T[j][0]))&&d<mn){mn=d;wh=T[i][0]+'-'+T[j][0]}}
       const m=q('.hud .me'),bo=q('.hud .boss'),nm=q('.hud .boss .nm'),fl=q('.hud .floor');return {gap:[+mn.toFixed(1),wh],me:[m.left|0,m.right|0],boss:[bo.left|0,bo.right|0,bo.top|0],floor:[fl.left|0,fl.right|0]}}""")
      print(w,h,s,r);await pg.screenshot(path=f'/tmp/qa/sm_{w}.png');await b.close()
asyncio.run(main())
