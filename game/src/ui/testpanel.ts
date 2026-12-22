// テスト版だけに出る確認用パネル(本番には入らない)
import { Save } from '../game/save';
import { WT } from '../game/wtree';
import { ACHS } from '../game/ach';
import { Assets } from '../engine/assets';
import { NEW_WEAPONS } from '../game/data';

export function testPanel(G: any) {
  const T = (G.W.test ||= { god: false, atk: 1, slow: 1 }); let list: string[] = []; let idx = 0;
  const el = document.createElement('div'); el.className = 'tpanel'; el.innerHTML = `<button class="tpt">テスト</button><div class="tpb">
  <div class="tr"><b>移動</b><input class="fl" type="number" value="1" min="1" max="101"><button data-a="go">層へ</button><button data-a="p1">+1</button><button data-a="p10">+10</button><button data-a="boss">主の間</button><button data-a="roof">屋上</button><button data-a="base">地下</button><button data-a="endl">エンドレス</button><button data-a="lobby">ロビー</button></div>
  <div class="tr"><b>戦闘</b><button data-t="god">無敵</button><button data-t="atk">攻撃×10</button><button data-t="slow">スロー</button><button data-t="frz">敵停止</button><button data-a="kill">全滅</button><button data-a="heal">回復</button><button data-a="gauge">奥義満タン</button><button data-a="cd">技の待ち0</button><button data-a="gim">主の必殺</button></div>
  <div class="tr"><b>解放</b><button data-a="sp">共通P+9999</button><button data-a="wm">武器P+999</button><button data-a="learn">技の書を全部</button><button data-a="weap">全武器</button><button data-a="ach">全実績・服装</button><button data-a="intro">導入映像</button><button data-a="reset">データ消去</button></div>
  <div class="tr"><b>召喚</b><input class="q" placeholder="敵の名前で絞り込み"><select class="es"></select><button data-a="s1">1体</button><button data-a="s3">3体</button><button data-a="prev">前</button><button data-a="next">次</button></div>
  <div class="tr info"></div></div>`;
  document.body.appendChild(el); el.addEventListener('keydown', e => e.stopPropagation()); el.addEventListener('pointerdown', e => e.stopPropagation());
  const $ = (s: string) => el.querySelector(s) as any; const info = (t: string) => { $('.info').textContent = t; };
  ($('.tpt') as HTMLElement).onclick = () => el.classList.toggle('open');
  const R = Assets.roster; const fill = () => { const q = ($('.q') as HTMLInputElement).value.trim(); list = Object.keys(R.enemies).filter(k => !q || R.enemies[k].name.includes(q) || k.includes(q)); ($('.es') as HTMLSelectElement).innerHTML = list.slice(0, 400).map(k => `<option value="${k}">${R.enemies[k].name}(${R.enemies[k].boss ? '主・' : ''}${R.enemies[k].floor}層)</option>`).join(''); idx = 0; };
  ($('.q') as HTMLInputElement).oninput = fill; fill();
  const go = async (kind: string, fl: number, boss = false) => { G.ui.modal = false; document.querySelectorAll('.petsel,.wsel,.dialog').forEach(e => e.remove()); G.ui.dlgOpen = false; if (!G.ui.hud) G.ui.makeHud(); if (G.mode !== 'tower') { G.mode = 'tower'; const p = G.pet || null; if (!p) G.setPet?.(null); } G.run = { kind, floor: fl, room: 0, rooms: 3 }; if (boss) G.run.room = 2; G.floor = fl; await G.buildTowerRoom(); G.floorBanner?.(); info(`${kind} ${fl}層 部屋${G.run.room + 1}`); };
  const summon = (n: number) => { const id = ($('.es') as HTMLSelectElement).value || list[idx]; if (!id) return; G.cleared = true; G.waveLeft = 99; for (let i = 0; i < n; i++) G.testSpawn(id, (i - (n - 1) / 2) * 2.4); info('召喚: ' + R.enemies[id].name); };
  el.querySelectorAll('[data-a]').forEach(b => (b as HTMLElement).onclick = async () => { const a = (b as HTMLElement).dataset.a!; const H = G.W.hero, w = H.w.id; const fl = Math.max(1, Math.min(101, +($('.fl') as HTMLInputElement).value || 1));
    if (a === 'go') go('tower', fl); if (a === 'p1') { ($('.fl') as HTMLInputElement).value = String(Math.min(101, (G.run?.floor || 0) + 1)); go('tower', Math.min(101, (G.run?.floor || 0) + 1)); } if (a === 'p10') { const f = Math.min(101, (G.run?.floor || 0) + 10); ($('.fl') as HTMLInputElement).value = String(f); go('tower', f); }
    if (a === 'boss') go(G.run?.kind || 'tower', G.run?.floor || fl, true); if (a === 'roof') go('tower', 101, true); if (a === 'base') go('basement', fl); if (a === 'endl') go('endless', fl); if (a === 'lobby') G.enterLobby();
    if (a === 'kill') G.W.enemies.slice().forEach((e: any) => e.state !== 'dying' && e.d.id !== 'dummy' && e.hit(9e7, false, 0, 0)); if (a === 'heal') { H.hp = H.maxHp; H.sts = {}; } if (a === 'gauge') G.W.skills.gauge = 100; if (a === 'cd') G.W.skills.cds = [0, 0, 0, 0];
    if (a === 'gim') { const b2 = G.W.enemies.find((e: any) => e.gim); if (b2) { b2.gim.cd = 0; b2.gim.done = 0; b2.phase = Math.max(1, b2.phase); b2.gim.start(); info('必殺フェーズ開始'); } else info('必殺を持つ主がいない(水・溶岩の層の主)'); }
    if (a === 'sp') Save.d.sp += 9999; if (a === 'wm') { WT.pts(w); Save.d.wm[w] += 999; } if (a === 'learn') { WT.pts(w); Save.d.wm[w] += 9999; for (let k = 0; k < 4; k++) for (const n of WT.tree(w).nodes) if (n.k !== 'key' || n.b === 0) WT.unlock(w, n.id); H.refresh(); info('技の書を習得'); }
    if (a === 'weap') { for (const n of NEW_WEAPONS) if (!Save.d.weapons.includes(n.id)) Save.d.weapons.push(n.id); info('全武器'); }
    if (a === 'ach') { Save.d.ach ||= {}; for (const x of ACHS) Save.d.ach[x.id] = Date.now(); info('全実績'); }
    if (a === 'intro') G.playIntro(); if (a === 'reset') { if (confirm('テスト版のデータを消しますか?')) { Save.reset(); location.reload(); } }
    if (a === 's1') summon(1); if (a === 's3') summon(3); if (a === 'prev' || a === 'next') { idx = (idx + (a === 'next' ? 1 : -1) + list.length) % list.length; ($('.es') as HTMLSelectElement).value = list[idx]; summon(1); }
    Save.write(); });
  el.querySelectorAll('[data-t]').forEach(b => (b as HTMLElement).onclick = () => { const k = (b as HTMLElement).dataset.t!; if (k === 'god') T.god = !T.god; if (k === 'atk') T.atk = T.atk > 1 ? 1 : 10; if (k === 'slow') T.slow = T.slow < 1 ? 1 : .3; if (k === 'frz') G.W.freezeT = G.W.freezeT > 0 ? 0 : 1e9; b.classList.toggle('on'); });
}
