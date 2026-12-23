// 挑戦結果・訓練の測定結果: すべて戦闘記録(Combat)の実データから計算して表示する
import type { Session } from '../game/combat';
import { Sfx } from '../engine/audio';
import { PETS } from '../game/data';
import { uiArt } from '../engine/assets';
import { Save } from '../game/save';

export interface RunInfo { kind: string; reason: string; floor: string; room: string; label?: string; prev?: Session | null }
const fmt = (n: number) => n >= 10000 ? (n / 1000).toFixed(1) + 'k' : Math.round(n).toLocaleString();
const tm = (s: number) => `${Math.floor(s / 60)}分${String(Math.floor(s % 60)).padStart(2, '0')}秒`;
const COLS = ['#f2c66a', '#6ab0ff', '#ff7a8a', '#8affb0', '#c89aff', '#ffb06a', '#6ae8e8', '#aab0c8'];
export const whoName = (k: string) => k === 'hero' ? '主人公' : k.startsWith('pet:') ? (PETS.find(p => p.id === k.slice(4))?.name || 'お供') : k;

export function showResults(S: Session, info: RunInfo): Promise<void> { return new Promise(res => {
  const el = document.createElement('div'); el.className = 'results'; document.getElementById('ui')!.appendChild(el);
  const T = Math.max(1, S.time); const avg = S.total / T; const srcs = Object.entries(S.src).filter(([, v]) => v.dmg > 0 || v.uses > 0).sort((a, b) => b[1].dmg - a[1].dmg);
  const whos = Object.entries(S.who).sort((a, b) => b[1].dmg - a[1].dmg); const crit = S.hits ? S.crits / S.hits : 0; const st0 = (S as any).strikes || 0, sh0 = (S as any).strikeHits || 0; const acc = st0 ? Math.min(1, sh0 / st0) : S.attacks ? Math.min(1, S.hits / S.attacks) : 0;
  const reasonCol = info.reason === '敗北' ? '#ff7a8a' : info.reason === '放棄' ? '#c8c8d8' : info.reason === '踏破' || info.reason === 'クリア' ? '#f2c66a' : '#9ad8ff';
  const cmp = (v: number, p?: number) => p === undefined || !info.prev ? '' : `<em class="${v >= p ? 'up' : 'dn'}">${v >= p ? '▲' : '▼'}${fmt(Math.abs(v - p))}</em>`;
  const o = Save.d.outfit || 'base', wp = Save.d.weapon || 'sword', lose = info.reason === '敗北' || info.reason === '放棄';
  el.innerHTML = `<div class="panel fade-in"><div class="rband ${lose ? 'lose' : ''}" style="--c:${reasonCol};--ey:${({ base: 45, knight: 24, mage: 76, kimono: 43, coat: 40, noble: 36 } as any)[o] ?? 40}%"><i class="rays"></i><i class="fig" style="background-image:url(${uiArt(`cut/${o}_${wp}.webp`)})"></i><div class="rt"><small>${new Date(S.date).toLocaleString('ja-JP')}</small><h3>${info.label || '挑戦の結果'}</h3><b class="fl">${info.floor}${info.room ? ' ' + info.room : ''}</b></div><span class="reason">${info.reason}</span></div>
    <div class="rtop">${[['到達', info.floor + (info.room ? ' ' + info.room : '')], ['時間', tm(T)], ['撃破', S.kills + '体'], ['総与ダメージ', fmt(S.total) + cmp(S.total, info.prev?.total)], ['総被ダメージ', fmt(S.taken)], ['平均DPS', fmt(avg) + cmp(avg, info.prev ? info.prev.total / Math.max(1, info.prev.time) : undefined)], ['最大DPS', fmt(S.maxDps) + cmp(S.maxDps, info.prev?.maxDps)], ['会心率', Math.round(crit * 100) + '%'], ['会心ダメージ', fmt(S.critDmg)], ['命中率', Math.round(acc * 100) + '%'], ['攻撃回数', S.attacks + '回']].map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
    <div class="rgrid"><div class="rbox"><h4>ダメージの内訳</h4><canvas class="pie" width="200" height="200"></canvas><div class="leg"></div></div>
      <div class="rbox"><h4>キャラクター別</h4><div class="bars">${whos.map(([k, v], i) => { const p = S.total ? v.dmg / S.total : 0; return `<div class="br"><span>${whoName(k)}</span><i><b style="width:${p * 100}%;background:${COLS[i % 8]}"></b></i><em>${fmt(v.dmg)} (${Math.round(p * 100)}%)</em><small>攻撃${v.attacks} 命中${v.hits} 被ダメ${fmt(v.taken)}</small></div>`; }).join('') || '<p class="dim">記録なし</p>'}</div>
        <h4>通常攻撃と技</h4><div class="ns"><i style="flex:${S.normal || .001}"></i><b style="flex:${S.skill || .001}"></b></div><small>通常攻撃 ${fmt(S.normal)} ・ 技・特性・奥義 ${fmt(S.skill)}</small></div>
      <div class="rbox wide"><h4>DPSの推移</h4><canvas class="line" width="760" height="150"></canvas></div>
      <div class="rbox wide"><h4>技・攻撃ごと</h4><table><tr><th>種類</th><th>総ダメージ</th><th>割合</th><th>使用</th><th>命中</th><th>平均</th><th>最大</th><th>DPS</th></tr>${srcs.map(([k, v]) => `<tr><td>${k}</td><td>${fmt(v.dmg)}</td><td>${S.total ? Math.round(v.dmg / S.total * 100) : 0}%</td><td>${v.uses || '-'}</td><td>${v.hits}</td><td>${fmt(v.hits ? v.dmg / v.hits : 0)}</td><td>${fmt(v.max)}</td><td>${fmt(v.dmg / T)}</td></tr>`).join('')}</table></div></div>
    <div class="rfoot"><button class="btn gold">閉じる</button></div></div>`;
  // 円グラフ
  { const cv = el.querySelector('.pie') as HTMLCanvasElement, g = cv.getContext('2d')!; const top = srcs.filter(([, v]) => v.dmg > 0).slice(0, 7); const rest = srcs.slice(7).reduce((a, [, v]) => a + v.dmg, 0); const parts = [...top.map(([k, v]) => [k, v.dmg] as [string, number]), ...(rest > 0 ? [['その他', rest] as [string, number]] : [])]; let a0 = -Math.PI / 2; const tot = parts.reduce((a, p) => a + p[1], 0) || 1;
    parts.forEach(([, v], i) => { const a1 = a0 + v / tot * Math.PI * 2; g.beginPath(); g.moveTo(100, 100); g.arc(100, 100, 92, a0, a1); g.closePath(); g.fillStyle = COLS[i % 8]; g.fill(); a0 = a1; }); g.beginPath(); g.arc(100, 100, 50, 0, 7); g.fillStyle = '#0c0b1e'; g.fill(); g.fillStyle = '#fff'; g.font = '700 18px sans-serif'; g.textAlign = 'center'; g.fillText(fmt(S.total), 100, 106);
    (el.querySelector('.leg') as HTMLElement).innerHTML = parts.map(([k, v], i) => `<span><i style="background:${COLS[i % 8]}"></i>${k} ${Math.round(v / tot * 100)}%</span>`).join(''); }
  // DPSの推移(3秒平均)
  { const cv = el.querySelector('.line') as HTMLCanvasElement, g = cv.getContext('2d')!; const B = S.buckets; const sm = B.map((_, i) => { let s = 0, n = 0; for (let k = Math.max(0, i - 2); k <= i; k++) { s += B[k]; n++; } return s / n; }); const mx = Math.max(1, ...sm); const W = cv.width, H = cv.height;
    g.strokeStyle = 'rgba(255,255,255,.08)'; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, H * i / 4); g.lineTo(W, H * i / 4); g.stroke(); }
    if (sm.length > 1) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(242,198,106,.45)'); gr.addColorStop(1, 'rgba(242,198,106,0)'); g.beginPath(); g.moveTo(0, H); sm.forEach((v, i) => g.lineTo(i / (sm.length - 1) * W, H - v / mx * (H - 14))); g.lineTo(W, H); g.fillStyle = gr; g.fill(); g.beginPath(); sm.forEach((v, i) => g.lineTo(i / (sm.length - 1) * W, H - v / mx * (H - 14))); g.strokeStyle = '#f2c66a'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#aab'; g.font = '11px sans-serif'; g.fillText(`最大 ${fmt(mx)}/秒`, 6, 12); g.textAlign = 'right'; g.fillText(tm(T), W - 4, H - 4); }
  Sfx.play(info.reason === '敗北' ? 'bossdown' : 'unlock');
  (el.querySelector('.rfoot button') as HTMLElement).onclick = () => { Sfx.play('ok'); el.remove(); res(); };
}); }

// 挑戦の記録の一覧(最近の挑戦を開き直せる)
export function showHistory(list: { s: Session; info: RunInfo }[]) { return new Promise<void>(res => {
  const el = document.createElement('div'); el.className = 'results'; document.getElementById('ui')!.appendChild(el);
  el.innerHTML = `<div class="panel fade-in"><div class="rhead"><h3>挑戦の記録</h3></div><div class="hist">${list.length ? list.map((r, i) => `<button data-i="${i}"><b>${r.info.label || '塔'} ・ ${r.info.floor}</b><span>${r.info.reason}</span><small>${new Date(r.s.date).toLocaleString('ja-JP')} ・ ${fmt(r.s.total)}ダメージ ・ 平均DPS ${fmt(r.s.total / Math.max(1, r.s.time))}</small></button>`).join('') : '<p class="dim">まだ記録がない。</p>'}</div><div class="rfoot"><button class="btn gold" data-a="x">閉じる</button></div></div>`;
  el.querySelectorAll('[data-i]').forEach(b => (b as HTMLElement).onclick = async () => { const r = list[+(b as HTMLElement).dataset.i!]; el.style.display = 'none'; await showResults(r.s, r.info); el.style.display = ''; });
  (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { el.remove(); res(); }; }); }

// 訓練場の測定中の表示
export function dpsOverlay() { const el = document.createElement('div'); el.className = 'dpsov'; el.innerHTML = '<b class="t"></b><div class="g"></div>'; document.getElementById('ui')!.appendChild(el);
  return { el, upd(S: Session, now: number, left: string) { (el.querySelector('.t') as HTMLElement).textContent = left; (el.querySelector('.g') as HTMLElement).innerHTML = [['瞬間DPS', fmt(now)], ['平均DPS', fmt(S.total / Math.max(1, S.time))], ['最大DPS', fmt(S.maxDps)], ['総ダメージ', fmt(S.total)], ['会心率', (S.hits ? Math.round(S.crits / S.hits * 100) : 0) + '%'], ['攻撃回数', String(S.attacks)]].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join(''); }, close() { el.remove(); } }; }
