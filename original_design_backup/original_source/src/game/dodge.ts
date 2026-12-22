// 武器ごとの回避性能: 連続回数(ゲージの区切り)・1回分の回復時間・回復が始まるまでの間・距離・速さ・無敵・硬直・回避後の反撃
export interface Dodge { n: number; rech: number; delay: number; dist: number; dur: number; inv: number; lag: number; counter: number; cmul: number; style: string; col: number; name: string; desc: string }
const D = (n: number, rech: number, delay: number, dist: number, dur: number, inv: number, lag: number, counter: number, cmul: number, style: string, col: number, name: string, desc: string): Dodge => ({ n, rech, delay, dist, dur, inv, lag, counter, cmul, style, col, name, desc });
export const DODGE: Record<string, Dodge> = {
  dagger: D(4, .95, .25, .85, .2, .24, .03, .45, 1.25, 'shadow', 0xb88aff, '影走り', '短く速い回避を4回まで続けられる。回復も速いが、無敵は短い。'),
  fist: D(4, 1.0, .3, .7, .18, .22, .02, .7, 1.35, 'weave', 0xffb070, '見切り', '体をひねって最小限にかわす。距離は短いが、直後の拳が鋭い。'),
  fan: D(3, 1.0, .3, 1.0, .26, .3, .05, .5, 1.2, 'twirl', 0xff9ac8, '舞い', '舞うように身をかわす。花びらが舞い、3回まで続けられる。'),
  sword: D(3, 1.2, .35, 1.0, .26, .3, .08, .5, 1.2, 'roll', 0x8ad8ff, '受け身', '前転でかわす。どの距離でも扱いやすい基本の回避。'),
  hero: D(3, 1.1, .35, 1.1, .26, .32, .06, .55, 1.25, 'flash', 0xd8f0ff, '光の歩み', '光をまとってかわす。基本に忠実で、反撃にもつなぎやすい。'),
  kusari: D(3, 1.15, .35, 1.05, .25, .3, .07, .45, 1.2, 'chain', 0xc8c8d8, '鎖渡り', '鎖を投げて身を引き寄せる。'),
  whip: D(3, 1.25, .35, 1.05, .26, .3, .08, .45, 1.2, 'hop', 0xffd27a, '跳ね', '軽く跳ねてかわす。'),
  boomerang: D(3, 1.25, .35, 1.0, .26, .3, .08, .5, 1.2, 'roll', 0x9ae870, '転がり', '低く転がってかわす。'),
  bow: D(3, 1.2, .35, 1.15, .26, .3, .06, .5, 1.2, 'backstep', 0xa8f0a0, '跳び退き', '大きく跳び退いて距離をとる。'),
  harp: D(2, 1.4, .4, 1.25, .32, .38, .08, .5, 1.2, 'glide', 0xffe8a0, '滑空', '音に乗って長く滑る。回数は少ないが、無敵が長い。'),
  umbrella: D(2, 1.3, .4, 1.3, .32, .38, .08, .5, 1.2, 'float', 0x9ad8ff, 'ふわり', '傘でふわりと浮いて遠くへ。回数は少ないが、無敵が長い。'),
  spear: D(2, 1.3, .4, 1.3, .28, .3, .1, .55, 1.3, 'vault', 0xffc08a, '棒高跳び', '槍を突いて遠くへ跳ぶ。距離は一番長い。'),
  staff: D(2, 1.35, .4, .95, .22, .34, .06, .5, 1.25, 'blink', 0xc8a8ff, '転移', '短い距離を瞬間移動する。姿が消えている間は無敵。'),
  tome: D(2, 1.35, .4, .95, .22, .34, .06, .5, 1.25, 'blink', 0xa8c8ff, '頁移し', '頁に溶けて瞬間移動する。'),
  brush: D(2, 1.35, .4, 1.0, .26, .32, .07, .5, 1.25, 'ink', 0x6a8aff, '墨走り', '墨の跡を残してかわす。'),
  gadget: D(2, 1.35, .4, 1.15, .24, .3, .08, .5, 1.25, 'blast', 0xffd060, '噴射', '小さな噴射で飛び退く。'),
  scythe: D(2, 1.4, .45, 1.0, .3, .32, .1, .6, 1.4, 'reap', 0xc06aff, '刈り回り', '回りながらかわす。回避後の一振りが重い。'),
  gunlance: D(2, 1.5, .45, 1.15, .28, .3, .14, .6, 1.4, 'blast', 0xff8a4a, '砲撃跳び', '砲撃の反動で跳ぶ。硬直は長いが、反撃が重い。'),
  axe: D(2, 1.7, .5, .9, .32, .32, .16, .7, 1.45, 'heavy', 0xffa060, '踏み込み', '重い体を投げ出してかわす。回数・回復は遅いが、反撃がとても重い。'),
  hammer: D(2, 1.8, .5, .85, .32, .34, .2, .7, 1.5, 'quake', 0xffb060, '地響き', '大槌ごと転がり、着地で地面を揺らす。反撃が一番重い。'),
  shield: D(1, 1.0, .25, .7, .26, .45, .06, .8, 1.35, 'guard', 0x9ad0ff, '盾構え', '1回きりだが、すぐ戻り、無敵がとても長い。直後の盾打ちが強い。'),
};
export const dodgeOf = (w: string) => DODGE[w] || DODGE.sword;
// 強化を重ねた性能(回数は武器の基本+1まで・5回まで。回復は最も速くても基本の6割)
export function dodgeStats(w: string, st: any) { const b = dodgeOf(w); const n = Math.min(5, Math.min(b.n + 1, b.n + (st.dodge2 ? 1 : 0))); const rech = Math.max(b.rech * .6, b.rech * (st.dodge ?? 1)); return { ...b, n, rech, inv: b.inv * (st.iframe ?? 1), dist: b.dist * (st.ddist ?? 1), cmul: b.cmul + (st.after || 0) }; }
