import * as THREE from 'three';
import { setRock } from './solid';
import { pilaster } from './props';
import { Assets } from './assets';
import { VS, PORTAL_FS } from './shaders';
import { Sfx } from './audio';
import { rayTex } from './paintkit';
import { Platform } from '../platform';
export interface AABB { x0: number; x1: number; z0: number; z1: number; }
export interface Room { group: THREE.Group; w: number; d: number; x0: number; x1: number; z0: number; z1: number; cols: AABB[]; lights: THREE.PointLight[]; anim: ((t: number, dt: number) => void)[]; spare?: THREE.PointLight[]; door?: { x: number; z: number; open: boolean; heavy?: HeavyDoor; mesh?: THREE.Object3D; mat?: THREE.ShaderMaterial }; }
export type FieldSet = string;
// 焼いた床テクスチャは x:-32..32, z:-22..10 の範囲(1m=32px)
export function worldUV(g: THREE.BufferGeometry, mx = new THREE.Matrix4()) { const p = g.attributes.position, uv = g.attributes.uv; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mx); uv.setXY(i, (v.x + 32) / 64, 1 - (v.z + 22) / 32); } uv.needsUpdate = true; }
// 床の絵の平均の色(砕けた石の色合わせに使う)
const avgC = new Map<string, THREE.Color>(); function avgOf(set: string) { let c = avgC.get(set); if (c) return c; c = new THREE.Color(.2, .18, .2); try { const cv = document.createElement('canvas'); cv.width = cv.height = 8; const g = cv.getContext('2d')!; g.drawImage(Assets.tex[set + '_fl_col'].image as CanvasImageSource, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; let r = 0, gg = 0, b = 0; for (let i = 0; i < 256; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; } c.setRGB(r / 16320, gg / 16320, b / 16320, THREE.SRGBColorSpace); avgC.set(set, c); } catch { /* 絵が未読込なら既定の色 */ } return c; }
export function floorMat(tint = 0xffffff, set: FieldSet = 'b_dungeon') { return new THREE.MeshStandardMaterial({ map: Assets.tex[set + '_fl_col'], normalMap: Assets.tex[set + '_fl_nor'], normalScale: new THREE.Vector2(1.7, 1.7), roughness: .78, metalness: .05, color: tint }); }
export function wallMat(tint = 0xffffff, set: FieldSet = 'b_dungeon') { const m = Assets.tex[set + '_wl_col'].clone(), n = Assets.tex[set + '_wl_nor'].clone(); for (const t of [m, n]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return new THREE.MeshStandardMaterial({ map: m, normalMap: n, normalScale: new THREE.Vector2(2.4, 2.4), roughness: .9, color: tint }); }
// 石ブロック(柱・アーチ・縁石)
let _stone: THREE.Texture | null = null;
// 区域ごとの石の色(柱・笠石・扉の枠に掛ける)
const FRK = new THREE.Color(1, 1, 1); export function frameCol(hex: number) { const c = new THREE.Color(hex); c.r *= FRK.r; c.g *= FRK.g; c.b *= FRK.b; return c as any as number; }
export function stoneMat(tint = 0xffffff, rep = 1) { if (!_stone) { _stone = Assets.tex.stone.clone(); _stone.wrapS = _stone.wrapT = THREE.RepeatWrapping; } const t = _stone.clone(); t.repeat.set(rep, rep); return new THREE.MeshStandardMaterial({ map: t, roughness: .85, color: tint, bumpMap: t, bumpScale: 1.2 }); }
// 箱のUVを実寸に合わせる(石の目地が伸びない)
export function boxUV(geo: THREE.BoxGeometry, s = .5) { const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (ax > .5) uv.setXY(i, z * s, y * s); else if (ay > .5) uv.setXY(i, x * s, z * s); else uv.setXY(i, x * s, y * s); } uv.needsUpdate = true; return geo; }
export function sbox(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D, s = .5) { const m = new THREE.Mesh(boxUV(new THREE.BoxGeometry(w, h, d), s), mat); m.position.set(x, y, z); parent.add(m); return m; }
// 炎のドット絵(4コマ)を板で出す
export function flameSprite(parent: THREE.Object3D, x: number, y: number, z: number, s = .55, anim?: Room['anim']) {
  const t = Assets.tex.flame.clone(); t.repeat.set(.25, 1); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s * .66, s), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe0b0 })); m.position.set(x, y + s * .4, z); m.renderOrder = 6; parent.add(m);
  const ph = Math.random() * 4; anim?.push((tt) => { t.offset.x = (Math.floor(tt * 10 + ph) % 4) * .25; m.rotation.x = -.3; });
  return m;
}
export function buildRoom(w: number, d: number, opt: { tint?: number; wallTint?: number; torches?: [number, number][]; amb?: number; set?: FieldSet; frame?: [number, number, number]; wallH?: number; sideH?: number; shadow?: boolean; nscale?: number; noWalls?: boolean; gap?: { x0: number; x1: number; y1: number }; corridor?: string; holes?: { x: number; z: number; w: number; d: number }[]; sky?: number } = {}): Room {
  const g = new THREE.Group(); const x0 = -w / 2, x1 = w / 2, z0 = -d / 2 - 2, z1 = d / 2 - 2; const set = opt.set || 'b_dungeon'; FRK.setRGB(...(opt.frame || [1, 1, 1])); if (opt.frame) FRK.multiplyScalar(1.75);
  let fl: THREE.BufferGeometry;
  if (opt.holes && opt.holes.length) { const sh = new THREE.Shape(); const fx0 = x0 - 1, fx1 = x1 + 1, fz0 = z0 - 1, fz1 = z1 + 3; sh.moveTo(fx0, -fz0); sh.lineTo(fx1, -fz0); sh.lineTo(fx1, -fz1); sh.lineTo(fx0, -fz1); sh.closePath(); for (const h of opt.holes) { const p = new THREE.Path(); p.moveTo(h.x - h.w / 2, -(h.z - h.d / 2)); p.lineTo(h.x - h.w / 2, -(h.z + h.d / 2)); p.lineTo(h.x + h.w / 2, -(h.z + h.d / 2)); p.lineTo(h.x + h.w / 2, -(h.z - h.d / 2)); p.closePath(); sh.holes.push(p); } fl = new THREE.ShapeGeometry(sh); fl.rotateX(-Math.PI / 2); }
  else { const fd = opt.frame ? d + 2.4 : d + 4; fl = new THREE.PlaneGeometry(w + 2, fd, 1, 1); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, z0 - 1 + fd / 2); }
  worldUV(fl); { const c = avgOf(set), q = new THREE.Color(opt.tint ?? 0xffffff); setRock(c.r * q.r, c.g * q.g, c.b * q.b); } const fm = floorMat(opt.tint, set); if (opt.nscale) fm.normalScale.set(opt.nscale, opt.nscale); const floor = new THREE.Mesh(fl, fm); g.add(floor);
  const wm = wallMat(opt.wallTint, set); if (opt.nscale) wm.normalScale.set(opt.nscale * 1.3, opt.nscale * 1.3); const HB = opt.wallH || 4.2, H = HB, HS = opt.sideH || HB;
  const wall = (ax: number, az: number, bx: number, bz: number, H = HB) => { const L = Math.hypot(bx - ax, bz - az); const geo = new THREE.BoxGeometry(L, H, 1.2); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 16, uv.getY(i) * H / 8); const m = new THREE.Mesh(geo, wm); m.position.set((ax + bx) / 2, H / 2, (az + bz) / 2); m.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(m); return m; };
  if (opt.noWalls) { /* 頂: 壁は作らず、縁の飾りは decorate 側で */ }
  else if (opt.gap) { const G = opt.gap; wall(x0 - .6, z0 - .6, G.x0, z0 - .6); wall(G.x1, z0 - .6, x1 + .6, z0 - .6); const lt = new THREE.Mesh(new THREE.BoxGeometry(G.x1 - G.x0, HB - G.y1, 1.2), wm); lt.position.set((G.x0 + G.x1) / 2, G.y1 + (HB - G.y1) / 2, z0 - .6); g.add(lt); }
  else wall(x0 - .6, z0 - .6, x1 + .6, z0 - .6);
  if (!opt.noWalls) { wall(x0 - .6, z0 - .6, x0 - .6, z1 + 1, HS); wall(x1 + .6, z0 - .6, x1 + .6, z1 + 1, HS); }
  if (HS < HB && !opt.noWalls) for (const sx of [x0 - .6, x1 + .6]) { const geo = new THREE.BoxGeometry(1.2, HB - HS, 3); const m = new THREE.Mesh(geo, wm); m.position.set(sx, HS + (HB - HS) / 2, z0 + .9); g.add(m); }
  // 壁の上の笠石と腰の帯(のっぺり防止)
  const cap = stoneMat(frameCol(0xb8aa98), 1); if (!opt.noWalls) for (const [ax, az, bx, bz] of [[x0 - 1.3, z0 - .6, x1 + 1.3, z0 - .6], [x0 - .6, z0 - .6, x0 - .6, z1 + 1], [x1 + .6, z0 - .6, x1 + .6, z1 + 1]]) { const L = Math.hypot(bx - ax, bz - az) + .2; const along = Math.abs(bx - ax) > .1; const c = sbox(along ? L : 1.6, .35, along ? 1.6 : L, cap, (ax + bx) / 2, (along ? HB : HS) + .17, (az + bz) / 2, g); c.renderOrder = 0; const b2 = sbox(along ? L : 1.36, .4, along ? 1.36 : L, cap, (ax + bx) / 2, .2, (az + bz) / 2, g); }
  // 付け柱(壁の厚みと構造): 奥の壁と左右の壁に一定の間隔で。扉と燭台の位置はよける。壁の足もとには腰石の帯
  const pcols: { x0: number; x1: number; z0: number; z1: number }[] = [];
  if (!opt.noWalls) { const pm = stoneMat(frameCol(0xc2b4a0), 1); const tx = (opt.torches || [[x0 + 1, z0], [x1 - 1, z0], [0, z0]]).map(t => t[0]);
    const nB = Math.max(2, Math.round(w / 5)); for (let i = 1; i < nB; i++) { const x = x0 + i * w / nB; if (Math.abs(x) < 3.2 || tx.some(t => Math.abs(t - x) < 1.1) || (opt.gap && x > opt.gap.x0 - 1 && x < opt.gap.x1 + 1)) continue; const p2 = pilaster(pm, HB); p2.position.set(x, 0, z0); g.add(p2); pcols.push({ x0: x - .6, x1: x + .6, z0: z0, z1: z0 + .7 }); }
    const nS = Math.max(2, Math.round(d / 5)); for (const [sx, rot] of [[x0, Math.PI / 2], [x1, -Math.PI / 2]] as const) for (let i = 1; i < nS; i++) { const z = z0 + i * (z1 - z0 + 1) / nS; const p2 = pilaster(pm, HS); p2.position.set(sx, 0, z); p2.rotation.y = rot; g.add(p2); pcols.push(sx < 0 ? { x0: sx, x1: sx + .7, z0: z - .6, z1: z + .6 } : { x0: sx - .7, x1: sx, z0: z - .6, z1: z + .6 }); }
    const sk = stoneMat(frameCol(0x8a8070), 1); for (const [cx, cz, L, along] of [[0, z0 + .09, w + 1.2, true], [x0 + .09, (z0 + z1) / 2 + .5, d + 3, false], [x1 - .09, (z0 + z1) / 2 + .5, d + 3, false]] as const) sbox(along ? L : .18, .42, along ? .18 : L, sk, cx, .21, cz, g); }
  // 手前の低い縁
  if (!opt.noWalls && !opt.frame) { const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, .5, .8), wm); lip.position.set(0, .25, z1 + 1.6); g.add(lip); }
  const amb = new THREE.HemisphereLight(opt.frame ? 0xd4d8ff : 0xb8c4ff, opt.frame ? 0x6a5a5c : 0x2a1c18, opt.amb ?? .75); g.add(amb);
  const sun = new THREE.DirectionalLight(0xfff0d8, opt.shadow ? 1.25 : .9); sun.position.set(-7, 16, 9); g.add(sun);
  if (opt.shadow) { sun.castShadow = true; const sc = sun.shadow.camera as THREE.OrthographicCamera; sc.left = -w / 2 - 3; sc.right = w / 2 + 3; sc.top = d / 2 + 6; sc.bottom = -d / 2 - 6; sc.near = 1; sc.far = 60; { const q = Platform.mobile ? 1024 : 2048; sun.shadow.mapSize.set(q, q); } sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; sun.target.position.set(0, 0, (z0 + z1) / 2); g.add(sun.target); }
  // 壁ぎわの床を暗く(接地の陰)
  if (!opt.noWalls) { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const x = c.getContext('2d')!; const gr = x.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 4, 64); const t = new THREE.CanvasTexture(c);
    const ao = (cx: number, cz: number, len: number, rot: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(cx, .012, cz); m.renderOrder = 1; g.add(m); };
    ao(0, z0 + .8, w + 2, 0); ao(x0 + .8, (z0 + z1) / 2 + 1, d + 4, -Math.PI / 2); ao(x1 - .8, (z0 + z1) / 2 + 1, d + 4, Math.PI / 2); }
  const lights: THREE.PointLight[] = []; const anim: Room['anim'] = [];
  const iron = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: .55, metalness: .7 });
  const ty = Math.min(H - 1.2, 2.9);
  for (const [tx, tz] of (opt.torches || [[x0 + 1, z0 + .2], [x1 - 1, z0 + .2], [0, z0 + .2]]).filter(([tx]) => !(opt.gap && tx > opt.gap.x0 - .8 && tx < opt.gap.x1 + .8))) { // 扉の口(壁の切れ目)にはたいまつを置かない
    const L = new THREE.PointLight(0xffa35a, 16, 12, 1.5); L.position.set(tx, ty + .3, tz + .8); g.add(L); lights.push(L);
    // 鉄の燭台(壁の腕木+皿)
    sbox(.12, .12, .5, iron, tx, ty - .25, tz + .1, g); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .22, 10), iron); cup.position.set(tx, ty - .05, tz + .35); g.add(cup);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, .06), iron); plate.position.set(tx, ty - .35, tz - .02); g.add(plate);
    flameSprite(g, tx, ty, tz + .38, .62, anim);
    const s = Math.random() * 9; anim.push((t) => { const f = .85 + .15 * Math.sin(t * 9 + s) * Math.sin(t * 13.7 + s * 2); L.intensity = 16 * f; });
  }
  // HD-2D風の空気感: 高い窓から差しこむ光の筋・光の中を漂うほこり・燭台の下の床の照り返し
  if (!opt.noWalls) { const tc = new THREE.Color(opt.tint ?? 0xffffff); const warm = new THREE.Color(0xffe2b0).lerp(tc, .25); const mob = /Android|iPhone|iPad/.test(navigator.userAgent);
    const rt = rayTex(); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4 + i * .6, H * 3.2), new THREE.MeshBasicMaterial({ map: rt, color: warm, transparent: true, opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      const x = x0 + w * (.2 + i * .3) + (Math.random() - .5) * 2; const T0 = new THREE.Vector3(x, H + .6, z0 + .3), B0 = new THREE.Vector3(x + 2.2, 0, z0 + d * (.5 + Math.random() * .15)); const dir = T0.clone().sub(B0); const len = dir.length(); dir.normalize(); const zA = new THREE.Vector3(0, .35, 1); zA.addScaledVector(dir, -zA.dot(dir)).normalize(); const xA = new THREE.Vector3().crossVectors(dir, zA); m.geometry.dispose(); m.geometry = new THREE.PlaneGeometry(2.6 + i * .7, len); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, dir, zA)); m.position.copy(T0).add(B0).multiplyScalar(.5); m.renderOrder = 5; g.add(m); const ph = Math.random() * 6; anim.push(t => { (m.material as THREE.MeshBasicMaterial).opacity = .09 + .07 * (.5 + .5 * Math.sin(t * .35 + ph)); }); }
    const N = mob ? 70 : 140; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(N * 3), seed = new Float32Array(N); for (let i = 0; i < N; i++) { pp.set([x0 + Math.random() * w, .3 + Math.random() * H * .9, z0 + Math.random() * d], i * 3); seed[i] = Math.random() * 6.28; } pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const pm = new THREE.PointsMaterial({ size: .07, color: warm, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }); const pts = new THREE.Points(pg, pm); pts.renderOrder = 6; g.add(pts);
    anim.push((t, dt) => { for (let i = 0; i < N; i++) { const k = i * 3; pp[k] += Math.sin(t * .3 + seed[i]) * .12 * dt; pp[k + 1] += (.05 + Math.sin(t * .5 + seed[i] * 2) * .06) * dt; pp[k + 2] += Math.cos(t * .27 + seed[i]) * .1 * dt; if (pp[k + 1] > H) pp[k + 1] = .3; } pg.attributes.position.needsUpdate = true; pm.opacity = .4 + .15 * Math.sin(t * .8); });
    const gc = document.createElement('canvas'); gc.width = gc.height = 64; const gx = gc.getContext('2d')!; const gg = gx.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,190,120,.55)'); gg.addColorStop(1, 'rgba(255,160,80,0)'); gx.fillStyle = gg; gx.fillRect(0, 0, 64, 64); const gt = new THREE.CanvasTexture(gc);
    for (const L of lights) { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3), new THREE.MeshBasicMaterial({ map: gt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(L.position.x, .02, L.position.z + .9); m.renderOrder = 1; g.add(m); anim.push(() => { (m.material as THREE.MeshBasicMaterial).opacity = Math.min(1, L.intensity / 16) * .9; }); } }
  return { group: g, w, d, x0, x1, z0, z1, cols: pcols, lights, anim };
}
// 柱(台座・柱身・柱頭)
export function pillar(room: Room, x: number, z: number, r = .55, h = 4.2) {
  const sm = stoneMat(frameCol(0xd8ccbc), 1); const g = room.group;
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.06, h - .9, 16, 1), sm); sh.position.set(x, h / 2, z); g.add(sh);
  // 縦の溝(フルート)を細い影の帯で
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const f = new THREE.Mesh(new THREE.BoxGeometry(.05, h - 1.1, .05), new THREE.MeshStandardMaterial({ color: 0x5a5048, roughness: 1 })); f.position.set(x + Math.cos(a) * r * .98, h / 2, z + Math.sin(a) * r * .98); g.add(f); }
  sbox(r * 2.7, .3, r * 2.7, sm, x, .15, z, g); sbox(r * 2.3, .2, r * 2.3, sm, x, .4, z, g);
  sbox(r * 2.7, .32, r * 2.7, sm, x, h - .16, z, g); sbox(r * 2.3, .22, r * 2.3, sm, x, h - .42, z, g);
  room.cols.push({ x0: x - r * 1.2, x1: x + r * 1.2, z0: z - r * 1.2, z1: z + r * 1.2 });
}
export function portal(room: Room, x: number, z: number, w: number, h: number, a: number, b: number, on = true) {
  const arch = new THREE.Group(); const sm = stoneMat(0xb8a898, 1);
  for (const s of [-1, 1]) { sbox(.8, h, 1, sm, s * (w / 2 + .4), h / 2, 0, arch); sbox(1.1, .4, 1.3, sm, s * (w / 2 + .4), .2, 0, arch); }
  sbox(w + 2, .9, 1.2, sm, 0, h + .35, 0, arch); sbox(w + 2.4, .25, 1.4, sm, 0, h + .9, 0, arch);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.32), new THREE.MeshBasicMaterial({ color: b })); gem.position.set(0, h + .35, .65); arch.add(gem);
  const mat = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uOn: { value: on ? 1 : 0 }, uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } }, vertexShader: VS, fragmentShader: PORTAL_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); pl.position.set(0, h / 2, .05); arch.add(pl);
  const L = new THREE.PointLight(b, on ? 10 : 2, 8, 1.8); L.position.set(0, h / 2, 1.4); arch.add(L);
  arch.position.set(x, 0, z); room.group.add(arch);
  room.anim.push((t) => { mat.uniforms.uT.value = t; gem.rotation.y = t; L.intensity = (mat.uniforms.uOn.value > .5 ? 10 : 2) * (.85 + .15 * Math.sin(t * 3)); });
  room.cols.push({ x0: x - w / 2 - .8, x1: x - w / 2, z0: z - .5, z1: z + .5 }, { x0: x + w / 2, x1: x + w / 2 + .8, z0: z - .5, z1: z + .5 });
  return { group: arch, mat };
}

// 扉の奥へ続く通路(壁に穴をあけ、その先に床・壁・奥の明かりをつくる)
export function corridor(R: Room, set: string, w = 3.4, h = 4.4, len = 7, col = 0xa88bff) { const g = R.group, z0 = R.z0; const fm = floorMat(0xbfb8d8, set), wm = wallMat(0x9a94b8, set);
  const fg = new THREE.PlaneGeometry(w + .4, len); fg.rotateX(-Math.PI / 2); fg.translate(0, .01, z0 - .6 - len / 2); worldUV(fg); const fl = new THREE.Mesh(fg, fm); g.add(fl);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, h + .6, len), wm); m.position.set(s * (w / 2 + .3), (h + .6) / 2, z0 - .6 - len / 2); g.add(m); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, .4, len), wm); top.position.set(0, h + .4, z0 - .6 - len / 2); g.add(top);
  const end = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(.6) })); end.position.set(0, h / 2, z0 - .6 - len + .02); g.add(end);
  const L = new THREE.PointLight(col, 6, 8, 1.6); L.position.set(0, h * .6, z0 - 2.5); g.add(L); flameSprite(g, -w / 2 + .1, 2.6, z0 - 2.2, .4, R.anim); flameSprite(g, w / 2 - .1, 2.6, z0 - 2.2, .4, R.anim);
  return { end, L }; }

// ---------- 部屋をつなぐ重い扉(石の枠・両開きの扉・封印の紋) ----------
export interface HeavyDoor { group: THREE.Group; open(silent: boolean, hooks?: { shake?: (v: number) => void; dust?: (x: number, y: number, z: number) => void; done?: () => void }): void; close(): void; near(d: number): void; readonly passable: boolean; }
const _dt: Record<string, THREE.Texture> = {};
function cvs(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!]; }
function leafTex(side: number) { const k = 'leaf' + side; if (_dt[k]) return _dt[k]; const [c, g] = cvs(256, 512); let sd = 20 + (side + 1) * 13; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // 縦の厚板
  for (let i = 0; i < 5; i++) { const x = i * 51.2, b = 40 + r() * 14; g.fillStyle = `rgb(${b + 16},${b * .62 + 4},${b * .4})`; g.fillRect(x, 0, 52, 512); for (let k2 = 0; k2 < 90; k2++) { g.fillStyle = `rgba(12,5,0,${.08 + r() * .16})`; g.fillRect(x + r() * 50, r() * 512, 1 + r(), 10 + r() * 60); } for (let k2 = 0; k2 < 20; k2++) { g.fillStyle = `rgba(255,220,170,${.03 + r() * .04})`; g.fillRect(x + r() * 50, r() * 512, 1, 20 + r() * 50); } g.fillStyle = 'rgba(6,2,0,.85)'; g.fillRect(x + 49, 0, 3, 512); }
  // 鉄の帯と鋲
  for (const y of [40, 250, 452]) { g.fillStyle = '#26221f'; g.fillRect(0, y, 256, 26); g.fillStyle = '#5c5650'; g.fillRect(0, y, 256, 3); g.fillStyle = '#0e0c0b'; g.fillRect(0, y + 23, 256, 3); for (let x = 12; x < 256; x += 30) { const gr = g.createRadialGradient(x - 2, y + 11, 1, x, y + 13, 6); gr.addColorStop(0, '#d8d2cc'); gr.addColorStop(.5, '#7a746e'); gr.addColorStop(1, '#1a1816'); g.fillStyle = gr; g.beginPath(); g.arc(x, y + 13, 6, 0, 7); g.fill(); } }
  // 扉の合わせ目側の縁金具
  const ex = side < 0 ? 240 : 0; g.fillStyle = '#2a2622'; g.fillRect(ex, 0, 16, 512); g.fillStyle = '#6a645e'; g.fillRect(ex + (side < 0 ? 0 : 13), 0, 3, 512);
  // 錆と汚れ
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${90 + r() * 40},${40 + r() * 20},10,${.05 + r() * .08})`; g.beginPath(); g.ellipse(r() * 256, r() * 512, 6 + r() * 20, 4 + r() * 14, r() * 3, 0, 7); g.fill(); }
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(.3, 'rgba(0,0,0,0)'); gr.addColorStop(.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return _dt[k] = t; }
function sigilTex() { if (_dt.sig) return _dt.sig; const [c, g] = cvs(256, 256); g.translate(128, 128); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 8;
  g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 118, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 104, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 56, 0, 7); g.stroke();
  for (let i = 0; i < 16; i++) { g.save(); g.rotate(i / 16 * Math.PI * 2); g.translate(0, -111); const k = i % 4; g.beginPath(); if (k === 0) { g.moveTo(-4, -5); g.lineTo(4, -5); g.lineTo(0, 6); g.closePath(); g.fill(); } else if (k === 1) { g.fillRect(-1, -6, 2, 12); g.fillRect(-5, -1, 10, 2); } else if (k === 2) { g.arc(0, 0, 4, 0, 7); g.stroke(); } else { g.moveTo(-5, 5); g.lineTo(0, -6); g.lineTo(5, 5); g.stroke(); } g.restore(); }
  g.lineWidth = 3; for (let i = 0; i < 2; i++) { g.beginPath(); for (let j = 0; j < 4; j++) { const a = -Math.PI / 2 + j / 3 * Math.PI * 2 + i * Math.PI; g.lineTo(Math.cos(a) * 100, Math.sin(a) * 100); } g.stroke(); }
  g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.lineWidth = 2; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 24, Math.sin(a) * 24); g.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return _dt.sig = t; }
function leakTex() { if (_dt.leak) return _dt.leak; const [c, g] = cvs(64, 256); const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(.15, 'rgba(0,0,0,0)'); v.addColorStop(.9, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = v; g.fillRect(0, 0, 64, 256); const t = new THREE.CanvasTexture(c); return _dt.leak = t; }
export function heavyDoor(room: Room, x: number, z: number, w: number, h: number, col: number): HeavyDoor {
  const g = new THREE.Group(); const sm = stoneMat(frameCol(0xb8a898), 1), dk = stoneMat(frameCol(0x6a6058), 1); const C = new THREE.Color(col);
  // 枠:段のついた柱・台座・まぐさ石・要石
  for (const s of [-1, 1]) { sbox(1.0, h + .2, 1.3, sm, s * (w / 2 + .5), (h + .2) / 2, 0, g); sbox(.3, h, 1.5, dk, s * (w / 2 + .12), h / 2, 0, g); sbox(1.4, .5, 1.7, sm, s * (w / 2 + .5), .25, 0, g); sbox(1.25, .25, 1.55, sm, s * (w / 2 + .5), h + .05, 0, g); }
  sbox(w + 2.6, 1.0, 1.5, sm, 0, h + .7, 0, g); sbox(w + 3.0, .3, 1.75, sm, 0, h + 1.35, 0, g); sbox(w + .4, .25, 1.45, dk, 0, h + .1, 0, g);
  const key = sbox(.9, 1.3, 1.65, sm, 0, h + .8, .05, g); key.scale.set(1, 1, 1);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.26), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .5, roughness: .3 })); gem.position.set(0, h + .85, .9); g.add(gem);
  // 両開きの扉(内側=奥へ開く)
  const im = new THREE.MeshStandardMaterial({ color: 0x2e2a26, roughness: .5, metalness: .7 }); const leaves: THREE.Group[] = []; const lw = w / 2;
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(s * w / 2, 0, -.05); const lm = new THREE.MeshStandardMaterial({ map: leafTex(s), roughness: .78, metalness: .08, bumpMap: leafTex(s), bumpScale: 1.5 });
    const lf = new THREE.Mesh(new THREE.BoxGeometry(lw, h, .32), [im, im, im, im, lm, lm]); lf.position.set(-s * lw / 2, h / 2, 0); piv.add(lf);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.24, .055, 8, 18), new THREE.MeshStandardMaterial({ color: 0x8a7a5a, roughness: .35, metalness: .9 })); ring.position.set(-s * (lw - .5), h * .42, .22); piv.add(ring);
    const lion = new THREE.Mesh(new THREE.CylinderGeometry(.17, .2, .12, 10), ring.material); lion.rotation.x = Math.PI / 2; lion.position.set(-s * (lw - .5), h * .42 + .26, .2); piv.add(lion);
    g.add(piv); leaves.push(piv); }
  // 封印の紋(合わせ目の中央)
  const sig = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: sigilTex(), color: C, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .55 })); sig.position.set(0, h * .55, .2); g.add(sig);
  const sig2 = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), sig.material.clone()); sig2.position.set(0, h * .55, .21); g.add(sig2);
  // 封印の鎖(横の鉄棒)
  const bar = new THREE.Mesh(new THREE.BoxGeometry(w - .2, .22, .14), im); bar.position.set(0, h * .42, .26); g.add(bar);
  // 開いた隙間から漏れる光
  const leak = new THREE.Mesh(new THREE.PlaneGeometry(.6, h), new THREE.MeshBasicMaterial({ map: leakTex(), color: new THREE.Color(0xfff0d0).lerp(C, .3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); leak.position.set(0, h / 2, -.3); g.add(leak);
  const fan = new THREE.Mesh(new THREE.PlaneGeometry(w + .6, 6), new THREE.MeshBasicMaterial({ map: leakTex(), color: new THREE.Color(0xffe8c0).lerp(C, .25), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); fan.rotation.x = -Math.PI / 2 + .25; fan.position.set(0, .05, 2.4); g.add(fan);
  const L = new THREE.PointLight(0xffe0b0, 0, 11, 1.5); L.position.set(0, h * .5, 1.4); g.add(L);
  const sL = new THREE.PointLight(col, 2.5, 5, 1.8); sL.position.set(0, h * .55, 1); g.add(sL);
  g.position.set(x, 0, z); room.group.add(g);
  room.cols.push({ x0: x - w / 2 - 1, x1: x - w / 2, z0: z - .65, z1: z + .65 }, { x0: x + w / 2, x1: x + w / 2 + 1, z0: z - .65, z1: z + .65 });
  let state: 'locked' | 'opening' | 'open' = 'locked', ot = 0, prox = 99, glow = 0; let hk: Parameters<HeavyDoor['open']>[1] = {}; let stage = 0;
  const setOpen = (e: number) => { leaves[0].rotation.y = e * 1.45; leaves[1].rotation.y = -e * 1.45; };
  room.anim.push((t, dt) => { gem.rotation.y = t * .8;
    if (state === 'locked') { const tgt = prox < 4.5 ? 1 : 0; glow += (tgt - glow) * Math.min(1, dt * 3); const pul = .5 + .5 * Math.sin(t * (2 + glow * 3));
      (sig.material as THREE.MeshBasicMaterial).opacity = .35 + glow * .45 + pul * .15; (sig2.material as THREE.MeshBasicMaterial).opacity = .25 + glow * .5; sig.rotation.z = t * (.15 + glow * .5); sig2.rotation.z = -t * (.3 + glow * .9); sL.intensity = 2 + glow * 5 + pul * 1.5; sig.scale.setScalar(1 + glow * .06 * pul); return; }
    if (state !== 'opening') return; ot += dt;
    // 0〜0.7: 封印が光って砕ける
    if (ot < .3) { const k = ot / .3; (sig.material as THREE.MeshBasicMaterial).opacity = .8 + k * .6; sig.scale.setScalar(1 + k * k * .9); sig.rotation.z += dt * 6; (sig2.material as THREE.MeshBasicMaterial).opacity = 1 - k; sL.intensity = 6 + k * 18; bar.position.y = h * .42 + Math.sin(ot * 60) * .02 * k; if (stage === 0) { stage = 1; Sfx.play('blinkd'); } return; }
    if (stage === 1) { stage = 2; Sfx.play('door'); hk?.shake?.(.35); sig.visible = sig2.visible = false; bar.visible = false; for (let i = 0; i < 18; i++) hk?.dust?.(x + (Math.random() - .5) * 1.4, h * .55 + (Math.random() - .5) * 1.4, z + .4); }
    // 0.7〜1.0: ためらい(少しだけ動く)  1.0〜2.8: 重く開く
    const t2 = ot - .3; let e: number;
    if (t2 < .12) e = Math.sin(t2 / .12 * Math.PI) * .025; else { if (stage === 2) { stage = 3; Sfx.play('creak'); hk?.shake?.(.15); } const k = Math.min(1, (t2 - .12) / .8); e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    setOpen(e); sL.intensity = Math.max(0, sL.intensity - dt * 20);
    (leak.material as THREE.MeshBasicMaterial).opacity = Math.min(1, e * 6) * (1 - e * .4) * .55; leak.scale.x = 1 + e * (w / .6 - 1) * .9; (fan.material as THREE.MeshBasicMaterial).opacity = e * .32; L.intensity = e * 9;
    if (Math.random() < .5 && e > .02 && e < .9) hk?.dust?.(x + (Math.random() - .5) * w, Math.random() * .6, z + .2);
    if (e >= 1 && stage === 3) { stage = 4; Sfx.play('thud'); hk?.shake?.(.2); state = 'open'; hk?.done?.(); } });
  return { group: g,
    open(silent, hooks) { if (state !== 'locked') return; hk = hooks || {}; if (silent) { state = 'open'; setOpen(1); sig.visible = sig2.visible = bar.visible = false; (leak.material as THREE.MeshBasicMaterial).opacity = .6; leak.scale.x = w / .6 * .9; (fan.material as THREE.MeshBasicMaterial).opacity = .32; L.intensity = 22; sL.intensity = 0; return; } state = 'opening'; ot = 0; stage = 0; },
    close() { state = 'locked'; setOpen(0); sig.visible = sig2.visible = bar.visible = true; sig.scale.setScalar(1); (leak.material as THREE.MeshBasicMaterial).opacity = 0; (fan.material as THREE.MeshBasicMaterial).opacity = 0; L.intensity = 0; },
    near(d) { prox = d; }, get passable() { return state === 'open' || (state === 'opening' && ot > .75); } };
}
