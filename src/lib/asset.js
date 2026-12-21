// Web copy of a work's image (src/assets/works/<work>/<file>, made by npm run media) as Astro image metadata.
const files = import.meta.glob('/src/assets/works/**/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

export const asset = (work, file) => {
  const img = files[`/src/assets/works/${work}/${file}`];
  if (!img) throw new Error(`missing src/assets/works/${work}/${file}: run npm run media`);
  return img;
};
