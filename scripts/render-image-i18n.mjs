// Renders English and Vietnamese copies of the Chinese diagrams listed in image-i18n.mjs.
// node scripts/render-image-i18n.mjs [name…]  →  ../_spark-src/site-originals/i18n/<name>_en.png, <name>_vi.png
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { specs } from './image-i18n.mjs';

const SRC = path.resolve('../_spark-src/site-originals/products');
const OUT = path.resolve('../_spark-src/site-originals/i18n');
const TMP = path.resolve('../_spark-src/tmp-i18n');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });

const styleOf = (s, styles) => { const [k, ...rest] = s.split(';'); return (styles[k] ?? '') + rest.join(';') + ';'; };
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const mod = await import('./image-i18n.mjs');
const styles = mod.styles;

for (const [name, spec] of Object.entries(specs)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  const file = path.join(SRC, `${name}.png`);
  const meta = await sharp(file).metadata();
  const scale = meta.width / spec.w;
  const W = spec.w, H = Math.round(meta.height / scale);
  // make the `clear` rectangles transparent
  let base = sharp(file).ensureAlpha();
  if (spec.clear) {
    const svg = `<svg width="${meta.width}" height="${meta.height}">${spec.clear.map(([a, b, c, d]) => `<rect x="${a * scale}" y="${b * scale}" width="${(c - a) * scale}" height="${(d - b) * scale}" fill="#000"/>`).join('')}</svg>`;
    base = sharp(await base.composite([{ input: Buffer.from(svg), blend: 'dest-out' }]).png().toBuffer());
  }
  const bgFile = path.join(TMP, `${name}_bg.png`);
  await base.png().toFile(bgFile);

  for (const [li, lang] of [[5, 'en'], [6, 'vi']]) {
    const boxes = spec.boxes.map((b) => {
      const [x1, y1, x2, y2, st] = b; const text = b[li]; const fs_ = b[7] ?? spec.font;
      const lines = text.split('\n');
      const multi = lines.length > 2 && /disc|txt/.test(st);
      const inner = multi
        ? `<div><b>${esc(lines[0])}</b>${lines.slice(1).map((l) => `<span>${esc(l)}</span>`).join('')}</div>`
        : st.startsWith('txt') ? `<div>${lines.map((l) => `<span>${esc(l)}</span>`).join('')}</div>` : lines.map(esc).join('<br>');
      return `<div class="b" style="left:${x1}px;top:${y1}px;width:${x2 - x1}px;height:${y2 - y1}px;font-size:${fs_}px;${styleOf(st, styles)}">${inner}</div>`;
    }).join('\n');
    const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:transparent;width:${W}px;height:${H}px;overflow:hidden}
body{background:url('${pathToFileURL(bgFile).href}') 0 0/${W}px ${H}px no-repeat;font-family:Inter,'Segoe UI',sans-serif}
.b{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:600;line-height:1.25;box-sizing:border-box;letter-spacing:-.005em}
.b > div{display:grid;gap:3px}.b b{font-weight:700;color:#5a2bd8;font-size:1.22em;margin-bottom:4px}.b span{display:block}
</style></head><body>${boxes}</body></html>`;
    const htmlFile = path.join(TMP, `${name}_${lang}.html`);
    fs.writeFileSync(htmlFile, html);
    const shot = path.join(TMP, `${name}_${lang}.png`);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--force-device-scale-factor=${scale}`,
      `--window-size=${W},${H}`, '--default-background-color=00000000', '--virtual-time-budget=4000', `--screenshot=${shot}`, pathToFileURL(htmlFile).href], { stdio: 'ignore' });
    await sharp(shot).resize(meta.width, meta.height, { fit: 'fill' }).png().toFile(path.join(OUT, `${name}_${lang}.png`));
    console.log('ok', name, lang);
  }
}
