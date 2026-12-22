declare const __BUILD__: string;
import { Assets } from '../engine/assets';
import { Input } from '../engine/input';
import { Sfx, Bgm } from '../engine/audio';
import { Platform } from '../platform';
import { Save } from '../game/save';
import { WEAPONS, PetDef, PETS } from '../game/data';

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
export class UI {
  root = document.getElementById('ui')!; hud!: HTMLElement; promptEl: HTMLElement | null = null; dlgOpen = false; modal = false;
  add(el: HTMLElement) { this.root.appendChild(el); return el; }
  toast(msg: string) { const el = h(`<div class="toast">${msg}</div>`); document.body.appendChild(el); setTimeout(() => el.remove(), 2500); }
  banner(n: string, s: string) { const el = h(`<div class="banner"><div class="n">${n}</div><div class="s">${s}</div><div class="ln"></div></div>`); document.body.appendChild(el); el.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none', offset: .15 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2600, easing: 'ease-out' }).onfinish = () => el.remove(); }
  // 円が閉じて開く画面遷移
  wipe(mid: () => void | Promise<void>) { return new Promise<void>(res => { const el = h(`<div class="wipe"></div>`); document.body.appendChild(el); el.animate([{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], { duration: 380, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = async () => { await mid(); await new Promise(r => setTimeout(r, 120)); el.style.clipPath = ''; el.animate([{ clipPath: 'circle(75% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).onfinish = () => { el.remove(); res(); }; }; }); }
  prompt(text: string | null, x = 0, y = 0) { if (!text) { this.promptEl?.remove(); this.promptEl = null; return; } if (!this.promptEl) { this.promptEl = h(`<div class="prompt"></div>`); document.body.appendChild(this.promptEl); } const k = (Platform.mobile ? '' : '<span class="kbd">E</span>') + '<i class="pk"><svg viewBox="0 0 20 20"><path d="M8 3h4l-.6 9h-2.8z" fill="#2a1204"/><circle cx="10" cy="15.6" r="2.1" fill="#2a1204"/></svg></i>'; this.promptEl.innerHTML = k + '<b>' + text + '</b>'; this.promptEl.style.left = x + 'px'; this.promptEl.style.top = y + 'px'; }
  dialog(who: string, lines: string[], choices?: string[]) {
    return new Promise<number>(res => { this.dlgOpen = true; const por = /ミルラ/.test(who) ? 'guide' : ''; const el = h(`<div class="dialog panel fade-in${por ? ' has-por' : ''}">${por ? `<div class="por"><img src="${import.meta.env.BASE_URL}ui/${por}.webp" alt=""></div>` : ''}<div class="who"><span>${who}</span></div><div class="txt"></div><div class="choices"></div><div class="nx">${Platform.mobile ? 'タップで進む' : 'E / クリックで進む'}</div></div>`); this.add(el);
      const tx = el.querySelector('.txt') as HTMLElement, ch = el.querySelector('.choices') as HTMLElement; let i = 0, typing = 0 as any, full = '';
      const show = () => { full = lines[i]; let k = 0; tx.textContent = ''; clearInterval(typing); typing = setInterval(() => { tx.textContent = full.slice(0, ++k); if (k % 2 === 0) Sfx.play('ui'); if (k >= full.length) { clearInterval(typing); typing = 0; if (i === lines.length - 1 && choices) showChoices(); } }, 28); };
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
    this.modal = true; const s = Save.d.settings;
    const el = h(`<div class="pause"><div class="panel fade-in"><h3>${extra ? '一時停止' : '設定'}</h3>
      ${extra?.weapons ? `<div style="font-size:12px;color:var(--dim);letter-spacing:.2em">武器を選ぶ</div><div class="weplist">${WEAPONS.filter(w => !extra.owned || extra.owned.includes(w.id)).map(w => `<button data-w="${w.id}" class="${Save.d.weapon === w.id ? 'on' : ''}"><img src="${import.meta.env.BASE_URL}ui/${w.id}.webp" alt="" onerror="this.remove()">${w.name}<small>${w.role}</small></button>`).join('')}</div>` : ''}
      <div class="row">BGM <input type="range" min="0" max="1" step=".05" value="${s.bgm}" data-k="bgm"></div><div class="row">効果音 <input type="range" min="0" max="1" step=".05" value="${s.se}" data-k="se"></div>
      <div class="row">画面の揺れ <input type="checkbox" ${s.shake ? 'checked' : ''} data-k="shake"></div>
      ${extra?.onPets ? '<div class="row2"><button class="btn" data-a="pets">お供の一覧</button><button class="btn" data-a="dex">敵の図鑑</button></div>' : ''}<button class="btn gold" data-a="close">戻る</button>${extra?.onTitle ? '<button class="btn" data-a="title">タイトルへ</button>' : ''}</div></div>`);
    this.add(el);
    el.querySelectorAll('input').forEach(i => i.oninput = () => { const k = i.dataset.k as 'bgm' | 'se' | 'shake'; (s as any)[k] = i.type === 'checkbox' ? i.checked : +i.value; Save.write(); Sfx.vol(); });
    el.querySelectorAll('[data-w]').forEach(b => (b as HTMLElement).onclick = () => { el.querySelectorAll('[data-w]').forEach(x => x.classList.remove('on')); b.classList.add('on'); Sfx.play('ok'); extra?.onWeapon?.((b as HTMLElement).dataset.w!); });
    (el.querySelector('[data-a=close]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); this.modal = false; };
    const t = el.querySelector('[data-a=title]') as HTMLElement; if (t) t.onclick = () => { el.remove(); this.modal = false; extra!.onTitle!(); };
    const pb = el.querySelector('[data-a=pets]') as HTMLElement; if (pb) pb.onclick = () => extra!.onPets!(); const db = el.querySelector('[data-a=dex]') as HTMLElement; if (db) db.onclick = () => extra!.onDex!();
  }
  // お供の一覧(12匹すべてを最初から見られる。会ったことのある子には印)
  petList(met: string[]) { const B = import.meta.env.BASE_URL; const el = h(`<div class="sheetv"><div class="panel fade-in"><h3>お供の一覧 <small>${met.length} / ${PETS.length} 匹と冒険した</small></h3><div class="pgrid">${PETS.map(p => `<div class="pc ${met.includes(p.id) ? 'met' : ''}" style="--pc:${p.col}"><div class="pa"><img src="${B}pets/${p.id}.webp" alt=""></div><b>${p.name}</b><span class="rl">${p.role}</span><p>${p.desc}</p><div class="br">${p.branches.map(b => `<i>${b}</i>`).join('')}</div>${met.includes(p.id) ? '<em>共に登った</em>' : ''}</div>`).join('')}</div><button class="btn gold" data-a="x">閉じる</button></div></div>`);
    document.body.appendChild(el); (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); }; }
  // 敵の図鑑(テーマごとに、名前と説明・技の数)
  dex(R: any) { const el = h(`<div class="sheetv"><div class="panel fade-in"><h3>敵の図鑑 <small>全${Object.keys(R.enemies).length}体</small></h3><div class="dtabs">${R.biomes.map((b: any, i: number) => `<button class="btn ${i ? '' : 'sel'}" data-b="${b.id}">${b.name.replace(/^第100層 /, '')}</button>`).join('')}<button class="btn" data-b="deep">地下の影</button></div><div class="dlist"></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);
    document.body.appendChild(el); const L = el.querySelector('.dlist') as HTMLElement; const show = (bid: string) => { const list = Object.values(R.enemies).filter((e: any) => bid === 'deep' ? e.basement : (!e.basement && (e.id.startsWith(bid + '_') || (e.boss && R.floors[e.floor]?.biome === bid) || (bid === 'throne' && (e.id === 'g100' || e.id === 'roof'))))) as any[];
      L.innerHTML = list.map(e => `<div class="de ${e.boss ? 'boss' : ''}"><b>${e.name}</b><small>${e.boss ? '主' : '通常'} ・ ${e.basement ? '地下' : '第'}${Math.min(100, e.floor)}層〜 ・ 技${(e.moves || []).length}種</small><p>${e.desc || ''}</p></div>`).join(''); };
    el.querySelectorAll('[data-b]').forEach(b => (b as HTMLElement).onclick = () => { el.querySelectorAll('[data-b]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); Sfx.play('ui'); show((b as HTMLElement).dataset.b!); }); show(R.biomes[0].id);
    (el.querySelector('[data-a=x]') as HTMLElement).onclick = () => { Sfx.play('ui'); el.remove(); }; }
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
  // ---- スマホの操作 ----
  touch() { const el = h(`<div class="touch"><div class="stickZone"></div><div class="stick"><i></i></div><div class="btns"><div class="tb atk"><svg viewBox="0 0 32 32"><path d="M24 4l4 0 0 4-13 13-4-4z" fill="#fff"/><path d="M9 17l6 6-2 2-2-1-3 3-2-2 3-3-1-2z" fill="#f2c66a"/></svg><b>攻撃</b></div><div class="tb dodge"><svg viewBox="0 0 32 32"><path d="M6 8l9 8-9 8M15 8l9 8-9 8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg><b>回避</b></div><div class="tb act"><svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M19 19l7 7" stroke="#f2c66a" stroke-width="4" stroke-linecap="round"/></svg><b>調べる</b></div></div><div class="topbtns"><div class="tb treeB"><svg viewBox="0 0 32 32"><path d="M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#f2c66a"/></svg></div><div class="tb menu"><svg viewBox="0 0 32 32"><path d="M7 9h18M7 16h18M7 23h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>`); this.add(el);
    const zone = el.querySelector('.stickZone') as HTMLElement, st = el.querySelector('.stick') as HTMLElement, knob = st.querySelector('i') as HTMLElement; let id = -1, cx = 0, cy = 0;
    zone.addEventListener('pointerdown', e => { id = e.pointerId; cx = e.clientX; cy = e.clientY; st.style.display = 'block'; st.style.left = cx + 'px'; st.style.top = cy + 'px'; zone.setPointerCapture(id); });
    zone.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - cx, dy = e.clientY - cy; const l = Math.hypot(dx, dy), m = 52; if (l > m) { dx *= m / l; dy *= m / l; } knob.style.transform = `translate(${dx}px,${dy}px)`; Input.stick.x = dx / m; Input.stick.y = dy / m; });
    const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; st.style.display = 'none'; knob.style.transform = ''; Input.stick.x = Input.stick.y = 0; }; zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
    const bind = (sel: string, name: string) => { const b = el.querySelector(sel) as HTMLElement; b.addEventListener('pointerdown', e => { e.preventDefault(); Sfx.unlock(); b.classList.add('on'); Input.press(name); }); const r = () => { b.classList.remove('on'); Input.release(name); }; b.addEventListener('pointerup', r); b.addEventListener('pointercancel', r); b.addEventListener('pointerleave', r); };
    bind('.atk', 'attack'); bind('.dodge', 'dodge'); bind('.act', 'act'); bind('.menu', 'menu'); bind(".treeB", "treeBtn");
  }
}
