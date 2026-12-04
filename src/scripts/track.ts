// Olay ölçümü: data-event="..." taşıyan bağlantılar tıklanınca olay gönderilir.
// GA4 (onaylıysa) ve Umami (çerezsiz) sonraki adımda eklenecek; bu yardımcı ikisi varsa da çalışır.
// Olay adları canlı siteyle aynı: cv_download, contact_click, project_click, language_switch, work_filter

type Params = Record<string, string>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    umami?: { track: (name: string, data?: Params) => void };
  }
}

export function track(name: string, params: Params = {}): void {
  try {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, params);
  } catch {
    /* ölçüm hiçbir zaman sayfayı bozmamalı */
  }
}

document.addEventListener('click', (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>('[data-event]');
  if (!el) return;
  const params: Params = {};
  for (const [k, v] of Object.entries(el.dataset)) {
    if (k.startsWith('event') && k !== 'event' && v) {
      params[k.slice(5).toLowerCase()] = v;
    }
  }
  track(el.dataset.event!, params);
});
