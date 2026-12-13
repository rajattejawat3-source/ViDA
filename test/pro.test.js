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
  const nums = [1, 2, 3].map(() => pro.post(A, c1, pro.saveDraft(A, c1, input())).number);
  assert.deepEqual(nums, ['INV-00001', 'INV-00002', 'INV-00003']);
  assert.equal(pro.post(B, c2, pro.saveDraft(B, c2, input())).number, 'INV-00001');
});

test('a failed self-check posts nothing and uses no number', () => {
  const c = co(A);
  const bad = input(); bad.edit.buyer.endpoint = '';
  const d = pro.saveDraft(A, c, bad);
  assert.throws(() => pro.post(A, c, d), (e) => e.status === 422 && e.issues.some((i) => i.field === 'buyer.endpoint'));
  assert.equal(pro.get(A, c, d).status, 'draft');
  assert.equal(pro.post(A, c, pro.saveDraft(A, c, input())).number, 'INV-00001');
});

test('a posted invoice cannot be edited or deleted, by the API or the database', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  pro.post(A, c, id);
  assert.throws(() => pro.saveDraft(A, c, input('Other'), id), /credit note/);
  assert.throws(() => pro.discard(A, c, id), /credit note/);
  assert.throws(() => db.prepare("UPDATE pro_invoices SET gross = 1 WHERE id = ?").run(id), /cannot be changed/);
  assert.throws(() => db.prepare('DELETE FROM pro_invoices WHERE id = ?').run(id), /cannot be deleted/);
});

test('the file is Peppol BIS 3.0 and carries the number, the company IBAN and both addresses', () => {
  const c = co(A);
  const id = pro.saveDraft(A, c, input());
  const r = pro.post(A, c, id);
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
  const inv = pro.post(A, c, id);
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
  pro.post(A, c, id); pro.credit(A, c, id);
  assert.deepEqual(pro.events(A, c).map((e) => e.action).reverse(), ['company.created', 'draft.created', 'invoice.posted', 'credit.posted', 'invoice.credited']);
});
