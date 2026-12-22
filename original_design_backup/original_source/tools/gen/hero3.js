// 新主人公シート(アトラス): 武器ごとに 待機/歩き(前後横) + 4段×4コマ×3方向, 共通の回避/被弾
const fs=require('fs');const {make}=require('./ctx.js');
const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const A=make(['hero_ext.js','hero2_ext.js','hero3_ext.js'].map(rd).join('\n'));const DENS=2;
const r1=A.renderPosed({key:'__hero',a:0,t:0,ht:'idle|sword',P:null,sc:1});const SC=58/Math.max(1,r1.body.H-4)*DENS;
const DIR={f:0,b:Math.PI,s:1.1};
if(process.env.EX)A.ctx.setEx();
const fr=[];const L={};const add=(n,b)=>{(L[n]=L[n]||[]).push(fr.length);fr.push(b);};
const R=(a,ht,t)=>{A.ctx.VIEWA=a;A.ctx.HEADYAW=+(process.env.HY||0.5);return A.renderPosed({key:'__hero',a,t,ht,P:null,sc:SC}).body;};
const quick=process.argv[2]==='quick';
const BASEW=!process.env.WEAPONS;const W=quick?(process.env.QW||'sword').split(','):(process.env.WEAPONS||'sword,dagger,spear,bow,gadget,hammer,staff,brush').split(',');
const DIRS=quick?['f','s']:['f','b','s'];
if(!process.env.NOBASE)for(const d of DIRS){for(let f=0;f<4;f++)add('dodge_'+d,R(DIR[d],'dodge|sword',f/4));add('hurt_'+d,R(DIR[d],'hurt|sword',0));}
if(process.env.EX)for(const d of DIRS){for(let f=0;f<4;f++)add('sit_'+d,R(DIR[d],'sit|hero',f/4));}
for(const w of W)for(const d of DIRS){
  for(let f=0;f<4;f++)add(w+'|idle_'+d,R(DIR[d],'idle|'+w,f/4));
  for(let f=0;f<8;f++)add(w+'|walk_'+d,R(DIR[d],'walk|'+w,f/8));
  for(let s=0;s<4;s++){const spin=[0,1,2,3];for(let f=0;f<4;f++){let a=DIR[d];const k=A.ctx.MOT3[w][s][f];if(k&&k.spin)a+=k.spin*Math.PI/2;add(w+'|'+w+'_'+s+'_'+d,R(a,'atk|'+w+'|'+s,f/4));}}}
const out=fr.map(b=>({W:b.W,H:b.H,ox:b.ox,oy:b.oy,img:Buffer.from(b.img.buffer).toString('base64')}));
fs.writeFileSync(process.env.OUT||'/tmp/fr_h3.json',JSON.stringify({fr:out,L,SC}));console.log(fr.length);
