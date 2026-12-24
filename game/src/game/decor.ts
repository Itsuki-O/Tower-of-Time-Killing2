// 階層テーマごとの飾りつけ(壁ぎわ・床の模様・漂う粒・光の演出)
import { summit } from './summit';
import * as THREE from 'three';
import { Room, sbox, stoneMat, flameSprite } from '../engine/field';
import { VS, NOISE } from '../engine/shaders';
import { treeTex, cloudTex, billboard, meadowTex, diskTex } from '../engine/paintkit';
import type { FX } from '../engine/fx';
import { pmat, place, contact, barrel, crate, urn, bonePile, rock, rubble, candelabra, banner, gear, bookPile, icicle, obsidianSpire, column, coral, seaweed, toyBlock, spinTop, planet, dreamCloud } from '../engine/props';

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const std = (c: number, o: any = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .7 }, o));
const glow = (c: number, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, blending: op < 1 ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: op >= 1 });
function drift(R: Room, fx: FX, col: number, rate: number, o: { vy?: number; vx?: number; y0?: number; y1?: number; s?: number; life?: number; fall?: boolean } = {}) {
  const c = new THREE.Color(col); let acc = 0; R.anim.push((t, dt) => { acc += dt * rate; while (acc > 1) { acc--; fx.p.emit({ x: rnd(R.x0, R.x1), y: o.fall ? rnd(4, 7) : rnd(o.y0 ?? .2, o.y1 ?? 3.5), z: rnd(R.z0, R.z1 + 1), vx: (o.vx ?? 0) + rnd(-.2, .2), vy: o.fall ? -rnd(.6, 1.4) : (o.vy ?? rnd(.1, .4)), vz: rnd(-.2, .2), c, s: o.s ?? rnd(.06, .14), life: o.life ?? rnd(2.5, 4), drag: .05 }); } }); }
const WATER_FS = `uniform float uT;uniform vec3 uCol;varying vec2 vUv;varying vec3 vW;${NOISE}
void main(){vec2 p=vW.xz;float n=fbm(p*0.9+vec2(uT*0.25,uT*0.18));float c=fbm(p*2.6-vec2(uT*0.4,-uT*0.3));float caus=pow(1.0-abs(c-0.5)*2.0,6.0);float e=1.0-length(vUv-0.5)*2.0;
 vec3 col=mix(uCol*0.55,uCol,n)+vec3(0.6,0.9,1.0)*caus*0.55;gl_FragColor=vec4(col,smoothstep(0.0,0.25,e)*0.72);}`;
const LAVA_FS = `uniform float uT;varying vec2 vUv;varying vec3 vW;${NOISE}
void main(){vec2 p=vW.xz;float n=fbm(p*1.2+vec2(uT*0.15,-uT*0.1));float e=1.0-length(vUv-0.5)*2.0;vec3 col=mix(vec3(0.9,0.2,0.02),vec3(1.0,0.85,0.3),smoothstep(0.45,0.8,n));gl_FragColor=vec4(col*1.6,smoothstep(0.0,0.2,e));}`;
function pool(R: Room, x: number, z: number, rx: number, rz: number, fs: string, col = 0x3a9ad8) { const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(col) } }, vertexShader: VS, fragmentShader: fs, transparent: true, depthWrite: false }); const me = new THREE.Mesh(new THREE.CircleGeometry(1, 40), m); me.rotation.x = -Math.PI / 2; me.scale.set(rx, rz, 1); me.position.set(x, .03, z); me.renderOrder = 2; R.group.add(me); R.anim.push(t => { m.uniforms.uT.value = t; }); return me; }
function bookTex() { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d')!; const cols = ['#7a2a2a', '#2a4a7a', '#2a6a3a', '#6a5a2a', '#5a2a6a', '#8a6a3a', '#3a3a4a']; let x = 0; while (x < 128) { const w = 5 + Math.random() * 7, h = 40 + Math.random() * 22; g.fillStyle = cols[(Math.random() * cols.length) | 0]; g.fillRect(x, 64 - h, w - 1, h); g.fillStyle = 'rgba(255,220,140,.6)'; g.fillRect(x + 1, 64 - h + 6, w - 3, 2); x += w; } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t; }
export function decorate(R: Room, biome: string, fx: FX, big: boolean, roof: boolean) {
  const g = R.group, W = R.x1 - R.x0, z0 = R.z0, z1 = R.z1; const side = (i: number) => (i % 2 ? R.x1 - 1.2 : R.x0 + 1.2);
  if (biome === 'summit') { summit(R); return; }
  if (roof) { // 屋上: 空と雲
    const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uT: { value: 0 } }, vertexShader: VS, fragmentShader: `uniform float uT;varying vec3 vW;${NOISE}void main(){float h=normalize(vW).y;vec3 c=mix(vec3(1.0,0.75,0.55),vec3(0.25,0.4,0.85),smoothstep(-0.1,0.6,h));float cl=fbm(vW.xz*0.03+uT*0.01);c=mix(c,vec3(1.0,0.95,0.9),smoothstep(0.55,0.75,cl)*0.6*smoothstep(0.0,0.3,h));gl_FragColor=vec4(c,1.0);}` }));
    g.add(sky); R.anim.push(t => { (sky.material as THREE.ShaderMaterial).uniforms.uT.value = t; }); drift(R, fx, 0xffffff, 10, { vx: 2.5, y0: 1, y1: 5, s: .1 }); return; }
  const A = R.anim; const col = (x: number, z: number, r: number) => R.cols.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r });
  // 壁ぎわの置き場所(扉の前と部屋の中央はあける)。左右交互に、奥から手前へ
  const spots: [number, number][] = []; for (let i = 0; i < 12; i++) { const L = i % 2 === 0; spots.push([L ? R.x0 + rnd(1.35, 1.9) : R.x1 - rnd(1.35, 1.9), z0 + 1.4 + (Math.floor(i / 2) / 5) * (z1 - z0 - 2.4) + rnd(-.4, .4)]); }
  const back = (i: number, n: number) => { const xs = R.x0 + 2.2 + (i + .5) * (W - 4.4) / n; return Math.abs(xs) < 2.6 ? xs + (xs < 0 ? -2 : 2) : xs; };
  switch (biome) {
    case 'dungeon': { // 朽ちた地下牢: 壁の鎖と枷・樽と木箱・骨の山・がれき
      const im = pmat('metal', 0x4a4440); for (let i = 0; i < 4; i++) { const x = back(i, 4); for (let k = 0; k < 8; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 6, 12), im); l.position.set(x, 3.6 - k * .17, z0 + .15); l.rotation.y = (k % 2) * Math.PI / 2; g.add(l); } const cuff = new THREE.Mesh(new THREE.TorusGeometry(.16, .05, 8, 16), im); cuff.position.set(x, 2.15, z0 + .2); g.add(cuff); const pl = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .06), im); pl.position.set(x, 3.75, z0 + .05); g.add(pl); }
      const [a, b2, c, d, e, f] = spots; place(g, barrel(), a[0], a[1], { ry: rnd(0, 6) }); col(a[0], a[1], .5); place(g, barrel(.85), a[0] + (a[0] < 0 ? .9 : -.9), a[1] + .5, { ry: rnd(0, 6) }); place(g, crate(), b2[0], b2[1], { ry: rnd(-.3, .3) }); col(b2[0], b2[1], .5); place(g, crate(.6), b2[0], b2[1], { y: .9, ry: rnd(-.5, .5) });
      for (const s of [c, d]) place(g, bonePile(rnd(.8, 1.1)), s[0], s[1], { ry: rnd(0, 6), op: .5 }); for (const s of [e, f]) place(g, rubble(0x8a8078, .8, 6), s[0], s[1], { op: .55 });
      drift(R, fx, 0xffe8c0, 6); break; }
    case 'water': { pool(R, R.x0 + W * .22, (z0 + z1) / 2 + 1, 2.6, 1.6, WATER_FS); pool(R, R.x1 - W * .2, z0 + 4, 2.2, 1.3, WATER_FS);
      for (let i = 0; i < 6; i++) { const s = spots[i]; place(g, coral([0xff7a98, 0xffa86a, 0xd88aff][i % 3], rnd(.9, 1.3)), s[0], s[1], { ry: rnd(0, 6), op: .5 }); for (let k = 0; k < 3; k++) { const w = seaweed(rnd(.9, 1.6), A); w.position.set(s[0] + rnd(-.5, .5), 0, s[1] + rnd(-.5, .5)); w.rotation.y = rnd(0, 3); g.add(w); } }
      for (let i = 6; i < 9; i++) place(g, rock(0x5a7a8a, rnd(.6, .9)), spots[i][0], spots[i][1], { op: .5 });
      drift(R, fx, 0xa8e8ff, 12, { vy: .6, s: .1 }); const L = new THREE.PointLight(0x4ac8ff, 8, 14, 1.5); L.position.set(0, 3, (z0 + z1) / 2); g.add(L); R.anim.push(t => { L.intensity = 8 + Math.sin(t * 1.3) * 2; }); break; }
    case 'desert': { // 砂に沈む遺跡: 壁ぎわの吹きだまり・倒れかけの柱・壺・砂岩
      const sm = pmat('sand', 0xe6c088); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), sm); s.scale.set(rnd(1.4, 2.4), rnd(.25, .45), rnd(1, 1.6)); s.position.set(spots[i][0] + (spots[i][0] < 0 ? -.6 : .6), -.02, spots[i][1]); g.add(s); }
      for (let i = 0; i < 2; i++) { const x = i ? R.x1 - 2.4 : R.x0 + 2.4; const cc = column(rnd(2.4, 3.4), .5, 'rock', 0xe8c890); cc.rotation.z = rnd(-.15, .15); place(g, cc, x, z0 + 2.5, { op: .6 }); col(x, z0 + 2.5, .55); }
      for (let i = 6; i < 10; i++) { const s = spots[i]; place(g, urn([0xb86a3a, 0xa8784a, 0x8a5a3a][i % 3], rnd(.9, 1.2), i % 2 === 0), s[0], s[1], { ry: rnd(0, 6) }); col(s[0], s[1], .35); }
      drift(R, fx, 0xffd89a, 20, { vx: 2, y0: .1, y1: 1.5, s: .07 }); break; }
    case 'library': { const bt = bookTex(); const wd = pmat('wood', 0x5a3a22); for (let i = 0; i < Math.floor(W / 3.2); i++) { const x = R.x0 + 1.8 + i * 3.2; if (Math.abs(x) < 2.6) continue; const sh = new THREE.Group(); sbox(2.8, 3.6, .7, wd, 0, 1.8, 0, sh); sbox(3, .2, .8, wd, 0, 3.7, .02, sh); for (let r = 0; r < 3; r++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(2.5, .95), new THREE.MeshStandardMaterial({ map: bt, roughness: .8 })); b.position.set(0, .55 + r * 1.15, .36); sh.add(b); sbox(2.7, .08, .66, wd, 0, .05 + r * 1.15 + 1.05, .03, sh); } sh.position.set(x, 0, z0 + .45); g.add(sh); }
      R.cols.push({ x0: R.x0, x1: R.x1, z0: z0, z1: z0 + .9 }); for (let i = 0; i < 4; i++) { const b = bookPile(.7); const y0 = rnd(2, 3.5), x = rnd(R.x0 + 2, R.x1 - 2), z = rnd(z0 + 3, z1 - 2), ph = Math.random() * 6; g.add(b); R.anim.push(t => { b.position.set(x + Math.sin(t * .5 + ph) * .6, y0 + Math.sin(t * 1.3 + ph) * .25, z); b.rotation.set(Math.sin(t + ph) * .2, t * .4 + ph, 0); }); }
      for (let i = 0; i < 4; i++) { const s = spots[i + 2]; place(g, candelabra(), s[0], s[1]); flameSprite(g, s[0], 1.62, s[1], .3, R.anim); col(s[0], s[1], .25); }
      for (let i = 6; i < 9; i++) place(g, bookPile(rnd(.8, 1.1)), spots[i][0], spots[i][1], { ry: rnd(0, 6), op: .55 });
      drift(R, fx, 0xffe0b0, 8); break; }
    case 'ice': { for (let i = 0; i < 9; i++) { const h = rnd(.7, 1.8); const cr = new THREE.Group(); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), pmat('crystal', 0xbfe8ff, { emissive: 0x2a6a9a, ei: .6, transparent: true, opacity: .88 })); const hh = h * (1 - k * .3); c.scale.set(hh * .3, hh, hh * .3); c.position.set(k ? rnd(-.35, .35) : 0, hh * .7, k ? rnd(-.3, .3) : 0); c.rotation.z = k ? rnd(-.5, .5) : rnd(-.15, .15); cr.add(c); } place(g, cr, spots[i][0], spots[i][1], { op: .45 }); }
      for (let i = 0; i < 18; i++) { const x = R.x0 + .6 + i * (W - 1.2) / 17; if (Math.abs(x) < 2.4) continue; const ic = icicle(rnd(.4, 1.2)); ic.position.set(x, 3.9, z0 + .1); g.add(ic); }
      const sn = pmat('snow', 0xf2f8ff); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), sn); s.scale.set(rnd(1.2, 2), rnd(.15, .3), rnd(.8, 1.3)); s.position.set(spots[i + 6][0], -.02, spots[i + 6][1]); g.add(s); }
      drift(R, fx, 0xffffff, 18, { fall: true, s: .09, life: 5 }); break; }
    case 'toys': { for (let i = 0; i < 8; i++) { const s = rnd(.6, 1.1); const x = spots[i][0], z = spots[i][1]; place(g, toyBlock(i, s), x, z, { ry: rnd(0, 1) }); col(x, z, s / 2); if (i % 3 === 0) place(g, toyBlock(i + 3, s * .7), x, z, { y: s, ry: rnd(0, 1), shadow: 0 }); }
      const cols = [0xff8a96, 0xffd66a, 0x82d6a0, 0x82aaff]; for (let i = 0; i < 3; i++) { const ball = new THREE.Mesh(new THREE.SphereGeometry(.4, 24, 16), pmat('toy', cols[(i + 1) % 4])); const st = new THREE.Mesh(new THREE.TorusGeometry(.401, .06, 6, 28), pmat('toy', 0xffffff)); ball.add(st); const x = rnd(R.x0 + 3, R.x1 - 3), z = rnd(z0 + 3, z1 - 2), ph = Math.random() * 6; g.add(ball); const sh = contact(g, x, z, .45); R.anim.push(t => { const hh = Math.abs(Math.sin(t * 2 + ph)) * .6; ball.position.set(x, .4 + hh, z); ball.rotation.z = t; (sh.material as THREE.MeshBasicMaterial).opacity = .7 - hh * .6; sh.scale.setScalar(1 - hh * .3); }); }
      for (let i = 8; i < 10; i++) { const tp = spinTop(cols[i % 4]); place(g, tp, spots[i][0], spots[i][1]); const ph = Math.random() * 6; R.anim.push(t => { tp.rotation.y = t * 9; tp.rotation.z = Math.sin(t * 2 + ph) * .12; }); }
      drift(R, fx, 0xffc8f0, 10, { s: .1 }); break; }
    case 'storm': { const L = new THREE.PointLight(0xd8e8ff, 0, 40, 1); L.position.set(0, 8, (z0 + z1) / 2); g.add(L); let next = 2; R.anim.push((t, dt) => { next -= dt; if (next < 0) { next = rnd(2.5, 6); L.intensity = 60; fx.flash(.25); } L.intensity *= .86; });
      for (let i = 0; i < 4; i++) { const x = back(i, 4); const bn = banner([0x2a3a6a, 0x5a2a3a][i % 2], 0xc8d0e8, 3, A); bn.position.set(x, 0, z0 + .15); g.add(bn); }
      for (let i = 0; i < 6; i++) place(g, rubble(0x6a7080, .7, 5), spots[i][0], spots[i][1], { op: .5 });
      drift(R, fx, 0xd8e8ff, 30, { vx: 6, y0: .5, y1: 4, s: .05, life: 1.2 }); break; }
    case 'magma': { pool(R, R.x0 + W * .2, z0 + 3.5, 1.8, 1, LAVA_FS); pool(R, R.x1 - W * .25, (z0 + z1) / 2 + 2, 2.2, 1.2, LAVA_FS); R.cols.push({ x0: R.x0 + W * .2 - 1.6, x1: R.x0 + W * .2 + 1.6, z0: z0 + 2.7, z1: z0 + 4.3 }, { x0: R.x1 - W * .25 - 2, x1: R.x1 - W * .25 + 2, z0: (z0 + z1) / 2 + 1, z1: (z0 + z1) / 2 + 3 });
      for (let i = 0; i < 5; i++) { const s = spots[i * 2 + 1]; place(g, obsidianSpire(rnd(1.6, 2.8)), s[0], s[1], { op: .6 }); col(s[0], s[1], .55); } for (let i = 0; i < 4; i++) place(g, rock(0x4a4046, rnd(.5, .8), 'obsidian', { emissive: 0x5a1004, ei: .2 }), spots[i * 2][0], spots[i * 2][1], { op: .5 });
      const L = new THREE.PointLight(0xff5a1a, 18, 16, 1.4); L.position.set(0, 2, (z0 + z1) / 2); g.add(L); R.anim.push(t => { L.intensity = 16 + Math.sin(t * 3) * 3; }); drift(R, fx, 0xff8a3a, 22, { vy: 1.2, s: .09, life: 2 }); break; }
    case 'crumble': { for (let i = 0; i < 6; i++) place(g, rubble(0x9a9098, rnd(.8, 1.2), 7), spots[i][0], spots[i][1], { op: .55 });
      for (let i = 0; i < 2; i++) { const c = column(3.2, .5, 'rock', 0xb0a8b0); const x = i ? R.x1 - 3 : R.x0 + 3; c.rotation.z = (i ? 1 : -1) * 1.3; c.position.set(x - (i ? -1 : 1) * 1.2, .55, z0 + 3); g.add(c); contact(g, x, z0 + 3, 1.8, .7, .6); col(x, z0 + 3, .7); }
      drift(R, fx, 0xc8c0d0, 14, { fall: true, s: .08 }); break; }
    case 'dream': { const ct = cloudTex(2); for (let i = 0; i < 7; i++) { const cl = dreamCloud(ct, rnd(2, 3.2)); const x = rnd(R.x0 + 2, R.x1 - 2), z = rnd(z0 + 1, z1 - 1), y = rnd(3, 4.5), ph = Math.random() * 6; g.add(cl); R.anim.push(t => { cl.position.set(x + Math.sin(t * .3 + ph) * 1.2, y + Math.sin(t * .8 + ph) * .2, z); }); }
      for (let i = 0; i < 5; i++) { const st = new THREE.Mesh(new THREE.OctahedronGeometry(.18, 0), new THREE.MeshBasicMaterial({ color: 0xfff0a0 })); const x = rnd(R.x0 + 2, R.x1 - 2), z = rnd(z0 + 1, z1 - 1), ph = Math.random() * 6; g.add(st); R.anim.push(t => { st.position.set(x, 2.4 + Math.sin(t + ph) * .3, z); st.rotation.y = t * 2; }); }
      for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.45, 20, 14), pmat('cloth', [0xffd0ec, 0xd8c8ff][i % 2], { emissive: 0x3a1a3a, ei: .4 })); p.scale.y = .55; place(g, p, spots[i][0], spots[i][1], { y: .22 }); }
      drift(R, fx, 0xfff0a0, 14, { s: .12 }); break; }
    case 'space': { const pl = [planet(rnd(1.2, 1.8), 0x5a7aff, 0xbcd0ff), planet(rnd(1.6, 2.2), 0xc85a3a, 0xffc890, true), planet(rnd(.9, 1.3), 0x3a9a7a, 0xc8ffe8)]; pl.forEach((p, i) => { p.position.set(R.x0 + 4 + i * (W - 8) / 2, rnd(6, 8), z0 - rnd(3, 8)); g.add(p); R.anim.push(t => { p.rotation.y = t * .05 * (i + 1); (p.userData.mat as THREE.ShaderMaterial).uniforms.uT.value = t; }); });
      for (let i = 0; i < 4; i++) place(g, rock(0x4a4a6a, rnd(.4, .7), 'rock', { emissive: 0x2a2a6a, ei: .3 }), spots[i][0], spots[i][1], { op: .5 });
      drift(R, fx, 0xffffff, 16, { s: .07, life: 3 }); break; }
    case 'clock': { for (let i = 0; i < 3; i++) { const r = rnd(1.2, 2); const gr = gear(r, 12 + i * 2); const x = back(i, 3); gr.position.set(x, 2.6 + (i % 2) * .8, z0 + .25); g.add(gr); const sp = (i % 2 ? -1 : 1) * rnd(.2, .5); R.anim.push(t => { gr.rotation.z = t * sp; }); }
      { const pen = new THREE.Group(); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 8), pmat('brass', 0xc89a4a)); rod.position.y = -1.3; pen.add(rod); const bob = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .12, 24), pmat('brass', 0xd8aa5a)); bob.rotation.x = Math.PI / 2; bob.position.y = -2.6; pen.add(bob); pen.position.set(R.x1 - 3.6, 4, z0 + .5); g.add(pen); R.anim.push(t => { pen.rotation.z = Math.sin(t * 1.6) * .35; }); }
      for (let i = 0; i < 4; i++) { const sg = gear(rnd(.35, .55), 9, 0xa88a4a, .12); sg.rotation.x = -Math.PI / 2 + rnd(-.2, .2); place(g, sg, spots[i][0], spots[i][1], { y: .08, op: .5 }); }
      drift(R, fx, 0xffe0a0, 6); break; }
    case 'throne': { for (let i = 0; i < 4; i++) { const x = (i < 2 ? -1 : 1) * (W / 2 - 3), z = z0 + 3 + (i % 2) * 6; place(g, column(5, .5, 'marble', 0x6a5a8a), x, z, { op: .6 }); const r = new THREE.Mesh(new THREE.TorusGeometry(.55, .06, 6, 20), pmat('brass', 0xe8c860)); r.rotation.x = Math.PI / 2; r.position.set(x, 4.6, z); g.add(r); col(x, z, .6); flameSprite(g, x, 5, z + .5, .5, R.anim); }
      for (let i = 0; i < 4; i++) { const x = back(i, 4); const bn = banner(0x5a1030, 0xe8c860, 3.3, A); bn.position.set(x, 0, z0 + .15); g.add(bn); }
      const car = new THREE.Mesh(new THREE.PlaneGeometry(3, z1 - z0), pmat('cloth', 0x8a1428, { rep: 3 })); car.rotation.x = -Math.PI / 2; car.position.set(0, .02, (z0 + z1) / 2); g.add(car); for (const s of [-1, 1]) { const tr = new THREE.Mesh(new THREE.PlaneGeometry(.12, z1 - z0), pmat('brass', 0xe8c860)); tr.rotation.x = -Math.PI / 2; tr.position.set(s * 1.5, .025, (z0 + z1) / 2); g.add(tr); } drift(R, fx, 0xd8b0ff, 10); break; }
  }
  if (big) { const L = new THREE.PointLight(0xffffff, 6, 18, 1.4); L.position.set(0, 5, z0 + 6); g.add(L); }
}
