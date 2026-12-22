var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n={device:`pc`,init(){let e=matchMedia(`(pointer:coarse)`).matches,t=Math.min(screen.width,screen.height)<820;this.device=e&&(t||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent))?`mobile`:`pc`,new URLSearchParams(location.search).get(`device`)===`mobile`&&(this.device=`mobile`),new URLSearchParams(location.search).get(`device`)===`pc`&&(this.device=`pc`),document.body.classList.add(this.device);let n=()=>document.body.classList.toggle(`portrait`,innerHeight>innerWidth);addEventListener(`resize`,n),n()},get mobile(){return this.device===`mobile`}},r=t({Save:()=>o}),i=`t2.save.v1`,a={sp:30,nodes:[`core`],weapon:`sword`,bestFloor:0,firstClear:!1,hasKey:!1,seenNews:[],kills:0,runs:0,pet:null,petLv:{},weapons:[],bestBase:0,bestEndless:0,roofClear:!1,petsMet:[],mem:{dodge:0,far:0,near:0,runs:0},settings:{bgm:.6,se:.8,shake:!0,quality:`auto`,keys:{},dmgNum:!0,blur:!0,bright:1,textSpeed:1,btnScale:1,btnAlpha:1,leftHand:!1,stickFixed:!1,vibrate:!0},dex:{},seenIntro:!1,wn:{},wm:{},wl:{},ach:{},cnt:{},skin:`base`,wskin:{},title:``},o={d:structuredClone(a),load(){try{let e=localStorage.getItem(i);if(e){let t=JSON.parse(e);this.d=Object.assign(structuredClone(a),t),this.d.settings=Object.assign(structuredClone(a.settings),t.settings||{}),t.runs>0&&t.seenIntro===void 0&&(this.d.seenIntro=!0)}}catch{}return this.d},write(){try{localStorage.setItem(i,JSON.stringify(this.d))}catch{}},reset(){this.d=structuredClone(a),this.write()}},s=t({WT:()=>c}),c={data:{},async load(e){try{this.data=await(await fetch(e+`data/wtree.json`)).json()}catch{this.data={}}},tree(e){return this.data[e]},node(e,t){return this.data[e]?.nodes.find(e=>e.id===t)},owned(e){let t=o.d.wn||={};if(!t[e]){t[e]=[`root`];let n=this.data[e];if(n)for(let r of n.nodes)r.free&&t[e].push(r.id)}return t[e]},has(e,t){return this.owned(e).includes(t)},pts(e){let t=o.d.wm||={};return t[e]===void 0&&(t[e]=4),t[e]},addPts(e,t){this.pts(e),o.d.wm[e]+=t},avail(e,t){let n=this.owned(e);return!n.includes(t.id)&&t.req.every(e=>n.includes(e))&&!(t.ex||[]).some(e=>n.includes(e))},unlock(e,t){let n=this.node(e,t);if(!n||!this.avail(e,n)||this.pts(e)<n.cost)return!1;o.d.wm[e]-=n.cost,this.owned(e).push(t);let r=this.load_(e);if(n.k===`skill`){let e=r.sk.indexOf(null);e>=0?r.sk[e]=t:r.sk.length<4&&r.sk.push(t)}return n.k===`ougi`&&!r.ou&&(r.ou=t),o.write(),!0},load_(e){let t=o.d.wl||={};if(!t[e]){let n=this.owned(e).filter(t=>this.node(e,t)?.k===`skill`).slice(0,4);for(;n.length<4;)n.push(null);t[e]={sk:n,ou:null}}return t[e]},equip(e,t,n){let r=this.load_(e),i=r.sk.indexOf(n);n&&i>=0&&(r.sk[i]=r.sk[t]),r.sk[t]=n,o.write()},skill(e,t){let n=this.node(e,t);if(!n||!n.t)return null;let r={...n.t},i=n.cd||6;for(let n of this.data[e].nodes)n.k===`up`&&n.tgt===t&&this.has(e,n.id)&&Object.assign(r,n.up);return{n,t:r,cd:i}},passives(e){return this.data[e]?this.data[e].nodes.filter(t=>(t.k===`pass`||t.k===`key`&&t.t)&&this.has(e,t.id)):[]},stats(e){let t={atk:1,aspd:1,crit:0,critd:0,hp:0,def:0,spd:1,dodge:1,cdr:1,reach:1};if(!this.data[e])return t;for(let n of this.data[e].nodes){if(!n.stat||!this.has(e,n.id))continue;let r=n.stat,i=r.add||{},a=r.mul||{};t.atk*=a.atk||1,t.aspd*=a.atkSpd||1,t.crit+=i.crit||0,t.critd+=i.critMul||0,t.hp+=i.maxHp||0,t.def+=(i.def||0)*.03,t.spd*=a.moveSpd||1,t.dodge*=a.dodgeRech||1,t.cdr*=a.cdr||1,t.reach*=r.reachMul||1}return t}},l=[{id:`base`,name:`いつもの旅装`,desc:`塔に迷いこんだときの服。`,hue:[0,1,1,0]},{id:`sky`,name:`空色の旅装`,desc:`晴れた日の空の色。`,hue:[.1,1,1.05,3]},{id:`rose`,name:`紅の装い`,desc:`情熱の赤。`,hue:[.47,1.1,1,3]},{id:`forest`,name:`森の狩人`,desc:`木漏れ日の緑。`,hue:[-.2,.9,.95,3]},{id:`night`,name:`夜の帳`,desc:`星を縫いこんだ深い藍。`,hue:[.68,.6,.72,4]},{id:`silver`,name:`白銀の騎士`,desc:`光を返す白い装束。`,hue:[.6,.12,1.25,4]},{id:`gold`,name:`黄金の勇者`,desc:`頂を目指す者の色。`,hue:[.12,.85,1.1,4]},{id:`shadow`,name:`影法師`,desc:`自分の影をまとう。`,hue:[.75,.25,.5,4]},{id:`sakura`,name:`桜の舞`,desc:`春の花びらの色。`,hue:[.93,.55,1.15,4]},{id:`ember`,name:`熾火`,desc:`燃え残る炎の色。`,hue:[.04,1,.95,4]},{id:`deep`,name:`深海`,desc:`水没神殿の底の青。`,hue:[.55,.9,.75,4]},{id:`exhero`,name:`元英雄の写し`,desc:`頂で眠っていた人と同じ色。`,hue:[.7,.55,.85,4]}],u=[{id:`def`,name:`武器そのまま`,col:null},{id:`fire`,name:`炎の軌跡`,col:0xff6a3a},{id:`ice`,name:`氷の軌跡`,col:9103615},{id:`thunder`,name:`雷の軌跡`,col:0xfff06a},{id:`sakura`,name:`桜の軌跡`,col:0xffa8c8},{id:`dark`,name:`闇の軌跡`,col:0x9a6aff},{id:`gold`,name:`黄金の軌跡`,col:0xffd84a},{id:`star`,name:`星の軌跡`,col:0xe8f0ff},{id:`jade`,name:`翠の軌跡`,col:5963696}],d=e=>o.d.cnt?.[e]||0,f=()=>Object.keys(o.d.dex||{}).length,p=()=>Object.values(o.d.wn||{}).reduce((e,t)=>e+t.length,0),m=()=>Object.entries(o.d.wn||{}).reduce((e,[t,n])=>e+n.filter(e=>e.endsWith(`_O`)).length,0),h=(e,t,n,r,i,a)=>({id:e,name:t,desc:n,prog:r,goal:i,rw:a}),g=[h(`first`,`はじめの一歩`,`塔に挑む`,()=>o.d.runs,1,{title:`迷いこんだ者`,sp:10}),h(`f10`,`十の階段`,`第10層に着く`,()=>o.d.bestFloor,10,{skin:`sky`,title:`階段を数える者`}),h(`f25`,`水の底から`,`第25層に着く`,()=>o.d.bestFloor,25,{skin:`deep`,sp:30}),h(`f50`,`塔の半ば`,`第50層に着く`,()=>o.d.bestFloor,50,{skin:`rose`,title:`中腹の旅人`}),h(`f75`,`星の海`,`第75層に着く`,()=>o.d.bestFloor,75,{wcol:`star`,sp:60}),h(`f100`,`王の間`,`第100層の主を倒す`,()=>o.d.bestFloor,100,{skin:`gold`,title:`玉座を越えた者`}),h(`roof`,`頂の静けさ`,`屋上で眠る人と手合わせする`,()=>+!!o.d.roofClear,1,{skin:`exhero`,title:`英雄を継ぐ者`}),h(`b50`,`地下の影`,`地下の塔で第50層に着く`,()=>o.d.bestBase,50,{skin:`shadow`,title:`影を歩む者`}),h(`b100`,`地の底`,`地下の塔の第100層を越える`,()=>o.d.bestBase,100,{wcol:`dark`,title:`深淵を見た者`}),h(`e30`,`果てなき道`,`エンドレスで第30層に着く`,()=>o.d.bestEndless,30,{skin:`silver`,title:`果てを知らぬ者`}),h(`k100`,`百の敵`,`敵を100体倒す`,()=>o.d.kills,100,{wcol:`fire`,sp:20}),h(`k1000`,`千の敵`,`敵を1000体倒す`,()=>o.d.kills,1e3,{skin:`ember`,title:`千人斬り`}),h(`k5000`,`万に迫る`,`敵を5000体倒す`,()=>o.d.kills,5e3,{wcol:`gold`,title:`伝説の剣客`}),h(`boss10`,`主を討つ者`,`層の主を10体倒す`,()=>d(`boss`),10,{wcol:`thunder`,sp:40}),h(`boss50`,`主殺し`,`層の主を50体倒す`,()=>d(`boss`),50,{title:`主殺し`,sp:120}),h(`ougi1`,`奥義、解き放つ`,`奥義を1回使う`,()=>d(`ougi`),1,{title:`奥義を知る者`,sp:20}),h(`ougi50`,`極みの道`,`奥義を50回使う`,()=>d(`ougi`),50,{wcol:`jade`,title:`極みの使い手`}),h(`skill100`,`技の冴え`,`技を100回使う`,()=>d(`skill`),100,{wcol:`ice`,sp:30}),h(`skill1000`,`技の鬼`,`技を1000回使う`,()=>d(`skill`),1e3,{title:`技の鬼`}),h(`dodge500`,`見切り上手`,`回避を500回する`,()=>d(`dodge`),500,{skin:`forest`,title:`風のような`}),h(`dmg1m`,`百万の一撃`,`与えたダメージの合計が100万`,()=>d(`dmg`),1e6,{title:`破壊の化身`,sp:100}),h(`learn30`,`学びの徒`,`技の書の項目を30個習得する`,p,30,{sp:40}),h(`learn150`,`技の書を読み解く者`,`技の書の項目を150個習得する`,p,150,{title:`技の書の主`}),h(`ougiAll3`,`三つの奥義`,`奥義を3つ習得する`,m,3,{skin:`night`,sp:50}),h(`dex50`,`図鑑づくり`,`図鑑に50体の敵を載せる`,f,50,{sp:40}),h(`dex200`,`博物学者`,`図鑑に200体の敵を載せる`,f,200,{skin:`sakura`,title:`博物学者`}),h(`dex500`,`塔のすべて`,`図鑑を500体まで埋める`,f,500,{wcol:`sakura`,title:`塔の語り部`}),h(`pets6`,`お供の友`,`お供に6種出会う`,()=>(o.d.petsMet||[]).length,6,{sp:30}),h(`pets12`,`みんな友だち`,`お供12種すべてに出会う`,()=>(o.d.petsMet||[]).length,12,{title:`お供に好かれる者`}),h(`weap8`,`武器収集家`,`武器を8種そろえる`,()=>8+(o.d.weapons||[]).filter(e=>e!==`hero`).length,16,{sp:60}),h(`weapAll`,`武器庫の主`,`すべての武器を手に入れる`,()=>(o.d.weapons||[]).length,13,{title:`武器庫の主`}),h(`runs20`,`七転び八起き`,`20回挑む`,()=>o.d.runs,20,{sp:50}),...[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`].map(e=>h(`mw_`+e,{sword:`剣`,dagger:`双短剣`,spear:`槍`,bow:`弓`,gadget:`機巧`,hammer:`大鎚`,staff:`杖`,brush:`筆`}[e]+`の達人`,`その武器で敵を300体倒す`,()=>d(`kill_`+e),300,{title:{sword:`剣聖`,dagger:`影の刃`,spear:`槍の名手`,bow:`百発百中`,gadget:`機巧師`,hammer:`大地を砕く者`,staff:`大魔導`,brush:`絵師の極み`}[e],sp:40}))],_={pending:[],check(e){let t=o.d.ach||={};for(let n of g)t[n.id]||n.prog()>=n.goal&&(t[n.id]=Date.now(),n.rw.sp&&(o.d.sp+=n.rw.sp),e?.(n));o.write()},has(e){return!!o.d.ach?.[e]},skinOpen(e){return e===`base`||g.some(t=>t.rw.skin===e&&this.has(t.id))},wcolOpen(e){return e===`def`||g.some(t=>t.rw.wcol===e&&this.has(t.id))},titles(){return g.filter(e=>e.rw.title&&this.has(e.id)).map(e=>e.rw.title)},skin(){return l.find(e=>e.id===o.d.skin)||l[0]},wcol(e,t){let n=o.d.wskin?.[e],r=u.find(e=>e.id===n);return r&&r.col!==null?r.col:t}},v=1e3,y=1001,b=1002,x=1003,S=1004,C=1005,w=1006,T=1007,E=1008,D=1009,O=1010,k=1011,A=1012,j=1013,ee=1014,M=1015,te=1016,ne=1017,re=1018,ie=1020,ae=35902,oe=35899,se=1021,N=1022,ce=1023,le=1026,ue=1027,de=1028,fe=1029,pe=1030,me=1031,he=1033,ge=33776,_e=33777,ve=33778,ye=33779,be=35840,xe=35841,Se=35842,Ce=35843,we=36196,Te=37492,Ee=37496,et=37488,tt=37489,nt=37490,rt=37491,it=37808,at=37809,ot=37810,st=37811,ct=37812,P=37813,lt=37814,ut=37815,dt=37816,F=37817,ft=37818,I=37819,pt=37820,mt=37821,ht=36492,gt=36494,_t=36495,vt=36283,yt=36284,bt=36285,xt=36286,St=2300,Ct=2301,wt=2302,Tt=2303,Et=2400,en=2401,tn=2402,nn=3200,rn=`srgb`,an=`srgb-linear`,on=`linear`,sn=`srgb`,cn=7680,ln=35044,un=2e3;function dn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function mn(){let e=pn(`canvas`);return e.style.display=`block`,e}var hn={};function gn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _n(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=_n(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=_n(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vn(...e){let t=e.join(` `);t in hn||(hn[t]=!0,L(...e))}function yn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Cn=Math.PI/180,wn=180/Math.PI;function Tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Sn[e&255]+Sn[e>>8&255]+Sn[e>>16&255]+Sn[e>>24&255]+`-`+Sn[t&255]+Sn[t>>8&255]+`-`+Sn[t>>16&15|64]+Sn[t>>24&255]+`-`+Sn[n&63|128]+Sn[n>>8&255]+`-`+Sn[n>>16&255]+Sn[n>>24&255]+Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]).toLowerCase()}function En(e,t,n){return Math.max(t,Math.min(n,e))}function er(e,t){return(e%t+t)%t}function tr(e,t,n){return(1-n)*e+n*t}function nr(e){return 2**Math.floor(Math.log2(e))}function rr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ir(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ar(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},or=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this.z=En(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this.z=En(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sr.copy(this).projectOnVector(e),this.sub(sr)}reflect(e){return this.sub(sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sr=new B,cr=new or,lr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ur.makeScale(e,t)),this}rotate(e){return vn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ur.makeRotation(-e)),this}translate(e,t){return vn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ur.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ur=new lr,dr=new lr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fr=new lr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),pr=function(){let e={enabled:!0,workingColorSpace:an,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mr(e.r),e.g=mr(e.g),e.b=mr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hr(e.r),e.g=hr(e.g),e.b=hr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?on:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[an]:{primaries:t,whitePoint:r,transfer:on,toXYZ:dr,fromXYZ:fr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:dr,fromXYZ:fr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),e}();function mr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gr,_r=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=pn(`canvas`)),gr.width=e.width,gr.height=e.height;let t=gr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mr(t[e]/255)*255):t[e]=mr(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vr=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(br(r[t].image)):e.push(br(r[t]))}else e=br(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function br(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_r.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var xr=0,Sr=new B,Cr=class e extends xn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=y,i=y,a=w,o=E,s=ce,c=D,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=Tn(),this.name=``,this.source=new yr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sr).x}get height(){return this.source.getSize(Sr).y}get depth(){return this.source.getSize(Sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case v:e.x-=Math.floor(e.x);break;case y:e.x=e.x<0?0:1;break;case b:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case v:e.y-=Math.floor(e.y);break;case y:e.y=e.y<0?0:1;break;case b:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cr.DEFAULT_IMAGE=null,Cr.DEFAULT_MAPPING=300,Cr.DEFAULT_ANISOTROPY=1;var wr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=En(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this.z=En(this.z,e.z,t.z),this.w=En(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this.z=En(this.z,e,t),this.w=En(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tr=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:w,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wr(0,0,e,t),this.scissorTest=!1,this.viewport=new wr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:w,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Er=class extends Tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ei=class extends Cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=x,this.minFilter=x,this.wrapR=y,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ti=class extends Cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=x,this.minFilter=x,this.wrapR=y,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ni=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ri.setFromMatrixColumn(e,0).length(),i=1/ri.setFromMatrixColumn(e,1).length(),a=1/ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ai,e,oi)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),si.crossVectors(n,li),si.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),si.crossVectors(n,li)),si.normalize(),ci.crossVectors(li,si),r[0]=si.x,r[4]=ci.x,r[8]=li.x,r[1]=si.y,r[5]=ci.y,r[9]=li.y,r[2]=si.z,r[6]=ci.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ri.set(r[0],r[1],r[2]).length(),o=ri.set(r[4],r[5],r[6]).length(),s=ri.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ii.copy(this);let c=1/a,l=1/o,u=1/s;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=l,ii.elements[5]*=l,ii.elements[6]*=l,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ri=new B,ii=new ni,ai=new B(0,0,0),oi=new B(1,1,1),si=new B,ci=new B,li=new B,ui=new ni,di=new or,fi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-En(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(En(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ui.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ui,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return di.setFromEuler(this),this.setFromQuaternion(di,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER=`XYZ`;var pi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mi=0,hi=new B,gi=new or,_i=new ni,vi=new B,yi=new B,bi=new B,xi=new or,Si=new B(1,0,0),Ci=new B(0,1,0),wi=new B(0,0,1),Ti={type:`added`},Ei={type:`removed`},ea={type:`childadded`,child:null},ta={type:`childremoved`,child:null},na=!0,ra=!0,ia=class e extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=Tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new fi,r=new or,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ni},normalMatrix:{value:new lr}}),this.matrix=new ni,this.matrixWorld=new ni,this.matrixAutoUpdate=na,this.matrixWorldAutoUpdate=ra,this.matrixWorldNeedsUpdate=!1,this.layers=new pi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(Si,e)}rotateY(e){return this.rotateOnAxis(Ci,e)}rotateZ(e){return this.rotateOnAxis(wi,e)}translateOnAxis(e,t){return hi.copy(e).applyQuaternion(this.quaternion),this.position.add(hi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Si,e)}translateY(e){return this.translateOnAxis(Ci,e)}translateZ(e){return this.translateOnAxis(wi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vi.copy(e):vi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(yi,vi,this.up):_i.lookAt(vi,yi,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),gi.setFromRotationMatrix(_i),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ti),ea.child=e,this.dispatchEvent(ea),ea.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ei),ta.child=e,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ti),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,e,bi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,xi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),na}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),na=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ra}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ra=e}};ia.DEFAULT_UP=new B(0,1,0);var aa=class extends ia{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oa={type:`move`},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new aa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new aa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new aa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new aa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ca={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},la={h:0,s:0,l:0},ua={h:0,s:0,l:0};function da(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pr.workingColorSpace){return this.r=e,this.g=t,this.b=n,pr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pr.workingColorSpace){if(e=er(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=da(i,r,e+1/3),this.g=da(i,r,e),this.b=da(i,r,e-1/3)}return pr.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=ca[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return pr.workingToColorSpace(fa.copy(this),e),Math.round(En(fa.r*255,0,255))*65536+Math.round(En(fa.g*255,0,255))*256+Math.round(En(fa.b*255,0,255))}getHexString(e=rn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pr.workingColorSpace){pr.workingToColorSpace(fa.copy(this),t);let n=fa.r,r=fa.g,i=fa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=pr.workingColorSpace){return pr.workingToColorSpace(fa.copy(this),t),e.r=fa.r,e.g=fa.g,e.b=fa.b,e}getStyle(e=rn){pr.workingToColorSpace(fa.copy(this),e);let t=fa.r,n=fa.g,r=fa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(la),this.setHSL(la.h+e,la.s+t,la.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(la),e.getHSL(ua),la.s===0&&(la.h=ua.h),ua.s===0&&(ua.h=la.h);let n=tr(la.h,ua.h,t),r=tr(la.s,ua.s,t),i=tr(la.l,ua.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fa=new V;V.NAMES=ca;var pa=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ma=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ha=class extends ia{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new wr,eo=new wr,to=new wr,no=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ga.subVectors(e,t),r.cross(ga);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ga.subVectors(r,t),_a.subVectors(n,t),va.subVectors(e,t);let a=ga.dot(ga),o=ga.dot(_a),s=ga.dot(va),c=_a.dot(_a),l=_a.dot(va),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ya)!==null&&ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ya)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ya.x),s.addScaledVector(a,ya.y),s.addScaledVector(o,ya.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ea.setScalar(0),eo.setScalar(0),to.setScalar(0),Ea.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ea,i.x),a.addScaledVector(eo,i.y),a.addScaledVector(to,i.z),a}static isFrontFacing(e,t,n,r){return ga.subVectors(n,t),_a.subVectors(e,t),ga.cross(_a).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ga.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),ga.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ba.subVectors(r,n),xa.subVectors(i,n),Ca.subVectors(e,n);let s=ba.dot(Ca),c=xa.dot(Ca);if(s<=0&&c<=0)return t.copy(n);wa.subVectors(e,r);let l=ba.dot(wa),u=xa.dot(wa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ba,a);Ta.subVectors(e,i);let f=ba.dot(Ta),p=xa.dot(Ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ba,a).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ro=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ao.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ao.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ao.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ao):ao.fromBufferAttribute(r,t),ao.applyMatrix4(e.matrixWorld),this.expandByPoint(ao);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ao),ao.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mo),ho.subVectors(this.max,mo),so.subVectors(e.a,mo),co.subVectors(e.b,mo),lo.subVectors(e.c,mo),!yo(vo,so,co,lo,ho)))return!1;uo.subVectors(co,so),fo.subVectors(lo,co),po.subVectors(so,lo);let t=[0,-uo.z,uo.y,0,-fo.z,fo.y,0,-po.z,po.y,uo.z,0,-uo.x,fo.z,0,-fo.x,po.z,0,-po.x,-uo.y,uo.x,0,-fo.y,fo.x,0,-po.y,po.x,0];return yo(t,so,co,lo,ho)?(go.crossVectors(uo,fo),t=[go.x,go.y,go.z],yo(t,so,co,lo,ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ao).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ao).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(io[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),io[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),io[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),io[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),io[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),io[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),io[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),io[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(io)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},io=[new B,new B,new B,new B,new B,new B,new B,new B],ao=new B,oo=new ro,so=new B,co=new B,lo=new B,uo=new B,fo=new B,po=new B,mo=new B,ho=new B,go=new B,_o=new B,vo=[1,0,0,0,1,0,0,0,1];function yo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_o.fromArray(e,a);let o=i.x*Math.abs(_o.x)+i.y*Math.abs(_o.y)+i.z*Math.abs(_o.z),s=t.dot(_o),c=n.dot(_o),l=r.dot(_o);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bo=new B,xo=new z,So=0,Co=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:So++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ln,this.updateRanges=[],this.gpuType=M,this.version=0,this._normalizationScale=e===void 0?void 0:rr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ar(e,this.array):Math.round(e*t)}},wo=class extends Co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},To=class extends Co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Eo=class extends Co{constructor(e,t,n){super(new Float32Array(e),t,n)}},es=new ro,ts=new B,ns=new B,rs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?es.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ts,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ns.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(ns)),this.expandByPoint(ts.copy(e.center).sub(ns))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},is=0,as=new ni,os=new ia,ss=new B,cs=new ro,ls=new ro,us=new B,ds=new B,fs=new B,ps=class e extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=Tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dn(e)?To:wo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new lr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return as.makeRotationFromQuaternion(e),this.applyMatrix4(as),this}rotateX(e){return as.makeRotationX(e),this.applyMatrix4(as),this}rotateY(e){return as.makeRotationY(e),this.applyMatrix4(as),this}rotateZ(e){return as.makeRotationZ(e),this.applyMatrix4(as),this}translate(e,t,n){return as.makeTranslation(e,t,n),this.applyMatrix4(as),this}scale(e,t,n){return as.makeScale(e,t,n),this.applyMatrix4(as),this}lookAt(e){return os.lookAt(e),os.updateMatrix(),this.applyMatrix4(os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cs.setFromBufferAttribute(n),this.morphTargetsRelative?(ds.addVectors(this.boundingBox.min,cs.min),fs.addVectors(this.boundingBox.max,cs.max),this.boundingBox.expandByPoint(ds),this.boundingBox.expandByPoint(fs)):(this.boundingBox.expandByPoint(cs.min),this.boundingBox.expandByPoint(cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(cs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ls.setFromBufferAttribute(n),this.morphTargetsRelative?(ds.addVectors(cs.min,ls.min),fs.addVectors(cs.max,ls.max),cs.expandByPoint(ds),cs.expandByPoint(fs)):(cs.expandByPoint(ls.min),cs.expandByPoint(ls.max))}cs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)us.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(us));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)us.fromBufferAttribute(a,t),o&&(ss.fromBufferAttribute(e,t),us.add(ss)),r=Math.max(r,n.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)us.fromBufferAttribute(e,t),us.normalize(),e.setXYZ(t,us.x,us.y,us.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Co(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ln,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var gs=new B,_s=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:rr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix4(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyNormalMatrix(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.transformDirection(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Co(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ar(e,this.data.array):Math.round(e*t)}},vs=new B,ys=new B,bs=new lr,xs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vs.subVectors(n,t).cross(ys.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bs.getNormalMatrix(e),r=this.coplanarPoint(vs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ss=0,Cs=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=Tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ws=class extends Cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Es=new B,ec=new B,tc=new B,nc=new z,rc=new z,ic=new ni,ac=new B,oc=new B,sc=new B,cc=new z,lc=new z,uc=new z,dc=class extends ia{constructor(e=new ws){if(super(),this.isSprite=!0,this.type=`Sprite`,Ts===void 0){Ts=new ps;let e=new ms(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute(`position`,new _s(e,3,0,!1)),Ts.setAttribute(`uv`,new _s(e,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ec.setFromMatrixScale(this.matrixWorld),ic.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ec.multiplyScalar(-tc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fc(ac.set(-.5,-.5,0),tc,a,ec,r,i),fc(oc.set(.5,-.5,0),tc,a,ec,r,i),fc(sc.set(.5,.5,0),tc,a,ec,r,i),cc.set(0,0),lc.set(1,0),uc.set(1,1);let o=e.ray.intersectTriangle(ac,oc,sc,!1,Es);if(o===null&&(fc(oc.set(-.5,.5,0),tc,a,ec,r,i),lc.set(0,1),(o=e.ray.intersectTriangle(ac,sc,oc,!1,Es))===null))return;let s=e.ray.origin.distanceTo(Es);s<e.near||s>e.far||t.push({distance:s,point:Es.clone(),uv:no.getInterpolation(Es,ac,oc,sc,cc,lc,uc,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function fc(e,t,n,r,i,a){nc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?rc.copy(nc):(rc.x=a*nc.x-i*nc.y,rc.y=i*nc.x+a*nc.y),e.copy(t),e.x+=rc.x,e.y+=rc.y,e.applyMatrix4(ic)}var pc=new B,mc=new B,hc=new B,gc=new B,_c=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pc.copy(this.origin).addScaledVector(this.direction,t),pc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mc.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),gc.copy(this.origin).sub(mc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hc),o=gc.dot(this.direction),s=-gc.dot(hc),c=gc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mc).addScaledVector(hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;pc.subVectors(e.center,this.origin);let n=pc.dot(this.direction),r=pc.dot(pc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,N=j-te*M,ce=ee-ne*M,le=N*se-ce*oe,ue=ie*ce-ae*N,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},H=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vc=new ni,yc=new _c,bc=new rs,xc=new B,Sc=new B,Cc=new B,wc=new B,Tc=new B,Ec=new B,el=new B,tl=new z,nl=new z,rl=new z,il=new wr,al=new wr,ol=new B,sl=new B,U=class extends ia{constructor(e=new ps,t=new H){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){al.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(il.fromBufferAttribute(a[e],t),o?al.addScaledVector(il,r):al.addScaledVector(il.sub(n),r))}n.add(al)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),yc.copy(e.ray).recast(e.near),bc.containsPoint(yc.origin)===!1&&(yc.intersectSphere(bc,xc)===null||yc.origin.distanceToSquared(xc)>(e.far-e.near)**2)||(vc.copy(i).invert(),yc.copy(e.ray).applyMatrix4(vc),(n.boundingBox===null||yc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ll(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ll(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ll(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ll(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;sl.copy(s),sl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sl);return c<n.near||c>n.far?null:{distance:c,point:sl.clone(),object:e}}function ll(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Sc),e.getVertexAttribute(`position`,c,Cc),e.getVertexAttribute(`position`,l,wc);let u=cl(e,t,n,r,Sc,Cc,wc,ol);if(u){let t=new B;no.getBarycoord(ol,Sc,Cc,wc,t),i&&(e.getVertexAttribute(`uv`,s,tl),e.getVertexAttribute(`uv`,c,nl),e.getVertexAttribute(`uv`,l,rl),u.uv=new z().addScaledVector(tl,t.x).addScaledVector(nl,t.y).addScaledVector(rl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,tl),e.getVertexAttribute(`uv1`,c,nl),e.getVertexAttribute(`uv1`,l,rl),u.uv1=new z().addScaledVector(tl,t.x).addScaledVector(nl,t.y).addScaledVector(rl,t.z)),o&&(e.getVertexAttribute(`normal`,s,Tc),e.getVertexAttribute(`normal`,c,Ec),e.getVertexAttribute(`normal`,l,el),u.normal=new B().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};no.getNormal(Sc,Cc,wc,n.normal),u.face=n,u.barycoord=t}return u}var ul=class extends Cr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=x,l=x,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dl=class extends Co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fl=new ni,pl=new ni,ml=[],hl=new ro,gl=new ni,_l=new U,vl=new rs,yl=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ro),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),hl.copy(e.boundingBox).applyMatrix4(fl),this.boundingBox.union(hl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),vl.copy(e.boundingSphere).applyMatrix4(fl),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fl),pl.multiplyMatrices(n,fl),_l.matrixWorld=pl,_l.raycast(e,ml);for(let e=0,n=ml.length;e<n;e++){let n=ml[e];n.instanceId=i,n.object=this,t.push(n)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(r*this.count),r,this.count,de,M));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bl=new rs,xl=new z(.5,.5),Sl=new B,Cl=class{constructor(e=new xs,t=new xs,n=new xs,r=new xs,i=new xs,a=new xs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bl)}intersectsSprite(e){return bl.center.set(0,0,0),bl.radius=.7071067811865476+xl.distanceTo(e.center),bl.applyMatrix4(e.matrixWorld),this.intersectsSphere(bl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wl=new ni,Tl=class e{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cl),n[e].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},El=class extends Cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eu=new B,tu=new B,nu=new ni,ru=new _c,iu=new rs,au=new B,ou=new B,su=class extends ia{constructor(e=new ps,t=new El){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)eu.fromBufferAttribute(t,e-1),tu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=eu.distanceTo(tu);e.setAttribute(`lineDistance`,new Eo(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),iu.radius+=i,e.ray.intersectsSphere(iu)===!1)return;nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=cu(this,e,ru,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=cu(this,e,ru,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=cu(this,e,ru,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=cu(this,e,ru,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(eu.fromBufferAttribute(s,i),tu.fromBufferAttribute(s,a),n.distanceSqToSegment(eu,tu,au,ou)>r)return;au.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(au);if(!(c<t.near||c>t.far))return{distance:c,point:ou.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var lu=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new ni,du=new _c,fu=new rs,pu=new B,mu=class extends ia{constructor(e=new ps,t=new lu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(r),fu.radius+=i,e.ray.intersectsSphere(fu)===!1)return;uu.copy(r).invert(),du.copy(e.ray).applyMatrix4(uu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pu.fromBufferAttribute(l,n),hu(pu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pu.fromBufferAttribute(l,a),hu(pu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hu(e,t,n,r,i,a,o){let s=du.distanceSqToPoint(e);if(s<n){let n=new B;du.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gu=class extends Cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends Cr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends Cr{constructor(e,t,n=ee,r,i,a,o=x,s=x,c,l=le,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yu=class extends vu{constructor(e,t=ee,n=301,r,i,a=x,o=x,s,c=le){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bu=class extends Cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},W=class e extends ps{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Eo(c,3)),this.setAttribute(`normal`,new Eo(l,3)),this.setAttribute(`uv`,new Eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xu=class e extends ps{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Eo(a,3)),this.setAttribute(`normal`,new Eo(o,3)),this.setAttribute(`uv`,new Eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},G=class e extends ps{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Eo(u,3)),this.setAttribute(`normal`,new Eo(d,3)),this.setAttribute(`uv`,new Eo(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Su=class e extends G{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class e extends ps{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Eo(i,3)),this.setAttribute(`normal`,new Eo(i.slice(),3)),this.setAttribute(`uv`,new Eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wu=class e extends Cu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new ni;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(En(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(En(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Eu=class extends Tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ed=class extends Eu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function td(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nd=new B,rd=new B,id=new td,ad=new td,od=new td,sd=class extends Tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(rd.subVectors(r[0],r[1]).add(r[0]),c=rd);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(nd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=nd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),id.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ad.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),od.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(id.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ad.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),od.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(id.calc(s),ad.calc(s),od.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ld(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ud(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var dd=class extends Tu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ud(e,r.x,i.x,a.x,o.x),ud(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fd=class extends Tu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ud(e,r.x,i.x,a.x,o.x),ud(e,r.y,i.y,a.y,o.y),ud(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pd=class extends Tu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},md=class extends Tu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class extends Tu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ld(e,r.x,i.x,a.x),ld(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends Tu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ld(e,r.x,i.x,a.x),ld(e,r.y,i.y,a.y),ld(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends Tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(cd(o,s.x,c.x,l.x,u.x),cd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:ed,CatmullRomCurve3:sd,CubicBezierCurve:dd,CubicBezierCurve3:fd,EllipseCurve:Eu,LineCurve:pd,LineCurve3:md,QuadraticBezierCurve:hd,QuadraticBezierCurve3:gd,SplineCurve:_d}),yd=class extends Tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bd=class extends yd{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pd(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hd(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dd(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _d([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Eu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xd=class extends bd{constructor(e){super(e),this.uuid=Tn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bd().fromJSON(n))}return this}};function Sd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=rf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Td(a,o,n,s,c,l,0),o}function Cd(e,t,n,r,i){let a;if(i===tp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Tf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Tf(i/r|0,e[i],e[i+1],a);return a&&_f(a,a.next)&&(Ef(a),a=a.next),a}function wd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_f(n,n.next)||gf(n.prev,n,n.next)===0)){if(Ef(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&lf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ef(e,r,i,a):Ed(e))t.push(c.i,e.i,l.i),Ef(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tf(wd(e),t),Td(e,t,n,r,i,a,2)):o===2&&nf(e,t,n,r,i,a):Td(wd(e),t,n,r,i,a,1);break}}}function Ed(e){let t=e.prev,n=e,r=e.next;if(gf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&mf(i,s,a,c,o,l,m.x,m.y)&&gf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ef(e,t,n,r){let i=e.prev,a=e,o=e.next;if(gf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=df(p,m,t,n,r),v=df(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mf(s,u,c,d,l,f,y.x,y.y)&&gf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&mf(s,u,c,d,l,f,b.x,b.y)&&gf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mf(s,u,c,d,l,f,y.x,y.y)&&gf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&mf(s,u,c,d,l,f,b.x,b.y)&&gf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_f(r,i)&&vf(r,n,n.next,i)&&Sf(r,i)&&Sf(i,r)&&(t.push(r.i,n.i,i.i),Ef(n),Ef(n.next),n=e=i),n=n.next}while(n!==e);return wd(n)}function nf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hf(o,e)){let s=wf(o,e);o=wd(o,o.next),s=wd(s,s.next),Td(o,t,n,r,i,a,0),Td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function rf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ff(o))}i.sort(af);for(let e=0;e<i.length;e++)n=of(i[e],n);return n}function af(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function of(e,t){let n=sf(e,t);if(!n)return t;let r=wf(n,e);return wd(r,r.next),wd(n,n.next)}function sf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_f(e,n))return n;do{if(_f(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function cf(e,t){return gf(e.prev,e,t.prev)<0&&gf(t.next,e,e.next)<0}function lf(e,t,n,r){let i=e;do i.z===0&&(i.z=df(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,uf(i)}function uf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function df(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ff(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pf(e,t,n,r,i,a,o,s)}function hf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xf(e,t)&&(Sf(e,t)&&Sf(t,e)&&Cf(e,t)&&(gf(e.prev,e,t.prev)||gf(e,t.prev,t))||_f(e,t)&&gf(e.prev,e,e.next)>0&&gf(t.prev,t,t.next)>0)}function gf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _f(e,t){return e.x===t.x&&e.y===t.y}function vf(e,t,n,r){let i=bf(gf(e,t,n)),a=bf(gf(e,t,r)),o=bf(gf(n,r,e)),s=bf(gf(n,r,t));return!!(i!==a&&o!==s||i===0&&yf(e,n,t)||a===0&&yf(e,r,t)||o===0&&yf(n,e,r)||s===0&&yf(n,t,r))}function yf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bf(e){return e>0?1:e<0?-1:0}function xf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Sf(e,t){return gf(e.prev,e,e.next)<0?gf(e,t,e.next)>=0&&gf(e,e.prev,t)>=0:gf(e,t,e.prev)<0||gf(e,e.next,t)<0}function Cf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function wf(e,t){let n=ep(e.i,e.x,e.y),r=ep(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Tf(e,t,n,r){let i=ep(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ef(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ep(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var np=class{static triangulate(e,t,n=2){return Sd(e,t,n)}},rp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ip(e),ap(n,e);let a=e.length;t.forEach(ip);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ap(n,t[e]);let o=np.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ip(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ap(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var op=class e extends Cu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sp=class e extends Cu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},K=class e extends ps{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Eo(p,3)),this.setAttribute(`normal`,new Eo(m,3)),this.setAttribute(`uv`,new Eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cp=class e extends ps{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Eo(s,3)),this.setAttribute(`normal`,new Eo(c,3)),this.setAttribute(`uv`,new Eo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lp=class e extends ps{constructor(e=new xd([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Eo(r,3)),this.setAttribute(`normal`,new Eo(i,3)),this.setAttribute(`uv`,new Eo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return up(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function up(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var dp=class e extends ps{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Eo(p,3)),this.setAttribute(`normal`,new Eo(m,3)),this.setAttribute(`uv`,new Eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fp=class e extends ps{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Eo(c,3)),this.setAttribute(`normal`,new Eo(l,3)),this.setAttribute(`uv`,new Eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hp(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mp(e){let t={};for(let n=0;n<e.length;n++){let r=pp(e[n]);for(let e in r)t[e]=r[e]}return t}function hp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _p(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pr.workingColorSpace}var vp={clone:pp,merge:mp},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xp=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pp(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ni().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sp=class extends xp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends Cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wp=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var em=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tm=class extends em{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Et,endingEnd:Et}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case en:i=e,o=2*t-n;break;case tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case en:a=e,s=2*n-t;break;case tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},im=class extends em{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sm(n,t,g,y,r);i[p]=am(x,o,_,b,m)}return i}};function am(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function om(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=am(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=om(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tp(t,this.TimeBufferType),this.values=Tp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tp(e.times,Array),values:Tp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Array),outTangents:Tp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new im(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case St:t=this.InterpolantFactoryMethodDiscrete;break;case Ct:t=this.InterpolantFactoryMethodLinear;break;case wt:t=this.InterpolantFactoryMethodSmooth;break;case Tt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return St;case this.InterpolantFactoryMethodLinear:return Ct;case this.InterpolantFactoryMethodSmooth:return wt;case this.InterpolantFactoryMethodBezier:return Tt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ep(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ep(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function um(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cm.prototype.ValueTypeName=``,cm.prototype.TimeBufferType=Float32Array,cm.prototype.ValueBufferType=Float32Array,cm.prototype.DefaultInterpolation=Ct;var dm=class extends cm{constructor(e,t,n){super(e,t,n)}};dm.prototype.ValueTypeName=`bool`,dm.prototype.ValueBufferType=Array,dm.prototype.DefaultInterpolation=St,dm.prototype.InterpolantFactoryMethodLinear=void 0,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};fm.prototype.ValueTypeName=`color`;var pm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`number`;var mm=class extends em{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)or.slerpFlat(i,0,a,c-o,a,c,s);return i}},hm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mm(this.times,this.values,this.getValueSize(),e)}};hm.prototype.ValueTypeName=`quaternion`,hm.prototype.InterpolantFactoryMethodSmooth=void 0;var gm=class extends cm{constructor(e,t,n){super(e,t,n)}};gm.prototype.ValueTypeName=`string`,gm.prototype.ValueBufferType=Array,gm.prototype.DefaultInterpolation=St,gm.prototype.InterpolantFactoryMethodLinear=void 0,gm.prototype.InterpolantFactoryMethodSmooth=void 0;var _m=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}};_m.prototype.ValueTypeName=`vector`;var vm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ym(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ym(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ym(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xm=class{constructor(e){this.manager=e===void 0?bm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Sm=new WeakMap,Cm=class extends xm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Sm.get(a);e===void 0&&(e=[],Sm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=pn(`img`);function s(){l(),t&&t(this);let n=Sm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Sm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vm.remove(`image:${e}`);let n=Sm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Sm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},wm=class extends xm{constructor(e){super(e)}load(e,t,n,r){let i=new Cr,a=new Cm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Tm=class extends ia{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Em=class extends Tm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new ni,th=new B,nh=new B,rh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=D,this.map=null,this.mapPass=null,this.matrix=new ni,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new wr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=new B,ah=new or,oh=new B,sh=class extends ia{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ni,this.projectionMatrix=new ni,this.projectionMatrixInverse=new ni,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ih,ah,oh),oh.x===1&&oh.y===1&&oh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,ah,oh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ih,ah,oh),oh.x===1&&oh.y===1&&oh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,ah,oh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ch=new B,lh=new z,uh=new z,dh=class extends sh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wn*2*Math.atan(Math.tan(Cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ch.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ch.x,ch.y).multiplyScalar(-e/ch.z),ch.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ch.x,ch.y).multiplyScalar(-e/ch.z)}getViewSize(e,t){return this.getViewBounds(e,lh,uh),t.subVectors(uh,lh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends rh{constructor(){super(new dh(90,1,.5,500)),this.isPointLightShadow=!0}},ph=class extends Tm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mh=class extends sh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends rh{constructor(){super(new mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gh=class extends Tm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.target=new ia,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_h=-90,vh=1,yh=class extends ia{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dh(_h,vh,e,t);r.layers=this.layers,this.add(r);let i=new dh(_h,vh,e,t);i.layers=this.layers,this.add(i);let a=new dh(_h,vh,e,t);a.layers=this.layers,this.add(a);let o=new dh(_h,vh,e,t);o.layers=this.layers,this.add(o);let s=new dh(_h,vh,e,t);s.layers=this.layers,this.add(s);let c=new dh(_h,vh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bh=class extends dh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sh(){this._document.hidden===!1&&this.reset()}var Ch=RegExp(`[\\[\\]\\.:\\/]`,`g`),wh=`[^\\[\\]\\.:\\/]`,Th=`((?:WC+[\\/:])*)`.replace(`WC`,wh),Eh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wh),eg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wh),tg=RegExp(`^`+Th+`([^\\[\\]:\\/]+)?`+Eh+eg+`$`),ng=[`material`,`materials`,`bones`,`map`],rg=[`__proto__`,`constructor`,`prototype`],ig=class{constructor(e,t,n){let r=n||ag.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ag=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ch,``)}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ng.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rg.includes(r)||rg.includes(n.objectIndex)||rg.includes(i)||rg.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ag.Composite=ig,ag.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ag.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ag.prototype.GetterByBindingType=[ag.prototype._getValue_direct,ag.prototype._getValue_array,ag.prototype._getValue_arrayElement,ag.prototype._getValue_toArray],ag.prototype.SetterByBindingTypeAndVersioning=[[ag.prototype._setValue_direct,ag.prototype._setValue_direct_setNeedsUpdate,ag.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ag.prototype._setValue_array,ag.prototype._setValue_array_setNeedsUpdate,ag.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ag.prototype._setValue_arrayElement,ag.prototype._setValue_arrayElement_setNeedsUpdate,ag.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ag.prototype._setValue_fromArray,ag.prototype._setValue_fromArray_setNeedsUpdate,ag.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function og(e,t,n,r){let i=sg(r);switch(n){case se:return e*t;case de:case fe:return e*t/i.components*i.byteLength;case pe:case me:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case ce:case he:return e*t*4/i.components*i.byteLength;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:case Ce:return Math.max(e,16)*Math.max(t,8)/4;case be:case Se:return Math.max(e,8)*Math.max(t,8)/2;case we:case Te:case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ee:case nt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case at:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ot:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case st:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ut:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ht:case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vt:case yt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bt:case xt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sg(e){switch(e){case D:case O:return{byteLength:1,components:1};case A:case k:case te:return{byteLength:2,components:1};case ne:case re:return{byteLength:2,components:4};case ee:case j:case M:return{byteLength:4,components:1};case ae:case oe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ug={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dg=class extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new W(5,5,5),i=new xp({name:`CubemapFromEquirect`,uniforms:pp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=w),new yh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yh(1,10,null),this._boxMesh=new U(new W(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pg(e,t,n){return new dg(e,{minFilter:E,generateMipmaps:t,type:te,colorSpace:an,depthBuffer:n})}function mg(e,t,n){return new xp({name:e,uniforms:t,vertexShader:ug.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hg(e){return mg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gg(e){return mg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _g=256,vg=256,yg=512,bg=class{constructor(e){this._cubeMapGenerator=new fg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nr(6/i),16),_g),o=Math.min(2*a,vg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pg(a,!1,!1),n.texture.minFilter=w);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nr(n),vg),yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xg(){return mg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new lr},alphaMap:{value:null},alphaMapTransform:{value:new lr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lr}},envmap:{envMap:{value:null},envMapRotation:{value:new lr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lr},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lr},alphaTest:{value:0},uvTransform:{value:new lr}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lr},alphaMap:{value:null},alphaMapTransform:{value:new lr},alphaTest:{value:0}}},Sg={basic:{uniforms:mp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:ug.meshbasic_vert,fragmentShader:ug.meshbasic_frag},lambert:{uniforms:mp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:ug.meshlambert_vert,fragmentShader:ug.meshlambert_frag},phong:{uniforms:mp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ug.meshphong_vert,fragmentShader:ug.meshphong_frag},standard:{uniforms:mp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ug.meshphysical_vert,fragmentShader:ug.meshphysical_frag},toon:{uniforms:mp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:ug.meshtoon_vert,fragmentShader:ug.meshtoon_frag},matcap:{uniforms:mp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:ug.meshmatcap_vert,fragmentShader:ug.meshmatcap_frag},points:{uniforms:mp([J.points,J.fog]),vertexShader:ug.points_vert,fragmentShader:ug.points_frag},dashed:{uniforms:mp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ug.linedashed_vert,fragmentShader:ug.linedashed_frag},depth:{uniforms:mp([J.common,J.displacementmap]),vertexShader:ug.depth_vert,fragmentShader:ug.depth_frag},normal:{uniforms:mp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:ug.meshnormal_vert,fragmentShader:ug.meshnormal_frag},sprite:{uniforms:mp([J.sprite,J.fog]),vertexShader:ug.sprite_vert,fragmentShader:ug.sprite_frag},background:{uniforms:{uvTransform:{value:new lr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ug.background_vert,fragmentShader:ug.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lr}},vertexShader:ug.backgroundCube_vert,fragmentShader:ug.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ug.cube_vert,fragmentShader:ug.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ug.equirect_vert,fragmentShader:ug.equirect_frag},distance:{uniforms:mp([J.common,J.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ug.distance_vert,fragmentShader:ug.distance_frag},shadow:{uniforms:mp([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:ug.shadow_vert,fragmentShader:ug.shadow_frag}};Sg.physical={uniforms:mp([Sg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lr},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lr},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lr},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lr},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lr},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lr}}]),vertexShader:ug.meshphysical_vert,fragmentShader:ug.meshphysical_frag};var Cg={r:0,b:0,g:0},wg=new ni,Tg=new lr;Tg.set(-1,0,0,0,1,0,0,0,1);function Eg(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Cg,_p(e)),n.buffers.color.setClear(Cg.r,Cg.g,Cg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new W(1,1,1),new xp({name:`BackgroundCubeMaterial`,uniforms:pp(Sg.backgroundCube.uniforms),vertexShader:Sg.backgroundCube.vertexShader,fragmentShader:Sg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tg),l.material.toneMapped=pr.getTransfer(i.colorSpace)!==sn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new K(2,2),new xp({name:`BackgroundMaterial`,uniforms:pp(Sg.background.uniforms),vertexShader:Sg.background.vertexShader,fragmentShader:Sg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=pr.getTransfer(i.colorSpace)!==sn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function e_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function t_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function n_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function r_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xs,s=new lr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var i_=256,a_=3,o_=20,s_=256,c_=16,l_=3,u_=new B,d_=new V,f_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(d_));let h=new yh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i_,nr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?i_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pg(e,!1,!1),n=Math.log2(e)-a_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-l_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(s_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function p_(){return mg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m_(){return mg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h_(){return mg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function g_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new f_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function __(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function v_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?To:wo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function y_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function b_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function x_(e,t,n){let r=new WeakMap,i=new wr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ei(h,p,m,u);g.type=M,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function S_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var C_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function w_(e,t,n,r,i,a){let o=new Er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ps;u.setAttribute(`position`,new Eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Eo([0,2,0,0,2,0],2));let d=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new mh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Er(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}),c=new Er(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vu(t,n),a===!0&&(l.format=ue,l.type=ie)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},pr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=C_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var T_=new Cr,E_=new vu(1,1),e1=new yu(1),t1=new ei,n1=new ti,r1=new gu,i1=[],a1=[],o1=new Float32Array(16),s1=new Float32Array(9),c1=new Float32Array(4);function l1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i1[i];if(a===void 0&&(a=new Float32Array(i),i1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f1(e,t){let n=a1[t];n===void 0&&(n=new Int32Array(t),a1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2fv(this.addr,t),d1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u1(n,t))return;e.uniform3fv(this.addr,t),d1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4fv(this.addr,t),d1(n,t)}}function _1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;c1.set(r),e.uniformMatrix2fv(this.addr,!1,c1),d1(n,r)}}function v1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;s1.set(r),e.uniformMatrix3fv(this.addr,!1,s1),d1(n,r)}}function y1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;o1.set(r),e.uniformMatrix4fv(this.addr,!1,o1),d1(n,r)}}function b1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2iv(this.addr,t),d1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3iv(this.addr,t),d1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4iv(this.addr,t),d1(n,t)}}function w1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2uiv(this.addr,t),d1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3uiv(this.addr,t),d1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4uiv(this.addr,t),d1(n,t)}}function t0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_,n.setTexture2D(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n1,i)}function i0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1,n.setTextureCube(t||a,i)}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t1,i)}function o0(e){switch(e){case 5126:return p1;case 35664:return m1;case 35665:return h1;case 35666:return g1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return x1;case 35668:case 35672:return S1;case 35669:case 35673:return C1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}function s0(e,t){e.uniform1fv(this.addr,t)}function c0(e,t){let n=l1(t,this.size,2);e.uniform2fv(this.addr,n)}function l0(e,t){let n=l1(t,this.size,3);e.uniform3fv(this.addr,n)}function u0(e,t){let n=l1(t,this.size,4);e.uniform4fv(this.addr,n)}function d0(e,t){let n=l1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f0(e,t){let n=l1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p0(e,t){let n=l1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m0(e,t){e.uniform1iv(this.addr,t)}function h0(e,t){e.uniform2iv(this.addr,t)}function g0(e,t){e.uniform3iv(this.addr,t)}function _0(e,t){e.uniform4iv(this.addr,t)}function v0(e,t){e.uniform1uiv(this.addr,t)}function y0(e,t){e.uniform2uiv(this.addr,t)}function b0(e,t){e.uniform3uiv(this.addr,t)}function x0(e,t){e.uniform4uiv(this.addr,t)}function S0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n1,a[e])}function w0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t1,a[e])}function E0(e){switch(e){case 5126:return s0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return h0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return b0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}var ev=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},tv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},nv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rv=/(\w+)(\])?(\[|\.)?/g;function iv(e,t){e.seq.push(t),e.map[t.id]=t}function av(e,t,n){let r=e.name,i=r.length;for(rv.lastIndex=0;;){let a=rv.exec(r),o=rv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){iv(n,l===void 0?new ev(s,e,t):new tv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nv(s),iv(n,e)),n=e}}}var ov=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);av(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cv=37297,lv=0;function uv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dv=new lr;function fv(e){pr._getMatrix(dv,pr.workingColorSpace,e);let t=`mat3( ${dv.elements.map(e=>e.toFixed(4))} )`;switch(pr.getTransfer(e)){case on:return[t,`LinearTransferOETF`];case sn:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+uv(e.getShaderSource(t),r)}return i}var mv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hv=new B;function gv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _v(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vv(e){return e!==``}function yv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sv(e){return e.replace(xv,Cv)}function Cv(e,t){let n=ug[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sv(n)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tv(e){return e.replace(wv,Ev)}function Ev(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ey(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ty={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ny={302:`ENVMAP_MODE_REFRACTION`},ry={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ty[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ny[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ry[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vv).join(`
`),p=gv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(g+=`
`)):(h=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vv).join(`
`),g=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ug.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mv[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ug.colorspace_pars_fragment,function(e,t){let n=fv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(pr.getLuminanceCoefficients(hv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hv.x.toFixed(4)}, ${hv.y.toFixed(4)}, ${hv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vv).join(`
`)),o=Sv(o),o=yv(o,n),o=bv(o,n),s=Sv(s),s=yv(s,n),s=bv(s,n),o=Tv(o),s=Tv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sv(i,i.VERTEX_SHADER,v),x=sv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pv(i,b,`vertex`),n=pv(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ov(i,m),w=_v(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ay=0,oy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sy(e),t.set(e,n)),n}},sy=class{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}};function cy(e,t,n,r,i,a){let o=new pi,s=new oy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ft.length-1:null,envMapSize:ae?ft[0].width:null,aoMap:oe,lightMap:se,bumpMap:N,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&pr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&pr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sg[t];n=vp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new iy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ly(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function uy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uy),r.length>1&&r.sort(t||dy),i.length>1&&i.sort(t||dy)}}}function py(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fy,e.set(t,[i])):n>=r.length?(i=new fy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function my(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function hy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gy=0;function _y(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vy(e){let t=new my,n=hy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ni,o=new ni;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_y);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yy(e){let t=new vy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function by(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yy(e),t.set(n,[a])):r>=i.length?(a=new yy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],wy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ty=new ni,Ey=new B,e2=new B;function t2(e,t,n){let r=new Cl,i=new z,a=new z,o=new wr,s=new Cp,c=new wp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:xy,fragmentShader:Sy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ps;m.setAttribute(`position`,new Co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new U(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Er(i.x,i.y,{format:pe,type:te,minFilter:w,magFilter:w,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vu(i.x,i.y,M),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=le,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=x,d.map.depthTexture.magFilter=x}else l.isPointLight?(d.map=new dg(i.x),d.map.depthTexture=new yu(i.x,ee)):(d.map=new Er(i.x,i.y),d.map.depthTexture=new vu(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=le,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=x,d.map.depthTexture.magFilter=x);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ey.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ey),e2.copy(e.position),e2.add(Cy[t]),e.up.copy(wy[t]),e.lookAt(e2),e.updateMatrixWorld(),n.makeTranslation(-Ey.x,-Ey.y,-Ey.z),Ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ty,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Er(i.x,i.y,{format:pe,type:te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n2(e,t){let n=new function(){let t=!1,n=new wr,r=null,i=new wr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new wr().fromArray(ne),ae=new wr().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),N(e.CULL_FACE),de(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(N(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(N(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(N(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?N(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pn(`canvas`)}function D(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?on:pr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),ce(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[v]:e.REPEAT,[y]:e.CLAMP_TO_EDGE,[b]:e.MIRRORED_REPEAT},he={[x]:e.NEAREST,[S]:e.NEAREST_MIPMAP_NEAREST,[C]:e.NEAREST_MIPMAP_LINEAR,[w]:e.LINEAR,[T]:e.LINEAR_MIPMAP_NEAREST,[E]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=x,s=s!==1003&&s!==1006&&a.mipmaps.length>0?S:x),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=pr.getPrimaries(pr.workingColorSpace),r=o.colorSpace===``?null:pr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=rt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=M(o,r);if(o.isDepthTexture)h=ee(o.format===ue,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&be(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=og(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=og(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=it(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=it(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=pr.getPrimaries(pr.workingColorSpace),r=o.colorSpace===``?null:pr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(_e(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ee(o.format===ue,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,tt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}m.clear(),d.clear()}}function i2(e,t){return{convert:function(n,r=``){let i,a=pr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xp({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new K(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c2=class extends xn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new s2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new dh;T.viewport=new wr;let E=new dh;E.viewport=new wr;let O=[T,E],k=new bh,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ue:le,a=_.stencil?ie:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Er(d.textureWidth,d.textureHeight,{format:ce,type:D,depthTexture:new vu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Er(f.framebufferWidth,f.framebufferHeight,{format:ce,type:D,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=E.near=T.near=t,k.far=E.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,k,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let oe=null,se=new cg;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new dh,o.layers.enable(n),o.viewport=new wr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},l2=new ni,u2=new lr;u2.set(-1,0,0,0,1,0,0,0,1);function d2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_p(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function f2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m2=null;function h2(){return m2===null&&(m2=new ul(p2,16,16,pe,te),m2.name=`DFG_LUT`,m2.minFilter=w,m2.magFilter=w,m2.wrapS=y,m2.wrapT=y,m2.generateMipmaps=!1,m2.needsUpdate=!0),m2}var g2=class{constructor(e={}){let{canvas:t=mn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=D}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([he,me,fe]),g=new Set([D,ee,A,ie,ne,re]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,O=!1,k=null,j=null,M=null,ae=null;this._outputColorSpace=rn;let oe=0,se=0,N=null,ce=-1,le=null,ue=new wr,de=new wr,pe=null,ge=new V(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new wr(0,0,ve,ye),we=new wr(0,0,ve,ye),Te=!1,Ee=new Cl,et=new Tl,tt=!1,nt=!1,rt=new ni,it=new B,at=new wr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return N===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),R(`WebGLRenderer: `+e.message),e}function on(){ut=new __(P),ut.init(),tn=new i2(P,ut),dt=new n_(P,ut,e,tn),F=new n2(P,ut),dt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),j=P.createFramebuffer(),M=P.createFramebuffer(),ae=P.createFramebuffer(),ft=new b_(P),I=new ly,pt=new r2(P,ut,F,I,dt,tn,ft),mt=new g_(T),ht=new lg(P),nn=new e_(P,ht),gt=new v_(P,ht,ft,nn),_t=new S_(P,gt,ht,nn,ft),Tt=new x_(P,dt,pt),St=new r_(I),vt=new cy(T,mt,ut,dt,nn,St),yt=new d2(T,I),bt=new py,xt=new by(ut),wt=new Eg(T,mt,F,_t,p,s),Ct=new t2(T,_t,dt),an=new f2(P,ft,dt,F),Et=new t_(P,ut,ft),en=new y_(P,ut,ft),ft.programs=vt.programs,T.capabilities=dt,T.extensions=ut,T.properties=I,T.renderLists=bt,T.shadowMap=Ct,T.state=F,T.info=ft}m!==1009&&(w=new w_(m,t.width,t.height,o,r,i));let sn=new c2(T,P);this.xr=sn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){sn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(ue.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(de.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),pt.dispose(),I.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),nn.dispose(),an.dispose(),vt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,_n),sn.removeEventListener(`sessionend`,vn),bn.stop()};function cn(e){e.preventDefault(),gn(`WebGLRenderer: Context Lost.`),O=!0}function ln(){gn(`WebGLRenderer: Context Restored.`),O=!1;let e=ft.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;on(),ft.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function dn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=ht.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),tt===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),x=xt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),k!==null&&k.updateLights(x.state.lightsArray),nt=this.localClippingEnabled,(tt=St.init(this.clippingPlanes,nt))===!0&&St.setGlobalState(this.clippingPlanes,t),k!==null&&Ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function _n(){bn.stop()}function vn(){bn.start()}let bn=new cg;bn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){hn=e,sn.setAnimationLoop(e),e===null?bn.stop():bn.start()},sn.addEventListener(`sessionstart`,_n),sn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;k!==null&&k.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=xt.get(e,C.length),x.init(t),x.state.textureUnits=pt.getTextureUnits(),C.push(x),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,un,t.reversedDepth),nt=this.localClippingEnabled,tt=St.init(this.clippingPlanes,nt),b=bt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,T.sortObjects)}xn(e,t,0,T.sortObjects),b.finish(),k!==null&&k.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,Se),(st=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&St.beginShadows();let i=x.state.shadowsArray;if(Ct.render(i,e,t),tt===!0&&St.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);st&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(b,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),st&&wt.render(e),Sn(b,e,t)}N!==null&&se===0&&(pt.updateMultisampleRenderTarget(N),pt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),ce=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],pt.setTextureUnits(x.state.textureUnits),tt===!0&&St.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,k!==null&&k.renderEnd()};function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=_t.update(e),a=e.material;a.visible&&b.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,at.z,s,t)}}else a.visible&&b.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),tt===!0&&St.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Er(1,1,{generateMipmaps:!0,type:e?te:D,minFilter:E,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ge),(_e=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),st&&wt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),tt===!0&&St.setGlobalState(T.clippingPlanes,r),wn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),T.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=vt.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,T),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ov.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ot),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:pr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(tt===!0&&(nt===!0||e!==le)){let t=e===le&&r.id===ce;St.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?tr(r,t,i,s,h):er(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let E=!1,D=!1,O=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(O=D=E=!0),r.id!==ce&&(ce=r.id,D=!0),E||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,O=D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,pt),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,pt),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,pt),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,pt)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,pt),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,pt),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,pt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Tt.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=h2()),D){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ar(j,O),a&&r.fog===!0&&yt.refreshFogUniforms(j,a),yt.refreshMaterialUniforms(j,r,be,ye,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ov.upload(P,nr(v),j,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ov.upload(P,nr(v),j,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),pe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(pe),ce=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),pe=e.scissorTest}else ue.copy(Ce).multiplyScalar(be).round(),de.copy(we).multiplyScalar(be).round(),pe=Te;if(n!==0&&(r=j),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(pe),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function z(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=z(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=z(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,M),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,F.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pr._getDrawingBufferColorSpace(e),t.unpackColorSpace=pr._getUnpackColorSpace()}},_2=t({Assets:()=>v2}),v2={meta:{},sheets:{},tex:{},news:[],async loadImage(e){let t=new Image;return t.decoding=`async`,t.src=e,await t.decode(),t},emeta:{},roster:null,_fl:{},_sh:{},field(e){return this.tex[e+`_fl_col`]?Promise.resolve():this._fl[e]?this._fl[e]:this._fl[e]=Promise.all([`fl_col`,`fl_nor`,`wl_col`,`wl_nor`].map(async t=>{let n=new Cr(await this.loadImage(`./field/`+e+`_`+t+`.webp`));n.colorSpace=t.endsWith(`nor`)?``:rn,n.anisotropy=4,n.needsUpdate=!0,this.tex[e+`_`+t]=n})).then(()=>{})},sheet(e){if(!e||e.startsWith(`@`)||this.sheets[e])return Promise.resolve();if(this._sh[e])return this._sh[e];let t=this.emeta[e];return t?this._sh[e]=this.loadImage(`./sprites/e/`+e+`.webp`).then(n=>{let r=new Cr(n);r.magFilter=x,r.minFilter=x,r.generateMipmaps=!1,r.colorSpace=rn,r.needsUpdate=!0,this.sheets[e]=Object.assign({key:e,tex:r,img:n},t)}):Promise.resolve()},async atlas(e,t){let n=await(await fetch(`./sprites/`+e+`.atlas.json`)).json(),r=await Promise.all(n.pages.map(async(t,n)=>{let r=new Cr(await this.loadImage(`./sprites/`+e+`_`+n+`.webp`));return r.magFilter=x,r.minFilter=x,r.generateMipmaps=!1,r.colorSpace=rn,r.needsUpdate=!0,r})),i={key:t,tex:r[0],img:null,cw:1,ch:1,ground:0,cols:1,rows:1,d:n.d,rects:n.rects,pages:r,pw:n.pages,layout:n.layout};if(this.sheets[t]&&this.sheets[t].rects){let e=this.sheets[t],i=e.rects.length,a=e.pages.length;e.rects.push(...n.rects.map(e=>[e[0]+a,...e.slice(1)])),e.pages.push(...r),e.pw.push(...n.pages);for(let t in n.layout)e.layout[t]=n.layout[t].map(e=>e+i);return e}return this.sheets[t]=i,i},sheetsFor(e){return Promise.all([...new Set(e)].map(e=>this.sheet(e)))},async init(e){this.meta=await(await fetch(`./sprites/meta.json`)).json(),this.emeta=await(await fetch(`./sprites/e/meta.json`)).json(),this.roster=await(await fetch(`./data/roster.json`)).json();try{this.news=await(await fetch(`./data/news.json`,{cache:`no-cache`})).json()}catch{this.news=[]}delete this.meta.hero;let t=Object.keys(this.meta),n=[`b_dungeon`,`lobby`,`train`].flatMap(e=>[`fl_col`,`fl_nor`,`wl_col`,`wl_nor`].map(t=>e+`_`+t+`.webp`)).concat([`stone.png`,`flame.png`]),r=0,i=t.length+n.length;await Promise.all([this.atlas(`hero3`,`hero`),...t.map(async t=>{let n=await this.loadImage(`./sprites/`+t+`.webp`),a=new Cr(n);a.magFilter=x,a.minFilter=x,a.generateMipmaps=!1,a.colorSpace=rn,a.needsUpdate=!0,this.sheets[t]=Object.assign({key:t,tex:a,img:n},this.meta[t]),e(++r/i)}),...n.map(async t=>{let n=await this.loadImage(`./field/`+t),a=t.replace(/\.(webp|png)$/,``),o=new Cr(n);o.colorSpace=a.endsWith(`nor`)?``:rn,o.anisotropy=4,a===`flame`&&(o.magFilter=x,o.minFilter=x,o.generateMipmaps=!1),o.needsUpdate=!0,this.tex[a]=o,e(++r/i)})])}},y2=1/24,b2=`varying vec2 vUv;varying float vY;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vY=position.y;gl_Position=projectionMatrix*viewMatrix*w;}`,x2=`uniform sampler2D map;uniform vec4 uRect;uniform float uFlip,uFlash,uOpacity,uDissolve,uEmerge,uLight,uH;uniform vec3 uFlashCol,uEdgeCol,uTint;uniform vec4 uHue;varying vec2 vUv;varying float vY;
vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=vUv;if(uFlip>0.5)uv.x=1.0-uv.x;vec4 c=texture2D(map,vec2(uRect.x+uv.x*uRect.z,uRect.y+uv.y*uRect.w));if(c.a<0.5)discard;
 vec3 base=c.rgb;if(uHue.w>2.5){vec3 h=rgb2hsv(base);float skin=step(h.x,0.11)+step(0.97,h.x);skin=clamp(skin,0.,1.)*step(h.y,0.62)*step(0.45,h.z);float gold=step(0.095,h.x)*step(h.x,0.17)*step(0.42,h.y);float keep=smoothstep(0.06,0.2,h.y)*(1.-max(skin,gold));if(uHue.w>3.5)h.x=mix(h.x,uHue.x,keep);else h.x=fract(h.x+uHue.x*keep);h.y=min(1.,mix(h.y,h.y*uHue.y,keep));h.z*=mix(1.,uHue.z,keep);base=hsv2rgb(h);}else if(uHue.w>0.5){vec3 h=rgb2hsv(base);if(uHue.w>1.5){float keep=smoothstep(0.05,0.25,h.y);h.x=mix(h.x,uHue.x,keep);h.y=min(1.,mix(h.y,max(h.y,0.35),keep)*uHue.y);}else{h.x=fract(h.x+uHue.x);h.y=min(1.,h.y*uHue.y);}h.z*=uHue.z;base=hsv2rgb(h);}
 vec3 col=base*uLight*uTint;col=mix(col,uFlashCol,uFlash);
 float n=vn(vUv*vec2(18.0,26.0));
 if(uDissolve>0.0){float t=n*0.85+vUv.y*0.15;if(t<uDissolve)discard;float e=smoothstep(uDissolve+0.08,uDissolve,t);col=mix(col,uEdgeCol*2.2,e);}
 if(uEmerge<1.0){float lim=uEmerge*1.15-0.08+n*0.08;if(vUv.y>lim)discard;float e=smoothstep(lim-0.12,lim,vUv.y);col=mix(col,vec3(0.75,0.45,1.0)*1.8,e);col=mix(col,vec3(0.35,0.15,0.6),(1.0-uEmerge)*0.5);}
 gl_FragColor=vec4(col,uOpacity);}`,S2=class{mesh;mat;shadow;sheet;anims;cur=``;fi=0;t=0;loop=!0;done=!1;speed=1;scale;constructor(e,t,n=1,r){this.sheet=e,this.scale=n,this.anims=r||e.anims||{};let i=e.cw*y2*n,a=e.ch*y2*n,o=e.rects?new K(1,1):new K(i,a);e.rects||o.translate(0,a/2-(e.ch-e.ground)*y2*n,0),this.mat=new xp({uniforms:{map:{value:e.tex},uRect:{value:new wr(0,0,1,1)},uFlip:{value:0},uFlash:{value:0},uOpacity:{value:1},uDissolve:{value:0},uEmerge:{value:1},uLight:{value:1},uH:{value:a},uFlashCol:{value:new V(1,1,1)},uEdgeCol:{value:new V(1,.6,.2)},uTint:{value:new V(1,1,1)},uHue:{value:new wr(0,1,1,0)}},vertexShader:b2,fragmentShader:x2,transparent:!0}),this.mesh=new U(o,this.mat),this.mesh.rotation.x=-.3,this.mesh.renderOrder=3;let s=e.rects?.62*n:Math.max(.35,e.cw*y2*n*.32);this.shadow=new U(new xu(1,24),new H({color:0,transparent:!0,opacity:.35,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(s,s*.45,1),this.shadow.renderOrder=1,t.add(this.mesh),t.add(this.shadow),this.showCell(0)}flip=!1;lastCell=0;showCell(e){let t=this.sheet;if(this.lastCell=e,t.rects){let n=t.rects[e];if(!n)return;let r=t.pw[n[0]];this.mat.uniforms.map.value=t.pages[n[0]],this.mat.uniforms.uRect.value.set(n[1]/r[0],1-(n[2]+n[4])/r[1],n[3]/r[0],n[4]/r[1]);let i=y2*this.scale/t.d,a=-n[5]*i,o=(n[3]-n[5])*i;if(this.flip){let e=a;a=-o,o=-e}let s=n[6]*i,c=(n[6]-n[4])*i,l=this.mesh.geometry.attributes.position;l.setXYZ(0,a,s,0),l.setXYZ(1,o,s,0),l.setXYZ(2,a,c,0),l.setXYZ(3,o,c,0),l.needsUpdate=!0,this.mesh.geometry.computeBoundingSphere(),this.mat.uniforms.uH.value=n[4]*i}else this.mat.uniforms.uRect.value.set(e%t.cols/t.cols,1-(Math.floor(e/t.cols)+1)/t.rows,1/t.cols,1/t.rows)}play(e,t=!0,n=!1){this.anims[e]||(e=this.anims.idle?`idle`:Object.keys(this.anims)[0]),(this.cur!==e||n)&&(this.cur=e,this.fi=0,this.t=0,this.loop=t,this.done=!1,this.showCell(this.anims[e][0][0]))}update(e){let t=this.anims[this.cur];if(t){for(this.t+=e*1e3*this.speed;this.t>=t[this.fi][1];)if(this.t-=t[this.fi][1],this.fi+1>=t.length){if(this.loop)this.fi=0;else{this.done=!0,this.t=0;break}}else this.fi++;this.showCell(t[this.fi][0])}}place(e,t,n,r){this.mesh.position.set(e,t,n),this.mat.uniforms.uFlip.value=+!!r,this.sheet.rects&&r!==this.flip&&(this.flip=r,this.showCell(this.lastCell)),this.shadow.position.set(e,.03,n);let i=Math.max(.4,1-t*.25);this.shadow.scale.x=this.shadow.scale.y/.45*i,this.shadow.material.opacity=.35*i}dispose(){this.mesh.parent?.remove(this.mesh),this.shadow.parent?.remove(this.shadow),this.mesh.geometry.dispose(),this.mat.dispose(),this.shadow.geometry.dispose()}},C2=null,w2,T2,E2,e4;function t4(){if(C2)return C2;C2=new(window.AudioContext||window.webkitAudioContext),(w2=C2.createGain()).connect(C2.destination),T2=C2.createGain(),E2=C2.createGain(),T2.connect(w2),E2.connect(w2),e4=C2.createConvolver();let e=C2.sampleRate*2.2,t=C2.createBuffer(2,e,C2.sampleRate);for(let n=0;n<2;n++){let r=t.getChannelData(n);for(let t=0;t<e;t++)r[t]=(Math.random()*2-1)*(1-t/e)**2.6}e4.buffer=t;let n=C2.createGain();return n.gain.value=.22,e4.connect(n),n.connect(w2),n4(),C2}function n4(){C2&&(T2.gain.value=o.d.settings.se,E2.gain.value=o.d.settings.bgm*.55)}function r4(e){let t=C2,n=t.createBuffer(1,t.sampleRate*e,t.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=t.createBufferSource();return i.buffer=n,i}function i4(e,t,n,r,i){e.gain.setValueAtTime(0,t),e.gain.linearRampToValueAtTime(r,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+i)}function a4(e,t,n,r,i,a=T2,o=C2.currentTime){let s=C2.createOscillator(),c=C2.createGain();return s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+r),i4(c,o,.005,i,r),s.connect(c),c.connect(a),s.start(o),s.stop(o+r+.05),c}function o4(e,t,n,r,i=`bandpass`,a=C2.currentTime){let o=r4(e+.05),s=C2.createBiquadFilter(),c=C2.createGain();return s.type=i,s.frequency.setValueAtTime(t,a),s.Q.value=n,i4(c,a,.004,r,e),o.connect(s),s.connect(c),c.connect(T2),o.start(a),o.stop(a+e+.05),s}var s4={swing:()=>{o4(.16,1800,1.2,.35).frequency.exponentialRampToValueAtTime(500,C2.currentTime+.15)},charge:()=>{o4(.35,900,2,.4).frequency.exponentialRampToValueAtTime(3e3,C2.currentTime+.3),a4(`sawtooth`,120,60,.3,.12)},hit:()=>{o4(.08,2500,.8,.45),a4(`square`,220,90,.09,.12)},crit:()=>{o4(.12,3200,.7,.5),a4(`triangle`,880,1320,.15,.2),a4(`square`,180,70,.14,.18)},kill:()=>{o4(.35,1200,.6,.35,`lowpass`),a4(`sine`,660,1320,.25,.15),a4(`triangle`,990,1980,.3,.08)},bossdown:()=>{o4(1.4,400,.5,.7,`lowpass`),a4(`sawtooth`,110,30,1.3,.3),a4(`sine`,523,1046,1,.2)},spawn:()=>{o4(.9,300,3,.25).frequency.exponentialRampToValueAtTime(1400,C2.currentTime+.8),a4(`sine`,140,280,.8,.08)},wind:()=>a4(`triangle`,400,900,.25,.06),slam:()=>{o4(.5,180,.7,.7,`lowpass`),a4(`sine`,90,35,.45,.5)},shot:()=>{a4(`square`,1200,300,.12,.08),o4(.06,3e3,1,.15)},hurt:()=>{a4(`sawtooth`,300,80,.2,.25),o4(.15,800,1,.3)},dodge:()=>{o4(.2,600,1.5,.25).frequency.exponentialRampToValueAtTime(2600,C2.currentTime+.18)},unlock:()=>{let e=C2.currentTime;[523,659,784,1046].forEach((t,n)=>a4(`triangle`,t,t,.5,.14,T2,e+n*.06)),o4(.6,5e3,.5,.12,`highpass`)},ui:()=>a4(`sine`,880,1100,.06,.08),ok:()=>{a4(`triangle`,660,660,.1,.1),a4(`triangle`,990,990,.14,.08,T2,C2.currentTime+.07)},skill:()=>{o4(.25,1200,1.4,.35).frequency.exponentialRampToValueAtTime(3600,C2.currentTime+.22),a4(`triangle`,520,1040,.22,.12)},beam:()=>{a4(`sawtooth`,220,880,.3,.12),o4(.35,2400,.8,.3)},shoot:()=>{a4(`triangle`,1400,500,.12,.1),o4(.07,4e3,1,.12)},zap:()=>{o4(.1,5e3,3,.3),a4(`square`,1800,600,.08,.06)},ougi:()=>{let e=C2.currentTime;o4(1.6,300,.6,.6,`lowpass`),a4(`sawtooth`,70,35,1.4,.3),[392,523,659,784,1046].forEach((t,n)=>a4(`triangle`,t,t*1.01,1.2,.12,T2,e+.1+n*.05)),o4(1.2,6e3,.4,.2,`highpass`,e+.2)},cut:()=>{o4(.4,2800,.6,.5),a4(`triangle`,1320,2640,.3,.12)},fall:()=>{o4(.9,220,.5,.6,`lowpass`),a4(`sine`,120,40,.9,.35)},door:()=>{a4(`sine`,220,440,1.2,.15),a4(`sine`,330,660,1.2,.1),o4(1,1500,.5,.1,`highpass`)}},Y={play(e){if(C2)try{s4[e]?.()}catch{}},unlock(){t4(),C2.resume(),n4(),l4.resume()},vol:n4},c4={title:{bpm:72,key:57,prog:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,5]],lead:`7.5.3.2.0...3.5.7.10.7...`,bass:`0...0...`,pad:`sine`,leadT:`triangle`,drum:``},lobby:{bpm:92,key:60,prog:[[0,4,7,11],[5,9,12,16],[2,5,9,12],[7,11,14,17]],lead:`4.7.11.9.7...4.2.4.7.....`,bass:`0.0.7.0.`,pad:`triangle`,leadT:`sine`,drum:`k...s...k.k.s...`},dungeon:{bpm:118,key:50,prog:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]],lead:`12.10.7.10.12.15.14.12.10.7....`,bass:`0.0.0.12.0.0.-2.10.`,pad:`sawtooth`,leadT:`square`,drum:`k.h.s.h.k.k.s.h.`},water:{bpm:84,key:57,prog:[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,5]],lead:`16.14.11.9.11.14.16....19.16..`,bass:`0...7...0...5...`,pad:`sine`,leadT:`sine`,drum:`k.......h...h...`},desert:{bpm:104,key:52,prog:[[0,1,4,7],[0,1,5,8],[-2,1,5,7],[0,1,4,7]],lead:`12.13.16.13.12.10.8.7.8.10.12...`,bass:`0.0.0.1.0.0.-2.0.`,pad:`triangle`,leadT:`square`,drum:`k..hk.h.k..hs.h.`},library:{bpm:76,key:62,prog:[[0,3,7,10],[5,8,12,15],[-2,2,5,9],[3,7,10,14]],lead:`15.14.12.10.12...7.8.10.12.14...`,bass:`0...5...-2...3...`,pad:`triangle`,leadT:`triangle`,drum:`....h.......h...`},ice:{bpm:88,key:64,prog:[[0,4,7,14],[-3,0,4,11],[-5,-1,2,9],[-7,-3,0,7]],lead:`19.16.14.11.14...19.21.19.16....`,bass:`0.......-3......`,pad:`sine`,leadT:`triangle`,drum:`..h...h...h...h.`},toys:{bpm:132,key:65,prog:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],lead:`12.14.16.12.16.19.16.14.12.11.12...`,bass:`0.7.0.7.5.12.5.12.`,pad:`square`,leadT:`square`,drum:`k.h.s.h.k.h.s.hh`},storm:{bpm:140,key:50,prog:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],lead:`12.15.17.15.19.17.15.12.10.12....`,bass:`0.0.0.0.-4.-4.-2.-2.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hskkhsk.hskhss`},magma:{bpm:126,key:45,prog:[[0,3,6],[1,4,8],[0,3,6],[-1,3,6]],lead:`12.13.15.12.18.15.13.12.11.12....`,bass:`0.0.12.0.1.1.13.1.`,pad:`sawtooth`,leadT:`square`,drum:`k.k.s.h.k.k.s.hs`},crumble:{bpm:96,key:48,prog:[[0,3,7],[-1,3,6],[-2,2,5],[-5,-2,2]],lead:`12...11...10...7.8.10.12...`,bass:`0...0...-1...-2...`,pad:`sawtooth`,leadT:`triangle`,drum:`k.......s.......`},dream:{bpm:70,key:67,prog:[[0,4,7,11],[2,5,9,12],[4,7,11,14],[-3,0,4,7]],lead:`19.16.12.16.19.21.19...16.14.12....`,bass:`0.......2.......`,pad:`sine`,leadT:`sine`,drum:``},space:{bpm:80,key:55,prog:[[0,7,14,16],[-3,4,11,12],[-5,2,9,11],[-7,0,7,14]],lead:`24.19.16.14.16...12.14.16.19....`,bass:`0...............`,pad:`sine`,leadT:`triangle`,drum:`....h.......h...`},clock:{bpm:120,key:57,prog:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]],lead:`12.12.15.12.14.14.17.14.12.10.12...`,bass:`0.7.0.7.-2.5.-2.5.`,pad:`triangle`,leadT:`square`,drum:`h.h.h.h.h.h.h.hk`},throne:{bpm:100,key:50,prog:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],lead:`15.14.12.15.19.17.15.14.12...`,bass:`0...0...-4...-2...`,pad:`sawtooth`,leadT:`triangle`,drum:`k.......k...s...`},rest:{bpm:66,key:62,prog:[[0,4,7,11],[5,9,12,16],[-3,0,4,7],[2,5,9,12]],lead:`16...14.12...11.12.14...`,bass:`0.......5.......`,pad:`sine`,leadT:`sine`,drum:``},summit:{bpm:112,key:60,prog:[[0,4,7,11],[-3,0,4,7],[5,9,12,16],[7,11,14,17]],lead:`12.16.19.21.19.16.14.12.14.16.12...`,bass:`0.0.7.0.-3.-3.4.-3.`,pad:`triangle`,leadT:`triangle`,drum:`k...h...k.h.h...`},final:{bpm:156,key:50,prog:[[0,3,7],[1,5,8],[-2,2,5],[-4,0,3]],lead:`12.15.19.17.15.17.19.22.20.19.17.15.13.12...`,bass:`0.0.12.0.1.1.13.1.-2.-2.10.-2.-4.-4.8.-4.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hsk.hskkhsk.ss`},boss:{bpm:148,key:52,prog:[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]],lead:`12.12.15.12.18.17.15.13.12...`,bass:`0.0.12.0.0.0.13.1.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hsk.hsk.hsk.ss`}},l4={cur:``,timer:0,step:0,nodes:[],play(e){this.cur!==e&&(this.cur=e,this.step=0,clearInterval(this.timer),this.timer=0,C2&&this.start())},resume(){this.cur&&C2&&!this.timer&&this.start()},start(){let e=c4[this.cur];if(!e||!C2)return;let t=60/e.bpm/2,n=C2.currentTime+.1;this.timer=setInterval(()=>{if(C2)for(;n<C2.currentTime+.25;)this.tick(e,n,t),n+=t,this.step++},60)},tick(e,t,n){let r=C2,i=Math.floor(this.step/16)%e.prog.length,a=this.step%16,o=e.prog[i],s=t=>440*2**((e.key+t-69)/12);if(a===0)for(let i of o){let a=r.createOscillator(),o=r.createGain(),c=r.createBiquadFilter();a.type=e.pad,a.frequency.value=s(i),c.type=`lowpass`,c.frequency.value=900,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.035,t+.4),o.gain.linearRampToValueAtTime(0,t+n*16),a.connect(c),c.connect(o),o.connect(E2),o.connect(e4),a.start(t),a.stop(t+n*16+.1)}let c=e.lead.split(`.`),l=c[this.step%c.length];if(l!==``&&l!==void 0&&(this.step>>4)%2==1){let i=+l,a=r.createOscillator(),o=r.createGain();a.type=e.leadT,a.frequency.value=s(i+12),i4(o,t,.01,.05,n*1.8),a.connect(o),o.connect(E2),o.connect(e4),a.start(t),a.stop(t+n*2)}let u=e.bass.split(`.`),d=u[a%u.length];if(d!==``&&d!==void 0){let e=r.createOscillator(),i=r.createGain();e.type=`triangle`,e.frequency.value=s(+d+o[0]-24),i4(i,t,.01,.12,n*1.6),e.connect(i),i.connect(E2),e.start(t),e.stop(t+n*2)}let f=e.drum[a];if(f===`k`){let e=r.createOscillator(),n=r.createGain();e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(40,t+.12),i4(n,t,.002,.35,.14),e.connect(n),n.connect(E2),e.start(t),e.stop(t+.2)}else if(f===`s`||f===`h`){let e=r4(.2),n=r.createBiquadFilter(),i=r.createGain();n.type=f===`s`?`bandpass`:`highpass`,n.frequency.value=f===`s`?1800:7e3,i4(i,t,.002,f===`s`?.16:.05,f===`s`?.12:.04),e.connect(n),n.connect(i),i.connect(E2),e.start(t),e.stop(t+.2)}}},u4=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=0.5,s=0.0;for(int i=0;i<5;i++){s+=a*vn(p);p*=2.03;a*=0.5;}return s;}`,d4=`varying vec2 vUv;varying vec3 vL;varying vec3 vW;void main(){vUv=uv;vL=position;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f4=`uniform float uT,uOn;uniform vec3 uA,uB;varying vec2 vUv;${u4}
void main(){vec2 d=vUv-0.5;d.y*=0.82;float r=length(d)*2.0;float a=atan(d.y,d.x);float sw=fbm(vec2(a*2.0+r*3.0-uT*1.2,r*4.0-uT*0.8));float core=smoothstep(1.0,0.0,r);
 float ring=smoothstep(0.06,0.0,abs(r-0.92));vec3 c=mix(uA,uB,sw)*(0.6+1.2*sw)*core+ring*uB*1.6;c+=pow(core,6.0)*vec3(1.0)*0.8;
 float al=clamp(core*1.2+ring,0.0,1.0);c*=mix(0.18,1.0,uOn);gl_FragColor=vec4(c,al*mix(0.55,1.0,uOn));}`,p4=`uniform float uT,uP;varying vec2 vUv;${u4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float n=fbm(d*4.0+vec2(uT*0.6,-uT*0.9));float n2=fbm(d*7.0-vec2(uT*1.1,uT*0.4));
 float grow=smoothstep(0.0,0.25,uP)*smoothstep(1.0,0.7,uP);float m=smoothstep(1.0,0.2+0.5*n,r)*grow;
 vec3 c=mix(vec3(0.25,0.05,0.45),vec3(0.85,0.45,1.0),n2);c+=smoothstep(0.75,1.0,n2)*vec3(1.0,0.8,1.0)*0.6;gl_FragColor=vec4(c,m*(0.55+0.45*n));}`,m4=`uniform float uT,uP;varying vec2 vUv;${u4}
void main(){float n=fbm(vec2(vUv.x*5.0,vUv.y*2.5-uT*1.6));float side=smoothstep(0.0,0.3,vUv.x)*smoothstep(1.0,0.7,vUv.x);float top=smoothstep(1.0,0.2,vUv.y);
 float grow=smoothstep(0.0,0.2,uP)*smoothstep(1.0,0.55,uP);vec3 c=mix(vec3(0.3,0.08,0.5),vec3(0.9,0.6,1.0),n);gl_FragColor=vec4(c,side*top*n*grow*0.9);}`,h4=`uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${u4}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=uP*1.3;float tr=smoothstep(head-0.6,head,t)*step(t,head);
 float rr=(r-uR0)/(uR1-uR0);float band=smoothstep(0.0,0.4,rr)*smoothstep(1.05,0.8,rr);float edge=smoothstep(0.72,1.0,rr);float n=fbm(vec2(t*7.0-uT*8.0,rr*3.0));
 vec3 c=mix(uCol,vec3(1.0),edge*0.85);gl_FragColor=vec4(c*uW,tr*band*(0.55+0.6*n)*(1.0-uP*0.5));}`,g4=`uniform vec3 uCol;uniform float uT,uP;varying vec2 vUv;${u4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float an=atan(d.y,d.x);float w=0.16*(1.0-uP)+0.03;float n=fbm(vec2(an*3.0,uT*2.0)+r*4.0);float ring=smoothstep(w,0.0,abs(r-uP*(0.85+0.15*n)));
 float core=smoothstep(uP,0.0,r)*0.3*(1.0-uP);gl_FragColor=vec4(mix(uCol,vec3(1.0),ring*0.6),(ring*(0.8+0.4*n)+core)*(1.0-uP*uP));}`,_4=`uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${u4}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=min(1.0,uP*3.0);if(t>head)discard;
 float rr=(r-uR0)/(uR1-uR0);float w=0.5+0.5*sin(t*3.14159);float c0=0.5-w*0.42,c1=0.5+w*0.42;float n=fbm(vec2(t*14.0,rr*9.0));float dry=fbm(vec2(t*40.0,rr*2.0));
 float m=smoothstep(c0-0.06,c0+0.02,rr+n*0.12)*smoothstep(c1+0.06,c1-0.02,rr-n*0.12);m*=step(0.28+t*0.35,dry+0.5);float fade=1.0-smoothstep(0.55,1.0,uP);
 gl_FragColor=vec4(uCol*(0.6+0.4*n),m*0.92*fade);}`,v4=`varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,y4=e=>e<0?0:e>1?1:e*e*(3-2*e),b4=(e,t,n)=>e+(t-e)*n;function x4(){return new Promise(e=>{let t=document.createElement(`div`);t.className=`intro`,t.innerHTML=`<canvas></canvas><div class="lbx t"></div><div class="lbx b"></div><div class="itx"></div><button class="iskip">とばす ▶▶</button>`,document.body.appendChild(t);let n=t.querySelector(`canvas`),r=t.querySelector(`.itx`),i=new g2({canvas:n,antialias:!0});i.setPixelRatio(Math.min(1.5,devicePixelRatio)),i.toneMapping=4,i.toneMappingExposure=1.05,i.outputColorSpace=rn;let a=new ha,o=new dh(40,1,.1,900),s=()=>{i.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix()};s(),addEventListener(`resize`,s);let c=new pa(0xbfd8f0,.006);a.fog=c;let l={uT:{value:0},uM:{value:0}},u=new U(new dp(600,32,16),new xp({side:1,depthWrite:!1,fog:!1,uniforms:l,vertexShader:v4,fragmentShader:`uniform float uT,uM;varying vec3 vW;${u4}void main(){vec3 d=normalize(vW);float h=d.y;vec3 day=mix(vec3(1.0,0.93,0.82),vec3(0.38,0.62,0.95),smoothstep(-0.05,0.5,h));vec3 sd=normalize(vec3(-0.4,0.3,-1.0));day+=vec3(1.0,0.9,0.7)*pow(max(0.0,dot(d,sd)),40.0)*0.8;float cl=fbm(d.xz/(h+0.3)*2.0+uT*0.01);day=mix(day,vec3(1.0),smoothstep(0.55,0.8,cl)*smoothstep(0.0,0.3,h)*0.8);
    vec3 night=mix(vec3(0.35,0.16,0.42),vec3(0.03,0.02,0.1),smoothstep(-0.1,0.6,h));float st=step(0.997,fract(sin(dot(floor(d.xy*400.0+d.z*300.0),vec2(12.9898,78.233)))*43758.5453));night+=st*smoothstep(0.05,0.3,h)*vec3(0.9,0.9,1.0);night+=vec3(0.5,0.25,0.7)*smoothstep(0.6,0.9,fbm(d.xz*3.0+uT*0.02))*0.35*smoothstep(0.0,0.4,h);
    gl_FragColor=vec4(mix(day,night,uM),1.0);}`}));a.add(u);let d=new gh(0xfff0d8,2.2);d.position.set(-30,40,-60),a.add(d);let f=new Em(0xcfe4ff,4876858,.9);a.add(f);let p=new K(600,600,160,160);p.rotateX(-Math.PI/2);let m=p.attributes.position,h=new Float32Array(m.count*3),g=new V,_=(e,t)=>{let n=Math.abs(e-Math.sin(t*.04)*6),r=(Math.sin(e*.05)*Math.cos(t*.04)+Math.sin(e*.13+t*.09)*.4)*2.2;return r*=Math.min(1,n/14),t<-120&&(r+=0),r};for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getZ(e);m.setY(e,_(t,n));let r=Math.abs(t-Math.sin(n*.04)*6);g.setHSL(.27+Math.sin(t*.2+n*.13)*.02,.48,.34+Math.sin(t*.07)*.04),r<2.2?g.set(0xb8a47a):r<3&&g.lerp(new V(0xb8a47a),.5),h.set([g.r,g.g,g.b],e*3)}p.setAttribute(`color`,new Co(h,3)),p.computeVertexNormals(),a.add(new U(p,new q({vertexColors:!0,roughness:1})));let v=new ni,y=new or,b=new B,x=new B,S=(e,t)=>e+Math.random()*(t-e),C=new yl(new Su(.06,.7,3),new q({color:5939262,roughness:1}),9e3);for(let e=0;e<9e3;e++){let t=S(-160,30),n=Math.sin(t*.04)*6+(Math.random()<.5?-1:1)*S(2.6,30);v.compose(b.set(n,_(n,t)+.3,t),y.setFromEuler(new fi(S(-.3,.3),0,S(-.3,.3))),x.set(1,S(.6,1.6),1)),C.setMatrixAt(e,v),C.setColorAt(e,new V(5939262).offsetHSL(S(-.02,.03),0,S(-.08,.08)))}a.add(C);let w=new yl(new op(1,2),new q({roughness:1}),900),T=new yl(new G(.2,.3,1,7),new q({color:6965802}),200),E=0;for(let e=0;e<180;e++){let t=S(-200,20),n=Math.sin(t*.04)*6+(Math.random()<.5?-1:1)*S(8,60),r=_(n,t),i=S(1.4,3);v.compose(b.set(n,r+i*.9,t),y.identity(),x.set(i,i*1.8,i)),T.setMatrixAt(e,v);for(let e=0;e<5;e++)v.compose(b.set(n+S(-1,1)*i,r+i*(2.3+e*.3),t+S(-1,1)*i),y.identity(),x.setScalar(i*S(.8,1.2))),w.setMatrixAt(E,v),w.setColorAt(E++,new V([5214014,6989898,4094522,8042586][e%4]))}w.count=E,a.add(w,T);let D=-150,O=new aa,k=new xp({uniforms:{uT:{value:0}},vertexShader:v4,fragmentShader:`uniform float uT;varying vec3 vW;varying vec2 vUv;${u4}void main(){float a=vUv.x*40.0,y=vW.y;float brick=step(0.08,fract(y*0.9))*step(0.06,fract(a+floor(y*0.9)*0.5));vec3 c=mix(vec3(0.16,0.12,0.24),vec3(0.3,0.24,0.4),fbm(vec2(a*0.3,y*0.2)))*(0.75+0.25*brick);float band=smoothstep(0.0,0.05,abs(fract(y*0.04-vUv.x*1.0)-0.5)-0.45);c+=vec3(0.95,0.75,0.4)*(1.0-band)*0.25;
    vec2 wp=vec2(fract(a*0.5),fract(y*0.08));float win=step(0.42,wp.x)*step(wp.x,0.58)*step(0.3,wp.y)*step(wp.y,0.55)*step(0.6,fract(sin(floor(a*0.5)*7.0+floor(y*0.08)*13.0)*43758.5));c=mix(c,vec3(1.0,0.78,0.4)*(1.2+0.3*sin(uT*2.0+y)),win);gl_FragColor=vec4(c,1.0);}`}),A=new U(new G(11,15,420,48,40,!0),k);A.position.y=205,O.add(A);for(let e=0;e<14;e++){let t=new U(new fp(15-e*.28,.9,8,48),new q({color:9075354,roughness:.7}));t.rotation.x=Math.PI/2,t.position.y=6+e*30,O.add(t)}let j=new W(3,7,.5);j.translate(1.5,3.5,0);let ee=new U(j,new q({color:3810324})),M=new W(3,7,.5);M.translate(-1.5,3.5,0);let te=new U(M,ee.material);ee.position.set(-3,0,14.6),te.position.set(3,0,14.6),O.add(ee,te);let ne=new U(new fp(3.4,.5,8,24,Math.PI),new q({color:0xc8a050,metalness:.6,roughness:.3}));ne.position.set(0,7,14.7),O.add(ne);let re=new U(new K(6,7),new H({color:0xffe0a0,transparent:!0,opacity:0,blending:2,depthWrite:!1}));re.position.set(0,3.5,14.4),O.add(re),O.position.set(Math.sin(D*.04)*6,_(Math.sin(D*.04)*6,D)-.5,D),O.visible=!1,a.add(O);let ie=new xp({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uA:{value:0}},vertexShader:v4,fragmentShader:`uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${u4}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.62,0.42,0.86),vec3(0.95,0.88,1.0),n),n*1.6*uA*e);}`});for(let e=0;e<26;e++){let e=new U(new K(90,14),ie);e.position.set(S(-40,40),S(1,9),S(-170,10)),e.rotation.y=S(-.6,.6),a.add(e)}let ae=v2.sheets.hero,oe=ae.layout,se=(e,t)=>(oe[`sword|`+e]||oe[e]||[0]).map(e=>[e,t]),N=new S2(ae,a,1.1,{walk_b:se(`walk_b`,90),idle_b:se(`idle_b`,300)});N.mesh.rotation.x=0,N.play(`walk_b`);let ce=new ph(0xffe0b0,0,40,1.4);a.add(ce);let le=new ps,ue=new Float32Array(1800);for(let e=0;e<600;e++)ue.set([S(-30,30),S(0,18),S(-170,20)],e*3);le.setAttribute(`position`,new Co(ue,3));let de=new lu({size:.25,color:0xffe8f0,transparent:!0,opacity:.8,blending:2,depthWrite:!1});a.add(new mu(le,de));let fe=[[1,5,`ある、何もすることのない午後。`],[5.6,9.6,`ひまつぶしに、知らない道を歩いてみることにした。`],[10.4,14.4,`……気がつくと、あたりは紫の霧につつまれていた。`],[15.4,19.6,`霧が晴れた先に、てっぺんの見えない塔が立っていた。`],[20.6,24.6,`扉が、ひとりでに開く。まるで、待っていたかのように。`]],pe=performance.now(),me=!1,he=-1,ge=!1,_e=0;l4.play(`title`);let ve=()=>{me||(me=!0,t.classList.add(`out`),setTimeout(()=>{cancelAnimationFrame(_e),i.dispose(),t.remove(),removeEventListener(`resize`,s),e()},800))};t.querySelector(`.iskip`).onclick=e=>{e.stopPropagation(),Y.play(`ui`),ve()};let ye=e=>Math.sin(e*.04)*6,be=0,xe=e=>{if(me)return;let n=Math.max(0,(e-pe)/1e3),s=Math.min(.05,n-be);be=n,l.uT.value=n,k.uniforms.uT.value=n,ie.uniforms.uT.value=n;let u=10-Math.min(n,22.6)*7.1,p=Math.max(-131,u),m=ye(p),h=u<=-131;N.play(h&&n<22.6?`idle_b`:`walk_b`),N.update(s);let g=p;if(n>22.6){let e=Math.min(1,(n-22.6)/2.2);g=p-e*5,N.mat.uniforms.uOpacity.value=1-Math.max(0,e-.55)*2.2}N.place(m,_(m,g),g,!1);let v=y4((n-9.5)/3)*(1-y4((n-15)/3));ie.uniforms.uA.value=v;let y=y4((n-10)/5);l.uM.value=y,c.color.lerpColors(new V(0xbfd8f0),new V(3810392),y),c.density=.006+v*.03,d.intensity=b4(2.2,.3,y),f.intensity=b4(.9,.45,y),f.color.lerpColors(new V(0xcfe4ff),new V(9071304),y),de.color.lerpColors(new V(0xffe8f0),new V(0xc8a8ff),y),O.visible=n>13.5,ce.intensity=n>20.5?Math.min(60,(n-20.5)*40):0,ce.position.set(O.position.x,O.position.y+4,-131);let b=y4((n-20.6)/2.2);ee.rotation.y=-b*1.4,te.rotation.y=b*1.4,re.material.opacity=b*.9;let x=new B(m,_(m,g)+1,g);if(n<5.5){let e=y4(n/5.5);o.position.set(m+b4(12,6.5,e),x.y+b4(1.8,.8,e),g+b4(-4,3.5,e)),o.lookAt(x.x,x.y-.5,x.z-1)}else if(n<10.5){let e=y4((n-5.5)/5),t=b4(1.1,-.5,e);o.position.set(m+Math.sin(t)*8,x.y+b4(.8,2.6,e),g+Math.cos(t)*8),o.lookAt(x.x,x.y,x.z-3)}else if(n<15.5){let e=y4((n-10.5)/5);o.position.set(m+b4(-3.5,-1.5,e),x.y+b4(2.4,1,e),g+b4(5.5,7.5,e)),o.lookAt(x.x,x.y+e*3,x.z-10-e*20)}else if(n<20.5){let e=y4((n-15.5)/5);o.position.set(m-2+e*1.5,x.y+.6,g+8-e*2),o.lookAt(O.position.x,b4(25,170,e),D)}else{let e=y4((n-20.5)/4.2);o.position.set(b4(m-.5,O.position.x,e),b4(x.y+1.6,O.position.y+3.2,e),b4(g+7,-119,e)),o.lookAt(O.position.x,O.position.y+b4(5,3.6,e),-136)}for(let e=0;e<600;e++)ue[e*3]+=.02+Math.sin(n+e)*.01,ue[e*3+1]+=Math.sin(n*.7+e)*.004,ue[e*3]>30&&(ue[e*3]=-30);le.attributes.position.needsUpdate=!0,n>20.6&&!ge&&(ge=!0,Y.play(`door`)),i.render(a,o);let S=fe.findIndex(([e,t])=>n>=e&&n<t);if(S!==he&&(he=S,r.classList.remove(`on`),S>=0&&setTimeout(()=>{r.textContent=fe[S][2],r.classList.add(`on`)},120)),n>24.8&&!t.querySelector(`.ititle`)){let e=document.createElement(`div`);e.className=`ititle`,e.innerHTML=`<span class="jp">ひまつぶしの塔</span><span class="two">2</span>`,t.appendChild(e),t.classList.add(`white`),Y.play(`unlock`)}n>29?ve():_e=requestAnimationFrame(xe)};_e=requestAnimationFrame(xe)})}var S4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},C4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},w4=new mh(-1,1,1,-1,0,1),T4=new class extends ps{constructor(){super(),this.setAttribute(`position`,new Eo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Eo([0,2,0,0,2,0],2))}},E4=class{constructor(e){this._mesh=new U(T4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},e3=class extends C4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vp.clone(e.uniforms),this.material=new xp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new E4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},t3=class extends C4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},n3=class extends C4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},r3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new Er(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:te}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e3(S4),this.copyPass.material.blending=0,this.timer=new xh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}t3!==void 0&&(r instanceof t3?n=!0:r instanceof n3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},i3=class extends C4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},a3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},o3=class e extends C4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Er(i,a,{type:te,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Er(i,a,{type:te,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Er(i,a,{type:te,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=a3;this.highPassUniforms=vp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vp.clone(S4.uniforms),this.blendMaterial=new xp({uniforms:this.copyUniforms,vertexShader:S4.vertexShader,fragmentShader:S4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new H,this._fsQuad=new E4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new xp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};o3.BlurDirectionX=new z(1,0),o3.BlurDirectionY=new z(0,1);var s3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},c3=class extends C4{constructor(){super(),this.isOutputPass=!0,this.uniforms=vp.clone(s3.uniforms),this.material=new Sp({name:s3.name,uniforms:this.uniforms,vertexShader:s3.vertexShader,fragmentShader:s3.fragmentShader}),this._fsQuad=new E4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pr.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},l3=class{r;scene=new ha;cam;comp;bloom;hd;low=new URLSearchParams(location.search).has(`lowgfx`);camTarget=new B;camOff=new B(0,13.8,22);shake=0;zoom=1;constructor(e){this.r=new g2({canvas:e,antialias:!n.mobile,powerPreference:`high-performance`}),this.r.setPixelRatio(this.low?.5:Math.min(devicePixelRatio,n.mobile?1.5:2)),this.r.shadowMap.enabled=!new URLSearchParams(location.search).has(`noshadow`),this.r.shadowMap.type=2,this.r.outputColorSpace=rn,this.r.toneMapping=4,this.r.toneMappingExposure=1.05,this.cam=new dh(38,1,.5,200),this.scene.fog=new ma(723480,30,70),this.scene.background=new V(460314),this.comp=new r3(this.r),this.comp.addPass(new i3(this.scene,this.cam)),this.bloom=new o3(new z(256,256),n.mobile?.55:.7,.5,.82),this.comp.addPass(this.bloom),this.comp.addPass(new c3),this.hd=new e3({uniforms:{tDiffuse:{value:null},uRes:{value:new z(1,1)},uFocus:{value:.5},uBand:{value:.26},uBlur:{value:n.mobile?1.6:2.4},uWarm:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uFocus,uBand,uBlur,uWarm;varying vec2 vUv;
      void main(){float d=abs(vUv.y-uFocus);float k=smoothstep(uBand,uBand+0.3,d)*uBlur;vec3 c=texture2D(tDiffuse,vUv).rgb;
       if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<12;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/3.5;vec2 o=vec2(cos(a),sin(a))*r*k/uRes;s+=texture2D(tDiffuse,vUv+o).rgb;w+=1.0;}c=s/w;}
       float l=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(l),c,1.12);
       c=mix(c,c*vec3(0.86,0.88,1.12),(1.0-smoothstep(0.0,0.45,l))*0.35*uWarm);c=mix(c,c*vec3(1.08,1.0,0.88),smoothstep(0.45,1.0,l)*0.3*uWarm);
       vec2 v=vUv-0.5;v.x*=uRes.x/uRes.y*0.7;c*=1.0-smoothstep(0.35,0.95,length(v))*0.55;
       gl_FragColor=vec4(c,1.0);}`}),this.comp.addPass(this.hd),addEventListener(`resize`,()=>this.resize()),this.resize()}resize(){let e=innerWidth,t=innerHeight;if(this.r.setSize(e,t,!1),this.fixed){let n=this.fixed.box;this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.fitRoom(n[0],n[1],n[2],n[3],n[4])}this.comp.setSize(e,t),this.hd&&this.hd.uniforms.uRes.value.set(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}fixed=null;fitRoom(e,t,n,r,i=4){let a=(e+t)/2,o=(n+r)/2+1.2,s=.6,c=[[e,0,r+.6],[t,0,r+.6],[e,i*.55,n],[t,i*.55,n],[a,i*.8,n]];for(let e=0;e<80;e++){this.camTarget.set(a,0,o);let e=this.camOff.clone().multiplyScalar(s);this.cam.position.set(a+e.x,e.y,o+e.z),this.cam.lookAt(a,.6,o-2.6),this.cam.updateMatrixWorld();let t=!0;for(let e of c){let n=new B(e[0],e[1],e[2]).project(this.cam);if(Math.abs(n.x)>.97||n.y>.9||n.y<-.93){t=!1;break}}if(t)break;s+=.02}this.fixed={x:a,z:o,zoom:s,box:[e,t,n,r,i]},this.zoom=s,this.camTarget.set(a,0,o)}focus=null;follow(e,t,n,r=!1){if(this.fixed&&(e=this.fixed.x,t=this.fixed.z,this.zoom=this.fixed.zoom,r=!0),this.focus){let r=this.focus;r.k+=(r.tk-r.k)*Math.min(1,n*2.5),e+=(r.x-e)*r.k,t+=(r.z+1.5-t)*r.k,this.zoom+=(r.zoom-this.zoom)*r.k,r.tk===0&&r.k<.01&&(this.focus=null)}let i=r?1:1-Math.exp(-n*6);this.camTarget.x+=(e-this.camTarget.x)*i,this.camTarget.z+=(t-this.camTarget.z)*i;let a=this.camOff.clone().multiplyScalar(this.zoom),o=0,s=0;this.shake>0&&(o=(Math.random()-.5)*this.shake,s=(Math.random()-.5)*this.shake,this.shake=Math.max(0,this.shake-n*2.2)),this.cam.position.set(this.camTarget.x+a.x+o,this.camTarget.y+a.y+s,this.camTarget.z+a.z),this.cam.lookAt(this.camTarget.x+o*.5,.6,this.camTarget.z-2.6)}nopost=new URLSearchParams(location.search).has(`nopost`);render(){this.nopost?this.r.render(this.scene,this.cam):this.comp.render()}toScreen(e){let t=e.clone().project(this.cam);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight,vis:t.z<1}}},u3=2e3,d3=class{geo=new ps;pts;n=0;P=new Float32Array(u3*3);V=new Float32Array(u3*3);C=new Float32Array(u3*3);S=new Float32Array(u3);A=new Float32Array(u3);L=new Float32Array(u3);LT=new Float32Array(u3);G=new Float32Array(u3);DR=new Float32Array(u3);S1=new Float32Array(u3);constructor(e){this.geo.setAttribute(`position`,new Co(this.P,3)),this.geo.setAttribute(`color`,new Co(this.C,3)),this.geo.setAttribute(`size`,new Co(this.S,1)),this.geo.setAttribute(`alpha`,new Co(this.A,1));let t=new xp({vertexShader:`attribute float size;attribute float alpha;varying vec3 vC;varying float vA;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*(300.0/-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;float a=smoothstep(1.0,0.0,r);a=a*a;gl_FragColor=vec4(vC*(1.0+smoothstep(0.4,0.0,r)),a*vA);}`,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2});this.pts=new mu(this.geo,t),this.pts.frustumCulled=!1,this.pts.renderOrder=10,e.add(this.pts)}emit(e){if(this.n>=u3)return;let t=this.n++;this.P.set([e.x,e.y,e.z],t*3),this.V.set([e.vx||0,e.vy||0,e.vz||0],t*3),this.C.set([e.c.r,e.c.g,e.c.b],t*3),this.S[t]=e.s??.4,this.S1[t]=e.s1??0,this.L[t]=this.LT[t]=e.life??.6,this.G[t]=e.g??0,this.DR[t]=e.drag??1.5,this.A[t]=1}update(e){for(let t=0;t<this.n;t++){if(this.L[t]-=e,this.L[t]<=0){let e=--this.n;for(let[n,r]of[[this.P,3],[this.V,3],[this.C,3]])for(let i=0;i<r;i++)n[t*r+i]=n[e*r+i];for(let n of[this.S,this.A,this.L,this.LT,this.G,this.DR,this.S1])n[t]=n[e];t--;continue}let n=Math.exp(-this.DR[t]*e);this.V[t*3]*=n,this.V[t*3+2]*=n,this.V[t*3+1]=this.V[t*3+1]*n-this.G[t]*e,this.P[t*3]+=this.V[t*3]*e,this.P[t*3+1]+=this.V[t*3+1]*e,this.P[t*3+2]+=this.V[t*3+2]*e;let r=this.L[t]/this.LT[t];this.A[t]=Math.min(1,r*2.2),this.S1[t]&&(this.S[t]+=(this.S1[t]-this.S[t])*Math.min(1,e*4))}this.geo.setDrawRange(0,this.n);for(let e of[`position`,`color`,`size`,`alpha`])this.geo.attributes[e].needsUpdate=!0}},f3=class{p;list=[];time=0;hitstop=0;R;flashEl;constructor(e){this.R=e,this.p=new d3(e.scene),this.flashEl=document.createElement(`div`),this.flashEl.className=`flash`,document.body.appendChild(this.flashEl)}plane(e,t,n=!0){let r=new xp({uniforms:Object.assign({uT:{value:0},uP:{value:0}},t),vertexShader:d4,fragmentShader:e,transparent:!0,depthWrite:!1,side:2,blending:n?2:1}),i=new U(new K(1,1),r);return i.renderOrder=6,this.R.scene.add(i),i}add(e){return this.list.push(e),e}mist(e,t,n){let r=this.plane(p4,{},!1);r.rotation.x=-Math.PI/2,r.position.set(e,.06,t),r.scale.setScalar(n*3.2);let i=this.plane(m4,{},!0);i.position.set(e,n*1.4,t+.1),i.scale.set(n*2.6,n*3.2,1);let a=new V(.75,.4,1);this.add({t:0,T:1.4,objs:[r,i],up:(r,o)=>{let s=r.t/r.T;for(let e of r.objs){let t=e.material;t.uniforms.uP.value=s,t.uniforms.uT.value=this.time}if(i.quaternion.copy(this.R.cam.quaternion),Math.random()<.7){let r=Math.random()*6.28,i=Math.random()*n;this.p.emit({x:e+Math.cos(r)*i,y:.1,z:t+Math.sin(r)*i,vy:1.2+Math.random()*1.6,c:a,s:.35,s1:.05,life:.9,drag:.5})}}})}slash(e,t,n,r,i,a,o,s=1){let c=new cp(a*.35,a,40,1),l=new xp({uniforms:{uT:{value:0},uP:{value:0},uCol:{value:new V(o)},uA0:{value:-r-i/2},uAL:{value:i},uR0:{value:a*.35},uR1:{value:a},uW:{value:s}},vertexShader:d4,fragmentShader:h4,transparent:!0,depthWrite:!1,blending:2,side:2}),u=new U(c,l);u.rotation.x=-Math.PI/2,u.position.set(e,t,n),u.renderOrder=7,this.R.scene.add(u),this.add({t:0,T:.2,objs:[u],up:e=>{l.uniforms.uP.value=e.t/e.T,l.uniforms.uT.value=this.time}})}ink(e,t,n,r,i,a,o=789526){let s=new cp(a*.3,a,48,1),c=new xp({uniforms:{uT:{value:0},uP:{value:0},uCol:{value:new V(o)},uA0:{value:-r-i/2},uAL:{value:i},uR0:{value:a*.3},uR1:{value:a},uW:{value:1}},vertexShader:d4,fragmentShader:_4,transparent:!0,depthWrite:!1,side:2}),l=new U(s,c);l.rotation.x=-Math.PI/2,l.position.set(e,t,n),l.renderOrder=7,this.R.scene.add(l),this.add({t:0,T:.75,objs:[l],up:e=>{c.uniforms.uP.value=e.t/e.T,c.uniforms.uT.value=this.time}})}shock(e,t,n,r){let i=this.plane(g4,{uCol:{value:new V(r)}});i.rotation.x=-Math.PI/2,i.position.set(e,.07,t),i.scale.setScalar(n*2.4),this.add({t:0,T:.45,objs:[i],up:e=>{let t=i.material;t.uniforms.uP.value=e.t/e.T,t.uniforms.uT.value=this.time}})}sparks(e,t,n,r,i=10,a=6){let o=new V(r);for(let r=0;r<i;r++){let r=Math.random()*6.28,i=Math.random()*1.2;this.p.emit({x:e,y:t,z:n,vx:Math.cos(r)*a*Math.random(),vy:Math.sin(i)*a*.8,vz:Math.sin(r)*a*Math.random(),c:o.clone().lerp(new V(1,1,1),Math.random()*.6),s:.22+Math.random()*.2,life:.25+Math.random()*.3,g:9,drag:3})}}kill(e,t,n,r,i=!1){let a=new V(r),o=new V(1,1,1),s=new V(1,.82,.35);this.shock(e,n,i?3.5:1.6,r),this.sparks(e,t+.6,n,r,i?40:18,i?9:6);for(let r=0;r<(i?30:12);r++)this.p.emit({x:e+(Math.random()-.5)*.6,y:t+.4+Math.random()*.8,z:n+(Math.random()-.5)*.6,vx:(Math.random()-.5)*.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*.8,c:a.clone().lerp(o,.4),s:.45,s1:.05,life:1+Math.random()*.6,drag:.8});for(let r=0;r<(i?16:5);r++){let r=Math.random()*6.28;this.p.emit({x:e,y:t+.5,z:n,vx:Math.cos(r)*3,vy:4+Math.random()*3,vz:Math.sin(r)*3,c:s,s:.3,life:.9,g:14,drag:1})}i?(this.flash(.5),this.R.shake=.6,this.hitstop=.18):(this.R.shake=Math.max(this.R.shake,.12),this.hitstop=Math.max(this.hitstop,.05))}pillar(e,t,n){let r=new V(n);for(let n=0;n<40;n++){let n=Math.random()*6.28,i=Math.random()*.7;this.p.emit({x:e+Math.cos(n)*i,y:.1,z:t+Math.sin(n)*i,vy:3+Math.random()*5,c:r,s:.35,s1:.05,life:1.1,drag:.3})}this.shock(e,t,2.2,n)}flash(e=.6){this.flashEl.animate([{opacity:e},{opacity:0}],{duration:260,easing:`ease-out`})}dmgText(e,t,n,r){let i=this.R.toScreen(new B(e,t,n));if(!i.vis)return;let a=document.createElement(`div`);a.className=`dmg st`,a.textContent=r,a.style.left=i.x+`px`,a.style.top=i.y+`px`,document.body.appendChild(a),setTimeout(()=>a.remove(),900)}beam(e,t,n,r,i,a){let o=new V(a),s=(i,a,o)=>{let s=new U(new K(r,i),new H({color:a,transparent:!0,opacity:o,blending:2,depthWrite:!1}));return s.geometry.translate(r/2,0,0),s.rotation.set(-Math.PI/2,0,-n),s.position.set(e,.9,t),s.renderOrder=7,this.R.scene.add(s),s},c=s(i,o,.9),l=s(i*.35,new V(1,1,1),1);for(let i=0;i<30;i++){let i=Math.random()*r;this.p.emit({x:e+Math.cos(n)*i,y:.9,z:t+Math.sin(n)*i,vx:(Math.random()-.5)*2,vy:Math.random()*2,vz:(Math.random()-.5)*2,c:o,s:.35,life:.5})}this.add({t:0,T:.45,objs:[],up:e=>{let t=e.t/e.T;for(let e of[c,l])e.scale.y=1+t*.4-(t>.6?(t-.6)*2.4:0),e.material.opacity=(e===c?.9:1)*(1-t);if(e.t+.02>=e.T)for(let e of[c,l])e.parent?.remove(e),e.geometry.dispose()}})}pillarHit(e,t,n,r){this.shock(e,t,n,r);let i=new V(r);for(let r=0;r<14;r++){let r=Math.random()*6.28;this.p.emit({x:e+Math.cos(r)*n*.5,y:.1,z:t+Math.sin(r)*n*.5,vy:5+Math.random()*4,c:i,s:.3+Math.random()*.2,life:.45,drag:.5})}}dmg(e,t,n,r,i=``){let a=this.R.toScreen(new B(e,t,n));if(!a.vis)return;let o=document.createElement(`div`);o.className=`dmg `+i,o.textContent=String(Math.round(r)),o.style.left=a.x+(Math.random()-.5)*24+`px`,o.style.top=a.y+`px`,document.body.appendChild(o),setTimeout(()=>o.remove(),820)}update(e){this.time+=e,this.p.update(e);for(let t=this.list.length-1;t>=0;t--){let n=this.list[t];if(n.t+=e,n.up(n,e),n.t>=n.T){for(let e of n.objs){e.parent?.remove(e);let t=e;t.geometry?.dispose(),t.material?.dispose()}this.list.splice(t,1)}}}},p3={up:`KeyW`,down:`KeyS`,left:`KeyA`,right:`KeyD`,attack:`KeyJ`,dodge:`Space`,act:`KeyE`,tree:`Tab`,menu:`KeyP`,sk1:`KeyU`,sk2:`KeyI`,sk3:`KeyO`,sk4:`KeyL`,ougi:`KeyH`},X={K:{...p3},keys:new Set,pressed:new Set,mx:0,my:0,stick:{x:0,y:0},btn:new Set,btnPressed:new Set,mouseDown:!1,mousePressed:!1,enabled:!0,init(){addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),[`Tab`,`Space`,`ArrowUp`,`ArrowDown`,this.K.tree,this.K.dodge].includes(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.btn.clear()});let e=document.getElementById(`view`);e.addEventListener(`mousedown`,e=>{e.button===0&&(this.mouseDown=!0,this.mousePressed=!0)}),addEventListener(`mouseup`,()=>this.mouseDown=!1),addEventListener(`mousemove`,e=>{this.mx=e.clientX,this.my=e.clientY}),e.addEventListener(`contextmenu`,e=>e.preventDefault())},press(e){this.btn.has(e)||this.btnPressed.add(e),this.btn.add(e)},release(e){this.btn.delete(e)},down(...e){return e.some(e=>this.keys.has(e)||this.btn.has(e))},hit(...e){return e.some(e=>this.pressed.has(e)||this.btnPressed.has(e))},eatAttack(){this.pressed.delete(this.K.attack),this.btnPressed.delete(`attack`),this.mousePressed=!1},attackHit(){return this.hit(this.K.attack,`attack`)||this.mousePressed},move(){let e=0,t=0;this.down(this.K.left,`ArrowLeft`)&&--e,this.down(this.K.right,`ArrowRight`)&&(e+=1),this.down(this.K.up,`ArrowUp`)&&--t,this.down(this.K.down,`ArrowDown`)&&(t+=1),e+=this.stick.x,t+=this.stick.y;let n=Math.hypot(e,t);return n>1?{x:e/n,y:t/n}:{x:e,y:t}},endFrame(){this.pressed.clear(),this.btnPressed.clear(),this.mousePressed=!1}};function m3(e,t=new ni){let n=e.attributes.position,r=e.attributes.uv,i=new B;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(t),r.setXY(e,(i.x+32)/64,1-(i.z+22)/32);r.needsUpdate=!0}function h3(e=0xffffff,t=`b_dungeon`){return new q({map:v2.tex[t+`_fl_col`],normalMap:v2.tex[t+`_fl_nor`],normalScale:new z(1.7,1.7),roughness:.78,metalness:.05,color:e})}function g3(e=0xffffff,t=`b_dungeon`){let n=v2.tex[t+`_wl_col`].clone(),r=v2.tex[t+`_wl_nor`].clone();for(let e of[n,r])e.wrapS=e.wrapT=v,e.needsUpdate=!0;return new q({map:n,normalMap:r,normalScale:new z(2.4,2.4),roughness:.9,color:e})}var _3=null;function v3(e=0xffffff,t=1){_3||(_3=v2.tex.stone.clone(),_3.wrapS=_3.wrapT=v,_3.needsUpdate=!0);let n=_3.clone();return n.repeat.set(t,t),n.needsUpdate=!0,new q({map:n,roughness:.85,color:e,bumpMap:n,bumpScale:1.2})}function y3(e,t=.5){let n=e.attributes.position,r=e.attributes.normal,i=e.attributes.uv;for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=n.getX(e),c=n.getY(e),l=n.getZ(e);a>.5?i.setXY(e,l*t,c*t):o>.5?i.setXY(e,s*t,l*t):i.setXY(e,s*t,c*t)}return i.needsUpdate=!0,e}function Z(e,t,n,r,i,a,o,s,c=.5){let l=new U(y3(new W(e,t,n),c),r);return l.position.set(i,a,o),s.add(l),l}function b3(e,t,n,r,i=.55,a){let o=v2.tex.flame.clone();o.repeat.set(.25,1),o.needsUpdate=!0,o.magFilter=x,o.minFilter=x;let s=new U(new K(i*.66,i),new H({map:o,transparent:!0,depthWrite:!1,blending:2,color:0xffe0b0}));s.position.set(t,n+i*.4,r),s.renderOrder=6,e.add(s);let c=Math.random()*4;return a?.push(e=>{o.offset.x=Math.floor(e*10+c)%4*.25,s.rotation.x=-.3}),s}function x3(e,t,n={}){let r=new aa,i=-e/2,a=e/2,o=-t/2-2,s=t/2-2,c=n.set||`b_dungeon`,l;if(n.holes&&n.holes.length){let e=new xd,t=i-1,r=a+1,c=o-1,u=s+3;e.moveTo(t,-c),e.lineTo(r,-c),e.lineTo(r,-u),e.lineTo(t,-u),e.closePath();for(let t of n.holes){let n=new bd;n.moveTo(t.x-t.w/2,-(t.z-t.d/2)),n.lineTo(t.x-t.w/2,-(t.z+t.d/2)),n.lineTo(t.x+t.w/2,-(t.z+t.d/2)),n.lineTo(t.x+t.w/2,-(t.z-t.d/2)),n.closePath(),e.holes.push(n)}(l=new lp(e)).rotateX(-Math.PI/2)}else(l=new K(e+2,t+4,1,1)).rotateX(-Math.PI/2),l.translate(0,0,(o+s)/2+1);m3(l);let u=h3(n.tint,c);n.nscale&&u.normalScale.set(n.nscale,n.nscale);let d=new U(l,u);r.add(d);let f=g3(n.wallTint,c);n.nscale&&f.normalScale.set(n.nscale*1.3,n.nscale*1.3);let p=n.wallH||4.2,m=p,h=n.sideH||p,g=(e,t,n,i,a=p)=>{let o=Math.hypot(n-e,i-t),s=new W(o,a,1.2),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)*o/16,c.getY(e)*a/8);let l=new U(s,f);return l.position.set((e+n)/2,a/2,(t+i)/2),l.rotation.y=-Math.atan2(i-t,n-e),r.add(l),l};if(!n.noWalls){if(n.gap){let e=n.gap;g(i-.6,o-.6,e.x0,o-.6),g(e.x1,o-.6,a+.6,o-.6);let t=new U(new W(e.x1-e.x0,p-e.y1,1.2),f);t.position.set((e.x0+e.x1)/2,e.y1+(p-e.y1)/2,o-.6),r.add(t)}else g(i-.6,o-.6,a+.6,o-.6)}if(n.noWalls||(g(i-.6,o-.6,i-.6,s+1,h),g(a+.6,o-.6,a+.6,s+1,h)),h<p&&!n.noWalls)for(let e of[i-.6,a+.6]){let t=new U(new W(1.2,p-h,3),f);t.position.set(e,h+(p-h)/2,o+.9),r.add(t)}let _=v3(0xb8aa98,1);if(!n.noWalls)for(let[e,t,n,c]of[[i-1.3,o-.6,a+1.3,o-.6],[i-.6,o-.6,i-.6,s+1],[a+.6,o-.6,a+.6,s+1]]){let i=Math.hypot(n-e,c-t)+.2,a=Math.abs(n-e)>.1,o=Z(a?i:1.6,.35,a?1.6:i,_,(e+n)/2,(a?p:h)+.17,(t+c)/2,r);o.renderOrder=0,Z(a?i:1.36,.4,a?1.36:i,_,(e+n)/2,.2,(t+c)/2,r)}if(!n.noWalls){let t=new U(new W(e+2.4,.5,.8),f);t.position.set(0,.25,s+1.6),r.add(t)}let v=new Em(0xb8c4ff,2759704,n.amb??.75);r.add(v);let y=new gh(0xfff0d8,n.shadow?1.25:.9);if(y.position.set(-7,16,9),r.add(y),n.shadow){y.castShadow=!0;let n=y.shadow.camera;n.left=-e/2-3,n.right=e/2+3,n.top=t/2+6,n.bottom=-t/2-6,n.near=1,n.far=60,y.shadow.mapSize.set(2048,2048),y.shadow.bias=-8e-4,y.shadow.normalBias=.03,y.target.position.set(0,0,(o+s)/2),r.add(y.target)}if(!n.noWalls){let n=document.createElement(`canvas`);n.width=4,n.height=64;let c=n.getContext(`2d`),l=c.createLinearGradient(0,0,0,64);l.addColorStop(0,`rgba(0,0,0,.62)`),l.addColorStop(1,`rgba(0,0,0,0)`),c.fillStyle=l,c.fillRect(0,0,4,64);let u=new _u(n),d=(e,t,n,i)=>{let a=new U(new K(n,1.6),new H({map:u,transparent:!0,depthWrite:!1}));a.rotation.set(-Math.PI/2,0,i),a.position.set(e,.012,t),a.renderOrder=1,r.add(a)};d(0,o+.8,e+2,0),d(i+.8,(o+s)/2+1,t+4,-Math.PI/2),d(a-.8,(o+s)/2+1,t+4,Math.PI/2)}let b=[],x=[],S=new q({color:2761760,roughness:.55,metalness:.7}),C=Math.min(m-1.2,2.9);for(let[e,t]of n.torches||[[i+1,o+.2],[a-1,o+.2],[0,o+.2]]){let n=new ph(0xffa35a,16,12,1.5);n.position.set(e,C+.3,t+.8),r.add(n),b.push(n),Z(.12,.12,.5,S,e,C-.25,t+.1,r);let i=new U(new G(.2,.1,.22,10),S);i.position.set(e,C-.05,t+.35),r.add(i);let a=new U(new W(.3,.5,.06),S);a.position.set(e,C-.35,t-.02),r.add(a),b3(r,e,C,t+.38,.62,x);let o=Math.random()*9;x.push(e=>{let t=.85+.15*Math.sin(e*9+o)*Math.sin(e*13.7+o*2);n.intensity=16*t})}return{group:r,w:e,d:t,x0:i,x1:a,z0:o,z1:s,cols:[],lights:b,anim:x}}function S3(e,t,n,r=.55,i=4.2){let a=v3(0xd8ccbc,1),o=e.group,s=new U(new G(r,r*1.06,i-.9,16,1),a);s.position.set(t,i/2,n),o.add(s);for(let e=0;e<8;e++){let a=e/8*Math.PI*2,s=new U(new W(.05,i-1.1,.05),new q({color:5918792,roughness:1}));s.position.set(t+Math.cos(a)*r*.98,i/2,n+Math.sin(a)*r*.98),o.add(s)}Z(r*2.7,.3,r*2.7,a,t,.15,n,o),Z(r*2.3,.2,r*2.3,a,t,.4,n,o),Z(r*2.7,.32,r*2.7,a,t,i-.16,n,o),Z(r*2.3,.22,r*2.3,a,t,i-.42,n,o),e.cols.push({x0:t-r*1.2,x1:t+r*1.2,z0:n-r*1.2,z1:n+r*1.2})}function C3(e,t,n,r,i,a,o,s=!0){let c=new aa,l=v3(0xb8a898,1);for(let e of[-1,1])Z(.8,i,1,l,e*(r/2+.4),i/2,0,c),Z(1.1,.4,1.3,l,e*(r/2+.4),.2,0,c);Z(r+2,.9,1.2,l,0,i+.35,0,c),Z(r+2.4,.25,1.4,l,0,i+.9,0,c);let u=new U(new sp(.32),new H({color:o}));u.position.set(0,i+.35,.65),c.add(u);let d=new xp({uniforms:{uT:{value:0},uOn:{value:+!!s},uA:{value:new V(a)},uB:{value:new V(o)}},vertexShader:d4,fragmentShader:f4,transparent:!0,depthWrite:!1,side:2}),f=new U(new K(r,i),d);f.position.set(0,i/2,.05),c.add(f);let p=new ph(o,s?10:2,8,1.8);return p.position.set(0,i/2,1.4),c.add(p),c.position.set(t,0,n),e.group.add(c),e.anim.push(e=>{d.uniforms.uT.value=e,u.rotation.y=e,p.intensity=(d.uniforms.uOn.value>.5?10:2)*(.85+.15*Math.sin(e*3))}),e.cols.push({x0:t-r/2-.8,x1:t-r/2,z0:n-.5,z1:n+.5},{x0:t+r/2,x1:t+r/2+.8,z0:n-.5,z1:n+.5}),{group:c,mat:d}}function w3(e,t,n=3.4,r=4.4,i=7,a=0xa88bff){let o=e.group,s=e.z0,c=h3(0xbfb8d8,t),l=g3(0x9a94b8,t),u=new K(n+.4,i);u.rotateX(-Math.PI/2),u.translate(0,.01,s-.6-i/2),m3(u);let d=new U(u,c);o.add(d);for(let e of[-1,1]){let t=new U(new W(.6,r+.6,i),l);t.position.set(e*(n/2+.3),(r+.6)/2,s-.6-i/2),o.add(t)}let f=new U(new W(n+1.2,.4,i),l);f.position.set(0,r+.4,s-.6-i/2),o.add(f);let p=new U(new K(n,r),new H({color:new V(a).multiplyScalar(.6)}));p.position.set(0,r/2,s-.6-i+.02),o.add(p);let m=new ph(a,6,8,1.6);return m.position.set(0,r*.6,s-2.5),o.add(m),b3(o,-n/2+.1,2.6,s-2.2,.4,e.anim),b3(o,n/2-.1,2.6,s-2.2,.4,e.anim),{end:p,L:m}}var T3=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},E3=(e,t=!0)=>{let n=new _u(e);return n.colorSpace=rn,t&&(n.magFilter=x,n.minFilter=E),n.anisotropy=4,n},e6=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,t6=null;function n6(){if(t6)return t6;let[e,t]=T3(128,128),n=e6(5);for(let e=0;e<8;e++){let r=e*16,i=70+n()*30;t.fillStyle=`rgb(${i+30},${i*.62+12},${i*.36})`,t.fillRect(0,r,128,16);for(let e=0;e<40;e++)t.fillStyle=`rgba(40,20,8,${.08+n()*.12})`,t.fillRect(n()*128,r+n()*16,10+n()*40,1);t.fillStyle=`rgba(20,10,4,.75)`,t.fillRect(0,r+15,128,1),t.fillStyle=`rgba(255,220,170,.12)`,t.fillRect(0,r,128,1)}return t6=E3(e),t6.wrapS=t6.wrapT=v,t6}var r6=(e=0xffffff)=>new q({map:n6(),color:e,roughness:.75,bumpMap:n6(),bumpScale:.8}),i6=()=>new q({color:3814448,roughness:.45,metalness:.8}),a6=(e=2758656)=>new q({color:0xe0b050,roughness:.28,metalness:.95,emissive:e});function o6(){let[e,t]=T3(128,256),n=e6(11);for(let e=0;e<6;e++){let r=e*21.3,i=52+n()*18;t.fillStyle=`rgb(${i+22},${i*.55+8},${i*.32})`,t.fillRect(r,0,22,256);for(let e=0;e<60;e++)t.fillStyle=`rgba(20,8,2,${.1+n()*.15})`,t.fillRect(r+n()*21,n()*256,1,8+n()*40);t.fillStyle=`rgba(10,4,0,.8)`,t.fillRect(r+20,0,2,256)}for(let e of[28,120,214]){t.fillStyle=`#2a2622`,t.fillRect(0,e,128,16),t.fillStyle=`#5a5450`,t.fillRect(0,e,128,2),t.fillStyle=`#141210`,t.fillRect(0,e+14,128,2);for(let n=8;n<128;n+=20)t.fillStyle=`#8a8480`,t.beginPath(),t.arc(n,e+8,3,0,7),t.fill(),t.fillStyle=`#d0ccc8`,t.fillRect(n-1,e+6,1,1)}return t.strokeStyle=`rgba(0,0,0,.6)`,t.lineWidth=4,t.strokeRect(2,2,124,252),E3(e)}function s6(e,t){let[n,r]=T3(64,160),i=r.createLinearGradient(0,0,64,0);i.addColorStop(0,e),i.addColorStop(.5,`#ffffff22`),i.addColorStop(1,e),r.fillStyle=e,r.fillRect(0,0,64,140),r.fillStyle=`rgba(0,0,0,.18)`;for(let e=0;e<64;e+=8)r.fillRect(e,0,3,140);if(r.beginPath(),r.moveTo(0,140),r.lineTo(32,160),r.lineTo(64,140),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(0,138),r.lineTo(32,158),r.lineTo(64,138),r.lineTo(64,130),r.lineTo(0,130),r.fill(),r.fillStyle=`#e8c060`,r.fillRect(0,0,64,6),r.fillRect(0,0,3,140),r.fillRect(61,0,3,140),r.fillRect(0,124,64,3),r.fillStyle=`#f2cf72`,t===`tower`){r.fillRect(26,38,12,52),r.fillRect(22,34,20,6);for(let e=0;e<3;e++)r.fillRect(22+e*8,28,4,6);r.fillRect(20,88,24,6),r.fillStyle=`#2a1040`,r.fillRect(30,52,4,8),r.fillRect(30,70,4,8),r.fillStyle=`#f2cf72`,r.beginPath(),r.arc(32,20,5,0,7),r.fill()}else{r.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,n=e%2?9:22;r.lineTo(32+Math.cos(t)*n,62+Math.sin(t)*n)}r.fill()}return E3(n)}function c6(){let[e,t]=T3(128,64),n=[`#7a3ae0`,`#e0a030`,`#3a8ae0`,`#c03a6a`,`#3ac0a0`,`#e0d060`];for(let e=0;e<9;e++){let r=Math.PI+e/9*Math.PI,i=Math.PI+(e+1)/9*Math.PI;t.fillStyle=n[e%n.length],t.beginPath(),t.moveTo(64,64),t.arc(64,64,62,r,i),t.fill()}t.fillStyle=`#ffe9a0`,t.beginPath(),t.arc(64,64,18,Math.PI,0),t.fill(),t.strokeStyle=`#1a1010`,t.lineWidth=3;for(let e=0;e<=9;e++){let n=Math.PI+e/9*Math.PI;t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.cos(n)*64,64+Math.sin(n)*64),t.stroke()}for(let e of[18,40,62])t.beginPath(),t.arc(64,64,e,Math.PI,0),t.stroke();return E3(e,!1)}function l6(e,t=256,n=64,r=`#f6e2a8`,i=`rgba(40,24,12,.0)`){let[a,o]=T3(t,n);return o.fillStyle=i,o.fillRect(0,0,t,n),o.font=`bold ${Math.floor(n*.56)}px "DotGothic16", sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=`rgba(0,0,0,.6)`,o.fillText(e,t/2+2,n/2+3),o.fillStyle=r,o.fillText(e,t/2,n/2+1),E3(a,!1)}function u6(e=`#9ff4ff`){let[t,n]=T3(512,512);n.translate(256,256),n.strokeStyle=e,n.fillStyle=e,n.lineWidth=6,n.beginPath(),n.arc(0,0,240,0,7),n.stroke(),n.lineWidth=3,n.beginPath(),n.arc(0,0,200,0,7),n.stroke();let r=e6(9);for(let e=0;e<24;e++){n.save(),n.rotate(e/24*Math.PI*2),n.translate(0,-220),n.lineWidth=3,n.beginPath();for(let e=0;e<3;e++)n.moveTo((r()-.5)*22,(r()-.5)*22),n.lineTo((r()-.5)*22,(r()-.5)*22);n.stroke(),n.restore()}for(let e=0;e<6;e++)n.save(),n.rotate(e/6*Math.PI*2),n.beginPath(),n.moveTo(0,-200),n.lineTo(173,100),n.stroke(),n.restore();return E3(t,!1)}var d6=`uniform float uT;uniform vec3 uCol;varying vec2 vUv;${u4}
void main(){float e=smoothstep(0.0,0.25,vUv.x)*smoothstep(1.0,0.75,vUv.x);float f=smoothstep(0.0,0.6,vUv.y)*0.7+0.3*vUv.y;float n=fbm(vec2(vUv.x*3.0+uT*0.1,vUv.y*1.5-uT*0.05));gl_FragColor=vec4(uCol,e*f*(0.10+0.12*n));}`;function f6(e,t,n,r,i){let a=new xp({uniforms:{uT:{value:0},uCol:{value:new V(i)}},vertexShader:d4,fragmentShader:d6,transparent:!0,depthWrite:!1,blending:2,side:2}),o=t.distanceTo(n),s=new K(r,o);s.translate(0,-o/2,0);let c=new U(s,a);return c.position.copy(t),c.lookAt(n),c.rotateX(-Math.PI/2),c.renderOrder=8,e.group.add(c),e.anim.push(e=>{a.uniforms.uT.value=e}),c}function p6(e,t,n,r=0xffe2b0,i=18){let a=new V(r),o=0;e.anim.push((e,r)=>{for(o+=r*i;o>1;)o--,t.p.emit({x:n[0]+Math.random()*(n[1]-n[0]),y:.3+Math.random()*4.5,z:n[2]+Math.random()*(n[3]-n[2]),vx:(Math.random()-.5)*.15,vy:.05+Math.random()*.12,vz:(Math.random()-.5)*.15,c:a,s:.06+Math.random()*.07,life:3+Math.random()*3,drag:.1})})}function m6(e,t,n,r,i=0xff9a3a){let a=i6(),o=e.group;for(let e=0;e<3;e++){let t=e/3*Math.PI*2,i=new U(new G(.05,.06,1.3,6),a);i.position.set(n+Math.cos(t)*.32,.62,r+Math.sin(t)*.32),i.rotation.set(Math.sin(t)*.25,0,-Math.cos(t)*.25),o.add(i)}let s=new U(new G(.62,.34,.42,14,1,!0),a);s.position.set(n,1.38,r),o.add(s);let c=new U(new fp(.62,.06,6,20),a6());c.rotation.x=Math.PI/2,c.position.set(n,1.59,r),o.add(c);let l=new U(new xu(.56,14),new H({color:0xff6a20}));l.rotation.x=-Math.PI/2,l.position.set(n,1.52,r),o.add(l),b3(o,n,1.5,r,1.1,e.anim),b3(o,n-.22,1.5,r+.05,.8,e.anim),b3(o,n+.24,1.5,r-.02,.75,e.anim);let u=new ph(i,26,13,1.5);u.position.set(n,2.4,r+.3),o.add(u);let d=new V(0xffb050),f=new V(0xff6020),p=0;e.anim.push((e,i)=>{for(u.intensity=26*(.85+.15*Math.sin(e*11+n)*Math.sin(e*7.3)),p+=i*14;p>1;)p--,t.p.emit({x:n+(Math.random()-.5)*.6,y:1.8,z:r+(Math.random()-.5)*.6,vx:(Math.random()-.5)*.4,vy:1.4+Math.random()*1.6,vz:(Math.random()-.5)*.4,c:Math.random()<.5?d:f,s:.12+Math.random()*.1,life:.7+Math.random()*.6,drag:.6})}),e.cols.push({x0:n-.65,x1:n+.65,z0:r-.65,z1:r+.65})}function h6(e,t,n,r,i,a){let o=s6(i,a),s=new U(new K(1.3,3.25,1,6),new q({map:o,transparent:!0,alphaTest:.5,roughness:.9,side:2}));s.geometry.translate(0,-1.62,0),s.position.set(t,n,r),e.group.add(s);let c=new U(new G(.04,.04,1.6,6),a6());c.rotation.z=Math.PI/2,c.position.set(t,n+.02,r+.03),e.group.add(c);for(let i of[-1,1]){let a=new U(new dp(.07,8,6),a6());a.position.set(t+i*.82,n+.02,r+.03),e.group.add(a)}let l=Math.random()*6;for(let i of[-1,1])Z(.08,.08,.34,a6(),t+i*.7,n+.02,r-.17,e.group);e.anim.push(e=>{s.rotation.x=.04+Math.max(0,Math.sin(e*.9+l))*.05,s.rotation.y=Math.sin(e*.6+l)*.02})}function g6(e,t){let n=e.z0,r=e.group,i=v3(0xcfc0ac,1),a=v3(0xa89880,1);Z(11,.12,5,a,0,.06,n+2.5,r),Z(9.6,.3,3.8,i,0,.15,n+1.9,r),Z(8.2,.5,2.6,a,0,.25,n+1.3,r);let o=a6(3809280);for(let[e,t,i]of[[11,n+5,.13],[9.6,n+3.8,.31],[8.2,n+2.6,.51]])Z(e,.04,.08,o,0,i,t,r);for(let t of[-1,1]){let o=t*4.8,s=n+1.4,c=new U(new G(.62,.68,6.6,18),i);c.position.set(o,3.8,s),r.add(c),Z(1.8,.5,1.8,a,o,.75,s,r),Z(1.6,.3,1.6,i,o,1.1,s,r),Z(1.9,.45,1.9,a,o,7.2,s,r),Z(1.6,.25,1.6,i,o,6.9,s,r);for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=new U(new W(.07,6.2,.07),new q({color:4866104,roughness:1}));n.position.set(o+Math.cos(t)*.64,3.8,s+Math.sin(t)*.64),r.add(n)}e.cols.push({x0:o-.9,x1:o+.9,z0:s-.9,z1:s+.9})}let s=n+.55,c=2.7,l=4.6;for(let e of[-1,1])Z(1,l,1.4,i,e*3.2,2.8,s,r);for(let e=0;e<11;e++){let t=e/11*Math.PI,n=(e+1)/11*Math.PI,a=(t+n)/2,o=new U(new W(1,3.2*(n-t)-.04,1.45),e===5?v3(0xe8d8c0,1):i);o.position.set(Math.cos(a)*6.4/2,5.1+Math.sin(a)*6.4/2,s),o.rotation.z=a,r.add(o)}Z(1,1.2,1.6,v3(0xf0e0c8,1),0,8.4,s+.05,r);let u=new U(new sp(.3),new H({color:0xc89aff}));u.position.set(0,8.4,s+.9),r.add(u);let d=new U(new xu(c,24,0,Math.PI),new H({map:c6(),color:0xc8b8d8}));d.position.set(0,5.1,s-.3),r.add(d);{let t=v3(0x9a8e80,1),i=v3(5918792,1),a=n-1.2,o=.75,s=7.2;for(let e=0;e<8;e++){let n=.5+(e+1)*.34;Z(5.6000000000000005,n,.77,e%2?t:i,0,n/2,a-.4-e*o,r).material.color.multiplyScalar(Math.max(.45,1-e*.06)),Z(5.6000000000000005,.05,.06,a6(),0,n+.02,a-.4-e*o+o/2,r)}for(let e of[-1,1])Z(.6,5.2,s,i,e*3,2.6,a-s/2,r);Z(6.6000000000000005,.3,s,i,0,5.05,a-s/2,r);let l=new U(new K(c*2,2.6),new H({color:0xfff0c8}));l.position.set(0,4.42,a-s+.05),r.add(l);let u=new U(new K(c*2,5),new H({color:0xffd890,transparent:!0,opacity:.18,blending:2,depthWrite:!1}));u.position.set(0,2.8,a-2.2),r.add(u);for(let t of[-1,1])b3(r,t*2.6,2.8,a-1.8,.45,e.anim);let d=new ph(0xffb060,8,7,1.6);d.position.set(0,3,a-2),r.add(d);let f=new ph(0xffe8b0,16,10,1.4);f.position.set(0,3.2,a-s+1.5),r.add(f),Z(7.4,2.2,1.2,v3(0xb8a898,1),0,6.4,a+.1,r)}let f=new q({map:o6(),roughness:.7,metalness:.1}),p=[];for(let e of[-1,1]){let t=new aa;t.position.set(e*c,.5,s-.2);let n=new U(new W(c,l,.28),[i6(),i6(),i6(),i6(),f,f]);n.position.set(-e*c/2,l/2,0),t.add(n);let i=new U(new fp(.28,.06,8,18),o);i.position.set(-e*2.25,l*.45,.2),t.add(i);let a=new U(new G(.16,.16,.1,10),o);a.rotation.x=Math.PI/2,a.position.set(-e*2.25,2.3699999999999997,.18),t.add(a);for(let n of[.5,4.1]){let r=new U(new W(1.2,.22,.06),i6());r.position.set(-e*.6,n,.17),t.add(r)}t.rotation.y=-e*.7,r.add(t),p.push(t)}let m=new ph(0xffd08a,0,14,1.4);return m.position.set(0,2.6,s+2),r.add(m),e.anim.push(e=>{u.rotation.y=e}),e.cols.push({x0:-5.6,x1:5.6,z0:n-.5,z1:n+2.7}),{open:n=>{let r=0,i=new V(0xffe6b0);e.anim.push((e,a)=>{r+=a;let o=Math.min(1,r/1.4),c=1-(1-o)**3;p[0].rotation.y=.7+c*.8,p[1].rotation.y=-.7-c*.8,m.intensity=c*40;for(let e=0;e<4;e++)t.p.emit({x:(Math.random()-.5)*5,y:.6+Math.random()*4,z:s,vz:2+Math.random()*2,vy:Math.random(),c:i,s:.12,life:.8,drag:.5});o>=1&&r<9&&(r=99,n())})}}}var _6=`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=uT*0.3;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);float pul=0.7+0.3*sin(uT*2.0);gl_FragColor=vec4(c.rgb*vec3(1.0,0.6,1.4)*1.6*pul,c.a*0.9*uOn);}`;function v6(e,t,n,r,i,a,o){let s=e.group,c=v3(0xb0a494,1),l=v3(5918792,1);for(let[e,t,o,c]of[[n-i/2-.25,r,.5,a],[n+i/2+.25,r,.5,a],[n,r-a/2-.25,i+1,.5]])Z(o,4.2,c,l,e,-2.1,t,s,.7);for(let e=0;e<8;e++){let t=a/8;Z(i-.05,.3,t+.02,e%2?c:l,n,-.2-e*.48,r+a/2-t*(e+.5),s).material.color.multiplyScalar(1-e*.09)}let u=new U(new K(i+1,a+1),new H({color:328458}));u.rotation.x=-Math.PI/2,u.position.set(n,-4.2+.1,r),s.add(u);let d=new U(new K(i,a),new xp({uniforms:{uT:{value:0}},vertexShader:d4,fragmentShader:`uniform float uT;varying vec2 vUv;${u4}void main(){float n=fbm(vUv*3.0+vec2(uT*0.1,uT*0.05));float y=vUv.y;gl_FragColor=vec4(vec3(0.08,0.03,0.14)*(0.6+n),smoothstep(0.95,0.1,y)*0.88);}`,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(n,-.6,r),s.add(d),e.anim.push(e=>{d.material.uniforms.uT.value=e});let f=v3(0xd8ccb8,1);for(let[e,t,o,c]of[[n-i/2-.35,r,.7,a+1.4],[n+i/2+.35,r,.7,a+1.4],[n,r-a/2-.35,i,.7]])Z(o,.45,c,f,e,.22,t,s),Z(o+.1,.1,c+.1,a6(),e,.47,t,s);Z(i+1.4,.12,.5,f,n,.06,r+a/2+.25,s);let p=[];for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let o=n+e*(i/2+.35),c=r+t*(a/2+.35);Z(.5,1.2,.5,f,o,.6,c,s);let l=new U(new dp(.24,10,8),a6());l.position.set(o,1.35,c),s.add(l),p.push(new B(o,1.05,c))}let m=i6(),h=(e,t)=>{for(let n=0;n<=14;n++){let r=n/14,i=e.clone().lerp(t,r);i.y-=Math.sin(r*Math.PI)*.45;let a=new U(new fp(.07,.022,4,8),m);a.position.copy(i),a.rotation.y=Math.atan2(t.x-e.x,t.z-e.z)+n%2*Math.PI/2,s.add(a)}};h(p[0],p[1]),h(p[0],p[2]),h(p[1],p[3]);let g=new ph(o?0xb060ff:6994175,o?8:12,7,1.6);g.position.set(n,.8,r),s.add(g);let _=new V(o?0x9a5aff:8044799),v=0;if(e.anim.push((e,s)=>{for(g.intensity=(o?8:12)*(.8+.2*Math.sin(e*2.2)),v+=s*8;v>1;)v--,t.p.emit({x:n+(Math.random()-.5)*i,y:-.5,z:r+(Math.random()-.5)*a,vy:.4+Math.random()*.6,c:_,s:.12+Math.random()*.12,life:2,drag:.3})}),o){let t=new aa;for(let e=-4;e<=4;e++){let o=new U(new W(.1,.1,a+.3),m);o.position.set(n+e*i/9,.12,r),t.add(o)}for(let e=-4;e<=4;e++){let o=new U(new W(i+.3,.1,.1),m);o.position.set(n,.14,r+e*a/9),t.add(o)}s.add(t);let o=new U(new K(Math.min(i,a)*1.05,Math.min(i,a)*1.05),new xp({uniforms:{uT:{value:0},uOn:{value:1},map:{value:u6(`#ffffff`)}},vertexShader:d4,fragmentShader:_6,transparent:!0,depthWrite:!1,blending:2}));o.rotation.x=-Math.PI/2,o.position.set(n,.22,r),s.add(o),e.anim.push(e=>{o.material.uniforms.uT.value=e});let c=new aa,l=new U(new W(.5,.42,.2),a6(4860416));c.add(l);let u=new U(new fp(.17,.05,6,14,Math.PI),i6());u.position.y=.2,c.add(u);let d=new U(new W(.06,.14,.03),new H({color:1050632}));d.position.set(0,-.03,.11),c.add(d),c.position.set(n,.45,r+a/2+.1),s.add(c),e.anim.push(e=>{c.rotation.z=Math.sin(e*1.6)*.06})}e.cols.push({x0:n-i/2-.7,x1:n+i/2+.7,z0:r-a/2-.7,z1:r+a/2+.2})}var y6=`uniform float uT,uOn;varying vec2 vUv;${u4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;if(r>1.0)discard;float a=atan(d.y,d.x);float sw=fbm(vec2(a*1.6+r*4.0-uT*1.4,r*3.0-uT*0.6));float sw2=fbm(vec2(a*3.0-r*2.0+uT*0.8,r*6.0));
 vec3 deep=vec3(0.02,0.06,0.18),mid=vec3(0.1,0.55,0.95),hi=vec3(0.75,1.0,1.0);vec3 c=mix(deep,mid,smoothstep(0.3,0.8,sw));c=mix(c,hi,smoothstep(0.72,0.95,sw2)*0.8);
 float stars=step(0.985,fract(sin(dot(floor(vUv*80.0),vec2(12.9,78.2)))*43758.5));c+=stars*vec3(1.0)*(1.0-r);
 c+=smoothstep(0.75,1.0,r)*mid*1.4;c*=mix(0.15,1.0,uOn);gl_FragColor=vec4(c,mix(0.6,1.0,uOn));}`;function b6(e,t,n,r,i){let a=e.group,o=v3(0xc0b8b0,1),s=new U(new G(3,3.2,.3,32),o);s.position.set(n,.15,r),a.add(s);let c=new U(new G(2.3,2.5,.3,32),o);c.position.set(n,.42,r),a.add(c);for(let[e,t]of[[3,.31],[2.3,.58]]){let o=new U(new fp(e,.05,6,48),a6(i?2121840:1052688));o.rotation.x=Math.PI/2,o.position.set(n,t,r),a.add(o)}let l=new U(new K(4.4,4.4),new xp({uniforms:{uT:{value:0},uOn:{value:i?1:.25},map:{value:u6(`#9ff4ff`)}},vertexShader:d4,fragmentShader:`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=-uT*0.2;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);gl_FragColor=vec4(c.rgb*vec3(0.6,1.2,1.4)*1.4,c.a*uOn);}`,transparent:!0,depthWrite:!1,blending:2}));l.rotation.x=-Math.PI/2,l.position.set(n,.6,r),a.add(l);let u=3.4,d=2.35,f=new aa;f.position.set(n,u,r),a.add(f);let p=[],m=new q({color:8057087,emissive:i?3854591:663600,emissiveIntensity:i?1.4:.5});for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new U(new W(.62,.78,.7),v3(0xd0c8c0,1));if(n.position.set(Math.cos(t)*d,Math.sin(t)*d,0),n.rotation.z=t,f.add(n),p.push(n),e%2==0){let e=new U(new W(.24,.3,.05),m);e.position.set(0,0,.37),n.add(e)}}let h=new U(new fp(1.9000000000000001,.05,6,64),new H({color:i?0xaaf6ff:3166304}));f.add(h);let g=new U(new xu(1.9300000000000002,48),new xp({uniforms:{uT:{value:0},uOn:{value:+!!i}},vertexShader:d4,fragmentShader:y6,transparent:!0,depthWrite:!1}));f.add(g);let _=new U(new cp(2.85,3.3,64),new xp({uniforms:{uT:{value:0},map:{value:u6(`#9ff4ff`)},uOn:{value:i?1:.2}},vertexShader:d4,fragmentShader:`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;varying vec3 vL;void main(){float a=atan(vL.y,vL.x)+uT*0.25;float r=length(vL.xy);float s=step(0.5,fract(a*24.0/6.2832))*0.6+0.4;float e=smoothstep(0.0,0.08,abs(r-${3.075.toFixed(3)})-0.0);gl_FragColor=vec4(vec3(0.5,1.0,1.1)*1.5,(1.0-smoothstep(0.12,0.22,abs(r-${3.075.toFixed(3)})))*s*0.7*uOn);}`,transparent:!0,depthWrite:!1,blending:2,side:2}));_.position.z=-.05,f.add(_);let v=[];for(let e=0;e<9;e++){let e=new U(new wu(.16+Math.random()*.16,0),v3(0xb8b0a8,1));a.add(e),v.push({m:e,a:Math.random()*6.28,r:3.1+Math.random()*.8,y:1+Math.random()*4.5,s:.2+Math.random()*.3})}let y=new ph(5953791,i?22:3,12,1.5);y.position.set(n,u,r+1.6),a.add(y);let b=new V(9105663),x=new V(0xffffff),S=0;if(e.anim.push((e,a)=>{f.position.y=i?u+Math.sin(e*.9)*.12:2.2,f.rotation.z=i?e*.12:.3,p.forEach((t,n)=>{let r=n/16*Math.PI*2,a=i?.06*Math.sin(e*1.4+n):0;t.position.set(Math.cos(r)*(d+a),Math.sin(r)*(d+a),i?Math.sin(e+n*.7)*.05:0),i||(t.position.y=Math.sin(r)*d-Math.max(0,Math.sin(r))*0)}),g.material.uniforms.uT.value=e,_.material.uniforms.uT.value=e,l.material.uniforms.uT.value=e;for(let t of v)t.a+=a*t.s*(i?1:.2),t.m.position.set(n+Math.cos(t.a)*t.r,i?t.y+Math.sin(e+t.a*3)*.3:.2+t.y*.03,r+Math.sin(t.a)*t.r*.5),t.m.rotation.set(e*t.s,e*t.s*1.3,0);if(y.intensity=(i?22:3)*(.85+.15*Math.sin(e*2.5)),i)for(S+=a*22;S>1;){S--;let e=Math.random()*6.28,i=Math.random()*1.85;t.p.emit({x:n+Math.cos(e)*i,y:f.position.y+Math.sin(e)*i,z:r+.1,vz:.6+Math.random(),vy:(Math.random()-.3)*.5,c:Math.random()<.2?x:b,s:.08+Math.random()*.1,life:1.4,drag:.4})}}),!i){let e=i6();for(let t of[-1,1]){let i=new B(n-2.6,2.8+t*.8-1.2,r+.5),o=new B(n+2.6,2.8-t*.8-1.2,r+.5);for(let t=0;t<=18;t++){let n=i.clone().lerp(o,t/18),r=new U(new fp(.08,.025,4,8),e);r.position.copy(n),r.rotation.set(0,t%2*Math.PI/2,Math.atan2(o.y-i.y,o.x-i.x)),a.add(r)}}}e.cols.push({x0:n-3,x1:n+3,z0:r-2.6,z1:r+2.4})}function x6(e,t,n,r){let i=e.group,a=r6(0xc08a5a);{let e=new ph(0xffd8a0,4,4,1.6);e.position.set(t-1.2,2.6,n),i.add(e)}Z(1.1,3.6,4.6,a,t,1.8,n,i,1),Z(1.3,.25,4.9,a6(),t,3.7,n,i),Z(1.25,.3,4.8,a,t,.15,n,i);for(let e of[1,2,3])Z(1,.08,4.4,r6(0xa87050),t-.1,e,n,i);let o=new U(new K(4.3,3.2),new q({color:3807786,roughness:1}));o.rotation.y=-Math.PI/2,o.position.set(t+.4,1.9,n),i.add(o),r.forEach((e,r)=>{let a=t-.15,o=n-1.5+r%3*1.5,s=1.04+Math.floor(r/3)*1,c=e?a6(5912576):new q({color:3816004,roughness:.8}),l=new U(new G(.22,.08,.36,12),c);l.position.set(a,s+.42,o),i.add(l);let u=new U(new G(.04,.04,.16,6),c);u.position.set(a,s+.17,o),i.add(u);let d=new U(new G(.16,.18,.08,10),c);d.position.set(a,s+.05,o),i.add(d);for(let e of[-1,1]){let t=new U(new fp(.1,.025,4,10,Math.PI),c);t.position.set(a,s+.45,o+e*.24),t.rotation.set(0,Math.PI/2,e*-Math.PI/2),i.add(t)}if(e){let e=new ph(0xffd070,2.2,2.2,2);e.position.set(a-.4,s+.6,o),i.add(e)}}),e.cols.push({x0:t-.6,x1:t+.6,z0:n-2.4,z1:n+2.4})}function S6(e,t,n){let r=v2.sheets.guide,i=r.layout,a=new S2(r,e.group,.82,{idle:i.idle_f.map(e=>[e,260]),talk:i.talk_f.map(e=>[e,160]),idle_s:i.idle_s.map(e=>[e,260])});a.play(`idle`),a.place(t,0,n,!1);let o=new ph(0xffc870,5,4,1.8);return o.position.set(t-.7,2.1,n+.5),e.group.add(o),e.anim.push((e,t)=>{a.update(t),o.intensity=5*(.85+.15*Math.sin(e*8)*Math.sin(e*5.3))}),e.cols.push({x0:t-.5,x1:t+.5,z0:n-.4,z1:n+.4}),a}function C6(e){e.group.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;n.isMeshStandardMaterial&&!n.transparent&&(t.receiveShadow=!0,t.geometry.parameters,t.castShadow=!(t.geometry.type===`ShapeGeometry`||t.geometry.type===`PlaneGeometry`&&t.rotation.x!==0))})}function w6(e,t){let n=-10.5,r=-3.6,i=3.2,a=4.4,o=x3(32,22,{set:`lobby`,tint:0xfff2e4,wallTint:0xf2e6d8,amb:.5,wallH:7.5,sideH:3.2,shadow:!0,nscale:2.6,gap:{x0:-2.7,x1:2.7,y1:5.1},torches:[[-14.6,-13],[14.6,-13],[-9.3,-13],[9.3,-13]],holes:[{x:n,z:r,w:i,d:a}]});for(let e of[-1,1])for(let t of[-9.5,-2.2])S3(o,e*14.4,t,.55,7.5);for(let e of[-1,1]){let t=e*11.9,n=new U(new K(1.4,2.6),new H({color:0xbfd8ff}));n.position.set(t,5.6,o.z0+.02),o.group.add(n);let r=new U(new xu(.7,16,0,Math.PI),new H({color:0xd8e8ff}));r.position.set(t,6.9,o.z0+.02),o.group.add(r);for(let e of[-.78,.78])Z(.22,3.4,.3,v3(0xd8ccb8,1),t+e,5.8,o.z0+.1,o.group);Z(1.9,.25,.4,v3(0xd8ccb8,1),t,4.25,o.z0+.15,o.group),Z(.08,2.6,.06,i6(),t,5.6,o.z0+.06,o.group),f6(o,new B(t,6.2,o.z0+.2),new B(t-e*2.2,0,o.z0+6.5),1.6,0xcfe0ff)}let s=g6(o,e);m6(o,e,-6.6,o.z0+3.4),m6(o,e,6.6,o.z0+3.4),h6(o,-7.6,6.6,o.z0+.34,`#4a2a7a`,`tower`),h6(o,7.6,6.6,o.z0+.34,`#4a2a7a`,`tower`),v6(o,e,n,r,i,a,!t.hasKey),b6(o,e,10.6,-5.2,t.firstClear),x6(o,15.2,2.4,t.trophies);let c=S6(o,-4.4,-1.2);{let e=new wm().load(`./ui/portrait_exhero.png`);e.colorSpace=rn,e.magFilter=x;let t=new aa,n=a6(2758656),r=new U(new K(1.5,1.9),new q({map:e,roughness:.9}));t.add(r);for(let[e,r,i,a]of[[1.8,.16,0,1.03],[1.8,.16,0,-1.03],[.16,2.2,.9,0],[.16,2.2,-.9,0]]){let o=new U(new W(e,r,.12),n);o.position.set(i,a,.04),t.add(o)}let i=new U(new K(1.4,.26),new H({map:l6(`頂に立った者`,256,48,`#f6e2a8`,`rgba(40,24,12,.9)`),transparent:!0}));i.position.set(0,-1.3,.02),t.add(i),t.rotation.y=Math.PI/2,t.position.set(-15.95,1.95,2.4),o.group.add(t);let a=new ph(0xffd8a0,3,4,1.6);a.position.set(-14.8,2.6,2.4),o.group.add(a)}let l=r6(0x9a6a40);for(let[e,t,n]of[[-14.8,6.4,.9],[-13.7,6.9,.7],[14.6,6.6,.8]])Z(n,n,n,l,e,n/2,t,o.group,1.2);for(let[e,t]of[[-14.9,4.9],[13.6,7.2]]){let n=new U(new G(.42,.38,1,14),l);n.position.set(e,.5,t),o.group.add(n);for(let n of[.22,.78]){let r=new U(new fp(.42,.03,4,16),i6());r.rotation.x=Math.PI/2,r.position.set(e,n,t),o.group.add(r)}o.cols.push({x0:e-.45,x1:e+.45,z0:t-.45,z1:t+.45})}return o.cols.push({x0:-15.4,x1:-13.2,z0:5.8,z1:7.4},{x0:14.1,x1:15.1,z0:6.1,z1:7.1}),p6(o,e,[-15,15,-12,8]),C6(o),{R:o,door:s,guide:c}}var T6=[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`];function E6(e){let t=new aa,n=new q({color:0xdfe6f0,metalness:.95,roughness:.22}),r=a6(),i=r6(9067056),a=new q({color:2761256,roughness:.6}),o=(e,n,r,i,a=0,o=0)=>{let s=new U(e,n);return s.position.set(r,i,a),s.rotation.z=o,t.add(s),s};if(e===`sword`&&(o(new W(.12,1.05,.03),n,0,.95),o(new Su(.085,.18,4),n,0,1.56).rotation.y=Math.PI/4,o(new W(.46,.07,.08),r,0,.4),o(new G(.04,.04,.3,8),a,0,.22),o(new dp(.06,8,6),r,0,.05)),e===`dagger`)for(let e of[-1,1]){let i=new aa,o=new U(new W(.09,.55,.025),n);o.position.y=.55,i.add(o);let s=new U(new W(.26,.05,.06),r);s.position.y=.27,i.add(s);let c=new U(new G(.03,.03,.22,6),a);c.position.y=.14,i.add(c),i.rotation.z=e*.35,i.position.set(e*.12,.1,0),t.add(i)}if(e===`spear`&&(o(new G(.035,.035,1.9,8),i,0,.95),o(new Su(.09,.4,4),n,0,2.1),o(new fp(.06,.02,4,10),r,0,1.88).rotation.x=Math.PI/2,o(new W(.04,.2,.12),new q({color:0xc02a3a}),.04,1.75)),e===`bow`){let e=new U(new fp(.7,.035,6,24,Math.PI),i);e.rotation.z=-Math.PI/2,e.position.set(-.05,.95,0),t.add(e),o(new G(.008,.008,1.4,4),new H({color:0xf0e8d0}),-.05,.95),o(new W(.08,.2,.06),r,.63,.95)}if(e===`gadget`){o(new W(.34,.3,.26),new q({color:9071162,metalness:.7,roughness:.35}),0,.8),o(new G(.06,.07,.5,10),n,0,1.15);let e=o(new fp(.17,.04,4,8),r,.2,.82);e.rotation.y=Math.PI/2,o(new dp(.06,8,6),new H({color:7008511}),0,1.42),o(new G(.03,.03,.5,6),i,0,.4)}if(e===`hammer`){o(new G(.045,.045,1.4,8),i,0,.7),o(new W(.62,.34,.34),new q({color:9080472,metalness:.9,roughness:.35}),0,1.45);for(let e of[-1,1])o(new W(.06,.38,.38),r,e*.3,1.45)}if(e===`staff`){o(new G(.04,.05,1.7,8),i,0,.85);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=o(new Su(.03,.3,4),r,Math.cos(t)*.1,1.8,Math.sin(t)*.1);n.rotation.z=-Math.cos(t)*.4}o(new dp(.13,12,10),new H({color:0xc08aff}),0,1.86)}e===`brush`&&(o(new G(.04,.04,1.2,8),new q({color:0x9a2a2a,roughness:.4}),0,.75),o(new G(.055,.045,.12,8),r,0,1.38),o(new Su(.08,.34,10),new q({color:1578010,roughness:.9}),0,1.6).rotation.x=Math.PI,o(new fp(.05,.012,4,8),r,0,.14));let s=i,c=n,l=r;if(e===`katana`&&(o(new W(.06,1.1,.02),c,.03,1).rotation.z=-.06,o(new G(.1,.1,.03,10),l,0,.42),o(new G(.035,.035,.34,8),a,0,.24)),e===`axe`&&(o(new G(.045,.05,1.5,8),s,0,.75),o(new G(.34,.34,.06,16,1,!1,0,Math.PI),c,.05,1.35).rotation.set(Math.PI/2,0,Math.PI/2)),e===`scythe`){o(new G(.04,.04,1.9,8),s,0,.95);let e=o(new fp(.45,.05,4,16,Math.PI*.8),c,-.4,1.85);e.rotation.z=Math.PI*.1}if(e===`whip`){for(let e=0;e<10;e++)o(new dp(.04,6,4),new q({color:6961690}),Math.sin(e*.6)*.25,.3+e*.12);o(new G(.04,.04,.3,6),l,0,.15)}if(e===`fist`)for(let e of[-.15,.15])o(new W(.2,.22,.2),new q({color:9067066,metalness:.4}),e,.9),o(new W(.22,.06,.22),l,e,1.02);if(e===`chakram`){o(new fp(.32,.05,6,24),c,0,1);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;o(new Su(.05,.14,4),c,Math.cos(t)*.38,1+Math.sin(t)*.38).rotation.z=t-Math.PI/2}}if(e===`tome`&&(o(new W(.4,.52,.1),new q({color:2767498}),0,.95),o(new W(.42,.1,.12),l,0,.95),o(new dp(.05,8,6),new H({color:0x9ad0ff}),0,1.3)),e===`fan`){let e=o(new xu(.5,16,Math.PI*.2,Math.PI*.6),new q({color:3836522,side:2}),0,.75);e.rotation.y=Math.PI/2,o(new G(.03,.03,.3,6),a,0,.6)}if(e===`gunlance`&&(o(new G(.07,.06,1.6,10),c,0,.9),o(new Su(.1,.4,6),c,0,1.9),o(new W(.24,.3,.2),new q({color:9067050,metalness:.6}),0,.55)),e===`kusari`){o(new G(.03,.03,.5,6),s,-.2,.6);let e=o(new fp(.18,.025,4,10,Math.PI),c,-.2,.9);e.rotation.z=Math.PI/2;for(let e=0;e<8;e++)o(new fp(.03,.01,4,6),c,-.1+e*.05,.5-e*.03);o(new dp(.07,8,6),c,.3,.3)}if(e===`shield`&&(o(new W(.7,1.1,.1),new q({color:5925530,metalness:.6,roughness:.4}),0,.8),o(new W(.74,.06,.12),l,0,1.3),o(new G(.1,.1,.05,12),l,0,.85,.06).rotation.x=Math.PI/2),e===`umbrella`&&(o(new G(.025,.025,1.5,6),s,0,.75),o(new Su(.16,.7,10,1,!0),new q({color:0xd04a6a,side:2}),0,1.3)),e===`bell`){o(new G(.03,.03,1.5,6),new q({color:0xc02a2a}),0,.75);for(let e of[-1,0,1])o(new dp(.08,10,8),l,e*.14,1.55-Math.abs(e)*.1)}if(e===`harp`){let e=o(new fp(.35,.04,6,16,Math.PI*1.3),l,0,1);e.rotation.z=-Math.PI*.15;for(let e=0;e<5;e++)o(new G(.006,.006,.5-e*.06,4),new H({color:0xfff0d0}),-.15+e*.08,.95)}if(e===`boomerang`)for(let e of[-1,1]){let t=o(new W(.5,.1,.03),new q({color:0xc89a5a}),e*.17,1);t.rotation.z=e*.5}return e===`hero`&&(o(new W(.15,1.2,.03),new q({color:0xfff6d0,emissive:6969888,metalness:.8,roughness:.2}),0,1.05),o(new W(.55,.08,.1),l,0,.42),o(new sp(.07),new H({color:0x9ae8ff}),0,.42,.06),o(new G(.04,.04,.32,8),a,0,.22)),t}function eb(e,t,n=T6){let r=x3(26,16,{set:`train`,tint:0xfff0e0,wallTint:0xfff4ea,amb:.75,wallH:5,sideH:2.6,shadow:!0,nscale:2.4,torches:[[-10,-10],[-4,-10],[5.925,-10]]}),i=r.group,a=r6(0x9a6a40),o=[],s=n;Math.min(1.75,14/Math.max(1,s.length)),s.forEach((e,n)=>{let c=s.length>8?Math.floor(n/Math.ceil(s.length/2)):0,l=-1.2+(s.length>8?n%Math.ceil(s.length/2):n)*(s.length>8?14/Math.ceil(s.length/2):1.75),u=r.z0+1.1+c*2.6;Z(1.4,.14,.7,a,l,.07,u,i,1.5);for(let e of[-1,1])Z(.12,2.4,.12,a,l+e*.62,1.2,u-.15,i,1.5);Z(1.4,.12,.14,a,l,2.35,u-.15,i,1.5),Z(1.4,.1,.14,a,l,1.1,u-.15,i,1.5);let d=E6(e);d.position.set(l,.15,u+.05),d.scale.setScalar(e===`spear`?.95:1.05),i.add(d);let f=new U(new K(1.3,.34),new H({map:l6(t[e]||e,256,64),transparent:!0}));f.position.set(l,.45,u+.4),f.rotation.x=-.5,i.add(f);let p=new ph(0xffe0a0,2.5,3.2,1.6);p.position.set(l,2,u+1),i.add(p),o.push({id:e,x:l,z:u,light:p,g:d})}),r.cols.push({x0:-2.1,x1:13,z0:r.z0,z1:r.z0+1.6}),s.length>8&&r.cols.push({x0:-2.1,x1:13,z0:r.z0+2.6,z1:r.z0+4.2});let c=new U(new cp(3.4,3.6,48),new H({color:0xe8d0a0,transparent:!0,opacity:.55}));c.rotation.x=-Math.PI/2,c.position.set(-6,.02,-3),i.add(c);let l=new U(new xu(3.4,48),new q({color:0xb89a6a,roughness:1,transparent:!0,opacity:.55}));l.rotation.x=-Math.PI/2,l.position.set(-6,.015,-3),i.add(l);let u=new aa;Z(.12,1.8,.12,a,0,.9,0,u);let d=new U(new W(2,.7,.1),a);d.position.y=1.7,u.add(d);let f=new U(new K(1.9,.55),new H({map:l6(`訓練場`,256,64,`#fff0c8`),transparent:!0}));f.position.set(0,1.7,.06),u.add(f),u.position.set(-10.5,0,-8.6),i.add(u);for(let[e,t]of[[-11.8,4.2],[-10.6,4.6],[11.9,4.4]]){let n=new U(new G(.5,.5,.7,14),new q({color:0xd8b860,roughness:1}));n.rotation.z=Math.PI/2,n.position.set(e,.5,t),i.add(n),r.cols.push({x0:e-.4,x1:e+.4,z0:t-.5,z1:t+.5})}for(let[e,t]of[[12,-2.5],[12,-1.4]])Z(.9,.9,.9,a,e,.45,t,i,1.2);r.cols.push({x0:11.5,x1:12.5,z0:-3,z1:-.9});let p=r.x0+.1,m=1.5,h=v3(0xc8b8a0,1);Z(.6,3.2,.4,h,p,1.6,.19999999999999996,i),Z(.6,3.2,.4,h,p,1.6,2.8,i),Z(.6,.5,3,h,p,3.3,m,i);let g=new U(new K(2.2,3),new q({map:o6(),roughness:.7}));g.rotation.y=Math.PI/2,g.position.set(p+.05,1.5,m),i.add(g);let _=S6(r,r.x0+2.6,-.7000000000000002);return p6(r,e,[-12,12,-9,5],0xffe8c0,12),C6(r),{R:r,racks:o,guide:_}}function tb(e,t,n,r,i,a,o,s){let c=document.createElement(`canvas`);c.width=e*n*r,c.height=t*n;let l=c.getContext(`2d`);for(let t=0;t<r;t++)l.save(),l.translate(t*e*n,0),l.scale(n,n),o(l,t),l.restore();let u=new _u(c);return u.magFilter=x,u.minFilter=x,u.generateMipmaps=!1,u.colorSpace=rn,{key:a,tex:u,img:c,cw:e,ch:t,ground:i,cols:r,rows:1,d:n,anims:s}}var nb=(e,t,n,r,i,a)=>{let o=e.createLinearGradient(t,n,r,i);return a.forEach(([e,t])=>o.addColorStop(e,t)),o};function rb(){return tb(40,50,3,2,47,`dummy`,(e,t)=>{e.save(),t&&(e.translate(20,42),e.rotate(-.15),e.translate(-20,-42)),e.fillStyle=nb(e,18.4,0,21.6,0,[[0,`#3e2714`],[.4,`#9a6838`],[1,`#3a2210`]]),e.fillRect(18.4,14,3.2,28),e.fillStyle=nb(e,0,18.5,0,21.5,[[0,`#a87444`],[1,`#4a2e16`]]),e.fillRect(6,18.5,28,3),e.fillStyle=nb(e,12,0,28,0,[[0,`#6e5a34`],[.35,`#c9ae6e`],[1,`#5a4626`]]),e.beginPath(),e.moveTo(13.5,17),e.quadraticCurveTo(11,26,13.5,36),e.lineTo(26.5,36),e.quadraticCurveTo(29,26,26.5,17),e.fill(),[[5.2,`#f2ead8`],[4.1,`#b8282a`],[3,`#f2ead8`],[1.9,`#b8282a`],[.8,`#f8d860`]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(20,27.5,t,0,7),e.fill()}),e.fillStyle=nb(e,15,0,25,0,[[0,`#6a5630`],[.4,`#d2b878`],[1,`#5e4a28`]]),e.beginPath(),e.ellipse(20,11,5.2,5.6,0,0,7),e.fill(),e.strokeStyle=`#2e1e10`,e.lineWidth=.6;for(let t of[-2.2,2.2])e.beginPath(),e.moveTo(20+t-.9,9.1),e.lineTo(20+t+.9,10.9),e.moveTo(20+t+.9,9.1),e.lineTo(20+t-.9,10.9),e.stroke();e.restore(),e.fillStyle=`#5a3a22`,e.fillRect(13,42,14,5)},{idle:[[0,1e3]],walk:[[0,1e3]],wind:[[0,1e3]],atk:[[0,1e3]],rec:[[0,1e3]],stun:[[1,120],[0,200]]})}var ib={skill:`技`,pass:`受け身`,stat:`能力`,up:`技の強化`,key:`要の力`,ougi:`奥義`,root:`始まり`},ab={hit:`攻撃が当たったとき`,dodge:`回避したとき`,final:`3段目・溜め攻撃のとき`,skill:`技を使ったとき`,kill:`敵を倒したとき`,hurt:`攻撃を受けたとき`,hit6:`6回当てるごと`},ob={multi:`連続斬り`,spin:`回転`,rain:`降りそそぐ`,nova:`衝撃`,beam:`光線`,dash:`突進`,zone:`領域`,line:`連なる衝撃`,vortex:`渦`,proj:`飛び道具`,orbit:`周回`,trap:`設置`,summon:`呼び出し`,buff:`強化`,leap:`跳躍`,chain:`連鎖`,blinkStab:`瞬身`,cdr:`短縮`},sb=(e,t)=>{let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${t})`};function cb(e,t,r){let i=c.tree(t);if(!i)return e.innerHTML=`<p class="dim">この武器の技の書はまだ読めない。</p>`,()=>{};e.innerHTML=`<div class="wbook"><canvas></canvas><div class="wbtop"><span class="pts"><b></b><small>熟練</small></span><span class="hintb">${n.mobile?`ドラッグで移動・2本指で拡大`:`ドラッグで移動・ホイールで拡大`}</span></div><div class="wbside"></div></div>`;let a=e.querySelector(`.wbook`),o=a.querySelector(`canvas`),s=o.getContext(`2d`),l=a.querySelector(`.wbside`),u=a.querySelector(`.pts b`),d=0,f=0,p=Math.min(2,devicePixelRatio),m=()=>{let e=o.getBoundingClientRect();d=e.width,f=e.height,o.width=d*p,o.height=f*p},h=new ResizeObserver(m);h.observe(o),m();let g=.5,_=0,v=0,y=null,b=null,x=0,S=!0;g=Math.max(.34,Math.min(.8,Math.min(d,f)/1250));let C=(e,t)=>[d/2+(e+_)*g,f/2+(t+v)*g],w=e=>c.has(t,e.id),T=e=>c.avail(t,e),E=e=>e.b<0?i.col:i.br[e.b].col,D=e=>e.k===`root`?46:e.k===`ougi`?40:e.k===`skill`||e.k===`key`?26:e.k===`up`?18:15,O=Array.from({length:220},()=>({x:(Math.random()-.5)*2400,y:(Math.random()-.5)*2400,r:Math.random()*1.3+.3,p:Math.random()*6})),k=new Image;k.src=`./ui/`+t+`.webp`;let A=new Map,j=e=>{let t=A.get(e.id);return t||(t=new Image,t.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(r8(e,E(e)).replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" `)),A.set(e.id,t)),t},ee=[],M=[];function te(e,t,n){s.beginPath();for(let r=0;r<6;r++){let i=r*Math.PI/3-Math.PI/2;s.lineTo(e+Math.cos(i)*n,t+Math.sin(i)*n)}s.closePath()}function ne(e,t,n,r=4,i=0){s.beginPath();for(let a=0;a<r*2;a++){let o=i+a*Math.PI/r-Math.PI/2,c=a%2?n*.45:n;s.lineTo(e+Math.cos(o)*c,t+Math.sin(o)*c)}s.closePath()}function re(e){if(!e){l.innerHTML=`<h4 style="color:${i.col}">技の書</h4><p>5つの道それぞれに、技・受け身・能力があり、最後に<b>奥義</b>が眠っている。</p><p class="dim">技は4つまで、奥義は1つ装備できる。熟練はこの武器で敵を倒すとたまる。</p>`;return}let n=E(e),a=e.k===`skill`?c.skill(t,e.id):null,o=w(e),s=T(e),u=c.load_(t),d=`<span class="kind" style="--c:${n}">${ib[e.k]}${e.b>=0?` ・ `+i.br[e.b].n+`の道`:``}</span><h4 style="color:${n}">${e.n}</h4><p>${e.d}</p>`;a&&(d+=`<div class="meta"><span>型 <b>${ob[a.t.m]||`—`}</b></span><span>待ち時間 <b>${a.cd}秒</b></span>${a.t.elem?`<span>属性 <b>${{burn:`炎`,poison:`毒`,shock:`雷`,ice:`氷`,bleed:`出血`,curse:`呪い`,slow:`鈍足`,root:`拘束`}[a.t.elem]||a.t.elem}</b></span>`:``}</div><canvas class="demo" width="240" height="120"></canvas>`),(e.k===`pass`||e.k===`key`)&&e.on&&(d+=`<div class="meta"><span>きっかけ <b>${ab[e.on]||`常に`}</b></span>${e.p&&e.p<1?`<span>確率 <b>${Math.round(e.p*100)}%</b></span>`:``}</div>`),e.k===`key`&&(d+=`<p class="dim">要の力は3つのうち1つだけ選べる。</p>`),e.k===`up`&&e.tgt&&(d+=`<p class="dim">対象: ${c.node(t,e.tgt)?.n}</p>`),e.k===`ougi`&&(d+=`<canvas class="demo" width="240" height="120"></canvas>`),d+=`<div class="cost">${o?`<span class="got">習得済み</span>`:`<span>必要な熟練 <b>${e.cost}</b></span>`}</div>`,!o&&s?d+=`<button class="btn gold" data-a="learn" ${c.pts(t)<e.cost?`disabled`:``}>${c.pts(t)<e.cost?`熟練が足りない`:`習得する`}</button>`:o||(d+=`<p class="dim">${(e.ex||[]).some(e=>c.has(t,e))?`ほかの要の力を選んだため、選べない。`:`手前の項目を先に習得しよう。`}</p>`),o&&e.k===`skill`&&(d+=`<div class="eq">${[0,1,2,3].map(t=>`<button class="btn ${u.sk[t]===e.id?`on`:``}" data-s="${t}">技${t+1}</button>`).join(``)}</div>`),o&&e.k===`ougi`&&(d+=`<button class="btn ${u.ou===e.id?`on`:``}" data-a="ou">${u.ou===e.id?`装備中`:`この奥義を装備`}</button>`),l.innerHTML=d;let f=l.querySelector(`[data-a=learn]`);f&&(f.onclick=()=>{if(c.unlock(t,e.id)){Y.play(`unlock`),M.push({n:e,t:0});let[t,i]=[e.x,e.y];for(let e=0;e<40;e++){let e=Math.random()*6.28,r=80+Math.random()*260;ee.push({x:t,y:i,vx:Math.cos(e)*r,vy:Math.sin(e)*r,l:.9,c:n})}re(e),r()}}),l.querySelectorAll(`[data-s]`).forEach(n=>n.onclick=()=>{c.equip(t,+n.dataset.s,e.id),Y.play(`ok`),re(e),r()});let p=l.querySelector(`[data-a=ou]`);p&&(p.onclick=()=>{c.load_(t).ou=e.id,Y.play(`ok`),re(e),r()});let m=l.querySelector(`.demo`);m&&lb(m,e.k===`ougi`?{m:`ougi`,style:e.style}:a.t,n)}re(null);let ie=new Map,ae=0,oe=0,se=1;o.addEventListener(`pointerdown`,e=>{if(ie.set(e.pointerId,{x:e.clientX,y:e.clientY}),ae=0,o.setPointerCapture(e.pointerId),ie.size===2){let[e,t]=[...ie.values()];oe=Math.hypot(e.x-t.x,e.y-t.y),se=g}}),o.addEventListener(`pointermove`,e=>{let t=o.getBoundingClientRect(),n=ie.get(e.pointerId);if(!n){b=N(e.clientX-t.left,e.clientY-t.top),o.style.cursor=b?`pointer`:`grab`;return}if(ie.size===2){n.x=e.clientX,n.y=e.clientY;let[t,r]=[...ie.values()];g=Math.max(.25,Math.min(1.6,se*Math.hypot(t.x-r.x,t.y-r.y)/oe)),ae=99;return}let r=e.clientX-n.x,i=e.clientY-n.y;ae+=Math.abs(r)+Math.abs(i),_+=r/g,v+=i/g,n.x=e.clientX,n.y=e.clientY}),o.addEventListener(`pointerup`,e=>{if(ie.delete(e.pointerId),ae<8){let t=o.getBoundingClientRect(),n=N(e.clientX-t.left,e.clientY-t.top);n&&(y=n,Y.play(`ui`),re(n))}}),o.addEventListener(`wheel`,e=>{e.preventDefault();let t=o.getBoundingClientRect(),n=g;g=Math.max(.25,Math.min(1.6,g*Math.exp(-e.deltaY*.0012)));let r=e.clientX-t.left-d/2,i=e.clientY-t.top-f/2;_+=r/g-r/n,v+=i/g-i/n},{passive:!1});function N(e,t){let n=null,r=1e9;for(let a of i.nodes){let[i,o]=C(a.x,a.y),s=Math.hypot(i-e,o-t);s<D(a)*g+10&&s<r&&(r=s,n=a)}return n}let ce=performance.now();function le(e){if(!S||!o.isConnected){S=!1,h.disconnect();return}let n=Math.min(.05,(e-ce)/1e3);ce=e,x+=n,u.textContent=String(c.pts(t)),s.setTransform(p,0,0,p,0,0);let r=s.createRadialGradient(d/2,f/2,0,d/2,f/2,Math.max(d,f)*.8);r.addColorStop(0,`#16123a`),r.addColorStop(1,`#05040e`),s.fillStyle=r,s.fillRect(0,0,d,f);for(let e of O){let[t,n]=C(e.x*.5,e.y*.5);s.globalAlpha=.3+.3*Math.sin(x*1.4+e.p),s.fillStyle=`#d8deff`,s.fillRect(t,n,e.r,e.r)}s.globalAlpha=1;let[a,l]=C(0,0);i.br.forEach((e,t)=>{let n=-Math.PI/2+t*Math.PI*2/5,r=s.createRadialGradient(a,l,60*g,a,l,820*g);r.addColorStop(0,sb(e.col,.12)),r.addColorStop(1,sb(e.col,0)),s.fillStyle=r,s.beginPath(),s.moveTo(a,l),s.arc(a,l,820*g,n-.5,n+.5),s.closePath(),s.fill();let[i,o]=C(Math.cos(n)*860,Math.sin(n)*860);s.font=`700 ${Math.max(14,44*g)}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=e.col,s.shadowColor=e.col,s.shadowBlur=14,s.fillText(e.n,i,o),s.shadowBlur=0}),s.save(),s.translate(a,l),s.strokeStyle=sb(i.col,.25),s.lineWidth=1;for(let e of[70,100,520,780])s.beginPath(),s.arc(0,0,e*g,0,7),s.stroke();s.rotate(x*.05);for(let e=0;e<60;e++)s.rotate(Math.PI/30),s.fillStyle=e%5?sb(i.col,.25):sb(`#f2c66a`,.6),s.fillRect(780*g,-1,(e%5?8:18)*g,2);s.restore();for(let e of i.nodes)for(let t of e.req){let n=i.nodes.find(e=>e.id===t);if(!n)continue;let[r,a]=C(n.x,n.y),[o,c]=C(e.x,e.y),l=w(e),u=T(e),d=E(e),f=(r+o)/2+(c-a)*.12,p=(a+c)/2-(o-r)*.12;if(s.beginPath(),s.moveTo(r,a),s.quadraticCurveTo(f,p,o,c),s.lineWidth=(l?4:2.2)*g+.5,s.strokeStyle=l?d:u?sb(d,.55):`rgba(80,84,120,.35)`,l&&(s.shadowColor=d,s.shadowBlur=12),s.setLineDash(u&&!l?[8*g,6*g]:[]),s.lineDashOffset=-x*30,s.stroke(),s.shadowBlur=0,s.setLineDash([]),l){let t=(x*.6+(e.x+e.y)*.001)%1,n=(1-t)*(1-t)*r+2*(1-t)*t*f+t*t*o,i=(1-t)*(1-t)*a+2*(1-t)*t*p+t*t*c,l=s.createRadialGradient(n,i,0,n,i,9*g+2);l.addColorStop(0,`#fff`),l.addColorStop(1,sb(d,0)),s.fillStyle=l,s.beginPath(),s.arc(n,i,9*g+2,0,7),s.fill()}}for(let e of i.nodes){let[t,n]=C(e.x,e.y),r=D(e)*g,i=E(e),a=w(e),o=T(e),c=y===e,l=b===e;if(a){let e=s.createRadialGradient(t,n,0,t,n,r*2.2);e.addColorStop(0,sb(i,.55)),e.addColorStop(1,sb(i,0)),s.fillStyle=e,s.beginPath(),s.arc(t,n,r*2.2,0,7),s.fill()}if(s.globalAlpha=a||o?1:.45,e.k===`root`)s.fillStyle=`#0c0a22`,s.beginPath(),s.arc(t,n,r,0,7),s.fill(),s.lineWidth=3*g,s.strokeStyle=`#f2c66a`,s.stroke(),k.complete&&(s.imageSmoothingEnabled=!1,s.drawImage(k,t-r*.75,n-r*.75,r*1.5,r*1.5),s.imageSmoothingEnabled=!0);else if(e.k===`ougi`)s.save(),s.translate(t,n),s.rotate(x*(a?.5:.12)),ne(0,0,r*1.25,8),s.fillStyle=a?sb(i,.9):`rgba(18,14,40,.95)`,s.fill(),s.lineWidth=2*g,s.strokeStyle=`#f2c66a`,s.stroke(),s.restore(),s.beginPath(),s.arc(t,n,r*.72,0,7),s.fillStyle=`#100c26`,s.fill(),s.strokeStyle=a?`#fff`:i,s.lineWidth=2*g,s.stroke(),s.font=`900 ${Math.max(10,26*g)}px "Hiragino Mincho ProN","Yu Mincho",serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=a?`#fff`:`#f2c66a`,s.fillText(`奥`,t,n+1);else if(e.k===`skill`){let c=j(e);c.complete&&s.drawImage(c,t-r*1.1,n-r*1.1,r*2.2,r*2.2),te(t,n,r*1.02),s.lineWidth=(a?3:1.6)*g+.5,s.strokeStyle=a?`#fff`:o?i:`rgba(110,116,150,.6)`,o&&!a&&(s.globalAlpha=.6+.4*Math.sin(x*4)),s.stroke()}else e.k===`key`?(s.save(),s.translate(t,n),s.rotate(Math.PI/4+(a?x*.4:0)),ne(0,0,r*1.1,4),s.restore(),s.fillStyle=a?`#f2c66a`:`rgba(30,24,10,.95)`,s.fill(),s.lineWidth=2*g,s.strokeStyle=a?`#fff`:`#f2c66a`,s.stroke()):(s.beginPath(),e.k===`stat`?(s.moveTo(t,n-r),s.lineTo(t+r,n),s.lineTo(t,n+r),s.lineTo(t-r,n),s.closePath()):s.arc(t,n,r,0,7),s.fillStyle=a?i:`rgba(16,14,36,.95)`,s.fill(),s.lineWidth=1.8*g+.4,s.strokeStyle=a?`#fff`:o?i:`rgba(110,116,150,.5)`,o&&!a&&(s.globalAlpha=.6+.4*Math.sin(x*4)),s.stroke(),e.k===`up`?(s.strokeStyle=a?`#10102a`:i,s.lineWidth=2.4*g,s.beginPath(),s.moveTo(t-r*.45,n),s.lineTo(t+r*.45,n),s.moveTo(t,n-r*.45),s.lineTo(t,n+r*.45),s.stroke()):e.k===`pass`&&(s.fillStyle=a?`#10102a`:i,s.beginPath(),s.arc(t,n,r*.3,0,7),s.fill()));if(s.globalAlpha=1,(c||l)&&(s.strokeStyle=i,s.lineWidth=1.5,s.beginPath(),s.arc(t,n,r*1.6+Math.sin(x*6)*2,0,7),s.stroke()),(e.k===`skill`||e.k===`ougi`||e.k===`key`?g>.32:g>.75||l||c)&&e.k!==`root`){let i=Math.max(10,(e.k===`ougi`?15:e.k===`skill`?12:10)*Math.max(.85,g*1.2));s.font=`${e.k===`skill`||e.k===`ougi`?700:500} ${i}px "Hiragino Sans","Noto Sans JP",sans-serif`,s.textAlign=`center`,s.textBaseline=`top`;let c=e.k===`ougi`&&e.name||e.n,l=s.measureText(c).width,u=n+r*(e.k===`ougi`?1.35:1.15)+4;s.fillStyle=`rgba(6,5,16,.7)`,s.fillRect(t-l/2-5,u-2,l+10,i+5),s.fillStyle=a?`#fff`:o?`#d8dcf8`:`#70749a`,s.fillText(c,t,u)}}for(let e=M.length-1;e>=0;e--){let t=M[e];t.t+=n;let[r,i]=C(t.n.x,t.n.y),a=t.t/.8;a>=1?M.splice(e,1):(s.strokeStyle=E(t.n),s.globalAlpha=1-a,s.lineWidth=4*(1-a)+1,s.beginPath(),s.arc(r,i,(20+a*140)*g,0,7),s.stroke(),s.globalAlpha=1)}for(let e=ee.length-1;e>=0;e--){let t=ee[e];if(t.l-=n,t.l<=0){ee.splice(e,1);continue}t.x+=t.vx*n,t.y+=t.vy*n,t.vx*=.92,t.vy*=.92;let[r,i]=C(t.x,t.y);s.globalAlpha=Math.min(1,t.l*2),s.fillStyle=t.c,s.fillRect(r-1.5,i-1.5,3,3)}s.globalAlpha=1,requestAnimationFrame(le)}return requestAnimationFrame(le),()=>{S=!1,h.disconnect()}}function lb(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height,o=a/2,s=[[150,40],[180,70],[160,92],[205,50]],c=performance.now(),l=t.m,u=d=>{if(!e.isConnected)return;let f=(d-c)/1e3%2.2,p=Math.min(1,f/1.4);r.clearRect(0,0,i,a),r.fillStyle=`#0a0818`,r.fillRect(0,0,i,a),r.strokeStyle=`rgba(255,255,255,.05)`;for(let e=0;e<i;e+=20)r.beginPath(),r.moveTo(e,0),r.lineTo(e,a),r.stroke();for(let e=0;e<a;e+=20)r.beginPath(),r.moveTo(0,e),r.lineTo(i,e),r.stroke();for(let[e,t]of s)r.fillStyle=`#c84a5a`,r.beginPath(),r.arc(e,t,6,0,7),r.fill();r.fillStyle=`#9ad0ff`,r.beginPath(),r.arc(60+(l===`dash`?p*120:0),o,7,0,7),r.fill(),r.strokeStyle=n,r.fillStyle=n,r.lineWidth=3,r.globalAlpha=1-Math.max(0,p-.8)*4;let m=t.n||1;if(l===`multi`)for(let e=0;e<Math.min(m,8)&&!(p<e/Math.min(m,8));e++){let n=(e%2?.4:-.4)*(t.x?1:.3),i=(t.reach||2.5)*14,a=Math.min(6.2,t.arc||2.4);r.beginPath(),r.arc(60,o,i,n-a/2,n+a/2),r.stroke()}else if(l===`spin`){let e=(t.r||2.4)*14;r.beginPath(),r.arc(60,o,e,p*12,p*12+4.5),r.stroke()}else if(l===`rain`||l===`ougi`&&t.style===`rain`)for(let e=0;e<12;e++){let t=e/12;if(p<t)continue;let n=140+e*37%80,i=20+e*53%80;r.beginPath(),r.arc(n,i,8*(1-(p-t)),0,7),r.stroke(),r.beginPath(),r.moveTo(n,i-30*(1-Math.min(1,(p-t)*5))),r.lineTo(n,i),r.stroke()}else if(l===`nova`||l===`trap`){let e=t.at?170:60,n=t.at?65:o,i=(t.r||2.4)*14*p;r.beginPath(),r.arc(e,n,i,0,7),r.stroke(),r.globalAlpha*=.25,r.fill()}else if(l===`beam`||l===`line`){let e=(t.len||(t.n||5)*(t.step||1))*14,n=t.ring?4:Math.min(m,7);for(let i=0;i<n;i++){let a=t.ring?i*Math.PI/2:n>1?(i-(n-1)/2)*(t.spread||.3)/((n-1)/2):0;r.lineWidth=(t.w||.8)*8,r.beginPath(),r.moveTo(60,o),r.lineTo(60+Math.cos(a)*e*p,o+Math.sin(a)*e*p),r.stroke()}}else if(l===`dash`||l===`leap`)r.lineWidth=8,r.beginPath(),r.moveTo(60,o),r.lineTo(60+p*120,o-(l===`leap`?Math.sin(p*3.14)*40:0)),r.stroke();else if(l===`zone`||l===`vortex`){let e=(t.r||3)*14;r.beginPath(),r.arc(165,65,e,0,7),r.globalAlpha*=.3,r.fill(),r.globalAlpha=1,r.beginPath(),r.arc(165,65,e*(l===`vortex`?1-p*.7:1),p*8,p*8+4),r.stroke()}else if(l===`proj`||l===`summon`){let e=t.ring?8:Math.min(m,9);for(let n=0;n<e;n++){let i=t.ring?n*Math.PI*2/e:e>1?(n-(e-1)/2)*(t.spread||.3)/((e-1)/2):0,a=p*150;t.ret&&p>.5&&(a=(1-p)*150),r.beginPath(),r.arc(60+Math.cos(i)*a,o+Math.sin(i)*a,(t.size||.6)*6,0,7),r.fill()}}else if(l===`orbit`)for(let e=0;e<m;e++){let n=p*10+e*6.28/m;r.beginPath(),r.arc(60+Math.cos(n)*(t.r||2)*14,o+Math.sin(n)*(t.r||2)*14,5,0,7),r.fill()}else if(l===`chain`){let e=60,t=o;for(let n=0;n<Math.min(4,Math.floor(p*5));n++){let[i,a]=s[n];r.beginPath(),r.moveTo(e,t),r.lineTo((e+i)/2+6,(t+a)/2-6),r.lineTo(i,a),r.stroke(),e=i,t=a}}else if(l===`buff`){r.beginPath(),r.arc(60,o,12+Math.sin(p*12)*3,0,7),r.stroke();for(let e=0;e<6;e++)r.fillRect(48+e*5,o-p*40-e%3*6,2,6)}else if(l===`ougi`){let e=p*160;r.lineWidth=4,r.beginPath(),r.arc(120,o,e,0,7),r.stroke();for(let t=0;t<8;t++){let n=t*Math.PI/4+p;r.beginPath(),r.moveTo(120,o),r.lineTo(120+Math.cos(n)*e,o+Math.sin(n)*e),r.stroke()}}r.globalAlpha=1,requestAnimationFrame(u)};requestAnimationFrame(u)}var Q=(e,t,n,r,i,a={})=>Object.assign({anim:e,dur:t,hit:n,shape:r,dmg:i},a),ub=[{id:`sword`,name:`剣`,role:`剣士`,desc:`振り・斬り上げ・振り下ろしの三連。溜めで鋭い突き。`,col:0xbfe4ff,spd:1,steps:[Q(`sword_0`,.34,.12,{kind:`arc`,r:2.5,a:2.4},1,{lunge:.5}),Q(`sword_1`,.34,.12,{kind:`arc`,r:2.5,a:2.2},1.1,{lunge:.4}),Q(`sword_2`,.48,.2,{kind:`arc`,r:2.8,a:1.7},1.7,{lunge:.7,shock:!0})],charge:Q(`sword_3`,.5,.26,{kind:`line`,len:4.8,w:1.1},2.6,{lunge:2.2})},{id:`dagger`,name:`双短剣`,role:`軽業師`,desc:`素早い連続の突きと斬り。溜めで回転斬り。`,col:0xd8ffd0,spd:1.12,steps:[Q(`dagger_0`,.2,.07,{kind:`line`,len:2,w:1},.6,{lunge:.35}),Q(`dagger_1`,.22,.08,{kind:`arc`,r:2,a:2},.65,{lunge:.3}),Q(`dagger_2`,.3,.1,{kind:`arc`,r:2.2,a:2.6},.9,{lunge:.5,multi:2})],charge:Q(`dagger_3`,.45,.2,{kind:`ring`,r:2.4},2,{multi:3})},{id:`spear`,name:`槍`,role:`騎士`,desc:`遠くまで届く突き。三段目は薙ぎ払い。溜めで突進突き。`,col:0xfff0b8,spd:.96,steps:[Q(`spear_0`,.34,.14,{kind:`line`,len:3.8,w:.9},1,{lunge:.4}),Q(`spear_1`,.34,.12,{kind:`line`,len:4,w:.9},1.1,{lunge:.4,multi:2}),Q(`spear_2`,.44,.18,{kind:`arc`,r:3.4,a:2.6},1.4,{lunge:.3})],charge:Q(`spear_3`,.55,.3,{kind:`line`,len:6,w:1.2},2.8,{lunge:3.4})},{id:`bow`,name:`弓`,role:`狩人`,desc:`離れて射る。連射と貫く矢。溜めで大矢。`,col:0xc8ffb0,spd:1.02,steps:[Q(`bow_0`,.32,.16,{kind:`proj`,spd:24},.9),Q(`bow_1`,.3,.1,{kind:`proj`,spd:24,n:2,spread:.18},.7),Q(`bow_2`,.42,.22,{kind:`proj`,spd:28,pierce:!0},1.4)],charge:Q(`bow_3`,.5,.28,{kind:`proj`,spd:32,pierce:!0,size:2},3)},{id:`gadget`,name:`機巧`,role:`技師`,desc:`小型の機械で撃つ・投げる・砲撃。`,col:0xffd080,spd:1,steps:[Q(`gadget_0`,.26,.1,{kind:`proj`,spd:26},.8),Q(`gadget_1`,.4,.2,{kind:`aoe`,r:1.9,ahead:4.2},1.3,{shock:!0}),Q(`gadget_2`,.46,.2,{kind:`proj`,spd:18,size:2.2,pierce:!0},1.7)],charge:Q(`gadget_3`,.5,.3,{kind:`aoe`,r:2.8,ahead:5},2.6,{shock:!0})},{id:`hammer`,name:`大鎚`,role:`重戦士`,desc:`重い一撃。叩きつけは衝撃波。溜めで大地割り。`,col:0xffb080,spd:.86,steps:[Q(`hammer_0`,.5,.24,{kind:`arc`,r:2.8,a:2.5},1.5,{lunge:.3}),Q(`hammer_1`,.58,.3,{kind:`aoe`,r:2.7,ahead:1.6},2,{shock:!0}),Q(`hammer_2`,.56,.22,{kind:`ring`,r:2.9},1.6)],charge:Q(`hammer_3`,.7,.4,{kind:`aoe`,r:3.8,ahead:1.8},3.4,{shock:!0})},{id:`staff`,name:`杖`,role:`魔術師`,desc:`魔弾・雷・円陣。溜めで隕石。`,col:0xd8b8ff,spd:1,steps:[Q(`staff_0`,.34,.16,{kind:`proj`,spd:16,size:1.4},1.1),Q(`staff_1`,.44,.24,{kind:`aoe`,r:2.1,ahead:4.5},1.4,{shock:!0}),Q(`staff_2`,.44,.2,{kind:`ring`,r:2.6},1.3)],charge:Q(`staff_3`,.7,.44,{kind:`aoe`,r:3.2,ahead:5.5},2.8,{shock:!0})},{id:`brush`,name:`筆`,role:`絵師`,desc:`墨で払う・跳ねる・円を描く。溜めで大きな一筆。`,col:0x9ab8ff,spd:1,steps:[Q(`brush_0`,.36,.14,{kind:`arc`,r:2.9,a:2.2},1,{lunge:.3}),Q(`brush_1`,.34,.14,{kind:`line`,len:3.6,w:1.3},1.1,{lunge:.3}),Q(`brush_2`,.46,.2,{kind:`ring`,r:2.5},1.4)],charge:Q(`brush_3`,.6,.32,{kind:`line`,len:6.4,w:1.6},2.7,{lunge:1.2})},{id:`axe`,name:`大斧`,role:`戦斧使い`,desc:`肩から振り下ろす重い斧。溜めで回転斬り。`,col:0xffc8a0,spd:.84,steps:[Q(`axe_0`,.52,.26,{kind:`arc`,r:2.8,a:2.2},1.7,{lunge:.4}),Q(`axe_1`,.58,.3,{kind:`aoe`,r:2.4,ahead:1.6},2.1,{shock:!0}),Q(`axe_2`,.56,.22,{kind:`ring`,r:3},1.7)],charge:Q(`axe_3`,.72,.4,{kind:`ring`,r:3.6},3.2,{multi:2,shock:!0})},{id:`scythe`,name:`大鎌`,role:`死神`,desc:`大きく弧を描いて刈り取る。溜めで周りを薙ぐ大回転。`,col:0xc8a8ff,spd:.92,steps:[Q(`scythe_0`,.44,.2,{kind:`arc`,r:3.4,a:2.8},1.3,{lunge:.3}),Q(`scythe_1`,.44,.2,{kind:`arc`,r:3.4,a:2.8},1.3,{lunge:.3}),Q(`scythe_2`,.52,.22,{kind:`ring`,r:3.4},1.6,{multi:2})],charge:Q(`scythe_3`,.66,.32,{kind:`ring`,r:4.2},2.9,{multi:3})},{id:`whip`,name:`鞭`,role:`調教師`,desc:`遠くまでしなる一打。溜めで周りを打つ円の鞭。`,col:0xffe0a0,spd:1.05,steps:[Q(`whip_0`,.32,.14,{kind:`line`,len:4.8,w:.8},.9),Q(`whip_1`,.32,.14,{kind:`line`,len:4.8,w:.8},.95),Q(`whip_2`,.44,.2,{kind:`arc`,r:4.2,a:2.2},1.3)],charge:Q(`whip_3`,.55,.28,{kind:`ring`,r:4.4},2.4,{multi:2})},{id:`fist`,name:`拳甲`,role:`拳士`,desc:`速い拳の連打。溜めで突き上げる昇拳。`,col:0xffa080,spd:1.25,steps:[Q(`fist_0`,.18,.06,{kind:`line`,len:1.8,w:1.1},.65,{lunge:.4}),Q(`fist_1`,.18,.06,{kind:`line`,len:1.8,w:1.1},.7,{lunge:.4}),Q(`fist_2`,.3,.12,{kind:`arc`,r:2.2,a:2.4},1.2,{lunge:.6,multi:3})],charge:Q(`fist_3`,.45,.22,{kind:`aoe`,r:2.2,ahead:1.2},3,{shock:!0,lunge:1})},{id:`tome`,name:`魔導書`,role:`賢者`,desc:`頁から魔弾を放つ。三段目は追尾の三連弾。溜めで魔法陣。`,col:0xa8c8ff,spd:1,steps:[Q(`tome_0`,.32,.14,{kind:`proj`,spd:18,size:1.3},1),Q(`tome_1`,.34,.16,{kind:`proj`,spd:18,size:1.2,n:3,spread:.2},.7),Q(`tome_2`,.42,.2,{kind:`aoe`,r:2.2,ahead:4},1.4,{shock:!0})],charge:Q(`tome_3`,.66,.4,{kind:`aoe`,r:3.6,ahead:3},2.8,{shock:!0,multi:2})},{id:`fan`,name:`鉄扇`,role:`舞手`,desc:`舞うように風を払う。溜めで竜巻。`,col:0xb8ffd8,spd:1.12,steps:[Q(`fan_0`,.3,.12,{kind:`arc`,r:3,a:2},.9,{lunge:.2}),Q(`fan_1`,.3,.12,{kind:`line`,len:4.2,w:1.8},1),Q(`fan_2`,.42,.2,{kind:`ring`,r:2.8},1.3)],charge:Q(`fan_3`,.6,.32,{kind:`aoe`,r:3,ahead:3.5},2.5,{multi:3})},{id:`gunlance`,name:`銃槍`,role:`砲槍兵`,desc:`突いて撃つ。溜めで爆ぜる竜撃砲。`,col:0xffb870,spd:.92,steps:[Q(`gunlance_0`,.36,.15,{kind:`line`,len:3.8,w:1},1.1,{lunge:.4}),Q(`gunlance_1`,.36,.15,{kind:`line`,len:4,w:1},1.1,{lunge:.4}),Q(`gunlance_2`,.46,.2,{kind:`aoe`,r:2.4,ahead:2.6},1.6,{shock:!0})],charge:Q(`gunlance_3`,.66,.4,{kind:`aoe`,r:3.2,ahead:3.2},3.4,{shock:!0})},{id:`kusari`,name:`鎖鎌`,role:`忍`,desc:`鎌で斬り、鎖分銅で薙ぐ。溜めで遠くへ投げる。`,col:0xd0d8e8,spd:1.08,steps:[Q(`kusari_0`,.24,.08,{kind:`arc`,r:2.2,a:2},.75,{lunge:.4}),Q(`kusari_1`,.26,.1,{kind:`arc`,r:2.2,a:2.2},.8,{lunge:.3}),Q(`kusari_2`,.44,.2,{kind:`ring`,r:3.6},1.3,{multi:2})],charge:Q(`kusari_3`,.5,.26,{kind:`line`,len:7.5,w:.9},2.6)},{id:`shield`,name:`大盾`,role:`守護者`,desc:`盾で殴り、押しのける。構えている間は傷が浅い。溜めで突進。`,col:0xc8d8ff,spd:.9,steps:[Q(`shield_0`,.36,.16,{kind:`arc`,r:2.3,a:1.8},1.1,{lunge:.5}),Q(`shield_1`,.4,.18,{kind:`arc`,r:2.4,a:2},1.2,{lunge:.6}),Q(`shield_2`,.5,.24,{kind:`aoe`,r:2.5,ahead:1.4},1.7,{shock:!0})],charge:Q(`shield_3`,.6,.3,{kind:`line`,len:6,w:1.8},2.6,{lunge:4})},{id:`umbrella`,name:`番傘`,role:`傘術師`,desc:`突いて開き、くるりと回す。溜めで舞い降りる一撃。`,col:16759e3,spd:1.04,steps:[Q(`umbrella_0`,.3,.12,{kind:`line`,len:3.2,w:1},.9,{lunge:.4}),Q(`umbrella_1`,.34,.14,{kind:`ring`,r:2.4},1),Q(`umbrella_2`,.42,.2,{kind:`line`,len:3.6,w:1.4},1.3,{lunge:.5})],charge:Q(`umbrella_3`,.6,.34,{kind:`aoe`,r:3,ahead:2.6},2.6,{shock:!0})},{id:`harp`,name:`竪琴`,role:`吟遊詩人`,desc:`音符を飛ばす。和音で広がる。溜めで響きの波。`,col:0xffd8f8,spd:1.05,steps:[Q(`harp_0`,.3,.14,{kind:`proj`,spd:17,size:1.2},.85),Q(`harp_1`,.32,.14,{kind:`proj`,spd:17,n:3,spread:.3},.7),Q(`harp_2`,.4,.2,{kind:`proj`,spd:15,n:5,spread:.25},.7)],charge:Q(`harp_3`,.6,.34,{kind:`ring`,r:4.2},2.6,{multi:2})},{id:`boomerang`,name:`ブーメラン`,role:`風来坊`,desc:`弧を描いて戻る刃。溜めで三枚投げ。`,col:0xffe6a0,spd:1.06,steps:[Q(`boomerang_0`,.3,.14,{kind:`proj`,spd:19,pierce:!0,size:1.3},.9),Q(`boomerang_1`,.3,.14,{kind:`proj`,spd:19,pierce:!0,size:1.3},.9),Q(`boomerang_2`,.4,.2,{kind:`proj`,spd:21,pierce:!0,size:1.7,n:2,spread:.4},1)],charge:Q(`boomerang_3`,.52,.28,{kind:`proj`,spd:20,pierce:!0,size:1.8,n:3,spread:.5},2)},{id:`hero`,name:`英雄剣`,role:`英雄`,desc:`元英雄から受け継いだ剣。振るたびに光の刃が飛ぶ。`,col:0xfff2a8,spd:1.08,steps:[Q(`hero_0`,.32,.12,{kind:`arc`,r:3,a:2.6},1.5,{lunge:.5}),Q(`hero_1`,.32,.12,{kind:`proj`,spd:24,pierce:!0,size:2},1.5,{lunge:.4}),Q(`hero_2`,.46,.2,{kind:`arc`,r:3.4,a:2},2.4,{lunge:.7,shock:!0})],charge:Q(`hero_3`,.55,.28,{kind:`line`,len:9,w:2},4.5,{lunge:2.5,multi:2})}],db=[{name:`剛`,sub:`攻撃`,col:`#ff6a5a`},{name:`守`,sub:`守り`,col:`#5ab4ff`},{name:`迅`,sub:`身のこなし`,col:`#5affb0`},{name:`理`,sub:`魔術`,col:`#b48cff`},{name:`運`,sub:`幸運`,col:`#ffd25a`},{name:`技`,sub:`武器の技`,col:`#5ae8ff`}],fb=[[[`力の芽`,`攻撃+4%`,{atk:.04}],[`研がれた刃`,`攻撃+5%`,{atk:.05}],[`会心の眼`,`会心率+4%`,{crit:.04}],[`猛撃`,`攻撃+6%`,{atk:.06}],[`連撃の型`,`3段目の威力+15%`,{fin:.15}],[`会心の刃`,`会心ダメージ+20%`,{critd:.2}],[`剛力`,`攻撃+8%`,{atk:.08}],[`覇気`,`攻撃+12% 会心率+5%`,{atk:.12,crit:.05}]],[[`頑丈`,`体力+10`,{hp:10}],[`鉄の皮`,`受けるダメージ-4%`,{def:.04}],[`回復の泉`,`部屋を片付けると体力回復+5`,{regen:5}],[`強靭`,`体力+15`,{hp:15}],[`受け流し`,`受けるダメージ-6%`,{def:.06}],[`不屈`,`一度だけ倒れずに耐える`,{guts:1}],[`城壁`,`体力+25`,{hp:25}],[`守護者`,`受けるダメージ-12%`,{def:.12}]],[[`軽い足`,`移動速度+4%`,{spd:.04}],[`早い回避`,`回避の間隔-8%`,{dodge:.08}],[`残像`,`回避後の攻撃+20%`,{after:.2}],[`疾風`,`移動速度+6%`,{spd:.06}],[`見切り`,`回避の無敵時間+30%`,{iframe:.3}],[`連続回避`,`回避を2回まで続けられる`,{dodge2:1}],[`神速`,`移動速度+8%`,{spd:.08}],[`風の化身`,`回避の間隔-20%`,{dodge:.2}]],[[`魔力の芽`,`溜め攻撃+10%`,{chg:.1}],[`集中`,`溜めが速い+12%`,{chgspd:.12}],[`魔力の器`,`溜め攻撃+12%`,{chg:.12}],[`共鳴`,`範囲攻撃の広さ+10%`,{area:.1}],[`詠唱短縮`,`溜めが速い+15%`,{chgspd:.15}],[`魔力の奔流`,`溜め攻撃+20%`,{chg:.2}],[`広域`,`範囲攻撃の広さ+15%`,{area:.15}],[`大魔導`,`溜め攻撃+30%`,{chg:.3}]],[[`小銭拾い`,`強化ポイント+5%`,{sp:.05}],[`幸運の兆し`,`会心率+3%`,{crit:.03}],[`宝の匂い`,`強化ポイント+8%`,{sp:.08}],[`四つ葉`,`体力回復の出る確率+10%`,{luck:.1}],[`商才`,`強化ポイント+10%`,{sp:.1}],[`大吉`,`会心率+6%`,{crit:.06}],[`黄金律`,`強化ポイント+15%`,{sp:.15}],[`天運`,`まれに攻撃を無効にする`,{dodgeLuck:.08}]],[[`基本の型`,`通常攻撃+5%`,{norm:.05}],[`踏み込み`,`攻撃の踏み込み+20%`,{lunge:.2}],[`武の心得`,`通常攻撃+6%`,{norm:.06}],[`連携`,`ペットの攻撃+10%`,{pet:.1}],[`速攻`,`攻撃の速さ+6%`,{aspd:.06}],[`極意`,`通常攻撃+10%`,{norm:.1}],[`疾風怒濤`,`攻撃の速さ+10%`,{aspd:.1}],[`達人`,`全ての攻撃+10%`,{atk:.1}]]],pb=(()=>{let e=[];return e.push({id:`core`,br:-1,name:`塔の核`,desc:`ここから力が広がる`,cost:0,tier:`key`,eff:{},x:0,y:0,req:[]}),fb.forEach((t,n)=>{let r=n/6*Math.PI*2-Math.PI/2,i=`core`;t.forEach((a,o)=>{let s=o===t.length-1?`key`:o%3==2?`major`:`minor`,c=130+o*78,l=(o%2?1:-1)*(o>0&&o<t.length-1?.16:0)*(o%3==1),u=r+l,d=`b${n}_${o}`;e.push({id:d,br:n,name:a[0],desc:a[1],eff:a[2],cost:s===`key`?12:s===`major`?6:3+Math.floor(o/2),tier:s,x:Math.cos(u)*c,y:Math.sin(u)*c,req:[i]}),i=d})}),e})(),mb=[{id:`pyon`,name:`ぴょんた`,role:`攻撃`,desc:`小さな体で体当たりを繰り返すうさぎ。`,col:`#ff8aa8`,branches:[`連打ラッシュ`,`一撃の大跳躍`,`分身体当たり`]},{id:`hinoko`,name:`ひのこ`,role:`攻撃`,desc:`火の玉を吐く子竜。`,col:`#ff9a4a`,branches:[`火炎放射`,`爆ぜる火球`,`燃え広がる炎`]},{id:`kiraboshi`,name:`きらぼし`,role:`攻撃`,desc:`星を降らせる小さな星の精。`,col:`#ffe36a`,branches:[`流れ星の雨`,`巨大な一番星`,`追いかける星`]},{id:`mofu`,name:`もふまる`,role:`回復・守り`,desc:`ふわふわの毛で傷を癒やす羊。`,col:`#f4f0ff`,branches:[`じわじわ回復`,`危ない時の大回復`,`回復の綿雲`]},{id:`kame`,name:`かめごん`,role:`回復・守り`,desc:`甲羅の盾で守る亀。`,col:`#8adf9a`,branches:[`身代わりの盾`,`反射の甲羅`,`守りの結界`]},{id:`hotaru`,name:`ほたりん`,role:`回復・守り`,desc:`光の粉で体を守る蛍。`,col:`#c8ff7a`,branches:[`光の衣`,`倒れても一度起こす`,`光で傷をふさぐ`]},{id:`kumo`,name:`あみぐも`,role:`妨害`,desc:`糸で敵の足を止める子蜘蛛。`,col:`#c8a8ff`,branches:[`足止めの網`,`絡みつく糸の罠`,`網を張る陣地`]},{id:`yuki`,name:`ゆきんこ`,role:`妨害`,desc:`冷たい息で敵を凍えさせる雪の子。`,col:`#a8e8ff`,branches:[`凍える息`,`氷の柱`,`吹雪`]},{id:`nemu`,name:`ねむねこ`,role:`妨害`,desc:`あくびで敵を眠らせる猫。`,col:`#ffc8e8`,branches:[`眠りのあくび`,`夢の中の混乱`,`ぐっすり範囲睡眠`]},{id:`gaogao`,name:`がおがお`,role:`引きつけ`,desc:`大きな声で敵を引きつける小さなライオン。`,col:`#ffb84a`,branches:[`挑発の咆哮`,`頑丈なたてがみ`,`反撃の爪`]},{id:`piyo`,name:`ぴよすけ`,role:`支援`,desc:`歌で力を高めるひよこ。`,col:`#fff07a`,branches:[`攻撃の歌`,`速さの歌`,`会心の歌`]},{id:`kogane`,name:`こがねむし`,role:`支援`,desc:`宝を見つけてくる黄金の虫。`,col:`#ffd84a`,branches:[`ポイント集め`,`回復の実を探す`,`宝箱の嗅覚`]}],hb=[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`],gb=[[`axe`,8],[`scythe`,16],[`whip`,24],[`fist`,32],[`tome`,40],[`fan`,48],[`gunlance`,56],[`kusari`,64],[`shield`,72],[`umbrella`,80],[`harp`,88],[`boomerang`,95],[`hero`,101]].map(([e,t])=>({id:e,floor:t,get name(){return ub.find(t=>t.id===e)?.name||``}}));function _b(e){return ub.filter(t=>hb.includes(t.id)||e.includes(t.id))}var vb=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild};function yb(){let e=o.d.settings,t=window.GAME;if(document.documentElement.style.setProperty(`--bs`,String(e.btnScale)),document.documentElement.style.setProperty(`--ba`,String(e.btnAlpha)),document.body.classList.toggle(`lefthand`,!!e.leftHand),document.body.classList.toggle(`nodmg`,!e.dmgNum),t?.R){let r=t.R;r.r.toneMappingExposure=e.bright,r.hd&&(r.hd.uniforms.uBlur.value=e.blur?n.mobile?1.6:2.4:0);let i=e.quality===`low`?.6:e.quality===`high`?Math.min(2,devicePixelRatio):Math.min(n.mobile?1.5:2,devicePixelRatio);r.low||(r.r.setPixelRatio(i),r.resize())}Y.vol()}var bb={up:`上へ移動`,down:`下へ移動`,left:`左へ移動`,right:`右へ移動`,attack:`攻撃(長押しで溜め)`,dodge:`回避`,act:`調べる`,tree:`強化ツリー`,menu:`メニュー`,sk1:`技1`,sk2:`技2`,sk3:`技3`,sk4:`技4`,ougi:`奥義`},xb=e=>e.replace(/^Key/,``).replace(/^Digit/,``).replace(`Space`,`スペース`).replace(`ShiftLeft`,`左Shift`).replace(`ShiftRight`,`右Shift`).replace(`ControlLeft`,`左Ctrl`).replace(`Arrow`,`矢印`).replace(`Enter`,`Enter`);function Sb(e,t){let r=o.d.settings,i=`sound`,a=vb(`<div class="pause setx"><div class="panel fade-in"><h3>${t.pausedTitle?`一時停止`:`設定`}<small>${n.mobile?``:`P / Esc で閉じる`}</small></h3>${t.extraTop||``}
    <div class="stabs"><button data-t="sound">音</button><button data-t="view">画面</button><button data-t="ctrl">操作</button><button data-t="other">その他</button></div><div class="sbody"></div><div class="sfoot"><button class="btn gold" data-a="close">戻る</button></div></div></div>`);e.appendChild(a);let s=a.querySelector(`.sbody`),c=(e,t,n,i,a,o=e=>String(Math.round(e*100))+`%`)=>`<div class="srow"><span>${t}</span><input type="range" min="${n}" max="${i}" step="${a}" value="${r[e]}" data-k="${e}"><em>${o(r[e])}</em></div>`,l=(e,t,n=``)=>`<div class="srow"><span>${t}${n?`<small>${n}</small>`:``}</span><button class="tog ${r[e]?`on`:``}" data-tg="${e}"><i></i></button></div>`,u=(e,t,n)=>`<div class="srow"><span>${t}</span><div class="seg">${n.map(([t,n])=>`<button data-sk="${e}" data-v="${t}" class="${r[e]===t?`on`:``}">${n}</button>`).join(``)}</div></div>`,d=()=>{a.querySelectorAll(`[data-t]`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===i)),i===`sound`&&(s.innerHTML=c(`bgm`,`音楽`,0,1,.05)+c(`se`,`効果音`,0,1,.05)),i===`view`&&(s.innerHTML=u(`quality`,`画質`,[[`low`,`軽い`],[`auto`,`おまかせ`],[`high`,`きれい`]])+c(`bright`,`明るさ`,.6,1.5,.05)+l(`blur`,`上下のぼかし`,`ミニチュアのような見え方`)+l(`shake`,`画面の揺れ`)+l(`dmgNum`,`ダメージの数字`)),i===`ctrl`&&(s.innerHTML=n.mobile?c(`btnScale`,`ボタンの大きさ`,.7,1.4,.05)+c(`btnAlpha`,`ボタンの濃さ`,.3,1,.05)+l(`leftHand`,`左利き配置`,`ボタンを左、移動を右にする`)+l(`stickFixed`,`移動スティックを固定`,`触れた場所ではなく左下に出す`)+l(`vibrate`,`振動`):`<div class="keys">${Object.keys(p3).map(e=>`<div class="srow"><span>${bb[e]}</span><button class="kb" data-key="${e}">${xb(X.K[e])}</button></div>`).join(``)}</div><div class="srow"><span></span><button class="btn" data-a="kreset">キー配置を元に戻す</button></div><p class="snote">マウスの左クリックでも攻撃できます。Escはいつでもメニューを開きます。</p>`),i===`other`&&(s.innerHTML=c(`textSpeed`,`会話の文字の速さ`,.5,2.5,.1,e=>e.toFixed(1)+`倍`)+`<div class="srow"><span>はじまりの映像</span><button class="btn" data-a="intro">もう一度見る</button></div>`),s.querySelectorAll(`input[type=range]`).forEach(e=>e.oninput=()=>{let t=e.dataset.k;r[t]=+e.value;let n=e.nextElementSibling;n.textContent=t===`textSpeed`?(+e.value).toFixed(1)+`倍`:Math.round(e.value*100)+`%`,o.write(),yb()}),s.querySelectorAll(`[data-tg]`).forEach(e=>e.onclick=()=>{let t=e.dataset.tg;r[t]=!r[t],e.classList.toggle(`on`),Y.play(`ui`),o.write(),yb()}),s.querySelectorAll(`[data-sk]`).forEach(e=>e.onclick=()=>{let t=e.dataset.sk;r[t]=e.dataset.v,s.querySelectorAll(`[data-sk=${t}]`).forEach(e=>e.classList.remove(`on`)),e.classList.add(`on`),Y.play(`ui`),o.write(),yb()}),s.querySelectorAll(`[data-key]`).forEach(e=>e.onclick=()=>{let t=e.dataset.key;e.textContent=`キーを押す…`,e.classList.add(`wait`);let n=e=>{if(e.preventDefault(),e.stopPropagation(),removeEventListener(`keydown`,n,!0),e.code!==`Escape`){for(let n in X.K)X.K[n]===e.code&&n!==t&&(X.K[n]=X.K[t]);X.K[t]=e.code,r.keys={...X.K},o.write()}d(),Y.play(`ok`)};addEventListener(`keydown`,n,!0)});let e=s.querySelector(`[data-a=kreset]`);e&&(e.onclick=()=>{Object.assign(X.K,p3),r.keys={},o.write(),d()});let t=s.querySelector(`[data-a=intro]`);t&&(t.onclick=()=>{f(),window.GAME?.playIntro?.()})};a.querySelectorAll(`[data-t]`).forEach(e=>e.onclick=()=>{i=e.dataset.t,Y.play(`ui`),d()}),d();let f=()=>{a.remove(),removeEventListener(`keydown`,p),t.onClose()},p=e=>{e.code!==`Escape`&&e.code!==X.K.menu||a.querySelector(`.wait`)||(e.preventDefault(),Y.play(`ui`),f())};return setTimeout(()=>addEventListener(`keydown`,p),50),a.querySelector(`[data-a=close]`).onclick=()=>{Y.play(`ui`),f()},t.bind?.(a),a}var Cb=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},wb=class{root=document.getElementById(`ui`);hud;promptEl=null;dlgOpen=!1;modal=!1;add(e){return this.root.appendChild(e),e}slide(e){return new Promise(t=>{let n=Cb(`<div class="slidew"><i></i><i></i><i></i></div>`);document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add(`in`)),setTimeout(async()=>{await e(),n.classList.add(`out`),setTimeout(()=>{n.remove(),t()},520)},480)})}climb(e,t,n,r){return new Promise(i=>{let a=Cb(`<div class="climb"><div class="steps">${Array.from({length:14},(e,t)=>`<i style="--i:${t}"></i>`).join(``)}</div><div class="cf"><span class="a">${e}</span><span class="ar">▲</span><span class="b">${t}</span><small>${n}</small></div></div>`);document.body.appendChild(a),Y.play(`door`),setTimeout(async()=>{a.classList.add(`up`),Y.play(`unlock`),await r(),setTimeout(()=>{a.classList.add(`out`),setTimeout(()=>{a.remove(),i()},600)},900)},900)})}defeat(e,t){let n=Cb(`<div class="defeat2 ${t?`big`:``}"><i></i><div><small>${t?`大いなる主`:`層の主`}</small><b>${e}</b><em>討ち果たした</em></div><i></i></div>`);document.body.appendChild(n),setTimeout(()=>n.classList.add(`out`),t?2400:1800),setTimeout(()=>n.remove(),t?3e3:2400)}quiet(){let e=Cb(`<div class="quiet">${Array.from({length:24},(e,t)=>`<i style="--x:${Math.random()*100}vw;--d:${Math.random()*3}s;--s:${.6+Math.random()}"></i>`).join(``)}</div>`);document.body.appendChild(e),setTimeout(()=>e.remove(),4200)}sigCall(e,t,n){let r=Cb(`<div class="sigcall"><small>${e}</small><b>${t}</b></div>`);r.style.setProperty(`--sc`,`#`+n.toString(16).padStart(6,`0`)),document.body.appendChild(r),setTimeout(()=>r.remove(),1600)}toast(e){let t=Cb(`<div class="toast">${e}</div>`);document.body.appendChild(t),setTimeout(()=>t.remove(),2500)}banner(e,t){let n=Cb(`<div class="banner"><div class="n">${e}</div><div class="s">${t}</div><div class="ln"></div></div>`);document.body.appendChild(n),n.animate([{opacity:0,transform:`scale(1.08)`},{opacity:1,transform:`none`,offset:.15},{opacity:1,offset:.8},{opacity:0}],{duration:2600,easing:`ease-out`}).onfinish=()=>n.remove()}wipe(e){return new Promise(t=>{let n=Cb(`<div class="wipe"></div>`);document.body.appendChild(n),n.animate([{clipPath:`circle(0% at 50% 50%)`},{clipPath:`circle(75% at 50% 50%)`}],{duration:380,easing:`cubic-bezier(.6,0,.4,1)`,fill:`forwards`}).onfinish=async()=>{await e(),await new Promise(e=>setTimeout(e,120)),n.style.clipPath=``,n.animate([{clipPath:`circle(75% at 50% 50%)`,opacity:1},{clipPath:`circle(0% at 50% 50%)`,opacity:1}],{duration:480,easing:`cubic-bezier(.6,0,.4,1)`,fill:`forwards`}).onfinish=()=>{n.remove(),t()}}})}prompt(e,t=0,r=0){if(!e){this.promptEl?.remove(),this.promptEl=null;return}this.promptEl||(this.promptEl=Cb(`<div class="prompt"></div>`),document.body.appendChild(this.promptEl));let i=(n.mobile?``:`<span class="kbd">E</span>`)+`<i class="pk"><svg viewBox="0 0 20 20"><path d="M8 3h4l-.6 9h-2.8z" fill="#2a1204"/><circle cx="10" cy="15.6" r="2.1" fill="#2a1204"/></svg></i>`;this.promptEl.innerHTML=i+`<b>`+e+`</b>`,this.promptEl.style.left=t+`px`,this.promptEl.style.top=r+`px`}dialog(e,t,r){return new Promise(i=>{this.dlgOpen=!0;let a=/ミルラ/.test(e)?`guide`:``,s=Cb(`<div class="dialog panel fade-in${a?` has-por`:``}">${a?`<div class="por"><img src="./ui/${a}.webp" alt=""></div>`:``}<div class="who"><span>${e}</span></div><div class="txt"></div><div class="choices"></div><div class="nx">${n.mobile?`タップで進む`:`E / クリックで進む`}</div></div>`);this.add(s);let c=s.querySelector(`.txt`),l=s.querySelector(`.choices`),u=0,d=0,f=``,p=()=>{f=t[u];let e=0;c.textContent=``,clearInterval(d),d=setInterval(()=>{c.textContent=f.slice(0,++e),e%2==0&&Y.play(`ui`),e>=f.length&&(clearInterval(d),d=0,u===t.length-1&&r&&m())},28/(o.d.settings.textSpeed||1))},m=()=>{l.innerHTML=``,r.forEach((e,t)=>{let n=Cb(`<button class="btn">${e}</button>`);n.onclick=e=>{e.stopPropagation(),Y.play(`ok`),h(t)},l.appendChild(n)})},h=e=>{s.remove(),removeEventListener(`keydown`,_),this.dlgOpen=!1,setTimeout(()=>i(e),50)},g=()=>{d?(clearInterval(d),d=0,c.textContent=f,u===t.length-1&&r&&m()):u===t.length-1?r||h(0):(u++,p())},_=e=>{[`KeyE`,`Enter`,`Space`,`KeyJ`].includes(e.code)&&(e.preventDefault(),g())};s.onclick=g,setTimeout(()=>addEventListener(`keydown`,_),80),p()})}title(e){let t=v2.news.filter(e=>!o.d.seenNews.includes(e.id)).length,r=Cb(`<div class="title"><div class="logo fade-in"><div class="jp">ひまつぶしの塔<span class="two">2</span></div><span class="en">TOWER OF TIME-KILLING II</span><div class="line"></div></div>
      <div class="menu"><button class="btn gold" data-a="start">塔へ入る<small>ENTER THE TOWER</small></button><button class="btn" data-a="news">お知らせ<small>NEWS</small></button><button class="btn" data-a="opt">設定<small>SETTINGS</small></button></div>
      <button class="btn newsBtn" data-a="news" style="position:absolute">お知らせ ${t?`<span class="badge">${t}</span>`:``}</button>
      <div class="ver">ver 0.2 (1222-0733) ・ ${n.mobile?`スマホ版`:`PC版`}</div></div>`);n.mobile&&r.querySelector(`.newsBtn`).remove(),this.add(r),r.querySelectorAll(`[data-a]`).forEach(t=>t.onclick=n=>{n.stopPropagation(),Y.unlock(),Y.play(`ok`);let i=t.dataset.a;i===`start`?(r.remove(),e()):i===`news`?this.news(()=>{r.querySelector(`.badge`)?.remove()}):i===`opt`&&this.settings()});let i=()=>{Y.unlock(),l4.play(`title`),removeEventListener(`pointerdown`,i),removeEventListener(`keydown`,i)};return addEventListener(`pointerdown`,i),addEventListener(`keydown`,i),r}news(e){this.modal=!0;let t=new Set(o.d.seenNews),n=Cb(`<div class="news panel fade-in"><header><b>お知らせ</b><button class="x">✕</button></header><div class="list">${v2.news.map(e=>`<article class="${t.has(e.id)?``:`new`}"><span class="tag">${e.tag}</span><time>${e.date}</time><h4>${e.title}</h4><p>${e.body}</p></article>`).join(``)||`<p style="color:var(--dim)">お知らせはありません</p>`}</div></div>`);this.add(n);for(let e of v2.news)t.add(e.id);o.d.seenNews=[...t],o.write(),n.querySelector(`.x`).onclick=()=>{Y.play(`ui`),n.remove(),this.modal=!1,e?.()}}settings(e){if(this.modal)return;this.modal=!0;let t=e?`<div class="pmenu">${e.onPets?`<button class="btn" data-a="pets">お供の一覧</button><button class="btn" data-a="dex">敵の図鑑</button><button class="btn" data-a="ach">実績と着せ替え</button>`:``}${e.onTitle?`<button class="btn" data-a="title">タイトルへ</button>`:``}</div>`:``;Sb(document.body,{pausedTitle:!!e,extraTop:t,onClose:()=>{this.modal=!1},bind:t=>{let n=t.querySelector(`[data-a=pets]`);n&&(n.onclick=()=>e.onPets());let r=t.querySelector(`[data-a=dex]`);r&&(r.onclick=()=>e.onDex());let i=t.querySelector(`[data-a=ach]`);i&&(i.onclick=()=>this.wardrobe());let a=t.querySelector(`[data-a=title]`);a&&(a.onclick=()=>{t.remove(),this.modal=!1,e.onTitle()})}})}achToast(e){let t=e.rw,n=[t.skin?`着せ替え「${l.find(e=>e.id===t.skin)?.name}」`:``,t.wcol?`武器の彩り「${u.find(e=>e.id===t.wcol)?.name}」`:``,t.title?`称号「${t.title}」`:``,t.sp?`強化ポイント+${t.sp}`:``].filter(Boolean),r=Cb(`<div class="achT"><i>★</i><div><small>実績を達成</small><b>${e.name}</b><span>${n.join(`・`)}</span></div></div>`);document.body.appendChild(r),Y.play(`unlock`),setTimeout(()=>r.classList.add(`out`),3600),setTimeout(()=>r.remove(),4200)}wardrobe(e=`ach`){let t=Cb(`<div class="sheetv wardrobe"><div class="panel fade-in"><div class="whead"><h3>実績と着せ替え <small>${g.filter(e=>_.has(e.id)).length} / ${g.length}</small></h3><div class="wtabs"><button data-t="ach">実績</button><button data-t="skin">着せ替え</button><button data-t="wcol">武器の彩り</button><button data-t="title">称号</button></div></div><div class="wdb"></div><div class="wfoot"><button class="btn gold" data-a="x">閉じる</button></div></div></div>`);document.body.appendChild(t);let n=t.querySelector(`.wdb`),r=e,i=o.d.weapon,a=()=>{if(t.querySelectorAll(`.wtabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===r)),r===`ach`&&(n.innerHTML=`<div class="alist">${g.map(e=>{let t=_.has(e.id),n=Math.min(1,e.prog()/e.goal),r=e.rw;return`<div class="ai ${t?`got`:``}"><i>${t?`★`:`☆`}</i><div><b>${e.name}</b><small>${e.desc}</small><div class="pb"><span style="width:${n*100}%"></span></div></div><em>${[r.skin?`着せ替え`:``,r.wcol?`彩り`:``,r.title?`称号`:``,r.sp?`P+`+r.sp:``].filter(Boolean).join(` `)}</em></div>`}).join(``)}</div>`),r===`skin`&&(n.innerHTML=`<div class="sgrid">${l.map(e=>{let t=_.skinOpen(e.id);return`<button class="sk2 ${o.d.skin===e.id?`on`:``}" data-s="${e.id}" ${t?``:`disabled`}><canvas width="90" height="110"></canvas><b>${t?e.name:`？？？`}</b><small>${t?e.desc:g.find(t=>t.rw.skin===e.id)?.desc+`で手に入る`}</small></button>`}).join(``)}</div>`,n.querySelectorAll(`.sk2`).forEach(e=>{let t=e.dataset.s;i8(e.querySelector(`canvas`),l.find(e=>e.id===t),_.skinOpen(t)),e.onclick=()=>{o.d.skin=t,o.write(),window.GAME?.W?.hero?.applySkin(),Y.play(`ok`),a()}})),r===`wcol`){let e=ub.find(e=>e.id===i)?.name;n.innerHTML=`<p class="dim">いま持っている「${e}」の振りの色を変える。武器ごとに選べる。</p><div class="cgrid">${u.map(e=>{let t=_.wcolOpen(e.id),n=(o.d.wskin?.[i]||`def`)===e.id,r=e.col===null?ub.find(e=>e.id===i).col:e.col;return`<button class="cw ${n?`on`:``}" data-c="${e.id}" ${t?``:`disabled`} style="--c:#${r.toString(16).padStart(6,`0`)}"><i></i><b>${t?e.name:`？？？`}</b></button>`}).join(``)}</div>`,n.querySelectorAll(`.cw`).forEach(e=>e.onclick=()=>{(o.d.wskin||={})[i]=e.dataset.c,o.write(),Y.play(`ok`),a()})}if(r===`title`){let e=_.titles();n.innerHTML=`<p class="dim">称号はロビーの看板と、塔の結果に出る。</p><div class="tlist"><button class="tt ${o.d.title?``:`on`}" data-x="">つけない</button>${e.map(e=>`<button class="tt ${o.d.title===e?`on`:``}" data-x="${e}">${e}</button>`).join(``)}${g.filter(e=>e.rw.title&&!_.has(e.id)).map(e=>`<button class="tt" disabled>？？？</button>`).join(``)}</div>`,n.querySelectorAll(`.tt:not([disabled])`).forEach(e=>e.onclick=()=>{o.d.title=e.dataset.x,o.write(),Y.play(`ok`),a()})}};t.querySelectorAll(`.wtabs button`).forEach(e=>e.onclick=()=>{r=e.dataset.t,Y.play(`ui`),a()}),a(),t.querySelector(`[data-a=x]`).onclick=()=>{Y.play(`ui`),t.remove()}}petList(e){let t=Cb(`<div class="sheetv"><div class="panel fade-in"><h3>お供の一覧 <small>${e.length} / ${mb.length} 匹と冒険した</small></h3><div class="pgrid">${mb.map(t=>`<div class="pc ${e.includes(t.id)?`met`:``}" style="--pc:${t.col}"><div class="pa"><img src="./pets/${t.id}.webp" alt=""></div><b>${t.name}</b><span class="rl">${t.role}</span><p>${t.desc}</p><div class="br">${t.branches.map(e=>`<i>${e}</i>`).join(``)}</div>${e.includes(t.id)?`<em>共に登った</em>`:``}</div>`).join(``)}</div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(t),t.querySelector(`[data-a=x]`).onclick=()=>{Y.play(`ui`),t.remove()}}dex(e){let t=o.d.dex||{},n=Object.keys(e.enemies).length,r=Cb(`<div class="sheetv"><div class="panel fade-in"><h3>敵の図鑑 <small>${Object.keys(t).filter(t=>e.enemies[t]).length} / ${n} 体</small></h3><div class="dtabs">${e.biomes.map((e,t)=>`<button class="btn ${t?``:`sel`}" data-b="${e.id}">${e.name.replace(/^第100層 /,``)}</button>`).join(``)}<button class="btn" data-b="deep">地下の影</button></div><div class="dlist"></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(r);let i=r.querySelector(`.dlist`),a=n=>{let r=Object.values(e.enemies).filter(t=>n===`deep`?t.basement:!t.basement&&(t.id.startsWith(n+`_`)||t.boss&&e.floors[t.floor]?.biome===n||n===`throne`&&(t.id===`g100`||t.id===`roof`)));i.innerHTML=r.map(e=>t[e.id]?`<div class="de known ${e.boss?`boss`:``}" data-e="${e.id}"><canvas width="64" height="64"></canvas><div><b>${e.name}</b><small>${e.boss?`主`:`通常`} ・ ${e.basement?`地下`:`第`}${Math.min(100,e.floor)}層 ・ 倒した数 ${t[e.id]}</small></div></div>`:`<div class="de unk ${e.boss?`boss`:``}"><div class="q">?</div><div><b>？？？</b><small>${e.boss?`主`:`通常`} ・ まだ出会っていない</small></div></div>`).join(``),i.querySelectorAll(`.known`).forEach(n=>{let r=e.enemies[n.dataset.e];Eb(n.querySelector(`canvas`),r,!1),n.onclick=()=>this.dexDetail(r,t[r.id])})};r.querySelectorAll(`[data-b]`).forEach(e=>e.onclick=()=>{r.querySelectorAll(`[data-b]`).forEach(e=>e.classList.remove(`sel`)),e.classList.add(`sel`),Y.play(`ui`),a(e.dataset.b)}),a(e.biomes[0].id),r.querySelector(`[data-a=x]`).onclick=()=>{Y.play(`ui`),r.remove()}}dexDetail(e,t){let n={melee:`近接`,aoe:`範囲`,shot:`弾`,beam:`光線`,lob:`投てき`,spikeLine:`連鎖`,strikeRing:`輪`,blink:`瞬間移動`,leap:`跳びかかり`,summon:`召喚`,place:`設置`,zoneSt:`呪域`,wind:`突風`,barrage:`弾幕`,buff:`強化`,cross:`十字`,waves:`波動`,pull:`引き寄せ`,sweepWall:`薙ぎ払い`,boom:`自爆`,steal:`吸収`,floorfire:`炎の床`,pillars:`柱`,belts:`帯`},r=Cb(`<div class="sheetv dd"><div class="panel fade-in"><div class="ddl"><canvas width="220" height="220"></canvas><div class="ddst"><span>体力 <b>${e.hp}</b></span><span>強さ <b>${Math.round(e.atk)}</b></span><span>速さ <b>${(e.spd||0).toFixed(1)}</b></span></div></div><div class="ddr"><small>${e.boss?`主`:`通常の敵`} ・ ${e.basement?`地下`:`第`}${Math.min(100,e.floor)}層</small><h3>${e.name}</h3><p>${e.desc||``}</p>${e.sig?`<div class="sig">固有技「${e.sig}」</div>`:``}<div class="mv">${(e.moves||[]).map(e=>`<i>${e.sig||n[e.kind||`melee`]||`技`}</i>`).join(``)}</div><small>倒した数 ${t}</small></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(r),Eb(r.querySelector(`canvas`),e,!0),r.querySelector(`[data-a=x]`).onclick=()=>{Y.play(`ui`),r.remove()}}petCard(e){return new Promise(t=>{this.modal=!0;let n=`./pets/`,r=mb.length,i=mb.findIndex(t=>t.id===e.id),a=Cb(`<div class="petsel"><div class="ps-bg"></div><div class="ps-circle"><i></i><i></i><i></i></div><div class="ps-title">塔がお供を選んでいる…</div><div class="ps-ring">${mb.map((e,t)=>`<div class="ps-it" style="--a:${t*360/r}deg;--pc:${e.col}"><img src="${n}${e.id}.webp" alt=""></div>`).join(``)}</div><div class="ps-flash"></div><div class="ps-rays"></div><div class="ps-card"></div><div class="ps-skip">タップで飛ばす</div></div>`);this.add(a);let o=a.querySelector(`.ps-ring`),s=[...a.querySelectorAll(`.ps-it`)];Y.play(`charge`);let c=-(i*360/r)-1440,l=performance.now(),u=0,d=!1,f=0,p=e=>1-(1-e)**4,m=e=>{let t=Math.min(1,(e-l)/3200),n=c*p(t);o.style.transform=`rotateX(-12deg) rotateY(${n}deg)`;let i=Math.floor(-n/(360/r));i!==u&&(u=i,Y.play(`ui`)),s.forEach((e,t)=>{let i=((t*360/r+n)%360+360)%360,a=Math.cos(i*Math.PI/180);e.style.opacity=String(.35+.65*Math.max(0,a)),e.style.filter=`brightness(${.5+.7*Math.max(0,a)}) drop-shadow(0 0 ${a>.9?14:0}px var(--pc))`}),t<1?f=requestAnimationFrame(m):h()},h=()=>{if(!d){d=!0,cancelAnimationFrame(f),o.style.transform=`rotateX(-12deg) rotateY(${c}deg)`,a.classList.add(`hit`),s.forEach((e,t)=>{t===i?e.classList.add(`win`):e.classList.add(`out`)}),Y.play(`unlock`);for(let t=0;t<26;t++){let n=document.createElement(`b`);n.className=`ps-spark`;let r=Math.random()*Math.PI*2,i=120+Math.random()*220;n.style.setProperty(`--dx`,Math.cos(r)*i+`px`),n.style.setProperty(`--dy`,Math.sin(r)*i*.7+`px`),n.style.background=t%3?e.col:`#fff8d0`,n.style.animationDelay=Math.random()*.15+`s`,a.appendChild(n)}setTimeout(()=>{let r=a.querySelector(`.ps-card`);r.style.setProperty(`--pc`,e.col),r.innerHTML=`<div class="pc-art"><div class="pc-halo"></div><img src="${n}${e.id}.webp" alt=""></div><div class="pc-body"><div class="pc-sub">今回のお供</div><h3>${[...e.name].map((e,t)=>`<span style="animation-delay:${.05+t*.07}s">${e}</span>`).join(``)}</h3><div class="pc-role">${e.role}</div><p>${e.desc}</p><div class="pc-br"><small>登るほど、この子は自分で3つの道のどれかへ育っていく</small>${e.branches.map((e,t)=>`<span style="animation-delay:${.6+t*.12}s">${e}</span>`).join(``)}</div><button class="btn gold">いっしょに登る</button></div>`,a.classList.add(`show`),Y.play(`ok`),r.querySelector(`button`).onclick=e=>{e.stopPropagation(),Y.play(`ok`),a.classList.add(`bye`),setTimeout(()=>{a.remove(),this.modal=!1,t()},380)}},650)}};a.addEventListener(`pointerdown`,()=>{d||h()}),f=requestAnimationFrame(m)})}makeHud(){return this.hud=Cb(`<div class="hud"><div class="floor"><i class="fgem"></i><div class="ft"><div class="n"></div><div class="s"></div></div></div>
    <div class="sp"><i class="spgem"></i><div><b></b><small>強化ポイント</small></div></div><div class="pet"></div>
    <div class="status"><div class="wep"><div class="ic"></div><div class="info"><div class="nm"></div><div class="combo"><i></i><i></i><i></i></div></div></div>
    <div class="hp"><div class="por"><img src="BUui/face_hero.webp" alt=""></div><div class="hpw"><div class="frame"><span class="lab">HP</span><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div><div class="num"><span class="cur">0</span><span class="sl">/</span><span class="max">0</span></div></div></div></div>
    <div class="boss"><div class="bn"><i></i><span class="nm"></span><i></i></div><div class="frame"><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div></div>
    <div class="hint"><span><span class="kbd">J</span>攻撃<em>長押しで溜め</em></span><span><span class="kbd wide">Space</span>回避</span><span><span class="kbd">E</span>調べる</span><span><span class="kbd wide">Tab</span>強化</span><span><span class="kbd wide">Esc</span>メニュー</span></div>
    <div class="skbar">${[0,1,2,3].map(e=>`<div class="sk" data-i="${e}"><div class="g"></div><div class="cdm"></div><b class="cdn"></b><span class="key"></span></div>`).join(``)}<div class="sk ou"><div class="g"></div><svg class="ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle class="fillc" cx="20" cy="20" r="17"/></svg><span class="key"></span><em>奥義</em></div></div><div class="skname"></div></div>`.replace(/BU/g,`./`)),this.add(this.hud),n.mobile&&this.touch(),this.hud.querySelectorAll(`.skbar .sk`).forEach((e,t)=>{let n=t<4?`sk`+(t+1):`ougi`;e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),X.press(n),setTimeout(()=>X.release(n),80)})}),this.hud}updSkills(e,t){let r=this.hud?.querySelector(`.skbar`);if(!r)return;let i=c.load_(t),a=t+`|`+i.sk.join(`,`)+`|`+i.ou,o=X.K;r.dataset.k!==a&&(r.dataset.k=a,r.querySelectorAll(`.sk`).forEach((e,r)=>{let a=e,s=r<4?i.sk[r]:i.ou,l=s?c.node(t,s):null,u=l?c.tree(t).br[l.b]?.col||`#fff`:`#555`;a.classList.toggle(`empty`,!l),a.style.setProperty(`--c`,u),a.querySelector(`.g`).innerHTML=l?r8(l,u):``,a.title=l?l.n:``,a.querySelector(`.key`).textContent=n.mobile?``:n8(r<4?o[`sk`+(r+1)]:o.ougi)})),r.querySelectorAll(`.sk`).forEach((t,n)=>{let r=t;if(n<4){let t=e.cds[n]>0?e.cds[n]/e.cdMax[n]:0;r.querySelector(`.cdm`).style.setProperty(`--p`,String(t)),r.querySelector(`.cdn`).textContent=e.cds[n]>0?e.cds[n]<1?e.cds[n].toFixed(1):String(Math.ceil(e.cds[n])):``,r.classList.toggle(`ready`,!!i.sk[n]&&e.cds[n]<=0)}else r.querySelector(`.fillc`).style.strokeDashoffset=String(106.8*(1-e.gauge/100)),r.classList.toggle(`ready`,e.gauge>=100&&!!i.ou)})}skillName(e,t){let n=this.hud?.querySelector(`.skname`);n&&(n.textContent=e,n.style.setProperty(`--c`,typeof t==`number`?`#`+t.toString(16).padStart(6,`0`):t),n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`))}ougiCut(e,t,n){return new Promise(r=>{let i=Cb(`<div class="ougi" style="--c:${t}"><div class="lb t"></div><div class="lb b"></div><div class="band"><div class="spd"></div><img src="./ui/cut_hero.webp" alt=""><img class="wi" src="./ui/${n}.webp" alt=""></div><div class="ttl"><small>奥義</small><b>${e.split(``).map((e,t)=>`<i style="animation-delay:${.25+t*.06}s">${e}</i>`).join(``)}</b></div><div class="shards">${Array.from({length:14},(e,t)=>`<i style="--a:${t*26}deg;--d:${.9+t%4*.05}s"></i>`).join(``)}</div></div>`);document.body.appendChild(i),Y.play(`cut`),setTimeout(()=>{i.classList.add(`out`)},1150),setTimeout(()=>r(),1250),setTimeout(()=>i.remove(),1700)})}setFloor(e,t){this.hud.querySelector(`.floor .n`).textContent=e,this.hud.querySelector(`.floor .s`).textContent=t}setPet(e){let t=this.hud.querySelector(`.pet`);t.innerHTML=e?`<i><img src="./ui/face_pet_${e.id}.webp" alt=""></i><span>${e.name}<br><small style="color:var(--dim)">${e.role}</small></span>`:``}setBoss(e,t=1){let n=this.hud.querySelector(`.boss`);n.classList.toggle(`on`,!!e),e&&(n.querySelector(`.nm`).textContent=e,n.querySelector(`.fill`).style.transform=`scaleX(${Math.max(0,t)})`,n.querySelector(`.ghost`).style.transform=`scaleX(${Math.max(0,t)})`)}updHud(e){let t=this.hud,n=Math.max(0,e.hp/e.maxHp),r=t.querySelector(`.hp`);r.querySelector(`.fill`).style.transform=`scaleX(${n})`,r.querySelector(`.ghost`).style.transform=`scaleX(${n})`,r.dataset.st=n>.5?`ok`:n>.2?`mid`:`low`,r.querySelector(`.cur`).textContent=String(e.hp),r.querySelector(`.max`).textContent=String(e.maxHp),t.querySelector(`.sp b`).textContent=String(o.d.sp);let i=t.querySelector(`.wep .ic`);i.dataset.w!==e.w.id&&(i.dataset.w=e.w.id,i.innerHTML=`<img src="./ui/${e.w.id}.webp" alt="">`,t.querySelector(`.wep .nm`).innerHTML=`${e.w.name}<small>${e.w.role}</small>`),t.querySelectorAll(`.combo i`).forEach((t,n)=>t.classList.toggle(`on`,e.state===`atk`&&e.step>=n))}weaponSelect(e,t,n,r={}){return new Promise(i=>{this.modal=!0;let a=e.includes(t)?t:e[0],s=`mv`,l=()=>{},u=ub.filter(t=>e.includes(t.id)),d=ub.filter(t=>!e.includes(t.id)),f=Cb(`<div class="wsel"><div class="panel fade-in"><div class="whead"><h3>${r.title||`武器をえらぶ`}<small>塔の中では持ち替えられない</small></h3><div class="wtabs"><button data-t="mv" class="on">動き</button><button data-t="book">技の書</button><button data-t="eq">技の装備</button></div></div>
      <div class="wbody"><div class="wgrid">${u.map(e=>`<button data-w="${e.id}" style="--wc:#${e.col.toString(16).padStart(6,`0`)}"><img src="./ui/${e.id}.webp" alt=""><span>${e.name}</span><i class="wp"></i></button>`).join(``)}${d.map(e=>`<button class="lk" disabled><span class="q">?</span><span>？？？</span></button>`).join(``)}</div>
      <div class="wmain"><div class="wtab" data-p="mv"><div class="wprev"><canvas width="260" height="200"></canvas><div class="wi"><small class="rl"></small><h4></h4><p class="ds"></p><div class="stat"></div><div class="mv"></div><div class="ld"></div></div></div></div><div class="wtab" data-p="book"></div><div class="wtab" data-p="eq"></div></div></div>
      <div class="wfoot"><button class="btn" data-a="no">やめる</button><button class="btn gold" data-a="ok">${r.okLabel||`この武器で挑む`}</button></div></div></div>`);this.add(f);let p=f.querySelector(`canvas`),m=p.getContext(`2d`);m.imageSmoothingEnabled=!1;let h=0,g=e=>e.kind===`arc`?`扇の斬撃`:e.kind===`line`?`突き`:e.kind===`ring`?`周りを一回転`:e.kind===`aoe`?`前方を爆発`:`飛び道具`,_=()=>f.querySelectorAll(`[data-w]`).forEach(e=>{let t=e.dataset.w;e.querySelector(`.wp`).textContent=c.pts(t)>0?String(c.pts(t)):``}),v=()=>{let e=c.load_(a);return`<div class="ldrow">${[0,1,2,3].map(t=>{let n=e.sk[t]?c.node(a,e.sk[t]):null;return`<span class="lds" title="${n?n.n:``}">${n?r8(n,c.tree(a).br[n.b].col):``}</span>`}).join(``)}<span class="lds ou">${e.ou?r8(c.node(a,e.ou),`#f2c66a`):``}</span></div>`},y=()=>{f.querySelectorAll(`.wtabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===s)),f.querySelectorAll(`.wtab`).forEach(e=>e.style.display=e.dataset.p===s?``:`none`),l(),s===`book`&&(l=cb(f.querySelector(`[data-p=book]`),a,()=>{_()})),s===`eq`&&b(),s===`mv`&&(f.querySelector(`.ld`).innerHTML=`<small>装備中の技</small>`+v())},b=()=>{let e=f.querySelector(`[data-p=eq]`),t=c.tree(a),n=c.load_(a),r=0,i=t.nodes.filter(e=>e.k===`skill`&&c.has(a,e.id)),s=t.nodes.filter(e=>e.k===`ougi`&&c.has(a,e.id)),l=()=>{e.innerHTML=`<div class="eqw"><div class="slots">${[0,1,2,3].map(e=>{let i=n.sk[e]?c.node(a,n.sk[e]):null;return`<button class="slot ${r===e?`on`:``}" data-i="${e}"><span class="gl">${i?r8(i,t.br[i.b].col):``}</span><b>技${e+1}</b><small>${i?i.n:`空き`}</small></button>`}).join(``)}<div class="slot ous"><span class="gl">${n.ou?r8(c.node(a,n.ou),`#f2c66a`):``}</span><b>奥義</b><small>${n.ou?c.node(a,n.ou).name:`未装備`}</small></div></div>
        <p class="dim">枠を選んでから、下の技を押すと入れ替わる。</p><div class="pool">${i.map(e=>`<button data-n="${e.id}" style="--c:${t.br[e.b].col}"><span class="gl">${r8(e,t.br[e.b].col)}</span><span>${e.n}<small>${t.br[e.b].n}・待ち${c.skill(a,e.id).cd}秒</small></span></button>`).join(``)||`<p class="dim">まだ技を習得していない。「技の書」で習得しよう。</p>`}</div>
        ${s.length?`<h5>奥義</h5><div class="pool">${s.map(e=>`<button data-o="${e.id}" class="${n.ou===e.id?`on`:``}" style="--c:#f2c66a"><span class="gl">${r8(e,`#f2c66a`)}</span><span>${e.name}<small>${t.br[e.b].n}の極み</small></span></button>`).join(``)}</div>`:``}</div>`,e.querySelectorAll(`[data-i]`).forEach(e=>e.onclick=()=>{r=+e.dataset.i,Y.play(`ui`),l()}),e.querySelectorAll(`[data-n]`).forEach(e=>e.onclick=()=>{c.equip(a,r,e.dataset.n),Y.play(`ok`),r=(r+1)%4,l()}),e.querySelectorAll(`[data-o]`).forEach(e=>e.onclick=()=>{n.ou=e.dataset.o,o.write(),Y.play(`ok`),l()})};l()},x=async e=>{a=e,f.querySelectorAll(`[data-w]`).forEach(t=>t.classList.toggle(`on`,t.dataset.w===e));let t=ub.find(t=>t.id===e);Y.play(`ui`),f.querySelector(`.rl`).textContent=t.role,f.querySelector(`h4`).textContent=t.name,f.querySelector(`.ds`).textContent=t.desc;let r=Math.round(t.steps.reduce((e,t)=>e+t.dmg,0)/3*10)/10,i=Math.max(...t.steps.map(e=>e.shape.r||e.shape.len||(e.shape.kind===`proj`?9:2))),o=(e,t)=>`<i>`+`■`.repeat(Math.max(1,Math.round(e/t*5)))+`</i>`+`□`.repeat(5-Math.max(1,Math.round(e/t*5)));f.querySelector(`.stat`).innerHTML=`<span>威力 ${o(r,1.7)}</span><span>速さ ${o(t.spd,1.25)}</span><span>間合い ${o(Math.min(i,9),9)}</span><span>熟練 <b>${c.pts(e)}</b></span>`,f.querySelector(`.mv`).innerHTML=t.steps.map((e,t)=>`<span>${t+1}段目 ${g(e.shape)}</span>`).join(``)+`<span class="c">溜め ${g(t.charge.shape)}</span>`,y();let s=++h;if(await n(e),s!==h)return;let l=v2.sheets.hero,u=l.layout,d=[...u[e+`|idle_s`]||[],...[0,1,2,3].flatMap(t=>u[e+`|`+e+`_`+t+`_s`]||[])],_=0,v=()=>{if(s!==h||!p.isConnected)return;let e=l.rects[d[_%d.length]],t=l.pages[e[0]].image;m.clearRect(0,0,p.width,p.height);let n=2.5/(l.d||2);m.drawImage(t,e[1],e[2],e[3],e[4],p.width/2-e[5]*n,p.height-18-e[6]*n,e[3]*n,e[4]*n),_++,setTimeout(v,_%d.length<4?220:95)};v()};f.querySelectorAll(`[data-w]`).forEach(e=>e.onclick=()=>x(e.dataset.w)),f.querySelectorAll(`.wtabs button`).forEach(e=>e.onclick=()=>{s=e.dataset.t,Y.play(`ui`),y()}),_(),x(a);let S=e=>{h++,l(),f.remove(),this.modal=!1,o.write(),i(e)};f.querySelector(`[data-a=ok]`).onclick=()=>{Y.play(`ok`),S(a)},f.querySelector(`[data-a=no]`).onclick=()=>{Y.play(`ui`),S(null)}})}touch(){let e=Cb(`<div class="touch"><div class="stickZone"></div><div class="stick"><i></i></div><div class="btns"><div class="tb atk"><svg viewBox="0 0 32 32"><path d="M24 4l4 0 0 4-13 13-4-4z" fill="#fff"/><path d="M9 17l6 6-2 2-2-1-3 3-2-2 3-3-1-2z" fill="#f2c66a"/></svg><b>攻撃</b></div><div class="tb dodge"><svg viewBox="0 0 32 32"><path d="M6 8l9 8-9 8M15 8l9 8-9 8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg><b>回避</b></div><div class="tb act"><svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M19 19l7 7" stroke="#f2c66a" stroke-width="4" stroke-linecap="round"/></svg><b>調べる</b></div></div><div class="topbtns"><div class="tb treeB"><svg viewBox="0 0 32 32"><path d="M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#f2c66a"/></svg></div><div class="tb menu"><svg viewBox="0 0 32 32"><path d="M7 9h18M7 16h18M7 23h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>`);this.add(e);let t=e.querySelector(`.stickZone`),n=e.querySelector(`.stick`),r=n.querySelector(`i`),i=-1,a=0,s=0;t.addEventListener(`pointerdown`,e=>{i=e.pointerId,a=e.clientX,s=e.clientY,o.d.settings.stickFixed&&(a=o.d.settings.leftHand?innerWidth-110:110,s=innerHeight-110),n.style.display=`block`,n.style.left=a+`px`,n.style.top=s+`px`,t.setPointerCapture(i)}),t.addEventListener(`pointermove`,e=>{if(e.pointerId!==i)return;let t=e.clientX-a,n=e.clientY-s,o=Math.hypot(t,n);o>52&&(t*=52/o,n*=52/o),r.style.transform=`translate(${t}px,${n}px)`,X.stick.x=t/52,X.stick.y=n/52});let c=e=>{e.pointerId===i&&(i=-1,n.style.display=`none`,r.style.transform=``,X.stick.x=X.stick.y=0)};t.addEventListener(`pointerup`,c),t.addEventListener(`pointercancel`,c);let l=(t,n)=>{let r=e.querySelector(t);r.addEventListener(`pointerdown`,e=>{e.preventDefault(),Y.unlock(),r.classList.add(`on`),X.press(n)});let i=()=>{r.classList.remove(`on`),X.release(n)};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),r.addEventListener(`pointerleave`,i)};l(`.atk`,`attack`),l(`.dodge`,`dodge`),l(`.act`,`act`),l(`.menu`,`menu`),l(`.treeB`,`treeBtn`)}},Tb=new Map;async function Eb(e,t,n){let r=t.id,i=Tb.get(r);if(!i){if(t.sheet?.startsWith(`@`)){let e=new Image;e.src=`./ui/face_hero.webp`,await e.decode().catch(()=>{});let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height,t.getContext(`2d`).drawImage(e,0,0),i=[t]}else{await v2.sheet(t.sheet);let e=v2.sheets[t.sheet];if(!e)return;let n=e.d,r=e.cw*n,a=e.ch*n;i=(e.anims.idle||[[0,1]]).map(([n])=>{let i=document.createElement(`canvas`);i.width=r,i.height=a;let o=i.getContext(`2d`);if(o.drawImage(e.img,n%e.cols*r,Math.floor(n/e.cols)*a,r,a,0,0,r,a),t.hue||t.sat!==1||t.bri!==1){let e=o.getImageData(0,0,r,a),n=e.data;for(let e=0;e<n.length;e+=4){if(!n[e+3])continue;let[r,i,a]=e8(n[e],n[e+1],n[e+2]);if(t.hueMode===`abs`){let e=Math.min(1,Math.max(0,(i-.05)/.2));r+=(t.hue/360-r)*e,i=Math.min(1,(i+(Math.max(i,.35)-i)*e)*(t.sat??1))}else r=(r+t.hue/360)%1,i=Math.min(1,i*(t.sat??1));a*=t.bri??1;let[o,s,c]=t8(r,i,a);n[e]=o,n[e+1]=s,n[e+2]=c}o.putImageData(e,0,0)}return i})}Tb.set(r,i)}let a=e.getContext(`2d`);a.imageSmoothingEnabled=!1;let o=0,s=()=>{if(!e.isConnected&&o>0)return;let t=i[o%i.length];a.clearRect(0,0,e.width,e.height);let r=Math.min(e.width/t.width,e.height/t.height)*.95;a.drawImage(t,(e.width-t.width*r)/2,(e.height-t.height*r)/2,t.width*r,t.height*r),o++,n&&setTimeout(s,240)};s()}function e8(e,t,n){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4,(a/=6)<0&&(a+=1)),[a,r?i/r:0,r]}function t8(e,t,n){let r=r=>{let i=(r+e*6)%6;return n-n*t*Math.max(0,Math.min(i,4-i,1))};return[r(5)*255,r(3)*255,r(1)*255]}function n8(e){return(e||``).replace(/^Key/,``).replace(/^Digit/,``).replace(`Space`,`␣`)}function r8(e,t){let n=e.k===`ougi`?`ougi`:e.t?.m||``,r={multi:`M8 26 Q20 6 32 14`,spin:`M20 8 A12 12 0 1 1 8 20`,rain:`M12 8v10M20 6v12M28 8v10`,nova:`M20 20m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0`,beam:`M6 20H34`,dash:`M6 20H30M24 14l6 6-6 6`,zone:`M8 26 Q20 34 32 26`,line:`M8 28l6-8 6 8 6-8 6 8`,vortex:`M20 20m-3 0a3 3 0 1 0 6 0a8 8 0 1 0 -16 0`,proj:`M8 20H24M20 14l8 6-8 6`,orbit:`M20 20m-11 0a11 6 0 1 0 22 0a11 6 0 1 0 -22 0`,trap:`M10 28h20l-4-8h-12z`,summon:`M20 8l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z`,buff:`M20 30V10M12 18l8-8 8 8`,leap:`M8 30 Q20 0 32 30`,chain:`M10 10l8 8-4 4 10 8`,ougi:`M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z`};return`<svg viewBox="0 0 40 40"><path d="M20 2l16 9v18l-16 9-16-9V11z" fill="rgba(10,8,24,.85)" stroke="${t}" stroke-width="2"/><path d="${r[n]||r.nova}" fill="none" stroke="${t}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><text x="20" y="25" text-anchor="middle" font-size="14" fill="#fff" font-family="serif" style="paint-order:stroke;stroke:#000;stroke-width:3px">${(e.name||e.n).replace(/^奥義「/,``)[0]}</text></svg>`}function i8(e,t,n){let r=v2.sheets.hero;if(!r)return;let i=r.layout[`sword|idle_f`]||[0],a=r.rects[i[0]],o=r.pages[a[0]].image,s=document.createElement(`canvas`);s.width=a[3],s.height=a[4];let c=s.getContext(`2d`);c.drawImage(o,a[1],a[2],a[3],a[4],0,0,a[3],a[4]);let l=c.getImageData(0,0,s.width,s.height),u=l.data,[d,f,p,m]=t.hue;for(let e=0;e<u.length;e+=4){if(!u[e+3])continue;if(!n){u[e]=u[e+1]=u[e+2]=30;continue}if(m<3)continue;let[t,r,i]=e8(u[e],u[e+1],u[e+2]),a=(t<.11||t>.97)&&r<.62&&i>.45,o=t>.095&&t<.17&&r>.42,s=Math.min(1,Math.max(0,(r-.06)/.14))*(a||o?0:1);m>3.5?t+=(d-t)*s:t=((t+d*s)%1+1)%1,r=Math.min(1,r+(r*f-r)*s),i*=1+(p-1)*s;let[c,l,h]=t8(t,r,Math.min(1,i));u[e]=c,u[e+1]=l,u[e+2]=h}c.putImageData(l,0,0);let h=e.getContext(`2d`);h.imageSmoothingEnabled=!1;let g=Math.min(e.width/s.width,e.height/s.height)*.95;h.clearRect(0,0,e.width,e.height),h.drawImage(s,(e.width-s.width*g)/2,e.height-s.height*g,s.width*g,s.height*g)}function a8(e,t){let r=document.createElement(`div`);r.className=`tree`,r.innerHTML=`<canvas></canvas><div class="top"><b>星脈の回路</b><span class="spv"><span class="v"></span><small>強化ポイント</small></span></div><button class="x close">✕</button>
  <div class="side panel"></div><div class="legend"><span><i style="background:#fff"></i>解放済み</span><span><i style="border:1px solid #9ab"></i>解放できる</span><span><i style="background:#333"></i>まだ届かない</span><span>ドラッグで移動・ホイールで拡大</span></div>`,document.getElementById(`ui`).appendChild(r);let i=r.querySelector(`canvas`),a=i.getContext(`2d`),s=r.querySelector(`.side`),c=r.querySelector(`.spv .v`),l=0,u=0,d=Math.min(2,devicePixelRatio),f=()=>{l=innerWidth,u=innerHeight,i.width=l*d,i.height=u*d};f(),addEventListener(`resize`,f);let p=n.mobile?.55:.8,m=n.mobile?-60:-140,h=0,g=null,_=null,v=0,y=!0,b=o.d.sp,x=Array.from({length:260},()=>({x:(Math.random()-.5)*2600,y:(Math.random()-.5)*2e3,r:Math.random()*1.4+.2,p:Math.random()*6})),S=e=>o.d.nodes.includes(e.id),C=e=>!S(e)&&e.req.every(e=>o.d.nodes.includes(e)),w=[],T=[],E=(e,t)=>[l/2+(e+m)*p,u/2+(t+h)*p],D=e=>e.tier===`key`?e.id===`core`?44:30:e.tier===`major`?22:15,O=e=>e.br<0?`#ffffff`:db[e.br].col;function k(e,t,n,r=0){a.beginPath();for(let i=0;i<6;i++){let o=r+i*Math.PI/3+Math.PI/6;a.lineTo(e+Math.cos(o)*n,t+Math.sin(o)*n)}a.closePath()}function A(e,t,n,r){a.beginPath();for(let i=0;i<8;i++){let o=r+i*Math.PI/4,s=i%2?n*.55:n;a.lineTo(e+Math.cos(o)*s,t+Math.sin(o)*s)}a.closePath()}function j(e){if(!e){s.innerHTML=`<h3 style="color:var(--dim)">ノードを選ぶ</h3><p>光る線をたどって、塔の核から力を広げていきます。</p>`;return}let t=e.br<0?{name:`核`,sub:`始まり`,col:`#fff`}:db[e.br],n=S(e)?`<span style="color:#9fffc8">解放済み</span>`:C(e)?``:`<span style="color:var(--dim)">前のノードを先に解放</span>`;s.innerHTML=`<h3 style="color:${t.col}">${e.name}</h3><div class="br" style="color:${t.col}">${t.name} ・ ${t.sub}</div><span class="tier" style="color:${t.col}">${{minor:`小さな力`,major:`大きな力`,key:`要の力`}[e.tier]}</span><p>${e.desc}</p>
      <div class="cost"><span>必要ポイント <b>${e.cost}</b></span>${n}</div>${C(e)?`<button class="btn gold" style="width:100%;margin-top:12px" ${o.d.sp<e.cost?`disabled style="width:100%;margin-top:12px;filter:grayscale(1)"`:``}>${o.d.sp<e.cost?`ポイントが足りない`:`解放する`}</button>`:``}`;let r=s.querySelector(`button`);r&&o.d.sp>=e.cost&&(r.onclick=()=>ee(e))}function ee(t){if(!C(t)||o.d.sp<t.cost)return;o.d.sp-=t.cost,o.d.nodes.push(t.id),o.write();let n=pb.find(e=>e.id===t.req[0]);w.push({k:`flow`,t:0,a:n,b:t,col:O(t)}),Y.play(`charge`),setTimeout(()=>{w.push({k:`burst`,t:0,b:t,col:O(t)}),Y.play(`unlock`);let[n,r]=[t.x,t.y];for(let e=0;e<60;e++){let e=Math.random()*6.28,i=60+Math.random()*260;T.push({x:n,y:r,vx:Math.cos(e)*i,vy:Math.sin(e)*i,l:.6+Math.random()*.6,c:O(t)})}e()},380),j(t)}j(null);let M=new Map,te=0,ne=0,re=1;i.addEventListener(`pointerdown`,e=>{if(M.set(e.pointerId,{x:e.clientX,y:e.clientY}),te=0,i.setPointerCapture(e.pointerId),M.size===2){let[e,t]=[...M.values()];ne=Math.hypot(e.x-t.x,e.y-t.y),re=p}}),i.addEventListener(`pointermove`,e=>{let t=M.get(e.pointerId);if(!t){_=ie(e.clientX,e.clientY);return}if(M.size===2){t.x=e.clientX,t.y=e.clientY;let[n,r]=[...M.values()];p=Math.max(.35,Math.min(2,re*Math.hypot(n.x-r.x,n.y-r.y)/ne)),te=99;return}let n=e.clientX-t.x,r=e.clientY-t.y;te+=Math.abs(n)+Math.abs(r),m+=n/p,h+=r/p,t.x=e.clientX,t.y=e.clientY}),i.addEventListener(`pointerup`,e=>{if(M.delete(e.pointerId),te<8){let t=ie(e.clientX,e.clientY);t&&(g===t&&!n.mobile&&C(t)&&ee(t),g=t,Y.play(`ui`),j(t))}}),i.addEventListener(`wheel`,e=>{e.preventDefault();let t=p;p=Math.max(.35,Math.min(2,p*Math.exp(-e.deltaY*.0012)));let n=e.clientX-l/2,r=e.clientY-u/2;m+=n/p-n/t,h+=r/p-r/t},{passive:!1});function ie(e,t){for(let n of pb){let[r,i]=E(n.x,n.y);if(Math.hypot(r-e,i-t)<D(n)*p+6)return n}return null}let ae=()=>{y&&(y=!1,removeEventListener(`keydown`,oe),removeEventListener(`resize`,f),r.animate([{opacity:1},{opacity:0,transform:`scale(.97)`}],{duration:220}).onfinish=()=>{r.remove(),t()})},oe=e=>{(e.code===`Escape`||e.code===`Tab`)&&(e.preventDefault(),ae()),e.code===`Enter`&&g&&ee(g)};addEventListener(`keydown`,oe),r.querySelector(`.close`).onclick=ae;let se=performance.now();function N(e){if(!y)return;let t=Math.min(.05,(e-se)/1e3);se=e,v+=t,b+=(o.d.sp-b)*Math.min(1,t*8),c.textContent=String(Math.round(b)),a.setTransform(d,0,0,d,0,0);let n=a.createRadialGradient(l/2,u/2,0,l/2,u/2,Math.max(l,u)*.75);n.addColorStop(0,`#120f2e`),n.addColorStop(1,`#030209`),a.fillStyle=n,a.fillRect(0,0,l,u);for(let e of x){let[t,n]=E(e.x*.6,e.y*.6);a.globalAlpha=.35+.35*Math.sin(v*1.5+e.p),a.fillStyle=`#cfd8ff`,a.fillRect(t,n,e.r,e.r)}a.globalAlpha=1;let[r,i]=E(0,0);a.save(),a.translate(r,i),a.strokeStyle=`rgba(140,160,255,.12)`,a.lineWidth=1;for(let e of[100,260,420,580,740])a.beginPath(),a.arc(0,0,e*p,0,7),a.stroke();a.rotate(v*.03);for(let e=0;e<72;e++)a.rotate(Math.PI/36),a.fillStyle=e%6?`rgba(140,160,255,.18)`:`rgba(242,198,106,.4)`,a.fillRect(740*p,-1,(e%6?6:14)*p,2);a.restore(),db.forEach((e,t)=>{let n=t/6*Math.PI*2-Math.PI/2,[r,i]=E(Math.cos(n)*820,Math.sin(n)*820);a.font=`700 ${46*p}px "Hiragino Mincho ProN","Yu Mincho",serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=e.col,a.shadowColor=e.col,a.shadowBlur=18,a.globalAlpha=.85,a.fillText(e.name,r,i),a.shadowBlur=0,a.font=`500 ${12*p}px sans-serif`,a.fillStyle=`#9aa0c8`,a.fillText(e.sub,r,i+34*p),a.globalAlpha=1});for(let e of pb)for(let t of e.req){let n=pb.find(e=>e.id===t),[r,i]=E(n.x,n.y),[o,s]=E(e.x,e.y),c=S(e),l=C(e),u=O(e);a.lineWidth=(c?3.2:2)*p,a.strokeStyle=c?u:l?u+`88`:`rgba(90,96,130,.35)`,c&&(a.shadowColor=u,a.shadowBlur=14);let d=(r+o)/2+(s-i)*.12,f=(i+s)/2-(o-r)*.12;a.beginPath(),a.moveTo(r,i),a.quadraticCurveTo(d,f,o,s),a.stroke(),a.shadowBlur=0,c&&(a.setLineDash([6*p,18*p]),a.lineDashOffset=-v*40*p,a.strokeStyle=`rgba(255,255,255,.75)`,a.lineWidth=1.4*p,a.beginPath(),a.moveTo(r,i),a.quadraticCurveTo((r+o)/2+(s-i)*.12,(i+s)/2-(o-r)*.12,o,s),a.stroke(),a.setLineDash([]))}for(let e of pb){let[t,n]=E(e.x,e.y),r=D(e)*p,i=O(e),o=S(e),s=C(e),c=g===e,l=_===e;if(o){let e=a.createRadialGradient(t,n,0,t,n,r*2.4);e.addColorStop(0,i+`aa`),e.addColorStop(1,i+`00`),a.fillStyle=e,a.beginPath(),a.arc(t,n,r*2.4,0,7),a.fill()}if(e.tier===`key`?A(t,n,r,v*(o?.6:.15)):k(t,n,r),a.fillStyle=o?i:s?`rgba(20,18,44,.95)`:`rgba(14,13,28,.95)`,a.fill(),a.lineWidth=(c?3:1.6)*p*1.2,a.strokeStyle=o?`#fff`:s?i:`rgba(110,116,150,.5)`,s&&!o&&(a.globalAlpha=.6+.4*Math.sin(v*4)),a.stroke(),a.globalAlpha=1,e.tier===`major`&&(k(t,n,r*.55,Math.PI/6),a.strokeStyle=o?`rgba(255,255,255,.8)`:i+`66`,a.lineWidth=1.2*p,a.stroke()),e.id===`core`){a.save(),a.translate(t,n),a.rotate(-v*.4),a.strokeStyle=`rgba(255,255,255,.6)`,a.lineWidth=1.5*p;for(let e=0;e<3;e++)a.rotate(Math.PI*2/3),a.beginPath(),a.arc(0,0,r*1.35,0,1.4),a.stroke();a.restore(),a.fillStyle=`#1a1440`,a.font=`700 ${22*p}px serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`塔`,t,n+1)}if((c||l)&&(a.strokeStyle=i,a.lineWidth=1.5*p,a.beginPath(),a.arc(t,n,r*1.6+Math.sin(v*6)*2,0,7),a.stroke()),p>.55&&e.id!==`core`){a.font=`${e.tier===`minor`?500:700} ${(e.tier===`minor`?11:13)*Math.max(.8,p)}px "Hiragino Sans",sans-serif`,a.textAlign=`center`,a.textBaseline=`top`;let i=a.measureText(e.name).width,c=(e.tier===`minor`?11:13)*Math.max(.8,p);a.fillStyle=`rgba(6,5,16,.7)`,a.fillRect(t-i/2-5,n+r+4*p,i+10,c+5),a.fillStyle=o?`#fff`:s?`#c8cbe8`:`#5a5f80`,a.fillText(e.name,t,n+r+6*p)}}for(let e=w.length-1;e>=0;e--){let n=w[e];if(n.t+=t,n.k===`flow`&&n.a){let t=Math.min(1,n.t/.38),[r,i]=E(n.a.x,n.a.y),[o,s]=E(n.b.x,n.b.y),c=r+(o-r)*t,l=i+(s-i)*t,u=a.createRadialGradient(c,l,0,c,l,26*p);u.addColorStop(0,`#fff`),u.addColorStop(.3,n.col),u.addColorStop(1,n.col+`00`),a.fillStyle=u,a.beginPath(),a.arc(c,l,26*p,0,7),a.fill(),t>=1&&w.splice(e,1)}else{let t=n.t/.9,[r,i]=E(n.b.x,n.b.y);for(let e of[0,.15,.3]){let o=Math.max(0,t-e);o<=0||o>1||(a.strokeStyle=n.col,a.globalAlpha=1-o,a.lineWidth=4*(1-o)*p+1,a.beginPath(),a.arc(r,i,(20+o*160)*p,0,7),a.stroke())}a.globalAlpha=Math.max(0,1-t*3),a.fillStyle=`#fff`,a.beginPath(),a.arc(r,i,50*p*(1-t),0,7),a.fill(),a.globalAlpha=1,t>=1&&w.splice(e,1)}}for(let e=T.length-1;e>=0;e--){let n=T[e];if(n.l-=t,n.l<=0){T.splice(e,1);continue}n.x+=n.vx*t,n.y+=n.vy*t,n.vx*=.94,n.vy*=.94;let[r,i]=E(n.x,n.y);a.globalAlpha=Math.min(1,n.l*2),a.fillStyle=n.c,a.fillRect(r-1.5,i-1.5,3,3)}a.globalAlpha=1,requestAnimationFrame(N)}return requestAnimationFrame(N),ae}var o8=`uniform vec3 uCol;uniform float uT,uP,uShape,uArc,uInner;varying vec2 vUv;varying vec3 vW;${u4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float edge;float prog;
 if(uShape<0.5){edge=1.0-r;prog=step(r,uP);}
 else if(uShape<1.5){edge=min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y))*2.0;prog=step(vUv.y,uP);}
 else if(uShape<2.5){float a=abs(atan(d.x,d.y));if(a>uArc*0.5||r>1.0)discard;edge=min(1.0-r,(uArc*0.5-a)*r*1.5);prog=step(r,uP);}
 else{if(r<uInner||r>1.0)discard;edge=min(1.0-r,r-uInner)*3.0;prog=step(r,uInner+(1.0-uInner)*uP);}
 if(edge<0.0)discard;float rim=smoothstep(0.08,0.0,edge);float st=step(0.55,fract((vW.x+vW.z)*1.3-uT*1.8));float fl=smoothstep(0.82,1.0,uP);
 vec3 c=mix(uCol,vec3(1.0),rim*0.45+fl*0.5);float a2=(0.07+0.1*st+0.9*rim)*0.9+prog*(0.26+0.22*fbm(vW.xz*1.5+uT));gl_FragColor=vec4(c*(1.0+rim),clamp(a2*(0.8+0.2*sin(uT*14.0)*fl),0.0,1.0));}`,s8={burn:`火傷`,poison:`毒`,bleed:`出血`,slow:`鈍足`,root:`拘束`,shock:`感電`,curse:`呪い`,silence:`封印`,freeze:`凍結`},c8=class e{W;a;hp;max;shield=0;state=`spawn`;t=0;x;z;vx=0;vz=0;fx=-1;fz=0;hb;hbBg;boss;flyY=0;cds=new Map;gcd=.8;mv=null;teles=[];tx=0;tz=0;ang=0;phase=0;slowT=0;rootT=0;atkMul;spdMul=1;leapFrom=[0,0];leapT=0;summoned=0;parentSummon=null;lastHitT=0;hx0=NaN;hz0=NaN;stunRes=0;d;constructor(e,t,n,r,i){this.W=e,this.d=t,this.x=n,this.z=r,this.boss=!!t.boss||t.ai===`boss`;let a=e=>1+.06*(e-1)+4e-4*(e-1)**2,o=e.endless?a(e.endless*1.4)/a(t.floor||1):1,s=e.endless?(5+.55*e.endless*1.4)/(5+.55*(t.floor||1)):1;this.max=this.hp=Math.round(t.hp*o),this.atkMul=(t.atk||8)/8*s;let c=i||(t.sheet===`@hero`?v2.sheets.hero:t.sheet===`@exhero`?v2.sheets.exhero||v2.sheets.hero:v2.sheets[t.sheet])||v2.sheets.slime,l=c.rects?l8(c,t.sheet===`@exhero`?`exhero`:`sword`):void 0;this.a=new S2(c,e.R.scene,t.scale||.82,l),this.a.play(`idle`),this.a.mat.uniforms.uEmerge.value=0,t.hue!==void 0&&(t.hue||t.sat!==1||t.bri!==1)&&this.a.mat.uniforms.uHue.value.set((t.hueMode,t.hue/360),t.sat??1,t.bri??1,t.hueMode===`abs`?2:1),t.sheet===`@hero`&&this.a.mat.uniforms.uHue.value.set(.78,.5,.55,2),t.id===`dummy`&&(this.state=`chase`,this.a.mat.uniforms.uEmerge.value=1);let u=Math.max(.8,t.r*1.8),d=e=>new H({color:e,depthTest:!1,transparent:!0});this.hbBg=new U(new K(u+.06,.12),d(656912)),this.hb=new U(new K(u,.07),d(t.tier>=2?0xffb040:0xff5d73)),this.hb.geometry.translate(u/2,0,0),this.hb.position.set(-u/2,0,.001),this.hbBg.add(this.hb),this.hbBg.renderOrder=12,this.hb.renderOrder=13,this.hbBg.visible=!1,this.boss||e.R.scene.add(this.hbBg);for(let e of t.moves||[])this.cds.set(e.id,(e.cd||3)*(.3+Math.random()*.5));this.boss&&t.orn&&this.ornament(t.orn),t.id!==`dummy`&&(e.fx.mist(n,r,Math.max(.7,t.r*1.3)*(this.boss?1.6:1)),Y.play(`spawn`))}orn=null;ornUp=null;ornament(e){let t=new aa,n=new V(this.col),r=new H({color:n,transparent:!0,opacity:.8,blending:2,depthWrite:!1}),i=this.a.sheet.ch*(this.d.scale||.82)/24*.62,a=[];if(e===`halo`){let e=new U(new fp(.5,.05,6,28),r);e.rotation.x=Math.PI/2-.3,e.position.y=i+.5,t.add(e),a.push(e)}if(e===`crown`)for(let e=0;e<5;e++){let n=new U(new Su(.08,.35,4),r),o=e/5*Math.PI*2;n.position.set(Math.cos(o)*.32,i+.45,Math.sin(o)*.32),t.add(n),a.push(n)}if(e===`wings`)for(let e of[-1,1]){let r=new U(new K(1.6,1.1),new H({color:n,transparent:!0,opacity:.35,blending:2,depthWrite:!1,side:2}));r.geometry.translate(e*.8,0,0),r.position.set(0,i*.7,-.2),r.userData.s=e,t.add(r),a.push(r)}if(e===`runes`||e===`rings`){let n=new U(new cp(1.1,1.25,40),r);if(n.rotation.x=-Math.PI/2,n.position.y=e===`runes`?.05:i*.5,t.add(n),a.push(n),e===`rings`){let e=n.clone();e.rotation.x=0,t.add(e),a.push(e)}}if(e===`shards`)for(let e=0;e<6;e++){let e=new U(new sp(.12),r);t.add(e),a.push(e)}this.W.R.scene.add(t),this.orn=t,this.ornUp=r=>{t.position.set(this.x,this.h,this.z),a.forEach((t,n)=>{if(e===`shards`){let e=r*1.5+n;t.position.set(Math.cos(e)*1.1,i*.6+Math.sin(r*2+n)*.3,Math.sin(e)*.7),t.rotation.y=r*3}else e===`wings`?t.rotation.y=t.userData.s*(.3+Math.sin(r*4)*.25):e===`runes`||e===`rings`?t.rotation.z=r*(n?-.8:.6):e===`halo`?t.rotation.z=r:e===`crown`&&(t.position.y=i+.45+Math.sin(r*3+n)*.03)}),(e===`motes`||e===`flames`)&&Math.random()<.6&&this.W.fx.p.emit({x:this.x+(Math.random()-.5)*1.6,y:this.h+Math.random()*i,z:this.z+(Math.random()-.5),vy:e===`flames`?2:.6,c:n,s:e===`flames`?.3:.15,life:.8})}}get h(){return this.state===`leap`?Math.sin(Math.min(1,this.leapT)*Math.PI)*3.2:this.d.fly?.9+Math.sin(this.W.time*3+this.x)*.15:0}get col(){return this.d.col||0xffa060}update(e){if(this.d.id===`dummy`){isNaN(this.hx0)&&(this.hx0=this.x,this.hz0=this.z),this.x=this.hx0,this.z=this.hz0,this.vx=this.vz=0,this.state=`chase`,this.hp=99999,this.a.update(e),this.a.cur===`hit`&&this.a.done&&this.a.play(`idle`),this.a.place(this.x,0,this.z,!1);let t=this.a.mat.uniforms.uFlash;t.value>0&&(t.value=Math.max(0,t.value-e*6));return}let t=this.W,n=t.hero;this.t+=e,this.gcd-=e,this.slowT-=e,this.rootT-=e;for(let[t,n]of this.cds)this.cds.set(t,n-e);let r=n.x-this.x,i=n.z-this.z,a=Math.hypot(r,i)||1,o=this.d.spd*this.spdMul*(this.slowT>0?.5:1)*(this.rootT>0?0:1);for(let e of this.teles)e.mat.uniforms.uT.value=t.time;if(this.state===`rest`)this.vx=this.vz=0,this.a.play(`sit`),this.a.mat.uniforms.uEmerge.value=1;else if(this.state===`spawn`){let e=Math.min(1,this.t/1.1);this.a.mat.uniforms.uEmerge.value=Math.max(0,(e-.25)/.75),e>=1&&(this.state=`chase`,this.t=0,this.gcd=.3+Math.random()*.6)}else if(this.state===`chase`){this.fx=r/a,this.fz=i/a;let e=this.d.ai,n=t.memory,s=e===`ranged`?6:e===`static`?99:(this.d.stop||1.4)+this.d.r;n.far>n.near*1.5&&e!==`ranged`&&(s*=.8),n.near>n.far*1.5&&e===`ranged`&&(s*=1.25);let c=0,l=0;if(e!==`static`&&(a>s?(c=this.fx,l=this.fz):e===`ranged`&&a<s*.6&&(c=-this.fx,l=-this.fz)),e===`flyer`||this.d.fly){let e=Math.sin(this.t*3+this.x)*.9;c+=-this.fz*e,l+=this.fx*e}if(t.formMode&&!this.boss&&a>3){let e=this.W.enemies.indexOf(this)%2?1:-1;c+=-this.fz*e*.45,l+=this.fx*e*.45}for(let e of t.enemies)if(e!==this&&e.d.id!==`dummy`){let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n);r<(this.d.r+e.d.r)*1.2&&r>.01&&(c+=t/r*.8,l+=n/r*.8)}let u=Math.hypot(c,l);if(u>1&&(c/=u,l/=u),this.vx=c*o,this.vz=l*o,this.a.play(u>.1?`walk`:`idle`),this.gcd<=0){let e=this.pick(a);e&&this.startMove(e)}}else if(this.state===`wind`){this.vx=this.vz=0;let e=this.mv,n=e.wind*(t.memory.dodgeRate>.55?1.2:1)*(this.phase>=2?.85:1),a=Math.min(1,this.t/n);for(let e of this.teles)e.mat.uniforms.uP.value=Math.min(1,Math.max(0,(this.t-e.delay)/Math.max(.05,n-e.delay)));((e.kind||`melee`)===`melee`||e.kind===`beam`||e.kind===`shot`||e.kind===`wind`)&&a<(t.memory.dodgeRate>.55?.8:.6)&&(this.ang=Math.atan2(i,r),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang),this.layoutTeles()),this.boss&&Math.random()<.5&&t.fx.p.emit({x:this.x+(Math.random()-.5)*2,y:.2+Math.random()*2,z:this.z+(Math.random()-.5),vy:1.5,c:new V(e.col||this.col),s:.25,life:.5}),this.t>=n&&this.release()}else if(this.state===`act`){let e=this.mv;if(e.dash){let n=Math.max(0,1-this.t/e.dash),r=e.dspd||14;this.vx=this.fx*r*n,this.vz=this.fz*r*n,t.ghost(this.a,e.col||this.col),this.t<e.dash?this.meleeCheck(e):this.vx=this.vz=0}else this.vx=this.vz=0;this.t>Math.max(.3,e.dash||0)&&(this.state=`rec`,this.t=0,this.a.play(`rec`,!1,!0))}else if(this.state===`leap`){let e=this.mv,t=e.flight||.6;this.leapT=this.t/t;let n=Math.min(1,this.leapT);this.x=this.leapFrom[0]+(this.tx-this.leapFrom[0])*n,this.z=this.leapFrom[1]+(this.tz-this.leapFrom[1])*n,this.vx=this.vz=0,this.leapT>=1&&(this.state=`rec`,this.t=0,this.land(e))}else if(this.state===`rec`)this.vx*=.8,this.vz*=.8,this.t>(this.mv?.rec??.5)&&(this.state=`chase`,this.t=0,this.gcd=(this.boss?.4:.7)+Math.random()*.5);else if(this.state===`stun`)this.vx*=.82,this.vz*=.82,this.t>.22&&(this.state=`chase`,this.t=0);else if(this.state===`dying`&&this.boss){this.bossFall(e);return}else if(this.state===`dying`){let e=Math.min(1,this.t/(this.boss?1.4:.65));this.a.mat.uniforms.uDissolve.value=e,this.a.mat.uniforms.uFlash.value=Math.max(0,.9-e*2),this.boss&&Math.random()<.5&&t.fx.sparks(this.x+(Math.random()-.5)*2,1+Math.random()*2,this.z,this.col,4,5),e>=1&&(this.dispose(),t.enemies.splice(t.enemies.indexOf(this),1))}if(this.state!==`dying`&&this.state!==`spawn`&&this.state!==`leap`){let n=this.x+this.vx*e,r=this.z+this.vz*e;[this.x,this.z]=t.collide(this.x,this.z,n,r,this.d.r*.8)}this.a.update(e),this.a.place(this.x,this.h,this.z,this.fx<0),this.ornUp&&this.state!==`dying`&&this.ornUp(t.time),this.a.mat.uniforms.uFlash.value>0&&this.state!==`dying`&&(this.a.mat.uniforms.uFlash.value=Math.max(0,this.a.mat.uniforms.uFlash.value-e*5)),this.boss||(this.hbBg.visible=this.hp<this.max&&this.state!==`dying`,this.hbBg.position.set(this.x,this.h+this.a.sheet.ch*(this.d.scale||.82)/24*.62+.3,this.z),this.hbBg.quaternion.copy(t.R.cam.quaternion),this.hb.scale.x=Math.max(.001,this.hp/this.max))}pick(e){let t=this.W.memory,n=(this.d.moves||[]).filter(t=>(this.cds.get(t.id)??0)<=0&&e<=(t.range||3)*1.05&&e>=(t.min||0));if(!n.length)return null;let r=null,i=-1;for(let e of n){let n=e.kind||`melee`,a=1+Math.random();t.dodgeRate>.5&&[`aoe`,`strikeRing`,`spikeLine`,`barrage`,`sweepWall`].includes(n)&&(a+=1.2),t.far>t.near*1.5&&[`blink`,`leap`,`shot`,`beam`].includes(n)&&(a+=1.2),t.near>t.far*1.5&&[`wind`,`aoe`,`melee`].includes(n)&&(a+=.8),n===`summon`&&this.summoned>=(e.max||3)&&(a=-1),n===`buff`&&this.hp>this.max*.8&&e.buff!==`shield`&&(a*=.3),a>i&&(i=a,r=e)}return r}tele(e,t,n,r=0,i=1,a=.6,o){let s=new xp({uniforms:{uT:{value:0},uP:{value:0},uShape:{value:e},uArc:{value:i},uInner:{value:a},uCol:{value:new V(o??this.mv?.tcol??this.mv?.col??this.col).lerp(new V(1,.25,.2),.45)}},vertexShader:d4,fragmentShader:o8,transparent:!0,depthWrite:!1}),c=new U(new K(1,1),s);c.rotation.x=-Math.PI/2,c.scale.set(t,n,1),c.renderOrder=4,this.W.R.scene.add(c);let l={m:c,mat:s,x:0,z:0,shape:e,w:t,h:n,ang:0,r:0,delay:r};return this.teles.push(l),l}placeTele(e,t,n,r=0){e.x=t,e.z=n,e.ang=r,e.m.position.set(t,.05,n),e.m.rotation.set(-Math.PI/2,0,-r-Math.PI/2)}layoutTeles(){let e=this.mv.kind||`melee`;if(e!==`melee`&&e!==`beam`&&e!==`shot`&&e!==`wind`)return;let t=this.teles[0];if(t){if(t.shape===1){let e=t.h;this.placeTele(t,this.x+this.fx*e/2,this.z+this.fz*e/2,this.ang)}else this.placeTele(t,this.x,this.z,this.ang)}}clearTeles(){for(let e of this.teles)e.m.parent?.remove(e.m),e.m.geometry.dispose(),e.mat.dispose();this.teles=[]}targetPoint(e){let t=this.W.hero;if(e.at===`self`)return[this.x,this.z];let n=t.x+t.vx*.15,r=t.z+t.vz*.15,i=n-this.x,a=r-this.z,o=Math.hypot(i,a)||1,s=e.range||8;return o>s&&(n=this.x+i/o*s,r=this.z+a/o*s),[n,r]}startMove(e){let t=this.W.hero;this.mv=e,this.state=`wind`,this.t=0,this.a.play(`wind`,!1,!0),this.cds.set(e.id,(e.cd||3)*(this.phase>=1?.82:1)*(this.phase>=2?.85:1)),this.ang=Math.atan2(t.z-this.z,t.x-this.x),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang);let n=e.kind||`melee`,[r,i]=this.targetPoint(e);this.tx=r,this.tz=i;let a=e.shape===`cone`?2:e.shape===`ring`?3:+(e.shape===`rect`);if(n===`melee`)a===1?this.tele(1,e.wid||1.4,e.len||2.5):a===2?this.tele(2,(e.len||3)*2,(e.len||3)*2,0,e.arc||1.6):this.tele(0,(e.rad||1.8)*2,(e.rad||1.8)*2),this.layoutTeles();else if(n===`shot`||n===`beam`)this.tele(1,n===`beam`?e.wid||1.4:Math.max(.4,e.size||.4),e.len||e.range||9),this.layoutTeles();else if(n===`wind`)this.tele(2,(e.len||8)*2,(e.len||8)*2,0,e.arc||1.6),this.layoutTeles();else if(n===`aoe`||n===`place`||n===`zoneSt`||n===`steal`||n===`leap`||n===`blink`||n===`lob`||n===`shrink`||n===`boom`){let o=e.multi||1,s=(e.rad||1.6)*(n===`shrink`?2.2:1);for(let c=0;c<o;c++){let o=c?(Math.random()-.5)*6:0,l=c?(Math.random()-.5)*4:0,u=r+o,d=i+l;n===`blink`&&e.behind&&(u=t.x+t.fx*1.3,d=t.z+t.fz*1.3),n===`boom`&&(u=this.x,d=this.z);let f=this.tele(a===3?3:0,s*2,s*2,c*.06,1,e.inner||.6);this.placeTele(f,u,d)}}else if(n===`strikeRing`){let t=e.n||6,n=e.ring||2.6,a=e.rad||1.2,o=this.tele(0,a*2,a*2);this.placeTele(o,r,i);for(let e=0;e<t;e++){let s=e/t*Math.PI*2;o=this.tele(0,a*2,a*2,.05*e),this.placeTele(o,r+Math.cos(s)*n,i+Math.sin(s)*n)}}else if(n===`spikeLine`||n===`belts`||n===`pillars`){let t=n===`pillars`?6:e.fan||1,r=n===`pillars`?Math.PI/3:e.fanA||.4,i=e.n||7,a=e.step||1.2,o=e.rad||.9;for(let s=0;s<t;s++){let c=n===`pillars`?s*r:this.ang+(s-(t-1)/2)*r;for(let t=1;t<=i;t++){let n=this.tele(0,o*2,o*2,t*(e.gap||.05));this.placeTele(n,this.x+Math.cos(c)*a*t,this.z+Math.sin(c)*a*t)}}}else if(n===`cross`)for(let t=0;t<4;t++){let n=this.ang+t*Math.PI/2+Math.PI/4,r=this.tele(1,e.wid||1.5,e.len||14);this.placeTele(r,this.x+Math.cos(n)*(e.len||14)/2,this.z+Math.sin(n)*(e.len||14)/2,n)}else if(n===`waves`){let t=e.n||4,n=e.rad||8;for(let e=0;e<t;e++){let r=n*(e+1)/t,i=this.tele(3,r*2,r*2,e*.12,1,Math.max(.05,1-n/t/r*.45));this.placeTele(i,this.x,this.z)}}else if(n===`pull`)this.tele(2,(e.len||10)*2,(e.len||10)*2,0,e.arc||2.2,.6,9071359),this.placeTele(this.teles[0],this.x,this.z,this.ang);else if(n===`barrage`){let t=this.tele(3,(e.rad||2.2)*2,(e.rad||2.2)*2,0,1,e.inner||.7);this.placeTele(t,this.x,this.z)}else if(n===`sweepWall`){let t=e.cols||6,n=e.rows||5,r=-this.fz,i=this.fx;for(let a=0;a<n;a++)for(let n=0;n<t;n++){let o=this.tele(0,1.9,1.9,a*(e.gap||.2)),s=(n-(t-1)/2)*1.8;this.placeTele(o,this.x+this.fx*(2+a*1.8)+r*s,this.z+this.fz*(2+a*1.8)+i*s)}}else if(n===`summon`||n===`buff`||n===`fog`||n===`floorfire`){let e=this.tele(3,3.6,3.6,0,1,.75,9099519);this.placeTele(e,this.x,this.z)}else{let e=this.tele(0,3,3);this.placeTele(e,r,i)}e.sig&&(this.W.ui.sigCall?.(this.d.name,e.sig,this.col),this.W.fx.flash(.15)),Y.play(`wind`)}dmgOf(e){return(e.dmg??10)*this.atkMul*(this.phase>=2?1.15:1)}hurtHero(e,t,n,r=1){let i=this.W.hero;if(i.hurt(this.dmgOf(e)*r,t,n,e.st)){if(e.kb){let r=Math.atan2(i.z-n,i.x-t);i.vx+=Math.cos(r)*e.kb,i.vz+=Math.sin(r)*e.kb}return!0}return i.state===`dodge`&&this.W.memory.dodges++,!1}inCircle(e,t,n){let r=this.W.hero;return Math.hypot(r.x-e,r.z-t)<n+.3}meleeCheck(e){if(this.t-this.lastHitT<.3&&this.lastHitT>0)return;let t=this.W.hero,n=t.x-this.x,r=t.z-this.z,i=n*this.fx+r*this.fz,a=Math.abs(-n*this.fz+r*this.fx),o=!1,s=e.shape;if(s===`rect`)o=i>-.4&&i<(e.len||2.5)*(e.dash?.4:1)+.3&&a<(e.wid||1.4)/2+.3;else if(s===`cone`){let t=Math.hypot(n,r),i=Math.abs(Math.atan2(r,n)-this.ang);i>Math.PI&&(i=2*Math.PI-i),o=t<(e.len||3)+.3&&i<(e.arc||1.6)/2+.15}else o=Math.hypot(n,r)<(e.rad||1.8)+.3;o&&(this.lastHitT=this.t,this.hurtHero(e,this.x,this.z))}release(){let t=this.W,n=t.hero,r=this.mv,i=r.kind||`melee`,a=r.col||this.col;this.a.play(`atk`,!1,!0),this.state=`act`,this.t=0,this.lastHitT=0;let o=[...this.teles];this.clearTeles();let s=(e,n,i,o=1,s)=>{t.fx.shock(e,n,i,a),t.fx.sparks(e,.3,n,a,10+i*4,6),this.inCircle(e,n,i)&&this.hurtHero(s?{...r,st:s}:r,e,n,o)};if(i===`melee`)r.dash?Y.play(`swing`):(Y.play(`swing`),t.fx.slash(this.x+this.fx*.5,.6,this.z+this.fz*.5,this.ang,r.shape===`cone`?r.arc||1.6:r.shape===`rect`?.6:Math.PI*2,(r.len||r.rad||2)+.3,a,.9),this.meleeCheck(r));else if(i===`shot`){let e=r.n||1;for(let n=0;n<e;n++){let i=this.ang+(n-(e-1)/2)*(r.spread||.2);t.shoot(this.x+Math.cos(i)*.6,this.z+Math.sin(i)*.6,Math.cos(i),Math.sin(i),r.spd||10,this.dmgOf(r),a,!1,(r.size||.4)*2.2,!1,r.st)}Y.play(`shot`)}else if(i===`beam`){let e=r.len||12,i=r.wid||1.4;t.fx.beam(this.x,this.z,this.ang,e,i,a),t.R.shake=Math.max(t.R.shake,.3);let o=n.x-this.x,s=n.z-this.z,c=o*this.fx+s*this.fz,l=Math.abs(-o*this.fz+s*this.fx);c>0&&c<e&&l<i/2+.3&&this.hurtHero(r,this.x,this.z),Y.play(`shot`)}else if(i===`aoe`||i===`shrink`)o.forEach((e,n)=>setTimeout(()=>{this.state!==`dying`&&(s(e.x,e.z,e.w/2),Y.play(`slam`),t.R.shake=Math.max(t.R.shake,this.boss?.35:.15))},n*70));else if(i===`place`||i===`zoneSt`)for(let e of o)s(e.x,e.z,e.w/2,.6,r.st||r.zt),t.hazard(e.x,e.z,r.hz?.r||e.w/2,r.hz?.life||4,r.hz?.type||r.zt||r.st||`curse`,(r.hz?.dmg||2)*this.atkMul,r.hz?.st||r.st||r.zt);else if(i===`lob`){let e=o[0];e&&t.lob(this.x,this.z,e.x,e.z,r.flight||.55,a,()=>{s(e.x,e.z,e.w/2),r.hz&&t.hazard(e.x,e.z,r.hz.r,r.hz.life,r.hz.type,r.hz.dmg*this.atkMul,r.hz.st)}),Y.play(`shot`)}else if(i===`strikeRing`||i===`spikeLine`||i===`belts`||i===`pillars`||i===`sweepWall`)o.forEach(e=>setTimeout(()=>{this.state!==`dying`&&(t.fx.pillarHit(e.x,e.z,e.w/2,a),this.inCircle(e.x,e.z,e.w/2)&&this.hurtHero(r,e.x,e.z),r.hz&&t.hazard(e.x,e.z,r.hz.r,r.hz.life,r.hz.type,r.hz.dmg*this.atkMul,r.hz.st))},e.delay*1e3)),Y.play(`slam`),t.R.shake=Math.max(t.R.shake,.2);else if(i===`cross`){for(let e of o){t.fx.beam(this.x,this.z,e.ang,r.len||14,r.wid||1.5,a);let i=n.x-this.x,o=n.z-this.z,s=Math.cos(e.ang),c=Math.sin(e.ang),l=i*s+o*c,u=Math.abs(-i*c+o*s);l>0&&l<(r.len||14)&&u<(r.wid||1.5)/2+.3&&this.hurtHero(r,this.x,this.z)}t.R.shake=.4,Y.play(`shot`)}else if(i===`waves`)o.forEach((e,i)=>setTimeout(()=>{if(this.state===`dying`)return;t.fx.shock(this.x,this.z,e.w/2,a);let i=Math.hypot(n.x-this.x,n.z-this.z);Math.abs(i-e.w/2)<1.1&&this.hurtHero(r,this.x,this.z),t.R.shake=Math.max(t.R.shake,.3),Y.play(`slam`)},e.delay*1e3+i*120));else if(i===`pull`){let e=r.len||10,i=n.x-this.x,a=n.z-this.z,o=Math.hypot(i,a),s=Math.abs(Math.atan2(a,i)-this.ang);s>Math.PI&&(s=2*Math.PI-s);for(let n=0;n<30;n++){let n=this.ang+(Math.random()-.5)*(r.arc||2.2),i=Math.random()*e;t.fx.p.emit({x:this.x+Math.cos(n)*i,y:.6,z:this.z+Math.sin(n)*i,vx:-Math.cos(n)*8,vz:-Math.sin(n)*8,c:new V(0xb08aff),s:.2,life:.4})}o<e&&s<(r.arc||2.2)/2&&(n.vx-=i/o*10,n.vz-=a/o*10,this.hurtHero(r,this.x,this.z,.5))}else if(i===`barrage`){let e=r.n||16,n=r.waves||2;for(let i=0;i<n;i++)setTimeout(()=>{if(this.state!==`dying`){for(let n=0;n<e;n++){let o=n/e*Math.PI*2+i*(r.pat===`spiral`?.35:.18);t.shoot(this.x,this.z,Math.cos(o),Math.sin(o),7.5,this.dmgOf(r),a,!1,.9)}Y.play(`shot`)}},i*260)}else if(i===`blink`){let e=o[0];t.fx.mist(this.x,this.z,1),e&&([this.x,this.z]=t.collide(this.x,this.z,e.x,e.z,this.d.r*.8)),t.fx.mist(this.x,this.z,1),this.ang=Math.atan2(n.z-this.z,n.x-this.x),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang),t.fx.slash(this.x,.6,this.z,this.ang,Math.PI*1.2,(r.rad||1.4)+.5,a,1),this.inCircle(this.x,this.z,(r.rad||1.4)+.3)&&this.hurtHero(r,this.x,this.z),Y.play(`swing`)}else if(i===`leap`){let e=o[0];this.leapFrom=[this.x,this.z],this.tx=e?e.x:n.x,this.tz=e?e.z:n.z,this.state=`leap`,this.t=0,this.leapT=0;let t=this.tele(0,(r.rad||3)*2,(r.rad||3)*2);this.placeTele(t,this.tx,this.tz),t.mat.uniforms.uP.value=1,Y.play(`dodge`)}else if(i===`wind`){let e=r.len||10;t.fx.slash(this.x,.8,this.z,this.ang,r.arc||1.6,e,0xdffaff,.6);let i=n.x-this.x,a=n.z-this.z,o=Math.hypot(i,a),s=Math.abs(Math.atan2(a,i)-this.ang);s>Math.PI&&(s=2*Math.PI-s),o<e&&s<(r.arc||1.6)/2&&(n.vx+=i/o*(r.push||8),n.vz+=a/o*(r.push||8),this.hurtHero(r,this.x,this.z,.5))}else if(i===`summon`){let n=r.n||2;for(let i=0;i<n&&this.summoned<(r.max||3);i++){let n=t.summonDef(r.type||`slime`);if(!n)break;let i=Math.random()*6.28,a=new e(t,n,this.x+Math.cos(i)*2,this.z+Math.sin(i)*2);a.parentSummon=this,this.summoned++,t.enemies.push(a)}}else if(i===`buff`||i===`fog`){if(r.buff===`shield`)for(let e of t.enemies)Math.hypot(e.x-this.x,e.z-this.z)<(r.rad||8)&&(e.shield=(r.amt||30)*this.atkMul,t.fx.pillar(e.x,e.z,9099519));else this.hp=Math.min(this.max,this.hp+this.max*.15),this.spdMul=1.25,t.fx.pillar(this.x,this.z,10158e3)}else if(i===`floorfire`)for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.hazard(this.x+Math.cos(n)*2.6,this.z+Math.sin(n)*2.6,1.2,5,`fire`,3*this.atkMul,`burn`)}else if(i===`steal`){let e=o[0];e&&this.inCircle(e.x,e.z,e.w/2)&&(this.hp=Math.min(this.max,this.hp+this.max*.06)),e&&s(e.x,e.z,e.w/2)}else if(i===`boom`)s(this.x,this.z,r.rad||1.8),t.R.shake=.3,this.hp=0,this.die();else{let e=o[0];e&&s(e.x,e.z,e.w/2)}}land(e){let t=this.W;this.clearTeles(),t.fx.shock(this.x,this.z,e.rad||3,e.col||this.col),t.fx.sparks(this.x,.3,this.z,e.col||this.col,24,8),t.R.shake=Math.max(t.R.shake,.45),Y.play(`slam`),this.inCircle(this.x,this.z,e.rad||3)&&this.hurtHero(e,this.x,this.z)}hit(e,t,n,r){if(this.state!==`dying`&&this.state!==`spawn`&&this.state!==`rest`){if(this.shield>0){let t=Math.min(this.shield,e);if(this.shield-=t,e-=t,this.W.fx.sparks(this.x,1.2,this.z,9099519,6,4),e<=0)return}if(this.hp-=e,this.a.mat.uniforms.uFlash.value=1,this.a.mat.uniforms.uFlashCol.value.set(0xffffff),this.W.fx.dmg(this.x,this.h+1.6,this.z,e,t?`crit`:``),this.d.id===`dummy`)this.hp=99999,this.a.play(`hit`,!1,!0),this.a.mat.uniforms.uFlash.value=.7;else if(this.hp<=0)this.die();else if(this.boss){let e=this.hp/this.max,t=e<.33?2:+(e<.66);t>this.phase&&(this.phase=t,this.spdMul=1+t*.12,this.W.fx.flash(.5),this.W.fx.pillar(this.x,this.z,this.col),this.W.R.shake=.5,this.W.ui.toast(t===1?`${this.d.name}の動きが変わった！`:`${this.d.name}が本気になった！`),Y.play(`bossdown`))}else if(this.state!==`act`&&this.state!==`leap`&&(this.d.kbRes||0)<.9){if(this.state===`wind`&&this.d.tier>=2&&Math.random()<.6)return;this.clearTeles(),this.state=`stun`,this.t=0,this.a.play(`stun`,!1,!0);let e=5*(1-(this.d.kbRes||0));this.vx=n*e,this.vz=r*e}}}die(){let e=this.W;this.state!==`dying`&&(this.clearTeles(),this.state=`dying`,this.t=0,this.a.mat.uniforms.uEdgeCol.value.set(this.col),e.fx.kill(this.x,this.h,this.z,this.col,this.boss||this.d.tier>=2),this.hbBg.visible=!1,Y.play(this.boss?`bossdown`:`kill`),this.parentSummon&&this.parentSummon.summoned--,e.onKill(this))}fallDir=1;quiet=!1;bossFall(e){let t=this.W,n=this.t,r=this.a.mesh,i=this.a.mat.uniforms,a=this.quiet;this.a.update(e*.3);let o=a?1.2:.7,s=a?2.6:1.45,c=a?4.2:2.5,l=a?6:3.6,u=0;n<o&&(u=a?0:Math.sin(n*60)*.08*(1-n/o),i.uFlash.value=a?.2:Math.sin(n*22)>0?.7:.1,i.uFlashCol.value.set(a?0xfff2d0:0xffffff),!a&&Math.random()<.5&&t.fx.sparks(this.x+(Math.random()-.5)*1.5,this.h+1+Math.random()*2,this.z,this.col,4,6));let d=Math.min(1,Math.max(0,(n-o)/(s-o))),f=a?d*d*(3-2*d):d*d*d;r.rotation.z=-this.fallDir*f*(a?.35:1.45),this.a.scale;let p=a?f*.25:0;if(this.a.place(this.x+u,this.h-p,this.z,this.fx<0),this.a.mesh.scale.y=1-(a?f*.25:0),n>=s&&!this._landed&&(this._landed=!0,!a)){t.fx.shock(this.x+this.fallDir*-1.5,this.z,4,0xc8b8a0);for(let e=0;e<40;e++){let e=Math.random()*6.28;t.fx.p.emit({x:this.x+Math.cos(e)*2,y:.3,z:this.z+Math.sin(e)*1.4,vx:Math.cos(e)*5,vy:1+Math.random()*2.5,vz:Math.sin(e)*4,c:new V(0x9a8a72),s:.6,s1:.1,life:1.1,drag:1.6})}t.R.shake=.8,t.fx.hitstop=.12,Y.play(`fall`)}if(n>s&&n<c&&(i.uFlash.value=a?.1:.12+.1*Math.sin(n*6)),n>=c){let e=Math.min(1,(n-c)/(l-c));i.uDissolve.value=e,i.uEdgeCol.value.set(a?0xfff2c8:this.col),Math.random()<.8&&t.fx.p.emit({x:this.x+(Math.random()-.5)*2.4,y:this.h+.4+Math.random()*1.6,z:this.z+(Math.random()-.5)*.8,vy:1.4+Math.random()*2,c:new V(a?0xfff2c8:this.col).lerp(new V(1,1,1),.5),s:.4,s1:.05,life:1.4,drag:.4}),e>=1&&(this.dispose(),t.enemies.splice(t.enemies.indexOf(this),1))}}dispose(){this.a.dispose(),this.clearTeles(),this.orn&&=(this.orn.parent?.remove(this.orn),null),this.hbBg.parent?.remove(this.hbBg)}};function l8(e,t){let n=e.layout,r={},i=e=>(n[t+`|`+e]||n[`sword|`+e]||[0]).map(e=>[e,100]);return r.idle=i(`idle_s`),r.walk=i(`walk_s`).map(([e])=>[e,80]),r.wind=i((t===`exhero`?`exhero`:`sword`)+`_3_s`).slice(0,2).map(([e])=>[e,9e3]),r.atk=i((t===`exhero`?`exhero`:`sword`)+`_0_s`).slice(1,3),r.rec=i((t===`exhero`?`exhero`:`sword`)+`_0_s`).slice(3),r.stun=i(`idle_s`).slice(0,1),r.hit=r.stun,n[t+`|sit_f`]&&(r.sit=n[t+`|sit_f`].map(e=>[e,700])),r}function u8(){let e={};for(let t of o.d.nodes){let n=pb.find(e=>e.id===t);if(n)for(let t in n.eff)e[t]=(e[t]||0)+n.eff[t]}return{atk:1+(e.atk||0),crit:.05+(e.crit||0),critd:1.5+(e.critd||0),hp:100+(e.hp||0),def:Math.min(.6,e.def||0),spd:1+(e.spd||0),dodge:1-(e.dodge||0),iframe:1+(e.iframe||0),chg:1+(e.chg||0),chgspd:1+(e.chgspd||0),area:1+(e.area||0),sp:1+(e.sp||0),norm:1+(e.norm||0),aspd:1+(e.aspd||0),lunge:1+(e.lunge||0),fin:1+(e.fin||0),regen:e.regen||0,guts:e.guts||0,after:e.after||0,dodge2:e.dodge2||0,luck:e.luck||0,dodgeLuck:e.dodgeLuck||0,pet:1+(e.pet||0)}}var d8={burn:0xff7a3a,poison:0x9aff5a,bleed:0xff3a5a,shock:0xfff06a,ice:0xa8e8ff,slow:9095423,curse:0xb06aff,root:9101178,stun:0xffffff},f8={brush:[1052696,5929727],fan:[0xffc8e8,0xc8fff0],scythe:[9071359,2759242],tome:[0xf8f0d8,0xffe27a],harp:[0xffc8f0,0xfff0a0],umbrella:[0xff9ac8,9095423],hero:[0xfff2a8,0xffffff]},p8=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,.8)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new _u(e)})(),m8=class{W;cds=[0,0,0,0];cdMax=[1,1,1,1];gauge=0;objs=[];sps=[];hits6=0;buffs=[];ougiT=0;allyMul=1;allyT=0;constructor(e){this.W=e}get H(){return this.W.hero}wid(){return this.H.w.id}load(){return c.load_(this.wid())}reset(){this.cds=[0,0,0,0],this.clear(),this.buffs=[]}clear(){for(let e of this.objs)e.kill?.();this.objs=[];for(let e of this.sps)this.rm(e.m);this.sps=[]}rm(e){e.parent?.remove(e),e.geometry?.dispose?.()}buf(e){let t=e===`crit`||e===`df`?0:1;for(let n of this.buffs)n.k===e&&(t=e===`crit`||e===`df`?t+n.v:t*n.v);return t}base(){let e=this.H;return 12*e.st.atk*this.buf(`atk`)*(e.buffT>0?1+e.buffAtk:1)}col(){return this.H.col}tryCast(e){let t=this.H,n=this.load().sk[e];if(!n||this.cds[e]>0||t.state===`dead`||t.sts.silence||this.ougiT>0)return!1;let r=c.skill(this.wid(),n);if(!r)return!1;let i=r.cd*t.st.cdr;return this.cds[e]=this.cdMax[e]=i,t.skillPose(),Y.play(`skill`),this.W.ui.skillName?.(r.n.n,this.col()),this.run(r.t,{src:`skill`}),this.trigger(`skill`),this.W.stat(`skill`,1),this.gauge=Math.min(100,this.gauge+4),!0}canOugi(){return this.gauge>=100&&!!this.load().ou&&this.ougiT<=0}trigger(e,t={}){let n=this.wid();e===`hit`&&(this.hits6++,this.hits6>=6&&(this.hits6=0,this.trigger(`hit6`)));for(let r of c.passives(n))if(r.on===e&&!(r.p!==void 0&&r.p<1&&Math.random()>r.p)&&(r.heal&&this.heal(r.heal),r.st&&t.e&&this.status(t.e,r.st,1),r.t)){if(r.t.m===`cdr`){for(let e=0;e<4;e++)this.cds[e]=Math.max(0,this.cds[e]-(r.t.amt||1));continue}this.run(r.t,{src:`pass`,x:t.x,z:t.z,small:!0})}}heal(e){let t=this.H,n=Math.max(1,Math.round(t.maxHp*e));t.hp=Math.min(t.maxHp,t.hp+n),this.W.fx.dmgText(t.x,2.4,t.z,`+`+n),this.W.fx.p.emit({x:t.x,y:1,z:t.z,vy:2,c:new V(10158e3),s:.5,life:.6})}alive(){return this.W.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`&&e.state!==`rest`)}deal(e,t,n={},r=this.H.x,i=this.H.z){let a=this.H.st,o=Math.random()<a.crit+this.buf(`crit`),s=e.curseT>0?1.2:1,c=Math.max(1,Math.round(this.base()*t*s*(o?a.critd:1)*(.9+Math.random()*.2)*(n.ougi,1))),l=e.x-r,u=e.z-i,d=Math.hypot(l,u)||1;e.hit(c,o,l/d*(n.kb?n.kb/5:1),u/d*(n.kb?n.kb/5:1)),n.ougi||(this.gauge=Math.min(100,this.gauge+(n.small?.6:1.4))),this.W.stat(`dmg`,c),n.stun&&!e.boss?e.rootT=Math.max(e.rootT,n.stun):n.stun&&(e.slowT=Math.max(e.slowT,n.stun)),n.elem&&this.status(e,n.elem,1),this.W.fx.sparks(e.x,e.h+.8,e.z,o?0xffd35a:n.elem&&d8[n.elem]||this.col(),o?12:6,6),o&&(this.W.fx.hitstop=Math.max(this.W.fx.hitstop,.04))}status(e,t,n){let r=e;t===`slow`||t===`ice`?e.slowT=Math.max(e.slowT,2.5*n):t===`root`||t===`freeze`?e.boss?e.slowT=2:e.rootT=Math.max(e.rootT,.9*n):t===`stun`?e.boss||(e.rootT=Math.max(e.rootT,.6)):t===`curse`?r.curseT=5:t===`shock`?(r.dot=r.dot||{},r.dot.shock=1.2,e.boss||(e.rootT=Math.max(e.rootT,.2))):(r.dot=r.dot||{},r.dot[t]=Math.max(r.dot[t]||0,3.5))}aimPt(e=4.5){let t=this.H,n=null,r=1e9;for(let e of this.alive()){let i=e.x-t.x,a=e.z-t.z,o=Math.hypot(i,a),s=o*(1.6-(i*t.fx+a*t.fz)/(o||1));o<14&&s<r&&(r=s,n=e)}return n?{x:n.x,z:n.z,e:n}:{x:t.x+t.fx*e,z:t.z+t.fz*e,e:null}}clampPt(e,t){let n=this.W.room;return[Math.max(n.x0+.6,Math.min(n.x1-.6,e)),Math.max(n.z0+.6,Math.min(n.z1-.6,t))]}run(e,t){if(!e)return;let n=this.H,r=this.W,i=r.fx,a=t.col??(e.elem&&d8[e.elem]||this.col()),o=t.mul??1,s=Math.atan2(n.fz,n.fx),c={stun:e.stun,kb:e.kb,elem:e.elem,small:t.small,ougi:t.ougi},l=t.x??n.x,u=t.z??n.z;if(e.at===`aim`){let e=this.aimPt();l=e.x,u=e.z}else e.at===`ahead`?(l=n.x+n.fx*2.6,u=n.z+n.fz*2.6):e.at===`ctx`&&(l=t.x??n.x,u=t.z??n.z);let d=(e.dmg??1)*o,f=e.m,p=(e,t)=>{e<=0?t():this.objs.push({t:0,life:e,up:e=>{if(e.t>=e.life)return t(),!1}})},m=f8[this.wid()],h=(e,t,n,r=a)=>{let o=new V(r);for(let r=0;r<n;r++){let n=Math.random()*6.28,a=Math.random()*3;i.p.emit({x:e,y:.3+Math.random(),z:t,vx:Math.cos(n)*a,vy:1+Math.random()*3,vz:Math.sin(n)*a,c:m&&Math.random()<.5?new V(m[r%2]):o,s:.3+Math.random()*.25,life:.5+Math.random()*.4,drag:2})}};if(f===`multi`){let t=e.n||1;for(let r=0;r<t;r++)p(r*(e.gap||.08)+(e.delay||0),()=>{let t=s+(e.jit?(Math.random()-.5)*e.jit:0);e.x&&(t+=r%2?.5:-.5);let o=(e.reach||2.5)*n.st.reach,l=e.arc||2.4,u=n.x,f=n.z;i.slash(u,.9,f,e.rev&&r%2?t+Math.PI*0:t,l,o,a,1.2),l>5&&i.shock(u,f,o,a);for(let e of this.alive()){let n=e.x-u,r=e.z-f;if(Math.hypot(n,r)>o+e.d.r)continue;let i=Math.abs(Math.atan2(r,n)-t);i>Math.PI&&(i=2*Math.PI-i),i<l/2+.3&&this.deal(e,d,c)}Y.play(`swing`),h(u+Math.cos(t)*o*.6,f+Math.sin(t)*o*.6,4)})}else if(f===`spin`){let t=e.r||2.4,o=e.life||1,s=e.every||.15,l=0,u=this.ringMesh(t,a);u.position.set(n.x,.5,n.z),r.R.scene.add(u),this.objs.push({t:0,life:o,kill:()=>this.rm(u),up:(e,r)=>{if(u.position.set(n.x,.5,n.z),u.rotation.z+=r*14,u.material.opacity=.85*Math.min(1,(e.life-e.t)*4),l-=r,Math.random()<.8){let e=Math.random()*6.28;i.p.emit({x:n.x+Math.cos(e)*t,y:.6,z:n.z+Math.sin(e)*t,vx:-Math.sin(e)*6,vz:Math.cos(e)*6,c:new V(m?m[0]:a),s:.3,life:.3})}if(l<=0){l=s;for(let e of this.alive())Math.hypot(e.x-n.x,e.z-n.z)<t+e.d.r&&this.deal(e,d,{...c,small:!0});Math.random()<.3&&Y.play(`swing`)}if(e.t>=e.life)return this.rm(u),!1}})}else if(f===`rain`){let t=e.n||8,n=e.dur||1.2,r=e.rad||.9,i=e.r||3;for(let o=0;o<t;o++)p(o*n/t,()=>{let t,n,o=this.alive();if(e.at===`enemies`&&o.length){let e=o[Math.random()*o.length|0];t=e.x+(Math.random()-.5),n=e.z+(Math.random()-.5)}else{let e=Math.random()*6.28,r=Math.sqrt(Math.random())*i;t=l+Math.cos(e)*r,n=u+Math.sin(e)*r}[t,n]=this.clampPt(t,n),this.strike(t,n,r,a,()=>{for(let e of this.alive())Math.hypot(e.x-t,e.z-n)<r+e.d.r&&this.deal(e,d,c,t,n)})})}else if(f===`nova`){let o=(e.r||2.4)*(t.ougi,1),s=e.n||1,f=(t,n)=>{let s=e.rings||1;for(let e=0;e<s;e++)p(e*.14,()=>{let r=o*(s>1?.55+.45*e/(s-1):1);i.shock(t,n,r,a),i.pillarHit(t,n,r*.6,a),h(t,n,8);for(let e of this.alive())Math.hypot(e.x-t,e.z-n)<r+e.d.r&&this.deal(e,d/s*(s>1?1.4:1),c,t,n)});e.heal&&this.heal(e.heal),r.R.shake=Math.max(r.R.shake,Math.min(.5,o*.08)),Y.play(o>3?`slam`:`hit`)};e.guard&&(n.guardT=e.guard,this.aura(a,e.guard));for(let t=0;t<s;t++){let r=l,i=u;if(t>0&&e.at===`aim`){let e=this.aimPt();r=e.x+(Math.random()-.5)*2,i=e.z+(Math.random()-.5)*2}let s=(e.delay||0)+t*.3;s>.05&&this.tele(r,i,o,a,s),p(s,()=>f(e.at||t?r:n.x,e.at||t?i:n.z))}}else if(f===`beam`){let t=e.n||1,r=(e.len||6)*n.st.reach,o=e.w||.8,l=()=>{for(let l=0;l<t;l++){let u=e.ring?s+l*Math.PI*2/t:s+(t>1?(l-(t-1)/2)*(e.spread||.3)/Math.max(1,(t-1)/2):0);i.beam(n.x,n.z,u,r,o,a);let f=Math.cos(u),p=Math.sin(u);for(let e of this.alive()){let t=e.x-n.x,i=e.z-n.z,a=t*f+i*p,s=Math.abs(-t*p+i*f);a>-.3&&a<r+e.d.r&&s<o/2+e.d.r&&this.deal(e,d,c)}}e.heal&&this.heal(e.heal),Y.play(`beam`)};if(e.delay){for(let i=0;i<t;i++)this.teleLine(n.x,n.z,s,r,o,a,e.delay);p(e.delay,l)}else l()}else if(f===`dash`){let t=e.n||1;for(let o=0;o<t;o++)p(o*.26,()=>{let t=o%2?-1:1,s=e.dist||4.5,l=n.x,u=n.z,f=n.x+n.fx*s*t,p=n.z+n.fz*s*t;n.inv=Math.max(n.inv,.32999999999999996),n.dashTo(f,p,.18);let m=new Set;i.beam(l,u,Math.atan2(p-u,f-l),s,e.w||1.2,a),this.objs.push({t:0,life:.22999999999999998,up:t=>{r.ghost(n.a,a);for(let t of this.alive())m.has(t)||Math.hypot(t.x-n.x,t.z-n.z)<(e.w||1.2)/2+t.d.r+.3&&(m.add(t),this.deal(t,d,c));if(t.t>=t.life)return!1}}),Y.play(`dodge`)})}else if(f===`zone`){let t=e.r||3,r=e.life||3,[o,s]=e.at===`aim`?[l,u]:[n.x,n.z],f=this.disc(o,s,t,a),p=0,h=!e.at;this.objs.push({t:0,life:r,kill:()=>this.rm(f),up:(r,o)=>{h&&f.position.set(n.x,.05,n.z);let s=f.position.x,l=f.position.z;if(f.material.uniforms.uT.value=r.t,f.material.uniforms.uA.value=Math.min(1,r.t*4,(r.life-r.t)*3),p-=o,Math.random()<.5){let e=Math.random()*6.28,n=Math.random()*t;i.p.emit({x:s+Math.cos(e)*n,y:.1,z:l+Math.sin(e)*n,vy:1.5,c:new V(m?m[0]:a),s:.3,life:.7})}if(p<=0){p=e.every||.4;for(let n of this.alive())if(Math.hypot(n.x-s,n.z-l)<t+n.d.r&&(this.deal(n,d,{...c,small:!0},s,l),e.kb)){let t=n.x-s,r=n.z-l,i=Math.hypot(t,r)||1;n.vx+=t/i*e.kb,n.vz+=r/i*e.kb}e.heal&&Math.hypot(n.x-s,n.z-l)<t&&this.heal(e.heal)}if(r.t>=r.life)return this.rm(f),!1}})}else if(f===`line`){let t=e.n||5,o=e.step||1,l=n.x,u=n.z,f=s;for(let n=0;n<t;n++)p(n*.06,()=>{let[t,s]=this.clampPt(l+Math.cos(f)*o*(n+1),u+Math.sin(f)*o*(n+1)),p=e.r||1;i.pillarHit(t,s,p,a),this.spike(t,s,p,a);for(let e of this.alive())Math.hypot(e.x-t,e.z-s)<p+e.d.r&&this.deal(e,d,c,t,s);e.linger&&r.hazardFriendly?.(t,s,p,e.linger,a),n%2==0&&Y.play(`hit`)})}else if(f===`vortex`){let t=e.r||3,n=e.life||1.4,s=l,f=u,p=this.disc(s,f,t,a,!0),m=0;this.objs.push({t:0,life:n,kill:()=>this.rm(p),up:(n,l)=>{p.material.uniforms.uT.value=n.t*3,p.material.uniforms.uA.value=Math.min(1,n.t*4);for(let e of this.alive()){let n=s-e.x,r=f-e.z,i=Math.hypot(n,r);i<t*1.6&&i>.3&&!e.boss&&(e.x+=n/i*l*4,e.z+=r/i*l*4)}for(let e=0;e<2;e++){let e=Math.random()*6.28;i.p.emit({x:s+Math.cos(e)*t,y:.4,z:f+Math.sin(e)*t,vx:-Math.cos(e)*4-Math.sin(e)*4,vz:-Math.sin(e)*4+Math.cos(e)*4,c:new V(a),s:.3,life:.5})}if((m-=l)<=0){m=.25;for(let e of this.alive())Math.hypot(e.x-s,e.z-f)<t+e.d.r&&this.deal(e,d,{...c,small:!0},s,f)}if(n.t>=n.life){this.rm(p),i.shock(s,f,t*1.2,a),i.sparks(s,.8,f,a,30,9),r.R.shake=.35,Y.play(`slam`);for(let n of this.alive())Math.hypot(n.x-s,n.z-f)<t*1.2+n.d.r&&this.deal(n,(e.burst||1.5)*o,{...c,kb:10},s,f);return!1}}})}else if(f===`proj`){let r=e.n||1;for(let i=0;i<r;i++){let o=e.ring?s+i*Math.PI*2/r:s+(r>1?(i-(r-1)/2)*(e.spread||.3)/((r-1)/2):0);this.shot(t.x!==void 0&&e.at===`ctx`?t.x:n.x,t.z!==void 0&&e.at===`ctx`?t.z:n.z,o,e,d,a)}Y.play(`shoot`)}else if(f===`orbit`){let t=e.n||2,o=e.r||2,s=e.life||5,l=[];for(let n=0;n<t;n++){let t=this.orb(a,(e.size||.7)*1.1);r.R.scene.add(t),l.push(t)}let u=new Map;this.objs.push({t:0,life:s,kill:()=>l.forEach(e=>this.rm(e)),up:(r,s)=>{if(l.forEach((s,l)=>{let f=r.t*3.2+l*Math.PI*2/t,p=n.x+Math.cos(f)*o,h=n.z+Math.sin(f)*o;s.position.set(p,1,h),Math.random()<.5&&i.p.emit({x:p,y:1,z:h,c:new V(m?m[l%2]:a),s:.3,life:.3});for(let t of this.alive())(u.get(t)||0)>r.t||Math.hypot(t.x-p,t.z-h)<t.d.r+.5*(e.size||1)&&(u.set(t,r.t+.4),this.deal(t,d,{...c,small:!0},p,h))}),r.t>=r.life)return l.forEach(e=>this.rm(e)),!1}})}else if(f===`trap`){let t=e.n||3;for(let o=0;o<t;o++){let s=o*Math.PI*2/t+Math.random()*.4,f=l+Math.cos(s)*(e.r||0),p=u+Math.sin(s)*(e.r||0);e.back&&(f=n.x,p=n.z,n.dashTo(n.x-n.fx*e.back,n.z-n.fz*e.back,.16)),[f,p]=this.clampPt(f,p);let m=this.orb(a,.6);m.position.set(f,.35,p),r.R.scene.add(m);let h=e.rad||1.6;this.objs.push({t:0,life:e.life||8,kill:()=>this.rm(m),up:t=>{if(m.scale.setScalar(.6+.15*Math.sin(t.t*8)),this.alive().some(e=>Math.hypot(e.x-f,e.z-p)<1+e.d.r)&&t.t>.3&&!e.fuse||e.fuse&&t.t>=(e.life||1)||t.t>=t.life){this.rm(m),i.shock(f,p,h,a),i.sparks(f,.5,p,a,24,8),r.R.shake=Math.max(r.R.shake,.25),Y.play(`slam`);for(let e of this.alive())Math.hypot(e.x-f,e.z-p)<h+e.d.r&&this.deal(e,d,c,f,p);return!1}}})}}else if(f===`summon`){let t=e.n||1;for(let n=0;n<t;n++)this.ally(e,d,a,n,t)}else if(f===`buff`){let t=e.life||5;for(let n of[`atk`,`aspd`,`spd`,`crit`,`df`])e[n]&&this.buffs.push({k:n,v:e[n],t});if(e.ally&&(this.allyMul=e.ally,this.allyT=t),e.heal&&this.heal(e.heal),e.stun)for(let t of this.alive())Math.hypot(t.x-n.x,t.z-n.z)<(e.r||3)&&this.status(t,`stun`,1);this.aura(a,Math.min(t,1.2)),i.pillar(n.x,n.z,a),Y.play(`unlock`)}else if(f===`leap`){let t=e.n||1;for(let o=0;o<t;o++)p(o*.6,()=>{let t=this.aimPt(e.dist||5),[o,s]=this.clampPt(t.x,t.z);this.tele(o,s,e.r||2.4,a,.45),n.leapTo(o,s,.45),p(.45,()=>{i.shock(o,s,e.r||2.4,a),i.sparks(o,.4,s,a,30,9),h(o,s,12),r.R.shake=.45,Y.play(`slam`);for(let t of this.alive())Math.hypot(t.x-o,t.z-s)<(e.r||2.4)+t.d.r&&this.deal(t,d,c,o,s)})})}else if(f===`chain`){let r={x:t.x??n.x,z:t.z??n.z},i=new Set;for(let t=0;t<(e.n||4);t++)p(t*.07,()=>{let e=null,t=9;for(let n of this.alive()){if(i.has(n))continue;let a=Math.hypot(n.x-r.x,n.z-r.z);a<t&&(t=a,e=n)}e&&(i.add(e),this.bolt(r.x,r.z,e.x,e.z,a),this.deal(e,d,c),r={x:e.x,z:e.z},Y.play(`zap`))})}else if(f===`blinkStab`){let e=this.aimPt();if(e.e){let t=e.e;n.x=t.x-n.fx*.9,n.z=t.z-n.fz*.9,r.ghost(n.a,a),i.slash(t.x,.9,t.z,s,2,2,a,1.3),this.deal(t,d,c)}}else if(f===`cdr`)for(let t=0;t<4;t++)this.cds[t]=Math.max(0,this.cds[t]-(e.amt||1))}ringMesh(e,t){let n=new U(new cp(e*.82,e,48,1,0,Math.PI*1.5),new H({color:new V(t).multiplyScalar(1.4),transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2}));return n.rotation.x=-Math.PI/2,n.renderOrder=7,n}orb(e,t){let n=new dc(new ws({map:p8,color:new V(e).multiplyScalar(1.6),blending:2,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t*1.6),n.renderOrder=8,n}disc(e,t,n,r,i=!1){let a=new U(new xu(n,48),new xp({uniforms:{uT:{value:0},uA:{value:0},uC:{value:new V(r)},uS:{value:+!!i}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uT,uA,uS;uniform vec3 uC;varying vec2 vUv;void main(){vec2 p=vUv-0.5;float r=length(p)*2.0;float a=atan(p.y,p.x);float rim=smoothstep(0.86,0.98,r)*smoothstep(1.0,0.97,r);float w=0.5+0.5*sin(a*6.0+uS*r*10.0-uT*4.0);float rune=smoothstep(0.62,0.66,r)*smoothstep(0.72,0.68,r)*(0.6+0.4*w);float fill=(1.0-r)*0.35*(0.7+0.3*sin(r*18.0-uT*6.0));float al=(rim*1.2+rune+fill)*uA;if(r>1.0)discard;gl_FragColor=vec4(uC*(1.2+rim),al*0.85);}`,transparent:!0,depthWrite:!1,blending:2}));return a.rotation.x=-Math.PI/2,a.position.set(e,.05,t),a.renderOrder=4,this.W.R.scene.add(a),a}tele(e,t,n,r,i){let a=this.disc(e,t,n,r);this.objs.push({t:0,life:i,kill:()=>this.rm(a),up:e=>{if(a.material.uniforms.uA.value=.4+.4*(e.t/i),a.material.uniforms.uT.value=e.t*2,a.scale.setScalar(.3+.7*Math.min(1,e.t/i*1.5)),e.t>=i)return this.rm(a),!1}})}teleLine(e,t,n,r,i,a,o){let s=new U(new K(r,i),new H({color:a,transparent:!0,opacity:.25,blending:2,depthWrite:!1}));s.geometry.translate(r/2,0,0),s.rotation.set(-Math.PI/2,0,-n),s.position.set(e,.06,t),this.W.R.scene.add(s),this.objs.push({t:0,life:o,kill:()=>this.rm(s),up:e=>{if(s.material.opacity=.15+.35*e.t/o,e.t>=o)return this.rm(s),!1}})}strike(e,t,n,r,i){let a=this.W,o=new U(new G(.08,.18,6,6,1,!0),new H({color:new V(r).multiplyScalar(1.6),transparent:!0,opacity:.9,blending:2,depthWrite:!1}));o.position.set(e,9,t),a.R.scene.add(o);let s=f8[this.wid()];this.objs.push({t:0,life:.22,kill:()=>this.rm(o),up:c=>{if(o.position.y=9-6*(c.t/.22)-3,c.t>=c.life){this.rm(o),a.fx.shock(e,t,n,r);let c=new V(s?s[0]:r);for(let n=0;n<8;n++){let n=Math.random()*6.28;a.fx.p.emit({x:e,y:.2,z:t,vx:Math.cos(n)*3,vy:2+Math.random()*3,vz:Math.sin(n)*3,c,s:.3,life:.5,g:6})}return i(),!1}}})}spike(e,t,n,r){let i=new U(new Su(n*.45,n*1.8,6),new q({color:r,emissive:new V(r).multiplyScalar(.4),roughness:.5}));i.position.set(e,-1,t),i.rotation.set((Math.random()-.5)*.4,Math.random()*6,(Math.random()-.5)*.4),this.W.R.scene.add(i),this.objs.push({t:0,life:.7,kill:()=>this.rm(i),up:e=>{let t=e.t/e.life;if(i.position.y=t<.15?-1+t/.15*1.8:.8-Math.max(0,t-.6)*4,e.t>=e.life)return this.rm(i),!1}})}bolt(e,t,n,r,i){let a=[];for(let i=0;i<=8;i++){let o=i/8;a.push(new B(e+(n-e)*o+(i&&i<8?(Math.random()-.5)*.8:0),1+(i&&i<8?(Math.random()-.5)*.8:0),t+(r-t)*o+(i&&i<8?(Math.random()-.5)*.8:0)))}let o=new su(new ps().setFromPoints(a),new El({color:new V(i).multiplyScalar(2),transparent:!0,blending:2}));this.W.R.scene.add(o),this.W.fx.sparks(n,1,r,i,8,5),this.objs.push({t:0,life:.2,kill:()=>this.rm(o),up:e=>{if(o.material.opacity=1-e.t/e.life,e.t>=e.life)return this.rm(o),!1}})}aura(e,t){let n=this.H,r=new V(e);this.objs.push({t:0,life:t,up:e=>{for(let e=0;e<2;e++){let e=Math.random()*6.28;this.W.fx.p.emit({x:n.x+Math.cos(e)*.7,y:.2,z:n.z+Math.sin(e)*.5,vy:2.5,c:r,s:.3,life:.5})}if(e.t>=e.life)return!1}})}shot(e,t,n,r,i,a){let o=this.orb(a,(r.size||.6)*1.2);o.position.set(e,1,t),this.W.R.scene.add(o);let s=r.spd||14;this.sps.push({m:o,x:e+Math.cos(n)*.5,z:t+Math.sin(n)*.5,vx:Math.cos(n)*s,vz:Math.sin(n)*s,t:0,life:r.life||1.6,dmg:i,col:a,pierce:r.pierce||0,size:r.size||.6,home:r.home||0,ret:!!r.ret,expl:r.expl||0,bounce:r.bounce||0,elem:r.elem,stun:r.stun,tick:r.tick,hit:new Map,ox:e,oz:t})}ally(e,t,n,r,i){let a=this.H,o=this.W,s=r*Math.PI*2/i+Math.PI/2,c=a.x+Math.cos(s)*1.6,l=a.z+Math.sin(s)*1.6,u=e.kind||`shooter`,d=e.life||8,f=0;if(u===`melee`){let r=o.makeGhostHero(n,e.big?1.4:1),i=c,s=l;this.objs.push({t:0,life:d,kill:()=>r.dispose(),up:(u,d)=>{f-=d;let p=null,m=99;for(let e of this.alive()){let t=Math.hypot(e.x-c,e.z-l);t<m&&(m=t,p=e)}p?(i=p.x,s=p.z):(i=a.x-1.2,s=a.z+.4);let h=i-c,g=s-l,_=Math.hypot(h,g);if(_>1.3&&(c+=h/_*d*6.5,l+=g/_*d*6.5),r.set(c,l,h<0,_>1.3),p&&m<1.8&&f<=0&&(f=e.cd||.7,r.swing(),o.fx.slash(c,.9,l,Math.atan2(g,h),2.4,2,n,1),this.deal(p,t*this.allyMul,{small:!0},c,l)),u.t>=u.life)return o.fx.pillar(c,l,n),r.dispose(),!1}});return}let p=this.orb(n,u===`healer`?.9:.8),m=new U(new sp(.28),new q({color:n,emissive:new V(n).multiplyScalar(.6),metalness:.4,roughness:.3}));o.R.scene.add(p,m),o.fx.pillar(c,l,n),this.objs.push({t:0,life:d,kill:()=>{this.rm(p),this.rm(m)},up:(i,d)=>{if(u===`orbiter`){let e=i.t*2+s;c=a.x+Math.cos(e)*2.2,l=a.z+Math.sin(e)*2.2}let h=1.4+Math.sin(i.t*3+r)*.2;if(p.position.set(c,h,l),m.position.set(c,h,l),m.rotation.y+=d*3,f-=d,u===`healer`)f<=0&&(f=1,this.heal(.015));else if(f<=0){let r=null,i=12;for(let e of this.alive()){let t=Math.hypot(e.x-c,e.z-l);t<i&&(i=t,r=e)}if(r){f=e.cd||.8;let i=Math.atan2(r.z-l,r.x-c);e.chain||e.elem===`shock`?(this.bolt(c,l,r.x,r.z,n),this.deal(r,t*this.allyMul,{small:!0,elem:e.elem},c,l)):this.shot(c,l,i,{spd:18,size:.45,home:4,elem:e.elem},t*this.allyMul,n)}}if(i.t>=i.life)return this.rm(p),this.rm(m),o.fx.sparks(c,1.4,l,n,12,4),!1}})}async ougi(){if(!this.canOugi())return;let e=this.wid(),t=c.node(e,this.load().ou),n=this.H,r=this.W;this.gauge=0,this.ougiT=3.2,n.inv=Math.max(n.inv,3.4);let i=new V(c.tree(e).br[t.b].col).getHex();r.stat(`ougi`,1),await r.ui.ougiCut(t.name,c.tree(e).br[t.b].col,this.H.w.id);let a=()=>this.alive(),o=r.room,s=t.style||`nova`,l=t.elem||void 0,u=4.2;r.fx.flash(.6),r.R.shake=.6,Y.play(`ougi`);let d=e=>{for(let t of a())this.deal(t,e,{ougi:!0,elem:l,stun:.6})};if(s===`rain`||s===`summon`||s===`trap`)this.run({m:`rain`,n:36,dur:1.8,rad:1.4,at:`enemies`,dmg:u*.45,elem:l},{src:`ougi`,ougi:!0,col:i});else if(s===`beam`||s===`line`||s===`chain`){for(let e=0;e<8;e++){let t=e*Math.PI/4;this.objs.push({t:0,life:e*.09,up:e=>{if(e.t>=e.life)return r.fx.beam(n.x,n.z,t,18,2.2,i),!1}})}setTimeout(()=>d(u*1.6),500)}else if(s===`spin`||s===`orbit`||s===`vortex`||s===`zone`)this.run({m:`vortex`,r:5.5,life:1.6,dmg:u*.25,burst:u*1.2},{src:`ougi`,ougi:!0,col:i,x:n.x,z:n.z}),this.run({m:`spin`,r:4,life:1.6,every:.12,dmg:u*.12},{src:`ougi`,ougi:!0,col:i});else if(s===`multi`||s===`dash`||s===`blinkStab`||s===`leap`)a().forEach((e,t)=>this.objs.push({t:0,life:.08*t+.1,up:t=>{if(t.t>=t.life){if(e.state===`dying`)return!1;for(let t=0;t<3;t++)r.fx.slash(e.x,.9,e.z,Math.random()*6.28,1.2,2.6,i,1.4);return r.ghost(n.a,i),this.deal(e,u*1.8,{ougi:!0,elem:l,stun:.6}),Y.play(`crit`),!1}}}));else if(s===`proj`)for(let e=0;e<4;e++)this.objs.push({t:0,life:e*.25,up:e=>{if(e.t>=e.life)return this.run({m:`proj`,n:16,ring:1,spd:14,dmg:u*.35,pierce:99,size:1,home:2},{src:`ougi`,ougi:!0,col:i}),!1}});else for(let e=0;e<3;e++)this.objs.push({t:0,life:e*.3,up:t=>{if(t.t>=t.life){let t=(o.x0+o.x1)/2,a=(o.z0+o.z1)/2;return r.fx.shock(n.x,n.z,6+e*4,i),r.fx.pillarHit(t,a,8,i),r.R.shake=.7,d(u*.8),Y.play(`slam`),!1}}})}update(e){let t=this.W,n=this.H;for(let t=0;t<4;t++)this.cds[t]=Math.max(0,this.cds[t]-e);this.ougiT-=e,this.allyT-=e,this.allyT<=0&&(this.allyMul=1);for(let t=this.buffs.length-1;t>=0;t--)this.buffs[t].t-=e,this.buffs[t].t<=0&&this.buffs.splice(t,1);for(let t=this.objs.length-1;t>=0;t--){let n=this.objs[t];n.t+=e,n.up(n,e)===!1&&this.objs.splice(t,1)}for(let n of t.enemies){let r=n;if(r.curseT>0&&(r.curseT-=e),!r.dot||n.state===`dying`)continue;r.dotTick=(r.dotTick||0)-e;let i=!1;for(let t in r.dot)r.dot[t]-=e,r.dot[t]<=0?delete r.dot[t]:i=!0;if(i&&r.dotTick<=0){r.dotTick=.5;let e=0;for(let t in r.dot)e+=t===`poison`?.22:t===`bleed`?.28:t===`burn`?.3:.15;let i=Math.max(1,Math.round(this.base()*e));n.hp-=i,t.fx.dmg(n.x,n.h+1.4,n.z,i,`dot`);for(let e in r.dot)t.fx.p.emit({x:n.x+(Math.random()-.5)*.6,y:n.h+.6,z:n.z,vy:1.6,c:new V(d8[e]||0xffffff),s:.35,life:.6});n.hp<=0&&n.die()}}for(let r=this.sps.length-1;r>=0;r--){let i=this.sps[r];if(i.t+=e,i.home){let t=null,n=9;for(let e of this.alive()){if(i.hit.has(e)&&!i.tick)continue;let r=Math.hypot(e.x-i.x,e.z-i.z);r<n&&(n=r,t=e)}if(t){let n=Math.hypot(i.vx,i.vz),r=Math.atan2(i.vz,i.vx),a=Math.atan2(t.z-i.z,t.x-i.x)-r;for(;a>Math.PI;)a-=6.283;for(;a<-Math.PI;)a+=6.283;let o=r+Math.max(-1,Math.min(1,a))*i.home*e;i.vx=Math.cos(o)*n,i.vz=Math.sin(o)*n}}if(i.ret&&i.t>i.life*.5){let t=n.x-i.x,r=n.z-i.z,a=Math.hypot(t,r)||1,o=Math.hypot(i.vx,i.vz);i.vx+=(t/a*o-i.vx)*Math.min(1,e*6),i.vz+=(r/a*o-i.vz)*Math.min(1,e*6),a<.8&&(i.t=99)}i.x+=i.vx*e,i.z+=i.vz*e,i.m.position.set(i.x,1,i.z),i.ret&&(i.m.material.rotation+=e*20),Math.random()<.9&&t.fx.p.emit({x:i.x,y:1,z:i.z,c:new V(i.col),s:.35*i.size,life:.25});let a=t.room,o=i.t>i.life+(i.ret?i.life:0);(i.x<a.x0||i.x>a.x1||i.z<a.z0||i.z>a.z1)&&(i.bounce>0?(i.bounce--,i.x<a.x0||i.x>a.x1?i.vx*=-1:i.vz*=-1,i.x=Math.max(a.x0,Math.min(a.x1,i.x)),i.z=Math.max(a.z0,Math.min(a.z1,i.z))):i.ret||(o=!0));for(let e of this.alive()){let n=i.hit.get(e);if(!(n!==void 0&&(!i.tick||i.t-n<.3))&&Math.hypot(e.x-i.x,e.z-i.z)<e.d.r+.35*i.size+.2){if(i.hit.set(e,i.t),this.deal(e,i.dmg,{small:!0,elem:i.elem,stun:i.stun},i.x-i.vx,i.z-i.vz),i.expl){t.fx.shock(i.x,i.z,i.expl,i.col),t.fx.sparks(i.x,1,i.z,i.col,20,8);for(let t of this.alive())t!==e&&Math.hypot(t.x-i.x,t.z-i.z)<i.expl+t.d.r&&this.deal(t,i.dmg*.7,{small:!0,elem:i.elem},i.x,i.z);o=!0;break}if(!i.pierce&&!i.ret&&!i.tick){o=!0;break}}}o&&(t.fx.sparks(i.x,1,i.z,i.col,5,3),this.rm(i.m),this.sps.splice(r,1))}}};function h8(e){let t=u8(),n=c.stats(e);return t.atk*=n.atk,t.aspd*=n.aspd,t.crit+=n.crit,t.critd+=n.critd,t.hp+=n.hp,t.def=Math.min(.7,t.def+n.def),t.spd*=n.spd,t.dodge*=n.dodge,t.cdr=n.cdr,t.reach=n.reach,t}new B;function g8(){let e=v2.sheets.hero.layout,t={},n={idle:300,walk:82};for(let r in e){let i=r.split(`|`).pop().split(`_`)[0];t[r]=e[r].map(e=>[e,n[i]||90])}return t}var _8=class{W;a;x=0;z=3;vx=0;vz=0;fx=1;fz=0;hp=100;maxHp=100;st;w;state=`free`;t=0;step=0;queued=!1;chargeT=0;charging=!1;cur=null;hitDone=!1;dodgeCd=0;dodgeN=0;inv=0;afterBuf=0;guts=0;dir=`f`;walkT=0;lock=!1;sts={};stTick=0;petShield=0;buffAtk=0;buffT=0;guardT=0;mv=null;poseT=0;constructor(e){this.W=e,this.a=new S2(v2.sheets.hero,e.R.scene,.82,g8()),this.w=ub[0],this.st=h8(`sword`),o.d.weapon!==`sword`&&this.setWeapon(o.d.weapon),this.maxHp=this.hp=this.st.hp,this.guts=this.st.guts,this.a.play(this.w.id+`|idle_f`),this.applySkin()}applySkin(){let e=_.skin().hue;this.a.mat.uniforms.uHue.value.set(e[0],e[1],e[2],e[3])}get col(){return _.wcol(this.w.id,this.w.col)}async ensureWeapon(e){if(v2.sheets.hero.layout[e+`|idle_f`])return!0;try{return await v2.atlas(`hero3_`+e,`hero`),this.a.anims=g8(),!0}catch{return!1}}async setWeapon(e){await this.ensureWeapon(e)||(e=`sword`),this.w=ub.find(t=>t.id===e)||ub[0],o.d.weapon=this.w.id,this.refresh(),this.W.skills?.reset(),o.write(),this.a.play(this.w.id+`|idle_`+this.dir)}refresh(){let e=this.hp/this.maxHp;this.st=h8(this.w.id),this.maxHp=this.st.hp,this.hp=Math.max(1,Math.round(this.maxHp*e))}update(e){let t=this.W;this.t+=e,this.dodgeCd-=e,this.inv-=e,this.afterBuf-=e;for(let t in this.sts)this.sts[t]-=e,this.sts[t]<=0&&delete this.sts[t];if(this.buffT-=e,this.stTick-=e,this.stTick<=0){this.stTick=.5;let e=(this.sts.burn?.02:0)+(this.sts.poison?.015:0)+(this.sts.bleed?.018:0);if(e>0&&this.state!==`dead`){let t=Math.max(1,Math.round(this.maxHp*e));this.hp=Math.max(+(this.guts>0),this.hp-t),this.W.fx.dmg(this.x,2,this.z,t,`hero`),this.hp<=0&&(this.state=`dead`,this.W.onHeroDead())}}let n=this.sts.root||this.sts.shock||this.sts.freeze,r=this.lock||n?{x:0,y:0}:X.move(),i=this.sts.slow?.55:1,a={x:r.x*i,y:r.y*i},o=Math.hypot(a.x,a.y)>.12;if(this.guardT-=e,this.poseT-=e,this.mv){let n=this.mv;n.t+=e;let r=Math.min(1,n.t/n.T),i=1-(1-r)*(1-r),a=n.x0+(n.x1-n.x0)*i,o=n.z0+(n.z1-n.z0)*i;[this.x,this.z]=t.collide(this.x,this.z,a,o,.38),this.a.update(e),this.a.place(this.x,n.jump?Math.sin(r*Math.PI)*2.6:.05,this.z,this.dir===`s`&&this.fx<0),r>=1&&(this.mv=null);return}if(!this.lock&&this.state!==`dead`&&this.state!==`hurt`){for(let e=0;e<4;e++)X.hit(X.K[`sk`+(e+1)],`sk`+(e+1))&&t.skills.tryCast(e);X.hit(X.K.ougi,`ougi`)&&t.skills.ougi()}if(this.state===`free`){let e=6.6*this.st.spd*(this.sts.haste?1.22:1)*t.skills.buf(`spd`);if(this.vx=a.x*e,this.vz=a.y*e,o){this.fx=a.x,this.fz=a.y;let e=Math.hypot(this.fx,this.fz);this.fx/=e,this.fz/=e}!this.lock&&X.hit(X.K.dodge,`dodge`)&&(this.dodgeCd<=0||this.st.dodge2&&this.dodgeN<2)?this.startDodge(a):!this.lock&&X.attackHit()&&(this.charging=!0,this.chargeT=0,this.startStep(0))}else if(this.state===`atk`){let n=this.cur,r=this.w.spd*this.st.aspd*1.18*t.skills.buf(`aspd`),i=n.dur/r;if(X.attackHit()&&(this.queued=!0),this.charging&&!this.sts.silence&&(X.down(X.K.attack,`attack`)||X.mouseDown))this.chargeT+=e*this.st.chgspd,this.chargeT>.2&&Math.random()<.6&&t.fx.p.emit({x:this.x+(Math.random()-.5)*1.2,y:.2+Math.random()*1.4,z:this.z+(Math.random()-.5)*.8,vy:1.4,c:new V(this.w.col),s:.25,life:.5});else if(this.charging&&(this.charging=!1,this.chargeT>.38&&this.step===0)){this.startStep(-1);return}let a=(n.lunge||0)*this.st.lunge;if(this.t/i<.5?(this.vx=this.fx*a*3.2/i,this.vz=this.fz*a*3.2/i):(this.vx*=.8,this.vz*=.8),!this.hitDone&&this.t>=n.hit/r&&(this.hitDone=!0,t.heroStrike(this,n,this.step<0)),this.t>=i){if(this.queued&&this.step>=0&&this.step<2){let e=X.move();if(Math.hypot(e.x,e.y)>.2){this.fx=e.x,this.fz=e.y;let t=Math.hypot(this.fx,this.fz);this.fx/=t,this.fz/=t}this.startStep(this.step+1)}else this.charging&&this.step>=0&&this.chargeT<.38&&(X.down(X.K.attack,`attack`)||X.mouseDown)?this.t=i:(this.state=`free`,this.charging=!1)}}else if(this.state===`dodge`){let n=.26,r=1-this.t/n;this.vx=this.fx*17*r+this.fx*2.5,this.vz=this.fz*17*r+this.fz*2.5,Math.random()<.9&&t.ghost(this.a,9099519),this.t<e*1.5&&t.stat(`dodge`,1),this.t>=n&&(this.state=`free`,this.afterBuf=.6,t.skills.trigger(`dodge`))}else this.state===`hurt`?(this.vx*=.85,this.vz*=.85,this.t>.28&&(this.state=`free`)):this.state===`dead`&&(this.vx=this.vz=0);let s=this.x+this.vx*e,c=this.z+this.vz*e;[this.x,this.z]=t.collide(this.x,this.z,s,c,.38),this.state===`free`&&this.poseT<=0&&(o?(this.dir=Math.abs(a.y)>Math.abs(a.x)*1.15?a.y<0?`b`:`f`:`s`,this.a.play(this.w.id+`|walk_`+this.dir)):this.a.play(this.w.id+`|idle_`+this.dir)),this.a.update(e);let l=this.dir===`s`&&this.fx<0;this.a.place(this.x,this.state===`dodge`?.05:0,this.z,l),this.a.mat.uniforms.uFlash.value=this.inv>0&&this.state===`hurt`?.5:this.chargeT>.38&&this.charging?.25+.15*Math.sin(this.t*30):0,this.a.mat.uniforms.uFlashCol.value.set(this.charging?this.w.col:0xffffff),this.a.mat.uniforms.uOpacity.value=this.inv>0&&this.state!==`dodge`&&Math.sin(this.t*40)>0?.55:1}startStep(e){let t=e<0?this.w.charge:this.w.steps[e];this.cur=t,this.step=e,this.state=`atk`,this.t=0,this.hitDone=!1,this.queued=!1,this.dir=this.faceDir(),this.a.play(this.w.id+`|`+t.anim+`_`+this.dir,!1,!0),this.a.speed=360/(t.dur*1e3/(this.w.spd*this.st.aspd*1.18)),Y.play(e<0?`charge`:`swing`)}skillPose(){if(this.state===`free`||this.state===`atk`){this.dir=this.faceDir();let e=this.w.id+`|`+this.w.steps[2].anim+`_`+this.dir;this.a.play(e,!1,!0),this.a.speed=2,this.poseT=.3}this.W.fx.p.emit({x:this.x,y:1.2,z:this.z,c:new V(this.w.col),s:1.4,life:.25})}dashTo(e,t,n){this.mv={x0:this.x,z0:this.z,x1:e,z1:t,t:0,T:n,jump:!1},this.state=`free`}leapTo(e,t,n){this.mv={x0:this.x,z0:this.z,x1:e,z1:t,t:0,T:n,jump:!0},this.inv=Math.max(this.inv,n+.1),this.state=`free`}faceDir(){return Math.abs(this.fz)>Math.abs(this.fx)*1.1?this.fz<0?`b`:`f`:`s`}startDodge(e){if(Math.hypot(e.x,e.y)>.15){this.fx=e.x,this.fz=e.y;let t=Math.hypot(this.fx,this.fz);this.fx/=t,this.fz/=t}this.state=`dodge`,this.t=0,this.inv=.32*this.st.iframe,this.dodgeN=this.dodgeCd>0?this.dodgeN+1:1,this.dodgeCd=.55*this.st.dodge,this.dir=this.faceDir(),this.a.play(`dodge_`+this.dir,!1,!0),this.a.speed=1.3,this.charging=!1,Y.play(`dodge`)}hurt(e,t,n,r,i=!1){if(this.inv>0&&!i||this.state===`dead`)return!1;if(r&&s8[r]){let e={burn:3,poison:4,bleed:3,slow:2.5,root:.8,shock:.6,curse:5,silence:4,freeze:.9};this.sts[r]||this.W.fx.dmgText(this.x,2.6,this.z,s8[r]),this.sts[r]=Math.max(this.sts[r]||0,e[r]||2)}if(this.guardT>0&&!i)return this.W.fx.sparks(this.x,1.2,this.z,0xfff2a8,14,6),Y.play(`crit`),!1;if(e*=Math.max(.2,1-this.W.skills.buf(`df`)),this.sts.curse&&(e*=1.3),this.petShield>0){let t=Math.min(this.petShield,e);if(this.petShield-=t,(e-=t)<=0)return this.W.fx.sparks(this.x,1,this.z,9099519,6,4),!1}if(i){let t=Math.max(1,Math.round(e*(1-this.st.def)));return this.hp=Math.max(+(this.guts>0),this.hp-t),this.W.fx.dmg(this.x,2,this.z,t,`hero`),this.hp<=0&&(this.state=`dead`,this.W.onHeroDead()),!1}if(Math.random()<this.st.dodgeLuck)return this.W.fx.dmg(this.x,1.8,this.z,0,`hero`),!1;let a=Math.max(1,Math.round(e*(1-this.st.def)));if(this.hp-=a,this.W.fx.dmg(this.x,2,this.z,a,`hero`),this.W.R.shake=o.d.settings.shake?.3:0,this.W.fx.sparks(this.x,1,this.z,0xff5070,10,5),Y.play(`hurt`),o.d.settings.vibrate&&navigator.vibrate)try{navigator.vibrate(30)}catch{}if(this.hp<=0&&this.guts>0&&(this.guts--,this.hp=1,this.W.fx.pillar(this.x,this.z,0xffd25a),this.W.ui.toast(`不屈 ― 踏みとどまった`)),this.hp<=0)return this.hp=0,this.state=`dead`,this.t=0,this.a.play(`hurt_`+this.dir),this.W.onHeroDead(),!0;this.W.skills.trigger(`hurt`);let s=Math.atan2(this.z-n,this.x-t);return this.vx=Math.cos(s)*6,this.vz=Math.sin(s)*6,this.state=`hurt`,this.t=0,this.inv=.7,this.a.play(`hurt_`+this.dir),this.charging=!1,!0}},v8=class{R;fx;room;hero;enemies=[];projs=[];teles=[];time=0;floor=1;ui;memory={dodges:0,hits:0,dodgeRate:0,ranged:!1,far:0,near:0};hpMul=1;atkMul=1;endless=0;formMode=!1;hazards=[];summonDef=()=>null;skills;hazardFriendly;onKillCb=()=>{};onHeroDeadCb=()=>{};constructor(e,t,n){this.R=e,this.fx=t,this.ui=n,this.skills=new m8(this)}stat(e,t){let n=o.d.cnt||={};n[e]=(n[e]||0)+t}makeGhostHero(e,t=1){let n=new S2(v2.sheets.hero,this.R.scene,.82*t,g8());n.mat.uniforms.uFlash.value=.45,n.mat.uniforms.uFlashCol.value.set(e),n.mat.uniforms.uOpacity.value=.7;let r=this.hero.w,i=0;return{set:(e,t,a,o)=>{i>0?i-=1/60:n.play(r.id+`|`+(o?`walk_s`:`idle_s`)),n.update(1/60),n.place(e,0,t,a)},swing:()=>{i=.3,n.play(r.id+`|`+r.steps[0].anim+`_s`,!1,!0),n.speed=2},dispose:()=>n.dispose()}}dmgScale(){return 1+(this.floor-1)*.09}collide(e,t,n,r,i){let a=this.room;n=Math.max(a.x0+i,Math.min(a.x1-i,n)),r=Math.max(a.z0+i,Math.min(a.z1-i+(a.door?.open,0),r));for(let o of a.cols)if(n>o.x0-i&&n<o.x1+i&&r>o.z0-i&&r<o.z1+i){let a=!(e>o.x0-i&&e<o.x1+i&&r>o.z0-i&&r<o.z1+i),s=!(n>o.x0-i&&n<o.x1+i&&t>o.z0-i&&t<o.z1+i);if(a)r=t;else if(s)n=e;else{let e=n-(o.x0-i),t=o.x1+i-n,a=r-(o.z0-i),s=o.z1+i-r,c=Math.min(e,t,a,s);c===e?n=o.x0-i-.001:c===t?n=o.x1+i+.001:r=c===a?o.z0-i-.001:o.z1+i+.001}}return[n,r]}ghost(e,t){let n=e.sheet.rects?e.mesh.geometry.clone():e.mesh.geometry,r=e.mat.clone();r.uniforms.uFlash.value=.65,r.uniforms.uFlashCol.value.set(t),r.depthWrite=!1;let i=new U(n,r);i.position.copy(e.mesh.position),i.rotation.copy(e.mesh.rotation),i.renderOrder=2,this.R.scene.add(i),this.fx.add({t:0,T:.22,objs:[],up:e=>{r.uniforms.uOpacity.value=.55*(1-e.t/e.T),e.t+.02>=e.T&&(i.parent?.remove(i),r.dispose())}})}shoot(e,t,n,r,i,a,o,s,c=1,l=!1,u){let d=new U(new dp(.16*c,10,10),new H({color:new V(o).multiplyScalar(1.6)}));d.position.set(e,1,t),this.R.scene.add(d),this.projs.push({m:d,x:e,z:t,vx:n*i,vz:r*i,dmg:a,col:o,hero:s,t:0,pierce:l,size:c,hitSet:new Set,st:u})}styleProj(e,t){let n=null;if(t===`bow`){let e=new aa,t=new U(new G(.03,.03,1.1,5),new H({color:0xc8a070}));t.rotation.z=Math.PI/2;let r=new U(new Su(.08,.22,6),new H({color:0xffffff}));r.rotation.z=-Math.PI/2,r.position.x=.6;let i=new U(new K(.25,.14),new H({color:0x9affc8,side:2}));i.position.x=-.5,e.add(t,r,i),n=e}else if(t===`boomerang`){let t=new aa;for(let e of[-1,1]){let n=new U(new W(.7,.06,.16),new H({color:e>0?0xc88a4a:0xb03040}));n.position.x=.3*e,n.rotation.y=e*.5,t.add(n)}n=t,e.style=`ret`,e.pierce=!0}else t===`tome`?(n=new U(new K(.45,.55),new H({color:0xfff6dc,side:2})),e.style=`spin`):t===`harp`&&(e.style=`note`);n&&(e.m.visible=!1,n.position.copy(e.m.position),this.R.scene.add(n),e.vis=n,e.style||=`aim`)}hazard(e,t,n,r,i,a,o){let s={fire:0xff6a2a,burn:0xff6a2a,poison:9109338,curse:0xb06aff,silence:0x9ab0c8,root:7000186,slow:6994175,ice:0x9ae8ff,freeze:0x9ae8ff,shock:0xfff070}[i]||0xff8a5a,c=new U(new xu(n,28),new H({color:s,transparent:!0,opacity:0,blending:2,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(e,.04,t),c.renderOrder=3,this.R.scene.add(c),this.hazards.push({x:e,z:t,r:n,life:r,t:0,type:i,dmg:a,st:o,m:c,tick:0})}lob(e,t,n,r,i,a,o){let s=new U(new dp(.22,10,8),new H({color:new V(a).multiplyScalar(1.5)}));this.R.scene.add(s);let c=new V(a);this.fx.add({t:0,T:i,objs:[],up:a=>{let l=Math.min(1,a.t/i);s.position.set(e+(n-e)*l,1+Math.sin(l*Math.PI)*3,t+(r-t)*l),this.fx.p.emit({x:s.position.x,y:s.position.y,z:s.position.z,c,s:.3,life:.3}),a.t+.02>=i&&(s.parent?.remove(s),s.geometry.dispose(),o())}})}heroStrike(e,t,n){let r=e.st,i=Math.atan2(e.fz,e.fx),a=e.col,o=12*t.dmg*r.atk*(n?r.chg:r.norm)*(e.step===2?r.fin:1)*(e.afterBuf>0?1+r.after:1)*(e.buffT>0?1+e.buffAtk:1),s=t.shape,c=[];this.weaponFx(e,s,n);let l=(t,n=1)=>{let i=Math.random()<r.crit,s=Math.round(o*n*(i?r.critd:1)*(.9+Math.random()*.2)),l=t.x-e.x,u=t.z-e.z,d=Math.hypot(l,u)||1;t.hit(s,i,l/d,u/d),this.stat(`dmg`,s),this.fx.sparks(t.x,t.h+.8,t.z,i?0xffd35a:a,i?16:9,i?8:6),this.fx.hitstop=Math.max(this.fx.hitstop,i?.07:.035),Y.play(i?`crit`:`hit`),c.push(t),this.skills.trigger(`hit`,{e:t,x:t.x,z:t.z})},u=this.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`);if((e.step===2||n)&&setTimeout(()=>this.skills.trigger(`final`),30),s.kind===`arc`){let t=s.r*(n?r.area:1)*r.reach;this.styledSlash(e,i,s.a,t,a,n);for(let n of u){let r=n.x-e.x,a=n.z-e.z;if(Math.hypot(r,a)>t+n.d.r)continue;let o=Math.abs(Math.atan2(a,r)-i);o>Math.PI&&(o=2*Math.PI-o),o<s.a/2+.25&&l(n)}}else if(s.kind===`line`){let t=s.len*r.reach;e.w.id===`fist`?this.fistHit(e,t,a):e.w.id===`brush`?this.fx.ink(e.x,.9,e.z,i,.35,t):this.fx.slash(e.x,.9,e.z,i,.5,t,a,1.2);for(let n=0;n<12;n++)this.fx.p.emit({x:e.x+e.fx*t*n/12,y:.9,z:e.z+e.fz*t*n/12,vx:e.fx*2,vz:e.fz*2,c:new V(a),s:.45,life:.25});for(let n of u){let r=n.x-e.x,i=n.z-e.z,a=r*e.fx+i*e.fz,o=Math.abs(-r*e.fz+i*e.fx);a>-.3&&a<t+n.d.r&&o<s.w/2+n.d.r&&l(n)}}else if(s.kind===`ring`){let t=s.r*r.area;this.styledSlash(e,i,Math.PI*2,t,a,n),this.fx.shock(e.x,e.z,t,a);for(let n of u)Math.hypot(n.x-e.x,n.z-e.z)<t+n.d.r&&l(n)}else if(s.kind===`aoe`){let n=s.r*r.area,i=e.x+e.fx*s.ahead,o=e.z+e.fz*s.ahead;this.fx.shock(i,o,n,a),this.fx.sparks(i,.4,o,a,24,7);for(let e=0;e<20;e++)this.fx.p.emit({x:i+(Math.random()-.5)*n,y:.2,z:o+(Math.random()-.5)*n,vy:3+Math.random()*4,c:new V(a),s:.4,life:.6});t.shock&&(this.R.shake=Math.max(this.R.shake,.35));for(let e of u)Math.hypot(e.x-i,e.z-o)<n+e.d.r&&l(e)}else if(s.kind===`proj`){let t=s.n||1;for(let n=0;n<t;n++){let r=i+(n-(t-1)/2)*(s.spread||0);this.shoot(e.x+Math.cos(r)*.6,e.z+Math.sin(r)*.6,Math.cos(r),Math.sin(r),s.spd,o,a,!0,s.size||1,!!s.pierce),this.styleProj(this.projs[this.projs.length-1],e.w.id)}}if(t.multi&&c.length)for(let e=1;e<t.multi;e++)setTimeout(()=>{for(let e of c)e.state!==`dying`&&l(e,.5)},e*90);t.shock&&s.kind!==`aoe`&&(this.fx.shock(e.x+e.fx*1.5,e.z+e.fz*1.5,2.2,a),this.R.shake=Math.max(this.R.shake,.25)),this.memory.ranged=[`bow`,`gadget`,`staff`].includes(e.w.id)}weaponFx(e,t,n){let r=e.w.id,i=e.x+e.fx*1.4,a=e.z+e.fz*1.4,o=(t,n,r={})=>{let o=new V(t);for(let t=0;t<n;t++)this.fx.p.emit(Object.assign({x:i+(Math.random()-.5)*2,y:.4+Math.random()*1.2,z:a+(Math.random()-.5)*1.4,vx:e.fx*3+(Math.random()-.5)*2,vy:Math.random()*2,vz:e.fz*3+(Math.random()-.5)*2,c:o,s:.2+Math.random()*.2,life:.6},r))};r===`brush`?(o(1315868,n?40:18,{s:.3,life:.9}),o(4877055,6),this.hazardInk(i,a,n?1.8:1)):r===`fan`?o(0xd8fff0,24,{vx:e.fx*9,vz:e.fz*9,s:.12,life:.4}):r===`katana`||r===`hero`?o(r===`hero`?0xfff0a0:0xe8f4ff,12,{s:.15,life:.35}):r===`hammer`||r===`axe`||r===`shield`||r===`gunlance`?(t.kind===`aoe`||n)&&o(9075306,18,{vy:5,s:.25}):r===`bell`||r===`harp`?o(r===`bell`?0xfff0a0:0xffc8f0,10,{vy:1.5,s:.3,life:1}):r===`staff`||r===`tome`?(n&&this.fx.shock(i,a,2.4,e.w.col),o(e.w.col,10,{vy:2})):r===`scythe`||r===`kusari`?o(0xb08aff,10,{s:.18}):r===`fist`&&o(0xffa080,8,{s:.25,life:.3})}styledSlash(e,t,n,r,i,a){let o=e.w.id,s=this.fx,c=e=>new V(e);if(o===`brush`){s.ink(e.x,.9,e.z,t,n,r);for(let i=0;i<5;i++){let a=t+(i/4-.5)*n*.8;this.hazardInk(e.x+Math.cos(a)*r*.7,e.z+Math.sin(a)*r*.7,.35+Math.random()*.35)}for(let i=0;i<14;i++){let i=t+(Math.random()-.5)*n,a=r*(.6+Math.random()*.4);s.p.emit({x:e.x+Math.cos(i)*a,y:.9,z:e.z+Math.sin(i)*a,vx:-Math.sin(i)*3,vy:1+Math.random()*2,vz:Math.cos(i)*3,c:c(Math.random()<.2?5929727:789528),s:.25,life:.6,g:6})}}else if(o===`whip`){s.slash(e.x,.9,e.z,t,n,r,i,.8);let a=e.x+Math.cos(t)*r,o=e.z+Math.sin(t)*r;s.sparks(a,1,o,0xfff2c0,12,7),s.shock(a,o,.9,0xfff2c0)}else if(o===`scythe`){s.slash(e.x,.9,e.z,t,n,r,0xb08aff,1.2),s.slash(e.x,.95,e.z,t,n*.9,r*.8,3807850,.9);for(let i=0;i<10;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r,y:.7+Math.random(),z:e.z+Math.sin(i)*r,vy:1.4,c:c(0xc8a8ff),s:.3,life:.8,drag:1})}}else if(o===`fan`){for(let i=0;i<3;i++)s.slash(e.x,.8+i*.25,e.z,t+(i-1)*.25,n*.8,r*(.8+i*.12),i===1?0xffc8e8:0xd8fff0,.7);for(let i=0;i<10;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r*.8,y:1+Math.random(),z:e.z+Math.sin(i)*r*.8,vx:Math.cos(i)*5,vz:Math.sin(i)*5,vy:.5,c:c(Math.random()<.5?16759e3:0xffffff),s:.2,life:.9,drag:1.2,g:1})}}else if(o===`axe`||o===`hammer`){if(s.slash(e.x,.9,e.z,t,n,r,i,1.3),n<6){let n=e.x+Math.cos(t)*r*.8,i=e.z+Math.sin(t)*r*.8;s.shock(n,i,1.4,0xc8a070);for(let e=0;e<16;e++)s.p.emit({x:n+(Math.random()-.5),y:.2,z:i+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:3+Math.random()*3,vz:(Math.random()-.5)*4,c:c(9073752),s:.35,life:.7,g:10});this.R.shake=Math.max(this.R.shake,.18)}}else if(o===`kusari`){s.slash(e.x,.9,e.z,t,n,r,0xd8e0f0,.9);for(let i=0;i<8;i++){let a=t+(i/7-.5)*n;s.p.emit({x:e.x+Math.cos(a)*r,y:1,z:e.z+Math.sin(a)*r,c:c(0xa8b0c8),s:.22,life:.35})}}else if(o===`hero`){s.slash(e.x,.9,e.z,t,n,r*1.05,0xfff2a8,1.5),s.slash(e.x,.95,e.z,t,n*.7,r*.8,0xffffff,1);for(let i=0;i<8;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r,y:1+Math.random()*.5,z:e.z+Math.sin(i)*r,vy:1.2,c:c(0xfff6c8),s:.35,life:.9,drag:1})}}else if(o===`umbrella`){s.slash(e.x,.9,e.z,t,n,r,0xff9ac8,1.1);for(let t=0;t<8;t++){let t=Math.random()*6.28;s.p.emit({x:e.x+Math.cos(t)*r*.6,y:1.2,z:e.z+Math.sin(t)*r*.6,vy:-1,c:c(0x9ad8ff),s:.2,life:.6,g:4})}}else s.slash(e.x,.9,e.z,t,n,r,i,1.1)}fistHit(e,t,n){let r=e.x+e.fx*t*.8,i=e.z+e.fz*t*.8;this.fx.shock(r,i,.8,0xffd0a0),this.fx.sparks(r,1,i,0xffd0a0,10,6);for(let t=0;t<6;t++)this.fx.p.emit({x:e.x+e.fx*.5,y:.8+Math.random()*.6,z:e.z+e.fz*.5,vx:e.fx*14,vz:e.fz*14,c:new V(0xffffff),s:.15,life:.12,drag:0})}hazardInk(e,t,n){let r=new U(new xu(n,18),new H({color:657940,transparent:!0,opacity:.55,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.rotation.z=Math.random()*6,r.scale.set(1,.6+Math.random()*.5,1),r.position.set(e,.03,t),this.R.scene.add(r),this.fx.add({t:0,T:2.5,objs:[],up:e=>{r.material.opacity=.55*(1-e.t/e.T),e.t+.02>=e.T&&(r.parent?.remove(r),r.geometry.dispose())}})}onKill(e){this.skills.trigger(`kill`,{x:e.x,z:e.z}),this.onKillCb(e)}onHeroDead(){this.onHeroDeadCb()}update(e){this.time+=e;for(let e of this.teles)e.uniforms.uT.value=this.time;this.hero.update(e),this.skills.update(e);for(let t of[...this.enemies])t.update(e);for(let t=this.projs.length-1;t>=0;t--){let n=this.projs[t];if(n.t+=e,n.style===`ret`&&n.t>.38){let t=this.hero,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1,o=Math.hypot(n.vx,n.vz);n.vx+=(r/a*o-n.vx)*Math.min(1,e*7),n.vz+=(i/a*o-n.vz)*Math.min(1,e*7),a<.7&&(n.t=99),n.t>.5&&n.hitSet.clear()}n.x+=n.vx*e,n.z+=n.vz*e,n.m.position.set(n.x,1,n.z);let r=n.vis;r&&(r.position.set(n.x,1,n.z),n.style===`ret`?r.rotation.y+=e*22:n.style===`spin`?(r.rotation.y+=e*9,r.rotation.x=-1):r.rotation.y=-Math.atan2(n.vz,n.vx)),n.style===`note`&&Math.random()<.4&&this.fx.p.emit({x:n.x,y:1.3,z:n.z,vy:1.5,c:new V(0xffc8f0),s:.4,life:.5}),this.fx.p.emit({x:n.x,y:1,z:n.z,c:new V(n.col),s:.3*n.size,life:.22});let i=n.t>(n.style===`ret`?3:2.2)||n.x<this.room.x0||n.x>this.room.x1||n.z<this.room.z0||n.z>this.room.z1+1;for(let e of this.room.cols)n.x>e.x0&&n.x<e.x1&&n.z>e.z0&&n.z<e.z1&&(i=!0);if(n.hero){for(let e of this.enemies)if(!(e.state===`dying`||e.state===`spawn`||n.hitSet.has(e))&&Math.hypot(e.x-n.x,e.z-n.z)<e.d.r+.25*n.size){n.hitSet.add(e);let t=Math.random()<this.hero.st.crit,r=Math.round(n.dmg*(t?this.hero.st.critd:1));if(e.hit(r,t,n.vx/20,n.vz/20),this.fx.sparks(n.x,1,n.z,n.col,10,5),Y.play(`hit`),!n.pierce){i=!0;break}}}else Math.hypot(this.hero.x-n.x,this.hero.z-n.z)<.35+.15*n.size&&(this.hero.hurt(n.dmg,n.x-n.vx,n.z-n.vz,n.st)?i=!0:this.hero.state===`dodge`&&this.memory.dodges++);if(i){this.fx.sparks(n.x,1,n.z,n.col,6,3),n.m.parent?.remove(n.m);let e=n.vis;e&&e.parent?.remove(e),n.m.geometry.dispose(),n.m.material.dispose(),this.projs.splice(t,1)}}this.memory.dodgeRate=this.memory.dodgeRate*.999+(this.hero.state===`dodge`?.001:0)*30;{let t=1e9;for(let e of this.enemies)e.d.id!==`dummy`&&e.state!==`dying`&&(t=Math.min(t,Math.hypot(e.x-this.hero.x,e.z-this.hero.z)));t<1e8&&(t<3.2?this.memory.near+=e:t>5.5&&(this.memory.far+=e))}for(let t=this.hazards.length-1;t>=0;t--){let n=this.hazards[t];n.t+=e;let r=n.m.material;r.opacity=Math.min(.45,n.t*2)*Math.min(1,(n.life-n.t)*2)*(.8+.2*Math.sin(this.time*6+t)),Math.random()<.25&&this.fx.p.emit({x:n.x+(Math.random()-.5)*n.r*1.6,y:.1,z:n.z+(Math.random()-.5)*n.r*1.6,vy:1+Math.random(),c:r.color,s:.25,life:.6}),n.tick-=e,n.tick<=0&&Math.hypot(this.hero.x-n.x,this.hero.z-n.z)<n.r&&(n.tick=.5,this.hero.hurt(n.dmg,n.x,n.z,n.st,!0)),n.t>=n.life&&(n.m.parent?.remove(n.m),n.m.geometry.dispose(),r.dispose(),this.hazards.splice(t,1))}for(let t of this.room.anim)t(this.time,e)}clearEntities(){this.skills.clear();for(let e of this.enemies)e.dispose();this.enemies=[];for(let e of this.hazards)e.m.parent?.remove(e.m);this.hazards=[];for(let e of this.projs)e.m.parent?.remove(e.m),e.vis?.parent?.remove(e.vis);this.projs=[]}},$=(e,t)=>e+Math.random()*(t-e),y8=(e,t={})=>new q(Object.assign({color:e,roughness:.7},t));function b8(e,t,n,r,i={}){let a=new V(n),o=0;e.anim.push((n,s)=>{for(o+=s*r;o>1;)o--,t.p.emit({x:$(e.x0,e.x1),y:i.fall?$(4,7):$(i.y0??.2,i.y1??3.5),z:$(e.z0,e.z1+1),vx:(i.vx??0)+$(-.2,.2),vy:i.fall?-$(.6,1.4):i.vy??$(.1,.4),vz:$(-.2,.2),c:a,s:i.s??$(.06,.14),life:i.life??$(2.5,4),drag:.05})})}var x8=`uniform float uT;uniform vec3 uCol;varying vec2 vUv;varying vec3 vW;${u4}
void main(){vec2 p=vW.xz;float n=fbm(p*0.9+vec2(uT*0.25,uT*0.18));float c=fbm(p*2.6-vec2(uT*0.4,-uT*0.3));float caus=pow(1.0-abs(c-0.5)*2.0,6.0);float e=1.0-length(vUv-0.5)*2.0;
 vec3 col=mix(uCol*0.55,uCol,n)+vec3(0.6,0.9,1.0)*caus*0.55;gl_FragColor=vec4(col,smoothstep(0.0,0.25,e)*0.72);}`,S8=`uniform float uT;varying vec2 vUv;varying vec3 vW;${u4}
void main(){vec2 p=vW.xz;float n=fbm(p*1.2+vec2(uT*0.15,-uT*0.1));float e=1.0-length(vUv-0.5)*2.0;vec3 col=mix(vec3(0.9,0.2,0.02),vec3(1.0,0.85,0.3),smoothstep(0.45,0.8,n));gl_FragColor=vec4(col*1.6,smoothstep(0.0,0.2,e));}`;function C8(e,t,n,r,i,a,o=3840728){let s=new xp({uniforms:{uT:{value:0},uCol:{value:new V(o)}},vertexShader:d4,fragmentShader:a,transparent:!0,depthWrite:!1}),c=new U(new xu(1,40),s);return c.rotation.x=-Math.PI/2,c.scale.set(r,i,1),c.position.set(t,.03,n),c.renderOrder=2,e.group.add(c),e.anim.push(e=>{s.uniforms.uT.value=e}),c}function w8(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`),n=[`#7a2a2a`,`#2a4a7a`,`#2a6a3a`,`#6a5a2a`,`#5a2a6a`,`#8a6a3a`,`#3a3a4a`],r=0;for(;r<128;){let e=5+Math.random()*7,i=40+Math.random()*22;t.fillStyle=n[Math.random()*n.length|0],t.fillRect(r,64-i,e-1,i),t.fillStyle=`rgba(255,220,140,.6)`,t.fillRect(r+1,64-i+6,e-3,2),r+=e}let i=new _u(e);return i.colorSpace=rn,i.magFilter=x,i}function T8(e,t,n,r,i){let a=e.group,o=e.x1-e.x0,s=e.z0,c=e.z1,l=t=>t%2?e.x1-1.2:e.x0+1.2;if(t===`summit`)ex(e,n,o,s,c);else if(i){let t=new U(new dp(90,24,16),new xp({side:1,depthWrite:!1,uniforms:{uT:{value:0}},vertexShader:d4,fragmentShader:`uniform float uT;varying vec3 vW;${u4}void main(){float h=normalize(vW).y;vec3 c=mix(vec3(1.0,0.75,0.55),vec3(0.25,0.4,0.85),smoothstep(-0.1,0.6,h));float cl=fbm(vW.xz*0.03+uT*0.01);c=mix(c,vec3(1.0,0.95,0.9),smoothstep(0.55,0.75,cl)*0.6*smoothstep(0.0,0.3,h));gl_FragColor=vec4(c,1.0);}`}));a.add(t),e.anim.push(e=>{t.material.uniforms.uT.value=e}),b8(e,n,0xffffff,10,{vx:2.5,y0:1,y1:5,s:.1})}else{switch(t){case`dungeon`:{let t=y8(3814448,{metalness:.7,roughness:.4});for(let n=0;n<4;n++){let r=e.x0+3+n*(o-6)/3;for(let e=0;e<8;e++){let n=new U(new fp(.08,.025,4,8),t);n.position.set(r,3.6-e*.17,s+.15),n.rotation.y=e%2*Math.PI/2,a.add(n)}}for(let e=0;e<5;e++){let t=new U(new wu($(.12,.22),0),y8(0xe8e0cc));t.position.set(l(e)+$(-.4,.4),.1,$(s+2,c-1)),a.add(t)}b8(e,n,0xffe8c0,6);break}case`water`:{C8(e,e.x0+o*.22,(s+c)/2+1,2.6,1.6,x8),C8(e,e.x1-o*.2,s+4,2.2,1.3,x8);for(let e=0;e<6;e++){let t=new U(new Su(.15,$(.6,1.4),5),y8(0xff8aa8,{emissive:3803674}));t.position.set(l(e),.4,$(s+1.5,c-1)),a.add(t)}b8(e,n,0xa8e8ff,12,{vy:.6,s:.1});let t=new ph(4901119,8,14,1.5);t.position.set(0,3,(s+c)/2),a.add(t),e.anim.push(e=>{t.intensity=8+Math.sin(e*1.3)*2});break}case`desert`:for(let e=0;e<6;e++){let t=new U(new dp(1,12,8),y8(0xe0b878,{roughness:1}));t.scale.set($(1,2),$(.15,.35),$(.8,1.4)),t.position.set(l(e)+$(-1,1),0,$(s+1,c)),a.add(t)}for(let t=0;t<2;t++){let n=new U(new G(.5,.55,$(1.2,2.4),10),v3(0xe8c890)),r=t?e.x1-2.4:e.x0+2.4;n.position.set(r,.8,s+2.5),n.rotation.z=$(-.2,.2),a.add(n),e.cols.push({x0:r-.55,x1:r+.55,z0:s+1.95,z1:s+3.05})}b8(e,n,0xffd89a,20,{vx:2,y0:.1,y1:1.5,s:.07});break;case`library`:{let t=w8();for(let n=0;n<Math.floor(o/3.2);n++){let r=e.x0+1.8+n*3.2;if(Math.abs(r)<2.6)continue;let i=new aa;Z(2.8,3.6,.7,y8(5913122),0,1.8,0,i);for(let e=0;e<3;e++){let n=new U(new K(2.5,.95),new q({map:t,roughness:.8}));n.position.set(0,.55+e*1.15,.36),i.add(n)}i.position.set(r,0,s+.45),a.add(i)}e.cols.push({x0:e.x0,x1:e.x1,z0:s,z1:s+.9});for(let t=0;t<4;t++){let t=new U(new W(.5,.08,.36),y8(9054762)),n=$(2,3.5),r=$(e.x0+2,e.x1-2),i=$(s+3,c-2),o=Math.random()*6;a.add(t),e.anim.push(e=>{t.position.set(r+Math.sin(e*.5+o)*.6,n+Math.sin(e*1.3+o)*.25,i),t.rotation.set(Math.sin(e+o)*.2,e*.4+o,0)})}for(let t=0;t<4;t++)b3(a,l(t),.9,$(s+2,c-1),.35,e.anim);b8(e,n,0xffe0b0,8);break}case`ice`:for(let e=0;e<9;e++){let t=new U(new sp(1,0),new q({color:0xbfe8ff,emissive:2779802,roughness:.1,metalness:.2,transparent:!0,opacity:.85})),n=$(.7,1.8);t.scale.set(n*.35,n,n*.35);let r=l(e)+$(-.6,.6),i=$(s+1.5,c-.5);t.position.set(r,n*.7,i),t.rotation.z=$(-.3,.3),a.add(t)}b8(e,n,0xffffff,18,{fall:!0,s:.09,life:5});break;case`toys`:{let t=[0xff8a96,0xffd66a,8574624,8563455];for(let n=0;n<8;n++){let r=$(.6,1.1),i=new U(new W(r,r,r),y8(t[n%4],{roughness:.5})),o=l(n)+$(-.5,.5),u=$(s+1.5,c-1);i.position.set(o,r/2,u),i.rotation.y=$(0,1),a.add(i),e.cols.push({x0:o-r/2,x1:o+r/2,z0:u-r/2,z1:u+r/2})}for(let n=0;n<3;n++){let r=new U(new dp(.4,16,12),y8(t[(n+1)%4],{roughness:.3})),i=$(e.x0+3,e.x1-3),o=$(s+3,c-2),l=Math.random()*6;a.add(r),e.anim.push(e=>{r.position.set(i,.4+Math.abs(Math.sin(e*2+l))*.6,o)})}b8(e,n,0xffc8f0,10,{s:.1});break}case`storm`:{let t=new ph(0xd8e8ff,0,40,1);t.position.set(0,8,(s+c)/2),a.add(t);let r=2;e.anim.push((e,i)=>{(r-=i)<0&&(r=$(2.5,6),t.intensity=60,n.flash(.25)),t.intensity*=.86}),b8(e,n,0xd8e8ff,30,{vx:6,y0:.5,y1:4,s:.05,life:1.2});break}case`magma`:{C8(e,e.x0+o*.2,s+3.5,1.8,1,S8),C8(e,e.x1-o*.25,(s+c)/2+2,2.2,1.2,S8),e.cols.push({x0:e.x0+o*.2-1.6,x1:e.x0+o*.2+1.6,z0:s+2.7,z1:s+4.3},{x0:e.x1-o*.25-2,x1:e.x1-o*.25+2,z0:(s+c)/2+1,z1:(s+c)/2+3});let t=new ph(0xff5a1a,18,16,1.4);t.position.set(0,2,(s+c)/2),a.add(t),e.anim.push(e=>{t.intensity=16+Math.sin(e*3)*3}),b8(e,n,0xff8a3a,22,{vy:1.2,s:.09,life:2});break}case`crumble`:for(let e=0;e<6;e++){let t=new U(new wu($(.3,.7),0),v3(0x9a9098));t.position.set(l(e)+$(-.6,.6),.2,$(s+1.5,c)),t.rotation.set($(0,3),$(0,3),0),a.add(t)}for(let t=0;t<2;t++){let n=new U(new G(.5,.55,2.6,10),v3(0xb0a8b0));n.position.set(t?e.x1-3:e.x0+3,1,s+3),n.rotation.z=(t?1:-1)*.5,a.add(n)}b8(e,n,0xc8c0d0,14,{fall:!0,s:.08});break;case`dream`:for(let t=0;t<6;t++){let t=new aa;for(let e=0;e<4;e++){let n=new U(new dp($(.4,.7),12,10),y8(0xffe0f6,{emissive:6961770,roughness:1}));n.position.set(e*.5-.7,$(-.1,.2),$(-.2,.2)),t.add(n)}let n=$(e.x0+2,e.x1-2),r=$(s+1,c-1),i=$(3,4.5),o=Math.random()*6;a.add(t),e.anim.push(e=>{t.position.set(n+Math.sin(e*.3+o)*1.2,i+Math.sin(e*.8+o)*.2,r)})}b8(e,n,0xfff0a0,14,{s:.12});break;case`space`:for(let t=0;t<3;t++){let n=new U(new dp($(.8,2),24,16),y8([9087231,0xff9a7a,0xb8ffd8][t],{emissive:[1714794,5904906,1722938][t]}));n.position.set(e.x0+4+t*(o-8)/2,$(6,8),s-$(3,8)),a.add(n)}b8(e,n,0xffffff,16,{s:.07,life:3});break;case`clock`:{let t=y8(0xc89a4a,{metalness:.9,roughness:.3});for(let n=0;n<3;n++){let r=new aa,i=$(1.2,2),c=new U(new G(i,i,.25,24),t);c.rotation.x=Math.PI/2,r.add(c);for(let e=0;e<12;e++){let n=e/12*Math.PI*2,a=new U(new W(.3,.4,.25),t);a.position.set(Math.cos(n)*(i+.15),Math.sin(n)*(i+.15),0),a.rotation.z=n,r.add(a)}let l=e.x0+3+n*(o-6)/2;r.position.set(l,2.6+n%2*.8,s+.2),a.add(r);let u=(n%2?-1:1)*$(.2,.5);e.anim.push(e=>{r.rotation.z=e*u})}b8(e,n,0xffe0a0,6);break}case`throne`:{let t=y8(0xe8c860,{metalness:.9,roughness:.25});for(let n=0;n<4;n++){let r=(n<2?-1:1)*(o/2-3),i=s+3+n%2*6,c=new U(new G(.5,.55,5,14),v3(6969994));c.position.set(r,2.5,i),a.add(c);let l=new U(new fp(.55,.06,6,20),t);l.rotation.x=Math.PI/2,l.position.set(r,4.6,i),a.add(l),e.cols.push({x0:r-.6,x1:r+.6,z0:i-.6,z1:i+.6}),b3(a,r,5,i+.5,.5,e.anim)}let r=new U(new K(3,c-s),y8(7999520,{roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.02,(s+c)/2),a.add(r),b8(e,n,0xd8b0ff,10)}}if(r){let e=new ph(0xffffff,6,18,1.4);e.position.set(0,5,s+6),a.add(e)}}}function E8(e,t){let n=0,r=.5,i=1;for(let a=0;a<5;a++)n+=r*(Math.sin(e*i*.7+Math.cos(t*i*.53)*1.7)*Math.cos(t*i*.61+Math.sin(e*i*.41)*1.3)),i*=2.03,r*=.5;return n}function ex(e,t,n,r,i){let a=e.group,o=(r+i)/2,s=r-30,c=new U(new dp(300,32,20),new xp({side:1,depthWrite:!1,fog:!1,uniforms:{uT:{value:0}},vertexShader:d4,fragmentShader:`uniform float uT;varying vec3 vW;${u4}void main(){vec3 d=normalize(vW);float h=d.y;vec3 c=mix(vec3(0.93,0.95,1.0),vec3(0.36,0.6,0.94),smoothstep(0.0,0.55,h));c=mix(c,vec3(1.0,0.93,0.8),smoothstep(0.05,-0.05,h)*0.6);vec3 sd=normalize(vec3(0.5,0.42,-0.75));float s=max(0.0,dot(d,sd));c+=vec3(1.0,0.92,0.7)*(pow(s,600.0)*3.0+pow(s,12.0)*0.35);float cl=fbm(d.xz/(h+0.25)*2.2+vec2(uT*0.006,0.0));float cl2=fbm(d.xz/(h+0.25)*5.0-vec2(uT*0.01,uT*0.004));float k=smoothstep(0.5,0.78,cl*0.7+cl2*0.4)*smoothstep(0.02,0.25,h);c=mix(c,vec3(1.0,0.99,0.97)-vec3(0.08,0.06,0.02)*cl2,k*0.85);gl_FragColor=vec4(c,1.0);}`}));a.add(c),e.anim.push(e=>{c.material.uniforms.uT.value=e});let l=new K(420,420,150,150);l.rotateX(-Math.PI/2);let u=l.attributes.position,d=new Float32Array(u.count*3),f=new V;for(let e=0;e<u.count;e++){let t=u.getX(e),r=u.getZ(e)-60,i=Math.max(0,Math.hypot(t/1.3,r-o+60-60)-n*.65),a=E8(t*.03,r*.03)*3*Math.min(1,i/25)+Math.max(0,-r-120)*.08,c=Math.abs(r-s+60-60-Math.sin(t*.03)*6);a-=Math.max(0,1-c/9)*3.2,a+=Math.max(0,i-70)*.05,u.setY(e,-2.4+a);let l=E8(t*.11+3,r*.11);f.setHSL(.26+l*.03,.45+l*.1,.32+l*.06+Math.min(.1,a*.015)),c<11&&f.lerp(new V(9076836),Math.max(0,1-(c-6)/5)*.8),d.set([f.r,f.g,f.b],e*3),u.setZ(e,r)}l.setAttribute(`color`,new Co(d,3)),l.computeVertexNormals();let p=new U(l,new q({vertexColors:!0,roughness:1}));p.receiveShadow=!0,a.add(p);let m=new U(new K(420,10,120,1),new xp({transparent:!0,uniforms:{uT:{value:0}},vertexShader:d4,fragmentShader:`uniform float uT;varying vec2 vUv;varying vec3 vW;${u4}void main(){float n=fbm(vec2(vW.x*0.08-uT*0.5,vW.z*0.35));float n2=fbm(vec2(vW.x*0.3-uT*1.2,vW.z*0.9));vec3 c=mix(vec3(0.18,0.45,0.66),vec3(0.55,0.82,0.95),smoothstep(0.4,0.8,n));c+=vec3(1.0)*pow(smoothstep(0.72,0.9,n2),2.0)*0.8;float e=smoothstep(0.0,0.15,vUv.y)*smoothstep(1.0,0.85,vUv.y);gl_FragColor=vec4(c,e*0.95);}`}));{let e=m.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,e.getY(t)+Math.sin(e.getX(t)*.03)*6)}m.rotation.x=-Math.PI/2,m.position.set(0,-4.85,s),a.add(m),e.anim.push(e=>{m.material.uniforms.uT.value=e});for(let e=0;e<3;e++){let t=new K(700,90,140,18),n=t.attributes.position,i=new Float32Array(n.count*3);for(let t=0;t<n.count;t++){let r=n.getX(t),a=n.getY(t)+45,o=(Math.abs(E8(r*.012+e*7,e*3))*1.6+.35)*(55-e*12)+E8(r*.05,e)*4,s=Math.min(a,o);n.setY(t,s-8);let c=s/Math.max(1,o),l=+(s>40-e*9),u=new V(e===0?6981288:e===1?8296634:0x9ab0cc);l?u.lerp(new V(0xf4f8ff),.85):u.lerp(new V(4876890),e===2?.35*(1-c):0),i.set([u.r,u.g,u.b],t*3)}t.setAttribute(`color`,new Co(i,3));let o=new U(t,new H({vertexColors:!0,fog:!0}));o.position.set(0,-2,r-150+e*28),a.add(o)}{let t=new U(new G(14,22,34,9,3),new q({color:8026736,roughness:1,flatShading:!0}));t.position.set(-60,12,s-22),a.add(t);let n=new U(new G(15,14,3,9),y8(5933638,{roughness:1,flatShading:!0}));n.position.set(-60,30,s-22),a.add(n);let r=new U(new K(6,34),new xp({transparent:!0,uniforms:{uT:{value:0}},vertexShader:d4,fragmentShader:`uniform float uT;varying vec2 vUv;${u4}void main(){float n=fbm(vec2(vUv.x*6.0,vUv.y*3.0+uT*2.5));float e=smoothstep(0.0,0.2,vUv.x)*smoothstep(1.0,0.8,vUv.x);gl_FragColor=vec4(mix(vec3(0.7,0.88,1.0),vec3(1.0),n),e*(0.6+0.4*n));}`}));r.position.set(-56,12,s-8),r.rotation.y=.4,a.add(r),e.anim.push(e=>{r.material.uniforms.uT.value=e})}let h=y8(6965802,{roughness:1}),g=new op(1,2),_=new Su(1,2.4,9),v=new G(.18,.28,1,7),y=new yl(g,new q({roughness:1}),1100),b=new yl(_,new q({roughness:1}),660),x=new yl(v,h,220),S=0,C=0,w=0,T=new ni,E=new or,D=new B,O=new B,k=[5214014,6989898,4094522,8042586,5937734,9093216],A=(e,t)=>-2.4+(Math.abs(t-s)<10?-2:0)+E8(e*.03,(t-60)*.03)*3*Math.min(1,Math.max(0,Math.hypot(e/1.3,t-o)-n*.65)/25);for(let e=0;e<220;e++){let e=Math.random()*Math.PI*2,t=$(+n,110),r=Math.cos(e)*t,a=o+Math.sin(e)*t*.85-8;if(Math.abs(a-s)<9||a>i+6&&Math.abs(r)<n*.9)continue;let c=$(1.4,3.2)*(t>50?1.4:1),l=A(r,a),u=t<45&&Math.random()<.14;if(T.compose(D.set(r,l+c*.9,a),E.identity(),O.set(c,c*1.8,c)),x.setMatrixAt(w++,T),t<60||Math.random()<.35)for(let e=0;e<5;e++)T.compose(D.set(r+$(-.9,.9)*c,l+c*(2.3+e*.3)+$(-.3,.3)*c,a+$(-.8,.8)*c),E.identity(),O.setScalar(c*$(.8,1.25))),y.setMatrixAt(S,T),y.setColorAt(S++,u?new V(e%2?0xffc8d8:0xffb0c8):new V(k[Math.random()*k.length|0]).offsetHSL(0,0,$(-.05,.04)));else for(let e=0;e<3;e++)T.compose(D.set(r,l+c*(2+e*.95),a),E.identity(),O.set(c*(1.35-e*.32),c*(1.1-e*.15),c*(1.35-e*.32))),b.setMatrixAt(C,T),b.setColorAt(C++,new V(3038774).offsetHSL(0,0,$(-.03,.05)))}y.count=S,b.count=C,x.count=w,y.castShadow=!0,a.add(y,b,x);let j=[];for(let e=0;e<7;e++){let e=new su(new ps().setFromPoints([new B(-.6,.2,0),new B(0,0,0),new B(.6,.2,0)]),new El({color:3817552}));a.add(e),j.push(e)}e.anim.push(e=>j.forEach((t,n)=>{let i=(e*.02+n*.03)%1;t.position.set(-120+i*240+n%3*3,26+Math.sin(e+n)*.6+n%2*2,r-60-n*2);let a=Math.sin(e*8+n)*.25,o=t.geometry.attributes.position;o.setY(0,.2+a),o.setY(2,.2+a),o.needsUpdate=!0}));let ee=v3(0xb8b0a0,1),M=y8(6986314,{roughness:1}),te=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t),o=Math.ceil(i/1.4);for(let i=0;i<o;i++){if(Math.random()<.12)continue;let s=(i+.5)/o,c=$(.25,.6),l=new U(new W($(1.1,1.4),c,$(.6,.8)),ee);if(l.position.set(e+(n-e)*s,c/2-.05,t+(r-t)*s),l.rotation.y=Math.atan2(r-t,n-e)+$(-.08,.08),l.rotation.z=$(-.05,.05),a.add(l),Math.random()<.6){let e=new U(new dp(.35,8,6),M);e.scale.set($(1,1.6),.35,$(.8,1.2)),e.position.set(l.position.x+$(-.3,.3),c,l.position.z),a.add(e)}}};te(e.x0,r,e.x1,r),te(e.x0,r,e.x0,i+.5),te(e.x1,r,e.x1,i+.5);let ne=new U(new G(n*.78,n*.66,3,48,2,!0),v3(0x9a9284,2));ne.position.set(0,-1.5,o),a.add(ne);for(let[t,n,o]of[[e.x0+1.6,r+1.4,3.6],[e.x1-1.8,r+1.6,2.2],[e.x1-1.4,i-2,1.4]]){let r=new U(new G(.55,.65,o,10),ee);r.position.set(t,o/2,n),a.add(r);let i=new U(new dp(.7,10,6),M);if(i.scale.set(1,.4,1),i.position.set(t,o,n),a.add(i),e.cols.push({x0:t-.65,x1:t+.65,z0:n-.65,z1:n+.65}),o<3){let e=new U(new G(.5,.55,1.6,10),ee);e.rotation.z=Math.PI/2,e.rotation.y=$(0,3),e.position.set(t+1.3,.45,n+.5),a.add(e)}}{let t=[0xfff4f8,0xffd84a,0xff9ab8,0xb8a8ff,0xffffff,0xff7a6a],n=new yl(new op(.075,0),new q({roughness:.8,emissive:1710618}),520),s=1400,c=new yl(new Su(.045,.42,3),new q({color:5939262,roughness:1}),s),l=Array.from({length:9},()=>[$(e.x0+1,e.x1-1),$(r+1,i-.5)]);for(let e=0;e<520;e++){let[r,i]=l[e%l.length],a=r+$(-1.6,1.6),s=i+$(-1.2,1.2);Math.abs(a)<4.5&&Math.hypot(a,s-o)<6?n.setMatrixAt(e,T.makeScale(0,0,0)):(T.compose(D.set(a,.1+Math.random()*.1,s),E.identity(),O.setScalar($(.7,1.5))),n.setMatrixAt(e,T),n.setColorAt(e,new V(t[(e>>2)%t.length])))}for(let t=0;t<s;t++){let n=$(e.x0+.3,e.x1-.3),a=$(r+.3,i+.4);T.compose(D.set(n,.17,a),E.setFromEuler(new fi($(-.35,.35),0,$(-.35,.35))),O.set(1,$(.6,1.5),1)),c.setMatrixAt(t,T),c.setColorAt(t,new V(5939262).offsetHSL($(-.02,.03),0,$(-.08,.08)))}a.add(n,c),e.anim.push(e=>{c.rotation.z=Math.sin(e*1.1)*.008,c.rotation.x=Math.cos(e*.8)*.006})}{let t=new aa,n=new U(new G(.55,1,5.4,12),h);n.position.y=2.7,t.add(n);for(let e=0;e<5;e++){let n=e/5*6.28,r=new U(new Su(.35,1.8,6),h);r.position.set(Math.cos(n)*.9,.3,Math.sin(n)*.9),r.rotation.set(Math.sin(n)*1.1,0,-Math.cos(n)*1.1),t.add(r)}for(let e=0;e<3;e++){let n=new U(new G(.14,.3,2.6,7),h);n.position.set($(-1,1),4.8+e*.4,$(-.6,.6)),n.rotation.set($(-.6,.6),0,$(-1,1)),t.add(n)}for(let e=0;e<12;e++){let n=new U(new op($(1.3,2.2),2),y8([5937734,6990416,5147198,8042586][e%4],{roughness:1}));n.position.set($(-3,3),6+$(-.8,1.6),$(-2,1.6)),n.castShadow=!0,t.add(n)}t.position.set(-2.4,0,r+2),a.add(t),e.cols.push({x0:-3.4,x1:-1.4,z0:r+1,z1:r+3})}for(let t=0;t<4;t++){let n=new U(new K(2.4,16),new H({color:0xfff2c8,transparent:!0,opacity:.04,blending:2,depthWrite:!1,side:2}));n.position.set(-6+t*4.5,3.5,r+1+t*.6),n.scale.set(.7,.55,1),n.rotation.set(-.2,.3,.45),a.add(n),e.anim.push(e=>{n.material.opacity=.03+.02*Math.sin(e*.6+t*1.7)})}let re=[];for(let e=0;e<6;e++){let t=new U(new K(.28,.2),new H({color:[0xffffff,0xffe27a,0xa8d8ff][e%3],side:2,transparent:!0}));a.add(t),re.push(t)}e.anim.push(e=>re.forEach((t,r)=>{t.position.set(Math.sin(e*.3+r*2)*(n*.35),1+Math.sin(e*1.3+r)*.4,o+Math.cos(e*.23+r*1.3)*4),t.rotation.set(0,e+r,0),t.scale.x=.3+Math.abs(Math.sin(e*14+r))})),b8(e,t,0xffe6f0,6,{vx:1.2,y0:1,y1:5,s:.12,life:5}),b8(e,t,0xffffff,3,{vx:.6,y0:.4,y1:3,s:.08,life:6});let ie=new gh(0xfff0d8,1.1);ie.position.set(14,22,6),a.add(ie);let ae=new Em(0xcfe4ff,5929530,.5);a.add(ae)}var tx=class{R;fx;ui=new wb;W;mode=`boot`;spots=[];floor=1;roomIdx=0;roomsPer=2;cleared=!1;busy=!1;treeOpen=!1;paused=!1;pet=null;petA=null;petX=0;petZ=0;petT=0;trial=null;titleT=0;dummySh;trophyMeshes=[];async boot(){X.init(),o.load(),Object.assign(X.K,o.d.settings.keys||{}),yb();let e=document.createElement(`div`);e.className=`title`,e.innerHTML=`<div class="press" style="animation:none">読み込み中… <span id="ldp">0</span>%</div>`,document.body.appendChild(e),await c.load(`./`),await v2.init(e=>{document.getElementById(`ldp`).textContent=String(Math.round(e*100))}),e.remove(),this.R=new l3(document.getElementById(`view`)),this.fx=new f3(this.R),this.W=new v8(this.R,this.fx,this.ui);let t=document.createElement(`div`);t.className=`vignette`,document.body.appendChild(t),this.dummySh=rb(),this.W.onKillCb=e=>this.onKill(e),this.W.onHeroDeadCb=()=>this.onDead(),this.buildLobby(),this.W.hero=new _8(this.W),this.W.hero.x=0,this.W.hero.z=4,this.W.hero.lock=!0,this.W.hero.a.place(0,0,4,!1),this.mode=`title`,this.ui.title(async()=>{o.d.seenIntro||(await x4(),o.d.seenIntro=!0,o.write()),this.enterLobby(!0)});let n=performance.now(),r=e=>{let t=Math.min(.05,(e-n)/1e3);n=e,this.frame(t),requestAnimationFrame(r)};requestAnimationFrame(r)}lobbyDoor=null;guideA=null;buildLobby(){this.W.clearEntities(),this.W.room&&this.R.scene.remove(this.W.room.group),this.spots=[];let e=[o.d.runs>0,o.d.bestFloor>=10,o.d.bestFloor>=50,o.d.hasKey,o.d.roofClear,o.d.bestBase>=50,o.d.bestBase>=100,o.d.bestEndless>=30,o.d.kills>=1e3],t=w6(this.fx,{firstClear:o.d.roofClear||o.d.bestFloor>=100,hasKey:o.d.hasKey,trophies:e}),n=t.R;this.W.room=n,this.R.scene.add(n.group),this.R.scene.fog=new ma(723480,60,120),this.lobbyDoor=t.door,this.R.fitRoom(n.x0,n.x1,n.z0,n.z1,5),this.guideA=t.guide,this.spots.push({x:0,z:n.z0+3.4,r:2.8,label:`塔へ挑む`,act:()=>this.askEnter()}),this.spots.push({x:10.6,z:-2.8,r:1.9,label:`エンドレスの門`,act:async()=>{!o.d.roofClear&&o.d.bestFloor<100?this.ui.dialog(`封じられた門`,[`石の輪は地に落ち、鎖で縛られている。`,`塔の頂にたどり着いた者だけが、この門を目覚めさせられるらしい。`]):await this.ui.dialog(`エンドレスの門`,[`石の輪が静かに回り、終わりのない塔へ続く渦が開いている。`,`5層ごとにテーマが変わり、敵はどこまでも強くなる。最高記録: ${o.d.bestEndless}層`,`渦に飛びこむ?`],[`飛びこむ`,`やめておく`])===0&&await this.chooseWeapon()&&this.enterTower(`endless`)}}),this.spots.push({x:-10.5,z:-1.2,r:1.9,label:`地下への階段`,act:async()=>{o.d.hasKey?await this.ui.dialog(`地下への階段`,[`封印は解けている。冷たい風が下から吹き上がってくる。`,`地下は塔の影。敵は見慣れた姿でも、ずっと強い。最高記録: 地下${o.d.bestBase}層`,`地下へ降りる?`],[`降りる`,`やめておく`])===0&&await this.chooseWeapon()&&this.enterTower(`basement`):this.ui.dialog(`封じられた階段`,[`鉄格子の上で、紫の封印がゆっくり回っている。`,`錠前がついている。鍵があれば開きそうだ。`])}}),this.spots.push({x:14.6,z:2.4,r:2.6,label:`トロフィー`,act:()=>this.ui.dialog(`トロフィー棚`,[`到達した最高の層: 第${o.d.bestFloor}層 / 挑戦した回数: ${o.d.runs}回 / 倒した敵: ${o.d.kills}体`,`集めたトロフィー: ${e.filter(Boolean).length} / ${e.length}`,`地下の最高: 地下${o.d.bestBase}層 / エンドレスの最高: ${o.d.bestEndless}層`,`金色に輝く杯が増えるほど、塔はあなたを覚えていく。`])}),this.spots.push({x:-4.4,z:-1.2,r:1.75,label:`案内人ミルラ`,act:()=>this.talkGuide()}),this.spots.push({x:-14.6,z:2.4,r:1.6,label:`古い肖像画`,act:()=>this.ui.dialog(`古い肖像画`,o.d.roofClear?[`頂で眠っていた人の、若いころの姿だ。`,`今は、あの草原で風に吹かれているのだろう。`]:[`色あせた肖像画。剣を携えた若者が描かれている。`,`札には「頂に立った者」とだけ記されている。`,`……この人は、まだどこかにいるのだろうか。`])})}trainRacks=[];buildTraining(){this.W.clearEntities(),this.W.room&&this.R.scene.remove(this.W.room.group),this.spots=[];let e={};for(let t of ub)e[t.id]=t.name;let t=eb(this.fx,e,_b(o.d.weapons).map(e=>e.id)),n=t.R;this.W.room=n,this.R.scene.add(n.group),this.guideA=t.guide,n.anim.push(e=>{for(let n of t.racks){let t=this.W.hero.w.id===n.id;n.light.intensity=t?9+Math.sin(e*4)*2:2.5,n.light.color.set(t?0xfff0b0:0xffd8a0),n.g.position.y=.15+(t?.08+Math.sin(e*2.4)*.05:0)}}),this.trainRacks=t.racks,this.R.scene.fog=new ma(723480,60,120),this.R.fitRoom(n.x0,n.x1,n.z0,n.z1,4);for(let[e,t]of[[-7.6,-1.8],[-4.4,-3.4],[-6.8,-5]]){let r=new c8(this.W,{id:`dummy`,name:`訓練の的`,sheet:`dummy`,hp:99999,atk:0,spd:0,r:.55,scale:.82,ai:`static`,moves:[],col:0xffe0a0,sp:0},e,t);this.W.enemies.push(r),n.cols.push({x0:e-.4,x1:e+.4,z0:t-.3,z1:t+.3})}for(let n of t.racks)this.spots.push({x:n.x,z:n.z+.5,r:1.5,label:(e[n.id]||n.id)+`を持つ`,when:()=>this.W.hero.w.id!==n.id,act:()=>{this.W.hero.setWeapon(n.id),this.fx.pillar(this.W.hero.x,this.W.hero.z,this.W.hero.w.col),Y.play(`unlock`),this.ui.toast(`${e[n.id]} に持ち替えた`)}});this.spots.push({x:n.x0+2.6,z:-.7,r:1.75,label:`案内人ミルラ`,act:()=>this.talkGuideTrain()}),this.spots.push({x:n.x0+.4,z:1.5,r:1.7,label:`拠点へ戻る`,act:()=>this.enterLobby()})}async talkGuideTrain(){await this.ui.dialog(`案内人ミルラ`,[`ここは訓練場。人形は何度でも起き上がるよ。`,`奥の棚に近づけば、武器を持ち替えられる。溜め攻撃も試してみて。`],[`拠点に戻る`,`もう少し練習する`])===0&&this.enterLobby()}enterTraining(){this.ui.wipe(()=>{this.mode=`train`,this.buildTraining();let e=this.W.hero;e.x=this.W.room.x0+2.4,e.z=1.5,e.state=`free`,e.lock=!1,this.R.follow(e.x,e.z,1,!0),this.ui.setFloor(`訓練場`,`武器を試す場所`)}).then(()=>this.ui.banner(`訓練場`,`TRAINING GROUND`))}async talkGuide(){let e=await this.ui.dialog(`案内人ミルラ`,[`ようこそ、ひまつぶしの塔へ。わたしはミルラ。`,`何を聞きたい?`],[`訓練場へ連れて行って`,`遊び方`,`武器のこと`,`強化ツリー`,`お供ペット`,`なんでもない`]);if(e===0){await this.ui.dialog(`案内人ミルラ`,[`いいよ。ランタンについてきて。`]),this.enterTraining();return}let t=[[n.mobile?`左側をなぞると歩ける。右下の大きなボタンで攻撃、長押しで溜め攻撃。`:`WASDで歩いて、Jかクリックで攻撃。長押しすると溜め攻撃になる。`,n.mobile?`「回避」で素早く身をかわせる。かわしている間は攻撃が当たらない。`:`Spaceで回避。かわしている間は攻撃が当たらない。`,`部屋の敵を全部倒すと、奥の門が開く。`],[`最初から使える武器は、剣・双短剣・槍・弓・機巧・大鎚・杖・筆の8つ。`,`塔を登るほど、新しい武器が見つかるはず。`,`訓練場の棚で持ち替えて、人形で試してみて。わたしに声をかければ連れて行くよ。`],[`敵を倒すと「強化ポイント」が貯まる。`,n.mobile?`右上の✦で強化ツリーを開いて、光る線をたどって力を広げよう。`:`Tabで強化ツリーを開いて、光る線をたどって力を広げよう。`],[`塔に入るとき、お供のペットが一匹ついてくる。`,`どの子が来るかは塔が決める。登るほど、その子は自分で強くなっていく。`,`ペットは全部で12匹。いつか全員に会えるといいね。`]];e>=1&&e<5&&await this.ui.dialog(`案内人ミルラ`,t[e-1])}async askEnter(){await this.ui.dialog(`塔の入口`,[`重い扉の向こうに、果てしない階段が続いている。`,`塔に挑む?`],[`挑む`,`まだ準備する`])===0&&await this.chooseWeapon()&&(this.busy=!0,Y.play(`door`),this.R.shake=.25,await new Promise(e=>this.lobbyDoor?this.lobbyDoor.open(e):e()),this.busy=!1,this.enterTower())}enterLobby(e=!1){this.ui.wipe(()=>{this.mode=`lobby`,this.buildLobby();let e=this.W.hero;e.x=0,e.z=4,e.state=`free`,e.hp=e.maxHp,e.lock=!1,e.refresh(),this.ui.hud||this.ui.makeHud(),this.ui.hud.style.display=``,this.ui.setFloor(`拠点ロビー`,o.d.title?`称号「`+o.d.title+`」`:`塔の入口`),this.ui.setBoss(null),this.setPet(null),this.R.follow(e.x,e.z,1,!0),l4.play(`lobby`)}).then(()=>{e&&this.ui.banner(`拠点ロビー`,`THE ENTRANCE HALL`)})}run={kind:`tower`,floor:1,room:0,rooms:3};get RS(){return v2.roster}biomeOf(e){let t=this.RS;return this.run.kind===`endless`?t.biomes[Math.floor((e-1)/5)%12]:this.run.kind===`basement`?t.biomes.find(n=>n.id===t.basement[e].biome):e>100?t.biomes.find(e=>e.id===`throne`):t.biomes.find(n=>n.id===t.floors[e].biome)}floorPlan(e){let t=this.RS;if(e>100&&this.run.kind===`tower`)return{rooms:[],guard:`roof`};if(this.run.kind===`basement`)return t.basement[e];if(this.run.kind===`tower`)return t.floors[e];let n=this.biomeOf(e),r=Object.values(t.enemies).filter(e=>!e.boss&&!e.basement&&e.id.startsWith(n.id+`_`)),i=Object.values(t.enemies).filter(e=>e.boss&&!e.basement&&e.id!==`roof`&&e.id!==`g100`),a=e=>r[Math.random()*r.length|0]?.id,o=Math.min(10,4+Math.floor(e/6));return{rooms:[0,1].map(()=>({form:[`line`,`circle`,`pincer`,`wedge`,`scatter`,`guard`][Math.random()*6|0],waves:[Array.from({length:o},a),Array.from({length:Math.max(2,o-2)},a)]})),guard:e%5==0?i[Math.random()*i.length|0].id:null}}edef(e){return this.RS.enemies[e]}async playIntro(){this.paused=!0,await x4(),this.paused=!1,(this.mode===`lobby`||this.mode===`train`)&&l4.play((this.mode,`lobby`))}async chooseWeapon(){let e=await this.ui.weaponSelect(_b(o.d.weapons).map(e=>e.id),o.d.weapon,e=>this.W.hero.ensureWeapon(e));return e?(await this.W.hero.setWeapon(e),!0):!1}async enterTower(e=`tower`){let t=mb[Math.random()*mb.length|0];o.d.pet=t.id,o.d.runs++,o.d.firstClear=!0,o.d.petsMet.includes(t.id)||o.d.petsMet.push(t.id),o.write(),await this.ui.petCard(t),this.run={kind:e,floor:1,room:0,rooms:3},this.floor=1,this.roomIdx=0,this.W.hero.refresh(),this.W.hero.hp=this.W.hero.maxHp,this.petLv=0,this.petBranch=-1;let n=o.d.mem;this.W.memory={dodges:0,hits:0,dodgeRate:n.dodge*.6,ranged:!1,far:n.far*.3,near:n.near*.3},await this.ui.wipe(async()=>{this.mode=`tower`,this.setPet(t),await this.buildTowerRoom()}),this.floorBanner()}floorBanner(){let e=this.biomeOf(this.run.floor),t=this.run.kind,n=t===`basement`?`地下${this.run.floor}層`:t===`endless`?`果てなき${this.run.floor}層`:this.run.floor>100?`屋上`:`第${this.run.floor}層`;this.ui.banner(n,e.name)}setPet(e){this.pet=e,this.ui.setPet(e),this.petA&&=(this.petA.dispose(),null),e&&(this.petA=new S2(v2.sheets[`pet_`+e.id],this.R.scene,.82),this.petA.play(`walk`),this.petX=this.W.hero.x-1,this.petZ=this.W.hero.z)}isGuardRoom(){return this.run.room===this.run.rooms-1}async buildTowerRoom(){let e=this.run.floor,t=this.biomeOf(e),n=this.floorPlan(e),r=this.isGuardRoom()?n.guard:null,i=e>100&&this.run.kind===`tower`;n.rooms.length||(this.run.room=this.run.rooms-1);let a=new Set;for(let e of n.rooms)for(let t of e.waves)for(let e of t)a.add(e);n.guard&&a.add(n.guard);let o=[...a].map(e=>this.edef(e)?.sheet).filter(Boolean);for(let e of a)for(let t of this.edef(e)?.moves||[])if(t.kind===`summon`&&t.type){let e=this.summonDefOf(t.type);e&&o.push(e.sheet)}await Promise.all([v2.field(i?`b_summit`:t.field),v2.sheetsFor(o),i?this.loadExHero():Promise.resolve()]),this.W.clearEntities(),this.R.scene.remove(this.W.room.group),this.spots=[],this.cleared=!1,this.trial=null,this.waveIdx=0;let s=!!r||i,c=s?34:26+(Math.random()*3|0)*2,l=s?22:16+(Math.random()*2|0)*2,u=this.run.kind===`basement`,d=x3(c,l,{gap:s?void 0:{x0:-1.7,x1:1.7,y1:4.4},noWalls:i,set:i?`b_summit`:t.field,tint:u?0x9a90c8:i?0xffffff:t.tint,amb:i?1.1:(t.amb??.7)*(u?.7:1),shadow:!0,nscale:2.2,torches:i?[]:void 0});this.W.room=d,this.R.scene.add(d.group);for(let e of d.lights)e.color.set(u?0x9a7aff:t.torch);if(this.R.fitRoom(d.x0,d.x1,d.z0,d.z1,4),this.R.scene.fog=i?new ma(0xcfe4ff,70,220):new ma(t.fog,60,120),this.R.scene.background=new V(i?0xbcd8ff:t.fog),T8(d,i?`summit`:t.id,this.fx,s,i),!s&&Math.random()<.7){let e=Math.random()*3|0;for(let t=0;t<e;t++)S3(d,(Math.random()<.5?-1:1)*(4+Math.random()*(c/2-9)),d.z0+3+Math.random()*(l-9),.55)}if(s)d.door=void 0;else{w3(d,t.field,3.4,4.4,8,u?0x9a5aff:t.torch);let e=C3(d,0,d.z0+.7,3.4,4.4,1706554,u?0x9a5aff:0xa88bff,!1);d.door={x:0,z:d.z0+1.6,open:!1,mesh:e.group,mat:e.mat}}let f=this.W.hero;f.x=0,f.z=d.z1-1.5,f.state=`free`,this.R.follow(f.x,f.z,1,!0),this.petX=f.x-1,this.petZ=f.z,this.W.floor=e,this.floor=e,this.W.endless=this.run.kind===`endless`?e:0,this.W.summonDef=e=>this.summonDefOf(e);let p=this.run.kind===`basement`?`地下${e}層`:this.run.kind===`endless`?`果てなき${e}層`:i?`屋上`:`第${e}層`;this.ui.setFloor(p,`${i?`天つ風の頂`:t.name}　・　${s?`主の間`:`部屋 ${this.run.room+1} / ${this.run.rooms-1}`}`),this.ui.setBoss(null),l4.play(s?i?`rest`:e===100||this.run.kind===`basement`&&e===100?`final`:`boss`:t.bgm||`dungeon`),s&&i?this.restingHero():s?setTimeout(()=>this.spawnGuard(r),900):this.run.room>0&&Math.random()<.3?this.makeTrial(d):setTimeout(()=>this.spawnWave(),700)}restingHero(){let e=this.edef(`roof`),t=this.W.room,n=new c8(this.W,e,0,t.z0+4.2);n.state=`rest`,n.fx=0,n.fz=1,this.W.enemies.push(n),this.waveLeft=1,this.spots.push({x:0,z:t.z0+5.2,r:2.2,label:`眠る人に近づく`,when:()=>n.state===`rest`,act:async()=>{await this.ui.dialog(`???`,[`……ああ、とうとう来たのか。`,`昔、わたしもここまで登った。退屈から逃げるように、ずっと。`,`ここは静かでいい。風と、川の音だけがある。`],[`あなたは?`]),await this.ui.dialog(`元英雄 アステル`,[`名前なんて、もう誰も呼ばないよ。`,`さあ、最後に少しだけ付き合ってくれ。きみの剣が、退屈を斬れるかどうか。`]),n.state=`chase`,n.t=0,n.gcd=1.2,this.ui.banner(`元英雄 アステル`,`頂で待っていた人`),l4.play(`summit`),this.fx.flash(.3)}})}summonDefOf(e){let t=this.biomeOf(this.run.floor),n=this.RS.enemies,r=Object.values(n).filter(t=>t.base===e&&!t.boss&&!!t.basement==(this.run.kind===`basement`));return r.find(e=>e.id.startsWith(t.id))||r[0]||null}waveIdx=0;waveLeft=0;formPos(e,t,n){let r=this.W.room;this.W.hero;let i=(r.z0+r.z1)/2-1.5,a=r.w-6,o=r.d*.5;switch(e){case`line`:return[-a/2+a*(n+.5)/t,r.z0+3.2];case`circle`:{let e=n/t*Math.PI*2;return[0+Math.cos(e)*Math.min(6,a/2),i+Math.sin(e)*Math.min(4,o/2)]}case`pincer`:return[(n%2?1:-1)*(a/2-1),i-2+Math.floor(n/2)*1.6];case`wedge`:{let e=Math.ceil(n/2);return[(n%2?1:-1)*e*1.6,r.z0+2.6+e*1.3]}case`guard`:{let e=n>=Math.ceil(t/2);return[(-a/2+a*((e?n-Math.ceil(t/2):n)+.5)/Math.ceil(t/2))*.8,e?r.z0+2.6:r.z0+5.2]}default:return[(Math.random()-.5)*a,r.z0+3+Math.random()*o]}}spawnWave(){if(this.mode!==`tower`)return;let e=this.floorPlan(this.run.floor),t=e.rooms[Math.min(e.rooms.length-1,this.run.room)];if(!t){this.roomClear();return}let n=t.waves[this.waveIdx]||[];this.W.formMode=t.form===`pincer`||t.form===`circle`,this.waveIdx>0&&this.ui.toast(`第${this.waveIdx+1}波`),n.forEach((e,r)=>setTimeout(()=>{if(this.mode!==`tower`)return;let i=this.edef(e);if(!i){this.waveLeft--;return}let[a,o]=this.formPos(t.form,n.length,r);this.W.enemies.push(new c8(this.W,i,a,o))},300+r*220)),this.waveLeft=n.length}spawnGuard(e){if(this.mode!==`tower`)return;let t=this.edef(e),n=this.W.room;this.fx.flash(.4),this.R.shake=.6,this.W.enemies.push(new c8(this.W,t,0,n.z0+6)),this.waveLeft=1,this.ui.banner(t.name,this.run.floor>100?`塔の頂に立つ者`:t.id===`g100`?`塔を治める者`:t.id===`bg100`?`塔の根に巣食うもの`:`${this.run.kind===`basement`?`地下`:`第`}${this.run.floor}層の主`),Y.play(`slam`)}petLv=0;petBranch=-1;makeTrial(e){let t=new aa,n=new U(new G(1.1,1.3,.5,8),g3(0xb8b0d8));n.position.y=.25,t.add(n);let r=new U(new sp(.6),new q({color:0xffd25a,emissive:0xaa6a10,metalness:.3,roughness:.2}));r.position.y=1.6,t.add(r);let i=new ph(0xffd25a,8,7,1.6);i.position.y=1.6,t.add(i);let a=(e.z0+e.z1)/2;t.position.set(0,0,a),e.group.add(t),e.cols.push({x0:-1.1,x1:1.1,z0:a-1.1,z1:a+1.1}),e.anim.push(e=>{r.rotation.y=e*1.5,r.position.y=1.6+Math.sin(e*2)*.15});let o=[{id:`time`,name:`制限時間`,desc:`25秒以内に全ての敵を倒す`},{id:`nohit`,name:`無傷の誓い`,desc:`攻撃を3回受ける前に全ての敵を倒す`},{id:`nodash`,name:`不動の構え`,desc:`回避を使わずに全ての敵を倒す`}],s=o[Math.random()*o.length|0];this.openDoor(!0),this.ui.toast(`試練の部屋`),this.spots.push({x:0,z:a+1.9,r:1.8,label:`試練の装置を起動`,when:()=>!this.trial,act:async()=>{await this.ui.dialog(`試練の装置`,[`試練「${s.name}」 ― ${s.desc}。`,`成功すれば大きな報酬。失敗すれば何も得られない。`,`起動する?`],[`起動する`,`やめておく`])===0&&(this.trial={k:s,t:0,hits:0,dodges:0,hp0:this.W.hero.hp,done:!1},this.closeDoor(),r.material.color.set(0xff5a5a),i.color.set(0xff5a5a),this.fx.pillar(0,a,0xff5a5a),Y.play(`slam`),this.waveIdx=1,this.spawnWave(),this.ui.banner(s.name,s.desc))}})}trialFail(e){this.trial&&!this.trial.done&&(this.trial.done=!0,this.ui.banner(`試練 失敗`,e),Y.play(`hurt`))}openDoor(e=!1){let t=this.W.room.door;t&&!t.open&&(t.open=!0,t.mat.uniforms.uOn.value=1,e||(this.fx.pillar(t.x,t.z-.6,0xa88bff),Y.play(`door`),this.ui.toast(`奥の門が開いた`)))}closeDoor(){let e=this.W.room.door;e&&(e.open=!1,e.mat.uniforms.uOn.value=0)}onKill(e){if(e.d.id===`dummy`)return;o.d.kills++,o.d.dex[e.d.id]=(o.d.dex[e.d.id]||0)+1;let t=Math.max(1,Math.round(e.d.sp*this.W.hero.st.sp*(this.pet?.id===`kogane`&&this.petBranch===0?1.3:1)));if(o.d.sp+=t,c.addPts(this.W.hero.w.id,e.boss?6:(e.d.tier||0)>=2?2:1),this.W.stat(`kill_`+this.W.hero.w.id,1),e.boss&&this.W.stat(`boss`,1),o.write(),this.mode===`tower`&&!e.parentSummon){if(this.waveLeft--,e.boss&&this.isGuardRoom()){this.W.enemies.forEach(t=>{t!==e&&t.state!==`dying`&&t.die()}),this.ui.setBoss(null);let t=this.run.kind===`tower`&&this.run.floor>100;e.quiet=t,e.fallDir=e.x>this.W.hero.x?-1:1,this.R.focus={x:e.x,z:e.z,zoom:(this.R.fixed?.zoom||1)*(t?.7:.62),k:0,tk:1},t||(this.slowmo=1.1,this.fx.flash(.8)),this.W.hero.inv=99,setTimeout(()=>this.guardDown(e),t?6200:3800)}else if(this.W.enemies.filter(t=>t.state!==`dying`&&t!==e&&!t.parentSummon).length===0&&this.waveLeft<=0&&!this.cleared){let e=this.floorPlan(this.run.floor).rooms[this.run.room];!this.trial&&e&&this.waveIdx<e.waves.length-1?(this.waveIdx++,setTimeout(()=>this.spawnWave(),900)):setTimeout(()=>this.roomClear(),600)}}}achT=3;slowmo=0;stairs=null;async guardDown(e){let t=this.run.floor,n=this.W.hero;this.cleared=!0;let r=this.run.kind===`tower`&&t>100,i=e.d.id===`g100`||e.d.id===`bg100`||r||t%10==0;r?(this.ui.quiet(),await new Promise(e=>setTimeout(e,2600)),this.R.focus&&(this.R.focus.tk=0),n.inv=0):(this.ui.defeat(e.d.name,i),await new Promise(e=>setTimeout(e,i?2200:1600))),this.R.focus&&(this.R.focus.tk=0),n.inv=0,l4.play(r?`rest`:this.biomeOf(t).bgm||`dungeon`),n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*.35));let a=Math.round(10+t*2);o.d.sp+=a;let s=[r?`${e.d.name}は、静かに目を閉じた。`:`${e.d.name}を倒した！`,`強化ポイント +${a}・体力が回復した`];if(this.run.kind===`tower`){let e=gb.find(e=>e.floor===t&&!o.d.weapons.includes(e.id));e&&(o.d.weapons.push(e.id),s.push(`新しい武器「${e.name}」を手に入れた！ 塔に入るときに選べる。`)),t===100&&!o.d.hasKey&&(o.d.hasKey=!0,s.push(`王の玉座の下から、古びた鍵が転がり出た。どこかの錠前に合いそうだ。`,`玉座の奥に、屋上へ続く階段が現れた…`)),t>=100&&(o.d.bestFloor=100),r&&(o.d.roofClear=!0,o.d.weapons.includes(`hero`)||(o.d.weapons.push(`hero`),s.push(`元英雄の剣が、あなたの手に残った。「英雄剣」を受け継いだ。`)))}this.run.kind===`basement`&&(o.d.bestBase=Math.max(o.d.bestBase,t)),this.run.kind===`endless`&&(o.d.bestEndless=Math.max(o.d.bestEndless,t)),o.write(),await this.ui.dialog(`ごほうび`,s),r?(await this.ui.dialog(`頂`,[`風が草をゆらしている。遠くで川が光っている。`,`ひまつぶしの塔、制覇――。`,`(地下への錠前と、エンドレスの門が目を覚ました)`]),this.enterLobby()):this.run.kind===`basement`&&t>=100?(await this.ui.dialog(`地下100層`,[`塔の根は静かになった。`,`地下の塔、制覇。`]),this.enterLobby()):this.spawnStairs()}spawnStairs(){let e=this.W.room,t=new aa,n=v3(0xe8e0f0,1),r=e.z0+3,i=[];for(let e=0;e<7;e++){let r=Z(2.6-e*.05,.3,.8,n,0,0,0,t);r.userData.ty=.15+e*.34,r.position.set(0,-1-e*.3,-e*.7),i.push(r)}let a=new U(new G(1.6,1.6,8,24,1,!0),new H({color:0xfff0c0,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}));a.position.set(0,4,-2.1),t.add(a);let o=new ph(0xffe8b0,0,12,1.4);o.position.set(0,3,-1),t.add(o),t.position.set(0,0,r),e.group.add(t),this.fx.shock(0,r,4,0xffe8b0),this.R.shake=.4,Y.play(`door`);let s=0;e.anim.push((e,t)=>{s+=t,i.forEach((e,t)=>{let n=Math.min(1,Math.max(0,(s-t*.12)/.5));e.position.y=-1-t*.3+(e.userData.ty+1+t*.3)*(1-(1-n)**3)}),a.material.opacity=Math.min(.25,s*.2)*(.8+.2*Math.sin(e*3)),o.intensity=Math.min(14,s*10),Math.random()<.4&&this.fx.p.emit({x:(Math.random()-.5)*2.6,y:.2,z:r-Math.random()*4,vy:2,c:new V(0xfff0c0),s:.15,life:1})}),e.cols.push({x0:-1.4,x1:1.4,z0:r-4.8,z1:r-.6}),this.stairs={x:0,z:r+.4,ready:!0},this.ui.toast(`上へ続く階段が現れた`)}roomClear(){if(this.cleared)return;this.cleared=!0;let e=this.W.hero;if(e.st.regen&&(e.hp=Math.min(e.maxHp,e.hp+e.st.regen)),this.trial&&!this.trial.done){this.trial.done=!0;let t=12+this.floor*3;o.d.sp+=t,e.hp=Math.min(e.maxHp,e.hp+30),o.write(),this.ui.banner(`試練 達成`,`強化ポイント +${t}・体力回復`),this.fx.pillar(e.x,e.z,0xffd25a),Y.play(`unlock`)}this.pet?.id===`kogane`&&this.petBranch===1&&(e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*.1)),this.fx.sparks(e.x,1.2,e.z,0x9aff9a,12,3)),this.openDoor()}async nextRoom(e=!1){if(this.busy)return;this.busy=!0;let t=this.W.hero;t.lock=!0,t.state=`free`;let n=e?this.W.room.z0-1:this.W.room.z0-3,r=t.x,i=t.z;await new Promise(a=>{let o=0,s=e?1.1:.8;this.W.room.anim.push((c,l)=>{o+=l;let u=Math.min(1,o/s);t.x=r+(0-r)*u,t.z=i+(n-i)*u,t.dir=`b`,t.a.play(t.w.id+`|walk_b`),t.a.place(t.x,e?u*2.2:0,t.z,!1),t.a.mat.uniforms.uOpacity.value=1-Math.max(0,u-.5)*2,u>=1&&o<99&&(o=999,a())})}),this.run.room++;let a=!1;this.run.room>=this.run.rooms&&(this.run.room=0,this.run.floor++,a=!0,this.run.kind===`tower`&&(o.d.bestFloor=Math.max(o.d.bestFloor,Math.min(100,this.run.floor))),o.write(),this.petGrow());let s=async()=>{this.stairs=null,await this.buildTowerRoom(),t.a.mat.uniforms.uOpacity.value=1};a?await this.ui.climb(this.floorLabel(this.run.floor-1),this.floorLabel(this.run.floor),this.biomeOf(this.run.floor).name,s):await this.ui.slide(s);let c=this.W.room;t.x=0,t.z=c.z1+1.5,t.lock=!0,await new Promise(e=>{let n=0;c.anim.push((r,i)=>{n+=i;let a=Math.min(1,n/.6);t.z=c.z1+1.5-3*a,t.dir=`b`,t.a.play(t.w.id+`|walk_b`),a>=1&&n<99&&(n=999,e())})}),t.lock=!1,a&&this.floorBanner(),this.busy=!1}floorLabel(e){let t=this.run.kind;return t===`basement`?`地下${e}層`:t===`endless`?`果てなき${e}層`:e>100?`頂`:`第${e}層`}petGrow(){if(!this.pet)return;this.petLv++;let e=this.pet;if(this.petBranch<0&&this.petLv>=4){let t=this.W.memory,n=this.W.hero.hp<this.W.hero.maxHp*.5,r=+(t.far>t.near);n&&(r=2),Math.random()<.25&&(r=Math.random()*3|0),this.petBranch=r,this.ui.banner(`${e.name}が育った`,`「${e.branches[r]}」の道へ`),this.fx.pillar(this.petX,this.petZ,new V(e.col).getHex()),Y.play(`unlock`)}else this.petLv%10==0&&this.ui.toast(`${e.name}の力が強くなった (Lv.${this.petLv+1})`)}onDead(){setTimeout(async()=>{let e=this.run.kind;this.ui.banner(`力尽きた`,`${e===`basement`?`地下`:e===`endless`?`果てなき`:`第`}${this.run.floor}層まで到達`);let t=this.W.memory,n=o.d.mem;n.dodge=n.dodge*.7+Math.min(1,t.dodgeRate)*.3,n.far=n.far*.7+t.far*.3,n.near=n.near*.7+t.near*.3,n.runs++,e===`tower`&&(o.d.bestFloor=Math.max(o.d.bestFloor,this.run.floor)),e===`basement`&&(o.d.bestBase=Math.max(o.d.bestBase,this.run.floor)),e===`endless`&&(o.d.bestEndless=Math.max(o.d.bestEndless,this.run.floor)),o.write(),setTimeout(()=>this.enterLobby(),2200)},600)}exReady=!1;async loadExHero(){v2.sheets.exhero||await v2.atlas(`exhero`,`exhero`).catch(()=>{})}frame(e){let t=this.W;if(!t)return;let n=e;this.fx.hitstop>0&&(this.fx.hitstop-=e,n=e*.08),this.slowmo>0&&(this.slowmo-=e,n*=.22);let r=this.ui.modal||this.ui.dlgOpen||this.treeOpen||this.busy;if(this.mode===`title`){this.titleT+=e;let n=this.titleT*.12;this.R.camTarget.set(Math.sin(n)*3,0,-6),this.R.cam.position.set(Math.sin(n)*8,4.6,1+Math.cos(n)*2),this.R.cam.lookAt(0,3.4,-12);for(let n of t.room.anim)n(this.titleT,e);t.time+=e;for(let n of t.enemies)n.update(e);this.fx.update(e),this.R.render(),X.endFrame();return}if(t.hero.lock=r,r||(X.hit(`Escape`,X.K.menu,`menu`)?this.ui.settings({weapons:this.mode===`lobby`||this.mode===`train`,onWeapon:e=>this.W.hero.setWeapon(e),owned:_b(o.d.weapons).map(e=>e.id),onTitle:()=>location.reload(),onPets:()=>this.ui.petList(o.d.petsMet),onDex:()=>this.ui.dex(v2.roster)}):X.hit(X.K.tree,`treeBtn`)&&(this.treeOpen=!0,a8(()=>this.W.hero.refresh(),()=>{this.treeOpen=!1}))),!r&&t.hero.state===`free`&&X.attackHit()){let e=null,n=1e9;for(let r of this.spots){let i=Math.hypot(t.hero.x-r.x,t.hero.z-r.z);(!r.when||r.when())&&i<r.r&&i<n&&(e=r,n=i)}let r=t.enemies.some(e=>e.d.id!==`dummy`&&e.state!==`dying`&&Math.hypot(e.x-t.hero.x,e.z-t.hero.z)<4.5);e&&!r&&(X.eatAttack(),Y.play(`ui`),this.ui.prompt(null),e.act())}if(r&&this.mode!==`tower`||t.update(r&&this.mode!==`tower`?0:r?n*0:n),r){t.time+=e;for(let n of t.room.anim)n(t.time,e)}if(this.petA&&this.pet){let n=t.hero,i=n.x-n.fx*1.2-.6,a=n.z-n.fz*1.2+.4,o=Math.hypot(i-this.petX,a-this.petZ),s=Math.min(1,e*4);this.petX+=(i-this.petX)*s,this.petZ+=(a-this.petZ)*s,this.petT+=e,this.petA.play(o>.3?`walk`:`idle`),this.petA.update(e),this.petA.place(this.petX,0,this.petZ,i<this.petX-.05),this.mode===`tower`&&!r&&this.petAct(e)}if(this.trial&&!this.trial.done){let n=this.trial;n.t+=e,t.hero.hp<n.hp0&&(n.hits++,n.hp0=t.hero.hp),t.hero.state===`dodge`&&(n.dodged=!0),n.k.id===`time`&&n.t>25&&this.trialFail(`時間切れ`),n.k.id===`nohit`&&n.hits>=3&&this.trialFail(`3回攻撃を受けた`),n.k.id===`nodash`&&n.dodged&&this.trialFail(`回避を使った`),n.done&&this.cleared}let i=null,a=1e9;if(!r)for(let e of this.spots){let n=Math.hypot(t.hero.x-e.x,t.hero.z-e.z);(!e.when||e.when())&&n<e.r&&n<a&&(i=e,a=n)}if(this.mode===`tower`&&t.room.door?.open&&!this.busy&&(this.cleared||this.trial===null)&&Math.hypot(t.hero.x-t.room.door.x,t.hero.z-t.room.door.z)<1.3&&this.nextRoom(),this.mode===`tower`&&this.stairs&&!this.busy&&Math.abs(t.hero.x-this.stairs.x)<1.5&&Math.abs(t.hero.z-this.stairs.z)<1.2&&this.nextRoom(!0),i&&!r){let e=this.R.toScreen(new B(i.x,2.6,i.z));this.ui.prompt(i.label,e.x,e.y),X.hit(X.K.act,`act`)&&(Y.play(`ui`),this.ui.prompt(null),i.act())}else this.ui.prompt(null);let s=t.enemies.find(e=>e.boss&&e.state!==`rest`);s&&this.ui.setBoss(s.d.name,s.hp/s.max),this.achT-=e,this.achT<=0&&(this.achT=1.5,_.check(e=>this.ui.achToast(e))),this.ui.hud&&(this.ui.updHud(t.hero),this.ui.updSkills(t.skills,t.hero.w.id)),this.R.follow(t.hero.x,t.hero.z,e),this.fx.update(e),this.R.render(),X.endFrame()}petCd=0;petAct(e){let t=this.W,n=this.pet,r=this.petBranch,i=1+this.petLv*.06;if(this.petCd-=e,this.petCd>0)return;let a=new V(n.col).getHex(),o=t.hero,s=t.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`&&e.d.id!==`dummy`),c=s.sort((e,t)=>Math.hypot(e.x-this.petX,e.z-this.petZ)-Math.hypot(t.x-this.petX,t.z-this.petZ))[0],l=7*o.st.pet*i*(1+this.run.floor*.05);if(n.role===`攻撃`){if(!c)return;let e=c.x-this.petX,n=c.z-this.petZ,i=r===2?3:1;for(let o=0;o<i;o++){let s=Math.atan2(n,e)+(o-(i-1)/2)*.25;t.shoot(this.petX,this.petZ,Math.cos(s),Math.sin(s),14,l*(r===1?1.9:1),a,!0,r===1?2:1.2,r===1)}this.petCd=r===0?.9:1.6}else if(n.role===`回復・守り`){if(r===1&&n.id!==`hotaru`&&o.hp<o.maxHp*.35){o.hp=Math.min(o.maxHp,o.hp+Math.round(o.maxHp*.3)),this.fx.pillar(o.x,o.z,9109424),this.petCd=18;return}if(n.id===`kame`||n.id===`hotaru`&&r!==2){o.petShield=Math.max(o.petShield,Math.round(10*i)),this.fx.sparks(o.x,1.2,o.z,9099519,8,2),this.petCd=r===0?4:6;return}o.hp<o.maxHp&&(o.hp=Math.min(o.maxHp,o.hp+Math.round((r===0?3:5)*i)),this.fx.sparks(o.x,1.2,o.z,9109424,8,2)),this.petCd=r===2?2:3}else if(n.role===`妨害`){if(!c)return;let e=r===2?s.filter(e=>Math.hypot(e.x-this.petX,e.z-this.petZ)<6):[c];for(let t of e)n.id===`yuki`||r===0?t.slowT=2.5:t.rootT=1.2,t.state===`wind`&&!t.boss&&r===1&&(t.clearTeles(),t.state=`stun`,t.t=0),this.fx.sparks(t.x,1,t.z,a,10,3);r===2&&this.fx.shock(this.petX,this.petZ,6,a),this.petCd=r===2?4.5:2.4}else if(n.role===`引きつけ`){for(let e of s)Math.hypot(e.x-this.petX,e.z-this.petZ)<(r===0?7:5)&&(e.gcd=Math.max(e.gcd,.6),r===2&&e.hit(Math.round(l*.6),!1,0,0));this.fx.shock(this.petX,this.petZ,r===0?3.5:2.5,a),r===1&&(o.petShield=Math.max(o.petShield,Math.round(6*i))),this.petCd=3.2}else n.id===`piyo`?(o.buffT=4,o.buffAtk=r===0?.25:r===2?.15:0,r===1&&(o.sts.haste=4),this.fx.sparks(o.x,1.6,o.z,a,10,2),this.petCd=5):(this.fx.sparks(this.petX,.8,this.petZ,a,6,2),this.petCd=4)}},nx=`modulepreload`,rx=function(e,t){return new URL(e,t).href},ix={},ax={},ox=function(e){return e.pathname.endsWith(`.css`)},sx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=rx(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ox(i);return sx(ix,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ax[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:nx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ax[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ax[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};n.init();var lx=new tx;cx(async()=>{let{Updater:e}=await import(`./updater-D96wFJil.js`);return{Updater:e}},[],import.meta.url).then(({Updater:e})=>{e.start(()=>lx.mode),window.UPD=e,setInterval(()=>e.tick(),1e3)}),window.GAME=lx,cx(()=>Promise.resolve().then(()=>_2).then(e=>window.ASSETS=e.Assets),void 0,import.meta.url),cx(()=>Promise.resolve().then(()=>r).then(e=>window.SAVE=e.Save),void 0,import.meta.url),cx(()=>Promise.resolve().then(()=>s).then(e=>window.WTR=e.WT),void 0,import.meta.url),lx.boot();