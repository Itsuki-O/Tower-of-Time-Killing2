// 拠点ロビーと訓練場の組み立て(HD-2D風: 焼いた床壁+石の造形+灯り+粒子)
import * as THREE from 'three';
import { buildRoom, pillar, Room, stoneMat, sbox, flameSprite, worldUV } from '../engine/field';
import { VS, NOISE } from '../engine/shaders';
import { Assets } from '../engine/assets';
import { FX } from '../engine/fx';
import { Actor } from '../engine/sprite';

// ---------- 手描きテクスチャ ----------
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, px = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (px) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; } t.anisotropy = 4; return t; };
const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;
let _wood: THREE.Texture | null = null;
export function woodTex() { if (_wood) return _wood; const [c, g] = cv(128, 128); const r = rnd(5); for (let i = 0; i < 8; i++) { const y = i * 16; const b = 70 + r() * 30; g.fillStyle = `rgb(${b + 30},${b * .62 + 12},${b * .36})`; g.fillRect(0, y, 128, 16); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(40,20,8,${.08 + r() * .12})`; g.fillRect(r() * 128, y + r() * 16, 10 + r() * 40, 1); } g.fillStyle = 'rgba(20,10,4,.75)'; g.fillRect(0, y + 15, 128, 1); g.fillStyle = 'rgba(255,220,170,.12)'; g.fillRect(0, y, 128, 1); } _wood = tex(c); _wood.wrapS = _wood.wrapT = THREE.RepeatWrapping; return _wood; }
export const woodMat = (tint = 0xffffff) => new THREE.MeshStandardMaterial({ map: woodTex(), color: tint, roughness: .75, bumpMap: woodTex(), bumpScale: .8 });
const ironMat = () => new THREE.MeshStandardMaterial({ color: 0x3a3430, roughness: .45, metalness: .8 });
const goldMat = (e = 0x2a1800) => new THREE.MeshStandardMaterial({ color: 0xe0b050, roughness: .28, metalness: .95, emissive: e });
function doorTex() { const [c, g] = cv(128, 256); const r = rnd(11);
  for (let i = 0; i < 6; i++) { const x = i * 21.3; const b = 52 + r() * 18; g.fillStyle = `rgb(${b + 22},${b * .55 + 8},${b * .32})`; g.fillRect(x, 0, 22, 256); for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(20,8,2,${.1 + r() * .15})`; g.fillRect(x + r() * 21, r() * 256, 1, 8 + r() * 40); } g.fillStyle = 'rgba(10,4,0,.8)'; g.fillRect(x + 20, 0, 2, 256); }
  for (const y of [28, 120, 214]) { g.fillStyle = '#2a2622'; g.fillRect(0, y, 128, 16); g.fillStyle = '#5a5450'; g.fillRect(0, y, 128, 2); g.fillStyle = '#141210'; g.fillRect(0, y + 14, 128, 2); for (let x = 8; x < 128; x += 20) { g.fillStyle = '#8a8480'; g.beginPath(); g.arc(x, y + 8, 3, 0, 7); g.fill(); g.fillStyle = '#d0ccc8'; g.fillRect(x - 1, y + 6, 1, 1); } }
  g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 4; g.strokeRect(2, 2, 124, 252); return tex(c); }
function bannerTex(col: string, emb: 'tower' | 'star') { const [c, g] = cv(64, 160); const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, col); gr.addColorStop(.5, '#ffffff22'); gr.addColorStop(1, col); g.fillStyle = col; g.fillRect(0, 0, 64, 140); g.fillStyle = 'rgba(0,0,0,.18)'; for (let x = 0; x < 64; x += 8) g.fillRect(x, 0, 3, 140);
  g.beginPath(); g.moveTo(0, 140); g.lineTo(32, 160); g.lineTo(64, 140); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo(0, 138); g.lineTo(32, 158); g.lineTo(64, 138); g.lineTo(64, 130); g.lineTo(0, 130); g.fill();
  g.fillStyle = '#e8c060'; g.fillRect(0, 0, 64, 6); g.fillRect(0, 0, 3, 140); g.fillRect(61, 0, 3, 140); g.fillRect(0, 124, 64, 3);
  g.fillStyle = '#f2cf72'; if (emb === 'tower') { g.fillRect(26, 38, 12, 52); g.fillRect(22, 34, 20, 6); for (let i = 0; i < 3; i++) g.fillRect(22 + i * 8, 28, 4, 6); g.fillRect(20, 88, 24, 6); g.fillStyle = '#2a1040'; g.fillRect(30, 52, 4, 8); g.fillRect(30, 70, 4, 8); g.fillStyle = '#f2cf72'; g.beginPath(); g.arc(32, 20, 5, 0, 7); g.fill(); }
  else { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 9 : 22; g.lineTo(32 + Math.cos(a) * rr, 62 + Math.sin(a) * rr); } g.fill(); }
  return tex(c); }
function glassTex() { const [c, g] = cv(128, 64); const cols = ['#7a3ae0', '#e0a030', '#3a8ae0', '#c03a6a', '#3ac0a0', '#e0d060'];
  for (let i = 0; i < 9; i++) { const a0 = Math.PI + i / 9 * Math.PI, a1 = Math.PI + (i + 1) / 9 * Math.PI; g.fillStyle = cols[i % cols.length]; g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 62, a0, a1); g.fill(); }
  g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(64, 64, 18, Math.PI, 0); g.fill(); g.strokeStyle = '#1a1010'; g.lineWidth = 3; for (let i = 0; i <= 9; i++) { const a = Math.PI + i / 9 * Math.PI; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(a) * 64, 64 + Math.sin(a) * 64); g.stroke(); }
  for (const r of [18, 40, 62]) { g.beginPath(); g.arc(64, 64, r, Math.PI, 0); g.stroke(); } return tex(c, false); }
export function textTex(s: string, w = 256, h = 64, fg = '#f6e2a8', bg = 'rgba(40,24,12,.0)') { const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.font = `bold ${Math.floor(h * .56)}px "DotGothic16", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText(s, w / 2 + 2, h / 2 + 3); g.fillStyle = fg; g.fillText(s, w / 2, h / 2 + 1); return tex(c, false); }
function runeTex(col = '#9ff4ff') { const [c, g] = cv(512, 512); g.translate(256, 256); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 240, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke();
  const r = rnd(9); for (let i = 0; i < 24; i++) { g.save(); g.rotate(i / 24 * Math.PI * 2); g.translate(0, -220); g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 3; k++) { g.moveTo((r() - .5) * 22, (r() - .5) * 22); g.lineTo((r() - .5) * 22, (r() - .5) * 22); } g.stroke(); g.restore(); }
  for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * Math.PI * 2); g.beginPath(); g.moveTo(0, -200); g.lineTo(173, 100); g.stroke(); g.restore(); } const t = tex(c, false); return t; }

// ---------- 光の筋・漂う塵 ----------
const SHAFT_FS = `uniform float uT;uniform vec3 uCol;varying vec2 vUv;${NOISE}
void main(){float e=smoothstep(0.0,0.25,vUv.x)*smoothstep(1.0,0.75,vUv.x);float f=smoothstep(0.0,0.6,vUv.y)*0.7+0.3*vUv.y;float n=fbm(vec2(vUv.x*3.0+uT*0.1,vUv.y*1.5-uT*0.05));gl_FragColor=vec4(uCol,e*f*(0.10+0.12*n));}`;
function shaft(R: Room, top: THREE.Vector3, bot: THREE.Vector3, w: number, col: number) {
  const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(col) } }, vertexShader: VS, fragmentShader: SHAFT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const L = top.distanceTo(bot); const geo = new THREE.PlaneGeometry(w, L); geo.translate(0, -L / 2, 0); const me = new THREE.Mesh(geo, m); me.position.copy(top); me.lookAt(bot); me.rotateX(-Math.PI / 2); me.renderOrder = 8; R.group.add(me);
  R.anim.push(t => { m.uniforms.uT.value = t; }); return me; }
function dust(R: Room, fx: FX, box: [number, number, number, number], col = 0xffe2b0, rate = 18) { const c = new THREE.Color(col); let acc = 0; R.anim.push((t, dt) => { acc += dt * rate; while (acc > 1) { acc--; fx.p.emit({ x: box[0] + Math.random() * (box[1] - box[0]), y: .3 + Math.random() * 4.5, z: box[2] + Math.random() * (box[3] - box[2]), vx: (Math.random() - .5) * .15, vy: .05 + Math.random() * .12, vz: (Math.random() - .5) * .15, c, s: .06 + Math.random() * .07, life: 3 + Math.random() * 3, drag: .1 }); } }); }
function brazier(R: Room, fx: FX, x: number, z: number, col = 0xff9a3a) {
  const im = ironMat(); const g = R.group;
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const leg = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 1.3, 6), im); leg.position.set(x + Math.cos(a) * .32, .62, z + Math.sin(a) * .32); leg.rotation.set(Math.sin(a) * .25, 0, -Math.cos(a) * .25); g.add(leg); }
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.62, .34, .42, 14, 1, true), im); bowl.position.set(x, 1.38, z); g.add(bowl); const rim = new THREE.Mesh(new THREE.TorusGeometry(.62, .06, 6, 20), goldMat()); rim.rotation.x = Math.PI / 2; rim.position.set(x, 1.59, z); g.add(rim);
  const coal = new THREE.Mesh(new THREE.CircleGeometry(.56, 14), new THREE.MeshBasicMaterial({ color: 0xff6a20 })); coal.rotation.x = -Math.PI / 2; coal.position.set(x, 1.52, z); g.add(coal);
  flameSprite(g, x, 1.5, z, 1.1, R.anim); flameSprite(g, x - .22, 1.5, z + .05, .8, R.anim); flameSprite(g, x + .24, 1.5, z - .02, .75, R.anim);
  const L = new THREE.PointLight(col, 26, 13, 1.5); L.position.set(x, 2.4, z + .3); g.add(L); const c = new THREE.Color(0xffb050), c2 = new THREE.Color(0xff6020); let acc = 0;
  R.anim.push((t, dt) => { L.intensity = 26 * (.85 + .15 * Math.sin(t * 11 + x) * Math.sin(t * 7.3)); acc += dt * 14; while (acc > 1) { acc--; fx.p.emit({ x: x + (Math.random() - .5) * .6, y: 1.8, z: z + (Math.random() - .5) * .6, vx: (Math.random() - .5) * .4, vy: 1.4 + Math.random() * 1.6, vz: (Math.random() - .5) * .4, c: Math.random() < .5 ? c : c2, s: .12 + Math.random() * .1, life: .7 + Math.random() * .6, drag: .6 }); } });
  R.cols.push({ x0: x - .65, x1: x + .65, z0: z - .65, z1: z + .65 }); }
function banner(R: Room, x: number, y: number, z: number, col: string, emb: 'tower' | 'star') { const t = bannerTex(col, emb); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 3.25, 1, 6), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: .5, roughness: .9, side: THREE.DoubleSide })); m.geometry.translate(0, -1.62, 0); m.position.set(x, y, z); R.group.add(m);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.6, 6), goldMat()); rod.rotation.z = Math.PI / 2; rod.position.set(x, y + .02, z + .03); R.group.add(rod); for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), goldMat()); k.position.set(x + s * .82, y + .02, z + .03); R.group.add(k); }
  const ph = Math.random() * 6; for (const s2 of [-1, 1]) sbox(.08, .08, .34, goldMat(), x + s2 * .7, y + .02, z - .17, R.group); R.anim.push(t => { m.rotation.x = .04 + Math.max(0, Math.sin(t * .9 + ph)) * .05; m.rotation.y = Math.sin(t * .6 + ph) * .02; }); }

// ---------- 塔の扉(重い両開き) ----------
export interface TowerDoor { open: (onDone: () => void) => void; }
function towerGate(R: Room, fx: FX): TowerDoor {
  const z0 = R.z0, g = R.group; const sm = stoneMat(0xcfc0ac, 1), sm2 = stoneMat(0xa89880, 1);
  // 3段の大階段
  sbox(11, .12, 5.0, sm2, 0, .06, z0 + 2.5, g); sbox(9.6, .3, 3.8, sm, 0, .15, z0 + 1.9, g); sbox(8.2, .5, 2.6, sm2, 0, .25, z0 + 1.3, g);
  const gold = goldMat(0x3a2000);
  for (const [w, zz, y] of [[11, z0 + 5, .13], [9.6, z0 + 3.8, .31], [8.2, z0 + 2.6, .51]] as const) sbox(w, .04, .08, gold, 0, y, zz, g);
  // 大柱
  for (const s of [-1, 1]) { const x = s * 4.8, z = z0 + 1.4; const sh = new THREE.Mesh(new THREE.CylinderGeometry(.62, .68, 6.6, 18), sm); sh.position.set(x, 3.8, z); g.add(sh); sbox(1.8, .5, 1.8, sm2, x, .75, z, g); sbox(1.6, .3, 1.6, sm, x, 1.1, z, g); sbox(1.9, .45, 1.9, sm2, x, 7.2, z, g); sbox(1.6, .25, 1.6, sm, x, 6.9, z, g);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const f = new THREE.Mesh(new THREE.BoxGeometry(.07, 6.2, .07), new THREE.MeshStandardMaterial({ color: 0x4a4038, roughness: 1 })); f.position.set(x + Math.cos(a) * .64, 3.8, z + Math.sin(a) * .64); g.add(f); }
    R.cols.push({ x0: x - .9, x1: x + .9, z0: z - .9, z1: z + .9 }); }
  // 石の枠とアーチ
  const zf = z0 + .55, hw = 2.7, hh = 4.6;
  for (const s of [-1, 1]) { sbox(1.0, hh, 1.4, sm, s * (hw + .5), .5 + hh / 2, zf, g); }
  const N = 11; for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI, a1 = (i + 1) / N * Math.PI, am = (a0 + a1) / 2; const r0 = hw, r1 = hw + 1.0; const geo = new THREE.BoxGeometry(r1 - r0, (r0 + r1) / 2 * (a1 - a0) - .04, 1.45); const m = new THREE.Mesh(geo, i === 5 ? stoneMat(0xe8d8c0, 1) : sm); m.position.set(Math.cos(am) * (r0 + r1) / 2, .5 + hh + Math.sin(am) * (r0 + r1) / 2, zf); m.rotation.z = am; g.add(m); }
  sbox(1.0, 1.2, 1.6, stoneMat(0xf0e0c8, 1), 0, .5 + hh + hw + .6, zf + .05, g);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.3), new THREE.MeshBasicMaterial({ color: 0xc89aff })); gem.position.set(0, .5 + hh + hw + .6, zf + .9); g.add(gem);
  // 上のステンドグラス(半円)
  const gl = new THREE.Mesh(new THREE.CircleGeometry(hw, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ map: glassTex(), color: 0xc8b8d8 })); gl.position.set(0, .5 + hh, zf - .3); g.add(gl);
  // 扉の奥: 上へ続く石の大階段(塔の内部へつながっている。壁の上から見えない高さに収める)
  { const cm = stoneMat(0x9a8e80, 1), cd = stoneMat(0x5a5048, 1); const zc = z0 - 1.2; const N = 8, SD = .75, SR = .34; const LEN = N * SD + 1.2;
    for (let i = 0; i < N; i++) { const hh2 = .5 + (i + 1) * SR; const st = sbox(hw * 2 + .2, hh2, SD + .02, i % 2 ? cm : cd, 0, hh2 / 2, zc - .4 - i * SD, g); (st.material as THREE.MeshStandardMaterial).color.multiplyScalar(Math.max(.45, 1 - i * .06)); sbox(hw * 2 + .2, .05, .06, goldMat(), 0, hh2 + .02, zc - .4 - i * SD + SD / 2, g); }
    for (const s of [-1, 1]) sbox(.6, 5.2, LEN, cd, s * (hw + .3), 2.6, zc - LEN / 2, g);
    sbox(hw * 2 + 1.2, .3, LEN, cd, 0, 5.05, zc - LEN / 2, g);
    const end = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, 2.6), new THREE.MeshBasicMaterial({ color: 0xfff0c8 })); end.position.set(0, .5 + N * SR + 1.2, zc - LEN + .05); g.add(end);
    const haze = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, 5), new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: .18, blending: THREE.AdditiveBlending, depthWrite: false })); haze.position.set(0, 2.8, zc - 2.2); g.add(haze);
    for (const s of [-1, 1]) flameSprite(g, s * (hw - .1), 2.8, zc - 1.8, .45, R.anim);
    const L2 = new THREE.PointLight(0xffb060, 8, 7, 1.6); L2.position.set(0, 3, zc - 2); g.add(L2); const L3 = new THREE.PointLight(0xffe8b0, 16, 10, 1.4); L3.position.set(0, 3.2, zc - LEN + 1.5); g.add(L3);
    sbox(hw * 2 + 2, 2.2, 1.2, stoneMat(0xb8a898, 1), 0, 6.4, zc + .1, g); }
  // 両開きの扉
  const dm = new THREE.MeshStandardMaterial({ map: doorTex(), roughness: .7, metalness: .1 }); const leaves: THREE.Group[] = [];
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(s * hw, .5, zf - .2); const lf = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, .28), [ironMat(), ironMat(), ironMat(), ironMat(), dm, dm]); lf.position.set(-s * hw / 2, hh / 2, 0); piv.add(lf);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.28, .06, 8, 18), gold); ring.position.set(-s * (hw - .45), hh * .45, .2); piv.add(ring); const boss = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .1, 10), gold); boss.rotation.x = Math.PI / 2; boss.position.set(-s * (hw - .45), hh * .45 + .3, .18); piv.add(boss);
    for (const y of [.5, hh - .5]) { const hg = new THREE.Mesh(new THREE.BoxGeometry(1.2, .22, .06), ironMat()); hg.position.set(-s * .6, y, .17); piv.add(hg); }
    piv.rotation.y = -s * .7; g.add(piv); leaves.push(piv); }
  const L = new THREE.PointLight(0xffd08a, 0, 14, 1.4); L.position.set(0, 2.6, zf + 2); g.add(L);
  R.anim.push(t => { gem.rotation.y = t; });
  R.cols.push({ x0: -5.6, x1: 5.6, z0: z0 - .5, z1: z0 + 2.7 });
  return { open: (done) => { let t = 0; const c = new THREE.Color(0xffe6b0); const f = (tt: number, dt: number) => { t += dt; const k = Math.min(1, t / 1.4); const e = 1 - Math.pow(1 - k, 3); leaves[0].rotation.y = .7 + e * .8; leaves[1].rotation.y = -.7 - e * .8; L.intensity = e * 40; for (let i = 0; i < 4; i++) fx.p.emit({ x: (Math.random() - .5) * 5, y: .6 + Math.random() * 4, z: zf, vz: 2 + Math.random() * 2, vy: Math.random(), c, s: .12, life: .8, drag: .5 }); if (k >= 1 && t < 9) { t = 99; done(); } }; R.anim.push(f); } };
}

// ---------- 地下への階段(石の縁・鎖・封印) ----------
const SEAL_FS = `uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=uT*0.3;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);float pul=0.7+0.3*sin(uT*2.0);gl_FragColor=vec4(c.rgb*vec3(1.0,0.6,1.4)*1.6*pul,c.a*0.9*uOn);}`;
function basement(R: Room, fx: FX, x: number, z: number, w: number, d: number, locked: boolean) {
  const g = R.group; const sm = stoneMat(0xb0a494, 1), dk = stoneMat(0x5a5048, 1); const D = 4.2;
  // 穴の内壁
  for (const [px, pz, sx, sz] of [[x - w / 2 - .25, z, .5, d], [x + w / 2 + .25, z, .5, d], [x, z - d / 2 - .25, w + 1, .5]] as const) sbox(sx, D, sz, dk, px, -D / 2, pz, g, .7);
  // 下りの段
  const n = 8; for (let i = 0; i < n; i++) { const sd = d / n; const st = sbox(w - .05, .3, sd + .02, i % 2 ? sm : dk, x, -.2 - i * .48, z + d / 2 - sd * (i + .5), g); (st.material as THREE.MeshStandardMaterial).color.multiplyScalar(1 - i * .09); }
  const bot = new THREE.Mesh(new THREE.PlaneGeometry(w + 1, d + 1), new THREE.MeshBasicMaterial({ color: 0x05030a })); bot.rotation.x = -Math.PI / 2; bot.position.set(x, -D + .1, z); g.add(bot);
  // 闇のグラデ(下ほど暗い)
  const fog = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 } }, vertexShader: VS, fragmentShader: `uniform float uT;varying vec2 vUv;${NOISE}void main(){float n=fbm(vUv*3.0+vec2(uT*0.1,uT*0.05));float y=vUv.y;gl_FragColor=vec4(vec3(0.08,0.03,0.14)*(0.6+n),smoothstep(0.95,0.1,y)*0.88);}`, transparent: true, depthWrite: false }));
  fog.rotation.x = -Math.PI / 2; fog.position.set(x, -.6, z); g.add(fog); R.anim.push(t => { (fog.material as THREE.ShaderMaterial).uniforms.uT.value = t; });
  // 縁石(彫り込み)
  const cm = stoneMat(0xd8ccb8, 1); for (const [px, pz, sx, sz] of [[x - w / 2 - .35, z, .7, d + 1.4], [x + w / 2 + .35, z, .7, d + 1.4], [x, z - d / 2 - .35, w, .7]] as const) { sbox(sx, .45, sz, cm, px, .22, pz, g); sbox(sx + .1, .1, sz + .1, goldMat(), px, .47, pz, g); }
  sbox(w + 1.4, .12, .5, cm, x, .06, z + d / 2 + .25, g);
  // 4本の柱と鎖
  const posts: THREE.Vector3[] = []; for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const px = x + sx * (w / 2 + .35), pz = z + sz * (d / 2 + .35); sbox(.5, 1.2, .5, cm, px, .6, pz, g); const top = new THREE.Mesh(new THREE.SphereGeometry(.24, 10, 8), goldMat()); top.position.set(px, 1.35, pz); g.add(top); posts.push(new THREE.Vector3(px, 1.05, pz)); }
  const im = ironMat(); const chain = (a: THREE.Vector3, b: THREE.Vector3) => { const k = 14; for (let i = 0; i <= k; i++) { const u = i / k; const p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * .45; const l = new THREE.Mesh(new THREE.TorusGeometry(.07, .022, 4, 8), im); l.position.copy(p); l.rotation.y = Math.atan2(b.x - a.x, b.z - a.z) + (i % 2) * Math.PI / 2; g.add(l); } };
  chain(posts[0], posts[1]); chain(posts[0], posts[2]); chain(posts[1], posts[3]);
  const L = new THREE.PointLight(locked ? 0xb060ff : 0x6ab8ff, locked ? 8 : 12, 7, 1.6); L.position.set(x, .8, z); g.add(L);
  const pc = new THREE.Color(locked ? 0x9a5aff : 0x7ac0ff); let acc = 0; R.anim.push((t, dt) => { L.intensity = (locked ? 8 : 12) * (.8 + .2 * Math.sin(t * 2.2)); acc += dt * 8; while (acc > 1) { acc--; fx.p.emit({ x: x + (Math.random() - .5) * w, y: -.5, z: z + (Math.random() - .5) * d, vy: .4 + Math.random() * .6, c: pc, s: .12 + Math.random() * .12, life: 2, drag: .3 }); } });
  if (locked) { // 鉄格子+封印の魔法陣+錠前
    const grate = new THREE.Group(); for (let i = -4; i <= 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, d + .3), im); b.position.set(x + i * w / 9, .12, z); grate.add(b); } for (let i = -4; i <= 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .1, .1), im); b.position.set(x, .14, z + i * d / 9); grate.add(b); } g.add(grate);
    const seal = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w, d) * 1.05, Math.min(w, d) * 1.05), new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uOn: { value: 1 }, map: { value: runeTex('#ffffff') } }, vertexShader: VS, fragmentShader: SEAL_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    seal.rotation.x = -Math.PI / 2; seal.position.set(x, .22, z); g.add(seal); R.anim.push(t => { (seal.material as THREE.ShaderMaterial).uniforms.uT.value = t; });
    const lk = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(.5, .42, .2), goldMat(0x4a2a00)); lk.add(body); const sh = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 6, 14, Math.PI), ironMat()); sh.position.y = .2; lk.add(sh); const kh = new THREE.Mesh(new THREE.BoxGeometry(.06, .14, .03), new THREE.MeshBasicMaterial({ color: 0x100808 })); kh.position.set(0, -.03, .11); lk.add(kh);
    lk.position.set(x, .45, z + d / 2 + .1); g.add(lk); R.anim.push(t => { lk.rotation.z = Math.sin(t * 1.6) * .06; }); }
  R.cols.push({ x0: x - w / 2 - .7, x1: x + w / 2 + .7, z0: z - d / 2 - .7, z1: z + d / 2 + .2 });
}

// ---------- エンドレスの門(浮かぶ石の輪) ----------
const VORTEX_FS = `uniform float uT,uOn;varying vec2 vUv;${NOISE}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;if(r>1.0)discard;float a=atan(d.y,d.x);float sw=fbm(vec2(a*1.6+r*4.0-uT*1.4,r*3.0-uT*0.6));float sw2=fbm(vec2(a*3.0-r*2.0+uT*0.8,r*6.0));
 vec3 deep=vec3(0.02,0.06,0.18),mid=vec3(0.1,0.55,0.95),hi=vec3(0.75,1.0,1.0);vec3 c=mix(deep,mid,smoothstep(0.3,0.8,sw));c=mix(c,hi,smoothstep(0.72,0.95,sw2)*0.8);
 float stars=step(0.985,fract(sin(dot(floor(vUv*80.0),vec2(12.9,78.2)))*43758.5));c+=stars*vec3(1.0)*(1.0-r);
 c+=smoothstep(0.75,1.0,r)*mid*1.4;c*=mix(0.15,1.0,uOn);gl_FragColor=vec4(c,mix(0.6,1.0,uOn));}`;
function endlessGate(R: Room, fx: FX, x: number, z: number, on: boolean) {
  const g = R.group; const sm = stoneMat(0xc0b8b0, 1);
  // 台座(2段の円)と金の縁
  const d1 = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.2, .3, 32), sm); d1.position.set(x, .15, z); g.add(d1); const d2 = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, .3, 32), sm); d2.position.set(x, .42, z); g.add(d2);
  for (const [r, y] of [[3.0, .31], [2.3, .58]]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .05, 6, 48), goldMat(on ? 0x206070 : 0x101010)); rim.rotation.x = Math.PI / 2; rim.position.set(x, y, z); g.add(rim); }
  const circ = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uOn: { value: on ? 1 : .25 }, map: { value: runeTex('#9ff4ff') } }, vertexShader: VS, fragmentShader: `uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=-uT*0.2;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);gl_FragColor=vec4(c.rgb*vec3(0.6,1.2,1.4)*1.4,c.a*uOn);}`, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  circ.rotation.x = -Math.PI / 2; circ.position.set(x, .6, z); g.add(circ);
  // 浮かぶ石の輪
  const cy = 3.4, RR = 2.35, ring = new THREE.Group(); ring.position.set(x, cy, z); g.add(ring); const blocks: THREE.Mesh[] = []; const N = 16;
  const rm = new THREE.MeshStandardMaterial({ color: 0x7af0ff, emissive: on ? 0x3ad0ff : 0x0a2030, emissiveIntensity: on ? 1.4 : .5 });
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(.62, .78, .7), stoneMat(0xd0c8c0, 1)); b.position.set(Math.cos(a) * RR, Math.sin(a) * RR, 0); b.rotation.z = a; ring.add(b); blocks.push(b); if (i % 2 === 0) { const rn = new THREE.Mesh(new THREE.BoxGeometry(.24, .3, .05), rm); rn.position.set(0, 0, .37); b.add(rn); } }
  const inner = new THREE.Mesh(new THREE.TorusGeometry(RR - .45, .05, 6, 64), new THREE.MeshBasicMaterial({ color: on ? 0xaaf6ff : 0x305060 })); ring.add(inner);
  const vor = new THREE.Mesh(new THREE.CircleGeometry(RR - .42, 48), new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uOn: { value: on ? 1 : 0 } }, vertexShader: VS, fragmentShader: VORTEX_FS, transparent: true, depthWrite: false })); ring.add(vor);
  // 回る文字の輪
  const glyph = new THREE.Mesh(new THREE.RingGeometry(RR + .5, RR + .95, 64), new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, map: { value: runeTex('#9ff4ff') }, uOn: { value: on ? 1 : .2 } }, vertexShader: VS, fragmentShader: `uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;varying vec3 vL;void main(){float a=atan(vL.y,vL.x)+uT*0.25;float r=length(vL.xy);float s=step(0.5,fract(a*24.0/6.2832))*0.6+0.4;float e=smoothstep(0.0,0.08,abs(r-${(RR + .725).toFixed(3)})-0.0);gl_FragColor=vec4(vec3(0.5,1.0,1.1)*1.5,(1.0-smoothstep(0.12,0.22,abs(r-${(RR + .725).toFixed(3)})))*s*0.7*uOn);}`, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  glyph.position.z = -.05; ring.add(glyph);
  // 周りを漂う石片
  const frags: { m: THREE.Mesh; a: number; r: number; y: number; s: number }[] = []; for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.16 + Math.random() * .16, 0), stoneMat(0xb8b0a8, 1)); g.add(m); frags.push({ m, a: Math.random() * 6.28, r: 3.1 + Math.random() * .8, y: 1 + Math.random() * 4.5, s: .2 + Math.random() * .3 }); }
  const L = new THREE.PointLight(0x5ad8ff, on ? 22 : 3, 12, 1.5); L.position.set(x, cy, z + 1.6); g.add(L);
  const pc = new THREE.Color(0x8af0ff), pw = new THREE.Color(0xffffff); let acc = 0;
  R.anim.push((t, dt) => {
    const k = on ? 1 : 0; ring.position.y = on ? cy + Math.sin(t * .9) * .12 : 2.2; ring.rotation.z = on ? t * .12 : .3;
    blocks.forEach((b, i) => { const a = i / N * Math.PI * 2; const sp = on ? .06 * Math.sin(t * 1.4 + i) : 0; b.position.set(Math.cos(a) * (RR + sp), Math.sin(a) * (RR + sp), on ? Math.sin(t + i * .7) * .05 : 0); if (!on) { b.position.y = Math.sin(a) * RR - Math.max(0, Math.sin(a)) * 0 - 0; } });
    (vor.material as THREE.ShaderMaterial).uniforms.uT.value = t; (glyph.material as THREE.ShaderMaterial).uniforms.uT.value = t; (circ.material as THREE.ShaderMaterial).uniforms.uT.value = t;
    for (const f of frags) { f.a += dt * f.s * (on ? 1 : .2); f.m.position.set(x + Math.cos(f.a) * f.r, on ? f.y + Math.sin(t + f.a * 3) * .3 : .2 + f.y * .03, z + Math.sin(f.a) * f.r * .5); f.m.rotation.set(t * f.s, t * f.s * 1.3, 0); }
    L.intensity = (on ? 22 : 3) * (.85 + .15 * Math.sin(t * 2.5));
    if (on) { acc += dt * 22; while (acc > 1) { acc--; const a = Math.random() * 6.28; const rr = Math.random() * (RR - .5); fx.p.emit({ x: x + Math.cos(a) * rr, y: ring.position.y + Math.sin(a) * rr, z: z + .1, vz: .6 + Math.random(), vy: (Math.random() - .3) * .5, c: Math.random() < .2 ? pw : pc, s: .08 + Math.random() * .1, life: 1.4, drag: .4 }); } }
    void k; });
  if (!on) { // 鎖で閉じられている
    const im = ironMat(); for (const s of [-1, 1]) { const a = new THREE.Vector3(x - 2.6, cy - .6 + s * .8 - 1.2, z + .5), b = new THREE.Vector3(x + 2.6, cy - .6 - s * .8 - 1.2, z + .5); for (let i = 0; i <= 18; i++) { const p = a.clone().lerp(b, i / 18); const l = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 4, 8), im); l.position.copy(p); l.rotation.set(0, (i % 2) * Math.PI / 2, Math.atan2(b.y - a.y, b.x - a.x)); g.add(l); } } }
  R.cols.push({ x0: x - 3, x1: x + 3, z0: z - 2.6, z1: z + 2.4 });
}

// ---------- トロフィー棚 ----------
function trophyCase(R: Room, x: number, z: number, got: boolean[]) { const g = R.group; const wm = woodMat(0xc08a5a); { const L0 = new THREE.PointLight(0xffd8a0, 4, 4, 1.6); L0.position.set(x - 1.2, 2.6, z); g.add(L0); }
  sbox(1.1, 3.6, 4.6, wm, x, 1.8, z, g, 1); sbox(1.3, .25, 4.9, goldMat(), x, 3.7, z, g); sbox(1.25, .3, 4.8, wm, x, .15, z, g);
  for (const y of [1.0, 2.0, 3.0]) sbox(1.0, .08, 4.4, woodMat(0xa87050), x - .1, y, z, g);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 3.2), new THREE.MeshStandardMaterial({ color: 0x3a1a2a, roughness: 1 })); back.rotation.y = -Math.PI / 2; back.position.set(x + .4, 1.9, z); g.add(back);
  got.forEach((ok, i) => { const cx = x - .15, cz = z - 1.5 + (i % 3) * 1.5, y = 1.04 + Math.floor(i / 3) * 1.0; const m = ok ? goldMat(0x5a3800) : new THREE.MeshStandardMaterial({ color: 0x3a3a44, roughness: .8 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.22, .08, .36, 12), m); cup.position.set(cx, y + .42, cz); g.add(cup); const st = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .16, 6), m); st.position.set(cx, y + .17, cz); g.add(st); const ba = new THREE.Mesh(new THREE.CylinderGeometry(.16, .18, .08, 10), m); ba.position.set(cx, y + .05, cz); g.add(ba);
    for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.1, .025, 4, 10, Math.PI), m); h.position.set(cx, y + .45, cz + s * .24); h.rotation.set(0, Math.PI / 2, s * -Math.PI / 2); g.add(h); }
    if (ok) { const L = new THREE.PointLight(0xffd070, 2.2, 2.2, 2); L.position.set(cx - .4, y + .6, cz); g.add(L); } });
  R.cols.push({ x0: x - .6, x1: x + .6, z0: z - 2.4, z1: z + 2.4 }); }

// ---------- 案内人 ----------
export function guideActor(R: Room, x: number, z: number) { const S = Assets.sheets.guide; const L2 = S.layout!; const a = new Actor(S, R.group, .82, { idle: L2.idle_f.map(c => [c, 260]) as any, talk: L2.talk_f.map(c => [c, 160]) as any, idle_s: L2.idle_s.map(c => [c, 260]) as any }); a.play('idle'); a.place(x, 0, z, false);
  const L = new THREE.PointLight(0xffc870, 5, 4, 1.8); L.position.set(x - .7, 2.1, z + .5); R.group.add(L);
  R.anim.push((t, dt) => { a.update(dt); L.intensity = 5 * (.85 + .15 * Math.sin(t * 8) * Math.sin(t * 5.3)); }); R.cols.push({ x0: x - .5, x1: x + .5, z0: z - .4, z1: z + .4 }); return a; }

function castAll(R: Room) { R.group.traverse(o => { const m = o as THREE.Mesh; if (!m.isMesh) return; const mt = m.material as THREE.Material; const std = (mt as any).isMeshStandardMaterial; if (std && !mt.transparent) { m.receiveShadow = true; const p = (m.geometry as any).parameters; m.castShadow = !(m.geometry.type === 'ShapeGeometry' || (m.geometry.type === 'PlaneGeometry' && m.rotation.x !== 0)); } }); }
// ---------- ロビー全体 ----------
export interface LobbyParts { R: Room; door: TowerDoor; guide: Actor; }
export function buildLobbyScene(fx: FX, st: { firstClear: boolean; hasKey: boolean; trophies: boolean[] }): LobbyParts {
  const bx = -10.5, bz = -3.6, bw = 3.2, bd = 4.4;
  const R = buildRoom(32, 22, { set: 'lobby', tint: 0xfff2e4, wallTint: 0xf2e6d8, amb: .5, wallH: 7.5, sideH: 3.2, shadow: true, nscale: 2.6, gap: { x0: -2.7, x1: 2.7, y1: 5.1 }, torches: [[-14.6, -13], [14.6, -13], [-9.3, -13], [9.3, -13]], holes: [{ x: bx, z: bz, w: bw, d: bd }] });
  // 側面の柱列と壁のアーチ窓
  for (const s of [-1, 1]) for (const z of [-9.5, -2.2]) pillar(R, s * 14.4, z, .55, 7.5);
  for (const s of [-1, 1]) { const wx = s * 11.9; const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.6), new THREE.MeshBasicMaterial({ color: 0xbfd8ff })); win.position.set(wx, 5.6, R.z0 + .02); R.group.add(win); const arch = new THREE.Mesh(new THREE.CircleGeometry(.7, 16, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xd8e8ff })); arch.position.set(wx, 6.9, R.z0 + .02); R.group.add(arch);
    for (const dx of [-.78, .78]) sbox(.22, 3.4, .3, stoneMat(0xd8ccb8, 1), wx + dx, 5.8, R.z0 + .1, R.group); sbox(1.9, .25, .4, stoneMat(0xd8ccb8, 1), wx, 4.25, R.z0 + .15, R.group); sbox(.08, 2.6, .06, ironMat(), wx, 5.6, R.z0 + .06, R.group);
    shaft(R, new THREE.Vector3(wx, 6.2, R.z0 + .2), new THREE.Vector3(wx - s * 2.2, 0, R.z0 + 6.5), 1.6, 0xcfe0ff); }
  const door = towerGate(R, fx);
  brazier(R, fx, -6.6, R.z0 + 3.4); brazier(R, fx, 6.6, R.z0 + 3.4);
  banner(R, -7.6, 6.6, R.z0 + .34, '#4a2a7a', 'tower'); banner(R, 7.6, 6.6, R.z0 + .34, '#4a2a7a', 'tower');
  basement(R, fx, bx, bz, bw, bd, !st.hasKey);
  endlessGate(R, fx, 10.6, -5.2, st.firstClear);
  trophyCase(R, 15.2, 2.4, st.trophies);
  const guide = guideActor(R, -4.4, -1.2);
  // 左の壁: 色あせた肖像画(頂の英雄)
  { const tx = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'ui/portrait_exhero.png'); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = THREE.NearestFilter; const fr = new THREE.Group(); const gm = goldMat(0x2a1800);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 })); fr.add(pic); for (const [w, hh, x, y] of [[1.8, .16, 0, 1.03], [1.8, .16, 0, -1.03], [.16, 2.2, .9, 0], [.16, 2.2, -.9, 0]] as const) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, .12), gm); b.position.set(x, y, .04); fr.add(b); }
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .26), new THREE.MeshBasicMaterial({ map: textTex('頂に立った者', 256, 48, '#f6e2a8', 'rgba(40,24,12,.9)'), transparent: true })); pl.position.set(0, -1.3, .02); fr.add(pl);
    fr.rotation.y = Math.PI / 2; fr.position.set(-15.95, 1.95, 2.4); R.group.add(fr); const L = new THREE.PointLight(0xffd8a0, 3, 4, 1.6); L.position.set(-14.8, 2.6, 2.4); R.group.add(L); }
  // 樽と木箱(生活感)
  const wm = woodMat(0x9a6a40); for (const [x, z, s] of [[-14.8, 6.4, .9], [-13.7, 6.9, .7], [14.6, 6.6, .8]] as const) sbox(s, s, s, wm, x, s / 2, z, R.group, 1.2);
  for (const [x, z] of [[-14.9, 4.9], [13.6, 7.2]] as const) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .38, 1.0, 14), wm); b.position.set(x, .5, z); R.group.add(b); for (const y of [.22, .78]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.42, .03, 4, 16), ironMat()); h.rotation.x = Math.PI / 2; h.position.set(x, y, z); R.group.add(h); } R.cols.push({ x0: x - .45, x1: x + .45, z0: z - .45, z1: z + .45 }); }
  R.cols.push({ x0: -15.4, x1: -13.2, z0: 5.8, z1: 7.4 }, { x0: 14.1, x1: 15.1, z0: 6.1, z1: 7.1 });
  dust(R, fx, [-15, 15, -12, 8]); castAll(R);
  return { R, door, guide };
}

// ---------- 訓練場 ----------
export const WEAPON_ORDER = ['sword', 'dagger', 'spear', 'bow', 'gadget', 'hammer', 'staff', 'brush'];
export function weaponModel(id: string) { const g = new THREE.Group(); const steel = new THREE.MeshStandardMaterial({ color: 0xdfe6f0, metalness: .95, roughness: .22 }), gold = goldMat(), wood = woodMat(0x8a5a30), dark = new THREE.MeshStandardMaterial({ color: 0x2a2228, roughness: .6 });
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z = 0, rz = 0) => { const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.rotation.z = rz; g.add(me); return me; };
  if (id === 'sword') { add(new THREE.BoxGeometry(.12, 1.05, .03), steel, 0, .95); add(new THREE.ConeGeometry(.085, .18, 4), steel, 0, 1.56).rotation.y = Math.PI / 4; add(new THREE.BoxGeometry(.46, .07, .08), gold, 0, .4); add(new THREE.CylinderGeometry(.04, .04, .3, 8), dark, 0, .22); add(new THREE.SphereGeometry(.06, 8, 6), gold, 0, .05); }
  if (id === 'dagger') for (const s of [-1, 1]) { const sub = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(.09, .55, .025), steel); b.position.y = .55; sub.add(b); const gd = new THREE.Mesh(new THREE.BoxGeometry(.26, .05, .06), gold); gd.position.y = .27; sub.add(gd); const hd = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .22, 6), dark); hd.position.y = .14; sub.add(hd); sub.rotation.z = s * .35; sub.position.set(s * .12, .1, 0); g.add(sub); }
  if (id === 'spear') { add(new THREE.CylinderGeometry(.035, .035, 1.9, 8), wood, 0, .95); add(new THREE.ConeGeometry(.09, .4, 4), steel, 0, 2.1); add(new THREE.TorusGeometry(.06, .02, 4, 10), gold, 0, 1.88).rotation.x = Math.PI / 2; add(new THREE.BoxGeometry(.04, .2, .12), new THREE.MeshStandardMaterial({ color: 0xc02a3a }), .04, 1.75); }
  if (id === 'bow') { const arc = new THREE.Mesh(new THREE.TorusGeometry(.7, .035, 6, 24, Math.PI), wood); arc.rotation.z = -Math.PI / 2; arc.position.set(-.05, .95, 0); g.add(arc); add(new THREE.CylinderGeometry(.008, .008, 1.4, 4), new THREE.MeshBasicMaterial({ color: 0xf0e8d0 }), -.05, .95); add(new THREE.BoxGeometry(.08, .2, .06), gold, .63, .95); }
  if (id === 'gadget') { add(new THREE.BoxGeometry(.34, .3, .26), new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: .7, roughness: .35 }), 0, .8); add(new THREE.CylinderGeometry(.06, .07, .5, 10), steel, 0, 1.15); const gr = add(new THREE.TorusGeometry(.17, .04, 4, 8), gold, .2, .82); gr.rotation.y = Math.PI / 2; add(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0x6af0ff }), 0, 1.42); add(new THREE.CylinderGeometry(.03, .03, .5, 6), wood, 0, .4); }
  if (id === 'hammer') { add(new THREE.CylinderGeometry(.045, .045, 1.4, 8), wood, 0, .7); add(new THREE.BoxGeometry(.62, .34, .34), new THREE.MeshStandardMaterial({ color: 0x8a8e98, metalness: .9, roughness: .35 }), 0, 1.45); for (const s of [-1, 1]) add(new THREE.BoxGeometry(.06, .38, .38), gold, s * .3, 1.45); }
  if (id === 'staff') { add(new THREE.CylinderGeometry(.04, .05, 1.7, 8), wood, 0, .85); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const p = add(new THREE.ConeGeometry(.03, .3, 4), gold, Math.cos(a) * .1, 1.8, Math.sin(a) * .1); p.rotation.z = -Math.cos(a) * .4; } add(new THREE.SphereGeometry(.13, 12, 10), new THREE.MeshBasicMaterial({ color: 0xc08aff }), 0, 1.86); }
  if (id === 'brush') { add(new THREE.CylinderGeometry(.04, .04, 1.2, 8), new THREE.MeshStandardMaterial({ color: 0x9a2a2a, roughness: .4 }), 0, .75); add(new THREE.CylinderGeometry(.055, .045, .12, 8), gold, 0, 1.38); add(new THREE.ConeGeometry(.08, .34, 10), new THREE.MeshStandardMaterial({ color: 0x18141a, roughness: .9 }), 0, 1.6).rotation.x = Math.PI; add(new THREE.TorusGeometry(.05, .012, 4, 8), gold, 0, .14); }
  const wd = wood, st = steel, gd = gold;
  if (id === 'katana') { add(new THREE.BoxGeometry(.06, 1.1, .02), st, .03, 1).rotation.z = -.06; add(new THREE.CylinderGeometry(.1, .1, .03, 10), gd, 0, .42); add(new THREE.CylinderGeometry(.035, .035, .34, 8), dark, 0, .24); }
  if (id === 'axe') { add(new THREE.CylinderGeometry(.045, .05, 1.5, 8), wd, 0, .75); const h = add(new THREE.CylinderGeometry(.34, .34, .06, 16, 1, false, 0, Math.PI), st, .05, 1.35); h.rotation.set(Math.PI / 2, 0, Math.PI / 2); }
  if (id === 'scythe') { add(new THREE.CylinderGeometry(.04, .04, 1.9, 8), wd, 0, .95); const b = add(new THREE.TorusGeometry(.45, .05, 4, 16, Math.PI * .8), st, -.4, 1.85); b.rotation.z = Math.PI * .1; }
  if (id === 'whip') { for (let i = 0; i < 10; i++) add(new THREE.SphereGeometry(.04, 6, 4), new THREE.MeshStandardMaterial({ color: 0x6a3a1a }), Math.sin(i * .6) * .25, .3 + i * .12); add(new THREE.CylinderGeometry(.04, .04, .3, 6), gd, 0, .15); }
  if (id === 'fist') for (const sx of [-.15, .15]) { add(new THREE.BoxGeometry(.2, .22, .2), new THREE.MeshStandardMaterial({ color: 0x8a5a3a, metalness: .4 }), sx, .9); add(new THREE.BoxGeometry(.22, .06, .22), gd, sx, 1.02); }
  if (id === 'chakram') { const r = add(new THREE.TorusGeometry(.32, .05, 6, 24), st, 0, 1); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new THREE.ConeGeometry(.05, .14, 4), st, Math.cos(a) * .38, 1 + Math.sin(a) * .38).rotation.z = a - Math.PI / 2; } void r; }
  if (id === 'tome') { add(new THREE.BoxGeometry(.4, .52, .1), new THREE.MeshStandardMaterial({ color: 0x2a3a8a }), 0, .95); add(new THREE.BoxGeometry(.42, .1, .12), gd, 0, .95); add(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0x9ad0ff }), 0, 1.3); }
  if (id === 'fan') { const f = add(new THREE.CircleGeometry(.5, 16, Math.PI * .2, Math.PI * .6), new THREE.MeshStandardMaterial({ color: 0x3a8a6a, side: THREE.DoubleSide }), 0, .75); f.rotation.y = Math.PI / 2; add(new THREE.CylinderGeometry(.03, .03, .3, 6), dark, 0, .6); }
  if (id === 'gunlance') { add(new THREE.CylinderGeometry(.07, .06, 1.6, 10), st, 0, .9); add(new THREE.ConeGeometry(.1, .4, 6), st, 0, 1.9); add(new THREE.BoxGeometry(.24, .3, .2), new THREE.MeshStandardMaterial({ color: 0x8a5a2a, metalness: .6 }), 0, .55); }
  if (id === 'kusari') { add(new THREE.CylinderGeometry(.03, .03, .5, 6), wd, -.2, .6); const sk = add(new THREE.TorusGeometry(.18, .025, 4, 10, Math.PI), st, -.2, .9); sk.rotation.z = Math.PI / 2; for (let i = 0; i < 8; i++) add(new THREE.TorusGeometry(.03, .01, 4, 6), st, -.1 + i * .05, .5 - i * .03); add(new THREE.SphereGeometry(.07, 8, 6), st, .3, .3); }
  if (id === 'shield') { add(new THREE.BoxGeometry(.7, 1.1, .1), new THREE.MeshStandardMaterial({ color: 0x5a6a9a, metalness: .6, roughness: .4 }), 0, .8); add(new THREE.BoxGeometry(.74, .06, .12), gd, 0, 1.3); add(new THREE.CylinderGeometry(.1, .1, .05, 12), gd, 0, .85, .06).rotation.x = Math.PI / 2; }
  if (id === 'umbrella') { add(new THREE.CylinderGeometry(.025, .025, 1.5, 6), wd, 0, .75); add(new THREE.ConeGeometry(.16, .7, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xd04a6a, side: THREE.DoubleSide }), 0, 1.3); }
  if (id === 'bell') { add(new THREE.CylinderGeometry(.03, .03, 1.5, 6), new THREE.MeshStandardMaterial({ color: 0xc02a2a }), 0, .75); for (const a of [-1, 0, 1]) add(new THREE.SphereGeometry(.08, 10, 8), gd, a * .14, 1.55 - Math.abs(a) * .1); }
  if (id === 'harp') { const fr = add(new THREE.TorusGeometry(.35, .04, 6, 16, Math.PI * 1.3), gd, 0, 1); fr.rotation.z = -Math.PI * .15; for (let i = 0; i < 5; i++) add(new THREE.CylinderGeometry(.006, .006, .5 - i * .06, 4), new THREE.MeshBasicMaterial({ color: 0xfff0d0 }), -.15 + i * .08, .95); }
  if (id === 'boomerang') { for (const s of [-1, 1]) { const b = add(new THREE.BoxGeometry(.5, .1, .03), new THREE.MeshStandardMaterial({ color: 0xc89a5a }), s * .17, 1); b.rotation.z = s * .5; } }
  if (id === 'hero') { add(new THREE.BoxGeometry(.15, 1.2, .03), new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0x6a5a20, metalness: .8, roughness: .2 }), 0, 1.05); add(new THREE.BoxGeometry(.55, .08, .1), gd, 0, .42); add(new THREE.OctahedronGeometry(.07), new THREE.MeshBasicMaterial({ color: 0x9ae8ff }), 0, .42, .06); add(new THREE.CylinderGeometry(.04, .04, .32, 8), dark, 0, .22); }
  return g; }
export interface TrainParts { R: Room; racks: { id: string; x: number; z: number; light: THREE.PointLight; g: THREE.Group }[]; guide: Actor; }
export function buildTrainScene(fx: FX, names: Record<string, string>, owned: string[] = WEAPON_ORDER): TrainParts {
  const R = buildRoom(26, 16, { set: 'train', tint: 0xfff0e0, wallTint: 0xfff4ea, amb: .75, wallH: 5, sideH: 2.6, shadow: true, nscale: 2.4, torches: [[-10, -10], [-4, -10], [-.2 + 1.75 * 3.5, -10.6 + .6]] });
  const g = R.group; const wm = woodMat(0x9a6a40);
  // 武器棚(奥の壁ぞい)
  const racks: TrainParts['racks'] = [];
  const list = owned; const per = Math.min(1.75, 14 / Math.max(1, list.length)); list.forEach((id, i) => { const row = list.length > 8 ? Math.floor(i / Math.ceil(list.length / 2)) : 0; const col = list.length > 8 ? i % Math.ceil(list.length / 2) : i; const x = -1.2 + col * (list.length > 8 ? 14 / Math.ceil(list.length / 2) : 1.75), z = R.z0 + 1.1 + row * 2.6; sbox(1.4, .14, .7, wm, x, .07, z, g, 1.5); for (const s of [-1, 1]) sbox(.12, 2.4, .12, wm, x + s * .62, 1.2, z - .15, g, 1.5); sbox(1.4, .12, .14, wm, x, 2.35, z - .15, g, 1.5); sbox(1.4, .1, .14, wm, x, 1.1, z - .15, g, 1.5);
    const wpn = weaponModel(id); wpn.position.set(x, .15, z + .05); wpn.scale.setScalar(id === 'spear' ? .95 : 1.05); g.add(wpn);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .34), new THREE.MeshBasicMaterial({ map: textTex(names[id] || id, 256, 64), transparent: true })); pl.position.set(x, .45, z + .4); pl.rotation.x = -.5; g.add(pl);
    const L = new THREE.PointLight(0xffe0a0, 2.5, 3.2, 1.6); L.position.set(x, 2.0, z + 1.0); g.add(L); racks.push({ id, x, z, light: L, g: wpn }); });
  R.cols.push({ x0: -2.1, x1: 13, z0: R.z0, z1: R.z0 + 1.6 }); if (list.length > 8) R.cols.push({ x0: -2.1, x1: 13, z0: R.z0 + 2.6, z1: R.z0 + 4.2 });
  // 人形エリアの砂の円
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.6, 48), new THREE.MeshBasicMaterial({ color: 0xe8d0a0, transparent: true, opacity: .55 })); ring.rotation.x = -Math.PI / 2; ring.position.set(-6, .02, -3); g.add(ring);
  const sand = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), new THREE.MeshStandardMaterial({ color: 0xb89a6a, roughness: 1, transparent: true, opacity: .55 })); sand.rotation.x = -Math.PI / 2; sand.position.set(-6, .015, -3); g.add(sand);
  // 看板・わら束・樽
  const sign = new THREE.Group(); sbox(.12, 1.8, .12, wm, 0, .9, 0, sign); const bd = new THREE.Mesh(new THREE.BoxGeometry(2.0, .7, .1), wm); bd.position.y = 1.7; sign.add(bd); const tx = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .55), new THREE.MeshBasicMaterial({ map: textTex('訓練場', 256, 64, '#fff0c8'), transparent: true })); tx.position.set(0, 1.7, .06); sign.add(tx); sign.position.set(-10.5, 0, -8.6); g.add(sign);
  for (const [x, z] of [[-11.8, 4.2], [-10.6, 4.6], [11.9, 4.4]] as const) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .7, 14), new THREE.MeshStandardMaterial({ color: 0xd8b860, roughness: 1 })); h.rotation.z = Math.PI / 2; h.position.set(x, .5, z); g.add(h); R.cols.push({ x0: x - .4, x1: x + .4, z0: z - .5, z1: z + .5 }); }
  for (const [x, z] of [[12, -2.5], [12, -1.4]] as const) sbox(.9, .9, .9, wm, x, .45, z, g, 1.2); R.cols.push({ x0: 11.5, x1: 12.5, z0: -3, z1: -.9 });
  // 出口(左の壁の扉)
  const ex = R.x0 + .1, ez = 1.5; const fr = stoneMat(0xc8b8a0, 1); sbox(.6, 3.2, .4, fr, ex, 1.6, ez - 1.3, g); sbox(.6, 3.2, .4, fr, ex, 1.6, ez + 1.3, g); sbox(.6, .5, 3.0, fr, ex, 3.3, ez, g);
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.0), new THREE.MeshStandardMaterial({ map: doorTex(), roughness: .7 })); dr.rotation.y = Math.PI / 2; dr.position.set(ex + .05, 1.5, ez); g.add(dr);
  const guide = guideActor(R, R.x0 + 2.6, ez - 2.2);
  dust(R, fx, [-12, 12, -9, 5], 0xffe8c0, 12); castAll(R);
  return { R, racks, guide };
}
