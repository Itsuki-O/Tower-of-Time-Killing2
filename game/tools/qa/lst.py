from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    r=await E("""()=>{const o={};const ws=['sword','dagger','spear','bow','gadget','hammer','staff','brush','axe','scythe','whip','fist','tome','fan','gunlance','kusari','shield','umbrella','harp','boomerang','hero'];const mc={};for(const w of ws){const L=BUILD.lib(w);if(!L)continue;o[w]=L.skills.map(s=>{mc[s.t.m]=(mc[s.t.m]||0)+1;return s.n+'/'+s.t.m+(s.t.elem?'*'+s.t.elem:'')+(s.t.r?' r'+s.t.r:'')+(s.t.n?' n'+s.t.n:'')}).join('  ')+' || '+L.ougi.map(o=>o.name+'/'+o.style+(o.elem?'*'+o.elem:'')).join('  ')}return [mc,o]}""")
    print(r[0]);[print(k,':',v) for k,v in r[1].items()];await b.close()
asyncio.run(main())
