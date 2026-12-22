import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Platform } from '../platform';

export class Renderer {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam: THREE.PerspectiveCamera; comp: EffectComposer; bloom: UnrealBloomPass;
  low = new URLSearchParams(location.search).has('lowgfx'); camTarget = new THREE.Vector3(); camOff = new THREE.Vector3(0, 13.5, 17.5); shake = 0; zoom = 1;
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: !Platform.mobile, powerPreference: 'high-performance' });
    this.r.setPixelRatio(this.low ? .5 : Math.min(devicePixelRatio, Platform.mobile ? 1.5 : 2));
    this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.05;
    this.cam = new THREE.PerspectiveCamera(36, 1, 0.5, 200);
    this.scene.fog = new THREE.Fog(0x0b0a18, 30, 70); this.scene.background = new THREE.Color(0x07061a);
    this.comp = new EffectComposer(this.r);
    this.comp.addPass(new RenderPass(this.scene, this.cam));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), Platform.mobile ? 0.55 : 0.7, 0.5, 0.82);
    this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass());
    addEventListener('resize', () => this.resize()); this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight; this.r.setSize(w, h, false); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  follow(x: number, z: number, dt: number, snap = false) {
    const k = snap ? 1 : 1 - Math.exp(-dt * 6);
    this.camTarget.x += (x - this.camTarget.x) * k; this.camTarget.z += (z - this.camTarget.z) * k;
    const o = this.camOff.clone().multiplyScalar(this.zoom);
    let sx = 0, sy = 0; if (this.shake > 0) { sx = (Math.random() - .5) * this.shake; sy = (Math.random() - .5) * this.shake; this.shake = Math.max(0, this.shake - dt * 2.2); }
    this.cam.position.set(this.camTarget.x + o.x + sx, this.camTarget.y + o.y + sy, this.camTarget.z + o.z);
    this.cam.lookAt(this.camTarget.x + sx * .5, 0.6, this.camTarget.z - 1.2);
  }
  render() { if (this.low) this.r.render(this.scene, this.cam); else this.comp.render(); }
  // ワールド座標→画面座標(ダメージ数字など)
  toScreen(v: THREE.Vector3) { const p = v.clone().project(this.cam); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, vis: p.z < 1 }; }
}
