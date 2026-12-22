import { TREE, BRANCHES, TNode } from '../game/data';
import { Save } from '../game/save';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';
// 強化ツリー: 星図のような回路。ドラッグで移動、ホイール/ピンチで拡大、選んで解放。
export function openTree(onChange: () => void, onClose: () => void) {
  const el = document.createElement('div'); el.className = 'tree';
  el.innerHTML = `<canvas></canvas><div class="top"><b>星脈の回路</b><span class="spv"><span class="v"></span><small>強化ポイント</small></span></div><button class="x close">✕</button>
  <div class="side panel"></div><div class="legend"><span><i style="background:#fff"></i>解放済み</span><span><i style="border:1px solid #9ab"></i>解放できる</span><span><i style="background:#333"></i>まだ届かない</span><span>ドラッグで移動・ホイールで拡大</span></div>`;
  document.getElementById('ui')!.appendChild(el);
  const cv = el.querySelector('canvas') as HTMLCanvasElement, g = cv.getContext('2d')!, side = el.querySelector('.side') as HTMLElement, spv = el.querySelector('.spv .v') as HTMLElement;
  let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio); const resize = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; }; resize(); addEventListener('resize', resize);
  let zoom = Platform.mobile ? .55 : .8, ox = Platform.mobile ? -60 : -140, oy = 0, sel: TNode | null = null, hov: TNode | null = null, t = 0, alive = true; let spShow = Save.d.sp;
  const stars = Array.from({ length: 260 }, () => ({ x: (Math.random() - .5) * 2600, y: (Math.random() - .5) * 2000, r: Math.random() * 1.4 + .2, p: Math.random() * 6 }));
  const owned = (n: TNode) => Save.d.nodes.includes(n.id); const avail = (n: TNode) => !owned(n) && n.req.every(r => Save.d.nodes.includes(r));
  const anims: { k: 'flow' | 'burst'; t: number; a?: TNode; b: TNode; col: string }[] = []; const parts: { x: number; y: number; vx: number; vy: number; l: number; c: string }[] = [];
  const S = (x: number, y: number) => [W / 2 + (x + ox) * zoom, H / 2 + (y + oy) * zoom];
  const R = (n: TNode) => n.tier === 'key' ? (n.id === 'core' ? 44 : 30) : n.tier === 'major' ? 22 : 15;
  const colOf = (n: TNode) => n.br < 0 ? '#ffffff' : BRANCHES[n.br].col;
  function hex(x: number, y: number, r: number, rot = 0) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3 + Math.PI / 6; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }
  function star(x: number, y: number, r: number, rot: number) { g.beginPath(); for (let i = 0; i < 8; i++) { const a = rot + i * Math.PI / 4, rr = i % 2 ? r * .55 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); }
  function showSide(n: TNode | null) { if (!n) { side.innerHTML = `<h3 style="color:var(--dim)">ノードを選ぶ</h3><p>光る線をたどって、塔の核から力を広げていきます。</p>`; return; } const b = n.br < 0 ? { name: '核', sub: '始まり', col: '#fff' } : BRANCHES[n.br];
    const st = owned(n) ? '<span style="color:#9fffc8">解放済み</span>' : avail(n) ? '' : '<span style="color:var(--dim)">前のノードを先に解放</span>';
    side.innerHTML = `<h3 style="color:${b.col}">${n.name}</h3><div class="br" style="color:${b.col}">${b.name} ・ ${b.sub}</div><span class="tier" style="color:${b.col}">${{ minor: '小さな力', major: '大きな力', key: '要の力' }[n.tier]}</span><p>${n.desc}</p>
      <div class="cost"><span>必要ポイント <b>${n.cost}</b></span>${st}</div>${avail(n) ? `<button class="btn gold" style="width:100%;margin-top:12px" ${Save.d.sp < n.cost ? 'disabled style="width:100%;margin-top:12px;filter:grayscale(1)"' : ''}>${Save.d.sp < n.cost ? 'ポイントが足りない' : '解放する'}</button>` : ''}`;
    const btn = side.querySelector('button'); if (btn && Save.d.sp >= n.cost) btn.onclick = () => unlock(n); }
  function unlock(n: TNode) { if (!avail(n) || Save.d.sp < n.cost) return; Save.d.sp -= n.cost; Save.d.nodes.push(n.id); Save.write(); const p = TREE.find(x => x.id === n.req[0])!; anims.push({ k: 'flow', t: 0, a: p, b: n, col: colOf(n) }); Sfx.play('charge'); setTimeout(() => { anims.push({ k: 'burst', t: 0, b: n, col: colOf(n) }); Sfx.play('unlock'); const [x, y] = [n.x, n.y]; for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 260; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: .6 + Math.random() * .6, c: colOf(n) }); } onChange(); }, 380); showSide(n); }
  showSide(null);
  // 操作
  const ptrs = new Map<number, { x: number; y: number }>(); let moved = 0, pinch0 = 0, zoom0 = 1;
  cv.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; cv.setPointerCapture(e.pointerId); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; } });
  cv.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) { hov = pick(e.clientX, e.clientY); return; } if (ptrs.size === 2) { p.x = e.clientX; p.y = e.clientY; const [a, b] = [...ptrs.values()]; zoom = Math.max(.35, Math.min(2, zoom0 * Math.hypot(a.x - b.x, a.y - b.y) / pinch0)); moved = 99; return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); ox += dx / zoom; oy += dy / zoom; p.x = e.clientX; p.y = e.clientY; });
  cv.addEventListener('pointerup', e => { ptrs.delete(e.pointerId); if (moved < 8) { const n = pick(e.clientX, e.clientY); if (n) { if (sel === n && !Platform.mobile && avail(n)) unlock(n); sel = n; Sfx.play('ui'); showSide(n); } } });
  cv.addEventListener('wheel', e => { e.preventDefault(); const z0 = zoom; zoom = Math.max(.35, Math.min(2, zoom * Math.exp(-e.deltaY * .0012))); const mx = e.clientX - W / 2, my = e.clientY - H / 2; ox += mx / zoom - mx / z0; oy += my / zoom - my / z0; }, { passive: false });
  function pick(x: number, y: number) { for (const n of TREE) { const [sx, sy] = S(n.x, n.y); if (Math.hypot(sx - x, sy - y) < R(n) * zoom + 6) return n; } return null; }
  const close = () => { if (!alive) return; alive = false; removeEventListener('keydown', key); removeEventListener('resize', resize); el.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.97)' }], { duration: 220 }).onfinish = () => { el.remove(); onClose(); }; };
  const key = (e: KeyboardEvent) => { if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); close(); } if (e.code === 'Enter' && sel) unlock(sel); }; addEventListener('keydown', key);
  (el.querySelector('.close') as HTMLElement).onclick = close;
  let last = performance.now();
  function frame(now: number) { if (!alive) return; const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; spShow += (Save.d.sp - spShow) * Math.min(1, dt * 8); spv.textContent = String(Math.round(spShow));
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const bg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75); bg.addColorStop(0, '#120f2e'); bg.addColorStop(1, '#030209'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const s of stars) { const [x, y] = S(s.x * .6, s.y * .6); g.globalAlpha = .35 + .35 * Math.sin(t * 1.5 + s.p); g.fillStyle = '#cfd8ff'; g.fillRect(x, y, s.r, s.r); } g.globalAlpha = 1;
    // 回る魔法陣
    const [cx, cy] = S(0, 0); g.save(); g.translate(cx, cy); g.strokeStyle = 'rgba(140,160,255,.12)'; g.lineWidth = 1; for (const r of [100, 260, 420, 580, 740]) { g.beginPath(); g.arc(0, 0, r * zoom, 0, 7); g.stroke(); }
    g.rotate(t * .03); for (let i = 0; i < 72; i++) { g.rotate(Math.PI / 36); g.fillStyle = i % 6 ? 'rgba(140,160,255,.18)' : 'rgba(242,198,106,.4)'; g.fillRect(740 * zoom, -1, (i % 6 ? 6 : 14) * zoom, 2); } g.restore();
    // 枝の名前
    BRANCHES.forEach((b, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2; const [x, y] = S(Math.cos(a) * 820, Math.sin(a) * 820); g.font = `700 ${46 * zoom}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = b.col; g.shadowColor = b.col; g.shadowBlur = 18; g.globalAlpha = .85; g.fillText(b.name, x, y); g.shadowBlur = 0; g.font = `500 ${12 * zoom}px sans-serif`; g.fillStyle = '#9aa0c8'; g.fillText(b.sub, x, y + 34 * zoom); g.globalAlpha = 1; });
    // つながり
    for (const n of TREE) for (const r of n.req) { const p = TREE.find(x => x.id === r)!; const [x1, y1] = S(p.x, p.y), [x2, y2] = S(n.x, n.y); const o = owned(n), a = avail(n); const c = colOf(n);
      g.lineWidth = (o ? 3.2 : 2) * zoom; g.strokeStyle = o ? c : a ? c + '88' : 'rgba(90,96,130,.35)'; if (o) { g.shadowColor = c; g.shadowBlur = 14; } const mx = (x1 + x2) / 2 + (y2 - y1) * .12, my = (y1 + y2) / 2 - (x2 - x1) * .12; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx, my, x2, y2); g.stroke(); g.shadowBlur = 0;
      if (o) { g.setLineDash([6 * zoom, 18 * zoom]); g.lineDashOffset = -t * 40 * zoom; g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.4 * zoom; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2 + (y2 - y1) * .12, (y1 + y2) / 2 - (x2 - x1) * .12, x2, y2); g.stroke(); g.setLineDash([]); } }
    // ノード
    for (const n of TREE) { const [x, y] = S(n.x, n.y); const r = R(n) * zoom, c = colOf(n), o = owned(n), a = avail(n), isSel = sel === n, isHov = hov === n;
      if (o) { const gl = g.createRadialGradient(x, y, 0, x, y, r * 2.4); gl.addColorStop(0, c + 'aa'); gl.addColorStop(1, c + '00'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, r * 2.4, 0, 7); g.fill(); }
      if (n.tier === 'key') star(x, y, r, t * (o ? .6 : .15)); else hex(x, y, r);
      g.fillStyle = o ? c : a ? 'rgba(20,18,44,.95)' : 'rgba(14,13,28,.95)'; g.fill(); g.lineWidth = (isSel ? 3 : 1.6) * zoom * 1.2; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(110,116,150,.5)';
      if (a && !o) { g.globalAlpha = .6 + .4 * Math.sin(t * 4); } g.stroke(); g.globalAlpha = 1;
      if (n.tier === 'major') { hex(x, y, r * .55, Math.PI / 6); g.strokeStyle = o ? 'rgba(255,255,255,.8)' : c + '66'; g.lineWidth = 1.2 * zoom; g.stroke(); }
      if (n.id === 'core') { g.save(); g.translate(x, y); g.rotate(-t * .4); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.5 * zoom; for (let i = 0; i < 3; i++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.arc(0, 0, r * 1.35, 0, 1.4); g.stroke(); } g.restore(); g.fillStyle = '#1a1440'; g.font = `700 ${22 * zoom}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('塔', x, y + 1); }
      if (isSel || isHov) { g.strokeStyle = c; g.lineWidth = 1.5 * zoom; g.beginPath(); g.arc(x, y, r * 1.6 + Math.sin(t * 6) * 2, 0, 7); g.stroke(); }
      if (zoom > .55 && n.id !== 'core') { g.font = `${n.tier === 'minor' ? 500 : 700} ${(n.tier === 'minor' ? 11 : 13) * Math.max(.8, zoom)}px "Hiragino Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'top'; const tw = g.measureText(n.name).width, fsz = (n.tier === 'minor' ? 11 : 13) * Math.max(.8, zoom); g.fillStyle = 'rgba(6,5,16,.7)'; g.fillRect(x - tw / 2 - 5, y + r + 4 * zoom, tw + 10, fsz + 5); g.fillStyle = o ? '#fff' : a ? '#c8cbe8' : '#5a5f80'; g.fillText(n.name, x, y + r + 6 * zoom); } }
    // 解放の演出
    for (let i = anims.length - 1; i >= 0; i--) { const A = anims[i]; A.t += dt; if (A.k === 'flow' && A.a) { const p = Math.min(1, A.t / .38); const [x1, y1] = S(A.a.x, A.a.y), [x2, y2] = S(A.b.x, A.b.y); const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p; const gl = g.createRadialGradient(x, y, 0, x, y, 26 * zoom); gl.addColorStop(0, '#fff'); gl.addColorStop(.3, A.col); gl.addColorStop(1, A.col + '00'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, 26 * zoom, 0, 7); g.fill(); if (p >= 1) anims.splice(i, 1); }
      else { const p = A.t / .9; const [x, y] = S(A.b.x, A.b.y); for (const k of [0, .15, .3]) { const q = Math.max(0, p - k); if (q <= 0 || q > 1) continue; g.strokeStyle = A.col; g.globalAlpha = 1 - q; g.lineWidth = 4 * (1 - q) * zoom + 1; g.beginPath(); g.arc(x, y, (20 + q * 160) * zoom, 0, 7); g.stroke(); } g.globalAlpha = Math.max(0, 1 - p * 3); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 50 * zoom * (1 - p), 0, 7); g.fill(); g.globalAlpha = 1; if (p >= 1) anims.splice(i, 1); } }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= dt; if (p.l <= 0) { parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; const [x, y] = S(p.x, p.y); g.globalAlpha = Math.min(1, p.l * 2); g.fillStyle = p.c; g.fillRect(x - 1.5, y - 1.5, 3, 3); } g.globalAlpha = 1;
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
  return close;
}
