import * as THREE from 'three';
import { Renderer } from '../engine/renderer';
import { FX } from '../engine/fx';
import { Assets } from '../engine/assets';
import { Input } from '../engine/input';
import { buildRoom, pillar, portal, Room, wallMat } from '../engine/field';
import { buildLobbyScene, buildTrainScene, TowerDoor, TrainParts } from './lobby';
import { Sfx, Bgm } from '../engine/audio';
import { Actor } from '../engine/sprite';
import { dummySheet } from '../engine/paint';
import { UI } from '../ui/ui';
import { openTree } from '../ui/tree';
import { World, Hero, Enemy } from './world';
import { PETS, PetDef, WEAPONS, NEW_WEAPONS, ownedWeapons } from './data';
import { decorate } from './decor';
import { Save } from './save';
import { Platform } from '../platform';

interface Spot { x: number; z: number; r: number; label: string; act: () => void; when?: () => boolean; }
export class Game {
  R!: Renderer; fx!: FX; ui = new UI(); W!: World; mode: 'boot' | 'title' | 'lobby' | 'train' | 'tower' = 'boot'; spots: Spot[] = []; floor = 1; roomIdx = 0; roomsPer = 2; cleared = false; busy = false; treeOpen = false; paused = false; pet: PetDef | null = null; petA: Actor | null = null; petX = 0; petZ = 0; petT = 0; trial: any = null; titleT = 0; dummySh: any; trophyMeshes: THREE.Mesh[] = [];
  async boot() {
    Input.init(); Save.load();
    const load = document.createElement('div'); load.className = 'title'; load.innerHTML = `<div class="press" style="animation:none">読み込み中… <span id="ldp">0</span>%</div>`; document.body.appendChild(load);
    await Assets.init(p => { (document.getElementById('ldp') as HTMLElement).textContent = String(Math.round(p * 100)); }); load.remove();
    this.R = new Renderer(document.getElementById('view') as HTMLCanvasElement); this.fx = new FX(this.R); this.W = new World(this.R, this.fx, this.ui);
    const vg = document.createElement('div'); vg.className = 'vignette'; document.body.appendChild(vg);
    this.dummySh = dummySheet();
    this.W.onKillCb = (e) => this.onKill(e); this.W.onHeroDeadCb = () => this.onDead();
    this.buildLobby(); this.W.hero = new Hero(this.W); this.W.hero.x = 0; this.W.hero.z = 4; this.W.hero.lock = true; this.W.hero.a.place(0, 0, 4, false);
    this.mode = 'title'; this.ui.title(() => this.enterLobby(true));
    let last = performance.now(); const loop = (now: number) => { const dt = Math.min(.05, (now - last) / 1000); last = now; this.frame(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
  // ---------- 拠点ロビー ----------
  lobbyDoor: TowerDoor | null = null; guideA: Actor | null = null;
  buildLobby() {
    this.W.clearEntities(); if (this.W.room) this.R.scene.remove(this.W.room.group); this.spots = [];
    const trophies = [Save.d.runs > 0, Save.d.bestFloor >= 10, Save.d.bestFloor >= 50, Save.d.hasKey, Save.d.roofClear, Save.d.bestBase >= 50, Save.d.bestBase >= 100, Save.d.bestEndless >= 30, Save.d.kills >= 1000];
    const P = buildLobbyScene(this.fx, { firstClear: Save.d.firstClear, hasKey: Save.d.hasKey, trophies }); const R = P.R; this.W.room = R; this.R.scene.add(R.group); this.R.scene.fog = new THREE.Fog(0x0b0a18, 60, 120); this.lobbyDoor = P.door; this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 5); this.guideA = P.guide;
    this.spots.push({ x: 0, z: R.z0 + 3.4, r: 2.8, label: '塔へ挑む', act: () => this.askEnter() });
    this.spots.push({ x: 10.6, z: -2.8, r: 1.9, label: 'エンドレスの門', act: async () => { if (!Save.d.firstClear) { this.ui.dialog('封じられた門', ['石の輪は地に落ち、鎖で縛られている。', '一度でも塔に挑めば、この門は目を覚ますらしい。']); return; } const c = await this.ui.dialog('エンドレスの門', ['石の輪が静かに回り、終わりのない塔へ続く渦が開いている。', `5層ごとにテーマが変わり、敵はどこまでも強くなる。最高記録: ${Save.d.bestEndless}層`, '渦に飛びこむ?'], ['飛びこむ', 'やめておく']); if (c === 0) this.enterTower('endless'); } });
    this.spots.push({ x: -10.5, z: -1.2, r: 1.9, label: '地下への階段', act: async () => { if (!Save.d.hasKey) { this.ui.dialog('封じられた階段', ['鉄格子の上で、紫の封印がゆっくり回っている。', '塔の頂、第100層の王が「マスターキー」を持っているらしい。']); return; } const c = await this.ui.dialog('地下への階段', ['封印は解けている。冷たい風が下から吹き上がってくる。', `地下は塔の影。敵は見慣れた姿でも、ずっと強い。最高記録: 地下${Save.d.bestBase}層`, '地下へ降りる?'], ['降りる', 'やめておく']); if (c === 0) this.enterTower('basement'); } });
    this.spots.push({ x: 14.6, z: 2.4, r: 2.6, label: 'トロフィー', act: () => this.ui.dialog('トロフィー棚', [`到達した最高の層: 第${Save.d.bestFloor}層 / 挑戦した回数: ${Save.d.runs}回 / 倒した敵: ${Save.d.kills}体`, `集めたトロフィー: ${trophies.filter(Boolean).length} / ${trophies.length}`, `地下の最高: 地下${Save.d.bestBase}層 / エンドレスの最高: ${Save.d.bestEndless}層`, '金色に輝く杯が増えるほど、塔はあなたを覚えていく。']) });
    this.spots.push({ x: -4.4, z: -1.2, r: 1.75, label: '案内人ミルラ', act: () => this.talkGuide() });
  }
  // ---------- 訓練場(案内人に連れて行ってもらう) ----------
  trainRacks: TrainParts['racks'] = [];
  buildTraining() {
    this.W.clearEntities(); if (this.W.room) this.R.scene.remove(this.W.room.group); this.spots = [];
    const names: Record<string, string> = {}; for (const w of WEAPONS) names[w.id] = w.name;
    const P = buildTrainScene(this.fx, names, ownedWeapons(Save.d.weapons).map(w => w.id)); const R = P.R; this.W.room = R; this.R.scene.add(R.group); this.guideA = P.guide; R.anim.push((t) => { for (const r of P.racks) { const on = this.W.hero.w.id === r.id; r.light.intensity = on ? 9 + Math.sin(t * 4) * 2 : 2.5; r.light.color.set(on ? 0xfff0b0 : 0xffd8a0); r.g.position.y = .15 + (on ? .08 + Math.sin(t * 2.4) * .05 : 0); } }); this.trainRacks = P.racks; this.R.scene.fog = new THREE.Fog(0x0b0a18, 60, 120); this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 4);
    for (const [x, z] of [[-7.6, -1.8], [-4.4, -3.4], [-6.8, -5.0]]) { const d = new Enemy(this.W, { id: 'dummy', name: '訓練の的', sheet: 'dummy', hp: 99999, atk: 0, spd: 0, r: .55, scale: .82, ai: 'static', moves: [], col: 0xffe0a0, sp: 0 } as any, x, z); this.W.enemies.push(d); R.cols.push({ x0: x - .4, x1: x + .4, z0: z - .3, z1: z + .3 }); }
    for (const r of P.racks) this.spots.push({ x: r.x, z: r.z + .5, r: 1.5, label: (names[r.id] || r.id) + 'を持つ', when: () => this.W.hero.w.id !== r.id, act: () => { this.W.hero.setWeapon(r.id); this.fx.pillar(this.W.hero.x, this.W.hero.z, this.W.hero.w.col); Sfx.play('unlock'); this.ui.toast(`${names[r.id]} に持ち替えた`); } });
    this.spots.push({ x: R.x0 + 2.6, z: -.7, r: 1.75, label: '案内人ミルラ', act: () => this.talkGuideTrain() });
    this.spots.push({ x: R.x0 + .4, z: 1.5, r: 1.7, label: '拠点へ戻る', act: () => this.enterLobby() });
  }
  async talkGuideTrain() { const c = await this.ui.dialog('案内人ミルラ', ['ここは訓練場。人形は何度でも起き上がるよ。', '奥の棚に近づけば、武器を持ち替えられる。溜め攻撃も試してみて。'], ['拠点に戻る', 'もう少し練習する']); if (c === 0) this.enterLobby(); }
  enterTraining() { this.ui.wipe(() => { this.mode = 'train'; this.buildTraining(); const H = this.W.hero; H.x = this.W.room.x0 + 2.4; H.z = 1.5; H.state = 'free'; H.lock = false; this.R.follow(H.x, H.z, 1, true); this.ui.setFloor('訓練場', '武器を試す場所'); }).then(() => this.ui.banner('訓練場', 'TRAINING GROUND')); }
  async talkGuide() {
    const c = await this.ui.dialog('案内人ミルラ', ['ようこそ、ひまつぶしの塔へ。わたしはミルラ。', '何を聞きたい?'], ['訓練場へ連れて行って', '遊び方', '武器のこと', '強化ツリー', 'お供ペット', 'なんでもない']);
    if (c === 0) { await this.ui.dialog('案内人ミルラ', ['いいよ。ランタンについてきて。']); this.enterTraining(); return; }
    const T: string[][] = [[Platform.mobile ? '左側をなぞると歩ける。右下の大きなボタンで攻撃、長押しで溜め攻撃。' : 'WASDで歩いて、Jかクリックで攻撃。長押しすると溜め攻撃になる。', Platform.mobile ? '「回避」で素早く身をかわせる。かわしている間は攻撃が当たらない。' : 'Spaceで回避。かわしている間は攻撃が当たらない。', '部屋の敵を全部倒すと、奥の門が開く。'],
      ['最初から使える武器は、剣・双短剣・槍・弓・機巧・大鎚・杖・筆の8つ。', '塔を登るほど、新しい武器が見つかるはず。', '訓練場の棚で持ち替えて、人形で試してみて。わたしに声をかければ連れて行くよ。'],
      ['敵を倒すと「強化ポイント」が貯まる。', Platform.mobile ? '右上の✦で強化ツリーを開いて、光る線をたどって力を広げよう。' : 'Tabで強化ツリーを開いて、光る線をたどって力を広げよう。'],
      ['塔に入るとき、お供のペットが一匹ついてくる。', 'どの子が来るかは塔が決める。登るほど、その子は自分で強くなっていく。', 'ペットは全部で12匹。いつか全員に会えるといいね。']];
    if (c >= 1 && c < 5) await this.ui.dialog('案内人ミルラ', T[c - 1]);
  }
  async askEnter() { const c = await this.ui.dialog('塔の入口', ['重い扉の向こうに、果てしない階段が続いている。', '塔に挑む?'], ['挑む', 'まだ準備する']); if (c !== 0) return; this.busy = true; Sfx.play('door'); this.R.shake = .25; await new Promise<void>(res => this.lobbyDoor ? this.lobbyDoor.open(res) : res()); this.busy = false; this.enterTower(); }
  enterLobby(fromTitle = false) {
    this.ui.wipe(() => { this.mode = 'lobby'; this.buildLobby(); const H = this.W.hero; H.x = 0; H.z = 4; H.state = 'free'; H.hp = H.maxHp; H.lock = false; H.refresh(); if (!this.ui.hud) this.ui.makeHud(); this.ui.hud.style.display = ''; this.ui.setFloor('拠点ロビー', '塔の入口'); this.ui.setBoss(null); this.setPet(null); this.R.follow(H.x, H.z, 1, true); Bgm.play('lobby'); }).then(() => { if (fromTitle) this.ui.banner('拠点ロビー', 'THE ENTRANCE HALL'); });
  }
  // ---------- 塔(通常・地下・エンドレス・屋上) ----------
  run = { kind: 'tower' as 'tower' | 'basement' | 'endless', floor: 1, room: 0, rooms: 3 };
  get RS() { return Assets.roster; }
  biomeOf(fl: number) { const R = this.RS; if (this.run.kind === 'endless') return R.biomes[(Math.floor((fl - 1) / 5)) % 12]; if (this.run.kind === 'basement') return R.biomes.find((b: any) => b.id === R.basement[fl].biome); if (fl > 100) return R.biomes.find((b: any) => b.id === 'throne'); return R.biomes.find((b: any) => b.id === R.floors[fl].biome); }
  floorPlan(fl: number): { rooms: { form: string; waves: string[][] }[]; guard: string | null } { const R = this.RS; if (fl > 100 && this.run.kind === 'tower') return { rooms: [], guard: 'roof' };
    if (this.run.kind === 'basement') return R.basement[fl]; if (this.run.kind === 'tower') return R.floors[fl];
    // エンドレス: テーマの敵と主をくじ引きで
    const B = this.biomeOf(fl); const pool = Object.values(R.enemies).filter((e: any) => !e.boss && !e.basement && e.id.startsWith(B.id + '_')) as any[]; const bosses = Object.values(R.enemies).filter((e: any) => e.boss && !e.basement && e.id !== 'roof' && e.id !== 'g100') as any[];
    const rr = (n: number) => pool[(Math.random() * pool.length) | 0]?.id; const n = Math.min(10, 4 + Math.floor(fl / 6));
    return { rooms: [0, 1].map(() => ({ form: ['line', 'circle', 'pincer', 'wedge', 'scatter', 'guard'][(Math.random() * 6) | 0], waves: [Array.from({ length: n }, rr), Array.from({ length: Math.max(2, n - 2) }, rr)] })), guard: fl % 5 === 0 ? bosses[(Math.random() * bosses.length) | 0].id : null }; }
  edef(id: string) { return this.RS.enemies[id]; }
  async enterTower(kind: 'tower' | 'basement' | 'endless' = 'tower') {
    const p = PETS[(Math.random() * PETS.length) | 0]; Save.d.pet = p.id; Save.d.runs++; Save.d.firstClear = true; if (!Save.d.petsMet.includes(p.id)) Save.d.petsMet.push(p.id); Save.write();
    await this.ui.petCard(p); this.run = { kind, floor: 1, room: 0, rooms: 3 }; this.floor = 1; this.roomIdx = 0; this.W.hero.refresh(); this.W.hero.hp = this.W.hero.maxHp; this.petLv = 0; this.petBranch = -1;
    // 塔の記憶: これまでの戦い方を敵が覚えている
    const M = Save.d.mem; this.W.memory = { dodges: 0, hits: 0, dodgeRate: M.dodge * .6, ranged: false, far: M.far * .3, near: M.near * .3 };
    await this.ui.wipe(async () => { this.mode = 'tower'; this.setPet(p); await this.buildTowerRoom(); });
    this.floorBanner(); }
  floorBanner() { const B = this.biomeOf(this.run.floor); const k = this.run.kind; const t = k === 'basement' ? `地下${this.run.floor}層` : k === 'endless' ? `果てなき${this.run.floor}層` : this.run.floor > 100 ? '屋上' : `第${this.run.floor}層`; this.ui.banner(t, B.name); }
  setPet(p: PetDef | null) { this.pet = p; this.ui.setPet(p); if (this.petA) { this.petA.dispose(); this.petA = null; } if (p) { this.petA = new Actor(Assets.sheets['pet_' + p.id], this.R.scene, .82); this.petA.play('walk'); this.petX = this.W.hero.x - 1; this.petZ = this.W.hero.z; } }
  isGuardRoom() { return this.run.room === this.run.rooms - 1; }
  async buildTowerRoom() {
    const fl = this.run.floor, B = this.biomeOf(fl), plan = this.floorPlan(fl); const guardId = this.isGuardRoom() ? plan.guard : null; const roof = fl > 100 && this.run.kind === 'tower';
    if (!plan.rooms.length) this.run.room = this.run.rooms - 1;
    // その層で使う絵を先に読み込む
    const ids = new Set<string>(); for (const r of plan.rooms) for (const w of r.waves) for (const id of w) ids.add(id); if (plan.guard) ids.add(plan.guard);
    const sheets = [...ids].map(id => this.edef(id)?.sheet).filter(Boolean) as string[]; for (const id of ids) for (const m of this.edef(id)?.moves || []) if (m.kind === 'summon' && m.type) { const sd = this.summonDefOf(m.type); if (sd) sheets.push(sd.sheet); }
    await Promise.all([Assets.field(roof ? 'b_throne' : B.field), Assets.sheetsFor(sheets), roof ? this.loadExHero() : Promise.resolve()]);
    this.W.clearEntities(); this.R.scene.remove(this.W.room.group); this.spots = []; this.cleared = false; this.trial = null; this.waveIdx = 0;
    const big = !!guardId; const w = big ? 34 : 26 + ((Math.random() * 3) | 0) * 2, d = big ? 22 : 16 + ((Math.random() * 2) | 0) * 2;
    const shadow = this.run.kind === 'basement';
    const R = buildRoom(w, d, { noWalls: roof, set: roof ? 'b_throne' : B.field, tint: shadow ? 0x9a90c8 : B.tint, amb: (B.amb ?? .7) * (shadow ? .7 : 1), shadow: true, nscale: 2.2, torches: roof ? [] : undefined }); this.W.room = R; this.R.scene.add(R.group);
    for (const L of R.lights) L.color.set(shadow ? 0x9a7aff : B.torch);
    this.R.fitRoom(R.x0, R.x1, R.z0, R.z1, 4); this.R.scene.fog = new THREE.Fog(B.fog, 60, 120); this.R.scene.background = new THREE.Color(B.fog);
    decorate(R, B.id, this.fx, big, roof);
    if (!big && Math.random() < .7) { const n = (Math.random() * 3) | 0; for (let i = 0; i < n; i++) pillar(R, (Math.random() - .5) * (w - 10), R.z0 + 3 + Math.random() * (d - 9), .55); }
    const door = portal(R, 0, R.z0 + .7, 3.4, 4.4, 0x1a0a3a, shadow ? 0x9a5aff : 0xa88bff, false); R.door = { x: 0, z: R.z0 + 1.6, open: false, mesh: door.group as any, mat: door.mat };
    const H = this.W.hero; H.x = 0; H.z = R.z1 - 1.5; H.state = 'free'; this.R.follow(H.x, H.z, 1, true); this.petX = H.x - 1; this.petZ = H.z;
    // 階層の強さ(エンドレスは青天井)
    this.W.floor = fl; this.floor = fl; this.W.endless = this.run.kind === 'endless' ? fl : 0;
    this.W.summonDef = (base: string) => this.summonDefOf(base);
    const tl = this.run.kind === 'basement' ? `地下${fl}層` : this.run.kind === 'endless' ? `果てなき${fl}層` : roof ? '屋上' : `第${fl}層`;
    this.ui.setFloor(tl, `${roof ? '天つ風の頂' : B.name}　・　${big ? '主の間' : `部屋 ${this.run.room + 1} / ${this.run.rooms - 1}`}`); this.ui.setBoss(null);
    Bgm.play(big ? (roof ? 'final' : fl === 100 || (this.run.kind === 'basement' && fl === 100) ? 'final' : 'boss') : (B.bgm || 'dungeon'));
    if (big) { setTimeout(() => this.spawnGuard(guardId!), 900); return; }
    if (this.run.room > 0 && Math.random() < .3) { this.makeTrial(R); return; }
    setTimeout(() => this.spawnWave(), 700);
  }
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
    const list = room.waves[this.waveIdx] || []; this.W.formMode = room.form === 'pincer' || room.form === 'circle';
    if (this.waveIdx > 0) this.ui.toast(`第${this.waveIdx + 1}波`);
    list.forEach((id, i) => setTimeout(() => { if (this.mode !== 'tower') return; const d = this.edef(id); if (!d) { this.waveLeft--; return; } const [x, z] = this.formPos(room.form, list.length, i); this.W.enemies.push(new Enemy(this.W, d, x, z)); }, 300 + i * 220));
    this.waveLeft = list.length; }
  spawnGuard(id: string) { if (this.mode !== 'tower') return; const d = this.edef(id); const R = this.W.room; this.fx.flash(.4); this.R.shake = .6;
    this.W.enemies.push(new Enemy(this.W, d, 0, R.z0 + 6)); this.waveLeft = 1; this.ui.banner(d.name, this.run.floor > 100 ? '塔の頂に立つ者' : d.id === 'g100' ? '塔を治める者' : d.id === 'bg100' ? '塔の根に巣食うもの' : `${this.run.kind === 'basement' ? '地下' : '第'}${this.run.floor}層の主`); Sfx.play('slam'); }
  petLv = 0; petBranch = -1;
  // 試練の部屋: 真ん中の装置を起動すると戦闘。条件を満たせば報酬、失敗なら無し。無視して先へ進んでもよい。
  makeTrial(R: Room) {
    const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, .5, 8), wallMat(0xb8b0d8)); base.position.y = .25; g.add(base);
    const cry = new THREE.Mesh(new THREE.OctahedronGeometry(.6), new THREE.MeshStandardMaterial({ color: 0xffd25a, emissive: 0xaa6a10, metalness: .3, roughness: .2 })); cry.position.y = 1.6; g.add(cry);
    const L = new THREE.PointLight(0xffd25a, 8, 7, 1.6); L.position.y = 1.6; g.add(L); const cz = (R.z0 + R.z1) / 2; g.position.set(0, 0, cz); R.group.add(g); R.cols.push({ x0: -1.1, x1: 1.1, z0: cz - 1.1, z1: cz + 1.1 });
    R.anim.push(t => { cry.rotation.y = t * 1.5; cry.position.y = 1.6 + Math.sin(t * 2) * .15; });
    const kinds = [{ id: 'time', name: '制限時間', desc: '25秒以内に全ての敵を倒す' }, { id: 'nohit', name: '無傷の誓い', desc: '攻撃を3回受ける前に全ての敵を倒す' }, { id: 'nodash', name: '不動の構え', desc: '回避を使わずに全ての敵を倒す' }];
    const k = kinds[(Math.random() * kinds.length) | 0];
    this.openDoor(true); this.ui.toast('試練の部屋');
    this.spots.push({ x: 0, z: cz + 1.9, r: 1.8, label: '試練の装置を起動', when: () => !this.trial, act: async () => { const c = await this.ui.dialog('試練の装置', [`試練「${k.name}」 ― ${k.desc}。`, '成功すれば大きな報酬。失敗すれば何も得られない。', '起動する?'], ['起動する', 'やめておく']); if (c !== 0) return;
      this.trial = { k, t: 0, hits: 0, dodges: 0, hp0: this.W.hero.hp, done: false }; this.closeDoor(); cry.material.color.set(0xff5a5a); L.color.set(0xff5a5a); this.fx.pillar(0, cz, 0xff5a5a); Sfx.play('slam');
      this.waveIdx = 1; this.spawnWave(); this.ui.banner(k.name, k.desc); } });
  }
  trialFail(msg: string) { if (!this.trial || this.trial.done) return; this.trial.done = true; this.ui.banner('試練 失敗', msg); Sfx.play('hurt'); }
  openDoor(silent = false) { const D = this.W.room.door; if (!D || D.open) return; D.open = true; D.mat.uniforms.uOn.value = 1; if (!silent) { this.fx.pillar(D.x, D.z - .6, 0xa88bff); Sfx.play('door'); this.ui.toast('奥の門が開いた'); } }
  closeDoor() { const D = this.W.room.door; if (!D) return; D.open = false; D.mat.uniforms.uOn.value = 0; }
  onKill(e: Enemy) {
    if (e.d.id === 'dummy') return; Save.d.kills++; const gain = Math.max(1, Math.round(e.d.sp * this.W.hero.st.sp * (this.pet?.id === 'kogane' && this.petBranch === 0 ? 1.3 : 1))); Save.d.sp += gain; Save.write();
    if (this.mode !== 'tower') return; if (e.parentSummon) return; this.waveLeft--;
    if (e.boss && this.isGuardRoom()) { this.W.enemies.forEach(x => { if (x !== e && x.state !== 'dying') x.die(); }); this.ui.setBoss(null); setTimeout(() => this.guardDown(e), 1300); return; }
    const alive = this.W.enemies.filter(x => x.state !== 'dying' && x !== e && !x.parentSummon).length;
    if (alive === 0 && this.waveLeft <= 0 && !this.cleared) { const plan = this.floorPlan(this.run.floor); const room = plan.rooms[this.run.room]; if (!this.trial && room && this.waveIdx < room.waves.length - 1) { this.waveIdx++; setTimeout(() => this.spawnWave(), 900); } else setTimeout(() => this.roomClear(), 600); }
  }
  // 層の主を倒した: ごほうび(武器・鍵・回復)と次の層へ
  async guardDown(e: Enemy) {
    const fl = this.run.floor, H = this.W.hero; this.cleared = true; this.fx.flash(.6); Bgm.play(this.biomeOf(fl).bgm || 'dungeon');
    H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .35)); const bonus = Math.round(10 + fl * 2); Save.d.sp += bonus;
    const lines = [`${e.d.name}を倒した！`, `強化ポイント +${bonus}・体力が回復した`];
    if (this.run.kind === 'tower') { const nw = NEW_WEAPONS.find(w => w.floor === fl && !Save.d.weapons.includes(w.id)); if (nw) { Save.d.weapons.push(nw.id); lines.push(`新しい武器「${nw.name}」を手に入れた！ 訓練場で持ち替えられる。`); }
      if (fl === 100 && !Save.d.hasKey) { Save.d.hasKey = true; lines.push('「マスターキー」を手に入れた。拠点の地下の封印を開けられる。', '玉座の奥に、屋上へ続く階段が現れた…'); }
      if (fl > 100) { Save.d.roofClear = true; if (!Save.d.weapons.includes('hero')) { Save.d.weapons.push('hero'); lines.push('元英雄が遺した「英雄剣」を受け継いだ。'); } } }
    if (this.run.kind === 'basement') Save.d.bestBase = Math.max(Save.d.bestBase, fl); if (this.run.kind === 'endless') Save.d.bestEndless = Math.max(Save.d.bestEndless, fl);
    Save.write(); this.ui.banner('撃破', e.d.name); await new Promise(r => setTimeout(r, 900)); await this.ui.dialog('ごほうび', lines);
    if (this.run.kind === 'tower' && fl > 100) { await this.ui.dialog('屋上', ['空に一番近い場所で、風だけが吹いている。', 'ひまつぶしの塔、制覇――。', '(地下の塔とエンドレスの門が、まだあなたを待っている)']); this.enterLobby(); return; }
    if ((this.run.kind === 'basement' && fl >= 100)) { await this.ui.dialog('地下100層', ['塔の根は静かになった。', '地下の塔、制覇。']); this.enterLobby(); return; }
    this.openDoor(); }
  roomClear() {
    if (this.cleared) return; this.cleared = true; const H = this.W.hero; if (H.st.regen) { H.hp = Math.min(H.maxHp, H.hp + H.st.regen); }
    if (this.trial && !this.trial.done) { this.trial.done = true; const bonus = 12 + this.floor * 3; Save.d.sp += bonus; H.hp = Math.min(H.maxHp, H.hp + 30); Save.write(); this.ui.banner('試練 達成', `強化ポイント +${bonus}・体力回復`); this.fx.pillar(H.x, H.z, 0xffd25a); Sfx.play('unlock'); }
    if (this.pet?.id === 'kogane' && this.petBranch === 1) { H.hp = Math.min(H.maxHp, H.hp + Math.round(H.maxHp * .1)); this.fx.sparks(H.x, 1.2, H.z, 0x9aff9a, 12, 3); }
    this.openDoor();
  }
  async nextRoom() {
    if (this.busy) return; this.busy = true; this.run.room++; let newFloor = false;
    if (this.run.room >= this.run.rooms) { this.run.room = 0; this.run.floor++; newFloor = true; if (this.run.kind === 'tower') Save.d.bestFloor = Math.max(Save.d.bestFloor, Math.min(100, this.run.floor)); Save.write(); this.petGrow(); }
    await this.ui.wipe(() => this.buildTowerRoom()); if (newFloor) this.floorBanner(); this.busy = false;
  }
  // ペットは層ごとに自分で育ち、5層で3つの道のどれかを選ぶ(戦い方で決まる)
  petGrow() { if (!this.pet) return; this.petLv++; const p = this.pet; if (this.petBranch < 0 && this.petLv >= 4) { const M = this.W.memory; const hurtMuch = this.W.hero.hp < this.W.hero.maxHp * .5; let b = M.far > M.near ? 1 : 0; if (hurtMuch) b = 2; if (Math.random() < .25) b = (Math.random() * 3) | 0; this.petBranch = b; this.ui.banner(`${p.name}が育った`, `「${p.branches[b]}」の道へ`); this.fx.pillar(this.petX, this.petZ, new THREE.Color(p.col).getHex()); Sfx.play('unlock'); }
    else if (this.petLv % 10 === 0) this.ui.toast(`${p.name}の力が強くなった (Lv.${this.petLv + 1})`); }
  onDead() { setTimeout(async () => { const k = this.run.kind; this.ui.banner('力尽きた', `${k === 'basement' ? '地下' : k === 'endless' ? '果てなき' : '第'}${this.run.floor}層まで到達`); const M = this.W.memory, S = Save.d.mem; S.dodge = S.dodge * .7 + Math.min(1, M.dodgeRate) * .3; S.far = S.far * .7 + M.far * .3; S.near = S.near * .7 + M.near * .3; S.runs++;
    if (k === 'tower') Save.d.bestFloor = Math.max(Save.d.bestFloor, this.run.floor); if (k === 'basement') Save.d.bestBase = Math.max(Save.d.bestBase, this.run.floor); if (k === 'endless') Save.d.bestEndless = Math.max(Save.d.bestEndless, this.run.floor); Save.write(); setTimeout(() => this.enterLobby(), 2200); }, 600); }
  exReady = false;
  async loadExHero() { if (Assets.sheets.exhero) return; await Assets.atlas('exhero', 'exhero').catch(() => { }); }
  // ---------- 毎フレーム ----------
  frame(dt: number) {
    const W = this.W; if (!W) return; let gdt = dt;
    if (this.fx.hitstop > 0) { this.fx.hitstop -= dt; gdt = dt * .08; }
    const blocked = this.ui.modal || this.ui.dlgOpen || this.treeOpen || this.busy;
    if (this.mode === 'title') { this.titleT += dt; const a = this.titleT * .12; this.R.camTarget.set(Math.sin(a) * 3, 0, -6); this.R.cam.position.set(Math.sin(a) * 8, 4.6, 1 + Math.cos(a) * 2); this.R.cam.lookAt(0, 3.4, -12); for (const f of W.room.anim) f(this.titleT, dt); W.time += dt; for (const e of W.enemies) e.update(dt); this.fx.update(dt); this.R.render(); Input.endFrame(); return; }
    W.hero.lock = blocked; if (!blocked) {
      if (Input.hit('Escape', 'menu')) { this.ui.settings({ weapons: this.mode === 'lobby' || this.mode === 'train', onWeapon: id => this.W.hero.setWeapon(id), owned: ownedWeapons(Save.d.weapons).map(w => w.id), onTitle: () => location.reload(), onPets: () => this.ui.petList(Save.d.petsMet), onDex: () => this.ui.dex(Assets.roster) }); }
      else if (Input.hit('Tab', 'treeBtn')) { this.treeOpen = true; openTree(() => this.W.hero.refresh(), () => { this.treeOpen = false; }); }
    }
    // 攻撃ボタンでも調べられる(近くに敵がいないとき)
    if (!blocked && W.hero.state === 'free' && Input.attackHit()) { let best: Spot | null = null, bd = 1e9; for (const s of this.spots) { const dd = Math.hypot(W.hero.x - s.x, W.hero.z - s.z); if ((!s.when || s.when()) && dd < s.r && dd < bd) { best = s; bd = dd; } }
      const foe = W.enemies.some(e => e.d.id !== 'dummy' && e.state !== 'dying' && Math.hypot(e.x - W.hero.x, e.z - W.hero.z) < 4.5); if (best && !foe) { Input.eatAttack(); Sfx.play('ui'); this.ui.prompt(null); best.act(); } }
    if (!blocked || this.mode === 'tower') W.update(blocked && this.mode !== 'tower' ? 0 : (blocked ? gdt * 0 : gdt));
    // 人形は倒れない
    // ペット
    if (this.petA && this.pet) { const H = W.hero; const tx = H.x - H.fx * 1.2 - .6, tz = H.z - H.fz * 1.2 + .4; const d = Math.hypot(tx - this.petX, tz - this.petZ); const k = Math.min(1, dt * 4); this.petX += (tx - this.petX) * k; this.petZ += (tz - this.petZ) * k; this.petT += dt; this.petA.play(d > .3 ? 'walk' : 'idle'); this.petA.update(dt); this.petA.place(this.petX, 0, this.petZ, tx < this.petX - .05);
      if (this.mode === 'tower' && !blocked) this.petAct(dt); }
    // 試練の判定
    if (this.trial && !this.trial.done) { const T = this.trial; T.t += dt; if (W.hero.hp < T.hp0) { T.hits++; T.hp0 = W.hero.hp; } if (W.hero.state === 'dodge') T.dodged = true; if (T.k.id === 'time' && T.t > 25) this.trialFail('時間切れ'); if (T.k.id === 'nohit' && T.hits >= 3) this.trialFail('3回攻撃を受けた'); if (T.k.id === 'nodash' && T.dodged) this.trialFail('回避を使った'); if (T.done && !this.cleared) { /* 失敗しても戦闘は続く */ } }
    // 調べる
    let near: Spot | null = null, nd = 1e9; if (!blocked) for (const s of this.spots) { const dd = Math.hypot(W.hero.x - s.x, W.hero.z - s.z); if ((!s.when || s.when()) && dd < s.r && dd < nd) { near = s; nd = dd; } }
    if (this.mode === 'tower' && W.room.door?.open && !this.busy && (this.cleared || this.trial === null) && Math.hypot(W.hero.x - W.room.door.x, W.hero.z - W.room.door.z) < 1.3) this.nextRoom();
    if (near && !blocked) { const p = this.R.toScreen(new THREE.Vector3(near.x, 2.6, near.z)); this.ui.prompt(near.label, p.x, p.y); if (Input.hit('KeyE', 'act')) { Sfx.play('ui'); this.ui.prompt(null); near.act(); } } else this.ui.prompt(null);
    // ボスの体力
    const b = W.enemies.find(e => e.boss); if (b) this.ui.setBoss(b.d.name, b.hp / b.max);
    if (this.ui.hud) this.ui.updHud(W.hero);
    this.R.follow(W.hero.x, W.hero.z, dt); this.fx.update(dt); this.R.render(); Input.endFrame();
  }
  petCd = 0;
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
