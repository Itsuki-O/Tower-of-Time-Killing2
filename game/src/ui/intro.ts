// はじめて遊ぶ人へ: 主人公が霧の中で「ひまつぶしの塔」に迷いこむ短い映像(約25秒・とばせる)
import { Assets } from '../engine/assets';
import { Bgm, Sfx } from '../engine/audio';

export function playIntro(): Promise<void> { return new Promise(res => {
  const wrap = document.createElement('div'); wrap.className = 'intro'; wrap.innerHTML = `<canvas></canvas><div class="itx"></div><button class="iskip">とばす ▶▶</button>`; document.body.appendChild(wrap);
  const cv = wrap.querySelector('canvas') as HTMLCanvasElement, g = cv.getContext('2d')!, tx = wrap.querySelector('.itx') as HTMLElement;
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; g.imageSmoothingEnabled = false; }; fit(); addEventListener('resize', fit);
  const S: any = Assets.sheets.hero; const walk = S.layout['sword|walk_s'] || [], idleB = S.layout['sword|idle_b'] || [], walkB = S.layout['sword|walk_b'] || [];
  const hero = (cells: number[], t: number, x: number, y: number, sc: number, ms = 90, alpha = 1) => { if (!cells.length) return; const r = S.rects[cells[Math.max(0, Math.floor(t * 1000 / ms)) % cells.length]]; const img = S.pages[r[0]].image; g.globalAlpha = alpha; g.drawImage(img, r[1], r[2], r[3], r[4], x - r[5] * sc, y - r[6] * sc, r[3] * sc, r[4] * sc); g.globalAlpha = 1; };
  const lines: [number, number, string][] = [[0.6, 4.2, 'ある、何もすることのない午後。'], [5, 8.6, 'ひまつぶしに、知らない道を歩いてみることにした。'], [10, 13.6, '……気がつくと、あたりは紫の霧につつまれていた。'], [14.6, 18.4, '霧が晴れた先に、てっぺんの見えない塔が立っていた。'], [19.4, 23, '扉が、ひとりでに開く。まるで、待っていたかのように。']];
  const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647; const R = rnd(7); const trees = Array.from({ length: 40 }, () => ({ x: R(), s: .6 + R() * .8, d: R() })); const motes = Array.from({ length: 60 }, () => ({ x: R(), y: R(), s: R() }));
  let t0 = performance.now(), done = false, lastLine = -1; Bgm.play('title');
  const end = () => { if (done) return; done = true; wrap.classList.add('out'); setTimeout(() => { wrap.remove(); removeEventListener('resize', fit); res(); }, 800); };
  (wrap.querySelector('.iskip') as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.play('ui'); end(); };
  const frame = (now: number) => { if (done) return; const t = Math.max(0, (now - t0) / 1000), W = cv.width, H = cv.height, gy = H * .78, sc = Math.max(1.4, H / 380);
    // 空
    const fogK = Math.min(1, Math.max(0, (t - 9.5) / 2)) * (1 - Math.min(1, Math.max(0, (t - 14) / 1.5)));
    const day = t < 14 ? 1 : 0; const sky = g.createLinearGradient(0, 0, 0, H);
    if (day) { sky.addColorStop(0, '#7fb6ff'); sky.addColorStop(.7, '#ffe6c8'); } else { sky.addColorStop(0, '#120a2e'); sky.addColorStop(.6, '#3a2462'); sky.addColorStop(1, '#6a3a6a'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (day) { // 遠くの丘と森、歩く主人公
      const sun = g.createRadialGradient(W * .78, H * .22, 4, W * .78, H * .22, H * .5); sun.addColorStop(0, 'rgba(255,250,220,1)'); sun.addColorStop(.08, 'rgba(255,240,190,.9)'); sun.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, H);
      for (let c = 0; c < 6; c++) { const cx = ((c * 0.23 * W - t * (8 + c * 3)) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, cy = H * (.12 + (c % 3) * .07); g.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(cx + k * 26 * sc, cy - (k % 2) * 8 * sc, 30 * sc, 12 * sc, 0, 0, 7); g.fill(); } }
      const off = t * 40; for (let l = 0; l < 3; l++) { g.fillStyle = ['#9ac0a0', '#6a9a6a', '#4a7a4a'][l]; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, gy - 40 - l * -14 - Math.sin((x + off * (l + 1) * .5) / (180 - l * 40)) * (30 - l * 6) - (2 - l) * 30); g.lineTo(W, H); g.fill(); }
      for (const tr of trees) { const x = ((tr.x * W * 1.6 - t * 90 * (.6 + tr.d)) % (W * 1.6) + W * 1.6) % (W * 1.6) - W * .3; const s = tr.s * sc * 10; g.fillStyle = tr.d > .5 ? '#2e5a34' : '#3e6e40'; g.beginPath(); g.moveTo(x, gy - s * 5); g.lineTo(x - s * 1.6, gy); g.lineTo(x + s * 1.6, gy); g.fill(); g.fillStyle = '#4a3020'; g.fillRect(x - s * .2, gy, s * .4, s * .8); }
      g.fillStyle = '#5a8a4a'; g.fillRect(0, gy, W, H - gy); g.fillStyle = '#c8b080'; g.fillRect(0, gy + 8 * sc, W, 10 * sc);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(W * .42, gy + 14 * sc, 12 * sc, 3 * sc, 0, 0, 7); g.fill(); hero(walk, t, W * .42, gy + 14 * sc, sc, 82);
      for (const m of motes) { const x = (m.x * W + t * 20) % W, y = m.y * gy; g.fillStyle = `rgba(255,255,220,${.3 + m.s * .5})`; g.fillRect(x, y + Math.sin(t * 2 + m.s * 9) * 6, 2, 2); } }
    else { // 塔
      const rise = Math.min(1, (t - 14) / 3.5); const tw = W * .16, th = H * 1.6, tx0 = W / 2 - tw / 2, ty0 = H - th * rise * .9;
      g.fillStyle = '#1a1030'; g.fillRect(tx0, ty0, tw, th); for (let i = 0; i < 24; i++) { const y = ty0 + i * th / 24; g.fillStyle = 'rgba(80,60,130,.6)'; g.fillRect(tx0, y, tw, 3); if (i % 2) { g.fillStyle = `rgba(255,210,140,${.5 + .5 * Math.sin(t * 3 + i)})`; g.fillRect(W / 2 - 5, y + 14, 10, 16); } }
      g.fillStyle = '#0c0820'; g.fillRect(0, gy, W, H - gy);
      const op = Math.min(1, Math.max(0, (t - 19.4) / 2.5)); const dw = tw * .5, dh = dw * 1.3, dx = W / 2 - dw / 2, dy = gy - dh;
      if (rise >= .99) { g.fillStyle = `rgba(255,230,170,${op})`; g.fillRect(dx + dw / 2 - dw / 2 * op, dy, dw * op, dh); g.fillStyle = '#2a1a10'; g.fillRect(dx, dy, dw / 2 * (1 - op), dh); g.fillRect(dx + dw / 2 + dw / 2 * op, dy, dw / 2 * (1 - op), dh);
        const k = Math.min(1, Math.max(0, (t - 21) / 2.5)); hero(k > 0 ? walkB : idleB, t, W / 2, gy + 30 * sc - k * 30 * sc, sc * (1 - k * .4), 90, 1 - Math.max(0, k - .7) * 3); }
      for (const m of motes) { const x = m.x * W, y = (m.y * H - t * 30 * m.s) % H; g.fillStyle = `rgba(200,170,255,${.2 + m.s * .4})`; g.fillRect(x, (y + H) % H, 2, 2); } }
    if (fogK > 0) { for (let i = 0; i < 6; i++) { const r = g.createRadialGradient(W * (.2 + i * .14) + Math.sin(t + i) * 40, H * .6, 10, W * (.2 + i * .14), H * .6, W * .35); r.addColorStop(0, `rgba(170,120,230,${.55 * fogK})`); r.addColorStop(1, 'rgba(170,120,230,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); } g.fillStyle = `rgba(120,80,180,${.35 * fogK})`; g.fillRect(0, 0, W, H); }
    const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    if (t < .8) { g.fillStyle = `rgba(0,0,0,${1 - t / .8})`; g.fillRect(0, 0, W, H); }
    const li = lines.findIndex(([a, b]) => t >= a && t < b); if (li !== lastLine) { lastLine = li; tx.classList.remove('on'); if (li >= 0) setTimeout(() => { tx.textContent = lines[li][2]; tx.classList.add('on'); }, 120); }
    if (t > 23.4 && !wrap.querySelector('.ititle')) { const tt = document.createElement('div'); tt.className = 'ititle'; tt.innerHTML = `<span class="jp">ひまつぶしの塔</span><span class="two">2</span>`; wrap.appendChild(tt); Sfx.play('unlock'); }
    if (t > 27) { end(); return; } requestAnimationFrame(frame); };
  requestAnimationFrame(frame); }); }
