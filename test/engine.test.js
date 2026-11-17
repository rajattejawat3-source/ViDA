const test = require('node:test');
const assert = require('node:assert');
const { assess, meta } = require('../src/engine');
const { listCountries, getCountry } = require('../src/countries');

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
  assert.strictEqual(all.length, 27 * 7 * 3 * 2);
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
  const reviewed = ['NL', 'DE', 'ES', 'IT', 'GR', 'LU', 'DK', 'BG', 'MT', 'PT', 'PL', 'EE', 'CY', 'FR', 'IE', 'SK'];
  for (const code of STATES) {
    assert.strictEqual(getCountry(code).lastReviewed, reviewed.includes(code) ? '2026-11-17' : null, code);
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
