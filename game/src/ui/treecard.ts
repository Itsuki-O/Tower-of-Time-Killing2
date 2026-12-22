// 研究ツリー風の描画: 四角いカード(上に名前・中に紋・右下に必要SP)と、直角に折れる線。
const hexA = (c: string, a: number) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
export const CARD = 70, CW = 104;
// 親の右端 → 列のあいだで縦に折れる → 子の左端
export function link(g: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, zoom: number, st: 'own' | 'avail' | 'lock', col: string, t: number, colw: number) {
  const h = CW / 2 * zoom; const ax = x1 + h, bx = x2 - h; const mx = x2 - (colw - CW) / 2 * zoom - h;
  g.beginPath(); g.moveTo(ax, y1); if (Math.abs(y1 - y2) < 1) g.lineTo(bx, y2); else { const m = Math.max(ax + 4, Math.min(bx - 4, mx)); g.lineTo(m, y1); g.lineTo(m, y2); g.lineTo(bx, y2); }
  g.lineWidth = (st === 'own' ? 3 : 1.6) * Math.max(.6, zoom); g.strokeStyle = st === 'own' ? col : st === 'avail' ? hexA(col, .7) : 'rgba(90,100,140,.45)'; g.lineJoin = 'miter';
  if (st === 'own') { g.shadowColor = col; g.shadowBlur = 8; } g.setLineDash(st === 'avail' ? [6 * zoom, 5 * zoom] : []); g.lineDashOffset = -t * 30; g.stroke(); g.shadowBlur = 0; g.setLineDash([]);
  if (st === 'own') { const L = Math.abs(bx - ax) + Math.abs(y2 - y1); const k = (t * .5 + (x2 + y2) * .0007) % 1; let d = k * L; let px = ax, py = y1; const m = Math.abs(y1 - y2) < 1 ? bx : Math.max(ax + 4, Math.min(bx - 4, mx)); const seg = [[m, y1], [m, y2], [bx, y2]]; for (const [sx, sy] of seg) { const l = Math.hypot(sx - px, sy - py); if (d <= l) { px += (sx - px) * d / (l || 1); py += (sy - py) * d / (l || 1); break; } d -= l; px = sx; py = sy; }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, 2 + zoom * 2, 0, 7); g.fill(); }
}
// カード本体(中の紋は呼び出し側が描く)
export function card(g: CanvasRenderingContext2D, x: number, y: number, zoom: number, o: { col: string; own: boolean; avail: boolean; sel: boolean; hov: boolean; name: string; cost: number; t: number; big?: boolean; gold?: boolean; blocked?: boolean }) {
  const s = CARD * zoom * (o.big ? 1.15 : 1), h = s / 2; const wv = CW * zoom * (o.big ? 1.1 : 1), hw = wv / 2; const x0 = x - hw, y0 = y - h;
  if (o.own) { const gl = g.createRadialGradient(x, y, 0, x, y, s); gl.addColorStop(0, hexA(o.col, .35)); gl.addColorStop(1, hexA(o.col, 0)); g.fillStyle = gl; g.fillRect(x - wv, y - s, wv * 2, s * 2); }
  const bg = g.createLinearGradient(0, y0, 0, y0 + s); bg.addColorStop(0, o.own ? hexA(o.col, .42) : 'rgba(18,20,44,.96)'); bg.addColorStop(1, o.own ? hexA(o.col, .18) : 'rgba(8,9,24,.96)'); g.fillStyle = bg; g.fillRect(x0, y0, wv, s);
  // 上の名前の帯
  g.fillStyle = o.own ? hexA(o.col, .55) : 'rgba(40,44,80,.85)'; g.fillRect(x0, y0, wv, s * .22);
  g.globalAlpha = o.own || o.avail ? 1 : .5; g.lineWidth = (o.sel ? 2.6 : o.own ? 2 : 1.3) * Math.max(.7, zoom); g.strokeStyle = o.gold ? '#f2c66a' : o.own ? '#ffffff' : o.avail ? o.col : 'rgba(120,130,170,.6)'; if (o.avail && !o.own) g.globalAlpha = .65 + .35 * Math.sin(o.t * 4); g.strokeRect(x0 + .5, y0 + .5, wv - 1, s - 1); g.globalAlpha = 1;
  if (o.sel || o.hov) { g.strokeStyle = o.col; g.lineWidth = 1.5; const p = 4 + Math.sin(o.t * 6) * 1.5; g.strokeRect(x0 - p, y0 - p, wv + p * 2, s + p * 2); }
  if (zoom > .26) { const fs = Math.max(8, s * .16); g.font = `600 ${fs}px "Hiragino Sans","Noto Sans JP",sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = o.own ? '#fff' : o.avail ? '#dfe6ff' : '#8a94b8'; let nm = o.name; while (nm.length > 1 && g.measureText(nm).width > wv - 6) nm = nm.slice(0, -1); if (nm !== o.name) nm = nm.slice(0, -1) + '…'; g.fillText(nm, x0 + 4, y0 + s * .11);
    if (!o.own && o.cost > 0) { g.font = `700 ${fs}px "Hiragino Sans",sans-serif`; g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillStyle = o.blocked ? '#ff8a8a' : '#ffe6a0'; g.fillText(o.blocked ? '×' : String(o.cost) + 'SP', x0 + wv - 4, y0 + s - 2); } }
  return s;
}
