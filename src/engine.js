// Turns a selection (member state, sector, place of supply, customer type)
// into a verdict, a requirement list and a sample invoice.
const { getCountry, isLive, listCountries, isChecked, statusChecked, statusType, profileCheck, VIDA_TIMELINE } = require('./countries');
const { classify, splitItems } = require('./products');
const CHECKLISTS = require('./checklists');
const { cleanEdit, checkInvoice, parseEndpoint, PEPPOL } = require('./invoice-edit');
const SUPPLY = require('./supply');

const SECTORS = {
  retail: { name: 'Retail', defaultCustomer: 'b2c', lines: [['Office chair, model Ergo 200', 2, 'pcs', 149.0], ['Desk lamp, LED', 4, 'pcs', 24.5]] },
  wholesale: { name: 'Wholesale', defaultCustomer: 'b2b', lines: [['Printer paper A4, 80 g, pallet', 3, 'pallet', 410.0], ['Toner cartridge, black', 40, 'pcs', 38.0]] },
  manufacturing: { name: 'Manufacturing', defaultCustomer: 'b2b', lines: [['Steel bracket, type S-40', 500, 'pcs', 3.2], ['Custom tooling', 1, 'pcs', 1250.0]] },
  services: { name: 'Professional services', defaultCustomer: 'b2b', lines: [['Consultancy, October 2026', 32, 'hours', 120.0], ['Travel expenses', 1, 'item', 185.0]] },
  construction: { name: 'Construction', defaultCustomer: 'b2b', lines: [['Installation works, phase 2', 1, 'item', 8400.0], ['Materials', 1, 'item', 2150.0]] },
  ecommerce: { name: 'E-commerce', defaultCustomer: 'b2c', lines: [['Wireless headphones', 1, 'pcs', 89.0], ['Shipping', 1, 'item', 6.95]] },
  hospitality: { name: 'Hospitality', defaultCustomer: 'b2c', lines: [['Event room hire, 1 day', 1, 'day', 650.0], ['Audiovisual equipment hire', 1, 'item', 180.0]] },
  airlines: { name: 'Airlines', defaultCustomer: 'b2c', lines: [['Passenger air ticket, economy, outbound', 2, 'pcs', 180.0], ['Passenger air ticket, economy, return', 2, 'pcs', 160.0]] },
};

// Airline wording. Passenger transport follows Art. 48, so a cross-border case never uses the reverse charge,
// the goods exemption or the destination country's rate. Country data lives in `airline` on a profile:
// { domesticRate, domesticBasis, international }.
const ART48 = 'Passenger transport is taxed where the transport takes place, in proportion to the distance (Art. 48 VAT Directive).';
const ART148 = 'Fuel, aircraft and related services for airlines operating chiefly on international routes are exempt (Art. 148 VAT Directive).';
// Invoice wording for a line that carries no VAT (BT-120), by EN 16931 VAT category.
const MENTION = { E: 'VAT exempt: no VAT is charged', K: 'Exempt intra-Community supply of goods (Art. 138(1) Directive 2006/112/EC)', AE: 'Reverse charge – VAT to be accounted for by the customer (Art. 196 VAT Directive)' };
const SAMPLE_DOMESTIC = 'The sample invoice shows the supplier’s domestic treatment.';
const PRODUCT_NOTE = 'The sample invoice has one line for each item you entered, each with the VAT rate for its category.';

const CUSTOMER_TYPES = { b2b: 'Business (B2B)', b2c: 'Consumer (B2C)', b2g: 'Public body (B2G)' };
const SERVICE_SECTORS = ['services', 'construction', 'hospitality'];
const round2 = (n) => Math.round(n * 100) / 100;

const DAY_MS = 86400000;
const utcDay = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) ? Date.parse(d + 'T00:00:00Z') : NaN;

// Readiness checklist for a domestic supply: items matching the customer type, with status and days to go.
// Only items with a saved record (checked: true) keep their deadline and status; the others show "date not yet checked".
function buildChecklist(state, crossBorder, customer, todayIso) {
  const list = Object.hasOwn(CHECKLISTS, state) ? CHECKLISTS[state] : null;
  if (!list || crossBorder) return null;
  let today = utcDay(todayIso);
  if (Number.isNaN(today)) today = utcDay(new Date().toISOString().slice(0, 10));
  const items = list.filter((i) => i.scope === 'all' || i.scope === customer).map((i) => {
    const dateVerified = i.checked === true;
    if (!dateVerified) return { ...i, deadline: null, status: null, daysTo: null, dateVerified };
    const due = i.deadline ? utcDay(i.deadline) : NaN;
    const future = !Number.isNaN(due) && due > today;
    return { ...i, status: i.planned ? 'Planned' : future ? 'Upcoming' : 'In force', daysTo: future ? Math.round((due - today) / DAY_MS) : null, dateVerified };
  });
  return items.length ? { items } : null;
}

// edit (optional): the invoice editor's details { number, reference, issueDate, supplyDate, dueDate, seller, buyer, lines }.
function assess({ state, sector, placeOfSupply, customer, description, today, edit, vatMode }) {
  const c = getCountry(state);
  const pos = getCountry(placeOfSupply);
  const sec = Object.hasOwn(SECTORS, sector) ? SECTORS[sector] : null;
  if (!c || !pos || !sec || !Object.hasOwn(CUSTOMER_TYPES, customer) || !isLive(state)) return null;

  const crossBorder = state !== placeOfSupply;
  const isService = SERVICE_SECTORS.includes(sector);
  const isAirline = sector === 'airlines';
  const airline = (isAirline && c.airline) || {};
  const airlineIntl = [ART48, ...(airline.international ? [airline.international] : []), SAMPLE_DOMESTIC];
  // Goods or services, line by line (src/supply.js): each line gets its kind (chosen in the editor, from its product
  // category, from keywords or from the sector), then its treatment: whose VAT applies, the VAT category, who pays and
  // the invoice wording. Its reduced rate is looked up in the member state whose VAT applies.
  const ed = cleanEdit(edit);
  const editLines = ed && ed.lines.length ? ed.lines : null;
  const sctx = { customer, crossBorder, supplier: c, customerState: pos };
  const lineCase = (text, chosen) => {
    const first = classify(text, c.code, c.name, today);
    const kind = isAirline && !chosen ? SUPPLY.kindOf('', sector, null, 'passenger') : SUPPLY.kindOf(text, sector, first.matches.length === 1 ? first.matches[0].id : null, chosen);
    const t = SUPPLY.treat(kind.kind, sctx);
    const rs = t.taxState || c;
    return { text, kind, t, rateState: rs, cls: rs.code === c.code ? first : classify(text, rs.code, rs.name, today) };
  };
  const items = (editLines ? editLines.map((l) => ({ text: l.desc, chosen: l.kind })) : splitItems(description).map((text) => ({ text, chosen: vatMode === 'exemptgoods' || vatMode === 'exemptservices' ? vatMode : null })))
    .map((x) => lineCase(x.text, x.chosen));
  const allMatches = [];
  items.forEach((it) => it.cls.matches.forEach((m) => { if (!allMatches.some((x) => x.id === m.id)) allMatches.push(m); }));
  const itemStates = [...new Set(items.map((it) => it.rateState.name))];
  const product = {
    input: editLines ? editLines.map((l) => l.desc).join(', ') : String(description == null ? '' : description).trim().slice(0, 200).trim(),
    country: itemStates.length === 1 ? itemStates[0] : (itemStates.length ? itemStates.join(' and ') : c.name),
    items: items.map((it) => ({ input: it.text, matches: it.cls.matches, message: it.cls.message, kind: it.kind.kind, kindName: it.kind.name, country: it.rateState.name })),
    matches: allMatches,
    message: allMatches.length ? null : (items.length ? items[0].cls.message : null),
  };
  const hasItems = items.length > 0;

  // ---- verdict ----
  // Every verdict line carries whether a saved Growth record covers it (verified). Engine lines the COO audit found
  // without a record (Art. 48 and 148, the EUR 10,000 rule, the IT/PL/FR cross-border notes, airline data) are false.
  const lines = (pairs) => ({ details: pairs.map((p) => p[0]), detailsVerified: pairs.map((p) => p[1]) });
  const airlinePairs = [[ART48, false], ...(airline.international ? [[airline.international, false]] : []), [SAMPLE_DOMESTIC, true]];
  let verdict;
  if (crossBorder && customer !== 'b2c') {
    verdict = {
      status: 'planned',
      headline: `No EU-wide e-invoicing mandate yet for this cross-border supply; it becomes mandatory on 1 July 2030 under ViDA.`,
      verified: true,
      ...lines([
        ...(isAirline ? airlinePairs : []),
        [`The invoice follows the rules of ${c.name}, the supplier’s member state. Domestic e-invoicing mandates generally cover only supplies between locally established businesses.`, true],
        ...(isAirline ? [] : [[isService
          ? `${customer === 'b2g' ? `For a service taxable in ${pos.name} and supplied to a public body that is a taxable person` : `For a B2B service taxable in ${pos.name}`}, the customer accounts for the VAT and the invoice must say “Reverse charge”.`
          : `For goods dispatched to a business in ${pos.name}, the intra-Community supply is exempt, provided the customer’s VAT ID is valid and the goods leave ${c.name}.`, true]]),
        ['From 1 July 2030 the invoice must be a structured EN 16931 e-invoice, issued no later than 10 days after the chargeable event, and its data reported digitally.', true],
        ...(state === 'IT' ? [['Italy already requires the data of this invoice to be sent to SdI. In practice the supplier issues it in FatturaPA format with recipient code XXXXXXX and gives the foreign customer a copy by other means.', false]] : []),
        ...(state === 'PL' ? [['Poland: invoices issued under Polish rules, including intra-EU supplies, go through KSeF.', false]] : []),
        ...(state === 'FR' ? [['France: cross-border B2B transactions fall under e-reporting rather than e-invoicing.', false]] : []),
      ]),
      formats: ['EN 16931 (from 1 July 2030)'], channel: null, formatsVerified: true,
    };
  } else if (crossBorder) {
    verdict = {
      status: 'voluntary',
      headline: 'No e-invoicing mandate for cross-border sales to consumers.',
      verified: true,
      ...lines([
        ...(isAirline ? airlinePairs : [isService
          ? ['B2C services are normally taxed where the supplier is established, with exceptions such as services connected with immovable property, which are taxed where the property is. No e-invoicing mandate applies.', false]
          : [`VAT is due in ${pos.name} once combined EU cross-border B2C sales of goods and of telecommunications, broadcasting and electronic services exceed €10,000 in the current or previous year. Below that, the supplier's own VAT may be charged. Under the Union OSS, EU rules do not require an invoice for distance sales of goods to consumers. If you issue one, the invoicing rules of your member state of identification apply.`, false]]),
        ['ViDA does not extend mandatory e-invoicing to B2C supplies.', true],
      ]),
      formats: [], channel: null, formatsVerified: true,
    };
  } else {
    const m = c[customer];
    verdict = { ...m, verified: isChecked(state, `${customer}.status`), detailsVerified: (m.details || []).map((d, i) => isChecked(state, `${customer}.details[${i}]`)),
      formatsVerified: isChecked(state, `${customer}.formats`), channelVerified: isChecked(state, `${customer}.channel`) };
  }

  // structured = an EN 16931 e-invoice is mandatory or the normal route for this case
  const structured = customer !== 'b2c' || (!crossBorder && verdict.status === 'mandatory');

  // ---- sample invoice ----
  const airlineRate = typeof airline.domesticRate === 'number' ? airline.domesticRate : c.standardRate;
  const airlineVerified = !(isAirline && typeof airline.domesticRate === 'number');
  // The treatment fields every line carries, from src/supply.js.
  const treatFields = (kind, t) => ({ kind: kind.kind, kindName: kind.name, kindHow: kind.how, nature: kind.nature, category: t.category, charged: t.charge, payer: t.payer,
    taxState: t.taxState ? t.taxState.code : null, mention: t.mention, treatment: { rule: t.rule, basis: t.basis, note: t.note, verified: t.verified, ruleId: t.ruleId } });
  // One line per entered item, each with its own treatment and rate: no VAT where the customer accounts for it or the
  // supply is exempt; otherwise the verified reduced rate of the state whose VAT applies when exactly one category
  // matched with a single rate, else that state's standard rate, with a note saying why.
  const itemLine = (it) => {
    const base = { desc: it.text, ...treatFields(it.kind, it.t) };
    if (it.t.category === 'E') return { ...base, rate: 0, rateSource: 'exempt', rateNote: 'Marked as VAT exempt: no VAT is charged. Whether the supply is exempt is not checked here.', rateVerified: true };
    if (!it.t.charge) return { ...base, rate: 0, rateSource: 'reverse', rateNote: null, rateVerified: true };
    if (isAirline && it.kind.kind === 'passenger') return { ...base, rate: airlineRate, rateSource: 'sector', rateNote: null, rateVerified: airlineVerified };
    const rs = it.rateState, ms = it.cls.matches, one = ms.length === 1 ? ms[0] : null;
    if (one && typeof one.rate === 'number') return { ...base, rate: one.rate, rateSource: 'product', rateNote: `${one.name}: ${one.rate}% in ${rs.name}`, rateVerified: true };
    const why = one ? (one.checked ? `${one.name}: the rate in ${rs.name} depends on the exact item, so the standard rate is shown` : `${one.name}: the reduced rate for ${rs.name} is not yet checked, so the standard rate is shown`)
      : ms.length > 1 ? 'More than one category matched; enter the items separately (comma between them)'
        : `No reduced-rate category matched, so the ${rs.name} standard rate is shown`;
    return { ...base, rate: rs.standardRate, rateSource: one ? (one.checked ? 'item-decides' : 'unchecked') : (ms.length > 1 ? 'ambiguous' : 'no-match'), rateNote: why, rateVerified: true };
  };
  const sectorLines = (c.sectorLines && c.sectorLines[sector]) || sec.lines;
  const sectorKind = SUPPLY.kindOf('', sector, null, null);
  const sectorT = SUPPLY.treat(sectorKind.kind, sctx);
  const sectorRate = !sectorT.charge ? 0 : isAirline ? airlineRate : (sectorT.taxState || c).standardRate;
  const invLines = (hasItems
    ? items.map((it, i) => Object.assign({ qty: 1, unit: 'item', price: 100.0 }, editLines ? { qty: editLines[i].qty, unit: editLines[i].unit, price: editLines[i].price } : {}, itemLine(it)))
    : sectorLines.map(([desc, qty, unit, price]) => ({ desc, qty, unit, price, ...treatFields(sectorKind, sectorT), rate: sectorRate, rateSource: sectorT.charge ? 'sector' : (sectorT.category === 'E' ? 'exempt' : 'reverse'), rateNote: null, rateVerified: !sectorT.charge || airlineVerified })))
    .map((l, i) => Object.assign(l, { id: i + 1, net: round2(l.qty * l.price) }));
  // reverseCharge: at least one line where the customer accounts for the VAT or the supply is an exempt intra-Community
  // supply; the customer's VAT number is then mandatory.
  const reverseCharge = invLines.some((l) => l.category === 'K' || l.category === 'AE');
  const hasK = invLines.some((l) => l.category === 'K'), hasAE = invLines.some((l) => l.category === 'AE'), hasE = invLines.some((l) => l.category === 'E');
  const productRate = invLines.some((l) => l.rateSource === 'product') ? true : null;
  // VAT breakdown per rate (EN 16931 BG-23): one taxable amount and one VAT amount for each rate on the invoice.
  const byRate = {};
  // One group per VAT category and rate (an exempt intra-Community supply and a reverse-charged service are both 0% but
  // separate groups, each with its own wording).
  invLines.forEach((l) => { const k = `${l.category}|${l.rate}`; byRate[k] = byRate[k] || { rate: l.rate, category: l.category, net: 0, reason: l.category === 'S' ? null : (l.category === 'E' && ed && ed.exemptReason ? ed.exemptReason : MENTION[l.category]) }; byRate[k].net = round2(byRate[k].net + l.net); });
  const breakdown = Object.values(byRate).sort((a, b) => b.rate - a.rate || a.category.localeCompare(b.category)).map((g) => ({ rate: g.rate, category: g.category, reason: g.reason, net: g.net, vat: round2(g.net * g.rate / 100) }));
  const net = round2(invLines.reduce((s2, l) => s2 + l.net, 0));
  const vat = round2(breakdown.reduce((s2, g) => s2 + g.vat, 0));
  const rate = new Set(breakdown.map((g) => g.rate)).size === 1 ? breakdown[0].rate : null;
  const buyerVat = pos.vatIdExample.replace(/1/, '9');
  const buyerAddress = (!crossBorder && c.sample && c.sample.buyerAddress) || `25 Market Road, 2000 BB Town, ${pos.name}`;
  const invoice = {
    number: `INV-2026-${String(1042)}`,
    issueDate: '2026-11-16', supplyDate: '2026-11-12', dueDate: '2026-12-16',
    currency: c.currency,
    seller: { name: `Example ${sec.name} ${c.suffix || { NL: 'B.V.', DE: 'GmbH', IT: 'S.r.l.', ES: 'S.L.' }[state] || 'Ltd'}`, address: (c.sample && c.sample.sellerAddress) || `1 Sample Street, 1000 AA Capital City, ${c.name}`, vatId: c.vatIdExample, country: state },
    buyer: customer === 'b2c'
      ? { name: 'J. Consumer', address: buyerAddress, vatId: null, country: placeOfSupply }
      : { name: customer === 'b2g' ? ((!crossBorder && c.sample && c.sample.publicBuyer) || 'Municipality of Town') : ((!crossBorder && c.sample && c.sample.businessBuyer) || 'Customer Trading Ltd'), address: buyerAddress, vatId: buyerVat, country: placeOfSupply },
    lines: invLines, rate, breakdown, mixedRates: breakdown.length > 1, net, vat, gross: round2(net + vat),
    // Standard rates are checked against the Commission's TEDB (GV4-1) and product cells against TEDB and national law
    // (GV4-6); airline domestic rates from the profile have no record yet and stay "not yet checked". A reverse-charge or
    // exempt line shows 0% and states no national rate.
    rateVerified: invLines.every((l) => l.rateVerified),
    vatCategory: breakdown.length === 1 ? breakdown[0].category : null,
    mentions: [hasK ? MENTION.K : null, hasAE ? MENTION.AE : null, hasE ? ((ed && ed.exemptReason) || MENTION.E) : null].filter(Boolean),
    exemptionText: [hasK ? MENTION.K : null, hasAE ? MENTION.AE : null, hasE ? ((ed && ed.exemptReason) || MENTION.E) : null].filter(Boolean).join(' · ') || null,
    mixedNature: new Set(invLines.map((l) => l.nature)).size > 1,
    iban: (c.sample && c.sample.iban) || `${state}00 BANK 0123 4567 89`,
    payRef: 'INV-2026-1042',
    buyerRef: 'PO-2026-0457',
    docType: 'invoice', typeCode: 380, format: 'en16931', original: null,
  };
  // The editor's details replace the sample values field by field; an empty field keeps the sample value, except the
  // parties, which keep only what was typed once any of their fields is filled (so a check never mixes in sample data).
  let check = null;
  if (ed) {
    ['number', 'issueDate', 'supplyDate', 'dueDate', 'buyerRef'].forEach((k) => { if (ed[k]) invoice[k] = ed[k]; });
    if (ed.iban) invoice.iban = ed.iban;
    invoice.buyerRefEntered = !!ed.buyerRef;
    invoice.exemptReason = ed.exemptReason || '';
    invoice.docType = ed.docType;
    invoice.typeCode = ed.docType === 'credit' ? 381 : 380;
    invoice.format = ed.format;
    invoice.original = ed.original.number || ed.original.issueDate ? ed.original : null;
    if (ed.number) invoice.payRef = ed.reference || ed.number;
    else if (ed.reference) invoice.payRef = ed.reference;
    ['seller', 'buyer'].forEach((k) => {
      const p = ed[k];
      if (p.name || p.address || p.vatId) invoice[k] = { ...invoice[k], name: p.name, address: p.address, vatId: k === 'buyer' && customer === 'b2c' && !p.vatId ? null : p.vatId };
      invoice[k].legalIdRaw = p.legalId || null;
      invoice[k].legalId = parseEndpoint(p.legalId);
      invoice[k].endpointRaw = p.endpoint || null;
      invoice[k].endpoint = parseEndpoint(p.endpoint);
    });
    invoice.edited = true;
    check = checkInvoice(invoice, { state, placeOfSupply, customer, reverseCharge, hasExempt: hasE, stateName: c.name, posName: pos.name }, ed);
  }

  // ---- requirements (n matches the marker on the sample invoice) ----
  const R = [];
  // codeVerified: the 27 EN 16931 codes below were checked on 30 November 2026 against the EN 16931-1:2026 semantic model as
  // reproduced in the Spanish B2B specification, Orden HAC/1028/2026 (growth-verification-4 batch 5; codeCheck 'O'), except
  // BT-72, which is not in that annex and rests on a search extract of the German federal mapping (codeCheck 'S').
  const add = (key, label, basis, bt, scope, note) => R.push({ n: R.length + 1, key, label, basis, bt, scope, note: note || null, verified: true, codeVerified: true, codeCheck: key === 'supplyDate' ? 'S' : 'O', noteVerified: true });
  add('number', 'Sequential invoice number', 'Art. 226 VAT Directive', 'BT-1', 'vat');
  add('issueDate', 'Date of issue', 'Art. 226 VAT Directive', 'BT-2', 'vat');
  add('supplyDate', 'Date of supply, if different from the issue date', 'Art. 226 VAT Directive', 'BT-72', 'vat');
  add('seller', 'Supplier’s full name and address', 'Art. 226 VAT Directive', 'BT-27, BG-5', 'vat');
  add('sellerVat', 'Supplier’s VAT identification number', 'Art. 226 VAT Directive', 'BT-31', 'vat');
  add('buyer', 'Customer’s full name and address', 'Art. 226 VAT Directive', 'BT-44, BG-8', 'vat');
  if (customer !== 'b2c') add('buyerVat', 'Customer’s VAT identification number', 'Art. 226(4)', 'BT-48', 'vat', reverseCharge ? 'Mandatory here: the customer is liable for the VAT or the supply is an intra-Community supply.' : 'Mandatory under EU law only where the customer is liable for the VAT; many member states and e-invoice formats expect it for all B2B invoices.');
  add('lines', 'Quantity and nature of the goods, or extent and nature of the services', 'Art. 226 VAT Directive', 'BT-129, BT-153', 'vat');
  add('price', 'Unit price excluding VAT, and any discounts not included in it', 'Art. 226 VAT Directive', 'BT-146', 'vat');
  add('rate', 'VAT rate applied', 'Art. 226 VAT Directive', 'BT-119, BT-152', 'vat');
  add('taxable', 'Taxable amount per rate or exemption', 'Art. 226 VAT Directive', 'BT-116', 'vat');
  add('vatAmount', 'VAT amount payable', 'Art. 226 VAT Directive', 'BT-117, BT-110', 'vat');
  if (reverseCharge) add('exemption', hasK && hasAE ? 'Reference to the exemption for the goods, and the words “Reverse charge” for the services' : hasAE ? 'The words “Reverse charge”' : 'Reference to the exemption for the intra-Community supply', hasAE ? (hasK ? 'Art. 226 VAT Directive; Art. 226(11a)' : 'Art. 226(11a)') : 'Art. 226 VAT Directive', 'BT-120, BT-121', 'vat');
  if (structured) {
    add('spec', 'Specification identifier, invoice type code and currency code', 'EN 16931', 'BT-24, BT-3, BT-5', 'en16931', 'These identify the standard and profile the file follows; they have no place on a paper invoice.');
    add('totals', 'Document totals: net, VAT, gross and amount due', 'EN 16931', 'BT-109, BT-110, BT-112, BT-115', 'en16931');
    add('payment', 'Payment instructions: payment means code and account', 'EN 16931', 'BT-81, BT-84', 'en16931', crossBorder ? 'Required when payment details are given. Whether ViDA adds payment details to the mandatory invoice content from 1 July 2030 is not yet checked.' : 'Required when payment details are given.');
  }
  if (c.national) {
    for (const [fi, f] of c.national.entries()) {
      if (crossBorder && !f.crossBorder) continue;
      if (f.structuredOnly && !structured) continue;
      if (f.only && !f.only.includes(customer)) continue;
      // National fields are "not yet checked" unless the field has a record (country verification, e.g. CV-BE row 23). Their
      // field codes are never recorded so far.
      const nv = isChecked(state, `national[${fi}]`);
      R.push({ n: R.length + 1, key: `nat${R.length}`, label: f.label, basis: f.basis, bt: f.bt, scope: 'national', note: f.note, value: f.value, local: f.local || null, verified: nv, codeVerified: false, noteVerified: nv });
    }
  }

  if (c.terms) for (const q of R) if (c.terms[q.key]) q.local = c.terms[q.key];
  if (c.reqNotes && !crossBorder) for (const q of R) if (c.reqNotes[q.key]) { q.note = q.note ? `${q.note} ${c.reqNotes[q.key]}` : c.reqNotes[q.key]; q.noteVerified = false; }

  // notesVerified[i] is false where the note has no saved record (sector notes, Art. 48 and 148, the EUR 10,000 rule,
  // simplified-invoice limits without a record).
  const notes = [], notesVerified = [];
  const note = (text, verified) => { notes.push(text); notesVerified.push(verified !== false); };
  const sn = !crossBorder && c.sectorNotes && c.sectorNotes[sector];
  if (sn) [...(sn.all || []), ...(sn[customer] || [])].filter((n) => !hasItems || !n.startsWith('The sample uses items taxed')).forEach((n) => note(n, false));
  if (isAirline) {
    if (!crossBorder) note(ART48, false);
    note(ART148, false);
    if (typeof airline.domesticRate !== 'number' && !hasItems) note(`The domestic rate for passenger air transport in ${c.name} has not been source-checked yet; the sample invoice uses the standard rate.`);
  }
  if (hasItems && !reverseCharge) note(PRODUCT_NOTE);
  // Cross-border B2C goods: the sample uses the destination rate, which applies only above the EUR 10,000 EU-wide limit.
  if (invLines.some((l) => l.treatment.ruleId === 'goods-b2c') && productRate === null) {
    note(`The sample invoice assumes EU-wide cross-border sales to consumers above €10,000, so it uses the ${pos.name} rate. Below the limit, the ${c.name} rate may be charged instead.`, false);
  }
  if (customer === 'b2c' && c.simplified && !crossBorder) note(c.simplified, isChecked(state, 'simplified'));
  const eTags = 'The requirements tagged “E-invoice standard”, and national fields that cite an e-invoice format, apply only if you send a structured e-invoice; they are not needed on a paper or PDF invoice.';
  if (structured && verdict.status === 'phased') note(`Until issuing e-invoices becomes mandatory for the supplier: ${eTags[0].toLowerCase()}${eTags.slice(1)}`);
  else if (structured && verdict.status !== 'mandatory' && !(crossBorder && (state === 'IT' || state === 'PL'))) note(`E-invoicing is not mandatory for this supply today. ${eTags}`);
  // PS-12: EN 16931 allows K and AE lines on one invoice (one VAT breakdown group each); national CIUS rules were not checked.
  if (hasK && hasAE) note('This invoice has an exempt intra-Community supply of goods (category K) and a reverse-charged service (category AE). The EN 16931 rules allow both on one invoice, with one VAT breakdown group each; it then needs both VAT numbers, the delivery date or invoicing period and the deliver-to country. National e-invoice formats may add restrictions.', true);
  if (invoice.mixedNature) note('This invoice has both goods and services. Each line follows its own place-of-supply rule, shown under the line, and the VAT breakdown has one group per VAT category and rate.', false);
  if (sector === 'retail' && customer === 'b2c') note('The sample shows a full VAT invoice so that every requirement is visible; in practice a retailer usually issues a receipt or simplified invoice to consumers.');
  if (sector === 'construction' && !crossBorder && customer === 'b2b' && !sn) note('Many member states apply a domestic reverse charge to construction and subcontracting. If it applies, no VAT is charged and the invoice must say “Reverse charge”.');
  if (c.depth === 'standard') {
    note(`${c.name} has a standard profile: it covers the e-invoicing status, formats and key dates. Local terms, sector notes and detailed invoicing rules have not been added yet.`);
    if (sector === 'hospitality' && !crossBorder) note('The sample uses items taxed at the standard rate. Accommodation and restaurant services are often taxed at a reduced rate.');
  }

  return {
    selection: { state: c.name, stateCode: state, sector: sec.name, placeOfSupply: pos.name, customer: CUSTOMER_TYPES[customer], crossBorder },
    product, verdict, structured, invoice, check, requirements: R, notes, notesVerified,
    timeline: [...(c.timeline || []).map((t, i) => ({ ...t, scope: c.name, verified: isChecked(state, `timeline[${i}]`) })), ...VIDA_TIMELINE.map((t) => ({ ...t, scope: 'EU (ViDA)', verified: true }))],
    checklist: buildChecklist(state, crossBorder, customer, today),
    lang: c.lang || 'en', rules: c.rules || [], rulesTitle: c.rulesTitle || null,
    sources: c.sources || [], lastReviewed: c.lastReviewed, statusChecked: statusChecked(state), statusType: statusType(state), ...profileCheck(state, (c.timeline || []).length),
    xml: structured ? toUbl(invoice, c, R) : null,
    nativeFormat: (!crossBorder && c.nativeFormat) || null,
  };
}

// ---------- timeline dates and country comparison ----------
const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const pad = (n) => String(n).padStart(2, '0');

// 'D Mon YYYY' -> 'YYYY-MM-DD', 'Mon YYYY' -> 'YYYY-MM', 'YYYY' -> 'YYYY'; anything else -> null.
// A trailing (planned), (estimate) or (draft) is ignored.
function timelineIso(text) {
  if (typeof text !== 'string') return null;
  const t = text.replace(/\s*\((?:planned|estimate|draft)\)\s*$/i, '').trim();
  let m = /^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(t);
  if (m && Object.hasOwn(MONTHS, m[2])) {
    const d = Number(m[1]);
    return d >= 1 && d <= 31 ? `${m[3]}-${pad(MONTHS[m[2]])}-${pad(d)}` : null;
  }
  m = /^([A-Z][a-z]{2}) (\d{4})$/.exec(t);
  if (m && Object.hasOwn(MONTHS, m[1])) return `${m[2]}-${pad(MONTHS[m[1]])}`;
  m = /^(\d{4})$/.exec(t);
  return m ? m[1] : null;
}

const isoDay = (v) => {
  const d = v instanceof Date ? v : new Date(v === undefined ? Date.now() : v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
};
const fullIso = (iso) => (iso.length === 4 ? `${iso}-01-01` : iso.length === 7 ? `${iso}-01` : iso);
const dayNumber = (iso) => Date.parse(`${iso}T00:00:00Z`) / 86400000;

function reviewFlag(lastReviewed, asOfDay) {
  if (!lastReviewed) return 'unreviewed';
  const age = dayNumber(asOfDay) - dayNumber(String(lastReviewed));
  if (Number.isNaN(age)) return 'unreviewed';
  return age > 90 ? 'old' : 'ok';
}

// Domestic supply in each chosen member state, using the current sector, customer and description.
// Each country goes through assess() once; no rule logic is repeated here.
function compare(sel, codes, asOf) {
  const s = sel || {};
  const asOfDay = isoDay(asOf);
  const distinct = [];
  for (const c of Array.isArray(codes) ? codes : []) {
    const code = String(c == null ? '' : c).trim().toUpperCase().slice(0, 8);
    if (code && !distinct.includes(code)) distinct.push(code);
  }
  const valid = distinct.filter((c) => getCountry(c));
  if (valid.length < 2) return { error: 'Choose at least two member states.' };
  if (distinct.length > 4) return { error: 'Choose at most four member states.' };
  if (!asOfDay) return { error: 'The date to compare from is not valid.' };

  const rows = distinct.map((code) => {
    const c = getCountry(code);
    const r = c ? assess({ state: code, sector: s.sector, placeOfSupply: code, customer: s.customer, description: s.description }) : null;
    if (!r) return { code, name: c ? c.name : code, ok: false, status: null, headline: 'No data', formats: [], channel: null, depth: 'full', lastReviewed: null, statusChecked: null, verified: false, nextDate: null, nextText: null, sourceCount: 0, flag: null };
    let next = null;
    for (const t of c.timeline || []) {
      const iso = timelineIso(t.date);
      if (!iso) continue;
      const full = fullIso(iso);
      if (full > asOfDay && (!next || full < next.full)) next = { full, text: t.date };
    }
    return {
      code, name: c.name, ok: true, status: r.verdict.status, headline: r.verdict.headline, verified: r.verdict.verified === true,
      formats: r.verdict.formats || [], channel: r.verdict.channel || null,
      depth: c.depth === 'standard' ? 'standard' : 'full',
      lastReviewed: r.lastReviewed || null, statusChecked: r.statusChecked || null, statusType: r.statusType || null, datesChecked: !!r.datesChecked, checkType: r.checkType || null, checkDate: r.checkDate || null,
      nextDate: next ? next.full : null, nextText: next ? next.text : null,
      sourceCount: r.sources.length,
      flag: reviewFlag(r.lastReviewed, asOfDay),
    };
  });

  const log = [];
  for (const code of valid) {
    const c = getCountry(code);
    (c.changes || []).forEach((ch, i) => log.push({ ...ch, code, country: c.name, verified: isChecked(code, `changes[${i}]`) }));
  }
  log.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return { rows, log: log.slice(0, 10) };
}

// The newest dated changes across all countries, newest first: [{ date, code, country, summary, type }].
function recentChanges(limit) {
  const n = Math.min(Math.max(Math.floor(Number(limit)) || 0, 0), 100);
  const log = [];
  for (const { code } of listCountries()) {
    const c = getCountry(code);
    ((c && c.changes) || []).forEach((ch, i) => {
      if (ch && typeof ch.date === 'string' && ch.summary) log.push({ date: ch.date, code, country: c.name, summary: ch.summary, type: ch.type, verified: isChecked(code, `changes[${i}]`) });
    });
  }
  log.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.country.localeCompare(b.country)));
  return log.slice(0, n);
}

const x = (s) => String(s).replace(/[<>&"]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[ch]));

const UNIT_CODES = { hours: 'HUR', day: 'DAY', days: 'DAY', nights: 'DAY' };

// A credit note (type code 381) uses the UBL CreditNote document; a Peppol file adds the Peppol BIS Billing 3.0
// identifiers and the electronic addresses (docs/peppol-bis-check.md).
function toUbl(inv, c) {
  const m = (n) => n.toFixed(2);
  const cur = inv.currency;
  const credit = inv.docType === 'credit', peppol = inv.format === 'peppol';
  const doc = credit ? 'CreditNote' : 'Invoice';
  const street = (a) => (a || '').split(',')[0].trim();
  const party = (p) => `${p.endpoint ? `      <cbc:EndpointID schemeID="${x(p.endpoint.scheme)}">${x(p.endpoint.id)}</cbc:EndpointID>  <!-- ${p === inv.seller ? 'BT-34' : 'BT-49'} -->
` : ''}      <cac:PostalAddress>${street(p.address) ? `
        <cbc:StreetName>${x(street(p.address))}</cbc:StreetName>` : ''}
        <cac:Country><cbc:IdentificationCode>${p.country}</cbc:IdentificationCode></cac:Country>
      </cac:PostalAddress>${p.vatId ? `
      <cac:PartyTaxScheme>
        <cbc:CompanyID>${x(p.vatId)}</cbc:CompanyID>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:PartyTaxScheme>` : ''}
      <cac:PartyLegalEntity><cbc:RegistrationName>${x(p.name)}</cbc:RegistrationName>${p.legalId ? `<cbc:CompanyID schemeID="${x(p.legalId.scheme)}">${x(p.legalId.id)}</cbc:CompanyID>` : ''}</cac:PartyLegalEntity>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<${doc} xmlns="urn:oasis:names:specification:ubl:schema:xsd:${doc}-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>${peppol ? PEPPOL.customization : 'urn:cen.eu:en16931:2017'}</cbc:CustomizationID>          <!-- BT-24 -->${peppol ? `
  <cbc:ProfileID>${PEPPOL.profile}</cbc:ProfileID>          <!-- BT-23 -->` : ''}
  <cbc:ID>${x(inv.number)}</cbc:ID>                                              <!-- BT-1 -->
  <cbc:IssueDate>${inv.issueDate}</cbc:IssueDate>                             <!-- BT-2 -->${credit ? '' : `
  <cbc:DueDate>${inv.dueDate}</cbc:DueDate>                                   <!-- BT-9 -->`}
  <cbc:${doc}TypeCode>${credit ? 381 : 380}</cbc:${doc}TypeCode>                              <!-- BT-3 -->
  <cbc:DocumentCurrencyCode>${cur}</cbc:DocumentCurrencyCode>                 <!-- BT-5 -->
  <cbc:BuyerReference>${x(inv.buyerRef || 'PO-2026-0457')}</cbc:BuyerReference>                       <!-- BT-10 -->${inv.original && inv.original.number ? `
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>${x(inv.original.number)}</cbc:ID>                              <!-- BT-25 -->${inv.original.issueDate ? `
      <cbc:IssueDate>${inv.original.issueDate}</cbc:IssueDate>                <!-- BT-26 -->` : ''}
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>` : ''}
  <cac:AccountingSupplierParty>                                               <!-- BG-4 -->
    <cac:Party>
${party(inv.seller)}
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>                                               <!-- BG-7 -->
    <cac:Party>
${party(inv.buyer)}
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:Delivery><cbc:ActualDeliveryDate>${inv.supplyDate}</cbc:ActualDeliveryDate>${(inv.breakdown || []).some((g) => g.category === 'K') ? `
    <cac:DeliveryLocation><cac:Address><cac:Country><cbc:IdentificationCode>${inv.buyer.country}</cbc:IdentificationCode></cac:Country></cac:Address></cac:DeliveryLocation>  <!-- BT-80 -->
  ` : ''}</cac:Delivery>  <!-- BT-72 -->
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>${cur === 'EUR' ? 58 : 30}</cbc:PaymentMeansCode>                           <!-- BT-81 -->${credit ? `
    <cbc:PaymentDueDate>${inv.dueDate}</cbc:PaymentDueDate>                 <!-- BT-9 -->` : ''}
    <cac:PayeeFinancialAccount><cbc:ID>${x(inv.iban.replace(/ /g, ''))}</cbc:ID></cac:PayeeFinancialAccount>  <!-- BT-84 -->
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="${cur}">${m(inv.vat)}</cbc:TaxAmount>          <!-- BT-110 -->
${(inv.breakdown || [{ rate: inv.rate, net: inv.net, vat: inv.vat }]).map((g) => `    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="${cur}">${m(g.net)}</cbc:TaxableAmount>  <!-- BT-116 -->
      <cbc:TaxAmount currencyID="${cur}">${m(g.vat)}</cbc:TaxAmount>        <!-- BT-117 -->
      <cac:TaxCategory>
        <cbc:ID>${g.category || inv.vatCategory}</cbc:ID>                                   <!-- BT-118 -->
        <cbc:Percent>${g.rate}</cbc:Percent>                                <!-- BT-119 -->${g.reason ? `
${g.category === 'E' ? '' : `
        <cbc:TaxExemptionReasonCode>${g.category === 'K' ? 'VATEX-EU-IC' : 'VATEX-EU-AE'}</cbc:TaxExemptionReasonCode>  <!-- BT-121 -->`}
        <cbc:TaxExemptionReason>${x(g.reason)}</cbc:TaxExemptionReason>  <!-- BT-120 -->` : ''}
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>`).join('\n')}
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="${cur}">${m(inv.net)}</cbc:LineExtensionAmount>   <!-- BT-106 -->
    <cbc:TaxExclusiveAmount currencyID="${cur}">${m(inv.net)}</cbc:TaxExclusiveAmount>     <!-- BT-109 -->
    <cbc:TaxInclusiveAmount currencyID="${cur}">${m(inv.gross)}</cbc:TaxInclusiveAmount>   <!-- BT-112 -->
    <cbc:PayableAmount currencyID="${cur}">${m(inv.gross)}</cbc:PayableAmount>             <!-- BT-115 -->
  </cac:LegalMonetaryTotal>
${inv.lines.map((l) => `  <cac:${doc}Line>
    <cbc:ID>${l.id}</cbc:ID>                                                  <!-- BT-126 -->
    <cbc:${credit ? 'Credited' : 'Invoiced'}Quantity unitCode="${(Object.hasOwn(UNIT_CODES, l.unit) && UNIT_CODES[l.unit]) || 'C62'}">${l.qty}</cbc:${credit ? 'Credited' : 'Invoiced'}Quantity>      <!-- BT-129 -->
    <cbc:LineExtensionAmount currencyID="${cur}">${m(l.net)}</cbc:LineExtensionAmount>  <!-- BT-131 -->
    <cac:Item>
      <cbc:Name>${x(l.desc)}</cbc:Name>                                       <!-- BT-153 -->
      <cac:ClassifiedTaxCategory>
        <cbc:ID>${l.category || inv.vatCategory}</cbc:ID>                                   <!-- BT-151 -->
        <cbc:Percent>${l.rate}</cbc:Percent>                                <!-- BT-152 -->
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price><cbc:PriceAmount currencyID="${cur}">${m(l.price)}</cbc:PriceAmount></cac:Price>  <!-- BT-146 -->
  </cac:${doc}Line>`).join('\n')}
</${doc}>
`;
}

function meta() {
  return {
    sectors: Object.entries(SECTORS).map(([id, s]) => ({ id, name: s.name, defaultCustomer: s.defaultCustomer })),
    customerTypes: Object.entries(CUSTOMER_TYPES).map(([id, name]) => ({ id, name })),
  };
}

module.exports = { assess, meta, compare, timelineIso, recentChanges };
