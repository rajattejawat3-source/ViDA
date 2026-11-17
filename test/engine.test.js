const test = require('node:test');
const assert = require('node:assert');
const { assess, meta } = require('../src/engine');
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
  assert.ok(es.verdict.headline.includes('6 October 2027'));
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
  const immovable = 'Services connected with immovable property are taxed where the property is located';
  for (const sector of ['construction', 'hospitality']) {
    assert.ok(assess({ state: 'NL', sector, placeOfSupply: 'DE', customer: 'b2b' }).notes.some((n) => n.startsWith(immovable)), sector);
    assert.ok(!assess({ state: 'NL', sector, placeOfSupply: 'NL', customer: 'b2b' }).notes.some((n) => n.startsWith(immovable)), sector);
  }
  assert.ok(!assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2b' }).notes.some((n) => n.startsWith(immovable)));
});

test('review dates, language and UBL codes', () => {
  // Every profile has now been source-checked once; a profile that has not must carry null, not a date.
  for (const code of STATES) {
    assert.strictEqual(getCountry(code).lastReviewed, '2026-11-17', code);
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
  assert.ok(payment.note.includes('(IBAN or equivalent identifier)'));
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
  assert.ok(classify('novel', 'NL').message.startsWith('No category in the current table matched'));
  const unchecked = classify('hotel stay', 'ES', 'Spain').matches[0];
  assert.strictEqual(unchecked.checked, false);
  assert.strictEqual(unchecked.rate, null);
  assert.strictEqual(unchecked.rateLabel, 'not yet source-checked for Spain');
  const es = classify('groceries', 'ES').matches[0];
  assert.strictEqual(es.rate, null);
  assert.ok(es.note.startsWith('Spain taxes basic natural foods at 4%'));
  assert.deepStrictEqual(rate('train', 'ES'), [10]);
  assert.deepStrictEqual(rate('ticket', 'ES'), []);
  assert.deepStrictEqual(rate('a room', 'NL'), []);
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
  assert.ok(one.notes.includes('The sample invoice uses the rate for the product description you entered.'));
  const nine = assess({ ...base, description: 'restaurant meal' });
  assert.strictEqual(nine.invoice.rate, 9);
  assert.strictEqual(nine.invoice.vat, 9);
  const two = assess({ ...base, description: 'hotel and restaurant meal' });
  assert.strictEqual(two.product.matches.length, 2);
  assert.strictEqual(two.invoice.lines.length, 2);
  assert.ok(!two.notes.some((n) => n.includes('product description you entered')));
  const none = assess({ ...base, description: 'novel' });
  assert.strictEqual(none.invoice.lines.length, 2);
  const cross = assess({ ...base, placeOfSupply: 'DE', description: 'hotel stay' });
  assert.strictEqual(cross.invoice.lines.length, 2);
  const nullRate = assess({ ...base, state: 'ES', placeOfSupply: 'ES', description: 'groceries' });
  assert.strictEqual(nullRate.invoice.lines.length, 2);
  assert.strictEqual(assess(base).product.matches.length, 0);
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

test('content that is not cleared does not appear in src/ or public/', () => {
  const banned = ['38%', '148(e)', '148(f)', '148(g)'];
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  for (const file of [...walk(path.join(__dirname, '..', 'src')), ...walk(path.join(__dirname, '..', 'public'))]) {
    const text = fs.readFileSync(file, 'utf8');
    for (const b of banned) assert.ok(!text.includes(b), `${b} in ${file}`);
  }
});
