# オープニングを最初から最後まで、本当の時間で通して再生する(曲・効果音・場面の切り替わり・とばす・見なおす)
from lib import *
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);pg=await (await b.new_context(viewport={'width':320,'height':180})).new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:m.type in('error',) and er.append(m.text[:200]));await pg.goto('http://localhost:4173/?device=pc&lowgfx');E=pg.evaluate
    await pg.wait_for_function("window.GAME&&GAME.mode==='title'&&window.SFX",timeout=90000);await E("SFX.unlock();SAVE.d.seenIntro=true;0");await asyncio.sleep(2)
    await E("(async()=>{window.__log=[];window.__end=0;const o=SFX.play.bind(SFX);SFX.play=(k,g,p)=>{if(!SFX.mute&&window.__pv)__log.push([k,+((performance.now()-__s)/1000).toFixed(2)]);return o(k,g,p)};document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.enterLobby(true);await new Promise(r=>setTimeout(r,2500));window.__p0=performance.now();GAME.playIntro().then(()=>window.__end=performance.now())})();0")
    await pg.wait_for_function("window.__pv&&BGM.on==='pv'",timeout=200000);await E("window.__s=performance.now();window.__fr=[];(function f(){__fr.push(performance.now());if(!__end)requestAnimationFrame(f)})();0");t0=time.time();print('読みこみ',await E("Math.round(__s-__p0)"),'ms')
    seen=[]
    while time.time()-t0<100:
      if await E("!!__end"):break
      s=await E("[+((performance.now()-__s)/1000).toFixed(1),document.querySelector('.itx.on')?.textContent||'',!!document.querySelector('.ititle em.slam'),BGM.on]")
      if not seen or seen[-1][1:]!=s[1:]:seen.append(s)
      await asyncio.sleep(.4)
    for s in seen:print(s)
    print('終わり',await E("((__end-__s)/1000).toFixed(2)"),'効果音',await E("__log.filter((x,i)=>!/st_grass|step/.test(x[0])).map(x=>x.join('@')).join(' ')"),'欠け',await E("JSON.stringify(SNDSTAT.miss)"))
    print('コマ間隔 中央/最大ms',await E("(()=>{const d=__fr.slice(1).map((v,i)=>v-__fr[i]).sort((a,b)=>a-b);return [d[d.length>>1]|0,d[d.length-1]|0,d.length]})()"))
    await asyncio.sleep(1.5);print('戻り',await E("[GAME.mode,GAME.paused,!!GAME.R.alt,BGM.cur,document.querySelectorAll('.intro').length,document.body.className]"))
    # とばす → 見なおす
    await E("window.__end=0;GAME.playIntro().then(()=>window.__end=1);0");await pg.wait_for_function("window.__pv&&BGM.on==='pv'",timeout=200000);await asyncio.sleep(3);await pg.click('.iskip');await asyncio.sleep(2.5);print('とばす',await E("[__end,GAME.paused,!!GAME.R.alt,BGM.cur,document.querySelectorAll('.intro').length,GAME.R.r.info.memory.geometries,GAME.R.r.info.memory.textures]"))
    await E("window.__end=0;GAME.playIntro().then(()=>window.__end=1);0");await asyncio.sleep(.3);await pg.click('.iskip');await asyncio.sleep(9);print('読みこみ中にとばす',await E("[__end,GAME.paused,!!GAME.R.alt,BGM.cur,document.querySelectorAll('.intro').length,GAME.R.r.info.memory.geometries,GAME.R.r.info.memory.textures]"));print('エラー',er[:5]);await b.close()
asyncio.run(main())
