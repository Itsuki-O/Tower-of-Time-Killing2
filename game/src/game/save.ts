// セーブ(この端末のブラウザに保存。引き継ぎコードは無し)
const KEY = 't2.save.v1';
export interface SaveData { sp: number; nodes: string[]; weapon: string; bestFloor: number; firstClear: boolean; hasKey: boolean; seenNews: string[]; kills: number; runs: number; pet: string | null; petLv: Record<string, number>; weapons: string[]; bestBase: number; bestEndless: number; roofClear: boolean; petsMet: string[]; mem: { dodge: number; far: number; near: number; runs: number }; settings: { bgm: number; se: number; shake: boolean; quality: 'auto' | 'high' | 'low'; keys: Record<string, string>; dmgNum: boolean; blur: boolean; bright: number; textSpeed: number; btnScale: number; btnAlpha: number; leftHand: boolean; stickFixed: boolean; vibrate: boolean }; dex: Record<string, number>; seenIntro: boolean }
const DEF: SaveData = { sp: 30, nodes: ['core'], weapon: 'sword', bestFloor: 0, firstClear: false, hasKey: false, seenNews: [], kills: 0, runs: 0, pet: null, petLv: {}, weapons: [], bestBase: 0, bestEndless: 0, roofClear: false, petsMet: [], mem: { dodge: 0, far: 0, near: 0, runs: 0 }, settings: { bgm: .6, se: .8, shake: true, quality: 'auto', keys: {}, dmgNum: true, blur: true, bright: 1, textSpeed: 1, btnScale: 1, btnAlpha: 1, leftHand: false, stickFixed: false, vibrate: true }, dex: {}, seenIntro: false };
export const Save = {
  d: structuredClone(DEF) as SaveData,
  load() { try { const s = localStorage.getItem(KEY); if (s) { const o = JSON.parse(s); this.d = Object.assign(structuredClone(DEF), o); this.d.settings = Object.assign(structuredClone(DEF.settings), o.settings || {}); if (o.runs > 0 && o.seenIntro === undefined) this.d.seenIntro = true; } } catch { } return this.d; },
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { } },
  reset() { this.d = structuredClone(DEF); this.write(); },
};
