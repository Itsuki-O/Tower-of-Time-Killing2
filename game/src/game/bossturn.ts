// 主の「避けろ!」: 旧ひまつぶしの塔と同じく、体力が3分の2・3分の1を切ると、主は攻撃を受けつけなくなり、
// その主だけの必殺(3つの型を3秒ずつ・約9秒)を放つ。しのぎきれば大きな隙(無傷なら4秒・与ダメージ×1.5・SPのごほうび)。
// ほかに: 主の登場(カメラが寄る・名乗り・咆哮)、足もとの気配(光の輪と立ちのぼる粒)、隙の表示、怒り(2回目のあと)。
import * as THREE from 'three';
import type { World, Enemy } from './world';
import { Sfx } from '../engine/audio';
import * as SO from '../engine/solid';
import * as BG from '../engine/big';
import type { Look } from '../engine/solid';
import { teleMesh } from '../engine/tele';
import { areaHit, ringWall } from './foefx';
import { Build } from './build';
import { rmObj } from '../engine/dispose';
import { BossIntro } from './bossintro';
import { FieldUlt, ultFor } from './fieldult';
import { ROOF } from './roofult';

type Pat = 'meteor' | 'rings' | 'cross' | 'lanes' | 'checker' | 'safe' | 'spiral' | 'ringshot' | 'wave' | 'chain' | 'half';
const ALL: Pat[] = ['meteor', 'rings', 'cross', 'lanes', 'checker', 'safe', 'spiral', 'ringshot', 'wave', 'chain', 'half'];
const DUR = 9;
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
interface Haz { t: number; warn: number; m: THREE.Mesh; mat: THREE.ShaderMaterial; test: (x: number, z: number) => boolean; fx: () => void; soft: boolean }

export class BossTurn {
  dur = DUR; ult: FieldUlt | null = null; misc: THREE.Object3D[] = []; on = false; e: Enemy | null = null; t = 0; hits = 0; seq: Pat[] = []; seg = -1; emit = 0; ang = 0; haz: Haz[] = []; lk: Look = { o: 'rock', f: 'rock', k: '', h: .5, h2: .5, h3: .5, w: '' };
  ban: HTMLElement | null = null; banT = 0; auraT = 0;
  constructor(public W: World) { }
  get col() { return this.e ? (this.e.d.col || 0xff4a5a) : 0xff4a5a; }
  // 予告の色。元英雄は床が夜色になるので、見落とさない赤にする
  get tcol() { return this.dur !== DUR ? new THREE.Color(1, .16, .16) : new THREE.Color(this.col).lerp(new THREE.Color(1, .25, .15), .5); }
  // 元英雄の必殺は手数が多いので、1回で倒れきらないようにする(3〜4回当たると倒れる重さ)
  dmg(k: number) { const e = this.e!; const v = Math.max(4, (e.d.atk || 10) * k * ((e as any).atkMul || 1)); return this.dur !== DUR ? Math.min(v, this.W.hero.maxHp * .36 * k) : v; }
  hex(c: number) { return '#' + c.toString(16).padStart(6, '0'); }
  // ---- 表示 ----
  banner(big: string, sub: string, col: number, bar: boolean, hold: number) { if (!this.ban) { this.ban = document.createElement('div'); this.ban.className = 'dtban'; document.body.appendChild(this.ban); }
    this.ban.style.setProperty('--c', this.hex(col)); this.ban.innerHTML = `<div class="b">${big}</div><div class="s">${sub}</div>${bar ? '<div class="bar"><i></i></div>' : ''}`; this.ban.classList.remove('on', 'min'); void this.ban.offsetWidth; this.ban.classList.add('on'); this.banT = hold; this.banS = bar ? 2.6 : 0; }
  banS = 0;
  // 部屋を移るとき: 必殺の途中でも全部片づける
  reset() { if (this.show) { this.show.finish(); this.show.el.remove(); this.show = null; } if (this.on) { const e = this.e; this.end(true); if (e) (e as any).dturn = false; } this.on = false; this.e = null; this.clearAura(); this.ban?.classList.remove('on'); this.banT = 0; document.querySelectorAll('.bossintro').forEach(x => x.remove()); }
  // ---- 主の登場 ----
  show: BossIntro | null = null;
  intro(e: Enemy, title: string) { this.show?.finish(); this.lk = this.lookOf(e); if ((window as any).__noIntro) return; try { this.show = new BossIntro(this.W, e, title, this.lk); } catch (er) { console.error(er); this.W.hero.lock = false; document.body.classList.remove('cine'); } }
  // ---- 足もとの気配(主のあいだずっと): 重みを出す濃い影と、ときどき舞う砂ぼこり ----
  shadeM: THREE.Mesh | null = null;
  aura(e: Enemy, dt: number) { if (!this.shadeM) this.shadeM = SO.shade(e.x, e.z, 1); const m = this.shadeM; const rage = (e as any).rage; const br = (e as any).breakT > 0; const s = (e.d.r || 1) * 3.6; m.scale.set(s, s * .62, 1); m.position.set(e.x, .032, e.z + .1); (m.material as THREE.MeshBasicMaterial).opacity = .55 * Math.max(.25, 1 - e.h * .16);
    this.auraT -= dt; if (this.auraT <= 0) { this.auraT = rage ? .12 : .4; const a = Math.random() * 6.28, r = (e.d.r || 1) * 1.1; SO.trail(rage ? 'lava' : 'rock', e.x + Math.cos(a) * r, e.z + Math.sin(a) * r * .6, 1.2); } if (br && Math.random() < dt * 5) SO.bits(e.x + (Math.random() - .5), e.h + 2.4, e.z, 2, 'light', .22, 1.2, 'star', .7); }
  clearAura() { if (this.shadeM) { const m = this.shadeM; m.parent?.remove(m); (m.material as THREE.Material).dispose(); this.shadeM = null; } }
  // ---- 毎フレーム ----
  tick(dt: number, inTower: boolean) { const W = this.W; if (this.show) { try { this.show.tick(dt); } catch (er) { console.error(er); this.show.finish(); } if (this.show.done) this.show = null; else return; }
    if (this.banS > 0) { this.banS -= dt; if (this.banS <= 0) this.ban?.classList.add('min'); }
    if (this.banT > 0) { this.banT -= dt; if (this.banT <= 0) this.ban?.classList.remove('on'); }
    const boss = W.enemies.find(e => e.boss && e.state !== 'dying' && e.state !== 'spawn' && e.d.id !== 'dummy') || null;
    if (boss && inTower) this.aura(boss, dt); else this.clearAura();
    for (const e of W.enemies) if ((e as any).breakT > 0) { (e as any).breakT -= dt; if ((e as any).breakT <= 0) { e.state = 'chase'; e.t = 0; } else { e.state = 'stun'; e.t = 0; e.vx = e.vz = 0; } }
    if (!this.on) { if (!inTower || !boss || (boss as any).quiet) return; const e = boss; const n = (e as any).dtN || 0; if (n >= 2 || e.gim?.active || e.gim?.invuln || W.hero.state === 'dead') return; if (e.hp / e.max <= [.66, .33][n]) this.start(e); return; }
    const e = this.e!; if (!e || e.state === 'dying' || !inTower) { this.end(true); return; }
    this.t += dt; e.state = 'rest'; (e as any).seatH = 0; e.vx = e.vz = 0; e.a.mat.uniforms.uFlash.value = .05 + .05 * Math.sin(W.time * 10); (e.a.mat.uniforms.uFlashCol.value as THREE.Color).set(this.col);
    const bar = this.ban?.querySelector('.bar i') as HTMLElement | null; if (bar) bar.style.width = Math.max(0, 100 * (1 - this.t / this.dur)) + '%';
    if (this.t >= this.dur) { this.end(false); return; }
    // フィールド全体の必殺(主ごとに固有)。最後の3秒だけ、主の型をひとつ重ねる
    this.ult?.update(dt); const h = this.t - 6; if (h >= 0 && (e as any).dtN > 1 && this.dur === DUR) { if (this.seg !== 2) { this.seg = 2; this.emit = 0; const H = W.hero; this.ang = Math.atan2(H.z - e.z, H.x - e.x); this.pattern(this.seq[0], true); } if (h > .45) this.pattern(this.seq[0], false, dt, h); }
    this.updHaz(dt); }
  start(e: Enemy) { const W = this.W; this.on = true; this.e = e; this.t = 0; this.hits = 0; this.seg = -1; (e as any).dtN = ((e as any).dtN || 0) + 1; (e as any).dturn = true; e.clearTeles(); W.projs.filter(p => !p.hero).forEach(p => p.t = 99);
    const k = hash(e.d.id + 'sig'); const pool = ALL.slice(); this.seq = []; let h = k; for (let i = 0; i < 3; i++) { this.seq.push(pool.splice(h % pool.length, 1)[0]); h = Math.floor(h / 7) + 13 * i; }
    if ((e as any).dtN > 1) this.seq.reverse();
    const n = (e as any).dtN; const U = ultFor(e, n); const fk = (window as any).__forceUlt; if (fk) U.kind = fk; const own = U.kind === 'heroA' || U.kind === 'heroB' ? ROOF[U.kind] : null; this.dur = own ? own.dur : DUR; this.lk = this.lookOf(e); this.ult = new FieldUlt(this, e, U, n > 1 ? 1 : 0); this.ult.start(); this.lk = this.ult.L;
    W.R.shake = .6; Sfx.play('boss');
    const nm = own ? own.text : (e.d.sig || e.d.name + 'の猛攻') + ((e as any).dtN > 1 ? '・終' : ''); this.banner('避けろ!', `【${nm}】 ${U.text}<span class="q">(約${Math.round(this.dur)}秒しのげば隙)</span>`, this.col, true, 99); }
  end(abort: boolean) { const W = this.W; const e = this.e; this.on = false; this.e = null; this.ult?.end(); this.ult = null; for (const z of this.haz) { z.m.parent?.remove(z.m); z.mat.dispose(); } this.haz = []; for (const m of this.misc) rmObj(m); this.misc = []; W.projs.filter(p => !p.hero).forEach(p => p.t = 99);
    if (!e) return; (e as any).dturn = false; e.a.mat.uniforms.uFlash.value = 0; if (abort || e.state === 'dying') { this.ban?.classList.remove('on'); if (e.state !== 'dying') e.state = 'chase'; return; }
    const perfect = this.hits === 0; e.state = 'stun'; (e as any).breakT = perfect ? 4 : 2; if ((e as any).dtN >= 2) { (e as any).rage = true; (e as any).atkMul = ((e as any).atkMul || 1) * 1.12; }
    W.R.shake = .4; W.fx.shock(e.x, e.z, 3, 0xffffff); SO.bits(e.x, 1.4, e.z, 10, 'light', .3, 5, 'star', .9);
    let bonus = ''; if (perfect) { const G = (window as any).GAME; const fl = G?.run?.floor || 1; const n = (3 + Math.round(fl * .08)) * (Build.hasTag(W.hero.w.id, 'perfectSp') ? 2 : 1); Build.addC(n); Build.addW(W.hero.w.id, n); G?.ui?.spGain?.(n, n); bonus = `・SP +${n}`; Sfx.play('unlock'); }
    this.banner(perfect ? '完璧!' : 'しのいだ!', perfect ? `無傷 ― 大きな隙(4秒間 与ダメージ×1.5)${bonus}` : `被弾 ${this.hits}回 ― 隙(2秒間 与ダメージ×1.5)`, perfect ? 0xffe27a : 0x9fe8ff, false, 2.4); }
  lookOf(e: Enemy): Look { const p = ultFor(e, 1); return { o: p.o, f: p.f, k: e.d.id, h: SO.hs(e.d.id, 1), h2: SO.hs(e.d.id, 2), h3: SO.hs(e.d.id, 3), w: '' }; }
  onHeroHurt() { if (this.on) this.hits++; }
  // ---- 予告つきの床の危険 ----
  addHaz(shape: number, w: number, h: number, x: number, z: number, rot: number, warn: number, test: (x: number, z: number) => boolean, fx: () => void, inner = .6, soft = false) { const { m, mat } = teleMesh(shape, w, h, this.tcol, { inner }); m.position.x = x; m.position.z = z; m.rotation.z = rot; this.W.R.scene.add(m); this.haz.push({ t: 0, warn, m, mat, test, fx, soft }); }
  updHaz(dt: number) { const W = this.W, H = W.hero; for (let i = this.haz.length - 1; i >= 0; i--) { const z = this.haz[i]; if (!z) continue; z.t += dt; z.mat.uniforms.uT.value = z.t; z.mat.uniforms.uP.value = Math.min(1, z.t / z.warn);
      if (z.t >= z.warn) { this.haz.splice(i, 1); z.m.parent?.remove(z.m); z.mat.dispose(); W.guard('haz', z.fx); W.R.shake = Math.max(W.R.shake, .15); if (!z.soft && z.test(H.x, H.z)) H.hurt(this.dmg(1.1), z.m.position.x, z.m.position.z); } } }
  // fx を渡さないときは、主の必殺にちなんだ物が出る
  circ(x: number, z: number, r: number, warn: number, _rock = true, fx?: () => void) { const R2 = r + .25; this.addHaz(0, r * 2, r * 2, x, z, 0, warn, (hx, hz) => Math.hypot(hx - x, hz - z) < R2, fx || (() => areaHit(this.W, this.lk, x, z, r, Math.round(x * 7)))); }
  rect(x: number, z: number, w: number, d: number, rot: number, warn: number, fx?: () => void, soft = false) { this.addHaz(1, w, d, x, z, rot, warn, (hx, hz) => { const dx = hx - x, dz = hz - z; const c = Math.cos(rot), s = Math.sin(rot); const lx = dx * c - dz * s, lz = dx * s + dz * c; return Math.abs(lx) < w / 2 + .25 && Math.abs(lz) < d / 2 + .25; }, fx || (() => { const R = this.W.room; const c = Math.cos(rot), s = Math.sin(rot); const r = Math.min(1.5, Math.min(w, d) * .5); const nx = Math.max(1, Math.min(6, Math.round(w / (r * 2.6)))), nz = Math.max(1, Math.min(3, Math.round(d / (r * 2.6)))); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const lx = ((i + .5) / nx - .5) * w, lz = ((j + .5) / nz - .5) * d; const px = x + lx * c + lz * s, pz = z - lx * s + lz * c; if (px < R.x0 || px > R.x1 || pz < R.z0 || pz > R.z1 + .5) continue; if ((i + j) % 2) BG.heave(px, pz, r, .5); else areaHit(this.W, this.lk, px, pz, r, i * 3 + j); } }), .6, soft); }
  ann(x: number, z: number, r0: number, r1: number, warn: number, fx?: () => void) { const big = Math.min(r1, 22); this.addHaz(r0 < .05 ? 0 : 3, big * 2, big * 2, x, z, 0, warn, (hx, hz) => { const d = Math.hypot(hx - x, hz - z); return d > r0 - .25 && d < r1 + .25; }, fx || (() => { const e = this.e; if (!e) return; const ex = e.x, ez = e.z; e.x = x; e.z = z; const m: any = { id: 'a', _lk: this.lk }; if (r1 - r0 > 5) for (let r = r0 + 1; r < Math.min(12, r1); r += 1.9) ringWall(this.W, e, m, r, 1); else ringWall(this.W, e, m, (r0 + r1) / 2, 1); e.x = ex; e.z = ez; }), r0 / big); }
  shot(a: number, spd: number, k = .55) { const e = this.e!; this.W.shoot(e.x + Math.cos(a) * .9, e.z + Math.sin(a) * .9, Math.cos(a), Math.sin(a), spd, this.dmg(k), this.col, false, 1.2, false, undefined, '必殺', e.d.id, this.lk); }
  // ---- 型 ----
  pattern(p: Pat, first: boolean, dt = 0, h = 0) { const W = this.W, e = this.e!, H = W.hero, R = W.room; const hard = ((e as any).dtN || 1) > 1 ? 1 : 0; const rx = (a: number) => R.x0 + 1 + a * (R.x1 - R.x0 - 2), rz = (a: number) => R.z0 + 1 + a * (R.z1 - R.z0 - 1);
    if (first) { 
      if (p === 'cross') { for (const r of [0, Math.PI / 2]) this.rect(e.x, e.z, 40, 2.2, this.ang + r, 1); this.W.after(1.3, () => { if (this.on) for (const r of [Math.PI / 4, -Math.PI / 4]) this.rect(e.x, e.z, 40, 2.2, this.ang + r, 1); }); }
      if (p === 'lanes') { const n = 6, gap = (hash(e.d.id) + this.seg) % n; for (let i = 0; i < n; i++) if (i !== gap) this.rect(rx((i + .5) / n), (R.z0 + R.z1) / 2 + .5, (R.x1 - R.x0 - 2) / n - .1, R.z1 - R.z0 + 2, 0, 1.2); this.W.after(1.5, () => { if (!this.on) return; const g2 = (gap + 3) % n; for (let i = 0; i < n; i++) if (i !== g2) this.rect(rx((i + .5) / n), (R.z0 + R.z1) / 2 + .5, (R.x1 - R.x0 - 2) / n - .1, R.z1 - R.z0 + 2, 0, 1); }); }
      if (p === 'checker') { const c = 3, nx = Math.ceil((R.x1 - R.x0) / c), nz = Math.ceil((R.z1 - R.z0 + 2) / c); for (const ph of [0, 1]) this.W.after((ph * 1300) / 1000, () => { if (!this.on) return; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if ((i + j) % 2 === ph) this.rect(R.x0 + (i + .5) * c, R.z0 + (j + .5) * c, c - .1, c - .1, 0, .95); }); }
      if (p === 'safe') { const sx = Math.max(R.x0 + 3, Math.min(R.x1 - 3, H.x + (Math.random() - .5) * 8)), sz = Math.max(R.z0 + 3, Math.min(R.z1 - 1, H.z + (Math.random() - .5) * 5)), sr = 2.3 - hard * .3; this.ann(sx, sz, sr, 40, 1.6); this.ult?.mark(0, sr * 2, sr * 2, sx, sz, 0, 1.6, { safe: true }); }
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
