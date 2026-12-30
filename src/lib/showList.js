// Build-time only (it imports the content files): shows.json joined with the sanat work each show points at, in one language.
// Used by the /links page, the sanat profile's date strip and the home page's next-show line.
import ui from '../content/ui.json';
import tr from '../content/sanat/tr.json';
import en from '../content/sanat/en.json';
import data from '../content/shows.json';

const acting = (w) => w.categories?.some((c) => c === 'acting' || c === 'improvisation');

export const showsFor = (lang) => {
  const t = ui[lang];
  const works = new Map((lang === 'tr' ? tr : en).sections.flatMap((s) => s.items).filter((i) => i.id).map((i) => [i.id, i]));
  return data.shows.map((s) => {
    const w = works.get(s.work);
    const ticket = s.ticket ?? w.links?.find((x) => /^(Bilet|Tickets)\b/.test(x.label))?.url;
    return {
      ...s,
      end: s.until ?? s.date,
      title: w.title,
      team: w.company ?? t.orgs[w.orgs?.[0]],
      act: acting(w),
      role: w.categories?.includes('technical') ? t.linksPage.tech : w.roles[0], // technical roles are long lists, one word is enough here
      color: data.colors[s.work],
      link: ticket ?? s.info,
      linkLabel: ticket ? t.linksPage.tickets : t.linksPage.info,
    };
  });
};

export const busy = data.busy;
export const showDate = (lang, d, o) => new Date(`${d}T12:00:00`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', o);
