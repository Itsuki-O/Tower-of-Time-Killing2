// PC とスマホを分けて扱う(見た目・操作・描画品質)
export type Device = 'pc' | 'mobile';
export const Platform = {
  device: 'pc' as Device,
  init() {
    const coarse = matchMedia('(pointer:coarse)').matches;
    const small = Math.min(screen.width, screen.height) < 820;
    this.device = coarse && (small || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) ? 'mobile' : 'pc';
    if (new URLSearchParams(location.search).get('device') === 'mobile') this.device = 'mobile';
    if (new URLSearchParams(location.search).get('device') === 'pc') this.device = 'pc';
    document.body.classList.add(this.device);
    const ori = () => document.body.classList.toggle('portrait', innerHeight > innerWidth);
    addEventListener('resize', ori); ori();
  },
  get mobile() { return this.device === 'mobile'; },
};
