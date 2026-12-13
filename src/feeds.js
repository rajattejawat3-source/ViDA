// Atom feeds of the dated changes in the country profiles (the `changes` lists). Only changes that carry a saved check are
// included, in line with the rule that unchecked facts are not shown as facts. Pure; scripts/build-site.js writes the files.
const esc = (s) => String(s ?? '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
const SRC = { O: 'official page opened', S: 'search extract of an official page', P: 'press report' };

// entries: [{ code, country, date (YYYY-MM-DD), summary, type, verified }] -> only verified ones, newest first.
function select(entries) {
  return entries.filter((e) => e && e.verified === true && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && e.summary)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.country.localeCompare(b.country)));
}

// meta: { title, subtitle, feedUrl, pageUrl, siteUrl, fallbackUpdated }
function atom(entries, meta) {
  const list = select(entries);
  const updated = `${list.length ? list[0].date : meta.fallbackUpdated}T00:00:00Z`;
  const items = list.map((e) => {
    const link = `${meta.siteUrl}country/${e.slug}/`;
    const id = `${link}#change-${e.date}-${e.code.toLowerCase()}`;
    const src = e.type && SRC[e.type] ? ` (source: ${SRC[e.type]})` : '';
    return `  <entry>
    <id>${esc(id)}</id>
    <title>${esc(`${e.country}: ${e.summary.length > 90 ? `${e.summary.slice(0, 87).replace(/\s+\S*$/, '')}…` : e.summary}`)}</title>
    <link rel="alternate" type="text/html" href="${esc(link)}"/>
    <updated>${e.date}T00:00:00Z</updated>
    <summary type="text">${esc(`${e.summary}${src}`)}</summary>
  </entry>`;
  });
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${esc(meta.feedUrl)}</id>
  <title>${esc(meta.title)}</title>
  <subtitle>${esc(meta.subtitle)}</subtitle>
  <link rel="self" type="application/atom+xml" href="${esc(meta.feedUrl)}"/>
  <link rel="alternate" type="text/html" href="${esc(meta.pageUrl)}"/>
  <updated>${updated}</updated>
  <author><name>ViDA Updates</name></author>
${items.join('\n')}${items.length ? '\n' : ''}</feed>
`;
}
module.exports = { atom, select };
