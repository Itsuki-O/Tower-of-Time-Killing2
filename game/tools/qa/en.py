# 敵の技の見え方: 技の種類ごとに何体か選び、予兆→発動→直後を並べる   en.py out kinds(,区切り) 数 [seed] [boss]
from lib import *
from PIL import Image,ImageDraw,ImageFont
import io,subprocess
F=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:lang=ja'],capture_output=True,text=True).stdout,15)
async def main():
  out=sys.argv[1];kinds=sys.argv[2].split(',');N=int(sys.argv[3]);seed=int(sys.argv[4]) if len(sys.argv)>4 else 1;boss=len(sys.argv)>5
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:8})")
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;W.timers=[];GAME.cleared=true;GAME.waveLeft=99;GAME.party.spawn([]);document.querySelectorAll('.hud,.tpanel,.banner,.toast').forEach(e=>e.style.display='none');const st=document.createElement('style');st.textContent='.dmg,.toast,.banner,.achT,.skname,.dtban,.sigcall,.bossintro{display:none!important}';document.head.appendChild(st)}""")
    ps=await E("""([ks,N,seed,boss])=>{const o=[];for(const k of ks){const L=[];for(const e of Object.values(ASSETS.roster.enemies))if(!!e.boss===boss&&!e.basement)e.moves.forEach((m,i)=>{if((m.kind||'melee')===k)L.push([e.id,i,e.name,m.name,m.wind])});for(let i=0;i<N&&L.length;i++){o.push([k,...L.splice((i*7919+seed*131)%L.length,1)[0]])}}return o}""",[kinds,N,seed,boss])
    rows=[]
    for k,id,i,en,mn,wind in ps:
      ims=[]
      await E("""async([id,i])=>{const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.fx.clearAll();for(const h of W.hazards)h.life=0;for(const p of W.projs)p.t=99;W.timers=[];const d=ASSETS.roster.enemies[id];await ASSETS.sheet(d.sheet);GAME.testSpawn(id,0);for(let q=0;q<40&&!W.enemies.length;q++)await __slp(50);await __run(1.4);const e=W.enemies[0],H=W.hero;W.fx.clearAll();const m=d.moves[i];H.x=.5;H.z=.5;H.fx=0;H.fz=-1;H.dir='b';H.state='free';const D=Math.min(4.2,(m.len||m.range||3)*.75);e.x=.5-D*.8;e.z=.5-D*.6;W.timers=[];e.gcd=0;e.cds.clear();e.startMove(m)}""",[id,i])
      for t in [wind*.8,wind*.2+.1,.22,.3]:
        await E("async(d)=>{const e=GAME.W.enemies[0];if(e)e.gcd=9;await __run(d);GAME.R.render=__rnd;__step(1000/60);__rnd.call(GAME.R);await __slp(30);GAME.R.render=()=>{}}",t);ims.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').crop((330,150,950,590)))
      rows.append((f'{k} {en}「{mn}」',ims))
    print(await E("__errs.slice(0,3)"),pg.perr[:3],len(rows));await b.close()
  k=4;per=2;sw,sh=245,174;o=Image.new('RGB',(per*k*sw,-(-len(rows)//per)*(sh+2)));d=ImageDraw.Draw(o)
  for i,(n,ims) in enumerate(rows):
    x=(i%per)*k*sw;y=(i//per)*(sh+2)
    for j,im in enumerate(ims):o.paste(im.resize((sw,sh),Image.LANCZOS),(x+j*sw,y))
    d.rectangle((x,y,x+d.textlength(n,font=F)+6,y+19),fill=(0,0,0));d.text((x+3,y+1),n,font=F,fill=(255,240,160))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
