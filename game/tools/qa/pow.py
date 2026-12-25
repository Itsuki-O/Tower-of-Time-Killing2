# 保存しておいた各層のツリーで、火力(秒あたり)と打たれ強さを測る pow.py econのjson [鎧の星優先]
from lib import *
async def main():
  r=json.load(open(sys.argv[1]));w=sys.argv[2] if len(sys.argv)>2 else 'sword'
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    print(await E("("+START+")({god:true,atk:1,floor:3,w:'%s'})"%w))
    await E("""async()=>{__auto=false;const G=GAME;G.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());G.paused=false;const W=G.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;G.cleared=true;G.waveLeft=99;G.party.spawn([]);G.testSpawn('dungeon_slime_0');for(let i=0;i<200&&!W.enemies.length;i++){await __slp(20);await __run(.05)}const e=W.enemies[0];e.d={...e.d,moves:[],spd:0,kbRes:1};e.def=0;e.state='chase';window.__e=e}""")
    for x in r[4]:
      if x[0] in (1,3,5,10,15,20,30,40,50,60,70,80,90,100):
        d=await E("""async([s,w])=>{const [n,l]=JSON.parse(s);SAVE.d.nodes=n;SAVE.d.bl[w]=l;const G=GAME,W=G.W,H=W.hero,e=__e;H.refresh();H.hp=H.maxHp;W.skills.gauge=0;W.skills.cds=[0,0,0,0];let sum=0;e.max=1e9;const K=__bot.key;const st=H.w.steps[0].shape;const far=Math.min(4,(e.d.r||.5)+(st.r||st.len||6)*.7);
          for(let i=0;i<30*60;i++){e.hp=1e9*.9;e.x=0;e.z=0;e.vx=e.vz=0;if(e.state!=='chase')e.state='chase';e.def=0;e.shield=0;if(H.state!=='dodge'){H.x=far;H.z=.3}H.fx=-1;H.fz=0;const f=i%84;if(f%7===0)K('KeyJ',1);if(f%7===2)K('KeyJ',0);if(i%19===0){const k=['KeyU','KeyI','KeyO','KeyL'][(i/19|0)%4];K(k,1);setTimeout(()=>K(k,0),60)}if(i%61===0){K('KeyH',1);setTimeout(()=>K('KeyH',0),60)}__step(1000/60);if(i%4===0)await 0;sum+=1e9*.9-e.hp}const S=H.st;return [Math.round(sum/30),H.maxHp,+S.def.toFixed(2),+S.atk.toFixed(2)]}""",[x[9],w])
        print(f"{x[0]:3d}層 火力 {d[0]:5d}/秒 体力{d[1]} 防御{d[2]} 攻撃{d[3]}",flush=True)
    print(await E("__errs.splice(0,2)"));await b.close()
asyncio.run(main())
