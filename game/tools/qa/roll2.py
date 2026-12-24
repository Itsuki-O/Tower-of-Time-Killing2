# 武器選択の画面で選んでから塔へ。扉・階段を抜けるときの動きの名前を記録
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',render=False,vp=(852,480));E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:5})")
    for w in sys.argv[1].split(','):
      print(w,await E("""async w=>{__auto=false;const G=GAME;G.mode='lobby';SAVE.d.weapons=SAVE.d.weapons||[];G.maybePick=()=>{};const P=G.ui.weaponSelect(['sword',w],'sword',id=>G.W.hero.ensureWeapon(id));await __run(2);for(let i=0;i<40;i++){await __slp(30);await __run(.1)}document.querySelector('[data-w='+w+']').click();for(let i=0;i<40;i++){await __slp(30);await __run(.1)}document.querySelector('.wse [data-ok]').click();const r=await P;await __run(.5);await G.W.hero.setWeapon(r);G.mode='tower';
        const miss=['walk_b','run_b','idle_b'].filter(k=>!G.W.hero.a.anims[r+'|'+k]);const W=G.W,H=W.hero;
        const go=async(roll,room)=>{for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];G.pend=[];G.waveLeft=0;G.cleared=false;G.run.room=room;await G.buildTowerRoom();for(const e of [...W.enemies])e.dispose();W.enemies.length=0;G.pend=[];G.waveLeft=0;G.cleared=true;G.openDoor();for(let i=0;i<30;i++){await __slp(10);await __run(.1)}document.querySelectorAll('.pickm').forEach(e=>e.remove());G.paused=false;const d=G.stairs||W.room.door;if(!d)return 'nodoor';H.x=d.x;H.z=d.z+(roll?3.4:2);const L=[];let last='';__bot.key('KeyW',1);if(roll){await __run(.05);__bot.key('Space',1);setTimeout(()=>__bot.key('Space',0),60)}const f0=G.run.floor*10+G.run.room;let n=0;for(let i=0;i<1200&&n<70;i++){__step(1000/60);if(i%6==0)await __slp(2);if(!G.busy&&G.run.floor*10+G.run.room!==f0){n++;if(n==5)__bot.key('KeyW',0)}const s=(G.busy?'B':'')+H.state[0]+':'+H.a.cur.split('|').pop();if(s!==last){L.push(i+s);last=s}}__bot.key('KeyW',0);return L.join(' ')};
        return [r,'missing:'+miss,await go(0,0),await go(1,0),await go(1,1)]}""",w))
    print(await E("__errs.slice(0,3)"),pg.perr[:3]);await b.close()
asyncio.run(main())
