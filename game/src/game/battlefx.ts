// 戦闘の空間演出: 技の構え、地面から噴き出す攻撃(ひび→光→盛り上がり→突き破る→破片→余熱)、属性ごとの当たり、
// 敵の体の動き(ため→振り抜き→戻り)、光源の明滅。どの技も「名前」から形・数・並びを決めるので、同じ系統でも見た目が分かれる。
import * as THREE from 'three';
import type { World } from './world';
import { spriteFlash } from '../engine/sprite';
import { crack, profOf, arcRibbon, lineRibbon } from './swing';

// 名前 → 0..1 の決まった値(技ごとの個性づけ)
export const hash = (s: string, k = 0) => { let h = 2166136261 ^ k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10000) / 10000; };
export type Fam = 'lava' | 'ice' | 'bolt' | 'toxic' | 'shadow' | 'thorn' | 'rock' | 'rune' | 'blade' | 'ink' | 'petal' | 'wind' | 'water' | 'light';
export function famOf(elem: string | undefined, w: string, name = ''): Fam {
  if (elem === 'burn') return 'lava'; if (elem === 'ice' || elem === 'slow') return 'ice'; if (elem === 'shock') return 'bolt'; if (elem === 'poison') return 'toxic'; if (elem === 'curse' || elem === 'bleed') return 'shadow'; if (elem === 'root') return 'thorn';
  if (/水|波|潮|雨|泡/.test(name)) return 'water'; if (/風|嵐|旋|空/.test(name)) return 'wind'; if (/光|聖|星|陽|天/.test(name)) return 'light'; if (/岩|地|山|砕|震/.test(name)) return 'rock';
  const p = profOf(w); return p.kind === 'heavy' || p.kind === 'guard' ? 'rock' : p.kind === 'magic' ? 'rune' : p.kind === 'ink' ? 'ink' : p.spark === 'petal' ? 'petal' : p.kind === 'whip' || p.kind === 'ranged' ? 'wind' : 'blade'; }
const FC: Record<Fam, [number, number, number]> = { // 本体・発光・粒
  lava: [0x3a2218, 0xff6a20, 0xffa040], ice: [0xb8e8ff, 0x8ad8ff, 0xffffff], bolt: [0xfff8c0, 0xfff06a, 0xffffff], toxic: [0x4a6a2a, 0x9aff5a, 0xc8ff8a], shadow: [0x1a0a2a, 0xb06aff, 0x6a3a9a], thorn: [0x3a5a22, 0x8adf7a, 0xb8ff9a],
  rock: [0x8a7a62, 0xffc070, 0xb8a888], rune: [0xe8e0ff, 0xb08aff, 0xffffff], blade: [0xe8f0ff, 0x8ac8ff, 0xffffff], ink: [0x0c0c18, 0x4a6aff, 0x1a1a2a], petal: [0xffd0e8, 0xff9ad8, 0xffffff], wind: [0xe8fff8, 0x9affd8, 0xffffff], water: [0x5ab8e8, 0x8ae8ff, 0xffffff], light: [0xfff8e0, 0xffe08a, 0xffffff] };

const glowT = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return t = new THREE.CanvasTexture(c); }; })();
// ---- 光の明滅: 実際の光源を増やすと影の計算が重くなり、端末によっては描画が壊れるので、
// 床を照らす光の広がり(加算の円)と、宙のにじみで表す ----
export function lightFlash(W: World, x: number, y: number, z: number, col: number, power: number, dur: number) { const sc = W.R.scene; const c = new THREE.Color(col as any); spriteFlash(x, y, z, c, power, dur);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowT(), color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); floor.rotation.x = -Math.PI / 2; floor.position.set(x, .03, z); floor.renderOrder = 2; const R0 = 3 + power * 2.6; floor.scale.setScalar(R0 * 2); sc.add(floor);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); halo.position.set(x, y, z); halo.scale.setScalar(1.6 + power * 1.2); halo.renderOrder = 8; sc.add(halo);
  W.fx.add({ t: 0, T: dur, objs: [floor, halo], up: (f) => { const k = Math.pow(1 - f.t / f.T, 1.6); (floor.material as THREE.MeshBasicMaterial).opacity = Math.min(1, .35 * power) * k; halo.material.opacity = Math.min(1, .5 * power) * k; } }); }

// ---- 地面を盛り上げて突き破るもの(属性ごとの形) ----
const coneG = new THREE.ConeGeometry(.5, 1, 6, 1); coneG.translate(0, .5, 0); const crysG = new THREE.OctahedronGeometry(.5, 0); crysG.scale(.55, 1.6, .55); crysG.translate(0, .7, 0);
const bladeG = new THREE.BoxGeometry(.12, 1.4, .5); bladeG.translate(0, .55, 0); const pillarG = new THREE.CylinderGeometry(.45, .45, 1, 12, 1, true); pillarG.translate(0, .5, 0);
const matC = new Map<string, THREE.Material>();
const famMat = (f: Fam) => { const k = 'm' + f; if (matC.has(k)) return matC.get(k)!; const [b, g] = FC[f]; let m: THREE.Material;
  if (f === 'ice' || f === 'rune' || f === 'light' || f === 'water') m = new THREE.MeshStandardMaterial({ color: b, emissive: g, emissiveIntensity: .6, roughness: .15, metalness: .1, transparent: true, opacity: .85 });
  else if (f === 'bolt' || f === 'wind') m = new THREE.MeshBasicMaterial({ color: g, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  else if (f === 'blade') m = new THREE.MeshStandardMaterial({ color: 0xd8e0f0, emissive: g, emissiveIntensity: .35, roughness: .2, metalness: .9 });
  else m = new THREE.MeshStandardMaterial({ color: b, emissive: g, emissiveIntensity: f === 'lava' ? .9 : .25, roughness: .85, flatShading: true });
  matC.set(k, m); return m; };


// 地面から噴き出す一連の動き。r=範囲、key=技の名前(形・数・並びが変わる)、scale=規模(奥義は大きく)
export function ground(W: World, x: number, z: number, r: number, fam: Fam, key: string, scale = 1) {
  const sc = W.R.scene, fx = W.fx; const [, gc, pc] = FC[fam]; const h1 = hash(key, 1), h2 = hash(key, 2), h3 = hash(key, 3);
  // 1. ひび割れが走る(下から光が漏れる)
  crack(W, x, z, r * 1.15, fam === 'ink' || fam === 'shadow' ? 0x000000 : 0x1a120c);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.4, r * 2.4), new THREE.MeshBasicMaterial({ map: glowT(), color: gc, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); glow.rotation.x = -Math.PI / 2; glow.position.set(x, .04, z); glow.renderOrder = 2; sc.add(glow);
  // 2. 盛り上がって突き破る: 並び(輪・散らばり・中心の大きな一本・扇)
  const n = Math.max(3, Math.round((3 + h1 * 6) * Math.min(1.8, r / 1.6) * scale)); const lay = Math.floor(h2 * 4); const spikes: THREE.Mesh[] = [];
  const geo = fam === 'ice' || fam === 'rune' || fam === 'light' ? crysG : fam === 'blade' ? bladeG : fam === 'bolt' || fam === 'wind' || fam === 'water' ? pillarG : coneG; const mat = famMat(fam);
  if (fam !== 'petal' && fam !== 'ink') for (let i = 0; i < n; i++) { let px: number, pz: number, hh: number; const a = i / n * Math.PI * 2 + h3 * 6;
    if (lay === 0) { px = x + Math.cos(a) * r * .7; pz = z + Math.sin(a) * r * .7; hh = .9 + h1 * .8; } else if (lay === 1) { const rr = Math.sqrt(Math.random()) * r * .9; px = x + Math.cos(a * 2.3) * rr; pz = z + Math.sin(a * 2.3) * rr; hh = .6 + Math.random() * 1.1; } else if (lay === 2) { const big = i === 0; px = x + (big ? 0 : Math.cos(a) * r * .55); pz = z + (big ? 0 : Math.sin(a) * r * .55); hh = big ? 2.2 + h2 : .7 + Math.random() * .5; } else { const t = (i / Math.max(1, n - 1) - .5) * 1.6; px = x + Math.cos(h3 * 6 + t) * r * .75; pz = z + Math.sin(h3 * 6 + t) * r * .75; hh = 1 + Math.random() * .8; }
    hh *= scale * (fam === 'bolt' || fam === 'wind' || fam === 'water' ? 2.2 : 1); const m = new THREE.Mesh(geo, mat); m.position.set(px, -hh, pz); m.scale.set(.7 + Math.random() * .5, hh, .7 + Math.random() * .5); m.rotation.set((Math.random() - .5) * .45, Math.random() * 6, (Math.random() - .5) * .45); m.userData.h = hh; m.userData.d = Math.random() * .12; sc.add(m); spikes.push(m); }
  // 3. 時間に沿って: ひび(0〜.12)→光(.05〜)→突き破る(.12〜.3)→とどまる→沈む(.8〜1.2)→余熱(〜1.8)
  let burst = false; const T = 1.8;
  fx.add({ t: 0, T, objs: [], up: (f) => { const t = f.t; (glow.material as THREE.MeshBasicMaterial).opacity = Math.min(1, t * 8) * (t < .9 ? 1 : Math.max(0, 1 - (t - .9) / .9)) * (fam === 'lava' ? 1 : .7);
    for (const m of spikes) { const tt = t - .12 - m.userData.d; const hh = m.userData.h; const k = tt < 0 ? 0 : tt < .14 ? 1 - Math.pow(1 - tt / .14, 3) * 1.08 : tt < .7 ? 1 : Math.max(0, 1 - (tt - .7) / .4); m.position.y = -hh + hh * Math.min(1.06, k) - (fam === 'bolt' || fam === 'wind' ? 0 : .05); if (fam === 'bolt' || fam === 'wind') { (m.material as THREE.MeshBasicMaterial).opacity = .8; m.rotation.y += .3; } }
    if (!burst && t > .12) { burst = true; fx.shock(x, z, r * 1.2, gc); lightFlash(W, x, 1, z, gc, 1 + scale, .5); W.R.shake = Math.max(W.R.shake, .08 + r * .04 * scale);
      // 破片(地面の色の塊と、属性の粒)
      for (let i = 0; i < 12 + r * 6; i++) { const a = Math.random() * 6.28, s = 2 + Math.random() * 5; fx.p.emit({ x: x + Math.cos(a) * r * .4, y: .2, z: z + Math.sin(a) * r * .4, vx: Math.cos(a) * s, vy: 3 + Math.random() * 5, vz: Math.sin(a) * s, c: new THREE.Color(fam === 'ice' ? 0xd8f4ff : 0x7a6a52), s: .22 + Math.random() * .2, s1: .08, life: .8, g: 14 }); }
      const pcol = new THREE.Color(pc); for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, rr = Math.random() * r; fx.p.emit({ x: x + Math.cos(a) * rr, y: .3, z: z + Math.sin(a) * rr, vx: Math.cos(a) * 1.5, vy: fam === 'lava' ? 4 + Math.random() * 3 : 2 + Math.random() * 3, vz: Math.sin(a) * 1.5, c: pcol, s: fam === 'petal' ? .25 : .2, life: .9, drag: 1, g: fam === 'petal' ? 1 : 3 }); }
      if (fam === 'ink') W.hazardInk(x, z, r * .9); }
    // 余熱・冷気・煙・火の粉が残る
    if (t > .3 && Math.random() < .5) { const a = Math.random() * 6.28, rr = Math.random() * r; const res = fam === 'lava' ? 0xffa040 : fam === 'ice' ? 0xe8f8ff : fam === 'toxic' ? 0x9aff5a : fam === 'shadow' ? 0x6a3a9a : 0x9a8a72;
      fx.p.emit({ x: x + Math.cos(a) * rr, y: .2, z: z + Math.sin(a) * rr, vy: fam === 'ice' ? .3 : 1.2, c: new THREE.Color(res), s: fam === 'lava' ? .12 : .45, s1: fam === 'lava' ? .05 : .9, life: 1, drag: .8 }); }
    if (f.t + .02 >= f.T) { for (const m of spikes) sc.remove(m); sc.remove(glow); glow.geometry.dispose(); (glow.material as THREE.Material).dispose(); } } });
}

// ---- 技の構え: 体が武器を引き、足もとに属性の紋、光が集まる ----
export function cast(W: World, key: string, fam: Fam, power = 1) { const H = W.hero; const [, gc, pc] = FC[fam]; const fx = W.fx; const h1 = hash(key, 7);
  H.playStep(Math.floor(h1 * 3) % 3, .18 + h1 * .12); H.a.mat.uniforms.uFlash.value = .35; (H.a.mat.uniforms.uFlashCol.value as THREE.Color).setHex(gc);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1.1, 40), new THREE.MeshBasicMaterial({ color: gc, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(H.x, .05, H.z); W.R.scene.add(ring);
  const c = new THREE.Color(pc); for (let i = 0; i < 10 * power; i++) { const a = Math.random() * 6.28, r = 1.4 + Math.random(); fx.p.emit({ x: H.x + Math.cos(a) * r, y: .3 + Math.random() * 1.4, z: H.z + Math.sin(a) * r, vx: -Math.cos(a) * r * 4, vz: -Math.sin(a) * r * 4, c, s: .18, life: .25, drag: 0 }); }
  lightFlash(W, H.x, 1.4, H.z, gc, .8 * power, .35);
  W.fx.add({ t: 0, T: .45, objs: [ring], up: (f) => { const k = f.t / f.T; ring.scale.setScalar(.6 + k * 1.8 * power); (ring.material as THREE.MeshBasicMaterial).opacity = 1 - k; } }); }

// ---- 属性ごとの当たり ----
export function hitFam(W: World, x: number, y: number, z: number, fam: Fam, big = false) { const fx = W.fx; const [, gc, pc] = FC[fam]; const c = new THREE.Color(pc), g = new THREE.Color(gc); const n = big ? 12 : 6;
  switch (fam) {
    case 'lava': for (let i = 0; i < n; i++) fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - .5) * 4, c: new THREE.Color(i % 2 ? 0xff6a20 : 0xffc060), s: .16, life: .6, g: 5 }); fx.p.emit({ x, y: y + .3, z, vy: 1, c: new THREE.Color(0x4a3a32), s: .5, s1: 1.2, life: .8, drag: 1 }); break;
    case 'ice': for (let i = 0; i < n; i++) fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 6, vy: 1 + Math.random() * 3, vz: (Math.random() - .5) * 6, c: new THREE.Color(0xe8f8ff), s: .2, s1: .05, life: .5, g: 9 }); fx.shock(x, z, .8, gc); break;
    case 'bolt': for (let i = 0; i < 3; i++) fx.p.emit({ x: x + (Math.random() - .5) * .6, y: y + 1.5, z: z + (Math.random() - .5) * .6, vy: -18, c: g, s: .2, s1: .1, life: .1, drag: 0 }); fx.p.emit({ x, y, z, c, s: 1.4, s1: .1, life: .08 }); break;
    case 'toxic': for (let i = 0; i < n; i++) fx.p.emit({ x: x + (Math.random() - .5) * .6, y, z: z + (Math.random() - .5) * .6, vy: .8 + Math.random(), c: g, s: .18, s1: .3, life: .7, drag: 1 }); break;
    case 'shadow': for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; fx.p.emit({ x, y, z, vx: Math.cos(a) * 2, vy: 1.5, vz: Math.sin(a) * 2, c: new THREE.Color(i % 2 ? 0x2a1040 : 0xb06aff), s: .3, s1: .6, life: .6, drag: 1.5 }); } break;
    case 'thorn': case 'petal': for (let i = 0; i < n; i++) fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 4, vy: 1 + Math.random() * 2, vz: (Math.random() - .5) * 4, c: i % 2 ? c : g, s: .2, life: .8, drag: 1.2, g: 2 }); break;
    case 'water': for (let i = 0; i < n; i++) fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - .5) * 4, c: new THREE.Color(0xa8e8ff), s: .16, life: .5, g: 10 }); fx.shock(x, z, .7, gc); break;
    case 'wind': for (let i = 0; i < n; i++) { const a = i / n * 6.28; fx.p.emit({ x, y, z, vx: Math.cos(a) * 6, vz: Math.sin(a) * 6, vy: .5, c, s: .12, s1: .02, life: .25, drag: 2 }); } break;
    default: fx.p.emit({ x, y, z, c, s: big ? 1.4 : .9, s1: .1, life: .1 }); for (let i = 0; i < n; i++) fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 5, vy: 1 + Math.random() * 2, vz: (Math.random() - .5) * 5, c: g, s: .14, life: .4, drag: 2 });
  } }

// ---- 敵の体の動き: ため(のけぞり・縮む・光る)→振り抜き(伸びる・前へ出る・残像)→戻り(ゆっくり元へ) ----
// 体の大きさで重さを変える。返り値の値を描画時に足す
export function enemyPose(e: any, dt: number) { const st = e.state, t = e.t; const heavy = Math.min(2.2, (e.d.scale || 1) * (e.boss ? 1.4 : 1)); let sx = 1, sy = 1, off = 0, tilt = 0;
  if (st === 'wind' && e.mv) { const T = Math.max(.15, e.mv.wind || .5); const k = Math.min(1, t / T); const ease = k * k * (3 - 2 * k); sx = 1 + .1 * ease / Math.sqrt(heavy); sy = 1 - .1 * ease / Math.sqrt(heavy); off = -.25 * ease; tilt = -.12 * ease / heavy;
    e.a.mat.uniforms.uFlash.value = Math.max(e.a.mat.uniforms.uFlash.value, .12 + .25 * ease * (.6 + .4 * Math.sin(t * 22))); (e.a.mat.uniforms.uFlashCol.value as THREE.Color).set(e.mv.col || e.col); }
  else if (st === 'act') { const k = Math.min(1, t / (.12 * heavy)); const out = 1 - Math.pow(1 - k, 3); sx = 1 - .06 * (1 - out); sy = 1 + .14 * (1 - out); off = .45 * (1 - k * .3); tilt = .14 * (1 - k) / heavy; }
  else if (st === 'rec') { const T = Math.max(.2, e.mv?.rec ?? .5); const k = Math.min(1, t / T); off = .3 * (1 - k); sy = 1 - .05 * Math.sin(k * Math.PI); sx = 1 + .05 * Math.sin(k * Math.PI); }
  if (e.squash > 0) { const k = e.squash / .18; sx *= 1 + k * .14 / heavy; sy *= 1 - k * .1 / heavy; off -= k * .2 / heavy; }
  return { sx, sy, off, tilt: tilt * (heavy > 1.2 ? .35 : .7) }; }

// 振り抜いた瞬間: 攻撃の種類ごとに体の前に出るもの
export function enemyRelease(W: World, e: any, kind: string, col: number) { const fx = W.fx; const heavy = (e.d.scale || 1) * (e.boss ? 1.4 : 1); const fxp = e.x + e.fx * (.8 + heavy * .3), fzp = e.z + e.fz * (.8 + heavy * .3);
  W.ghost(e.a, col); if (heavy > 1.1) W.ghost(e.a, col);
  if (kind === 'melee' || kind === 'leap') { if (heavy > 1.15) { crack(W, fxp, fzp, .8 + heavy * .5); for (let i = 0; i < 8 + heavy * 6; i++) fx.p.emit({ x: fxp + (Math.random() - .5), y: .15, z: fzp + (Math.random() - .5), vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - .5) * 4, c: new THREE.Color(0x8a7a62), s: .3, s1: .1, life: .6, g: 12 }); W.R.shake = Math.max(W.R.shake, .08 * heavy); }
    for (let i = 0; i < 8; i++) fx.p.emit({ x: e.x + e.fx * .6, y: .8 + Math.random() * .8, z: e.z + e.fz * .6, vx: e.fx * 10, vz: e.fz * 10, c: new THREE.Color(0xffffff), s: .12, s1: .02, life: .12, drag: 0 }); }
  else if (kind === 'shot' || kind === 'barrage' || kind === 'lob') { fx.p.emit({ x: fxp, y: 1, z: fzp, c: new THREE.Color(col), s: 1.3 * Math.sqrt(heavy), s1: .1, life: .12 }); lightFlash(W, fxp, 1.2, fzp, col, .8, .25); }
  else if (kind === 'beam' || kind === 'cross') { lightFlash(W, fxp, 1.2, fzp, col, 2, .5); fx.p.emit({ x: fxp, y: 1, z: fzp, c: new THREE.Color(0xffffff), s: 2, s1: .2, life: .2 }); }
  else if (kind === 'aoe' || kind === 'strikeRing' || kind === 'spikeLine' || kind === 'pillars' || kind === 'waves') { fx.shock(e.x, e.z, 1 + heavy * .6, col); lightFlash(W, e.x, 1.2, e.z, col, 1.2, .4); }
}
// 敵の範囲攻撃が地面に落ちたとき: 地面を割って噴き出す(属性は色から推定)
export function enemyGround(W: World, x: number, z: number, r: number, col: number, key: string) { const c = new THREE.Color(col); const hsl = { h: 0, s: 0, l: 0 }; c.getHSL(hsl);
  const fam: Fam = hsl.s < .25 ? 'rock' : hsl.h < .08 || hsl.h > .95 ? 'lava' : hsl.h < .18 ? 'bolt' : hsl.h < .42 ? 'toxic' : hsl.h < .58 ? 'ice' : hsl.h < .72 ? 'water' : 'shadow'; ground(W, x, z, r, fam, key, .8); }

// ---- 技の種類ごとの見せ場(すべての技に、振りの帯と、その技の形に合った地面・空間の表現を足す) ----
const decalT = new Map<string, THREE.Texture>();
function glyphTex(kind: 'swirl' | 'sigil' | 'scorch') { if (decalT.has(kind)) return decalT.get(kind)!; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; g.translate(128, 128); g.strokeStyle = '#fff'; g.fillStyle = '#fff';
  if (kind === 'swirl') { for (let k = 0; k < 5; k++) { g.lineWidth = 6 - k; g.beginPath(); for (let i = 0; i < 80; i++) { const a = i / 80 * Math.PI * 1.6 + k * 1.26, r = 20 + i * 1.3; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); } }
  else if (kind === 'sigil') { g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 118, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 96, 0, 7); g.stroke(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 96, Math.sin(a) * 96); g.lineTo(Math.cos(a + 2.09) * 96, Math.sin(a + 2.09) * 96); g.stroke(); g.beginPath(); g.arc(Math.cos(a) * 107, Math.sin(a) * 107, 6, 0, 7); g.fill(); } }
  else { const gr = g.createLinearGradient(-128, 0, 128, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.15, 'rgba(255,255,255,.9)'); gr.addColorStop(.85, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-128, -20, 256, 40); }
  const t = new THREE.CanvasTexture(c); decalT.set(kind, t); return t; }
export function decal(W: World, kind: 'swirl' | 'sigil' | 'scorch', x: number, z: number, sx: number, sz: number, rot: number, col: number, life: number, spin = 0, add = true) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: glyphTex(kind), color: col, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, opacity: 0 })); m.rotation.x = -Math.PI / 2; m.rotation.z = rot; m.position.set(x, .035, z); m.renderOrder = 2; W.R.scene.add(m);
  W.fx.add({ t: 0, T: life, objs: [m], up: (f, dt) => { (m.material as THREE.MeshBasicMaterial).opacity = Math.min(1, f.t * 6) * Math.min(1, (f.T - f.t) / .4) * .85; m.rotation.z += spin * dt; } }); return m; }
export function flourish(W: World, m: string, t: any, px: number, pz: number, ang: number, fam: Fam, key: string) { const H = W.hero; const [, gc, pc] = FC[fam]; const fx = W.fx; const h1 = hash(key, 11);
  const reach = Math.min(9, (t.len || t.dist || ((t.n || 4) * (t.step || 1)) || 5));
  switch (m) {
    case 'multi': case 'blinkStab': arcRibbon(W, H.x, H.z, ang, (t.arc || 2.2), (t.reach || 2.5) * 1.05, gc, .16, .7, .95, h1 > .5); for (let i = 0; i < 10; i++) fx.p.emit({ x: H.x, y: .9 + Math.random() * .6, z: H.z, vx: Math.cos(ang) * (8 + Math.random() * 6), vz: Math.sin(ang) * (8 + Math.random() * 6), c: new THREE.Color(pc), s: .12, s1: .02, life: .2, drag: 0 }); break;
    case 'spin': case 'vortex': arcRibbon(W, H.x, H.z, ang, Math.PI * 2, (t.r || 2.4), gc, .3, .55, .8); decal(W, 'swirl', m === 'vortex' ? px : H.x, m === 'vortex' ? pz : H.z, (t.r || 2.6) * 2.4, (t.r || 2.6) * 2.4, Math.random() * 6, gc, t.life || 1.2, m === 'vortex' ? -5 : 7); break;
    case 'zone': case 'orbit': decal(W, 'sigil', t.at ? px : H.x, t.at ? pz : H.z, (t.r || 3) * 2.3, (t.r || 3) * 2.3, 0, gc, Math.min(6, t.life || 3), 1.2); arcRibbon(W, H.x, H.z, ang, Math.PI * 2, 1.4, gc, .35, .4, .6); break;
    case 'trap': case 'summon': decal(W, 'sigil', px, pz, 2.6, 2.6, 0, gc, 1.6, 3); ground(W, px, pz, 1.1, fam, key, .5); arcRibbon(W, H.x, H.z, ang, 2.2, 1.6, gc, .2, .5); break;
    case 'beam': lineRibbon(W, H.x, H.z, ang, reach, gc, .14 + (t.delay || 0), .9); decal(W, 'scorch', H.x + Math.cos(ang) * reach / 2, H.z + Math.sin(ang) * reach / 2, reach, (t.w || .8) * 2.2, -ang, fam === 'ice' ? 0x8ad8ff : 0x2a1a0a, 2.2, 0, fam === 'ice' || fam === 'rune' || fam === 'light'); lightFlash(W, H.x + Math.cos(ang) * reach, 1, H.z + Math.sin(ang) * reach, gc, 1.4, .5); break;
    case 'proj': case 'chain': lineRibbon(W, H.x, H.z, ang, 2.2, gc, .12, .6); for (let i = 0; i < 8; i++) { const a = ang + (Math.random() - .5) * .9; fx.p.emit({ x: H.x + Math.cos(ang) * .8, y: 1, z: H.z + Math.sin(ang) * .8, vx: Math.cos(a) * 6, vy: Math.random() * 2, vz: Math.sin(a) * 6, c: new THREE.Color(pc), s: .16, life: .3, drag: 3 }); } break;
    case 'dash': { lineRibbon(W, H.x, H.z, ang, t.dist || 4.5, gc, .2, 1.1, .8); decal(W, 'scorch', H.x + Math.cos(ang) * (t.dist || 4.5) / 2, H.z + Math.sin(ang) * (t.dist || 4.5) / 2, t.dist || 4.5, 1.1, -ang, 0x2a2018, 1.4, 0, false); for (let i = 0; i < 14; i++) { const k = i / 14; fx.p.emit({ x: H.x + Math.cos(ang) * k * (t.dist || 4.5), y: .15, z: H.z + Math.sin(ang) * k * (t.dist || 4.5), vy: 1 + Math.random(), c: new THREE.Color(0x9a8a72), s: .35, s1: .8, life: .6, drag: 1.5 }); } break; }
    case 'line': case 'rain': case 'nova': case 'leap': arcRibbon(W, H.x, H.z, ang, m === 'nova' ? Math.PI * 2 : 2.2, m === 'nova' ? (t.r || 2.4) * .8 : 2, gc, .2, .55, m === 'leap' ? 1.6 : .9); break;
    case 'buff': { const pil = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.1, 5, 24, 1, true), new THREE.MeshBasicMaterial({ map: glowT(), color: gc, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 })); pil.position.set(H.x, 2.5, H.z); W.R.scene.add(pil); W.fx.add({ t: 0, T: .9, objs: [pil], up: (f) => { const k = f.t / f.T; (pil.material as THREE.MeshBasicMaterial).opacity = Math.sin(k * Math.PI) * .6; pil.scale.set(1 - k * .4, 1 + k * .3, 1 - k * .4); pil.position.set(H.x, 2.5, H.z); } }); decal(W, 'sigil', H.x, H.z, 3, 3, 0, gc, 1, 2); break; }
  } }

// ---- 敵の攻撃の種類ごとの見せ場(振り抜きの瞬間) ----
export function enemyKindFx(W: World, e: any, kind: string, m: any, col: number) { const fx = W.fx; const ang = e.ang ?? Math.atan2(e.fz, e.fx); const heavy = (e.d.scale || 1) * (e.boss ? 1.4 : 1); const c = new THREE.Color(col as any);
  switch (kind) {
    case 'melee': { const L = (m.len || m.rad || 2) + .3; if (m.dash) lineRibbon(W, e.x, e.z, ang, (m.dspd || 14) * (m.dash || .3), col, m.dash || .3, .9 * Math.sqrt(heavy), .9); else arcRibbon(W, e.x, e.z, ang, m.shape === 'cone' ? (m.arc || 1.6) : m.shape === 'rect' ? .6 : Math.PI * 2, L, col, .14 * Math.sqrt(heavy), .7 * Math.sqrt(heavy), .6 + heavy * .4, Math.random() < .5); break; }
    case 'wind': case 'sweepWall': arcRibbon(W, e.x, e.z, ang, m.arc || 1.6, (m.len || 8) * .8, 0xcfeaff, .35, 1, 1); break;
    case 'pull': lineRibbon(W, e.x + Math.cos(ang) * (m.len || 10), e.z + Math.sin(ang) * (m.len || 10), ang + Math.PI, m.len || 10, col, .4, .8); break;
    case 'blink': for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28; fx.p.emit({ x: e.x, y: .2 + Math.random() * 1.8, z: e.z, vx: Math.cos(a) * 3, vz: Math.sin(a) * 3, vy: .5, c, s: .3, s1: .8, life: .4, drag: 2 }); } lightFlash(W, e.x, 1, e.z, col, 1, .3); break;
    case 'place': case 'zoneSt': case 'floorfire': case 'fog': for (const T of e.teles || []) decal(W, 'sigil', T.x, T.z, (T.w || 2) * 1.2, (T.w || 2) * 1.2, 0, col, 1.2, 2); break;
    case 'summon': decal(W, 'sigil', e.x, e.z, 4, 4, 0, col, 1.6, 2); ground(W, e.x, e.z, 1.6, 'shadow', e.d.id, .6); break;
    case 'buff': { decal(W, 'sigil', e.x, e.z, 3 * heavy, 3 * heavy, 0, col, 1.2, -2); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; fx.p.emit({ x: e.x + Math.cos(a) * 1.2, y: .2, z: e.z + Math.sin(a) * 1.2, vy: 3, c, s: .25, life: .8, drag: .5 }); } break; }
    case 'waves': case 'cross': case 'beam': decal(W, 'swirl', e.x, e.z, 3 * heavy, 3 * heavy, 0, col, .8, 6); break;
    case 'boom': ground(W, e.x, e.z, (m.rad || 1.8), 'lava', e.d.id, 1.2); break;
    case 'barrage': case 'shot': case 'lob': arcRibbon(W, e.x, e.z, ang, 1.2, .9 + heavy * .3, col, .12, .5, .8 + heavy * .3); break;
   }
  // 振りのない技(呪文・設置・光線など)にも、放つ瞬間の体の動きを帯で見せる
  if (kind === 'beam' || kind === 'cross' || kind === 'waves') lineRibbon(W, e.x, e.z, ang, 2.2 + heavy, col, .16, .8 * Math.sqrt(heavy), 1.1);
  else if (['place', 'zoneSt', 'floorfire', 'fog', 'summon', 'buff', 'boom', 'blink'].includes(kind)) arcRibbon(W, e.x, e.z, ang, Math.PI * 2, .9 + heavy * .45, col, .3, .55 * Math.sqrt(heavy), .5 + heavy * .3, (e.d.id || '').length % 2 === 0);
}
