// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Sample blog posts are noindex, so keep them out of the sitemap too.
const samplePaths = ['vi', 'zh', 'en'].flatMap((l) =>
  readdirSync(`./src/content/insights/${l}`)
    .filter((f) => /^sample:\s*true/m.test(readFileSync(`./src/content/insights/${l}/${f}`, 'utf8')))
    .map((f) => `${l === 'vi' ? '' : `/${l}`}/insights/${f.replace(/\.md$/, '')}/`),
);

// Temporary address until a custom domain is set: change `site` then (canonical, hreflang, sitemap, structured data).
export default defineConfig({
  site: 'https://sparklarkgroup.com',
  integrations: [
    sitemap({
      filter: (page) => !samplePaths.some((p) => page.endsWith(p)),
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi', zh: 'zh-CN', en: 'en' } },
    }),
  ],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
