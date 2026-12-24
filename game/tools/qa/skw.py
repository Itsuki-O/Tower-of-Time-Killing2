# 全武器の全技・全奥義・溜め・回避を実際に出して、失敗と残り物を調べる  skall.py 武器,武器…
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:12})")
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;W.timers=[];GAME.cleared=true;GAME.waveLeft=99}""")
    tot=[0,0]
    cd=await pg.context.new_cdp_session(pg);await cd.send('Debugger.enable')
    def on(ev):
      print('STACK',[f"{f['functionName']}@{f['url'][-30:]}:{f['location']['lineNumber']}:{f['location'].get('columnNumber')}" for f in ev['callFrames'][:9]],flush=True)
      for s in ev['callFrames'][0]['scopeChain'][:2]:asyncio.create_task(dump(s))
    async def dump(s):
      try:
        r=await cd.send('Runtime.getProperties',{'objectId':s['object']['objectId']});print(s['type'],[(q['name'],q.get('value',{}).get('value',q.get('value',{}).get('description'))) for q in r['result']][:30],flush=True)
      except Exception as e:print(str(e)[:100])
    cd.on('Debugger.paused',on)
    async def spy():
      await asyncio.sleep(25);await cd.send('Debugger.pause');await asyncio.sleep(4);await cd.send('Debugger.resume');await asyncio.sleep(1);await cd.send('Debugger.pause')
    asyncio.create_task(spy())
    for w in sys.argv[1].split(','):
      r=await E("""async(w)=>{const W=GAME.W,H=W.hero;await H.setWeapon(w);BUILD.addW(w,99999);BUILD.addC(99999);for(let k=0;k<6;k++)for(const n of BUILD.tree(w).nodes)BUILD.learn(w,n.id);H.refresh();const L=BUILD.lib(w);const out=[];const fill=async()=>{while(W.enemies.filter(e=>e.state!=='dying').length<4){GAME.testSpawn('dummy',0);const ids=Object.keys(ASSETS.roster.enemies).filter(x=>!ASSETS.roster.enemies[x].boss);GAME.testSpawn(ids[(Math.random()*300)|0],Math.random()*6-3);await __slp(40);await __run(.2)}};await fill();await __run(1);
       W.fx.clearAll();const base=GAME.R.scene.children.length;let miss=[];
       const chk=async(n,f,t)=>{const e0=__errs.length;H.state='free';H.lock=false;H.x=0;H.z=1.5;const hp=W.enemies.map(e=>e.hp);const s0=GAME.R.scene.children.length;f();window.__last=n;document.title=n;await __run(.25);const seen=GAME.R.scene.children.length;await __run(t-.25);if(__errs.length>e0)out.push(n+': '+__errs[e0]);if(H.lock)out.push(n+': 操作が戻らない');await __run(.1)};
       for(const s of L.skills){const t=BUILD.skill(w,s.id).t;await fill();await chk('技 '+s.n,()=>{H.skillPose(t.m,.42);W.skills.run(t,{src:'skill',name:s.n})},Math.min(4,(t.life||0)+(t.dur||0)+1.4));}
       for(const o of L.ougi){await fill();const B0=BUILD.ougi;const hp0=W.enemies.reduce((a,e)=>a+e.hp,0);let dealt=0;const d0=W.skills.deal;W.skills.deal=function(...a){dealt++;return d0.apply(this,a)};await chk('奥義 '+(o.name||o.n),()=>{BUILD.ougi=()=>({...o,k:'ougi'});W.skills.gauge=100;W.skills.ougiT=0;W.skills.ougi()},5.6);BUILD.ougi=B0;W.skills.deal=d0;if(!dealt)out.push('奥義 '+(o.name||o.n)+': 一度も当たらない');if(W.skills.ougiOn)out.push('奥義 '+(o.name||o.n)+': 終わらない')}
       for(const i of [0,1,2,-1])await chk('通常'+i,()=>H.startStep(i),1);await chk('回避',()=>H.startDodge({x:1,y:0}),1);W.skills.clear();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.clearEntities();await __run(4);W.fx.clearAll();return [L.skills.length,L.ougi.length,out,base,GAME.R.scene.children.length]}""",w)
      tot[0]+=r[0];tot[1]+=r[1];print(w,r[0],r[1],'残り物',r[3],'->',r[4],r[2][:12],flush=True)
    print('計',tot,await E("[__errs.length,window.__fix]"),pg.perr[:4]);await b.close()
asyncio.run(main())
