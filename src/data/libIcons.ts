// Spark Library icons. Official Lark icons from larksuite.com (Help Center hc/vi-VN = hc-*.svg, en_us/plans, product menu, resources).
// Saved in public/images/site/lark-official/lib. spark-bolt.svg = the old Spark Library favicon, recoloured to the Lark blue gradient.
const LIB = '/images/site/lark-official/lib/';

/** Support channels, in the order people should try them. */
export const channelIcons = [LIB + 'helpcenter.png', LIB + 'hc-messenger.svg', LIB + 'hc-admin.svg', LIB + 'openapi.svg'];

/** One icon per category: used by the "Thư viện" menu and the library page. */
export const groupIcons: Record<string, string> = {
  'gioi-thieu': LIB + 'slides.png',
  'bat-dau': LIB + 'lark-app.png',
  'tinh-nang': LIB + 'knowledge.svg',
  base: LIB + 'hc-base.svg',
  ai: LIB + 'aimeeting.png',
  'quan-tri': LIB + 'hc-admin.svg',
  'bao-mat': LIB + 'data-security.png',
  'spark-academy': LIB + 'spark-bolt.svg',
  'base-template': LIB + 'templates.png',
  'ho-tro': LIB + 'support-desk.svg',
};

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

/** Title keyword -> the Lark product the guide is about. First match wins. */
const rules: [RegExp, string][] = [
  [/phe duyet|approval/, LIB + 'approval.png'],
  [/okr/, LIB + 'okr.png'],
  [/email|lark mail/, LIB + 'hc-email.svg'],
  [/cham cong|attendance|xep ca|phieu luong|tinh luong|nhan su|hrm/, LIB + 'people.png'],
  [/anycross|integration|mysql/, LIB + 'anycross.png'],
  [/\bcli\b|claude code|\bapi\b/, LIB + 'openapi.svg'],
  [/minutes|ghi chu hop/, LIB + 'minutes.png'],
  [/video|meeting|hop /, LIB + 'hc-meetings.svg'],
  [/\bwiki\b/, LIB + 'wiki.png'],
  [/lark tasks|\btask\b/, LIB + 'hc-tasks.svg'],
  [/drive|migration/, LIB + 'hc-docs.svg'],
  [/\bbase\b|docugenius|mau base/, LIB + 'hc-base.svg'],
];

export function docIcon(d: { title: string; kind?: string; sub?: string }, gid: string): string {
  if (gid === 'bao-mat') return LIB + 'security.svg';
  const t = fold(d.title);
  if (/dola/.test(t) || d.sub === 'Dola Work') return '/images/site/lark-official/dola-mascot.webp';
  if (gid === 'base-template') return LIB + 'hc-base.svg';
  for (const [re, src] of rules) if (re.test(t)) return src;
  if (d.kind === 'slides') return LIB + 'slides.png';
  if (gid === 'ai') return LIB + 'aimeeting.png';
  if (gid === 'base') return LIB + 'hc-base.svg';
  return '/images/icon-lark.png';
}
