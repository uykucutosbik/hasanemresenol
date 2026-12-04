// Açık/koyu tema düğmesi (header'daki yarım ay).
// Varsayılan sistem tercihi; seçim localStorage'da "theme" anahtarıyla saklanır.
// Kayıtlı seçim Base.astro'daki satır içi betikle ilk boyamadan önce uygulanır.
// Değişimde yeni tema düğmeden büyüyen bir daireyle yayılır; "hareketi azalt" açıksa ya da
// tarayıcı View Transitions desteklemiyorsa doğrudan değişir.

type Theme = 'light' | 'dark';

const root = document.documentElement;
const system = window.matchMedia('(prefers-color-scheme: dark)');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const COLORS: Record<Theme, string> = { light: '#ECEDE8', dark: '#101312' };

const saved = (): Theme | null => {
  const t = root.dataset.theme;
  return t === 'light' || t === 'dark' ? t : null;
};
const current = (): Theme => saved() ?? (system.matches ? 'dark' : 'light');

// Tarayıcı çubuğunun rengi: seçim varsa iki meta da ona uyar, yoksa sistem medya sorgusu çalışır
function syncMeta(): void {
  const t = saved();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const own = (m.media.includes('dark') ? 'dark' : 'light') as Theme;
    m.content = COLORS[t ?? own];
  });
}

const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
let turns = 0; // yarım ay her tıklamada aynı yöne 180° döner

function syncButtons(): void {
  const t = current();
  buttons.forEach((b) => {
    b.setAttribute('aria-label', t === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç');
    b.style.setProperty('--turn', `${(t === 'dark' ? 180 : 0) + turns * 360}deg`);
  });
}

function apply(next: Theme): void {
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* gizli sekme vb.: seçim bu sayfada geçerli kalır */
  }
  syncMeta();
  syncButtons();
}

function toggle(btn: HTMLButtonElement): void {
  const prev = current();
  const next: Theme = prev === 'dark' ? 'light' : 'dark';
  if (next === 'light') turns += 1; // koyudan açığa geçerken tam turu tamamla, hep aynı yöne dönsün

  const vt = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } })
    .startViewTransition;
  if (!vt || reduce.matches) return apply(next);

  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  // "vt-theme": daire efekti için sayfa geçişinin kök animasyonları ve header katmanı devre dışı (global.css)
  root.classList.add('vt-theme');
  const transition = vt.call(document, () => apply(next)) as { ready: Promise<void>; finished?: Promise<void> };
  const done = () => root.classList.remove('vt-theme');
  (transition.finished ?? transition.ready).then(done, done);
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(0.2, 0.7, 0.1, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
}

buttons.forEach((b) => {
  b.hidden = false; // JS olmadan çalışamayacağı için yalnızca burada görünür olur
  b.addEventListener('click', () => toggle(b));
});

// Seçim yokken sistem teması değişirse düğme de uyar
system.addEventListener('change', () => {
  if (!saved()) syncButtons();
});

syncMeta();
syncButtons();
