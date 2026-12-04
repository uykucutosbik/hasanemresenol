// "Neler yapıyorum" kapsam cetveli: etkin satır.
// Liste ekrandayken kaydırmaya göre ekranın ortasına en yakın satır etkin olur (fareyle değil).
// Etkin satırın ölçü çizgisi vurgu rengini alır, cetvelde kapsadığı bölümlerin adları yanar, diğer satırlar soluklaşır.
// Hareketten bağımsızdır (yalnızca renk/opaklık); JavaScript yoksa bütün satırlar eşit görünür.

const section = document.querySelector<HTMLElement>('[data-services]');
if (section) initServices(section);

function initServices(section: HTMLElement): void {
  const list = section.querySelector<HTMLElement>('[data-measure]');
  const rows = Array.from(section.querySelectorAll<HTMLElement>('[data-service]'));
  const marks = Array.from(section.querySelectorAll<HTMLElement>('[data-mark]'));
  const chart = section.querySelector<HTMLElement>('[data-chart]');
  const ruler = section.querySelector<HTMLElement>('[data-ruler]');
  const guides = section.querySelector<HTMLElement>('.guides');
  if (!list || !rows.length) return;

  let inView = false;
  let active: HTMLElement | null = null;
  let raf = 0;

  function nearest(): HTMLElement {
    const mid = window.innerHeight / 2;
    let best = rows[0];
    let dist = Infinity;
    for (const r of rows) {
      const b = r.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - mid);
      if (d < dist) {
        dist = d;
        best = r;
      }
    }
    return best;
  }

  function setActive(row: HTMLElement | null): void {
    if (row === active) return;
    active?.classList.remove('is-active');
    row?.classList.add('is-active');
    active = row;
    const a = row ? Number(row.dataset.a) : -1;
    const b = row ? Number(row.dataset.b) : -2;
    marks.forEach((m, k) => m.classList.toggle('is-lit', k >= a && k <= b));
    place();
  }

  // Kılavuzları etkin satırın ölçü çizgisine oturtur. offset değerleri kullanılır: satırların giriş
  // animasyonundaki transform konumu kaydırmaz. (Çizgi .item'e, cetvel ve satır .chart'a göre konumlanır.)
  function place(): void {
    if (!chart || !ruler || !guides) return;
    const span = active?.querySelector<HTMLElement>('[data-span]');
    const wasOn = guides.classList.contains('is-on');
    guides.classList.toggle('is-on', !!span);
    if (!active || !span) return;
    // İlk görünüşte kılavuzlar yerinde belirir; yalnızca satırlar arası geçişte kayar
    if (!wasOn) {
      guides.classList.add('is-placing');
      requestAnimationFrame(() => requestAnimationFrame(() => guides.classList.remove('is-placing')));
    }
    const x = active.offsetLeft + span.offsetLeft;
    const y1 = active.offsetTop + span.offsetTop + span.offsetHeight / 2;
    const base = ruler.offsetTop + ruler.offsetHeight;
    const set = (k: string, v: number) => chart.style.setProperty(k, `${Math.round(v)}px`);
    set('--gx', x);
    set('--gw', span.offsetWidth);
    set('--gc', ruler.offsetTop - 6);
    set('--gch', ruler.offsetHeight + 6);
    set('--gy0', base);
    set('--gy1', y1);
  }

  function update(): void {
    raf = 0;
    section.classList.toggle('has-focus', inView);
    setActive(inView ? nearest() : null);
  }
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  // Liste ekranın orta bandına girince odak başlar
  new IntersectionObserver(
    ([e]) => {
      inView = e.isIntersecting;
      schedule();
    },
    { rootMargin: '-30% 0px -30% 0px' },
  ).observe(list);

  window.addEventListener('scroll', () => inView && schedule(), { passive: true });
  window.addEventListener('resize', () => {
    place();
    schedule();
  });
  document.fonts?.ready.then(place);
}
