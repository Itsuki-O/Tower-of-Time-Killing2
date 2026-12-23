// 1コマごとの減速を、画面の書き換え回数(30/60/120回)によらず同じにする
export const damp = (k: number, dt: number) => Math.pow(k, dt * 60);
