// Legal library: plain data. Citations and official addresses only; the library does not reproduce legal texts.
// Only rows that passed independent verification on 18 November 2026 carry `checked`. Rows without it are shown as
// "Not yet checked" and show no article number. Article numbers from memory are never included.
const CHECKED = '2026-11-18';

// Topic rows shown on a card (in this order). A card lists only the topics it has data for, plus the
// unchecked topics for member state cards.
const TOPICS = [
  { key: 'content', label: 'Invoice content' },
  { key: 'deadline', label: 'Invoice issue deadline' },
  { key: 'simplified', label: 'Simplified invoices' },
  { key: 'summary', label: 'Summary invoices' },
  { key: 'retention', label: 'Invoice retention' },
  { key: 'einvoice', label: 'Electronic invoicing' },
  { key: 'reverse', label: 'Reverse charge' },
  { key: 'rates', label: 'VAT rates' },
  { key: 'oss', label: 'OSS and IOSS' },
  { key: 'smallbiz', label: 'Small business scheme' },
  { key: 'platforms', label: 'Platforms as deemed suppliers' },
  { key: 'reporting', label: 'Digital reporting' },
  { key: 'standard', label: 'E-invoice standard' },
  { key: 'penalties', label: 'Penalties for invoice errors' },
];
const MS_TOPICS = ['content', 'deadline', 'simplified', 'retention', 'einvoice', 'reverse', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties'];

const ELI = 'https://eur-lex.europa.eu/eli/';
const O = 'O';

const EU = [
  { id: 'eu-vat-dir', code: 'EU', level: 'eu', name: 'VAT Directive', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Directive 2006/112/EC of 28 November 2006 on the common system of value added tax', cite: 'Directive 2006/112/EC',
      url: ELI + 'dir/2006/112/2025-04-14/eng', type: O, note: 'Consolidated version of 14 April 2025. No later consolidation was found.', checked: CHECKED },
    topics: {
      deadline: { art: 'Art. 222, replaced by Directive (EU) 2025/516 (two versions: see the timeline)', checked: CHECKED },
      summary: { art: 'Art. 223 (summary invoices within 10 days after the end of the month, as amended)', checked: CHECKED },
      smallbiz: { art: 'Art. 284 (national cap of EUR 85,000, as amended by Directive (EU) 2020/285)', checked: CHECKED },
      platforms: { art: 'Art. 28a (inserted by Directive (EU) 2025/516)', checked: CHECKED },
      oss: { art: 'Title XII, Chapter 6, special schemes for B2C services and distance sales; the IOSS is in Section 4', checked: CHECKED },
    } },
  { id: 'eu-vida-dir', code: 'EU', level: 'eu', name: 'ViDA Directive', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Directive (EU) 2025/516 of 11 March 2025 (VAT in the Digital Age)', cite: 'Directive (EU) 2025/516, OJ 25 March 2025',
      url: ELI + 'dir/2025/516/oj/eng', type: O, note: 'Entered into force on 14 April 2025; staged application.', checked: CHECKED },
    topics: {
      oss: { art: 'Art. 2 (clarifications from 1 January 2027); Art. 3 (single VAT registration from 1 July 2028)', checked: CHECKED },
      platforms: { art: 'Art. 3, point (1): apply no earlier than 1 July 2028 and no later than 1 January 2030', checked: CHECKED },
      einvoice: { art: 'Art. 5 (application from 1 July 2030)', checked: CHECKED },
      reporting: { art: 'Art. 5 (application from 1 July 2030)', checked: CHECKED },
    } },
  { id: 'eu-vida-reg', code: 'EU', level: 'eu', name: 'ViDA Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Regulation (EU) 2025/517 of 11 March 2025, amending Regulation (EU) No 904/2010 on administrative cooperation', cite: 'Regulation (EU) 2025/517',
      url: ELI + 'reg/2025/517/oj/eng', type: O, note: 'Applies in stages: Art. 1 from entry into force, Art. 2 from 1 July 2028, Art. 3 from 1 July 2029, Art. 4 from 1 July 2030, Art. 5 from 1 July 2032.', checked: CHECKED },
    topics: { reporting: { art: 'Arts. 1 to 5, applied in stages up to 1 July 2032', checked: CHECKED } } },
  { id: 'eu-vida-impl', code: 'EU', level: 'eu', name: 'ViDA Implementing Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Implementing Regulation (EU) 2025/518 of 11 March 2025, amending Implementing Regulation (EU) No 282/2011', cite: 'Implementing Regulation (EU) 2025/518',
      url: ELI + 'reg_impl/2025/518/oj/eng', type: O, note: 'Applies from 1 July 2028, except Art. 1, points (2) to (7), which apply from entry into force.', checked: CHECKED },
    topics: { platforms: { art: 'Defines when a platform "facilitates" a supply', checked: CHECKED } } },
  { id: 'eu-customs-reg', code: 'EU', level: 'eu', name: 'Low-value parcels Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Regulation (EU) 2026/382 of 11 February 2026 (customs duty on low-value consignments)', cite: 'Regulation (EU) 2026/382, OJ 18 February 2026',
      url: ELI + 'reg/2026/382/oj', type: O, note: 'Customs duty, not VAT: EUR 3 per item category in consignments up to EUR 150, from 1 July 2026 until 1 July 2028.', checked: CHECKED },
    topics: { oss: { art: 'Flat customs duty of EUR 3 (customs, not VAT)', checked: CHECKED } } },
  { id: 'eu-en16931', code: 'EU', level: 'eu', name: 'EN 16931 reference', lang: ['all EU languages'], access: 'Free (EUR-Lex); the standard itself is a CEN standard, not law',
    main: { title: 'Commission Implementing Decision (EU) 2017/1870 of 16 October 2017 (reference of EN 16931-1:2017 and the syntax list)', cite: 'Decision (EU) 2017/1870, OJ L 266',
      url: ELI + 'dec_impl/2017/1870/oj/eng', type: O, note: 'Publishes the reference of EN 16931-1:2017 and the syntax list CEN/TS 16931-2:2017.', checked: CHECKED },
    topics: { standard: { art: 'Whole decision', checked: CHECKED } } },
  { id: 'eu-sme-dir', code: 'EU', level: 'eu', name: 'SME scheme Directive', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Directive (EU) 2020/285 of 18 February 2020 (special scheme for small enterprises)', cite: 'Directive (EU) 2020/285',
      url: ELI + 'dir/2020/285/oj/eng', type: O, note: 'Amends Art. 284: national cap of EUR 85,000, a 10% turnover overshoot keeps the exemption, applications from 1 January 2025.', checked: CHECKED },
    topics: { smallbiz: { art: 'Art. 284 of Directive 2006/112/EC, as amended', checked: CHECKED } } },
];

// EU instruments whose citation comes from research but whose address and articles are not yet checked.
const EU_FURTHER = [
  'Council Implementing Regulation (EU) No 282/2011',
  'Council Regulation (EU) No 904/2010 (administrative cooperation)',
  'Council Directive 2010/45/EU (invoicing)',
  'Directive 2014/55/EU (e-invoicing in public procurement)',
  'Council Directive (EU) 2017/2455 and Directive (EU) 2019/1995 (e-commerce package)',
  'Council Implementing Regulation (EU) 2019/2026',
  'Council Regulation (EU) 2017/2454',
];

const MS = [
  { id: 'nl', code: 'NL', name: 'Netherlands', level: 'ms', lang: ['Dutch'], access: 'Free; Dutch only',
    main: { title: 'Wet op de omzetbelasting 1968 (Value Added Tax Act 1968)', cite: 'BWBR0002629', url: 'https://wetten.overheid.nl/BWBR0002629/2026-01-01/0', type: O, checked: CHECKED },
    rules: [{ title: 'Besluit administratieve verplichtingen omzetbelasting', cite: 'BWBR0051015', url: 'https://wetten.overheid.nl/BWBR0051015/2025-05-09/0', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Consolidated version of 1 January 2026', checked: CHECKED },
    topics: {
      content: { art: 'art. 35a(1)', checked: CHECKED },
      deadline: { art: 'art. 34g (the 15th day of the month after the supply)', checked: CHECKED },
      simplified: { art: 'art. 35a(2)', checked: CHECKED },
    } },
  { id: 'de', code: 'DE', name: 'Germany', level: 'ms', lang: ['German'], access: 'Free; German only',
    main: { title: 'Umsatzsteuergesetz (UStG, Value Added Tax Act)', cite: 'UStG', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', type: O, checked: CHECKED },
    rules: [{ title: 'Umsatzsteuer-Durchführungsverordnung (UStDV)', cite: 'UStDV 1980', url: 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html', type: O, checked: CHECKED }],
    lastAmendment: null,
    topics: {
      reverse: { art: 'section 13b UStG', checked: CHECKED },
      smallbiz: { art: 'section 19 UStG (limits of EUR 25,000 in the prior year and EUR 100,000 in the current year); section 34a UStDV (invoices of small businesses)', checked: CHECKED },
    } },
  { id: 'es', code: 'ES', name: 'Spain', level: 'ms', lang: ['Spanish'], access: 'Free; Spanish only',
    main: { title: 'Ley 37/1992, de 28 de diciembre, del Impuesto sobre el Valor Añadido', cite: 'BOE-A-1992-28740', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', type: O, checked: CHECKED },
    rules: [{ title: 'Real Decreto 1624/1992 (VAT Regulation)', cite: 'BOE-A-1992-28925', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925', type: O, checked: CHECKED }],
    lastAmendment: null,
    topics: { reverse: { art: 'art. 84, Uno.2 (operations by non-established persons)', checked: CHECKED } } },
  { id: 'it', code: 'IT', name: 'Italy', level: 'ms', lang: ['Italian'], access: 'Free; Italian only',
    main: { title: 'Decreto del Presidente della Repubblica 26 ottobre 1972, n. 633 (VAT decree)', cite: 'DPR 633/1972',
      url: 'https://www.agenziaentrate.gov.it/portale/documents/180690/1186737/DPr+633_1972_DPr+633_1972.pdf/7b12ef83-1253-4a08-35b4-43fd1f55d339?t=1509972360812', type: O,
      note: 'Revenue Agency PDF; an older consolidation of the text.', checked: CHECKED },
    rules: [], lastAmendment: null,
    topics: { reverse: { art: 'art. 17, sixth paragraph', checked: CHECKED } } },
  { id: 'fr', code: 'FR', name: 'France', level: 'ms', lang: ['French'], access: 'Free; French only',
    main: { title: 'Code général des impôts (VAT provisions)', cite: 'CGI', url: null, type: O, checked: null },
    rules: [{ title: 'Décret 2024-1195 of 21 December 2024 (adds franchise businesses to the simplified invoice list in annexe II; in force 1 January 2025)', cite: 'Décret 2024-1195', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050806529', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Décret 2024-1195 of 21 December 2024 (invoice mentions for franchise businesses)', checked: CHECKED },
    topics: {
      content: { art: 'Annexe II, art. 242 nonies A', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276', checked: CHECKED },
      smallbiz: { art: 'arts. 293 B and 293 B ter', checked: CHECKED },
    } },
  { id: 'pl', code: 'PL', name: 'Poland', level: 'ms', lang: ['Polish'], access: 'Free; Polish only',
    main: { title: 'Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług (VAT Act)', cite: 'Dz.U. 2025 poz. 775 (consolidated text, since amended)',
      url: 'https://eli.gov.pl/eli/DU/2004/535', type: O, note: 'A newer consolidation may exist.', checked: CHECKED },
    rules: [], lastAmendment: null, topics: {} },
  { id: 'be', code: 'BE', name: 'Belgium', level: 'ms', lang: ['Dutch', 'French'], access: 'Free; no official English text',
    main: { title: 'BTW-Wetboek / Code de la taxe sur la valeur ajoutée (VAT Code)', cite: 'VAT Code', url: null, type: O, checked: null },
    rules: [], lastAmendment: null,
    topics: { einvoice: { art: 'art. 53, §2bis (B2B e-invoicing via Peppol for invoices issued from 1 January 2026)', url: 'https://einvoice.belgium.be/en/article/when-e-invoicing-mandatory', checked: CHECKED } } },
  { id: 'at', code: 'AT', name: 'Austria', level: 'ms', lang: ['German'], access: 'Free; German only',
    main: { title: 'Umsatzsteuergesetz 1994 (UStG 1994)', cite: 'BGBl. 663/1994', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', type: O, note: 'RIS consolidated version of 22 October 2026.', checked: CHECKED },
    rules: [], lastAmendment: null,
    topics: {
      content: { art: '§ 11', checked: CHECKED },
      simplified: { art: '§ 11(6) (invoices up to EUR 400)', checked: CHECKED },
      reverse: { art: '§ 19 (partial text seen)', checked: CHECKED },
    } },
];

// Member states not yet researched or not yet verified. Cards show the name and "Not yet researched".
const PENDING = [
  ['BG', 'Bulgaria'], ['HR', 'Croatia'], ['CY', 'Cyprus'], ['CZ', 'Czechia'], ['DK', 'Denmark'], ['EE', 'Estonia'], ['FI', 'Finland'], ['GR', 'Greece'],
  ['HU', 'Hungary'], ['IE', 'Ireland'], ['LV', 'Latvia'], ['LT', 'Lithuania'], ['LU', 'Luxembourg'], ['MT', 'Malta'], ['PT', 'Portugal'], ['RO', 'Romania'],
  ['SK', 'Slovakia'], ['SI', 'Slovenia'], ['SE', 'Sweden'],
].map(([code, name]) => ({ id: code.toLowerCase(), code, name, level: 'ms', pending: true }));

const ENTRIES = [...EU, ...MS, ...PENDING];

module.exports = { CHECKED, TOPICS, MS_TOPICS, EU_FURTHER, ENTRIES };
