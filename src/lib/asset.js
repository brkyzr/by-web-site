// Web copy of a work's image (src/assets/works/<work>/<file>) as Astro image metadata.
import media from '../content/media.json';
import curation from '../content/curation.json';
const files = import.meta.glob('/src/assets/works/**/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

export const asset = (work, file) => {
  const img = files[`/src/assets/works/${work}/${file}`];
  if (!img) throw new Error(`missing src/assets/works/${work}/${file}: run npm run media`);
  return img;
};

// The picture that stands for a work in lists: its curation.json photo, else its media.json cover, else none.
export const cover = (work, lang) => {
  const c = curation.selected.find((x) => x.id === work && x.src);
  if (c) return { img: asset(work, c.src), alt: c.alt[lang], pos: c.pos };
  const m = media[work];
  return m?.cover ? { img: asset(work, m.cover), alt: m.gallery.find((g) => g.src === m.cover).alt[lang], quality: m.quality } : null;
};

// A work has its own page when it is in media.json (see WorkPage.astro); media.json `base` moves it out of /sanat/.
export const baseOf = (work) => media[work]?.base ?? 'sanat';
export const page = (work, lang) => (media[work] ? `/${lang}/${baseOf(work)}/${work}/` : null);
