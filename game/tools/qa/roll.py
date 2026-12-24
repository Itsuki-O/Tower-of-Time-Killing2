# 扉・階段へ転がりながら入った時に、次の部屋で転がり続けないか(全武器・キー/タッチ・押しっぱなし)
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,render=False);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:5})")
    ws=sys.argv[1].split(',') if len(sys.argv)>1 else ['sword']
    for w in ws:
      for hold in (0,1,2):
        r=await E("""async([w,hold])=>{__auto=false;const G=GAME,W=G.W,H=W.hero;G.maybePick=()=>{};await H.setWeapon(w);if(!__roomed.v){}for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];G.pend=[];G.waveLeft=0;G.cleared=true;G.openDoor();await __run(1.6);document.querySelectorAll('.pickm').forEach(e=>e.remove());G.paused=false;
          const d=G.stairs||W.room.door;H.x=d.x;H.z=d.z+3.4;H.state='free';H.lock=false;H.dg.cur=3;const f0=G.run.floor*10+G.run.room;__bot.key('KeyW',1);await __run(.05);__bot.key('Space',1);if(hold<2)setTimeout(()=>__bot.key('Space',0),60);
          let n=0,log=[],last='';for(let i=0;i<900&&n<150;i++){if(hold==2&&i%2==0){const e=new KeyboardEvent('keydown',{code:'Space',key:' ',repeat:true,bubbles:true});dispatchEvent(e)}__step(1000/60);await 0;if(i%10==0)await __slp(1);if(!G.busy&&G.run.floor*10+G.run.room!==f0){n++;if(n==2&&hold<1)__bot.key('KeyW',0)}const s=(G.busy?'B':'-')+H.state[0]+':'+H.a.cur.split('|').pop()+(H.lock?'L':'');if(s!==last){log.push(i+s);last=s}if(!G.busy&&H.state==='free'&&i%60==0&&H.z<3&&hold)H.z=4}
          __bot.key('KeyW',0);__bot.key('Space',0);for(let i=0;i<30;i++)__step(16);return [G.run.floor,G.run.room,log.join(' ')]}""".replace('if(!__roomed.v){}',''),[w,hold]);print(w,hold,r)
    print(await E("__errs.slice(0,3)"),pg.perr[:3]);await b.close()
asyncio.run(main())
