// 設定: 音・画面・操作(キー配置/スマホのボタン)・その他。変えたらすぐ反映して保存する。
import { Save } from '../game/save';
import { Input, KEYDEF } from '../engine/input';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
export function applySettings() { const s = Save.d.settings; const G: any = (window as any).GAME;
  document.documentElement.style.setProperty('--bs', String(s.btnScale)); document.documentElement.style.setProperty('--ba', String(s.btnAlpha));
  document.body.classList.toggle('lefthand', !!s.leftHand); document.body.classList.toggle('nodmg', !s.dmgNum);
  if (G?.R) { const R = G.R; R.auto = s.quality === 'auto'; R.r.toneMappingExposure = s.bright; if (R.hd) R.hd.uniforms.uBlur.value = s.blur ? (Platform.mobile ? 1.6 : 2.4) : 0; const pr = s.quality === 'low' ? .6 : s.quality === 'high' ? Math.min(2, devicePixelRatio) : Math.min(Platform.mobile ? 1.5 : 2, devicePixelRatio); if (!R.low) { R.r.setPixelRatio(pr); R.resize(); } } Sfx.vol(); }
const KEYNAME: Record<string, string> = { up: '上へ移動', down: '下へ移動', left: '左へ移動', right: '右へ移動', attack: '攻撃(長押しで溜め)', dodge: '回避', act: '調べる', tree: '星脈の回路(共通の強化ツリー)', menu: 'メニュー', sk1: '技1', sk2: '技2', sk3: '技3', sk4: '技4', ougi: '奥義' };
const keyLabel = (c: string) => c.replace(/^Key/, '').replace(/^Digit/, '').replace('Space', 'スペース').replace('ShiftLeft', '左Shift').replace('ShiftRight', '右Shift').replace('ControlLeft', '左Ctrl').replace('Arrow', '矢印').replace('Enter', 'Enter');
export function openSettings(root: HTMLElement, opts: { pausedTitle: boolean; extraTop?: string; onClose: () => void; bind?: (el: HTMLElement) => void }) {
  const s = Save.d.settings; let tab = 'sound';
  const el = h(`<div class="pause setx"><div class="panel fade-in"><h3>${opts.pausedTitle ? '一時停止' : '設定'}<small>${Platform.mobile ? '' : 'P / Esc で閉じる'}</small></h3>${opts.extraTop || ''}
    <div class="stabs"><button data-t="sound">音</button><button data-t="view">画面</button><button data-t="ctrl">操作</button><button data-t="other">その他</button></div><div class="sbody"></div><div class="sfoot"><button class="btn gold" data-a="close">戻る</button></div></div></div>`);
  root.appendChild(el); const body = el.querySelector('.sbody') as HTMLElement;
  const rng = (k: string, label: string, min: number, max: number, step: number, fmt = (v: number) => String(Math.round(v * 100)) + '%') => `<div class="srow"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${(s as any)[k]}" data-k="${k}"><em>${fmt((s as any)[k])}</em></div>`;
  const tog = (k: string, label: string, note = '') => `<div class="srow"><span>${label}${note ? `<small>${note}</small>` : ''}</span><button class="tog ${(s as any)[k] ? 'on' : ''}" data-tg="${k}"><i></i></button></div>`;
  const sel = (k: string, label: string, opts2: [string, string][]) => `<div class="srow"><span>${label}</span><div class="seg">${opts2.map(([v, l]) => `<button data-sk="${k}" data-v="${v}" class="${(s as any)[k] === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>`;
  const render = () => { el.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.t === tab));
    if (tab === 'sound') body.innerHTML = rng('bgm', '音楽', 0, 1, .05) + rng('se', '効果音', 0, 1, .05);
    if (tab === 'view') body.innerHTML = sel('quality', '画質', [['low', '軽い'], ['auto', 'おまかせ'], ['high', 'きれい']]) + rng('bright', '明るさ', .6, 1.5, .05) + tog('blur', '上下のぼかし', 'ミニチュアのような見え方') + tog('shake', '画面の揺れ') + tog('dmgNum', 'ダメージの数字');
    if (tab === 'ctrl') body.innerHTML = Platform.mobile ? rng('btnScale', 'ボタンの大きさ', .7, 1.4, .05) + rng('btnAlpha', 'ボタンの濃さ', .3, 1, .05) + tog('leftHand', '左利き配置', 'ボタンを左、移動を右にする') + tog('stickFixed', '移動スティックを固定', '触れた場所ではなく左下に出す') + tog('vibrate', '振動')
      : `<div class="keys">${Object.keys(KEYDEF).map(k => `<div class="srow"><span>${KEYNAME[k]}</span><button class="kb" data-key="${k}">${keyLabel(Input.K[k])}</button></div>`).join('')}</div><div class="srow"><span></span><button class="btn" data-a="kreset">キー配置を元に戻す</button></div><p class="snote">マウスの左クリックでも攻撃できます。Escはいつでもメニューを開きます。</p>`;
    if (tab === 'other') body.innerHTML = rng('textSpeed', '会話の文字の速さ', .5, 2.5, .1, v => v.toFixed(1) + '倍') + `<div class="srow"><span>はじまりの映像</span><button class="btn" data-a="intro">もう一度見る</button></div>`;
    body.querySelectorAll('input[type=range]').forEach(i => (i as HTMLInputElement).oninput = () => { const k = (i as HTMLInputElement).dataset.k!; (s as any)[k] = +(i as HTMLInputElement).value; const em = i.nextElementSibling as HTMLElement; em.textContent = k === 'textSpeed' ? (+((i as HTMLInputElement).value)).toFixed(1) + '倍' : Math.round(+(i as HTMLInputElement).value * 100) + '%'; Save.write(); applySettings(); });
    body.querySelectorAll('[data-tg]').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.tg!; (s as any)[k] = !(s as any)[k]; b.classList.toggle('on'); Sfx.play('ui'); Save.write(); applySettings(); });
    body.querySelectorAll('[data-sk]').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.sk!; (s as any)[k] = (b as HTMLElement).dataset.v; body.querySelectorAll(`[data-sk=${k}]`).forEach(x => x.classList.remove('on')); b.classList.add('on'); Sfx.play('ui'); Save.write(); applySettings(); });
    body.querySelectorAll('[data-key]').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.key!; b.textContent = 'キーを押す…'; b.classList.add('wait'); const on = (e: KeyboardEvent) => { e.preventDefault(); e.stopPropagation(); removeEventListener('keydown', on, true); if (e.code !== 'Escape') { for (const o in Input.K) if (Input.K[o] === e.code && o !== k) { Input.K[o] = Input.K[k]; } Input.K[k] = e.code; s.keys = { ...Input.K }; Save.write(); } render(); Sfx.play('ok'); }; addEventListener('keydown', on, true); });
    const kr = body.querySelector('[data-a=kreset]') as HTMLElement; if (kr) kr.onclick = () => { Object.assign(Input.K, KEYDEF); s.keys = {}; Save.write(); render(); };
    const ir = body.querySelector('[data-a=intro]') as HTMLElement; if (ir) ir.onclick = () => { close(); (window as any).GAME?.playIntro?.(); }; };
  el.querySelectorAll('[data-t]').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.t!; Sfx.play('ui'); render(); }); render();
  const close = () => { el.remove(); removeEventListener('keydown', esc); opts.onClose(); };
  const esc = (e: KeyboardEvent) => { if ((e.code === 'Escape' || e.code === Input.K.menu) && !el.querySelector('.wait')) { e.preventDefault(); Sfx.play('ui'); close(); } }; setTimeout(() => addEventListener('keydown', esc), 50);
  (el.querySelector('[data-a=close]') as HTMLElement).onclick = () => { Sfx.play('ui'); close(); };
  opts.bind?.(el); return el; }
