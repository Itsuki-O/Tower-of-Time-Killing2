// お供: 主人公についてくるだけでなく、それぞれが状況を見て独立して戦うAI。体力があり、倒れると少しして起き上がる。
import * as THREE from 'three';
import { hitFam, ground as bfGround, lightFlash, Fam } from './battlefx';
import { Actor } from '../engine/sprite';
import { Assets } from '../engine/assets';
import { Sfx } from '../engine/audio';
import { Save } from './save';
import { PETS, PetDef } from './data';
import { Build } from './build';
import { rmObj } from '../engine/dispose';
import { arcRibbon, lineRibbon } from './swing';
import * as SO from '../engine/solid';
// お供の技に使う物: それぞれの体にちなんだ形(ひのこ=炎、きらぼし=星、あみぐも=糸の網…)
const LK = (o: string, f: SO.Fam, h = .5): SO.Look => ({ o, f, k: o + f, h, h2: .37, h3: .4, w: '' });
const PL: Record<string, SO.Look> = { pyon: LK('moon', 'light'), hinoko: LK('ember', 'lava'), kiraboshi: LK('star', 'light'), mofu: LK('petal', 'petal'), kame: LK('shield', 'thorn'), hotaru: LK('star', 'thorn'), kumo: LK('needle', 'rune'), yuki: LK('icicle', 'ice'), nemu: LK('moon', 'rune'), gaogao: LK('claw', 'rock'), piyo: LK('note', 'light'), kogane: LK('gear', 'light') };
import type { World, Enemy } from './world';

const PFAM: Record<string, Fam> = { pyon: 'wind', hinoko: 'lava', kiraboshi: 'light', mofu: 'petal', kame: 'rock', hotaru: 'light', kumo: 'thorn', yuki: 'ice', nemu: 'petal', gaogao: 'rock', piyo: 'light', kogane: 'light' };
export const RARITY: Record<string, number> = { kiraboshi: 5, hotaru: 5, kogane: 5, hinoko: 4, kame: 4, yuki: 4, nemu: 4, pyon: 3, mofu: 3, kumo: 3, gaogao: 3, piyo: 3 };
// 役割ごとの性格: 間合い・攻撃の間隔・特技の間隔・体力の倍率
const AI: Record<string, { kind: string; range: number; cd: number; sk: number; hp: number; desc: string; skill: string }> = {
  pyon: { kind: 'melee', range: 1.3, cd: .85, sk: 8, hp: 1, desc: '敵へ飛びこんで体当たりする。', skill: '連続体当たり' },
  hinoko: { kind: 'ranged', range: 4.5, cd: 1.2, sk: 9, hp: .9, desc: '離れて火の玉を吐く。特技で前方を焼き払う。', skill: '火炎の息' },
  kiraboshi: { kind: 'caster', range: 6, cd: 1.6, sk: 10, hp: .85, desc: '敵の集まる所に星を降らせる。特技は大きな流れ星。', skill: '流星' },
  mofu: { kind: 'healer', range: 1.6, cd: 3, sk: 14, hp: 1.1, desc: '主人公のそばで傷を癒やす。特技で大きく回復し、状態異常も払う。', skill: '癒やしの綿雲' },
  kame: { kind: 'guard', range: 1.5, cd: 5, sk: 12, hp: 1.6, desc: '主人公を盾で守る。近づく敵を引きつける。', skill: '甲羅の壁' },
  hotaru: { kind: 'guard', range: 1.8, cd: 4, sk: 13, hp: 1, desc: '光の衣で主人公を包む。特技は光の結界。', skill: '光の結界' },
  kumo: { kind: 'control', range: 4, cd: 3, sk: 10, hp: .9, desc: '糸を飛ばして敵の足を止める。', skill: '網の陣' },
  yuki: { kind: 'control', range: 4, cd: 2.6, sk: 11, hp: .9, desc: '冷たい息で敵を遅くする。特技の吹雪で凍らせる。', skill: '吹雪' },
  nemu: { kind: 'control', range: 3, cd: 6, sk: 12, hp: 1, desc: 'あくびで周りの敵を眠らせる。', skill: 'ぐっすり' },
  gaogao: { kind: 'tank', range: 1.4, cd: 1.1, sk: 7, hp: 2.2, desc: '敵の群れへ飛びこみ、吠えて引きつける。打たれ強い。', skill: '挑発の咆哮' },
  piyo: { kind: 'support', range: 2, cd: 8, sk: 12, hp: .9, desc: '歌で主人公を強くする。', skill: '大合唱' },
  kogane: { kind: 'support', range: 2.5, cd: 1.6, sk: 10, hp: 1, desc: '回復の実を見つけてくる。経験も少し増える。', skill: '宝さがし' },
};
export const aiOf = (id: string) => AI[id] || AI.pyon;
const starMul = (_s: number) => 1; // 格付けはしない(どの子も同じ立場。違いは役割と得意技)
export function petInfo(id: string) { const G: any = (window as any).GAME; return { star: RARITY[id] || 3, lv: 1 + Math.min(9, G?.petLv || 0) }; }

export class Comp { swingN = 0;
  a: Actor; x: number; z: number; hp: number; max: number; cd = 1; sk = 4; downT = 0; t = 0; tgt: Enemy | null = null; hop = 0; bar: THREE.Group; fill: THREE.Mesh; lv: number; star: number; flash = 0; facing = 1;
  get alive() { return this.downT <= 0; }
  get key() { return 'pet:' + this.d.id; } get src() { return 'お供:' + this.d.name; }
  constructor(public W: World, public d: PetDef, x: number, z: number, public P: Party) { const inf = petInfo(d.id) || { star: RARITY[d.id] || 3, lv: 1 }; this.lv = inf.lv; this.star = inf.star;
    this.a = new Actor(Assets.sheets['pet_' + d.id], W.R.scene, .82); this.a.play('idle'); this.x = x; this.z = z; this.max = this.hp = this.maxHp();
    this.bar = new THREE.Group(); const bg = new THREE.Mesh(new THREE.PlaneGeometry(.9, .09), new THREE.MeshBasicMaterial({ color: 0x0a0610, depthTest: false })); this.fill = new THREE.Mesh(new THREE.PlaneGeometry(.86, .06), new THREE.MeshBasicMaterial({ color: 0x8aff9a, depthTest: false })); this.fill.geometry.translate(.43, 0, 0); this.fill.position.set(-.43, 0, .001); this.bar.add(bg, this.fill); bg.renderOrder = this.fill.renderOrder = 9; W.R.scene.add(this.bar); }
  // 一度だけの動き(飛びかかる・特技・ひるむ・起きる・よろこぶ)。終わるまで歩きや息づかいに戻らない
  act1 = '';
  once(n: string) { if (this.act1 === n && !this.a.done) return; this.act1 = n; this.a.play(n, false, true); }
  get lvNow() { return petInfo(this.d.id).lv; }
  maxHp() { const fl = this.W.floor || 1; return Math.round(70 * aiOf(this.d.id).hp * starMul(this.star) * (1 + .06 * (this.lvNow - 1)) * (1 + fl * .04) * (Build.hasTag(this.W.hero.w.id, 'petDef') ? 1.5 : 1)); }
  power() { const fl = this.W.floor || 1; return 5.1 * starMul(this.star) * (1 + .08 * (this.lvNow - 1)) * (1 + fl * .05) * (this.W.hero.st.pet || 1); }
  dispose() { this.a.dispose(); rmObj(this.bar); }
  hurt(dmg: number) { if (!this.alive) return; const d = Math.max(1, Math.round(dmg * (Build.hasTag(this.W.hero.w.id, 'petDef') ? .6 : 1) * (this.d.id === 'gaogao' ? .8 : 1))); this.hp -= d; this.flash = 1; if (this.hp > 0 && this.act1 !== 'skill') this.once('hurt'); this.W.combat.taken(d, this.key); this.W.fx.dmg(this.x, 1.4, this.z, d, 'hero');
    if (this.hp <= 0) { this.hp = 0; this.downT = 12; this.act1 = ''; this.a.play('down', false, true); if (Build.hasTag(this.W.hero.w.id, 'petDown')) this.W.skills.buffs.push({ k: 'atk', v: 1.3, t: 10 }); this.W.fx.mist(this.x, this.z, .8); this.W.ui.toast(`${this.d.name}が倒れた…(しばらくすると起き上がる)`); Sfx.play('hurt'); } }
  revive(r = .4) { this.downT = 0; this.hp = Math.max(this.hp, Math.round(this.max * r)); this.W.fx.pillar(this.x, this.z, new THREE.Color(this.d.col).getHex()); }
  foes() { return this.W.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn' && e.state !== 'rest' && e.d.id !== 'dummy' || e.d.id === 'dummy'); }
  hitE(e: Enemy, mul: number, o: { st?: string; root?: number; slow?: number; stun?: number } = {}) { if (e.dead) return; hitFam(this.W, e.x, e.h * .5 + .8, e.z, PFAM[this.d.id] || 'light'); const W = this.W; W.combat.setSrc(this.src, this.key); W.combat.attempt(this.key); const crit = Math.random() < .08; const d = Math.max(1, Math.round(this.power() * mul * (crit ? 1.5 : 1) * (.9 + Math.random() * .2))); e.hit(d, crit, 0, 0); (e as any).markT = 4;
    if (o.st) W.skills.status(e, o.st, 1); if (o.root && !e.boss) e.rootT = Math.max(e.rootT, o.root); if (o.slow) e.slowT = Math.max(e.slowT, o.slow); if (o.stun && !e.boss) e.rootT = Math.max(e.rootT, o.stun); W.fx.sparks(e.x, 1, e.z, new THREE.Color(this.d.col).getHex(), 6, 4);
    if (Build.hasTag(W.hero.w.id, 'petSyn')) (W.hero as any).petSynT = 3; }
  near(r: number, x = this.x, z = this.z) { return this.foes().filter(e => Math.hypot(e.x - x, e.z - z) < r + e.d.r); }
  update(dt: number, mine: boolean) { const W = this.W, H = W.hero; this.t += dt; this.flash = Math.max(0, this.flash - dt * 4);
    if (!this.alive) { this.downT -= dt; if (this.downT <= 0) this.revive(.4); /* 倒れる → 横になって待つ → 起き上がる */ if (this.alive) { this.act1 = ''; } else if (this.downT < .58) this.once('getup'); else this.a.play('down', false); this.a.update(dt); this.a.place(this.x, 0, this.z, this.facing < 0); this.a.mat.uniforms.uOpacity.value = this.downT < .58 ? 1 : .72; this.bar.visible = false; return; }
    this.a.mat.uniforms.uOpacity.value = 1; this.a.mat.uniforms.uFlash.value = this.flash * .7;
    const A = aiOf(this.d.id); const foes = this.foes(); const slot = this.P.list.indexOf(this);
    // 狙い: 主人公の連携の印 → 主人公を狙う敵 → いちばん近い敵
    if (!this.tgt || this.tgt.state === 'dying' || !foes.includes(this.tgt)) this.tgt = (W as any).focusE && foes.includes((W as any).focusE) ? (W as any).focusE : foes.sort((a, b) => Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z))[0] || null;
    // 立ち位置: 役割ごとに決める
    let gx = H.x - H.fx * 1.4 + (slot ? 1 : -1) * .9, gz = H.z - H.fz * 1.4 + .3; const T = this.tgt;
    if (mine && T) { const dx = T.x - this.x, dz = T.z - this.z, d = Math.hypot(dx, dz) || 1;
      if (A.kind === 'melee' || A.kind === 'tank') { gx = T.x - dx / d * (A.range + T.d.r * .6); gz = T.z - dz / d * (A.range + T.d.r * .6); }
      else if (A.kind === 'ranged' || A.kind === 'control' || A.kind === 'caster') { const want = A.range; if (d < want - 1.2) { gx = this.x - dx / d * 2; gz = this.z - dz / d * 2; } else if (d > want + 1) { gx = T.x - dx / d * want; gz = T.z - dz / d * want; } else { gx = this.x + (-dz / d) * Math.sin(this.t) * .8; gz = this.z + (dx / d) * Math.sin(this.t) * .8; } } }
    const mdx = gx - this.x, mdz = gz - this.z, md = Math.hypot(mdx, mdz); const sp = (A.kind === 'melee' || A.kind === 'tank' ? 7.5 : 6) * (md > 6 ? 1.6 : 1);
    if (md > .25) { const k = Math.min(md, sp * dt) / md; [this.x, this.z] = W.collide(this.x, this.z, this.x + mdx * k, this.z + mdz * k, .3); this.facing = mdx >= 0 ? 1 : -1; }
    if (T) this.facing = T.x >= this.x ? 1 : -1;
    this.hop = Math.max(0, this.hop - dt * 3); if (this.act1 && this.a.done) this.act1 = ''; if (!this.act1) this.a.play(md > .3 ? 'walk' : 'idle'); this.a.update(dt); this.a.place(this.x, Math.sin(this.hop * Math.PI) * .5, this.z, this.facing < 0);
    this.bar.visible = this.hp < this.max || !!T; this.bar.position.set(this.x, 1.55, this.z); this.bar.quaternion.copy(W.R.cam.quaternion); this.fill.scale.x = Math.max(.001, this.hp / this.max); (this.fill.material as THREE.MeshBasicMaterial).color.set(this.hp / this.max > .5 ? 0x8aff9a : this.hp / this.max > .25 ? 0xffd25a : 0xff6a6a);
    if (!mine) return;
    this.cd -= dt; this.sk -= dt; const col = new THREE.Color(this.d.col).getHex();
    // 通常の行動
    if (this.cd <= 0) { this.cd = A.cd * (.9 + Math.random() * .2) * (Build.hasTag(H.w.id, 'petFast') ? .8 : 1); this.once('attack'); W.after(.13, () => { if (this.alive) this.act(T && T.state === 'dying' ? null : T, col, false); }); }
    if (this.sk <= 0 && (T || A.kind === 'healer' && H.hp < H.maxHp * .6)) { this.sk = A.sk * (Build.hasTag(H.w.id, 'petSkill') ? .75 : 1); if (Build.hasTag(H.w.id, 'petHealHero')) W.skills.heal(.03); /* 特技: 体が光って跳ね、狙った所の地面が割れる */ this.once('skill'); this.flash = 1; lightFlash(W, this.x, 1, this.z, col, 1.2, .4); if (T && A.kind !== 'healer' && A.kind !== 'guard') bfGround(W, T.x, T.z, 1.6, PFAM[this.d.id] || 'light', this.d.id, .7); this.act(T, col, true); }
  }
  // 行動の中身(skill=特技)
  act(T: Enemy | null, col: number, skill: boolean) { const W = this.W, H = W.hero, id = this.d.id, fx = W.fx; const dist = T ? Math.hypot(T.x - this.x, T.z - this.z) : 99; const A = aiOf(id);
    const shoot = (mul: number, n = 1, spread = .25, size = 1.2, st?: string) => { if (!T) return; const a0 = Math.atan2(T.z - this.z, T.x - this.x); for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * spread; W.shoot(this.x, this.z, Math.cos(a), Math.sin(a), 13, this.power() * mul, col, true, size, false, st, this.src, this.key, PL[id]); } W.combat.attempt(this.key); Sfx.play('shoot'); };
    const label = () => { fx.dmgText(this.x, 2, this.z, A.skill); Sfx.play('skill'); SO.wreath(() => [this.x, this.z], PL[id] || PL.kiraboshi, 6, .8, .7); };
    if (skill) label();
    // 通常攻撃の振り: 体当たり・爪は弧の帯と残像、離れた攻撃は放つ瞬間の光の筋(主人公の振りと同じ作り)
    if (skill) { arcRibbon(W, this.x, this.z, T ? Math.atan2(T.z - this.z, T.x - this.x) : 0, Math.PI * 2, 1.2, col, .3, .7, .5); W.ghost?.(this.a, col); }
    if (T && !skill && dist < A.range + 6) { const ang = Math.atan2(T.z - this.z, T.x - this.x);
      if (A.kind === 'melee' || A.kind === 'tank') { arcRibbon(W, this.x, this.z, ang, 2.1, Math.max(1.3, A.range * 1.05), col, .26, .8, .6, (this.swingN = (this.swingN || 0) + 1) % 2 === 0); }
      else if (A.kind !== 'healer' && A.kind !== 'guard') lineRibbon(W, this.x, this.z, ang, Math.min(dist, 3.6), col, .2, .5, .75); }
    switch (id) {
      case 'pyon': if (!T || dist > A.range + 1.5) return; this.hop = 1; if (skill) { for (let i = 0; i < 4; i++) this.W.after((i * 160) / 1000, () => { if (T.state !== 'dying') { this.hop = 1; SO.slash(T.x, T.z, i * 1.6, 2.6, 1.7, 'light', { w: .34, tilt: i % 2 ? .6 : -.6 }); SO.bits(T.x, .2, T.z, 5, 'rock', .18, 3.4, 'rock', .7); this.hitE(T, .9); } }); } else this.hitE(T, 1.1); Sfx.play('hit'); break;
      case 'hinoko': if (!T) return; if (skill) { const a = Math.atan2(T.z - this.z, T.x - this.x); SO.flow(this.x, this.z, a, 5.2, 1.5, 'lava', .7); for (let i = 1; i < 5; i++) W.after(i * .06, () => SO.bits(this.x + Math.cos(a) * i, .4, this.z + Math.sin(a) * i, 4, 'lava', .3, 3, 'ember', .8)); for (const e of this.near(5)) { const da = Math.abs(Math.atan2(e.z - this.z, e.x - this.x) - a); if (da < .7 || da > Math.PI * 2 - .7) this.hitE(e, 1.6, { st: 'burn' }); } } else if (dist < 9) shoot(1, 1, 0, 1.3, 'burn'); break;
      case 'kiraboshi': { if (!T) return; const fs = this.near(3.5, T.x, T.z); if (skill) { SO.fall(PL.kiraboshi, T.x, T.z, 2.6, .5, () => { SO.ring(PL.kiraboshi, T.x, T.z, 3, 10); }); this.W.after(.5, () => { W.R.shake = .2; for (const e of this.near(3.4, T.x, T.z)) this.hitE(e, 3); }); } else { for (let i = 0; i < 3; i++) this.W.after((i * 150) / 1000, () => { const x = T.x + (Math.random() - .5) * 2, z = T.z + (Math.random() - .5) * 2; SO.fall(PL.kiraboshi, x, z, .8, .24, () => { for (const e of this.near(1.2, x, z)) this.hitE(e, .6); }, i); }); void fs; } break; }
      case 'mofu': if (skill) { const v = Math.round(H.maxHp * .25); H.hp = Math.min(H.maxHp, H.hp + v); for (const k in H.sts) delete H.sts[k]; SO.wreath(() => [H.x, H.z], PL.mofu, 12, 1.4, 1); for (const c of this.P.list) if (c.alive) SO.wreath(() => [c.x, c.z], PL.mofu, 5, 1, .6); fx.dmgText(H.x, 2.4, H.z, '+' + v); for (const c of this.P.list) if (c.alive) c.hp = Math.min(c.max, c.hp + Math.round(c.max * .3)); } else if (H.hp < H.maxHp * .85) { const v = Math.max(1, Math.round(H.maxHp * .05)); H.hp = Math.min(H.maxHp, H.hp + v); fx.sparks(H.x, 1.2, H.z, 0x9affb0, 8, 2); } break;
      case 'kame': if (skill) { W.skills.buffs.push({ k: 'df', v: .35, t: 4 }); SO.wreath(() => [H.x, H.z], PL.kame, 6, 2.4, 1.15); } else { H.petShield = Math.max(H.petShield, Math.round(this.power() * 2)); SO.wreath(() => [H.x, H.z], PL.kame, 2, .9, .9); for (const e of this.near(4, H.x, H.z)) { (e as any).taunt = this; (e as any).tauntT = 2; } } break;
      case 'hotaru': if (skill) { W.skills.buffs.push({ k: 'df', v: .25, t: 5 }); H.petShield = Math.max(H.petShield, Math.round(this.power() * 4)); SO.wreath(() => [H.x, H.z], PL.hotaru, 14, 2, 1.1); } else { H.petShield = Math.max(H.petShield, Math.round(this.power() * 1.4)); if (H.hp < H.maxHp) H.hp = Math.min(H.maxHp, H.hp + 2); fx.sparks(H.x, 1.4, H.z, 0xd8ff7a, 6, 2); } break;
      case 'kumo': if (!T) return; if (skill) { for (let i = 0; i < 8; i++) { const a = i * .785; SO.dart(PL.kumo, this.x, this.z, T.x + Math.cos(a) * 2.6, T.z + Math.sin(a) * 2.6, .16, 1); } SO.ring(PL.kumo, T.x, T.z, 3, 12, 1.4); for (const e of this.near(3, T.x, T.z)) this.hitE(e, .4, { root: 2, slow: 4 }); } else shoot(.5, 1, 0, 1, 'root'); break;
      case 'yuki': if (!T) return; if (skill) { SO.ring(PL.yuki, T.x, T.z, 3.2, 11, 1.2); SO.rise(LK('crystal', 'ice'), T.x, T.z, 1.4, 1.2); for (const e of this.near(3.4, T.x, T.z)) this.hitE(e, .8, { root: 1.6, st: 'ice' }); } else shoot(.6, 1, 0, 1.1, 'ice'); break;
      case 'nemu': { const c = this.near(3.2, H.x, H.z); if (!c.length) return; SO.ring(PL.nemu, this.x, this.z, skill ? 3 : 2.2, skill ? 9 : 5, 1.2); for (const e of c) this.hitE(e, skill ? .5 : .2, { stun: skill ? 2.2 : 1.2 }); break; }
      case 'gaogao': if (!T) return; if (skill) { SO.ring(LK('spire', 'rock'), this.x, this.z, 4.2, 14, .9); SO.crown(this.x, this.z, 1.7, 'rock'); W.R.shake = .15; for (const e of this.near(5)) { (e as any).taunt = this; (e as any).tauntT = 4; this.hitE(e, .5); } fx.dmgText(this.x, 2.4, this.z, 'ガオー!'); } else if (dist < A.range + 1.5) { this.hop = 1; this.hitE(T, 1.2); } break;
      case 'piyo': if (skill) { H.buffT = 5; H.buffAtk = .3; H.sts.haste = 5; SO.wreath(() => [H.x, H.z], PL.piyo, 10, 1.6, 1); } else { H.buffT = 4; H.buffAtk = Math.max(H.buffAtk || 0, .15); SO.wreath(() => [H.x, H.z], PL.piyo, 3, .9, .7); } break;
      case 'kogane': if (skill) { SO.bits(this.x, .4, this.z, 8, 'light', .24, 3.6, 'gear', .9); this.P.dropOrb(this.x, this.z); } else if (T && dist < 2.5) { this.hop = 1; this.hitE(T, .7); } break;
    } }
}

export class Party {
  list: Comp[] = []; orbs: { m: THREE.Mesh; x: number; z: number; t: number }[] = [];
  constructor(public W: World) { }
  // この挑戦のお供(挑戦のはじめに塔がランダムに選ぶ)
  static run: string[] = [];
  static ids(): string[] { return Party.run.slice(0, 2); }
  spawn(ids: string[]) { this.clear(); const H = this.W.hero; ids.forEach((id, i) => { const d = PETS.find(p => p.id === id); if (d && Assets.sheets['pet_' + id]) this.list.push(new Comp(this.W, d, H.x + (i ? 1 : -1), H.z + 1, this)); }); }
  clear() { for (const c of this.list) c.dispose(); this.list = []; for (const o of this.orbs) o.m.parent?.remove(o.m); this.orbs = []; }
  place(x: number, z: number) { this.list.forEach((c, i) => { c.x = x + (i ? 1 : -1); c.z = z + .8; }); }
  update(dt: number, fight: boolean) { for (const c of this.list) c.update(dt, fight); const H = this.W.hero; (H as any).petSynT = ((H as any).petSynT || 0) - dt;
    for (let i = this.orbs.length - 1; i >= 0; i--) { const o = this.orbs[i]; o.t += dt; o.m.position.y = .5 + Math.sin(o.t * 4) * .1; if (Math.hypot(H.x - o.x, H.z - o.z) < 1) { const v = Math.round(H.maxHp * .12); H.hp = Math.min(H.maxHp, H.hp + v); this.W.fx.dmgText(H.x, 2.4, H.z, '+' + v); Sfx.play('ok'); o.m.parent?.remove(o.m); this.orbs.splice(i, 1); } else if (o.t > 20) { o.m.parent?.remove(o.m); this.orbs.splice(i, 1); } } }
  dropOrb(x: number, z: number) { const m = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 10), new THREE.MeshBasicMaterial({ color: 0x9affb0 })); m.position.set(x, .5, z); this.W.R.scene.add(m); this.orbs.push({ m, x, z, t: 0 }); }
  roomClear() { const full = Build.hasTag((this as any).W?.hero?.w?.id || '', 'petRoomHeal'); for (const c of this.list) { if (!c.alive) c.revive(.6); c.hp = full ? c.max : Math.min(c.max, c.hp + Math.round(c.max * .3)); c.once('happy'); } }
  // 敵の攻撃の範囲(予告の円や帯)にいるお供は傷を受ける
  enemyArea(x: number, z: number, r: number, dmg: number) { for (const c of this.list) if (c.alive && Math.hypot(c.x - x, c.z - z) < r + .3) c.hurt(dmg); }
  projHit(x: number, z: number, rad: number, dmg: number) { for (const c of this.list) if (c.alive && Math.hypot(c.x - x, c.z - z) < rad + .3) { c.hurt(dmg); return true; } return false; }
  save() { return this.list.map(c => ({ id: c.d.id, hp: c.hp, down: c.downT })); }
  load(s: any) { if (!s) return; for (const o of s) { const c = this.list.find(x => x.d.id === o.id); if (c) { c.hp = o.hp; c.downT = o.down || 0; } } }
}
