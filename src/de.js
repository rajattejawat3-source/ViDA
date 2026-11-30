// Germany profile. Plain data: edit freely.
// Working draft for professional review; check against the UStG, UStDV and the XRechnung specification.
module.exports = {
  vatIdExample: 'DE123456789', currency: 'EUR', lang: 'de', lastReviewed: '2026-11-17',
  simplified: 'A small-value invoice (Kleinbetragsrechnung) is allowed up to €250 including VAT. It needs only the supplier’s name and address, the date, the quantity and type of goods or services, and the gross amount with the VAT rate.',

  sample: {
    sellerAddress: 'Musterstraße 1, 10115 Berlin, Germany',
    buyerAddress: 'Marktplatz 25, 80331 München, Germany',
    businessBuyer: 'Kunde Handels GmbH',
    publicBuyer: 'Bundesamt Beispiel',
    iban: 'DE89 3704 0044 0532 0130 00',
  },
  // Sample lines that are all taxed at the standard rate in Germany.
  sectorLines: { hospitality: [['Conference room hire with equipment, 1 day', 1, 'day', 650.0], ['Bar, drinks', 40, 'pcs', 4.5]] },

  b2b: {
    status: 'phased',
    headline: 'Domestic B2B e-invoicing is being phased in: every business must receive e-invoices since 1 January 2025, and issuing becomes mandatory on 1 January 2027 or 2028.',
    details: [
      'Applies to supplies between businesses established in Germany (section 14 UStG). Since 2025 an “e-invoice” means a structured EN 16931 file; a PDF is only an “other invoice”.',
      'Until 31 December 2026 any supplier may still issue paper invoices, or a PDF if the customer agrees.',
      'From 1 January 2027 suppliers whose total turnover in 2026 exceeded €800,000 must issue e-invoices. Smaller suppliers may continue with paper or PDF until 31 December 2027.',
      'From 1 January 2028 all domestic B2B invoices must be e-invoices.',
      'Out of scope: invoices up to €250, passenger tickets, and supplies that are VAT-exempt under section 4 nos. 8–29 UStG. Small businesses (Kleinunternehmer) need not issue e-invoices but must be able to receive them.',
      'No platform or network is prescribed. Email, a portal or Peppol are all acceptable, and the customer’s consent is not needed for an e-invoice.',
      'Issuing another kind of invoice where an e-invoice was required is not an administrative offence under § 26a UStG (BMF letter of 15 October 2026).',
    ],
    formats: ['XRechnung (UBL or CII)', 'ZUGFeRD 2.0.1 or later (not the MINIMUM or BASIC-WL profiles)', 'Another EN 16931-compatible format, if both parties agree'],
    channel: 'Any: email, portal or Peppol',
  },
  b2c: {
    status: 'voluntary',
    headline: 'No e-invoicing mandate for sales to consumers.',
    details: [
      'There is no general obligation to invoice a private individual. The exception is work on real property (for example building, repair or gardening work), which must be invoiced within six months.',
      'An invoice to a consumer may be on paper, or electronic if the consumer agrees.',
    ],
    formats: [], channel: null,
  },
  b2g: {
    status: 'mandatory',
    headline: 'E-invoicing is mandatory for suppliers to federal authorities since 27 November 2020. Rules for states and municipalities differ by state.',
    details: [
      'Direct orders with an order value up to €1,000 are exempt.',
      'The invoice must be an XRechnung (or another EN 16931 format meeting the same requirements) and must quote the authority’s Leitweg-ID.',
      'Several states also oblige suppliers to e-invoice; others only require their authorities to accept e-invoices. Check the rules of the state concerned.',
    ],
    formats: ['XRechnung'],
    channel: 'Federal portals ZRE or OZG-RE, or Peppol',
  },

  terms: {
    number: 'Fortlaufende Rechnungsnummer', issueDate: 'Ausstellungsdatum', supplyDate: 'Zeitpunkt der Lieferung oder Leistung',
    seller: 'Name und Anschrift des leistenden Unternehmers', sellerVat: 'Umsatzsteuer-Identifikationsnummer oder Steuernummer',
    buyer: 'Name und Anschrift des Leistungsempfängers', buyerVat: 'USt-IdNr. des Leistungsempfängers',
    lines: 'Menge und handelsübliche Bezeichnung / Art und Umfang der Leistung', price: 'Entgelt, im Voraus vereinbarte Entgeltminderungen',
    rate: 'Steuersatz', taxable: 'Entgelt, nach Steuersätzen aufgeschlüsselt', vatAmount: 'Steuerbetrag',
    exemption: 'Hinweis auf Steuerbefreiung / „Steuerschuldnerschaft des Leistungsempfängers“', payment: 'Zahlungsangaben', totals: 'Gesamtbeträge',
  },
  // Germany-specific points added to the standard requirements.
  reqNotes: {
    sellerVat: 'On a domestic invoice the supplier may show either its tax number (Steuernummer) or its VAT ID.',
    supplyDate: 'Germany requires the time of supply on every invoice, even when it is the same as the invoice date. Stating the calendar month is enough.',
    lines: 'Goods must be described by their customary trade name; a generic term such as “goods” is not enough.',
    payment: 'Payment instructions are mandatory in XRechnung. Agreed discounts for early payment (Skonto) must also be stated on the invoice.',
  },

  national: [
    { label: 'Buyer reference (Leitweg-ID)', value: '04011000-12345-06', bt: 'BT-10', basis: 'XRechnung', note: 'Mandatory in XRechnung. Public authorities give their Leitweg-ID, which routes the invoice to the right office.', structuredOnly: true, only: ['b2g'], local: 'Leitweg-ID' },
    { label: 'Buyer reference', value: 'PO-2026-0457', bt: 'BT-10', basis: 'XRechnung', note: 'Mandatory in XRechnung; between businesses any agreed reference can be used. ZUGFeRD does not require it.', structuredOnly: true, only: ['b2b'], local: 'Käuferreferenz' },
    { label: 'Supplier contact: name, telephone and email', value: 'A. Muster, +49 30 1234567, rechnung@example.de', bt: 'BG-6 (BT-41 to BT-43)', basis: 'XRechnung', note: 'All three are mandatory in XRechnung.', structuredOnly: true, local: 'Kontaktdaten des Verkäufers' },
  ],

  rulesTitle: 'German invoicing rules',
  rules: [
    { title: 'Who must be invoiced', text: 'An invoice is mandatory for supplies to other businesses and to legal entities. Consumers must be invoiced only for work on real property.' },
    { title: 'Deadline', text: 'Issue the invoice within six months of the supply. For intra-Community supplies and reverse-charge services to other member states, by the 15th day of the following month.', law: 'Sections 14(2) and 14a(1) and (3) UStG' },
    { title: 'Reverse charge wording', text: 'Where the customer owes the VAT (section 13b UStG), charge no VAT and state “Steuerschuldnerschaft des Leistungsempfängers”.' },
    { title: 'Rates', text: '19% standard; 7% for food, books, accommodation and, since 1 January 2026, restaurant meals (not drinks).' },
    { title: 'Small businesses (section 19 UStG)', text: 'A Kleinunternehmer charges no VAT and must note the exemption on the invoice. They may issue paper or PDF invoices but must accept e-invoices.' },
    { title: 'Self-billing', text: 'An invoice issued by the customer must be labelled “Gutschrift”.' },
    { title: 'Retention', text: 'Keep invoices for 8 years. An e-invoice must be stored in its original structured form. Consumers must keep invoices for work on real property for 2 years, and the invoice must tell them so.', law: 'Section 14b UStG' },
    { title: 'E-invoice or PDF', text: 'Only a structured EN 16931 file is an e-invoice. A ZUGFeRD file counts because of its embedded XML, which prevails over the PDF image.' },
  ],

  // Airline sector data used by the engine: domestic rate (null = not source-checked) and international treatment.
  airline: { domesticRate: null, domesticBasis: null, international: 'Special rules apply to international air passenger transport.' },

  sectorNotes: {
    airlines: { all: ['Special rules apply to international air passenger transport.'] },
    retail: {
      b2c: ['Shops with an electronic till must hand every customer a receipt (Belegausgabepflicht). No invoice is needed.'],
      b2b: ['Purchases up to €250 including VAT can be documented with a small-value invoice or receipt, which is outside the e-invoicing mandate. Above €250 a business customer is entitled to a full invoice, and from 2027 or 2028 that must be an e-invoice.'],
    },
    wholesale: { b2b: ['Wholesale invoices are almost always above €250, so they fall under the e-invoicing phase-in in full.'] },
    construction: {
      b2b: ['Construction services supplied to another construction business fall under the reverse charge of section 13b UStG: no VAT is charged and the invoice states “Steuerschuldnerschaft des Leistungsempfängers”. The sample shows a supply where VAT is charged normally.'],
      b2c: ['Work on real property must be invoiced to consumers within six months, and the invoice must state that the customer has to keep it for two years.'],
    },
    hospitality: { all: ['The sample uses items taxed at 19%. Accommodation and restaurant meals are taxed at 7%; drinks at 19%. An invoice with both rates must show the taxable amount and VAT for each rate separately.'] },
    ecommerce: { b2c: ['Online sales to German consumers need no VAT invoice, though most webshops send one with the order.'] },
    services: { b2b: ['For ongoing services, state the period covered; the month of supply is sufficient as the time of supply.'] },
  },

  timeline: [
    { date: '27 Nov 2020', text: 'E-invoicing mandatory for suppliers to federal authorities.' },
    { date: '1 Jan 2025', text: 'All domestic businesses must be able to receive e-invoices; “e-invoice” redefined as a structured EN 16931 file.' },
    { date: '31 Dec 2026', text: 'End of the general transition period for paper and PDF invoices. Extended to 31 Dec 2027 for issuers with prior-year turnover up to €800,000 and for EDI invoices.' },
    { date: '1 Jan 2027', text: 'Issuing mandatory for suppliers with 2026 turnover above €800,000.' },
    { date: '1 Jan 2028', text: 'Issuing mandatory for all domestic B2B supplies.' },
  ],
  sources: [
    { title: 'Fragen und Antworten zur Einführung der obligatorischen E-Rechnung (BMF)', url: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html', type: 'O' },
    { title: 'BMF-Schreiben vom 15. Oktober 2026: obligatorische elektronische Rechnung', url: 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile', type: 'O' },
    { title: '§ 27 UStG, Allgemeine Übergangsvorschriften (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', type: 'O' },
    { title: 'Peppol Authority Deutschland: FAQ (KoSIT)', url: 'https://xeinkauf.de/peppol/faq/', type: 'O' },
    { title: 'eInvoicing in Germany (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108886/eInvoicing+in+Germany', type: 'O' },
    { title: 'Gesetze im Internet: section 14 UStG', url: 'https://www.gesetze-im-internet.de/ustg_1980/__14.html' },
  ],
};
