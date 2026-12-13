// Week 1 of the Manual plan: credit notes and the Peppol-ready file (docs/peppol-bis-check.md).
const test = require('node:test');
const assert = require('node:assert');
const { assess } = require('../src/engine');
const { cleanEdit, parseEndpoint, PEPPOL } = require('../src/invoice-edit');
const ED = require('../public/editor.js');

const base = { state: 'NL', sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b' };
const parties = { seller: { name: 'Acme B.V.', address: 'Kade 1, Delft', vatId: 'NL004495445B01', endpoint: '0106:12345678', legalId: '0106:12345678' }, buyer: { name: 'Klant B.V.', address: 'Markt 2, Gouda', vatId: 'NL123456789B01', endpoint: '9944:NL123456789B01', legalId: '0106:87654321' } };

// Element names directly under the root, in order.
const topLevel = (xml) => {
  const body = xml.replace(/<!--[^]*?-->/g, '').replace(/<\?xml[^>]*\?>/, '');
  const out = []; let depth = 0;
  for (const m of body.matchAll(/<(\/?)([\w:]+)[^>]*?(\/?)>/g)) {
    if (m[1]) depth--; else { if (depth === 1) out.push(m[2]); if (!m[3]) depth++; }
  }
  return out;
};
// Every opening tag is closed in order.
const balanced = (xml) => {
  const stack = [];
  for (const m of xml.replace(/<!--[^]*?-->/g, '').replace(/<\?xml[^>]*\?>/, '').matchAll(/<(\/?)([\w:]+)[^>]*?(\/?)>/g)) {
    if (m[3]) continue;
    if (m[1]) { if (stack.pop() !== m[2]) return false; } else stack.push(m[2]);
  }
  return stack.length === 0;
};

test('the default file is unchanged: EN 16931 invoice, type 380, no Peppol identifiers', () => {
  const r = assess(base);
  assert.ok(r.xml.includes('<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"'));
  assert.ok(r.xml.includes('<cbc:CustomizationID>urn:cen.eu:en16931:2017</cbc:CustomizationID>'));
  assert.ok(!r.xml.includes('ProfileID') && !r.xml.includes('EndpointID') && !r.xml.includes('BillingReference'));
  assert.ok(r.xml.includes('<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>') && r.xml.includes('<cbc:DueDate>'));
  assert.strictEqual(r.invoice.docType, 'invoice');
  assert.ok(balanced(r.xml));
});

test('credit note: CreditNote document, type 381, preceding invoice, credited quantities, due date under payment means', () => {
  const r = assess({ ...base, edit: { docType: 'credit', number: 'CN-1', original: { number: 'INV-9', issueDate: '2026-11-02' }, lines: [{ desc: 'Toner', qty: 2, price: 40 }] } });
  const x = r.xml;
  assert.strictEqual(r.invoice.typeCode, 381);
  assert.ok(x.includes('<CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2"') && x.trim().endsWith('</CreditNote>'));
  assert.ok(x.includes('<cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>'));
  assert.ok(x.includes('<cac:CreditNoteLine>') && x.includes('<cbc:CreditedQuantity unitCode="C62">2</cbc:CreditedQuantity>'));
  assert.ok(!x.includes('InvoiceLine') && !x.includes('InvoicedQuantity') && !x.includes('<cbc:DueDate>'));
  assert.ok(/<cac:BillingReference>\s*<cac:InvoiceDocumentReference>\s*<cbc:ID>INV-9<\/cbc:ID>[^\n]*\n\s*<cbc:IssueDate>2026-11-02<\/cbc:IssueDate>/.test(x));
  assert.ok(/<cbc:PaymentMeansCode>58<\/cbc:PaymentMeansCode>[^\n]*\n\s*<cbc:PaymentDueDate>2026-12-16<\/cbc:PaymentDueDate>/.test(x));
  assert.ok(balanced(x));
  // Order of the top-level elements follows the Peppol credit note tree (docs.peppol.eu, 9 December 2026).
  assert.deepStrictEqual(topLevel(x), ['cbc:CustomizationID', 'cbc:ID', 'cbc:IssueDate', 'cbc:CreditNoteTypeCode', 'cbc:DocumentCurrencyCode', 'cbc:BuyerReference', 'cac:BillingReference',
    'cac:AccountingSupplierParty', 'cac:AccountingCustomerParty', 'cac:Delivery', 'cac:PaymentMeans', 'cac:TaxTotal', 'cac:LegalMonetaryTotal', 'cac:CreditNoteLine']);
  assert.ok(!r.check.issues.some((i) => i.field === 'original.number'));
});

test('credit note without the corrected invoice: a warning, not an error', () => {
  const r = assess({ ...base, edit: { docType: 'credit' } });
  const w = r.check.issues.find((i) => i.field === 'original.number');
  assert.strictEqual(w.level, 'warning');
  assert.ok(w.message.includes('BT-25'));
  assert.ok(!r.xml.includes('BillingReference'));
});

test('Peppol file: BIS Billing 3.0 identifiers and both electronic addresses', () => {
  const r = assess({ ...base, edit: { format: 'peppol', buyerRef: 'PO-1', ...parties } });
  const x = r.xml;
  assert.ok(x.includes(`<cbc:CustomizationID>${PEPPOL.customization}</cbc:CustomizationID>`));
  assert.strictEqual(PEPPOL.customization, 'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0');
  assert.ok(x.includes('<cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>'));
  assert.ok(/<cac:AccountingSupplierParty>[^]*?<cac:Party>\s*<cbc:EndpointID schemeID="0106">12345678<\/cbc:EndpointID>/.test(x));
  assert.ok(/<cac:AccountingCustomerParty>[^]*?<cac:Party>\s*<cbc:EndpointID schemeID="9944">NL123456789B01<\/cbc:EndpointID>/.test(x));
  assert.deepStrictEqual(topLevel(x).slice(0, 3), ['cbc:CustomizationID', 'cbc:ProfileID', 'cbc:ID']);
  assert.ok(!r.check.issues.some((i) => /Peppol/.test(i.message)));
  assert.ok(balanced(x));
  // a Peppol credit note
  const c = assess({ ...base, edit: { format: 'peppol', docType: 'credit', original: { number: 'INV-9' }, ...parties } });
  assert.ok(c.xml.includes('<CreditNote ') && c.xml.includes('<cbc:ProfileID>') && balanced(c.xml));
});

test('Peppol file: missing, malformed and unknown-scheme addresses are errors (R020, R010, CL008)', () => {
  const miss = assess({ ...base, edit: { format: 'peppol', seller: { ...parties.seller, endpoint: '' }, buyer: { ...parties.buyer, endpoint: '' } } }).check.issues;
  assert.ok(miss.some((i) => i.level === 'error' && i.field === 'seller.endpoint' && i.message.includes('PEPPOL-EN16931-R020')));
  assert.ok(miss.some((i) => i.level === 'error' && i.field === 'buyer.endpoint' && i.message.includes('PEPPOL-EN16931-R010')));
  const bad = assess({ ...base, edit: { format: 'peppol', seller: { ...parties.seller, endpoint: 'NL123' }, buyer: { ...parties.buyer, endpoint: '1234:abc' } } }).check.issues;
  assert.ok(bad.some((i) => i.field === 'seller.endpoint' && i.message.includes('four-digit scheme')));
  assert.ok(bad.some((i) => i.field === 'buyer.endpoint' && i.message.includes('PEPPOL-EN16931-CL008')));
  // without the Peppol format, no electronic address is asked for
  assert.ok(!assess({ ...base, edit: { number: 'X' } }).check.issues.some((i) => /endpoint/.test(i.field)));
  assert.deepStrictEqual(parseEndpoint(' 0208:0123456789 '), { scheme: '0208', id: '0123456789' });
  assert.strictEqual(parseEndpoint('0208: 01'), null);
  assert.strictEqual(new Set(PEPPOL.eas).size, PEPPOL.eas.length);
});

test('cleanEdit: document type, format and corrected invoice are read safely', () => {
  const e = cleanEdit({ docType: 'x', format: 'y', original: { number: ' INV-1 ', issueDate: '2026-02-30' } });
  assert.strictEqual(e.docType, 'invoice');
  assert.strictEqual(e.format, 'en16931');
  assert.strictEqual(e.original.number, 'INV-1');
  assert.strictEqual(e.original.issueDate, null);
  assert.ok(e.bad.some((b) => b.field === 'original.issueDate'));
  assert.strictEqual(cleanEdit({ docType: 'invoice', format: 'en16931' }), null, 'the defaults alone are not an edit');
  assert.ok(cleanEdit({ docType: 'credit' }));
  // XML-special characters in the address are escaped; an empty street is left out (PEPPOL-EN16931-R008)
  const r = assess({ ...base, edit: { format: 'peppol', seller: { ...parties.seller, endpoint: '0106:<1&2>' }, buyer: { ...parties.buyer, address: '' } } });
  assert.ok(r.xml.includes('&lt;1&amp;2&gt;') && !r.xml.includes('<cbc:StreetName></cbc:StreetName>'));
});

test('editor: the new fields round-trip through editFrom and valuesFrom', () => {
  const values = { docType: 'credit', format: 'peppol', number: 'CN-2', buyerRef: 'PO-77', 'original.number': 'INV-5', 'original.issueDate': '2026-10-01', 'seller.endpoint': '0208:0123456789', 'buyer.endpoint': '9925:BE0123456789' };
  const e = ED.editFrom(values, []);
  assert.deepStrictEqual([e.docType, e.format, e.buyerRef, e.original, e.seller.endpoint], ['credit', 'peppol', 'PO-77', { number: 'INV-5', issueDate: '2026-10-01' }, '0208:0123456789']);
  const r = assess({ ...base, edit: e });
  assert.ok(r.xml.includes('<cbc:BuyerReference>PO-77</cbc:BuyerReference>'));
  const v = ED.valuesFrom(r.invoice);
  for (const k of Object.keys(values)) assert.strictEqual(v.values[k], values[k], k);
  assert.strictEqual(ED.editFrom({ docType: '', format: '' }, []), null);
});

test('page strings: credit note and Peppol wording are in render.js and the editor form', () => {
  const fs = require('node:fs');
  const js = fs.readFileSync(require.resolve('../public/render.js'), 'utf8');
  for (const s of ["'CREDIT NOTE'", 'Corrects invoice', 'Peppol-ready', 'not been run through the official Peppol validator', 'id="xml-dl"', "inv.typeCode || 380"]) assert.ok(js.includes(s), s);
  const html = fs.readFileSync(require.resolve('../public/index.html'), 'utf8');
  for (const s of ['data-f="docType"', 'data-f="format"', 'data-f="original.number"', 'data-f="seller.endpoint"', 'data-f="buyer.endpoint"', 'data-f="buyerRef"', 'id="ed-original"']) assert.ok(html.includes(s), s);
  for (const k of ED.FIELDS) assert.ok(html.includes(`data-f="${k}"`), k);
});

test('Peppol file: an order reference must be entered, so the sample reference never reaches a real file (R003)', () => {
  const iss = assess({ ...base, edit: { format: 'peppol', ...parties } }).check.issues;
  assert.ok(iss.some((i) => i.level === 'error' && i.field === 'buyerRef' && i.message.includes('R003')));
  assert.ok(!assess({ ...base, edit: { format: 'peppol', buyerRef: 'PO-7', ...parties } }).check.issues.some((i) => i.field === 'buyerRef'));
});

test('Netherlands: KvK or OIN for a Dutch supplier is an error, for a Dutch customer a warning; the file carries them as CompanyID', () => {
  const ed = { format: 'peppol', buyerRef: 'PO-1', ...parties };
  const ok = assess({ ...base, edit: ed });
  assert.ok(!ok.check.issues.some((i) => /legalId/.test(i.field)));
  assert.ok(/<cbc:CompanyID schemeID="0106">12345678<\/cbc:CompanyID>/.test(ok.xml) && /<cbc:CompanyID schemeID="0106">87654321<\/cbc:CompanyID>/.test(ok.xml));
  const none = assess({ ...base, edit: { ...ed, seller: { ...parties.seller, legalId: '' }, buyer: { ...parties.buyer, legalId: '' } } }).check.issues;
  assert.ok(none.some((i) => i.level === 'error' && i.field === 'seller.legalId' && i.message.includes('BR-NL-1')));
  assert.ok(none.some((i) => i.level === 'warning' && i.field === 'buyer.legalId' && i.message.includes('BR-NL-10')));
  const wrong = assess({ ...base, edit: { ...ed, seller: { ...parties.seller, legalId: '0088:123' } } }).check.issues;
  assert.ok(wrong.some((i) => i.field === 'seller.legalId'));
  // not applied outside the Netherlands
  const de = assess({ state: 'DE', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', edit: { ...ed, seller: { ...parties.seller, legalId: '' }, buyer: { ...parties.buyer, vatId: 'DE136695976' } } }).check.issues;
  assert.ok(!de.some((i) => /legalId/.test(i.field)));
});
