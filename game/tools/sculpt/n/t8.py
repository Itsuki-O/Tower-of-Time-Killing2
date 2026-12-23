# 全501体: 全部の技を(連続技の最後まで)実際に出して、エラー・止まり・読み込みもれを調べる
import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await (await b.new_context(viewport={'width':480,'height':270})).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('response',lambda r:r.status>=400 and 'localhost' in r.url and errs.append(r.url))
    await pg.goto('http://localhost:4173/?device=pc&lowgfx');await pg.wait_for_timeout(9000)
    await pg.evaluate("SAVE.d.seenIntro=true;SAVE.d.tut={done:true};document.querySelector('.title')?.remove();GAME.enterLobby(true);0");await pg.wait_for_timeout(3000)
    await pg.evaluate("GAME.ui.dialog=async()=>0;GAME.enterTower();0");await pg.wait_for_timeout(1500);await pg.evaluate("document.querySelector('.summon .skip')?.click();0");await pg.wait_for_selector('.summon .ok',timeout=30000);await pg.evaluate("document.querySelector('.summon .ok').click();0");await pg.wait_for_timeout(3000)
    await pg.evaluate("""(()=>{document.querySelector('.pickm .bts button')?.click();GAME.W.test=Object.assign(GAME.W.test||{},{god:true});GAME.cleared=true;GAME.waveLeft=99;for(const e of [...GAME.W.enemies])e.dispose();GAME.W.enemies.length=0;window.__upd=GAME.W.update.bind(GAME.W);window.__stop=1;const U=GAME.W.update;GAME.W.update=function(dt){if(!window.__stop)U.call(this,dt);};GAME.W.ui.sigCall=()=>0;GAME.W.ui.toast=()=>0;GAME.W.hero.hurt=()=>true;})()""")
    ids=await pg.evaluate("Object.keys(ASSETS.roster.enemies)");tot=dict(n=0,mv=0,ch=0,bad=[])
    for i in range(0,len(ids),12):
      r=await pg.evaluate("""async(ids)=>{const W=GAME.W,out={n:0,mv:0,ch:0,bad:[]};
        for(const id of ids){const d=ASSETS.roster.enemies[id];const k=d.sheet==='@exhero'?'exhero':d.sheet;await ASSETS.sheet(k);if(!ASSETS.sheets[k]){out.bad.push('nosheet '+id);continue;}
          await GAME.testSpawn(id,0);await new Promise(r=>setTimeout(r,0));const e=W.enemies[W.enemies.length-1];if(!e||e.d.id!==id){out.bad.push('nospawn '+id);continue;}out.n++;if(e.a.sheet.key!==k&&k!=='exhero')out.bad.push('fallback '+id);
          let sc=0;const S=e.startMove.bind(e);e.startMove=m=>{sc++;S(m);};
          for(const m of d.moves){if(!m.wind)continue;let want=1;for(let q=m.then;q;q=q.then)want++;sc=0;e.state='chase';e.t=0;e.hp=e.max;W.hero.x=e.x+2.2;W.hero.z=e.z;W.hero.hp=9999;e.gcd=99;e.startMove(m);let s=0;while(s++<600&&!(e.state==='chase'&&s>3)){e.gcd=99;e.update(1/30);}out.mv++;out.ch+=sc;if(sc!==want||s>=600)out.bad.push(id+' '+m.id+' '+sc+'/'+want+' '+s+' '+e.state);if(!m.name&&!d.id.includes('roof'))out.bad.push('noname '+m.id);}
          e.dispose();W.enemies.length=0;for(const p of W.projs)p.m.parent?.remove(p.m);W.projs.length=0;ASSETS.drop(k);}
        return out;}""",ids[i:i+12])
      for k in('n','mv','ch'):tot[k]+=r[k]
      tot['bad']+=r['bad'];await pg.wait_for_timeout(120)
    print(tot['n'],'体',tot['mv'],'技',tot['ch'],'動作 bad',len(tot['bad']),tot['bad'][:12],'errors',len(errs),errs[:5]);await b.close()
asyncio.run(main())
