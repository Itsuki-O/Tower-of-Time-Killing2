// 同じ絵を別の貼り方で使うための複製。three.js の複製は、そのたびに元の絵を描画装置へ丸ごと送り直してしまうので、
// 「送り直しの印」を付けずに複製する(残像・石壁・炎などで大量に使うため、引っかかりの大きな原因だった)
import * as THREE from 'three';
{ const P = THREE.Texture.prototype as any; const cl = P.clone; P.clone = function (...a: any[]) { const v = this.source.version, tv = this.version; const c = cl.apply(this, a); this.source.version = v; this.version = tv; c.version = Math.max(1, tv); return c; }; }
export const share = (t: THREE.Texture) => t.clone();
