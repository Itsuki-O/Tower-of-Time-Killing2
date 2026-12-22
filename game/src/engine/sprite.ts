import * as THREE from 'three';
import { Sheet } from './assets';
export const PX = 1 / 24; // 1ドット=1/24m
const VS = `varying vec2 vUv;varying float vY;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vY=position.y;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `uniform sampler2D map;uniform vec4 uRect;uniform float uFlip,uFlash,uOpacity,uDissolve,uEmerge,uLight,uH;uniform vec3 uFlashCol,uEdgeCol,uTint;uniform vec4 uHue;varying vec2 vUv;varying float vY;
vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=vUv;if(uFlip>0.5)uv.x=1.0-uv.x;vec4 c=texture2D(map,vec2(uRect.x+uv.x*uRect.z,uRect.y+uv.y*uRect.w));if(c.a<0.5)discard;
 vec3 base=c.rgb;if(uHue.w>2.5){vec3 h=rgb2hsv(base);float skin=step(h.x,0.11)+step(0.97,h.x);skin=clamp(skin,0.,1.)*step(h.y,0.62)*step(0.45,h.z);float gold=step(0.095,h.x)*step(h.x,0.17)*step(0.42,h.y);float keep=smoothstep(0.06,0.2,h.y)*(1.-max(skin,gold));if(uHue.w>3.5)h.x=mix(h.x,uHue.x,keep);else h.x=fract(h.x+uHue.x*keep);h.y=min(1.,mix(h.y,h.y*uHue.y,keep));h.z*=mix(1.,uHue.z,keep);base=hsv2rgb(h);}else if(uHue.w>0.5){vec3 h=rgb2hsv(base);if(uHue.w>1.5){float keep=smoothstep(0.05,0.25,h.y);h.x=mix(h.x,uHue.x,keep);h.y=min(1.,mix(h.y,max(h.y,0.35),keep)*uHue.y);}else{h.x=fract(h.x+uHue.x);h.y=min(1.,h.y*uHue.y);}h.z*=uHue.z;base=hsv2rgb(h);}
 vec3 col=base*uLight*uTint;col=mix(col,uFlashCol,uFlash);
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
    this.mat = new THREE.ShaderMaterial({ uniforms: { map: { value: sheet.tex }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) }, uFlip: { value: 0 }, uFlash: { value: 0 }, uOpacity: { value: 1 }, uDissolve: { value: 0 }, uEmerge: { value: 1 }, uLight: { value: 1 }, uH: { value: h }, uFlashCol: { value: new THREE.Color(1, 1, 1) }, uEdgeCol: { value: new THREE.Color(1, .6, .2) }, uTint: { value: new THREE.Color(1, 1, 1) }, uHue: { value: new THREE.Vector4(0, 1, 1, 0) } }, vertexShader: VS, fragmentShader: FS, transparent: true });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.rotation.x = -0.3; this.mesh.renderOrder = 3;
    const sw = sheet.rects ? .62 * scale : Math.max(.35, sheet.cw * PX * scale * .32);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .35, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.scale.set(sw, sw * .45, 1); this.shadow.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.shadow); this.showCell(0);
  }
  flip = false; lastCell = 0;
  showCell(c: number) { const s = this.sheet; this.lastCell = c; if (s.rects) { const r = s.rects[c]; if (!r) return; const pw = s.pw![r[0]]; this.mat.uniforms.map.value = s.pages![r[0]]; (this.mat.uniforms.uRect.value as THREE.Vector4).set(r[1] / pw[0], 1 - (r[2] + r[4]) / pw[1], r[3] / pw[0], r[4] / pw[1]); const k = PX * this.scale / s.d; let x0 = -r[5] * k, x1 = (r[3] - r[5]) * k; if (this.flip) { const t = x0; x0 = -x1; x1 = -t; } const y1 = r[6] * k, y0 = (r[6] - r[4]) * k; const P = this.mesh.geometry.attributes.position as THREE.BufferAttribute; P.setXYZ(0, x0, y1, 0); P.setXYZ(1, x1, y1, 0); P.setXYZ(2, x0, y0, 0); P.setXYZ(3, x1, y0, 0); P.needsUpdate = true; this.mesh.geometry.computeBoundingSphere(); this.mat.uniforms.uH.value = r[4] * k; return; } const r = this.mat.uniforms.uRect.value as THREE.Vector4; r.set((c % s.cols) / s.cols, 1 - (Math.floor(c / s.cols) + 1) / s.rows, 1 / s.cols, 1 / s.rows); }
  play(name: string, loop = true, restart = false) { if (!this.anims[name]) name = this.anims.idle ? 'idle' : Object.keys(this.anims)[0]; if (this.cur === name && !restart) return; this.cur = name; this.fi = 0; this.t = 0; this.loop = loop; this.done = false; this.showCell(this.anims[name][0][0]); }
  update(dt: number) { const A = this.anims[this.cur]; if (!A) return; this.t += dt * 1000 * this.speed; while (this.t >= A[this.fi][1]) { this.t -= A[this.fi][1]; if (this.fi + 1 >= A.length) { if (this.loop) this.fi = 0; else { this.done = true; this.t = 0; break; } } else this.fi++; } this.showCell(A[this.fi][0]); }
  place(x: number, y: number, z: number, flip: boolean) { this.mesh.position.set(x, y, z); this.mat.uniforms.uFlip.value = flip ? 1 : 0; if (this.sheet.rects && flip !== this.flip) { this.flip = flip; this.showCell(this.lastCell); } this.shadow.position.set(x, .03, z); const k = Math.max(.4, 1 - y * .25); this.shadow.scale.x = this.shadow.scale.y / .45 * k * 1; (this.shadow.material as THREE.MeshBasicMaterial).opacity = .35 * k; }
  dispose() { this.mesh.parent?.remove(this.mesh); this.shadow.parent?.remove(this.shadow); this.mesh.geometry.dispose(); this.mat.dispose(); this.shadow.geometry.dispose(); }
}
