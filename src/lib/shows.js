// Show dates for the /links page, shared by the browser script and scripts/check.mjs. Dates are local 'YYYY-MM-DD' strings.
const noon = (d) => new Date(`${d}T12:00:00`); // noon: a DST change never moves the day
export const dayOf = (date) => date.toLocaleDateString('sv-SE');
export const realDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && dayOf(noon(d)) === d;
// Last day of a 'YYYY-MM' month or a 'YYYY' year: when a month-dated upcoming item is over.
export const lastDay = (d) => (d.length === 4 ? `${d}-12-31` : dayOf(new Date(+d.slice(0, 4), +d.slice(5, 7), 0, 12)));
export const daysBetween = (a, b) => Math.round((noon(b) - noon(a)) / 864e5);

// Shows not yet over on day, nearest first; a show stays listed through its own day (or its last day, until).
export const upcoming = (shows, day) =>
  shows.filter((s) => (s.until ?? s.date) >= day).sort((a, b) => `${a.date} ${a.time ?? ''}`.localeCompare(`${b.date} ${b.time ?? ''}`));

// Busy days from one-off { date } entries and weekly { weekday (1 Monday … 7 Sunday), from, until } rules.
export const busyDays = (busy) => {
  const out = new Set();
  for (const b of busy) {
    if (b.date) out.add(b.date);
    else for (let d = noon(b.from); dayOf(d) <= b.until; d.setDate(d.getDate() + 1)) if ((d.getDay() || 7) === b.weekday) out.add(dayOf(d));
  }
  return [...out].sort();
};

// Static pages go stale between builds: in the browser, remove shows ([data-end]) that are over and hide any [data-shows] block left empty.
export const prune = () => {
  const day = dayOf(new Date());
  document.querySelectorAll('[data-end]').forEach((el) => el.dataset.end < day && el.remove());
  document.querySelectorAll('[data-shows]').forEach((b) => (b.hidden = !b.querySelector('[data-end]')));
};
