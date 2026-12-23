// 強化をひとつ選ぶ(旧ひまつぶしの塔と同じ): 挑戦の始めと、部屋を片付けるたびに、今のSPで覚えられる強化から3つを出す。
// 時間は止まる。1〜3/←→/決定で選ぶ・「あとで」(SPを残す)・「ツリーで選ぶ」。強化ツリーの存在をいつも頭に入れておくための画面。
import { Build, WNode } from '../game/build';
import { TREE, TNode, BRANCHES } from '../game/startree';
import { Sfx } from '../engine/audio';
import { skillGlyph } from './ui';
import { Platform } from '../platform';
import { stoneURL, orbURL } from './treecard';
let _st = false; export function ensureStone() { if (_st) return; _st = true; document.documentElement.style.setProperty('--stone', `url(${stoneURL()})`); }

type Cand = { tree: 'c' | 'w'; n: TNode | WNode; s: number };
const KN: Record<string, string> = { skill: '新しい技', pass: '受け身', stat: '能力', up: '技の強化', key: '要の力', ougi: '奥義', oup: '奥義の強化', dodge: '回避の型', style: '流派', mod: '改造' };
export function candidates(w: string): Cand[] { const out: Cand[] = []; const eq = Build.lo(w).sk; const cf = Build.cfree(), wf = Build.free(w);
  for (const n of TREE) if (n.id !== 'core' && Build.cavail(n) && n.cost <= cf) { let s = 0; if (n.tag) s += 1.6; if (n.kind === 'key') s += 3; if (n.kind === 'fork' || n.kind === 'hyb') s += 1.2; if (!n.tag && n.kind === 'main') s -= .8; s -= n.cost * .04; out.push({ tree: 'c', n, s }); }
  const T = Build.tree(w); if (T) for (const n of T.nodes) if (Build.avail(w, n) && n.cost <= wf) { let s = 0; if (n.k === 'skill') s += (n as any).derived ? 3 : eq.includes(null) ? 2.2 : 1.2; if (n.k === 'up' && n.tgt && eq.includes(n.tgt)) s += 3.2; if (n.k === 'ougi' || n.k === 'key') s += 3; if (n.k === 'oup') s += 2; if (n.bk || n.tag === 'satori') s += 1; if (n.k === 'pass') s += 1.2; if (n.k === 'mod' || n.k === 'style') s += .8; if (n.k === 'dodge') s += .6; if (n.k === 'stat') s -= .8; s -= n.cost * .04; out.push({ tree: 'w', n, s }); }
  return out.sort((a, b) => b.s - a.s); }
export function roll(w: string): Cand[] { const c = candidates(w); if (!c.length) return []; const top = c.slice(0, 10); const pick: Cand[] = [];
  while (pick.length < 3 && top.length) { let tot = 0; top.forEach(x => tot += Math.max(.2, x.s + 4)); let r = Math.random() * tot, i = 0; for (; i < top.length; i++) { r -= Math.max(.2, top[i].s + 4); if (r <= 0) break; } pick.push(top.splice(Math.min(i, top.length - 1), 1)[0]); }
  // 共通と武器がどちらも出せるなら、片寄らないようにする
  if (pick.length === 3 && pick.every(p => p.tree === pick[0].tree)) { const other = c.find(x => x.tree !== pick[0].tree); if (other) pick[2] = other; }
  return pick; }
export function showPick(w: string, list: Cand[], o: { onDone: () => void; onTree: () => void }) {
  ensureStone(); const el = document.createElement('div'); el.className = 'pickm'; let sel = 0; let done = false;
  const wname = (window as any).GAME?.W?.hero?.w?.name || '武器';
  const col = (c: Cand) => c.tree === 'c' ? (BRANCHES[(c.n as TNode).br]?.col || '#ffe6a0') : ((c.n as WNode).col || Build.tree(w)?.br[(c.n as WNode).b]?.col || '#9ad8ff');
  const kind = (c: Cand) => c.tree === 'c' ? `星脈の回路 ・ ${BRANCHES[(c.n as TNode).br]?.name || ''}の道${(c.n as TNode).kind === 'fork' ? ' ・ 分かれ道' : (c.n as TNode).kind === 'key' ? ' ・ 要の星' : (c.n as TNode).kind === 'hyb' ? ' ・ 合わせ星' : ''}` : `${wname}のツリー ・ ${(c.n as WNode).derived ? '派生技' : (c.n as WNode).fork ? '技の分かれ道' : (c.n as WNode).bk ? '道の極意' : KN[(c.n as WNode).k] || '強化'}`;
  const nm = (c: Cand) => c.tree === 'c' ? (c.n as TNode).name : ((c.n as WNode).k === 'ougi' ? (c.n as WNode).name || (c.n as WNode).n : (c.n as WNode).n);
  const desc = (c: Cand) => c.tree === 'c' ? (c.n as TNode).desc : (c.n as WNode).d;
  const draw = () => { el.innerHTML = `<div class="pk"><h2>強化をひとつ選ぶ</h2><div class="sub">空きSP 共通 <b>${Build.cfree()}</b> ・ ${wname} <b>${Build.free(w)}</b> ― 時間は止まっています</div>
    <div class="cards">${list.map((c, i) => { const n: any = c.n; const g = c.tree === 'w' && (n.k === 'skill' || n.k === 'ougi') ? skillGlyph(n.k === 'ougi' ? { ...n, k: 'ougi' } : n, col(c)) : ''; return `<button class="card ${i === sel ? 'sel' : ''}" data-i="${i}" style="--c:${col(c)}">${Platform.mobile ? '' : `<i class="no">${i + 1}</i>`}<small class="kd">${kind(c)}</small>${g ? `<span class="gl">${g}</span>` : `<span class="gl orb"><img src="${orbURL(col(c), 'avail', n.kind === 'key' || n.k === 'key' || n.k === 'oup')}"></span>`}<b>${nm(c)}</b><p>${desc(c)}</p><span class="cs">${c.n.cost} SP</span></button>`; }).join('')}</div>
    <div class="bts"><button data-p="later">あとで(SPを残す)${Platform.mobile ? '' : ' [Esc]'}</button><button data-p="tree">ツリーで選ぶ${Platform.mobile ? '' : ' [Tab]'}</button></div></div>`; };
  draw(); document.body.appendChild(el); Sfx.play('ui');
  const close = () => { if (done) return; done = true; removeEventListener('keydown', key, true); el.classList.add('out'); setTimeout(() => el.remove(), 220); };
  const choose = (i: number) => { const c = list[i]; if (!c) return; const ok = c.tree === 'c' ? Build.learnC(c.n.id) : Build.learn(w, c.n.id); if (!ok) { Sfx.play('denied'); close(); o.onDone(); return; /* もう覚えている・足りない: 画面に閉じこめない */ } Sfx.play('levelup'); const card = el.querySelectorAll('.card')[i] as HTMLElement; card?.classList.add('got'); const G = (window as any).GAME; G?.W?.hero?.refresh(); G?.fx?.pillar?.(G.W.hero.x, G.W.hero.z, parseInt(col(c).slice(1), 16)); setTimeout(() => { close(); o.onDone(); }, 380); };
  const later = () => { Sfx.play('ui'); close(); o.onDone(); };
  const tree = () => { close(); o.onTree(); };
  el.onclick = (e) => { const c = (e.target as HTMLElement).closest('[data-i]') as HTMLElement; if (c) { choose(+c.dataset.i!); return; } const p = (e.target as HTMLElement).closest('[data-p]') as HTMLElement; if (p) p.dataset.p === 'later' ? later() : tree(); };
  const key = (e: KeyboardEvent) => { e.stopImmediatePropagation(); const k = e.code; if (k === 'Digit1' || k === 'Digit2' || k === 'Digit3') { e.preventDefault(); choose(+k.slice(5) - 1); } else if (k === 'ArrowLeft' || k === 'KeyA') { sel = (sel + list.length - 1) % list.length; draw(); } else if (k === 'ArrowRight' || k === 'KeyD') { sel = (sel + 1) % list.length; draw(); } else if (k === 'Enter' || k === 'KeyJ' || k === 'Space') { e.preventDefault(); choose(sel); } else if (k === 'Escape') later(); else if (k === 'Tab') { e.preventDefault(); tree(); } };
  addEventListener('keydown', key, true); return close; }
