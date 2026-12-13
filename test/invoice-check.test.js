// Invoice checker v1 (src/invoice-check.js): reads UBL text, nothing stored. Round trip with the guide's own files, plus mutations.
const test = require('node:test');
const assert = require('node:assert');
const { assess } = require('../src/engine');
const { check, parseXml } = require('../src/invoice-check');

const parties = { seller: { name: 'Acme B.V.', address: 'Kade 1, Delft', vatId: 'NL004495445B01', endpoint: '0106:12345678', legalId: '0106:12345678' }, buyer: { name: 'Klant B.V.', address: 'Markt 2, Gouda', vatId: 'NL123456789B01', endpoint: '9944:NL123456789B01', legalId: '0106:87654321' } };
const mk = (extra, sel) => assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b', ...sel, edit: { format: 'peppol', buyerRef: 'PO-1', number: 'INV-1', ...parties, ...extra } }).xml;
const errs = (r) => r.issues.filter((i) => i.level === 'error');

test('the guide\'s own Peppol invoice and credit note pass with no errors', () => {
  const r = check(mk());
  assert.equal(r.ok, true); assert.deepEqual(errs(r), [], JSON.stringify(r.issues));
  assert.equal(r.summary.format, 'Peppol BIS Billing 3.0'); assert.equal(r.summary.number, 'INV-1'); assert.equal(r.summary.seller.country, 'NL');
  const c = check(mk({ docType: 'credit', original: { number: 'INV-0', issueDate: '2026-11-01' } }));
  assert.deepEqual(errs(c), [], JSON.stringify(c.issues)); assert.equal(c.summary.type, 'Credit note');
});
test('an intra-Community invoice (category K) passes', () => {
  const k = check(assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', edit: { format: 'peppol', buyerRef: 'PO', number: 'I2', seller: parties.seller, buyer: { name: 'Bauer GmbH', address: 'Str 1, Berlin', vatId: 'DE136695976', endpoint: '9930:DE136695976' } } }).xml);
  assert.deepEqual(errs(k), [], JSON.stringify(k.issues)); assert.ok(k.summary.categories.includes('K'));
});
test('missing and broken content is reported in plain words', () => {
  const x = mk();
  const nonum = check(x.replace(/<cbc:ID>INV-1<\/cbc:ID>/, ''));
  assert.ok(errs(nonum).some((i) => i.field === 'ID'));
  const badvat = check(x.replace('NL004495445B01', 'NL123'));
  assert.ok(errs(badvat).some((i) => i.field === 'seller.vatId'));
  const total = check(x.replace(/(<cbc:TaxInclusiveAmount currencyID="[A-Z]+">)[\d.]+/, '$1999.00'));
  assert.ok(errs(total).some((i) => i.field === 'TaxInclusiveAmount' && /states 999\.00/.test(i.message)));
  const noref = check(x.replace(/<cbc:BuyerReference>[^<]*<\/cbc:BuyerReference>/, ''));
  assert.ok(errs(noref).some((i) => /R003/.test(i.message)));
  const noleg = check(x.replace(/<cbc:CompanyID schemeID="0106">12345678<\/cbc:CompanyID>/, ''));
  assert.ok(errs(noleg).some((i) => i.field === 'seller.legalId' && /BR-NL-1/.test(i.message)));
  const rate = check(x.replace(/<cbc:Percent>21<\/cbc:Percent>/, '<cbc:Percent>9</cbc:Percent>'));
  assert.ok(errs(rate).length);
});
test('the reader refuses what it should: DTDs, non-XML, other roots, CII, oversize, crooked tags', () => {
  assert.match(check('<?xml version="1.0"?><!DOCTYPE x [<!ENTITY a "b">]><Invoice/>').error, /DTD/);
  assert.match(check('hello').error, /XML/);
  assert.match(check('<html><body/></html>').error, /not a UBL/);
  assert.match(check('<rsm:CrossIndustryInvoice xmlns:rsm="x"/>').error, /CII/);
  assert.match(check('<Invoice><a></Invoice>').error, /not well formed/);
  assert.match(check(' ').error, /Nothing to check/);
  assert.match(check('<a>' + 'x'.repeat(3 * 1024 * 1024) + '</a>').error, /2 MB/);
  assert.equal(parseXml('<a xmlns:x="u"><x:b k="1&amp;2">t&lt;</x:b></a>').children[0].attrs.k, '1&2');
});
test('an unknown specification identifier gets a warning, not a Peppol check', () => {
  const r = check(mk().replace(/<cbc:CustomizationID>[^<]*</, '<cbc:CustomizationID>urn:example:other<'));
  assert.ok(r.issues.some((i) => i.level === 'warning' && i.field === 'CustomizationID'));
  assert.ok(!r.issues.some((i) => /Peppol:/.test(i.message)));
});
