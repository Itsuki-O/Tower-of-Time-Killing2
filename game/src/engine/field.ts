import * as THREE from 'three';
import { Assets } from './assets';
import { VS, PORTAL_FS } from './shaders';
export interface AABB { x0: number; x1: number; z0: number; z1: number; }
export interface Room { group: THREE.Group; w: number; d: number; x0: number; x1: number; z0: number; z1: number; cols: AABB[]; lights: THREE.PointLight[]; anim: ((t: number, dt: number) => void)[]; door?: { x: number; z: number; open: boolean; mesh: THREE.Mesh; mat: THREE.ShaderMaterial }; }
// 焼いた床テクスチャは x:-32..32, z:-22..10 の範囲(1m=32px)
function worldUV(g: THREE.BufferGeometry, mx: THREE.Matrix4) { const p = g.attributes.position, uv = g.attributes.uv; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mx); uv.setXY(i, (v.x + 32) / 64, 1 - (v.z + 22) / 32); } uv.needsUpdate = true; }
export function floorMat(tint = 0xffffff) { return new THREE.MeshStandardMaterial({ map: Assets.tex.dungeon_fl_col, normalMap: Assets.tex.dungeon_fl_nor, normalScale: new THREE.Vector2(1.6, 1.6), roughness: .82, metalness: .05, color: tint }); }
export function wallMat(tint = 0xffffff) { const m = Assets.tex.dungeon_wl_col.clone(), n = Assets.tex.dungeon_wl_nor.clone(); for (const t of [m, n]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; } return new THREE.MeshStandardMaterial({ map: m, normalMap: n, normalScale: new THREE.Vector2(2.2, 2.2), roughness: .9, color: tint }); }
export function buildRoom(w: number, d: number, opt: { tint?: number; wallTint?: number; torches?: [number, number][]; amb?: number } = {}): Room {
  const g = new THREE.Group(); const x0 = -w / 2, x1 = w / 2, z0 = -d / 2 - 2, z1 = d / 2 - 2;
  const fl = new THREE.PlaneGeometry(w + 2, d + 4, 1, 1); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, (z0 + z1) / 2 + 1); worldUV(fl, new THREE.Matrix4());
  const floor = new THREE.Mesh(fl, floorMat(opt.tint)); g.add(floor);
  const wm = wallMat(opt.wallTint); const H = 4.2;
  const wall = (ax: number, az: number, bx: number, bz: number) => { const L = Math.hypot(bx - ax, bz - az); const geo = new THREE.BoxGeometry(L, H, 1.2); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 16, uv.getY(i) * H / 8); const m = new THREE.Mesh(geo, wm); m.position.set((ax + bx) / 2, H / 2, (az + bz) / 2); m.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(m); };
  wall(x0 - .6, z0 - .6, x1 + .6, z0 - .6); wall(x0 - .6, z0 - .6, x0 - .6, z1 + 1); wall(x1 + .6, z0 - .6, x1 + .6, z1 + 1);
  // 手前の低い縁
  const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, .5, .8), wm); lip.position.set(0, .25, z1 + 1.6); g.add(lip);
  const amb = new THREE.HemisphereLight(0xb8c4ff, 0x2a1c18, opt.amb ?? .75); g.add(amb);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.1); sun.position.set(-6, 14, 8); g.add(sun);
  const lights: THREE.PointLight[] = []; const anim: Room['anim'] = [];
  for (const [tx, tz] of opt.torches || [[x0 + 1, z0 + .2], [x1 - 1, z0 + .2], [0, z0 + .2]]) {
    const L = new THREE.PointLight(0xffa35a, 14, 11, 1.6); L.position.set(tx, 2.6, tz + .6); g.add(L); lights.push(L);
    const fl2 = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd28a })); fl2.position.set(tx, 2.6, tz + .35); g.add(fl2);
    const br = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, .45, 8), new THREE.MeshStandardMaterial({ color: 0x3a2c22, roughness: .7, metalness: .4 })); br.position.set(tx, 2.3, tz + .35); g.add(br);
    const s = Math.random() * 9; anim.push((t) => { const f = .85 + .15 * Math.sin(t * 9 + s) * Math.sin(t * 13.7 + s * 2); L.intensity = 14 * f; fl2.scale.setScalar(.9 + .3 * f); });
  }
  return { group: g, w, d, x0, x1, z0, z1, cols: [], lights, anim };
}
export function pillar(room: Room, x: number, z: number, r = .55) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, 4.2, 14), wallMat(0xd8d0c8)); m.position.set(x, 2.1, z); room.group.add(m);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(r * 2.6, .35, r * 2.6), wallMat(0xc8c0b8)); cap.position.set(x, .18, z); room.group.add(cap);
  room.cols.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r });
}
export function portal(room: Room, x: number, z: number, w: number, h: number, a: number, b: number, on = true) {
  const arch = new THREE.Group(); const sm = new THREE.MeshStandardMaterial({ color: 0x9a8a78, roughness: .8, map: Assets.tex.dungeon_wl_col });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.7, h, .9), sm); p.position.set(s * (w / 2 + .35), h / 2, 0); arch.add(p); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, .8, 1.0), sm); top.position.set(0, h + .3, 0); arch.add(top);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.32), new THREE.MeshBasicMaterial({ color: b })); gem.position.set(0, h + .3, .55); arch.add(gem);
  const mat = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uOn: { value: on ? 1 : 0 }, uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } }, vertexShader: VS, fragmentShader: PORTAL_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); pl.position.set(0, h / 2, .05); arch.add(pl);
  const L = new THREE.PointLight(b, on ? 10 : 2, 8, 1.8); L.position.set(0, h / 2, 1.4); arch.add(L);
  arch.position.set(x, 0, z); room.group.add(arch);
  room.anim.push((t) => { mat.uniforms.uT.value = t; gem.rotation.y = t; L.intensity = (mat.uniforms.uOn.value > .5 ? 10 : 2) * (.85 + .15 * Math.sin(t * 3)); });
  room.cols.push({ x0: x - w / 2 - .7, x1: x - w / 2, z0: z - .5, z1: z + .5 }, { x0: x + w / 2, x1: x + w / 2 + .7, z0: z - .5, z1: z + .5 });
  return { group: arch, mat };
}
