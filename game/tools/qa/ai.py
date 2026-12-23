from lib import *
JS="""async(ids)=>{const W=GAME.W,H=W.hero,out=[];const oh=H.update.bind(H);H.update=(dt)=>{H.a.update(0);H.t+=dt;for(const k in H.sts)delete H.sts[k];H.vx=H.vz=0};
 for(const id of ids){const d=ASSETS.roster.enemies[id];await ASSETS.sheet(d.sheet==='@exhero'?'exhero':d.sheet);const R=W.room;const sp=[[0,R.z1-2],[R.x0+1.5,R.z1-1.2],[R.x1-1.5,R.z0+2.2],[0,0]];const r={id,n:d.name,a:[],idle:0,fix:0,mv:0};
  for(let q=0;q<4;q++){W.clearEntities();W.formMode=false;GAME.cleared=true;W.test.god=true;W.test.stay=true;const n0=W.enemies.length;GAME.testSpawn(id,q===3?4:0);for(let i=0;i<20&&W.enemies.length===n0;i++)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});const e=W.enemies[W.enemies.length-1];if(!e){r.a.push(-1);continue;}[H.x,H.z]=sp[q];if(d.id==='roof'){e.state='chase'}
   let at=0,last=0,mx=0,px=e.x,pz=e.z,mvd=0;const S=e.startMove.bind(e);e.startMove=m=>{if(!m.hop){at++;last=t}S(m)};let t=0;e.gim=null;for(let i=0;i<750;i++){t=i/30;W.update(1/30);W.bossT.tick(1/30,false);[H.x,H.z]=sp[q];mx=Math.max(mx,t-last);mvd+=Math.hypot(e.x-px,e.z-pz);px=e.x;pz=e.z;GAME.fx.list.length>400&&GAME.fx.clearAll?.()}
   r.a.push(at);r.idle=Math.max(r.idle,mx);r.mv=Math.max(r.mv,mvd);r.fix+=e.fixes||0;}
  GAME.fx.list=GAME.fx.list.filter(f=>0);out.push(r);ASSETS.drop&&ASSETS.drop(d.sheet)}H.update=oh;return out;}"""
async def main():
  u=sys.argv[1];nm=sys.argv[2]
  async with async_playwright() as p:
    b,pg=await open_(p,u);E=pg.evaluate
    print(await E("("+START+")({god:true,atk:1,floor:5})"));await E("__auto=false;document.querySelectorAll('.pickm').forEach(x=>x.remove());GAME.paused=false;GAME.fx.p.emit=()=>{};0")
    ids=await E("Object.keys(ASSETS.roster.enemies)");res=[];t0=time.time();step=int(sys.argv[3]) if len(sys.argv)>3 else 1;ids=ids[::step]
    for i in range(0,len(ids),6):
      res+=await E(JS,ids[i:i+6])
    json.dump(res,open(f'ai_{nm}.json','w'),ensure_ascii=False)
    z=[r for r in res if min(r['a'])<=0];print(nm,len(res),'体 秒',round(time.time()-t0),' 一度も攻撃しない場面がある',len(z),[(r['n'],r['a']) for r in z[:25]]);lg=[r for r in res if r['idle']>8 and r not in z];print('8秒以上攻撃しない',len(lg),[(r['n'],round(r['idle'],1)) for r in lg[:12]],'ほぼ動かない(1m未満)',len([r for r in res if r['mv']<1]),'見張りの立て直し',sum(r['fix'] for r in res),[r['n'] for r in res if r['fix']][:8])
    print('errs',await E("__errs.slice(0,5)"),pg.perr[:3]);await b.close()
asyncio.run(main())
