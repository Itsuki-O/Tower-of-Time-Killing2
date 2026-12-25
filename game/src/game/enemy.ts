// 敵: もとの塔の技データ(近接・範囲・弾・光線・投擲・連鎖・瞬間移動・召喚・設置…)を予兆つきで実行する
import { Gimmick } from './gimmick';
import * as THREE from 'three';
import { enemyPose } from './battlefx';
import { foeWind, foeRelease, areaHit, lookFoe } from './foefx';
import { heave } from '../engine/big';
import { teleMesh } from '../engine/tele';
import * as SO from '../engine/solid';
import { inArea, burst, cover, areaOf, shapeOf, isFall, LEAD } from '../engine/area';
import { Assets } from '../engine/assets';
import { Actor } from '../engine/sprite';
import { VS, NOISE } from '../engine/shaders';
import { Sfx, matSe } from '../engine/audio';
import type { Look } from '../engine/solid';
import { damp } from './damp';
import { rmObj } from '../engine/dispose';
import type { World } from './world';

export interface Move { id: string; name?: string; then?: Move; home?: number; kind?: string; shape?: string; len?: number; wid?: number; rad?: number; arc?: number; at?: string; wind: number; range: number; min?: number; cd: number; dmg?: number; kb?: number; rec?: number; dash?: number; dspd?: number; n?: number; spread?: number; spd?: number; life?: number; col?: number; size?: number; multi?: number; ring?: number; step?: number; gap?: number; fan?: number; fanA?: number; behind?: number; push?: number; waves?: number; pat?: string; inner?: number; type?: string; max?: number; buff?: string; amt?: number; hz?: { type: string; r: number; life: number; dmg: number; st?: string }; sig?: string; st?: string; zt?: string; flight?: number; noTele?: number; cols?: number; rows?: number; tcol?: number; }
export interface EDef { id: string; base: string; name: string; sheet: string; hue: number; sat: number; bri: number; hueMode?: string; scale: number; hp: number; atk: number; spd: number; r: number; ai: string; role?: string; moves: Move[]; col: number; sp: number; boss: boolean; tier: number; elem: string; floor: number; kbRes?: number; fly?: boolean; desc?: string; basement?: boolean; shadow?: number; phases?: number; stop?: number; sig?: string; orn?: string; }

// 予兆の床: 0円 1長方形 2扇 3輪
type Tele = { m: THREE.Mesh; mat: THREE.ShaderMaterial; x: number; z: number; shape: number; w: number; h: number; ang: number; r: number; delay: number; };
const ST_NAME: Record<string, string> = { burn: '火傷', poison: '毒', bleed: '出血', slow: '鈍足', root: '拘束', shock: '感電', curse: '呪い', silence: '封印', freeze: '凍結' };
export { ST_NAME };

// 全ての敵(主・お供・地下・果てなき塔も)の体力と攻撃を、少しだけ底上げする
const FOE_UP = 1.07;
// 敵の攻撃と固さの底上げ。固さは層が進むほど少しずつ増え、主はさらに固い(受けるダメージの割合を減らす)
export type FoeState = 'spawn' | 'chase' | 'wind' | 'act' | 'rec' | 'stun' | 'dying' | 'leap' | 'rest';
// 入口の数層はツリーがまだ育っていないので、10層までかけて段階的に効かせる
const ramp = (f: number) => Math.min(1, Math.max(0, f - 1) / 9); // 奥の層ほど一撃が伸びすぎないように抑える(体力の星を取っていれば雑魚8〜9発・主7発ほど耐えられる。100層より先は抑えを増やさない)
const ease = (f: number) => Math.pow(1 + .045 * Math.max(0, Math.min(100, f) - 1), -.6);
// 地下の敵: もとの値は「ツリーがすぐ全部そろう」前提だったので、塔より強いが理不尽ではない所まで下げる
const isDeep = (d: any) => /^(deep_|bg)/.test(d.id || ''); const DEEP_ATK = .56, DEEP_HP = .65; const foeAtk = (f: number) => (1 + .12 * ramp(f)) * ease(f); const foeDef = (floor: number, boss: boolean) => Math.min(.2, (.07 + (boss ? .03 : 0)) * ramp(floor) + .0008 * Math.max(0, floor - 1));
export class Enemy {
  // 一度倒れたら(HPが0になったら)、だれがどう書きかえても「倒れる途中」のまま。起き上がらない・当たらない・ごほうびは一度だけ
  dead = false; private st0: FoeState = 'spawn'; get state(): FoeState { return this.dead ? 'dying' : this.st0; } set state(v: FoeState) { if (!this.dead) this.st0 = v; } def = 0;
  a: Actor; hp: number; max: number; shield = 0; seat = 0; rise = -1; t = 0; x: number; z: number; vx = 0; vz = 0; fx = -1; fz = 0;
  hb: THREE.Mesh; hbBg: THREE.Mesh; boss: boolean; flyY = 0; cds = new Map<string, number>(); gcd = .8; mv: Move | null = null; teles: Tele[] = []; tx = 0; tz = 0; ang = 0; phase = 0; slowT = 0; rootT = 0;
  atkMul: number; spdMul = 1; leapFrom = [0, 0]; leapT = 0; summoned = 0; parentSummon: Enemy | null = null; lastHitT = 0; hx0 = NaN; hz0 = NaN; stunRes = 0; d: EDef;
  constructor(public W: World, d: EDef | any, x: number, z: number, sheet?: any) {
    this.d = d; this.x = x; this.z = z; this.boss = !!d.boss || d.ai === 'boss'; const kf = (f: number) => 1 + .06 * (f - 1) + .0004 * (f - 1) ** 2; const em = W.endless ? kf(W.endless * 1.4) / kf(d.floor || 1) : 1; const am = W.endless ? (5 + .55 * W.endless * 1.4) / (5 + .55 * (d.floor || 1)) : 1;
    const up = d.atk ? FOE_UP : 1; this.max = this.hp = Math.round(d.hp * em * up * (isDeep(d) ? DEEP_HP : 1)); this.atkMul = (d.atk || 8) / 8 * am * up * (d.atk ? foeAtk(W.floor || d.floor || 1) : 1) * (isDeep(d) ? DEEP_ATK : 1); this.def = d.atk ? foeDef(W.floor || d.floor || 1, this.boss) : 0;
    const sh = sheet || (d.sheet === '@hero' ? Assets.sheets.hero : d.sheet === '@exhero' ? (Assets.sheets.exhero || Assets.sheets.hero) : Assets.sheets[d.sheet]) || Assets.sheets.dummy;
    const anims = sh.rects ? heroAnimsFor(sh, d.sheet === '@exhero' ? 'exhero' : 'sword') : undefined;
    this.a = new Actor(sh, W.R.scene, d.scale || .82, anims); this.a.play('idle'); this.a.mat.uniforms.uEmerge.value = 0;
    if (d.hue !== undefined && (d.hue || d.sat !== 1 || d.bri !== 1)) (this.a.mat.uniforms.uHue.value as THREE.Vector4).set(d.hueMode === 'abs' ? (d.hue / 360) : (d.hue / 360), d.sat ?? 1, d.bri ?? 1, d.hueMode === 'abs' ? 2 : 1);
    if (d.sheet === '@hero') (this.a.mat.uniforms.uHue.value as THREE.Vector4).set(.78, .5, .55, 2);
    if (d.id === 'dummy') { this.state = 'chase'; this.a.mat.uniforms.uEmerge.value = 1; }
    const bw = Math.max(.8, d.r * 1.8); const bm = (c: number) => new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true });
    this.hbBg = new THREE.Mesh(new THREE.PlaneGeometry(bw + .06, .12), bm(0x0a0610)); this.hb = new THREE.Mesh(new THREE.PlaneGeometry(bw, .07), bm(d.tier >= 2 ? 0xffb040 : 0xff5d73)); this.hb.geometry.translate(bw / 2, 0, 0); this.hb.position.set(-bw / 2, 0, .001);
    this.hbBg.add(this.hb); this.hbBg.renderOrder = 12; this.hb.renderOrder = 13; this.hbBg.visible = false; if (!this.boss) W.R.scene.add(this.hbBg);
    for (const m of d.moves || []) this.cds.set(m.id, (m.cd || 3) * (.3 + Math.random() * .5));
    if ((this.boss || d.elite) && d.orn) this.ornament(d.orn);
    if (d.id !== 'dummy' && !this.boss) { W.fx.mist(x, z, Math.max(.7, d.r * 1.3) * (this.boss ? 1.6 : 1)); Sfx.play('spawn'); }
  }
  orn: THREE.Group | null = null; ornUp: ((t: number) => void) | null = null;
  // 主の飾り: 光輪・漂う光・冠・光の翼・足もとの紋・炎・浮かぶ破片・回る輪
  ornament(kind: string) { const g = new THREE.Group(); const c = new THREE.Color(this.col); const add = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }); const H = (this.a.sheet.bh ? this.a.sheet.bh * .98 : this.a.sheet.ch * .62) * (this.d.scale || .82) / 24; const items: THREE.Object3D[] = [];
    if (kind === 'halo') { const r = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 6, 28), add); r.rotation.x = Math.PI / 2 - .3; r.position.y = H + .5; g.add(r); items.push(r); }
    if (kind === 'crown') for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.08, .35, 4), add); const a = i / 5 * Math.PI * 2; sp.position.set(Math.cos(a) * .32, H + .45, Math.sin(a) * .32); g.add(sp); items.push(sp); }
    if (kind === 'wings') for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); w.geometry.translate(s * .8, 0, 0); w.position.set(0, H * .7, -.2); w.userData.s = s; g.add(w); items.push(w); }
    if (kind === 'runes' || kind === 'rings') { const r = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.25, 40), add); r.rotation.x = -Math.PI / 2; r.position.y = kind === 'runes' ? .05 : H * .5; g.add(r); items.push(r); if (kind === 'rings') { const r2 = r.clone(); r2.rotation.x = 0; g.add(r2); items.push(r2); } }
    if (kind === 'shards') for (let i = 0; i < 6; i++) { const sh = new THREE.Mesh(new THREE.OctahedronGeometry(.12), add); g.add(sh); items.push(sh); }
    this.W.R.scene.add(g); this.orn = g;
    this.ornUp = (t) => { g.position.set(this.x, this.h, this.z); items.forEach((o, i) => { if (kind === 'shards') { const a = t * 1.5 + i; o.position.set(Math.cos(a) * 1.1, H * .6 + Math.sin(t * 2 + i) * .3, Math.sin(a) * .7); o.rotation.y = t * 3; } else if (kind === 'wings') o.rotation.y = o.userData.s * (.3 + Math.sin(t * 4) * .25); else if (kind === 'runes' || kind === 'rings') o.rotation.z = t * (i ? -.8 : .6); else if (kind === 'halo') o.rotation.z = t; else if (kind === 'crown') o.position.y = H + .45 + Math.sin(t * 3 + i) * .03; });
      if ((kind === 'motes' || kind === 'flames') && Math.random() < .6) this.W.fx.p.emit({ x: this.x + (Math.random() - .5) * 1.6, y: this.h + Math.random() * H, z: this.z + (Math.random() - .5), vy: kind === 'flames' ? 2 : .6, c, s: kind === 'flames' ? .3 : .15, life: .8 }); }; }
  // 主の気分: 挑戦ごとに、好む技の傾向と出だしが変わる(強さは変えない)
  mood = 0; opened = 0; guardT = 0;
  seatH = 0; get h() { return this.state === 'rest' ? this.seatH : this.state === 'leap' ? Math.sin(Math.min(1, this.leapT) * Math.PI) * 3.2 : (this.d.fly ? .9 + Math.sin(this.W.time * 3 + this.x) * .15 : 0); }
  get col() { return this.d.col || 0xffa060; }
  // ---- 毎フレーム ----
  preT = 0;
  late: { T: Tele; t: number; T0: number; f: () => void; cv: boolean }[] = [];
  // 予告の形どおりに、床が割れて技の物が降る(突き出る)
  strike(T: Tele, L: Look, quiet = false) { burst(T.m, L.f, this.boss ? .7 : .55, this.boss ? 1 : .85); if (!quiet) this.W.R.shake = Math.max(this.W.R.shake, this.boss ? .3 : .12); }
  coverOf(T: Tele, L: Look, lead = LEAD) { const A = areaOf(shapeOf(T.m)); if (A < 1.2) return; cover(T.m, L, { lead, cap: this.boss ? 46 : 20, hold: .42 }); }
  later(T: Tele, wait: number, L: Look, f: () => void, cv = true) { this.late.push({ T, t: wait, T0: wait, f, cv }); if (wait <= LEAD && cv) { this.coverOf(T, L, Math.max(.05, wait)); this.late[this.late.length - 1].cv = false; } (T as any).L = L; }
  updLate(dt: number) { for (let i = this.late.length - 1; i >= 0; i--) { const q = this.late[i]; if (this.state === 'dying') { this.dropTele(q.T); this.late.splice(i, 1); continue; } q.t -= dt; q.T.mat.uniforms.uT.value = this.W.time; q.T.mat.uniforms.uP.value = Math.min(1, Math.max(.6, 1 - q.t / 1)); const L = (q.T as any).L as Look; if (q.cv && q.t <= LEAD) { q.cv = false; this.coverOf(q.T, L, Math.max(.05, q.t)); } if (q.t <= 0) { this.late.splice(i, 1); this.strike(q.T, L); q.f(); this.dropTele(q.T); } } }
  dropTele(T: Tele) { T.m.parent?.remove(T.m); T.mat.dispose(); }
  inT(T: Tele, g = .12) { const H = this.W.hero; return inArea(T.m, H.x, H.z, g); }
  update(dt: number) { if (!this.dead && this.hp <= 0 && this.d.id !== 'dummy') this.die(); if (this.late.length) this.updLate(dt); if (this.squash > 0) this.squash = Math.max(0, this.squash - dt);
    if (this.d.id === 'dummy') { if (isNaN(this.hx0)) { this.hx0 = this.x; this.hz0 = this.z; } this.x = this.hx0; this.z = this.hz0; this.vx = this.vz = 0; this.state = 'chase'; this.hp = 99999; this.a.update(dt); if (this.a.cur === 'hit' && this.a.done) this.a.play('idle'); this.a.place(this.x, 0, this.z, false); const u = this.a.mat.uniforms.uFlash; if (u.value > 0) u.value = Math.max(0, u.value - dt * 6); return; }
    if (this.gim && this.state !== 'dying') { const G = this.gim; G.cd -= dt; if (G.vulnT > 0) G.vulnT -= dt; if (G.active) { this.t += dt; G.update(dt); this.a.update(dt); return; } if (this.phase >= 1 && G.cd <= 0 && G.done < 1 + this.phase && this.state === 'chase') { G.start(); return; } }
    const W = this.W, H = W.hero; this.t += dt; this.gcd -= dt; this.slowT -= dt; this.rootT -= dt; for (const [k, v] of this.cds) this.cds.set(k, v - dt);
    const tau = (this as any).taunt; (this as any).tauntT = ((this as any).tauntT || 0) - dt; const TG = tau && tau.alive && (this as any).tauntT > 0 ? tau : H; const dx = TG.x - this.x, dz = TG.z - this.z, dist = Math.hypot(dx, dz) || 1; const sp = this.d.spd * this.spdMul * (this.slowT > 0 ? .5 : 1) * (this.rootT > 0 ? 0 : 1);
    for (const T of this.teles) T.mat.uniforms.uT.value = W.time;
    if (this.state === 'rest') { this.vx = this.vz = 0; this.a.mat.uniforms.uEmerge.value = 1; if (this.rise >= 0) { this.rise += dt; const k = Math.min(1, Math.max(0, (this.rise - .5) / 1.2)); const e = k * k * (3 - 2 * k); this.a.play(this.rise < .5 ? 'sit' : this.a.anims.stand && this.rise < 1.25 ? 'stand' : 'idle', this.rise < .5 || this.rise >= 1.25); this.seatH = this.seat * (1 - e); if (this.rise > .7 && this.rise - dt <= .7) this.z += .5; } else if (this.seat) { this.a.play('sit'); this.seatH = this.seat; } else { this.a.play(this.a.anims.phase && this.d.id === 'roof' ? 'phase' : this.a.anims.sit && this.d.id !== 'roof' ? 'sit' : 'idle'); this.seatH = 0; } }
    else if (this.state === 'spawn') { const p = Math.min(1, this.t / (this.boss ? 1.1 : .65)); this.a.mat.uniforms.uEmerge.value = Math.max(0, (p - .25) / .75); if (p >= 1) { this.state = 'chase'; this.t = 0; this.gcd = .3 + Math.random() * .6; } }
    else if (this.state === 'chase') {
      this.fx = dx / dist; this.fz = dz / dist; const ai = this.d.ai; const M = W.memory;
      this.hunger += dt; if (this.reach < 0) this.reach = Math.max(1, ...(this.d.moves || []).filter(m => !['buff', 'fog', 'summon'].includes(m.kind || '')).map(m => m.range || 3));
      // 立ち止まる距離は、必ず自分の技が届く内側にする(届かない所で止まって何もしない敵をなくす)
      let want = Math.min(ai === 'ranged' ? 6 : ai === 'static' ? 99 : (this.d.stop || 1.4) + this.d.r, Math.max(.7, this.reach * .85));
      if (M.far > M.near * 1.5 && ai !== 'ranged') want *= .8; // 遠くから戦う相手には詰める
      if (M.near > M.far * 1.5 && ai === 'ranged') want = Math.min(want * 1.25, Math.max(.7, this.reach * .9)); // 近づく相手からは距離をとる
      let back = 0; if (this.hunger > 1.8) { // しばらく技を出せていない: いちばん早く使える技に合わせて間合いを取り直す
        let b: Move | null = null, bc = 1e9; for (const m of this.d.moves || []) { const c = Math.max(0, this.cds.get(m.id) ?? 0) + (dist > (m.range || 3) ? .4 : 0); if (c < bc) { bc = c; b = m; } } if (b) { want = Math.max(.7, (b.range || 3) * .8); if (b.min && dist < b.min * 1.1) back = 1; } }
      let mvx = 0, mvz = 0; if (back) { mvx = -this.fx; mvz = -this.fz; } else if (ai !== 'static') { if (dist > want) { mvx = this.fx; mvz = this.fz; } else if (ai === 'ranged' && dist < want * .6) { mvx = -this.fx; mvz = -this.fz; } }
      if (ai === 'flyer' || this.d.fly) { const s = Math.sin(this.t * 3 + this.x) * .9; mvx += -this.fz * s; mvz += this.fx * s; }
      // 役割の連携: 盾役は、撃ち手や支え手と主人公のあいだに立つ。支え手は仲間の後ろへ下がる
      if (!this.boss && dist > this.reach * .95 && this.hunger < 4) { const rl = (this.d as any).role; if (rl === 'tank') { let a: Enemy | null = null, ad = 1e9; for (const o of W.enemies) if (o !== this && o.state !== 'dying' && ((o.d as any).role === 'ranged' || (o.d as any).role === 'support')) { const q = Math.hypot(o.x - this.x, o.z - this.z); if (q < ad) { ad = q; a = o; } } if (a && ad < 9) { const ax = H.x - a.x, az = H.z - a.z, al = Math.hypot(ax, az) || 1; const px = a.x + ax / al * Math.min(2.6, al * .5) - this.x, pz = a.z + az / al * Math.min(2.6, al * .5) - this.z, pl = Math.hypot(px, pz); if (pl > .5) { mvx = mvx * .35 + px / pl * .8; mvz = mvz * .35 + pz / pl * .8; } } } else if (rl === 'support' && dist < 4.5) { mvx = -this.fx * .8; mvz = -this.fz * .8; } }
      if ((this.d as any).elite === 'c') { this.guardT -= dt; if (this.guardT <= 0) { this.guardT = 9; for (const o of W.enemies) if (o !== this && !o.boss && o.state !== 'dying' && Math.hypot(o.x - this.x, o.z - this.z) < 6) { o.shield = Math.max(o.shield, o.max * .14); SO.wreath(() => [o.x, o.z], { o: 'shield', f: 'blade', k: 'elc', h: .4, h2: .3, h3: .2, w: '' }, 5, 1, .9); } } }
      if (W.formMode && !this.boss && dist > 3) { const sd = this.W.enemies.indexOf(this) % 2 ? 1 : -1; mvx += -this.fz * sd * .45; mvz += this.fx * sd * .45; } // 挟みこむように回りこむ
      for (const o of W.enemies) if (o !== this && o.d.id !== 'dummy') { const ox = this.x - o.x, oz = this.z - o.z, od = Math.hypot(ox, oz); if (od < (this.d.r + o.d.r) * 1.2 && od > .01) { mvx += ox / od * .8; mvz += oz / od * .8; } }
      // 柱や段差に引っかかったら、壁ぞいに回りこむ
      if (this.side > 0) { this.side -= dt; const c = Math.cos(1.25 * this.sideD), s = Math.sin(1.25 * this.sideD); const ax = this.fx * c - this.fz * s, az = this.fx * s + this.fz * c; mvx = ax; mvz = az; }
      const l = Math.hypot(mvx, mvz); if (l > 1) { mvx /= l; mvz /= l; } this.wish = Math.min(1, l) * sp;
      this.vx = mvx * sp; this.vz = mvz * sp; this.a.play(l > .1 ? 'walk' : 'idle');
      if (this.gcd <= 0 && !this.boss && this.hunger < 4) { let n = 0; for (const o of W.enemies) if (o.state === 'wind' && !o.boss) n++; if (n >= Math.min(5, 3 + Math.floor((W.floor || 1) / 30))) this.gcd = .12 + Math.random() * .18; }
      if (this.gcd <= 0) { const m = this.pick(dist); if (m) this.startMove(m); else if (this.hunger > 5 && dist > this.reach && !(this.rootT > 0)) this.hopTo(H.x - this.fx * this.reach * .6, H.z - this.fz * this.reach * .6); }
    } else if (this.state === 'wind') {
      this.vx = this.vz = 0; const m = this.mv!; const T = m.wind * (W.memory.dodgeRate > .55 ? 1.2 : 1) * (this.phase >= 2 ? .85 : 1);
      if (this.preT && T - this.t <= LEAD) { this.preT = 0; if (this.teles[0]) this.coverOf(this.teles[0], lookFoe(this, m), Math.max(.05, T - this.t)); } const p = Math.min(1, this.t / T); for (const te of this.teles) te.mat.uniforms.uP.value = Math.min(1, Math.max(0, (this.t - te.delay) / Math.max(.05, T - te.delay)));
      // 近接・光線は途中まで狙いを追う(よく避ける相手には長く追う)
      const track = (m.kind || 'melee') === 'melee' || m.kind === 'beam' || m.kind === 'shot' || m.kind === 'wind';
      if (track && p < (W.memory.dodgeRate > .55 ? .8 : .6)) { this.ang = Math.atan2(dz, dx); this.fx = Math.cos(this.ang); this.fz = Math.sin(this.ang); this.layoutTeles(); }
      if (this.boss && Math.random() < .5) W.fx.p.emit({ x: this.x + (Math.random() - .5) * 2, y: .2 + Math.random() * 2, z: this.z + (Math.random() - .5), vy: 1.5, c: new THREE.Color(m.col || this.col), s: .25, life: .5 });
      if (this.t >= T) this.release();
    } else if (this.state === 'act') {
      const m = this.mv!; if (m.dash) { const k = Math.max(0, 1 - this.t / m.dash); const s2 = 2 * Math.max(.6, (m.len || 2.5) - this.dashF() + .22) / m.dash; this.vx = this.fx * s2 * k; this.vz = this.fz * s2 * k; W.ghost(this.a, m.col || this.col); if (this.t < m.dash) this.meleeCheck(m); else { this.vx = this.vz = 0; } } else { this.vx = this.vz = 0; }
      if (m.then && this.t > Math.max(.18, m.dash || 0)) { this.startMove(m.then); return this.settle(dt); }
      if (this.t > Math.max(.3, m.dash || 0)) { this.state = 'rec'; this.t = 0; this.a.play('rec', false, true); }
    } else if (this.state === 'leap') {
      const m = this.mv!; const fl = m.flight || .6; this.leapT = this.t / fl; const k = Math.min(1, this.leapT); this.x = this.leapFrom[0] + (this.tx - this.leapFrom[0]) * k; this.z = this.leapFrom[1] + (this.tz - this.leapFrom[1]) * k; this.vx = this.vz = 0;
      if (this.leapT >= 1) { this.state = 'rec'; this.t = 0; this.land(m); if (m.then) this.startMove(m.then); }
    } else if (this.state === 'rec') { this.vx *= damp(.8, dt); this.vz *= damp(.8, dt); if (this.t > (this.mv?.rec ?? .5)) { this.state = 'chase'; this.t = 0; this.gcd = (this.boss ? .4 : .7) + Math.random() * .5; } }
    else if (this.state === 'stun') { this.vx *= damp(.82, dt); this.vz *= damp(.82, dt); if (this.t > .22) { this.state = 'chase'; this.t = 0; } }
    else if (this.state === 'dying' && this.boss) { this.bossFall(dt); return; }
    else if (this.state === 'dying') { const hold = this.a.anims.die ? .28 : 0; const p = Math.min(1, Math.max(0, this.t - hold) / (this.boss ? 1.4 : .6)); this.a.mat.uniforms.uDissolve.value = p; this.a.mat.uniforms.uFlash.value = Math.max(0, .9 - this.t * 3.2); if (this.boss && Math.random() < .5) { W.fx.sparks(this.x + (Math.random() - .5) * 2, 1 + Math.random() * 2, this.z, this.col, 4, 5); } if (p >= 1) { this.dispose(); W.enemies.splice(W.enemies.indexOf(this), 1); } }
    this.settle(dt);
  }
  // ---- 止まらないための見張り ----
  hunger = 0; reach = -1; wish = 0; side = 0; sideD = 1; jam = 0; ox = 0; oz = 0; stT = 0; stS = ''; fixes = 0;
  // どの状態も、終わるはずの時間を大きく過ぎたら通常の行動へ戻す。引っかかりも見つけて回りこませる
  watch(dt: number) { if (this.d.id === 'dummy' || this.state === 'dying') return; const W = this.W; const me = this as any;
    if (!isFinite(this.x) || !isFinite(this.z)) { this.x = W.room ? (W.room.x0 + W.room.x1) / 2 : 0; this.z = W.room ? (W.room.z0 + W.room.z1) / 2 : 0; this.recover(); return; }
    if (this.stS !== this.state || this.t < this.stT) { this.stS = this.state; } this.stT = this.t;
    const lim: Record<string, number> = { spawn: 3, wind: (this.mv?.wind || 1) * 1.3 + 1.5, act: (this.mv?.dash || 0) + 2, leap: (this.mv?.flight || .6) + 1.5, rec: (this.mv?.rec ?? .5) + 2, stun: 1.5 }; const L = lim[this.state];
    if (L !== undefined && this.t > L && !(me.breakT > 0) && !this.gim?.active) { this.recover(); return; }
    if (this.state === 'rest' && this.boss && !this.seat && !W.bossT.on) { this.recover(); return; }
    if (me.dturn && !W.bossT.on) me.dturn = false;
    if (this.gim?.active && this.gim.t > 45) { this.gim.stop(); this.recover(); return; }
    if (this.state === 'chase' && this.wish > .4) { const mv = Math.hypot(this.x - this.ox, this.z - this.oz) / Math.max(dt, 1e-4); if (mv < this.wish * .25 && this.rootT <= 0) { this.jam += dt; if (this.jam > .3 && this.side <= 0) { this.jam = 0; this.sideD = Math.random() < .5 ? 1 : -1; this.side = .55 + Math.random() * .4; } } else this.jam = Math.max(0, this.jam - dt); } this.ox = this.x; this.oz = this.z; }
  recover() { if (this.dead) return; this.fixes++; (window as any).__fix = ((window as any).__fix || 0) + 1; this.clearTeles(); this.state = 'chase'; this.t = 0; this.gcd = .4; this.vx = this.vz = 0; this.mv = null; this.a.mesh.visible = true; this.a.mat.uniforms.uEmerge.value = 1; this.a.play('idle'); }
  // 届く所まで跳んで間合いを詰める(攻撃ではない)
  hopTo(x: number, z: number) { [x, z] = this.W.collide(x, z, x, z, this.d.r * .8); this.hunger = 3; this.mv = { id: 'hop', wind: 0, cd: 0, range: 0, flight: .45, rec: .15, hop: 1 } as any; this.leapFrom = [this.x, this.z]; this.tx = x; this.tz = z; this.state = 'leap'; this.t = 0; this.leapT = 0; this.a.play('walk'); }
  // 動いた結果を画面に反映する
  settle(dt: number) { const W = this.W;
    if (this.state !== 'dying' && this.state !== 'spawn' && this.state !== 'leap') { const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; [this.x, this.z] = W.collide(this.x, this.z, nx, nz, this.d.r * .8); }
    this.a.update(dt); this.a.place(this.x, this.h, this.z, this.fx < 0); if (this.state !== 'dying') { const P = enemyPose(this, dt); this.a.mesh.scale.set(P.sx, P.sy, 1); this.a.mesh.position.x += this.fx * P.off; this.a.mesh.position.z += this.fz * P.off; this.a.mesh.rotation.z = P.tilt * (this.fx < 0 ? 1 : -1); } if (this.ornUp && this.state !== 'dying') this.ornUp(W.time);
    if (this.a.mat.uniforms.uFlash.value > 0 && this.state !== 'dying') this.a.mat.uniforms.uFlash.value = Math.max(0, this.a.mat.uniforms.uFlash.value - dt * 5);
    if (!this.boss) { this.hbBg.visible = this.hp < this.max && this.state !== 'dying'; this.hbBg.position.set(this.x, this.h + (this.a.sheet.bh ? this.a.sheet.bh * .98 : this.a.sheet.ch * .62) * (this.d.scale || .82) / 24 + .3, this.z); this.hbBg.quaternion.copy(W.R.cam.quaternion); this.hb.scale.x = Math.max(.001, this.hp / this.max); }
  }
  // ---- 技えらび: 間合い・冷却・相手の癖で重みづけ ----
  pick(dist: number): Move | null {
    const M = this.W.memory; const ok = (this.d.moves || []).filter(m => (this.cds.get(m.id) ?? 0) <= 0 && dist <= (m.range || 3) * 1.05 && (dist >= (m.min || 0) || this.hunger > 4));
    if (!ok.length) return null; let best: Move | null = null, bw = -1;
    for (const m of ok) { const k = m.kind || 'melee'; let w = 1 + Math.random();
      if (M.dodgeRate > .5 && ['aoe', 'strikeRing', 'spikeLine', 'barrage', 'sweepWall'].includes(k)) w += 1.2; // よく避ける → 面で押さえる
      if (M.far > M.near * 1.5 && ['blink', 'leap', 'shot', 'beam'].includes(k)) w += 1.2; // 遠くにいる → 飛びこむ・撃つ
      if (M.near > M.far * 1.5 && ['wind', 'aoe', 'melee'].includes(k)) w += .8;
      if (this.boss && this.mood) { const g = ['melee', 'leap', 'pull', 'wind'].includes(k) ? 1 : ['shot', 'beam', 'barrage', 'lob', 'waves'].includes(k) ? 2 : 3; if (g === this.mood) w += .9; if (this.opened < 2 && g === (this.mood % 3) + 1) w += 1.4; if (this.lastK === m.id) w -= .7; }
      if (k === 'summon' && this.summoned >= (m.max || 3)) w = -1; if (k === 'buff' && this.hp > this.max * .8 && m.buff !== 'shield') w *= .3;
      if (w > bw) { bw = w; best = m; } }
    if (best) { this.opened++; this.lastK = best.id; } return best;
  }
  lastK = '';
  // ---- 予兆の床 ----
  tele(shape: number, w: number, h: number, delay = 0, arc = 1, inner = .6, col?: number, calm = false) {
    const { m, mat } = teleMesh(shape, w, h, calm ? 0x8ad8ff : new THREE.Color(col ?? this.mv?.tcol ?? this.mv?.col ?? this.col).lerp(new THREE.Color(1, .25, .15), .5), { arc, inner, calm }); this.W.R.scene.add(m); const T: Tele = { m, mat, x: 0, z: 0, shape, w, h, ang: 0, r: 0, delay }; this.teles.push(T); return T;
  }
  placeTele(T: Tele, x: number, z: number, ang = 0) { T.x = x; T.z = z; T.ang = ang; T.m.position.set(x, .05, z); T.m.rotation.set(-Math.PI / 2, 0, -ang - Math.PI / 2); }
  layoutTeles() { const m = this.mv!; const k = m.kind || 'melee'; if (k !== 'melee' && k !== 'beam' && k !== 'shot' && k !== 'wind') return; if (k === 'shot') { const n = m.n || 1; this.teles.forEach((T, i) => { const a = this.ang + (i - (n - 1) / 2) * (m.spread || .2); this.placeTele(T, this.x + Math.cos(a) * (.4 + T.h / 2), this.z + Math.sin(a) * (.4 + T.h / 2), a); }); return; } const T = this.teles[0]; if (!T) return;
    if (T.shape === 1) { const L = T.h; this.placeTele(T, this.x + this.fx * L / 2, this.z + this.fz * L / 2, this.ang); } else this.placeTele(T, this.x, this.z, this.ang); }
  shotLen(m: Move) { return Math.min(30, (m.spd || 10) * 2.2); }
  clearTeles() { for (const T of this.teles) this.dropTele(T); this.teles = []; }
  targetPoint(m: Move): [number, number] { const H = this.W.hero; if (m.at === 'self') return [this.x, this.z]; let x = H.x + H.vx * .15, z = H.z + H.vz * .15; const dx = x - this.x, dz = z - this.z, d = Math.hypot(dx, dz) || 1; const R = m.range || 8; if (d > R) { x = this.x + dx / d * R; z = this.z + dz / d * R; } return [x, z]; }
  startMove(m: Move) {
    const W = this.W, H = W.hero; this.hunger = 0; this.mv = m; this.state = 'wind'; this.t = 0; this.a.play('wind', false, true); this.cds.set(m.id, (m.cd || 3) * (this.phase >= 1 ? .82 : 1) * (this.phase >= 2 ? .85 : 1));
    this.ang = Math.atan2(H.z - this.z, H.x - this.x); this.fx = Math.cos(this.ang); this.fz = Math.sin(this.ang); const k = m.kind || 'melee'; const [tx, tz] = this.targetPoint(m); this.tx = tx; this.tz = tz;
    const shp = m.shape === 'cone' ? 2 : m.shape === 'ring' ? 3 : m.shape === 'rect' ? 1 : 0;
    if (k === 'melee') { if (shp === 1) { const T = this.tele(1, m.wid || 1.4, m.len || 2.5); } else if (shp === 2) this.tele(2, (m.len || 3) * 2, (m.len || 3) * 2, 0, m.arc || 1.6); else this.tele(0, (m.rad || 1.8) * 2, (m.rad || 1.8) * 2); this.layoutTeles(); }
    else if (k === 'beam') { this.tele(1, m.wid || 1.4, m.len || 12); this.layoutTeles(); }
    // 弾: 1発ずつ、本当に飛ぶ向きへ線を引く。曲がって追う弾は、出る向きだけを短い破線で知らせる
    else if (k === 'shot') { const n = m.n || 1, w = .7 + .3 * (m.size || .4) * 2.2; for (let i = 0; i < n; i++) this.tele(1, m.home ? .8 : w, m.home ? 2.6 : this.shotLen(m), 0, 1, .6, undefined, !!m.home); this.layoutTeles(); }
    else if (k === 'wind') { this.tele(2, (m.len || 8) * 2, (m.len || 8) * 2, 0, m.arc || 1.6); this.layoutTeles(); }
    else if (k === 'aoe' || k === 'place' || k === 'zoneSt' || k === 'steal' || k === 'leap' || k === 'blink' || k === 'lob' || k === 'shrink' || k === 'boom') {
      const n = m.multi || 1; const r = (m.rad || 1.6) * (k === 'shrink' ? 2.2 : 1);
      for (let i = 0; i < n; i++) { const ox = i ? (Math.random() - .5) * 6 : 0, oz = i ? (Math.random() - .5) * 4 : 0; let x = tx + ox, z = tz + oz; if (k === 'blink' && m.behind) { x = H.x + H.fx * 1.3; z = H.z + H.fz * 1.3; } if (k === 'boom') { x = this.x; z = this.z; } const T = this.tele(shp === 3 ? 3 : 0, r * 2, r * 2, i * .06, 1, m.inner || .6); this.placeTele(T, x, z); }
    }
    else if (k === 'strikeRing') { const n = m.n || 6, R = m.ring || 2.6, r = m.rad || 1.2; let T = this.tele(0, r * 2, r * 2); this.placeTele(T, tx, tz); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; T = this.tele(0, r * 2, r * 2, .05 * i); this.placeTele(T, tx + Math.cos(a) * R, tz + Math.sin(a) * R); } }
    else if (k === 'spikeLine' || k === 'belts' || k === 'pillars') { const fan = k === 'pillars' ? 6 : (m.fan || 1), fa = k === 'pillars' ? Math.PI / 3 : (m.fanA || .4), n = m.n || 7, st = m.step || 1.2, r = m.rad || .9;
      for (let f = 0; f < fan; f++) { const a = (k === 'pillars' ? f * fa : this.ang + (f - (fan - 1) / 2) * fa); for (let i = 1; i <= n; i++) { const T = this.tele(0, r * 2, r * 2, i * (m.gap || .05)); this.placeTele(T, this.x + Math.cos(a) * st * i, this.z + Math.sin(a) * st * i); } } }
    else if (k === 'cross') { for (let i = 0; i < 4; i++) { const a = this.ang + i * Math.PI / 2 + Math.PI / 4; const T = this.tele(1, m.wid || 1.5, m.len || 14); this.placeTele(T, this.x + Math.cos(a) * (m.len || 14) / 2, this.z + Math.sin(a) * (m.len || 14) / 2, a); } }
    else if (k === 'waves') { const n = m.n || 4, R = m.rad || 8; for (let i = 0; i < n; i++) { const r = R * (i + 1) / n; const T = this.tele(3, r * 2, r * 2, i * .12, 1, Math.max(.02, 1 - (R / n) / r * .62)); this.placeTele(T, this.x, this.z); } }
    else if (k === 'pull') { this.tele(2, (m.len || 10) * 2, (m.len || 10) * 2, 0, m.arc || 2.2, .6); this.placeTele(this.teles[0], this.x, this.z, this.ang); }
    else if (k === 'barrage') { const n = m.n || 16; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const T = this.tele(1, .97, 16.5); this.placeTele(T, this.x + Math.cos(a) * (.6 + 8.25), this.z + Math.sin(a) * (.6 + 8.25), a); } }
    else if (k === 'sweepWall') { const cols = m.cols || 6, rows = m.rows || 5; const px = -this.fz, pz = this.fx; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const T = this.tele(0, 1.9, 1.9, r * (m.gap || .2)); const o = (c - (cols - 1) / 2) * 1.8; this.placeTele(T, this.x + this.fx * (2 + r * 1.8) + px * o, this.z + this.fz * (2 + r * 1.8) + pz * o); } }
    else if (k === 'floorfire') { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const T = this.tele(0, 2.4, 2.4); this.placeTele(T, this.x + Math.cos(a) * 2.6, this.z + Math.sin(a) * 2.6); } }
    // 攻撃ではない術(呼ぶ・守る・癒す)は、危険の印にしない
    else if (k === 'summon' || k === 'buff' || k === 'fog') { const T = this.tele(3, 3.2, 3.2, 0, 1, .8, 0x8ad8ff, true); this.placeTele(T, this.x, this.z); }
    else { const T = this.tele(0, 3, 3); this.placeTele(T, tx, tz); }
    { const L = lookFoe(this, m); if ((k === 'pull' || k === 'wind') && isFall(L)) this.preT = 1; else this.preT = 0; }
    foeWind(W, this, m, m.wind * (W.memory.dodgeRate > .55 ? 1.2 : 1) * (this.phase >= 2 ? .85 : 1)); if (m.sig) { this.W.ui.sigCall?.(this.d.name, m.sig, this.col); }
    Sfx.play('wind');
  }
  // ---- 発動 ----
  dmgOf(m: Move) { return (m.dmg ?? 10) * this.atkMul * (this.phase >= 2 ? 1.15 : 1); }
  hurtHero(m: Move, x: number, z: number, mul = 1) { const H = this.W.hero; if (H.hurt(this.dmgOf(m) * mul, x, z, m.st)) { if (m.kb) { const a = Math.atan2(H.z - z, H.x - x); H.vx += Math.cos(a) * m.kb; H.vz += Math.sin(a) * m.kb; } return true; } if (H.state === 'dodge') this.W.memory.dodges++; return false; }
  mt: Tele | null = null;
  dashF() { return this.d.r * .7 + .45; }
  meleeCheck(m: Move) { if (this.t - this.lastHitT < .3 && this.lastHitT > 0) return; const H = this.W.hero; const dx = H.x - this.x, dz = H.z - this.z; let hit = false;
    if (m.dash) { const along = dx * this.fx + dz * this.fz, perp = Math.abs(-dx * this.fz + dz * this.fx); hit = along > -.5 && along < this.dashF() + .1 && perp < (m.wid || 1.4) / 2 + .12; } else hit = !!this.mt && this.inT(this.mt);
    if (hit) { this.lastHitT = this.t; this.hurtHero(m, this.x, this.z); } }
  release() {
    const W = this.W, H = W.hero; const m = this.mv!; const k = m.kind || 'melee'; const col = m.col || this.col; this.a.play('atk', false, true); this.state = 'act'; this.t = 0; this.lastHitT = 0; const L = lookFoe(this, m);
    const teles = this.teles; this.teles = []; { const P = (W as any).party; if (P?.list.length) { const dm = this.dmgOf(m); for (const T of teles) if (k !== 'barrage' && k !== 'shot') P.enemyArea(T.x, T.z, Math.max(.8, (T.w || 2) / 2), dm); if (!teles.length) P.enemyArea(this.x + this.fx * 1.2, this.z + this.fz * 1.2, Math.max(1, (m.len || m.range || 2) * .5), dm); } } foeRelease(W, this, m, teles);
    // now: 予告の形のまま、いま当たる / later: 予告を残し、当たる瞬間に消える
    const used = new Set<Tele>(); const now = (T: Tele, mul = 1, st?: string, cv = false) => { this.strike(T, L); if (cv) this.coverOf(T, L, .05); if (this.inT(T)) return this.hurtHero(st ? { ...m, st } : m, T.shape === 0 ? T.x : this.x, T.shape === 0 ? T.z : this.z, mul); return false; };
    const wait = (T: Tele, s: number, f: () => void, cv = true) => { used.add(T); if (s <= .001) { this.strike(T, L); if (cv) this.coverOf(T, L, .05); f(); used.delete(T); return; } this.later(T, s, L, f, cv); }; const put = (T: Tele) => { if (m.hz) W.hazard(T.x, T.z, T.w / 2, m.hz.life, m.hz.type, m.hz.dmg * this.atkMul, m.hz.st); };
    if (k === 'melee') { Sfx.play('swing'); if (!m.dash) { this.mt = teles[0] || null; if (this.mt) this.strike(this.mt, L, true); this.meleeCheck(m); this.mt = null; } else if (teles[0]) burst(teles[0].m, L.f, .5 + m.dash, .6); }
    else if (k === 'shot') { const n = m.n || 1; for (let i = 0; i < n; i++) { const a = this.ang + (i - (n - 1) / 2) * (m.spread || .2); W.shoot(this.x + Math.cos(a) * .6, this.z + Math.sin(a) * .6, Math.cos(a), Math.sin(a), m.spd || 10, this.dmgOf(m), col, false, (m.size || .4) * 2.2, false, m.st, undefined, undefined, L); if (m.home) (W.projs[W.projs.length - 1] as any).home = m.home; } Sfx.play('shot'); }
    else if (k === 'beam') { W.R.shake = Math.max(W.R.shake, .3); if (teles[0]) now(teles[0]); Sfx.play('shot'); }
    else if (k === 'aoe' || k === 'shrink') { teles.forEach((T, i) => wait(T, i * .07, () => { const r = T.w / 2; if (T.shape === 0) areaHit(W, L, T.x, T.z, r); if (this.inT(T)) this.hurtHero(m, T.x, T.z); Sfx.play('slam'); W.R.shake = Math.max(W.R.shake, this.boss ? .35 : .15); }, T.w > 3.4 || T.shape === 3)); }
    else if (k === 'place' || k === 'zoneSt') { for (const T of teles) { now(T, .6, m.st || m.zt); W.hazard(T.x, T.z, T.w / 2, m.hz?.life || 4, m.hz?.type || m.zt || m.st || 'curse', (m.hz?.dmg || 2) * this.atkMul, m.hz?.st || m.st || m.zt, L); } }
    else if (k === 'lob') { const F = m.flight || .55; teles.forEach((T, i) => { const w = F + i * .08; W.lob(this.x, this.z, T.x, T.z, w, col, L, () => { }); wait(T, w, () => { areaHit(W, L, T.x, T.z, T.w / 2); if (this.inT(T)) this.hurtHero(m, T.x, T.z); put(T); }, T.w > 3.4); }); Sfx.play('shot'); }
    else if (k === 'strikeRing' || k === 'spikeLine' || k === 'belts' || k === 'pillars' || k === 'sweepWall') { teles.forEach(T => wait(T, T.delay, () => { areaHit(W, L, T.x, T.z, T.w / 2, Math.round(T.x * 7)); if (this.inT(T)) this.hurtHero(m, T.x, T.z); put(T); }, false)); Sfx.play('slam'); W.R.shake = Math.max(W.R.shake, .2); }
    else if (k === 'cross') { let hit = false; for (const T of teles) { this.strike(T, L); if (!hit && this.inT(T)) { hit = true; this.hurtHero(m, this.x, this.z); } } W.R.shake = .4; Sfx.play('shot'); }
    else if (k === 'waves') { const cx = this.x, cz = this.z; teles.forEach((T, i) => wait(T, T.delay + i * .12, () => { Sfx.play(matSe(L), .85, (cx - H.x) * .06); if (i === 0) heave(cx, cz, 2, .5); if (this.inT(T)) this.hurtHero(m, cx, cz); W.R.shake = Math.max(W.R.shake, .3); Sfx.play('slam'); })); }
    else if (k === 'pull') { const T = teles[0]; if (T) { if (!isFall(L)) this.coverOf(T, L, .05); this.strike(T, L); if (this.inT(T)) { const dx = H.x - this.x, dz = H.z - this.z, d = Math.hypot(dx, dz) || 1; H.vx -= dx / d * 10; H.vz -= dz / d * 10; this.hurtHero(m, this.x, this.z, .5); } } }
    else if (k === 'barrage') { const n = m.n || 16, wv = m.waves || 2; for (let w = 0; w < wv; w++) W.after(w * .26, () => { if (this.state === 'dying') return; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; /* 何波あっても、予告した筋の上だけを飛ぶ */ W.shoot(this.x, this.z, Math.cos(a), Math.sin(a), 7.5, this.dmgOf(m), col, false, .9, false, undefined, undefined, undefined, L); } Sfx.play('shot'); }); }
    else if (k === 'blink') { const T = teles[0]; const puff = () => { if (this.d.id === 'roof') { W.fx.shock(this.x, this.z, 1.5, 0xf4ecd8); W.fx.sparks(this.x, 1.1, this.z, 0xfff6dc, 14, 4); } else W.fx.mist(this.x, this.z, 1); }; puff(); if (T) { [this.x, this.z] = W.collide(this.x, this.z, T.x, T.z, this.d.r * .8); } puff(); if (T) this.placeTele(T, this.x, this.z); this.ang = Math.atan2(H.z - this.z, H.x - this.x); this.fx = Math.cos(this.ang); this.fz = Math.sin(this.ang); SO.slash(this.x, this.z, this.ang, 6.28, (m.rad || 1.4) + .15, L.f, { w: .45, dur: .2 }); SO.jab(L, this.x, this.z, this.ang, (m.rad || 1.4) + .1, 1.4); if (T) now(T); Sfx.play('swing'); }
    else if (k === 'leap') { const T = teles[0]; this.leapFrom = [this.x, this.z]; this.tx = T ? T.x : H.x; this.tz = T ? T.z : H.z; this.state = 'leap'; this.t = 0; this.leapT = 0; if (T) { this.teles = [T]; used.add(T); T.mat.uniforms.uP.value = 1; const F = m.flight || .6; W.after(Math.max(0, F - LEAD), () => { if (this.state === 'leap' && this.teles[0] === T) this.coverOf(T, L); }); } Sfx.play('dodge'); }
    else if (k === 'wind') { const T = teles[0]; if (T) { if (!isFall(L)) this.coverOf(T, L, .05); this.strike(T, L); if (this.inT(T)) { const dx = H.x - this.x, dz = H.z - this.z, d = Math.hypot(dx, dz) || 1; H.vx += dx / d * (m.push || 8); H.vz += dz / d * (m.push || 8); this.hurtHero(m, this.x, this.z, .5); } } }
    else if (k === 'summon') { const n = m.n || 2; for (let i = 0; i < n && this.summoned < (m.max || 3); i++) { const def = W.summonDef(m.type || 'slime'); if (!def) break; const a = Math.random() * 6.28; const e = new Enemy(W, def, this.x + Math.cos(a) * 2, this.z + Math.sin(a) * 2); e.parentSummon = this; this.summoned++; W.enemies.push(e); } }
    else if (k === 'buff' || k === 'fog') { if (m.buff === 'shield') { for (const o of W.enemies) if (Math.hypot(o.x - this.x, o.z - this.z) < (m.rad || 8)) { o.shield = (m.amt || 30) * this.atkMul; SO.wreath(() => [o.x, o.z], { ...L, o: 'shield', f: 'blade' }, 5, 1, .9); } } else { this.hp = Math.min(this.max, this.hp + this.max * .15); this.spdMul = 1.25; } }
    else if (k === 'floorfire') { for (const T of teles) { now(T, .6, 'burn'); W.hazard(T.x, T.z, 1.2, 5, 'fire', 3 * this.atkMul, 'burn'); } }
    else if (k === 'steal') { const T = teles[0]; if (T && this.inT(T)) this.hp = Math.min(this.max, this.hp + this.max * .06); if (T) { areaHit(W, L, T.x, T.z, T.w / 2); now(T); } }
    else if (k === 'boom') { const T = teles[0]; areaHit(W, L, this.x, this.z, m.rad || 1.8); if (T) now(T); W.R.shake = .3; this.hp = 0; this.die(); }
    else { const T = teles[0]; if (T) { areaHit(W, L, T.x, T.z, T.w / 2); now(T); } }
    for (const T of teles) if (!used.has(T)) this.dropTele(T);
  }
  land(m: Move) { if ((m as any).hop) { this.W.fx.sparks(this.x, .1, this.z, 0xa89880, 6, 2); return; } const W = this.W; const T0 = this.teles[0]; const hitL = !!T0 && this.inT(T0); if (T0) this.strike(T0, lookFoe(this, m)); this.clearTeles(); heave(this.x, this.z, m.rad || 3, .7); SO.bits(this.x, .3, this.z, 8, 'rock', .24, 5, 'rock', .9); W.R.shake = Math.max(W.R.shake, .45); Sfx.play('slam'); if (hitL) this.hurtHero(m, this.x, this.z); }
  hit(dmg: number, crit: boolean, kx: number, kz: number) { const me = this as any; if (this.dead) return; if (this.hp <= 0 && this.d.id !== 'dummy') { this.die(); return; } if (this.def) dmg = Math.max(1, Math.round(dmg * (1 - this.def))); if (me.dturn) { if (!me.dtTxt || this.W.time - me.dtTxt > .6) { me.dtTxt = this.W.time; this.W.fx.dmgText(this.x, this.h + 2.6, this.z, '今は避けろ!'); } this.W.fx.sparks(this.x, 1, this.z, 0xffffff, 3, 2); return; } if (me.breakT > 0) dmg = Math.round(dmg * 1.5);
    if (this.state === 'dying' || this.state === 'spawn' || this.state === 'rest') return; if (this.gim?.invuln) { this.W.fx.sparks(this.x, .3, this.z, 0x8ad8ff, 3, 2); return; } if (this.gim && this.gim.vulnT > 0) dmg = Math.round(dmg * 1.5); if (this.shield > 0) { const s = Math.min(this.shield, dmg); this.shield -= s; dmg -= s; this.W.fx.sparks(this.x, 1.2, this.z, 0x8ad8ff, 6, 4); if (dmg <= 0) return; }
    this.W.combat.dealt(dmg, crit); this.W.skills.onDealt?.(this, dmg); this.hp -= dmg; this.a.mat.uniforms.uFlash.value = .5; (this.a.mat.uniforms.uFlashCol.value as THREE.Color).setRGB(.62, .62, .68);
    this.W.fx.dmg(this.x, this.h + 1.6, this.z, dmg, crit ? 'crit' : ''); this.W.fx.impact(this.x - kx * .3, this.h * .5 + .7, this.z - kz * .3, kx, kz, crit ? 0xffd35a : this.col, crit); this.squash = .18; if (!this.boss && this.state !== 'act' && this.state !== 'leap') { const wgt = Math.max(.6, (this.d.scale || 1) * (this.d.tier >= 2 ? 1.6 : 1)); const push = (crit ? .3 : .16) / wgt; const [nx, nz] = this.W.collide(this.x, this.z, this.x + kx * push, this.z + kz * push, this.d.r * .8); this.x = nx; this.z = nz; }
    if (this.d.id === 'dummy') { this.hp = 99999; this.a.play('hit', false, true); this.a.mat.uniforms.uFlash.value = .7; return; }
    if (this.hp <= 0) { this.die(); return; }
    // ボスは体力に応じて形態が変わる
    if (this.boss) { const r = this.hp / this.max; const ph = r < .33 ? 2 : r < .66 ? 1 : 0; if (ph > this.phase) { this.phase = ph; this.spdMul = 1 + ph * .12; this.W.fx.flash(.5); this.W.fx.pillar(this.x, this.z, this.col); this.W.R.shake = .5; this.W.ui.toast(ph === 1 ? `${this.d.name}の動きが変わった！` : `${this.d.name}が本気になった！`); Sfx.play('phase'); } return; }
    if (this.state !== 'act' && this.state !== 'leap' && (this.d.kbRes || 0) < .9) { if (this.state === 'wind' && this.d.tier >= 2 && Math.random() < .6) return; this.clearTeles(); this.state = 'stun'; this.t = 0; this.a.play('stun', false, true); this.vx = 0; this.vz = 0; }
  }
  squash = 0;
  die() { const W = this.W; if (this.dead) return; this.dead = true; this.hp = Math.min(this.hp, 0); this.shield = 0; (this as any).breakT = 0; (this as any).dot = null; this.clearTeles(); this.t = 0; if (this.a.anims.die) this.a.play('die', false, true); (this.a.mat.uniforms.uEdgeCol.value as THREE.Color).set(this.col); W.fx.kill(this.x, this.h, this.z, this.col, this.boss || this.d.tier >= 2); this.hbBg.visible = false; Sfx.play(this.boss ? 'bossdown' : 'kill'); if (this.parentSummon) this.parentSummon.summoned--; W.onKill(this); }
  // 主が倒れる: よろめく→傾いて倒れ伏す→地面に響く→しばらく伏したあと光の粒になって昇る
  fallDir = 1; quiet = false;
  bossFall(dt: number) { const W = this.W, t = this.t, m = this.a.mesh, U = this.a.mat.uniforms; const q = this.quiet; this.a.update(dt * .3);
    const T1 = q ? 1.2 : .7, T2 = q ? 2.6 : 1.45, T3 = q ? 4.2 : 2.5, T4 = q ? 6 : 3.6;
    let jx = 0; if (t < T1) { jx = q ? 0 : Math.sin(t * 60) * .08 * (1 - t / T1); U.uFlash.value = q ? .2 : (Math.sin(t * 22) > 0 ? .7 : .1); (U.uFlashCol.value as THREE.Color).set(q ? 0xfff2d0 : 0xffffff); if (!q && Math.random() < .5) W.fx.sparks(this.x + (Math.random() - .5) * 1.5, this.h + 1 + Math.random() * 2, this.z, this.col, 4, 6); }
    const k = Math.min(1, Math.max(0, (t - T1) / (T2 - T1))); const e = q ? k * k * (3 - 2 * k) : k * k * k; m.rotation.z = -this.fallDir * e * (q ? .35 : this.a.anims.die ? .5 : 1.45); this.a.scale !== undefined;
    const sink = q ? e * .25 : 0; this.a.place(this.x + jx, this.h - sink, this.z, this.fx < 0); this.a.mesh.scale.y = 1 - (q ? e * .25 : this.a.anims.die ? e * .3 : 0);
    if (t >= T2 && !(this as any)._landed) { (this as any)._landed = true; if (!q) { W.fx.shock(this.x + this.fallDir * -1.5, this.z, 4, 0xc8b8a0); for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28; W.fx.p.emit({ x: this.x + Math.cos(a) * 2, y: .3, z: this.z + Math.sin(a) * 1.4, vx: Math.cos(a) * 5, vy: 1 + Math.random() * 2.5, vz: Math.sin(a) * 4, c: new THREE.Color(0x9a8a72), s: .6, s1: .1, life: 1.1, drag: 1.6 }); } W.R.shake = .8; W.fx.hitstop = .12; Sfx.play('fall'); } }
    if (t > T2 && t < T3) U.uFlash.value = q ? .1 : .12 + .1 * Math.sin(t * 6);
    if (t >= T3) { const p = Math.min(1, (t - T3) / (T4 - T3)); U.uDissolve.value = p; (U.uEdgeCol.value as THREE.Color).set(q ? 0xfff2c8 : this.col); if (Math.random() < .8) W.fx.p.emit({ x: this.x + (Math.random() - .5) * 2.4, y: this.h + .4 + Math.random() * 1.6, z: this.z + (Math.random() - .5) * .8, vy: 1.4 + Math.random() * 2, c: new THREE.Color(q ? 0xfff2c8 : this.col).lerp(new THREE.Color(1, 1, 1), .5), s: .4, s1: .05, life: 1.4, drag: .4 }); if (p >= 1) { this.dispose(); W.enemies.splice(W.enemies.indexOf(this), 1); } } }
  gim: Gimmick | null = null;
  dispose() { this.gim?.stop(); this.a.dispose(); this.clearTeles(); for (const q of this.late) this.dropTele(q.T); this.late = []; if (this.orn) { rmObj(this.orn); this.orn = null; } rmObj(this.hbBg); }
}
// 人型の敵(もう一人のあなた・元英雄)は主人公の動きを使う
function heroAnimsFor(sh: any, w: string) { const L = sh.layout; const A: Record<string, [number, number][]> = {}; const aw = w === 'exhero' && L['exhero|exhero_0_s'] ? 'exhero' : 'sword'; /* 元英雄の絵が読めなかったときは、剣の動きで戦う */ const pick = (k: string) => (L[w + '|' + k] || L['sword|' + k] || [0]).map((c: number) => [c, 100] as [number, number]);
  A.idle = pick('idle_s'); A.walk = pick('walk_s').map(([c]: [number, number]) => [c, 80]); A.wind = pick(aw + '_3_s').slice(0, 2).map(([c]: [number, number]) => [c, 9000]);
  A.atk = pick(aw + '_0_s').slice(1, 3); A.rec = pick(aw + '_0_s').slice(3); A.stun = pick('idle_s').slice(0, 1); A.hit = A.stun; if (L[w + '|sit_f']) A.sit = L[w + '|sit_f'].map((c: number) => [c, 700] as [number, number]); return A; }
