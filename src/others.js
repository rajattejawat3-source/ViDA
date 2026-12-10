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
    vatIdExample: 'ATU12345678', suffix: 'GmbH', lastReviewed: '2026-12-09',
    simplified: 'A small-value invoice is allowed up to €400 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and none has been announced before the EU rules of 1 July 2030.', details: ['Paper invoices remain valid. An electronic invoice, including a PDF sent by email, counts as an invoice only if the customer agrees (§ 11(2) UStG).'], formats: ['Any electronic format the customer agrees to (voluntary)', 'ebInterface (the Austrian e-invoicing standard)'], channel: null },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing is mandatory for suppliers to federal government bodies since 1 January 2014.', details: ['Invoices are submitted through the federal e-invoicing portal (e-Rechnung.gv.at) or Peppol.', 'Invoices to federal bodies must quote the order reference (Auftragsreferenz) and the supplier number that the body gives in its order (e-Rechnungsverordnung § 4). Each invoice is checked automatically for formal errors when it is submitted, and counts as properly submitted only once it passes (IKTKonG § 5(5)).'], formats: ['ebInterface (versions 4.3, 5 and 6)', 'UBL'], channel: 'Federal portal (Unternehmensserviceportal) or Peppol' },
    national: [{ label: 'Order reference (Auftragsreferenz) of the federal body', value: '4700012345', bt: 'BT-13', basis: 'e-Rechnungsverordnung § 4(1) Z 2', note: 'Mandatory on e-invoices to federal bodies, which give it in their order: the order number, or the buyer group of the ordering body (with any further reference written as buyer group:reference). The supplier number (§ 4(1) Z 1) is also required.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '1 Jan 2014', text: 'B2G e-invoicing mandatory for federal suppliers.' }],
    sources: [
      { title: 'e-Rechnung (Unternehmensserviceportal)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung.html' },
      { title: 'e-Rechnung an die öffentliche Verwaltung (USP)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung-an-die-oeffentliche-verwaltung.html' },
      { title: 'eInvoicing in Austria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria', type: 'O' },
      { title: 'e-Rechnungsverordnung (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167', type: 'O' },
      { title: 'IKT-Konsolidierungsgesetz § 5 (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805', type: 'O' },
    ],
  }),

  BE: std({
    // Country verification BE (docs/country-verify/be-verified.md, 30 November 2026): wording below as cleared.
    vatIdExample: 'BE0123456789', suffix: 'BV', lastReviewed: '2026-11-30',
    simplified: 'A simplified invoice is allowed up to €100 excluding VAT (Royal Decree No. 1, art. 13). Between Belgian businesses it must also be a structured e-invoice (Peppol BIS).',
    b2b: { status: 'mandatory', headline: 'Structured e-invoicing has been mandatory for domestic B2B since 1 January 2026.', details: ['Applies between VAT taxable persons established in Belgium. Businesses VAT-registered in Belgium without an establishment are not covered for now.', 'Peppol BIS Billing 3.0 over Peppol is the default; another EN 16931 format is allowed only if both parties agree.', 'Not covered: supplies exempt under Article 44 of the VAT Code and businesses in bankruptcy.', 'During the first three months of 2026 the FPS Finance applied no penalties for offences specific to the new obligation, provided the business could show it had taken timely and reasonable steps to comply. There was no general postponement, and this general tolerance has ended. Flexibility for self-billing ran until 30 June 2026.', 'A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. It is a bill, not law.'], formats: ['Peppol BIS Billing 3.0 (EN 16931)'], channel: 'Peppol network' },
    // CV-BE row 20 rejected: interim wording without the unconfirmed building-work exception; stays not yet checked.
    b2c: none(['Retailers generally need not issue an invoice to private individuals for their private use; there are exceptions, for example for vehicles.']),
    b2g: { status: 'mandatory',
      headline: 'E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by contract value and publication date. Contracts below EUR 3,000 excluding VAT are generally exempt, but contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024.',
      details: [
        'The obligation generally applies to contracts of €3,000 or more excluding VAT. Contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024.',
        'From 1 January 2027 the FPS Finance replaces the FPS BOSA as the authority responsible for e-invoicing.',
      ],
      formats: ['Peppol BIS Billing 3.0'],
      channel: 'Peppol: the central platform for public bodies (Mercurius until December 2026, then a new platform) or another Peppol solution' },
    national: [
      { label: 'Enterprise number (KBO/BCE)', value: 'KBO 0123.456.789', bt: 'BT-30', basis: 'Peppol BIS', note: 'Identifies the parties on Peppol (scheme 0208).', structuredOnly: true },
      peppolRef(['b2b', 'b2g']),
    ],
    timeline: [
      { date: 'Mar 2024', text: 'B2G e-invoicing mandatory for public contracts published after 1 March 2024 with a value of EUR 3,000 or more excluding VAT.' },
      { date: '1 Jan 2026', text: 'Domestic B2B e-invoicing mandatory.' },
      { date: '2028 (planned)', text: 'Near real-time e-reporting.' },
    ],
    // Type S: nobody in the programme could open the Chamber PDF (CV-BE row 7).
    changes: [{ date: '2026-10-27', summary: 'E-reporting bill filed in the Chamber (DOC 56 1846/001).', type: 'S', source: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf' }],
    sources: [
      { title: 'Structured electronic invoices between companies are compulsory since 2026 (FPS BOSA e-invoicing site)', url: 'https://einvoice.belgium.be/en/article/structured-electronic-invoices-between-companies-are-compulsory-2026', type: 'O' },
      { title: 'General questions on the B2B obligation (FPS BOSA e-invoicing FAQ)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', type: 'O' },
      { title: 'eInvoicing in Belgium (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium', type: 'O' },
      { title: 'Chamber of Representatives: bill DOC 56 1846/001', url: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf', type: 'S' },
      { title: 'General questions about e-reporting (FPS BOSA e-invoicing FAQ)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting', type: 'O' },
      { title: 'Period of tolerance during the first three months of 2026 (FPS BOSA e-invoicing site)', url: 'https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026', type: 'O' },
    ],
  }),

  BG: std({
    vatIdExample: 'BG123456789', suffix: 'OOD', lastReviewed: '2026-12-09',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate today. A government bill would make structured e-invoicing mandatory for domestic supplies; its start date is not yet confirmed.', details: ['A government bill that has passed first reading would introduce mandatory e-invoicing and digital reporting for domestic supplies. Its start date is not yet confirmed: a committee report for the second vote proposes a test environment from 1 January to 30 June 2028. We found no sign that it has been adopted.', 'E-invoicing between businesses is optional and depends on agreement between the parties.', 'SAF-T reporting is being phased in between 2026 and 2029, starting with large businesses.', 'Bulgaria adopted the euro on 1 January 2026.', 'The European Commission\'s country page (updated October 2026) gives a later timeline: adoption by the National Assembly by the end of 2026, the national e-invoicing system operational by the end of 2029 and ViDA compliance by 1 July 2030. The bill before parliament proposes earlier steps (see above).'], formats: [], channel: null },
    b2c: none(['Retail sales must be recorded with a fiscal receipt from a fiscal device, with exceptions such as some non-cash payments (Ordinance Н-18).']),
    b2g: { status: 'voluntary', headline: 'Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them.', details: ['Since 1 November 2019, public contracting authorities must receive and process EN 16931 e-invoices under procurement contracts above the EU thresholds (art. 115a of the Public Procurement Act, which transposes Directive 2014/55/EU). There is no duty on suppliers to send them.'], formats: ['EN 16931 (no national CIUS)'], channel: 'The CAIS EPP e-procurement platform (it has an e-invoice module) or the contracting authority\'s own system' },
    timeline: [{ date: '1 Jan 2026', text: 'SAF-T reporting for large taxpayers; other businesses phased in later (official documents give 2028 or 2030).' }, { date: '2028 (proposed)', text: 'Structured e-invoicing for domestic supplies under the VAT Act amendment bill: a committee report proposes a test environment from 1 January to 30 June 2028. The start date is not confirmed.' }],
    sources: [
      // CV-BG rows 23 to 26: nra.bg, minfin.bg and parliament.bg refuse the proxy, so those pages were seen only as search extracts.
      { title: 'Фактуриране (Национална агенция за приходите)', url: 'https://new.nra.bg/wps/portal/nra/taxes/dds-v-balgariya/fakturirane/!ut/p/z0/nZNdU6MwFIZ_ixe9jElbrHDZcbe4a6voXmzlhjmQFCIxgSQw0l-_AXXHcYbK7t0BDu_7nC8c4z2OJbQ8B8uVBOGeH-NVEkXh-jr0Cbm--OaR-2hOboNft0s_nOOfOB5PCINFr7DQu6tdjuMKbIG4PCi8p7zllEnL--_8qa7jNY4zJS17sXgPOZNZNyOGWzYjFl6YmRFVKpkVYJlgElGQUKIWdNEgqgpF-Yz81fwQnua72ZAJ_o0RTe5E2-ZoLEjVcmhBskRC4jCaMmkbh5G8Ylg2UvHUvz8DLx8c8HYVeg93l4EXrSYAV9A9u-JdIMAUzpSdbsPV3WKCKmUCOkbP39TdRCqtjFZZwSQ_PwIF8eSieqT-keRPYEEUfndgge_92GzmxCP_B_ZeNzKCUeR8S5f8zGzJUaW5bPpOC6mQgZTrPk8CqppU8KyQHA14x560gy865y7gX-ah3W0JGNxUDqYbVuG0he-vvtqoelCZfEiUGtSiFEQO2lXoFhvehF55Pmx6PYFvUgvGrA9Q2kYPM8BVGafd8rhlv1GcXoh2e9hZ__3F4_rsD0UjJww!/' },
      { title: 'eInvoicing in Bulgaria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108878/eInvoicing+in+Bulgaria', type: 'O' },
      { title: 'Committee report for the second vote on the VAT Act amendment bill (National Assembly)', url: 'https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711' },
    ],
  }),

  HR: std({
    // Country verification HR (docs/country-verify/hr-verified.md, 30 November 2026): wording below as cleared.
    vatIdExample: 'HR12345678901', suffix: 'd.o.o.', lastReviewed: '2026-11-30',
    b2b: { status: 'mandatory', headline: 'E-invoicing and real-time reporting have been mandatory for domestic B2B since 1 January 2026 (Fiscalization 2.0).', details: ['Businesses established in Croatia that are registered for VAT must issue and receive e-invoices for domestic transactions. Croatian businesses and public bodies outside the VAT system have had to receive them since 1 January 2026 and must issue them from 1 January 2027. Businesses registered for VAT in Croatia without a seat, domicile or habitual residence there are not covered.', 'Invoices are exchanged between access points: the business itself or an information intermediary that meets the technical conditions. Businesses outside the VAT system may use the Tax Administration’s free MIKROeRAČUN app. Both parties report (fiscalise) the invoice data to the tax administration: the issuer when issuing, the recipient within five working days of receipt.', 'Every invoice line needs a product classification code (KPD).', 'From 1 January 2027 businesses outside the VAT system must also issue and fiscalise eRačun; the Tax Administration offers the free MIKROeRAČUN app.'], formats: ['EN 16931 with the Tax Administration’s technical specification and extensions (HR CIUS), in UBL XML'], channel: 'Access points over AS4 (the business itself or an information intermediary); the Tax Administration’s free MIKROeRAČUN app for issuers and recipients outside the VAT system' },
    b2c: none(['Sales to consumers are covered by fiscalization of receipts, which since 2026 applies to all payment methods.']),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2019.', details: [], formats: ['EN 16931 (HR CIUS)'], channel: 'FINA’s central platform (Servis eRačun za državu), directly or through information intermediaries connected to it' },
    national: [{ label: 'Product classification code (KPD) on each line', value: 'KPD 55.10.00', bt: 'BT-158', basis: 'Fiscalization Act (NN 89/25), art. 42(2)', note: 'Mandatory on every line of a Croatian e-invoice: a six-digit KPD 2025 code (not required on advance-payment invoices or credit notes). The amended KPD 2025 codes apply from 1 January 2027.', structuredOnly: true }],
    timeline: [{ date: '1 Jul 2019', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2026', text: 'B2B e-invoicing and reporting mandatory for VAT-registered businesses.' }, { date: '1 Jan 2027', text: 'Businesses not registered for VAT must also issue e-invoices.' }],
    sources: [
      { title: 'eRačun (Porezna uprava)', url: 'https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun', type: 'O' },
      // CV-HR row 19 rejected (www.fina.hr refused; no opened page links to it): not shown as official until checked.
      { title: 'PEPPOL: cross-border e-invoice exchange (Fina, state agency access point; not the Peppol Authority)', url: 'https://www.fina.hr/digitalizacija-poslovanja/e-racun/peppol-prekogranicna-razmjena-e-racuna' },
      { title: 'eInvoicing in Croatia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108879/eInvoicing+in+Croatia', type: 'O' },
      { title: 'Zakon o fiskalizaciji, NN 89/2025 (Narodne novine)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', type: 'O' },
      { title: 'Izdavatelji i primatelji eRačuna (Porezna uprava Q&A)', url: 'https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048', type: 'O' },
    ],
  }),

  CY: std({
    vatIdExample: 'CY12345678L', suffix: 'Ltd', lastReviewed: '2026-12-09',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate.', details: ['There is no B2B mandate, and the European Commission’s country page of 19 October 2026 gives no date for one.', 'Electronic invoices are equivalent to paper invoices, but under EU VAT rules the customer must accept them.'], formats: [], channel: null },
    b2c: none(),
    b2g: { ...receiveOnly(), details: ['Under Directive 2014/55/EU, transposed by the national law of 26 June 2019, every contracting authority must accept and process an EN 16931 e-invoice in public procurement above the EU thresholds. Suppliers may submit e-invoices voluntarily.'], formats: ['EN 16931; Peppol BIS Billing 3.0 is the syntax most used (no national CIUS)'], channel: 'Peppol Access Points or the national platform (Ministry of Finance, through the Cyprus Government gateway portal)' },
    timeline: [],
    sources: [
      { title: 'eInvoicing in Cyprus (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus', type: 'O' },
      { title: 'VAT Guide: Fill in your VAT Return (Tax Department)', url: 'https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE922E632FCBE26EC2258B71002576D0/$file/ENG-%20%CE%9F%CE%B4%CE%B7%CE%B3%CF%8C%CF%82%20%CE%A6%CE%A0%CE%91.pdf?OpenElement=' },
      { title: 'VAT invoicing rules in the EU (European Commission)', url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en', type: 'O' },
    ],
  }),

  CZ: std({
    vatIdExample: 'CZ12345678', currency: 'CZK', suffix: 's.r.o.', lastReviewed: '2026-12-09',
    simplified: 'A simplified tax document is allowed up to CZK 10,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. No domestic date has been announced before the EU rules of 1 July 2030.', details: ['Paper and electronic tax documents are both valid. An electronic one needs the customer’s consent, which may be given in any form, even tacitly (for example by booking the invoice). The national ISDOC format is used alongside the European standard.', 'Invoice data is reported in the VAT control statement (kontrolní hlášení): monthly, except that natural persons file it with each VAT return, monthly or quarterly. Transactions are listed one by one, except normal-regime invoices below CZK 10,000, which go into a summary; reverse-charge supplies are always listed.'], formats: ['ISDOC (voluntary)'], channel: null },
    b2c: none(),
    // The shared receiveOnly() text is not used for CZ: CV-CZ rows 11 to 13 cleared Czechia-specific wording (data boxes, not Peppol).
    b2g: { ...receiveOnly(), details: ['Since 1 October 2016 contracting authorities may not reject an e-invoice that complies with EN 16931 (§ 221 of Act No. 134/2016 Coll. on Public Procurement, which transposes Directive 2014/55/EU); the Commission applies this to contracts above the EU thresholds. Suppliers are not obliged to send e-invoices.'], formats: ['EN 16931 (UBL 2.1 or UN/EDIFACT)', 'ISDOC 5.2 or later'], channel: 'Bilateral, mainly through data boxes (datové schránky); no central e-invoicing platform' },
    timeline: [],
    // CV-CZ rows 33 to 35: Czech government hosts refuse the proxy, so those sources were seen only as search extracts.
    sources: [
      { title: '2025 Czechia eInvoicing Country Sheet (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet', type: 'O' },
      { title: 'eInvoicing in Czech Republic (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108881/eInvoicing+in+Czech+Republic', type: 'O' },
      { title: 'Elektronická fakturace: základní informace (Ministerstvo financí)', url: 'https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace' },
      { title: 'Informace GFŘ k fakturaci (2013 guidance)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF' },
      { title: 'Informace GFŘ ke změnám sazeb DPH od 1. 1. 2024 (books exempt under § 71i)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/Informace_GFR_ke_zmenam_sazeb_DPH_od_1_1_2024.pdf' },
    ],
  }),

  DK: std({
    vatIdExample: 'DK12345678', currency: 'DKK', suffix: 'ApS', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed for a delivery of up to DKK 3,000. A business that sells only or mainly to private consumers must issue simplified invoices, and a VAT-registered buyer may ask for a full invoice. Services to a private consumer of DKK 5,000 or more need a full invoice.',
    b2b: { status: 'voluntary', headline: 'No obligation to send B2B e-invoices, but the Bookkeeping Act requires a digital bookkeeping system that can send and receive them.', details: ['Businesses that must file an annual report, or whose net turnover exceeds DKK 300,000 in two consecutive years, must use a digital bookkeeping system: either one registered with the Danish Business Authority or one that meets the requirements of the Bookkeeping Act. Registered standard systems must support automatic sending and receiving of e-invoices through the shared digital infrastructure (the Nemhandel and Peppol networks).', 'Order 811/2026 took effect on 29 September 2026. From 1 March 2027 providers of registered bookkeeping systems must check customers’ identity with MitID. After a customer has confirmed its identity, a provider must tell any customer not yet registered for e-invoicing that it will be registered in Nemhandel unless it objects within four weeks, and must complete the registration within four weeks after that deadline. Sending e-invoices stays voluntary.', 'OIOUBL 3.0 has been cancelled. Planned: OIOUBL is phased out in favour of Nemhandel BIS 4 (based on Peppol BIS 4) by 2029.'], formats: ['OIOUBL (based on UBL 2.1) or Peppol BIS Billing 3.0 (voluntary)'], channel: 'NemHandel or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies is mandatory: bills to public authorities must be sent so that they are received electronically (Order 206/2011), and public bodies receive them through the shared digital infrastructure (Nemhandel and Peppol).', details: ['The public buyer is identified by its EAN/GLN location number.'], formats: ['OIOUBL (based on UBL 2.1)', 'Peppol BIS Billing 3.0'], channel: 'NemHandel or Peppol' },
    national: [{ label: 'Public buyer’s EAN/GLN number', value: '5798000012345', basis: 'Order 206/2011 § 3(1), § 4(1)', note: 'Routes the invoice to the right public body.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '2011', text: 'B2G: bills to public authorities must be sent electronically (Order 206/2011, in force 17 March 2011). Public authorities send and receive OIOUBL from 1 May 2011.' }, { date: '2024–2026', text: 'Digital bookkeeping requirements phased in.' }, { date: '2029 (planned)', text: 'Move from OIOUBL to Nemhandel BIS 4, expected complete by 2029.' }],
    changes: [{ date: '2026-09-29', summary: 'Order 811/2026 took effect. From 1 March 2027 providers of registered bookkeeping systems must check customers’ identity with MitID, and then tell customers not yet registered for e-invoicing that they will be registered in Nemhandel unless they object within four weeks.', type: 'P', source: null }],
    sources: [
      { title: 'eInvoicing in Denmark (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108882/eInvoicing+in+Denmark', type: 'O' },
      { title: 'E-fakturering bliver den nye fælles måde at fakturere (Nemhandel, Erhvervsstyrelsen)', url: 'https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere' },
      { title: 'Strategi for dokumentstandard for e-faktura i Nemhandel (ERST, consultation note, March 2026)', url: 'https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf' },
    ],
  }),

  EE: std({
    vatIdExample: 'EE123456789', suffix: 'OÜ', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €160 excluding VAT, only for passenger transport and invoices printed by parking machines, unattended fuel-station terminals and similar devices.',
    b2b: { status: 'ondemand', headline: 'No B2B e-invoicing mandate. Since July 2025 the buyer can require an e-invoice (the buyer’s choice principle).', details: ['A customer entered in the business register as an e-invoice recipient may demand an e-invoice from the seller (Accounting Act § 7¹(7)). An e-invoice is presumed correct if it meets EN 16931-1; the parties may agree on another standard.', 'The Commission page reports a real-time VAT reporting system, based on XBRL GL, that is in a test phase and planned to go live in 2027; it lists no real-time reporting mandate yet. It is not a B2B e-invoicing mandate.'], formats: ['EN 16931'], channel: 'E-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2019.', details: [], formats: ['EN 16931', 'Earlier Estonian XML standard (permitted by agreement, being phased out)'], channel: 'E-invoice operators or Peppol' },
    national: [peppolRef(['b2g'])], // CV-EE row 11: rejected (no Estonian source states it); carries no record
    timeline: [{ date: '1 Jul 2019', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jul 2025', text: 'Registered business customers can require e-invoices.' }, { date: '2027 (planned)', text: 'Real-time VAT reporting system planned to go live.' }],
    sources: [
      { title: 'VAT accounting and invoices: issuance of invoices (Estonian Tax and Customs Board)', url: 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices' },
      { title: 'eInvoicing in Estonia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108883/eInvoicing+in+Estonia', type: 'O' },
      { title: 'Raamatupidamise seadus § 7¹ (Riigi Teataja; the address changes with each version)', url: 'https://www.riigiteataja.ee/akt/110072025003', type: 'O' },
    ],
  }),

  FI: std({
    vatIdExample: 'FI12345678', suffix: 'Oy', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €400 including VAT.',
    b2b: { status: 'ondemand', headline: 'A business customer has the right to demand an e-invoice. There is no general mandate and no firm date for one.', details: ['A business whose financial-year turnover is above €10,000 may ask another business or a contracting entity to send its invoice as an e-invoice (Act 241/2019, in application from 1 April 2020). The e-invoice must follow EN 16931.', 'Most invoicing in Finland is already electronic (over 90% of all invoices, according to the State Treasury), mostly through the national e-invoice network; many companies are not yet connected to Peppol.', 'The State Treasury consulted from 2 February to 13 March 2026 on an assessment memorandum on legislative options for electronic business documents. No bill for a general B2B e-invoicing mandate has been found.'], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'E-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'Central government has had to receive EN 16931 e-invoices since 1 April 2019; other contracting entities since 1 April 2020.', details: [], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'E-invoice operators or Peppol; central government also offers two free portals, Handi and the Basware Supplier Portal' },
    national: [peppolRef(['b2g'])], // CV-FI row 12: rejected (no official source states it); carries no record
    timeline: [{ date: '1 Apr 2020', text: 'Business customers can demand an EN 16931 e-invoice.' }],
    sources: [
      { title: 'eInvoicing in Finland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108884/eInvoicing+in+Finland', type: 'O' },
      { title: 'Peppol Authority (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/' },
      { title: 'Invoicing the state (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/' },
      { title: 'Laki hankintayksiköiden ja elinkeinonharjoittajien sähköisestä laskutuksesta 241/2019 (Finlex)', url: 'https://www.finlex.fi/fi/lainsaadanto/2019/241', type: 'O' },
    ],
  }),

  FR: std({
    // Country verification FR (docs/country-verify/fr-verified.md, 8 December 2026): wording below as cleared.
    vatIdExample: 'FR12345678901', suffix: 'SAS', lastReviewed: '2026-12-08',
    simplified: 'Invoices of €150 or less excluding VAT may leave out the VAT identification number and the exemption reference (annexe II CGI, art. 242 nonies A). Franchise businesses have the same relief. There is no general simplified invoice.',
    b2b: { status: 'phased', headline: 'Domestic B2B e-invoicing started on 1 September 2026 and completes on 1 September 2027.', details: ['Since 1 September 2026 every business established in France must be able to receive e-invoices; large and mid-sized enterprises must also issue them.', 'SMEs and micro-enterprises must issue from 1 September 2027.', 'Invoices are exchanged through an approved platform (Plateforme Agréée), not directly between the parties.', 'New mandatory mentions: customer SIREN, delivery address if different from the billing address, nature of the transaction (goods, services or both), and the option to pay VAT on debits where used.'], formats: ['Factur-X', 'UBL', 'UN/CEFACT CII'], channel: 'Plateforme Agréée (PA)' },
    b2c: { status: 'phased', headline: 'No e-invoice goes to the consumer, but B2C sales fall under e-reporting on the same timetable.', details: ['Daily totals of B2C sales (amount excluding VAT and the VAT, by rate) are sent to the tax authority through an approved platform, at a frequency set by the business’s VAT regime. Payment data are also sent where VAT is due on receipt, for example for services when the business has not opted to pay VAT on debits.'], formats: [], channel: 'E-reporting through a Plateforme Agréée' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 2020.', details: ['The public body’s SIRET must be quoted. Invoices to the State must also carry the service code and the commitment number; other public bodies may require either, both or neither.'], formats: ['Factur-X', 'UBL', 'CII'], channel: 'Chorus Pro' },
    national: [
      { label: 'Supplier and customer SIREN', value: 'SIREN 123 456 789 / 987 654 321', bt: 'BT-30 / BT-47', basis: 'Art. 242 nonies A, annex II CGI (customer SIREN); art. 41 septies D, annex IV CGI (data list)', note: 'Used to route the invoice through the national directory.', only: ['b2b', 'b2g'] },
      { label: 'Nature of the transaction', value: 'Supply of goods', bt: 'BT-23 (business process type: codes B, S or M)', basis: 'Art. 242 nonies A, annex II CGI', note: 'Goods, services, or both.', only: ['b2b'] },
    ],
    timeline: [{ date: '2020', text: 'B2G e-invoicing through Chorus Pro mandatory for all suppliers.' }, { date: '1 Sep 2026', text: 'All businesses receive; large and mid-sized enterprises issue and e-report.' }, { date: '1 Sep 2027', text: 'SMEs and micro-enterprises issue and e-report.' }],
    sources: [
      { title: 'Je découvre la facturation électronique (impots.gouv.fr)', url: 'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique', type: 'O' },
      { title: 'Réforme de la facturation électronique: documents de référence (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/facturation-electronique_documentation-juridique.pdf', type: 'O' },
      { title: 'Décret n° 2026-677 du 27 juillet 2026 relatif à la généralisation de la facturation électronique (Légifrance)', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499487', type: 'O' },
      { title: 'eInvoicing in France (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108885/eInvoicing+in+France', type: 'O' },
      // The vendor pages (VATupdate, Avalara) were rejected (CV-FR rows 43, 44) and replaced by the DGFiP guide and FAQ.
      { title: 'Facturation électronique: guide pratique de démarrage au 1er septembre 2026 (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf', type: 'O' },
      { title: 'Foire aux questions: je découvre la facturation électronique (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf', type: 'O' },
    ],
  }),

  GR: std({
    vatIdExample: 'EL123456789', suffix: 'IKE', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'mandatory', headline: 'B2B e-invoicing is mandatory: large businesses since 2 March 2026, all other businesses since 2 November 2026.', details: ['Large businesses are those with revenue above €1 million in 2023. For all others the start was moved from 1 October to 2 November 2026 (decision A.1197/2026), and a transition period runs until 31 January 2027; from 1 February 2027 only a certified provider or the tax authority’s applications may be used.', 'Invoices are issued through a certified e-invoicing provider or the tax authority’s free applications (timologio or myDATAapp), and their data goes to the myDATA platform.', 'The mandate also covers B2B sales to customers outside the EU.'], formats: ['EN 16931 (format set by Ministerial Decision 1017/2020)'], channel: 'Certified providers, or the timologio and myDATAapp applications' },
    b2c: none(['Retail receipts are issued from fiscal devices connected to myDATA.']),
    b2g: { status: 'mandatory', headline: 'Mandatory for contracts over EUR 2,500, phased in for award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the authority.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Certified providers on the Peppol network, or the tax authority’s timologio application; invoices reach the public body through the National Interoperability Centre (KE.D)' },
    national: [{ label: 'myDATA registration number (MARK), unique ID and QR code', value: 'MARK 400001234567890', bt: 'myDATA', basis: 'myDATA (AADE)', note: 'Assigned when the invoice data is transmitted to the tax authority.' }],
    timeline: [{ date: '2023–2025', text: 'B2G e-invoicing phased in.' }, { date: '2 Mar 2026', text: 'B2B e-invoicing mandatory for large businesses.' }, { date: '2 Nov 2026', text: 'B2B e-invoicing mandatory for all other businesses.' }, { date: '31 Jan 2027', text: 'End of the transition period.' }],
    changes: [{ date: '2026-09-30', summary: 'Decision A.1197/2026 (Government Gazette B 5905/30.09.2026) moved the start of the second phase from 1 October to 2 November 2026. A transition period runs to 31 January 2027 (AADE press release of 30 September 2026).', type: 'S', source: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026' }],
    // CV-GR rows 42 to 47: the aade.gr sources were seen only as search extracts (host 403).
    sources: [
      { title: 'ΑΑΔΕ Δελτίο Τύπου 30/09/2026 (new deadlines for mandatory e-invoicing)', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf' },
      { title: 'Mandatory electronic invoicing: frequently asked questions (AADE)', url: 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers' },
      { title: 'eInvoicing in Greece (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', type: 'O' },
      // The KPMG, Comarch and Taxheaven pages were replaced by AADE pages (CV-GR rows 45 to 47).
      { title: 'ΑΑΔΕ Δελτίο Τύπου 17/02/2026: Μετάθεση προθεσμιών για την υποχρεωτική ηλεκτρονική τιμολόγηση', url: 'https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf' },
      { title: 'Απόφαση Α.1044/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026' },
      { title: 'Απόφαση Α.1197/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026' },
    ],
  }),

  HU: std({
    vatIdExample: 'HU12345678', currency: 'HUF', suffix: 'Kft.', lastReviewed: '2026-12-09',
    b2b: { status: 'voluntary', headline: 'No general e-invoicing mandate, but the data of invoices issued under Hungarian invoicing rules must be reported to the tax authority (NAV), with statutory exceptions; invoicing software reports in real time.', details: ['Invoicing software sends the invoice data to NAV’s Online Számla system automatically and immediately. Reporting started on 1 July 2018; the HUF 100,000 VAT threshold was abolished on 1 July 2020, and since 4 January 2021 reporting covers B2B and B2C invoices, intra-Community supplies and exports that are subject to Hungarian invoicing rules, with statutory exceptions. Invoices written on preprinted forms are reported within four calendar days, or by the next day if the VAT is HUF 500,000 or more.', 'The invoice itself may be on paper or electronic; an e-invoice needs the customer’s acceptance.', 'E-invoicing is mandatory only for electricity and natural gas supplies to business customers, since July 2025.'], formats: ['NAV Online Számla XML (for the data report)'], channel: 'NAV Online Számla' },
    b2c: none(['Invoices to consumers are also reported to NAV Online Számla.']),
    // The shared receiveOnly() text is not used for HU: CV-HU rows 8 to 10 cleared Hungary-specific wording.
    b2g: { ...receiveOnly(), details: ['Since 1 November 2019 every contracting authority must accept and process e-invoices that comply with EN 16931 and the published syntax list (Act CXLIII of 2015 on public procurement, section 27/A, as amended by Act LXXXIII of 2018 to transpose Directive 2014/55/EU), subject to statutory exceptions. Suppliers are not obliged to send them.'], formats: ['EN 16931 (UBL 2.1 or CII; no Hungarian CIUS)'], channel: 'No central platform: the supplier’s and the authority’s own invoicing systems (Online Számla is for data reporting only)' },
    national: [{ label: 'Customer’s Hungarian tax number', value: '87654321-2-41', bt: 'BT-48', basis: 'Hungarian VAT Act (Áfa tv.)', note: 'On an invoice for a domestic supply, mandatory when the customer is VAT-registered in Hungary (áfaalany): at least the first 8 digits of the tax number (since 1 July 2020). Not needed when the customer is not VAT-registered.', only: ['b2b', 'b2g'] }],
    timeline: [{ date: '2018', text: 'Real-time invoice reporting starts.' }, { date: '4 Jan 2021', text: 'Reporting extended to all invoices, including B2C.' }, { date: 'Jul 2025', text: 'E-invoicing mandatory for energy supplies to business customers.' }],
    sources: [
      { title: 'NAV Online Számla', url: 'https://onlineszamla.nav.gov.hu/' },
      { title: 'Kérdések és válaszok a számlaadat-szolgáltatási kötelezettségről (NAV)', url: 'https://onlineszamla.nav.gov.hu/kerdesek_es_valaszok' },
      { title: 'eInvoicing in Hungary (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', type: 'O' },
      { title: 'Csak az áfaalany vevő adószámát kötelező feltüntetni a számlán (NAV)', url: 'https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1' },
    ],
  }),

  IE: std({
    vatIdExample: 'IE1234567WA', suffix: 'Ltd', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'planned', headline: 'No B2B e-invoicing mandate today. Revenue plans a phased start from November 2028.', details: ['Phase One on 1 November 2028 covers about 2,400 VAT-registered businesses managed by Revenue’s Large Corporates Division on 1 January 2027 and established, or with a fixed establishment, in Ireland. From that date all businesses must be able to receive e-invoices and Peppol is the default network. Phase Two starts on 1 November 2029 and Phase Three on 1 July 2030. Revenue intends to become the Peppol Authority from 1 January 2027.'], formats: ['EN 16931 (planned)'], channel: 'Peppol (planned)' },
    b2c: none(),
    // The shared receiveOnly() text is not used for IE: CV-IE rows 8 to 10 cleared Ireland-specific wording.
    b2g: { status: 'voluntary', headline: 'Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them.', details: ['Since 2019 contracting authorities and contracting entities must receive and process e-invoices that comply with EN 16931 for contracts covered by the EU public-procurement award rules (S.I. No. 258 of 2019, made 12 June 2019, transposing Directive 2014/55/EU; sub-central authorities from 18 April 2020). Suppliers are not obliged to send e-invoices, but are encouraged to.'], formats: ['EN 16931 (Peppol BIS Billing 3.0; sector CIUS from the NSSO and Local Government)'], channel: 'Peppol eDelivery network (through a Peppol access point)' },
    timeline: [{ date: 'Nov 2028 (planned)', text: 'Phase 1: large corporates issue; all businesses receive.' }, { date: 'Nov 2029 (planned)', text: 'Phase 2.' }],
    // CV-IE rows 11 to 15: revenue.ie and ogp.gov.ie refuse the proxy, so those sources were seen only as search extracts.
    sources: [
      { title: 'VAT Modernisation: Implementation of eInvoicing in Ireland (Revenue, 2026)', url: 'https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf' },
      { title: 'Peppol (Revenue): Revenue intends to become the Peppol Authority from 1 January 2027', url: 'https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/peppol/index.aspx' },
      { title: 'eInvoicing and public bodies (Office of Government Procurement, Peppol Authority until the handover)', url: 'https://ogp.gov.ie/einvoicing/einvoicing-and-public-bodies/' },
      { title: 'eInvoicing in Ireland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108889/eInvoicing+in+Ireland', type: 'O' },
      { title: 'Revenue confirms large corporates for Phase One of VAT Modernisation (Revenue press release, 10 February 2026)', url: 'https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx' },
    ],
  }),

  LV: std({
    vatIdExample: 'LV12345678901', suffix: 'SIA', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed for a domestic transaction whose value excluding VAT is less than €150.',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['Parliament postponed the start from 2026 to 2028 in June 2025.', 'E-invoice data will also be reported to the State Revenue Service.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'The official e-address, an e-invoice service provider (operator), or another channel the parties agree, such as system integration or e-mail' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'Invoices to budget institutions have had to be structured e-invoices since 1 January 2025 (for contracts concluded by 31 December 2024, from 1 January 2026 at the latest). Their data has gone to the State Revenue Service since 1 January 2026.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'The official e-address (required by direct-administration bodies), the e-mail address the buyer publishes, or a channel set in the contract; foreign suppliers send to direct-administration bodies through Peppol' },
    national: [peppolRef(['b2g'])],
    timeline: [{ date: '1 Jan 2025', text: 'Invoices to budget institutions must be structured e-invoices (contracts concluded by 31 December 2024: from 1 January 2026 at the latest); their data goes to the State Revenue Service from 1 January 2026.' }, { date: '1 Jan 2028', text: 'B2B e-invoicing mandatory.' }],
    sources: [
      // CV-LV rows 21 and 22: vid.gov.lv refuses the proxy, so these two VID pages were seen only as search results (title at the exact URL); no type.
      { title: 'E-rēķini (Valsts ieņēmumu dienests)', url: 'https://www.vid.gov.lv/lv/e-rekini' },
      { title: 'E-rēķinu noformēšanas vadlīnijas (VID, 30.09.2026)', url: 'https://www.vid.gov.lv/lv/media/35808/download' },
      { title: 'eInvoicing in Latvia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108891/eInvoicing+in+Latvia', type: 'O' },
      { title: 'Grozījumi Grāmatvedības likumā, 5 June 2025 (B2B start moved to 1 January 2028), Latvijas Vēstnesis 111, 11.06.2025', url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: 'O' },
      { title: 'Cabinet Regulation No. 749 of 9 December 2025: structured e-invoice circulation and data submission to VID (likumi.lv)', url: 'https://likumi.lv/ta/id/365040', type: 'O' },
    ],
  }),

  LT: std({
    vatIdExample: 'LT123456789', suffix: 'UAB', lastReviewed: '2026-12-09',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and no confirmed date for one.', details: ['Paper invoices and electronic invoices are both valid. An electronic invoice needs the buyer’s prior consent.', 'Registers of issued and received VAT invoices are sent to the tax authority (VMI) through i.SAF for each VAT period, by the 20th day of the following month.'], formats: [], channel: null },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2017. SABIS replaced the E. sąskaita system in 2024: both ran side by side from 1 July, and SABIS has been the only system since 1 September 2024.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'SABIS or Peppol' },
    national: [peppolRef(['b2g'])], // CV-LT row 13: rejected (no official source for the BT-10/BT-13 rule); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Jul 2017', text: 'B2G e-invoicing mandatory.' }, { date: 'Jul 2024', text: 'SABIS starts alongside E. sąskaita; sole B2G system from 1 Sep 2024.' }],
    sources: [
      { title: 'eInvoicing in Lithuania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania', type: 'O' },
      { title: 'Elektroninės sąskaitos faktūros paslauga (VMI)', url: 'https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga' },
      { title: 'SABIS (Nacionalinis bendrųjų funkcijų centras)', url: 'https://nbfc.lrv.lt/lt/sabis/' },
    ],
  }),

  LU: std({
    // Country verification LU (docs/country-verify/lu-verified.md, 9 December 2026): wording below as cleared.
    vatIdExample: 'LU12345678', suffix: 'S.à r.l.', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €100 including VAT, but not for supplies involving another EU member state.',
    b2b: { status: 'planned', headline: 'No B2B e-invoicing mandate today. A bill would phase one in from 2028.', details: ['Bill 8815 was filed on 30 July 2026. As drafted, all businesses must be able to receive e-invoices from 1 January 2028; large and medium-sized businesses issue from 1 July 2028 and the rest from 1 January 2029. It is not yet law.'], formats: ['Peppol BIS Billing 3.0 (expected)'], channel: 'Peppol (expected; the bill also allows other technical solutions under conditions)' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 18 March 2023.', details: ['Phased in by company size from May 2022.'], formats: ['Peppol BIS Billing 3.0'], channel: 'Peppol, or the MyGuichet.lu web forms (manual entry or upload of a compliant file)' },
    national: [peppolRef(['b2g'])], // CV-LU row 12: rejected (no official LU source for the BT-10/BT-13 rule); no record. Remove if the COO prefers.
    timeline: [{ date: '18 Mar 2023', text: 'B2G e-invoicing mandatory for all suppliers.' }, { date: '30 Jul 2026', text: 'Bill 8815 on mandatory B2B e-invoicing filed.' }],
    changes: [{ date: '2026-07-30', summary: 'Bill 8815 on mandatory B2B e-invoicing filed in parliament. Not yet law.', type: 'S', source: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html' }],
    // CV-LU rows 13, 14, 16 and 17: efacturation.public.lu, chd.lu and wdocs-pub.chd.lu refuse the proxy, so these pages
    // were seen only as search extracts (titles at the exact URLs) and carry no type.
    sources: [
      { title: 'Submission of a draft law on e-invoicing between businesses (bill 8815, eFacturation)', url: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html' },
      { title: 'Dossier parlementaire 8815 (Chambre des Députés)', url: 'https://www.chd.lu/fr/dossier/8815' },
      { title: 'eInvoicing in Luxembourg (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg', type: 'O' },
      { title: 'Trois nouveaux projets de loi : TVA, facturation électronique obligatoire et fiscalité des opérateurs de plateformes (Chambre des Députés)', url: 'https://www.chd.lu/en/node/3878' },
      { title: 'Projet de loi 8815, dépôt du 30 juillet 2026 (Chambre des Députés)', url: 'https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf' },
    ],
  }),

  MT: std({
    // Country verification MT (docs/country-verify/mt-verified.md, 8 December 2026): wording below as cleared.
    vatIdExample: 'MT12345678', suffix: 'Ltd', lastReviewed: '2026-12-08',
    simplified: 'A simplified invoice is allowed up to €100.',
    b2b: { status: 'voluntary', headline: 'No domestic B2B e-invoicing mandate.', details: ['Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance.', 'Malta has enacted its ViDA measures (Budget Measures Implementation Act 2026). Their commencement on 1 January 2027 covers the ViDA changes that apply EU-wide from that date, not e-invoicing.'], formats: [], channel: null },
    b2c: none(),
    // The shared receiveOnly() text is not used for MT: CV-MT rows 6 to 8 cleared Malta-specific wording.
    b2g: { ...receiveOnly(), details: ['Under the Electronic Invoicing in Public Procurement Regulations, 2018 (L.N. 404 of 2018, transposing Directive 2014/55/EU), contracting authorities must receive and process EN 16931 e-invoices under contracts above the EU thresholds. Suppliers may still send a paper invoice.'], formats: ['EN 16931 (Peppol BIS Billing 3.0, UBL)'], channel: 'Peppol network (no central B2G platform)' },
    timeline: [{ date: '10 Mar 2026', text: 'ViDA measures enacted, commencing 1 January 2027.' }],
    sources: [
      // Not opened: finance.gov.mt shows a bot check (CV-MT row 10), so it is no longer type O (search extract only).
      { title: 'e-Invoicing (Ministry for Finance)', url: 'https://finance.gov.mt/resources/einvoicing/' },
      { title: 'eInvoicing in Malta (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108894/eInvoicing+in+Malta', type: 'O' },
      { title: 'Value Added Tax Act, Chapter 406', url: 'https://legislation.mt/eli/cap/406/eng/pdf', type: 'O' },
      { title: 'Electronic Invoicing in Public Procurement Regulations, 2018 (L.N. 404 of 2018)', url: 'https://legislation.mt/eli/ln/2018/404/eng/pdf', type: 'O' },
    ],
  }),

  PL: std({
    // Country verification PL (docs/country-verify/pl-verified.md, 30 November 2026): wording below as cleared.
    vatIdExample: 'PL1234567890', currency: 'PLN', suffix: 'Sp. z o.o.', lastReviewed: '2026-11-30',
    simplified: 'A simplified invoice is allowed up to PLN 450 (or €100) including VAT.',
    b2b: { status: 'mandatory', headline: 'Invoicing through the national system KSeF is mandatory: large taxpayers since 1 February 2026, most others since 1 April 2026, and the smallest from 1 January 2027.', details: ['An invoice sent online counts as issued on the day it is sent to KSeF and as received when KSeF assigns its number. Invoices issued in the offline modes count as issued on the date in field P_1 and must be sent to KSeF within the set time.', 'Covers invoices issued under Polish VAT rules, including invoices to foreign customers. Businesses with no seat or fixed establishment in Poland, or whose Polish fixed establishment is not involved in the supply, are excluded but may use KSeF voluntarily.', 'An invoice shared outside KSeF must carry the KSeF QR code.', 'Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026.', 'The law passed by the Sejm on 6 November 2026 (Senate print 922) would apply the art. 106ni penalties from 1 January 2028; it enters into force on 31 December 2026 once enacted. The Senate and the President must still act. The obligation to use KSeF is unchanged.', 'From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Taxpayers whose 2024 sales exceeded PLN 200 million including VAT issue in KSeF from 1 February 2026, and other taxpayers from 1 April 2026. Until 31 December 2026 a taxpayer may still issue paper or electronic invoices outside KSeF as long as the invoices issued that way in a month total PLN 10,000 or less including VAT; from the invoice that crosses this amount, KSeF must be used. This exception ends on 1 January 2027.', 'Invoices from cash registers are allowed until the end of 2026 and not from 2027.'], formats: ['FA(3) structured invoice'], channel: 'KSeF (National e-Invoicing System)' },
    b2c: { status: 'voluntary', headline: 'Sales to consumers are outside the KSeF mandate.', details: ['Retail sales are recorded on a fiscal cash register; an invoice is issued on request.'], formats: ['FA(3) (optional)'], channel: 'KSeF (optional)' },
    b2g: { status: 'mandatory', headline: 'Invoices to public bodies follow the KSeF mandate.', details: [], formats: ['FA(3) structured invoice', 'EN 16931 e-invoice sent through PEF or Peppol (forwarded to KSeF)'], channel: 'KSeF; invoices sent through the public procurement platform PEF are forwarded to KSeF' },
    nativeFormat: 'Poland does not use this syntax. The legal invoice is an FA(3) XML file in KSeF, which carries the same information under different element names.',
    national: [
      { label: 'KSeF number and QR code', value: '1234567890-20261116-0A1B2C3D4E5F-01', bt: 'KSeF', basis: 'KSeF', note: 'Assigned by the system on acceptance; the QR code is needed on any copy shared outside KSeF.', only: ['b2b', 'b2g'] },
      { label: 'Split payment annotation, where it applies', value: 'mechanizm podzielonej płatności', bt: 'FA(3) P_18A', basis: 'Polish VAT Act, art. 106e ust. 1 pkt 18a', note: 'Only on invoices above PLN 15,000 in total (gross) to a taxable buyer that cover Annex 15 goods or services. Annex 15 is replaced from 1 January 2027 (Dz.U. 2026 poz. 1270).', only: ['b2b', 'b2g'] },
    ],
    timeline: [{ date: '1 Feb 2026', text: 'KSeF mandatory for large taxpayers.' }, { date: '1 Apr 2026', text: 'KSeF mandatory for most other taxpayers.' }, { date: '1 Jan 2027', text: 'KSeF mandatory for all remaining taxpayers.' }],
    changes: [{ date: '2026-11-06', summary: 'The Sejm passed the law deferring KSeF penalties until 31 December 2027. It goes to the Senate. Not yet law.', type: 'S', source: 'https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf' }, { date: '2026-09-16', summary: 'The Ministry of Finance announced a deferral of penalties for KSeF errors until 31 December 2027. Not yet law.', type: 'O', source: 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r' }],
    // changes[0]: type S (the Senate PDF was never opened); the substance is on the Ministry page of 16 November 2026 (O), recorded in verified.js.
    sources: [
      { title: 'Podstawy prawne oraz kluczowe terminy (KSeF, Ministerstwo Finansów)', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/', type: 'O' },
      { title: 'eInvoicing in Poland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108896/eInvoicing+in+Poland', type: 'O' },
      { title: 'Przedłużenie odroczenia kar za błędy w stosowaniu KSeF do końca 2027 r. (Ministerstwo Finansów, 16 September 2026)', url: 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', type: 'O' },
      { title: 'Ostatni etap wdrożenia KSeF: zmiany od 1 stycznia 2027 r. (Ministerstwo Finansów, 16 November 2026)', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', type: 'O' },
    ],
  }),

  PT: std({
    vatIdExample: 'PT123456789', suffix: 'Lda', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €100, or up to €1,000 for retailers selling to consumers.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate; paper or PDF invoices are allowed.', details: ['Every invoice and other tax-relevant document must carry an ATCUD code, whatever the means of issue. Businesses that meet any one of the conditions of Article 4(1) of Decree-Law 28/2019 (turnover above €50,000 in the previous year, use of billing software, or organised accounting) must use billing software certified by the tax authority. Documents from certified software must also carry a QR code.', 'Invoice data must reach the tax authority (e-Fatura) by the 5th day of the following month. It can be sent in real time by web service, or as a SAF-T (PT) file.', 'Until 31 December 2026 PDF invoices are accepted and count as electronic invoices for all tax purposes (2026 State Budget, Law 73-A/2025, Article 95(3)). Otherwise an electronic invoice needs the customer’s acceptance, and the authenticity of its origin, the integrity of its content and its legibility must be guaranteed (VAT Code, Article 36(10)). As delivered, the 2027 budget bill (Proposta de Lei 110/XVII) would accept PDF invoices until 31 December 2027. Parliament approved the budget in the final global vote on 24 November 2026; the final wording of that clause and its publication have not been checked, so this date is not confirmed.'], formats: ['Any format agreed with the customer (paper, PDF or structured)'], channel: null },
    b2c: none(['Invoices and receipts to consumers also need the ATCUD; the QR code is needed when they are issued by certified software.']),
    b2g: { status: 'phased', headline: 'E-invoicing to public bodies is mandatory for large companies; the start for smaller companies has been postponed several times.', details: ['Large companies have been in scope since 1 January 2021. Under current law, micro, small and medium-sized enterprises, and public bodies acting as contractors, come into scope on 1 January 2027 (Decree-Law 111-B/2017, Article 9(4)). The 2027 State Budget, approved on 24 November 2026, extends the regime of that Article 9(4) (Article 138(2) as approved in committee); the new date and the published law have not been checked, so the 2027 start may move.'], formats: ['CIUS-PT (EN 16931)'], channel: 'FE-AP (eSPap) by web service or AS2, the FE-AP Microportal (fewer than 250 invoices a year), or the portal the public body uses; FE-AP is not mandatory for every public body' },
    national: [{ label: 'ATCUD code and QR code', value: 'ATCUD: JFX2M8K9-1042', bt: '—', basis: 'Decree-Law 28/2019, art. 7(3); Portaria 195/2020', note: 'The ATCUD is mandatory on every invoice and tax-relevant document, paper or electronic, since 1 January 2023. The QR code is mandatory on documents from certified billing software since 1 January 2021.' }, { label: 'Software certification statement', value: 'AxAx-Processado por programa certificado n.º 1234/AT', bt: '—', basis: 'Ordinance 363/2010, art. 6; Despacho 8632/2014', note: 'Four characters of the document signature, a hyphen, then the certificate number of the billing software.' }],
    changes: [{ date: '2026-11-24', summary: 'Parliament approved the 2027 budget bill (Proposta de Lei 110/XVII) in the final global vote. The final text and its publication in the Diário da República have not been checked, so the PDF-invoice date of 31 December 2027 is not confirmed.', type: 'O', source: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352' }, { date: '2026-10-08', summary: '2027 budget bill delivered to Parliament: PDF invoices would still be accepted until 31 December 2027 (‘Até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF’).', type: 'O', source: 'https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6' }],
    timeline: [{ date: '1 Jan 2021', text: 'B2G e-invoicing mandatory for large companies.' }, { date: '1 Jan 2023', text: 'ATCUD mandatory on all invoices and other tax-relevant documents, whatever the means of issue (Decree-Law 28/2019; Portaria 195/2020). The QR code has been required on documents from certified billing software since 1 January 2021.' }, { date: '31 Dec 2026', text: 'End of the rule that accepts PDF invoices as electronic invoices (2026 State Budget, Law 73-A/2025, Article 95(3)). The 2027 budget, approved by Parliament on 24 November 2026, would extend it to 31 December 2027; the published law has not been checked.' }],
    sources: [
      { title: 'eSPap: SPFin Fatura Eletrónica', url: 'https://www.espap.gov.pt/spfin/Paginas/spfin.aspx' },
      { title: 'eInvoicing in Portugal (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108897/eInvoicing+in+Portugal', type: 'O' },
      { title: 'Assembleia da República: Proposta de Lei 110/XVII/2.ª (2027 State Budget), approved in the final global vote on 24 November 2026', url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352', type: 'O' },
      { title: 'e-Fatura: reporting invoice data (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00978.aspx' },
      { title: 'Séries/ATCUD: scope (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00883.aspx' },
    ],
  }),

  RO: std({
    vatIdExample: 'RO12345678', currency: 'RON', suffix: 'S.R.L.', lastReviewed: '2026-12-09',
    b2b: { status: 'mandatory', headline: 'E-invoicing through the national RO e-Factura system is mandatory for domestic B2B, and only an invoice that has passed through it is valid.', details: ['Mandatory since 1 January 2024; since 1 July 2024 the e-Factura invoice is the only legal invoice between established businesses.', 'The invoice must be uploaded within 5 working days of issue.'], formats: ['RO_CIUS (UBL 2.1, EN 16931)'], channel: 'RO e-Factura (ANAF), through SPV or the API, directly or through a service provider' },
    b2c: { status: 'mandatory', headline: 'Invoices issued to consumers must also be sent to RO e-Factura, since 1 January 2025.', details: ['Law 88/2026 (Monitorul Oficial 459 of 29 May 2026), in force since 1 June 2026, took three groups of suppliers out of the RO e-Factura obligation, for B2B and B2C invoices: persons identified for tax purposes only by personal number (CNP), individual farmers under the special scheme for farmers, and cultural institutes of other states working in Romania under intergovernmental agreements. CNP-identified suppliers may opt in by registering in the optional RO e-Factura register.', 'Fiscal receipts from cash registers (OUG 28/1999) that meet the conditions of a simplified invoice are not sent to RO e-Factura.'], formats: ['RO_CIUS (UBL 2.1)'], channel: 'RO e-Factura' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2022.', details: [], formats: ['RO_CIUS (UBL 2.1)'], channel: 'RO e-Factura' },
    timeline: [{ date: '1 Jul 2022', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2024', text: 'B2B invoices must be sent to RO e-Factura.' }, { date: '1 Jul 2024', text: 'Only e-Factura invoices are valid for domestic B2B.' }, { date: '1 Jan 2025', text: 'B2C invoices in scope.' }, { date: '1 Jan 2026', text: 'Upload deadline changed to 5 working days.' }],
    // CV-RO rows 34 to 39: anaf.ro, mfinante.gov.ro and legislatie.just.ro refuse the proxy, so their pages were seen only as search extracts.
    sources: [
      { title: 'eInvoicing in Romania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108898/eInvoicing+in+Romania', type: 'O' },
      { title: 'Sistemul național privind factura electronică RO e-Factura (Ministerul Finanțelor)', url: 'https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf' },
      { title: 'OUG nr. 120/2021 (RO e-Factura), original text (ANAF)', url: 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_120_2021.pdf' },
      { title: 'Codul fiscal (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282' },
      { title: 'Legea nr. 88/2026 (RO e-Factura: CNP-identified suppliers, farmers, foreign cultural institutes), Monitorul Oficial 459 of 29 May 2026 (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/311108' },
      { title: 'OUG nr. 89/2025 (5 working days from 1 January 2026), Portal Legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817' },
      { title: 'ANAF (AJFP Galați): Termen transmitere factură electronică (2 February 2026)', url: 'https://static.anaf.ro/static/3/Galati/20260202132103_termen%20transmitere%20factura%20electronica.pdf' },
    ],
  }),

  SK: std({
    vatIdExample: 'SK1234567890', suffix: 's.r.o.', lastReviewed: '2026-12-09',
    b2b: { status: 'planned', headline: 'Domestic B2B e-invoicing and real-time reporting become mandatory on 1 January 2027.', details: ['Act 385/2025, which amends the VAT Act, obliges VAT payers to issue e-invoices for domestic supplies between taxable persons established in Slovakia from 1 January 2027. Every taxable person and every non-taxable legal person must be able to receive e-invoices through the Peppol network, VAT-registered or not.', 'Peppol is the default channel: invoices travel through certified delivery service providers (Peppol access points), which pass invoice data to the Financial Directorate. With the customer’s consent another channel may be used; such invoices are not reported to the tax authority until 1 July 2030.', /* CV-SK row 6: rejected; uncleared wording, no record */ 'An amendment to the VAT Act adds a period in the first half of 2027 without fines for missing the 15-day issue deadline and for some reporting errors (Financial Administration news; the exact end date and the published act have not been checked). The 1 January 2027 start is unchanged.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Certified delivery service providers (Peppol)' },
    b2c: none(['Retail sales are recorded in the eKasa cash register system (Act 384/2025 on sales records, in force since 1 January 2026). An eKasa receipt counts as a simplified invoice up to €400 including VAT.']),
    b2g: { status: 'planned', headline: 'Public bodies have had to accept EN 16931 e-invoices since 1 August 2019 (Act 215/2019). Suppliers come under the general mandate from 1 January 2027, when a Peppol-based solution replaces the planned IS EFA platform.', details: [], formats: ['EN 16931'], channel: 'Certified delivery service providers (Peppol)' },
    national: [peppolRef(['b2b', 'b2g'])], // CV-SK row 15: rejected (no official source), so no record
    timeline: [{ date: '1 Jan 2027', text: 'Domestic B2B e-invoicing and reporting mandatory.' }, { date: '1 Jul 2030', text: 'Intra-EU cross-border e-invoicing and e-reporting mandatory; e-reporting extends to domestic e-invoices sent by any channel. Control statements end after 30 June 2030.' }],
    // CV-SK rows 37 to 41: financnasprava.sk refuses the proxy, so its pages were seen only as search extracts.
    sources: [
      { title: 'eFaktúra (Finančná správa)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura' },
      { title: 'Najčastejšie otázky a odpovede k eFaktúre (FAQ, 20.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf' },
      { title: 'eInvoicing in Slovakia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia', type: 'O' },
      { title: 'Slov-Lex: Act 385/2025 Z. z. amending the VAT Act (222/2004 Z. z.)', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', type: 'O' },
      { title: 'Zoznam certifikovaných poskytovateľov doručovacej služby (Finančná správa, 25.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf' },
    ],
  }),

  SI: std({
    vatIdExample: 'SI12345678', suffix: 'd.o.o.', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to €100 excluding VAT.',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['The e-invoicing act (ZIERDED) was adopted on 23 October 2025 and published on 6 November 2025 (Uradni list RS 85/2025). It applies from 1 January 2028; chapter 4 applies earlier, from 1 April 2027.'], formats: ['e-SLOG', 'EN 16931 syntaxes on the Commission list', 'Other structured formats agreed between the parties'], channel: 'Registered e-invoice providers (list kept by UJP), the Peppol network or direct exchange between the parties’ systems; not by e-mail. Smaller businesses can use the Financial Administration’s free miniBLAGAJNA application.' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 January 2015.', details: [], formats: ['e-SLOG 2.0', 'EN 16931'], channel: 'The public payments administration’s platform (UJP eRačun)' },
    timeline: [{ date: '1 Jan 2015', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jan 2028', text: 'B2B e-invoicing mandatory.' }],
    // CV-SI rows 31 to 34: www.gov.si and www.uradni-list.si refuse the proxy, so these four pages were seen only in search
    // results (titles at the exact URLs; UL3032 also by exact-phrase hits). They carry no `type`.
    sources: [
      { title: 'eInvoicing in Slovenia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia', type: 'O' },
      { title: 'E-invoicing of budget users (gov.si, UJP)', url: 'https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/' },
      { title: 'Koristni napotki pri izmenjavi e-računov (UJP)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf' },
      { title: 'Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED), Uradni list RS 85/2025', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032' },
      { title: 'Seznam ponudnikov storitve izmenjave e-računov in e-dokumentov (UJP, 14. 10. 2026)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf' },
    ],
  }),

  SE: std({
    vatIdExample: 'SE123456789001', currency: 'SEK', suffix: 'AB', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to SEK 4,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. A government inquiry into e-invoicing and reporting was appointed in February 2026.', details: ['The inquiry (Dir. 2026:9) reports by 30 November 2027.', 'Paper and electronic invoices are both valid. An e-invoice may be issued only if the recipient approves.'], formats: ['Electronic format the recipient accepts (Peppol BIS Billing 3.0 is the national EN 16931 CIUS)'], channel: 'No channel is prescribed (Peppol is used in public procurement)' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 April 2019.', details: ['Applies to invoices from public procurement started on or after that date, whatever the contract value.'], formats: ['EN 16931 (Peppol BIS Billing 3.0 is the national CIUS; the parties may agree another standard)'], channel: 'Peppol' },
    national: [peppolRef(['b2g'])], // CV-SE row 14: rejected (no official source for BT-10 / BT-13); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Apr 2019', text: 'B2G e-invoicing mandatory.' }, { date: '5 Feb 2026', text: 'Government inquiry into e-invoicing appointed.' }],
    sources: [
      { title: 'eInvoicing in Sweden (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108902/eInvoicing+in+Sweden', type: 'O' },
      { title: 'Information to providers (Skatteverket)', url: 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html' },
      { title: 'Regeringen: Moderniserad och brottsförebyggande hantering av mervärdesskatt (Dir. 2026:9)', url: 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269' },
      { title: 'Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling (Riksdagen)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/', type: 'O' },
    ],
  }),
};
