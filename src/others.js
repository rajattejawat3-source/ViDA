// Standard-depth profiles for the member states that do not yet have a full profile file.
// They cover the e-invoicing status, formats, channel, key dates and a few national fields.
// Working drafts for professional review. To deepen one, move it to its own file like nl.js.
const none = (extra = []) => ({ status: 'voluntary', headline: 'No e-invoicing mandate for sales to consumers.', details: extra, formats: [], channel: null });
const receiveOnly = (extra = []) => ({
  status: 'voluntary',
  headline: 'Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them.',
  details: ['Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or contracts may still require one.', ...extra],
  formats: ['EN 16931 (UBL or CII)'], channel: 'Peppol or the authority’s portal',
});
const peppolRef = (only) => ({ label: 'Buyer reference or order number', value: 'PO-2026-0457', bt: 'BT-10 / BT-13', basis: 'Peppol BIS', note: 'One of the two must be present in a Peppol BIS invoice.', structuredOnly: true, only });
// lastReviewed: date the key facts were last checked against sources; null = initial draft, not yet source-checked.
const std = (p) => ({ depth: 'standard', currency: 'EUR', lastReviewed: null, ...p });

module.exports = {
  AT: std({
    vatIdExample: 'ATU12345678', suffix: 'GmbH', lastReviewed: '2026-11-17',
    simplified: 'A small-value invoice is allowed up to €400 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and none has been announced before the EU rules of 1 July 2030.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.'], formats: ['ebInterface or Peppol BIS (voluntary)'], channel: null },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing is mandatory for suppliers to federal government bodies since 1 January 2014.', details: ['Invoices are submitted through the federal e-invoicing portal (e-Rechnung.gv.at) or Peppol.', 'The order reference given by the authority must be quoted; an invoice without it is rejected.'], formats: ['ebInterface', 'Peppol BIS Billing 3.0'], channel: 'Federal portal (Unternehmensserviceportal) or Peppol' },
    national: [{ label: 'Order reference of the federal body', value: '4700012345', bt: 'BT-13', basis: 'Federal e-invoicing rules', note: 'Mandatory on invoices to federal bodies.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '1 Jan 2014', text: 'B2G e-invoicing mandatory for federal suppliers.' }],
    sources: [{ title: 'Eversheds Sutherland: the EU’s digital VAT reform (Austria)', url: 'https://www.eversheds-sutherland.com/de/austria/insights/the-e-us-digital-vat-reform' }],
  }),

  BE: std({
    vatIdExample: 'BE0123456789', suffix: 'BV', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €125 excluding VAT.',
    b2b: { status: 'mandatory', headline: 'Structured e-invoicing has been mandatory for domestic B2B since 1 January 2026.', details: ['Applies between VAT taxable persons established in Belgium. Businesses VAT-registered in Belgium without an establishment are not covered for now.', 'Peppol BIS Billing 3.0 over Peppol is the default; another EN 16931 format is allowed only if both parties agree.', 'Not covered: supplies exempt under Article 44 of the VAT Code and businesses in bankruptcy.', 'Penalties were not applied until 31 March 2026.', 'A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. A committee report followed on 20 November 2026. It is a bill, not law.'], formats: ['Peppol BIS Billing 3.0 (EN 16931)'], channel: 'Peppol network' },
    b2c: none(['Retailers generally need not issue an invoice to private individuals, with exceptions such as vehicles and building work.']),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies is mandatory for all suppliers (fully phased in by March 2024).', details: ['Contracts below €3,000 excluding VAT are exempt at federal level.'], formats: ['Peppol BIS Billing 3.0'], channel: 'Peppol, through the Mercurius platform' },
    national: [
      { label: 'Enterprise number (KBO/BCE)', value: 'KBO 0123.456.789', bt: 'BT-30', basis: 'Peppol BIS', note: 'Identifies the parties on Peppol (scheme 0208).', structuredOnly: true },
      peppolRef(['b2b', 'b2g']),
    ],
    timeline: [{ date: 'Mar 2024', text: 'B2G e-invoicing mandatory for all suppliers.' }, { date: '1 Jan 2026', text: 'Domestic B2B e-invoicing mandatory.' }, { date: '2028 (planned)', text: 'Near real-time e-reporting.' }],
    changes: [{ date: '2026-10-27', summary: 'E-reporting bill filed in the Chamber (DOC 56 1846/001).', type: 'O', source: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf' }],
    sources: [{ title: 'Chamber of Representatives: bill DOC 56 1846/001', url: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf' }, { title: 'Taxually: e-invoicing mandates by country 2026', url: 'https://www.taxually.com/blog/e-invoicing-mandates-by-country-2026' }],
  }),

  BG: std({
    vatIdExample: 'BG123456789', suffix: 'OOD', lastReviewed: '2026-11-17',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate today. A government bill would make it mandatory from 2028.', details: ['A government bill that passed first reading in November 2026 would introduce mandatory e-invoicing and real-time reporting for domestic supplies from 2028 (exact date not yet checked). It is not yet law.', 'Paper and electronic invoices are valid; an e-invoice needs the customer’s acceptance.', 'SAF-T reporting is being phased in between 2026 and 2029, starting with large businesses.', 'Bulgaria adopted the euro on 1 January 2026.', 'The European Commission\'s country factsheet gives a later timeline: legislation targeted by the end of 2026 and the national system by the end of 2029. The exact 2028 date has not been confirmed from an official source.'], formats: [], channel: null },
    b2c: none(['Retail sales are recorded on fiscal cash registers connected to the revenue agency.']),
    b2g: receiveOnly(['The draft law of September 2026 would make e-invoicing to public bodies mandatory from 1 January 2028.']),
    timeline: [{ date: '2026–2029', text: 'SAF-T reporting phased in.' }, { date: '2028 (bill)', text: 'Mandatory B2B and B2G e-invoicing under the draft VAT Act amendment.' }],
    sources: [{ title: 'National Assembly of Bulgaria: news', url: 'https://www.parliament.bg/bg/news/ID/6670' }, { title: 'vatcalc: EU e-invoicing tracker', url: 'https://vatcalc.com/?p=40963' }],
  }),

  HR: std({
    vatIdExample: 'HR12345678901', suffix: 'd.o.o.', lastReviewed: '2026-11-17',
    b2b: { status: 'mandatory', headline: 'E-invoicing and real-time reporting have been mandatory for domestic B2B since 1 January 2026 (Fiscalization 2.0).', details: ['VAT-registered businesses must issue and receive e-invoices. Businesses not registered for VAT must receive them since 2026 and issue them from 1 January 2027.', 'Invoices are exchanged through information intermediaries or the tax administration’s free application, and the data is reported to the tax administration at the same time.', 'Every invoice line needs a product classification code (KPD).', 'From 1 January 2027 businesses outside the VAT system must also issue and fiscalise eRačun; the Tax Administration offers the free MIKROeRAČUN app.'], formats: ['EN 16931 with the Croatian extension (HR CIUS), in UBL or CII'], channel: 'Information intermediaries or the tax administration’s application' },
    b2c: none(['Sales to consumers are covered by fiscalization of receipts, which since 2026 applies to all payment methods.']),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2019.', details: [], formats: ['EN 16931 (HR CIUS)'], channel: 'Information intermediaries' },
    national: [{ label: 'Product classification code (KPD) on each line', value: 'KPD 31.01.12', bt: 'BT-158', basis: 'Fiscalization Act (NN 89/25)', note: 'Mandatory on every line of a Croatian e-invoice.', structuredOnly: true }],
    timeline: [{ date: '1 Jul 2019', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2026', text: 'B2B e-invoicing and reporting mandatory for VAT-registered businesses.' }, { date: '1 Jan 2027', text: 'Businesses not registered for VAT must also issue e-invoices.' }],
    sources: [{ title: 'Porezna uprava: eRačun', url: 'https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun' }, { title: 'Fonoa: Croatia Fiscalization 2.0', url: 'https://www.fonoa.com/resources/blog/croatia-fiscalization-2-0-compliance' }, { title: 'VATupdate: Croatia to implement mandatory B2B e-invoicing by 2026', url: 'https://www.vatupdate.com/2025/06/25/croatia-to-implement-mandatory-b2b-e-invoicing-by-2026-under-fiscalization-2-0-reform' }],
  }),

  CY: std({
    vatIdExample: 'CY12345678L', suffix: 'Ltd', lastReviewed: '2026-11-17',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and no date has been announced before the EU rules of 1 July 2030.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.'], formats: [], channel: null },
    b2c: none(),
    b2g: receiveOnly(),
    timeline: [],
    sources: [{ title: 'Fonoa: e-invoicing and digital reporting in the EU', url: 'https://www.fonoa.com/blog/e-invoicing-and-digital-reporting-in-the-eu-upcoming-changes' }],
  }),

  CZ: std({
    vatIdExample: 'CZ12345678', currency: 'CZK', suffix: 's.r.o.', lastReviewed: '2026-11-17',
    simplified: 'A simplified tax document is allowed up to CZK 10,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. No domestic date has been announced before the EU rules of 1 July 2030.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance; the local ISDOC format is widely used.', 'Invoice data is reported monthly in the VAT control statement.'], formats: ['ISDOC (voluntary)'], channel: null },
    b2c: none(),
    b2g: receiveOnly(),
    timeline: [],
    sources: [{ title: 'Fonoa: e-invoicing and digital reporting in the EU', url: 'https://www.fonoa.com/blog/e-invoicing-and-digital-reporting-in-the-eu-upcoming-changes' }],
  }),

  DK: std({
    vatIdExample: 'DK12345678', currency: 'DKK', suffix: 'ApS', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to DKK 3,000 for sales mainly to consumers.',
    b2b: { status: 'voluntary', headline: 'No obligation to send B2B e-invoices, but the Bookkeeping Act requires a digital bookkeeping system that can send and receive them.', details: ['Businesses must use a registered digital bookkeeping system able to handle e-invoices in OIOUBL and Peppol BIS.', 'Order 811/2026 took effect on 29 September 2026. From 1 March 2027 bookkeeping-system providers must register their customers for e-invoicing on NemHandel unless the customer opts out.', 'OIOUBL 3.0 was cancelled in early 2026. A Peppol-based NemHandel BIS 4 is planned to become mandatory around November 2028.'], formats: ['OIOUBL 2.1 or Peppol BIS Billing 3.0 (voluntary)'], channel: 'NemHandel or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 2005.', details: ['The public buyer is identified by its EAN/GLN location number.'], formats: ['OIOUBL 2.1', 'Peppol BIS Billing 3.0'], channel: 'NemHandel or Peppol' },
    national: [{ label: 'Public buyer’s EAN/GLN number', value: '5798000012345', bt: 'BT-49', basis: 'NemHandel', note: 'Routes the invoice to the right public body.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '2005', text: 'B2G e-invoicing mandatory.' }, { date: '2024–2026', text: 'Digital bookkeeping requirements phased in.' }, { date: 'Nov 2028 (planned)', text: 'NemHandel BIS 4 mandatory in place of OIOUBL 2.1.' }],
    changes: [{ date: '2026-09-29', summary: 'Order 811/2026 took effect. From 1 March 2027 bookkeeping-system providers register their customers for e-invoicing on NemHandel unless the customer opts out.', type: 'P', source: null }],
    sources: [{ title: 'Fiscal Requirements: Denmark moves forward with digital bookkeeping as OIOUBL 3.0 is cancelled', url: 'https://www.fiscal-requirements.com/news/4996-denmark-moves-forward-with-digital-bookkeeping-as-oioubl-30-is-cancelled' }, { title: 'TrueCommerce: e-invoicing in Denmark', url: 'https://www.truecommerce.com/blog/e-invoicing-in-denmark-current-requirements-and-future-changes/' }],
  }),

  EE: std({
    vatIdExample: 'EE123456789', suffix: 'OÜ', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €160 excluding VAT.',
    b2b: { status: 'ondemand', headline: 'No B2B e-invoicing mandate yet. The government has announced plans for a general mandate; no law has been checked.', details: ['If the customer is entered in the business register as an e-invoice recipient, the supplier must send an EN 16931 e-invoice unless the parties agree otherwise.', 'The government is preparing legislation to make sending and receiving e-invoices mandatory for all VAT payers from 2027; this was not confirmed as law at the last review.'], formats: ['EN 16931 (UBL or CII)'], channel: 'E-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2019.', details: [], formats: ['EN 16931', 'Estonian e-invoice standard'], channel: 'E-invoice operators or Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Jul 2019', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jul 2025', text: 'Registered business customers can require e-invoices.' }, { date: '2027 (planned)', text: 'General B2B mandate.' }],
    sources: [{ title: 'Banqup: mandatory e-invoicing in the Baltics', url: 'https://www.banqup.com/resources/blog/how-mandatory-e-invoicing-in-the-baltics-will-affect-lithuanian-businesses' }],
  }),

  FI: std({
    vatIdExample: 'FI12345678', suffix: 'Oy', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €400 including VAT.',
    b2b: { status: 'ondemand', headline: 'A business customer has had the right to demand an e-invoice since 1 April 2020. There is no general mandate and no firm date for one.', details: ['The right applies between businesses with turnover above €10,000. The e-invoice must follow EN 16931.', 'In practice most Finnish B2B invoicing is already electronic, sent through banks and e-invoice operators.', 'The State Treasury consulted in February and March 2026 on options including a general mandate; no bill has followed.'], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'Banks, e-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'Central government accepts only e-invoices, and all public bodies must be able to receive them.', details: [], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'E-invoice operators or Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Apr 2020', text: 'Business customers can demand an EN 16931 e-invoice.' }],
    sources: [{ title: 'VATupdate: Nordic digital tax compliance newsletter, March 2026', url: 'https://www.vatupdate.com/?p=342181' }],
  }),

  FR: std({
    vatIdExample: 'FR12345678901', suffix: 'SAS', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €150 excluding VAT.',
    b2b: { status: 'phased', headline: 'Domestic B2B e-invoicing started on 1 September 2026 and completes on 1 September 2027.', details: ['Since 1 September 2026 every business established in France must be able to receive e-invoices; large and mid-sized enterprises must also issue them.', 'SMEs and micro-enterprises must issue from 1 September 2027.', 'Invoices are exchanged through an approved platform (Plateforme Agréée), not directly between the parties.', 'New mandatory mentions: customer SIREN, delivery address if different from the billing address, nature of the transaction (goods, services or both), and the option to pay VAT on debits where used.'], formats: ['Factur-X', 'UBL', 'UN/CEFACT CII'], channel: 'Plateforme Agréée (PA)' },
    b2c: { status: 'phased', headline: 'No e-invoice goes to the consumer, but B2C sales fall under e-reporting on the same timetable.', details: ['Transaction and payment data for B2C sales are reported to the tax authority through an approved platform.'], formats: [], channel: 'E-reporting through a Plateforme Agréée' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 2020.', details: ['The public body’s SIRET and, where it asks for them, the service code and commitment number must be quoted.'], formats: ['Factur-X', 'UBL', 'CII'], channel: 'Chorus Pro' },
    national: [
      { label: 'Supplier and customer SIREN', value: 'SIREN 123 456 789 / 987 654 321', bt: 'BT-30 / BT-47', basis: 'Art. 242 nonies A, annex II CGI', note: 'Used to route the invoice through the national directory.', only: ['b2b', 'b2g'] },
      { label: 'Nature of the transaction', value: 'Supply of goods', bt: 'BT-22 (note)', basis: 'Art. 242 nonies A, annex II CGI', note: 'Goods, services, or both.', only: ['b2b'] },
    ],
    timeline: [{ date: '2020', text: 'B2G e-invoicing through Chorus Pro mandatory for all suppliers.' }, { date: '1 Sep 2026', text: 'All businesses receive; large and mid-sized enterprises issue and e-report.' }, { date: '1 Sep 2027', text: 'SMEs and micro-enterprises issue and e-report.' }],
    sources: [{ title: 'VATupdate: French e-invoicing mandate briefing', url: 'https://www.vatupdate.com/2026/06/30/french-e-invoicing-mandate-a-comprehensive-briefing/' }, { title: 'Avalara: French e-invoicing mandate readiness', url: 'https://www.avalara.com/blog/en/europe/2026/07/french-e-invoicing-mandate-readiness.html' }],
  }),

  GR: std({
    vatIdExample: 'EL123456789', suffix: 'IKE', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'mandatory', headline: 'B2B e-invoicing is mandatory: large businesses since 2 March 2026, all other businesses since 2 November 2026.', details: ['Large businesses are those with revenue above €1 million in 2023. For all others the start was moved from 1 October to 2 November 2026 (decision A.1197/2026), and a transition period runs until 31 January 2027; from 1 February 2027 only a certified provider or the tax authority’s applications may be used.', 'Invoices are issued through a certified e-invoicing provider or the tax authority’s free applications (timologio or myDATAapp), and their data goes to the myDATA platform.', 'The mandate also covers B2B sales to customers outside the EU.'], formats: ['EN 16931-based format of the certified providers'], channel: 'Certified providers, or the timologio and myDATAapp applications' },
    b2c: none(['Retail receipts are issued from fiscal devices connected to myDATA.']),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies is mandatory, phased in between 2023 and 2025.', details: [], formats: ['EN 16931 (Greek CIUS)'], channel: 'Certified providers' },
    national: [{ label: 'myDATA registration number (MARK), unique ID and QR code', value: 'MARK 400001234567890', bt: 'myDATA', basis: 'myDATA (AADE)', note: 'Assigned when the invoice data is transmitted to the tax authority.' }],
    timeline: [{ date: '2023–2025', text: 'B2G e-invoicing phased in.' }, { date: '2 Mar 2026', text: 'B2B e-invoicing mandatory for large businesses.' }, { date: '2 Nov 2026', text: 'B2B e-invoicing mandatory for all other businesses.' }, { date: '31 Jan 2027', text: 'End of the transition period.' }],
    changes: [{ date: '2026-09-30', summary: 'Decision A.1197/2026 moved the start of the second phase from 1 October to 2 November 2026 and set a transition period to 31 January 2027.', type: 'O', source: null }],
    sources: [{ title: 'KPMG: Greece, implementation of mandatory e-invoicing postponed', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/02/greece-implementation-mandatory-e-invoicing-postponed.html' }, { title: 'Comarch: Greece extends B2B e-invoicing deadline for large enterprises', url: 'https://www.comarch.com/trade-and-services/data-management/legal-regulation-changes/greece-extends-mandatory-b2b-e-invoicing-deadline-for-large-enterprises/' }, { title: 'Taxheaven: decision A.1197/2026', url: 'https://www.taxheaven.gr/circulars/55463/a-1197-2026' }],
  }),

  HU: std({
    vatIdExample: 'HU12345678', currency: 'HUF', suffix: 'Kft.', lastReviewed: '2026-11-17',
    b2b: { status: 'voluntary', headline: 'No general e-invoicing mandate, but the data of every invoice must be reported to the tax authority in real time.', details: ['Invoicing software sends the invoice data to the NAV Online Számla system immediately on issue. This has applied to B2B invoices since 2018 and to all invoices since 2021.', 'The invoice itself may be on paper or electronic; an e-invoice needs the customer’s acceptance.', 'E-invoicing is mandatory only for electricity and natural gas supplies to business customers, since July 2025.'], formats: ['NAV Online Számla XML (for the data report)'], channel: 'NAV Online Számla' },
    b2c: none(['Invoices to consumers are also reported to NAV Online Számla.']),
    b2g: receiveOnly(),
    national: [{ label: 'Customer’s Hungarian tax number', value: '87654321-2-41', bt: 'BT-48', basis: 'Hungarian VAT Act', note: 'Mandatory on every invoice to a Hungarian business, whatever the amount.', only: ['b2b', 'b2g'] }],
    timeline: [{ date: '1 Jul 2018', text: 'Real-time invoice reporting starts.' }, { date: '4 Jan 2021', text: 'Reporting extended to all invoices, including B2C.' }, { date: 'Jul 2025', text: 'E-invoicing mandatory for energy supplies to business customers.' }],
    sources: [{ title: 'Banqup: invoice data reporting and e-invoicing in Hungary', url: 'https://www.banqup.com/resources/blog/vida-hungary-e-invoicing-rtir-guide' }, { title: 'vatcalc: Hungary e-invoicing for electricity and natural gas', url: 'https://www.vatcalc.com/hungary/hungary-e-invoicing-electricity-natural-gas-wholesale/' }],
  }),

  IE: std({
    vatIdExample: 'IE1234567WA', suffix: 'Ltd', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'planned', headline: 'No B2B e-invoicing mandate today. Revenue plans a phased start from November 2028.', details: ['Phase One on 1 November 2028 covers about 2,400 VAT-registered businesses managed by Revenue’s Large Corporates Division on 1 January 2027 and established, or with a fixed establishment, in Ireland. From that date all businesses must be able to receive e-invoices and Peppol is the default network. Phase Two starts on 1 November 2029 and Phase Three on 1 July 2030. Revenue intends to become the Peppol Authority from 1 January 2027.'], formats: ['EN 16931 (planned)'], channel: 'Peppol (planned)' },
    b2c: none(),
    b2g: receiveOnly(),
    timeline: [{ date: 'Nov 2028 (planned)', text: 'Phase 1: large corporates issue; all businesses receive.' }, { date: 'Nov 2029 (planned)', text: 'Phase 2.' }],
    sources: [{ title: 'Revenue: implementation of e-invoicing (2026)', url: 'https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf' }, { title: 'Revenue press release: Phase One of VAT modernisation', url: 'https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx' }],
  }),

  LV: std({
    vatIdExample: 'LV12345678901', suffix: 'SIA', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €150 excluding VAT.',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['Parliament postponed the start from 2026 to 2028 in June 2025.', 'E-invoice data will also be reported to the State Revenue Service.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Peppol, e-invoice operators or the official e-address' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'Suppliers to budget institutions have been in scope of structured e-invoicing since 1 January 2026.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Official e-address or Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Jan 2026', text: 'Suppliers to budget institutions in scope of structured e-invoicing.' }, { date: '1 Jan 2028', text: 'B2B e-invoicing mandatory.' }],
    sources: [{ title: 'Edicom: Latvia postpones B2B e-invoicing mandate to 2028', url: 'https://edicomgroup.com/blog/latvia-electronic-invoicing' }, { title: 'Marosa: e-invoicing mandate in Latvia 2028', url: 'https://marosavat.com/e-invoicing-mandate-latvia-2028/' }],
  }),

  LT: std({
    vatIdExample: 'LT123456789', suffix: 'UAB', lastReviewed: '2026-11-17',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and no confirmed date for one.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.', 'Registers of issued and received invoices are reported monthly to the tax authority (i.SAF).'], formats: [], channel: null },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2017; since 1 July 2024 it runs through the SABIS platform.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'SABIS or Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Jul 2017', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jul 2024', text: 'SABIS replaces the earlier eSąskaita platform for B2G.' }],
    sources: [{ title: 'European Commission: eInvoicing in Lithuania', url: 'https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Lithuania' }, { title: 'Banqup: mandatory e-invoicing in the Baltics', url: 'https://www.banqup.com/resources/blog/how-mandatory-e-invoicing-in-the-baltics-will-affect-lithuanian-businesses' }],
  }),

  LU: std({
    vatIdExample: 'LU12345678', suffix: 'S.à r.l.', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'planned', headline: 'No B2B e-invoicing mandate today. A bill would phase one in from 2028.', details: ['Bill 8815 was filed on 30 July 2026. As drafted, all businesses must be able to receive e-invoices from 1 January 2028; large and medium-sized businesses issue from 1 July 2028 and the rest from 1 January 2029. It is not yet law.'], formats: ['Peppol BIS Billing 3.0 (expected)'], channel: 'Peppol (expected)' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 18 March 2023.', details: ['Phased in by company size from May 2022.'], formats: ['Peppol BIS Billing 3.0'], channel: 'Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '18 Mar 2023', text: 'B2G e-invoicing mandatory for all suppliers.' }, { date: '30 Jul 2026', text: 'Bill 8815 on mandatory B2B e-invoicing filed.' }],
    changes: [{ date: '2026-07-30', summary: 'Bill 8815 on mandatory B2B e-invoicing filed in parliament. Not yet law.', type: 'O', source: null }],
    sources: [{ title: 'KPMG Luxembourg: preparing for mandatory e-invoicing', url: 'https://kpmg.com/lu/en/insights/risk-and-regulation/hitting-send-time-preparing-mandatory-e-invoicing-requirements.html' }, { title: 'EY: Luxembourg bill on mandatory e-invoicing', url: 'https://taxnews.ey.com/news/2026-1657' }],
  }),

  MT: std({
    vatIdExample: 'MT12345678', suffix: 'Ltd', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'voluntary', headline: 'No domestic B2B e-invoicing mandate.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.', 'Malta has enacted its ViDA measures (Budget Measures Implementation Act 2026). Their commencement on 1 January 2027 covers the ViDA changes that apply EU-wide from that date, not e-invoicing.'], formats: [], channel: null },
    b2c: none(),
    b2g: receiveOnly(),
    timeline: [{ date: '10 Mar 2026', text: 'ViDA measures enacted, commencing 1 January 2027.' }],
    sources: [{ title: 'Fiskaly: e-invoicing mandates in Europe 2026', url: 'https://www.fiskaly.com/blog/e-invoicing-mandates-in-europe-2026' }],
  }),

  PL: std({
    vatIdExample: 'PL1234567890', currency: 'PLN', suffix: 'Sp. z o.o.', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to PLN 450 (or €100) including VAT.',
    b2b: { status: 'mandatory', headline: 'Invoicing through the national system KSeF is mandatory: large taxpayers since 1 February 2026, most others since 1 April 2026, and the smallest from 1 January 2027.', details: ['The invoice is issued when KSeF accepts it and assigns its number.', 'Covers invoices issued under Polish rules, including exports and intra-EU supplies. Foreign businesses without a fixed establishment in Poland are excluded.', 'An invoice shared outside KSeF must carry the KSeF QR code.', 'Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026.', 'The law passed by the Sejm on 6 November 2026 (Senate print 922) would apply the art. 106ni penalties from 1 January 2028; it enters into force on 31 December 2026 once enacted. The Senate and the President must still act. The obligation to use KSeF is unchanged.', 'From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Large taxpayers (2024 sales above PLN 200 million including VAT) issue from 1 February 2026, other taxpayers from 1 April 2026, and taxpayers with monthly invoiced sales of PLN 10,000 gross or less from 1 January 2027.', 'Invoices from cash registers are allowed until the end of 2026 and not from 2027.'], formats: ['FA(3) structured invoice'], channel: 'KSeF (National e-Invoicing System)' },
    b2c: { status: 'voluntary', headline: 'Sales to consumers are outside the KSeF mandate; using KSeF for them is optional.', details: ['Retail sales are recorded on a fiscal cash register; an invoice is issued on request.'], formats: ['FA(3) (optional)'], channel: 'KSeF (optional)' },
    b2g: { status: 'mandatory', headline: 'Invoices to public bodies follow the KSeF mandate.', details: [], formats: ['FA(3) structured invoice'], channel: 'KSeF' },
    nativeFormat: 'Poland does not use this syntax. The legal invoice is an FA(3) XML file in KSeF, which carries the same information under different element names.',
    national: [
      { label: 'KSeF number and QR code', value: '1234567890-20261116-0A1B2C3D4E5F-01', bt: 'KSeF', basis: 'KSeF', note: 'Assigned by the system on acceptance; the QR code is needed on any copy shared outside KSeF.', only: ['b2b', 'b2g'] },
      { label: 'Split payment annotation, where it applies', value: 'mechanizm podzielonej płatności', bt: 'FA(3) P_18A', basis: 'Polish VAT Act', note: 'Only for Annex 15 goods and services above PLN 15,000.', only: ['b2b', 'b2g'] },
    ],
    timeline: [{ date: '1 Feb 2026', text: 'KSeF mandatory for large taxpayers.' }, { date: '1 Apr 2026', text: 'KSeF mandatory for most other taxpayers.' }, { date: '1 Jan 2027', text: 'KSeF mandatory for all remaining taxpayers.' }],
    changes: [{ date: '2026-11-06', summary: 'The Sejm passed the law deferring KSeF penalties until 31 December 2027. It goes to the Senate. Not yet law.', type: 'O', source: 'https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf' }, { date: '2026-09-16', summary: 'The Ministry of Finance announced a deferral of penalties for KSeF errors until 31 December 2027. Not yet law.', type: 'P', source: null }],
    sources: [{ title: 'KPMG Poland: extension of the deferral of KSeF penalties until the end of 2027', url: 'https://kpmg.com/pl/en/insights/taxes/tax-alert-extension-of-the-deferral-of-penalties-for-errors-in-using-ksef-until-the-end-of-2027.html' }, { title: 'Taxually: e-invoicing deadlines 2027', url: 'https://www.taxually.com/blog/e-invoicing-deadlines-2027' }],
  }),

  PT: std({
    vatIdExample: 'PT123456789', suffix: 'Lda', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to €100, or up to €1,000 for retailers selling to consumers.',
    b2b: { status: 'voluntary', headline: 'No structured e-invoicing mandate for B2B, but every invoice must come from certified software and carry an ATCUD code and a QR code.', details: ['Invoices must be issued by billing software certified by the tax authority, and billing data is reported monthly (SAF-T).', 'A PDF counts as an e-invoice until 31 December 2026. From 1 January 2027 a PDF invoice needs a qualified electronic signature. As delivered, the 2027 budget bill (Proposta de Lei 110/XVII) would keep accepting PDF invoices until 31 December 2027. Parliament approved the bill in the final global vote on 24 November 2026; the final text and its publication have not been checked, so this date is not confirmed.'], formats: ['CIUS-PT (voluntary)'], channel: null },
    b2c: none(['Receipts and invoices to consumers also need the ATCUD and QR code.']),
    b2g: { status: 'phased', headline: 'E-invoicing to public bodies is mandatory for large companies; the start for smaller companies has been postponed several times.', details: ['Large companies have been in scope since 2021. SMEs and micro-enterprises come into scope on 1 January 2027, unless the 2027 budget bill moves this to 1 January 2028.'], formats: ['CIUS-PT (EN 16931)'], channel: 'Public e-invoicing portal (FE-AP, run by eSPap)' },
    national: [{ label: 'ATCUD code and QR code', value: 'ATCUD: JFX2M8K9-1042', bt: '—', basis: 'Decree-Law 28/2019', note: 'Mandatory on every invoice, paper or electronic, since 2023.' }, { label: 'Software certification statement', value: 'Processado por programa certificado n.º 1234/AT', bt: '—', basis: 'Ordinance 363/2010', note: 'Shows the certified billing software and the document hash characters.' }],
    changes: [{ date: '2026-11-24', summary: 'Parliament approved the 2027 budget bill (Proposta de Lei 110/XVII) in the final global vote. The final text and its publication in the Diário da República have not been checked, so the PDF-invoice date of 31 December 2027 is not confirmed.', type: 'O', source: null }, { date: '2026-10-08', summary: 'The 2027 budget bill, delivered to parliament, would keep accepting PDF invoices until 31 December 2027.', type: 'O', source: null }],
    timeline: [{ date: '1 Jan 2021', text: 'B2G e-invoicing mandatory for large companies.' }, { date: '1 Jan 2023', text: 'ATCUD and QR code mandatory on all invoices.' }, { date: '1 Jan 2027', text: 'Qualified electronic signature required on PDF invoices (may be extended).' }],
    sources: [{ title: 'Assembleia da República: Proposta de Lei 110/XVII/2.ª (2027 State Budget), final global vote 24 November 2026', url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352' }, { title: 'Fiscal Requirements: Portugal, no B2B clearance mandate but strict digital tax controls', url: 'https://www.fiscal-requirements.com/news/5503-portugal-e-invoicing-no-b2b-clearance-mandate-but-strict-digital-tax-controls' }, { title: 'Seres: e-invoicing in Portugal, developments for 2027', url: 'https://blog.groupseres.com/en/electronic-invoicing-portugal' }],
  }),

  RO: std({
    vatIdExample: 'RO12345678', currency: 'RON', suffix: 'S.R.L.', lastReviewed: '2026-11-17',
    b2b: { status: 'mandatory', headline: 'E-invoicing through the national RO e-Factura system is mandatory for domestic B2B, and only an invoice that has passed through it is valid.', details: ['Mandatory since 1 January 2024; since 1 July 2024 the e-Factura invoice is the only legal invoice between established businesses.', 'The invoice must be uploaded within 5 working days of issue (the rule since 1 January 2026).', 'Enforcement for small taxpayers was relaxed until 1 July 2026.'], formats: ['RO_CIUS (UBL 2.1, EN 16931)'], channel: 'RO e-Factura, on the tax authority’s SPV portal' },
    b2c: { status: 'mandatory', headline: 'Invoices issued to consumers must also be sent to RO e-Factura, since 1 January 2025.', details: ['Law 88/2026, in force since 1 June 2026, made this optional again for individuals identified by personal number (CNP), farmers under the special scheme and foreign cultural institutes.', 'Retail sales documented only with a till receipt are not affected.'], formats: ['RO_CIUS (UBL 2.1)'], channel: 'RO e-Factura' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2022.', details: [], formats: ['RO_CIUS (UBL 2.1)'], channel: 'RO e-Factura' },
    timeline: [{ date: '1 Jul 2022', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2024', text: 'B2B invoices must be sent to RO e-Factura.' }, { date: '1 Jul 2024', text: 'Only e-Factura invoices are valid for domestic B2B.' }, { date: '1 Jan 2025', text: 'B2C invoices in scope.' }, { date: '1 Jan 2026', text: 'Upload deadline changed to 5 working days.' }],
    sources: [{ title: 'Fiscal Requirements: Romania clarifies RO e-Factura rules from July 2026', url: 'https://www.fiscal-requirements.com/news/5740-romania-clarifies-ro-e-factura-rules-from-july-2026' }, { title: 'Sovos: Romania B2B and B2C e-invoicing clarifications for 2026', url: 'https://sovos.com/regulatory-updates/vat/romania-b2b-and-b2c-e-invoicing-clarifications-for-2026/' }, { title: 'vatcalc: Romania updates RO e-Factura 2026', url: 'https://vatcalc.com/romania/romania-updates-ro-e-factura-2026' }],
  }),

  SK: std({
    vatIdExample: 'SK1234567890', suffix: 's.r.o.', lastReviewed: '2026-11-17',
    b2b: { status: 'planned', headline: 'Domestic B2B e-invoicing and real-time reporting become mandatory on 1 January 2027.', details: ['Act 385/2025 obliges all Slovak VAT payers, including fixed establishments and sole traders, to issue and receive e-invoices for domestic B2B.', 'Invoices travel over a Peppol-based network through certified delivery service providers.', 'A bill before parliament would waive penalties for late e-invoices until 30 June 2027. The amendment to the VAT Act is still in parliament (Financial Directorate FAQ, 20 November 2026). The 1 January 2027 start is unchanged.', 'Until then paper and PDF invoices remain valid.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Certified delivery service providers (Peppol)' },
    b2c: none(['Retail sales are recorded in the online cash register system (eKasa).']),
    b2g: { status: 'planned', headline: 'Public bodies must be able to receive e-invoices; suppliers come under the general mandate from 1 January 2027.', details: [], formats: ['EN 16931'], channel: 'Certified delivery service providers (Peppol)' },
    national: [peppolRef(['b2b', 'b2g'])],
    timeline: [{ date: '1 Jan 2027', text: 'Domestic B2B e-invoicing and reporting mandatory.' }, { date: '1 Jul 2030', text: 'Cross-border e-invoicing mandatory.' }],
    sources: [{ title: 'VATupdate: Slovakia revises e-invoicing rules ahead of 2027 launch', url: 'https://www.vatupdate.com/2026/10/04/slovakia-revises-e-invoicing-rules-ahead-of-2027-launch/' }, { title: 'KPMG: Slovakia VAT e-invoicing implementation 2027', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/05/slovakia-vat-e-invoicing-implementation-2027.html' }],
  }),

  SI: std({
    vatIdExample: 'SI12345678', suffix: 'd.o.o.', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed (article 83 of the VAT Act); the limit has not been checked.',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['The e-invoicing act, adopted in October 2025 and published on 6 November 2025, sets the start at 1 January 2028, later than earlier drafts. Chapter 4 of the act applies earlier, from 1 April 2027.'], formats: ['EN 16931'], channel: 'E-invoice exchange providers' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 January 2015.', details: [], formats: ['e-SLOG'], channel: 'The public payments administration’s platform (UJP eRačun)' },
    timeline: [{ date: '1 Jan 2015', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2028', text: 'B2B e-invoicing mandatory.' }],
    sources: [{ title: 'KPMG: Slovenia, mandatory e-invoicing for B2B transactions', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/10/slovenia-mandatory-e-invoicing-b2b-transactions.html' }, { title: 'sharedserviceslink: Slovenia pushes back mandatory B2B e-invoicing to 2028', url: 'https://www.sharedserviceslink.com/news/slovenia-pushes-back-mandatory-b2b-e-invoicing-to-2028' }],
  }),

  SE: std({
    vatIdExample: 'SE123456789001', currency: 'SEK', suffix: 'AB', lastReviewed: '2026-11-17',
    simplified: 'A simplified invoice is allowed up to SEK 4,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. A government inquiry into e-invoicing and reporting was appointed on 5 February 2026.', details: ['The inquiry (Dir. 2026:9) reports by 30 November 2027.', 'Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.'], formats: ['Peppol BIS Billing 3.0 (voluntary)'], channel: 'Peppol (voluntary)' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 April 2019.', details: ['Applies to all public procurement contracts entered into from that date.'], formats: ['Peppol BIS Billing 3.0'], channel: 'Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Apr 2019', text: 'B2G e-invoicing mandatory.' }, { date: '5 Feb 2026', text: 'Government inquiry into e-invoicing appointed.' }],
    sources: [{ title: 'Regeringen: kommittédirektiv Dir. 2026:9', url: 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269' }, { title: 'vatcalc: Sweden progresses mandatory e-invoicing', url: 'https://www.vatcalc.com/sweden/sweden-progresses-mandatory-e-invoicing/' }],
  }),
};
