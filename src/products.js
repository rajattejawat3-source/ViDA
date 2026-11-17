// Product description lookup. Plain data plus one function: edit the tables, no code changes needed.
// Only cells that have been source-checked appear in CELLS. Every other state shows "not yet source-checked".
// IMPORTANT: content is a working draft for professional review, not legal advice.

const MAX_INPUT = 200;
const REDUCED = 'Reduced rate category (Annex III, Art. 98 VAT Directive)';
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
];

// Cleared cells: CELLS[category][state] = { rate, basis, note, source }.
const CELLS = {
  food: {
    NL: { rate: 9, basis: REDUCED },
    ES: { rate: null, basis: '', note: 'Spain taxes basic natural foods at 4%. Other foods are taxed at other rates, so the item decides.' },
  },
  restaurant: {
    NL: { rate: 9, basis: REDUCED, note: 'Drinks containing alcohol are taxed at 21%.' },
    DE: { rate: 7, basis: REDUCED, note: 'Drinks are taxed at 19%.' },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED, note: 'Item 121 of the Italian rate table.' },
  },
  books: {
    ES: { rate: 4, basis: REDUCED, note: 'The rate also applies to digital versions.' },
  },
  medicines: {
    ES: { rate: 4, basis: REDUCED },
  },
  air: {
    NL: { rate: 21, basis: STANDARD },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Special rules apply to international air passenger transport.' },
  },
  transport: {
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Rail and local transport up to 50 km are taxed at 7%. The rate for other passenger transport has not been source-checked.' },
  },
  accommodation: {
    NL: { rate: 21, basis: STANDARD, note: 'Applies since 1 January 2026.' },
    DE: { rate: 7, basis: REDUCED, note: 'Ancillary services such as parking or sauna are taxed at 19%.' },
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
      id: cat.id, name: cat.name, rate: cell.rate, basis: cell.basis || '', note: cell.note || null, source: src, checked: true,
      rateLabel: cell.rate == null ? 'see note' : `${cell.rate}%`,
    });
  }
  return { input, matches: found, message: found.length ? null : NO_MATCH };
}

module.exports = { classify, MAX_INPUT };
