// "Nasıl çalışırım": adımları birbirine bağlayan dikiş ipliği.
// Yol, adımlardaki düğüm noktalarından (data-knot) geçen yumuşak bir S eğrisidir; düzen değiştikçe yeniden çizilir.
// Hareket açıkken iplik kaydırmaya bağlı ilerler: ucu ekranın %72 yüksekliğindeki çizgiyi izler; ucun geçtiği
// düğümün adımı belirir (is-reached). Geri kaydırınca dikiş sökülür. Hareket azaltma açıkken iplik baştan tam dikilidir.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const flow = document.querySelector<HTMLElement>('[data-thread]');
if (flow) initThread(flow);

function initThread(flow: HTMLElement): void {
  const svg = flow.querySelector<SVGSVGElement>('svg.thread')!;
  const line = flow.querySelector<SVGPathElement>('[data-thread-line]')!;
  const reveal = flow.querySelector<SVGPathElement>('[data-thread-reveal]')!;
  const steps = Array.from(flow.querySelectorAll<HTMLElement>('[data-step]'));
  const notes = Array.from(flow.querySelectorAll<HTMLElement>('[data-note]'));
  const pinStart = flow.querySelector<HTMLElement>('[data-pin-start]');
  const pinEnd = flow.querySelector<HTMLElement>('[data-pin-end]');
  let pinY = [0, 0];
  const iris = flow.querySelector<HTMLElement>('[data-iris]');
  const contact = document.querySelector<HTMLElement>('#iletisim');
  const grow = gsap.parseEase('power2.in');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

  // y (akış içinde) → yol uzunluğu tablosu; ipliğin ucunu ekrandaki çizgiye oturtmak için
  let table: { y: number; len: number }[] = [];
  let total = 1;
  let knotY: number[] = [];

  function build(): void {
    const box = flow.getBoundingClientRect();
    const w = flow.offsetWidth;
    const h = flow.offsetHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    // Düğümlerin sırası adımların sırasıdır (telefonda notlar araya girse de)
    const center = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
    };
    const pts = steps.map((s) => center(s.querySelector('[data-knot]')!));
    knotY = pts.map((p) => p.y);
    // İplik başlığın altındaki ilmekten çıkar, adımların düğümlerinden geçer, bitiş düğümünde bağlanır
    const first = pinStart ? center(pinStart) : { x: pts[0]?.x ?? w / 2, y: 0 };
    const last = pinEnd ? center(pinEnd) : { x: pts[pts.length - 1]?.x ?? w / 2, y: h };
    pinY = [first.y, last.y];
    const all = [first, ...pts, last];

    let d = `M${all[0].x.toFixed(1)} ${all[0].y.toFixed(1)}`;
    for (let i = 1; i < all.length; i++) {
      const a = all[i - 1];
      const b = all[i];
      const m = (b.y - a.y) / 2;
      d += ` C${a.x.toFixed(1)} ${(a.y + m).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    line.setAttribute('d', d);
    reveal.setAttribute('d', d);

    // Yol boyunca örnek al: y monoton artar (her eğri dikey teğetli), arama için yeterli
    total = line.getTotalLength();
    const n = 240;
    table = Array.from({ length: n + 1 }, (_, i) => {
      const len = (total * i) / n;
      return { y: line.getPointAtLength(len).y, len };
    });
    update();
  }

  function lengthAtY(y: number): number {
    if (!table.length || y <= table[0].y) return 0; // yol henüz çizilmediyse (ilk ScrollTrigger güncellemesi)
    if (y >= table[table.length - 1].y) return total;
    let i = 1;
    while (i < table.length && table[i].y < y) i++;
    const a = table[i - 1];
    const b = table[i];
    const t = b.y === a.y ? 1 : (y - a.y) / (b.y - a.y);
    return a.len + (b.len - a.len) * t;
  }

  function update(): void {
    if (!motion.matches) {
      flow.classList.remove('is-sewing');
      reveal.style.setProperty('--sew', '0');
      iris?.classList.remove('is-on');
      return;
    }
    flow.classList.add('is-sewing');
    const y = window.innerHeight * 0.72 - flow.getBoundingClientRect().top;
    const len = lengthAtY(y);
    reveal.style.setProperty('--sew', String(1 - len / total));
    steps.forEach((s, i) => s.classList.toggle('is-reached', y >= knotY[i] - 2));
    pinStart?.classList.toggle('is-reached', y >= pinY[0] - 2);
    pinEnd?.classList.toggle('is-reached', y >= pinY[1] - 2);
    openIris();
  }

  // Bitiş düğümünün halkası büyür ve ekranı iletişim zeminiyle kaplar. Düğüm ekranın %55'ine gelince bölüm kısa bir
  // süre sabitlenir (IRIS × ekran yüksekliği); halka bu payın ilk yarısında büyür. Sonra iletişim bölümü aynı renkle, halkanın
  // üstünde yükselir; tepesi ekranın tepesine oturunca halka kaldırılır. Halka body'ye taşınır: sabitlenen bölümün
  // transform'u fixed konumu bozmasın.
  let irisP = 0;
  function openIris(): void {
    if (!iris || !contact || !pinEnd) return;
    const covered = irisP >= 1;
    const top = contact.getBoundingClientRect().top;
    if (irisP <= 0 || (covered && top <= 0)) {
      iris.classList.remove('is-on');
      return;
    }
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const k = pinEnd.getBoundingClientRect();
    const cx = k.left + k.width / 2;
    const cy = k.top + k.height / 2;
    const far = Math.max(Math.hypot(cx, cy), Math.hypot(vw - cx, cy), Math.hypot(cx, vh - cy), Math.hypot(vw - cx, vh - cy));
    const r = covered ? far + 2 : k.width / 2 + (far - k.width / 2) * grow(irisP);
    iris.style.clipPath = `circle(${r.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
    iris.classList.add('is-on');
  }

  // Kaydırma: ScrollTrigger Lenis'le eşitli güncellenir (motion.ts)
  ScrollTrigger.create({ trigger: flow, start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: build });
  window.addEventListener('scroll', update, { passive: true });

  // Notlar sayfadan biraz farklı hızda süzülür (yalnızca hareket açıkken)
  const mm = gsap.matchMedia();
  const section = flow.closest<HTMLElement>('section');
  if (iris) document.body.appendChild(iris);
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    if (!section || !pinEnd || !contact) return;
    // Pin 1.2 ekran sürer; halka ilk yarısında (0.6 ekran) tam büyür. İletişim bölümü pinin ikinci yarısında
    // alttan girer, yani ekran tamamen kaplandıktan sonra görünür.
    const IRIS = 1.2;
    const GROW = 0.5;
    const st = ScrollTrigger.create({
      trigger: pinEnd,
      start: 'center 55%',
      end: () => `+=${Math.round(window.innerHeight * IRIS)}`,
      pin: section,
      refreshPriority: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        irisP = Math.min(1, self.progress / GROW);
        openIris();
      },
      onRefresh: (self) => {
        irisP = Math.min(1, self.progress / GROW);
      },
    });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => {
      st.kill();
      irisP = 0;
      iris?.classList.remove('is-on');
    };
  });
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 761px)', () => {
    notes.forEach((n, k) =>
      gsap.fromTo(
        n,
        { y: 50 + k * 10 },
        { y: -50 - k * 10, ease: 'none', scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
      ),
    );
  });

  new ResizeObserver(() => build()).observe(flow);
  motion.addEventListener('change', update);
  document.fonts?.ready.then(build);
  build();
}
