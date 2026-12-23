import '@fontsource/dotgothic16/400.css';
import './styles/base.css';
import './styles/ui.css';
import './styles/hud.css';
import './styles/tree.css';
import './styles/pc.css';
import './styles/mobile.css';
import './styles/frames_data.css';
import './styles/frames.css';
import './engine/share';
import { Platform } from './platform';
import { Game } from './game/game';
Platform.init();
const game = new Game();
import('./updater').then(({ Updater }) => { Updater.start(() => game.mode); (window as any).UPD = Updater; setInterval(() => Updater.tick(), 1000); });
(window as any).GAME = game;
import('./engine/assets').then(m => (window as any).ASSETS = m.Assets); import('./game/save').then(m => (window as any).SAVE = m.Save); import('./game/build').then(m => (window as any).BUILD = m.Build);
game.boot();
if (import.meta.env.MODE === 'test') { import('./ui/results').then(m => (window as any).RESULTS = m); document.title = '【テスト版】ひまつぶしの塔2'; const wait = setInterval(() => { if ((game as any).W && (game as any).ui && Object.keys((window as any).ASSETS?.roster?.enemies || {}).length) { clearInterval(wait); import('./ui/testpanel').then(m => m.testPanel(game)); } }, 500); }
