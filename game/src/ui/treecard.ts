// 強化ツリーの描画(HD-2D): 夜空と崩れた円形闘技場の描き割りの上に、金の縁の宝珠が光の糸でつながる。
// 覚えた宝珠=金、覚えられる宝珠=青、まだ届かない宝珠=灰。要・奥義などの大きな宝珠は道の色の星形の光をまとう。
const hexA = (c: string, a: number) => { const n = parseInt(c.slice(1, 7), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
export const CARD = 70, CW = 104;
// ---- 背景(ドット絵の描き割り): 低い解像度で一度だけ描き、にじませずに拡大 ----
let _bg: HTMLCanvasElement | null = null, _bgK = '';
let sd = 3; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
function paintBack(w: number, h: number) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; sd = 3;
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#05071c'); sky.addColorStop(.5, '#10163c'); sky.addColorStop(1, '#221a40'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h * .8, r = (40 + rnd() * 120) * w / 480; const gr = g.createRadialGradient(x, y, 0, x, y, r); const col = ['80,70,180', '40,80,170', '120,60,160', '50,110,170'][i % 4]; gr.addColorStop(0, `rgba(${col},${.08 + rnd() * .1})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  // 天の川の帯
  g.save(); g.translate(w / 2, h * .35); g.rotate(-.35); for (let i = 0; i < 900; i++) { const x = (rnd() - .5) * w * 1.6, y = (rnd() + rnd() + rnd() - 1.5) * h * .09; g.globalAlpha = rnd() * .8; g.fillStyle = rnd() < .2 ? '#ffe6c8' : '#c8d8ff'; g.fillRect(x | 0, y | 0, 1, 1); } g.restore(); g.globalAlpha = 1;
  for (let i = 0; i < w * h / 90; i++) { g.globalAlpha = rnd() * .7 + .1; g.fillStyle = rnd() < .15 ? '#ffe8c0' : '#d0dcff'; g.fillRect((rnd() * w) | 0, (rnd() * h * .85) | 0, 1, 1); } g.globalAlpha = 1;
  // 崩れた塔(左右)
  const tower = (x: number, tw: number, th: number, c: string, rim: string) => { const top = h - th; g.fillStyle = c; g.fillRect(x, top, tw, th); for (let k = 0; k < tw; k += 4) if (rnd() < .6) g.fillRect(x + k, top - 3 - ((rnd() * 4) | 0), 3, 4); g.fillStyle = rim; g.fillRect(x, top, 1, th); for (let y = top + 8; y < h - 10; y += 10) for (let k = x + 3; k < x + tw - 4; k += 7) { g.fillStyle = rnd() < .25 ? 'rgba(255,190,110,.55)' : 'rgba(0,0,0,.45)'; g.fillRect(k, y, 2, 4); } };
  for (let i = 0; i < 5; i++) tower(i * w * .045 - 6, w * .05, h * (.35 + rnd() * .4), '#0b0c22', '#262a52'); for (let i = 0; i < 5; i++) tower(w - (i + 1) * w * .045, w * .05, h * (.35 + rnd() * .4), '#0b0c22', '#262a52');
  // 円形闘技場(遠い弧を2段)
  const arc = (cy: number, rx: number, ry: number, hh: number, c: string, rim: string, n: number) => { for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI; const x = w / 2 + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; const s = .55 + .45 * Math.abs(Math.sin(a)); const pw = Math.max(2, 9 * s * w / 480), ph = hh * s; g.fillStyle = c; g.fillRect(x - pw / 2, y - ph, pw, ph + 40); g.fillStyle = rim; g.fillRect(x - pw / 2, y - ph, 1, ph); if (i < n - 1) { const a2 = Math.PI + ((i + 1) / (n - 1)) * Math.PI; const x2 = w / 2 + Math.cos(a2) * rx, y2 = cy + Math.sin(a2) * ry; g.fillStyle = c; g.fillRect(Math.min(x, x2), Math.min(y, y2) - ph - 3, Math.abs(x2 - x) + 1, 4); } } };
  arc(h * .78, w * .42, h * .1, h * .12, '#12142e', '#2e3462', 26); arc(h * .92, w * .5, h * .1, h * .16, '#0a0b1e', '#22264a', 20);
  // 手前の石段
  for (let i = 0; i < 6; i++) { const y = h - (6 - i) * 4, x0 = w * (.32 - i * .02), x1 = w * (.68 + i * .02); g.fillStyle = i % 2 ? '#0e0f24' : '#14163a'; g.fillRect(x0, y, x1 - x0, 4); g.fillStyle = '#2a2e5a'; g.fillRect(x0, y, x1 - x0, 1); }
  const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,10,.6)'); g.fillStyle = v; g.fillRect(0, 0, w, h); return c; }
export function drawBack(g: CanvasRenderingContext2D, W: number, H: number, ox: number, oy: number, zoom: number, t: number, _tint = '#ffb46a') {
  const lw = Math.ceil(W / 3), lh = Math.ceil(H / 3), k = lw + 'x' + lh; if (_bgK !== k) { _bg = paintBack(lw, lh); _bgK = k; }
  g.imageSmoothingEnabled = false; g.drawImage(_bg!, 0, 0, W, H); g.imageSmoothingEnabled = true;
  // ゆっくり回る星の軌道(遠近のついた楕円)
  const cx = W / 2 + (ox * zoom * .04) % 40, cy = H * .5; g.save(); g.translate(cx, cy); g.scale(1, .34);
  for (const [r, a, sp] of [[W * .34, .22, .03], [W * .42, .14, -.02], [W * .27, .1, .05]] as const) { g.strokeStyle = `rgba(242,198,106,${a})`; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); for (let i = 0; i < 48; i++) { const q = i / 48 * Math.PI * 2 + t * sp; const l = i % 4 ? 6 : 14; g.beginPath(); g.moveTo(Math.cos(q) * r, Math.sin(q) * r); g.lineTo(Math.cos(q) * (r - l), Math.sin(q) * (r - l)); g.stroke(); } }
  g.restore();
  // またたく星
  for (let i = 0; i < 24; i++) { const x = ((Math.sin(i * 91.3) * .5 + .5) * W) | 0, y = ((Math.cos(i * 47.1) * .5 + .5) * H * .7) | 0; const a = Math.max(0, Math.sin(t * (1 + i % 5 * .3) + i * 2)); if (a < .2) continue; const s = 2 + a * 5; g.fillStyle = `rgba(220,230,255,${a * .9})`; g.fillRect(x - s, y, s * 2 + 1, 1); g.fillRect(x, y - s, 1, s * 2 + 1); g.fillRect(x - 1, y - 1, 3, 3); }
  // かがり火(左右下)
  for (const bx of [W * .2, W * .8]) { const by = H - 26; g.fillStyle = '#1a1420'; g.fillRect(bx - 12, by, 24, 26); g.fillStyle = '#3a2a3a'; g.fillRect(bx - 14, by, 28, 4); const gl = g.createRadialGradient(bx, by - 10, 0, bx, by - 10, 90); gl.addColorStop(0, 'rgba(255,170,80,.45)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gl; g.fillRect(bx - 90, by - 100, 180, 190);
    for (const [cw, cc, k] of [[11, '#c83a10', 1], [8, '#ff8a3a', .8], [5, '#ffd27a', .6], [2, '#fff4d0', .4]] as const) for (let yy = 0; yy < 30 * k; yy += 2) { const f = Math.sin(t * 8 + yy * .4 + bx) * 2; const ww = cw * (1 - yy / (30 * k)) ** .7; g.fillStyle = cc; g.fillRect((bx - ww + f * yy / 30) | 0, (by - yy) | 0, (ww * 2) | 0, 2); } }
  // 漂う光の粒
  for (let i = 0; i < 40; i++) { const x = (Math.sin(i * 12.9) * .5 + .5) * W, y = ((Math.cos(i * 7.3) * .5 + .5) * H - t * (6 + i % 5 * 3)) % H; g.fillStyle = `rgba(255,226,170,${.18 + .18 * Math.sin(t + i)})`; g.fillRect(x | 0, (y < 0 ? y + H : y) | 0, 2, 2); } }
// ---- 光の糸(直角): 未開放=細い影の線、覚えられる=青く光る点線、覚えた=金の光と流れる粒 ----
export function link(g: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, zoom: number, st: 'own' | 'avail' | 'lock', col: string, t: number, colw: number) {
  const ro = CARD * .36 * zoom, yo = CARD * .08 * zoom; y1 += yo; y2 += yo; const ax = x1 + ro + 2, bx = x2 - ro - 2; const mx = x2 - (colw - CW) / 2 * zoom - CW / 2 * zoom; const flat = Math.abs(y1 - y2) < 1; const m = flat ? bx : Math.max(ax + 4, Math.min(bx - 4, mx));
  const path = () => { g.beginPath(); g.moveTo(ax, y1); if (flat) g.lineTo(bx, y2); else { g.lineTo(m, y1); g.lineTo(m, y2); g.lineTo(bx, y2); } };
  g.lineJoin = 'round'; g.lineCap = 'round';
  path(); g.lineWidth = Math.max(2, 5 * zoom); g.strokeStyle = 'rgba(0,0,10,.55)'; g.stroke();
  if (st === 'lock') { path(); g.lineWidth = Math.max(1, 1.6 * zoom); g.strokeStyle = 'rgba(130,140,190,.35)'; g.stroke(); return; }
  if (st === 'avail') { path(); g.lineWidth = Math.max(1.2, 2.2 * zoom); g.strokeStyle = 'rgba(120,180,255,.85)'; g.shadowColor = '#4a8aff'; g.shadowBlur = 8; g.setLineDash([6 * zoom + 2, 5 * zoom + 2]); g.lineDashOffset = -t * 24; g.stroke(); g.setLineDash([]); g.shadowBlur = 0; return; }
  path(); g.lineWidth = Math.max(2, 4.5 * zoom); g.strokeStyle = 'rgba(255,190,90,.35)'; g.shadowColor = '#ffb040'; g.shadowBlur = 14; g.stroke(); g.shadowBlur = 0;
  path(); g.lineWidth = Math.max(1, 1.8 * zoom); g.strokeStyle = '#fff4d0'; g.stroke();
  const L = Math.abs(bx - ax) + Math.abs(y2 - y1); let d = ((t * .5 + (x2 + y2) * .0007) % 1) * L; let px = ax, py = y1; for (const [sx, sy] of [[m, y1], [m, y2], [bx, y2]]) { const l = Math.hypot(sx - px, sy - py); if (d <= l) { px += (sx - px) * d / (l || 1); py += (sy - py) * d / (l || 1); break; } d -= l; px = sx; py = sy; }
  const gl = g.createRadialGradient(px, py, 0, px, py, 9 * zoom + 3); gl.addColorStop(0, 'rgba(255,255,240,1)'); gl.addColorStop(.4, 'rgba(255,200,110,.7)'); gl.addColorStop(1, 'rgba(255,160,40,0)'); g.fillStyle = gl; g.beginPath(); g.arc(px, py, 9 * zoom + 3, 0, 7); g.fill(); }
// ---- 宝珠: 金の縁・宝石・光の暈。名前は上の細い札に ----
export function orb(g: CanvasRenderingContext2D, x: number, y: number, r: number, st: 'own' | 'avail' | 'lock', col: string, t: number, big = false, gold = false) {
  if (st !== 'lock') { const hr = r * (st === 'own' ? 2.1 : 1.8) * (st === 'avail' ? .9 + .1 * Math.sin(t * 3) : 1); const h = g.createRadialGradient(x, y, r * .5, x, y, hr); h.addColorStop(0, st === 'own' ? 'rgba(255,205,110,.55)' : 'rgba(90,150,255,.45)'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, hr, 0, 7); g.fill(); }
  if (big) { g.save(); g.translate(x, y); g.rotate(t * (st === 'own' ? .3 : .08)); for (let k = 0; k < 2; k++) { g.beginPath(); const n = 8, R1 = r * (k ? 1.55 : 1.9), R0 = r * .9; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 + k * Math.PI / 8; const q = i % 2 ? R0 : R1; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fillStyle = st === 'lock' ? 'rgba(60,62,80,.8)' : hexA(col, k ? .9 : .55); g.fill(); g.strokeStyle = st === 'lock' ? 'rgba(120,120,140,.6)' : '#f2d28a'; g.lineWidth = 1; g.stroke(); } g.restore(); }
  // 金の縁(二重の輪と飾り鋲)
  const ring = g.createLinearGradient(x - r, y - r, x + r, y + r); const dim = st === 'lock'; ring.addColorStop(0, dim ? '#8a8a98' : '#fff2c0'); ring.addColorStop(.5, dim ? '#4a4a58' : (gold ? '#e0a83a' : '#c89a48')); ring.addColorStop(1, dim ? '#22222c' : '#5a3a12'); g.fillStyle = ring; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.fillStyle = dim ? '#1a1a22' : '#2a1a08'; g.beginPath(); g.arc(x, y, r * .84, 0, 7); g.fill();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; g.fillStyle = dim ? '#6a6a78' : '#fff0b0'; g.fillRect(x + Math.cos(a) * r * .92 - 1, y + Math.sin(a) * r * .92 - 1, 2, 2); }
  // 宝石
  const gr = g.createRadialGradient(x - r * .25, y - r * .3, r * .05, x, y, r * .8);
  if (st === 'own') { gr.addColorStop(0, '#fffbe0'); gr.addColorStop(.35, '#ffd26a'); gr.addColorStop(.8, '#c07a18'); gr.addColorStop(1, '#5a3006'); }
  else if (st === 'avail') { gr.addColorStop(0, '#f0f8ff'); gr.addColorStop(.35, '#7ab4ff'); gr.addColorStop(.8, '#2a4ec0'); gr.addColorStop(1, '#0a1650'); }
  else { gr.addColorStop(0, '#8a8c9c'); gr.addColorStop(.4, '#3e4052'); gr.addColorStop(1, '#101018'); }
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * .78, 0, 7); g.fill();
  // 宝石の面(八角のきらめき)と光沢
  g.strokeStyle = dim ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.22)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.lineTo(x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5); } g.closePath(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * .28, y - r * .34, r * .22, r * .12, -.6, 0, 7); g.fill(); }
// 宝珠の中の星印(星脈の回路で使う)
export function starGlyph(g: CanvasRenderingContext2D, x: number, y: number, r: number, st: 'own' | 'avail' | 'lock', rot = 0, pts = 4) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = i / (pts * 2) * Math.PI * 2 - Math.PI / 2; const q = i % 2 ? r * .28 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fillStyle = st === 'own' ? '#fffdf0' : st === 'avail' ? '#e8f2ff' : 'rgba(170,175,200,.55)'; if (st !== 'lock') { g.shadowColor = st === 'own' ? '#ffd27a' : '#8ab8ff'; g.shadowBlur = 8; } g.fill(); g.shadowBlur = 0; g.restore(); }
export function card(g: CanvasRenderingContext2D, x: number, y: number, zoom: number, o: { col: string; own: boolean; avail: boolean; sel: boolean; hov: boolean; name: string; cost: number; t: number; big?: boolean; gold?: boolean; blocked?: boolean }) {
  const s = CARD * zoom * (o.big ? 1.15 : 1); const st = o.own ? 'own' : o.avail ? 'avail' : 'lock'; const r = CARD * .36 * zoom * (o.big ? 1.1 : 1); const oy = y + CARD * .08 * zoom;
  if (o.sel || o.hov) { g.save(); g.translate(x, oy); g.rotate(o.t * .8); g.strokeStyle = '#ffe6a0'; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.arc(0, 0, r * 1.35, 0, 7); g.stroke(); g.setLineDash([]); g.restore(); }
  orb(g, x, oy, r, st, o.col, o.t, o.big, o.gold);
  if (zoom > .26) { const fs = Math.max(8, CARD * zoom * .15); g.font = `700 ${fs}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; let nm = o.name; const maxw = CW * zoom * .98; while (nm.length > 1 && g.measureText(nm).width > maxw - 8) nm = nm.slice(0, -1); if (nm !== o.name) nm = nm.slice(0, -1) + '…';
    const tw = g.measureText(nm).width + 10, ty = oy - r * (o.big ? 1.62 : 1.38); g.fillStyle = 'rgba(6,8,24,.78)'; g.fillRect(x - tw / 2, ty - fs * .7, tw, fs * 1.4); g.fillStyle = st === 'own' ? 'rgba(242,198,106,.8)' : 'rgba(150,160,210,.35)'; g.fillRect(x - tw / 2, ty + fs * .7 - 1, tw, 1);
    g.fillStyle = '#000'; g.fillText(nm, x + 1, ty + 1); g.fillStyle = st === 'own' ? '#ffe9b8' : st === 'avail' ? '#e4ecff' : '#8a8ea8'; g.fillText(nm, x, ty);
    if (!o.own && o.cost > 0) { const cf = Math.max(8, fs * .9); g.font = `700 ${cf}px "Hiragino Sans",sans-serif`; const tx = o.blocked ? '×' : o.cost + 'SP'; const bw = g.measureText(tx).width + 8; const bx = x + r * .7, by = oy + r * .82; g.fillStyle = 'rgba(6,8,24,.85)'; g.fillRect(bx - bw / 2, by - cf * .62, bw, cf * 1.24); g.strokeStyle = o.blocked ? '#ff8a8a' : 'rgba(242,198,106,.7)'; g.lineWidth = 1; g.strokeRect(bx - bw / 2 + .5, by - cf * .62 + .5, bw - 1, cf * 1.24 - 1); g.fillStyle = o.blocked ? '#ff9a9a' : '#ffd88a'; g.fillText(tx, bx, by + 1); } }
  return s; }
// 強化選択などで使う、宝珠の画像(data URL)
export function orbURL(col: string, st: 'own' | 'avail' | 'lock' = 'avail', big = false) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; orb(g, 64, 64, big ? 30 : 36, st, col, 0, big, big); starGlyph(g, 64, 64, 22, st, 0, big ? 8 : 4); return c.toDataURL(); }
export function stoneURL() { const c = document.createElement('canvas'); c.width = 1280; c.height = 720; const g = c.getContext('2d')!; drawBack(g, 1280, 720, 0, 0, 1, 0); return c.toDataURL('image/jpeg', .82); }
