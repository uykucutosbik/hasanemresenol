// Site haritası: derlemede sayfa listesinden üretilir (vaka sayfaları caseStudies'ten).
// 404 bilerek yok. EN sayfalar langs.en açılınca eklenir.
import type { APIRoute } from 'astro';
import { caseStudies, caseProjects as projects } from '../data/home';

export const GET: APIRoute = ({ site }) => {
  const root = (site?.toString() ?? 'https://hasanemresenol.com/').replace(/\/?$/, '/');
  const today = new Date().toISOString().slice(0, 10);
  const cases = caseStudies.filter((c) => projects.some((p) => p.slug === c.slug)).map((c) => `isler/${c.slug}/`);
  const paths = ['', 'isler/', ...cases, 'hakkimda/', 'iletisim/', 'gizlilik/'];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${root}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
