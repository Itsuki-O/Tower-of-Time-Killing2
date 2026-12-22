// お供ペット12匹: 主人公とは別に一から組む(ちびキャラ・大きな瞳・つやのある体)
var PETID=null;
const _hmP=heroModel;heroModel=function(P){if(!PETID)return _hmP(P);return petModel(PETID,P);};
const C5=(a)=>a; // 5段パレット
Object.assign(PAL,{
 pPink:[0x9a4a62,0xd47a96,0xf2a8c0,0xffd2e0,0xfff4f8],pWhite:[0x8a8098,0xbab2c8,0xe4def0,0xf6f2fc,0xffffff],
 pOrange:[0x8a3010,0xc8561e,0xf08a3a,0xffb468,0xffe0b0],pCream:[0x9a7a4a,0xc8a874,0xecd4a4,0xfff0d0,0xfffcf0],
 pStar:[0xa07010,0xd8a020,0xffd040,0xffe888,0xfffbe0],pWool:[0x9c9080,0xccc2b0,0xeee6d8,0xfaf6ee,0xffffff],
 pTaupe:[0x3a2a26,0x5e463e,0x86685a,0xa88a7a,0xcab0a0],pGreen:[0x1e4a26,0x2e7038,0x46a050,0x72c878,0xb0ecb0],
 pShell:[0x3a2a10,0x6a4a1c,0x9a7230,0xc49a4a,0xe8c880],pLime:[0x5a7a10,0x8ab020,0xbce040,0xe0ff88,0xf8ffd8],
 pLav:[0x4a3a7a,0x7060a8,0x9e8ed4,0xc8bcf0,0xf0ecff],pIce:[0x3a6a90,0x5c9ac4,0x8cc8ec,0xc4e8ff,0xf4fcff],
 pBlue:[0x142a6a,0x22449e,0x3a64cc,0x6a90ee,0xa8c4ff],pCat:[0x9a5a7a,0xcc88a8,0xf0b4cc,0xffd8e6,0xfff6fa],
 pLion:[0x8a4a10,0xc0701e,0xe89a38,0xffc268,0xffe8b8],pMane:[0x5a2a0a,0x8a4414,0xb86420,0xdc8a34,0xf8b860],
 pChick:[0xa08010,0xd4b020,0xffd838,0xfff080,0xfffcd8],pGold:[0x6a4808,0xa87818,0xe0aa30,0xffd870,0xfff6c8],
 pRed:[0x6a1018,0xa01c28,0xd8303c,0xff6070,0xffb0b8],pNight:[0x1a1a4a,0x2a2a70,0x40409c,0x6060c4,0x9090e8],
});
// かわいい顔: 球の正面に大きな瞳(上が濃く下が明るい)+ハイライト2つ+ほお
function faceDec(o){o=Object.assign({ex:0.35,ey:0.0,ew:0.17,eh:0.235,iris:0x3a2a8a,irisL:0x7a9aff,blush:0xff8aa0,mouth:0x6a2a2a,eye:'round',mo:'w',sleepy:false,extra:null,brow:null},o);if(o.sleepy)o.eye='sleep';
  const D=0x14102a;
  return (n)=>{if(o.extra){const r=o.extra(n);if(r!=null)return r;}
    if(n[2]>0.3){for(const s of [-1,1]){const dx=(n[0]-s*o.ex)/o.ew,dy=(n[1]-o.ey)/o.eh;const r2=dx*dx+dy*dy;
        if(o.eye==='sleep'){if(Math.abs(dy+0.1-dx*dx*0.5)<0.28&&Math.abs(dx)<1.05)return 0x2a1a2a;}
        else if(o.eye==='happy'){if(Math.abs(dy+0.35+dx*dx*0.9-0.6)<0.3&&Math.abs(dx)<1.0)return D;}
        else if(o.eye==='dot'){if(r2<0.42){if(Math.hypot(dx+s*0.25,dy-0.3)<0.22)return [0xffffff,0.3];return D;}}
        else if(o.eye==='coal'){if(r2<0.55){if(Math.hypot(dx+0.2,dy-0.3)<0.2)return 0x6a6a7a;return 0x101014;}}
        else if(o.eye==='half'){if(r2<1){if(dy>0.05)return o.lid||0x5e463e;if(Math.abs(dy-0.05)<0.12)return D;if(Math.hypot(dx-s*0.3,dy+0.45)<0.18)return [0xffffff,0.3];return dy>-0.35?o.iris:o.irisL;}}
        else if(o.eye==='fierce'){const cut=dy>0.35-dx*s*0.55;if(r2<1&&!cut){if(Math.hypot(dx+s*0.3,dy-0.1)<0.28)return [0xffffff,0.35];if(r2>0.68)return D;return dy>-0.2?o.iris:o.irisL;}if(r2<1.25&&Math.abs(dy-(0.42-dx*s*0.55))<0.12)return D;}
        else if(o.eye==='big'){const dd=Math.hypot(dx*0.85,dy*0.85);if(dd<1){if(Math.hypot(dx+s*0.3,dy-0.42)<0.36)return [0xffffff,0.4];if(Math.hypot(dx-s*0.32,dy+0.4)<0.2)return [0xffffff,0.35];if(Math.hypot(dx+s*0.05,dy+0.05)<0.12)return [0xffffff,0.25];if(dd>0.8)return D;return dy>-0.15?o.iris:o.irisL;}}
        else{ if(r2<1){if(Math.hypot(dx+s*0.35,dy-0.38)<0.32)return [0xffffff,0.35];if(Math.hypot(dx-s*0.3,dy+0.45)<0.16)return [0xffffff,0.3];if(dy>0.25||r2>0.72)return D;return dy>-0.25?o.iris:o.irisL;}}
        if(o.brow&&Math.abs(n[1]-o.ey-o.eh*1.35+(n[0]-s*o.ex)*s*o.brow)<0.03&&Math.abs(n[0]-s*o.ex)<o.ew*1.1)return D;
        if(o.blush&&Math.hypot((n[0]-s*(o.ex+0.1))/0.13,(n[1]-o.ey+0.27)/0.07)<1)return o.blush;}
      const my=n[1]-o.ey+0.24,mx=n[0];
      if(o.mo==='w'){if(Math.abs(mx)<0.12&&Math.abs(my-(Math.abs(Math.abs(mx)-0.06)*0.6-0.02))<0.022)return o.mouth;}
      else if(o.mo==='o'){const r=Math.hypot(mx/0.06,(my+0.02)/0.05);if(r<1)return r<0.6?0xd05a6a:o.mouth;}
      else if(o.mo==='smile'){if(Math.abs(mx)<0.1&&Math.abs(my+0.02-mx*mx*4)<0.022)return o.mouth;}
      else if(o.mo==='fang'){if(Math.abs(mx)<0.12&&Math.abs(my-(Math.abs(Math.abs(mx)-0.06)*0.6-0.02))<0.022)return o.mouth;if(Math.abs(mx-0.05)<0.018&&my<-0.02&&my>-0.07)return 0xffffff;}
      else if(o.mo==='line'){if(Math.abs(mx)<0.06&&Math.abs(my)<0.016)return o.mouth;}}
    return null;};}
const shine=(n)=>(n[1]>0.55&&n[0]<-0.1&&n[2]>0.1)?{s:0.22}:null;
function petModel(id,P){const B=builder();const {e,seg}=B;
  let bob=0,ph=0,walk=P.t==='walk';if(P.t==='idle')bob=[0,-0.3,-0.55,-0.3][P.f];if(walk){ph=P.f/8*Math.PI*2;bob=Math.abs(Math.sin(ph))*1.3;}
  const ft=walk?P.f/8:P.f/4,W=Math.sin(ft*Math.PI*2);
  const feet=(pal,xs,y,z,r)=>{for(const [i,s] of xs.entries()){const zz=walk?Math.sin(ph+i*Math.PI)*1.6:0;e([s,y+(walk?Math.max(0,Math.sin(ph+i*Math.PI))*1:0),z+zz],r,pal,'foot');}};
  const y=bob;
  if(id==='dummy'){const tl=walk?[0,0.22,-0.16,0.1,-0.06,0.03,0,0][P.f]:0;const piv=[0,4,0];const R=(p)=>{const dx=p[0],dy=p[1]-piv[1];return [dx*Math.cos(tl)-dy*Math.sin(tl)*0,piv[1]+dy,p[2]+dy*Math.sin(tl)];};
    B.cone([0,0,0],[0,2.2,0],7.5,6.8,'pShell','base',(n,p)=>p&&p[1]>2?{s:0.15}:null,0.3);e([0,2.4,0],[5,1,5],'pTaupe','base');
    seg([0,2,0],R([0,40,0]),1.5,1.3,'pShell','post',0,(n,p)=>Math.sin((p?p[1]:0)*0.9)>0.9?{s:-0.2}:null);
    e(R([0,22,0]),[6.4,9,5.6],'pCream','straw',(n,p)=>{const h=Math.sin((p?p[1]*2.1+Math.atan2(n[0],n[2])*9:0));if(n[2]>0.55&&p){const r=Math.hypot(n[0],n[1]-0.05);if(r<0.12)return 0xd02a2a;if(r<0.24)return 0xf4ecd8;if(r<0.36)return 0xd02a2a;if(r<0.42)return 0xf4ecd8;}return h>0.6?{s:-0.18}:h<-0.7?{s:0.12}:null;});
    for(const y of [15,29])e(R([0,y,0]),[6.6,1.0,5.8],'pTaupe','rope',(n)=>({s:Math.sin(Math.atan2(n[0],n[2])*14)*0.15}));
    seg(R([-11,29,0]),R([11,29,0]),1.2,1.2,'pShell','arm');for(const s of [-1,1])e(R([s*11.5,29,0]),[1.8,2.4,1.8],'pCream','hand');
    e(R([0,35.5,0.3]),[5,5.2,4.6],'pCream','head',(n)=>{if(n[2]>0.5){for(const s of [-1,1]){if(Math.abs(n[0]-s*0.3)<0.12&&Math.abs(n[1]-0.08)<0.03)return 0x2a1a10;if(Math.abs(n[0]-s*0.3)<0.03&&Math.abs(n[1]-0.08)<0.12)return 0x2a1a10;}if(Math.abs(n[0])<0.2&&Math.abs(n[1]+0.3-n[0]*n[0]*2)<0.035)return 0x2a1a10;}return null;});
    e(R([0,39.5,0.3]),[5.4,1.2,5],'pTaupe','tie');seg(R([0,39.5,-4]),R([-2,36,-7]),0.9,0.5,'pTaupe','tie');
    return B.S;}
  switch(id){
  case 'pyon':{const hop=walk?Math.abs(Math.sin(ph))*2.4:0;const Y=y+hop;
    e([0,7.5+Y,0],[6.6,6,6.2],'pWhite','body',shine);e([0,6.5+Y,4.2],[3.6,3.4,2.4],'pPink','belly');
    e([0,15.5+Y,1],[7.2,6.6,6.6],'pWhite','head',faceDec({iris:0xb02a5a,irisL:0xff7aa8,ey:-0.05,eye:'big',mo:'w'}));
    for(const s of [-1,1]){const tip=[s*(3.2+W*0.4),31+Y-(s>0?2+W:0),-1.5];seg([s*2.6,20+Y,0],tip,2.2,2.6,'pWhite','ear',0,(n)=>n[2]>0.4&&Math.abs(n[0])<0.5?'pPink':null);}
    e([0,8+Y,-6.2],2.4,'pWhite','tail');feet('pPink',[-3,3],1.4+Y*0.5,2.5,[2.2,1.6,3]);
    e([0,21.5+Y,-1.5],[2.2,1,2.2],'pRed','bow');for(const s of [-1,1])e([s*2.6,21.5+Y,-1.5],[1.8,1.4,1],'pRed','bow');break;}
  case 'hinoko':{e([0,8+y,0],[6.4,6.6,6],'pOrange','body',shine);e([0,7+y,3.8],[4.2,4.6,2.6],'pCream','belly',(n)=>Math.sin(n[1]*14)>0.7?{s:-0.15}:null);
    e([0,16.5+y,1.5],[6.8,6,6.2],'pOrange','head',faceDec({iris:0x8a2a08,irisL:0xffb030,ey:0.05,eye:'fierce',mo:'fang',brow:0}));e([0,14.6+y,6.4],[3.4,2.2,2.4],'pOrange','snout',(n)=>n[2]>0.6&&Math.abs(n[0])>0.3&&n[1]>0?0x5a1a08:null);
    for(const s of [-1,1]){seg([s*3,21+y,0],[s*4.6,25.5+y,-2],1.4,0.4,'pCream','horn');const wb=[s*5,13+y,-3];B.tri(wb,[s*(13+W),18+y+W*2,-6],[s*10,9+y,-5],0.6,'pOrange','wing',(n)=>({m:'pRed'}));}
    const t1=[0,6+y,-6],t2=[2,4+y,-11],t3=[5,7+y+W,-14];seg(t1,t2,2.6,1.6,'pOrange','tail');seg(t2,t3,1.6,0.8,'pOrange','tail');e(t3,[2,2.6,2],'gold','flame',()=>[0xffc040,1]);e(add3(t3,[0,1.6,0]),1.2,'gold','flame',()=>[0xfff0a0,1]);
    feet('pOrange',[-3,3],1.5,2,[2.2,1.6,2.8]);break;}
  case 'kiraboshi':{const Y=y+5+W*1.2;const c=[0,10+Y,0];
    for(let i=0;i<5;i++){const a=Math.PI/2+i/5*Math.PI*2;seg(c,[Math.cos(a)*11,10+Y+Math.sin(a)*11,0],5.2,1.2,'pStar','arm',0,(n)=>({s:0.05}));}
    e(c,[7,7,5.2],'pStar','body',faceDec({iris:0x8a5a08,irisL:0xffb020,ey:-0.02,blush:0xff9a70,eye:'happy',mo:'o'}));
    for(let i=0;i<4;i++){const a=ft*Math.PI*2+i*Math.PI/2;e([Math.cos(a)*13,10+Y+Math.sin(a*2)*3,Math.sin(a)*8],0.9,'gold','spark',()=>[0xfff6c0,1]);}
    seg([0,21+Y,0],[2,25+Y,-1],0.5,0.4,'pStar','antenna');e([2,25.5+Y,-1],1.3,'gold','tip',()=>[0xffffff,1]);break;}
  case 'mofu':{for(let i=0;i<14;i++){const a=i/14*Math.PI*2,b=(i%2)*0.6-0.3;e([Math.cos(a)*6,9+y+b*6+Math.sin(a*3)*1.2,Math.sin(a)*5.4],4,'pWool','wool',shine);}
    e([0,9+y,0],[7,6.4,6.4],'pWool','wool');e([0,13+y,0],[5,4,5],'pWool','wool');
    e([0,11.5+y,6],[4.6,4.8,3.8],'pTaupe','face',faceDec({ex:0.36,ew:0.2,eh:0.26,iris:0x2a1a10,irisL:0x8a6040,ey:0.05,blush:0xe88a8a,eye:'half',lid:0x4a3630,mo:'smile'}));
    for(const s of [-1,1]){e([s*5,13+y,4.5],[2.4,1.2,1.4],'pTaupe','ear');const h0=[s*3.6,15.5+y,3];for(let k=0;k<6;k++){const a=k/6*Math.PI*1.6;B.e([s*(4.4+Math.cos(a)*2.2),15.5+y+Math.sin(a)*2.2,2.5-k*0.2],1.3-k*0.08,'pCream','horn');}}
    e([0,16.5+y,2.5],[3,1.8,3],'pWool','tuft');feet('pTaupe',[-3.2,3.2],1.6,2,[1.7,2.4,1.8]);
    e([0,10+y,-6.5],[1.8,1.2,1.2],'gold','bell');break;}
  case 'kame':{e([0,8+y,-0.5],[8.6,6,7.8],'pGreen','shell',(n,p)=>{if(n[1]<-0.25)return 'pShell';const hx=Math.sin(p[0]*0.9)+Math.sin((p[0]*0.45+p[2]*0.78)*0.9)+Math.sin((-p[0]*0.45+p[2]*0.78)*0.9);return hx>2.2?{s:0.18}:hx<-0.9?{s:-0.22}:shine(n);});
    e([0,5+y,0],[8.8,1.6,8],'pShell','rim');e([0,13.5+y,0],[2.2,0.8,2.2],'gold','emblem');
    const hz=7.5+(walk?Math.sin(ph)*0.4:0);e([0,9+y,hz],[5,4.8,4.8],'pLime','head',faceDec({ey:0.05,iris:0x1a4a2a,irisL:0x5ac06a,blush:0xff9a8a,eye:'dot',mo:'smile',ew:0.14,eh:0.18}));
    for(const [i,[sx,sz]] of [[-5,4],[5,4],[-5,-4],[5,-4]].entries()){const zz=walk?Math.sin(ph+i*1.6)*1.4:0;e([sx,2.4,sz+zz],[2.2,2.4,2.2],'pLime','leg');}
    e([0,6+y,-8],[1.4,1.2,2],'pLime','tail');break;}
  case 'hotaru':{const Y=y+6+W;e([0,10+Y,1],[5.4,5.2,5.2],'pNight','head',faceDec({iris:0x2a6a2a,irisL:0xb0ff60,blush:0xff9ab0,ey:-0.05,eye:'big',mo:'o',ew:0.2,eh:0.26}));
    e([0,7+Y,-4],[4.4,4,5],'pNight','thorax');e([0,6+Y,-10],[4.6,4.4,5],'gold','glow',()=>[0xd8ff70,1]);e([0,6+Y,-10],[5.6,5.4,6],'gold','halo',(n)=>[0xa8ff40,0.6]);
    for(const s of [-1,1]){const a=W*0.4;B.tri([s*2,11+Y,-3],[s*(11+a*3),17+Y+a*4,-7],[s*9,9+Y,-9],0.4,'pIce','wing',(n)=>[0xdcf4ff,0.25]);
      seg([s*1.8,15+Y,2],[s*4.2,20.5+Y,4],0.4,0.4,'pNight','ant');e([s*4.3,21+Y,4.2],1.2,'gold','bulb',()=>[0xe8ff90,1]);}
    break;}
  case 'kumo':{e([0,7+y,-3.5],[6.4,5.6,6],'pLav','abdomen',(n)=>n[1]>0.3&&Math.abs(n[0])<0.2?'pRed':shine(n));
    e([0,9.5+y,3],[6,5.4,5],'pLav','head',faceDec({iris:0x4a2a8a,irisL:0xc08aff,ey:0.02,ex:0.32,eye:'round',mo:'w',extra:(n)=>{for(const s of [-1,1])if(n[2]>0.3&&Math.hypot(n[0]-s*0.15,n[1]-0.42)<0.08)return 0x14102a;return null;}}));
    for(let k=0;k<4;k++)for(const s of [-1,1]){const z=3-k*2.6,lift=walk?Math.max(0,Math.sin(ph+k*1.4+(s>0?Math.PI:0)))*1.6:0;const kn=[s*8.5,9+y+lift,z+0.5];seg([s*3.5,7+y,z],kn,1.1,0.9,'pLav','leg');seg(kn,[s*10.5,1+lift*0.5,z+1],0.9,0.6,'pLav','leg');}
    e([0,15+y,2],[2.6,1.2,1.6],'pPink','bow');for(const s of [-1,1])e([s*2.6,15+y,2],[1.8,1.4,1],'pPink','bow');break;}
  case 'yuki':{e([0,7+y,0],[7.2,6.6,7],'pWhite','body',(n)=>n[1]>0.5&&n[0]<-0.1?{s:0.15}:null);
    e([0,16.5+y,1],[6.4,6,6],'pWhite','head',faceDec({iris:0x1a4a8a,irisL:0x6ac8ff,ey:-0.05,blush:0xffa0b8,eye:'coal',mo:'smile'}));
    e([0,19.5+y,0.5],[6.6,3.6,6.6],'pBlue','hat',(n)=>Math.sin(Math.atan2(n[0],n[2])*10)>0.6?'pIce':null);seg([0,22+y,0],[1+W*0.5,26+y,-2],3.6,1.6,'pBlue','hat');e([1.4+W*0.5,27+y,-2.4],2.2,'pWhite','pom');
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;e([Math.cos(a)*5.6,11.5+y,Math.sin(a)*5.4+0.6],1.9,'pRed','scarf');}seg([3,11+y,4.8],[4.4+W*0.6,5+y,6.2],1.8,1.2,'pRed','scarf');
    e([0,7+y,6.6],1.1,'pBlue','button');e([0,4+y,6.4],1.1,'pBlue','button');
    for(const s of [-1,1])B.tri([s*6,9+y,0],[s*10.5,12+y,0],[s*7,7.5+y,1],0.6,'pIce','crystal',()=>[0xc8f0ff,0.4]);break;}
  case 'nemu':{e([0,7+y,-1],[6.4,5.6,7],'pCat','body',shine);e([0,6+y,3.4],[3.6,3.4,3],'pWhite','belly');
    e([0,15+y,1.5],[7,6.2,6.2],'pCat','head',faceDec({sleepy:true,ey:-0.02,blush:0xff8ab0,extra:(n)=>n[2]>0.6&&Math.abs(n[0])<0.12&&Math.abs(n[1]+0.12)<0.06?0xd05a7a:null}));
    for(const s of [-1,1]){B.cone([s*4,19.5+y,0.5],[s*5.4,25+y,0.2],2.8,0.3,'pCat','ear',(n)=>n[2]>0.4?'pPink':null);for(const k of [-1,1])seg([s*4,13.5+y+k*0.8,6.5],[s*9,13.5+y+k*1.8,6],0.18,0.18,'pWhite','whisker');}
    seg([-4,24+y,0],[3,28+y,-2],3.4,1.2,'pNight','cap',0,(n)=>Math.sin(n[1]*10)>0.6?{m:'pStar'}:null);e([3.8,28.6+y,-2.4],1.8,'pWhite','pom');e([0,21.5+y,0.5],[7,1.6,6.4],'pWhite','capband');
    const t1=[0,6+y,-7.5],t2=[3,10+y,-10],t3=[1+W,14+y,-9];seg(t1,t2,1.6,1.4,'pCat','tail');seg(t2,t3,1.4,1.2,'pCat','tail');
    feet('pWhite',[-3,3],1.5,3,[2,1.5,2.6]);
    e([7.5,24+y+W,2],1.2,'gold','z',()=>[0xd8d0ff,0.6]);e([10,27.5+y+W,1],0.8,'gold','z',()=>[0xd8d0ff,0.6]);break;}
  case 'gaogao':{e([0,7.5+y,-1],[6,5.6,6.6],'pLion','body',shine);e([0,7+y,3.2],[3.6,3.8,2.8],'pCream','belly');
    for(let i=0;i<16;i++){const a=i/16*Math.PI*2;e([Math.cos(a)*7,15.5+y+Math.sin(a)*6.6,-0.8],3.1,'pMane','mane',strand);}
    e([0,15+y,1.5],[6,5.6,5.8],'pLion','head',faceDec({iris:0x6a3a08,irisL:0xffb830,ey:0.06,eye:'fierce',mo:'fang',brow:0.2,extra:(n)=>(n[2]>0.75&&Math.abs(n[0])<0.12&&n[1]<-0.12&&n[1]>-0.22)?0x3a1a10:null}));
    e([0,13+y,6.4],[2.6,1.8,1.6],'pCream','muzzle');for(const s of [-1,1])e([s*4.6,20+y,0.5],[1.8,1.8,1.2],'pLion','ear',(n)=>n[2]>0.5?'pMane':null);
    const t1=[0,6+y,-7],t2=[2,9+y+W,-11];seg(t1,t2,1,0.8,'pLion','tail');e(t2,1.9,'pMane','tuft');
    feet('pLion',[-3,3],1.5,2.4,[2.2,1.6,2.8]);break;}
  case 'piyo':{e([0,9+y,0],[7.2,8,7],'pChick','body',(n)=>shine(n));
    e([0,10+y,0],[7.4,8,7.2],'pChick','body',faceDec({iris:0x3a2a10,irisL:0x9a7030,ey:0.32,ex:0.34,ew:0.13,eh:0.17,blush:0xff9a70,eye:'dot',mo:'none'}));
    B.cone([0,11.6+y,6.8],[0,10.8+y,10],1.8,0.2,'pOrange','beak');
    for(const s of [-1,1]){seg([s*7,10+y,-0.5],[s*(9.6+W*0.8),6.5+y+W*1.2,-1],2.4,1.2,'pChick','wing');}
    for(const k of [-1,0,1])seg([k*0.8,17.5+y,0.5],[k*2.4,21.5+y,-0.5],0.8,0.3,'pChick','tuft');
    feet('pOrange',[-2.8,2.8],1,2,[2,1,2.6]);
    e([-8,19+y+W*1.5,2],[1.3,1,1],'gold','note',()=>[0xffe070,0.7]);seg([-6.9,19+y+W*1.5,2],[-6.9,23+y+W*1.5,2],0.35,0.35,'gold','note',0,()=>[0xffe070,0.7]);break;}
  case 'kogane':{e([0,8+y,-1],[7,5.4,7.6],'pGold','shell',(n)=>{if(Math.abs(n[0])<0.05&&n[1]>-0.2)return {s:-0.4};if(n[1]>0.4&&n[0]<0&&n[2]>-0.2)return [0xfffbe0,0.4];return {s:Math.sin(n[2]*6)*0.08};});
    e([0,7+y,6],[4.6,4,3.8],'pNight','head',faceDec({iris:0x8a6a08,irisL:0xffe070,ey:0.1,blush:0xff9a8a,eye:'half',lid:0x2a2a70,mo:'line'}));
    seg([0,9.5+y,8.6],[0,15+y,10],1.2,0.5,'pGold','horn');e([0,15.4+y,10.1],1.1,'jewel','gem');
    for(let k=0;k<3;k++)for(const s of [-1,1]){const z=3-k*3.6,lift=walk?Math.max(0,Math.sin(ph+k*2+(s>0?Math.PI:0)))*1.2:0;seg([s*5,4+y,z],[s*8.4,1.2+lift,z+1],0.8,0.6,'pNight','leg');}
    for(const s of [-1,1]){seg([s*1.6,10.5+y,8],[s*3.6,13.5+y,9],0.3,0.3,'pNight','ant');e([s*3.7,13.8+y,9],0.8,'pGold','ant');}
    for(let i=0;i<3;i++){const a=ft*Math.PI*2+i*2.1;e([Math.cos(a)*10,12+y+Math.sin(a*2)*2,Math.sin(a)*7],0.6,'gold','glint',()=>[0xfff6b0,1]);}break;}
  }
  return B.S;}
