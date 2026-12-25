# 敵を24体ずつ並べて撮る(攻撃の構え) line.py 番号 番号…
from lib import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate
    await E("window.__noIntro=1;window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    await E(START,dict(floor=65,room=0,god=True,atk=.0001));await E("async()=>{GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;await __run(1);const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.party.spawn([]);document.querySelectorAll('.tpanel,.hud,.banner,.tpanel-tab').forEach(e=>e.style.display='none')}")
    N=await E("(window.__IDS=Object.values(ASSETS.roster.enemies).filter(e=>e.id!=='dummy').sort((a,b)=>!!a.boss-!!b.boss).map(e=>e.id)).length");nb=await E("Object.values(ASSETS.roster.enemies).filter(e=>e.boss).length");print(N,nb)
    pages=[];i=0
    while i<N:
      k=24 if i+24<=N-nb else (N-nb-i if i<N-nb else 12);pages.append((i,k));i+=k
    F=[]
    for q,(i,k) in enumerate(pages):
      await E("""async([a,k])=>{const G=GAME,W=G.W,R=W.room;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.fx.clearAll();const ids=__IDS.slice(a,a+k);for(const id of ids)G.testSpawn(id);for(let i=0;i<2000&&W.enemies.length<ids.length;i++){await __slp(15)}if(W.enemies.length<ids.length)throw "足りない "+ids.filter(id=>!W.enemies.some(e=>e.d.id===id));W.hero.x=0;W.hero.z=R.z1+40;const n=k===12?6:8;
        const byId=ids.map(id=>W.enemies.find(e=>e.d.id===id));byId.forEach((e,i)=>{if(!e)return;const c=i%n,r=Math.floor(i/n);e.d={...e.d,spd:0,moves:[]};e.x=(c-(n-1)/2)*(k===12?3.9:2.75);e.z=R.z0+2.6+r*(k===12?5:3.6);e.state='chase';e.a.mat.uniforms.uEmerge.value=1;e.hbBg.visible=false});const P=byId.map(e=>[e.x,e.z]);
        for(let i=0;i<40;i++){byId.forEach((e,j)=>{e.x=P[j][0];e.z=P[j][1];e.vx=e.vz=0});await __run(1/60)}byId.forEach((e,i)=>{if(e.a.anims.wind&&Q)e.a.play('wind',false,true)});GAME.R.follow(0,(R.z0+R.z1)/2,1,true);G.R.render=__rnd;for(let i=0;i<2;i++){G.R.r.shadowMap.needsUpdate=true;__step(3);byId.forEach((e,j)=>{e.x=P[j][0];e.z=P[j][1]});await __slp(60)}G.R.render=()=>{}}""".replace('Q',sys.argv[1] if len(sys.argv)>1 else '0'),[i,k])
      f=f'/tmp/qa/shots/line_{q}.png';await pg.screenshot(path=f);F.append(f)
    print(len(F),await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
  C=2;W=1000;H=562
  for g in range(0,len(F),8):
    L=F[g:g+8];o=Image.new('RGB',(W*C,H*-(-len(L)//C)))
    for i,f in enumerate(L):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
    o.save(f'/tmp/qa/shots/lines{g//8}.jpg',quality=88);print(f'lines{g//8}')
asyncio.run(main())
