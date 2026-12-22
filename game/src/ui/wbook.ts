// 武器ごとの強化ツリー: 星図のような枝分かれの図。5つの道(技・受け身・能力・技の強化・要の力・奥義)、中央の「回避の型」の輪、
// 道のあいだの「流派」「改造」の枝。選ぶと右に説明と「型」の動く見本が出る。
import { Build, WNode, MODS, modsFor } from '../game/build';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';
import { skillGlyph } from './ui';
const KN: Record<string, string> = { skill: '技', pass: '受け身', stat: '能力', up: '技の強化', key: '要の力', ougi: '奥義', oup: '奥義の強化', root: '始まり', dodge: '回避の型', style: '流派', mod: '改造' };
const ON: Record<string, string> = { hit: '攻撃が当たったとき', dodge: '回避したとき', final: '3段目・溜め攻撃のとき', skill: '技を使ったとき', kill: '敵を倒したとき', hurt: '攻撃を受けたとき', hit6: '6回当てるごと' };
const MN: Record<string, string> = { multi: '連続斬り', spin: '回転', rain: '降りそそぐ', nova: '衝撃', beam: '光線', dash: '突進', zone: '領域', line: '連なる衝撃', vortex: '渦', proj: '飛び道具', orbit: '周回', trap: '設置', summon: '呼び出し', buff: '強化', leap: '跳躍', chain: '連鎖', blinkStab: '瞬身', cdr: '短縮' };
const hex2 = (c: string, a: number) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };

export function openBook(host: HTMLElement, w: string, onChange: () => void) {
  const T = Build.tree(w); if (!T) { host.innerHTML = '<p class="dim">この武器のツリーはまだ読めない。</p>'; return () => { }; }
  host.innerHTML = `<div class="wbook"><canvas></canvas><div class="wbtop"><span class="pts"><b></b><small>武器SP</small></span><span class="hintb">${Platform.mobile ? 'ドラッグで移動・2本指で拡大' : 'ドラッグで移動・ホイールで拡大'}</span></div><div class="wbside"></div></div>`;
  const root = host.querySelector('.wbook') as HTMLElement, cv = root.querySelector('canvas') as HTMLCanvasElement, g = cv.getContext('2d')!, side = root.querySelector('.wbside') as HTMLElement, pts = root.querySelector('.pts b') as HTMLElement;
  let W = 0, H = 0; const dpr = Math.min(2, devicePixelRatio); const rs = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; }; const ro = new ResizeObserver(rs); ro.observe(cv); rs();
  let zoom = .5, ox = 0, oy = 0, sel: WNode | null = null, hov: WNode | null = null, t = 0, alive = true; const fit = () => { zoom = Math.max(.34, Math.min(.8, Math.min(W, H) / 1250)); }; fit();
  const S = (x: number, y: number) => [W / 2 + (x + ox) * zoom, H / 2 + (y + oy) * zoom];
  const owned = (n: WNode) => Build.owned(w, n.id), av = (n: WNode) => Build.avail(w, n);
  const colOf = (n: WNode) => n.b === -2 ? '#e8e4f0' : n.b === -3 ? '#ffcf7a' : n.b === -4 ? '#c9a6ff' : n.b < 0 ? T.col : T.br[n.b].col;
  const RAD = (n: WNode) => n.k === 'root' ? 46 : n.k === 'oup' ? 22 : n.k === 'ougi' ? 40 : n.k === 'skill' ? 26 : n.k === 'key' ? 26 : n.k === 'style' ? 22 : n.k === 'up' || n.k === 'mod' ? 18 : n.k === 'dodge' ? 16 : 15;
  const stars = Array.from({ length: 220 }, () => ({ x: (Math.random() - .5) * 2400, y: (Math.random() - .5) * 2400, r: Math.random() * 1.3 + .3, p: Math.random() * 6 }));
  const icon = new Image(); icon.src = import.meta.env.BASE_URL + 'ui/' + w + '.webp';
  const glyphs = new Map<string, HTMLImageElement>(); const glyph = (n: WNode) => { let im = glyphs.get(n.id); if (!im) { im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(skillGlyph(n, colOf(n)).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); glyphs.set(n.id, im); } return im; };
  const fx: { x: number; y: number; vx: number; vy: number; l: number; c: string }[] = []; const rings: { n: WNode; t: number }[] = [];
  function hex(x: number, y: number, r: number) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }
  function star(x: number, y: number, r: number, k = 4, rot = 0) { g.beginPath(); for (let i = 0; i < k * 2; i++) { const a = rot + i * Math.PI / k - Math.PI / 2, rr = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); }
  function info(n: WNode | null) {
    if (!n) { side.innerHTML = `<h4 style="color:${T.col}">この武器のツリー</h4><p>5つの道それぞれに、技・受け身・能力・技の強化があり、道の奥に<b>要の力</b>と<b>奥義</b>が眠っている。</p><p>中央の輪は<b>回避の型</b>、道のあいだには<b>流派</b>と<b>改造</b>の枝がある。</p><p class="dim">武器SPは塔の中でこの武器で戦うと貯まり、挑戦ごとに0からやり直し(中断した挑戦は残る)。1回の挑戦で貯まる上限は、ツリーすべて(要の力は1つ)を覚えられる量。技は4つまで、奥義は1つ装備できる。</p>`; return; }
    const c = colOf(n), sk = n.k === 'skill' ? Build.skill(w, n.id) : null; const o = owned(n), a = av(n); const L: any = Build.lo(w); const fr = Build.free(w);
    const grp = n.b >= 0 ? ' ・ ' + T.br[n.b].n + 'の道' : n.b === -2 ? ' ・ 回避の輪' : n.b === -3 ? ' ・ 流派の枝' : n.b === -4 ? ' ・ 改造の枝' : '';
    let body = `<span class="kind" style="--c:${c}">${n.bk ? '道の極意' : n.tag === 'satori' ? '奥義の悟り' : KN[n.k]}${grp}</span><h4 style="color:${c}">${n.k === 'ougi' ? n.name || n.n : n.n}</h4><p>${n.d}</p>`;
    if (sk) { const ups = Build.ups(w, n.id); body += `<div class="meta"><span>型 <b>${MN[sk.t.m] || '—'}</b></span><span>待ち時間 <b>${sk.cd}秒</b></span>${sk.t.elem ? `<span>属性 <b>${({ burn: '炎', poison: '毒', shock: '雷', ice: '氷', bleed: '出血', curse: '呪い', slow: '鈍足', root: '拘束' } as any)[sk.t.elem] || sk.t.elem}</b></span>` : ''}${sk.mod ? `<span>改造 <b>${sk.mod}</b></span>` : ''}${ups.length ? `<span>強化 <b>${ups.map(u => u.n).join('・')}</b></span>` : ''}</div><canvas class="demo" width="240" height="120"></canvas>`; }
    if ((n.k === 'pass' || n.k === 'key') && n.on) body += `<div class="meta"><span>きっかけ <b>${ON[n.on] || '常に'}</b></span>${n.p && n.p < 1 ? `<span>確率 <b>${Math.round(n.p * 100)}%</b></span>` : ''}</div>`;
    if (n.k === 'key') body += `<p class="dim">要の力は3つのうち1つだけ選べる(覚え直すと選び直せる)。</p>`;
    if (n.k === 'up' && n.tgt) body += `<p class="dim">対象の技: ${Build.node(w, n.tgt)?.n}</p>`;
    if (n.k === 'mod') { const m = MODS.find(x => x.id === n.ref)!; const ok = Build.lib(w).skills.filter(s => modsFor(s.t).some(x => x.id === m.id)); body += `<p class="dim">付けられる技: ${ok.map(s => s.n).join('・') || 'なし'}</p><p class="dim">覚えたら「編成」で、付けている技それぞれに1つずつ付けられる。</p>`; }
    if (n.k === 'style') body += `<p class="dim">流派は覚えたものの中から1つを「編成」で選ぶ。</p>`;
    if (n.k === 'ougi') body += `<canvas class="demo" width="240" height="120"></canvas>`;
    body += `<div class="cost">${o ? `<span class="got">${n.free ? 'はじめから覚えている' : '習得済み'}</span>` : `<span>必要な武器SP <b>${n.cost}</b> <small>(残り ${fr})</small></span>`}</div>`;
    if (!o && a) body += `<button class="btn gold" data-a="learn" ${fr < n.cost ? 'disabled' : ''}>${fr < n.cost ? 'SPが足りない(敵を倒して貯めよう)' : '習得する'}</button>`;
    else if (!o) body += `<p class="dim">${Build.blockedByKey(w, n) ? 'ほかの要の力を選んだため、選べない。' : '手前の項目を先に習得しよう。'}</p>`;
    if (o && n.k === 'skill') body += `<div class="eq">${[0, 1, 2, 3].map(i => `<button class="btn ${L.sk[i] === n.id ? 'on' : ''}" data-s="${i}">技${i + 1}</button>`).join('')}</div>`;
    if (o && n.k === 'ougi') body += `<button class="btn ${L.ou === n.id ? 'on' : ''}" data-a="ou">${L.ou === n.id ? '装備中' : 'この奥義を装備'}</button>`;
    if (o && n.k === 'style') body += `<button class="btn ${L.style === n.ref ? 'on' : ''}" data-a="sty">${L.style === n.ref ? 'この流派で戦う(選択中)' : 'この流派にする'}</button>`;
    side.innerHTML = body;
    const lb = side.querySelector('[data-a=learn]') as HTMLButtonElement; if (lb) lb.onclick = () => { if (Build.learn(w, n.id)) { Sfx.play('unlock'); rings.push({ n, t: 0 }); const big = ['ougi', 'key', 'skill', 'style'].includes(n.k); const [x, y] = [n.x, n.y]; for (let i = 0; i < (big ? 110 : 40); i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * (big ? 420 : 260); fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: .9, c: Math.random() < .25 ? '#ffffff' : c }); } if (big) rings.push({ n, t: -.18 }); info(n); onChange(); } else Sfx.play('denied'); };
    side.querySelectorAll('[data-s]').forEach(b => (b as HTMLElement).onclick = () => { Build.setSkill(w, +(b as HTMLElement).dataset.s!, n.id); Sfx.play('ok'); info(n); onChange(); });
    const ob = side.querySelector('[data-a=ou]') as HTMLElement; if (ob) ob.onclick = () => { Build.setOugi(w, n.id); Sfx.play('ok'); info(n); onChange(); };
    const sb = side.querySelector('[data-a=sty]') as HTMLElement; if (sb) sb.onclick = () => { Build.setStyle(w, n.ref!); Sfx.play('ok'); info(n); onChange(); };
    const dc = side.querySelector('.demo') as HTMLCanvasElement; if (dc) demo(dc, n.k === 'ougi' ? { m: 'ougi', style: n.style } : sk!.t, c);
  }
  info(null);
  // 操作
  const ptr = new Map<number, { x: number; y: number }>(); let moved = 0, p0 = 0, z0 = 1;
  cv.addEventListener('pointerdown', e => { ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; cv.setPointerCapture(e.pointerId); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; p0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = zoom; } });
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); const p = ptr.get(e.pointerId); if (!p) { hov = pick(e.clientX - r.left, e.clientY - r.top); cv.style.cursor = hov ? 'pointer' : 'grab'; return; } if (ptr.size === 2) { p.x = e.clientX; p.y = e.clientY; const [a, b] = [...ptr.values()]; zoom = Math.max(.25, Math.min(1.6, z0 * Math.hypot(a.x - b.x, a.y - b.y) / p0)); moved = 99; return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); ox += dx / zoom; oy += dy / zoom; p.x = e.clientX; p.y = e.clientY; });
  cv.addEventListener('pointerup', e => { ptr.delete(e.pointerId); if (moved < 8) { const r = cv.getBoundingClientRect(); const n = pick(e.clientX - r.left, e.clientY - r.top); if (n) { sel = n; Sfx.play('ui'); info(n); } } });
  cv.addEventListener('wheel', e => { e.preventDefault(); const r = cv.getBoundingClientRect(); const zz = zoom; zoom = Math.max(.25, Math.min(1.6, zoom * Math.exp(-e.deltaY * .0012))); const mx = e.clientX - r.left - W / 2, my = e.clientY - r.top - H / 2; ox += mx / zoom - mx / zz; oy += my / zoom - my / zz; }, { passive: false });
  function pick(x: number, y: number) { let best: WNode | null = null, bd = 1e9; for (const n of T.nodes) { const [sx, sy] = S(n.x, n.y); const d = Math.hypot(sx - x, sy - y); if (d < RAD(n) * zoom + 10 && d < bd) { bd = d; best = n; } } return best; }
  let last = performance.now();
  function frame(now: number) { if (!alive || !cv.isConnected) { alive = false; ro.disconnect(); return; } const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; pts.textContent = String(Build.free(w));
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const bg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .8); bg.addColorStop(0, '#16123a'); bg.addColorStop(1, '#05040e'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const s of stars) { const [x, y] = S(s.x * .5, s.y * .5); g.globalAlpha = .3 + .3 * Math.sin(t * 1.4 + s.p); g.fillStyle = '#d8deff'; g.fillRect(x, y, s.r, s.r); } g.globalAlpha = 1;
    const [cx, cy] = S(0, 0);
    // 枝ごとの淡い扇
    T.br.forEach((b, i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; const gr = g.createRadialGradient(cx, cy, 60 * zoom, cx, cy, 820 * zoom); gr.addColorStop(0, hex2(b.col, .12)); gr.addColorStop(1, hex2(b.col, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 820 * zoom, a - .5, a + .5); g.closePath(); g.fill();
      const [lx, ly] = S(Math.cos(a) * 860, Math.sin(a) * 860); g.font = `700 ${Math.max(14, 44 * zoom)}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = b.col; g.shadowColor = b.col; g.shadowBlur = 14; g.fillText(b.n, lx, ly); g.shadowBlur = 0; });
    { const grpL = (b: number, label: string, col: string) => { const ns = T.nodes.filter(q => q.b === b); if (!ns.length) return; let mx = 0, my = 0; for (const q of ns) { mx += q.x; my += q.y; } mx /= ns.length; my /= ns.length; const l = Math.hypot(mx, my) || 1; const k = b === -2 ? 0 : 1; const [lx, ly] = S(mx + mx / l * 70 * k, my + my / l * 70 * k + (b === -2 ? 118 : 0)); g.font = `700 ${Math.max(11, 22 * zoom)}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = hex2(col, .85); g.shadowColor = col; g.shadowBlur = 10; g.fillText(label, lx, ly); g.shadowBlur = 0; };
      grpL(-3, '流派', '#ffcf7a'); grpL(-4, '改造', '#c9a6ff'); }
    // 中央の紋
    g.save(); g.translate(cx, cy); g.strokeStyle = hex2(T.col, .25); g.lineWidth = 1; for (const r of [70, 100, 520, 780]) { g.beginPath(); g.arc(0, 0, r * zoom, 0, 7); g.stroke(); } g.rotate(t * .05); for (let i = 0; i < 60; i++) { g.rotate(Math.PI / 30); g.fillStyle = i % 5 ? hex2(T.col, .25) : hex2('#f2c66a', .6); g.fillRect(780 * zoom, -1, (i % 5 ? 8 : 18) * zoom, 2); } g.restore();
    // つながり(曲線)
    for (const n of T.nodes) for (const r of n.req) { const p = T.nodes.find(x => x.id === r); if (!p) continue; const [x1, y1] = S(p.x, p.y), [x2, y2] = S(n.x, n.y); const o = owned(n), a = av(n), c = colOf(n); const mx = (x1 + x2) / 2 + (y2 - y1) * .12, my = (y1 + y2) / 2 - (x2 - x1) * .12;
      g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx, my, x2, y2); g.lineWidth = (o ? 4 : 2.2) * zoom + .5; g.strokeStyle = o ? c : a ? hex2(c, .55) : 'rgba(80,84,120,.35)'; if (o) { g.shadowColor = c; g.shadowBlur = 12; } g.setLineDash(a && !o ? [8 * zoom, 6 * zoom] : []); g.lineDashOffset = -t * 30; g.stroke(); g.shadowBlur = 0; g.setLineDash([]);
      if (o) { const k = (t * .6 + (n.x + n.y) * .001) % 1; const qx = (1 - k) * (1 - k) * x1 + 2 * (1 - k) * k * mx + k * k * x2, qy = (1 - k) * (1 - k) * y1 + 2 * (1 - k) * k * my + k * k * y2; const gl = g.createRadialGradient(qx, qy, 0, qx, qy, 9 * zoom + 2); gl.addColorStop(0, '#fff'); gl.addColorStop(1, hex2(c, 0)); g.fillStyle = gl; g.beginPath(); g.arc(qx, qy, 9 * zoom + 2, 0, 7); g.fill(); } }
    // 項目
    for (const n of T.nodes) { const [x, y] = S(n.x, n.y); const r = RAD(n) * zoom, c = colOf(n), o = owned(n), a = av(n), isS = sel === n, isH = hov === n;
      if (o) { const gl = g.createRadialGradient(x, y, 0, x, y, r * 2.2); gl.addColorStop(0, hex2(c, .55)); gl.addColorStop(1, hex2(c, 0)); g.fillStyle = gl; g.beginPath(); g.arc(x, y, r * 2.2, 0, 7); g.fill(); }
      g.globalAlpha = o || a ? 1 : .45;
      if (n.k === 'root') { g.fillStyle = '#0c0a22'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.lineWidth = 3 * zoom; g.strokeStyle = '#f2c66a'; g.stroke(); if (icon.complete) { g.imageSmoothingEnabled = false; g.drawImage(icon, x - r * .75, y - r * .75, r * 1.5, r * 1.5); g.imageSmoothingEnabled = true; } }
      else if (n.k === 'ougi') { g.save(); g.translate(x, y); g.rotate(t * (o ? .5 : .12)); star(0, 0, r * 1.25, 8); g.fillStyle = o ? hex2(c, .9) : 'rgba(18,14,40,.95)'; g.fill(); g.lineWidth = 2 * zoom; g.strokeStyle = '#f2c66a'; g.stroke(); g.restore(); g.beginPath(); g.arc(x, y, r * .72, 0, 7); g.fillStyle = '#100c26'; g.fill(); g.strokeStyle = o ? '#fff' : c; g.lineWidth = 2 * zoom; g.stroke();
        g.font = `900 ${Math.max(10, 26 * zoom)}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o ? '#fff' : '#f2c66a'; g.fillText('奥', x, y + 1); }
      else if (n.k === 'skill') { const im = glyph(n); if (im.complete) g.drawImage(im, x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); hex(x, y, r * 1.02); g.lineWidth = (o ? 3 : 1.6) * zoom + .5; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(110,116,150,.6)'; if (a && !o) g.globalAlpha = .6 + .4 * Math.sin(t * 4); g.stroke(); }
      else if (n.k === 'oup') { g.save(); g.translate(x, y); g.rotate(t * .3); star(0, 0, r * 1.1, 6); g.restore(); g.fillStyle = o ? '#f2c66a' : 'rgba(30,24,10,.95)'; g.fill(); g.lineWidth = 1.6 * zoom; g.strokeStyle = o ? '#fff' : '#f2c66a'; g.stroke(); }
      else if (n.k === 'key') { g.save(); g.translate(x, y); g.rotate(Math.PI / 4 + (o ? t * .4 : 0)); star(0, 0, r * 1.1, 4); g.restore(); g.fillStyle = o ? '#f2c66a' : 'rgba(30,24,10,.95)'; g.fill(); g.lineWidth = 2 * zoom; g.strokeStyle = o ? '#fff' : '#f2c66a'; g.stroke(); }
      else if (n.k === 'style') { hex(x, y, r); g.fillStyle = o ? hex2(c, .9) : 'rgba(30,22,8,.95)'; g.fill(); g.lineWidth = 2 * zoom + .4; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(150,130,90,.55)'; if (a && !o) g.globalAlpha = .6 + .4 * Math.sin(t * 4); g.stroke(); g.globalAlpha = o || a ? 1 : .45; g.font = `900 ${Math.max(9, 20 * zoom)}px "Hiragino Mincho ProN","Yu Mincho",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o ? '#2a1a08' : c; g.fillText(n.n[0], x, y + 1); if (Build.lo(w).style === n.ref) { g.strokeStyle = '#fff'; g.lineWidth = 1.2; hex(x, y, r * 1.3); g.stroke(); } }
      else if (n.k === 'mod') { g.beginPath(); for (let i = 0; i < 16; i++) { const aa = i / 16 * Math.PI * 2 + (o ? t * .5 : 0), rr = i % 2 ? r : r * .78; g.lineTo(x + Math.cos(aa) * rr, y + Math.sin(aa) * rr); } g.closePath(); g.fillStyle = o ? hex2(c, .9) : 'rgba(20,14,36,.95)'; g.fill(); g.lineWidth = 1.6 * zoom + .4; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(120,110,160,.5)'; if (a && !o) g.globalAlpha = .6 + .4 * Math.sin(t * 4); g.stroke(); g.globalAlpha = o || a ? 1 : .45; g.beginPath(); g.arc(x, y, r * .32, 0, 7); g.fillStyle = o ? '#140c26' : c; g.fill(); }
      else if (n.k === 'dodge') { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.beginPath(); g.rect(-r * .75, -r * .75, r * 1.5, r * 1.5); g.restore(); g.fillStyle = o ? c : 'rgba(16,14,36,.95)'; g.fill(); g.lineWidth = 1.8 * zoom + .4; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(110,116,150,.5)'; if (a && !o) g.globalAlpha = .6 + .4 * Math.sin(t * 4); g.stroke(); g.globalAlpha = o || a ? 1 : .45; g.strokeStyle = o ? '#10102a' : c; g.lineWidth = 1.6 * zoom; g.beginPath(); g.moveTo(x - r * .4, y + r * .2); g.quadraticCurveTo(x, y - r * .6, x + r * .4, y + r * .2); g.stroke(); }
      else { g.beginPath(); if (n.k === 'stat') { g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); } else g.arc(x, y, r, 0, 7); g.fillStyle = o ? c : 'rgba(16,14,36,.95)'; g.fill(); g.lineWidth = 1.8 * zoom + .4; g.strokeStyle = o ? '#fff' : a ? c : 'rgba(110,116,150,.5)'; if (a && !o) g.globalAlpha = .6 + .4 * Math.sin(t * 4); g.stroke();
        if (n.k === 'up') { g.strokeStyle = o ? '#10102a' : c; g.lineWidth = 2.4 * zoom; g.beginPath(); g.moveTo(x - r * .45, y); g.lineTo(x + r * .45, y); g.moveTo(x, y - r * .45); g.lineTo(x, y + r * .45); g.stroke(); } else if (n.k === 'pass') { g.fillStyle = o ? '#10102a' : c; g.beginPath(); g.arc(x, y, r * .3, 0, 7); g.fill(); } }
      g.globalAlpha = 1;
      if (isS || isH) { g.strokeStyle = c; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * 1.6 + Math.sin(t * 6) * 2, 0, 7); g.stroke(); }
      const showLbl = (n.k === 'skill' || n.k === 'ougi' || n.k === 'key' || n.k === 'style') ? zoom > .32 : (zoom > .75 || isH || isS);
      if (showLbl && n.k !== 'root') { const fs = Math.max(10, (n.k === 'ougi' ? 15 : n.k === 'skill' ? 12 : 10) * Math.max(.85, zoom * 1.2)); g.font = `${n.k === 'skill' || n.k === 'ougi' ? 700 : 500} ${fs}px "Hiragino Sans","Noto Sans JP",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'top'; const tx = n.k === 'ougi' ? (n.name || n.n) : n.n; const tw = g.measureText(tx).width; const ty = y + r * (n.k === 'ougi' ? 1.35 : 1.15) + 4;
        g.fillStyle = 'rgba(6,5,16,.7)'; g.fillRect(x - tw / 2 - 5, ty - 2, tw + 10, fs + 5); g.fillStyle = o ? '#fff' : a ? '#d8dcf8' : '#70749a'; g.fillText(tx, x, ty); } }
    for (let i = rings.length - 1; i >= 0; i--) { const R = rings[i]; R.t += dt; const [x, y] = S(R.n.x, R.n.y); const k = R.t / .8; if (k < 0) continue; if (k >= 1) { rings.splice(i, 1); continue; } g.strokeStyle = colOf(R.n); g.globalAlpha = 1 - k; g.lineWidth = 4 * (1 - k) + 1; g.beginPath(); g.arc(x, y, (20 + k * 140) * zoom, 0, 7); g.stroke(); g.globalAlpha = 1; }
    for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.l -= dt; if (p.l <= 0) { fx.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; const [x, y] = S(p.x, p.y); g.globalAlpha = Math.min(1, p.l * 2); g.fillStyle = p.c; g.fillRect(x - 1.5, y - 1.5, 3, 3); } g.globalAlpha = 1;
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
  return () => { alive = false; ro.disconnect(); };
}

// 技の「型」を上から見た小さな見本で動かす
export function demo(cv: HTMLCanvasElement, t: any, col: string) {
  const g = cv.getContext('2d')!; const W = cv.width, H = cv.height; const hx = 60, hy = H / 2; const foes = [[150, 40], [180, 70], [160, 92], [205, 50]]; const T0 = performance.now(); const m = t.m;
  const loop = (now: number) => { if (!cv.isConnected) return; const s = ((now - T0) / 1000) % 2.2; const k = Math.min(1, s / 1.4); g.clearRect(0, 0, W, H);
    g.fillStyle = '#0a0818'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.05)'; for (let x = 0; x < W; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (const [x, y] of foes) { g.fillStyle = '#c84a5a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
    g.fillStyle = '#9ad0ff'; g.beginPath(); g.arc(hx + (m === 'dash' ? k * 120 : 0), hy, 7, 0, 7); g.fill(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.globalAlpha = 1 - Math.max(0, k - .8) * 4; const sc = 14;
    const n = t.n || 1;
    if (m === 'multi') { for (let i = 0; i < Math.min(n, 8); i++) { if (k < i / Math.min(n, 8)) break; const a = (i % 2 ? .4 : -.4) * (t.x ? 1 : .3); const r = (t.reach || 2.5) * sc; const arc = Math.min(6.2, t.arc || 2.4); g.beginPath(); g.arc(hx, hy, r, a - arc / 2, a + arc / 2); g.stroke(); } }
    else if (m === 'spin') { const r = (t.r || 2.4) * sc; g.beginPath(); g.arc(hx, hy, r, k * 12, k * 12 + 4.5); g.stroke(); }
    else if (m === 'rain' || m === 'ougi' && t.style === 'rain') { for (let i = 0; i < 12; i++) { const q = (i / 12); if (k < q) continue; const x = 140 + ((i * 37) % 80), y = 20 + ((i * 53) % 80); g.beginPath(); g.arc(x, y, 8 * (1 - (k - q)), 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 30 * (1 - Math.min(1, (k - q) * 5))); g.lineTo(x, y); g.stroke(); } }
    else if (m === 'nova' || m === 'trap') { const x = t.at ? 170 : hx, y = t.at ? 65 : hy; const r = (t.r || 2.4) * sc * k; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.globalAlpha *= .25; g.fill(); }
    else if (m === 'beam' || m === 'line') { const L = (t.len || (t.n || 5) * (t.step || 1)) * sc; const nn = t.ring ? 4 : Math.min(n, 7); for (let i = 0; i < nn; i++) { const a = t.ring ? i * Math.PI / 2 : (nn > 1 ? (i - (nn - 1) / 2) * (t.spread || .3) / ((nn - 1) / 2) : 0); g.lineWidth = (t.w || .8) * 8; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + Math.cos(a) * L * k, hy + Math.sin(a) * L * k); g.stroke(); } }
    else if (m === 'dash' || m === 'leap') { g.lineWidth = 8; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + k * 120, hy - (m === 'leap' ? Math.sin(k * 3.14) * 40 : 0)); g.stroke(); }
    else if (m === 'zone' || m === 'vortex') { const r = (t.r || 3) * sc; g.beginPath(); g.arc(165, 65, r, 0, 7); g.globalAlpha *= .3; g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(165, 65, r * (m === 'vortex' ? 1 - k * .7 : 1), k * 8, k * 8 + 4); g.stroke(); }
    else if (m === 'proj' || m === 'summon') { const nn = t.ring ? 8 : Math.min(n, 9); for (let i = 0; i < nn; i++) { const a = t.ring ? i * Math.PI * 2 / nn : (nn > 1 ? (i - (nn - 1) / 2) * (t.spread || .3) / ((nn - 1) / 2) : 0); let d = k * 150; if (t.ret && k > .5) d = (1 - k) * 150; g.beginPath(); g.arc(hx + Math.cos(a) * d, hy + Math.sin(a) * d, (t.size || .6) * 6, 0, 7); g.fill(); } }
    else if (m === 'orbit') { for (let i = 0; i < n; i++) { const a = k * 10 + i * 6.28 / n; g.beginPath(); g.arc(hx + Math.cos(a) * (t.r || 2) * sc, hy + Math.sin(a) * (t.r || 2) * sc, 5, 0, 7); g.fill(); } }
    else if (m === 'chain') { let px = hx, py = hy; for (let i = 0; i < Math.min(4, Math.floor(k * 5)); i++) { const [x, y] = foes[i]; g.beginPath(); g.moveTo(px, py); g.lineTo((px + x) / 2 + 6, (py + y) / 2 - 6); g.lineTo(x, y); g.stroke(); px = x; py = y; } }
    else if (m === 'buff') { g.beginPath(); g.arc(hx, hy, 12 + Math.sin(k * 12) * 3, 0, 7); g.stroke(); for (let i = 0; i < 6; i++) { g.fillRect(hx - 12 + i * 5, hy - k * 40 - (i % 3) * 6, 2, 6); } }
    else if (m === 'ougi') { const r = k * 160; g.lineWidth = 4; g.beginPath(); g.arc(hx + 60, hy, r, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + k; g.beginPath(); g.moveTo(hx + 60, hy); g.lineTo(hx + 60 + Math.cos(a) * r, hy + Math.sin(a) * r); g.stroke(); } }
    g.globalAlpha = 1; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
