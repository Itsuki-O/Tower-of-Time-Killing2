// 主の登場。ひとつの時計だけで順番に進める: 場の異変 → 気配 → 体の一部 → 全身 → 見得(何も隠さない) → 名のり → 開始。
// 途中で触れる・決定で飛ばせる。どの終わり方でも、かならず finish() を通って操作が戻る。
import * as THREE from 'three';
import type { World, Enemy } from './world';
import { Sfx, Bgm, matSe } from '../engine/audio';
import { Input } from '../engine/input';
import * as SO from '../engine/solid';
import * as BG from '../engine/big';
import { puffs } from '../engine/forms';
import { erupt } from '../engine/erupt';
import type { Look } from '../engine/solid';

export const T = { omen: 1.3, part: 2.7, full: 3.75, pose: 4.6, name: 5.35, out: 7.2, end: 7.7 };
const rnd = SO.rnd, sst = (k: number) => { k = SO.cl(k); return k * k * (3 - 2 * k); };
type Way = 'rise' | 'drop' | 'dark' | 'form';
export class BossIntro {
  t = 0; done = false; skipT = 0; seen = new Set<string>(); em = 0; el: HTMLElement; dark: HTMLElement; way: Way; H: number; zNear: number; zFull: number; f: string; key: string; song: string; em2 = 0; sh: THREE.Mesh | null = null; rnd: number;
  constructor(public W: World, public e: Enemy, title: string, public lk: Look) {
    const R = W.R as any, d = e.d; this.key = d.id; this.f = lk.f; this.rnd = SO.hs(d.id, 77); this.song = Bgm.cur;
    this.H = e.a.mat.uniforms.uH.value as number; const s = e.a.sheet; if (s.bh) this.H = Math.max(1.6, s.bh * e.a.scale / 24);
    const fly = !!d.fly; this.way = fly ? (this.rnd > .5 ? 'drop' : 'form') : (['rise', 'drop', 'dark', 'form', 'rise', 'dark'] as Way[])[Math.floor(this.rnd * 5.99)];
    const span = 2 * R.camOff.length() * Math.tan(R.cam.fov * Math.PI / 360), as = innerWidth / innerHeight, z0 = R.fixed?.zoom || 1; const wid = Math.max(this.H * .9, (s.bw || 40) * e.a.scale / 24);
    this.zFull = Math.max(z0 * .4, Math.min(z0 * .92, Math.max(this.H / (span * (this.H > 6 ? .42 : .5)), wid / (span * as * .62)))); this.zNear = this.zFull * .72;
    R.focus = { x: W.hero.x * .4, z: W.hero.z - 3, zoom: z0 * .8, k: 0, tk: 1 };
    const h = W.hero; h.lock = true; h.vx = h.vz = 0; h.fx = 0; h.fz = -1; h.dir = 'b'; e.state = 'spawn'; e.t = 0; e.a.mat.uniforms.uEmerge.value = 1; e.a.mesh.visible = false; e.a.shadow.visible = false; if (e.orn) e.orn.visible = false;
    const el = this.el = document.createElement('div'); el.className = 'bossintro'; el.style.setProperty('--n', String(Math.max(6, d.name.length))); el.style.setProperty('--c', '#' + (d.col || 0xff6a5a).toString(16).padStart(6, '0'));
    el.innerHTML = `<div class="dark"></div><i class="lb t"></i><i class="lb b"></i><div class="ti"><small>${title}</small><b>${d.name}</b>${d.sig ? `<em>必殺 ―【${d.sig}】</em>` : ''}</div><div class="sk">${(R.touch || document.body.classList.contains('mobile')) ? '触れて飛ばす' : '攻撃で飛ばす'}</div>`; document.body.appendChild(el); this.dark = el.querySelector('.dark') as HTMLElement;
    requestAnimationFrame(() => el.classList.add('bars')); document.body.classList.add('cine'); el.onpointerdown = () => this.skip(); Input.releaseAll(); Bgm.fade(1.2); Sfx.play('creak'); }
  once(k: string, at: number, f: () => void) { if (this.t >= at && !this.seen.has(k)) { this.seen.add(k); f(); } }
  skip() { if (this.t > .5 && this.t < T.out) { this.t = T.out; this.reveal(); } }
  reveal() { const a = this.e.a; a.mesh.visible = a.shadow.visible = true; a.mat.uniforms.uEmerge.value = 1; a.mat.uniforms.uDissolve.value = 0; a.mat.uniforms.uLight.value = 1; a.mat.uniforms.uFlash.value = 0; if (this.e.orn) this.e.orn.visible = true; this.sh?.parent?.remove(this.sh); this.sh = null; }
  // 場の異変: 系統ごとに、部屋そのものが変わりはじめる
  anomaly(k: number) { const R = this.W.room, x = rnd(R.x0 + 1, R.x1 - 1), z = rnd(R.z0 + 1, R.z1 - 2), f = this.f as any, e = this.e; void k; switch (this.f) {
    case 'lava': SO.bits(x, .1, z, 3, 'lava', .1, 1.4, 'ember', 1.4, undefined, 2); if (Math.random() < .2) BG.fissure(x, z, x + rnd(-3, 3), z + rnd(-2, 2), .35, 2.2, 'lava'); break;
    case 'ice': SO.bits(x, 4, z, 3, 'ice', .12, 1, 'snow', 2, undefined, -.4); if (Math.random() < .25) SO.scar(x, z, 1.4, 'ice', 3); break;
    case 'bolt': { const a = rnd(0, 6.28); SO.zap(x, z, x + Math.cos(a) * 2, z + Math.sin(a) * 1.6, .6, .1, .1, .2); if (Math.random() < .3) { Sfx.play('zap', .4); this.flick = .22; } break; }
    case 'water': SO.crown(x, z, rnd(.4, .9), 'water', .5); if (Math.random() < .2) SO.scar(x, z, 1.5, 'water', 2.4); break;
    case 'toxic': SO.bits(x, .2, z, 2, 'toxic', .16, 1, 'drop', 1.3); if (Math.random() < .25) SO.scar(x, z, 1.3, 'toxic', 2.6); break;
    case 'shadow': SO.scar(x, z, rnd(.8, 1.7), 'shadow', 2.6); if (Math.random() < .4) SO.rise({ ...this.lk, o: 'hand' }, x, z, .5, 1.5); break;
    case 'thorn': SO.rise({ ...this.lk, o: 'thornvine' }, x, z, rnd(.4, .9), 2.2); SO.bits(x, 1, z, 2, 'thorn', .2, 1.4, 'leaf', 1.5); break;
    case 'blade': SO.fall({ ...this.lk, o: Math.random() < .5 ? 'sword' : 'spear' }, x, z, .5, .5, () => { }, 0); break;
    case 'ink': SO.crown(x, z, rnd(.4, .8), 'ink', .5); SO.scar(x, z, rnd(.8, 1.6), 'ink', 2.8); break;
    case 'petal': SO.bits(x, 4.4, z, 4, 'petal', .24, 1.4, Math.random() < .8 ? 'petal' : 'butterfly', 2.4, undefined, -.3); break;
    case 'wind': SO.slash(x, z, rnd(0, 6), 2.4, rnd(1, 2), 'wind', { w: .16, dur: .3, hold: .1, y: rnd(.4, 2) }); SO.bits(x, .5, z, 2, 'thorn', .18, 3, 'leaf', 1.4); break;
    case 'light': SO.bits(x, .3, z, 3, 'light', .1, .9, 'star', 1.7, undefined, 2); break;
    case 'rune': SO.bits(x, .3, z, 2, 'rune', .22, .8, 'rune', 1.8, undefined, 2); if (Math.random() < .3) SO.scar(x, z, 1.4, 'rune', 2.4); break;
    case 'blood': SO.scar(x, z, rnd(.6, 1.2), 'blood', 2.6); SO.bits(x, 4, z, 1, 'blood', .12, .4, 'drop', 1); break;
    default: puffs(x, 4, z, 1, 0xa89878, .5, .3, .9, .3); SO.fall({ ...this.lk, o: 'rock', f }, x, z, .32, .5, () => { }, 0); } void e; }
  flick = 0;
  tick(dt: number) { const W = this.W, e = this.e, a = e.a, R = W.R as any, U = a.mat.uniforms; if (this.done) return; dt = Math.min(dt, .05); this.t += dt; const t = this.t;
    W.freezeT = .3; W.hero.lock = true; W.hero.inv = Math.max(W.hero.inv, .3); e.state = 'spawn'; e.t = 0; if (t > .5 && (Input.attackHit() || Input.hit(Input.K.act, 'act', Input.K.dodge, 'dodge', 'Enter', 'Escape'))) this.skip();
    const F = R.focus || (R.focus = { x: e.x, z: e.z, zoom: this.zFull, k: 0, tk: 1 }); const go = (x: number, z: number, zm: number, s: number) => { const k = Math.min(1, dt * s); F.x += (x - F.x) * k; F.z += (z - F.z) * k; F.zoom += (zm - F.zoom) * k; };
    // 暗さ: 異変でじわりと落ち、気配で最も暗く、全身が見える瞬間に晴れる
    this.flick = Math.max(0, this.flick - dt); let dk = t < T.omen ? .5 * sst(t / 1) + (Math.sin(t * 31) > .55 && t < 1 ? .18 : 0) : t < T.part ? .5 + .28 * sst((t - T.omen) / 1) : t < T.full ? .78 - .2 * sst((t - T.part) / .8) : .58 * (1 - sst((t - T.full) / .4)); if (this.flick > 0) dk *= .4; this.dark.style.opacity = dk.toFixed(3);
    // 1. 場の異変
    if (t < T.part) { this.em -= dt; if (this.em <= 0) { this.em = t < T.omen ? .15 : .1; W.guard('intro', () => this.anomaly(t)); } R.shake = Math.max(R.shake, t < T.omen ? .05 : .05 + .16 * sst((t - T.omen) / 1.4)); }
    this.once('rum', .15, () => Sfx.play('thud', .7)); this.once('gust', .7, () => Sfx.play('gust', .8));
    // 2. 気配: 出てくる場所に、力が集まる
    this.once('omen', T.omen, () => { Sfx.play('swell'); const s = this.sh = SO.shade(e.x, e.z, .2); s.renderOrder = 1; }); if (t >= T.omen && t < T.pose) go(e.x, e.z - .5, this.zNear * 1.25, 2.4);
    if (this.sh) { const g = this.H * .75 * sst((t - T.omen) / 1.6) + .3; this.sh.scale.set(g * 1.5, g * .85, 1); (this.sh.material as THREE.MeshBasicMaterial).opacity = .75; }
    if (t >= T.omen && t < T.full) { this.em2 -= dt; if (this.em2 <= 0) { this.em2 = .34; const an = rnd(0, 6.28), r = this.H * .5; W.guard('intro', () => { if (this.way === 'rise') { BG.fissure(e.x, e.z, e.x + Math.cos(an) * r * 1.5, e.z + Math.sin(an) * r, .3, 1.6, this.f as any); SO.bits(e.x, .2, e.z, 4, 'rock', .16, 3, 'rock', .8); } else if (this.way === 'form') SO.wreath(() => [e.x, e.z], this.lk, 7, .9, r * .8); else if (this.way === 'drop') { puffs(e.x + Math.cos(an) * r, .2, e.z + Math.sin(an) * r, 2, 0x9a8a78, .8, 1.4, .8, .3); SO.bits(e.x + rnd(-2, 2), 5, e.z, 2, 'rock', .13, .6, 'rock', 1, undefined, -.5); } else SO.scar(e.x + Math.cos(an) * r * .6, e.z + Math.sin(an) * r * .5, r * .6, this.f as any, 1.8); }); } }
    // 3. 体の一部 → 4. 全身
    this.once('part', T.part, () => { a.mesh.visible = true; a.play('idle'); Sfx.play(this.way === 'rise' ? 'creak' : this.way === 'drop' ? 'fall' : 'charge'); Sfx.play(matSe(this.lk), .7); });
    const p = sst((t - T.part) / .7), q = SO.cl((t - T.full) / .5); let y = e.d.fly ? .9 : 0; if (t >= T.part && t < T.end) { const H = this.H; U.uEmerge.value = 1; U.uDissolve.value = 0; U.uLight.value = 1; let lx = 0;
      if (this.way === 'rise') { y -= H * (1.02 - .3 * p - .72 * SO.bk(q)); if (q < 1) lx = Math.sin(t * 60) * .03; if (q >= 1) y = e.d.fly ? .9 : 0; }
      else if (this.way === 'drop') { const top = H * .5 + 3.2; y += q > 0 ? top * (1 - Math.min(1, q * 2.2) ** 2) : top + 3 * (1 - p); }
      else if (this.way === 'dark') { U.uLight.value = .035 + .965 * sst(q * 1.4); }
      else { U.uDissolve.value = Math.max(0, .93 - .22 * p - .71 * q); (U.uEdgeCol.value as THREE.Color).set(e.col); y += .5 * (1 - q); }
      U.uFlash.value = Math.max(0, .55 - (t - T.full) * 2.2) * (t >= T.full ? 1 : 0); if (t >= T.full + .1 && t < T.name) { a.play(a.anims.phase ? 'phase' : a.anims.roar ? 'roar' : a.anims.act ? 'act' : 'idle', false); } else if (t >= T.name) a.play('idle');
      a.update(dt); a.place(e.x + lx, y, e.z, W.hero.x < e.x); a.shadow.visible = t >= T.full; }
    const land = this.way === 'drop' ? T.full + .23 : T.full;
    this.once('full', land, () => { Sfx.play('phase'); Sfx.play('slam'); R.shake = .9; W.guard('intro', () => { W.fx.shock(e.x, e.z, 5, e.d.col || 0xff6a5a); BG.heave(e.x, e.z, Math.min(4, this.H * .8), .8); if (this.way !== 'dark') erupt(this.f as any, e.x, e.z - .8, Math.min(3, this.H * .55), this.key, .8); SO.ring(this.lk, e.x, e.z, this.H * .8, 9, .8); }); (e as any).orn && ((e as any).orn.visible = true); this.sh?.parent?.remove(this.sh); this.sh = null; if (this.song) { const s = this.song; Bgm.cur = ''; Bgm.play(s); } });
    if (t >= T.pose && t < T.out) go(e.x, e.z + (R.fixed?.pan ? 1.4 : .9) - Math.max(0, this.H - 5) * 1.1, this.zFull, 4);
    // 5. 名のり(全身を見せてから)
    this.once('name', T.name, () => { this.reveal(); this.el.classList.add('name'); Sfx.play('boss'); });
    this.once('out', T.out, () => { this.reveal(); this.el.classList.add('out'); F.tk = 0; });
    if (F.tk === 0) { F.k *= Math.exp(-dt * 5); }
    if (t >= T.end) this.finish(); }
  finish() { if (this.done) return; this.done = true; const W = this.W, R = W.R as any, e = this.e; this.reveal(); document.body.classList.remove('cine'); this.el.classList.add('out'); const el = this.el; setTimeout(() => el.remove(), 450); if (R.focus) R.focus.tk = 0; W.hero.lock = false; W.freezeT = 0; Input.clearBuf(); Input.eatAttack(); if (this.song && !Bgm.src) { const s = this.song; Bgm.cur = ''; Bgm.play(s); }
    if (e.state === 'spawn') { e.state = 'chase'; e.t = 0; e.gcd = .9; e.a.play('idle'); } }
}
