// Makes web copies of the images src/content/media.json uses.
// Originals stay in kaynak/medya/<work>/ (gitignored, only read); copies go to src/assets/works/<work>/<name>.jpg or .png
// (the extension in media.json picks the format), and Astro turns those into AVIF/WebP sizes at build.
// Matched by file name without extension. Technical drawings (docs.items) lose their white page margins.
// Run: npm run media   (existing copies are kept; delete one to rebuild it)
import { readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp'; // shortcut: sharp comes in with astro, not package.json; add it there if npm stops installing it

const MAX = 2560; // long edge of the web master; Astro makes the smaller sizes
const PHOTO = 2000; // figures and hero: ordinary photos, kept lighter because the repo is public
const media = JSON.parse(readFileSync('src/content/media.json', 'utf8'));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
let missing = 0;

for (const [work, m] of Object.entries(media)) {
  const from = `kaynak/medya/${work}`;
  const originals = existsSync(from) ? walk(from).filter((f) => /\.(png|jpe?g|tiff?|webp)$/i.test(f)) : [];
  const to = `src/assets/works/${work}`;
  mkdirSync(to, { recursive: true });
  const docs = new Set((m.docs?.items ?? []).map((d) => d.src));
  const photos = new Set([m.hero, m.poster, ...Object.values(m.figures ?? {}).flat(2)].filter(Boolean).map((f) => f.src));
  for (const src of new Set([...(m.gallery ?? []), ...(m.cues ?? []), ...(m.docs?.items ?? [])].map((x) => x.src).concat([...photos]))) {
    const dest = join(to, src);
    if (existsSync(dest)) continue;
    const orig = originals.find((f) => parse(f).name === parse(src).name);
    if (!orig) {
      console.error(`${work}: no original for ${src} under ${from}/`);
      missing++;
      continue;
    }
    let img = sharp(orig).rotate().flatten({ background: '#fff' }); // rotate: camera files carry their orientation in EXIF
    if (docs.has(src)) img = sharp(await img.trim({ background: '#fff', threshold: 10 }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: '#fff' }).toBuffer());
    const max = photos.has(src) ? PHOTO : MAX;
    img = img.resize(max, max, { fit: 'inside', withoutEnlargement: true });
    // near-lossless masters: dark renders keep their shadow detail (4:4:4 chroma, q95); drawings stay PNG
    await (/\.png$/i.test(src) ? img.png({ compressionLevel: 9 }) : img.jpeg(photos.has(src) ? { quality: 85, mozjpeg: true } : { quality: 95, chromaSubsampling: '4:4:4', mozjpeg: true })).toFile(dest);
    console.log(dest);
  }
}
process.exit(missing ? 1 : 0);
