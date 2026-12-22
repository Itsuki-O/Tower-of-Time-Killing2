// ひまつぶしの塔2 主人公(一から新規): 関節で組む体+武器ごとの構えと振り
// 座標: y上, +zが体の正面, +xが右手側。足元がy=0。
var HERO3=true;globalThis.MOT3=null;
Object.assign(PAL,{
 h3skin:[0xb06a54,0xe0a084,0xf8cbae,0xffe2cc,0xfff6ee],
 h3hair:[0x0e1228,0x1c2448,0x2c3a70,0x44589e,0x7290d0],
 h3tunic:[0x6e6458,0xa49a88,0xd6cebe,0xefe9de,0xffffff],
 h3vest:[0x0a2432,0x123c52,0x1c5872,0x2a7896,0x4aa0c0],
 h3cape:[0x34080f,0x5c1220,0x8a1e30,0xb63444,0xdc6070],
 h3belt:[0x1c1008,0x382214,0x56361e,0x76502e,0x9a7048],
 h3pants:[0x121018,0x201c2a,0x302a3e,0x443c56,0x5e5476],
 h3boot:[0x1a0e08,0x341e10,0x52321c,0x70482a,0x926640],
 h3glove:[0x160c08,0x2c1a10,0x46301c,0x62462a,0x80603e],
 h3steel:[0x3a4458,0x707e96,0xaab8cc,0xd8e2ee,0xffffff],
 h3wood:[0x2a1608,0x4a2a12,0x6c421e,0x8e5c2c,0xb07c44],
 h3lacq:[0x3a0808,0x641010,0x901c1c,0xb83030,0xe06060],
 h3ink:[0x060608,0x101014,0x1c1c24,0x2a2a36,0x40404e],
});
const V=(x,y,z)=>[x,y,z];const ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];const sc3=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const ln3=(a)=>Math.hypot(a[0],a[1],a[2]);const nz=(a)=>{const l=ln3(a)||1;return [a[0]/l,a[1]/l,a[2]/l];};
const rY=(p,t)=>[p[0]*Math.cos(t)+p[2]*Math.sin(t),p[1],-p[0]*Math.sin(t)+p[2]*Math.cos(t)];
const cx3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function ik(S,H,l1,l2,pole){const d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]];let L=ln3(d);const dir=nz(d);if(L>l1+l2-0.05)L=l1+l2-0.05;const a=(l1*l1+L*L-l2*l2)/(2*L);const h=Math.sqrt(Math.max(0,l1*l1-a*a));
  let p=ad(pole,dir,-dt3(pole,dir));p=nz(p);return ad(ad(S,dir,a),p,h);}
// 顔: 大きめの瞳(青緑)・まゆ・口・ほお
const h3face=(blink,yw)=>(n0)=>{const n=rY(n0,-yw);if(n[2]>0.38){for(const s of [-1,1]){const dx=(n[0]-s*0.34)/0.15,dy=(n[1]+0.06)/0.2;const r2=dx*dx+dy*dy;
    if(blink){if(Math.abs(dy+0.1)<0.25&&Math.abs(dx)<1.05)return 0x1a1020;}
    else if(r2<1){if(Math.hypot(dx+s*0.3,dy-0.4)<0.34)return [0xffffff,0.35];if(Math.hypot(dx-s*0.25,dy+0.5)<0.16)return [0xdaffff,0.3];if(dy>0.45||r2>0.78)return 0x101424;return dy>-0.2?0x16707e:0x4cc8c8;}
    const by=(n[1]-0.27+Math.abs(n[0]-s*0.34)*0.25);if(Math.abs(by)<0.035&&Math.abs(n[0]-s*0.34)<0.17)return 0x1c2448;
    if(Math.hypot((n[0]-s*0.5)/0.12,(n[1]+0.33)/0.06)<1)return 0xf29a8a;}
  if(Math.abs(n[0])<0.07&&Math.abs(n[1]+0.47)<0.025)return 0x7a3030;if(Math.abs(n[0]-0.02)<0.025&&n[1]>-0.33&&n[1]<-0.24&&n[2]>0.85)return {s:-0.15};}
 return null;};
// ---- 武器の構え(待機) ----
const HOLD={
 sword:{R:[8.5,21,4],d:[0.15,-0.55,0.82]}, dagger:{R:[8,22,4],d:[0.1,-0.2,0.97],L:[-8,22,4],dL:[-0.1,-0.2,0.97]},
 spear:{R:[8,24,3],d:[0.08,0.97,0.2]}, bow:{L:[-8.5,23,4],R:[8,21,1]}, gadget:{R:[7.5,23,6],d:[0.05,-0.15,0.99],L:[3,22,7]},
 hammer:{R:[7,31,3],d:[0.15,0.45,-0.88]}, staff:{R:[8.5,24,3],d:[0.05,0.98,0.15]}, brush:{R:[8,26,3],d:[0.3,0.55,-0.78]}};
// ---- 攻撃モーション: [右手, 武器の向き, 追加]×4コマ (spin=四分の一回転の数, two=両手持ちの間隔, lift=跳躍) ----
const K=(R,d,x)=>Object.assign({R,d},x||{});
const MOT={
 sword:[
  [K([11,33,-3],[.55,.35,-.75],{tw:.55,ln:-1}),K([10,31,8],[.75,.1,.65],{tw:.2,ln:1,st:2}),K([-3,30,12],[-.55,0,.85],{tw:-.45,ln:3,st:4}),K([-9,28,6],[-.85,-.15,-.2],{tw:-.55,ln:2,st:4})],
  [K([-7,21,7],[-.45,-.7,.55],{tw:-.5,ln:2,st:3}),K([-1,23,12],[-.1,-.2,1],{tw:-.15,ln:3,st:4}),K([8,36,9],[.35,.75,.55],{tw:.35,ln:1,st:4}),K([9,41,2],[.2,.95,-.2],{tw:.4,ln:-1,st:3})],
  [K([3,49,-1],[.05,.55,-.83],{tw:.15,ln:-3}),K([2,47,7],[0,.97,.25],{ln:-1,st:2}),K([1,25,14],[0,-.3,.95],{ln:6,st:6,cr:3}),K([1,17,12],[0,-.75,.65],{ln:5,st:6,cr:4})],
  [K([7,31,-7],[0,.03,1],{tw:.6,ln:-2,cr:2,L:[-5,32,7]}),K([7,31,-6],[0,.03,1],{tw:.65,ln:-2,cr:3,L:[-5,32,8]}),K([3,32,17],[0,0,1],{tw:-.3,ln:7,st:8,cr:2}),K([4,31,13],[0,.05,1],{tw:-.2,ln:5,st:7,cr:1})]],
 dagger:[
  [K([7,29,0],[0,.1,1],{tw:.3}),K([5,31,11],[0,0,1],{tw:-.1,ln:2,st:3}),K([3,31,15],[0,0,1],{tw:-.25,ln:4,st:4}),K([6,30,5],[0,.1,1],{ln:2,st:3})],
  [K([6,29,4],[0,.2,1],{L:[-10,32,-2],dL:[-.6,.3,-.7],tw:-.4}),K([6,29,4],[0,.2,1],{L:[-8,30,9],dL:[-.6,0,.8],tw:-.2,st:2}),K([7,28,3],[0,.2,1],{L:[4,29,12],dL:[.7,0,.7],tw:.4,ln:3,st:3}),K([7,28,3],[0,.2,1],{L:[8,28,7],dL:[.9,-.1,0],tw:.45,ln:2,st:3})],
  [K([9,38,2],[.4,.8,.4],{L:[-9,38,2],dL:[-.4,.8,.4],ln:-1}),K([6,33,10],[.3,.3,.9],{L:[-6,33,10],dL:[-.3,.3,.9],st:3}),K([-5,25,12],[-.6,-.4,.7],{L:[5,25,12],dL:[.6,-.4,.7],ln:4,st:5}),K([-8,22,8],[-.8,-.5,.3],{L:[8,22,8],dL:[.8,-.5,.3],ln:3,st:5})],
  [0,1,2,3].map(k=>K([11,30,4],[.9,0,.4],{L:[-11,30,4],dL:[-.9,0,.4],spin:k,cr:2}))],
 spear:[
  [K([6,27,-7],[-.05,.08,1],{tw:.45,ln:-1,cr:1,two:10}),K([5,28,2],[-.05,.05,1],{tw:.2,ln:2,st:3,two:10}),K([3,29,11],[-.02,.03,1],{tw:-.2,ln:5,st:6,two:10}),K([5,28,3],[-.05,.05,1],{ln:2,st:4,two:10})],
  [K([6,31,-5],[-.05,-.05,1],{tw:.4,two:10}),K([3,31,12],[-.02,-.05,1],{st:6,ln:5,two:10}),K([5,30,0],[-.05,-.03,1],{tw:.3,st:3,two:10}),K([3,30,13],[-.02,-.03,1],{st:6,ln:5,two:10})],
  [K([9,30,-6],[.85,.05,-.5],{tw:.7,two:9}),K([7,29,4],[.95,0,.3],{tw:.3,st:2,two:9}),K([-3,28,7],[-.7,0,.7],{tw:-.5,st:3,two:9}),K([-6,28,3],[-.95,0,.3],{tw:-.7,st:3,two:9})],
  [K([7,26,-9],[0,.1,1],{tw:.6,ln:-3,cr:4,two:10}),K([7,26,-9],[0,.12,1],{tw:.65,ln:-3,cr:5,two:10}),K([3,29,16],[0,0,1],{ln:8,st:9,cr:2,two:10}),K([3,29,14],[0,0,1],{ln:7,st:9,cr:1,two:10})]],
 bow:[
  [K([0,33,9],null,{L:[-1,33,11],tw:.7}),K([5,34,-1],null,{L:[-1,34,13],tw:.85,draw:1}),K([7,35,-5],null,{L:[-1,34,13],tw:.85,rel:1}),K([6,31,0],null,{L:[-2,32,10],tw:.6})],
  [K([4,34,0],null,{L:[-1,34,13],tw:.8,draw:1}),K([7,35,-4],null,{L:[-1,34,13],tw:.8,rel:1}),K([4,34,0],null,{L:[-1,34,13],tw:.8,draw:1}),K([7,35,-4],null,{L:[-1,34,13],tw:.8,rel:1})],
  [K([2,34,6],null,{L:[-1,34,12],tw:.8}),K([7,35,-4],null,{L:[-1,34,13],tw:.9,ln:-1,draw:1}),K([9,36,-7],null,{L:[-1,34,13],tw:.9,ln:-2,rel:1}),K([6,32,0],null,{L:[-2,32,10],tw:.6})],
  [K([3,36,4],null,{L:[-1,37,12],tw:.8,ln:-2,cr:2,up:.25}),K([8,37,-6],null,{L:[-1,38,12],tw:.9,ln:-2,cr:3,draw:1,up:.25}),K([10,38,-8],null,{L:[-1,38,12],tw:.9,ln:-3,cr:2,rel:1,up:.25}),K([6,32,0],null,{L:[-2,32,10],tw:.6})]],
 gadget:[
  [K([5,30,6],[0,0,1],{L:[2,28,7]}),K([5,31,9],[0,.05,1],{L:[2,29,10],st:2}),K([5,32,4],[0,.3,.95],{L:[2,30,5],ln:-2,fire:1}),K([5,30,6],[0,0,1],{L:[2,28,7]})],
  [K([5,34,5],[0,.7,.7],{L:[2,32,6],ln:-1}),K([5,35,3],[0,.8,.55],{L:[2,33,4],ln:-3,fire:1}),K([5,33,5],[0,.6,.8],{L:[2,31,6],ln:-1}),K([5,30,6],[0,0,1],{L:[2,28,7]})],
  [K([5,29,4],[0,0,1],{L:[2,27,5],cr:2,st:3}),K([5,29,6],[0,0,1],{L:[2,27,7],cr:3,st:3}),K([5,32,0],[0,.35,.94],{L:[2,30,1],ln:-4,cr:2,st:3,fire:1}),K([5,30,4],[0,.05,1],{L:[2,28,5],st:2})],
  [K([5,28,4],[0,0,1],{L:[2,26,5],cr:4,st:4}),K([5,28,5],[0,0,1],{L:[2,26,6],cr:5,st:4}),K([5,32,-2],[0,.4,.92],{L:[2,30,-1],ln:-5,cr:3,st:4,fire:1}),K([5,30,4],[0,.05,1],{L:[2,28,5],st:2})]],
 hammer:[
  [K([10,28,-6],[.6,.3,-.75],{tw:.7,cr:2,two:6}),K([8,27,6],[.85,.05,.5],{tw:.3,st:3,two:6}),K([-4,26,10],[-.6,-.05,.8],{tw:-.5,ln:3,st:4,cr:2,two:6}),K([-8,25,4],[-.85,-.2,-.3],{tw:-.7,st:4,cr:2,two:6})],
  [K([3,40,-6],[0,.55,-.85],{ln:-4,two:6}),K([3,46,-2],[0,.98,.15],{ln:-2,two:6}),K([2,22,10],[0,-.25,.97],{ln:7,st:5,cr:5,two:6}),K([2,18,9],[0,-.6,.8],{ln:7,st:5,cr:6,two:6})],
  [0,1,2,3].map(k=>K([6,27,7],[.85,0,.5],{spin:k,cr:2,two:6})),
  [K([3,30,-5],[0,.4,-.9],{cr:5,two:6}),K([3,50,-2],[0,.9,-.4],{lift:8,two:6}),K([2,30,12],[0,-.2,.98],{lift:3,ln:6,two:6}),K([2,18,10],[0,-.6,.8],{ln:7,st:5,cr:6,two:6})]],
 staff:[
  [K([7,28,0],[0,.6,.8]),K([6,30,8],[0,.35,.94],{ln:2,st:2,glow:1}),K([5,31,11],[0,.25,.97],{ln:3,st:3,glow:1}),K([7,29,4],[0,.7,.7])],
  [K([6,40,0],[0,.95,.3],{L:[-6,38,4],ln:-2}),K([5,46,2],[0,1,0],{L:[-4,46,3],ln:-3,glow:1}),K([5,34,10],[0,.4,.92],{L:[-6,30,6],ln:3,st:3,glow:1}),K([6,31,8],[0,.6,.8])],
  [K([6,42,2],[0,.95,.1],{L:[-3,44,2],ln:-1}),K([5,30,6],[0,.98,-.1],{L:[-2,32,6],cr:2}),K([5,24,6],[0,1,0],{L:[-2,27,6],cr:5,glow:1}),K([5,27,5],[0,1,0],{L:[-2,29,5],cr:3})],
  [K([6,40,0],[0,.9,.3],{L:[-6,40,0],ln:-2}),K([4,52,-1],[0,1,-.05],{L:[-3,52,-1],ln:-4,glow:1}),K([4,54,0],[0,1,0],{L:[-4,50,2],ln:-4,glow:1}),K([5,36,10],[0,.45,.9],{ln:3,st:3,glow:1})]],
 brush:[
  [K([10,36,-2],[.4,.65,-.6],{tw:.5,two:-5}),K([9,32,8],[.7,.2,.65],{tw:.2,st:2,two:-5}),K([-4,29,11],[-.6,-.25,.75],{tw:-.45,ln:3,st:4,two:-5,ink:1}),K([-9,30,4],[-.6,.4,-.6],{tw:-.5,two:-5})],
  [K([5,30,-3],[0,.9,-.4],{ln:-1,two:-5}),K([5,33,6],[0,.5,.86],{st:3,two:-5}),K([4,30,13],[0,-.1,1],{ln:4,st:5,two:-5,ink:1}),K([5,36,8],[0,.9,.4],{ln:2,st:4,two:-5})],
  [0,1,2,3].map(k=>K([9,28,8],[.6,-.4,.7],{spin:k,two:-5,ink:1})),
  [K([9,44,-4],[.3,.8,-.5],{tw:.5,ln:-2,two:-5}),K([7,40,6],[.4,.5,.75],{st:3,two:-5}),K([-2,26,16],[-.3,-.4,.85],{tw:-.4,ln:7,st:8,cr:2,two:-5,ink:1}),K([-6,24,13],[-.6,-.5,.6],{ln:6,st:8,cr:2,two:-5,ink:1})]],
};
// ---- 武器の形 ----
function h3weapon(B,w,R,d,L,dL,k){const {e,seg}=B;d=d||[0,0,1];const up=Math.abs(d[1])>0.9?[1,0,0]:[0,1,0];const cr=nz(cx3(d,up));
 if(w==='sword'){seg(ad(R,d,-3.2),ad(R,d,1.6),1.1,1.1,'h3belt','wpn',0,(n,p)=>Math.sin((p?p[1]+p[2]:0)*2.2)>0.4?{s:-0.2}:null);e(ad(R,d,-4.2),1.5,'gold','wpn');
  seg(ad(ad(R,d,2.2),cr,-4.6),ad(ad(R,d,2.2),cr,4.6),1.1,0.9,'gold','wpn');e(ad(R,d,2.2),1.5,'jewel','wpn');
  seg(ad(R,d,3),ad(R,d,23),1.9,0.55,'h3steel','wpn',0,(n)=>Math.abs(dt3(n,cr))<0.22?{s:-0.22}:(dt3(n,cr)>0.6?{s:0.15}:null));return;}
 if(w==='dagger'){for(const [h,dd] of [[R,d],[L,dL||[0,0,1]]]){const c2=nz(cx3(dd,Math.abs(dd[1])>0.9?[1,0,0]:[0,1,0]));seg(ad(h,dd,-2.4),ad(h,dd,1.2),1.0,1.0,'h3belt','wpn');seg(ad(ad(h,dd,1.4),c2,-2.6),ad(ad(h,dd,1.4),c2,2.6),0.8,0.6,'gold','wpn');seg(ad(h,dd,2.2),ad(h,dd,12.5),1.5,0.3,'h3steel','wpn',0,(n)=>Math.abs(dt3(n,c2))<0.25?{s:-0.2}:null);}return;}
 if(w==='spear'){seg(ad(R,d,-15),ad(R,d,25),1.0,1.0,'h3wood','wpn',0,(n,p)=>Math.sin((p?p[0]+p[1]+p[2]:0)*1.4)>0.85?{s:-0.18}:null);e(ad(R,d,25),[1.6,1.6,1.6],'gold','wpn');
  seg(ad(R,d,26),ad(R,d,35),2.3,0.2,'h3steel','wpn');for(const s of [-1,1])seg(ad(R,d,26),ad(ad(R,d,24),cr,s*3.4),0.9,0.2,'h3steel','wpn');
  for(let i=0;i<3;i++)seg(ad(R,d,24),ad(ad(ad(R,d,23),cr,(i-1)*0.8),[0,-1,0],5),0.6,0.3,'h3cape','wpn');return;}
 if(w==='bow'){const fw=nz(k.aim||[0,0,1]);const bu=nz(ad([0,1,0],fw,0.0));const g=L;const top=ad(ad(g,bu,15),fw,-3.5),bot=ad(ad(g,bu,-14),fw,-3.5);
  const mt=ad(ad(g,bu,8),fw,1.2),mb=ad(ad(g,bu,-7.5),fw,1.2);seg(g,mt,1.4,1.1,'h3wood','wpn');seg(mt,top,1.1,0.6,'h3wood','wpn');seg(g,mb,1.4,1.1,'h3wood','wpn');seg(mb,bot,1.1,0.6,'h3wood','wpn');e(g,[1.7,2.4,1.7],'gold','wpn');e(top,0.9,'gold','wpn');e(bot,0.9,'gold','wpn');
  const pull=(k.draw||k.rel)?(k.draw?R:ad(g,fw,-4)):ad(g,fw,-3);seg(top,pull,0.25,0.25,'h3tunic','wpn');seg(bot,pull,0.25,0.25,'h3tunic','wpn');
  if(k.draw){seg(R,ad(g,fw,7),0.4,0.4,'h3wood','wpn');seg(ad(g,fw,6),ad(g,fw,9),0.9,0.1,'h3steel','wpn');for(const s of [-1,1])seg(ad(R,fw,1),ad(ad(R,fw,3.5),bu,s*1.2),0.5,0.2,'h3cape','wpn');}
  return;}
 if(w==='gadget'){B.obox(ad(R,d,1),cr,[0,1,0],[3.8,4.0,5.6],1.2,'h3belt','wpn',(n)=>Math.abs(n[1])>0.8?'gold':null);seg(ad(R,d,4),ad(R,d,15),2.7,2.4,'h3steel','wpn');e(ad(R,d,15.2),[3.0,3.0,1.4],'gold','wpn');for(const t of [7,11])e(ad(R,d,t),[2.9,2.9,0.7],'gold','wpn');
  e(ad(ad(R,d,-1),[0,1,0],3.6),1.6,'gold','wpn',()=>[0x6af0ff,1]);B.e(ad(ad(R,d,0),cr,3.4),[0.8,2.2,2.2],'gold','wpn');
  if(k.fire){e(ad(R,d,18),[3.2,3.2,3.2],'gold','wpn',()=>[0xfff0b0,1]);e(ad(R,d,21),[2,2,2],'gold','wpn',()=>[0xffb040,1]);}return;}
 if(w==='hammer'){seg(ad(R,d,-3),ad(R,d,21),1.2,1.2,'h3wood','wpn');for(const t of [0,5])e(ad(R,d,t),[1.6,1.6,1.6],'h3belt','wpn');const hd=ad(R,d,22);B.obox(hd,cr,d,[6.8,4.4,4.4],1.4,'h3steel','wpn',(n)=>Math.abs(dt3(n,cr))>0.82?'gold':(Math.abs(dt3(n,d))>0.8?{s:0.1}:null));
  for(const s of [-1,1])e(ad(hd,cr,s*7.2),[0.9,3.4,3.4],'gold','wpn');return;}
 if(w==='staff'){seg(ad(R,d,-16),ad(R,d,19),1.1,1.3,'h3wood','wpn');const top=ad(R,d,21);for(const a of [0,2.1,4.2]){const o=[Math.cos(a)*3,0,Math.sin(a)*3];seg(ad(top,d,-1.5),ad(ad(top,d,3.5),o,1),0.6,0.3,'gold','wpn');}
  e(ad(top,d,3),2.8,'jewel','wpn',k.glow?()=>[0xe0b8ff,1]:null);if(k.glow){e(ad(top,d,3),4.2,'gold','wpn',()=>[0xb080ff,0.55]);}return;}
 if(w==='brush'){seg(ad(R,d,-6),ad(R,d,21),1.7,1.5,'h3lacq','wpn',0,(n,p)=>Math.sin((p?p[0]+p[1]+p[2]:0)*0.9)>0.88?'gold':null);e(ad(R,d,-6.5),[2,2,2],'gold','wpn');for(const t of [4,12])e(ad(R,d,t),[1.9,0.8,1.9],'gold','wpn');
  seg(ad(R,d,21),ad(R,d,24),2.4,2.7,'gold','wpn');seg(ad(R,d,24),ad(R,d,28),3.6,3.2,'h3tunic','wpn');seg(ad(R,d,28),ad(ad(R,d,37),cr,k.ink?-2.5:0),3.2,0.3,'h3ink','wpn');
  if(k.ink)for(let i=0;i<5;i++)e(ad(ad(R,d,32+i*2),cr,-3.5-i*2.6),1.3-i*0.2,'h3ink','wpn');return;}}
// ---- 体を組む ----
function hero3Model(P){const B=builder();const {e,seg}=B;const w=P.w||'sword';
 let bob=0,ln=0,tw=0,cr=0,st=0,lift=0,ph=0,walk=false,blink=false,cape=0,head=0;let R=null,d=null,L=null,dL=null,K0={};
 const hold=HOLD[w]||HOLD.sword;
 if(P.t==='idle'){bob=[0,-0.35,-0.6,-0.35][P.f];cape=P.f/4;blink=P.f===2&&P.s===0;}
 if(P.t==='walk'){walk=true;ph=P.f/8*Math.PI*2;bob=Math.abs(Math.cos(ph))*1.4-0.7;cape=P.f/8;ln=1.5;}
 if(P.t==='dodge'){ln=[5,10,10,3][P.f];cr=[3,6,6,2][P.f];st=[3,7,7,3][P.f];cape=0.5;}
 if(P.t==='hurt'){ln=-5;head=-0.25;cr=1;}
 if(P.t==='sit'){cr=14.5+[0,0.2,0.4,0.2][P.f];ln=1.5;blink=true;head=0.15;cape=P.f/4;}
 if(P.t==='atk'){const k=MOT[w][P.s][P.f];K0=k;R=k.R;d=k.d?nz(k.d):null;L=k.L||null;dL=k.dL?nz(k.dL):null;ln=k.ln||0;tw=k.tw||0;cr=k.cr||0;st=k.st||0;lift=k.lift||0;cape=P.f/4;}
 const Y=bob-cr+lift;
 // 脚
 const hip=[0,22+Y,ln*0.15];
 for(const s of [-1,1]){let fz,fy=lift,fx=s*3.4;
  if(P.t==='sit'){fz=9.5;fy=0;fx=s*4.6;}else if(walk){fz=s*5.2*Math.sin(ph);fy=Math.max(0,s*Math.cos(ph))*3.2;}else{fz=(s<0?st:-st*0.45);if(P.t==='atk'&&Math.abs(tw)>0.3)fz+=s*tw*1.5;}
  if(lift){fy=lift*0.7;fz=s*1.5;}
  const H=[s*3.2,hip[1],hip[2]],ank=[fx*1.05,3.4+fy,fz];const kn=ik(H,ank,10.2,9.6,[0,0.2,1]);
  seg(H,kn,3.2,2.7,'h3pants','leg',0,fold(5,0.08));seg(kn,ank,2.7,2.2,'h3pants','leg');
  seg(ad(ank,[0,3.6,0]),ad(ank,[0,-0.6,0]),2.7,2.6,'h3boot','boot');e(ad(ank,[0,3.8,0]),[3.1,1.0,3.1],'h3boot','boot',()=>({s:0.15}));
  e([ank[0],ank[1]-1.9+0.4,ank[2]+1.5],[2.5,1.7,3.8],'h3boot','boot',(n)=>n[1]<-0.6?{s:-0.3}:(n[2]>0.8?{s:0.12}:null));
  e(ad(ank,[s*2.4,0.6,0.6]),[0.5,1.1,1.1],'gold','boot');}
 const rot=(p)=>{const c=[p[0],p[1],p[2]];const r=rY(c,tw);return r;};
 const T=(p,k=1)=>{const r=rY(p,tw*k);return [r[0],r[1]+Y,r[2]+ln*(p[1]-20)/22];};
 // 腰・すそ(チュニック)
 e([0,22.5+Y,ln*0.2],[6.2,4.2,4.8],'h3pants','hip');
 B.cone([0,24.6+Y,ln*0.3],[0,16.5+Y+(walk?Math.abs(Math.sin(ph))*0.6:0),ln*0.1-(walk?0.6:0)],6.5,8.4,'h3vest','skirt',(n,p)=>{if(p&&p[1]<17.6+Y)return 'gold';const a=Math.atan2(n[0],n[2])-tw*0.5;if(Math.abs(a)<0.1)return 'h3pants';if(Math.abs(Math.abs(a)-0.14)<0.04)return 'gold';return {s:Math.sin(a*8)*0.1};},0.6);
 // 胴(白い下衣+青いベスト)
 const ch=T([0,31.5,0.2]);e(ch,[6.6,7.0,4.9],'h3vest','torso',(n)=>{const a=Math.atan2(n[0],n[2])-tw;if(n[2]>0.2&&Math.abs(Math.sin(a))<0.2)return 'h3tunic';if(n[2]>0.2&&Math.abs(Math.abs(Math.sin(a))-0.22)<0.04)return 'gold';return {s:Math.sin(a*6)*0.07};});
 e(T([0,25.4,0.3]),[6.9,1.5,5.2],'h3belt','belt',(n)=>{const a=Math.atan2(n[0],n[2])-tw;return Math.abs(Math.sin(a))<0.14&&Math.cos(a)>0?'gold':null;});
 e(T([5.6,24,2.6]),[2.0,2.4,1.8],'h3belt','pouch',(n)=>n[1]>0.6?{s:-0.2}:null);
 // 肩・腕
 const shR=T([6.6,36.2,0]),shL=T([-6.6,36.2,0]);
 if(!R){ // 待機・歩き: 武器を構えたまま
  const sw=walk?Math.sin(ph):0;R=hold.R?[hold.R[0],hold.R[1]+Y,hold.R[2]+(w==='bow'?-sw*3.5:-sw*1.2)]:[8.5,21+Y,-sw*4];
  d=hold.d?nz(hold.d):null;L=hold.L?[hold.L[0],hold.L[1]+Y,hold.L[2]+sw*1.2]:[-8.5,21+Y,sw*4.2];dL=hold.dL?nz(hold.dL):null;
  if(P.t==='dodge'){R=[8,24+Y,-4];L=[-8,24+Y,-4];}if(P.t==='sit'){R=[5.5,12+Y+14,10];L=[-5.5,12+Y+14,10];}if(P.t==='hurt'){R=[11,30+Y,-3];L=[-11,31+Y,-3];}}
 else{R=[R[0],R[1]+lift-0,R[2]];}
 if(!L){if(K0.two&&d)L=ad(R,d,K0.two);else{const sw=P.t==='atk'?-tw:0;L=[-8+sw*2,25+Y,4-sw*3];}}
 if(K0.two&&d&&!K0.L)L=ad(R,d,K0.two);
 if(w==='gadget'&&!K0.L&&P.t!=='atk'&&hold.L)L=[hold.L[0],hold.L[1]+Y,hold.L[2]];
 for(const [sh,h,s] of [[shR,R,1],[shL,L,-1]]){const el=ik(sh,h,8.2,7.6,[s*0.7,-0.6,-0.4]);
  seg(sh,el,2.6,2.3,'h3tunic','arm',0,fold(4,0.1));seg(el,h,2.3,2.0,'h3tunic','arm');e(ad(lerpv(el,h,0.78),[0,0,0]),[2.6,1.8,2.6],'h3belt','bracer',(n)=>Math.abs(n[1])>0.7?'gold':null);e(h,2.25,'h3glove','hand');}
 // ケープ(肩掛け)+後ろの長いすそ
 const nk=T([0,39.2,0.2]);B.cone(nk,T([0,34.6,-0.3]),4.4,8.6,'h3cape','cape',(n,p)=>{const a=Math.atan2(n[0],n[2])-tw;if(p&&p[1]<35.4+Y+Math.abs(Math.sin(a*5))*0.6)return 'gold';return {s:Math.sin(a*7)*0.1};},0.5);
 e(T([0,37,5.2]),[1.6,1.6,1.0],'gold','clasp');e(T([0,37,5.9]),0.9,'jewel','clasp');e(T([0,38.6,-4.4]),[5.2,3.0,3.0],'h3cape','hood');
 const fl=Math.sin(cape*Math.PI*2);const back=(walk?3:0)+(P.t==='dodge'?6:0)+(P.t==='atk'?Math.abs(ln)*0.4:0);
 for(const s of [-1,1]){const a=T([s*2.6,35,-4.2]);const b=[a[0]+s*1.4-fl*0.6,19+Y+back*0.8,a[2]-4.5-back-fl*0.8];seg(a,b,3.0,3.6,'h3cape','tail',0,(n,p)=>(p&&p[1]<20.4+Y+back*0.8)?'gold':{s:Math.sin(n[0]*7)*0.12});}
 // 首と頭
 const HY=(globalThis.VIEWA>0.5&&globalThis.VIEWA<2)?globalThis.HEADYAW||0:0;const hc=T([0,46.2,1.2+head*-4],0.6);seg(T([0,38,0.3]),ad(hc,[0,-6,-1]),2.2,2.0,'h3skin','neck');
 e(hc,[8.2,8.0,7.9],'h3skin','head',h3face(blink,tw*0.6+HY));
 // 髪(紺): 後ろの塊・前髪・横髪・アホ毛・結んだ尻尾+赤いリボン
 const H=(p)=>ad(hc,rY(p,tw*0.6+HY));
 e(H([0,2.4,-2.6]),[9.0,8.6,8.2],'h3hair','hair',strand);
 for(const [bx,len] of [[-6,6.5],[-3.2,5.2],[-0.4,6.2],[2.6,5.4],[5.4,6.6]])seg(H([bx,8.2,4.6]),H([bx*1.08+0.6,8.2-len,8.0]),2.5,0.8,'h3hair','bang',0,strand);
 for(const s of [-1,1])seg(H([s*7.8,4,-0.6]),H([s*8.2,-6,0.2]),2.4,0.8,'h3hair','side',0,strand);
 seg(H([0,10.6,1]),H([2.8,15.5,-1.5]),1.4,0.3,'h3hair','ahoge');seg(H([2.8,15.5,-1.5]),H([4.8,14,0]),0.5,0.2,'h3hair','ahoge');
 const tb=H([0,2,-9]);e(tb,[1.8,1.8,1.6],'h3cape','ribbon');for(const s of [-1,1])e(ad(tb,[s*2,0.3,-0.4]),[1.6,1.1,0.8],'h3cape','ribbon');
 const tf=fl*1.2+(walk?2:0)+(P.t==='atk'?-tw*3:0);seg(tb,[tb[0]-tf*0.4,tb[1]-6,tb[2]-3-back*0.4],2.2,1.6,'h3hair','tail',0,strand);seg([tb[0]-tf*0.4,tb[1]-6,tb[2]-3-back*0.4],[tb[0]-tf,tb[1]-12,tb[2]-4.5-back*0.6],1.6,0.4,'h3hair','tail',0,strand);
 // 武器
 if(P.t==='sit'){h3weapon(B,'hero',[11,1.2,-2],[0.1,0.05,1],null,null,{});}
 else if(P.t!=='dodge'&&P.t!=='hurt'){const k=Object.assign({},K0);if(w==='bow'){k.aim=K0.up?[0,K0.up,1]:[0,0,1];if(P.t!=='atk'){const g=L;const top=ad(g,[0,15,0]),bot=ad(g,[0,-14,0]);seg(g,ad(g,[0,8,1.5]),1.4,1.1,'h3wood','wpn');seg(ad(g,[0,8,1.5]),top,1.1,0.6,'h3wood','wpn');seg(g,ad(g,[0,-7.5,1.5]),1.4,1.1,'h3wood','wpn');seg(ad(g,[0,-7.5,1.5]),bot,1.1,0.6,'h3wood','wpn');seg(top,bot,0.25,0.25,'h3tunic','wpn');e(g,[1.7,2.4,1.7],'gold','wpn');}else h3weapon(B,w,R,d,L,dL,k);}
  else h3weapon(B,w,R,d||[0,0,1],L,dL,k);}
 // 矢筒(弓のとき)
 if(w==='bow'){seg(T([-3,40,-5.5]),T([4,24,-6]),2.2,2.0,'h3belt','quiver');for(let i=0;i<3;i++)seg(T([-3+i*1.2,40,-5.5]),T([-4+i*1.4,45,-6]),0.4,0.4,'h3tunic','arrow');}
 return B.S;}
function lerpv(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
const _hm3=heroModel;heroModel=function(P){if(!HERO3)return _hm3(P);return hero3Model(P);};


// ===== 塔で見つかる武器(15種+英雄剣) =====
Object.assign(PAL,{h3gold2:[0x6a4808,0xa87818,0xe0aa30,0xffd870,0xfff6c8],h3blue:[0x10204a,0x1c3a7a,0x2c5ab0,0x4a80d8,0x80b0ff],h3jade:[0x0a3a2a,0x145a40,0x208a60,0x40b080,0x80e0b0],h3hero:[0x8a7a40,0xc8b870,0xf0e8b0,0xfffbe0,0xffffff],h3rose:[0x5a0a2a,0x8a1a44,0xc02a5a,0xe85a80,0xffa0b8]});
const CP=(a)=>JSON.parse(JSON.stringify(a));
MOT.katana=[CP(MOT.sword[1]),CP(MOT.sword[0]),CP(MOT.sword[2]),[K([-4,24,2],[-.2,-.3,-.9],{tw:-.6,cr:4}),K([-4,24,2],[-.25,-.3,-.9],{tw:-.65,cr:5}),K([8,30,12],[.9,0,.4],{tw:.5,ln:6,st:8,cr:2}),K([10,32,4],[.8,.2,-.4],{tw:.55,ln:5,st:8,cr:1})]];
MOT.axe=CP(MOT.hammer);MOT.scythe=CP(MOT.hammer).map(s=>s.map(k=>Object.assign(k,{two:9})));MOT.scythe[0]=CP(MOT.spear[2]);MOT.scythe[1]=CP(MOT.spear[2]).reverse();
MOT.whip=CP(MOT.brush).map(s=>s.map(k=>{delete k.two;return k;}));MOT.fist=CP(MOT.dagger);MOT.fist[3]=[K([3,22,8],[0,1,0],{cr:4,L:[-6,30,6]}),K([3,20,8],[0,1,0],{cr:5,L:[-6,30,6]}),K([3,48,9],[0,1,0],{ln:2,lift:4,L:[-6,32,4]}),K([4,40,6],[0,1,0],{lift:2,L:[-6,30,4]})];
MOT.chakram=CP(MOT.sword);MOT.boomerang=CP(MOT.sword);MOT.tome=CP(MOT.staff);MOT.bell=CP(MOT.staff);MOT.fan=CP(MOT.brush).map(s=>s.map(k=>{delete k.two;return k;}));
MOT.gunlance=CP(MOT.spear);MOT.umbrella=CP(MOT.spear);MOT.kusari=CP(MOT.dagger);MOT.shield=CP(MOT.gadget);MOT.harp=CP(MOT.bow);MOT.hero=CP(MOT.sword);
Object.assign(HOLD,{katana:{R:[-3,25,3],d:[-.2,-.35,-.9]},axe:{R:[7,31,3],d:[.15,.45,-.88]},scythe:{R:[8,24,3],d:[.08,.97,.2]},whip:{R:[8.5,22,4],d:[.2,-.7,.6]},fist:{R:[7,28,6],d:[0,0,1],L:[-7,28,6]},
 chakram:{R:[8.5,24,4],d:[0,1,0]},boomerang:{R:[8.5,24,4],d:[0,1,0]},tome:{R:[8.5,24,3],d:[0,.98,.15],L:[-6,28,7]},bell:{R:[8.5,24,3],d:[.05,.98,.15]},fan:{R:[8.5,26,5],d:[.1,.8,.5]},gunlance:{R:[8,24,3],d:[.08,.97,.2]},
 umbrella:{R:[8,24,3],d:[.1,.97,.1]},kusari:{R:[8,22,4],d:[.1,-.2,.97],L:[-8,22,4],dL:[-.1,-.2,.97]},shield:{R:[7.5,25,6],d:[0,.2,1],L:[3,22,7]},harp:{L:[-8.5,25,5],R:[-2,27,6]},hero:{R:[8.5,21,4],d:[.15,-.55,.82]}});
const _w0=h3weapon;h3weapon=function(B,w,R,d,L,dL,k){const {e,seg}=B;d=d||[0,0,1];const up=Math.abs(d[1])>0.9?[1,0,0]:[0,1,0];const cr=nz(cx3(d,up));
 if(w==='katana'){seg(ad(R,d,-3.5),ad(R,d,1.5),1.0,1.0,'h3ink','wpn',0,(n,p)=>Math.sin((p?p[1]+p[2]:0)*2.4)>0.4?'h3gold2':null);B.e(ad(R,d,2),[2.2,0.6,2.2],'gold','wpn');seg(ad(R,d,2.6),ad(ad(R,d,25),cr,-1.2),1.3,0.35,'h3steel','wpn',0,(n)=>dt3(n,cr)<-0.4?{s:0.2}:null);return;}
 if(w==='axe'){seg(ad(R,d,-3),ad(R,d,22),1.2,1.1,'h3wood','wpn');const hd=ad(R,d,20);B.obox(ad(hd,cr,3.2),cr,d,[3.4,4.8,0.9],0.6,'h3steel','wpn',(n)=>Math.abs(dt3(n,d))>0.85?{s:0.25}:null);e(hd,[1.6,1.6,1.6],'gold','wpn');return;}
 if(w==='scythe'){seg(ad(R,d,-14),ad(R,d,24),1.0,1.0,'h3ink','wpn');const top=ad(R,d,24);const p1=ad(ad(top,cr,-6),d,1.5),p2=ad(ad(top,cr,-12),d,-2.5);seg(top,p1,1.6,1.2,'h3steel','wpn');seg(p1,p2,1.2,0.2,'h3steel','wpn');e(top,1.6,'jewel','wpn');return;}
 if(w==='whip'){seg(ad(R,d,-2),ad(R,d,3),1.0,1.0,'h3belt','wpn');let p=ad(R,d,3);const ext=(k.ink||P_ATK)?1:0.45;for(let i=0;i<12;i++){const q=ad(ad(p,d,2.4*ext+0.6),[0,-1,0],ext<1?1.2:0.15*i*0.3);seg(p,q,0.7-i*0.04,0.66-i*0.04,'h3belt','wpn');p=q;}return;}
 if(w==='fist'){for(const h of [R,L]){e(h,[2.9,2.6,2.9],'h3belt','wpn',(n)=>n[2]>0.5?'h3steel':null);e(ad(h,[0,1.6,0]),[2.6,0.7,2.6],'gold','wpn');}return;}
 if(w==='chakram'||w==='boomerang'){const c=ad(R,d,3);if(w==='chakram'){for(let i=0;i<14;i++){const a=i/14*Math.PI*2,b=(i+1)/14*Math.PI*2;const pa=ad(ad(c,cr,Math.cos(a)*4.5),d,Math.sin(a)*4.5),pb=ad(ad(c,cr,Math.cos(b)*4.5),d,Math.sin(b)*4.5);seg(pa,pb,0.8,0.8,'h3steel','wpn');}e(c,[1.2,1.2,1.2],'h3blue','wpn');}
   else{seg(ad(c,cr,-5),c,1.3,1.4,'h3wood','wpn');seg(c,ad(ad(c,d,4.5),cr,2),1.4,1.1,'h3wood','wpn');e(c,1.4,'gold','wpn');}return;}
 if(w==='tome'){const b=L||ad(R,[0,0,0],1);B.obox(ad(b,[0,1,2]),[1,0,0],[0,0.4,-1],[4.5,0.9,5.6],0.4,'h3blue','wpn',(n)=>Math.abs(n[0])>0.9?'gold':null);B.obox(ad(b,[0,1.9,2]),[1,0,0],[0,0.4,-1],[4.1,0.6,5.2],0.2,'h3tunic','wpn');if(k.glow)e(ad(R,d,4),3,'gold','wpn',()=>[0xb0d8ff,0.7]);e(ad(R,[0,0,0]),1.4,'h3blue','wpn',()=>[0x9ad0ff,1]);return;}
 if(w==='bell'){seg(ad(R,d,-15),ad(R,d,18),1.0,1.0,'h3lacq','wpn');const top=ad(R,d,19);for(const a of [-1,0,1]){const b=ad(ad(top,cr,a*3),d,-Math.abs(a)*1.5);seg(top,b,0.3,0.3,'gold','wpn');e(ad(b,d,-1.5),2.1,'gold','wpn',(n)=>n[1]<-0.5?{s:-0.3}:null);}if(k.glow)e(top,4.6,'gold','wpn',()=>[0xfff0a0,0.5]);return;}
 if(w==='fan'){seg(ad(R,d,-2),ad(R,d,2),0.9,0.9,'h3ink','wpn');for(let i=0;i<9;i++){const a=-0.9+i*0.225;const dir=nz(ad(sc3(d,Math.cos(a)),cr,Math.sin(a)));seg(ad(R,d,1),ad(R,dir,14),0.5,1.6,i%2?'h3jade':'h3tunic','wpn');}return;}
 if(w==='gunlance'){seg(ad(R,d,-6),ad(R,d,26),1.6,1.4,'h3steel','wpn',0,(n)=>Math.abs(dt3(n,cr))<0.3?{s:-0.15}:null);B.obox(ad(R,d,-2),cr,d,[2.6,3,5],0.8,'h3belt','wpn');seg(ad(R,d,26),ad(R,d,32),1.8,0.2,'h3steel','wpn');e(ad(R,d,24),[2.1,2.1,1],'gold','wpn');if(k.fire){e(ad(R,d,34),[3.4,3.4,3.4],'gold','wpn',()=>[0xffe0a0,1]);}return;}
 if(w==='umbrella'){seg(ad(R,d,-6),ad(R,d,22),0.7,0.7,'h3wood','wpn');const open=!!k.glow||(k.spin!==undefined);B.cone(ad(R,d,22),ad(R,d,open?16:10),open?1:1,open?11:3,'h3rose','wpn',(n,p)=>Math.sin(Math.atan2(n[0],n[2])*8)>0.8?{s:-0.2}:null,0.2);return;}
 if(w==='kusari'){seg(ad(R,d,-2),ad(R,d,4),0.9,0.9,'h3wood','wpn');const t=ad(R,d,4);seg(t,ad(ad(t,cr,-4),d,1),0.9,0.2,'h3steel','wpn');const hL=L||R;for(let i=0;i<6;i++){e(lerpv(R,hL,i/6),0.5,'h3steel','wpn');}e(ad(hL,[0,-3,0]),1.4,'h3steel','wpn');return;}
 if(w==='shield'){B.obox(ad(R,d,2),cr,[0,1,0],[7,10,1.2],1.2,'h3blue','wpn',(n)=>Math.abs(n[1])>0.8||Math.abs(dt3(n,cr))>0.85?'gold':(Math.abs(n[1])<0.12?'h3steel':null));e(ad(R,d,3.4),[2,2,0.8],'gold','wpn');return;}
 if(w==='harp'){const g=L;for(let i=0;i<10;i++){const a=i/10*Math.PI*1.2-0.2,b=(i+1)/10*Math.PI*1.2-0.2;seg(ad(g,[Math.cos(a)*-4,8+Math.sin(a)*8,2]),ad(g,[Math.cos(b)*-4,8+Math.sin(b)*8,2]),0.9,0.9,'gold','wpn');}seg(g,ad(g,[0,16,2]),0.9,0.9,'gold','wpn');for(let i=0;i<4;i++)seg(ad(g,[-1-i,2+i,2]),ad(g,[-1-i,13-i,2]),0.2,0.2,'h3tunic','wpn');return;}
 if(w==='hero'){seg(ad(R,d,-3.5),ad(R,d,1.6),1.2,1.2,'h3blue','wpn');e(ad(R,d,-4.4),1.6,'gold','wpn');seg(ad(ad(R,d,2.2),cr,-5.6),ad(ad(R,d,2.2),cr,5.6),1.3,1.0,'gold','wpn');e(ad(R,d,2.2),1.7,'jewel','wpn',()=>[0x9ae8ff,1]);
   seg(ad(R,d,3),ad(R,d,27),2.4,0.6,'h3hero','wpn',0,(n)=>Math.abs(dt3(n,cr))<0.2?[0xfff6d0,0.6]:null);e(ad(R,d,15),[3.6,13,3.6],'gold','wpn',()=>[0xfff0a0,0.25]);return;}
 return _w0(B,w,R,d,L,dL,k);};
var P_ATK=false;const _m3=hero3Model;hero3Model=function(P){P_ATK=P.t==='atk';return _m3(P);};
globalThis.MOT3=MOT;
// 元英雄(屋上のボス): 銀の髪・黒鉄の鎧・破れた外套・ひびの入った額冠
var EXHERO=false;const _m4=hero3Model;hero3Model=function(P){const S=_m4(P);if(!EXHERO)return S;const B=builder();B.S=S;const {e,seg}=B;const Y=0;
 for(const s of [-1,1]){e([s*7.4,37,0],[3.6,2.6,3.8],'h3vest','pauldron',(n)=>n[1]>0.6?'gold':{s:0.1});e([s*7.8,35.4,0],[3.4,1.2,3.6],'h3steel','pauldron');}
 for(let i=0;i<9;i++){const a=(i-4)*0.32;e([Math.sin(a)*8.2,52.6+Math.cos(a)*0.6,1.2+Math.cos(a)*7.4],[1.1,0.9,1.1],'gold','circlet');}e([0,53.2,9],[1.2,1.6,0.8],'jewel','circlet',()=>[0x9ae8ff,1]);
 return B.S;};
globalThis.setEx=function(){Object.assign(PAL,{h3hair:[0x6a6e80,0x9aa0b8,0xc8ccdc,0xe8ecf6,0xffffff],h3vest:[0x0a0c16,0x161a2a,0x242a40,0x363e5a,0x4e587a],h3cape:[0x10081e,0x1e1036,0x2e1a52,0x46287a,0x6a40a8],h3tunic:[0x3a3a48,0x5a5a6a,0x7a7a8c,0x9a9aaa,0xc0c0cc],h3pants:[0x08080c,0x12121a,0x1e1e2a,0x2a2a3a,0x3a3a50]});EXHERO=true;};
