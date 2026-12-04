// @ts-check
import { defineConfig } from 'astro/config';

// Canlı site kökte yayınlanır. Test sürümü: npm run build:v4 → v4.hasanemresenol.com köküne yüklenir (noindex).
// Bir alt klasöre yayın gerekirse: SITE_BASE=/klasor astro build
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: 'https://hasanemresenol.com',
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
