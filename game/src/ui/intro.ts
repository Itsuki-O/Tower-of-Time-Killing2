// オープニング(約40秒・とばせる): 静かな森 → 仲間たちの登場 → 森の異変 → 魔物との遭遇 → 塔の初登場 → 塔へ向かう → タイトル。塔は25秒まで一切映さない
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
  await Promise.all(['base', 'knight', 'mage', 'kimono', 'coat', 'noble', 'close'].map(async o => { const k = 'intro-' + o; if (!Assets.sheets[k]) { try { await Assets.atlas(k, k); } catch { } } const S: any = Assets.sheets[k]; if (S?.pages) for (const t of S.pages as THREE.Texture[]) { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; } }));
  try { await Assets.sheet('R32_shadowWolf'); } catch { }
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
  { const tM = new THREE.MeshStandardMaterial({ map: stoneTex(0, .2), color: 0xd8ccbc, roughness: .9 }); const rf = new THREE.MeshStandardMaterial({ color: 0x4a3a7a, roughness: .6 });
    for (const [y, n, rr] of [[60, 6, 14.6], [140, 5, 13.2], [230, 4, 12]] as [number, number, number][]) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + y; if (Math.sin(a) > .6) continue; const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 18, 16), tM); tw.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); tower.add(tw); const cn = new THREE.Mesh(new THREE.ConeGeometry(3, 7, 16), rf); cn.position.set(tw.position.x, y + 12.5, tw.position.z); tower.add(cn); }
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(rr + 2.4, rr + 1.6, 2, 64, 1), tM); bal.position.y = y - 10; tower.add(bal); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, 1.2), tM); m.position.set(Math.cos(a) * (rr + 2.2), y - 8.4, Math.sin(a) * (rr + 2.2)); tower.add(m); } }
    const spire = new THREE.Mesh(new THREE.ConeGeometry(11, 60, 32), rf); spire.position.y = 445; tower.add(spire); }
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
  const birds: THREE.Line[] = []; for (let i = 0; i < 9; i++) { const b = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.7, 0, 0), new THREE.Vector3(0, -.2, 0), new THREE.Vector3(.7, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x2a3040 })); b.visible = false; scene.add(b); birds.push(b); }
  // 霧
  const mistM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uA: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${NOISE}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.7,0.78,0.86),vec3(0.95,0.96,1.0),n),n*1.6*uA*e);}` });
  for (let i = 0; i < 30; i++) { const z = rnd(-170, 40); const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 14), mistM); m.position.set(rnd(-40, 40), H(0, z) + rnd(1, 9), z); m.rotation.y = rnd(-.6, .6); scene.add(m); }

  // ---- 役者: 主人公と仲間たち(設定画どおりの6人)・魔物 ----
  type Ch = { a: Actor; id: string; dx: number; dz: number; ph: number };
  const mk = (id: string, sc = 1.1) => { const S: any = Assets.sheets['intro-' + id] || Assets.sheets.hero; const L = S.layout || {}; const an = (k: string, ms: number) => (L[k] || L['sword|' + k] || L['sword|idle_f'] || [0]).map((cc: number) => [cc, ms] as [number, number]);
    return new Actor(S, scene, sc, { walk_b: an('walk_b', 95), walk_s: an('walk_s', 95), walk_f: an('walk_f', 95), idle_b: an('idle_b', 280), idle_s: an('idle_s', 280), idle_f: an('idle_f', 280), atk0: an('atk0_s', 65), atk1: an('atk1_s', 65), hurt: an('hurt_s', 999), shout: an('shout_s', 999), shoutf: an('shout_f', 999) }); };
  const party: Ch[] = [{ id: 'base', dx: 0, dz: 0, ph: 0 }, { id: 'knight', dx: 1.7, dz: -1.5, ph: .3 }, { id: 'mage', dx: -1.7, dz: -1.3, ph: .6 }, { id: 'kimono', dx: -2.7, dz: -2.7, ph: .15 }, { id: 'coat', dx: 2.8, dz: -2.6, ph: .45 }, { id: 'noble', dx: .4, dz: -3.6, ph: .8 }].map(c => ({ ...c, a: mk(c.id) }));
  const hero = party[0].a; party.forEach(c => c.a.update(c.ph));
  const closeS: any = Assets.sheets['intro-close']; const close = closeS ? new Actor(closeS, scene, 1.1, { close: (closeS.layout.close || [0]).map((cc: number) => [cc, 300] as [number, number]), blink: (closeS.layout.close_blink || [0]).map((cc: number) => [cc, 999] as [number, number]) }) : null; if (close) { close.mesh.visible = close.shadow.visible = false; close.play('close'); }
  const wolfS0: any = Assets.sheets['R32_shadowWolf']; const wolfS: any = wolfS0 ? { ...wolfS0, tex: (() => { const t = new THREE.Texture(wolfS0.tex.image); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })() } : null; const wolf = wolfS ? new Actor(wolfS, scene, 2.1) : null; if (wolf) { wolf.play('idle'); wolf.mesh.visible = wolf.shadow.visible = false; }
  const slashM = new THREE.MeshBasicMaterial({ map: slashTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 }); const slash = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), slashM); scene.add(slash);
  // 魔法の光弾
  const orbT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d')!; const gr = q.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const orbs: { s: THREE.Sprite; t: number; T: number; a: THREE.Vector3; b: THREE.Vector3; col: number; hit: boolean }[] = [];
  const cast = (from: THREE.Vector3, to: THREE.Vector3, col: number, T = .55) => { for (let k = 0; k < 3; k++) { const s2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: orbT, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s2.scale.setScalar(.9 - k * .2); scene.add(s2); orbs.push({ s: s2, t: -k * .05, T, a: from.clone(), b: to.clone(), col, hit: k > 0 }); } };
  const rings: { m: THREE.Mesh; t: number }[] = []; const ring = (x: number, y: number, z: number, col: number) => { const m = new THREE.Mesh(new THREE.RingGeometry(.6, .9, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(cam.position); scene.add(m); rings.push({ m, t: 0 }); };
  const NP = 600; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) pp.set([rnd(-30, 30), rnd(0, 18), rnd(-170, 100)], i * 3); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pm = new THREE.PointsMaterial({ size: .2, color: 0xfff2c8, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(pg, pm));
  // 舞い上がる木の葉
  const LN = 140; const lg = new THREE.BufferGeometry(); const lp = new Float32Array(LN * 3).fill(-999); const lv = new Float32Array(LN * 4); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); const lm = new THREE.PointsMaterial({ size: .32, color: 0x7ac84a, transparent: true, depthWrite: false }); scene.add(new THREE.Points(lg, lm)); let li2 = 0;
  const leaves = (x: number, y: number, z: number, n: number) => { for (let k = 0; k < n; k++) { const i = li2++ % LN; lp.set([x + rnd(-1, 1), y + rnd(0, .5), z + rnd(-1, 1)], i * 3); lv.set([rnd(-4, 4), rnd(3, 8), rnd(-4, 4), 2.2], i * 4); } };
  const SN = 90; const sg = new THREE.BufferGeometry(); const spp = new Float32Array(SN * 3).fill(-999); const sv = new Float32Array(SN * 4); sg.setAttribute('position', new THREE.BufferAttribute(spp, 3)); const smt = new THREE.PointsMaterial({ size: .22, color: 0xfff0b0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(sg, smt)); let si = 0;
  const spark = (x: number, y: number, z: number, n: number) => { for (let k = 0; k < n; k++) { const i = si++ % SN; spp.set([x, y, z], i * 3); sv.set([rnd(-7, 7), rnd(-2, 7), rnd(-7, 7), .5], i * 4); } };
  // 塔のまわりの雲(塔は25秒まで隠しておく)
  const tClouds: THREE.Sprite[] = []; { const ct = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d')!; for (let i = 0; i < 24; i++) { const x = rnd(40, 216), y = rnd(46, 86), r = rnd(18, 40); const gr = q.createRadialGradient(x, y - r * .3, 1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.6, 'rgba(244,246,255,.6)'); gr.addColorStop(1, 'rgba(240,244,255,0)'); q.fillStyle = gr; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } return new THREE.CanvasTexture(c); })();
    for (let i = 0; i < 34; i++) { const s2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, opacity: rnd(.55, .9), fog: false })); const a = rnd(0, 6.28), r = rnd(18, 80); s2.scale.set(rnd(50, 120), rnd(18, 34), 1); s2.position.set(TX + Math.cos(a) * r, i < 12 ? rnd(70, 110) : rnd(140, 230), TZ + Math.sin(a) * r * .5 + 10); scene.add(s2); tClouds.push(s2); } }
  tower.visible = false; tClouds.forEach(c => c.visible = false);
  // 扉は閉じたまま(本編で開く)
  inLamp.intensity = 0;

  const lines: [number, number, string][] = [[1, 5.6, '木漏れ日の森。何もすることのない、静かな午後。'], [6.6, 11.6, 'ひまつぶしの散歩に、仲間たちと森の奥へ。'], [12.6, 17.4, '——鳥たちが、一斉に飛び立った。'], [18.4, 24.4, '森の奥から、魔物が姿を現す！'], [25.8, 30.6, '木々の向こうに、雲を突き抜ける巨大な塔がそびえていた。'], [31.4, 35.6, 'あのてっぺんには、何があるんだろう。']];
  let t0 = performance.now(), done = false, lastLine = -1, raf = 0; const fired = new Set<string>(); const once = (k: string) => fired.has(k) ? false : (fired.add(k), true); Bgm.play('title');
  const end = () => { if (done) return; done = true; wrap.classList.add('out'); setTimeout(() => { cancelAnimationFrame(raf); R.dispose(); wrap.remove(); removeEventListener('resize', fit); res(); }, 800); };
  (wrap.querySelector('.iskip') as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.play('ui'); end(); };
  let last = 0; const camF = new THREE.Vector3(), camR = new THREE.Vector3();
  // 役者を置く: 進む向きとカメラから、前・後ろ・横と左右反転を決める
  const put = (A: Actor, x: number, z: number, fx: number, fz: number, mode: string, pose = '', roll = 0, y?: number) => {
    cam.getWorldDirection(camF); camR.set(-camF.z, 0, camF.x).normalize(); const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const dF = fx * camF.x + fz * camF.z, dR = fx * camR.x + fz * camR.z; let view = 's'; if (Math.abs(dF) > Math.abs(dR) * 1.25) view = dF > 0 ? 'b' : 'f'; const flip = view === 's' ? dR < 0 : false;
    if (mode === 'pose') A.play(pose === 'shout' && view === 'f' ? 'shoutf' : pose, !(pose === 'atk0' || pose === 'atk1')); else A.play(mode + '_' + view);
    const gy = y ?? H(x, z); A.place(x, gy, z, flip); A.mesh.quaternion.copy(cam.quaternion); A.mesh.rotateZ(roll); A.shadow.position.y = H(x, z) + .04; };
  const PZ = (T: number) => T < 6 ? -8 : T < 12 ? lerp(-8, 2, ease((T - 6) / 6) * .4 + (T - 6) / 6 * .6) : 2;
  const memb = (c: Ch, T: number) => { const z = PZ(T) + c.dz; return { x: pathX(z) + c.dx, z }; };
  const wolfX = (T: number) => T < 19 ? lerp(16, 6.5, ease((T - 17.6) / 1.4)) : T < 22 ? 6.5 : T < 22.4 ? lerp(6.5, 3.2, ease((T - 22) / .4)) : lerp(3.2, 6, ease((T - 22.4) / .8));
  const frame = (now: number) => { if (done) return; const T = Math.max(0, (now - t0) / 1000); const dt = Math.min(.05, T - last); last = T; skyU.uT.value = T; tm.uniforms.uT.value = T; mistM.uniforms.uT.value = T; wfM.uniforms.uT.value = T;
    const nk = ease((T - 31) / 6) * .35; skyU.uM.value = nk; mistM.uniforms.uA.value = 0; for (const r of rays) ((r.material as THREE.MeshBasicMaterial).opacity = .24 * (.6 + .4 * Math.sin(T * .7 + r.position.z)) * cl((r.position.distanceTo(cam.position) - 8) / 10));
    fog.color.set(0x8ab4c8); fog.density = T < 25 ? .006 : lerp(.03, .0018, ease((T - 25.6) / 2.6)); sun.intensity = lerp(2.6, 1.6, nk); hemi.intensity = .9; for (const l of lanterns) l.intensity = 0;
    let fade = 0; slashM.opacity = Math.max(0, slashM.opacity - dt * 4.5); let shake = 0;
    const show = (v: boolean) => party.forEach(c => c.a.mesh.visible = c.a.shadow.visible = v); show(T >= 6 && !(T >= 31 && T < 33.2)); if (close) close.mesh.visible = close.shadow.visible = false;
    tower.visible = T >= 26; tClouds.forEach(c => { c.visible = T >= 26; c.position.x += dt * 1.5; });
    const P0 = memb(party[0], T); const hy0 = H(P0.x, P0.z);
    if (T < 6) {
      // 一: 静かな森(木漏れ日・揺れる草花・光の粒)。カメラは森の奥へゆっくり進む
      fade = 1 - ease(T / 1.4); const k = ease(T / 6); const cz = lerp(30, 14, k); const cxp = pathX(cz) + Math.sin(T * .3) * .4; cam.position.set(cxp, H(cxp, cz) + lerp(1.4, 2.2, k), cz); cam.lookAt(pathX(cz - 12) + 1.5, H(0, cz - 12) + 1.6, cz - 12); tilt.uniforms.uF.value = .5;
    } else if (T < 12) {
      // 二: 主人公と仲間たちの登場(こちらへ歩いてくる・目配せ)
      for (const c of party) { const m = memb(c, T); let fx = 0, fz = 1, mode = 'walk'; if (T > 9.4 && T < 10.6 && c.id === 'coat') { fx = -1; fz = .3; } if (T > 9.8 && T < 11 && c.id === 'mage') { fx = -1; fz = 0; } if (T > 9.8 && T < 11 && c.id === 'kimono') { fx = 1; fz = 0; } if (T > 10.2 && T < 11.2 && c.id === 'base') { fx = 0; fz = -1; } put(c.a, m.x, m.z, fx, fz, mode); c.a.update(dt); }
      const k = ease((T - 6) / 6); if (T < 9) { cam.position.set(P0.x + lerp(1.6, 2.2, k), hy0 + 1.3, P0.z + 4.2); cam.lookAt(P0.x, hy0 + 1.1, P0.z - 1); } else { cam.position.set(P0.x - 5.5, hy0 + 2.4, P0.z + 5.5); cam.lookAt(P0.x + .4, hy0 + .9, P0.z - 1.2); }
    } else if (T < 18) {
      // 三: 森の異変(鳥が飛び立つ・足を止めて身構える)
      if (once('birds')) { Sfx.play('slam'); birds.forEach((b, i) => { b.userData.v = new THREE.Vector3(rnd(-3, 3), rnd(6, 10), rnd(-6, -2)); b.position.set(P0.x + rnd(6, 16), hy0 + rnd(8, 12), P0.z + rnd(-10, 2)); b.visible = true; }); }
      birds.forEach((b, i) => { if (!b.visible) return; b.position.addScaledVector(b.userData.v, dt); const f = Math.sin(T * 14 + i) * .5; const q2 = b.geometry.attributes.position as THREE.BufferAttribute; q2.setY(0, f); q2.setY(2, f); q2.needsUpdate = true; });
      const alert = T > 13.6; for (const c of party) { const m = memb(c, T); if (!alert) put(c.a, m.x, m.z, 0, 1, 'idle'); else if (c.id === 'base' && T > 15 && T < 16.2) put(c.a, m.x, m.z, 1, .2, 'pose', 'shout'); else put(c.a, m.x, m.z, 1, .15, 'idle'); c.a.update(dt); }
      const k = ease((T - 12) / 6); cam.position.set(P0.x + lerp(4.5, 3.4, k), hy0 + lerp(1.6, 1.3, k), P0.z + lerp(7, 5.6, k)); cam.lookAt(P0.x + lerp(0, 2.5, k), hy0 + 1.2, P0.z - 1); if (T > 15.5) shake = .04 * (1 - ease((T - 15.5) / 2.5)); if (T > 15.5 && once('rumble')) Sfx.play('slam');
      if (wolf && T > 17.6) { wolf.mesh.visible = wolf.shadow.visible = true; }
    } else if (T < 25) {
      // 四: 魔物との遭遇(剣・魔法・木の葉)
      birds.forEach(b => b.visible = false); const wx = P0.x + wolfX(T), wz = P0.z - .4;
      const act = (c: Ch, at: number, pose: 'atk0' | 'atk1', dur = .4) => T > at && T < at + dur ? pose : '';
      for (const c of party) { const m = memb(c, T); let pose = ''; if (c.id === 'base') pose = act(c, 19.2, 'atk0') || act(c, 20.4, 'atk1') || act(c, 23.1, 'atk1', .5) || (T > 18.4 && T < 19.2 ? 'shout' : '') || (T > 22.2 && T < 22.6 ? 'hurt' : '');
        if (c.id === 'knight') pose = act(c, 19.6, 'atk0') || act(c, 21, 'atk1'); if (c.id === 'coat') pose = act(c, 20, 'atk0') || act(c, 21.4, 'atk1'); if (c.id === 'noble') pose = act(c, 20.8, 'atk1');
        if (c.id === 'mage') pose = act(c, 19.8, 'atk0', .5) || act(c, 22.6, 'atk0', .5); if (c.id === 'kimono') pose = act(c, 21.2, 'atk0', .5);
        let mx = m.x; if (c.id === 'base' && T > 22.2 && T < 23) mx -= Math.sin((T - 22.2) / .8 * Math.PI) * .8; if (c.id === 'base' && T > 23 && T < 23.6) mx += ease((T - 23) / .3) * 1.4;
        put(c.a, mx, m.z, 1, .1, pose ? 'pose' : 'idle', pose); c.a.update(dt); }
      const hitAt = (k: string, at: number, x: number, z: number, big = false) => { if (T > at && once(k)) { spark(x, H(x, z) + 1.3, z, big ? 40 : 18); leaves(x, H(x, z), z, big ? 30 : 10); if (wolf) wolf.mat.uniforms.uFlash.value = 1; Sfx.play(big ? 'crit' : 'hit'); ring(x, H(x, z) + 1.3, z, big ? 0xffffff : 0xffe8a0); } };
      const sl = (k: string, at: number, rot: number) => { if (T > at && once(k)) { slash.position.set(P0.x + 1.6, hy0 + 1.2, P0.z); slash.lookAt(cam.position); slash.rotateZ(rot); slashM.opacity = 1; } };
      sl('s1', 19.3, .4); hitAt('h1', 19.4, wx - 1, wz); sl('s2', 20.5, -2.2); hitAt('h2', 20.6, wx - 1, wz); hitAt('hk', 19.8, wx - 1, wz); hitAt('hc', 20.2, wx - 1, wz + .5); hitAt('hn', 21, wx - 1, wz - .5);
      const mg = memb(party[2], T), km = memb(party[3], T);
      if (T > 20 && once('c1')) cast(new THREE.Vector3(mg.x + .6, H(mg.x, mg.z) + 1.5, mg.z), new THREE.Vector3(wx, H(wx, wz) + 1.4, wz), 0xb88aff);
      if (T > 21.4 && once('c2')) cast(new THREE.Vector3(km.x + .6, H(km.x, km.z) + 1.5, km.z), new THREE.Vector3(wx, H(wx, wz) + 1.4, wz), 0x6ab0ff);
      if (T > 22.8 && once('c3')) cast(new THREE.Vector3(mg.x + .6, H(mg.x, mg.z) + 1.5, mg.z), new THREE.Vector3(wx, H(wx, wz) + 1.4, wz), 0xe8d0ff, .4);
      if (T > 22.25 && once('bite')) { spark(P0.x + .6, hy0 + 1.2, P0.z, 20); Sfx.play('hurt'); shake = .12; }
      sl('s3', 23.15, 2.6); hitAt('h3', 23.3, wx - .8, wz, true); if (T > 23.3 && T < 23.7) shake = .1;
      if (wolf) { let wa = 'idle'; if (T < 19) wa = 'walk'; else if (T > 21.6 && T < 22) wa = 'wind'; else if (T >= 22 && T < 22.4) wa = 'atk'; else if (T >= 22.4 && T < 23) wa = 'rec'; wolf.play(wa); wolf.update(dt); wolf.place(wx, H(wx, wz), wz, true); wolf.mesh.quaternion.copy(cam.quaternion); wolf.shadow.position.y = H(wx, wz) + .04; wolf.mat.uniforms.uFlash.value = Math.max(0, wolf.mat.uniforms.uFlash.value - dt * 6); wolf.mat.uniforms.uDissolve.value = ease((T - 23.5) / 1.2); if (T > 24.7) wolf.mesh.visible = wolf.shadow.visible = false; }
      if (T < 20.2) { cam.position.set(P0.x + 3.6, hy0 + 1.4, P0.z + 6.2); cam.lookAt(P0.x + 3, hy0 + 1.2, P0.z - .5); } else if (T < 22.1) { cam.position.set(P0.x - 5.5, hy0 + 1.6, P0.z + 4.2); cam.lookAt(wx - 1, hy0 + 1.3, wz); } else { const k = ease((T - 22.1) / 2.9); cam.position.set(P0.x + 2.4 + k * .6, hy0 + lerp(1.1, 1.6, k), P0.z + lerp(5.2, 6.4, k)); cam.lookAt(P0.x + 2.4, hy0 + 1.2, P0.z); }
    } else if (T < 31) {
      // 五: 塔の初登場(主人公の後ろ姿から上昇し、木々の向こうに巨大な塔が現れる)
      if (wolf) wolf.mesh.visible = wolf.shadow.visible = false; const k = cl((T - 25) / 6); const walk = cl((T - 25.6) / 2.4);
      for (const c of party) { const m = memb(c, T); const z = m.z - walk * 2.4; put(c.a, pathX(z) + c.dx, z, 0, -1, walk > 0 && walk < 1 ? 'walk' : 'idle'); c.a.update(dt); }
      const up = ease((k - .2) / .8); const cz = P0.z + lerp(4.5, -6, up); cam.position.set(P0.x - .4, hy0 + lerp(1.7, 34, up), cz); cam.lookAt(TX, lerp(hy0 + 1.8, 120, ease((k - .25) / .75)), lerp(P0.z - 20, TZ, ease(k * 1.4)));
      if (T > 27 && once('swell')) Sfx.play('unlock'); tilt.uniforms.uF.value = lerp(.48, .55, up);
    } else if (T < 36) {
      // 六: 主人公の表情 → 仲間が並び、塔へ向かう
      if (T < 33.2 && close) { const hx = P0.x, hz = P0.z - 2.4; close.mesh.visible = true; cam.position.set(hx + 1.25, hy0 + 1.62, hz + .55); cam.lookAt(hx - .2, hy0 + 1.55, hz - .6); close.play(T > 32.1 && T < 32.3 ? 'blink' : 'close'); close.update(dt); close.place(hx, H(hx, hz), hz, true); close.mesh.quaternion.copy(cam.quaternion); close.shadow.visible = false; tilt.uniforms.uF.value = .55; }
      else { const k = cl((T - 33.2) / 2.8); const LINE = [0, -1.4, 1.4, -2.8, 2.8, -4.2]; party.forEach((c, i) => { const z = P0.z - 2.4 - k * 4; const x = pathX(z) + LINE[[0, 2, 1, 3, 4, 5][i]] * .9; put(c.a, x, z, 0, -1, 'walk'); c.a.update(dt); });
        cam.position.set(P0.x - .5, hy0 + 2.2, P0.z - 2.4 - k * 4 + 6.5); cam.lookAt(TX, hy0 + 30, TZ); tilt.uniforms.uF.value = .62; }
    } else {
      // 七: 塔を背にタイトル
      const k = cl((T - 36) / 4.5); party.forEach((c, i) => { const LINE = [0, -1.4, 1.4, -2.8, 2.8, -4.2]; const z = P0.z - 6.4 - k * 3; const x = pathX(z) + LINE[[0, 2, 1, 3, 4, 5][i]] * .9; put(c.a, x, z, 0, -1, 'walk'); c.a.update(dt); });
      cam.position.set(P0.x - 1, hy0 + lerp(3, 5, k), P0.z + 3 - k * 2); cam.lookAt(TX, lerp(70, 110, k), TZ); tilt.uniforms.uF.value = .7;
      if (once('title')) { const tt = document.createElement('div'); tt.className = 'ititle sky'; tt.innerHTML = `<span class="jp">ひまつぶしの塔<em>2</em></span>`; wrap.appendChild(tt); Sfx.play('unlock'); }
    }
    if (shake) { cam.position.x += (Math.random() - .5) * shake * 2; cam.position.y += (Math.random() - .5) * shake * 2; }
    // 光弾・輪・粒
    for (let i = orbs.length - 1; i >= 0; i--) { const o = orbs[i]; o.t += dt; const q = cl(o.t / o.T); o.s.position.lerpVectors(o.a, o.b, q); o.s.position.y += Math.sin(q * Math.PI) * 1.2; if (q >= 1) { if (!o.hit) { ring(o.b.x, o.b.y, o.b.z, o.col); spark(o.b.x, o.b.y, o.b.z, 16); leaves(o.b.x, o.b.y - 1.2, o.b.z, 8); Sfx.play('zap'); if (wolf) wolf.mat.uniforms.uFlash.value = 1; } scene.remove(o.s); orbs.splice(i, 1); } }
    for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.t += dt; r.m.scale.setScalar(1 + r.t * 6); (r.m.material as THREE.MeshBasicMaterial).opacity = 1 - r.t / .5; if (r.t > .5) { scene.remove(r.m); rings.splice(i, 1); } }
    for (let i = 0; i < NP; i++) { pp[i * 3] += .015 + Math.sin(T + i) * .01; pp[i * 3 + 1] += Math.sin(T * .7 + i) * .004; if (pp[i * 3] > 30) pp[i * 3] = -30; } pg.attributes.position.needsUpdate = true;
    for (let i = 0; i < LN; i++) { if (lv[i * 4 + 3] <= 0) { lp[i * 3 + 1] = -999; continue; } lv[i * 4 + 3] -= dt; lp[i * 3] += lv[i * 4] * dt; lp[i * 3 + 1] += lv[i * 4 + 1] * dt; lp[i * 3 + 2] += lv[i * 4 + 2] * dt; lv[i * 4 + 1] -= dt * 6; lv[i * 4] *= .98; } lg.attributes.position.needsUpdate = true;
    for (let i = 0; i < SN; i++) { if (sv[i * 4 + 3] <= 0) { spp[i * 3 + 1] = -999; continue; } sv[i * 4 + 3] -= dt; spp[i * 3] += sv[i * 4] * dt; spp[i * 3 + 1] += sv[i * 4 + 1] * dt; spp[i * 3 + 2] += sv[i * 4 + 2] * dt; sv[i * 4 + 1] -= dt * 12; } sg.attributes.position.needsUpdate = true;
    fadeEl.style.opacity = String(fade);
    comp.render();
    const li = lines.findIndex(([a, b]) => T >= a && T < b); if (li !== lastLine) { lastLine = li; tx.classList.remove('on'); if (li >= 0) setTimeout(() => { tx.textContent = lines[li][2]; tx.classList.add('on'); }, 120); }
    if (T > 40.6) { end(); return; } raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); }); }
