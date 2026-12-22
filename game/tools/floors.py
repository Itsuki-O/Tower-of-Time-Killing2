# 階層テーマの床を一から描く(色+法線)。1m=32px, x:-32..32, z:-22..10 → 2048x1024
import numpy as np, sys
from PIL import Image
W, H = 2048, 1024; OUT = '/home/claude/tower-of-time-killing2/game/public/field/'
rng = np.random.default_rng(11)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / 32 - 32; Z = yy / 32 - 22
def vnoise(s, seed=0):
  r = np.random.default_rng(seed); a = r.random((H // s + 3, W // s + 3)).astype(np.float32)
  im = Image.fromarray((a * 255).astype(np.uint8)).resize(((W // s + 3) * s, (H // s + 3) * s), Image.BICUBIC); return np.asarray(im)[s:s + H, s:s + W].astype(np.float32) / 255
def fbm(seed=0, oct=(64, 32, 16, 8, 4)):
  t = 0; a = 1; n = 0
  for i, s in enumerate(oct): t += vnoise(s, seed + i) * a; n += a; a *= .5
  return t / n
def voronoi(cell, seed=0, jit=.9):
  r = np.random.default_rng(seed); gx, gy = W // cell + 3, H // cell + 3; P = r.random((gy, gx, 2)).astype(np.float32) * jit + (1 - jit) / 2
  cx = (xx // cell).astype(int); cy = (yy // cell).astype(int); fx = xx / cell - cx; fy = yy / cell - cy
  d1 = np.full((H, W), 9.0, np.float32); d2 = np.full((H, W), 9.0, np.float32); idv = np.zeros((H, W), np.int32)
  for oy in (-1, 0, 1):
    for ox in (-1, 0, 1):
      px = P[np.clip(cy + oy + 1, 0, gy - 1), np.clip(cx + ox + 1, 0, gx - 1)]; dx = ox + px[..., 0] - fx; dy = oy + px[..., 1] - fy; d = np.sqrt(dx * dx + dy * dy)
      m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); idv = np.where(m, (cy + oy) * 1000 + (cx + ox), idv); d1 = np.where(m, d, d1)
  return d1, d2 - d1, idv
def hashv(idv, seed=0): return ((np.sin(idv * 12.9898 + seed * 78.233) * 43758.5453) % 1 + 1) % 1
def normal(h, k=2.0):
  gx = np.roll(h, -1, 1) - np.roll(h, 1, 1); gy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
  n = np.dstack([-gx * k, -gy * k, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); return ((n * .5 + .5) * 255)
def save(name, col, h, k=2.0):
  Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(OUT + name + '_fl_col.webp', quality=88, method=5)
  Image.fromarray(np.clip(normal(h, k), 0, 255).astype(np.uint8)).save(OUT + name + '_fl_nor.webp', quality=88, method=5)
  Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).crop((768, 256, 1280, 768)).save('/tmp/fl_%s.png' % name)
C = lambda *c: np.array(c, np.float32)
def mix(a, b, t): t = t[..., None] if np.ndim(t) == 2 else t; return a * (1 - t) + b * t
def tiles(sz, gap=2):  # 正方形タイル: 縁の距離・タイル番号
  tx = xx % sz; ty = yy % sz; e = np.minimum(np.minimum(tx, sz - tx), np.minimum(ty, sz - ty)); return e, (yy // sz) * 1000 + (xx // sz)
todo = sys.argv[1].split(',') if len(sys.argv) > 1 else None
def want(n): return todo is None or n in todo
N1 = fbm(1); N2 = fbm(2, (16, 8, 4, 2)); N3 = fbm(3, (128, 64, 32))
if want('dungeon'):  # 大きな不揃いの敷石、目地に苔
  d1, e, idv = voronoi(80, 5, .85); hv = hashv(idv); edge = np.clip(e * 9, 0, 1)
  base = mix(C(70, 66, 74), C(104, 98, 104), hv)[..., :] if False else (C(72, 68, 76)[None, None] * (1 - hv[..., None]) + C(108, 102, 108)[None, None] * hv[..., None])
  col = base * (.8 + .35 * N2[..., None]); moss = (1 - edge) * (N3 > .52); col = mix(col, C(58, 84, 52), moss * .8); col = mix(col, C(26, 22, 30), (1 - edge) * .85)
  st = (N1 > .62); col = mix(col, col * .7, st * .5)
  h = edge * .6 + N2 * .25 - st * .05; save('b_dungeon', col, h, 3)
if want('water'):  # 沈んだ神殿: 青緑の大理石+金の象嵌+水のゆらめき
  e, tid = tiles(128); hv = hashv(tid, 3); vein = np.abs(np.sin((X * 1.7 + Z * .9 + N1 * 6) * 2.2)); vein = (vein < .08)
  col = mix(C(64, 132, 140), C(104, 172, 176), hv * .6 + N2 * .4); col = mix(col, C(200, 236, 230), vein * .5)
  gold = (e < 4); col = mix(col, C(210, 170, 80), gold * .9); dia = (np.abs(xx % 128 - 64) + np.abs(yy % 128 - 64) < 10); col = mix(col, C(220, 184, 96), dia * .9)
  caus = np.clip(1 - np.abs(fbm(8, (32, 16, 8)) - .5) * 9, 0, 1) ** 3; col = col + caus[..., None] * C(80, 120, 110) * .8; alg = (N3 > .66) * np.clip(1 - e / 10, 0, 1); col = mix(col, C(70, 120, 90), alg * .35)
  h = np.clip(e / 8, 0, 1) * .5 - gold * .2 + N2 * .1; save('b_water', col, h, 2.4)
if want('desert'):  # 砂岩の大板が砂に半分うまる・風紋
  e, tid = tiles(160); hv = hashv(tid, 4); slab = mix(C(196, 150, 96), C(224, 182, 122), hv) * (.85 + .25 * N2[..., None]); slab = mix(slab, slab * .55, np.clip(1 - e / 5, 0, 1))
  rip = np.sin((Z * 4.2 + X * .8 + N1 * 5)) * .5 + .5; sand = C(232, 196, 136) * (.9 + .12 * rip[..., None]) * (.95 + .1 * N2[..., None])
  cover = np.clip((N3 - .42) * 4, 0, 1); col = mix(slab, sand, cover); carv = ((np.abs((xx % 160) - 80) < 3) | (np.abs((yy % 160) - 80) < 3)) & (np.abs(xx % 160 - 80) + np.abs(yy % 160 - 80) < 40); col = mix(col, col * .6, carv * (1 - cover) * .8)
  h = (1 - cover) * (np.clip(e / 6, 0, 1) * .5 - carv * .15) + cover * rip * .12; save('b_desert', col, h, 2.4)
if want('library'):  # 寄木張り(ヘリンボーン)と中央の敷物
  u = xx / 24; v = yy / 24; k = np.floor((u + v) / 4); s = ((u - v) % 2) < 1; r = (u + v) % 4
  plank = np.floor(np.where(s, u * 1, v * 1) / 1.0) + k * 7; hv = hashv(plank.astype(np.int64), 6)
  col = mix(C(116, 70, 40), C(156, 100, 58), hv) * (.9 + .15 * np.sin(np.where(s, v, u) * 9 + hv * 20)[..., None] * .5); seam = (np.abs(r - np.round(r)) < .05) | (np.abs((u - v) % 2 - 1) < .03); col = mix(col, C(60, 34, 20), seam * .8)
  rug = (np.abs(X) < 4) & (Z > -20) & (Z < 8); re = np.minimum(np.minimum(X + 4, 4 - X), np.minimum(Z + 20, 8 - Z)); pat = (np.abs(np.sin(X * 3) * np.sin(Z * 3)) > .6)
  rc = mix(C(90, 30, 40), C(130, 50, 54), pat * 1.0); rc = np.where(((re < .5) & (re > .2))[..., None], C(210, 170, 80), rc); col = np.where(rug[..., None], rc * (.9 + .15 * N2[..., None]), col)
  h = np.where(rug, .3 + N2 * .05, (1 - seam) * .4 + hv * .05); save('b_library', col, h, 2.0)
if want('ice'):  # 凍った湖: 透ける青・白いひび・吹きだまり
  d1, e, idv = voronoi(150, 8, 1.0); crack = np.clip(1 - e * 40, 0, 1); deep = fbm(9, (128, 64, 32, 16))
  col = mix(C(40, 110, 160), C(150, 210, 240), deep) ; col = col + (np.clip(1 - e * 6, 0, 1) * 30)[..., None]; col = mix(col, C(240, 250, 255), crack * .9)
  bub = (fbm(10, (8, 4)) > .72); col = mix(col, C(220, 240, 255), bub * .4); snow = np.clip((N3 - .55) * 5, 0, 1); col = mix(col, C(244, 248, 255), snow)
  h = -crack * .4 + snow * .4 + deep * .05; save('b_ice', col, h, 2.2)
if want('toys'):  # パズルマット: 凹凸のあるつなぎ目・ふわふわの表面
  sz = 128; tx = xx % sz; ty = yy % sz; tid = (yy // sz) * 1000 + (xx // sz); pal = np.array([[255, 160, 178], [255, 220, 120], [140, 220, 170], [150, 190, 255], [210, 170, 255]], np.float32)
  c = pal[(hashv(tid, 1) * 5).astype(int) % 5]; tab = np.zeros((H, W), bool)
  for cx2, cy2 in ((64, 0), (0, 64), (64, 128), (128, 64)): tab |= ((tx - cx2) ** 2 + (ty - cy2) ** 2) < 14 ** 2
  e = np.minimum(np.minimum(tx, sz - tx), np.minimum(ty, sz - ty)); edge = (e < 3) & ~tab; ring = (np.abs(np.sqrt(np.minimum.reduce([(tx - a) ** 2 + (ty - b) ** 2 for a, b in ((64, 0), (0, 64), (64, 128), (128, 64))])) - 14) < 2)
  col = c * (.9 + .12 * N2[..., None]) ; fuzz = vnoise(2, 4); col = col * (.94 + .1 * fuzz[..., None]); col = np.where((edge | ring)[..., None], col * .65, col)
  h = 1 - (edge | ring) * .8 + fuzz * .05; save('b_toys', col, h, 1.6)
if want('storm'):  # 濡れたスレート・水たまりが空を映す・金属の格子
  e, tid = tiles(96); hv = hashv(tid, 9); col = mix(C(60, 66, 80), C(88, 96, 110), hv) * (.85 + .2 * N2[..., None]); col = mix(col, C(30, 32, 40), np.clip(1 - e / 3, 0, 1))
  pud = np.clip((N3 - .58) * 6, 0, 1); sky = mix(C(120, 140, 180), C(200, 210, 240), N1); col = mix(col, sky * .8, pud * .85)
  gr = (np.abs(Z + 6) < 1.2) & (np.abs(X) > 6); grid = ((xx % 12) < 3) | ((yy % 12) < 3); col = np.where((gr & grid)[..., None], C(80, 84, 92), np.where(gr[..., None], C(16, 18, 24), col))
  h = np.clip(e / 4, 0, 1) * .4 - pud * .3 + np.where(gr, np.where(grid, .2, -.5), 0); save('b_storm', col, h, 2.4)
if want('magma'):  # 黒い玄武岩の六角柱と光る割れ目
  d1, e, idv = voronoi(70, 12, .5); hv = hashv(idv, 2); lava = np.clip(1 - e * 7, 0, 1)
  col = mix(C(30, 24, 26), C(60, 48, 46), hv) * (.8 + .4 * N2[..., None]); glow = lava ** 1.5; col = mix(col, C(255, 120, 30), glow); col = mix(col, C(255, 230, 120), np.clip(lava - .7, 0, 1) * 3)
  ash = (N3 > .6) * (1 - lava); col = mix(col, C(110, 100, 100), ash * .35)
  h = (1 - lava) * (.5 + hv * .3); save('b_magma', col, h, 3)
if want('crumble'):  # ひびだらけの大理石・抜け落ちた穴・瓦礫
  e, tid = tiles(112); hv = hashv(tid, 13); d1, ce, _ = voronoi(46, 14, 1); crack = np.clip(1 - ce * 30, 0, 1) * (N1 > .45)
  col = mix(C(170, 164, 176), C(210, 204, 212), hv) * (.85 + .2 * N2[..., None]); vein = (np.abs(np.sin((X + Z * .6 + N1 * 4) * 3)) < .05); col = mix(col, C(120, 110, 130), vein * .5)
  col = mix(col, C(40, 36, 46), crack * .9); col = mix(col, col * .6, np.clip(1 - e / 3, 0, 1)); hole = (hv > .9) & (N3 > .5); col = np.where(hole[..., None], C(14, 12, 20) + N2[..., None] * 20, col)
  h = np.where(hole, -1, np.clip(e / 5, 0, 1) * .4 - crack * .3); save('b_crumble', col, h, 2.6)
if want('dream'):  # 雲の床: ふんわりした凹凸・淡い虹色・星の粒
  cl = fbm(15, (128, 64, 32, 16)); cl2 = fbm(16, (64, 32, 16)); pal = mix(C(255, 214, 236), C(214, 220, 255), np.clip(np.sin(X * .3 + Z * .2 + cl * 4) * .5 + .5, 0, 1))
  col = pal * (.85 + .3 * cl[..., None]); col = mix(col, C(255, 250, 255), np.clip((cl2 - .55) * 4, 0, 1)); st = (vnoise(1, 17) > .995) ; col = np.where(st[..., None], C(255, 244, 190), col)
  h = cl * .8 + cl2 * .4; save('b_dream', col, h, 1.4)
if want('space'):  # 夜空そのものの床: 深い紺に星雲・星屑・星座の線・光る目地
  neb = fbm(18, (256, 128, 64, 32)); neb2 = fbm(19, (128, 64, 32)); col = C(6, 8, 24) + (neb ** 2)[..., None] * C(110, 40, 160) + (neb2 ** 3)[..., None] * C(30, 140, 170) * 1.3
  r = vnoise(1, 20); stars = np.clip((r - .992) * 120, 0, 1); big = np.clip((vnoise(1, 21) - .9985) * 600, 0, 1); col = col + stars[..., None] * C(230, 230, 255) + big[..., None] * C(255, 250, 220)
  e, tid = tiles(128); line = (e < 1.2); col = mix(col, C(120, 150, 255), line * .25)
  img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)); from PIL import ImageDraw; dr = ImageDraw.Draw(img)
  for c in range(26):
    cx, cy = rng.random() * W, rng.random() * H; p = [(cx + rng.normal() * 70, cy + rng.normal() * 50) for _ in range(rng.integers(4, 7))]
    for j in range(len(p) - 1): dr.line([p[j], p[j + 1]], fill=(140, 170, 255), width=2)
    for q in p: r2 = rng.integers(3, 6); dr.ellipse([q[0] - r2, q[1] - r2, q[0] + r2, q[1] + r2], fill=(255, 252, 220))
  col = np.asarray(img).astype(np.float32); h = line * -.3 + neb * .05; save('b_space', col, h, 1.5)
if want('clock'):  # 真鍮の板・彫られた歯車・鋲・中央の文字盤
  e, tid = tiles(128); hv = hashv(tid, 22); col = mix(C(150, 110, 50), C(196, 150, 72), hv) * (.85 + .25 * N2[..., None]); col = mix(col, C(80, 56, 24), np.clip(1 - e / 3, 0, 1))
  tx = xx % 128 - 64; ty = yy % 128 - 64; rr = np.sqrt(tx * tx + ty * ty); an = np.arctan2(ty, tx); gear = (np.abs(rr - (30 + 4 * (np.sin(an * 12) > 0))) < 2.5) | (rr < 6)
  col = np.where((gear & (hv > .45))[..., None], col * .62, col); riv = ((np.abs(tx) > 54) & (np.abs(ty) > 54)) & (((np.abs(tx) - 58) ** 2 + (np.abs(ty) - 58) ** 2) < 9); col = np.where(riv[..., None], C(230, 200, 130), col)
  R2 = np.sqrt(X ** 2 + (Z + 6) ** 2); face = (R2 < 5.5); ca = np.arctan2(Z + 6, X); tick = face & (np.abs((ca * 6 / np.pi) % 1 - .5) > .46) & (R2 > 4.4); col = np.where(face[..., None], mix(C(236, 222, 186), C(210, 196, 160), N2), col)
  col = np.where(tick[..., None], C(60, 40, 20), col); col = np.where((np.abs(R2 - 5.5) < .12)[..., None], C(120, 80, 30), col)
  h = np.clip(e / 4, 0, 1) * .4 - (gear & (hv > .45)) * .15 + riv * .3 + face * .1; save('b_clock', col, h, 2.4)
if want('throne'):  # 黒と紫の大理石の市松・金の象嵌・中央の大紋章
  e, tid = tiles(96); chk = ((xx // 96 + yy // 96) % 2).astype(np.float32); vein = (np.abs(np.sin((X * 1.3 + Z + fbm(23) * 6) * 2.4)) < .06)
  col = mix(C(30, 20, 44), C(70, 44, 96), chk) * (.85 + .25 * N2[..., None]); col = mix(col, C(170, 140, 210), vein * .5); col = np.where((e < 2)[..., None], C(200, 160, 80), col)
  R2 = np.sqrt(X ** 2 + (Z + 4) ** 2); for_r = [(7, .25), (6.2, .12), (3, .15)]
  for rad, wdt in for_r: col = np.where((np.abs(R2 - rad) < wdt)[..., None], C(230, 190, 90), col)
  an = np.arctan2(Z + 4, X); star = (R2 < 6.2) & (R2 > 3) & (np.abs(((an * 8 / np.pi) % 2) - 1) < .06); col = np.where(star[..., None], C(230, 190, 90), col)
  h = np.clip(e / 3, 0, 1) * .3 + (np.abs(R2 - 7) < .25) * .2; save('b_throne', col, h, 2.0)
if want('summit'):  # 頂: 草原と花、石の小径
  g1 = fbm(24, (64, 32, 16, 8)); blade = vnoise(2, 25); col = mix(C(78, 130, 58), C(130, 180, 80), g1) * (.85 + .25 * blade[..., None])
  fl = vnoise(3, 26) > .985; fc = np.array([[255, 240, 120], [255, 190, 220], [255, 255, 255], [190, 200, 255]], np.float32)[(vnoise(4, 27) * 4).astype(int) % 4]; col = np.where(fl[..., None], fc, col)
  R2 = np.sqrt(X ** 2 + (Z + 2) ** 2); path = (np.abs(R2 - 6) < 1.1) | ((np.abs(X) < 1.1) & (Z > -2 + 6) ); d1, e, idv = voronoi(26, 28, .8); stone = path & (e > .06)
  col = np.where(stone[..., None], mix(C(170, 164, 150), C(206, 200, 186), hashv(idv, 3)), np.where(path[..., None], C(90, 80, 60), col))
  h = np.where(stone, .5, np.where(path, 0, .2 + blade * .15)); save('b_summit', col, h, 2.0)
print('done')
