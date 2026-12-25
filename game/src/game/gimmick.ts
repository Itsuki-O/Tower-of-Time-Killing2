// 主の必殺フェーズ: 部屋全体を使う大技(水の主は床に潜る・溶岩の主は床を溶岩で満たす)
import * as THREE from 'three';
import { Sfx } from '../engine/audio';
import type { Enemy } from './enemy';
import * as SO from '../engine/solid';
import * as BG from '../engine/big';
import { teleMesh } from '../engine/tele';
import { burst } from '../engine/area';
import { stoneMat } from '../engine/field';
// 水を切って進む背びれ
let _fin: THREE.BufferGeometry | null = null; const finG = () => { if (_fin) return _fin; const s = new THREE.Shape(); s.moveTo(-.55, 0); s.quadraticCurveTo(-.2, .75, -.62, 1.15); s.quadraticCurveTo(.35, .95, .62, 0); const g = new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 1 }); g.translate(0, 0, -.05); return _fin = g; };

const VS = `varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const N2 = `float h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*vn(p);p*=2.03;a*=.5;}return v;}`;
// 溶岩に浮かぶ岩場: ごつごつした縁と、平らな石の面
let _isle: THREE.BufferGeometry | null = null; const isleG = () => { if (_isle) return _isle; const g = new THREE.CylinderGeometry(2.15, 2.5, .5, 22, 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + Math.sin(a * 5) * .05 + Math.sin(a * 11 + 1) * .04; p.setXYZ(i, x * k, p.getY(i) + (Math.hypot(x, z) < 1 ? 0 : Math.sin(a * 7) * .03), z * k); } g.computeVertexNormals(); return _isle = g; }; const isleM = () => { const m = stoneMat(0xc8b0a8, 1); m.map!.repeat.set(3, 1); return m; };
interface Act { t: number; life: number; up: (a: Act, dt: number) => boolean | void; kill?: () => void; }

export class Gimmick {
  active = false; invuln = false; t = 0; cd = 0; acts: Act[] = []; objs: THREE.Object3D[] = []; sx = 0; sz = 0; done = 0; vulnT = 0;
  constructor(public e: Enemy, public kind: 'water' | 'magma') { }
  get W() { return this.e.W; }
  add(a: Act) { this.acts.push(a); return a; }
  wait(s: number) { return new Promise<void>(r => this.add({ t: 0, life: s, up: (a) => { if (a.t >= a.life) { r(); return false; } } })); }
  rm(o: THREE.Object3D) { o.parent?.remove(o); if ((o as any).geometry !== _isle && (o as any).geometry !== _fin) (o as any).geometry?.dispose?.(); }
  hurtHero(dmg: number, x: number, z: number, st?: string) { this.W.hero.hurt(dmg * this.e.atkMul, x, z, st); }
  dmg(k: number) { return (this.e.d.atk || 14) * k; }
  // 床に出る予告(円・帯)
  tele(x: number, z: number, r: number, T: number, col = 0x4a9ad0, safe = false) { const { m, mat } = teleMesh(0, r * 2, r * 2, safe ? 0x7dffee : col, { safe }); m.position.set(x, .08, z); m.renderOrder = 5; this.W.R.scene.add(m); const end = () => { m.parent?.remove(m); mat.dispose(); }; this.add({ t: 0, life: T, kill: end, up: (a) => { mat.uniforms.uP.value = a.t / T; mat.uniforms.uT.value = a.t; if (a.t >= T) { if (!safe) burst(m, this.kind === 'magma' ? 'lava' : 'water', .6); end(); return false; } } }); }
  // 水柱
  geyser(x: number, z: number, r: number, dmg: number, f: SO.Fam = 'water') { const W = this.W; BG.geyser(x, z, r, 5.2 + r * .6, .95, f); SO.crown(x, z, r * 1.2, f); W.R.shake = Math.max(W.R.shake, .35); Sfx.play('slam'); if (Math.hypot(W.hero.x - x, W.hero.z - z) < r + .1) this.hurtHero(dmg, x, z, f === 'lava' ? 'burn' : 'slow'); }
  // 部屋いっぱいの水面(潜っている間)
  seaS: BG.Sea | null = null;
  flood(on: boolean, f: SO.Fam) { const R = this.W.room; if (on && !this.seaS) { this.seaS = BG.sea(R.x0 - .6, R.x1 + .6, R.z0 - .2, R.z1 + 1, f); this.seaS.level(.02); } const s = this.seaS; if (!s) return; const a0 = s.m.uniforms.uA.value; this.add({ t: 0, life: .8, up: (a) => { const k = Math.min(1, a.t / .8); s.m.uniforms.uA.value = on ? k * (f === 'water' ? .8 : 1) : a0 * (1 - k); s.level(on ? -.2 + k * .3 : .1 - k * .35); if (a.t >= a.life) { if (!on) { s.end(); if (this.seaS === s) this.seaS = null; } return false; } } }); }
  start() { if (this.active) return; this.active = true; this.t = 0; this.acts = []; this.kind === 'water' ? this.water() : this.magma(); }
  update(dt: number) { this.t += dt; for (let i = this.acts.length - 1; i >= 0; i--) { const a = this.acts[i]; a.t += dt; if (a.up(a, dt) === false) this.acts.splice(i, 1); }
    if (this.seaS) { this.seaS.m.uniforms.uT.value += dt; if (this.kind === 'water') this.seaS.ring(0, this.sx, this.sz, 1.6); } }
  stop() { for (const a of this.acts) a.kill?.(); this.acts = []; for (const o of this.objs) this.rm(o); this.objs = []; if (this.seaS) { this.seaS.end(); this.seaS = null; } this.active = false; this.invuln = false; }
  // ---- 水の主: 床に潜る ----
  async water() { const e = this.e, W = this.W, R = W.room, H = W.hero; W.ui.toast(`${e.d.name}が水底へ潜った！`); Sfx.play('wind');
    // 沈む
    e.state = 'act'; this.invuln = true; e.vx = e.vz = 0; this.sx = e.x; this.sz = e.z; this.flood(true, 'water');
    await new Promise<void>(r => this.add({ t: 0, life: 1.1, up: (a) => { const k = a.t / a.life; e.a.place(e.x + Math.sin(a.t * 40) * .05 * (1 - k), -k * 3.4, e.z, e.fx < 0); e.a.mat.uniforms.uFlash.value = .3; (e.a.mat.uniforms.uFlashCol.value as THREE.Color).set(0x8ad8ff); if (Math.random() < .9) W.fx.p.emit({ x: e.x + (Math.random() - .5) * 2, y: .2, z: e.z + (Math.random() - .5) * 1.4, vy: 3 + Math.random() * 3, vx: (Math.random() - .5) * 3, c: new THREE.Color(0xd8f4ff), s: .35, life: .7, g: 12 }); if (a.t % .25 < .02) W.fx.shock(e.x, e.z, 1.5 + k * 2, 0xbfe8ff); if (a.t >= a.life) { r(); return false; } } }));
    e.a.mesh.visible = false; e.hbBg.visible = false;
    // 水面下の影: 背びれが水を切って追ってくる
    const fin = new THREE.Mesh(finG(), SO.sm('water')); fin.scale.set(1.5, 1.6, 1.5); W.R.scene.add(fin); this.objs.push(fin);
    const swim = (sp: number) => { const dx = H.x - this.sx, dz = H.z - this.sz, d = Math.hypot(dx, dz) || 1; this.sx += dx / d * sp; this.sz += dz / d * sp; this.sx = Math.max(R.x0 + 1, Math.min(R.x1 - 1, this.sx)); this.sz = Math.max(R.z0 + 1, Math.min(R.z1 - 1, this.sz)); fin.position.set(this.sx, .2 + Math.sin(this.t * 6) * .08, this.sz); fin.rotation.y = -Math.atan2(dz, dx); if (Math.random() < .8) W.fx.p.emit({ x: this.sx - dx / d * .6, y: .2, z: this.sz - dz / d * .6, vy: 1.2, vx: (Math.random() - .5) * 2, c: new THREE.Color(0xe8f8ff), s: .3, life: .5, g: 6 }); return d; };
    // その1: 追ってきて、近づくと水柱
    let lastG = 0; await new Promise<void>(r => this.add({ t: 0, life: 4.2, up: (a, dt) => { const d = swim(dt * 6.2); if (a.t - lastG > 1.3 && d < 3) { lastG = a.t; const gx = this.sx, gz = this.sz; this.tele(gx, gz, 1.8, .6); this.W.after(.6, () => this.active && this.geyser(gx, gz, 1.8, this.dmg(1.2))); } if (a.t >= a.life) { r(); return false; } } }));
    // その2: 部屋を横切る大波(隙間を探すか、回避で抜ける)
    for (const dir of [1, -1]) { const gap = R.x0 + 3 + Math.random() * (R.x1 - R.x0 - 6); const z0 = dir > 0 ? R.z0 + .5 : R.z1 - .5; const z1 = dir > 0 ? R.z1 : R.z0;
      const wid = R.x1 - R.x0 + 2, cx = (R.x0 + R.x1) / 2, a0 = dir > 0 ? Math.PI / 2 : -Math.PI / 2, dist = Math.abs(z1 - z0) + 1.5; const [wA, wB] = [[R.x0 - 1, gap - 1.6], [gap + 1.6, R.x1 + 1]].map(([u, v]) => { const { m, mat } = teleMesh(1, Math.max(.1, v - u), 1.6, 0x4a9ad0); m.position.set((u + v) / 2, .08, z0 + dir); this.W.R.scene.add(m); return { m, mat }; }); const off = () => { for (const q of [wA, wB]) { q.m.parent?.remove(q.m); q.mat.dispose(); } }; W.ui.toast('大波が来る！ 隙間を探せ');
      await new Promise<void>(r => this.add({ t: 0, life: 1.1, kill: off, up: (a, dt) => { swim(dt * 2); for (const q of [wA, wB]) { q.mat.uniforms.uP.value = a.t / a.life; q.mat.uniforms.uT.value = a.t; } if (a.t >= a.life) { off(); r(); return false; } } }));
      Sfx.play('wind'); let hit = false; const T = dist / 8.2; /* 波の横位置: 進む向きに対する右手側を正とする */ const gs = (gap - cx) * (dir > 0 ? -1 : 1); BG.tsunami(cx, z0, a0, dist, wid, 3.6, T, 'water', d => { if (!this.active) return; const wz = z0 + dir * (d + .6); if (!hit && Math.abs(H.z - wz) < .8 && Math.abs(H.x - gap) > 1.4) { hit = true; this.hurtHero(this.dmg(1.4), H.x, wz - dir, 'slow'); H.vz += dir * 10; } }, [gs, 3.2]);
      await new Promise<void>(r => this.add({ t: 0, life: T, up: (a, dt) => { swim(dt * 3); if (a.t >= a.life) { r(); return false; } } })); }
    // その3: 床一面の水柱(市松模様に二回)
    const cells: [number, number][] = []; for (let x = R.x0 + 2; x < R.x1 - 1; x += 3.4) for (let z = R.z0 + 2; z < R.z1 - 1; z += 3.4) cells.push([x, z]);
    for (let k = 0; k < 2; k++) { const cs = cells.filter((_, i) => ((i + Math.floor(i / 6)) % 2) === k); cs.forEach(([x, z]) => this.tele(x, z, 1.5, .9)); await new Promise<void>(r => this.add({ t: 0, life: .9, up: (a, dt) => { swim(dt * 2); if (a.t >= a.life) { r(); return false; } } })); cs.forEach(([x, z], i) => this.W.after((i * 18) / 1000, () => this.active && this.geyser(x, z, 1.5, this.dmg(1)))); await this.wait(.5); }
    // 浮上: 足元から跳び出し、その後しばらく隙ができる
    const ux = H.x, uz = H.z; this.sx = ux; this.sz = uz; fin.visible = false; this.tele(ux, uz, 3.2, 1.0, 0xffffff); W.ui.toast('水面が盛り上がる…！'); await this.wait(1.0);
    e.x = ux; e.z = uz; e.a.mesh.visible = true; this.geyser(ux, uz, 3.2, this.dmg(1.8)); 
    await new Promise<void>(r => this.add({ t: 0, life: .8, up: (a) => { const k = a.t / a.life; e.a.place(e.x, Math.sin(k * Math.PI) * 3.4 - (1 - Math.min(1, k * 3)) * 2, e.z, e.fx < 0); if (a.t >= a.life) { r(); return false; } } }));
    W.fx.shock(e.x, e.z, 4, 0xbfe8ff); W.R.shake = .6; this.flood(false, 'water'); this.rm(fin); this.invuln = false; e.hbBg.visible = false;
    this.vulnT = 3; W.ui.toast(`${e.d.name}は息を整えている！ 今だ！`); e.state = 'chase'; e.t = 0; e.gcd = 3; e.a.mat.uniforms.uFlash.value = 0;
    this.active = false; this.cd = 16; this.done++; }
  // ---- 溶岩の主: 床が溶岩になり、浮かぶ岩場だけが安全 ----
  async magma() { const e = this.e, W = this.W, R = W.room, H = W.hero; W.ui.toast(`${e.d.name}が大地を割った！ 岩場へ！`); Sfx.play('slam'); e.state = 'act'; e.vx = e.vz = 0; this.invuln = true; W.R.shake = .8;
    const w = R.x1 - R.x0, d = R.z1 - R.z0; let isl: [number, number][] = [];
    const pick = () => { const out: [number, number][] = []; for (let i = 0; i < 4; i++) out.push([R.x0 + 3 + Math.random() * (w - 6), R.z0 + 3 + Math.random() * (d - 6)]); return out; };
    this.flood(true, 'lava');
    let rocks: THREE.Mesh[] = []; const setIsl = (I: [number, number][]) => { const old = rocks; rocks = []; old.forEach(r0 => this.add({ t: 0, life: .9, kill: () => this.rm(r0), up: (a) => { r0.position.y = .25 - a.t * 1.2; if (a.t >= a.life) { this.rm(r0); return false; } } })); I.forEach(([x, z]) => { const r0 = new THREE.Mesh(isleG(), isleM()); r0.position.set(x, -.6, z); W.R.scene.add(r0); this.objs.push(r0); rocks.push(r0); this.add({ t: 0, life: .7, up: (a) => { r0.position.y = -.6 + Math.min(1, a.t / .7) * .55; if (a.t >= a.life) return false; } }); }); isl = I; I.forEach((p, i) => this.seaS?.ring(i, p[0], p[1], 2.35, true)); I.forEach(([x, z]) => this.tele(x, z, 2.2, .8, 0, true)); };
    setIsl(pick()); await this.wait(1.2); let tick = 0, shot = 0;
    for (let round = 0; round < 2; round++) { await new Promise<void>(r => this.add({ t: 0, life: 3.4, up: (a, dt) => { tick -= dt; shot -= dt;
        const safe = isl.some(([x, z]) => Math.hypot(H.x - x, H.z - z) < 2.2); if (!safe && tick <= 0 && H.state !== 'dodge') { tick = .4; this.hurtHero(this.dmg(.45), H.x, H.z, 'burn'); }
        if (Math.random() < dt * 5) { const x = R.x0 + Math.random() * w, z = R.z0 + Math.random() * d; if (!isl.some(([ix, iz]) => Math.hypot(x - ix, z - iz) < 2.3)) BG.geyser(x, z, .5, 1.6, .7, 'lava', { quiet: true }); }
        if (shot <= 0) { shot = .9; const ax = H.x, az = H.z; this.tele(ax, az, 1.3, .7, 0xff8a3a); this.W.after(.7, () => { if (!this.active) return; this.geyser(ax, az, 1.3, this.dmg(1), 'lava'); }); }
        if (a.t >= a.life) { r(); return false; } } })); if (round === 0) { W.ui.toast('岩場が沈む！ 次の岩場へ！'); setIsl(pick()); await this.wait(.9); } }
    this.flood(false, 'lava'); rocks.forEach(r0 => this.add({ t: 0, life: .9, kill: () => this.rm(r0), up: (a) => { r0.position.y = -.05 - a.t * .8; if (a.t >= a.life) { this.rm(r0); return false; } } })); await this.wait(.8);
    this.invuln = false; this.vulnT = 2.5; e.state = 'chase'; e.t = 0; e.gcd = 2.6; W.ui.toast(`${e.d.name}が力を使い果たした！ 今だ！`); this.active = false; this.cd = 18; this.done++; }
}
