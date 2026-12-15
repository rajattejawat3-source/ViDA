// Pro, first phase (src/pro.js): numbering, status, credit notes, the self-check, isolation between companies.
const test = require('node:test');
const assert = require('node:assert');
const os = require('node:os');
const path = require('node:path');
process.env.DB_PATH = path.join(os.tmpdir(), `pro-test-${process.pid}-${Date.now()}.db`);
const { db } = require('../src/db');
const pro = require('../src/pro');

const mkUser = (e) => Number(db.prepare("INSERT INTO users (email, pw, created) VALUES (?, 'x', 'now')").run(e).lastInsertRowid);
const A = mkUser('a@example.test'), B = mkUser('b@example.test');
const co = (u, extra) => pro.createCompany(u, { name: 'Acme Malta Ltd', country: 'MT', vatId: 'MT12345634', address: '1 Triq Test, Valletta, Malta', iban: 'MT84MALT011000012345MTLCAST001S', endpoint: '0230:MT12345634', ...extra });
// Posting needs a passed Peppol test on the current draft; this runs it first (a failed test is left for post to report).
const postT = (u, c, id) => { try { pro.peppolTest(u, c, id); } catch (e) { /* post reports what is wrong */ } return pro.post(u, c, id); };
const input = (n = 'Buyer Ltd') => ({ state: 'MT', sector: 'services', placeOfSupply: 'MT', customer: 'b2b', edit: {
  issueDate: '2026-12-10', supplyDate: '2026-12-10', dueDate: '2027-01-09', buyerRef: 'PO-1',
  buyer: { name: n, address: '2 Triq Buyer, Sliema, Malta', vatId: 'MT98765432', endpoint: '0230:MT98765432' },
  lines: [{ desc: 'Consulting', qty: 2, unit: 'hours', price: 100, kind: 'service' }] } });

test('a company belongs to its members only', () => {
  const c = co(A);
  assert.deepEqual(pro.listCompanies(A).map((x) => x.id), [c]);
  assert.deepEqual(pro.listCompanies(B), []);
  assert.throws(() => pro.list(B, c), /not found/);
  assert.throws(() => pro.saveDraft(B, c, input()), /not found/);
});

test('posting gives gap-free sequential numbers per company and document type', () => {
  const c1 = co(A), c2 = co(B);
  const nums = [1, 2, 3].map(() => postT(A, c1, pro.saveDraft(A, c1, input())).number);
  assert.deepEqual(nums, ['INV-00001', 'INV-00002', 'INV-00003']);
  assert.equal(postT(B, c2, pro.saveDraft(B, c2, input())).number, 'INV-00001');
});

test('a failed self-check posts nothing and uses no number', () => {
  const c = co(A);
  const bad = input(); bad.edit.buyer.endpoint = '';
  const d = pro.saveDraft(A, c, bad);
  assert.throws(() => postT(A, c, d), (e) => e.status === 422 && e.issues.some((i) => i.field === 'buyer.endpoint'));
  assert.equal(pro.get(A, c, d).status, 'draft');
  assert.equal(postT(A, c, pro.saveDraft(A, c, input())).number, 'INV-00001');
});

test('a posted invoice cannot be edited or deleted, by the API or the database', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  postT(A, c, id);
  assert.throws(() => pro.saveDraft(A, c, input('Other'), id), /credit note/);
  assert.throws(() => pro.discard(A, c, id), /credit note/);
  assert.throws(() => db.prepare("UPDATE pro_invoices SET gross = 1 WHERE id = ?").run(id), /cannot be changed/);
  assert.throws(() => db.prepare('DELETE FROM pro_invoices WHERE id = ?').run(id), /cannot be deleted/);
});

test('the file is Peppol BIS 3.0 and carries the number, the company IBAN and both addresses', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  const r = postT(A, c, id);
  const { xml } = pro.xml(A, c, id);
  assert.match(xml, /billing:3\.0<\/cbc:CustomizationID>/);
  assert.match(xml, /<cbc:ID>INV-00001<\/cbc:ID>/);
  assert.match(xml, /MT84MALT011000012345MTLCAST001S/);
  assert.match(xml, /schemeID="0230">MT12345634</);
  assert.equal(r.status, 'posted');
  assert.throws(() => pro.xml(A, c, pro.saveDraft(A, c, input())), /not posted/);
});

test('a credit note takes its own number, names the invoice and marks it credited, once', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  const inv = postT(A, c, id);
  const cn = pro.credit(A, c, id);
  assert.equal(cn.number, 'CN-00001');
  assert.equal(pro.get(A, c, id).status, 'credited');
  const { xml } = pro.xml(A, c, cn.id);
  assert.match(xml, /<CreditNote /);
  assert.match(xml, /<cbc:CreditNoteTypeCode>381</);
  assert.match(xml, new RegExp(`<cac:InvoiceDocumentReference>\\s*<cbc:ID>${inv.number}</cbc:ID>`));
  assert.throws(() => pro.credit(A, c, id), /already been credited/);
  assert.throws(() => pro.credit(A, c, cn.id), /Only a posted invoice/);
  assert.equal(pro.get(A, c, cn.id).originalId, id);
});

test('the log records who did what', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  postT(A, c, id); pro.credit(A, c, id);
  assert.deepEqual(pro.events(A, c).map((e) => e.action).reverse(), ['company.created', 'draft.created', 'peppol.test', 'invoice.posted', 'credit.posted', 'invoice.credited']);
});

// ---- batch VIES check ----
test('batch VIES: lists buyers, checks each once with a pause setting, keeps the history, marks unavailable separately', async () => {
  const c = co(A);
  const mk = (n, vat, k) => { const i = input(n); i.edit.buyer.vatId = vat; if (k) { i.placeOfSupply = 'DE'; i.edit.lines[0].kind = 'goods'; i.sector = 'wholesale'; } return i; };
  postT(A, c, pro.saveDraft(A, c, mk('Good Ltd', 'MT98765432')));
  postT(A, c, pro.saveDraft(A, c, mk('Good Ltd', 'MT98765432')));
  pro.saveDraft(A, c, mk('Draft Ltd', 'MT11111111'));
  pro.saveDraft(A, c, mk('Busy Ltd', 'MT22222222'));
  const before = pro.customers(A, c);
  assert.equal(before.customers.length, 3);
  assert.equal(before.customers.find((x) => x.vatId === 'MT98765432').invoices, 2);
  assert.ok(before.customers.every((x) => x.vies === null));
  const calls = [];
  pro._setVies({ pauseMs: 0, lookup: async (v) => { calls.push(v); if (v === 'MT22222222') throw new Error('VIES did not answer.'); return { vatId: v, valid: v === 'MT98765432', name: 'REG NAME', address: 'REG ADDR', requestDate: '2026-12-13+01:00' }; } });
  assert.deepEqual(pro.startViesBatch(A, c), { started: 3 });
  assert.throws(() => pro.startViesBatch(A, c), /already running/);
  assert.equal(pro.customers(A, c).running, true);
  await pro._wait(c);
  assert.equal(calls.length, 3);
  const after = pro.customers(A, c);
  assert.equal(after.running, false);
  const by = Object.fromEntries(after.customers.map((x) => [x.vatId, x.vies]));
  assert.equal(by.MT98765432.status, 'valid'); assert.equal(by.MT98765432.name, 'REG NAME');
  assert.equal(by.MT11111111.status, 'invalid');
  assert.equal(by.MT22222222.status, 'unavailable'); assert.match(by.MT22222222.error, /did not answer/);
  await pro.startViesBatch(A, c); await pro._wait(c);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM pro_vies WHERE company_id = ?').get(c).n, 6); // history is kept
});

test('batch VIES: another company\'s customers are not visible or checkable, and nothing to check is an error', () => {
  const c = co(A), o = co(B);
  assert.throws(() => pro.customers(B, c), /not found/);
  assert.throws(() => pro.startViesBatch(B, c), /not found/);
  assert.throws(() => pro.startViesBatch(B, o), /no customer VAT numbers/);
});

test('a customer with exempt (category K) invoices and no valid VIES result needs attention', async () => {
  const c = co(A);
  const i = { state: 'MT', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', edit: { issueDate: '2026-12-10', buyerRef: 'PO', buyer: { name: 'DE GmbH', address: 'Str 1, Berlin', vatId: 'DE136695976', endpoint: '9930:DE136695976' }, lines: [{ desc: 'Printer paper', qty: 1, unit: 'pcs', price: 100, kind: 'goods' }] } };
  const r = postT(A, c, pro.saveDraft(A, c, i));
  const cu = pro.customers(A, c).customers[0];
  assert.equal(cu.exemptInvoices, 1, JSON.stringify(r));
  assert.equal(cu.attention, true);
  pro._setVies({ pauseMs: 0, lookup: async (v) => ({ vatId: v, valid: true, name: 'X', address: 'Y', requestDate: 'd' }) });
  pro.startViesBatch(A, c); await pro._wait(c);
  assert.equal(pro.customers(A, c).customers[0].attention, false);
});

test('customer list: a well-formed number shows format ok with no message', () => {
  const c = co(A); const i = input('Good Ltd'); pro.saveDraft(A, c, i);
  const cu = pro.customers(A, c).customers[0];
  assert.equal(cu.format, 'ok'); assert.equal(cu.formatMessage, null);
});

// ---- ViDA 2030 flags ----
const VF = require('../src/vida-flags');
test('ViDA flags: each flag carries its rule, source type and check date from the timeline', () => {
  const f = VF.flags({ docType: 'invoice', issueDate: '2026-12-20', supplyDate: '2026-12-01', sellerCountry: 'MT', buyerCountry: 'DE', categories: ['K'], structured: true });
  assert.deepEqual(f.map((x) => x.rule), ['einvoice-definition-2030', 'invoice-rules-2030', 'dr-start']);
  f.forEach((x) => { assert.ok(x.source && x.source.type && x.source.url, x.rule); assert.match(x.checked, /^2026-/); });
  assert.equal(f[1].level, 'action'); assert.match(f[1].text, /19 days/);
  assert.equal(f[0].level, 'ok'); assert.equal(f[2].level, 'info');
});
test('ViDA flags: 10 days is on time; a domestic standard-rate invoice is not under the rule; credit notes get none', () => {
  assert.equal(VF.flags({ docType: 'invoice', issueDate: '2026-12-11', supplyDate: '2026-12-01', sellerCountry: 'MT', buyerCountry: 'DE', categories: ['K'], structured: true })[1].level, 'ok');
  const dom = VF.flags({ docType: 'invoice', issueDate: '2026-12-30', supplyDate: '2026-12-01', sellerCountry: 'MT', buyerCountry: 'MT', categories: ['S'], structured: true });
  assert.equal(dom.find((x) => x.rule === 'invoice-rules-2030').level, 'na');
  assert.ok(!dom.some((x) => x.rule === 'dr-start'));
  assert.deepEqual(VF.flags({ docType: 'credit' }), []);
});
test('ViDA flags: read from posted invoices of one company only', () => {
  const c = co(A);
  const i = { state: 'MT', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', edit: { issueDate: '2026-12-20', supplyDate: '2026-12-01', buyerRef: 'PO', buyer: { name: 'DE GmbH', address: 'Str 1, Berlin', vatId: 'DE136695976', endpoint: '9930:DE136695976' }, lines: [{ desc: 'Printer paper', qty: 1, unit: 'pcs', price: 100, kind: 'goods' }] } };
  postT(A, c, pro.saveDraft(A, c, i));
  pro.saveDraft(A, c, i);
  const r = pro.vidaFlags(A, c);
  assert.equal(r.items.length, 1); assert.equal(r.summary.action, 1);
  assert.ok(r.items[0].flags.some((x) => x.rule === 'invoice-rules-2030' && x.level === 'action'));
  assert.throws(() => pro.vidaFlags(B, c), /not found/);
});

// ---- EC Sales List draft ----
const SL = require('../src/sales-list');
const sale = (c, over) => {
  const i = { state: 'MT', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b', edit: { issueDate: '2026-11-20', supplyDate: '2026-11-20', buyerRef: 'PO', buyer: { name: 'DE GmbH', address: 'Str 1, Berlin', vatId: 'DE136695976', endpoint: '9930:DE136695976' }, lines: [{ desc: 'Printer paper', qty: 1, unit: 'pcs', price: 100, kind: 'goods' }] }, ...over };
  return postT(A, c, pro.saveDraft(A, c, i));
};
test('sales list: exempt goods per customer for the period; credit notes deducted; other periods and domestic left out', () => {
  const c = co(A);
  const a = sale(c), b = sale(c);
  sale(c, { edit: { ...{ issueDate: '2026-12-05', supplyDate: '2026-12-05', buyerRef: 'PO', buyer: { name: 'DE GmbH', address: 'Str 1, Berlin', vatId: 'DE136695976', endpoint: '9930:DE136695976' }, lines: [{ desc: 'Printer paper', qty: 1, unit: 'pcs', price: 50, kind: 'goods' }] } } });
  postT(A, c, pro.saveDraft(A, c, input())); // domestic services at 18%: not on the list
  const r = pro.salesList(A, c, '2026-11-01', '2026-11-30');
  assert.equal(r.draft.rows.length, 1);
  assert.equal(r.draft.rows[0].vatId, 'DE136695976'); assert.equal(r.draft.rows[0].goods, 200); assert.equal(r.draft.rows[0].services, 0);
  assert.deepEqual(r.draft.rows[0].documents, [a.number, b.number]);
  assert.equal(pro.salesList(A, c, '2026-12-01', '2026-12-31').draft.rows[0].goods, 50);
  pro.credit(A, c, a.id); // credit note is issued today (2026-12-13 or later): deducted in its own period
  const today = new Date().toISOString().slice(0, 10);
  assert.equal(pro.salesList(A, c, today, today).draft.rows[0].goods, -100);
  assert.throws(() => pro.salesList(B, c, '2026-11-01', '2026-11-30'), /not found/);
  assert.throws(() => pro.salesList(A, c, '2026-12-01', '2026-11-01'), /period/);
});
test('sales list: CSV is marked as a draft, totals add up, formula characters are neutralised', () => {
  const d = SL.build({ sellerCountry: 'MT', from: '2026-11-01', to: '2026-11-30', docs: [] });
  d.rows.push({ vatId: 'DE1', name: '=cmd', goods: 1.5, services: 2, documents: ['X'] }); d.totals = { goods: 1.5, services: 2 };
  const csv = SL.toCsv(d, { vatId: 'MT1' });
  assert.match(csv, /^# DRAFT, not a portal file/);
  assert.match(csv, /'=cmd/); assert.match(csv, /Total,1\.50,2\.00/);
});
test('sales list: a customer from the supplier\'s own state or a non-EUR amount is listed as left out, not counted', () => {
  const xml = (cur) => `<cac:TaxSubtotal><cbc:TaxableAmount currencyID="${cur}">10.00</cbc:TaxableAmount><cac:TaxCategory><cbc:ID>K</cbc:ID></cac:TaxCategory></cac:TaxSubtotal>`;
  const d = SL.build({ sellerCountry: 'MT', from: '2026-01-01', to: '2026-12-31', docs: [
    { docType: 'invoice', number: 'A', issueDate: '2026-05-01', buyerVat: 'MT98765432', xml: xml('EUR') },
    { docType: 'invoice', number: 'B', issueDate: '2026-05-01', buyerVat: 'DE136695976', xml: xml('USD') }] });
  assert.equal(d.rows.length, 0); assert.equal(d.excluded.length, 2);
});

// ---- Netherlands, and sample values that must never reach a real file ----
test('a Dutch company needs KvK or OIN, an order reference and an IBAN before it can post', () => {
  const nl = (extra) => pro.createCompany(A, { name: 'Acme B.V.', country: 'NL', vatId: 'NL004495445B01', address: 'Kade 1, Delft', iban: 'NL91ABNA0417164300', endpoint: '0106:12345678', ...extra });
  const inp = (ref) => ({ state: 'NL', sector: 'services', placeOfSupply: 'NL', customer: 'b2b', edit: { issueDate: '2026-12-10', supplyDate: '2026-12-10', dueDate: '2027-01-09', buyerRef: ref, buyer: { name: 'Klant B.V.', address: 'Markt 2, Gouda', vatId: 'NL123456789B01', endpoint: '9944:NL123456789B01', legalId: '0106:87654321' }, lines: [{ desc: 'Advies', qty: 1, unit: 'hours', price: 100, kind: 'services' }] } });
  const c0 = nl();
  assert.throws(() => postT(A, c0, pro.saveDraft(A, c0, inp('PO-1'))), (e) => e.issues.some((i) => i.field === 'seller.legalId'));
  const c1 = nl({ legalId: '0106:12345678' });
  assert.throws(() => postT(A, c1, pro.saveDraft(A, c1, inp(''))), (e) => e.issues.some((i) => i.field === 'buyerRef'));
  const r = postT(A, c1, pro.saveDraft(A, c1, inp('PO-1')));
  const { xml } = pro.xml(A, c1, r.id);
  assert.match(xml, /<cbc:BuyerReference>PO-1</); assert.doesNotMatch(xml, /PO-2026-0457/);
  assert.match(xml, /<cbc:CompanyID schemeID="0106">12345678</);
  const c2 = nl({ legalId: '0106:12345678', iban: '' });
  assert.throws(() => postT(A, c2, pro.saveDraft(A, c2, inp('PO-1'))), (e) => e.issues.some((i) => i.field === 'iban'));
});

// ---- Netherlands part 2: ICP draft and KOR ----
test('NL: the ICP draft shows its verified rules and lists what is not yet checked; Malta keeps its own text', () => {
  const nl = pro.createCompany(A, { name: 'Acme B.V.', country: 'NL', vatId: 'NL004495445B01', address: 'Kade 1, Delft', iban: 'NL91ABNA0417164300', endpoint: '0106:12345678', legalId: '0106:12345678' });
  const r = pro.salesList(A, nl, '2026-11-01', '2026-11-30');
  assert.match(r.profile.title, /opgaaf ICP/);
  assert.ok(r.profile.checked.some((t) => /within 1 month after the end of the period/.test(t) && /31 January of the next year/.test(t) && /Stcrt\. 2025, 15981/.test(t)));
  assert.ok(r.profile.checked.some((t) => /0% rate may not be applied/.test(t)));
  assert.ok(r.profile.notChecked.some((t) => /message schema/.test(t)) && !r.profile.notChecked.some((t) => /quarterly and yearly/.test(t)));
  assert.ok(!JSON.stringify(r.profile).match(/\b(82|165)\b/), 'VAT-return penalties must not appear for the ICP');
  const mt = pro.salesList(A, co(A), '2026-11-01', '2026-11-30');
  assert.match(mt.profile.title, /Malta/);
  assert.equal(pro.salesList(A, nl, '2026-11-01', '2026-11-30').profile.kor, undefined);
});
test('NL KOR company: posting is switched off with the reason, the ICP page says no zero-rated supplies and no ICP duty (as enacted)', () => {
  const k = pro.createCompany(A, { name: 'Klein B.V.', country: 'NL', vatId: 'NL004495445B01', address: 'Kade 1, Delft', iban: 'NL91ABNA0417164300', endpoint: '0106:12345678', legalId: '0106:12345678', kor: true });
  assert.equal(pro.listCompanies(A).find((x) => x.id === k).kor, 1);
  const inp = { state: 'NL', sector: 'services', placeOfSupply: 'NL', customer: 'b2b', edit: { issueDate: '2026-12-10', supplyDate: '2026-12-10', dueDate: '2027-01-09', buyerRef: 'PO', buyer: { name: 'K', address: 'x, y', vatId: 'NL123456789B01', endpoint: '9944:NL123456789B01', legalId: '0106:87654321' }, lines: [{ desc: 'Advies', qty: 1, unit: 'hours', price: 100, kind: 'services' }] } };
  assert.throws(() => postT(A, k, pro.saveDraft(A, k, inp)), (e) => e.status === 422 && /small business scheme/.test(e.message));
  assert.match(pro.salesList(A, k, '2026-11-01', '2026-11-30').profile.kor, /art\. 25b\(2\)/);
  // KOR cannot be set for another country
  const mtId = pro.createCompany(A, { name: 'X', country: 'MT', vatId: 'MT1', address: 'a', kor: true });
  assert.equal(pro.listCompanies(A).find((x) => x.id === mtId).kor, 0);
});

test('NL: a service counts in the period it was performed, goods in the period of the invoice date', () => {
  const xml = (cat) => `<cac:TaxSubtotal><cbc:TaxableAmount currencyID="EUR">100.00</cbc:TaxableAmount><cac:TaxCategory><cbc:ID>${cat}</cbc:ID></cac:TaxCategory></cac:TaxSubtotal>`;
  const docs = [
    { docType: 'invoice', number: 'S1', issueDate: '2026-12-03', supplyDate: '2026-11-28', buyerVat: 'DE136695976', xml: xml('AE') },
    { docType: 'invoice', number: 'G1', issueDate: '2026-12-03', supplyDate: '2026-11-28', buyerVat: 'DE136695976', xml: xml('K') }];
  const nov = SL.build({ sellerCountry: 'NL', from: '2026-11-01', to: '2026-11-30', docs, servicesBySupplyDate: true });
  assert.equal(nov.totals.services, 100); assert.equal(nov.totals.goods, 0);
  const dec = SL.build({ sellerCountry: 'NL', from: '2026-12-01', to: '2026-12-31', docs, servicesBySupplyDate: true });
  assert.equal(dec.totals.services, 0); assert.equal(dec.totals.goods, 100);
  assert.equal(SL.build({ sellerCountry: 'MT', from: '2026-11-01', to: '2026-11-30', docs }).totals.services, 0);
});

test('company details can be edited; country and prefixes lock once something is posted', () => {
  const c = co(A, { invoicePrefix: 'AA-' });
  const before = pro.companyDetails(A, c);
  assert.equal(before.locked, false);
  pro.updateCompany(A, c, { ...before, name: 'Acme Malta Holdings Ltd', country: 'NL', invoicePrefix: 'BB-' });
  const mid = pro.companyDetails(A, c);
  assert.equal(mid.name, 'Acme Malta Holdings Ltd');
  assert.equal(mid.country, 'NL');
  assert.equal(mid.invoicePrefix, 'BB-');
  pro.updateCompany(A, c, { ...mid, country: 'MT', invoicePrefix: 'INV-' });
  const id = pro.saveDraft(A, c, input());
  const posted = postT(A, c, id);
  assert.match(posted.number, /^INV-/);
  const now = pro.companyDetails(A, c);
  assert.equal(now.locked, true);
  pro.updateCompany(A, c, { ...now, name: 'Renamed Ltd', country: 'NL', invoicePrefix: 'ZZ-', address: '9 Triq New, Mdina, Malta' });
  const after = pro.companyDetails(A, c);
  assert.equal(after.name, 'Renamed Ltd');
  assert.equal(after.address, '9 Triq New, Mdina, Malta');
  assert.equal(after.country, 'MT');
  assert.equal(after.invoicePrefix, 'INV-');
  assert.ok(pro.events(A, c).some((e) => e.action === 'company.updated'));
  assert.throws(() => pro.updateCompany(B, c, { ...after }), /not found/);
  assert.throws(() => pro.updateCompany(A, c, { ...after, name: '' }), /Enter the company/);
});

test('posting needs a passed Peppol test on the current content and company details', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  assert.throws(() => pro.post(A, c, id), (e) => e.status === 422 && e.needsTest === true);
  const t = pro.peppolTest(A, c, id);
  assert.equal(t.passed, true, JSON.stringify(t.issues));
  // any change to the draft means testing again
  const i2 = input(); i2.edit.lines[0].price = 150;
  pro.saveDraft(A, c, i2, id);
  assert.throws(() => pro.post(A, c, id), (e) => e.needsTest === true);
  assert.equal(pro.peppolTest(A, c, id).passed, true);
  // so does a change to the company details
  pro.updateCompany(A, c, { ...pro.companyDetails(A, c), address: '5 Triq Other, Mdina, Malta' });
  assert.throws(() => pro.post(A, c, id), (e) => e.needsTest === true);
  pro.peppolTest(A, c, id);
  assert.match(pro.post(A, c, id).number, /^INV-/);
});

test('the Peppol test fails without the customer’s Peppol address and on warnings, and says why', () => {
  const c = co(A);
  const i = input(); i.edit.buyer.endpoint = '';
  const id = pro.saveDraft(A, c, i);
  const t = pro.peppolTest(A, c, id);
  assert.equal(t.passed, false);
  assert.ok(t.issues.some((x) => x.field === 'buyer.endpoint'));
  assert.throws(() => pro.post(A, c, id), (e) => e.status === 422);
  assert.throws(() => pro.peppolTest(B, c, id), /not found/);
});

test('VAT-exempt lines: posted with no VAT only with the user’s own reason; not in the EC Sales List', () => {
  const c = co(A);
  const mk = (reason) => { const i = input(); i.edit.exemptReason = reason; i.edit.lines = [{ desc: 'Training course', qty: 1, unit: 'item', price: 500, kind: 'exemptservices' }]; return i; };
  const d1 = pro.saveDraft(A, c, mk(''));
  assert.throws(() => postT(A, c, d1), (e) => e.status === 422 && e.issues.some((i) => i.field === 'exemptReason'));
  const d2 = pro.saveDraft(A, c, mk('Exempt: own wording and basis'));
  assert.equal(pro.peppolTest(A, c, d2).passed, true);
  const posted = pro.post(A, c, d2);
  const xml = pro.xml(A, c, d2).xml;
  assert.match(xml, /<cbc:ID>E<\/cbc:ID>/);
  assert.match(xml, /<cbc:TaxExemptionReason>Exempt: own wording and basis<\/cbc:TaxExemptionReason>/);
  assert.equal(pro.get(A, c, d2).vat, 0);
  assert.equal(pro.get(A, c, d2).gross, pro.get(A, c, d2).net);
  assert.equal(pro.salesList(A, c, '2026-12-01', '2026-12-31').draft.rows.length, 0);
  assert.match(pro.credit(A, c, d2).number, /^CN-/); // the credit note keeps the exempt treatment
  assert.ok(posted.number);
});
