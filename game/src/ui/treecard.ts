// 研究ツリー風の描画(HD-2Dの重厚感): 石の板に金属の縁、彫りこまれた名前、くぼんだ紋の台座。
// 線は石に刻んだ溝で、覚えたところには金色の光が流れる。背景は大きな石積みの壁と、ろうそくの暖かい光。
const hexA = (c: string, a: number) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
export const CARD = 70, CW = 104;
// ---- 手続きの質感 ----
let _stone: HTMLCanvasElement | null = null, _wall: HTMLCanvasElement | null = null;
function noiseCanvas(w: number, h: number, base: [number, number, number], amp: number, seed: number, cracks = 0) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; const im = g.createImageData(w, h); let s = seed; const R = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const N = 16, grid: number[] = []; for (let i = 0; i < (N + 1) * (N + 1); i++) grid.push(R());
  const vn = (x: number, y: number) => { const gx = x / w * N, gy = y / h * N, x0 = Math.floor(gx), y0 = Math.floor(gy), tx = gx - x0, ty = gy - y0; const a = grid[y0 * (N + 1) + x0], b = grid[y0 * (N + 1) + x0 + 1], c2 = grid[(y0 + 1) * (N + 1) + x0], d = grid[(y0 + 1) * (N + 1) + x0 + 1]; const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty); return (a + (b - a) * sx) * (1 - sy) + (c2 + (d - c2) * sx) * sy; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = vn(x, y) * .7 + R() * .3; const k = 1 + (v - .5) * amp; const i = (y * w + x) * 4; im.data[i] = base[0] * k; im.data[i + 1] = base[1] * k; im.data[i + 2] = base[2] * k; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let i = 0; i < cracks; i++) { g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (R() - .5) * 20; y += (R() - .5) * 20; g.lineTo(x, y); } g.stroke(); } return c; }
export function stoneTex() { return _stone ||= noiseCanvas(128, 128, [58, 54, 62], .55, 7, 5); }
// 石積みの壁(背景)
export function wallTex() { if (_wall) return _wall; const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!; const st = noiseCanvas(512, 512, [34, 31, 38], .5, 3, 40); g.drawImage(st, 0, 0);
  let s = 11; const R = () => ((s = (s * 9301 + 49297) % 233280) / 233280); for (let row = 0; row < 8; row++) { const y = row * 64, off = row % 2 ? 48 : 0; for (let x = -off; x < 512; x += 96) { const w = 96; g.fillStyle = `rgba(${R() < .5 ? '255,240,220' : '0,0,0'},${.03 + R() * .05})`; g.fillRect(x + 2, y + 2, w - 4, 60); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3; g.strokeRect(x, y, w, 64); g.strokeStyle = 'rgba(255,230,200,.06)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 3, y + 61); g.lineTo(x + 3, y + 3); g.lineTo(x + w - 3, y + 3); g.stroke(); } } return _wall = c; }
export function stoneURL() { return wallTex().toDataURL('image/jpeg', .8); }
// 背景: 石積み・ろうそくの光・漂う塵・四隅の暗がり
export function drawBack(g: CanvasRenderingContext2D, W: number, H: number, ox: number, oy: number, zoom: number, t: number, tint = '#ffb46a') { const pat = g.createPattern(wallTex(), 'repeat')!; g.save(); g.translate((ox * zoom * .35) % 512, (oy * zoom * .35) % 512); g.fillStyle = pat; g.fillRect(-512, -512, W + 1024, H + 1024); g.restore();
  for (const [x, y, r] of [[.12, .2, .55], [.85, .75, .6], [.5, .05, .4]] as const) { const f = .85 + .15 * Math.sin(t * 3 + x * 9); const gl = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, Math.max(W, H) * r); gl.addColorStop(0, hexA(tint, .16 * f)); gl.addColorStop(1, hexA(tint, 0)); g.fillStyle = gl; g.fillRect(0, 0, W, H); }
  const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = (Math.sin(i * 12.9) * .5 + .5) * W, y = ((Math.cos(i * 7.3) * .5 + .5) * H - t * (8 + i % 5 * 3)) % H; g.fillStyle = `rgba(255,220,170,${.15 + .15 * Math.sin(t + i)})`; g.fillRect(x, y < 0 ? y + H : y, 1.5, 1.5); } }
// ---- 線: 石に刻んだ溝。覚えた所には金色の光 ----
export function link(g: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, zoom: number, st: 'own' | 'avail' | 'lock', col: string, t: number, colw: number) {
  const h = CW / 2 * zoom; const ax = x1 + h, bx = x2 - h; const mx = x2 - (colw - CW) / 2 * zoom - h; const m = Math.abs(y1 - y2) < 1 ? bx : Math.max(ax + 4, Math.min(bx - 4, mx));
  const path = () => { g.beginPath(); g.moveTo(ax, y1); if (Math.abs(y1 - y2) < 1) g.lineTo(bx, y2); else { g.lineTo(m, y1); g.lineTo(m, y2); g.lineTo(bx, y2); } };
  const w = Math.max(2, 7 * zoom); g.lineJoin = 'round'; g.lineCap = 'butt';
  path(); g.lineWidth = w + 2; g.strokeStyle = 'rgba(0,0,0,.65)'; g.stroke();
  path(); g.lineWidth = w; g.strokeStyle = '#1c1a22'; g.stroke();
  g.save(); g.translate(0, w * .4); path(); g.lineWidth = Math.max(1, w * .18); g.strokeStyle = 'rgba(255,230,200,.10)'; g.stroke(); g.restore();
  if (st !== 'lock') { path(); g.lineWidth = w * .5; g.strokeStyle = st === 'own' ? '#f6cf7a' : hexA(col, .45); if (st === 'own') { g.shadowColor = '#ffb040'; g.shadowBlur = 10; } g.setLineDash(st === 'avail' ? [5 * zoom, 5 * zoom] : []); g.lineDashOffset = -t * 20; g.stroke(); g.shadowBlur = 0; g.setLineDash([]); }
  if (st === 'own') { const L = Math.abs(bx - ax) + Math.abs(y2 - y1); let d = ((t * .45 + (x2 + y2) * .0007) % 1) * L; let px = ax, py = y1; for (const [sx, sy] of [[m, y1], [m, y2], [bx, y2]]) { const l = Math.hypot(sx - px, sy - py); if (d <= l) { px += (sx - px) * d / (l || 1); py += (sy - py) * d / (l || 1); break; } d -= l; px = sx; py = sy; }
    const gl = g.createRadialGradient(px, py, 0, px, py, 10 * zoom + 3); gl.addColorStop(0, 'rgba(255,250,220,1)'); gl.addColorStop(.4, 'rgba(255,190,90,.7)'); gl.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = gl; g.beginPath(); g.arc(px, py, 10 * zoom + 3, 0, 7); g.fill(); } }
// ---- カード: 石の板・金属の縁・彫った名前・くぼんだ紋の台座 ----
export function card(g: CanvasRenderingContext2D, x: number, y: number, zoom: number, o: { col: string; own: boolean; avail: boolean; sel: boolean; hov: boolean; name: string; cost: number; t: number; big?: boolean; gold?: boolean; blocked?: boolean }) {
  const s = CARD * zoom * (o.big ? 1.15 : 1), h = s / 2; const wv = CW * zoom * (o.big ? 1.1 : 1), hw = wv / 2; const x0 = x - hw, y0 = y - h; const b = Math.max(1.5, 4 * zoom);
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x0 + b * 1.2, y0 + b * 1.6, wv, s);
  if (o.own) { const gl = g.createRadialGradient(x, y, 0, x, y, wv); gl.addColorStop(0, hexA(o.col, .3)); gl.addColorStop(1, hexA(o.col, 0)); g.fillStyle = gl; g.fillRect(x - wv, y - s, wv * 2, s * 2); }
  const metal = g.createLinearGradient(x0, y0, x0 + wv, y0 + s); const gold = o.gold; metal.addColorStop(0, gold ? '#fff0b8' : '#c8a878'); metal.addColorStop(.45, gold ? '#c8902e' : '#7a6040'); metal.addColorStop(1, gold ? '#6a4410' : '#3a2c1e'); g.fillStyle = metal; g.fillRect(x0, y0, wv, s);
  const ix = x0 + b, iy = y0 + b, iw = wv - b * 2, ih = s - b * 2; const zs = Math.max(.4, zoom); g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip(); const pat = g.createPattern(stoneTex(), 'repeat')!; g.translate(ix, iy); g.scale(zs, zs); g.fillStyle = pat; g.fillRect(0, 0, iw / zs, ih / zs); g.restore();
  if (!o.own) { g.fillStyle = o.avail ? 'rgba(10,8,20,.25)' : 'rgba(6,5,12,.55)'; g.fillRect(ix, iy, iw, ih); } else { const ig = g.createLinearGradient(0, iy, 0, iy + ih); ig.addColorStop(0, hexA(o.col, .28)); ig.addColorStop(1, hexA(o.col, .08)); g.fillStyle = ig; g.fillRect(ix, iy, iw, ih); }
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = Math.max(1, 2 * zoom); g.beginPath(); g.moveTo(ix, iy + ih); g.lineTo(ix, iy); g.lineTo(ix + iw, iy); g.stroke();
  g.strokeStyle = 'rgba(255,235,200,.16)'; g.beginPath(); g.moveTo(ix + iw, iy); g.lineTo(ix + iw, iy + ih); g.lineTo(ix, iy + ih); g.stroke();
  const ph = s * .22; const pg = g.createLinearGradient(0, iy, 0, iy + ph); pg.addColorStop(0, o.own ? '#3a2c18' : '#24202a'); pg.addColorStop(1, o.own ? '#1e160c' : '#141218'); g.fillStyle = pg; g.fillRect(ix, iy, iw, ph); g.fillStyle = gold ? 'rgba(242,198,106,.6)' : 'rgba(200,168,120,.35)'; g.fillRect(ix, iy + ph - 1, iw, 1);
  const mr = s * .25, my = y + s * .1; const md = g.createRadialGradient(x - mr * .3, my - mr * .3, mr * .1, x, my, mr); md.addColorStop(0, o.own ? hexA(o.col, .55) : 'rgba(30,28,40,.95)'); md.addColorStop(1, o.own ? hexA(o.col, .15) : 'rgba(8,8,14,.95)'); g.fillStyle = md; g.beginPath(); g.arc(x, my, mr, 0, 7); g.fill(); g.lineWidth = Math.max(1, 1.6 * zoom); g.strokeStyle = 'rgba(0,0,0,.7)'; g.beginPath(); g.arc(x, my, mr, Math.PI * .75, Math.PI * 1.75); g.stroke(); g.strokeStyle = 'rgba(255,230,190,.22)'; g.beginPath(); g.arc(x, my, mr, -Math.PI * .25, Math.PI * .75); g.stroke();
  if (o.avail && !o.own) { g.globalAlpha = .45 + .4 * Math.sin(o.t * 4); g.strokeStyle = o.col; g.lineWidth = Math.max(1.5, 2.5 * zoom); g.shadowColor = o.col; g.shadowBlur = 10; g.strokeRect(x0 + .5, y0 + .5, wv - 1, s - 1); g.shadowBlur = 0; g.globalAlpha = 1; }
  if (o.sel || o.hov) { g.strokeStyle = '#ffe6a0'; g.lineWidth = 1.5; const p = 4 + Math.sin(o.t * 6) * 1.5; g.strokeRect(x0 - p, y0 - p, wv + p * 2, s + p * 2); }
  if (!o.own && !o.avail) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x0, y0, wv, s); }
  if (zoom > .26) { const fs = Math.max(8, s * .15); g.font = `700 ${fs}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; let nm = o.name; while (nm.length > 1 && g.measureText(nm).width > iw - 6) nm = nm.slice(0, -1); if (nm !== o.name) nm = nm.slice(0, -1) + '…';
    g.fillStyle = 'rgba(0,0,0,.8)'; g.fillText(nm, ix + 4, iy + ph / 2 + 1); g.fillStyle = o.own ? '#ffe9b8' : o.avail ? '#e8e0d0' : '#8a8478'; g.fillText(nm, ix + 3, iy + ph / 2);
    if (!o.own && o.cost > 0) { g.font = `700 ${fs}px "Hiragino Sans",sans-serif`; g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillStyle = 'rgba(0,0,0,.8)'; const tx = o.blocked ? '×' : o.cost + 'SP'; g.fillText(tx, ix + iw - 2, iy + ih - 1); g.fillStyle = o.blocked ? '#ff8a8a' : '#ffd88a'; g.fillText(tx, ix + iw - 3, iy + ih - 2); } }
  return s;
}
