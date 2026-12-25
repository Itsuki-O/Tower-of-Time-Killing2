// 強化ツリー: 共通の「星脈の回路」(星図)と、武器ごとのツリー(5つの道・回避の型の輪・流派・改造・奥義)。
// 旧ひまつぶしの塔と同じく、SPもツリーも「挑戦ごと」: 挑戦を始めるとSPは0から(少しだけ手持ちあり)、ツリーもはじめの状態に戻る。
// 中断した挑戦はそのまま残る。SPは塔の中で敵を倒す・部屋を片付けると、共通SP と 武器SP の2つに貯まる。
// 1回の挑戦で獲得できるSPは「層ごとの予算」で決まる(どんな稼ぎ方をしても、その層までの上限は超えない)。
// 必要SPはツリーの奥ほど高く、100層まで登っても全体の半分には届かない。何を取るかを選ぶ作り。
// 覚えた技・奥義・流派・改造は、編成でいつでも付け替えられる(SPは使わない)。
import { Save } from './save';
import { TREE, TMAP, TNode, TREE_MAX } from './startree';
import { treeLayout } from './treelayout';

export interface LibSkill { id: string; n: string; d: string; cd: number; t: any; cost: number; col: string }
export interface LibTrait { id: string; n: string; d: string; cost: number; on?: string; p?: number; t?: any; heal?: number; st?: string; stat?: any; tag?: string }
export interface LibOugi { id: string; n: string; name: string; d: string; style: string; elem?: string; cost: number; col: string }
export interface Mod { id: string; n: string; d: string; cost: number; apply: (t: any, c: { cd: number }) => void }
export interface Style { id: string; n: string; d: string; stat: any; tag: string }
interface Lib { col: string; skills: LibSkill[]; traits: LibTrait[]; ougi: LibOugi[] }
export interface Loadout { style: string; sk: (string | null)[]; mods: Record<string, string>; traits: string[]; dodge: string[]; ou: string | null }

// ---- 流派(1つ選ぶ。SPは使わない): 通常攻撃と技の性格が変わる ----
export const STYLES: Style[] = [
  { id: 'go', n: '剛の型', d: '一撃が重い。通常攻撃+30%・溜めが速い・攻撃の速さ-12%。', stat: { atk: 1, norm: .3, chgspd: .25, aspd: -.12 }, tag: 'power' },
  { id: 'jin', n: '迅の型', d: '手数で押す。攻撃の速さ+20%・3段目のあと小さな追撃・通常攻撃-10%。', stat: { aspd: .2, norm: -.1 }, tag: 'tempo' },
  { id: 'gi', n: '技の型', d: '技で戦う。技の待ち時間-20%・技の威力+15%・通常攻撃-15%。', stat: { cdr: .2, skill: .15, norm: -.15 }, tag: 'tech' },
];
// ---- 技の改造(技1つにつき1つまで): 技の挙動そのものが変わる ----
export const MODS: Mod[] = [
  { id: 'quick', n: '速攻', d: '待ち時間-30%、威力-15%。', cost: 2, apply: (t, c) => { c.cd *= .7; t.dmg = (t.dmg ?? 1) * .85; } },
  { id: 'big', n: '拡大', d: '範囲・数が増える。待ち時間+15%。', cost: 3, apply: (t, c) => { c.cd *= 1.15; if (t.n) t.n += 2; if (t.r) t.r *= 1.35; if (t.reach) t.reach *= 1.3; if (t.arc) t.arc = Math.min(6.3, t.arc * 1.4); if (t.size) t.size *= 1.5; if (t.len) t.len *= 1.3; if (t.w) t.w *= 1.4; } },
  { id: 'echo', n: '残響', d: '0.6秒後に、威力半分でもう一度発動する。', cost: 3, apply: (t) => { t.echo = .6; } },
  { id: 'burn', n: '炎化', d: '当たった敵を燃やす。', cost: 2, apply: (t) => { t.elem = 'burn'; } },
  { id: 'ice', n: '氷化', d: '当たった敵を凍えさせ、遅くする。', cost: 2, apply: (t) => { t.elem = 'ice'; } },
  { id: 'shock', n: '雷化', d: '当たった敵をしびれさせる。', cost: 2, apply: (t) => { t.elem = 'shock'; } },
  { id: 'vamp', n: '吸命', d: '使うたびに体力を2%回復する。', cost: 3, apply: (t) => { t.vamp = .02; } },
  { id: 'dodge', n: '回避発動', d: '回避するたびにも、威力6割で発動する(4秒に1回まで)。', cost: 4, apply: (t) => { t.onDodge = 1; } },
];
export const modsFor = (t: any) => { const m = t.m; const L = ['quick', 'echo', 'vamp', 'dodge']; if (['nova', 'rain', 'zone', 'spin', 'vortex', 'trap', 'summon', 'orbit', 'multi', 'proj', 'line', 'beam'].includes(m)) L.splice(1, 0, 'big'); if (!t.elem) L.push(['burn', 'ice', 'shock'][(m || '').length % 3]); return MODS.filter(x => L.includes(x.id)); };
// ---- 回避の型(武器ごとの回避をさらに伸ばす。回数は+1まで) ----
export const DCARDS: LibTrait[] = [
  { id: 'dg_n', n: '二の足', d: '連続で回避できる回数+1(上限あり)。', cost: 7, stat: { dodge2: 1 } },
  { id: 'dg_rech', n: '息継ぎ', d: '回避ゲージの回復が20%速い。', cost: 4, stat: { dodge: .8 } },
  { id: 'dg_inv', n: '見切りの受付', d: '回避中の無敵が25%長い。', cost: 3, stat: { iframe: 1.25 } },
  { id: 'dg_dist', n: '遠跳び', d: '回避の距離が20%長い。', cost: 2, stat: { ddist: 1.2 } },
  { id: 'dg_just', n: '明鏡', d: '見切り(無敵中に攻撃を受け流す)でゲージがすべて戻る。', cost: 5, tag: 'justFull' },
  { id: 'dg_ctr', n: '返し刃', d: '回避直後の反撃の威力がさらに+30%。', cost: 3, stat: { after: .3 } },
];

// ---- 武器のツリーのノード ----
export interface WNode { bk?: string; fork?: number; derived?: string; id: string; b: number; k: 'root' | 'skill' | 'pass' | 'stat' | 'up' | 'key' | 'ougi' | 'oup' | 'dodge' | 'style' | 'mod'; n: string; d: string; cost: number; req: string[]; x: number; y: number; cd?: number; t?: any; on?: string; p?: number; st?: string; heal?: number; stat?: any; tag?: string; tgt?: string; up?: any; ex?: string[]; free?: number; name?: string; style?: string; elem?: string; ref?: string; col?: string }
export interface WTree { col: string; br: { n: string; col: string }[]; nodes: WNode[]; map: Map<string, WNode>; old: Record<string, string>; lanes: { y0: number; y1: number; first: string }[] }
const TR: Record<string, WTree> = {};
const SP0 = 6; // 挑戦の始めに手持ちのSP
// ---- SPの経済: 全部の合計に対して、100層までの基準の獲得量・稼ぎの上限 ----
export const HERO_PW = 10.2; // 主人公の攻撃の基準(以前は12)
export const ECO = { base: .36, cap: .48, over: .48 / .36, pow: 1.15, boss: .3, room: .25, kill: .45 };
// 道の何番目にあるか → 必要SP
const MC = [2, 3, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 16, 18, 20]; const mc = (i: number) => MC[Math.min(MC.length - 1, Math.max(0, i))]; const KEYW = 9, OUGIW = 30, OUPW = 18, SATW = 12;
// 派生技: 元の技の型 → 生まれる型
const DERIV: Record<string, string> = { multi: 'spin', spin: 'nova', nova: 'rain', rain: 'line', line: 'beam', beam: 'proj', proj: 'orbit', dash: 'leap', leap: 'nova', zone: 'vortex', vortex: 'zone', trap: 'rain', summon: 'orbit', orbit: 'chain', chain: 'beam', buff: 'nova', blinkStab: 'multi' };
const NOUN: Record<string, string> = { spin: '旋風', nova: '衝波', rain: '驟雨', line: '地走り', beam: '光芒', proj: '飛礫', orbit: '衛星', leap: '跳撃', vortex: '大渦', zone: '結界', chain: '連鎖', multi: '乱舞', dash: '突破', trap: '伏せ罠', summon: '分身' };
const MDESC: Record<string, string> = { spin: 'その場で回り続ける斬撃の渦をまとう。', nova: '足もとから大きな衝撃を放つ。', rain: '狙った場所に降りそそぐ。', line: '前へ一直線に地面を走る。', beam: '光の線で前方を貫く。', proj: '追いかける飛び道具を放つ。', orbit: '周りを回る輪を呼ぶ。', leap: '跳び上がり、着地で叩きつける。', vortex: '敵を引き寄せる渦を起こす。', zone: '狙った場所を切り刻む領域を張る。', chain: '敵から敵へ連鎖する。', multi: '前方へ連続で斬りかかる。' };
// 道の極意: その道の技と結びつく力(数値だけのノードを置き換える)
const GENERIC = /^(攻撃|攻撃速度|最大HP|会心率|会心ダメージ|移動速度|防御|技の待ち時間|回避の回復|攻撃力|会心倍率|スキルの待機)\s*[+\-−]/;
const BK = [
  { k: 'dmg', n: 'の冴え', d: '〇の道の技の威力+20%。' },
  { k: 'cd', n: 'の呼吸', d: '〇の道の技の待ち時間-15%。' },
  { k: 'chain', n: 'の連環', d: '〇の道の技を使うと、ほかの技の待ち時間が1秒縮む。' },
  { k: 'buff', n: 'の昂り', d: '〇の道の技を使うと、3秒間 攻撃+20%。' },
  { k: 'heal', n: 'の癒し', d: '〇の道の技を使うたびに、体力を2%回復する。' },
  { k: 'gauge', n: 'の共鳴', d: '〇の道の技を使うと、奥義ゲージ+6。' },
  { k: 'crit', n: 'の眼', d: '〇の道の技を使うと、4秒間 会心率+15%。' },
];
const LIB: Record<string, Lib> = {};
export const Build = {
  async load(base: string) { let D: any = {}; try { D = await (await fetch(base + 'data/skilllib.json')).json(); } catch { }
    // 型ごとの見本(派生技の元): どの武器かの最初の技
    const TPL: Record<string, { t: any; cd: number }> = {}; for (const w in D) for (const n of D[w].nodes) if (n.k === 'skill' && n.t && !TPL[n.t.m]) TPL[n.t.m] = { t: n.t, cd: n.cd || 8 };
    for (const w in D) { const T = D[w]; const brc = (b: number) => T.br?.[b]?.col || T.col; const nodes: WNode[] = []; const old: Record<string, string> = {}; const seen = new Set<string>(); let si = 0, ti = 0, oi = 0; let firstG = ''; const bkI: Record<number, number> = {};
      const src: WNode[] = [];
      for (const n0 of T.nodes) { const n: WNode = { ...n0 }; if (n.k === 'root') { n.free = 1; n.cost = 0; }
        // 旧ビルド(v2)のidとの対応(セーブ引き継ぎ用)
        if (n.k === 'skill') old['s' + (si++)] = n.id;
        else if ((n.k === 'pass' || n.k === 'key') && !seen.has(n.n)) { seen.add(n.n); old['t' + (ti++)] = n.id; }
        else if (n.k === 'stat' && n.b !== -2 && !seen.has(n.n) && !/回避|受付|二の足|息継ぎ|奥義の心得/.test(n.n)) { seen.add(n.n); old['t' + (ti++)] = n.id; }
        else if (n.k === 'ougi') old['o' + (oi++)] = n.id;
        if (n.n === '奥義の心得' && !firstG) firstG = n.id;
        if (n.b === -2) { const i = +n.id.split('_')[1]; const c = DCARDS[i]; if (c) { Object.assign(n, { k: 'dodge', n: c.n, d: c.d, cost: c.cost, stat: c.stat, tag: c.tag, ref: c.id }); delete (n as any).ctl; old[c.id] = n.id; } }
        if (n.k === 'skill' || n.k === 'ougi') n.col = brc(n.b);
        if (n.b >= 0 && n.k === 'stat') { const bn = T.br[n.b]?.n || ''; if (n.n === '奥義の心得') Object.assign(n, { n: bn + 'の悟り', d: `この道の奥義(${(T.nodes.find((q: any) => q.k === 'ougi' && q.b === n.b) || {}).name || '奥義'})を装備しているとき、奥義ゲージが30%たまりやすく、奥義の威力+20%。`, stat: undefined, tag: 'satori', cost: 3 });
          else if (GENERIC.test(n.d)) { const k = BK[(bkI[n.b] = (bkI[n.b] ?? n.b) + 1) % BK.length]; Object.assign(n, { n: bn + k.n, d: k.d.replace('〇', bn), stat: undefined, bk: k.k, cost: 2 }); } }
        src.push(n); }
      if (firstG) old.tg = firstG;
      for (const u of src) if (u.k === 'up' && u.n.includes('・')) { const base = u.n.split('・')[0]; const s2 = src.find(q => q.k === 'skill' && q.n === base); if (s2) u.tgt = s2.id; }
      // ---- 作り直した配置: 左の「始まり」から右へ、8本の道(流派・回避の型・5つの道・改造)。一つずつ座標を決める ----
      const LY = (i: number) => (i - 3.5) * 175; const STEP = 112; const add = (n: WNode) => { nodes.push(n); return n; };
      const root = src.find(n => n.k === 'root')!; Object.assign(root, { x: -190, y: 0, req: [] }); add(root);
      // 流派の道(一番上)
      STYLES.forEach((st, i) => add({ id: 'S_' + st.id, b: -3, k: 'style', n: st.n, d: st.d, cost: i === 0 ? 0 : 8, free: i === 0 ? 1 : undefined, req: [i === 0 ? 'root' : 'S_go'], x: i === 0 ? 0 : STEP * (i === 1 ? 1 : 1), y: LY(0) + (i === 0 ? 0 : i === 1 ? -40 : 40), ref: st.id }));
      // 回避の型の道
      const dg = src.filter(n => n.k === 'dodge'); dg.forEach((n, i) => add(Object.assign(n, { cost: n.cost + 2 + i * 2, req: [i === 0 ? 'root' : dg[i - 1].id], x: i * STEP, y: LY(1) + (i % 2 ? 10 : -10) })));
      // 5つの道
      for (let b = 0; b < 5; b++) { const y0 = LY(b + 2); const lane = src.filter(n => n.b === b); const bn = T.br[b]?.n || '';
        const special = new Set(['ougi', 'oup', 'key']); const chain = lane.filter(n => !special.has(n.k) && !n.id.endsWith('_X') && n.tag !== 'satori');
        const X = lane.filter(n => n.id.endsWith('_X')); const K = lane.find(n => n.k === 'key'); const O = lane.find(n => n.k === 'ougi'); const U = lane.filter(n => n.k === 'oup'); const G = lane.find(n => n.tag === 'satori');
        // 派生技(新しい技): 道の3つ目の技から、別の型を生む
        const sk = chain.filter(n => n.k === 'skill'); const baseSk = sk[2] || sk[sk.length - 1]; let N: WNode | null = null;
        if (baseSk?.t) { const nm = DERIV[baseSk.t.m] || 'nova'; const tp = TPL[nm]; if (tp) { const t = JSON.parse(JSON.stringify(tp.t)); if (baseSk.t.elem) t.elem = baseSk.t.elem; else delete t.elem; N = { id: `${b}_N`, b, k: 'skill', n: `${bn}の${NOUN[nm] || '奥技'}`, d: `「${baseSk.n}」から生まれた派生技。${MDESC[nm] || ''}`, cost: 4, cd: tp.cd, t, req: [], x: 0, y: 0, col: brc(b), derived: baseSk.id } as any; } }
        const seq: WNode[] = []; for (const n of chain) { seq.push(n); for (const x of X) if (x.tgt === n.id) seq.push(x); if (N && n.id === baseSk.id) seq.push(N); }
        if (K) seq.push(K); if (O) seq.push(O);
        let prev = 'root', col = 0; for (const n of seq) { Object.assign(n, { req: [prev], x: col * STEP, y: y0 + (n.k === 'skill' ? 0 : (col % 2 ? 12 : -12)) }); if (!n.free) n.cost = n.k === 'ougi' ? OUGIW : mc(col) + (n.k === 'key' ? KEYW : n.k === 'skill' ? 2 : 0); add(n); prev = n.id;
          // 技ごとの分かれ道(どちらか1つ): 数か速さ / 威力
          if (n.k === 'skill' && n.t) { const many = ['multi', 'proj', 'rain', 'line', 'orbit', 'summon', 'trap', 'chain', 'blinkStab'].includes(n.t.m) && n.t.n; const a = `${n.id}_fa`, c = `${n.id}_fb`;
            add({ id: a, b, k: 'up', n: n.n + (many ? '・連' : '・疾'), d: many ? `${n.n}の数が2つ増える(1つあたりの威力-15%)。` : `${n.n}の待ち時間-28%。`, tgt: n.id, up: many ? { n: (n.t.n || 1) + 2, dmgMul: .85 } : { cdMul: .72 }, cost: Math.round(mc(col) * .8) + 3, req: [n.id], ex: [c], x: col * STEP + 56, y: y0 - 56, fork: 1 } as any);
            add({ id: c, b, k: 'up', n: n.n + '・剛', d: `${n.n}の威力+40%(待ち時間+15%)。`, tgt: n.id, up: { dmgMul: 1.4, cdMul: 1.15 }, cost: Math.round(mc(col) * .8) + 3, req: [n.id], ex: [a], x: col * STEP + 56, y: y0 + 56, fork: 1 } as any); }
          col++; }
        // 奥義の分かれ道(壱か弐)と悟り
        if (O) { const [u1, u2] = U; if (u1 && u2) { Object.assign(u1, { n: `奥義「${O.name}」壱・極大`, d: '奥義の威力+50%。', req: [O.id], ex: [u2.id], x: col * STEP - STEP + 56, y: y0 - 56, cost: OUPW }); Object.assign(u2, { n: `奥義「${O.name}」弐・不壊`, d: '奥義の威力+20%、奥義のあいだの無敵が1.5秒のびる。', req: [O.id], ex: [u1.id], x: col * STEP - STEP + 56, y: y0 + 56, cost: OUPW }); add(u1); add(u2); }
          if (G) { Object.assign(G, { req: [O.id], x: col * STEP, y: y0, cost: SATW }); add(G); } } }
      // 改造の道(一番下)
      const ml = this.modListOf(T.nodes); ml.forEach((m, i) => { add({ id: 'M_' + m.id, b: -4, k: 'mod', n: m.n, d: m.d, cost: m.cost + 2 + Math.round(i * 1.5), req: [i === 0 ? 'root' : 'M_' + ml[i - 1].id], x: i * STEP, y: LY(7) + (i % 2 ? 10 : -10), ref: m.id }); old['mod:' + m.id] = 'M_' + m.id; });
      // 要の力の排他は元のまま(3つのうち1つ)
      const map = new Map(nodes.map(n => [n.id, n]));
      for (const n of nodes) n.req = n.req.filter(r => map.has(r));
      // 研究ツリーのような直角の線の配置(流派・回避の型・5つの道・改造の順に、道ごとのかたまりで積む)
      const LI = (n: WNode) => n.b === -3 ? 0 : n.b === -2 ? 1 : n.b === -4 ? 7 : n.b + 2; const side = (n: WNode) => (n.fork || n.k === 'oup' || (n.k === 'style' && !n.free)) ? 1 : 0;
      const lanes = treeLayout(nodes, 'root', (a, b) => (LI(a) - LI(b)) * 10 + (side(a) - side(b)) || a.id.localeCompare(b.id)).blocks;
      TR[w] = { col: T.col, br: T.br, nodes, map, old, lanes };
      LIB[w] = { col: T.col, skills: nodes.filter(n => n.k === 'skill').map(n => ({ id: n.id, n: n.n, d: n.d, cd: n.cd || 6, t: n.t, cost: n.cost, col: n.col! })), traits: [], ougi: nodes.filter(n => n.k === 'ougi').map(n => ({ id: n.id, n: n.n, name: n.name || n.n, d: n.d, style: n.style || 'nova', elem: n.elem || undefined, cost: n.cost, col: n.col! })) }; } },
  modListOf(raw: any[]) { const ids = new Set<string>(); for (const n of raw) if (n.k === 'skill' && n.t) for (const m of modsFor(n.t)) ids.add(m.id); return MODS.filter(m => ids.has(m.id)); },
  lib(w: string) { return LIB[w]; },
  tree(w: string) { return TR[w]; },
  node(w: string, id: string) { return TR[w]?.map.get(id); },
  // ---- この挑戦で獲得したSP(小数で貯めて、整数ぶんが使える) ----
  rsp(): { c: number; w: Record<string, number> } { const d: any = Save.d; return (d.rsp ||= { c: SP0, w: {} }); },
  addC(v: number) { const r: any = this.rsp(); if (v >= 9999) r.full = 1; /* テスト用: 全部覚えられるだけ */ r.c = Math.max(r.c, Math.min(this.cmax(), r.c + v)); },
  addW(w: string, v: number) { const r: any = this.rsp(); if (v >= 9999) (r.fullw ||= {})[w] = 1; const a = r.w[w] ?? SP0; r.w[w] = Math.max(a, Math.min(this.wmax(w), a + v)); },
  // その層で得られる基準のSP(共通・武器)と、その層までに持てる上限。上限を超える稼ぎは、どんな手段でも増えない
  // 序盤は控えめで、奥へ行くほど少しずつ増える(必要SPも奥ほど高い)
  cum(f: number) { return Math.pow(Math.max(0, f) / 100, ECO.pow) * ECO.base; },
  floorSp(w: string, f: number): [number, number] { const k = this.cum(f) - this.cum(f - 1); return [TREE_MAX * k, this.wfull(w) * k]; },
  ceilAt(w: string, floor: number): [number, number] { const q = this.cum(Math.max(1, floor)) * ECO.over; return [Math.min(this.cmax(), SP0 + 1 + TREE_MAX * q), Math.min(this.wmax(w), SP0 + 1 + this.wfull(w) * q)]; },
  // SPを得る唯一の入口。戻り値は実際に増えた量
  earn(w: string, floor: number, c: number, k: number): [number, number] { const r = this.rsp(); const [cc, kc] = this.ceilAt(w, floor); const c0 = r.c, k0 = r.w[w] ?? SP0; r.c = Math.max(c0, Math.min(cc, c0 + Math.max(0, c || 0))); r.w[w] = Math.max(k0, Math.min(kc, k0 + Math.max(0, k || 0))); return [r.c - c0, r.w[w] - k0]; },
  // 挑戦を始めるとき: SPとツリー(共通・全武器)をはじめの状態に戻す
  newRun() { const d: any = Save.d; d.rsp = { c: SP0, w: {} }; d.nodes = ['core']; for (const w in (d.bl || {})) { const o = d.bl[w]; const T = TR[w]; o.nodes = T ? T.nodes.filter(n => n.free).map(n => n.id) : []; o.mods = {}; o.ou = null; o.style = 'go'; o.sk = [...this.starters(w), null, null, null, null].slice(0, 4); } Save.write(); },
  // ---- 武器SP: 1回の挑戦で得られる上限(全部の合計の半分未満) ----
  wmax(w: string) { const F = this.wfull(w); return (this.rsp() as any).fullw?.[w] ? F : Math.floor(F * ECO.cap); },
  // このツリーで覚えられるもの全部の合計(要の力・分かれ道は1つだけなので、残りは数えない)
  wfull(w: string) { const T = TR[w]; if (!T) return 0; if ((T as any).sum) return (T as any).sum as number; let sum = 0; const seen = new Set<string>(); for (const n of T.nodes) { if (n.free || seen.has(n.id)) continue; if (n.ex?.length) { const grp = [n, ...n.ex.map(e => T.map.get(e)).filter(Boolean) as WNode[]]; grp.forEach(g => seen.add(g.id)); sum += Math.max(...grp.map(g => g.cost)); } else sum += n.cost; } (T as any).sum = sum; return sum; },
  wearn(w: string) { return Math.min(this.wmax(w), Math.floor(this.rsp().w[w] ?? SP0)); },
  wfrac(w: string) { const m = this.wmax(w); return m ? this.wearn(w) / m : 0; },
  wcap(w: string) { return this.wearn(w); },
  // ---- 武器のツリー: 覚えたノード ----
  lo(w: string): Loadout & { nodes: string[] } { const B = (Save.d.bl ||= {}); let o: any = B[w]; if (!o || !o.nodes) { o = B[w] = { style: 'go', sk: [null, null, null, null], mods: {}, ou: null, nodes: [] }; } const T = TR[w];
    if (T) { for (const n of T.nodes) if (n.free && !o.nodes.includes(n.id)) o.nodes.push(n.id); if (!o._init) { o._init = 1; if (!o.sk.some(Boolean)) o.sk = [...this.starters(w), null, null, null, null].slice(0, 4); } }
    return o; },
  starters(w: string) { const T = TR[w]; return T ? T.nodes.filter(n => n.k === 'skill' && n.free).map(n => n.id).slice(0, 4) : []; },
  owned(w: string, id: string) { return this.lo(w).nodes.includes(id); },
  has(w: string, _kind: string, id?: string) { return this.owned(w, id ?? _kind); },
  avail(w: string, n: WNode) { const o = this.lo(w).nodes; return !o.includes(n.id) && n.req.every(r => o.includes(r)) && !(n.ex || []).some(e => o.includes(e)); },
  blockedByKey(w: string, n: WNode) { const o = this.lo(w).nodes; return (n.ex || []).some(e => o.includes(e)); },
  used(w: string) { const T = TR[w]; if (!T) return 0; let s = 0; for (const id of this.lo(w).nodes) { const n = T.map.get(id); if (n && !n.free) s += n.cost; } return s; },
  free(w: string) { return Math.max(0, this.wearn(w) - this.used(w)); },
  costOf(w: string, _k: string, id: string) { return this.node(w, id)?.cost || 0; },
  learn(w: string, _k: any, id?: string) { id = id ?? _k; const n = this.node(w, id!); if (!n) return false; if (this.owned(w, n.id)) return true; if (!this.avail(w, n) || n.cost > this.free(w)) return false; const o: any = this.lo(w); o.nodes.push(n.id);
    if (n.k === 'skill') { const e = o.sk.indexOf(null); if (e >= 0) o.sk[e] = n.id; } if (n.k === 'ougi' && !o.ou) o.ou = n.id; Save.write(); return true; },
  // 覚え直し: はじめから覚えているもの以外を忘れて、使ったSPを全部戻す
  reset(w: string) { const o: any = this.lo(w); const T = TR[w]; o.nodes = T ? T.nodes.filter(n => n.free).map(n => n.id) : []; o.mods = {}; o.ou = null; o.style = 'go'; o.sk = o.sk.map((id: string | null) => id && o.nodes.includes(id) ? id : null); Save.write(); },
  setSkill(w: string, slot: number, id: string | null) { const o: any = this.lo(w); if (id && !o.nodes.includes(id)) return false; const j = id ? o.sk.indexOf(id) : -1; const old = o.sk[slot]; if (j >= 0) { o.sk[j] = old; o.sk[slot] = id; Save.write(); return true; } if (old) delete o.mods[old]; o.sk[slot] = id; Save.write(); return true; },
  setMod(w: string, sid: string, mid: string | null) { const o: any = this.lo(w); const cur = o.mods[sid]; if (!mid || cur === mid) { delete o.mods[sid]; Save.write(); return true; } if (!o.nodes.includes('M_' + mid)) return false; o.mods[sid] = mid; Save.write(); return true; },
  setOugi(w: string, id: string) { const o: any = this.lo(w); if (!o.nodes.includes(id)) return false; o.ou = id; Save.write(); return true; },
  setStyle(w: string, id: string) { if (!this.owned(w, 'S_' + id)) return false; this.lo(w).style = id; Save.write(); return true; },
  styles(w: string) { return STYLES.filter(s => this.owned(w, 'S_' + s.id)); },
  mods(w: string) { return MODS.filter(m => this.owned(w, 'M_' + m.id)); },
  modList(w: string) { return (TR[w]?.nodes || []).filter(n => n.k === 'mod').map(n => MODS.find(m => m.id === n.ref)!); },
  // ---- 共通の星図 ----
  cnodes(): string[] { const a = (Save.d.nodes ||= []); if (!a.includes('core')) a.unshift('core'); return a; },
  cowned(id: string) { return this.cnodes().includes(id); },
  cavail(n: TNode) { const o = this.cnodes(); return !o.includes(n.id) && n.req.every(r => o.includes(r)) && !(n.ex || []).some(e => o.includes(e)); },
  cblocked(n: TNode) { const o = this.cnodes(); return (n.ex || []).some(e => o.includes(e)); },
  cmax() { return (this.rsp() as any).full ? TREE_MAX : Math.floor(TREE_MAX * ECO.cap); },
  cearn() { return Math.min(this.cmax(), Math.floor(this.rsp().c)); },
  ccap() { return this.cearn(); },
  cused() { let s = 0; for (const id of this.cnodes()) s += TMAP.get(id)?.cost || 0; return s; },
  cfree() { return Math.max(0, this.cearn() - this.cused()); },
  learnC(id: string) { const n = TMAP.get(id); if (!n || !this.cavail(n) || n.cost > this.cfree()) return false; this.cnodes().push(id); Save.write(); return true; },
  resetC() { Save.d.nodes = ['core']; Save.write(); },
  // ---- 戦闘へ渡す ----
  load_(w: string) { const o = this.lo(w); return { sk: o.sk, ou: this.ougi(w)?.id || null }; },
  skill(w: string, id: string) { const n = this.node(w, id); if (!n || n.k !== 'skill' || !n.t) return null; const t = JSON.parse(JSON.stringify(n.t)); const c = { cd: n.cd || 6 }; const o = this.lo(w);
    for (const u of TR[w].nodes) if (u.k === 'up' && u.tgt === id && o.nodes.includes(u.id)) { const { dmgMul, cdMul, ...rest } = u.up || {}; Object.assign(t, rest); if (dmgMul) t.dmg = (t.dmg ?? 1) * dmgMul; if (cdMul) c.cd *= cdMul; }
    const post: Record<string, number> = {}; for (const id2 of o.nodes) { const q = TR[w].map.get(id2); if (!q?.bk || q.b !== n.b) continue; if (q.bk === 'dmg') t.dmg = (t.dmg ?? 1) * 1.2; else if (q.bk === 'cd') c.cd *= .85; else post[q.bk] = (post[q.bk] || 0) + 1; }
    const m = MODS.find(x => x.id === o.mods[id]); if (m) m.apply(t, c);
    const sty = this.style(w); if (sty?.stat.skill) t.dmg = (t.dmg ?? 1) * (1 + sty.stat.skill); return { n: { n: n.n, d: n.d }, t, cd: Math.round(c.cd * 10) / 10, mod: m?.n, post, br: n.b }; },
  ups(w: string, id: string) { const o = this.lo(w); return (TR[w]?.nodes || []).filter(u => u.k === 'up' && u.tgt === id && o.nodes.includes(u.id)); },
  passives(w: string) { const T = TR[w]; if (!T) return []; return this.lo(w).nodes.map(id => T.map.get(id)!).filter(n => n && n.on && (n.k === 'pass' || n.k === 'key')); },
  hasTag(w: string, tag: string) { const T = TR[w]; if (T && this.lo(w).nodes.some(id => T.map.get(id)?.tag === tag)) return true; return this.cnodes().some(id => TMAP.get(id)?.tag === tag); },
  ougi(w: string) { const L = LIB[w], o = this.lo(w); const u = o.ou ? L?.ougi.find(x => x.id === o.ou) || null : null; return u || ((window as any).TUT?.i === 9 && L?.ougi[0]) || null; }, // チュートリアルの奥義の項目では、まだ覚えていなくてもお試しで使える
  // 奥義の強化(壱・弐): 装備中の奥義の威力と無敵時間
  ougiPow(w: string) { const u = this.ougi(w); if (!u) return { mul: 1, inv: 0 }; const b = u.id.split('_')[0]; const o = this.lo(w).nodes; const sat = o.includes(b + '_G') && this.node(w, b + '_G')?.tag === 'satori'; let mul = o.includes(b + '_U1') ? 1.5 : o.includes(b + '_U2') ? 1.2 : 1; let inv = o.includes(b + '_U2') ? 1.5 : 0; if (sat) mul *= 1.2; if (this.hasTag(w, 'ougiPow')) mul *= 1.25; if (this.hasTag(w, 'ougiInv')) inv += 1.5; return { mul, inv }; },
  style(w: string) { const o = this.lo(w); return STYLES.find(s => s.id === o.style && this.owned(w, 'S_' + s.id)) || STYLES[0]; },
  // 能力値: 共通の星図 + 武器ツリーの能力・回避の型 + 流派
  stats(w: string) { const r: any = { atk: 1, crit: .05, critd: 1.5, hp: 100, def: 0, spd: 1, dodge: 1, iframe: 1, ddist: 1, chg: 1, chgspd: 1, area: 1, sp: 1, norm: 1, aspd: 1, lunge: 1, fin: 1, regen: 0, guts: 0, after: 0, dodge2: 0, luck: 0, dodgeLuck: 0, pet: 1, cdr: 1, reach: 1, atkMove: 0, gauge: 1 };
    const add = (s: any) => { for (const k in s) { const v = s[k]; if (k === 'mul' || k === 'add' || k === 'reachMul') continue; if (k === 'dodge') r.dodge *= v; else if (k === 'iframe' || k === 'ddist') r[k] *= v; else if (k === 'cdr') r.cdr *= 1 - v; else if (k === 'skill') { } else if (k === 'atk' && v === 1) { } else r[k] = (r[k] ?? 0) + v; }
      const m = s.mul || {}, a = s.add || {}; r.atk *= m.atk || 1; r.aspd *= m.atkSpd || 1; r.crit += a.crit || 0; r.critd += a.critMul || 0; r.hp += a.maxHp || 0; r.def += (a.def || 0) * .03; r.spd *= m.moveSpd || 1; r.dodge *= m.dodgeRech || 1; r.cdr *= m.cdr || 1; r.reach *= s.reachMul || 1; r.ddist *= m.dodgeDist || 1; r.iframe *= m.iframe || 1; r.atkMove += a.atkMove || 0; r.dodge2 += a.dodge2 || 0; r.chgspd *= m.chgspd || 1; r.gauge *= m.gauge || 1; };
    for (const id of this.cnodes()) { const n = TMAP.get(id); if (n) add(n.eff); }
    const T = TR[w]; if (T) { add(this.style(w).stat); for (const id of this.lo(w).nodes) { const n = T.map.get(id); if (n?.stat && (n.k === 'stat' || n.k === 'dodge')) add(n.stat); } }
    if (T) { const u = this.ougi(w); if (u) { const b = u.id.split('_')[0]; if (this.lo(w).nodes.includes(b + '_G') && T.map.get(b + '_G')?.tag === 'satori') r.gauge *= 1.3; } }
    r.def = Math.min(.7, r.def); r.dodge2 = Math.min(1, r.dodge2); return r; },
  // ---- セーブの引き継ぎ ----
  // v3: ツリーの復旧。旧ツリー(技の書・星図)のidは今のツリーと同じなのでそのまま、v1/v2のビルド(技・特性・回避の型・改造・奥義・心得)は対応するノードへ。
  // 覚えていたものを持たせたうえで、使ったSPが獲得SPを上回るときはLvを足して、取りこぼしが出ないようにする。
  migrate() { const d: any = Save.d; if (d.buildV >= 3) return; const v = d.buildV || 0; d.bl ||= {}; d.wx ||= {};
    if (v < 1) { // 旧ツリーのまま(技の書・星図)
      for (const w in (d.wm || {})) d.wx[w] = (d.wx[w] || 0) + (d.wm[w] || 0) * 3;
      for (const w in (d.wn || {})) { const T = TR[w]; if (!T) continue; const L = (d.wl || {})[w] || {}; d.bl[w] = { style: 'go', sk: (L.sk || [null, null, null, null]).map((x: any) => x && T.map.get(x)?.k === 'skill' ? x : null), mods: {}, ou: L.ou && T.map.get(L.ou) ? L.ou : null, nodes: (d.wn[w] || []).filter((x: string) => T.map.has(x)), _init: 1 }; }
      d.nodes = (d.nodes || []).filter((x: string) => TMAP.has(x)); delete d.wn; delete d.wl; delete d.wm; d.sp = 0; }
    else { // v1/v2 のビルド
      for (const w in d.bl) { const o = d.bl[w], T = TR[w]; if (!T || o.nodes) continue; const M = (x: string | null) => x ? T.old[x] || null : null; const ls = o.ls || (o.sk || []).filter(Boolean);
        const nodes = new Set<string>(); for (const x of [...ls, ...(o.traits || []), ...(o.lu || (o.ou ? [o.ou] : [])), ...(o.dodge || [])]) { const id = M(x); if (id) nodes.add(id); } for (const m of (o.lm || Object.values(o.mods || {}))) { const id = M('mod:' + m); if (id) nodes.add(id); }
        if (o.style && o.style !== 'go') nodes.add('S_' + o.style);
        const mods: Record<string, string> = {}; for (const k in (o.mods || {})) { const id = M(k); if (id) mods[id] = o.mods[k]; }
        d.bl[w] = { style: o.style || 'go', sk: [0, 1, 2, 3].map(i => M((o.sk || [])[i] || null)), mods, ou: M(o.ou), nodes: [...nodes], _init: 1 }; }
      const pk = new Set<string>(d.perks || []); d.nodes = ['core', ...TREE.filter(n => n.pk && pk.has(n.pk)).map(n => n.id)]; }
    delete d.perks;
    // 中断中の挑戦で覚えていたものを失わないよう、この挑戦のSPを使ったぶん以上にしておく(レベル制はやめた)
    delete d.wx; delete d.cx; const r = this.rsp(); r.c = Math.max(r.c, this.cused()); for (const w in d.bl) r.w[w] = Math.max(r.w[w] ?? SP0, this.used(w));
    d.buildV = 3; Save.write(); },
  // 必要SPを見直した版への移行: 中断中の挑戦で覚えていたものは失わない(使ったSPを獲得済みとして扱う)
  migrate2() { const d: any = Save.d; if (d.eco === 2) return; d.eco = 2; const r = this.rsp(); r.c = Math.max(r.c, this.cused()); for (const w in (d.bl || {})) if (TR[w]) r.w[w] = Math.max(r.w[w] ?? SP0, this.used(w)); Save.write(); },
};
