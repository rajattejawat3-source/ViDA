// Verification record per member-state profile (COO audit 1, docs/coo-unverified-audit-1.md and .json).
// A profile item counts as checked only when a saved Growth verification note covers that exact fact (class B in the
// audit: seen in an official search extract). Everything else on a profile is shown "Not yet checked". Add a key only
// when Growth files a record for it; remove it when the text changes.
// Keys: "b2b.status" (status and headline), "b2b.details[0]", "simplified", "timeline[0]", "changes[0]". Formats,
// channels, national fields, rules, sector notes, requirement notes and airline data have no record yet. Standard rates
// and the GV4 statuses are recorded below (RATE_RECORD, RECORDS).
// The R1 wordings from growth-verification-3 (ES headline and first B2B detail, FI headline, RO upload period, SE month)
// are included: they repeat the cleared text.
const ITEMS = {
  AT: ['b2b.status', 'b2c.status', 'b2g.status', 'simplified', 'timeline[0]'],
  BE: ['b2b.status', 'b2b.details[4]', 'timeline[1]', 'changes[0]'],
  BG: ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'b2b.details[3]', 'b2b.details[4]', 'b2c.details[0]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'timeline[1]', 'sources[0]', 'sources[1]', 'sources[2]'],
  CY: ['b2g.status', 'b2b.details[0]', 'b2b.details[1]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[1]', 'sources[2]'],
  CZ: ['b2b.status', 'b2c.status'],
  DE: ['b2b.status', 'b2b.details[2]', 'b2b.details[3]', 'b2b.details[6]', 'timeline[1]', 'timeline[3]', 'timeline[4]'],
  DK: ['b2b.status', 'b2b.details[2]', 'b2g.status', 'timeline[2]', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2b.channel', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'national[0]', 'simplified', 'timeline[0]', 'sources[0]', 'sources[1]', 'sources[2]'],
  EE: ['b2b.status', 'timeline[1]', 'timeline[2]'],
  // ES timeline indices moved up by one when the 20 Apr 2026 entry came back (GV4-2).
  ES: ['b2c.details[1]', 'timeline[2]', 'timeline[3]', 'timeline[4]', 'timeline[5]', 'changes[0]', 'b2b.status', 'b2b.details[0]'],
  FI: ['b2b.details[0]', 'b2c.status', 'b2g.status', 'b2b.status', 'b2b.details[1]', 'b2b.details[2]', 'b2b.formats', 'b2b.channel', 'b2g.formats', 'b2g.channel', 'timeline[0]', 'sources[0]', 'sources[1]', 'sources[2]', 'sources[3]'],
  FR: ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'timeline[1]', 'timeline[2]'],
  GR: ['b2b.status', 'timeline[1]', 'timeline[2]', 'timeline[3]', 'changes[0]'],
  HR: ['b2b.details[3]', 'timeline[2]'],
  HU: [], // b2b.status: CV-HU row 1 record replaces the GV3 entry
  IE: ['b2b.status', 'b2b.details[0]', 'timeline[0]', 'timeline[1]'],
  IT: ['b2b.status', 'b2b.details[3]', 'b2c.status', 'timeline[2]', 'timeline[4]', 'timeline[6]'],
  LU: ['b2b.status', 'b2b.details[0]', 'timeline[1]', 'changes[0]'],
  LV: ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]'],
  MT: ['b2b.status', 'b2c.status', 'b2g.status'],
  NL: ['b2b.status', 'b2b.details[1]', 'b2b.details[2]', 'simplified', 'timeline[2]', 'timeline[3]', 'timeline[5]', 'timeline[6]', 'changes[0]', 'changes[1]'],
  PL: ['b2b.status', 'b2b.details[4]', 'b2b.details[5]', 'timeline[0]', 'timeline[1]', 'timeline[2]', 'changes[0]'],
  PT: ['b2g.status'],
  RO: ['b2b.status', 'b2b.details[0]', 'b2c.status', 'b2g.status', 'timeline[0]', 'timeline[1]', 'timeline[2]', 'timeline[3]', 'b2b.details[1]'],
  SE: ['b2b.status', 'timeline[1]', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2b.channel', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[1]', 'sources[2]', 'sources[3]'],
  SI: ['b2b.status', 'b2g.status', 'timeline[1]'],
  SK: ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]'],
};

// growth-verification-4 batch 1 (docs/growth-verification-4-batch1.md): items checked on pages Growth opened itself
// (type O), with the page and the check date. Keys as in ITEMS. Row numbers are the report's.
const GV4_DATE = '2026-11-29';
const EC = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/';
const rec = (url, row) => ({ type: 'O', url, checked: GV4_DATE, ref: `GV4-1 row ${row}` });
const ec = (id, name, row) => rec(`${EC}${id}/eInvoicing+in+${name}`, row);
const BOE_RD = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295';
const RECORDS = {
  BE: { 'b2c.status': ec(467108877, 'Belgium', 1), 'b2g.status': ec(467108877, 'Belgium', 2) },
  BG: { 'b2c.status': ec(467108878, 'Bulgaria', 3), 'b2g.status': ec(467108878, 'Bulgaria', 4) },
  HR: { 'b2b.status': ec(467108879, 'Croatia', 5), 'b2c.status': ec(467108879, 'Croatia', 6), 'b2g.status': ec(467108879, 'Croatia', 7) },
  CY: { 'b2b.status': rec('https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Cyprus', 8), 'b2c.status': rec('https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Cyprus', 9) },
  CZ: { 'b2g.status': rec('https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet', 10) },
  DK: { 'b2c.status': ec(467108882, 'Denmark', 11) },
  EE: { 'b2c.status': ec(467108883, 'Estonia', 12), 'b2g.status': ec(467108883, 'Estonia', 13) },
  // Row 14: the status is type O; the date "1 April 2020" (FI timeline) is S only and stays not yet checked.
  FI: { 'b2b.status': ec(467108884, 'Finland', 14) },
  FR: { 'b2c.status': ec(467108885, 'France', 15), 'b2g.status': ec(467108885, 'France', 16) },
  DE: { 'b2c.status': ec(467108886, 'Germany', 17), 'b2g.status': rec('https://www.gesetze-im-internet.de/erechv/BJNR355500017.html', 18) },
  GR: { 'b2c.status': ec(467108887, 'Greece', 19), 'b2g.status': ec(467108887, 'Greece', 20) },
  HU: { 'b2c.status': ec(467108888, 'Hungary', 21), 'b2g.status': ec(467108888, 'Hungary', 22) },
  IE: { 'b2c.status': ec(467108889, 'Ireland', 23), 'b2g.status': ec(467108889, 'Ireland', 24) },
  // Row 25: "since 2014" and 31 March 2015; the day "6 Jun 2014" (IT timeline) is not on the page and stays not yet checked.
  IT: { 'b2g.status': ec(467108890, 'Italy', 25) },
  LV: { 'b2c.status': ec(467108891, 'Latvia', 26) },
  LT: { 'b2b.status': ec(467108892, 'Lithuania', 27), 'b2c.status': ec(467108892, 'Lithuania', 28), 'b2g.status': ec(467108892, 'Lithuania', 29) },
  LU: { 'b2c.status': ec(467108893, 'Luxembourg', 30), 'b2g.status': ec(467108893, 'Luxembourg', 31) },
  NL: { 'b2c.status': ec(467108895, 'The+Netherlands', 32), 'b2g.status': ec(467108895, 'The+Netherlands', 33) },
  PL: { 'b2c.status': ec(467108896, 'Poland', 34), 'b2g.status': ec(467108896, 'Poland', 35) },
  PT: { 'b2b.status': ec(467108897, 'Portugal', 36), 'b2c.status': ec(467108897, 'Portugal', 37) },
  SK: { 'b2c.status': ec(467108899, 'Slovakia', 38) },
  SI: { 'b2c.status': ec(467108900, 'Slovenia', 39) },
  ES: {
    'b2b.status': rec(BOE_RD, 40), 'b2b.details[0]': rec('https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20587', 40),
    'b2c.status': rec(BOE_RD, 41), 'b2c.details[1]': rec('https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', '3.7'),
    'b2g.status': rec('https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722', 42),
  },
  SE: { 'b2c.status': ec(467108902, 'Sweden', 43), 'b2g.status': ec(467108902, 'Sweden', 44) },
};

// growth-verification-4 batch 2 (dated items, checked 29 November 2026; DK.changes[0] and MT.timeline[0] re-opened on
// 30 November). type 'S': a search extract only (url null where the report names no address).
const recAt = (type, url, ref, checked) => ({ type, url: url || null, checked: checked || GV4_DATE, ref });
const LOGIUS = 'https://www.logius.nl/actueel/e-facturatie-europees-formaat-verplicht-vanaf-18-april';
const GV4_2 = {
  BE: { 'timeline[0]': recAt('S', 'https://efactuur.belgium.be/nl/news/algemene-verplichting-elektronisch-factureren-aan-de-overheid', 'GV4-2 BE.timeline[0]'),
    'timeline[2]': recAt('S', 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf', 'GV4-2 BE.timeline[2]') },
  BG: { 'timeline[0]': recAt('S', null, 'GV4-2 BG.timeline[0] (NRA SAF-T documents page; MoF report)') },
  DE: { 'timeline[0]': recAt('O', 'https://www.gesetze-im-internet.de/erechv/BJNR355500017.html', 'GV4-2 DE.timeline[0]'),
    'timeline[2]': recAt('O', 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html', 'GV4-2 DE.timeline[2]') },
  DK: { 'timeline[0]': recAt('S', 'https://www.retsinformation.dk/eli/lta/2004/991', 'GV4-2 DK.timeline[0]'),
    'timeline[1]': recAt('O', `${EC}467108882/eInvoicing+in+Denmark`, 'GV4-2 DK.timeline[1]'),
    'changes[0]': recAt('O', 'https://www.retsinformation.dk/eli/lta/2026/811', 'GV4-2 DK.changes[0] (addendum)', '2026-11-30') },
  EE: { 'timeline[0]': recAt('O', `${EC}467108883/eInvoicing+in+Estonia`, 'GV4-2 EE.timeline[0]') },
  ES: { 'timeline[0]': recAt('O', 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722', 'GV4-2 ES.timeline[0]'),
    'timeline[1]': recAt('O', BOE_RD, 'GV4-2 ES.timeline[1] (derived date)'),
    'changes[1]': recAt('O', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587', 'GV4-2 ES.changes[1] (derived dates)') },
  FI: { 'timeline[0]': recAt('S', null, 'GV4-2 FI.timeline[0] (date: State Treasury extract; content: EC FI, O)') },
  FR: { 'timeline[0]': recAt('O', `${EC}467108885/eInvoicing+in+France`, 'GV4-2 FR.timeline[0]') },
  HR: { 'timeline[0]': recAt('O', `${EC}467108879/eInvoicing+in+Croatia`, 'GV4-2 HR.timeline[0]'),
    'timeline[1]': recAt('O', `${EC}467108879/eInvoicing+in+Croatia`, 'GV4-2 HR.timeline[1]') },
  HU: { 'timeline[0]': recAt('O', `${EC}467108888/eInvoicing+in+Hungary`, 'GV4-2 HU.timeline[0]'),
    'timeline[1]': recAt('O', `${EC}467108888/eInvoicing+in+Hungary`, 'GV4-2 HU.timeline[1]'),
    'timeline[2]': recAt('O', `${EC}467108888/eInvoicing+in+Hungary`, 'GV4-2 HU.timeline[2]') },
  IT: { 'timeline[0]': recAt('O', `${EC}467108890/eInvoicing+in+Italy`, 'GV4-2 IT.timeline[0]'),
    'timeline[1]': recAt('O', `${EC}467108890/eInvoicing+in+Italy`, 'GV4-2 IT.timeline[1]'),
    'timeline[3]': recAt('O', 'https://www.agenziaentrate.gov.it/portale/documents/20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f', 'GV4-2 IT.timeline[3]'),
    'timeline[5]': recAt('O', null, 'GV4-2 IT.timeline[5] (SdI technical specifications 1.10, change log)') },
  LT: { 'timeline[0]': recAt('O', `${EC}467108892/eInvoicing+in+Lithuania`, 'GV4-2 LT.timeline[0]'),
    'timeline[1]': recAt('O', `${EC}467108892/eInvoicing+in+Lithuania`, 'GV4-2 LT.timeline[1]') },
  LU: { 'timeline[0]': recAt('O', `${EC}467108893/eInvoicing+in+Luxembourg`, 'GV4-2 LU.timeline[0]') },
  MT: { 'timeline[0]': recAt('O', 'https://legislation.mt/eli/act/2026/3/eng', 'GV4-2 MT.timeline[0] (addendum; 1 Jan 2027 start: MTCA notes, S)', '2026-11-30') },
  // National law (Stb. 2018, 321; Logius) prevails over the Commission page's 1 November 2019 (GV4-2 focus answer 3).
  NL: { 'timeline[0]': recAt('S', LOGIUS, 'GV4-2 NL.timeline[0]'), 'timeline[1]': recAt('S', 'https://zoek.officielebekendmakingen.nl/stb-2018-321.html', 'GV4-2 NL.timeline[1]'),
    'timeline[4]': recAt('S', null, 'GV4-2 NL.timeline[4] (Rijksoverheid, 11 Sep 2026)'),
    'b2g.status': recAt('S', LOGIUS, 'GV4-2 focus answer 3 (replaces GV4-1 row 33)'), 'b2g.details[0]': recAt('S', 'https://zoek.officielebekendmakingen.nl/stb-2018-321.html', 'GV4-2 focus answer 3') },
  PT: { 'timeline[0]': recAt('O', `${EC}467108897/eInvoicing+in+Portugal`, 'GV4-2 PT.timeline[0] (Commission summary)'),
    'timeline[1]': recAt('S', 'https://diariodarepublica.pt/dr/detalhe/portaria/195-2020-140210523', 'GV4-2 PT.timeline[1]'),
    'changes[0]': recAt('S', 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352', 'GV4-2 PT.changes[0]'),
    'changes[1]': recAt('S', 'https://app.parlamento.pt/OE2027/HTML/OrcamentoEstado2027.html', 'GV4-2 PT.changes[1] (date not yet checked)') },
  RO: { 'timeline[4]': recAt('S', 'https://legislatie.just.ro/Public/DetaliiDocument/305817', 'GV4-2 RO.timeline[4]') },
  SE: { 'timeline[0]': recAt('O', `${EC}467108902/eInvoicing+in+Sweden`, 'GV4-2 SE.timeline[0]'),
    'timeline[1]': recAt('S', 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269', 'GV4-2 SE.timeline[1]') },
  SI: { 'timeline[0]': recAt('O', `${EC}467108900/eInvoicing+in+Slovenia`, 'GV4-2 SI.timeline[0]') },
};
// growth-verification-4 batch 7, part C: simplified-invoice limits (checked 30 November 2026).
const B7 = '2026-11-30';
const GV4_7 = {
  FI: { simplified: recAt('O', 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', 'GV4-7 C FI (§ 209 f(1) point 1)', B7) },
  IE: { simplified: recAt('O', 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/66/revised/en/html', 'GV4-7 C IE (s. 66(1)(b))', B7) },
  SE: { simplified: recAt('O', 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', 'GV4-7 C SE (17 kap. 26 §)', B7) },
  LV: { simplified: recAt('O', 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', 'GV4-7 C LV (art. 126(2) point 1)', B7) },
  CZ: { simplified: recAt('S', null, 'GV4-7 C CZ (e-Sbírka extract)', B7) },
  SI: { simplified: recAt('S', null, 'GV4-7 C SI (FURS extract)', B7) },
  EE: { simplified: recAt('S', null, 'GV4-7 C EE (EMTA extract)', B7) },
};
// Country verification BE (docs/country-verify/be-verified.md), checked 30 November 2026. Rejected and not recorded: b2c.details[0]
// (row 20), national[1] (row 24). Formats, channels and national[0] are recorded here too (rows 18, 19, 21, 22, 23).
const CV = '2026-11-30';
const BE_EINV = 'https://einvoice.belgium.be/en/';
const BE_EC = `${EC}467108877/eInvoicing+in+Belgium`;
const BE_KAMER = 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf';
const CV_BE = {
  BE: {
    'b2b.status': recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 1', CV),
    'b2b.details[0]': recAt('O', `${BE_EINV}FAQ/general-questions-b2b`, 'CV-BE row 15', CV),
    'b2b.details[1]': recAt('O', BE_EC, 'CV-BE row 16', CV),
    'b2b.details[2]': recAt('O', BE_EC, 'CV-BE row 17', CV),
    'b2b.details[3]': recAt('O', `${BE_EINV}news/period-tolerance-during-first-three-months-2026`, 'CV-BE row 14 (as edited; "ended": FPS BOSA news title, S)', CV),
    'b2b.details[4]': recAt('S', BE_KAMER, 'CV-BE row 8 (as edited; 2028 date S-p with EC and FAQ e-reporting, O)', CV),
    'b2b.formats': recAt('O', BE_EC, 'CV-BE row 18', CV),
    'b2b.channel': recAt('O', `${BE_EINV}article/structured-electronic-invoices-between-companies-are-compulsory-2026`, 'CV-BE row 19', CV),
    'b2c.status': recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 2', CV),
    'b2g.status': recAt('O', `${BE_EINV}article/e-invoicing-government`, 'CV-BE row 3 (as edited)', CV),
    'b2g.details[0]': recAt('O', `${BE_EINV}article/e-invoicing-government`, 'CV-BE row 13 (as edited)', CV),
    'b2g.details[1]': recAt('O', BE_EC, 'CV-BE row 22 (new detail: responsible authority from 1 January 2027)', CV),
    'b2g.formats': recAt('O', BE_EC, 'CV-BE row 21', CV),
    'b2g.channel': recAt('O', BE_EC, 'CV-BE row 22 (as edited)', CV),
    simplified: recAt('S', 'https://www.ejustice.just.fgov.be/eli/arrete/1992/12/29/1992003823/justel', 'CV-BE row 12 (as edited; EUR 100 Justel extract, art. 13 RD1 in FAQ, O)', CV),
    'national[0]': recAt('O', `${BE_EINV}FAQ/general-questions-about-peppol`, 'CV-BE row 23 (scheme 0208; BT-30 not checked)', CV),
    'timeline[0]': recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 4 (as edited)', CV),
    'timeline[1]': recAt('O', `${BE_EINV}FAQ/general-questions-b2b`, 'CV-BE row 5', CV),
    'timeline[2]': recAt('O', BE_EC, 'CV-BE row 6', CV),
    'changes[0]': recAt('S', BE_KAMER, 'CV-BE row 7 (type corrected to S)', CV),
  },
};
// Country verification HR (docs/country-verify/hr-verified.md), checked 30 November 2026, all type O except the link-only
// sources[0]. Rejected and not recorded: sources[1] (Fina Peppol page, row 19).
const cvhr = (type, url, row) => ({ type, url, checked: CV, ref: `CV-HR row ${row}` });
const PU = 'https://porezna-uprava.gov.hr/hr/';
const ZF = 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html';
const JN = 'https://narodne-novine.nn.hr/clanci/sluzbeni/2018_10_94_1817.html';
const ECHR = `${EC}467108879/eInvoicing+in+Croatia`;
const CV_HR = {
  HR: {
    'b2b.status': cvhr('O', `${PU}vodic-kroz-fiskalizaciju-2-0-8151/8151`, 2),
    'b2b.details[0]': cvhr('O', `${PU}izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048`, 3),
    'b2b.details[1]': cvhr('O', ZF, 4),
    'b2b.details[2]': cvhr('O', ZF, 5),
    'b2b.details[3]': cvhr('O', `${PU}izdavanje-eracuna/9013`, 6),
    'b2b.formats': cvhr('O', ZF, 7),
    'b2b.channel': cvhr('O', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2026_01_11_88.html', 8),
    'b2c.status': cvhr('O', ECHR, 9),
    'b2c.details[0]': cvhr('O', `${PU}fiskalizacija-racuna-u-krajnjoj-potrosnji-b2c-poslovanje/8033`, 10),
    'b2g.status': cvhr('O', JN, 11),
    'b2g.formats': cvhr('O', ECHR, 12),
    'b2g.channel': cvhr('O', JN, 13),
    'timeline[0]': cvhr('O', JN, 14),
    'timeline[1]': cvhr('O', `${PU}vodic-kroz-fiskalizaciju-2-0-8151/8151`, 15),
    'timeline[2]': cvhr('O', ZF, 16),
    'national[0]': cvhr('O', `${PU}klasifikacija-proizvoda-kpd-2025/7718`, 17),
    'sources[0]': cvhr('S', `${PU}izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048`, 18),
    'sources[2]': cvhr('O', ECHR, 20),
  },
};
// Country verification PL (docs/country-verify/pl-verified.md), checked 30 November 2026, type O. The Sejm vote date and
// Senate print no. inside b2b.details[4] and changes[0] stay S (not re-cleared).
const ELI_VAT = 'https://eli.gov.pl/eli/DU/2004/535';
const KSEF_ZK = 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/';
const MF_1116 = 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r';
const cvpl = (url, row) => recAt('O', url, `CV-PL row ${row}`, CV);
const CV_PL = { PL: {
  'b2b.status': cvpl(KSEF_ZK, 1), 'b2b.details[0]': cvpl(ELI_VAT, 2), 'b2b.details[1]': cvpl(ELI_VAT, 3),
  'b2b.details[2]': cvpl(ELI_VAT, 4), 'b2b.details[3]': cvpl('https://ksef.podatki.gov.pl/ksef-news/zasady-obowiazywania-ksef-i-przepisy-prawne/', 5),
  'b2b.details[4]': cvpl(MF_1116, '6 (substance; Sejm date and Senate print S)'), 'b2b.details[5]': cvpl(ELI_VAT, 7),
  'b2b.details[6]': cvpl(ELI_VAT, 8), 'b2b.formats': cvpl('https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/', 9),
  'b2b.channel': cvpl(ELI_VAT, 10), 'b2c.details[0]': cvpl(ELI_VAT, 11),
  'b2c.formats': cvpl('https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/', 12), 'b2c.channel': cvpl('https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/', 13),
  'b2g.formats': cvpl(ELI_VAT, 14), 'b2g.channel': cvpl(KSEF_ZK, 15), simplified: cvpl(ELI_VAT, 16),
  'timeline[0]': cvpl(KSEF_ZK, 17), 'timeline[1]': cvpl(MF_1116, 18), 'timeline[2]': cvpl(MF_1116, 19),
  'changes[0]': cvpl(MF_1116, '20 (substance; vote date S)'),
  'changes[1]': cvpl('https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', 21),
  'national[0]': cvpl('https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/numer-ksef-i-zbiorczy-identyfikator/', 22),
  'national[1]': cvpl(ELI_VAT, 23),
} };
// Country verification MT (docs/country-verify/mt-verified.md), checked 8 December 2026, type O. sources[0] (finance.gov.mt,
// bot check) stays not opened (row 10).
const EC_MT = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108894/eInvoicing+in+Malta';
const MT_VATA = 'https://legislation.mt/eli/cap/406/eng/pdf';
const MT_LN404 = 'https://legislation.mt/eli/ln/2018/404/eng/pdf';
const cvmt = (url, row) => recAt('O', url, `CV-MT row ${row}`, '2026-12-08');
const CV_MT = { MT: {
  'b2b.status': cvmt(EC_MT, 1), 'b2b.details[0]': cvmt(MT_VATA, 2), 'b2b.details[1]': cvmt('https://legislation.mt/eli/act/2026/3/eng/pdf', 3),
  'b2c.status': cvmt(EC_MT, 4), 'b2g.status': cvmt(MT_LN404, 5), 'b2g.details[0]': cvmt(MT_LN404, 6),
  'b2g.formats': cvmt(EC_MT, 7), 'b2g.channel': cvmt(EC_MT, 8), simplified: cvmt(MT_VATA, 9), 'sources[1]': cvmt(EC_MT, 11),
} };
// Country verification NL (docs/country-verify/nl-verified.md), checked 8 December 2026, type O. The lodging date inside
// sectorNotes.hospitality.all[0] stays S (row 45). Vendor sources[5] and [6] are rejected (rows 53, 54).
const BD_NL = 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw';
const NL_RO = 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven';
const NL_IC = 'https://www.internetconsultatie.nl/efactuur/b1';
const NL_EC = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands';
const NL_STB12 = 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html';
const NL_STB18 = 'https://zoek.officielebekendmakingen.nl/stb-2018-321.html';
const NL_LOG17 = 'https://www.logius.nl/onze-organisatie/logius-rapporteert/jaarverslag-2017/eprocurement-jaarverslag-2017';
const NL_FSPDF = 'https://www.forumstandaardisatie.nl/sites/default/files/Downloads/Bijlagen%20OS/NLCIUS/E-Factureren-Gebruiksinstructie-voor-de-basisfactuur-v1.0.2.pdf';
const BD_FAC = `${BD_NL}/administratie_bijhouden/facturen_maken`;
const BD_AR = `${BD_FAC}/factuureisen/aangepaste_regels_facturen`;
const cvnl = (url, row) => recAt('O', url, `CV-NL row ${row}`, '2026-12-08');
const CV_NL = { NL: {
  'b2b.status': cvnl(NL_RO, 1), 'b2b.details[0]': cvnl(`${BD_FAC}/facturen_maken`, 2), 'b2b.details[1]': cvnl(NL_IC, 3),
  'b2b.details[2]': cvnl(NL_RO, 4), 'b2b.details[3]': cvnl(NL_IC, 5), 'b2b.formats': cvnl(NL_EC, 6),
  'b2b.channel': cvnl('https://ondernemersplein.overheid.nl/wetten-en-regels/facturen-maken-en-versturen/', 7),
  'b2c.details[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 8), 'b2c.details[1]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 9),
  'b2g.status': cvnl(NL_LOG17, 10), 'b2g.details[0]': cvnl(NL_STB18, 11), 'b2g.details[1]': cvnl(NL_EC, 12),
  'b2g.details[2]': cvnl('https://www.rijksoverheid.nl/ministeries/ministerie-van-justitie-en-veiligheid/contact/e-factureren-bij-het-ministerie-van-justitie-en-veiligheid', 13),
  'b2g.formats': cvnl(NL_EC, 14), 'b2g.channel': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', 15),
  simplified: cvnl(`${BD_AR}/vereenvoudigde_factuur`, 16),
  'timeline[0]': cvnl(NL_LOG17, 17), 'timeline[1]': cvnl(NL_STB18, 18), 'timeline[2]': cvnl(NL_RO, 19), 'timeline[3]': cvnl(NL_IC, 20),
  'timeline[4]': cvnl(NL_RO, 21), 'timeline[5]': cvnl(NL_IC, 22), 'timeline[6]': cvnl(NL_IC, 23),
  'changes[0]': cvnl(NL_IC, 24), 'changes[1]': cvnl(NL_RO, 25),
  'national[0]': cvnl('https://zoek.officielebekendmakingen.nl/stb-2007-153.html', 26), 'national[1]': cvnl(NL_FSPDF, 27),
  'national[2]': cvnl('https://www.peppolautoriteit.nl/technische-specificaties', 28), 'national[3]': cvnl(NL_FSPDF, 29),
  'rules[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 30), 'rules[1]': cvnl(`${BD_FAC}/facturen_maken`, 31),
  'rules[2]': cvnl(`${BD_AR}/u_maakt_gebruik_van_de_verleggingsregeling`, 32), 'rules[3]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen`, 33),
  'rules[4]': cvnl(`${BD_AR}/u_maakt_gebruik_van_de_kleineondernemersregeling`, 34), 'rules[5]': cvnl(`${BD_FAC}/uw_facturen_bewaren`, 35),
  'rules[6]': cvnl(NL_IC, 36),
  'sectorNotes.airlines.all[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/personenvervoer`, 37),
  'sectorNotes.airlines.all[1]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_met_0_btw/internationaal_personenvervoer`, 38),
  airline: cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/personenvervoer`, 39),
  'sectorNotes.retail.b2c[0]': cvnl(`${BD_AR}/u_bent_detailhandelaar`, 40), 'sectorNotes.retail.b2b[0]': cvnl(`${BD_AR}/u_bent_detailhandelaar`, 41),
  'sectorNotes.wholesale.b2b[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 42),
  'sectorNotes.construction.b2b[0]': cvnl(`${BD_NL}/btw_berekenen_aan_uw_klanten/waarover_btw_berekenen/verleggingsregeling/wanneer_btw_verleggen`, 43),
  'sectorNotes.construction.b2c[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/werkzaamheden_aan_woningen`, 44),
  'sectorNotes.hospitality.all[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/diensten_met_9_btw`, '45 (lodging date S)'),
  'sectorNotes.ecommerce.b2c[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 46),
  'sectorNotes.services.b2b[0]': cvnl(NL_STB12, 47),
  'sources[0]': cvnl(NL_RO, 48), 'sources[1]': cvnl(NL_IC, 49), 'sources[2]': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', 50),
  'sources[3]': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/peppol/wie-doet-wat-voor', 51), 'sources[4]': cvnl(NL_EC, 52),
  'sources[7]': cvnl(NL_FSPDF, 55), 'sources[8]': cvnl('https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/', 56),
} };
// Country verification FR (docs/country-verify/fr-verified.md), checked 8 December 2026. Type O except simplified and
// b2g.details[0] (S-p). Rejected: sources[4] and [5] (vendors, replaced), legal retention and reverse.
const FR_IMP = 'https://www.impots.gouv.fr';
const FR_FE = `${FR_IMP}/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique`;
const FR_DEC = `${FR_IMP}/professionnel/je-decouvre-la-facturation-electronique`;
const FR_APP = `${FR_IMP}/japprofondis-mes-connaissances-sur-la-reforme`;
const FR_FAQD = `${FR_FE}/faq---fe_je-decouvre-la-facturation-electronique.pdf`;
const FR_GUIDE = `${FR_FE}/guide_pratique_facturation_electronique.pdf`;
const FR_DATA = `${FR_FE}/japprof_donnees-de-facture-a-transmettre-a-ladministration-correspondance-flux_vf.pdf`;
const FR_REF = `${FR_FE}/facturation-electronique_documentation-juridique.pdf`;
const FR_PA = `${FR_IMP}/facturation-electronique-et-plateformes-agreees`;
const FR_EC = `${EC}467108885/eInvoicing+in+France`;
const cvfr = (url, row, type = 'O') => recAt(type, url, `CV-FR row ${row}`, '2026-12-08');
const CV_FR = { FR: {
  'b2b.status': cvfr(FR_DEC, 1), 'b2c.status': cvfr(FR_DEC, 2), 'b2g.status': cvfr(FR_EC, 3),
  'timeline[0]': cvfr(FR_EC, 4), 'timeline[1]': cvfr(FR_DEC, 5), 'timeline[2]': cvfr(FR_DEC, 6),
  simplified: cvfr('https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276', '9 (as edited; S-p)', 'S'),
  'b2b.details[0]': cvfr(FR_FAQD, 26), 'b2b.details[1]': cvfr(FR_FAQD, 27), 'b2b.details[2]': cvfr(FR_DEC, 28),
  'b2b.details[3]': cvfr(FR_APP, 29), 'b2b.formats': cvfr(`${FR_FE}/fiches_reforme/fiche-1_f.pdf`, 30), 'b2b.channel': cvfr(FR_PA, 31),
  'b2c.details[0]': cvfr(FR_APP, '32 (as edited)'), 'b2c.channel': cvfr(FR_PA, 33),
  'b2g.details[0]': cvfr('https://communaute.chorus-pro.gouv.fr/documentation/guide-de-lecture-de-lannuaire-des-entites-publiques/', '34 (as edited; S-p)', 'S'),
  'b2g.formats': cvfr(`${FR_IMP}/actualite/chorus-pro-restera-la-plateforme-de-reference-pour-la-facturation-electronique-du-secteur`, 35),
  'b2g.channel': cvfr(FR_FAQD, 36),
  'national[0]': cvfr(FR_DATA, '37 (as edited)'), 'national[1]': cvfr(FR_DATA, '38 (as edited)'),
  'sources[0]': cvfr(FR_DEC, 39), 'sources[1]': cvfr(FR_REF, 40), 'sources[2]': cvfr(FR_REF, '41 (identity and URL via DGFiP list; Légifrance 403)'),
  'sources[3]': cvfr(FR_EC, 42), 'sources[4]': cvfr(FR_GUIDE, '43 (replacement)'), 'sources[5]': cvfr(FR_FAQD, '44 (replacement)'),
} };
// Country verification ES (docs/country-verify/es-verified.md), checked 8 December 2026. Type O except the four AEAT
// source rows (S: official search extract, title verbatim; the AEAT hosts refuse the proxy).
const CV_ES_DATE = '2026-12-08';
const ES_BOE = 'https://www.boe.es/buscar/act.php?id=';
const ES_RD238 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295';
const ES_HAC = `${ES_BOE}BOE-A-2026-20587`;
const ES_RDL43 = 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701';
const ES_L25 = `${ES_BOE}BOE-A-2013-13722`;
const ES_LIVA = `${ES_BOE}BOE-A-1992-28740`;
const ES_RIVA = `${ES_BOE}BOE-A-1992-28925`;
const ES_RF = `${ES_BOE}BOE-A-2012-14696`;
const ES_RSIF = `${ES_BOE}BOE-A-2023-24840`;
const ES_O1650 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2015-8844';
const ES_EC = `${EC}467108901/eInvoicing+in+Spain`;
const AEAT = 'https://sede.agenciatributaria.gob.es';
const cves = (url, row, type = 'O') => recAt(type, url, `CV-ES row ${row}`, CV_ES_DATE);
const CV_ES = { ES: {
  'b2b.details[1]': cves(ES_RD238, 1), 'b2b.details[2]': cves(ES_RD238, '2 (as edited)'), 'b2b.details[3]': cves(ES_RF, 3),
  'b2b.formats': cves(ES_RD238, 4), 'b2b.channel': cves(ES_RD238, 5), 'b2c.details[0]': cves(ES_RF, '6 (as edited)'),
  'b2g.details[0]': cves(ES_L25, 7), 'b2g.details[1]': cves(ES_O1650, 8), 'b2g.formats': cves(ES_O1650, 9), 'b2g.channel': cves(ES_L25, 10),
  simplified: cves(ES_RF, 11),
  'timeline[2]': cves(ES_HAC, 12), 'timeline[3]': cves(ES_RD238, '13 (derived date)'), 'timeline[4]': cves(ES_RD238, '14 (derived date)'),
  'timeline[5]': cves(ES_RDL43, '15 (as edited; derived date)'), 'changes[0]': cves(ES_RDL43, '16 (as edited)'),
  'national[0]': cves(ES_RF, '17 (as edited)'), 'national[1]': cves('https://www.boe.es/boe/dias/2014/06/25/pdfs/BOE-A-2014-6662.pdf', '18 (as edited)'),
  'rules[0]': cves(ES_RF, 19), 'rules[1]': cves(ES_RF, '20 (as edited)'), 'rules[2]': cves(ES_RF, 21), 'rules[3]': cves(ES_LIVA, 22),
  'rules[4]': cves(ES_LIVA, '23 (as edited)'), 'rules[5]': cves(ES_RSIF, '24 (as edited; TicketBAI S-p)'), 'rules[6]': cves(ES_RIVA, '25 (as edited)'),
  'rules[7]': cves(ES_LIVA, '26 (as edited)'),
  'sectorNotes.airlines.all[0]': cves(ES_LIVA, 27), 'sectorNotes.airlines.all[1]': cves(ES_LIVA, 28), airline: cves(ES_LIVA, 29),
  'sectorNotes.retail.b2c[0]': cves(ES_LIVA, '30 (as edited)'), 'sectorNotes.retail.b2b[0]': cves(ES_RF, 31),
  'sectorNotes.wholesale.b2b[0]': cves(ES_RF, '32 (as edited)'), 'sectorNotes.construction.b2b[0]': cves(ES_LIVA, '33 (as edited)'),
  'sectorNotes.construction.b2c[0]': cves(ES_LIVA, '34 (as edited)'), 'sectorNotes.hospitality.all[0]': cves(ES_LIVA, '35 (as edited)'),
  'sectorNotes.ecommerce.b2c[0]': cves(ES_RF, '36 (as edited)'), 'sectorNotes.services.b2b[0]': cves(`${ES_BOE}BOE-A-2007-6820`, 37),
  'reqNotes.sellerVat': cves(`${ES_BOE}BOE-A-2007-15984`, 38), 'reqNotes.buyerVat': cves(ES_RF, '39 (as edited)'), 'reqNotes.number': cves(ES_RF, 40),
  'sources[0]': cves(`${AEAT}/Sede/iva/factura-electronica/calendario-implantacion.html`, 41, 'S'),
  'sources[1]': cves(ES_EC, '42 (link only)'), 'sources[2]': cves(ES_RD238, 43), 'sources[3]': cves(ES_HAC, 44), 'sources[4]': cves(ES_L25, 45),
  'sources[5]': cves(ES_RDL43, 46), 'sources[6]': cves('https://www.boe.es/eli/es/rd/2026/03/25/238/con', 47),
  'sources[7]': cves(`${AEAT}/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf`, '48 (as edited)', 'S'),
  // indices after removing the three vendor entries (rows 49, 50, 52): old [10] -> [8], old [12] -> [9]
  'sources[8]': cves(`${AEAT}/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html`, 51, 'S'),
  'sources[9]': cves(`${AEAT}/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html`, 53, 'S'),
} };
// Country verification DE (docs/country-verify/de-verified.md), checked 8 December 2026.
// O = opened; S = search extract (bundesfinanzministerium.de served a bot check: rows 11, 26 to 28, 36, 44, 71, 72).
const DE_USTG = 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html';
const DE_U27 = 'https://www.gesetze-im-internet.de/ustg_1980/__27.html';
const DE_U14 = 'https://www.gesetze-im-internet.de/ustg_1980/__14.html';
const DE_USTDV = 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html';
const DE_ERECHV = 'https://www.gesetze-im-internet.de/erechv/BJNR355500017.html';
const DE_AO = 'https://www.gesetze-im-internet.de/ao_1977/__146a.html';
const DE_EC = `${EC}467108886/eInvoicing+in+Germany`;
const DE_FAQ = 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html';
const DE_BMF26 = 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile';
const cvde = (type, url, row) => recAt(type, url, `CV-DE row ${row}`, '2026-12-08');
const CV_DE = { DE: {
  'b2b.status': cvde('O', DE_EC, 1), 'timeline[1]': cvde('O', DE_EC, 5), 'timeline[3]': cvde('O', DE_U27, 7), 'timeline[4]': cvde('O', DE_U27, 8),
  'b2b.details[0]': cvde('O', DE_USTG, 23), 'b2b.details[1]': cvde('O', DE_U27, 24), 'b2b.details[2]': cvde('O', DE_U27, 9),
  'b2b.details[3]': cvde('O', DE_U27, 10), 'b2b.details[4]': cvde('O', DE_USTDV, 25), 'b2b.details[5]': cvde('S', DE_FAQ, '26 (as edited)'),
  'b2b.details[6]': cvde('S', DE_BMF26, '11 (S-p)'), 'b2b.formats': cvde('S', DE_FAQ, 27), 'b2b.channel': cvde('S', DE_FAQ, '28 (as edited)'),
  'b2c.details[0]': cvde('O', DE_USTG, '29 (as edited)'), 'b2c.details[1]': cvde('O', DE_USTG, 30),
  'b2g.details[0]': cvde('O', DE_ERECHV, 16), 'b2g.details[1]': cvde('O', DE_ERECHV, 31), 'b2g.details[2]': cvde('O', DE_EC, '32 (as edited)'),
  'b2g.formats': cvde('O', DE_ERECHV, '33 (as edited)'), 'b2g.channel': cvde('O', DE_EC, '34 (as edited)'),
  simplified: cvde('O', DE_USTDV, 15),
  'national[0]': cvde('O', DE_ERECHV, '35 (as edited)'), 'national[1]': cvde('S', DE_FAQ, '36 (as edited)'), 'national[2]': cvde('O', DE_ERECHV, '37 (as edited)'),
  'rules[0]': cvde('O', DE_USTG, '38 (as edited)'), 'rules[1]': cvde('O', DE_USTG, 17), 'rules[2]': cvde('O', DE_USTG, 39), 'rules[3]': cvde('O', DE_USTG, 40),
  'rules[4]': cvde('O', DE_USTDV, 41), 'rules[5]': cvde('O', DE_USTG, 42), 'rules[6]': cvde('O', DE_USTG, 43), 'rules[7]': cvde('S', DE_FAQ, 44),
  'reqNotes.sellerVat': cvde('O', DE_USTG, 45), 'reqNotes.supplyDate': cvde('O', DE_USTDV, '46 (as edited)'),
  'reqNotes.lines': cvde('O', DE_USTG, '47 (as edited)'), 'reqNotes.payment': cvde('O', DE_ERECHV, '48 (as edited)'),
  'sectorNotes.airlines.all[0]': cvde('O', DE_USTG, 49), 'sectorNotes.retail.b2c[0]': cvde('O', DE_AO, '50 (as edited)'),
  'sectorNotes.retail.b2b[0]': cvde('O', DE_USTDV, 51), 'sectorNotes.wholesale.b2b[0]': cvde('O', DE_USTDV, '52 (as edited)'),
  'sectorNotes.construction.b2b[0]': cvde('O', DE_USTG, 53), 'sectorNotes.construction.b2c[0]': cvde('O', DE_USTG, 54),
  'sectorNotes.hospitality.all[0]': cvde('O', DE_USTG, 55), 'sectorNotes.ecommerce.b2c[0]': cvde('O', DE_USTG, '56 (as edited)'),
  'sectorNotes.services.b2b[0]': cvde('O', DE_USTDV, '57 (as edited)'), airline: cvde('O', DE_USTG, 58),
  'sources[0]': cvde('S', DE_FAQ, 71), 'sources[1]': cvde('S', DE_BMF26, 72), 'sources[2]': cvde('O', DE_U27, 73),
  'sources[4]': cvde('O', DE_EC, 75), 'sources[5]': cvde('O', DE_U14, '76 (as edited)'),
} };
// Later batches take precedence over earlier ones for the same key.
// Country verification AT (docs/country-verify/at-verified.md), checked 9 December 2026.
// O = opened (ris.bka.gv.at and the Commission page); S = search extract (usp.gv.at refuses the proxy: rows 26, 27).
const AT_USTG = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873';
const AT_ERECHV = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167';
const AT_IKT = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805';
const AT_EC = `${EC}467108876/eInvoicing+in+Austria`;
const AT_USP = 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung';
const cvat = (type, url, row) => recAt(type, url, `CV-AT row ${row}`, '2026-12-09');
const CV_AT = { AT: {
  'b2b.status': cvat('O', AT_EC, 1), 'b2c.status': cvat('O', AT_EC, 2), 'b2g.status': cvat('O', AT_IKT, 3),
  'timeline[0]': cvat('O', AT_ERECHV, 4), simplified: cvat('O', AT_USTG, 5),
  'b2b.details[0]': cvat('O', AT_USTG, '20 (as edited)'), 'b2b.formats': cvat('O', AT_USTG, '21 (as edited)'),
  'b2g.details[0]': cvat('O', AT_ERECHV, 22), 'b2g.details[1]': cvat('O', AT_ERECHV, '23 (as edited)'),
  'b2g.formats': cvat('O', AT_EC, '24 (as edited)'), 'b2g.channel': cvat('O', AT_ERECHV, 25),
  'national[0]': cvat('O', AT_ERECHV, '19 (as edited; BT-13 is a label only)'),
  'sources[0]': cvat('S', `${AT_USP}/e-rechnung.html`, '26 (as edited)'),
  'sources[1]': cvat('S', `${AT_USP}/e-rechnung-an-die-oeffentliche-verwaltung.html`, '27 (as edited)'),
  'sources[2]': cvat('O', AT_EC, 28), 'sources[3]': cvat('O', AT_ERECHV, '29 (as edited)'), 'sources[4]': cvat('O', AT_IKT, '29 (as edited)'),
} };

// Country verification IT (docs/country-verify/it-verified.md), checked 9 December 2026.
// O = opened (agenziaentrate.gov.it, gazzettaufficiale.it, the Commission page); S = search result only
// (peppol.agid.gov.it refuses the proxy: row 71).
const IT_AE = 'https://www.agenziaentrate.gov.it/portale/documents/';
const IT_GUIDA = `${IT_AE}d/guest/guida_fattura_elettronica_dicembre_2025`;
const IT_ST110 = `${IT_AE}d/guest/allegato-a-specifiche-tecniche-vers-1-10_`;
const IT_SCHEDA = 'https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027';
const IT_MOTIVI = `${IT_AE}d/guest/motivi_dell_aggiornamento_20novembre2026`;
const IT_TUIVA = 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg';
const IT_R129 = `${IT_AE}20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436`;
const IT_R103 = `${IT_AE}20143/6101204/Risposta+n.+103_2024.pdf/0ba65758-2c84-667e-f90e-c22b8508898d`;
const IT_BOLLO = `${IT_AE}d/guest/l-imposta_di_bollo_sulle_fatture_elettronichegiugno2026`;
const IT_C32 = `${IT_AE}20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f`;
const IT_EC = `${EC}467108890/eInvoicing+in+Italy`;
const cvit = (type, url, row) => recAt(type, url, `CV-IT row ${row}`, '2026-12-09');
const CV_IT = { IT: {
  'b2b.status': cvit('O', IT_GUIDA, 1), 'b2c.status': cvit('O', IT_GUIDA, 2),
  'timeline[2]': cvit('O', IT_GUIDA, 3), 'timeline[4]': cvit('O', IT_C32, 4), 'timeline[6]': cvit('O', IT_MOTIVI, 5),
  'timeline[5]': cvit('O', IT_ST110, 'focus 12 (timeline[5] as edited)'),
  simplified: cvit('O', IT_ST110, '8 (as edited)'),
  'b2b.details[0]': cvit('O', IT_GUIDA, 7), 'b2b.details[1]': cvit('O', IT_GUIDA, 11), 'b2b.details[2]': cvit('O', IT_R103, 12),
  'b2b.details[3]': cvit('O', IT_SCHEDA, 6), 'b2b.details[4]': cvit('O', IT_GUIDA, 13),
  'b2b.formats': cvit('O', IT_ST110, 14), 'b2b.channel': cvit('O', IT_GUIDA, 17),
  'b2c.details[0]': cvit('O', IT_TUIVA, 20), 'b2c.details[1]': cvit('O', IT_GUIDA, 21),
  'b2c.formats': cvit('O', IT_ST110, 15), 'b2c.channel': cvit('O', IT_TUIVA, 18),
  'b2g.details[0]': cvit('O', IT_TUIVA, 22), 'b2g.details[1]': cvit('O', IT_TUIVA, '23 (as edited)'), 'b2g.details[2]': cvit('O', IT_TUIVA, 24),
  'b2g.formats': cvit('O', IT_ST110, 16), 'b2g.channel': cvit('O', IT_TUIVA, 19),
  'national[0]': cvit('O', IT_ST110, '25 (as edited)'), 'national[1]': cvit('O', IT_GUIDA, 26),
  'national[2]': cvit('O', IT_ST110, '27 (as edited; "Codice Univoco Ufficio" is a label only)'),
  'national[3]': cvit('O', IT_TUIVA, '28 (as edited)'), 'national[4]': cvit('O', IT_ST110, 29), 'national[5]': cvit('O', IT_ST110, 30),
  'national[6]': cvit('O', IT_ST110, 31), 'national[7]': cvit('O', IT_BOLLO, 32),
  'rules[0]': cvit('O', IT_TUIVA, 33), 'rules[1]': cvit('O', IT_R129, '34 (as edited)'), 'rules[2]': cvit('O', IT_ST110, 35),
  'rules[3]': cvit('O', IT_TUIVA, '36 (as edited)'), 'rules[4]': cvit('O', IT_ST110, 37), 'rules[5]': cvit('O', IT_GUIDA, 38),
  'rules[6]': cvit('O', IT_GUIDA, '39 (as edited; retention period not stated)'),
  'sectorNotes.airlines.all[0]': cvit('O', IT_TUIVA, 40), 'sectorNotes.airlines.all[1]': cvit('O', IT_TUIVA, 41), airline: cvit('O', IT_TUIVA, 42),
  'sectorNotes.retail.b2c[0]': cvit('O', IT_TUIVA, 43), 'sectorNotes.retail.b2b[0]': cvit('O', IT_TUIVA, 44),
  'sectorNotes.wholesale.b2b[0]': cvit('O', IT_ST110, 45), 'sectorNotes.construction.b2b[0]': cvit('O', IT_ST110, 46),
  'sectorNotes.construction.b2c[0]': cvit('O', IT_TUIVA, 47), 'sectorNotes.hospitality.all[0]': cvit('O', IT_TUIVA, 48),
  'sectorNotes.ecommerce.b2c[0]': cvit('O', IT_TUIVA, 49), 'sectorNotes.services.b2b[0]': cvit('O', IT_ST110, 50),
  'reqNotes.issueDate': cvit('O', IT_R129, 51), 'reqNotes.buyerVat': cvit('O', IT_TUIVA, 52), 'reqNotes.rate': cvit('O', IT_ST110, '53 (as edited)'),
  'reqNotes.spec': cvit('O', IT_ST110, 54), 'reqNotes.payment': cvit('O', IT_ST110, 55),
  'sources[0]': cvit('O', IT_GUIDA, 68), 'sources[1]': cvit('O', IT_SCHEDA, 69), 'sources[2]': cvit('O', IT_ST110, '70 (as edited)'),
  'sources[3]': cvit('S', 'https://peppol.agid.gov.it/en/about-us/', '71 (as edited; type S)'), 'sources[4]': cvit('O', IT_EC, 72),
  'sources[5]': cvit('O', IT_TUIVA, '73 (as edited: Fisco7 replaced)'),
} };

// Country verification PT (docs/country-verify/pt-verified.md), checked 9 December 2026.
// O = opened (parlamento.pt and the Commission page); S = search extract (portaldasfinancas.gov.pt, espap.gov.pt,
// files.diariodarepublica.pt and app.parlamento.pt refuse the proxy; diariodarepublica.pt serves only a JavaScript shell).
const PT_EC = `${EC}467108897/eInvoicing+in+Portugal`;
const PT_AR_INI = 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352';
const PT_AR_ART = 'https://www.parlamento.pt/OrcamentoEstado/Paginas/PesquisaIniciativa110XVII.aspx';
const PT_AR_OCT = 'https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6';
const PT_FAQ = 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages';
const PT_L73A = 'https://diariodarepublica.pt/dr/analise-juridica/informacoes-gerais/lei/73-a-2025-993270096';
const PT_ITA = 'https://info.portaldasfinancas.gov.pt/pt/destaques/Paginas/Inspecao_Tributaria_Aduaneira.aspx';
const PT_P195 = 'https://diariodarepublica.pt/dr/detalhe/portaria/195-2020-140210523';
const cvpt = (type, url, row) => recAt(type, url, `CV-PT row ${row}`, '2026-12-09');
const CV_PT = { PT: {
  'b2g.status': cvpt('O', PT_EC, 3), simplified: cvpt('S', 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva40.aspx', 7),
  'timeline[1]': cvpt('S', PT_ITA, '5 (as edited)'), 'timeline[2]': cvpt('S', PT_L73A, '6 (as edited)'),
  'b2b.details[0]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '21 (as edited)'), 'b2b.details[1]': cvpt('S', `${PT_FAQ}/faqs-00978.aspx`, '22 (as edited)'),
  'b2b.details[2]': cvpt('S', PT_L73A, '23 (as edited; vote O on the initiative page)'), 'b2b.formats': cvpt('O', PT_EC, '24 (as edited)'),
  'b2c.details[0]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '25 (as edited)'),
  'b2g.details[0]': cvpt('O', PT_AR_ART, '26 (as edited; 2021 and 2027 dates S-p from eSPap)'),
  'b2g.formats': cvpt('O', PT_EC, 27), 'b2g.channel': cvpt('O', PT_EC, '28 (as edited)'),
  'national[0]': cvpt('S', PT_P195, '29 (as edited)'), 'national[1]': cvpt('S', 'https://diariodarepublica.pt/dr/detalhe/despacho/8632-2014-25703782', '30 (as edited)'),
  'changes[0]': cvpt('O', PT_AR_INI, 34), 'changes[1]': cvpt('O', PT_AR_OCT, '31 (as edited)'),
  'sources[0]': cvpt('S', 'https://www.espap.gov.pt/spfin/Paginas/spfin.aspx', '35 (as edited)'), 'sources[1]': cvpt('O', PT_EC, 32),
  'sources[2]': cvpt('O', PT_AR_INI, '36 (as edited)'), 'sources[3]': cvpt('S', `${PT_FAQ}/faqs-00978.aspx`, '37 (as edited)'),
  'sources[4]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '38 (as edited)'),
} };

// Country verification HU (docs/country-verify/hu-verified.md), checked 9 December 2026.
// O = opened (the Commission's country page and Required syntaxes page, TEDB); S = search extract (nav.gov.hu,
// onlineszamla.nav.gov.hu, oss.nav.gov.hu and the njt hosts refuse the proxy or give an empty reply).
const HU_EC = `${EC}467108888/eInvoicing+in+Hungary`;
const HU_SYN = `${EC}467108934/Required+syntaxes`;
const HU_VEVO = 'https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1';
const cvhu = (type, url, row) => recAt(type, url, `CV-HU row ${row}`, '2026-12-09');
const CV_HU = { HU: {
  'b2b.status': cvhu('O', HU_EC, '1 (as edited)'),
  'b2b.details[0]': cvhu('O', HU_EC, '2 (as edited)'), 'b2b.details[1]': cvhu('O', HU_EC, 3), 'b2b.details[2]': cvhu('O', HU_EC, 4),
  'b2b.formats': cvhu('O', HU_EC, 6), 'b2b.channel': cvhu('O', HU_EC, 7),
  'b2c.details[0]': cvhu('O', HU_EC, 5),
  'b2g.details[0]': cvhu('O', HU_EC, '8 (as edited)'), 'b2g.formats': cvhu('O', HU_SYN, '9 (as edited; no CIUS: Commission HU page)'),
  'b2g.channel': cvhu('O', HU_EC, '10 (as edited)'),
  'national[0]': cvhu('S', HU_VEVO, '11 (as edited)'),
  'sources[0]': cvhu('S', 'https://nav.gov.hu/ugyfeliranytu/nezzen-utana/tudjon_rola/Az_online_szamlaadat-szolgaltatas_gyakori_hibai', '12 (as edited)'),
  'sources[2]': cvhu('O', HU_EC, 14), 'sources[3]': cvhu('S', HU_VEVO, '15 (as edited)'),
} };

// Country verification GR (docs/country-verify/gr-verified.md), checked 9 December 2026.
// O = opened (the Commission page); S = search extract (aade.gr returns HTTP 403 "Access Denied"; api.et.gr,
// minfin.gov.gr and gsis.gr refuse the proxy). The Commission page is out of date for the second B2B phase.
const GR_EC = `${EC}467108887/eInvoicing+in+Greece`;
const GR_DT = 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf';
const GR_FAQ = 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers';
const GR_A1197 = 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026';
const GR_A1044 = 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026';
const GR_N4308 = 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf';
const cvgr = (type, url, row) => recAt(type, url, `CV-GR row ${row}`, '2026-12-09');
const CV_GR = { GR: {
  'b2b.status': cvgr('S', GR_A1197, '1 (2 March 2026 O on the Commission page)'), simplified: cvgr('S', GR_N4308, 8),
  'timeline[0]': cvgr('O', GR_EC, '2 (replaces the GV4-1 row 20 reading)'), 'timeline[1]': cvgr('O', GR_EC, 3),
  'timeline[2]': cvgr('S', GR_A1197, 4), 'timeline[3]': cvgr('S', GR_DT, 5), 'changes[0]': cvgr('S', GR_A1197, '6 (as edited)'),
  'b2b.details[0]': cvgr('S', GR_DT, 12), 'b2b.details[1]': cvgr('O', GR_EC, '13 (myDATAapp S)'), 'b2b.details[2]': cvgr('O', GR_EC, 14),
  'b2b.formats': cvgr('O', GR_EC, '15 (as edited)'), 'b2b.channel': cvgr('S', GR_FAQ, 16),
  'b2c.details[0]': cvgr('S', 'https://www.aade.gr/deltia-typoy-anakoinoseis/deltio-typoy-20122024-0', 17),
  'b2g.formats': cvgr('O', GR_EC, '18 (as edited)'), 'b2g.channel': cvgr('O', GR_EC, '19 (as edited)'),
  'national[0]': cvgr('O', GR_EC, '20 (QR code S, A.1112/2025)'),
  'sources[0]': cvgr('S', GR_DT, '42 (as edited)'), 'sources[1]': cvgr('S', GR_FAQ, '43 (as edited)'), 'sources[2]': cvgr('O', GR_EC, 44),
  'sources[3]': cvgr('S', 'https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf', '45 (as edited)'),
  'sources[4]': cvgr('S', GR_A1044, '46 (as edited)'), 'sources[5]': cvgr('S', GR_A1197, '47 (as edited)'),
} };

// Country verification SK (docs/country-verify/sk-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB, Slov-Lex titles); S = search extract (financnasprava.sk, podpora.financnasprava.sk,
// static.slov-lex.sk, nrsr.sk, mfsr.sk and slovensko.sk refuse the proxy; www.slov-lex.sk serves only a JavaScript shell).
const SK_EC = `${EC}467108899/eInvoicing+in+Slovakia`;
const SK_EF = 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura';
const SK_FAQ = 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf';
const SK_LIST = 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf';
const cvsk = (type, url, row) => recAt(type, url, `CV-SK row ${row}`, '2026-12-09');
const CV_SK = { SK: {
  'b2b.status': cvsk('O', SK_EC, 1), 'b2g.status': cvsk('O', SK_EC, '2 (as edited)'),
  'timeline[0]': cvsk('O', SK_EC, 3), 'timeline[1]': cvsk('O', SK_EC, '4 (as edited)'),
  'b2b.details[0]': cvsk('O', SK_EC, '7 (as edited)'), 'b2b.details[1]': cvsk('O', SK_EC, '8 (as edited; "certified" S-q on the FS provider list)'),
  'b2b.formats': cvsk('O', SK_EC, 10), 'b2b.channel': cvsk('O', SK_EC, '11 ("certified" S-q on the FS provider list)'),
  'b2c.details[0]': cvsk('S', 'https://www.financnasprava.sk/sk/podnikatelia/dane/ekasa/erp', '12 (as edited; Act 384/2025 title O on Slov-Lex)'),
  'b2g.formats': cvsk('O', SK_EC, 13), 'b2g.channel': cvsk('O', SK_EC, '14 ("certified" S-q on the FS provider list)'),
  'sources[0]': cvsk('S', SK_EF, '37 (as edited)'), 'sources[1]': cvsk('S', SK_FAQ, '38 (as edited)'),
  'sources[2]': cvsk('O', SK_EC, 39), 'sources[3]': cvsk('O', 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', '40 (as edited)'),
  'sources[4]': cvsk('S', SK_LIST, '41 (as edited)'),
} };

// Country verification CZ (docs/country-verify/cz-verified.md), checked 9 December 2026.
// O = opened (the Commission pages, TEDB); S = search extract (financnisprava.gov.cz, mfcr.cz, mf.gov.cz, eet.gov.cz and
// e-sbirka.gov.cz refuse the proxy; e-Sbírka is a lead only under the house rules).
const CZ_EC = `${EC}467108881/eInvoicing+in+Czech+Republic`;
const CZ_EC25 = 'https://ec.europa.eu/digital-building-blocks/sites/pages/viewpage.action?pageId=905219569';
const CZ_CFS = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet';
const CZ_GFR13 = 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF';
const cvcz = (type, url, row) => recAt(type, url, `CV-CZ row ${row}`, '2026-12-09');
const CV_CZ = { CZ: {
  'b2b.status': cvcz('O', CZ_EC, 1), 'b2c.status': cvcz('O', CZ_EC, 2),
  simplified: cvcz('S', 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/predbezne-informace-k-vyplneni-kontrolniho-hlaseni.pdf', 3),
  'b2b.details[0]': cvcz('S', 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Fakturace-dotazy_na_web.PDF', '8 (as edited; ISDOC O on the 2025 Commission page)'),
  'b2b.details[1]': cvcz('O', CZ_EC25, '9 (as edited)'), 'b2b.formats': cvcz('O', CZ_EC25, 10),
  'b2g.details[0]': cvcz('O', CZ_EC, '11 (as edited; § 221 O on the 2025 Commission page)'),
  'b2g.formats': cvcz('O', CZ_EC25, '12 (as edited)'), 'b2g.channel': cvcz('O', CZ_EC, '13 (as edited)'),
  'sources[0]': cvcz('O', CZ_CFS, 31), 'sources[1]': cvcz('O', CZ_EC, '32 (as edited)'),
  'sources[2]': cvcz('S', 'https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace', '33 (as edited)'),
  'sources[3]': cvcz('S', CZ_GFR13, '34 (as edited)'),
  'sources[4]': cvcz('S', 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/Informace_GFR_ke_zmenam_sazeb_DPH_od_1_1_2024.pdf', '35 (as edited)'),
} };

// Country verification IE (docs/country-verify/ie-verified.md), checked 9 December 2026.
// O = opened (the Commission page, the revised VAT Consolidation Act, irishstatutebook.ie); S = search extract
// (revenue.ie, gov.ie, enterprise.gov.ie, ogp.gov.ie and oireachtas.ie refuse the proxy).
const IE_EC = `${EC}467108889/eInvoicing+in+Ireland`;
const IE_IMPL = 'https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf';
const IE_PEPPOL = 'https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/peppol/index.aspx';
const cvie = (type, url, row) => recAt(type, url, `CV-IE row ${row}`, '2026-12-09');
const CV_IE = { IE: {
  'b2b.status': cvie('O', IE_EC, 1),
  'b2b.details[0]': cvie('S', IE_IMPL, '2 (1 Nov 2028, receive duty and 1 Nov 2029 O on the Commission page; 2,400, Peppol default and Peppol Authority S-q; 1 Jan 2027 test and 1 July 2030 S-p)'),
  'timeline[0]': cvie('O', IE_EC, 3), 'timeline[1]': cvie('O', IE_EC, 4),
  'b2b.formats': cvie('S', 'https://www.revenue.ie/en/vat/vida-vat-modernisation/large-corporates-vat-modernisation.aspx', 6),
  'b2b.channel': cvie('S', IE_PEPPOL, 7),
  'b2g.details[0]': cvie('O', IE_EC, '8 (as edited; S.I. 258/2019 O on irishstatutebook.ie)'),
  'b2g.formats': cvie('O', IE_EC, '9 (as edited)'), 'b2g.channel': cvie('O', IE_EC, '10 (as edited)'),
  'sources[0]': cvie('S', IE_IMPL, '11 (as edited)'), 'sources[1]': cvie('S', IE_PEPPOL, '12 (as edited)'),
  'sources[2]': cvie('S', 'https://ogp.gov.ie/einvoicing/einvoicing-and-public-bodies/', '13 (as edited)'),
  'sources[3]': cvie('O', IE_EC, 14),
  'sources[4]': cvie('S', 'https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx', '15 (as edited)'),
} };

// Country verification RO (docs/country-verify/ro-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (static.anaf.ro, anaf.ro, mfinante.gov.ro and monitoruloficial.ro
// refuse the proxy; legislatie.just.ro fails with an HTTP/2 protocol error). The Commission page is out of date on the upload
// deadline (calendar days) and on CNP-identified suppliers, so those items cite national sources.
const RO_EC = `${EC}467108898/eInvoicing+in+Romania`;
const RO_L88 = 'https://legislatie.just.ro/Public/DetaliiDocument/311108';
const RO_OUG89 = 'https://legislatie.just.ro/Public/DetaliiDocument/305817';
const RO_GL26 = 'https://static.anaf.ro/static/3/Galati/20260202132103_termen%20transmitere%20factura%20electronica.pdf';
const RO_IS24 = 'https://static.anaf.ro/static/10/Iasi/material_informativ_13-08-2024.pdf';
const cvro = (type, url, row) => recAt(type, url, `CV-RO row ${row}`, '2026-12-09');
const CV_RO = { RO: {
  'b2b.status': cvro('O', RO_EC, 1), 'b2c.status': cvro('O', RO_EC, 2), 'b2g.status': cvro('O', RO_EC, 3),
  'b2b.details[0]': cvro('S', RO_IS24, '4 (1 January 2024 O on the Commission page; 1 July 2024 S-p)'),
  'b2b.details[1]': cvro('S', RO_GL26, '5 (S-q)'),
  'b2b.formats': cvro('O', RO_EC, 27),
  'b2b.channel': cvro('S', 'https://mfinante.gov.ro/documents/4398723/5002737/E-facturaFAQ.pdf/62a8d46b-82f5-9954-22aa-29b7ad32fe14?t=1637238487343', '28 (as edited; ANAF platform and service providers O on the Commission page)'),
  'b2c.details[0]': cvro('S', RO_L88, '7 (as edited; S-q)'),
  'b2c.details[1]': cvro('S', 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_138_2024.pdf', '8 (as edited)'),
  'b2c.formats': cvro('O', RO_EC, 29), 'b2c.channel': cvro('O', RO_EC, 30),
  'b2g.formats': cvro('O', RO_EC, 31), 'b2g.channel': cvro('O', RO_EC, 32),
  'timeline[0]': cvro('O', RO_EC, 9), 'timeline[1]': cvro('O', RO_EC, 10), 'timeline[2]': cvro('S', RO_IS24, '11 (S-p)'),
  'timeline[3]': cvro('O', RO_EC, 12), 'timeline[4]': cvro('S', RO_GL26, '13 (S-q)'),
  'sources[0]': cvro('O', RO_EC, 33), 'sources[1]': cvro('S', 'https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf', '34 (as edited)'),
  'sources[2]': cvro('S', 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_120_2021.pdf', '35 (as edited)'),
  'sources[3]': cvro('S', 'https://legislatie.just.ro/Public/DetaliiDocument/171282', '36 (as edited)'),
  'sources[4]': cvro('S', RO_L88, '37 (as edited)'), 'sources[5]': cvro('S', RO_OUG89, '38 (as edited)'), 'sources[6]': cvro('S', RO_GL26, '39 (as edited)'),
} };

// Country verification LU (docs/country-verify/lu-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (efacturation.public.lu, pfi.public.lu, guichet.public.lu,
// chd.lu, wdocs-pub.chd.lu and gouvernement.lu refuse the proxy; legilux.public.lu serves only a JavaScript shell).
const LU_EC = `${EC}467108893/eInvoicing+in+Luxembourg`;
const LU_EF = 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html';
const LU_CHD = 'https://www.chd.lu/fr/dossier/8815';
const LU_FACT = 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html';
const cvlu = (type, url, row) => recAt(type, url, `CV-LU row ${row}`, '2026-12-09');
const CV_LU = { LU: {
  'b2b.status': cvlu('O', LU_EC, 1),
  'b2b.details[0]': cvlu('S', LU_EF, '2 (dates O on the Commission page; bill 8815 and filing S-p)'),
  'b2b.channel': cvlu('S', LU_EF, '10 (as edited; S-p)'),
  'simplified': cvlu('S', LU_FACT, '11 (as edited; S-q)'),
  'b2g.details[0]': cvlu('O', LU_EC, 6), 'b2g.formats': cvlu('O', LU_EC, 7), 'b2g.channel': cvlu('O', LU_EC, '8 (as edited)'),
  'timeline[1]': cvlu('S', LU_CHD, '3 (S-p)'),
  'changes[0]': cvlu('S', LU_EF, '4 (as edited; S-p)'),
  'sources[0]': cvlu('S', LU_EF, '13 (as edited)'), 'sources[1]': cvlu('S', LU_CHD, '14 (as edited)'), 'sources[2]': cvlu('O', LU_EC, 15),
  'sources[3]': cvlu('S', 'https://www.chd.lu/en/node/3878', '16 (as edited)'),
  'sources[4]': cvlu('S', 'https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf', '17 (as edited)'),
} };

// Country verification LV (docs/country-verify/lv-verified.md), checked 9 December 2026.
// O = opened (likumi.lv: Accounting Law, its 2024 and 2025 amending laws, Cabinet Regulations 749 and 154, VAT Act; the
// Commission page). S = search extract (vid.gov.lv refuses the proxy). B2G started on 1 January 2025; 1 January 2026 is the
// VID data date for budget-institution invoices.
const LV_EC = `${EC}467108891/eInvoicing+in+Latvia`;
const LV_GL = 'https://likumi.lv/ta/id/324249-gramatvedibas-likums';
const LV_GL25 = 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma';
const LV_MK749 = 'https://likumi.lv/ta/id/365040';
const LV_MK154 = 'https://likumi.lv/ta/id/306273';
const cvlv = (type, url, row) => recAt(type, url, `CV-LV row ${row}`, '2026-12-09');
const CV_LV = { LV: {
  'b2b.status': cvlv('O', LV_GL, 1), 'b2g.status': cvlv('O', LV_GL, '2 (as edited)'),
  'timeline[0]': cvlv('O', LV_GL, '3 (as edited)'), 'timeline[1]': cvlv('O', LV_GL25, 4),
  'b2b.details[0]': cvlv('O', LV_GL25, 6), 'b2b.details[1]': cvlv('O', LV_MK749, 7),
  'b2b.formats': cvlv('O', LV_MK749, 8), 'b2b.channel': cvlv('O', LV_MK749, '9 (as edited)'),
  'b2g.formats': cvlv('O', LV_MK154, 10), 'b2g.channel': cvlv('O', LV_MK154, '11 (as edited)'),
  'sources[0]': cvlv('S', 'https://www.vid.gov.lv/lv/e-rekini', '21 (as edited: no type)'),
  'sources[1]': cvlv('S', 'https://www.vid.gov.lv/lv/media/35808/download', '22 (as edited: no type)'),
  'sources[2]': cvlv('O', LV_EC, 23),
  'sources[3]': cvlv('O', LV_GL25, '24 (as edited)'), 'sources[4]': cvlv('O', LV_MK749, '25 (as edited)'),
} };

// Country verification SI (docs/country-verify/si-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (pisrs.si answers 407; uradni-list.si, fu.gov.si, gov.si,
// ujp.gov.si and dz-rs.si refuse the proxy). The Commission page says ZIERDED was published in December 2025; the
// Gazette issue is dated 6 November 2025, so the publication date cites Uradni list.
const SI_EC = `${EC}467108900/eInvoicing+in+Slovenia`;
const SI_UL = 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032';
const SI_RACUNI = 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc';
const cvsi = (type, url, row) => recAt(type, url, `CV-SI row ${row}`, '2026-12-09');
const CV_SI = { SI: {
  'b2b.status': cvsi('O', SI_EC, 1), 'b2g.status': cvsi('O', SI_EC, 2),
  'b2b.details[0]': cvsi('S', SI_UL, '3 (as edited; S-q)'),
  'timeline[1]': cvsi('O', SI_EC, 4),
  simplified: cvsi('S', SI_RACUNI, '5 (S-q)'),
  'b2b.formats': cvsi('O', SI_EC, '6 (as edited)'),
  'b2b.channel': cvsi('O', SI_EC, '7 (as edited; no e-mail, UJP list and miniBLAGAJNA S-q)'),
  'b2g.formats': cvsi('O', SI_EC, '8 (as edited)'), 'b2g.channel': cvsi('O', SI_EC, 9),
  'sources[0]': cvsi('O', SI_EC, 30),
  'sources[1]': cvsi('S', 'https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/', '31 (as edited)'),
  'sources[2]': cvsi('S', 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf', '32 (as edited)'),
  'sources[3]': cvsi('S', SI_UL, '33 (as edited)'),
  'sources[4]': cvsi('S', 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf', '34 (as edited)'),
} };

// Country verification EE (docs/country-verify/ee-verified.md), checked 9 December 2026 (read 10 December).
// O = opened (the Commission page; the acts KMS, RPS and MKS, read through the Riigi Teataja public XML API because the HTML pages are
// a JavaScript shell); S = search extract (emta.ee refuses the proxy). TEDB was not reproduced by the verifier.
const EE_EC = `${EC}467108883/eInvoicing+in+Estonia`;
const EE_KMS_URL = 'https://www.riigiteataja.ee/akt/130062026129';
const EE_RPS = 'https://www.riigiteataja.ee/akt/110072025003';
const EE_INV = 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices';
const cvee = (type, url, row) => recAt(type, url, `CV-EE row ${row}`, '2026-12-09');
const CV_EE = { EE: {
  'b2b.status': cvee('O', EE_RPS, 1), 'timeline[1]': cvee('O', EE_RPS, 3), 'timeline[2]': cvee('O', EE_EC, 4),
  'b2b.details[0]': cvee('O', EE_RPS, '5 (as edited)'), 'b2b.details[1]': cvee('O', EE_EC, '2 (as edited)'),
  'b2b.formats': cvee('O', EE_RPS, '6 (as edited; "UBL or CII" rejected)'), 'b2b.channel': cvee('O', EE_EC, 7),
  'b2g.formats': cvee('O', EE_EC, '8 (as edited)'), 'b2g.channel': cvee('O', EE_EC, 9),
  simplified: cvee('O', EE_KMS_URL, 10),
  'sources[0]': cvee('S', EE_INV, '12 (as edited; S-q)'), 'sources[1]': cvee('O', EE_EC, 13), 'sources[2]': cvee('O', EE_RPS, '14 (as edited)'),
} };

// Country verification FI (docs/country-verify/fi-verified.md), checked 9 December 2026.
// O = opened (the Commission page and Finlex); S = search extract (valtiokonttori.fi and vero.fi refuse the proxy).
// The Commission page is flagged UNVERIFIED in its footer: cited only where Finlex gives no text.
const FI_EC = `${EC}467108884/eInvoicing+in+Finland`;
const FI_A241 = 'https://www.finlex.fi/fi/lainsaadanto/2019/241';
const cvfi = (type, url, row) => recAt(type, url, `CV-FI row ${row}`, '2026-12-09');
const CV_FI = { FI: {
  'b2c.status': cvfi('O', FI_EC, 1), 'b2g.status': cvfi('O', FI_A241, 2), 'timeline[0]': cvfi('O', FI_A241, 3),
  'b2b.details[0]': cvfi('O', FI_A241, 5),
  'b2b.details[1]': cvfi('S', 'https://www.valtiokonttori.fi/en/uutinen/unlocking-global-trade-efficiency-with-peppol/', '6 (S-p, as edited)'),
  'b2b.details[2]': cvfi('S', 'https://www.valtiokonttori.fi/en/uutinen/the-state-treasury-gathers-stakeholder-views-on-the-legislative-impacts-of-electronic-business-documents/', '7 (S-p, as edited)'),
  'b2b.formats': cvfi('O', FI_EC, 8), 'b2b.channel': cvfi('O', FI_EC, '9 (as edited)'),
  'b2g.formats': cvfi('O', FI_EC, 10), 'b2g.channel': cvfi('O', FI_EC, '11 (as edited)'),
  'sources[0]': cvfi('O', FI_EC, 13),
  'sources[1]': cvfi('S', 'https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/', '14 (title at exact URL)'),
  'sources[2]': cvfi('S', 'https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/', '15 (title at exact URL)'),
  'sources[3]': cvfi('O', FI_A241, '16 (as edited)'),
} };

// Country verification DK (docs/country-verify/dk-verified.md), checked 9 December 2026.
// O = opened (retsinformation.dk, the Commission page, TEDB); S = search extract (nemhandel.dk and skat.dk refuse the proxy).
const DK_EC = `${EC}467108882/eInvoicing+in+Denmark`;
const DK_RI = 'https://www.retsinformation.dk/eli/lta/';
const DK_NH_3 = 'https://nemhandel.dk/oioubl-30-aflyses-tillmeld-dig-til-naeste-nemhandelsforum-24-februar-i-koebenhavn-0';
const DK_NH_EF = 'https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere';
const DK_ERST = 'https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf';
const cvdk = (type, url, row) => recAt(type, url, `CV-DK row ${row}`, '2026-12-09');
const CV_DK = { DK: {
  'b2b.status': cvdk('O', DK_EC, 1),
  'b2b.details[0]': cvdk('O', `${DK_RI}2026/811`, '2 (as edited)'),
  'b2b.details[1]': cvdk('O', `${DK_RI}2026/811`, '3 (as edited; the 1 March 2027 date is the MitID check, § 2(2))'),
  'b2b.details[2]': cvdk('S', DK_NH_3, '4 (as edited; "cancelled" S-q on the title; "by 2029" O on the Commission page)'),
  'b2b.formats': cvdk('O', DK_EC, '8 (as edited)'),
  'b2b.channel': cvdk('O', `${DK_RI}2023/1811`, 9),
  'b2g.status': cvdk('O', `${DK_RI}2011/206`, '5 (as edited)'),
  'b2g.details[0]': cvdk('O', `${DK_RI}2011/206`, 10),
  'b2g.formats': cvdk('O', DK_EC, '11 (as edited)'),
  'b2g.channel': cvdk('O', `${DK_RI}2023/1811`, 12),
  'national[0]': cvdk('O', `${DK_RI}2011/206`, '13 (as edited; BT-49 label dropped)'),
  'simplified': cvdk('O', `${DK_RI}2023/1435`, '14 (as edited)'),
  'timeline[0]': cvdk('O', `${DK_RI}2011/206`, '6 (replacement text; the 2005 text is rejected)'),
  'timeline[2]': cvdk('O', DK_EC, '7 (as edited)'),
  'sources[0]': cvdk('O', DK_EC, 33),
  'sources[1]': cvdk('S', DK_NH_EF, '34 (as edited)'),
  'sources[2]': cvdk('S', DK_ERST, '35 (as edited)'),
} };

// Country verification BG (docs/country-verify/bg-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (nra.bg, minfin.bg and parliament.bg refuse the proxy).
// No start date for the e-invoicing bill is stated: the bill has passed first reading and a committee report for the second vote exists, but no final text was seen.
const BG_EC = `${EC}467108878/eInvoicing+in+Bulgaria`;
const BG_REPORT = 'https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711';
const cvbg = (type, url, row) => recAt(type, url, `CV-BG row ${row}`, '2026-12-09');
const CV_BG = { BG: {
  'b2b.status': cvbg('O', BG_EC, '1 (as edited; bill sentence S)'),
  'b2b.details[0]': cvbg('S', BG_REPORT, '2 (as edited)'),
  'b2b.details[1]': cvbg('O', BG_EC, '3 (as edited)'),
  'b2b.details[3]': cvbg('S', 'https://www.minfin.bg/bg/news/13214', '4 (S-p)'),
  'b2b.details[4]': cvbg('O', BG_EC, '5 (as edited)'),
  'b2c.details[0]': cvbg('S', 'https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=52955', '28 (as edited)'),
  'b2g.details[0]': cvbg('O', BG_EC, '8 (as edited)'),
  'b2g.formats': cvbg('O', BG_EC, 29), 'b2g.channel': cvbg('O', BG_EC, 30),
  'timeline[1]': cvbg('S', BG_REPORT, '6 (as edited)'),
  'sources[0]': cvbg('S', 'https://new.nra.bg/wps/portal/nra/taxes/dds-v-balgariya/fakturirane/!ut/p/z0/nZNdU6MwFIZ_ixe9jElbrHDZcbe4a6voXmzlhjmQFCIxgSQw0l-_AXXHcYbK7t0BDu_7nC8c4z2OJbQ8B8uVBOGeH-NVEkXh-jr0Cbm--OaR-2hOboNft0s_nOOfOB5PCINFr7DQu6tdjuMKbIG4PCi8p7zllEnL--_8qa7jNY4zJS17sXgPOZNZNyOGWzYjFl6YmRFVKpkVYJlgElGQUKIWdNEgqgpF-Yz81fwQnua72ZAJ_o0RTe5E2-ZoLEjVcmhBskRC4jCaMmkbh5G8Ylg2UvHUvz8DLx8c8HYVeg93l4EXrSYAV9A9u-JdIMAUzpSdbsPV3WKCKmUCOkbP39TdRCqtjFZZwSQ_PwIF8eSieqT-keRPYEEUfndgge_92GzmxCP_B_ZeNzKCUeR8S5f8zGzJUaW5bPpOC6mQgZTrPk8CqppU8KyQHA14x560gy865y7gX-ah3W0JGNxUDqYbVuG0he-vvtqoelCZfEiUGtSiFEQO2lXoFhvehF55Pmx6PYFvUgvGrA9Q2kYPM8BVGafd8rhlv1GcXoh2e9hZ__3F4_rsD0UjJww!/', '24 (as edited; type S; use the full URL in others.js)'),
  'sources[1]': cvbg('O', BG_EC, 23), 'sources[2]': cvbg('S', BG_REPORT, '25 (as edited)'),
} };

// Country verification CY (docs/country-verify/cy-verified.md), checked 9 December 2026.
// O = opened (the Commission pages, TEDB); S = search extract (mof.gov.cy, gov.cy, cylaw.org refuse the proxy).
const CY_EC = `${EC}467108880/eInvoicing+in+Cyprus`;
const CY_INV = 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en';
const CY_GUIDE = 'https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE922E632FCBE26EC2258B71002576D0/$file/ENG-%20%CE%9F%CE%B4%CE%B7%CE%B3%CF%8C%CF%82%20%CE%A6%CE%A0%CE%91.pdf?OpenElement=';
const cvcy = (type, url, row) => recAt(type, url, `CV-CY row ${row}`, '2026-12-09');
const CV_CY = { CY: {
  'b2g.status': cvcy('O', CY_EC, 1),
  'b2b.details[0]': cvcy('O', CY_EC, '2 (as edited)'),
  'b2b.details[1]': cvcy('O', CY_INV, '12 (as edited)'),
  'b2g.details[0]': cvcy('O', CY_EC, '9 (as edited)'),
  'b2g.formats': cvcy('O', CY_EC, '10 (as edited)'),
  'b2g.channel': cvcy('O', CY_EC, '11 (as edited)'),
  'sources[0]': cvcy('O', CY_EC, '19 (as edited)'),
  'sources[1]': cvcy('S', CY_GUIDE, '20 (as edited)'),
  'sources[2]': cvcy('O', CY_INV, '21 (as edited)'),
} };

// Country verification LT (docs/country-verify/lt-verified.md), checked 10 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (e-seimas.lrs.lt answers 403; vmi.lt, nbfc.lrv.lt, finmin.lrv.lt and eimin.lrv.lt refuse the proxy).
const LT_EC = `${EC}467108892/eInvoicing+in+Lithuania`;
const LT_ISAF = 'https://www.vmi.lt/evmi/i.saf-registru-teikimo-terminai';
const LT_EINV = 'https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga';
const LT_SABIS = 'https://nbfc.lrv.lt/lt/sabis/';
const cvlt = (type, url, row) => recAt(type, url, `CV-LT row ${row}`, '2026-12-09');
const CV_LT = { LT: {
  'b2b.details[0]': cvlt('S', LT_EINV, '14 (as edited; consent S-p)'),
  'b2b.details[1]': cvlt('S', LT_ISAF, '15 (as edited; S-p)'),
  'b2g.formats': cvlt('O', LT_EC, 16), 'b2g.channel': cvlt('O', LT_EC, 17),
  'sources[0]': cvlt('O', LT_EC, 18), 'sources[1]': cvlt('S', LT_EINV, '19 (as edited)'),
  'sources[2]': cvlt('S', LT_SABIS, '20 (as edited; replaces the Banqup blog)'),
  'b2g.status': cvlt('S', LT_SABIS, 'LT-431 (as edited; three official sources, S-p; Commission page O)'),
  'timeline[1]': cvlt('S', LT_SABIS, 'LT-435 (as edited; S-p)'),
} };

// Country verification SE (docs/country-verify/se-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB, the Acts on riksdagen.se); S = search extract (regeringen.se and skatteverket.se refuse the proxy).
const SE_EC = `${EC}467108902/eInvoicing+in+Sweden`;
const SE_ELAG = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/';
const SE_ML_URL = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/';
const SE_DIR = 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269';
const SE_PROV = 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html';
const cvse = (type, url, row) => recAt(type, url, `CV-SE row ${row}`, '2026-12-09');
const CV_SE = { SE: {
  'b2b.status': cvse('O', SE_EC, 1), 'timeline[1]': cvse('O', SE_EC, 2),
  'b2b.details[0]': cvse('O', SE_EC, 3), 'b2g.details[0]': cvse('O', SE_ELAG, '4 (as edited)'),
  'sources[0]': cvse('O', SE_EC, 5), 'sources[1]': cvse('S', SE_PROV, '6 (as edited)'),
  'sources[2]': cvse('S', SE_DIR, '7 (as edited)'), 'sources[3]': cvse('O', SE_ELAG, '8 (replaces vatcalc)'),
  'b2b.details[1]': cvse('O', SE_ML_URL, '9 (as edited)'), 'b2b.formats': cvse('O', SE_EC, '10 (as edited)'),
  'b2b.channel': cvse('O', SE_EC, '11 (as edited)'), 'b2g.formats': cvse('O', SE_ELAG, '12 (as edited)'),
  'b2g.channel': cvse('O', SE_EC, 13),
} };

[GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_CZ, CV_IE, CV_RO, CV_LU, CV_LV, CV_SI, CV_EE, CV_FI, CV_DK, CV_BG, CV_CY, CV_LT, CV_SE].forEach((batch) => Object.keys(batch).forEach((cc) => { RECORDS[cc] = { ...(RECORDS[cc] || {}), ...batch[cc] }; }));

// Standard VAT rates: all 27 cleared against the Commission's Taxes in Europe Database (GV4-1 section 1.6).
const RATE_RECORD = { type: 'O', source: 'TEDB', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: GV4_DATE, ref: 'GV4-1 section 1.6' };

// The date of the Growth note that checked the B2B status shown in the profile headline, and its type: 'S' search
// extract (GV1 to GV3), 'O' a page Growth opened (GV4). null: the B2B status has no saved check.
const STATUS_TYPE = { BE: 'O', HR: 'O', PL: 'O', MT: 'O', NL: 'O', FR: 'O', DE: 'O', CY: 'O', FI: 'O', DK: 'O', BG: 'O', SE: 'O', LT: 'O', PT: 'O', ES: 'O', AT: 'O', IT: 'O', HU: 'O', SK: 'O', CZ: 'O', IE: 'O', RO: 'O', LU: 'O', LV: 'O', SI: 'O', EE: 'O' };
const STATUS_CHECKED = {
  AT: '2026-12-09',
  BE: '2026-11-30',
  BG: '2026-12-09',
  CY: '2026-12-09',
  CZ: '2026-12-09',
  DE: '2026-12-08',
  DK: '2026-12-09',
  EE: '2026-12-09',
  ES: '2026-12-08',
  FI: '2026-12-09',
  FR: '2026-12-08',
  GR: '2026-12-09',
  HR: '2026-11-30',
  HU: '2026-12-09',
  IE: '2026-12-09',
  IT: '2026-12-09',
  LT: '2026-12-09',
  LU: '2026-12-09',
  LV: '2026-12-09',
  MT: '2026-12-08',
  NL: '2026-12-08',
  PL: '2026-11-30',
  PT: '2026-12-09',
  RO: '2026-12-09',
  SE: '2026-12-09',
  SI: '2026-12-09',
  SK: '2026-12-09',
};

const has = (list, key) => Array.isArray(list) && list.includes(key);
// The GV4 record for a profile item, or null.
const record = (code, key) => (Object.hasOwn(RECORDS, code) && Object.hasOwn(RECORDS[code], key) ? RECORDS[code][key] : null);
// True when the profile item has a saved check.
function isChecked(code, key) { return (Object.hasOwn(ITEMS, code) && has(ITEMS[code], key)) || !!record(code, key); }
const statusChecked = (code) => (Object.hasOwn(STATUS_CHECKED, code) ? STATUS_CHECKED[code] : null);
const statusType = (code) => (statusChecked(code) ? (Object.hasOwn(STATUS_TYPE, code) ? STATUS_TYPE[code] : 'S') : null);
const rateRecord = () => ({ ...RATE_RECORD });
// The type and date of the check behind one profile item: a GV4 record, or a GV1 to GV3 search extract (date not kept).
function checkOf(code, key) {
  const r = record(code, key);
  if (r) return { type: r.type, checked: r.checked };
  return Object.hasOwn(ITEMS, code) && has(ITEMS[code], key) ? { type: 'S', checked: null } : null;
}
// What the profile stamp may say: whether the B2B status and every key date are checked, the evidence type of all of them
// together ('O' all opened, 'S' all search extracts, 'mixed') and the latest check date.
function profileCheck(code, timelineLength) {
  const status = checkOf(code, 'b2b.status');
  const dates = Array.from({ length: Math.max(0, timelineLength || 0) }, (x, i) => checkOf(code, `timeline[${i}]`));
  const datesChecked = !!status && dates.length > 0 && dates.every(Boolean);
  const all = [status, ...dates].filter(Boolean);
  const types = new Set(all.map((x) => x.type));
  const latest = [statusChecked(code), ...all.map((x) => x.checked)].filter(Boolean).sort().pop() || null;
  return { datesChecked, checkType: types.size === 1 ? [...types][0] : 'mixed', checkDate: latest };
}

module.exports = { ITEMS, RECORDS, RATE_RECORD, STATUS_CHECKED, STATUS_TYPE, isChecked, record, checkOf, profileCheck, statusChecked, statusType, rateRecord };
