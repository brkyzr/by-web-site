// Hand-scrolled carousels: a [data-rail] box holds a .v-rail list and two .v-rail-btn buttons (previous, next).
// Scrolling is the user's (snap, no autoplay); the buttons move one slide and turn off at the ends. An optional [data-rail-count] shows "n / total".
export const rails = () => document.querySelectorAll('[data-rail]').forEach((box) => {
  const rail = box.querySelector('.v-rail');
  const [prev, next] = box.querySelectorAll('.v-rail-btn');
  const count = box.querySelector('[data-rail-count]');
  const slides = [...rail.children];
  const step = () => (slides[0]?.getBoundingClientRect().width ?? 300) + parseFloat(getComputedStyle(rail).columnGap || '0');
  const update = () => {
    prev.disabled = rail.scrollLeft < 4;
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    if (count) count.textContent = `${Math.min(slides.length, Math.round(rail.scrollLeft / step()) + 1)} / ${slides.length}`;
  };
  prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  rail.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});
