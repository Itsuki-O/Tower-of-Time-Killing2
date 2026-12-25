// 音楽室: 塔で出会った曲を、いつでも聴き返せる
import { screen, type Scr } from './kit';
import { Bgm, Sfx } from '../engine/audio';
import { Save } from '../game/save';
import { SONGS, SONG_TABS, Songs } from '../game/songs';
const mm = (s: number) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
export function musicScreen(onClose?: () => void) {
  Songs.sync(); const back = Bgm.cur; let cur = '', chain = false, tm = 0; Bgm.room = true; const got = SONGS.filter(s => Songs.open(s[0]));
  let s = null as unknown as Scr; const $ = (q: string) => s.el.querySelector(q) as HTMLElement;
  const name = (id: string) => SONGS.find(q => q[0] === id)?.[2] || '';
  const mark = () => { if (!s) return; s.body.querySelectorAll('.mso').forEach(b => { const id = (b as HTMLElement).dataset.m!; b.classList.toggle('on', id === cur); const l = Bgm.len(id); if (Songs.open(id) && l) (b.querySelector('time') as HTMLElement).textContent = mm(id === 'pv' ? 74 : l); }); ($('[data-stop]') as HTMLButtonElement).disabled = !cur; };
  const play = (id: string) => { cur = id; Bgm.play(id); mark(); }; const stop = () => { cur = ''; Bgm.stop(); Sfx.play('cancel'); mark(); };
  const next = () => { const i = got.findIndex(q => q[0] === cur); const n = got[(i + 1) % got.length]; if (s.tab !== String(n[1])) s.setTab(String(n[1])); play(n[0]); s.body.querySelector('.mso.on')?.scrollIntoView({ block: 'nearest' }); };
  s = screen({ title: '音楽室', sub: `${got.length} / ${SONGS.length} 曲`, cls: 'musm', tabs: SONG_TABS.map((n, i) => [String(i), n] as [string, string]), onClose: () => { clearInterval(tm); Bgm.room = false; Bgm.play(back || (document.querySelector('.title') ? 'title' : 'lobby')); onClose?.(); },
    onTab: (t, sc) => { sc.body.innerHTML = `<div class="mls">${SONGS.filter(q => q[1] === +t).map(([id, , n, w, how]) => { const o = Songs.open(id); return `<button class="mso" data-m="${id}" ${o ? '' : 'disabled'}><em></em><span><b>${o ? n : '？？？'}</b><small>${o ? w : how + 'と聴ける'}</small></span><time></time></button>`; }).join('')}</div><div class="mpl"><b></b><i><u></u></i><time></time><button class="btn sm" data-stop>止める</button><button class="btn sm" data-ch aria-pressed="${chain}">順に流す</button></div>`;
      sc.body.querySelectorAll('[data-m]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.m!; if (id === cur) stop(); else play(id); }); (sc.body.querySelector('[data-stop]') as HTMLElement).onclick = () => stop(); (sc.body.querySelector('[data-ch]') as HTMLElement).onclick = () => { chain = !chain; $('[data-ch]').setAttribute('aria-pressed', String(chain)); Sfx.play('ui'); if (chain && !cur) next(); }; mark(); } });
  tm = window.setInterval(() => { if (!s.el.isConnected) { clearInterval(tm); Bgm.room = false; return; } const on = !!cur && Bgm.on === cur, a = Bgm.at(), l = cur === 'pv' ? 74 : a.l; $('.mpl b').textContent = !cur ? (Save.d.settings.bgm ? '曲を選ぶと流れる' : '設定で音楽の大きさが0になっている') : on ? name(cur) : '読みこみ中…'; $('.mpl u').style.width = (on && l ? Math.min(100, a.t / l * 100) : 0) + '%'; $('.mpl time').textContent = on && l ? `${mm(Math.min(l, a.t))} / ${mm(l)}` : ''; if (chain && on && (a.n >= 1 || (cur === 'pv' && a.t > 74))) next(); }, 200);
  mark(); setTimeout(mark, 600); return s;
}
