from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=mobile',vp=(320,180));E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:20})")
    r=await E("""async()=>{__auto=false;const G=GAME;const C={};const p=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(...a){const s=new Error().stack.split('\\n').slice(2,6).map(x=>(x.match(/at (\\S+)/)||[])[1]+(x.match(/:\\d+:\\d+/)||[''])[0]).join('<');const k=this.width+'x'+this.height+' '+s;C[k]=(C[k]||0)+1;return p.apply(this,a)};G.W.test.atk=30;G.W.test.stay=false;for(let k=0;k<30;k++){const r0=G.run.room+'/'+G.run.floor;await __run(60,()=>{__bot.tick();return (G.run.room+'/'+G.run.floor)!==r0&&!G.busy})}return [G.run.floor,Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,14)]}""")
    print(json.dumps(r,ensure_ascii=False,indent=0));await b.close()
asyncio.run(main())
