// Country rule content. Every profile is plain data: edit here, no code changes needed.
// status: 'mandatory' | 'phased' | 'planned' | 'voluntary'
// IMPORTANT: content is a working draft for professional review, not legal advice.

const LAST_REVIEWED = '2026-11-16';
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
  { date: '14 Apr 2025', text: 'ViDA in force. Member states may mandate domestic e-invoicing for established taxpayers without an EU derogation, and the buyer’s acceptance is no longer needed where a mandate applies.' },
  { date: '1 Jul 2030', text: 'Structured e-invoice (EN 16931) becomes mandatory for intra-EU B2B supplies, issued within 10 days of the chargeable event, with digital reporting (DRR) of the invoice data.' },
  { date: '1 Jan 2035', text: 'Domestic real-time reporting systems that pre-date ViDA must be aligned with the EU standard.' },
];

const profiles = {
  NL: require('./nl'), DE: require('./de'), ES: require('./es'), IT: require('./it'),
  ...require('./others'),
};

function getCountry(code) {
  if (!EU[code]) return null;
  const [name, rate] = EU[code];
  const p = profiles[code];
  return {
    code, name, standardRate: rate, detailed: !!p, lastReviewed: p ? LAST_REVIEWED : null,
    vatIdExample: `${code === 'GR' ? 'EL' : code}123456789`, currency: 'EUR',
    ...(p || {}),
  };
}

function listCountries() {
  return Object.keys(EU)
    .map((code) => ({ code, name: EU[code][0], live: !LIVE || LIVE.includes(code) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const isLive = (code) => !!EU[code] && (!LIVE || LIVE.includes(code));

module.exports = { getCountry, listCountries, isLive, VIDA_TIMELINE };
