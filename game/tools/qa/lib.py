import asyncio,sys,json,time
from playwright.async_api import async_playwright
# 早回し: rAF/setTimeout/performance.now を仮想の時計に。animate もすぐ終わるように。描画は止める
VCLK=r'''(()=>{window.__rst=window.setTimeout.bind(window);let now=1000,id=1;const T=new Map();const rp=performance.now.bind(performance);window.__real=rp;performance.now=()=>now;const D0=Date.now();const RD=Date;Date.now=()=>D0+Math.floor(now);
window.setTimeout=(f,ms=0,...a)=>{const i=id++;T.set(i,{t:now+Math.max(0,+ms||0),f,a});return i;};window.clearTimeout=i=>{T.delete(i)};window.setInterval=(f,ms=0,...a)=>{const i=id++;T.set(i,{t:now+Math.max(4,ms),f,a,iv:Math.max(4,ms)});return i;};window.clearInterval=i=>{T.delete(i)};
const raf=new Map();const rr=window.requestAnimationFrame.bind(window);window.__rr=rr;window.__slp=(ms)=>new Promise(r=>window.__rst(r,ms));window.requestAnimationFrame=f=>{const i=id++;raf.set(i,f);return i;};window.cancelAnimationFrame=i=>{raf.delete(i)};
window.__errs=[];window.__step=(ms)=>{now+=ms;for(const [i,o] of [...T])if(T.has(i)&&o.t<=now){if(o.iv)o.t=now+o.iv;else T.delete(i);try{o.f(...o.a)}catch(e){window.__errs.push('T '+(e&&e.stack||e).toString().slice(0,300))}}const L=[...raf];raf.clear();for(const [i,f] of L){try{f(now)}catch(e){window.__errs.push('R '+(e&&e.stack||e).toString().slice(0,300))}}};
window.__run=async(sec,cb)=>{const n=Math.round(sec*60);const cap=rp();for(let i=0;i<n;i++){window.__step(1000/60);await 0;await 0;await 0;await 0;await 0;await 0;if(i%30===29)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});if(cb&&cb())return i/60;}return sec;};
window.__auto=true;const loop=()=>{if(window.__auto)window.__step(1000/60);rr(loop)};rr(loop);
Element.prototype.animate=function(k,o){const d=typeof o==='number'?o:(o&&o.duration)||0;const a={onfinish:null,cancel(){},finished:Promise.resolve(),play(){},pause(){}};window.setTimeout(()=>{a.onfinish&&a.onfinish()},d);return a;};
const ce=console.error.bind(console);console.error=(...x)=>{if(window.__errs.length<60)window.__errs.push('C '+x.map(q=>(q&&q.stack||q)+'').join(' ').slice(0,360));ce(...x)};window.addEventListener('error',e=>window.__errs.push('E '+e.message));window.addEventListener('unhandledrejection',e=>window.__errs.push('P '+((e.reason&&e.reason.stack)||e.reason).toString().slice(0,300)));})();'''
BOT=r'''(()=>{const G=()=>window.GAME;const B=window.__bot={on:false,log:[],press:{},skill:true,dodge:true,atk:true};const I=()=>window.INP;
const key=(c,d)=>{const e=new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true});window.dispatchEvent(e)};B.key=key;let held=new Set();const hold=(S)=>{for(const c of held)if(!S.has(c)){key(c,0);}for(const c of S)if(!held.has(c))key(c,1);held=S;};let f=0;
B.ui=()=>{f++;if(f%12===0){const q=s=>document.querySelector(s);const b=q('.summon .ok')||q('.summon .skip')||q('.pickm .card')||q('.pickm [data-p=later]')||q('.dialog .choices .btn')||q('.dialog')||q('.results .btn.gold')||q('.res .btn.gold')||q('[data-res=ok]');if(b&&(!B.noclick)){b.click();}}return false;};
B.tick=()=>{B.ui();const g=G();const W=g.W,H=W.hero;
 if(g.mode!=='tower'||g.busy||g.paused||g.ui.modal||g.ui.dlgOpen){hold(new Set());return;}
 const S=new Set();let tx=null,tz=null;const foes=W.enemies.filter(e=>e.state!=='dying'&&e.state!=='rest'&&e.state!=='spawn');let n=null,nd=1e9;for(const e of foes){const d=Math.hypot(e.x-H.x,e.z-H.z);if(d<nd){nd=d;n=e}}
 let danger=false;for(const e of W.enemies)for(const T of e.teles||[]){const r=(T.shape===1?Math.max(T.w,T.h):T.w)/2;if(Math.hypot(T.x-H.x,T.z-H.z)<r+.3&&T.mat.uniforms.uP.value>.7)danger=true}
 if(n){tx=n.x;tz=n.z;const wantd=(n.d.r||.5)+(H.w.steps[0].shape.r||H.w.steps[0].shape.len||6)*.75;if(nd<wantd){tx=null;if(B.atk&&f%7===0)S.add('KeyJ')}if(B.skill&&f%23===0)S.add(['KeyU','KeyI','KeyO','KeyL'][(f/23|0)%4]);if(B.skill&&f%61===0)S.add('KeyH');}
 else if(g.stairs){tx=g.stairs.x;tz=g.stairs.z-.3}else if(W.room.door&&W.room.door.open){tx=W.room.door.x;tz=W.room.door.z-.6}else{const s=g.spots.find(s=>!s.when||s.when());if(s&&g.run.floor>100){tx=s.x;tz=s.z+1;if(Math.hypot(H.x-s.x,H.z-s.z)<s.r&&f%20===0)S.add('KeyE')}}
 if(danger&&B.dodge&&f%5===0)S.add('Space');
 if(tx!==null){let dx=tx-H.x,dz=tz-H.z;const st=B.st||(B.st={x:0,z:0,c:0,o:0});if(Math.hypot(H.x-st.x,H.z-st.z)<.02)st.c++;else st.c=0;st.x=H.x;st.z=H.z;if(st.c>20){st.o=40;st.s=Math.random()<.5?1:-1;st.c=0}if(st.o>0){st.o--;const t=dx;dx=-dz*st.s;dz=t*st.s}const a=.35*Math.hypot(dx,dz);if(dx>a)S.add('KeyD');if(dx<-a)S.add('KeyA');if(dz>a)S.add('KeyS');if(dz<-a)S.add('KeyW');}
 hold(S);};})();'''
async def open_(p,url='http://localhost:4173/?device=pc&lowgfx',vp=(480,270),virt=True,render=False,init=''):
    import os;url=url.replace('4173',os.environ.get('PORT','4173'))
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--expose-gc','--enable-precise-memory-info'])
    pg=await (await b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch='mobile' in url)).new_page()
    pg.perr=[];pg.on('pageerror',lambda e:pg.perr.append(str(e)[:300]))
    if virt: await pg.add_init_script(VCLK)
    if init: await pg.add_init_script(init)
    await pg.goto(url)
    await pg.wait_for_function("window.GAME&&GAME.mode==='title'&&window.SAVE&&window.ASSETS",timeout=90000)
    if virt:
        if not render: await pg.evaluate("GAME.R.render=()=>{};0")
        await pg.evaluate(BOT)
    return b,pg
START="""async(o)=>{SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};document.querySelector('.title')?.remove();if(o.w){SAVE.d.weapon=o.w;}GAME.enterLobby(true);await __run(2.5);if(o.w)await GAME.W.hero.setWeapon(o.w);GAME.enterTower(o.kind||'tower');await __run(9,()=>{if(__n===undefined)var __n=0;__bot.tick();return GAME.mode==='tower'&&!GAME.busy&&!GAME.paused&&!document.querySelector('.wipe')});GAME.W.test=Object.assign(GAME.W.test||{},{god:!!o.god,atk:o.atk||1});if(o.floor){GAME.run.floor=o.floor;GAME.floor=o.floor;GAME.run.room=o.room||0;let done=false;GAME.ui.wipe(async()=>{await GAME.buildTowerRoom()}).then(()=>done=true);await __run(12,()=>done);}return GAME.mode+' '+GAME.run.floor}"""
