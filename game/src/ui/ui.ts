declare const __BUILD__: string;
import { dodgeOf } from '../game/dodge';
import { ACHS, SKINS, WCOLS, OUTFITS, Ach } from '../game/ach';
import { Build } from '../game/build';
import { openBuild } from './buildui';
import { Assets, uiArt } from '../engine/assets';
const UIA = uiArt(''), UIP = uiArt('face_').replace('face_', '');
import { Input } from '../engine/input';
import { Sfx, Bgm } from '../engine/audio';
import { Platform } from '../platform';
import { Save } from '../game/save';
import { WEAPONS, PetDef, PETS } from '../game/data';
import { openDialog } from './dialog';
import { Touch } from './touch';
import { openWeapons } from './wselect';
import { titleScreen, newsScreen, pauseScreen, settingsScreen, petScreen, dexScreen, wardrobeScreen } from './screens';

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
// 変わったときだけ書きかえる(毎コマ同じ値を書くと、そのたびに画面の組み直しが走って重くなる)
const _c = new WeakMap<HTMLElement, Record<string, string>>();
const txt = (el: HTMLElement, v: string) => { const c = _c.get(el) || (_c.set(el, {}), _c.get(el)!); if (c.t === v) return; c.t = v; el.textContent = v; };
const sty = (el: HTMLElement, k: string, v: string) => { const c = _c.get(el) || (_c.set(el, {}), _c.get(el)!); if (c[k] === v) return; c[k] = v; el.style.setProperty(k, v); };
// 場面の切り替え中に何か失敗しても、暗い画面のまま止まらない
const safe = async (f: () => void | Promise<void>) => { try { await f(); } catch (e) { console.error('[scene]', e); } };
export class UI {
  root = document.getElementById('ui')!; hud!: HTMLElement; promptEl: HTMLElement | null = null; dlgOpen = false; modal = false;
  add(el: HTMLElement) { this.root.appendChild(el); return el; }
  // 部屋の移動: 横へ流れる帳
  slide(mid: () => Promise<void> | void) { return new Promise<void>(res => { const el = h(`<div class="slidew"><i></i><i></i><i></i></div>`); document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('in')); setTimeout(async () => { await safe(mid); el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 300); }, 260); }); }
  // 層の移動: 塔の内側の螺旋階段を、主人公が駆けのぼる
  climb(from: string, to: string, sub: string, mid: () => Promise<void> | void) { return new Promise<void>(res => { const el = h(`<div class="climb"><div class="shaft">${Array.from({ length: 22 }, (_, i) => `<i style="top:${i * 4.6}%;--k:${i % 2 ? 13 : -13}deg"></i>${i % 3 === 1 ? `<u style="top:${i * 4.6 + 1.6}%;${i % 2 ? 'left' : 'right'}:14%"></u>` : ''}`).join('')}</div><img class="who" src="${UIP}outfit_${Save.d.outfit || 'base'}.webp" alt=""><div class="cf"><span class="a">${from}</span><span class="ar">▲</span><span class="b">${to}</span><small>${sub}</small></div></div>`); document.body.appendChild(el); Sfx.play('door');
    setTimeout(async () => { el.classList.add('up'); Sfx.play('unlock'); await safe(mid); setTimeout(() => { el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 400); }, 750); }, 420); }); }
  // 大物の撃破
  defeat(name: string, big: boolean) { const el = h(`<div class="defeat2 ${big ? 'big' : ''}"><i></i><div><small>${big ? '大いなる主' : '層の主'}</small><b>${name}</b><em>討ち果たした</em></div><i></i></div>`); document.body.appendChild(el); setTimeout(() => el.classList.add('out'), big ? 2400 : 1800); setTimeout(() => el.remove(), big ? 3000 : 2400); }
  // 頂: 静かに白くなって花びらが舞う
  quiet() { const el = h(`<div class="quiet">${Array.from({ length: 24 }, (_, i) => `<i style="--x:${Math.random() * 100}vw;--d:${Math.random() * 3}s;--s:${.6 + Math.random()}"></i>`).join('')}</div>`); document.body.appendChild(el); setTimeout(() => el.remove(), 4200); }
  // 主の固有技の名前を大きく出す
  sigCall(who: string, name: string, col: number) { const el = h(`<div class="sigcall"><small>${who}</small><b>${name}</b></div>`); el.style.setProperty('--sc', '#' + col.toString(16).padStart(6, '0')); document.body.appendChild(el); setTimeout(() => el.remove(), 1600); }
  // SPが増えたとき: HUDの数字の横に「+n」が浮かぶ
  spGain(c: number, w: number) { const H = this.hud; if (!H) return; const pop = (sel: string, n: number) => { if (n <= 0) return; const box = H.querySelector(sel) as HTMLElement; if (!box) return; const e = h(`<em class="spup">+${n}</em>`); box.appendChild(e); box.classList.remove('spfl'); void box.offsetWidth; box.classList.add('spfl'); setTimeout(() => e.remove(), 1100); }; pop('.sp > div:not(.wsp)', c); pop('.wsp', w); }
  toast(msg: string) { const el = h(`<div class="toast">${msg}</div>`); document.body.appendChild(el); setTimeout(() => el.remove(), 2500); }
  banner(n: string, s: string) { const el = h(`<div class="banner"><div class="n">${n}</div><div class="s">${s}</div><div class="ln"></div></div>`); document.body.appendChild(el); el.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none', offset: .15 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2600, easing: 'ease-out' }).onfinish = () => el.remove(); }
  // 円が閉じて開く画面遷移
  wipe(mid: () => void | Promise<void>) { return new Promise<void>(res => { const el = h(`<div class="wipe"></div>`); document.body.appendChild(el); el.animate([{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], { duration: 380, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = async () => { await safe(mid); await new Promise(r => setTimeout(r, 120)); el.style.clipPath = ''; el.animate([{ clipPath: 'circle(75% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = () => { el.remove(); res(); }; }; }); }
  prompt(text: string | null, x = 0, y = 0) { if (!text) { this.promptEl?.remove(); this.promptEl = null; return; } if (!this.promptEl) { this.promptEl = h(`<div class="prompt"></div>`); document.body.appendChild(this.promptEl); } const k = (Platform.mobile ? '' : '<span class="kbd">E</span>') + '<i class="pk"><svg viewBox="0 0 20 20"><path d="M8 3h4l-.6 9h-2.8z" fill="#2a1204"/><circle cx="10" cy="15.6" r="2.1" fill="#2a1204"/></svg></i>'; if (this.promptEl.dataset.k !== text) { this.promptEl.dataset.k = text; this.promptEl.innerHTML = k + '<b>' + text + '</b>'; } this.promptEl.style.left = x + 'px'; this.promptEl.style.top = y + 'px'; }
  dialog(who: string, lines: string[], choices?: string[]) { return openDialog(this, who, lines, choices); }
  // ---- 画面(題字・お知らせ・一時停止・設定・図鑑…)は screens.ts ----
  title(onStart: () => void) { return titleScreen(this, onStart); }
  news(onClose?: () => void) { newsScreen(this, onClose); }
  settings(extra?: any) { if (this.modal) return; if (extra) pauseScreen(this, extra); else { this.modal = true; settingsScreen(() => { this.modal = false; }); } }
  // 実績達成の知らせ
  achToast(a: any) { const rw = a.rw; const parts = [rw.outfit ? `服装「${OUTFITS.find(s => s.id === rw.outfit)?.name}」` : '', rw.skin ? `色「${SKINS.find(s => s.id === rw.skin)?.name}」` : '', rw.wcol ? `武器の彩り「${WCOLS.find(c => c.id === rw.wcol)?.name}」` : '', rw.title ? `称号「${rw.title}」` : '', rw.sp ? `経験+${rw.sp * 3}` : ''].filter(Boolean);
    const el = h(`<div class="achT"><i>★</i><div><small>実績を達成</small><b>${a.name}</b><span>${parts.join('・')}</span></div></div>`); document.body.appendChild(el); Sfx.play('unlock'); setTimeout(() => el.classList.add('out'), 3600); setTimeout(() => el.remove(), 4200); }
  wardrobe(tab0 = 'ach') { wardrobeScreen(tab0); } petList(met: string[]) { petScreen(met); } dex(R: any) { dexScreen(R); }
  // ---- HUD ----
  makeHud() { this.hud = h(`<div class="hud"><div class="me"><div class="por"><img class="hface" src="${UIP}face_hero.webp" alt=""></div><div class="hp"><div class="num"><span class="cur">0</span><small>/<span class="max">0</span></small></div><div class="bar"><div class="ghost"></div><div class="fill"></div></div></div><div class="dgb"><div class="pips"></div><span class="dnm"></span></div><div class="wep"><div class="ic"></div><div class="nm"></div><div class="combo"><i></i><i></i><i></i></div></div><div class="pet"></div></div>
    <div class="floor"><div class="n"></div><div class="s"></div></div><div class="sp"><div><small>共通SP</small><b></b></div><div class="wsp"><small>武器SP</small><b></b></div></div>
    <div class="boss"><div class="nm"></div><div class="bar"><div class="ghost"></div><div class="fill"></div></div></div><div class="offs"></div>
    <div class="hint"><span><span class="kbd">J</span>攻撃<em>長押しで溜め</em></span><span><span class="kbd wide">Space</span>回避</span><span><span class="kbd">E</span>調べる</span><span><span class="kbd wide">Tab</span>回路</span><span><span class="kbd wide">Esc</span>メニュー</span></div>
    <div class="skbar">${[0, 1, 2, 3].map(i => `<div class="sk" data-i="${i}"><div class="g"></div><div class="cdm"></div><b class="cdn"></b><span class="key"></span></div>`).join('')}<div class="sk ou"><div class="g"></div><svg class="ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle class="fillc" cx="20" cy="20" r="17"/></svg><span class="key"></span><em>奥義</em></div></div><div class="skname"></div></div>`); this.add(this.hud); this.sks = [...this.hud.querySelectorAll('.skbar .sk')] as HTMLElement[]; if (Platform.mobile) { if (this.touchC) this.touchC.el.remove(); this.touchC = new Touch(this); } else this.sks.forEach((b, i) => { const nm = i < 4 ? 'sk' + (i + 1) : 'ougi'; b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); Input.press(nm); setTimeout(() => Input.release(nm), 80); }); }); return this.hud; }
  sks: HTMLElement[] = []; touchC: Touch | null = null;
  // 画面の外にいる敵の方向(縦向きの画面では、部屋の一部しか映らないため)
  updOff(list: { x: number; y: number; vis: boolean; boss: boolean }[]) { const box = this.hud?.querySelector('.offs') as HTMLElement; if (!box) return; const W = innerWidth, H = innerHeight, m = 26, b = H - (Platform.mobile && H > W ? 250 : 90); const out = list.filter(p => p.x < -8 || p.x > W + 8 || p.y < 40 || p.y > b + 60).slice(0, 8); while (box.childElementCount < out.length) box.appendChild(h('<i></i>')); [...box.children].forEach((c, i) => { const p = out[i], e = c as HTMLElement; if (!p) { sty(e, 'display', 'none'); return; } const x = Math.max(m, Math.min(W - m, p.x)), y = Math.max(96, Math.min(b, p.y)); sty(e, 'display', 'block'); e.classList.toggle('bs', p.boss); sty(e, 'transform', `translate(${x.toFixed(0)}px,${y.toFixed(0)}px) rotate(${(Math.atan2(p.y - y, p.x - x)).toFixed(2)}rad)`); }); }
  // 技の並び(装備した4つ＋奥義)を毎フレーム描き直す
  updSkills(S: any, w: string) { const bar = this.hud?.querySelector('.skbar') as HTMLElement; if (!bar) return; const SK = this.sks; const L = Build.load_(w); const key = w + '|' + L.sk.join(',') + '|' + L.ou; const K = Input.K; const lib = Build.lib(w);
    if (bar.dataset.k !== key) { bar.dataset.k = key; SK.forEach((b, i) => { const el = b as HTMLElement; const id = i < 4 ? L.sk[i] : L.ou; const n: any = id ? (i < 4 ? lib?.skills.find(x => x.id === id) : { ...lib?.ougi.find(x => x.id === id), k: 'ougi' }) : null; const col = n ? n.col || '#fff' : '#555'; el.classList.toggle('empty', !n); el.style.setProperty('--c', col); (el.querySelector('.g') as HTMLElement).innerHTML = n ? skillGlyph(n, col) : ''; el.title = n ? (n.name || n.n) : ''; (el.querySelector('.key') as HTMLElement).textContent = Platform.mobile ? '' : keyShort(i < 4 ? K['sk' + (i + 1)] : K.ougi); }); }
    SK.forEach((b, i) => { const el = b as HTMLElement; if (i < 4) { const f = S.cds[i] > 0 ? S.cds[i] / S.cdMax[i] : 0; sty(el.querySelector('.cdm') as HTMLElement, '--p', f.toFixed(2)); txt(el.querySelector('.cdn') as HTMLElement, S.cds[i] > 0 ? (S.cds[i] < 1 ? S.cds[i].toFixed(1) : String(Math.ceil(S.cds[i]))) : ''); el.classList.toggle('ready', !!L.sk[i] && S.cds[i] <= 0); } else { (el.querySelector('.fillc') as SVGCircleElement).style.strokeDashoffset = String(106.8 * (1 - S.gauge / 100)); el.classList.toggle('ready', S.gauge >= 100 && !!L.ou); } }); }
  skillName(n: string, col: string | number) { const el = this.hud?.querySelector('.skname') as HTMLElement; if (!el) return; el.textContent = n; el.style.setProperty('--c', typeof col === 'number' ? '#' + col.toString(16).padStart(6, '0') : col); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
  // 奥義のカットイン: 集中線→三枚の帯(瞳・全身・武器)が斜めに差し込む→名前を筆で書く→砕けて本編へ
  ougiCut(name: string, col: string, w: string) { return new Promise<void>(res => { const B = import.meta.env.BASE_URL; const o = Save.d.outfit || 'base'; const wid = (window as any).GAME?.W?.hero?.w?.id || Save.d.weapon || 'sword'; const cut = `${UIP}cut/${o}_${wid}.webp`; const face = cut;
    const el = h(`<div class="oc" style="--c:${col}"><canvas class="ocsp"></canvas><div class="ocbar t"></div><div class="ocbar b"></div>
      <div class="ocp p1"><div class="ocin" style="--ey:${({ base: 45, knight: 24, mage: 76, kimono: 43, coat: 40, noble: 36 } as any)[o] ?? 40}%;background-image:url(${face})"></div></div>
      <div class="ocp p2"><div class="ocglow"></div><img class="occh g1" src="${cut}" alt=""><img class="occh g2" src="${cut}" alt=""><img class="occh" src="${cut}" alt=""></div>
      <div class="ocp p3"><img class="ocw" src="${UIA}${w}.webp" alt=""></div>
      <div class="octt"><small>奥 義</small><b style="font-size:min(8vw,${Math.round(70 / Math.max(3, name.length))}vw,96px)">${name}</b><i class="ink"></i></div><div class="ocflash"></div></div>`);
    document.body.appendChild(el); Sfx.play('cut'); const cv = el.querySelector('.ocsp') as HTMLCanvasElement; cv.width = innerWidth; cv.height = innerHeight; const g = cv.getContext('2d')!; const t0 = performance.now(); const lines = Array.from({ length: 90 }, () => ({ a: Math.random() * 6.28, w: 1 + Math.random() * 4, r0: .25 + Math.random() * .3, sp: Math.random() }));
    const loop = (now: number) => { if (!el.isConnected) return; const t = (now - t0) / 1000; g.clearRect(0, 0, cv.width, cv.height); const cx = cv.width * .5, cy = cv.height * .5, R = Math.hypot(cx, cy); g.globalCompositeOperation = 'lighter';
      for (const L of lines) { const r0 = R * (L.r0 + ((t * 2 + L.sp) % 1) * .25); g.strokeStyle = `rgba(255,255,255,${.25 + L.sp * .35})`; g.lineWidth = L.w; g.beginPath(); g.moveTo(cx + Math.cos(L.a) * r0, cy + Math.sin(L.a) * r0); g.lineTo(cx + Math.cos(L.a) * R, cy + Math.sin(L.a) * R); g.stroke(); }
      g.globalCompositeOperation = 'source-over'; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    setTimeout(() => Sfx.play('crit'), 380); setTimeout(() => el.classList.add('out'), 1500); setTimeout(() => res(), 1650); setTimeout(() => el.remove(), 2100); }); }
  setFloor(n: string, s: string) { (this.hud.querySelector('.floor .n') as HTMLElement).textContent = n; (this.hud.querySelector('.floor .s') as HTMLElement).textContent = s; }
  // お供の一覧(顔と体力)
  updParty(list: any[]) { if (!this.hud) return; const el = this.hud.querySelector('.pet') as HTMLElement; const k = list.map(c => c.d.id).join(','); if (el.dataset.k !== k) { el.dataset.k = k; el.innerHTML = list.map(c => `<div class="pm"><img src="${UIP}face_pet_${c.d.id}.webp" alt=""><div><b>${c.d.name}</b><i><u></u></i></div></div>`).join(''); }
    el.querySelectorAll('.pm').forEach((m, i) => { const c = list[i]; if (!c) return; const u = m.querySelector('u') as HTMLElement; sty(u, 'width', (c.hp / c.max * 100).toFixed(1) + '%'); m.classList.toggle('down', !c.alive); }); }
  setPet(_p: PetDef | null) { /* 旧お供表示: お供の一覧(updParty)に置き換え */ }
  setBoss(name: string | null, r = 1) { const b = this.hud.querySelector('.boss') as HTMLElement; b.classList.toggle('on', !!name); if (name) { const q = `scaleX(${Math.max(0, r).toFixed(4)})`; txt(b.querySelector('.nm') as HTMLElement, name); sty(b.querySelector('.fill') as HTMLElement, 'transform', q); sty(b.querySelector('.ghost') as HTMLElement, 'transform', q); } }
  updHud(hero: any) { const H = this.hud; const r = Math.max(0, hero.hp / hero.maxHp); const hp = H.querySelector('.hp') as HTMLElement; sty(hp.querySelector('.fill') as HTMLElement, 'transform', `scaleX(${r})`); sty(hp.querySelector('.ghost') as HTMLElement, 'transform', `scaleX(${r})`); hp.dataset.st = r > .5 ? 'ok' : r > .2 ? 'mid' : 'low';
    txt(hp.querySelector('.cur') as HTMLElement, String(hero.hp)); txt(hp.querySelector('.max') as HTMLElement, String(hero.maxHp));
    txt(H.querySelector('.sp b') as HTMLElement, String(Build.cfree())); txt(H.querySelector('.wsp b') as HTMLElement, String(Build.free(hero.w.id))); if (this.touchC) { const n = Build.cfree() + Build.free(hero.w.id); txt(this.touchC.el.querySelector('u') as HTMLElement, n ? String(n) : ''); } const ic = H.querySelector('.wep .ic') as HTMLElement; if (ic.dataset.w !== hero.w.id) { ic.dataset.w = hero.w.id; ic.innerHTML = `<img src="${UIA}${hero.w.id}.webp" alt="">`; (H.querySelector('.wep .nm') as HTMLElement).textContent = hero.w.name; }
    { const f = H.querySelector('.hface') as HTMLImageElement; const o = Save.d.outfit || 'base'; if (f && f.dataset.o !== o) { f.dataset.o = o; f.src = UIP + (o === 'base' ? 'face_hero' : 'face_' + o) + '.webp'; } }
    H.querySelectorAll('.combo i').forEach((e, i) => e.classList.toggle('on', hero.state === 'atk' && hero.step >= i));
    // 回避ゲージ: 区切り=連続回数。満タン・回復中・空 を色で分け、空のときは赤く、足りないのに押すと揺れる
    { const G = hero.dgs, d = hero.dg; const box = H.querySelector('.dgb') as HTMLElement; const pips = box.querySelector('.pips') as HTMLElement; if (pips.childElementCount !== G.n || box.dataset.w !== hero.w.id) { box.dataset.w = hero.w.id; pips.innerHTML = Array.from({ length: G.n }, () => '<i><b></b></i>').join(''); txt(box.querySelector('.dnm') as HTMLElement, G.name); box.style.setProperty('--dc', '#' + G.col.toString(16).padStart(6, '0')); }
      pips.querySelectorAll('i').forEach((p, i) => { const f = Math.max(0, Math.min(1, d.cur - i)); const b = p.firstElementChild as HTMLElement; sty(b, 'transform', `scaleX(${f.toFixed(2)})`); const full = f >= 1; if (full && !p.classList.contains('full')) { p.classList.add('pop'); setTimeout(() => p.classList.remove('pop'), 300); } p.classList.toggle('full', full); p.classList.toggle('reg', !full && f > 0); });
      box.classList.toggle('out', d.cur < 1); box.classList.toggle('deny', d.deny > .2); box.classList.toggle('ctr', d.counter > 0); } }
  weaponSelect(owned: string[], cur: string, ensure: (id: string) => Promise<boolean>, opt: { title?: string; okLabel?: string } = {}) { return openWeapons(this, owned, cur, ensure, opt); }
}

// 図鑑用: 敵の待機の姿を(色違いも含めて)キャンバスに描く
const foeCache = new Map<string, HTMLCanvasElement[]>();
// 同じ敵の絵を二か所で同時に頼まれても、片方が空にならないように順番に作る
let foeQ: Promise<any> = Promise.resolve();
export function drawFoe(cv: HTMLCanvasElement, e: any, anim: boolean): Promise<void> { if (foeCache.has(e.id)) return drawFoe0(cv, e, anim); const p = foeQ.then(() => drawFoe0(cv, e, anim)).catch(er => { console.warn(er); }); foeQ = p; return p as Promise<void>; }
async function drawFoe0(cv: HTMLCanvasElement, e: any, anim: boolean) {
  const key = e.id; if (e.sheet === '@exhero' && Assets.emeta.exhero) e = { ...e, sheet: 'exhero', hue: 0, sat: 1, bri: 1 }; let frames = foeCache.get(key);
  if (!frames) { if (e.sheet?.startsWith('@')) { const im = new Image(); im.src = UIP + 'face_hero.webp'; await im.decode().catch(() => { }); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d')!.drawImage(im, 0, 0); frames = [c]; }
    else { await Assets.sheet(e.sheet); const S: any = Assets.sheets[e.sheet]; if (!S) return; const d = S.d, cw = Math.round(S.cw * d), ch = Math.round(S.ch * d); frames = (S.anims.idle || [[0, 1]]).map(([f]: [number, number]) => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d')!; g.drawImage(S.img, (f % S.cols) * cw, Math.floor(f / S.cols) * ch, cw, ch, 0, 0, cw, ch);
      if (e.hue || e.sat !== 1 || e.bri !== 1) { const id = g.getImageData(0, 0, cw, ch), p = id.data; for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; let [hh, ss, vv] = rgb2hsv(p[i], p[i + 1], p[i + 2]); if (e.hueMode === 'abs') { const k = Math.min(1, Math.max(0, (ss - .05) / .2)); const wr = (v: number) => v - Math.floor(v + .5); if (S.hue0 !== undefined) { const q = Math.min(1, Math.max(0, (Math.abs(wr(hh - S.hue0)) - .1) / .16)); hh = hh + wr(e.hue / 360 - S.hue0) * k * (1 - .85 * q * q * (3 - 2 * q)); hh -= Math.floor(hh); } else hh = hh + ((e.hue / 360) - hh) * k; ss = Math.min(1, (ss + (Math.max(ss, .35) - ss) * k) * (e.sat ?? 1)); } else { hh = (hh + e.hue / 360) % 1; ss = Math.min(1, ss * (e.sat ?? 1)); } vv *= e.bri ?? 1; const [r, gg, b] = hsv2rgb(hh, ss, vv); p[i] = r; p[i + 1] = gg; p[i + 2] = b; } g.putImageData(id, 0, 0); }
      return c; }); }
    // 余白を切りつめて、枠いっぱいに見せる(攻撃の届く分まで含んだ大きなコマのため)
    { let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; for (const f of frames!) { const p = f.getContext('2d')!.getImageData(0, 0, f.width, f.height).data; for (let y = 0; y < f.height; y++) for (let x = 0; x < f.width; x++) if (p[(y * f.width + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } } if (x1 > x0) frames = frames!.map(f => { const c = document.createElement('canvas'); c.width = x1 - x0 + 3; c.height = y1 - y0 + 3; c.getContext('2d')!.drawImage(f, 1 - x0, 1 - y0); return c; }); }
    if (!e.sheet?.startsWith('@') && !Assets.keep.includes(e.sheet) && e.sheet !== 'exhero') Assets.drop(e.sheet);
    foeCache.set(key, frames!); if (foeCache.size > 160) foeCache.delete(foeCache.keys().next().value!); }
  const g = cv.getContext('2d')!; g.imageSmoothingEnabled = false; let i = 0; const drawI = () => { if (!cv.isConnected && i > 0) return; const f = frames![i % frames!.length]; g.clearRect(0, 0, cv.width, cv.height); const sc = Math.min(cv.width / f.width, cv.height / f.height) * .95; g.drawImage(f, (cv.width - f.width * sc) / 2, (cv.height - f.height * sc) / 2, f.width * sc, f.height * sc); i++; if (anim) setTimeout(drawI, 240); }; drawI(); }
function rgb2hsv(r: number, g: number, b: number): [number, number, number] { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; if (h < 0) h += 1; } return [h, mx ? d / mx : 0, mx]; }
function hsv2rgb(h: number, s: number, v: number): [number, number, number] { const f = (n: number) => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5) * 255, f(3) * 255, f(1) * 255]; }

function keyShort(c: string) { return (c || '').replace(/^Key/, '').replace(/^Digit/, '').replace('Space', '␣'); }
// 技の印: 枝の色の六角に、技の型を表す小さな図と頭の一文字
function skillGlyph(n: any, col: string) { const m = n.k === 'ougi' ? 'ougi' : n.t?.m || ''; const P: Record<string, string> = { multi: 'M8 26 Q20 6 32 14', spin: 'M20 8 A12 12 0 1 1 8 20', rain: 'M12 8v10M20 6v12M28 8v10', nova: 'M20 20m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', beam: 'M6 20H34', dash: 'M6 20H30M24 14l6 6-6 6', zone: 'M8 26 Q20 34 32 26', line: 'M8 28l6-8 6 8 6-8 6 8', vortex: 'M20 20m-3 0a3 3 0 1 0 6 0a8 8 0 1 0 -16 0', proj: 'M8 20H24M20 14l8 6-8 6', orbit: 'M20 20m-11 0a11 6 0 1 0 22 0a11 6 0 1 0 -22 0', trap: 'M10 28h20l-4-8h-12z', summon: 'M20 8l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z', buff: 'M20 30V10M12 18l8-8 8 8', leap: 'M8 30 Q20 0 32 30', chain: 'M10 10l8 8-4 4 10 8', ougi: 'M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z' };
  return `<svg viewBox="0 0 40 40"><path d="M20 2l16 9v18l-16 9-16-9V11z" fill="rgba(10,8,24,.85)" stroke="${col}" stroke-width="2"/><path d="${P[m] || P.nova}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><text x="20" y="25" text-anchor="middle" font-size="14" fill="#fff" font-family="serif" style="paint-order:stroke;stroke:#000;stroke-width:3px">${(n.name || n.n || '奥').replace(/^奥義「/, '')[0]}</text></svg>`; }
export { skillGlyph };

// 着せ替えの見本: 主人公の待機の絵に、ゲームと同じ色替えをかける
export function drawSkin(cv: HTMLCanvasElement, k: any, open: boolean) { const S: any = Assets.sheets.hero; if (!S) return; const cells = S.layout['sword|idle_f'] || [0]; const r = S.rects[cells[0]]; const img = S.pages[r[0]].image; const t = document.createElement('canvas'); t.width = r[3]; t.height = r[4]; const g = t.getContext('2d')!; g.drawImage(img, r[1], r[2], r[3], r[4], 0, 0, r[3], r[4]);
  const id = g.getImageData(0, 0, t.width, t.height), p = id.data; const [hu, sa, br, mode] = k.hue;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; if (!open) { p[i] = p[i + 1] = p[i + 2] = 30; continue; } if (mode < 3) continue; let [h, s, v] = rgb2hsv(p[i], p[i + 1], p[i + 2]); const skin = (h < .11 || h > .97) && s < .62 && v > .45; const gold = h > .095 && h < .17 && s > .42; const keep = Math.min(1, Math.max(0, (s - .06) / .14)) * (skin || gold ? 0 : 1);
    if (mode > 3.5) h = h + (hu - h) * keep; else h = ((h + hu * keep) % 1 + 1) % 1; s = Math.min(1, s + (s * sa - s) * keep); v *= 1 + (br - 1) * keep; const [a, b, c] = hsv2rgb(h, s, Math.min(1, v)); p[i] = a; p[i + 1] = b; p[i + 2] = c; }
  g.putImageData(id, 0, 0); const o = cv.getContext('2d')!; o.imageSmoothingEnabled = false; const sc = Math.min(cv.width / t.width, cv.height / t.height) * .95; o.clearRect(0, 0, cv.width, cv.height); o.drawImage(t, (cv.width - t.width * sc) / 2, cv.height - t.height * sc, t.width * sc, t.height * sc); }
