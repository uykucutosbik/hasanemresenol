// @ts-check
import { defineConfig } from 'astro/config';

// Canlı site kökte yayınlanır. Test sürümü için: npm run build:v4 → /v4 klasörüne yüklenir.
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: 'https://hasanemresenol.com',
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
