import { uiArt } from '../engine/assets';
const UIA = uiArt(''), UIP = uiArt('face_').replace('face_', '');
// 挑戦ごとにランダムで決まるお供の「選ばれ方」の演出。光の色はその子の色。
import { PETS } from '../game/data';
import { aiOf } from '../game/companion';
import { Save } from '../game/save';
import { Sfx } from '../engine/audio';

const BU = () => import.meta.env.BASE_URL;

// 挑戦のはじめに、塔がお供を一匹選ぶ(どの子も同じ確率。格付けはしない)
export function roll(): string { return PETS[(Math.random() * PETS.length) | 0].id; }
// 選ばれたお供を見せる演出。初めて会った子には「はじめまして」を出す
export function revealPet(id: string) { const isNew = !Save.d.petsMet.includes(id); if (isNew) { Save.d.petsMet.push(id); Save.write(); } return summonShow([id], [isNew]); }
function circle(g: CanvasRenderingContext2D, x: number, y: number, r: number, t: number, col: string, a: number) { g.save(); g.translate(x, y); g.scale(1, .32); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 2; for (const k of [1, .8, .55]) { g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); } g.rotate(t * .6); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(r * .55, 0); g.lineTo(r, 0); g.stroke(); g.fillStyle = col; g.fillRect(r * .85 - 3, -3, 6, 6); } g.rotate(-t * 1.4); g.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI * 2 * 2; g.lineTo(Math.cos(a) * r * .55, Math.sin(a) * r * .55); } g.stroke(); g.restore(); }

// 選ばれる演出: 魔法陣 → 光が集まる → その子の色の光柱 → カードがめくれる。タップで早送り・スキップ
function summonShow(ids: string[], news: boolean[]) { return new Promise<void>(res => {
  const top = 0; const COL = PETS.find(x => x.id === ids[0])?.col || '#7ab8ff'; // 光の色はその子の色
  const el = document.createElement('div'); el.className = 'summon'; el.innerHTML = `<canvas></canvas><div class="scap">塔が、この挑戦のお供を選んでいる……</div><div class="cards"></div><button class="skip">スキップ ▶▶</button>`; document.body.appendChild(el);
  const cv = el.querySelector('canvas') as HTMLCanvasElement; const g = cv.getContext('2d')!; const W = cv.width = innerWidth, H = cv.height = innerHeight; let t = 0, fast = 1, done = false, phase = 0; const parts: { x: number; y: number; vx: number; vy: number; l: number }[] = [];
  Sfx.play('gacha'); setTimeout(() => Sfx.play('charge'), 200);
  let last = performance.now(); const frame = () => { if (done) return; const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt * fast; g.fillStyle = 'rgba(4,4,16,.35)'; g.fillRect(0, 0, W, H); const cx = W / 2, cy = H * .62;
    circle(g, cx, cy, Math.min(W, H) * .32 * Math.min(1, t * 1.5), t * (1 + t), COL, Math.min(1, t));
    if (t < 1.8) { for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, r = Math.max(W, H) * .6; parts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * .5, vx: 0, vy: 0, l: 1 }); } }
    g.fillStyle = COL; for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += (cx - p.x) * .06 * fast; p.y += (cy - p.y) * .06 * fast; p.l -= .01 * fast; g.globalAlpha = Math.max(0, p.l); g.fillRect(p.x, p.y, 3, 3); if (p.l <= 0 || Math.hypot(cx - p.x, cy - p.y) < 6) parts.splice(i, 1); } g.globalAlpha = 1;
    if (t > 1.8 && phase === 0) { phase = 1; Sfx.play(top >= 5 ? 'reveal' : 'just'); if (top >= 5) el.classList.add('shake'); }
    if (phase >= 1) { const k = Math.min(1, (t - 1.8) * 2); const gr = g.createLinearGradient(cx - 80, 0, cx + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, top >= 5 ? `hsla(${(t * 200) % 360},90%,75%,${k})` : COL); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.globalAlpha = k * (1 - Math.max(0, t - 2.6)); g.fillRect(cx - 80, 0, 160, cy); g.globalAlpha = 1; }
    if (t > 2.6 && phase === 1) { phase = 2; reveal(); }
    if (phase < 3) requestAnimationFrame(frame); };
  const reveal = () => { phase = 3; el.classList.add('show'); (el.querySelector('.scap') as HTMLElement).textContent = 'この挑戦のお供が決まった'; const box = el.querySelector('.cards') as HTMLElement; box.classList.toggle('one', ids.length === 1);
    ids.forEach((id, i) => { const p = PETS.find(x => x.id === id)!; const st = 3; const c = document.createElement('div'); c.className = 'card'; c.style.setProperty('--pc', p.col); c.innerHTML = `<div class="in"><div class="bk"></div><div class="fr"><img src="${UIP}face_pet_${id}.webp" alt=""><b>${p.name}</b><i>${p.role}</i><small>得意技「${aiOf(id).skill}」</small>${news[i] ? '<em>はじめまして!</em>' : '<em class="up">また会えたね</em>'}</div></div>`; box.appendChild(c);
      setTimeout(() => { c.classList.add('flip'); Sfx.play(st >= 5 ? 'reveal' : st >= 4 ? 'just' : 'coin'); }, (ids.length === 1 ? 300 : 200 + i * 170) / fast); });
    const ok = document.createElement('button'); ok.className = 'btn gold ok'; ok.textContent = 'OK'; ok.onclick = finish; setTimeout(() => el.appendChild(ok), (400 + ids.length * 170) / fast); };
  const finish = () => { done = true; el.remove(); res(); };
  (el.querySelector('.skip') as HTMLElement).onclick = (e) => { e.stopPropagation(); if (phase < 3) { fast = 8; t = Math.max(t, 2.5); } else finish(); };
  el.addEventListener('pointerdown', () => { fast = 4; });
  requestAnimationFrame(frame); }); }
