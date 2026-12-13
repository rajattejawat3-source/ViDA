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
const vies = require('./vies');
const VF = require('./vida-flags');
const SL = require('./sales-list');
const { checkVatId } = require('./vatnum');
const crypto = require('node:crypto');
const IC = require('./invoice-check');

db.exec(`
  CREATE TABLE IF NOT EXISTS pro_companies (id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL, vat_id TEXT NOT NULL, address TEXT NOT NULL,
    iban TEXT, endpoint TEXT, invoice_prefix TEXT NOT NULL DEFAULT 'INV-', credit_prefix TEXT NOT NULL DEFAULT 'CN-', created INTEGER NOT NULL, created_by INTEGER NOT NULL, legal_id TEXT, kor INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE IF NOT EXISTS pro_members (company_id INTEGER NOT NULL, user_id INTEGER NOT NULL, role TEXT NOT NULL DEFAULT 'owner', PRIMARY KEY (company_id, user_id));
  CREATE TABLE IF NOT EXISTS pro_counters (company_id INTEGER NOT NULL, doc_type TEXT NOT NULL, last_no INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (company_id, doc_type));
  CREATE TABLE IF NOT EXISTS pro_invoices (id INTEGER PRIMARY KEY, company_id INTEGER NOT NULL, doc_type TEXT NOT NULL CHECK (doc_type IN ('invoice','credit')),
    status TEXT NOT NULL CHECK (status IN ('draft','posted','credited')), seq INTEGER, number TEXT, issue_date TEXT, currency TEXT, net REAL, vat REAL, gross REAL,
    buyer_name TEXT, buyer_vat TEXT, input TEXT NOT NULL, xml TEXT, original_id INTEGER, created INTEGER NOT NULL, posted INTEGER, created_by INTEGER NOT NULL,
    UNIQUE (company_id, number), UNIQUE (company_id, doc_type, seq));
  -- Every VIES check is kept (date and result), the newest one is what the customer list shows.
  CREATE TABLE IF NOT EXISTS pro_vies (id INTEGER PRIMARY KEY, company_id INTEGER NOT NULL, vat_id TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('valid','invalid','unavailable')),
    name TEXT, address TEXT, vies_date TEXT, checked_at INTEGER NOT NULL, error TEXT);
  CREATE INDEX IF NOT EXISTS pro_vies_idx ON pro_vies (company_id, vat_id, id);
  CREATE TABLE IF NOT EXISTS pro_events (id INTEGER PRIMARY KEY, company_id INTEGER NOT NULL, invoice_id INTEGER, user_id INTEGER, at INTEGER NOT NULL, action TEXT NOT NULL, detail TEXT);
  -- A posted document keeps its content for good: only the status of an invoice may change (posted -> credited).
  CREATE TRIGGER IF NOT EXISTS pro_no_delete_posted BEFORE DELETE ON pro_invoices WHEN OLD.status <> 'draft' BEGIN SELECT RAISE(ABORT, 'A posted invoice cannot be deleted. Issue a credit note.'); END;
  CREATE TRIGGER IF NOT EXISTS pro_no_edit_posted BEFORE UPDATE ON pro_invoices WHEN OLD.status <> 'draft' AND (NEW.number IS NOT OLD.number OR NEW.seq IS NOT OLD.seq OR NEW.input <> OLD.input OR NEW.xml IS NOT OLD.xml
    OR NEW.net IS NOT OLD.net OR NEW.vat IS NOT OLD.vat OR NEW.gross IS NOT OLD.gross OR NEW.issue_date IS NOT OLD.issue_date OR NEW.doc_type <> OLD.doc_type OR NEW.company_id <> OLD.company_id OR NEW.original_id IS NOT OLD.original_id)
    BEGIN SELECT RAISE(ABORT, 'A posted invoice cannot be changed. Issue a credit note.'); END;
`);

try { db.exec('ALTER TABLE pro_companies ADD COLUMN legal_id TEXT'); } catch (e) { /* column exists */ }
try { db.exec('ALTER TABLE pro_invoices ADD COLUMN peppol_test TEXT'); } catch (e) { /* column exists */ }
try { db.exec('ALTER TABLE pro_companies ADD COLUMN kor INTEGER NOT NULL DEFAULT 0'); } catch (e) { /* column exists */ }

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
    const id = Number(db.prepare('INSERT INTO pro_companies (name, country, vat_id, address, iban, endpoint, invoice_prefix, credit_prefix, created, created_by, legal_id, kor) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
      .run(name, country, vatId, address, s(b.iban, 34).replace(/\s/g, '').toUpperCase() || null, s(b.endpoint, 110) || null, pre(b.invoicePrefix, 'INV-'), pre(b.creditPrefix, 'CN-'), Date.now(), userId, s(b.legalId, 110) || null, country === 'NL' && (b.kor === true || b.kor === 'on' || b.kor === 'true') ? 1 : 0).lastInsertRowid);
    db.prepare('INSERT INTO pro_members (company_id, user_id, role) VALUES (?,?,?)').run(id, userId, 'owner');
    log(id, null, userId, 'company.created');
    return id;
  });
}
// Company details can be corrected later. Country and the number prefixes are fixed once a document has been posted,
// because they are part of every posted number and of the country rules used. Drafts pick up the new details when posted;
// posted documents keep what they were issued with.
const companyDetails = (userId, id) => { const c = member(id, userId); return { id: c.id, name: c.name, country: c.country, vatId: c.vat_id, address: c.address, iban: c.iban || '', endpoint: c.endpoint || '', legalId: c.legal_id || '', kor: !!c.kor, invoicePrefix: c.invoice_prefix, creditPrefix: c.credit_prefix, locked: !!db.prepare("SELECT 1 FROM pro_invoices WHERE company_id = ? AND status <> 'draft'").get(c.id) }; };
function updateCompany(userId, id, b) {
  const old = companyDetails(userId, id);
  const s = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  const name = s(b.name, 120), address = s(b.address, 200), vatId = s(b.vatId, 24);
  if (!name || !address || !vatId) throw new ProError('Enter the company name, address and VAT number.');
  const country = old.locked ? old.country : s(b.country, 2).toUpperCase();
  if (!/^[A-Z]{2}$/.test(country)) throw new ProError('Enter the two-letter country code.');
  const pre = (v, d) => (v == null ? d : s(v, 12).replace(/[^\w\-\/.]/g, ''));
  const invoicePrefix = old.locked ? old.invoicePrefix : pre(b.invoicePrefix, old.invoicePrefix) || 'INV-';
  const creditPrefix = old.locked ? old.creditPrefix : pre(b.creditPrefix, old.creditPrefix) || 'CN-';
  const next = { name, country, vatId, address, iban: s(b.iban, 34).replace(/\s/g, '').toUpperCase(), endpoint: s(b.endpoint, 110), legalId: s(b.legalId, 110), kor: country === 'NL' && (b.kor === true || b.kor === 'on' || b.kor === 'true'), invoicePrefix, creditPrefix };
  tx(() => {
    db.prepare('UPDATE pro_companies SET name=?, country=?, vat_id=?, address=?, iban=?, endpoint=?, legal_id=?, kor=?, invoice_prefix=?, credit_prefix=? WHERE id=?')
      .run(next.name, next.country, next.vatId, next.address, next.iban || null, next.endpoint || null, next.legalId || null, next.kor ? 1 : 0, next.invoicePrefix, next.creditPrefix, old.id);
    const changed = Object.keys(next).filter((k) => String(next[k]) !== String(old[k]));
    log(old.id, null, userId, 'company.updated', { changed, from: Object.fromEntries(changed.map((k) => [k, old[k]])) });
  });
  return { id: old.id, locked: old.locked };
}
const listCompanies = (userId) => db.prepare('SELECT c.id, c.name, c.country, c.vat_id AS vatId, c.kor FROM pro_companies c JOIN pro_members m ON m.company_id = c.id WHERE m.user_id = ? ORDER BY c.name').all(userId);

// What the editor sends to assess(): the supply facts plus the invoice details. The seller always comes from the company.
function buildAssessInput(co, input, extra) {
  const i = input || {};
  const edit = { ...(i.edit || {}), ...extra, seller: { name: co.name, address: co.address, vatId: co.vat_id, endpoint: co.endpoint || '', legalId: co.legal_id || '' }, iban: co.iban || '', format: 'peppol' };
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
    return finish(co, d, JSON.parse(d.input), 'invoice', userId, null, true);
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

// The Peppol test: a draft must pass it, on exactly its current content and company details, before it can be posted.
// It is stricter than the self-check: no errors and no warnings, the customer's Peppol address filled in, and the finished
// file is read back by the invoice checker. It is our own test, not the official Peppol validation.
const prepare = (co, input, docType) => {
  const ed = input.edit || {};
  return { ...input, edit: { ...ed, docType, number: 'CHECK', issueDate: ed.issueDate || today(), supplyDate: ed.supplyDate || ed.issueDate || today(), dueDate: ed.dueDate || ed.issueDate || today() } };
};
const testHash = (co, prep) => crypto.createHash('sha256').update(JSON.stringify([prep, co.name, co.country, co.vat_id, co.address, co.iban || '', co.endpoint || '', co.legal_id || '', co.kor ? 1 : 0])).digest('hex');
function runPeppolTest(co, input, docType) {
  const prep = prepare(co, input, docType);
  const issues = [];
  const add = (level, field, message) => { if (!issues.some((i) => i.message === message)) issues.push({ level, field, message }); };
  if (co.kor) add('error', 'kor', 'This company uses the small business scheme (KOR); Pro cannot produce a KOR invoice yet.');
  if (!co.iban) add('error', 'iban', 'The company has no IBAN. Add it to the company details.');
  const sc = selfCheck(co, prep);
  sc.issues.forEach((i) => add(i.level, i.field, i.message));
  const endpoint = (((prep.edit || {}).buyer) || {}).endpoint;
  if (!String(endpoint || '').trim()) add('error', 'buyer.endpoint', 'The customer’s Peppol ID (scheme:identifier) is missing. The test needs it.');
  let fileChecked = false;
  if (!issues.some((i) => i.level === 'error')) {
    try {
      const r = run(buildAssessInput(co, prep, { ...prep.edit, number: 'TEST' }));
      const out = IC.check(r.xml);
      if (!out.ok) add('error', 'file', `The finished file could not be read back: ${out.error}`);
      else { fileChecked = true; out.issues.forEach((i) => add(i.level, i.field, i.message)); }
    } catch (e) { add('error', 'file', 'The Peppol file could not be built from these details.'); }
  }
  const passed = !issues.some((i) => i.level === 'error' || i.level === 'warning');
  return { passed, issues, fileChecked, hash: testHash(co, prep) };
}
function peppolTest(userId, companyId, draftId) {
  const co = member(companyId, userId);
  const d = db.prepare('SELECT * FROM pro_invoices WHERE id = ? AND company_id = ?').get(Number(draftId), co.id);
  if (!d) throw new ProError('Invoice not found.', 404);
  if (d.status !== 'draft') throw new ProError('Only a draft is tested.', 409);
  const r = runPeppolTest(co, JSON.parse(d.input), 'invoice');
  const at = Date.now();
  db.prepare('UPDATE pro_invoices SET peppol_test = ? WHERE id = ?').run(JSON.stringify({ hash: r.hash, passed: r.passed, at }), d.id);
  log(co.id, d.id, userId, 'peppol.test', { passed: r.passed, problems: r.issues.length });
  return { passed: r.passed, issues: r.issues, at, note: 'This is our own test of the Peppol file, not the official Peppol validation.' };
}

function finish(co, d, input, docType, userId, original, requireTest) {
  // Dutch small business scheme (KOR): a KOR invoice shows no VAT at all (art. 25a(4) Wet OB 1968, as enacted by Stb. 2023, 278;
  // docs/country-verify/nl-pro2-verified.md rows 26, 27). The invoice engine here calculates VAT, so it cannot produce one yet.
  if (co.kor) throw new ProError('This company uses the small business scheme (KOR). A KOR invoice shows no VAT and must say the scheme is used; the Pro invoice engine does not produce such invoices yet, so posting is switched off for this company.', 422);
  const ed = input.edit || {};
  const prep = { ...input, edit: { ...ed, docType, number: 'CHECK', issueDate: ed.issueDate || today(), supplyDate: ed.supplyDate || ed.issueDate || today(), dueDate: ed.dueDate || ed.issueDate || today() } };
  const sc = selfCheck(co, prep);
  // The company's own bank account: without it the file would carry the guide's sample IBAN.
  if (!co.iban) sc.errors.push({ level: 'error', field: 'iban', message: 'The company has no IBAN. Add it to the company details before posting.' }), sc.issues.push(sc.errors[sc.errors.length - 1]);
  if (sc.errors.length) throw new ProError('The self-check found errors, so the invoice was not posted.', 422, { issues: sc.issues });
  if (requireTest) {
    let t = null; try { t = JSON.parse(d.peppol_test || 'null'); } catch (e) { /* none */ }
    if (!t || !t.passed || t.hash !== testHash(co, prep)) throw new ProError('Run the Peppol test on this draft first. It must pass on the current content before the invoice can be posted. Any change to the invoice or the company details means testing again.', 422, { needsTest: true });
  }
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

// ---- ViDA 2030 flags on posted invoices (src/vida-flags.js) ----
function vidaFlags(userId, companyId) {
  const co = member(companyId, userId);
  const rows = db.prepare("SELECT id, number, issue_date, buyer_name, input, xml FROM pro_invoices WHERE company_id = ? AND doc_type = 'invoice' AND status <> 'draft' ORDER BY id DESC").all(co.id);
  const items = rows.map((r) => {
    const input = JSON.parse(r.input), ed = input.edit || {};
    const cats = [...new Set([...(r.xml || '').matchAll(/<cac:TaxCategory>\s*<cbc:ID>(\w+)<\/cbc:ID>/g)].map((m) => m[1]))];
    return { id: r.id, number: r.number, issueDate: r.issue_date, buyerName: r.buyer_name, flags: VF.flags({ docType: 'invoice', issueDate: r.issue_date, supplyDate: ed.supplyDate, sellerCountry: co.country, buyerCountry: input.placeOfSupply, categories: cats, structured: !!r.xml }) };
  });
  return { starts: VF.START, summary: VF.summarise(items), items };
}

// ---- EC Sales List draft (src/sales-list.js) ----
function salesList(userId, companyId, from, to) {
  const co = member(companyId, userId);
  const ok = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));
  if (!ok(from) || !ok(to) || from > to) throw new ProError('Enter a period: a start date and an end date, in the form YYYY-MM-DD.');
  if (Date.parse(to) - Date.parse(from) > 400 * 86400000) throw new ProError('The period is longer than a year.');
  const profile = SL.profileFor(co.country);
  // A service is reported in the period it was performed, which can differ from the issue date, so read a month either side.
  const pad = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
  const docs = db.prepare("SELECT doc_type AS docType, number, issue_date AS issueDate, buyer_vat AS buyerVat, buyer_name AS buyerName, xml, input FROM pro_invoices WHERE company_id = ? AND status <> 'draft' AND issue_date BETWEEN ? AND ?").all(co.id, pad(from, -120), pad(to, 120))
    .map((d) => ({ ...d, supplyDate: ((JSON.parse(d.input).edit) || {}).supplyDate || null, input: undefined }));
  const draft = SL.build({ sellerCountry: co.country, from, to, docs, servicesBySupplyDate: !!profile.servicesByPerformance });
  const last = db.prepare('SELECT status, checked_at FROM pro_vies WHERE id = (SELECT MAX(id) FROM pro_vies WHERE company_id = ? AND vat_id = ?)');
  draft.rows.forEach((r) => { const v = last.get(co.id, r.vatId); r.vies = v ? { status: v.status, checkedAt: v.checked_at } : null; });
  const out = { draft, supplier: { name: co.name, vatId: co.vat_id, country: co.country }, profile };
  // KOR (Netherlands): a Dutch KOR business makes no zero-rated intra-Community supplies and is relieved of the ICP duty
  // (Stcrt. 2026, 6674 § 8.5; Stb. 2023, 278 art. 25b(2), as enacted; nl-pro2-verified.md row 33).
  if (co.kor) out.profile = { ...profile, kor: 'This company uses the small business scheme (KOR). A Dutch KOR business does not make zero-rated intra-Community supplies, and as the Act was enacted (Stb. 2023, 278, art. 25b(2)) it is relieved of the ICP duty. The consolidated statute text could not be opened, so confirm with your adviser before relying on this.' };
  return out;
}
const salesListCsv = (userId, companyId, from, to) => { const r = salesList(userId, companyId, from, to); return { csv: SL.toCsv(r.draft, r.supplier), name: `sales-list-draft-${from}-${to}` }; };

// ---- customers and the batch VIES check ----
// The customer list is every buyer VAT number on the company's invoices (drafts included). The batch asks VIES one number at
// a time, with a pause between calls and one batch per company at a time, because VIES limits concurrent requests.
// A number VIES could not answer for is stored as 'unavailable' (not as invalid) and is tried again in the next batch.
const viesCfg = { lookup: vies.lookup, pauseMs: 1500 };
const running = new Set();
function customers(userId, companyId) {
  const co = member(companyId, userId);
  const rows = db.prepare("SELECT buyer_vat AS vatId, MAX(buyer_name) AS name, COUNT(*) AS invoices, SUM(doc_type = 'invoice' AND status <> 'draft' AND xml LIKE '%<cbc:ID>K</cbc:ID>%') AS exemptInvoices FROM pro_invoices WHERE company_id = ? AND COALESCE(buyer_vat, '') <> '' GROUP BY buyer_vat ORDER BY name").all(co.id);
  // Drafts carry the VAT number only inside the stored input, so read it from there too.
  const seen = new Set(rows.map((r) => r.vatId));
  db.prepare("SELECT input FROM pro_invoices WHERE company_id = ? AND status = 'draft'").all(co.id).forEach((d) => {
    const b = ((JSON.parse(d.input).edit || {}).buyer) || {};
    const v = String(b.vatId || '').trim();
    if (v && !seen.has(v)) { seen.add(v); rows.push({ vatId: v, name: b.name || null, invoices: 1, exemptInvoices: 0 }); }
  });
  const last = db.prepare('SELECT * FROM pro_vies WHERE id = (SELECT MAX(id) FROM pro_vies WHERE company_id = ? AND vat_id = ?)');
  return { running: running.has(co.id), customers: rows.map((r) => {
    const f = checkVatId(r.vatId), c = last.get(co.id, r.vatId.replace(/[\s.-]/g, '').toUpperCase());
    return { ...r, exemptInvoices: r.exemptInvoices || 0, format: f.status, formatMessage: f.status === 'ok' ? null : f.message,
      vies: c ? { status: c.status, name: c.name, address: c.address, viesDate: c.vies_date, checkedAt: c.checked_at, error: c.error } : null,
      // The exemption for an intra-Community supply needs a customer identified in another member state (src/supply.js).
      attention: r.exemptInvoices > 0 && (!c || c.status !== 'valid') };
  }) };
}
function startViesBatch(userId, companyId) {
  const co = member(companyId, userId);
  if (running.has(co.id)) throw new ProError('A check is already running for this company.', 409);
  const todo = customers(userId, co.id).customers.filter((c) => c.format !== 'invalid').map((c) => c.vatId.replace(/[\s.-]/g, '').toUpperCase());
  if (!todo.length) throw new ProError('There are no customer VAT numbers to check.');
  running.add(co.id);
  log(co.id, null, userId, 'vies.batch.started', { count: todo.length });
  const done = (async () => {
    let ok = 0, bad = 0, unavailable = 0;
    for (let i = 0; i < todo.length; i++) {
      if (i && viesCfg.pauseMs) await new Promise((r) => setTimeout(r, viesCfg.pauseMs));
      const ins = (st, r, err) => db.prepare('INSERT INTO pro_vies (company_id, vat_id, status, name, address, vies_date, checked_at, error) VALUES (?,?,?,?,?,?,?,?)').run(co.id, todo[i], st, r && r.name, r && r.address, r && r.requestDate, Date.now(), err || null);
      try { const r = await viesCfg.lookup(todo[i]); ins(r.valid ? 'valid' : 'invalid', r); if (r.valid) ok++; else bad++; }
      catch (e) { ins('unavailable', null, String(e.message).slice(0, 200)); unavailable++; }
    }
    running.delete(co.id);
    log(co.id, null, userId, 'vies.batch.finished', { valid: ok, invalid: bad, unavailable });
  })().catch(() => { running.delete(co.id); });
  batchDone.set(co.id, done);
  return { started: todo.length };
}
const batchDone = new Map();
const _setVies = (o) => Object.assign(viesCfg, o);

module.exports = { salesList, salesListCsv, vidaFlags, customers, startViesBatch, _setVies, _wait: (id) => batchDone.get(id), company: (u, c) => member(c, u), ProError, createCompany, peppolTest, updateCompany, companyDetails, listCompanies, saveDraft, post, credit, selfCheck, list, get, xml, events, discard };
