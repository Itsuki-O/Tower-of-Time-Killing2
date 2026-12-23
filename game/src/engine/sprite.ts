import * as THREE from 'three';
import { Sheet, isOldArt } from './assets';
export const PX = 1 / 24; // 1ドット=1/24m
// キャラの照明(HD-2D): 帯の環境光+近くのたいまつ・技の光+左上からの縁の光。全キャラで共有する値
export const SL = { uAmb: { value: new THREE.Color(1, 1, 1) }, uLp: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 1)) }, uLc: { value: Array.from({ length: 6 }, () => new THREE.Color(0, 0, 0)) }, uRim: { value: new THREE.Color(0, 0, 0) } };
const fl: { i: number; t: number; T: number; c: THREE.Color }[] = [];
export function spriteFlash(x: number, y: number, z: number, col: number | THREE.Color, power = 1, dur = .4) { let i = 4; if (fl.length) i = fl[fl.length - 1].i === 4 ? 5 : 4; const o = fl.findIndex(f => f.i === i); if (o >= 0) fl.splice(o, 1); SL.uLp.value[i].set(x, y, z, 3 + power * 3); const c = new THREE.Color(col as any).multiplyScalar(Math.min(1.6, .6 + power * .5)); fl.push({ i, t: 0, T: dur, c }); SL.uLc.value[i].copy(c); }
export function spriteLightTick(dt: number) { for (let k = fl.length - 1; k >= 0; k--) { const f = fl[k]; f.t += dt; const a = Math.max(0, 1 - f.t / f.T); SL.uLc.value[f.i].copy(f.c).multiplyScalar(a * a); if (a <= 0) fl.splice(k, 1); } }
export function spriteRoomLights(amb: THREE.Color, rim: THREE.Color, lights: { x: number; y: number; z: number; c: THREE.Color; r: number }[]) { SL.uAmb.value.copy(amb); SL.uRim.value.copy(rim); for (let i = 0; i < 4; i++) { const L = lights[i]; if (L) { SL.uLp.value[i].set(L.x, L.y, L.z, L.r); SL.uLc.value[i].copy(L.c); } else { SL.uLp.value[i].set(0, -99, 0, 1); SL.uLc.value[i].setRGB(0, 0, 0); } } }
const VS = `varying vec2 vUv;varying float vY;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vY=position.y;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `uniform sampler2D map;uniform vec4 uRect;uniform float uHue0,uFlip,uFlash,uOpacity,uDissolve,uEmerge,uLight,uH;uniform vec3 uFlashCol,uEdgeCol,uTint,uAmb,uRim;uniform vec4 uHue;uniform vec4 uLp[6];uniform vec3 uLc[6];uniform vec2 uTx;varying vec2 vUv;varying float vY;varying vec3 vW;
vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=vUv;if(uFlip>0.5)uv.x=1.0-uv.x;vec4 c=texture2D(map,vec2(uRect.x+uv.x*uRect.z,uRect.y+uv.y*uRect.w));if(c.a<0.5)discard;
 vec3 base=c.rgb;if(uHue.w>2.5){vec3 h=rgb2hsv(base);float skin=step(h.x,0.11)+step(0.97,h.x);skin=clamp(skin,0.,1.)*step(h.y,0.62)*step(0.45,h.z);float gold=step(0.095,h.x)*step(h.x,0.17)*step(0.42,h.y);float keep=smoothstep(0.06,0.2,h.y)*(1.-max(skin,gold));if(uHue.w>3.5)h.x=mix(h.x,uHue.x,keep);else h.x=fract(h.x+uHue.x*keep);h.y=min(1.,mix(h.y,h.y*uHue.y,keep));h.z*=mix(1.,uHue.z,keep);base=hsv2rgb(h);}else if(uHue.w>0.5){vec3 h=rgb2hsv(base);if(uHue.w>1.5){float keep=smoothstep(0.05,0.25,h.y);if(uHue0>=0.0){float dh=fract(uHue.x-uHue0+0.5)-0.5;float ds=abs(fract(h.x-uHue0+0.5)-0.5);h.x=fract(h.x+dh*keep*(1.0-0.85*smoothstep(0.1,0.26,ds)));}else h.x=mix(h.x,uHue.x,keep);h.y=min(1.,mix(h.y,max(h.y,0.35),keep)*uHue.y);}else{h.x=fract(h.x+uHue.x);h.y=min(1.,h.y*uHue.y);}h.z*=uHue.z;base=hsv2rgb(h);}
 vec3 li=uAmb;for(int i=0;i<6;i++){vec3 d=vW-uLp[i].xyz;float k=max(0.0,1.0-length(d)/uLp[i].w);li+=uLc[i]*k*k;}
 vec2 tu=vec2(uRect.x+uv.x*uRect.z,uRect.y+uv.y*uRect.w);float an=texture2D(map,tu+vec2((uFlip>0.5?1.0:-1.0)*uTx.x*1.5,uTx.y*1.5)).a;float rim=step(an,0.5);
 vec3 col=base*uLight*uTint*min(li,vec3(1.9));col+=uRim*rim*(0.6+0.4*dot(base,vec3(0.33)));col=mix(col,uFlashCol,uFlash);
 float n=vn(vUv*vec2(18.0,26.0));
 if(uDissolve>0.0){float t=n*0.85+vUv.y*0.15;if(t<uDissolve)discard;float e=smoothstep(uDissolve+0.08,uDissolve,t);col=mix(col,uEdgeCol*2.2,e);}
 if(uEmerge<1.0){float lim=uEmerge*1.15-0.08+n*0.08;if(vUv.y>lim)discard;float e=smoothstep(lim-0.12,lim,vUv.y);col=mix(col,vec3(0.75,0.45,1.0)*1.8,e);col=mix(col,vec3(0.35,0.15,0.6),(1.0-uEmerge)*0.5);}
 gl_FragColor=vec4(col,uOpacity);}`;
export class Actor {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; shadow: THREE.Mesh; sheet: Sheet; anims: Record<string, [number, number][]>;
  cur = ''; fi = 0; t = 0; loop = true; done = false; speed = 1; scale: number;
  constructor(sheet: Sheet, scene: THREE.Object3D, scale = 1, anims?: Record<string, [number, number][]>) {
    scale *= 1.06; // キャラクターをフィールドに対してほんの少し大きく
    this.sheet = sheet; this.scale = scale; this.anims = anims || (sheet.anims as any) || {};
    const w = sheet.cw * PX * scale, h = sheet.ch * PX * scale;
    const g = sheet.rects ? new THREE.PlaneGeometry(1, 1) : new THREE.PlaneGeometry(w, h); if (!sheet.rects) g.translate(0, h / 2 - (sheet.ch - sheet.ground) * PX * scale, 0);
    this.mat = new THREE.ShaderMaterial({ uniforms: { map: { value: sheet.tex }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) }, uHue0: { value: sheet.hue0 ?? -1 }, uFlip: { value: 0 }, uFlash: { value: 0 }, uOpacity: { value: 1 }, uDissolve: { value: 0 }, uEmerge: { value: 1 }, uLight: { value: 1 }, uH: { value: h }, uFlashCol: { value: new THREE.Color(1, 1, 1) }, uEdgeCol: { value: new THREE.Color(1, .6, .2) }, uTint: { value: new THREE.Color(1, 1, 1) }, uHue: { value: new THREE.Vector4(0, 1, 1, 0) }, uTx: { value: new THREE.Vector2(1 / 512, 1 / 512) }, uAmb: SL.uAmb, uLp: SL.uLp, uLc: SL.uLc, uRim: SL.uRim }, vertexShader: VS, fragmentShader: FS, transparent: true });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.rotation.x = -0.3; this.mesh.renderOrder = 3;
    const sw = sheet.rects ? .62 * scale : Math.max(.35, (sheet.bw ? sheet.bw * .42 : sheet.cw * .32) * PX * scale);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .35, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.scale.set(sw, sw * .45, 1); this.shadow.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.shadow); this.showCell(0);
  }
  flip = false; lastCell = 0;
  showCell(c: number) { const s = this.sheet; this.lastCell = c; if (s.rects) { const r = s.rects[c]; if (!r) return; const pw = s.pw![r[0]]; this.mat.uniforms.map.value = s.pages![r[0]]; const q = isOldArt() ? (s.d || 1) : .7; (this.mat.uniforms.uTx.value as THREE.Vector2).set(q / pw[0], q / pw[1]); (this.mat.uniforms.uRect.value as THREE.Vector4).set(r[1] / pw[0], 1 - (r[2] + r[4]) / pw[1], r[3] / pw[0], r[4] / pw[1]); const k = PX * this.scale / s.d; let x0 = -r[5] * k, x1 = (r[3] - r[5]) * k; if (this.flip) { const t = x0; x0 = -x1; x1 = -t; } const y1 = r[6] * k, y0 = (r[6] - r[4]) * k; const P = this.mesh.geometry.attributes.position as THREE.BufferAttribute; P.setXYZ(0, x0, y1, 0); P.setXYZ(1, x1, y1, 0); P.setXYZ(2, x0, y0, 0); P.setXYZ(3, x1, y0, 0); P.needsUpdate = true; this.mesh.geometry.computeBoundingSphere(); this.mat.uniforms.uH.value = r[4] * k; return; } { const im = (s.tex as any)?.image; if (im?.width) { const q = s.d < 2 ? .7 : 1; (this.mat.uniforms.uTx.value as THREE.Vector2).set(q / im.width, q / im.height); } } const r = this.mat.uniforms.uRect.value as THREE.Vector4; r.set((c % s.cols) / s.cols, 1 - (Math.floor(c / s.cols) + 1) / s.rows, 1 / s.cols, 1 / s.rows); }
  play(name: string, loop = true, restart = false) { if (!this.anims[name]) name = this.anims.idle ? 'idle' : Object.keys(this.anims)[0]; if (this.cur === name && !restart) return; this.cur = name; this.fi = 0; this.t = 0; this.loop = loop; this.done = false; this.showCell(this.anims[name][0][0]); }
  update(dt: number) { const A = this.anims[this.cur]; if (!A) return; this.t += dt * 1000 * this.speed; while (this.t >= A[this.fi][1]) { this.t -= A[this.fi][1]; if (this.fi + 1 >= A.length) { if (this.loop) this.fi = 0; else { this.done = true; this.t = 0; break; } } else this.fi++; } this.showCell(A[this.fi][0]); }
  place(x: number, y: number, z: number, flip: boolean) { this.mesh.position.set(x, y, z); this.mat.uniforms.uFlip.value = flip ? 1 : 0; if (this.sheet.rects && flip !== this.flip) { this.flip = flip; this.showCell(this.lastCell); } const k = Math.max(.4, 1 - y * .25); this.shadow.position.set(x, .03, z - (this.sheet.bw ? Math.min(.9, this.sheet.bw * PX * this.scale * .1) : 0)); this.shadow.scale.x = this.shadow.scale.y / .45 * k * 1; (this.shadow.material as THREE.MeshBasicMaterial).opacity = .35 * k; }
  dispose() { this.mesh.parent?.remove(this.mesh); this.shadow.parent?.remove(this.shadow); this.mesh.geometry.dispose(); this.mat.dispose(); this.shadow.geometry.dispose(); }
}
