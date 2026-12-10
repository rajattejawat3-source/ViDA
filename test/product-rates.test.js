// Product-rate cells from docs/product-rates-batchA-verified.md (PR-A) and docs/product-rates-batchB-verified.md (PR-B).
// The cleared cells are read from the verified files themselves, so a cell in src/products.js that drifts from them fails.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const P = require('../src/products');
const { assess } = require('../src/engine');

const { classify, REDUCED, SUPER_REDUCED, STANDARD, ZERO, EXEMPT } = P;
const DAY = '2026-12-08';
const read = (f) => fs.readFileSync(path.join(__dirname, '..', 'docs', f), 'utf8');
const A = read('product-rates-batchA-verified.md');
const B = read('product-rates-batchB-verified.md');

// one description per category that matches that category only
const WORD = { food: 'bread', restaurant: 'restaurant meal', books: 'books', medicines: 'medicine', air: 'flight', transport: 'train ticket', accommodation: 'hotel stay', culture: 'concert' };
const one = (cat, st, day = DAY) => {
  const ms = classify(WORD[cat], st, st, day).matches;
  assert.strictEqual(ms.length, 1, `${cat} ${st}`);
  assert.strictEqual(ms[0].id, cat);
  return ms[0];
};

// Section 1 of each verified file, evaluated with the basis constants of src/products.js.
const evalCell = (src) => new Function('REDUCED', 'SUPER_REDUCED', 'STANDARD', `return (${src});`)(REDUCED, SUPER_REDUCED, STANDARD);
function clearedA() {
  const sec = A.slice(A.indexOf('## 1. Paste-ready'), A.indexOf('## 2. Verdict'));
  return sec.split('\n').map((l) => l.match(/^\/\* (\w+) \*\/\s+([A-Z]{2}): (\{.*\}),$/)).filter(Boolean)
    .map(([, cat, st, obj]) => ({ cat, st, cell: evalCell(obj) }));
}
function clearedB() {
  const sec = B.slice(B.indexOf('## 1. Paste-ready'), B.indexOf('### Record list'));
  const out = [];
  for (const blk of sec.split('```js').slice(1).map((s) => s.split('```')[0])) {
    for (const [cat, states] of Object.entries(evalCell(`{${blk}}`))) for (const [st, cell] of Object.entries(states)) out.push({ cat, st, cell });
  }
  return out;
}
const CLEARED = { A: clearedA(), B: clearedB() };

const REJECTED = [
  // PR-A section 3 (24)
  ...['restaurant', 'medicines', 'air', 'transport', 'culture'].map((c) => [c, 'BG']),
  ['air', 'CY'], // the other seven CY cells were cleared later in CV-CY rows 23 to 30 (TEDB)
  ...Object.keys(WORD).map((c) => [c, 'GR']),
  ['air', 'HU'], // books CZ and air CZ: cleared later in CV-CZ rows 29 and 30
  // PR-B section 2 (17)
  ['food', 'LT'], ['restaurant', 'LT'], ['air', 'LU'], ['restaurant', 'LV'],
  // PT: six cells cleared later in CV-PT rows 40 to 46 (type S); food and air are still not checked.
  ['food', 'PT'], ['air', 'PT'],
  ['air', 'RO'], ['transport', 'RO'], ['air', 'SK'], ['transport', 'SK'],
];

test('PR-A and PR-B: the verified files hold 56 and 63 cleared cells', () => {
  assert.strictEqual(CLEARED.A.length, 56);
  assert.strictEqual(CLEARED.B.length, 63);
  assert.strictEqual(REJECTED.length, 24 + 17 - 6 - 1 - 2 - 7); // CY: seven cells cleared in CV-CY; six PT cells cleared later in CV-PT; MT restaurant by owner decision; CZ books and air in CV-CZ
  assert.strictEqual(ZERO, 'Zero rate (0% with the right to deduct)');
  assert.strictEqual(EXEMPT, 'Exempt (no VAT, no right to deduct)');
});

test('every cleared cell is present with the exact rate, basis and note, its record and its source', () => {
  for (const [k, cells] of Object.entries(CLEARED)) {
    cells.forEach(({ cat, st, cell }) => {
      const m = one(cat, st);
      const id = `PR-${k} ${cat} ${st}`;
      // CV-IE row 26 corrected the IE books note (brochures and catalogues are 13.5%, not 9%) and re-checked it.
      if (k === 'B' && cat === 'books' && st === 'IE') {
        assert.ok(m.checked && m.note.includes('catalogues and directories are taxed at 13.5%') && m.check.ref === 'CV-IE row 26 (as edited)', id);
        return;
      }
      // CV-FI row 32 reworded the FI air note (passenger transport to or from abroad is not taxed, § 71) and re-checked it.
      if (k === 'A' && cat === 'air' && st === 'FI') {
        assert.ok(m.checked && m.note.includes('directly to or from abroad is not taxed (§ 71)') && m.check.ref === 'CV-FI row 32', id);
        return;
      }
      // CV-LV row 27 added the time-limited 12% rate for bread, milk, poultry meat and eggs (transitional provision 48).
      if (k === 'B' && cat === 'food' && st === 'LV') {
        assert.ok(m.checked && m.note.includes('from 1 July 2026 to 30 June 2027') && m.check.ref.startsWith('CV-LV row 27'), id);
        return;
      }
      assert.strictEqual(m.checked, true, id);
      assert.strictEqual(m.rate, cell.rate, id);
      assert.strictEqual(m.basis, cell.basis, id);
      assert.strictEqual(m.note, cell.note === undefined ? null : cell.note, id);
      assert.strictEqual(m.rateLabel, cell.rate == null ? 'see note' : `${cell.rate}%`, id);
      assert.match(m.check.ref, new RegExp(`^PR-${k} row \\d+$`), id);
      assert.deepStrictEqual([m.check.type, m.check.checked], ['O', '2026-12-08'], id);
      assert.ok(m.source && m.source.url === m.check.url && m.source.title, `${id} has a source link`);
    });
  }
  // the records follow the record lists of the verified files, in order
  for (const k of ['A', 'B']) {
    const recs = P.RECORDS.filter((r) => r.ref.startsWith(`PR-${k} `));
    // PR-B rows 3 (books IE) and 22 (food LV) were replaced by their CV-IE row 26 and CV-LV row 27 records; PR-A row 38 (air FI) by CV-FI row 32.
    const rows = CLEARED[k].map((c, i) => i + 1).filter((i) => !(k === 'B' && (i === 3 || i === 22)) && !(k === 'A' && i === 38));
    assert.deepStrictEqual(recs.map((r) => r.ref), rows.map((i) => `PR-${k} row ${i}`));
  }
  assert.strictEqual(one('food', 'AT').check.ref, 'PR-A row 1');
  assert.strictEqual(one('culture', 'SK').check.ref, 'PR-B row 63');
  assert.strictEqual(one('books', 'DK').check.url, 'https://www.retsinformation.dk/eli/lta/2026/1001');
  assert.strictEqual(one('air', 'DK').check.url, 'https://www.retsinformation.dk/eli/lta/2024/1693');
  assert.strictEqual(one('books', 'FR').source.url, 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search');
});

test('zero-rated and exempt-with-credit cells show 0%; the earlier cells keep their GV4-6 record', () => {
  const dkAir = one('air', 'DK');
  assert.deepStrictEqual([dkAir.rate, dkAir.basis, dkAir.rateLabel], [0, ZERO, '0%']);
  assert.strictEqual(one('medicines', 'MT').rate, 0);
  const inv = assess({ state: 'DK', sector: 'retail', placeOfSupply: 'DK', customer: 'b2c', description: 'flight', today: DAY }).invoice;
  assert.deepStrictEqual([inv.lines[0].rate, inv.lines[0].rateSource], [0, 'product']);
  // exempt cells keep rate null with their note: the standard rate is shown, with the reason
  const dkBus = assess({ state: 'DK', sector: 'retail', placeOfSupply: 'DK', customer: 'b2c', description: 'train ticket', today: DAY }).invoice.lines[0];
  assert.deepStrictEqual([dkBus.rate, dkBus.rateSource], [25, 'item-decides']);
  assert.ok(one('transport', 'DK').note.includes('exempt (no VAT, no right to deduct)'));
  for (const st of ['NL', 'DE', 'IT', 'ES', 'BE', 'HR', 'PL']) {
    const m = classify('books', st).matches[0];
    assert.deepStrictEqual(m.check, { type: 'O', checked: '2026-11-30', ref: 'GV4-6' }, st);
  }
});

test('no rejected cell is present: the app says the reduced rate is not yet checked', () => {
  for (const [cat, st] of REJECTED) {
    assert.ok(!Object.hasOwn(P.CELLS[cat], st), `${cat} ${st} has no entry`);
    assert.ok(!P.RECORDS.some((r) => r.cat === cat && r.state === st), `${cat} ${st} has no record`);
    const m = one(cat, st);
    assert.deepStrictEqual([m.checked, m.rate, m.source], [false, null, null], `${cat} ${st}`);
    assert.match(m.rateLabel, /^not yet source-checked for /);
  }
  assert.ok(Object.values(P.CELLS).every((c) => !Object.hasOwn(c, 'GR')), 'GR');
  assert.ok(!Object.hasOwn(P.CELLS.air, 'CY'), 'CY air'); // the other seven CY cells: CV-CY rows 23 to 30
  for (const st of ['LT', 'LV']) assert.ok(!Object.hasOwn(P.CELLS.restaurant, st), `restaurant ${st}`);
  const pt = assess({ state: 'GR', sector: 'retail', placeOfSupply: 'GR', customer: 'b2c', description: 'books', today: DAY }).invoice.lines[0];
  assert.deepStrictEqual([pt.rate, pt.rateSource], [24, 'unchecked']);
  assert.match(pt.rateNote, /not yet checked/);
  // every cell in the table is either an earlier cell or a PR-A / PR-B cell; nothing else was added
  // MT restaurant: cleared later by owner decision (closed list, CV-MT row 23), not by PR-B.
  const prStates = new Set([...CLEARED.A, ...CLEARED.B].map((c) => c.st));
  let n = 0;
  for (const [cat, states] of Object.entries(P.CELLS)) for (const st of Object.keys(states)) {
    if (prStates.has(st) && !(cat === 'restaurant' && st === 'MT') && !(st === 'CZ' && ['books', 'air'].includes(cat))) { n++; assert.ok([...CLEARED.A, ...CLEARED.B].some((c) => c.cat === cat && c.st === st), `${cat} ${st}`); }
  }
  assert.strictEqual(n, 56 + 63);
});

test('Sweden food: 6% until 31 December 2027, 12% from 1 January 2028', () => {
  const before = one('food', 'SE', '2027-12-31');
  assert.deepStrictEqual([before.rate, before.basis, before.rateLabel], [6, REDUCED, '6%']);
  assert.strictEqual(one('food', 'SE', DAY).rate, 6);
  const after = one('food', 'SE', '2028-01-01');
  assert.deepStrictEqual([after.rate, after.basis, after.rateLabel], [12, REDUCED, '12%']);
  assert.strictEqual(after.check.ref, before.check.ref);
  const line = (today) => assess({ state: 'SE', sector: 'retail', placeOfSupply: 'SE', customer: 'b2c', description: 'apples', today }).invoice.lines[0].rate;
  assert.deepStrictEqual([line('2027-12-31'), line('2028-01-01')], [6, 12]);
  // other SE cells are not dated
  assert.strictEqual(one('books', 'SE', '2028-01-01').rate, 6);
});

test('Denmark books: item decides until 30 June 2027, zero-rated from 1 July 2027', () => {
  const before = one('books', 'DK', '2027-06-30');
  assert.deepStrictEqual([before.rate, before.basis, before.rateLabel], [null, '', 'see note']);
  assert.strictEqual(one('books', 'DK', DAY).rate, null);
  const after = one('books', 'DK', '2027-07-01');
  assert.deepStrictEqual([after.rate, after.basis, after.rateLabel], [0, ZERO, '0%']);
  const line = (today) => assess({ state: 'DK', sector: 'retail', placeOfSupply: 'DK', customer: 'b2c', description: 'books', today }).invoice.lines[0];
  assert.deepStrictEqual([line('2027-06-30').rate, line('2027-06-30').rateSource], [25, 'item-decides']);
  assert.deepStrictEqual([line('2027-07-01').rate, line('2027-07-01').rateSource], [0, 'product']);
});

test('classify without a date uses today; a bad date falls back to today', () => {
  const now = new Date().toISOString().slice(0, 10);
  const expected = now >= '2028-01-01' ? 12 : 6;
  assert.strictEqual(classify('food', 'SE').matches[0].rate, expected);
  assert.strictEqual(classify('food', 'SE', 'Sweden', 'not a date').matches[0].rate, expected);
});

test('mixed invoice for Finland: books, apples at the cleared 13.5%', () => {
  const r = assess({ state: 'FI', sector: 'retail', placeOfSupply: 'FI', customer: 'b2c', description: 'books, apples', today: DAY });
  assert.deepStrictEqual(r.invoice.lines.map((l) => [l.desc, l.rate, l.rateSource]), [['books', 13.5, 'product'], ['apples', 13.5, 'product']]);
  assert.deepStrictEqual(r.invoice.breakdown, [{ rate: 13.5, category: 'S', reason: null, net: 200, vat: 27 }]);
  assert.strictEqual(r.invoice.rateVerified, true);
  assert.deepStrictEqual(r.product.matches.map((m) => [m.id, m.check.ref]), [['books', 'PR-A row 36'], ['food', 'PR-A row 34']]);
  // with an item that matches nothing, the standard 25.5% line sits next to the 13.5% lines
  const mixed = assess({ state: 'FI', sector: 'retail', placeOfSupply: 'FI', customer: 'b2c', description: 'books, apples, office chair', today: DAY });
  assert.deepStrictEqual(mixed.invoice.lines.map((l) => l.rate), [13.5, 13.5, 25.5]);
  assert.strictEqual(mixed.invoice.mixedRates, true);
});
