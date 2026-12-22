// ビルドの画面(武器ごと)と、共通の心得の画面。
// SPは武器Lv/キャラLvが上がるたびに獲得し、それを使って技・特性・改造・回避の型・奥義を「覚える」。
// 獲得できるSPの総量には上限があり、上限=覚えられるもの全部の合計なので、取れない技は出ない。覚えた技の付け替えは自由。
import { Build, STYLES, MODS, DCARDS, PERKS, modsFor } from '../game/build';
import { dodgeOf } from '../game/dodge';
import { Sfx } from '../engine/audio';
import { skillGlyph } from './ui';
import { Save } from '../game/save';

const meter = (free: number, used: number, earn: number, max: number, lv: number, next: number | null, xp: number, label: string) => `<div class="bmeter"><div class="bl"><b>${label}</b><span>Lv ${lv}</span>${next ? `<small>次のLvまで 経験 ${Math.max(0, next - xp)}</small>` : '<small>最大</small>'}</div><div class="bbar"><i class="ear" style="width:${max ? earn / max * 100 : 0}%"></i><i style="width:${max ? Math.min(earn, used) / max * 100 : 0}%"></i></div><div class="bn"><span class="fr">残り <b>${free}</b><small>SP</small></span><small>獲得 ${earn} / 総上限 ${max}</small></div><button class="brs">覚え直す</button></div>`;
// st: 'have'=覚えた 'eq'=付けている 'can'=覚えられる 'ng'=SP不足
const card = (o: { id: string; n: string; d: string; cost: number; st: 'eq' | 'have' | 'can' | 'ng'; attr: string; glyph?: string; sub?: string; col?: string }) => `<button class="bc st-${o.st} ${o.st === 'eq' ? 'on' : ''} ${o.st === 'ng' ? 'ng' : ''}" ${o.attr}="${o.id}" style="--c:${o.col || '#9ad8ff'}">${o.glyph ? `<span class="gl">${o.glyph}</span>` : ''}<span class="bt"><b>${o.n}</b>${o.sub ? `<small class="sub">${o.sub}</small>` : ''}<small>${o.d}</small></span><span class="cost">${o.st === 'eq' ? '<em>使用中</em>' : o.st === 'have' ? '<em>習得済</em>' : `${o.cost}<small>SP</small>`}</span></button>`;

export function openBuild(host: HTMLElement, w: string, onChange: () => void) {
  (window as any).TUT?.ev('build'); let tab = 'sk', pick = 0; const L = Build.lib(w); if (!L) { host.innerHTML = '<p class="dim">この武器はまだ組めない。</p>'; return () => { }; }
  const draw = () => { const o: any = Build.lo(w); const free = Build.free(w); const D = dodgeOf(w);
    const stOf = (kind: string, id: string, eq: boolean) => eq ? 'eq' : Build.has(w, kind, id) ? 'have' : Build.costOf(w, kind, id) <= free ? 'can' : 'ng';
    const tabs = [['style', '流派'], ['sk', '技'], ['mod', '改造'], ['trait', '特性'], ['dodge', '回避'], ['ou', '奥義']];
    let body = '';
    if (tab === 'style') body = `<p class="dim">流派は1つ選ぶ(SPは使わない・いつでも変えられる)。通常攻撃と技の性格が変わる。</p><div class="bgrid">${STYLES.map(s => card({ id: s.id, n: s.n, d: s.d, cost: 0, st: o.style === s.id ? 'eq' : 'have', attr: 'data-sty' })).join('')}</div>`;
    if (tab === 'sk') { body = `<div class="bslots">${[0, 1, 2, 3].map(i => { const id = o.sk[i]; const s = id ? L.skills.find(x => x.id === id) : null; return `<button class="bslot ${pick === i ? 'on' : ''}" data-slot="${i}" style="--c:${s?.col || '#555'}"><span class="gl">${s ? skillGlyph(s, s.col) : ''}</span><b>技${i + 1}</b><small>${s ? s.n : '空き'}</small>${s ? `<i data-rm="${i}">外す</i>` : ''}</button>`; }).join('')}</div><p class="dim">まだ覚えていない技はSPを使って覚える。覚えた技は、枠を選んでから押すと自由に付け替えられる(4つまで)。</p>
      <div class="bgrid">${L.skills.map(s => { const S = Build.skill(w, s.id)!; return card({ id: s.id, n: s.n, d: s.d, sub: `待ち ${S.cd}秒`, cost: Build.costOf(w, 'sk', s.id), st: stOf('sk', s.id, o.sk.includes(s.id)) as any, attr: 'data-sk', glyph: skillGlyph(s, s.col), col: s.col }); }).join('')}</div>`; }
    if (tab === 'mod') body = `<p class="dim">改造は一度覚えれば、付けている技それぞれに1つずつ付けられる。技の動きそのものが変わる。</p><div class="bgrid sm">${Build.modList(w).map(m => card({ id: '_:' + m.id, n: m.n, d: m.d, cost: m.cost, st: stOf('mod', m.id, false) as any, attr: 'data-mod' })).join('')}</div>${o.sk.filter(Boolean).map((id: string) => { const s = L.skills.find(x => x.id === id)!; const cur = o.mods[id]; const ok = modsFor(s.t).filter(m => o.lm.includes(m.id)); return `<div class="bmodrow"><div class="bmh" style="--c:${s.col}"><span class="gl">${skillGlyph(s, s.col)}</span><b>${s.n}</b></div><div class="bgrid sm">${ok.length ? ok.map(m => card({ id: id + ':' + m.id, n: m.n, d: m.d, cost: 0, st: cur === m.id ? 'eq' : 'have', attr: 'data-mod', col: s.col })).join('') : '<p class="dim">この技に付けられる改造をまだ覚えていない。</p>'}</div></div>`; }).join('')}`;
    if (tab === 'trait') body = `<p class="dim">この武器だけの特性。覚えるとずっと効く。</p><div class="bgrid">${L.traits.map(t => card({ id: t.id, n: t.n, d: t.d, sub: t.on ? ({ hit: '当てたとき', final: '3段目', dodge: '回避したとき', kill: '倒したとき', hurt: '受けたとき', skill: '技を使ったとき', hit6: '6回当てるごと' } as any)[t.on] || '' : '常に', cost: t.cost, st: (Build.has(w, 'tr', t.id) ? 'eq' : t.cost <= free ? 'can' : 'ng'), attr: 'data-tr' })).join('')}</div>`;
    if (tab === 'dodge') body = `<div class="bdg" style="--c:#${D.col.toString(16).padStart(6, '0')}"><b>${D.name}</b><span>${'◆'.repeat(D.n)} 連続${D.n}回・1回分の回復 ${D.rech}秒・無敵 ${D.inv}秒・硬直 ${D.lag}秒・反撃 ×${D.cmul}</span><small>${D.desc}</small></div><div class="bgrid">${DCARDS.map(c => card({ id: c.id, n: c.n, d: c.d, cost: c.cost, st: (Build.has(w, 'dg', c.id) ? 'eq' : c.cost <= free ? 'can' : 'ng'), attr: 'data-dg' })).join('')}</div>`;
    if (tab === 'ou') body = `<p class="dim">奥義は覚えたものの中から1つを使う。ゲージがたまったら使える大技。</p><div class="bgrid">${L.ougi.map(u => card({ id: u.id, n: u.name, d: u.d, cost: u.cost, st: stOf('ou', u.id, o.ou === u.id) as any, attr: 'data-ou', glyph: skillGlyph({ k: 'ougi' }, u.col), col: u.col })).join('')}</div>`;
    host.innerHTML = `<div class="build">${meter(free, Build.used(w), Build.wearn(w), Build.wmax(w), Build.wlv(w), Build.nextW(w), Build.wxp(w), 'この武器のSP')}<div class="btabs">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}</div><div class="bbody">${body}</div></div>`;
    const ng = () => { Sfx.play('denied'); host.querySelector('.bmeter')?.classList.add('shake'); setTimeout(() => host.querySelector('.bmeter')?.classList.remove('shake'), 400); };
    const ok = (learned = false) => { Sfx.play(learned ? 'unlock' : 'ok'); onChange(); draw(); };
    const learnOr = (kind: any, id: string, then: () => void) => { if (Build.has(w, kind, id)) { then(); ok(); return; } Build.learn(w, kind, id) ? ok(true) : ng(); };
    (host.querySelector('.brs') as HTMLElement).onclick = () => { if (!confirm('最初の技以外を忘れて、使ったSPを全部戻す?')) return; Build.reset(w); ok(); };
    host.querySelectorAll('[data-tab]').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.tab!; Sfx.play('ui'); draw(); });
    host.querySelectorAll('[data-sty]').forEach(b => (b as HTMLElement).onclick = () => { Build.setStyle(w, (b as HTMLElement).dataset.sty!); ok(); });
    host.querySelectorAll('[data-slot]').forEach(b => (b as HTMLElement).onclick = (e) => { const rm = (e.target as HTMLElement).dataset.rm; if (rm !== undefined) { Build.setSkill(w, +rm, null); ok(); return; } pick = +(b as HTMLElement).dataset.slot!; Sfx.play('ui'); draw(); });
    host.querySelectorAll('[data-sk]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.sk!; learnOr('sk', id, () => { Build.setSkill(w, pick, id); pick = (pick + 1) % 4; }); });
    host.querySelectorAll('[data-mod]').forEach(b => (b as HTMLElement).onclick = () => { const [sid, mid] = (b as HTMLElement).dataset.mod!.split(':'); if (sid === '_') { Build.has(w, 'mod', mid) ? Sfx.play('ui') : Build.learn(w, 'mod', mid) ? ok(true) : ng(); return; } Build.setMod(w, sid, mid) ? ok() : ng(); });
    host.querySelectorAll('[data-tr]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.tr!; Build.has(w, 'tr', id) ? Sfx.play('ui') : Build.learn(w, 'tr', id) ? ok(true) : ng(); });
    host.querySelectorAll('[data-dg]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.dg!; Build.has(w, 'dg', id) ? Sfx.play('ui') : Build.learn(w, 'dg', id) ? ok(true) : ng(); });
    host.querySelectorAll('[data-ou]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.ou!; learnOr('ou', id, () => Build.setOugi(w, id)); }); };
  draw(); return () => { };
}

export function openPerks(onClose: () => void) {
  (window as any).TUT?.ev('perks'); const el = document.createElement('div'); el.className = 'perks'; document.getElementById('ui')!.appendChild(el);
  const draw = () => { const P = (Save.d.perks ||= []); const used = Build.cused(), earn = Build.cearn(), free = Math.max(0, earn - used);
    el.innerHTML = `<div class="panel fade-in"><div class="phead"><h3>心得 <small>どの武器でも効く共通の力。キャラLvで得た共通SPで覚える(覚えたらずっと効く)</small></h3><button class="x">✕</button></div>${meter(free, used, earn, Build.cmax(), Build.clv(), Build.nextC(), Build.cxp(), '共通のSP')}<div class="bgrid">${PERKS.map(p => card({ id: p.id, n: p.n, d: p.d, cost: p.cost, st: P.includes(p.id) ? 'eq' : p.cost <= free ? 'can' : 'ng', attr: 'data-pk', col: p.tag?.startsWith('pet') ? '#ffc86a' : '#9ad8ff' })).join('')}</div></div>`;
    el.querySelectorAll('[data-pk]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.pk!; if (P.includes(id)) { Sfx.play('ui'); return; } if (Build.learnPerk(id)) { Sfx.play('unlock'); draw(); (window as any).GAME?.W?.hero?.refresh(); } else { Sfx.play('denied'); el.querySelector('.bmeter')?.classList.add('shake'); setTimeout(() => el.querySelector('.bmeter')?.classList.remove('shake'), 400); } });
    (el.querySelector('.brs') as HTMLElement).onclick = () => { if (!confirm('覚えた心得を全部忘れて、共通SPを戻す?')) return; Build.resetPerks(); Sfx.play('ok'); draw(); (window as any).GAME?.W?.hero?.refresh(); };
    (el.querySelector('.x') as HTMLElement).onclick = close; };
  const key = (e: KeyboardEvent) => { if (e.code === 'Escape' || e.code === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); close(); } }; addEventListener('keydown', key, true);
  const close = () => { removeEventListener('keydown', key, true); el.remove(); onClose(); };
  draw(); return close;
}
