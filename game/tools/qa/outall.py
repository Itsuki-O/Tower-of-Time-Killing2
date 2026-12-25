from lib import *
from PIL import Image
import io
OF=['base','knight','mage','kimono','coat','noble']
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(640,360),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:5,w:'sword'})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm,.tpanel,.hud,.tpanel-tab,.banner').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;GAME.party.spawn([]);await __run(.3)}")
    WS=await E("(window.WEAPONS_||[]).map?.(w=>w.id||w)");WS=WS if WS else 'sword dagger spear bow gadget hammer staff brush axe fan scythe whip tome kusari harp umbrella fist boomerang gunlance shield hero'.split()
    if len(sys.argv)>1:WS=sys.argv[1].split(',')
    print(len(WS),WS);base={};o=Image.new('RGB',(len(OF)*3*110,len(WS)*110))
    for i,of in enumerate(OF):
      for j,w in enumerate(WS):
        r=await E("""async([o,w])=>{SAVE.d.outfit=o;const H=GAME.W.hero;await H.reloadOutfit();await H.setWeapon(w);await __run(.2);H.x=0;H.z=0;const A=H.a.anims,R=H.a.sheet.rects;const K=Object.keys(A).filter(k=>k.startsWith(w+'|'));const bad=K.filter(k=>!A[k].length||A[k].some(([c])=>!R[c]));return [H.w.id,K,bad]}""",[of,w])
        if r[0]!=w:print('NG 武器が替わらない',of,w,r[0])
        if r[2]:print('NG 絵なし',of,w,r[2][:6])
        if i==0:base[w]=set(r[1]);print(w,len(r[1]),end=' ')
        elif base[w]-set(r[1]):print('NG 動き不足',of,w,sorted(base[w]-set(r[1]))[:8])
        for k,(js,t) in enumerate((("0",.1),("GAME.W.hero.startStep(0)",.13),("await __run(.8);GAME.W.hero.startStep(-1)",.2))):
          await E("async()=>{%s;await __run(%f);const H=GAME.W.hero;GAME.R.focus={x:H.x,z:H.z-1.2,zoom:.3,k:1,tk:1};__step(1);GAME.R.render=__rnd;__step(1000/60);GAME.R.render=()=>{}}"%(js,t));im=Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=90))).convert('RGB').crop((205,60,435,290)).resize((110,110),1);o.paste(im,((i*3+k)*110,j*110))
        await E("__run(.8)")
    o.save('/tmp/qa/shots/outall.jpg',quality=90);print(await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
asyncio.run(main())
