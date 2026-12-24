# 強化ツリーの点検: 名前や星が下で切れないか、まとめて取るが動くか
from lib import *
from PIL import Image
V=[('a',852,393,59,21,'mobile'),('b',667,375,0,0,'mobile'),('c',932,430,59,21,'mobile'),('d',740,340,30,0,'mobile'),('e',1280,720,0,0,'pc'),('f',1024,768,0,20,'mobile')]
if len(sys.argv)>1:V=[v for v in V if v[0] in sys.argv[1]]
CHK='''(m)=>{const out=[];const c=document.querySelector('.croad').getBoundingClientRect();let mx=0,mn=1e9;document.querySelectorAll('.nd').forEach(n=>{for(const e of [n.querySelector('i'),n.querySelector('span')]){const r=e.getBoundingClientRect();mx=Math.max(mx,r.bottom);mn=Math.min(mn,r.top)}});if(mx>c.bottom+1)out.push('下切れ '+(mx-c.bottom|0));if(mn<c.top-1)out.push('上切れ '+(c.top-mn|0));if(mx>innerHeight-m+1)out.push('画面下 '+(mx-innerHeight+m|0));
const N=[...document.querySelectorAll('.nd')].map(n=>[n.querySelector('i').getBoundingClientRect(),n.querySelector('span').getBoundingClientRect(),n.textContent]);for(const a of N)for(const b of N)if(a!==b){const p=a[1],q=b[0];const w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w>6&&h>6)out.push('名前と星 '+a[2]+'/'+b[2]+' '+(h|0))}
document.querySelectorAll('.ctop .btn,.ctop .x,.cask .btn,.cact .btn').forEach(b=>{const r=b.getBoundingClientRect();if(r.width&&(r.right>innerWidth||r.bottom>innerHeight||r.left<0||r.top<0||b.scrollWidth>b.clientWidth+2))out.push('ボタン '+b.textContent)});
const cl=document.querySelector('.clan'),l=cl.lastElementChild.getBoundingClientRect();if(l.bottom>innerHeight-m+1&&cl.scrollHeight<=cl.clientHeight+1)out.push('道の一覧');return [document.querySelector('.croad').clientHeight,cl.scrollHeight-cl.clientHeight,...out.slice(0,5)]}'''
async def main():
  async with async_playwright() as p:
    for k,w,h,sl,sb,d in V:
      b,pg=await open_(p,'http://localhost:4173/?device='+d,vp=(w,h),render=True);E=pg.evaluate;F=[]
      await pg.add_style_tag(content=f':root{{--sl:{max(14,sl)}px!important;--sr:{max(14,sl)}px!important;--sb:{max(10,sb)}px!important}}.tpanel,.tpanel-tab{{display:none!important}}')
      await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
      await E("async()=>{document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};GAME.enterLobby(true);await __run(4);__auto=false;BUILD.newRun();BUILD.addC(30);BUILD.addW(GAME.W.hero.w.id,60);GAME.openTreeMenu()}")
      await __import__('asyncio').sleep(1)
      if not await E("!!document.querySelector('.cir')"):print('開かない',await E("Object.getOwnPropertyNames(Object.getPrototypeOf(GAME)).filter(x=>/tree|build|circ/i.test(x))"));return
      async def shot(n):
        await E("async()=>{GAME.R.render=__rnd;__step(16);__step(16);GAME.R.render=()=>{}}");await __import__('asyncio').sleep(.5);f=f'/tmp/qa/tr_{k}{n}.png';await pg.screenshot(path=f);F.append(f)
      for m in('c','w'):
        await E(f"document.querySelector('[data-m={m}]').click()");await __import__('asyncio').sleep(.7);n=await E("document.querySelectorAll('.clan button').length")
        for i in range(n):
          await E(f"document.querySelectorAll('.clan button')[{i}].click()");await __import__('asyncio').sleep(.45);r=await E(CHK,sb);print(k,m,i,r)
          if i in(0,3):await shot(m+str(i))
      await E("document.querySelectorAll('.clan button')[1].click()");await __import__('asyncio').sleep(.5)
      # いちばん奥の、前提がまだの星を選ぶ → 一括
      await E("[...document.querySelectorAll('.nd.lk')].slice(-1)[0].click()");await __import__('asyncio').sleep(.6);print(k,'奥',await E("document.querySelector('.cact').textContent"),await E(CHK,sb));await shot('chain')
      q=await E("(()=>{const f=+document.querySelector('.cpt b').textContent,b=document.querySelector('[data-a=chain]');if(!b||b.disabled)return 'なし';b.click();return [f,+document.querySelector('.cpt b').textContent,document.querySelectorAll('.nd.own').length]})()");print(k,'一括',q)
      await E("document.querySelector('.cx')?.click();document.querySelector('.blk').click()");await __import__('asyncio').sleep(.4);await shot('blk');print(k,await E(CHK,sb),await E("document.querySelector('.blkr').textContent"))
      print(k,'すべて',await E("(()=>{const f=+document.querySelector('.cpt b').textContent;document.querySelector('[data-b=a]').click();return [f,+document.querySelector('.cpt b').textContent,BUILD.used(GAME.W.hero.w.id),BUILD.wearn(GAME.W.hero.w.id)]})()"));await __import__('asyncio').sleep(.6);await shot('aft')
      print(k,await E("__errs.slice(0,3)"));await b.close()
      W=820;H=round(W*h/w);o=Image.new('RGB',(W*2,H*-(-len(F)//2)))
      for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),1),(i%2*W,i//2*H))
      o.save(f'/tmp/qa/tr_{k}.png')
asyncio.run(main())
