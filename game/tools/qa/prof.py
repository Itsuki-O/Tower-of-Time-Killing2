from lib import *
import collections
JS=open('perf.py').read().split('JS="""')[1].split('"""')[0].replace("await room(o.b,2)","return out;await room(o.b,2)")
async def main():
  u=sys.argv[1]
  async with async_playwright() as p:
    b,pg=await open_(p,u,vp=(320,180),render=True);E=pg.evaluate
    await E("GAME.R.auto=false;0");await E("("+START+")({god:true,atk:1,floor:20})")
    c=await pg.context.new_cdp_session(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':1000});await c.send('Profiler.start')
    r=await E(JS,dict(f=24,b=25));[print(k,json.dumps(v,ensure_ascii=False)[:120]) for k,v in r.items()]
    pr=(await c.send('Profiler.stop'))['profile'];N={n['id']:n for n in pr['nodes']};par={}
    for n in pr['nodes']:
        for ch in n.get('children',[]):par[ch]=n['id']
    dt=pr['timeDeltas'];self=collections.Counter();stk=collections.Counter()
    for s,d in zip(pr['samples'],dt):
        n=N[s];f=n['callFrame'];self[f"{f['functionName']}:{f['lineNumber']}:{f['columnNumber']}"]+=d
        if d>20000 or f['functionName'] in('(program)',):pass
        ch=[];q=s
        while q in par and len(ch)<9:ch.append(N[q]['callFrame']['functionName'] or '?');q=par[q]
        stk[' < '.join(ch)]+=d
    for k,v in self.most_common(14):print(round(v/1000),'ms',k)
    print('--');[print(round(v/1000),'ms',k) for k,v in stk.most_common(10)];await b.close()
asyncio.run(main())
