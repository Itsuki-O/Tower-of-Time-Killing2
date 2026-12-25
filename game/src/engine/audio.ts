import { Save } from '../game/save';
import { Platform } from '../platform';
import * as Old from './audio_old';
// 音(全面刷新): 曲と効果音は tools/snd が作った音のデータ(public/snd)を鳴らす。
// 読みこめなかったときだけ、以前のその場で合成する音(audio_old.ts)に切り替える。
type Tab = { s: Record<string, { g: string; v: [number, number][]; m: number }>; amb: Record<string, [number, number]>; f: Record<string, number>; bgm: Record<string, number> };
let ctx: AudioContext | null = null, master: GainNode, seBus: GainNode, bgmBus: GainNode, duckG: GainNode; let tab: Tab | null = null, failed = false, tabP: Promise<void> | null = null;
const U = (f: string) => import.meta.env.BASE_URL + 'snd/' + f; const SV = '1225b';
const loadTab = () => tabP ||= fetch(U('snd.json?v=' + SV)).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => { tab = j; }).catch(() => { failed = true; });
// 読みこみ: 最初の操作より前に始め、展開まで済ませておく(押した瞬間の音が遅れない)
const raw = new Map<string, Promise<ArrayBuffer>>(); const get = (f: string) => { let p = raw.get(f); if (!p) { p = fetch(U(f + '?v=' + SV)).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }); raw.set(f, p); p.catch(() => raw.delete(f)); } return p; };
const dec = async (f: string) => { const a = (await get(f)).slice(0); const C: any = ctx || new ((window as any).OfflineAudioContext || (window as any).webkitOfflineAudioContext)(1, 1, 44100); return await new Promise<AudioBuffer>((ok, ng) => { const p = C.decodeAudioData(a, ok, ng); p?.catch?.(ng); }); };
const buf: Record<string, AudioBuffer> = {}, off: Record<string, number> = {}, busyG: Record<string, Promise<void>> = {};
const group = (g: string) => busyG[g] ||= (async () => { await loadTab(); if (failed) return; const b = await dec(`se_${g}.mp3`); /* mp3は展開のしかたで頭が少しずれるので、目印の位置から差を測る */ const d = b.getChannelData(0); const n = Math.min(d.length, Math.floor(b.sampleRate * .28)); let k = 0, m = 0; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; k = i; } } off[g] = k / b.sampleRate; buf[g] = b; })().catch(() => { delete busyG[g]; if (g === 'core') failed = true; });
function init() { if (ctx) return ctx; ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ latencyHint: 'interactive' } as any); master = ctx.createGain(); const cp = ctx.createDynamicsCompressor(); cp.threshold.value = -10; cp.knee.value = 8; cp.ratio.value = 6; cp.attack.value = .003; cp.release.value = .16; master.connect(ctx.destination); seBus = ctx.createGain(); bgmBus = ctx.createGain(); duckG = ctx.createGain(); seBus.connect(cp); cp.connect(master); bgmBus.connect(duckG); duckG.connect(master); vol();
  // 画面を閉じたら止め、戻ったら続きから。電話や通知で止められたときも、次の操作で戻す
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => { }); else ctx.resume().catch(() => { }); }); const wake = () => { if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { }); }; addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true); addEventListener('touchend', wake, true); return ctx; }
function vol() { if (failed) Old.Sfx.vol(); if (!ctx) return; const t = ctx.currentTime; seBus.gain.setTargetAtTime(Save.d.settings.se * .95, t, .02); bgmBus.gain.setTargetAtTime(Save.d.settings.bgm * .8, t, .05); }
// ---- 効果音 ----
interface V { src: AudioBufferSourceNode; end: number; pr: number } const live: V[] = []; const last: Record<string, number[]> = {}, turn: Record<string, number> = {}; const MAXV = Platform.mobile ? 18 : 26;
const KEEP = /^(ui|ok|cancel|tab|equip|unlock|levelup|coin|orb|open|gacha|reveal|clear|dead|just|swell|bigdoor|pet|el_music|el_light|regen|sw_harp|ougi|door)$/; // 音程のある音は高さを変えない
const LOW = /^(hit|sw_|swing|step|st_|a_)/; const TOP = /^(hurt|just|boss|bossdown|phase|ougi|clear|dead|unlock|denied|ui|ok|cancel|levelup|heart)/;
export const SeStat = { n: 0, drop: 0, max: 0, miss: {} as Record<string, number> };
function playSe(k: string, g = 1, pan = 0, dest: AudioNode = seBus) { const d = tab?.s[k]; if (!d) { SeStat.miss[k] = (SeStat.miss[k] || 0) + 1; return; } const b = buf[d.g]; if (!b) { group(d.g); return; } const c = ctx!, t = c.currentTime; if (c.state !== 'running') return;
  // 同じ音が一度に重なりすぎない・全体の数にも上限
  const L = last[k] ||= []; while (L.length && t - L[0] > .055) L.shift(); if (L.length >= d.m) { SeStat.drop++; return; } for (let i = live.length - 1; i >= 0; i--) if (live[i].end < t) live.splice(i, 1); const pr = TOP.test(k) ? 2 : LOW.test(k) ? 0 : 1; if (live.length >= MAXV) { if (pr === 0) { SeStat.drop++; return; } let j = -1; for (let i = 0; i < live.length; i++) if (live[i].pr < pr || (live[i].pr === pr && pr === 2)) { j = i; break; } if (j < 0) { SeStat.drop++; return; } try { live[j].src.stop(); } catch { } live.splice(j, 1); } L.push(t);
  let i = (turn[k] ?? Math.floor(Math.random() * d.v.length)) + 1; if (d.v.length > 2 && Math.random() < .3) i++; turn[k] = i = i % d.v.length; const [o, len] = d.v[i]; const s = c.createBufferSource(); s.buffer = b; const rate = KEEP.test(k) ? 1 : .955 + Math.random() * .09; s.playbackRate.value = rate; const gn = c.createGain(); gn.gain.value = g * (KEEP.test(k) ? 1 : .88 + Math.random() * .2); s.connect(gn); if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = Math.max(-.7, Math.min(.7, pan)); gn.connect(p); p.connect(dest); } else gn.connect(dest); s.start(t, Math.max(0, off[d.g] + o), len); s.onended = () => { s.disconnect(); gn.disconnect(); }; live.push({ src: s, end: t + len / rate, pr }); SeStat.n++; if (live.length > SeStat.max) SeStat.max = live.length; }
// 大きな場面では、曲を少し下げて効果音を聞かせる
function duck(k: number, sec: number) { if (!ctx) return; const t = ctx.currentTime, g = duckG.gain; g.cancelScheduledValues(t); g.setTargetAtTime(k, t, .04); g.setTargetAtTime(1, t + sec, .35); }
const DUCK: Record<string, [number, number]> = { ougi: [.5, 1.1], boss: [.55, 1], bossdown: [.35, 2.6], clear: [.25, 1.9], dead: [.15, 4.2], reveal: [.4, 1.6], phase: [.5, 1.1] };
export const Sfx = {
  mute: false, play(k: string, g = 1, pan = 0) { if (this.mute) return; if (failed) { Old.Sfx.play(k); return; } if (!ctx) return; try { playSe(k, g, pan); const q = DUCK[k]; if (q) duck(q[0], q[1]); } catch { } },
  unlock() { init(); ctx!.resume(); vol(); group('core').then(() => { if (failed) { Old.Sfx.unlock(); if (Bgm.cur) Old.Bgm.play(Bgm.cur); } else { group('jingle'); group('amb').then(() => Amb.retry()); } }); Bgm.resume(); }, vol,
  // 最初の操作の前にできる準備
  preload() { loadTab(); group('core'); get('bgm_title.mp3').catch(() => { }); }, ready: () => !!buf.core, group,
  // 検査用: 実際に出ていく波形
  tap() { if (!ctx) return null; const a = ctx.createAnalyser(); a.fftSize = 2048; master.connect(a); return a; }, get ctx() { return ctx; } };
// ---- 曲: 切れ目なく繰り返し、場所が変わると重ねながら入れかわる ----
export const songOf = (n: string) => n;
export const Bgm = { cur: '', src: null as AudioBufferSourceNode | null, g: null as GainNode | null, on: '', tok: 0, t0: 0, heard: null as ((n: string) => void) | null, room: false,
  play(name: string) { if (this.cur === name) return; this.cur = name; if (failed) { Old.Bgm.play(name); return; } if (ctx) this.start(); },
  has(n: string) { return !tab || !!tab.bgm[n]; }, warm(n: string) { if (!failed && this.cur !== n) loadTab().then(() => { if (tab?.bgm[n]) get(`bgm_${n}.mp3`).catch(() => { }); }); },
  // 先に読んでおく・本当に鳴りはじめるまで待つ(映像と合わせるため)
  async ready(n: string) { try { await loadTab(); await dec(`bgm_${n}.mp3`); } catch { } },
  async started(n: string, max = 1500) { const t = performance.now(); while (this.on !== n && performance.now() - t < max && ctx && !failed) await new Promise(r => setTimeout(r, 8)); },
  // 音楽室用: 流れている曲の長さと、いまの位置(秒)
  len(n: string) { return tab?.bgm[n] || 0; }, at() { const l = this.len(this.on); return ctx && l ? { t: (ctx.currentTime - this.t0) % l, l, n: Math.floor((ctx.currentTime - this.t0) / l) } : { t: 0, l: 0, n: 0 }; },
  resume() { if (this.cur && ctx && this.on !== this.cur && !failed) this.start(); },
  fade(sec: number) { const g = this.g, s = this.src; this.g = null; this.src = null; this.on = ''; if (!g || !ctx) return; const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + sec); try { s!.stop(t + sec + .05); } catch { } s!.onended = () => { s!.disconnect(); s!.buffer = null; g.disconnect(); }; },
  stop() { this.cur = ''; this.tok++; if (failed) Old.Bgm.stop(); this.fade(.8); },
  async start() { const n = this.cur, k = ++this.tok; await loadTab(); if (failed || !tab) { if (failed) Old.Bgm.play(n); return; } const len = tab.bgm[n]; if (!len) return; let b: AudioBuffer; try { b = await dec(`bgm_${n}.mp3`); raw.delete(`bgm_${n}.mp3`); /* 曲が増えたので、元のデータは手もとに残さない */ } catch { this.on = ''; return; } if (k !== this.tok || !ctx) return; const had = !!this.src; this.fade(had ? 1.1 : .1); this.on = n; this.t0 = ctx.currentTime; if (!this.room) this.heard?.(n); const t = ctx.currentTime; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .08; s.loopEnd = Math.min(b.duration, .08 + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (had ? .9 : .25)); s.connect(g); g.connect(bgmBus); s.start(t, .12); this.src = s; this.g = g; if (raw.size > 9) for (const f of raw.keys()) if (f.startsWith('bgm_') && f !== `bgm_${n}.mp3` && f !== 'bgm_lobby.mp3') { raw.delete(f); break; } } };
// ---- 場所の環境音: 流れ続ける音と、ときどきの小さな音 ----
const EV: Record<string, [string[], number, number, number]> = { dungeon: [['a_drip', 'a_drip', 'a_stone'], 2, 6, .7], sand: [['a_howl'], 5, 11, .5], ice: [['a_ice', 'a_howl'], 3, 8, .6], magma: [['a_ember', 'a_bubble', 'a_ember'], .7, 2.2, .7], water: [['a_drip', 'a_bubble'], 1.2, 4, .7], forest: [['bird', 'leaf'], 2.5, 7, .5], void: [['a_chime'], 4, 9, .5], clock: [['a_tick'], 1, 1, .6], hall: [['a_chime', 'a_chime'], 4, 10, .5] };
const AG: Record<string, number> = { dungeon: .12, sand: .15, ice: .12, magma: .2, water: .13, forest: .2, void: .12, clock: .1, hall: 0 }; // 途切れない環境音は、曲に重なると雑音に聞こえるので、ごく小さく。広間では鳴らさない
export const Amb = { cur: '', src: null as AudioBufferSourceNode | null, g: null as GainNode | null, timer: 0 as any,
  play(kind: string) { if (this.cur === kind) return; this.stop(); this.cur = kind; if (failed) { Old.Amb.play(kind); return; } this.retry(); },
  retry() { const kind = this.cur; if (!kind || !ctx || this.src || failed) return; const b = buf.amb, a = tab?.amb[kind]; if (!b || !a) return; const t = ctx.currentTime, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = off.amb + a[0]; s.loopEnd = s.loopStart + a[1]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(AG[kind] ?? .5, t + 1.6); s.connect(g); g.connect(seBus); s.start(t, s.loopStart); this.src = s; this.g = g; const E = EV[kind]; clearTimeout(this.timer); if (!E) return; const tick = () => { if (this.cur !== kind) return; Sfx.play(E[0][Math.floor(Math.random() * E[0].length)], E[3], Math.random() * 1.2 - .6); this.timer = setTimeout(tick, (E[1] + Math.random() * (E[2] - E[1])) * 1000); }; this.timer = setTimeout(tick, 1500); },
  stop() { clearTimeout(this.timer); if (failed) Old.Amb.stop(); const g = this.g, s = this.src; if (g && s && ctx) { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .8); try { s.stop(t + .85); } catch { } s.onended = () => { s.disconnect(); g.disconnect(); }; } this.src = null; this.g = null; this.cur = ''; } };
// ---- 武器の振る音・当たる音(21種) ----
const WS: Record<string, [string, string]> = { sword: ['sw_blade', 'hit_blade'], dagger: ['sw_light', 'hit_pierce'], hero: ['sw_blade', 'hit_blade'], spear: ['sw_spear', 'hit_pierce'], scythe: ['sw_scythe', 'hit_blade'], axe: ['sw_axe', 'hit_blunt'], hammer: ['sw_heavy', 'hit_blunt'], gunlance: ['sw_gun', 'hit_blunt'], shield: ['sw_shield', 'hit_blunt'], fist: ['sw_fist', 'hit_blunt'], bow: ['sw_bow', 'hit_pierce'], boomerang: ['sw_boomerang', 'hit_blunt'], fan: ['sw_fan', 'hit_blade'], brush: ['sw_brush', 'hit_magic'], whip: ['sw_whip', 'hit_pierce'], kusari: ['sw_chain', 'hit_blade'], staff: ['sw_magic', 'hit_magic'], tome: ['sw_tome', 'hit_magic'], harp: ['sw_harp', 'hit_magic'], umbrella: ['sw_umbrella', 'hit_pierce'], gadget: ['sw_gadget', 'hit_blunt'] };
export const wsnd = (w: string) => WS[w] || ['swing', 'hit'];
// 技の素材ごとの音: 炎なら燃えあがる音、氷なら砕ける音…
const FS: Record<string, string> = { lava: 'el_fire', ice: 'el_ice', bolt: 'el_thunder', toxic: 'el_poison', shadow: 'el_dark', thorn: 'el_plant', rock: 'el_rock', rune: 'el_soul', blade: 'slash', ink: 'el_ink', petal: 'el_plant', wind: 'el_wind', water: 'el_water', light: 'el_light', blood: 'el_poison' };
const OS: Record<string, string> = { note: 'el_music', harp: 'el_music', gear: 'el_gear', key: 'el_gear', hammer: 'el_metal', anchor: 'el_metal', shield: 'el_metal', bell: 'el_metal', soul: 'el_soul', hand: 'el_dark', page: 'sw_tome', book: 'sw_tome' };
export const matSe = (L: { f: string; o?: string }) => (L.o && OS[L.o]) || FS[L.f] || 'skill';
// 床の材質ごとの足音
const ST: Record<string, string> = { water: 'st_water', desert: 'st_sand', library: 'st_wood', ice: 'st_snow', toys: 'st_wood', clock: 'st_metal', dream: 'st_grass', forest: 'st_grass', train: 'st_wood' };
export const stepSe = (b: string) => ST[b] || 'step';
export const ambOf = Old.ambOf;
