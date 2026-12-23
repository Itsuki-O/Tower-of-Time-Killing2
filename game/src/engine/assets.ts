import * as THREE from 'three';
import { Save } from '../game/save';
export interface SheetMeta { cw: number; ch: number; ground: number; cols: number; rows: number; d: number; anims?: Record<string, [number, number][]>; layout?: Record<string, number[]>; wing?: number; bh?: number; bw?: number; hue0?: number; }
export interface Sheet extends SheetMeta { key: string; tex: THREE.Texture; img: ImageBitmap | HTMLImageElement; rects?: number[][]; pages?: THREE.Texture[]; pw?: number[][]; }
const base = import.meta.env.BASE_URL;
// HD-2D版のドット絵(sprites_hd/)。?oldart で改修前の絵(sprites/)に戻せる。HD版に無いものは元の絵を使う
const OLD = typeof location !== 'undefined' && new URLSearchParams(location.search).has('oldart'); let HDM: Set<string> = new Set();
const sp = (f: string) => (!OLD && HDM.has(f) ? 'sprites_hd/' : 'sprites/') + f;
export const Assets = {
  meta: {} as Record<string, SheetMeta>, sheets: {} as Record<string, Sheet>, tex: {} as Record<string, THREE.Texture>, news: [] as any[],
  // 画像の読み込み: 失敗や待ちぼうけのときは3回までやり直す(電波が途切れても進行不能にしない)
  async loadImage(url: string) { let err: any; for (let n = 0; n < 3; n++) { try { const img = new Image(); img.decoding = 'async'; img.src = n ? url + (url.includes('?') ? '&' : '?') + 'r=' + n : url; await Promise.race([img.decode(), new Promise((_, no) => setTimeout(() => no(new Error('時間切れ ' + url)), 20000))]); return img; } catch (e) { err = e; await new Promise(r => setTimeout(r, 500 * (n + 1))); } } throw err; },
  emeta: {} as Record<string, SheetMeta>, roster: null as any, _fl: {} as Record<string, Promise<void>>, _sh: {} as Record<string, Promise<void>>,
  // 階層テーマの床・壁はその層に入るときに読み込む
  field(set: string) { if (this.tex[set + '_fl_col']) return Promise.resolve(); if (this._fl[set]) return this._fl[set];
    return this._fl[set] = Promise.all(['fl_col', 'fl_nor', 'wl_col', 'wl_nor'].map(async t => { const img = await this.loadImage(base + 'field/' + set + '_' + t + '.webp'); const tx = new THREE.Texture(img); tx.colorSpace = t.endsWith('nor') ? THREE.NoColorSpace : THREE.SRGBColorSpace; tx.anisotropy = 4; tx.needsUpdate = true; this.tex[set + '_' + t] = tx; })).then(() => { }).catch(e => { console.error('[field]', e); delete this._fl[set]; for (const t of ['fl_col', 'fl_nor', 'wl_col', 'wl_nor']) this.tex[set + '_' + t] ||= this.tex['b_dungeon_' + t]; }); },
  // 使い終わった地域の床と壁の絵を手放す
  trimField(now: string) { const base0 = ['b_dungeon', 'lobby', 'train']; for (const key of Object.keys(this.tex)) { const m = /^(.+)_(fl|wl)_(col|nor)$/.exec(key); if (!m || m[1] === now || base0.includes(m[1])) continue; const x = this.tex[key]; if (x && x !== this.tex[`b_dungeon_${m[2]}_${m[3]}`]) x.dispose(); delete this.tex[key]; delete this._fl[m[1]]; } },
  // 敵の絵も必要になったときに読み込む
  sheet(k: string) { if (!k || k.startsWith('@') || this.sheets[k]) return Promise.resolve(); if (this._sh[k]) return this._sh[k]; const m = this.emeta[k]; if (!m) return Promise.resolve();
    return this._sh[k] = this.loadImage(base + sp(((m as any).dir || 'e') + '/' + k + '.webp')).then(img => { const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = OLD ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; this.sheets[k] = Object.assign({ key: k, tex: t, img }, m) as any; }).catch(e => { console.error('[sheet]', k, e); delete this._sh[k]; }); },
  // 使い終わった敵の絵を手放す(501体ぶんを抱えこまないように、直近の階のぶんだけ残す)
  keep: [] as string[],
  trim(now: string[]) { this.keep = [...now, ...this.keep.filter(k => !now.includes(k))]; while (this.keep.length > Math.max(18, now.length)) { const k = this.keep.pop()!; if (k !== 'exhero' && k !== 'dummy') this.drop(k); } },
  drop(k: string) { const s = this.sheets[k]; if (!s) return; s.tex.dispose(); delete this.sheets[k]; delete this._sh[k]; },
  async atlas(name: string, key: string) { const A = await (await fetch(base + sp(name + '.atlas.json'))).json(); const pages = await Promise.all(A.pages.map(async (_: any, i: number) => { const img = await this.loadImage(base + sp(name + '_' + i + '.webp')); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = OLD ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }));
    const S: any = { key, tex: pages[0], img: null, cw: 1, ch: 1, ground: 0, cols: 1, rows: 1, d: A.d, rects: A.rects, pages, pw: A.pages, layout: A.layout };
    if (this.sheets[key] && this.sheets[key].rects) { const O: any = this.sheets[key]; const off = O.rects.length, poff = O.pages.length; O.rects.push(...A.rects.map((r: number[]) => [r[0] + poff, ...r.slice(1)])); O.pages.push(...pages); O.pw.push(...A.pages); for (const k in A.layout) O.layout[k] = A.layout[k].map((c: number) => c + off); return O; }
    this.sheets[key] = S; return S; },
  suf() { const o = Save.d.outfit; return o && o !== 'base' ? '-' + o : ''; },
  sheetsFor(keys: string[]) { return Promise.all([...new Set(keys)].map(k => this.sheet(k))); },
  async init(progress: (p: number) => void) {
    try { if (!OLD) HDM = new Set((await (await fetch(base + 'sprites_hd/manifest.json', { cache: 'no-cache' })).json()).files); } catch { HDM = new Set(); }
    this.meta = await (await fetch(base + sp('meta.json'))).json(); this.emeta = await (await fetch(base + sp('e/meta.json'))).json(); if (!OLD) { try { Object.assign(this.emeta, await (await fetch(base + 'sprites_hd/n/meta.json')).json()); } catch { } } this.roster = await (await fetch(base + (OLD ? 'data/roster_old.json' : 'data/roster.json'))).json();
    try { this.news = await (await fetch(base + 'data/news.json', { cache: 'no-cache' })).json(); } catch { this.news = []; }
    delete (this.meta as any).hero; const keys = Object.keys(this.meta); const fields = ['b_dungeon', 'lobby', 'train'].flatMap(k => ['fl_col', 'fl_nor', 'wl_col', 'wl_nor'].map(t => k + '_' + t + '.webp')).concat(['stone.png', 'flame.png']);
    let n = 0; const total = keys.length + fields.length;
    const loadAtlas = (name: string, key: string) => this.atlas(name, key);
    const _unused = async (name: string, key: string) => { const A = await (await fetch(base + 'sprites/' + name + '.atlas.json')).json(); const pages = await Promise.all(A.pages.map(async (_: any, i: number) => { const img = await this.loadImage(base + 'sprites/' + name + '_' + i + '.webp'); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = OLD ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; })); this.sheets[key] = { key, tex: pages[0], img: null as any, cw: 1, ch: 1, ground: 0, cols: 1, rows: 1, d: A.d, rects: A.rects, pages, pw: A.pages, layout: A.layout }; };
    await Promise.all([loadAtlas('hero3' + this.suf(), 'hero'),
      ...keys.map(async k => { const img = await this.loadImage(base + sp(k + '.webp')); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = OLD ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; this.sheets[k] = Object.assign({ key: k, tex: t, img }, this.meta[k]); progress(++n / total); }),
      ...fields.map(async f => { const img = await this.loadImage(base + 'field/' + f); const k = f.replace(/\.(webp|png)$/, ''); const t = new THREE.Texture(img); t.colorSpace = k.endsWith('nor') ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 4; if (k === 'flame') { t.magFilter = THREE.NearestFilter; t.minFilter = OLD ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; } t.needsUpdate = true; this.tex[k] = t; progress(++n / total); }),
    ]);
  },
};

export const isOldArt = () => OLD;
// 画面用の絵(顔・全身・カットイン・武器アイコン)。?oldart で改修前の ui/ に戻せる
// 顔・全身・肖像は、ゲーム中のキャラと同じ立体から作ったドット絵(ui_px/)で統一
export const uiArt = (f: string) => { const at = (x: string) => import.meta.env.BASE_URL + (OLD ? 'ui/' : /^(face_|cut|outfit_|guide|portrait_)/.test(x) ? 'ui_px/' : 'ui_hd/') + x; return f ? at(f) : at(''); };
