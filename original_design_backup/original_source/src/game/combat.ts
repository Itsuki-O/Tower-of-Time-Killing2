// 戦闘の記録: 実際に与えた・受けたダメージを全部ここに通す。DPS測定・挑戦結果の統計はすべてこの記録から計算する
export interface SrcStat { dmg: number; hits: number; crits: number; critDmg: number; max: number; uses: number }
export interface WhoStat { dmg: number; attacks: number; hits: number; taken: number }
export interface Session { label: string; date: number; time: number; total: number; taken: number; kills: number; attacks: number; hits: number; crits: number; critDmg: number; src: Record<string, SrcStat>; who: Record<string, WhoStat>; buckets: number[]; maxDps: number; normal: number; skill: number }
const blank = (label: string): Session => ({ label, date: Date.now(), time: 0, total: 0, taken: 0, kills: 0, attacks: 0, hits: 0, crits: 0, critDmg: 0, src: {}, who: {}, buckets: [], maxDps: 0, normal: 0, skill: 0 });
export class Combat {
  s: Session = blank(''); cur = { src: '通常攻撃', who: 'hero' }; win: { t: number; v: number }[] = []; running = true;
  start(label: string) { this.s = blank(label); this.win = []; this.running = true; }
  restore(s: Session) { this.s = s; this.win = []; }
  setSrc(src: string, who = 'hero') { this.cur = { src, who }; }
  W(k: string) { return this.s.who[k] ||= { dmg: 0, attacks: 0, hits: 0, taken: 0 }; }
  S(k: string) { return this.s.src[k] ||= { dmg: 0, hits: 0, crits: 0, critDmg: 0, max: 0, uses: 0 }; }
  tick(dt: number) { if (!this.running) return; this.s.time += dt; const i = Math.floor(this.s.time); while (this.s.buckets.length <= i) this.s.buckets.push(0); const now = this.s.time; this.win = this.win.filter(x => now - x.t < 3); const d = this.dpsNow(); if (this.s.time > 1 && d > this.s.maxDps) this.s.maxDps = d; }
  dealt(amt: number, crit: boolean, src = this.cur.src, who = this.cur.who) { if (who === 'hero') (window as any).TUT?.ev('hit'); const s = this.s; s.total += amt; s.hits++; if (crit) { s.crits++; s.critDmg += amt; } const S = this.S(src); S.dmg += amt; S.hits++; if (crit) { S.crits++; S.critDmg += amt; } S.max = Math.max(S.max, amt); const w = this.W(who); w.dmg += amt; w.hits++;
    const i = Math.floor(s.time); while (s.buckets.length <= i) s.buckets.push(0); s.buckets[i] += amt; this.win.push({ t: s.time, v: amt }); if (who === 'hero') { if (src === '通常攻撃' || src === '溜め攻撃' || src === '反撃') s.normal += amt; else s.skill += amt; } }
  strike(hit: boolean) { const s: any = this.s; s.strikes = (s.strikes || 0) + 1; if (hit) s.strikeHits = (s.strikeHits || 0) + 1; }
  attempt(who = 'hero') { this.s.attacks++; this.W(who).attacks++; }
  taken(amt: number, who = 'hero') { this.s.taken += amt; this.W(who).taken += amt; }
  skillUse(name: string) { const k = name.includes(':') ? name : '技:' + name; this.S(k).uses++; this.attempt('hero'); }
  kill() { this.s.kills++; }
  dpsNow() { const v = this.win.reduce((a, x) => a + x.v, 0); return v / Math.min(3, Math.max(.5, this.s.time)); }
  avg() { return this.s.total / Math.max(1, this.s.time); }
}
