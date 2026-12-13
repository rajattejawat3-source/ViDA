// Invoice checker v1: reads a UBL invoice or credit note (text) and reports what is missing, inconsistent or doubtful, in plain
// language. It runs entirely in the browser; nothing is uploaded or stored. It is NOT a conformance validation: the official
// validation artefacts (EN 16931 and Peppol Schematron rules) are not run, and a clean result proves nothing about acceptance.
// Rules used are the ones the editor already applies (src/invoice-edit.js): the invoice content requirements, VAT number
// formats (src/vatnum.js), the Peppol BIS 3.0 identifiers (docs/peppol-bis-check.md) and the Dutch NLCIUS rules
// (docs/country-verify/nl-verified.md), plus arithmetic consistency of the totals.
(function (root) {
  const dep = (name, glob) => (typeof require === 'function' && typeof module !== 'undefined' ? require(name) : root[glob]);
  const VATNUM = dep('./vatnum', 'VATNUM');
  const { PEPPOL } = dep('./peppol', 'PEPPOLIDS');
  const MAX_BYTES = 2 * 1024 * 1024;

  // ---- a small XML reader: no DTD, no entities beyond the five standard ones and numeric references ----
  const local = (n) => n.slice(n.indexOf(':') + 1);
  const decode = (s) => s.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (m, e) => {
    if (e === 'lt') return '<'; if (e === 'gt') return '>'; if (e === 'amp') return '&'; if (e === 'quot') return '"'; if (e === 'apos') return "'";
    const c = e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : '';
  });
  function parseXml(text) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('Nothing to check: paste an invoice file or open one.');
    if (text.length > MAX_BYTES) throw new Error('The file is larger than 2 MB, which is more than an invoice needs.');
    if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw new Error('The file contains a document type declaration (DTD). It is not read, for safety.');
    const re = /<!--[^]*?-->|<\?[^]*?\?>|<!\[CDATA\[([^]*?)\]\]>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
    const rootNode = { name: '', attrs: {}, children: [], text: '' }, stack = [rootNode];
    let m, any = false;
    while ((m = re.exec(text))) {
      const top = stack[stack.length - 1];
      if (m[1] !== undefined) top.text += m[1];
      else if (m[2]) { if (stack.length < 2 || stack[stack.length - 1].raw !== m[2]) throw new Error(`The XML is not well formed: unexpected closing tag </${m[2]}>.`); stack.pop(); }
      else if (m[3]) {
        const attrs = {};
        (m[4] || '').replace(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, (_, k, a, b) => { attrs[local(k)] = decode(a !== undefined ? a : b); return ''; });
        const node = { name: local(m[3]), raw: m[3], attrs, children: [], text: '' };
        top.children.push(node); any = true;
        if (!m[5]) { stack.push(node); if (stack.length > 60) throw new Error('The XML is nested too deeply.'); }
      } else if (m[6] !== undefined) { if (m[6].trim() && stack.length < 2) throw new Error('The XML is not well formed: text outside the root element.'); top.text += decode(m[6]); }
    }
    if (!any) throw new Error('This does not look like XML. Paste the invoice file as text.');
    if (stack.length !== 1) throw new Error(`The XML is not well formed: <${stack[stack.length - 1].raw}> is not closed.`);
    if (rootNode.children.length !== 1) throw new Error('The XML is not well formed: it needs exactly one root element.');
    return rootNode.children[0];
  }

  const kids = (n, name) => (n ? n.children.filter((c) => c.name === name) : []);
  const at = (n, path) => path.split('/').reduce((cur, p) => (cur ? kids(cur, p)[0] : undefined), n);
  const val = (n, path) => { const x = at(n, path); const t = x ? x.text.trim() : ''; return t || null; };
  const num = (s) => (s != null && /^-?\d+(\.\d+)?$/.test(String(s).trim()) ? Number(s) : null);
  const near = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 0.011 : tol);
  const isoDate = (s) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return false; const d = new Date(`${s}T00:00:00Z`); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; };
  const m2 = (n) => n.toFixed(2);

  function party(p) {
    const ep = at(p, 'EndpointID');
    const legal = at(p, 'PartyLegalEntity/CompanyID');
    return {
      endpoint: ep && ep.text.trim() ? { scheme: ep.attrs.schemeID || null, id: ep.text.trim() } : null,
      name: val(p, 'PartyLegalEntity/RegistrationName') || val(p, 'PartyName/Name'),
      street: val(p, 'PostalAddress/StreetName'), city: val(p, 'PostalAddress/CityName'), country: val(p, 'PostalAddress/Country/IdentificationCode'),
      vatId: val(p, 'PartyTaxScheme/CompanyID'),
      legalId: legal && legal.text.trim() ? { scheme: legal.attrs.schemeID || null, id: legal.text.trim() } : null,
    };
  }

  // Returns { ok, error?, summary, issues: [{ level, field, message }] }. level: 'error' | 'warning'.
  function check(text) {
    let doc;
    try { doc = parseXml(text); } catch (e) { return { ok: false, error: e.message, issues: [], summary: null }; }
    if (doc.name === 'CrossIndustryInvoice') return { ok: false, error: 'This is a UN/CEFACT CII file. Version 1 of the checker reads UBL (Invoice and CreditNote) only.', issues: [], summary: null };
    if (doc.name !== 'Invoice' && doc.name !== 'CreditNote') return { ok: false, error: `This is not a UBL invoice or credit note (the root element is <${doc.name}>).`, issues: [], summary: null };
    const credit = doc.name === 'CreditNote';
    const out = [];
    const err = (field, message) => out.push({ level: 'error', field, message });
    const warn = (field, message) => out.push({ level: 'warning', field, message });

    const customization = val(doc, 'CustomizationID'), profile = val(doc, 'ProfileID');
    const peppol = !!customization && customization.startsWith(PEPPOL.customization);
    const seller = party(at(doc, 'AccountingSupplierParty/Party') || { children: [], text: '' });
    const buyer = party(at(doc, 'AccountingCustomerParty/Party') || { children: [], text: '' });
    const cur = val(doc, 'DocumentCurrencyCode');
    const issue = val(doc, 'IssueDate'), due = val(doc, credit ? 'PaymentMeans/PaymentDueDate' : 'DueDate');
    const number = val(doc, 'ID');
    const typeCode = val(doc, credit ? 'CreditNoteTypeCode' : 'InvoiceTypeCode');
    const lines = kids(doc, credit ? 'CreditNoteLine' : 'InvoiceLine');

    // Specification identifier
    if (!customization) err('CustomizationID', 'The specification identifier is missing (BT-24). Without it the receiver does not know which rules the file follows.');
    else if (!peppol && !customization.startsWith('urn:cen.eu:en16931:2017')) warn('CustomizationID', `The specification identifier (${customization}) is not one this checker knows, so only the general checks below were run.`);
    if (peppol && profile !== PEPPOL.profile) warn('ProfileID', `A Peppol BIS 3.0 file normally carries the process identifier ${PEPPOL.profile} (BT-23).`);

    // Content requirements, as in the editor (Art. 226 VAT Directive and the EN 16931 business terms)
    if (!number) err('ID', 'The invoice number is missing (Art. 226 VAT Directive, BT-1).');
    if (!issue) err('IssueDate', 'The issue date is missing (BT-2).'); else if (!isoDate(issue)) err('IssueDate', `The issue date (${issue}) is not a date in the form YYYY-MM-DD.`);
    if (!typeCode) warn(credit ? 'CreditNoteTypeCode' : 'InvoiceTypeCode', 'The document type code is missing (BT-3).');
    else if (credit && typeCode !== '381') warn('CreditNoteTypeCode', `A credit note normally carries type code 381, this one has ${typeCode}.`);
    else if (!credit && typeCode === '381') warn('InvoiceTypeCode', 'Type code 381 means credit note, but this document is an invoice.');
    if (!cur) err('DocumentCurrencyCode', 'The invoice currency is missing (BT-5).');
    if (due && isoDate(due) && isoDate(issue) && due < issue) warn('DueDate', 'The due date is before the issue date.');
    const addr = (p) => p.country && (p.street || p.city);
    if (!seller.name || !addr(seller)) err('seller', 'The supplier’s full name and address are required (Art. 226 VAT Directive, BT-27, BG-5).');
    if (!seller.vatId) err('seller.vatId', 'The supplier’s VAT identification number is required (Art. 226 VAT Directive, BT-31).');
    if (!buyer.name || !addr(buyer)) err('buyer', 'The customer’s full name and address are required (Art. 226 VAT Directive, BT-44, BG-8).');
    if (!lines.length) err('lines', 'The file has no invoice lines.');

    // VAT number formats (format only, not registration: ask VIES for that)
    const pre = (cc) => (cc === 'GR' ? 'EL' : cc);
    const vat = (field, p, who) => {
      if (!p.vatId) return null;
      const r = VATNUM.checkVatId(p.vatId);
      if (r.status === 'invalid') err(field, `${who} VAT number: ${r.message}`);
      else if (r.status === 'unchecked') warn(field, `${who} VAT number: ${r.message}`);
      if (r.status !== 'invalid' && r.prefix && p.country && r.prefix !== pre(p.country)) warn(field, `${who} VAT number starts with ${r.prefix}, but the address is in ${p.country}.`);
      return r;
    };
    vat('seller.vatId', seller, 'Supplier’s'); const buyerVat = vat('buyer.vatId', buyer, 'Customer’s');

    // VAT breakdown
    const subs = kids(doc, 'TaxTotal').flatMap((t) => kids(t, 'TaxSubtotal'));
    const cats = new Set();
    subs.forEach((s, i) => {
      const cat = val(s, 'TaxCategory/ID'), rate = num(val(s, 'TaxCategory/Percent')), taxable = num(val(s, 'TaxableAmount')), tax = num(val(s, 'TaxAmount'));
      const label = `VAT breakdown ${i + 1} (category ${cat || '?'})`;
      if (cat) cats.add(cat); else err('TaxCategory', `${label}: the VAT category code is missing (BT-118).`);
      if (rate == null && cat !== 'O') err('TaxCategory', `${label}: the VAT rate is missing (BT-119).`);
      if (rate != null && taxable != null && tax != null && !near(taxable * rate / 100, tax, 0.02)) err('TaxAmount', `${label}: ${m2(taxable)} at ${rate}% is ${m2(taxable * rate / 100)}, but the file states ${m2(tax)}.`);
      if (cat && ['Z', 'E', 'K', 'AE', 'G', 'O'].includes(cat) && rate != null && rate !== 0) err('TaxCategory', `${label}: this category has no VAT, but a rate of ${rate}% is stated.`);
      if (cat === 'S' && rate === 0) warn('TaxCategory', `${label}: the standard category with a 0% rate. Check the category.`);
      if (cat && ['E', 'K', 'AE', 'G', 'O'].includes(cat) && !val(s, 'TaxCategory/TaxExemptionReason') && !val(s, 'TaxCategory/TaxExemptionReasonCode')) warn('TaxExemptionReason', `${label}: an exemption reason or code is expected for this category (BT-120, BT-121).`);
    });
    if (cats.has('K') || cats.has('AE')) {
      if (!buyer.vatId) err('buyer.vatId', 'The customer’s VAT number is required here: the supply is an intra-Community supply or the customer accounts for the VAT (Art. 226(4), BT-48).');
      if (seller.country && buyer.country && seller.country === buyer.country) warn('buyer.vatId', 'Supplier and customer are in the same country. The exemption for an intra-Community supply (K) and the cross-border reverse charge apply to a customer in another member state.');
      else if (buyerVat && buyerVat.prefix && seller.country && buyerVat.prefix === pre(seller.country)) warn('buyer.vatId', 'The customer’s VAT number is from the supplier’s own member state, but this invoice uses a category for customers in another one.');
    }

    // Totals
    const lm = at(doc, 'LegalMonetaryTotal');
    const lineAmts = lines.map((l) => num(val(l, 'LineExtensionAmount')));
    if (lines.length && lineAmts.some((a) => a == null)) err('lines', 'A line has no readable net amount (LineExtensionAmount, BT-131).');
    const sumLines = lineAmts.every((a) => a != null) ? lineAmts.reduce((s, a) => s + a, 0) : null;
    const hasDocAllowance = kids(doc, 'AllowanceCharge').length > 0;
    const lineExt = num(val(lm, 'LineExtensionAmount')), exc = num(val(lm, 'TaxExclusiveAmount')), inc = num(val(lm, 'TaxInclusiveAmount')), pay = num(val(lm, 'PayableAmount')), prepaid = num(val(lm, 'PrepaidAmount')) || 0;
    const taxTotal = num(val(doc, 'TaxTotal/TaxAmount'));
    if (!lm) err('LegalMonetaryTotal', 'The document totals are missing (BG-22).');
    else {
      if (sumLines != null && lineExt != null && !near(sumLines, lineExt)) err('LineExtensionAmount', `The lines add up to ${m2(sumLines)}, but the sum of line net amounts states ${m2(lineExt)} (BT-106).`);
      if (!hasDocAllowance && lineExt != null && exc != null && !near(lineExt, exc)) err('TaxExclusiveAmount', `The total without VAT (${m2(exc)}) differs from the sum of the lines (${m2(lineExt)}), and the file has no document-level allowance or charge (BT-109).`);
      const subTax = subs.map((s) => num(val(s, 'TaxAmount')));
      if (subTax.length && subTax.every((a) => a != null) && taxTotal != null && !near(subTax.reduce((s, a) => s + a, 0), taxTotal)) err('TaxAmount', `The VAT breakdown adds up to ${m2(subTax.reduce((s, a) => s + a, 0))}, but the total VAT states ${m2(taxTotal)} (BT-110).`);
      if (exc != null && taxTotal != null && inc != null && !near(exc + taxTotal, inc)) err('TaxInclusiveAmount', `The total without VAT (${m2(exc)}) plus VAT (${m2(taxTotal)}) is ${m2(exc + taxTotal)}, but the total with VAT states ${m2(inc)} (BT-112).`);
      if (inc != null && pay != null && !near(inc - prepaid, pay)) err('PayableAmount', `The total with VAT (${m2(inc)}) less the amount already paid (${m2(prepaid)}) is ${m2(inc - prepaid)}, but the amount due states ${m2(pay)} (BT-115).`);
      if (pay == null) err('PayableAmount', 'The amount due is missing (BT-115).');
    }
    const sumTaxable = subs.map((s) => num(val(s, 'TaxableAmount')));
    if (sumLines != null && sumTaxable.length && sumTaxable.every((a) => a != null) && !hasDocAllowance && !near(sumTaxable.reduce((s, a) => s + a, 0), sumLines)) err('TaxableAmount', `The VAT breakdown covers ${m2(sumTaxable.reduce((s, a) => s + a, 0))} of net amounts, but the lines add up to ${m2(sumLines)}.`);
    lines.forEach((l, i) => {
      const q = num(val(l, credit ? 'CreditedQuantity' : 'InvoicedQuantity')), pr = num(val(l, 'Price/PriceAmount')), a = num(val(l, 'LineExtensionAmount'));
      if (q == null) err('lines', `Line ${i + 1}: the quantity is missing or not a number.`);
      if (!val(l, 'Item/Name') && !val(l, 'Item/Description')) err('lines', `Line ${i + 1}: the item name is missing (BT-153).`);
      if (!val(l, 'Item/ClassifiedTaxCategory/ID')) err('lines', `Line ${i + 1}: the VAT category is missing (BT-151).`);
      if (q != null && pr != null && a != null && !at(l, 'Price/BaseQuantity') && !kids(l, 'AllowanceCharge').length && !near(q * pr, a, 0.011 + Math.abs(q * pr) * 1e-9)) warn('lines', `Line ${i + 1}: ${q} × ${pr} is ${m2(q * pr)}, but the line net amount states ${m2(a)}.`);
    });

    if (credit && !val(doc, 'BillingReference/InvoiceDocumentReference/ID')) warn('BillingReference', 'Name the invoice this credit note corrects (preceding invoice reference, BT-25), so the customer can match the two.');

    // Peppol BIS 3.0 (docs/peppol-bis-check.md): electronic addresses, buyer reference, no empty elements
    if (peppol) {
      [[seller, 'supplier', 'BT-34', 'R020'], [buyer, 'customer', 'BT-49', 'R010']].forEach(([p, who, bt, rule]) => {
        if (!p.endpoint) err(`${who}.endpoint`, `Peppol: the ${who}’s electronic address (${bt}) is required (rule PEPPOL-EN16931-${rule}).`);
        else if (!p.endpoint.scheme || !PEPPOL.eas.includes(p.endpoint.scheme)) err(`${who}.endpoint`, `Peppol: the ${who}’s electronic address scheme (${p.endpoint.scheme || 'missing'}) is not in the Peppol scheme code list (rule PEPPOL-EN16931-CL008).`);
      });
      if (!val(doc, 'BuyerReference') && !val(doc, 'OrderReference/ID')) err('BuyerReference', 'Peppol: a buyer reference or purchase order reference is required (rule PEPPOL-EN16931-R003).');
      let empties = 0; const walk = (n) => { if (!n.children.length && !n.text.trim() && !Object.keys(n.attrs).length) empties++; n.children.forEach(walk); }; walk(doc);
      if (empties) warn('document', `Peppol: ${empties} element(s) are empty. The Peppol rules say a document must not contain empty elements (PEPPOL-EN16931-R008).`);
    }
    // Netherlands: NLCIUS BR-NL-1, BR-NL-2, BR-NL-10 and Peppol NL-R-003 (docs/country-verify/nl-verified.md, rows 26 to 29, P1.8)
    if (peppol && seller.country === 'NL') {
      const ok = (p) => p.legalId && ['0106', '0190'].includes(p.legalId.scheme);
      if (!ok(seller)) err('seller.legalId', 'Netherlands: a Dutch supplier must give its KvK number (scheme 0106) or OIN (scheme 0190) as the legal entity identifier (NLCIUS BR-NL-1; Peppol rule NL-R-003).');
      if (buyer.country === 'NL' && !ok(buyer)) warn('buyer.legalId', 'Netherlands: NLCIUS, used for invoices to Dutch public bodies, requires the customer’s KvK number (scheme 0106) or OIN (scheme 0190) when both parties are Dutch (BR-NL-10).');
    }

    const grossLike = pay != null ? pay : inc;
    return { ok: true, issues: out, summary: {
      type: credit ? 'Credit note' : 'Invoice', number, issueDate: issue, currency: cur, format: peppol ? 'Peppol BIS Billing 3.0' : (customization ? 'EN 16931 (generic)' : 'unknown'),
      seller: { name: seller.name, vatId: seller.vatId, country: seller.country }, buyer: { name: buyer.name, vatId: buyer.vatId, country: buyer.country },
      lines: lines.length, net: exc, vat: taxTotal, total: grossLike, categories: [...cats],
    } };
  }
  const api = { check, parseXml };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CHK = api;
})(typeof window !== 'undefined' ? window : this);
