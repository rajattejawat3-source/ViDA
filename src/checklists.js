// Readiness checklist items per member state. Plain data, used by assess() and the browser build.
// scope: 'b2b' | 'b2g' | 'all'. deadline: ISO date or null. planned: true only where the law is not yet enacted.
// source: plain-text citation, never a URL.
// checked: true only where a saved Growth record covers the item and its date (COO audit 1); check holds the record
// (type 'O' page opened or 'S' search extract, the address, the date). Items without it show "date not yet checked" and
// carry no deadline. textChecked: false where only the date is checked (it-4: office code, CIG, CUP, split payment).
// growth-verification-4 batch 2 cleared the twelve items relabelled in COO audit 1 R8 and the es-3 wording.
module.exports = {
  NL: [
    { id: 'nl-1', text: 'Plan for mandatory e-invoicing from 1 July 2030. It is a cabinet decision and not yet law.', who: 'All businesses', scope: 'b2b', deadline: '2030-07-01', planned: true, checked: true, source: 'Cabinet letter of 11 September 2026' },
    { id: 'nl-2', text: 'Keep invoices for 7 years (10 years for invoices about immovable property).', who: 'All businesses', scope: 'all', deadline: null, checked: true, check: { type: 'S', url: null, checked: '2026-11-29', ref: 'GV4-2 nl-2' }, source: 'Art. 52 General Tax Act (AWR); Belastingdienst, Uw facturen bewaren' },
  ],
  DE: [
    { id: 'de-1', text: 'Be able to receive structured e-invoices (XRechnung or ZUGFeRD).', who: 'All businesses', scope: 'b2b', deadline: '2025-01-01', checked: true, source: 'Federal Ministry of Finance e-invoicing FAQ' },
    { id: 'de-2', text: 'Issue e-invoices for domestic B2B if your total turnover in 2026 was above €800,000.', who: 'Larger businesses', scope: 'b2b', deadline: '2027-01-01', checked: true, source: 'Section 27(38) UStG' },
    { id: 'de-3', text: 'Issue e-invoices for all domestic B2B supplies.', who: 'All other businesses', scope: 'b2b', deadline: '2028-01-01', checked: true, source: 'Section 27(38) UStG' },
    { id: 'de-4', text: 'Keep invoices for 8 years.', who: 'All businesses', scope: 'all', deadline: null, checked: true, check: { type: 'S', url: 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-07-08-aenderungen-UStAE.pdf?__blob=publicationFile&v=3', checked: '2026-11-29', ref: 'GV4-2 de-4' }, source: 'Section 14b(1) UStG, as amended by BEG IV' },
    { id: 'de-5', text: 'Get the Leitweg-ID from the public buyer and send XRechnung.', who: 'Suppliers to federal bodies', scope: 'b2g', deadline: '2020-11-27', checked: true, check: { type: 'O', url: 'https://www.gesetze-im-internet.de/erechv/BJNR355500017.html', checked: '2026-11-29', ref: 'GV4-2 de-5' }, source: 'ERechV section 11(3) (date) and section 5 (Leitweg-ID, search extract)' },
  ],
  ES: [
    { id: 'es-1', text: "Choose a private e-invoicing platform or the tax agency's public solution.", who: 'Businesses with turnover above €8 million', scope: 'b2b', deadline: '2027-10-06', checked: true, source: 'AEAT implementation calendar' },
    { id: 'es-2', text: "Choose a private e-invoicing platform or the tax agency's public solution.", who: 'All other businesses', scope: 'b2b', deadline: '2028-10-06', checked: true, source: 'AEAT implementation calendar' },
    { id: 'es-3', text: 'From 6 Oct 2027 (turnover above €8 million), attach a legible PDF copy to each e-invoice for 12 months, unless the recipient expressly accepts the original format.', who: 'Businesses with turnover above €8 million', scope: 'b2b', deadline: '2027-10-06', checked: true, check: { type: 'O', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', checked: '2026-11-29', ref: 'GV4-2 es-3' }, source: 'Real Decreto 238/2026, transitional provision 2' },
    { id: 'es-4', text: 'Adapt invoicing software to VERI*FACTU.', who: 'Businesses and professionals using invoicing software', scope: 'all', deadline: '2028-10-06', checked: true, source: 'Real Decreto-ley 43/2026' },
    { id: 'es-6', text: 'Send Facturae 3.2 invoices with an advanced electronic signature through FACe.', who: 'Suppliers to public bodies', scope: 'b2g', deadline: '2015-01-15', checked: true, check: { type: 'O', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722', checked: '2026-11-29', ref: 'GV4-2 es-6' }, source: 'Law 25/2013, articles 4 and 5 and additional provision 2' },
  ],
  IT: [
    { id: 'it-1', text: 'Send every domestic B2B and B2C invoice as a FatturaPA XML file through SdI. Flat-rate taxpayers: from 1 July 2022 if revenue exceeded €25,000; all of them from 1 January 2024.', who: 'All businesses, including flat-rate', scope: 'all', deadline: '2024-01-01', checked: true, check: { type: 'O', url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f', checked: '2026-11-29', ref: 'GV4-2 it-1' }, source: 'Revenue Agency Circolare 32/E of 5 December 2023' },
    { id: 'it-2', text: 'Send an immediate invoice to SdI within 12 days of the transaction; if the 12th day is a public holiday, by the first working day after.', who: 'All businesses', scope: 'all', deadline: null, checked: true, check: { type: 'O', url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436', checked: '2026-11-29', ref: 'GV4-2 it-2' }, source: 'Revenue Agency Risposta 129/2020' },
    { id: 'it-3', text: 'Flag the €2 stamp duty in the file on VAT-exempt or out-of-scope e-invoices above €77.47.', who: 'All businesses', scope: 'all', deadline: null, checked: true, check: { type: 'O', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/l-imposta_di_bollo_sulle_fatture_elettronichegiugno2026', checked: '2026-11-29', ref: 'GV4-2 it-3' }, source: 'Revenue Agency guide on stamp duty on e-invoices (June 2026)' },
    { id: 'it-4', text: 'Quote the office code, the CIG and CUP codes where they apply, and apply split payment.', who: 'Suppliers to public bodies', scope: 'b2g', deadline: '2015-03-31', checked: true, check: { type: 'O', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108890/eInvoicing+in+Italy', checked: '2026-11-29', ref: 'GV4-2 it-4 (date only)' }, textChecked: false, source: 'Law 136/2010; art. 17-ter DPR 633/1972' },
  ],
  FR: [
    { id: 'fr-1', text: 'Be able to receive e-invoices.', who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', checked: true, source: 'Ministry of Economy and Finance' },
    { id: 'fr-2', text: 'Choose an approved platform (Plateforme Agréée).', who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', checked: true, source: 'Art. 289 bis CGI' },
    { id: 'fr-3', text: 'Issue e-invoices and report transaction data.', who: 'Large and mid-sized enterprises', scope: 'b2b', deadline: '2026-09-01', checked: true, source: 'Ministry of Economy and Finance' },
    { id: 'fr-4', text: 'Issue e-invoices and report transaction data.', who: 'SMEs and micro-enterprises', scope: 'b2b', deadline: '2027-09-01', checked: true, source: 'Ministry of Economy and Finance' },
    { id: 'fr-5', text: "Add the customer's SIREN, the operation category and the VAT-on-debits option to your invoice data.", who: 'All businesses', scope: 'b2b', deadline: '2026-09-01', checked: true, check: { type: 'S', url: null, checked: '2026-11-29', ref: 'GV4-2 fr-5 (economie.gouv.fr)' }, source: 'Ministry of Economy and Finance (legal citation not yet checked)' },
  ],
  PL: [
    { id: 'pl-1', text: 'Be able to receive invoices in KSeF.', who: 'All taxpayers', scope: 'b2b', deadline: '2026-02-01', checked: true, source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-2', text: 'Issue invoices in KSeF.', who: 'Taxpayers with 2024 sales above PLN 200 million', scope: 'b2b', deadline: '2026-02-01', checked: true, source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-3', text: 'Issue invoices in KSeF.', who: 'Other taxpayers', scope: 'b2b', deadline: '2026-04-01', checked: true, source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-4', text: 'Issue invoices in KSeF.', who: 'Taxpayers with monthly invoiced sales of PLN 10,000 gross or less', scope: 'b2b', deadline: '2027-01-01', checked: true, source: 'KSeF official guidance (Ministry of Finance)' },
    { id: 'pl-5', text: 'Check invoices before sending them. Penalties for KSeF errors (art. 106ni) apply from 1 January 2027 under current law. A law deferring them to 1 January 2028 passed the Sejm on 6 November 2026 (Senate print no. 922); it is not yet in force.', who: 'All taxpayers', scope: 'b2b', deadline: '2027-01-01', checked: true, check: { type: 'S', url: 'https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf', checked: '2026-11-29', ref: 'GV4-2 pl-5' }, source: 'KSeF official guidance (Ministry of Finance); Senate print no. 922' },
  ],
  RO: [
    { id: 'ro-1', text: 'Send each domestic B2B invoice to RO e-Factura within 5 working days of issue.', who: 'All businesses', scope: 'b2b', deadline: '2026-01-01', checked: true, check: { type: 'S', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', checked: '2026-11-29', ref: 'GV4-2 ro-1' }, source: 'Emergency Ordinance 89/2025' },
  ],
  GR: [
    { id: 'gr-1', text: 'Issue e-invoices through a certified provider, timologio or myDATAapp.', who: 'Businesses with revenue above €1 million in 2023', scope: 'b2b', deadline: '2026-03-02', checked: true, source: 'AADE decision A.1128/2025' },
    { id: 'gr-2', text: 'Issue e-invoices through a certified provider, timologio or myDATAapp.', who: 'All other businesses', scope: 'b2b', deadline: '2026-11-02', checked: true, source: 'AADE decision A.1197/2026' },
    { id: 'gr-3', text: 'From 1 February 2027, use only a certified provider or the AADE applications.', who: 'All businesses', scope: 'b2b', deadline: '2027-02-01', checked: true, check: { type: 'S', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', checked: '2026-11-29', ref: 'GV4-2 gr-3' }, source: 'AADE decision A.1197/2026' },
  ],
};
