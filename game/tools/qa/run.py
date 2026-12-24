# 自動プレイで登りつづける: 部屋ごとの時間・止まった所・記憶の量を記録
from lib import *
import os
async def main():
  kind=sys.argv[1];f0=int(sys.argv[2]);f1=int(sys.argv[3]);atk=float(sys.argv[4]);w=sys.argv[5] if len(sys.argv)>5 else 'sword';god=(sys.argv[6]!='0') if len(sys.argv)>6 else True;u='http://localhost:4173/?device=pc&lowgfx'
  async with async_playwright() as p:
    b,pg=await open_(p,u);E=pg.evaluate;logs=[];pg.on('console',lambda m:m.type in('error','warning') and logs.append(m.text[:200]))
    print(await E("("+START+")("+json.dumps(dict(god=god,atk=atk,floor=f0,w=w,kind=kind))+")"))
    await E("__auto=false;BUILD.addC(99999);BUILD.addW(GAME.W.hero.w.id,99999);window.__m={rooms:0,maxT:0,slow:[],fix:0};0")
    r=await E("""async(o)=>{const G=GAME,B=__bot;let key='',t0=0,t=0,dead=0;const M=__m;const cap=__real();
      while(__real()-cap<o.cap){const e=await __run(5,()=>{B.tick();t+=1/60;const k=G.run.kind+G.run.floor+'/'+G.run.room+G.mode;if(k!==key){if(key&&t-t0>0){M.rooms++;const d=t-t0;if(d>M.maxT)M.maxT=d;if(d>100)M.slow.push([key,Math.round(d)])}key=k;t0=t;if(o.gauge)G.W.skills.gauge=100;}if(G.mode==='lobby'){dead++;return true}
        if(t-t0>200){M.stuck={key,en:G.W.enemies.map(e=>[e.d.name,e.state,+e.x.toFixed(1),+e.z.toFixed(1),Math.round(e.hp)]),hero:[G.W.hero.x,G.W.hero.z,G.W.hero.state,G.W.hero.lock],busy:G.busy,paused:G.paused,modal:G.ui.modal,dlg:G.ui.dlgOpen,cleared:G.cleared,stairs:G.stairs?[G.stairs.x,G.stairs.z]:0,cols:G.W.room.cols.map(c=>[c.x0,c.x1,c.z0,c.z1].map(v=>+v.toFixed(1))),wl:G.waveLeft,wi:G.waveIdx,timers:G.W.timers.length,html:[...document.body.children].map(x=>x.className).filter(Boolean).join('|').slice(0,200)};return true}
        return G.run.floor>o.f1});
        if(G.mode==='lobby'||M.stuck||G.run.floor>o.f1)break;}
      M.floor=G.run.floor;M.mode=G.mode;M.t=Math.round(t);M.fixAI=window.__fix||0;M.fixRun=window.__fixRun||0;M.errs=__errs.slice(0,6);const I=G.R.r.info;M.geo=I.memory.geometries;M.tex=I.memory.textures;M.ch=G.R.scene.children.length;gc&&gc();M.heap=Math.round(performance.memory.usedJSHeapSize/1e6);M.hp=G.W.hero.hp;return M}""",dict(f1=f1,cap=float(os.environ.get('CAP','520'))*1000,gauge=1))
    print(kind,w,json.dumps(r,ensure_ascii=False));print('log',logs[:8],pg.perr[:3]);await b.close()
asyncio.run(main())
