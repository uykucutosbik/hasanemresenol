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
      sp = self.progress;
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

  // Ayırıcı çizgiler ekrana girerken soldan sağa çizilir
  // (kaydırmaya bağlı değil: sayfa sonundaki çizgiler de tamamlanır)
  const lines = gsap.utils.toArray<HTMLElement>('[data-line]');
  gsap.set(lines, { scaleX: 0 });
  ScrollTrigger.batch(lines, {
    start: 'top 95%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { scaleX: 1, duration: 1.4, ease: 'expo.inOut', stagger: 0.06 }),
  });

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

/* ---------------- İşler: sabitlenen alan, adım adım proje ---------------- */
function pinWorks(): () => void {
  if (!works) return () => {};
  const { root, count } = works;
  root.classList.add('is-pinned');

  const st = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: () => `+=${(count - 1) * Math.round(window.innerHeight * 0.45)}`,
    pin: true,
    anticipatePin: 1,
    refreshPriority: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => works.set(Math.round(self.progress * (count - 1))),
  });

  works.setScroller((i) => {
    const y = st.start + ((st.end - st.start) * i) / (count - 1);
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo(0, y);
  });

  ScrollTrigger.refresh();

  return () => {
    st.kill(true);
    root.classList.remove('is-pinned');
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
