import { heroPose } from './battlefx';
import { dodgeStats } from './dodge';
import { damp } from './damp';
import { rmObj } from '../engine/dispose';
import { famOfCol } from '../engine/forms';
import { impactForm } from '../engine/erupt';
import { foeShot, lookCol } from './foefx';
import * as SO from '../engine/solid';
import type { Look } from '../engine/solid';
import { BossTurn } from './bossturn';
import * as THREE from 'three';
import { Assets } from '../engine/assets';
import { Actor } from '../engine/sprite';
import { FX } from '../engine/fx';
import { Renderer } from '../engine/renderer';
import { Input } from '../engine/input';
import { Room, AABB } from '../engine/field';
import { VS, TELE_FS } from '../engine/shaders';
import { WEAPONS, Weapon, Step } from './data';
import { Enemy, EDef, ST_NAME } from './enemy';
export { Enemy };
import { Save } from './save';
import { Sfx, wsnd, stepSe } from '../engine/audio';
import { Build } from './build';
import { Combat } from './combat';
import { Skills } from './skills';
import { Ach } from './ach';
import { startSwing, swingImpact } from './swing';

export function fullStats(w: string) { return Build.stats(w) as Record<string, number> & { atk: number; crit: number; critd: number; hp: number; def: number; spd: number; dodge: number; iframe: number; ddist: number; chg: number; chgspd: number; area: number; sp: number; norm: number; aspd: number; lunge: number; fin: number; regen: number; guts: number; after: number; dodge2: number; luck: number; dodgeLuck: number; pet: number; cdr: number; reach: number; atkMove: number; gauge: number }; }
export type Stats = ReturnType<typeof fullStats>;

function heroAnims() { const S: any = Assets.sheets.hero, L = S.layout!; const A: Record<string, [number, number][]> = {}; for (const k in L) A[k] = L[k].map((c: number) => [c, S.ms?.[k] || 90]); return A; }
const HOPS = new Set(['vault', 'hop', 'float', 'glide', 'twirl', 'reap']), ROLLS = new Set(['roll', 'heavy', 'quake', 'ink', 'chain']); const DUSTC = new THREE.Color(.72, .66, .6);

export class Hero {
  a: Actor; x = 0; z = 3; vx = 0; vz = 0; fx = 1; fz = 0; hp = 100; maxHp = 100; st: Stats; w: Weapon;
  state: 'free' | 'atk' | 'dodge' | 'hurt' | 'dead' = 'free'; t = 0; step = 0; queued = false; chargeT = 0; charging = false; cur: Step | null = null; hitDone = false; dodgeCd = 0; dodgeN = 0; inv = 0; afterBuf = 0; guts = 0; dir: 'f' | 'b' | 's' = 'f'; walkT = 0; lock = false; sts: Record<string, number> = {}; stTick = 0; petShield = 0; buffAtk = 0; buffT = 0; guardT = 0; mv: { x0: number; z0: number; x1: number; z1: number; t: number; T: number; jump: boolean } | null = null; poseT = 0;
  constructor(public W: World) { this.a = new Actor(Assets.sheets.hero, W.R.scene, .82, heroAnims()); this.w = WEAPONS[0]; this.st = fullStats('sword'); if (Save.d.weapon !== 'sword') this.setWeapon(Save.d.weapon); this.maxHp = this.hp = this.st.hp; this.guts = this.st.guts; this.a.play(this.w.id + '|idle_f'); this.applySkin(); }
  // 着せ替え: 服と髪型の絵をまるごと読みなおす
  async reloadOutfit() { const keep = this.w.id; delete (Assets.sheets as any).hero; await Assets.heroBase(); const sc = this.W.R.scene; this.a.dispose(); this.a = new Actor(Assets.sheets.hero, sc, .82, heroAnims()); await this.ensureWeapon(keep); this.a.anims = heroAnims(); this.a.play(keep + '|idle_' + this.dir); this.applySkin(); }
  applySkin() { const k = Ach.skin().hue; (this.a.mat.uniforms.uHue.value as THREE.Vector4).set(k[0], k[1], k[2], k[3]); }
  get col() { return Ach.wcol(this.w.id, this.w.col); }
  // 塔で見つけた武器の動きは、持ち替えるときに読み込む
  // 共通の動き(技の発動・勝利・起き上がり)を少しの間見せる
  pose(name: string, T: number) { const k = name + '_' + this.dir; if (!this.a.anims[k] || this.state !== 'free') return; this.poseT = T; this.anim(k, false, true, T * .92); }
  // 動きを変える。sec を渡すと、その秒数ちょうどで終わる速さにする
  anim(k: string, loop = true, restart = false, sec = 0) { const A = this.a; if (!A.anims[k]) return; if (A.cur === k && !restart) return; A.play(k, loop, restart); A.speed = 1; if (sec > 0) { let m = 0; for (const f of A.anims[k]) m += f[1]; A.speed = m / (sec * 1000); } }
  dust(n: number, vx: number, vz: number, s = 1) { for (let i = 0; i < n; i++) this.W.fx.p.emit({ x: this.x + (Math.random() - .5) * .4, y: .08, z: this.z + (Math.random() - .5) * .2, vx: vx * (.6 + Math.random()) + (Math.random() - .5) * 1.2, vy: .4 + Math.random() * .5, vz: vz * (.6 + Math.random()), c: DUSTC, s: .17 * s, s1: .32 * s, life: .34, drag: 2.8 }); }
  // 途中の動き(回避・技の突進・吹き飛び・構え)をすべて終わらせて、立った姿に戻す
  settle() { if (this.state !== 'dead') this.state = 'free'; this.t = 0; this.mv = null; this.cur = null; this.charging = false; this.chargeT = 0; this.queued = false; this.poseT = 0; this.slide = 0; this.stopT = 0; this.turnT = 0; this.lrT = 0; this.blown = false; this.up = false; this.vx = this.vz = 0; this.a.mesh.visible = true; this.a.mat.uniforms.uFlash.value = 0; this.a.speed = 1; if (this.state !== 'dead') this.a.play(this.w.id + '|idle_' + this.dir); Input.clearBuf(); }
  async ensureWeapon(id: string) { const L = Assets.sheets.hero.layout!; /* 絵が別の画面で読み込み済みでも、動きの一覧は必ず取り直す(取り直さないと歩く絵が見つからず、前転が流れ続ける) */ if (L[id + '|idle_f']) { if (!this.a.anims[id + '|idle_f']) this.a.anims = heroAnims(); return true; } try { await Assets.heroPart(id); this.a.anims = heroAnims(); return true; } catch { return false; } }
  async setWeapon(id: string) { const ok = await this.ensureWeapon(id); if (!ok) id = 'sword'; this.w = WEAPONS.find(w => w.id === id) || WEAPONS[0]; Save.d.weapon = this.w.id; this.refresh(); this.W.skills?.reset(); Save.write(); this.a.play(this.w.id + '|idle_' + this.dir); }
  refresh() { const r = this.hp / this.maxHp; this.st = fullStats(this.w.id); this.maxHp = this.st.hp; this.hp = Math.max(1, Math.round(this.maxHp * r)); }
  update(dt: number) {
    const W = this.W; this.t += dt; this.dodgeCd -= dt; this.inv -= dt; this.afterBuf -= dt; this.tickDodge(dt);
    // 状態異常
    for (const k in this.sts) { this.sts[k] -= dt; if (this.sts[k] <= 0) delete this.sts[k]; } this.buffT -= dt;
    this.stTick -= dt; if (this.stTick <= 0) { this.stTick = .5; const dot = (this.sts.burn ? .02 : 0) + (this.sts.poison ? .015 : 0) + (this.sts.bleed ? .018 : 0); if (dot > 0 && this.state !== 'dead' && this.inv < 20 && !(W as any).test?.god) { const d = Math.max(1, Math.round(this.maxHp * dot)); this.hp = Math.max(this.guts > 0 ? 1 : 0, this.hp - d); this.W.fx.dmg(this.x, 2, this.z, d, 'hero'); if (this.hp <= 0) this.fall(); } }
    const stop = this.sts.root || this.sts.shock || this.sts.freeze;
    const mv0 = this.lock || stop ? { x: 0, y: 0 } : Input.move(); const slow = this.sts.slow ? .55 : 1; const mv = { x: mv0.x * slow, y: mv0.y * slow }; const moving = Math.hypot(mv.x, mv.y) > .12;
    this.guardT -= dt; this.poseT -= dt;
    if (this.enchant) { this.enchant.t -= dt; if (this.enchant.t <= 0) this.enchant = null; else if (Math.random() < .7) { const E = this.enchant; const hx = this.x + this.fx * .5 + (Math.random() - .5) * .5, hz = this.z + this.fz * .5; this.W.fx.p.emit({ x: hx, y: .8 + Math.random() * 1, z: hz, vy: E.elem === 'burn' ? 2.5 : .6, vx: (Math.random() - .5) * .8, c: new THREE.Color(E.col), s: E.elem === 'burn' ? .45 : .3, s1: .05, life: .45, drag: 1 }); } }
    if (this.mv) { const m = this.mv; m.t += dt; const k = Math.min(1, m.t / m.T); const e = 1 - (1 - k) * (1 - k); const nx2 = m.x0 + (m.x1 - m.x0) * e, nz2 = m.z0 + (m.z1 - m.z0) * e; [this.x, this.z] = W.collide(this.x, this.z, nx2, nz2, .38); this.a.update(dt); this.a.place(this.x, m.jump ? Math.sin(k * Math.PI) * 2.6 : .05, this.z, this.dir === 's' ? this.fx < 0 : false); if (k >= 1) { this.mv = null; if (m.jump && m.T > .2) { const s2 = this.w.id + '|' + this.w.steps[2].anim + '_' + this.dir; if (this.a.anims[s2]) { this.anim(s2, false, true, .5); this.a.fi = 4; this.poseT = .28; } } } return; }
    if (!this.lock && this.state !== 'dead' && this.state !== 'hurt') { for (let i = 0; i < 4; i++) if (Input.want('sk' + (i + 1)) && W.skills.tryCast(i)) Input.eat('sk' + (i + 1)); if (Input.want('ougi') && W.skills.canOugi()) { Input.eat('ougi'); W.skills.ougi(); } }
    if (this.state === 'free') {
      const sp = 6.6 * this.st.spd * (this.sts.haste ? 1.22 : 1) * W.skills.buf('spd') * (this.dg.lag > 0 ? .45 : 1); if (!moving && this.slide > 0) { this.slide -= dt; const q = Math.exp(-dt * 26); this.vx *= q; this.vz *= q; } else { this.vx = mv.x * sp; this.vz = mv.y * sp; }
      if (moving) { this.fx = mv.x; this.fz = mv.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; }
      if (!this.lock && Input.want('dodge')) { Input.eat('dodge'); this.tryDodge(mv); }
      else if (!this.lock && this.dg.lag <= 0 && Input.want('attack')) { Input.eat('attack'); this.charging = true; this.chargeT = 0; this.startStep(0); }
    } else if (this.state === 'atk') {
      const cur = this.cur!; const spd = this.w.spd * this.st.aspd * 1.18 * W.skills.buf('aspd'); const T = cur.dur / spd;
      if (Input.want('attack', .3)) { this.queued = true; Input.eat('attack'); } if (!this.lock && (this.hitDone || this.t > T * .3) && Input.want('dodge', .3)) { Input.eat('dodge'); this.tryDodge(Input.move()); return; }
      // 当たったあとは、次の段へすぐつなげる(余韻を待たない)
      if (this.queued && this.hitDone && this.step >= 0 && this.step < 2 && this.t >= Math.max(cur.hit / spd + .05, T * .58)) { const m2 = Input.move(); if (Math.hypot(m2.x, m2.y) > .2) { this.fx = m2.x; this.fz = m2.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; } this.startStep(this.step + 1); return; }
      if (this.charging && !this.sts.silence && (Input.down(Input.K.attack, 'attack') || Input.mouseDown)) { this.chargeT += dt * this.st.chgspd; if (this.chargeT > .2 && Math.random() < .6) W.fx.p.emit({ x: this.x + (Math.random() - .5) * 1.2, y: .2 + Math.random() * 1.4, z: this.z + (Math.random() - .5) * .8, vy: 1.4, c: new THREE.Color(this.w.col), s: .25, life: .5 }); }
      else if (this.charging) { this.charging = false; if (this.chargeT > .38 && this.step === 0) { this.startStep(-1); return; } }
      const lg = (cur.lunge || 0) * this.st.lunge; const p = this.t / T;
      if (p < .5) { this.vx = this.fx * lg * 3.2 / T; this.vz = this.fz * lg * 3.2 / T; } else { this.vx *= damp(.8, dt); this.vz *= damp(.8, dt); } if (this.st.atkMove > 0) { const m3 = Input.move(); this.vx += m3.x * 6.6 * this.st.atkMove; this.vz += m3.y * 6.6 * this.st.atkMove; }
      if (!this.hitDone && this.t >= cur.hit / spd) { this.hitDone = true; W.heroStrike(this, cur, this.step < 0); }
      if (this.t >= T) { if (this.queued && this.step >= 0 && this.step < 2) { const m2 = Input.move(); if (Math.hypot(m2.x, m2.y) > .2) { this.fx = m2.x; this.fz = m2.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; } this.startStep(this.step + 1); } else if (this.charging && this.step === 0 && (Input.down(Input.K.attack, 'attack') || Input.mouseDown)) { this.t = T; /* 押している間は構えたまま溜め続け、離したら溜め攻撃 */ } else { this.state = 'free'; this.charging = false; } }
    } else if (this.state === 'dodge') {
      const G = this.dgs; const T = G.dur; const k = (1 - this.t / T) * G.dist * (.26 / T); const blink = G.style === 'blink'; this.vx = this.fx * 17 * k + this.fx * 2.5; this.vz = this.fz * 17 * k + this.fz * 2.5;
      this.dodgeFx(dt, this.t / T); if (this.t < dt * 1.5) W.stat('dodge', 1);
      if (this.t >= T) { this.state = 'free'; this.afterBuf = G.counter; this.dg.lag = G.lag; this.dg.counter = G.counter; this.a.mesh.visible = true; if (blink) { W.fx.sparks(this.x, 1, this.z, G.col, 14, 4); } if (G.style === 'quake' || G.style === 'heavy') { W.fx.shock(this.x, this.z, 2.2, G.col); W.R.shake = Math.max(W.R.shake, .12); Sfx.play('slam'); } W.skills.trigger('dodge'); }
    } else if (this.state === 'hurt') { this.vx *= damp(.85, dt); this.vz *= damp(.85, dt); const B = this.blown; if (B && this.t > .5 && !this.up) { this.up = true; this.anim('getup_' + this.dir, false, true, .5); } if (B && this.t > .38 && !this.lock && Input.want('dodge', .3)) { Input.eat('dodge'); this.state = 'free'; this.blown = false; this.tryDodge(Input.move()); return; } if (this.t > (B ? 1.0 : .28)) { this.state = 'free'; this.blown = false; } }
    else if (this.state === 'dead') { this.vx = this.vz = 0; }
    // 移動と衝突
    const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; [this.x, this.z] = W.collide(this.x, this.z, nx, nz, .38);
    // アニメ
    if (this.state === 'free' && this.poseT <= 0) this.locomote(dt, moving, mv); else { this.lrT = 0; this.turnT = 0; this.stopT = 0; }
    this.a.update(dt);
    const flip = this.dir === 's' ? this.fx < 0 : false;
    const dk = this.state === 'dodge' ? this.t / this.dgs.dur : 0; const dy = this.state !== 'dodge' ? 0 : this.dgs.style === 'float' || this.dgs.style === 'glide' ? Math.sin(dk * Math.PI) * .9 : this.dgs.style === 'vault' || this.dgs.style === 'hop' ? Math.sin(dk * Math.PI) * 1.4 : .05;
    this.a.place(this.x, dy, this.z, flip); if (this.state === 'dodge' && this.dgs.style === 'blink') this.a.mesh.visible = dk < .15 || dk > .85;
    this.a.mat.uniforms.uFlash.value = this.state === 'hurt' && this.t < .08 ? .75 : (this.chargeT > .38 && this.charging ? .25 + .15 * Math.sin(this.t * 30) : 0);
    (this.a.mat.uniforms.uFlashCol.value as THREE.Color).set(this.charging ? this.w.col : 0xffffff);
    this.a.mat.uniforms.uOpacity.value = this.inv > 0 && this.state !== 'dodge' ? (Math.sin(this.t * 40) > 0 ? .55 : 1) : 1;
  }
  // 歩き・走り: 踏み出し → 走り → 止まる(勢いを足で受ける)。向きを変えるときは体を回す絵を一瞬はさむ
  lrT = 0; turnT = 0; stopT = 0; pdir = ''; pflip = false; pfi = -1; slide = 0; blown = false; up = false;
  locomote(dt: number, moving: boolean, mv: { x: number; y: number }) { const w = this.w.id + '|', A = this.a; const len = Math.hypot(mv.x, mv.y);
    if (moving) { const nd = Math.abs(mv.y) > Math.abs(mv.x) * (this.dir === 's' ? 1.3 : 1.0) ? (mv.y < 0 ? 'b' : 'f') : 's'; const fl = nd === 's' && mv.x < 0; const run = len > .62;
      if (this.lrT > .06 && this.pdir && (nd !== this.pdir || (nd === 's' && fl !== this.pflip)) && this.turnT <= 0) { this.turnT = .055; this.anim(w + 'turn_' + (nd === 'b' || this.pdir === 'b' ? 'b' : nd === 's' && this.pdir === 's' ? 's' : 'f'), false, true); if (run) this.dust(2, -mv.x * 1.5, -mv.y * 1.5); }
      this.dir = nd; this.pdir = nd; this.pflip = fl; this.stopT = 0; if (this.lrT === 0 && run) this.dust(3, -mv.x * 1.6, -mv.y * 1.6); this.lrT += dt; this.turnT -= dt; if (this.turnT > 0) return;
      if (this.lrT < .075 && run) { this.anim(w + 'start_' + this.dir, false); return; }
      const k = w + (run ? 'run_' : 'walk_') + this.dir; if (A.cur !== k) { const keep = /\|(run|walk)_/.test(A.cur) ? A.fi : 2; this.anim(k); if (A.cur === k) { A.fi = keep % A.anims[k].length; A.showCell(A.anims[k][A.fi][0]); } } A.speed = Math.max(.6, Math.min(1.5, Math.hypot(this.vx, this.vz) / (run ? 6.6 : 3)));
      const half = A.anims[k] ? A.anims[k].length / 2 : 5; const st = Math.floor(A.fi / half); if (st !== this.pfi) { this.pfi = st; Sfx.play(stepSe(this.W.stepKind || ''), run ? .8 : .5); if (run) this.dust(1, -mv.x * .7, -mv.y * .7, .85); } return; }
    if (this.lrT > .2 && A.cur.includes('|run_')) { this.stopT = .23; this.slide = .1; this.anim(w + 'stop_' + this.dir, false, true, .23); this.dust(3, this.fx * 1.8, this.fz * 1.8); }
    this.lrT = 0; this.turnT = 0; this.stopT -= dt; if (this.stopT > 0) return;
    if (this.guardT > .2 && A.anims['guard_' + this.dir]) { this.anim('guard_' + this.dir, false); return; }
    const foes = this.W.enemies.some(e => e.d.id !== 'dummy' && e.state !== 'dying' && Math.hypot(e.x - this.x, e.z - this.z) < 9); this.anim(w + (foes ? 'stance_' : 'idle_') + this.dir); }
  // ゆるい自動照準: 向いている方の近い敵へ体を向ける(入力がないときは一番近い敵へ)
  aim() { const mv = Input.move(); const free = Math.hypot(mv.x, mv.y) < .2; let best: any = null, bd = 1e9; for (const e of this.W.enemies) { if (e.state === 'dying' || e.state === 'spawn' || e.state === 'rest' || e.d.id === 'dummy' && false) continue; const dx = e.x - this.x, dz = e.z - this.z, d = Math.hypot(dx, dz); if (d > (free ? 7 : 5.5)) continue; const dot = (dx * this.fx + dz * this.fz) / (d || 1); if (!free && dot < .45) continue; const sc = d - dot * 1.5; if (sc < bd) { bd = sc; best = e; } } if (best) { const dx = best.x - this.x, dz = best.z - this.z, l = Math.hypot(dx, dz) || 1; this.fx = dx / l; this.fz = dz / l; } }
  startStep(i: number) { this.aim(); const s = i < 0 ? this.w.charge : this.w.steps[i]; this.cur = s; this.step = i; this.state = 'atk'; this.t = 0; this.hitDone = false; this.queued = false; this.dir = this.faceDir(); const key = this.w.id + '|' + s.anim + '_' + this.dir; this.a.play(key, false, true); const nF = (Assets.sheets.hero.layout![key] || [0, 0, 0, 0]).length; this.a.speed = nF * 90 / (s.dur * 1000 / (this.w.spd * this.st.aspd * 1.18)); Sfx.play(i < 0 ? 'charge' : wsnd(this.w.id)[0]); { const sp = this.w.spd * this.st.aspd * 1.18 * this.W.skills.buf('aspd'); startSwing(this.W, this, s, i < 0, s.dur / sp, s.hit / sp); } (window as any).TUT?.ev(i < 0 ? 'charge' : 'atk'); }
  // 技ごとの構え: 型に合わせて、斬る・回る・溜める・突き出す の動きを使い分ける
  skillPose(m = 'nova', dur = .45) { if (this.state !== 'free' && this.state !== 'atk') return; this.state = 'free'; this.dir = this.faceDir(); const st = m === 'spin' || m === 'orbit' || m === 'vortex' ? 2 : m === 'dash' || m === 'leap' || m === 'beam' || m === 'line' ? 3 : m === 'multi' || m === 'proj' || m === 'blinkStab' ? 0 : 3;
    this.playStep(st, dur); this.W.fx.p.emit({ x: this.x, y: 1.2, z: this.z, c: new THREE.Color(this.col), s: 1.4, life: .25 }); }
  playStep(st: number, dur: number) { const s = st === 3 ? this.w.charge : this.w.steps[st]; const key = this.w.id + '|' + s.anim + '_' + this.dir; const L = Assets.sheets.hero.layout![key]; if (!L) return; this.a.play(key, false, true); this.a.speed = L.length * 90 / (dur * 1000); this.poseT = dur; }
  enchant: { elem: string; t: number; col: number } | null = null;
  dashTo(x: number, z: number, T: number) { this.mv = { x0: this.x, z0: this.z, x1: x, z1: z, t: 0, T, jump: false }; this.state = 'free'; if (this.poseT <= 0) this.anim('step_' + this.dir, false, true, T * 1.05); }
  leapTo(x: number, z: number, T: number) { this.mv = { x0: this.x, z0: this.z, x1: x, z1: z, t: 0, T, jump: true }; this.inv = Math.max(this.inv, T + .1); this.state = 'free'; if (T > .2) this.anim('jump_' + this.dir, false, true, T * 1.02); }
  faceDir(): 'f' | 'b' | 's' { return Math.abs(this.fz) > Math.abs(this.fx) * 1.1 ? (this.fz < 0 ? 'b' : 'f') : 's'; }
  // ---- 回避: ゲージ(回数)の消費・回復・硬直・反撃 ----
  dg = { cur: 3, delay: 0, lag: 0, counter: 0, deny: 0, just: 0, w: '' };
  get dgs() { return dodgeStats(this.w.id, this.st); }
  tickDodge(dt: number) { const G = this.dgs; const d = this.dg; if (d.w !== this.w.id) { d.w = this.w.id; d.cur = G.n; } d.cur = Math.min(G.n, d.cur); d.delay -= dt; d.lag -= dt; d.counter -= dt; d.deny -= dt; d.just -= dt; if (d.delay <= 0 && d.cur < G.n && this.state !== 'dodge') d.cur = Math.min(G.n, d.cur + dt / G.rech); }
  tryDodge(mv: { x: number; y: number }) { const d = this.dg; if (this.state === 'dodge' || this.state === 'dead' || this.state === 'hurt') return; if (d.cur < 1) { if (d.deny <= 0) { d.deny = .45; Sfx.play('denied'); this.W.fx.dmgText(this.x, 2.6, this.z, '息切れ'); (window as any).TUT?.ev('deny'); } return; } d.cur -= 1; d.delay = this.dgs.delay; this.startDodge(mv); (window as any).TUT?.ev('dodge'); }
  dodgeFx(dt: number, k: number) { const G = this.dgs, W = this.W; const C = new THREE.Color(G.col); if (G.style !== 'blink' && Math.random() < .9) W.ghost(this.a, G.col);
    const em = (n: number, o: any) => { for (let i = 0; i < n; i++) W.fx.p.emit(Object.assign({ x: this.x + (Math.random() - .5) * .8, y: .3 + Math.random() * 1.2, z: this.z + (Math.random() - .5) * .8, c: C, s: .3, life: .4 }, o)); };
    if (G.style === 'shadow') em(2, { c: new THREE.Color(0x2a1a40), s: .5, vy: .5 }); else if (G.style === 'twirl') em(2, { vy: 1.5, vx: (Math.random() - .5) * 3, s: .2, life: .8 }); else if (G.style === 'flash' || G.style === 'glide') em(2, { s: .25, vy: 1 });
    else if (G.style === 'blast' && k < .3) em(3, { x: this.x - this.fx * .6, z: this.z - this.fz * .6, y: .5, c: new THREE.Color(0xffb050), s: .5, life: .3, vx: -this.fx * 4, vz: -this.fz * 4 }); else if (G.style === 'ink') { if (Math.random() < .5) W.fx.ink?.(this.x, .05, this.z, Math.atan2(this.fz, this.fx), .6, .5, 0x0c0c18); }
    else if (G.style === 'reap') em(2, { s: .25, vx: Math.cos(k * 20) * 3, vz: Math.sin(k * 20) * 3 }); else if (G.style === 'chain') em(1, { s: .15, c: new THREE.Color(0xe0e0f0) }); }
  // 敵の攻撃が無敵中に当たった: 見切り(ゲージを少し返し、時間がゆっくりに)
  justDodge() { const d = this.dg; if (d.just > 0) return; d.just = 1.2; d.cur = Math.min(this.dgs.n, d.cur + .5); d.counter = Math.max(d.counter, this.dgs.counter + .4); this.W.fx.dmgText(this.x, 2.8, this.z, '見切り!'); this.W.fx.sparks(this.x, 1.2, this.z, this.dgs.col, 22, 7); this.W.fx.shock(this.x, this.z, 2.6, this.dgs.col); Sfx.play('just'); this.W.stat('just', 1); this.W.skills.trigger('just'); (window as any).TUT?.ev('just'); const G0 = (window as any).GAME; if (G0) G0.slowmo = Math.max(G0.slowmo, .3); }
  startDodge(mv: { x: number; y: number }) { if (Math.hypot(mv.x, mv.y) > .15) { this.fx = mv.x; this.fz = mv.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; } if (this.dgs.style === 'backstep' && Math.hypot(mv.x, mv.y) <= .15) { this.fx = -this.fx; this.fz = -this.fz; } this.state = 'dodge'; this.t = 0; const G = this.dgs; this.inv = G.inv; this.dir = this.faceDir(); this.anim((HOPS.has(G.style) ? 'hop_' : ROLLS.has(G.style) ? 'dodge_' : 'step_') + this.dir, false, true, G.dur * 1.04); this.charging = false; this.cur = null; Sfx.play(G.style === 'blink' ? 'blinkd' : G.style === 'heavy' || G.style === 'quake' || G.style === 'blast' ? 'dodgeh' : G.n >= 4 ? 'dodgel' : 'dodge'); if (G.style === 'blink') this.W.fx.sparks(this.x, 1, this.z, G.col, 14, 4); }
  fall() { if (this.state === 'dead') return; this.hp = 0; this.state = 'dead'; this.t = 0; this.mv = null; this.charging = false; this.blown = false; this.anim('down_' + this.dir, false, true); this.W.onHeroDead(); }
  hurt(dmg: number, fromX: number, fromZ: number, st?: string, dot = false) { const r = this.hurt0(dmg, fromX, fromZ, st, dot); if (r) this.W.bossT?.onHeroHurt(); return r; }
  hurt0(dmg: number, fromX: number, fromZ: number, st?: string, dot = false) {
    if (this.inv > 0 && !dot && this.state === 'dodge') { this.justDodge(); return false; }
    if ((this.inv > 0 && !dot) || this.state === 'dead' || (this.W as any).test?.god) return false;
    if (!dot) this.W.fx.hurtFlash(Math.min(1, dmg / Math.max(1, this.maxHp) * 4));
    if (st && ST_NAME[st]) { const T: Record<string, number> = { burn: 3, poison: 4, bleed: 3, slow: 2.5, root: .8, shock: .6, curse: 5, silence: 4, freeze: .9 }; if (!this.sts[st]) this.W.fx.dmgText(this.x, 2.6, this.z, ST_NAME[st]); this.sts[st] = Math.max(this.sts[st] || 0, T[st] || 2); }
    if (this.guardT > 0 && !dot) { this.W.fx.sparks(this.x, 1.2, this.z, 0xfff2a8, 14, 6); Sfx.play('guard'); return false; }
    { const w = this.w.id, HT = (t: string) => Build.hasTag(w, t); if (HT('fullDef') && this.hp >= this.maxHp) dmg *= .88; if (HT('lowHpDef') && this.hp < this.maxHp * .3) dmg *= .75; if (HT('stillDef') && Math.hypot(this.vx, this.vz) < .5) dmg *= .85; if (HT('petGuard') && (this.W as any).party?.list?.some((c: any) => c.alive && Math.hypot(c.x - this.x, c.z - this.z) < 3.5)) dmg *= .9; if (HT('capDmg')) dmg = Math.min(dmg, this.maxHp * .2 / Math.max(.3, 1 - this.st.def)); }
    dmg *= Math.max(.2, 1 - this.W.skills.buf('df')); if (this.sts.curse) dmg *= 1.3; if (this.petShield > 0) { const s2 = Math.min(this.petShield, dmg); this.petShield -= s2; dmg -= s2; if (dmg <= 0) { this.W.fx.sparks(this.x, 1, this.z, 0x8ad8ff, 6, 4); return false; } }
    if (dot) { const d = Math.max(1, Math.round(dmg * (1 - this.st.def))); this.hp = Math.max(this.guts > 0 ? 1 : 0, this.hp - d); this.W.fx.dmg(this.x, 2, this.z, d, 'hero'); if (this.hp <= 0) this.fall(); return false; } if (Math.random() < this.st.dodgeLuck) { this.W.fx.dmg(this.x, 1.8, this.z, 0, 'hero'); return false; }
    const d = Math.max(1, Math.round(dmg * (1 - this.st.def))); this.hp -= d; this.W.combat.taken(d, 'hero'); this.W.fx.dmg(this.x, 2, this.z, d, 'hero'); this.W.R.shake = Save.d.settings.shake ? .3 : 0; this.W.fx.sparks(this.x, 1, this.z, 0xff5070, 10, 5); Sfx.play('hurt'); if (Save.d.settings.vibrate && navigator.vibrate) try { navigator.vibrate(30); } catch { }
    if (this.hp <= 0 && this.guts > 0) { this.guts--; this.hp = Build.hasTag(this.w.id, 'phoenix') ? Math.round(this.maxHp * .5) : 1; this.W.fx.pillar(this.x, this.z, 0xffd25a); this.W.ui.toast('不屈 ― 踏みとどまった');  this.poseT = 0; this.W.after(.06, () => this.pose('getup', .45));}
    if (this.hp <= 0) { this.fall(); return true; }
    this.W.skills.trigger('hurt'); const a = Math.atan2(this.z - fromZ, this.x - fromX); this.vx = Math.cos(a) * 6; this.vz = Math.sin(a) * 6; this.state = 'hurt'; this.t = 0; this.charging = false; this.up = false; this.blown = d > this.maxHp * .24 && !this.sts.root;
    if (this.blown) { this.inv = 1.45; this.vx *= 1.7; this.vz *= 1.7; const side = Math.abs(this.vx) > Math.abs(this.vz) * .9; this.dir = side ? 's' : 'f'; if (side) { this.fx = -Math.sign(this.vx); this.fz = 0; } this.anim('blow_' + this.dir, false, true, .5); this.W.after(.3, () => { if (this.blown) { this.dust(8, 0, 0, 1.5); Sfx.play('thud', .8); } }); } else { this.inv = .7; this.anim('hurt_' + this.dir, false, true, .29); }
    return true; }
}

interface Proj { style?: string; m: THREE.Mesh; x: number; z: number; vx: number; vz: number; dmg: number; col: number; hero: boolean; t: number; pierce: boolean; size: number; hitSet: Set<Enemy>; st?: string; }
interface Hazard { x: number; z: number; r: number; life: number; t: number; type: string; dmg: number; st?: string; m: THREE.Mesh; tick: number; }
const HF: Record<string, any> = { fire: 'lava', burn: 'lava', poison: 'toxic', curse: 'shadow', silence: 'ink', root: 'thorn', slow: 'water', ice: 'ice', freeze: 'ice', shock: 'bolt', bleed: 'lava' };
const ballG = new THREE.SphereGeometry(.16, 6, 4);
export class World { stepKind = ''; /* 床の材質(足音) */
  bossT = new BossTurn(this); combat = new Combat(); R: Renderer; fx: FX; room!: Room; hero!: Hero; enemies: Enemy[] = []; projs: Proj[] = []; teles: THREE.ShaderMaterial[] = []; time = 0; floor = 1; ui: any; memory = { dodges: 0, hits: 0, dodgeRate: 0, ranged: false, far: 0, near: 0 }; hpMul = 1; atkMul = 1; endless = 0; formMode = false; hazards: Hazard[] = []; summonDef: (base: string) => EDef | null = () => null; skills: Skills; freezeT = 0; hazardFriendly?: (x: number, z: number, r: number, life: number, col: number) => void;
  // ゲーム内の時計で動く予約。一時停止・メニュー中は進まず、部屋を移ると消える(実時間の待ちだと、止めている間に攻撃が当たる)
  timers: { t: number; fn: () => void }[] = []; errN = 0;
  after(sec: number, fn: () => void) { this.timers.push({ t: sec, fn }); }
  tickTimers(dt: number) { if (!this.timers.length) return; const due: (() => void)[] = []; for (let i = 0; i < this.timers.length; i++) { const T = this.timers[i]; T.t -= dt; if (T.t <= 0) { due.push(T.fn); this.timers.splice(i--, 1); } } for (const f of due) this.guard('timer', f); }
  // どれかひとつの処理が失敗しても、ほかの敵や進行を巻きこまない
  guard(what: string, f: () => void) { try { f(); return true; } catch (e) { if (this.errN++ < 20) console.error('[' + what + ']', e); return false; } }
  onKillCb: (e: Enemy) => void = () => { }; onHeroDeadCb: () => void = () => { };
  constructor(R: Renderer, fx: FX, ui: any) { this.R = R; this.fx = fx; this.ui = ui; this.skills = new Skills(this); }
  stat(k: string, v: number) { const c = (Save.d.cnt ||= {}); c[k] = (c[k] || 0) + v; }
  // 技の「分身」: 主人公の絵を半透明にして使う
  makeGhostHero(col: number, sc = 1) { const A = new Actor(Assets.sheets.hero, this.R.scene, .82 * sc, heroAnims()); A.mat.uniforms.uFlash.value = .45; (A.mat.uniforms.uFlashCol.value as THREE.Color).set(col); A.mat.uniforms.uOpacity.value = .7; const w = this.hero.w; let sw = 0;
    return { set: (x: number, z: number, flip: boolean, moving: boolean) => { if (sw > 0) sw -= 1 / 60; else A.play(w.id + '|' + (moving ? 'walk_s' : 'idle_s')); A.update(1 / 60); A.place(x, 0, z, flip); }, swing: () => { sw = .3; A.play(w.id + '|' + w.steps[0].anim + '_s', false, true); A.speed = 2; }, dispose: () => A.dispose() }; }
  dmgScale() { return 1 + (this.floor - 1) * .09; }
  collide(ox: number, oz: number, nx: number, nz: number, r: number): [number, number] {
    const R = this.room; nx = Math.max(R.x0 + r, Math.min(R.x1 - r, nx)); nz = Math.max(R.z0 + r + .7, Math.min(R.z1 - r, nz)); // 奥の壁ぎわは、後ろへ傾いた絵が壁に埋まらないよう少し手前で止める
    for (const c of R.cols) { if (nx > c.x0 - r && nx < c.x1 + r && nz > c.z0 - r && nz < c.z1 + r) { const okx = !(ox > c.x0 - r && ox < c.x1 + r && nz > c.z0 - r && nz < c.z1 + r); const okz = !(nx > c.x0 - r && nx < c.x1 + r && oz > c.z0 - r && oz < c.z1 + r); if (okx) nx = ox; else if (okz) nz = oz; else { // もともと箱の中にいた(突進・ノックバック等)→ いちばん近い辺へ押し出す
        const a = nx - (c.x0 - r), b = (c.x1 + r) - nx, cc = nz - (c.z0 - r), d = (c.z1 + r) - nz; const m = Math.min(a, b, cc, d); if (m === a) nx = c.x0 - r - .001; else if (m === b) nx = c.x1 + r + .001; else if (m === cc) nz = c.z0 - r - .001; else nz = c.z1 + r + .001; } } }
    const C = (R as any).circle; if (C) { const dx = nx - C.cx, dz = nz - C.cz, d = Math.hypot(dx, dz), m = C.r - r - .3; if (d > m) { nx = C.cx + dx / d * m; nz = C.cz + dz / d * m; } }
    return [nx, nz];
  }
  ghost(a: Actor, col: number) { const A: any = a; if (this.time - (A.gT ?? -9) < .05 && this.time >= (A.gT ?? 0)) return; A.gT = this.time; const g = a.sheet.rects ? a.mesh.geometry.clone() : a.mesh.geometry; const m = a.mat.clone(); m.uniforms.uFlash.value = .35; (m.uniforms.uFlashCol.value as THREE.Color).set(col); m.depthWrite = false; const me = new THREE.Mesh(g, m); me.position.copy(a.mesh.position); me.rotation.copy(a.mesh.rotation); me.scale.copy(a.mesh.scale); me.renderOrder = 2; this.R.scene.add(me);
    this.fx.add({ t: 0, T: .22, objs: [], up: (f) => { m.uniforms.uOpacity.value = .34 * (1 - f.t / f.T); if (f.t + .02 >= f.T) { me.parent?.remove(me); m.dispose(); if (g !== a.mesh.geometry) g.dispose(); } } }); }
  shoot(x: number, z: number, dx: number, dz: number, spd: number, dmg: number, col: number, hero: boolean, size = 1, pierce = false, st?: string, src?: string, who?: string, L?: Look) {
    const m = new THREE.Mesh(ballG, new THREE.MeshBasicMaterial({ visible: false })); m.position.set(x, 1, z); this.R.scene.add(m);
    const LL = L || lookCol(col); const F = hero ? SO.flyer(LL, size * .8) : foeShot(LL, size); this.R.scene.add(F.o); (m as any).form = F; F.tick(0, 0, x, z, dx, dz);
    this.projs.push({ m, x, z, vx: dx * spd, vz: dz * spd, dmg, col, hero, t: 0, pierce, size, hitSet: new Set(), st, src: src || (hero ? (this.combat.cur.who === 'hero' ? this.combat.cur.src : '通常攻撃') : undefined), who: who || 'hero', L: LL } as any); }
  // 床に残る危険地帯(炎・毒・呪い…)
  hazard(x: number, z: number, r: number, life: number, type: string, dmg: number, st?: string, L?: Look) { { const f = HF[type] || 'shadow'; SO.ground(() => [x, z], r, life, L && L.f === f ? L : { o: SO.FOBJ[f], f, k: type + x.toFixed(1), h: Math.random(), h2: Math.random(), h3: Math.random(), w: '' }); } const c = { fire: 0xff6a2a, burn: 0xff6a2a, poison: 0x8aff5a, curse: 0xb06aff, silence: 0x9ab0c8, root: 0x6ad07a, slow: 0x6ab8ff, ice: 0x9ae8ff, freeze: 0x9ae8ff, shock: 0xfff070 }[type] || 0xff8a5a;
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: c, visible: false })); this.hazards.push({ x, z, r, life, t: 0, type, dmg, st, m, tick: 0 }); }
  lob(x0: number, z0: number, x1: number, z1: number, T: number, col: number, L: Look, done: () => void) { const F = SO.prop(L, 1.1); const pv = new THREE.Vector3(), dv = new THREE.Vector3(); void col; const m = F.q; m.position.set(x0, 1, z0); let hit = false; const sh = SO.shade(x1, z1, .7); const room = this.room;
    this.fx.add({ t: 0, T, objs: [], up: (f) => { if (hit) return; const k = Math.min(1, f.t / T); pv.copy(m.position); m.position.set(x0 + (x1 - x0) * k, 1 + Math.sin(k * Math.PI) * 3.4 - k * .8, z0 + (z1 - z0) * k); dv.copy(m.position).sub(pv); if (SO.DOWN.has(L.o) && dv.lengthSq() > 1e-6) m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.normalize()); else { m.rotation.x += .16; m.rotation.y += .11; } (sh.material as THREE.MeshBasicMaterial).opacity = .2 + .5 * k; if (Math.random() < .4) SO.trail(L.f, m.position.x, m.position.z, .7); if (f.t + .02 >= T) { F.end(false); SO.rm(sh); (sh.material as THREE.Material).dispose(); hit = true; if (this.room === room) this.after(0, done); } } }); }
  heroStrike(h: Hero, s: Step, charged: boolean) {
    const st = h.st; const a = Math.atan2(h.fz, h.fx); const col = h.col; let base = ((this as any).test?.atk || 1) * 12 * s.dmg * st.atk * (charged ? st.chg : st.norm) * (h.step === 2 ? st.fin : 1) * (h.dg.counter > 0 ? h.dgs.cmul : 1) * (h.buffT > 0 ? 1 + h.buffAtk : 1); if (h.dg.counter > 0) { h.dg.counter = 0; this.fx.dmgText(h.x, 2.4, h.z, '反撃'); }
    const sh = s.shape; const hits: Enemy[] = []; this.weaponFx(h, sh, charged);
    this.combat.attempt('hero'); const srcName = charged ? '溜め攻撃' : base > 0 && h.dg.counter < 0 && (h as any)._ctr ? '反撃' : '通常攻撃'; this.combat.setSrc(srcName);
    const deal = (e: Enemy, mul = 1) => { this.combat.setSrc(srcName); const hw = this.hero.w.id; const crit = Math.random() < st.crit + this.skills.buf('crit') + (charged && Build.hasTag(hw, 'chgCrit') ? .2 : 0) + (Build.hasTag(hw, 'fullHpCrit') && this.hero.hp >= this.hero.maxHp ? .15 : 0); if (crit) this.skills.onCrit(); const d = Math.round(base * mul * this.skills.perkMul(e) * (crit ? st.critd : 1) * (.9 + Math.random() * .2)); const kx = e.x - h.x, kz = e.z - h.z, kl = Math.hypot(kx, kz) || 1; e.hit(d, crit, kx / kl, kz / kl); this.stat('dmg', d); this.fx.sparks(e.x, e.h + .8, e.z, crit ? 0xffd35a : col, crit ? 10 : 5, crit ? 8 : 6); swingImpact(this, h, e.x - kx / kl * .3, e.h * .5 + .8, e.z - kz / kl * .3, kx / kl, kz / kl, crit, charged); Sfx.play(wsnd(h.w.id)[1]); if (crit) Sfx.play('crit'); hits.push(e); if (h.enchant) this.skills.status(e, h.enchant.elem, 1); this.skills.trigger('hit', { e, x: e.x, z: e.z }); };
    const alive = this.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn');
    if (h.step === 2 || charged) this.after(.03, () => this.skills.trigger('final')); if (charged) this.after(.04, () => this.skills.trigger('charge')); if (alive.length) this.skills.trigger('hit2');
    if (sh.kind === 'arc') { const r = sh.r * (charged ? st.area : 1) * st.reach; this.fx.muteSlash = !h.enchant; this.styledSlash(h, a, sh.a, r, col, charged); this.fx.muteSlash = false; for (const e of alive) { const dx = e.x - h.x, dz = e.z - h.z, d = Math.hypot(dx, dz); if (d > r + e.d.r) continue; let da = Math.abs(Math.atan2(dz, dx) - a); if (da > Math.PI) da = 2 * Math.PI - da; if (da < sh.a / 2 + .25) deal(e); } }
    else if (sh.kind === 'line') { const L = sh.len * st.reach; if (h.w.id === 'fist') this.fistHit(h, L, col); for (let i = 0; i < 12; i++) this.fx.p.emit({ x: h.x + h.fx * L * i / 12, y: .9, z: h.z + h.fz * L * i / 12, vx: h.fx * 2, vz: h.fz * 2, c: new THREE.Color(col), s: .45, life: .25 }); for (const e of alive) { const dx = e.x - h.x, dz = e.z - h.z; const along = dx * h.fx + dz * h.fz, perp = Math.abs(-dx * h.fz + dz * h.fx); if (along > -.3 && along < L + e.d.r && perp < sh.w / 2 + e.d.r) deal(e); } }
    else if (sh.kind === 'ring') { const r = sh.r * st.area; this.fx.muteSlash = true; this.styledSlash(h, a, Math.PI * 2, r, col, charged); this.fx.muteSlash = false; this.fx.shock(h.x, h.z, r, col); for (const e of alive) if (Math.hypot(e.x - h.x, e.z - h.z) < r + e.d.r) deal(e); }
    else if (sh.kind === 'aoe') { const r = sh.r * st.area; const x = h.x + h.fx * sh.ahead, z = h.z + h.fz * sh.ahead; this.fx.shock(x, z, r, col); this.fx.sparks(x, .4, z, col, 24, 7); for (let i = 0; i < 20; i++) this.fx.p.emit({ x: x + (Math.random() - .5) * r, y: .2, z: z + (Math.random() - .5) * r, vy: 3 + Math.random() * 4, c: new THREE.Color(col), s: .4, life: .6 }); if (s.shock) this.R.shake = Math.max(this.R.shake, .35); for (const e of alive) if (Math.hypot(e.x - x, e.z - z) < r + e.d.r) deal(e); }
    else if (sh.kind === 'proj') { const n = sh.n || 1; for (let i = 0; i < n; i++) { const aa = a + (i - (n - 1) / 2) * (sh.spread || 0); this.shoot(h.x + Math.cos(aa) * .6, h.z + Math.sin(aa) * .6, Math.cos(aa), Math.sin(aa), sh.spd, base, col, true, sh.size || 1, !!sh.pierce, undefined, undefined, undefined, SO.lookOf('', h.w.id, h.enchant?.elem)); if (h.w.id === 'boomerang') { const q = this.projs[this.projs.length - 1]; q.style = 'ret'; q.pierce = true; } } }
    this.combat.strike(hits.length > 0); if (s.multi && hits.length) { const first = [...new Set(hits)]; /* 当たるたびに hits が増えるので、必ず写しを使う(増え続ける列を回すと止まる) */ for (let k = 1; k < s.multi; k++) this.after(k * .09, () => { for (const e of first) if (e.state !== 'dying') deal(e, .5); }); }
    if (s.shock && sh.kind !== 'aoe') { this.fx.shock(h.x + h.fx * 1.5, h.z + h.fz * 1.5, 2.2, col); this.R.shake = Math.max(this.R.shake, .25); }
    // 戦い方を覚える(遠距離武器か)
    this.memory.ranged = ['bow', 'gadget', 'staff'].includes(h.w.id);
  }
  // 武器ごとの味つけ(墨・風・音符・光・岩…)
  weaponFx(h: Hero, sh: any, charged: boolean) { const id = h.w.id, x = h.x + h.fx * 1.4, z = h.z + h.fz * 1.4; const P = (c: number, n: number, o: any = {}) => { const cc = new THREE.Color(c); for (let i = 0; i < n; i++) this.fx.p.emit(Object.assign({ x: x + (Math.random() - .5) * 2, y: .4 + Math.random() * 1.2, z: z + (Math.random() - .5) * 1.4, vx: h.fx * 3 + (Math.random() - .5) * 2, vy: Math.random() * 2, vz: h.fz * 3 + (Math.random() - .5) * 2, c: cc, s: .2 + Math.random() * .2, life: .6 }, o)); };
    if (id === 'brush') { P(0x14141c, charged ? 40 : 18, { s: .3, life: .9 }); P(0x4a6aff, 6); this.hazardInk(x, z, charged ? 1.8 : 1); }
    else if (id === 'fan') P(0xd8fff0, 24, { vx: h.fx * 9, vz: h.fz * 9, s: .12, life: .4 });
    else if (id === 'katana' || id === 'hero') P(id === 'hero' ? 0xfff0a0 : 0xe8f4ff, 12, { s: .15, life: .35 });
    else if (id === 'hammer' || id === 'axe' || id === 'shield' || id === 'gunlance') { if (sh.kind === 'aoe' || charged) P(0x8a7a6a, 18, { vy: 5, s: .25 }); }
    else if (id === 'bell' || id === 'harp') P(id === 'bell' ? 0xfff0a0 : 0xffc8f0, 10, { vy: 1.5, s: .3, life: 1 });
    else if (id === 'staff' || id === 'tome') { if (charged) this.fx.shock(x, z, 2.4, h.w.col); P(h.w.col, 10, { vy: 2 }); }
    else if (id === 'scythe' || id === 'kusari') P(0xb08aff, 10, { s: .18 });
    else if (id === 'fist') P(0xffa080, 8, { s: .25, life: .3 }); }
  // 武器ごとの振りの軌跡
  styledSlash(h: Hero, a: number, arc: number, r: number, col: number, charged: boolean) { const id = h.w.id, fx = this.fx; const C = (c: number) => new THREE.Color(c);
    if (h.enchant) { const E = h.enchant; fx.slash(h.x, .95, h.z, a, arc, r * 1.08, E.col, 1.4); for (let i = 0; i < 18; i++) { const t = a + (Math.random() - .5) * arc; const rr = r * (.5 + Math.random() * .55); fx.p.emit({ x: h.x + Math.cos(t) * rr, y: .7 + Math.random() * .6, z: h.z + Math.sin(t) * rr, vy: E.elem === 'burn' ? 3 : 1, c: C(E.col), s: .45, s1: .05, life: .6, drag: 1.4 }); } }
    if (id === 'brush') { fx.ink(h.x, .9, h.z, a, arc, r); for (let i = 0; i < 5; i++) { const t = a + (i / 4 - .5) * arc * .8; this.hazardInk(h.x + Math.cos(t) * r * .7, h.z + Math.sin(t) * r * .7, .35 + Math.random() * .35); } for (let i = 0; i < 14; i++) { const t = a + (Math.random() - .5) * arc; const rr = r * (.6 + Math.random() * .4); fx.p.emit({ x: h.x + Math.cos(t) * rr, y: .9, z: h.z + Math.sin(t) * rr, vx: -Math.sin(t) * 3, vy: 1 + Math.random() * 2, vz: Math.cos(t) * 3, c: C(Math.random() < .2 ? 0x5a7aff : 0x0c0c18), s: .25, life: .6, g: 6 }); } return; }
    if (id === 'whip') { fx.slash(h.x, .9, h.z, a, arc, r, col, .8); const tx = h.x + Math.cos(a) * r, tz = h.z + Math.sin(a) * r; fx.sparks(tx, 1, tz, 0xfff2c0, 12, 7); fx.shock(tx, tz, .9, 0xfff2c0); return; }
    if (id === 'scythe') { fx.slash(h.x, .9, h.z, a, arc, r, 0xb08aff, 1.2); fx.slash(h.x, .95, h.z, a, arc * .9, r * .8, 0x3a1a6a, .9); for (let i = 0; i < 10; i++) { const t = a + (Math.random() - .5) * arc; fx.p.emit({ x: h.x + Math.cos(t) * r, y: .7 + Math.random(), z: h.z + Math.sin(t) * r, vy: 1.4, c: C(0xc8a8ff), s: .3, life: .8, drag: 1 }); } return; }
    if (id === 'fan') { for (let k = 0; k < 3; k++) fx.slash(h.x, .8 + k * .25, h.z, a + (k - 1) * .25, arc * .8, r * (.8 + k * .12), k === 1 ? 0xffc8e8 : 0xd8fff0, .7); for (let i = 0; i < 10; i++) { const t = a + (Math.random() - .5) * arc; fx.p.emit({ x: h.x + Math.cos(t) * r * .8, y: 1 + Math.random(), z: h.z + Math.sin(t) * r * .8, vx: Math.cos(t) * 5, vz: Math.sin(t) * 5, vy: .5, c: C(Math.random() < .5 ? 0xffb8d8 : 0xffffff), s: .2, life: .9, drag: 1.2, g: 1 }); } return; }
    if (id === 'axe' || id === 'hammer') { fx.slash(h.x, .9, h.z, a, arc, r, col, 1.3); if (arc < 6) { const tx = h.x + Math.cos(a) * r * .8, tz = h.z + Math.sin(a) * r * .8; fx.shock(tx, tz, 1.4, 0xc8a070); for (let i = 0; i < 16; i++) fx.p.emit({ x: tx + (Math.random() - .5), y: .2, z: tz + (Math.random() - .5), vx: (Math.random() - .5) * 4, vy: 3 + Math.random() * 3, vz: (Math.random() - .5) * 4, c: C(0x8a7458), s: .35, life: .7, g: 10 }); this.R.shake = Math.max(this.R.shake, .18); } return; }
    if (id === 'kusari') { fx.slash(h.x, .9, h.z, a, arc, r, 0xd8e0f0, .9); for (let i = 0; i < 8; i++) { const t = a + (i / 7 - .5) * arc; fx.p.emit({ x: h.x + Math.cos(t) * r, y: 1, z: h.z + Math.sin(t) * r, c: C(0xa8b0c8), s: .22, life: .35 }); } return; }
    if (id === 'hero') { fx.slash(h.x, .9, h.z, a, arc, r * 1.05, 0xfff2a8, 1.5); fx.slash(h.x, .95, h.z, a, arc * .7, r * .8, 0xffffff, 1); for (let i = 0; i < 8; i++) { const t = a + (Math.random() - .5) * arc; fx.p.emit({ x: h.x + Math.cos(t) * r, y: 1 + Math.random() * .5, z: h.z + Math.sin(t) * r, vy: 1.2, c: C(0xfff6c8), s: .35, life: .9, drag: 1 }); } return; }
    if (id === 'umbrella') { fx.slash(h.x, .9, h.z, a, arc, r, 0xff9ac8, 1.1); for (let i = 0; i < 8; i++) { const t = Math.random() * 6.28; fx.p.emit({ x: h.x + Math.cos(t) * r * .6, y: 1.2, z: h.z + Math.sin(t) * r * .6, vy: -1, c: C(0x9ad8ff), s: .2, life: .6, g: 4 }); } return; }
    fx.slash(h.x, .9, h.z, a, arc, r, col, 1.1); }
  fistHit(h: Hero, L: number, col: number) { const x = h.x + h.fx * L * .8, z = h.z + h.fz * L * .8; this.fx.shock(x, z, .8, 0xffd0a0); this.fx.sparks(x, 1, z, 0xffd0a0, 10, 6); for (let i = 0; i < 6; i++) this.fx.p.emit({ x: h.x + h.fx * .5, y: .8 + Math.random() * .6, z: h.z + h.fz * .5, vx: h.fx * 14, vz: h.fz * 14, c: new THREE.Color(0xffffff), s: .15, life: .12, drag: 0 }); }
  hazardInk(x: number, z: number, r: number) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 18), new THREE.MeshBasicMaterial({ color: 0x0a0a14, transparent: true, opacity: .55, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.random() * 6; m.scale.set(1, .6 + Math.random() * .5, 1); m.position.set(x, .03, z); this.R.scene.add(m); this.fx.add({ t: 0, T: 2.5, objs: [], up: (f) => { (m.material as THREE.MeshBasicMaterial).opacity = .55 * (1 - f.t / f.T); if (f.t + .02 >= f.T) { m.parent?.remove(m); m.geometry.dispose(); } } }); }
  onKill(e: Enemy) { this.skills.trigger('kill', { x: e.x, z: e.z }); this.onKillCb(e); }
  onHeroDead() { this.onHeroDeadCb(); }
  update(dt: number) {
    this.time += dt; for (const m of this.teles) m.uniforms.uT.value = this.time;
    this.guard('hero', () => this.hero.update(dt)); this.guard('skills', () => this.skills.update(dt)); this.tickTimers(dt); this.freezeT = Math.min(this.freezeT, 3) - dt; const frozen = this.freezeT > 0 || this.skills.ougiOn || !!(this as any).test?.frz; for (const e of [...this.enemies]) { if (frozen && e.state !== 'dying') { e.a.update(0); continue; } if (!this.guard('enemy ' + e.d.id, () => e.update(dt))) e.recover(); else e.watch(dt); }
    for (let i = this.projs.length - 1; i >= 0; i--) { const p = this.projs[i]; p.t += dt; if (p.style === 'ret' && p.t > .38) { const H = this.hero; const dx = H.x - p.x, dz = H.z - p.z, d = Math.hypot(dx, dz) || 1, sp = Math.hypot(p.vx, p.vz); p.vx += (dx / d * sp - p.vx) * Math.min(1, dt * 7); p.vz += (dz / d * sp - p.vz) * Math.min(1, dt * 7); if (d < .7) p.t = 99; if (p.t > .5) p.hitSet.clear(); }
      if ((p as any).home && p.t < 1.3) { const H = this.hero; const sp = Math.hypot(p.vx, p.vz), want = Math.atan2(H.z - p.z, H.x - p.x), cur = Math.atan2(p.vz, p.vx); let da = want - cur; da -= Math.round(da / (Math.PI * 2)) * Math.PI * 2; const na = cur + Math.max(-1, Math.min(1, da * 3)) * (p as any).home * dt; p.vx = Math.cos(na) * sp; p.vz = Math.sin(na) * sp; }
      p.x += p.vx * dt; p.z += p.vz * dt; p.m.position.set(p.x, 1, p.z); (p.m as any).form?.tick(dt, p.t, p.x, p.z, p.vx, p.vz);  let dead = p.t > (p.style === 'ret' ? 3 : 2.2) || p.x < this.room.x0 || p.x > this.room.x1 || p.z < this.room.z0 || p.z > this.room.z1 + 1;
      for (const c of this.room.cols) if (p.x > c.x0 && p.x < c.x1 && p.z > c.z0 && p.z < c.z1) dead = true;
      if (p.hero) { for (const e of this.enemies) { if (e.state === 'dying' || e.state === 'spawn' || p.hitSet.has(e)) continue; if (Math.hypot(e.x - p.x, e.z - p.z) < e.d.r + .25 * p.size) { p.hitSet.add(e); this.combat.setSrc((p as any).src || this.combat.cur.src, (p as any).who || 'hero'); const crit = Math.random() < this.hero.st.crit; const d = Math.round(p.dmg * (crit ? this.hero.st.critd : 1)); e.hit(d, crit, p.vx / 20, p.vz / 20); this.fx.sparks(p.x, 1, p.z, p.col, 10, 5); Sfx.play('hit'); if (!p.pierce) { dead = true; break; } } } }
      else if ((this as any).party?.projHit(p.x, p.z, .15 * p.size, p.dmg)) dead = true;
      else if (Math.hypot(this.hero.x - p.x, this.hero.z - p.z) < .35 + .15 * p.size) { if (this.hero.hurt(p.dmg, p.x - p.vx, p.z - p.vz, p.st)) dead = true; else if (this.hero.state === 'dodge') this.memory.dodges++; }
      if (dead) { const LL = (p as any).L as Look; SO.bits(p.x, .9, p.z, 4, LL.f, .13 * Math.min(1.8, p.size) + .05, 3, SO.isFlut(LL.o) || LL.f === 'water' ? LL.o : 'rock', .5); (p.m as any).form?.end(); p.m.parent?.remove(p.m); (p.m.material as THREE.Material).dispose(); this.projs.splice(i, 1); } }
    this.memory.dodgeRate = this.memory.dodgeRate * .999 + (this.hero.state === 'dodge' ? .001 : 0) * 30;
    { let nd = 1e9; for (const e of this.enemies) if (e.d.id !== 'dummy' && e.state !== 'dying') nd = Math.min(nd, Math.hypot(e.x - this.hero.x, e.z - this.hero.z)); if (nd < 1e8) { if (nd < 3.2) this.memory.near += dt; else if (nd > 5.5) this.memory.far += dt; } }
    for (let i = this.hazards.length - 1; i >= 0; i--) { const h = this.hazards[i]; h.t += dt; const mt = h.m.material as THREE.MeshBasicMaterial; 
      h.tick -= dt; if (h.tick <= 0 && Math.hypot(this.hero.x - h.x, this.hero.z - h.z) < h.r) { h.tick = .5; this.hero.hurt(h.dmg, h.x, h.z, h.st, true); }
      if (h.t >= h.life) { h.m.parent?.remove(h.m); h.m.geometry.dispose(); mt.dispose(); this.hazards.splice(i, 1); } }
    for (const f of this.room.anim) f(this.time, dt);
  }
  clearEntities() { this.fx.clearAll(); this.timers = []; this.freezeT = 0; this.bossT.reset(); this.skills.clear(); for (const e of this.enemies) e.dispose(); this.enemies = []; for (const h of this.hazards) rmObj(h.m); this.hazards = []; for (const p of this.projs) { (p.m as any).form?.end(); p.m.parent?.remove(p.m); } this.projs = []; }
}
export type { AABB };
