// Sabit header: sayfanın tepesinde tam genişlik, aşağı kaydırınca ortalanmış bir tab bar'a daralır.
// Geçiş kaydırma mesafesine bağlı değil, zamana bağlıdır: belli bir eşik geçilince kendi süresiyle
// sonuna kadar oynar, tepeye dönülünce geri açılır. Böylece kısa sayfalarda (ör. İletişim) yarıda kalmaz.
// İlerleme --p (0–1) olarak header'a yazılır; biçim Header.astro'da.
// "Hareketi azalt" açıksa ara kare yok: iki durum arasında doğrudan geçer.
// JS yüklenmezse html.hdr-fixed eklenmez, header düz akışta kalır.

const header = document.querySelector<HTMLElement>('[data-header]');

if (header) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DOWN = 48; // bu kadar aşağı inilince daralır (px)
  const UP = 16; // bunun üstüne çıkılınca açılır; arada kalan bant titremeyi önler
  const DURATION = 650; // ms
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let target = 0; // 0 = açık, 1 = daralmış
  let t = 0; // doğrusal ilerleme (0–1); --p bunun yumuşatılmışı
  let from = 0;
  let start = 0;
  let raf = 0;

  const paint = (lin: number) => {
    const p = ease(lin);
    header.style.setProperty('--p', p.toFixed(4));
    header.classList.toggle('is-compact', lin === 1);
  };

  const step = (now: number) => {
    const k = Math.min(1, (now - start) / (DURATION * Math.abs(target - from) || 1));
    t = from + (target - from) * k;
    paint(t);
    raf = k < 1 ? requestAnimationFrame(step) : 0;
  };

  const go = (next: number) => {
    if (next === target) return;
    target = next;
    header.classList.toggle('is-scrolled', next === 1);
    cancelAnimationFrame(raf);
    if (reduce.matches) {
      t = next;
      paint(t);
      return;
    }
    from = t;
    start = performance.now();
    raf = requestAnimationFrame(step);
  };

  const check = () => {
    const y = Math.max(0, window.scrollY);
    if (target === 0 && y > DOWN) go(1);
    else if (target === 1 && y < UP) go(0);
  };

  document.documentElement.classList.add('hdr-fixed');
  // Sayfa ortasında yenilenirse animasyonsuz doğru durumda başlar
  if (window.scrollY > DOWN) {
    target = t = 1;
    header.classList.add('is-scrolled');
  }
  paint(t);
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
}
