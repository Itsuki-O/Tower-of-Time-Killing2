import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']);er=[]
    for i,(w,h) in enumerate(((390,844),(844,390))):
      pg=await b.new_page(viewport=dict(width=w,height=h));pg.on('pageerror',lambda e:er.append(str(e)));await pg.goto('http://localhost:4173/music.html');n=await pg.locator('li button').count()
      if i==0:
        bad=[]
        for k in range(n):
          r=await pg.evaluate("async k=>{go(k);for(let i=0;i<60&&!(au.currentTime>.15);i++)await new Promise(r=>setTimeout(r,100));return [L[k].f,au.currentTime,au.duration,L[k].sec]}",k)
          if not r[1] or abs(r[2]-r[3])>1:bad.append(r)
        print('曲数',n,'鳴らない・長さ違い',bad);await pg.evaluate("go(0);au.addEventListener('loadedmetadata',()=>{au.currentTime=au.duration-.4},{once:true})");await asyncio.sleep(2.5);print('終わると次へ',await pg.evaluate("[k,au.paused,$('#pp').textContent]"))
      await pg.evaluate("go(5)");await asyncio.sleep(1);print('横はみ出し',await pg.evaluate("document.documentElement.scrollWidth-innerWidth"),await pg.locator('#sum').inner_text());await pg.screenshot(path=f'/tmp/qa/mus{i}.png')
    print(er);await b.close()
asyncio.run(main())
