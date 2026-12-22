// ビルド編成の画面(武器ごと)と、共通の心得の画面。SPの上限の中で付け外しする。
import { Build, STYLES, MODS, DCARDS, PERKS, modsFor } from '../game/build';
import { dodgeOf } from '../game/dodge';
import { Sfx } from '../engine/audio';
import { skillGlyph } from './ui';

const meter = (used: number, cap: number, lv: number, next: number | null, xp: number, label: string) => `<div class="bmeter"><div class="bl"><b>${label}</b><span>Lv ${lv}</span>${next ? `<small>次のLvまで 経験 ${Math.max(0, next - xp)}</small>` : '<small>最大</small>'}</div><div class="bbar"><i style="width:${Math.min(100, used / cap * 100)}%"></i>${Array.from({ length: cap }, (_, i) => `<em style="left:${(i + 1) / cap * 100}%"></em>`).join('')}</div><div class="bn"><b>${used}</b> / ${cap} <small>SP</small></div></div>`;
const card = (o: { id: string; n: string; d: string; cost: number; on: boolean; ok: boolean; attr: string; glyph?: string; sub?: string; col?: string }) => `<button class="bc ${o.on ? 'on' : ''} ${!o.on && !o.ok ? 'ng' : ''}" ${o.attr}="${o.id}" style="--c:${o.col || '#9ad8ff'}">${o.glyph ? `<span class="gl">${o.glyph}</span>` : ''}<span class="bt"><b>${o.n}</b>${o.sub ? `<small class="sub">${o.sub}</small>` : ''}<small>${o.d}</small></span><span class="cost">${o.cost}<small>SP</small></span></button>`;

export function openBuild(host: HTMLElement, w: string, onChange: () => void) {
  let tab = 'sk', pick = 0; const L = Build.lib(w); if (!L) { host.innerHTML = '<p class="dim">この武器はまだ組めない。</p>'; return () => { }; }
  const draw = () => { const o = Build.lo(w); const free = Build.free(w); const D = dodgeOf(w);
    const tabs = [['style', '流派'], ['sk', '技'], ['mod', '改造'], ['trait', '特性'], ['dodge', '回避'], ['ou', '奥義']];
    let body = '';
    if (tab === 'style') body = `<p class="dim">流派は1つ選ぶ(SPは使わない)。通常攻撃と技の性格が変わる。</p><div class="bgrid">${STYLES.map(s => card({ id: s.id, n: s.n, d: s.d, cost: 0, on: o.style === s.id, ok: true, attr: 'data-sty' })).join('')}</div>`;
    if (tab === 'sk') { body = `<div class="bslots">${[0, 1, 2, 3].map(i => { const id = o.sk[i]; const s = id ? L.skills.find(x => x.id === id) : null; return `<button class="bslot ${pick === i ? 'on' : ''}" data-slot="${i}" style="--c:${s?.col || '#555'}"><span class="gl">${s ? skillGlyph(s, s.col) : ''}</span><b>技${i + 1}</b><small>${s ? s.n : '空き'}</small>${s ? `<i data-rm="${i}">外す</i>` : ''}</button>`; }).join('')}</div><p class="dim">枠を選んでから技を押すと入れ替わる。技は4つまで。</p>
      <div class="bgrid">${L.skills.map(s => { const on = o.sk.includes(s.id); const S = Build.skill(w, s.id)!; return card({ id: s.id, n: s.n, d: s.d, sub: `待ち ${S.cd}秒`, cost: s.cost, on, ok: s.cost <= free + (o.sk[pick] ? L.skills.find(x => x.id === o.sk[pick])!.cost : 0), attr: 'data-sk', glyph: skillGlyph(s, s.col), col: s.col }); }).join('')}</div>`; }
    if (tab === 'mod') body = `<p class="dim">装備中の技それぞれに、改造を1つまで付けられる。技の動きそのものが変わる。</p>${o.sk.filter(Boolean).map(id => { const s = L.skills.find(x => x.id === id)!; const cur = o.mods[id]; return `<div class="bmodrow"><div class="bmh" style="--c:${s.col}"><span class="gl">${skillGlyph(s, s.col)}</span><b>${s.n}</b></div><div class="bgrid sm">${modsFor(s.t).map(m => card({ id: id + ':' + m.id, n: m.n, d: m.d, cost: m.cost, on: cur === m.id, ok: m.cost <= free + (cur ? MODS.find(x => x.id === cur)!.cost : 0), attr: 'data-mod', col: s.col })).join('')}</div></div>`; }).join('') || '<p class="dim">先に技を装備しよう。</p>'}`;
    if (tab === 'trait') body = `<p class="dim">この武器だけの特性。何かをきっかけに技が出たり、能力が変わったりする。</p><div class="bgrid">${L.traits.map(t => card({ id: t.id, n: t.n, d: t.d, sub: t.on ? { hit: '当てたとき', final: '3段目', dodge: '回避したとき', kill: '倒したとき', hurt: '受けたとき', skill: '技を使ったとき', hit6: '6回当てるごと' }[t.on] || '' : '常に', cost: t.cost, on: o.traits.includes(t.id), ok: t.cost <= free, attr: 'data-tr' })).join('')}</div>`;
    if (tab === 'dodge') body = `<div class="bdg" style="--c:#${D.col.toString(16).padStart(6, '0')}"><b>${D.name}</b><span>${'◆'.repeat(D.n)} 連続${D.n}回・1回分の回復 ${D.rech}秒・無敵 ${D.inv}秒・硬直 ${D.lag}秒・反撃 ×${D.cmul}</span><small>${D.desc}</small></div><div class="bgrid">${DCARDS.map(c => card({ id: c.id, n: c.n, d: c.d, cost: c.cost, on: o.dodge.includes(c.id), ok: c.cost <= free, attr: 'data-dg' })).join('')}</div>`;
    if (tab === 'ou') body = `<p class="dim">奥義は1つだけ。ゲージがたまったら使える大技。</p><div class="bgrid">${L.ougi.map(u => card({ id: u.id, n: u.name, d: u.d, cost: u.cost, on: o.ou === u.id, ok: u.cost <= free + (o.ou ? 6 : 0), attr: 'data-ou', glyph: skillGlyph({ k: 'ougi' }, u.col), col: u.col })).join('')}</div>`;
    host.innerHTML = `<div class="build">${meter(Build.used(w), Build.wcap(w), Build.wlv(w), Build.nextW(w), Build.wxp(w), 'この武器のSP')}<div class="btabs">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div><div class="bbody">${body}</div></div>`;
    const ng = () => { Sfx.play('denied'); host.querySelector('.bmeter')?.classList.add('shake'); setTimeout(() => host.querySelector('.bmeter')?.classList.remove('shake'), 400); };
    const ok = () => { Sfx.play('ok'); onChange(); draw(); };
    host.querySelectorAll('[data-tab]').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.tab!; Sfx.play('ui'); draw(); });
    host.querySelectorAll('[data-sty]').forEach(b => (b as HTMLElement).onclick = () => { Build.setStyle(w, (b as HTMLElement).dataset.sty!); ok(); });
    host.querySelectorAll('[data-slot]').forEach(b => (b as HTMLElement).onclick = (e) => { const rm = (e.target as HTMLElement).dataset.rm; if (rm !== undefined) { Build.setSkill(w, +rm, null); ok(); return; } pick = +(b as HTMLElement).dataset.slot!; Sfx.play('ui'); draw(); });
    host.querySelectorAll('[data-sk]').forEach(b => (b as HTMLElement).onclick = () => { if (Build.setSkill(w, pick, (b as HTMLElement).dataset.sk!)) { pick = (pick + 1) % 4; ok(); } else ng(); });
    host.querySelectorAll('[data-mod]').forEach(b => (b as HTMLElement).onclick = () => { const [sid, mid] = (b as HTMLElement).dataset.mod!.split(':'); Build.setMod(w, sid, mid) ? ok() : ng(); });
    host.querySelectorAll('[data-tr]').forEach(b => (b as HTMLElement).onclick = () => Build.toggle(w, 'trait', (b as HTMLElement).dataset.tr!) ? ok() : ng());
    host.querySelectorAll('[data-dg]').forEach(b => (b as HTMLElement).onclick = () => Build.toggle(w, 'dodge', (b as HTMLElement).dataset.dg!) ? ok() : ng());
    host.querySelectorAll('[data-ou]').forEach(b => (b as HTMLElement).onclick = () => Build.toggle(w, 'ougi', (b as HTMLElement).dataset.ou!) ? ok() : ng()); };
  draw(); return () => { };
}

export function openPerks(onClose: () => void) {
  const el = document.createElement('div'); el.className = 'perks'; document.getElementById('ui')!.appendChild(el);
  const draw = () => { const P = Save_perks(); const used = Build.cused(), cap = Build.ccap();
    el.innerHTML = `<div class="panel fade-in"><div class="phead"><h3>心得 <small>どの武器でも効く共通の力。共通SPの上限の中で選ぶ(いつでも付け替えられる)</small></h3><button class="x">✕</button></div>${meter(used, cap, Build.clv(), Build.nextC(), Build.cxp(), '共通のSP')}<div class="bgrid">${PERKS.map(p => card({ id: p.id, n: p.n, d: p.d, cost: p.cost, on: P.includes(p.id), ok: used + p.cost <= cap, attr: 'data-pk', col: p.tag?.startsWith('pet') || p.id.startsWith('p_pet') ? '#ffc86a' : '#9ad8ff' })).join('')}</div></div>`;
    el.querySelectorAll('[data-pk]').forEach(b => (b as HTMLElement).onclick = () => { if (Build.togglePerk((b as HTMLElement).dataset.pk!)) { Sfx.play('ok'); draw(); (window as any).GAME?.W?.hero?.refresh(); } else { Sfx.play('denied'); el.querySelector('.bmeter')?.classList.add('shake'); setTimeout(() => el.querySelector('.bmeter')?.classList.remove('shake'), 400); } });
    (el.querySelector('.x') as HTMLElement).onclick = close; };
  const key = (e: KeyboardEvent) => { if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); close(); } }; addEventListener('keydown', key);
  const close = () => { removeEventListener('keydown', key); el.remove(); onClose(); };
  draw(); return close;
}
import { Save } from '../game/save';
function Save_perks() { return (Save.d.perks ||= []); }
