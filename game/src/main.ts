import '@fontsource/dotgothic16/400.css';
import './styles/neo.css';
import './styles/neo2.css';
import './styles/neo3.css';
import './engine/share';
import { Platform } from './platform';
import { Game } from './game/game';
Platform.init();
const game = new Game();
import('./updater').then(({ Updater }) => { Updater.start(() => game.mode); (window as any).UPD = Updater; setInterval(() => Updater.tick(), 1000); });
(window as any).GAME = game;
import('./engine/solid').then(m => (window as any).SOLID_ = m); import('./engine/big').then(m => (window as any).BIG_ = m); import('./engine/area').then(m => (window as any).AREA_ = m); import('./engine/assets').then(m => (window as any).ASSETS = m.Assets); import('./game/save').then(m => (window as any).SAVE = m.Save); import('./game/build').then(m => (window as any).BUILD = m.Build);
game.boot();
if (import.meta.env.MODE === 'test') { import('./ui/results').then(m => (window as any).RESULTS = m); import('./engine/input').then(m => (window as any).INP = m.Input); import('./ui/kit').then(m => (window as any).KIT_ = m); import('./ui/pick').then(m => (window as any).PICK_ = m); import('./ui/gacha').then(m => (window as any).GACHA_ = m); import('./game/startree').then(m => (window as any).TREE_ = m.TREE); document.title = '【テスト版】ひまつぶしの塔2'; const wait = setInterval(() => { if ((game as any).W && (game as any).ui && Object.keys((window as any).ASSETS?.roster?.enemies || {}).length) { clearInterval(wait); import('./ui/testpanel').then(m => m.testPanel(game)); } }, 500); }
import('./engine/audio').then(m => { (window as any).SNDSTAT = m.SeStat; (window as any).SFX = m.Sfx; (window as any).BGM = m.Bgm; });
