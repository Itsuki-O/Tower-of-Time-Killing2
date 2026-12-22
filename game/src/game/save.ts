// セーブ(この端末のブラウザに保存。引き継ぎコードは無し)
const KEY = 't2.save.v1';
export interface SaveData { sp: number; nodes: string[]; weapon: string; bestFloor: number; firstClear: boolean; hasKey: boolean; seenNews: string[]; kills: number; runs: number; pet: string | null; petLv: Record<string, number>; settings: { bgm: number; se: number; shake: boolean; quality: 'auto' | 'high' | 'low' } }
const DEF: SaveData = { sp: 30, nodes: ['core'], weapon: 'sword', bestFloor: 0, firstClear: false, hasKey: false, seenNews: [], kills: 0, runs: 0, pet: null, petLv: {}, settings: { bgm: .6, se: .8, shake: true, quality: 'auto' } };
export const Save = {
  d: structuredClone(DEF) as SaveData,
  load() { try { const s = localStorage.getItem(KEY); if (s) this.d = Object.assign(structuredClone(DEF), JSON.parse(s)); } catch { } return this.d; },
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { } },
  reset() { this.d = structuredClone(DEF); this.write(); },
};
