// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Sample blog posts are noindex, so keep them out of the sitemap too.
const samplePaths = ['vi', 'zh', 'en'].flatMap((l) =>
  readdirSync(`./src/content/insights/${l}`)
    .filter((f) => /^sample:\s*true/m.test(readFileSync(`./src/content/insights/${l}/${f}`, 'utf8')))
    .map((f) => `${l === 'vi' ? '' : `/${l}`}/insights/${f.replace(/\.md$/, '')}/`),
);

// Old Vietnamese URLs had a /vi/ prefix (Vietnamese now lives at /): send them to their new address so Google drops the 404s.
const viPages = ['', 'lark', 'pricing', 'partners', 'company', 'digitalization', 'products', 'insights', 'spark-lib', 'lark-license', 'lark-rollout'];
const viProducts = ['bi-system', 'data-low-code', 'erp-system', 'evaluation-system', 'fixed-assets', 'hr-system', 'instant-messaging', 'senke-employment', 'terminal-management'];
const viRedirects = Object.fromEntries([
  ...viPages.map((p) => [`/vi${p ? `/${p}` : ''}`, `/${p ? `${p}/` : ''}`]),
  ...viProducts.map((p) => [`/vi/products/${p}`, `/products/${p}/`]),
  // English-only article slugs opened without the /en/ prefix: send them to the English article.
  ...readdirSync('./src/content/insights/en')
    .map((f) => f.replace(/\.md$/, ''))
    .filter((s) => !readdirSync('./src/content/insights/vi').includes(`${s}.md`))
    .map((s) => [`/insights/${s}`, `/en/insights/${s}/`]),
]);

/**
 * Cloudflare Pages files, written into dist/ after each build (GitHub Pages ignores them).
 * _redirects: real 301s for the same moves as `viRedirects` (GitHub Pages can only serve meta-refresh pages).
 * _headers: long cache for hashed assets and images, plus basic security headers.
 */
const cloudflareFiles = {
  name: 'cloudflare-files',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const rules = Object.entries(viRedirects).flatMap(([from, to]) => {
        const bare = from.replace(/\/$/, '');
        return (bare === '' ? ['/'] : [bare, `${bare}/`]).map((f) => `${f} ${to} 301`);
      });
      writeFileSync(new URL('_redirects', dir), `${rules.join('\n')}\n`);
      writeFileSync(new URL('_headers', dir), [
        '/*',
        '  X-Content-Type-Options: nosniff',
        '  Referrer-Policy: strict-origin-when-cross-origin',
        '  X-Frame-Options: SAMEORIGIN',
        '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
        '/_astro/*',
        '  Cache-Control: public, max-age=31536000, immutable',
        '/images/*',
        '  Cache-Control: public, max-age=2592000',
        '/videos/*',
        '  Cache-Control: public, max-age=2592000',
        '',
      ].join('\n'));
    },
  },
};

// Temporary address until a custom domain is set: change `site` then (canonical, hreflang, sitemap, structured data).
export default defineConfig({
  site: 'https://sparklarkgroup.com',
  redirects: viRedirects,
  integrations: [
    cloudflareFiles,
    sitemap({
      filter: (page) => !samplePaths.some((p) => page.endsWith(p)) && !page.includes('sparklarkgroup.com/vi/'),
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi', zh: 'zh-CN', en: 'en' } },
    }),
  ],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
