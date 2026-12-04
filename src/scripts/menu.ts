// Mobil menü: tab bar "Menü" düğmesiyle karta dönüşür, bağlantılar içinde alt alta durur.
// Biçim ve hareket Header.astro'da; burada yalnızca durum, kapatma, odak ve kaydırma kilidi.
// JS yüklenmezse html.menu-js eklenmez ve bağlantılar mobilde ikinci satırda düz görünür.

const header = document.querySelector<HTMLElement>('[data-header]');
const btn = header?.querySelector<HTMLButtonElement>('[data-menu-btn]');
const sheet = header?.querySelector<HTMLElement>('[data-menu]');

if (header && btn && sheet) {
  const root = document.documentElement;
  const mobile = window.matchMedia('(max-width: 760px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let open = false;
  let timer = 0;

  root.classList.add('menu-js');
  btn.hidden = false;

  // Çubuğun genişlik/köşe geçişi yalnızca açılıp kapanırken çalışır (kaydırmada header.ts sürer)
  const animateShape = () => {
    if (reduce.matches) return;
    header.classList.add('is-animating');
    clearTimeout(timer);
    timer = window.setTimeout(() => header.classList.remove('is-animating'), 600);
  };

  const setOpen = (next: boolean, returnFocus = true) => {
    if (next === open) return;
    open = next;
    animateShape();
    header.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Kapat' : 'Menü';
    if (open) {
      window.__lenis?.stop();
      root.style.overflow = 'hidden';
    } else {
      // Önce kaydırmayı aç: bağlantı tıklamasında motion.ts hemen ardından hedefe kaydırır
      window.__lenis?.start();
      root.style.overflow = '';
      if (returnFocus) btn.focus();
    }
  };

  btn.addEventListener('click', () => setOpen(!open));

  // Bağlantıya dokununca kapanır (sayfa içi bağlantılarda hedefe kaydırma bundan sonra çalışır)
  sheet.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false, false);
  });

  // Kartın dışına dokununca kapanır
  document.addEventListener('click', (e) => {
    if (open && !header.contains(e.target as Node)) setOpen(false, false);
  });

  // Esc kapatır; Tab odağı açık menünün içinde tutar
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key !== 'Tab') return;
    const items = Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([hidden])')).filter(
      (el) => el.getClientRects().length > 0
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Geniş ekrana geçilirse menü kapanır
  mobile.addEventListener('change', (e) => {
    if (!e.matches) setOpen(false, false);
  });
}
