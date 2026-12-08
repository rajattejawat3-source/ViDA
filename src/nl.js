// Netherlands profile. Plain data: edit freely.
// Country verification NL (docs/country-verify/nl-verified.md, 8 December 2026): wording below as cleared (CV-NL rows 1 to 56).
module.exports = {
  vatIdExample: 'NL123456789B01', currency: 'EUR', lang: 'nl', lastReviewed: '2026-12-08',
  simplified: 'A simplified invoice is allowed up to €100 including VAT. It needs only the issue date, the supplier’s identity, the nature of the goods or services, and the VAT amount.',

  sample: {
    sellerAddress: 'Voorbeeldstraat 1, 1011 AB Amsterdam, Netherlands',
    buyerAddress: 'Marktweg 25, 3511 CD Utrecht, Netherlands',
    businessBuyer: 'Klant Handel B.V.',
    publicBuyer: 'Gemeente Voorbeeld',
    iban: 'NL91 ABNA 0417 1643 00',
  },

  b2b: {
    status: 'planned',
    headline: 'No B2B e-invoicing mandate today. The cabinet has decided to make it mandatory from 1 July 2030.',
    details: [
      'Today a paper or PDF invoice that meets the Dutch invoice requirements (Article 35a Wet OB 1968) is valid. Sending an e-invoice is voluntary and needs the buyer’s acceptance.',
      'An internet consultation on the draft bill runs from 18 November to 16 December 2026: e-invoicing from 1 July 2030 (also for domestic transactions, issued within 10 days of the taxable event) and domestic digital reporting from 1 July 2031. The cabinet aims to send the bill to the House before summer 2027.',
      'Small businesses scheme (KOR): according to the cabinet decision of 11 September 2026, KOR businesses with turnover up to €20,000 a year are exempt from e-invoicing and reporting, also after July 2030.',
      'The draft bill does not prescribe a network: the supplier may send the invoice itself, through a third party, or through a government portal if one is offered. A report commissioned by the Ministry of Finance (EY, January 2026) recommends Peppol. If you e-invoice voluntarily now, use NLCIUS (SI-UBL 2.0) or Peppol BIS Billing 3.0.',
    ],
    formats: ['NLCIUS / SI-UBL 2.0 (voluntary)', 'Peppol BIS Billing 3.0 (voluntary)'],
    channel: 'Any electronic channel the buyer accepts (voluntary), for example Peppol',
  },
  b2c: {
    status: 'voluntary',
    headline: 'No e-invoicing mandate for sales to consumers, now or under the 2030 plan.',
    details: [
      'A business generally has no obligation to issue a VAT invoice to a private individual; a till receipt is enough.',
      'An invoice to a private individual is always required for intra-EU supplies of new means of transport. For distance sales outside the One Stop Shop the invoicing rules of the country where the VAT is due apply.',
    ],
    formats: [], channel: null,
  },
  b2g: {
    status: 'mandatory',
    headline: 'E-invoicing is mandatory for suppliers to central government, for contracts concluded from 1 January 2017.',
    details: [
      'All Dutch contracting authorities, including municipalities and provinces, have had to be able to receive and process EN 16931 e-invoices since 18 April 2019 for contracts above the EU procurement thresholds. Whether a supplier must send them depends on the contract or the authority’s purchasing terms.',
      'The invoice must be a structured EN 16931 file, normally Peppol BIS Billing 3.0 or NLCIUS (SI-UBL 2.0). A PDF is not an e-invoice.',
      'The public buyer is identified by its OIN (organisation identification number).',
    ],
    formats: ['NLCIUS / SI-UBL 2.0', 'Peppol BIS Billing 3.0'],
    channel: 'Peppol, or Digipoort / the government supplier portal',
  },

  // Dutch term shown under each requirement.
  terms: {
    number: 'Factuurnummer (doorlopend)', issueDate: 'Factuurdatum', supplyDate: 'Datum van levering of dienst',
    seller: 'Naam en adres leverancier', sellerVat: 'Btw-identificatienummer leverancier',
    buyer: 'Naam en adres afnemer', buyerVat: 'Btw-identificatienummer afnemer',
    lines: 'Hoeveelheid en aard van de goederen of diensten', price: 'Eenheidsprijs exclusief btw, kortingen',
    rate: 'Btw-tarief', taxable: 'Maatstaf van heffing per tarief', vatAmount: 'Btw-bedrag',
    exemption: 'Vermelding vrijstelling / “btw verlegd”', payment: 'Betaalgegevens', totals: 'Totaalbedragen',
  },

  national: [
    { label: 'Supplier’s KvK number', value: 'KvK 12345678', bt: 'BT-30', basis: 'Handelsregisterwet 2007, art. 27(1); NLCIUS BR-NL-1', note: 'A business registered in the trade register must show its KvK number on all outgoing invoices. In an NLCIUS e-invoice a Dutch supplier must give its KvK number (scheme 0106) or OIN (scheme 0190).', local: 'KvK-nummer', crossBorder: true },
    { label: 'Customer’s KvK number', value: 'KvK 87654321', bt: 'BT-47', basis: 'NLCIUS BR-NL-10', note: 'Required in NLCIUS when both supplier and customer are Dutch: the customer’s KvK number (scheme 0106) or OIN (scheme 0190).', structuredOnly: true, only: ['b2b'], local: 'KvK-nummer afnemer' },
    { label: 'Public buyer’s OIN', value: 'OIN 00000001234567890000', bt: 'BT-47', basis: 'NLCIUS', note: 'Identifies the government body (scheme 0190) and is used to route the invoice.', structuredOnly: true, only: ['b2g'], local: 'Organisatie-identificatienummer' },
    { label: 'Buyer reference or order number', value: 'PO-2026-0457', bt: 'BT-10 / BT-13', basis: 'NLCIUS BR-NL-2; Peppol BIS rule PEPPOL-EN16931-R003', note: 'One of the two must be present.', structuredOnly: true, local: 'Referentie afnemer of ordernummer' },
  ],

  rulesTitle: 'Dutch invoicing rules',
  rules: [
    { title: 'Who must be invoiced', text: 'An invoice is mandatory for supplies to other businesses and to legal entities that are not businesses. Sales to private individuals generally need no invoice.' },
    { title: 'Deadline', text: 'Issue the invoice no later than the 15th day of the month after the month of supply.', law: 'Art. 34g Wet OB 1968' },
    { title: 'Reverse charge wording', text: 'Where the VAT shifts to the customer, charge no VAT, state “btw verlegd” and include the customer’s VAT ID.' },
    { title: 'Rates', text: '21% standard; 9% for food, non-alcoholic drinks, medicines, books and some services; 0% for exports and intra-Community supplies.' },
    { title: 'Small businesses scheme (KOR)', text: 'A business using the KOR need not issue invoices. If it does, it shows no VAT and states that the small business scheme applies.' },
    { title: 'Retention', text: 'Keep invoices for 7 years, or 10 years where they relate to immovable property.', law: 'Art. 52(4) AWR; art. 34a Wet OB 1968' },
    { title: 'E-invoice or PDF', text: 'Under current Dutch law any electronic format counts if the buyer accepts it. Under the draft bill, from 1 July 2030 only a structured EN 16931 file would count as an e-invoice; a PDF sent by e-mail would not.' },
  ],

  // Airline sector data used by the engine: domestic rate (null = not source-checked) and international treatment.
  airline: { domesticRate: 21, domesticBasis: 'Domestic passenger air transport: 21%', international: 'VAT at 0% applies to passenger transport by air when the place of departure or the destination is outside the Netherlands.' },

  sectorNotes: {
    airlines: { all: ['Domestic passenger air transport is taxed at 21%.', 'VAT at 0% applies to passenger transport by air when the place of departure or the destination is outside the Netherlands.'] },
    retail: {
      b2c: ['Shops selling to consumers normally issue a till receipt. If a consumer asks for an invoice you may give one, and up to €100 a simplified invoice is enough.'],
      b2b: ['A shop must issue an invoice when a business customer asks for one, or when it knows or should know that the customer is a business. Up to €100 including VAT a simplified invoice is enough.'],
    },
    wholesale: { b2b: ['Wholesalers must invoice every supply to a business. Wholesalers of food, tobacco products or dental supplies with at least 80% business customers must also invoice sales to private individuals.'] },
    construction: {
      b2b: ['Subcontracting in construction falls under the Dutch reverse-charge scheme (verleggingsregeling): the subcontractor charges no VAT and states “btw verlegd” with the contractor’s VAT ID. The sample shows a supply where VAT is charged normally.'],
      b2c: ['Insulating, painting, plastering and wallpapering homes older than two years is taxed at 9%. For insulation only the labour qualifies; the insulation materials are taxed at 21%.'],
    },
    hospitality: { all: ['The sample uses items taxed at 21%. Food and non-alcoholic drinks are taxed at 9%; lodging has been at 21% since 1 January 2026.'] },
    ecommerce: { b2c: ['Online sales to Dutch consumers need no VAT invoice, though most webshops send one as an order confirmation.'] },
    services: { b2b: ['Describe the nature and extent of the service, and give the date of supply (or the period covered) where it differs from the invoice date.'] },
  },

  changes: [{ date: '2026-11-18', summary: 'Internet consultation on the draft e-invoicing bill opens; it runs until 16 December 2026.', type: 'O', source: 'https://www.internetconsultatie.nl/efactuur/b1' }, { date: '2026-09-11', summary: 'Cabinet decision: mandatory B2B e-invoicing from 1 July 2030 and domestic digital reporting from 1 July 2031. Not yet law.', type: 'O', source: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven' }],
  timeline: [
    { date: '1 Jan 2017', text: 'E-invoicing mandatory for suppliers under new central government contracts.' },
    { date: '18 Apr 2019', text: 'All contracting authorities must be able to receive EN 16931 e-invoices.' },
    { date: '11 Sep 2026', text: 'Cabinet decision to mandate B2B e-invoicing and domestic digital reporting.' },
    { date: '18 Nov to 16 Dec 2026', text: 'Internet consultation on the draft bill.' },
    { date: 'Before summer 2027', text: 'Bill to the Tweede Kamer (planned).' },
    { date: '1 Jul 2030 (planned)', text: 'Mandatory e-invoicing for domestic and cross-border B2B.' },
    { date: '1 Jul 2031 (planned)', text: 'Digital reporting of domestic B2B transactions.' },
  ],
  sources: [
    { title: 'Kabinet kiest voor invoering e-facturatie en rapportage voor bedrijven (Rijksoverheid, 11 september 2026)', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven', type: 'O' },
    { title: 'Internetconsultatie e-facturatie en digitale btw-rapportage', url: 'https://www.internetconsultatie.nl/efactuur/b1', type: 'O' },
    { title: 'E-factureren: hoe werkt het (Logius)', url: 'https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', type: 'O' },
    { title: 'Peppol: wie doet wat (Logius, for the Nederlandse Peppol Autoriteit)', url: 'https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/peppol/wie-doet-wat-voor', type: 'O' },
    { title: 'eInvoicing in The Netherlands (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands', type: 'O' },
    // Vendor and adviser pages (CV-NL rows 53 and 54): not official sources, so no type.
    { title: 'Taxlive: kabinet kiest voor verplichte e-facturatie en digitale rapportage', url: 'https://www.taxlive.nl/nl/documenten/vn-vandaag/kabinet-kiest-voor-verplichte-e-facturatie-en-digitale-rapportage-bij-binnenlandse-b2b-transacties/' },
    { title: 'Grant Thornton: Nederland zet in op brede uitrol van e-facturatie', url: 'https://www.grantthornton.nl/insights/tax/btw/nederland-zet-in-op-brede-uitrol-van-e-facturatie-en-digitale-btw-rapportage/' },
    { title: 'Forum Standaardisatie: NLCIUS usage instruction for the basic invoice (STPE/NEN, 2018)', type: 'O', url: 'https://www.forumstandaardisatie.nl/sites/default/files/Downloads/Bijlagen%20OS/NLCIUS/E-Factureren-Gebruiksinstructie-voor-de-basisfactuur-v1.0.2.pdf' },
    { title: 'Ondernemersplein: regels voor bedrijfscorrespondentie', url: 'https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/', type: 'O' },
  ],
};
