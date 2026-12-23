# 全敵: 1体ずつ出して各動きを再生し、絵の抜け・エラーを調べる / 倒す
import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await (await b.new_context(viewport={'width':640,'height':360})).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('response',lambda r:r.status>=400 and 'localhost' in r.url and errs.append(r.url))
    await pg.goto('http://localhost:4173/?device=pc&lowgfx');await pg.wait_for_timeout(8000)
    await pg.evaluate("SAVE.d.seenIntro=true;SAVE.d.tut={done:true};document.querySelector('.title')?.remove();GAME.enterLobby(true);0");await pg.wait_for_timeout(3000)
    await pg.evaluate("GAME.ui.dialog=async()=>0;GAME.enterTower();0");await pg.wait_for_timeout(1500);await pg.evaluate("document.querySelector('.summon .skip')?.click();0");await pg.wait_for_selector('.summon .ok',timeout=30000);await pg.evaluate("document.querySelector('.summon .ok').click();0");await pg.wait_for_timeout(3000)
    await pg.evaluate("document.querySelector('.pickm .bts button')?.click();GAME.W.test=Object.assign(GAME.W.test||{},{god:true});GAME.cleared=true;GAME.waveLeft=99;0")
    r=await pg.evaluate("""async()=>{const R=ASSETS.roster.enemies,by={};for(const e of Object.values(R))by[e.sheet]??=e;const W=GAME.W,out={n:0,bad:[],loaded:0,px:0};
      for(const s in by){const e=by[s];if(s[0]==='@'&&s!=='@exhero')continue;const k=s==='@exhero'?'exhero':s;await ASSETS.sheet(k);const S=ASSETS.sheets[k];if(!S){out.bad.push('nosheet '+k);continue;}out.loaded++;out.px+=S.img.width*S.img.height;
        const cv=document.createElement('canvas');cv.width=S.img.width;cv.height=S.img.height;const g=cv.getContext('2d');g.drawImage(S.img,0,0);const cw=Math.round(S.cw*S.d),ch=Math.round(S.ch*S.d);if(cw*S.cols!==S.img.width||ch*S.rows!==S.img.height)out.bad.push('size '+k);
        const F=new Set(Object.values(S.anims).flat().map(a=>a[0]));for(const f of F){const d=g.getImageData(f%S.cols*cw,Math.floor(f/S.cols)*ch,cw,ch).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i])n++;if(n<20)out.bad.push('empty '+k+' '+f);}
        for(const a of['idle','walk','wind','atk','rec','stun','die'])if(!S.anims[a])out.bad.push('anim '+k+' '+a);out.n++;}
      return out;}""");print(r)
    ids=await pg.evaluate("Object.values(ASSETS.roster.enemies).reduce((m,e)=>{m[e.sheet]??=e.id;return m;},{})");n=0;left=[]
    ks=[v for k,v in ids.items() if k[0]!='@']
    for i in range(0,len(ks),6):
      await pg.evaluate("(l)=>{for(const id of l)GAME.testSpawn(id,(Math.random()-.5)*14);}",ks[i:i+6]);await pg.wait_for_timeout(900)
      await pg.evaluate("GAME.W.enemies.forEach(e=>{if(e.state==='spawn')e.state='chase';e.hurt?0:0;e.a.play('atk',false,true);});0");await pg.wait_for_timeout(250)
      c=await pg.evaluate("(()=>{const n=GAME.W.enemies.length;GAME.W.enemies.forEach(e=>{e.hp=0;e.die();});return n;})()");n+=c;await pg.wait_for_timeout(250)
      await pg.evaluate("GAME.cleared=true;GAME.waveLeft=99;for(const e of [...GAME.W.enemies])if(e.boss){e.dispose();}GAME.W.enemies=GAME.W.enemies.filter(e=>!e.boss);document.querySelectorAll('.pickm .bts button,.petsel').forEach(b=>b.click?.());0")
    print('spawned+killed',n,'errors',errs[:6]);await b.close()
asyncio.run(main())
