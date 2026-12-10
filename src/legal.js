// Legal library: plain data. Citations and official addresses only; the library does not reproduce legal texts.
// Only rows that passed independent verification (18 or 28 November 2026) carry `checked`. Rows without it are shown as
// "Not yet checked" and show no article number. Article numbers from memory are never included.
const CHECKED = '2026-11-18';
// Rows cleared in docs/growth-verification-2.md.
const R6 = '2026-11-28';
// Rows and main acts cleared in growth-verification-4 batches 3 and 7 (checked 30 November 2026). checkType: 'O' the
// legislation page was opened, 'S' a search extract.
const GV4 = '2026-11-30';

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
const IT_TUIVA = 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg'; // Testo unico IVA (CV-IT)

const EU = [
  { id: 'eu-vat-dir', code: 'EU', level: 'eu', name: 'VAT Directive', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Directive 2006/112/EC of 28 November 2006 on the common system of value added tax', cite: 'Directive 2006/112/EC',
      url: ELI + 'dir/2006/112/2025-04-14/eng', type: O, note: 'Consolidated version of 14 April 2025. No later consolidation was found.', checked: CHECKED },
    topics: {
      content: { art: 'Art. 226 (only the listed details are required for VAT purposes on invoices issued under Arts 220 and 221; point 7a amended from 1 January 2027 and point 4 from 1 July 2028 by Directive (EU) 2025/516)', url: ELI + 'dir/2006/112/2025-04-14/eng', checked: R6 },
      deadline: { art: 'Art. 222 (from 1 July 2030: no later than 10 days after the chargeable event for Art. 138 supplies and Arts. 194 to 197 supplies; the 1 July 2028 version not yet checked)', checked: R6 },
      simplified: { art: 'Art. 220a (simplified invoice allowed up to EUR 100 or the national-currency equivalent) and Art. 226b (minimum content)', checked: R6 },
      summary: { art: 'Art. 223 (summary invoices for supplies chargeable in the same calendar month; for Art. 222 supplies, issued no later than 10 days after the end of that month, as replaced by Directive (EU) 2025/516)', checked: R6 },
      retention: { art: 'Arts. 244 to 247 (every taxable person stores copies of invoices; each member state sets the storage period, Art. 247(1))', checked: R6 },
      einvoice: { art: 'Art. 217 (definition), Art. 218 and Art. 232 (acceptance; Art. 233 authenticity, integrity, legibility). Domestic mandate option from 14 April 2025; structured-data definition and no acceptance needed for EN 16931 e-invoices from 1 July 2030', checked: R6 },
      reverse: { art: 'Art. 196 (customer pays VAT on Art. 44 services from a non-established supplier); Arts. 199a and 199b (optional reverse charge and QRM, until 31 December 2026)', url: ELI + 'dir/2006/112/2022-07-01', checked: R6 },
      smallbiz: { art: 'Art. 284 (national cap of EUR 85,000, as amended by Directive (EU) 2020/285)', checked: CHECKED },
      platforms: { art: 'Art. 28a (inserted by Directive (EU) 2025/516; from 1 July 2028; member states may delay to 1 January 2030 and may exclude small-enterprise-scheme providers)', checked: R6 },
      oss: { art: 'Title XII, Chapter 6, special schemes for B2C services and distance sales; the IOSS is in Section 4', checked: CHECKED },
      reporting: { art: 'Arts. 262 to 264 (intra-EU transaction reporting from 1 July 2030: issuer at issue, recipient within 5 days); Arts. 271a and 271b (domestic reporting option); alignment by 1 January 2035; interim report by 31 March 2033 (Art. 271c)', checked: R6 },
    } },
  { id: 'eu-vida-dir', code: 'EU', level: 'eu', name: 'ViDA Directive', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Directive (EU) 2025/516 of 11 March 2025 (VAT in the Digital Age)', cite: 'Directive (EU) 2025/516, OJ 25 March 2025',
      url: ELI + 'dir/2025/516/oj/eng', type: O, note: 'Entered into force on 14 April 2025; staged application. Art 6: application dates 14 April 2025 (option), 1 January 2027, 1 July 2028, 1 July 2029, 1 July 2030', checked: R6 },
    topics: {
      oss: { art: 'Art. 2 (clarifications from 1 January 2027); Art. 3 (single VAT registration from 1 July 2028)', checked: CHECKED },
      platforms: { art: 'Art. 3, point (1): apply no earlier than 1 July 2028 and no later than 1 January 2030', checked: CHECKED },
      einvoice: { art: 'Art. 1, points 2 and 3 (domestic mandate option, from 14 April 2025, Art. 6(1)); Art. 5 (from 1 July 2030)', checked: R6 },
      reporting: { art: 'Art. 5 (application from 1 July 2030)', checked: CHECKED },
    } },
  { id: 'eu-vida-reg', code: 'EU', level: 'eu', name: 'ViDA Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Regulation (EU) 2025/517 of 11 March 2025, amending Regulation (EU) No 904/2010 on administrative cooperation', cite: 'Regulation (EU) 2025/517',
      url: ELI + 'reg/2025/517/oj/eng', type: O, note: 'Applies in stages: Art. 1 from entry into force, Art. 2 from 1 July 2028, Art. 3 from 1 July 2029, Art. 4 from 1 July 2030, Art. 5 from 1 July 2032.', checked: CHECKED },
    topics: { reporting: { art: 'Arts. 1 to 5, applied in stages up to 1 July 2032', checked: CHECKED } } },
  { id: 'eu-vida-impl', code: 'EU', level: 'eu', name: 'ViDA Implementing Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Implementing Regulation (EU) 2025/518 of 11 March 2025, amending Implementing Regulation (EU) No 282/2011', cite: 'Implementing Regulation (EU) 2025/518',
      url: ELI + 'reg_impl/2025/518/oj/eng', type: O, note: 'Applies from 1 July 2028, except Art. 1, points (2) to (7), which apply from entry into force.', checked: CHECKED },
    topics: { platforms: { art: 'Art. 9 (not applicable to payment-only, listing-only or redirect-only services, or to cost-sharing for road passenger transport); Art. 9c (VAT number given once)', checked: R6 } } },
  { id: 'eu-customs-reg', code: 'EU', level: 'eu', name: 'Low-value parcels Regulation', lang: ['all EU languages'], access: 'Free (EUR-Lex)',
    main: { title: 'Council Regulation (EU) 2026/382 of 11 February 2026 (customs duty on low-value consignments)', cite: 'Regulation (EU) 2026/382, OJ 18 February 2026',
      url: ELI + 'reg/2026/382/oj', type: O, note: 'Customs duty, not VAT: EUR 3 per item in consignments up to EUR 150, from 1 July 2026 until 1 July 2028. An ‘item’ is all goods in the consignment with the same tariff classification (and description and origin), not each unit (Art. 5(78) Union Customs Code).', checked: CHECKED },
    topics: { oss: { art: 'Flat customs duty of EUR 3 (customs, not VAT)', checked: CHECKED } } },
  { id: 'eu-en16931', code: 'EU', level: 'eu', name: 'EN 16931 reference', lang: ['all EU languages'], access: 'Free (EUR-Lex); the standard itself is a CEN standard, not law',
    main: { title: 'Commission Implementing Decision (EU) 2017/1870 of 16 October 2017 (reference of EN 16931-1:2017 and the syntax list)', cite: 'Decision (EU) 2017/1870, OJ L 266',
      url: ELI + 'dec_impl/2017/1870/oj/eng', type: O, note: 'Publishes the reference of EN 16931-1:2017 and the syntax list CEN/TS 16931-2:2017. CEN approved EN 16931-1:2026 on 30 March 2026 and the Commission reports it was published in May 2026; the 2017 edition is withdrawn but remains compliant during the migration period. Decision (EU) 2017/1870 still references the 2017 edition until the Commission publishes the new reference.', checked: R6 },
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
  'Council Directive (EU) 2025/1539 (import VAT liability, from 1 July 2028)',
  'Commission Implementing Regulation (EU) 2026/1869 (transfer of own goods scheme)',
  'Commission Delegated Regulation (EU) 2026/2152 (EUR 2 handling fee)',
  'Directive (EU) 2022/890 (Arts 199a and 199b to 31 December 2026)',
];

const MS = [
  { id: 'nl', code: 'NL', name: 'Netherlands', level: 'ms', lang: ['Dutch'], access: 'Free; Dutch only',
    main: { title: 'Wet op de omzetbelasting 1968 (Value Added Tax Act 1968)', cite: 'BWBR0002629', url: 'https://wetten.overheid.nl/BWBR0002629/2026-01-01/0', type: O, checked: CHECKED },
    rules: [{ title: 'Besluit administratieve verplichtingen omzetbelasting', cite: 'BWBR0051015', url: 'https://wetten.overheid.nl/BWBR0051015/2025-05-09/0', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Consolidated version of 1 January 2026', checked: CHECKED },
    // Country verification NL (CV-NL rows 58 to 68, 8 December 2026, all O; wording from the acts in the Staatsblad, since
    // wetten.overheid.nl could not be opened). rates, oss and smallbiz stay not yet checked (rows 64 to 66).
    topics: {
      content: { art: 'art. 35a(1)', url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html', checked: '2026-12-08', checkType: 'O' },
      deadline: { art: 'art. 34g (the 15th day of the month after the supply)', url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html', checked: '2026-12-08', checkType: 'O' },
      simplified: { art: 'art. 34d(1) (when allowed: €100 or less, or an amending document); art. 35a(2) (content)', url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html', checked: '2026-12-08', checkType: 'O' },
      retention: { art: 'art. 52(4) AWR (7 years); art. 34a Wet OB 1968 (immovable property: nine years after the year of first use, which the Belastingdienst gives as 10 years)', url: 'https://zoek.officielebekendmakingen.nl/stb-1998-184.html', checked: '2026-12-08', checkType: 'O' },
      einvoice: { art: 'art. 35b(1) (buyer acceptance); art. 35b(2) (authenticity, integrity, legibility); art. 35d (definition)', url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html', checked: '2026-12-08', checkType: 'O' },
      reverse: { art: 'art. 12 (reverse charge; paragraphs 2 to 4 shift the VAT to the customer)', url: 'https://www.internetconsultatie.nl/efactuur/document/16433', checked: '2026-12-08', checkType: 'O' },
      reporting: { art: 'art. 37a (EC Sales List, "opgaaf ICP"); no domestic transaction reporting until the planned 2031 rules', url: 'https://www.internetconsultatie.nl/efactuur/document/16433', checked: '2026-12-08', checkType: 'O' },
      penalties: { art: 'art. 67ca(1)(e) AWR (administrative penalty for breaches of arts. 34c(1), 34e, 34g and 35a(1)–(2) Wet OB 1968)', url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html', checked: '2026-12-08', checkType: 'O' },
    } },
  { id: 'de', code: 'DE', name: 'Germany', level: 'ms', lang: ['German'], access: 'Free; German only',
    main: { title: 'Umsatzsteuergesetz (UStG, Value Added Tax Act)', cite: 'UStG', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', type: O, checked: '2026-12-08', checkType: 'O' },
    rules: [{ title: 'Umsatzsteuer-Durchführungsverordnung (UStDV)', cite: 'UStDV 1980', url: 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Art. 5 of the Act of 29 June 2026 (BGBl. 2026 I Nr. 197)', checked: '2026-12-08' },
    // Country verification DE (CV-DE rows 59 to 70, 8 December 2026, all O; the BMF part of penalties is S-p).
    topics: {
      content: { art: '§ 14(4) UStG (mandatory invoice details); § 14a UStG (additional details in special cases)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      deadline: { art: '§ 14(2) UStG (invoice within six months of the supply to a business); § 14a(1) and (3) UStG (by the 15th day of the following month for § 3a(2) services in another member state and intra-EU supplies)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__14.html', checked: '2026-12-08', checkType: 'O' },
      simplified: { art: '§ 33 UStDV (invoices up to EUR 250 in total; not for §§ 3c, 6a and 13b supplies; may always be sent as another invoice)', url: 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html', checked: '2026-12-08', checkType: 'O' },
      retention: { art: '§ 14b(1) UStG (eight years from the end of the calendar year of issue; two years for a non-business recipient of work on real property)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      einvoice: { art: '§ 14(1) and (2) sentence 2 no. 1 UStG (structured e-invoice between businesses established in Germany); § 27(38) UStG (transition to 31 December 2026, and to 31 December 2027 for prior-year total turnover up to EUR 800,000 and for EDI)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      reverse: { art: '§ 13b UStG (recipient liable for the tax); § 14a(5) UStG (invoice wording)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      rates: { art: '§ 12(1) UStG (19%); § 12(2) UStG and Annex 2 (7%); § 12(3) UStG (0%)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      oss: { art: '§ 18j UStG (union scheme; the Federal Central Tax Office, BZSt, is the competent authority in Germany)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      smallbiz: { art: 'section 19 UStG (limits of EUR 25,000 in the prior year and EUR 100,000 in the current year); section 34a UStDV (invoices of small businesses)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      reporting: { art: '§ 18a UStG (recapitulative statement to the BZSt by the 25th day after each month, or each quarter for services). No transaction-reporting system yet', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
      penalties: { art: '§ 26a(2) nos. 1–3 and (3) UStG (failure to issue an invoice, or to keep it for eight years: fine up to EUR 5,000; consumer two-year retention: up to EUR 1,000). Issuing another invoice instead of a required e-invoice is not an offence (BMF letter of 15 October 2026)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },
    } },
  { id: 'es', code: 'ES', name: 'Spain', level: 'ms', lang: ['Spanish'], access: 'Free; Spanish only',
    main: { title: 'Ley 37/1992, de 28 de diciembre, del Impuesto sobre el Valor Añadido', cite: 'BOE-A-1992-28740', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', type: O, checked: '2026-12-08', checkType: 'O' },
    rules: [{ title: 'Real Decreto 1624/1992 (VAT Regulation)', cite: 'BOE-A-1992-28925', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925', type: O, checked: CHECKED },
      { title: 'Real Decreto 1619/2012 (Invoicing Regulation)', cite: 'BOE-A-2012-14696', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', type: O, checked: '2026-12-08' }],
    lastAmendment: { text: 'Real Decreto-ley 43/2026 (BOE 25 November 2026)', checked: '2026-12-08' },
    // Country verification ES (CV-ES rows 54 to 65, 8 December 2026, all O; texts opened on the BOE).
    topics: {
      content: { art: 'RD 1619/2012 art. 6 (full invoice) and art. 7 (simplified invoice; 7.2 extra details a business customer may demand); art. 6.5 (QR code, and the VERI*FACTU legend where records are sent to the tax agency)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' },
      deadline: { art: 'RD 1619/2012 art. 11 (at the time of the supply; to a business, before the 16th of the month after the month in which the VAT became chargeable)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' },
      simplified: { art: 'RD 1619/2012 art. 4 (up to €400 including VAT; up to €3,000 for the activities listed in 4.2; not for the supplies in 4.4) and art. 7 (content)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' },
      retention: { art: 'VAT Act art. 165.Uno (VAT limitation period; capital goods: regularisation period plus four years); art. 140 sexies (investment gold, 5 years); RD 1619/2012 art. 19; General Tax Act art. 66 (4 years); Commercial Code art. 30 (6 years)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' },
      einvoice: { art: 'B2B: Ley 56/2007 art. 2 bis (as amended by Ley 18/2022 art. 12); Real Decreto 238/2026 (arts. 3 to 12; final provision 4: from 6 October 2027 above €8 million, 6 October 2028 for all others); RD 1619/2012 arts. 8 bis and 9. B2G: Ley 25/2013 arts. 4 to 6', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', checked: '2026-12-08', checkType: 'O' },
      reverse: { art: 'art. 84.Uno.2.º: a) supplies by persons not established in the VAT territory (exceptions a′ to e′); b) gold; c) scrap and waste; d) emission allowances; e) certain real-estate supplies; f) building work between developer and contractor and to subcontractors; g) silver, platinum, palladium, and mobile phones, consoles, laptops and tablets', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' },
      rates: { art: 'art. 90.Uno (21%); art. 91.Uno (10%); art. 91.Dos (4%); art. 161 (equivalence surcharge 5.2%, 1.4%, 0.5%, 1.75%)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' },
      oss: { art: 'Title IX chapter XI: section 1 common rules (art. 163 septiesdecies); section 2 non-Union scheme (arts. 163 octiesdecies to 163 vicies); section 3 Union scheme (arts. 163 unvicies to 163 quatervicies); section 4 import scheme (arts. 163 quinvicies to 163 octovicies)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' },
      smallbiz: { art: 'No VAT exemption for small businesses in the VAT Act. From 1 January 2027: optional annual-return scheme for natural persons and income-attribution entities with a volume of operations up to €85,000 (arts. 163 novovicies to 163 duotricies, added by Real Decreto-ley 43/2026)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' },
      reporting: { art: 'SII: VAT Regulation arts. 62.6 and 69 bis (invoice records within four days); invoicing software: RD 1007/2023 (VERI*FACTU optional sending, arts. 15 and 16); e-invoice status and payment to the public solution: RD 238/2026 arts. 10 and 12', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925', checked: '2026-12-08', checkType: 'O' },
      penalties: { art: 'General Tax Act art. 201 (1% of the operations for invoicing defects; 2%, or €300 per operation, for invoices not issued or kept; 75% for false invoices; +100% for substantial breach); art. 201 bis (invoicing software: €150,000 per year and system type for producers, €1,000 per uncertified system sold, €50,000 per year for holding uncertified or altered systems); Ley 56/2007 art. 2 bis.9 (warning or fine up to €10,000)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186', checked: '2026-12-08', checkType: 'O' },
    } },
  { id: 'it', code: 'IT', name: 'Italy', level: 'ms', lang: ['Italian'], access: 'Free; Italian only',
    main: { title: 'Decreto del Presidente della Repubblica 26 ottobre 1972, n. 633 (VAT decree)', cite: 'DPR 633/1972',
      url: 'https://www.agenziaentrate.gov.it/portale/documents/180690/1186737/DPr+633_1972_DPr+633_1972.pdf/7b12ef83-1253-4a08-35b4-43fd1f55d339?t=1509972360812', type: O,
      note: 'Revenue Agency PDF of a 2015 consolidation: it still shows a 21% standard rate and predates the 12-day invoice rule. From 1 January 2027 most of the decree is repealed (art. 170 D.Lgs. 10/2026) and replaced by the Testo unico IVA, D.Lgs. 19 January 2026 n. 10 (GU n. 24 of 30 January 2026, S.O. n. 4).', checked: '2026-12-09', checkType: 'O' },
    rules: [{ title: 'Testo unico IVA (applies from 1 January 2027)', cite: 'D.Lgs. 10/2026', url: IT_TUIVA, type: O, checked: '2026-12-09' }],
    lastAmendment: { text: 'D.Lgs. 19 January 2026 n. 10, Testo unico IVA: in force 31 January 2026, applies from 1 January 2027; repeals most of DPR 633/1972 from that date', checked: '2026-12-09' },
    // Country verification IT (CV-IT rows 9, 10 and 56 to 65, 9 December 2026, all O). Each row cites the DPR article in
    // force today and the D.Lgs. 10/2026 article from 1 January 2027.
    topics: {
      content: { art: 'art. 21(2) DPR 633/1972 (to 31 December 2026); art. 72(2) D.Lgs. 10/2026 (from 1 January 2027); simplified invoice art. 21-bis (art. 73)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      deadline: { art: 'art. 21(4) DPR 633/1972 (to 31 December 2026): within 12 days of the supply; deferred invoice by the 15th of the following month; not extended for Saturdays or holidays (Risposta 129/2020); art. 72(4) D.Lgs. 10/2026 (from 1 January 2027)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      simplified: { art: 'art. 21-bis DPR 633/1972 (to 31 December 2026); art. 73 D.Lgs. 10/2026 (from 1 January 2027): €100 in the Act, which lets the Minister raise it to €400; SdI applies €400 (check 00460), with no limit for flat-rate and EU-franchise suppliers', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      retention: { art: 'art. 39 DPR 633/1972 (to 31 December 2026); art. 95(3) D.Lgs. 10/2026 (from 1 January 2027): kept as art. 22 DPR 600/1973 requires; e-invoices in electronic preservation under the decree adopted under art. 21(5) of the CAD (D.Lgs. 82/2005)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: 'B2B and B2C through SdI since 1 January 2019: art. 1 D.Lgs. 127/2015 (as amended by Law 205/2017, art. 1(916–919)); B2G: art. 1(209–214) Law 244/2007 and DM 55/2013; arts. 77 and 74 D.Lgs. 10/2026 (from 1 January 2027)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      reverse: { art: 'art. 17, sixth paragraph, DPR 633/1972 (to 31 December 2026); art. 64(6) D.Lgs. 10/2026 (from 1 January 2027)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      rates: { art: 'art. 16 and Table A DPR 633/1972 (to 31 December 2026); art. 34 and Table A, Parts II (4%), III (5%) and IV (10%), D.Lgs. 10/2026 (from 1 January 2027); 22% standard', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'arts. 74-quinquies (non-Union scheme), 74-sexies (Union scheme) and 74-sexies.1 (import scheme) DPR 633/1972 (to 31 December 2026); arts. 149, 150 and 151 D.Lgs. 10/2026 (from 1 January 2027)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'Flat-rate regime: art. 1(54–89) Law 190/2014; EU cross-border franchise: arts. 70-terdecies to 70-duovicies DPR 633/1972 (to 31 December 2026); arts. 157 and 158–167 D.Lgs. 10/2026 (from 1 January 2027). Thresholds not checked', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'Cross-border transaction data through SdI (since 1 July 2022) under art. 1 D.Lgs. 127/2015; daily takings sent electronically under art. 2 D.Lgs. 127/2015; arts. 77(4) and 82 D.Lgs. 10/2026 (from 1 January 2027)', url: IT_TUIVA, checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Invoice not issued, or issued other than through SdI: art. 6 D.Lgs. 471/1997 (Revenue Agency guide, December 2025); art. 77(10) D.Lgs. 10/2026 refers to art. 31 of the sanctions code, D.Lgs. 173/2024 (from 1 January 2027)', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'fr', code: 'FR', name: 'France', level: 'ms', lang: ['French'], access: 'Free; French only',
    main: { title: 'Code général des impôts (VAT provisions)', cite: 'CGI', url: null, type: O, note: 'VAT provisions move to the Code des impositions sur les biens et services (CIBS) under ordonnances 2025-1247 and 2026-671; planned entry into force 1 January 2027.', checked: '2026-12-08', checkType: 'O' },
    rules: [{ title: 'Décret 2024-1195 of 21 December 2024 (adds franchise businesses to the simplified invoice list in annexe II; in force 1 January 2025)', cite: 'Décret 2024-1195', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050806529', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Décret 2024-1195 of 21 December 2024 (invoice mentions for franchise businesses)', checked: CHECKED },
    // Country verification FR (CV-FR rows 10 to 20 and 45, 8 December 2026). retention and reverse rejected (rows 13, 15):
    // not yet checked. Légifrance shows a bot challenge, so the DGFiP pages are the urls.
    topics: {
      content: { art: 'Annexe II, art. 242 nonies A (four new mentions from 1 September 2026 under décret 2022-1299: customer SIREN, category of the transaction, VAT-on-debits option, delivery address if different)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf', checked: '2026-12-08', checkType: 'O' },
      deadline: { art: 'art. 289, I-3, first paragraph, CGI (invoice issued as soon as the supply of goods or services is made)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf', checked: '2026-12-08', checkType: 'O' },
      simplified: { art: 'Annexe II, art. 242 nonies A (invoices of €150 or less excluding VAT, and invoices of franchise businesses, may omit the mentions in points 2° and 12° of I: VAT number and exemption reference)', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276', checked: '2026-12-08', checkType: 'S' },
      einvoice: { art: 'art. 289 bis CGI (e-invoices are issued, transmitted and received through an approved platform)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf', checked: '2026-12-08', checkType: 'O' },
      rates: { art: 'standard rate 20%; art. 278-0 bis (5.5%); art. 279 (10%); arts. 281 octies and 298 septies (2.1%)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-08', checkType: 'O' },
      oss: { art: 'art. 298 sexdecies H CGI (import scheme, IOSS; no intermediary needed where the business is established in a country with an EU mutual assistance agreement); arts. 298 sexdecies F and G not yet checked', url: 'https://www.impots.gouv.fr/professionnel/je-minscris-au-service-du-guichet-unique-de-tva', checked: '2026-12-08', checkType: 'O' },
      smallbiz: { art: 'art. 293 B CGI (from 1 January 2027, planned: art. L. 233-3 CIBS); limits €85,000 (goods, on-site meals, accommodation) and €37,500 (other services), with upper limits of €93,500 and €41,250; art. 293 B ter not yet checked', url: 'https://www.impots.gouv.fr/professionnel/questions/en-tant-que-micro-entrepreneur-puis-je-etre-redevable-de-la-tva', checked: '2026-12-08', checkType: 'O' },
      reporting: { art: 'arts. 290 and 290 A CGI (e-reporting of transaction and payment data, same timetable as e-invoicing; non-established businesses under art. 290, II)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf', checked: '2026-12-08', checkType: 'O' },
      penalties: { art: 'art. 1737 CGI (€50 per invoice not issued electronically, capped at €15,000 a calendar year; first offence not fined); art. 1737, IV bis (no receiving platform: €500 three months after formal notice, then €1,000 for each further three months); art. 1788 D (e-reporting). Start-up difficulties that are real, documented and corrected are not fined automatically', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf', checked: '2026-12-08', checkType: 'O' },
    } },
  { id: 'pl', code: 'PL', name: 'Poland', level: 'ms', lang: ['Polish'], access: 'Free; Polish only',
    // Country verification PL (CV-PL rows 34 to 45, 30 November 2026, all O; text from Dz.U. 2026 poz. 1263).
    main: { title: 'Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług (VAT Act)', cite: 'Dz.U. 2026 poz. 1263 (consolidated text of 1 September 2026, law as at 26 August 2026; since amended by Dz.U. 2026 poz. 1270, 1446 and 1509)',
      url: 'https://eli.gov.pl/eli/DU/2004/535', type: O, checked: GV4, checkType: 'O' },
    rules: [], lastAmendment: null,
    topics: {
      content: { art: 'art. 106e ust. 1', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      deadline: { art: 'art. 106i ust. 1 (by the 15th day of the month after the supply); a KSeF invoice counts as issued on the day it is sent (art. 106na ust. 1)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      simplified: { art: 'art. 106e ust. 5 pkt 3 and ust. 6 (up to PLN 450 or EUR 100)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      retention: { art: 'arts. 112 and 112a (until the tax liability becomes time-barred)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      einvoice: { art: 'arts. 106ga (duty to issue structured invoices in KSeF, exclusions in ust. 2), 106gb (issue and receipt in KSeF; QR code in ust. 5; PEF and Peppol invoices in ust. 7) and 106na (date of issue and receipt); transitional arts. 145l–145n', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      reverse: { art: 'art. 17 ust. 1 pkt 4 and 5 and ust. 1a (buyer accounts for VAT when the supplier is not established in Poland); invoice wording "odwrotne obciążenie" (art. 106e ust. 1 pkt 18); temporary domestic reverse charge for gas, electricity and emission allowances to 31 December 2026 (art. 145e)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      rates: { art: 'art. 41 ust. 1, 2 and 2a with art. 146ef ust. 1 (23%, 8% for Annex 3, 5% for Annex 10)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      oss: { art: 'Dział XII: rozdział 6a (union scheme, arts. 130a–130d), rozdział 7 (non-union scheme, from art. 131), rozdział 9 (import scheme, arts. 138a–138h)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      smallbiz: { art: 'art. 113 ust. 1 (exemption up to PLN 240,000 of sales a year); art. 113a (cross-border SME scheme)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      reporting: { art: 'art. 109 ust. 3b with art. 99 ust. 11c (monthly VAT records sent electronically with the return, JPK_VAT)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
      penalties: { art: 'art. 106ni (KSeF penalties of up to 100% of the VAT on the invoice, or up to 18.7% of the total where no VAT is shown; in force from 1 January 2027; a bill not yet in force would defer them to 1 January 2028); art. 106e ust. 12 (30% for a missing split-payment annotation)', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: GV4, checkType: 'O' },
    } },
  { id: 'be', code: 'BE', name: 'Belgium', level: 'ms', lang: ['Dutch', 'French'], access: 'Free; no official English text',
    main: { title: 'BTW-Wetboek / Code de la taxe sur la valeur ajoutée (VAT Code)', cite: 'VAT Code', url: null, type: O, checked: null },
    rules: [], lastAmendment: null,
    // Country verification BE (CV-BE rows 9, 26, 28, 30, 31, 33, 34, 35; 30 November 2026). main, deadline, retention and oss
    // stay not yet checked (rows 25, 27, 29, 32). reporting: the FAQ (its url) is O; the bill date in the text is S (row 7).
    topics: {
      einvoice: { art: 'art. 53, §2bis (B2B e-invoicing via Peppol for invoices issued from 1 January 2026)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', checked: GV4, checkType: 'O' },
      content: { art: 'Royal Decree No. 1, art. 5, §1, 9° (total VAT stated in the national currency); the other particulars were not seen', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: GV4, checkType: 'O' },
      simplified: { art: 'Royal Decree No. 1, art. 13 (1°: invoice not above EUR 100 excluding VAT); from 2026 also in Peppol BIS between Belgian businesses', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: GV4, checkType: 'S' },
      reverse: { art: 'Royal Decree No. 1, art. 20, §3 (mandatory particulars where the reverse charge applies; the invoice must at least state "reverse charge"); the charging article was not seen', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: GV4, checkType: 'O' },
      rates: { art: 'Royal Decree No. 20 of 20 July 1970: art. 1, §1 (21%), Table A (6%), Table B (12%)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: GV4, checkType: 'O' },
      smallbiz: { art: 'Exemption scheme for small businesses with annual turnover up to EUR 25,000; e-invoicing applies to them too (article not seen)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', checked: GV4, checkType: 'O' },
      reporting: { art: 'No e-reporting in force; bill DOC 56 1846/001 (filed 27 October 2026) would introduce it from 1 January 2028 and abolish the annual client listing', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting', checked: GV4, checkType: 'O' },
      penalties: { art: 'Royal Decree No. 41 (1987), Annex Table C (proportional fine); Royal Decree No. 44 (2012), Annex section 2, heading I, A and B; C added by the Royal Decree of 8 July 2025, art. 5: EUR 1,500 / 3,000 / 5,000 for lacking the technical means to issue and receive structured e-invoices', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: GV4, checkType: 'O' },
    } },
  { id: 'at', code: 'AT', name: 'Austria', level: 'ms', lang: ['German'], access: 'Free; German only',
    // Country verification AT (CV-AT rows 7 to 18, 9 December 2026, all O).
    main: { title: 'Umsatzsteuergesetz 1994 (UStG 1994)', cite: 'BGBl. 663/1994', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', type: O, note: 'RIS consolidated version seen 9 December 2026 (Fassung vom 09.12.2026).', checked: '2026-12-09', checkType: 'O' },
    rules: [{ title: 'e-Rechnungsverordnung', cite: 'BGBl. II Nr. 505/2012', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167', type: O, checked: '2026-12-09' }],
    lastAmendment: { text: 'Budgetbegleitgesetz 2027-2028, BGBl. I Nr. 62/2026 (§ 26(3) Z 2, from 1 January 2027)', checked: '2026-12-09' },
    topics: {
      content: { art: '§ 11(1) Z 3 lit. a to i (customer VAT ID also required on invoices above EUR 10,000, lit. b)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      deadline: { art: '§ 11(1) Z 1: within six months of the supply; § 11(1) Z 2 and § 11(1a): by the 15th day of the month after the month of supply for services where the customer owes the VAT (Art. 196 of the VAT Directive; § 19(1) second sentence)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: '§ 11(6) (invoices up to EUR 400 in total, and invoices of exempt small businesses; not for invoices due for supplies in other member states)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      retention: { art: '§ 11(2): copy kept for seven years (§ 132(2) BAO applies); e-invoices must stay authentic, intact and legible for seven years', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: '§ 11(2) UStG (an e-invoice counts only with the recipient’s consent); B2G: IKTKonG § 5 and e-Rechnungsverordnung, BGBl. II Nr. 505/2012 (structured e-invoice mandatory for federal suppliers since 1 January 2014)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: '§ 19(1) second sentence and § 19(1a) to (1e) (customer owes the tax); § 11(1a) (invoice must give the customer’s VAT ID and refer to the customer’s liability)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '§ 10: 20% standard (1); 4.9% for the basic foods in Annex 3 from 1 July 2026 (1a); 10% (2, Annex 1); 13% (3, Annex 2); 19% in Jungholz and Mittelberg (4)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'Union scheme: Art. 25a of the Annex (Binnenmarktregelung) to the UStG (application through the BMF portal); non-Union scheme: § 25a UStG; import scheme (IOSS): § 25b UStG', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004929', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: '§ 6(1) Z 27: exemption where turnover did not exceed EUR 55,000 in the previous year and does not yet exceed it in the current year; an overrun of up to 10% keeps the exemption to the end of the year; for businesses established in another member state also an EU-wide turnover of up to EUR 100,000 and an application through the EU procedure. Simplified invoices allowed (§ 11(6))', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'No e-reporting. § 21 UStG: electronic VAT return (UVA) by the 15th day of the second month after each month (quarterly if prior-year turnover was not above EUR 100,000) and an annual return; recapitulative statement (ZM) under Art. 21(3) of the Annex (Binnenmarktregelung)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Finanzstrafgesetz § 51(1) lit. d (breach of a duty to issue or keep documents: fine up to EUR 5,000, § 51(2)); § 49 (VAT prepayments not paid by the 5th day after the due date: up to half the amount); § 33 (evasion: up to twice the amount evaded)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003898', checked: '2026-12-09', checkType: 'O' },
    } },
];

// Further member states, verified by the Growth check.
const MS2 = [
  { id: 'bg', code: 'BG', name: 'Bulgaria', level: 'ms', lang: ['Bulgarian'], access: 'Free (Lex.bg partly paid); Bulgarian only',
    main: { title: 'Закон за данъка върху добавената стойност (ЗДДС, Law on VAT)', cite: 'ЗДДС', url: null, type: O, checked: null },
    rules: [], lastAmendment: null,
    topics: { content: { art: 'art. 114(1)', url: 'https://www.minfin.bg/upload/933/ZAKON_za_danyk_vyrhu_dobavenata_stojnost.pdf', checked: GV4, checkType: 'S' } } },
  { id: 'hr', code: 'HR', name: 'Croatia', level: 'ms', lang: ['Croatian'], access: 'Free (Narodne novine); Croatian only',
    // Country verification HR (CV-HR rows 24 to 35, 30 November 2026, all O).
    main: { title: 'Zakon o porezu na dodanu vrijednost (VAT Act), NN 73/2013, as amended (NN 148/2013, 143/2014, 115/2016, 106/2018, 121/2019, 138/2020, 39/2022, 113/2022, 33/2023, 114/2023, 35/2024, 152/2024, 52/2025, 151/2025, 32/2026 and 48/2026; 99/2013 and 153/2013 are Constitutional Court decisions)', cite: 'NN 73/2013', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', type: O, note: 'Original 2013 text; Narodne novine publishes no consolidated version. The Tax Administration lists the amendments at porezna-uprava.gov.hr/hr/porez-na-doda-nu-vrijednost/4579.', checked: GV4, checkType: 'O' },
    rules: [
      { title: 'Pravilnik o porezu na dodanu vrijednost', cite: 'NN 79/2013', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_79_1633.html', type: O, checked: CHECKED },
      { title: 'Zakon o fiskalizaciji', cite: 'NN 89/2025', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', type: O, checked: CHECKED },
    ],
    lastAmendment: { text: 'Zakon o dopuni Zakona o porezu na dodanu vrijednost, NN 48/2026 (8 May 2026)', checked: GV4 },
    topics: {
      content: { art: 'art. 79', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', checked: GV4, checkType: 'O' },
      deadline: { art: 'art. 78(3) (paragraph 4 before renumbering by NN 39/2022): no later than the 15th day of the month after the month of the chargeable event, for exempt intra-EU supplies of goods (art. 41(1)) and for services where the customer pays the VAT under Art. 196 of the VAT Directive', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html', checked: GV4, checkType: 'O' },
      simplified: { art: 'art. 79(12) (as amended by NN 152/2024, from 1 January 2025): simplified invoice allowed up to EUR 100, for documents treated as invoices under art. 78(7), or under the small business scheme (art. 90)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_152_2508.html', checked: GV4, checkType: 'O' },
      retention: { art: 'VAT Act art. 82(4) and (5): keep invoices for the periods set by the General Tax Act (10 years for real-estate documents); Zakon o fiskalizaciji NN 89/2025, art. 35(1): issued and received eRačuni kept in original form for 6 years from the end of the year of issue', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
      einvoice: { art: 'Zakon o fiskalizaciji NN 89/2025, arts. 48(4) and 80: businesses outside the VAT system receive and fiscalise e-invoices from 1 January 2026 and issue them from 1 January 2027; recipients fiscalise within 5 working days', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
      reverse: { art: 'art. 75(2) (supplier not established and not VAT-registered in Croatia) and art. 75(3) (domestic reverse charge: construction services, waste and scrap, opted real estate, real estate sold in enforcement, emission allowances, reinforcing steel and other listed supplies)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', checked: GV4, checkType: 'O' },
      rates: { art: 'art. 38 (text of NN 39/2022, amended by NN 113/2022, 33/2023, 35/2024, 152/2024, 52/2025 and 32/2026): 25% standard; 13% and 5% reduced (paragraphs 3 and 2); temporary 5% on natural gas, district heating and firewood until 31 March 2027 (paragraphs 4 and 5); 0% on supply and installation of solar panels (paragraph 6); art. 38.a (NN 48/2026): the Government may set the rate on excise energy products by decree', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html', checked: GV4, checkType: 'O' },
      oss: { art: 'arts. 118 to 125.ho (special schemes): non-Union scheme arts. 119 to 125; Union scheme arts. 125.a to 125.h; import scheme arts. 125.ha to 125.hk; special arrangement for import VAT arts. 125.hl to 125.ho (art. 125.hp deleted by NN 113/2022). In force 1 July 2021 (NN 138/2020)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2020_12_138_2626.html', checked: GV4, checkType: 'O' },
      smallbiz: { art: 'art. 90 (replaced by NN 152/2024, from 1 January 2025): exemption for taxpayers established in Croatia with annual domestic turnover up to EUR 60,000; a taxpayer established in another member state may use it if its EU turnover is up to EUR 100,000 and its Croatian supplies are up to EUR 60,000 (art. 90(2)); cross-border exemption identification number = OIB + "EX" (art. 90(5) and (6)); procedure in arts. 90.a to 90.i', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_152_2508.html', checked: GV4, checkType: 'O' },
      reporting: { art: 'Zakon o fiskalizaciji NN 89/2025, arts. 47 to 53: issuer and recipient fiscalise every eRačun (issuer when issuing, recipient within 5 working days); eReporting of supplies where no eRačun could be issued (art. 51); rejections (recipient, art. 52) and payments (issuer, art. 53) reported by the 20th of the following month. In force 1 January 2026', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
      penalties: { art: 'Zakon o fiskalizaciji NN 89/2025, arts. 71 to 73: a legal person that does not issue, receive or fiscalise an eRačun is fined EUR 3,980 to 66,360 (art. 71(1)(3)); late or incorrect fiscalisation of an eRačun, EUR 2,650 to 66,360 (art. 72(1)(9)); a missing or wrong KPD code, EUR 1,320 to 26,540 (art. 73(1)(18)). VAT Act penalty articles not yet checked', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
    } },
  { id: 'cy', code: 'CY', name: 'Cyprus', level: 'ms', lang: ['Greek'], access: 'Free (cylaw.org); Greek only; the Tax Department publishes English guidance, not law',
    main: { title: 'Ο περί Φόρου Προστιθέμενης Αξίας Νόμος του 2000 (VAT Law)', cite: '95(I)/2000', url: null, type: O, checked: null },
    rules: [], lastAmendment: null, topics: {} },
  { id: 'cz', code: 'CZ', name: 'Czechia', level: 'ms', lang: ['Czech'], access: 'Free; Czech only',
    main: { title: 'Zákon č. 235/2004 Sb., o dani z přidané hodnoty', cite: '235/2004 Sb.', url: null, type: O, note: 'Title and number as the European Commission gives them. The act could not be opened (e-Sbírka refuses the proxy), so its text was not read.', checked: '2026-12-09', checkType: 'O' },
    rules: [], lastAmendment: null,
    // Country verification CZ (CV-CZ rows 4 to 21, 9 December 2026). Czech government hosts refuse the proxy and e-Sbírka is a
    // lead only, so every section number rests on Financial Administration extracts (S); rates opened on TEDB (O).
    topics: {
      content: { art: '§ 29', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: '§ 28 (within 15 days of the day the duty to declare tax arose; for the cases in § 28(4), 15 days from the end of the month)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: '§ 30 (simplified tax document up to CZK 10,000 including VAT); § 30a (its content)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/predbezne-informace-k-vyplneni-kontrolniho-hlaseni.pdf', checked: '2026-12-09', checkType: 'S' },
      retention: { art: '§ 35 (10 years from the end of the tax period in which the supply took place; storage outside Czechia must be notified to the tax office in advance)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: '§ 26 (a tax document may be on paper or electronic; electronic use needs the customer’s consent, which may be tacit). B2G: § 221 of Act No. 134/2016 Coll. on Public Procurement (authorities may not reject an EN 16931 e-invoice; in force 1 October 2016)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Fakturace-dotazy_na_web.PDF', checked: '2026-12-09', checkType: 'S' },
      reverse: { art: '§ 92a (domestic reverse charge between VAT payers); § 92e (construction and assembly work, CZ-CPA 41 to 43; since 1 July 2017 also the provision of workers for such work); other cases not checked', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/RPDP_2017.pdf', checked: '2026-12-09', checkType: 'S' },
      rates: { art: '§ 47: 21% standard, 12% reduced; books exempt with the right to deduct (§ 71i)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      oss: { art: '§ 110a ff. (zvláštní režim jednoho správního místa: Union, non-Union and import schemes); administered by the Tax Office for the South Moravian Region (Brno I); registration and returns through the Moje daně portal', url: 'https://financnisprava.gov.cz/cs/mezinarodni-spoluprace/mezinarodni-spoluprace-a-dph/one-stop-shop-oss', checked: '2026-12-09', checkType: 'S' },
      smallbiz: { art: '§ 6 (from 1 January 2025: domestic turnover above CZK 2,000,000 in a calendar year makes a business a VAT payer from 1 January of the next year; above CZK 2,536,500, from the day after; registration within 10 working days)', url: 'https://financnisprava.gov.cz/cs/financni-sprava/novinky/novinky-2025/informace-ke-zmenam-v-platcovstvi-dph-2025', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: '§§ 101c to 101i: VAT control statement (kontrolní hlášení), electronic XML, since January 2016; legal persons file monthly within 25 days of the end of the month (§ 101e), natural persons with each VAT return', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2015Pravni_ramec_KontHlas.pdf', checked: '2026-12-09', checkType: 'S' },
      penalties: { art: '§ 101h (control statement: CZK 1,000 for a late filing without a request; CZK 50,000 when not filed even in the substitute period; up to CZK 500,000 for seriously obstructing tax administration; other tiers, the 2023 exceptions and halving not checked). Invoice penalties not checked', url: 'https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/sankce', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'dk', code: 'DK', name: 'Denmark', level: 'ms', lang: ['Danish'], access: 'Free (Retsinformation); Danish only; English guidance on skat.dk is not law',
    main: { title: 'Bekendtgørelse af lov om merværdiafgift (momsloven)', cite: 'LBK nr. 209 af 27/02/2024', url: 'https://www.retsinformation.dk/api/pdf/241297', type: O, note: 'Shown as in force (Gældende) in a print of 30 November 2026; amended since by Lov 332/2024, LOV 1473, 1489, 1693, 1694, 1695 and 1703 of December 2024, Lov 1783 of 29/12/2025, LOV 763 of 08/09/2026 and LOV 1001 of 17/11/2026.', checked: GV4, checkType: 'O' },
    rules: [{ title: 'Momsbekendtgørelsen', cite: 'BEK nr. 1435 af 29/11/2023', url: 'https://www.retsinformation.dk/eli/lta/2023/1435', type: O, checked: CHECKED }],
    lastAmendment: null,
    topics: {
      retention: { art: 'Bogføringsloven (Lov 700/2022) § 12(1): 5 years from the end of the financial year the material relates to (§ 12(2): not retail till rolls)', url: 'https://www.retsinformation.dk/eli/lta/2022/700', checked: GV4, checkType: 'O' },
      einvoice: { art: 'Bogføringsloven § 15(1)(3): digital bookkeeping systems must support automatic sending and receiving of e-invoices (whether a PDF counts is not yet checked)', url: 'https://www.retsinformation.dk/eli/lta/2022/700', checked: GV4, checkType: 'O' },
    } },
  { id: 'ee', code: 'EE', name: 'Estonia', level: 'ms', lang: ['Estonian'], access: 'Free (Riigi Teataja); Estonian only',
    main: { title: 'Käibemaksuseadus (KMS, VAT Act)', cite: 'KMS', url: 'https://www.riigiteataja.ee/akt/130062026129', type: O, note: 'Consolidated version RT I, 30.06.2026, 129, in force from 1 October to 31 December 2026. The address changes with every version; no later version was visible on 10 December 2026.', checked: '2026-12-09', checkType: 'O' },
    rules: [], lastAmendment: null,
    // Country verification EE (CV-EE rows 15 to 26, 9 December 2026). Read through the Riigi Teataja public XML API (the HTML pages are a
    // JavaScript shell); all rows O. Penalties are the general rule only (MKS § 154); no invoice-specific fine was found.
    topics: {
      content: { art: '§ 37 lg 7–8 (invoice particulars; lg 8 adds references and marks such as „pöördmaksustamine”)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      deadline: { art: '§ 37 lg 1: within 7 calendar days of dispatch, availability or provision (or of the last day of the § 11(4) period); lg 2: within 7 days of a payment received where the supply arises on payment; lg 2¹: by the 15th of the following month for intra-EU supplies of goods and § 10(4) p 9 services to a taxable person of another member state', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: '§ 37 lg 9–10: up to EUR 160 excluding VAT, only for passenger transport and for invoices printed by parking machines, automatic fuel-station payment terminals and similar devices; lg 10 sets the minimum content', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      retention: { art: '§ 36 lg 1 p 1: copies of issued invoices and invoices received kept 7 years from issue or receipt, in original form', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: 'Raamatupidamise seadus § 7¹ lg 3, 7: a business registered as an e-invoice recipient may demand an e-invoice from the seller; EN 16931-1 is presumed correct, other standards by agreement (in force since 1 July 2025)', url: 'https://www.riigiteataja.ee/akt/110072025003', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: '§ 41¹ (domestic: immovables, metal waste, investment gold, precious metals and listed metal products sold between taxable persons; the buyer accounts for the VAT and the invoice says „pöördmaksustamine”, lg 5); § 3 lg 4 p 2 (services from a foreign business not registered in Estonia); § 37 lg 8 p 2 (the mark)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '§ 15: 24% standard (lg 1); 13% accommodation (lg 1¹); 9% books and educational literature, listed medicines and hygiene products, press (lg 2); 0% exports, intra-EU supplies of goods, international transport and other cases (lg 3–4)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      oss: { art: '§ 43 (special scheme for services, intra-EU distance sales of goods and goods supplied through online marketplaces: Union and non-Union schemes); § 43¹ (distance sales of goods imported from outside the EU, consignments up to EUR 150: IOSS); § 43² (special arrangement for declaring and paying VAT on imported goods up to EUR 150)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: '§ 19 lg 1: duty to register once turnover with the place of supply in Estonia exceeds EUR 40,000 in the calendar year; § 19¹: small-business scheme for an Estonian business supplying in other member states (EU-wide turnover not above EUR 100,000)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: '§ 27 lg 1: monthly VAT return by the 20th of the following month, with an annex reporting invoices issued to and received from legal persons, sole traders and public bodies; § 28 lg 2: intra-EU transactions report by the 20th of the following month; real-time reporting is planned for 2027 and is not yet law (Commission page, 14 October 2026)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'KMS has no fine provision of its own for invoices (it refers to Maksukorralduse seadus §§ 154 and 156 only in the tax-warehouse rules). MKS § 154 lg 1–2: failing to meet bookkeeping requirements and similar breaches is punished with a fine of up to 300 fine units, and up to EUR 3,200 for a legal person; no invoice-specific penalty was found', url: 'https://www.riigiteataja.ee/akt/121112026004', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'fi', code: 'FI', name: 'Finland', level: 'ms', lang: ['Finnish', 'Swedish'], access: 'Free (Finlex); the English translation is outdated and unofficial',
    main: { title: 'Arvonlisäverolaki (VAT Act)', cite: '1501/1993', url: 'https://www.finlex.fi/en/legislation/1993/1501', type: O, checked: GV4, checkType: 'O' },
    rules: [], lastAmendment: null,
    // Country verification FI (CV-FI rows 17 to 26, 9 December 2026). Finlex opened (law text read from the page data); all rows O.
    // Section numbers of Act 768/2016 §§ 36, 38 and 39 and Kirjanpitolaki 2:10 come from the contents order (medium). VML § 22 a amount not checked.
    topics: {
      content: { art: '§ 209 e (mandatory invoice markings; § 209 b is the duty to issue an invoice)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: GV4, checkType: 'O' },
      deadline: { art: '§ 209 c: invoice for an intra-EU supply of goods by the 15th of the month after the delivery month. No deadline for other invoices found in the VAT Act', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: '§ 209 f(1): invoices up to EUR 400 in total, retail sales almost only to private persons, restaurant, meal and passenger-transport invoices, and parking-meter printouts need only reduced content', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      retention: { art: 'Kirjanpitolaki 1336/1997, 2 luku 10 §: vouchers (invoices) at least 6 years from the end of the year the financial year ended; ledgers and financial statements at least 10 years from the end of the financial year. VAT Act § 209 g: authenticity, integrity and legibility until the end of the retention period', url: 'https://www.finlex.fi/fi/lainsaadanto/1997/1336', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: 'Act 241/2019 §§ 3 and 4: contracting entities must receive and process EN 16931 e-invoices (central government from 1 April 2019, others from 1 April 2020); contracting entities and traders with financial-year turnover over EUR 10,000 may ask for an e-invoice (from 1 April 2020). VAT Act § 209 d: any invoice may be issued electronically with the recipient’s consent. No general B2B mandate', url: 'https://www.finlex.fi/fi/lainsaadanto/2019/241', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: '§§ 8 a to 8 d and 9 (buyer liable, among others: emission allowances, construction services, foreign sellers without a fixed establishment); the invoice must carry the mark "käännetty verovelvollisuus" (§ 209 e)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '§ 84: 25.5% standard; § 85(1): 13.5% reduced (since 1 January 2026, Act 1358/2025; earlier 14%); § 85 a: 10% for newspapers and periodicals', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      oss: { art: '§§ 133 d to 133 j (non-Union scheme), §§ 133 k to 133 q (Union scheme), §§ 133 r to 133 z (import scheme, consignments up to EUR 150)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: '§ 3: no VAT liability if turnover in the current and previous calendar year is at most EUR 20,000 (registration at own request possible; in force since 1 January 2025, Act 448/2024); § 3 a: EU turnover limit of EUR 100,000 for sellers established in another member state', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'Monthly summary statement for intra-EU supplies, due by the 20th of the following month (§ 162); VAT return by the general due date of the second month after the period (Act 768/2016); no real-time reporting yet (Commission page)', url: 'https://www.finlex.fi/fi/lainsaadanto/2016/768', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Late VAT return: late-filing fee of EUR 3 a day up to EUR 135, plus 2% of the tax if more than 45 days late (Act 768/2016 § 36); tax increase 10%, 15% to 50% in listed cases, 25% of an estimated amount (§ 38); neglect fee up to EUR 5,000 (§ 39); summary-statement defaults: Act 1558/1995 § 22 a (amount not checked)', url: 'https://www.finlex.fi/fi/lainsaadanto/2016/768', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'gr', code: 'GR', name: 'Greece', level: 'ms', lang: ['Greek'], access: 'Free (et.gr, aade.gr); Greek only',
    main: { title: 'Κώδικας Φόρου Προστιθέμενης Αξίας (VAT Code)', cite: "ν. 5144/2024, ΦΕΚ Α' 162/11.10.2024", url: 'https://api.et.gr/apiFEK/1/2024/162/pdf', type: O, note: 'Gazette text of 2024; amended since (for example by ν. 5222/2025). Codified texts: AADE (to 31.12.2024) and the Ministry of Finance (to ν. 5259/2025).', checked: '2026-12-09', checkType: 'S' },
    rules: [], lastAmendment: null,
    // Country verification GR (CV-GR rows 21 to 32, 9 December 2026, type S except rates and reporting: aade.gr returns 403, et.gr and minfin.gov.gr refuse the proxy). reverse and oss not yet checked.
    topics: {
      content: { art: 'art. 9 ν. 4308/2014 (Greek Accounting Standards: mandatory invoice content); e-invoices issued through a provider also show the issue time, the MARK and a QR code (AADE decision A.1112/2025)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: 'art. 11 ν. 4308/2014 (no later than the 15th day of the month after delivery or dispatch of the goods or completion of the service; other rules for continuing supplies)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: 'art. 10 ν. 4308/2014 (amount up to €100, or a document under art. 8(3); amended by ν. 5222/2025)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },
      retention: { art: 'art. 7 ν. 4308/2014 (accounting records kept for the longer of five years from the end of the period or the time set by other legislation)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: 'art. 14(1) ν. 4308/2014; decision A.1128/2025, as amended by A.1044/2026 and A.1197/2026, sets the scope and start dates of mandatory B2B e-invoicing (transposing Art. 1(2) and (3) of Directive (EU) 2025/516)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1128-15-09-2025', checked: '2026-12-09', checkType: 'S' },
      rates: { art: '24% standard; 13% for the goods and services in Annex III of the VAT Code, 6% for items listed there; 17% on Leros, Lesvos, Kos, Samos and Chios (TEDB, situation 1 January 2026; article number not yet checked)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'art. 44α (exemption where turnover does not exceed €10,000 in the current and the previous calendar year; ends from the transaction that exceeds it; invoices say "Χωρίς Φόρο Προστιθέμενης Αξίας – Απαλλαγή μικρών επιχειρήσεων")', url: 'https://www.aade.gr/sites/default/files/2026-01/FAQs_eidiko_kathestos_mikrwn_epixeir.pdf', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'myDATA real-time reporting of income and expense data (base decision A.1138/2020, not opened); VAT returns pre-filled from myDATA data since 1 January 2024 (decision A.1020/2024)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Not issuing a required e-invoice counts as not issuing an invoice; Tax Procedure Code (ν. 5104/2024) penalties apply (AADE circular E.2004/2026; article and amounts not yet checked)', url: 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'hu', code: 'HU', name: 'Hungary', level: 'ms', lang: ['Hungarian'], access: 'Free (njt.jog.gov.hu); Hungarian only',
    main: { title: '2007. évi CXXVII. törvény az általános forgalmi adóról (Áfa tv.)', cite: '2007. évi CXXVII. törvény', url: 'https://njt.jog.gov.hu/jogszabaly/2007-127-00-00', type: O, checked: '2026-12-09', checkType: 'S' },
    rules: [{ title: '23/2014. (VI. 30.) NGM rendelet (invoicing and receipt rules; § 11/A: tax-inspection data export function of invoicing software; current status of § 11/A not checked)', cite: '23/2014. (VI. 30.) NGM', url: 'https://njt.hu/jogszabaly/2014-23-20-2X', type: O, checked: CHECKED }],
    lastAmendment: null,
    // Country verification HU (CV-HU rows 17 to 28, 9 December 2026). The Áfa tv. could not be opened (njt hosts blocked):
    // deadline, simplified, retention, reverse, oss and penalties stay not yet checked.
    topics: {
      content: { art: '§ 169', url: 'https://nav.gov.hu/ado/afa/A_teljesites_idopontja_a_modosito_szamlan', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: '§ 163(1) (no later than the date of supply; other deadlines for listed cases)', checked: GV4, checkType: 'S' },
      einvoice: { art: "§ 175 (EDI invoicing needs a prior written agreement; other e-invoices need the recipient's consent unless legislation provides otherwise; per the Commission's country page, the Act itself not opened)", url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '27% standard; 18% and 5% reduced; 0% for daily newspapers (TEDB, situation 1 July 2026; sections of the Áfa tv. not yet checked)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'Subjective exemption (alanyi adómentesség): turnover threshold HUF 20 million for 2026, HUF 22 million from 2027 (per NAV; section of the Áfa tv. not yet checked)', url: 'https://nav.gov.hu/ado/afa/2027-tol_emelkedik_az_alanyi_adomentesseg_ertekhatara', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'Real-time invoice data reporting to NAV Online Számla for invoices under Hungarian invoicing rules, with statutory exceptions (section of the Áfa tv. not yet checked)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'ie', code: 'IE', name: 'Ireland', level: 'ms', lang: ['English'], access: 'Free (Irish Statute Book, Law Reform Commission)',
    main: { title: 'Value-Added Tax Consolidation Act 2010 (No. 31 of 2010), revised text', cite: 'No. 31 of 2010', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html', type: O, checked: GV4, checkType: 'O' },
    rules: [{ title: 'Value-Added Tax Regulations 2010 (Reg. 20 was amended from 1 January 2013 by S.I. 458/2012; the made text is not current)', cite: 'S.I. No. 639/2010', url: 'https://www.irishstatutebook.ie/eli/2010/si/639/made/en/print', type: O, checked: CHECKED }],
    lastAmendment: null,
    // Country verification IE (CV-IE rows 16 to 22, 9 December 2026): seven topics filled from the revised VAT Consolidation Act (O).
    topics: {
      content: { art: 'Reg. 20(2) of S.I. 639/2010 (as made)', url: 'https://www.irishstatutebook.ie/eli/2010/si/639/made/en/print', checked: GV4, checkType: 'O' },
      deadline: { art: 's. 70(1) and Reg. 23 of S.I. 639/2010: within the 15 days following the end of the month in which the goods or services were supplied (Reg. 23(a)); for payment received before the supply is completed, within the 15 days following the end of the month in which the payment was received (s. 70(2), Reg. 23(g)). Reg. 23 as amended by S.I. 458/2012; later amendments not checked.', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/70/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: 's. 66(1)(b): a simplified invoice \'to the amount of € 100 or less, in respect of each such supply\', when supplying another accountable person, a public body or a person with an exempted activity', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/66/revised/en/html', checked: GV4, checkType: 'O' },
      retention: { art: 's. 84(3): 6 years from the date of the latest transaction the records relate to. Longer where the transaction is subject to an inquiry or investigation, a claim, an appeal or proceedings (s. 84). s. 84(1) is the duty to keep full and true records.', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/84/revised/en/html', checked: GV4, checkType: 'O' },
      einvoice: { art: 's. 66(2A) (controls on authenticity of origin, integrity of content, audit trail)', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/66/revised/en/html', checked: GV4, checkType: 'O' },
      reverse: { art: 's. 12 (the customer accounts for VAT on services received from a supplier established outside the State); s. 16 domestic reverse charge: greenhouse gas emission allowances (16(2)), construction operations received by a principal under RCT (16(3)), scrap metal (16(4)), construction work between connected persons (16(5)), gas and electricity supplied to taxable dealers (16(6)), gas and electricity certificates (16(7))', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/16/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      rates: { art: 's. 46(1): 23% standard; 13.5% (Sch. 3); 9% (Sch. 3 paras 7(a), 7A, 12 and 12A, and since 1 July 2026 paras 3(1), 3(3) and 13(3); also, until 31 December 2030, gas and electricity (para 17(2) and (3)) and para 9B); 4.8% livestock; 0% (Sch. 2)', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/46/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'Part 10, Chapter 2: s. 91A definitions; ss. 91B and 91C non-Union scheme; ss. 91D and 91E Union scheme; s. 91G electronic interfaces; ss. 91I to 91K import scheme (IOSS)', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/91D/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 's. 6(1)(c) and (d) with s. 2(1): not an accountable person, unless electing, where turnover in the current or previous calendar year has not exceeded €85,000 (goods threshold, where at least 90% of turnover is from taxable goods) or €42,500 (services threshold); thresholds since 1 January 2025 (Finance Act 2024, s. 78). ss. 92B to 92D: cross-border special scheme for small enterprises', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/6/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'No real-time or e-invoice reporting in force (planned from 1 November 2028 for Phase One businesses). s. 76(1): VAT return and payment within 9 days after the 10th day of the month following the taxable period; s. 82: statement of intra-Community supplies of goods, for monthly supplies by the 23rd day of the following month (s. 82(3)(a)); s. 83: statement of intra-Community supplies of services', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/76/revised/en/html', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 's. 115(1)(a): €4,000 for not complying with the invoicing rules (Part 9, Chapter 2, ss. 66 to 73) or the regulations on them; s. 115(2): €4,000 for an unregistered person who issues an invoice showing VAT', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/115/revised/en/html', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'ro', code: 'RO', name: 'Romania', level: 'ms', lang: ['Romanian'], access: 'Free (legislatie.just.ro); Romanian only',
    main: { title: 'Legea nr. 227/2015 privind Codul fiscal (Title VII, TVA)', cite: 'Legea 227/2015', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', type: O, note: 'Monitorul Oficial 688 of 10 September 2015; in force since 1 January 2016. The portal could not be opened; title and publication seen in search extracts.', checked: '2026-12-09', checkType: 'S' },
    rules: [
      { title: 'Ordonanța de urgență nr. 120/2021 (RO e-Factura)', cite: 'OUG 120/2021', url: 'https://legislatie.just.ro/Public/DetaliiDocument/247243', type: O, checked: '2026-12-09' },
      { title: 'Ordonanța de urgență nr. 89/2025 (amends OUG 120/2021), Monitorul Oficial 1203 of 24 December 2025', cite: 'OUG 89/2025', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', type: O, checked: CHECKED },
      { title: 'Legea nr. 88/2026 (amends art. 10^10 OUG 120/2021), Monitorul Oficial 459 of 29 May 2026', cite: 'Legea 88/2026', url: 'https://legislatie.just.ro/Public/DetaliiDocument/311108', type: O, checked: '2026-12-09' },
    ],
    lastAmendment: { text: 'Law 88/2026 of 29 May 2026 (e-Factura amendments apply from 1 June 2026)', checked: '2026-12-09' },
    // Country verification RO (CV-RO rows 15 to 26, 9 December 2026). Romanian hosts refuse the proxy, so the rows rest on search
    // extracts except rates (TEDB, O). retention not yet checked: Law 82/1991 art. 25 gives 10 years in older and 5 in newer text.
    topics: {
      content: { art: 'Cod fiscal art. 319 (mandatory content, incl. the mention \'taxare inversă\'; paragraph number not yet checked)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: 'art. 319(16): the invoice is issued by the 15th day of the month after the chargeable event, unless already issued', url: 'https://legislatie.just.ro/Public/DetaliiDocument/315385', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: 'Cod fiscal art. 319: a simplified invoice is allowed where the invoice value including VAT is not more than EUR 100 (paragraph number differs between consolidations; not stated)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: 'OUG 120/2021 art. 10(7), as amended by OUG 89/2025: 5 working days from issue, from 1 January 2026; art. 10^1(2^1) sets the same deadline for B2C', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', checked: '2026-12-09', checkType: 'S' },
      reverse: { art: 'art. 331 (both supplier and customer VAT-registered); the invoice carries "taxare inversă" (art. 319(20)(m))', checked: '2026-12-09', checkType: 'S' },
      rates: { art: 'art. 291: 21% standard; 11% reduced (art. 291(2)), since 1 August 2025 (Law 141/2025)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'Cod fiscal art. 315 (Union scheme), art. 314 (non-Union scheme), art. 315^2 (import scheme); quarterly return form 398', url: 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/one_stop_shop', checked: '2026-12-09', checkType: 'S' },
      smallbiz: { art: 'Cod fiscal art. 310: exemption up to RON 395,000 annual turnover, from 1 September 2025 (OG 22/2025); registration by the date the ceiling is exceeded', url: 'https://static.anaf.ro/static/3/Cluj/20250912120026_cj_%20plafon_tva_12sep2025.pdf', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'SAF-T (D406): due the last calendar day of the month after the reporting period (month or quarter); small taxpayers since 1 January 2025 (ANAF Order 407/2025)', url: 'https://static.anaf.ro/static/3/Cluj/20250627121421_cj_saft_27iun2025pdf.pdf', checked: '2026-12-09', checkType: 'S' },
      penalties: { art: 'OUG 120/2021 art. 13^2: fine of 15% of the invoice total for a B2B invoice not issued under art. 10(1) (also for the recipient who records it); late transmission RON 5,000–10,000 (large taxpayers), 2,500–5,000 (medium), 1,000–2,500 (other legal persons and individuals)', url: 'https://static.anaf.ro/static/10/Galati/Vrancea/termene-E-factura.pdf', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'pt', code: 'PT', name: 'Portugal', level: 'ms', lang: ['Portuguese'], access: 'Free (DRE, Portal das Finanças); Portuguese only; AT has English pages (not law)',
    main: { title: 'Código do IVA (CIVA), Decreto-Lei n.º 394-B/84, de 26 de dezembro, consolidated', cite: 'DL 394-B/84', url: 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2008-34500675', type: O, checked: '2026-12-09', checkType: 'S' },
    rules: [{ title: 'Decreto-Lei n.º 28/2019, de 15 de fevereiro (invoicing software)', cite: 'DL 28/2019', url: 'https://files.dre.pt/1s/2019/02/03300/0124401256.pdf', type: O, checked: CHECKED }],
    lastAmendment: { text: 'Decreto-Lei n.º 35/2025 of 24 March 2025 (art. 53); the Portal das Finanças consolidation is updated to Lei n.º 65/2026 (content not checked)', checked: CHECKED },
    // Country verification PT (CV-PT rows 9 to 20, 9 December 2026, type S: the CIVA hosts refuse the proxy). oss not yet checked.
    topics: {
      content: { art: 'art. 36, n.º 5 (dated, sequentially numbered, with the listed elements)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: 'art. 36, n.º 1 (by the 5th working day after the tax becomes due)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: 'art. 40 (EUR 1,000 for retailers selling goods to non-taxable persons; EUR 100 for other supplies; excluding VAT)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva40.aspx', checked: '2026-12-09', checkType: 'S' },
      retention: { art: 'art. 52 (records and supporting documents kept for the next 10 calendar years; wording from Decreto-Lei 49/2025, from 1 July 2025)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva52.aspx', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: "art. 36, n.º 10 (an electronic invoice needs the recipient's acceptance; authenticity of origin, integrity of content and legibility must be guaranteed)", url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx', checked: '2026-12-09', checkType: 'S' },
      reverse: { art: "art. 2, n.º 1, al. j) (construction services: the buyer established in Portugal is liable) and the other cases of art. 2, n.º 1; art. 36, n.º 13 (invoice wording 'IVA - autoliquidação')", url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/despesa/civa/Documents/Vinculativa_17822.pdf', checked: '2026-12-09', checkType: 'S' },
      rates: { art: 'art. 18 (mainland: 6% List I, 13% List II, 23% other supplies; the Azores and Madeira set lower rates under art. 18(3))', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/pages/iva18.aspx', checked: '2026-12-09', checkType: 'S' },
      smallbiz: { art: 'art. 53 (exemption up to EUR 15,000 turnover in the previous year; ends in-year if exceeded by more than 25%, that is EUR 18,750)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/artigo-53-o-do-civa.aspx', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'art. 41 (periodic VAT return by the 20th of the second month after the month or quarter; monthly from EUR 650,000 prior-year turnover); invoice data reported to the AT (e-Fatura) by the 5th of the following month', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva41.aspx', checked: '2026-12-09', checkType: 'S' },
      penalties: { art: 'RGIT art. 128(2) (certified billing software not used where required: EUR 1,500 to 18,750; wording from Lei 7/2021)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/rgit/Pages/rgit-artigo-128-ordm-ra2021_02.aspx', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'sk', code: 'SK', name: 'Slovakia', level: 'ms', lang: ['Slovak'], access: 'Free (Slov-Lex); Slovak only',
    main: { title: 'Zákon č. 222/2004 Z. z. o dani z pridanej hodnoty', cite: '222/2004 Z. z.', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2004/222/20260101', type: O, note: 'Consolidated version from 1 January 2026, which Slov-Lex gives as the current version on 9 December 2026. The page needs JavaScript; its text was not read.', checked: '2026-12-09', checkType: 'O' },
    rules: [{ title: 'Zákon č. 385/2025 Z. z. (e-invoicing; amends 222/2004)', cite: '385/2025 Z. z.', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', type: O, checked: '2026-12-09' }],
    lastAmendment: { text: 'Act 385/2025 Z. z. (promulgated 19 December 2025; per the Financial Administration)', checked: CHECKED },
    // Country verification SK (CV-SK rows 16 to 27, 9 December 2026). financnasprava.sk refuses the proxy and www.slov-lex.sk
    // serves only a JavaScript shell, so the rows rest on search extracts except main and rates (O). oss and penalties not yet checked.
    topics: {
      content: { art: '§ 74(1)', url: 'https://podpora.financnasprava.sk/227408-N%C3%A1le%C5%BEitosti-fakt%C3%BAry', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: '§ 73 (15 days from the supply); § 75 (summary invoice covering at most one calendar month, issued within 15 days of the end of that month)', url: 'https://podpora.financnasprava.sk/677075-Vyhotovenie-fakt%C3%BAry-platite%C4%BEom', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: '§ 74(3) (simplified invoice; an eKasa cash-register receipt counts as one up to EUR 400 including VAT)', url: 'https://podpora.financnasprava.sk/405217-Pokladni%C4%8Dn%C3%BD-doklad-z-pokladnice-e-kasa-klient', checked: '2026-12-09', checkType: 'S' },
      retention: { art: '§ 76 (copies of issued and received invoices kept for 10 years after the end of the year they relate to)', url: 'https://podpora.financnasprava.sk/804707-Uchov%C3%A1vanie-fakt%C3%BAr', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: 'Act 385/2025 Z. z.: domestic B2B e-invoicing from 1 January 2027 (Financial Administration FAQ)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf', checked: '2026-12-09', checkType: 'S' },
      reverse: { art: '§ 69(12) (domestic reverse charge between VAT payers; letter j: construction work in section F of the CPA)', url: 'https://podpora.financnasprava.sk/262148-Uplat%C5%88ovanie--69-ods-12-p%C3%ADsm-j-z%C3%A1kona-o-DPH-v-pr%C3%ADpade-spr%C3%A1vcov-bytov%C3%BDch-domov', checked: '2026-12-09', checkType: 'S' },
      rates: { art: '23% standard; 19% and 5% reduced (5% goods in Annex 7, accommodation in Annex 7a)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: '§ 4 (registration once turnover exceeds EUR 50,000 in a calendar year: VAT payer from 1 January of the next year, or from the supply that takes turnover above EUR 62,500)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/registracna-povinnost-pre-dph', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: '§ 78a (control statement filed electronically within 25 days of the end of each tax period; abolished after 30 June 2030); from 1 January 2027 data from e-invoices sent through Peppol is reported through the access points (Act 385/2025)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/kontrolny-vykaz-dph', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'si', code: 'SI', name: 'Slovenia', level: 'ms', lang: ['Slovenian'], access: 'Free (PISRS); Slovenian only',
    main: { title: 'Zakon o davku na dodano vrednost (ZDDV-1)', cite: 'ZDDV-1', url: 'https://pisrs.si/pregledPredpisa?id=ZAKO4701', type: O, checked: '2026-12-09', checkType: 'S' },
    rules: [
      { title: 'Pravilnik o izvajanju Zakona o davku na dodano vrednost', cite: 'Pravilnik ZDDV-1', url: 'https://pisrs.si/pregledPredpisa?id=PRAV7542', type: O, checked: CHECKED },
      { title: 'Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED)', cite: 'Uradni list RS 85/2025', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', type: O, checked: CHECKED },
    ],
    lastAmendment: { text: 'ZIERDED, Uradni list RS 85/2025 (adopted 23 October 2025, published 6 November 2025, in force 6 December 2025); later ZDDV-1 amendments not checked', checked: CHECKED },
    // Country verification SI (CV-SI rows 10 to 20, 9 December 2026). Slovenian hosts refuse the proxy (pisrs.si answers 407), so most
    // rows rest on search extracts; rates is O. deadline and penalties not yet checked (no verbatim official text).
    topics: {
      content: { art: 'art. 82', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: 'art. 83: to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to EUR 100 excluding VAT', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc', checked: '2026-12-09', checkType: 'S' },
      retention: { art: 'ZDDV-1: 10 years after the end of the year the invoices relate to; 20 years for invoices relating to immovable property (article number, art. 86 in summaries, not seen verbatim)', url: 'https://spot.gov.si/sl/teme/vodenje-poslovnih-knjig', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: 'ZIERDED art. 28(1): B2B e-invoicing from 1 January 2028; chapter 4 applies from 1 April 2027', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', checked: '2026-12-09', checkType: 'S' },
      reverse: { art: 'art. 76.a (invoice marking for reverse-charge supplies)', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Mehanizem_obrnjene_davcne_obveznosti_v_dolocenih_sektorjih.doc', checked: '2026-12-09', checkType: 'S' },
      rates: { art: 'art. 41: 22% general; 9.5% reduced (Annex I); 5% special reduced (Annex IV)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'ZDDV-1 special schemes VEM-OSS, from 1 July 2021; registration and returns through eDavki (article numbers not yet checked)', url: 'https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/davek_na_dodano_vrednost_ddv/', checked: '2026-12-09', checkType: 'S' },
      smallbiz: { art: 'art. 94: exempt if turnover in Slovenia did not exceed EUR 60,000 in the previous calendar year and does not exceed it in the current year; within the year the exemption continues until turnover exceeds EUR 66,000', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Splosno_o_DDV.doc', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'No real-time reporting. For tax periods from 1 July 2025 the records of VAT charged and VAT deducted are submitted electronically; FURS then prepares a pre-filled VAT return, delivered through eDavki, which counts as the return unless the taxpayer files one', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Evidenci_obracunanega_DDV_in_odbitka_DDV_ter_predizpolnitev_obracuna_DDV.doc', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'se', code: 'SE', name: 'Sweden', level: 'ms', lang: ['Swedish'], access: 'Free (riksdagen.se); Swedish only; no official English translation',
    main: { title: 'Mervärdesskattelag (2023:200)', cite: 'SFS 2023:200', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', type: O, checked: GV4, checkType: 'O' },
    rules: [{ title: 'Bokföringslag (1999:1078)', cite: 'SFS 1999:1078', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/', type: O, checked: CHECKED }],
    lastAmendment: null,
    topics: {
      content: { art: '17 kap. 24 § (25 §: items 9 to 11 may be omitted where the buyer owes the VAT)', checked: GV4, checkType: 'O' },
      simplified: { art: '17 kap. 26 § (up to SEK 4,000 including VAT, or where trade practice makes full content difficult); minimum content 28 §', checked: GV4, checkType: 'O' },
      retention: { art: 'Bokföringslagen 7 kap. 2 §: until the end of the seventh year after the end of the calendar year in which the financial year ended', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/', checked: GV4, checkType: 'O' },
      smallbiz: { art: '18 kap. (Lag 2024:942): annual domestic turnover not above SEK 120,000 in the calendar year or either of the two preceding years', checked: GV4, checkType: 'O' },
    } },
  { id: 'lv', code: 'LV', name: 'Latvia', level: 'ms', lang: ['Latvian'], access: 'Free (likumi.lv); Latvian only',
    main: { title: 'Pievienotās vērtības nodokļa likums (VAT Act)', cite: 'PVN likums', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', type: O, checked: GV4, checkType: 'O' },
    rules: [
      { title: 'Grāmatvedības likums (Accounting Law; structured e-invoices, art. 11(14) to (16))', cite: 'Grāmatvedības likums', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', type: O, checked: '2026-12-09' },
      { title: 'Grozījumi Grāmatvedības likumā, 5 June 2025 (B2B moved to 1 January 2028), Latvijas Vēstnesis 111, 11.06.2025', cite: 'Law of 5 June 2025', url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: O, checked: '2026-12-09' },
      { title: 'Ministru kabineta noteikumi Nr. 749, 9 December 2025 (e-invoice circulation and submission to VID), Latvijas Vēstnesis 240, 12.12.2025', cite: 'MK noteikumi Nr. 749', url: 'https://likumi.lv/ta/id/365040', type: O, checked: '2026-12-09' },
      { title: 'Ministru kabineta noteikumi Nr. 154, 9 April 2019 (B2G e-invoice standard and channels)', cite: 'MK noteikumi Nr. 154', url: 'https://likumi.lv/ta/id/306273', type: O, checked: '2026-12-09' },
    ],
    lastAmendment: { text: 'Amendments to the Accounting Law on structured e-invoices (adopted 5 June 2025)', checked: CHECKED },
    // Country verification LV (CV-LV rows 12 to 19, 9 December 2026, all O on likumi.lv).
    topics: {
      content: { art: 'art. 125(1) (point 14: \'pašaprēķins\' where the recipient issues the invoice under art. 130)', checked: GV4, checkType: 'O' },
      deadline: { art: 'art. 131 (invoice issue deadlines; art. 130 is recipient self-billing)', checked: GV4, checkType: 'O' },
      simplified: { art: 'art. 126 (domestic transactions with a value excluding VAT of less than EUR 150)', checked: GV4, checkType: 'O' },
      retention: { art: 'PVN likums art. 133(4): five years from the invoice date (longer while an art. 102 input-VAT adjustment runs, art. 133(5)); kept in Latvia unless stored electronically with full online access (art. 133(3)). Grāmatvedības likums art. 28 point 5: other supporting documents at least five years', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: 'Grāmatvedības likums art. 11(14): structured e-invoices for invoices to budget institutions from 1 January 2025 (contracts concluded by 31 December 2024: from 1 January 2026 at the latest) and to other Latvian companies from 1 January 2028 (transitional provisions 8 and 9; date moved from 2026 by the law of 5 June 2025)', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: 'art. 125(1) point 16: the invoice states "nodokļa apgrieztā maksāšana" where the customer is liable; domestic reverse charge in arts. 141 to 143.5 (timber, construction services between registered taxable persons (art. 142(2)), scrap metal, mobile phones and similar devices, grain and technical crops, precious metals, metal semi-finished goods, household electronics)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },
      rates: { art: 'art. 41(1): standard rate 21%; reduced rates 12% and 5% under art. 42; 0% under arts. 43 to 50. The 12% rate for bread, milk, poultry meat and eggs (art. 42(16) point 2) applies from 1 July 2026 to 30 June 2027 (transitional provision 48)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'art. 140.3 (Union scheme; registration through the VID Electronic Declaration System, art. 140.3(3)), art. 140.2 (non-Union scheme), art. 140.4 (import scheme)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'art. 59(1): no VAT registration needed while domestic supplies in the calendar year do not exceed EUR 50,000 excluding VAT; art. 59(4): if exceeded by no more than EUR 5,000, registration may wait until the end of the year (wording in force since 1 January 2025). Cross-border exemption: art. 139.1', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'Grāmatvedības likums transitional provision 10 and Cabinet Regulation No. 749 (9 December 2025): e-invoice data goes to VID once, within five working days of sending (point 14), from 1 January 2026 for invoices to budget institutions and from 1 January 2028 for other companies; others may submit voluntarily from 1 January 2026 (point 18); e-invoices sent through the official e-address reach VID automatically (point 11)', url: 'https://likumi.lv/ta/id/365040', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'PVN likums art. 146(2): 100% of VAT unlawfully charged on an invoice; Grāmatvedības likums art. 43(1): a warning or a fine of up to 86 fine units (EUR 430; one unit is EUR 5, Administrative Liability Law art. 16(2)) for breaching the rules on drawing up supporting documents. No penalty written specifically for a missing structured e-invoice or late VID submission was found', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', checked: '2026-12-09', checkType: 'O' },
    } },
  { id: 'lt', code: 'LT', name: 'Lithuania', level: 'ms', lang: ['Lithuanian'], access: 'Free (e-seimas.lrs.lt, vmi.lt); Lithuanian only',
    main: { title: 'Pridėtinės vertės mokesčio įstatymas, 5 March 2002, No IX-751', cite: 'No IX-751', url: null, type: O, checked: null },
    rules: [], lastAmendment: null,
    topics: {
      content: { art: 'art. 80', url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-', checked: GV4, checkType: 'S' },
      simplified: { art: 'art. 80(9) (shorter list of details; the art. 79(14) till-receipt point is not yet checked)', url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-', checked: GV4, checkType: 'S' },
    } },
  { id: 'lu', code: 'LU', name: 'Luxembourg', level: 'ms', lang: ['French'], access: 'Free (pfi.public.lu); French only',
    main: { title: 'Loi modifiée du 12 février 1979 concernant la taxe sur la valeur ajoutée', cite: 'Loi TVA 1979', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2026-01-01.pdf', type: O, note: 'Informational coordinated text of 1 January 2026; the administration says the only official coordinated text dates from 1979.', checked: '2026-12-09', checkType: 'S' },
    rules: [], lastAmendment: { text: 'Informational coordinated text of 1 January 2026', checked: CHECKED },
    // Country verification LU (CV-LU rows 18 to 29, 9 December 2026). Luxembourg hosts refuse the proxy and Legilux serves only a
    // JavaScript shell, so most rows rest on search extracts; einvoice and rates are O. oss not yet checked.
    topics: {
      content: { art: 'Invoice content: issue date and a sequential number, based on one or more series, that identifies the invoice uniquely, plus the other mentions listed by the AED (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },
      deadline: { art: 'art. 63(5): by the 15th day of the month after the supply; for a down payment, no later than its receipt', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2026-01-01.pdf', checked: '2026-12-09', checkType: 'S' },
      simplified: { art: 'Simplified invoice allowed where the total including VAT is not more than EUR 100; not for supplies involving another member state (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },
      retention: { art: 'Invoices kept for 10 years from their date of issue (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/lancement-activite-economique/obligations-assujetti.html', checked: '2026-12-09', checkType: 'S' },
      einvoice: { art: 'Law of 16 May 2019 on e-invoicing in public procurement and concession contracts, as amended on 13 December 2021: B2G e-invoices (EN 16931) mandatory for all suppliers since 18 March 2023. No B2B mandate; bill 8815 (filed 30 July 2026) is not law.', url: 'https://legilux.public.lu/eli/etat/leg/loi/2019/05/16/a345/jo', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: 'Invoice carries the words "Autoliquidation" when the customer is liable for the tax (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },
      rates: { art: 'art. 39(3): 17% standard; reduced rates 14%, 8% and 3%', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'art. 57bis: small-business exemption with a national turnover threshold of EUR 50,000 from 1 January 2025 (Union threshold EUR 100,000 for the cross-border scheme); invoices say "TVA non applicable – Article 57bis de la loi modifiée du 12 février 1979" (paragraph numbers not confirmed)', url: 'https://pfi.public.lu/fr/professionnel/tva/sme.html', checked: '2026-12-09', checkType: 'S' },
      reporting: { art: 'VAT returns through eCDF: monthly above EUR 620,000 turnover, quarterly from EUR 112,000 to EUR 620,000, annual only up to EUR 112,000, plus an annual return. No real-time or e-invoice reporting (articles not confirmed)', url: 'https://guichet.public.lu/fr/entreprises/fiscalite/notions-fiscales/principes-echeances/calendrier-fiscal.html', checked: '2026-12-09', checkType: 'S' },
      penalties: { art: 'Breaches of the invoicing rules (arts. 62 to 66bis) can be fined EUR 250 to EUR 10,000 per offence (2023 coordinated text; the penalty article and the 2026 text not confirmed)', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2023-01-01.pdf', checked: '2026-12-09', checkType: 'S' },
    } },
  { id: 'mt', code: 'MT', name: 'Malta', level: 'ms', lang: ['English', 'Maltese'], access: 'Free (legislation.mt)',
    main: { title: 'Value Added Tax Act, Chapter 406 of the Laws of Malta', cite: 'Cap. 406', url: 'https://legislation.mt/eli/cap/406/eng/pdf', type: O, checked: GV4, checkType: 'O' },
    rules: [{ title: 'Electronic Invoicing in Public Procurement Regulations, 2018 (L.N. 404 of 2018)', cite: 'L.N. 404 of 2018', url: 'https://legislation.mt/eli/ln/2018/404/eng/pdf', type: O, checked: '2026-12-08' }],
    lastAmendment: { text: 'Act III of 2026 and Legal Notices 75 and 86 of 2026', checked: '2026-12-08' },
    // Country verification MT (CV-MT rows 13 to 20, 8 December 2026, all O; text from Cap. 406).
    topics: {
      content: { art: 'art. 50(5) and the Twelfth Schedule (Tax Invoice)', checked: GV4, checkType: 'O' },
      deadline: { art: 'art. 50(1) and Twelfth Schedule item 2(1)(a): by the 15th day of the month following the chargeable event or the receipt of payment, whichever is earlier', checked: GV4, checkType: 'O' },
      reverse: { art: 'Twelfth Schedule item 3(n): the invoice carries the words "Reverse charge"', checked: GV4, checkType: 'O' },
      simplified: { art: 'Twelfth Schedule items 1(3) and 5: simplified invoice allowed up to €100 including VAT, for documents amending an earlier invoice, and for small enterprises using the exemption; not for cross-border supplies that require an invoice, nor where the customer is liable for the tax', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      retention: { art: 'art. 48(4): records kept at least 6 years from the end of the year they relate to (counted from filing if the return is late or corrected); Eleventh Schedule item 1(2) and (3): invoices kept in their original form, paper or electronic, with online access for the Commissioner; OSS and IOSS records 10 years (Fourteenth Schedule Part Seven)', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      einvoice: { art: 'Twelfth Schedule items 1(4) and 6: an e-invoice is one issued and received in any electronic format, and needs the recipient’s acceptance. No B2B or B2C mandate. B2G: L.N. 404 of 2018 (authorities receive EN 16931 e-invoices; suppliers may send paper)', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      rates: { art: 'art. 19(1) and (2) and Eighth Schedule: 18% standard; reduced 5%, 7% and 12% (Eighth Schedule items 1 to 15); exempt-with-credit (0%) supplies in Fifth Schedule Part One (food, pharmaceutical goods, scheduled passenger transport, international transport)', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      oss: { art: 'Fourteenth Schedule Part Seven: Section 2 non-Union scheme, Section 3 Union scheme (intra-EU distance sales, platforms, B2C services), Section 4 import scheme (IOSS); Part Eight: special arrangements for import VAT up to €150. Twelfth Schedule item 2(1)(c): no tax invoice needed for distance sales under the Union scheme; Thirteenth Schedule item 2A: no fiscal receipts for OSS or IOSS supplies', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      smallbiz: { art: 'art. 11 and Sixth Schedule Part One: exemption for small enterprises established in Malta with domestic annual turnover up to €35,000 (exempt without credit, Fifth Schedule Part Two item 16); the registration number has no MT prefix and is not a VAT identification number (art. 13(3)). Cross-border exemption: art. 11A and Sixth Schedule Part Two (Union turnover below €100,000; number + suffix EX, art. 13(4))', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      reporting: { art: "art. 27(1): VAT return by the 15th day of the second month after the end of the tax period; art. 30(2): recapitulative statement filed through the Commissioner's web portal; art. 30(1) and Sixth Schedule Part One item 5: article 11 small enterprises file an annual declaration by 15 February. No real-time or e-invoice reporting", url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
      penalties: { art: 'art. 77(e) and (g): failing to issue a required invoice, an incorrect or misleading invoice, or knowingly showing tax that is not due is an offence: fine €700 to €3,500, plus twice the endangered tax (at least €1,000) or up to 6 months’ imprisonment where more than €100 of tax is endangered; art. 38: late VAT return, the higher of 1% of net tax or €20 per month (capped); recapitulative statement €50 per month, up to €600', url: 'https://legislation.mt/eli/cap/406/eng/pdf', checked: '2026-12-08', checkType: 'O' },
    } }
];

const ORDER = ['eu-vat-dir', 'eu-vida-dir', 'eu-sme-dir', 'eu-vida-reg', 'eu-vida-impl', 'eu-customs-reg', 'eu-en16931'];
const EU_SORTED = ORDER.map((id) => EU.find((e) => e.id === id));
const ENTRIES = [...EU_SORTED, ...MS, ...MS2].filter(Boolean);

// COO audit 1 (R3): these rows and main acts were marked checked on 18 November 2026 from national-law batches 2 and 3,
// but no Growth verification record was saved for them. They are shown as "Not yet checked" (article numbers hidden;
// each topic keeps its id, so deep links such as #legal-ee-deadline still open the card) until Growth files a record.
// The citations stay in the data for that re-check. Keys: '<entry id>.main' or '<entry id>.<topic>'.
const NO_RECORD = [
  // Empty since the country verification: PT rows cleared in CV-PT (rows 14 and 18), sk.main in CV-SK row 16 and lu.main in
  // CV-LU row 18. Kept so a future rejected legal row can be listed here.
];
NO_RECORD.forEach((key) => {
  const [id, part] = key.split('.');
  const e = ENTRIES.find((x) => x.id === id);
  const item = e && (part === 'main' ? e.main : e.topics && e.topics[part]);
  if (!item) throw new Error(`legal.js NO_RECORD: ${key} not found`);
  item.checked = null;
});

module.exports = { CHECKED, TOPICS, MS_TOPICS, EU_FURTHER, ENTRIES, NO_RECORD };
