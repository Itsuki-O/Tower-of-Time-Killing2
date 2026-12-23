// 部屋を出たときに、形・材質・貼り絵・影の絵を手放す(手放さないと、登るほど端末の記憶を食いつぶして重くなる)
import * as THREE from 'three';
import { Assets } from './assets';
const MAPS = ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'aoMap', 'lightMap'];
export function disposeTree(root: THREE.Object3D) { const keep = new Set<THREE.Texture>(Object.values(Assets.tex)); for (const k in Assets.sheets) { const s = Assets.sheets[k]; keep.add(s.tex); s.pages?.forEach(p => keep.add(p)); } const seen = new Set<any>();
  root.traverse(o => { const m = o as any; if (m.isLight) { m.dispose?.(); return; } if (m.isInstancedMesh) m.dispose(); if (!m.isSprite && m.geometry && !seen.has(m.geometry)) { seen.add(m.geometry); m.geometry.dispose(); }
    for (const mt of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) { if (seen.has(mt)) continue; seen.add(mt); for (const k of MAPS) { const t = mt[k] as THREE.Texture | undefined; if (t && !keep.has(t) && !seen.has(t) && !(t as any).userData?.shared) { seen.add(t); t.dispose(); } } /* 自作の描き方(シェーダ)が持つ絵も手放す */ const U = mt.uniforms; if (U) for (const k in U) { const t = U[k]?.value; if (t?.isCanvasTexture && !keep.has(t) && !seen.has(t) && !t.userData?.shared) { seen.add(t); t.dispose(); } } mt.dispose(); } }); }
// ひとつの物を画面から外し、形と材質を手放す(共有の絵は残す)
export function rmObj(o: THREE.Object3D) { o.parent?.remove(o); o.traverse(c => { const m = c as any; if (!m.isSprite) m.geometry?.dispose?.(); for (const x of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) x.dispose(); }); }
