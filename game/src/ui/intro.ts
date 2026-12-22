// はじめて遊ぶ人へ: 森のはずれで大きな獣と戦い、斜面を滑り落ち、霧の森で目覚め、塔に迷いこむまでの映像(約33秒・とばせる)
import * as THREE from 'three';
import { Assets } from '../engine/assets';
import { Actor } from '../engine/sprite';
import { Bgm, Sfx } from '../engine/audio';
import { NOISE } from '../engine/shaders';
import { treeTex, billboard, meadowTex, bushTex, rayTex, stoneTex, tuftTex, slashTex } from '../engine/paintkit';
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

async function loadSheets() {
  if (!Assets.sheets.introhero) { try { await Assets.atlas('introhero', 'introhero'); } catch { } }
  const S: any = Assets.sheets.introhero; if (S?.pages) for (const t of S.pages as THREE.Texture[]) { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; }
  try { await Assets.sheet('R32_shadowWolf'); } catch { }
}

export async function playIntro(): Promise<void> { await loadSheets(); return new Promise(res => {
  const wrap = document.createElement('div'); wrap.className = 'intro'; wrap.innerHTML = `<canvas></canvas><div class="lbx t"></div><div class="lbx b"></div><div class="ifade"></div><div class="itx"></div><button class="iskip">とばす ▶▶</button>`; document.body.appendChild(wrap);
  const cv = wrap.querySelector('canvas') as HTMLCanvasElement, tx = wrap.querySelector('.itx') as HTMLElement, fadeEl = wrap.querySelector('.ifade') as HTMLElement;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(Math.min(1.5, devicePixelRatio)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92; R.outputColorSpace = THREE.SRGBColorSpace;
  let comp: any = null; const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(40, 1, .1, 900);
  const fit = () => { R.setSize(innerWidth, innerHeight, false); comp?.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  const fog = new THREE.FogExp2(0x8ab4c8, .01); scene.fog = fog;
  comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), .55, .5, .8)); comp.addPass(new OutputPass());
  // ぼかし(画面の上下)・周辺減光・暖色
  const tilt = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) }, uF: { value: .48 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uF;varying vec2 vUv;void main(){float d=abs(vUv.y-uF);float k=smoothstep(0.16,0.5,d)*3.2;vec3 c=texture2D(tDiffuse,vUv).rgb;if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<16;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/4.0;s+=texture2D(tDiffuse,vUv+vec2(cos(a),sin(a))*r*k/uRes).rgb;w+=1.0;}c=s/w;}vec2 v=vUv-0.5;v.x*=1.2;c*=1.0-smoothstep(0.35,0.9,length(v))*0.55;c=mix(c,c*vec3(1.08,1.0,0.86),0.45);gl_FragColor=vec4(c,1.0);}' }); comp.addPass(tilt);
  fit(); addEventListener('resize', fit);
  const skyU = { uT: { value: 0 }, uM: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec3 vW;${NOISE}void main(){vec3 d=normalize(vW-cameraPosition);float h=d.y;vec3 day=mix(vec3(0.72,0.84,0.95),vec3(0.26,0.5,0.9),smoothstep(-0.05,0.45,h));vec3 sd=normalize(vec3(-0.4,0.3,-1.0));day+=vec3(1.0,0.9,0.7)*pow(max(0.0,dot(d,sd)),60.0)*0.35;float cl=fbm(d.xz/(h+0.3)*2.0+uT*0.01);day=mix(day,vec3(0.97),smoothstep(0.58,0.82,cl)*smoothstep(0.02,0.3,h)*0.6);
    vec3 night=mix(vec3(0.62,0.32,0.52),vec3(0.06,0.04,0.16),smoothstep(-0.1,0.55,h));float st=step(0.997,fract(sin(dot(floor(d.xy*400.0+d.z*300.0),vec2(12.9898,78.233)))*43758.5453));night+=st*smoothstep(0.1,0.3,h)*vec3(0.9,0.9,1.0);night+=vec3(0.6,0.3,0.6)*smoothstep(0.6,0.9,fbm(d.xz*3.0+uT*0.02))*0.3*smoothstep(0.0,0.4,h);
    gl_FragColor=vec4(mix(day,night,uM),1.0);}` })); scene.add(sky);
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.6); sun.position.set(-30, 40, -60); scene.add(sun); const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x4a6a3a, .9); scene.add(hemi);

  // ---- 地形: 小道・崖の上の台地・小川・塔前の広場 ----
  const TZ = -150, SZ = -58; const pathX = (z: number) => Math.sin(z * .04) * 6; const TX = pathX(TZ);
  const H = (x: number, z: number) => { const path = Math.abs(x - pathX(z)); let h = (Math.sin(x * .05) * Math.cos(z * .04) + Math.sin(x * .13 + z * .09) * .4) * 2.2; h *= Math.min(1, path / 14); const sd = Math.abs(z - SZ); if (sd < 6) h -= (1 - sd / 6) * 1.8; const pd = Math.hypot(x - TX, z - (TZ + 26)); if (pd < 16) h *= pd / 16; h += 16 * ease((z - 34) / 26) * (1 + Math.max(0, path - 10) * .02); return h; };
  const gg = new THREE.PlaneGeometry(600, 600, 260, 260); gg.rotateX(-Math.PI / 2); const gp = gg.attributes.position as THREE.BufferAttribute; const gc = new Float32Array(gp.count * 3); const c = new THREE.Color();
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); gp.setY(i, H(x, z)); const path = Math.abs(x - pathX(z)); c.setHSL(.27 + Math.sin(x * .2 + z * .13) * .02, .5, .33 + Math.sin(x * .07) * .04); if (z > 34 && z < 60) c.lerp(new THREE.Color(0x6a7a3a), .35); if (path < 2.2 && z < 34) c.set(0xb8a47a); else if (path < 3 && z < 34) c.lerp(new THREE.Color(0xb8a47a), .5); if (Math.abs(z - SZ) < 4.5) c.lerp(new THREE.Color(0x5a6a4a), .5); gc.set([c.r, c.g, c.b], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(gc, 3)); gg.computeVertexNormals(); { const mt = meadowTex(); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(60, 60); scene.add(new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, map: mt, roughness: 1 }))); }
  const kinds: ('broad' | 'pine' | 'sakura' | 'birch')[] = ['broad', 'broad', 'pine', 'birch', 'broad', 'sakura']; const TT = kinds.map((k, i) => treeTex(k, 20 + i));
  const nearPath = (x: number, z: number, d: number) => Math.abs(x - pathX(z)) < d; void nearPath; const blocked = (x: number, z: number) => Math.hypot(x - TX, z - TZ) < 30 || Math.hypot(x - TX, z - (TZ + 40)) < 20 || (z > 52 && z < 84 && x > pathX(60) - 3 && x < pathX(60) + 24);
  for (let i = 0; i < 230; i++) { const z = rnd(-140, 30), side = Math.random() < .5 ? -1 : 1, x = pathX(z) + side * rnd(7.5, 18); if (blocked(x, z)) continue; const sc = rnd(7, 13); const b = billboard(TT[[0, 1, 2, 2, 3, 4][(Math.random() * 6) | 0]], sc * .75, sc); b.position.set(x, H(x, z) - .4, z); scene.add(b); }
  for (let i = 0; i < 90; i++) { const z = rnd(62, 110), x = pathX(60) + rnd(-40, 40); if (Math.abs(x - pathX(60)) < 8 && z < 80 || blocked(x, z)) continue; const sc = rnd(7, 12); const b = billboard(TT[[0, 1, 2, 3][(Math.random() * 4) | 0]], sc * .75, sc); b.position.set(x, H(x, z) - .4, z); scene.add(b); }
  for (let i = 0; i < 170; i++) { const z = rnd(-260, 30), side = Math.random() < .5 ? -1 : 1, x = pathX(z) + side * rnd(7, 70); if (blocked(x, z)) continue; const sc = rnd(4.5, 8.5); const b = billboard(TT[(Math.random() * TT.length) | 0], sc * .8, sc); b.position.set(x, H(x, z) - .3, z); scene.add(b); }
  const BT = [0, 1, 2, 3].map(i => bushTex(i)); for (let i = 0; i < 280; i++) { const z = rnd(-150, 100), side = Math.random() < .5 ? -1 : 1, x = pathX(z) + side * rnd(2.6, 9); if (z > 56 && z < 76 && Math.abs(x - pathX(z)) < 7) continue; const sc = rnd(1, 2.4); const b = billboard(BT[i % 4], sc * 1.5, sc); b.position.set(x, H(x, z) - .1, z); scene.add(b); }
  const GT = [0, 1, 2].map(i => tuftTex('grass', i)); for (let i = 0; i < 700; i++) { const z = rnd(-150, 90), x = pathX(z) + (Math.random() < .5 ? -1 : 1) * rnd(1.9, 12); if (Math.abs(z - SZ) < 3.6) continue; const sc = rnd(.5, 1.1); const b = billboard(GT[i % 3], sc * 1.2, sc); b.position.set(x, H(x, z) - .05, z); scene.add(b); }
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
    for (let i = 0; i < 70; i++) { const x = sx + rnd(-50, 50); if (Math.abs(x - sx) < 2.6) continue; const side = Math.random() < .5 ? -1 : 1; const z = SZ + side * rnd(3.2, 4.6); if (i % 2) rock(x, -.25, z, rnd(.25, .7)); else { const b = billboard(RT[i % 2], 1.4, rnd(1.2, 2)); b.position.set(x, -.4, z); scene.add(b); } }
    for (let i = 0; i < 26; i++) { const x = sx + rnd(-25, 25); if (Math.abs(x - sx) < 3) continue; const lp = new THREE.Mesh(new THREE.CircleGeometry(rnd(.25, .5), 12, .3, 5.9), new THREE.MeshStandardMaterial({ color: 0x4a9a4a, roughness: .6 })); lp.rotation.x = -Math.PI / 2; lp.position.set(x, -.42, SZ + rnd(-2.6, 2.6)); scene.add(lp); if (i % 3 === 0) { const fl = new THREE.Mesh(new THREE.ConeGeometry(.14, .2, 6), new THREE.MeshStandardMaterial({ color: 0xffb8d0, emissive: 0x442233 })); fl.position.set(lp.position.x, -.3, lp.position.z); scene.add(fl); } } }

  // ---- 塔: 石積み・控え壁・つた・旗・灯籠・張り出した玄関(中に階段と灯り) ----
  const tower = new THREE.Group(); const tm = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uM: skyU.uM }, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec3 vW;varying vec2 vUv;${NOISE}float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){float a=vUv.x*60.0,y=vW.y*0.85;float row=floor(y);float off=mod(row,2.0)*0.5;vec2 b=vec2(a+off,y);vec2 id=floor(b),f=fract(b);float mort=smoothstep(0.0,0.06,f.x)*smoothstep(1.0,0.94,f.x)*smoothstep(0.0,0.1,f.y)*smoothstep(1.0,0.9,f.y);float v=h1(id);
    vec3 stone=mix(vec3(0.74,0.68,0.62),vec3(0.86,0.8,0.72),v)*(0.85+0.15*fbm(vec2(a*0.6,y*0.6)));stone*=0.55+0.45*mort;float sideL=0.55+0.45*cos((vUv.x-0.62)*6.2831);stone*=0.55+0.55*sideL;float moss=smoothstep(14.0,0.0,vW.y)*fbm(vec2(a*0.3,y*0.4));stone=mix(stone,vec3(0.3,0.42,0.22),moss*0.6);float band=1.0-smoothstep(0.0,0.06,abs(fract(vW.y/30.0-0.2)-0.5)-0.44);stone*=1.0-band*0.35;
    vec2 wp=vec2(fract(a/7.0),fract(vW.y/18.0));float win=step(0.4,wp.x)*step(wp.x,0.6)*step(0.35,wp.y)*step(wp.y,0.62)*step(0.55,h1(vec2(floor(a/7.0),floor(vW.y/18.0))));float lit=mix(0.25,1.4,uM);stone=mix(stone,vec3(1.0,0.78,0.42)*(lit+0.2*sin(uT*2.0+vW.y)),win*smoothstep(-0.2,0.6,uM+0.2));stone=mix(stone,stone*vec3(0.62,0.5,0.78),uM*0.55);gl_FragColor=vec4(stone,1.0);}` });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(11, 15, 420, 120, 40, true), tm); body.position.y = 205; tower.add(body);
  const bandM = new THREE.MeshStandardMaterial({ map: stoneTex(1, 0), color: 0xb8a8c8, roughness: .7 }); for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(15 - i * .28 + .3, .9, 10, 64), bandM); r.rotation.x = Math.PI / 2; r.position.y = 6 + i * 30; tower.add(r); }
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 17.4, 2.4, 80), new THREE.MeshStandardMaterial({ map: stoneTex(0, .8), color: 0xd0c4b0, roughness: .95 })); (plinth.material as any).map.wrapS = THREE.RepeatWrapping; (plinth.material as any).map.repeat.set(8, 1); plinth.position.y = 1; tower.add(plinth);
  const btM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .5), color: 0xd8ccb8, roughness: .9 }); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3; if (Math.abs(Math.sin(a) - 1) < .25) continue; const bt = new THREE.Mesh(new THREE.BoxGeometry(2, 22, 3.2), btM); bt.position.set(Math.cos(a) * 15.6, 11, Math.sin(a) * 15.6); bt.rotation.y = -a; tower.add(bt); const cap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3, 4), btM); cap.position.set(bt.position.x, 23.4, bt.position.z); cap.rotation.y = -a + Math.PI / 4; tower.add(cap); }
  const IT = [tuftTex('ivy', 0), tuftTex('ivy', 1)]; for (let i = 0; i < 40; i++) { const a = rnd(-.2, Math.PI + .2); const y = rnd(0, 26); const iv = new THREE.Mesh(new THREE.PlaneGeometry(rnd(2, 4), rnd(3, 7)), new THREE.MeshStandardMaterial({ map: IT[i % 2], transparent: true, alphaTest: .4, side: THREE.DoubleSide })); const r = 15.05 - y * .01; iv.position.set(Math.cos(a) * r, y + 2, Math.sin(a) * r); iv.lookAt(Math.cos(a) * 40, y + 2, Math.sin(a) * 40); if (Math.abs(Math.cos(a)) < .25 && y < 12) continue; tower.add(iv); }
  // 張り出した玄関(壁から外へ6m)。中は奥へ上る階段と、上から差す灯り
  const pz0 = 14.6, pz1 = 21.5; const porchM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .3), color: 0xe4d8c4, roughness: .9 });
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material = porchM) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); tower.add(b); return b; };
  box(2.6, 11, pz1 - pz0, -4.6, 5.5, (pz0 + pz1) / 2); box(2.6, 11, pz1 - pz0, 4.6, 5.5, (pz0 + pz1) / 2); box(11.8, 3.2, pz1 - pz0, 0, 9.6, (pz0 + pz1) / 2); const roof = new THREE.Mesh(new THREE.CylinderGeometry(0, 8.4, 4, 4, 1), new THREE.MeshStandardMaterial({ color: 0x5a3a6a, roughness: .6 })); roof.rotation.y = Math.PI / 4; roof.scale.z = .75; roof.position.set(0, 13.2, (pz0 + pz1) / 2); tower.add(roof);
  const inM = new THREE.MeshStandardMaterial({ map: stoneTex(1, 0), color: 0x9a8aa8, roughness: .9, side: THREE.DoubleSide }); box(6.6, 8, .3, 0, 4, pz0 + .2, inM); box(.3, 8, pz1 - pz0, -3.3, 4, (pz0 + pz1) / 2, inM); box(.3, 8, pz1 - pz0, 3.3, 4, (pz0 + pz1) / 2, inM); box(6.6, .3, pz1 - pz0, 0, 8, (pz0 + pz1) / 2, inM);
  for (let i = 0; i < 9; i++) box(5.6, .32, .62, 0, .16 + i * .32, pz1 - 1.2 - i * .6, new THREE.MeshStandardMaterial({ color: 0xd8c8b0, roughness: .8 }));
  const inGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform float uA;varying vec2 vUv;void main(){float a=smoothstep(0.0,0.5,vUv.y)*(1.0-abs(vUv.x-0.5)*1.6);vec3 c=mix(vec3(1.0,0.6,0.3),vec3(1.0,0.95,0.8),vUv.y);gl_FragColor=vec4(c*a*uA,1.0);}' })); inGlow.position.set(0, 4.6, pz0 + .4); tower.add(inGlow);
  const inLamp = new THREE.PointLight(0xffc880, 0, 14, 1.5); inLamp.position.set(0, 6, pz0 + 2.5); tower.add(inLamp);
  const dmM = new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: .7 }); const dg = new THREE.BoxGeometry(3.3, 7.6, .4); dg.translate(1.65, 3.8, 0); const doorL = new THREE.Mesh(dg, dmM); const dg2 = new THREE.BoxGeometry(3.3, 7.6, .4); dg2.translate(-1.65, 3.8, 0); const doorR = new THREE.Mesh(dg2, dmM); doorL.position.set(-3.3, 0, pz1 - .1); doorR.position.set(3.3, 0, pz1 - .1); tower.add(doorL, doorR);
  for (const d of [doorL, doorR]) for (let k = 0; k < 3; k++) { const s2 = d === doorL ? 1 : -1; const strap = new THREE.Mesh(new THREE.BoxGeometry(3.1, .18, .08), new THREE.MeshStandardMaterial({ color: 0x2a2a30, metalness: .6, roughness: .4 })); strap.position.set(s2 * 1.6, 1.2 + k * 2.6, .24); d.add(strap); }
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, .45, 10, 28, Math.PI), new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: .6, roughness: .3 })); arch.position.set(0, 7.6, pz1 + .1); tower.add(arch);
  const lanterns: THREE.PointLight[] = []; for (const s2 of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, 4, 8), new THREE.MeshStandardMaterial({ color: 0x2a2a34, metalness: .5 })); post.position.set(s2 * 7.2, 2, pz1 + 2); tower.add(post); const lb = new THREE.Mesh(new THREE.BoxGeometry(.7, .9, .7), new THREE.MeshBasicMaterial({ color: 0xffd890 })); lb.position.set(s2 * 7.2, 4.3, pz1 + 2); tower.add(lb); const pl = new THREE.PointLight(0xffc070, 0, 16, 1.6); pl.position.copy(lb.position); tower.add(pl); lanterns.push(pl);
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(2, 6, 1, 8), new THREE.MeshStandardMaterial({ color: 0x5a2a7a, side: THREE.DoubleSide, roughness: .8 })); ban.position.set(s2 * 9.8, 14, 14.2); ban.rotation.y = s2 * .3; tower.add(ban); }
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(13, 64), new THREE.MeshStandardMaterial({ map: stoneTex(0, .4), color: 0xd8ccb8, roughness: .95 })); (plaza.material as any).map.wrapS = (plaza.material as any).map.wrapT = THREE.RepeatWrapping; plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, .06, 26); tower.add(plaza);
  tower.position.set(TX, H(TX, TZ + 26) - .02, TZ); scene.add(tower);

  // 崖と滝(序の場面で見える)
  const wfM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT;varying vec2 vUv;varying vec3 vW;${NOISE}void main(){float n=fbm(vec2(vUv.x*8.0,vUv.y*3.0+uT*2.4));float s=fbm(vec2(vUv.x*20.0,vUv.y*6.0+uT*3.5));vec3 c=mix(vec3(0.55,0.75,0.85),vec3(1.0),smoothstep(0.35,0.8,n));float a=smoothstep(0.0,0.12,vUv.x)*smoothstep(1.0,0.88,vUv.x)*(0.75+0.25*s);gl_FragColor=vec4(c,a*0.92);}` });
  { const cx0 = -42, cz0 = -36, ch = 28; const cliff = new THREE.Mesh(new THREE.BoxGeometry(46, ch, 14, 24, 14, 4), new THREE.MeshStandardMaterial({ map: stoneTex(0, .9), color: 0x6e6a62, roughness: 1 })); { const cp = cliff.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i); cp.setXYZ(i, x + Math.sin(y * .7 + z) * .8, y, z + Math.sin(x * .5 + y * .3) * 1.4); } cliff.geometry.computeVertexNormals(); (cliff.material as any).map.wrapS = (cliff.material as any).map.wrapT = THREE.RepeatWrapping; (cliff.material as any).map.repeat.set(4, 3); }
    cliff.position.set(cx0, ch / 2 - 1, cz0); scene.add(cliff); const top = new THREE.Mesh(new THREE.BoxGeometry(48, 1.4, 16), new THREE.MeshStandardMaterial({ color: 0x4a7a3a, roughness: 1 })); top.position.set(cx0, ch - .6, cz0); scene.add(top);
    for (let i = 0; i < 40; i++) { const sc = rnd(6, 10); const b = billboard(TT[i % 4], sc * .8, sc); b.position.set(cx0 + rnd(-23, 23), ch - .4, cz0 + rnd(-7, 6)); scene.add(b); }
    const wf = new THREE.Mesh(new THREE.PlaneGeometry(6, ch + 1), wfM); wf.position.set(cx0 + 6, ch / 2 - .5, cz0 + 7.3); scene.add(wf);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(7, 40), stM); pool.rotation.x = -Math.PI / 2; pool.position.set(cx0 + 6, H(cx0 + 6, cz0 + 11) + .15, cz0 + 11); scene.add(pool);
    const sprayM = new THREE.SpriteMaterial({ map: rayTex(), color: 0xffffff, transparent: true, opacity: .35, depthWrite: false }); for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(sprayM); sp.scale.set(rnd(5, 8), rnd(3, 5), 1); sp.position.set(cx0 + 6 + rnd(-3, 3), H(cx0 + 6, cz0 + 9) + 1.5, cz0 + 9 + rnd(-1, 1)); scene.add(sp); } }
  const birds: THREE.Line[] = []; for (let i = 0; i < 9; i++) { const b = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.7, 0, 0), new THREE.Vector3(0, -.2, 0), new THREE.Vector3(.7, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x2a3040 })); b.visible = false; scene.add(b); birds.push(b); }
  // 霧
  const mistM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uA: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${NOISE}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.7,0.78,0.86),vec3(0.95,0.96,1.0),n),n*1.6*uA*e);}` });
  for (let i = 0; i < 30; i++) { const z = rnd(-170, 40); const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 14), mistM); m.position.set(rnd(-40, 40), H(0, z) + rnd(1, 9), z); m.rotation.y = rnd(-.6, .6); scene.add(m); }

  // ---- 役者: 主人公(映像用の細かい絵)と獣 ----
  const S: any = Assets.sheets.introhero || Assets.sheets.hero; const L = S.layout; const an = (k: string, ms: number) => (L[k] || L['sword|' + k] || [0]).map((cc: number) => [cc, ms] as [number, number]);
  const hero = new Actor(S, scene, 1.1, { walk_b: an('walk_b', 95), walk_s: an('walk_s', 95), walk_f: an('walk_f', 95), idle_b: an('idle_b', 280), idle_s: an('idle_s', 280), idle_f: an('idle_f', 280), atk0: an('atk0_s', 60), atk1: an('atk1_s', 60), hurt: an('hurt_s', 999), dodge: an('dodge_s', 110) });
  const wolfS: any = Assets.sheets['R32_shadowWolf']; const wolf = wolfS ? new Actor(wolfS, scene, 1.5) : null; wolf?.play('idle');
  const slashM = new THREE.MeshBasicMaterial({ map: slashTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 }); const slash = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), slashM); scene.add(slash);
  const NP = 600; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) pp.set([rnd(-30, 30), rnd(0, 18), rnd(-170, 100)], i * 3); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pm = new THREE.PointsMaterial({ size: .22, color: 0xffe8f0, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(pg, pm));
  // 土ぼこり・火花
  const DN = 160; const dg3 = new THREE.BufferGeometry(); const dp = new Float32Array(DN * 3).fill(-999); const dv = new Float32Array(DN * 4); dg3.setAttribute('position', new THREE.BufferAttribute(dp, 3)); const dm = new THREE.PointsMaterial({ size: .5, color: 0xd8c8a8, transparent: true, opacity: .7, depthWrite: false }); scene.add(new THREE.Points(dg3, dm)); let di = 0;
  const dust = (x: number, y: number, z: number, n: number, sp = 2) => { for (let k = 0; k < n; k++) { const i = di++ % DN; dp.set([x + rnd(-.5, .5), y + rnd(0, .4), z + rnd(-.5, .5)], i * 3); dv.set([rnd(-sp, sp), rnd(.5, sp * 1.2), rnd(-sp, sp), 1.2], i * 4); } };
  const SN = 80; const sg = new THREE.BufferGeometry(); const spp = new Float32Array(SN * 3).fill(-999); const sv = new Float32Array(SN * 4); sg.setAttribute('position', new THREE.BufferAttribute(spp, 3)); const smt = new THREE.PointsMaterial({ size: .22, color: 0xfff0b0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(sg, smt)); let si = 0;
  const spark = (x: number, y: number, z: number, n: number) => { for (let k = 0; k < n; k++) { const i = si++ % SN; spp.set([x, y, z], i * 3); sv.set([rnd(-7, 7), rnd(-2, 7), rnd(-7, 7), .5], i * 4); } };

  const lines: [number, number, string][] = [[1, 5.6, 'はるか遠く、雲の上まで伸びる塔があるという。'], [6.6, 12.4, '何もすることのない午後。ひまつぶしに、森の奥まで歩いてみた。'], [13.4, 18.8, '森のはずれで、大きな獣に出くわした。'], [19.4, 22.8, '足もとが崩れ、斜面を転がり落ちて——'], [23.6, 26.8, '……気がつくと、見知らぬ森の中にいた。'], [27.4, 31.2, '霧の向こうに、あの塔が立っていた。'], [31.8, 35, '扉が、ひとりでに開く。まるで、待っていたかのように。']];
  let t0 = performance.now(), done = false, lastLine = -1, raf = 0; const fired = new Set<string>(); const once = (k: string) => fired.has(k) ? false : (fired.add(k), true); Bgm.play('title');
  const end = () => { if (done) return; done = true; wrap.classList.add('out'); setTimeout(() => { cancelAnimationFrame(raf); R.dispose(); wrap.remove(); removeEventListener('resize', fit); res(); }, 800); };
  (wrap.querySelector('.iskip') as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.play('ui'); end(); };
  let last = 0; const camF = new THREE.Vector3(), camR = new THREE.Vector3();
  // 主人公を置く: 向き(進む方向)とカメラから、前・後ろ・横と左右反転を決める
  const putHero = (x: number, z: number, y: number, fx: number, fz: number, mode: 'walk' | 'idle' | 'pose', pose = '', roll = 0) => {
    cam.getWorldDirection(camF); camR.set(-camF.z, 0, camF.x).normalize(); const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const dF = fx * camF.x + fz * camF.z, dR = fx * camR.x + fz * camR.z; let view = 's'; if (Math.abs(dF) > Math.abs(dR) * 1.25) view = dF > 0 ? 'b' : 'f'; const flip = view === 's' ? dR < 0 : false;
    if (mode === 'pose') hero.play(pose, pose !== 'hurt' && pose !== 'dodge' ? false : true); else hero.play(mode + '_' + view);
    hero.place(x, y, z, flip); hero.mesh.quaternion.copy(cam.quaternion); hero.mesh.rotateZ(roll); hero.shadow.position.y = H(x, z) + .04; return flip; };
  const MAP: [number, number, number, number][] = [[13, 19.2, 0, 6.2], [19.2, 23, 6.2, 10.6], [23, 25.6, 10.6, 13.2], [25.6, 27, 15.2, 16.6], [27, 31.5, 16.6, 22], [31.5, 36.5, 22, 27], [36.5, 60, 27, 50.5]];
  const mapT = (n: number) => { if (n < 13) return n - 13; for (const [a, b, c2, d] of MAP) if (n < b) return c2 + (n - a) / (b - a) * (d - c2); return n - 10; };
  const frame = (now: number) => { if (done) return; const T = Math.max(0, (now - t0) / 1000); const dt = Math.min(.05, T - last); last = T; skyU.uT.value = T; tm.uniforms.uT.value = T; mistM.uniforms.uT.value = T; wfM.uniforms.uT.value = T; const t = mapT(T);
    const nk = ease((t - 15.5) / 5) * .85; skyU.uM.value = nk; const mistA = Math.max(ease((t - 9.6) / 1.5) * (1 - ease((t - 15) / 2.5)), 0); mistM.uniforms.uA.value = mistA;
    for (const r of rays) ((r.material as THREE.MeshBasicMaterial).opacity = .2 * (1 - nk) * (1 - mistA) * (.6 + .4 * Math.sin(t * .7 + r.position.z)));
    fog.color.lerpColors(new THREE.Color(0x8ab4c8), new THREE.Color(0x5a4070), nk); fog.color.lerp(new THREE.Color(0xd8e0e8), mistA * .8); fog.density = (T < 6 ? .0035 : .0065) - nk * .002 + mistA * .03;
    sun.intensity = lerp(2.6, .5, nk); hemi.intensity = lerp(.9, .55, nk); hemi.color.lerpColors(new THREE.Color(0xcfe4ff), new THREE.Color(0xb890d8), nk); pm.color.lerpColors(new THREE.Color(0xffe8f0), new THREE.Color(0xffd0a0), nk);
    for (const l of lanterns) l.intensity = nk * 40; tilt.uniforms.uF.value = .48;
    let fade = 0; slashM.opacity = Math.max(0, slashM.opacity - dt * 5);
    const wz0 = 72.5, bz = 66; const bx = pathX(60);
    if (T < 6) {
      // 序: 森と滝の上を渡り、はるか遠くに雲を突く塔が霞む(上空から)
      const k = ease(T / 6); if (wolf) wolf.mesh.visible = wolf.shadow.visible = false; hero.mesh.visible = hero.shadow.visible = false;
      cam.position.set(lerp(-14, 2, k), lerp(40, 28, k), lerp(120, 92, k)); cam.lookAt(lerp(-30, TX, k), lerp(8, 30, k), lerp(-20, TZ, k)); tilt.uniforms.uF.value = .55; fade = 1 - ease(T / 1.2);
      birds.forEach((b, i) => { const q = (T * .07 + i * .045) % 1; b.position.set(-40 + q * 80 + (i % 3) * 2, 30 + Math.sin(T + i) * 1.5 + (i % 2) * 2, 80 - q * 60 - i); const f = Math.sin(T * 9 + i) * .5; const pp2 = b.geometry.attributes.position as THREE.BufferAttribute; pp2.setY(0, f); pp2.setY(2, f); pp2.needsUpdate = true; b.visible = true; });
    } else if (T < 13) {
      // 主人公の登場: 小道を歩いてくる → 足を止め、物音に振り向く
      birds.forEach(b => b.visible = false); hero.mesh.visible = hero.shadow.visible = true; fade = 1 - ease((T - 6) / .5);
      const walk = cl((T - 6) / 5.2); const hz = lerp(48, 64, ease(walk) * .3 + walk * .7); const hx = pathX(hz); const hy = H(hx, hz);
      if (T < 9.6) { const k = ease((T - 6) / 3.6); cam.position.set(hx + lerp(2.6, 3.4, k), hy + lerp(1.2, 1.6, k), hz + lerp(4.6, 5.4, k)); cam.lookAt(hx, hy + 1.2, hz); putHero(hx, hz, hy, 0, 1, 'walk'); }
      else { const k = ease((T - 9.6) / 3.4); cam.position.set(hx - lerp(4.2, 2.2, k), hy + lerp(1.8, 1.6, k), hz - lerp(3.4, 4.6, k)); cam.lookAt(hx + .5, hy + 1.2, hz + 6);
        if (T < 11.2) putHero(hx, hz, hy, 0, 1, walk < 1 ? 'walk' : 'idle'); else putHero(hx, hz, hy, 0, 1, 'idle'); }
      hero.update(dt);
      if (wolf) { const show = T > 11.2; wolf.mesh.visible = wolf.shadow.visible = show; if (show) { const k = ease((T - 11.2) / 1.8); const wz = lerp(80, 72.5, k); wolf.play(k < 1 ? 'walk' : 'idle'); wolf.update(dt); wolf.place(bx, H(bx, wz), wz, true); wolf.mesh.quaternion.copy(cam.quaternion); wolf.shadow.position.y = H(bx, wz) + .04; wolf.mat.uniforms.uEmerge.value = Math.min(1, (T - 11.2) * 2); if (once('growl')) Sfx.play('slam'); } }
    } else if (t < 6.2) {
      // 一: 台地での戦い(横から)
      hero.mesh.visible = hero.shadow.visible = true; if (wolf) wolf.mesh.visible = wolf.shadow.visible = true;
      const k = ease(t / 6.2); cam.position.set(bx + lerp(15, 12.5, k), H(bx, bz) + lerp(3.4, 2.6, k), bz + 3 + k * .6); cam.lookAt(bx, H(bx, bz) + 1.3, bz + 3);
      let hz = bz, hy = H(bx, hz), wz = wz0; let pose = 'idle'; let roll = 0;
      if (t > 1.1 && t < 1.5) pose = 'atk0'; else if (t >= 1.5 && t < 2.3) pose = 'atk1';
      if (t > 1.3 && once('s1')) { slash.position.set(bx, hy + 1.2, bz + 1.6); slash.lookAt(cam.position); slash.rotateZ(.4); slashM.opacity = 1; spark(bx, hy + 1.1, wz0 - 1.2, 18); Sfx.play('hit'); }
      if (t > 1.8 && once('s2')) { slash.position.set(bx, hy + 1.0, bz + 1.6); slash.lookAt(cam.position); slash.rotateZ(-2.2); slashM.opacity = 1; spark(bx, hy + 1, wz0 - 1.2, 24); Sfx.play('crit'); }
      if (wolf) { let wa = 'idle'; if (t > 1.3 && t < 1.6 || t > 1.8 && t < 2.1) wa = 'rec'; if (t > 2.9 && t < 3.6) wa = 'wind'; if (t >= 3.6 && t < 4.2) { wa = 'atk'; wz = lerp(wz0, bz + 1.8, ease((t - 3.6) / .25)); } if (t >= 4.2) { wa = 'idle'; wz = lerp(bz + 1.8, wz0 - 1, ease((t - 4.2) / 1)); } wolf.play(wa); wolf.update(dt); wolf.place(bx, H(bx, wz), wz, false); wolf.mesh.quaternion.copy(cam.quaternion); wolf.shadow.position.y = H(bx, wz) + .04; wolf.mat.uniforms.uFlash.value = (t > 1.3 && t < 1.45) || (t > 1.8 && t < 1.95) ? .4 : 0; }
      if (t >= 3.8 && once('hitme')) { spark(bx, hy + 1.2, bz + .5, 30); Sfx.play('hurt'); dust(bx, hy, bz, 14); }
      if (t >= 3.8) { pose = t < 4.8 ? 'hurt' : 'dodge'; hz = lerp(bz, 60.3, ease((t - 3.8) / 1.1)); hy = H(bx, hz); if (t > 4.9) { hy += Math.sin((t - 4.9) * 9) * .05; } }
      if (t > 5.3) { if (once('crum')) { Sfx.play('slam'); dust(bx, H(bx, 60), 60, 30, 3); } crumble.forEach((m, i) => { m.position.y -= dt * (4 + i) * ease((t - 5.3) / .4); m.rotation.x += dt * 3; }); hz = lerp(60.3, 58.8, ease((t - 5.3) / .9)); hy = H(bx, hz) + .2; roll = -ease((t - 5.3) / .9) * 1.2; pose = 'hurt'; }
      putHero(bx, hz, hy, 0, 1, pose === 'idle' ? 'idle' : 'pose', pose, roll); hero.update(dt);
    } else if (t < 10.6) {
      // 二: 斜面を転がり落ちる(横から追う)
      if (wolf) wolf.mesh.visible = wolf.shadow.visible = false; const k = cl((t - 6.2) / 3.6); const e = k * k * (3 - 2 * k) * .4 + k * .6; const hz = lerp(58.8, 31, e); const hx = pathX(hz) + Math.sin(k * 7) * .6; const hy = H(hx, hz) + .25 + Math.abs(Math.sin(k * 14)) * .5;
      cam.position.set(hx + 8.5, hy + 3.4, hz + 2.5); cam.lookAt(hx, hy + .3, hz - 1.2); putHero(hx, hz, hy, 0, -1, 'pose', k < .85 ? 'hurt' : 'dodge', -k * 18); hero.update(dt); if (Math.random() < .5) dust(hx, H(hx, hz), hz, 2, 1.5); if (t > 9.6) fade = ease((t - 9.6) / .9);
    } else if (t < 16.6) {
      // 三: 霧の森で目を覚ます → 歩き出す
      fade = 1 - ease((t - 10.8) / 1.4); const wake = ease((t - 12.6) / .9); const walk = cl((t - 13.6) / 3); const hz = lerp(27, 12, walk); const hx = pathX(hz); const hy = H(hx, hz) + (1 - wake) * .15;
      if (t < 13.6) { const k = ease((t - 10.6) / 3); cam.position.set(hx - 5.5 + k * 1.2, hy + lerp(1.8, 2.4, k), hz - 6.5 + k); cam.lookAt(hx, hy + .4 + wake * .5, hz); putHero(hx, hz, hy, 0, -1, wake < .5 ? 'pose' : 'idle', 'hurt', (1 - wake) * Math.PI / 2); }
      else { const k = ease((t - 13.6) / 3); cam.position.set(hx + lerp(-2.6, -1.6, k), hy + lerp(2.2, 2.6, k), hz + lerp(5.5, 7, k)); cam.lookAt(hx, hy + 1, hz - 2); putHero(hx, hz, hy, pathX(hz - 1) - hx, -1, 'walk'); }
      hero.update(dt);
    } else if (t < 22) {
      // 四: 石橋を渡り、霧が晴れて塔が見える
      const walk = cl((t - 16.6) / 5.4); const hz = lerp(SZ + 9, SZ - 9, walk); const hx = pathX(hz); const bk = Math.abs(hz - SZ) < 6.6 ? Math.max(0, Math.sin((hz - SZ + 6.5) / 13 * Math.PI) * 1.55 + .45 - H(hx, hz)) : 0; const hy = H(hx, hz) + bk;
      const k = ease((t - 16.6) / 5.4); if (t < 19.2) { cam.position.set(hx + 9, hy + 2.2, SZ + 3); cam.lookAt(hx, hy + 1, hz); } else { const k2 = ease((t - 19.2) / 2.8); cam.position.set(hx + lerp(-2, -1, k2), hy + lerp(1.4, .8, k2), hz + lerp(8, 6, k2)); cam.lookAt(TX, lerp(30, 120, k2), TZ); } void k;
      putHero(hx, hz, hy, pathX(hz - 1) - hx, -1, 'walk'); hero.update(dt);
    } else {
      // 五: 扉が開き、中の灯りと階段が見える → 入っていく
      const DZ = TZ + pz1; const walk1 = cl((t - 22) / 2.4), walk2 = cl((t - 25) / 2.6); let hz = lerp(DZ + 12, DZ + 4, ease(walk1)); if (t > 25) hz = lerp(DZ + 4, DZ - 3.5, walk2); const hx = TX; let hy = H(hx, hz); if (hz < DZ - .5) hy = tower.position.y + Math.max(0, (DZ - 1.2 - hz) / .6) * .32;
      const k = ease((t - 22) / 6); cam.position.set(TX + lerp(-3, -.6, k), tower.position.y + lerp(2.8, 3.4, k), DZ + lerp(20, 12.5, k)); cam.lookAt(TX, tower.position.y + lerp(4.5, 3.8, k), DZ - 2);
      if (t < 24.4) putHero(hx, hz, hy, 0, -1, t < 22 + 2.3 ? 'walk' : 'idle'); else if (t < 25) putHero(hx, hz, hy, 0, -1, 'idle'); else putHero(hx, hz, hy, 0, -1, 'walk');
      hero.mat.uniforms.uOpacity.value = 1 - ease((t - 26.6) / 1); hero.update(dt);
      const op = ease((t - 23) / 2.2); doorL.rotation.y = -op * 1.5; doorR.rotation.y = op * 1.5; (inGlow.material as THREE.ShaderMaterial).uniforms.uA.value = op * 1.3; inLamp.intensity = op * 60; if (t > 23 && once('door')) Sfx.play('door');
    }
    // 粒子
    for (let i = 0; i < NP; i++) { pp[i * 3] += .02 + Math.sin(t + i) * .01; pp[i * 3 + 1] += Math.sin(t * .7 + i) * .004; if (pp[i * 3] > 30) pp[i * 3] = -30; } pg.attributes.position.needsUpdate = true;
    for (let i = 0; i < DN; i++) { if (dv[i * 4 + 3] <= 0) { dp[i * 3 + 1] = -999; continue; } dv[i * 4 + 3] -= dt; dp[i * 3] += dv[i * 4] * dt; dp[i * 3 + 1] += dv[i * 4 + 1] * dt; dp[i * 3 + 2] += dv[i * 4 + 2] * dt; dv[i * 4 + 1] -= dt * 2; } dg3.attributes.position.needsUpdate = true;
    for (let i = 0; i < SN; i++) { if (sv[i * 4 + 3] <= 0) { spp[i * 3 + 1] = -999; continue; } sv[i * 4 + 3] -= dt; spp[i * 3] += sv[i * 4] * dt; spp[i * 3 + 1] += sv[i * 4 + 1] * dt; spp[i * 3 + 2] += sv[i * 4 + 2] * dt; sv[i * 4 + 1] -= dt * 12; } sg.attributes.position.needsUpdate = true;
    fadeEl.style.opacity = String(fade);
    comp.render();
    const li = lines.findIndex(([a, b]) => T >= a && T < b); if (li !== lastLine) { lastLine = li; tx.classList.remove('on'); if (li >= 0) setTimeout(() => { tx.textContent = lines[li][2]; tx.classList.add('on'); }, 120); }
    if (T > 35.4 && !wrap.querySelector('.ititle')) { const tt = document.createElement('div'); tt.className = 'ititle'; tt.innerHTML = `<span class="jp">ひまつぶしの塔</span><span class="two">2</span>`; wrap.appendChild(tt); wrap.classList.add('white'); Sfx.play('unlock'); }
    if (T > 40.5) { end(); return; } raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); }); }
