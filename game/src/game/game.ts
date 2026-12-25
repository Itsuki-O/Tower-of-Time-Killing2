import { summitLook } from './summit';
import { Ascent } from '../ui/ascent';
import { roomClip } from '../engine/tele';
import { Gimmick } from './gimmick';
import { Build, ECO } from './build';
import { Ach } from './ach';
import { playIntro } from '../ui/pv';
import * as THREE from 'three';
import { Renderer } from '../engine/renderer';
import { FX } from '../engine/fx';
import { Assets } from '../engine/assets';
import { Input } from '../engine/input';
import { buildRoom, pillar, portal, Room, wallMat, corridor, sbox, stoneMat, heavyDoor } from '../engine/field';
import { buildLobbyScene, buildTrainScene, TowerDoor, TrainParts } from './lobby';
import { Sfx, Bgm , Amb, ambOf } from '../engine/audio';
import { Actor, spriteRoomLights } from '../engine/sprite';
import { dummySheet } from '../engine/paint';
import { UI } from '../ui/ui';
import { openPerks } from '../ui/buildui';
import { roll as rollPick, showPick } from '../ui/pick';
import { Party } from './companion';
import { roll, revealPet } from '../ui/gacha';
import { Tutorial } from './tutorial';
import { showResults, showHistory, dpsOverlay, RunInfo } from '../ui/results';
import { World, Hero, Enemy } from './world';
import { PETS, PetDef, WEAPONS, NEW_WEAPONS, ownedWeapons } from './data';
import { decorate } from './decor';
import { atmos, grade } from '../engine/atmos';
import { setFormCtx } from '../engine/forms';
import { setSolidCtx } from '../engine/solid';
import { dress, frameOf } from './scenery';
import { hallLook } from './hall';
import { makePlan, newRun, place, resolve, type Plan, type RoomPlan } from './encounter';
import { Stage } from '../ui/stage';
import { TitleScene } from '../ui/titlescene';
import { Save } from './save';
import { Platform } from '../platform';
import { applySettings } from '../ui/settings';
import { disposeTree } from '../engine/dispose';
import { fixLights, spareLight } from '../engine/lights';
import { castRoom, mergeStatic, batchSprites } from '../engine/merge';

interface Spot { x: number; z: number; r: number; label: string; act: () => void; when?: () => boolean; }
export class Game {
  R!: Renderer; fx!: FX; ui = new UI(); W!: World; mode: 'boot' | 'title' | 'lobby' | 'train' | 'tower' = 'boot'; spots: Spot[] = []; floor = 1; roomIdx = 0; roomsPer = 2; cleared = false; busy = false; treeOpen = false; paused = false; pet: PetDef | null = null; petA: Actor | null = null; petX = 0; petZ = 0; petT = 0; trial: any = null; titleT = 0; dummySh: any; trophyMeshes: THREE.Mesh[] = [];
  async boot() {
    Input.init(); Save.load(); Object.assign(Input.K, Save.d.settings.keys || {}); applySettings();
    const load = document.createElement('div'); load.className = 'title'; load.innerHTML = `<div class="press" style="animation:none">読み込み中… <span id="ldp">0</span>%</div>`; document.body.appendChild(load);
    await Build.load(import.meta.env.BASE_URL); Build.migrate(); Build.migrate2();
    await Assets.init(p => { (document.getElementById('ldp') as HTMLElement).textContent = String(Math.round(p * 100)); }); load.remove();
    this.R = new Renderer(document.getElementById('view') as HTMLCanvasElement); this.fx = new FX(this.R); setFormCtx({ scene: this.R.scene, fx: this.fx, cam: this.R.cam }); setSolidCtx({ scene: this.R.scene, fx: this.fx }); this.W = new World(this.R, this.fx, this.ui);
    const vg = document.createElement('div'); vg.className = 'vignette'; document.body.appendChild(vg);
    this.dummySh = dummySheet();
    this.party = new Party(this.W); (this.W as any).party = this.party;
    this.W.onKillCb = (e) => this.onKill(e); this.W.onHeroDeadCb = () => this.onDead();
    this.buildLobby(); this.W.hero = new Hero(this.W); this.W.hero.x = 0; this.W.hero.z = 4; this.W.hero.lock = true; this.W.hero.a.place(0, 0, 4, false);
    this.titleS = new TitleScene(this); this.titleS.open();
    this.mode = 'title'; this.ui.title(async () => { this.titleS?.close(); this.titleS = null; const first = !Save.d.seenIntro; if (first) { await playIntro(this); Save.d.seenIntro = true; Save.write(); } this.enterLobby(true); if (first || !Tutorial.sv().fin && !Tutorial.sv().done.length) setTimeout(() => this.offerTutorial(), 1600); });
    let last = performance.now(), sm = 1 / 60; const loop = (now: number) => { const raw = Math.min(.05, (now - last) / 1000); last = now; sm = Math.abs(raw - sm) < .012 ? sm * .7 + raw * .3 : raw; requestAnimationFrame(loop); /* 次のコマを先に予約する: 途中で何か失敗しても、ゲーム全体は止まらない */ try { this.frame(sm); } catch (e) { if (this.errN++ < 20) console.error('[frame]', e); Input.endFrame(); } }; requestAnimationFrame(loop);
  }
  // ---- この挑戦のSP(共通・武器) ----
  // 層ごとの予算を、部屋の敵・部屋の片付け・主で分ける。すべてここを通し、その層までの上限を超えないようにする(同じ相手で稼ぎ続けることはできない)
  gainSp(c: number, w: number): [number, number] { if (this.mode !== 'tower') return [0, 0]; const id = this.W.hero.w.id; const k = this.party.list.some(x => x.d.id === 'kogane') ? 1.08 : 1; const cf = Build.cearn() >= Build.cmax(), wf = Build.wearn(id) >= Build.wmax(id); const c0 = Build.cearn(), w0 = Build.wearn(id); Build.earn(id, this.run.floor, c * k, w * k); const dc = Build.cearn() - c0, dw = Build.wearn(id) - w0;
    if (dc > 0 || dw > 0) this.ui.spGain(dc, dw); if (!cf && Build.cearn() >= Build.cmax()) this.ui.toast('共通SPがこの挑戦の上限に届いた'); if (!wf && Build.wearn(id) >= Build.wmax(id)) this.ui.toast(`${this.W.hero.w.name}の武器SPがこの挑戦の上限に届いた`); return [dc, dw]; }
  // その層の予算のうち、割合 k ぶんを得る
  gainShare(k: number): [number, number] { const [c, w] = Build.floorSp(this.W.hero.w.id, this.run.floor); return this.gainSp(c * k, w * k); }
  foeW(d: any) { const el = d?.elite; return el === 'g' ? 9 : el ? 6 : (d?.tier || 0) >= 2 ? 3 : 1; }
  // この層に出る敵の重みの合計(早業のおまけは数えない)
  planW(): number { const P: any = this.floorPlan(this.run.floor); if (P._w) return P._w; let s = 0; for (const q of P.rooms) { for (const k of q.waves.flat()) s += this.foeW(this.edef(k)); for (const a of q.aug || []) if (a.when !== 'fast') for (const k of a.ids) s += this.foeW(this.edef(k)); } return P._w = Math.max(8, s); }
  // ---------- 訓練場のDPS測定(同じ条件で繰り返し測れる。結果は保存して前回と比べる) ----------
  async askDps() { const c = await this.ui.dialog('測定の台', ['人形を攻撃して、与えたダメージを測る。お供の攻撃も一緒に記録される。', '測り方を選んで。時間制限なしは、もう一度台を調べると終わる。'], ['30秒', '60秒', '時間制限なし', '大きな的を倒すまで', 'やめる']); if (c > 3) return;
    const mode = ['30秒', '60秒', '無制限', '撃破'][c]; let target: Enemy | null = null; if (c === 3) { await Assets.sheetsFor(['dummy']); target = new Enemy(this.W, { id: 'dummyk', name: '大きな的', sheet: 'dummy', hp: 30000, atk: 0, spd: 0, r: .7, scale: 1.2, ai: 'static', moves: [], col: 0xffe0a0, sp: 0 } as any, -2.4, -5.6); target.state = 'chase'; target.a.mat.uniforms.uEmerge.value = 1; this.W.enemies.push(target); }
    this.W.combat.start('訓練'); this.W.skills.reset(); this.dps = { on: true, mode, T: c === 0 ? 30 : c === 1 ? 60 : 0, ov: dpsOverlay(), target }; this.ui.banner('測定開始', mode); Sfx.play('ok'); }
  updDps() { const D = this.dps, C = this.W.combat; const left = D.T ? `残り ${Math.max(0, D.T - C.s.time).toFixed(1)}秒` : D.target ? `的の体力 ${Math.max(0, Math.round(D.target.hp))}` : `経過 ${C.s.time.toFixed(1)}秒`; D.ov.upd(C.s, C.dpsNow(), left);
    if ((D.T && C.s.time >= D.T) || (D.target && (D.target.hp <= 0 || D.target.state === 'dying'))) this.stopDps(); }
  async stopDps() { const D = this.dps; if (!D?.on) return; D.on = false; D.ov.close(); const C = this.W.combat; C.running = false; if (D.target && D.target.state !== 'dying') D.target.die();
    const L = ((Save.d as any).dpsLog ||= []); const prev = L.find((x: any) => x.mode === D.mode)?.s || null; L.unshift({ mode: D.mode, s: JSON.parse(JSON.stringify(C.s)), w: this.W.hero.w.id }); L.length = Math.min(L.length, 20); Save.write();
    this.paused = true; await showResults(C.s, { kind: 'train', reason: '測定', floor: '訓練場', room: D.mode, label: `DPS測定 (${D.mode}・${this.W.hero.w.name})`, prev }); this.paused = false; }
  // ---------- 挑戦の終わり・中断・再開 ----------
  runInfo(reason: string): RunInfo { const fl = this.run.floor; return { kind: this.run.kind, reason, floor: this.floorLabel(fl), room: this.isGuardRoom() ? '主の間' : `部屋${this.run.room + 1}`, label: this.run.kind === 'basement' ? '地下の挑戦' : this.run.kind === 'endless' ? 'エンドレス' : '塔の挑戦' }; }
  async endRun(reason: string) { if (this.ending) return; this.ending = true; const C = this.W.combat; C.running = false; const info = this.runInfo(reason); const H = ((Save.d as any).hist ||= []); H.unshift({ s: JSON.parse(JSON.stringify(C.s)), info }); H.length = Math.min(H.length, 12); delete (Save.d as any).suspend; Save.write();
    this.paused = true; await showResults(C.s, info); this.paused = false; this.ending = false; this.enterLobby(); }
  errN = 0; ending = false; resumeData: any = null;
  async abandonRun() { const c = await this.ui.dialog('挑戦をあきらめる', ['ここで挑戦を終える。ここまでの記録は結果として残る。', '本当にあきらめる?'], ['あきらめる', 'やめておく']); if (c === 0) { this.W.hero.lock = true; await this.endRun('放棄'); } }
  // 中断: 部屋・敵・主人公・お供・技の待ち時間・記録をまるごと保存し、ロビーへ戻る
  suspendRun() { if (this.mode !== 'tower' || this.busy || this.ending || this.W.hero.state === 'dead') return; this.W.skills.clear(); this.W.bossT.reset(); const W = this.W, H = W.hero, S = W.skills;
    const data = { v: 1, at: Date.now(), run: { ...this.run }, waveIdx: this.waveIdx, waveLeft: this.waveLeft, cleared: this.cleared, pend: [...this.pend], guardGone: this.guardGone, stairs: !!this.stairs, ep: this.ep, epF: this.epF, trial: this.trial && !this.trial.done ? 1 : 0, waveT: this.waveT, waveN: this.waveN, lead: this.leadE ? W.enemies.indexOf(this.leadE) : -1,
      enemies: W.enemies.filter(e => e.state !== 'dying' && !e.parentSummon && e.d.id !== 'dummy').map(e => ({ id: (e.d as any).key || e.d.id, sts: JSON.parse(JSON.stringify((e as any).sts || {})), sh: e.shield, slow: e.slowT, root: e.rootT, cds: [...e.cds], ld: e === this.leadE, fx: e.fx, x: e.x, z: e.z, hp: e.hp, phase: (e as any).phase || 0, rest: e.state === 'rest' && e.seat > 0 })),
      hero: { hp: H.hp, w: H.w.id, dg: H.dg.cur }, skills: { cds: [...S.cds], gauge: S.gauge }, pet: this.pet ? { id: this.pet.id, lv: this.petLv, b: this.petBranch } : null, party: this.party?.save?.() || null, memory: { ...W.memory }, combat: JSON.parse(JSON.stringify(W.combat.s)) };
    (Save.d as any).suspend = data; Save.write(); Save.flush(); W.combat.running = false; this.ui.toast('挑戦を中断した。ロビーの扉から再開できる'); this.enterLobby(); }
  async resumeRun() { const D = (Save.d as any).suspend; if (!D) return; delete (Save.d as any).suspend; Save.write(); // 二重に再開・報酬を受け取れないよう、先に消す
    await this.W.hero.setWeapon(D.hero.w); this.run = { ...D.run }; this.ep = D.ep || null; this.epF = D.epF || 0; this.floor = D.run.floor; this.W.memory = D.memory; this.W.combat.restore(D.combat); this.W.combat.running = true; const p = D.pet ? PETS.find(x => x.id === D.pet.id) || null : null; this.petLv = D.pet?.lv || 0; this.petBranch = D.pet?.b ?? -1;
    Party.run = D.party?.map((o: any) => o.id) || (p ? [p.id] : []); this.resumeData = D; await this.ui.wipe(async () => { this.mode = 'tower'; this.setPet(p); this.party.spawn(Party.ids()); await this.buildTowerRoom(); }); this.floorBanner(); }
  applyResume(D: any) { const W = this.W, H = W.hero; H.hp = D.hero.hp; H.dg.cur = D.hero.dg; W.skills.cds = D.skills.cds; W.skills.gauge = D.skills.gauge; this.party?.load?.(D.party); this.waveIdx = D.waveIdx; this.cleared = D.cleared;
    for (const s of D.enemies) { const d = this.edef(s.id); if (!d) continue; const e = new Enemy(W, d, s.x, s.z); e.hp = s.hp; (e as any).phase = s.phase; if (s.sts && (e as any).sts) Object.assign((e as any).sts, s.sts); e.shield = s.sh || 0; e.slowT = s.slow || 0; e.rootT = s.root || 0; for (const [k, v] of s.cds || []) e.cds.set(k, v); if (s.ld) this.leadE = e; e.a.mat.uniforms.uEmerge.value = 1; if (s.rest) { e.state = 'rest'; } else { e.state = 'chase'; e.t = 0; e.gcd = 1; } if (d.boss) { const bid = this.biomeOf(this.run.floor).id; if (bid === 'water' || bid === 'magma') e.gim = new Gimmick(e, bid); } W.enemies.push(e); }
    const plan = this.floorPlan(this.run.floor); const g = this.isGuardRoom() ? plan.guard : null; const pend: string[] = D.pend || [];
    if (g) { // 主の間: 倒したあとなら階段を、まだなら主を必ず出す
      if (D.cleared || D.guardGone) { this.cleared = true; this.guardGone = true; this.waveLeft = 0; if (D.cleared && !D.stairs || !D.cleared) this.W.after(.3, () => this.guardDown(this.edef(g))); else this.spawnStairs(); } else if (!D.enemies.length) this.W.after(.9, () => this.spawnGuard(g)); else this.waveLeft = 1; return; }
    this.augOn = true; this.waveT = D.waveT || 0; this.waveN = D.waveN || D.enemies.length; this.waveLeft = D.enemies.length + pend.length; this.pend = [...pend]; if (pend.length) this.sendIn(pend, 'line', .22, .6); if (D.cleared) this.openDoor(true); else if (!D.enemies.length && !pend.length) this.W.after(.7, () => this.spawnWave()); }
  // 拠点・訓練場の仕上げ: 動かない物をまとめて描き、明かりの数をそろえる
  finishHall(R: Room) { castRoom(R.group); fixLights(R, Platform.mobile ? 6 : 9); this.R.wake(120); }
  // 頂の決闘のあいだは、ふたりに寄って映す
  duelCam(e: any) { const W = this.W; this.R.duel = () => e && e.hp > 0 && W.enemies.includes(e) ? { x: W.hero.x, z: W.hero.z, ex: e.x, ez: e.z } : null; }
  dropRoom() { this.R.duel = null; const r = this.W.room; if (!r) return; this.R.scene.remove(r.group); disposeTree(r.group); this.R.scene.background = new THREE.Color(0x07061a); this.R.scene.fog = new THREE.Fog(0x0b0a18, 30, 70); this.R.wake(120); }
  // ---------- 拠点ロビー ----------
  lobbyDoor: TowerDoor | null = null; guideA: Actor | null = null;
  buildLobby() { this.W.stepKind = '';
    this.W.clearEntities(); this.dropRoom(); this.spots = [];
    const trophies = [Save.d.runs > 0, Save.d.bestFloor >= 10, Save.d.bestFloor >= 50, Save.d.hasKey, Save.d.roofClear, Save.d.bestBase >= 50, Save.d.bestBase >= 100, Save.d.bestEndless >= 30, Save.d.kills >= 1000];
    roomClip.set(-999, 999, -999, 999); const P = buildLobbyScene(this.fx, { firstClear: Save.d.roofClear || Save.d.bestFloor >= 100, hasKey: Save.d.hasKey, trophies }); const R = P.R; this.W.room = R; this.R.scene.add(R.group); hallLook(this.R, R); this.finishHall(R); this.R.scene.fog = new THREE.Fog(0x0b0a18, 60, 120); this.lobbyDoor = P.door; this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 5); this.guideA = P.guide;
    this.spots.push({ x: 0, z: R.z0 + 3.4, r: 2.8, label: '塔へ挑む', act: async () => { const D = (Save.d as any).suspend; if (D) { const c = await this.ui.dialog('中断した挑戦', [`${this.floorLabelOf(D.run)}で中断した挑戦がある。`, '続きから再開する?'], ['続きから再開', '新しく挑む(中断した分は結果に残る)', 'やめる']); if (c === 0) { this.busy = true; Sfx.play('door'); await new Promise<void>(res => this.lobbyDoor ? this.lobbyDoor.open(res) : res()); this.busy = false; this.resumeRun(); return; } if (c === 1) { const H2 = ((Save.d as any).hist ||= []); H2.unshift({ s: D.combat, info: { kind: D.run.kind, reason: '中断のまま終了', floor: this.floorLabelOf(D.run), room: '', label: '塔の挑戦' } }); delete (Save.d as any).suspend; Save.write(); } else return; } this.askEnter(); } });
    this.spots.push({ x: 10.6, z: -2.8, r: 1.9, label: 'エンドレスの門', act: async () => { if (!Save.d.roofClear && Save.d.bestFloor < 100) { this.ui.dialog('封じられた門', ['石の輪は地に落ち、鎖で縛られている。', '塔の頂にたどり着いた者だけが、この門を目覚めさせられるらしい。']); return; } const c = await this.ui.dialog('エンドレスの門', ['石の輪が静かに回り、終わりのない塔へ続く渦が開いている。', `5層ごとにテーマが変わり、敵はどこまでも強くなる。最高記録: ${Save.d.bestEndless}層`, '渦に飛びこむ?'], ['飛びこむ', 'やめておく']); if (c === 0 && await this.chooseWeapon()) this.enterTower('endless'); } });
    this.spots.push({ x: -10.5, z: -1.2, r: 1.9, label: '地下への階段', act: async () => { if (!Save.d.hasKey) { this.ui.dialog('封じられた階段', ['鉄格子の上で、紫の封印がゆっくり回っている。', '錠前がついている。鍵があれば開きそうだ。']); return; } const c = await this.ui.dialog('地下への階段', ['封印は解けている。冷たい風が下から吹き上がってくる。', `地下は塔の影。敵は見慣れた姿でも、ずっと強い。最高記録: 地下${Save.d.bestBase}層`, '地下へ降りる?'], ['降りる', 'やめておく']); if (c === 0 && await this.chooseWeapon()) this.enterTower('basement'); } });
    this.spots.push({ x: 14.6, z: 2.4, r: 2.6, label: 'トロフィー', act: () => this.ui.dialog('トロフィー棚', [`到達した最高の層: 第${Save.d.bestFloor}層 / 挑戦した回数: ${Save.d.runs}回 / 倒した敵: ${Save.d.kills}体`, `集めたトロフィー: ${trophies.filter(Boolean).length} / ${trophies.length}`, `地下の最高: 地下${Save.d.bestBase}層 / エンドレスの最高: ${Save.d.bestEndless}層`, '金色に輝く杯が増えるほど、塔はあなたを覚えていく。']) });
    this.spots.push({ x: -4.4, z: -1.2, r: 1.75, label: '案内人ミルラ', act: () => this.talkGuide() });
    this.spots.push({ x: -14.6, z: 2.4, r: 1.6, label: '古い肖像画', act: () => this.ui.dialog('古い肖像画', Save.d.roofClear ? ['頂で眠っていた人の、若いころの姿だ。', '今は、雲の上で風に吹かれているのだろう。'] : ['色あせた肖像画。剣を携えた若者が描かれている。', '札には「頂に立った者」とだけ記されている。', '……この人は、まだどこかにいるのだろうか。']) });
  }
  // ---------- 訓練場(案内人に連れて行ってもらう) ----------
  trainRacks: TrainParts['racks'] = [];
  buildTraining() { this.W.stepKind = 'train';
    this.W.clearEntities(); this.dropRoom(); this.spots = [];
    const names: Record<string, string> = {}; for (const w of WEAPONS) names[w.id] = w.name;
    roomClip.set(-999, 999, -999, 999); const P = buildTrainScene(this.fx, names, ownedWeapons(Save.d.weapons).map(w => w.id)); const R = P.R; this.W.room = R; this.R.scene.add(R.group); hallLook(this.R, R, true); this.finishHall(R); this.guideA = P.guide; R.anim.push((t) => { for (const r of P.racks) { const on = this.W.hero.w.id === r.id; r.light.intensity = on ? 9 + Math.sin(t * 4) * 2 : 2.5; r.light.color.set(on ? 0xfff0b0 : 0xffd8a0); r.g.position.y = .15 + (on ? .08 + Math.sin(t * 2.4) * .05 : 0); } }); this.trainRacks = P.racks; this.R.scene.fog = new THREE.Fog(0x0b0a18, 60, 120); this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 4);
    for (const [x, z] of [[-7.6, -1.8], [-4.4, -3.4], [-6.8, -5.0]]) { const d = new Enemy(this.W, { id: 'dummy', name: '訓練の的', sheet: 'dummy', hp: 99999, atk: 0, spd: 0, r: .55, scale: .82, ai: 'static', moves: [], col: 0xffe0a0, sp: 0 } as any, x, z); this.W.enemies.push(d); R.cols.push({ x0: x - .4, x1: x + .4, z0: z - .3, z1: z + .3 }); }
    for (const r of P.racks) this.spots.push({ x: r.x, z: r.z + .5, r: 1.5, label: (names[r.id] || r.id) + 'を持つ', when: () => this.W.hero.w.id !== r.id, act: () => { this.W.hero.setWeapon(r.id); this.fx.pillar(this.W.hero.x, this.W.hero.z, this.W.hero.w.col); Sfx.play('unlock'); this.ui.toast(`${names[r.id]} に持ち替えた`); } });
    for (const r of P.racks) this.spots.push({ x: r.x, z: r.z + .5, r: 1.5, label: (names[r.id] || r.id) + 'の星脈と技を組む', when: () => this.W.hero.w.id === r.id, act: () => this.openBuildPanel(r.id) });
    this.spots.push({ x: -5.6, z: -.4, r: 1.6, label: '測定の台', when: () => !this.dps?.on, act: () => this.askDps() });
    this.spots.push({ x: -5.6, z: -.4, r: 1.6, label: '測定をやめる', when: () => !!this.dps?.on, act: () => this.stopDps() });
    { const st = new THREE.Group(); const b0 = new THREE.Mesh(new THREE.CylinderGeometry(.5, .6, .9, 8), new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: .8 })); b0.position.y = .45; st.add(b0); const cr = new THREE.Mesh(new THREE.OctahedronGeometry(.28), new THREE.MeshStandardMaterial({ color: 0x9ad8ff, emissive: 0x2a6a9a })); cr.position.y = 1.25; st.add(cr); st.position.set(-5.6, 0, -1.2); R.group.add(st); R.anim.push(t => { cr.rotation.y = t * 2; cr.position.y = 1.25 + Math.sin(t * 2) * .08; }); R.cols.push({ x0: -6, x1: -5.2, z0: -1.6, z1: -.8 }); }
    this.spots.push({ x: R.x0 + 2.6, z: -.7, r: 1.75, label: '案内人ミルラ', act: () => this.talkGuideTrain() });
    this.spots.push({ x: R.x0 + .4, z: 1.5, r: 1.7, label: '拠点へ戻る', act: () => this.enterLobby() });
  }
  openBuildPanel(w: string) { this.treeOpen = true; openPerks(() => { this.treeOpen = false; this.W.hero.refresh(); }, w); }
  openTreeMenu() { this.openStar(); }
  openStar() { this.treeOpen = true; openPerks(() => { this.treeOpen = false; this.W.hero.refresh(); }); }
  async offerTutorial() { if (this.mode !== 'lobby' || Tutorial.cur) return; const c = await this.ui.dialog('案内人ミルラ', ['ようこそ。この塔は初めて?', '訓練場で、戦い方をひととおり練習していかない?'], ['練習する', 'あとで(メニューからいつでもできる)']); if (c === 0) this.startTutorial(0); }
  async askTutorial() { const s = Tutorial.sv(); const k = Tutorial.firstUndone(); const has = s.done.length > 0 && !s.fin; const ch = has ? ['続きから(' + (k + 1) + '番目)', '最初から', 'やめる'] : ['最初から', 'やめる']; const c = await this.ui.dialog('チュートリアル', ['訓練場で、戦い方を14の項目に分けて練習する。', 'どの項目もとばせる。'], ch); if (has && c === 0) this.startTutorial(k); else if ((has && c === 1) || (!has && c === 0)) this.startTutorial(0); }
  startTutorial(i: number) { Tutorial.cur?.end(false); const go = () => { new Tutorial(this, i); }; if (this.mode === 'train') go(); else { this.enterTraining(); setTimeout(go, 2800); } }
  async talkGuideTrain() { const c = await this.ui.dialog('案内人ミルラ', ['ここは訓練場。人形は何度でも起き上がるよ。', '奥の棚に近づけば、武器を持ち替えられる。溜め攻撃も試してみて。'], ['拠点に戻る', 'もう少し練習する']); if (c === 0) this.enterLobby(); }
  enterTraining() { this.ui.wipe(() => { Amb.play('hall'); Bgm.play('hall'); this.mode = 'train'; this.buildTraining(); const H = this.W.hero; H.x = this.W.room.x0 + 2.4; H.z = 1.5; this.party.spawn([]); H.state = 'free'; H.lock = false; this.R.follow(H.x, H.z, 1, true); this.ui.setFloor('訓練場', '武器を試す場所'); }).then(() => this.ui.banner('訓練場', 'TRAINING GROUND')); }
  async talkGuide() {
    const c = await this.ui.dialog('案内人ミルラ', ['ようこそ、ひまつぶしの塔へ。わたしはミルラ。', '何を聞きたい?'], ['訓練場へ連れて行って', '遊び方', '武器のこと', 'SPと成長', 'お供', 'チュートリアル', 'なんでもない']);
    if (c === 0) { await this.ui.dialog('案内人ミルラ', ['いいよ。ランタンについてきて。']); this.enterTraining(); return; }
    const T: string[][] = [[Platform.mobile ? '左側をなぞると歩ける。右下の大きなボタンで攻撃、長押しで溜め攻撃。' : 'WASDで歩いて、Jかクリックで攻撃。長押しすると溜め攻撃になる。', Platform.mobile ? '「回避」で素早く身をかわせる。かわしている間は攻撃が当たらない。' : 'Spaceで回避。かわしている間は攻撃が当たらない。', '部屋の敵を全部倒すと、奥の門が開く。'],
      ['最初から使える武器は、剣・双短剣・槍・弓・機巧・大鎚・杖・筆の8つ。', '塔を登るほど、新しい武器が見つかるはず。', '訓練場の棚で持ち替えて、人形で試してみて。わたしに声をかければ連れて行くよ。'],
      ['塔の中で敵を倒す・部屋を片付けると、共通SPと武器SPが貯まる。SPとツリーは挑戦ごとに0からやり直し(中断した挑戦は残る)。', '武器のSPは、その武器のツリー(技・受け身・技の強化・要の力・奥義・回避の型・流派・改造)を覚えるのに使う。奥の棚で「ビルド」を開こう。', Platform.mobile ? '共通のSPは、どの武器でも効く星図「星脈の回路」に使う。右上の✦で開ける。' : '共通のSPは、どの武器でも効く星図「星脈の回路」に使う。Tabで開ける。', '奥の星ほどたくさんのSPが要る。頂まで登っても、覚えられるのは全体の半分くらいまで。どの道を伸ばすか、よく考えてね。', '倒れたりあきらめたりすると、SPも覚えたものも全部なくなる。だから一回ごとの選び方が大事だよ。'],
      ['塔に挑むたびに、塔がお供を1匹選んでくれる。だれが来るかは、その時までわからない。', 'お供は自分で考えて戦う。体力があって、倒れても少しすると起き上がる。', '層を登るほど、その子は強くなっていく。全部で12匹。いつか全員に会えるといいね。']];
    if (c >= 1 && c < 5) await this.ui.dialog('案内人ミルラ', T[c - 1]);
    if (c === 5) this.askTutorial();
  }
  async askEnter() { const c = await this.ui.dialog('塔の入口', ['重い扉の向こうに、果てしない階段が続いている。', '塔に挑む?'], ['挑む', 'まだ準備する']); if (c !== 0) return; if (!(await this.chooseWeapon())) return; this.busy = true; Sfx.play('door'); this.R.shake = .25; await new Promise<void>(res => this.lobbyDoor ? this.lobbyDoor.open(res) : res()); this.busy = false; this.enterTower(); }
  enterLobby(fromTitle = false) {
    this.ui.wipe(() => { this.mode = 'lobby'; this.buildLobby(); const H = this.W.hero; H.x = 0; H.z = 4; H.state = 'free'; H.hp = H.maxHp; H.lock = false; H.refresh(); if (!this.ui.hud) this.ui.makeHud(); this.ui.hud.style.display = ''; this.ui.setFloor('拠点ロビー', Save.d.title ? '称号「' + Save.d.title + '」' : '塔の入口'); this.ui.setBoss(null); Amb.play('hall'); this.setPet(null); Party.run = []; this.party.spawn([]); this.R.follow(H.x, H.z, 1, true); Bgm.play('lobby'); }).then(() => { if (fromTitle) this.ui.banner('拠点ロビー', 'THE ENTRANCE HALL'); });
  }
  // ---------- 塔(通常・地下・エンドレス・屋上) ----------
  run = { kind: 'tower' as 'tower' | 'basement' | 'endless', floor: 1, room: 0, rooms: 3 };
  get RS() { return Assets.roster; }
  biomeOf(fl: number) { const R = this.RS; if (this.run.kind === 'endless') return R.biomes[(Math.floor((fl - 1) / 5)) % 12]; if (this.run.kind === 'basement') return R.biomes.find((b: any) => b.id === R.basement[fl].biome); if (fl > 100) return R.biomes.find((b: any) => b.id === 'throne'); return R.biomes.find((b: any) => b.id === R.floors[fl].biome); }
  // 階の編成: 挑戦ごと・階ごとに1回だけ組み立て、中断しても同じものを使う
  floorPlan(fl: number): Plan { const R = this.RS; if (fl > 100 && this.run.kind === 'tower') return { rooms: [], guard: 'roof' }; if (this.epF === fl && this.ep) return this.ep; this.epF = fl; const kind = this.run.kind; const B = this.biomeOf(fl); const all = Object.values(R.enemies) as any[]; const foe = (e: any) => !e.boss && e.id !== 'dummy';
    let base: any, pool: any[], far: any[] = [];
    if (kind === 'basement') { base = R.basement[fl]; const ids = new Set<string>(); for (let f = Math.max(1, fl - 12); f <= Math.min(100, fl + 6); f++) for (const q of R.basement[f]?.rooms || []) for (const w of q.waves) for (const id of w) ids.add(id); pool = [...ids].map(id => R.enemies[id]).filter(Boolean).filter(foe); far = all.filter(e => foe(e) && e.basement && !ids.has(e.id)); }
    else if (kind === 'tower') { base = R.floors[fl]; const mine = (b: string) => all.filter(e => foe(e) && !e.basement && e.id.startsWith(b + '_')); pool = mine(B.id); if (!pool.length || pool.length < 6) { const ids = new Set<string>(base.rooms.flatMap((q: any) => q.waves.flat())); pool = [...new Set([...pool, ...[...ids].map(id => R.enemies[id])])]; } far = all.filter(e => foe(e) && !e.basement && !pool.includes(e) && (e.floor || 1) <= fl + 6); }
    else { const n = Math.min(10, 4 + Math.floor(fl / 6)); pool = all.filter(e => foe(e) && !e.basement && e.id.startsWith(B.id + '_')); if (!pool.length) pool = all.filter(e => foe(e) && !e.basement && (e.floor || 0) >= 81); far = all.filter(e => foe(e) && !e.basement && !pool.includes(e)); const bosses = all.filter(e => e.boss && !e.basement && e.id !== 'roof' && e.id !== 'g100'); const dummy = pool[0].id; base = { rooms: [0, 1].map(() => ({ form: 'line', waves: [new Array(n).fill(dummy), new Array(Math.max(2, n - 2)).fill(dummy)] })), guard: fl % 5 === 0 ? bosses[(Math.random() * bosses.length) | 0].id : null }; }
    const seed = ((this.run as any).seed ||= (Math.random() * 4294967295) >>> 0); const cnt = ((this.run as any).cnt ||= {});
    return this.ep = makePlan({ R, fl: kind === 'endless' ? Math.max(1, pool[0]?.floor || 1) : fl, kind, biome: B.id, seed: seed ^ Math.imul(fl, 2654435761), base, pool, far, cnt, mobile: Platform.mobile, best: Math.max(Save.d.bestFloor || 0, fl) }); }
  epF = 0; ep: any = null;
  edef(id: string) { return resolve(this.RS, id); }
  async playIntro() { this.paused = true; const am = Amb.cur; Amb.stop(); await playIntro(this); if (am) Amb.play(am); this.paused = false; if (this.mode === 'lobby' || this.mode === 'train') Bgm.play(this.mode === 'train' ? 'hall' : 'lobby'); }
  // その場所の曲: 地下と果てなき塔には専用の曲、塔は層の景色ごと
  songHere() { return this.run.kind === 'basement' ? 'under' : this.run.kind === 'endless' ? 'endless' : this.biomeOf(this.run.floor).bgm || 'dungeon'; }
  // 主との戦いの曲: 塔は階層ごとに専用の一曲。地下は「光の届かぬ底」、百層は「終わりの塔」。果てなき塔の10層ごとの大物は「星を喰うもの」
  bossSong() { const f = this.run.floor, k = this.run.kind; if (f === 100 && k !== 'endless') return 'final'; if (k === 'basement') return 'boss2'; if (k === 'endless' && f % 10 === 0) return 'boss3'; const b = 'b_' + (this.biomeOf(f).bgm || 'dungeon'); return Bgm.has(b) ? b : 'boss'; }
  async chooseWeapon() { const w = await this.ui.weaponSelect(ownedWeapons(Save.d.weapons).map(x => x.id), Save.d.weapon, id => this.W.hero.ensureWeapon(id)); if (!w) return false; await this.W.hero.setWeapon(w); return true; }
  async enterTower(kind: 'tower' | 'basement' | 'endless' = 'tower') {
    const pid = roll(); const p: PetDef | null = PETS.find(x => x.id === pid) || null; Party.run = p ? [p.id] : []; Save.d.runs++; Save.d.firstClear = true; Save.write();
    this.run = { kind, floor: 1, room: 0, rooms: 3 }; this.augOn = false; this.ep = null; this.epF = 0; newRun(); Build.newRun(); this.W.combat.start(kind === 'basement' ? '地下' : kind === 'endless' ? 'エンドレス' : '塔'); delete (Save.d as any).suspend; this.floor = 1; this.roomIdx = 0; this.W.hero.refresh(); this.W.hero.hp = this.W.hero.maxHp; this.petLv = 0; this.petBranch = -1;
    // 塔の記憶: これまでの戦い方を敵が覚えている
    const M = Save.d.mem; this.W.memory = { dodges: 0, hits: 0, dodgeRate: M.dodge * .6, ranged: false, far: M.far * .3, near: M.near * .3 };
    this.paused = true; await revealPet(pid); this.paused = false;
    await this.ui.wipe(async () => { this.mode = 'tower'; this.setPet(p); this.party.spawn(Party.ids()); await this.buildTowerRoom(); });
    this.floorBanner(); setTimeout(() => this.maybePick(), 1600); }
  floorBanner() { const B = this.biomeOf(this.run.floor); const k = this.run.kind; const t = k === 'basement' ? `地下${this.run.floor}層` : k === 'endless' ? `果てなき${this.run.floor}層` : this.run.floor > 100 ? '屋上' : `第${this.run.floor}層`; this.ui.banner(t, B.name); }
  setPet(p: PetDef | null) { this.pet = p; if (this.petA) { this.petA.dispose(); this.petA = null; } }
  isGuardRoom() { return this.run.room === this.run.rooms - 1; }
  loading = 0;
  // 部屋を組む間(絵の読み込み待ちもふくむ)は、時間も操作も止めておく
  async buildTowerRoom() { this.loading++; try { await this.buildTowerRoom0(); } finally { this.loading--; } }
  private async buildTowerRoom0() { this.W.stepKind = this.biomeOf(this.run.floor).id; setTimeout(() => { const H = this.W.hero; if (Build.hasTag(H.w.id, 'roomShield')) (H as any).petShield = Math.max((H as any).petShield || 0, Math.round(H.maxHp * .15)); }, 50);
    const fl = this.run.floor, B = this.biomeOf(fl), plan = this.floorPlan(fl);
    // 部屋のない層(百層)は、いきなり主の間。主を決める前に必ず部屋を進めておく(順番が逆で、百層の主が出ないまま頂へ抜けられた)
    if (!plan.rooms.length) this.run.room = this.run.rooms - 1; const guardId = this.isGuardRoom() ? plan.guard : null; const roof = fl > 100 && this.run.kind === 'tower';
    // その層で使う絵を先に読み込む
    const ids = new Set<string>(); for (const r of plan.rooms) for (const w of r.waves) for (const id of w) ids.add(id); for (const r of plan.rooms) for (const a of r.aug || []) for (const id of a.ids) ids.add(id); if (plan.guard) ids.add(plan.guard);
    const sheets = [...ids].map(id => this.edef(id)?.sheet).filter(Boolean) as string[]; for (const id of ids) for (const m of this.edef(id)?.moves || []) if (m.kind === 'summon' && m.type) { const sd = this.summonDefOf(m.type); if (sd) sheets.push(sd.sheet); }
    Assets.trim(sheets);
    await Promise.all([Assets.field(roof ? 'b_summit' : B.field), Assets.sheetsFor(sheets), roof ? this.loadExHero() : Promise.resolve()]);
    this.W.clearEntities(); this.dropRoom(); this.spots = []; this.cleared = false; this.trial = null; this.waveIdx = 0; this.waveLeft = 0; this.pend = []; this.stairs = null; this.guardGone = false; this.idleT = 0; this.R.focus = null; Assets.trimField(roof ? 'b_summit' : B.field);
    const big = !!guardId || roof; const w = roof ? 40 : big ? 34 : 26 + ((Math.random() * 3) | 0) * 2, d = roof ? 36 : big ? 22 : 16 + ((Math.random() * 2) | 0) * 2;
    const shadow = this.run.kind === 'basement';
    const R = buildRoom(w, d, { gap: big ? undefined : { x0: -1.7, x1: 1.7, y1: 4.4 }, noWalls: roof, frame: roof ? undefined : frameOf(shadow ? 'crumble' : B.id), set: roof ? 'b_summit' : B.field, tint: shadow ? 0x9a90c8 : roof ? 0xffffff : B.tint, amb: roof ? 1.1 : Math.max(1.05, (B.amb ?? .7) * 1.35) * (shadow ? .75 : 1), shadow: true, nscale: 2.2, torches: roof ? [] : undefined }); this.W.room = R; roomClip.set(R.x0, R.x1, R.z0, R.z1 + .6); this.R.scene.add(R.group);
    for (const L of R.lights) L.color.set(shadow ? 0x9a7aff : B.torch);
    this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 4); (this.R as any).bloom0 ??= this.R.bloom.strength; this.R.bloom.strength = roof ? .22 : (this.R as any).bloom0; this.R.bloom.threshold = roof ? .95 : .82; this.R.scene.fog = roof ? new THREE.Fog(0xaac6e6, 200, 1300) : new THREE.Fog(B.fog, 60, 120); this.R.scene.background = new THREE.Color(roof ? 0xbcd8ff : B.fog);
    this.R.cam.far = roof ? 1400 : 950; this.R.cam.updateProjectionMatrix();
    if (roof) { (R as any).circle = { cx: 0, cz: (R.z0 + R.z1) / 2, r: 18.5 }; R.group.children[0].visible = false; }
    decorate(R, roof ? 'summit' : B.id, this.fx, big, roof); if (!roof) atmos(R, this.run.kind === 'basement' ? 'crumble' : B.id, this.R); else summitLook(this.R, R);
    if (!big && Math.random() < .7) { const n = (Math.random() * 3) | 0; for (let i = 0; i < n; i++) { const s = Math.random() < .5 ? -1 : 1; pillar(R, s * (4 + Math.random() * (w / 2 - 9)), R.z0 + 3 + Math.random() * (d - 9), .55); } }
    if (!big) { corridor(R, B.field, 3.4, 4.4, 8, shadow ? 0x9a5aff : B.torch); const hd = heavyDoor(R, 0, R.z0 + .7, 3.4, 4.4, shadow ? 0x9a5aff : 0xa88bff); R.door = { x: 0, z: R.z0 + 1.6, open: false, heavy: hd, mesh: hd.group }; }
    else R.door = undefined as any;
    if (!roof) dress(R, shadow ? 'crumble' : B.id, big, fl * 7 + this.run.room * 131 + (this.run.kind === 'basement' ? 5000 : 0) + 1, R.cols.map(c => ({ x: (c.x0 + c.x1) / 2, z: (c.z0 + c.z1) / 2, r: Math.max(c.x1 - c.x0, c.z1 - c.z0) < 2.4 ? Math.max(c.x1 - c.x0, c.z1 - c.z0) * .55 : 0 })));
    castRoom(R.group); const q = new URLSearchParams(location.search); if (!q.has('nomerge')) { mergeStatic(R, [R.door?.mesh]); batchSprites(R); } fixLights(R, Platform.mobile ? 6 : 9);
    const H = this.W.hero; H.x = 0; H.z = R.z1 - 1.5; H.settle(); this.R.follow(H.x, H.z, 1, true); this.petX = H.x - 1; this.petZ = H.z; this.party.place(H.x, H.z); for (const c of this.party.list) c.max = c.maxHp();
    // 階層の強さ(エンドレスは青天井)
    this.W.floor = fl; this.floor = fl; this.W.endless = this.run.kind === 'endless' ? fl : 0;
    this.W.summonDef = (base: string) => this.summonDefOf(base);
    const tl = this.run.kind === 'basement' ? `地下${fl}層` : this.run.kind === 'endless' ? `果てなき${fl}層` : roof ? '屋上' : `第${fl}層`;
    this.ui.setFloor(tl, `${roof ? '天つ風の頂' : B.name}　・　${big ? '主の間' : `部屋 ${this.run.room + 1} / ${this.run.rooms - 1}`}`); this.ui.setBoss(null);
    Amb.play(roof ? 'forest' : ambOf(B.id));
    Bgm.play(big ? (roof ? 'summit' : this.bossSong()) : this.songHere()); if (!big) Bgm.warm(this.bossSong());
    if (this.resumeData) { const D = this.resumeData; this.resumeData = null; if (big && roof && D.enemies.some((e: any) => e.rest)) { this.restingHero(); const r = this.W.enemies[this.W.enemies.length - 1]; const s = D.enemies[0]; if (r && s) r.hp = s.hp; } else { this.applyResume(D); if (big && roof) Bgm.play('duel'); if (big && roof) this.duelCam(this.W.enemies.find(e => e.d.id === 'roof')); } return; }
    if (big && roof) { this.restingHero(); return; }
    if (big) { this.W.after(.9, () => this.spawnGuard(guardId!)); return; }
    if (this.run.room > 0 && Math.random() < .3) { this.makeTrial(R); return; }
    this.W.after(.7, () => this.spawnWave());
  }
  // 頂: 元英雄は大樹の下で静かに休んでいる。話しかけると、最後の手合わせになる
  restingHero() { const d = this.edef('roof'); const R = this.W.room; const cz = (R.z0 + R.z1) / 2; const e = new Enemy(this.W, d, 0, cz - 10.5); e.state = 'rest'; e.seat = .55; e.fx = 0; e.fz = 1; this.W.enemies.push(e); this.waveLeft = 1;
    this.spots.push({ x: 0, z: cz - 9, r: 2.4, label: '腰かけている人に近づく', when: () => e.state === 'rest' && e.seat > 0 && e.rise < 0, act: async () => {
      await this.ui.dialog('???', ['……ああ、とうとう来たのか。', '昔、わたしもここまで登った。退屈から逃げるように、ずっと。', 'ここは静かでいい。風と、流れる雲だけがある。'], ['あなたは?']);
      await this.ui.dialog('元英雄 アステル', ['名前なんて、もう誰も呼ばないよ。', 'さあ、最後に少しだけ付き合ってくれ。きみの剣が、退屈を斬れるかどうか。']);
      e.rise = 0; await new Promise(r => setTimeout(r, 1900)); this.fx.shock(e.x, e.z, 2.4, 0xe8e0d0); Sfx.play('slam'); this.R.shake = .15;
      this.duelCam(e);
      e.seat = 0; e.rise = -1; e.state = 'chase'; e.t = 0; e.gcd = 1.2; this.ui.banner('元英雄 アステル', '頂で待っていた人'); Bgm.play('duel'); } }); }
  summonDefOf(base: string) { const B = this.biomeOf(this.run.floor); const E = this.RS.enemies; const hit = Object.values(E).filter((e: any) => e.base === base && !e.boss && !!e.basement === (this.run.kind === 'basement')) as any[]; return hit.find(e => e.id.startsWith(B.id)) || hit[0] || null; }
  waveIdx = 0; waveLeft = 0;
  // 陣形をつくって出現させる
  formPos(form: string, n: number, i: number): [number, number] { const R = this.W.room, H = this.W.hero; const cx = 0, cz = (R.z0 + R.z1) / 2 - 1.5; const W = R.w - 6, D2 = R.d * .5;
    switch (form) { case 'line': return [-W / 2 + W * (i + .5) / n, R.z0 + 3.2];
      case 'circle': { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * Math.min(6, W / 2), cz + Math.sin(a) * Math.min(4, D2 / 2)]; }
      case 'pincer': { const s = i % 2 ? 1 : -1; return [s * (W / 2 - 1), cz - 2 + Math.floor(i / 2) * 1.6]; }
      case 'wedge': { const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1; return [s * k * 1.6, R.z0 + 2.6 + k * 1.3]; }
      case 'guard': { const ranged = i >= Math.ceil(n / 2); return [(-W / 2 + W * ((ranged ? i - Math.ceil(n / 2) : i) + .5) / Math.ceil(n / 2)) * .8, ranged ? R.z0 + 2.6 : R.z0 + 5.2]; }
      default: return [(Math.random() - .5) * W, R.z0 + 3 + Math.random() * D2]; } }
  spawnWave() {
    if (this.mode !== 'tower') return; const plan = this.floorPlan(this.run.floor); const room = plan.rooms[Math.min(plan.rooms.length - 1, this.run.room)]; if (!room) { this.roomClear(); return; }
    const list = room.waves[this.waveIdx] || []; const me = room.meta?.[this.waveIdx]; const form = me?.form || room.form; this.W.formMode = ['pincer', 'circle', 'flank', 'corners', 'swarm'].includes(form);
    if (this.waveIdx > 0) this.ui.toast(`第${this.waveIdx + 1}波`); else if (room.rare && !this.trial) { this.ui.banner(room.name, room.rare); Sfx.play('reveal'); }
    this.augOn = true; this.waveT = 0; this.waveN = list.length; this.leadE = null; this.waveLeft = list.length; this.pend = [...list]; if (!list.length) { this.waveIdx++; if (this.waveIdx < room.waves.length) this.spawnWave(); else this.roomClear(); return; }
    this.sendIn(list, form, me?.gap ?? .22, .3, me?.lead); }
  // 出現: 予兆の印が出てから姿を現す。出る順と間隔は編成で変わる
  sendIn(list: string[], form: string, gap: number, wait: number, lead?: number) { const sd = Math.floor(Math.random() * 97); const H = this.W.hero; list.forEach((id, i) => this.W.after(wait + i * gap, () => { if (this.mode !== 'tower') return; const k = this.pend.indexOf(id); if (k >= 0) this.pend.splice(k, 1); const d = this.edef(id); const [x, z] = place(form, list.length, i, this.W.room, H.x, H.z, sd); if (!d || !this.W.guard('spawn ' + id, () => { const e = new Enemy(this.W, d, x, z); if (lead === i) this.leadE = e; this.W.enemies.push(e); })) this.waveLeft--; })); }
  // 増援: 半分倒したとき・時間がたったとき・呼び手を残したとき・すばやく倒したとき
  augOn = false; waveT = 0; waveN = 0; leadE: Enemy | null = null;
  updAug(dt: number, last = false) { if (this.mode !== 'tower' || this.cleared || !this.augOn || this.isGuardRoom() && !this.run || this.trial) return false; const room = this.floorPlan(this.run.floor).rooms[this.run.room] as RoomPlan | undefined; if (!room?.aug) return false; const W = this.W; this.waveT += dt; let hit = false; const alive = W.enemies.filter(e => e.state !== 'dying' && !e.parentSummon && e.d.id !== 'dummy').length;
    for (const a of room.aug) { if (a.done || a.w !== this.waveIdx) continue; const ok = a.when === 'half' ? !this.pend.length && alive <= Math.floor(this.waveN / 2) : a.when === 'time' ? this.waveT > a.t && alive > 0 : a.when === 'lead' ? this.waveT > a.t && !!this.leadE && this.leadE.state !== 'dying' && this.leadE.hp > 0 : last && this.waveT < a.t; if (!ok) continue; a.done = true; hit = true; this.waveLeft += a.ids.length; this.pend.push(...a.ids); this.ui.toast(a.msg); Sfx.play(a.when === 'fast' ? 'reveal' : 'swell'); if (a.when === 'lead' && this.leadE) this.fx.pillar(this.leadE.x, this.leadE.z, this.leadE.col); this.sendIn(a.ids, a.form, .26, a.when === 'fast' ? .9 : 1); }
    return hit; }
  pend: string[] = []; guardGone = false; idleT = 0;
  // 進行の見張り: 敵も出番待ちもいないのに片づいていないときは、次の波・片づけ・階段へ進める
  watchRun(dt: number) { if (this.mode !== 'tower' || this.busy || this.ending || this.W.hero.state === 'dead') { this.idleT = 0; return; } const W = this.W; const foe = W.enemies.some(e => e.d.id !== 'dummy'); if (foe || W.timers.length || W.skills.ougiOn || (this.W as any).test?.stay) { this.idleT = 0; return; }
    if (this.cleared) { if (this.isGuardRoom() && this.floorPlan(this.run.floor).guard && !this.stairs && this.guardGone) { this.idleT += dt; if (this.idleT > 14 && !this.ui.dlgOpen && !this.ui.modal) { this.idleT = 0; this.spawnStairs(); } } return; }
    if (this.spots.some(s => s.label === '試練の装置を起動') && !this.trial) return; this.idleT += dt; if (this.idleT < 4) return; this.idleT = 0; console.warn('[進行の見張り] 立て直し', this.run, this.waveIdx, this.waveLeft); (window as any).__fixRun = ((window as any).__fixRun || 0) + 1;
    const plan = this.floorPlan(this.run.floor); const g = this.isGuardRoom() ? plan.guard : null; if (g) { if (this.guardGone) { this.cleared = true; this.spawnStairs(); } else if (g === 'roof') this.restingHero(); else this.spawnGuard(g); return; }
    const room = plan.rooms[Math.min(plan.rooms.length - 1, this.run.room)]; if (!this.trial && room && this.waveIdx < room.waves.length - 1) { this.waveIdx++; this.spawnWave(); } else this.roomClear(); }
  spawnGuard(id: string) { if (this.mode !== 'tower') return; const d = this.edef(id); const R = this.W.room; 
    const ge = new Enemy(this.W, d, 0, R.z0 + 6); const bid = this.biomeOf(this.run.floor).id; if (bid === 'water' || bid === 'magma') ge.gim = new Gimmick(ge, bid); ge.mood = this.floorPlan(this.run.floor).mood ?? 0; this.W.enemies.push(ge); this.waveLeft = 1; const title = this.run.floor > 100 ? '塔の頂に立つ者' : d.id === 'g100' ? '塔を治める者' : d.id === 'bg100' ? '塔の根に巣食うもの' : `${this.run.kind === 'basement' ? '地下' : '第'}${this.run.floor}層の主`; this.W.bossT.intro(ge, title); }
  testSpawn(id: string, ox = 0) { const d = this.edef(id); if (!d) return; (d.sheet === '@exhero' ? this.loadExHero() : Assets.sheetsFor([d.sheet])).then(() => { const R = this.W.room; const e = new Enemy(this.W, d, Math.max(R.x0 + 1, Math.min(R.x1 - 1, ox)), R.z0 + 5); const bid = this.biomeOf(this.run?.floor || 1).id; if (d.boss && (bid === 'water' || bid === 'magma')) e.gim = new Gimmick(e, bid); this.W.enemies.push(e); }); }
  petLv = 0; petBranch = -1;
  // 試練の部屋: 真ん中の装置を起動すると戦闘。条件を満たせば報酬、失敗なら無し。無視して先へ進んでもよい。
  makeTrial(R: Room) {
    const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, .5, 8), wallMat(0xb8b0d8)); base.position.y = .25; g.add(base);
    const cry = new THREE.Mesh(new THREE.OctahedronGeometry(.6), new THREE.MeshStandardMaterial({ color: 0xffd25a, emissive: 0xaa6a10, metalness: .3, roughness: .2 })); cry.position.y = 1.6; g.add(cry);
    const L = spareLight(R, 0xffd25a, 8, 7, 1.6); L.position.y = 1.6; g.add(L); const cz = (R.z0 + R.z1) / 2; g.position.set(0, 0, cz); R.group.add(g); R.cols.push({ x0: -1.1, x1: 1.1, z0: cz - 1.1, z1: cz + 1.1 });
    R.anim.push(t => { cry.rotation.y = t * 1.5; cry.position.y = 1.6 + Math.sin(t * 2) * .15; });
    const kinds = [{ id: 'time', name: '制限時間', desc: '25秒以内に全ての敵を倒す' }, { id: 'nohit', name: '無傷の誓い', desc: '攻撃を3回受ける前に全ての敵を倒す' }, { id: 'nodash', name: '不動の構え', desc: '回避を使わずに全ての敵を倒す' }];
    const k = kinds[(Math.random() * kinds.length) | 0];
    this.openDoor(true); this.ui.toast('試練の部屋');
    this.spots.push({ x: 0, z: cz + 1.9, r: 1.8, label: '試練の装置を起動', when: () => !this.trial, act: async () => { const c = await this.ui.dialog('試練の装置', [`試練「${k.name}」 ― ${k.desc}。`, '成功すれば大きな報酬。失敗すれば何も得られない。', '起動する?'], ['起動する', 'やめておく']); if (c !== 0) return;
      this.trial = { k, t: 0, hits: 0, dodges: 0, hp0: this.W.hero.hp, done: false }; this.closeDoor(); cry.material.color.set(0xff5a5a); L.color.set(0xff5a5a); this.fx.pillar(0, cz, 0xff5a5a); Sfx.play('slam');
      this.waveIdx = 1; this.spawnWave(); this.ui.banner(k.name, k.desc); } });
  }
  trialFail(msg: string) { if (!this.trial || this.trial.done) return; this.trial.done = true; this.ui.banner('試練 失敗', msg); Sfx.play('hurt'); }
  openDoor(silent = false) { const D = this.W.room.door; if (!D || D.open) return; D.open = true; this.R.wake(240); if (D.mat) D.mat.uniforms.uOn.value = 1;
    if (D.heavy) { const c = new THREE.Color(0xd8c8b0); D.heavy.open(silent, { shake: v => { this.R.shake = Math.max(this.R.shake, v); }, dust: (x, y, z) => this.fx.p.emit({ x, y, z, vx: (Math.random() - .5) * 1.5, vy: Math.random() * 1.2, vz: .5 + Math.random() * 1.5, c, s: .1 + Math.random() * .12, life: .9 + Math.random() * .6, drag: 1.2 }) }); if (!silent) this.ui.toast('封印が解け、奥の扉が開く'); return; }
    if (!silent) { this.fx.pillar(D.x, D.z - .6, 0xa88bff); Sfx.play('door'); this.ui.toast('奥の門が開いた'); } }
  closeDoor() { const D = this.W.room.door; if (!D) return; this.R.wake(240); D.open = false; if (D.mat) D.mat.uniforms.uOn.value = 0; D.heavy?.close(); }
  onKill(e: Enemy) {
    if (e.d.id === 'dummy' || e.d.id === 'dummyk') { this.W.combat.kill(); return; } this.W.combat.kill(); Save.d.dex[e.d.id] = (Save.d.dex[e.d.id] || 0) + 1; if (e.parentSummon) { Save.write(); return; } /* 呼び出された手下は、何度倒しても増えない */ Save.d.kills++; if (!e.boss && this.mode === 'tower') this.gainShare(ECO.kill * this.foeW(e.d) / this.planW() * this.W.hero.st.sp * (this.pet?.id === 'kogane' && this.petBranch === 0 ? 1.1 : 1)); this.W.stat('kill_' + this.W.hero.w.id, 1); if (this.mode === 'tower' && Build.hasTag(this.W.hero.w.id, 'killSp') && Math.random() < .01) this.gainSp(1, 0); if (e.boss) this.W.stat('boss', 1); Save.write();
    if (this.mode !== 'tower') return; this.waveLeft--;
    if (e.boss && this.isGuardRoom() && !this.guardGone) { this.guardGone = true; this.waveLeft = 0; for (const k in this.W.hero.sts) delete this.W.hero.sts[k]; for (const h of this.W.hazards) h.life = Math.min(h.life, h.t + .4); this.W.projs.forEach(p => { if (!p.hero) p.t = 99; }); this.W.enemies.forEach(x => { if (x !== e && x.state !== 'dying') x.die(); }); this.ui.setBoss(null); const roof = this.run.kind === 'tower' && this.run.floor > 100; e.quiet = roof; e.fallDir = e.x > this.W.hero.x ? -1 : 1; this.R.focus = { x: e.x, z: e.z, zoom: (this.R.fixed?.zoom || 1) * (roof ? .7 : .62), k: 0, tk: 1 }; if (!roof) { this.slowmo = 1.1; this.fx.flash(.8); } this.W.hero.inv = 99; const run = this.run, rm = this.W.room; setTimeout(() => { if (this.run === run && this.W.room === rm && this.mode === 'tower') this.guardDown(e.d); }, roof ? 6200 : 3800); return; }
    const alive = this.W.enemies.filter(x => x.state !== 'dying' && x !== e && !x.parentSummon).length;
    if (alive <= Math.floor(this.waveN / 2)) this.updAug(0, alive === 0 && this.waveLeft <= 0);
    if (alive === 0 && this.waveLeft <= 0 && !this.cleared) { const plan = this.floorPlan(this.run.floor); const room = plan.rooms[this.run.room]; if (!this.trial && room && this.waveIdx < room.waves.length - 1) { this.waveIdx++; this.W.after(.42, () => this.spawnWave()); } else { this.slowmo = Math.max(this.slowmo, .32); this.fx.hitstop = Math.max(this.fx.hitstop, .06); this.fx.flash(.18); this.R.shake = Math.max(this.R.shake, .25); this.fx.shock(e.x, e.z, 2.6, 0xffffff); Sfx.play('crit'); this.W.after(.1, () => this.roomClear()); } }
  }
  // 層の主を倒した: ごほうび(武器・鍵・回復)と次の層へ
  achT = 3; slowmo = 0; stairs: { x: number; z: number; ready: boolean } | null = null;
  // 主を倒した: ゆっくり → 白い閃光 → 光の柱と破片 → 「撃破」。屋上だけは静かに。
  async guardDown(d: any) { const e = { d }; const run = this.run, rm = this.W.room; const gone = () => this.run !== run || this.W.room !== rm || this.mode !== 'tower';
    const fl = this.run.floor, H = this.W.hero; this.cleared = true; const roof = this.run.kind === 'tower' && fl > 100; const big = e.d.id === 'g100' || e.d.id === 'bg100' || roof || fl % 10 === 0;
    if (roof) { this.ui.quiet(); await new Promise(r => setTimeout(r, 2600)); if (this.R.focus) this.R.focus.tk = 0; H.inv = 0; }
    else { this.ui.defeat(e.d.name, big); await new Promise(r => setTimeout(r, big ? 2200 : 1600)); } if (gone()) return;
    if (this.R.focus) this.R.focus.tk = 0; H.inv = 0;
    Bgm.play(roof ? 'summit' : this.songHere());
    H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .35)); const paid = (this.run as any).paid === fl; (this.run as any).paid = fl; const [bc, bw] = paid ? [0, 0] : this.gainShare(ECO.boss * H.st.sp); /* 主のごほうびは、倒れたあとに一度だけ */
    const lines = [roof ? `${e.d.name}は、静かに目を閉じた。` : `${e.d.name}を倒した！`, (bc || bw ? `共通SP +${bc}・武器SP +${bw}・` : '') + '体力が回復した'];
    if (this.run.kind === 'tower') { const nw = NEW_WEAPONS.find(w => w.floor === fl && !Save.d.weapons.includes(w.id)); if (nw) { Save.d.weapons.push(nw.id); lines.push(`新しい武器「${nw.name}」を手に入れた！ 塔に入るときに選べる。`); }
      if (fl === 100 && !Save.d.hasKey) { Save.d.hasKey = true; lines.push('王の玉座の下から、古びた鍵が転がり出た。どこかの錠前に合いそうだ。', '玉座の奥に、屋上へ続く階段が現れた…'); }
      if (fl >= 100) Save.d.bestFloor = 100;
      if (roof) { Save.d.roofClear = true; if (!Save.d.weapons.includes('hero')) { Save.d.weapons.push('hero'); lines.push('元英雄の剣が、あなたの手に残った。「英雄剣」を受け継いだ。'); } } }
    if (this.run.kind === 'basement') Save.d.bestBase = Math.max(Save.d.bestBase, fl); if (this.run.kind === 'endless') Save.d.bestEndless = Math.max(Save.d.bestEndless, fl);
    Save.write(); await this.ui.dialog('ごほうび', lines); if (gone()) return;
    if (roof) { await this.ui.dialog('頂', ['風が草をゆらしている。遠くで川が光っている。', 'ひまつぶしの塔、制覇――。', '(地下への錠前と、エンドレスの門が目を覚ました)']); await this.endRun('踏破'); return; }
    if (this.run.kind === 'basement' && fl >= 100) { await this.ui.dialog('地下100層', ['塔の根は静かになった。', '地下の塔、制覇。']); await this.endRun('踏破'); return; }
    this.spawnStairs(); setTimeout(() => { if (!gone()) this.maybePick(); }, 700); }
  // 層の最後: 床から光る階段がせり上がる
  _asc: Ascent | null = null; ascent() { return this._asc ||= new Ascent(this); }
  spawnStairs() { { const f = this.run.floor; if (this.run.kind !== 'tower' || f <= 100) setTimeout(() => { try { this.ascent().prepare(this.biomeOf(f).id, this.biomeOf(f + 1).id).catch(() => { }); } catch { } }, 700); } const R = this.W.room, g = new THREE.Group(); const sm = stoneMat(0xe8e0f0, 1); const x = 0, z = R.z0 + 3; const steps: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) { const st = sbox(2.6 - i * .05, .3, .8, sm, 0, 0, 0, g); st.userData.ty = .15 + i * .34; st.position.set(0, -1 - i * .3, -i * .7); steps.push(st); }
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 8, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); glow.position.set(0, 4, -2.1); g.add(glow);
    const L = spareLight(R, 0xffe8b0, 0, 12, 1.4); L.position.set(0, 3, -1); g.add(L); g.position.set(x, 0, z); R.group.add(g); this.fx.shock(x, z, 4, 0xffe8b0); this.R.shake = .4; Sfx.play('door');
    let t = 0; R.anim.push((tt, dt) => { t += dt; steps.forEach((st, i) => { const k = Math.min(1, Math.max(0, (t - i * .12) / .5)); st.position.y = -1 - i * .3 + (st.userData.ty + 1 + i * .3) * (1 - Math.pow(1 - k, 3)); }); (glow.material as THREE.MeshBasicMaterial).opacity = Math.min(.25, t * .2) * (.8 + .2 * Math.sin(tt * 3)); L.intensity = Math.min(14, t * 10); if (Math.random() < .4) this.fx.p.emit({ x: (Math.random() - .5) * 2.6, y: .2, z: z - Math.random() * 4, vy: 2, c: new THREE.Color(0xfff0c0), s: .15, life: 1 }); });
    R.cols.push({ x0: -1.4, x1: 1.4, z0: z - 4.8, z1: z - .6 }); this.stairs = { x, z: z + .4, ready: true }; this.ui.toast('上へ続く階段が現れた'); }
  // 強化をひとつ選ぶ(挑戦の始め・部屋を片付けたあと)
  maybePick() { if (this.mode !== 'tower' || this.busy || this.paused || this.treeOpen || this.ui.modal || this.W.bossT.on || this.W.hero.state === 'dead' || this.isGuardRoom() && !!this.floorPlan(this.run.floor).guard && (!this.cleared || this.W.enemies.some(e => e.boss)) || document.querySelector('.dialog,.dlg,.perks,.tree,.pickm,.summon')) return; const w = this.W.hero.w.id; const list = rollPick(w); if (!list.length) return; this.paused = true; showPick(w, list, { onDone: () => { this.paused = false; }, onTree: () => { this.paused = false; this.openStar(); } }); }
  roomClear() {
    if (this.cleared) return; this.cleared = true; this.party.roomClear(); const H = this.W.hero; setTimeout(() => H.pose('win', .95), 380); const nR = Math.max(1, this.mode === 'tower' ? this.floorPlan(this.run.floor).rooms.length : 1); if (this.mode === 'tower' && !this.isGuardRoom()) this.gainShare(ECO.room / nR); if (H.st.regen) { H.hp = Math.min(H.maxHp, H.hp + H.st.regen); }
    { const rp = this.mode === 'tower' && !this.isGuardRoom() ? this.floorPlan(this.run.floor).rooms[this.run.room] as RoomPlan | undefined : undefined; if (rp?.rare && rp.sp && !this.trial) { this.gainShare(.06 * rp.sp); H.hp = Math.min(H.maxHp, H.hp + H.maxHp * .15); this.ui.banner('珍しい遭遇を突破', `SPと体力を得た`); this.fx.pillar(H.x, H.z, 0xffd25a); Sfx.play('unlock'); } }
    if (this.mode === 'tower' && Build.hasTag(H.w.id, 'roomSp') && Math.random() < .1) this.gainSp(1, 0);
    if (this.trial && !this.trial.done) { this.trial.done = true; const [tc, tw] = this.gainShare(.18); H.hp = Math.min(H.maxHp, H.hp + 30); Save.write(); this.ui.banner('試練 達成', (tc || tw ? `共通SP +${tc}・武器SP +${tw}・` : '') + '体力回復'); this.fx.pillar(H.x, H.z, 0xffd25a); Sfx.play('unlock'); }
    if (this.pet?.id === 'kogane' && this.petBranch === 1) { H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .1)); this.fx.sparks(H.x, 1.2, H.z, 0x9aff9a, 12, 3); }
    this.openDoor(); if (this.mode === 'tower') setTimeout(() => this.maybePick(), 900);
  }
  // 次の部屋へ: 扉の奥へ歩いて消える → 次の部屋の手前から歩いて入る / 次の層へ: 階段をのぼる演出
  async nextRoom(byStairs = false) { if (this.busy) return; this.busy = true; try { await this.nextRoom0(byStairs); } catch (e) { console.error('[nextRoom]', e); } this.busy = false; this.W.hero.lock = false; this.W.hero.a.mat.uniforms.uOpacity.value = 1; }
  private async nextRoom0(byStairs: boolean) { const H = this.W.hero;
    // 主を倒していない主の間からは、どんな経路でも先へ進ませない
    if (this.isGuardRoom() && this.floorPlan(this.run.floor).guard && !this.guardGone) { console.warn('[進行の見張り] 主が残っている', this.run); if (!this.W.enemies.some(e => e.boss)) { const g = this.floorPlan(this.run.floor).guard!; this.cleared = false; this.stairs = null; if (g === 'roof') this.restingHero(); else this.spawnGuard(g); } return; }
    H.lock = true; H.settle();
    const tx = 0, tz = byStairs ? this.W.room.z0 - 1 : this.W.room.z0 - 3; const x0 = H.x, z0 = H.z;
    await new Promise<void>(res => { let t = 0; const T = byStairs ? .55 : .32; const f = (tt: number, dt: number) => { if (t >= 999) return; t += dt; const k = Math.min(1, t / T); H.x = x0 + (tx - x0) * k; H.z = z0 + (tz - z0) * k; H.dir = 'b'; H.a.speed = 1; H.a.play(H.w.id + '|walk_b'); H.a.update(dt); H.a.place(H.x, byStairs ? k * 2.2 : 0, H.z, false); H.a.mat.uniforms.uOpacity.value = 1 - Math.max(0, k - .5) * 2; if (k >= 1 && t < 99) { t = 999; res(); } }; this.W.room.anim.push(f); });
    this.run.room++; let newFloor = false;
    if (this.run.room >= this.run.rooms) { this.run.room = 0; this.run.floor++; newFloor = true; if (this.run.kind === 'tower') Save.d.bestFloor = Math.max(Save.d.bestFloor, Math.min(100, this.run.floor)); Save.write(); this.petGrow(); }
    const go = async () => { this.stairs = null; await this.buildTowerRoom(); H.a.mat.uniforms.uOpacity.value = 1; };
    let big = false; if (newFloor) { const f = this.run.floor, A = this.biomeOf(f - 1), B = this.biomeOf(f); big = A.id !== B.id || (this.run.kind === 'tower' && f === 101); await this.ascent().play({ fromB: A.id, toB: B.id, from: this.floorLabel(f - 1), to: this.floorLabel(f), list: [f + 1, f, f - 1, f - 2].map(n => n < 1 || (this.run.kind === 'tower' && n > 101) ? '' : this.floorLabel(n)), stage: this.run.kind === 'tower' && f > 100 ? '頂' : B.name, big, mid: go }); } else await this.ui.slide(go);
    // 手前から歩いて入る
    const R = this.W.room; H.x = 0; H.z = R.z1 + 1.5; H.lock = true; await new Promise<void>(res => { let t = 0; const f = (tt: number, dt: number) => { if (t >= 999) return; /* 歩き終えたら二度と位置を動かさない */ t += dt; const k = Math.min(1, t / .28); H.z = R.z1 + 1.5 - 3 * k; H.dir = 'b'; H.a.speed = 1; H.a.play(H.w.id + '|walk_b'); H.a.update(dt); H.a.place(H.x, 0, H.z, false); if (k >= 1 && t < 99) { t = 999; res(); } }; R.anim.push(f); });
    H.settle(); H.lock = false; if (newFloor && !big) this.floorBanner();
  }
  floorLabelOf(r: any) { return r.kind === 'basement' ? `地下${r.floor}層` : r.kind === 'endless' ? `果てなき${r.floor}層` : r.floor > 100 ? '頂' : `第${r.floor}層`; }
  floorLabel(fl: number) { const k = this.run.kind; return k === 'basement' ? `地下${fl}層` : k === 'endless' ? `果てなき${fl}層` : fl > 100 ? '頂' : `第${fl}層`; }
  // ペットは層ごとに自分で育ち、5層で3つの道のどれかを選ぶ(戦い方で決まる)
  petGrow() { if (!this.pet) return; this.petLv++; const p = this.pet; if (this.petBranch < 0 && this.petLv >= 4) { const M = this.W.memory; const hurtMuch = this.W.hero.hp < this.W.hero.maxHp * .5; let b = M.far > M.near ? 1 : 0; if (hurtMuch) b = 2; if (Math.random() < .25) b = (Math.random() * 3) | 0; this.petBranch = b; this.ui.banner(`${p.name}が育った`, `「${p.branches[b]}」の道へ`); this.fx.pillar(this.petX, this.petZ, new THREE.Color(p.col).getHex()); Sfx.play('unlock'); }
    else if (this.petLv % 10 === 0) this.ui.toast(`${p.name}の力が強くなった (Lv.${this.petLv + 1})`); }
  onDead() { setTimeout(async () => { const k = this.run.kind; this.ui.banner('力尽きた', `${k === 'basement' ? '地下' : k === 'endless' ? '果てなき' : '第'}${this.run.floor}層まで到達`); const M = this.W.memory, S = Save.d.mem; S.dodge = S.dodge * .7 + Math.min(1, M.dodgeRate) * .3; S.far = S.far * .7 + M.far * .3; S.near = S.near * .7 + M.near * .3; S.runs++;
    if (k === 'tower') Save.d.bestFloor = Math.max(Save.d.bestFloor, this.run.floor); if (k === 'basement') Save.d.bestBase = Math.max(Save.d.bestBase, this.run.floor); if (k === 'endless') Save.d.bestEndless = Math.max(Save.d.bestEndless, this.run.floor); Save.write(); setTimeout(() => this.endRun('敗北'), 2200); }, 600); }
  exReady = false;
  async loadExHero() { if (Assets.sheets.exhero) return; if (Assets.emeta.exhero) return Assets.sheet('exhero'); await Assets.atlas('exhero', 'exhero').catch(() => { }); }
  // 星脈の回路の中央の舞台(はじめて開いたときに作り、使い回す)
  titleS: TitleScene | null = null; stage: Stage | null = null; getStage() { return this.stage ||= new Stage(this); }
  // ---------- 毎フレーム ----------
  frame(dt: number) {
    const W = this.W; if (!W) return; /* 縦向きの間は案内だけを出して止める */ if (document.body.classList.contains('portrait') && !(window as any).__pv) { if (!this.tall) { this.tall = true; Input.releaseAll(); } Input.endFrame(); return; } this.tall = false; if ((window as any).__pv) { this.R.render(); Input.endFrame(); return; } let gdt = dt;
    if (this.fx.hitstop > 0) { this.fx.hitstop -= dt; gdt = dt * .08; }
    if (this.slowmo > 0) { this.slowmo -= dt; gdt *= .22; } if (this.mode === 'tower' && !this.paused) this.W.combat.tick(gdt); else if (this.mode === 'train' && this.dps?.on) this.W.combat.tick(gdt); if ((W as any).test) gdt *= (W as any).test.slow;
    const blocked = this.ui.modal || this.ui.dlgOpen || this.treeOpen || this.busy || this.loading > 0;
    // 選ぶ画面・会話・移動中は、戦いの操作ボタンを出さない(武器えらびや回路の舞台を映している間も同じ)
    if (blocked !== this.uiOn) { this.uiOn = blocked; document.body.classList.toggle('uion', blocked); if (blocked) { Input.releaseAll(); this.ui.prompt(null); } else dispatchEvent(new Event('t2resume')); }
    if (this.stage?.on) { this.stage.update(dt, this.stage.shiftX); this.R.hd.uniforms.uFocus.value = .5; this.R.render(); Input.endFrame(); return; }
    if (this.titleS && this.mode !== 'title') { this.titleS.close(); this.titleS = null; }
    if (this.mode === 'title' && this.titleS) { this.titleS.update(dt); this.R.hd.uniforms.uFocus.value = .42; this.R.render(); Input.endFrame(); return; }
    if (this.mode === 'title') { this.titleT += dt; const a = this.titleT * .12; this.R.camTarget.set(Math.sin(a) * 3, 0, -6); this.R.cam.position.set(Math.sin(a) * 8, 4.6, 1 + Math.cos(a) * 2); this.R.cam.lookAt(0, 3.4, -12); for (const f of W.room.anim) f(this.titleT, dt); W.time += dt; for (const e of W.enemies) e.update(dt); this.fx.update(dt); this.R.render(); Input.endFrame(); return; }
    Input.tick(dt); if (blocked || this.paused) Input.clearBuf(); W.hero.lock = blocked; let used = false; /* 同じ瞬間に二つの画面を開かない */ if (!blocked) {
      if (Input.hit('Escape', Input.K.menu, 'menu')) { used = true; this.ui.settings({ inRun: this.mode === 'tower' && !this.busy, onSuspend: () => this.suspendRun(), onAbandon: () => this.abandonRun(), onHistory: () => showHistory((Save.d as any).hist || []), onTut: this.mode === 'tower' ? undefined : () => this.askTutorial(), weapons: this.mode === 'lobby' || this.mode === 'train', onWeapon: id => this.W.hero.setWeapon(id), owned: ownedWeapons(Save.d.weapons).map(w => w.id), onTitle: () => location.reload(), onPets: () => this.ui.petList(Save.d.petsMet), onDex: () => this.ui.dex(Assets.roster) }); }
      else if (Input.hit(Input.K.tree, 'treeBtn')) { used = true; this.openStar(); }
    }
    // 攻撃ボタンでも調べられる(近くに敵がいないとき)
    if (!blocked && !used && W.hero.state === 'free' && Input.attackHit()) { let best: Spot | null = null, bd = 1e9; for (const s of this.spots) { const dd = Math.hypot(W.hero.x - s.x, W.hero.z - s.z); if ((!s.when || s.when()) && dd < s.r && dd < bd) { best = s; bd = dd; } }
      const foe = W.enemies.some(e => e.d.id !== 'dummy' && e.state !== 'dying' && Math.hypot(e.x - W.hero.x, e.z - W.hero.z) < 4.5); if (best && !foe) { used = true; Input.eatAttack(); Sfx.play('ui'); this.ui.prompt(null); best.act(); } }
    const held = blocked || this.paused; if (!held) W.update(gdt);
    if (!held && !W.skills.ougiOn) W.guard('boss', () => W.bossT.tick(gdt, this.mode === 'tower' && !this.busy)); if (!held) W.guard('run', () => { this.watchRun(gdt); this.updAug(gdt); });
    // 会話・演出中も部屋の動き(扉・炎・光)は止めない
    if (held) { W.time += dt; for (const f of W.room.anim) f(W.time, dt); }
    // 人形は倒れない
    // ペット
    if (this.party.list.length) W.guard('party', () => this.party.update(held ? 0 : gdt, (this.mode === 'tower' || this.mode === 'train') && !held));

    // 試練の判定
    if (this.trial && !this.trial.done && !held) { const T = this.trial; T.t += gdt; if (W.hero.hp < T.hp0) { T.hits++; T.hp0 = W.hero.hp; } if (W.hero.state === 'dodge') T.dodged = true; if (T.k.id === 'time' && T.t > 25) this.trialFail('時間切れ'); if (T.k.id === 'nohit' && T.hits >= 3) this.trialFail('3回攻撃を受けた'); if (T.k.id === 'nodash' && T.dodged) this.trialFail('回避を使った'); if (T.done && !this.cleared) { /* 失敗しても戦闘は続く */ } }
    // 調べる
    let near: Spot | null = null, nd = 1e9; if (!blocked) for (const s of this.spots) { const dd = Math.hypot(W.hero.x - s.x, W.hero.z - s.z); if ((!s.when || s.when()) && dd < s.r && dd < nd) { near = s; nd = dd; } }
    if (W.room.door?.heavy) W.room.door.heavy.near(Math.hypot(W.hero.x - W.room.door.x, W.hero.z - W.room.door.z));
    if (this.mode === 'tower' && !held && !W.skills.ougiOn && W.hero.state !== 'dead' && W.room.door?.open && (W.room.door.heavy ? W.room.door.heavy.passable : true) && !this.busy && (this.cleared || this.trial === null) && Math.hypot(W.hero.x - W.room.door.x, W.hero.z - W.room.door.z) < 1.3) this.nextRoom();
    if (this.mode === 'tower' && !held && !W.skills.ougiOn && W.hero.state !== 'dead' && this.stairs && !this.busy && Math.abs(W.hero.x - this.stairs.x) < 1.5 && Math.abs(W.hero.z - this.stairs.z) < 1.2) this.nextRoom(true);
    if (near && !blocked) { const p = this.R.toScreen(new THREE.Vector3(near.x, 2.6, near.z)); this.ui.prompt(near.label, p.x, p.y); if (!used && Input.hit(Input.K.act, 'act')) { Sfx.play('ui'); this.ui.prompt(null); near.act(); } } else this.ui.prompt(null);
    if (this.ui.touchC) { const foe2 = W.enemies.some(e => e.d.id !== 'dummy' && e.state !== 'dying' && Math.hypot(e.x - W.hero.x, e.z - W.hero.z) < 4.5); this.ui.touchC.setAct(!!near && !blocked && !foe2); }
    if (this.R.fixed?.pan && this.mode === 'tower') this.ui.updOff(W.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn').map(e => ({ ...this.R.toScreen(this.v1.set(e.x, 1, e.z)), boss: e.boss }))); else if (this.ui.hud) this.ui.updOff([]);
    // ボスの体力
    const b = W.enemies.find(e => e.boss && e.state !== 'rest' && e.state !== 'spawn'); if (b) this.ui.setBoss(b.d.name, b.hp / b.max);
    this.achT -= dt; if (this.achT <= 0) { this.achT = 1.5; Ach.check(a => this.ui.achToast(a)); }
    if (this.mode === 'train' && this.dps?.on) this.updDps(); if (Tutorial.cur && !this.paused && !this.ui.modal) Tutorial.cur.update(dt); if (this.ui.hud) { this.ui.updParty(this.party.list); this.ui.updHud(W.hero); this.ui.updSkills(W.skills, W.hero.w.id); }
    this.R.follow(W.hero.x, W.hero.z, dt); this.R.focusOn(W.hero.x, 1, W.hero.z, dt); if (this.fx.list.length) this.R.wake(6); this.fx.update(held ? dt : gdt, held && this.mode === 'tower'); this.R.render(); Input.endFrame();
  }
  uiOn = false; tall = false; v1 = new THREE.Vector3(); petCd = 0; dps: any = null; party!: Party;
  petAct(dt: number) { const W = this.W, p = this.pet!, b = this.petBranch, lv = 1 + this.petLv * .06; this.petCd -= dt; if (this.petCd > 0) return; const col = new THREE.Color(p.col).getHex(); const H = W.hero;
    const foes = W.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn' && e.d.id !== 'dummy'); const tgt = foes.sort((a, c) => Math.hypot(a.x - this.petX, a.z - this.petZ) - Math.hypot(c.x - this.petX, c.z - this.petZ))[0];
    const base = 7 * H.st.pet * lv * (1 + this.run.floor * .05);
    if (p.role === '攻撃') { if (!tgt) return; const dx = tgt.x - this.petX, dz = tgt.z - this.petZ, l = Math.hypot(dx, dz) || 1; const n = b === 2 ? 3 : 1; for (let i = 0; i < n; i++) { const a = Math.atan2(dz, dx) + (i - (n - 1) / 2) * .25; W.shoot(this.petX, this.petZ, Math.cos(a), Math.sin(a), 14, base * (b === 1 ? 1.9 : 1), col, true, b === 1 ? 2 : 1.2, b === 1); } this.petCd = b === 0 ? 0.9 : 1.6; }
    else if (p.role === '回復・守り') { if (b === 1 && p.id !== 'hotaru') { if (H.hp < H.maxHp * .35) { H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .3)); this.fx.pillar(H.x, H.z, 0x8affb0); this.petCd = 18; return; } }
      if (p.id === 'kame' || (p.id === 'hotaru' && b !== 2)) { H.petShield = Math.max(H.petShield, Math.round(10 * lv)); this.fx.sparks(H.x, 1.2, H.z, 0x8ad8ff, 8, 2); this.petCd = b === 0 ? 4 : 6; return; }
      if (H.hp < H.maxHp) { H.hp = Math.min(H.maxHp, H.hp + Math.round((b === 0 ? 3 : 5) * lv)); this.fx.sparks(H.x, 1.2, H.z, 0x8affb0, 8, 2); } this.petCd = b === 2 ? 2 : 3; }
    else if (p.role === '妨害') { if (!tgt) return; const targets = b === 2 ? foes.filter(e => Math.hypot(e.x - this.petX, e.z - this.petZ) < 6) : [tgt]; for (const e of targets) { if (p.id === 'yuki' || b === 0) e.slowT = 2.5; else e.rootT = 1.2; if (e.state === 'wind' && !e.boss && b === 1) { e.clearTeles(); e.state = 'stun'; e.t = 0; } this.fx.sparks(e.x, 1, e.z, col, 10, 3); } if (b === 2) this.fx.shock(this.petX, this.petZ, 6, col); this.petCd = b === 2 ? 4.5 : 2.4; }
    else if (p.role === '引きつけ') { for (const e of foes) if (Math.hypot(e.x - this.petX, e.z - this.petZ) < (b === 0 ? 7 : 5)) { e.gcd = Math.max(e.gcd, .6); if (b === 2) e.hit(Math.round(base * .6), false, 0, 0); } this.fx.shock(this.petX, this.petZ, b === 0 ? 3.5 : 2.5, col); if (b === 1) H.petShield = Math.max(H.petShield, Math.round(6 * lv)); this.petCd = 3.2; }
    else { if (p.id === 'piyo') { H.buffT = 4; H.buffAtk = b === 0 ? .25 : b === 2 ? .15 : 0; if (b === 1) H.sts.haste = 4; this.fx.sparks(H.x, 1.6, H.z, col, 10, 2); this.petCd = 5; } else { this.fx.sparks(this.petX, .8, this.petZ, col, 6, 2); this.petCd = 4; } } }
}
