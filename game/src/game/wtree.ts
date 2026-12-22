// 武器ごとの「技の書」: 技(4つまで装備)・受け身・技強化・能力・要の力(1つだけ)・奥義(1つ装備)
import { Save } from './save';
export interface WNode { id: string; b: number; k: 'root' | 'skill' | 'pass' | 'stat' | 'up' | 'key' | 'ougi' | 'oup'; ctl?: number; n: string; d: string; cost: number; req: string[]; x: number; y: number; cd?: number; t?: any; on?: string; p?: number; st?: string; heal?: number; stat?: any; tgt?: string; up?: any; ex?: string[]; free?: number; name?: string; style?: string; elem?: string; }
export interface WTree { col: string; br: { n: string; col: string }[]; nodes: WNode[]; }
export const WT = {
  data: {} as Record<string, WTree>,
  async load(base: string) { try { this.data = await (await fetch(base + 'data/wtree.json')).json(); } catch { this.data = {}; } },
  tree(w: string) { return this.data[w]; },
  node(w: string, id: string) { return this.data[w]?.nodes.find(n => n.id === id); },
  owned(w: string): string[] { const o = (Save.d.wn ||= {}); if (!o[w]) o[w] = ['root']; const t = this.data[w]; if (t) for (const n of t.nodes) if (n.free && !o[w].includes(n.id)) o[w].push(n.id); return o[w]; },
  has(w: string, id: string) { return this.owned(w).includes(id); },
  pts(w: string) { const m = (Save.d.wm ||= {}); if (m[w] === undefined) m[w] = 3; return m[w]; },
  addPts(w: string, n: number) { this.pts(w); Save.d.wm[w] += n; },
  avail(w: string, n: WNode) { const o = this.owned(w); return !o.includes(n.id) && n.req.every(r => o.includes(r)) && !(n.ex || []).some(e => o.includes(e)); },
  unlock(w: string, id: string) { const n = this.node(w, id); if (!n || !this.avail(w, n) || this.pts(w) < n.cost) return false; Save.d.wm[w] -= n.cost; this.owned(w).push(id); const L = this.load_(w);
    if (n.k === 'skill') { const i = L.sk.indexOf(null as any); if (i >= 0) L.sk[i] = id; else if (L.sk.length < 4) L.sk.push(id); }
    if (n.k === 'ougi' && !L.ou) L.ou = id; Save.write(); return true; },
  load_(w: string): { sk: (string | null)[]; ou: string | null } { const l = (Save.d.wl ||= {}); if (!l[w]) { const o = this.owned(w); const sk = o.filter(id => this.node(w, id)?.k === 'skill').slice(0, 4); while (sk.length < 4) sk.push(null as any); l[w] = { sk, ou: null }; } return l[w]; },
  equip(w: string, slot: number, id: string | null) { const L = this.load_(w); const j = L.sk.indexOf(id); if (id && j >= 0) L.sk[j] = L.sk[slot]; L.sk[slot] = id; Save.write(); },
  // 技に「技強化」を重ねたもの
  skill(w: string, id: string) { const n = this.node(w, id); if (!n || !n.t) return null; const t = { ...n.t }; let cd = n.cd || 6; for (const u of this.data[w].nodes) if (u.k === 'up' && u.tgt === id && this.has(w, u.id)) { const { dmgMul, cdMul, ...rest } = u.up || {}; Object.assign(t, rest); if (dmgMul) t.dmg = (t.dmg ?? 1) * dmgMul; if (cdMul) cd *= cdMul; } return { n, t, cd: Math.round(cd * 10) / 10 }; },
  passives(w: string) { return this.data[w] ? this.data[w].nodes.filter(n => (n.k === 'pass' || (n.k === 'key' && n.t)) && this.has(w, n.id)) : []; },
  // 能力値への加算(攻撃・会心・体力・守り・速さ・回避・技の待ち・届く距離)
  stats(w: string) { const r = { atk: 1, aspd: 1, crit: 0, critd: 0, hp: 0, def: 0, spd: 1, dodge: 1, cdr: 1, reach: 1, ddist: 1, iframe: 1, atkMove: 0, dodge2: 0, chgspd: 1, gauge: 1 }; if (!this.data[w]) return r;
    for (const n of this.data[w].nodes) { if (!n.stat || !this.has(w, n.id)) continue; const s = n.stat, a = s.add || {}, m = s.mul || {};
      r.atk *= m.atk || 1; r.aspd *= m.atkSpd || 1; r.crit += a.crit || 0; r.critd += a.critMul || 0; r.hp += a.maxHp || 0; r.def += (a.def || 0) * .03; r.spd *= m.moveSpd || 1; r.dodge *= m.dodgeRech || 1; r.cdr *= m.cdr || 1; r.reach *= s.reachMul || 1; r.ddist *= m.dodgeDist || 1; r.iframe *= m.iframe || 1; r.atkMove += a.atkMove || 0; r.dodge2 += a.dodge2 || 0; r.chgspd *= m.chgspd || 1; r.gauge *= m.gauge || 1; }
    return r; },
};
