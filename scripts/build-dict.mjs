// Builds src/i18n/dict.json and src/data/jobs.json from the original site's translation table
// (scripts/lang-source.json, downloaded from the old sparktech.top site). Run: node scripts/build-dict.mjs
import fs from 'node:fs';
const src = JSON.parse(fs.readFileSync(new URL('./lang-source.json', import.meta.url)));
const rows = src.data[0].languageConfigPageReqVOList;
const norm = (s) => (s ?? '').replace(/\r/g, '').replace(/^["“\s]+|["”\s]+$/g, '').replace(/\s+/g, ' ').trim();

const dict = {};
for (const r of rows) {
  const en = norm(r.enName);
  if (!en || en.startsWith('<')) continue;
  dict[en.toLowerCase()] = { vi: norm(r.viName) || undefined, zh: norm(r.zhName) || undefined };
}
fs.writeFileSync(new URL('../src/i18n/dict.json', import.meta.url), JSON.stringify(dict, null, 1));

// Job details are stored as small HTML blocks: <div class="title">…</div><div class="info">a<br>b</div>
const parseJob = (html) => {
  const out = [];
  const re = /<div class="title">(.*?)<\/div>\s*<div class="info">(.*?)<\/div>/gs;
  for (const m of (html ?? '').matchAll(re)) {
    out.push({
      title: m[1].replace(/[:：]\s*$/, '').trim(),
      items: m[2].split(/<br\s*\/?>/).map((s) => s.replace(/<[^>]+>/g, '').replace(/^\s*\d+[.、]\s*/, '').trim()).filter(Boolean),
    });
  }
  return out;
};
const job = (field) => {
  const r = rows.find((x) => x.filedName === field);
  return { en: parseJob(r.enName), vi: parseJob(r.viName), zh: parseJob(r.zhName) };
};
const jobs = [
  { title: 'Lark-KA', ...job('jobDetailsPageJobInfo1') },
  { title: 'Lark-CSM', ...job('jobDetailsPageJobInfo2') },
];
fs.writeFileSync(new URL('../src/data/jobs.json', import.meta.url), JSON.stringify(jobs, null, 1));
console.log('dict keys', Object.keys(dict).length, '| jobs', jobs.map((j) => `${j.title}: ${j.en.map((s) => s.items.length).join('+')}`).join(', '));
