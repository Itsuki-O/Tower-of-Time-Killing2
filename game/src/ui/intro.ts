// はじめて遊ぶ人へ: 主人公が霧の中で「ひまつぶしの塔」に迷いこむ短い映像(立体のカメラワーク・約28秒・とばせる)
import * as THREE from 'three';
import { Assets } from '../engine/assets';
import { Actor } from '../engine/sprite';
import { Bgm, Sfx } from '../engine/audio';
import { NOISE } from '../engine/shaders';

const VSW = `varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const ease = (k: number) => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function playIntro(): Promise<void> { return new Promise(res => {
  const wrap = document.createElement('div'); wrap.className = 'intro'; wrap.innerHTML = `<canvas></canvas><div class="lbx t"></div><div class="lbx b"></div><div class="itx"></div><button class="iskip">とばす ▶▶</button>`; document.body.appendChild(wrap);
  const cv = wrap.querySelector('canvas') as HTMLCanvasElement, tx = wrap.querySelector('.itx') as HTMLElement;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(Math.min(1.5, devicePixelRatio)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(40, 1, .1, 900); const fit = () => { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; fit(); addEventListener('resize', fit);
  const fog = new THREE.FogExp2(0xbfd8f0, .006); scene.fog = fog;
  const skyU = { uT: { value: 0 }, uM: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: VSW, fragmentShader: `uniform float uT,uM;varying vec3 vW;${NOISE}void main(){vec3 d=normalize(vW);float h=d.y;vec3 day=mix(vec3(1.0,0.93,0.82),vec3(0.38,0.62,0.95),smoothstep(-0.05,0.5,h));vec3 sd=normalize(vec3(-0.4,0.3,-1.0));day+=vec3(1.0,0.9,0.7)*pow(max(0.0,dot(d,sd)),40.0)*0.8;float cl=fbm(d.xz/(h+0.3)*2.0+uT*0.01);day=mix(day,vec3(1.0),smoothstep(0.55,0.8,cl)*smoothstep(0.0,0.3,h)*0.8);
    vec3 night=mix(vec3(0.35,0.16,0.42),vec3(0.03,0.02,0.1),smoothstep(-0.1,0.6,h));float st=step(0.997,fract(sin(dot(floor(d.xy*400.0+d.z*300.0),vec2(12.9898,78.233)))*43758.5453));night+=st*smoothstep(0.05,0.3,h)*vec3(0.9,0.9,1.0);night+=vec3(0.5,0.25,0.7)*smoothstep(0.6,0.9,fbm(d.xz*3.0+uT*0.02))*0.35*smoothstep(0.0,0.4,h);
    gl_FragColor=vec4(mix(day,night,uM),1.0);}` })); scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.2); sun.position.set(-30, 40, -60); scene.add(sun); const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x4a6a3a, .9); scene.add(hemi);
  const gg = new THREE.PlaneGeometry(600, 600, 160, 160); gg.rotateX(-Math.PI / 2); const gp = gg.attributes.position as THREE.BufferAttribute; const gc = new Float32Array(gp.count * 3); const c = new THREE.Color();
  const H = (x: number, z: number) => { const path = Math.abs(x - Math.sin(z * .04) * 6); let h = (Math.sin(x * .05) * Math.cos(z * .04) + Math.sin(x * .13 + z * .09) * .4) * 2.2; h *= Math.min(1, path / 14); if (z < -120) h += 0; return h; };
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i); gp.setY(i, H(x, z)); const path = Math.abs(x - Math.sin(z * .04) * 6); c.setHSL(.27 + Math.sin(x * .2 + z * .13) * .02, .48, .34 + Math.sin(x * .07) * .04); if (path < 2.2) c.set(0xb8a47a); else if (path < 3) c.lerp(new THREE.Color(0xb8a47a), .5); gc.set([c.r, c.g, c.b], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(gc, 3)); gg.computeVertexNormals(); scene.add(new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3(); const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(.06, .7, 3), new THREE.MeshStandardMaterial({ color: 0x5aa03e, roughness: 1 }), 9000); for (let i = 0; i < 9000; i++) { const z = rnd(-160, 30), x = Math.sin(z * .04) * 6 + (Math.random() < .5 ? -1 : 1) * rnd(2.6, 30); m4.compose(v.set(x, H(x, z) + .3, z), q.setFromEuler(new THREE.Euler(rnd(-.3, .3), 0, rnd(-.3, .3))), s3.set(1, rnd(.6, 1.6), 1)); grass.setMatrixAt(i, m4); grass.setColorAt(i, new THREE.Color(0x5aa03e).offsetHSL(rnd(-.02, .03), 0, rnd(-.08, .08))); } scene.add(grass);
  const leaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 1 }), 900), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.2, .3, 1, 7), new THREE.MeshStandardMaterial({ color: 0x6a4a2a }), 200); let li = 0;
  for (let i = 0; i < 180; i++) { const z = rnd(-200, 20), x = Math.sin(z * .04) * 6 + (Math.random() < .5 ? -1 : 1) * rnd(8, 60), y = H(x, z), s = rnd(1.4, 3); m4.compose(v.set(x, y + s * .9, z), q.identity(), s3.set(s, s * 1.8, s)); trunks.setMatrixAt(i, m4); for (let k = 0; k < 5; k++) { m4.compose(v.set(x + rnd(-1, 1) * s, y + s * (2.3 + k * .3), z + rnd(-1, 1) * s), q.identity(), s3.setScalar(s * rnd(.8, 1.2))); leaves.setMatrixAt(li, m4); leaves.setColorAt(li++, new THREE.Color([0x4f8f3e, 0x6aa84a, 0x3e7a3a, 0x7ab85a][k % 4])); } }
  leaves.count = li; scene.add(leaves, trunks);
  const TZ = -150; const tower = new THREE.Group(); const tm = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT;varying vec3 vW;varying vec2 vUv;${NOISE}void main(){float a=vUv.x*40.0,y=vW.y;float brick=step(0.08,fract(y*0.9))*step(0.06,fract(a+floor(y*0.9)*0.5));vec3 c=mix(vec3(0.16,0.12,0.24),vec3(0.3,0.24,0.4),fbm(vec2(a*0.3,y*0.2)))*(0.75+0.25*brick);float band=smoothstep(0.0,0.05,abs(fract(y*0.04-vUv.x*1.0)-0.5)-0.45);c+=vec3(0.95,0.75,0.4)*(1.0-band)*0.25;
    vec2 wp=vec2(fract(a*0.5),fract(y*0.08));float win=step(0.42,wp.x)*step(wp.x,0.58)*step(0.3,wp.y)*step(wp.y,0.55)*step(0.6,fract(sin(floor(a*0.5)*7.0+floor(y*0.08)*13.0)*43758.5));c=mix(c,vec3(1.0,0.78,0.4)*(1.2+0.3*sin(uT*2.0+y)),win);gl_FragColor=vec4(c,1.0);}` });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(11, 15, 420, 48, 40, true), tm); body.position.y = 205; tower.add(body); for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(15 - i * .28, .9, 8, 48), new THREE.MeshStandardMaterial({ color: 0x8a7a9a, roughness: .7 })); r.rotation.x = Math.PI / 2; r.position.y = 6 + i * 30; tower.add(r); }
  const dg = new THREE.BoxGeometry(3, 7, .5); dg.translate(1.5, 3.5, 0); const doorL = new THREE.Mesh(dg, new THREE.MeshStandardMaterial({ color: 0x3a2414 })); const dg2 = new THREE.BoxGeometry(3, 7, .5); dg2.translate(-1.5, 3.5, 0); const doorR = new THREE.Mesh(dg2, doorL.material); doorL.position.set(-3, 0, 14.6); doorR.position.set(3, 0, 14.6); tower.add(doorL, doorR);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, .5, 8, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0xc8a050, metalness: .6, roughness: .3 })); arch.position.set(0, 7, 14.7); tower.add(arch);
  const glowD = new THREE.Mesh(new THREE.PlaneGeometry(6, 7), new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); glowD.position.set(0, 3.5, 14.4); tower.add(glowD);
  tower.position.set(Math.sin(TZ * .04) * 6, H(Math.sin(TZ * .04) * 6, TZ) - .5, TZ); tower.visible = false; scene.add(tower);
  const mistM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uA: { value: 0 } }, vertexShader: VSW, fragmentShader: `uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${NOISE}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.62,0.42,0.86),vec3(0.95,0.88,1.0),n),n*1.6*uA*e);}` });
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 14), mistM); m.position.set(rnd(-40, 40), rnd(1, 9), rnd(-170, 10)); m.rotation.y = rnd(-.6, .6); scene.add(m); }
  const S: any = Assets.sheets.hero; const L = S.layout; const an = (k: string, ms: number) => (L['sword|' + k] || L[k] || [0]).map((cc: number) => [cc, ms] as [number, number]);
  const hero = new Actor(S, scene, 1.1, { walk_b: an('walk_b', 90), idle_b: an('idle_b', 300) }); hero.mesh.rotation.x = 0; hero.play('walk_b');
  const lamp = new THREE.PointLight(0xffe0b0, 0, 40, 1.4); scene.add(lamp);
  const NP = 600; const pg = new THREE.BufferGeometry(); const pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) pp.set([rnd(-30, 30), rnd(0, 18), rnd(-170, 20)], i * 3); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pm = new THREE.PointsMaterial({ size: .25, color: 0xffe8f0, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(pg, pm));
  const lines: [number, number, string][] = [[1, 5, 'ある、何もすることのない午後。'], [5.6, 9.6, 'ひまつぶしに、知らない道を歩いてみることにした。'], [10.4, 14.4, '……気がつくと、あたりは紫の霧につつまれていた。'], [15.4, 19.6, '霧が晴れた先に、てっぺんの見えない塔が立っていた。'], [20.6, 24.6, '扉が、ひとりでに開く。まるで、待っていたかのように。']];
  let t0 = performance.now(), done = false, lastLine = -1, rang = false, raf = 0; Bgm.play('title');
  const end = () => { if (done) return; done = true; wrap.classList.add('out'); setTimeout(() => { cancelAnimationFrame(raf); R.dispose(); wrap.remove(); removeEventListener('resize', fit); res(); }, 800); };
  (wrap.querySelector('.iskip') as HTMLElement).onclick = (e) => { e.stopPropagation(); Sfx.play('ui'); end(); };
  const pathX = (z: number) => Math.sin(z * .04) * 6; let last = 0;
  const frame = (now: number) => { if (done) return; const t = Math.max(0, (now - t0) / 1000); const dt = Math.min(.05, t - last); last = t; skyU.uT.value = t; tm.uniforms.uT.value = t; mistM.uniforms.uT.value = t;
    const hz0 = 10 - Math.min(t, 22.6) * 7.1; const hzc = Math.max(TZ + 19, hz0); const hx = pathX(hzc); const atDoor = hz0 <= TZ + 19;
    hero.play(atDoor && t < 22.6 ? 'idle_b' : 'walk_b'); hero.update(dt); let hz = hzc; if (t > 22.6) { const k = Math.min(1, (t - 22.6) / 2.2); hz = hzc - k * 5; hero.mat.uniforms.uOpacity.value = 1 - Math.max(0, k - .55) * 2.2; } hero.place(hx, H(hx, hz), hz, false);
    const mistA = ease((t - 9.5) / 3) * (1 - ease((t - 15) / 3)); mistM.uniforms.uA.value = mistA; const nk = ease((t - 10) / 5); skyU.uM.value = nk; fog.color.lerpColors(new THREE.Color(0xbfd8f0), new THREE.Color(0x3a2458), nk); fog.density = .006 + mistA * .03;
    sun.intensity = lerp(2.2, .3, nk); hemi.intensity = lerp(.9, .45, nk); hemi.color.lerpColors(new THREE.Color(0xcfe4ff), new THREE.Color(0x8a6ac8), nk); pm.color.lerpColors(new THREE.Color(0xffe8f0), new THREE.Color(0xc8a8ff), nk);
    tower.visible = t > 13.5; lamp.intensity = t > 20.5 ? Math.min(60, (t - 20.5) * 40) : 0; lamp.position.set(tower.position.x, tower.position.y + 4, TZ + 19);
    const op = ease((t - 20.6) / 2.2); doorL.rotation.y = -op * 1.4; doorR.rotation.y = op * 1.4; (glowD.material as THREE.MeshBasicMaterial).opacity = op * .9;
    const hp = new THREE.Vector3(hx, H(hx, hz) + 1.0, hz);
    if (t < 5.5) { const k = ease(t / 5.5); cam.position.set(hx + lerp(12, 6.5, k), hp.y + lerp(1.8, .8, k), hz + lerp(-4, 3.5, k)); cam.lookAt(hp.x, hp.y - .5, hp.z - 1); }
    else if (t < 10.5) { const k = ease((t - 5.5) / 5); const a = lerp(1.1, -.5, k); cam.position.set(hx + Math.sin(a) * 8, hp.y + lerp(.8, 2.6, k), hz + Math.cos(a) * 8); cam.lookAt(hp.x, hp.y, hp.z - 3); }
    else if (t < 15.5) { const k = ease((t - 10.5) / 5); cam.position.set(hx + lerp(-3.5, -1.5, k), hp.y + lerp(2.4, 1, k), hz + lerp(5.5, 7.5, k)); cam.lookAt(hp.x, hp.y + k * 3, hp.z - 10 - k * 20); }
    else if (t < 20.5) { const k = ease((t - 15.5) / 5); cam.position.set(hx - 2 + k * 1.5, hp.y + .6, hz + 8 - k * 2); cam.lookAt(tower.position.x, lerp(25, 170, k), TZ); }
    else { const k = ease((t - 20.5) / 4.2); cam.position.set(lerp(hx - .5, tower.position.x, k), lerp(hp.y + 1.6, tower.position.y + 3.2, k), lerp(hz + 7, TZ + 31, k)); cam.lookAt(tower.position.x, tower.position.y + lerp(5, 3.6, k), TZ + 14); }
    for (let i = 0; i < NP; i++) { pp[i * 3] += .02 + Math.sin(t + i) * .01; pp[i * 3 + 1] += Math.sin(t * .7 + i) * .004; if (pp[i * 3] > 30) pp[i * 3] = -30; } pg.attributes.position.needsUpdate = true;
    if (t > 20.6 && !rang) { rang = true; Sfx.play('door'); }
    R.render(scene, cam);
    const li = lines.findIndex(([a, b]) => t >= a && t < b); if (li !== lastLine) { lastLine = li; tx.classList.remove('on'); if (li >= 0) setTimeout(() => { tx.textContent = lines[li][2]; tx.classList.add('on'); }, 120); }
    if (t > 24.8 && !wrap.querySelector('.ititle')) { const tt = document.createElement('div'); tt.className = 'ititle'; tt.innerHTML = `<span class="jp">ひまつぶしの塔</span><span class="two">2</span>`; wrap.appendChild(tt); wrap.classList.add('white'); Sfx.play('unlock'); }
    if (t > 29) { end(); return; } raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); }); }
