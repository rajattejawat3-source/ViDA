const test = require('node:test');
const assert = require('node:assert');
const { assess } = require('../src/engine');
const { cleanEdit } = require('../src/invoice-edit');
const { checkVatId, normalise } = require('../src/vatnum');
const ED = require('../public/editor.js');
const { edCount } = require('../public/render.js');

const base = { state: 'NL', sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b' };

test('editor: lines replace the description, with quantities, prices and per-line rates; totals follow', () => {
  const r = assess({ ...base, description: 'hotel stay', edit: { lines: [{ desc: 'books', qty: '3', unit: 'pcs', price: '12,50' }, { desc: 'Toner', qty: 2, price: 40 }] } });
  assert.deepStrictEqual(r.invoice.lines.map((l) => [l.desc, l.qty, l.unit, l.price, l.rate, l.net]), [['books', 3, 'pcs', 12.5, 9, 37.5], ['Toner', 2, 'item', 40, 21, 80]]);
  assert.strictEqual(r.invoice.net, 117.5);
  assert.strictEqual(r.invoice.vat, 20.18); // 3.38 + 16.80
  assert.strictEqual(r.invoice.gross, 137.68);
  assert.strictEqual(r.product.input, 'books, Toner');
  assert.strictEqual(r.invoice.edited, true);
});

test('editor: header and parties replace the sample; empty fields keep it; no edit means no check', () => {
  const plain = assess(base);
  assert.strictEqual(plain.check, null);
  assert.ok(!plain.invoice.edited);
  const r = assess({ ...base, edit: { number: 'F-7', issueDate: '2026-12-01', seller: { name: 'Acme B.V.', address: 'Kade 1, Delft', vatId: 'nl 004.495.445.b01' } } });
  assert.strictEqual(r.invoice.number, 'F-7');
  assert.strictEqual(r.invoice.issueDate, '2026-12-01');
  assert.strictEqual(r.invoice.supplyDate, plain.invoice.supplyDate);
  assert.strictEqual(r.invoice.seller.name, 'Acme B.V.');
  assert.strictEqual(r.invoice.buyer.name, plain.invoice.buyer.name);
  assert.strictEqual(r.invoice.lines.length, plain.invoice.lines.length);
});

test('editor: bad input is reported, never thrown, and escaped in the UBL', () => {
  const r = assess({ ...base, edit: { number: '<x>&', dueDate: '2026-02-30', lines: [{ desc: 'Paper', qty: 'abc', price: '-5', unit: '__proto__' }] } });
  const fields = r.check.issues.filter((i) => i.level === 'error').map((i) => i.field);
  for (const f of ['dueDate', 'lines[0].qty', 'lines[0].price']) assert.ok(fields.includes(f), f);
  assert.ok(r.xml.includes('<cbc:ID>&lt;x&gt;&amp;</cbc:ID>'));
  assert.ok(r.xml.includes('unitCode="C62"'));
  assert.ok(!r.xml.includes('<x>'));
  assert.strictEqual(cleanEdit({ lines: new Array(50).fill({ desc: 'a' }) }).lines.length, 20);
  assert.strictEqual(cleanEdit({}), null);
  assert.strictEqual(cleanEdit('nope'), null);
});

test('editor checks: missing fields, the customer VAT number under the reverse charge, dates, prefixes', () => {
  const rc = assess({ ...base, placeOfSupply: 'DE', edit: { seller: { name: 'A', address: 'B', vatId: '' }, buyer: { name: 'C', address: 'D', vatId: '' } } });
  const msg = (r, f) => r.check.issues.filter((i) => i.field === f);
  assert.strictEqual(msg(rc, 'seller.vatId')[0].level, 'error');
  assert.strictEqual(msg(rc, 'buyer.vatId')[0].level, 'error');
  const dom = assess({ ...base, edit: { buyer: { name: 'C', address: 'D', vatId: '' }, issueDate: '2026-12-10', dueDate: '2026-12-01' } });
  assert.strictEqual(msg(dom, 'buyer.vatId')[0].level, 'warning');
  assert.strictEqual(msg(dom, 'dueDate')[0].level, 'warning');
  const pre = assess({ ...base, edit: { seller: { name: 'A', address: 'B', vatId: 'DE123456789' } } });
  assert.ok(msg(pre, 'seller.vatId').some((i) => /starts with DE, but the member state chosen is Netherlands \(NL\)/.test(i.message)));
  const b2c = assess({ ...base, sector: 'retail', customer: 'b2c', edit: { buyer: { name: 'J. Doe', address: '', vatId: '' } } });
  assert.strictEqual(b2c.invoice.buyer.vatId, null);
  assert.ok(!msg(b2c, 'buyer').length, 'a consumer needs no address check here');
});

test('VAT number format check: normalising, prefixes, Greece and the not-yet-checked state', () => {
  assert.strictEqual(normalise(' nl 004.495-445 b01 '), 'NL004495445B01');
  assert.strictEqual(checkVatId('').status, 'empty');
  assert.strictEqual(checkVatId('XX123').status, 'invalid');
  assert.strictEqual(checkVatId('GR123456789').status, 'invalid');
  assert.strictEqual(checkVatId('GR123456789').prefix, 'EL');
  assert.strictEqual(checkVatId('DE12$4').status, 'invalid');
  assert.ok(['ok', 'unchecked', 'invalid'].includes(checkVatId('DE123456789').status));
});

test('editor UI helpers: edit object, sample round trip, issue list and VAT status are escaped', () => {
  assert.strictEqual(ED.editFrom({}, [{ desc: ' ' }]), null);
  const e = ED.editFrom({ number: ' 1 ', 'buyer.vatId': 'DE1' }, [{ desc: 'a', qty: 2, unit: 'pcs', price: '3' }, { desc: '' }]);
  assert.strictEqual(e.number, '1');
  assert.strictEqual(e.buyer.vatId, 'DE1');
  assert.deepStrictEqual(e.lines, [{ desc: 'a', qty: '2', unit: 'pcs', price: '3', kind: '' }]);
  const r = assess(base);
  const v = ED.valuesFrom(r.invoice);
  const again = assess({ ...base, edit: ED.editFrom(v.values, v.lines) });
  assert.strictEqual(again.invoice.gross, r.invoice.gross);
  assert.strictEqual(again.invoice.number, r.invoice.number);
  assert.ok(ED.issuesHtml({ issues: [{ level: 'warning', message: '<b>' }, { level: 'error', message: 'e' }] }).indexOf('ed-error') < ED.issuesHtml({ issues: [{ level: 'warning', message: '<b>' }, { level: 'error', message: 'e' }] }).indexOf('ed-warning'));
  assert.ok(!ED.issuesHtml({ issues: [{ level: 'error', message: '<b>' }] }).includes('<b>'));
  assert.ok(ED.vatStatusHtml({ status: 'ok' }, { vatId: 'X', valid: true, name: '<i>' }).includes('&lt;i&gt;'));
  assert.ok(ED.vatStatusHtml(null, { vatId: 'X', valid: false, requestDate: '2026-12-08T10:00' }).includes('not valid'));
  assert.strictEqual(edCount([{ level: 'error' }, { level: 'error' }, { level: 'warning' }]), '2 fields missing or wrong, 1 to check.');
});

test('server: /api/vies exists behind sign-in with its own limit; /api/assess passes the edit', () => {
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'server.js'), 'utf8');
  assert.ok(src.includes("app.post('/api/vies', auth, viesLimit,"));
  assert.ok(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'src', 'vies.js'), 'utf8').includes('rest-api/check-vat-number'));
  assert.ok(/edit: b\.edit && typeof b\.edit === 'object'/.test(src));
});

test('VAT number formats: all 28 VIES prefixes have a Growth-cleared format (docs/vat-number-formats-verified.md)', () => {
  const { FORMATS, PREFIX } = require('../src/vatnum');
  const doc = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'docs', 'vat-number-formats-verified.md'), 'utf8');
  assert.strictEqual(PREFIX.length, 28);
  assert.deepStrictEqual(Object.keys(FORMATS).sort(), PREFIX.slice().sort());
  for (const [p, f] of Object.entries(FORMATS)) { assert.strictEqual(f.check, `VF-${p}`); assert.ok(doc.includes(`${p}: { re: ${f.re}`), p); }
  const ok = ['ATU12345678', 'BE0123456789', 'DE123456789', 'EL123456789', 'FRAB123456789', 'NL004495445B01', 'ES12345678Z', 'ESA1234567B', 'IE1234567WA', 'RO12', 'XIGD123', 'SE123456789012'];
  const bad = ['ATU1234567', 'BE2123456789', 'DE1234567890', 'ES123456789', 'RO1', 'SE12345678901', 'CY123456789'];
  ok.forEach((x) => assert.strictEqual(checkVatId(x).status, 'ok', x));
  bad.forEach((x) => assert.strictEqual(checkVatId(x).status, 'invalid', x));
});
