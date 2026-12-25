// 予告の床: 光る円盤ではなく、床が焦げてひび割れ、縁に荒い線が走る。発動が近いほど中のひびが濃くなる
import * as THREE from 'three';
const FS = `uniform vec3 uCol;uniform float uT,uP,uShape,uArc,uInner,uSafe,uCalm;uniform vec2 uSz;uniform vec4 uClip;varying vec2 vUv;varying vec3 vW;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 vr(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 o=vec2(h(i+g),h(i+g+17.));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b-a);}
void main(){if(vW.x<uClip.x||vW.x>uClip.y||vW.z<uClip.z||vW.z>uClip.w)discard;vec2 w=(vUv-.5)*uSz;float R=uSz.x*.5;float r=length(w);float ed,pr;
 if(uShape<.5){ed=R-r;pr=step(r/R,uP);}else if(uShape<1.5){ed=min(uSz.x*.5-abs(w.x),uSz.y*.5-abs(w.y));pr=step(vUv.y,uP);}
 else if(uShape<2.5){float a=abs(atan(w.x,w.y));if(a>uArc*.5)discard;ed=min(R-r,(uArc*.5-a)*r);pr=step(r/R,uP);}else{ed=min(R-r,r-uInner*R);pr=step(r,mix(uInner*R,R,uP));}
 if(ed<0.)discard;if(uCalm>.5){float an=uShape>.5&&uShape<1.5?(vW.x+vW.z)*1.6:atan(w.x,w.y)*max(3.,R)*1.9;float d=step(.42,fract(an-uT*1.4));float l=smoothstep(.0,.03,ed)*smoothstep(.13,.09,ed);if(l*d<.05)discard;gl_FragColor=vec4(uCol*.85,l*d*.7);return;}float q=n(vW.xz*3.1);float e=ed+(q-.5)*.09;float rim=smoothstep(.0,.03,e)*smoothstep(.15,.08,e);float in2=smoothstep(.22,.24,e)*smoothstep(.29,.27,e)*step(.4,fract((vW.x-vW.z)*1.1));
 vec2 v=vr(vW.xz*.95);float ck=smoothstep(.055,.015,v.y);float near=smoothstep(.78,1.,uP);float bl=.75+.25*sin(uT*26.)*near;
 vec3 hot=mix(uCol,vec3(.95,.3,.12),.35*(1.-uSafe));vec3 c=mix(vec3(.05,.012,.012),hot*.3,.35+.3*q);c=mix(c,hot*(.55+.3*near)*bl,ck*pr);c=mix(c,hot*.82*bl,rim);c=mix(c,hot*.55,in2);
 float a=max(max(.3+.2*pr+.12*near,rim*.95),max(ck*pr*.85,in2*.6));gl_FragColor=vec4(min(c,vec3(.86)),a*(1.-.25*uSafe));}`;
const VS = 'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const G = new THREE.PlaneGeometry(1, 1);
// 部屋の外へは描かない(壁や縁の外に危険の印を出さない)
export const roomClip = new THREE.Vector4(-999, 999, -999, 999);
// calm: 危険ではない印(通り道の線・術の合図)。塗りつぶさず、細い破線だけにする
export function teleMesh(shape: number, w: number, h: number, col: number | THREE.Color, o: { arc?: number; inner?: number; safe?: boolean; calm?: boolean } = {}) { const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: VS, fragmentShader: FS, uniforms: { uT: { value: 0 }, uP: { value: 0 }, uShape: { value: shape }, uArc: { value: o.arc ?? 1 }, uInner: { value: o.inner ?? .6 }, uSafe: { value: o.safe ? 1 : 0 }, uCalm: { value: o.calm ? 1 : 0 }, uClip: { value: roomClip }, uSz: { value: new THREE.Vector2(w, h) }, uCol: { value: new THREE.Color(col as any) } } }); const m = new THREE.Mesh(G, mat); m.rotation.x = -Math.PI / 2; m.scale.set(w, h, 1); m.position.y = .05; m.renderOrder = 4; m.userData.area = { shape, w, h, arc: o.arc ?? 1, inner: o.inner ?? .6 }; return { m, mat }; }
