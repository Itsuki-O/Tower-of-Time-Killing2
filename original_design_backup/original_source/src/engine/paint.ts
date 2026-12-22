import * as THREE from 'three';
import { Sheet } from './assets';
// その場で描く小物(訓練人形・ペット)
function mk(cw: number, ch: number, d: number, n: number, ground: number, key: string, cell: (g: CanvasRenderingContext2D, i: number) => void, anims: Record<string, [number, number][]>): Sheet {
  const c = document.createElement('canvas'); c.width = cw * d * n; c.height = ch * d; const g = c.getContext('2d')!;
  for (let i = 0; i < n; i++) { g.save(); g.translate(i * cw * d, 0); g.scale(d, d); cell(g, i); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  return { key, tex: t, img: c as any, cw, ch, ground, cols: n, rows: 1, d, anims };
}
const lg = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, st: [number, string][]) => { const L = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => L.addColorStop(o, c)); return L; };
export function dummySheet() { return mk(40, 50, 3, 2, 47, 'dummy', (g, i) => { const cx = 20, GR = 47; g.save(); if (i) { g.translate(cx, GR - 5); g.rotate(-.15); g.translate(-cx, -(GR - 5)); }
  g.fillStyle = lg(g, cx - 1.6, 0, cx + 1.6, 0, [[0, '#3e2714'], [.4, '#9a6838'], [1, '#3a2210']]); g.fillRect(cx - 1.6, 14, 3.2, GR - 19);
  g.fillStyle = lg(g, 0, 18.5, 0, 21.5, [[0, '#a87444'], [1, '#4a2e16']]); g.fillRect(cx - 14, 18.5, 28, 3);
  g.fillStyle = lg(g, cx - 8, 0, cx + 8, 0, [[0, '#6e5a34'], [.35, '#c9ae6e'], [1, '#5a4626']]); g.beginPath(); g.moveTo(cx - 6.5, 17); g.quadraticCurveTo(cx - 9, 26, cx - 6.5, 36); g.lineTo(cx + 6.5, 36); g.quadraticCurveTo(cx + 9, 26, cx + 6.5, 17); g.fill();
  [[5.2, '#f2ead8'], [4.1, '#b8282a'], [3, '#f2ead8'], [1.9, '#b8282a'], [.8, '#f8d860']].forEach(([r, c]) => { g.fillStyle = c as string; g.beginPath(); g.arc(cx, 27.5, r as number, 0, 7); g.fill(); });
  g.fillStyle = lg(g, cx - 5, 0, cx + 5, 0, [[0, '#6a5630'], [.4, '#d2b878'], [1, '#5e4a28']]); g.beginPath(); g.ellipse(cx, 11, 5.2, 5.6, 0, 0, 7); g.fill();
  g.strokeStyle = '#2e1e10'; g.lineWidth = .6; for (const s of [-2.2, 2.2]) { g.beginPath(); g.moveTo(cx + s - .9, 9.1); g.lineTo(cx + s + .9, 10.9); g.moveTo(cx + s + .9, 9.1); g.lineTo(cx + s - .9, 10.9); g.stroke(); }
  g.restore(); g.fillStyle = '#5a3a22'; g.fillRect(cx - 7, GR - 5, 14, 5); }, { idle: [[0, 1000]], walk: [[0, 1000]], wind: [[0, 1000]], atk: [[0, 1000]], rec: [[0, 1000]], stun: [[1, 120], [0, 200]] }); }
// ペット: まるい体に耳としっぽ、きらきらの目
export function petSheet(id: string, col: string) {
  const ear: Record<string, number> = { pyon: 1, hinoko: 2, kiraboshi: 3, mofu: 4, kame: 5, hotaru: 6, kumo: 7, yuki: 8, nemu: 9, gaogao: 10, piyo: 11, kogane: 12 };
  const k = ear[id] || 1;
  return mk(32, 34, 3, 4, 31, 'pet_' + id, (g, i) => { const cx = 16, b = i % 2 ? 1 : 0, cy = 20 - b;
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(cx, 31, 8, 2, 0, 0, 7); g.fill();
    const body = g.createRadialGradient(cx - 3, cy - 4, 1, cx, cy, 11); body.addColorStop(0, '#ffffff'); body.addColorStop(.35, col); body.addColorStop(1, '#00000055');
    // 耳など
    g.fillStyle = col; if (k === 1) { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 4, cy - 12, 2.4, 6, s * .2, 0, 7); g.fill(); } } else if (k === 2 || k === 10) { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 3, cy - 8); g.lineTo(cx + s * 7, cy - 14); g.lineTo(cx + s * 8, cy - 6); g.fill(); } } else if (k === 9) { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 3, cy - 8); g.lineTo(cx + s * 7, cy - 13); g.lineTo(cx + s * 8.5, cy - 5); g.fill(); } } else if (k === 3) { g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 5 : 11; g.lineTo(cx + Math.cos(a) * r, cy - 6 + Math.sin(a) * r); } g.fill(); } else if (k === 6 || k === 12) { g.strokeStyle = col; g.lineWidth = .8; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 2, cy - 8); g.quadraticCurveTo(cx + s * 4, cy - 14, cx + s * 6, cy - 13); g.stroke(); } }
    g.fillStyle = body; g.beginPath(); g.ellipse(cx, cy, 10, 9.5 - b * .4, 0, 0, 7); g.fill();
    if (k === 4) { g.fillStyle = '#ffffff'; for (let j = 0; j < 9; j++) { const a = j / 9 * 6.28; g.beginPath(); g.arc(cx + Math.cos(a) * 8, cy + Math.sin(a) * 7.5, 3.2, 0, 7); g.fill(); } }
    if (k === 5) { g.fillStyle = '#3a8a4a'; g.beginPath(); g.ellipse(cx, cy - 2, 9, 6, 0, Math.PI, 0); g.fill(); }
    // 顔
    const blink = i === 3; g.fillStyle = '#2a1a30'; for (const s of [-1, 1]) { if (blink) { g.fillRect(cx + s * 3.6 - 1.4, cy - .2, 2.8, .7); } else { g.beginPath(); g.ellipse(cx + s * 3.6, cy, 1.5, 2, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + s * 3.6 - .5, cy - .8, .6, 0, 7); g.fill(); g.fillStyle = '#2a1a30'; } }
    g.fillStyle = 'rgba(255,120,150,.55)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 6.4, cy + 2.4, 1.8, 1.1, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#2a1a30'; g.lineWidth = .6; g.beginPath(); g.arc(cx, cy + 2.2, 1.2, .2, Math.PI - .2); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(cx - 4, cy - 5, 2.6, 1.4, -.5, 0, 7); g.fill(); }, { idle: [[0, 300], [1, 300], [0, 300], [3, 140]], walk: [[0, 120], [1, 120], [2, 120], [1, 120]] });
}
