import * as THREE from 'three';
import { Assets } from '../engine/assets';
import { Actor } from '../engine/sprite';
import { FX } from '../engine/fx';
import { Renderer } from '../engine/renderer';
import { Input } from '../engine/input';
import { Room, AABB } from '../engine/field';
import { VS, TELE_FS } from '../engine/shaders';
import { WEAPONS, Weapon, Step, ENEMIES, EnemyDef } from './data';
import { stats } from './stats';
import { Save } from './save';
import { Sfx } from '../engine/audio';

export type Stats = ReturnType<typeof stats>;
const tmp = new THREE.Vector3();
function heroAnims() { const L = Assets.sheets.hero.layout!; const A: Record<string, [number, number][]> = {}; const ms: Record<string, number> = { idle: 300, walk: 82 };
  for (const k in L) { const nm = k.split('|').pop()!; const base = nm.split('_')[0]; A[k] = L[k].map(c => [c, ms[base] || 90]); } return A; }

export class Hero {
  a: Actor; x = 0; z = 3; vx = 0; vz = 0; fx = 1; fz = 0; hp = 100; maxHp = 100; st: Stats; w: Weapon;
  state: 'free' | 'atk' | 'dodge' | 'hurt' | 'dead' = 'free'; t = 0; step = 0; queued = false; chargeT = 0; charging = false; cur: Step | null = null; hitDone = false; dodgeCd = 0; dodgeN = 0; inv = 0; afterBuf = 0; guts = 0; dir: 'f' | 'b' | 's' = 'f'; walkT = 0; lock = false;
  constructor(public W: World) { this.a = new Actor(Assets.sheets.hero, W.R.scene, .82, heroAnims()); this.st = stats(); this.w = WEAPONS.find(w => w.id === Save.d.weapon) || WEAPONS[0]; this.maxHp = this.hp = this.st.hp; this.guts = this.st.guts; this.a.play(this.w.id + '|idle_f'); }
  setWeapon(id: string) { this.w = WEAPONS.find(w => w.id === id) || WEAPONS[0]; Save.d.weapon = this.w.id; Save.write(); }
  refresh() { const r = this.hp / this.maxHp; this.st = stats(); this.maxHp = this.st.hp; this.hp = Math.max(1, Math.round(this.maxHp * r)); }
  update(dt: number) {
    const W = this.W; this.t += dt; this.dodgeCd -= dt; this.inv -= dt; this.afterBuf -= dt;
    const mv = this.lock ? { x: 0, y: 0 } : Input.move(); const moving = Math.hypot(mv.x, mv.y) > .15;
    if (this.state === 'free') {
      const sp = 6.6 * this.st.spd; this.vx = mv.x * sp; this.vz = mv.y * sp;
      if (moving) { this.fx = mv.x; this.fz = mv.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; }
      if (!this.lock && Input.hit('Space', 'dodge') && (this.dodgeCd <= 0 || (this.st.dodge2 && this.dodgeN < 2))) this.startDodge(mv);
      else if (!this.lock && Input.attackHit()) { this.charging = true; this.chargeT = 0; this.startStep(0); }
    } else if (this.state === 'atk') {
      const cur = this.cur!; const spd = this.w.spd * this.st.aspd * 1.18; const T = cur.dur / spd;
      if (Input.attackHit()) this.queued = true;
      if (this.charging && (Input.down('KeyJ', 'attack') || Input.mouseDown)) { this.chargeT += dt * this.st.chgspd; if (this.chargeT > .2 && Math.random() < .6) W.fx.p.emit({ x: this.x + (Math.random() - .5) * 1.2, y: .2 + Math.random() * 1.4, z: this.z + (Math.random() - .5) * .8, vy: 1.4, c: new THREE.Color(this.w.col), s: .25, life: .5 }); }
      else if (this.charging) { this.charging = false; if (this.chargeT > .38 && this.step === 0) { this.startStep(-1); return; } }
      const lg = (cur.lunge || 0) * this.st.lunge; const p = this.t / T;
      if (p < .5) { this.vx = this.fx * lg * 3.2 / T; this.vz = this.fz * lg * 3.2 / T; } else { this.vx *= .8; this.vz *= .8; }
      if (!this.hitDone && this.t >= cur.hit / spd) { this.hitDone = true; W.heroStrike(this, cur, this.step < 0); }
      if (this.t >= T) { if (this.queued && this.step >= 0 && this.step < 2) { const m2 = Input.move(); if (Math.hypot(m2.x, m2.y) > .2) { this.fx = m2.x; this.fz = m2.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; } this.startStep(this.step + 1); } else if (this.charging && this.step >= 0 && this.chargeT < .38 && (Input.down('KeyJ', 'attack') || Input.mouseDown)) { this.t = T; } else { this.state = 'free'; this.charging = false; } }
    } else if (this.state === 'dodge') {
      const T = .26; const k = 1 - this.t / T; this.vx = this.fx * 17 * k + this.fx * 2.5; this.vz = this.fz * 17 * k + this.fz * 2.5;
      if (Math.random() < .9) W.ghost(this.a, 0x8ad8ff);
      if (this.t >= T) { this.state = 'free'; this.afterBuf = .6; }
    } else if (this.state === 'hurt') { this.vx *= .85; this.vz *= .85; if (this.t > .28) this.state = 'free'; }
    else if (this.state === 'dead') { this.vx = this.vz = 0; }
    // 移動と衝突
    const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; [this.x, this.z] = W.collide(this.x, this.z, nx, nz, .38);
    // アニメ
    if (this.state === 'free') { if (moving) { this.dir = Math.abs(mv.y) > Math.abs(mv.x) * 1.15 ? (mv.y < 0 ? 'b' : 'f') : 's'; this.a.play(this.w.id + '|walk_' + this.dir); } else this.a.play(this.w.id + '|idle_' + this.dir); }
    this.a.update(dt);
    const flip = this.dir === 's' ? this.fx < 0 : false;
    this.a.place(this.x, this.state === 'dodge' ? .05 : 0, this.z, flip);
    this.a.mat.uniforms.uFlash.value = this.inv > 0 && this.state === 'hurt' ? .5 : (this.chargeT > .38 && this.charging ? .25 + .15 * Math.sin(this.t * 30) : 0);
    (this.a.mat.uniforms.uFlashCol.value as THREE.Color).set(this.charging ? this.w.col : 0xffffff);
    this.a.mat.uniforms.uOpacity.value = this.inv > 0 && this.state !== 'dodge' ? (Math.sin(this.t * 40) > 0 ? .55 : 1) : 1;
  }
  startStep(i: number) { const s = i < 0 ? this.w.charge : this.w.steps[i]; this.cur = s; this.step = i; this.state = 'atk'; this.t = 0; this.hitDone = false; this.queued = false; this.dir = this.faceDir(); this.a.play(this.w.id + '|' + s.anim + '_' + this.dir, false, true); this.a.speed = 4 * 90 / (s.dur * 1000 / (this.w.spd * this.st.aspd * 1.18)) ; Sfx.play(i < 0 ? 'charge' : 'swing'); }
  faceDir(): 'f' | 'b' | 's' { return Math.abs(this.fz) > Math.abs(this.fx) * 1.1 ? (this.fz < 0 ? 'b' : 'f') : 's'; }
  startDodge(mv: { x: number; y: number }) { if (Math.hypot(mv.x, mv.y) > .15) { this.fx = mv.x; this.fz = mv.y; const l = Math.hypot(this.fx, this.fz); this.fx /= l; this.fz /= l; } this.state = 'dodge'; this.t = 0; this.inv = .32 * this.st.iframe; this.dodgeN = this.dodgeCd > 0 ? this.dodgeN + 1 : 1; this.dodgeCd = .55 * this.st.dodge; this.dir = this.faceDir(); this.a.play('dodge_' + this.dir, false, true); this.a.speed = 1.3; this.charging = false; Sfx.play('dodge'); }
  hurt(dmg: number, fromX: number, fromZ: number) {
    if (this.inv > 0 || this.state === 'dead') return false; if (Math.random() < this.st.dodgeLuck) { this.W.fx.dmg(this.x, 1.8, this.z, 0, 'hero'); return false; }
    const d = Math.max(1, Math.round(dmg * (1 - this.st.def))); this.hp -= d; this.W.fx.dmg(this.x, 2, this.z, d, 'hero'); this.W.R.shake = .3; this.W.fx.sparks(this.x, 1, this.z, 0xff5070, 10, 5); Sfx.play('hurt');
    if (this.hp <= 0 && this.guts > 0) { this.guts--; this.hp = 1; this.W.fx.pillar(this.x, this.z, 0xffd25a); this.W.ui.toast('不屈 ― 踏みとどまった'); }
    if (this.hp <= 0) { this.hp = 0; this.state = 'dead'; this.t = 0; this.a.play('hurt_' + this.dir); this.W.onHeroDead(); return true; }
    const a = Math.atan2(this.z - fromZ, this.x - fromX); this.vx = Math.cos(a) * 6; this.vz = Math.sin(a) * 6; this.state = 'hurt'; this.t = 0; this.inv = .7; this.a.play('hurt_' + this.dir); this.charging = false; return true; }
}

export class Enemy {
  a: Actor; hp: number; max: number; state: 'spawn' | 'chase' | 'wind' | 'atk' | 'rec' | 'stun' | 'dying' = 'spawn'; t = 0; cd = 1; x: number; z: number; vx = 0; vz = 0; fx = -1; fz = 0; tele: THREE.Mesh | null = null; teleMat: THREE.ShaderMaterial | null = null; tx = 0; tz = 0; hb: THREE.Mesh; hbBg: THREE.Mesh; mist = 0; phase = 0; boss: boolean; atkKind = ''; flyY = 0; memo = 0;
  constructor(public W: World, public d: EnemyDef, x: number, z: number, sheet?: any) {
    this.x = x; this.z = z; this.boss = d.ai === 'boss'; this.max = this.hp = Math.round(d.hp * (1 + W.floor * .12));
    this.a = new Actor(sheet || Assets.sheets[d.sheet], W.R.scene, d.scale || 1); this.a.play('idle'); this.a.mat.uniforms.uEmerge.value = 0; this.a.mat.uniforms.uOpacity.value = 1; if (d.id === 'dummy') { this.state = 'chase'; this.a.mat.uniforms.uEmerge.value = 1; this.cd = 9e9; }
    const bw = Math.max(.8, d.r * 1.8); const bm = (c: number) => new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true });
    this.hbBg = new THREE.Mesh(new THREE.PlaneGeometry(bw, .09), bm(0x1a1020)); this.hb = new THREE.Mesh(new THREE.PlaneGeometry(bw, .07), bm(this.boss ? 0xffb040 : 0xff5d73)); this.hb.geometry.translate(bw / 2, 0, 0); this.hb.position.x = -bw / 2;
    this.hbBg.add(this.hb); this.hbBg.renderOrder = 12; this.hb.renderOrder = 13; this.hbBg.visible = false; if (!this.boss) W.R.scene.add(this.hbBg);
    if (d.id !== 'dummy') { W.fx.mist(x, z, Math.max(.7, d.r * 1.3)); Sfx.play('spawn'); }
  }
  get h() { return this.d.ai === 'flyer' ? 1.1 + Math.sin(this.W.time * 3 + this.x) * .15 : 0; }
  hx0 = NaN; hz0 = NaN;
  update(dt: number) {
    if (this.d.id === 'dummy') { if (isNaN(this.hx0)) { this.hx0 = this.x; this.hz0 = this.z; } this.x = this.hx0; this.z = this.hz0; this.vx = this.vz = 0; this.state = 'chase'; this.hp = 99999; this.a.update(dt); if (this.a.cur === 'hit' && this.a.done) this.a.play('idle'); this.a.place(this.x, 0, this.z, false); const u = this.a.mat.uniforms.uFlash; if (u.value > 0) u.value = Math.max(0, u.value - dt * 6); return; }
    const W = this.W, H = W.hero; this.t += dt; this.cd -= dt; const dx = H.x - this.x, dz = H.z - this.z, dist = Math.hypot(dx, dz) || 1;
    const sp = this.d.spd * (W.floor > 5 ? 1.08 : 1);
    if (this.state === 'spawn') { const p = Math.min(1, this.t / 1.1); this.a.mat.uniforms.uEmerge.value = Math.max(0, (p - .25) / .75); if (p >= 1) { this.state = 'chase'; this.t = 0; this.cd = .4 + Math.random() * .6; } }
    else if (this.state === 'chase') {
      this.fx = dx / dist; this.fz = dz / dist; let want = this.d.ai === 'ranged' ? this.d.range * .7 : this.d.range * .8;
      // プレイヤーの癖を覚えて対策: よく回避する相手には溜めを遅らせる/遠くから撃つ相手には距離を詰める
      if (W.memory.dodgeRate > .5 && this.d.ai !== 'ranged') want *= .85; if (W.memory.ranged && this.d.ai === 'melee') want *= .7;
      let mvx = 0, mvz = 0; if (dist > want) { mvx = this.fx; mvz = this.fz; } else if (this.d.ai === 'ranged' && dist < want * .6) { mvx = -this.fx; mvz = -this.fz; }
      if (this.d.ai === 'flyer') { const s = Math.sin(this.t * 4 + this.x) * .8; mvx += -this.fz * s; mvz += this.fx * s; }
      // 仲間とくっつきすぎない
      for (const o of W.enemies) if (o !== this) { const ox = this.x - o.x, oz = this.z - o.z, od = Math.hypot(ox, oz); if (od < (this.d.r + o.d.r) * 1.2 && od > .01) { mvx += ox / od * .8; mvz += oz / od * .8; } }
      this.vx = mvx * sp; this.vz = mvz * sp; this.a.play(Math.hypot(mvx, mvz) > .1 ? 'walk' : 'idle');
      if (this.cd <= 0 && dist < this.d.range * 1.05) this.startWind();
    } else if (this.state === 'wind') {
      this.vx = this.vz = 0; const T = this.d.wind * (W.memory.dodgeRate > .6 ? 1.25 : 1); if (this.teleMat) this.teleMat.uniforms.uP.value = Math.min(1, this.t / T);
      if (this.atkKind !== 'slam' && this.atkKind !== 'aoe3') { this.fx = dx / dist; this.fz = dz / dist; this.aimTele(); }
      if (this.t >= T) this.release();
    } else if (this.state === 'atk') {
      if (this.atkKind === 'lunge' || this.atkKind === 'dash') { const k = Math.max(0, 1 - this.t / .25); const s2 = this.atkKind === 'dash' ? 16 : 9; this.vx = this.fx * s2 * k; this.vz = this.fz * s2 * k; if (this.atkKind === 'dash') W.ghost(this.a, this.d.col); if (this.t < .25 && Math.hypot(H.x - this.x, H.z - this.z) < this.d.r + .7) { if (H.hurt(this.d.atk * W.dmgScale(), this.x, this.z)) { } } } else { this.vx = this.vz = 0; }
      if (this.t > .35) { this.state = 'rec'; this.t = 0; this.a.play('rec', false, true); }
    } else if (this.state === 'rec') { this.vx *= .8; this.vz *= .8; if (this.t > .45) { this.state = 'chase'; this.t = 0; this.cd = this.d.cd * (.8 + Math.random() * .4); } }
    else if (this.state === 'stun') { this.vx *= .82; this.vz *= .82; if (this.t > .22) { this.state = 'chase'; this.t = 0; } }
    else if (this.state === 'dying') { const p = Math.min(1, this.t / .65); this.a.mat.uniforms.uDissolve.value = p; this.a.mat.uniforms.uFlash.value = Math.max(0, .9 - p * 2); if (p >= 1) { this.dispose(); W.enemies.splice(W.enemies.indexOf(this), 1); } }
    if (this.state !== 'dying' && this.state !== 'spawn') { const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; [this.x, this.z] = W.collide(this.x, this.z, nx, nz, this.d.r * .8); }
    this.a.update(dt); this.a.place(this.x, this.h, this.z, this.fx < 0);
    if (this.a.mat.uniforms.uFlash.value > 0 && this.state !== 'dying') this.a.mat.uniforms.uFlash.value = Math.max(0, this.a.mat.uniforms.uFlash.value - dt * 5);
    if (!this.boss) { this.hbBg.visible = this.hp < this.max && this.state !== 'dying'; this.hbBg.position.set(this.x, this.h + this.a.sheet.ground / 24 * (this.d.scale || 1) + .35, this.z); this.hbBg.quaternion.copy(W.R.cam.quaternion); this.hb.scale.x = Math.max(.001, this.hp / this.max); }
  }
  startWind() {
    const W = this.W; this.state = 'wind'; this.t = 0; this.a.play('wind', false, true); const ai = this.d.ai;
    if (ai === 'ranged') this.atkKind = 'shot'; else if (ai === 'heavy') this.atkKind = 'slam'; else if (ai === 'boss') { this.atkKind = ['slam', 'fan', 'dash', 'aoe3'][this.phase++ % 4]; } else this.atkKind = this.d.id === 'knight' || this.d.id === 'spider' ? 'dash' : 'lunge';
    const mk = (shape: number, w: number, h: number) => { this.teleMat = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uP: { value: 0 }, uShape: { value: shape }, uCol: { value: new THREE.Color(this.d.col).lerp(new THREE.Color(1, .3, .2), .5) } }, vertexShader: VS, fragmentShader: TELE_FS, transparent: true, depthWrite: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.teleMat); m.rotation.x = -Math.PI / 2; m.scale.set(w, h, 1); m.renderOrder = 4; W.R.scene.add(m); W.teles.push(this.teleMat); this.tele = m; };
    if (this.atkKind === 'slam') { mk(0, 5.4 * (this.boss ? 1.4 : 1), 5.4 * (this.boss ? 1.4 : 1)); this.tx = W.hero.x; this.tz = W.hero.z; if (!this.boss) { this.tx = this.x + this.fx * 1.5; this.tz = this.z + this.fz * 1.5; } }
    else if (this.atkKind === 'aoe3') { mk(0, 4, 4); this.tx = W.hero.x; this.tz = W.hero.z; }
    else if (this.atkKind === 'shot' || this.atkKind === 'fan') mk(1, .7, this.d.range);
    else mk(1, this.d.r * 2 + .4, this.atkKind === 'dash' ? 5.5 : 2.2);
    this.aimTele(); Sfx.play('wind');
  }
  aimTele() { const m = this.tele; if (!m) return; if (this.atkKind === 'slam' || this.atkKind === 'aoe3') { m.position.set(this.tx, .05, this.tz); return; } const L = m.scale.y; m.position.set(this.x + this.fx * L / 2, .05, this.z + this.fz * L / 2); m.rotation.set(-Math.PI / 2, 0, -Math.atan2(this.fx, -this.fz) + Math.PI); }
  clearTele() { if (this.tele) { this.tele.parent?.remove(this.tele); this.tele.geometry.dispose(); const i = this.W.teles.indexOf(this.teleMat!); if (i >= 0) this.W.teles.splice(i, 1); this.teleMat!.dispose(); this.tele = null; this.teleMat = null; } }
  release() {
    const W = this.W; this.clearTele(); this.state = 'atk'; this.t = 0; this.a.play('atk', false, true); const col = this.d.col; const dm = this.d.atk * W.dmgScale();
    if (this.atkKind === 'slam' || this.atkKind === 'aoe3') { const r = 2.7 * (this.boss ? 1.4 : 1) * (this.atkKind === 'aoe3' ? .75 : 1); const n = this.atkKind === 'aoe3' ? 3 : 1;
      for (let i = 0; i < n; i++) setTimeout(() => { const x = this.tx + (i ? (Math.random() - .5) * 5 : 0), z = this.tz + (i ? (Math.random() - .5) * 4 : 0); W.fx.shock(x, z, r, col); W.fx.sparks(x, .3, z, col, 16, 6); W.R.shake = Math.max(W.R.shake, .35); if (Math.hypot(W.hero.x - x, W.hero.z - z) < r) W.hero.hurt(dm * 1.2, x, z); Sfx.play('slam'); }, i * 220); }
    else if (this.atkKind === 'shot' || this.atkKind === 'fan') { const n = this.atkKind === 'fan' ? 5 : 1; for (let i = 0; i < n; i++) { const a = Math.atan2(this.fz, this.fx) + (i - (n - 1) / 2) * .22; W.shoot(this.x + this.fx * .6, this.z + this.fz * .6, Math.cos(a), Math.sin(a), 11, dm, col, false, 1); } Sfx.play('shot'); }
    else { Sfx.play('swing'); W.fx.slash(this.x + this.fx * .5, .5, this.z + this.fz * .5, Math.atan2(this.fz, this.fx), 1.6, this.d.r + 1.4, col, .8); }
  }
  hit(dmg: number, crit: boolean, kx: number, kz: number) {
    if (this.state === 'dying' || this.state === 'spawn') return; this.hp -= dmg; this.a.mat.uniforms.uFlash.value = 1; (this.a.mat.uniforms.uFlashCol.value as THREE.Color).set(0xffffff);
    this.W.fx.dmg(this.x, this.h + 1.6, this.z, dmg, crit ? 'crit' : '');
    if (this.d.id === 'dummy') { this.hp = 99999; this.a.play('hit', false, true); this.a.mat.uniforms.uFlash.value = .7; return; }
    if (this.hp <= 0) { this.die(); return; }
    if (!this.boss && this.state !== 'atk') { this.clearTele(); this.state = 'stun'; this.t = 0; this.a.play('stun', false, true); this.vx = kx * 5; this.vz = kz * 5; }
  }
  die() { const W = this.W; this.clearTele(); this.state = 'dying'; this.t = 0; (this.a.mat.uniforms.uEdgeCol.value as THREE.Color).set(this.d.col); W.fx.kill(this.x, this.h, this.z, this.d.col, this.boss || this.d.ai === 'heavy'); this.hbBg.visible = false; Sfx.play(this.boss ? 'bossdown' : 'kill'); W.onKill(this); }
  dispose() { this.a.dispose(); this.clearTele(); this.hbBg.parent?.remove(this.hbBg); }
}

interface Proj { m: THREE.Mesh; x: number; z: number; vx: number; vz: number; dmg: number; col: number; hero: boolean; t: number; pierce: boolean; size: number; hitSet: Set<Enemy>; }
export class World {
  R: Renderer; fx: FX; room!: Room; hero!: Hero; enemies: Enemy[] = []; projs: Proj[] = []; teles: THREE.ShaderMaterial[] = []; time = 0; floor = 1; ui: any; memory = { dodges: 0, hits: 0, dodgeRate: 0, ranged: false, far: 0, near: 0 };
  onKillCb: (e: Enemy) => void = () => { }; onHeroDeadCb: () => void = () => { };
  constructor(R: Renderer, fx: FX, ui: any) { this.R = R; this.fx = fx; this.ui = ui; }
  dmgScale() { return 1 + (this.floor - 1) * .09; }
  collide(ox: number, oz: number, nx: number, nz: number, r: number): [number, number] {
    const R = this.room; nx = Math.max(R.x0 + r, Math.min(R.x1 - r, nx)); nz = Math.max(R.z0 + r, Math.min(R.z1 - r + (R.door?.open ? 0 : 0), nz));
    for (const c of R.cols) { if (nx > c.x0 - r && nx < c.x1 + r && nz > c.z0 - r && nz < c.z1 + r) { const okx = !(ox > c.x0 - r && ox < c.x1 + r && nz > c.z0 - r && nz < c.z1 + r); const okz = !(nx > c.x0 - r && nx < c.x1 + r && oz > c.z0 - r && oz < c.z1 + r); if (okx) nz = oz; else if (okz) nx = ox; else { // もともと箱の中にいた(突進・ノックバック等)→ いちばん近い辺へ押し出す
        const a = nx - (c.x0 - r), b = (c.x1 + r) - nx, cc = nz - (c.z0 - r), d = (c.z1 + r) - nz; const m = Math.min(a, b, cc, d); if (m === a) nx = c.x0 - r - .001; else if (m === b) nx = c.x1 + r + .001; else if (m === cc) nz = c.z0 - r - .001; else nz = c.z1 + r + .001; } } }
    return [nx, nz];
  }
  ghost(a: Actor, col: number) { const g = a.sheet.rects ? a.mesh.geometry.clone() : a.mesh.geometry; const m = a.mat.clone(); m.uniforms.uFlash.value = .65; (m.uniforms.uFlashCol.value as THREE.Color).set(col); m.depthWrite = false; const me = new THREE.Mesh(g, m); me.position.copy(a.mesh.position); me.rotation.copy(a.mesh.rotation); me.renderOrder = 2; this.R.scene.add(me);
    this.fx.add({ t: 0, T: .22, objs: [], up: (f) => { m.uniforms.uOpacity.value = .55 * (1 - f.t / f.T); if (f.t + .02 >= f.T) { me.parent?.remove(me); m.dispose(); } } }); }
  shoot(x: number, z: number, dx: number, dz: number, spd: number, dmg: number, col: number, hero: boolean, size = 1, pierce = false) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.16 * size, 10, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6) })); m.position.set(x, 1, z); this.R.scene.add(m);
    this.projs.push({ m, x, z, vx: dx * spd, vz: dz * spd, dmg, col, hero, t: 0, pierce, size, hitSet: new Set() }); }
  heroStrike(h: Hero, s: Step, charged: boolean) {
    const st = h.st; const a = Math.atan2(h.fz, h.fx); const col = h.w.col; let base = 12 * s.dmg * st.atk * (charged ? st.chg : st.norm) * (h.step === 2 ? st.fin : 1) * (h.afterBuf > 0 ? 1 + st.after : 1);
    const sh = s.shape; const hits: Enemy[] = [];
    const deal = (e: Enemy, mul = 1) => { const crit = Math.random() < st.crit; const d = Math.round(base * mul * (crit ? st.critd : 1) * (.9 + Math.random() * .2)); const kx = e.x - h.x, kz = e.z - h.z, kl = Math.hypot(kx, kz) || 1; e.hit(d, crit, kx / kl, kz / kl); this.fx.sparks(e.x, e.h + .8, e.z, crit ? 0xffd35a : col, crit ? 16 : 9, crit ? 8 : 6); this.fx.hitstop = Math.max(this.fx.hitstop, crit ? .07 : .035); Sfx.play(crit ? 'crit' : 'hit'); hits.push(e); };
    const alive = this.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn');
    if (sh.kind === 'arc') { const r = sh.r * (charged ? st.area : 1); this.fx.slash(h.x, .9, h.z, a, sh.a, r, col, 1.1); for (const e of alive) { const dx = e.x - h.x, dz = e.z - h.z, d = Math.hypot(dx, dz); if (d > r + e.d.r) continue; let da = Math.abs(Math.atan2(dz, dx) - a); if (da > Math.PI) da = 2 * Math.PI - da; if (da < sh.a / 2 + .25) deal(e); } }
    else if (sh.kind === 'line') { const L = sh.len; this.fx.slash(h.x, .9, h.z, a, .5, L, col, 1.2); for (let i = 0; i < 12; i++) this.fx.p.emit({ x: h.x + h.fx * L * i / 12, y: .9, z: h.z + h.fz * L * i / 12, vx: h.fx * 2, vz: h.fz * 2, c: new THREE.Color(col), s: .45, life: .25 }); for (const e of alive) { const dx = e.x - h.x, dz = e.z - h.z; const along = dx * h.fx + dz * h.fz, perp = Math.abs(-dx * h.fz + dz * h.fx); if (along > -.3 && along < L + e.d.r && perp < sh.w / 2 + e.d.r) deal(e); } }
    else if (sh.kind === 'ring') { const r = sh.r * st.area; this.fx.slash(h.x, .9, h.z, a, Math.PI * 2, r, col, 1.1); this.fx.shock(h.x, h.z, r, col); for (const e of alive) if (Math.hypot(e.x - h.x, e.z - h.z) < r + e.d.r) deal(e); }
    else if (sh.kind === 'aoe') { const r = sh.r * st.area; const x = h.x + h.fx * sh.ahead, z = h.z + h.fz * sh.ahead; this.fx.shock(x, z, r, col); this.fx.sparks(x, .4, z, col, 24, 7); for (let i = 0; i < 20; i++) this.fx.p.emit({ x: x + (Math.random() - .5) * r, y: .2, z: z + (Math.random() - .5) * r, vy: 3 + Math.random() * 4, c: new THREE.Color(col), s: .4, life: .6 }); if (s.shock) this.R.shake = Math.max(this.R.shake, .35); for (const e of alive) if (Math.hypot(e.x - x, e.z - z) < r + e.d.r) deal(e); }
    else if (sh.kind === 'proj') { const n = sh.n || 1; for (let i = 0; i < n; i++) { const aa = a + (i - (n - 1) / 2) * (sh.spread || 0); this.shoot(h.x + Math.cos(aa) * .6, h.z + Math.sin(aa) * .6, Math.cos(aa), Math.sin(aa), sh.spd, base, col, true, sh.size || 1, !!sh.pierce); } }
    if (s.multi && hits.length) for (let k = 1; k < s.multi; k++) setTimeout(() => { for (const e of hits) if (e.state !== 'dying') deal(e, .5); }, k * 90);
    if (s.shock && sh.kind !== 'aoe') { this.fx.shock(h.x + h.fx * 1.5, h.z + h.fz * 1.5, 2.2, col); this.R.shake = Math.max(this.R.shake, .25); }
    // 戦い方を覚える(遠距離武器か)
    this.memory.ranged = ['bow', 'gadget', 'staff'].includes(h.w.id);
  }
  onKill(e: Enemy) { this.onKillCb(e); }
  onHeroDead() { this.onHeroDeadCb(); }
  update(dt: number) {
    this.time += dt; for (const m of this.teles) m.uniforms.uT.value = this.time;
    this.hero.update(dt); for (const e of [...this.enemies]) e.update(dt);
    for (let i = this.projs.length - 1; i >= 0; i--) { const p = this.projs[i]; p.t += dt; p.x += p.vx * dt; p.z += p.vz * dt; p.m.position.set(p.x, 1, p.z); this.fx.p.emit({ x: p.x, y: 1, z: p.z, c: new THREE.Color(p.col), s: .3 * p.size, life: .22 }); let dead = p.t > 2.2 || p.x < this.room.x0 || p.x > this.room.x1 || p.z < this.room.z0 || p.z > this.room.z1 + 1;
      for (const c of this.room.cols) if (p.x > c.x0 && p.x < c.x1 && p.z > c.z0 && p.z < c.z1) dead = true;
      if (p.hero) { for (const e of this.enemies) { if (e.state === 'dying' || e.state === 'spawn' || p.hitSet.has(e)) continue; if (Math.hypot(e.x - p.x, e.z - p.z) < e.d.r + .25 * p.size) { p.hitSet.add(e); const crit = Math.random() < this.hero.st.crit; const d = Math.round(p.dmg * (crit ? this.hero.st.critd : 1)); e.hit(d, crit, p.vx / 20, p.vz / 20); this.fx.sparks(p.x, 1, p.z, p.col, 10, 5); Sfx.play('hit'); if (!p.pierce) { dead = true; break; } } } }
      else if (Math.hypot(this.hero.x - p.x, this.hero.z - p.z) < .5) { if (this.hero.hurt(p.dmg, p.x - p.vx, p.z - p.vz)) dead = true; else if (this.hero.state === 'dodge') this.memory.dodges++; }
      if (dead) { this.fx.sparks(p.x, 1, p.z, p.col, 6, 3); p.m.parent?.remove(p.m); p.m.geometry.dispose(); (p.m.material as THREE.Material).dispose(); this.projs.splice(i, 1); } }
    this.memory.dodgeRate = this.memory.dodgeRate * .999 + (this.hero.state === 'dodge' ? .001 : 0) * 30;
    for (const f of this.room.anim) f(this.time, dt);
  }
  clearEntities() { for (const e of this.enemies) e.dispose(); this.enemies = []; for (const p of this.projs) { p.m.parent?.remove(p.m); } this.projs = []; }
}
export type { AABB };
