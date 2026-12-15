// VAT-exempt goods and services: chosen by the user, no VAT charged, the reason is the user's own text.
const test = require('node:test');
const assert = require('node:assert');
const { assess } = require('../src/engine');

const base = { state: 'DE', sector: 'services', placeOfSupply: 'DE', customer: 'b2b', today: '2026-12-15' };

test('exempt services from the description: no VAT, category E, rate 0', () => {
  const r = assess({ ...base, description: 'medical consultation', vatMode: 'exemptservices' });
  const l = r.invoice.lines[0];
  assert.equal(l.category, 'E');
  assert.equal(l.rate, 0);
  assert.equal(l.charged, false);
  assert.equal(r.invoice.vat, 0);
  assert.equal(r.invoice.gross, r.invoice.net);
  assert.equal(l.nature, 'services');
  assert.equal(l.treatment.verified, false); // our app does not check the exemption
});

test('exempt goods: goods nature, no VAT, also across borders', () => {
  const r = assess({ ...base, state: 'NL', placeOfSupply: 'DE', sector: 'retail', description: 'postage stamps', vatMode: 'exemptgoods' });
  const l = r.invoice.lines[0];
  assert.equal(l.category, 'E');
  assert.equal(l.nature, 'goods');
  assert.equal(r.invoice.vat, 0);
});

test('without the option nothing becomes exempt', () => {
  const r = assess({ ...base, description: 'consulting' });
  assert.notEqual(r.invoice.lines[0].category, 'E');
});

test('per line in the editor: only the marked line is exempt, the others keep their VAT', () => {
  const r = assess({ ...base, edit: { lines: [
    { desc: 'Consulting', qty: 1, price: 100, kind: '' },
    { desc: 'Training course', qty: 1, price: 100, kind: 'exemptservices' }] } });
  assert.equal(r.invoice.lines[0].category, 'S');
  assert.equal(r.invoice.lines[1].category, 'E');
  assert.equal(r.invoice.breakdown.length, 2);
  assert.equal(r.invoice.breakdown.find((g) => g.category === 'E').vat, 0);
});

test('the reason is the user’s own text; a Peppol file without one is an error, and the file carries it', () => {
  const edit = (reason) => ({ format: 'peppol', exemptReason: reason, buyerRef: 'PO-1', seller: { endpoint: '0208:0123456789' }, buyer: { endpoint: '0208:0987654321' }, lines: [{ desc: 'Training', qty: 1, price: 100, kind: 'exemptservices' }] });
  const bad = assess({ ...base, edit: edit('') });
  assert.ok(bad.check.issues.some((i) => i.field === 'exemptReason' && i.level === 'error'));
  const ok = assess({ ...base, edit: edit('Exempt: my own stated basis') });
  assert.ok(!ok.check.issues.some((i) => i.field === 'exemptReason'));
  assert.match(ok.xml, /<cbc:ID>E<\/cbc:ID>/);
  assert.match(ok.xml, /<cbc:TaxExemptionReason>Exempt: my own stated basis<\/cbc:TaxExemptionReason>/);
  assert.doesNotMatch(ok.xml, /VATEX-EU/); // no exemption code is invented
});
