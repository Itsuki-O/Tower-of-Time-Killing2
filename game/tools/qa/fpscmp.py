from lib import *
async def main():
  async with async_playwright() as p:
   for port in (4174,4173):
    b,pg=await open_(p,f'http://localhost:{port}/?device=mobile',vp=(852,393),virt=False);E=pg.evaluate
    r=await E("""async()=>{const G=GAME,W=G.W;SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title')?.remove();const wait=s=>new Promise(r=>setTimeout(r,s*1000));G.enterLobby(true);await wait(3);G.R.auto=false;G.R.setPR(1);G.maybePick=()=>{};W.test.god=true;W.test.atk=.02;W.test.stay=true;const out={};
     const rec=(sec,each)=>new Promise(res=>{let n=0,t0=0,k=0;const f=t=>{if(!t0)t0=t;n++;const s=(t-t0)/1000;if(each&&s>k){k+=.5;each(k)}if(s<sec)requestAnimationFrame(f);else res(+(n/s).toFixed(2))};requestAnimationFrame(f)});
     const room=async(fl,rm)=>{G.mode='tower';G.run={kind:'tower',floor:fl,room:rm,rooms:3};G.floor=fl;await G.ui.wipe(async()=>{await G.buildTowerRoom()})};
     out.ロビー=await rec(5);await room(24,0);await wait(4);W.timers&&(W.timers=[]);for(const e of [...W.enemies])e.dispose();W.enemies.length=0;G.cleared=true;G.waveLeft=99;const E=Object.values(ASSETS.roster.enemies).filter(e=>!e.boss&&!e.basement&&e.floor>=18&&e.floor<=30).map(e=>e.id);for(let i=0;i<4;i++)G.testSpawn(E[i],(i-1.5)*3);await wait(3);out['通常(敵4)']=await rec(8,k=>W.hero.startStep(Math.floor(k*2)%3));for(let i=4;i<14;i++)G.testSpawn(E[i],(Math.random()-.5)*14);await wait(3);out['大勢(14)']=await rec(8,k=>W.hero.startStep(Math.floor(k*2)%3));out['技の連打']=await rec(8,()=>{W.skills.cds=[0,0,0,0];for(let i=0;i<4;i++)W.skills.tryCast(i)});await room(25,2);await wait(6);out['主']=await rec(8);const b=W.enemies.find(e=>e.boss);if(b){b.hp=b.max*.6;out['主の必殺']=await rec(9)}return out}""")
    print(port,json.dumps(r,ensure_ascii=False),pg.perr[:2],flush=True);await b.close()
asyncio.run(main())
