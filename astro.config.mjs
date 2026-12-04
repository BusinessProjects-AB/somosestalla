// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * URL pública y subdirectorio se configuran por variables de entorno para que
 * el mismo código funcione en:
 *   - Cloudflare (raíz):          SITE_URL=https://tu-dominio.com     BASE_PATH=/
 *   - GitHub Pages de proyecto:   SITE_URL=https://usuario.github.io  BASE_PATH=/repositorio
 * Ver README.md › Despliegue.
 */
const SITE_URL = process.env.SITE_URL ?? 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  build: { format: 'directory' },
  output: 'static',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
