// Invoice editor: the details a user types in (invoice number, dates, the parties and the lines) are cleaned here and
// checked against the invoice requirements. Pure functions, used by the engine; nothing is stored or sent anywhere.
const { checkVatId } = require('./vatnum');
const { KINDS } = require('./supply');

const MAX_LINES = 20;
const LIMITS = { number: 40, name: 120, address: 200, vatId: 24, desc: 120, unit: 12, reference: 40, endpoint: 110, iban: 34 };

// Peppol BIS Billing 3.0 (May 2026 release), opened on docs.peppol.eu on 9 December 2026 (docs/peppol-bis-check.md).
const PEPPOL = {
  customization: 'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0', // PEPPOL-EN16931-R004
  profile: 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0', // cbc:ProfileID default value
  // Electronic Address Scheme (EAS) code list (rule PEPPOL-EN16931-CL008).
  eas: ['0002', '0007', '0009', '0060', '0088', '0096', '0097', '0106', '0130', '0135', '0142', '0151', '0158', '0183', '0184', '0188', '0190', '0191', '0192', '0195', '0196', '0198', '0199', '0200', '0201', '0204', '0208', '0209', '0210', '0211', '0216', '0218', '0221', '0225', '0230', '0235', '0240', '0242', '0244', '0245', '0246', '0248', '9910', '9913', '9914', '9915', '9918', '9919', '9920', '9922', '9923', '9924', '9925', '9926', '9927', '9928', '9929', '9930', '9931', '9932', '9933', '9934', '9935', '9936', '9937', '9938', '9939', '9940', '9941', '9942', '9943', '9944', '9945', '9946', '9947', '9948', '9949', '9950', '9951', '9952', '9953', '9957', '9959'],
};
// An electronic address typed as scheme:identifier, for example 0208:0123456789. Returns { scheme, id } or null.
const parseEndpoint = (v) => {
  const m = /^(\d{4}):(\S{1,100})$/.exec(String(v == null ? '' : v).trim());
  return m ? { scheme: m[1], id: m[2] } : null;
};
const str = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max).trim();
const isoDate = (v) => {
  const s = String(v == null ? '' : v).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s ? s : null;
};
// Numbers may be typed with a comma as the decimal mark (12,50). Thousands separators are not accepted.
const num = (v, min, max) => {
  if (typeof v === 'number') return Number.isFinite(v) && v >= min && v <= max ? v : null;
  const s = String(v == null ? '' : v).trim().replace(/\s/g, '');
  if (!/^-?\d+([.,]\d+)?$/.test(s)) return null;
  const n = Number(s.replace(',', '.'));
  return n >= min && n <= max ? n : null;
};
const party = (p) => {
  const o = p && typeof p === 'object' ? p : {};
  return { name: str(o.name, LIMITS.name), address: str(o.address, LIMITS.address), vatId: str(o.vatId, LIMITS.vatId), endpoint: str(o.endpoint, LIMITS.endpoint), legalId: str(o.legalId, LIMITS.endpoint) };
};

// edit: anything from the request. Returns null when nothing was entered, else the cleaned edit plus the fields that
// could not be read ({ field, message }), so the invoice keeps the sample value for those and says why.
function cleanEdit(edit) {
  if (!edit || typeof edit !== 'object') return null;
  const bad = [];
  const out = { number: str(edit.number, LIMITS.number), reference: str(edit.reference, LIMITS.reference), buyerRef: str(edit.buyerRef, LIMITS.reference), seller: party(edit.seller), buyer: party(edit.buyer) };
  // Credit note (UBL CreditNote, type code 381) and the invoice it corrects (BT-25, BT-26); file format EN 16931 or Peppol.
  out.iban = str(edit.iban, LIMITS.iban).replace(/\s/g, '').toUpperCase();
  out.docType = edit.docType === 'credit' ? 'credit' : 'invoice';
  out.format = edit.format === 'peppol' ? 'peppol' : 'en16931';
  const og = edit.original && typeof edit.original === 'object' ? edit.original : {};
  out.original = { number: str(og.number, LIMITS.number), issueDate: null };
  const ogRaw = str(og.issueDate, 10);
  if (ogRaw) { out.original.issueDate = isoDate(ogRaw); if (!out.original.issueDate) bad.push({ field: 'original.issueDate', message: 'The date of the corrected invoice could not be read. Use the date picker or the form YYYY-MM-DD.' }); }
  ['issueDate', 'supplyDate', 'dueDate'].forEach((k) => {
    const raw = str(edit[k], 10);
    out[k] = raw ? isoDate(raw) : null;
    if (raw && !out[k]) bad.push({ field: k, message: 'This date could not be read. Use the date picker or the form YYYY-MM-DD.' });
  });
  const lines = Array.isArray(edit.lines) ? edit.lines.slice(0, MAX_LINES) : [];
  out.lines = [];
  lines.forEach((l, i) => {
    const o = l && typeof l === 'object' ? l : {};
    const desc = str(o.desc, LIMITS.desc);
    if (!desc) return;
    const qty = num(o.qty, 0.0001, 1e6), price = num(o.price, 0, 1e9);
    if (o.qty != null && String(o.qty).trim() !== '' && qty == null) bad.push({ field: `lines[${i}].qty`, message: `Line ${i + 1}: the quantity must be a number above 0 and up to 1,000,000.` });
    if (o.price != null && String(o.price).trim() !== '' && price == null) bad.push({ field: `lines[${i}].price`, message: `Line ${i + 1}: the unit price must be a number from 0 to 1,000,000,000.` });
    const kind = str(o.kind, 12);
    out.lines.push({ desc, qty: qty == null ? 1 : qty, unit: str(o.unit, LIMITS.unit) || 'item', price: price == null ? 0 : price, kind: Object.hasOwn(KINDS, kind) ? kind : null });
  });
  const any = out.number || out.iban || out.reference || out.buyerRef || out.issueDate || out.supplyDate || out.dueDate || out.lines.length
    || out.docType === 'credit' || out.format === 'peppol' || out.original.number || out.original.issueDate
    || ['name', 'address', 'vatId', 'endpoint', 'legalId'].some((k) => out.seller[k] || out.buyer[k]);
  if (!any && !bad.length) return null;
  out.bad = bad;
  return out;
}

// Checks on the finished invoice. ctx: { state, placeOfSupply, customer, reverseCharge, stateName, posName }.
// Returns [{ level: 'error' | 'warning', field, message }]. 'error' = a field the invoice must have is missing or wrong;
// 'warning' = worth a second look. VAT numbers are checked for their format only (src/vatnum.js), not for registration.
function checkInvoice(inv, ctx, edit) {
  const out = (edit && edit.bad ? edit.bad : []).map((b) => ({ level: 'error', ...b }));
  const need = (cond, field, message) => { if (!cond) out.push({ level: 'error', field, message }); };
  need(inv.number, 'number', 'The invoice number is missing (Art. 226 VAT Directive, BT-1).');
  need(inv.seller.name && inv.seller.address, 'seller', 'The supplier’s full name and address are required (Art. 226 VAT Directive, BT-27, BG-5).');
  need(inv.seller.vatId, 'seller.vatId', 'The supplier’s VAT identification number is required (Art. 226 VAT Directive, BT-31).');
  need(inv.buyer.name && (ctx.customer === 'b2c' || inv.buyer.address), 'buyer', 'The customer’s full name and address are required (Art. 226 VAT Directive, BT-44, BG-8).');
  if (ctx.customer !== 'b2c') {
    if (ctx.reverseCharge) need(inv.buyer.vatId, 'buyer.vatId', 'The customer’s VAT number is required here: the customer accounts for the VAT or the supply is an intra-Community supply (Art. 226(4), BT-48).');
    else if (!inv.buyer.vatId) out.push({ level: 'warning', field: 'buyer.vatId', message: 'No customer VAT number. EU law requires it only where the customer is liable for the VAT, but many e-invoice formats expect it for B2B invoices.' });
  }
  need(inv.lines.length, 'lines', 'Add at least one line with a description.');
  if (inv.issueDate && inv.dueDate && inv.dueDate < inv.issueDate) out.push({ level: 'warning', field: 'dueDate', message: 'The due date is before the issue date.' });
  if (inv.issueDate && inv.supplyDate && inv.supplyDate > inv.issueDate) out.push({ level: 'warning', field: 'supplyDate', message: 'The supply date is after the issue date. That is possible for an advance payment invoice; otherwise check the dates.' });
  const vat = (field, id, expect, who) => {
    if (!id) return null;
    const r = checkVatId(id);
    if (r.status === 'invalid') out.push({ level: 'error', field, message: `${who} VAT number: ${r.message}` });
    else if (r.status === 'unchecked') out.push({ level: 'warning', field, message: `${who} VAT number: ${r.message}` });
    if (r.status !== 'invalid' && r.prefix && expect && r.prefix !== expect.prefix) out.push({ level: 'warning', field, message: `${who} VAT number starts with ${r.prefix}, but the member state chosen is ${expect.name} (${expect.prefix}).` });
    return r;
  };
  const pre = (code) => (code === 'GR' ? 'EL' : code);
  const sellerCheck = vat('seller.vatId', inv.seller.vatId, { prefix: pre(ctx.state), name: ctx.stateName }, 'Supplier');
  const buyerCheck = ctx.customer === 'b2c' ? null : vat('buyer.vatId', inv.buyer.vatId, { prefix: pre(ctx.placeOfSupply), name: ctx.posName }, 'Customer');
  // An exempt intra-Community supply or a reverse-charged service needs a customer identified in another member state.
  if (ctx.reverseCharge && buyerCheck && buyerCheck.prefix && buyerCheck.prefix === pre(ctx.state)) {
    out.push({ level: 'warning', field: 'buyer.vatId', message: `The customer’s VAT number is from ${ctx.stateName}, the supplier’s own member state. The exemption for goods and the reverse charge for services shown here apply to a customer identified in another member state.` });
  }
  // Credit note: name the invoice it corrects (BT-25), so the customer can match the two.
  if (inv.docType === 'credit' && !(inv.original && inv.original.number)) out.push({ level: 'warning', field: 'original.number', message: 'Enter the number of the invoice this credit note corrects (preceding invoice reference, BT-25), so the customer can match the two.' });
  // Peppol BIS Billing 3.0: both electronic addresses are required (PEPPOL-EN16931-R020, R010), with a scheme from the EAS
  // code list (CL008). Only the form and the scheme are checked, not whether the address is registered on the network.
  // The sample invoice carries a sample order reference; a real Peppol file needs the customer's own (rule R003).
  if (inv.format === 'peppol' && !inv.buyerRefEntered) out.push({ level: 'error', field: 'buyerRef', message: 'Peppol file: a buyer reference or purchase order reference is required (rule PEPPOL-EN16931-R003). Enter the customer’s order reference; without it the file would carry the guide’s sample reference.' });
  if (inv.format === 'peppol') {
    [['seller', 'supplier', 'BT-34', 'R020'], ['buyer', 'customer', 'BT-49', 'R010']].forEach(([k, who, bt, rule]) => {
      const raw = inv[k].endpointRaw;
      if (!raw) out.push({ level: 'error', field: `${k}.endpoint`, message: `Peppol file: the ${who}’s electronic address (Peppol ID, ${bt}) is required (rule PEPPOL-EN16931-${rule}). Enter it as scheme:identifier, for example 0208:0123456789.` });
      else if (!inv[k].endpoint) out.push({ level: 'error', field: `${k}.endpoint`, message: `Peppol file: the ${who}’s electronic address must be written as a four-digit scheme, a colon and the identifier, for example 0208:0123456789.` });
      else if (!PEPPOL.eas.includes(inv[k].endpoint.scheme)) out.push({ level: 'error', field: `${k}.endpoint`, message: `Peppol file: ${inv[k].endpoint.scheme} is not in the Peppol electronic address scheme (EAS) code list (rule PEPPOL-EN16931-CL008).` });
    });
  }
  // Netherlands. NLCIUS (Forum Standaardisatie usage instruction v1.0.2) BR-NL-1, BR-NL-2, BR-NL-10 and Peppol rule NL-R-003,
  // all opened on 9 December 2026 (docs/country-verify/nl-verified.md, rows 26 to 29 and P1.8). Only the form and the scheme
  // are checked, not whether the number exists in the trade register. A KvK number has scheme 0106, an OIN scheme 0190.
  if (inv.format === 'peppol' && inv.seller.country === 'NL') {
    const ok = (p) => p.legalId && ['0106', '0190'].includes(p.legalId.scheme);
    if (!ok(inv.seller)) out.push({ level: 'error', field: 'seller.legalId', message: 'Netherlands: a Dutch supplier must give its KvK number (scheme 0106) or OIN (scheme 0190) as the legal entity identifier, for example 0106:12345678 (NLCIUS BR-NL-1; Peppol rule NL-R-003).' });
    if (!inv.buyerRefEntered) out.push({ level: 'error', field: 'buyerRef', message: 'Netherlands: a Dutch supplier must give the customer’s purchase order number or buyer reference (NLCIUS BR-NL-2).' });
    if (inv.buyer.country === 'NL' && !ok(inv.buyer)) out.push({ level: 'warning', field: 'buyer.legalId', message: 'Netherlands: NLCIUS, used for invoices to Dutch public bodies, requires the customer’s KvK number (scheme 0106) or OIN (scheme 0190) when both parties are Dutch (BR-NL-10), for example 0106:12345678.' });
  }
  return { issues: out, sellerVat: sellerCheck, buyerVat: buyerCheck };
}

module.exports = { cleanEdit, checkInvoice, parseEndpoint, PEPPOL, MAX_LINES, LIMITS };
