// 部屋の明かりの数をいつも同じにする。数が変わるたびに、部屋じゅうの材質の描画プログラムが作り直されてカクつくため。
// 足りない分は「光っていない予備」を置いておき、階段や試練の装置はその予備を光らせて使う。
import * as THREE from 'three';
import type { Room } from './field';
export function fixLights(R: Room, n: number) { const L: THREE.PointLight[] = []; R.group.traverse(o => { if ((o as any).isPointLight) L.push(o as THREE.PointLight); }); const room = n - 1; // ひとつは必ず予備に残す
  if (L.length > room) { const w = (l: THREE.PointLight) => (R.lights.includes(l) ? 100 : 0) + l.intensity * Math.sqrt(l.distance || 10); L.sort((a, b) => w(b) - w(a)); for (const l of L.splice(room)) l.visible = false; }
  R.spare = []; for (let i = L.length; i < n; i++) { const l = new THREE.PointLight(0xffffff, 0, 1, 2); l.position.set(0, -30, 0); R.group.add(l); R.spare.push(l); } }
export function spareLight(R: Room, col: number, power: number, dist: number, decay: number) { const l = R.spare?.pop() || new THREE.PointLight(); if (!l.parent) l.visible = false; l.color.set(col); l.intensity = power; l.distance = dist; l.decay = decay; return l; }
