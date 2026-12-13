// ViDA 2030 readiness flags for a posted invoice. Pure: it reads what the invoice already holds (dates, tax categories, the
// two countries) and applies the 2030 rules as the timeline states them. Each flag names its rule (a timeline node) and
// carries that node's source, source type (O = a page opened, S = search extract) and check date, so nothing is shown
// without its record. Nothing is asserted about the rules beyond the timeline text; "not yet checked" parts stay that way.
const { NODES } = require('./timeline');

const START = '2030-07-01';
const node = (id) => NODES.find((n) => n.id === id);
const rule = (id) => {
  const n = node(id);
  return n ? { id, title: n.title, text: n.text, date: n.date, source: n.source ? { url: n.source.url, type: n.source.type, label: n.source.label } : null, checked: n.checked || null, unverified: n.unverified || null } : null;
};
const days = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);

// inv: { docType, issueDate, supplyDate, sellerCountry, buyerCountry, categories: ['K', 'S', …], structured }
function flags(inv) {
  if (!inv || inv.docType !== 'invoice') return [];
  const cats = new Set(inv.categories || []);
  const out = [];
  const add = (id, level, title, text) => out.push({ rule: id, level, title, text, ...ruleInfo(id) });
  const ruleInfo = (id) => { const r = rule(id); return r ? { source: r.source, checked: r.checked, unverified: r.unverified } : {}; };

  add('einvoice-definition-2030', inv.structured ? 'ok' : 'action', inv.structured ? 'Structured e-invoice' : 'Not a structured e-invoice',
    inv.structured ? 'This invoice is a structured Peppol BIS 3.0 (EN 16931) file, which is the form the 2030 definition requires.' : 'From 1 July 2030 a PDF alone no longer counts as an e-invoice.');

  const cross = inv.sellerCountry && inv.buyerCountry && inv.sellerCountry !== inv.buyerCountry;
  const intraGoods = cats.has('K');
  const buyerPays = cats.has('AE');
  if (intraGoods || buyerPays) {
    // Time limit: 10 days after the chargeable event. The supply date stands in for the chargeable event here; for a payment on
    // account the event is the payment, which this record does not hold.
    if (inv.issueDate && inv.supplyDate) {
      const d = days(inv.supplyDate, inv.issueDate);
      add('invoice-rules-2030', d > 10 ? 'action' : 'ok', d > 10 ? `Issued ${d} days after the supply date` : 'Issued within 10 days',
        d > 10 ? `The rule from 1 July 2030 is no later than 10 days after the chargeable event. This invoice was issued ${d} days after its supply date, so it would be late. The supply date stands in for the chargeable event; for a payment on account use the payment date.`
          : `Issued ${Math.max(d, 0)} day(s) after its supply date. The rule from 1 July 2030 is no later than 10 days after the chargeable event (the supply date stands in for the event).`);
    }
    if (cross) add('dr-start', 'info', 'Would be reported invoice by invoice', `From 1 July 2030 the data of an intra-EU B2B supply like this one (${inv.sellerCountry} to ${inv.buyerCountry}) is transmitted when the invoice is issued, and EC Sales Lists end. Whether this supply falls under the reporting is for the tax adviser to confirm: the guide has not checked every case.`);
  } else {
    add('invoice-rules-2030', 'na', 'The 10-day issue rule does not apply to this invoice', 'It covers intra-EU supplies of goods (category K) and supplies where the customer pays the VAT (category AE). This invoice has neither.');
  }
  return out;
}

// Summary for a list of flagged invoices.
const summarise = (items) => {
  const s = { invoices: items.length, action: 0, ok: 0 };
  items.forEach((i) => { if (i.flags.some((f) => f.level === 'action')) s.action++; else s.ok++; });
  return s;
};
module.exports = { START, flags, rule, summarise, days };
