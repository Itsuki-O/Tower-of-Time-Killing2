from lib import *
import urllib.request,re
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page();await pg.goto('http://localhost:4173/');c=await pg.context.new_cdp_session(pg)
    r=await c.send('Page.getAppManifest');print('manifest errors',r['errors'],r['url']);print(await pg.evaluate("Promise.all([...document.querySelectorAll('link[rel*=icon],link[rel=manifest]')].map(async l=>{const q=await fetch(l.href);return [l.rel,l.sizes+'',q.status,q.headers.get('content-type')]}))"));
    print(await pg.evaluate("(async()=>{const m=await (await fetch(document.querySelector('link[rel=manifest]').href)).json();return Promise.all(m.icons.map(i=>new Promise(r=>{const g=new Image();g.onload=()=>r(i.sizes===g.width+'x'+g.height);g.onerror=()=>r('NG '+i.src);g.src=i.src})))})()"));print((await c.send('Page.getInstallabilityErrors')));await b.close()
asyncio.run(main())
