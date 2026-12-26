// The one order for every dated list: upcoming (nearest first), ongoing (latest start first), then finished (latest end first).
// A year without a month sorts after the known months of that year. Undated items keep file order, at the end.
const key = (d) => (d.length === 4 ? d + '-00' : d);
const rank = (i) => (!i.date ? 3 : i.upcoming ? 0 : i.ongoing ? 1 : 2);
const end = (i) => key(rank(i) === 2 ? (i.end ?? i.date) : i.date);
export const sortItems = (items) => [...items].sort((a, b) => {
  if (rank(a) !== rank(b)) return rank(a) - rank(b);
  if (!a.date) return 0;
  if (a.upcoming) return key(a.date).localeCompare(key(b.date));
  return end(b).localeCompare(end(a)) || key(b.date).localeCompare(key(a.date));
});
// "2022–2023", "2026–" while ongoing, "2021" when it began and ended in one year
export const years = ({ date, end: e, ongoing }) => {
  const [a, b] = [date, e ?? date].map((d) => d.slice(0, 4));
  return ongoing ? `${a}–` : a === b ? a : `${a}–${b}`;
};
