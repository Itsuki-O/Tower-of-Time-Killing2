# お供12匹: 立ち・ふつうの攻撃・特技(2場面)・倒れた姿
from lib import *
from PIL import Image
import io
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(960,540),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.waveLeft=99;document.querySelectorAll('.tpanel,.hud').forEach(e=>e.style.display='none')}")
    rows=[]
    for id in 'pyon hinoko kiraboshi mofu kame hotaru kumo yuki nemu gaogao piyo kogane'.split():
      await E("""async()=>{const W=GAME.W,H=W.hero;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;H.x=-1.5;H.z=1.6;GAME.party.spawn(['%s']);const c=GAME.party.list[0];c.x=-.6;c.z=0;GAME.testSpawn('dungeon_goblin_1',2.2);window.__c=c;c.cd=c.sk=999;for(let i=0;i<80&&!W.enemies.length;i++){await __run(.2);await __slp(60)}if(!W.enemies.length)throw new Error('no '+GAME.mode+JSON.stringify(__errs)+Object.keys(ASSETS.sheets).filter(k=>k.startsWith('dungeon')).slice(0,9)+(GAME.edef('dungeon_01')||{}).sheet);window.__e=W.enemies[0];__e.hp=__e.maxHp=1e9;__e.x=2.4;__e.z=0;__e.state='rec';c.x=%s;c.z=0;c.cd=c.sk=999}"""%(id,'-.6'if id not in('pyon','gaogao','kogane')else'.6'))
      ims=[]
      for js,dt in(("0",.05),("__c.tgt=__e;__c.once('attack');GAME.W.after(.13,()=>__c.act(__e,0xffffff,false))",.24),("__run(.6);__c.once('skill');__c.act(__e,0xffffff,true)",.28),("0",.34),("__c.hurt(99999)",.9)):
        await E("async()=>{%s;const n=Math.round(%s*60);for(let i=0;i<n;i++)__step(1000/60);GAME.R.render=__rnd;__step(1);await __slp(60);__step(1);GAME.R.render=()=>{}}"%(js.replace('__run','await __run'),dt));im=Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=90))).convert('RGB');ims.append(im.crop((240,130,800,445)))
      rows.append(ims)
    print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
  for n in(0,6):
    o=Image.new('RGB',(5*400,6*225))
    for j,r in enumerate(rows[n:n+6]):
      for i,f in enumerate(r):o.paste(f.resize((400,225),Image.LANCZOS),(i*400,j*225))
    o.save(f'/tmp/qa/pets_{n}.png')
asyncio.run(main())
