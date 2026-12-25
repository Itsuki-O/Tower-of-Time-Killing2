# 全ての敵を1体ずつ: 出現→歩く→攻撃→怯む→形態→倒れて消える。 life.py [from to]
from lib import *
JS=r"""async([ids])=>{const G=GAME,W=G.W,H=W.hero,R=W.room;const out=[];for(const id of ids){W.clearEntities?.();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.projs.forEach(p=>{p.m.form?.end();p.m.parent?.remove(p.m)});W.projs.length=0;H.x=0;H.z=R.z1-2.5;H.hp=H.maxHp;H.state='free';
 const k0=__errs.length;const o={id};G.testSpawn(id,(out.length%5-2)*2);for(let i=0;i<200&&!W.enemies.length;i++){await __slp(15);await __run(1/60)}const e=W.enemies[0];if(!e){out.push({id,bad:['出ない']});continue}
 const bad=[];const need=e.a.sheet;if(!need||need.missing||need.ph)bad.push('絵の仮');const An=Object.keys(e.a.anims);o.an=An.length;
 const x0=e.x,z0=e.z;let mv=0,frames={},atks=0,ps='',nan=0,outr=0,mx=0,tb=0,teleOK=0,inv=0,noShow=0;let px=e.x,pz=e.z,still=0,maxStill=0;const names=new Set();
 for(let i=0;i<60*16;i++){await __run(1/60);if(!W.enemies.includes(e))break;(frames[e.a.cur]=frames[e.a.cur]||new Set()).add(e.a.fi);if(e.state!==ps){if(e.state==='wind'){atks++;}ps=e.state}if(e.teles?.length)teleOK++;const s=Math.hypot(e.x-px,e.z-pz);mv+=s;if(e.state==='chase'&&s<.001){still++;maxStill=Math.max(maxStill,still)}else still=0;px=e.x;pz=e.z;if(![e.x,e.z,e.h,e.hp].every(Number.isFinite))nan++;if(e.x<R.x0-.2||e.x>R.x1+.2||e.z<R.z0-.2||e.z>R.z1+.2)outr++;if(!e.a.mesh.visible&&e.state==='chase')inv++;H.hp=H.maxHp;
  if(i%150===149){H.x=Math.max(R.x0+2,Math.min(R.x1-2,((i/150|0)%2?1:-1)*4));}
  if(atks>=3&&i>60*6)break}
 if(nan)bad.push('数でない値');if(outr)bad.push('部屋の外'+outr);if(!atks)bad.push('攻撃しない');if(mv<.5)bad.push('動かない');if(inv>5)bad.push('見えない'+inv);
 const w=Object.keys(frames).find(k=>/walk|run|move|fly/.test(k)),mwalk=w?frames[w].size:0;if(!An.some(a=>/idle/.test(a)))bad.push('立ち絵の動きなし');for(const a of An)if(!(e.a.anims[a]||[]).length)bad.push('空の動き '+a);
 const totalF=Object.entries(frames).map(([k,s])=>k+s.size).join(',');if(Object.values(frames).every(s=>s.size<2))bad.push('絵が動かない');
 o.f=totalF;o.atk=atks;o.mv=+mv.toFixed(1);o.still=maxStill;
 // 怯み→撃破
 if(e.state==='wind'||e.state==='act'||e.state==='leap')for(let i=0;i<400&&!['chase','rec'].includes(e.state);i++)await __run(1/60);
 e.shield=0;if(e.gim)e.gim=null;e.dturn=null;const h0=e.hp;e.hit(1,false,1,0);if(!(e.hp<h0))bad.push('当たらない');await __run(.2);
 if(e.boss){for(const q of [.6,.3]){e.hp=Math.ceil(e.max*q)+1;for(let i=0;i<900&&(e.dturn||e.state==='rest');i++){H.hp=H.maxHp;await __run(1/60)}e.shield=0;e.hit(e.max*.02,false,1,0);await __run(.5)}for(let i=0;i<900&&(e.dturn||e.state==='rest');i++){H.hp=H.maxHp;await __run(1/60)}if(e.phase!==2)bad.push('形態が変わらない'+e.phase);for(let i=0;i<900&&!['chase','rec','stun'].includes(e.state);i++)await __run(1/60)}
 e.shield=0;e.dturn=null;for(let i=0;i<60&&e.hp>0;i++){e.shield=0;H.hp=H.maxHp;if(e.gim)e.gim=null;e.hit(1e7,false,1,0);if(e.hp>0)await __run(.4)}if(e.state!=='dying')bad.push('倒れない '+e.state+' '+Math.round(e.hp));let t=0;while(W.enemies.includes(e)&&t<8){await __run(.2);t+=.2}if(t>=8)bad.push('消えない');o.die=+t.toFixed(1);
 W.timers.length>400&&bad.push('後始末');if(W.enemies.length)o.left=W.enemies.map(e=>e.d.name+e.state).slice(0,4);if(__errs.length>k0)bad.push('エラー '+__errs.slice(k0,k0+2).join(' / ').slice(0,260));
 o.bad=bad;out.push(o);__errs.length=0;
 document.querySelectorAll('.dialog,.pickm,.results').forEach(x=>x.remove());G.paused=false;G.ui.modal=false;if(G.mode!=='tower')return out}return out}"""
async def main():
  a,z=int(sys.argv[1]),int(sys.argv[2]);import time
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate
    async def prep():
      await E("window.__noIntro=1;0");await E(START,dict(floor=7,room=0,god=True,atk=.0001));await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;await __run(1);const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.party.spawn([])}")
    await prep();ids=(await E("Object.values(ASSETS.roster.enemies).filter(e=>e.id!=='dummy').map(e=>e.id)"))[a:z];n=0;nb=0;S=[]
    for i in range(0,len(ids),6):
      t=time.time()
      try:r=await E(JS,[ids[i:i+6]])
      except Exception as x:print('中断',ids[i:i+6],str(x)[:200],flush=True);continue
      for o in r:
        n+=1;S.append(o)
        if o['bad']:nb+=1;print('NG',json.dumps(o,ensure_ascii=False),flush=True)
      if i==0:print(json.dumps(r[0],ensure_ascii=False),round(time.time()-t,1),'s/6',flush=True)
    json.dump(S,open(f'/tmp/life_{a}.json','w'),ensure_ascii=False);print('計',n,'NG',nb,pg.perr[:3]);await b.close()
asyncio.run(main())
