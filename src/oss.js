// OSS and IOSS guide: plain data plus one function. No network, no I/O. Also loaded in the browser build.
// IMPORTANT: content is a working draft for professional review, not legal advice.
const { getCountry } = require('./countries');

const SUPPLIERS = { eu: 1, 'non-eu': 1 };
const WHAT = { 'goods-eu-stock': 1, 'import-le150': 1, 'import-gt150': 1, 'services-tbe': 1, 'services-other': 1, marketplace: 1 };
const CUSTOMERS = { consumer: 1, business: 1 };
const OVER10K = { yes: 1, no: 1, unsure: 1 };
// Standard rates without a saved check are marked. All 27 were checked against the Commission's TEDB on 29 November 2026
// (growth-verification-4 batch 1), so none is marked now; add a code here if a rate changes before it is re-checked.
const RATE_UNCHECKED = [];
const RATE_SRC = 'Commission Taxes in Europe Database (TEDB), standard rates checked 29 November 2026';
const ERR = { error: 'Choose a value for every question.' };

// OSS rule texts and sources as cleared in growth-verification-4 batch 4 (checked 30 November 2026). The Commission OSS
// portal and its July 2026 Guide could not be opened, so sources naming them say "(search extract)".
const RETURN_Q = 'Quarterly return to your member state of identification, due by the end of the month after the quarter: 30 April, 31 July, 31 October and 31 January. The date does not move for weekends or public holidays. Payment is due with the return.';
const RETURN_Q_SRC = 'Commission, Declare and pay in OSS (search extract)';
const THRESHOLD_NOTE = { text: 'The €10,000 limit is one EU-wide total of distance sales of goods and telecommunications, broadcasting and electronic services to consumers. It counts sales in the current and the previous calendar year, excludes VAT, and applies only to suppliers established in one member state. It does not apply to suppliers outside the EU or to imports. Below the limit you may choose to apply the destination state\'s rules.', source: 'Commission Explanatory Notes on VAT e-commerce rules (Sept 2020), section 3.2.7; Art. 59c(1) VAT Directive' };
const CORRECTIONS_NOTE = { text: 'Corrections to a return are made through your member state of identification for up to three years after the original return was due. After that they are handled with the consumption state under its national rules.', source: 'Revenue TDM (Union scheme); podatki.gov.pl OSS page' };
const RECORDS_NOTE = { text: 'Keep OSS records for 10 years from the end of the year of the transaction.', source: 'Commission Explanatory Notes on VAT e-commerce rules (Sept 2020); Art. 63c VAT Implementing Regulation' };
const EXCLUSION_NOTE = { text: 'If you get reminders for three consecutive return periods and do not file within 10 days of each, you are excluded from the schemes you use and cannot use any of the three schemes for two years. The same applies to unpaid VAT, unless the unpaid amount for each period is under €100.', source: 'Commission OSS Guide (search extract)' };
const plain = (text) => ({ text, source: null });

// Tax authority pages, as found in search results. Not opened by the maintainer. First listed address per state.
const PORTALS = {
  AT: 'https://www.usp.gv.at/en/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/Umsatzsteuer-One-Stop-Shop.html',
  BE: 'https://financien.belgium.be/sites/default/files/downloads/165-oss-registratie.pdf',
  HR: 'https://porezna-uprava.gov.hr/hr/pdvoss/4693',
  CY: 'https://www.gov.cy/mof-tax/en/documents/paneyropaikes-platformes/monoapeythyntiki-thyrida-oss-ioss/',
  CZ: 'https://financnisprava.gov.cz/cs/mezinarodni-spoluprace/mezinarodni-spoluprace-a-dph/one-stop-shop-oss',
  DK: 'https://skat.dk/en-us/businesses/vat/vat-on-international-trade/vat-on-sales-to-private-individuals/sales-to-private-consumers-in-the-eu/vat-one-stop-shop/register-your-business-for-vat-one-stop-shop',
  EE: 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/special-schemes-e-commerce-and-services',
  FI: 'https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/international-commerce/arvonlis%C3%A4veron-erityisj%C3%A4rjestelm%C3%A4t-onestopshop/how-to-apply-for-vat-special-scheme-registration/',
  FR: 'https://www.impots.gouv.fr/professionnel/je-minscris-au-service-du-guichet-unique-de-tva',
  DE: 'https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html',
  GR: 'https://www.aade.gr/en/oss',
  HU: 'https://oss.nav.gov.hu/',
  IE: 'https://www.revenue.ie/en/vat/vat-ecommerce/union-scheme/index.aspx',
  IT: 'https://www.agenziaentrate.gov.it/portale/regime-opzionale-oss/regime-oss-ue',
  LV: 'https://www.vid.gov.lv/en/vat-e-commerce-special-scheme-oss', // CV-LV row 26 (S)
  LT: 'https://www.vmi.lt/evmi/e-prekyba-ir-pvm-nuo-2021-m.-liepos-1-d.?lang=lt',
  LU: 'https://pfi.public.lu/fr/professionnel/tva/oss.html',
  MT: 'https://cfr.gov.mt/en/eServices/Pages/OSS-Information.aspx',
  NL: 'https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/btw-melden-eenloketsysteem',
  PL: 'https://podatki.gov.pl/pozostale/tax-free-vat-refund-vap-oss-i-ioss/punkt-kompleksowej-obslugi-oss-i-ioss',
  PT: 'https://www.portaldasfinancas.gov.pt/oss/',
  RO: 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/one_stop_shop', // CV-RO row 40 (S)
  SI: 'https://www.fu.gov.si/en/business_events_businesses/edavki_electronic_tax_management_system/', // CV-SI row 21 (S)
  SK: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/osob-uprava-uplatnenia-dph',
  ES: 'https://sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html',
  BG: 'https://portal.nra.bg/',
  SE: 'https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/businessesandemployers/startingandrunningaswedishbusiness/declaringtaxesbusinesses/vat/applytoreportdistancesalesthroughonestopshoposs.4.1997e70d1848dabbac92128.html',
};
// growth-verification-4 batch 4: IT and PL opened (O); DK, EE, FI, GR, IE and the AT, ES and SE variants above seen as
// exact addresses in official search results (S); BE seen with its official title (S, CV-BE row 41). The other 13
// addresses are not yet checked. HR opened in the country verification (CV-HR row 36, O); NL opened (CV-NL row 72, O); FR opened (CV-FR row 46, O).
const PORTAL_CHECK = { IT: 'O', PL: 'O', HR: 'O', NL: 'O', FR: 'O', BE: 'S', DK: 'S', EE: 'S', FI: 'S', GR: 'S', IE: 'S', AT: 'S', ES: 'S', SE: 'S', BG: 'S', CY: 'S', LT: 'S', CZ: 'S', RO: 'S', LU: 'S', LV: 'S', SI: 'S' };

const UPCOMING = [
  { date: 'Since 1 July 2026', status: 'In force', text: '€3 customs duty per item in consignments of up to €150, until 1 July 2028. An ‘item’ is all goods in the consignment with the same tariff classification (and description and origin), not each unit: five identical T-shirts are one item. This is customs duty, not VAT.', source: 'Council Regulation (EU) 2026/382; Art. 5(78) Union Customs Code (Commission customs guidance)' },
  { date: 'Since 1 November 2026', status: 'In force', text: 'A Union handling fee of €2 per item applies to goods sold in distance sales and released for free circulation. This is a customs charge, not VAT.', source: 'Commission Delegated Regulation (EU) 2026/2152' },
  { date: '1 January 2027', status: 'Upcoming', text: 'ViDA clarifications to the OSS and IOSS rules take effect. Supplies of gas, electricity, heating and cooling to consumers are treated as intra-EU distance sales for the Union OSS until 30 June 2028. The Commission has revised its OSS Guide for that date.', source: 'Commission OSS Guide, July 2026 (search extract)' },
  { date: '30 June 2028 and 30 June 2029', status: 'Upcoming', text: 'Call-off stock: only goods dispatched on or before 30 June 2028 can be covered by a call-off stock arrangement, and the call-off stock rule ceases to apply on 30 June 2029.', source: 'Directive (EU) 2025/516' },
  { date: '1 July 2028', status: 'Upcoming', text: 'Single VAT registration, including the wider OSS, starts: the reverse charge becomes mandatory for supplies by non-identified suppliers, and a new OSS scheme covers transfers of own goods. The deemed-supplier rule for short-term accommodation and passenger transport by road platforms also starts. Member states may delay the platform rule to 1 January 2030.', source: 'European Commission, VAT in the Digital Age; Finnish Tax Administration' },
  { date: '1 July 2028', status: 'Upcoming', text: 'For distance sales of imported goods under the special scheme, the supplier or the deemed-supplier platform, not the customer, is liable for import VAT.', source: 'Council Directive (EU) 2025/1539' },
  { date: '1 July 2028 (proposed)', status: 'Proposed', text: 'On 9 November 2026 the Council agreed to remove the €150 limit for the IOSS. It would apply from 1 July 2028, when the EU Customs Data Hub is operational. Goods subject to excise duty stay excluded. The European Parliament must be consulted again and the Council must adopt the change. It is not yet law.', source: 'European Commission news, 9 November 2026' },
];

const isCode = (list, v) => typeof v === 'string' && Object.hasOwn(list, v);
const countryOf = (v) => (typeof v === 'string' ? getCountry(v) : null);

function rateText(label, code) {
  const c = getCountry(code);
  return `${label}: ${c.standardRate}% (${c.name})${RATE_UNCHECKED.includes(code) ? ' (not yet checked)' : ''}. Reduced rates are not shown.`;
}
const destRate = (code) => `${rateText('Destination standard rate', code)} Check the rate for your goods or services in the destination state.`;

function make(fields, notes, extraSources) {
  const sources = [];
  for (const s of [...(extraSources || []), ...notes.map((n) => n.source)]) if (s && !sources.includes(s)) sources.push(s);
  // verified: the scheme verdicts, return dates, limits and periods were cleared in growth-verification-4 batch 4 (Commission
  // Explanatory Notes opened, O; OSS portal extracts, S). Portal addresses carry their own checkType.
  return { ...fields, notes: notes.map((n) => n.text), sources, verified: true };
}
const na = 'Not applicable';

// Which questions can change the answer. The form in public/render.js (ossNeeds) mirrors this rule; a test keeps them equal.
function needs(supplier, what, customer, over10k) {
  const consumer = customer === 'consumer';
  const eu = supplier === 'eu';
  const goodsOrTbe = what === 'goods-eu-stock' || what === 'services-tbe';
  const limit = consumer && eu && goodsOrTbe;
  const home = consumer && eu && (goodsOrTbe || what === 'import-le150');
  const belowLimit = limit && over10k === 'no';
  const dest = consumer && !belowLimit && (what === 'import-le150' || what === 'services-tbe' || (what === 'goods-eu-stock' && eu));
  return { limit, home, dest };
}

function assessOss(input) {
  const b = input && typeof input === 'object' ? input : {};
  const { supplier, what, customer, over10k, dest, home } = b;
  if (!isCode(SUPPLIERS, supplier) || !isCode(WHAT, what) || !isCode(CUSTOMERS, customer)) return { ...ERR };
  const eu = supplier === 'eu';
  const n = needs(supplier, what, customer, over10k);
  if (n.limit && !isCode(OVER10K, over10k)) return { ...ERR };
  if (n.home && !countryOf(home)) return { ...ERR };
  if (n.dest && !countryOf(dest)) return { ...ERR };

  const notes = [];
  const withPortal = (o) => (eu ? { ...o, portal: { code: home, name: getCountry(home).name, url: Object.hasOwn(PORTALS, home) ? PORTALS[home] : null, checkType: Object.hasOwn(PORTAL_CHECK, home) ? PORTAL_CHECK[home] : null } } : o);
  let outcomes;

  if (customer === 'business') {
    outcomes = [make({ regime: 'Not an OSS case', who: 'Not applicable', register: na, ret: na, invoice: na, rate: na },
      [plain('The OSS and IOSS cover sales to consumers only. Sales to businesses follow the normal VAT rules for supplies between businesses, which this guide does not cover.')], ['Commission OSS Guide, July 2026 (search extract)'])];
  } else if (what === 'import-gt150') {
    outcomes = [make({ regime: 'No IOSS: import VAT at the border', who: 'Collected when the goods enter the EU', register: 'No OSS or IOSS registration applies.', ret: na, invoice: na, rate: na },
      [plain('The IOSS is limited to consignments of up to €150. Import VAT and customs duty are collected at the border for higher values.')])];
  } else if (what === 'marketplace') {
    outcomes = [make({ regime: 'Check whether the marketplace is the deemed supplier', who: 'Depends on the platform', register: 'Not applicable until you know who accounts for the VAT.', ret: na, invoice: 'Not covered by this guide.', rate: na },
      [plain('A marketplace that helps sell goods in the EU may be treated as the supplier for some sales (Article 14a of the VAT Directive). Check which sales the platform accounts for in its terms.')])];
  } else if (what === 'services-other' || (!eu && what === 'goods-eu-stock')) {
    const t = 'Not covered yet';
    outcomes = [make({ regime: t, who: t, register: t, ret: t, invoice: t, rate: t }, [plain('This guide does not cover this case yet. Check the rules with a VAT adviser.')])];
  } else if (what === 'import-le150') {
    const n = [plain('The IOSS covers goods imported in consignments with an intrinsic value of up to €150.')];
    if (!eu) n.push(plain('A supplier established outside the EU needs an intermediary to use the IOSS, unless it is established in a country that has a mutual assistance agreement with the EU. Norway is an example. The Commission\'s example: a seller established in Norway who ships goods from China also needs an intermediary.'));
    n.push(RECORDS_NOTE, EXCLUSION_NOTE);
    outcomes = [withPortal(make({
      regime: 'IOSS (Import One Stop Shop)', who: 'You, as the supplier',
      register: 'Register for the IOSS with the tax authority of your member state of identification.',
      ret: 'Monthly return to your member state of identification, due by the end of the month after the month covered.',
      invoice: 'Not covered by this guide.', rate: destRate(dest),
    }, n))];
  } else if (!eu) {
    outcomes = [make({
      regime: 'Non-Union OSS', who: 'You, as the supplier',
      register: 'Register for the non-Union OSS with the tax authority of a member state of identification.',
      ret: RETURN_Q, invoice: 'Not covered by this guide. Check the invoicing rules of your member state of identification.', rate: destRate(dest),
    }, [CORRECTIONS_NOTE, RECORDS_NOTE, EXCLUSION_NOTE, plain('The €10,000 limit does not apply to suppliers established outside the EU.')], [RETURN_Q_SRC])];
  } else {
    const goods = what === 'goods-eu-stock';
    const own = () => withPortal(make({
      regime: 'Your own member state\'s VAT (below the €10,000 limit)', who: 'You, as the supplier',
      register: 'Normal VAT registration in your own member state. You may choose to apply the destination state\'s rules and use the Union OSS instead.',
      ret: 'As for your normal VAT return in your own member state.',
      invoice: 'Not covered by this guide. Check your national invoicing rules.',
      rate: rateText('Standard rate of your own member state', home),
    }, [THRESHOLD_NOTE]));
    const union = () => withPortal(make({
      regime: 'Union OSS', who: 'You, as the supplier',
      register: 'Register for the Union OSS with the tax authority of the member state where you are established. This is your member state of identification.',
      ret: RETURN_Q,
      invoice: goods
        ? 'Under the Union OSS, EU rules do not require an invoice for distance sales of goods to consumers. If you issue one, the invoicing rules of your member state of identification apply.'
        : 'Not covered by this guide for services. Check the invoicing rules of your member state of identification.',
      rate: destRate(dest),
    }, [THRESHOLD_NOTE, CORRECTIONS_NOTE, RECORDS_NOTE, EXCLUSION_NOTE], [RETURN_Q_SRC]));
    if (over10k === 'yes') outcomes = [union()];
    else if (over10k === 'no') outcomes = [own()];
    else {
      notes.push('Check your EU-wide total of cross-border sales to consumers. The result depends on whether it is above or below €10,000.');
      outcomes = [own(), union()];
    }
  }
  outcomes.forEach((o) => { if (/\d%/.test(o.rate) && !o.sources.includes(RATE_SRC)) o.sources.push(RATE_SRC); });
  return { outcomes, upcoming: UPCOMING.map((u) => ({ ...u })), notes };
}

module.exports = { assessOss, needs, PORTALS, PORTAL_CHECK, RATE_UNCHECKED };
