declare const __BUILD__: string;
import { Assets } from '../engine/assets';
import { Input } from '../engine/input';
import { Sfx, Bgm } from '../engine/audio';
import { Platform } from '../platform';
import { Save } from '../game/save';
import { WEAPONS, PetDef, PETS } from '../game/data';
import { openSettings } from './settings';

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
export class UI {
  root = document.getElementById('ui')!; hud!: HTMLElement; promptEl: HTMLElement | null = null; dlgOpen = false; modal = false;
  add(el: HTMLElement) { this.root.appendChild(el); return el; }
  // 部屋の移動: 横へ流れる帳
  slide(mid: () => Promise<void> | void) { return new Promise<void>(res => { const el = h(`<div class="slidew"><i></i><i></i><i></i></div>`); document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('in')); setTimeout(async () => { await mid(); el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 520); }, 480); }); }
  // 層の移動: 螺旋階段をのぼり、層の数字が切りかわる
  climb(from: string, to: string, sub: string, mid: () => Promise<void> | void) { return new Promise<void>(res => { const el = h(`<div class="climb"><div class="steps">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="cf"><span class="a">${from}</span><span class="ar">▲</span><span class="b">${to}</span><small>${sub}</small></div></div>`); document.body.appendChild(el); Sfx.play('door');
    setTimeout(async () => { el.classList.add('up'); Sfx.play('unlock'); await mid(); setTimeout(() => { el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 600); }, 900); }, 900); }); }
  // 大物の撃破
  defeat(name: string, big: boolean) { const el = h(`<div class="defeat ${big ? 'big' : ''}"><div class="rays"></div><div class="ring"></div><div class="t"><small>${name}</small><b>撃 破</b></div></div>`); document.body.appendChild(el); Sfx.play('bossdown'); setTimeout(() => el.remove(), big ? 2800 : 2000); }
  // 頂: 静かに白くなって花びらが舞う
  quiet() { const el = h(`<div class="quiet">${Array.from({ length: 24 }, (_, i) => `<i style="--x:${Math.random() * 100}vw;--d:${Math.random() * 3}s;--s:${.6 + Math.random()}"></i>`).join('')}</div>`); document.body.appendChild(el); setTimeout(() => el.remove(), 4200); }
  // 主の固有技の名前を大きく出す
  sigCall(who: string, name: string, col: number) { const el = h(`<div class="sigcall"><small>${who}</small><b>${name}</b></div>`); el.style.setProperty('--sc', '#' + col.toString(16).padStart(6, '0')); document.body.appendChild(el); setTimeout(() => el.remove(), 1600); }
  toast(msg: string) { const el = h(`<div class="toast">${msg}</div>`); document.body.appendChild(el); setTimeout(() => el.remove(), 2500); }
  banner(n: string, s: string) { const el = h(`<div class="banner"><div class="n">${n}</div><div class="s">${s}</div><div class="ln"></div></div>`); document.body.appendChild(el); el.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none', offset: .15 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2600, easing: 'ease-out' }).onfinish = () => el.remove(); }
  // 円が閉じて開く画面遷移
  wipe(mid: () => void | Promise<void>) { return new Promise<void>(res => { const el = h(`<div class="wipe"></div>`); document.body.appendChild(el); el.animate([{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], { duration: 380, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = async () => { await mid(); await new Promise(r => setTimeout(r, 120)); el.style.clipPath = ''; el.animate([{ clipPath: 'circle(75% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = () => { el.remove(); res(); }; }; }); }
  prompt(text: string | null, x = 0, y = 0) { if (!text) { this.promptEl?.remove(); this.promptEl = null; return; } if (!this.promptEl) { this.promptEl = h(`<div class="prompt"></div>`); document.body.appendChild(this.promptEl); } const k = (Platform.mobile ? '' : '<span class="kbd">E</span>') + '<i class="pk"><svg viewBox="0 0 20 20"><path d="M8 3h4l-.6 9h-2.8z" fill="#2a1204"/><circle cx="10" cy="15.6" r="2.1" fill="#2a1204"/></svg></i>'; this.promptEl.innerHTML = k + '<b>' + text + '</b>'; this.promptEl.style.left = x + 'px'; this.promptEl.style.top = y + 'px'; }
  dialog(who: string, lines: string[], choices?: string[]) {
    return new Promise<number>(res => { this.dlgOpen = true; const por = /ミルラ/.test(who) ? 'guide' : ''; const el = h(`<div class="dialog panel fade-in${por ? ' has-por' : ''}">${por ? `<div class="por"><img src="${import.meta.env.BASE_URL}ui/${por}.webp" alt=""></div>` : ''}<div class="who"><span>${who}</span></div><div class="txt"></div><div class="choices"></div><div class="nx">${Platform.mobile ? 'タップで進む' : 'E / クリックで進む'}</div></div>`); this.add(el);
      const tx = el.querySelector('.txt') as HTMLElement, ch = el.querySelector('.choices') as HTMLElement; let i = 0, typing = 0 as any, full = '';
      const show = () => { full = lines[i]; let k = 0; tx.textContent = ''; clearInterval(typing); typing = setInterval(() => { tx.textContent = full.slice(0, ++k); if (k % 2 === 0) Sfx.play('ui'); if (k >= full.length) { clearInterval(typing); typing = 0; if (i === lines.length - 1 && choices) showChoices(); } }, 28 / (Save.d.settings.textSpeed || 1)); };
      const showChoices = () => { ch.innerHTML = ''; choices!.forEach((c, j) => { const b = h(`<button class="btn">${c}</button>`); b.onclick = (e) => { e.stopPropagation(); Sfx.play('ok'); close(j); }; ch.appendChild(b); }); };
      const close = (r: number) => { el.remove(); removeEventListener('keydown', key); this.dlgOpen = false; setTimeout(() => res(r), 50); };
      const next = () => { if (typing) { clearInterval(typing); typing = 0; tx.textContent = full; if (i === lines.length - 1 && choices) showChoices(); return; } if (i === lines.length - 1) { if (!choices) close(0); return; } i++; show(); };
      const key = (e: KeyboardEvent) => { if (['KeyE', 'Enter', 'Space', 'KeyJ'].includes(e.code)) { e.preventDefault(); next(); } };
      el.onclick = next; setTimeout(() => addEventListener('keydown', key), 80); show(); });
  }
  // ---- タイトル ----
  title(onStart: () => void) {
    const unread = Assets.news.filter(n => !Save.d.seenNews.includes(n.id)).length;
    const el = h(`<div class="title"><div class="logo fade-in"><div class="jp">ひまつぶしの塔<span class="two">2</span></div><span class="en">TOWER OF TIME-KILLING II</span><div class="line"></div></div>
      <div class="menu"><button class="btn gold" data-a="start">塔へ入る<small>ENTER THE TOWER</small></button><button class="btn" data-a="news">お知らせ<small>NEWS</small></button><button class="btn" data-a="opt">設定<small>SETTINGS</small></button></div>
      <button class="btn newsBtn" data-a="news" style="position:absolute">お知らせ ${unread ? `<span class="badge">${unread}</span>` : ''}</button>
      <div class="ver">ver 0.2 (${typeof __BUILD__ === 'string' ? __BUILD__.slice(4, 8) + '-' + __BUILD__.slice(8) : 'dev'}) ・ ${Platform.mobile ? 'スマホ版' : 'PC版'}</div></div>`);
    if (Platform.mobile) el.querySelector('.newsBtn')!.remove(); this.add(el);
    el.querySelectorAll('[data-a]').forEach(b => (b as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.unlock(); Sfx.play('ok'); const a = (b as HTMLElement).dataset.a; if (a === 'start') { el.remove(); onStart(); } else if (a === 'news') this.news(() => { const bd = el.querySelector('.badge'); bd?.remove(); }); else if (a === 'opt') this.settings(); });
    const first = () => { Sfx.unlock(); Bgm.play('title'); removeEventListener('pointerdown', first); removeEventListener('keydown', first); }; addEventListener('pointerdown', first); addEventListener('keydown', first);
    return el;
  }
  news(onClose?: () => void) {
    this.modal = true; const seen = new Set(Save.d.seenNews);
    const el = h(`<div class="news panel fade-in"><header><b>お知らせ</b><button class="x">✕</button></header><div class="list">${Assets.news.map(n => `<article class="${seen.has(n.id) ? '' : 'new'}"><span class="tag">${n.tag}</span><time>${n.date}</time><h4>${n.title}</h4><p>${n.body}</p></article>`).join('') || '<p style="color:var(--dim)">お知らせはありません</p>'}</div></div>`);
    this.add(el); for (const n of Assets.news) seen.add(n.id); Save.d.seenNews = [...seen]; Save.write();
    (el.querySelector('.x') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); this.modal = false; onClose?.(); };
  }
  settings(extra?: { weapons?: boolean; onWeapon?: (id: string) => void; onTitle?: () => void; owned?: string[]; onPets?: () => void; onDex?: () => void }) {
    if (this.modal) return; this.modal = true;
    const top = extra ? `<div class="pmenu">${extra.onPets ? '<button class="btn" data-a="pets">お供の一覧</button><button class="btn" data-a="dex">敵の図鑑</button>' : ''}${extra.onTitle ? '<button class="btn" data-a="title">タイトルへ</button>' : ''}</div>` : '';
    openSettings(document.body, { pausedTitle: !!extra, extraTop: top, onClose: () => { this.modal = false; }, bind: (el) => {
      const pb = el.querySelector('[data-a=pets]') as HTMLElement; if (pb) pb.onclick = () => extra!.onPets!(); const db = el.querySelector('[data-a=dex]') as HTMLElement; if (db) db.onclick = () => extra!.onDex!();
      const t = el.querySelector('[data-a=title]') as HTMLElement; if (t) t.onclick = () => { el.remove(); this.modal = false; extra!.onTitle!(); }; } }); }
  // お供の一覧(12匹すべてを最初から見られる。会ったことのある子には印)
  petList(met: string[]) { const B = import.meta.env.BASE_URL; const el = h(`<div class="sheetv"><div class="panel fade-in"><h3>お供の一覧 <small>${met.length} / ${PETS.length} 匹と冒険した</small></h3><div class="pgrid">${PETS.map(p => `<div class="pc ${met.includes(p.id) ? 'met' : ''}" style="--pc:${p.col}"><div class="pa"><img src="${B}pets/${p.id}.webp" alt=""></div><b>${p.name}</b><span class="rl">${p.role}</span><p>${p.desc}</p><div class="br">${p.branches.map(b => `<i>${b}</i>`).join('')}</div>${met.includes(p.id) ? '<em>共に登った</em>' : ''}</div>`).join('')}</div><button class="btn gold" data-a="x">閉じる</button></div></div>`);
    document.body.appendChild(el); (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); }; }
  // 敵の図鑑: 倒した敵だけが埋まる。くわしく見ると動く姿と技が見られる
  dex(R: any) { const seen = Save.d.dex || {}; const total = Object.keys(R.enemies).length; const got = Object.keys(seen).filter(k => R.enemies[k]).length;
    const el = h(`<div class="sheetv"><div class="panel fade-in"><h3>敵の図鑑 <small>${got} / ${total} 体</small></h3><div class="dtabs">${R.biomes.map((b: any, i: number) => `<button class="btn ${i ? '' : 'sel'}" data-b="${b.id}">${b.name.replace(/^第100層 /, '')}</button>`).join('')}<button class="btn" data-b="deep">地下の影</button></div><div class="dlist"></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);
    document.body.appendChild(el); const L = el.querySelector('.dlist') as HTMLElement;
    const show = (bid: string) => { const list = Object.values(R.enemies).filter((e: any) => bid === 'deep' ? e.basement : (!e.basement && (e.id.startsWith(bid + '_') || (e.boss && R.floors[e.floor]?.biome === bid) || (bid === 'throne' && (e.id === 'g100' || e.id === 'roof'))))) as any[];
      L.innerHTML = list.map(e => seen[e.id] ? `<div class="de known ${e.boss ? 'boss' : ''}" data-e="${e.id}"><canvas width="64" height="64"></canvas><div><b>${e.name}</b><small>${e.boss ? '主' : '通常'} ・ ${e.basement ? '地下' : '第'}${Math.min(100, e.floor)}層 ・ 倒した数 ${seen[e.id]}</small></div></div>` : `<div class="de unk ${e.boss ? 'boss' : ''}"><div class="q">?</div><div><b>？？？</b><small>${e.boss ? '主' : '通常'} ・ まだ出会っていない</small></div></div>`).join('');
      L.querySelectorAll('.known').forEach(d => { const e = R.enemies[(d as HTMLElement).dataset.e!]; drawFoe(d.querySelector('canvas')!, e, false); (d as HTMLElement).onclick = () => this.dexDetail(e, seen[e.id]); }); };
    el.querySelectorAll('[data-b]').forEach(b => (b as HTMLElement).onclick = () => { el.querySelectorAll('[data-b]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); Sfx.play('ui'); show((b as HTMLElement).dataset.b!); }); show(R.biomes[0].id);
    (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); }; }
  dexDetail(e: any, n: number) { const KN: Record<string, string> = { melee: '近接', aoe: '範囲', shot: '弾', beam: '光線', lob: '投てき', spikeLine: '連鎖', strikeRing: '輪', blink: '瞬間移動', leap: '跳びかかり', summon: '召喚', place: '設置', zoneSt: '呪域', wind: '突風', barrage: '弾幕', buff: '強化', cross: '十字', waves: '波動', pull: '引き寄せ', sweepWall: '薙ぎ払い', boom: '自爆', steal: '吸収', floorfire: '炎の床', pillars: '柱', belts: '帯' };
    const el = h(`<div class="sheetv dd"><div class="panel fade-in"><div class="ddl"><canvas width="220" height="220"></canvas><div class="ddst"><span>体力 <b>${e.hp}</b></span><span>強さ <b>${Math.round(e.atk)}</b></span><span>速さ <b>${(e.spd || 0).toFixed(1)}</b></span></div></div><div class="ddr"><small>${e.boss ? '主' : '通常の敵'} ・ ${e.basement ? '地下' : '第'}${Math.min(100, e.floor)}層</small><h3>${e.name}</h3><p>${e.desc || ''}</p>${e.sig ? `<div class="sig">固有技「${e.sig}」</div>` : ''}<div class="mv">${(e.moves || []).map((m: any) => `<i>${m.sig || KN[m.kind || 'melee'] || '技'}</i>`).join('')}</div><small>倒した数 ${n}</small></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);
    document.body.appendChild(el); drawFoe(el.querySelector('canvas')!, e, true); (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); }; }

  // お供が決まる演出: 魔法陣 → 12匹が回る輪 → 減速して1匹に止まる → 光が弾けて紹介
  petCard(p: PetDef) { return new Promise<void>(res => { this.modal = true; const B = import.meta.env.BASE_URL + 'pets/'; const N = PETS.length; const idx = PETS.findIndex(q => q.id === p.id);
    const el = h(`<div class="petsel"><div class="ps-bg"></div><div class="ps-circle"><i></i><i></i><i></i></div><div class="ps-title">塔がお供を選んでいる…</div><div class="ps-ring">${PETS.map((q, i) => `<div class="ps-it" style="--a:${i * 360 / N}deg;--pc:${q.col}"><img src="${B}${q.id}.webp" alt=""></div>`).join('')}</div><div class="ps-flash"></div><div class="ps-rays"></div><div class="ps-card"></div><div class="ps-skip">タップで飛ばす</div></div>`);
    this.add(el); const ring = el.querySelector('.ps-ring') as HTMLElement; const its = [...el.querySelectorAll('.ps-it')] as HTMLElement[]; Sfx.play('charge');
    const turns = 4, end = -(idx * 360 / N) - 360 * turns, T = 3200; let t0 = performance.now(), last = 0, done = false, raf = 0;
    const ease = (x: number) => 1 - Math.pow(1 - x, 4);
    const frame = (now: number) => { const k = Math.min(1, (now - t0) / T); const ang = end * ease(k); ring.style.transform = `rotateX(-12deg) rotateY(${ang}deg)`;
      const step = Math.floor(-ang / (360 / N)); if (step !== last) { last = step; Sfx.play('ui'); }
      its.forEach((it, i) => { const a = ((i * 360 / N + ang) % 360 + 360) % 360; const front = Math.cos(a * Math.PI / 180); it.style.opacity = String(.35 + .65 * Math.max(0, front)); it.style.filter = `brightness(${.5 + .7 * Math.max(0, front)}) drop-shadow(0 0 ${front > .9 ? 14 : 0}px var(--pc))`; });
      if (k < 1) raf = requestAnimationFrame(frame); else reveal(); };
    const reveal = () => { if (done) return; done = true; cancelAnimationFrame(raf); ring.style.transform = `rotateX(-12deg) rotateY(${end}deg)`; el.classList.add('hit'); its.forEach((it, i) => { if (i !== idx) it.classList.add('out'); else it.classList.add('win'); }); Sfx.play('unlock');
      for (let i = 0; i < 26; i++) { const sp = document.createElement('b'); sp.className = 'ps-spark'; const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220; sp.style.setProperty('--dx', Math.cos(a) * d + 'px'); sp.style.setProperty('--dy', Math.sin(a) * d * .7 + 'px'); sp.style.background = i % 3 ? p.col : '#fff8d0'; sp.style.animationDelay = (Math.random() * .15) + 's'; el.appendChild(sp); }
      setTimeout(() => { const card = el.querySelector('.ps-card') as HTMLElement; card.style.setProperty('--pc', p.col);
        card.innerHTML = `<div class="pc-art"><div class="pc-halo"></div><img src="${B}${p.id}.webp" alt=""></div><div class="pc-body"><div class="pc-sub">今回のお供</div><h3>${[...p.name].map((c, i) => `<span style="animation-delay:${.05 + i * .07}s">${c}</span>`).join('')}</h3><div class="pc-role">${p.role}</div><p>${p.desc}</p><div class="pc-br"><small>登るほど、この子は自分で3つの道のどれかへ育っていく</small>${p.branches.map((b, i) => `<span style="animation-delay:${.6 + i * .12}s">${b}</span>`).join('')}</div><button class="btn gold">いっしょに登る</button></div>`;
        el.classList.add('show'); Sfx.play('ok'); (card.querySelector('button') as HTMLElement).onclick = (ev) => { ev.stopPropagation(); Sfx.play('ok'); el.classList.add('bye'); setTimeout(() => { el.remove(); this.modal = false; res(); }, 380); }; }, 650); };
    el.addEventListener('pointerdown', () => { if (!done) reveal(); }); raf = requestAnimationFrame(frame); }); }
  // ---- HUD ----
  makeHud() { this.hud = h(`<div class="hud"><div class="floor"><i class="fgem"></i><div class="ft"><div class="n"></div><div class="s"></div></div></div>
    <div class="sp"><i class="spgem"></i><div><b></b><small>強化ポイント</small></div></div><div class="pet"></div>
    <div class="status"><div class="wep"><div class="ic"></div><div class="info"><div class="nm"></div><div class="combo"><i></i><i></i><i></i></div></div></div>
    <div class="hp"><div class="por"><img src="BUui/face_hero.webp" alt=""></div><div class="hpw"><div class="frame"><span class="lab">HP</span><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div><div class="num"><span class="cur">0</span><span class="sl">/</span><span class="max">0</span></div></div></div></div>
    <div class="boss"><div class="bn"><i></i><span class="nm"></span><i></i></div><div class="frame"><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div></div>
    <div class="hint"><span><span class="kbd">J</span>攻撃<em>長押しで溜め</em></span><span><span class="kbd wide">Space</span>回避</span><span><span class="kbd">E</span>調べる</span><span><span class="kbd wide">Tab</span>強化</span><span><span class="kbd wide">Esc</span>メニュー</span></div></div>`.replace(/BU/g, import.meta.env.BASE_URL)); this.add(this.hud); if (Platform.mobile) this.touch(); return this.hud; }
  setFloor(n: string, s: string) { (this.hud.querySelector('.floor .n') as HTMLElement).textContent = n; (this.hud.querySelector('.floor .s') as HTMLElement).textContent = s; }
  setPet(p: PetDef | null) { const el = this.hud.querySelector('.pet') as HTMLElement; el.innerHTML = p ? `<i><img src="${import.meta.env.BASE_URL}ui/face_pet_${p.id}.webp" alt=""></i><span>${p.name}<br><small style="color:var(--dim)">${p.role}</small></span>` : ''; }
  setBoss(name: string | null, r = 1) { const b = this.hud.querySelector('.boss') as HTMLElement; b.classList.toggle('on', !!name); if (name) { (b.querySelector('.nm') as HTMLElement).textContent = name; (b.querySelector('.fill') as HTMLElement).style.transform = `scaleX(${Math.max(0, r)})`; (b.querySelector('.ghost') as HTMLElement).style.transform = `scaleX(${Math.max(0, r)})`; } }
  updHud(hero: any) { const H = this.hud; const r = Math.max(0, hero.hp / hero.maxHp); const hp = H.querySelector('.hp') as HTMLElement; (hp.querySelector('.fill') as HTMLElement).style.transform = `scaleX(${r})`; (hp.querySelector('.ghost') as HTMLElement).style.transform = `scaleX(${r})`; hp.dataset.st = r > .5 ? 'ok' : r > .2 ? 'mid' : 'low';
    (hp.querySelector('.cur') as HTMLElement).textContent = String(hero.hp); (hp.querySelector('.max') as HTMLElement).textContent = String(hero.maxHp);
    (H.querySelector('.sp b') as HTMLElement).textContent = String(Save.d.sp); const ic = H.querySelector('.wep .ic') as HTMLElement; if (ic.dataset.w !== hero.w.id) { ic.dataset.w = hero.w.id; ic.innerHTML = `<img src="${import.meta.env.BASE_URL}ui/${hero.w.id}.webp" alt="">`; (H.querySelector('.wep .nm') as HTMLElement).innerHTML = `${hero.w.name}<small>${hero.w.role}</small>`; }
    H.querySelectorAll('.combo i').forEach((e, i) => e.classList.toggle('on', hero.state === 'atk' && hero.step >= i)); }
  // 塔に入る前の武器えらび: 動きのお手本つき
  weaponSelect(owned: string[], cur: string, ensure: (id: string) => Promise<boolean>) { return new Promise<string | null>(res => { this.modal = true; const B = import.meta.env.BASE_URL; let sel = owned.includes(cur) ? cur : owned[0];
    const list = WEAPONS.filter(w => owned.includes(w.id));
    const el = h(`<div class="wsel"><div class="panel fade-in"><h3>武器をえらぶ<small>塔の中では持ち替えられない</small></h3><div class="wgrid">${list.map(w => `<button data-w="${w.id}" style="--wc:#${w.col.toString(16).padStart(6, '0')}"><img src="${B}ui/${w.id}.webp" alt=""><span>${w.name}</span></button>`).join('')}</div>
      <div class="wprev"><canvas width="260" height="200"></canvas><div class="wi"><small class="rl"></small><h4></h4><p class="ds"></p><div class="stat"></div><div class="mv"></div></div></div><div class="wfoot"><button class="btn" data-a="no">やめる</button><button class="btn gold" data-a="ok">この武器で挑む</button></div></div></div>`);
    this.add(el); const cv = el.querySelector('canvas') as HTMLCanvasElement, g = cv.getContext('2d')!; g.imageSmoothingEnabled = false; let token = 0;
    const SH = (s: any) => s.kind === 'arc' ? '扇の斬撃' : s.kind === 'line' ? '突き' : s.kind === 'ring' ? '周りを一回転' : s.kind === 'aoe' ? '前方を爆発' : '飛び道具';
    const pick = async (id: string) => { sel = id; el.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.w === id)); const w = WEAPONS.find(x => x.id === id)!; Sfx.play('ui');
      (el.querySelector('.rl') as HTMLElement).textContent = w.role; (el.querySelector('h4') as HTMLElement).textContent = w.name; (el.querySelector('.ds') as HTMLElement).textContent = w.desc;
      const pw = Math.round((w.steps.reduce((a, s) => a + s.dmg, 0) / 3) * 10) / 10, reach = Math.max(...w.steps.map((s: any) => s.shape.r || s.shape.len || (s.shape.kind === 'proj' ? 9 : 2)));
      const bar = (n: number, mx: number) => '<i>' + '■'.repeat(Math.max(1, Math.round(n / mx * 5))) + '</i>' + '□'.repeat(5 - Math.max(1, Math.round(n / mx * 5)));
      (el.querySelector('.stat') as HTMLElement).innerHTML = `<span>威力 ${bar(pw, 1.7)}</span><span>速さ ${bar(w.spd, 1.25)}</span><span>間合い ${bar(Math.min(reach, 9), 9)}</span>`;
      (el.querySelector('.mv') as HTMLElement).innerHTML = w.steps.map((s, i) => `<span>${i + 1}段目 ${SH(s.shape)}</span>`).join('') + `<span class="c">溜め ${SH(w.charge.shape)}</span>`;
      const my = ++token; await ensure(id); if (my !== token) return; const S: any = Assets.sheets.hero; const L = S.layout; const seq: number[] = [...(L[id + '|idle_s'] || []), ...[0, 1, 2, 3].flatMap(k => L[id + '|' + id + '_' + k + '_s'] || [])]; let i = 0;
      const draw = () => { if (my !== token || !cv.isConnected) return; const r = S.rects[seq[i % seq.length]]; const img = S.pages[r[0]].image; g.clearRect(0, 0, cv.width, cv.height); const sc = 1.25; g.drawImage(img, r[1], r[2], r[3], r[4], cv.width / 2 - r[5] * sc, cv.height - 18 - r[6] * sc, r[3] * sc, r[4] * sc); i++; setTimeout(draw, i % seq.length < 4 ? 220 : 95); }; draw(); };
    el.querySelectorAll('[data-w]').forEach(b => (b as HTMLElement).onclick = () => pick((b as HTMLElement).dataset.w!)); pick(sel);
    const done = (v: string | null) => { token++; el.remove(); this.modal = false; res(v); };
    (el.querySelector('[data-a=ok]') as HTMLElement).onclick = () => { Sfx.play('ok'); done(sel); }; (el.querySelector('[data-a=no]') as HTMLElement).onclick = () => { Sfx.play('ui'); done(null); }; }); }

  // ---- スマホの操作 ----
  touch() { const el = h(`<div class="touch"><div class="stickZone"></div><div class="stick"><i></i></div><div class="btns"><div class="tb atk"><svg viewBox="0 0 32 32"><path d="M24 4l4 0 0 4-13 13-4-4z" fill="#fff"/><path d="M9 17l6 6-2 2-2-1-3 3-2-2 3-3-1-2z" fill="#f2c66a"/></svg><b>攻撃</b></div><div class="tb dodge"><svg viewBox="0 0 32 32"><path d="M6 8l9 8-9 8M15 8l9 8-9 8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg><b>回避</b></div><div class="tb act"><svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M19 19l7 7" stroke="#f2c66a" stroke-width="4" stroke-linecap="round"/></svg><b>調べる</b></div></div><div class="topbtns"><div class="tb treeB"><svg viewBox="0 0 32 32"><path d="M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#f2c66a"/></svg></div><div class="tb menu"><svg viewBox="0 0 32 32"><path d="M7 9h18M7 16h18M7 23h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>`); this.add(el);
    const zone = el.querySelector('.stickZone') as HTMLElement, st = el.querySelector('.stick') as HTMLElement, knob = st.querySelector('i') as HTMLElement; let id = -1, cx = 0, cy = 0;
    zone.addEventListener('pointerdown', e => { id = e.pointerId; cx = e.clientX; cy = e.clientY; if (Save.d.settings.stickFixed) { cx = Save.d.settings.leftHand ? innerWidth - 110 : 110; cy = innerHeight - 110; } st.style.display = 'block'; st.style.left = cx + 'px'; st.style.top = cy + 'px'; zone.setPointerCapture(id); });
    zone.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - cx, dy = e.clientY - cy; const l = Math.hypot(dx, dy), m = 52; if (l > m) { dx *= m / l; dy *= m / l; } knob.style.transform = `translate(${dx}px,${dy}px)`; Input.stick.x = dx / m; Input.stick.y = dy / m; });
    const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; st.style.display = 'none'; knob.style.transform = ''; Input.stick.x = Input.stick.y = 0; }; zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
    const bind = (sel: string, name: string) => { const b = el.querySelector(sel) as HTMLElement; b.addEventListener('pointerdown', e => { e.preventDefault(); Sfx.unlock(); b.classList.add('on'); Input.press(name); }); const r = () => { b.classList.remove('on'); Input.release(name); }; b.addEventListener('pointerup', r); b.addEventListener('pointercancel', r); b.addEventListener('pointerleave', r); };
    bind('.atk', 'attack'); bind('.dodge', 'dodge'); bind('.act', 'act'); bind('.menu', 'menu'); bind(".treeB", "treeBtn");
  }
}

// 図鑑用: 敵の待機の姿を(色違いも含めて)キャンバスに描く
const foeCache = new Map<string, HTMLCanvasElement[]>();
async function drawFoe(cv: HTMLCanvasElement, e: any, anim: boolean) {
  const key = e.id; let frames = foeCache.get(key);
  if (!frames) { if (e.sheet?.startsWith('@')) { const im = new Image(); im.src = import.meta.env.BASE_URL + 'ui/face_hero.webp'; await im.decode().catch(() => { }); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d')!.drawImage(im, 0, 0); frames = [c]; }
    else { await Assets.sheet(e.sheet); const S: any = Assets.sheets[e.sheet]; if (!S) return; const d = S.d, cw = S.cw * d, ch = S.ch * d; frames = (S.anims.idle || [[0, 1]]).map(([f]: [number, number]) => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d')!; g.drawImage(S.img, (f % S.cols) * cw, Math.floor(f / S.cols) * ch, cw, ch, 0, 0, cw, ch);
      if (e.hue || e.sat !== 1 || e.bri !== 1) { const id = g.getImageData(0, 0, cw, ch), p = id.data; for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; let [hh, ss, vv] = rgb2hsv(p[i], p[i + 1], p[i + 2]); if (e.hueMode === 'abs') { const k = Math.min(1, Math.max(0, (ss - .05) / .2)); hh = hh + ((e.hue / 360) - hh) * k; ss = Math.min(1, (ss + (Math.max(ss, .35) - ss) * k) * (e.sat ?? 1)); } else { hh = (hh + e.hue / 360) % 1; ss = Math.min(1, ss * (e.sat ?? 1)); } vv *= e.bri ?? 1; const [r, gg, b] = hsv2rgb(hh, ss, vv); p[i] = r; p[i + 1] = gg; p[i + 2] = b; } g.putImageData(id, 0, 0); }
      return c; }); }
    foeCache.set(key, frames!); }
  const g = cv.getContext('2d')!; g.imageSmoothingEnabled = false; let i = 0; const drawI = () => { if (!cv.isConnected && i > 0) return; const f = frames![i % frames!.length]; g.clearRect(0, 0, cv.width, cv.height); const sc = Math.min(cv.width / f.width, cv.height / f.height) * .95; g.drawImage(f, (cv.width - f.width * sc) / 2, (cv.height - f.height * sc) / 2, f.width * sc, f.height * sc); i++; if (anim) setTimeout(drawI, 240); }; drawI(); }
function rgb2hsv(r: number, g: number, b: number): [number, number, number] { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; if (h < 0) h += 1; } return [h, mx ? d / mx : 0, mx]; }
function hsv2rgb(h: number, s: number, v: number): [number, number, number] { const f = (n: number) => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5) * 255, f(3) * 255, f(1) * 255]; }
