// "Çalıştığım işler" bölümü: hangi projenin etkin olduğunu yönetir.
// Hareket yokken satırın üzerine gelmek veya odaklanmak önizlemeyi değiştirir.
// Sabitlenen modda (motion.ts) kaydırma ilerlemesi etkin projeyi seçer; tıklama ve odak o adıma kaydırır.

export interface WorksController {
  root: HTMLElement;
  count: number;
  readonly index: number;
  set(i: number): void;
  /** Sabitlenen modda: i. işin tasarımını mockup içinde kaydırır (0 = en üst, 1 = en alt). */
  pan(i: number, t: number): void;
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
    ambient(index);
  }

  // Ortam ışığı: seçili işin ekran görüntüsündeki baskın canlı renk, mockup'ların arkasında hale olur (--amb).
  // Renk tarayıcıda küçük bir kopyadan çıkarılır ve önbelleğe alınır; belirgin renk yoksa vurgu rengi kalır.
  const colors = new Map<number, string | null>();
  function dominant(img: HTMLImageElement): string | null {
    try {
      const w = 24;
      const h = Math.max(24, Math.min(120, Math.round((w * img.naturalHeight) / img.naturalWidth)));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      const d = ctx.getImageData(0, 0, w, h).data;
      // Ton dilimlerine (24) ayır; doygun ve parlak pikseller daha çok sayılır, gri/beyaz/siyah atlanır
      const bins = Array.from({ length: 24 }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
      let total = 0;
      for (let p = 0; p < d.length; p += 4) {
        const [r, g, b] = [d[p], d[p + 1], d[p + 2]];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        if (max < 50) continue;
        const s = (max - min) / max;
        if (s < 0.3) continue;
        let hue = 0;
        if (max === r) hue = ((g - b) / (max - min) + 6) % 6;
        else if (max === g) hue = (b - r) / (max - min) + 2;
        else hue = (r - g) / (max - min) + 4;
        const bin = bins[Math.floor((hue / 6) * 24) % 24];
        const wt = s * (max / 255);
        bin.w += wt;
        bin.r += r * wt;
        bin.g += g * wt;
        bin.b += b * wt;
        total += wt;
      }
      const best = bins.reduce((a, b) => (b.w > a.w ? b : a));
      if (best.w < 0.5 || total === 0) return null;
      return `rgb(${Math.round(best.r / best.w)} ${Math.round(best.g / best.w)} ${Math.round(best.b / best.w)})`;
    } catch {
      return null;
    }
  }
  function ambient(i: number): void {
    const apply = (c: string | null) => {
      if (index !== i) return;
      if (c) root!.style.setProperty('--amb', c);
      else root!.style.removeProperty('--amb');
    };
    if (colors.has(i)) return apply(colors.get(i)!);
    const img = root!.querySelector<HTMLImageElement>(`[data-preview] .shot img[data-layer="${i}"]`);
    if (!img) return apply(null);
    const read = () => {
      const c = dominant(img);
      colors.set(i, c);
      apply(c);
    };
    if (img.complete && img.naturalWidth) read();
    else img.addEventListener('load', read, { once: true });
  }
  ambient(0);

  // Kayma değeri her katmana ayrı yazılır: geçişte solan eski görsel son konumunda kalır, zıplamaz
  const panLayers = Array.from(root.querySelectorAll<HTMLElement>('[data-preview] [data-pan]'));
  function pan(i: number, t: number): void {
    const v = t.toFixed(4);
    panLayers.forEach((el) => {
      if (Number(el.dataset.layer) === i && el.style.getPropertyValue('--pan') !== v) el.style.setProperty('--pan', v);
    });
  }

  rows.forEach((row, k) => {
    // Bağlantısı olmayan (adresi doğrulanmamış) satırlar da üzerine gelince/tıklanınca seçilir
    const link = row.querySelector<HTMLElement>('.row-link');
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
    pan,
    setScroller(fn) {
      scroller = fn;
    },
  };
}
