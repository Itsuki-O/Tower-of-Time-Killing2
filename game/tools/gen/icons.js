const fs=require('fs');const {make}=require('./ctx.js');const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const A=make(['hero_ext.js','hero2_ext.js','hero3_ext.js','guide_ext.js'].map(rd).join('\n'));const c=A.ctx;const out={};
for(const w of (process.env.IW||'sword,dagger,spear,bow,gadget,hammer,staff,brush').split(',')){const B=c.builder();const d=[0.622,0.783,0];let R=[0,0,0],L=[0,0,0];
  if(w==='spear'){R=[-6,-8,0];}else if(w==='bow'){L=[0,0,0];}else if(w==='gadget'){R=[0,0,0];}else if(w==='dagger'){R=[-4,0,0];L=[4,0,0];}
  const dd=w==='gadget'?[0.9,0.3,0.3]:d;c.h3weapon(B,w,R,dd,L,[-0.62,0.78,0],{aim:[1,0,0.2]});let best=null,ba=-1;for(const a of [0.25,1.3,-1.3]){const r=c.renderSet(B.S,{a,sc:w==='spear'||w==='scythe'||w==='gunlance'?1.5:2.2});let n=0;for(let i=3;i<r.img.length;i+=4)if(r.img[i]>100)n++;if(n>ba){ba=n;best=r;}}const r=best;out[w]={W:r.W,H:r.H,img:Buffer.from(r.img.buffer).toString('base64')};}
if(!process.env.IW){c.GUIDE=true;const g=c.renderSet(c.heroModel({t:'idle',f:0,w:null,s:0}),{a:0.25,sc:3.2});out.guide={W:g.W,H:g.H,img:Buffer.from(g.img.buffer).toString('base64')};
c.GUIDE=false;c.VIEWA=0;const h=c.renderSet(c.hero3Model({t:'idle',f:0,w:'sword',s:0}),{a:0.3,sc:3.2});out.hero={W:h.W,H:h.H,img:Buffer.from(h.img.buffer).toString('base64')};}
fs.writeFileSync('/tmp/icons.json',JSON.stringify(out));console.log(Object.keys(out).length);
