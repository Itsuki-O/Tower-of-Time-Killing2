import { Save } from '../game/save';
// 効果音とBGMをその場で合成する(音声ファイル不要)
let ctx: AudioContext | null = null, master: GainNode, seBus: GainNode, bgmBus: GainNode, rev: ConvolverNode;
function init() { if (ctx) return ctx; ctx = new (window.AudioContext || (window as any).webkitAudioContext)(); master = ctx.createGain(); master.connect(ctx.destination); seBus = ctx.createGain(); bgmBus = ctx.createGain(); seBus.connect(master); bgmBus.connect(master);
  rev = ctx.createConvolver(); const L = ctx.sampleRate * 2.2, b = ctx.createBuffer(2, L, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 2.6); } rev.buffer = b; const rg = ctx.createGain(); rg.gain.value = .22; rev.connect(rg); rg.connect(master); vol(); return ctx; }
function vol() { if (!ctx) return; seBus.gain.value = Save.d.settings.se; bgmBus.gain.value = Save.d.settings.bgm * .55; }
function noise(dur: number) { const c = ctx!, b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; }
function env(g: GainNode, t: number, a: number, peak: number, dec: number) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); }
function tone(type: OscillatorType, f0: number, f1: number, dur: number, peak: number, out: AudioNode = seBus, t = ctx!.currentTime) { const o = ctx!.createOscillator(), g = ctx!.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); env(g, t, .005, peak, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05); return g; }
function nz(dur: number, f: number, q: number, peak: number, type: BiquadFilterType = 'bandpass', t = ctx!.currentTime) { const s = noise(dur + .05), fl = ctx!.createBiquadFilter(), g = ctx!.createGain(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; env(g, t, .004, peak, dur); s.connect(fl); fl.connect(g); g.connect(seBus); s.start(t); s.stop(t + dur + .05); return fl; }
function pad(type: OscillatorType, f: number, dur: number, peak: number, att: number, t = ctx!.currentTime, f1 = f) { const o = ctx!.createOscillator(), g = ctx!.createGain(), fl = ctx!.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 900; o.type = type; o.frequency.setValueAtTime(f, t); if (f1 !== f) o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + att); g.gain.setValueAtTime(peak, t + Math.max(att, dur - 1.2)); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(fl); fl.connect(g); g.connect(seBus); g.connect(rev); o.start(t); o.stop(t + dur + .1); }
function nzLong(dur: number, f: number, q: number, peak: number, att: number, type: BiquadFilterType = 'lowpass') { const t = ctx!.currentTime; const s = noise(dur + .1), fl = ctx!.createBiquadFilter(), g = ctx!.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + att); g.gain.linearRampToValueAtTime(0, t + dur); s.connect(fl); fl.connect(g); g.connect(seBus); s.start(t); s.stop(t + dur + .1); return fl; }
const SFX: Record<string, () => void> = {
  // 武器の種類ごとの振り音
  sw_blade: () => { const f = nz(.15, 2600, 1.6, .32); f.frequency.exponentialRampToValueAtTime(700, ctx!.currentTime + .14); nz(.05, 7000, 1, .05, 'highpass'); },
  sw_heavy: () => { const f = nz(.32, 260, .9, .5, 'lowpass'); f.frequency.exponentialRampToValueAtTime(900, ctx!.currentTime + .2); tone('sine', 90, 50, .3, .12); },
  sw_light: () => { const f = nz(.12, 3600, 1.2, .2); f.frequency.exponentialRampToValueAtTime(1400, ctx!.currentTime + .1); },
  sw_bow: () => { tone('triangle', 196, 180, .18, .16); nz(.12, 3000, 2, .14); tone('sine', 1200, 600, .06, .05); },
  sw_magic: () => { const t = ctx!.currentTime; [880, 1175, 1568].forEach((f, i) => tone('sine', f, f * 1.5, .22, .05, seBus, t + i * .03)); nz(.2, 5200, .8, .06, 'highpass'); },
  sw_gadget: () => { tone('square', 1800, 900, .03, .08); nz(.06, 2400, 3, .18); tone('sine', 240, 120, .1, .1, seBus, ctx!.currentTime + .03); },
  sw_fist: () => { nz(.07, 1100, .9, .3, 'lowpass'); },
  sw_whip: () => { const t = ctx!.currentTime; const f = nz(.2, 800, 1, .15); f.frequency.exponentialRampToValueAtTime(4000, t + .17); nz(.03, 6000, .7, .35, 'highpass', t + .17); },
  // 当たった音
  hit_blade: () => { nz(.07, 3400, 1.1, .4); tone('triangle', 1500, 900, .08, .06); tone('square', 200, 90, .08, .1); },
  hit_blunt: () => { nz(.12, 380, .8, .6, 'lowpass'); tone('sine', 110, 45, .16, .35); },
  hit_magic: () => { nz(.1, 4200, .9, .25, 'highpass'); tone('sine', 1320, 1980, .12, .08); tone('sine', 220, 110, .1, .1); },

  dodgel: () => { const f = nz(.14, 1200, 1.5, .2); f.frequency.exponentialRampToValueAtTime(4200, ctx!.currentTime + .12); },
  dodgeh: () => { const f = nz(.3, 300, 1.2, .35, 'lowpass'); f.frequency.exponentialRampToValueAtTime(1200, ctx!.currentTime + .25); tone('sine', 120, 60, .25, .2); },
  blinkd: () => { tone('sine', 1600, 3200, .12, .1); nz(.1, 6000, 2, .12, 'highpass'); },
  denied: () => { tone('square', 140, 110, .14, .1); tone('square', 104, 90, .14, .08, seBus, ctx!.currentTime + .08); },
  just: () => { const t = ctx!.currentTime; [1318, 1760, 2637].forEach((f, i) => tone('triangle', f, f, .35, .09, seBus, t + i * .04)); nz(.3, 5000, .8, .2, 'highpass'); },
  regen: () => tone('sine', 1320, 1760, .08, .05),
  step: () => { nz(.06, 520 + Math.random() * 200, 1.4, .1, 'lowpass'); nz(.05, 3200, .8, .025, 'highpass'); },
  leaf: () => nz(.3, 4200, .6, .04, 'highpass'),
  gust: () => { const f = nzLong(3.2, 380, .7, .14, 1.4); f.frequency.linearRampToValueAtTime(900, ctx!.currentTime + 1.6); f.frequency.linearRampToValueAtTime(300, ctx!.currentTime + 3.2); },
  bird: () => { const t = ctx!.currentTime; for (let i = 0; i < 3; i++) tone('sine', 2600 + Math.random() * 600, 3400, .07, .03, seBus, t + i * .11); },
  drone: () => { pad('sawtooth', 55, 6, .07, 2.5); pad('sine', 41, 6, .12, 2.5); pad('triangle', 82.4, 6, .04, 3, ctx!.currentTime, 78); },
  rustle: () => { nzLong(1.2, 2200, .5, .09, .3, 'bandpass'); },
  slip: () => { nz(.5, 900, .7, .35, 'lowpass'); tone('sine', 260, 110, .45, .12); },
  tumble: () => { nz(.25, 300 + Math.random() * 200, .8, .35, 'lowpass'); },
  thud: () => { nz(.5, 140, .7, .7, 'lowpass'); tone('sine', 70, 34, .5, .55); },
  swell: () => { const t = ctx!.currentTime; [55, 110, 164.8, 220, 277.2, 329.6, 440].forEach((f, i) => pad(i < 2 ? 'sawtooth' : 'triangle', f, 7, i < 2 ? .08 : .045, 3.5 + i * .15, t)); nzLong(6, 260, .5, .08, 3); },
  creak: () => { const t = ctx!.currentTime; pad('sawtooth', 70, 2.6, .07, .4, t, 52); const f = nzLong(2.6, 380, 6, .16, .3, 'bandpass'); f.frequency.linearRampToValueAtTime(220, t + 2.6); },
  bigdoor: () => { const t = ctx!.currentTime; nz(.8, 110, .6, .7, 'lowpass', t + 2.2); tone('sine', 55, 30, .9, .6, seBus, t + 2.2); [392, 523, 659, 784].forEach((f, i) => pad('triangle', f, 3.5, .03, 1.2, t + 2.4 + i * .15)); },
  swing: () => { const f = nz(.16, 1800, 1.2, .35); f.frequency.exponentialRampToValueAtTime(500, ctx!.currentTime + .15); },
  charge: () => { nz(.35, 900, 2, .4).frequency.exponentialRampToValueAtTime(3000, ctx!.currentTime + .3); tone('sawtooth', 120, 60, .3, .12); },
  hit: () => { nz(.08, 2500, .8, .45); tone('square', 220, 90, .09, .12); },
  crit: () => { nz(.12, 3200, .7, .5); tone('triangle', 880, 1320, .15, .2); tone('square', 180, 70, .14, .18); },
  kill: () => { nz(.35, 1200, .6, .35, 'lowpass'); tone('sine', 660, 1320, .25, .15); tone('triangle', 990, 1980, .3, .08); },
  bossdown: () => { nz(1.4, 400, .5, .7, 'lowpass'); tone('sawtooth', 110, 30, 1.3, .3); tone('sine', 523, 1046, 1, .2); },
  spawn: () => { const f = nz(.9, 300, 3, .25); f.frequency.exponentialRampToValueAtTime(1400, ctx!.currentTime + .8); tone('sine', 140, 280, .8, .08); },
  wind: () => tone('triangle', 400, 900, .25, .06),
  slam: () => { nz(.5, 180, .7, .7, 'lowpass'); tone('sine', 90, 35, .45, .5); },
  shot: () => { tone('square', 1200, 300, .12, .08); nz(.06, 3000, 1, .15); },
  hurt: () => { tone('sawtooth', 300, 80, .2, .25); nz(.15, 800, 1, .3); },
  dodge: () => { const f = nz(.2, 600, 1.5, .25); f.frequency.exponentialRampToValueAtTime(2600, ctx!.currentTime + .18); },
  unlock: () => { const t = ctx!.currentTime; [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, .5, .14, seBus, t + i * .06)); nz(.6, 5000, .5, .12, 'highpass'); },
  ui: () => tone('sine', 880, 1100, .06, .08), ok: () => { tone('triangle', 660, 660, .1, .1); tone('triangle', 990, 990, .14, .08, seBus, ctx!.currentTime + .07); },
  skill: () => { const f = nz(.25, 1200, 1.4, .35); f.frequency.exponentialRampToValueAtTime(3600, ctx!.currentTime + .22); tone('triangle', 520, 1040, .22, .12); },
  beam: () => { tone('sawtooth', 220, 880, .3, .12); nz(.35, 2400, .8, .3); },
  shoot: () => { tone('triangle', 1400, 500, .12, .1); nz(.07, 4000, 1, .12); },
  zap: () => { nz(.1, 5000, 3, .3); tone('square', 1800, 600, .08, .06); },
  ougi: () => { const t = ctx!.currentTime; nz(1.6, 300, .6, .6, 'lowpass'); tone('sawtooth', 70, 35, 1.4, .3); [392, 523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f * 1.01, 1.2, .12, seBus, t + .1 + i * .05)); nz(1.2, 6000, .4, .2, 'highpass', t + .2); },
  cut: () => { nz(.4, 2800, .6, .5); tone('triangle', 1320, 2640, .3, .12); },
  fall: () => { nz(.9, 220, .5, .6, 'lowpass'); tone('sine', 120, 40, .9, .35); },
  door: () => { tone('sine', 220, 440, 1.2, .15); tone('sine', 330, 660, 1.2, .1); nz(1, 1500, .5, .1, 'highpass'); },
};
export const Sfx = { play(k: string) { if (!ctx) return; try { SFX[k]?.(); } catch { } }, unlock() { init(); ctx!.resume(); vol(); Bgm.resume(); }, vol };
// ---- BGM: 場所ごとの曲を音符の並びから鳴らす ----
type Song = { bpm: number; key: number; prog: number[][]; lead: string; bass: string; pad: OscillatorType; leadT: OscillatorType; drum: string; };
const SONGS: Record<string, Song> = {
  title: { bpm: 72, key: 57, prog: [[0, 3, 7, 10], [-4, 0, 3, 7], [-2, 2, 5, 9], [-5, -1, 2, 5]], lead: '7.5.3.2.0...3.5.7.10.7...', bass: '0...0...', pad: 'sine', leadT: 'triangle', drum: '' },
  lobby: { bpm: 92, key: 60, prog: [[0, 4, 7, 11], [5, 9, 12, 16], [2, 5, 9, 12], [7, 11, 14, 17]], lead: '4.7.11.9.7...4.2.4.7.....', bass: '0.0.7.0.', pad: 'triangle', leadT: 'sine', drum: 'k...s...k.k.s...' },
  dungeon: { bpm: 118, key: 50, prog: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], lead: '12.10.7.10.12.15.14.12.10.7....', bass: '0.0.0.12.0.0.-2.10.', pad: 'sawtooth', leadT: 'square', drum: 'k.h.s.h.k.k.s.h.' },
  water: { bpm: 84, key: 57, prog: [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 5]], lead: '16.14.11.9.11.14.16....19.16..', bass: '0...7...0...5...', pad: 'sine', leadT: 'sine', drum: 'k.......h...h...' },
  desert: { bpm: 104, key: 52, prog: [[0, 1, 4, 7], [0, 1, 5, 8], [-2, 1, 5, 7], [0, 1, 4, 7]], lead: '12.13.16.13.12.10.8.7.8.10.12...', bass: '0.0.0.1.0.0.-2.0.', pad: 'triangle', leadT: 'square', drum: 'k..hk.h.k..hs.h.' },
  library: { bpm: 76, key: 62, prog: [[0, 3, 7, 10], [5, 8, 12, 15], [-2, 2, 5, 9], [3, 7, 10, 14]], lead: '15.14.12.10.12...7.8.10.12.14...', bass: '0...5...-2...3...', pad: 'triangle', leadT: 'triangle', drum: '....h.......h...' },
  ice: { bpm: 88, key: 64, prog: [[0, 4, 7, 14], [-3, 0, 4, 11], [-5, -1, 2, 9], [-7, -3, 0, 7]], lead: '19.16.14.11.14...19.21.19.16....', bass: '0.......-3......', pad: 'sine', leadT: 'triangle', drum: '..h...h...h...h.' },
  toys: { bpm: 132, key: 65, prog: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], lead: '12.14.16.12.16.19.16.14.12.11.12...', bass: '0.7.0.7.5.12.5.12.', pad: 'square', leadT: 'square', drum: 'k.h.s.h.k.h.s.hh' },
  storm: { bpm: 140, key: 50, prog: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]], lead: '12.15.17.15.19.17.15.12.10.12....', bass: '0.0.0.0.-4.-4.-2.-2.', pad: 'sawtooth', leadT: 'sawtooth', drum: 'k.hskkhsk.hskhss' },
  magma: { bpm: 126, key: 45, prog: [[0, 3, 6], [1, 4, 8], [0, 3, 6], [-1, 3, 6]], lead: '12.13.15.12.18.15.13.12.11.12....', bass: '0.0.12.0.1.1.13.1.', pad: 'sawtooth', leadT: 'square', drum: 'k.k.s.h.k.k.s.hs' },
  crumble: { bpm: 96, key: 48, prog: [[0, 3, 7], [-1, 3, 6], [-2, 2, 5], [-5, -2, 2]], lead: '12...11...10...7.8.10.12...', bass: '0...0...-1...-2...', pad: 'sawtooth', leadT: 'triangle', drum: 'k.......s.......' },
  dream: { bpm: 70, key: 67, prog: [[0, 4, 7, 11], [2, 5, 9, 12], [4, 7, 11, 14], [-3, 0, 4, 7]], lead: '19.16.12.16.19.21.19...16.14.12....', bass: '0.......2.......', pad: 'sine', leadT: 'sine', drum: '' },
  space: { bpm: 80, key: 55, prog: [[0, 7, 14, 16], [-3, 4, 11, 12], [-5, 2, 9, 11], [-7, 0, 7, 14]], lead: '24.19.16.14.16...12.14.16.19....', bass: '0...............', pad: 'sine', leadT: 'triangle', drum: '....h.......h...' },
  clock: { bpm: 120, key: 57, prog: [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], lead: '12.12.15.12.14.14.17.14.12.10.12...', bass: '0.7.0.7.-2.5.-2.5.', pad: 'triangle', leadT: 'square', drum: 'h.h.h.h.h.h.h.hk' },
  throne: { bpm: 100, key: 50, prog: [[0, 3, 7, 10], [-4, 0, 3, 7], [-2, 2, 5, 9], [-5, -1, 2, 7]], lead: '15.14.12.15.19.17.15.14.12...', bass: '0...0...-4...-2...', pad: 'sawtooth', leadT: 'triangle', drum: 'k.......k...s...' },
  rest: { bpm: 66, key: 62, prog: [[0, 4, 7, 11], [5, 9, 12, 16], [-3, 0, 4, 7], [2, 5, 9, 12]], lead: '16...14.12...11.12.14...', bass: '0.......5.......', pad: 'sine', leadT: 'sine', drum: '' },
  summit: { bpm: 112, key: 60, prog: [[0, 4, 7, 11], [-3, 0, 4, 7], [5, 9, 12, 16], [7, 11, 14, 17]], lead: '12.16.19.21.19.16.14.12.14.16.12...', bass: '0.0.7.0.-3.-3.4.-3.', pad: 'triangle', leadT: 'triangle', drum: 'k...h...k.h.h...' },
  final: { bpm: 156, key: 50, prog: [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [-4, 0, 3]], lead: '12.15.19.17.15.17.19.22.20.19.17.15.13.12...', bass: '0.0.12.0.1.1.13.1.-2.-2.10.-2.-4.-4.8.-4.', pad: 'sawtooth', leadT: 'sawtooth', drum: 'k.hsk.hskkhsk.ss' },
  boss: { bpm: 148, key: 52, prog: [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]], lead: '12.12.15.12.18.17.15.13.12...', bass: '0.0.12.0.0.0.13.1.', pad: 'sawtooth', leadT: 'sawtooth', drum: 'k.hsk.hsk.hsk.ss' },
};
export const Bgm = {
  cur: '', timer: 0 as any, step: 0, nodes: [] as AudioNode[],
  play(name: string) { if (this.cur === name) return; this.cur = name; this.step = 0; clearInterval(this.timer); this.timer = 0; if (!ctx) return; this.start(); },
  resume() { if (this.cur && ctx && !this.timer) this.start(); },
  stop() { this.cur = ''; clearInterval(this.timer); this.timer = 0; },
  start() { const s = SONGS[this.cur]; if (!s || !ctx) return; const sp = 60 / s.bpm / 2; let next = ctx.currentTime + .1;
    this.timer = setInterval(() => { if (!ctx) return; if (next < ctx.currentTime - .3) next = ctx.currentTime + .05; /* 画面を閉じていた間の分は鳴らさず、今から続ける */ while (next < ctx.currentTime + .25) { this.tick(s, next, sp); next += sp; this.step++; } }, 60); },
  tick(s: Song, t: number, sp: number) { const c = ctx!; const bar = Math.floor(this.step / 16) % s.prog.length, i = this.step % 16; const ch = s.prog[bar]; const hz = (n: number) => 440 * Math.pow(2, (s.key + n - 69) / 12);
    if (i === 0) for (const n of ch) { const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); o.type = s.pad; o.frequency.value = hz(n); f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.035, t + .4); g.gain.linearRampToValueAtTime(0, t + sp * 16); o.connect(f); f.connect(g); g.connect(bgmBus); g.connect(rev); o.start(t); o.stop(t + sp * 16 + .1); }
    const L = s.lead.split('.'); const ln = L[(this.step) % L.length]; if (ln !== '' && ln !== undefined && (this.step >> 4) % 2 === 1) { const n = +ln; const o = c.createOscillator(), g = c.createGain(); o.type = s.leadT; o.frequency.value = hz(n + 12); env(g, t, .01, .05, sp * 1.8); o.connect(g); g.connect(bgmBus); g.connect(rev); o.start(t); o.stop(t + sp * 2); }
    const B = s.bass.split('.'); const bn = B[i % B.length]; if (bn !== '' && bn !== undefined) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = hz(+bn + ch[0] - 24); env(g, t, .01, .12, sp * 1.6); o.connect(g); g.connect(bgmBus); o.start(t); o.stop(t + sp * 2); }
    const d = s.drum[i]; if (d === 'k') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + .12); env(g, t, .002, .35, .14); o.connect(g); g.connect(bgmBus); o.start(t); o.stop(t + .2); }
    else if (d === 's' || d === 'h') { const s2 = noise(.2), f = c.createBiquadFilter(), g = c.createGain(); f.type = d === 's' ? 'bandpass' : 'highpass'; f.frequency.value = d === 's' ? 1800 : 7000; env(g, t, .002, d === 's' ? .16 : .05, d === 's' ? .12 : .04); s2.connect(f); f.connect(g); g.connect(bgmBus); s2.start(t); s2.stop(t + .2); } },
};

// 帯ごとの環境音(ずっと流れる風・水・火の音と、ときどきの水滴・火の粉・鳴き声)
const AMB: Record<string, { f: number; q: number; g: number; type: BiquadFilterType; ev: () => void; every: [number, number] }> = {
  dungeon: { f: 260, q: .5, g: .05, type: 'lowpass', every: [1.8, 4.5], ev: () => { const f = 900 + Math.random() * 1400; tone('sine', f, f * 1.9, .07, .04); tone('sine', f * .5, f * .45, .25, .015, rev, ctx!.currentTime + .02); } },
  sand: { f: 700, q: .4, g: .06, type: 'bandpass', every: [3, 6], ev: () => { const fl = nzLong(2.4, 500, .5, .05, 1.1, 'bandpass'); fl.frequency.linearRampToValueAtTime(1400, ctx!.currentTime + 1.2); } },
  ice: { f: 1600, q: .6, g: .035, type: 'bandpass', every: [2, 5], ev: () => { const t = ctx!.currentTime; for (let i = 0; i < 3; i++) tone('sine', 2400 + Math.random() * 1800, 3000, .12, .02, seBus, t + i * .08); } },
  magma: { f: 140, q: .7, g: .09, type: 'lowpass', every: [.6, 1.8], ev: () => { nz(.03, 2500 + Math.random() * 2500, 1, .06, 'highpass'); if (Math.random() < .3) tone('sine', 60, 40, .6, .08); } },
  water: { f: 900, q: .5, g: .05, type: 'bandpass', every: [1, 3], ev: () => { const f = 600 + Math.random() * 600; tone('sine', f, f * 2.2, .05, .04); } },
  forest: { f: 1200, q: .5, g: .03, type: 'bandpass', every: [2.5, 6], ev: () => { const t = ctx!.currentTime; for (let i = 0; i < 2 + (Math.random() * 3 | 0); i++) tone('sine', 2600 + Math.random() * 700, 3300, .07, .02, seBus, t + i * .12); } },
  void: { f: 180, q: 1.4, g: .05, type: 'bandpass', every: [3, 7], ev: () => { pad('sine', 110 + Math.random() * 60, 3, .03, 1.2, ctx!.currentTime, 90); } },
  clock: { f: 300, q: .6, g: .025, type: 'lowpass', every: [.5, .5], ev: () => { tone('square', 2400, 2200, .015, .03); } },
  hall: { f: 220, q: .5, g: .025, type: 'lowpass', every: [3, 7], ev: () => { nz(.04, 3000 + Math.random() * 2000, 1, .03, 'highpass'); } },
};
export const Amb = { cur: '', src: null as AudioBufferSourceNode | null, g: null as GainNode | null, timer: 0 as any,
  play(kind: string) { if (!ctx || this.cur === kind) return; this.stop(); this.cur = kind; const A = AMB[kind]; if (!A) return; const c = ctx; const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let br = 0; for (let i = 0; i < d.length; i++) { br = br * .97 + (Math.random() * 2 - 1) * .03; d[i] = br * 6 + (Math.random() * 2 - 1) * .3; }
    const s = c.createBufferSource(); s.buffer = b; s.loop = true; const fl = c.createBiquadFilter(); fl.type = A.type; fl.frequency.value = A.f; fl.Q.value = A.q; const g = c.createGain(); g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(A.g, c.currentTime + 2); s.connect(fl); fl.connect(g); g.connect(seBus); s.start(); this.src = s; this.g = g;
    const tick = () => { if (this.cur !== kind) return; try { A.ev(); } catch { } this.timer = setTimeout(tick, (A.every[0] + Math.random() * (A.every[1] - A.every[0])) * 1000); }; this.timer = setTimeout(tick, 1200); },
  stop() { clearTimeout(this.timer); if (this.g && ctx) { const g = this.g, s = this.src; g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setValueAtTime(g.gain.value, ctx.currentTime); g.gain.linearRampToValueAtTime(0, ctx.currentTime + .8); setTimeout(() => { try { s?.stop(); } catch { } }, 900); } this.src = null; this.g = null; this.cur = ''; } };

// 武器 → 振り音・当たり音
const WS: Record<string, [string, string]> = { sword: ['sw_blade', 'hit_blade'], dagger: ['sw_light', 'hit_blade'], hero: ['sw_blade', 'hit_blade'], katana: ['sw_blade', 'hit_blade'], spear: ['sw_blade', 'hit_blade'], scythe: ['sw_heavy', 'hit_blade'], axe: ['sw_heavy', 'hit_blunt'], hammer: ['sw_heavy', 'hit_blunt'], gunlance: ['sw_heavy', 'hit_blunt'], shield: ['sw_heavy', 'hit_blunt'], fist: ['sw_fist', 'hit_blunt'], bow: ['sw_bow', 'hit_blade'], boomerang: ['sw_light', 'hit_blunt'], fan: ['sw_light', 'hit_magic'], brush: ['sw_light', 'hit_magic'], whip: ['sw_whip', 'hit_blade'], kusari: ['sw_whip', 'hit_blunt'], staff: ['sw_magic', 'hit_magic'], tome: ['sw_magic', 'hit_magic'], harp: ['sw_magic', 'hit_magic'], umbrella: ['sw_light', 'hit_blunt'], gadget: ['sw_gadget', 'hit_blunt'] };
export const wsnd = (w: string) => WS[w] || ['swing', 'hit'];
export const ambOf = (biome: string) => (({ dungeon: 'dungeon', water: 'water', desert: 'sand', storm: 'sand', library: 'hall', toys: 'hall', ice: 'ice', magma: 'magma', crumble: 'dungeon', dream: 'void', space: 'void', throne: 'void', clock: 'clock' }) as Record<string, string>)[biome] || 'dungeon';
