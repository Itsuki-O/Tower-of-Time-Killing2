// 挑戦結果・訓練の測定結果: すべて戦闘記録(Combat)の実データから計算して表示する
import type { Session } from '../game/combat';
import { Sfx } from '../engine/audio';
import { PETS } from '../game/data';
import { uiArt } from '../engine/assets';
import { Save } from '../game/save';
import { screen } from './kit';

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
  const o = Save.d.outfit || 'base', wp = Save.d.weapon || 'sword', lose = info.reason === '敗北' || info.reason === '放棄'; let k0 = 0; const row = (k: string, v: string, big = false) => `<div class="${big ? 'big' : ''}" style="--i:${k0++}"><dt>${k}</dt><dd>${v}</dd></div>`;
  el.innerHTML = `<div class="rs ${lose ? 'lose' : ''}" style="--c:${reasonCol}"><section class="fg"><img src="${uiArt(`cut/${o}_${wp}.webp`)}" alt=""><div class="rt"><small>${info.label || '挑戦の結果'}</small><h2>${info.reason}</h2><b>${info.floor}${info.room ? ' ' + info.room : ''}</b><time>${new Date(S.date).toLocaleString('ja-JP')}</time></div></section>
    <section class="dt"><nav>${[['a', '成績'], ['b', '内訳'], ['c', '流れ'], ['d', '技ごと']].map(([k, n], i) => `<button data-t="${k}" class="${i ? '' : 'on'}">${n}</button>`).join('')}</nav><div class="pg on" data-p="a"><dl>${row('時間', tm(T), true)}${row('撃破', S.kills + '体', true)}${row('与えたダメージ', fmt(S.total) + cmp(S.total, info.prev?.total), true)}${row('平均DPS', fmt(avg) + cmp(avg, info.prev ? info.prev.total / Math.max(1, info.prev.time) : undefined), true)}${row('最大DPS', fmt(S.maxDps) + cmp(S.maxDps, info.prev?.maxDps))}${row('受けたダメージ', fmt(S.taken))}${row('会心率', Math.round(crit * 100) + '%')}${row('会心ダメージ', fmt(S.critDmg))}${row('命中率', Math.round(acc * 100) + '%')}${row('攻撃回数', S.attacks + '回')}</dl></div>
      <div class="pg" data-p="b"><div class="two"><div><canvas class="pie" width="200" height="200"></canvas><div class="leg"></div></div><div><div class="bars">${whos.map(([k, v], i) => { const p = S.total ? v.dmg / S.total : 0; return `<div class="br"><span>${whoName(k)}</span><em>${fmt(v.dmg)}(${Math.round(p * 100)}%)</em><i><b style="width:${p * 100}%;background:${COLS[i % 8]}"></b></i><small>攻撃 ${v.attacks} ・ 命中 ${v.hits} ・ 受けた ${fmt(v.taken)}</small></div>`; }).join('') || '<p class="dim">記録なし</p>'}</div><div class="ns"><i style="flex:${S.normal || .001}"></i><b style="flex:${S.skill || .001}"></b></div><small>通常攻撃 ${fmt(S.normal)} ・ 技と奥義 ${fmt(S.skill)}</small></div></div></div>
      <div class="pg" data-p="c"><canvas class="line" width="760" height="260"></canvas></div>
      <div class="pg" data-p="d"><table><tr><th>種類</th><th>合計</th><th>割合</th><th>使用</th><th>命中</th><th>最大</th></tr>${srcs.map(([k, v]) => `<tr><td>${k}</td><td>${fmt(v.dmg)}</td><td>${S.total ? Math.round(v.dmg / S.total * 100) : 0}%</td><td>${v.uses || '-'}</td><td>${v.hits}</td><td>${fmt(v.max)}</td></tr>`).join('')}</table></div>
      <footer class="rfoot"><button class="btn gold">閉じる</button></footer></section></div>`;
  el.querySelectorAll('nav [data-t]').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.t; Sfx.play('tab'); el.querySelectorAll('nav [data-t]').forEach(x => x.classList.toggle('on', x === b)); el.querySelectorAll('.pg').forEach(p => p.classList.toggle('on', (p as HTMLElement).dataset.p === k)); });
  const kd = (e: KeyboardEvent) => { if (['Enter', 'Escape', 'Space'].includes(e.code)) { e.preventDefault(); e.stopImmediatePropagation(); (el.querySelector('.rfoot button') as HTMLElement).click(); } }; setTimeout(() => { if (el.isConnected) addEventListener('keydown', kd, true); }, 500);
  // 円グラフ
  { const cv = el.querySelector('.pie') as HTMLCanvasElement, g = cv.getContext('2d')!; const top = srcs.filter(([, v]) => v.dmg > 0).slice(0, 7); const rest = srcs.slice(7).reduce((a, [, v]) => a + v.dmg, 0); const parts = [...top.map(([k, v]) => [k, v.dmg] as [string, number]), ...(rest > 0 ? [['その他', rest] as [string, number]] : [])]; let a0 = -Math.PI / 2; const tot = parts.reduce((a, p) => a + p[1], 0) || 1;
    parts.forEach(([, v], i) => { const a1 = a0 + v / tot * Math.PI * 2; g.beginPath(); g.moveTo(100, 100); g.arc(100, 100, 92, a0, a1); g.closePath(); g.fillStyle = COLS[i % 8]; g.fill(); a0 = a1; }); g.beginPath(); g.arc(100, 100, 50, 0, 7); g.fillStyle = '#10131f'; g.fill(); g.fillStyle = '#fff'; g.font = '18px DotGothic16,sans-serif'; g.textAlign = 'center'; g.fillText(fmt(S.total), 100, 106);
    (el.querySelector('.leg') as HTMLElement).innerHTML = parts.map(([k, v], i) => `<span><i style="background:${COLS[i % 8]}"></i>${k} ${Math.round(v / tot * 100)}%</span>`).join(''); }
  // DPSの推移(3秒平均)
  { const cv = el.querySelector('.line') as HTMLCanvasElement, g = cv.getContext('2d')!; const B = S.buckets; const sm = B.map((_, i) => { let s = 0, n = 0; for (let k = Math.max(0, i - 2); k <= i; k++) { s += B[k]; n++; } return s / n; }); const mx = Math.max(1, ...sm); const W = cv.width, H = cv.height;
    g.strokeStyle = 'rgba(255,255,255,.08)'; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, H * i / 4); g.lineTo(W, H * i / 4); g.stroke(); }
    if (sm.length > 1) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(242,198,106,.45)'); gr.addColorStop(1, 'rgba(242,198,106,0)'); g.beginPath(); g.moveTo(0, H); sm.forEach((v, i) => g.lineTo(i / (sm.length - 1) * W, H - v / mx * (H - 14))); g.lineTo(W, H); g.fillStyle = gr; g.fill(); g.beginPath(); sm.forEach((v, i) => g.lineTo(i / (sm.length - 1) * W, H - v / mx * (H - 14))); g.strokeStyle = '#f2c66a'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#aab'; g.font = '13px DotGothic16,sans-serif'; g.fillText(`最大 ${fmt(mx)}/秒`, 6, 12); g.textAlign = 'right'; g.fillText(tm(T), W - 4, H - 4); }
  Sfx.play(info.reason === '敗北' ? 'dead' : 'clear');
  (el.querySelector('.rfoot button') as HTMLElement).onclick = () => { Sfx.play('ok'); removeEventListener('keydown', kd, true); el.remove(); res(); };
}); }

// 挑戦の記録の一覧(最近の挑戦を開き直せる)
export function showHistory(list: { s: Session; info: RunInfo }[]) { return new Promise<void>(res => { const s = screen({ title: '挑戦の記録', sub: `最近の${list.length}回`, onClose: () => res() }); s.body.innerHTML = `<div class="hist">${list.length ? list.map((r, i) => `<button class="mrow" data-i="${i}"><b>${r.info.label || '塔'} ・ ${r.info.floor}</b><em class="${r.info.reason === '敗北' ? 'ng' : ''}">${r.info.reason}</em><small>${new Date(r.s.date).toLocaleString('ja-JP')} ・ ${fmt(r.s.total)}ダメージ ・ 平均DPS ${fmt(r.s.total / Math.max(1, r.s.time))}</small></button>`).join('') : '<p class="dim">まだ記録がない。塔に挑むと、ここに残る。</p>'}</div>`;
  s.body.querySelectorAll('[data-i]').forEach(b => (b as HTMLElement).onclick = async () => { const r = list[+(b as HTMLElement).dataset.i!]; Sfx.play('ok'); s.el.style.display = 'none'; await showResults(r.s, r.info); s.el.style.display = ''; }); }); }

// 訓練場の測定中の表示
export function dpsOverlay() { const el = document.createElement('div'); el.className = 'dpsov'; el.innerHTML = '<b class="t"></b><div class="g"></div>'; document.getElementById('ui')!.appendChild(el);
  return { el, upd(S: Session, now: number, left: string) { (el.querySelector('.t') as HTMLElement).textContent = left; (el.querySelector('.g') as HTMLElement).innerHTML = [['瞬間DPS', fmt(now)], ['平均DPS', fmt(S.total / Math.max(1, S.time))], ['最大DPS', fmt(S.maxDps)], ['総ダメージ', fmt(S.total)], ['会心率', (S.hits ? Math.round(S.crits / S.hits * 100) : 0) + '%'], ['攻撃回数', String(S.attacks)]].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join(''); }, close() { el.remove(); } }; }
