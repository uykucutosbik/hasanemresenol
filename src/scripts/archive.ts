// İşler arşivi (/isler): filtre.
// Düğmeler JS ile görünür olur (JS yoksa bütün işler listelenir). Seçim değişince kartlar gizlenir/gösterilir;
// hareket açıksa GSAP Flip ile kalanlar yeni yerlerine kayar, gelenler belirir. Sonuç sayısı ekran okuyucuya bildirilir.
// work_filter olayı düğmedeki data-event ile track.ts'ten gider.
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(Flip, ScrollTrigger);

export function initArchive(): void {
  const root = document.querySelector<HTMLElement>('[data-archive]');
  const bar = root?.querySelector<HTMLElement>('[data-filters]');
  if (!root || !bar) return;
  const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cells = Array.from(root.querySelectorAll<HTMLElement>('[data-grid] > li'));
  const status = root.querySelector<HTMLElement>('[data-filter-status]');
  const motion = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  bar.hidden = false;

  function apply(id: string): void {
    const state = motion() ? Flip.getState(cells) : null;
    let shown = 0;
    cells.forEach((c) => {
      const on = id === 'all' || c.dataset.who === id;
      c.hidden = !on;
      if (on) {
        shown++;
        // Giriş animasyonu henüz oynamadıysa (sayfanın altındaki kartlar) görünür yap
        gsap.set(c, { opacity: 1, y: 0 });
      }
    });
    if (status) status.textContent = `${shown} iş gösteriliyor`;
    if (state) {
      Flip.from(state, {
        duration: 0.7,
        ease: 'expo.out',
        absolute: true,
        nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.03 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    } else {
      ScrollTrigger.refresh();
    }
  }

  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply(b.dataset.filter ?? 'all');
    }),
  );
}
