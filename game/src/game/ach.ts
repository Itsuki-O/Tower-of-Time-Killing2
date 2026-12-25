// 実績(やりこみ): 条件を満たすと、着せ替え・武器の彩り・称号・強化ポイントがもらえる
import { Save } from './save';
import { Build } from './build';
export interface Skin { id: string; name: string; desc: string; hue: [number, number, number, number]; }
// hue: [色相, 彩度, 明るさ, 方式(3=ずらす/4=そろえる)] 肌と金の飾りは変えない
export const SKINS: Skin[] = [
  { id: 'base', name: 'いつもの旅装', desc: '塔に迷いこんだときの服。', hue: [0, 1, 1, 0] },
  { id: 'sky', name: '空色の旅装', desc: '晴れた日の空の色。', hue: [.1, 1, 1.05, 3] },
  { id: 'rose', name: '紅の装い', desc: '情熱の赤。', hue: [.47, 1.1, 1, 3] },
  { id: 'forest', name: '森の狩人', desc: '木漏れ日の緑。', hue: [-.2, .9, .95, 3] },
  { id: 'night', name: '夜の帳', desc: '星を縫いこんだ深い藍。', hue: [.68, .6, .72, 4] },
  { id: 'silver', name: '白銀の騎士', desc: '光を返す白い装束。', hue: [.6, .12, 1.25, 4] },
  { id: 'gold', name: '黄金の勇者', desc: '頂を目指す者の色。', hue: [.12, .85, 1.1, 4] },
  { id: 'shadow', name: '影法師', desc: '自分の影をまとう。', hue: [.75, .25, .5, 4] },
  { id: 'sakura', name: '桜の舞', desc: '春の花びらの色。', hue: [.93, .55, 1.15, 4] },
  { id: 'ember', name: '熾火', desc: '燃え残る炎の色。', hue: [.04, 1, .95, 4] },
  { id: 'deep', name: '深海', desc: '水没神殿の底の青。', hue: [.55, .9, .75, 4] },
  { id: 'exhero', name: '元英雄の写し', desc: '頂で眠っていた人と同じ色。', hue: [.7, .55, .85, 4] },
];
export const OUTFITS: { id: string; name: string; desc: string }[] = [
  { id: 'base', name: '旅人', desc: '塔に迷いこんだときの旅装。青い髪と赤いケープ。' },
  { id: 'knight', name: '白銀の騎士', desc: '胸当てと鎖帷子、青い外套。短く整えた髪に額当て。' },
  { id: 'mage', name: '星詠みの魔導士', desc: '金の縁取りの長衣と、とんがり帽子。長い銀の髪。' },
  { id: 'kimono', name: '流浪の剣客', desc: '白い着物に紺の羽織と袴。高く結った黒髪と鉢巻。' },
  { id: 'coat', name: '風来の冒険家', desc: '裾の長い革のコートと赤いマフラー。くせっ毛にゴーグル。' },
  { id: 'noble', name: '夜会の貴公子', desc: '燕尾の礼服に金の肩章。後ろへ撫でつけた金髪。' },
];
export const WCOLS: { id: string; name: string; col: number | null }[] = [
  { id: 'def', name: '武器そのまま', col: null }, { id: 'fire', name: '炎の軌跡', col: 0xff6a3a }, { id: 'ice', name: '氷の軌跡', col: 0x8ae8ff }, { id: 'thunder', name: '雷の軌跡', col: 0xfff06a },
  { id: 'sakura', name: '桜の軌跡', col: 0xffa8c8 }, { id: 'dark', name: '闇の軌跡', col: 0x9a6aff }, { id: 'gold', name: '黄金の軌跡', col: 0xffd84a }, { id: 'star', name: '星の軌跡', col: 0xe8f0ff }, { id: 'jade', name: '翠の軌跡', col: 0x5affb0 },
];
const c = (k: string) => Save.d.cnt?.[k] || 0;
const dexN = () => Object.keys(Save.d.dex || {}).length;
const learned = () => Object.values(Save.d.wn || {}).reduce((a, l) => a + l.length, 0);
const ougiOwned = () => Object.entries(Save.d.wn || {}).reduce((a, [w, l]) => a + l.filter(id => id.endsWith('_O')).length, 0);
// 実績のごほうびのSP(挑戦の途中で達成したときだけ。その層までの上限は超えない)
export const achSp = (v: number) => Math.max(1, Math.round(v / 6));
export interface Ach { id: string; name: string; desc: string; prog: () => number; goal: number; rw: { skin?: string; wcol?: string; title?: string; sp?: number; outfit?: string }; }
const A = (id: string, name: string, desc: string, prog: () => number, goal: number, rw: Ach['rw']): Ach => ({ id, name, desc, prog, goal, rw });
export const ACHS: Ach[] = [
  A('first', 'はじめの一歩', '塔に挑む', () => Save.d.runs, 1, { title: '迷いこんだ者', sp: 3 }),
  A('f10', '十の階段', '第10層に着く', () => Save.d.bestFloor, 10, { skin: 'sky', title: '階段を数える者' }),
  A('f25', '水の底から', '第25層に着く', () => Save.d.bestFloor, 25, { skin: 'deep', sp: 9 }),
  A('f50', '塔の半ば', '第50層に着く', () => Save.d.bestFloor, 50, { outfit: 'knight', skin: 'rose', title: '中腹の旅人' }),
  A('f75', '星の海', '第75層に着く', () => Save.d.bestFloor, 75, { wcol: 'star', sp: 18 }),
  A('f100', '王の間', '第100層の主を倒す', () => Save.d.bestFloor, 100, { skin: 'gold', title: '玉座を越えた者' }),
  A('roof', '頂の静けさ', '屋上で眠る人と手合わせする', () => Save.d.roofClear ? 1 : 0, 1, { skin: 'exhero', title: '英雄を継ぐ者' }),
  A('b50', '地下の影', '地下の塔で第50層に着く', () => Save.d.bestBase, 50, { skin: 'shadow', title: '影を歩む者' }),
  A('b100', '地の底', '地下の塔の第100層を越える', () => Save.d.bestBase, 100, { wcol: 'dark', title: '深淵を見た者' }),
  A('e30', '果てなき道', 'エンドレスで第30層に着く', () => Save.d.bestEndless, 30, { skin: 'silver', title: '果てを知らぬ者' }),
  A('k100', '百の敵', '敵を100体倒す', () => Save.d.kills, 100, { wcol: 'fire', sp: 6 }),
  A('k1000', '千の敵', '敵を1000体倒す', () => Save.d.kills, 1000, { outfit: 'kimono', skin: 'ember', title: '千人斬り' }),
  A('k5000', '万に迫る', '敵を5000体倒す', () => Save.d.kills, 5000, { wcol: 'gold', title: '伝説の剣客' }),
  A('boss10', '主を討つ者', '層の主を10体倒す', () => c('boss'), 10, { wcol: 'thunder', sp: 12 }),
  A('boss50', '主殺し', '層の主を50体倒す', () => c('boss'), 50, { title: '主殺し', sp: 36 }),
  A('ougi1', '奥義、解き放つ', '奥義を1回使う', () => c('ougi'), 1, { title: '奥義を知る者', sp: 6 }),
  A('ougi50', '極みの道', '奥義を50回使う', () => c('ougi'), 50, { wcol: 'jade', title: '極みの使い手' }),
  A('skill100', '技の冴え', '技を100回使う', () => c('skill'), 100, { wcol: 'ice', sp: 9 }),
  A('skill1000', '技の鬼', '技を1000回使う', () => c('skill'), 1000, { title: '技の鬼' }),
  A('dodge500', '見切り上手', '回避を500回する', () => c('dodge'), 500, { outfit: 'coat', skin: 'forest', title: '風のような' }),
  A('dmg1m', '百万の一撃', '与えたダメージの合計が100万', () => c('dmg'), 1000000, { title: '破壊の化身', sp: 30 }),
  A('learn30', '学びの徒', '技の書の項目を30個習得する', learned, 30, { sp: 12 }),
  A('learn150', '技の書を読み解く者', '技の書の項目を150個習得する', learned, 150, { title: '技の書の主' }),
  A('ougiAll3', '三つの奥義', '奥義を3つ習得する', ougiOwned, 3, { outfit: 'mage', skin: 'night', sp: 15 }),
  A('dex50', '図鑑づくり', '図鑑に50体の敵を載せる', dexN, 50, { sp: 12 }),
  A('dex200', '博物学者', '図鑑に200体の敵を載せる', dexN, 200, { outfit: 'noble', skin: 'sakura', title: '博物学者' }),
  A('dex500', '塔のすべて', '図鑑を500体まで埋める', dexN, 500, { wcol: 'sakura', title: '塔の語り部' }),
  A('pets6', 'お供の友', 'お供に6種出会う', () => (Save.d.petsMet || []).length, 6, { sp: 9 }),
  A('pets12', 'みんな友だち', 'お供12種すべてに出会う', () => (Save.d.petsMet || []).length, 12, { title: 'お供に好かれる者' }),
  A('weap8', '武器収集家', '武器を8種そろえる', () => 8 + (Save.d.weapons || []).filter(w => w !== 'hero').length, 16, { sp: 18 }),
  A('weapAll', '武器庫の主', 'すべての武器を手に入れる', () => (Save.d.weapons || []).length, 13, { title: '武器庫の主' }),
  A('runs20', '七転び八起き', '20回挑む', () => Save.d.runs, 20, { sp: 15 }),
  ...['sword', 'dagger', 'spear', 'bow', 'gadget', 'hammer', 'staff', 'brush'].map(w => A('mw_' + w, ({ sword: '剣', dagger: '双短剣', spear: '槍', bow: '弓', gadget: '機巧', hammer: '大鎚', staff: '杖', brush: '筆' } as any)[w] + 'の達人', `その武器で敵を300体倒す`, () => c('kill_' + w), 300, { title: ({ sword: '剣聖', dagger: '影の刃', spear: '槍の名手', bow: '百発百中', gadget: '機巧師', hammer: '大地を砕く者', staff: '大魔導', brush: '絵師の極み' } as any)[w], sp: 12 })),
];
export const Ach = {
  pending: [] as Ach[],
  check(onGet?: (a: Ach) => void) { const got = (Save.d.ach ||= {}); for (const a of ACHS) { if (got[a.id]) continue; if (a.prog() >= a.goal) { got[a.id] = Date.now(); if (a.rw.sp) (window as any).GAME?.gainSp?.(achSp(a.rw.sp), 0); onGet?.(a); } } Save.write(); },
  has(id: string) { return !!Save.d.ach?.[id]; },
  skinOpen(id: string) { return id === 'base' || ACHS.some(a => a.rw.skin === id && this.has(a.id)); },
  outfitOpen(id: string) { return id === 'base' || ACHS.some(a => a.rw.outfit === id && this.has(a.id)); },
  wcolOpen(id: string) { return id === 'def' || ACHS.some(a => a.rw.wcol === id && this.has(a.id)); },
  titles() { return ACHS.filter(a => a.rw.title && this.has(a.id)).map(a => a.rw.title!); },
  skin() { return SKINS.find(s => s.id === Save.d.skin) || SKINS[0]; },
  wcol(w: string, base: number) { const id = Save.d.wskin?.[w]; const c = WCOLS.find(x => x.id === id); return c && c.col !== null ? c.col : base; },
};
void Build;
