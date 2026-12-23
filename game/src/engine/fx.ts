import * as THREE from 'three';
import { VS, MIST_FS, MISTCOL_FS, SLASH_FS, SHOCK_FS, INK_FS } from './shaders';
import { Renderer } from './renderer';
import { spriteLightTick } from './sprite';
import { erupt, famOfCol, rockSpears, ice as iceForm, puffT } from './forms';
// 粒子(加算合成の光の粒): 1つのPointsでまとめて描く
const MAXP = 2000;
class Particles {
  geo = new THREE.BufferGeometry(); pts: THREE.Points; n = 0;
  P = new Float32Array(MAXP * 3); V = new Float32Array(MAXP * 3); C = new Float32Array(MAXP * 3); S = new Float32Array(MAXP); A = new Float32Array(MAXP); L = new Float32Array(MAXP); LT = new Float32Array(MAXP); G = new Float32Array(MAXP); DR = new Float32Array(MAXP); S1 = new Float32Array(MAXP);
  uK = { value: 300 };
  constructor(scene: THREE.Scene) {
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); this.geo.setAttribute('color', new THREE.BufferAttribute(this.C, 3)); this.geo.setAttribute('size', new THREE.BufferAttribute(this.S, 1)); this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.A, 1));
    const m = new THREE.ShaderMaterial({ uniforms: { uK: this.uK }, vertexShader: `uniform float uK;attribute float size;attribute float alpha;varying vec3 vC;varying float vA;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*(uK/-mv.z);gl_Position=projectionMatrix*mv;}`, fragmentShader: `varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;float a=smoothstep(1.0,0.0,r);a=a*a;gl_FragColor=vec4(vC*(1.0+smoothstep(0.4,0.0,r)),a*vA);}`, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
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
// 煙・砂ぼこり・霧: 普通の合成のふわっとした塊。全部まとめて1回で描く
const MAXS = 420;
class Smoke { n = 0; P = new Float32Array(MAXS * 3); C = new Float32Array(MAXS * 3); D = new Float32Array(MAXS * 3); o: { vx: number; vy: number; vz: number; t: number; T: number; s: number; r: number; w: number }[] = []; geo = new THREE.BufferGeometry(); uK = { value: 1000 };
  constructor(scene: THREE.Scene, tex: () => THREE.Texture) { this.geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); this.geo.setAttribute('color', new THREE.BufferAttribute(this.C, 3)); this.geo.setAttribute('dat', new THREE.BufferAttribute(this.D, 3));
    const m = new THREE.ShaderMaterial({ uniforms: { map: { value: tex() }, uK: this.uK }, transparent: true, depthWrite: false, vertexColors: true, vertexShader: 'uniform float uK;attribute vec3 dat;varying vec3 vC;varying float vA;varying vec2 vR;void main(){vC=color;vA=dat.y;vR=vec2(cos(dat.z),sin(dat.z));vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=min(dat.x*uK/-mv.z,480.0);gl_Position=projectionMatrix*mv;}', fragmentShader: 'uniform sampler2D map;varying vec3 vC;varying float vA;varying vec2 vR;void main(){vec2 p=gl_PointCoord-0.5;p=vec2(p.x*vR.x-p.y*vR.y,p.x*vR.y+p.y*vR.x)+0.5;if(p.x<0.0||p.y<0.0||p.x>1.0||p.y>1.0)discard;float m=texture2D(map,p).a;float th=.1+(1.0-min(1.0,vA*1.1))*.5;if(m<th)discard;float b=clamp((m-th)*1.4+(1.0-gl_PointCoord.y)*.7-.1,0.0,1.0);b=floor(b*4.0)/3.0;gl_FragColor=vec4(vC*(0.62+0.5*b),(m-th<.1?.25:.5)*min(1.0,vA*2.0));}' });
    const pts = new THREE.Points(this.geo, m); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts); this.geo.setDrawRange(0, 0); }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, T: number, c: THREE.Color, delay = 0) { if (this.n >= MAXS) return; const i = this.n++; this.P.set([x, y, z], i * 3); this.C.set([c.r, c.g, c.b], i * 3); this.o[i] = { vx, vy, vz, t: -delay, T, s: size, r: Math.random() * 6.28, w: (Math.random() - .5) * 2 }; }
  update(dt: number) { for (let i = 0; i < this.n; i++) { const q = this.o[i]; q.t += dt; const k = Math.max(0, q.t) / q.T; if (k >= 1) { const j = --this.n; if (j !== i) { this.o[i] = this.o[j]; for (let c = 0; c < 3; c++) { this.P[i * 3 + c] = this.P[j * 3 + c]; this.C[i * 3 + c] = this.C[j * 3 + c]; } i--; } continue; } this.P[i * 3] += q.vx * dt * (1 - k); this.P[i * 3 + 1] += q.vy * dt; this.P[i * 3 + 2] += q.vz * dt * (1 - k); q.r += q.w * dt; this.D[i * 3] = q.s * (.6 + k * 1.6); this.D[i * 3 + 1] = Math.min(1, k * 6) * (1 - k) * .9; this.D[i * 3 + 2] = q.r; } this.geo.setDrawRange(0, this.n); if (this.n) for (const a of ['position', 'color', 'dat']) (this.geo.attributes[a] as THREE.BufferAttribute).needsUpdate = true; } }
interface Fx { later?: boolean; t: number; T: number; up: (f: Fx, dt: number) => void; objs: THREE.Object3D[]; }
export class FX {
  sm: Smoke; p: Particles; list: Fx[] = []; time = 0; hitstop = 0; R: Renderer; flashEl: HTMLDivElement;
  constructor(R: Renderer) { this.R = R; this.p = new Particles(R.scene); this.sm = new Smoke(R.scene, puffT); this.flashEl = document.createElement('div'); this.flashEl.className = 'flash'; document.body.appendChild(this.flashEl); }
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
  muteSlash = false;
  slash(x: number, y: number, z: number, ang: number, arc: number, r: number, col: number, w = 1) { if (this.muteSlash) return;
    const geo = new THREE.RingGeometry(r * .35, r, 40, 1); const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uP: { value: 0 }, uCol: { value: new THREE.Color(col) }, uA0: { value: -ang - arc / 2 }, uAL: { value: arc }, uR0: { value: r * .35 }, uR1: { value: r }, uW: { value: w } }, vertexShader: VS, fragmentShader: SLASH_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const me = new THREE.Mesh(geo, m); me.rotation.x = -Math.PI / 2; me.position.set(x, y, z); me.renderOrder = 7; this.R.scene.add(me);
    this.add({ t: 0, T: .2, objs: [me], up: (f) => { m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } });
  }
  // 墨の筆跡(普通の合成で暗く残る)
  ink(x: number, y: number, z: number, ang: number, arc: number, r: number, col = 0x0c0c16) { if (this.muteSlash) return;
    const geo = new THREE.RingGeometry(r * .3, r, 48, 1); const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uP: { value: 0 }, uCol: { value: new THREE.Color(col) }, uA0: { value: -ang - arc / 2 }, uAL: { value: arc }, uR0: { value: r * .3 }, uR1: { value: r }, uW: { value: 1 } }, vertexShader: VS, fragmentShader: INK_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const me = new THREE.Mesh(geo, m); me.rotation.x = -Math.PI / 2; me.position.set(x, y, z); me.renderOrder = 7; this.R.scene.add(me);
    this.add({ t: 0, T: .75, objs: [me], up: (f) => { m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } }); }
  shock(x: number, z: number, r: number, col: number) { const me = this.plane(SHOCK_FS, { uCol: { value: new THREE.Color(col) } }); me.rotation.x = -Math.PI / 2; me.position.set(x, .07, z); me.scale.setScalar(r * 2.4); this.add({ t: 0, T: .45, objs: [me], up: (f) => { const m = me.material as THREE.ShaderMaterial; m.uniforms.uP.value = f.t / f.T; m.uniforms.uT.value = this.time; } }); }
  // 当たりの手応え: 打たれた方向へ飛ぶ光の筋・小さな衝撃の輪・会心は金の星形と大きな輪
  private ringT: THREE.Texture | null = null; private starT: THREE.Texture | null = null;
  private tex(kind: 'ring' | 'star') { if (kind === 'ring' && this.ringT) return this.ringT; if (kind === 'star' && this.starT) return this.starT; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; g.translate(64, 64);
    if (kind === 'ring') { const gr = g.createRadialGradient(0, 0, 30, 0, 0, 62); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.75, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 62, 0, 7); g.fill(); }
    else { g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; for (let k = 0; k < 2; k++) { g.save(); g.rotate(k * Math.PI / 4); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r = i % 2 ? 7 : 58 - k * 18; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); } }
    const t = new THREE.CanvasTexture(c); if (kind === 'ring') this.ringT = t; else this.starT = t; return t; }
  impact(x: number, y: number, z: number, kx: number, kz: number, col: number, crit = false) { const c = new THREE.Color(col);
    for (let i = 0; i < (crit ? 10 : 6); i++) { const sp = 7 + Math.random() * 7; const a = Math.atan2(kz, kx) + (Math.random() - .5) * .9; this.p.emit({ x, y, z, vx: Math.cos(a) * sp, vy: (Math.random() - .2) * 3, vz: Math.sin(a) * sp, c: c.clone().lerp(new THREE.Color(1, 1, 1), .5), s: .16, s1: .02, life: .16 + Math.random() * .1, drag: 6 }); }
    const mk = (kind: 'ring' | 'star', size: number, T: number, colr: THREE.Color) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex(kind), color: colr, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); sp.position.set(x, y, z); sp.renderOrder = 9; sp.material.rotation = Math.random() * 6; this.R.scene.add(sp);
      this.add({ t: 0, T, objs: [sp], up: (f) => { const k = f.t / f.T; sp.scale.setScalar(size * (kind === 'ring' ? .3 + k * 1.1 : 1 - k * .5)); sp.material.opacity = (1 - k) * (kind === 'ring' ? .9 : 1); } }); };
    if (crit) { mk('ring', 1.7, .2, c.clone().lerp(new THREE.Color(1, 1, 1), .3).multiplyScalar(.6)); mk('star', 1.7, .2, new THREE.Color(0xffe08a)); this.R.shake = Math.max(this.R.shake, .16); } }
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
  private hurtEl: HTMLDivElement | null = null;
  hurtFlash(k = .5) { if (!this.hurtEl) { const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,rgba(255,0,0,0) 45%,rgba(200,10,20,.85) 100%);opacity:0'; document.body.appendChild(e); this.hurtEl = e; } this.hurtEl.animate([{ opacity: .25 + k * .55 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); }
  flash(a = .6) { this.flashEl.animate([{ opacity: a }, { opacity: 0 }], { duration: 260, easing: 'ease-out' }); }
  dmgText(x: number, y: number, z: number, t: string) { const s = this.R.toScreen(new THREE.Vector3(x, y, z)); if (!s.vis) return; this.pop('dmg st', t, s.x, s.y, 900); }
  // 光線: 長い帯が一瞬太く光って消える
  beam(x: number, z: number, ang: number, L: number, w: number, col: number) { const c = new THREE.Color(col); const mk = (ww: number, cc: THREE.Color, op: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(L, ww), new THREE.MeshBasicMaterial({ color: cc, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.geometry.translate(L / 2, 0, 0); m.rotation.set(-Math.PI / 2, 0, -ang); m.position.set(x, .9, z); m.renderOrder = 7; this.R.scene.add(m); return m; };
    const a = mk(w, c, .9), b = mk(w * .35, new THREE.Color(1, 1, 1), 1); for (let i = 0; i < 30; i++) { const k = Math.random() * L; this.p.emit({ x: x + Math.cos(ang) * k, y: .9, z: z + Math.sin(ang) * k, vx: (Math.random() - .5) * 2, vy: Math.random() * 2, vz: (Math.random() - .5) * 2, c, s: .35, life: .5 }); }
    this.add({ t: 0, T: .45, objs: [], up: (f) => { const k = f.t / f.T; for (const m of [a, b]) { m.scale.y = 1 + k * .4 - (k > .6 ? (k - .6) * 2.4 : 0); (m.material as THREE.MeshBasicMaterial).opacity = (m === a ? .9 : 1) * (1 - k); } if (f.t + .02 >= f.T) for (const m of [a, b]) { m.parent?.remove(m); m.geometry.dispose(); } } }); }
  // ---- 敵の攻撃: 薄い光ではなく、重さのある形で ----
  // 光の柱(光線): 太さのある筒、芯は白、外側は色、床に焦げ跡
  beamVol(x: number, z: number, ang: number, L: number, w: number, col: number) { const c = new THREE.Color(col); const mk = (r: number, cc: THREE.Color, op: number) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 16, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uC: { value: cc }, uA: { value: op } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform float uT,uA;uniform vec3 uC;varying vec2 vUv;void main(){float s=0.6+0.4*sin(vUv.y*40.0-uT*40.0+vUv.x*6.28*3.0);gl_FragColor=vec4(uC*(1.2+s*0.5),uA*s);}' })); m.rotation.set(0, -ang, Math.PI / 2); m.position.set(x + Math.cos(ang) * L / 2, .95, z + Math.sin(ang) * L / 2); m.renderOrder = 7; this.R.scene.add(m); return m; };
    const o = mk(w * .55, c, .55), i = mk(w * .22, new THREE.Color(1, 1, 1), .9); const sc = this.scorch(x + Math.cos(ang) * L / 2, z + Math.sin(ang) * L / 2, L, w * 1.1, ang);
    for (let k = 0; k < 40; k++) { const t = Math.random() * L; this.p.emit({ x: x + Math.cos(ang) * t, y: .95 + (Math.random() - .5) * w * .5, z: z + Math.sin(ang) * t, vx: (Math.random() - .5) * 4, vy: Math.random() * 3, vz: (Math.random() - .5) * 4, c, s: .4, life: .5, g: 4 }); }
    this.sparks(x + Math.cos(ang) * L, 1, z + Math.sin(ang) * L, col, 20, 8); { const f = famOfCol(col); const n = Math.min(3, Math.max(1, Math.round(L / 4))); for (let k = 1; k <= n; k++) { const d = L * k / (n + .3); this.after((k * 70) / 1000, () => erupt(f, x + Math.cos(ang) * d, z + Math.sin(ang) * d, Math.max(.7, w * .8), 'beam' + k, .55)); } }
    this.add({ t: 0, T: .55, objs: [o, i], up: (f) => { const k = f.t / f.T; const sw = k < .2 ? k / .2 : 1 - (k - .2) / .8; for (const m of [o, i]) { m.scale.set(1, Math.max(.05, sw), 1); m.scale.z = Math.max(.05, sw); ((m.material as THREE.ShaderMaterial).uniforms.uT.value as any) = this.time; } } }); void sc; }
  // 床の焦げ跡(しばらく残る)
  scorch(x: number, z: number, lx: number, lz: number, ang = 0, col = 0x100808) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uA: { value: .7 }, uC: { value: new THREE.Color(col) } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform float uA;uniform vec3 uC;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=vUv-0.5;float r=length(p*vec2(1.0,1.0))*2.0;float n=h(floor(vUv*24.0));float a=smoothstep(1.0,0.4,r+n*0.25);gl_FragColor=vec4(uC,a*uA);}' }));
    m.rotation.set(-Math.PI / 2, 0, -ang); m.scale.set(lx, lz, 1); m.position.set(x, .04, z); m.renderOrder = 2; this.R.scene.add(m); this.add({ t: 0, T: 2.5, objs: [m], up: (f) => { ((m.material as THREE.ShaderMaterial).uniforms.uA.value as any) = .7 * (1 - f.t / f.T); } }); return m; }
  // 炸裂: ふくらむ光の半球・飛び散る石・焦げ跡
  burst(x: number, z: number, r: number, col: number) { const c = new THREE.Color(col); this.shock(x, z, r, col); this.scorch(x, z, r * 2.1, r * 2.1); erupt(famOfCol(col), x, z, r * .8, 'burst' + col, Math.min(1.4, .7 + r * .15));
    for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, s = Math.random() * r * 2; this.p.emit({ x: x + Math.cos(a) * r * .3, y: .3, z: z + Math.sin(a) * r * .3, vx: Math.cos(a) * s, vy: 1 + Math.random() * 3, vz: Math.sin(a) * s, c: c.clone().lerp(new THREE.Color(1, 1, 1), .3), s: .35, s1: .08, life: .5, drag: 2 }); } }
  // 床から突き出る岩(連鎖・帯・柱の攻撃)
  spikes(x: number, z: number, r: number, col: number) { const f = famOfCol(col); if (f === 'ice') iceForm(x, z, r, 'sp' + col, 1, 1.2); else { const hsl = { h: 0, s: 0, l: 0 }; new THREE.Color(col).getHSL(hsl); rockSpears(x, z, r, 'sp' + col, 1, 1.2, hsl.s > .35 ? col : undefined); } this.shock(x, z, r, col); this.scorch(x, z, r * 1.8, r * 1.8); }
  // 敵の斬撃: 厚みのある刃の弧
  slab(x: number, z: number, ang: number, arc: number, r: number, col: number) { const c = new THREE.Color(col); const g = new THREE.TorusGeometry(r * .82, r * .12, 6, 28, Math.min(6.28, arc)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(1.4), transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, -ang - arc / 2); m.position.set(x, .8, z); m.scale.z = .35; this.R.scene.add(m);
    const e2 = new THREE.Mesh(new THREE.TorusGeometry(r * .82, r * .04, 4, 28, Math.min(6.28, arc)), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); e2.rotation.copy(m.rotation); e2.position.copy(m.position); e2.position.y += .05; this.R.scene.add(e2);
    for (let i = 0; i < 16; i++) { const t = ang + (Math.random() - .5) * arc; this.p.emit({ x: x + Math.cos(t) * r * .85, y: .8, z: z + Math.sin(t) * r * .85, vx: Math.cos(t) * 3, vy: .5, vz: Math.sin(t) * 3, c, s: .35, life: .35 }); }
    this.add({ t: 0, T: .3, objs: [m, e2], up: (f) => { const k = f.t / f.T; (m.material as THREE.MeshBasicMaterial).opacity = .9 * (1 - k); (e2.material as THREE.MeshBasicMaterial).opacity = 1 - k; m.scale.set(1 + k * .15, 1 + k * .15, .35); } }); }
  // 地面から突き上げる一撃(連鎖・輪の攻撃)
  pillarHit(x: number, z: number, r: number, col: number) { this.shock(x, z, r, col); const c = new THREE.Color(col); for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28; this.p.emit({ x: x + Math.cos(a) * r * .5, y: .1, z: z + Math.sin(a) * r * .5, vy: 5 + Math.random() * 4, c, s: .3 + Math.random() * .2, life: .45, drag: .5 }); } }
  // ダメージ数字は同時に36個まで(多すぎると読めないうえに重い)。古いものから使い回す
  private dq: HTMLElement[] = []; private pop(cls: string, text: string, x: number, y: number, ms: number) { let el = this.dq.length >= 36 ? this.dq.shift()! : null; if (el) { el.remove(); } else el = document.createElement('div'); el.className = cls; el.textContent = text; el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.appendChild(el); this.dq.push(el); const me = el, tk = String(++this.dn); me.dataset.k = tk; setTimeout(() => { if (me.dataset.k !== tk) return; me.remove(); const i = this.dq.indexOf(me); if (i >= 0) this.dq.splice(i, 1); }, ms); } private dn = 0;
  dmg(x: number, y: number, z: number, v: number, kind = '') { const s = this.R.toScreen(new THREE.Vector3(x, y, z)); if (!s.vis) return; this.pop('dmg ' + kind, String(Math.round(v)), s.x + (Math.random() - .5) * 24, s.y, 820); }
  // 見た目だけの「あとで」: ゲームの時計で進む(止めている間は進まない)
  after(sec: number, fn: () => void) { this.list.push({ later: true, t: 0, T: sec, objs: [], up: (f) => { if (f.t >= f.T) fn(); } }); }
  // 部屋を移るとき、残っている演出をすべて片づける(消し忘れを残さない)
  clearAll() { for (let pass = 0; pass < 4 && this.list.length; pass++) { const L = this.list; this.list = []; for (const f of L) { if (f.later) continue; f.t = f.T; try { f.up(f, 0); } catch { } for (const o of f.objs) { o.parent?.remove(o); if (!(o as any).isSprite) (o as THREE.Mesh).geometry?.dispose(); ((o as THREE.Mesh).material as THREE.Material)?.dispose(); } } } this.list = []; this.p.n = 0; this.sm.n = 0; }
  update(dt: number, hold = false) { this.time += dt; const bh = this.R.r.domElement.height; this.p.uK.value = 300 * bh / 720; this.sm.uK.value = 1045 * bh / 720; this.p.update(dt); this.sm.update(hold ? 0 : dt); if (hold) return; spriteLightTick(dt); for (let i = this.list.length - 1; i >= 0; i--) { const f = this.list[i]; if (!f) continue; f.t += dt; try { f.up(f, dt); } catch (e) { console.error('[fx]', e); f.t = f.T; } if (f.t >= f.T) { for (const o of f.objs) { o.parent?.remove(o); const m = o as THREE.Mesh; if (!(o as any).isSprite) m.geometry?.dispose(); (m.material as THREE.Material)?.dispose(); } this.list.splice(i, 1); } } }
}
