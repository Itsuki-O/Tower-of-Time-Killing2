// 武器を振る動きの見た目: 振りの軌道に沿って伸びる光の帯(モーションブラー)、体の残像、命中時の手応え。
// 武器ごとに「形・色・太さ・長さ・残像の数・粒の飛び方・当たりの表現」を個別に決める。
// 帯は攻撃の開始から命中の瞬間に向かって実際に振り抜かれ、命中の時刻(=当たり判定の時刻)にちょうど中央を通る。
import * as THREE from 'three';
import type { World } from './world';
import type { Hero } from './world';
import type { Step } from './data';

const hp = (h: Hero) => new THREE.Vector3(h.x, 0, h.z);
type Kind = 'blade' | 'light' | 'heavy' | 'pierce' | 'whip' | 'magic' | 'ink' | 'ranged' | 'fist' | 'guard';
type Spark = 'line' | 'chip' | 'petal' | 'ink' | 'star' | 'ember' | 'dust' | 'note' | 'leaf' | 'shard' | 'gear';
type Impact = 'cut' | 'crush' | 'thrust' | 'arcane' | 'ink' | 'snap' | 'punch' | 'bash' | 'shot';
export interface SwingProf { kind: Kind; core: number; edge: number; w: number; trail: number; ghosts: number; glow: number; spark: Spark; impact: Impact; shake: number; stop: number; layers: number; tilt: number; weight: number; }
const P = (o: Partial<SwingProf> & { kind: Kind; core: number; edge: number }): SwingProf => Object.assign({ w: .5, trail: 1.4, ghosts: 2, glow: 1, spark: 'line', impact: 'cut', shake: 0, stop: .035, layers: 1, tilt: .3, weight: 1 }, o) as SwingProf;
// 武器ごとの個性(軌跡の形・色・太さ・持続・発光・粒・残像・衝撃)
export const SWING: Record<string, SwingProf> = {
  sword: P({ kind: 'blade', core: 0xffffff, edge: 0x8ac8ff, w: .55, trail: 1.5, ghosts: 2, glow: 1.1, spark: 'line', impact: 'cut', tilt: .35 }),
  dagger: P({ kind: 'light', core: 0xf0fff8, edge: 0x6affc8, w: .28, trail: .9, ghosts: 4, glow: .9, spark: 'line', impact: 'cut', stop: .02, tilt: .5 }),
  spear: P({ kind: 'pierce', core: 0xffffff, edge: 0x9ab8ff, w: .38, trail: 1.1, ghosts: 2, glow: 1, spark: 'line', impact: 'thrust', tilt: .1 }),
  bow: P({ kind: 'ranged', core: 0xfff8e0, edge: 0x8aff9a, w: .2, trail: .8, ghosts: 1, glow: .8, spark: 'leaf', impact: 'shot', stop: .02 }),
  gadget: P({ kind: 'ranged', core: 0xfff0c0, edge: 0xffa040, w: .26, trail: .7, ghosts: 1, glow: 1.2, spark: 'gear', impact: 'shot', stop: .025 }),
  hammer: P({ kind: 'heavy', core: 0xfff0d8, edge: 0xffa060, w: .95, trail: 1.9, ghosts: 3, glow: 1.2, spark: 'dust', impact: 'crush', shake: .28, stop: .09, tilt: .15, weight: 2.2 }),
  staff: P({ kind: 'magic', core: 0xffffff, edge: 0xb08aff, w: .45, trail: 1.3, ghosts: 2, glow: 1.5, spark: 'star', impact: 'arcane', tilt: .4 }),
  brush: P({ kind: 'ink', core: 0x1a1a2a, edge: 0x3a4a9a, w: .7, trail: 1.6, ghosts: 1, glow: 0, spark: 'ink', impact: 'ink', tilt: .3 }),
  axe: P({ kind: 'heavy', core: 0xffe8d0, edge: 0xff6a3a, w: .85, trail: 1.7, ghosts: 3, glow: 1.1, spark: 'chip', impact: 'crush', shake: .24, stop: .08, tilt: .25, weight: 2 }),
  scythe: P({ kind: 'blade', core: 0xf0e0ff, edge: 0x7a3aff, w: .75, trail: 2.1, ghosts: 3, glow: 1.3, spark: 'shard', impact: 'cut', stop: .05, tilt: .55, layers: 2, weight: 1.5 }),
  whip: P({ kind: 'whip', core: 0xfff8e0, edge: 0xffb050, w: .18, trail: 1.2, ghosts: 1, glow: 1, spark: 'line', impact: 'snap', stop: .03, tilt: .2 }),
  fist: P({ kind: 'fist', core: 0xffffff, edge: 0xff8a5a, w: .5, trail: .6, ghosts: 3, glow: 1, spark: 'ember', impact: 'punch', stop: .05, tilt: 0 }),
  tome: P({ kind: 'magic', core: 0xfff8e8, edge: 0x5ad8ff, w: .4, trail: 1.1, ghosts: 1, glow: 1.4, spark: 'note', impact: 'arcane', tilt: .2 }),
  fan: P({ kind: 'light', core: 0xffffff, edge: 0xff9ad8, w: .6, trail: 1.5, ghosts: 2, glow: 1, spark: 'petal', impact: 'cut', stop: .025, tilt: .6, layers: 3 }),
  gunlance: P({ kind: 'pierce', core: 0xfff0c8, edge: 0xff7a30, w: .6, trail: 1.2, ghosts: 2, glow: 1.3, spark: 'ember', impact: 'thrust', shake: .16, stop: .06, tilt: .1, weight: 1.8 }),
  kusari: P({ kind: 'whip', core: 0xe8f0ff, edge: 0x8a9ab8, w: .22, trail: 1.4, ghosts: 2, glow: .8, spark: 'chip', impact: 'snap', stop: .04, tilt: .45 }),
  shield: P({ kind: 'guard', core: 0xffffff, edge: 0x9ad8ff, w: .9, trail: .9, ghosts: 2, glow: 1, spark: 'dust', impact: 'bash', shake: .2, stop: .08, tilt: .05, weight: 2 }),
  umbrella: P({ kind: 'light', core: 0xffffff, edge: 0xff7ab8, w: .55, trail: 1.3, ghosts: 2, glow: 1, spark: 'petal', impact: 'bash', stop: .03, tilt: .3 }),
  harp: P({ kind: 'magic', core: 0xffffff, edge: 0xffc860, w: .3, trail: 1.2, ghosts: 1, glow: 1.3, spark: 'note', impact: 'arcane', tilt: .2, layers: 3 }),
  boomerang: P({ kind: 'ranged', core: 0xfff8e0, edge: 0x5ad8a0, w: .3, trail: 1, ghosts: 2, glow: 1, spark: 'leaf', impact: 'bash', stop: .03 }),
  hero: P({ kind: 'blade', core: 0xffffff, edge: 0xffd060, w: .7, trail: 1.8, ghosts: 3, glow: 1.7, spark: 'star', impact: 'cut', stop: .05, tilt: .35, layers: 2 }),
};
export const profOf = (w: string) => SWING[w] || SWING.sword;

const RIB_VS = `attribute float aU;attribute float aV;varying float vU;varying float vV;void main(){vU=aU;vV=aV;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
// vU: 0=先頭(いま武器がある所)→1=尾。vV: 0=内側→1=外側(刃先)。刃先ほど明るく、尾ほど薄く、筋状にぶれる
const RIB_FS = `uniform vec3 uCore,uEdge;uniform float uA,uGlow,uT,uInk;varying float vU;varying float vV;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(uA<.02)discard;float q=n(vec2(vU*7.,vV*22.));float q2=n(vec2(vU*16.,vV*34.+3.));float w=1.-vV;float cut=vU*1.02+w*.34+(1.-uA)*.8;if(q*.62+q2*.38<(cut-.42)*1.5)discard;if(w>1.-vU*.55-.02)discard;
 float r=w/max(.08,1.-vU*.55);vec3 dk=uEdge*.22,md=uEdge*.72,hi=mix(uEdge,uCore,.55);float b=1.-r;b=clamp(b-vU*.42+(q-.5)*.22,0.,1.);b=floor(b*4.+.2)/4.;vec3 c=b<.5?mix(dk,md,b*2.):mix(md,hi,b*2.-1.);c=mix(c,uCore,step(r,.1)*step(vU,.62));c*=.86;gl_FragColor=vec4(c,uInk>.5?.96:.93);}`;

class Ribbon {
  mesh: THREE.Mesh; geo: THREE.BufferGeometry; mat: THREE.ShaderMaterial; N = 28; pos: Float32Array;
  constructor(scene: THREE.Scene, p: SwingProf, layer = 0) { const N = this.N; this.geo = new THREE.BufferGeometry(); this.pos = new Float32Array((N + 1) * 2 * 3); const au = new Float32Array((N + 1) * 2), av = new Float32Array((N + 1) * 2); const idx: number[] = [];
    for (let i = 0; i <= N; i++) { au[i * 2] = au[i * 2 + 1] = i / N; av[i * 2] = 0; av[i * 2 + 1] = 1; if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute('aU', new THREE.BufferAttribute(au, 1)); this.geo.setAttribute('aV', new THREE.BufferAttribute(av, 1)); this.geo.setIndex(idx);
    const ink = p.kind === 'ink'; this.mat = new THREE.ShaderMaterial({ vertexShader: RIB_VS, fragmentShader: RIB_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending,
      uniforms: { uCore: { value: new THREE.Color(layer ? p.edge : p.core) }, uEdge: { value: new THREE.Color(p.edge).multiplyScalar(layer ? .7 : 1) }, uA: { value: 0 }, uGlow: { value: p.glow }, uT: { value: 0 }, uInk: { value: ink ? 1 : 0 } } });
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; scene.add(this.mesh); }
  set(i: number, side: 0 | 1, v: THREE.Vector3) { this.pos.set([v.x, v.y, v.z], (i * 2 + side) * 3); }
  done() { this.geo.attributes.position.needsUpdate = true; }
  dispose() { this.mesh.parent?.remove(this.mesh); this.geo.dispose(); this.mat.dispose(); }
}

// 1回の振り: 軌道(水平の弧・縦の振り下ろし・突き・全周)を時間に沿って描く
export function startSwing(W: World, h: Hero, s: Step, charged: boolean, dur: number, hitT: number) {
  const p = profOf(h.w.id); const sh: any = s.shape; const R = W.R; const a = Math.atan2(h.fz, h.fx); const step = h.step;
  const fwd = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), side = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), up = new THREE.Vector3(0, 1, 0);
  const st = h.st; let mode: 'arc' | 'down' | 'thrust' | 'ring' | 'cast' = 'arc'; let rad = 2.4, arc = 2.4;
  if (sh.kind === 'arc') { rad = sh.r * (charged ? st.area : 1) * st.reach; arc = sh.a; if (p.kind === 'heavy' && (step === 2 || charged)) mode = 'down'; }
  else if (sh.kind === 'line') { rad = sh.len * st.reach; mode = 'thrust'; }
  else if (sh.kind === 'ring') { rad = sh.r * st.area; arc = Math.PI * 2; mode = 'ring'; }
  else if (sh.kind === 'aoe') { rad = Math.max(1.6, (sh.ahead || 1.5) + .3); mode = 'down'; }
  else mode = 'cast';
  if (p.kind === 'fist' || p.kind === 'pierce') { if (mode === 'arc' && arc < 1.4) mode = 'thrust'; }
  const dir = step === 1 ? -1 : 1; const tilt = p.tilt * (step === 1 ? -1 : 1) * (charged ? 1.3 : 1);
  const ribs: Ribbon[] = []; if (mode !== 'cast') for (let l = 0; l < (charged ? Math.max(2, p.layers) : p.layers); l++) ribs.push(new Ribbon(R.scene, p, l));
  // 構え → 振り抜き → 余韻。命中時刻 hitT に軌道の中央を通る
  const T = Math.max(dur, hitT + .18); const wind = Math.max(.04, hitT * .55); let ghostT = 0; const ghostGap = Math.max(.03, .11 / Math.max(1, p.ghosts));
  const pt = (phi: number, r: number, y0: number, out: THREE.Vector3) => { // phi: 正面からの角度(弧)/振り下ろしの角度
    if (mode === 'down') { const ps = -1.1 + phi; return out.copy(hp(h)).addScaledVector(fwd, Math.sin(ps) * r).addScaledVector(up, y0 + Math.cos(ps) * r * .9).addScaledVector(side, Math.sin(phi * 3) * .1); }
    return out.copy(hp(h)).addScaledVector(fwd, Math.cos(phi) * r).addScaledVector(side, Math.sin(phi) * r).addScaledVector(up, y0 + Math.sin(phi) * r * Math.tan(tilt) * .4); };
  const ease = (k: number) => k < 0 ? 0 : k > 1 ? 1 : 1 - Math.pow(1 - k, 3);
  const v = new THREE.Vector3(), w = new THREE.Vector3();
  W.fx.add({ t: 0, T: T + .25, objs: [], up: (f, dt) => { const t = f.t; for (const r of ribs) r.mat.uniforms.uT.value = t;
    // 振りの進み: 構えの間はゆっくり(力をためる)、命中の前後で一気に、そのあと慣性でゆるやかに
    const k = t < wind ? .08 * (t / wind) : t < hitT ? .08 + .5 * ease((t - wind) / Math.max(.01, hitT - wind)) : .58 + .42 * ease((t - hitT) / Math.max(.05, (T - hitT) * (1 / p.weight)));
    const vis = (t < wind * .7 ? 0 : 1) * (t > T ? Math.max(0, 1 - (t - T) / .25) : 1);
    if (mode === 'thrust') { const L = rad * ease((t - wind) / Math.max(.02, hitT - wind)) * 1.08; const back = Math.max(0, L - rad * p.trail * .6);
      ribs.forEach((r, li) => { const yy = .95 + li * .12; for (let i = 0; i <= r.N; i++) { const u = i / r.N; const d = back + (L - back) * (1 - u); const wd = p.w * (.35 + .65 * (1 - u)) * (1 + li * .3); r.set(i, 0, v.copy(hp(h)).addScaledVector(fwd, d).addScaledVector(side, -wd / 2).addScaledVector(up, yy)); r.set(i, 1, w.copy(hp(h)).addScaledVector(fwd, d).addScaledVector(side, wd / 2).addScaledVector(up, yy + .05)); } r.done(); r.mat.uniforms.uA.value = vis * (t < hitT + .08 ? 1 : Math.max(0, 1 - (t - hitT - .08) / .2)); }); }
    else if (mode !== 'cast') { const span = mode === 'ring' ? Math.PI * 2.2 : mode === 'down' ? 2.6 : arc + .6; const head = (mode === 'down' ? 0 : -span / 2) + span * k; const len = Math.min(span, (mode === 'ring' ? 3.2 : arc * .9 + .3) * p.trail * (charged ? 1.25 : 1));
      ribs.forEach((r, li) => { const rr = rad * (1 - li * .12); const yy = (mode === 'down' ? .2 : .95) + li * .1; for (let i = 0; i <= r.N; i++) { const u = i / r.N; const ph = mode === 'down' ? head - len * u : dir * (head - len * u); const inner = rr * (1 - p.w * (.5 + .5 * (1 - u)) * .55); pt(ph, inner, yy, v); pt(ph, rr, yy, w); r.set(i, 0, v); r.set(i, 1, w); } r.done(); r.mat.uniforms.uA.value = vis * (1 - li * .25); }); }
    // 体の残像(速いほど多く、短く)
    ghostT -= dt; if (p.ghosts > 0 && t > wind * .6 && t < hitT + .12 && ghostT <= 0) { ghostT = ghostGap; ghost(W, h, p); }
    if (f.t + dt >= f.T) ribs.forEach(r => r.dispose()); } });
  // 構えの瞬間: 重い武器は力をためる光と足もとの砂ぼこり、軽い武器は鋭い光
  if (p.kind === 'heavy' || p.kind === 'guard' || charged) { const c = new THREE.Color(p.edge); for (let i = 0; i < (charged ? 14 : 8); i++) { const an = Math.random() * 6.28; W.fx.p.emit({ x: h.x + Math.cos(an) * .9, y: .1, z: h.z + Math.sin(an) * .6, vx: Math.cos(an) * 1.6, vy: .6 + Math.random(), vz: Math.sin(an) * 1.2, c: new THREE.Color(0x9a8a72), s: .35, s1: .1, life: .5, drag: 2 }); } if (charged) W.fx.p.emit({ x: h.x, y: 1, z: h.z, c, s: 2.2, s1: .2, life: .25 }); }
  if (mode === 'cast') castFlash(W, h, p, a);
}

// 体の残像: その瞬間の絵を武器の色で薄く残し、すぐ消す
const ghostPool: THREE.Mesh[] = [];
function ghost(W: World, h: Hero, p: SwingProf) { const src = h.a.mesh; let m = ghostPool.pop(); const mat = (h.a.mat as THREE.ShaderMaterial).clone(); mat.uniforms.uFlash.value = .65; (mat.uniforms.uFlashCol.value as THREE.Color).setHex(p.edge); mat.uniforms.map.value = (h.a.mat as THREE.ShaderMaterial).uniforms.map.value; (mat.uniforms.uRect.value as THREE.Vector4).copy((h.a.mat as THREE.ShaderMaterial).uniforms.uRect.value); mat.depthWrite = false; mat.blending = p.kind === 'ink' ? THREE.NormalBlending : THREE.AdditiveBlending;
  if (!m) m = new THREE.Mesh(src.geometry.clone(), mat); else { (m.material as THREE.Material).dispose(); m.geometry.dispose(); m.geometry = src.geometry.clone(); m.material = mat; }
  m.position.copy(src.position); m.quaternion.copy(src.quaternion); m.scale.copy(src.scale); m.renderOrder = 2; W.R.scene.add(m); const mm = m;
  W.fx.add({ t: 0, T: .2 + .05 * p.weight, objs: [], up: (f) => { mat.uniforms.uOpacity.value = .45 * (1 - f.t / f.T); if (f.t + .017 >= f.T) { mm.parent?.remove(mm); if (ghostPool.length < 16) ghostPool.push(mm); else { mm.geometry.dispose(); mat.dispose(); } } } }); }

// 弓・機巧・投擲・魔法の発射: 弦のふるえ、銃口の閃光、回転の風、魔法陣
function castFlash(W: World, h: Hero, p: SwingProf, a: number) { const x = h.x + Math.cos(a) * .7, z = h.z + Math.sin(a) * .7; const c = new THREE.Color(p.edge);
  if (h.w.id === 'bow') { W.fx.impact(x, 1, z, Math.cos(a), Math.sin(a), p.edge, false); for (let i = 0; i < 8; i++) W.fx.p.emit({ x, y: 1, z, vx: Math.cos(a) * (6 + i), vz: Math.sin(a) * (6 + i), c: new THREE.Color(0xffffff), s: .12, s1: .02, life: .12, drag: 0 }); }
  else if (h.w.id === 'gadget') { W.fx.p.emit({ x, y: 1, z, c: new THREE.Color(0xfff0a0), s: 1.6, s1: .1, life: .09 }); for (let i = 0; i < 10; i++) { const an = a + (Math.random() - .5) * .8; W.fx.p.emit({ x, y: 1, z, vx: Math.cos(an) * 9, vy: Math.random() * 2, vz: Math.sin(an) * 9, c: new THREE.Color(0xffb040), s: .14, life: .2, drag: 3 }); } W.fx.p.emit({ x: h.x, y: 1.2, z: h.z, vy: 1.5, c: new THREE.Color(0x8a8a8a), s: .6, s1: 1.2, life: .6, drag: 1 }); }
  else { for (let i = 0; i < 12; i++) { const an = i / 12 * 6.28; W.fx.p.emit({ x: h.x + Math.cos(an) * .8, y: .08, z: h.z + Math.sin(an) * .8, vy: .8, c, s: .22, life: .45 }); } W.fx.shock(h.x, h.z, 1.1, p.edge); } }

// 命中: 武器ごとの手応え(切り裂く光・地面の亀裂・貫く筋・魔法の輪・墨の飛沫・鞭の破裂・拳の風圧)
export function swingImpact(W: World, h: Hero, ex: number, ey: number, ez: number, kx: number, kz: number, crit: boolean, charged: boolean) {
  const p = profOf(h.w.id); const fx = W.fx; const c = new THREE.Color(p.edge), cw = new THREE.Color(p.core); const a = Math.atan2(kz, kx);
  const streak = (n: number, spd: number, col: THREE.Color, s = .14, spread = .6) => { for (let i = 0; i < n; i++) { const an = a + (Math.random() - .5) * spread; fx.p.emit({ x: ex, y: ey, z: ez, vx: Math.cos(an) * spd * (.6 + Math.random() * .6), vy: (Math.random() - .3) * 2.5, vz: Math.sin(an) * spd * (.6 + Math.random() * .6), c: col, s, s1: .02, life: .18 + Math.random() * .1, drag: 5 }); } };
  switch (p.impact) {
    case 'cut': { // 敵を横切る細い閃光の十字と、刃の欠片のような粒
      fx.slash(ex, ey, ez, a + Math.PI / 2, .25, 1.2, p.edge, .45); streak(8, 9, cw); if (p.spark === 'shard') for (let i = 0; i < 6; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: (Math.random() - .5) * 5, vy: 2 + Math.random() * 2, vz: (Math.random() - .5) * 5, c, s: .25, s1: .05, life: .5, g: 6 }); if (p.spark === 'star') fx.p.emit({ x: ex, y: ey, z: ez, c: cw, s: 1.6, s1: .1, life: .14 }); break; }
    case 'crush': { // 地面に亀裂と土の塊、低い衝撃の輪
      crack(W, ex, ez, 1.2 + (charged ? .8 : 0), 0x2a2018); fx.shock(ex, ez, 1.6 + (charged ? 1 : 0), 0xc8a070); for (let i = 0; i < 14; i++) fx.p.emit({ x: ex + (Math.random() - .5), y: .2, z: ez + (Math.random() - .5), vx: (Math.random() - .5) * 5, vy: 3 + Math.random() * 4, vz: (Math.random() - .5) * 5, c: new THREE.Color(p.spark === 'chip' ? 0x7a5a3a : 0x8a7a62), s: .3, s1: .12, life: .7, g: 12 }); W.R.shake = Math.max(W.R.shake, p.shake * (crit ? 1.4 : 1)); break; }
    case 'thrust': { // 敵の向こうへ抜ける一直線の筋
      for (let i = 0; i < 14; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: Math.cos(a) * (10 + i), vy: 0, vz: Math.sin(a) * (10 + i), c: i % 3 ? c : cw, s: .16, s1: .01, life: .14, drag: 0 }); if (h.w.id === 'gunlance') { fx.p.emit({ x: ex, y: ey, z: ez, c: new THREE.Color(0xffa040), s: 1.8, s1: .2, life: .18 }); W.R.shake = Math.max(W.R.shake, .16); } break; }
    case 'arcane': { // 当たった所に小さな魔法陣と、昇る光
      fx.shock(ex, ez, .9, p.edge); for (let i = 0; i < 10; i++) fx.p.emit({ x: ex + (Math.random() - .5) * .6, y: ey - .4, z: ez + (Math.random() - .5) * .6, vy: 2 + Math.random() * 2, c: i % 2 ? c : cw, s: .2, life: .6, drag: 1 }); break; }
    case 'ink': { W.hazardInk(ex, ez, .5 + (charged ? .4 : 0)); for (let i = 0; i < 12; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: (Math.random() - .5) * 6, vy: Math.random() * 3, vz: (Math.random() - .5) * 6, c: new THREE.Color(i % 4 ? 0x0c0c18 : 0x4a6aff), s: .22, life: .5, g: 8 }); break; }
    case 'snap': { fx.p.emit({ x: ex, y: ey, z: ez, c: cw, s: 1.2, s1: .05, life: .08 }); streak(10, 11, c, .1, 2.6); break; }
    case 'punch': { fx.shock(ex, ez, .9, p.edge); fx.p.emit({ x: ex, y: ey, z: ez, c: cw, s: 1.4, s1: .3, life: .12 }); streak(8, 12, c, .18, .9); break; }
    case 'bash': { fx.shock(ex, ez, 1.1, p.edge); streak(6, 7, c, .2, 1.4); if (p.weight > 1.5) W.R.shake = Math.max(W.R.shake, p.shake); break; }
    case 'shot': { streak(6, 7, c, .12, 1.2); break; }
  }
  if (p.spark === 'petal') for (let i = 0; i < 6; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: (Math.random() - .5) * 4, vy: 1 + Math.random(), vz: (Math.random() - .5) * 4, c: new THREE.Color(Math.random() < .5 ? 0xffb8d8 : 0xffffff), s: .18, life: 1, drag: 1.4, g: 1.5 });
  if (p.spark === 'note') for (let i = 0; i < 3; i++) fx.p.emit({ x: ex + (Math.random() - .5), y: ey, z: ez, vy: 1.6, c: new THREE.Color(0xffe08a), s: .3, life: .9, drag: .5 });
  if (p.spark === 'ember') for (let i = 0; i < 6; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 2, vz: (Math.random() - .5) * 3, c: new THREE.Color(0xff8a3a), s: .14, life: .6, g: 3 });
  if (p.spark === 'gear') for (let i = 0; i < 4; i++) fx.p.emit({ x: ex, y: ey, z: ez, vx: (Math.random() - .5) * 5, vy: 2 + Math.random() * 2, vz: (Math.random() - .5) * 5, c: new THREE.Color(0xc8b070), s: .2, life: .6, g: 9 });
  fx.hitstop = Math.max(fx.hitstop, p.stop * (crit ? 1.6 : 1) * (charged ? 1.3 : 1));
}

// 地面の亀裂(放射状のひび。しばらく残って薄れる)
let crackT: THREE.Texture | null = null;
export function crack(W: World, x: number, z: number, r: number, col = 0x1a140e) { if (!crackT) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; g.strokeStyle = '#fff'; g.lineCap = 'round';
    for (let k = 0; k < 9; k++) { let px = 64, py = 64, an = k / 9 * 6.28 + Math.random() * .4; g.lineWidth = 3.2; g.beginPath(); g.moveTo(px, py); for (let s = 0; s < 6; s++) { an += (Math.random() - .5) * .7; px += Math.cos(an) * 9; py += Math.sin(an) * 9; g.lineTo(px, py); g.lineWidth *= .8; } g.stroke(); }
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 20); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); crackT = new THREE.CanvasTexture(c); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: crackT, color: col, transparent: true, depthWrite: false, opacity: .85 })); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.random() * 6; m.position.set(x, .025, z); m.renderOrder = 1; W.R.scene.add(m);
  W.fx.add({ t: 0, T: 2.2, objs: [m], up: (f) => { (m.material as THREE.MeshBasicMaterial).opacity = .85 * Math.min(1, (f.T - f.t) / .8); } }); }

// 敵や技の「振り」の帯: 中心・向き・広がり・半径を指定して、dur 秒で振り抜く(敵の近接・薙ぎ払い・回転技など)
export function arcRibbon(W: World, cx: number, cz: number, ang: number, arc: number, r: number, col: number, dur = .22, w = .6, y = .9, rev = false) {
  const p: SwingProf = Object.assign({}, SWING.sword, { core: 0xffffff, edge: col, w, glow: 1.1 }); const rib = new Ribbon(W.R.scene, p, 0); const span = Math.min(Math.PI * 2.1, arc + .4); const len = span * .8;
  const v = new THREE.Vector3(), q = new THREE.Vector3(); const sgn = rev ? -1 : 1;
  W.fx.add({ t: 0, T: dur + .25, objs: [], up: (f) => { const k = Math.min(1, f.t / dur); const e = 1 - Math.pow(1 - k, 3); const head = -span / 2 + span * e;
    for (let i = 0; i <= rib.N; i++) { const u = i / rib.N; const ph = sgn * (head - len * u) + ang; const ri = r * (1 - w * (.5 + .5 * (1 - u)) * .5); v.set(cx + Math.cos(ph) * ri, y, cz + Math.sin(ph) * ri); q.set(cx + Math.cos(ph) * r, y + .05, cz + Math.sin(ph) * r); rib.set(i, 0, v); rib.set(i, 1, q); }
    rib.done(); rib.mat.uniforms.uT.value = f.t; rib.mat.uniforms.uA.value = f.t < dur ? 1 : Math.max(0, 1 - (f.t - dur) / .25); if (f.t + .02 >= f.T) rib.dispose(); } }); }
// 一直線の帯(突進・光線・弾の通り道)
export function lineRibbon(W: World, x: number, z: number, ang: number, L: number, col: number, dur = .18, w = .5, y = .9) {
  const p: SwingProf = Object.assign({}, SWING.spear, { core: 0xffffff, edge: col, w }); const rib = new Ribbon(W.R.scene, p, 0); const fw = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)), sd = new THREE.Vector3(-Math.sin(ang), 0, Math.cos(ang)); const v = new THREE.Vector3(), q = new THREE.Vector3();
  W.fx.add({ t: 0, T: dur + .3, objs: [], up: (f) => { const k = Math.min(1, f.t / dur); const head = L * (1 - Math.pow(1 - k, 3)); const back = Math.max(0, head - L * .7);
    for (let i = 0; i <= rib.N; i++) { const u = i / rib.N; const d = back + (head - back) * (1 - u); const wd = w * (.3 + .7 * (1 - u)); v.set(x, y, z).addScaledVector(fw, d).addScaledVector(sd, -wd / 2); q.set(x, y + .04, z).addScaledVector(fw, d).addScaledVector(sd, wd / 2); rib.set(i, 0, v); rib.set(i, 1, q); }
    rib.done(); rib.mat.uniforms.uT.value = f.t; rib.mat.uniforms.uA.value = f.t < dur ? 1 : Math.max(0, 1 - (f.t - dur) / .3); if (f.t + .02 >= f.T) rib.dispose(); } }); }
