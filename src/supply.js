// Goods or services, line by line: what each invoice line is, where it is taxed, whose VAT applies, who pays it and what
// the invoice must say. Pure data plus two functions; the engine applies the result to each line.
// IMPORTANT: content is a working draft for professional review, not legal advice. Every rule carries `verified`; until a
// Growth record clears it (docs/place-of-supply-verified.md) the app shows it as "not yet checked".

// The kinds of supply a line can be. `nature` is goods or services; the rest select the place-of-supply rule.
const KINDS = {
  goods: { nature: 'goods', name: 'Goods' },
  services: { nature: 'services', name: 'Services (general rule)' },
  property: { nature: 'services', name: 'Services connected with immovable property' },
  passenger: { nature: 'services', name: 'Passenger transport' },
  event: { nature: 'services', name: 'Admission to events, cultural and similar activities' },
  restaurant: { nature: 'services', name: 'Restaurant and catering services' },
  hire: { nature: 'services', name: 'Short-term hire of a means of transport' },
  electronic: { nature: 'services', name: 'Telecommunications, broadcasting and electronic services' },
};

// Words that mark a line as a service of a given kind. Checked in this order; the first kind with a match wins.
// Product categories from src/products.js map to a kind first (CATEGORY_KIND), then these keywords, then the sector.
const KEYWORDS = [
  ['electronic', ['software licence', 'software license', 'saas', 'subscription', 'streaming', 'download', 'e-book download', 'cloud', 'hosting', 'web hosting', 'online course', 'telecom', 'telecommunications', 'broadband', 'mobile plan', 'broadcasting']],
  ['hire', ['car hire', 'car rental', 'vehicle hire', 'vehicle rental', 'van hire', 'van rental', 'boat hire', 'bike hire', 'bicycle hire']],
  ['property', ['construction', 'building works', 'renovation', 'installation works', 'architect', 'architectural', 'surveying', 'property management', 'real estate', 'estate agent', 'site supervision', 'demolition', 'roofing', 'plumbing works', 'room hire', 'venue hire', 'hotel', 'accommodation']],
  ['passenger', ['passenger transport', 'air ticket', 'flight', 'train ticket', 'bus ticket', 'taxi', 'ferry']],
  ['event', ['admission', 'entrance ticket', 'concert ticket', 'conference ticket', 'congress fee', 'trade fair', 'exhibition ticket', 'seminar ticket', 'festival']],
  ['restaurant', ['restaurant', 'catering', 'meal', 'lunch', 'dinner', 'breakfast']],
  ['services', ['consulting', 'consultancy', 'consultant', 'advice', 'advisory', 'tax advice', 'tax compliance', 'vat compliance', 'vat return', 'audit', 'assurance', 'accounting', 'bookkeeping', 'payroll', 'legal', 'legal services', 'translation', 'training', 'coaching', 'design', 'marketing', 'advertising', 'recruitment', 'software development', 'development', 'programming', 'it support', 'support', 'maintenance', 'repair', 'cleaning', 'freight', 'haulage', 'transport of goods', 'courier', 'commission', 'brokerage', 'licence fee', 'license fee', 'royalty', 'royalties', 'hours', 'fee', 'fees', 'service', 'services', 'travel expenses', 'research', 'engineering', 'testing', 'inspection', 'storage', 'warehousing']],
];
const CATEGORY_KIND = { food: 'goods', books: 'goods', medicines: 'goods', restaurant: 'restaurant', air: 'passenger', transport: 'passenger', accommodation: 'property', culture: 'event' };
// A sector's sample lines, and lines nothing else classifies, take the sector's kind.
const SECTOR_KIND = { retail: 'goods', wholesale: 'goods', manufacturing: 'goods', ecommerce: 'goods', services: 'services', construction: 'property', hospitality: 'property', airlines: 'passenger' };

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const has = (text, kw) => new RegExp(`(^|[^a-z0-9])${escapeRe(kw)}(s|es)?($|[^a-z0-9])`).test(text);

// text: the line description; categoryId: the one product category it matched (or null); chosen: a kind picked by the
// user in the editor ('auto' or empty = decide here). Returns { kind, nature, name, how: 'chosen' | 'category' | 'keyword' | 'sector', word }.
function kindOf(text, sector, categoryId, chosen) {
  const out = (kind, how, word) => ({ kind, nature: KINDS[kind].nature, name: KINDS[kind].name, how, word: word || null });
  if (chosen && Object.hasOwn(KINDS, chosen)) return out(chosen, 'chosen');
  if (categoryId && Object.hasOwn(CATEGORY_KIND, categoryId)) return out(CATEGORY_KIND[categoryId], 'category');
  const t = String(text || '').toLowerCase();
  for (const [kind, words] of KEYWORDS) {
    const w = words.find((k) => has(t, k));
    if (w) return out(kind, 'keyword', w);
  }
  return out(Object.hasOwn(SECTOR_KIND, sector) ? SECTOR_KIND[sector] : 'goods', 'sector');
}

// The treatment of one line. ctx: { customer: 'b2b'|'b2c'|'b2g', crossBorder, supplier: country, customerState: country }.
// Returns {
//   taxState: the country whose VAT applies (null = none charged on this invoice),
//   category: EN 16931 VAT category code (S standard or reduced rate, K intra-Community supply, AE reverse charge),
//   charge: true when the supplier charges VAT on the invoice, payer: 'supplier' | 'customer',
//   mention: invoice wording required for the line (or null), rule: short place-of-supply rule, basis: article(s),
//   note: a caveat for the line (or null), ruleId: key in RULES (for the verification record) }.
// For services tied to a place (property, events, restaurant, short-term hire) the place is taken to be the customer's
// member state chosen in the form; the note says so.
function treat(kind, ctx) {
  const { customer, crossBorder, supplier, customerState } = ctx;
  const b2b = customer !== 'b2c';
  const r = (id, o) => ({ ruleId: id, note: null, mention: null, ...o, verified: RULES[id].verified });
  const domestic = { taxState: supplier, category: 'S', charge: true, payer: 'supplier' };
  if (!crossBorder) return r('domestic', { ...domestic, rule: `Supplied in ${supplier.name}: ${supplier.name} VAT`, basis: RULES.domestic.basis });
  switch (kind) {
    case 'goods':
      return b2b
        ? r('goods-b2b', { taxState: null, category: 'K', charge: false, payer: 'customer', rule: `Intra-Community supply of goods: exempt in ${supplier.name}; the customer accounts for the acquisition in ${customerState.name}`, basis: RULES['goods-b2b'].basis, mention: 'Exempt intra-Community supply of goods (Art. 138 VAT Directive)', note: 'The exemption needs the customer’s valid VAT number from another member state and the goods to leave the supplier’s state; the supply goes in the recapitulative statement.' })
        : r('goods-b2c', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Distance sale of goods: taxed in ${customerState.name}, where the transport ends`, basis: RULES['goods-b2c'].basis, note: `Below EUR 10,000 a year of EU cross-border sales to consumers, ${supplier.name} VAT may be charged instead. Above it, ${customerState.name} VAT, declared through the Union OSS or a local registration.` });
    case 'services':
      return b2b
        ? r('services-b2b', { taxState: null, category: 'AE', charge: false, payer: 'customer', rule: `General rule for business customers: taxed in ${customerState.name}, where the customer is established; the customer accounts for the VAT`, basis: RULES['services-b2b'].basis, mention: 'Reverse charge', note: 'Not an exemption: the service is taxed in the customer’s state, and the customer pays that VAT. The supply goes in the recapitulative statement.' })
        : r('services-b2c', { ...domestic, rule: `General rule for consumers: taxed in ${supplier.name}, where the supplier is established`, basis: RULES['services-b2c'].basis });
    case 'electronic':
      return b2b
        ? r('services-b2b', { taxState: null, category: 'AE', charge: false, payer: 'customer', rule: `General rule for business customers: taxed in ${customerState.name}; the customer accounts for the VAT`, basis: RULES['services-b2b'].basis, mention: 'Reverse charge', note: 'Not an exemption: the customer pays the VAT of its own state. The supply goes in the recapitulative statement.' })
        : r('electronic-b2c', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Electronic, telecommunications or broadcasting service to a consumer: taxed in ${customerState.name}, where the customer lives`, basis: RULES['electronic-b2c'].basis, note: `Below EUR 10,000 a year of these services and distance sales of goods to other member states, ${supplier.name} VAT may be charged instead. Above it, ${customerState.name} VAT through the Union OSS.` });
    case 'passenger':
      return r('passenger', { ...domestic, rule: 'Passenger transport: taxed where the transport takes place, in proportion to the distance covered in each state', basis: RULES.passenger.basis, note: `The sample charges ${supplier.name} VAT as if the whole journey were there; split the price by distance where it crosses borders.` });
    case 'property':
    case 'event':
    case 'restaurant':
    case 'hire': {
      const what = { property: 'where the property is located', event: 'where the event takes place', restaurant: 'where the service is physically carried out', hire: 'where the means of transport is put at the customer’s disposal' }[kind];
      return r(kind, { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `${KINDS[kind].name}: taxed ${what} (taken to be ${customerState.name})`, basis: RULES[kind].basis,
        note: b2b ? `Not an exemption and not the general reverse charge. ${customerState.name} VAT applies; whether the supplier registers there or ${customerState.name} makes the customer pay it depends on ${customerState.name}’s rules, and the invoice then follows ${customerState.name}’s invoicing rules unless the customer pays the VAT. It does not go in the recapitulative statement.${kind === 'hire' ? ' Long-term hire follows other rules.' : ''}`
          : `${customerState.name} VAT applies; the supplier declares it through the Union OSS or a registration in ${customerState.name}.${kind === 'hire' ? ' Long-term hire to a consumer is taxed where the customer lives.' : ''}` });
    }
    default:
      return treat('goods', ctx);
  }
}

// One entry per rule: the articles it rests on and its verification. verified stays false until Growth clears the rule
// against the official text (record ids PS-…).
const RULES = {
  domestic: { basis: 'Art. 2, 31 and 45 VAT Directive (supply within one member state)', verified: false, check: null },
  'goods-b2b': { basis: 'Art. 138, 226 and 262 VAT Directive', verified: false, check: null },
  'goods-b2c': { basis: 'Art. 33 and 59c VAT Directive', verified: false, check: null },
  'services-b2b': { basis: 'Art. 44, 196, 226(11a) and 262 VAT Directive', verified: false, check: null },
  'services-b2c': { basis: 'Art. 45 VAT Directive', verified: false, check: null },
  'electronic-b2c': { basis: 'Art. 58 and 59c VAT Directive', verified: false, check: null },
  passenger: { basis: 'Art. 48 VAT Directive', verified: false, check: null },
  property: { basis: 'Art. 47 VAT Directive', verified: false, check: null },
  event: { basis: 'Art. 53 (business customers) and 54 (consumers) VAT Directive', verified: false, check: null },
  restaurant: { basis: 'Art. 55 VAT Directive', verified: false, check: null },
  hire: { basis: 'Art. 56 VAT Directive', verified: false, check: null },
};

module.exports = { KINDS, kindOf, treat, RULES, SECTOR_KIND };
