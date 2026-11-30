// Product description lookup. Plain data plus one function: edit the tables, no code changes needed.
// CELLS holds the rates for NL, DE, ES and IT. All 29 were cleared in growth-verification-4 batch 6 (30 November 2026, type O:
// TEDB and national law, which prevails). noteChecked: false marks a note that was not confirmed; it shows "not yet
// checked". Every other state shows "not yet source-checked".
// IMPORTANT: content is a working draft for professional review, not legal advice.

const MAX_INPUT = 200;
const REDUCED = 'Reduced rate category (Annex III, Art. 98 VAT Directive)';
const SUPER_REDUCED = 'National super-reduced rate';
const STANDARD = 'No reduced rate applies; standard rate';

// Official source links. A link is added here only after the URL has been checked and returns HTTP 200.
const SOURCES = {};

// Single words match on word boundaries; phrases (with a space) match as substrings.
const CATEGORIES = [
  { id: 'food', name: 'Food and non-alcoholic drinks', keywords: ['food', 'bread', 'milk', 'vegetables', 'fruit', 'groceries', 'non-alcoholic drink', 'juice'] },
  { id: 'restaurant', name: 'Restaurant meals', keywords: ['restaurant', 'meal', 'lunch', 'dinner', 'breakfast'] },
  { id: 'books', name: 'Books and newspapers', keywords: ['book', 'books', 'ebook', 'e-book', 'newspaper'] },
  { id: 'medicines', name: 'Medicines for human use', keywords: ['medicine', 'medicines', 'medication'] },
  { id: 'air', name: 'Air passenger transport', keywords: ['flight', 'flights', 'airline', 'air ticket', 'plane ticket'] },
  { id: 'transport', name: 'Other passenger transport (bus, train, taxi, ferry)', keywords: ['bus ticket', 'train ticket', 'rail ticket', 'taxi', 'ferry', 'bus', 'train'] },
  { id: 'accommodation', name: 'Accommodation', keywords: ['hotel', 'accommodation', 'lodging', 'hostel', 'guest house', 'bed and breakfast'] },
  { id: 'culture', name: 'Cultural admission', keywords: ['concert', 'theatre', 'theater', 'museum'] },
];

// Cleared cells: CELLS[category][state] = { rate, basis, note, noteChecked, source }.
const CELLS = {
  food: {
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'The item decides: goods listed in Annex 2 of the VAT Act are taxed at 7%, others at 19%.' },
    IT: { rate: null, basis: '', note: 'Basic items such as fresh milk, vegetables and fruit are taxed at 4%. Meat, eggs, fish and honey are taxed at 10%. The item decides.' },
    ES: { rate: null, basis: '', note: 'Spain taxes basic natural foods at 4%. Other foods are taxed at other rates, so the item decides.' },
  },
  restaurant: {
    NL: { rate: 9, basis: REDUCED, note: 'Drinks containing alcohol are taxed at 21%.', noteChecked: false },
    DE: { rate: 7, basis: REDUCED, note: 'Drinks are taxed at 19%.' },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED, note: 'Item 121 of the Italian rate table.', noteChecked: false },
  },
  books: {
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: 7, basis: REDUCED },
    IT: { rate: 4, basis: SUPER_REDUCED },
    ES: { rate: 4, basis: SUPER_REDUCED, note: 'The rate also applies to digital versions.' },
  },
  medicines: {
    NL: { rate: 9, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    ES: { rate: 4, basis: SUPER_REDUCED },
  },
  air: {
    NL: { rate: 21, basis: STANDARD },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Special rules apply to international air passenger transport (§ 26(3) UStG: the tax may be reduced or waived where no invoice shows VAT separately).' },
  },
  transport: {
    NL: { rate: 9, basis: REDUCED, note: 'Hiring a bus with a driver is taxed at 21%.', noteChecked: false },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Rail passenger transport is taxed at 7%. Other local transport is taxed at 7% within a municipality or up to 50 km. For other cases the rate has not been source-checked.' },
  },
  accommodation: {
    ES: { rate: 10, basis: REDUCED },
    NL: { rate: 21, basis: STANDARD, note: 'Applies since 1 January 2026.', noteChecked: false },
    DE: { rate: 7, basis: REDUCED, note: '7% for short-term accommodation (§ 12(2) no. 11 UStG). Services not directly part of the letting, even if included in the price, are taxed at 19%.' },
  },
  culture: {
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: 7, basis: REDUCED },
    ES: { rate: 10, basis: REDUCED },
  },
};

const NO_MATCH = 'No category in the current table matched this description. Check the VAT treatment of the item manually.';

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const matches = (text, kw) => (kw.includes(' ') ? text.includes(kw) : new RegExp(`(^|[^a-z0-9])${escapeRe(kw)}($|[^a-z0-9])`).test(text));

function classify(description, stateCode, countryName) {
  const input = String(description == null ? '' : description).trim().slice(0, MAX_INPUT).trim();
  const text = input.toLowerCase();
  const country = countryName || stateCode;
  const found = [];
  for (const cat of CATEGORIES) {
    if (!cat.keywords.some((kw) => matches(text, kw))) continue;
    const cell = Object.hasOwn(CELLS[cat.id], stateCode) ? CELLS[cat.id][stateCode] : null;
    if (!cell) {
      found.push({ id: cat.id, name: cat.name, rate: null, basis: '', note: null, source: null, checked: false, rateLabel: `not yet source-checked for ${country}` });
      continue;
    }
    const src = SOURCES[`${cat.id}:${stateCode}`] || SOURCES[stateCode] || null;
    found.push({
      id: cat.id, name: cat.name, rate: cell.rate, basis: cell.basis || '', note: cell.note || null, source: src, checked: true, noteChecked: cell.noteChecked !== false,
      check: { type: 'O', checked: '2026-11-30', ref: 'GV4-6' },
      rateLabel: cell.rate == null ? 'see note' : `${cell.rate}%`,
    });
  }
  return { input, matches: found, message: found.length ? null : NO_MATCH };
}

module.exports = { classify, MAX_INPUT };
