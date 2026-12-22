// お供の召喚(ガチャ)と編成。星のかけらで召喚する。レア度で光の色と演出が変わる。重なったお供はレベルが上がる。
import { PETS } from '../game/data';
import { RARITY, aiOf } from '../game/companion';
import { Save } from '../game/save';
import { Sfx } from '../engine/audio';

const COST1 = 5, COST10 = 45;
const RATE = [[5, .06], [4, .24], [3, .70]] as const;
const D = () => Save.d as any;
const BU = () => import.meta.env.BASE_URL;
const stars = (n: number) => '★'.repeat(n);
export function roll(): string { const r = Math.random(); let acc = 0; let star = 3; for (const [s, p] of RATE) { acc += p; if (r < acc) { star = s; break; } } const pool = PETS.filter(p => (RARITY[p.id] || 3) === star); return pool[(Math.random() * pool.length) | 0].id; }
export function grant(id: string) { const P = (D().pets ||= {}); const isNew = !P[id]; if (isNew) P[id] = { lv: 1, n: 1 }; else { P[id].n = (P[id].n || 1) + 1; if (P[id].lv < 10) P[id].lv++; else D().stars = (D().stars || 0) + 2; } if (!Save.d.petsMet.includes(id)) Save.d.petsMet.push(id); return isNew; }

export function openGacha(onClose: () => void) {
  const el = document.createElement('div'); el.className = 'gacha'; document.getElementById('ui')!.appendChild(el); let tab: 'pull' | 'party' = 'pull';
  const draw = () => { const S = D().stars || 0; const P = D().pets || {}; const party: string[] = D().party || [];
    el.innerHTML = `<div class="panel fade-in"><div class="ghead"><h3>星の祭壇</h3><div class="gtabs"><button data-t="pull" class="${tab === 'pull' ? 'on' : ''}">召喚</button><button data-t="party" class="${tab === 'party' ? 'on' : ''}">お供の編成</button></div><span class="gst">✦ 星のかけら <b>${S}</b></span><button class="x">✕</button></div>
    ${tab === 'pull' ? `<div class="gpull"><div class="galtar"><canvas width="360" height="240"></canvas></div><div class="ginfo"><p>星のかけらを捧げて、塔に棲むお供を呼ぶ。同じお供が来るとレベルが上がる(最大10)。</p><p class="rates">★5 6% ・ ★4 24% ・ ★3 70%</p><p class="dim">星のかけらは、層を登る・主を倒す・実績で手に入る。</p>
      <div class="gbtns"><button class="btn gold" data-p="1" ${S < COST1 ? 'disabled' : ''}>1回召喚<small>✦${COST1}</small></button><button class="btn gold" data-p="10" ${S < COST10 ? 'disabled' : ''}>10回召喚<small>✦${COST10}</small></button></div></div></div>`
    : `<p class="dim">塔へ連れていくお供を2匹まで選ぶ。それぞれが自分の判断で戦う。</p><div class="pgrid">${PETS.map(p => { const o = P[p.id]; const st = RARITY[p.id] || 3; const A = aiOf(p.id); return `<button class="pc ${o ? '' : 'lk'} ${party.includes(p.id) ? 'on' : ''} r${st}" data-id="${p.id}" ${o ? '' : 'disabled'}><img src="${BU()}ui/face_pet_${p.id}.webp" alt=""><span><b>${o ? p.name : '？？？'}</b><i>${stars(st)}</i>${o ? `<small>Lv${o.lv} ・ ${p.role}</small><small class="ds">${A.desc}<br>特技「${A.skill}」</small>` : '<small>まだ出会っていない</small>'}</span></button>`; }).join('')}</div>`}</div>`;
    (el.querySelector('.x') as HTMLElement).onclick = close; el.querySelectorAll('[data-t]').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.t as any; Sfx.play('ui'); draw(); });
    el.querySelectorAll('[data-p]').forEach(b => (b as HTMLElement).onclick = () => pull(+(b as HTMLElement).dataset.p!));
    el.querySelectorAll('.pc[data-id]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.id!; const pt: string[] = (D().party ||= []); const i = pt.indexOf(id); if (i >= 0) pt.splice(i, 1); else { if (pt.length >= 2) pt.shift(); pt.push(id); } Save.write(); Sfx.play('ok'); draw(); });
    const cv = el.querySelector('.galtar canvas') as HTMLCanvasElement | null; if (cv) idleAltar(cv); };
  let stopIdle = () => { };
  const idleAltar = (cv: HTMLCanvasElement) => { stopIdle(); const g = cv.getContext('2d')!; let on = true, t = 0; stopIdle = () => { on = false; }; const f = () => { if (!on || !cv.isConnected) return; t += 1 / 60; g.clearRect(0, 0, 360, 240); circle(g, 180, 150, 80, t, '#8aa8ff', .5); g.fillStyle = 'rgba(160,190,255,.12)'; g.beginPath(); g.ellipse(180, 150, 90, 26, 0, 0, 7); g.fill(); requestAnimationFrame(f); }; f(); };
  const pull = async (n: number) => { const c = n === 1 ? COST1 : COST10; if ((D().stars || 0) < c) { Sfx.play('denied'); return; } D().stars -= c; const res = Array.from({ length: n }, () => roll()); if (n === 10 && !res.some(id => (RARITY[id] || 3) >= 4)) { const pool = PETS.filter(p => (RARITY[p.id] || 3) === 4); res[9] = pool[(Math.random() * pool.length) | 0].id; } // 10回なら★4以上を1つ保証
    const news = res.map(id => grant(id)); Save.write(); stopIdle(); await summonShow(res, news); draw(); };
  const close = () => { stopIdle(); removeEventListener('keydown', key); el.remove(); onClose(); };
  const key = (e: KeyboardEvent) => { if (e.code === 'Escape') close(); }; addEventListener('keydown', key);
  draw();
}
function circle(g: CanvasRenderingContext2D, x: number, y: number, r: number, t: number, col: string, a: number) { g.save(); g.translate(x, y); g.scale(1, .32); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 2; for (const k of [1, .8, .55]) { g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); } g.rotate(t * .6); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(r * .55, 0); g.lineTo(r, 0); g.stroke(); g.fillStyle = col; g.fillRect(r * .85 - 3, -3, 6, 6); } g.rotate(-t * 1.4); g.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI * 2 * 2; g.lineTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); } g.stroke(); g.restore(); }

// 召喚の演出: 魔法陣 → 光が集まる → レア度の色の光柱 → カードがめくれる(★5は虹と揺れ)。タップで早送り・スキップ
function summonShow(ids: string[], news: boolean[]) { return new Promise<void>(res => {
  const top = Math.max(...ids.map(id => RARITY[id] || 3)); const COL = top >= 5 ? '#ffd76a' : top >= 4 ? '#c08aff' : '#7ab8ff';
  const el = document.createElement('div'); el.className = 'summon'; el.innerHTML = `<canvas></canvas><div class="cards"></div><button class="skip">スキップ ▶▶</button>`; document.body.appendChild(el);
  const cv = el.querySelector('canvas') as HTMLCanvasElement; const g = cv.getContext('2d')!; const W = cv.width = innerWidth, H = cv.height = innerHeight; let t = 0, fast = 1, done = false, phase = 0; const parts: { x: number; y: number; vx: number; vy: number; l: number }[] = [];
  Sfx.play('charge'); setTimeout(() => Sfx.play('drone'), 200);
  const frame = () => { if (done) return; t += 1 / 60 * fast; g.fillStyle = 'rgba(4,4,16,.35)'; g.fillRect(0, 0, W, H); const cx = W / 2, cy = H * .62;
    circle(g, cx, cy, Math.min(W, H) * .32 * Math.min(1, t * 1.5), t * (1 + t), COL, Math.min(1, t));
    if (t < 1.8) { for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, r = Math.max(W, H) * .6; parts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * .5, vx: 0, vy: 0, l: 1 }); } }
    g.fillStyle = COL; for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += (cx - p.x) * .06 * fast; p.y += (cy - p.y) * .06 * fast; p.l -= .01 * fast; g.globalAlpha = Math.max(0, p.l); g.fillRect(p.x, p.y, 3, 3); if (p.l <= 0 || Math.hypot(cx - p.x, cy - p.y) < 6) parts.splice(i, 1); } g.globalAlpha = 1;
    if (t > 1.8 && phase === 0) { phase = 1; Sfx.play(top >= 5 ? 'swell' : 'ougi'); if (top >= 5) el.classList.add('shake'); }
    if (phase >= 1) { const k = Math.min(1, (t - 1.8) * 2); const gr = g.createLinearGradient(cx - 80, 0, cx + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, top >= 5 ? `hsla(${(t * 200) % 360},90%,75%,${k})` : COL); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.globalAlpha = k * (1 - Math.max(0, t - 2.6)); g.fillRect(cx - 80, 0, 160, cy); g.globalAlpha = 1; }
    if (t > 2.6 && phase === 1) { phase = 2; reveal(); }
    if (phase < 3) requestAnimationFrame(frame); };
  const reveal = () => { phase = 3; el.classList.add('show'); const box = el.querySelector('.cards') as HTMLElement; box.classList.toggle('one', ids.length === 1);
    ids.forEach((id, i) => { const p = PETS.find(x => x.id === id)!; const st = RARITY[id] || 3; const c = document.createElement('div'); c.className = `card r${st}`; c.innerHTML = `<div class="in"><div class="bk"></div><div class="fr"><img src="${BU()}ui/face_pet_${id}.webp" alt=""><b>${p.name}</b><i>${stars(st)}</i><small>${p.role}</small>${news[i] ? '<em>NEW!</em>' : '<em class="up">Lv UP</em>'}</div></div>`; box.appendChild(c);
      setTimeout(() => { c.classList.add('flip'); Sfx.play(st >= 5 ? 'unlock' : st >= 4 ? 'just' : 'ok'); }, (ids.length === 1 ? 300 : 200 + i * 170) / fast); });
    const ok = document.createElement('button'); ok.className = 'btn gold ok'; ok.textContent = 'OK'; ok.onclick = finish; setTimeout(() => el.appendChild(ok), (400 + ids.length * 170) / fast); };
  const finish = () => { done = true; el.remove(); res(); };
  (el.querySelector('.skip') as HTMLElement).onclick = (e) => { e.stopPropagation(); if (phase < 3) { fast = 8; t = Math.max(t, 2.5); } else finish(); };
  el.addEventListener('pointerdown', () => { fast = 4; });
  requestAnimationFrame(frame); }); }
