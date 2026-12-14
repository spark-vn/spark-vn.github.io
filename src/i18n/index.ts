import dict from './dict.json';
import { ui } from './ui';
import { fixes } from './fixes';

/** Order shown in the language menu: Vietnamese, Chinese, English. */
export const langs = ['vi', 'zh', 'en'] as const;
export type Lang = (typeof langs)[number];
/** Vietnamese is the default: served at / with no prefix; English at /en, Chinese at /zh. */
export const defaultLang: Lang = 'vi';

export const langLabel: Record<Lang, string> = { en: 'English', vi: 'Tiếng Việt', zh: '中文' };
export const htmlLang: Record<Lang, string> = { en: 'en', vi: 'vi', zh: 'zh-CN' };

const table = dict as Record<string, { vi?: string; zh?: string }>;
const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
const fixed = Object.fromEntries(Object.entries(fixes).map(([k, v]) => [norm(k), v]));
/** The source table keeps line breaks as a literal backslash-n: drop them (Chinese needs no space). */
const clean = (s: string, lang: Lang) => s.replace(/\\n|\n/g, lang === 'zh' ? '' : ' ').replace(/ {2,}/g, ' ');

/** Long paragraphs in the source table sometimes differ by a quote, a typo or a line break: match on a 60-char core. */
function fuzzy(key: string) {
  if (key.length < 60) return undefined;
  const core = key.slice(3, 63);
  for (const k in table) if (k.length >= 60 && (k.includes(core) || key.includes(k.slice(3, 63)))) return table[k];
  return undefined;
}

/** Review helper: `I18N_DUMP=1 npm run build` writes every string used + its source to i18n-review.json. */
const seen = new Map<string, Record<string, string>>();
function dump(en: string, key: string, lang: Lang, out: string) {
  const src = fixed[key]?.[lang] ? 'fix' : ui[key] ? 'ui' : table[key] ? 'dict' : fuzzy(key) ? 'fuzzy' : 'missing';
  const row = seen.get(key) ?? { en, src };
  row[lang] = out;
  seen.set(key, row);
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  globalThis.process.getBuiltinModule?.('fs').writeFileSync('i18n-review.json', JSON.stringify([...seen.values()], null, 1));
}

/** Strings with no translation yet (filled during build, printed by scripts/check-i18n). */
export const missing = new Set<string>();

/**
 * Translate an English string.
 * Order: corrections (fixes.ts) → own UI strings (ui.ts) → original site's table (dict.json) → English fallback.
 */
export function t(en: string, lang: Lang): string {
  if (lang === 'en' || !en) return en;
  const key = norm(en);
  const raw = fixed[key]?.[lang] ?? ui[key]?.[lang] ?? table[key]?.[lang] ?? fuzzy(key)?.[lang];
  const hit = raw && clean(raw, lang);
  if (import.meta.env.SSR && process.env.I18N_DUMP) dump(en, key, lang, hit || '');
  if (hit) return hit;
  if (!missing.has(en)) {
    missing.add(en);
    if (import.meta.env.SSR) console.warn(`[i18n] missing translation: ${en.slice(0, 90)}`);
  }
  return en;
}

/** Build a path for a language: vi has no prefix, others get /en or /zh. */
export function href(lang: Lang, path = '/'): string {
  let p = path.startsWith('/') ? path : '/' + path;
  // GitHub Pages serves folders at "/x/" and 301-redirects "/x": link to the final URL so search engines see one address per page.
  const m = p.match(/^([^?#]*)(.*)$/)!;
  if (!m[1].endsWith('/') && !/\.[a-z0-9]+$/i.test(m[1])) p = m[1] + '/' + m[2];
  if (lang === defaultLang) return p;
  return '/' + lang + (p === '/' ? '/' : p);
}

/** Strip the language prefix from a pathname. */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(en|zh)(\/.*|$)/);
  return m ? m[2] || '/' : pathname;
}

/** getStaticPaths helper: one page per language. */
export function langPaths() {
  return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));
}
