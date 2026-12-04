// Site /v4 gibi bir alt klasörde de çalışsın diye tüm iç bağlantılar buradan geçer.
// Sayfa adresleri sondaki "/" ile yazılır (build.format: 'directory'): IIS klasör adresini "/"suz isteyince
// önce yönlendirme yapar; doğrudan doğru adrese gitmek hem hızlı hem arama motorları için tek adres demek.
// Dosyalar (cv.pdf gibi uzantılı yollar) ve #çapa / sorgu içeren yollar olduğu gibi kalır.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function page(path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `${clean}/` : '';
}

export function url(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\//, '');
  const isFile = /\.[a-z0-9]+$/i.test(clean.split(/[?#]/)[0]);
  const hasExtra = /[?#]/.test(clean);
  return `${base}/${isFile || hasExtra ? clean : page(clean)}`;
}
