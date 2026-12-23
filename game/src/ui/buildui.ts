// 武器のビルド画面: 「ツリー」(SPでノードを覚える)と「編成」(覚えた技・奥義・流派・改造の付け替え。SPは使わない)。
// 共通の強化は Tab キーで開く星図「星脈の回路」(ui/tree.ts)。
import { Build, modsFor } from '../game/build';
import { dodgeOf } from '../game/dodge';
import { Sfx } from '../engine/audio';
import { skillGlyph } from './ui';
import { openBook } from './wbook';
import { openCircuit } from './circuit';
import { ensureStone } from './pick';

const meter = (free: number, used: number, earn: number, max: number, label: string) => `<div class="bmeter"><div class="bl"><b>${label}</b><small>挑戦ごとに0から</small></div><div class="bbar"><i class="ear" style="width:${max ? earn / max * 100 : 0}%"></i><i style="width:${max ? Math.min(earn, used) / max * 100 : 0}%"></i></div><div class="bn"><span class="fr">残り <b>${free}</b><small>SP</small></span><small>この挑戦の獲得 ${earn} / 総上限 ${max}</small></div><button class="brs">覚え直す</button></div>`;
const card = (o: { id: string; n: string; d: string; cost: number; st: 'eq' | 'have' | 'can' | 'ng'; attr: string; glyph?: string; sub?: string; col?: string }) => `<button class="bc st-${o.st} ${o.st === 'eq' ? 'on' : ''} ${o.st === 'ng' ? 'ng' : ''}" ${o.attr}="${o.id}" style="--c:${o.col || '#9ad8ff'}">${o.glyph ? `<span class="gl">${o.glyph}</span>` : ''}<span class="bt"><b>${o.n}</b>${o.sub ? `<small class="sub">${o.sub}</small>` : ''}<small>${o.d}</small></span><span class="cost">${o.st === 'eq' ? '<em>使用中</em>' : o.st === 'have' ? '<em>習得済</em>' : `${o.cost}<small>SP</small>`}</span></button>`;

export function openBuild(host: HTMLElement, w: string, onChange: () => void, only = '') {
  (window as any).TUT?.ev('build'); ensureStone(); let tab = only || 'tree', pick = 0; let closeBook: () => void = () => { }; const L = Build.lib(w); if (!L) { host.innerHTML = '<p class="dim">この武器はまだ組めない。</p>'; return () => { }; }
  host.innerHTML = `<div class="build"><div class="bmh0"></div><div class="btabs" ${only ? 'style="display:none"' : ''}><button data-tab="tree">ツリー</button><button data-tab="lo">編成</button></div><div class="bbody"></div></div>`;
  const mh = host.querySelector('.bmh0') as HTMLElement, bb = host.querySelector('.bbody') as HTMLElement;
  const ng = () => { Sfx.play('denied'); host.querySelector('.bmeter')?.classList.add('shake'); setTimeout(() => host.querySelector('.bmeter')?.classList.remove('shake'), 400); };
  const head = () => { mh.innerHTML = meter(Build.free(w), Build.used(w), Build.wearn(w), Build.wmax(w), 'この武器のSP');
    (mh.querySelector('.brs') as HTMLElement).onclick = () => { if (!confirm('はじめから覚えているもの以外を忘れて、使ったSPを全部戻す?')) return; Build.reset(w); Sfx.play('ok'); onChange(); show(); }; };
  const changed = () => { head(); onChange(); };
  const lo = () => { const o: any = Build.lo(w); const D = dodgeOf(w); const learned = L.skills.filter(s => Build.owned(w, s.id)); const ous = L.ougi.filter(u => Build.owned(w, u.id)); const mods = Build.mods(w);
    const stys = Build.tree(w)!.nodes.filter(n => n.k === 'style');
    bb.innerHTML = `<h5 class="bh">流派</h5><div class="bgrid sm">${stys.map(n => { const ow = Build.owned(w, n.id); return card({ id: n.ref!, n: n.n, d: ow ? n.d : 'ツリーの「流派」の枝で覚えると選べる。', cost: n.cost, st: o.style === n.ref ? 'eq' : ow ? 'have' : 'ng', attr: 'data-sty', col: '#ffcf7a' }); }).join('')}</div>
      <h5 class="bh">技(4つまで)</h5><div class="bslots">${[0, 1, 2, 3].map(i => { const id = o.sk[i]; const s = id ? L.skills.find(x => x.id === id) : null; return `<button class="bslot ${pick === i ? 'on' : ''}" data-slot="${i}" style="--c:${s?.col || '#555'}"><span class="gl">${s ? skillGlyph(s, s.col) : ''}</span><b>技${i + 1}</b><small>${s ? s.n : '空き'}</small>${s ? `<i data-rm="${i}">外す</i>` : ''}</button>`; }).join('')}</div>
      <p class="dim">枠を選んでから、覚えた技を押すとその枠に付く。まだ覚えていない技はツリーで覚える。</p>
      <div class="bgrid">${learned.map(s => { const S = Build.skill(w, s.id)!; return card({ id: s.id, n: s.n, d: s.d, sub: `待ち ${S.cd}秒${S.mod ? ' ・ ' + S.mod : ''}`, cost: 0, st: o.sk.includes(s.id) ? 'eq' : 'have', attr: 'data-sk', glyph: skillGlyph(s, s.col), col: s.col }); }).join('')}</div>
      <h5 class="bh">改造(付けている技に1つずつ)</h5>${mods.length ? o.sk.filter(Boolean).map((id: string) => { const s = L.skills.find(x => x.id === id)!; const cur = o.mods[id]; const ok = modsFor(s.t).filter(m => mods.some(x => x.id === m.id)); return `<div class="bmodrow"><div class="bmh" style="--c:${s.col}"><span class="gl">${skillGlyph(s, s.col)}</span><b>${s.n}</b></div><div class="bgrid sm">${ok.length ? ok.map(m => card({ id: id + ':' + m.id, n: m.n, d: m.d, cost: 0, st: cur === m.id ? 'eq' : 'have', attr: 'data-mod', col: '#c9a6ff' })).join('') : '<p class="dim">この技に付けられる改造をまだ覚えていない。</p>'}</div></div>`; }).join('') : '<p class="dim">ツリーの「改造」の枝で覚えると、技の動きそのものを変えられる。</p>'}
      <h5 class="bh">奥義</h5><div class="bgrid">${ous.length ? ous.map(u => card({ id: u.id, n: u.name, d: u.d, cost: 0, st: o.ou === u.id ? 'eq' : 'have', attr: 'data-ou', glyph: skillGlyph({ ...u, k: 'ougi' }, u.col), col: u.col })).join('') : '<p class="dim">奥義はツリーの各道の奥(要の力の先)で覚える。</p>'}</div>
      <h5 class="bh">回避</h5><div class="bdg" style="--c:#${D.col.toString(16).padStart(6, '0')}"><b>${D.name}</b><span>${'◆'.repeat(D.n)} 連続${D.n}回・1回分の回復 ${D.rech}秒・無敵 ${D.inv}秒・反撃 ×${D.cmul}</span><small>${D.desc} 回避の型はツリー中央の輪で覚える。</small></div>`;
    const ok = () => { Sfx.play('equip'); changed(); lo(); };
    bb.querySelectorAll('[data-sty]').forEach(b => (b as HTMLElement).onclick = () => { Build.setStyle(w, (b as HTMLElement).dataset.sty!) ? ok() : ng(); });
    bb.querySelectorAll('[data-slot]').forEach(b => (b as HTMLElement).onclick = (e) => { const rm = (e.target as HTMLElement).dataset.rm; if (rm !== undefined) { Build.setSkill(w, +rm, null); ok(); return; } pick = +(b as HTMLElement).dataset.slot!; Sfx.play('ui'); lo(); });
    bb.querySelectorAll('[data-sk]').forEach(b => (b as HTMLElement).onclick = () => { Build.setSkill(w, pick, (b as HTMLElement).dataset.sk!); pick = (pick + 1) % 4; ok(); });
    bb.querySelectorAll('[data-mod]').forEach(b => (b as HTMLElement).onclick = () => { const [sid, mid] = (b as HTMLElement).dataset.mod!.split(':'); Build.setMod(w, sid, mid) ? ok() : ng(); });
    bb.querySelectorAll('[data-ou]').forEach(b => (b as HTMLElement).onclick = () => { Build.setOugi(w, (b as HTMLElement).dataset.ou!) ? ok() : ng(); }); };
  const show = () => { host.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.tab === tab)); closeBook(); closeBook = () => { }; bb.classList.toggle('treeb', tab === 'tree'); head();
    if (tab === 'tree') { bb.innerHTML = ''; closeBook = openBook(bb, w, changed); } else lo(); };
  host.querySelectorAll('[data-tab]').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.tab!; Sfx.play('tab'); show(); });
  show(); return () => closeBook();
}

// 共通の強化(星図「星脈の回路」)を開く
export function openPerks(onClose: () => void, w?: string) { return openCircuit({ mode: w ? 'w' : 'c', w, onChange: () => (window as any).GAME?.W?.hero?.refresh(), onClose }); }
// 技・流派・改造・奥義の付け替えだけを出す(星脈の回路の「技の編成」から)
export function openLoadout(host: HTMLElement, w: string, onChange: () => void) { return openBuild(host, w, onChange, 'lo'); }
