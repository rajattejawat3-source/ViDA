const test = require('node:test');
const assert = require('node:assert');
const { assess, meta, compare, timelineIso } = require('../src/engine');
const { listCountries, getCountry } = require('../src/countries');
const { classify, MAX_INPUT } = require('../src/products');
const fs = require('node:fs');
const path = require('node:path');

const STATES = listCountries().map((c) => c.code);
const SECTORS = meta().sectors.map((s) => s.id);
const CUSTOMERS = meta().customerTypes.map((t) => t.id);
const STATUSES = ['mandatory', 'phased', 'planned', 'voluntary', 'ondemand'];

// Every selection: domestic, plus one cross-border place of supply per state.
const all = [];
for (const state of STATES) {
  for (const sector of SECTORS) {
    for (const customer of CUSTOMERS) {
      for (const placeOfSupply of [state, state === 'DE' ? 'FR' : 'DE']) {
        all.push({ state, sector, customer, placeOfSupply });
      }
    }
  }
}
const label = (s) => `${s.state}/${s.sector}/${s.customer}/${s.placeOfSupply}`;


// Builds the published page once into a temporary file, so tests never overwrite dist/.
let builtCache;
function builtPage() {
  if (builtCache === undefined) {
    const out = path.join(require('node:os').tmpdir(), `vida-test-build-${process.pid}.html`);
    require('node:child_process').execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-static.js')], { stdio: 'ignore', env: { ...process.env, BUILD_OUT: out } });
    builtCache = fs.readFileSync(out, 'utf8');
    fs.rmSync(out, { force: true });
  }
  return builtCache;
}

test('covers all 27 member states', () => {
  assert.strictEqual(STATES.length, 27);
  assert.strictEqual(SECTORS.length, 8);
  assert.strictEqual(all.length, 27 * 8 * 3 * 2);
});

test('every selection returns a known status and a headline', () => {
  for (const s of all) {
    const r = assess(s);
    assert.ok(r, `no result for ${label(s)}`);
    assert.ok(STATUSES.includes(r.verdict.status), `unknown status "${r.verdict.status}" for ${label(s)}`);
    assert.ok(typeof r.verdict.headline === 'string' && r.verdict.headline.trim().length > 0, `empty headline for ${label(s)}`);
    assert.ok(Array.isArray(r.verdict.details), `details missing for ${label(s)}`);
    assert.strictEqual(r.xml !== null, r.structured, `xml/structured mismatch for ${label(s)}`);
  }
});

test('gross equals net plus VAT to 2 decimals', () => {
  for (const s of all) {
    const { invoice: inv } = assess(s);
    assert.strictEqual(inv.gross.toFixed(2), (inv.net + inv.vat).toFixed(2), label(s));
    const lineSum = inv.lines.reduce((t, l) => t + l.net, 0);
    assert.strictEqual(inv.net.toFixed(2), lineSum.toFixed(2), label(s));
  }
});

test('requirement numbers run from 1 to n without gaps', () => {
  for (const s of all) {
    const { requirements } = assess(s);
    assert.deepStrictEqual(requirements.map((q) => q.n), requirements.map((_, i) => i + 1), label(s));
  }
});

test('B2C results have no buyer VAT ID requirement', () => {
  for (const s of all.filter((x) => x.customer === 'b2c')) {
    const r = assess(s);
    assert.ok(!r.requirements.some((q) => q.key === 'buyerVat'), label(s));
    assert.strictEqual(r.invoice.buyer.vatId, null, label(s));
  }
});

test('crafted or unknown inputs return null', () => {
  const ok = { state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' };
  assert.ok(assess(ok));
  for (const bad of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'XX', '', 'undefined', undefined, null]) {
    for (const field of Object.keys(ok)) {
      let r;
      assert.doesNotThrow(() => { r = assess({ ...ok, [field]: bad }); }, `${field}=${bad}`);
      assert.strictEqual(r, null, `${field}=${bad}`);
    }
    assert.strictEqual(getCountry(bad), null, `getCountry(${bad})`);
  }
});

test('IT and PL cross-border B2B and B2G have no "not mandatory" note', () => {
  for (const state of ['IT', 'PL']) {
    for (const customer of ['b2b', 'b2g']) {
      for (const sector of SECTORS) {
        const r = assess({ state, sector, placeOfSupply: 'DE', customer });
        assert.ok(!r.notes.some((n) => /not mandatory/i.test(n)), `${state}/${sector}/${customer}`);
      }
    }
  }
  // Other states keep the note.
  const nl = assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b' });
  assert.ok(nl.notes.some((n) => n.startsWith('E-invoicing is not mandatory for this supply today.')));
});

test('domestic B2C is structured exactly when the verdict is mandatory', () => {
  const ro = assess({ state: 'RO', sector: 'retail', placeOfSupply: 'RO', customer: 'b2c' });
  assert.strictEqual(ro.verdict.status, 'mandatory');
  assert.strictEqual(ro.structured, true);
  assert.ok(ro.xml);
  assert.ok(ro.requirements.some((q) => q.key === 'spec'));
  assert.strictEqual(assess({ state: 'IT', sector: 'retail', placeOfSupply: 'IT', customer: 'b2c' }).structured, true);
  assert.strictEqual(assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' }).structured, false);
  assert.strictEqual(assess({ state: 'RO', sector: 'retail', placeOfSupply: 'DE', customer: 'b2c' }).structured, false);
});

test('Greece and Spain B2B headlines carry the corrected dates', () => {
  const gr = assess({ state: 'GR', sector: 'wholesale', placeOfSupply: 'GR', customer: 'b2b' });
  assert.ok(gr.verdict.headline.includes('2 November 2026'));
  assert.ok(gr.timeline.some((t) => t.date === '2 Nov 2026'));
  const es = assess({ state: 'ES', sector: 'wholesale', placeOfSupply: 'ES', customer: 'b2b' });
  // growth-verification-4 batch 1 (row 40): the headline names the decree; the derived dates follow in the first detail.
  assert.ok(es.verdict.headline.includes('Real Decreto 238/2026') && es.verdict.details[0].includes('that is from 6 October 2027 and 6 October 2028'));
  assert.ok(es.timeline.some((t) => t.date === '6 Oct 2027'));
});

test('cross-border wording for services', () => {
  const b2c = assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2c' });
  assert.ok(b2c.verdict.details[0].startsWith('B2C services are normally taxed where the supplier is established'));
  const goods = assess({ state: 'NL', sector: 'ecommerce', placeOfSupply: 'DE', customer: 'b2c' });
  assert.ok(goods.verdict.details[0].includes('distance sales'));
  const b2g = assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2g' });
  assert.ok(b2g.verdict.details.some((d) => d.includes('supplied to a public body that is a taxable person')));
  assert.ok(!b2g.verdict.details.some((d) => d.includes('B2B service')));
  // Services connected with immovable property (construction, hospitality samples) are taxed where the property is, not
  // reverse-charged under the general rule (src/supply.js; the line carries the rule and its caveat).
  for (const sector of ['construction', 'hospitality']) {
    const x = assess({ state: 'NL', sector, placeOfSupply: 'DE', customer: 'b2b' });
    assert.ok(x.invoice.lines.every((l) => l.kind === 'property' && l.category === 'S' && l.rate === 19 && /where the property is located/.test(l.treatment.rule)), sector);
    assert.ok(x.invoice.lines.every((l) => /Not an exemption and not the general reverse charge/.test(l.treatment.note)), sector);
    assert.ok(assess({ state: 'NL', sector, placeOfSupply: 'NL', customer: 'b2b' }).invoice.lines.every((l) => l.treatment.ruleId === 'domestic'), sector);
  }
  assert.ok(assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2b' }).invoice.lines.every((l) => l.category === 'AE'));
});

test('review dates, language and UBL codes', () => {
  // Every profile has now been source-checked once; a profile that has not must carry null, not a date.
  // DK, EE, IT and NL were corrected after growth-verification-3 (29 November 2026); BE, HR and PL in the country verification
  // (30 November); MT, NL and FR in the country verifications of 8 December.
  const UPDATED = ['DK', 'EE', 'IT'];
  for (const code of STATES) {
    assert.strictEqual(getCountry(code).lastReviewed, ['AT', 'IT', 'PT', 'HU', 'GR', 'SK', 'CZ', 'IE', 'RO', 'LU', 'LV', 'SI', 'EE', 'FI', 'DK', 'BG', 'CY', 'LT', 'SE'].includes(code) ? '2026-12-09' : ['MT', 'NL', 'FR', 'ES', 'DE'].includes(code) ? '2026-12-08' : ['BE', 'HR', 'PL'].includes(code) ? '2026-11-30' : UPDATED.includes(code) ? '2026-11-29' : '2026-11-17', code);
  }
  const sel = (state, sector) => assess({ state, sector, placeOfSupply: state, customer: 'b2b' });
  assert.strictEqual(sel('NL', 'services').lang, 'nl');
  assert.strictEqual(sel('AT', 'services').lang, 'en');
  assert.ok(sel('NL', 'services').xml.includes('<cbc:PaymentMeansCode>58<'));
  assert.ok(sel('SE', 'services').xml.includes('<cbc:PaymentMeansCode>30<'));
  assert.ok(sel('AT', 'services').xml.includes('unitCode="HUR"'));
  assert.ok(sel('AT', 'hospitality').xml.includes('unitCode="DAY"'));
  assert.ok(sel('AT', 'wholesale').xml.includes('unitCode="C62"'));
  const payment = assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b' }).requirements.find((q) => q.key === 'payment');
  assert.ok(!payment.note.includes('IBAN') && payment.note.includes('not yet checked'), 'Art. 226 point 17 is not cleared');
});

// ---- airlines ----
const NOT_CHECKED = 'has not been source-checked yet; the sample invoice uses the standard rate.';
const ART48_START = 'Passenger transport is taxed where the transport takes place, in proportion to the distance (Art. 48 VAT Directive).';

test('airlines sector works for all states, customer types, domestic and cross-border', () => {
  assert.ok(SECTORS.includes('airlines'));
  assert.strictEqual(meta().sectors.find((s) => s.id === 'airlines').defaultCustomer, 'b2c');
  for (const state of STATES) {
    for (const customer of CUSTOMERS) {
      for (const placeOfSupply of [state, state === 'DE' ? 'FR' : 'DE']) {
        const sel = { state, sector: 'airlines', customer, placeOfSupply };
        let r;
        assert.doesNotThrow(() => { r = assess(sel); }, label(sel));
        assert.ok(r && r.invoice.lines.length === 2, label(sel));
        assert.ok(r.notes.some((n) => n.includes('Art. 148 VAT Directive')), label(sel));
        assert.ok(!r.notes.concat(r.verdict.details).some((n) => /148\([a-z]\)/.test(n)), label(sel));
      }
    }
  }
});

test('domestic airline rates: NL 21, ES 10, IT 10; others use the standard rate with a note', () => {
  const dom = (state, customer = 'b2c') => assess({ state, sector: 'airlines', placeOfSupply: state, customer });
  assert.strictEqual(dom('NL').invoice.rate, 21);
  assert.strictEqual(dom('ES').invoice.rate, 10);
  assert.strictEqual(dom('IT').invoice.rate, 10);
  assert.ok(!dom('NL').notes.some((n) => n.includes(NOT_CHECKED)));
  for (const state of STATES.filter((c) => !['NL', 'ES', 'IT'].includes(c))) {
    const r = dom(state);
    assert.strictEqual(r.invoice.rate, getCountry(state).standardRate, state);
    assert.ok(r.notes.some((n) => n.includes(NOT_CHECKED) && n.includes(getCountry(state).name)), state);
  }
  assert.ok(dom('DE').notes.includes('Special rules apply to international air passenger transport.'));
  assert.strictEqual(dom('DE').invoice.rate, 19);
});

test('cross-border airline: Art. 48 first, no reverse charge or exemption, supplier domestic treatment', () => {
  for (const state of STATES) {
    for (const customer of CUSTOMERS) {
      const pos = state === 'DE' ? 'FR' : 'DE';
      const r = assess({ state, sector: 'airlines', placeOfSupply: pos, customer });
      assert.strictEqual(r.verdict.details[0], ART48_START, `${state}/${customer}`);
      assert.ok(r.verdict.details.includes('The sample invoice shows the supplier’s domestic treatment.'), `${state}/${customer}`);
      assert.strictEqual(r.invoice.exemptionText, null, `${state}/${customer}`);
      assert.strictEqual(r.invoice.vatCategory, 'S', `${state}/${customer}`);
      assert.ok(!r.requirements.some((q) => q.key === 'exemption'), `${state}/${customer}`);
      assert.ok(!r.verdict.details.concat(r.notes).some((d) => /reverse charge|intra-community supply/i.test(d)), `${state}/${customer}`);
      const expected = { NL: 21, ES: 10, IT: 10 }[state] ?? getCountry(state).standardRate;
      assert.strictEqual(r.invoice.rate, expected, `${state}/${customer}`);
    }
  }
  const nl = assess({ state: 'NL', sector: 'airlines', placeOfSupply: 'DE', customer: 'b2b' });
  assert.strictEqual(nl.verdict.details[1], 'VAT at 0% applies to passenger transport by air when the place of departure or the destination is outside the Netherlands.');
  const de = assess({ state: 'DE', sector: 'airlines', placeOfSupply: 'FR', customer: 'b2c' });
  assert.strictEqual(de.verdict.details[1], 'Special rules apply to international air passenger transport.');
  assert.ok(de.notes.some((n) => n.includes(NOT_CHECKED)));
});

// ---- product descriptions ----
test('classify: cleared rates and non-matches', () => {
  const rate = (d, st) => classify(d, st).matches.map((m) => m.rate);
  assert.deepStrictEqual(rate('hotel stay', 'NL'), [21]);
  assert.deepStrictEqual(rate('hotel stay', 'DE'), [7]);
  assert.deepStrictEqual(rate('restaurant meal', 'ES'), [10]);
  assert.deepStrictEqual(classify('bookkeeping services', 'NL').matches, []);
  assert.ok(classify('office chair', 'NL').message.startsWith('No category in the current table matched'));
  assert.deepStrictEqual(rate('novel', 'NL'), [9], 'novels are books');
  assert.deepStrictEqual(rate('apples', 'NL'), [9], 'plural of a food keyword');
  // GR: every GR cell was rejected in product-rates batch A, so the rate is not yet source-checked (PT was the example
  // until CV-PT cleared six PT cells)
  const unchecked = classify('hotel stay', 'GR', 'Greece').matches[0];
  assert.strictEqual(unchecked.checked, false);
  assert.strictEqual(unchecked.rate, null);
  assert.strictEqual(unchecked.rateLabel, 'not yet source-checked for Greece');
  const es = classify('groceries', 'ES').matches[0];
  assert.strictEqual(es.rate, null);
  assert.ok(es.note.startsWith('Spain taxes basic natural foods at 4%'));
  assert.deepStrictEqual(rate('train', 'ES'), [10]);
  assert.deepStrictEqual(rate('ticket', 'ES'), []);
  assert.deepStrictEqual(rate('a room', 'NL'), []);
});

test('classify: round-four cells', () => {
  const one = (d, st) => classify(d, st).matches[0];
  assert.strictEqual(one('books', 'NL').rate, 9);
  assert.strictEqual(one('medicines', 'NL').rate, 9);
  const taxi = one('taxi', 'NL');
  assert.strictEqual(taxi.rate, 9);
  assert.strictEqual(taxi.note, 'Hiring a bus with a driver is taxed at 21%.');
  assert.strictEqual(one('concert', 'NL').rate, 9);
  assert.strictEqual(one('newspaper', 'DE').rate, 7);
  assert.strictEqual(one('theatre', 'DE').rate, 7);
  const bread = one('bread', 'DE');
  assert.strictEqual(bread.rate, null);
  assert.strictEqual(bread.note, 'The item decides: goods listed in Annex 2 of the VAT Act are taxed at 7%, others at 19%.');
  const itBook = one('book', 'IT');
  assert.strictEqual(itBook.rate, 4);
  assert.strictEqual(itBook.basis, 'National super-reduced rate');
  assert.strictEqual(one('medicine', 'IT').rate, 10);
  assert.strictEqual(one('hotel', 'ES').rate, 10);
  assert.strictEqual(one('museum', 'ES').rate, 10);
  assert.strictEqual(one('book', 'ES').basis, 'National super-reduced rate');
  assert.ok(one('train ticket', 'DE').note.includes('Rail passenger transport is taxed at 7%'));
  assert.deepStrictEqual(classify('bookkeeping', 'NL').matches, []);
  assert.deepStrictEqual(classify('zoo', 'NL').matches, []);
  for (const st of ['NL', 'DE', 'ES']) assert.ok(!/zoo|cinema/.test(JSON.stringify(classify('concert', st))));
});

test('classify: raw input is returned, escaping is the renderer’s job; long input is capped', () => {
  const evil = '<img src=x onerror=alert(1)> hotel';
  const r = classify(evil, 'NL');
  assert.strictEqual(r.input, evil);
  assert.deepStrictEqual(r.matches.map((m) => m.id), ['accommodation']);
  assert.strictEqual(classify('x'.repeat(300), 'NL').input.length, MAX_INPUT);
  assert.strictEqual(MAX_INPUT, 200);
});

test('a single domestic product match changes the sample; several matches do not', () => {
  const base = { state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' };
  const one = assess({ ...base, description: 'hotel stay' });
  assert.strictEqual(one.invoice.lines.length, 1);
  assert.deepStrictEqual([one.invoice.lines[0].desc, one.invoice.lines[0].qty, one.invoice.lines[0].unit, one.invoice.lines[0].price], ['hotel stay', 1, 'item', 100]);
  assert.strictEqual(one.invoice.rate, 21);
  assert.ok(one.notes.some((n) => n.startsWith('The sample invoice has one line for each item you entered')));
  const nine = assess({ ...base, description: 'restaurant meal' });
  assert.strictEqual(nine.invoice.rate, 9);
  assert.strictEqual(nine.invoice.vat, 9);
  // one item matching two categories: the item stays on the invoice at the standard rate, with the reason
  const two = assess({ ...base, description: 'hotel and restaurant meal' });
  assert.strictEqual(two.product.matches.length, 2);
  assert.strictEqual(two.invoice.lines.length, 1);
  assert.strictEqual(two.invoice.lines[0].rate, 21);
  assert.strictEqual(two.invoice.lines[0].rateSource, 'ambiguous');
  // nothing matched: the entered item is still the invoice line, at the standard rate
  const none = assess({ ...base, description: 'office chair' });
  assert.deepStrictEqual([none.invoice.lines.length, none.invoice.lines[0].desc, none.invoice.lines[0].rate], [1, 'office chair', 21]);
  // a cross-border sale of goods to a consumer uses the destination's rate
  const cross = assess({ ...base, placeOfSupply: 'DE', description: 'books' });
  assert.strictEqual(cross.product.country, 'Germany');
  assert.strictEqual(cross.invoice.lines[0].rate, 7);
  // the table says the item decides: standard rate, with the reason on the line
  const nullRate = assess({ ...base, state: 'ES', placeOfSupply: 'ES', description: 'groceries' });
  assert.deepStrictEqual([nullRate.invoice.lines.length, nullRate.invoice.lines[0].rate, nullRate.invoice.lines[0].rateSource], [1, 21, 'item-decides']);
  assert.strictEqual(assess(base).product.matches.length, 0);
  const cases = [['NL', 'books', 9], ['NL', 'medicines', 9], ['NL', 'taxi', 9], ['NL', 'concert', 9], ['DE', 'newspaper', 7], ['DE', 'theatre', 7], ['IT', 'book', 4], ['IT', 'medicine', 10], ['ES', 'hotel', 10], ['ES', 'museum', 10]];
  for (const [state, description, rate] of cases) {
    const r = assess({ ...base, state, placeOfSupply: state, description });
    assert.strictEqual(r.invoice.lines.length, 1, `${state} ${description}`);
    assert.strictEqual(r.invoice.rate, rate, `${state} ${description}`);
  }
  // where the item decides the rate, the entered item stays on the invoice at the standard rate with the reason
  for (const [state, description, std] of [['DE', 'bread', 19], ['IT', 'food', 22]]) {
    const r = assess({ ...base, state, placeOfSupply: state, description });
    assert.deepStrictEqual([r.invoice.lines.length, r.invoice.lines[0].rate, r.invoice.lines[0].rateSource], [1, std, 'item-decides'], state);
  }
});

test('user text is escaped in UBL', () => {
  const r = assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2b', description: '<b>"x"</b> hotel' });
  assert.ok(r.xml.includes('&lt;b&gt;&quot;x&quot;&lt;/b&gt; hotel'));
  assert.ok(!r.xml.includes('<b>'));
});

test('Poland B2B carries the cleared KSeF details', () => {
  const d = assess({ state: 'PL', sector: 'retail', placeOfSupply: 'PL', customer: 'b2b' }).verdict.details;
  assert.ok(d.some((t) => t.startsWith('From 1 February 2026 every taxpayer must be able to receive invoices in KSeF.')));
  assert.ok(d.includes('Invoices from cash registers are allowed until the end of 2026 and not from 2027.'));
});

test('Ireland and Bulgaria B2B wording', () => {
  const ie = assess({ state: 'IE', sector: 'retail', placeOfSupply: 'IE', customer: 'b2b' }).verdict.details;
  // growth-verification-2 B33: Revenue's 2026 implementation paper replaces the vatcalc-based phase lines.
  assert.ok(ie.some((t) => t.startsWith('Phase One on 1 November 2028 covers about 2,400 VAT-registered businesses') && t.includes('Phase Two starts on 1 November 2029 and Phase Three on 1 July 2030.')));
  const bg = assess({ state: 'BG', sector: 'retail', placeOfSupply: 'BG', customer: 'b2b' }).verdict.details;
  assert.ok(bg.some((t) => t.includes('adoption by the National Assembly by the end of 2026') && t.includes('operational by the end of 2029') && t.includes('The bill before parliament proposes earlier steps')));
});

test('content that is not cleared does not appear in src/ or public/', () => {
  const banned = ['38%', '148(e)', '148(f)', '148(g)'];
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  for (const file of [...walk(path.join(__dirname, '..', 'src')), ...walk(path.join(__dirname, '..', 'public'))]) {
    const text = fs.readFileSync(file, 'utf8');
    for (const b of banned) assert.ok(!text.includes(b), `${b} in ${file}`);
  }
});

// ---------- shareable scenario link ----------
const { encodeSel, decodeSel, summaryText } = require('../public/render.js');
const ALLOWED = { states: STATES, sectors: SECTORS, customers: CUSTOMERS };

test('encodeSel and decodeSel round trip', () => {
  for (const state of ['NL', 'DE', 'ES', 'IT']) {
    const sel = { state, sector: 'wholesale', placeOfSupply: state === 'DE' ? 'NL' : 'DE', customer: 'b2b' };
    const hash = encodeSel(sel);
    assert.match(hash, /^[a-z0-9-]+$/);
    assert.strictEqual(hash, `${state.toLowerCase()}-wholesale-${sel.placeOfSupply.toLowerCase()}-b2b`);
    assert.deepStrictEqual(decodeSel(hash, ALLOWED), sel);
    assert.deepStrictEqual(decodeSel(`#${hash}`, ALLOWED), sel);
  }
});

test('decodeSel drops invalid fields and handles odd input', () => {
  assert.deepStrictEqual(decodeSel('xx-wholesale-nl-b2b', ALLOWED), { sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b' });
  assert.deepStrictEqual(decodeSel('de-foo-nl-b2b', ALLOWED), { state: 'DE', placeOfSupply: 'NL', customer: 'b2b' });
  assert.deepStrictEqual(decodeSel('de-wholesale-nl', ALLOWED), {});
  assert.deepStrictEqual(decodeSel('de-wholesale-nl-b2b-x', ALLOWED), {});
  assert.deepStrictEqual(decodeSel('xx-foo', ALLOWED), {});
  assert.deepStrictEqual(decodeSel('DE-WHOLESALE-NL-B2B', ALLOWED), { state: 'DE', sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b' });
  for (const bad of ['a'.repeat(10000), '-'.repeat(10000), null, undefined, 42, {}, [], '%00-é-☃-\n', '__proto__-constructor-toString-b2b']) {
    assert.doesNotThrow(() => decodeSel(bad, ALLOWED));
    assert.doesNotThrow(() => decodeSel(bad));
  }
  assert.deepStrictEqual(decodeSel(null, ALLOWED), {});
});

test('summaryText has the review date, disclaimer and no "undefined"', () => {
  const r = assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' });
  const t = summaryText(r, 'https://example.org/#nl-retail-nl-b2c');
  // The review date is written out ("8 December 2026"), never as an ISO date.
  assert.strictEqual(r.lastReviewed, '2026-12-08');
  // COO audit 1 (R5): "Last reviewed" became a stamp that says what was checked.
  assert.ok(t.includes('Profile drafted 8 December 2026 · official B2B status and key dates checked 8 December 2026') && !t.includes('2026-12-08'));
  assert.ok(t.includes('Working guidance for VAT professionals, not legal advice.'));
  assert.ok(t.includes('https://example.org/#nl-retail-nl-b2c'));
  assert.ok(!t.includes('undefined'));
  const draft = { ...r, lastReviewed: null };
  const t2 = summaryText(draft);
  assert.ok(t2.includes('Initial draft'));
  assert.ok(!t2.includes('undefined'));
  assert.ok(!summaryText({}, null).includes('undefined'));
  assert.doesNotThrow(() => summaryText(null));
});

test('the built page has the share bar and the compare table', () => {
  const html = builtPage();
  assert.ok(html.includes('id="sharebar"'));
  assert.ok(html.includes('id="cmptable"'));
});

// ---------- compare member states ----------
const SEL = { sector: 'wholesale', customer: 'b2b', description: '' };

test('compare: NL and DE rows match assess() for a domestic supply', () => {
  const r = compare(SEL, ['NL', 'DE'], '2026-11-17');
  assert.strictEqual(r.rows.length, 2);
  for (const row of r.rows) {
    const a = assess({ state: row.code, sector: 'wholesale', placeOfSupply: row.code, customer: 'b2b' });
    assert.strictEqual(row.ok, true);
    assert.strictEqual(row.status, a.verdict.status);
    assert.strictEqual(row.headline, a.verdict.headline);
    assert.deepStrictEqual(row.formats, a.verdict.formats);
    assert.strictEqual(row.sourceCount, a.sources.length);
  }
});

test('compare: duplicates are removed and one code is an error', () => {
  assert.strictEqual(compare(SEL, ['NL', 'DE', 'nl', 'DE'], '2026-11-17').rows.length, 2);
  assert.deepStrictEqual(compare(SEL, ['NL'], '2026-11-17'), { error: 'Choose at least two member states.' });
  assert.deepStrictEqual(compare(SEL, ['NL', 'NL'], '2026-11-17'), { error: 'Choose at least two member states.' });
  assert.deepStrictEqual(compare(SEL, 'NL', '2026-11-17'), { error: 'Choose at least two member states.' });
  const bad = compare(SEL, ['NL', 'DE', 'ZZ'], '2026-11-17');
  assert.strictEqual(bad.rows[2].ok, false);
  assert.strictEqual(bad.rows[2].headline, 'No data');
  assert.strictEqual(compare({ ...SEL, sector: 'nope' }, ['NL', 'DE']).rows.every((x) => !x.ok), true);
});

test('compare: next date comes from the earliest later timeline entry', () => {
  const r = compare(SEL, ['NL', 'ES', 'DE'], '2026-11-17');
  const nl = r.rows[0], es = r.rows[1];
  assert.strictEqual(nl.nextDate, '2030-07-01');
  assert.strictEqual(nl.nextText, '1 Jul 2030 (planned)');
  // The VERI*FACTU dates of 1 Jan 2027 and 1 Jul 2027 are gone (RDL 43/2026 moved them to 6 Oct 2028), so 6 Oct 2027 is next.
  assert.strictEqual(es.nextDate, '2027-10-06');
  assert.strictEqual(compare(SEL, ['NL', 'ES'], '2027-07-02').rows[1].nextDate, '2027-10-06');
  assert.strictEqual(compare(SEL, ['NL', 'ES'], '2027-07-02').rows[1].nextText, '6 Oct 2027');
  assert.strictEqual(compare(SEL, ['NL', 'ES'], '2040-01-01').rows[0].nextDate, null);
});

test('timelineIso', () => {
  assert.strictEqual(timelineIso('1 Jan 2027'), '2027-01-01');
  assert.strictEqual(timelineIso('Nov 2028 (planned)'), '2028-11');
  assert.strictEqual(timelineIso('2030'), '2030');
  assert.strictEqual(timelineIso('1 Jan 2028 (draft)'), '2028-01-01');
  assert.strictEqual(timelineIso('Autumn 2026'), null);
  assert.strictEqual(timelineIso('Mid 2027'), null);
  assert.strictEqual(timelineIso('2023–2025'), null);
  assert.strictEqual(timelineIso('About Oct 2027 (estimate)'), null);
  assert.strictEqual(timelineIso(undefined), null);
});

test('compare: review flag', () => {
  const p = require('../src/nl');
  const keep = p.lastReviewed;
  try {
    p.lastReviewed = null;
    assert.strictEqual(compare(SEL, ['NL', 'DE'], '2026-11-17').rows[0].flag, 'unreviewed');
    p.lastReviewed = '2026-08-18'; // 91 days before
    assert.strictEqual(compare(SEL, ['NL', 'DE'], '2026-11-17').rows[0].flag, 'old');
    p.lastReviewed = '2026-11-07'; // 10 days before
    assert.strictEqual(compare(SEL, ['NL', 'DE'], '2026-11-17').rows[0].flag, 'ok');
    p.lastReviewed = '2026-08-19'; // exactly 90 days
    assert.strictEqual(compare(SEL, ['NL', 'DE'], '2026-11-17').rows[0].flag, 'ok');
  } finally { p.lastReviewed = keep; }
});

test('compare: change log is newest first and capped at 10', () => {
  const r = compare(SEL, ['NL', 'ES', 'GR', 'DK', 'LU'], undefined);
  assert.strictEqual(r.error, 'Choose at most four member states.');
  const four = compare(SEL, ['NL', 'ES', 'GR', 'DK'], '2026-11-17');
  assert.deepStrictEqual(four.log.map((c) => c.date), ['2026-11-25', '2026-11-18', '2026-10-05', '2026-09-30', '2026-09-29', '2026-09-11']);
  assert.deepStrictEqual(four.log.map((c) => c.country), ['Spain', 'Netherlands', 'Spain', 'Greece', 'Denmark', 'Netherlands']);
  const p = require('../src/nl');
  const keep = p.changes;
  try {
    p.changes = Array.from({ length: 12 }, (_, i) => ({ date: `2026-01-${String(i + 1).padStart(2, '0')}`, summary: `x${i}`, type: 'P', source: null }));
    const capped = compare(SEL, ['NL', 'DE'], '2026-11-17').log;
    assert.strictEqual(capped.length, 10);
    assert.strictEqual(capped[0].date, '2026-01-12');
    assert.ok(capped.every((c, i) => i === 0 || capped[i - 1].date >= c.date));
  } finally { p.changes = keep; }
});

test('compare: every pair of member states runs without error', () => {
  for (let i = 0; i < STATES.length; i++) {
    for (let j = i + 1; j < STATES.length; j++) {
      const r = compare({ sector: 'airlines', customer: 'b2c', description: 'hotel stay' }, [STATES[i], STATES[j]], '2026-11-17');
      assert.strictEqual(r.rows.length, 2);
      assert.ok(r.rows.every((x) => x.ok));
    }
  }
});

test('changes entries are exactly the ones specified', () => {
  const have = STATES.flatMap((c) => (getCountry(c).changes || []).map((x) => `${c}:${x.date}:${x.type}:${x.source}`)).sort();
  assert.deepStrictEqual(have, ['BE:2026-10-27:S:https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf', 'DK:2026-09-29:P:null', 'ES:2026-10-05:O:null',
    'ES:2026-11-25:O:https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', 'GR:2026-09-30:S:https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026', 'LU:2026-07-30:S:https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html', 'NL:2026-09-11:O:https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven',
    'NL:2026-11-18:O:https://www.internetconsultatie.nl/efactuur/b1', 'PL:2026-09-16:O:https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', 'PL:2026-11-06:S:https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf',
    'PT:2026-10-08:O:https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6', 'PT:2026-11-24:O:https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352']);
});

// ---------- text corrections, legal basis, readiness checklist ----------
const dataOf = (code) => getCountry(code);
const rulesText = (code, title) => dataOf(code).rules.find((x) => x.title === title);
const srcFiles = fs.readdirSync(path.join(__dirname, '..', 'src')).filter((f) => f.endsWith('.js'));
const allSrc = srcFiles.map((f) => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8')).join('\n');
const natBasis = (code, label) => dataOf(code).national.find((x) => x.label === label).basis;

test('text corrections are in place and the replaced wording is gone', () => {
  assert.strictEqual(rulesText('NL', 'Small businesses scheme (KOR)').text, 'A business using the KOR need not issue invoices. If it does, it shows no VAT and states that the small business scheme applies.');
  assert.ok(dataOf('DE').b2g.details.includes('Direct orders with an order value up to €1,000 are exempt.'));
  assert.ok(!allSrc.includes('net or less'));
  // CV-ES rows 20 and 26: "before the 16th" (art. 11.1 RD 1619/2012); retention under art. 165.Uno VAT Act.
  assert.strictEqual(rulesText('ES', 'Deadline').text, 'Issue the invoice at the time of supply. Where the customer is a business acting as such, issue it before the 16th day of the month after the month in which the VAT became chargeable.');
  assert.ok(rulesText('ES', 'Retention').text.includes('Investment gold: 5 years.'));
  // COO audit 1 (R1): the unverified PDF-for-12-months rule of Royal Decree 238/2026 is removed.
  assert.ok(!dataOf('ES').b2b.details.some((d) => d.includes('PDF to each e-invoice for 12 months')));
  // CV-IT row 34 (Risposta 129/2020): the 12 days are not extended for a Saturday or holiday.
  assert.ok(rulesText('IT', 'Deadline').text.endsWith(' The 12 days are not extended when the last day falls on a Saturday or public holiday (Revenue Agency Risposta 129/2020).'));
  assert.ok(!allSrc.includes('moves to the next working day'));
  // CV-IT row 28: the CUP is wider than public works; basis art. 25 DL 66/2014.
  assert.ok(dataOf('IT').national.find((x) => x.label === 'Tender and project codes').note.includes('The CUP is required for public works, extraordinary maintenance, EU-funded projects'));
  // CV-FR row 37: the data list in art. 41 septies D, annex IV CGI is added to the basis.
  assert.strictEqual(natBasis('FR', 'Supplier and customer SIREN'), 'Art. 242 nonies A, annex II CGI (customer SIREN); art. 41 septies D, annex IV CGI (data list)');
  assert.strictEqual(natBasis('FR', 'Nature of the transaction'), 'Art. 242 nonies A, annex II CGI');
  const pl = dataOf('PL').b2b.details;
  const at = pl.indexOf('Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026.');
  assert.ok(at >= 0 && pl[at + 1].startsWith('The law passed by the Sejm on 6 November 2026 (Senate print 922)'));
  assert.strictEqual(natBasis('GR', 'myDATA registration number (MARK), unique ID and QR code'), 'myDATA (AADE)');
  // "before the 16th day" is the Spanish rule as cleared in CV-ES row 20 (art. 11.1 RD 1619/2012); no other 16th-day rule.
  for (const s of ['Law 5222/2025', '16th day', 'French mandate']) assert.ok(!allSrc.replace(/before the 16th day/g, '').includes(s), s);
});

test('law basis is set on the listed rules and reaches the page', () => {
  const want = { NL: { Deadline: 'Art. 34g Wet OB 1968', Retention: 'Art. 52(4) AWR; art. 34a Wet OB 1968' }, DE: { Deadline: 'Sections 14(2) and 14a(1) and (3) UStG', Retention: 'Section 14b UStG' },
    ES: { Deadline: 'Art. 11 RD 1619/2012', Retention: 'Art. 66 General Tax Act; arts. 165.Uno and 140 sexies VAT Act; art. 19 RD 1619/2012; art. 30 Commercial Code' }, IT: { Deadline: 'Art. 21(4) DPR 633/1972 (art. 72(4) D.Lgs. 10/2026 from 1 January 2027)' } };
  for (const [code, o] of Object.entries(want)) {
    for (const [title, law] of Object.entries(o)) assert.strictEqual(rulesText(code, title).law, law);
    const r = assess({ state: code, sector: 'services', customer: 'b2b', placeOfSupply: code });
    for (const [title, law] of Object.entries(o)) assert.strictEqual(r.rules.find((x) => x.title === title).law, law);
  }
  const html = builtPage();
  assert.ok(html.includes('Basis: ') && html.includes('Section 14b UStG'));
});

test('checklists: data is well formed', () => {
  const CL = require('../src/checklists');
  assert.deepStrictEqual(Object.keys(CL).sort(), ['DE', 'ES', 'FR', 'GR', 'IT', 'NL', 'PL', 'RO']);
  const items = Object.values(CL).flat();
  assert.strictEqual(new Set(items.map((i) => i.id)).size, items.length);
  for (const i of items) {
    assert.ok(i.deadline === null || /^\d{4}-\d{2}-\d{2}$/.test(i.deadline), i.id);
    assert.ok(['b2b', 'b2g', 'all'].includes(i.scope), i.id);
    assert.ok(i.text && i.who && i.source && !/https?:|www\./.test(i.source), i.id);
  }
});

test('checklist: filtered by customer, domestic only, and only where defined', () => {
  const ids = (sel) => { const r = assess(sel); return r.checklist ? r.checklist.items.map((i) => i.id) : null; };
  assert.deepStrictEqual(ids({ state: 'NL', sector: 'services', customer: 'b2b', placeOfSupply: 'NL' }), ['nl-1', 'nl-2']);
  assert.deepStrictEqual(ids({ state: 'NL', sector: 'retail', customer: 'b2c', placeOfSupply: 'NL' }), ['nl-2']);
  assert.strictEqual(ids({ state: 'NL', sector: 'services', customer: 'b2b', placeOfSupply: 'DE' }), null);
  assert.strictEqual(ids({ state: 'AT', sector: 'services', customer: 'b2b', placeOfSupply: 'AT' }), null);
});

test('checklist: status and days to go', () => {
  const r = assess({ state: 'ES', sector: 'wholesale', customer: 'b2b', placeOfSupply: 'ES', today: '2026-11-17' });
  const es1 = r.checklist.items.find((i) => i.id === 'es-1');
  assert.strictEqual(es1.status, 'Upcoming');
  assert.strictEqual(es1.daysTo, 323);
  assert.ok(!r.checklist.items.some((i) => i.id === 'es-6'));
  const g = assess({ state: 'ES', sector: 'services', customer: 'b2g', placeOfSupply: 'ES', today: '2026-11-17' });
  // growth-verification-4 batch 2 cleared es-6 and nl-2 (COO audit R8 had removed their dates): deadline and status are back.
  const es6 = g.checklist.items.find((i) => i.id === 'es-6');
  assert.strictEqual(es6.status, 'In force');
  assert.strictEqual(es6.deadline, '2015-01-15');
  assert.strictEqual(es6.dateVerified, true);
  assert.strictEqual(es6.daysTo, null);
  assert.strictEqual(es1.dateVerified, true);
  const nl = assess({ state: 'NL', sector: 'services', customer: 'b2b', placeOfSupply: 'NL', today: '2026-11-17' });
  assert.strictEqual(nl.checklist.items[0].status, 'Planned');
  assert.strictEqual(nl.checklist.items[1].status, 'In force');
});

test('built page contains the checklist code', () => {
  const html = builtPage();
  assert.ok(html.includes('chk-'));
});

test('maintainer label appears in the summary and the built page', () => {
  const { summaryText } = require('../public/render.js');
  const text = summaryText(assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' }), '');
  assert.ok(text.includes('Maintained by ViDA Updates.') && !text.includes('Rajat'));
  assert.ok(text.includes('Anything marked "Not yet checked" has no saved check against an official source yet.'));
});

// ---------- OSS and IOSS guide ----------
const { assessOss, PORTALS } = require('../src/oss');
const OSS = { supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', dest: 'DE', home: 'NL' };
const oss = (o) => assessOss({ ...OSS, ...o });
const allStrings = (v, out = []) => { if (typeof v === 'string') out.push(v); else if (v && typeof v === 'object') Object.values(v).forEach((x) => allStrings(x, out)); return out; };

test('OSS: EU supplier above the limit uses the Union OSS', () => {
  const o = oss({}).outcomes;
  assert.strictEqual(o.length, 1);
  assert.strictEqual(o[0].regime, 'Union OSS');
  assert.ok(o[0].ret.includes('30 April') && o[0].ret.includes('does not move'));
  assert.ok(o[0].rate.startsWith('Destination standard rate: 19% (Germany).'));
  assert.ok(o[0].invoice.startsWith('Under the Union OSS, EU rules do not require an invoice'));
});

test('OSS: below the limit and unsure', () => {
  const no = oss({ over10k: 'no' }).outcomes;
  assert.strictEqual(no.length, 1);
  assert.ok(no[0].regime.startsWith('Your own member state\'s VAT'));
  assert.ok(no[0].rate.includes('21% (Netherlands)'));
  const un = oss({ over10k: 'unsure' });
  assert.strictEqual(un.outcomes.length, 2);
  assert.ok(un.outcomes[0].regime.startsWith('Your own member state\'s VAT'));
  assert.strictEqual(un.outcomes[1].regime, 'Union OSS');
  assert.ok(un.notes[0].startsWith('Check your EU-wide total'));
  assert.deepStrictEqual(oss({ over10k: 'yes' }).notes, []);
});

test('OSS: non-Union OSS and IOSS', () => {
  const n = assessOss({ supplier: 'non-eu', what: 'services-tbe', customer: 'consumer', dest: 'FR' }).outcomes[0];
  assert.strictEqual(n.regime, 'Non-Union OSS');
  assert.ok(n.rate.includes('20% (France)'));
  assert.ok(n.notes.includes('The €10,000 limit does not apply to suppliers established outside the EU.'));
  const eu = oss({ what: 'import-le150', over10k: undefined }).outcomes[0];
  assert.strictEqual(eu.regime, 'IOSS (Import One Stop Shop)');
  assert.ok(eu.ret.includes('Monthly'));
  assert.ok(!eu.notes.some((x) => x.includes('intermediary')));
  const non = assessOss({ supplier: 'non-eu', what: 'import-le150', customer: 'consumer', dest: 'DK' }).outcomes[0];
  const note = non.notes.find((x) => x.includes('intermediary'));
  assert.ok(note.includes('Norway is an example') && note.includes('ships goods from China'));
  assert.ok(!non.rate.includes('not yet checked') && !non.rate.includes('not source-checked'));
  assert.ok(!non.portal);
  assert.ok(!allStrings(assessOss({ supplier: 'non-eu', what: 'import-le150', customer: 'consumer', dest: 'DK' })).some((x) => /only Norway/i.test(x)));
});

test('OSS: other cases', () => {
  assert.ok(oss({ what: 'import-gt150', dest: undefined }).outcomes[0].regime.startsWith('No IOSS'));
  assert.strictEqual(oss({ customer: 'business', dest: undefined }).outcomes[0].regime, 'Not an OSS case');
  assert.strictEqual(oss({ what: 'marketplace' }).outcomes[0].regime, 'Check whether the marketplace is the deemed supplier');
  assert.ok(oss({ what: 'marketplace' }).outcomes[0].notes[0].includes('Article 14a'));
  for (const r of [oss({ what: 'services-other', over10k: undefined }), assessOss({ supplier: 'non-eu', what: 'goods-eu-stock', customer: 'consumer', dest: 'DE' })]) {
    assert.strictEqual(r.outcomes[0].regime, 'Not covered yet');
    assert.strictEqual(r.outcomes[0].notes[0], 'This guide does not cover this case yet. Check the rules with a VAT adviser.');
  }
});

test('OSS: invalid input returns an error and never throws', () => {
  const bad = [undefined, null, 'x', [], {}, { ...OSS, supplier: 'constructor' }, { ...OSS, what: '__proto__' }, { ...OSS, customer: 'toString' },
    { ...OSS, over10k: '__proto__' }, { ...OSS, over10k: undefined }, { ...OSS, dest: 'constructor' }, { ...OSS, dest: ['NL'] }, { ...OSS, home: '__proto__' }, { ...OSS, home: undefined }, { ...OSS, dest: undefined }];
  for (const b of bad) assert.deepStrictEqual(assessOss(b), { error: 'Choose a value for every question.' });
});

test('OSS: rate marker, sources, portals and upcoming', () => {
  // growth-verification-4 batch 1: all 27 standard rates were checked against the TEDB, so no rate is marked (DK, SK and RO
  // lost their "not source-checked" label) and the TEDB is cited; growth-verification-4 batch 4 cleared the scheme verdicts.
  for (const d of ['DK', 'SK', 'RO', 'NL', 'DE', 'ES', 'IT', 'FR']) {
    const o = oss({ dest: d }).outcomes[0];
    assert.ok(!/not yet checked|not source-checked/.test(o.rate) && o.sources.some((x) => x.includes('TEDB')), d);
  }
  for (const d of ['DK', 'NL']) assert.strictEqual(oss({ dest: d }).outcomes[0].verified, true, d);
  const r = oss({ over10k: 'unsure' });
  for (const o of r.outcomes) {
    assert.ok(Array.isArray(o.sources) && o.sources.every((s) => typeof s === 'string' && !s.startsWith('http')));
    assert.ok(o.sources.length > 0);
  }
  for (const s of allStrings({ ...r, outcomes: r.outcomes.map(({ portal, ...o }) => o) })) assert.ok(!s.startsWith('http'));
  assert.strictEqual(oss({ home: 'NL' }).outcomes[0].portal.url, PORTALS.NL);
  assert.strictEqual(oss({ home: 'DE' }).outcomes[0].portal.url, PORTALS.DE);
  assert.strictEqual(oss({ home: 'RO' }).outcomes[0].portal.checkType, 'S'); // CV-RO row 40
  assert.strictEqual(oss({ home: 'SI' }).outcomes[0].portal.checkType, 'S'); // CV-SI row 21
  // CV-BG row 27: Bulgaria now has a portal (the NRA e-services portal, search extract only).
  assert.strictEqual(oss({ home: 'BG' }).outcomes[0].portal.url, 'https://portal.nra.bg/');
  assert.strictEqual(oss({ home: 'BG' }).outcomes[0].portal.checkType, 'S');
  // growth-verification-2 D11: handling fee (in force) and import-VAT liability (2028) added.
  assert.deepStrictEqual(r.upcoming.map((u) => u.status), ['In force', 'In force', 'Upcoming', 'Upcoming', 'Upcoming', 'Upcoming', 'Proposed']);
  assert.strictEqual(r.upcoming.length, 7);
  assert.strictEqual(r.upcoming[6].date, '1 July 2028 (proposed)');
});

test('OSS: banned wording is absent and the built page has the guide', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'oss.js'), 'utf8');
  // Inlined font files (base64 data: URIs) can contain any run of letters, so they are left out of the wording check.
  const html = builtPage().replace(/url\(data:[^)]*\)/g, 'url()');
  for (const bad of ['two calendar years', 'lock-in', 'ECB', 'nil return', 'Art 219a', 'Article 219a', 'mini one stop']) {
    assert.ok(!src.toLowerCase().includes(bad.toLowerCase()), `src: ${bad}`);
    assert.ok(!html.toLowerCase().includes(bad.toLowerCase()), `page: ${bad}`);
  }
  assert.ok(html.includes('oss-run'));
  const start = html.indexOf('<section id="oss"');
  const section = html.slice(start, html.indexOf('</section>', start));
  assert.ok(start > 0 && !/<a\s/i.test(section) && !section.includes('href'));
});

test('VIDA timeline stays in date order and parses', () => {
  const { VIDA_TIMELINE } = require('../src/countries');
  const isos = VIDA_TIMELINE.map((t) => timelineIso(t.date));
  assert.ok(isos.every(Boolean));
  assert.deepStrictEqual([...isos].sort(), isos);
  assert.ok(assess({ state: 'NL', sector: 'retail', placeOfSupply: 'DE', customer: 'b2c' }).verdict.details[0].includes('exceed €10,000 in the current or previous year'));
});

test('OSS: the form rule matches the validation rule, and a business answer needs no extra questions', () => {
  const { needs, assessOss } = require('../src/oss');
  const { ossNeeds } = require('../public/render.js');
  for (const supplier of ['eu', 'non-eu']) for (const what of ['goods-eu-stock', 'import-le150', 'import-gt150', 'services-tbe', 'services-other', 'marketplace'])
    for (const customer of ['consumer', 'business']) for (const over10k of ['yes', 'no', 'unsure', '']) {
      assert.deepStrictEqual(ossNeeds(supplier, what, customer, over10k), needs(supplier, what, customer, over10k), [supplier, what, customer, over10k].join('/'));
    }
  const b = assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'business' });
  assert.strictEqual(b.outcomes[0].regime, 'Not an OSS case');
  const m = assessOss({ supplier: 'non-eu', what: 'marketplace', customer: 'consumer' });
  assert.ok(m.outcomes[0].regime.startsWith('Check whether the marketplace'));
  assert.ok(assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'no', home: 'NL' }).outcomes[0].regime.startsWith("Your own member state's VAT"));
  assert.ok(assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: 'NL' }).error);
});


test('routeFromHash maps known routes and scenario hashes, and never throws', () => {
  const { routeFromHash } = require('../public/render.js');
  for (const h of ['', '#']) assert.strictEqual(routeFromHash(h), 'home');
  for (const r of ['oss', 'compare', 'platform-economy', 'einvoicing', 'home']) {
    assert.strictEqual(routeFromHash(r), r);
    assert.strictEqual(routeFromHash(`#${r}`), r);
  }
  assert.strictEqual(routeFromHash('de-wholesale-nl-b2b'), 'einvoicing');
  assert.strictEqual(routeFromHash('#NL-RETAIL-NL-B2C'), 'einvoicing');
  for (const h of ['xyz', 'oss-extra', '<img src=x onerror=1>', 'x'.repeat(10000), null, undefined, 5, {}, [], () => 1]) {
    assert.strictEqual(routeFromHash(h), 'home');
  }
});

test('recentChanges returns the newest dated changes first', () => {
  const { recentChanges } = require('../src/engine');
  const list = recentChanges(5);
  assert.strictEqual(list.length, 5);
  for (const c of list) {
    assert.ok(c.code && c.country && c.date && c.summary);
    assert.ok(['O', 'S', 'P'].includes(c.type), `type ${c.type}`);
  }
  for (let i = 1; i < list.length; i++) assert.ok(list[i - 1].date >= list[i].date);
  assert.deepStrictEqual(recentChanges(0), []);
  assert.deepStrictEqual(recentChanges(-3), []);
  assert.deepStrictEqual(recentChanges('x'), []);
});

test('the built page has the five views and the navigation, and no toggle buttons', () => {
  const html = builtPage();
  for (const id of ['view-home', 'view-einvoicing', 'view-compare', 'view-oss', 'view-platform', 'aria-haspopup', 'cmp-sector', 'cmp-customer']) assert.ok(html.includes(id), id);
  assert.ok(!html.includes('comparebtn') && !html.includes('ossbtn'));
  assert.strictEqual((html.match(/class="disclaimer"/g) || []).length, 1);
});

test('the build embeds the published page address by default', () => {
  assert.ok(builtPage().includes('window.VIDA_BASE_URL = "https://claude.ai/artifact/Jdfz2m1g7BGTuk2qkVUvfy"'));
});

test('cross-border B2C goods samples state the EUR 10,000 assumption', () => {
  const r = assess({ state: 'NL', sector: 'ecommerce', placeOfSupply: 'DE', customer: 'b2c' });
  assert.strictEqual(r.invoice.rate, 19);
  assert.ok(r.notes.some((n) => n.startsWith('The sample invoice assumes EU-wide cross-border sales to consumers above €10,000, so it uses the Germany rate.')));
  assert.ok(!assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2c' }).notes.some((n) => n.includes('above €10,000, so it uses')));
  assert.ok(!assess({ state: 'NL', sector: 'ecommerce', placeOfSupply: 'NL', customer: 'b2c' }).notes.some((n) => n.includes('above €10,000, so it uses')));
});

test('Poland and Portugal reflect the November 2026 legislative status', () => {
  const pl = getCountry('PL'), pt = getCountry('PT');
  assert.ok(pl.b2b.details.some((d) => d.startsWith('The law passed by the Sejm on 6 November 2026 (Senate print 922)') && d.includes('The Senate and the President must still act.')));
  assert.ok(!JSON.stringify(pl).includes('has proposed deferring'));
  assert.ok(pl.b2b.details.some((d) => d === 'Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026.'));
  // CV-PT row 23: PDF accepted until 31 December 2026 (Law 73-A/2025); no qualified-signature rule.
  assert.ok(pt.b2b.details.some((d) => d.includes('would accept PDF invoices until 31 December 2027') && d.includes('approved the budget in the final global vote on 24 November 2026') && !d.includes('is due on')));
  assert.ok(!JSON.stringify(pt).includes('qualified electronic signature'));
  assert.strictEqual(require('../src/engine').recentChanges(1)[0].date, '2026-11-25'); // Spain, RDL 43/2026
});


test('several items: one line each, own rate, VAT breakdown per rate, also in the UBL file', () => {
  const r = assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2b', description: 'books, office chair; apples' });
  assert.deepStrictEqual(r.invoice.lines.map((l) => [l.desc, l.rate]), [['books', 9], ['office chair', 21], ['apples', 9]]);
  assert.strictEqual(r.invoice.rate, null);
  assert.strictEqual(r.invoice.mixedRates, true);
  assert.deepStrictEqual(r.invoice.breakdown, [{ rate: 21, category: 'S', reason: null, net: 100, vat: 21 }, { rate: 9, category: 'S', reason: null, net: 200, vat: 18 }]);
  assert.deepStrictEqual([r.invoice.net, r.invoice.vat, r.invoice.gross], [300, 39, 339]);
  assert.strictEqual((r.xml.match(/<cac:TaxSubtotal>/g) || []).length, 2);
  assert.ok(r.xml.includes('<cbc:Percent>9</cbc:Percent>') && r.xml.includes('<cbc:Percent>21</cbc:Percent>'));
  // cross-border B2B stays reverse-charged whatever the items are
  const b2b = assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', description: 'books, apples' });
  assert.ok(b2b.invoice.lines.every((l) => l.rate === 0));
  // a country with no checked product rates shows the standard rate and says why
  // (GR: every GR cell was rejected in product-rates batch A; PT books are now cleared at 6% in CV-PT row 41)
  const pt = assess({ state: 'GR', sector: 'retail', placeOfSupply: 'GR', customer: 'b2c', description: 'books' });
  assert.strictEqual(pt.invoice.lines[0].rate, 24);
  assert.match(pt.invoice.lines[0].rateNote, /not yet checked/);
  // no description: the sector's sample lines at one rate, as before
  const plain = assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' });
  assert.strictEqual(plain.invoice.rate, 21);
  assert.strictEqual(plain.invoice.breakdown.length, 1);
});
