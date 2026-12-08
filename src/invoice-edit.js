// Invoice editor: the details a user types in (invoice number, dates, the parties and the lines) are cleaned here and
// checked against the invoice requirements. Pure functions, used by the engine; nothing is stored or sent anywhere.
const { checkVatId } = require('./vatnum');
const { KINDS } = require('./supply');

const MAX_LINES = 20;
const LIMITS = { number: 40, name: 120, address: 200, vatId: 24, desc: 120, unit: 12, reference: 40 };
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
  return { name: str(o.name, LIMITS.name), address: str(o.address, LIMITS.address), vatId: str(o.vatId, LIMITS.vatId) };
};

// edit: anything from the request. Returns null when nothing was entered, else the cleaned edit plus the fields that
// could not be read ({ field, message }), so the invoice keeps the sample value for those and says why.
function cleanEdit(edit) {
  if (!edit || typeof edit !== 'object') return null;
  const bad = [];
  const out = { number: str(edit.number, LIMITS.number), reference: str(edit.reference, LIMITS.reference), seller: party(edit.seller), buyer: party(edit.buyer) };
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
  const any = out.number || out.reference || out.issueDate || out.supplyDate || out.dueDate || out.lines.length
    || ['name', 'address', 'vatId'].some((k) => out.seller[k] || out.buyer[k]);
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
  return { issues: out, sellerVat: sellerCheck, buyerVat: buyerCheck };
}

module.exports = { cleanEdit, checkInvoice, MAX_LINES, LIMITS };
