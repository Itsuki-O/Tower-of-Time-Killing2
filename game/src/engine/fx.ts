import * as THREE from 'three';
import { VS, MIST_FS, MISTCOL_FS, SLASH_FS, SHOCK_FS, INK_FS } from './shaders';
import { Renderer } from './renderer';
// 粒子(加算合成の光の粒): 1つのPointsでまとめて描く
const MAXP = 2000;
class Particles {
  geo = new THREE.BufferGeometry(); pts: THREE.Points; n = 0;
  P = new Float32Array(MAXP * 3); V = new Float32Array(MAXP * 3); C = new Float32Array(MAXP * 3); S = new Float32Array(MAXP); A = new Float32Array(MAXP); L = new Float32Array(MAXP); LT = new Float32Array(MAXP); G = new Float32Array(MAXP); DR = new Float32Array(MAXP); S1 = new Float32Array(MAXP);
  constructor(scene: THREE.Scene) {
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); this.geo.setAttribute('color', new THREE.BufferAttribute(this.C, 3)); this.geo.setAttribute('size', new THREE.BufferAttribute(this.S, 1)); this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.A, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: `attribute float size;attribute float alpha;varying vec3 vC;varying float vA;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*(300.0/-mv.z);gl_Position=projectionMatrix*mv;}`, fragmentShader: `varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;float a=smoothstep(1.0,0.0,r);a=a*a;gl_FragColor=vec4(vC*(1.0+smoothstep(0.4,0.0,r)),a*vA);}`, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.pts = new THREE.Points(this.geo, m); this.pts.frustumCulled = false; this.pts.renderOrder = 10; scene.add(this.pts);
  }
  emit(o: { x: number; y: number; z: number; vx?: number; vy?: number; vz?: number; c: THREE.Color; s?: number; s1?: number; life?: number; g?: number; drag?: number }) {
    if (this.n >= MAXP) return; const i = this.n++; this.P.set([o.x, o.y, o.z], i * 3); this.V.set([o.vx || 0, o.vy || 0, o.vz || 0], i * 3); this.C.set([o.c.r, o.c.g, o.c.b], i * 3);
    this.S[i] = o.s ?? .4; this.S1[i] = o.s1 ?? 0; this.L[i] = this.LT[i] = o.life ?? .6; this.G[i] = o.g ?? 0; this.DR[i] = o.drag ?? 1.5; this.A[i] = 1;
  }
  update(dt: number) {
    for (let i = 0; i < this.n; i++) {
      this.L[i] -= dt; if (this.L[i] <= 0) { const j = --this.n; for (const [arr, k] of [[this.P, 3], [this.V, 3], [this.C, 3]] as [Float32Array, number][]) for (let q = 0; q < k; q++) arr[i * k + q] = arr[j * k + q]; for (const arr of [this.S, this.A, this.L, this.LT, this.G, this.DR, this.S1]) arr[i] = arr[j]; i--; continue; }
      const d = Math.exp(-this.DR[i] * dt); this.V[i * 3] *= d; this.V[i * 3 + 2] *= d; this.V[i * 3 + 1] = this.V[i * 3 + 1] * d - this.G[i] * dt;
      this.P[i * 3] += this.V[i * 3] * dt; this.P[i * 3 + 1] += this.V[i * 3 + 1] * dt; this.P[i * 3 + 2] += this.V[i * 3 + 2] * dt;
      const t = this.L[i] / this.LT[i]; this.A[i] = Math.min(1, t * 2.2); if (this.S1[i]) this.S[i] += (this.S1[i] - this.S[i]) * Math.min(1, dt * 4);
    }
    this.geo.setDrawRange(0, this.n); for (const k of ['position', 'color', 'size', 'alpha']) (this.geo.attributes[k] as THREE.BufferAttribute).needsUpdate = true;
  }
}
interface Fx { t: number; T: number; up: (f: Fx, dt: number) => void; objs: THREE.Object3D[]; }
export class FX {
  p: Particles; list: Fx[] = []; time = 0; hitstop = 0; R: Renderer; flashEl: HTMLDivElement;
  constructor(R: Renderer) { this.R = R; this.p = new Particles(R.scene); this.flashEl = document.createElement('div'); this.flashEl.className = 'flash'; document.body.appendChild(this.flashEl); }
  private plane(fs: string, uni: any, add = true) { const m = new THREE.ShaderMaterial({ uniforms: Object.assign({ uT: { value: 0 }, uP: { value: 0 } }, uni), vertexShader: VS, fragmentShader: fs, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }); const me = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); me.renderOrder = 6; this.R.scene.add(me); return me; }
  add(f: Fx) { this.list.push(f); return f; }
  // 紫のモヤから出てくる(敵の出現)
  mist(x: number, z: number, r: number) {
    const a = this.plane(MIST_FS, {}, false); a.rotation.x = -Math.PI / 2; a.position.set(x, .06, z); a.scale.setScalar(r * 3.2);
    const b = this.plane(MISTCOL_FS, {}, true); b.position.set(x, r * 1.4, z + .1); b.scale.set(r * 2.6, r * 3.2, 1);
    const c = new THREE.Color(.75, .4, 1);
    this.add({ t: 0, T: 1.4, objs: [a, b], up: (f, dt) => { const p = f.t / f.T; for (const o of f.objs) { const m = (o as THREE.Mesh).material as THREE.ShaderMaterial; m.uniforms.uP.value = p; m.uniforms.uT.value = this.time; } b.quaternion.copy(this.R.cam.quaternion); if (Math.random() < .7) { const an = Math.random() * 6.28, rr = Math.random() * r; this.p.emit({ x: x + Math.cos(an) * rr, y: .1, z: z + Math.sin(an) * rr, vy: 1.2 + Math.random() * 1.6, c, s: .35, s1: .05, life: .9, drag: .5 }); } } });
  }
  // 斬撃
  slash(x: number, y: number, z: number, ang: number, arc: number, r: number, col: number, w = 1) {
    const geo = new THREE.RingGeometry(r * .35, r, 40, 1); const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uP: { value: 0 }, uCol: { value: new THREE.Color(col) }, uA0: { value: -ang - arc / 2 }, uAL: { value: arc }, uR0: { value: r * .35 }, uR1: { value: r }, uW: { value: w } }, vertexShader: VS, fragmentShader: SLASH_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const me = new THREE.Mesh(geo, m); me.rotation.x = -Math.PI / 2; me.position.set(x, y, z); me.renderOrder = 7; this.R.scene.add(me);
    this.add({ t: 0, T: .2, objs: [me], up: (f) => { m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } });
  }
  // 墨の筆跡(普通の合成で暗く残る)
  ink(x: number, y: number, z: number, ang: number, arc: number, r: number, col = 0x0c0c16) {
    const geo = new THREE.RingGeometry(r * .3, r, 48, 1); const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uP: { value: 0 }, uCol: { value: new THREE.Color(col) }, uA0: { value: -ang - arc / 2 }, uAL: { value: arc }, uR0: { value: r * .3 }, uR1: { value: r }, uW: { value: 1 } }, vertexShader: VS, fragmentShader: INK_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const me = new THREE.Mesh(geo, m); me.rotation.x = -Math.PI / 2; me.position.set(x, y, z); me.renderOrder = 7; this.R.scene.add(me);
    this.add({ t: 0, T: .75, objs: [me], up: (f) => { m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } }); }
  shock(x: number, z: number, r: number, col: number) { const me = this.plane(SHOCK_FS, { uCol: { value: new THREE.Color(col) } }); me.rotation.x = -Math.PI / 2; me.position.set(x, .07, z); me.scale.setScalar(r * 2.4); this.add({ t: 0, T: .45, objs: [me], up: (f) => { const m = me.material as THREE.ShaderMaterial; m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } }); }
  sparks(x: number, y: number, z: number, col: number, n = 10, spd = 6) { const c = new THREE.Color(col); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, e = Math.random() * 1.2; this.p.emit({ x, y, z, vx: Math.cos(a) * spd * Math.random(), vy: Math.sin(e) * spd * .8, vz: Math.sin(a) * spd * Math.random(), c: c.clone().lerp(new THREE.Color(1, 1, 1), Math.random() * .6), s: .22 + Math.random() * .2, life: .25 + Math.random() * .3, g: 9, drag: 3 }); } }
  // 撃破: 白く光る→溶けて消える(縁が光る)→魂の光が昇る→欠片とコイン
  kill(x: number, y: number, z: number, col: number, big = false) {
    const c = new THREE.Color(col), w = new THREE.Color(1, 1, 1), gold = new THREE.Color(1, .82, .35);
    this.shock(x, z, big ? 3.5 : 1.6, col); this.sparks(x, y + .6, z, col, big ? 40 : 18, big ? 9 : 6);
    for (let i = 0; i < (big ? 30 : 12); i++) this.p.emit({ x: x + (Math.random() - .5) * .6, y: y + .4 + Math.random() * .8, z: z + (Math.random() - .5) * .6, vx: (Math.random() - .5) * .8, vy: 1.5 + Math.random() * 2.5, vz: (Math.random() - .5) * .8, c: c.clone().lerp(w, .4), s: .45, s1: .05, life: 1 + Math.random() * .6, drag: .8 });
    for (let i = 0; i < (big ? 16 : 5); i++) { const a = Math.random() * 6.28; this.p.emit({ x, y: y + .5, z, vx: Math.cos(a) * 3, vy: 4 + Math.random() * 3, vz: Math.sin(a) * 3, c: gold, s: .3, life: .9, g: 14, drag: 1 }); }
    if (big) { this.flash(.5); this.R.shake = .6; this.hitstop = .18; } else { this.R.shake = Math.max(this.R.shake, .12); this.hitstop = Math.max(this.hitstop, .05); }
  }
  // 強化・取得などの光の柱
  pillar(x: number, z: number, col: number) { const c = new THREE.Color(col); for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, r = Math.random() * .7; this.p.emit({ x: x + Math.cos(a) * r, y: .1, z: z + Math.sin(a) * r, vy: 3 + Math.random() * 5, c, s: .35, s1: .05, life: 1.1, drag: .3 }); } this.shock(x, z, 2.2, col); }
  flash(a = .6) { this.flashEl.animate([{ opacity: a }, { opacity: 0 }], { duration: 260, easing: 'ease-out' }); }
  dmgText(x: number, y: number, z: number, t: string) { const s = this.R.toScreen(new THREE.Vector3(x, y, z)); if (!s.vis) return; const el = document.createElement('div'); el.className = 'dmg st'; el.textContent = t; el.style.left = s.x + 'px'; el.style.top = s.y + 'px'; document.body.appendChild(el); setTimeout(() => el.remove(), 900); }
  // 光線: 長い帯が一瞬太く光って消える
  beam(x: number, z: number, ang: number, L: number, w: number, col: number) { const c = new THREE.Color(col); const mk = (ww: number, cc: THREE.Color, op: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(L, ww), new THREE.MeshBasicMaterial({ color: cc, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.geometry.translate(L / 2, 0, 0); m.rotation.set(-Math.PI / 2, 0, -ang); m.position.set(x, .9, z); m.renderOrder = 7; this.R.scene.add(m); return m; };
    const a = mk(w, c, .9), b = mk(w * .35, new THREE.Color(1, 1, 1), 1); for (let i = 0; i < 30; i++) { const k = Math.random() * L; this.p.emit({ x: x + Math.cos(ang) * k, y: .9, z: z + Math.sin(ang) * k, vx: (Math.random() - .5) * 2, vy: Math.random() * 2, vz: (Math.random() - .5) * 2, c, s: .35, life: .5 }); }
    this.add({ t: 0, T: .45, objs: [], up: (f) => { const k = f.t / f.T; for (const m of [a, b]) { m.scale.y = 1 + k * .4 - (k > .6 ? (k - .6) * 2.4 : 0); (m.material as THREE.MeshBasicMaterial).opacity = (m === a ? .9 : 1) * (1 - k); } if (f.t + .02 >= f.T) for (const m of [a, b]) { m.parent?.remove(m); m.geometry.dispose(); } } }); }
  // 地面から突き上げる一撃(連鎖・輪の攻撃)
  pillarHit(x: number, z: number, r: number, col: number) { this.shock(x, z, r, col); const c = new THREE.Color(col); for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28; this.p.emit({ x: x + Math.cos(a) * r * .5, y: .1, z: z + Math.sin(a) * r * .5, vy: 5 + Math.random() * 4, c, s: .3 + Math.random() * .2, life: .45, drag: .5 }); } }
  dmg(x: number, y: number, z: number, v: number, kind = '') { const s = this.R.toScreen(new THREE.Vector3(x, y, z)); if (!s.vis) return; const el = document.createElement('div'); el.className = 'dmg ' + kind; el.textContent = String(Math.round(v)); el.style.left = (s.x + (Math.random() - .5) * 24) + 'px'; el.style.top = s.y + 'px'; document.body.appendChild(el); setTimeout(() => el.remove(), 820); }
  update(dt: number) { this.time += dt; this.p.update(dt); for (let i = this.list.length - 1; i >= 0; i--) { const f = this.list[i]; f.t += dt; f.up(f, dt); if (f.t >= f.T) { for (const o of f.objs) { o.parent?.remove(o); const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose(); } this.list.splice(i, 1); } } }
}
