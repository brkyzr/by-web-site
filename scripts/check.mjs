// Content sanity check: JSON parses, TR/EN stay in step (same sections and item ids), ids unique, dates and categories valid, media.json complete.
// Run: npm run check   (exits 1 on any problem)
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { sortItems } from '../src/lib/sort.js';
import { busyDays, upcoming, realDate, dayOf, lastDay } from '../src/lib/shows.js';
import { eventsIn, format } from './shows.mjs';
import sharp from 'sharp'; // shortcut: comes in with astro, not package.json; add it there if npm stops installing it

const errors = [];
const load = (f) => JSON.parse(readFileSync(f, 'utf8'));
const dateRe = /^\d{4}(-(0[1-9]|1[0-2]))?$/;
const thisMonth = new Date().toISOString().slice(0, 7);
const warnings = new Set(); // reported, but do not fail the build
const uiAll = load('src/content/ui.json');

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
        if (i.end && (!i.date || !dateRe.test(i.end) || i.end.slice(0, i.date.length) < i.date.slice(0, i.end.length))) errors.push(`${where}: bad end ${i.end}`);
        if (i.upcoming && (i.ongoing || i.end || !i.date)) errors.push(`${where}: upcoming needs a date and no ongoing/end`);
        if (i.upcoming && i.date?.length === 7 && i.date < thisMonth) warnings.add(`${p}/${i.id}: upcoming, but ${i.date} has passed`);
        if (s.orgFilters && !i.orgs?.length) errors.push(`${where}: missing orgs`);
        for (const o of i.orgs ?? []) if (!s.orgFilters?.includes(o)) errors.push(`${where}: org ${o} not in section orgFilters`);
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
    // everything that drives order and filters must be the same in both languages
    const data = (i) => JSON.stringify([i?.date, i?.end, i?.ongoing, i?.upcoming, i?.orgs, i?.categories, i?.roles?.length, i?.links?.map((x) => (x.url.startsWith('/') ? 'local' : x.url.replace(/^(https:\/\/[^/]+)\/en\//, '$1/')))]); // outside links (tickets) must match; an /en/ version of the same page counts as the same
    s.items.forEach((i, k) => { if (data(i) !== data(e.items[k])) errors.push(`${p}/${s.id}/${i.id ?? i.title}: dates, status, orgs, categories, number of roles or links (outside URLs) differ between tr and en`); });
    if (JSON.stringify([s.filters, s.orgFilters, s.layout]) !== JSON.stringify([e.filters, e.orgFilters, e.layout])) errors.push(`${p}/${s.id}: filters or layout differ between tr and en`);
  });
}
// media.json: each entry is a sanat work, each file has its web copy, texts exist in both languages, cues share one frame
const media = load('src/content/media.json');
const itemsIn = (l) => load(`src/content/sanat/${l}.json`).sections.flatMap((s) => s.items).filter((i) => i.id);
const enItems = new Map(itemsIn('en').map((i) => [i.id, i]));
const both = (o) => Boolean(o?.tr?.trim() && o?.en?.trim());
for (const [w, m] of Object.entries(media)) {
  if (!enItems.has(w)) errors.push(`media/${w}: no item with this id in sanat`);
  for (const id of Object.keys(m.figures ?? {})) if (!(enItems.get(w)?.case ?? [{ id: 'overview' }]).some((b) => b.id === id)) errors.push(`media/${w}: figures for ${id}, but no case block with that id`);
  if (m.hero && (!both(m.hero.alt) || !existsSync(`src/assets/works/${w}/${m.hero.src}`))) errors.push(`media/${w}: hero needs its file and both alt texts`);
  if (m.poster && (!both(m.poster.alt) || !existsSync(`src/assets/works/${w}/${m.poster.src}`))) errors.push(`media/${w}: poster needs its file and both alt texts`);
  if (m.note && !both(m.note)) errors.push(`media/${w}: note needs tr and en`);
  const frames = new Set();
  if (m.cover && !m.gallery?.some((g) => g.src === m.cover)) errors.push(`media/${w}: cover ${m.cover} is not in its gallery`);
  if (m.docs && !existsSync(`public/docs/${w}/${m.docs.pdf}`)) errors.push(`media/${w}: no PDF public/docs/${w}/${m.docs.pdf}`);
  for (const x of [...(m.gallery ?? []), ...(m.cues ?? []), ...(m.docs?.items ?? []), ...Object.values(m.figures ?? {}).flat(2)]) {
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

// case-study blocks: same block ids in tr and en; a media block needs that part of media.json.
// A media.json work without case blocks gets the standard play page (overview from the item itself).
const trItems = itemsIn('tr');
for (const it of enItems.values()) {
  // same blocks, and as many facts, paragraphs, parts and links in each
  const blocks = (x) => JSON.stringify((x?.case ?? []).map((b) => [b.id, b.media, b.visual, ...['facts', 'text', 'parts', 'links', 'steps'].map((k) => b[k]?.length)]));
  if (blocks(it) !== blocks(trItems.find((x) => x.id === it.id))) errors.push(`sanat/${it.id}: case blocks differ between tr and en`);
  for (const b of it.case ?? []) if (b.media && !media[it.id]?.[b.media]) errors.push(`sanat/${it.id}/${b.id}: no "${b.media}" for it in media.json`);
  if (JSON.stringify((it.phases ?? []).map((x) => x.roles.length)) !== JSON.stringify((trItems.find((x) => x.id === it.id)?.phases ?? []).map((x) => x.roles.length))) errors.push(`sanat/${it.id}: phases differ between tr and en`);
}

// curation.json: every selected id exists once, tags have labels, a photo has its file and both alt texts
const artIds = new Set(load('src/content/sanat/en.json').sections.flatMap((s) => s.items.map((i) => i.id)));
const picked = load('src/content/curation.json').selected;
if (new Set(picked.map((c) => c.id)).size !== picked.length) errors.push('curation: an id is selected twice');
for (const c of picked) {
  if (!artIds.has(c.id)) errors.push(`curation/${c.id}: no item with this id`);
  for (const x of c.tags) if (!uiAll.en.cats[x]) errors.push(`curation/${c.id}: no label for ${x} in ui.json cats`);
  if (c.src && !both(c.alt)) errors.push(`curation/${c.id}: alt needs tr and en`);
  if (c.src && !existsSync(`src/assets/works/${c.id}/${c.src}`)) errors.push(`curation/${c.id}: no file src/assets/works/${c.id}/${c.src}`);
}

// shows.json (the /links page): each show is a sanat work with a colour, a real date, an optional HH:MM time and https ticket; busy entries are dates or weekly rules
const shows = load('src/content/shows.json');
const todayIso = dayOf(new Date());
for (const s of shows.shows) {
  const where = `shows/${s.work}/${s.date}`;
  if (!artIds.has(s.work)) errors.push(`${where}: no item with this id in sanat`);
  if (!/^#[0-9a-f]{6}$/i.test(shows.colors[s.work] ?? '')) errors.push(`${where}: no #rrggbb colour for ${s.work} in shows.json colors`);
  if (!realDate(s.date)) errors.push(`${where}: date must be YYYY-MM-DD`);
  if (s.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.time)) errors.push(`${where}: time must be HH:MM`);
  for (const k of ['ticket', 'info']) if (s[k] && !s[k].startsWith('https://')) errors.push(`${where}: ${k} must be an https link`);
  if (s.until && !(realDate(s.until) && s.until > s.date)) errors.push(`${where}: until must be a YYYY-MM-DD day after date`);
  if (realDate(s.date) && (s.until ?? s.date) < todayIso) warnings.add(`${where}: has passed, remove it from shows.json`);
}
for (const b of shows.busy) {
  const ok = b.date ? realDate(b.date) : Number.isInteger(b.weekday) && b.weekday >= 1 && b.weekday <= 7 && realDate(b.from) && realDate(b.until) && b.from <= b.until;
  if (!ok) errors.push(`shows/busy: bad entry ${JSON.stringify(b)} (use { "date" } or { "weekday": 1-7, "from", "until" })`);
}
// 1 Jan 2027 is a Friday, so the Wednesdays are the 6th and 13th
assert.deepEqual(busyDays([{ date: '2027-01-07' }, { weekday: 3, from: '2027-01-01', until: '2027-01-14' }, { date: '2027-01-06' }]), ['2027-01-06', '2027-01-07', '2027-01-13']);
assert.deepEqual(upcoming([{ date: '2027-01-09', time: '20:30' }, { date: '2027-01-08' }, { date: '2027-01-09', time: '15:00' }, { date: '2027-01-10' }, { date: '2027-01-07', until: '2027-01-09' }], '2027-01-09').map((s) => s.time ?? s.date), ['2027-01-07', '15:00', '20:30', '2027-01-10']);
assert.equal(realDate('2027-02-30'), false);
assert.deepEqual([lastDay('2027-02'), lastDay('2028-02'), lastDay('2027')], ['2027-02-28', '2028-02-29', '2027-12-31']);
// shows:sync reads schema.org Events: a single one, a list or an @graph; same-day endDate is no range; cancelled ones are skipped
const ld = (x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`;
assert.deepEqual(eventsIn(ld({ '@type': 'TheaterEvent', startDate: '2027-01-24T20:00:00+03:00', endDate: '2027-01-24T21:10:00+03:00', location: { name: ' Farabi Sahnesi' } })
  + ld([{ '@type': 'Event', startDate: '2027-01-28', endDate: '2027-01-31' }, { '@type': 'Event', startDate: '2027-02-01T19:00', eventStatus: 'https://schema.org/EventCancelled' }])
  + ld({ '@graph': [{ '@type': 'Organization' }, { '@type': 'Event', startDate: '2027-03-01T18:30:00' }] }) + '<script type="application/ld+json">{oops</script>'),
  [{ date: '2027-01-24', time: '20:00', venue: 'Farabi Sahnesi' }, { date: '2027-01-28', until: '2027-01-31' }, { date: '2027-03-01', time: '18:30' }]);
assert.deepEqual(JSON.parse(format(shows)).shows.length, shows.shows.length);

// the shared order: upcoming nearest first, ongoing, finished by end date, year-only after known months, undated last
assert.deepEqual(sortItems([
  { id: 'undated' }, { id: 'y2022', date: '2022' }, { id: 'long', date: '2020', end: '2024-01' }, { id: 'm2022', date: '2022-03' }, { id: 'on1', date: '2025', ongoing: true },
  { id: 'next2', date: '2027-05', upcoming: true }, { id: 'on2', date: '2026-05', ongoing: true }, { id: 'next1', date: '2027-01', upcoming: true },
]).map((i) => i.id), ['next1', 'next2', 'on2', 'on1', 'long', 'm2022', 'y2022', 'undated']);

const ui = ['tr', 'en'].map((l) => uiAll[l]);
const keys = (o, pre = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, pre + k + '.') : [pre + k]));
const [a, b] = ui.map((u) => keys(u).sort().join());
if (a !== b) errors.push('ui.json: tr and en keys differ');

for (const w of warnings) console.warn(`warning: ${w}`);
console.log(errors.length ? errors.join('\n') : 'content ok');
process.exit(errors.length ? 1 : 0);
