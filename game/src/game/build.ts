// ビルド編成: 武器ごとに「流派・技(4つ)・技の改造・特性・回避の型・奥義」を、SPの上限の中で選んで組む。
// 取り外しはいつでも自由(拠点で組み替え)。上限は全部の合計より大幅に小さいので、何を取るかがビルドになる。
// 共通の「心得」も、キャラLvで獲得する共通SPで覚える。獲得できるSPの総量には上限がある(=全部覚えられる量)。
import { Save } from './save';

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
// ---- 共通の心得(共通SPの上限の中で選ぶ) ----
export const PERKS: LibTrait[] = [
  { id: 'p_hp', n: '頑健', d: '体力+20。', cost: 2, stat: { hp: 20 } }, { id: 'p_hp2', n: '金剛', d: '体力+40、移動速度-5%。', cost: 4, stat: { hp: 40, spd: -.05 } },
  { id: 'p_def', n: '鉄壁', d: '受けるダメージ-8%。', cost: 3, stat: { def: .08 } }, { id: 'p_crit', n: '鋭眼', d: '会心率+6%。', cost: 3, stat: { crit: .06 } },
  { id: 'p_critd', n: '必殺', d: '会心ダメージ+30%。', cost: 3, stat: { critd: .3 } }, { id: 'p_spd', n: '俊足', d: '移動速度+8%。', cost: 2, stat: { spd: .08 } },
  { id: 'p_chg', n: '渾身', d: '溜め攻撃+25%、溜めが速い+15%。', cost: 3, stat: { chg: .25, chgspd: .15 } }, { id: 'p_fin', n: '締めの一撃', d: '3段目の威力+25%。', cost: 3, stat: { fin: .25 } },
  { id: 'p_area', n: '広域', d: '範囲攻撃の広さ+15%。', cost: 3, stat: { area: .15 } }, { id: 'p_regen', n: '息吹', d: '部屋を片付けると体力回復+8。', cost: 3, stat: { regen: 8 } },
  { id: 'p_guts', n: '不屈', d: '一度だけ倒れずに耐える。', cost: 5, stat: { guts: 1 } }, { id: 'p_luck', n: '天運', d: 'まれに攻撃を無効にする(5%)。', cost: 4, stat: { dodgeLuck: .05 } },
  { id: 'p_sp', n: '収集家', d: '敵から得る経験(SPの伸び)+20%。', cost: 2, stat: { sp: .2 } },
  { id: 'p_first', n: '先手必勝', d: '体力が満タンの敵へのダメージ+50%。', cost: 4, tag: 'first' }, { id: 'p_back', n: '背水', d: '体力3割以下で攻撃+35%。', cost: 4, tag: 'back' },
  { id: 'p_vamp', n: '吸血', d: '与えたダメージの1%を回復する。', cost: 5, tag: 'vamp' },
  { id: 'p_pet', n: '絆', d: 'お供の攻撃+30%。', cost: 3, stat: { pet: .3 } }, { id: 'p_petdef', n: '守護獣', d: 'お供の受けるダメージ-40%、お供の体力+50%。', cost: 3, tag: 'petDef' },
  { id: 'p_petsyn', n: '号令', d: 'お供の攻撃が当たると、主人公の攻撃+10%(3秒)。', cost: 4, tag: 'petSyn' }, { id: 'p_mark', n: '連携の印', d: 'お供が当てた敵に、主人公の攻撃が+20%。', cost: 4, tag: 'petMark' },
];
const LIB: Record<string, Lib> = {};
const cnt = (w: string) => Object.keys(LIB).length && LIB[w];
export const Build = {
  async load(base: string) { let D: any = {}; try { D = await (await fetch(base + 'data/skilllib.json')).json(); } catch { }
    for (const w in D) { const T = D[w]; const brc = (b: number) => T.br?.[b]?.col || T.col; const L: Lib = { col: T.col, skills: [], traits: [], ougi: [] }; const seen = new Set<string>(); let si = 0;
      for (const n of T.nodes) {
        if (n.k === 'skill') { const j = L.skills.filter(s => s.col === brc(n.b)).length; L.skills.push({ id: 's' + (si++), n: n.n, d: n.d, cd: n.cd || 6, t: n.t, cost: [2, 3, 3, 4, 5][Math.min(4, j)], col: brc(n.b) }); }
        else if ((n.k === 'pass' || n.k === 'key') && !seen.has(n.n)) { seen.add(n.n); L.traits.push({ id: 't' + L.traits.length, n: n.n, d: n.d, cost: n.k === 'key' ? 5 : 3, on: n.on, p: n.p, t: n.t, heal: n.heal, st: n.st }); }
        else if (n.k === 'stat' && !seen.has(n.n) && !/回避|受付|二の足|息継ぎ|奥義の心得/.test(n.n)) { seen.add(n.n); L.traits.push({ id: 't' + L.traits.length, n: n.n, d: n.d, cost: 2, stat: n.stat }); }
        else if (n.k === 'ougi') L.ougi.push({ id: 'o' + L.ougi.length, n: n.n, name: n.name, d: n.d, style: n.style, elem: n.elem || undefined, cost: 6, col: brc(n.b) }); }
      L.traits.push({ id: 'tg', n: '奥義の心得', d: '奥義ゲージが20%たまりやすい。', cost: 2, stat: { mul: { gauge: 1.2 } } });
      LIB[w] = L; } void cnt; },
  lib(w: string) { return LIB[w]; },
  // ---- 経験と上限 ----
  wxp(w: string) { const x = (Save.d.wx ||= {}); return x[w] || 0; },
  addWxp(w: string, v: number) { const x = (Save.d.wx ||= {}); x[w] = (x[w] || 0) + v; },
  wlv(w: string) { return Math.min(20, Math.floor(Math.sqrt(this.wxp(w) / 4))); },
  // ---- SP: 武器Lv・キャラLvが上がるたびに獲得。獲得できる総量には上限があり、その上限は「その武器で覚えられるもの全部」の合計 ----
  // (上限まで貯めれば、どの技も取り逃さない。途中では何を先に覚えるかを選ぶ)
  wmax(w: string) { const L = LIB[w]; if (!L) return 0; const st = new Set(this.starters(w)); let s = 0; for (const x of L.skills) if (!st.has(x.id)) s += x.cost; for (const x of L.traits) s += x.cost; for (const x of L.ougi) s += x.cost; for (const x of DCARDS) s += x.cost; for (const m of this.modList(w)) s += m.cost; return s; },
  wearn(w: string) { return Math.round(this.wmax(w) * this.wlv(w) / 20); },
  wcap(w: string) { return this.wearn(w); },
  cmax() { return PERKS.reduce((a, p) => a + p.cost, 0); },
  cearn() { return Math.round(this.cmax() * this.clv() / 17); },
  ccap() { return this.cearn(); },
  cxp() { return Save.d.cx || 0; }, addCxp(v: number) { Save.d.cx = (Save.d.cx || 0) + v; },
  clv() { return Math.min(17, Math.floor(Math.sqrt(this.cxp() / 5))); },
  nextW(w: string) { const l = this.wlv(w); return l >= 20 ? null : 4 * (l + 1) * (l + 1); }, nextC() { const l = this.clv(); return l >= 17 ? null : 5 * (l + 1) * (l + 1); },
  starters(w: string) { const L = LIB[w]; return L ? [...new Set(L.skills.map(s => s.col))].map(c => L.skills.find(s => s.col === c)!.id).slice(0, 4) : []; },
  modList(w: string) { const L = LIB[w]; if (!L) return []; const ids = new Set<string>(); for (const s of L.skills) for (const m of modsFor(s.t)) ids.add(m.id); return MODS.filter(m => ids.has(m.id)); },
  // ---- 覚えたもの / 付けているもの ----
  lo(w: string): Loadout { const B = (Save.d.bl ||= {}); if (!B[w]) { const f = this.starters(w); B[w] = { style: 'go', sk: [...f, null, null, null, null].slice(0, 4), mods: {}, traits: [], dodge: [], ou: null, ls: [...f], lu: [], lm: [] } as any; } const o: any = B[w]; o.ls ||= this.starters(w); o.lu ||= o.ou ? [o.ou] : []; o.lm ||= [...new Set(Object.values(o.mods || {}))]; return o; },
  costOf(w: string, kind: string, id: string) { const L = LIB[w]; if (kind === 'sk') return this.starters(w).includes(id) ? 0 : L.skills.find(x => x.id === id)?.cost || 0; if (kind === 'tr') return L.traits.find(x => x.id === id)?.cost || 0; if (kind === 'ou') return L.ougi.find(x => x.id === id)?.cost || 0; if (kind === 'dg') return DCARDS.find(x => x.id === id)?.cost || 0; if (kind === 'mod') return MODS.find(x => x.id === id)?.cost || 0; return 0; },
  used(w: string) { const o: any = this.lo(w); let s = 0; for (const id of o.ls) s += this.costOf(w, 'sk', id); for (const id of o.traits) s += this.costOf(w, 'tr', id); for (const id of o.lu) s += this.costOf(w, 'ou', id); for (const id of o.dodge) s += this.costOf(w, 'dg', id); for (const id of o.lm) s += this.costOf(w, 'mod', id); return s; },
  free(w: string) { return Math.max(0, this.wearn(w) - this.used(w)); },
  cused() { let s = 0; for (const id of (Save.d.perks || [])) s += PERKS.find(p => p.id === id)?.cost || 0; return s; },
  has(w: string, kind: string, id: string) { const o: any = this.lo(w); return (kind === 'sk' ? o.ls : kind === 'tr' ? o.traits : kind === 'ou' ? o.lu : kind === 'dg' ? o.dodge : o.lm).includes(id); },
  // 覚える(SPを使う)。特性・回避の型は覚えた時点でずっと効く
  learn(w: string, kind: 'sk' | 'tr' | 'ou' | 'dg' | 'mod', id: string) { if (this.has(w, kind, id)) return true; const c = this.costOf(w, kind, id); if (c > this.free(w)) return false; const o: any = this.lo(w); (kind === 'sk' ? o.ls : kind === 'tr' ? o.traits : kind === 'ou' ? o.lu : kind === 'dg' ? o.dodge : o.lm).push(id); if (kind === 'ou' && !o.ou) o.ou = id; if (kind === 'sk') { const e = o.sk.indexOf(null); if (e >= 0) o.sk[e] = id; } Save.write(); return true; },
  // 覚え直し: 最初の技以外を忘れて、使ったSPを全部戻す
  reset(w: string) { const o: any = this.lo(w); const f = this.starters(w); o.ls = [...f]; o.traits = []; o.lu = []; o.dodge = []; o.lm = []; o.mods = {}; o.ou = null; o.sk = [...f, null, null, null, null].slice(0, 4); Save.write(); },
  // 付け替え(SPは使わない。覚えた技だけ)
  setSkill(w: string, slot: number, id: string | null) { const o: any = this.lo(w); if (id && !o.ls.includes(id)) return false; const j = id ? o.sk.indexOf(id) : -1; const old = o.sk[slot]; if (j >= 0) { o.sk[j] = old; o.sk[slot] = id; Save.write(); return true; } if (old) delete o.mods[old]; o.sk[slot] = id; Save.write(); return true; },
  setMod(w: string, sid: string, mid: string | null) { const o: any = this.lo(w); const cur = o.mods[sid]; if (!mid || cur === mid) { delete o.mods[sid]; Save.write(); return true; } if (!o.lm.includes(mid)) return false; o.mods[sid] = mid; Save.write(); return true; },
  setOugi(w: string, id: string) { const o: any = this.lo(w); if (!o.lu.includes(id)) return false; o.ou = id; Save.write(); return true; },
  setStyle(w: string, id: string) { this.lo(w).style = id; Save.write(); },
  learnPerk(id: string) { const P = (Save.d.perks ||= []); if (P.includes(id)) return true; const c = PERKS.find(p => p.id === id)!.cost; if (this.cused() + c > this.cearn()) return false; P.push(id); Save.write(); return true; },
  resetPerks() { Save.d.perks = []; Save.write(); },
  togglePerk(id: string) { return this.learnPerk(id); },
  // ---- 戦闘へ渡す ----
  load_(w: string) { const o = this.lo(w); return { sk: o.sk, ou: this.ougi(w)?.id || null }; },
  skill(w: string, id: string) { const L = LIB[w]; const s = L?.skills.find(x => x.id === id); if (!s) return null; const t = JSON.parse(JSON.stringify(s.t)); const c = { cd: s.cd }; const o = this.lo(w); const m = MODS.find(x => x.id === o.mods[id]); if (m) m.apply(t, c);
    const sty = STYLES.find(x => x.id === o.style); if (sty?.stat.skill) t.dmg = (t.dmg ?? 1) * (1 + sty.stat.skill); return { n: { n: s.n, d: s.d }, t, cd: Math.round(c.cd * 10) / 10, mod: m?.n }; },
  passives(w: string) { const L = LIB[w], o = this.lo(w); if (!L) return []; return o.traits.map(id => L.traits.find(x => x.id === id)!).filter(t => t && t.on); },
  hasTag(w: string, tag: string) { const o = this.lo(w); return o.dodge.some(id => DCARDS.find(x => x.id === id)?.tag === tag) || (Save.d.perks || []).some(id => PERKS.find(p => p.id === id)?.tag === tag); },
  ougi(w: string) { const L = LIB[w], o = this.lo(w); const u = o.ou ? L?.ougi.find(x => x.id === o.ou) || null : null; return u || ((window as any).TUT?.i === 9 && L?.ougi[0]) || null; }, // チュートリアルの奥義の項目では、まだ覚えていなくてもお試しで使える
  style(w: string) { return STYLES.find(s => s.id === this.lo(w).style) || STYLES[0]; },
  // 能力値: 共通の心得 + 武器の特性・回避の型・流派
  stats(w: string) { const r: any = { atk: 1, crit: .05, critd: 1.5, hp: 100, def: 0, spd: 1, dodge: 1, iframe: 1, ddist: 1, chg: 1, chgspd: 1, area: 1, sp: 1, norm: 1, aspd: 1, lunge: 1, fin: 1, regen: 0, guts: 0, after: 0, dodge2: 0, luck: 0, dodgeLuck: 0, pet: 1, cdr: 1, reach: 1, atkMove: 0, gauge: 1 };
    const add = (s: any) => { for (const k in s) { const v = s[k]; if (k === 'mul' || k === 'add') continue; if (k === 'dodge') r.dodge *= v; else if (k === 'iframe' || k === 'ddist') r[k] *= v; else if (k === 'cdr') r.cdr *= 1 - v; else if (k === 'skill') { } else if (k === 'atk' && v === 1) { } else r[k] = (r[k] ?? 0) + v; }
      const m = s.mul || {}, a = s.add || {}; r.atk *= m.atk || 1; r.aspd *= m.atkSpd || 1; r.crit += a.crit || 0; r.critd += a.critMul || 0; r.hp += a.maxHp || 0; r.def += (a.def || 0) * .03; r.spd *= m.moveSpd || 1; r.dodge *= m.dodgeRech || 1; r.cdr *= m.cdr || 1; r.reach *= s.reachMul || 1; r.ddist *= m.dodgeDist || 1; r.iframe *= m.iframe || 1; r.atkMove += a.atkMove || 0; r.dodge2 += a.dodge2 || 0; r.chgspd *= m.chgspd || 1; r.gauge *= m.gauge || 1; };
    for (const id of (Save.d.perks || [])) { const p = PERKS.find(x => x.id === id); if (p?.stat) add(p.stat); }
    const L = LIB[w]; if (L) { const o = this.lo(w); add(this.style(w).stat); for (const id of o.traits) { const t = L.traits.find(x => x.id === id); if (t?.stat) add(t.stat); } for (const id of o.dodge) { const d = DCARDS.find(x => x.id === id); if (d?.stat) add(d.stat); } }
    r.def = Math.min(.7, r.def); r.dodge2 = Math.min(1, r.dodge2); return r; },
  // 旧来の強化(技の書・共通ツリー)を撤去し、使ったポイントは経験として引き継ぐ
  migrate() { const d: any = Save.d; if (d.buildV >= 1) return; d.wx = d.wx || {}; for (const w in (d.wm || {})) d.wx[w] = (d.wx[w] || 0) + (d.wm[w] || 0) * 3; for (const w in (d.wn || {})) d.wx[w] = (d.wx[w] || 0) + (d.wn[w] || []).length * 6;
    d.cx = (d.cx || 0) + (d.sp || 0) * 2 + ((d.nodes || []).length - 1) * 8; delete d.wn; delete d.wl; delete d.wm; d.nodes = []; d.sp = 0; d.perks = []; d.bl = {}; d.buildV = 1; Save.write(); },
  // v2: 「上限の中で付け外し」から「獲得したSPで覚える(獲得総量に上限)」へ。付けていたものは覚えたことにする
  migrate2() { const d: any = Save.d; if (d.buildV >= 2) return; for (const w in (d.bl || {})) { const o = d.bl[w]; o.ls = [...new Set([...this.starters(w), ...(o.sk || []).filter(Boolean)])]; o.lu = o.ou ? [o.ou] : []; o.lm = [...new Set(Object.values(o.mods || {}))]; } d.buildV = 2; Save.write(); },
};
