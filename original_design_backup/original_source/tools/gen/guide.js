const fs=require('fs');const {make}=require('./ctx.js');
const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const H=make(['hero_ext.js','hero2_ext.js'].map(rd).join('\n'));const DENS=2;
const r1=H.renderPosed({key:'__hero',a:0,t:0,ht:'idle|none',P:null,sc:1});const SC=58/Math.max(1,r1.body.H-6)*DENS*0.92;
const A=make(['hero_ext.js','hero2_ext.js','guide_ext.js'].map(rd).join('\n')+'\nGUIDE=true;');
const fr=[];const L={};const add=(n,b)=>{(L[n]=L[n]||[]).push(fr.length);fr.push(b);};
for(const [a,d] of [[0,'f'],[Math.PI/4,'s'],[Math.PI,'b']]){
  for(const t of [0,.25,.5,.75])add('idle_'+d,A.renderPosed({key:'__hero',a,t,ht:'idle|none',P:null,sc:SC}).body);
  for(let i=0;i<8;i++)add('walk_'+d,A.renderPosed({key:'__hero',a,t:i/8,ht:'walk|none',P:null,sc:SC}).body);
  if(d!=='b')for(const t of [0,.25,.5,.75])add('talk_'+d,A.renderPosed({key:'__hero',a,t,ht:'talk|none',P:null,sc:SC}).body);}
fs.writeFileSync('/tmp/fr_guide.json',JSON.stringify({guide:{key:'guide',type:'guide',fr:fr.map(b=>({W:b.W,H:b.H,ox:b.ox,oy:b.oy,yo:0,img:Buffer.from(b.img.buffer).toString('base64'),g:null}))}}));fs.writeFileSync('/tmp/fr_guide.json.layout.json',JSON.stringify(L));console.log(fr.length,SC);
