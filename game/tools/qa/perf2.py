from lib import *
JS="""async(o)=>{const G=GAME,W=G.W,R=G.R.r;__auto=false;const out={};R.info.autoReset=false;const gl=R.getContext();let links=0;const L0=gl.linkProgram.bind(gl);gl.linkProgram=p=>{links++;return L0(p)};
 const run=async(name,sec,each)=>{const ms=[],dc=[],tri=[];links=0;const pg0=R.info.programs.length;for(let i=0;i<sec*60;i++){each&&each(i);__bot.tick();R.info.reset();const t=__real();__step(1000/60);ms.push(__real()-t);dc.push(R.info.render.calls);tri.push(R.info.render.triangles);if(i%4==3)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});}
  const s=[...ms].sort((a,b)=>a-b),av=a=>a.reduce((x,y)=>x+y,0)/a.length;out[name]={平均ms:+av(ms).toFixed(2),p95:+s[Math.floor(s.length*.95)].toFixed(1),最大:+s[s.length-1].toFixed(0),描画回数:Math.round(av(dc)),最大描画:Math.max(...dc),三角:Math.round(av(tri)/1000)+'k',途中の描画準備:links,geo:R.info.memory.geometries,tex:R.info.memory.textures,prog:R.info.programs.length}};
 const room=async(fl,rm)=>{G.run.floor=fl;G.floor=fl;G.run.room=rm;let d=0;G.ui.wipe(async()=>{await G.buildTowerRoom()}).then(()=>d=1);await __run(12,()=>d)};
 const E=Object.values(ASSETS.roster.enemies);const sp=async(ids)=>{for(const id of ids){await ASSETS.sheet(ASSETS.roster.enemies[id].sheet);G.testSpawn(id,(Math.random()-.5)*14)}};
 BUILD.addC(99999);BUILD.addW(W.hero.w.id,99999);const T=BUILD.tree(W.hero.w.id);for(let k=0;k<6;k++)for(const n of T.nodes)BUILD.learn(W.hero.w.id,n.id);W.hero.refresh();
 W.test.stay=true;await room(o.f,0);W.enemies.slice().forEach(e=>e.dispose());W.enemies.length=0;W.timers&&(W.timers=[]);G.cleared=true;G.waveLeft=99;const mobs=E.filter(e=>!e.boss&&!e.basement&&e.floor>=o.f-6&&e.floor<=o.f+6).map(e=>e.id);
 W.test.atk=.02;__bot.skill=false;await sp(mobs.slice(0,4));await run('通常(敵4)',12);await sp(mobs.slice(4,12));await run('多数(敵12)',12);__bot.skill=true;await run('多数+技+奥義',16,i=>{if(i%300==0)W.skills.gauge=100;if(i%40==0)W.skills.cds=[0,0,0,0]});
 await room(o.b,2);__bot.skill=true;await __run(5,__bot.tick);const b=()=>W.enemies.find(e=>e.boss);await run('主との戦い',12);if(b()){b().hp=b().max*.6}await run('主の必殺',10,i=>{if(i%40==0)W.skills.cds=[0,0,0,0]});out.st=[G.paused,G.ui.modal,G.ui.dlgOpen,G.treeOpen,G.busy,G.loading,[...document.body.children].map(x=>x.className).join("|").slice(0,300),[...document.getElementById("ui").children].map(x=>x.className).join("|")];return out}"""
MEM="""async(n)=>{const G=GAME,R=G.R.r,o=[];G.W.test.atk=30;G.W.test.stay=false;for(let k=0;k<n;k++){const r0=G.run.room+'/'+G.run.floor;await __run(60,()=>{__bot.tick();return (G.run.room+'/'+G.run.floor)!==r0&&!G.busy});if(k%5==4){gc&&gc();o.push([G.run.floor,R.info.memory.geometries,R.info.memory.textures,R.info.programs.length,G.R.scene.children.length,Math.round(performance.memory.usedJSHeapSize/1e6)])}}return o}"""
async def main():
  u=sys.argv[1];md=sys.argv[2]
  async with async_playwright() as p:
    b,pg=await open_(p,u,vp=(320,180),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;0");await E("("+START+")({god:true,atk:1,floor:20})")
    if md=='mem':
        await E("__auto=false;0")
        for r in await E(MEM,int(sys.argv[3])):print('層%d 形%d 絵%d 描画準備%d 物%d 記憶%dMB'%tuple(r))
    else:
        r=await E(JS,dict(f=int(sys.argv[3]),b=int(sys.argv[4])))
        for k,v in r.items():print(k,json.dumps(v,ensure_ascii=False))
    print('errs',await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
asyncio.run(main())
