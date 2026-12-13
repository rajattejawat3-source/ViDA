// Pro, first phase (Malta first, but the core is country-neutral): companies, posted invoices with gap-free sequential
// numbers, status, full credit notes and the Peppol BIS Billing 3.0 file. Runs on the owner's server in the same sqlite
// database as the accounts; a later version can point it at a subscriber's own database (everything goes through `db`).
//
// Rules this file applies, and what stands behind them:
//  - A posted invoice cannot be changed or deleted (enforced by triggers). A mistake is corrected with a credit note.
//  - Numbers are sequential with no gaps within one company and one document type (Art. 226 VAT Directive, as in the editor: "Sequential invoice number", BT-1; a
//    gap-free rule is our own choice, not a checked Maltese rule). Whether Malta allows several series, or sets any other
//    numbering rule, is NOT YET CHECKED (cfr.gov.mt was blocked, docs/country-verify/mt-verified.md).
//  - A posted invoice must pass the same self-check as the editor (checkInvoice): no errors.
//  - Peppol file: the identifiers in docs/peppol-bis-check.md. The file is "Peppol-ready, not validated"; sending it needs
//    a Peppol access point (docs/pro-decisions.md), which this phase does not include.
const { db } = require('./db');
const { assess } = require('./engine');

db.exec(`
  CREATE TABLE IF NOT EXISTS pro_companies (id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL, vat_id TEXT NOT NULL, address TEXT NOT NULL,
    iban TEXT, endpoint TEXT, invoice_prefix TEXT NOT NULL DEFAULT 'INV-', credit_prefix TEXT NOT NULL DEFAULT 'CN-', created INTEGER NOT NULL, created_by INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS pro_members (company_id INTEGER NOT NULL, user_id INTEGER NOT NULL, role TEXT NOT NULL DEFAULT 'owner', PRIMARY KEY (company_id, user_id));
  CREATE TABLE IF NOT EXISTS pro_counters (company_id INTEGER NOT NULL, doc_type TEXT NOT NULL, last_no INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (company_id, doc_type));
  CREATE TABLE IF NOT EXISTS pro_invoices (id INTEGER PRIMARY KEY, company_id INTEGER NOT NULL, doc_type TEXT NOT NULL CHECK (doc_type IN ('invoice','credit')),
    status TEXT NOT NULL CHECK (status IN ('draft','posted','credited')), seq INTEGER, number TEXT, issue_date TEXT, currency TEXT, net REAL, vat REAL, gross REAL,
    buyer_name TEXT, buyer_vat TEXT, input TEXT NOT NULL, xml TEXT, original_id INTEGER, created INTEGER NOT NULL, posted INTEGER, created_by INTEGER NOT NULL,
    UNIQUE (company_id, number), UNIQUE (company_id, doc_type, seq));
  CREATE TABLE IF NOT EXISTS pro_events (id INTEGER PRIMARY KEY, company_id INTEGER NOT NULL, invoice_id INTEGER, user_id INTEGER, at INTEGER NOT NULL, action TEXT NOT NULL, detail TEXT);
  -- A posted document keeps its content for good: only the status of an invoice may change (posted -> credited).
  CREATE TRIGGER IF NOT EXISTS pro_no_delete_posted BEFORE DELETE ON pro_invoices WHEN OLD.status <> 'draft' BEGIN SELECT RAISE(ABORT, 'A posted invoice cannot be deleted. Issue a credit note.'); END;
  CREATE TRIGGER IF NOT EXISTS pro_no_edit_posted BEFORE UPDATE ON pro_invoices WHEN OLD.status <> 'draft' AND (NEW.number IS NOT OLD.number OR NEW.seq IS NOT OLD.seq OR NEW.input <> OLD.input OR NEW.xml IS NOT OLD.xml
    OR NEW.net IS NOT OLD.net OR NEW.vat IS NOT OLD.vat OR NEW.gross IS NOT OLD.gross OR NEW.issue_date IS NOT OLD.issue_date OR NEW.doc_type <> OLD.doc_type OR NEW.company_id <> OLD.company_id OR NEW.original_id IS NOT OLD.original_id)
    BEGIN SELECT RAISE(ABORT, 'A posted invoice cannot be changed. Issue a credit note.'); END;
`);

class ProError extends Error { constructor(msg, status = 400, extra = {}) { super(msg); this.status = status; Object.assign(this, extra); } }
const today = () => new Date().toISOString().slice(0, 10);
const log = (companyId, invoiceId, userId, action, detail) => db.prepare('INSERT INTO pro_events (company_id, invoice_id, user_id, at, action, detail) VALUES (?,?,?,?,?,?)').run(companyId, invoiceId || null, userId || null, Date.now(), action, detail ? JSON.stringify(detail) : null);
const tx = (fn) => { db.exec('BEGIN IMMEDIATE'); try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } };

// Access: every read and write goes through here, so one user never sees another company's data.
function member(companyId, userId) {
  const co = db.prepare('SELECT c.* FROM pro_companies c JOIN pro_members m ON m.company_id = c.id WHERE c.id = ? AND m.user_id = ?').get(Number(companyId), userId);
  if (!co) throw new ProError('Company not found.', 404);
  return co;
}

function createCompany(userId, b) {
  const s = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  const name = s(b.name, 120), country = s(b.country, 2).toUpperCase(), vatId = s(b.vatId, 24), address = s(b.address, 200);
  if (!name || !address || !vatId) throw new ProError('Enter the company name, address and VAT number.');
  if (!/^[A-Z]{2}$/.test(country)) throw new ProError('Enter the two-letter country code.');
  const pre = (v, d) => (v == null ? d : s(v, 12).replace(/[^\w\-\/.]/g, ''));
  return tx(() => {
    const id = Number(db.prepare('INSERT INTO pro_companies (name, country, vat_id, address, iban, endpoint, invoice_prefix, credit_prefix, created, created_by) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .run(name, country, vatId, address, s(b.iban, 34).replace(/\s/g, '').toUpperCase() || null, s(b.endpoint, 110) || null, pre(b.invoicePrefix, 'INV-'), pre(b.creditPrefix, 'CN-'), Date.now(), userId).lastInsertRowid);
    db.prepare('INSERT INTO pro_members (company_id, user_id, role) VALUES (?,?,?)').run(id, userId, 'owner');
    log(id, null, userId, 'company.created');
    return id;
  });
}
const listCompanies = (userId) => db.prepare('SELECT c.id, c.name, c.country, c.vat_id AS vatId FROM pro_companies c JOIN pro_members m ON m.company_id = c.id WHERE m.user_id = ? ORDER BY c.name').all(userId);

// What the editor sends to assess(): the supply facts plus the invoice details. The seller always comes from the company.
function buildAssessInput(co, input, extra) {
  const i = input || {};
  const edit = { ...(i.edit || {}), ...extra, seller: { name: co.name, address: co.address, vatId: co.vat_id, endpoint: co.endpoint || '' }, iban: co.iban || '', format: 'peppol' };
  return { state: String(i.state || co.country), sector: String(i.sector || 'services'), placeOfSupply: String(i.placeOfSupply || i.state || co.country), customer: String(i.customer || 'b2b'), description: String(i.description || '').slice(0, 200), edit };
}
const run = (a) => { const r = assess(a); if (!r) throw new ProError('This combination of country, sector and customer is not available.'); return r; };

// The self-check before posting: the same checks as the editor, run on the finished document.
function selfCheck(co, input) {
  const probe = run(buildAssessInput(co, input, { number: 'CHECK' }));
  const issues = (probe.check ? probe.check.issues : []);
  if (!probe.structured) issues.push({ level: 'error', field: 'format', message: 'This country and customer combination has no structured e-invoice file here.' });
  return { issues, errors: issues.filter((x) => x.level === 'error'), probe };
}

function saveDraft(userId, companyId, input, draftId) {
  const co = member(companyId, userId);
  const text = JSON.stringify(input || {});
  if (text.length > 40000) throw new ProError('The invoice is too large.');
  const ed = (input && input.edit) || {};
  if (draftId) {
    const d = get(userId, companyId, draftId);
    if (d.status !== 'draft') throw new ProError('Only a draft can be changed. Issue a credit note to correct a posted invoice.', 409);
    db.prepare('UPDATE pro_invoices SET input = ?, buyer_name = ? WHERE id = ?').run(text, (ed.buyer && ed.buyer.name) || null, d.id);
    return d.id;
  }
  const id = Number(db.prepare("INSERT INTO pro_invoices (company_id, doc_type, status, input, buyer_name, created, created_by) VALUES (?,?, 'draft', ?,?,?,?)").run(co.id, 'invoice', text, (ed.buyer && ed.buyer.name) || null, Date.now(), userId).lastInsertRowid);
  log(co.id, id, userId, 'draft.created');
  return id;
}

// Posts a draft: self-check, take the next number, build the Peppol file, store it. All or nothing.
function post(userId, companyId, draftId) {
  const co = member(companyId, userId);
  return tx(() => {
    const d = db.prepare('SELECT * FROM pro_invoices WHERE id = ? AND company_id = ?').get(Number(draftId), co.id);
    if (!d) throw new ProError('Invoice not found.', 404);
    if (d.status !== 'draft') throw new ProError('This invoice is already posted.', 409);
    return finish(co, d, JSON.parse(d.input), 'invoice', userId, null);
  });
}

// Credit note for a whole posted invoice: same lines, same parties, the original's number and date as BT-25 and BT-26.
function credit(userId, companyId, invoiceId) {
  const co = member(companyId, userId);
  return tx(() => {
    const o = db.prepare('SELECT * FROM pro_invoices WHERE id = ? AND company_id = ?').get(Number(invoiceId), co.id);
    if (!o) throw new ProError('Invoice not found.', 404);
    if (o.doc_type !== 'invoice' || o.status === 'draft') throw new ProError('Only a posted invoice can be credited.', 409);
    if (o.status === 'credited') throw new ProError('This invoice has already been credited in full.', 409);
    const input = JSON.parse(o.input);
    const edit = { ...input.edit, docType: 'credit', original: { number: o.number, issueDate: o.issue_date }, issueDate: today(), supplyDate: today(), dueDate: today(), reference: '' };
    const id = Number(db.prepare("INSERT INTO pro_invoices (company_id, doc_type, status, input, original_id, created, created_by) VALUES (?, 'credit', 'draft', ?,?,?,?)").run(co.id, JSON.stringify({ ...input, edit }), o.id, Date.now(), userId).lastInsertRowid);
    const d = db.prepare('SELECT * FROM pro_invoices WHERE id = ?').get(id);
    const out = finish(co, d, { ...input, edit }, 'credit', userId, o);
    db.prepare("UPDATE pro_invoices SET status = 'credited' WHERE id = ?").run(o.id);
    log(co.id, o.id, userId, 'invoice.credited', { creditNote: out.number });
    return out;
  });
}

function finish(co, d, input, docType, userId, original) {
  const ed = input.edit || {};
  const prep = { ...input, edit: { ...ed, docType, number: 'CHECK', issueDate: ed.issueDate || today(), supplyDate: ed.supplyDate || ed.issueDate || today(), dueDate: ed.dueDate || ed.issueDate || today() } };
  const sc = selfCheck(co, prep);
  if (sc.errors.length) throw new ProError('The self-check found errors, so the invoice was not posted.', 422, { issues: sc.issues });
  db.prepare('INSERT OR IGNORE INTO pro_counters (company_id, doc_type, last_no) VALUES (?,?,0)').run(co.id, docType);
  const seq = db.prepare('SELECT last_no + 1 AS n FROM pro_counters WHERE company_id = ? AND doc_type = ?').get(co.id, docType).n;
  const number = `${docType === 'credit' ? co.credit_prefix : co.invoice_prefix}${String(seq).padStart(5, '0')}`;
  const r = run(buildAssessInput(co, prep, { ...prep.edit, number }));
  const inv = r.invoice;
  const net = inv.net, vat = inv.vat, gross = inv.gross;
  db.prepare("UPDATE pro_counters SET last_no = ? WHERE company_id = ? AND doc_type = ?").run(seq, co.id, docType);
  db.prepare("UPDATE pro_invoices SET status = 'posted', seq = ?, number = ?, issue_date = ?, currency = ?, net = ?, vat = ?, gross = ?, buyer_name = ?, buyer_vat = ?, input = ?, xml = ?, posted = ? WHERE id = ?")
    .run(seq, number, inv.issueDate, inv.currency, net, vat, gross, inv.buyer.name, inv.buyer.vatId || null, JSON.stringify(prep), r.xml, Date.now(), d.id);
  log(co.id, d.id, userId, `${docType}.posted`, { number, original: original ? original.number : null });
  return { id: d.id, number, status: 'posted', docType, issues: sc.issues.filter((x) => x.level === 'warning') };
}

const COLS = 'id, company_id AS companyId, doc_type AS docType, status, number, issue_date AS issueDate, currency, net, vat, gross, buyer_name AS buyerName, buyer_vat AS buyerVat, original_id AS originalId, created, posted';
const list = (userId, companyId) => { member(companyId, userId); return db.prepare(`SELECT ${COLS} FROM pro_invoices WHERE company_id = ? ORDER BY COALESCE(posted, created) DESC, id DESC`).all(Number(companyId)); };
function get(userId, companyId, id) {
  member(companyId, userId);
  const r = db.prepare(`SELECT ${COLS}, input FROM pro_invoices WHERE id = ? AND company_id = ?`).get(Number(id), Number(companyId));
  if (!r) throw new ProError('Invoice not found.', 404);
  return r;
}
const xml = (userId, companyId, id) => { const r = db.prepare('SELECT xml, number FROM pro_invoices WHERE id = ? AND company_id = ?').get(Number(id), member(companyId, userId).id); if (!r || !r.xml) throw new ProError('No file: the invoice is not posted.', 404); return r; };
const events = (userId, companyId) => db.prepare('SELECT id, invoice_id AS invoiceId, at, action, detail FROM pro_events WHERE company_id = ? ORDER BY id DESC LIMIT 200').all(member(companyId, userId).id);
const discard = (userId, companyId, id) => { const d = get(userId, companyId, id); if (d.status !== 'draft') throw new ProError('A posted invoice cannot be deleted. Issue a credit note.', 409); db.prepare('DELETE FROM pro_invoices WHERE id = ?').run(d.id); };

module.exports = { company: (u, c) => member(c, u), ProError, createCompany, listCompanies, saveDraft, post, credit, selfCheck, list, get, xml, events, discard };
