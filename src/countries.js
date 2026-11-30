// Country rule content. Every profile is plain data: edit here, no code changes needed.
// status: 'mandatory' | 'phased' | 'planned' | 'voluntary'
// IMPORTANT: content is a working draft for professional review, not legal advice.

// Member states offered as the business's member state. Add a code here once its profile is reviewed.
const LIVE = null; // null = every member state is offered

const EU = {
  AT: ['Austria', 20], BE: ['Belgium', 21], BG: ['Bulgaria', 20], HR: ['Croatia', 25],
  CY: ['Cyprus', 19], CZ: ['Czechia', 21], DK: ['Denmark', 25], EE: ['Estonia', 24],
  FI: ['Finland', 25.5], FR: ['France', 20], DE: ['Germany', 19], GR: ['Greece', 24],
  HU: ['Hungary', 27], IE: ['Ireland', 23], IT: ['Italy', 22], LV: ['Latvia', 21],
  LT: ['Lithuania', 21], LU: ['Luxembourg', 17], MT: ['Malta', 18], NL: ['Netherlands', 21],
  PL: ['Poland', 23], PT: ['Portugal', 23], RO: ['Romania', 21], SK: ['Slovakia', 23],
  SI: ['Slovenia', 22], ES: ['Spain', 21], SE: ['Sweden', 25],
};

const VIDA_TIMELINE = [
  { date: '14 Apr 2025', text: 'ViDA in force. Member states may mandate domestic e-invoicing for established taxpayers without an EU derogation, and may also waive the buyer’s acceptance for those e-invoices.' },
  { date: '1 Jan 2027', text: 'ViDA clarifications to the OSS and IOSS rules take effect; energy supplies to consumers come under the Union OSS until 30 June 2028.' },
  { date: '1 Jul 2028', text: 'Single VAT registration (wider OSS) and the platform deemed-supplier rule start; member states may delay the platform rule to 1 Jan 2030.' },
  { date: '1 Jul 2030', text: 'Structured e-invoice (EN 16931) becomes mandatory for intra-EU B2B supplies, issued no later than 10 days after the chargeable event, with digital reporting of the invoice data; recapitulative statements end.' },
  { date: '1 Jan 2035', text: 'Domestic real-time reporting systems that pre-date ViDA must be aligned with the EU standard.' },
];

const { isChecked, statusChecked, statusType, rateRecord, profileCheck } = require('./verified');

const profiles = {
  NL: require('./nl'), DE: require('./de'), ES: require('./es'), IT: require('./it'),
  ...require('./others'),
};

function getCountry(code) {
  if (!Object.hasOwn(EU, code)) return null;
  const [name, rate] = EU[code];
  const p = profiles[code];
  return {
    code, name, standardRate: rate, detailed: !!p, lastReviewed: null,
    vatIdExample: `${code === 'GR' ? 'EL' : code}123456789`, currency: 'EUR',
    ...(p || {}),
  };
}

function listCountries() {
  return Object.keys(EU)
    .map((code) => ({ code, name: EU[code][0], live: !LIVE || LIVE.includes(code) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// B2B e-invoicing status per member state, for the home page map: [{ code, name, status, headline }].
function b2bMap() {
  return listCountries().map(({ code, name }) => {
    const c = getCountry(code), b = (c && c.b2b) || {};
    return { code, name, status: b.status || 'unknown', headline: b.headline || '', verified: isChecked(code, 'b2b.status') };
  });
}

// Everything the country page shows, for one member state, as plain data (no sample-invoice or rule detail).
// The VAT number prefix differs from the country code only for Greece (EL).
// verified: the status and headline have a saved Growth record; detailsVerified: the same, per detail (src/verified.js).
// formatsVerified / channelVerified: the same for the formats and the channel (recorded since the country verification,
// e.g. CV-BE). Anything not verified is shown "Not yet checked" (COO audit 1).
const MODE = (code, key, m) => (m && typeof m === 'object'
  ? { status: m.status || 'unknown', headline: m.headline || '', details: Array.isArray(m.details) ? m.details.slice() : [], formats: Array.isArray(m.formats) ? m.formats.slice() : [], channel: m.channel || null,
    verified: isChecked(code, `${key}.status`), detailsVerified: (Array.isArray(m.details) ? m.details : []).map((d, i) => isChecked(code, `${key}.details[${i}]`)),
    formatsVerified: isChecked(code, `${key}.formats`), channelVerified: isChecked(code, `${key}.channel`) }
  : null);
function hubData(code) {
  const c = getCountry(code);
  if (!c) return null;
  return {
    code: c.code, name: c.name, standardRate: c.standardRate, vatPrefix: c.code === 'GR' ? 'EL' : c.code, currency: c.currency || 'EUR',
    simplified: typeof c.simplified === 'string' ? c.simplified : null, simplifiedVerified: isChecked(code, 'simplified'),
    // lastReviewed is the date the profile was drafted or last edited, not a check; statusChecked is the date of the Growth
    // note that checked the B2B status (null: not yet checked); statusType 'O' (page opened) or 'S' (search extract).
    // The standard rate was checked against the Commission's TEDB (rateCheck).
    lastReviewed: c.lastReviewed || null, statusChecked: statusChecked(c.code), statusType: statusType(c.code), rateVerified: true, rateCheck: rateRecord(),
    // datesChecked: the B2B status and every key date have a check; checkType 'O', 'S' or 'mixed'; checkDate the latest.
    ...profileCheck(c.code, (c.timeline || []).length),
    // 'not-addressed': the cleared official links do not address the B2B headline (growth-verification-3 section 4).
    officialSupport: c.officialSupport === 'not-addressed' ? 'not-addressed' : null,
    b2b: MODE(c.code, 'b2b', c.b2b), b2c: MODE(c.code, 'b2c', c.b2c), b2g: MODE(c.code, 'b2g', c.b2g),
    timeline: (c.timeline || []).map((t, i) => ({ date: String(t.date), text: String(t.text), verified: isChecked(c.code, `timeline[${i}]`) })),
    changes: (c.changes || []).map((x, i) => (x && x.date && x.summary ? { date: x.date, summary: x.summary, type: x.type || null, verified: isChecked(c.code, `changes[${i}]`) } : null)).filter(Boolean),
    sources: (c.sources || []).filter((s) => s && s.url).map((s) => ({ title: s.title || s.url, url: s.url, type: s.type || null })),
  };
}
const hubAll = () => listCountries().map((c) => hubData(c.code));

const isLive = (code) => Object.hasOwn(EU, code) && (!LIVE || LIVE.includes(code));

module.exports = { getCountry, listCountries, b2bMap, hubData, hubAll, isLive, isChecked, statusChecked, statusType, profileCheck, VIDA_TIMELINE };
