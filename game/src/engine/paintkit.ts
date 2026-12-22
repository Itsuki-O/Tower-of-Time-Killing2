// 景色用の「絵」: 角ばった立体ではなく、絵筆で描いたような木・雲・山並みを板に貼って並べる
import * as THREE from 'three';
const cache = new Map<string, THREE.Texture>();
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
function tex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) { let t = cache.get(key); if (t) return t; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; cache.set(key, t); return t; }
// 葉のかたまりを重ねた丸い木(光の当たる側を明るく)
// 葉の塊を、小さな葉を何千枚も重ねて描く(上左から光、内側と下は暗く、縁はぎざぎざ)
function leaves(g: CanvasRenderingContext2D, blobs: [number, number, number][], hsl: number[], sc: number, needle = false) {
  blobs.sort((a, b) => a[1] - b[1]);
  for (const [x, y, r] of blobs) { g.fillStyle = `hsl(${hsl[0]},${hsl[1]}%,${hsl[2] - 16}%)`; g.beginPath(); g.ellipse(x, y + r * .1, r * .82, r * .78, 0, 0, 7); g.fill(); }
  for (const [x, y, r] of blobs) { const n = Math.round(r * r * .5 / sc); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r; const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .9; const nx = (px - x) / r, ny = (py - y) / r; const lit = Math.max(-1, Math.min(1, -nx * .55 - ny * .85)) * (d / r) ; const L = hsl[2] - 10 + lit * 22 + (Math.random() - .5) * 8 - (1 - d / r) * 6; const H2 = hsl[0] + lit * 8 + (Math.random() - .5) * 6;
      g.fillStyle = `hsl(${H2},${hsl[1] + lit * 6}%,${Math.max(6, Math.min(90, L))}%)`; g.save(); g.translate(px, py); g.rotate(needle ? (Math.random() - .5) * .8 + (nx > 0 ? .6 : -.6) : Math.random() * 6.283); g.beginPath(); g.ellipse(0, 0, (needle ? 5 : 3.6) * sc, (needle ? 1.2 : 2.2) * sc, 0, 0, 7); g.fill(); g.restore(); } }
  // 木漏れの照り
  for (const [x, y, r] of blobs) for (let i = 0; i < r * .25; i++) { const a = -2.2 + (Math.random() - .5) * 1.4, d = r * (.6 + Math.random() * .35); g.fillStyle = `hsla(${hsl[0] - 10},${hsl[1] + 10}%,${Math.min(92, hsl[2] + 30)}%,.8)`; g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.4 * sc, 1.5 * sc, Math.random() * 3, 0, 7); g.fill(); } }
export function treeTex(kind: 'broad' | 'pine' | 'sakura' | 'birch', seed = 0) { return tex('tree' + kind + seed, 384, 480, g => { g.scale(1.5, 1.5);
  const base = kind === 'sakura' ? [342, 62, 80] : kind === 'pine' ? [150, 34, 26] : kind === 'birch' ? [88, 48, 44] : [104 + (seed % 3) * 6, 44, 34];
  g.fillStyle = kind === 'birch' ? '#e8e4dc' : '#4a3020'; g.beginPath(); g.moveTo(116, 320); g.quadraticCurveTo(126, 250, 124, 160); g.lineTo(136, 160); g.quadraticCurveTo(134, 250, 144, 320); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(132, 170, 6, 150); if (kind === 'birch') { g.fillStyle = '#3a3a3a'; for (let i = 0; i < 8; i++) g.fillRect(122, 190 + i * 15, 8 + Math.random() * 8, 3); }
  if (kind !== 'pine') { g.strokeStyle = '#4a3020'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(130, 200 - i * 14); g.quadraticCurveTo(130 + (i % 2 ? 30 : -30), 160 - i * 10, 130 + (i % 2 ? 50 : -50), 140 - i * 16); g.stroke(); } }
  const blobs: [number, number, number][] = [];
  if (kind === 'pine') { for (let l = 0; l < 7; l++) { const y = 50 + l * 34, w = 16 + l * 14; for (let i = 0; i < 5; i++) blobs.push([128 + rnd(-w, w) * .8, y + rnd(-6, 10), rnd(12, 18) + l * 1.5]); } }
  else { const C = 14 + (seed % 4); for (let i = 0; i < C; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 70; blobs.push([128 + Math.cos(a) * r, 118 + Math.sin(a) * r * .75, rnd(26, 40)]); } }
  leaves(g, blobs, base, 1.1, kind === 'pine');
  if (kind === 'sakura') for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,246,250,.95)'; g.beginPath(); g.arc(rnd(50, 210), rnd(40, 190), rnd(1.5, 3), 0, 7); g.fill(); } }); }
// やわらかい雲
export function cloudTex(seed = 0) { return tex('cloud' + seed, 256, 128, g => { for (let i = 0; i < 26; i++) { const x = rnd(40, 216), y = rnd(50, 90) - Math.max(0, 40 - Math.abs(x - 128) * .4) * Math.random(), r = rnd(18, 40); const gr = g.createRadialGradient(x, y - r * .3, 1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.6, 'rgba(250,250,255,.7)'); gr.addColorStop(1, 'rgba(220,230,250,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }); }
export function billboard(t: THREE.Texture, w: number, h: number, fog = true, tint = 0xffffff) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: tint, fog, transparent: true, alphaTest: .25, depthWrite: true })); s.scale.set(w, h, 1); s.center.set(.5, 0); return s; }
// 草地の地面(色むらと小道)
export function meadowTex() { return tex('meadow', 512, 512, g => { g.fillStyle = '#6aa04a'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { const x = Math.random() * 512, y = Math.random() * 512, r = rnd(4, 18); g.fillStyle = `hsla(${rnd(85, 110)},${rnd(35, 55)}%,${rnd(32, 50)}%,.35)`; g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, 7); g.fill(); } for (let i = 0; i < 900; i++) { g.fillStyle = `hsla(${rnd(70, 100)},50%,${rnd(55, 70)}%,.5)`; g.fillRect(Math.random() * 512, Math.random() * 512, 1, 3); } }); }

// 茂み・光の筋
export function bushTex(seed = 0) { return tex('bush' + seed, 288, 192, g => { g.scale(1.5, 1.5); const hsl = [96 + seed * 7, 46, 36]; const blobs: [number, number, number][] = []; for (let i = 0; i < 7; i++) { const x = rnd(45, 147); blobs.push([x, 92 - Math.max(0, 40 - Math.abs(x - 96) * .6) * Math.random(), rnd(18, 28)]); } leaves(g, blobs, hsl, .9);
  if (seed % 2) for (let i = 0; i < 14; i++) { const x = rnd(40, 150), y = rnd(55, 105); g.fillStyle = ['#ffd84a', '#ff9ab8', '#fff4f8', '#b8a0ff'][i % 4]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.256) * 2.2, y + Math.sin(k * 1.256) * 2.2, 1.6, 0, 7); g.fill(); } g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(x, y, 1, 0, 7); g.fill(); } }); }
export function rayTex() { return tex('ray', 64, 256, g => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,245,210,.9)'); gr.addColorStop(1, 'rgba(255,245,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const h = g.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = h; g.fillRect(0, 0, 64, 256); }); }
// 円い石畳(同心円に並ぶ白っぽい石、目地にうっすら草、中央に紋)
export function diskTex() { return tex('disk', 1024, 1024, g => { const C = 512; g.fillStyle = '#6f7a5a'; g.fillRect(0, 0, 1024, 1024);
  const rings: number[] = []; for (let r = 40; r < 520; r += 34 + (r > 300 ? 8 : 0)) rings.push(r);
  for (let i = 0; i < rings.length - 1; i++) { const r0 = rings[i], r1 = rings[i + 1]; const n = Math.max(6, Math.round(r0 * 2 * Math.PI / 70)); const off = Math.random() * 6.28;
    for (let k = 0; k < n; k++) { const a0 = off + k / n * 6.283 + .012, a1 = off + (k + 1) / n * 6.283 - .012; const l = 72 + Math.random() * 12, hue = 38 + Math.random() * 10; g.beginPath(); g.arc(C, C, r1 - 2.5, a0, a1); g.arc(C, C, r0 + 2.5, a1, a0, true); g.closePath();
      const gr = g.createRadialGradient(C, C, r0, C, C, r1); gr.addColorStop(0, `hsl(${hue},16%,${l}%)`); gr.addColorStop(1, `hsl(${hue},14%,${l - 9}%)`); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.5; g.stroke(); } }
  // 中央の紋
  g.strokeStyle = 'rgba(190,160,90,.8)'; g.lineWidth = 6; for (const r of [150, 175]) { g.beginPath(); g.arc(C, C, r, 0, 7); g.stroke(); } g.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.beginPath(); g.moveTo(C + Math.cos(a) * 40, C + Math.sin(a) * 40); g.lineTo(C + Math.cos(a) * 150, C + Math.sin(a) * 150); g.stroke(); }
  // 汚れ・苔(ごく薄く)
  for (let i = 0; i < 260; i++) { const x = Math.random() * 1024, y = Math.random() * 1024, r = 6 + Math.random() * 30; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, Math.random() < .5 ? 'rgba(80,110,60,.18)' : 'rgba(60,50,40,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }); }
