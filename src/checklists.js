// Readiness checklist items per member state. Plain data, used by assess() and the browser build.
// scope: 'b2b' | 'b2g' | 'all'. deadline: ISO date or null. planned: true only where the law is not yet enacted.
// source: plain-text citation, never a URL.
module.exports = {
  NL: [
    { id: 'nl-1', text: 'Plan for mandatory e-invoicing from 1 July 2030. It is a cabinet decision and not yet law.', who: 'All businesses', scope: 'b2b', deadline: '2030-07-01', planned: true, source: 'Cabinet letter of 11 September 2026' },
    { id: 'nl-2', text: 'Keep invoices for 7 years.', who: 'All businesses', scope: 'all', deadline: null, source: 'Art. 52 General Tax Act (AWR)' },
  ],
  DE: [
    { id: 'de-1', text: 'Be able to receive structured e-invoices (XRechnung or ZUGFeRD).', who: 'All businesses', scope: 'b2b', deadline: '2025-01-01', source: 'Federal Ministry of Finance e-invoicing FAQ' },
    { id: 'de-2', text: 'Issue e-invoices for domestic B2B if your total turnover in 2026 was above €800,000.', who: 'Larger businesses', scope: 'b2b', deadline: '2027-01-01', source: 'Section 27(38) UStG' },
    { id: 'de-3', text: 'Issue e-invoices for all domestic B2B supplies.', who: 'All other businesses', scope: 'b2b', deadline: '2028-01-01', source: 'Section 27(38) UStG' },
    { id: 'de-4', text: 'Keep invoices for 8 years.', who: 'All businesses', scope: 'all', deadline: null, source: 'Section 14b UStG' },
    { id: 'de-5', text: 'Get the Leitweg-ID from the public buyer and send XRechnung.', who: 'Suppliers to federal bodies', scope: 'b2g', deadline: '2020-11-27', source: 'ERechV sections 4 and 5; e-rechnung-bund.de' },
  ],
  ES: [
    { id: 'es-1', text: "Choose a private e-invoicing platform or the tax agency's public solution.", who: 'Businesses with turnover above €8 million', scope: 'b2b', deadline: '2027-10-06', source: 'Royal Decree 238/2026; AEAT implementation calendar' },
    { id: 'es-2', text: "Choose a private e-invoicing platform or the tax agency's public solution.", who: 'All other businesses', scope: 'b2b', deadline: '2028-10-06', source: 'Royal Decree 238/2026; AEAT implementation calendar' },
    { id: 'es-3', text: 'Attach a PDF to each e-invoice for 12 months.', who: 'Businesses with turnover above €8 million', scope: 'b2b', deadline: '2027-10-06', source: 'Royal Decree 238/2026, transitional provision 2' },
    { id: 'es-4', text: 'Adapt your invoicing software for VERI*FACTU. A further delay has been announced but is not yet law.', who: 'Corporate income taxpayers', scope: 'all', deadline: '2027-01-01', source: 'RDL 15/2025; AEAT note' },
    { id: 'es-5', text: 'Adapt your invoicing software for VERI*FACTU. A further delay has been announced but is not yet law.', who: 'Other businesses and professionals', scope: 'all', deadline: '2027-07-01', source: 'RDL 15/2025; AEAT note' },
    { id: 'es-6', text: 'Send signed Facturae invoices through FACe.', who: 'Suppliers to public bodies', scope: 'b2g', deadline: '2015-01-15', source: 'Law 25/2013, article 4' },
  ],
  IT: [
    { id: 'it-1', text: 'Send every domestic B2B and B2C invoice as a FatturaPA XML file through SdI.', who: 'All businesses, including flat-rate', scope: 'all', deadline: '2024-01-01', source: 'Art. 21 DPR 633/1972; Revenue Agency' },
    { id: 'it-2', text: 'Send an immediate invoice to SdI within 12 days of the supply.', who: 'All businesses', scope: 'all', deadline: null, source: 'Art. 21(4) DPR 633/1972' },
    { id: 'it-3', text: 'Flag the €2 stamp duty in the file on invoices above €77.47 that are not subject to VAT.', who: 'All businesses', scope: 'all', deadline: null, source: 'DPR 642/1972' },
    { id: 'it-4', text: 'Quote the office code, the CIG and CUP codes where they apply, and apply split payment.', who: 'Suppliers to public bodies', scope: 'b2g', deadline: '2015-03-31', source: 'Law 136/2010; art. 17-ter DPR 633/1972' },
  ],
  FR: [
    { id: 'fr-1', text: 'Be able to receive e-invoices.', who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', source: 'Ministry of Economy and Finance' },
    { id: 'fr-2', text: 'Choose an approved platform (Plateforme Agréée).', who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', source: 'Art. 289 bis CGI' },
    { id: 'fr-3', text: 'Issue e-invoices and report transaction data.', who: 'Large and mid-sized enterprises', scope: 'b2b', deadline: '2026-09-01', source: 'Ministry of Economy and Finance' },
    { id: 'fr-4', text: 'Issue e-invoices and report transaction data.', who: 'SMEs and micro-enterprises', scope: 'b2b', deadline: '2027-09-01', source: 'Ministry of Economy and Finance' },
    { id: 'fr-5', text: "Add the customer's SIREN, the operation category and the VAT-on-debits option to your invoice data.", who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', source: 'Art. 242 nonies A, annex II CGI' },
  ],
  PL: [
    { id: 'pl-1', text: 'Be able to receive invoices in KSeF.', who: 'All taxpayers', scope: 'b2b', deadline: '2026-02-01', source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-2', text: 'Issue invoices in KSeF.', who: 'Taxpayers with 2024 sales above PLN 200 million', scope: 'b2b', deadline: '2026-02-01', source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-3', text: 'Issue invoices in KSeF.', who: 'Other taxpayers', scope: 'b2b', deadline: '2026-04-01', source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-4', text: 'Issue invoices in KSeF.', who: 'Taxpayers with monthly invoiced sales of PLN 10,000 gross or less', scope: 'b2b', deadline: '2027-01-01', source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-5', text: 'Check invoices before sending them. Penalties for KSeF errors apply from 1 January 2027.', who: 'All taxpayers', scope: 'b2b', deadline: '2027-01-01', source: 'KSeF official guidance (Ministry of Finance)' },
  ],
  RO: [
    { id: 'ro-1', text: 'Send each domestic B2B invoice to RO e-Factura within 5 working days of issue.', who: 'All businesses', scope: 'b2b', deadline: '2026-01-01', source: 'Emergency Ordinance 89/2025' },
  ],
  GR: [
    { id: 'gr-1', text: 'Issue e-invoices through a certified provider, timologio or myDATAapp.', who: 'Businesses with revenue above €1 million in 2023', scope: 'b2b', deadline: '2026-03-02', source: 'AADE decision A.1128/2025' },
    { id: 'gr-2', text: 'Issue e-invoices through a certified provider, timologio or myDATAapp.', who: 'All other businesses', scope: 'b2b', deadline: '2026-11-02', source: 'AADE decision A.1197/2026' },
    { id: 'gr-3', text: 'From 1 February 2027, use only a certified provider or the AADE applications.', who: 'All businesses', scope: 'b2b', deadline: '2027-02-01', source: 'AADE decision A.1197/2026' },
  ],
};
