import { Sfx } from '../engine/audio';
// 戦闘の空間演出: 技の構え、地面から噴き出す攻撃(ひび→光→盛り上がり→突き破る→破片→余熱)、属性ごとの当たり、
// 敵の体の動き(ため→振り抜き→戻り)、光源の明滅。どの技も「名前」から形・数・並びを決めるので、同じ系統でも見た目が分かれる。
import * as THREE from 'three';
import type { World } from './world';
import { spriteFlash } from '../engine/sprite';
import { erupt, impactForm } from '../engine/erupt';
import { crack, profOf } from './swing';

// 名前 → 0..1 の決まった値(技ごとの個性づけ)
export const hash = (s: string, k = 0) => { let h = 2166136261 ^ k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; };
import type { Fam } from '../engine/solid'; export type { Fam };
export function famOf(elem: string | undefined, w: string, name = ''): Fam {
  if (elem === 'burn') return 'lava'; if (elem === 'ice' || elem === 'slow') return 'ice'; if (elem === 'shock') return 'bolt'; if (elem === 'poison') return 'toxic'; if (elem === 'curse') return 'shadow'; if (elem === 'bleed') return 'blood'; if (elem === 'root') return 'thorn';
  if (/炎|焔|火|爆|灼|紅蓮|熱/.test(name)) return 'lava'; if (/氷|凍|霜|雪|冷|氷柱/.test(name)) return 'ice'; if (/雷|電|稲|閃/.test(name)) return 'bolt'; if (/闇|影|冥|呪|夜|黒/.test(name)) return 'shadow'; if (/花|桜|華|蝶|舞/.test(name)) return 'petal'; if (/毒|瘴/.test(name)) return 'toxic'; if (/茨|蔓|根|樹|葉/.test(name)) return 'thorn'; if (/墨|筆|書/.test(name)) return 'ink';
  if (/水|波|潮|雨|泡/.test(name)) return 'water'; if (/風|嵐|旋|空/.test(name)) return 'wind'; if (/光|聖|星|陽|天/.test(name)) return 'light'; if (/岩|地|山|砕|震/.test(name)) return 'rock'; if (/紋|陣|符|魔|呪文|術/.test(name)) return 'rune'; if (/月|星/.test(name)) return 'light'; if (/刃|剣|斬|閃/.test(name)) return 'blade';
  const p = profOf(w); return p.kind === 'heavy' || p.kind === 'guard' ? 'rock' : p.kind === 'magic' ? 'rune' : p.kind === 'ink' ? 'ink' : p.spark === 'petal' ? 'petal' : p.kind === 'whip' || p.kind === 'ranged' ? 'wind' : 'blade'; }
const FC: Record<Fam, [number, number, number]> = { // 本体・発光・粒
  blood: [0x5a0a14, 0xd83048, 0xff8090],
  lava: [0x3a2218, 0xff6a20, 0xffa040], ice: [0xb8e8ff, 0x8ad8ff, 0xffffff], bolt: [0xfff8c0, 0xfff06a, 0xffffff], toxic: [0x4a6a2a, 0x9aff5a, 0xc8ff8a], shadow: [0x1a0a2a, 0xb06aff, 0x6a3a9a], thorn: [0x3a5a22, 0x8adf7a, 0xb8ff9a],
  rock: [0x8a7a62, 0xffc070, 0xb8a888], rune: [0xe8e0ff, 0xb08aff, 0xffffff], blade: [0xe8f0ff, 0x8ac8ff, 0xffffff], ink: [0x0c0c18, 0x4a6aff, 0x1a1a2a], petal: [0xffd0e8, 0xff9ad8, 0xffffff], wind: [0xe8fff8, 0x9affd8, 0xffffff], water: [0x5ab8e8, 0x8ae8ff, 0xffffff], light: [0xfff8e0, 0xffe08a, 0xffffff] };

const glowT = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return t = new THREE.CanvasTexture(c); }; })();
// ---- 光の明滅: 実際の光源を増やすと影の計算が重くなり、端末によっては描画が壊れるので、
// 床を照らす光の広がり(加算の円)と、宙のにじみで表す ----
export function lightFlash(W: World, x: number, y: number, z: number, col: number, power: number, dur: number) { const sc = W.R.scene; const c = new THREE.Color(col as any); spriteFlash(x, y, z, c, power, dur);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowT(), color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); floor.rotation.x = -Math.PI / 2; floor.position.set(x, .03, z); floor.renderOrder = 2; const R0 = 2 + power * 1.5; floor.scale.setScalar(R0 * 2); sc.add(floor);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); halo.position.set(x, y, z); halo.scale.setScalar(1.6 + power * 1.2); halo.renderOrder = 8; sc.add(halo);
  W.fx.add({ t: 0, T: dur, objs: [floor, halo], up: (f) => { const k = Math.pow(1 - f.t / f.T, 1.6); (floor.material as THREE.MeshBasicMaterial).opacity = Math.min(.12, .05 * power) * k; halo.material.opacity = Math.min(.1, .05 * power) * k; } }); }

// 地面から噴き出す一連の動き: ひびが走る→突き破る→とどまる→崩れる→跡が残る。r=範囲、key=技の名前(形・数・並びが変わる)、scale=規模
export function ground(W: World, x: number, z: number, r: number, fam: Fam, key: string, scale = 1) { const [, gc] = FC[fam];
  crack(W, x, z, r * 1.15, fam === 'ink' || fam === 'shadow' ? 0x000000 : 0x1a120c); lightFlash(W, x, .4, z, gc, .5, .3);
  W.fx.after(.11, () => { erupt(fam, x, z, r, key, scale); lightFlash(W, x, 1, z, gc, 1 + scale, .5); W.R.shake = Math.max(W.R.shake, .08 + r * .04 * scale); if (fam === 'ink') W.hazardInk(x, z, r * .9); }); }

// ---- 技の構え: 体が武器を引き、足もとに属性の紋、光が集まる ----
export function cast(W: World, key: string, fam: Fam, power = 1) { const H = W.hero; const [, gc, pc] = FC[fam]; const fx = W.fx; const h1 = hash(key, 7);
  H.playStep(Math.floor(h1 * 3) % 3, .18 + h1 * .12); H.a.mat.uniforms.uFlash.value = .35; (H.a.mat.uniforms.uFlashCol.value as THREE.Color).setHex(gc);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1.1, 40), new THREE.MeshBasicMaterial({ color: gc, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(H.x, .05, H.z); W.R.scene.add(ring);
  const c = new THREE.Color(pc); for (let i = 0; i < 10 * power; i++) { const a = Math.random() * 6.28, r = 1.4 + Math.random(); fx.p.emit({ x: H.x + Math.cos(a) * r, y: .3 + Math.random() * 1.4, z: H.z + Math.sin(a) * r, vx: -Math.cos(a) * r * 4, vz: -Math.sin(a) * r * 4, c, s: .18, life: .25, drag: 0 }); }
  lightFlash(W, H.x, 1.4, H.z, gc, .8 * power, .35);
  W.fx.add({ t: 0, T: .45, objs: [ring], up: (f) => { const k = f.t / f.T; ring.scale.setScalar(.6 + k * 1.8 * power); (ring.material as THREE.MeshBasicMaterial).opacity = 1 - k; } }); }

// ---- 属性ごとの当たり ----
export function hitFam(W: World, x: number, y: number, z: number, fam: Fam, big = false) { impactForm(fam, x, y, z, big); if (big) lightFlash(W, x, y, z, FC[fam][1], .7, .16); }

// ---- 敵の体の動き: ため(のけぞり・縮む・光る)→振り抜き(伸びる・前へ出る・残像)→戻り(ゆっくり元へ) ----
// 体の大きさで重さを変える。返り値の値を描画時に足す
// 主人公の体の使い方: 溜め(引く)→振り(踏みこみ・伸び)→当たりの反動→戻り。向きの切り替え・急停止・着地・のけぞりもここで付ける
export function heroPose(h: any, dt: number) { const A = h.a, st = h.state, sx0 = h.dir === 's' ? (h.fx < 0 ? -1 : 1) : h.fx * .5, up = h.dir === 's' ? 0 : h.fz; let sx = 1, sy = 1, off = 0, lean = 0, bulge = 0; const E = (k: number) => k * k * (3 - 2 * k);
  if (st === 'atk' && h.cur) { const spd = h.w.spd * h.st.aspd * 1.18 * h.W.skills.buf('aspd'); const T = h.cur.dur / spd, hit = Math.min(T * .8, h.cur.hit / spd); const heavy = /hammer|axe|scythe|gunlance|hero/.test(h.w.id) ? 1.45 : /dagger|fist|fan|whip/.test(h.w.id) ? .75 : 1; const fin = (h.step === 2 || h.step < 0 ? 1.35 : 1) * heavy; if (h.t < hit * .55) { const k = E(h.t / (hit * .55)); lean = -.15 * k * fin; sy = 1 - .055 * k * fin; sx = 1 + .05 * k * fin; off = -.09 * k * fin; bulge = -.03 * k * fin; } else if (h.t < hit) { const k = (h.t - hit * .55) / (hit * .45); const e = k * k; lean = (-.15 + .43 * e) * fin; sy = 1 - .055 * fin + .11 * e * fin; sx = 1 + .05 * fin - .09 * e * fin; off = (-.09 + .27 * e) * fin; bulge = .05 * e * fin; } else { const k = Math.min(1, (h.t - hit) / Math.max(.08, T - hit)); const d = Math.exp(-k * 4.2) * Math.cos(k * 7.5); lean = .28 * d * fin; off = .18 * (1 - E(k)) * fin; sy = 1 - .05 * d * fin; sx = 1 + .045 * d * fin; } if (h.charging && h.chargeT > .2) { const q = Math.min(1, h.chargeT); lean = -.2 * q; sy = 1 - .08 * q + Math.sin(h.t * 34) * .006 * q; sx = 1 + .06 * q; } }
  else if (st === 'dodge') { const k = Math.min(1, h.t / h.dgs.dur); lean = .3 * (1 - k); sx = 1 + .12 * Math.sin(k * Math.PI); sy = 1 - .12 * Math.sin(k * Math.PI); }
  else if (st === 'hurt') { const k = Math.min(1, h.t / .28); lean = -.36 * (1 - k); sx = 1 + .1 * (1 - k); sy = 1 - .1 * (1 - k); }
  if (h.pst !== st) { if (h.pst === 'dodge' && st !== 'dodge') { h.landT = .2; for (let i = 0; i < 5; i++) h.W.fx.p.emit({ x: h.x + (Math.random() - .5) * .6, y: .1, z: h.z + (Math.random() - .5) * .3, vx: (Math.random() - .5) * 2.6, vy: .6 + Math.random() * .6, c: DUST_C, s: .22, s1: .4, life: .35, drag: 2.5 }); } h.pst = st; }
  if (h.landT > 0) { h.landT -= dt; const k = Math.max(0, h.landT / .2); sy *= 1 - .14 * k; sx *= 1 + .11 * k; }
  // 走り出しと急停止の砂ぼこり、足のはこびに合わせた上下
  const v = Math.hypot(h.vx, h.vz), pv = h.pv || 0; h.pv = pv + (v - pv) * Math.min(1, dt * 14); if (st === 'free') { if (v > 3) { h.runT = (h.runT || 0) + dt; } else { if ((h.runT || 0) > .18) { h.landT = Math.max(h.landT || 0, .06); } h.runT = 0; } }
  const tw = A.turn; sx *= 1 - .08 * Math.sin(Math.min(1, tw) * Math.PI); /* 体重移動は絵そのものに入っているので、板のしなりは控えめに */ lean *= .45; off *= .7; A.lean = lean * sx0; A.bulge = bulge * sx0; A.mesh.scale.set(sx, sy, 1); if (off) { A.mesh.position.x += h.fx * off; A.mesh.position.z += h.fz * off; } A.mesh.rotation.x = -.3 + (up ? -lean * .5 * Math.sign(up) : 0); }
const DUST_C = new THREE.Color(.72, .66, .6);
export function enemyPose(e: any, dt: number) { const st = e.state, t = e.t; const heavy = Math.min(2.2, (e.d.scale || 1) * (e.boss ? 1.4 : 1)); let sx = 1, sy = 1, off = 0, tilt = 0;
  if (st === 'wind' && e.mv) { const T = Math.max(.15, e.mv.wind || .5); const k = Math.min(1, t / T); const ease = k * k * (3 - 2 * k); sx = 1 + .1 * ease / Math.sqrt(heavy); sy = 1 - .1 * ease / Math.sqrt(heavy); off = -.25 * ease; tilt = -.12 * ease / heavy;
    e.a.mat.uniforms.uFlash.value = Math.max(e.a.mat.uniforms.uFlash.value, .03 + .13 * ease * (.6 + .4 * Math.sin(t * 22))); (e.a.mat.uniforms.uFlashCol.value as THREE.Color).set(e.mv.col || e.col); }
  else if (st === 'act') { const k = Math.min(1, t / (.12 * heavy)); const out = 1 - Math.pow(1 - k, 3); sx = 1 - .06 * (1 - out); sy = 1 + .14 * (1 - out); off = .45 * (1 - k * .3); tilt = .14 * (1 - k) / heavy; }
  else if (st === 'rec') { const T = Math.max(.2, e.mv?.rec ?? .5); const k = Math.min(1, t / T); off = .3 * (1 - k); sy = 1 - .05 * Math.sin(k * Math.PI); sx = 1 + .05 * Math.sin(k * Math.PI); }
  if (e.squash > 0) { const k = e.squash / .18; sx *= 1 + k * .14 / heavy; sy *= 1 - k * .1 / heavy; off -= k * .2 / heavy; }
  // しなり: 構えで引き、振りで前へ。重い敵ほどゆっくり小さく
  { const A = e.a; const dir = e.fx < 0 ? -1 : 1; A.soft = .8 / Math.sqrt(heavy); const H = Math.min(4, A.mat.uniforms.uH.value); let ln = 0; if (st === 'wind' && e.mv) ln = -.11 * Math.min(1, t / Math.max(.15, e.mv.wind || .5)); else if (st === 'act') ln = .16; else if (st === 'rec') ln = .05 * Math.max(0, 1 - t * 2); else if (st === 'hurt' || st === 'stun') ln = -.08; A.lean = ln * dir * H * .5 / Math.sqrt(heavy); sx *= 1 - .22 * Math.sin(Math.min(1, A.turn) * Math.PI) / Math.sqrt(heavy); }
  return { sx, sy, off, tilt: tilt * (heavy > 1.2 ? .35 : .7) }; }

