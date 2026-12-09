// Italy profile. Plain data: edit freely.
// Working draft for professional review; check against DPR 633/1972 (and, from 1 January 2027, D.Lgs. 10/2026) and the FatturaPA technical specifications.
module.exports = {
  vatIdExample: 'IT12345678901', currency: 'EUR', lang: 'it', lastReviewed: '2026-12-09',
  nativeFormat: 'Italy does not use this syntax. The legal invoice is a FatturaPA XML file, which carries the same information under different element names, plus the national fields listed with the sample invoice.',
  simplified: 'A simplified invoice (fattura semplificata) is allowed up to a total of €400 including VAT. The limit does not apply to flat-rate (forfettario) suppliers or to suppliers under the EU cross-border franchise. It is also an e-invoice (format FSM10) and goes through SdI.',

  sample: {
    sellerAddress: 'Via Esempio 1, 00184 Roma RM, Italy',
    buyerAddress: 'Corso del Mercato 25, 20121 Milano MI, Italy',
    businessBuyer: 'Cliente Commerciale S.r.l.',
    publicBuyer: 'Comune di Esempio',
    iban: 'IT60 X054 2811 1010 0000 0123 456',
  },
  // Sample lines that are all taxed at the standard rate in Italy.
  sectorLines: { hospitality: [['Event room hire, 1 day', 1, 'day', 650.0], ['Audiovisual equipment hire', 1, 'item', 180.0]] },

  b2b: {
    status: 'mandatory',
    headline: 'E-invoicing is mandatory and fully in operation: every domestic B2B invoice must go through the Sistema di Interscambio (SdI).',
    details: [
      'In force since 1 January 2019 for businesses resident or established in Italy, and since 1 January 2024 for all flat-rate (forfettario) taxpayers too.',
      'The invoice must be an XML file in FatturaPA format. SdI checks it and delivers it to the customer. An invoice that has not passed through SdI is treated as not issued.',
      'SdI returns a delivery receipt, a failed-delivery notice or a rejection. A rejected invoice must be corrected and resent within 5 days.',
      'The current technical specifications are version 1.9.1, in use until 1.10 applies. Version 1.10 was published on 20 November 2026 and is usable from 11 January 2027.',
      'A PDF or paper copy can be given to the customer as a courtesy, but only the XML is the invoice.',
    ],
    formats: ['FatturaPA XML (format FPR12)'],
    channel: 'Sistema di Interscambio (SdI), reached by web portal, certified email (PEC) or an accredited channel',
  },
  b2c: {
    status: 'mandatory',
    headline: 'When an invoice is issued to a consumer, it must be an e-invoice sent through SdI.',
    details: [
      'Retailers and similar businesses need not invoice consumers unless the customer asks at the time of sale. They issue a till document (documento commerciale) and send the daily takings to the tax agency electronically.',
      'For a consumer, use recipient code 0000000 and the customer’s tax code (codice fiscale). The consumer finds the invoice in their area of the tax agency’s website and must also be given a paper or PDF copy unless they decline it.',
    ],
    formats: ['FatturaPA XML (format FPR12)'],
    channel: 'Sistema di Interscambio (SdI)',
  },
  b2g: {
    status: 'mandatory',
    headline: 'E-invoicing to public administrations has been mandatory since 2014 for central bodies and 31 March 2015 for all others.',
    details: [
      'A public body cannot accept or pay an invoice that did not arrive through SdI.',
      'The invoice must carry the six-character code of the receiving public office and, where they apply, the tender code (CIG) and the project code (CUP). A public body may not pay an invoice that lacks them.',
      'Most supplies to public bodies fall under split payment: the VAT is shown on the invoice but paid by the public body directly to the Treasury.',
    ],
    formats: ['FatturaPA XML (format FPA12)'],
    channel: 'Sistema di Interscambio (SdI)',
  },

  terms: {
    number: 'Numero progressivo', issueDate: 'Data di emissione', supplyDate: 'Data dell’operazione',
    seller: 'Ditta, denominazione o ragione sociale e sede del cedente', sellerVat: 'Partita IVA del cedente o prestatore',
    buyer: 'Denominazione e sede del cessionario o committente', buyerVat: 'Partita IVA o codice fiscale del cessionario',
    lines: 'Natura, qualità e quantità dei beni e servizi', price: 'Prezzo unitario, sconti',
    rate: 'Aliquota IVA', taxable: 'Imponibile', vatAmount: 'Imposta',
    exemption: 'Natura dell’operazione / «Inversione contabile»', payment: 'Dati di pagamento', totals: 'Importo totale del documento',
    spec: 'Formato trasmissione, tipo documento, divisa',
  },
  reqNotes: {
    issueDate: 'The date field must show the date of the supply. An immediate invoice can then be sent to SdI within 12 days of that date.',
    buyerVat: 'Italy requires the customer’s VAT number on every B2B invoice, or the tax code (codice fiscale) for consumers and bodies without a VAT number.',
    rate: 'Where no VAT is charged, the XML must give a Natura code explaining why, for example N3.2 for intra-EU supplies or an N6.x code (N6.1 to N6.9) for reverse charge. The plain codes N2, N3 and N6 are no longer accepted.',
    spec: 'In FatturaPA these are FormatoTrasmissione (FPR12 or FPA12), TipoDocumento (TD01 for an invoice, TD04 for a credit note) and Divisa.',
    payment: 'In FatturaPA payment details are optional, given as payment terms and method codes (for example MP05 for a bank transfer).',
  },

  national: [
    { label: 'Recipient code or certified email address', value: 'ABC1234', bt: 'CodiceDestinatario / PECDestinatario', basis: 'FatturaPA', note: 'The seven-character code tells SdI where to deliver the invoice. Enter 0000000 if the customer receives by certified email (then fill PECDestinatario) or has given neither a code nor a PEC address.', only: ['b2b'], local: 'Codice destinatario o PEC' },
    { label: 'Recipient code and customer’s tax code', value: '0000000 · RSSMRA80A01H501U', bt: 'CodiceDestinatario / CodiceFiscale', basis: 'FatturaPA', note: 'For consumers the recipient code is always 0000000 and the customer is identified by the codice fiscale.', only: ['b2c'], local: 'Codice destinatario e codice fiscale' },
    { label: 'Office code of the public body', value: 'UFABCD', bt: 'CodiceDestinatario (6 characters)', basis: 'FatturaPA', note: 'The six-character code of the receiving public office. With format FPA12 the recipient code must have six characters.', only: ['b2g'], local: 'Codice Univoco Ufficio' },
    { label: 'Tender and project codes', value: 'CIG 1234567ABC · CUP J11B21000010001', bt: 'CodiceCIG / CodiceCUP', basis: 'Art. 25 DL 66/2014 (art. 75 D.Lgs. 10/2026 from 1 January 2027); FatturaPA', note: 'The CIG is required unless the contract is excluded from payment traceability under Law 136/2010. The CUP is required for public works, extraordinary maintenance, EU-funded projects and other projects that need one. A public body may not pay an invoice that lacks them.', only: ['b2g'], local: 'CIG e CUP' },
    { label: 'VAT due date code', value: 'S (split payment)', bt: 'EsigibilitaIVA', basis: 'Art. 17-ter DPR 633/1972', note: 'I for immediate, D for deferred, S for split payment.', only: ['b2g'], local: 'Esigibilità IVA' },
    { label: 'Supplier’s tax regime', value: 'RF01 (ordinary regime)', bt: 'RegimeFiscale', basis: 'FatturaPA', note: 'Mandatory code; for example RF19 for flat-rate taxpayers.', local: 'Regime fiscale' },
    { label: 'Supplier’s business register details', value: 'REA RM-1234567 · share capital €10,000 · not in liquidation', bt: 'IscrizioneREA', basis: 'Art. 2250 Civil Code; FatturaPA', note: 'Mandatory for companies entered in the business register.', local: 'Iscrizione REA' },
    { label: 'Stamp duty, where it applies', value: 'Not due on this invoice', bt: 'DatiBollo', basis: 'DPR 642/1972', note: 'A €2 stamp duty is due on invoices above €77.47 for supplies that are not subject to VAT, and is flagged in the XML.', local: 'Imposta di bollo' },
  ],

  rulesTitle: 'Italian invoicing rules',
  rules: [
    { title: 'Who must be invoiced', text: 'Every supply must be invoiced. Retailers, restaurants, hotels and similar businesses are released from this for consumers unless the customer asks for an invoice.' },
    { title: 'Deadline', text: 'Send an immediate invoice to SdI within 12 days of the supply. A deferred invoice covering a month’s deliveries, backed by delivery notes, can be sent by the 15th day of the following month. The 12 days are not extended when the last day falls on a Saturday or public holiday (Revenue Agency Risposta 129/2020).', law: 'Art. 21(4) DPR 633/1972 (art. 72(4) D.Lgs. 10/2026 from 1 January 2027)' },
    { title: 'Reverse charge wording', text: 'State “inversione contabile” and use the matching Natura code (N6.x). No VAT is charged.' },
    { title: 'Rates', text: '22% standard; 10% for hotels, restaurants, passenger transport and some food and building work; 4% for basic foodstuffs (such as fresh milk, bread and vegetables), books and newspapers; 5% for a short list (such as some fresh herbs, social-cooperative services and urban transport by water).' },
    { title: 'Cross-border transactions', text: 'Invoices to foreign customers are sent to SdI with recipient code XXXXXXX. Purchases from foreign suppliers are reported to SdI with self-invoice document types TD17, TD18 and TD19.' },
    { title: 'Flat-rate taxpayers', text: 'Businesses in the regime forfettario charge no VAT, state this on the invoice, and usually owe the €2 stamp duty.' },
    { title: 'Retention', text: 'Keep invoices as art. 39 DPR 633/1972 and art. 22 DPR 600/1973 require. Issuer and recipient must both keep e-invoices in compliant electronic preservation (conservazione a norma); the tax agency offers a free service.' },
  ],

  // Airline sector data used by the engine: domestic rate (null = not source-checked) and international treatment.
  airline: { domesticRate: 10, domesticBasis: 'Table A Part III no. 127-novies', international: 'The Italian part of an international flight is not taxable (art. 9 DPR 633/1972).' },

  sectorNotes: {
    airlines: { all: ['Passenger transport is taxed at 10% (Table A Part III no. 127-novies).', 'The Italian part of an international flight is not taxable (art. 9 DPR 633/1972).'] },
    retail: {
      b2c: ['Shops normally issue a till document from a telematic cash register and send the daily takings to the tax agency. The sample shows the e-invoice a shop must issue when a consumer asks for an invoice.'],
      b2b: ['A business customer who asks for an invoice at the time of purchase must receive an e-invoice through SdI, whatever the amount.'],
    },
    wholesale: { b2b: ['Wholesalers with frequent deliveries often use a deferred invoice (document type TD24) covering the month’s delivery notes.'] },
    construction: {
      b2b: ['Subcontracting in the building sector, and installation, completion, cleaning and demolition work on buildings, fall under the reverse charge (Art. 17(6) DPR 633/1972): no VAT is charged and the invoice states “inversione contabile” with Natura code N6.3 or N6.7. The sample shows a supply where VAT is charged normally.'],
      b2c: ['Renovation of homes often qualifies for the 10% rate.'],
    },
    hospitality: { all: ['The sample uses items taxed at 22%. Hotel accommodation and restaurant services are taxed at 10%.'] },
    ecommerce: { b2c: ['Distance sales to Italian consumers are released from the invoice obligation unless the customer asks for one.'] },
    services: { b2b: ['Professionals usually also show withholding tax (ritenuta d’acconto) and any pension fund contribution in dedicated blocks of the XML.'] },
  },

  timeline: [
    { date: 'Jun 2014', text: 'B2G e-invoicing mandatory for all central government authorities.' },
    { date: '31 Mar 2015', text: 'E-invoicing mandatory for suppliers to all public administrations.' },
    { date: '1 Jan 2019', text: 'E-invoicing through SdI mandatory for domestic B2B and B2C.' },
    { date: '1 Jul 2022', text: 'Flat-rate taxpayers with revenue above €25,000 brought into e-invoicing.' },
    { date: '1 Jan 2024', text: 'All flat-rate taxpayers brought in.' },
    { date: '31 Mar 2026', text: 'FatturaPA technical specifications 1.9.1 (dated 31 Mar 2026), replaced by version 1.10 (dated 20 Nov 2026; adds regime RF21, the flat-rate scheme of art. 86 of D.Lgs. 117/2017).' },
    { date: '20 Nov 2026', text: 'FatturaPA technical specifications version 1.10 published, usable from 11 January 2027.' },
  ],
  sources: [
    { title: "La fattura elettronica e i servizi gratuiti dell'Agenzia (guida, dicembre 2025)", url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025', type: 'O' },
    { title: 'Specifiche tecniche versione 1.10, utilizzabili dall’11 gennaio 2027 (Agenzia delle Entrate)', url: 'https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027', type: 'O' },
    { title: 'Allegato A: specifiche tecniche vers. 1.10 (aggiornate al 24 novembre 2026)', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10_', type: 'O' },
    { title: 'PEPPOL Authority: About us (AgID)', url: 'https://peppol.agid.gov.it/en/about-us/' },
    { title: 'eInvoicing in Italy (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108890/eInvoicing+in+Italy', type: 'O' },
    { title: 'Decreto legislativo 19 gennaio 2026, n. 10: Testo unico IVA (applies from 1 January 2027; Gazzetta Ufficiale)', url: 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg', type: 'O' },
    { title: 'Informazione Fiscale: fattura elettronica 2026, cambiano le specifiche tecniche', url: 'https://www.informazionefiscale.it/fattura-elettronica-2026-novita-specifiche-tecniche' },
    { title: 'Marosa: e-invoicing in Europe', url: 'https://marosavat.com/e-invoicing-in-europe' },
  ],
};
