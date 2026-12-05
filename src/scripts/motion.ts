// Hareket katmanı: Lenis (yumuşak kaydırma) + GSAP ScrollTrigger.
// "Hareketi azalt" açıksa hiçbiri çalışmaz; sayfa düz, eksiksiz ve okunur kalır.
// Ekran okuyucular başlıkları sr-only metinden düz okur; efekt aria-hidden kopyada çalışır.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initWorks } from './works';

declare global {
  interface Window {
    __motionReady?: boolean;
    __lenis?: Lenis | null; // mobil menü açıkken kaydırmayı durdurmak için (menu.ts)
  }
}

gsap.registerPlugin(ScrollTrigger);
window.__motionReady = true;

const html = document.documentElement;
const works = initWorks();
let lenis: Lenis | null = null;

const GLYPHS = '<>/{}[]=+*#_01';
const glyph = (n: number) => GLYPHS[((n % GLYPHS.length) + GLYPHS.length) % GLYPHS.length];

type CharState = 'on' | 'off' | string; // string = gösterilecek kod karakteri

function paint(c: HTMLElement, state: CharState): void {
  if (state === 'on') {
    if (!c.classList.contains('is-on')) c.classList.add('is-on');
    if (c.dataset.g !== undefined) delete c.dataset.g;
  } else if (state === 'off') {
    c.classList.remove('is-on');
    if (c.dataset.g !== undefined) delete c.dataset.g;
  } else {
    c.classList.remove('is-on');
    if (c.dataset.g !== state) c.dataset.g = state;
  }
}

/* ---------------- Karşılama: kod çözme ---------------- */
function initHero(): () => void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return () => {};
  const title = Array.from(hero.querySelectorAll<HTMLElement>('[data-title] .ch'));
  const skills = Array.from(hero.querySelectorAll<HTMLElement>('[data-skills] .skill'));
  const skillChars = skills.map((s) => Array.from(s.querySelectorAll<HTMLElement>('.ch')));
  const cue = hero.querySelector<HTMLElement>('[data-cue]');

  const INTRO = 2600;
  // Kaydırmanın ilk 12 px'i efekti başlatmaz: trackpad/dokunmatik kaydırma tepeye dönerken çoğu zaman
  // 0'a değil 0,3–1 px'e oturur; o durumda ilk harf ve ilk yetenek kodda kalıyordu.
  const DEAD = 12;
  let elapsed = 0; // açılıştan bu yana geçen süre (ms)
  let sp = 0; // karşılamadan aşağı kaydırma ilerlemesi (0–1)
  let act = -1; // döngüde koyulaşan yetenek
  let actStart = 0;
  let raf = 0;
  let timer = 0;

  // Ana cümle: harfler 16 ms arayla, önlerinde 6 harflik kod penceresiyle açılır.
  // Aşağı kaydırınca soldan sağa yeniden koda döner.
  function renderTitle(): void {
    const total = title.length;
    title.forEach((c, k) => {
      if (sp > 0 && k / total < sp * 1.25) return paint(c, glyph(k * 5 + Math.floor(sp * 60)));
      const at = 150 + k * 16;
      if (elapsed >= at) return paint(c, 'on');
      if (elapsed >= at - 6 * 16) return paint(c, glyph(k * 7 + Math.floor(elapsed / 45)));
      paint(c, 'off');
    });
  }

  function renderSkills(now: number): void {
    skillChars.forEach((chars, i) => {
      const encoded = sp > 0 && i / skills.length < sp * 1.25;
      const cycling = i === act && elapsed >= INTRO && sp === 0;
      const start = cycling ? 0 : 1300 + i * 160;
      const step = cycling ? 34 : 28;
      const t = cycling ? now - actStart : elapsed;
      chars.forEach((c, k) => {
        if (encoded) return paint(c, glyph(k * 5 + Math.floor(sp * 60)));
        const at = start + k * step;
        if (t >= at) return paint(c, 'on');
        if (t >= at - 4 * step) return paint(c, glyph(k * 7 + Math.floor(t / 45)));
        paint(c, 'off');
      });
      skills[i].classList.toggle('is-active', i === act && sp === 0);
    });
    cue?.classList.toggle('is-shown', elapsed > 2200 && sp < 0.15);
  }

  function render(now = performance.now()): void {
    renderTitle();
    renderSkills(now);
  }

  // Açılış
  const t0 = performance.now();
  const intro = (now: number) => {
    elapsed = now - t0;
    render(now);
    if (elapsed < INTRO) raf = requestAnimationFrame(intro);
    else {
      elapsed = Infinity;
      startCycle();
    }
  };
  raf = requestAnimationFrame(intro);

  // Her 2,6 sn'de sıradaki yetenek koyulaşır ve kısa bir kod efektiyle yeniden yazılır
  function startCycle(): void {
    timer = window.setInterval(() => {
      if (document.hidden) return;
      act = (act + 1) % skills.length;
      actStart = performance.now();
      const end = actStart + 520;
      const tick = (now: number) => {
        renderSkills(now);
        if (now < end) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, INTRO);
  }

  const st = ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: () => `+=${hero.offsetHeight * 0.8}`,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      // İlerleme ölü bölgeden sonra 0'dan başlar; böylece efekt sıçramadan devreye girer
      const px = self.scroll() - self.start;
      const range = self.end - self.start - DEAD;
      sp = px <= DEAD || range <= 0 ? 0 : Math.min(1, (px - DEAD) / range);
      render();
    },
  });

  return () => {
    cancelAnimationFrame(raf);
    clearInterval(timer);
    st.kill();
    hero.querySelectorAll<HTMLElement>('.ch').forEach((c) => paint(c, 'on'));
    skills.forEach((s) => s.classList.remove('is-active'));
    cue?.classList.add('is-shown');
  };
}

/* ---------------- Kaydırmaya bağlı kod çözme (Nasıl çalışırım mottosu) ---------------- */
// Karşılamadaki efektin kaydırmaya bağlı hâli: metin ekrana girerken harfler soldan sağa, önlerinde
// 6 harflik bir kod penceresiyle açılır. Geri kaydırınca yeniden koda döner (scrub, iki yönlü).
function initDecodeScroll(): void {
  const WIN = 6;
  gsap.utils.toArray<HTMLElement>('[data-decode-scroll]').forEach((el) => {
    const chars = Array.from(el.querySelectorAll<HTMLElement>('.decode .ch'));
    const total = chars.length;
    const render = (p: number) => {
      const pos = p * (total + WIN);
      const tick = Math.floor(pos * 2);
      chars.forEach((c, k) => {
        if (k < pos - WIN) return paint(c, 'on');
        if (k < pos) return paint(c, glyph(k * 7 + tick));
        paint(c, 'off');
      });
    };
    render(0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'bottom 45%',
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => render(self.progress),
    });
  });
}

/* ---------------- Dikiş çizgileri: dik ve sök ---------------- */
const STITCH = 12; // bir dikiş + boşluk (px), global.css'teki .rule ile aynı
const stitchesOf = (el: HTMLElement) => Math.max(1, Math.ceil(el.offsetWidth / STITCH));

function sew(els: HTMLElement[], base = 0): void {
  els.forEach((el, i) => {
    const n = stitchesOf(el);
    gsap.to(el, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: gsap.utils.clamp(0.5, 1.6, n * 0.016),
      ease: `steps(${n})`,
      delay: base + i * 0.08,
      overwrite: true,
    });
  });
}

function unpick(els: HTMLElement[]): void {
  els.forEach((el) => {
    const n = stitchesOf(el);
    gsap.to(el, {
      clipPath: 'inset(0% 100% 0% 0%)',
      duration: gsap.utils.clamp(0.3, 0.9, n * 0.009),
      ease: `steps(${n})`,
      overwrite: true,
    });
  });
}

/* ---------------- Bölümler: yükselme, çizgi, perde, kelime ---------------- */
function initReveals(): void {
  // Alttan yumuşak yükselme. Yalnızca opaklık: öğeler klavyeyle odaklanabilir kalır.
  const ups = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(ups, { opacity: 0, y: 40 });
  ScrollTrigger.batch(ups, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  // Ayraçlar ekrana girerken soldan sağa dikilir: kesik çizgi, iğne geçer gibi dikiş dikiş açılır
  // (12 px = bir dikiş + boşluk; kaydırmaya bağlı değil: sayfa sonundaki çizgiler de tamamlanır)
  // Bölüm ekrana girince çizgileri dikilir; bölüm ekrandan çıkınca dikişler sağdan sola sökülür.
  // Geri dönüldüğünde (aşağıdan ya da yukarıdan) yeniden dikilir.
  // İşler'in seçim çizgileri (.sel-line) pinle birlikte pinWorks'te yönetilir.
  const lines = gsap.utils.toArray<HTMLElement>('[data-line]');
  gsap.set(lines, { clipPath: 'inset(0% 100% 0% 0%)' });

  const groups = new Map<HTMLElement, HTMLElement[]>();
  lines.forEach((el) => {
    if (el.classList.contains('sel-line') || el.closest('[data-cascade]')) return;
    const section = el.closest<HTMLElement>('section') ?? el;
    groups.set(section, [...(groups.get(section) ?? []), el]);
  });

  groups.forEach((els, section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 90%',
      end: 'bottom 10%',
      onEnter: () => sew(els),
      onEnterBack: () => sew(els),
      onLeave: () => unpick(els),
      onLeaveBack: () => unpick(els),
    });
  });

  initCascades();
  initContact();
  initRibbon();
  initMeasure();
  initDecodeScroll();

  // Görseller alttan perde gibi açılır, içte %108'den yerine oturur
  gsap.utils.toArray<HTMLElement>('[data-curtain]').forEach((box) => {
    const img = box.querySelector('img');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: box, start: 'top 92%', end: 'top 35%', scrub: 0.6 },
    });
    tl.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0);
    if (img) tl.fromTo(img, { scale: 1.08 }, { scale: 1, ease: 'none' }, 0);
  });

  // Atölye mottosu kelime kelime koyulaşır
  gsap.utils.toArray<HTMLElement>('[data-words]').forEach((p) => {
    gsap.fromTo(
      p.querySelectorAll('.w'),
      { opacity: 0.16 },
      { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: p, start: 'top 85%', end: 'top 35%', scrub: 0.6 } }
    );
  });
}

/* ---------------- Ardışık satırlar (Diğer işler) ---------------- */
// Liste ekrana girince satırlar sırayla gelir: önce satırın dikiş çizgisi dikilir, sonra öğeleri tek tek
// hafifçe yükselerek belirir. [data-cascade-rise] öğeleri ise bir maskenin (.mask) altından tam boyla yükselir.
// Liste ekrandan çıkınca dikişler sökülür ve öğeler söner; geri dönüldüğünde sıra baştan oynar.
// Yalnızca opaklık + transform (odak bozulmaz). Kullanım: Diğer işler, Kurumsal platformlar.
const RISE = '[data-cascade-rise]';
function initCascades(): void {
  gsap.utils.toArray<HTMLElement>('[data-cascade]').forEach((list) => {
    const rows = list.matches('[data-cascade-row]')
      ? [list]
      : Array.from(list.querySelectorAll<HTMLElement>('[data-cascade-row]'));
    const items = rows.flatMap((r) => Array.from(r.querySelectorAll<HTMLElement>('[data-cascade-item]')));
    const lines = rows.flatMap((r) => Array.from(r.querySelectorAll<HTMLElement>('[data-line]')));
    const rises = items.filter((el) => el.matches(RISE));
    const fades = items.filter((el) => !el.matches(RISE));
    const hidden = { fade: { opacity: 0, y: 14 }, rise: { yPercent: 110 } };
    gsap.set(fades, hidden.fade);
    gsap.set(rises, hidden.rise);

    const play = () =>
      rows.forEach((row, i) => {
        const at = i * 0.12;
        sew(Array.from(row.querySelectorAll<HTMLElement>('[data-line]')), at);
        const own = Array.from(row.querySelectorAll<HTMLElement>('[data-cascade-item]'));
        own.forEach((el, k) =>
          gsap.to(el, {
            ...(el.matches(RISE) ? { yPercent: 0, duration: 1 } : { opacity: 1, y: 0, duration: 0.8 }),
            ease: 'expo.out',
            delay: at + 0.18 + k * 0.06,
            overwrite: true,
          }),
        );
      });
    const hide = () => {
      unpick(lines);
      gsap.to(fades, { ...hidden.fade, duration: 0.3, ease: 'power2.in', overwrite: true });
      gsap.to(rises, { ...hidden.rise, duration: 0.3, ease: 'power2.in', overwrite: true });
    };

    ScrollTrigger.create({
      trigger: list,
      start: 'top 85%',
      end: 'bottom 10%',
      onEnter: play,
      onEnterBack: play,
      onLeave: hide,
      onLeaveBack: hide,
    });
  });
}

/* ---------------- Diğer işler: eğik şerit ---------------- */
// Şerit kaydırmaya bağlı akar: markalar ekranın sağ kenarından girer, sol kenarından çıkar.
// Başlangıçta ilk marka tam sağ kenarda bekler (bölüm ekrana girer girmez şerit doludur); sonda son marka
// sol kenardan çıkar. Hareket şeridin kendi ekseninde (eğik) ilerler.
function initRibbon(): void {
  const stage = document.querySelector<HTMLElement>('[data-ribbon-stage]');
  const ribbon = stage?.querySelector<HTMLElement>('[data-ribbon]');
  const track = stage?.querySelector<HTMLElement>('[data-ribbon-track]');
  if (!stage || !ribbon || !track) return;
  // Eğik şeridin ekranda görünen bölümünün, şerit içindeki sol ve sağ sınırları
  const margin = () => (ribbon.offsetWidth - window.innerWidth) / 2;
  gsap.fromTo(
    track,
    { x: () => ribbon.offsetWidth - margin() },
    {
      x: () => margin() - track.scrollWidth,
      ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    },
  );
}

/* ---------------- Neler yapıyorum: kapsam cetveli ---------------- */
// Liste ekrana girince her hizmetin ölçü çizgisi soldan sağa, satır satır ölçülerek çizilir (CSS geçişi, "is-measured").
// Listenin üstüne geri çıkılınca sıfırlanır; tekrar inildiğinde yeniden ölçülür.
function initMeasure(): void {
  const list = document.querySelector<HTMLElement>('[data-measure]');
  const section = list?.closest<HTMLElement>('[data-services]');
  if (!list || !section) return;
  ScrollTrigger.create({
    trigger: list,
    start: 'top 78%',
    onEnter: () => section.classList.add('is-measured'),
    onLeaveBack: () => section.classList.remove('is-measured'),
  });
}

/* ---------------- İletişim: sıralı giriş ---------------- */
// Bölüm ekrana yerleşirken: başlık kelimeleri maskenin altından yükselir; başlık tamamlanınca açıklama gelir;
// ardından e-posta ve bağlantılar tek akışta sırayla belirir. Bölümün üstüne geri çıkılınca baştan oynamak üzere sıfırlanır.
// Yalnızca opaklık + transform (odak bozulmaz).
function initContact(): void {
  const root = document.querySelector<HTMLElement>('[data-contact-seq]');
  if (!root) return;
  const words = root.querySelectorAll<HTMLElement>('[data-seq-word]');
  const text = root.querySelectorAll<HTMLElement>('[data-seq-text]');
  const info = root.querySelectorAll<HTMLElement>('[data-seq-info]');
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 })
    .fromTo(text, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, '-=0.35')
    .fromTo(info, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09 }, '-=0.5');
  ScrollTrigger.create({
    trigger: root,
    start: 'top 45%',
    onEnter: () => tl.play(),
    onLeaveBack: () => tl.pause(0),
  });
}

/* ---------------- İşler: sabitlenen alan, adım adım proje ---------------- */
function pinWorks(): () => void {
  if (!works) return () => {};
  const { root, count } = works;
  root.classList.add('is-pinned');
  const devices = root.querySelector<HTMLElement>('.devices');

  // Her işin eşit bir kaydırma payı var. Pay boyunca seçili işin tasarımı mockup içinde yukarıdan aşağı kayar;
  // payın başında ve sonunda kısa bir duraklama olur (HOLD), sonra sıradaki işe geçilir.
  const STEP = 0.6; // iş başına kaydırma (ekran yüksekliği oranı)
  const HOLD = 0.12;
  const HEAD = 0.5; // pin başladıktan sonraki giriş payı: zemin, cihazlar ve seçili satır bu sırada belirir
  const TAIL = 0.5; // son işten sonra pinin devam ettiği pay: cihazlar bu sırada sağa çıkar
  const stepPx = () => Math.round(window.innerHeight * STEP);
  const headPx = () => Math.round(window.innerHeight * HEAD);
  const tailPx = () => Math.round(window.innerHeight * TAIL);
  // Bölüm ekranı tam kapladığı sürece işler arası geçişler CSS süreleriyle akar; girişte ve çıkışta
  // seçili satırın hareketi doğrudan kaydırmaya bağlıdır (--eng, Works.astro .is-engaged)
  // --eng (0–1): seçili satırın sağa kayma ve netleşme oranı. Giriş ve çıkış zaman çizelgelerinin ikisi birden
  // aynı değişkeni yazınca geri kaydırmada değer takılı kalıyordu; bu yüzden doğrudan kaydırma konumundan
  // hesaplanır. Dizüstünün eğrisini izler (girişte payın ilk %75'i, çıkışta son %75'i) ve aynı 0.6 sn'lik
  // gecikmeyle yumuşatılır.
  gsap.set(root, { '--eng': 0, '--tone': 0 });
  const engTo = gsap.quickTo(root, '--eng', { duration: 0.6, ease: 'power3.out' });
  // --tone (0–1): zemin tonu, ortam ışığı ve arkadaki yapılan iş yazısı (Works.astro). Eskiden giriş/çıkış
  // zaman çizelgeleri yazıyordu; sayfa bölümün ortasında yenilenince çizelgeler çizilmediği için değer boş
  // kalıyor ve hepsi kayboluyordu. --eng gibi kaydırma konumundan hesaplanır: giriş payında 0→1, çıkışta 1→0.
  const toneTo = gsap.quickTo(root, '--tone', { duration: 0.6, ease: 'power3.out' });
  const easeIn = gsap.parseEase('power3.in');
  const easeOut = gsap.parseEase('power3.out');
  const engage = (self: ScrollTrigger) => {
    const y = self.scroll();
    root.classList.toggle('is-engaged', self.isActive && y >= self.start + headPx() && y < self.end - tailPx());
    const inP = gsap.utils.clamp(0, 1, (y - self.start) / headPx() / 0.75);
    const outP = gsap.utils.clamp(0, 1, ((y - (self.end - tailPx())) / tailPx() - 0.25) / 0.75);
    engTo(Math.min(easeOut(inP), 1 - easeIn(outP)));
    const toneIn = gsap.utils.clamp(0, 1, (y - self.start) / headPx());
    const toneOut = gsap.utils.clamp(0, 1, (y - (self.end - tailPx())) / tailPx());
    toneTo(Math.min(toneIn, 1 - toneOut));
  };
  const st = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: () => `+=${headPx() + count * stepPx() + tailPx()}`,
    pin: true,
    anticipatePin: 1,
    refreshPriority: 1,
    invalidateOnRefresh: true,
    onToggle: engage,
    onUpdate: (self) => {
      engage(self);
      const f = gsap.utils.clamp(0, count, (self.scroll() - self.start - headPx()) / stepPx());
      const i = Math.min(count - 1, Math.floor(f));
      const t = gsap.utils.clamp(0, 1, (f - i - HOLD) / (1 - 2 * HOLD));
      works.set(i);
      works.pan(i, t);
      // Kaydırma paralaksı: pin boyunca telefon dizüstünden biraz daha fazla yükselir (Works.astro, --sp)
      devices?.style.setProperty('--sp', self.progress.toFixed(4));
    },
  });

  works.setScroller((i) => {
    // Seçilen işin payının başına git (tasarım en üstten başlasın)
    const y = st.start + headPx() + stepPx() * (i + 0.02);
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo(0, y);
  });

  // Giriş çıkışın aynası: bölüm ekrana tam oturup sabitlendikten sonra (HEAD payında) zemin derinleşir,
  // önce dizüstü ve seçili satır, ardından telefon ekranın sağından gelir. Kaydırmaya bağlı; yukarı çıkınca
  // geri çekilirler. Taşma, sabitlenen alanın overflow: clip'iyle kesilir.
  const laptop = root.querySelector<HTMLElement>('.laptop');
  const phone = root.querySelector<HTMLElement>('.phone');
  const away = () => window.innerWidth * 0.65;
  const enter = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: () => st.start,
      end: () => st.start + headPx(),
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  if (laptop) enter.fromTo(laptop, { x: away, opacity: 0 }, { x: 0, opacity: 1, ease: 'power3.out', duration: 0.75 }, 0);
  if (phone) enter.fromTo(phone, { x: away, opacity: 0 }, { x: 0, opacity: 1, ease: 'power3.out', duration: 0.75 }, 0.25);
  // Zemin tonu ve ortam ışığı (--tone) yukarıdaki engage içinde kaydırma konumundan yazılır

  // Fare paralaksı: imleç bölümde dolaşırken cihazlar hafifçe izler (yalnızca hassas işaretçide)
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const onPointer = (e: PointerEvent) =>
    gsap.to(devices, {
      '--px': (e.clientX / window.innerWidth - 0.5) * 2,
      '--py': (e.clientY / window.innerHeight - 0.5) * 2,
      duration: 1,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  const onPointerLeave = () => gsap.to(devices, { '--px': 0, '--py': 0, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
  if (devices && finePointer) {
    root.addEventListener('pointermove', onPointer);
    root.addEventListener('pointerleave', onPointerLeave);
  }

  // Çıkış girişin aynası: son işten sonra, pin bitmeden (TAIL payında) önce telefon, sonra dizüstü sağa geri döner;
  // liste yerinde kalır, bölüm ancak ondan sonra yukarı kayar. immediateRender kapalı, böylece giriş hareketinin
  // bıraktığı konumu ezmez.
  const exit = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: () => st.end - tailPx(),
      end: () => st.end,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  const out = { x: away, opacity: 0, ease: 'power3.in', duration: 0.75, immediateRender: false };
  if (phone) exit.fromTo(phone, { x: 0, opacity: 1 }, { ...out }, 0);
  if (laptop) exit.fromTo(laptop, { x: 0, opacity: 1 }, { ...out }, 0.25);

  // Seçim çizgileri: bölüm girerken dikilir, pin bitip bölüm ekrandan çıkınca sökülür.
  // Bitiş, pinin süresini içersin diye pinin sonuna göre hesaplanır.
  const selLines = Array.from(root.querySelectorAll<HTMLElement>('.sel-line'));
  gsap.set(selLines, { clipPath: 'inset(0% 100% 0% 0%)' });
  const selST = ScrollTrigger.create({
    trigger: root,
    start: 'top 90%',
    end: () => st.end + window.innerHeight * 0.9,
    invalidateOnRefresh: true,
    onEnter: () => sew(selLines),
    onEnterBack: () => sew(selLines),
    onLeave: () => unpick(selLines),
    onLeaveBack: () => unpick(selLines),
  });

  ScrollTrigger.refresh();

  return () => {
    selST.kill();
    gsap.set(selLines, { clearProps: 'clipPath' });
    root.removeEventListener('pointermove', onPointer);
    root.removeEventListener('pointerleave', onPointerLeave);
    if (devices) ['--px', '--py', '--sp'].forEach((v) => devices.style.removeProperty(v));
    gsap.killTweensOf(root, '--eng,--tone');
    root.style.removeProperty('--tone');
    root.style.removeProperty('--eng');
    exit.scrollTrigger?.kill();
    exit.kill();
    enter.scrollTrigger?.kill();
    enter.kill();
    gsap.set([laptop, phone].filter(Boolean), { clearProps: 'transform,opacity' });
    st.kill(true);
    root.classList.remove('is-pinned', 'is-engaged');
    works.setScroller(null);
    ScrollTrigger.refresh();
  };
}

/* ---------------- Sayfa içi bağlantılar ---------------- */
function onAnchorClick(e: MouseEvent): void {
  if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a) return;
  const u = new URL(a.href, location.href);
  if (u.pathname !== location.pathname || !u.hash) return;
  const target = document.getElementById(decodeURIComponent(u.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  lenis.scrollTo(target, { duration: 1.4 });
  // Klavye kullanıcıları için odağı hedefe taşı
  if (!target.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
    target.setAttribute('tabindex', '-1');
  }
  target.focus({ preventScroll: true });
  history.replaceState(null, '', u.hash);
}

/* ---------------- Kurulum ---------------- */
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  html.classList.add('motion');

  lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  window.__lenis = lenis;
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', onAnchorClick);

  const stopHero = initHero();
  initReveals();

  return () => {
    stopHero();
    document.removeEventListener('click', onAnchorClick);
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
    window.__lenis = null;
    html.classList.remove('motion');
  };
});

// Sabitlenen işler alanı yalnızca geniş ekranda ve hareket açıkken
mm.add('(prefers-reduced-motion: no-preference) and (min-width: 761px)', () => pinWorks());

// Fontlar yüklenince ölçüler değişir; tetikleyicileri yeniden hesapla
document.fonts?.ready.then(() => ScrollTrigger.refresh());
