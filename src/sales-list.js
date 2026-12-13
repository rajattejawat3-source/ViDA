// EC Sales List (recapitulative statement) DRAFT from posted invoices and credit notes. Pure.
//
// What is checked: for Malta, art. 30(2) VAT Act says every article 10 taxable person submits a recapitulative statement
// electronically through the Commissioner's web portal; a late statement carries a penalty (docs/country-verify/mt-verified.md,
// rows 19, 20 and 37). What is NOT checked, so not asserted here: the Maltese file format, the reporting period (month or
// quarter), the filing deadline, the exact content columns, and how corrections are reported. The draft is therefore an
// on-screen list and a CSV for the accountant to copy from, not a file for the portal.
//
// Rule applied: a taxable amount in VAT category K (exempt intra-Community supply of goods) counts as goods, and one in
// category AE (reverse charge) counts as services, when the customer's VAT number starts with a different member state prefix
// than the supplier's. Credit notes are deducted in the period they were issued.
const { PREFIX } = require('./vatnum');
const sameState = (cc) => (cc === 'GR' ? 'EL' : cc);

// Taxable amount per category, read from the posted UBL file: [{ cat, amount, currency }].
function taxableByCategory(xml) {
  const out = [];
  for (const m of String(xml || '').matchAll(/<cac:TaxSubtotal>([^]*?)<\/cac:TaxSubtotal>/g)) {
    const amt = /<cbc:TaxableAmount currencyID="([A-Z]{3})">(-?[\d.]+)<\/cbc:TaxableAmount>/.exec(m[1]);
    const cat = /<cac:TaxCategory>\s*<cbc:ID>(\w+)<\/cbc:ID>/.exec(m[1]);
    if (amt && cat) out.push({ cat: cat[1], amount: Number(amt[2]), currency: amt[1] });
  }
  return out;
}
const r2 = (n) => Math.round(n * 100) / 100;

// docs: [{ docType, number, issueDate, buyerVat, buyerName, xml }]. Returns the draft for the period [from, to].
function build({ sellerCountry, from, to, docs }) {
  const own = sameState(sellerCountry);
  const byCustomer = new Map(), excluded = [];
  for (const d of docs) {
    if (!d.issueDate || d.issueDate < from || d.issueDate > to) continue;
    const sign = d.docType === 'credit' ? -1 : 1;
    const vat = String(d.buyerVat || '').replace(/[\s.-]/g, '').toUpperCase();
    for (const t of taxableByCategory(d.xml)) {
      if (t.cat !== 'K' && t.cat !== 'AE') continue;
      const cc = vat.slice(0, 2);
      if (!PREFIX.includes(cc) || cc === own) { excluded.push({ number: d.number, reason: `the customer's VAT number (${vat || 'none'}) is not from another member state, so the line is left out` }); continue; }
      if (t.currency !== 'EUR') { excluded.push({ number: d.number, reason: `the amount is in ${t.currency}; this draft does not convert currencies` }); continue; }
      const row = byCustomer.get(vat) || { vatId: vat, name: d.buyerName || null, goods: 0, services: 0, documents: [] };
      row[t.cat === 'K' ? 'goods' : 'services'] += sign * t.amount;
      if (!row.documents.includes(d.number)) row.documents.push(d.number);
      byCustomer.set(vat, row);
    }
  }
  const rows = [...byCustomer.values()].map((r) => ({ ...r, goods: r2(r.goods), services: r2(r.services) })).sort((a, b) => a.vatId.localeCompare(b.vatId));
  return { from, to, currency: 'EUR', rows, totals: { goods: r2(rows.reduce((s, r) => s + r.goods, 0)), services: r2(rows.reduce((s, r) => s + r.services, 0)) }, excluded };
}

const csvCell = (v) => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
function toCsv(draft, supplier) {
  const head = ['Customer country', 'Customer VAT number', 'Customer name', 'Goods (EUR)', 'Services (EUR)', 'Documents'];
  const lines = [`# DRAFT, not a portal file. Supplier ${supplier.vatId}; period ${draft.from} to ${draft.to}.`, head.join(',')];
  draft.rows.forEach((r) => lines.push([r.vatId.slice(0, 2), r.vatId.slice(2), r.name, r.goods.toFixed(2), r.services.toFixed(2), r.documents.join(' ')].map(csvCell).join(',')));
  lines.push(['', '', 'Total', draft.totals.goods.toFixed(2), draft.totals.services.toFixed(2), ''].map(csvCell).join(','));
  return lines.join('\r\n') + '\r\n';
}
module.exports = { build, toCsv, taxableByCategory };
