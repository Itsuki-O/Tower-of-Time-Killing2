import * as THREE from 'three';
export interface SheetMeta { cw: number; ch: number; ground: number; cols: number; rows: number; d: number; anims?: Record<string, [number, number][]>; layout?: Record<string, number[]>; wing?: number; }
export interface Sheet extends SheetMeta { key: string; tex: THREE.Texture; img: ImageBitmap | HTMLImageElement; rects?: number[][]; pages?: THREE.Texture[]; pw?: number[][]; }
const base = import.meta.env.BASE_URL;
export const Assets = {
  meta: {} as Record<string, SheetMeta>, sheets: {} as Record<string, Sheet>, tex: {} as Record<string, THREE.Texture>, news: [] as any[],
  async loadImage(url: string) { const img = new Image(); img.decoding = 'async'; img.src = url; await img.decode(); return img; },
  async init(progress: (p: number) => void) {
    this.meta = await (await fetch(base + 'sprites/meta.json')).json();
    try { this.news = await (await fetch(base + 'data/news.json', { cache: 'no-cache' })).json(); } catch { this.news = []; }
    delete (this.meta as any).hero; const keys = Object.keys(this.meta); const fields = ['dungeon', 'lobby', 'train'].flatMap(k => ['fl_col', 'fl_nor', 'wl_col', 'wl_nor'].map(t => k + '_' + t + '.webp')).concat(['stone.png', 'flame.png']);
    let n = 0; const total = keys.length + fields.length;
    const loadAtlas = async (name: string, key: string) => { const A = await (await fetch(base + 'sprites/' + name + '.atlas.json')).json(); const pages = await Promise.all(A.pages.map(async (_: any, i: number) => { const img = await this.loadImage(base + 'sprites/' + name + '_' + i + '.webp'); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; })); this.sheets[key] = { key, tex: pages[0], img: null as any, cw: 1, ch: 1, ground: 0, cols: 1, rows: 1, d: A.d, rects: A.rects, pages, pw: A.pages, layout: A.layout }; };
    await Promise.all([loadAtlas('hero3', 'hero'),
      ...keys.map(async k => { const img = await this.loadImage(base + 'sprites/' + k + '.webp'); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; this.sheets[k] = Object.assign({ key: k, tex: t, img }, this.meta[k]); progress(++n / total); }),
      ...fields.map(async f => { const img = await this.loadImage(base + 'field/' + f); const k = f.replace(/\.(webp|png)$/, ''); const t = new THREE.Texture(img); t.colorSpace = k.endsWith('nor') ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 4; if (k === 'flame') { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; } t.needsUpdate = true; this.tex[k] = t; progress(++n / total); }),
    ]);
  },
};
