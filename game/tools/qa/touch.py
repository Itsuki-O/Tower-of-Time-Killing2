# 指の操作の試験(本物のタッチの通知を複数本送る)  touch.py [p]
from lib import *
async def main():
  por='p' in sys.argv[1:];vp=(393,852) if por else (852,393)
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile&lowgfx',vp=vp);E=pg.evaluate
    await E("("+START+")({god:true,atk:.001,floor:5})");await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm,.tpanel').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;W.timers=[];W.test.stay=true;GAME.cleared=true;await __run(.5)}")
    c=await pg.context.new_cdp_session(pg);F={}
    await E('''window.__F=new Map();window.__T=(type,id,x,y)=>{let f=__F.get(id);if(type==='touchstart'){f={id,x,y,el:document.elementFromPoint(x,y)};__F.set(id,f)}else if(type==='touchmove'){f.x=x;f.y=y}else __F.delete(id);const mk=q=>new window.__NT({identifier:q.id,target:q.el,clientX:q.x,clientY:q.y});const all=[...__F.values()].map(mk);f.el.dispatchEvent(new TouchEvent(type,{bubbles:true,cancelable:true,touches:all,targetTouches:all.filter(t=>t.target===f.el),changedTouches:[mk(f)]}))};window.__NT=window.Touch;0''')
    async def dn(i,x,y):await E(f"__T('touchstart',{i},{x},{y});0")
    async def mv(i,x,y):await E(f"__T('touchmove',{i},{x},{y});0")
    async def up(i):await E(f"__T('touchend',{i});0")
    R=await E("Object.fromEntries(GAME.ui.touchC.R.map(q=>[q.k,[q.x,q.y,q.r]]))");print({k:[round(x) for x in v] for k,v in R.items()})
    st="(()=>{const H=GAME.W.hero;return {x:+H.x.toFixed(2),z:+H.z.toFixed(2),s:H.state,k:[...INP.btn],st:[+INP.stick.x.toFixed(2),+INP.stick.y.toFixed(2)]}})()"
    ok=[];ck=lambda n,v,i='':(ok.append(v),print('○' if v else '×',n,i))
    run=lambda s:E("__run(%f)"%s);S=lambda:E(st)
    sx,sy=vp[0]*.2,vp[1]*.7;A=R['attack'];D=R['dodge'];K=R['sk1']
    await dn(1,sx,sy);await mv(1,sx+45,sy);a=await S();await run(.3);q=await S();ck('スティックで動く',q['x']>a['x']+1,(a['x'],q['x']))
    await dn(2,A[0],A[1]);q0=await S();ck('触れた瞬間に入力が立つ','attack' in q0['k'],q0['k']);await run(.05);q=await S();ck('動きながら攻撃',q['s']=='atk' and q['st'][0]>.5,q);await up(2);await run(.7)
    await dn(2,D[0],D[1]);await dn(3,K[0],K[1]);await run(.04);q=await S();ck('動きながら回避+技(3本指)',q['s'] in('dodge','free','atk') and 'dodge' in q['k'] and 'sk1' in q['k'],q);cd=await E("GAME.W.skills.cds||GAME.W.skills.cd");await up(2);await up(3);await run(.8);q=await S();ck('指を離したらボタンは全部もどる',q['k']==[],q['k']);await up(1);q=await S();ck('スティックも0に',q['st']==[0,0],q['st']);await run(.5)
    # 連打: 描画の1コマより短い触れ方も
    n0=await E("GAME.ui.touchC.stat.n");hits=0
    await E("window.__an=0;const o=INP.eat.bind(INP);INP.eat=k=>{if(k==='attack')__an++;return o(k)};0")
    for i in range(20):
      await dn(2,A[0]+(i%3-1)*20,A[1]+(i%4-1.5)*18);await up(2);b1=await E("INP.btnPressed.has('attack')");hits+=b1;await run(.06)
    n1=await E("GAME.ui.touchC.stat.n");ck('連打20回を1つも落とさない',n1-n0==20 and hits==20,(n1-n0,hits,await E('__an')));await run(1)
    await dn(2,A[0],A[1]);await mv(2,A[0]-A[2]*2.2,A[1]-A[2]*1.6);await run(.2);q=await S();ck('押したまま指がずれても続く','attack' in q['k'],q);await run(.5);await up(2);await run(.05);q=await E("GAME.W.hero.step");ck('ずれたまま離して溜め攻撃',q==-1,q);await run(1)
    a=await E("GAME.ui.touchC.stat.n");await dn(2,A[0]-A[2]*1.25,A[1]-A[2]*.5);await up(2);ck('ボタンの少し外でも受ける',await E("GAME.ui.touchC.stat.n")==a+1);await run(1)
    G=[(x,y) for x in range(int(vp[0]*.55),vp[0],7) for y in range(int(vp[1]*.35),vp[1],7)];m=await E("(G)=>{const t=GAME.ui.touchC;let bad=0;for(const [x,y] of G){const k=t.pick(x,y);const q=t.R.find(q=>Math.hypot(q.x-x,q.y-y)<q.r*.92);if(q&&k!==q.k)bad++}return bad}",G);ck('ボタンの中を押して隣に化けない',m==0,m)
    # 画面が替わる
    await dn(1,sx,sy);await mv(1,sx+45,sy);await run(.2);await E("GAME.ui.settings({inRun:true})");await run(.4);q=await S();ck('画面を開いたら入力が止まる',q['st']==[0,0] and q['k']==[],q);await E("document.querySelectorAll('.scr [data-x]').forEach(e=>e.click())");await run(.6);a=await S();await mv(1,sx+46,sy);await run(.3);q=await S();ck('閉じたあと、触れたままの指でまた動ける',q['x']!=a['x'] or q['st'][0]>.5,(a,q));await up(1);await run(.2);q=await S();ck('残った入力なし',q['st']==[0,0] and q['k']==[],q)
    await dn(1,sx,sy);await mv(1,sx-45,sy);await dn(2,A[0],A[1]);await run(.1);await E("__T('touchcancel',1);__T('touchcancel',2);0");await run(.1);q=await S();ck('端末に指を取り上げられても残らない',q['st']==[0,0] and q['k']==[],q);await run(.8)
    m=R['menu'];await dn(4,m[0],m[1]);await up(4);await run(.4);ck('メニューが開く',await E("!!document.querySelector('.scr')"));await E("document.querySelectorAll('.scr [data-x]').forEach(e=>e.click())");await run(.5)
    m=R['treeBtn'];await dn(4,m[0],m[1]);await up(4);await run(.5);ck('回路が開く',await E("!!document.querySelector('.cir')"));await E("document.querySelector('.cir .close').click()");await run(.5)
    print(sum(ok),'/',len(ok),await E("__errs.slice(0,4)"),pg.perr[:3]);await b.close()
asyncio.run(main())
