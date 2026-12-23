import asyncio,json,time,sys
from playwright.async_api import async_playwright
from lib import START
async def main():
  async with async_playwright() as p:
    mob='mobile' in sys.argv
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
    pg=await (await b.new_context(viewport={'width':480,'height':270},has_touch=mob)).new_page()
    er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('response',lambda r:(r.status>=400 and er.append(f'{r.status} {r.url}')))
    await pg.goto('http://localhost:4173/?lowgfx&device='+('mobile' if mob else 'pc'))
    await pg.wait_for_function("window.GAME&&GAME.mode==='title'&&window.SAVE&&window.ASSETS&&window.SFX",timeout=90000)
    await pg.evaluate("GAME.R.render=()=>{};0")
    await pg.mouse.click(5,5);t=time.time()
    # 鳴っているかを出力の波形で測る
    await pg.evaluate("""()=>{window.__lv=async(ms)=>{const a=SFX.tap&&SFX.tap();if(!a)return null;const d=new Float32Array(a.fftSize);let m=0,s=0,n=0,cl=0;const t=performance.now();while(performance.now()-t<ms){a.getFloatTimeDomainData(d);for(const v of d){m=Math.max(m,Math.abs(v));s+=v*v;n++;if(Math.abs(v)>=.999)cl++}await new Promise(r=>setTimeout(r,40))}return[+m.toFixed(3),+Math.sqrt(s/n).toFixed(4),cl]}}""")
    await pg.wait_for_timeout(4000);print('title',await pg.evaluate("__lv(1500)"))
    print(await pg.evaluate("""async()=>{SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title')?.remove();GAME.enterLobby(true);await new Promise(r=>setTimeout(r,5000));return['lobby',await __lv(1500),BGM.now?.()]}"""))
    print(await pg.evaluate("""async()=>{GAME.enterTower('tower');await new Promise(r=>setTimeout(r,4000));const o=[];const st=(e)=>{};for(const n of 'dungeon water desert library ice toys storm magma crumble dream space clock throne rest summit boss boss2 boss3 final'.split(' ')){BGM.play(n);await new Promise(r=>setTimeout(r,2600));o.push([n,BGM.on===n,...await __lv(900)].join(' '))}return o.join('\\n')}"""))
    print(await pg.evaluate("""async()=>{for(let i=0;i<120;i++){for(const c of ['KeyJ','KeyU','KeyI','KeyO','KeyL','Space'])if(Math.random()<.4){window.dispatchEvent(new KeyboardEvent('keydown',{code:c}));setTimeout(()=>window.dispatchEvent(new KeyboardEvent('keyup',{code:c})),40)}await new Promise(r=>setTimeout(r,60))}return['fight',await __lv(500),JSON.stringify(SNDSTAT)]}"""))
    print('err',er[:6]);await b.close()
asyncio.run(main())
