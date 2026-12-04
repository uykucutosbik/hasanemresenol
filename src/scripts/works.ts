// "Çalıştığım işler" bölümü: hangi projenin etkin olduğunu yönetir.
// Hareket yokken satırın üzerine gelmek veya odaklanmak önizlemeyi değiştirir.
// Sabitlenen modda (motion.ts) kaydırma ilerlemesi etkin projeyi seçer; tıklama ve odak o adıma kaydırır.

export interface WorksController {
  root: HTMLElement;
  count: number;
  readonly index: number;
  set(i: number): void;
  /** Sabitlenen modda bir satır seçilince çağrılır; null verilirse serbest moda döner. */
  setScroller(fn: ((i: number) => void) | null): void;
}

export function initWorks(): WorksController | null {
  const root = document.querySelector<HTMLElement>('[data-works]');
  if (!root) return null;

  const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-row]'));
  const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-preview] [data-layer]'));
  const address = root.querySelector<HTMLElement>('[data-address]');
  const pos = root.querySelector<HTMLElement>('[data-pos]');
  const count = rows.length;
  let index = 0;
  let scroller: ((i: number) => void) | null = null;

  function set(i: number): void {
    const next = Math.max(0, Math.min(count - 1, i));
    if (next === index) return;
    index = next;
    root!.style.setProperty('--idx', String(index));
    rows.forEach((r, k) => {
      r.classList.toggle('is-active', k === index);
      r.classList.toggle('is-near', Math.abs(k - index) === 1);
    });
    layers.forEach((el) => {
      const k = Number(el.dataset.layer);
      el.classList.toggle('is-on', k === index);
      el.classList.toggle('is-after', k > index);
    });
    if (address) address.textContent = rows[index].dataset.url ?? '';
    if (pos) pos.textContent = String(index + 1);
  }

  rows.forEach((row, k) => {
    const link = row.querySelector('a');
    if (!link) return;
    link.addEventListener('mouseenter', () => {
      if (!scroller) set(k);
    });
    link.addEventListener('focus', () => {
      if (scroller) scroller(k);
      else set(k);
    });
    link.addEventListener('click', (e) => {
      // Sabitlenen modda soluk bir satıra tıklamak önce onu öne getirir; etkin satır bağlantıya gider.
      if (scroller && k !== index) {
        e.preventDefault();
        scroller(k);
      }
    });
  });

  return {
    root,
    count,
    get index() {
      return index;
    },
    set,
    setScroller(fn) {
      scroller = fn;
    },
  };
}
