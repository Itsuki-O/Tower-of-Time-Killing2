// 遊びながら覚えるチュートリアル(訓練場で行う)。14の項目。とばす・メニューから見直す・途中から続けるができる。
// 画面をふさがないよう、ふだんは上の細い帯に「いますること」を一言だけ出し、押す場所や相手には目印を付ける。くわしい説明は「？」を押したときだけ開く。
// 進み具合は Save.d.tut = { done: number[], fin: boolean } に残る。
import { Vector3 } from 'three';
import { Save } from './save';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';
import { Enemy } from './enemy';
import { Assets } from '../engine/assets';
import { dodgeOf } from './dodge';

type Goal = { need: number; ev?: string; check?: (T: Tutorial) => number };
interface Topic { title: string; say?: () => string; at?: string | ((T: Tutorial) => { x: number; y: number; z: number } | null); lines: () => string[]; goal?: Goal; goalText?: string; hl?: string; setup?: (T: Tutorial) => void; info?: boolean }
const M = () => Platform.mobile;
const key = (pc: string, mb: string) => M() ? mb : pc;

export const TOPICS: Topic[] = [
  { title: '歩く', say: () => key('WASDで歩こう', Save.d.settings.leftHand ? '右側をなぞって歩こう' : '左側をなぞって歩こう'), at: 'pad', lines: () => [key('WASDで歩ける。', '画面の左側をなぞると歩ける。'), 'まずは訓練場を少し歩きまわってみよう。'], goal: { need: 8, check: T => T.moved }, goalText: '歩いた距離' },
  { title: '攻撃', say: () => key('Jキーで人形を攻撃しよう', '人形に近づいて攻撃しよう'), at: T => T.cnt ? null : T.doll(), lines: () => [key('Jキーかクリックで攻撃。続けて押すと3段まで続く。', '右下の大きなボタンで攻撃。続けて押すと3段まで続く。'), '人形に向かって攻撃してみよう。'], goal: { need: 3, ev: 'hit' }, goalText: '人形に当てる' },
  { title: '溜め攻撃', say: () => '攻撃を長押しして、光ったら離そう', at: '.touch .attack', lines: () => ['攻撃を長押しすると、体が光って力がたまる。', '光ったら離そう。重い一撃になる。'], goal: { need: 1, ev: 'charge' }, goalText: '溜め攻撃を出す' },
  { title: '回避', say: () => key('歩きながらSpaceで回避しよう', '歩きながら回避しよう'), at: '.touch .dodge', lines: () => [key('Spaceで回避。かわしている間は攻撃が当たらない。', '「回避」ボタンで素早く身をかわせる。かわしている間は攻撃が当たらない。'), '歩きながら回避してみよう。'], goal: { need: 2, ev: 'dodge' }, goalText: '回避する', hl: '.hud .pips' },
  { title: '回避ゲージ', say: () => '回避を続けて、左上の棒を使い切ろう', at: '.touch .dodge', lines: () => ['HPの下にならぶ短い棒が「回避ゲージ」。回避1回で1本使う。', '全部使い切ると「息切れ」して、しばらく回避できない。わざと使い切ってみよう。'], goal: { need: 1, ev: 'deny' }, goalText: '使い切って息切れする', hl: '.hud .pips' },
  { title: 'ゲージの回復', say: () => '少し待つと、左上の棒が戻ってくる', lines: () => ['棒は少し待つと1本ずつ戻ってくる。戻る速さは武器ごとに違う。', '攻撃している間も戻るので、使い切らないように戦うのがコツ。全部戻るまで待ってみよう。'], goal: { need: 1, check: T => { const H = T.G.W.hero; return H.dg.cur >= H.dgs.n - .01 ? 1 : 0; } }, goalText: 'ゲージが満タンに戻る', hl: '.hud .pips' },
  { title: '見切り', say: () => '敵の攻撃が当たる瞬間に回避しよう', at: T => T.foe ? { x: T.foe.x, y: 1.5, z: T.foe.z } : null, lines: () => ['敵の攻撃が当たる瞬間に回避すると「見切り!」になる。', '時間が一瞬ゆっくりになり、ゲージが半分戻って、次の攻撃が「反撃」で強くなる。練習相手の攻撃に合わせてみよう。'], goal: { need: 1, ev: 'just' }, goalText: '見切りを決める', hl: '.hud .pips', setup: T => T.spawnFoe() },
  { title: '武器ごとの回避', say: () => '回避できる回数は、武器ごとに違う', lines: () => { const d = dodgeOf(Tutorial.cur?.G.W.hero.w.id || 'sword'); return ['回避は武器ごとに形が違う。双短剣や拳は4本で軽く素早く、大鎚や斧は2本で重い。盾は1本だけだが、その分よく守る。', `いまの武器は「${d.name}」: 棒${d.n}つ・1つ戻るのに${d.rech}秒。${d.desc}`, '訓練場の奥の棚で武器を持ち替えると、違いを試せる。']; }, info: true, hl: '.hud .pips' },
  { title: '技', say: () => key('U・I・O・Lで技を使おう', '丸いボタンで技を使おう'), at: '.touch .sk1', lines: () => [key('U・I・O・Lで技を使う。使うと少しの間、待ち時間になる。', '右下の4つの丸ボタンで技を使う。使うと少しの間、待ち時間になる。'), '技を2回使ってみよう。'], goal: { need: 2, ev: 'skill' }, goalText: '技を使う', hl: '.sk:not(.ou)' },
  { title: '奥義', say: () => key('Hキーで奥義を出そう', '光っているボタンで奥義を出そう'), at: '.touch .ougi', lines: () => ['攻撃を当てるたびに、奥義のゲージがたまる。いっぱいになったら奥義が使える。', key('Hキーで奥義を出してみよう(今回はゲージを満タンにして、まだ覚えていない奥義もお試しで使えるようにしておいた)。', '奥義のボタンを押してみよう(今回はゲージを満タンにして、まだ覚えていない奥義もお試しで使えるようにしておいた)。')], goal: { need: 1, ev: 'ougi' }, goalText: '奥義を出す', hl: '.sk.ou', setup: T => { T.G.W.skills.gauge = 100; } },
  { title: '武器の星脈とSP', say: () => key('Tabキーで「武器の星脈」を開こう', '右上の✦から「武器の星脈」を開こう'), at: '.cir [data-m=w], .touch [data-k=treeBtn]', lines: () => ['塔で敵を倒したり部屋を片付けたりすると「武器SP」が貯まる。SPで、技・受け身・奥義・流派・改造を覚える。', 'SPは挑戦ごとに0からやり直し(中断した挑戦は残る)。貯まったら「まとめて取る」で一度に覚えられる。', key('Tabキーで回路を開き、「武器の星脈」に切り替えてみよう。', '右上の✦で回路を開き、「武器の星脈」に切り替えてみよう。')], goal: { need: 1, ev: 'build' }, goalText: '武器の星脈を開く' },
  { title: '共通の星脈', say: () => key('Tabキーで「共通の星脈」を開こう', '右上の✦から「共通の星脈」を開こう'), at: '.cir [data-m=c], .touch [data-k=treeBtn]', lines: () => ['塔で戦うと「共通SP」も貯まる。こちらは、どの武器にも効く。', '体・守・迅・力・技・術・絆・運の8つの道がある。道の途中と終わりには、どちらか1つだけ選べる星がある。', key('Tabキーで回路を開き、「共通の星脈」を見てみよう。', '右上の✦で回路を開き、「共通の星脈」を見てみよう。')], goal: { need: 1, ev: 'perks' }, goalText: '共通の星脈を開く' },
  { title: 'お供', say: () => '塔に登ると、お供が1匹ついてくる', lines: () => ['塔に挑むたびに、塔がお供を1匹選んでくれる。だれが来るかは、その時までわからない。', 'お供は自分で考えて戦う。体力があり、倒れても少しすると起き上がる。層を登るほど強くなる。', '左上、自分の体力の下にお供の体力が出る。']} as Topic,
  { title: '測定と記録', say: () => 'これでおしまい。塔に挑んでみよう', lines: () => ['訓練場の「測定の台」では、時間を決めて与えたダメージ(DPS)を測れる。', '塔の中ではメニューから「中断してロビーへ」で続きを残せる。「挑戦をあきらめる」とその場で終わる。', '挑戦が終わると結果の画面が出て、技ごとのダメージやお供の働きがわかる。「挑戦の記録」からいつでも見返せる。これでおしまい!'], info: true },
];
TOPICS[12].info = true;

export class Tutorial {
  static cur: Tutorial | null = null;
  i = 0; cnt = 0; moved = 0; lx = 0; lz = 0; el: HTMLElement; mk: HTMLElement; tm = 0; det: HTMLElement | null = null; hl: Element[] = []; foe: Enemy | null = null; doneT = 0;
  constructor(public G: any, start = 0) { Tutorial.cur = this; (window as any).TUT = this; this.i = start; this.el = document.createElement('div'); this.el.className = 'tut'; document.getElementById('ui')!.appendChild(this.el); this.mk = document.createElement('div'); this.mk.className = 'tutmk'; this.mk.innerHTML = '<i></i><b></b>'; document.body.appendChild(this.mk); document.body.classList.add('tut-on'); this.tm = window.setInterval(() => this.point(), 50); this.begin(); }
  static sv() { const d: any = Save.d; return (d.tut ||= { done: [], fin: false }); }
  static firstUndone() { const s = Tutorial.sv(); for (let i = 0; i < TOPICS.length; i++) if (!s.done.includes(i)) return i; return 0; }
  get t() { return TOPICS[this.i]; }
  begin() { this.cnt = 0; this.moved = 0; this.doneT = 0; const H = this.G.W.hero; this.lx = H.x; this.lz = H.z; this.clearFoe(); this.t.setup?.(this); this.draw(); this.light(); Sfx.play('ui'); }
  light() { for (const e of this.hl) e.classList.remove('tuthl'); this.hl = []; if (this.t.hl) { this.hl = [...document.querySelectorAll(this.t.hl)]; for (const e of this.hl) e.classList.add('tuthl'); } }
  draw() { const t = this.t, g = t.goal; const p = g ? Math.min(g.need, g.check ? g.check(this) : this.cnt) : 0; const done = this.doneT > 0, last = this.i === TOPICS.length - 1; const dots = g && g.ev && g.need > 1; this.el.classList.toggle('ok', done);
    this.el.innerHTML = `<small>${this.i + 1}<s>/${TOPICS.length}</s></small><p>${done ? 'できた！' : t.say?.() || t.title}</p>${dots ? `<span class="pp">${Array.from({ length: g!.need }, (_, k) => `<i class="${k < p ? 'on' : ''}"></i>`).join('')}</span>` : ''}<button data-a="more" aria-label="くわしい説明">？</button>${t.info ? `<button class="go" data-a="next">${last ? 'おわる' : '次へ'}</button>` : `<button class="sk1p" data-a="skip">とばす</button>`}<u style="width:${g ? p / g.need * 100 : 0}%"></u>`;
    this.el.querySelectorAll('button').forEach(b => { const a = b.dataset.a; b.onclick = () => a === 'more' ? this.more() : this.next(); }); }
  // くわしい説明: 押したときだけ開く。読んでいるあいだはゲームを止める
  more() { if (this.det || this.G.paused || this.G.ui.modal) return; const t = this.t; Sfx.play('ui'); dispatchEvent(new Event('t2release')); this.G.paused = true; this.G.ui.modal = true; const d = this.det = document.createElement('div'); d.className = 'tutd'; d.innerHTML = `<div class="in"><small>チュートリアル ${this.i + 1} / ${TOPICS.length}</small><h4>${t.title}</h4>${t.lines().map(l => `<p>${l}</p>`).join('')}<div class="tb"><button class="btn" data-a="quit">チュートリアルを終える</button><button class="btn gold" data-a="close">閉じる</button></div></div>`; document.body.appendChild(d);
    d.onclick = e => { const a = (e.target as HTMLElement).dataset?.a; if (e.target !== d && !a) return; this.shut(); Sfx.play('cancel'); if (a === 'quit') this.end(false); }; }
  shut() { if (!this.det) return; this.det.remove(); this.det = null; this.G.paused = false; this.G.ui.modal = false; }
  // いちばん近い人形
  doll() { const H = this.G.W.hero; let b: any = null, bd = 1e9; for (const e of this.G.W.enemies) if (e.d.id === 'dummy') { const d = Math.hypot(e.x - H.x, e.z - H.z); if (d < bd) { bd = d; b = e; } } return b ? { x: b.x, y: 1.1, z: b.z } : null; }
  // 目印: 押すボタンは光る輪で囲み、相手の頭の上には矢印を出す
  point() { const m = this.mk, t = this.t, G = this.G; const cir = document.querySelector('.cir'); let on = false; if (t.at && !this.doneT && !this.det && G.mode === 'train' && (cir ? typeof t.at === 'string' && t.at.startsWith('.cir') : !G.paused && !G.ui.modal && !G.ui.dlgOpen)) {
      if (t.at === 'pad') { on = M() && this.moved < 1.5; m.className = 'tutmk pad'; m.style.cssText = `${Save.d.settings.leftHand ? 'right' : 'left'}:128px;top:${innerHeight - 104}px`; }
      else if (typeof t.at === 'string') { const L = t.at.split(', '); const e = L.map(q => document.querySelector(q)).find(q => q && (!cir || cir.contains(q))) as HTMLElement | undefined; const q = e?.getBoundingClientRect(); if (q && q.width) { on = true; const sq = !!cir || e!.classList.contains('tb2'); m.className = 'tutmk ring' + (sq ? ' sq' : '') + (q.top < 70 ? ' dn' : ''); m.style.cssText = `left:${q.left + q.width / 2}px;top:${q.top + q.height / 2}px;--w:${q.width + 10}px;--h:${q.height + 10}px`; } }
      else { const p = t.at(this); if (p) { this.v.set(p.x, p.y, p.z).project(G.R.cam); on = this.v.z < 1; m.className = 'tutmk foe'; m.style.cssText = `left:${(this.v.x * .5 + .5) * innerWidth}px;top:${(.5 - this.v.y * .5) * innerHeight}px`; } } }
    m.classList.toggle('on', on); this.el.classList.toggle('hid', !!cir || !!this.det); }
  v = new Vector3();
  ev(k: string) { if (this.doneT > 0 || this.t.goal?.ev !== k) return; this.cnt++; this.draw(); this.check(); }
  check() { const g = this.t.goal; if (!g || this.doneT > 0) return; const p = g.check ? g.check(this) : this.cnt; if (p >= g.need) { this.doneT = .01; Sfx.play('unlock'); this.mark(); this.draw(); this.el.classList.add('pop'); setTimeout(() => this.el.classList.remove('pop'), 500); } }
  mark() { const s = Tutorial.sv(); if (!s.done.includes(this.i)) s.done.push(this.i); Save.write(); }
  next() { if (this.t.info) this.mark(); if (this.i >= TOPICS.length - 1) { this.end(true); return; } this.i++; this.begin(); }
  update(dt: number) { const H = this.G.W.hero; const d = Math.hypot(H.x - this.lx, H.z - this.lz); if (d < 1) this.moved += d; this.lx = H.x; this.lz = H.z;
    if (H.hp < H.maxHp * .4) H.hp = H.maxHp; // 練習中は倒れない
    if (this.doneT > 0) { this.doneT += dt; if (this.doneT > 1.0 && !this.t.info && this.t.goal) { this.doneT = 0; this.next(); } return; }
    if (this.t.goal?.check) { this.check(); const g = this.t.goal; if (this.doneT === 0) { const u = this.el.querySelector('u'); if (u) u.style.width = Math.min(1, g.check!(this) / g.need) * 100 + '%'; } } }
  async spawnFoe() { const G = this.G; const base = G.edef('dungeon_slime_0'); if (!base) return; await Assets.sheetsFor([base.sheet]); if (Tutorial.cur !== this) return; const d = { ...base, id: 'tutfoe', name: '練習の' + base.name, fly: false, moves: base.moves.slice(0, 1), hp: 99999, atk: 1 }; const H = G.W.hero; const e = new Enemy(G.W, d, Math.max(G.W.room.x0 + 2, Math.min(G.W.room.x1 - 2, H.x + 3)), H.z); e.state = 'chase'; e.a.mat.uniforms.uEmerge.value = 1; G.W.enemies.push(e); this.foe = e; }
  clearFoe() { if (this.foe) { const i = this.G.W.enemies.indexOf(this.foe); if (i >= 0) { this.foe.dispose?.(); this.G.W.enemies.splice(i, 1); } this.foe = null; } }
  end(all: boolean) { this.shut(); clearInterval(this.tm); this.mk.remove(); document.body.classList.remove('tut-on'); this.clearFoe(); for (const e of this.hl) e.classList.remove('tuthl'); this.el.remove(); Tutorial.cur = null; (window as any).TUT = null; const s = Tutorial.sv(); if (all) { s.fin = true; Save.write(); this.G.ui.toast('チュートリアル完了! メニューからいつでも見直せる'); } else this.G.ui.toast('チュートリアルを終えた。メニューの「チュートリアル」から続きができる'); }
}
