# 選ぶ画面の点検: はみ出し・重なり・切れた文字を測り、写真も撮る。iPhoneの余白(左右59・下21)を再現する
from lib import *
from PIL import Image
V=[('a',852,393,59,21,'mobile'),('b',667,375,0,0,'mobile'),('c',932,430,59,21,'mobile'),('d',740,360,30,0,'mobile'),('e',1280,720,0,0,'pc')]
if len(sys.argv)>1:V=[v for v in V if v[0] in sys.argv[1]]
R="document.querySelectorAll('.scr [data-x],.cir .close').forEach(e=>e.click());await __run(.3);document.querySelectorAll('.scr,.dialog,.results,.pickm,.cir,.summon,.ask2,.dpsov').forEach(e=>e.remove());GAME.stage?.close?.();GAME.ui.modal=false;GAME.paused=false;GAME.treeOpen=false;GAME.ui.dlgOpen=false;GAME.ui.hud.style.visibility='';"
def dl(w,t,c):return "GAME.ui.dialog(%s,%s,%s);await __run(4)"%tuple(json.dumps(x,ensure_ascii=False) for x in(w,t,c))
S=[('ミルラ7択',dl('案内人ミルラ',['何を聞きたい?'],['訓練場へ連れて行って','遊び方','武器のこと','SPと成長','お供','チュートリアル','なんでもない'])),
('測定5択',dl('測定の台',['測り方を選んで。時間制限なしは、もう一度台を調べると終わる。'],['30秒','60秒','時間制限なし','大きな的を倒すまで','やめる'])),
('再開3択',dl('中断した挑戦',['続きから再開する?'],['続きから再開','新しく挑む(中断した分は結果に残る)','やめる'])),
('長文2択',dl('案内人ミルラ',['地下は塔の影。敵は見慣れた姿でも、ずっと強い。最高記録: 地下100層。それでも、地下へ降りてみる?'],['降りる','やめておく'])),
('元英雄',dl('???',['ここは静かでいい。風と、流れる雲だけがある。'],['あなたは?'])),
('チュートリアル',"GAME.askTutorial();await __run(9);document.querySelector('.dialog').click();await __run(4)"),
('確認',"KIT_.confirmBox('星脈を覚え直す','使ったSPをすべて戻して、はじめから選び直す。よろしい?','覚え直す');await __run(.5)"),
('武器',"GAME.chooseWeapon();await __slp(900);await __run(1)"),
('三択',"PICK_.showPick('sword',PICK_.roll('sword'),{onDone(){},onTree(){}});await __run(1.5)"),
('メニュー',"GAME.ui.settings({inRun:true,onPets(){},onDex(){},onHistory(){}});await __run(1)"),
('設定',"GAME.ui.settings();await __run(1)"),
('着せ替え',"GAME.ui.wardrobe('outfit');await __slp(300);await __run(1)"),
('結果',"GAME.W.combat.s.total=48210;GAME.W.combat.s.time=312;GAME.W.combat.s.kills=43;RESULTS.showResults(GAME.W.combat.s,{kind:'tower',reason:'敗北',floor:'第12層',room:'部屋2',label:'塔の挑戦'});await __run(3)"),
('お供',"GACHA_.revealPet('hinoko');await __run(5)")]
CHK='''(m)=>{const out=[];const vis=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;let o=e;while(o){const c=getComputedStyle(o);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<.05)return null;o=o.parentElement}return r};
const root=[...document.querySelectorAll('.dialog,.ask2,.pickm,.scr,.results,.summon,.wsel,.ws,.res')];const B=[];for(const q of root)for(const b of q.querySelectorAll('button,.btn,.card,.txt,.who')){const r=vis(b);if(!r)continue;let s=b.parentElement,sc=false;while(s&&s!==q){const c=getComputedStyle(s);if(/auto|scroll/.test(c.overflowY)&&s.scrollHeight>s.clientHeight+2)sc=true;s=s.parentElement}const t=(b.textContent||'').trim().slice(0,12);
 if(!sc&&(r.left<m.l-1||r.right>innerWidth-m.l+1||r.top<0||r.bottom>innerHeight-m.b+1))out.push('はみ出し '+t+' '+[r.left,r.top,r.right,r.bottom].map(v=>v|0));if(b.matches('.btn')&&b.scrollWidth>b.clientWidth+2)out.push('文字切れ '+t);if(!sc)B.push([b,r,t])}
for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const [a,p,t]=B[i],[b,q,u]=B[j];if(a.contains(b)||b.contains(a))continue;const w=Math.min(p.right,q.right)-Math.max(p.left,q.left),h=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(w>2&&h>2)out.push('重なり '+t+'/'+u+' '+(w|0)+'x'+(h|0))}
const im=document.querySelector('.dialog .bst img'),tx=document.querySelector('.dialog .who');if(im&&tx){const a=im.getBoundingClientRect(),b=tx.getBoundingClientRect();if(a.right>b.left+3)out.push('立ち絵と文字 '+(a.right-b.left|0))}return out}'''
async def main():
  async with async_playwright() as p:
    for k,w,h,sl,sb,d in V:
      b,pg=await open_(p,'http://localhost:4173/?device='+d,vp=(w,h),render=True);E=pg.evaluate;F=[]
      await pg.add_style_tag(content=f':root{{--sl:{max(14,sl)}px!important;--sr:{max(14,sl)}px!important;--sb:{max(10,sb)}px!important}}.tpanel,.tpanel-tab{{display:none!important}}')
      await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
      await E("async()=>{document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;SAVE.d.seenIntro=true;SAVE.d.tut={done:['x'],fin:true};GAME.enterLobby(true);await __run(4);__auto=false}")
      for i,(n,js) in enumerate(S):
        try:await E("async()=>{%s;%s;GAME.R.render=__rnd;__step(16);__step(16);GAME.R.render=()=>{}}"%(R,js))
        except Exception as e:print(n,str(e)[:150]);continue
        await __import__('asyncio').sleep(.7);f=f'/tmp/qa/sel_{k}{i}.png';await pg.screenshot(path=f);F.append(f)
        r=await E(CHK,dict(l=sl,b=sb));print(k,n,'OK' if not r else r[:6])
      print(k,await E("__errs.slice(0,3)"));await b.close()
      W=820;H=round(W*h/w);o=Image.new('RGB',(W*2,H*-(-len(F)//2)))
      for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((W,H),1),(i%2*W,i//2*H))
      o.save(f'/tmp/qa/sel_{k}.png')
asyncio.run(main())
