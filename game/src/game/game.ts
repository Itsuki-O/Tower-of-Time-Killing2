import * as THREE from 'three';
import { Renderer } from '../engine/renderer';
import { FX } from '../engine/fx';
import { Assets } from '../engine/assets';
import { Input } from '../engine/input';
import { buildRoom, pillar, portal, Room, wallMat } from '../engine/field';
import { Sfx, Bgm } from '../engine/audio';
import { Actor } from '../engine/sprite';
import { dummySheet, petSheet } from '../engine/paint';
import { UI } from '../ui/ui';
import { openTree } from '../ui/tree';
import { World, Hero, Enemy } from './world';
import { ENEMIES, WAVES, PETS, PetDef, EnemyDef } from './data';
import { Save } from './save';
import { Platform } from '../platform';

interface Spot { x: number; z: number; r: number; label: string; act: () => void; when?: () => boolean; }
export class Game {
  R!: Renderer; fx!: FX; ui = new UI(); W!: World; mode: 'boot' | 'title' | 'lobby' | 'tower' = 'boot'; spots: Spot[] = []; floor = 1; roomIdx = 0; roomsPer = 2; cleared = false; busy = false; treeOpen = false; paused = false; pet: PetDef | null = null; petA: Actor | null = null; petX = 0; petZ = 0; petT = 0; trial: any = null; titleT = 0; dummySh: any; trophyMeshes: THREE.Mesh[] = [];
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
  buildLobby() {
    this.W.clearEntities(); if (this.W.room) this.R.scene.remove(this.W.room.group); this.spots = [];
    const R = buildRoom(30, 20, { tint: 0xf4e8dc, wallTint: 0xe8dcd0, amb: .9, torches: [[-14, -12.2], [14, -12.2], [-6, -12.2], [6, -12.2]] }); this.W.room = R; this.R.scene.add(R.group); this.R.scene.fog = new THREE.Fog(0x0b0a18, 34, 80);
    // 赤い絨毯
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4, 15), new THREE.MeshStandardMaterial({ color: 0x8a1f2a, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .02, -4.5); R.group.add(rug);
    const rugB = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 15.4), new THREE.MeshStandardMaterial({ color: 0xc89a3a, roughness: .6, metalness: .4 })); rugB.rotation.x = -Math.PI / 2; rugB.position.set(0, .015, -4.5); R.group.add(rugB);
    // 塔の入口(正面)
    portal(R, 0, R.z0 + .7, 4.2, 5.2, 0x3a1a8a, 0xffc86a, true);
    this.spots.push({ x: 0, z: R.z0 + 1.8, r: 2.2, label: '塔へ挑む', act: () => this.askEnter() });
    // エンドレスの塔(右奥)
    const en = portal(R, 10, R.z0 + .7, 3, 4, 0x0a3a5a, 0x6ee7ff, Save.d.firstClear);
    this.spots.push({ x: 10, z: R.z0 + 1.8, r: 1.8, label: 'エンドレスの塔', act: () => { if (!Save.d.firstClear) this.ui.dialog('封じられた門', ['青い門は静かに閉ざされている。', '一度でも塔に挑めば、この門は開くらしい。']); else this.ui.dialog('エンドレスの塔', ['終わりのない塔へ続く門。', '(エンドレスモードは次の更新で遊べるようになります)']); } });
    // 地下への階段(左奥): マスターキーで開く
    const hole = new THREE.Mesh(new THREE.BoxGeometry(3.2, .2, 3.2), new THREE.MeshBasicMaterial({ color: 0x050308 })); hole.position.set(-10, -.05, R.z0 + 3); R.group.add(hole);
    for (let i = 0; i < 5; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(3, .2, .6), wallMat(0x8a8078)); st.position.set(-10, -.25 - i * .35, R.z0 + 1.9 + i * .55); R.group.add(st); }
    const grate = new THREE.Group(); const gm = new THREE.MeshStandardMaterial({ color: 0x4a4a52, metalness: .85, roughness: .35 }); for (let i = -3; i <= 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, 3.3), gm); b.position.set(-10 + i * .48, .12, R.z0 + 3); grate.add(b); const c = new THREE.Mesh(new THREE.BoxGeometry(3.3, .12, .12), gm); c.position.set(-10, .14, R.z0 + 3 + i * .48); grate.add(c); }
    const lock = new THREE.Mesh(new THREE.TorusGeometry(.32, .08, 8, 16), new THREE.MeshStandardMaterial({ color: 0xd0a040, metalness: .9, roughness: .3, emissive: 0x3a2000 })); lock.position.set(-10, .45, R.z0 + 3.2); lock.rotation.x = -.4; grate.add(lock); grate.visible = !Save.d.hasKey; R.group.add(grate); R.cols.push({ x0: -11.7, x1: -8.3, z0: R.z0 + 1.3, z1: R.z0 + 4.7 });
    this.spots.push({ x: -10, z: R.z0 + 5.2, r: 1.8, label: '地下への階段', act: () => { if (!Save.d.hasKey) this.ui.dialog('鉄格子', ['重い鉄格子と、金色の錠前で塞がれている。', '塔のどこかにある「マスターキー」があれば開けられそうだ。']); else this.ui.dialog('地下への階段', ['錠前は外れている。暗い階段が下へ続いている。', '(地下の塔は次の更新で遊べるようになります)']); } });
    // 訓練場(左): 人形
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 1 })); mat.rotation.x = -Math.PI / 2; mat.position.set(-10, .02, 2.5); R.group.add(mat);
    for (const [x, z] of [[-12, 1.5], [-9.5, 1], [-11, 3.8]]) { const d = new Enemy(this.W, { id: 'dummy', name: '訓練人形', sheet: '', hp: 99999, atk: 0, spd: 0, r: .55, ai: 'melee', range: 0, wind: 9, cd: 9e9, col: 0xffe0a0, sp: 0 } as EnemyDef, x, z, this.dummySh); this.W.enemies.push(d); }
    this.spots.push({ x: -10, z: 5.2, r: 1.6, label: '訓練場', act: () => this.ui.dialog('訓練場', ['人形は何度でも起き上がる。', '武器の動きや溜め攻撃をここで試せる。', '武器を替えるときは、入口の横の武器棚か、メニューから選ぼう。']) });
    // 武器棚(右手前)
    const rack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2, .5), new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: .7 })); rack.position.set(4.6, 1, R.z0 + .7); R.group.add(rack);
    for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.6, .08), new THREE.MeshStandardMaterial({ color: 0xd8e0f0, metalness: .9, roughness: .25 })); w.position.set(3.7 + i * .6, 1.1, R.z0 + 1.0); w.rotation.z = .1 * (i - 1.5); R.group.add(w); }
    R.cols.push({ x0: 3.2, x1: 6, z0: R.z0, z1: R.z0 + 1.1 });
    this.spots.push({ x: 4.6, z: R.z0 + 2.2, r: 1.5, label: '武器棚', act: () => this.ui.settings({ weapons: true, onWeapon: id => { this.W.hero.setWeapon(id); this.fx.pillar(this.W.hero.x, this.W.hero.z, this.W.hero.w.col); Sfx.play('unlock'); } }) });
    // トロフィー棚(右)
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1, 2.6, 5), new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: .6 })); shelf.position.set(R.x1 - .6, 1.3, -1); R.group.add(shelf); R.cols.push({ x0: R.x1 - 1.2, x1: R.x1, z0: -3.5, z1: 1.5 });
    this.trophyMeshes = [];
    const trophies = [Save.d.runs > 0, Save.d.bestFloor >= 5, Save.d.bestFloor >= 10, Save.d.kills >= 100, Save.d.firstClear && Save.d.bestFloor >= 100, Save.d.hasKey];
    trophies.forEach((got, i) => { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.22, .1, .45, 12), new THREE.MeshStandardMaterial({ color: got ? 0xf2c66a : 0x3a3a44, metalness: got ? .95 : .3, roughness: got ? .2 : .8, emissive: got ? 0x4a3000 : 0 })); cup.position.set(R.x1 - 1.1, 1.0 + (i % 2) * 1.0, -3 + Math.floor(i / 2) * 1.6); R.group.add(cup); this.trophyMeshes.push(cup); });
    this.spots.push({ x: R.x1 - 2.4, z: -1, r: 1.8, label: 'トロフィー', act: () => this.ui.dialog('トロフィー棚', [`到達した最高の層: 第${Save.d.bestFloor}層 / 挑戦した回数: ${Save.d.runs}回 / 倒した敵: ${Save.d.kills}体`, `集めたトロフィー: ${trophies.filter(Boolean).length} / ${trophies.length}`, '金色に輝く杯が増えるほど、塔はあなたを覚えていく。']) });
    // 案内人
    const guide = new Actor(Assets.sheets.hero, R.group, .82, { idle: Assets.sheets.hero.layout!.idle_f.map(c => [c, 600]) as any }); guide.play('idle'); (guide.mat.uniforms.uTint.value as THREE.Color).setRGB(.85, .75, 1.15); guide.place(-3.5, 0, -2, false);
    R.anim.push((t, dt) => { guide.update(dt); }); R.cols.push({ x0: -3.9, x1: -3.1, z0: -2.3, z1: -1.7 });
    this.spots.push({ x: -3.5, z: -.6, r: 1.6, label: '案内人ミルラ', act: () => this.talkGuide() });
    // 柱
    for (const x of [-6.5, 6.5]) for (const z of [-7]) pillar(R, x, z, .6);
  }
  async talkGuide() {
    const c = await this.ui.dialog('案内人ミルラ', ['ようこそ、ひまつぶしの塔へ。わたしはミルラ。', '何を聞きたい?'], ['遊び方', '武器のこと', '強化ツリー', 'お供ペット', 'なんでもない']);
    const T: string[][] = [[Platform.mobile ? '左側をなぞると歩ける。右下の大きなボタンで攻撃、長押しで溜め攻撃。' : 'WASDで歩いて、Jかクリックで攻撃。長押しすると溜め攻撃になる。', Platform.mobile ? '「回避」で素早く身をかわせる。かわしている間は攻撃が当たらない。' : 'Spaceで回避。かわしている間は攻撃が当たらない。', '部屋の敵を全部倒すと、奥の門が開く。'],
      ['最初から使える武器は、剣・双短剣・槍・弓・機巧・大鎚・杖・筆の8つ。', '塔を登るほど、新しい武器が見つかるはず。', '武器棚で持ち替えて、訓練場の人形で試してみて。'],
      ['敵を倒すと「強化ポイント」が貯まる。', Platform.mobile ? '右上の✦で強化ツリーを開いて、光る線をたどって力を広げよう。' : 'Tabで強化ツリーを開いて、光る線をたどって力を広げよう。'],
      ['塔に入るとき、お供のペットが一匹ついてくる。', 'どの子が来るかは塔が決める。登るほど、その子は自分で強くなっていく。', 'ペットは全部で12匹。いつか全員に会えるといいね。']];
    if (c < 4) await this.ui.dialog('案内人ミルラ', T[c]);
  }
  async askEnter() { const c = await this.ui.dialog('塔の入口', ['重い扉の向こうに、果てしない階段が続いている。', '塔に挑む?'], ['挑む', 'まだ準備する']); if (c === 0) this.enterTower(); }
  enterLobby(fromTitle = false) {
    this.ui.wipe(() => { this.mode = 'lobby'; this.buildLobby(); const H = this.W.hero; H.x = 0; H.z = 4; H.state = 'free'; H.hp = H.maxHp; H.lock = false; H.refresh(); if (!this.ui.hud) this.ui.makeHud(); this.ui.hud.style.display = ''; this.ui.setFloor('拠点ロビー', '塔の入口'); this.ui.setBoss(null); this.setPet(null); this.R.follow(H.x, H.z, 1, true); Bgm.play('lobby'); }).then(() => { if (fromTitle) this.ui.banner('拠点ロビー', 'THE ENTRANCE HALL'); });
  }
  // ---------- 塔 ----------
  async enterTower() {
    // お供ペットが自動で決まる
    const p = PETS[(Math.random() * PETS.length) | 0]; Save.d.pet = p.id; Save.d.runs++; Save.d.firstClear = true; Save.write();
    await this.ui.petCard(p); this.floor = 1; this.roomIdx = 0; this.W.hero.hp = this.W.hero.maxHp;
    await this.ui.wipe(() => { this.mode = 'tower'; this.setPet(p); this.buildTowerRoom(); });
    this.ui.banner('第1層', '通常ダンジョン'); Bgm.play('dungeon');
  }
  setPet(p: PetDef | null) { this.pet = p; this.ui.setPet(p); if (this.petA) { this.petA.dispose(); this.petA = null; } if (p) { this.petA = new Actor(petSheet(p.id, p.col), this.R.scene, .9); this.petA.play('walk'); this.petX = this.W.hero.x - 1; this.petZ = this.W.hero.z; } }
  buildTowerRoom() {
    this.W.clearEntities(); this.R.scene.remove(this.W.room.group); this.spots = []; this.cleared = false; this.trial = null;
    const boss = this.floor % 10 === 0 && this.roomIdx === this.roomsPer - 1;
    const w = boss ? 34 : 26 + ((Math.random() * 3) | 0) * 2, d = boss ? 22 : 16 + ((Math.random() * 2) | 0) * 2;
    const R = buildRoom(w, d, { tint: 0xdcd4ff, amb: .65 }); this.W.room = R; this.R.scene.add(R.group); this.W.floor = this.floor;
    if (!boss) { const n = (Math.random() * 3) | 0; for (let i = 0; i < n; i++) pillar(R, (Math.random() - .5) * (w - 10), R.z0 + 3 + Math.random() * (d - 9), .55); }
    const door = portal(R, 0, R.z0 + .7, 3.4, 4.4, 0x1a0a3a, 0xa88bff, false); R.door = { x: 0, z: R.z0 + 1.6, open: false, mesh: door.group as any, mat: door.mat };
    const H = this.W.hero; H.x = 0; H.z = R.z1 - 1.5; H.state = 'free'; this.R.follow(H.x, H.z, 1, true); this.petX = H.x - 1; this.petZ = H.z;
    this.ui.setFloor(`第${this.floor}層`, `部屋 ${this.roomIdx + 1} / ${this.roomsPer}　・　通常ダンジョン`); this.ui.setBoss(null);
    // 試練の部屋(1部屋目を除く、約3割)
    if (!boss && this.roomIdx > 0 && Math.random() < .35) { this.makeTrial(R); return; }
    setTimeout(() => this.spawnWave(boss), 700);
  }
  spawnWave(boss: boolean) {
    const R = this.W.room; const list = boss ? ['junkKing'] : WAVES[(this.floor - 1) % WAVES.length][this.roomIdx % 2];
    list.forEach((id, i) => setTimeout(() => { if (this.mode !== 'tower') return; const x = boss ? 0 : (Math.random() - .5) * (R.w - 6), z = boss ? R.z0 + 6 : R.z0 + 3 + Math.random() * (R.d * .55); this.W.enemies.push(new Enemy(this.W, ENEMIES[id], x, z)); if (boss) { this.ui.banner(ENEMIES[id].name, `第${this.floor}層の主`); Bgm.play('boss'); } }, i * 260));
    this.waveLeft = list.length;
  }
  waveLeft = 0;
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
      const wave = WAVES[Math.min(WAVES.length - 1, (this.floor) % WAVES.length)][1].concat(['goblin']); wave.forEach((id, i) => setTimeout(() => this.W.enemies.push(new Enemy(this.W, ENEMIES[id], (Math.random() - .5) * (R.w - 6), R.z0 + 3 + Math.random() * (R.d * .5))), 300 + i * 200)); this.waveLeft = wave.length; this.ui.banner(k.name, k.desc); } });
  }
  trialFail(msg: string) { if (!this.trial || this.trial.done) return; this.trial.done = true; this.ui.banner('試練 失敗', msg); Sfx.play('hurt'); }
  openDoor(silent = false) { const D = this.W.room.door; if (!D || D.open) return; D.open = true; D.mat.uniforms.uOn.value = 1; if (!silent) { this.fx.pillar(D.x, D.z - .6, 0xa88bff); Sfx.play('door'); this.ui.toast('奥の門が開いた'); } }
  closeDoor() { const D = this.W.room.door; if (!D) return; D.open = false; D.mat.uniforms.uOn.value = 0; }
  onKill(e: Enemy) {
    if (e.d.id === 'dummy') return; Save.d.kills++; const gain = Math.max(1, Math.round(e.d.sp * this.W.hero.st.sp)); Save.d.sp += gain; Save.write();
    if (this.mode !== 'tower') return; this.waveLeft--;
    const alive = this.W.enemies.filter(x => x.state !== 'dying' && x !== e).length;
    if (alive === 0 && this.waveLeft <= 0 && !this.cleared) { setTimeout(() => this.roomClear(), 600); }
  }
  roomClear() {
    if (this.cleared) return; this.cleared = true; const H = this.W.hero; if (H.st.regen) { H.hp = Math.min(H.maxHp, H.hp + H.st.regen); }
    if (this.trial && !this.trial.done) { this.trial.done = true; const bonus = 12 + this.floor * 3; Save.d.sp += bonus; H.hp = Math.min(H.maxHp, H.hp + 30); Save.write(); this.ui.banner('試練 達成', `強化ポイント +${bonus}・体力回復`); this.fx.pillar(H.x, H.z, 0xffd25a); Sfx.play('unlock'); }
    if (this.floor % 10 === 0 && this.roomIdx === this.roomsPer - 1) { this.ui.setBoss(null); Bgm.play('dungeon'); }
    this.openDoor();
  }
  async nextRoom() {
    if (this.busy) return; this.busy = true; this.roomIdx++; let newFloor = false; if (this.roomIdx >= this.roomsPer) { this.roomIdx = 0; this.floor++; newFloor = true; Save.d.bestFloor = Math.max(Save.d.bestFloor, this.floor); Save.write(); }
    await this.ui.wipe(() => this.buildTowerRoom()); if (newFloor) this.ui.banner(`第${this.floor}層`, this.floor % 10 === 0 ? '主の待つ層' : '通常ダンジョン'); this.busy = false;
  }
  onDead() { setTimeout(async () => { this.ui.banner('力尽きた', `第${this.floor}層まで到達`); Save.d.bestFloor = Math.max(Save.d.bestFloor, this.floor); Save.write(); setTimeout(() => this.enterLobby(), 2200); }, 600); }
  // ---------- 毎フレーム ----------
  frame(dt: number) {
    const W = this.W; if (!W) return; let gdt = dt;
    if (this.fx.hitstop > 0) { this.fx.hitstop -= dt; gdt = dt * .08; }
    const blocked = this.ui.modal || this.ui.dlgOpen || this.treeOpen || this.busy;
    if (this.mode === 'title') { this.titleT += dt; const a = this.titleT * .12; this.R.camTarget.set(Math.sin(a) * 4, 0, -2); this.R.cam.position.set(Math.sin(a) * 12, 7.5, 10 + Math.cos(a) * 3); this.R.cam.lookAt(0, 1.5, -6); for (const f of W.room.anim) f(this.titleT, dt); W.time += dt; for (const e of W.enemies) e.update(dt); this.fx.update(dt); this.R.render(); Input.endFrame(); return; }
    W.hero.lock = blocked; if (!blocked) {
      if (Input.hit('Escape', 'menu')) { this.ui.settings({ weapons: this.mode === 'lobby', onWeapon: id => this.W.hero.setWeapon(id), onTitle: () => location.reload() }); }
      else if (Input.hit('Tab', 'treeBtn')) { this.treeOpen = true; openTree(() => this.W.hero.refresh(), () => { this.treeOpen = false; }); }
    }
    if (!blocked || this.mode === 'tower') W.update(blocked && this.mode !== 'tower' ? 0 : (blocked ? gdt * 0 : gdt));
    // 人形は倒れない
    for (const e of W.enemies) if (e.d.id === 'dummy') { if (e.hp < 99000) e.hp = 99999; if (e.state === 'chase') { e.state = 'chase'; e.cd = 9e9; } }
    // ペット
    if (this.petA && this.pet) { const H = W.hero; const tx = H.x - H.fx * 1.2 - .6, tz = H.z - H.fz * 1.2 + .4; const d = Math.hypot(tx - this.petX, tz - this.petZ); const k = Math.min(1, dt * 4); this.petX += (tx - this.petX) * k; this.petZ += (tz - this.petZ) * k; this.petT += dt; this.petA.play(d > .3 ? 'walk' : 'idle'); this.petA.update(dt); this.petA.place(this.petX, .15 + Math.abs(Math.sin(this.petT * 6)) * (d > .3 ? .18 : .05), this.petZ, tx < this.petX);
      if (this.mode === 'tower' && !blocked) this.petAct(dt); }
    // 試練の判定
    if (this.trial && !this.trial.done) { const T = this.trial; T.t += dt; if (W.hero.hp < T.hp0) { T.hits++; T.hp0 = W.hero.hp; } if (W.hero.state === 'dodge') T.dodged = true; if (T.k.id === 'time' && T.t > 25) this.trialFail('時間切れ'); if (T.k.id === 'nohit' && T.hits >= 3) this.trialFail('3回攻撃を受けた'); if (T.k.id === 'nodash' && T.dodged) this.trialFail('回避を使った'); if (T.done && !this.cleared) { /* 失敗しても戦闘は続く */ } }
    // 調べる
    let near: Spot | null = null; if (!blocked) for (const s of this.spots) if ((!s.when || s.when()) && Math.hypot(W.hero.x - s.x, W.hero.z - s.z) < s.r) near = s;
    if (this.mode === 'tower' && W.room.door?.open && !this.busy && Math.hypot(W.hero.x - W.room.door.x, W.hero.z - W.room.door.z) < 1.3) this.nextRoom();
    if (near && !blocked) { const p = this.R.toScreen(new THREE.Vector3(near.x, 2.6, near.z)); this.ui.prompt(near.label, p.x, p.y); if (Input.hit('KeyE', 'act')) { Sfx.play('ui'); this.ui.prompt(null); near.act(); } } else this.ui.prompt(null);
    // ボスの体力
    const b = W.enemies.find(e => e.boss); if (b) this.ui.setBoss(b.d.name, b.hp / b.max);
    if (this.ui.hud) this.ui.updHud(W.hero);
    this.R.follow(W.hero.x, W.hero.z, dt); this.fx.update(dt); this.R.render(); Input.endFrame();
  }
  petCd = 0;
  petAct(dt: number) { const W = this.W, p = this.pet!; this.petCd -= dt; if (this.petCd > 0) return; const tgt = W.enemies.filter(e => e.state !== 'dying' && e.state !== 'spawn' && e.d.id !== 'dummy').sort((a, b) => Math.hypot(a.x - this.petX, a.z - this.petZ) - Math.hypot(b.x - this.petX, b.z - this.petZ))[0]; const col = new THREE.Color(p.col).getHex();
    if (p.role === '攻撃' && tgt) { const dx = tgt.x - this.petX, dz = tgt.z - this.petZ, l = Math.hypot(dx, dz) || 1; W.shoot(this.petX, this.petZ, dx / l, dz / l, 14, 7 * W.hero.st.pet * (1 + this.floor * .08), col, true, 1.2); this.petCd = 1.6; }
    else if (p.role === '回復・守り') { if (W.hero.hp < W.hero.maxHp) { W.hero.hp = Math.min(W.hero.maxHp, W.hero.hp + 4); this.fx.sparks(W.hero.x, 1.2, W.hero.z, 0x8affb0, 8, 2); } this.petCd = 3; }
    else if (p.role === '妨害' && tgt) { tgt.vx = 0; tgt.vz = 0; tgt.cd += .8; this.fx.sparks(tgt.x, 1, tgt.z, col, 10, 3); this.petCd = 2.4; }
    else if (p.role === '引きつけ' && tgt) { for (const e of W.enemies) if (e.state === 'chase' && Math.hypot(e.x - this.petX, e.z - this.petZ) < 5) e.cd += .4; this.fx.shock(this.petX, this.petZ, 2.5, col); this.petCd = 3.5; }
    else { this.fx.sparks(this.petX, .8, this.petZ, col, 6, 2); this.petCd = 3; } }
}
