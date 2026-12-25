# 無敵なしの自動操作が、何層まで行けるか(札は1枚目を取る) surv.py 武器 回数
from lib import *
import os
async def main():
  w,n=sys.argv[1],int(sys.argv[2])
  async with async_playwright() as p:
    out=[]
    for i in range(n):
      b,pg=await open_(p);E=pg.evaluate
      await E("("+START+")("+json.dumps(dict(god=False,atk=1,floor=0,w=w))+")")
      r=await E("""async()=>{__auto=false;let last=0,t=0,hurt=0,h=GAME.W.hero.hp;const c=__real();while(__real()-c<90000){await __run(5,()=>{__bot.tick();t+=1/60;last=Math.max(last,GAME.run?.floor||0);const q=GAME.W.hero;if(q.hp<h)hurt+=h-q.hp;h=q.hp;return GAME.mode!=='tower'||q.state==='dead'});if(GAME.mode!=='tower'||GAME.W.hero.state==='dead')break}return [last,GAME.run?.room,Math.round(t),Math.round(hurt/t*10)/10]}""");out.append(r);await b.close()
    print(os.environ.get('PORT'),w,'層',sorted(x[0] for x in out),'秒',[x[2] for x in out],'毎秒の被害',[x[3] for x in out],flush=True)
asyncio.run(main())
