// 新しい版が公開されたら、遊んでいる途中でも画面上部に知らせて更新できるようにする
declare const __BUILD__: string;
export const BUILD = typeof __BUILD__ === 'string' ? __BUILD__ : 'dev';
type Mode = () => string;
export const Updater = {
  later: false, shown: false, latest: '', getMode: (() => 'title') as Mode, bar: null as HTMLElement | null,
  start(getMode: Mode) { this.getMode = getMode; if (BUILD === 'dev') return; const chk = () => this.check(); setTimeout(chk, 15000); setInterval(chk, 90000); document.addEventListener('visibilitychange', () => { if (!document.hidden) chk(); }); },
  async check() { try { const r = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return; const j = await r.json(); if (j.build && j.build !== BUILD) { this.latest = j.build; this.show(); } } catch { } },
  tick() { if (this.later && this.latest && ['lobby', 'title', 'train'].includes(this.getMode())) this.apply(); },
  apply() { const u = new URL(location.href); u.searchParams.set('v', this.latest); location.replace(u.toString()); },
  show() { if (this.shown) return; this.shown = true; const inRun = this.getMode() === 'tower';
    const el = document.createElement('div'); el.className = 'upbar'; el.innerHTML = `<i class="upgem"></i><div class="ut"><b>新しいバージョンが届きました</b><small>${inRun ? '今すぐ更新すると、いまの挑戦は拠点からやり直しになります' : '強化やトロフィーはそのまま引き継がれます'}</small></div><button class="btn gold up-now">今すぐ更新</button><button class="btn up-later">${inRun ? '拠点に戻ったら' : 'あとで'}</button>`;
    document.body.appendChild(el); this.bar = el; requestAnimationFrame(() => el.classList.add('on'));
    (el.querySelector('.up-now') as HTMLElement).onclick = () => { el.querySelector('.ut b')!.textContent = '読み込んでいます…'; this.apply(); };
    (el.querySelector('.up-later') as HTMLElement).onclick = () => { if (inRun) this.later = true; el.classList.remove('on'); setTimeout(() => { el.remove(); if (!inRun) { this.shown = false; setTimeout(() => this.show(), 10 * 60000); } }, 400); }; },
};
