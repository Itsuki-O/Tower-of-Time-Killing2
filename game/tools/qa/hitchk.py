# 全ての敵の全ての技で、「予告の中に立てば必ず当たる」「外に立てば当たらない」を確かめる
import os
from lib import *
JS="""async([from,to])=>{const W=GAME.W,H=W.hero,R=W.room;const A=Object.values(GAME.RS.enemies).filter(e=>e.id!=='dummy');const e=W.enemies.find(e=>e.boss);W.bossT.reset();window.__auto=false;const base=e.d;const out=[];let n=0,inOk=0,outOk=0,skip=0;let cnt=0;const oh=H.hurt;H.hurt=()=>{cnt++;return false};H.update=()=>{};e.watch=()=>{};W.enemies=W.enemies.filter(x=>x===e);
const flat=[];for(const d of A){const go=m=>{flat.push([d,m]);if(m.then)go(m.then)};for(const m of d.moves||[])go(m)}
const step=()=>{W.time+=1/60;e.update(1/60);W.tickTimers(1/60);
 for(let i=W.projs.length-1;i>=0;i--){const p=W.projs[i];p.t+=1/60;p.x+=p.vx/60;p.z+=p.vz/60;if(Math.hypot(H.x-p.x,H.z-p.z)<.35+.15*p.size)cnt++;if(p.t>2.2||p.x<R.x0||p.x>R.x1||p.z<R.z0||p.z>R.z1+1){p.m.form?.end();p.m.parent?.remove(p.m);W.projs.splice(i,1)}}};
const cx=(R.x0+R.x1)/2,cz=(R.z0+R.z1)/2;
for(let q=from;q<Math.min(to,flat.length);q++){const [d,m0]=flat[q];const m={...m0,then:undefined};const k=m.kind||'melee';if(['summon','buff','fog'].includes(k)){skip++;continue}
 for(const mode of [0,0,1]){e.d={...base,r:d.r,scale:d.scale,name:d.name,moves:[m],atk:d.atk,fly:false};e.clearTeles();e.late=[];e.state='chase';e.hp=e.max;e.t=0;e.x=cx;e.z=cz-2;e.vx=e.vz=0;e.phase=0;e.shield=0;W.projs.forEach(p=>{p.m.form?.end();p.m.parent?.remove(p.m)});W.projs.length=0;for(const h of W.hazards)h.m.parent?.remove(h.m);W.hazards.length=0;W.timers.length=0;W.memory.dodgeRate=0;
  W.fx.clearAll();const aim=Math.random()*6.28,dd=Math.min(5,(m.range||3)*.7);H.x=Math.max(R.x0+1,Math.min(R.x1-1,cx+Math.cos(aim)*dd));H.z=Math.max(R.z0+1,Math.min(R.z1-1,cz-2+Math.sin(aim)*dd));H.vx=H.vz=0;H.state='idle';e.startMove(m);let g=0;while(e.state==='wind'&&e.t<m.wind-.03&&g++<400)step();
  // 予告の中/外の点を選ぶ
  const T=e.teles.map(t=>t.m);const calm=T.length&&e.teles[0].mat.uniforms.uCalm.value>.5;if(!T.length||calm){skip++;break}
  const area=t=>t.userData.area;const isIn=(x,z,g)=>T.some(t=>AREA_.inArea(t,x,z,g));let px=0,pz=0,ok=0;for(let i=0;i<4000&&!ok;i++){px=R.x0+.6+Math.random()*(R.x1-R.x0-1.2);pz=R.z0+.6+Math.random()*(R.z1-R.z0-1.2);if(mode===0){ok=isIn(px,pz,-.12)&&(k!=='melee'&&k!=='shot'&&k!=='barrage'||Math.hypot(px-e.x,pz-e.z)>.75)}else ok=!isIn(px,pz,.45)&&Math.hypot(px-e.x,pz-e.z)>2.2}
  if(!ok){skip++;continue}H.x=px;H.z=pz;cnt=0;let s=0;const wasDash=!!m.dash;while(s++<330){H.x=px;H.z=pz;H.vx=H.vz=0;step();if(e.state==='chase'&&!e.late.length&&!W.projs.length)break;if(mode===0&&cnt)break;if(e.state==='chase')e.gcd=9}
  n++;if(mode===0){if(cnt)inOk++;else out.push([d.id,m.name||m.id,k,m.shape||'','中なのに当たらない',+Math.hypot(px-cx,pz-cz+2).toFixed(1),m.len||m.rad||0,m.n||1])}else{const hz=W.hazards.length;if(!cnt)outOk++;else out.push([d.id,m.name||m.id,k,m.shape||'','外なのに当たる',+Math.hypot(px-cx,pz-cz+2).toFixed(1),m.len||m.rad||0,m.n||1])}
 }if(q%60===0)await __slp(1)}
H.hurt=oh;return {total:flat.length,n,inOk,outOk,skip,bad:out.length,out:out.slice(0,60)}}"""
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:%s/?device=pc'%os.environ.get('PORT','4173'),vp=(480,270));E=pg.evaluate
    await E("window.__noIntro=1;0");await E(START,dict(floor=5,room=2,god=True,atk=.0001));await E("async()=>{window.__auto=false;document.querySelector('.pickm [data-p=later]')?.click();await __run(1);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(200);await __run(.2)}await __run(1.5)}")
    print('準備',await E('[GAME.W.enemies.length,GAME.mode,GAME.run.floor,GAME.run.room]'),flush=True)
    a=0;st=int(sys.argv[1]) if len(sys.argv)>1 else 250;tot=dict(n=0,inOk=0,outOk=0,skip=0,bad=0);import collections;C=collections.Counter()
    while True:
      r=await E(JS,[a,a+st]);[tot.__setitem__(k,tot[k]+r[k]) for k in tot];[C.update([(x[2],x[3],x[4])]) for x in r['out']]
      if a==0 or r['bad']:print(a,[x for x in r['out'][:5]],flush=True)
      a+=st
      if a>=r['total'] or (len(sys.argv)>2 and a>=int(sys.argv[2])):break
    print(r['total'],tot);[print(k,v) for k,v in C.most_common()];print(await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
asyncio.run(main())
