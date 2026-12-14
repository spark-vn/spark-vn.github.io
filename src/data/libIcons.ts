// Spark Library icons. Official Lark icons from larksuite.com (en_us/plans, en_us product menu and resources), saved in public/images/site/lark-official/lib.
const LIB = '/images/site/lark-official/lib/';

/** One icon per category: used by the "Thư viện" menu and the library page. */
export const groupIcons: Record<string, string> = {
  'gioi-thieu': '/images/icon-lark.png',
  'bat-dau': LIB + 'messenger.png',
  'tinh-nang': LIB + 'knowledge.svg',
  base: LIB + 'base.png',
  ai: LIB + 'aimeeting.png',
  'quan-tri': LIB + 'it.png',
  'bao-mat': LIB + 'security.svg',
  'spark-academy': LIB + 'slides.png',
  'base-template': LIB + 'templates.png',
  'ho-tro': LIB + 'helpcenter.png',
};

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

/** Title keyword -> the Lark product the guide is about. First match wins. */
const rules: [RegExp, string][] = [
  [/phe duyet|approval/, LIB + 'approval.png'],
  [/okr/, LIB + 'okr.png'],
  [/email|lark mail/, LIB + 'email.png'],
  [/cham cong|attendance|xep ca|phieu luong|tinh luong|nhan su|hrm/, LIB + 'people.png'],
  [/anycross|integration|mysql/, LIB + 'anycross.png'],
  [/\bcli\b|claude code|\bapi\b/, LIB + 'openapi.svg'],
  [/minutes|ghi chu hop/, LIB + 'minutes.png'],
  [/video|meeting|hop /, LIB + 'meetings.png'],
  [/\bwiki\b/, LIB + 'wiki.png'],
  [/lark tasks|\btask\b/, '/images/site/lark-official/apps/task.svg'],
  [/drive|migration/, LIB + 'docs.png'],
  [/\bbase\b|docugenius|mau base/, LIB + 'base.png'],
];

export function docIcon(d: { title: string; kind?: string; sub?: string }, gid: string): string {
  if (gid === 'bao-mat') return LIB + 'security.svg';
  const t = fold(d.title);
  if (/dola/.test(t) || d.sub === 'Dola Work') return '/images/site/lark-official/dola-mascot.webp';
  if (gid === 'base-template') return LIB + 'base.png';
  for (const [re, src] of rules) if (re.test(t)) return src;
  if (d.kind === 'slides') return LIB + 'slides.png';
  if (gid === 'ai') return LIB + 'aimeeting.png';
  if (gid === 'base') return LIB + 'base.png';
  return '/images/icon-lark.png';
}
