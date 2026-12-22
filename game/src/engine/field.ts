import * as THREE from 'three';
import { Assets } from './assets';
import { VS, PORTAL_FS } from './shaders';
export interface AABB { x0: number; x1: number; z0: number; z1: number; }
export interface Room { group: THREE.Group; w: number; d: number; x0: number; x1: number; z0: number; z1: number; cols: AABB[]; lights: THREE.PointLight[]; anim: ((t: number, dt: number) => void)[]; door?: { x: number; z: number; open: boolean; mesh: THREE.Mesh; mat: THREE.ShaderMaterial }; }
export type FieldSet = string;
// 焼いた床テクスチャは x:-32..32, z:-22..10 の範囲(1m=32px)
export function worldUV(g: THREE.BufferGeometry, mx = new THREE.Matrix4()) { const p = g.attributes.position, uv = g.attributes.uv; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mx); uv.setXY(i, (v.x + 32) / 64, 1 - (v.z + 22) / 32); } uv.needsUpdate = true; }
export function floorMat(tint = 0xffffff, set: FieldSet = 'b_dungeon') { return new THREE.MeshStandardMaterial({ map: Assets.tex[set + '_fl_col'], normalMap: Assets.tex[set + '_fl_nor'], normalScale: new THREE.Vector2(1.7, 1.7), roughness: .78, metalness: .05, color: tint }); }
export function wallMat(tint = 0xffffff, set: FieldSet = 'b_dungeon') { const m = Assets.tex[set + '_wl_col'].clone(), n = Assets.tex[set + '_wl_nor'].clone(); for (const t of [m, n]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; } return new THREE.MeshStandardMaterial({ map: m, normalMap: n, normalScale: new THREE.Vector2(2.4, 2.4), roughness: .9, color: tint }); }
// 石ブロック(柱・アーチ・縁石)
let _stone: THREE.Texture | null = null;
export function stoneMat(tint = 0xffffff, rep = 1) { if (!_stone) { _stone = Assets.tex.stone.clone(); _stone.wrapS = _stone.wrapT = THREE.RepeatWrapping; _stone.needsUpdate = true; } const t = _stone.clone(); t.repeat.set(rep, rep); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: .85, color: tint, bumpMap: t, bumpScale: 1.2 }); }
// 箱のUVを実寸に合わせる(石の目地が伸びない)
export function boxUV(geo: THREE.BoxGeometry, s = .5) { const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (ax > .5) uv.setXY(i, z * s, y * s); else if (ay > .5) uv.setXY(i, x * s, z * s); else uv.setXY(i, x * s, y * s); } uv.needsUpdate = true; return geo; }
export function sbox(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D, s = .5) { const m = new THREE.Mesh(boxUV(new THREE.BoxGeometry(w, h, d), s), mat); m.position.set(x, y, z); parent.add(m); return m; }
// 炎のドット絵(4コマ)を板で出す
export function flameSprite(parent: THREE.Object3D, x: number, y: number, z: number, s = .55, anim?: Room['anim']) {
  const t = Assets.tex.flame.clone(); t.repeat.set(.25, 1); t.needsUpdate = true; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s * .66, s), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe0b0 })); m.position.set(x, y + s * .4, z); m.renderOrder = 6; parent.add(m);
  const ph = Math.random() * 4; anim?.push((tt) => { t.offset.x = (Math.floor(tt * 10 + ph) % 4) * .25; m.rotation.x = -.3; });
  return m;
}
export function buildRoom(w: number, d: number, opt: { tint?: number; wallTint?: number; torches?: [number, number][]; amb?: number; set?: FieldSet; wallH?: number; sideH?: number; shadow?: boolean; nscale?: number; noWalls?: boolean; gap?: { x0: number; x1: number; y1: number }; corridor?: string; holes?: { x: number; z: number; w: number; d: number }[]; sky?: number } = {}): Room {
  const g = new THREE.Group(); const x0 = -w / 2, x1 = w / 2, z0 = -d / 2 - 2, z1 = d / 2 - 2; const set = opt.set || 'b_dungeon';
  let fl: THREE.BufferGeometry;
  if (opt.holes && opt.holes.length) { const sh = new THREE.Shape(); const fx0 = x0 - 1, fx1 = x1 + 1, fz0 = z0 - 1, fz1 = z1 + 3; sh.moveTo(fx0, -fz0); sh.lineTo(fx1, -fz0); sh.lineTo(fx1, -fz1); sh.lineTo(fx0, -fz1); sh.closePath(); for (const h of opt.holes) { const p = new THREE.Path(); p.moveTo(h.x - h.w / 2, -(h.z - h.d / 2)); p.lineTo(h.x - h.w / 2, -(h.z + h.d / 2)); p.lineTo(h.x + h.w / 2, -(h.z + h.d / 2)); p.lineTo(h.x + h.w / 2, -(h.z - h.d / 2)); p.closePath(); sh.holes.push(p); } fl = new THREE.ShapeGeometry(sh); fl.rotateX(-Math.PI / 2); }
  else { fl = new THREE.PlaneGeometry(w + 2, d + 4, 1, 1); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, (z0 + z1) / 2 + 1); }
  worldUV(fl); const fm = floorMat(opt.tint, set); if (opt.nscale) fm.normalScale.set(opt.nscale, opt.nscale); const floor = new THREE.Mesh(fl, fm); g.add(floor);
  const wm = wallMat(opt.wallTint, set); if (opt.nscale) wm.normalScale.set(opt.nscale * 1.3, opt.nscale * 1.3); const HB = opt.wallH || 4.2, H = HB, HS = opt.sideH || HB;
  const wall = (ax: number, az: number, bx: number, bz: number, H = HB) => { const L = Math.hypot(bx - ax, bz - az); const geo = new THREE.BoxGeometry(L, H, 1.2); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 16, uv.getY(i) * H / 8); const m = new THREE.Mesh(geo, wm); m.position.set((ax + bx) / 2, H / 2, (az + bz) / 2); m.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(m); return m; };
  if (opt.noWalls) { const pm = stoneMat(0xc8c0d8, 1); for (const [cx, cz, sx, sz] of [[0, z0 - .3, w + 1.2, .6], [x0 - .3, (z0 + z1) / 2 + 1, .6, d + 4], [x1 + .3, (z0 + z1) / 2 + 1, .6, d + 4]] as const) { sbox(sx, .9, sz, pm, cx, .45, cz, g); sbox(sx + .2, .15, sz + .2, pm, cx, .95, cz, g); } }
  else if (opt.gap) { const G = opt.gap; wall(x0 - .6, z0 - .6, G.x0, z0 - .6); wall(G.x1, z0 - .6, x1 + .6, z0 - .6); const lt = new THREE.Mesh(new THREE.BoxGeometry(G.x1 - G.x0, HB - G.y1, 1.2), wm); lt.position.set((G.x0 + G.x1) / 2, G.y1 + (HB - G.y1) / 2, z0 - .6); g.add(lt); }
  else wall(x0 - .6, z0 - .6, x1 + .6, z0 - .6);
  if (!opt.noWalls) { wall(x0 - .6, z0 - .6, x0 - .6, z1 + 1, HS); wall(x1 + .6, z0 - .6, x1 + .6, z1 + 1, HS); }
  if (HS < HB && !opt.noWalls) for (const sx of [x0 - .6, x1 + .6]) { const geo = new THREE.BoxGeometry(1.2, HB - HS, 3); const m = new THREE.Mesh(geo, wm); m.position.set(sx, HS + (HB - HS) / 2, z0 + .9); g.add(m); }
  // 壁の上の笠石と腰の帯(のっぺり防止)
  const cap = stoneMat(0xb8aa98, 1); if (!opt.noWalls) for (const [ax, az, bx, bz] of [[x0 - 1.3, z0 - .6, x1 + 1.3, z0 - .6], [x0 - .6, z0 - .6, x0 - .6, z1 + 1], [x1 + .6, z0 - .6, x1 + .6, z1 + 1]]) { const L = Math.hypot(bx - ax, bz - az) + .2; const along = Math.abs(bx - ax) > .1; const c = sbox(along ? L : 1.6, .35, along ? 1.6 : L, cap, (ax + bx) / 2, (along ? HB : HS) + .17, (az + bz) / 2, g); c.renderOrder = 0; const b2 = sbox(along ? L : 1.36, .4, along ? 1.36 : L, cap, (ax + bx) / 2, .2, (az + bz) / 2, g); }
  // 手前の低い縁
  const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, .5, .8), wm); lip.position.set(0, .25, z1 + 1.6); g.add(lip);
  const amb = new THREE.HemisphereLight(0xb8c4ff, 0x2a1c18, opt.amb ?? .75); g.add(amb);
  const sun = new THREE.DirectionalLight(0xfff0d8, opt.shadow ? 1.25 : .9); sun.position.set(-7, 16, 9); g.add(sun);
  if (opt.shadow) { sun.castShadow = true; const sc = sun.shadow.camera as THREE.OrthographicCamera; sc.left = -w / 2 - 3; sc.right = w / 2 + 3; sc.top = d / 2 + 6; sc.bottom = -d / 2 - 6; sc.near = 1; sc.far = 60; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; sun.target.position.set(0, 0, (z0 + z1) / 2); g.add(sun.target); }
  // 壁ぎわの床を暗く(接地の陰)
  { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const x = c.getContext('2d')!; const gr = x.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 4, 64); const t = new THREE.CanvasTexture(c);
    const ao = (cx: number, cz: number, len: number, rot: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(cx, .012, cz); m.renderOrder = 1; g.add(m); };
    ao(0, z0 + .8, w + 2, 0); ao(x0 + .8, (z0 + z1) / 2 + 1, d + 4, -Math.PI / 2); ao(x1 - .8, (z0 + z1) / 2 + 1, d + 4, Math.PI / 2); }
  const lights: THREE.PointLight[] = []; const anim: Room['anim'] = [];
  const iron = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: .55, metalness: .7 });
  const ty = Math.min(H - 1.2, 2.9);
  for (const [tx, tz] of opt.torches || [[x0 + 1, z0 + .2], [x1 - 1, z0 + .2], [0, z0 + .2]]) {
    const L = new THREE.PointLight(0xffa35a, 16, 12, 1.5); L.position.set(tx, ty + .3, tz + .8); g.add(L); lights.push(L);
    // 鉄の燭台(壁の腕木+皿)
    sbox(.12, .12, .5, iron, tx, ty - .25, tz + .1, g); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .22, 10), iron); cup.position.set(tx, ty - .05, tz + .35); g.add(cup);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, .06), iron); plate.position.set(tx, ty - .35, tz - .02); g.add(plate);
    flameSprite(g, tx, ty, tz + .38, .62, anim);
    const s = Math.random() * 9; anim.push((t) => { const f = .85 + .15 * Math.sin(t * 9 + s) * Math.sin(t * 13.7 + s * 2); L.intensity = 16 * f; });
  }
  return { group: g, w, d, x0, x1, z0, z1, cols: [], lights, anim };
}
// 柱(台座・柱身・柱頭)
export function pillar(room: Room, x: number, z: number, r = .55, h = 4.2) {
  const sm = stoneMat(0xd8ccbc, 1); const g = room.group;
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
