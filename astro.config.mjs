// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: change `site` to the real domain once it is bought (used for canonical URLs, hreflang and the sitemap).
export default defineConfig({
  site: 'https://sparktech.top',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi', zh: 'zh-CN' } },
    }),
  ],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
