# 技の見え方: 武器ごとに、通常3段・溜め・装備4技・奥義を順に撮って並べる
from lib import *
from PIL import Image,ImageDraw,ImageFont
import io,subprocess
F=ImageFont.truetype(subprocess.run(['fc-match','-f','%{file}','sans:lang=ja'],capture_output=True,text=True).stdout,15)
async def main():
  out=sys.argv[1];ws=sys.argv[2].split(',');mode=sys.argv[3] if len(sys.argv)>3 else 'sk';fl=int(sys.argv[4]) if len(sys.argv)>4 else 5
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(1280,720),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0");await E("("+START+")({god:true,atk:1,floor:%d})"%fl)
    await E("""async()=>{__auto=false;GAME.maybePick=()=>{};document.querySelectorAll('.pickm').forEach(e=>e.remove());GAME.paused=false;const W=GAME.W;W.test.stay=true;W.test.atk=.0001;W.timers=[];for(const e of [...W.enemies])e.dispose();W.enemies.length=0;GAME.cleared=true;GAME.waveLeft=99;GAME.party.spawn([]);document.querySelectorAll('.hud,.tpanel,.banner,.toast').forEach(e=>e.style.display='none');const st=document.createElement('style');st.textContent='.dmg,.toast,.banner,.achT,.skname,.dtban{display:none!important}';document.head.appendChild(st);const Es=Object.values(ASSETS.roster.enemies).filter(e=>!e.boss&&!e.basement&&e.floor<9).slice(4,9);for(const m of Es){await ASSETS.sheet(m.sheet);GAME.testSpawn(m.id,0)}for(let i=0;i<40&&W.enemies.length<5;i++)await __slp(50);await __run(2);W.test.frz=true;const P=[[0,-3],[-2.4,-3.6],[2.4,-3.6],[-4.2,-1.6],[4.2,-1.6]];W.enemies.forEach((e,i)=>{[e.x,e.z]=P[i];e.state='chase';e.a.mat.uniforms.uEmerge.value=1;e.a.place(e.x,0,e.z,false)})}""")
    rows=[]
    for w in ws:
      names=await E("""async(w)=>{const H=GAME.W.hero;await H.setWeapon(w);BUILD.addW(w,99999);BUILD.addC(99999);for(let k=0;k<6;k++)for(const n of BUILD.tree(w).nodes)BUILD.learn(w,n.id);H.refresh();const lib=BUILD.lib(w);window.__SK=lib.skills;window.__OU=lib.ougi;return [H.w.name,lib.skills.map(s=>s.n),lib.ougi.map(o=>o.name)]}""",w)
      acts=[]
      if mode=='nm': acts=[('1段',"H.startStep(0)",[.12,.2]),('2段',"H.startStep(1)",[.12,.2]),('3段',"H.startStep(2)",[.16,.28]),('溜め',"H.startStep(-1)",[.2,.36])]
      elif mode=='ou': acts=[(n,"{const o=__OU[%d];const B0=BUILD.ougi;BUILD.ougi=()=>({...o,k:'ougi'});W.skills.gauge=100;W.skills.ougiT=0;W.skills.ougi();BUILD.ougi=B0}"%i,[1.6,2.1,2.7,3.3]) for i,n in enumerate(names[2][:5])]
      else: acts=[(n,"{const s=__SK[%d];W.skills.cds=[0,0,0,0];H.skillPose(s.t.m,.42);W.skills.run(s.t,{src:'skill',name:s.n})}"%i,[.14,.42]) for i,n in enumerate(names[1][int(sys.argv[6]) if len(sys.argv)>6 else 0:][:int(sys.argv[5]) if len(sys.argv)>5 else 8],int(sys.argv[6]) if len(sys.argv)>6 else 0)]
      for n,js,ts in acts:
        ims=[]
        await E("async()=>{const W=GAME.W,H=W.hero;W.skills.clear();GAME.fx.clearAll();W.timers=[];[[0,-3],[-2.4,-3.6],[2.4,-3.6],[-4.2,-1.6],[4.2,-1.6]].forEach((p,i)=>{const e=W.enemies[i];if(e){[e.x,e.z]=p;e.vx=e.vz=0;e.kx=e.kz=0;e.a.place(e.x,0,e.z,false)}});H.state='free';H.x=0;H.z=1;H.fx=0;H.fz=-1;H.dir='b';H.inv=0;W.hazards.forEach(h=>h.life=0);await __run(.3);%s}"%js);t0=0
        for t in ts:
          await E("async(d)=>{await __run(d);GAME.W.enemies.forEach(e=>e.a.mat.uniforms.uFlash.value=0);GAME.R.render=__rnd;__step(1000/60);__rnd.call(GAME.R);await __slp(30);GAME.R.render=()=>{}}",t-t0);t0=t;im=Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').crop((400,190,880,530) if mode!='ou' else (260,70,1020,610));ims.append(im)
        rows.append((names[0]+'「'+n+'」',ims))
    print(await E("__errs.slice(0,3)"),pg.perr[:3],len(rows));await b.close()
  k=len(rows[0][1]);per=2 if mode=='ou' else max(1,6//k);sw,sh=(245,174) if mode=='ou' else (330,234);W=per*k*sw;H=-(-len(rows)//per)*(sh+2);o=Image.new('RGB',(W,H));d=ImageDraw.Draw(o)
  for i,(n,ims) in enumerate(rows):
    x=(i%per)*k*sw;y=(i//per)*(sh+2)
    for j,im in enumerate(ims):o.paste(im.resize((sw,sh),Image.LANCZOS),(x+j*sw,y))
    d.rectangle((x,y,x+d.textlength(n,font=F)+6,y+19),fill=(0,0,0));d.text((x+3,y+1),n,font=F,fill=(255,240,160))
  o.save(f'/tmp/qa/{out}.png')
asyncio.run(main())
