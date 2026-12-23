// 遊びながら覚えるチュートリアル(訓練場で行う)。14の項目。とばす・メニューから見直す・途中から続けるができる。
// 進み具合は Save.d.tut = { done: number[], fin: boolean } に残る。
import { Save } from './save';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';
import { Enemy } from './enemy';
import { Assets } from '../engine/assets';
import { dodgeOf } from './dodge';

type Goal = { need: number; ev?: string; check?: (T: Tutorial) => number };
interface Topic { title: string; lines: () => string[]; goal?: Goal; goalText?: string; hl?: string; setup?: (T: Tutorial) => void; info?: boolean }
const M = () => Platform.mobile;
const key = (pc: string, mb: string) => M() ? mb : pc;

export const TOPICS: Topic[] = [
  { title: '歩く', lines: () => [key('WASDで歩ける。', '画面の左側をなぞると歩ける。'), 'まずは訓練場を少し歩きまわってみよう。'], goal: { need: 8, check: T => T.moved }, goalText: '歩いた距離' },
  { title: '攻撃', lines: () => [key('Jキーかクリックで攻撃。続けて押すと3段まで続く。', '右下の大きなボタンで攻撃。続けて押すと3段まで続く。'), '人形に向かって攻撃してみよう。'], goal: { need: 3, ev: 'hit' }, goalText: '人形に当てる' },
  { title: '溜め攻撃', lines: () => ['攻撃を長押しすると、体が光って力がたまる。', '光ったら離そう。重い一撃になる。'], goal: { need: 1, ev: 'charge' }, goalText: '溜め攻撃を出す' },
  { title: '回避', lines: () => [key('Spaceで回避。かわしている間は攻撃が当たらない。', '「回避」ボタンで素早く身をかわせる。かわしている間は攻撃が当たらない。'), '歩きながら回避してみよう。'], goal: { need: 2, ev: 'dodge' }, goalText: '回避する', hl: '.dgb' },
  { title: '回避ゲージ', lines: () => ['HPの下にある◆が「回避ゲージ」。回避1回で◆1つを使う。', '全部使い切ると「息切れ」して、しばらく回避できない。わざと使い切ってみよう。'], goal: { need: 1, ev: 'deny' }, goalText: '使い切って息切れする', hl: '.dgb' },
  { title: 'ゲージの回復', lines: () => ['◆は少し待つと1つずつ戻ってくる。戻る速さは武器ごとに違う。', '攻撃している間も戻るので、使い切らないように戦うのがコツ。全部戻るまで待ってみよう。'], goal: { need: 1, check: T => { const H = T.G.W.hero; return H.dg.cur >= H.dgs.n - .01 ? 1 : 0; } }, goalText: 'ゲージが満タンに戻る', hl: '.dgb' },
  { title: '見切り', lines: () => ['敵の攻撃が当たる瞬間に回避すると「見切り!」になる。', '時間が一瞬ゆっくりになり、ゲージが半分戻って、次の攻撃が「反撃」で強くなる。練習相手の攻撃に合わせてみよう。'], goal: { need: 1, ev: 'just' }, goalText: '見切りを決める', hl: '.dgb', setup: T => T.spawnFoe() },
  { title: '武器ごとの回避', lines: () => { const d = dodgeOf(Tutorial.cur?.G.W.hero.w.id || 'sword'); return ['回避は武器ごとに形が違う。双短剣や拳は◆4つで軽く素早く、大鎚や斧は◆2つで重い。盾は◆1つだけだが、その分よく守る。', `いまの武器は「${d.name}」: ◆${d.n}つ・1つ戻るのに${d.rech}秒。${d.desc}`, '訓練場の奥の棚で武器を持ち替えると、違いを試せる。']; }, info: true, hl: '.dgb' },
  { title: '技', lines: () => [key('U・I・O・Lで技を使う。使うと少しの間、待ち時間になる。', '右下の4つの丸ボタンで技を使う。使うと少しの間、待ち時間になる。'), '技を2回使ってみよう。'], goal: { need: 2, ev: 'skill' }, goalText: '技を使う', hl: '.skbar .sk:not(.ou)' },
  { title: '奥義', lines: () => ['攻撃を当てるたびに、奥義のゲージがたまる。いっぱいになったら奥義が使える。', key('Hキーで奥義を出してみよう(今回はゲージを満タンにして、まだ覚えていない奥義もお試しで使えるようにしておいた)。', '奥義のボタンを押してみよう(今回はゲージを満タンにして、まだ覚えていない奥義もお試しで使えるようにしておいた)。')], goal: { need: 1, ev: 'ougi' }, goalText: '奥義を出す', hl: '.skbar .ou', setup: T => { T.G.W.skills.gauge = 100; } },
  { title: '武器のビルドとSP', lines: () => ['塔の中で敵を倒したり部屋を片付けたりすると、使っている武器の「武器SP」が貯まる。SPを使って、その武器のツリーで技・受け身・技の強化・要の力・奥義・回避の型・流派・改造を覚える。', 'SPとツリーは挑戦ごとに0からやり直し(中断した挑戦はそのまま残る)。1回の挑戦で貯まる量には上限があるが、上限まで貯めれば全部覚えられる。覚えた技・奥義・流派・改造は「編成」で自由に付け替えられ、「覚え直す」でSPを全部戻すこともできる。', '訓練場の奥の棚で、いま持っている武器の棚を調べると「ビルドを組む」ができる(塔の中ではTabの星図から「武器のツリーへ」で開ける)。開いてみよう。'], goal: { need: 1, ev: 'build' }, goalText: 'ビルドの画面を開く' },
  { title: '星脈の回路', lines: () => ['塔の中で戦うと「共通SP」も貯まる。これで、どの武器でも効く星図「星脈の回路」の星を解放する。', '左の「将」から8つの道(体・守・迅・力・技・術・絆・運)が右へ伸び、途中の分かれ道や道の終わりの要の星は、どちらか1つだけ選べる。', key('Tabキーで星図を開いてみよう。', '右上の✦で星図を開いてみよう。')], goal: { need: 1, ev: 'perks' }, goalText: '星脈の回路を開く' },
  { title: 'お供', lines: () => ['塔に挑むたびに、塔がお供を1匹選んでくれる。だれが来るかは、その時までわからない。', 'お供は自分で考えて戦う。体力があり、倒れても少しすると起き上がる。層を登るほど強くなる。', '右上にお供の体力が出る。']} as Topic,
  { title: '測定と記録', lines: () => ['訓練場の「測定の台」では、時間を決めて与えたダメージ(DPS)を測れる。', '塔の中ではメニューから「中断してロビーへ」で続きを残せる。「挑戦をあきらめる」とその場で終わる。', '挑戦が終わると結果の画面が出て、技ごとのダメージやお供の働きがわかる。「挑戦の記録」からいつでも見返せる。これでおしまい!'], info: true },
];
TOPICS[12].info = true;

export class Tutorial {
  static cur: Tutorial | null = null;
  i = 0; cnt = 0; moved = 0; lx = 0; lz = 0; el: HTMLElement; hl: Element[] = []; foe: Enemy | null = null; doneT = 0;
  constructor(public G: any, start = 0) { Tutorial.cur = this; (window as any).TUT = this; this.i = start; this.el = document.createElement('div'); this.el.className = 'tut'; document.getElementById('ui')!.appendChild(this.el); this.begin(); }
  static sv() { const d: any = Save.d; return (d.tut ||= { done: [], fin: false }); }
  static firstUndone() { const s = Tutorial.sv(); for (let i = 0; i < TOPICS.length; i++) if (!s.done.includes(i)) return i; return 0; }
  get t() { return TOPICS[this.i]; }
  begin() { this.cnt = 0; this.moved = 0; this.doneT = 0; const H = this.G.W.hero; this.lx = H.x; this.lz = H.z; this.clearFoe(); this.t.setup?.(this); this.draw(); this.light(); Sfx.play('ui'); }
  light() { for (const e of this.hl) e.classList.remove('tuthl'); this.hl = []; if (this.t.hl && this.G.ui.hud) { this.hl = [...this.G.ui.hud.querySelectorAll(this.t.hl)]; for (const e of this.hl) e.classList.add('tuthl'); } }
  draw() { const t = this.t, g = t.goal; const p = g ? Math.min(g.need, g.check ? g.check(this) : this.cnt) : 0; const done = this.doneT > 0;
    this.el.innerHTML = `<div class="th"><span>チュートリアル</span><b>${this.i + 1} / ${TOPICS.length}</b><div class="tp">${TOPICS.map((_, k) => `<i class="${k < this.i ? 'ok' : k === this.i ? 'on' : ''}"></i>`).join('')}</div></div><h4>${t.title}</h4>${t.lines().map(l => `<p>${l}</p>`).join('')}
      ${g ? `<div class="tg ${done ? 'ok' : ''}"><span>${done ? '✔' : '◇'} ${t.goalText}</span><b>${g.check && g.need > 1 ? Math.floor(p) + ' / ' + g.need : p + ' / ' + g.need}</b><div class="tbar"><i style="width:${p / g.need * 100}%"></i></div></div>` : ''}
      <div class="tb">${t.info || done ? `<button class="btn gold" data-a="next">${this.i === TOPICS.length - 1 ? 'おわる' : '次へ'}</button>` : `<button class="btn" data-a="skip">この項目をとばす</button>`}<button class="btn" data-a="quit">チュートリアルを終える</button></div>`;
    (this.el.querySelector('[data-a=quit]') as HTMLElement).onclick = () => this.end(false);
    const nx = this.el.querySelector('[data-a=next]') as HTMLElement | null; if (nx) nx.onclick = () => this.next();
    const sk = this.el.querySelector('[data-a=skip]') as HTMLElement | null; if (sk) sk.onclick = () => this.next(); }
  ev(k: string) { if (this.doneT > 0 || this.t.goal?.ev !== k) return; this.cnt++; this.draw(); this.check(); }
  check() { const g = this.t.goal; if (!g || this.doneT > 0) return; const p = g.check ? g.check(this) : this.cnt; if (p >= g.need) { this.doneT = .01; Sfx.play('unlock'); this.mark(); this.draw(); this.el.classList.add('pop'); setTimeout(() => this.el.classList.remove('pop'), 500); } }
  mark() { const s = Tutorial.sv(); if (!s.done.includes(this.i)) s.done.push(this.i); Save.write(); }
  next() { if (this.t.info) this.mark(); if (this.i >= TOPICS.length - 1) { this.end(true); return; } this.i++; this.begin(); }
  update(dt: number) { const H = this.G.W.hero; const d = Math.hypot(H.x - this.lx, H.z - this.lz); if (d < 1) this.moved += d; this.lx = H.x; this.lz = H.z;
    if (H.hp < H.maxHp * .4) H.hp = H.maxHp; // 練習中は倒れない
    if (this.doneT > 0) { this.doneT += dt; if (this.doneT > 1.4 && !this.t.info && this.t.goal) { this.doneT = 0; this.next(); } return; }
    if (this.t.goal?.check) { const before = this.el.querySelector('.tg b')?.textContent; this.check(); const g = this.t.goal; const p = Math.min(g.need, g.check!(this)); const s = g.need > 1 ? Math.floor(p) + ' / ' + g.need : p + ' / ' + g.need; if (before !== s && this.doneT === 0) { const b = this.el.querySelector('.tg b'); if (b) b.textContent = s; const i = this.el.querySelector('.tbar i') as HTMLElement; if (i) i.style.width = p / g.need * 100 + '%'; } } }
  async spawnFoe() { const G = this.G; const base = G.edef('dungeon_slime_0'); if (!base) return; await Assets.sheetsFor([base.sheet]); if (Tutorial.cur !== this) return; const d = { ...base, id: 'tutfoe', name: '練習の' + base.name, fly: false, moves: base.moves.slice(0, 1), hp: 99999, atk: 1 }; const H = G.W.hero; const e = new Enemy(G.W, d, Math.max(G.W.room.x0 + 2, Math.min(G.W.room.x1 - 2, H.x + 3)), H.z); e.state = 'chase'; e.a.mat.uniforms.uEmerge.value = 1; G.W.enemies.push(e); this.foe = e; }
  clearFoe() { if (this.foe) { const i = this.G.W.enemies.indexOf(this.foe); if (i >= 0) { this.foe.dispose?.(); this.G.W.enemies.splice(i, 1); } this.foe = null; } }
  end(all: boolean) { this.clearFoe(); for (const e of this.hl) e.classList.remove('tuthl'); this.el.remove(); Tutorial.cur = null; (window as any).TUT = null; const s = Tutorial.sv(); if (all) { s.fin = true; Save.write(); this.G.ui.toast('チュートリアル完了! メニューからいつでも見直せる'); } else this.G.ui.toast('チュートリアルを終えた。メニューの「チュートリアル」から続きができる'); }
}
