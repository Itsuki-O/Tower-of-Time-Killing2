const fs=require('fs');const {make}=require('./ctx.js');
const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const H=make(['hero_ext.js','hero2_ext.js'].map(rd).join('\n'));const DENS=2;
const r1=H.renderPosed({key:'__hero',a:0,t:0,ht:'idle|none',P:null,sc:1});const SC=58/Math.max(1,r1.body.H-6)*DENS*0.92;
const ids=(process.argv[2]||'dummy,pyon,hinoko,kiraboshi,mofu,kame,hotaru,kumo,yuki,nemu,gaogao,piyo,kogane').split(',');
const out={},lays={},por={};
for(const id of ids){const A=make(['hero_ext.js','hero2_ext.js','pets_ext.js'].map(rd).join('\n')+`\nPETID='${id}';`);
  const fr=[];const L={};const add=(n,b)=>{(L[n]=L[n]||[]).push(fr.length);fr.push(b);};
  const s=Math.PI/4;
  for(const t of [0,.25,.5,.75])add('idle',A.renderPosed({key:'__hero',a:s,t,ht:'idle|none',P:null,sc:SC}).body);
  for(let i=0;i<8;i++)add('walk',A.renderPosed({key:'__hero',a:s,t:i/8,ht:'walk|none',P:null,sc:SC}).body);
  for(const t of [0,.25,.5,.75])add('idle_f',A.renderPosed({key:'__hero',a:0.3,t,ht:'idle|none',P:null,sc:SC}).body);
  const p=A.renderPosed({key:'__hero',a:0.35,t:0,ht:'idle|none',P:null,sc:SC*1.7}).body;
  out['pet_'+id]={key:'pet_'+id,type:'pet',fr:fr.map(b=>({W:b.W,H:b.H,ox:b.ox,oy:b.oy,yo:0,img:Buffer.from(b.img.buffer).toString('base64'),g:null}))};
  lays['pet_'+id]=L;por[id]={W:p.W,H:p.H,img:Buffer.from(p.img.buffer).toString('base64')};console.log(id,fr.length,p.W,p.H);}
fs.writeFileSync('/tmp/fr_pets.json',JSON.stringify(out));fs.writeFileSync('/tmp/fr_pets.layout.json',JSON.stringify(lays));fs.writeFileSync('/tmp/pet_por.json',JSON.stringify(por));
