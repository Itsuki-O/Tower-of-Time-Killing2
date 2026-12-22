// 案内人ミルラ(塔守): 主人公の体は一切使わず一から組む
// フードと羽根のケープ、丸めがね、銀緑の三つ編み、ランタンの杖、浮かぶ本
var GUIDE=false;
PAL.gcloak=[0x062420,0x0c3a34,0x16564c,0x247466,0x3a9a86];
PAL.gdress=[0x2a0818,0x4a1028,0x6e1c3a,0x922c4e,0xb84a68];
PAL.ghair=[0x3e5a58,0x6e908a,0xa0c4b8,0xcce6dc,0xf4fffa];
PAL.gfeather=[0x4a3a2a,0x7a6448,0xae946c,0xd8c49a,0xfff4d8];
PAL.gbook=[0x2a1606,0x4a2a10,0x6e3e18,0x925a28,0xb47a40];
PAL.gpage=[0x8a7a5e,0xbcae8e,0xe2d8bc,0xf6eedc,0xffffff];
const _hmG=heroModel;
heroModel=function(P){if(!GUIDE)return _hmG(P);return guideModel(P);};
function guideModel(P){const B=builder();const {e,seg}=B;
  let bob=0,ph=0,walk=false,talk=0,ft=0;
  if(P.t==='idle'){bob=[0,-0.3,-0.6,-0.3][P.f];ft=P.f/4;}
  if(P.t==='walk'){walk=true;ph=P.f/8*Math.PI*2;bob=Math.abs(Math.sin(ph))*0.9;ft=P.f/8;}
  if(P.t==='talk'){talk=[0.4,1,1,0.6][P.f];bob=[0,-0.2,-0.3,-0.1][P.f];ft=P.f/4;}
  const yb=bob,sway=walk?Math.sin(ph)*1.2:Math.sin(ft*Math.PI*2)*0.4;
  // 足先(ローブの下からのぞく)
  for(const s of [-1,1]){const z=walk?s*3.4*Math.sin(ph):0.5;const lift=walk?Math.max(0,s*Math.cos(ph))*1.6:0;
    e([s*3.6,1.6+lift,4.5+z],[2.8,1.9,4.0],'boots','foot'+s,(n)=>n[2]>0.8?'gold':(n[1]<-0.5?{s:-0.2}:null));}
  // 長いドレス(えんじ)
  B.cone([sway*0.3,0.8,0.5],[0,27+yb,0.5],11.2,6.2,'gdress','dress',(n,p)=>{if(p&&p[1]<3.2)return 'gold';const a=Math.atan2(n[0],n[2]);if(p&&p[1]<5.2&&Math.sin(a*14)>0.3)return [0xe8b860,0.25];return {s:Math.sin(a*9)*0.1};},1.2);
  // 外套(青緑): 背中側を大きく包む・前は開いてドレスが見える
  B.cone([sway*0.5,1.5,-2.2],[0,33+yb,-1.2],12.8,7.4,'gcloak','cloak',(n,p)=>{const a=Math.atan2(n[0],n[2]);if(p&&p[1]<4.2)return 'gold';return {s:Math.sin(a*7+(p?p[1]*0.08:0))*0.12};},1);
  for(const s of [-1,1])B.obox([s*6.2,16+yb*0.6,8.4],[1,0,s*0.55],[0,1,0],[2.4,14,1.1],0.8,'gcloak','front'+s,(n)=>(n[0]*s<-0.6)?'gold':{s:-0.05},-0.18);
  // 腰の飾り帯と鍵束
  e([0,22+yb,1.4],[8.4,1.6,7.0],'gbook','sash',(n)=>(Math.abs(n[0])<0.16&&n[2]>0.8)?'gold':null);
  seg([3.5,21+yb,7.6],[4.5,15.5+yb,8.6],0.35,0.35,'gold','keys');
  for(const k of [-1,0,1])seg([4.5,15.5+yb,8.6],[4.5+k*1.4,12.8+yb,9.2],0.45,0.35,'gold','keys');
  // 胸元
  e([0,30+yb,1.2],[7.4,6.2,6.2],'gdress','bust',(n)=>{if(n[2]>0.7&&Math.abs(n[0])<0.08)return {s:-0.25};if(n[2]>0.6&&Math.abs(n[0])<0.3&&n[1]>0.55)return 'gpage';return null;});
  e([0,31.5+yb,6.8],1.5,'jewel','brooch');e([0,31.5+yb,6.4],[2.4,2.4,1],'gold','brooch');
  // 羽根のケープ(肩まわり・前はあけて顔にかからない)
  for(let row=0;row<2;row++){const R=row?9.8:8.6,Y=(row?31.5:34.5)+yb,n=row?16:13;
    for(let i=0;i<n;i++){const t=i/n*Math.PI*2+(row?0.2:0);if(Math.sin(t)>(row?0.82:0.55))continue;const c=[Math.cos(t)*R,Y,Math.sin(t)*R*0.82-0.6];
      seg(c,[c[0]*1.1,Y-(row?6.5:5),c[2]*1.1],2.5,1.0,'gcloak','feather',0,(nn)=>(nn[1]<-0.55?'gfeather':{s:0.12+Math.sin(t*5)*0.08}));}}
  // 腕(広い袖)
  const hL=talk?[-8.5,27+yb+talk*4,7+talk*2]:[-6.5,21.5+yb,7.5];
  const hR=walk?[10.5,21+yb,3+Math.sin(ph)*1.5]:[10.5,21.5+yb,3.5];
  for(const [s,h] of [[-1,hL],[1,hR]]){const sh=[s*8.2,33+yb,0];const el=lerp3(sh,h,0.5);el[0]+=s*2.2;el[1]-=1.2;
    seg(sh,el,2.8,3.2,'gcloak','arm'+s,0,fold(5,0.1));seg(el,h,3.2,4.4,'gcloak','arm'+s,0,(n)=>null);
    e(lerp3(el,h,0.92),[4.6,1.3,4.6],'gold','cuff'+s);e(add3(h,[s*0.2,-1.4,0.4]),2.2,'skin','hand'+s);}
  // ランタンの杖(右手)
  const sb=[11.2,0.5,3.6],st=[11.6,52+yb,3.4];
  seg(sb,st,0.9,1.0,'grip','staff',0,(n)=>null);
  for(const y of [22,40])e([sb[0]+(st[0]-sb[0])*y/52,y+yb,3.5],[1.5,0.9,1.5],'gold','staff');
  const cr=[[11.6,52],[13.5,56.5],[17.5,58],[20.5,55.5],[20.8,51.5]];
  for(let i=0;i<cr.length-1;i++)seg([cr[i][0],cr[i][1]+yb,3.4],[cr[i+1][0],cr[i+1][1]+yb,3.4],1.0,0.9,'grip','staff');
  const sw2=Math.sin(ft*Math.PI*2)*(walk?1.6:0.6);const lt=[20.8+sw2,44.5+yb,3.4];
  seg([20.8,51.5+yb,3.4],add3(lt,[0,4.2,0]),0.25,0.25,'gold','chain');
  B.obox(add3(lt,[0,4,0]),[1,0,0],[0,1,0],[2.6,0.7,2.6],0.4,'gold','lantern');
  B.obox(add3(lt,[0,-3.8,0]),[1,0,0],[0,1,0],[2.8,0.8,2.8],0.4,'gold','lantern');
  for(const [dx,dz] of [[-2.3,-2.3],[2.3,-2.3],[-2.3,2.3],[2.3,2.3]])seg(add3(lt,[dx,-3.2,dz]),add3(lt,[dx,3.4,dz]),0.35,0.35,'gold','lantern');
  e(lt,[2.3,3.3,2.3],'gold','lantern',(n)=>n[1]>0.3?[0xfff6d0,1]:[0xffb040,1]);
  e(add3(lt,[0,5.6,0]),1.0,'gold','lantern');
  // 浮かぶ本(左側)
  const bk=[-15,30+yb+Math.sin(ft*Math.PI*2)*1.4+talk*2,5];const op=0.35+talk*0.3;
  for(const s of [-1,1]){const u=[Math.cos(op)*s,Math.sin(op)*0.5,0.35];
    B.obox(add3(bk,[s*3.2*Math.cos(op),Math.sin(op)*1.2,0]),u,[0,0.15,-1],[3.3,0.45,4.4],0.2,'gbook','book',(n)=>(Math.abs(n[2])>0.92||Math.abs(n[0])>0.95)?'gold':{m:'gdress'});
    B.obox(add3(bk,[s*3.0*Math.cos(op),Math.sin(op)*1.2+0.7,0]),u,[0,0.15,-1],[3.0,0.5,4.0],0.1,'gpage','page',(n)=>(Math.abs(Math.sin(n[2]*18))>0.85&&n[1]>0.5)?{s:-0.25}:null);}
  for(let i=0;i<3;i++){const a=ft*Math.PI*2+i*2.1;e(add3(bk,[Math.cos(a)*5.5,3+Math.sin(a*2)*1.5,Math.sin(a)*4]),0.6,'gold','mote',()=>[0x9ef8e0,1]);}
  // 頭(主人公より小さめ・丸顔)
  const hc=[0,43.5+yb,2.2];
  e(hc,[9.4,9.2,9.2],'skin','head',(n)=>{
    for(const s of [-1,1]){const ex=s*0.34,dx=n[0]-ex,dy=n[1]+0.1;const r=Math.hypot(dx,dy*1.05);
      if(n[2]>0.45){
        if(Math.abs(r-0.215)<0.022)return [0xe8c070,0.3];   // 丸めがねのふち
        if(r<0.17){ // やさしい垂れ目(琥珀)
          if(dy>0.07)return 0x2a1a12;
          if(dy>-0.06&&Math.abs(dx)<0.1){if(Math.abs(dx+s*0.04)<0.035&&dy>0.0&&dy<0.06)return [0xffffff,0.3];return dy>0.0?0x6a3410:0xc8862a;}
          return [0xf8eedc,0.1];}}}
    if(n[2]>0.85&&Math.abs(n[0])<0.12&&Math.abs(n[1]+0.1)<0.03)return [0xe8c070,0.3]; // ブリッジ
    if(Math.abs(n[0])<0.09&&n[1]>-0.52&&n[1]<-0.46&&n[2]>0.75)return 0xa85048;
    if(n[2]>0.45&&Math.abs(Math.abs(n[0])-0.55)<0.11&&n[1]<-0.26&&n[1]>-0.4)return 0xf4a090;
    return null;});
  // 前髪(銀緑)・横の髪
  for(const bx of [-5,-2,1,4])seg([bx,hc[1]+7.8,hc[2]+5.2],[bx*1.15+0.8,hc[1]+4.6,hc[2]+8.4],2.3,1.0,'ghair','bang',0,strand);
  for(const s of [-1,1])seg([s*8.2,hc[1]+4,hc[2]+0.5],[s*9.2,hc[1]-6,hc[2]+0.5],2.4,1.3,'ghair','side',0,strand);
  // 三つ編み(右肩から前へ)
  const br=[[6.5,hc[1]-3,hc[2]+1],[8.6,36+yb,6],[8.4,30+yb,8.2],[7.8,24+yb,8.6]];
  for(let i=0;i<br.length-1;i++)B.beads(br[i],br[i+1],2.3-i*0.3,2.0-i*0.3,'ghair','braid',4,strand);
  e(add3(br[3],[0,-1.5,0]),[1.6,1.2,1.6],'gscarf'in PAL?'gscarf':'scarf','ribbon');
  seg(add3(br[3],[0,-2.2,0]),add3(br[3],[-0.4,-6,0.4]),1.4,0.4,'ghair','braid',0,strand);
  // フード(青緑)・ふちの金刺しゅう・後ろへ垂れる先
  e([0,hc[1]+2.6,hc[2]-3.2],[11.4,11.4,10.6],'gcloak','hood',(n)=>{if(n[2]>0.55)return null;return {s:Math.sin(Math.atan2(n[0],n[2])*5)*0.1};});
  {let pv=null;for(let i=0;i<=12;i++){const t=-0.12+i/12*(Math.PI+0.24);const p=[Math.cos(t)*10.6,hc[1]+2+Math.sin(t)*11,hc[2]+3.8-Math.sin(t)*1.4];
    if(pv)seg(pv,p,0.9,0.9,'gold','hoodtrim');pv=p;}}
  seg([0,hc[1]+9,hc[2]-10],[-2.5-sway,hc[1]-4,hc[2]-16],4.2,1.2,'gcloak','hoodtip',0,fold(4,0.1));
  e([-2.5-sway,hc[1]-5,hc[2]-16.2],1.2,'jewel','hoodtip');
  return B.S;}
