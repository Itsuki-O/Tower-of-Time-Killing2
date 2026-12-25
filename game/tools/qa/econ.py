# 獲得SPと強さの測定: 本物の流れで登り、出てくる札の1枚目を取り続ける。階ごとのSPと、その時点の火力(1秒あたり)を測る  econ.py 武器 層まで [god]
from lib import *
import os
async def main():
  w=sys.argv[1];F1=int(sys.argv[2])
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")("+json.dumps(dict(god=True,atk=8,floor=0,w=w))+")")
    r=await E("""async(o)=>{const G=GAME,B=__bot,out=[];__auto=false;let last=0,t=0,buyF=0;const w=G.W.hero.w.id;let kills=0;const k0=G.W.onKillCb;G.W.onKillCb=e=>{kills++;k0(e)};
     const buy=()=>{for(let g=0;g<40;g++){const L=PICK_.roll(w);if(!L.length)break;const c=L[0];if(!(c.tree==='c'?BUILD.learnC(c.n.id):BUILD.learn(w,c.n.id)))break}G.W.hero.refresh()};
     const cap=__real();while(__real()-cap<o.cap*1000){await __run(5,()=>{B.tick();t+=1/60;if(G.run.floor!==last){last=G.run.floor;buy();const n=BUILD.lo(w).nodes;const T=BUILD.tree(w);out.push([last,BUILD.cearn(),BUILD.wearn(w),BUILD.cnodes().length-1,n.length,n.filter(i=>T.map.get(i)?.k==='ougi').length,n.filter(i=>T.map.get(i)?.k==='skill').length,+BUILD.stats(w).atk.toFixed(2),BUILD.stats(w).hp,JSON.stringify([Save_.nodes,BUILD.lo(w)]),kills,Math.round(t)])}return G.run.floor>o.f1||G.mode!=='tower'});if(G.run.floor>o.f1||G.mode!=='tower')break}
     const st=BUILD.wmax(w),ct=BUILD.cmax();return [st,ct,BUILD.tree(w).nodes.length,TREE_.length,out,__errs.slice(0,3).map(x=>x.slice(0,100))]}""".replace('Save_','SAVE.d'),dict(f1=F1,cap=float(os.environ.get('CAP','400'))))
    json.dump(r,open(f'/tmp/econ_{w}_{os.environ.get("PORT","4173")}.json','w'));print(await E("[GAME.mode,GAME.run?.floor]"));print(w,'上限 武器',r[0],'共通',r[1],'星',r[2],r[3],r[5]);S=r[4]
    # 火力: 訓練場の的に30秒
    await E("async()=>{document.querySelectorAll('.dialog,.pickm,.results,.wsel').forEach(e=>e.remove());GAME.paused=false;GAME.busy=false;GAME.ui.modal=false;GAME.ui.dlgOpen=false;GAME.treeOpen=false;GAME.enterTraining();await __run(4);document.querySelectorAll('.dialog,.pickm,.results').forEach(e=>e.remove());GAME.ui.dlgOpen=false;GAME.paused=false;GAME.W.hero.state='free';GAME.W.hero.lock=false;GAME.W.combat.running=true;GAME.spots=[];GAME.ui.modal=false}");res=[]
    for x in S:
      if x[0] in (1,3,5,8,10,15,20,30,40,50,60,70,80,90,100):
        d=await E("""async([s,w])=>{const [n,l]=JSON.parse(s);SAVE.d.nodes=n;SAVE.d.bl[w]=l;const G=GAME,W=G.W,H=W.hero;H.refresh();H.hp=H.maxHp;W.skills.reset?.();W.skills.gauge=0;if(W.test)W.test.atk=1;for(let i=W.enemies.length-1;i>0;i--){W.enemies[i].dispose();W.enemies.splice(i,1)}const e=W.enemies[0];const c=W.combat;let sum=0;const h0=e.hit.bind(e);e.hit=(d,...a)=>{sum+=d;return h0(d,...a)};const K=__bot.key;const hold=H.w.steps[0].shape;const far=(e.d.r||.5)+(hold.r||hold.len||6)*.75;
          for(let i=0;i<30*60;i++){H.x=e.x+Math.min(far,3);H.z=e.z+.6;H.fx=-1;H.fz=0;if(i%7===0)K('KeyJ',1);if(i%7===2)K('KeyJ',0);if(i%23===0){const k=['KeyU','KeyI','KeyO','KeyL'][(i/23|0)%4];K(k,1);setTimeout(()=>K(k,0),60)}if(i%61===0){K('KeyH',1);setTimeout(()=>K('KeyH',0),60)}__step(1000/60);if(i%4===0)await 0}delete e.hit;return Math.round(sum/30)}""",[x[9],w])
        res.append((x[0],x[1],x[2],d,x[7],x[8]))
        print(f"{x[0]:3d}層 共通{x[1]:4d} 武器{x[2]:4d} | 星 共{x[3]:3d} 武{x[4]:3d} 奥義{x[5]} 技{x[6]:2d} | 火力/秒 {d:5d} 攻撃{x[7]} 体力{x[8]} | 倒した{x[10]} {x[11]}秒",flush=True)
    await b.close()
asyncio.run(main())
