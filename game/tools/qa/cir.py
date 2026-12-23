# 星脈の回路: 全武器の全ノードを選んで実演し、習得・切替・閉じるを確かめる
from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:12})")
    await E("async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.cleared=true;SAVE.d.weapons=%s;BUILD.addC(99999);for(const w of SAVE.d.weapons)BUILD.addW(w,99999)}"%json.dumps(sys.argv[1].split(',')))
    before=await E("JSON.stringify([SAVE.d.kills,GAME.W.hero.w.id,GAME.R.scene.children.length])")
    r=await E("""async(ws)=>{const out=[];const T0=__errs.length;GAME.openStar();await __slp(900);await __run(.5);const S=GAME.stage,cv=document.querySelector('.cir canvas');const c0=S.scene.children.length;let n=0,noCmp=[];
     const key=c=>dispatchEvent(new KeyboardEvent('keydown',{code:c,bubbles:true}));
     // 共通: 全部を順に習得
     const clickAll=async(mode)=>{};
     for(const w of ws){document.querySelector('[data-m=w]').click();document.querySelector(`.cir [data-w=${w}]`)?.click();await __slp(500);await __run(.3);if(S.wid!==w||S.W.hero.w.id!==w)out.push('武器が変わらない '+w);
       const L=BUILD.lib(w);for(const s of L.skills.slice(0,25)){const e0=__errs.length;S.skill(BUILD.skill(w,s.id).t,s.n);await __run(1.2);const moved=S.act;await __run(2.6);if(S.act)out.push('実演が終わらない '+w+s.n);if(__errs.length>e0)out.push(w+s.n+__errs[e0]);n++}
       for(const o of L.ougi){const e0=__errs.length;S.ougi(o.name||o.n,0xffd27a,o.elem);await __run(5);if(S.act)out.push('奥義の実演が終わらない '+w+o.n);if(__errs.length>e0)out.push(w+(o.name||o.n)+__errs[e0]);n++}
       S.attack();await __run(2.2);S.dodge();await __run(2);if(Math.hypot(S.W.hero.x,S.W.hero.z)>.01)out.push('中央に戻らない '+w)}
     const c1=S.scene.children.length;document.querySelector('.cir .close').click();await __run(.3);const okc=!document.querySelector('.cir')&&!GAME.treeOpen&&!GAME.R.alt;
     for(let i=0;i<12;i++){GAME.openStar();await __run(.2);document.querySelector('.cir .close').click();await __run(.1)}
     return {n,out:out.slice(0,12),c0,c1,okc,c2:GAME.stage.scene.children.length,errs:__errs.slice(T0,T0+4)}}""",sys.argv[1].split(','))
    print(r);print(before,await E("JSON.stringify([SAVE.d.kills,GAME.W.hero.w.id,GAME.R.scene.children.length])"))
    # ノードをキー操作で巡り、Enterで習得
    r=await E("""async()=>{GAME.openStar();await __slp(300);await __run(.3);const K=c=>dispatchEvent(new KeyboardEvent('keydown',{code:c,bubbles:true}));let bought=0,cmp=0,seen=new Set();const n0=BUILD.cnodes().length;const D=['ArrowRight','ArrowRight','ArrowDown','ArrowLeft','ArrowUp','ArrowRight','ArrowDown','ArrowDown','ArrowLeft','ArrowLeft'];for(let i=0;i<500;i++){K(D[(i*7+(i/10|0))%D.length]);await __run(.02);const h=document.querySelector('.cside h3')?.textContent;if(h&&!seen.has(h)){seen.add(h);if(document.querySelector('.ccmp .up,.ccmp .dn'))cmp++}K('Enter');}const n1=BUILD.cnodes().length;K('Escape');await __run(.5);K('Escape');await __run(.2);return {seen:seen.size,cmp,learned:n1-n0,closed:!document.querySelector('.cir'),errs:__errs.slice(-3)}}""")
    print(r,pg.perr[:3]);await b.close()
asyncio.run(main())
