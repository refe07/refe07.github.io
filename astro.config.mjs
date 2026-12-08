// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site, GitHub kullanıcı sitesi olarak yayınlanır: https://refe07.github.io
// Özel alan adı bağlayınca sadece `site` satırını değiştirmen yeterli (README'ye bak).
export default defineConfig({
  site: 'https://refe07.github.io',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  markdown: {
    // Kod blokları: koyu ve açık tema için iki ayrı renk şeması
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
    },
  },
  build: {
    // Küçük CSS dosyalarını sayfanın içine gömer: ilk açılış daha hızlı olur.
    inlineStylesheets: 'auto',
  },
});
