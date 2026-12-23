// Content sanity check: JSON parses, TR/EN stay in step (same sections and item ids), ids unique, dates and categories valid, media.json complete.
// Run: npm run check   (exits 1 on any problem)
import { readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp'; // shortcut: comes in with astro, not package.json; add it there if npm stops installing it

const errors = [];
const load = (f) => JSON.parse(readFileSync(f, 'utf8'));
const dateRe = /^\d{4}(-(0[1-9]|1[0-2]))?$/;

for (const p of ['sanat', 'analist']) {
  const [tr, en] = ['tr', 'en'].map((l) => load(`src/content/${p}/${l}.json`));
  const ids = (d) => d.sections.map((s) => s.id);
  if (JSON.stringify(ids(tr)) !== JSON.stringify(ids(en))) errors.push(`${p}: section ids differ between tr and en`);
  for (const [l, d] of [['tr', tr], ['en', en]]) {
    const seen = new Set();
    const itemsOf = (s) => s.items;
    for (const s of d.sections) {
      for (const i of itemsOf(s)) {
        const where = `${p}/${l}/${s.id}/${i.id ?? i.title}`;
        if (p === 'sanat' && s.id !== 'contact' && !i.id) errors.push(`${where}: missing id`);
        if (i.id) {
          if (seen.has(i.id)) errors.push(`${where}: duplicate id ${i.id}`);
          seen.add(i.id);
        }
        for (const u of (i.links ?? []).map((x) => x.url)) if (/^\/.*\.pdf$/.test(u) && !existsSync(`public${u}`)) errors.push(`${where}: no file public${u}`);
        if (i.date && !dateRe.test(i.date)) errors.push(`${where}: bad date ${i.date}`);
        for (const c of i.categories ?? []) if (s.filters && c !== 'film' && !s.filters.includes(c)) errors.push(`${where}: category ${c} not in section filters`);
        if (i.ongoing && !/Present|Devam/.test(i.meta ?? '')) errors.push(`${where}: ongoing but period lacks Present/Devam ediyor`);
      }
    }
  }
  // same item ids per section in both languages
  tr.sections.forEach((s, n) => {
    const a = s.items.map((i) => i.id).join();
    const e = en.sections[n];
    const b = e.items.map((i) => i.id).join();
    if (a !== b) errors.push(`${p}/${s.id}: item ids differ between tr and en`);
  });
}
// media.json: each entry is a sanat work, each file has its web copy, texts exist in both languages, cues share one frame
const media = load('src/content/media.json');
const works = new Set(load('src/content/sanat/en.json').sections.find((s) => s.id === 'works').items.map((i) => i.id));
const both = (o) => Boolean(o?.tr?.trim() && o?.en?.trim());
for (const [w, m] of Object.entries(media)) {
  if (!works.has(w)) errors.push(`media/${w}: no work with this id in sanat works`);
  if (m.note && !both(m.note)) errors.push(`media/${w}: note needs tr and en`);
  const frames = new Set();
  if (m.cover && !m.gallery?.some((g) => g.src === m.cover)) errors.push(`media/${w}: cover ${m.cover} is not in its gallery`);
  if (m.docs && !existsSync(`public/docs/${w}/${m.docs.pdf}`)) errors.push(`media/${w}: no PDF public/docs/${w}/${m.docs.pdf}`);
  for (const x of [...(m.gallery ?? []), ...(m.cues ?? []), ...(m.docs?.items ?? [])]) {
    const where = `media/${w}/${x.src}`;
    const file = `src/assets/works/${w}/${x.src}`;
    if (!both(x.alt)) errors.push(`${where}: alt needs tr and en`);
    if (x.cue ? !both(x.label) : !both(x.caption)) errors.push(`${where}: ${x.cue ? 'label' : 'caption'} needs tr and en`);
    if (x.note && !both(x.note)) errors.push(`${where}: note needs tr and en`);
    if (!existsSync(file)) { errors.push(`${where}: no web copy (run npm run media)`); continue; }
    if (x.cue) {
      const { width, height } = await sharp(file).metadata();
      frames.add(`${width}x${height}`);
    }
  }
  if (frames.size > 1) errors.push(`media/${w}: cue images differ in size (${[...frames].join(', ')}), the crossfade needs one frame`);
}

// case-study blocks: same block ids in tr and en; a media block needs that part of media.json; a media.json work needs blocks
const worksIn = (l) => load(`src/content/sanat/${l}.json`).sections.find((s) => s.id === 'works').items;
const trWorks = worksIn('tr');
for (const it of worksIn('en')) {
  const blocks = (x) => (x?.case ?? []).map((b) => b.id).join();
  if (blocks(it) !== blocks(trWorks.find((x) => x.id === it.id))) errors.push(`sanat/${it.id}: case blocks differ between tr and en`);
  for (const b of it.case ?? []) if (b.media && !media[it.id]?.[b.media]) errors.push(`sanat/${it.id}/${b.id}: no "${b.media}" for it in media.json`);
  if (media[it.id] && !it.case) errors.push(`sanat/${it.id}: has a media.json entry (so a page) but no case blocks`);
}

const ui = ['tr', 'en'].map((l) => load('src/content/ui.json')[l]);
const keys = (o, pre = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, pre + k + '.') : [pre + k]));
const [a, b] = ui.map((u) => keys(u).sort().join());
if (a !== b) errors.push('ui.json: tr and en keys differ');

console.log(errors.length ? errors.join('\n') : 'content ok');
process.exit(errors.length ? 1 : 0);
