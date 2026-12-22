import * as THREE from 'three';
export interface SheetMeta { cw: number; ch: number; ground: number; cols: number; rows: number; d: number; anims?: Record<string, [number, number][]>; layout?: Record<string, number[]>; wing?: number; }
export interface Sheet extends SheetMeta { key: string; tex: THREE.Texture; img: ImageBitmap | HTMLImageElement; }
const base = import.meta.env.BASE_URL;
export const Assets = {
  meta: {} as Record<string, SheetMeta>, sheets: {} as Record<string, Sheet>, tex: {} as Record<string, THREE.Texture>, news: [] as any[],
  async loadImage(url: string) { const img = new Image(); img.decoding = 'async'; img.src = url; await img.decode(); return img; },
  async init(progress: (p: number) => void) {
    this.meta = await (await fetch(base + 'sprites/meta.json')).json();
    try { this.news = await (await fetch(base + 'data/news.json', { cache: 'no-cache' })).json(); } catch { this.news = []; }
    const keys = Object.keys(this.meta); const fields = ['dungeon_fl_col', 'dungeon_fl_nor', 'dungeon_wl_col', 'dungeon_wl_nor'];
    let n = 0; const total = keys.length + fields.length;
    await Promise.all([
      ...keys.map(async k => { const img = await this.loadImage(base + 'sprites/' + k + '.webp'); const t = new THREE.Texture(img); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; this.sheets[k] = Object.assign({ key: k, tex: t, img }, this.meta[k]); progress(++n / total); }),
      ...fields.map(async f => { const img = await this.loadImage(base + 'field/' + f + '.webp'); const t = new THREE.Texture(img); t.colorSpace = f.endsWith('col') ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; this.tex[f] = t; progress(++n / total); }),
    ]);
  },
};
