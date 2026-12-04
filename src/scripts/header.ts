// Sabit header: sayfanın tepesinde tam genişlik, aşağı kaydırdıkça ortalanmış bir tab bar'a daralır.
// İlerleme --p (0–1) olarak header'a yazılır; biçim Header.astro'da.
// "Hareketi azalt" açıksa ara kare yok: iki durum arasında doğrudan geçer.
// JS yüklenmezse html.hdr-fixed eklenmez, header düz akışta kalır.

const header = document.querySelector<HTMLElement>('[data-header]');

if (header) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const RANGE = 280; // daralmanın tamamlandığı kaydırma mesafesi (px)
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let raf = 0;
  let last = -1;

  const update = () => {
    raf = 0;
    const y = Math.max(0, window.scrollY);
    const p = reduce.matches ? (y > 8 ? 1 : 0) : ease(Math.min(1, y / RANGE));
    if (p === last) return;
    last = p;
    header.style.setProperty('--p', p.toFixed(4));
    header.classList.toggle('is-compact', p === 1);
  };

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  document.documentElement.classList.add('hdr-fixed');
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduce.addEventListener('change', update);
}
