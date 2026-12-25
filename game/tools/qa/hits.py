# 実際の敵の技の一撃(軽減前)を層ごとに集めて、何発耐えられるかを見る
from lib import *
import statistics as S
DP="true" if "deep" in sys.argv else "false"
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:3})")
    r=await E("""async()=>{__auto=false;const G=GAME,W=G.W,out=[];const A=Object.values(ASSETS.roster.enemies);const C=GAME.W.enemies[0]?.constructor||null;let K=C;if(!K){G.testSpawn('dungeon_slime_0');for(let i=0;i<200&&!W.enemies.length;i++){await __slp(20);await __run(.02)}K=W.enemies[0].constructor}
      for(const f of [1,5,10,20,30,40,50,60,70,80,90,100]){W.floor=f;const N=[],B=[];for(const d0 of A){if(!d0.atk||DEEP!==/^(deep_|bg)/.test(d0.id))continue;const f0=d0.floor||1;if(d0.boss?(!/^b?g\\d/.test(d0.id)||Math.abs(f0-f)>2):Math.abs(f0-f)>6)continue;const d=d0.boss?d0:(G.edef(d0.id+'@'+f)||d0);if(!d.sheet||d.sheet[0]==='@')continue;let e;try{e=new K(W,d,0,0)}catch(x){continue}for(const m of d.moves||[])if(m.dmg)(d0.boss?B:N).push(e.dmgOf(m));if(d0.boss)B.ult=Math.max(B.ult||0,12.7*e.atkMul);e.dispose()}out.push([f,N,[...B],B.ult||0])}return out}""".replace("DEEP",DP))
    for f,N,B,u in r:
      T=1191;sp=6+T*.36*1.15*(f/100)**1.15;s=sp*.4;hp=100
      for c,v in [(2,10),(3,0),(4,20),(5,0),(6,25),(8,0),(10,40),(12,0),(14,15),(17,60),(26,80)]:
        if s<c:break
        s-=c;hp+=v
      if not N:continue
      n=S.median(N);n9=sorted(N)[int(len(N)*.9)];q=S.median(B) if B else 0
      print(f"{f:3d}層 雑魚{n:5.1f}(強い技{n9:5.1f}) 主{q:5.1f} 総攻撃{u:5.1f} | 体力の星あり{hp}: 雑魚{hp/n:4.1f}発 強い技{hp/n9:4.1f} 主{hp/q if q else 0:4.1f} 総攻撃{hp/u if u else 0:4.1f} | なし100: 雑魚{100/n:4.1f} 主{100/q if q else 0:4.1f}")
    print(await E("__errs.splice(0,2)"));await b.close()
asyncio.run(main())
