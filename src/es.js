// Spain profile. Plain data: edit freely.
// Country verification ES (docs/country-verify/es-verified.md, 8 December 2026): wording below as cleared. Sources: the Reglamento de facturación (RD 1619/2012),
// Real Decreto 238/2026 (B2B e-invoicing, opened on BOE in growth-verification-4 batch 1) and RD 1007/2023 (VERI*FACTU).
// The B2B dates are derived: 12 and 24 months after Order HAC/1028/2026 took effect on 6 October 2026.
module.exports = {
  vatIdExample: 'ESB12345678', currency: 'EUR', lang: 'es', lastReviewed: '2026-12-08',
  simplified: 'A simplified invoice (factura simplificada) is allowed up to €400 including VAT, and up to €3,000 for retail sales, hospitality, passenger transport and certain other activities.',

  sample: {
    sellerAddress: 'Calle Ejemplo 1, 28001 Madrid, Spain',
    buyerAddress: 'Avenida del Mercado 25, 08001 Barcelona, Spain',
    businessBuyer: 'Cliente Comercial S.L.',
    publicBuyer: 'Ayuntamiento de Ejemplo',
    iban: 'ES91 2100 0418 4502 0005 1332',
  },
  // Sample lines that are all taxed at the standard rate in Spain.
  sectorLines: { hospitality: [['Event room hire, 1 day', 1, 'day', 650.0], ['Audiovisual equipment hire', 1, 'item', 180.0]] },

  b2b: {
    status: 'planned',
    headline: 'B2B e-invoicing is enacted by Real Decreto 238/2026 (BOE no. 79, 31 March 2026).',
    details: [
      'It applies 12 months after Order HAC/1028/2026 entered into force (6 October 2026) for businesses whose volume of operations exceeded €8 million in the previous calendar year, and 24 months after it for all others, that is from 6 October 2027 and 6 October 2028. For their first 12 months, businesses above €8 million must attach a PDF copy to each e-invoice unless the recipient expressly accepts the original format.',
      'Invoices can be exchanged through private e-invoicing platforms or the free public solution run by the tax agency. Platforms must interconnect, and a copy of each invoice goes to the public solution.',
      'The recipient must tell the issuer of commercial acceptance or rejection and of full payment, with their dates, within four calendar days (excluding weekends and national holidays), and must report full payment or rejection, and the payment due date, to the public solution; invoices not rejected are presumed accepted. For natural persons and income-attribution entities with a volume of operations up to €8 million, status reporting is voluntary until 6 October 2029 (derived: 12 months after their start date).',
      'Until then, a paper or PDF invoice meeting the Invoicing Regulation (RD 1619/2012) is valid; an e-invoice needs the recipient’s consent.',
    ],
    formats: ['UBL', 'UN/CEFACT CII', 'EDIFACT', 'Facturae'],
    channel: 'Private e-invoicing platforms or the public solution (which uses UBL)',
  },
  b2c: {
    status: 'voluntary',
    headline: 'No e-invoicing mandate for sales to consumers; RD 238/2026 covers only B2B.',
    details: [
      'Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. A consumer who needs it to exercise a tax right can demand an invoice, or a simplified invoice that also shows their tax number (NIF) and address and the VAT amount.',
      'Invoicing software must be adapted by the end of the second Real Decreto 238/2026 period, that is before 6 October 2028 (RDL 43/2026).',
    ],
    formats: [], channel: null,
  },
  b2g: {
    status: 'mandatory',
    headline: 'Mandatory since 15 January 2015 (Law 25/2013, art. 4) for companies and other listed entities, through the general entry point (FACe); public administrations may exempt invoices up to €5,000.',
    details: [
      'The invoice must be in Facturae format with an electronic signature and is submitted through an entry point such as FACe.',
      'The invoice must carry the three DIR3 codes that identify the receiving administration.',
    ],
    formats: ['Facturae 3.2.x (signed)'],
    channel: 'FACe, or the entry point of the region or municipality',
  },

  terms: {
    number: 'Número y, en su caso, serie', issueDate: 'Fecha de expedición', supplyDate: 'Fecha de la operación',
    seller: 'Nombre o razón social y domicilio del expedidor', sellerVat: 'NIF del expedidor',
    buyer: 'Nombre o razón social y domicilio del destinatario', buyerVat: 'NIF del destinatario',
    lines: 'Descripción de las operaciones', price: 'Precio unitario sin impuesto, descuentos',
    rate: 'Tipo impositivo', taxable: 'Base imponible', vatAmount: 'Cuota tributaria',
    exemption: 'Mención de exención / «Inversión del sujeto pasivo»', payment: 'Datos de pago', totals: 'Importes totales',
  },
  reqNotes: {
    sellerVat: 'On domestic invoices the Spanish tax number (NIF) is used; the ES-prefixed VAT ID is needed for intra-EU transactions.',
    buyerVat: 'Spain requires the recipient’s NIF on a full invoice for an exempt intra-EU supply of goods, where the recipient is liable for the VAT (reverse charge), and for supplies made in Spain by a supplier established there.',
    number: 'Separate series are mandatory for corrective invoices and for invoices issued by the recipient or a third party.',
  },

  national: [
    { label: 'VERI*FACTU QR code and legend', value: 'QR + “Factura verificable en la sede electrónica de la AEAT” / “VERI*FACTU”', bt: '—', basis: 'RD 1619/2012 art. 6.5; RD 1007/2023', note: 'For invoices produced with invoicing software, which must be adapted by 6 October 2028 (end of the second Real Decreto 238/2026 period, RDL 43/2026). Every such invoice carries the QR code; the legend “Factura verificable en la sede electrónica de la AEAT” or “VERI*FACTU” appears only when the system sends all invoice records to the tax agency. Not required for taxpayers who keep their VAT books through SII, or whose tax domicile is in the Basque Country or Navarre (foral rules apply).', local: 'Código QR y leyenda VERI*FACTU' },
    { label: 'DIR3 codes of the administration', value: 'Oficina contable L01280796 · Órgano gestor L01280796 · Unidad tramitadora L01280796', bt: 'Facturae BuyerParty administrative centres (RoleTypeCode 01–03, CentreCode)', basis: 'Law 25/2013 art. 9.1; Order HAP/1074/2014, Annex I', note: 'Accounting office (role 01), managing body (02) and processing unit (03), each with its DIR3 code; all three are mandatory. The proposing body (04) is optional.', structuredOnly: true, only: ['b2g'], local: 'Oficina contable, órgano gestor, unidad tramitadora' },
  ],

  rulesTitle: 'Spanish invoicing rules',
  rules: [
    { title: 'Who must be invoiced', text: 'Every supply must be invoiced, including sales to consumers, with limited exceptions. For consumers a simplified invoice is normally enough.' },
    { title: 'Deadline', text: 'Issue the invoice at the time of supply. Where the customer is a business acting as such, issue it before the 16th day of the month after the month in which the VAT became chargeable.', law: 'Art. 11 RD 1619/2012' },
    { title: 'Mandatory wording', text: '“Inversión del sujeto pasivo” for reverse charge, “Facturación por el destinatario” for self-billing, and “Régimen especial del criterio de caja” for cash accounting.' },
    { title: 'Rates', text: '21% standard; 10% for hospitality, passenger transport and most food; 4% for basic foodstuffs, books and medicines.' },
    { title: 'Equivalence surcharge', text: 'Suppliers selling to retailers under the recargo de equivalencia (natural persons and income-attribution entities) add a surcharge: 5.2% on goods at 21%, 1.4% at 10%, 0.5% at 4%, 1.75% on tobacco. These supplies must be invoiced on separate invoices that state the surcharge rate and amount.', law: 'Arts. 148 and 161 VAT Act; art. 16.4 RD 1619/2012' },
    { title: 'Territory', text: 'The Canary Islands, Ceuta and Melilla are outside the VAT territory. Businesses with their tax domicile in the Basque Country or Navarre follow their foral rules (in the Basque Country, TicketBAI) instead of VERI*FACTU.' },
    { title: 'SII', text: 'Businesses with a monthly VAT period (volume of operations above €6,010,121.04, VAT groups, the monthly-refund register, certain fuel tax-warehouse operators), and businesses that opt in, keep their VAT books on the tax agency’s site (SII): invoices issued are reported within four days, excluding weekends and national holidays (eight days if issued by the customer or a third party). They are outside the invoicing-software regulation (VERI*FACTU).', law: 'Arts. 62.6, 69 bis and 71.3 VAT Regulation; art. 3.3 RD 1007/2023' },
    { title: 'Retention', text: 'Keep invoices received and copies of invoices issued for the VAT limitation period (4 years). For purchases whose VAT deduction is subject to a regularisation period (capital goods), keep them for that period plus four years. Investment gold: 5 years. The Commercial Code requires businesses to keep books, correspondence, documentation and vouchers for 6 years.', law: 'Art. 66 General Tax Act; arts. 165.Uno and 140 sexies VAT Act; art. 19 RD 1619/2012; art. 30 Commercial Code' },
  ],

  // Airline sector data used by the engine: domestic rate (null = not source-checked) and international treatment.
  airline: { domesticRate: 10, domesticBasis: 'Domestic passenger transport: 10%', international: 'Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting flights on a single ticket.' },

  sectorNotes: {
    airlines: { all: ['Domestic passenger transport is taxed at 10%.', 'Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting flights on a single ticket.'] },
    retail: {
      b2c: ['Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including VAT. Many small retailers are under the equivalence surcharge scheme: they charge VAT to customers at the normal rate but do not file or pay it (their suppliers collect the surcharge), and they need not issue invoices for those sales unless the customer is a business or demands one.'],
      b2b: ['A business customer who wants to deduct the VAT needs either a full invoice or a “qualified” simplified invoice showing its NIF and address and the VAT amount separately.'],
    },
    wholesale: { b2b: ['If the customer is a retailer under the equivalence surcharge scheme, add the surcharge and invoice these supplies on a separate invoice that states the surcharge rate and amount.'] },
    construction: {
      b2b: ['Building work (with or without materials) for the urbanisation of land or the construction or rehabilitation of buildings, contracted directly between the developer and the contractor, and from subcontractors to the main contractor or other subcontractors, falls under the reverse charge (Article 84.Uno.2.º f of the VAT Act): no VAT is charged and the invoice states “Inversión del sujeto pasivo”. The sample shows a supply where VAT is charged normally.'],
      b2c: ['Renovation and repair of homes can qualify for the 10% rate when the customer is a private individual using the home privately (or a community of owners, or the home is let as a main residence), the home was completed at least two years earlier, materials supplied by the contractor cost no more than 40% of the taxable amount, and payment is by card, bank transfer, named cheque or bank deposit.'],
    },
    hospitality: { all: ['The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplified invoices up to €3,000 are allowed for services of restaurants, bars, cafés and similar establishments and for food and drink served for immediate consumption; otherwise the general €400 limit applies.'] },
    ecommerce: { b2c: ['Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT, or up to €3,000 for retail sales of goods to consumers.'] },
    services: { b2b: ['Professionals invoicing Spanish businesses usually also show the income tax withholding (retención de IRPF), which is not part of the VAT invoice requirements.'] },
  },

  changes: [{ date: '2026-11-25', summary: 'Real Decreto-ley 43/2026 ties the deadline for adapting invoicing software to RD 1007/2023 (including VERI*FACTU) to the end of the second Real Decreto 238/2026 period, that is 6 October 2028.', type: 'O', source: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701' }, { date: '2026-10-05', summary: 'Order HAC/1028/2026 published in the BOE. B2B e-invoicing therefore applies from 6 October 2027 for businesses with turnover above €8 million and from 6 October 2028 for all others (dates derived from Real Decreto 238/2026: 12 and 24 months after the Order took effect).', type: 'O', source: null }],
  timeline: [
    { date: '15 Jan 2015', text: 'E-invoicing to public administrations mandatory (Facturae via FACe).' },
    { date: '20 Apr 2026', text: 'Real Decreto 238/2026 in force, 20 days after publication on 31 Mar 2026 (derived date).' },
    { date: '6 Oct 2026', text: 'Order HAC/1028/2026 on the public e-invoicing solution in force.' },
    { date: '6 Oct 2027', text: 'B2B e-invoicing mandatory for businesses with turnover above €8 million.' },
    { date: '6 Oct 2028', text: 'B2B e-invoicing mandatory for all other businesses.' },
    { date: '6 Oct 2028', text: 'Invoicing software must comply with the invoicing-software regulation (RD 1007/2023), as a VERI*FACTU system or as a system that keeps the records itself (derived date: end of the second Real Decreto 238/2026 period).' },
  ],
  sources: [
    { title: 'Calendario de implantación de la factura electrónica (Agencia Tributaria)', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html' }, // search extract only (CV-ES row 41),
    { title: 'eInvoicing in Spain (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108901/eInvoicing+in+Spain', type: 'O' },
    // BOE texts Growth opened in growth-verification-4 (batches 1 and 2), type O.
    { title: 'BOE: Real Decreto 238/2026 (BOE-A-2026-7295)', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', type: 'O' },
    { title: 'BOE: Orden HAC/1028/2026 (BOE-A-2026-20587)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587', type: 'O' },
    { title: 'BOE: Ley 25/2013 (BOE-A-2013-13722)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722', type: 'O' },
    { title: 'BOE: Real Decreto-ley 43/2026 (BOE-A-2026-24701)', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', type: 'O' },
    { title: 'BOE: Real Decreto 238/2026 (consolidated text)', url: 'https://www.boe.es/eli/es/rd/2026/03/25/238/con', type: 'O' },
    // AEAT hosts refuse the proxy: seen only as official search extracts (S). Law-firm and vendor pages removed (CV-ES rows 49, 50, 52).
    { title: 'Agencia Tributaria: nota informativa sobre el RD de facturación electrónica obligatoria', url: 'https://sede.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf', type: 'S' },
    { title: 'Agencia Tributaria: Orden HAC/1028/2026', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html', type: 'S' },
    { title: 'Agencia Tributaria: nota informativa sobre la ampliación del plazo de adaptación (VERI*FACTU)', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html', type: 'S' },
  ],
};
