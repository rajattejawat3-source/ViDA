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
function build({ sellerCountry, from, to, docs, servicesBySupplyDate }) {
  const own = sameState(sellerCountry);
  const byCustomer = new Map(), excluded = [];
  for (const d of docs) {
    // Goods count in the period of the invoice date; where the country reports services in the period of performance
    // (Netherlands), a service line counts in the period of its supply date, a credit note always in its own issue period.
    const inPeriod = (cat) => {
      const day = servicesBySupplyDate && cat === 'AE' && d.docType !== 'credit' && d.supplyDate ? d.supplyDate : d.issueDate;
      return day && day >= from && day <= to;
    };
    const sign = d.docType === 'credit' ? -1 : 1;
    const vat = String(d.buyerVat || '').replace(/[\s.-]/g, '').toUpperCase();
    for (const t of taxableByCategory(d.xml)) {
      if (t.cat !== 'K' && t.cat !== 'AE') continue;
      if (!inPeriod(t.cat)) continue;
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
// What each country's screen says about the statement: what is checked (with its source) and what is not. Only wording that
// passed independent verification goes under `checked`; everything else is listed under `notChecked` and shown that way.
const PROFILES = {
  MT: {
    title: 'Malta: recapitulative statement',
    checked: [
      'The VAT Act (art. 30(2), checked 8 December 2026) requires every article 10 taxable person to submit a recapitulative statement electronically through the web portal designated by the Commissioner.',
    ],
    notChecked: ['the Maltese file format', 'the reporting period (month or quarter)', 'the deadline', 'the exact columns', 'how corrections are reported', 'whether reverse-charged services belong on the list'],
  },
  NL: {
    title: 'Netherlands: opgaaf intracommunautaire prestaties (opgaaf ICP)',
    servicesByPerformance: true,
    checked: [
      'Who files: a business that makes intra-Community supplies of goods or services to customers who must file VAT in another EU state (Belastingdienst, page “Opgaaf ICP”, checked 13 December 2026). The form is the one in art. 37a Wet OB 1968 (Stcrt. 2026, 6674).',
      'Goods sent to a business customer in another EU state at 0% are listed, and so are services to EU business customers invoiced “btw verlegd” (reverse charge). Services taxed at 0% or exempt in the customer’s country are not listed. The 2026 explanatory note (June 2026) also leaves out services under the One Stop Shop, services connected with immovable property, passenger transport, admission to cultural, artistic or sporting events, and services of restaurants and caterers; this draft cannot tell these apart, so check the services lines.',
      'The total of the ICP must equal section 3b of the VAT return for the same period.',
      'Period: goods are reported in the period of the invoice date; services in the period in which they were performed, and the invoice date does not matter (Toelichting ICP 2026, June 2026). This draft follows that: goods by issue date, services by supply date.',
      'Deadline for a business established in the Netherlands: within 1 month after the end of the period chosen. Quarterly filers: 30 April, 31 July, 31 October and 31 January of the next year; yearly filers: 31 January of the next year (Toelichting ICP 2026, June 2026). For monthly filers this matches the Besluit of 1 May 2025, § 6.1 (Stcrt. 2025, 15981). The two-month wording on the pages for foreign businesses is for businesses not established in the Netherlands.',
      'Credit notes are entered in section 3 of the form (Toelichting ICP 2026). The Belastingdienst page on returned goods adds that a negative amount goes in section 3a of a new ICP for the period in which the credit note was issued. This draft deducts credit notes in the period they were issued.',
      'The form has these sections: 1 fiscal unity; 2 corrections of earlier statements (2a goods and services, 2b simplified ABC supplies); 3 the data (3a ordinary supplies, transfers of own goods and ABC supplies that are not simplified; 3b simplified ABC supplies); 4 and 5 call-off stock. Each line in section 3 has the customer’s VAT identification number and the total amount per period. The web form takes at most 100 lines per section.',
      'Filing: through Mijn Belastingdienst Zakelijk or accounting software, or by a tax adviser.',
      'A default fine can be imposed for an ICP that is missing, late, incomplete or wrong (art. 40 Wet OB 1968): first a notice, then an escalating series. Policy maximum EUR 6,709 in 2026 and EUR 5,500 from 1 January 2027 (Stcrt. 2026, 40596; Stb. 2026, 376). For supplies of goods, a statement that is not correct or not on time can also mean the 0% rate may not be applied (Toelichting ICP 2026); a correct ICP is one of the conditions for the 0% rate (Stcrt. 2026, 6674).',
    ],
    notChecked: ['the field-level column list of the live form (the sections and the per-line items above are what the notes state)', 'any ICP message schema or upload format (no hit in the explanatory notes)', 'the fine amounts below the maximum for 2026 and 2027', 'whether the loss of the 0% rate can be reversed by a correction, and whether it applies to services', 'who may use the two-month period table in the notes', 'triangulation and transfers of own goods or call-off stock (not in this draft)', 'the statute text of art. 37a (wetten.overheid.nl could not be opened)'],
  },
};
const profileFor = (country) => PROFILES[country] || { title: `${country}: recapitulative statement`, checked: [], notChecked: ['everything: this country has not been researched for the statement'] };

module.exports = { build, toCsv, taxableByCategory, profileFor };
