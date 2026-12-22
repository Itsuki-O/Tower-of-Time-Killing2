// GLSL の共通部品
export const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=0.5,s=0.0;for(int i=0;i<5;i++){s+=a*vn(p);p*=2.03;a*=0.5;}return s;}`;
export const VS = `varying vec2 vUv;varying vec3 vL;varying vec3 vW;void main(){vUv=uv;vL=position;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
// 渦巻く門
export const PORTAL_FS = `uniform float uT,uOn;uniform vec3 uA,uB;varying vec2 vUv;${NOISE}
void main(){vec2 d=vUv-0.5;d.y*=0.82;float r=length(d)*2.0;float a=atan(d.y,d.x);float sw=fbm(vec2(a*2.0+r*3.0-uT*1.2,r*4.0-uT*0.8));float core=smoothstep(1.0,0.0,r);
 float ring=smoothstep(0.06,0.0,abs(r-0.92));vec3 c=mix(uA,uB,sw)*(0.6+1.2*sw)*core+ring*uB*1.6;c+=pow(core,6.0)*vec3(1.0)*0.8;
 float al=clamp(core*1.2+ring,0.0,1.0);c*=mix(0.18,1.0,uOn);gl_FragColor=vec4(c,al*mix(0.55,1.0,uOn));}`;
// 紫のモヤ(敵の出現)
export const MIST_FS = `uniform float uT,uP;varying vec2 vUv;${NOISE}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float n=fbm(d*4.0+vec2(uT*0.6,-uT*0.9));float n2=fbm(d*7.0-vec2(uT*1.1,uT*0.4));
 float grow=smoothstep(0.0,0.25,uP)*smoothstep(1.0,0.7,uP);float m=smoothstep(1.0,0.2+0.5*n,r)*grow;
 vec3 c=mix(vec3(0.25,0.05,0.45),vec3(0.85,0.45,1.0),n2);c+=smoothstep(0.75,1.0,n2)*vec3(1.0,0.8,1.0)*0.6;gl_FragColor=vec4(c,m*(0.55+0.45*n));}`;
export const MISTCOL_FS = `uniform float uT,uP;varying vec2 vUv;${NOISE}
void main(){float n=fbm(vec2(vUv.x*5.0,vUv.y*2.5-uT*1.6));float side=smoothstep(0.0,0.3,vUv.x)*smoothstep(1.0,0.7,vUv.x);float top=smoothstep(1.0,0.2,vUv.y);
 float grow=smoothstep(0.0,0.2,uP)*smoothstep(1.0,0.55,uP);vec3 c=mix(vec3(0.3,0.08,0.5),vec3(0.9,0.6,1.0),n);gl_FragColor=vec4(c,side*top*n*grow*0.9);}`;
// 斬撃の軌跡
export const SLASH_FS = `uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${NOISE}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=uP*1.3;float tr=smoothstep(head-0.6,head,t)*step(t,head);
 float rr=(r-uR0)/(uR1-uR0);float band=smoothstep(0.0,0.4,rr)*smoothstep(1.05,0.8,rr);float edge=smoothstep(0.72,1.0,rr);float n=fbm(vec2(t*7.0-uT*8.0,rr*3.0));
 vec3 c=mix(uCol,vec3(1.0),edge*0.85);gl_FragColor=vec4(c*uW,tr*band*(0.55+0.6*n)*(1.0-uP*0.5));}`;
// 衝撃波
export const SHOCK_FS = `uniform vec3 uCol;uniform float uT,uP;varying vec2 vUv;${NOISE}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float an=atan(d.y,d.x);float w=0.16*(1.0-uP)+0.03;float n=fbm(vec2(an*3.0,uT*2.0)+r*4.0);float ring=smoothstep(w,0.0,abs(r-uP*(0.85+0.15*n)));
 float core=smoothstep(uP,0.0,r)*0.3*(1.0-uP);gl_FragColor=vec4(mix(uCol,vec3(1.0),ring*0.6),(ring*(0.8+0.4*n)+core)*(1.0-uP*uP));}`;
// 予兆の範囲
export const TELE_FS = `uniform vec3 uCol;uniform float uT,uP,uShape;varying vec2 vUv;varying vec3 vW;${NOISE}
void main(){float edge;vec2 d=vUv-0.5;if(uShape<0.5){edge=1.0-length(d)*2.0;}else{edge=min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y))*2.0;}if(edge<0.0)discard;
 float rim=smoothstep(0.1,0.0,edge);float st=step(0.55,fract((vW.x+vW.z)*1.3-uT*1.6));float fillEdge=uShape<0.5?1.0-length(d)*2.0:vUv.y;float fill=step(1.0-uP,1.0-fillEdge*0.0)*0.0;
 float inner=uShape<0.5?step(length(d)*2.0,uP):step(vUv.y,uP);float fl=smoothstep(0.85,1.0,uP);vec3 c=mix(uCol,vec3(1.0),rim*0.4+fl*0.5);
 float a=(0.08+0.1*st+0.85*rim)*0.9+inner*(0.28+0.2*fbm(vW.xz*1.5+uT));gl_FragColor=vec4(c*(1.0+rim),clamp(a,0.0,1.0));}`;

// 墨の筆跡: 縁がかすれて、少し残る
export const INK_FS = `uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${NOISE}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=min(1.0,uP*3.0);if(t>head)discard;
 float rr=(r-uR0)/(uR1-uR0);float w=0.5+0.5*sin(t*3.14159);float c0=0.5-w*0.42,c1=0.5+w*0.42;float n=fbm(vec2(t*14.0,rr*9.0));float dry=fbm(vec2(t*40.0,rr*2.0));
 float m=smoothstep(c0-0.06,c0+0.02,rr+n*0.12)*smoothstep(c1+0.06,c1-0.02,rr-n*0.12);m*=step(0.28+t*0.35,dry+0.5);float fade=1.0-smoothstep(0.55,1.0,uP);
 gl_FragColor=vec4(uCol*(0.6+0.4*n),m*0.92*fade);}`;
