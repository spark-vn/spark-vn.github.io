// Convert the original sparktech.top images (downloaded to ../_spark-src/site-originals) to WebP for the site.
// Usage: node scripts/optimize-images.mjs <srcDir> <outDir>
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const [src = '../_spark-src/site-originals', out = 'public/images/site'] = process.argv.slice(2);
let n = 0, before = 0, after = 0;
for (const group of fs.readdirSync(src)) {
  fs.mkdirSync(path.join(out, group), { recursive: true });
  for (const f of fs.readdirSync(path.join(src, group))) {
    const file = path.join(src, group, f);
    const meta = await sharp(file).metadata();
    const max = 2400; // keep originals up to 2400px wide so screenshots stay sharp on 2x screens
    const dest = path.join(out, group, f.replace(/\.(png|jpe?g)$/i, '.webp'));
    await sharp(file).resize({ width: Math.min(meta.width, max), withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 95, smartSubsample: true }).toFile(dest);
    before += fs.statSync(file).size; after += fs.statSync(dest).size; n++;
  }
}
console.log(`${n} images: ${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB`);
