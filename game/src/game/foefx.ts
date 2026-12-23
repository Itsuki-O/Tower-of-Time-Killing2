// 敵の攻撃の見た目: 技の名前から「何が飛んでくるか・何が起きるか」を決め、当たり判定と同じ大きさ・同じ瞬間に実体を出す。
import * as THREE from 'three';
import { Sfx, matSe } from '../engine/audio';
import * as SO from '../engine/solid';
import * as BG from '../engine/big';
import type { Look, Fam } from '../engine/solid';
import type { World, Enemy } from './world';
import type { Move } from './enemy';

const STICKY = /sword|kunai|spear|katana|axe|scythe|lance|icicle|spire|needle|trident|arrow/;
export const lookFoe = (e: Enemy, m: any): Look => { if (m._lk) return m._lk; const a = SO.foeLook(m.name || m.id || '', m.col || e.col, m.st); return m._lk = a; };
const sizeOf = (e: Enemy) => (e.d.scale || .82) / .82 * (e.boss ? 1.25 : 1);

// 範囲に落ちた一撃: 系統ごとに、地面そのものが変わる
export function areaHit(W: World, L: Look, x: number, z: number, r: number, i = 0) { Sfx.play(matSe(L), .9, (x - W.hero.x) * .06); const f = L.f; const o = L.o; const w = Math.min(1.9, r);
  if (f === 'lava') { SO.blast(x, z, r * .95, .95); }
  else if (f === 'water' || f === 'ink' || f === 'toxic') { SO.crown(x, z, r * .95, f); if (r > 1.7) BG.geyser(x, z, r * .34, 2.2 + r * .5, .7, f, { quiet: true }); }
  else if (f === 'bolt') { SO.zap(x + SO.rnd(-1.2, 1.2), z - 2, x, z, 1.7, 9, .1, .24); SO.zap(x - r * .8, z, x + r * .8, z + .2, .8, .25, .25, .24); SO.bits(x, .3, z, 6, 'rock', .22, 4, 'rock', .8); }
  else if (f === 'ice') { const n = 3 + Math.round(r); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + L.h * 6; SO.rise({ ...L, o: 'icicle' }, x + Math.cos(a) * r * .55, z + Math.sin(a) * r * .55, w * .62, .85, k + i); } SO.bits(x, .4, z, 5, 'ice', .2, 3.4, 'crystal', .8); }
  else if (f === 'rock' || f === 'blade') { BG.heave(x, z, r * .9, .55); if (f === 'rock') SO.rise({ ...L, o: 'spire' }, x, z, w * .9, .8, i); }
  else if (f === 'shadow') { const n = 2 + Math.round(r); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + L.h * 6; SO.rise({ ...L, o: L.h2 > .5 ? 'hand' : 'spire' }, x + Math.cos(a) * r * .45, z + Math.sin(a) * r * .45, w * .7, .85, k + i); } SO.trail('shadow', x, z, 2); }
  else if (f === 'thorn') { const n = 2 + Math.round(r); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + L.h * 6; SO.rise({ ...L, o: 'thornvine' }, x + Math.cos(a) * r * .5, z + Math.sin(a) * r * .5, w * .75, .9, k + i); } }
  else if (f === 'wind') { const c = BG.twister(() => [x, z], r * .8, .7, L, { H: 2.4 + r, n: 8 }); void c; }
  else if (f === 'petal') SO.bits(x, .4, z, 12, 'petal', .5, 3.4, 'petal', 1.2);
  else { SO.rise({ ...L, o: 'crystal' }, x, z, w * .8, .8, i); SO.bits(x, .4, z, 6, f, .3, 3.6, f === 'light' ? 'star' : 'crystal', .8); }
  // 技にちなむ物が主役: 突き立つ物は輪に、それ以外は砕けて散る
  if (r > 1 && L.h3 > .35) { if (STICKY.test(o) && f !== 'ice' && f !== 'rock') SO.ring(L, x, z, r * .95, Math.round(4 + r * 2), .7); else if (o !== 'rock' && o !== 'spire' && o !== 'drop' && o !== 'ember') SO.bits(x, .5, z, 4, f, .34 + r * .06, 3.6, o, .9); } }

// 予兆: 出す技の物が、敵の手もとや頭上に生まれて育つ
export function foeWind(W: World, e: Enemy, m: Move, T: number) { const k = m.kind || 'melee'; const L = lookFoe(e, m); const s = sizeOf(e); const alive = () => e.state === 'wind' && e.mv === m; const boss = e.boss;
  if (k === 'aoe' || k === 'shrink') { const F = Math.min(.3, T * .5); W.after(Math.max(0, T - F), () => { if (!alive()) return; e.teles.forEach((t, i) => { const r = t.w / 2; const o = SO.isFlut(L.o) || L.o === 'drop' || L.o === 'soul' || L.f === 'bolt' ? null : L; if (o && i < 5) SO.fall(o, t.x, t.z, r * .62, F + i * .07, () => { }, i); }); }); }
  else if (k === 'shot' || k === 'lob' || k === 'barrage' || k === 'beam' || k === 'cross') { const p = SO.prop(L, (k === 'barrage' ? .9 : .7) * Math.min(2, s) * (k === 'beam' || k === 'cross' ? 1.3 : 1)); let t = 0; W.fx.add({ t: 0, T: T + .6, objs: [], up: (f, dt) => { t += dt; if (f.t >= f.T - .02 || !alive()) { if (f.t < 99) p.end(false); f.t = 1e9; return; } const g = SO.bk(t / Math.max(.15, T * .7)); p.m.uniforms.uT.value += dt * (1 + 3 * t / T); p.q.position.set(e.x + e.fx * (.45 + s * .25) - e.fx * .3 * SO.cl(t / T), e.h + .8 * s + .25 * Math.sin(t * 9) * (1 - t / T), e.z + e.fz * (.45 + s * .25) + .05); p.q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(e.fx, .15, e.fz).normalize()); if (!SO.DOWN.has(L.o)) p.q.rotateY(t * 6); p.q.scale.setScalar(.75 * Math.min(2.2, s) * (k === 'beam' ? 1.3 : 1) * Math.max(.05, g)); } }); }
  else if (boss || k === 'buff' || k === 'summon' || k === 'waves' || k === 'pull') SO.wreath(() => [e.x, e.z], L, boss ? 7 : 4, Math.max(.5, T), .8 + (e.d.r || .5));
  if (boss && m.sig) BG.heave(e.x, e.z, 2.2 + (e.d.r || 1), T); }

// 発動の瞬間
export function foeRelease(W: World, e: Enemy, m: Move, teles: { x: number; z: number; w: number; h: number; ang: number; delay: number }[]) { const k = m.kind || 'melee', L = lookFoe(e, m), s = sizeOf(e); const x = e.x, z = e.z, a = e.ang; const big = s > 1.35 || e.boss; const f = L.f; const c = Math.cos(a), sn = Math.sin(a);
  if (big && k !== 'buff' && k !== 'summon') { SO.bits(x + c * .8, .1, z + sn * .8, 5, 'rock', .16 * s, 3, 'rock', .7); W.R.shake = Math.max(W.R.shake, .08 * s); }
  if (k === 'melee') { if (m.dash) { SO.bits(x - c * .4, .1, z - sn * .4, 6, 'rock', .18 * s, 3.4, 'rock', .7); for (let i = 1; i < 5; i++) W.after(m.dash * i / 5, () => { if (e.state !== 'dying') { SO.trail(f, e.x, e.z, 1.6 * s); SO.bits(e.x, .1, e.z, 2, f === 'blade' ? 'rock' : f, .16 * s, 2.6, 'rock', .5); } }); W.after(m.dash * .85, () => { if (e.state !== 'dying') SO.slash(e.x, e.z, a, 2, (m.wid || 1.4) * .9 + .6, f, { w: .5, tilt: (L.h - .5) * .8, y: .8 * Math.min(1.6, s) }); }); return; }
    const len = (m.len || m.rad || 2); if (m.shape === 'rect') { SO.jab(L, x, z, a, len + .2, Math.min(3.6, Math.max(1, (m.wid || 1.4) * .95)), .14, .8 * Math.min(1.7, s)); SO.slash(x, z, a, .8, len + .2, f, { w: .2, dur: .1, hold: .08, y: .7, tilt: .1 }); if (len > 3.4) for (let i = 1; i < 5; i++) SO.bits(x + c * len * i / 5, .1, z + sn * len * i / 5, 2, 'rock', .16, 2.6, 'rock', .6); }
    else if (m.shape === 'cone') { const r = len + .3; SO.slash(x, z, a, (m.arc || 1.6), r, f, { w: .42, tilt: (L.h - .5) * .5, rev: L.h2 > .5, y: .75 * Math.min(1.6, s), dur: .15 }); if (big || /claw|hand/.test(L.o)) { SO.slash(x, z, a, (m.arc || 1.6) * .9, r * .72, f, { w: .3, tilt: (L.h - .5) * .5 + .12, rev: L.h2 > .5, y: 1 * Math.min(1.6, s), dur: .15 }); } if (!/rock|drop|soul|ember/.test(L.o)) SO.jab(L, x, z, a, r * .8, Math.min(2.8, r * .42), .13, .9 * Math.min(1.5, s)); }
    else { const r = len + .3; SO.slash(x, z, a, 6.28, r, f, { w: .4, dur: .22, y: .8, rev: L.h2 > .5 }); if (big) { BG.heave(x, z, r * .9, .5); } SO.bits(x, .3, z, 6, f === 'blade' ? 'rock' : f, .2, 4, 'rock', .7); } }
  else if (k === 'beam') SO.lance(x + c * .5, z + sn * .5, a, (m.len || 12) - .5, m.wid || 1.4, L, .55);
  else if (k === 'cross') { for (const t of teles) SO.lance(x, z, t.ang, m.len || 14, (m.wid || 1.5), L, .5); BG.heave(x, z, 1.8, .5); }
  else if (k === 'shot' || k === 'lob') { SO.bits(x + c * .8, 1, z + sn * .8, 4, f, .16, 3, f === 'blade' ? 'rock' : L.o, .4); }
  else if (k === 'barrage') { BG.heave(x, z, 1.4, .5); }
  else if (k === 'pull') { const Ln = m.len || 10; for (let i = -2; i <= 2; i++) { const b = a + i * (m.arc || 2.2) / 5; const px = x + Math.cos(b) * Ln * .85, pz = z + Math.sin(b) * Ln * .85; SO.dart(/chain|hand|thornvine|snake/.test(L.o) ? L : { ...L, o: f === 'thorn' ? 'thornvine' : f === 'shadow' || f === 'rune' ? 'hand' : 'chain' }, px, pz, x, z, .3, 1.5); SO.flow(px, pz, b + Math.PI, Ln * .8, .5, f === 'blade' || f === 'rock' ? 'wind' : f, .35); } BG.twister(() => [e.x, e.z], 1.6, .6, L, { H: 2.6, n: 8 }); }
  else if (k === 'wind') { const Ln = m.len || 10; for (let i = -1; i <= 1; i++) { const b = a + i * (m.arc || 1.6) / 3.2; SO.flow(x, z, b, Ln * .9, 1.3, f === 'blade' || f === 'rock' ? 'wind' : f, .5); SO.slash(x + Math.cos(b), z + Math.sin(b), b, 1.1, 1.6, f === 'blade' ? 'wind' : f, { go: 13, w: .4, dur: .1, hold: .42, tilt: i * .3 }); } for (let i = 0; i < 4; i++) { const d = Ln * (i + 1) / 5, b = a + SO.rnd(-.5, .5) * (m.arc || 1.6); SO.bits(x + Math.cos(b) * d, .5, z + Math.sin(b) * d, 3, f, .4, 4, L.o === 'rock' ? 'rock' : L.o, .8); } }
  else if (k === 'summon') { for (let i = 0; i < 3; i++) { const b = i * 2.1 + L.h * 6; BG.geyser(x + Math.cos(b) * 2, z + Math.sin(b) * 2, .5, 2, .8, f === 'blade' ? 'shadow' : f); } }
  else if (k === 'buff' || k === 'fog') { SO.wreath(() => [e.x, e.z], m.buff === 'shield' ? { ...L, o: 'shield', f: 'blade' } : L, 8, 1.1, 1 + (e.d.r || .5)); }
  else if (k === 'boom') SO.blast(x, z, m.rad || 1.8); }
// 広がる波: 半径rの所の床が、輪の形に突き上がる
export function ringWall(W: World, e: Enemy, m: Move, r: number, i: number) { const L = lookFoe(e, m); Sfx.play(matSe(L), .85, (e.x - W.hero.x) * .06); const n = Math.min(22, Math.round(4 + r * 2.4)); const R = W.room; const o = L.f === 'rock' || L.f === 'blade' ? 'spire' : L.f === 'ice' ? 'icicle' : L.f === 'thorn' ? 'thornvine' : L.f === 'shadow' ? 'spire' : L.f === 'light' || L.f === 'rune' ? 'crystal' : ''; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + i * .4; const x = e.x + Math.cos(a) * r * .94, z = e.z + Math.sin(a) * r * .94; if (x < R.x0 || x > R.x1 || z < R.z0 || z > R.z1 + .5) continue; if (o) SO.rise({ ...L, o, f: L.f === 'blade' ? 'rock' : L.f }, x, z, .55 + r * .03, .55, k); else if (L.f === 'lava') { if (k % 2 === 0) SO.blast(x, z, .75, .9); } else if (L.f === 'bolt') { const b = a + 6.283 / n; SO.zap(x, z, e.x + Math.cos(b) * r * .94, e.z + Math.sin(b) * r * .94, 1.1, .4, .4, .3); } else if (k % 2 === 0) SO.crown(x, z, .8, L.f === 'wind' || L.f === 'petal' ? 'wind' : L.f); } if (i === 0) BG.heave(e.x, e.z, Math.min(2.2, r), .5); }
// 弾: 技の物そのものに、当たると痛いことが一目で分かる赤い縁をつける
const rimM = new THREE.MeshBasicMaterial({ color: 0xff2a1e, side: THREE.BackSide });
export function foeShot(L: Look, size: number) { const F = SO.flyer(L, size * .72); const g = F.o; const body = g.children[0] as THREE.Mesh; const rim = new THREE.Mesh(body.geometry, rimM); rim.scale.setScalar(1.22); rim.renderOrder = 5; body.add(rim); return F; }
export function lookCol(col: number): Look { return SO.foeLook('', col); }
export type { Fam };
