// Çerez onayı ve Google Analytics 4. Canlı sitedeki kurulumun (main dalı, index.html) taşınmış hâli.
// - GA4 yalnızca "Kabul et" ile ve yalnızca hasanemresenol.com / www'de yüklenir (test ve yerel ölçülmez).
// - Tercih localStorage'da "hes-consent" anahtarıyla ("yes" | "no") saklanır; canlı siteyle aynı anahtar.
// - Reddedilince GA kapatılır ve _ga çerezleri silinir.
// - Umami çerezsizdir, onaydan bağımsız çalışır (Base.astro'da yüklenir).
// - Olaylar track.ts'ten gider: window.gtag yalnızca onaydan sonra tanımlanır.

const GA_ID = 'G-16VFXBHTTN';
const KEY = 'hes-consent';
// Yalnızca canlı alan adı; test alt alan adı (v4.) ve yerel ölçülmez
const PROD = /^(www\.)?hasanemresenol\.com$/.test(location.hostname);

type Choice = 'yes' | 'no' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    [k: `ga-disable-${string}`]: boolean | undefined;
  }
}

const get = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null;
  }
};
const set = (v: 'yes' | 'no') => {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* gizli sekme vb. */
  }
};

let loaded = false;
function load(): void {
  if (loaded || !PROD) return;
  loaded = true;
  window[`ga-disable-${GA_ID}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function clearGaCookies(): void {
  const host = location.hostname.replace(/^www\./, '');
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => /^_ga/.test(n))
    .forEach((n) => {
      ['', `; domain=${host}`, `; domain=.${host}`].forEach((d) => {
        document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
      });
    });
}

const banner = document.querySelector<HTMLElement>('[data-consent]');
let opener: HTMLElement | null = null;

function open(from?: HTMLElement): void {
  if (!banner) return;
  opener = from ?? null;
  banner.hidden = false;
  if (from) banner.querySelector<HTMLElement>('#consent-t')?.focus();
}
function close(): void {
  if (!banner || banner.hidden) return;
  banner.hidden = true;
  opener?.focus();
  opener = null;
}

function choose(v: 'yes' | 'no'): void {
  set(v);
  if (v === 'yes') load();
  else {
    window[`ga-disable-${GA_ID}`] = true;
    if ('gtag' in window) delete (window as { gtag?: unknown }).gtag;
    clearGaCookies();
  }
  close();
  sync();
}

// Gizlilik sayfasındaki durum metni ve düğmeler
function sync(): void {
  const status = document.querySelector<HTMLElement>('[data-consent-status]');
  const c = get();
  if (status) status.textContent = (c === 'yes' ? status.dataset.yes : c === 'no' ? status.dataset.no : status.dataset.none) ?? '';
  document.querySelectorAll<HTMLElement>('[data-consent-actions] [data-consent-set]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.consentSet === c));
  });
}

document.addEventListener('click', (e) => {
  const t = e.target as Element | null;
  const pick = t?.closest<HTMLElement>('[data-consent-set]');
  if (pick) return choose(pick.dataset.consentSet === 'yes' ? 'yes' : 'no');
  const prefs = t?.closest<HTMLElement>('[data-cookie-prefs]');
  if (prefs) open(prefs);
});
banner?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && opener) close();
});

document.querySelectorAll<HTMLElement>('[data-cookie-prefs], [data-consent-actions]').forEach((el) => (el.hidden = false));
const first = get();
if (first === 'yes') load();
else if (first === null) open();
sync();
