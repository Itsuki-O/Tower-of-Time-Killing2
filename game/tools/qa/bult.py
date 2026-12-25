# 主の必殺を、その主の層で撮る: bult.py "33:1:1.5,2.8;31:1:..." 出力 bu_<fl>_<n>.png を並べて bult.png
from lib import *
import os
from PIL import Image
async def main():
  J=[q.split(':') for q in sys.argv[1].split(';')];out=sys.argv[2] if len(sys.argv)>2 else 'bult'
  async with async_playwright() as p:
    F=[]
    for grp in [J[i:i+3] for i in range(0,len(J),3)]:
      b,pg=await open_(p,os.environ.get('URL','http://localhost:%s/?device=pc'%os.environ.get('PORT','4173')),vp=(1000,560),render=True);E=pg.evaluate
      await E("window.__auto=false;GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0")
      first=True
      for fl,n,ts in grp:
        fl=int(fl);n=int(n)
        if first:await E(START,dict(floor=fl,room=2,god=True,atk=.0001));first=False
        else:await E("async(fl)=>{GAME.W.bossT.reset();GAME.run.floor=fl;GAME.floor=fl;GAME.run.room=2;GAME.busy=true;await GAME.buildTowerRoom();GAME.busy=false}",fl)
        await E("async([n])=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;GAME.ui.modal=false;for(let i=0;i<40&&!GAME.W.enemies.some(e=>e.boss);i++){await __slp(200);await __run(.2)}await __run(1.4);document.querySelectorAll('.tpanel,.tpanel-tab').forEach(e=>e.style.display='none');const e=GAME.W.enemies.find(e=>e.boss);if(!e)return;e.gim=null;e.dtN=n-1;e.hp=e.max*(n>1?.3:.6);for(let i=0;i<60&&!GAME.W.bossT.on;i++)await __run(1/60)}",[n])
        for t in ts.split(','):
          r=await E("""async(t)=>{const B=GAME.W.bossT;let h=0;while(B.on&&B.t<t){await __run(1/60)}const U=B.ult,W=GAME.W,H=W.hero,R=W.room;window.__dots&&__dots.forEach(d=>d.remove());window.__dots=[];if(B.on&&U&&1){const sx=H.x,sz=H.z,vx=H.vx,vz=H.vz,oh=U.hurt,ol=H.leapTo,hs=H.state;let hit=0;U.hurt=()=>{hit=1};H.leapTo=()=>{};const P=[];for(let x=R.x0+.6;x<R.x1;x+=1)for(let z=R.z0+.6;z<R.z1;z+=1){H.x=x;H.z=z;hit=0;try{for(let k=0;k<1;k++)U.up(U.t,1e-6)}catch(e){}if(hit)P.push([x,z])}H.x=sx;H.z=sz;H.vx=vx;H.vz=vz;delete U.hurt;delete H.leapTo;const c=GAME.R.cam;for(const[x,z]of P){const v=H.a.mesh.position.clone().set(x,.1,z).project(c);const d=document.createElement('i');d.style.cssText=`position:fixed;left:${(v.x+1)/2*innerWidth-3}px;top:${(1-v.y)/2*innerHeight-3}px;width:6px;height:6px;background:#f0f;z-index:99;border-radius:3px`;document.body.appendChild(d);__dots.push(d)}}GAME.R.render=__rnd;for(let i=0;i<2;i++){__step(4);await __slp(40)}GAME.R.render=()=>{};return [B.on,B.haz.length,B.hits,B.ult&&B.ult.kind]}""",float(t))
          f=f'/tmp/qa/bu_{fl}_{n}_{t}.png';await pg.screenshot(path=f);F.append(f);print(fl,n,t,r,flush=True)
      print(await E("__errs.splice(0,4)"),pg.perr[:3]);await b.close()
  C=3;W=560;H=314;o=Image.new('RGB',(W*C,H*-(-len(F)//C)))
  for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(i%C*W,i//C*H))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
