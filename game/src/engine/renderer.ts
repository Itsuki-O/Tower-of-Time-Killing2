import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Platform } from '../platform';

// 自作の描画プログラムは、使う材質がひとつもなくなると three.js の中で番号ごと忘れられ、次に同じ技が出たときに一から作り直しになる(カクつきの原因)。
// 同じ中身の材質を、最初のひとつだけ手放さずに取っておく
let _pr: any = null; const kept = new Map<string, Set<string>>(); { const P = THREE.ShaderMaterial.prototype as any, d0 = THREE.Material.prototype.dispose; P.dispose = function () { const v = this.vertexShader, f = this.fragmentShader; let s = kept.get(f); if (!s) kept.set(f, s = new Set()); if (!s.has(v) && !this.__kept && _pr?.has(this) && _pr.get(this).currentProgram) { /* 一度も描かれていない材質を残しても役に立たない(描画準備が毎回作り直しになる) */ s.add(v); this.__kept = true; for (const k in this.uniforms) if (this.uniforms[k]?.value?.isTexture) this.uniforms[k].value = null; return; } if (!this.__kept) d0.call(this); }; }
// 点の光は、届く範囲の外では計算を省く(部屋の灯が多いほど効く。見た目は同じ)
{ const C: any = THREE.ShaderChunk; const a = C.lights_fragment_begin as string; const k = a.indexOf('NUM_SPOT_LIGHTS', a.indexOf('getPointLightInfo')); const h = a.slice(0, k), r = h.replace(/RE_Direct\( directLight,[^;]*;/g, 'if ( directLight.visible ) { $& }'); if (r !== h) C.lights_fragment_begin = r + a.slice(k);
  C.lights_pars_begin = (C.lights_pars_begin as string).replace('vec3 lVector = pointLight.position - geometryPosition;', 'vec3 lVector = pointLight.position - geometryPosition;\n\t\tif ( pointLight.distance > 0.0 && dot( lVector, lVector ) > pointLight.distance * pointLight.distance ) { light.color = vec3( 0.0 ); light.direction = vec3( 0.0, 1.0, 0.0 ); light.visible = false; return; }'); }
export class Renderer {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam: THREE.PerspectiveCamera; comp: EffectComposer; bloom: UnrealBloomPass; hd: ShaderPass;
  low = new URLSearchParams(location.search).has('lowgfx'); camTarget = new THREE.Vector3(); camOff = new THREE.Vector3(0, 13.8, 22); shake = 0; zoom = 1;
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: !Platform.mobile, powerPreference: 'high-performance' });
    this.r.setPixelRatio(this.low ? .5 : Math.min(devicePixelRatio, 2));
    _pr = (this.r as any).properties;
    this.r.shadowMap.enabled = !new URLSearchParams(location.search).has('noshadow'); this.r.shadowMap.type = Platform.mobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; this.r.shadowMap.autoUpdate = false; this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.05;
    this.cam = new THREE.PerspectiveCamera(38, 1, 0.5, 950);
    this.scene.fog = new THREE.Fog(0x0b0a18, 30, 70); this.scene.background = new THREE.Color(0x07061a);
    this.comp = new EffectComposer(this.r);
    this.pass = new RenderPass(this.scene, this.cam); this.comp.addPass(this.pass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), Platform.mobile ? 0.55 : 0.7, 0.5, 0.82);
    { const B = this.bloom, set0 = B.setSize.bind(B); const k = Platform.mobile ? .5 : .75; B.setSize = (w: number, h: number) => set0(Math.max(64, Math.round(w * k)), Math.max(64, Math.round(h * k))); }
    this.comp.addPass(this.bloom); /* 階調と色の変換は、次の仕上げといっしょに1回で済ませる(画面全体の塗りを1回へらす) */
    // HD-2D風の仕上げ: 上下がぼける(ミニチュア感)・色味・周辺減光
    this.hd = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocus: { value: .5 }, uBand: { value: .26 }, uBlur: { value: Platform.mobile ? 2.0 : 3.0 }, uWarm: { value: 1 }, uSh: { value: new THREE.Vector3(.86, .88, 1.12) }, uHi: { value: new THREE.Vector3(1.08, 1, .88) }, uSat: { value: 1.12 }, uHaze: { value: new THREE.Vector4(0, 0, 0, 0) }, uTime: { value: 0 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uFocus,uBand,uBlur,uWarm,uSat,uTime;uniform vec3 uSh,uHi;uniform vec4 uHaze;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 px(vec2 u){return min(texture2D(tDiffuse,u).rgb,vec3(6.));}
      void main(){float d=abs(vUv.y-uFocus)*(vUv.y>uFocus?1.0:1.25);float k=smoothstep(uBand,uBand+0.28,d)*uBlur;vec3 c=px(vUv);
       if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<16;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/4.0;vec2 o=vec2(cos(a),sin(a))*r*k/uRes;vec3 q=px(vUv+o);float g=1.0/(1.0+0.6*max(q.r,max(q.g,q.b)));s+=q*g*1.5;w+=g*1.5;}c=s/w;}
#if defined( TONE_MAPPING )
       c=toneMapping(c);
#endif
       c=linearToOutputTexel(vec4(c,1.0)).rgb;
       c=mix(c,uHaze.rgb,uHaze.a*smoothstep(0.55,1.0,vUv.y)*0.6);float l=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(l),c,uSat);
       c=mix(c,c*uSh,(1.0-smoothstep(0.0,0.45,l))*0.5*uWarm);c=mix(c,c*uHi,smoothstep(0.4,1.0,l)*0.45*uWarm);c=c*c*(3.0-2.0*c)*0.25+c*0.75;c+=(hh(vUv*uRes+fract(uTime)*91.0)-0.5)*0.025;
       vec2 v=vUv-0.5;v.x*=uRes.x/uRes.y*0.7;c*=1.0-smoothstep(0.35,0.95,length(v))*0.55;
       gl_FragColor=vec4(c,1.0);}` });
    this.comp.addPass(this.hd);
    addEventListener('resize', () => this.resize()); this.resize();
  }
  // 別の舞台(星脈の回路の中央など)を代わりに映す
  pass!: RenderPass; alt: { scene: THREE.Scene; cam: THREE.PerspectiveCamera } | null = null;
  resize() { this.busyT = 90; const w = innerWidth, h = innerHeight; this.r.setSize(w, h, false); if (this.fixed) { const b = this.fixed.box; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.fitRoom(b[0], b[1], b[2], b[3], b[4]); } this.comp.setSize(w, h); if (this.hd) (this.hd.uniforms.uRes.value as THREE.Vector2).set(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  fixed: { x: number; z: number; zoom: number; box: number[]; pan?: boolean } | null = null;
  // 部屋全体が収まる固定カメラ(床の四隅と奥の壁の上端が画面に入る距離を探す)
  fitRoom(x0: number, x1: number, z0: number, z1: number, wallH = 4) {
    // 縦向きの画面では部屋全体を入れると小さすぎるので、主人公を追う(幅およそ12mが見える)
    if (innerWidth / innerHeight < .85) { const cz = (z0 + z1) / 2 + 1.2; const hw = Math.tan(this.cam.fov * Math.PI / 360) * (innerWidth / innerHeight); const zoom = 6.1 / hw / this.camOff.length(); this.fixed = { x: (x0 + x1) / 2, z: cz, zoom, box: [x0, x1, z0, z1, wallH], pan: true }; this.zoom = zoom; return; }
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2 + 1.2; let zoom = .6; const pts = [[x0, 0, z1 + .6], [x1, 0, z1 + .6], [x0, wallH * .55, z0], [x1, wallH * .55, z0], [cx, wallH * .8, z0]];
    for (let i = 0; i < 80; i++) { this.camTarget.set(cx, 0, cz); const o = this.camOff.clone().multiplyScalar(zoom); this.cam.position.set(cx + o.x, o.y, cz + o.z); this.cam.lookAt(cx, .6, cz - 2.6); this.cam.updateMatrixWorld(); let ok = true; for (const p of pts) { const v = new THREE.Vector3(p[0], p[1], p[2]).project(this.cam); if (Math.abs(v.x) > .97 || v.y > .9 || v.y < -.93) { ok = false; break; } } if (ok) break; zoom += .02; }
    this.fixed = { x: cx, z: cz, zoom, box: [x0, x1, z0, z1, wallH] }; this.zoom = zoom; this.camTarget.set(cx, 0, cz); }
  focus: { x: number; z: number; zoom: number; k: number; tk: number } | null = null;
  // 頂の決闘: ふたりの間を映し、離れるほど引く。足場の外は映しすぎない
  duel: (() => { x: number; z: number; ex: number; ez: number } | null) | null = null; private duK = 0; private duZ = 1; private duX = 0; private duY = 0; duelWide = false;
  follow(x: number, z: number, dt: number, snap = false) {
    if (this.fixed?.pan) { const b = this.fixed.box; const m = Math.min(5.2, (b[1] - b[0]) / 2); x = Math.max(b[0] + m, Math.min(b[1] - m, x)); z = Math.max(b[2] + 7.4, Math.min(b[3] - 1, z)) + 1.7; this.zoom = this.fixed.zoom; } else if (this.fixed) { x = this.fixed.x; z = this.fixed.z; this.zoom = this.fixed.zoom; snap = true; }
    if (this.duel && this.fixed) { const D = this.duel(); const q = 1 - Math.exp(-dt * 2.6), b = this.fixed.box; if (D) { const d = Math.hypot(D.x - D.ex, D.z - D.ez); const tz = this.duelWide ? this.fixed.zoom * .88 : this.fixed.zoom * Math.min(1, .6 + Math.max(0, d - 8) * .026); const tx = this.duelWide ? this.fixed.x : (D.x + D.ex) / 2, ty = this.duelWide ? this.fixed.z : (D.z + D.ez) / 2 + 1.2; if (this.duK < .01) { this.duX = x; this.duY = z; this.duZ = this.fixed.zoom; } this.duX += (tx - this.duX) * q; this.duY += (ty - this.duY) * q; this.duZ += (tz - this.duZ) * q; } this.duK += ((D ? 1 : 0) - this.duK) * q; const k = this.duK; x += (Math.max(b[0] + 9, Math.min(b[1] - 9, this.duX)) - x) * k; z += (Math.max(b[2] + 8, Math.min(b[3] - 5, this.duY)) - z) * k; this.zoom += (this.duZ - this.zoom) * k; } else this.duK = 0;
    if (this.focus) { const F = this.focus; F.k += (F.tk - F.k) * Math.min(1, dt * 2.5); x += (F.x - x) * F.k; z += (F.z + 1.5 - z) * F.k; this.zoom += (F.zoom - this.zoom) * F.k; if (F.tk === 0 && F.k < .01) this.focus = null; }
    const k = snap ? 1 : 1 - Math.exp(-dt * 6);
    this.camTarget.x += (x - this.camTarget.x) * k; this.camTarget.z += (z - this.camTarget.z) * k;
    const o = this.camOff.clone().multiplyScalar(this.zoom);
    let sx = 0, sy = 0; if (this.shake > 0) { sx = (Math.random() - .5) * this.shake; sy = (Math.random() - .5) * this.shake; this.shake = Math.max(0, this.shake - dt * 2.2); }
    this.cam.position.set(this.camTarget.x + o.x + sx, this.camTarget.y + o.y + sy, this.camTarget.z + o.z);
    this.sway += dt; const bx = Math.sin(this.sway * .37) * .05 + Math.sin(this.sway * .91) * .02, by = Math.sin(this.sway * .29 + 1) * .04; this.cam.position.x += bx; this.cam.position.y += by;
    this.cam.lookAt(this.camTarget.x + sx * .5 + bx * .6, 0.6, this.camTarget.z - 2.6);
  }
  // ピント送り: 主人公の高さに合わせて、ぼけない帯を動かす(ミニチュア感を保ちつつ見失わない)
  focusOn(x: number, y: number, z: number, dt: number) { const p = new THREE.Vector3(x, y, z).project(this.cam); const fy = Math.max(.3, Math.min(.7, (p.y + 1) / 2)); const u = this.hd.uniforms.uFocus; u.value += (fy - u.value) * Math.min(1, dt * 3); }
  // ゆるやかな手持ちの揺れ(ごく小さく)
  sway = 0;
  nopost = new URLSearchParams(location.search).has('nopost');
  // 自動の画質合わせ: 重いときは解像度を少し下げ、余裕があれば戻す(なめらかさ優先)
  ft = 16; fT = 0; last = performance.now(); prMax = Math.min(devicePixelRatio, 2); prMin = Math.min(devicePixelRatio, Platform.mobile ? 1.1 : .85); auto = true;
  adapt() { const now = performance.now(); const d = Math.min(100, now - this.last); this.last = now; this.ft = this.ft * .95 + d * .05; this.fT += d; if (!this.auto || this.low || this.fT < 1500) return; this.fT = 0; const pr = this.r.getPixelRatio();
    if (this.ft > 21 && pr > this.prMin) { this.setPR(Math.max(this.prMin, pr * .88)); if (this.ft > 30 && this.r.shadowMap.enabled) { this.r.shadowMap.enabled = false; this.scene.traverse(o => { const m = (o as any).material; if (m) m.needsUpdate = true; }); } } else if (this.ft < 14.5 && pr < this.prMax) this.setPR(Math.min(this.prMax, pr * 1.1)); }
  setPR(pr: number) { this.r.setPixelRatio(pr); this.comp.setPixelRatio(pr); this.resize(); }
  // 使い終わった描画プログラムを捨てさせない: 捨てると、次に同じ技が出た瞬間に作り直しでカクつく
  busyT = 90; wake(n = 40) { this.busyT = Math.max(this.busyT, n); }
  pinT = 0; pin() { const P = this.r.info.programs as any[] | null; if (P) for (const p of P) if (!p.__pin) { p.__pin = 1; p.usedTimes++; } }
  lastS: any = null;
  render() { this.adapt(); if (++this.pinT % 20 === 0) this.pin(); /* 影は、動くものがあるときだけこまめに描き直す */ if (this.busyT > 0 ? this.pinT % (Platform.mobile ? 3 : 2) === 0 : this.pinT % 24 === 0) this.r.shadowMap.needsUpdate = true; this.busyT--; (this.hd.uniforms.uTime.value as number) += .016; /* 場面が替わった最初のコマは必ず影を描く(影の絵がまだ無いと、地面が一瞬抜けて見える) */ const S = this.alt?.scene || this.scene; if (S !== this.lastS) { this.lastS = S; this.r.shadowMap.needsUpdate = true; } const C = this.alt?.cam || this.cam; this.pass.scene = S; this.pass.camera = C; if (this.nopost) this.r.render(S, C); else this.comp.render(); }
  // ワールド座標→画面座標(ダメージ数字など)
  toScreen(v: THREE.Vector3) { const p = v.clone().project(this.cam); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, vis: p.z < 1 }; }
}
