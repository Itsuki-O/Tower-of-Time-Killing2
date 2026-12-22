import { TREE, BRANCHES, TNode, TMAP, LANES } from '../game/startree';
import { card, link, CARD, CW, drawBack } from './treecard';
import { ensureStone } from './pick';
import { COLW } from '../game/treelayout';
import { Build } from '../game/build';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';
// 共通の強化ツリー「星脈の回路」: 星図のような回路。ドラッグで移動、ホイール/ピンチで拡大、選んで解放。
// 共通SPは塔の中で戦うと貯まり、挑戦ごとに0から(総上限=この星図すべての合計)。
export function openTree(onChange: () => void, onClose: () => void) {
  (window as any).TUT?.ev('perks'); ensureStone(); const el = document.createElement('div'); el.className = 'tree';
  el.innerHTML = `<canvas></canvas><div class="top"><b>星脈の回路</b><span class="spv"><span class="v"></span><small>共通SP</small></span><span class="lvv"></span><button class="btn sm wtb">武器のツリーへ</button><button class="btn sm sum">効果の合計</button><button class="btn sm rs">覚え直す</button></div><button class="x close">✕</button>
  <div class="side panel"></div><div class="legend"><span><i style="background:#fff"></i>解放済み</span><span><i style="border:1px solid #9ab"></i>解放できる</span><span><i style="background:#333"></i>まだ届かない</span><span>ドラッグで移動・ホイールで拡大</span></div>`;
  document.getElementById('ui')!.appendChild(el);
  const cv = el.querySelector('canvas') as HTMLCanvasElement, g = cv.getContext('2d')!, side = el.querySelector('.side') as HTMLElement, spv = el.querySelector('.spv .v') as HTMLElement, lvv = el.querySelector('.lvv') as HTMLElement;
  let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio); const resize = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; }; resize(); addEventListener('resize', resize);
  let zoom = Platform.mobile ? .42 : .56, ox = 0, oy = 0, sel: TNode | null = null, hov: TNode | null = null, t = 0, alive = true; let spShow = Build.cfree(); { const c0 = TMAP.get('core')!; ox = (70 - W / 2) / zoom - c0.x; oy = ((Platform.mobile ? 70 : 110) - H / 2) / zoom - LANES[0].y0 + 40; }
  const stars = Array.from({ length: 260 }, () => ({ x: (Math.random() - .5) * 2600, y: (Math.random() - .5) * 2000, r: Math.random() * 1.4 + .2, p: Math.random() * 6 }));
  const owned = (n: TNode) => Build.cowned(n.id); const avail = (n: TNode) => Build.cavail(n);
  const anims: { k: 'flow' | 'burst'; t: number; a?: TNode; b: TNode; col: string }[] = []; const parts: { x: number; y: number; vx: number; vy: number; l: number; c: string }[] = [];
  const S = (x: number, y: number) => [W / 2 + (x + ox) * zoom, H / 2 + (y + oy) * zoom];
  const R = (n: TNode) => n.tier === 'key' ? (n.id === 'core' ? 46 : 26) : n.tier === 'major' ? 18 : 13;
  const colOf = (n: TNode) => n.br < 0 ? '#ffffff' : n.kind === 'hyb' ? '#ffe6a0' : BRANCHES[n.br].col;
  function hex(x: number, y: number, r: number, rot = 0) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3 + Math.PI / 6; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }
  function star(x: number, y: number, r: number, rot: number) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2 - Math.PI / 2, b = a + Math.PI / 4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.quadraticCurveTo(x + Math.cos(b) * r * .18, y + Math.sin(b) * r * .18, x + Math.cos(a + Math.PI / 2) * r, y + Math.sin(a + Math.PI / 2) * r); } g.closePath(); }
  // 星雲の背景(一度だけ描く)
  const neb = document.createElement('canvas'); neb.width = 1400; neb.height = 1000; { const q = neb.getContext('2d')!; q.fillStyle = '#040818'; q.fillRect(0, 0, 1400, 1000); for (let i = 0; i < 70; i++) { const x = Math.random() * 1400, y = Math.random() * 1000, r = 80 + Math.random() * 260; const gr = q.createRadialGradient(x, y, 0, x, y, r); const c = ['40,70,150', '30,50,120', '70,60,150', '20,90,140'][i % 4]; gr.addColorStop(0, `rgba(${c},${.05 + Math.random() * .08})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(x - r, y - r, r * 2, r * 2); } for (let i = 0; i < 1600; i++) { q.globalAlpha = Math.random() * .7; q.fillStyle = Math.random() < .15 ? '#ffe8c0' : '#cfe0ff'; const s = Math.random() < .03 ? 2 : 1; q.fillRect(Math.random() * 1400, Math.random() * 1000, s, s); } q.globalAlpha = 1; }
  function rune(x: number, y: number, r: number, c: string, k: number) { g.strokeStyle = c; g.lineWidth = Math.max(.8, r * .09); g.beginPath(); if (k % 3 === 0) { g.moveTo(x, y - r * .45); g.lineTo(x + r * .35, y); g.lineTo(x, y + r * .45); g.lineTo(x - r * .35, y); g.closePath(); } else if (k % 3 === 1) { g.arc(x, y, r * .3, 0, 7); g.moveTo(x - r * .45, y); g.lineTo(x + r * .45, y); } else { g.moveTo(x - r * .35, y + r * .3); g.lineTo(x, y - r * .4); g.lineTo(x + r * .35, y + r * .3); } g.stroke(); }
  const effTxt = (e: Record<string, number>) => Object.keys(e).length;
  function summary() { const S = Build.stats('__none__'); const f = (v: number) => Math.round(v * 100); const tags = Build.cnodes().map(id => TMAP.get(id)).filter(n => n && n.tag).map(n => n!.name);
    side.innerHTML = `<h3 style="color:#ffe6a0">効果の合計</h3><div class="br">覚えた星 ${Build.cnodes().length - 1} / ${TREE.length - 1}</div><div class="sumg">
      <span>体力 <b>${S.hp}</b></span><span>攻撃 <b>+${f(S.atk - 1)}%</b></span><span>会心率 <b>${f(S.crit)}%</b></span><span>会心ダメージ <b>×${S.critd.toFixed(2)}</b></span><span>受けるダメージ <b>-${f(S.def)}%</b></span><span>移動速度 <b>+${f(S.spd - 1)}%</b></span>
      <span>回避の回復 <b>${S.dodge < 1 ? '-' + f(1 - S.dodge) + '%' : '±0'}</b></span><span>回避の無敵 <b>+${f(S.iframe - 1)}%</b></span><span>回避後の攻撃 <b>+${f(S.after)}%</b></span><span>通常攻撃 <b>+${f(S.norm - 1)}%</b></span><span>溜め攻撃 <b>+${f(S.chg - 1)}%</b></span><span>3段目 <b>+${f(S.fin - 1)}%</b></span>
      <span>攻撃の速さ <b>+${f(S.aspd - 1)}%</b></span><span>範囲 <b>+${f(S.area - 1)}%</b></span><span>技の待ち <b>-${f(1 - S.cdr)}%</b></span><span>奥義ゲージ <b>+${f(S.gauge - 1)}%</b></span><span>お供の攻撃 <b>+${f(S.pet - 1)}%</b></span><span>経験 <b>+${f(S.sp - 1)}%</b></span>
      <span>部屋ごとの回復 <b>+${S.regen}</b></span><span>倒れずに耐える <b>${S.guts}回</b></span></div>${tags.length ? `<p>特別な力: ${tags.join('・')}</p>` : ''}<p class="dim">武器ツリーの効果は含みません。</p>`; }
  function showSide(n: TNode | null) { if (!n) { side.innerHTML = `<h3 style="color:var(--dim)">星を選ぶ</h3><p>左の「将」から、8つの道へ力を広げていきます。道の途中には上下の分かれ道(どちらか1つ)、道の終わりには要の星(2つから1つ)、となりの道とのあいだには合わせ星があります。共通SPは塔の中で敵を倒したり部屋を片付けたりすると貯まり、挑戦ごとに0からやり直しです(中断した挑戦はそのまま残ります)。1回の挑戦で貯まる量の上限は、この星図すべてを覚えられる量です。</p><p class="dim">近い星ほど安く、遠い星ほど強い。系統の頂点には要の力があります。</p>`; return; } const b = n.br < 0 ? { name: '将', sub: '始まり', col: '#fff', about: '' } : BRANCHES[n.br];
    const st = owned(n) ? '<span style="color:#9fffc8">解放済み</span>' : avail(n) ? '' : Build.cblocked(n) ? '<span style="color:#ff9a8a">もう片方を選んだため選べない</span>' : '<span style="color:var(--dim)">前の星を先に解放</span>'; const fr = Build.cfree();
    side.innerHTML = `<h3 style="color:${b.col}">${n.name}</h3><div class="br" style="color:${b.col}">${b.name} ・ ${b.sub}</div><span class="tier" style="color:${b.col}">${n.kind === 'fork' ? '分かれ道 ― どちらか1つ' : n.kind === 'key' ? '要の星 ― 2つから1つ' : n.kind === 'hyb' ? '合わせ星 ― となりの道と両方進めると' : n.tier === 'major' ? '大きな星' : '小さな星'}</span>${n.tag ? '<span class="tier sp">特別な力</span>' : ''}<p>${n.desc}</p>${b.about && n.tier !== 'minor' ? `<p class="dim">${b.about}</p>` : ''}
      <div class="cost"><span>必要SP <b>${n.cost}</b></span>${st}</div>${avail(n) ? `<button class="btn gold" style="width:100%;margin-top:12px" ${fr < n.cost ? 'disabled style="width:100%;margin-top:12px;filter:grayscale(1)"' : ''}>${fr < n.cost ? 'SPが足りない(敵を倒して貯めよう)' : '解放する'}</button>` : ''}`;
    const btn = side.querySelector('button'); if (btn && fr >= n.cost) btn.onclick = () => unlock(n); void effTxt; }
  function unlock(n: TNode) { if (!avail(n) || Build.cfree() < n.cost) { Sfx.play('denied'); return; } Build.learnC(n.id); const p = TMAP.get(n.req[0])!; anims.push({ k: 'flow', t: 0, a: p, b: n, col: colOf(n) }); Sfx.play('charge'); setTimeout(() => { anims.push({ k: 'burst', t: 0, b: n, col: colOf(n) }); Sfx.play('unlock'); const [x, y] = [n.x, n.y]; for (let i = 0; i < (n.tier === 'minor' ? 60 : 140); i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * (n.tier === 'minor' ? 260 : 480); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: .6 + Math.random() * .6, c: Math.random() < .3 ? '#ffffff' : colOf(n) }); } onChange(); showSide(n); }, 380); }
  (el.querySelector('.wtb') as HTMLElement).onclick = () => { Sfx.play('ui'); const G = (window as any).GAME; close(); setTimeout(() => G?.openBuildPanel(G.W.hero.w.id), 240); };
  (el.querySelector('.sum') as HTMLElement).onclick = () => { Sfx.play('ui'); sel = null; summary(); };
  (el.querySelector('.rs') as HTMLElement).onclick = () => { if (!confirm('覚えた星を全部忘れて、共通SPを戻す?')) return; Build.resetC(); Sfx.play('ok'); onChange(); showSide(null); };
  showSide(null);
  // 操作
  const ptrs = new Map<number, { x: number; y: number }>(); let moved = 0, pinch0 = 0, zoom0 = 1;
  cv.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; cv.setPointerCapture(e.pointerId); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; } });
  cv.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) { hov = pick(e.clientX, e.clientY); return; } if (ptrs.size === 2) { p.x = e.clientX; p.y = e.clientY; const [a, b] = [...ptrs.values()]; zoom = Math.max(.35, Math.min(2, zoom0 * Math.hypot(a.x - b.x, a.y - b.y) / pinch0)); moved = 99; return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); ox += dx / zoom; oy += dy / zoom; p.x = e.clientX; p.y = e.clientY; });
  cv.addEventListener('pointerup', e => { ptrs.delete(e.pointerId); if (moved < 8) { const n = pick(e.clientX, e.clientY); if (n) { if (sel === n && !Platform.mobile && avail(n)) unlock(n); sel = n; Sfx.play('ui'); showSide(n); } } });
  cv.addEventListener('wheel', e => { e.preventDefault(); const z0 = zoom; zoom = Math.max(.35, Math.min(2, zoom * Math.exp(-e.deltaY * .0012))); const mx = e.clientX - W / 2, my = e.clientY - H / 2; ox += mx / zoom - mx / z0; oy += my / zoom - my / z0; }, { passive: false });
  function pick(x: number, y: number) { for (const n of TREE) { const [sx, sy] = S(n.x, n.y); if (Math.abs(sx - x) < (n.id === 'core' ? 40 : CW * .55) * zoom + 4 && Math.abs(sy - y) < (n.id === 'core' ? 40 : CARD * .55) * zoom + 4) return n; } return null; }
  const close = () => { if (!alive) return; alive = false; removeEventListener('keydown', key); removeEventListener('resize', resize); el.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.97)' }], { duration: 220 }).onfinish = () => { el.remove(); onClose(); }; };
  const key = (e: KeyboardEvent) => { if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); close(); } if (e.code === 'Enter' && sel) unlock(sel); }; addEventListener('keydown', key);
  (el.querySelector('.close') as HTMLElement).onclick = close;
  let last = performance.now();
  function frame(now: number) { if (!alive) return; const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; spShow += (Build.cfree() - spShow) * Math.min(1, dt * 8); spv.textContent = String(Math.round(spShow)); lvv.textContent = `この挑戦の獲得 ${Build.cearn()} / 総上限 ${Build.cmax()}`;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); drawBack(g, W, H, ox, oy, zoom, t, '#ffc27a');
    // 道(かたまり)ごとの帯と、系統の字
    LANES.forEach((B) => { const f = TMAP.get(B.first)!; const b = BRANCHES[f.br]; if (!b) return; const [x0, ya] = S(f.x - 80, B.y0 - 52), [x1, yb] = S(1700, B.y1 + 52); g.fillStyle = b.col + '10'; g.fillRect(x0, ya, x1 - x0, yb - ya); g.fillStyle = b.col + '88'; g.fillRect(x0, ya, 3, yb - ya);
      const [lx, ly] = S(f.x - 72, B.y0 - 42); g.font = `700 ${Math.max(11, 22 * zoom)}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = b.col; g.fillText(b.name, lx + 8, ly); g.font = `500 ${Math.max(9, 12 * zoom)}px "Hiragino Sans",sans-serif`; g.fillStyle = '#c8d2ee'; g.fillText(b.sub, lx + 8 + 30 * zoom, ly); });
    // つながり(直角)
    for (const n of TREE) for (const r of n.req) { const p = TMAP.get(r)!; const [x1, y1] = S(p.x, p.y), [x2, y2] = S(n.x, n.y); link(g, x1, y1, x2, y2, zoom, owned(n) ? 'own' : avail(n) ? 'avail' : 'lock', colOf(n), t, COLW); }
    // カード
    TREE.forEach((n, ni) => { const [x, y] = S(n.x, n.y); const c = colOf(n), o = owned(n), a = avail(n);
      if (n.id === 'core') { const r = 40 * zoom; const gl = g.createRadialGradient(x, y, 0, x, y, r * 3); gl.addColorStop(0, 'rgba(255,245,220,.95)'); gl.addColorStop(.25, 'rgba(255,220,160,.45)'); gl.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, r * 3, 0, 7); g.fill(); g.fillStyle = '#2a1a10'; g.font = `700 ${34 * zoom}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('将', x, y + 1); return; }
      const cs = card(g, x, y, zoom, { col: c, own: o, avail: a, sel: sel === n, hov: hov === n, name: n.name, cost: n.cost, t, big: n.kind === 'key', gold: n.kind === 'key' || n.kind === 'hyb', blocked: !o && Build.cblocked(n) });
      const r = cs * .27; const yy = y + cs * .1; if (n.kind === 'key') star(x, yy, r * 1.1, t * .3); else if (n.kind === 'fork') { g.beginPath(); g.moveTo(x, yy - r); g.lineTo(x + r, yy); g.lineTo(x, yy + r); g.lineTo(x - r, yy); g.closePath(); } else hex(x, yy, r * .9); g.fillStyle = o ? c : 'rgba(10,16,40,.9)'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = o ? '#fff' : c + 'aa'; g.stroke();
      rune(x, yy, r * .9, o ? '#10102a' : a ? c : 'rgba(170,190,235,.6)', ni); if (n.tag && zoom > .3) { g.fillStyle = '#ffe6a0'; g.beginPath(); g.arc(x - cs * .38, y + cs * .38, 2.5 * Math.max(1, zoom * 1.5), 0, 7); g.fill(); } });
    // 解放の演出
    for (let i = anims.length - 1; i >= 0; i--) { const A = anims[i]; A.t += dt; if (A.k === 'flow' && A.a) { const p = Math.min(1, A.t / .38); const [x1, y1] = S(A.a.x, A.a.y), [x2, y2] = S(A.b.x, A.b.y); const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p; const gl = g.createRadialGradient(x, y, 0, x, y, 26 * zoom); gl.addColorStop(0, '#fff'); gl.addColorStop(.3, A.col); gl.addColorStop(1, A.col + '00'); g.fillStyle = gl; g.beginPath(); g.arc(x, y, 26 * zoom, 0, 7); g.fill(); if (p >= 1) anims.splice(i, 1); }
      else { const p = A.t / .9; const [x, y] = S(A.b.x, A.b.y); for (const k of [0, .15, .3]) { const q = Math.max(0, p - k); if (q <= 0 || q > 1) continue; g.strokeStyle = A.col; g.globalAlpha = 1 - q; g.lineWidth = 4 * (1 - q) * zoom + 1; g.beginPath(); g.arc(x, y, (20 + q * 160) * zoom, 0, 7); g.stroke(); } g.globalAlpha = Math.max(0, 1 - p * 3); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 50 * zoom * (1 - p), 0, 7); g.fill(); g.globalAlpha = 1; if (p >= 1) anims.splice(i, 1); } }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= dt; if (p.l <= 0) { parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; const [x, y] = S(p.x, p.y); g.globalAlpha = Math.min(1, p.l * 2); g.fillStyle = p.c; g.fillRect(x - 1.5, y - 1.5, 3, 3); } g.globalAlpha = 1;
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
  return close;
}
