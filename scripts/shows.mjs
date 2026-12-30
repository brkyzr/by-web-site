// Show dates in src/content/shows.json from the command line. Both commands only add; review with git diff, then npm run check.
//   npm run shows:add -- <work-id> <YYYY-MM-DD> [HH:MM] ["venue"] [--until YYYY-MM-DD] [--ticket URL] [--info URL]
//   npm run shows:sync   reads schema.org Event data on the works' Biletinial and No Tiyatro pages, adds dates not in the file yet
// Bubilet refuses automated requests (403) and Biletinial shows no data while a play is "Çok Yakında": add those dates by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { realDate } from '../src/lib/shows.js';

const FILE = 'src/content/shows.json';
const SYNC_HOSTS = ['biletinial.com', 'notiyatro.com'];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const obj = (o) => `{ ${Object.entries(o).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(', ')} }`;
const rows = (a) => (a.length ? `[\n${a.map((x) => `    ${obj(x)}`).join(',\n')}\n  ]` : '[]');
const byDate = (a, b) => `${a.date} ${a.time ?? ''}`.localeCompare(`${b.date} ${b.time ?? ''}`);
// One show per line, sorted by date, so a git diff shows exactly what changed.
export const format = (d) =>
  `{\n  "colors": {\n${Object.entries(d.colors).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n  },\n` +
  `  "shows": ${rows([...d.shows].sort(byDate))},\n  "busy": ${rows(d.busy)}\n}\n`;

// Events in a page's JSON-LD blocks (one Event, a list, or an @graph), as shows.json fields. Cancelled or postponed ones are skipped.
// shortcut: the time is read as written in startDate (Turkish sites give +03:00 local time); convert if a site ever sends UTC.
export const eventsIn = (html) => {
  const out = [];
  for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(json); } catch { continue; }
    for (const e of [data].flat().flatMap((x) => x?.['@graph'] ?? [x])) {
      if (!e || ![e['@type']].flat().some((t) => /Event$/.test(t)) || !realDate(e.startDate?.slice(0, 10))) continue;
      if (/Cancelled|Postponed/.test(e.eventStatus ?? '')) continue;
      const date = e.startDate.slice(0, 10);
      const time = e.startDate.slice(11, 16);
      const until = e.endDate?.slice(0, 10);
      const venue = [e.location].flat()[0]?.name?.trim();
      out.push({ date, ...(TIME.test(time) && { time }), ...(realDate(until) && until > date && { until }), ...(venue && { venue }) });
    }
  }
  return out;
};

const load = () => JSON.parse(readFileSync(FILE, 'utf8'));
const works = () => new Map(JSON.parse(readFileSync('src/content/sanat/tr.json', 'utf8')).sections.flatMap((s) => s.items).filter((i) => i.id).map((i) => [i.id, i]));
const fail = (msg) => { console.error(msg); process.exit(1); };

function add(args) {
  const { values: o, positionals: [work, date, ...rest] } = parseArgs({ args, allowPositionals: true, options: { until: { type: 'string' }, ticket: { type: 'string' }, info: { type: 'string' } } });
  const time = TIME.test(rest[0] ?? '') ? rest.shift() : undefined;
  const venue = rest.join(' ') || undefined;
  const d = load();
  if (!work || !date) fail('usage: npm run shows:add -- <work-id> <YYYY-MM-DD> [HH:MM] ["venue"] [--until YYYY-MM-DD] [--ticket URL] [--info URL]');
  if (!works().has(work)) fail(`no sanat item with id "${work}"`);
  if (!d.colors[work]) fail(`"${work}" has no colour: add "${work}": "#rrggbb" to colors in ${FILE} first`);
  if (!realDate(date)) fail(`not a date: ${date} (YYYY-MM-DD)`);
  if (o.until && !(realDate(o.until) && o.until > date)) fail(`--until must be a YYYY-MM-DD day after ${date}`);
  for (const k of ['ticket', 'info']) if (o[k] && !o[k].startsWith('https://')) fail(`--${k} must be an https link`);
  if (d.shows.some((s) => s.work === work && s.date === date && s.time === time)) fail(`already in the file: ${work} ${date} ${time ?? ''}`);
  const show = { work, date, ...(o.until && { until: o.until }), ...(time && { time }), ...(venue && { venue }), ...(o.ticket && { ticket: o.ticket }), ...(o.info && { info: o.info }) };
  d.shows.push(show);
  writeFileSync(FILE, format(d));
  console.log(`added ${obj(show)}`);
}

async function sync() {
  const d = load();
  // pages to read: each work's ticket link, and any ticket/info link already in shows.json, on a host that publishes Event data
  const pages = new Map();
  for (const [id, w] of works()) for (const l of w.links ?? []) if (/^Bilet\b/.test(l.label)) pages.set(l.url, { work: id });
  for (const s of d.shows) for (const k of ['ticket', 'info']) if (s[k]) pages.set(s[k], { work: s.work, [k]: s[k] });
  let added = 0;
  for (const [url, base] of pages) {
    if (!SYNC_HOSTS.some((h) => new URL(url).hostname.endsWith(h))) continue;
    let html;
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (show-date sync)' }, signal: AbortSignal.timeout(20000) });
      if (!res.ok) { console.warn(`skip ${url}: HTTP ${res.status}`); continue; }
      html = await res.text();
    } catch (e) { console.warn(`skip ${url}: ${e.message}`); continue; }
    const found = eventsIn(html);
    if (!found.length) console.log(`${base.work}: no dates on ${url}`);
    for (const e of found) {
      const same = d.shows.find((s) => s.work === base.work && s.date === e.date);
      if (same) {
        if (same.time !== e.time || (e.venue && same.venue !== e.venue)) console.log(`${base.work} ${e.date}: in file as ${obj(same)}, the page says ${obj(e)} (not changed)`);
        continue;
      }
      if (!d.colors[base.work]) { console.warn(`${base.work} ${e.date}: no colour in ${FILE}, not added`); continue; }
      const show = { ...base, ...e };
      d.shows.push(show);
      added++;
      console.log(`added ${obj(show)}`);
    }
  }
  if (added) writeFileSync(FILE, format(d));
  console.log(added ? `${added} added, review with git diff` : 'nothing new');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { // run as a script, not when imported by check.mjs
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'add') add(args);
  else if (cmd === 'sync') await sync();
  else fail('usage: node scripts/shows.mjs add|sync');
}
