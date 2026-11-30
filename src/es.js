// Spain profile. Plain data: edit freely.
// Working draft for professional review; check against the Reglamento de facturación (RD 1619/2012),
// Real Decreto 238/2026 (B2B e-invoicing, opened on BOE in growth-verification-4 batch 1) and RD 1007/2023 (VERI*FACTU).
// The B2B dates are derived: 12 and 24 months after Order HAC/1028/2026 took effect on 6 October 2026.
module.exports = {
  vatIdExample: 'ESB12345678', currency: 'EUR', lang: 'es', lastReviewed: '2026-11-17',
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
      'It applies 12 months after Order HAC/1028/2026 entered into force (6 October 2026) for businesses whose volume of operations exceeded €8 million in the previous calendar year, and 24 months after it for all others, that is from 6 October 2027 and 6 October 2028. For the first 12 months, e-invoices must be accompanied by a PDF.',
      'Invoices can be exchanged through private e-invoicing platforms or the free public solution run by the tax agency. Platforms must interconnect, and a copy of each invoice goes to the public solution.',
      'The recipient must report the invoice status, including acceptance or rejection and full payment with its date.',
      'Until then, a paper or PDF invoice meeting the Invoicing Regulation (RD 1619/2012) is valid; an e-invoice needs the recipient’s consent.',
    ],
    formats: ['UBL', 'UN/CEFACT CII', 'EDIFACT', 'Facturae'],
    channel: 'Private e-invoicing platforms or the public solution (which uses UBL)',
  },
  b2c: {
    status: 'voluntary',
    headline: 'No e-invoicing mandate for sales to consumers; RD 238/2026 covers only B2B.',
    details: [
      'Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. A consumer can ask for a full invoice.',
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
    buyerVat: 'Spain requires the recipient’s NIF on every full invoice to a business or professional.',
    number: 'Separate series are mandatory for corrective invoices and for invoices issued by the recipient or a third party.',
  },

  national: [
    { label: 'VERI*FACTU QR code and legend', value: 'QR + “Factura verificable en la sede electrónica de la AEAT” / “VERI*FACTU”', bt: '—', basis: 'RD 1007/2023', note: 'For invoices produced with invoicing software, which must be adapted by the end of the second Real Decreto 238/2026 period, that is before 6 October 2028 (RDL 43/2026). The legend appears when invoice records are sent to the tax agency in real time. Not required for taxpayers on SII or in the Basque Country and Navarre.', local: 'Código QR y leyenda VERI*FACTU' },
    { label: 'DIR3 codes of the administration', value: 'Oficina contable L01280796 · Órgano gestor L01280796 · Unidad tramitadora L01280796', bt: 'Facturae AdministrativeCentres', basis: 'Law 25/2013; Facturae', note: 'Accounting office, managing body and processing unit. The administration provides them, usually in the contract.', structuredOnly: true, only: ['b2g'], local: 'Oficina contable, órgano gestor, unidad tramitadora' },
  ],

  rulesTitle: 'Spanish invoicing rules',
  rules: [
    { title: 'Who must be invoiced', text: 'Every supply must be invoiced, including sales to consumers, with limited exceptions. For consumers a simplified invoice is normally enough.' },
    { title: 'Deadline', text: 'Issue the invoice at the time of supply. Where the customer is a business, it may be issued by the 15th day of the month after the month of supply.', law: 'Art. 11 RD 1619/2012' },
    { title: 'Mandatory wording', text: '“Inversión del sujeto pasivo” for reverse charge, “Facturación por el destinatario” for self-billing, and “Régimen especial del criterio de caja” for cash accounting.' },
    { title: 'Rates', text: '21% standard; 10% for hospitality, passenger transport and most food; 4% for basic foodstuffs, books and medicines.' },
    { title: 'Equivalence surcharge', text: 'Suppliers selling to sole-trader retailers under the recargo de equivalencia add a surcharge (5.2% on 21% goods) and show it separately on the invoice.' },
    { title: 'Territory', text: 'The Canary Islands, Ceuta and Melilla are outside the VAT territory. The Basque Country and Navarre have their own invoicing systems (such as TicketBAI) in place of VERI*FACTU.' },
    { title: 'SII', text: 'Businesses with turnover above €6 million, VAT groups and monthly-refund taxpayers report invoice records to the tax agency within four working days, and are outside VERI*FACTU.' },
    { title: 'Retention', text: 'Keep invoices for 4 years for tax purposes; the Commercial Code requires 6 years for accounting records. Capital goods and investment gold need longer.', law: 'Art. 66 General Tax Act; art. 164 VAT Act; art. 19 RD 1619/2012' },
  ],

  // Airline sector data used by the engine: domestic rate (null = not source-checked) and international treatment.
  airline: { domesticRate: 10, domesticBasis: 'Domestic passenger transport: 10%', international: 'Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting flights on a single ticket.' },

  sectorNotes: {
    airlines: { all: ['Domestic passenger transport is taxed at 10%.', 'Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting flights on a single ticket.'] },
    retail: {
      b2c: ['Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including VAT. Many small retailers are under the equivalence surcharge scheme and do not charge VAT in the usual way.'],
      b2b: ['A business customer who wants to deduct the VAT needs either a full invoice or a “qualified” simplified invoice showing its NIF and address and the VAT amount separately.'],
    },
    wholesale: { b2b: ['If the customer is a sole-trader retailer under the equivalence surcharge scheme, add the surcharge and show it as a separate line next to the VAT.'] },
    construction: {
      b2b: ['Construction and renovation work supplied to a developer or main contractor falls under the reverse charge (Article 84.Uno.2.f of the VAT Act): no VAT is charged and the invoice states “Inversión del sujeto pasivo”. The sample shows a supply where VAT is charged normally.'],
      b2c: ['Renovation of private homes can qualify for the 10% rate when the conditions on materials are met.'],
    },
    hospitality: { all: ['The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplified invoices are allowed up to €3,000 in this sector.'] },
    ecommerce: { b2c: ['Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT.'] },
    services: { b2b: ['Professionals invoicing Spanish businesses usually also show the income tax withholding (retención de IRPF), which is not part of the VAT invoice requirements.'] },
  },

  changes: [{ date: '2026-11-25', summary: 'Real Decreto-ley 43/2026 ties the VERI*FACTU software deadline to the end of the second Real Decreto 238/2026 period, that is before 6 October 2028.', type: 'O', source: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701' }, { date: '2026-10-05', summary: 'Order HAC/1028/2026 published in the BOE. B2B e-invoicing therefore applies from 6 October 2027 for businesses with turnover above €8 million and from 6 October 2028 for all others (dates derived from Real Decreto 238/2026: 12 and 24 months after the Order took effect).', type: 'O', source: null }],
  timeline: [
    { date: '15 Jan 2015', text: 'E-invoicing to public administrations mandatory (Facturae via FACe).' },
    { date: '20 Apr 2026', text: 'Real Decreto 238/2026 in force, 20 days after publication on 31 Mar 2026 (derived date).' },
    { date: '6 Oct 2026', text: 'Order HAC/1028/2026 on the public e-invoicing solution in force.' },
    { date: '6 Oct 2027', text: 'B2B e-invoicing mandatory for businesses with turnover above €8 million.' },
    { date: '6 Oct 2028', text: 'B2B e-invoicing mandatory for all other businesses.' },
    { date: '6 Oct 2028', text: 'Invoicing software must be adapted to VERI*FACTU.' },
  ],
  sources: [
    { title: 'Calendario de implantación de la factura electrónica (Agencia Tributaria)', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html', type: 'O' },
    { title: 'eInvoicing in Spain (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108901/eInvoicing+in+Spain', type: 'O' },
    // BOE texts Growth opened in growth-verification-4 (batches 1 and 2), type O.
    { title: 'BOE: Real Decreto 238/2026 (BOE-A-2026-7295)', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', type: 'O' },
    { title: 'BOE: Orden HAC/1028/2026 (BOE-A-2026-20587)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587', type: 'O' },
    { title: 'BOE: Ley 25/2013 (BOE-A-2013-13722)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722', type: 'O' },
    { title: 'BOE: Real Decreto-ley 43/2026 (BOE-A-2026-24701)', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', type: 'O' },
    { title: 'BOE: Real Decreto 238/2026', url: 'https://www.boe.es/eli/es/rd/2026/03/25/238/con' },
    { title: 'Agencia Tributaria: nota informativa sobre el RD de facturación', url: 'https://www3.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf' },
    { title: 'Cuatrecasas: aprobado el Reglamento de facturación electrónica obligatoria B2B', url: 'https://www.cuatrecasas.com/es/spain/fiscalidad/art/reglamento-facturacion-electronica-obligatorio-operaciones' },
    { title: 'B2Brouter: plazos de la factura electrónica B2B', url: 'https://www.b2brouter.net/es/plazos-obligatoriedad-factura-electronica-b2b/' },
    { title: 'Agencia Tributaria: Orden HAC/1028/2026', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html' },
    { title: 'Fieldfisher: VERI*FACTU, aplazamiento a octubre de 2028', url: 'https://www.fieldfisher.com/es-es/locations/espana/actualidad/verifactu-aplazamiento-octubre-2028' },
    { title: 'Agencia Tributaria: nota informativa sobre la ampliación del plazo de adaptación (VERI*FACTU)', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html' },
  ],
};
