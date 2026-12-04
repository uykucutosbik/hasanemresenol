// İşler arşivi (/isler): filtre.
// Düğmeler JS ile görünür olur (JS yoksa bütün işler listelenir). Sonuç sayısı ekran okuyucuya bildirilir.
// Hareket açıkken Isotope benzeri geçiş (hepsi aynı anda, ~0,6 sn):
// - çıkan hücreler eski yerlerinde mutlak konuma alınır, küçülüp söner, sonra gizlenir
// - kalan hücreler yeni yerlerine kayar (GSAP Flip, yalnızca transform)
// - gelen hücreler yeni yerlerinde büyüyerek belirir
// - ızgara yüksekliği eskiden yeniye yumuşakça geçer; sayfa boyu bir anda çökmez, kaydırma yeri korunur
// Kartların giriş animasyonu (data-reveal) hücrenin içindeki kartta çalışır; geçiş hücrede olduğundan çakışmaz.
// work_filter olayı düğmedeki data-event ile track.ts'ten gider.
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(Flip, ScrollTrigger);

const DUR = 0.6;
const EASE = 'power3.inOut';

export function initArchive(): void {
  const root = document.querySelector<HTMLElement>('[data-archive]');
  const bar = root?.querySelector<HTMLElement>('[data-filters]');
  const grid = root?.querySelector<HTMLElement>('[data-grid]');
  if (!root || !bar || !grid) return;
  const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cells = Array.from(grid.querySelectorAll<HTMLElement>(':scope > li'));
  const cards = cells.map((c) => c.firstElementChild as HTMLElement);
  const status = root.querySelector<HTMLElement>('[data-filter-status]');
  const motion = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  let tl: gsap.core.Timeline | null = null;
  bar.hidden = false;

  const ABS = ['position', 'left', 'top', 'width', 'margin', 'z-index'];
  const clearAbs = (c: HTMLElement) => ABS.forEach((p) => c.style.removeProperty(p));

  function apply(id: string): void {
    // Önceki geçiş sürüyorsa sonuna atla: hücreler temiz durumdan başlar
    tl?.progress(1).kill();
    tl = null;

    const match = (c: HTMLElement) => id === 'all' || c.dataset.who === id;
    const before = cells.filter((c) => !c.hidden);
    const after = cells.filter(match);
    const leaving = before.filter((c) => !match(c));
    const entering = after.filter((c) => c.hidden);
    const staying = before.filter(match);

    // Kart girişleri henüz oynamadıysa bitmiş say (aşağıdaki kartlar da görünür olsun)
    gsap.killTweensOf(cards);
    gsap.set(cards, { opacity: 1, y: 0 });
    if (status) status.textContent = `${after.length} iş gösteriliyor`;

    if (!motion()) {
      cells.forEach((c) => (c.hidden = !match(c)));
      ScrollTrigger.refresh();
      return;
    }

    // İlk durum: kalanların konumu, ızgaranın yüksekliği, çıkanların ızgaraya göre kutuları
    const state = Flip.getState(staying);
    const h0 = grid.offsetHeight;
    const g = grid.getBoundingClientRect();
    const boxes = leaving.map((c) => c.getBoundingClientRect());

    // Son durum: çıkanlar akıştan çıkar (yerlerinde mutlak), gelenler görünür olur
    leaving.forEach((c, i) => {
      const r = boxes[i];
      Object.assign(c.style, {
        position: 'absolute',
        left: `${r.left - g.left}px`,
        top: `${r.top - g.top}px`,
        width: `${r.width}px`,
        margin: '0',
        zIndex: '0',
      });
    });
    entering.forEach((c) => (c.hidden = false));
    grid.style.height = '';
    const h1 = grid.offsetHeight;
    grid.style.height = `${h0}px`;

    tl = gsap.timeline({
      onComplete: () => {
        leaving.forEach((c) => {
          c.hidden = true;
          clearAbs(c);
          gsap.set(c, { clearProps: 'opacity,scale' });
        });
        grid.style.height = '';
        tl = null;
        ScrollTrigger.refresh();
        schedule();
      },
    });
    tl.to(grid, { height: h1, duration: DUR, ease: EASE }, 0);
    tl.add(Flip.from(state, { duration: DUR, ease: EASE, targets: staying }), 0);
    if (leaving.length) tl.to(leaving, { opacity: 0, scale: 0.82, duration: DUR * 0.6, ease: 'power2.in' }, 0);
    if (entering.length)
      tl.fromTo(
        entering,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: DUR * 0.8, ease: 'power3.out', stagger: 0.025, clearProps: 'opacity,scale' },
        DUR * 0.25,
      );
  }

  // Dokunmatik ekranda fare yok: kaydırırken ekranın ortasına en yakın kart renklenir ("is-lit")
  const noHover = window.matchMedia('(hover: none)');
  let lit: HTMLElement | null = null;
  let raf = 0;
  const light = () => {
    raf = 0;
    let best: HTMLElement | null = null;
    if (noHover.matches) {
      const mid = window.innerHeight / 2;
      let dist = window.innerHeight * 0.4; // ortaya bu kadar yakın değilse hiçbiri
      for (const c of cells) {
        if (c.hidden) continue;
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) {
          dist = d;
          best = c;
        }
      }
    }
    if (best === lit) return;
    lit?.classList.remove('is-lit');
    best?.classList.add('is-lit');
    lit = best;
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(light);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  noHover.addEventListener('change', schedule);
  schedule();

  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply(b.dataset.filter ?? 'all');
    }),
  );
}
