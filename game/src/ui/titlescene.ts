// 題字の景色: オープニングと同じ世界の、夕暮れの草原。主人公の背中ごしに、雲を突きぬける塔を見上げる
import * as THREE from 'three';
import { Actor, SL } from '../engine/sprite';
import { Assets } from '../engine/assets';
import { disposeTree } from '../engine/dispose';
import { buildMeadow, MH, TX, TZ, type Meadow } from './pvtower';
import { V3, TIME, WIND, Motes, LEAF1, DOT, lp, ez } from './pvkit';
const HX = -1.6, HZ = -52;
export class TitleScene { scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(46, 1, .1, 1500); t = 0; hero!: Actor; keep: any = null; me: Meadow; petal: Motes; lite: Motes; fire: THREE.PointLight | null = null;
  constructor(public G: any) {
    const s = this.scene; s.fog = new THREE.FogExp2(0xb06a78, .0019); this.me = buildMeadow(s); this.petal = new Motes(s, 120, LEAF1()); this.lite = new Motes(s, 60, DOT(), true);
    // 服や武器を替えていれば、その姿で立つ
    this.hero = new Actor(Assets.sheets.hero as any, s, 1.05); const HA: any = this.hero; HA.anims = G.W?.hero?.a.anims || HA.anims; this.hero.play('sword|idle_b');
  }
  gy(x: number, z: number) { return MH(x, z); }
  open() { const S = SL, R = this.G.R, U = R.hd.uniforms; this.keep = { a: S.uAmb.value.clone(), r: S.uRim.value.clone(), b: R.bloom ? [R.bloom.strength, R.bloom.threshold] : null, bl: U.uBlur.value, sa: U.uSat.value }; if (R.bloom) { R.bloom.strength = .24; R.bloom.threshold = .95; } U.uBlur.value *= .5; U.uSat.value = 1.12; S.uAmb.value.setRGB(.86, .7, .78); S.uRim.value.setRGB(.95, .6, .34); R.alt = this; WIND.value = 1.3; document.querySelector('.vignette')?.classList.add('soft'); }
  close() { const S = SL, R = this.G.R, U = R.hd.uniforms, k = this.keep; if (k) { S.uAmb.value.copy(k.a); S.uRim.value.copy(k.r); if (k.b) [R.bloom.strength, R.bloom.threshold] = k.b; U.uBlur.value = k.bl; U.uSat.value = k.sa; } this.keep = null; R.alt = null; disposeTree(this.scene); }
  update(dt: number) { this.t += dt; const t = this.t, c = this.cam, hy = MH(HX, HZ); TIME.value = t; c.aspect = innerWidth / innerHeight; const por = c.aspect < 1; const e = 1 - (1 - Math.min(1, t / 7)) ** 3, sw = Math.sin(t * .1);
    // 横長: 塔は右、題字と項目は左。縦長: 塔は中央、題字は上
    c.fov = por ? 80 : 64; c.position.set(-.3 + sw * .25, hy + lp(2.2, .95, e), HZ + (por ? 6.4 : 6) + (1 - e) * 1.5); c.lookAt((por ? 2 : -50) + sw * .8, lp(110, por ? 54 : 41, ez(t / 7)), TZ); c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.me.up(t, dt, 1, .45, c); this.hero.update(dt); this.hero.place(HX, hy, HZ, false); this.hero.shadow.position.y = hy + .05;
    if (Math.random() < dt * 9) this.petal.put(V3(c.position.x + (Math.random() - .7) * 22, c.position.y + Math.random() * 6, c.position.z - 2 - Math.random() * 22), V3(1.6 + Math.random() * 1.6, (Math.random() - .4) * .8, (Math.random() - .5)), .13, 7, 0, [0xffe0d0, 0xffc0cc, 0xe0b060][Math.random() * 3 | 0]);
    if (Math.random() < dt * 5) this.lite.put(V3(HX + (Math.random() - .5) * 14, hy + Math.random() * 2, HZ - Math.random() * 10), V3(.15, .2, 0), .05, 5, 3, 0xffd890);
    this.petal.update(dt, t, c, MH); this.lite.update(dt, t, c, () => -99); }
}
void TX;
