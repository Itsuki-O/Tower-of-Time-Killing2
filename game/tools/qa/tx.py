from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(320,180),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;window.__rnd=GAME.R.render;GAME.R.render=()=>{};0")
    await E("""()=>{const gl=GAME.R.r.getContext();const L=window.__live=new Map();const c=gl.createTexture.bind(gl),d=gl.deleteTexture.bind(gl);gl.createTexture=()=>{const t=c();L.set(t,{s:'',f:GAME.run?.floor});return t};gl.deleteTexture=t=>{L.delete(t);d(t)};let bound=null;const bt=gl.bindTexture.bind(gl);gl.bindTexture=(a,t)=>{bound=t;bt(a,t)};for(const fn of ['texImage2D','texStorage2D','texSubImage2D']){const o=gl[fn].bind(gl);gl[fn]=(...a)=>{const q=L.get(bound);if(q&&!q.s){if(fn==='texStorage2D')q.s='';const im=a[a.length-1];q.s=(im&&im.src?im.src.split('/').slice(-2).join('/').slice(0,30):im&&im.width?im.constructor.name.slice(8,20)+im.width+'x'+im.height:'')||q.s;if(fn==='texStorage2D')q.z=a[3]+'x'+a[4]}return o(...a)}}}""")
    await E("("+START+")({god:true,atk:1,floor:20})");await E("GAME.R.render=__rnd;__auto=false;0")
    r=await E("""async()=>{const G=GAME,R=G.R.r;const out=[];G.W.test.atk=30;G.W.test.stay=false;const rn=G.R.render;for(let k=0;k<70;k++){G.R.render=()=>{};const r0=G.run.room+'/'+G.run.floor;await __run(60,()=>{__bot.tick();return (G.run.room+'/'+G.run.floor)!==r0&&!G.busy});G.R.render=rn;await __run(.12,__bot.tick)}
      const m={};for(const q of __live.values()){const k=(q.s||q.z||'?')+' @'+q.f;m[k]=(m[k]||0)+1}const p={};for(const q of R.info.programs){const c=q.cacheKey||'';const k=c.split(',').slice(0,3).map(s=>s.slice(-20)).join('|');p[k]=(p[k]||0)+1}const ex=R.info.programs.slice(0,400).map(q=>q.cacheKey);return [[G.run.floor,R.info.memory.textures,R.info.programs.length],Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,90),Object.entries(p).sort((a,b)=>b[1]-a[1]).slice(0,40),ex]}""")
    json.dump(r,open('tx.json','w'));
    for x in r[:3]:print(json.dumps(x,ensure_ascii=False)[:4600])
    await b.close()
asyncio.run(main())
