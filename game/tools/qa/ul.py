# 主の必殺の見え方   ul.py out ids(,) 回(1/2) [階]
from lib import *
from PIL import Image,ImageDraw,ImageFont
import io,subprocess
F=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:lang=ja'],capture_output=True,text=True).stdout,15)
async def main():
  out=sys.argv[1];ids=sys.argv[2].split(',');n=int(sys.argv[3])
  if '-' in ids[0]: a,b=ids[0].split('-');ids=[f'g{i}' for i in range(int(a),int(b)+1)]
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__noIntro=1;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:8})")
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;W.timers=[];GAME.cleared=true;GAME.waveLeft=99;GAME.party.spawn([]);const st=document.createElement('style');st.textContent='.hud,.tpanel,.banner,.dmg,.toast,.banner,.achT,.skname,.dtban,.sigcall,.bossintro{display:none!important}';document.head.appendChild(st)}""")
    rows=[]
    for id in ids:
      ims=[]
      r=await E("""async([id,n])=>{const W=GAME.W;W.bossT.reset();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.clearEntities();const d=ASSETS.roster.enemies[id];const fl=d.floor;if((GAME.floor!==fl)&&!d.basement){GAME.floor=fl;GAME.run.floor=fl;GAME.run.room=2;let dn=0;GAME.ui.wipe(async()=>{await GAME.buildTowerRoom()}).then(()=>dn=1);await __run(12,()=>dn);await __run(1);W.bossT.reset();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.clearEntities();W.timers=[];GAME.cleared=true;GAME.waveLeft=99;GAME.party.spawn([])}await ASSETS.sheet(d.sheet);GAME.testSpawn(id,0);for(let q=0;q<60&&!W.enemies.length;q++)await __slp(50);await __run(1.6);const e=W.enemies[0],H=W.hero;W.fx.clearAll();H.x=2;H.z=1.5;H.state='free';e.dtN=n-1;e.gcd=99;W.bossT.start(e);return [d.name,d.sig,W.bossT.ult.kind+' '+W.bossT.ult.L.o+' '+W.bossT.ult.L.f+' '+W.bossT.ult.v,W.bossT.ult.P.text]}""",[id,n]);t0=0
      for t in [1.45,2.7,4.3,6.0,7.5]:
        await E("async(d)=>{await __run(d);GAME.R.render=__rnd;__step(1000/60);__rnd.call(GAME.R);await __slp(30);GAME.R.render=()=>{}}",t-t0);t0=t;ims.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
      await E("async()=>{await __run(2)}")
      rows.append((f'{id} {r[0]}「{r[1]}」{r[2]} / {r[3]}',ims))
    print(await E("[__errs.slice(0,6),window.__fix]"),pg.perr[:4],len(rows));await b.close()
  k=5;sw,sh=390,219;o=Image.new('RGB',(k*sw,len(rows)*(sh+2)));d=ImageDraw.Draw(o)
  for y,(nm,ims) in enumerate(rows):
    for j,im in enumerate(ims):o.paste(im.resize((sw,sh),Image.LANCZOS),(j*sw,y*(sh+2)))
    d.rectangle((0,y*(sh+2),d.textlength(nm,font=F)+6,y*(sh+2)+19),fill=(0,0,0));d.text((3,y*(sh+2)+1),nm,font=F,fill=(255,240,160))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
