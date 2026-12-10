import dict from './dict.json';
import { ui } from './ui';

export const langs = ['en', 'vi', 'zh'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'en';

export const langLabel: Record<Lang, string> = { en: 'English', vi: 'Tiếng Việt', zh: '中文' };
export const htmlLang: Record<Lang, string> = { en: 'en', vi: 'vi', zh: 'zh-CN' };

const table = dict as Record<string, { vi?: string; zh?: string }>;
const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

/** Long paragraphs in the source table sometimes differ by a quote, a typo or a line break: match on a 60-char core. */
function fuzzy(key: string) {
  if (key.length < 60) return undefined;
  const core = key.slice(3, 63);
  for (const k in table) if (k.length >= 60 && (k.includes(core) || key.includes(k.slice(3, 63)))) return table[k];
  return undefined;
}

/** Strings with no translation yet (filled during build, printed by scripts/check-i18n). */
export const missing = new Set<string>();

/**
 * Translate an English string.
 * Order: own UI strings (src/i18n/ui.ts) → original site's table (dict.json) → English fallback.
 */
export function t(en: string, lang: Lang): string {
  if (lang === 'en' || !en) return en;
  const key = norm(en);
  const hit = ui[key]?.[lang] ?? table[key]?.[lang] ?? fuzzy(key)?.[lang];
  if (hit) return hit;
  if (!missing.has(en)) {
    missing.add(en);
    if (import.meta.env.SSR) console.warn(`[i18n] missing translation: ${en.slice(0, 90)}`);
  }
  return en;
}

/** Build a path for a language: en has no prefix, others get /vi or /zh. */
export function href(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  if (lang === defaultLang) return p;
  return '/' + lang + (p === '/' ? '/' : p);
}

/** Strip the language prefix from a pathname. */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(vi|zh)(\/.*|$)/);
  return m ? m[2] || '/' : pathname;
}

/** getStaticPaths helper: one page per language. */
export function langPaths() {
  return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));
}
