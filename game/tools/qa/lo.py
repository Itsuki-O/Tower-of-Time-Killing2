from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p,'http://localhost:4173/?device=pc',vp=(640,360));E=pg.evaluate
    await E("("+START+")({god:true,atk:1,floor:5})")
    r=await E("""()=>{const o=[];for(const w of Object.keys(ASSETS.weapons||{}).length?Object.keys(ASSETS.weapons):['sword','dagger','spear','bow','gadget','hammer','staff','brush','axe','scythe','whip','fist','tome','fan','gunlance','kusari','shield','umbrella','harp','boomerang','hero']){try{o.push(w+': '+BUILD.lib(w).ougi.map(u=>u.name+'/'+(u.style||'')+'/'+(u.elem||'')+'/'+(u.d||'').slice(0,40)).join(' | '))}catch(e){o.push(w+' ERR '+e)}}return o}""")
    print('\n'.join(r));await b.close()
asyncio.run(main())
