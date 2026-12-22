// ---- 武器(最初から使える8種) ----
export type HitShape = { kind: 'arc'; r: number; a: number } | { kind: 'line'; len: number; w: number } | { kind: 'proj'; spd: number; n?: number; spread?: number; pierce?: boolean; size?: number } | { kind: 'aoe'; r: number; ahead: number } | { kind: 'ring'; r: number };
export interface Step { anim: string; dur: number; hit: number; shape: HitShape; dmg: number; lunge?: number; shock?: boolean; multi?: number; }
export interface Weapon { id: string; name: string; role: string; desc: string; col: number; steps: Step[]; charge: Step; spd: number; }
const S = (anim: string, dur: number, hit: number, shape: HitShape, dmg: number, x: Partial<Step> = {}): Step => Object.assign({ anim, dur, hit, shape, dmg }, x);
export const WEAPONS: Weapon[] = [
  { id: 'sword', name: '剣', role: '剣士', desc: '振り・斬り上げ・振り下ろしの三連。溜めで鋭い突き。', col: 0xbfe4ff, spd: 1,
    steps: [S('sword_0', .34, .12, { kind: 'arc', r: 2.5, a: 2.4 }, 1, { lunge: .5 }), S('sword_1', .34, .12, { kind: 'arc', r: 2.5, a: 2.2 }, 1.1, { lunge: .4 }), S('sword_2', .48, .2, { kind: 'arc', r: 2.8, a: 1.7 }, 1.7, { lunge: .7, shock: true })],
    charge: S('sword_3', .5, .26, { kind: 'line', len: 4.8, w: 1.1 }, 2.6, { lunge: 2.2 }) },
  { id: 'dagger', name: '双短剣', role: '軽業師', desc: '素早い連続の突きと斬り。溜めで回転斬り。', col: 0xd8ffd0, spd: 1.12,
    steps: [S('dagger_0', .2, .07, { kind: 'line', len: 2, w: 1 }, .6, { lunge: .35 }), S('dagger_1', .22, .08, { kind: 'arc', r: 2, a: 2 }, .65, { lunge: .3 }), S('dagger_2', .3, .1, { kind: 'arc', r: 2.2, a: 2.6 }, .9, { lunge: .5, multi: 2 })],
    charge: S('dagger_3', .45, .2, { kind: 'ring', r: 2.4 }, 2, { multi: 3 }) },
  { id: 'spear', name: '槍', role: '騎士', desc: '遠くまで届く突き。三段目は薙ぎ払い。溜めで突進突き。', col: 0xfff0b8, spd: .96,
    steps: [S('spear_0', .34, .14, { kind: 'line', len: 3.8, w: .9 }, 1, { lunge: .4 }), S('spear_1', .34, .12, { kind: 'line', len: 4, w: .9 }, 1.1, { lunge: .4, multi: 2 }), S('spear_2', .44, .18, { kind: 'arc', r: 3.4, a: 2.6 }, 1.4, { lunge: .3 })],
    charge: S('spear_3', .55, .3, { kind: 'line', len: 6, w: 1.2 }, 2.8, { lunge: 3.4 }) },
  { id: 'bow', name: '弓', role: '狩人', desc: '離れて射る。連射と貫く矢。溜めで大矢。', col: 0xc8ffb0, spd: 1.02,
    steps: [S('bow_0', .32, .16, { kind: 'proj', spd: 24 }, .9), S('bow_1', .3, .1, { kind: 'proj', spd: 24, n: 2, spread: .18 }, .7), S('bow_2', .42, .22, { kind: 'proj', spd: 28, pierce: true }, 1.4)],
    charge: S('bow_3', .5, .28, { kind: 'proj', spd: 32, pierce: true, size: 2 }, 3) },
  { id: 'gadget', name: '機巧', role: '技師', desc: '小型の機械で撃つ・投げる・砲撃。', col: 0xffd080, spd: 1,
    steps: [S('gadget_0', .26, .1, { kind: 'proj', spd: 26 }, .8), S('gadget_1', .4, .2, { kind: 'aoe', r: 1.9, ahead: 4.2 }, 1.3, { shock: true }), S('gadget_2', .46, .2, { kind: 'proj', spd: 18, size: 2.2, pierce: true }, 1.7)],
    charge: S('gadget_3', .5, .3, { kind: 'aoe', r: 2.8, ahead: 5 }, 2.6, { shock: true }) },
  { id: 'hammer', name: '大鎚', role: '重戦士', desc: '重い一撃。叩きつけは衝撃波。溜めで大地割り。', col: 0xffb080, spd: .86,
    steps: [S('hammer_0', .5, .24, { kind: 'arc', r: 2.8, a: 2.5 }, 1.5, { lunge: .3 }), S('hammer_1', .58, .3, { kind: 'aoe', r: 2.7, ahead: 1.6 }, 2, { shock: true }), S('hammer_2', .56, .22, { kind: 'ring', r: 2.9 }, 1.6)],
    charge: S('hammer_3', .7, .4, { kind: 'aoe', r: 3.8, ahead: 1.8 }, 3.4, { shock: true }) },
  { id: 'staff', name: '杖', role: '魔術師', desc: '魔弾・雷・円陣。溜めで隕石。', col: 0xd8b8ff, spd: 1,
    steps: [S('staff_0', .34, .16, { kind: 'proj', spd: 16, size: 1.4 }, 1.1), S('staff_1', .44, .24, { kind: 'aoe', r: 2.1, ahead: 4.5 }, 1.4, { shock: true }), S('staff_2', .44, .2, { kind: 'ring', r: 2.6 }, 1.3)],
    charge: S('staff_3', .7, .44, { kind: 'aoe', r: 3.2, ahead: 5.5 }, 2.8, { shock: true }) },
  { id: 'brush', name: '筆', role: '絵師', desc: '墨で払う・跳ねる・円を描く。溜めで大きな一筆。', col: 0x9ab8ff, spd: 1,
    steps: [S('brush_0', .36, .14, { kind: 'arc', r: 2.9, a: 2.2 }, 1, { lunge: .3 }), S('brush_1', .34, .14, { kind: 'line', len: 3.6, w: 1.3 }, 1.1, { lunge: .3 }), S('brush_2', .46, .2, { kind: 'ring', r: 2.5 }, 1.4)],
    charge: S('brush_3', .6, .32, { kind: 'line', len: 6.4, w: 1.6 }, 2.7, { lunge: 1.2 }) },

  // ---- 塔で見つかる武器(層の主を倒すと手に入る) ----
  { id: 'katana', name: '刀', role: '侍', desc: '鞘から走る居合。三連の斬撃。溜めで一閃の居合斬り。', col: 0xe8f0ff, spd: 1.1,
    steps: [S('katana_0', .3, .1, { kind: 'arc', r: 2.6, a: 2.2 }, 1.05, { lunge: .5 }), S('katana_1', .3, .1, { kind: 'arc', r: 2.6, a: 2.4 }, 1.1, { lunge: .5 }), S('katana_2', .42, .18, { kind: 'arc', r: 2.9, a: 1.6 }, 1.8, { lunge: .8 })],
    charge: S('katana_3', .5, .26, { kind: 'line', len: 7, w: 1.2 }, 3.2, { lunge: 4.5 }) },
  { id: 'axe', name: '大斧', role: '戦斧使い', desc: '肩から振り下ろす重い斧。溜めで回転斬り。', col: 0xffc8a0, spd: .84,
    steps: [S('axe_0', .52, .26, { kind: 'arc', r: 2.8, a: 2.2 }, 1.7, { lunge: .4 }), S('axe_1', .58, .3, { kind: 'aoe', r: 2.4, ahead: 1.6 }, 2.1, { shock: true }), S('axe_2', .56, .22, { kind: 'ring', r: 3 }, 1.7)],
    charge: S('axe_3', .72, .4, { kind: 'ring', r: 3.6 }, 3.2, { multi: 2, shock: true }) },
  { id: 'scythe', name: '大鎌', role: '死神', desc: '大きく弧を描いて刈り取る。溜めで周りを薙ぐ大回転。', col: 0xc8a8ff, spd: .92,
    steps: [S('scythe_0', .44, .2, { kind: 'arc', r: 3.4, a: 2.8 }, 1.3, { lunge: .3 }), S('scythe_1', .44, .2, { kind: 'arc', r: 3.4, a: 2.8 }, 1.3, { lunge: .3 }), S('scythe_2', .52, .22, { kind: 'ring', r: 3.4 }, 1.6, { multi: 2 })],
    charge: S('scythe_3', .66, .32, { kind: 'ring', r: 4.2 }, 2.9, { multi: 3 }) },
  { id: 'whip', name: '鞭', role: '調教師', desc: '遠くまでしなる一打。溜めで周りを打つ円の鞭。', col: 0xffe0a0, spd: 1.05,
    steps: [S('whip_0', .32, .14, { kind: 'line', len: 4.8, w: .8 }, .9), S('whip_1', .32, .14, { kind: 'line', len: 4.8, w: .8 }, .95), S('whip_2', .44, .2, { kind: 'arc', r: 4.2, a: 2.2 }, 1.3)],
    charge: S('whip_3', .55, .28, { kind: 'ring', r: 4.4 }, 2.4, { multi: 2 }) },
  { id: 'fist', name: '拳甲', role: '拳士', desc: '速い拳の連打。溜めで突き上げる昇拳。', col: 0xffa080, spd: 1.25,
    steps: [S('fist_0', .18, .06, { kind: 'line', len: 1.8, w: 1.1 }, .65, { lunge: .4 }), S('fist_1', .18, .06, { kind: 'line', len: 1.8, w: 1.1 }, .7, { lunge: .4 }), S('fist_2', .3, .12, { kind: 'arc', r: 2.2, a: 2.4 }, 1.2, { lunge: .6, multi: 3 })],
    charge: S('fist_3', .45, .22, { kind: 'aoe', r: 2.2, ahead: 1.2 }, 3, { shock: true, lunge: 1 }) },
  { id: 'chakram', name: '戦輪', role: '投擲手', desc: '敵をつらぬく円刃を投げる。溜めで巨大な輪。', col: 0x9af0ff, spd: 1.05,
    steps: [S('chakram_0', .3, .14, { kind: 'proj', spd: 20, pierce: true, size: 1.4 }, .85), S('chakram_1', .3, .14, { kind: 'proj', spd: 20, pierce: true, size: 1.4, n: 2, spread: .3 }, .75), S('chakram_2', .4, .2, { kind: 'proj', spd: 22, pierce: true, size: 2 }, 1.3)],
    charge: S('chakram_3', .5, .28, { kind: 'proj', spd: 16, pierce: true, size: 3.4 }, 2.6) },
  { id: 'tome', name: '魔導書', role: '賢者', desc: '頁から魔弾を放つ。三段目は追尾の三連弾。溜めで魔法陣。', col: 0xa8c8ff, spd: 1,
    steps: [S('tome_0', .32, .14, { kind: 'proj', spd: 18, size: 1.3 }, 1), S('tome_1', .34, .16, { kind: 'proj', spd: 18, size: 1.2, n: 3, spread: .2 }, .7), S('tome_2', .42, .2, { kind: 'aoe', r: 2.2, ahead: 4 }, 1.4, { shock: true })],
    charge: S('tome_3', .66, .4, { kind: 'aoe', r: 3.6, ahead: 3 }, 2.8, { shock: true, multi: 2 }) },
  { id: 'fan', name: '鉄扇', role: '舞手', desc: '舞うように風を払う。溜めで竜巻。', col: 0xb8ffd8, spd: 1.12,
    steps: [S('fan_0', .3, .12, { kind: 'arc', r: 3, a: 2 }, .9, { lunge: .2 }), S('fan_1', .3, .12, { kind: 'line', len: 4.2, w: 1.8 }, 1), S('fan_2', .42, .2, { kind: 'ring', r: 2.8 }, 1.3)],
    charge: S('fan_3', .6, .32, { kind: 'aoe', r: 3, ahead: 3.5 }, 2.5, { multi: 3 }) },
  { id: 'gunlance', name: '銃槍', role: '砲槍兵', desc: '突いて撃つ。溜めで爆ぜる竜撃砲。', col: 0xffb870, spd: .92,
    steps: [S('gunlance_0', .36, .15, { kind: 'line', len: 3.8, w: 1 }, 1.1, { lunge: .4 }), S('gunlance_1', .36, .15, { kind: 'line', len: 4, w: 1 }, 1.1, { lunge: .4 }), S('gunlance_2', .46, .2, { kind: 'aoe', r: 2.4, ahead: 2.6 }, 1.6, { shock: true })],
    charge: S('gunlance_3', .66, .4, { kind: 'aoe', r: 3.2, ahead: 3.2 }, 3.4, { shock: true }) },
  { id: 'kusari', name: '鎖鎌', role: '忍', desc: '鎌で斬り、鎖分銅で薙ぐ。溜めで遠くへ投げる。', col: 0xd0d8e8, spd: 1.08,
    steps: [S('kusari_0', .24, .08, { kind: 'arc', r: 2.2, a: 2 }, .75, { lunge: .4 }), S('kusari_1', .26, .1, { kind: 'arc', r: 2.2, a: 2.2 }, .8, { lunge: .3 }), S('kusari_2', .44, .2, { kind: 'ring', r: 3.6 }, 1.3, { multi: 2 })],
    charge: S('kusari_3', .5, .26, { kind: 'line', len: 7.5, w: .9 }, 2.6) },
  { id: 'shield', name: '大盾', role: '守護者', desc: '盾で殴り、押しのける。構えている間は傷が浅い。溜めで突進。', col: 0xc8d8ff, spd: .9,
    steps: [S('shield_0', .36, .16, { kind: 'arc', r: 2.3, a: 1.8 }, 1.1, { lunge: .5 }), S('shield_1', .4, .18, { kind: 'arc', r: 2.4, a: 2 }, 1.2, { lunge: .6 }), S('shield_2', .5, .24, { kind: 'aoe', r: 2.5, ahead: 1.4 }, 1.7, { shock: true })],
    charge: S('shield_3', .6, .3, { kind: 'line', len: 6, w: 1.8 }, 2.6, { lunge: 4 }) },
  { id: 'umbrella', name: '番傘', role: '傘術師', desc: '突いて開き、くるりと回す。溜めで舞い降りる一撃。', col: 0xffb8d8, spd: 1.04,
    steps: [S('umbrella_0', .3, .12, { kind: 'line', len: 3.2, w: 1 }, .9, { lunge: .4 }), S('umbrella_1', .34, .14, { kind: 'ring', r: 2.4 }, 1), S('umbrella_2', .42, .2, { kind: 'line', len: 3.6, w: 1.4 }, 1.3, { lunge: .5 })],
    charge: S('umbrella_3', .6, .34, { kind: 'aoe', r: 3, ahead: 2.6 }, 2.6, { shock: true }) },
  { id: 'bell', name: '鈴杖', role: '巫女', desc: '鈴の音が輪になって広がる。溜めで大きな響き。', col: 0xfff0a0, spd: 1,
    steps: [S('bell_0', .34, .16, { kind: 'ring', r: 2.3 }, .9), S('bell_1', .34, .16, { kind: 'proj', spd: 15, n: 3, spread: .35 }, .7), S('bell_2', .44, .22, { kind: 'ring', r: 3 }, 1.3)],
    charge: S('bell_3', .66, .4, { kind: 'ring', r: 4.6 }, 2.4, { multi: 2 }) },
  { id: 'harp', name: '竪琴', role: '吟遊詩人', desc: '音符を飛ばす。和音で広がる。溜めで響きの波。', col: 0xffd8f8, spd: 1.05,
    steps: [S('harp_0', .3, .14, { kind: 'proj', spd: 17, size: 1.2 }, .85), S('harp_1', .32, .14, { kind: 'proj', spd: 17, n: 3, spread: .3 }, .7), S('harp_2', .4, .2, { kind: 'proj', spd: 15, n: 5, spread: .25 }, .7)],
    charge: S('harp_3', .6, .34, { kind: 'ring', r: 4.2 }, 2.6, { multi: 2 }) },
  { id: 'boomerang', name: 'ブーメラン', role: '風来坊', desc: '弧を描いて戻る刃。溜めで三枚投げ。', col: 0xffe6a0, spd: 1.06,
    steps: [S('boomerang_0', .3, .14, { kind: 'proj', spd: 19, pierce: true, size: 1.3 }, .9), S('boomerang_1', .3, .14, { kind: 'proj', spd: 19, pierce: true, size: 1.3 }, .9), S('boomerang_2', .4, .2, { kind: 'proj', spd: 21, pierce: true, size: 1.7, n: 2, spread: .4 }, 1)],
    charge: S('boomerang_3', .52, .28, { kind: 'proj', spd: 20, pierce: true, size: 1.8, n: 3, spread: .5 }, 2) },
  { id: 'hero', name: '英雄剣', role: '英雄', desc: '元英雄から受け継いだ剣。振るたびに光の刃が飛ぶ。', col: 0xfff2a8, spd: 1.08,
    steps: [S('hero_0', .32, .12, { kind: 'arc', r: 3, a: 2.6 }, 1.5, { lunge: .5 }), S('hero_1', .32, .12, { kind: 'proj', spd: 24, pierce: true, size: 2 }, 1.5, { lunge: .4 }), S('hero_2', .46, .2, { kind: 'arc', r: 3.4, a: 2 }, 2.4, { lunge: .7, shock: true })],
    charge: S('hero_3', .55, .28, { kind: 'line', len: 9, w: 2 }, 4.5, { lunge: 2.5, multi: 2 }) },
];
// ---- 敵(1〜10層: 通常ダンジョン) ----
export interface EnemyDef { id: string; name: string; sheet: string; hp: number; atk: number; spd: number; r: number; scale?: number; ai: 'melee' | 'ranged' | 'flyer' | 'heavy' | 'boss'; range: number; wind: number; cd: number; col: number; sp: number; }
export const ENEMIES: Record<string, EnemyDef> = {
  slime: { id: 'slime', name: 'スライム', sheet: 'slime', hp: 26, atk: 6, spd: 1.7, r: .5, ai: 'melee', range: 1.6, wind: .55, cd: 1.6, col: 0x7cf0a0, sp: 1 },
  bat: { id: 'bat', name: 'コウモリ', sheet: 'bat', hp: 16, atk: 5, spd: 3.2, r: .4, ai: 'flyer', range: 1.4, wind: .4, cd: 1.3, col: 0xc890ff, sp: 1 },
  goblin: { id: 'goblin', name: 'ゴブリン', sheet: 'goblin', hp: 34, atk: 8, spd: 2.4, r: .5, ai: 'melee', range: 1.8, wind: .45, cd: 1.4, col: 0xa8e060, sp: 2 },
  skel: { id: 'skel', name: '骸骨兵', sheet: 'skel', hp: 40, atk: 9, spd: 2, r: .5, ai: 'melee', range: 2, wind: .5, cd: 1.5, col: 0xe8e4d8, sp: 2 },
  skelArcher: { id: 'skelArcher', name: '骸骨の弓兵', sheet: 'skelArcher', hp: 30, atk: 8, spd: 1.8, r: .5, ai: 'ranged', range: 9, wind: .7, cd: 2.2, col: 0xffe0a0, sp: 2 },
  spider: { id: 'spider', name: '大蜘蛛', sheet: 'spider', hp: 48, atk: 9, spd: 2.8, r: .8, ai: 'melee', range: 2.2, wind: .5, cd: 1.6, col: 0xb080ff, sp: 3 },
  ghost: { id: 'ghost', name: 'さまよう霊', sheet: 'ghost', hp: 36, atk: 8, spd: 1.9, r: .5, ai: 'ranged', range: 8, wind: .8, cd: 2.4, col: 0x9ad8ff, sp: 3 },
  knight: { id: 'knight', name: '鉄の騎士', sheet: 'knight', hp: 90, atk: 13, spd: 1.8, r: .6, ai: 'melee', range: 2.4, wind: .65, cd: 1.8, col: 0xd0d8ff, sp: 5 },
  golem: { id: 'golem', name: '岩の巨人', sheet: 'golem', hp: 160, atk: 18, spd: 1.2, r: 1.1, ai: 'heavy', range: 3, wind: .95, cd: 2.4, col: 0xc0a080, sp: 8 },
  junkKing: { id: 'junkKing', name: 'ガラクタの王', sheet: 'B_junkKing', hp: 900, atk: 20, spd: 1.4, r: 2, ai: 'boss', range: 4, wind: .9, cd: 1.8, col: 0xffb050, sp: 40, scale: 1 },
};
export const WAVES: string[][][] = [ // 層ごとの編成(部屋ごと)
  [['slime', 'slime', 'bat'], ['slime', 'goblin', 'bat', 'bat']],
  [['goblin', 'goblin', 'skelArcher'], ['skel', 'slime', 'slime', 'bat']],
  [['skel', 'skel', 'skelArcher'], ['spider', 'goblin', 'bat', 'bat']],
  [['ghost', 'skel', 'skelArcher', 'skelArcher'], ['knight', 'goblin', 'goblin']],
  [['golem', 'skel', 'skelArcher'], ['spider', 'spider', 'ghost']],
];
// ---- 強化ツリー(6系統) ----
export interface TNode { id: string; br: number; name: string; desc: string; cost: number; tier: 'minor' | 'major' | 'key'; eff: Record<string, number>; x: number; y: number; req: string[]; }
export const BRANCHES = [
  { name: '剛', sub: '攻撃', col: '#ff6a5a' }, { name: '守', sub: '守り', col: '#5ab4ff' }, { name: '迅', sub: '身のこなし', col: '#5affb0' },
  { name: '理', sub: '魔術', col: '#b48cff' }, { name: '運', sub: '幸運', col: '#ffd25a' }, { name: '技', sub: '武器の技', col: '#5ae8ff' }];
const NAMES: [string, string, Record<string, number>][][] = [
  [['力の芽', '攻撃+4%', { atk: .04 }], ['研がれた刃', '攻撃+5%', { atk: .05 }], ['会心の眼', '会心率+4%', { crit: .04 }], ['猛撃', '攻撃+6%', { atk: .06 }], ['連撃の型', '3段目の威力+15%', { fin: .15 }], ['会心の刃', '会心ダメージ+20%', { critd: .2 }], ['剛力', '攻撃+8%', { atk: .08 }], ['覇気', '攻撃+12% 会心率+5%', { atk: .12, crit: .05 }]],
  [['頑丈', '体力+10', { hp: 10 }], ['鉄の皮', '受けるダメージ-4%', { def: .04 }], ['回復の泉', '部屋を片付けると体力回復+5', { regen: 5 }], ['強靭', '体力+15', { hp: 15 }], ['受け流し', '受けるダメージ-6%', { def: .06 }], ['不屈', '一度だけ倒れずに耐える', { guts: 1 }], ['城壁', '体力+25', { hp: 25 }], ['守護者', '受けるダメージ-12%', { def: .12 }]],
  [['軽い足', '移動速度+4%', { spd: .04 }], ['早い回避', '回避の間隔-8%', { dodge: .08 }], ['残像', '回避後の攻撃+20%', { after: .2 }], ['疾風', '移動速度+6%', { spd: .06 }], ['見切り', '回避の無敵時間+30%', { iframe: .3 }], ['連続回避', '回避を2回まで続けられる', { dodge2: 1 }], ['神速', '移動速度+8%', { spd: .08 }], ['風の化身', '回避の間隔-20%', { dodge: .2 }]],
  [['魔力の芽', '溜め攻撃+10%', { chg: .1 }], ['集中', '溜めが速い+12%', { chgspd: .12 }], ['魔力の器', '溜め攻撃+12%', { chg: .12 }], ['共鳴', '範囲攻撃の広さ+10%', { area: .1 }], ['詠唱短縮', '溜めが速い+15%', { chgspd: .15 }], ['魔力の奔流', '溜め攻撃+20%', { chg: .2 }], ['広域', '範囲攻撃の広さ+15%', { area: .15 }], ['大魔導', '溜め攻撃+30%', { chg: .3 }]],
  [['小銭拾い', '強化ポイント+5%', { sp: .05 }], ['幸運の兆し', '会心率+3%', { crit: .03 }], ['宝の匂い', '強化ポイント+8%', { sp: .08 }], ['四つ葉', '体力回復の出る確率+10%', { luck: .1 }], ['商才', '強化ポイント+10%', { sp: .1 }], ['大吉', '会心率+6%', { crit: .06 }], ['黄金律', '強化ポイント+15%', { sp: .15 }], ['天運', 'まれに攻撃を無効にする', { dodgeLuck: .08 }]],
  [['基本の型', '通常攻撃+5%', { norm: .05 }], ['踏み込み', '攻撃の踏み込み+20%', { lunge: .2 }], ['武の心得', '通常攻撃+6%', { norm: .06 }], ['連携', 'ペットの攻撃+10%', { pet: .1 }], ['速攻', '攻撃の速さ+6%', { aspd: .06 }], ['極意', '通常攻撃+10%', { norm: .1 }], ['疾風怒濤', '攻撃の速さ+10%', { aspd: .1 }], ['達人', '全ての攻撃+10%', { atk: .1 }]],
];
export const TREE: TNode[] = (() => {
  const out: TNode[] = []; const core = { id: 'core', br: -1, name: '塔の核', desc: 'ここから力が広がる', cost: 0, tier: 'key' as const, eff: {}, x: 0, y: 0, req: [] }; out.push(core);
  NAMES.forEach((list, b) => { const a0 = b / 6 * Math.PI * 2 - Math.PI / 2; let prev = 'core';
    list.forEach((n, i) => { const tier = i === list.length - 1 ? 'key' : (i % 3 === 2 ? 'major' : 'minor'); const r = 130 + i * 78; const side = (i % 2 ? 1 : -1) * (i > 0 && i < list.length - 1 ? .16 : 0) * (i % 3 === 1 ? 1 : 0);
      const a = a0 + side; const id = `b${b}_${i}`; out.push({ id, br: b, name: n[0], desc: n[1], eff: n[2], cost: tier === 'key' ? 12 : tier === 'major' ? 6 : 3 + Math.floor(i / 2), tier, x: Math.cos(a) * r, y: Math.sin(a) * r, req: [prev] }); prev = id; }); });
  return out; })();
// ---- お供ペット(12種) ----
export interface PetDef { id: string; name: string; role: string; desc: string; col: string; branches: [string, string, string]; }
export const PETS: PetDef[] = [
  { id: 'pyon', name: 'ぴょんた', role: '攻撃', desc: '小さな体で体当たりを繰り返すうさぎ。', col: '#ff8aa8', branches: ['連打ラッシュ', '一撃の大跳躍', '分身体当たり'] },
  { id: 'hinoko', name: 'ひのこ', role: '攻撃', desc: '火の玉を吐く子竜。', col: '#ff9a4a', branches: ['火炎放射', '爆ぜる火球', '燃え広がる炎'] },
  { id: 'kiraboshi', name: 'きらぼし', role: '攻撃', desc: '星を降らせる小さな星の精。', col: '#ffe36a', branches: ['流れ星の雨', '巨大な一番星', '追いかける星'] },
  { id: 'mofu', name: 'もふまる', role: '回復・守り', desc: 'ふわふわの毛で傷を癒やす羊。', col: '#f4f0ff', branches: ['じわじわ回復', '危ない時の大回復', '回復の綿雲'] },
  { id: 'kame', name: 'かめごん', role: '回復・守り', desc: '甲羅の盾で守る亀。', col: '#8adf9a', branches: ['身代わりの盾', '反射の甲羅', '守りの結界'] },
  { id: 'hotaru', name: 'ほたりん', role: '回復・守り', desc: '光の粉で体を守る蛍。', col: '#c8ff7a', branches: ['光の衣', '倒れても一度起こす', '光で傷をふさぐ'] },
  { id: 'kumo', name: 'あみぐも', role: '妨害', desc: '糸で敵の足を止める子蜘蛛。', col: '#c8a8ff', branches: ['足止めの網', '絡みつく糸の罠', '網を張る陣地'] },
  { id: 'yuki', name: 'ゆきんこ', role: '妨害', desc: '冷たい息で敵を凍えさせる雪の子。', col: '#a8e8ff', branches: ['凍える息', '氷の柱', '吹雪'] },
  { id: 'nemu', name: 'ねむねこ', role: '妨害', desc: 'あくびで敵を眠らせる猫。', col: '#ffc8e8', branches: ['眠りのあくび', '夢の中の混乱', 'ぐっすり範囲睡眠'] },
  { id: 'gaogao', name: 'がおがお', role: '引きつけ', desc: '大きな声で敵を引きつける小さなライオン。', col: '#ffb84a', branches: ['挑発の咆哮', '頑丈なたてがみ', '反撃の爪'] },
  { id: 'piyo', name: 'ぴよすけ', role: '支援', desc: '歌で力を高めるひよこ。', col: '#fff07a', branches: ['攻撃の歌', '速さの歌', '会心の歌'] },
  { id: 'kogane', name: 'こがねむし', role: '支援', desc: '宝を見つけてくる黄金の虫。', col: '#ffd84a', branches: ['ポイント集め', '回復の実を探す', '宝箱の嗅覚'] },
];

export const BASE_WEAPONS = ['sword', 'dagger', 'spear', 'bow', 'gadget', 'hammer', 'staff', 'brush'];
export const NEW_WEAPONS: { id: string; name: string; floor: number }[] = [['katana', 6], ['axe', 12], ['scythe', 18], ['whip', 24], ['fist', 28], ['chakram', 33], ['tome', 38], ['fan', 44], ['gunlance', 48], ['kusari', 53], ['shield', 58], ['umbrella', 64], ['bell', 68], ['harp', 74], ['boomerang', 79], ['hero', 101]].map(([id, floor]) => ({ id: id as string, floor: floor as number, get name() { return WEAPONS.find(w => w.id === id)?.name || ''; } }));
export function ownedWeapons(have: string[]) { return WEAPONS.filter(w => BASE_WEAPONS.includes(w.id) || have.includes(w.id)); }
