// 設定: 音・画面・操作(キー配置/スマホのボタン)・その他。変えたらすぐ反映して保存する。
import { Save } from '../game/save';
import { Sfx } from '../engine/audio';
import { Platform } from '../platform';

export function applySettings() { const s = Save.d.settings; const G: any = (window as any).GAME;
  document.documentElement.style.setProperty('--bs', String(s.btnScale)); document.documentElement.style.setProperty('--ba', String(s.btnAlpha));
  document.body.classList.toggle('lefthand', !!s.leftHand); document.body.classList.toggle('nodmg', !s.dmgNum);
  if (G?.R) { const R = G.R; R.auto = s.quality === 'auto'; R.r.toneMappingExposure = s.bright; if (R.hd) R.hd.uniforms.uBlur.value = s.blur ? (Platform.mobile ? 1.6 : 2.4) : 0; const pr = s.quality === 'low' ? .6 : s.quality === 'high' ? Math.min(2, devicePixelRatio) : Math.min(Platform.mobile ? 1.5 : 2, devicePixelRatio); if (!R.low) { R.r.setPixelRatio(pr); R.resize(); } } (G?.ui?.touchC as any)?.place?.(); Sfx.vol(); }
