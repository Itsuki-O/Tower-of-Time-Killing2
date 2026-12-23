// 主の「避けろ!」: 旧ひまつぶしの塔と同じく、体力が3分の2・3分の1を切ると、主は攻撃を受けつけなくなり、
// その主だけの必殺(3つの型を3秒ずつ・約9秒)を放つ。しのぎきれば大きな隙(無傷なら4秒・与ダメージ×1.5・SPのごほうび)。
// ほかに: 主の登場(カメラが寄る・名乗り・咆哮)、足もとの気配(光の輪と立ちのぼる粒)、隙の表示、怒り(2回目のあと)。
import * as THREE from 'three';
import type { World, Enemy } from './world';
import { Sfx } from '../engine/audio';
import { ground, lightFlash, famOf } from './battlefx';
import { Build } from './build';
import { FieldUlt, ultFor, ULT_NAME } from './fieldult';

type Pat = 'meteor' | 'rings' | 'cross' | 'lanes' | 'checker' | 'safe' | 'spiral' | 'ringshot' | 'laser' | 'wave' | 'chain' | 'half';
const ALL: Pat[] = ['meteor', 'rings', 'cross', 'lanes', 'checker', 'safe', 'spiral', 'ringshot', 'laser', 'wave', 'chain', 'half'];
const DUR = 9;
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
interface Haz { t: number; warn: number; life: number; m: THREE.Object3D; fill: THREE.Mesh; test: (x: number, z: number) => boolean; done: boolean; fx: () => void }

export class BossTurn {
  ult: FieldUlt | null = null; misc: THREE.Object3D[] = []; on = false; e: Enemy | null = null; t = 0; hits = 0; seq: Pat[] = []; seg = -1; emit = 0; ang = 0; haz: Haz[] = []; lasers: { m: THREE.Mesh; a: number; w: number }[] = [];
  ban: HTMLElement | null = null; banT = 0; auraT = 0; ring: THREE.Mesh | null = null;
  constructor(public W: World) { }
  get col() { return this.e ? (this.e.d.col || 0xff4a5a) : 0xff4a5a; }
  dmg(k: number) { const e = this.e!; return Math.max(4, (e.d.atk || 10) * k * ((e as any).atkMul || 1)); }
  hex(c: number) { return '#' + c.toString(16).padStart(6, '0'); }
  // ---- 表示 ----
  banner(big: string, sub: string, col: number, bar: boolean, hold: number) { if (!this.ban) { this.ban = document.createElement('div'); this.ban.className = 'dtban'; document.body.appendChild(this.ban); }
    this.ban.style.setProperty('--c', this.hex(col)); this.ban.innerHTML = `<div class="b">${big}</div><div class="s">${sub}</div>${bar ? '<div class="bar"><i></i></div>' : ''}`; this.ban.classList.remove('on'); void this.ban.offsetWidth; this.ban.classList.add('on'); this.banT = hold; }
  // 部屋を移るとき: 必殺の途中でも全部片づける
  reset() { if (this.on) { const e = this.e; this.end(true); if (e) (e as any).dturn = false; } this.on = false; this.e = null; this.clearAura(); this.ban?.classList.remove('on'); this.banT = 0; document.querySelectorAll('.bossintro').forEach(x => x.remove()); }
  // ---- 主の登場 ----
  intro(e: Enemy, title: string) { const W = this.W, R = W.R as any, H = W.hero; const sig = e.d.sig || '';
    R.focus = { x: e.x, z: e.z, zoom: (R.fixed?.zoom || 1) * .58, k: 0, tk: 1 }; H.lock = true; W.freezeT = 1.6;
    const el = document.createElement('div'); el.className = 'bossintro'; el.style.setProperty('--c', this.hex(e.d.col || 0xff6a5a)); el.innerHTML = `<i class="lb t"></i><i class="lb b"></i><div class="ti"><small>${title}</small><b>${e.d.name}</b>${sig ? `<em>必殺 ―【${sig}】</em>` : ''}</div>`; document.body.appendChild(el);
    this.W.after(.45, () => { Sfx.play('bossdown'); W.R.shake = .9; W.fx.flash(.35); W.fx.shock(e.x, e.z, 5, e.d.col || 0xff6a5a); for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28; W.fx.p.emit({ x: e.x, y: .3, z: e.z, vx: Math.cos(a) * 9, vz: Math.sin(a) * 9, vy: 1.5, c: new THREE.Color(e.d.col || 0xff6a5a), s: .3, life: .6, drag: 2 }); } });
    this.W.after(1.7, () => { if (R.focus) R.focus.tk = 0; H.lock = false; el.classList.add('out'); setTimeout(() => el.remove(), 500); }); }
  // ---- 足もとの気配(主のあいだずっと) ----
  aura(e: Enemy, dt: number) { const W = this.W; if (!this.ring) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 30, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.7, 'rgba(255,255,255,.55)'); gr.addColorStop(.85, 'rgba(255,255,255,.15)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      this.ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: e.d.col || 0xff6a5a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.ring.rotation.x = -Math.PI / 2; this.ring.renderOrder = 2; W.R.scene.add(this.ring); }
    const rage = (e as any).rage ? 1 : 0; const br = (e as any).breakT > 0; const s = (e.d.r || 1) * 4.2 * (1 + .06 * Math.sin(W.time * 3)); this.ring.scale.set(s, s, 1); this.ring.position.set(e.x, .04, e.z); (this.ring.material as THREE.MeshBasicMaterial).color.set(br ? 0xffffff : rage ? 0xff3a2a : (e.d.col || 0xff6a5a)); (this.ring.material as THREE.MeshBasicMaterial).opacity = br ? .35 + .3 * Math.sin(W.time * 12) : .5 + rage * .3;
    this.auraT -= dt; if (this.auraT <= 0) { this.auraT = rage ? .03 : .07; const a = Math.random() * 6.28, r = (e.d.r || 1) * (1 + Math.random()); W.fx.p.emit({ x: e.x + Math.cos(a) * r, y: .1, z: e.z + Math.sin(a) * r, vy: 1.6 + Math.random() * 1.6, c: new THREE.Color(rage ? 0xff4a2a : (e.d.col || 0xff6a5a)), s: .22, s1: .02, life: .9, drag: .4 }); }
    if (br && Math.random() < .3) W.fx.p.emit({ x: e.x + (Math.random() - .5), y: e.h + 2.4, z: e.z, vy: .4, c: new THREE.Color(0xfff0a0), s: .25, life: .4 }); }
  clearAura() { if (this.ring) { this.ring.parent?.remove(this.ring); this.ring = null; } }
  // ---- 毎フレーム ----
  tick(dt: number, inTower: boolean) { const W = this.W;
    if (this.banT > 0) { this.banT -= dt; if (this.banT <= 0) this.ban?.classList.remove('on'); }
    const boss = W.enemies.find(e => e.boss && e.state !== 'dying' && e.state !== 'spawn' && e.d.id !== 'dummy') || null;
    if (boss && inTower) this.aura(boss, dt); else this.clearAura();
    for (const e of W.enemies) if ((e as any).breakT > 0) { (e as any).breakT -= dt; if ((e as any).breakT <= 0) { e.state = 'chase'; e.t = 0; } else { e.state = 'stun'; e.t = 0; e.vx = e.vz = 0; } }
    if (!this.on) { if (!inTower || !boss || (boss as any).quiet) return; const e = boss; const n = (e as any).dtN || 0; if (n >= 2 || e.gim?.active || e.gim?.invuln || W.hero.state === 'dead') return; if (e.hp / e.max <= [.66, .33][n]) this.start(e); return; }
    const e = this.e!; if (!e || e.state === 'dying' || !inTower) { this.end(true); return; }
    this.t += dt; e.state = 'rest'; (e as any).seatH = 0; e.vx = e.vz = 0; e.a.mat.uniforms.uFlash.value = .15 + .15 * Math.sin(W.time * 10); (e.a.mat.uniforms.uFlashCol.value as THREE.Color).set(this.col);
    const bar = this.ban?.querySelector('.bar i') as HTMLElement | null; if (bar) bar.style.width = Math.max(0, 100 * (1 - this.t / DUR)) + '%';
    if (this.t >= DUR) { this.end(false); return; }
    // フィールド全体の必殺(主ごとに固有)。最後の3秒だけ、主の型をひとつ重ねる
    this.ult?.update(dt); const h = this.t - 6; if (h >= 0) { if (this.seg !== 2) { this.seg = 2; this.emit = 0; const H = W.hero; this.ang = Math.atan2(H.z - e.z, H.x - e.x); this.pattern(this.seq[0], true); } if (h > .45) this.pattern(this.seq[0], false, dt, h); }
    this.updHaz(dt); this.updLasers(dt, Math.max(0, h)); }
  start(e: Enemy) { const W = this.W; this.on = true; this.e = e; this.t = 0; this.hits = 0; this.seg = -1; (e as any).dtN = ((e as any).dtN || 0) + 1; (e as any).dturn = true; e.clearTeles(); W.projs.filter(p => !p.hero).forEach(p => p.t = 99);
    const k = hash(e.d.id + 'sig'); const pool = ALL.slice(); this.seq = []; let h = k; for (let i = 0; i < 3; i++) { this.seq.push(pool.splice(h % pool.length, 1)[0]); h = Math.floor(h / 7) + 13 * i; }
    if ((e as any).dtN > 1) this.seq.reverse();
    const RS = (window as any).GAME?.RS?.enemies || {}; const ids = Object.keys(RS).filter(k => RS[k].boss).sort(); const U = ultFor(ids, e.d.id, (e as any).dtN); const fk = (window as any).__forceUlt; if (fk) U.kind = fk; this.ult = new FieldUlt(this, e, U.kind, U.v, (e as any).dtN > 1); this.ult.start();
    const SEQ_ = ['laser', 'spiral', 'ringshot', 'meteor', 'chain', 'rings'] as Pat[]; if (['sweep', 'dark', 'tiles', 'walls'].includes(U.kind)) this.seq[0] = SEQ_[hash(e.d.id) % 3 + 1];
    W.R.shake = .6; W.fx.flash(.35); lightFlash(W, e.x, 1.4, e.z, this.col, 3, .6); Sfx.play('bossdown');
    const nm = (e.d.sig || e.d.name + 'の猛攻') + ((e as any).dtN > 1 ? '・終' : ''); this.banner('避けろ!', `【${nm}】 ${ULT_NAME[U.kind]} ― 約${DUR}秒しのげば隙ができる(無傷なら大きな隙)`, this.col, true, 99); }
  end(abort: boolean) { const W = this.W; const e = this.e; this.on = false; this.e = null; this.ult?.end(); this.ult = null; this.clearLasers(); for (const z of this.haz) z.m.parent?.remove(z.m); this.haz = []; for (const m of this.misc) m.parent?.remove(m); this.misc = []; W.projs.filter(p => !p.hero).forEach(p => p.t = 99);
    if (!e) return; (e as any).dturn = false; e.a.mat.uniforms.uFlash.value = 0; if (abort || e.state === 'dying') { this.ban?.classList.remove('on'); if (e.state !== 'dying') e.state = 'chase'; return; }
    const perfect = this.hits === 0; e.state = 'stun'; (e as any).breakT = perfect ? 4 : 2; if ((e as any).dtN >= 2) { (e as any).rage = true; (e as any).atkMul = ((e as any).atkMul || 1) * 1.12; }
    W.R.shake = .4; W.fx.shock(e.x, e.z, 3, 0xffffff); for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28; W.fx.p.emit({ x: e.x, y: 1.2, z: e.z, vx: Math.cos(a) * 6, vz: Math.sin(a) * 6, vy: 3, c: new THREE.Color(0xfff0a0), s: .25, life: .7, g: 6 }); }
    let bonus = ''; if (perfect) { const G = (window as any).GAME; const fl = G?.run?.floor || 1; const n = (3 + Math.round(fl * .08)) * (Build.hasTag(W.hero.w.id, 'perfectSp') ? 2 : 1); Build.addC(n); Build.addW(W.hero.w.id, n); G?.ui?.spGain?.(n, n); bonus = `・SP +${n}`; Sfx.play('unlock'); }
    this.banner(perfect ? '完璧!' : 'しのいだ!', perfect ? `無傷 ― 大きな隙(4秒間 与ダメージ×1.5)${bonus}` : `被弾 ${this.hits}回 ― 隙(2秒間 与ダメージ×1.5)`, perfect ? 0xffe27a : 0x9fe8ff, false, 2.4); }
  onHeroHurt() { if (this.on) this.hits++; }
  // ---- 予告つきの床の危険 ----
  addHaz(geo: THREE.BufferGeometry, x: number, z: number, rot: number, warn: number, test: (x: number, z: number) => boolean, life = .25, kind: 'blast' | 'rock' = 'blast') { const W = this.W; const g = new THREE.Group(); const col = this.col;
    const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .0, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.rotation.z = rot; const edge = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending })); edge.rotation.x = -Math.PI / 2; edge.rotation.z = rot;
    g.add(edge, fill); g.position.set(x, .045, z); g.renderOrder = 3; W.R.scene.add(g);
    this.haz.push({ t: 0, warn, life, m: g, fill, test, done: false, fx: () => { if (kind === 'rock') ground(W, x, z, 1.2, famOf(undefined, 'boss', ''), 'bt' + x.toFixed(1) + z.toFixed(1), .7); } }); }
  updHaz(dt: number) { const W = this.W, H = W.hero; for (let i = this.haz.length - 1; i >= 0; i--) { const z = this.haz[i]; if (!z) continue; z.t += dt; const fm = z.fill.material as THREE.MeshBasicMaterial;
      if (z.t < z.warn) { const k = z.t / z.warn; fm.opacity = .08 + k * .35 + (k > .7 ? .15 * Math.sin(z.t * 40) : 0); }
      else { if (!z.done) { z.done = true; fm.color.set(new THREE.Color(this.col).lerp(new THREE.Color(0xffffff), .45)); fm.opacity = .55; z.fx(); W.R.shake = Math.max(W.R.shake, .18); if (z.test(H.x, H.z)) H.hurt(this.dmg(1.1), z.m.position.x, z.m.position.z); }
        fm.opacity *= .75; if (z.t > z.warn + z.life) { z.m.parent?.remove(z.m); this.haz.splice(i, 1); } } } }
  circ(x: number, z: number, r: number, warn: number, rock = true) { const R2 = r + .3; this.addHaz(new THREE.CircleGeometry(r, 36), x, z, 0, warn, (hx, hz) => Math.hypot(hx - x, hz - z) < R2, .25, rock ? 'rock' : 'blast'); }
  rect(x: number, z: number, w: number, d: number, rot: number, warn: number) { this.addHaz(new THREE.PlaneGeometry(w, d), x, z, rot, warn, (hx, hz) => { const dx = hx - x, dz = hz - z; const c = Math.cos(rot), s = Math.sin(rot); const lx = dx * c - dz * s, lz = dx * s + dz * c; return Math.abs(lx) < w / 2 + .3 && Math.abs(lz) < d / 2 + .3; }); }
  ann(x: number, z: number, r0: number, r1: number, warn: number) { this.addHaz(new THREE.RingGeometry(r0, r1, 48), x, z, 0, warn, (hx, hz) => { const d = Math.hypot(hx - x, hz - z); return d > r0 - .3 && d < r1 + .3; }); }
  shot(a: number, spd: number, k = .55) { const e = this.e!; this.W.shoot(e.x + Math.cos(a) * .9, e.z + Math.sin(a) * .9, Math.cos(a), Math.sin(a), spd, this.dmg(k), this.col, false, 1.2, false, undefined, '必殺', e.d.id); }
  clearLasers() { for (const L of this.lasers) L.m.parent?.remove(L.m); this.lasers = []; }
  updLasers(dt: number, h: number) { if (!this.lasers.length || !this.e) return; const e = this.e, H = this.W.hero; const live = h > 1.2; const sp = (((this.e as any).dtN || 1) > 1 ? .7 : .55) * (hash(e.d.id) % 2 ? 1 : -1);
    for (const L of this.lasers) { if (live) L.a += sp * dt; const c = Math.cos(L.a), s = Math.sin(L.a); L.m.position.set(e.x, .9, e.z); L.m.rotation.y = Math.atan2(-s, c); const wv = live ? L.w : .12; L.m.scale.set(18, 1, wv); (L.m.material as THREE.MeshBasicMaterial).opacity = live ? .85 : .25 + .2 * Math.sin(this.W.time * 20);
      if (live) { const dx = H.x - e.x, dz = H.z - e.z, along = dx * c + dz * s, perp = Math.abs(dx * s - dz * c); if (along > 0 && along < 18 && perp < L.w / 2 + .3) H.hurt(this.dmg(.8), e.x, e.z); } } }
  // ---- 型 ----
  pattern(p: Pat, first: boolean, dt = 0, h = 0) { const W = this.W, e = this.e!, H = W.hero, R = W.room; const hard = ((e as any).dtN || 1) > 1 ? 1 : 0; const rx = (a: number) => R.x0 + 1 + a * (R.x1 - R.x0 - 2), rz = (a: number) => R.z0 + 1 + a * (R.z1 - R.z0 - 1);
    if (first) { if (p === 'laser') { const n = 3 + hard; for (let i = 0; i < n; i++) { const g = new THREE.PlaneGeometry(1, 1); g.translate(.5, 0, 0); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: this.col, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 9; W.R.scene.add(m); this.lasers.push({ m, a: this.ang + i / n * 6.283 + .5, w: .8 }); } }
      if (p === 'cross') { for (const r of [0, Math.PI / 2]) this.rect(e.x, e.z, 40, 2.2, this.ang + r, 1); this.W.after(1.3, () => { if (this.on) for (const r of [Math.PI / 4, -Math.PI / 4]) this.rect(e.x, e.z, 40, 2.2, this.ang + r, 1); }); }
      if (p === 'lanes') { const n = 6, gap = (hash(e.d.id) + this.seg) % n; for (let i = 0; i < n; i++) if (i !== gap) this.rect(rx((i + .5) / n), (R.z0 + R.z1) / 2 + .5, (R.x1 - R.x0 - 2) / n - .1, R.z1 - R.z0 + 2, 0, 1.2); this.W.after(1.5, () => { if (!this.on) return; const g2 = (gap + 3) % n; for (let i = 0; i < n; i++) if (i !== g2) this.rect(rx((i + .5) / n), (R.z0 + R.z1) / 2 + .5, (R.x1 - R.x0 - 2) / n - .1, R.z1 - R.z0 + 2, 0, 1); }); }
      if (p === 'checker') { const c = 3, nx = Math.ceil((R.x1 - R.x0) / c), nz = Math.ceil((R.z1 - R.z0 + 2) / c); for (const ph of [0, 1]) this.W.after((ph * 1300) / 1000, () => { if (!this.on) return; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if ((i + j) % 2 === ph) this.rect(R.x0 + (i + .5) * c, R.z0 + (j + .5) * c, c - .1, c - .1, 0, .95); }); }
      if (p === 'safe') { const sx = Math.max(R.x0 + 3, Math.min(R.x1 - 3, H.x + (Math.random() - .5) * 8)), sz = Math.max(R.z0 + 3, Math.min(R.z1 - 1, H.z + (Math.random() - .5) * 5)), sr = 2.3 - hard * .3; this.ann(sx, sz, sr, 40, 1.6); const m = new THREE.Mesh(new THREE.RingGeometry(sr - .12, sr, 48), new THREE.MeshBasicMaterial({ color: 0x9fffc8, transparent: true, opacity: .9, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(sx, .06, sz); W.R.scene.add(m); this.misc.push(m); this.W.after(1.9, () => m.parent?.remove(m)); }
      if (p === 'rings') { for (let i = 0; i < 4; i++) this.W.after((i * 420) / 1000, () => { if (this.on) this.ann(e.x, e.z, 1.2 + i * 2.6, 2.6 + i * 2.6, .8); }); this.W.after(1.7, () => { if (this.on) for (let i = 0; i < 4; i++) this.W.after((i * 320) / 1000, () => { if (this.on) this.ann(e.x, e.z, 1.2 + (3 - i) * 2.6, 2.6 + (3 - i) * 2.6, .7); }); }); }
      if (p === 'half') { const front = (hash(e.d.id) + this.seg) % 2; const cz = (R.z0 + R.z1) / 2 + .5, D = R.z1 - R.z0 + 2; this.rect((R.x0 + R.x1) / 2, front ? R.z0 + D / 4 - 1 : R.z0 + D * .75 - 1, R.x1 - R.x0, D / 2, 0, 1.1); this.W.after(1.4, () => { if (this.on) this.rect(front ? R.x0 + (R.x1 - R.x0) / 4 : R.x1 - (R.x1 - R.x0) / 4, cz, (R.x1 - R.x0) / 2, D, 0, 1); }); }
      if (p === 'wave') { const hole = 2 + ((hash(e.d.id) + this.seg * 5) % 5); const n = 8; for (let k = 0; k < 4; k++) this.W.after((k * 520) / 1000, () => { if (!this.on) return; const hz = R.z0 + 1 + ((hole + k * 2) % n + .5) * (R.z1 - R.z0) / n; for (let j = 0; j < n; j++) { const zz = R.z0 + 1 + (j + .5) * (R.z1 - R.z0) / n; if (Math.abs(zz - hz) < (R.z1 - R.z0) / n * .9) continue; this.rect(rx((k + .5) / 4), zz, (R.x1 - R.x0 - 2) / 4 - .1, (R.z1 - R.z0) / n - .05, 0, .7); } }); }
      return; }
    this.emit -= dt;
    if (p === 'meteor') { if (this.emit <= 0) { this.emit = .38 - hard * .08; const near = Math.random() < .45; const x = near ? H.x : rx(Math.random()), z = near ? H.z : rz(Math.random()); this.circ(x, z, 1.4 + Math.random() * .6, .9); } }
    else if (p === 'spiral') { if (this.emit <= 0) { this.emit = .08 - hard * .015; this.ang += .31; for (let i = 0; i < 2 + hard; i++) this.shot(this.ang + i * 6.283 / (2 + hard), 6.5); } }
    else if (p === 'ringshot') { if (this.emit <= 0) { this.emit = .85 - hard * .15; const n = 28, gapA = Math.atan2(H.z - e.z, H.x - e.x) + (Math.random() - .5) * 1.6; for (let i = 0; i < n; i++) { const a = i / n * 6.283; if (Math.abs(((a - gapA) % 6.283 + 9.425) % 6.283 - 3.1416) < .42) continue; this.shot(a, 6); } W.fx.shock(e.x, e.z, 1.6, this.col); } }
    else if (p === 'chain') { if (this.emit <= 0) { this.emit = .7; const dirs = 6, off = Math.random(); for (let d = 0; d < dirs; d++) { const a = (d + off) / dirs * 6.283; for (let k = 1; k <= 7; k++) { const x = e.x + Math.cos(a) * k * 1.5, z = e.z + Math.sin(a) * k * 1.5; if (x < R.x0 || x > R.x1 || z < R.z0 || z > R.z1 + 1) break; this.W.after((k * 70) / 1000, () => { if (this.on) this.circ(x, z, .9, .55, false); }); } } } }
    void h; }
}
