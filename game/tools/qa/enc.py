from lib import *
async def main():
  async with async_playwright() as p:
    b,pg=await open_(p);E=pg.evaluate
    print(json.dumps(await E("""async()=>{const G=GAME;const R=ASSETS.roster;const out={};SAVE.d.bestFloor=30;const N=40;const runs=[];const cost=(k)=>{const d=G.edef(k);return d.hp*Math.sqrt(d.atk)};const t0=performance.now();
     for(let r=0;r<N;r++){G.run={kind:'tower',floor:1,room:0,rooms:3};G.ep=null;G.epF=0;(SAVE.d.enc||={run:0,ids:{},sig:[],first:[]}).run++;const fl=[];for(let f=1;f<=100;f++){fl.push(JSON.parse(JSON.stringify(G.floorPlan(f))))}runs.push(fl)}
     out.ms=(__real()-0);const base=k=>k.replace(/[~@].*$/,'');const ids=p=>new Set(p.rooms.flatMap(q=>q.waves.flat().map(base)));
     let jac=0,n=0,same=0;for(let r=1;r<N;r++)for(let f=0;f<100;f++){const a=ids(runs[r-1][f]),c=ids(runs[r][f]);let i=0;a.forEach(x=>c.has(x)&&i++);if(!a.size)continue;const j=i/(a.size+c.size-i);jac+=j;n++;if(j===1)same++}
     out.overlap=(jac/n).toFixed(3);out.same=same;
     const names={},rare={},aug={},cntW=[],form={};let rooms=0,elite=0,bad=0,types=0,one=0;const byF={};for(const r of runs)r.forEach((p,f)=>{for(const q of p.rooms){rooms++;names[q.name.replace(/^..?者と/,'精鋭+')]=(names[q.name.replace(/^..?者と/,'精鋭+')]||0)+1;if(q.rare)rare[q.name]=(rare[q.name]||0)+1;for(const a of q.aug)aug[a.when]=(aug[a.when]||0)+1;q.waves.forEach((w,i)=>{form[q.meta[i].form]=(form[q.meta[i].form]||0)+1;if(!w.length||w.length>11)bad++;if(new Set(w).size===1&&w.length>3)one++;for(const k of w){if(!G.edef(k))bad++;if(/~/.test(k))elite++}});types+=new Set(q.waves.flat().map(base)).size}
       const tot=p.rooms.flatMap(q=>[...q.waves.flat(),...q.aug.filter(a=>a.when!=='fast').flatMap(a=>a.ids)]);const hp=tot.reduce((s,k)=>s+G.edef(k).hp,0),dm=tot.reduce((s,k)=>s+G.edef(k).atk,0);(byF[f+1]||=[]).push([hp,dm,tot.length])});
     out.rooms=rooms;out.elite=elite;out.bad=bad;out.one=one;out.types=(types/rooms).toFixed(2);out.names=names;out.rare=rare;out.aug=aug;out.form=form;
     const st=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return [Math.round(m),(Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/a.length)/m).toFixed(2)]};
     out.bal={};for(const f of [1,3,5,10,15,20,25,30,40,43,50,55,60,64,70,75,80,85,90,95,100]){const o=R.floors[f].rooms.flatMap(q=>q.waves.flat());out.bal[f]={old:[o.reduce((s,k)=>s+R.enemies[k].hp,0),Math.round(o.reduce((s,k)=>s+R.enemies[k].atk,0)),o.length],hp:st(byF[f].map(x=>x[0])),atk:st(byF[f].map(x=>x[1])),n:st(byF[f].map(x=>x[2]))}}
     let cv=0;for(let f=1;f<=100;f++)cv+=(+st(byF[f].map(x=>x[0]))[1]||0);out.cvHP=(cv/100).toFixed(3);cv=0;for(let f=1;f<=100;f++)cv+=(+st(byF[f].map(x=>x[1]))[1]||0);out.cvAtk=(cv/100).toFixed(3);
     out.sample=runs.slice(-3).map(r=>r[24].rooms.map(q=>q.name+':'+q.waves.map(w=>w.map(k=>G.edef(k).name).join('・')).join(' / ')+(q.aug.length?' +'+q.aug.map(a=>a.when+a.ids.length):'')));return out}"""),ensure_ascii=False,indent=0))
    print(await E("__errs.slice(0,3)"),pg.perr[:3]);await b.close()
asyncio.run(main())
