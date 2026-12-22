// キーボード・マウス・タッチを1つの入力にまとめる
export const KEYDEF: Record<string, string> = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', attack: 'KeyJ', dodge: 'Space', act: 'KeyE', tree: 'Tab', menu: 'KeyP', sk1: 'KeyU', sk2: 'KeyI', sk3: 'KeyO', sk4: 'KeyL', ougi: 'KeyH' };
export const Input = {
  K: { ...KEYDEF } as Record<string, string>,
  keys: new Set<string>(), pressed: new Set<string>(), mx: 0, my: 0, stick: { x: 0, y: 0 }, btn: new Set<string>(), btnPressed: new Set<string>(), mouseDown: false, mousePressed: false, enabled: true,
  init() {
    addEventListener('keydown', e => { if ((e.target as HTMLElement)?.tagName === 'INPUT') return; if (!this.keys.has(e.code)) this.pressed.add(e.code); this.keys.add(e.code); if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', this.K.tree, this.K.dodge].includes(e.code)) e.preventDefault(); });
    addEventListener('keyup', e => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.btn.clear(); });
    const cv = document.getElementById('view')!;
    cv.addEventListener('mousedown', e => { if (e.button === 0) { this.mouseDown = true; this.mousePressed = true; } });
    addEventListener('mouseup', () => this.mouseDown = false);
    addEventListener('mousemove', e => { this.mx = e.clientX; this.my = e.clientY; });
    cv.addEventListener('contextmenu', e => e.preventDefault());
  },
  press(b: string) { if (!this.btn.has(b)) this.btnPressed.add(b); this.btn.add(b); }, release(b: string) { this.btn.delete(b); },
  down(...codes: string[]) { return codes.some(c => this.keys.has(c) || this.btn.has(c)); },
  hit(...codes: string[]) { return codes.some(c => this.pressed.has(c) || this.btnPressed.has(c)); },
  eatAttack() { this.pressed.delete(this.K.attack); this.btnPressed.delete('attack'); this.mousePressed = false; },
  attackHit() { return this.hit(this.K.attack, 'attack') || this.mousePressed; },
  move() { let x = 0, y = 0; if (this.down(this.K.left, 'ArrowLeft')) x -= 1; if (this.down(this.K.right, 'ArrowRight')) x += 1; if (this.down(this.K.up, 'ArrowUp')) y -= 1; if (this.down(this.K.down, 'ArrowDown')) y += 1; x += this.stick.x; y += this.stick.y; const l = Math.hypot(x, y); return l > 1 ? { x: x / l, y: y / l } : { x, y }; },
  endFrame() { this.pressed.clear(); this.btnPressed.clear(); this.mousePressed = false; },
};
