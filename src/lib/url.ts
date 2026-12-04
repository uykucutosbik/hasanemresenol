// Site /v4 gibi bir alt klasörde de çalışsın diye tüm iç bağlantılar buradan geçer.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}
