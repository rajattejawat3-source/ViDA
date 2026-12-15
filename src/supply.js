// Goods or services, line by line: what each invoice line is, where it is taxed, whose VAT applies, who pays it and what
// the invoice must say. Pure data plus two functions; the engine applies the result to each line.
// IMPORTANT: content is a working draft for professional review, not legal advice. Every rule carries `verified`; until a
// Growth record clears it. All eleven rules were cleared on 8 December 2026 (docs/place-of-supply-verified.md, PS-1 to PS-11, type O) the app shows it as "not yet checked".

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
  // Chosen by the user only, never guessed: the app does not decide whether a supply is exempt.
  exemptgoods: { nature: 'goods', name: 'VAT-exempt goods (no VAT charged)' },
  exemptservices: { nature: 'services', name: 'VAT-exempt services (no VAT charged)' },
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
  const S = supplier.name, C = customerState.name;
  const r = (id, o) => ({ ruleId: id, note: null, mention: null, basis: RULES[id].basis, ...o, verified: RULES[id].verified });
  const domestic = { taxState: supplier, category: 'S', charge: true, payer: 'supplier' };
  // Wording below is as cleared by Growth (docs/place-of-supply-verified.md, PS-1 to PS-14).
  const placeB2B = `Not an exemption and not the general reverse charge. ${C} VAT applies. Until 30 June 2028, whether the supplier registers there or ${C} makes the customer pay the VAT depends on ${C}’s rules. From 1 July 2028 the customer must pay it if the supplier is neither established nor VAT-registered in ${C} and the customer is VAT-registered there. The invoice follows ${C}’s invoicing rules, or the supplier’s own state’s rules where the customer pays the VAT. It goes in the recapitulative statement only from 1 July 2028, and only where the customer pays the VAT.`;
  const placeB2C = `${C} VAT applies; the supplier declares it through a registration in ${C} or, where it applies, the Union OSS.`;
  // The user says the supply is exempt: no VAT is charged, wherever it is supplied. Whether it really is exempt depends on the
  // national VAT law and is not checked here.
  if (kind === 'exemptgoods' || kind === 'exemptservices') return { ruleId: 'user-exempt', basis: 'Chosen by you; the app does not check it against the national VAT law', verified: false, taxState: supplier, category: 'E', charge: false, payer: 'none', rule: 'Marked by you as a VAT-exempt supply: no VAT is charged', mention: null, note: 'You chose this treatment. The app does not check whether the supply is exempt under the national VAT law. State the legal basis of the exemption on the invoice.' };
  if (!crossBorder) return r('domestic', { ...domestic, rule: `Supplied in ${S}: ${S} VAT` });
  switch (kind) {
    case 'goods':
      return b2b
        ? r('goods-b2b', { taxState: null, category: 'K', charge: false, payer: 'customer', rule: `Intra-Community supply of goods: exempt in ${S}; the customer accounts for the acquisition in ${C}`, mention: 'Exempt intra-Community supply of goods (Art. 138(1) Directive 2006/112/EC)',
          note: 'The exemption applies only if the customer is a taxable person (or a non-taxable legal person acting as such) identified for VAT in a member state other than the one where transport begins, has given that VAT number to the supplier, and the goods are dispatched or transported to another member state. The supply must be correctly reported in the recapitulative statement; otherwise the exemption is lost unless the supplier can duly justify the shortcoming.' })
        : r('goods-b2c', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Distance sale of goods: taxed in ${C}, where the transport ends`,
          note: `If the supplier is established only in ${S} and its total distance sales of goods and telecommunications, broadcasting and electronic services to consumers in other member states stayed within EUR 10,000 (excluding VAT) both last year and so far this year, the sale is taxed in ${S} instead, unless the supplier has opted for taxation in ${C}. Once the threshold is passed, ${C} VAT applies from then on, declared through the Union OSS or a registration in ${C}. From 1 January 2027 only goods dispatched from ${S} count, and a supplier registered in the Union OSS is treated as having opted.` });
    case 'services':
      return b2b
        ? r('services-b2b', { taxState: null, category: 'AE', charge: false, payer: 'customer', rule: `General rule for business customers: taxed in ${C}, where the customer is established; the customer accounts for the VAT`, mention: 'Reverse charge',
          note: `Not an exemption: the service is taxed in the customer’s state, and the customer pays that VAT. The supply goes in the recapitulative statement, unless the service is exempt in ${C}. The invoice follows ${S}’s invoicing rules.` })
        : r('services-b2c', { ...domestic, rule: `General rule for consumers: taxed in ${S}, where the supplier is established` });
    case 'electronic':
      return b2b
        ? r('services-b2b', { taxState: null, category: 'AE', charge: false, payer: 'customer', rule: `General rule for business customers: taxed in ${C}; the customer accounts for the VAT`, mention: 'Reverse charge',
          note: `Not an exemption: the customer pays the VAT of its own state. The supply goes in the recapitulative statement, unless the service is exempt in ${C}. The invoice follows ${S}’s invoicing rules.` })
        : r('electronic-b2c', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Electronic, telecommunications or broadcasting service to a consumer: taxed in ${C}, where the customer is established, has a permanent address or usually resides`,
          note: `If the supplier is established only in ${S} and its total of these services and distance sales of goods to consumers in other member states stayed within EUR 10,000 (excluding VAT) both last year and so far this year, ${S} VAT applies instead, unless the supplier has opted for taxation in ${C}. Once the threshold is passed, ${C} VAT applies from then on, declared through the Union OSS or a registration in ${C}. From 1 January 2027 a supplier registered in the Union OSS is treated as having opted.` });
    case 'passenger':
      return r('passenger', { ...domestic, rule: 'Passenger transport: taxed where the transport takes place, in proportion to the distance covered in each state',
        note: `The sample charges ${S} VAT as if the whole journey took place there. Where the journey crosses borders, each member state taxes the part of the price for the distance covered in its territory.` });
    case 'property':
      return r('property', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `${KINDS.property.name}: taxed where the property is located (taken to be ${C})`, note: b2b ? placeB2B : placeB2C });
    case 'event':
      return b2b
        ? r('event', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Admission to an event for a business customer: taxed where the event actually takes place (taken to be ${C})`,
          note: `Covers admission (and services ancillary to admission) with physical attendance only; virtual attendance and other event services to a business customer follow the general rule (reverse charge). ${placeB2B}` })
        : r('event', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `${KINDS.event.name}: taxed where the event takes place (taken to be ${C})`,
          note: `${placeB2C} If the activity is streamed or otherwise offered virtually, it is taxed where the consumer is established, has a permanent address or usually resides.` });
    case 'restaurant':
      return r('restaurant', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `${KINDS.restaurant.name}: taxed where the service is physically carried out (taken to be ${C})`,
        note: `${b2b ? placeB2B : placeB2C} On board ships, aircraft or trains during intra-Community passenger transport, Art. 57 applies instead.` });
    case 'hire':
      return r('hire', { taxState: customerState, category: 'S', charge: true, payer: 'supplier', rule: `Short-term hire of a means of transport (up to 30 days; vessels 90 days): taxed where the means of transport is actually put at the customer’s disposal (taken to be ${C})`,
        note: b2b ? `${placeB2B} Long-term hire follows other rules.` : `${placeB2C} Long-term hire to a consumer is taxed where the customer is established, has a permanent address or usually resides (pleasure boats: special rule).` });
    default:
      return treat('goods', ctx);
  }
}

// One entry per rule: the articles it rests on and its verification. verified stays false until Growth clears the rule
// against the official text (record ids PS-…).
const V = (check) => ({ verified: true, check, type: 'O', checked: '2026-12-08' });
const RULES = {
  domestic: { basis: 'Art. 2(1)(a) and (c), 31 and 32 (goods), 44 and 45 (services) VAT Directive (supply within one member state)', ...V('PS-1') },
  'goods-b2b': { basis: 'Art. 40, 138(1) and (1a), 226(11) and 262(1)(a) VAT Directive', ...V('PS-2') },
  'goods-b2c': { basis: 'Art. 33(a) and 59c VAT Directive', ...V('PS-3') },
  'services-b2b': { basis: 'Art. 44, 196, 226(11a) and 262 VAT Directive', ...V('PS-4') },
  'services-b2c': { basis: 'Art. 45 VAT Directive', ...V('PS-5') },
  'electronic-b2c': { basis: 'Art. 58 and 59c VAT Directive', ...V('PS-6') },
  passenger: { basis: 'Art. 48 VAT Directive', ...V('PS-7') },
  property: { basis: 'Art. 47 VAT Directive (with Art. 194, 219a and 262)', ...V('PS-8') },
  event: { basis: 'Art. 53 (business customers) and 54 (consumers) VAT Directive', ...V('PS-9') },
  restaurant: { basis: 'Art. 55 VAT Directive', ...V('PS-10') },
  hire: { basis: 'Art. 56 VAT Directive', ...V('PS-11') },
};

module.exports = { KINDS, kindOf, treat, RULES, SECTOR_KIND };
