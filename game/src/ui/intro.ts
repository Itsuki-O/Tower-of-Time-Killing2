// オープニング(約60秒・とばせる): 一人で深い森 → 見回す・鳥に驚く → マントが枝に引っかかる → 崖の縁で足を踏み外して転げ落ちる → 起き上がる → 木々の向こうに塔 → 扉を開けて中へ → タイトル。
// 主人公は体の各部を個別に動かして描いた専用の絵(5方向の歩き・走り・立ち、引っかかり・転倒・起き上がりの中割り)。回転は腰を中心に、地面との接地は絵の腰の高さから合わせる
import * as THREE from 'three';
import { Assets } from '../engine/assets';
import { Actor, PX } from '../engine/sprite';
import { Bgm, Sfx } from '../engine/audio';
import { NOISE } from '../engine/shaders';
import { treeTex, billboard, meadowTex, bushTex, rayTex, stoneTex, tuftTex, slashTex, barkTex, litterTex } from '../engine/paintkit';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const VSW = `varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const ease = (k: number) => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const cl = (k: number) => Math.max(0, Math.min(1, k));
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

let MT: any = null;
async function loadSheets() {
  if (!MT) { try { MT = await (await fetch(import.meta.env.BASE_URL + 'sprites/intro-anim.meta.json')).json(); } catch { } }
  await Promise.all(['anim', 'close'].map(async o => { const k = 'intro-' + o; if (!Assets.sheets[k]) { try { await Assets.atlas(k, k); } catch { } } const S: any = Assets.sheets[k]; if (S?.pages) for (const t of S.pages as THREE.Texture[]) { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; } }));
}

export async function playIntro(): Promise<void> { await loadSheets(); return new Promise(res => {
  const wrap = document.createElement('div'); wrap.className = 'intro'; wrap.innerHTML = `<canvas></canvas><div class="lbx t"></div><div class="lbx b"></div><div class="ifade"></div><div class="itx"></div><button class="iskip">とばす ▶▶</button>`; document.body.appendChild(wrap);
  const cv = wrap.querySelector('canvas') as HTMLCanvasElement, tx = wrap.querySelector('.itx') as HTMLElement, fadeEl = wrap.querySelector('.ifade') as HTMLElement;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(Math.min(1.5, devicePixelRatio)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92; R.outputColorSpace = THREE.SRGBColorSpace;
  let comp: any = null; const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(40, 1, .1, 900);
  const fit = () => { R.setSize(innerWidth, innerHeight, false); comp?.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  const fog = new THREE.FogExp2(0x8ab4c8, .01); scene.fog = fog;
  comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), .45, .45, .86)); comp.addPass(new OutputPass());
  // ぼかし(画面の上下)・周辺減光・暖色
  const tilt = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) }, uF: { value: .48 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uF;varying vec2 vUv;void main(){float d=abs(vUv.y-uF);float k=smoothstep(0.16,0.5,d)*3.2;vec3 c=texture2D(tDiffuse,vUv).rgb;if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<16;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/4.0;s+=texture2D(tDiffuse,vUv+vec2(cos(a),sin(a))*r*k/uRes).rgb;w+=1.0;}c=s/w;}vec2 v=vUv-0.5;v.x*=1.2;c*=1.0-smoothstep(0.35,0.9,length(v))*0.55;c=mix(c,c*vec3(1.08,1.0,0.86),0.45);gl_FragColor=vec4(c,1.0);}' }); comp.addPass(tilt);
  fit(); addEventListener('resize', fit);
  const skyU = { uT: { value: 0 }, uM: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec3 vW;${NOISE}void main(){vec3 d=normalize(vW-cameraPosition);float h=d.y;vec3 day=mix(vec3(0.72,0.84,0.95),vec3(0.26,0.5,0.9),smoothstep(-0.05,0.45,h));vec3 sd=normalize(vec3(-0.95,0.4,0.15));day+=vec3(1.0,0.9,0.7)*pow(max(0.0,dot(d,sd)),60.0)*0.35;float cl=fbm(d.xz/(h+0.3)*2.0+uT*0.01);day=mix(day,vec3(0.97),smoothstep(0.58,0.82,cl)*smoothstep(0.02,0.3,h)*0.6);
    vec3 night=mix(vec3(0.62,0.32,0.52),vec3(0.06,0.04,0.16),smoothstep(-0.1,0.55,h));float st=step(0.997,fract(sin(dot(floor(d.xy*400.0+d.z*300.0),vec2(12.9898,78.233)))*43758.5453));night+=st*smoothstep(0.1,0.3,h)*vec3(0.9,0.9,1.0);night+=vec3(0.6,0.3,0.6)*smoothstep(0.6,0.9,fbm(d.xz*3.0+uT*0.02))*0.3*smoothstep(0.0,0.4,h);
    gl_FragColor=vec4(mix(day,night,uM),1.0);}` })); scene.add(sky);
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.6); sun.position.set(-60, 40, 10); scene.add(sun); const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x4a6a3a, .9); scene.add(hemi);

  const veg: THREE.Object3D[] = []; const vegW: THREE.Vector3[] = []; const bb = (t: THREE.Texture, w: number, h: number) => { const b = billboard(t, w, h); veg.push(b); return b; };
  // ---- 地形: 小道・崖の上の台地・小川・塔前の広場 ----
  const TZ = -150, SZ = -58; const pathX = (z: number) => Math.sin(z * .04) * 6; const TX = pathX(TZ);
  const H = (x: number, z: number) => { const path = Math.abs(x - pathX(z)); let h = (Math.sin(x * .05) * Math.cos(z * .04) + Math.sin(x * .13 + z * .09) * .4) * 2.2; h *= Math.min(1, path / 14); const sd = Math.abs(z - SZ); if (sd < 6) h -= (1 - sd / 6) * 1.8; const pd = Math.hypot(x - TX, z - (TZ + 26)); if (pd < 16) h *= pd / 16; const td = Math.hypot(x - TX, z - TZ); if (td < 36) h *= ease((td - 22) / 14); h += 16 * ease((z - 34) / 26) * (1 + Math.max(0, path - 10) * .02); return h; };
  const gg = new THREE.PlaneGeometry(600, 600, 260, 260); gg.rotateX(-Math.PI / 2); const gp = gg.attributes.position as THREE.BufferAttribute; const gc = new Float32Array(gp.count * 3); const c = new THREE.Color();
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); gp.setY(i, H(x, z)); const path = Math.abs(x - pathX(z)); c.setHSL(.27 + Math.sin(x * .2 + z * .13) * .02, .5, .33 + Math.sin(x * .07) * .04); if (z > 34 && z < 60) c.lerp(new THREE.Color(0x6a7a3a), .35); const onPath = z < 34 || z > 60; if (path < 2.2 && onPath) c.set(z > 60 ? 0x8a7454 : 0xb8a47a); else if (path < 3 && onPath) c.lerp(new THREE.Color(0xb8a47a), .5); if (z > 60) c.multiplyScalar(.78); if (Math.abs(z - SZ) < 4.5) c.lerp(new THREE.Color(0x5a6a4a), .5); gc.set([c.r, c.g, c.b], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(gc, 3)); gg.computeVertexNormals(); { const mt = meadowTex(); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(60, 60); scene.add(new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, map: mt, roughness: 1 }))); }
  const kinds: ('broad' | 'pine' | 'sakura' | 'birch')[] = ['broad', 'broad', 'pine', 'birch', 'broad', 'sakura']; const TT = kinds.map((k, i) => treeTex(k, 20 + i));
  const nearPath = (x: number, z: number, d: number) => Math.abs(x - pathX(z)) < d; void nearPath; const blocked = (x: number, z: number) => Math.hypot(x - TX, z - TZ) < 30 || Math.hypot(x - TX, z - (TZ + 40)) < 20 || (z > 52 && z < 84 && x > pathX(60) - 3 && x < pathX(60) + 24);
  for (let i = 0; i < 230; i++) { const z = rnd(-140, 30), side = Math.random() < .5 ? -1 : 1; const sc = rnd(7, 13); const x = pathX(z) + side * rnd(3.5 + sc * .42, 18); if (blocked(x, z)) continue; const b = bb(TT[[0, 1, 2, 2, 3, 4][(Math.random() * 6) | 0]], sc * .75, sc); b.position.set(x, H(x, z) - .4, z); scene.add(b); }
  for (let i = 0; i < 90; i++) { const z = rnd(62, 110), x = pathX(60) + rnd(-40, 40); if (Math.abs(x - pathX(60)) < 8 && z < 80 || blocked(x, z)) continue; const sc = rnd(7, 12); const b = bb(TT[[0, 1, 2, 3][(Math.random() * 4) | 0]], sc * .75, sc); b.position.set(x, H(x, z) - .4, z); scene.add(b); }
  for (let i = 0; i < 170; i++) { const z = rnd(-260, 30), side = Math.random() < .5 ? -1 : 1, x = pathX(z) + side * rnd(7, 70); if (blocked(x, z)) continue; const sc = rnd(4.5, 8.5); const b = bb(TT[(Math.random() * TT.length) | 0], sc * .8, sc); b.position.set(x, H(x, z) - .3, z); scene.add(b); }
  const BT = [0, 1, 2, 3].map(i => bushTex(i)); for (let i = 0; i < 280; i++) { const z = rnd(-150, 100), side = Math.random() < .5 ? -1 : 1, x = pathX(z) + side * rnd(3.6, 9); if (z > 56 && z < 76 && Math.abs(x - pathX(z)) < 7) continue; if (z < TZ + 95 && z > TZ + 40 && Math.abs(x - pathX(z)) < 6) continue; const sc = rnd(1, 2.4); const b = bb(BT[i % 4], sc * 1.5, sc); b.position.set(x, H(x, z) - .1, z); scene.add(b); }
  const GT = [0, 1, 2].map(i => tuftTex('grass', i)); for (let i = 0; i < 700; i++) { const z = rnd(-150, 90), x = pathX(z) + (Math.random() < .5 ? -1 : 1) * rnd(1.9, 12); if (Math.abs(z - SZ) < 3.6) continue; const sc = rnd(.5, 1.1); const b = bb(GT[i % 3], sc * 1.2, sc); b.position.set(x, H(x, z) - .05, z); scene.add(b); }
  const rays: THREE.Mesh[] = []; for (let i = 0; i < 16; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(4, 26), new THREE.MeshBasicMaterial({ map: rayTex(), transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); const z = rnd(-120, 80); r.position.set(pathX(z) + rnd(-8, 8), H(pathX(z), z) + 10, z); r.rotation.set(0, rnd(-.5, .5), .45); scene.add(r); rays.push(r); }
  // 崖の上: 崩れかけた縁石と岩
  const rockM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .6), roughness: .95, color: 0xb8b0a0 });
  const rock = (x: number, y: number, z: number, s: number) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockM); const p = m.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * rnd(.85, 1.15), p.getY(i) * rnd(.6, .9), p.getZ(i) * rnd(.85, 1.15)); m.geometry.computeVertexNormals(); m.scale.setScalar(s); m.position.set(x, y, z); m.rotation.y = Math.random() * 6; scene.add(m); return m; };
  for (let i = 0; i < 18; i++) { const x = pathX(58) + rnd(-14, 14); if (Math.abs(x - pathX(58)) < 7) continue; rock(x, H(x, 58) + .1, 58 + rnd(-1.5, 1.5), rnd(.4, 1.1)); }
  const crumble: THREE.Mesh[] = []; for (let i = 0; i < 6; i++) crumble.push(rock(pathX(60) + rnd(-2, 2), H(pathX(60), 60) + .1, 60 + rnd(-.6, .6), rnd(.25, .5)));

  // ---- 小川と石橋 ----
  const sx = pathX(SZ); const stM = new THREE.ShaderMaterial({ transparent: true, uniforms: { uT: skyU.uT, uM: skyU.uM }, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec2 vUv;varying vec3 vW;${NOISE}void main(){float n=fbm(vec2(vW.x*0.12-uT*0.6,vW.z*0.5));float c2=fbm(vec2(vW.x*0.45-uT*1.3,vW.z*1.4));vec3 deep=vec3(0.08,0.26,0.3),sh=vec3(0.4,0.66,0.66);vec3 c=mix(deep,sh,n);float edge=1.0-min(vUv.y,1.0-vUv.y)*2.0;c=mix(c,vec3(0.55,0.6,0.42),smoothstep(0.7,1.0,edge)*0.5);c+=vec3(1.0)*pow(smoothstep(0.68,0.9,c2),2.0)*0.55;c+=vec3(1.0,0.9,0.7)*pow(smoothstep(0.6,0.95,fbm(vec2(vW.x*0.05+uT*0.05,vW.z*0.3))),3.0)*0.35;c=mix(c,c*vec3(0.5,0.45,0.8),uM*0.7);float e=smoothstep(0.0,0.12,vUv.y)*smoothstep(1.0,0.88,vUv.y);gl_FragColor=vec4(c,e*0.94);}` });
  { const st = new THREE.Mesh(new THREE.PlaneGeometry(220, 7.5, 120, 1), stM); st.rotation.x = -Math.PI / 2; st.position.set(sx, -.45, SZ); scene.add(st); }
  // 弓なりの石橋(押し出しで作り、石積みの模様と欄干)
  { const sh = new THREE.Shape(); const L = 6.5, top = 1.55, th = .45; sh.moveTo(-L, -.6); for (let i = 0; i <= 24; i++) { const k = i / 24; sh.lineTo(-L + k * 2 * L, -.2 + Math.sin(k * Math.PI) * top + th); } sh.lineTo(L, -.6); sh.lineTo(L - 1.2, -.6); for (let i = 0; i <= 20; i++) { const k = i / 20; const a = Math.PI - k * Math.PI; sh.lineTo(Math.cos(a) * (L - 1.2), -.6 + Math.sin(a) * (top + .2)); } sh.lineTo(-L, -.6);
    const sm = new THREE.MeshStandardMaterial({ map: stoneTex(0, .5), roughness: .9, color: 0xe8dcc8 }); (sm.map as THREE.Texture).wrapS = (sm.map as THREE.Texture).wrapT = THREE.RepeatWrapping; (sm.map as THREE.Texture).repeat.set(.35, .35);
    const deck = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 2, curveSegments: 6 }), sm); deck.rotation.y = Math.PI / 2; deck.position.set(sx - 2.1, 0, SZ); scene.add(deck);
    for (const s2 of [-1, 1]) { const rs = new THREE.Shape(); rs.moveTo(-L - .2, 0); for (let i = 0; i <= 24; i++) { const k = i / 24; rs.lineTo(-L - .2 + k * 2 * (L + .2), Math.sin(k * Math.PI) * top + .25); } for (let i = 24; i >= 0; i--) { const k = i / 24; rs.lineTo(-L - .2 + k * 2 * (L + .2), Math.sin(k * Math.PI) * top + .25 + .75); }
      const rail = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: .32, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }), sm); rail.rotation.y = Math.PI / 2; rail.position.set(sx + s2 * 2.05 - .16, -.05, SZ); scene.add(rail);
      for (const e of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.55, 1.5, .55), sm); p.position.set(sx + s2 * 2.05, .55, SZ + e * (L + .1)); scene.add(p); const cap = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 8), sm); cap.position.set(p.position.x, 1.45, p.position.z); scene.add(cap); } }
    // 川辺: 岩・葦・睡蓮
    const RT = [tuftTex('reed', 0), tuftTex('reed', 1)];
    for (let i = 0; i < 70; i++) { const x = sx + rnd(-50, 50); if (Math.abs(x - sx) < 2.6) continue; const side = Math.random() < .5 ? -1 : 1; const z = SZ + side * rnd(3.2, 4.6); if (i % 2) rock(x, -.25, z, rnd(.25, .7)); else { const b = bb(RT[i % 2], 1.4, rnd(1.2, 2)); b.position.set(x, -.4, z); scene.add(b); } }
    for (let i = 0; i < 26; i++) { const x = sx + rnd(-25, 25); if (Math.abs(x - sx) < 3) continue; const lp = new THREE.Mesh(new THREE.CircleGeometry(rnd(.25, .5), 12, .3, 5.9), new THREE.MeshStandardMaterial({ color: 0x4a9a4a, roughness: .6 })); lp.rotation.x = -Math.PI / 2; lp.position.set(x, -.42, SZ + rnd(-2.6, 2.6)); scene.add(lp); if (i % 3 === 0) { const fl = new THREE.Mesh(new THREE.ConeGeometry(.14, .2, 6), new THREE.MeshStandardMaterial({ color: 0xffb8d0, emissive: 0x442233 })); fl.position.set(lp.position.x, -.3, lp.position.z); scene.add(fl); } } }

  // ---- 塔: 石積み・控え壁・つた・旗・灯籠・張り出した玄関(中に階段と灯り) ----
  const tower = new THREE.Group(); const tm = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uM: skyU.uM }, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec3 vW;varying vec2 vUv;${NOISE}float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){float a=vUv.x*60.0,y=vW.y*0.85;float row=floor(y);float off=mod(row,2.0)*0.5;vec2 b=vec2(a+off,y);vec2 id=floor(b),f=fract(b);float mort=smoothstep(0.0,0.06,f.x)*smoothstep(1.0,0.94,f.x)*smoothstep(0.0,0.1,f.y)*smoothstep(1.0,0.9,f.y);float v=h1(id);
    vec3 stone=mix(vec3(0.74,0.68,0.62),vec3(0.86,0.8,0.72),v)*(0.85+0.15*fbm(vec2(a*0.6,y*0.6)));stone*=0.55+0.45*mort;float sideL=0.55+0.45*cos((vUv.x-0.62)*6.2831);stone*=0.55+0.55*sideL;float moss=smoothstep(14.0,0.0,vW.y)*fbm(vec2(a*0.3,y*0.4));stone=mix(stone,vec3(0.3,0.42,0.22),moss*0.6);float band=1.0-smoothstep(0.0,0.06,abs(fract(vW.y/30.0-0.2)-0.5)-0.44);stone*=1.0-band*0.35;
    vec2 wp=vec2(fract(a/7.0),fract(vW.y/18.0));float win=0.0*wp.x;float lit=mix(0.25,1.4,uM);stone=mix(stone,vec3(1.0,0.78,0.42)*(lit+0.2*sin(uT*2.0+vW.y)),win*smoothstep(-0.2,0.6,uM+0.2));stone=mix(stone,stone*vec3(0.62,0.5,0.78),uM*0.55);gl_FragColor=vec4(stone,1.0);}` });
  // 塔の壁: 下の20mは細かく分け、玄関の奥だけ壁をくり抜く(扉の向こうに塔の中の広間が見える)
  const RAD = (y: number) => 15 - 4 * (y + 5) / 420;
  { const lowH = 20; const lg = new THREE.CylinderGeometry(RAD(lowH - 5), 15, lowH, 120, 40, true); lg.translate(0, lowH / 2 - 5, 0); const pos = lg.attributes.position as THREE.BufferAttribute, idx = lg.index!; const keep: number[] = [];
    for (let i = 0; i < idx.count; i += 3) { let cx = 0, cy = 0, cz = 0; for (let k = 0; k < 3; k++) { const v = idx.getX(i + k); cx += pos.getX(v); cy += pos.getY(v); cz += pos.getZ(v); } cx /= 3; cy /= 3; cz /= 3; if (cz > 0 && Math.abs(cx) < 3.2 && cy < 8.4) continue; keep.push(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)); }
    lg.setIndex(keep); tower.add(new THREE.Mesh(lg, tm)); const ug = new THREE.CylinderGeometry(11, RAD(lowH - 5), 420 - lowH, 120, 30, true); ug.translate(0, lowH - 5 + (420 - lowH) / 2, 0); tower.add(new THREE.Mesh(ug, tm)); }
  { const tM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .2), color: 0xd8ccbc, roughness: .9 }); const rf = new THREE.MeshStandardMaterial({ color: 0x4a3a7a, roughness: .6 });
    for (const [y, n, rr] of [[60, 6, 14.6], [140, 5, 13.2], [230, 4, 12]] as [number, number, number][]) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + y; if (Math.sin(a) > .6) continue; const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 18, 16), tM); tw.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); tower.add(tw); const cn = new THREE.Mesh(new THREE.ConeGeometry(3, 7, 16), rf); cn.position.set(tw.position.x, y + 12.5, tw.position.z); tower.add(cn); }
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(rr + 2.4, rr + 1.6, 2, 64, 1), tM); bal.position.y = y - 10; tower.add(bal); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, 1.2), tM); m.position.set(Math.cos(a) * (rr + 2.2), y - 8.4, Math.sin(a) * (rr + 2.2)); tower.add(m); } }
    const spire = new THREE.Mesh(new THREE.ConeGeometry(11, 60, 32), rf); spire.position.y = 445; tower.add(spire); }
  const bandM = new THREE.MeshStandardMaterial({ map: stoneTex(1, 0), color: 0xb8a8c8, roughness: .7 }); for (let i = 1; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(15 - i * .28 + .3, .9, 10, 64), bandM); r.rotation.x = Math.PI / 2; r.position.y = 6 + i * 30; tower.add(r); }
  // 基礎: 地面に埋まった2段の厚い石の台。まわりに半分埋まった岩・草、根元の影
  { const fM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .8), color: 0xc8bca8, roughness: .95 }); (fM.map as THREE.Texture).wrapS = (fM.map as THREE.Texture).wrapT = THREE.RepeatWrapping; (fM.map as THREE.Texture).repeat.set(10, 1);
    const f1 = new THREE.Mesh(new THREE.CylinderGeometry(17.4, 19, 5.2, 96), fM); f1.position.y = -1.8; tower.add(f1); const f2 = new THREE.Mesh(new THREE.CylinderGeometry(16.1, 16.8, 1.8, 96), fM); f2.position.y = .9; tower.add(f2);
    const ao = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d')!; const g = q.createRadialGradient(64, 64, 30, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(.62, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
    const aoM = new THREE.Mesh(new THREE.PlaneGeometry(58, 58), new THREE.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false })); aoM.rotation.x = -Math.PI / 2; aoM.position.y = .05; tower.add(aoM);
    const rM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .7), color: 0xa8a090, roughness: 1 }); for (let i = 0; i < 46; i++) { const a = rnd(0, Math.PI * 2); if (Math.cos(a) > .93) continue; const rr = rnd(18.6, 21.5); const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rM); m.scale.set(rnd(.5, 1.4), rnd(.3, .7), rnd(.5, 1.3)); m.position.set(Math.sin(a) * rr, -.1, Math.cos(a) * rr); m.rotation.y = rnd(0, 6); tower.add(m); }
    const GT2 = [tuftTex('grass', 0), tuftTex('grass', 2)]; for (let i = 0; i < 90; i++) { const a = rnd(0, Math.PI * 2); if (Math.cos(a) > .9) continue; const rr = rnd(18.8, 23); const b = bb(GT2[i % 2], rnd(.8, 1.6), rnd(.6, 1.2)); b.position.set(Math.sin(a) * rr, 0, Math.cos(a) * rr); tower.add(b); } }
  const btM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .5), color: 0xd8ccb8, roughness: .9 }); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3; if (Math.abs(Math.sin(a) - 1) < .25) continue; const bt = new THREE.Mesh(new THREE.BoxGeometry(2, 22, 3.2), btM); bt.position.set(Math.cos(a) * 15.6, 11, Math.sin(a) * 15.6); bt.rotation.y = -a; tower.add(bt); const cap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3, 4), btM); cap.position.set(bt.position.x, 23.4, bt.position.z); cap.rotation.y = -a + Math.PI / 4; tower.add(cap); }
  // 窓: 壁から張り出した出窓。中に部屋(床・天井・奥の壁・灯り)があり、窓の奥行きが見える
  const winMats: THREE.MeshStandardMaterial[] = []; { const shellM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .2), color: 0xd8ccbc, roughness: .9 }); const roofM = new THREE.MeshStandardMaterial({ color: 0x4a3a7a, roughness: .6 });
    const inT = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const q = c.getContext('2d')!; const g = q.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#3a2414'); g.addColorStop(.5, '#7a5030'); g.addColorStop(1, '#4a3018'); q.fillStyle = g; q.fillRect(0, 0, 64, 128); q.fillStyle = 'rgba(255,200,120,.55)'; q.beginPath(); q.ellipse(32, 60, 18, 26, 0, 0, 7); q.fill(); q.fillStyle = '#2a1a0e'; q.fillRect(6, 30, 8, 98); q.fillRect(50, 30, 8, 98); q.fillStyle = '#5a3a20'; q.fillRect(16, 86, 32, 6); for (let i = 0; i < 6; i++) { q.fillStyle = ['#7a3a3a', '#3a5a7a', '#6a6a3a'][i % 3]; q.fillRect(18 + i * 5, 74, 4, 12); } q.fillStyle = '#ffd890'; q.fillRect(30, 40, 4, 8); return new THREE.CanvasTexture(c); })();
    const inM2 = new THREE.MeshStandardMaterial({ color: 0x6a4a30, emissive: 0x2a1608, roughness: 1, side: THREE.BackSide }); const backM = new THREE.MeshStandardMaterial({ map: inT, emissive: 0xffffff, emissiveMap: inT, emissiveIntensity: .35, roughness: 1 }); winMats.push(backM, inM2); const none = new THREE.MeshBasicMaterial({ visible: false });
    const spots2: [number, number][] = []; for (const y of [36, 74, 98, 118, 158, 186, 206, 252, 278, 300, 330, 362, 392]) for (const a of [-1.05, -.52, 0, .52, 1.05]) { if ((Math.round(y / 2) + Math.round(a * 4)) % 3 === 0) continue; spots2.push([a + (y % 7) * .02, y]); }
    for (const [a, y] of spots2) { const r = RAD(y); const g = new THREE.Group(); g.position.set(Math.sin(a) * r, y, Math.cos(a) * r); g.rotation.y = a; tower.add(g); const sk = y > 250 ? .8 : 1;
      const inner = new THREE.Mesh(new THREE.BoxGeometry(1.7 * sk, 3.2 * sk, 1.3), [inM2, inM2, inM2, inM2, none, backM]); inner.position.z = .7; g.add(inner);
      const sb = (w: number, h: number, d: number, x: number, yy: number, z: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shellM); m.position.set(x, yy, z); g.add(m); };
      sb(.45 * sk, 3.8 * sk, 1.6, -1.07 * sk, 0, .75); sb(.45 * sk, 3.8 * sk, 1.6, 1.07 * sk, 0, .75); sb(2.6 * sk, .4, 1.9, 0, -1.8 * sk, .85); sb(2.6 * sk, .5, 1.7, 0, 1.85 * sk, .78); sb(.12, 3.2 * sk, .14, 0, 0, 1.38);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(1.6 * sk, 1.1, 4, 1), roofM); rf.rotation.y = Math.PI / 4; rf.scale.z = .7; rf.position.set(0, 2.55 * sk, .8); g.add(rf); } }
  const IT = [tuftTex('ivy', 0), tuftTex('ivy', 1)]; for (let i = 0; i < 40; i++) { const a = rnd(-.2, Math.PI + .2); const y = rnd(0, 26); const iv = new THREE.Mesh(new THREE.PlaneGeometry(rnd(2, 4), rnd(3, 7)), new THREE.MeshStandardMaterial({ map: IT[i % 2], transparent: true, alphaTest: .4, side: THREE.DoubleSide })); const r = 15.05 - y * .01; iv.position.set(Math.cos(a) * r, y + 2, Math.sin(a) * r); iv.lookAt(Math.cos(a) * 40, y + 2, Math.sin(a) * 40); if (Math.abs(Math.cos(a)) < .25 && y < 12) continue; tower.add(iv); }
  // 張り出した玄関(壁から外へ6m)。中は奥へ上る階段と、上から差す灯り
  const pz0 = 14.6, pz1 = 21.5, HF = 2.88; const porchM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .3), color: 0xe4d8c4, roughness: .9 });
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material = porchM) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); tower.add(b); return b; };
  box(2.6, 11, pz1 - pz0, -4.6, 5.5, (pz0 + pz1) / 2); box(2.6, 11, pz1 - pz0, 4.6, 5.5, (pz0 + pz1) / 2); box(11.8, 3.2, pz1 - pz0, 0, 9.6, (pz0 + pz1) / 2); const roof = new THREE.Mesh(new THREE.CylinderGeometry(0, 8.4, 4, 4, 1), new THREE.MeshStandardMaterial({ color: 0x5a3a6a, roughness: .6 })); roof.rotation.y = Math.PI / 4; roof.scale.z = .75; roof.position.set(0, 13.2, (pz0 + pz1) / 2); tower.add(roof);
  const inM = new THREE.MeshStandardMaterial({ map: stoneTex(1, 0), color: 0x9a8aa8, roughness: .9, side: THREE.DoubleSide }); box(.3, 8, pz1 - pz0, -3.3, 4, (pz0 + pz1) / 2, inM); box(.3, 8, pz1 - pz0, 3.3, 4, (pz0 + pz1) / 2, inM); box(6.6, .3, pz1 - pz0, 0, 8, (pz0 + pz1) / 2, inM);
  const stM2 = new THREE.MeshStandardMaterial({ map: stoneTex(0, .1), color: 0xe0d0b8, roughness: .8 }); for (let i = 0; i < 9; i++) box(5.6, (i + 1) * .32, .62, 0, (i + 1) * .16, pz1 - 1.2 - i * .6, stM2);
  const hallLights: THREE.PointLight[] = [];
  const inGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform float uA;varying vec2 vUv;void main(){float a=smoothstep(0.0,0.5,vUv.y)*(1.0-abs(vUv.x-0.5)*1.6);vec3 c=mix(vec3(1.0,0.6,0.3),vec3(1.0,0.95,0.8),vUv.y);gl_FragColor=vec4(c*a*uA,1.0);}' })); inGlow.position.set(0, HF + 6, -9.2); inGlow.scale.set(2.2, 2.2, 1); tower.add(inGlow);
  const inLamp = new THREE.PointLight(0xffc880, 0, 26, 1.4); inLamp.position.set(0, 9, 4); tower.add(inLamp);
  // 塔の中: 玄関から続く通路と、柱の並ぶ広間。奥へさらに上る大階段と、壁の灯り
  { const hM = new THREE.MeshStandardMaterial({ map: stoneTex(1, 0), color: 0xb8a8b8, roughness: .9, side: THREE.BackSide }); const flM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .05), color: 0xc8b8a0, roughness: .8 });
    const room = (w: number, h: number, d: number, x: number, y: number, z: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hM); m.position.set(x, y, z); tower.add(m); return m; };
    { const nv = new THREE.MeshBasicMaterial({ visible: false }); const cm = new THREE.Mesh(new THREE.BoxGeometry(6.4, 8.6 - HF + 2, 3), [hM, hM, hM, hM, nv, nv]); cm.position.set(0, HF + (8.6 - HF + 2) / 2 - 1, 13.6); tower.add(cm); } room(13, 15, 22, 0, HF + 7.5 - .01, 1.5);
    box(6.2, .2, 3.2, 0, HF - .1, 13.6, flM); box(12.8, .2, 22, 0, HF - .1, 1.5, flM);
    for (let i = 0; i < 12; i++) box(7, (i + 1) * .42, .9, 0, HF + (i + 1) * .21, -1.6 - i * .9, stM2);
    for (const x of [-4.6, 4.6]) for (const z of [10.5, 5.5]) { const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.55, .62, 12, 16), porchM); c2.position.set(x, HF + 6, z); tower.add(c2); box(1.6, .5, 1.6, x, HF + .25, z); box(1.6, .5, 1.6, x, HF + 11.8, z); }
    for (const [x, z] of [[-6.2, 8], [6.2, 8], [-6.2, 2], [6.2, 2]] as [number, number][]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.22, .7, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 })); f.position.set(x * .97, HF + 4.2, z); tower.add(f); const L2 = new THREE.PointLight(0xffa850, 0, 9, 1.6); L2.position.set(x * .9, HF + 4.4, z); tower.add(L2); hallLights.push(L2); }
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 6), new THREE.MeshStandardMaterial({ color: 0x5a2a7a, side: THREE.DoubleSide, roughness: .8 })); bn.position.set(0, HF + 9, -9.3); tower.add(bn); }
  const dmM = new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: .7 }); const dg = new THREE.BoxGeometry(3.3, 7.6, .4); dg.translate(1.65, 3.8, 0); const doorL = new THREE.Mesh(dg, dmM); const dg2 = new THREE.BoxGeometry(3.3, 7.6, .4); dg2.translate(-1.65, 3.8, 0); const doorR = new THREE.Mesh(dg2, dmM); doorL.position.set(-3.3, 0, pz1 - .1); doorR.position.set(3.3, 0, pz1 - .1); tower.add(doorL, doorR);
  for (const d of [doorL, doorR]) for (let k = 0; k < 3; k++) { const s2 = d === doorL ? 1 : -1; const strap = new THREE.Mesh(new THREE.BoxGeometry(3.1, .18, .08), new THREE.MeshStandardMaterial({ color: 0x2a2a30, metalness: .6, roughness: .4 })); strap.position.set(s2 * 1.6, 1.2 + k * 2.6, .24); d.add(strap); }
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, .45, 10, 28, Math.PI), new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: .6, roughness: .3 })); arch.position.set(0, 7.6, pz1 + .1); tower.add(arch);
  const lanterns: THREE.PointLight[] = []; for (const s2 of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, 4, 8), new THREE.MeshStandardMaterial({ color: 0x2a2a34, metalness: .5 })); post.position.set(s2 * 7.2, 2, pz1 + 2); tower.add(post); const lb = new THREE.Mesh(new THREE.BoxGeometry(.7, .9, .7), new THREE.MeshBasicMaterial({ color: 0xffd890 })); lb.position.set(s2 * 7.2, 4.3, pz1 + 2); tower.add(lb); const pl = new THREE.PointLight(0xffc070, 0, 16, 1.6); pl.position.copy(lb.position); tower.add(pl); lanterns.push(pl);
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(2, 6, 1, 8), new THREE.MeshStandardMaterial({ color: 0x5a2a7a, side: THREE.DoubleSide, roughness: .8 })); ban.position.set(s2 * 9.8, 14, 14.2); ban.rotation.y = s2 * .3; tower.add(ban); }
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(13, 64), new THREE.MeshStandardMaterial({ map: stoneTex(0, .4), color: 0xd8ccb8, roughness: .95 })); (plaza.material as any).map.wrapS = (plaza.material as any).map.wrapT = THREE.RepeatWrapping; plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, .06, 26); tower.add(plaza);
  tower.position.set(TX, H(TX, TZ + 26) - .02, TZ); scene.add(tower);

  // 崖と滝(序の場面で見える)
  const wfM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT;varying vec2 vUv;varying vec3 vW;${NOISE}void main(){float n=fbm(vec2(vUv.x*8.0,vUv.y*3.0+uT*2.4));float s=fbm(vec2(vUv.x*20.0,vUv.y*6.0+uT*3.5));vec3 c=mix(vec3(0.55,0.75,0.85),vec3(1.0),smoothstep(0.35,0.8,n));float a=smoothstep(0.0,0.12,vUv.x)*smoothstep(1.0,0.88,vUv.x)*(0.75+0.25*s);gl_FragColor=vec4(c,a*0.92);}` });
  // 巨大な樹木(主人公が小さく見えるほどの幹・根・高い樹冠)と、落ち葉と苔の地面
  const giants: THREE.Object3D[] = []; { const BK = [barkTex(0), barkTex(1)]; BK.forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); });
    const spots: [number, number][] = [[-7, 100], [8, 94], [-10, 84], [11, 78], [-6, 70], [6.5, 66], [-13, 92], [15, 88], [-16, 74], [3, 112], [-3, 120], [12, 106], [-12, 110], [16, 70], [-9, 20], [9, 14], [-12, 4], [12, -4], [-8, -16], [8, -24], [-14, 30], [14, 26], [10, 40], [-11, 44]];
    for (const [ox, z] of spots) { const r = 1.6 + Math.random() * 1.8, h = 44 + Math.random() * 16; const x = pathX(z) + Math.sign(ox) * Math.max(Math.abs(ox), r * 2 + 4.2); /* 根の張り出しまで含めて、道から十分に離す */ const g2 = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(r * .7, r * 1.15, h, 18, 8), new THREE.MeshStandardMaterial({ map: BK[Math.floor(Math.random() * 2)], color: 0xffffff, emissive: 0x1a140e, roughness: 1 })); { const tp = tr.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < tp.count; i++) { const y = tp.getY(i); const a = Math.atan2(tp.getZ(i), tp.getX(i)); const yb = y + h / 2; const flare = yb < 4 ? 1 + Math.pow((4 - yb) / 4, 2) * (.7 + .35 * Math.sin(a * 5)) : 1; const k = (1 + Math.sin(a * 5 + y * .1) * .06) * flare; tp.setX(i, tp.getX(i) * k); tp.setZ(i, tp.getZ(i) * k); } tr.geometry.computeVertexNormals(); } tr.position.y = h / 2 - .5; g2.add(tr);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + Math.random(); const root = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), tr.material); root.scale.set(r * 1.5, r * .35, r * .45); root.position.set(Math.cos(a) * r * 1.6, .1, Math.sin(a) * r * 1.6); root.rotation.y = -a; g2.add(root); }
      for (let k = 0; k < 5; k++) { const sc = 16 + Math.random() * 10; const b = bb(TT[k % 2], sc, sc * .8); b.position.set((Math.random() - .5) * 10, h - 6 + Math.random() * 8, (Math.random() - .5) * 10); g2.add(b); }
      g2.position.set(x, H(x, z) - .2, z); g2.userData.r = r * 2; scene.add(g2); giants.push(g2); } }
  { const LT = [litterTex(0), litterTex(1), litterTex(2)]; for (let i = 0; i < 260; i++) { const z = rnd(-40, 120), x = pathX(z) + rnd(-12, 12); const m = new THREE.Mesh(new THREE.PlaneGeometry(rnd(1.5, 3.5), rnd(1.5, 3.5)), new THREE.MeshStandardMaterial({ map: LT[i % 3], transparent: true, depthWrite: false, roughness: 1 })); m.rotation.set(-Math.PI / 2, 0, Math.random() * 6); m.position.set(x, H(x, z) + .03, z); scene.add(m); } }
  const birds: THREE.Line[] = []; for (let i = 0; i < 9; i++) { const b = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.7, 0, 0), new THREE.Vector3(0, -.2, 0), new THREE.Vector3(.7, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x2a3040 })); b.visible = false; scene.add(b); birds.push(b); }
  // 霧
  const mistM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uA: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${NOISE}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.7,0.78,0.86),vec3(0.95,0.96,1.0),n),n*1.6*uA*e);}` });
  for (let i = 0; i < 40; i++) { const z = rnd(-170, 120); const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 14), mistM); m.position.set(rnd(-40, 40), H(0, z) + rnd(1, 9), z); m.rotation.y = rnd(-.6, .6); scene.add(m); }

  // ---- 役者: 主人公(体の各部を動かした専用の絵)と、顔の寄り用の絵 ----
  const AS: any = Assets.sheets['intro-anim']; const ANIM: Record<string, [number, number][]> = {}; for (const k in MT.M) ANIM[k] = MT.M[k].map((f: any) => [f.c, f.d] as [number, number]);
  const hero = new Actor(AS, scene, 1.1, ANIM); const U = MT.u * PX * hero.scale; const CE = Math.cos(.38); const clipLen0 = (n: string) => MT.M[n].reduce((a: number, f: any) => a + f.d, 0) / 1000;
  const closeS: any = Assets.sheets['intro-close']; const close = closeS ? new Actor(closeS, scene, 1.1, { close: (closeS.layout.close || [0]).map((cc: number) => [cc, 320] as [number, number]), blink: (closeS.layout.close_blink || [0]).map((cc: number) => [cc, 999] as [number, number]) }) : null; if (close) { close.mesh.visible = close.shadow.visible = false; close.play('close'); }
  const NP = 700; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) pp.set([rnd(-30, 30), rnd(0, 18), rnd(-170, 120)], i * 3); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pm = new THREE.PointsMaterial({ size: .16, color: 0xfff2c8, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(pg, pm));
  // 土ぼこり
  const DN = 200; const dg3 = new THREE.BufferGeometry(); const dp = new Float32Array(DN * 3).fill(-999); const dv = new Float32Array(DN * 4); dg3.setAttribute('position', new THREE.BufferAttribute(dp, 3)); const dm = new THREE.PointsMaterial({ size: .5, color: 0xb8a888, transparent: true, opacity: .65, depthWrite: false }); scene.add(new THREE.Points(dg3, dm)); let di = 0;
  const dust = (x: number, y: number, z: number, n: number, sp = 2) => { for (let k = 0; k < n; k++) { const i = di++ % DN; dp.set([x + rnd(-.5, .5), y + rnd(0, .4), z + rnd(-.5, .5)], i * 3); dv.set([rnd(-sp, sp), rnd(.5, sp * 1.2), rnd(-sp, sp), 1.2], i * 4); } };
  // 舞う木の葉
  const LN = 120; const lg = new THREE.BufferGeometry(); const lp = new Float32Array(LN * 3); const lv = new Float32Array(LN * 3); for (let i = 0; i < LN; i++) { lp.set([rnd(-20, 20), rnd(2, 20), rnd(-20, 120)], i * 3); lv.set([rnd(.3, 1), rnd(-.8, -.3), rnd(-.3, .3)], i * 3); } lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); scene.add(new THREE.Points(lg, new THREE.PointsMaterial({ size: .28, color: 0xc8883a, transparent: true, opacity: .85, depthWrite: false })));
  // 塔のまわりの雲(塔は途中まで隠しておく)
  const tClouds: THREE.Sprite[] = []; { const ct = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d')!; for (let i = 0; i < 24; i++) { const x = rnd(40, 216), y = rnd(46, 86), r = rnd(18, 40); const gr = q.createRadialGradient(x, y - r * .3, 1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.6, 'rgba(244,246,255,.6)'); gr.addColorStop(1, 'rgba(240,244,255,0)'); q.fillStyle = gr; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } return new THREE.CanvasTexture(c); })();
    for (let i = 0; i < 34; i++) { const s2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, opacity: rnd(.35, .7), fog: false })); const a = rnd(0, 6.28), r = rnd(24, 80); s2.scale.set(rnd(50, 110), rnd(16, 30), 1); s2.position.set(TX + Math.cos(a) * r, i < 6 ? rnd(95, 120) : rnd(160, 240), TZ + Math.sin(a) * r * .5 + 10); scene.add(s2); tClouds.push(s2); } }
  tower.visible = false; tClouds.forEach(c => c.visible = false);

  const lines: [number, number, string][] = [[2, 6.4, '深い森。どこから来たのかも、もう思い出せない。'], [7.8, 10.4, '……ここは、どこだろう。'], [14.2, 16, '霧が、少しずつ濃くなっていく。'], [17.4, 20.6, '森が、行く手をはばんでいるようだった。'], [24.6, 27.4, '——足もとが、崩れた。'], [31.8, 35.6, '……痛っ。どれくらい、気を失っていたんだろう。'], [38, 41.6, '木々の向こうに、何かが見える。'], [43, 47.8, '雲を突き抜けて、どこまでも続く塔。'], [50, 54.8, '扉が、ひとりでに開く。まるで、待っていたかのように。']];
  let t0 = performance.now(), done = false, lastLine = -1, raf = 0; const fired = new Set<string>(); const once = (k: string) => fired.has(k) ? false : (fired.add(k), true); Bgm.stop();
  const end = () => { if (done) return; done = true; wrap.classList.add('out'); setTimeout(() => { cancelAnimationFrame(raf); R.dispose(); wrap.remove(); removeEventListener('resize', fit); res(); }, 800); };
  let frozen: number | null = null; (window as any).__introSeek = (sec: number) => { t0 = performance.now() - sec * 1000; }; (window as any).__introAt = (sec: number | null) => { frozen = sec; };
  (wrap.querySelector('.iskip') as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.play('ui'); end(); };
  let last = 0, stepT = 0; const camF = new THREE.Vector3(), camR = new THREE.Vector3();
  // 場面の位置: 枝に引っかかる所・崖の縁・斜面の下
  const SNZ = 101.2, SNL = clipLen0('snag'), FLL = clipLen0('fall'), FZ0 = 60 + 23 * U, WZ = 31; let shake = 0, crumbleOn = false; const camLag = new THREE.Vector3();
  const pdir = (z: number) => { const tx = (pathX(z - .5) - pathX(z + .5)), tz = -1; const l = Math.hypot(tx, tz); return [tx / l, tz / l]; };
  // 低い枝のある若木(道の奥側)。枝の先は、マントが引っかかった点に合わせてしなる
  const branch = (() => { const [dx, dz] = pdir(SNZ); const px = -dz, pz = dx; const f0 = MT.M.snag.find((f: any) => f.pz != null) || { pz: 0, pyy: 13.5 };
    const rx = pathX(SNZ) + dx * f0.pz * U, rz2 = SNZ + dz * f0.pz * U; const rest = new THREE.Vector3(rx, H(rx, rz2) + f0.pyy * CE * U, rz2);
    const bx = rx - px * .9 - dx * 2.4, bz = rz2 - pz * .9 - dz * 2.4, by = H(bx, bz); const bark = new THREE.MeshStandardMaterial({ map: barkTex(1), color: 0xc8b8a0, roughness: 1 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.13, .22, 3.6, 10), bark); trunk.position.set(bx, by + 1.8, bz); scene.add(trunk);
    for (let k = 0; k < 4; k++) { const b = bb(bushTex(k), 2.6, 2); b.position.set(bx + rnd(-.6, .6), by + 2.6 + k * .4, bz + rnd(-.6, .6)); scene.add(b); }
    const base = new THREE.Vector3(bx, by + 1.05, bz); const N = 7; const segs: THREE.Mesh[] = []; for (let i = 0; i < N; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 6), bark); scene.add(m); segs.push(m); }
    const LT = [bushTex(1), bushTex(2)]; const leaves: THREE.Sprite[] = []; for (let i = 0; i < 6; i++) { const b = bb(LT[i % 2], .8, .6); scene.add(b); leaves.push(b); }
    const tip = rest.clone(), vel = new THREE.Vector3(), target = rest.clone(); const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), q = new THREE.Quaternion(); let tt = 0;
    const pt = (u: number, out: THREE.Vector3) => { const c2 = base.clone().lerp(tip, .5); c2.y += .25 + base.distanceTo(tip) * .08; const a = 1 - u; return out.set(a * a * base.x + 2 * a * u * c2.x + u * u * tip.x, a * a * base.y + 2 * a * u * c2.y + u * u * tip.y, a * a * base.z + 2 * a * u * c2.z + u * u * tip.z); };
    const o = { rest, target, pinned: false, fly: 0, update(dt: number, sh: number) { tt += dt; if (o.pinned) { tip.copy(target); vel.set(0, 0, 0); } else { tmp.copy(target).sub(tip); vel.addScaledVector(tmp, 60 * dt); vel.multiplyScalar(Math.max(0, 1 - 4 * dt)); tip.addScaledVector(vel, dt); }
      const a = new THREE.Vector3(), b = new THREE.Vector3(); for (let i = 0; i < N; i++) { pt(i / N, a); pt((i + 1) / N, b); const m = segs[i]; const L = a.distanceTo(b); const r = lerp(.11, .035, i / N); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(r, L, r); q.setFromUnitVectors(up, tmp.copy(b).sub(a).normalize()); m.quaternion.copy(q); }
      leaves.forEach((l, i) => { pt(.55 + i * .08, a); const j = sh * .06; l.position.set(a.x + Math.sin(tt * 31 + i) * j, a.y - .05 + Math.cos(tt * 27 + i * 2) * j, a.z + Math.sin(tt * 23 + i * 3) * j); }); } };
    return o; })();
  // 手前の下草(横からの場面で、主人公の手前に重なる)
  for (const [zc, d] of [[SNZ, 6.4], [FZ0, 6.2], [WZ, 5]] as [number, number][]) { const [dx, dz] = pdir(zc); const px = -dz, pz = dx; for (let i = 0; i < 6; i++) { const along = (i % 2 ? 1 : -1) * rnd(1.8, 4.5), lat = rnd(2.6, 3.6) * (d > 0 ? 1 : -1); const x = pathX(zc) + px * lat + dx * along, z = zc + pz * lat + dz * along; const b = bb(i % 2 ? GT[i % 3] : BT[i % 4], rnd(.9, 1.5), rnd(.6, 1)); b.material.color.setHex(0x5a6a4a); b.position.set(x, H(x, z) - .05, z); scene.add(b); } }
  // 主人公を置く(歩き・立ち・走り): カメラと進む向きから、正面/斜め前/横/斜め後ろ/後ろの絵と左右反転を選ぶ
  const VA: [string, number][] = [['f', 0], ['fq', .7], ['s', Math.PI / 2], ['bq', 2.3], ['b', Math.PI]];
  const viewOf = (fx: number, fz: number, avail?: string[]) => { cam.getWorldDirection(camF); camF.y = 0; camF.normalize(); camR.set(-camF.z, 0, camF.x); const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl; const a = Math.acos(Math.max(-1, Math.min(1, -(fx * camF.x + fz * camF.z)))); const side = fx * camR.x + fz * camR.z;
    let best = 's', bd = 9; for (const [v, va] of VA) { if (avail && !avail.includes(v)) continue; const d = Math.abs(va - a); if (d < bd) { bd = d; best = v; } } return { v: best, flip: side < 0 }; };
  const dapple = (x: number, z: number, T: number, k: number) => { const n = .5 + .25 * Math.sin(x * 1.7 + T * .6) * Math.sin(z * 1.3 - T * .4) + .25 * Math.sin(x * .6 - z * .9 + T * .3); const l = lerp(1, .72 + n * .42, k); (hero.mat.uniforms.uTint.value as THREE.Color).setRGB(l * (k > 0 ? .96 : 1), l, l * (k > 0 ? .9 : 1)); };
  const shadowAt = (x: number, z: number, wide = 1, op = .35) => { hero.shadow.visible = true; hero.shadow.position.set(x, H(x, z) + .05, z); const s0 = .62 * hero.scale; hero.shadow.scale.set(s0 * wide, s0 * .45, 1); (hero.shadow.material as THREE.MeshBasicMaterial).opacity = op; };
  const putLoop = (x: number, z: number, fx: number, fz: number, base: string, y?: number) => { const V2 = viewOf(fx, fz, base === 'run' ? ['s', 'bq', 'b'] : undefined); hero.play(base + '_' + V2.v); const gy = y ?? H(x, z); hero.place(x, gy, z, V2.flip); hero.mesh.quaternion.copy(cam.quaternion); shadowAt(x, z); hero.shadow.position.y = gy + .05; };
  // 一続きの動き(引っかかり・転倒・起き上がりなど): 腰を中心に回し、腰の高さから地面に合わせる。根の移動は進む向きへ
  const clipLen = (n: string) => MT.M[n].reduce((a: number, f: any) => a + f.d, 0) / 1000;
  const clipFrame = (n: string, t: number) => { const M = MT.M[n]; let acc = 0; for (let i = 0; i < M.length; i++) { acc += M[i].d / 1000; if (t < acc) return [M[i], i]; } return [M[M.length - 1], M.length - 1]; };
  const evSeen: Record<string, number> = {}; const tmpV = new THREE.Vector3();
  const putClip = (n: string, t: number, ox: number, oz: number, dx: number, dz: number, onEv?: (e: string, x: number, y: number, z: number) => void, rzMap?: (r: number) => number) => {
    const [m, fi] = clipFrame(n, t) as [any, number]; const rz = rzMap ? rzMap(m.rz ?? 0) : (m.rz ?? 0); const hx = ox + dx * rz * U, hz = oz + dz * rz * U; const g = H(hx, hz); const hipY = g + (m.ry ?? 25.5) * CE * U;
    cam.getWorldDirection(camF); camF.y = 0; camF.normalize(); camR.set(-camF.z, 0, camF.x); const flip = (dx * camR.x + dz * camR.z) < 0; const sg = flip ? -1 : 1;
    let view = n.endsWith('_fq') || n === 'look' || n === 'startle' ? 'fq' : n.endsWith('_bq') ? 'bq' : 's'; void view;
    hero.cur = ''; hero.place(hx, g, hz, flip); hero.showCell(m.c); hero.mesh.quaternion.copy(cam.quaternion); const rot = m.rot || 0; hero.mesh.rotateZ(-rot * sg);
    tmpV.set((m.px ?? 0) * U * sg, (m.py ?? 25.5 * CE) * U, 0).applyQuaternion(hero.mesh.quaternion); hero.mesh.position.set(hx - tmpV.x, hipY - tmpV.y, hz - tmpV.z);
    const lying = Math.abs(Math.sin(rot)); shadowAt(hx, hz, 1 + lying * 1.7, .35 * Math.max(.3, 1 - Math.max(0, (m.ry ?? 25.5) - 25.5) * .03)); hero.shadow.rotation.z = Math.atan2(dz, dx) * 0;
    const key = n + '@' + (evSeen[n + '#run'] ?? 0); if (evSeen[key] !== fi) { const prev = evSeen[key] ?? -1; evSeen[key] = fi; if (onEv) for (let i = prev + 1; i <= fi; i++) { const e = MT.M[n][i]?.ev; if (e) onEv(e, hx, hipY, hz); } }
    return { x: hx, y: hipY, z: hz, g, m, pin: m.pz != null ? new THREE.Vector3(ox + dx * m.pz * U, H(ox + dx * m.pz * U, oz + dz * m.pz * U) + m.pyy * CE * U, oz + dz * m.pz * U) : null }; };
  const DZ = TZ + 21.5; // 扉の前
  const frame = (now: number) => { if (done) return; const T = frozen ?? Math.max(0, (now - t0) / 1000); const dt = Math.min(.05, T - last); last = T; skyU.uT.value = T; tm.uniforms.uT.value = T; mistM.uniforms.uT.value = T; wfM.uniforms.uT.value = T;
    const deep = T < 37.4; const nk = ease((T - 46) / 9) * .6; skyU.uM.value = nk;
    const misty = deep ? .25 + ease((T - 14) / 4) * .55 * (T > 29 ? .6 : 1) : 0; mistM.uniforms.uA.value = misty;
    for (const r of rays) ((r.material as THREE.MeshBasicMaterial).opacity = (deep ? .34 : .2) * (.6 + .4 * Math.sin(T * .7 + r.position.z)) * cl((r.position.distanceTo(cam.position) - 8) / 10) * (1 - ease((T - 14) / 4) * .5 + ease((T - 36) / 2) * .5));
    fog.color.setHex(deep ? 0x4a6a62 : 0x8ab4c8); fog.color.lerp(new THREE.Color(0x5a4a7a), nk); fog.density = T < 36 ? .02 + misty * .01 : T < 41.6 ? lerp(.02, .0045, ease((T - 36.4) / 3)) : lerp(.0045, .0018, ease((T - 41.8) / 3));
    sun.intensity = deep ? 1.4 : lerp(2.4, 1.1, nk); hemi.intensity = deep ? .45 : .9; hemi.color.setHex(deep ? 0x9ab8a0 : 0xcfe4ff); for (const l of lanterns) l.intensity = nk * 40; winMats[0].emissiveIntensity = .35 + nk * 1.6;
    if (T < 41.8 || T >= 48.8) { if (cam.fov !== 40) { cam.fov = 40; cam.updateProjectionMatrix(); } }
    if (!vegW.length) { scene.updateMatrixWorld(true); for (const v of veg) vegW.push(v.getWorldPosition(new THREE.Vector3())); } let fade = 0, walking = false; if (close) close.mesh.visible = close.shadow.visible = false; hero.mesh.visible = true; tilt.uniforms.uF.value = .5; hero.shadow.rotation.z = 0;
    tower.visible = T >= 37.4; tClouds.forEach(c => { c.visible = T >= 41.8; c.position.x += dt * 1.5; });
    if (T > 1 && once('g1')) Sfx.play('gust'); if (T > 3.5 && once('b1')) Sfx.play('bird'); if (T > 10.6 && once('b2')) Sfx.play('bird'); if (T > 14 && once('g2')) Sfx.play('gust');
    const PX2 = (z: number) => pathX(z); const dirAt = (z: number) => { const tx = (pathX(z - .5) - pathX(z + .5)), tz = -1; const l = Math.hypot(tx, tz); return [tx / l, tz / l]; };
    const sideCam = (x: number, y: number, z: number, d: number, h: number, look = 0) => { const [dx, dz] = dirAt(z); const px = -dz, pz = dx; cam.position.set(x + px * d + dx * look, y + h, z + pz * d + dz * look); cam.lookAt(x + dx * look * .3, y + 1.05, z + dz * look * .3); };
    const evFx = (e: string, x: number, y: number, z: number) => { if (e === 'catch') { Sfx.play('rustle'); shake = 1; } if (e === 'tug') { Sfx.play('leaf'); Sfx.play('rustle'); shake = 1.3; } if (e === 'free') { Sfx.play('gust'); Sfx.play('leaf'); shake = 2; branch.fly = 1; } if (e === 'crumble') { Sfx.play('slip'); dust(x, H(x, z), z, 30, 2.5); crumbleOn = true; } if (e === 'hit' || e === 'thud') { Sfx.play('thud'); dust(x, H(x, z), z, 26, 2.2); } if (e === 'roll') { Sfx.play('tumble'); dust(x, H(x, z), z, 10, 1.5); } if (e === 'groan') Sfx.play('rustle'); if (e === 'sit' || e === 'up') Sfx.play('step'); };
    const HZ0 = 112, HZ1 = 104; let dl = deep ? .55 : 0;
    if (T < 7) {
      // 一: 深い森。巨大な幹を上から下へなめ、その根元を一人で歩く小さな主人公
      fade = 1 - ease(T / 2); const k = ease(T / 7); const hz = lerp(HZ0, HZ1, T / 7); const hx = PX2(hz); walking = true;
      const gx = PX2(103) - 9; cam.position.set(gx + 10, lerp(30, 3.2, k) + H(gx, 103), 110 - k * 2); cam.lookAt(lerp(gx, hx, k), H(hx, hz) + lerp(28, 1.2, k), lerp(103, hz, k)); putLoop(hx, hz, ...dirAt(hz) as [number, number], 'walk'); dapple(hx, hz, T, dl);
    } else if (T < 12.6) {
      // 二: 立ち止まって見回す → 鳥の羽音に驚いて見上げる(斜め前から)
      const hz = HZ1 - .4, hx = PX2(hz), hy = H(hx, hz); const [dx, dz] = dirAt(hz); cam.position.set(hx + dx * 4.2 + 1.9, hy + .7, hz + dz * 4.2); cam.lookAt(hx, hy + 1.5, hz);
      if (T < 7.4) { walking = true; putLoop(lerp(PX2(HZ1), hx, (T - 7) / .4), lerp(HZ1, hz, (T - 7) / .4), dx, dz, 'walk'); } else if (T < 10.6) putClip('look', T - 7.4, hx, hz, dx, dz); else putClip('startle', T - 10.6, hx, hz, dx, dz); dapple(hx, hz, T, dl);
      if (T > 10.6 && T < 11.6) for (const b of birds) { b.visible = true; const i = birds.indexOf(b); b.position.set(hx - 3 + i * .7 + (T - 10.6) * 6, hy + 6 + (T - 10.6) * 4 + Math.sin(i) * 1.5, hz - 2 - i * .4); b.scale.setScalar(.6); } else if (T >= 11.6) for (const b of birds) b.visible = false;
    } else if (T < 14) {
      // 顔の寄り
      const hz = HZ1 - .4, hx = PX2(hz), hy = H(hx, hz); if (close) { hero.mesh.visible = false; hero.shadow.visible = false; close.mesh.visible = true; cam.position.set(hx + 1.2, hy + 1.6, hz - .6); cam.lookAt(hx - .2, hy + 1.52, hz + .5); close.play(T > 13.1 && T < 13.3 ? 'blink' : 'close'); close.update(dt); close.place(hx, hy, hz, false); close.mesh.quaternion.copy(cam.quaternion); tilt.uniforms.uF.value = .55; }
    } else if (T < 16) {
      // 三: 霧の濃くなる森を進む(引きの画)
      const w = (T - 14) / 2; const hz = lerp(HZ1 - .4, SNZ, w); const hx = PX2(hz); walking = true; if (T > 15 && once('drone')) Sfx.play('drone');
      cam.position.set(hx + 12, H(hx, hz) + 4.5, hz + 5); cam.lookAt(hx, H(hx, hz) + 2.4, hz - 2); putLoop(hx, hz, ...dirAt(hz) as [number, number], 'walk'); dapple(hx, hz, T, dl);
    } else if (T < 16 + SNL) {
      // 四: マントが低い枝に引っかかる。振り返り、両手でつかんで引く。枝がしなって外れ、前へつんのめる(真横から)
      const t = T - 16; const [dx, dz] = dirAt(SNZ); const r = putClip('snag', t, PX2(SNZ), SNZ, dx, dz, evFx); sideCam(r.x, r.g, r.z, 7.6, 1.5, 1.4); dapple(r.x, r.z, T, dl); branch.pinned = !!r.pin; if (r.pin) branch.target.copy(r.pin); else branch.target.copy(branch.rest);
      if (t < .62 || (t > 3.4 && t < 4.1)) { stepT += dt; if (stepT > .42) { stepT = 0; Sfx.play('step'); } }
    } else if (T < 22.7) {
      // 五: 霧の中を、崖のほうへ
      const w = (T - 16 - SNL) / (22.7 - 16 - SNL); const hz = lerp(FZ0 + 2.7, FZ0, w); const hx = PX2(hz); walking = true;
      cam.position.set(hx - 10, H(hx, hz) + 3.2, hz + 6); cam.lookAt(hx, H(hx, hz) + 1.6, hz - 3); putLoop(hx, hz, ...dirAt(hz) as [number, number], 'walk'); dapple(hx, hz, T, dl); if (once('rs')) Sfx.play('rustle');
    } else if (T < 22.7 + FLL + .9) {
      // 六: 崖の縁で足もとが崩れ、腕を回して踏みとどまろうとするが、前へ倒れて斜面を転げ落ちる(真横から)
      const tr = T - 22.7; const t = tr < 2.8 ? tr : tr < 5.2 ? 2.8 + (tr - 2.8) / 1.6 : tr - .9; const [dx, dz] = dirAt(FZ0); const K = ((FZ0 - 31) / U - 38) / (94 - 38); const r = putClip('fall', t, PX2(FZ0), FZ0, dx, dz, evFx, v => v < 38 ? v : 38 + (v - 38) * K);
      if (t < 1.1) { stepT += dt; if (stepT > .42) { stepT = 0; Sfx.play('step'); } }
      camLag.lerp(new THREE.Vector3(r.x, r.g, r.z), Math.min(1, dt * 9)); if (t < .1 || dt === 0 || camLag.distanceTo(tmpV.set(r.x, r.g, r.z)) > 12) camLag.set(r.x, r.g, r.z); const far = ease((t - 2.2) / .6); sideCam(camLag.x, camLag.y, camLag.z, lerp(6.4, 10.5, far), lerp(1.4, 3.2, far), 0);
      if (crumbleOn) crumble.forEach((m, i) => { m.position.y -= dt * (3 + i); m.rotation.x += dt * 3; }); if (t > FLL - .7) fade = ease((t - (FLL - .7)) / .6); dapple(r.x, r.z, T, dl);
    } else if (T < 37.4) {
      // 七: 斜面の下。目を覚まし、額に手をやり、手をついて上体を起こし、片膝から立ち上がる(低い真横から)
      const t = T - 22.7 - FLL - .9; fade = 1 - ease(t / 1.2); const [dx, dz] = dirAt(WZ); const r = putClip('wake', Math.max(0, t - .3), PX2(WZ), WZ, dx, dz, evFx); const zoom = ease((t - 4) / 4);
      sideCam(r.x, r.g, r.z, lerp(4.6, 6.2, zoom), lerp(.9, 1.5, zoom), -.4); dapple(r.x, r.z, T, dl * .8);
    } else if (T < 39.6) {
      // 八: 木々の向こうに光。振り向くと、何かが見える(斜め前から、驚き)
      const t = T - 37.4; const hz = WZ - 1.2, hx = PX2(hz), hy = H(hx, hz); const [dx, dz] = dirAt(hz); if (once('swell0')) Sfx.play('swell');
      cam.position.set(hx + dx * 3.6 + 1.4, hy + 1.2, hz + dz * 3.6); cam.lookAt(hx, hy + 1.6, hz); putClip('awe_fq', t, hx, hz, dx, dz); dapple(hx, hz, T, .3);
    } else if (T < 41.8) {
      // 九: 肩越しに。木々の隙間の奥に、雲を突き抜ける塔
      const t = T - 39.6; const hz = WZ - 1.2, hx = PX2(hz), hy = H(hx, hz); const [dx, dz] = dirAt(hz); const k = ease(t / 2.2);
      cam.position.set(hx - dx * 3.2 - 1.2, hy + 1.6, hz - dz * 3.2); cam.lookAt(TX, hy + lerp(4, 12, k), TZ); putClip('awe_bq', t, hx, hz, dx, dz); dapple(hx, hz, T, .25);
    } else if (T < 48.8) {
      // 十: 森を抜け、塔へ駆けだす → 歩みをゆるめて見上げる。カメラは背中から上昇
      if (once('swell')) Sfx.play('swell'); if (T > 43 && once('drone2')) Sfx.play('drone');
      const k = cl((T - 41.8) / 7); const run = k < .38; const hz = TZ + 86 - (run ? k / .38 * 7 : 7 + (k - .38) / .62 * 4); const hx = PX2(hz); const hy = H(hx, hz); walking = k < .8; putLoop(hx, hz, 0, -1, run ? 'run' : walking ? 'walk' : 'idle');
      const up = ease((k - .15) / .85); cam.position.set(hx - 1.2 - up * 1.5, hy + lerp(1.1, 2.6, up), hz + lerp(4, 13, up)); cam.lookAt(TX, lerp(hy + 9, 40, ease(k * 1.1)), TZ); cam.fov = lerp(40, 60, up); cam.updateProjectionMatrix(); tilt.uniforms.uF.value = lerp(.5, .6, up);
      (hero.mat.uniforms.uTint.value as THREE.Color).setRGB(1, 1, 1);
    } else if (T < 55.8) {
      cam.fov = 40; cam.updateProjectionMatrix();
      // 十一: 扉の前へ。重い扉が開き、奥の広間へ続く階段を上って中へ
      const w1 = cl((T - 48.8) / 2.2), w2 = cl((T - 52.8) / 2.6); let hz = lerp(DZ + 12, DZ + 3.2, ease(w1)); if (T > 52.8) hz = lerp(DZ + 3.2, DZ - 5.4, w2); const hx = TX; let hy = H(hx, hz); if (hz < DZ - .5) hy = tower.position.y + Math.min(HF, Math.max(0, (DZ - 1.2 - hz) / .6) * .32);
      walking = (w1 > 0 && w1 < 1) || (T > 52.8 && w2 < 1); const k = ease((T - 48.8) / 7); cam.position.set(TX + lerp(-3.4, -.6, k), tower.position.y + lerp(2.4, 3.4, k), DZ + lerp(19, 11.5, k)); cam.lookAt(TX, tower.position.y + lerp(5, 4.2, k), DZ - 4);
      putLoop(hx, hz, 0, -1, walking ? 'walk' : 'idle', hy); hero.mat.uniforms.uOpacity.value = 1 - ease((T - 54.6) / 1); (hero.mat.uniforms.uTint.value as THREE.Color).setRGB(1, 1, 1).lerp(new THREE.Color(1, .85, .65), ease((DZ - hz) / 4));
      const op = ease((T - 51) / 2.4); doorL.rotation.y = -op * 1.5; doorR.rotation.y = op * 1.5; (inGlow.material as THREE.ShaderMaterial).uniforms.uA.value = op * 1.4; inLamp.intensity = op * 90; for (const l of hallLights) l.intensity = op * 30; if (T > 50.8 && once('door')) { Sfx.play('creak'); Sfx.play('bigdoor'); }
      if (T > 55) fade = -ease((T - 55) / .8);
    } else {
      // 十二: 夕暮れの塔を背に、タイトル
      hero.mesh.visible = hero.shadow.visible = false; const k = cl((T - 55.8) / 5); cam.position.set(TX - 30 + k * 6, 8 + k * 4, TZ + 120 - k * 8); cam.lookAt(TX, lerp(80, 120, k), TZ); tilt.uniforms.uF.value = .7; fade = 0;
      if (once('title')) { const tt = document.createElement('div'); tt.className = 'ititle sky'; tt.innerHTML = `<span class="jp">ひまつぶしの塔<em>2</em></span>`; wrap.appendChild(tt); Sfx.play('unlock'); Bgm.play('title'); }
    }
    // 枝: マントの先に合わせてしなり、外れるとはね返って揺れる
    for (let i = 0; i < veg.length; i++) { const w = vegW[i]; const d = Math.hypot(w.x - cam.position.x, w.z - cam.position.z); veg[i].visible = d > 2.4 + (veg[i] as THREE.Sprite).scale.x * .45 || w.y > cam.position.y + 6; }
    // 見通し: カメラと主人公のあいだに入る巨木の幹は隠す(カメラが幹の中に入らない)
    { const hx = hero.mesh.position.x, hz = hero.mesh.position.z; const ax = cam.position.x, az = cam.position.z; const vx = hx - ax, vz = hz - az, vl = vx * vx + vz * vz || 1;
      for (const g of giants) { const u = Math.max(0, Math.min(1, ((g.position.x - ax) * vx + (g.position.z - az) * vz) / vl)); const d = Math.hypot(ax + vx * u - g.position.x, az + vz * u - g.position.z); g.visible = !(hero.mesh.visible && d < g.userData.r + 1.2 && u < .97); } }
    branch.update(dt, shake); shake = Math.max(0, shake - dt * 1.6);
    if (walking) { hero.update(dt); stepT += dt; if (stepT > .42 && T < 37) { stepT = 0; Sfx.play('step'); } } else if (hero.cur) hero.update(dt * .6);
    // 粒・ほこり・落ち葉
    for (let i = 0; i < NP; i++) { pp[i * 3] += .01 + Math.sin(T + i) * .008; pp[i * 3 + 1] += Math.sin(T * .7 + i) * .004; if (pp[i * 3] > 30) pp[i * 3] = -30; } pg.attributes.position.needsUpdate = true;
    for (let i = 0; i < DN; i++) { if (dv[i * 4 + 3] <= 0) { dp[i * 3 + 1] = -999; continue; } dv[i * 4 + 3] -= dt; dp[i * 3] += dv[i * 4] * dt; dp[i * 3 + 1] += dv[i * 4 + 1] * dt; dp[i * 3 + 2] += dv[i * 4 + 2] * dt; dv[i * 4 + 1] -= dt * 2; } dg3.attributes.position.needsUpdate = true;
    for (let i = 0; i < LN; i++) { lp[i * 3] += (lv[i * 3] + Math.sin(T * 2 + i) * .6) * dt; lp[i * 3 + 1] += lv[i * 3 + 1] * dt; lp[i * 3 + 2] += lv[i * 3 + 2] * dt; if (lp[i * 3 + 1] < 0) { lp[i * 3 + 1] = rnd(14, 22); lp[i * 3] = cam.position.x + rnd(-20, 20); lp[i * 3 + 2] = cam.position.z + rnd(-25, 5); } } lg.attributes.position.needsUpdate = true;
    fadeEl.style.background = fade < 0 ? '#fff' : '#000'; fadeEl.style.opacity = String(Math.abs(fade));
    comp.render();
    const li = lines.findIndex(([a, b]) => T >= a && T < b); if (li !== lastLine) { lastLine = li; tx.classList.remove('on'); if (li >= 0) setTimeout(() => { tx.textContent = lines[li][2]; tx.classList.add('on'); }, 120); }
    if (T > 61) { end(); return; } raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); }); }
