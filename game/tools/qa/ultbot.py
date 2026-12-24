# 必殺を「見て避ける」模擬の遊び手で、当たった時刻と種類を調べる(反応の遅れ .25秒、走る速さ6.6)
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,vp=(480,270));E=pg.evaluate
    await E("window.__auto=false;0")
    await E(START,dict(floor=101,god=True,atk=.0001));await E("async()=>{document.querySelector('.pickm [data-p=later]')?.click();await __run(1.5);document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;for(let i=0;i<40&&!GAME.W.enemies.length;i++){await __slp(300);await __run(.2)}await __run(1);const e=GAME.W.enemies[0];e.seat=0;e.rise=-1;e.state='chase'}")
    for K in ('A','B'):
     for sm in (1,0):
      R=await E("""async([K,sm])=>{const W=GAME.W,B=W.bossT,H=W.hero,e=W.enemies[0];const cz=(W.room.z0+W.room.z1)/2;H.x=0;H.z=cz+6;H.vx=H.vz=0;e.breakT=0;e.state='chase';e.dtN=K=='A'?0:1;e.hp=e.max*(K=='A'?.6:.3);for(let i=0;i<60&&!B.on;i++)await __run(1/60);const L=[];const oh=H.hurt.bind(H);H.hurt=(d,x,z)=>{const q=(Error().stack||'').split('\\n')[2]||'';const now=B.t;if(!L.length||now-L[L.length-1][0]>.5)L.push([+now.toFixed(1),B.__k||'haz']);};const U=B.ult,ouh=U.hurt.bind(U);U.hurt=(k,x,z,key,cd)=>{B.__k=key;ouh(k,x,z,key,cd);B.__k=0};
const seen=new Map();let dir=null;while(B.on){for(const z of B.haz)if(!seen.has(z))seen.set(z,B.t);
 if(sm){let best=null,bs=1e9;for(let i=0;i<=24;i++){const a=i/24*6.283,mv=i==24?0:1;let c=mv*.05;for(const T of [.15,.3,.5,.7,.9,1.1]){let x=H.x+Math.cos(a)*mv*6.6*T,z=H.z+Math.sin(a)*mv*6.6*T;const d=Math.hypot(x,z-cz);if(d>17.6){x*=17.6/d;z=cz+(z-cz)*17.6/d;c+=.3}
   for(const h of B.haz){if(B.t-seen.get(h)<.25)continue;const left=h.warn-h.t;if(Math.abs(left-T)<.11&&h.test(x,z))c+=10;if(T>.8&&left<T+.6&&h.test(x,z))c+=1.5}
   if(Math.hypot(x,z-cz)<2.8&&B.t<6.4)c+=6;
   for(const q of (window.__BL||[])){const s=q(B.t+T,x,z);if(s)c+=s}
   }if(c<bs){bs=c;best=[a,mv]}}
  H.x+=Math.cos(best[0])*best[1]*6.6/60;H.z+=Math.sin(best[0])*best[1]*6.6/60;const d=Math.hypot(H.x,H.z-cz);if(d>17.6){H.x*=17.6/d;H.z=cz+(H.z-cz)*17.6/d}}
 await __run(1/60)}H.hurt=oh;await __run(5);return L}""",[K,sm]);print(K,'避ける' if sm else '棒立ち',R,flush=True)
    print(await E("__errs.slice(0,3)"));await b.close()
asyncio.run(main())
