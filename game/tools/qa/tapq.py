# 画面タップで調べる / 「避けろ」の表示 / 描画の細かさ
from lib import *
from PIL import Image
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(852,393),render=True);E=pg.evaluate;c=await pg.context.new_cdp_session(pg)
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0")
    async def ev(t,pts):await c.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':pts})
    async def tap(x,y,dx=0,hold=.05):
      await ev('touchStart',[{'x':x,'y':y,'id':1}]);await E("__run(%f)"%hold)
      if dx:await ev('touchMove',[{'x':x+dx,'y':y,'id':1}]);await E("__run(.05)")
      await ev('touchEnd',[]);await E("__run(.12)")
    await E("async()=>{document.querySelector('.title')?.remove();SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};GAME.enterLobby(true);await __run(3);__auto=false}")
    async def setup(foe=0):
      await E("async(f)=>{const G=GAME;window.__act=0;G.spots.length=0;G.W.hero.x=0;G.W.hero.z=3;G.spots.push({x:0,z:3,r:3,label:'調べる',act:()=>{window.__act++}});G.W.hero.state='free';await __run(.2)}",foe)
    for nm,x,y,dx,h in(('右の何もない所',500,200,0,.05),('左の何もない所',200,250,0,.05),('左で動かす',200,250,60,.05),('長押し',500,200,0,.6),('上の空き',430,120,0,.05)):
      await setup();r0=await E("!!GAME.ui.promptEl");await tap(x,y,dx,h);print(nm,r0,'調べた回数',await E("__act"),'攻撃',await E("GAME.W.hero.state"))
    # 避けろ
    await b.close()
    F=[]
    for vp in((852,393),(667,375),(1280,720)):
      b,pg=await open_(p,'http://localhost:4173/?device='+('mobile' if vp[1]<500 else 'pc'),vp=vp,render=True);E=pg.evaluate
      await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};window.__noIntro=1;0");await E("("+START+")({god:true,atk:.01,floor:20,room:9})")
      await E("async()=>{__auto=false;await __run(5,()=>{document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;return false});const e=GAME.W.enemies.find(e=>e.boss);if(e&&e.state!=='rest'){e.hp=e.max*.6}await __run(1)}")
      for w in(.6,3.):
        await E("async(w)=>{await __run(w);document.querySelectorAll('.tpanel').forEach(e=>e.style.display='none');GAME.R.render=__rnd;__step(16);__step(16);GAME.R.render=()=>{}}",w);f=f'/tmp/qa/ban_{vp[0]}_{w}.png';await pg.screenshot(path=f);F.append(f)
      print(vp,await E("[document.querySelector('.dtban')?.className,GAME.W.enemies.map(e=>e.d.name+e.state)+'',(()=>{const q=s=>{const r=document.querySelector(s)?.getBoundingClientRect();return r&&[r.left|0,r.top|0,r.right|0,r.bottom|0]};return [q('.dtban'),q('.hud .boss'),q('.hud .me')]})(),__errs.slice(0,3)]"));await b.close()
    o=Image.new('RGB',(1704,1300))
    for i,f in enumerate(F):im=Image.open(f).convert('RGB');im=im.resize((852,int(852*im.height/im.width)));o.paste(im,(i%2*852,[0,395,840][i//2]))
    o.save('/tmp/qa/ban.png')
    # 描画の細かさ(3倍画面の端末)
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for dpr in(2,3):
      pg=await (await b.new_context(viewport={'width':852,'height':393},device_scale_factor=dpr,has_touch=True)).new_page();await pg.goto('http://localhost:%s/?device=mobile'%__import__('os').environ.get('PORT','4173'));await pg.wait_for_function("window.GAME&&GAME.mode==='title'",timeout=90000)
      for q in('auto','high','low'):
        r=await pg.evaluate("q=>{SAVE.d.settings.quality=q;const R=GAME.R;R.auto=false;const pr=q==='low'?.6:q==='high'?Math.min(2.5,devicePixelRatio):R.prMax;R.setPR(pr);return [q,R.comp.renderTarget1.width,R.comp.renderTarget1.height,R.r.domElement.width]}",q);print('dpr',dpr,r)
    await b.close()
asyncio.run(main())
