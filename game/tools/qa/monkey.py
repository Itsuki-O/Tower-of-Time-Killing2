# めちゃくちゃ操作の試験: 画面を重ねて開く・連打・切りかわり中の操作。区切りごとに「全部閉じて、また歩けるか」を確かめる
# monkey.py 場面(lobby|train|tower|roof) 種 回数 [mobile]
from lib import *
import os
JS=r"""async([seed,N,scene])=>{let s=seed;const S0=GAME.ui.settings;GAME.ui.settings=function(o){return S0.call(this,o&&o.onTitle?{...o,onTitle:()=>{}}:o)};const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};const G=GAME;const log=[],bad=[];const OV='.scr:not(.out),.dialog:not(.out),.cir,.ask2,.pickm,.results,.summon,.wsel,.tutd,.asc,.wipe,.slidew,.oc,.sheetv,.intro,.bossintro,.loov,.cask';
const ev=(c,d)=>(document.activeElement&&document.activeElement.isConnected?document.activeElement:document.body).dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true,cancelable:true}));const key=async(c,h=.04)=>{ev(c,1);await __run(h);ev(c,0)};const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden'};
const NG=/タイトル|題名|題字|消す|消去|初期|読みこ|書き出|コピー|保存データ|テスト|オープニング|映像|見なおす|録/;
const btns=()=>[...document.querySelectorAll('button,.mso,.nd,[data-a],[data-w],.card')].filter(e=>vis(e)&&!e.closest('.tpanel,.tpanel-tab')&&!NG.test(e.textContent||'')&&!e.disabled);
const top=e=>{const r=e.getBoundingClientRect();const t=document.elementFromPoint(Math.min(innerWidth-2,Math.max(1,r.left+r.width/2)),Math.min(innerHeight-2,Math.max(1,r.top+r.height/2)));return t&&(e===t||e.contains(t)||t.contains(e))};
const state=()=>[G.mode,G.run.floor+'/'+G.run.room,G.busy?'busy':'',G.paused?'paused':'',G.ui.modal?'modal':'',G.ui.dlgOpen?'dlg':'',[...document.querySelectorAll(OV)].map(e=>e.className).join('|')].join(' ');
const K=['Escape','Escape','Tab','KeyE','KeyE','KeyJ','Space','KeyH','KeyU','KeyI','Digit1','Enter','KeyM','ArrowRight','ArrowDown'];
let maxOv=0,uniq=new Set();
for(let n=0;n<N;n++){const seq=[];const m=4+Math.floor(rnd()*14);
 for(let i=0;i<m;i++){const r=rnd();let a='';if(r<.5){const k=K[Math.floor(rnd()*K.length)];a=k;if(rnd()<.35){/*同時押し*/const k2=K[Math.floor(rnd()*K.length)];a+='+'+k2;ev(k,1);ev(k2,1);await __run(.03);ev(k,0);ev(k2,0)}else await key(k)}
  else if(r<.86){const L=btns().filter(top);if(L.length){const e=L[Math.floor(rnd()*L.length)];a='['+(e.textContent||e.className).trim().slice(0,14)+']';try{e.click();if(rnd()<.3)e.click()}catch(x){a+='!'+x}}}
  else{const c=['KeyW','KeyA','KeyS','KeyD'][Math.floor(rnd()*4)];a='歩'+c;await key(c,.5+rnd())}
  seq.push(a);await __run(rnd()<.4?.02:rnd()*.7);if(i%3==0)await __slp(3);const o=[...document.querySelectorAll('.scr:not(.out),.dialog,.cir,.pickm,.results,.ask2')];if(o.length>maxOv)maxOv=o.length;if(o.length>1)uniq.add(o.map(e=>e.className.split(' ').slice(0,3).join('.')).join(' + '))}
 // 全部閉じる
 let ok=false;for(let q=0;q<60&&!ok;q++){const o=[...document.querySelectorAll(OV)].filter(vis);if(!o.length&&!G.busy&&!G.paused&&!G.ui.modal&&!G.ui.dlgOpen&&G.mode!=='title'){ok=true;break}
  const x=document.querySelector('.ask2 [data-n],.tutd [data-a=close]');if(x)x.click();else if(document.querySelector('.pickm:not(.out)'))document.querySelector('.pickm [data-p=later]')?.click();else if(document.querySelector('.results'))document.querySelector('.results .rfoot button')?.click();else if(document.querySelector('.dialog')){const c=document.querySelectorAll('.dialog .choices button,.dialog .btn');c.length?c[c.length-1].click():document.querySelector('.dialog').click()}else await key('Escape');await __slp(170);await __run(.6)}
 let mv=0;if(ok){for(const c of ['KeyD','KeyA','KeyW','KeyS']){const x=G.W.hero.x,z=G.W.hero.z;await key(c,.35);mv=Math.max(mv,Math.hypot(G.W.hero.x-x,G.W.hero.z-z));if(mv>.4)break}}
 if(!ok||(mv<.15&&!['hurt','dead','atk','dodge'].includes(G.W.hero.state)&&G.mode!=='title'&&!G.busy&&!G.ui.modal&&!G.paused)){/*もう一度だけ待つ*/await __run(3);await __slp(300);let m2=0;for(const c of ['KeyD','KeyA','KeyW','KeyS']){const x=G.W.hero.x,z=G.W.hero.z;await key(c,.5);m2=Math.max(m2,Math.hypot(G.W.hero.x-x,G.W.hero.z-z))}if(m2<.15){bad.push([n,ok?'歩けない':'閉じきれない',state(),G.W.hero.state,G.W.hero.lock,seq.join(' ')]);if(bad.length>3)break;
   document.querySelectorAll(OV).forEach(e=>e.remove());G.paused=false;G.ui.modal=false;G.ui.dlgOpen=false;G.busy=false}}
 if(__errs.length>12)break;
 if(scene!=='lobby'&&G.mode==='lobby'){log.push('拠点へ戻った@'+n);if(scene==='tower'){G.enterTower('tower');await __run(8);await __slp(300)}else{G.enterTraining();await __run(3)}}
 if(scene==='tower'&&G.W.hero.hp<G.W.hero.maxHp*.5)G.W.hero.hp=G.W.hero.maxHp;
}
return {maxOv,uniq:[...uniq].slice(0,40),bad,end:state(),errs:__errs.slice(0,8),log:log.slice(0,6)}}"""
async def main():
  sc,seed,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);dv='mobile' if 'mobile' in sys.argv else 'pc'
  async with async_playwright() as p:
    b,pg=await open_(p,f'http://localhost:4173/?device={dv}&lowgfx',vp=(844,390));E=pg.evaluate;nav=[];pg.on('framenavigated',lambda f:nav.append(f.url[-40:]))
    await E("__auto=false;0")
    if sc in('tower','roof'):print(await E(START,dict(floor=101 if sc=='roof' else 12,room=0,god=False,atk=1)))
    else:await E("async(t)=>{SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};SAVE.d.hasKey=true;SAVE.d.petsMet=['pyon','mofu'];document.querySelector('.title')?.remove();GAME.enterLobby(true);await __run(3);if(t){GAME.enterTraining();await __run(3)}}",sc=='train')
    try:
      r=await E(JS,[seed,N,sc]);print('重なった最大',r['maxOv']);[print('  重なり:',x) for x in r['uniq']];[print('NG',x) for x in r['bad']];print('終わり',r['end'],r['log']);[print('エラー',x) for x in r['errs']]
    except Exception as e:print('中断',str(e)[:300],nav[-3:])
    print(pg.perr[:5]);await b.close()
asyncio.run(main())
