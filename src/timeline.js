// ViDA timeline: plain data for the landing page flow chart.
// Only entries that passed independent verification on 18 November 2026 are included (checked: CHECKED).
// `unverified` names the part of a step that has no saved check; it is shown as "Not yet checked" (COO audit 1, R7).
// Not included on purpose: the buyer's-consent change before 2030, the 2027 Commission platform report, central VIES dates,
// the Art 222 version that applies from 1 July 2028, and the BG, DK, EE and SI national points. Call-off stock dates and
// the 2030 Art 222 rule were cleared on 28 November 2026 (docs/growth-verification-2.md).
const CHECKED = '2026-11-18';
// Entries added or changed after docs/growth-verification-2.md.
const R6 = '2026-11-28';
// Sources attached after docs/growth-verification-3.md section 5.
const GV3 = '2026-11-29';

const LANES = [
  { id: 'all', name: 'Whole package' },
  { id: 'p1', name: 'Pillar 1: Digital reporting and e-invoicing' },
  { id: 'p2', name: 'Pillar 2: Platform economy' },
  { id: 'p3', name: 'Pillar 3: Single VAT registration' },
  { id: 'ms', name: 'Member states' },
];

// status: in-force | upcoming | optional | proposed | delayed
const STATUSES = {
  'in-force': 'In force',
  upcoming: 'Upcoming',
  optional: 'Optional for member states',
  proposed: 'Proposed, not law',
  delayed: 'Delayed',
};

const EUR = 'https://eur-lex.europa.eu/eli/';
const DIR = { url: EUR + 'dir/2025/516/oj/eng', type: 'O', conf: 'high', label: 'EUR-Lex: Directive (EU) 2025/516' };
const VIDA_PAGE = { url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en', type: 'O', conf: 'high', label: 'European Commission: VAT in the Digital Age' };

const NODES = [
  // ---- Whole package ----
  { id: 'adoption', date: '2025-03-11', lane: 'all', kind: 'eu', status: 'in-force',
    title: 'Council adopts the ViDA package',
    text: 'The Council adopted Directive (EU) 2025/516, Regulation (EU) 2025/517 and Implementing Regulation (EU) 2025/518.',
    who: ['All businesses and member states'],
    legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }, { cite: 'Regulation (EU) 2025/517', lib: 'eu-vida-reg' }, { cite: 'Implementing Regulation (EU) 2025/518', lib: 'eu-vida-impl' }],
    actions: [], tools: [], edges: [{ to: 'oj-publication', kind: 'chronological' }], source: DIR, checked: CHECKED },
  { id: 'oj-publication', date: '2025-03-25', lane: 'all', kind: 'eu', status: 'in-force',
    title: 'The three acts are published',
    text: 'The Directive, the Regulation and the Implementing Regulation appeared in the Official Journal.',
    who: ['All businesses and member states'], legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }],
    actions: [], tools: [], edges: [{ to: 'entry-into-force', kind: 'legal' }], source: DIR, checked: CHECKED },
  { id: 'entry-into-force', date: '2025-04-14', lane: 'all', kind: 'eu', status: 'in-force',
    title: 'Directive 2025/516 enters into force',
    text: 'Member states can start introducing the measures. Transposition deadlines follow on 31 December 2026 (application from 1 January 2027), 30 June 2028 (from 1 July 2028), 30 June 2029 (from 1 July 2029) and 30 June 2030 (from 1 July 2030). Member states may apply the domestic e-invoicing measures (Article 1, points 2 and 3) from 14 April 2025 and must inform the Commission.',
    who: ['Member states'], legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }],
    actions: [], tools: [],
    edges: [{ to: 'ms-option-domestic', kind: 'legal' }, { to: 'clarifications-2027', kind: 'legal' }, { to: 'svr-2028', kind: 'legal' }, { to: 'dr-start', kind: 'legal' }],
    source: DIR, checked: R6 },
  { id: 'customs-flat-duty', date: '2026-07-01', lane: 'all', kind: 'eu', status: 'in-force',
    title: 'EUR 3 customs duty on low-value parcels',
    text: '€3 customs duty per item in consignments of up to €150, until 1 July 2028. An ‘item’ is all goods in the consignment with the same tariff classification (and description and origin), not each unit: five identical T-shirts are one item. The Commission must assess readiness by 1 December 2027. This is customs duty, not VAT.',
    // 'Item' per Art. 5(78) UCC, from the Commission customs guidance (growth-verification-4 batch 2, focus answer 2, O).
    who: ['Importers and online shoppers'], legal: [{ cite: 'Regulation (EU) 2026/382', lib: 'eu-customs-reg' }, { cite: 'Art. 5(78) Union Customs Code (definition of item); Commission Customs Guidance on EUR 3 customs duty, section 5.2' }],
    actions: [], tools: ['oss'], edges: [{ to: 'ioss-150-proposal', kind: 'chronological' }],
    source: { url: EUR + 'reg/2026/382/oj', type: 'O', conf: 'high', label: 'EUR-Lex: Regulation (EU) 2026/382' }, checked: CHECKED },
  { id: 'handling-fee-2026', date: '2026-11-01', lane: 'all', kind: 'eu', status: 'in-force',
    title: '€2 customs handling fee on e-commerce imports',
    text: 'A Union handling fee of €2 per item applies from 1 November 2026 to goods sold in distance sales and released for free circulation in the EU. This is a customs charge, not VAT.',
    who: ['Importers and online sellers'], legal: [{ cite: 'Commission Delegated Regulation (EU) 2026/2152, Arts 1 and 2 (supplementing Art 20(2) of Regulation (EU) 2026/2108)' }],
    actions: [], tools: ['oss'], edges: [],
    source: { url: EUR + 'reg_del/2026/2152/oj/eng', type: 'O', conf: 'high', label: 'EUR-Lex: Delegated Regulation (EU) 2026/2152' }, checked: R6 },
  { id: 'rc-qrm-expiry', date: '2026-12-31', lane: 'all', kind: 'eu', status: 'upcoming',
    title: 'Optional reverse charge and QRM due to expire',
    text: 'The optional domestic reverse charge (Article 199a) and the Quick Reaction Mechanism (Article 199b) apply until 31 December 2026. The Commission has announced an extension; it has not been adopted.',
    who: ['Member states', 'Businesses using a domestic reverse charge'], legal: [{ cite: 'Directive 2006/112/EC, Arts 199a and 199b, as amended by Directive (EU) 2022/890', lib: 'eu-vat-dir' }],
    actions: [], tools: [], edges: [],
    source: { url: EUR + 'dir/2022/890/oj', type: 'O', conf: 'high', label: 'EUR-Lex: Directive (EU) 2022/890' }, checked: R6 },

  // ---- Pillar 1: digital reporting and e-invoicing ----
  { id: 'ms-option-domestic', date: '2025-04-14', lane: 'p1', kind: 'option', status: 'optional',
    title: 'Member states may introduce domestic e-invoicing',
    text: 'Member states may require businesses established in their territory to issue e-invoices for domestic supplies (other than intra-EU supplies under Article 262), without an EU derogation. A member state that does so may also provide that the buyer’s acceptance is not needed for those e-invoices. Both are options, not automatic.',
    who: ['Member states', 'Businesses in those member states'], legal: [{ cite: 'Directive 2006/112/EC, Art 218 (new paragraph) and Art 232 (new paragraph), inserted by Directive (EU) 2025/516, Art 1 points 2 and 3; applicable from 14 April 2025 (Art 6(1))', lib: 'eu-vida-dir' }],
    actions: ['Check whether your member state has introduced a domestic mandate.', 'Open the country guide for the member state of your business.'],
    tools: ['einvoicing', 'compare'], edges: [{ to: 'lane:ms', kind: 'legal' }], source: DIR, checked: R6 },
  { id: 'dr-start', date: '2030-07-01', lane: 'p1', kind: 'eu', status: 'upcoming',
    title: 'EU e-invoicing and digital reporting start for intra-EU B2B',
    text: 'From 1 July 2030 e-invoicing and transaction-by-transaction digital reporting apply to intra-EU B2B supplies. The supplier transmits the data when the invoice is issued (or should have been issued); the customer, where the member state requires it, within 5 days of receiving the invoice. Recapitulative statements (EC Sales Lists) end.',
    who: ['Businesses making intra-EU B2B supplies', 'Tax authorities'], legal: [{ cite: 'Directive (EU) 2025/516, Article 5', lib: 'eu-vida-dir' }],
    actions: ['Review your invoicing and reporting process for intra-EU B2B supplies.'],
    tools: ['einvoicing', 'compare'], edges: [{ to: 'invoice-rules-2030', kind: 'legal' }, { to: 'einvoice-definition-2030', kind: 'legal' }, { to: 'alignment-2035', kind: 'legal' }], source: DIR, checked: R6 },
  { id: 'einvoice-definition-2030', date: '2030-07-01', lane: 'p1', kind: 'eu', status: 'upcoming',
    title: 'E-invoice redefined as structured data',
    text: 'From 1 July 2030 an “electronic invoice” is one whose data, at least the data to be reported, is issued, transmitted and received in a structured electronic format that allows automated processing. A PDF alone no longer qualifies. Issuing an e-invoice that complies with EN 16931 to a business no longer needs the buyer’s acceptance.',
    who: ['Issuers and recipients of e-invoices'], legal: [{ cite: 'Directive 2006/112/EC, Art 217 and Art 232, as amended by Directive (EU) 2025/516, Art 5', lib: 'eu-vat-dir' }],
    actions: [], tools: ['einvoicing'], edges: [], source: DIR, checked: R6 },
  { id: 'invoice-rules-2030', date: '2030-07-01', lane: 'p1', kind: 'eu', status: 'upcoming',
    title: 'Invoice issue rules in Arts 222 and 223 change',
    text: 'From 1 July 2030, invoices for intra-EU supplies of goods (Article 138) and for supplies where the customer pays the VAT (Articles 194 to 197) must be issued no later than 10 days after the chargeable event; for payments on account, 10 days after the payment is received. Summary invoices for these supplies are due no later than 10 days after the end of the calendar month. A different version of Article 222 applies from 1 July 2028; which text that is has not yet been checked.',
    who: ['Issuers of intra-EU B2B invoices'], legal: [{ cite: 'Directive 2006/112/EC, Arts 222 and 223, as replaced by Directive (EU) 2025/516', lib: 'eu-vat-dir' }],
    actions: [], tools: ['einvoicing'], edges: [], source: DIR, checked: R6 },
  { id: 'alignment-2035', date: '2035-01-01', lane: 'p1', kind: 'eu', status: 'upcoming',
    title: 'Domestic real-time reporting aligned with the EU system',
    text: 'Member states with domestic e-invoicing or reporting systems must align them with the EU rules by 1 January 2035. The Commission must present an interim evaluation report to the Council by 31 March 2033 (Article 271c).',
    who: ['Member states with real-time reporting systems'], legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }],
    actions: [], tools: [], edges: [], source: DIR, checked: R6 },

  // ---- Pillar 2: platform economy ----
  { id: 'platform-rule-2028', date: '2028-07-01', lane: 'p2', kind: 'option', status: 'optional',
    title: 'Platform deemed-supplier rule can start',
    text: 'From 1 July 2028 a platform that facilitates short-term accommodation rental or passenger transport by road is treated as the supplier for VAT, unless the provider gives the platform its VAT identification number and declares that it will account for the VAT itself. Member states may delay the rule until 1 January 2030 and may exclude providers under the small-enterprise scheme. Short-term accommodation (uninterrupted, to the same person, up to 30 nights) is treated like the hotel sector, subject to national criteria notified to the VAT Committee before 1 July 2028.',
    who: ['Platforms', 'Hosts and drivers using them'],
    legal: [{ cite: 'Directive 2006/112/EC, Art 28a, as inserted by Directive (EU) 2025/516', lib: 'eu-vat-dir' }, { cite: 'Implementing Regulation (EU) 2025/518', lib: 'eu-vida-impl' }],
    actions: ['Platforms: check whether you facilitate short-term accommodation or road passenger transport.', 'Hosts and drivers: check whether to give the platform your VAT ID.'],
    tools: ['platform-economy'], edges: [{ to: 'platform-delay-ends', kind: 'legal' }], source: DIR, checked: R6 },
  { id: 'platform-delay-ends', date: '2030-01-01', lane: 'p2', kind: 'eu', status: 'upcoming',
    title: 'Latest date for the platform rule',
    text: 'The platform rule applies in every member state from 1 January 2030 at the latest.',
    who: ['Member states', 'Platforms'], legal: [{ cite: 'Directive (EU) 2025/516, Article 3', lib: 'eu-vida-dir' }],
    actions: [], tools: ['platform-economy'], edges: [], source: DIR, checked: CHECKED },
  { id: 'ioss-150-proposal', date: '2026-11-09', lane: 'p3', kind: 'proposed', status: 'proposed',
    title: 'Proposal: remove the €150 IOSS limit',
    text: 'On 9 November 2026 the Council agreed to remove the €150 limit, so the IOSS and the deemed-supplier rules would cover all distance sales of imported goods; excise goods stay excluded. It would apply from 1 July 2028, when the EU Customs Data Hub is operational, with a Commission review by 1 December 2030. The European Parliament will be consulted again before formal adoption. Not yet law.',
    who: ['Non-EU sellers', 'Marketplaces'], legal: [],
    actions: [], tools: ['oss'], edges: [],
    source: { url: 'https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en', type: 'O', conf: 'high', label: 'European Commission news, 9 November 2026' }, checked: R6 },

  // ---- Pillar 3: single VAT registration ----
  { id: 'clarifications-2027', date: '2027-01-01', lane: 'p3', kind: 'eu', status: 'upcoming',
    title: 'OSS and IOSS clarifications apply',
    text: 'From 1 January 2027 minor clarifications to the OSS and IOSS rules apply. Supplies of gas, electricity, heating and cooling to consumers are treated as intra-EU distance sales for the Union OSS until 30 June 2028, and the OSS can be used for B2C supplies in the e-charging sector.',
    who: ['OSS and IOSS users'], legal: [{ cite: 'Directive (EU) 2025/516, Article 2', lib: 'eu-vida-dir' }],
    actions: ['Check your OSS and IOSS registration and return processes.'], tools: ['oss'], edges: [],
    source: { url: 'https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf', type: 'O', conf: 'high', label: 'European Commission: OSS Guide (July 2026)' }, checked: R6 },
  { id: 'svr-2028', date: '2028-07-01', lane: 'p3', kind: 'eu', status: 'upcoming',
    title: 'Single VAT registration starts',
    text: 'From 1 July 2028 the OSS schemes are extended and the reverse charge becomes mandatory for supplies by non-identified suppliers. A new OSS scheme for transfers of own goods between member states starts (Commission Implementing Regulation (EU) 2026/1869, adopted 27 July 2026).',
    who: ['Cross-border sellers'], legal: [{ cite: 'Directive (EU) 2025/516, Article 3', lib: 'eu-vida-dir' }],
    actions: ['Check whether the wider OSS applies to your supplies.'], tools: ['oss'], edges: [], source: VIDA_PAGE, checked: R6 },
  { id: 'calloff-new-end', date: '2028-06-30', lane: 'p3', kind: 'eu', status: 'upcoming',
    title: 'Last date to start call-off stock',
    text: 'Call-off stock arrangements can cover only goods dispatched on or before 30 June 2028.',
    who: ['Suppliers using call-off stock'], legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }],
    actions: [], tools: ['oss'], edges: [{ to: 'calloff-end', kind: 'chronological' }], source: { ...DIR, conf: 'medium' }, checked: R6 },
  { id: 'calloff-end', date: '2029-06-30', lane: 'p3', kind: 'eu', status: 'upcoming',
    title: 'Call-off stock rule ends',
    text: 'The call-off stock rule (Article 17a) ceases to apply on 30 June 2029.',
    who: ['Suppliers using call-off stock'], legal: [{ cite: 'Directive (EU) 2025/516', lib: 'eu-vida-dir' }],
    actions: [], tools: ['oss'], edges: [], source: { ...DIR, conf: 'medium' }, checked: R6 },
  { id: 'ioss-supplier-liable-2028', date: '2028-07-01', lane: 'p3', kind: 'eu', status: 'upcoming',
    title: 'Sellers and platforms liable for import VAT',
    text: 'For distance sales of imported goods that qualify for the special scheme, the supplier or the deemed-supplier platform, not the customer, becomes liable for import VAT. A non-EU supplier that does not use the IOSS must appoint a tax representative unless a mutual assistance agreement applies.',
    who: ['Non-EU sellers', 'Marketplaces'], legal: [{ cite: 'Council Directive (EU) 2025/1539 of 18 July 2025 (Art 201 of Directive 2006/112/EC as amended); application from 1 July 2028' }],
    actions: [], tools: ['oss'], edges: [],
    source: { url: EUR + 'dir/2025/1539/oj/eng', type: 'O', conf: 'high', label: 'EUR-Lex: Council Directive (EU) 2025/1539' }, checked: R6 },

  // ---- Member states (national go-lives; each links to its country guide) ----
  { id: 'be-2026', date: '2026-01-01', lane: 'ms', kind: 'ms', status: 'in-force', code: 'BE',
    title: 'Belgium: B2B e-invoicing mandatory', text: 'Structured B2B e-invoicing via Peppol applies to invoices issued from 1 January 2026.',
    who: ['Businesses established in Belgium'], legal: [{ cite: 'VAT Code, art. 53, §2bis', lib: 'be' }], actions: [], tools: ['einvoicing'], edges: [],
    source: { url: 'https://einvoice.belgium.be/en/article/when-e-invoicing-mandatory', type: 'O', conf: 'high', label: 'Belgian federal e-invoicing page' }, checked: '2026-11-30', verifiedBy: 'CV-BE row 10 (O)' },
  { id: 'hr-2026', date: '2026-01-01', lane: 'ms', kind: 'ms', status: 'in-force', code: 'HR',
    title: 'Croatia: e-invoicing and reporting for VAT-registered businesses', text: 'Issuing and receiving e-invoices became mandatory for VAT-registered businesses established in Croatia on 1 January 2026. Other Croatian businesses have had to receive them since then and must issue them from 1 January 2027.',
    who: ['Businesses established in Croatia'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    // CV-HR row 23 (O): text and source as the country verification gives them.
    source: { label: 'Porezna uprava: Vodič kroz Fiskalizaciju 2.0', url: 'https://porezna-uprava.gov.hr/hr/vodic-kroz-fiskalizaciju-2-0-8151/8151', type: 'O', conf: 'high' }, checked: '2026-11-30', verifiedBy: 'CV-HR row 23 (O)' },
  { id: 'pl-2026', date: '2026-02-01', lane: 'ms', kind: 'ms', status: 'in-force', code: 'PL',
    title: 'Poland: KSeF for large taxpayers', text: 'KSeF issuing started on 1 February 2026 for large taxpayers and on 1 April 2026 for others. The smallest taxpayers follow on 1 January 2027.',
    who: ['Taxpayers established in Poland'], legal: [], actions: [], tools: ['einvoicing'], edges: [], source: { label: 'KSeF: podstawy prawne oraz kluczowe terminy (Ministerstwo Finansów)', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/', type: 'O', conf: 'high' }, checked: '2026-11-30', verifiedBy: 'CV-PL row 33 (K-PP, K-ET, O)' },
  { id: 'gr-2026', date: '2026-03-02', lane: 'ms', kind: 'ms', status: 'in-force', code: 'GR',
    title: 'Greece: B2B e-invoicing for large businesses', text: 'Large businesses started on 2 March 2026. All other businesses started on 2 November 2026, with a transition period to 31 January 2027.',
    who: ['Businesses established in Greece'], legal: [], actions: [], tools: ['einvoicing'], edges: [], source: { label: 'AADE press release, 30 September 2026', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', type: 'S', conf: 'medium' }, checked: '2026-12-09', verifiedBy: 'CV-GR row 7 (2 March 2026 O on the Commission page; 2 November 2026 and 31 January 2027 S-p)' },
  { id: 'fr-2026', date: '2026-09-01', lane: 'ms', kind: 'ms', status: 'in-force', code: 'FR',
    title: 'France: receiving for all, issuing for large and mid-sized businesses', text: 'From 1 September 2026 every business must be able to receive e-invoices and large and mid-sized businesses must issue them. SMEs follow on 1 September 2027.',
    who: ['Businesses established in France'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    // CV-FR row 7: economie.gouv.fr shows a bot challenge; the same facts are on the DGFiP page.
    source: { label: 'impots.gouv.fr: Je découvre la facturation électronique', url: 'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique', type: 'O', conf: 'high' }, checked: '2026-12-08' },
  { id: 'de-2027', date: '2027-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'DE',
    title: 'Germany: issuing for businesses above €800,000', text: 'Businesses whose 2026 turnover exceeded €800,000 must issue e-invoices from 1 January 2027.',
    who: ['Businesses established in Germany'], legal: [], actions: [], tools: ['einvoicing'], edges: [], // CV-DE rows 12 and 13: the BMF FAQ shows a bot check; the facts rest on § 27(38) UStG.
    source: { label: '§ 27(38) UStG (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', type: 'O', conf: 'high' }, checked: '2026-12-08', verifiedBy: 'CV-DE row 12' },
  { id: 'si-2028', date: '2028-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'SI',
    title: 'Slovenia: e-invoicing act applies', text: 'ZIERDED: mandatory B2B e-invoicing from 1 January 2028; chapter 4 of the act applies from 1 April 2027 (art. 28(1)).',
    who: ['Taxable persons established in Slovenia'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    // CV-SI row 3 (and the out-of-scope re-read): pisrs.si answers 407 and was never opened; Uradni list RS 85/2025 is a search extract (S-q).
    source: { url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', type: 'S', conf: 'high', label: 'Uradni list RS 85/2025: ZIERDED' }, checked: '2026-12-09', verifiedBy: 'CV-SI row 3' },
  { id: 'sk-2027', date: '2027-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'SK',
    title: 'Slovakia: transitional period starts', text: 'A transitional period runs from 1 January 2027 to 30 June 2030 for domestic supplies, with control statements and e-reporting side by side. Every taxable person and every non-taxable legal person must be able to receive e-invoices through Peppol from 1 January 2027.',
    who: ['Taxable persons established in Slovakia'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    source: { url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia', type: 'O', conf: 'high', label: 'European Commission: eInvoicing in Slovakia' }, checked: '2026-12-09', verifiedBy: 'CV-SK row 5' },
  { id: 'de-2028', date: '2028-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'DE',
    title: 'Germany: issuing for all domestic B2B', text: 'All domestic B2B invoices must be e-invoices from 1 January 2028.',
    who: ['Businesses established in Germany'], legal: [], actions: [], tools: ['einvoicing'], edges: [], // CV-DE rows 12 and 13: the BMF FAQ shows a bot check; the facts rest on § 27(38) UStG.
    source: { label: '§ 27(38) UStG (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', type: 'O', conf: 'high' }, checked: '2026-12-08', verifiedBy: 'CV-DE row 13' },
  { id: 'lv-2028', date: '2028-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'LV',
    title: 'Latvia: structured e-invoices for all companies', text: 'The Saeima adopted the Accounting Law amendments on 5 June 2025. Invoices between all Latvian companies must be structured e-invoices from 1 January 2028, and their data then goes to the State Revenue Service. Invoices to budget institutions have had to be structured e-invoices since 1 January 2025, and their data has gone to the State Revenue Service since 1 January 2026.',
    who: ['Companies established in Latvia'], legal: [{ cite: 'Grāmatvedības likums art. 11(14), transitional provisions 8 to 10' }, { cite: 'Law of 5 June 2025 amending the Accounting Law (Latvijas Vēstnesis 111, 11.06.2025)' }], actions: [], tools: ['einvoicing'], edges: [],
    // CV-LV row 5: likumi.lv opened (type O); saeima.lv refuses the proxy.
    source: { url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: 'O', conf: 'high', label: 'likumi.lv: Grozījumi Grāmatvedības likumā (5 June 2025)' }, checked: '2026-12-09', verifiedBy: 'CV-LV row 5 (likumi.lv opened)' },
  { id: 'lu-2028', date: '2028-07-01', lane: 'ms', kind: 'ms', status: 'proposed', code: 'LU',
    title: 'Luxembourg: B2B e-invoicing bill', text: 'Bill 8815 was filed on 30 July 2026 and is in committee. As drafted, all businesses must be able to receive e-invoices from 1 January 2028, large and medium-sized businesses issue from 1 July 2028 and the rest from 1 January 2029. It is not law.',
    who: ['Businesses established in Luxembourg'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    source: { url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg', type: 'O', conf: 'high', label: 'European Commission: eInvoicing in Luxembourg' }, checked: '2026-12-09', verifiedBy: 'CV-LU row 5 (dates O on the Commission page; bill 8815 and committee status S-p, chd.lu)' },
  { id: 'es-2027', date: '2027-10-06', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'ES',
    title: 'Spain: B2B e-invoicing above €8 million', text: 'Under Real Decreto 238/2026, businesses with a volume of operations above €8 million must issue B2B e-invoices from 6 October 2027 (12 months after Order HAC/1028/2026 took effect); all others from 6 October 2028.',
    who: ['Businesses established in Spain'], legal: [{ cite: 'Real Decreto 238/2026, final provision 4.1 (BOE-A-2026-7295)' }, { cite: 'Orden HAC/1028/2026, in force 6 October 2026 (BOE-A-2026-20587)' }], actions: [], tools: ['einvoicing'], edges: [],
    // growth-verification-4 batch 1, row 40: both BOE texts opened (type O).
    source: { label: 'BOE: Real Decreto 238/2026', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', type: 'O', conf: 'high' }, checked: GV3 },
  { id: 'ie-2028', date: '2028-11-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'IE',
    title: 'Ireland: phase 1 of domestic B2B e-invoicing', text: 'About 2,400 large corporates issue e-invoices and report, and all businesses must be able to receive them. Phase 2 follows on 1 November 2029 and phase 3 on 1 July 2030.',
    who: ['Businesses established in Ireland'], legal: [], actions: [], tools: ['einvoicing'], edges: [],
    source: { url: 'https://www.revenue.ie/en/vat/vida-vat-modernisation/vat-modernisation-timeline.aspx', type: 'S', conf: 'medium', label: 'Revenue: VAT modernisation timeline' }, checked: '2026-12-09', verifiedBy: 'CV-IE row 5 (1 November 2028 and 2029 O on the Commission page; 2,400 S-q; 1 July 2030 S-p)' },
  { id: 'nl-2030', date: '2030-07-01', lane: 'ms', kind: 'ms', status: 'proposed', code: 'NL',
    title: 'Netherlands: cabinet plan for B2B e-invoicing', text: 'On 11 September 2026 the cabinet announced that domestic and cross-border B2B e-invoicing would become mandatory from 1 July 2030, with domestic reporting from 1 July 2031. It is not law.',
    who: ['Businesses established in the Netherlands'], legal: [], actions: [], tools: ['einvoicing'], edges: [], source: { label: 'Rijksoverheid: Kabinet kiest voor invoering e-facturatie en rapportage voor bedrijven (11 September 2026)', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven', type: 'O', conf: 'high' }, checked: GV3 },
];

module.exports = { CHECKED, LANES, STATUSES, NODES };
