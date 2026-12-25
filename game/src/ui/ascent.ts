// 層を登る場面: 塔の内側をめぐる大きな螺旋階段を、主人公と仲間が駆けのぼる。
// 下半分はいまの階層、上半分は次の階層の壁でできていて、階の境の石の輪を越えると、そこがもう次の層。
import * as THREE from 'three';
import { Actor, SL } from '../engine/sprite';
import { Assets } from '../engine/assets';
import { lookOf } from '../engine/atmos';
import { Sfx, stepSe } from '../engine/audio';
import { V3, TIME, Motes, LEAF1, DOT, cvs, inst, mat4, lp, ez, cl } from './pvkit';
const R1 = 1.35, R2 = 4.3, RH = 3.15, RW = 8.4, RISE = .27, NS = 24, STEPS = 58, DA = Math.PI * 2 / NS, RING = 5.3;
export interface AscOpt { fromB: string; toB: string; from: string; to: string; list: string[]; stage: string; big: boolean; mid: () => Promise<void> | void }
const h = (s: string) => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild as HTMLElement; };
// 手前側の壁の飾りは、カメラの前をふさがないように描かない
const near = <T extends THREE.Material>(m: T, d = 4.7) => { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('void main() {', `void main() { if (1. / gl_FragCoord.w < ${d.toFixed(1)}) discard;`); }; m.customProgramCacheKey = () => 'near' + d; return m; };
export class Ascent {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(40, 1, .1, 60); lowT!: THREE.MeshLambertMaterial; upT!: THREE.MeshLambertMaterial; stepM: THREE.MeshLambertMaterial; ringM: THREE.MeshLambertMaterial; winM: THREE.MeshBasicMaterial; hal: THREE.MeshBasicMaterial; shaft: THREE.MeshBasicMaterial; gate: THREE.MeshBasicMaterial; hemi: THREE.HemisphereLight; key: THREE.PointLight; mote: Motes; glow: Motes; step!: THREE.InstancedMesh; flames!: THREE.InstancedMesh; ready = false; on = false;
  constructor(public G: any) {
    const s = this.scene; const st = Assets.tex.stone; const lam = (o: any = {}) => new THREE.MeshLambertMaterial(o);
    this.lowT = lam({ side: THREE.BackSide }); this.upT = lam({ side: THREE.BackSide }); this.stepM = lam({ map: st }); this.ringM = near(lam({ map: st, color: 0xd8ccb8 }));
    const wall = (y0: number, y1: number, m: THREE.Material) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(RW, RW, y1 - y0, 40, 1, true), m); w.position.y = (y0 + y1) / 2; s.add(w); };
    wall(-7, RING, this.lowT); wall(RING, 20, this.upT);
    // 中心の柱(下と上で石の色が変わる)
    for (const [y0, y1, m] of [[-7, RING, 0], [RING, 20, 1]] as const) { const p = new THREE.Mesh(new THREE.CylinderGeometry(R1, R1, y1 - y0, 20, 1, true), lam({ map: st })); p.name = 'pil' + m; p.position.y = (y0 + y1) / 2; s.add(p); }
    for (let y = -4; y < 18; y += 2.8) { const b = new THREE.Mesh(new THREE.TorusGeometry(R1 + .02, .09, 6, 24), this.ringM); b.rotation.x = Math.PI / 2; b.position.y = y; s.add(b); }
    // 階の境の、張り出した石の輪
    for (const [r, t, y] of [[RW - .15, .42, 0], [RW - .5, .2, .42], [RW - .45, .16, -.44]]) { const q = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 48), this.ringM); q.rotation.x = Math.PI / 2; q.position.y = RING + y; s.add(q); }
    // 段・手すりの小柱
    const L: THREE.Matrix4[] = [], B: THREE.Matrix4[] = [], C: THREE.Color[] = [], R: THREE.Matrix4[] = []; const w = R2 - R1 + .3, mid = (R1 + R2) / 2 - .05;
    for (let i = 0; i < STEPS; i++) { const a = (i - 14) * DA, y = (i - 14) * RISE; L.push(mat4(Math.sin(a) * mid, y - .17, Math.cos(a) * mid, 1, 1, 1, 0, a, 0)); const v = .82 + ((i * 7) % 5) * .05; C.push(new THREE.Color(v, v, v)); if (i % 2 === 0) B.push(mat4(Math.sin(a) * (R1 + .16), y + .45, Math.cos(a) * (R1 + .16), 1, 1, 1, 0, a, 0)); }
    const sg = new THREE.BoxGeometry(1.24, .34, w); this.step = inst(s, sg, this.stepM, L, C)!; void R;
    inst(s, new THREE.CylinderGeometry(.06, .08, .9, 6), this.ringM, B);
    // 窓と、差しこむ光の帯
    const arch = new THREE.Shape(); arch.moveTo(-.62, 0); arch.lineTo(-.62, 1.7); arch.absarc(0, 1.7, .62, Math.PI, 0, true); arch.lineTo(.62, 0); arch.closePath(); const ag = new THREE.ShapeGeometry(arch, 10), ag2 = ag.clone().scale(1.32, 1.16, 1).translate(0, -.16, 0);
    this.winM = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }); this.shaft = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .26, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, map: cvs(16, 64, g => { const q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, 16, 64); g.globalCompositeOperation = 'multiply'; const e = g.createLinearGradient(0, 0, 16, 0); e.addColorStop(0, '#000'); e.addColorStop(.3, '#fff'); e.addColorStop(.7, '#fff'); e.addColorStop(1, '#000'); g.fillStyle = e; g.fillRect(0, 0, 16, 64); }, false, false), fog: false });
    const WM: THREE.Matrix4[] = [], WF: THREE.Matrix4[] = [], SH: THREE.Matrix4[] = [], TM: THREE.Matrix4[] = [], TB: THREE.Matrix4[] = []; const at = (a: number, r: number, y: number, o = 0) => mat4(Math.sin(a) * r, y, Math.cos(a) * r, 1, 1, 1, o, a + Math.PI, 0);
    for (let i = 0; i < 18; i++) { const a = i * 1.047 + .35, y = -3.4 + i * 1.02; WF.push(at(a, RW - .06, y)); WM.push(at(a, RW - .1, y)); SH.push(mat4(Math.sin(a) * (RW - 2.1), y - .5, Math.cos(a) * (RW - 2.1), 1.5, 5.2, 1, .9, a + Math.PI, 0)); const b = a + .52; TM.push(at(b, RW - .55, y + 1.15)); TB.push(at(b, RW - .3, y + .8)); }
    inst(s, ag2, this.ringM, WF); inst(s, ag, this.winM, WM); inst(s, new THREE.PlaneGeometry(1, 1), this.shaft, SH);
    // 灯り
    this.hal = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, map: cvs(32, 32, g => { const q = g.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.3, '#777'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, 32, 32); }, false, false) });
    inst(s, new THREE.BoxGeometry(.12, .5, .4), near(lam({ color: 0x3a2e2a })), TB); this.flames = inst(s, new THREE.ConeGeometry(.13, .46, 6), near(new THREE.MeshBasicMaterial({ color: 0xffd890, fog: false })), TM)!; inst(s, new THREE.PlaneGeometry(2.6, 2.6), this.hal, TM);
    // 登りきった先の光
    this.gate = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false, map: this.hal.map }); const gm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.gate); gm.name = 'gate'; gm.renderOrder = 9; s.add(gm);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x404050, 1.5); s.add(this.hemi); this.key = new THREE.PointLight(0xffe0b0, 60, 15, 1.5); s.add(this.key); s.fog = new THREE.Fog(0x101020, 9, 26); s.background = new THREE.Color(0x05050a);
    near(this.winM); near(this.shaft); near(this.hal);
    this.mote = new Motes(s, 70, LEAF1()); this.glow = new Motes(s, 60, DOT(), true);
  }
  tex(k: string) { const t = Assets.tex['b_' + k + '_wl_col'] || Assets.tex.b_dungeon_wl_col; const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.needsUpdate = true; return c; }
  // 次の層の壁の絵を読んで、色を合わせておく(階段が現れたときに済ませる)
  async prepare(a: string, b: string) { try { await Assets.field('b_' + b); } catch { } const A = lookOf(a), Z = lookOf(b); const set = (m: THREE.MeshLambertMaterial, k: string, hgt: number) => { m.map?.dispose(); const t = this.tex(k); t.repeat.set(9, hgt / 5.6); m.map = t; m.needsUpdate = true; }; set(this.lowT, a, RING + 7); set(this.upT, b, 20 - RING); this.ca = new THREE.Color(A.glow); this.cb = new THREE.Color(Z.glow); this.pa = A.part; this.pb = Z.part; this.ka = A.pc; this.kb = Z.pc; this.fa = new THREE.Color(A.sky[1]); this.fb = new THREE.Color(Z.sky[1]); const pc = (c: string) => new THREE.Color(c).lerp(new THREE.Color(0xffffff), .72); (this.scene.getObjectByName('pil0') as any).material.color.copy(pc(A.glow)); (this.scene.getObjectByName('pil1') as any).material.color.copy(pc(Z.glow));
    for (let i = 0; i < STEPS; i++) { const v = .74 + ((i * 7) % 5) * .05; this.step.setColorAt(i, pc((i - 14) * RISE > RING - .4 ? Z.glow : A.glow).multiplyScalar(v)); } this.step.instanceColor!.needsUpdate = true;
    if (!this.ready) { this.ready = true; try { const r = this.G.R.r; (r.compileAsync ? r.compileAsync(this.scene, this.cam) : r.compile(this.scene, this.cam)); } catch { } } }
  ca = new THREE.Color(); cb = new THREE.Color(); fa = new THREE.Color(); fb = new THREE.Color(); pa = 'dust'; pb = 'dust'; ka = 0xffffff; kb = 0xffffff;
  // その階層らしい、宙を舞うもの
  puff(kind: string, col: number, y: number, a: number) { const q = a + (Math.random() - .5) * 2.4, r = 2 + Math.random() * 5.5; const p = V3(Math.sin(q) * r, y + (Math.random() - .35) * 5, Math.cos(q) * r); const j = () => (Math.random() - .5); if (kind === 'snow' || kind === 'petal' || kind === 'paper' || kind === 'ash') this.mote.put(p, V3(j(), -.6, j()), kind === 'paper' ? .22 : .11, 2.4, 0, col); else if (kind === 'sand' || kind === 'rain') this.glow.put(p, V3(j() * .4, kind === 'rain' ? -9 : -3, 0), .05, 1, 3, col); else if (kind === 'bubble') this.glow.put(p, V3(j() * .3, 1.3, j() * .3), .09, 2, 3, col); else if (kind === 'ember' || kind === 'spark') this.glow.put(p, V3(j(), 1.9, j()), .06, 1.4, 3, col); else this.glow.put(p, V3(j() * .2, .15, j() * .2), .05, 2.2, 3, col); }
  async play(o: AscOpt) {
    const G = this.G, R = G.R, H = G.W.hero, S = SL, U = R.hd.uniforms; await this.prepare(o.fromB, o.toB); const T = o.big ? 2.35 : 1.6;
    const lv = o.list.map((x, i) => `<li class="${i === 2 ? 'a' : i === 1 ? 'b' : ''}" ${x ? '' : 'style="visibility:hidden"'}>${x}</li>`).join(''); const Z = lookOf(o.toB);
    const el = h(`<div class="asc ${o.big ? 'big' : ''}"><i class="bt"></i><i class="bb"></i><div class="rail"><u></u><ul>${lv}</ul></div><div class="wash"></div>${o.big ? `<div class="card"><small>${o.to}</small><b>${[...o.stage].map((c, i) => `<s style="--i:${i}">${c}</s>`).join('')}</b><em></em></div>` : ''}</div>`); el.style.setProperty('--g', Z.glow); el.style.setProperty('--n', o.big ? '1' : '0'); document.body.appendChild(el); document.body.classList.add('asc-on');
    // 絵の調子を借りる
    const keep = { a: S.uAmb.value.clone(), r: S.uRim.value.clone(), lc: S.uLc.value.map((c: THREE.Color) => c.clone()), bl: U.uBlur.value }; U.uBlur.value *= .55; S.uLc.value.forEach((c: THREE.Color) => c.setRGB(0, 0, 0));
    const mk = (A: any, sc: number, an: string) => { const g = new THREE.Group(); this.scene.add(g); const a = new Actor(A.sheet, g, sc / 1.06, A.anims); a.play(an); a.mesh.rotation.x = -.12; for (let i = 0; i < 24; i++) { a.update(.03); a.place(0, 0, RH, false); } return { g, a }; }; const run = H.a.anims[H.w.id + '|run_s'] ? H.w.id + '|run_s' : H.w.id + '|walk_s'; const me = mk(H.a, H.a.scale, run); const pals = (G.party?.list || []).filter((c: any) => c.a && !c.down).slice(0, 2).map((c: any) => { const q = mk(c.a, c.a.scale, 'walk'); q.a.mat.uniforms.uLight.value = .8; return q; });
    const c = this.cam; const s0 = -1.2, s1 = o.big ? 27 : 21.5; let t = 0, last = -99, skip = false, over = false; const sk = () => { if (t > .35) skip = true; }; addEventListener('pointerdown', sk, true); addEventListener('keydown', sk, true); const gm = this.scene.getObjectByName('gate') as THREE.Mesh; const col = new THREE.Color(), fo = this.scene.fog as THREE.Fog; let ca = NaN, crossed = false; R.alt = this; this.on = true; Sfx.play('gust', .5);
    const M = new THREE.Matrix4();
    const frame = (dt: number) => {
      t += dt; const k = cl(t / T); const u = k < .18 ? k * k / .36 : k - .09; const s = lp(s0, s1, u / .91); const hop = (n: number) => { const f = Math.floor(n), q = n - f; return (f + ez(q * 1.5)) * RISE; }; const ang = s * DA, y = hop(s); TIME.value += dt;
      const put = (m: { g: THREE.Group; a: Actor }, n: number, lift = 0) => { m.g.rotation.y = n * DA; m.a.update(dt); m.a.place(0, hop(n) + lift, RH, false); m.a.shadow.position.set(0, hop(n) + .03, RH); }; me.a.speed = 1.05; put(me, s); pals.forEach((p: any, i: number) => put(p, s - 2.1 - i * 1.9, Math.abs(Math.sin(t * 11 + i)) * .12));
      if (Math.floor(s / 1.9) !== last) { last = Math.floor(s / 1.9); Sfx.play(stepSe(s * RISE > RING - .5 ? o.toB : o.fromB), .8); }
      // カメラ: 主人公のすぐ外を、少し遅れて回りながら昇る。終わりは、見上げて光へ寄る
      if (isNaN(ca)) ca = ang + .5; ca += (ang + lp(.42, .1, ez(k * 1.1)) - ca) * (1 - Math.exp(-dt * 5.5)); const e = ez((k - .62) / .38), i0 = 1 - ez(k / .3); const rr = lp(9.3, 7.3, e) + i0 * 1.2, cy = y + lp(2.1, .7, e) + i0 * 1.6; c.aspect = innerWidth / innerHeight; c.fov = lp(41, 50, e); c.position.set(Math.sin(ca) * rr, cy, Math.cos(ca) * rr); const la = ca + .06; c.lookAt(Math.sin(la) * 1.2, y + lp(1.0, 2.2, e), Math.cos(la) * 1.2); c.updateProjectionMatrix(); c.updateMatrixWorld();
      // 階の境を越えるあたりで、光と空気が次の層の色に変わる
      const m = ez((y - RING + 2.4) / 2.6); col.copy(this.ca).lerp(this.cb, m); this.winM.color.copy(col).lerp(new THREE.Color(0xffffff), .45); this.shaft.color.copy(col); this.hal.color.copy(col); fo.color.copy(this.fa).lerp(this.fb, m); (this.scene.background as THREE.Color).copy(fo.color).multiplyScalar(.5); this.key.color.copy(col).lerp(new THREE.Color(0xffffff), .35); this.key.position.set(Math.sin(ca) * 6, y + 2.6, Math.cos(ca) * 6); this.hemi.color.copy(col).lerp(new THREE.Color(0xffffff), .6); this.hemi.groundColor.copy(fo.color); S.uAmb.value.copy(col).lerp(new THREE.Color(1, 1, 1), .78).multiplyScalar(1.02); S.uRim.value.copy(col).multiplyScalar(.55);
      if (!crossed && y > RING - 1.6) { crossed = true; el.classList.add('up'); Sfx.play(o.big ? 'reveal' : 'ok', o.big ? .7 : .5); }
      const ge = ez((k - .6) / .4); this.gate.opacity = ge * .95; this.gate.color.copy(this.cb).lerp(new THREE.Color(0xffffff), .5); const ga = ang + .34; gm.position.set(Math.sin(ga) * 3.4, y + 2.1 - ge * .4, Math.cos(ga) * 3.4); gm.scale.setScalar(1.5 + ge * 9); gm.quaternion.copy(c.quaternion);
      for (let i = 0; i < 2; i++) if (Math.random() < dt * 26) { const q = Math.random() < m ? 1 : 0; this.puff(q ? this.pb : this.pa, q ? this.kb : this.ka, y, ca); } if (Math.random() < dt * 16) this.mote.put(V3(Math.sin(ang - .1) * RH, y + .05, Math.cos(ang - .1) * RH), V3((Math.random() - .5) * .6, .7, (Math.random() - .5) * .6), .2, .5, 1, 0xb8b0a8);
      this.mote.update(dt, t, c, () => -99); this.glow.update(dt, t, c, () => -99); for (let i = 0; i < 18; i++) { this.flames.getMatrixAt(i, M); M.elements[5] = .8 + .4 * Math.sin(t * 13 + i * 2.1) * Math.sin(t * 7.3 + i); this.flames.setMatrixAt(i, M); } this.flames.instanceMatrix.needsUpdate = true;
    };
    frame(0); await new Promise<void>(res => { G.W.room.anim.push((_: number, dt: number) => { if (over) return; frame(Math.min(dt, .05)); if (skip) t = Math.max(t, T * .86); if (t >= T - .16 && !el.classList.contains('wh')) { el.classList.add('wh'); if (o.big) Sfx.play('swell', .5); } if (t >= T + .14) { over = true; res(); } }); });
    removeEventListener('pointerdown', sk, true); removeEventListener('keydown', sk, true); const t0 = performance.now();
    // 光に包まれているあいだに、次の部屋を組む
    S.uAmb.value.copy(keep.a); S.uRim.value.copy(keep.r); S.uLc.value.forEach((q: THREE.Color, i: number) => q.copy(keep.lc[i])); U.uBlur.value = keep.bl; R.alt = null; this.on = false; for (const m of [me, ...pals]) { m.a.dispose(); this.scene.remove(m.g); } this.mote.clear(); this.glow.clear();
    try { await o.mid(); } catch (e) { console.error('[登る場面]', e); } const hold = (o.big ? (skip ? 700 : 1500) : 260) - (performance.now() - t0); if (hold > 0) await new Promise(r => setTimeout(r, hold)); document.body.classList.remove('asc-on'); el.classList.add('out'); setTimeout(() => el.remove(), 620);
  }
}
