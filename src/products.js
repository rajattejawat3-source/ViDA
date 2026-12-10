// Product description lookup. Plain data plus one function: edit the tables, no code changes needed.
// CELLS holds the rates for NL, DE, ES and IT. All 29 were cleared in growth-verification-4 batch 6 (30 November 2026, type O:
// TEDB and national law, which prevails). noteChecked: false marks a note that was not confirmed; it shows "not yet
// checked". Every other state shows "not yet source-checked".
// PL: 8 cells cleared in CV-PL rows 46–53 (30 November 2026, type O: VAT Act Annexes 3 and 10, art. 41 ust. 12f, art. 83).
// HR: 8 cells cleared in CV-HR rows 37–44 (30 November 2026, type O: VAT Act art. 38 as in NN 39/2022 and TEDB; air and
// transport are fact-only cells with rate null, the 25% rate was rejected).
// BE: 8 cells cleared in CV-BE rows 42–49 (30 November 2026, type O: TEDB vatSearch, situationOn 2026/07/01; RD No. 20 not opened).
// PR-A: 56 cells for AT, BG, CZ, DK, EE, FI, FR and HU cleared in docs/product-rates-batchA-verified.md (8 December 2026, type O).
// PR-B: 63 cells for IE, LT, LU, LV, MT, RO, SE, SI and SK cleared in docs/product-rates-batchB-verified.md (8 December 2026, type O).
// Rejected cells have no entry, so the app says the reduced rate is not yet checked (GR has none at all, CY only air; PT has six, food and air not yet checked).
// A cell can be a list of dated versions with `until` and/or `from` (ISO dates, inclusive): classify() picks the one in
// force on the given day (SE food 6% until 31 December 2027, 12% from 1 January 2028; DK books zero-rated from 1 July 2027).
// IMPORTANT: content is a working draft for professional review, not legal advice.

const MAX_INPUT = 200;
const REDUCED = 'Reduced rate category (Annex III, Art. 98 VAT Directive)';
const SUPER_REDUCED = 'National super-reduced rate';
const STANDARD = 'No reduced rate applies; standard rate';
const ZERO = 'Zero rate (0% with the right to deduct)';
const EXEMPT = 'Exempt (no VAT, no right to deduct)';

// Official sources opened by the PR-A and PR-B verifiers (8 December 2026).
const TEDB = 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search';
const IT_TUIVA = 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg';
const AT_USTG = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873';
const DK_MOMSL = 'https://www.retsinformation.dk/eli/lta/2024/209';
const DK_LOV_1001 = 'https://www.retsinformation.dk/eli/lta/2026/1001';
const DK_LOV_1693 = 'https://www.retsinformation.dk/eli/lta/2024/1693';
const EE_KMS = 'https://www.riigiteataja.ee/akt/130062026129';
const FI_AVL = 'https://www.finlex.fi/fi/lainsaadanto/1993/1501';
const IE_VCA = 'https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html';
const LV_PVN = 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums';
const DE_USTG = 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html';
const MT_VAT = 'https://legislation.mt/eli/cap/406/eng/pdf';
const SE_ML = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/';
const SOURCE_TITLES = {
  [TEDB]: 'European Commission, Taxes in Europe Database (TEDB): VAT rates search',
  [AT_USTG]: 'Austria: Umsatzsteuergesetz 1994 (RIS, consolidated version)',
  [DK_MOMSL]: 'Denmark: Momsloven, LBK nr 209 of 27/02/2024 (Retsinformation)',
  [DK_LOV_1001]: 'Denmark: LOV nr 1001/2026 amending the VAT Act (Retsinformation)',
  [DK_LOV_1693]: 'Denmark: LOV nr 1693/2024 amending the VAT Act (Retsinformation)',
  [EE_KMS]: 'Estonia: Käibemaksuseadus, RT I 30.06.2026, 129 (Riigi Teataja)',
  [FI_AVL]: 'Finland: Arvonlisäverolaki 1501/1993 (Finlex)',
  [IE_VCA]: 'Ireland: Value-Added Tax Consolidation Act 2010, revised (Law Reform Commission)',
  [LV_PVN]: 'Latvia: Pievienotās vērtības nodokļa likums (likumi.lv)',
  [DE_USTG]: 'Germany: Umsatzsteuergesetz (gesetze-im-internet.de)',
  [MT_VAT]: 'Malta: Value Added Tax Act, Cap. 406 (legislation.mt)',
  [SE_ML]: 'Sweden: Mervärdesskattelag (2023:200) (riksdagen.se)',
};

// One record per PR-A / PR-B cell: classify() returns it as the match's `check`.
const RECORDS = [
  // PR-A: record list of docs/product-rates-batchA-verified.md; "row n" is the n-th record in that list
  { cat: 'food', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 1' },
  { cat: 'restaurant', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 2' },
  { cat: 'books', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 3' },
  { cat: 'medicines', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 4' },
  { cat: 'air', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 5' },
  { cat: 'transport', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 6' },
  { cat: 'accommodation', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 7' },
  { cat: 'culture', state: 'AT', type: 'O', url: AT_USTG, checked: '2026-12-08', ref: 'PR-A row 8' },
  { cat: 'food', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 9' },
  { cat: 'books', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 10' },
  { cat: 'accommodation', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 11' },
  { cat: 'food', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 12' },
  { cat: 'restaurant', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 13' },
  { cat: 'medicines', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 14' },
  { cat: 'transport', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 15' },
  { cat: 'accommodation', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 16' },
  { cat: 'culture', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 17' },
  { cat: 'food', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 18' },
  { cat: 'restaurant', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 19' },
  { cat: 'books', state: 'DK', type: 'O', url: DK_LOV_1001, checked: '2026-12-08', ref: 'PR-A row 20' },
  { cat: 'medicines', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 21' },
  { cat: 'air', state: 'DK', type: 'O', url: DK_LOV_1693, checked: '2026-12-08', ref: 'PR-A row 22' },
  { cat: 'transport', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 23' },
  { cat: 'accommodation', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 24' },
  { cat: 'culture', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-08', ref: 'PR-A row 25' },
  { cat: 'food', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 26' },
  { cat: 'restaurant', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 27' },
  { cat: 'books', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 28' },
  { cat: 'medicines', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 29' },
  { cat: 'air', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 30' },
  { cat: 'transport', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 31' },
  { cat: 'accommodation', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 32' },
  { cat: 'culture', state: 'EE', type: 'O', url: EE_KMS, checked: '2026-12-08', ref: 'PR-A row 33' },
  { cat: 'food', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 34' },
  { cat: 'restaurant', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 35' },
  { cat: 'books', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 36' },
  { cat: 'medicines', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 37' },
  { cat: 'air', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-09', ref: 'CV-FI row 32' },
  { cat: 'transport', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 39' },
  { cat: 'accommodation', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 40' },
  { cat: 'culture', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-08', ref: 'PR-A row 41' },
  { cat: 'food', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 42' },
  { cat: 'restaurant', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 43' },
  { cat: 'books', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 44' },
  { cat: 'medicines', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 45' },
  { cat: 'air', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 46' },
  { cat: 'transport', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 47' },
  { cat: 'accommodation', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 48' },
  { cat: 'culture', state: 'FR', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 49' },
  { cat: 'food', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 50' },
  { cat: 'restaurant', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 51' },
  { cat: 'books', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 52' },
  { cat: 'medicines', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 53' },
  { cat: 'transport', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 54' },
  { cat: 'accommodation', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 55' },
  { cat: 'culture', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-A row 56' },
  // PR-B: record list of docs/product-rates-batchB-verified.md; "row n" is the n-th record in that list
  { cat: 'food', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 1' },
  { cat: 'restaurant', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 2' },
  { cat: 'books', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 26 (as edited)' },
  { cat: 'medicines', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 4' },
  { cat: 'air', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 5' },
  { cat: 'transport', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 6' },
  { cat: 'accommodation', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 7' },
  { cat: 'culture', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-08', ref: 'PR-B row 8' },
  { cat: 'books', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 9' },
  { cat: 'medicines', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 10' },
  { cat: 'air', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 11' },
  { cat: 'transport', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 12' },
  { cat: 'accommodation', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 13' },
  { cat: 'culture', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 14' },
  { cat: 'food', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 15' },
  { cat: 'restaurant', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 16' },
  { cat: 'books', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 17' },
  { cat: 'medicines', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 18' },
  { cat: 'transport', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 19' },
  { cat: 'accommodation', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 20' },
  { cat: 'culture', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 21' },
  { cat: 'food', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 27 (as edited: TP 48)' },
  { cat: 'books', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 23' },
  { cat: 'medicines', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 24' },
  { cat: 'air', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 25' },
  { cat: 'transport', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 26' },
  { cat: 'accommodation', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 27' },
  { cat: 'culture', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-08', ref: 'PR-B row 28' },
  { cat: 'food', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 29' },
  { cat: 'books', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 30' },
  // Owner decision of 9 December 2026: "closed list, read in full" accepted for MT restaurant and DE medicines, as for
  // DK and EE in PR-A (CV-MT row 23, CV-DE row 81).
  { cat: 'restaurant', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'CV-MT row 23 (closed list, owner decision 9 Dec 2026)' },
  { cat: 'medicines', state: 'DE', type: 'O', url: DE_USTG, checked: '2026-12-08', ref: 'CV-DE row 81 (closed list, owner decision 9 Dec 2026)' },
  { cat: 'medicines', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 31' },
  { cat: 'air', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 32' },
  { cat: 'transport', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 33' },
  { cat: 'accommodation', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 34' },
  { cat: 'culture', state: 'MT', type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'PR-B row 35' },
  { cat: 'food', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 36' },
  { cat: 'restaurant', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 37' },
  { cat: 'books', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 38' },
  { cat: 'medicines', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 39' },
  { cat: 'accommodation', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 40' },
  { cat: 'culture', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 41' },
  { cat: 'food', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 42' },
  { cat: 'restaurant', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 43' },
  { cat: 'books', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 44' },
  { cat: 'medicines', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 45' },
  { cat: 'air', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 46' },
  { cat: 'transport', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 47' },
  { cat: 'accommodation', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 48' },
  { cat: 'culture', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08', ref: 'PR-B row 49' },
  { cat: 'food', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 50' },
  { cat: 'restaurant', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 51' },
  { cat: 'books', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 52' },
  { cat: 'medicines', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 53' },
  { cat: 'air', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 54' },
  { cat: 'transport', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 55' },
  { cat: 'accommodation', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 56' },
  { cat: 'culture', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 57' },
  { cat: 'food', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 58' },
  { cat: 'restaurant', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 59' },
  { cat: 'books', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 60' },
  { cat: 'medicines', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 61' },
  { cat: 'accommodation', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 62' },
  { cat: 'culture', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08', ref: 'PR-B row 63' },
  // Country verification IT (CV-IT rows 66 and 67, 9 December 2026).
  { cat: 'accommodation', state: 'IT', type: 'O', url: IT_TUIVA, checked: '2026-12-09', ref: 'CV-IT row 66' },
  { cat: 'culture', state: 'IT', type: 'O', url: IT_TUIVA, checked: '2026-12-09', ref: 'CV-IT row 67' },
  // Country verification CZ (CV-CZ rows 29 and 30, 9 December 2026); the six PR-A CZ cells were re-confirmed (rows 23 to 28).
  { cat: 'books', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 29 (0% O; § 71i basis S-q, GFŘ rate-change information of 2024)' },
  { cat: 'air', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 30 (cross-border only)' },
  // Country verification CY (CV-CY rows 23 to 30, 9 December 2026; TEDB situationOn 2026/01/01; air not yet checked)
  { cat: 'food', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 23' },
  { cat: 'restaurant', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 24' },
  { cat: 'books', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 25' },
  { cat: 'medicines', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 26' },
  { cat: 'transport', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 28' },
  { cat: 'accommodation', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 29' },
  { cat: 'culture', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 30' },
  // Country verification PT (CV-PT rows 40 to 46, 9 December 2026, type S: portaldasfinancas.gov.pt refuses the proxy).
  { cat: 'restaurant', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio_circulado_25018_2024.pdf', checked: '2026-12-09', ref: 'CV-PT row 40' },
  { cat: 'books', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 41' },
  { cat: 'medicines', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 42' },
  { cat: 'transport', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 44' },
  { cat: 'accommodation', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/despesa/civa/Documents/PIV_25769.pdf', checked: '2026-12-09', ref: 'CV-PT row 45' },
  { cat: 'culture', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio_Circulado_30219_2020.pdf', checked: '2026-12-09', ref: 'CV-PT row 46' },
];
const CHECKS = {};
for (const r of RECORDS) CHECKS[`${r.cat}:${r.state}`] = { type: r.type, url: r.url, checked: r.checked, ref: r.ref };
// Cells cleared before PR-A and PR-B (NL, DE, IT, ES, BE, HR, PL).
const GV4_6 = { type: 'O', checked: '2026-11-30', ref: 'GV4-6' };

// Official source links, keyed `category:state` (or state). A link is added here only after the URL has been opened.
const SOURCES = {};
for (const r of RECORDS) SOURCES[`${r.cat}:${r.state}`] = { url: r.url, title: SOURCE_TITLES[r.url] };

// Single words match on word boundaries; phrases (with a space) match as substrings.
const CATEGORIES = [
  { id: 'food', name: 'Food and non-alcoholic drinks', keywords: ['food', 'foodstuff', 'bread', 'milk', 'vegetable', 'vegetables', 'fruit', 'groceries', 'grocery', 'non-alcoholic drink', 'juice', 'apple', 'banana', 'orange', 'potato', 'potatoes', 'tomato', 'tomatoes', 'cheese', 'butter', 'yoghurt', 'yogurt', 'egg', 'meat', 'beef', 'pork', 'chicken', 'fish', 'rice', 'pasta', 'flour', 'cereal', 'baby food'] },
  { id: 'restaurant', name: 'Restaurant meals', keywords: ['restaurant', 'meal', 'lunch', 'dinner', 'breakfast', 'restaurant service', 'catering'] },
  { id: 'books', name: 'Books and newspapers', keywords: ['book', 'ebook', 'e-book', 'newspaper', 'novel', 'textbook', 'magazine', 'periodical'] },
  { id: 'medicines', name: 'Medicines for human use', keywords: ['medicine', 'medication', 'pharmaceutical', 'prescription drug', 'paracetamol', 'ibuprofen'] },
  { id: 'air', name: 'Air passenger transport', keywords: ['flight', 'airline ticket', 'air ticket', 'plane ticket', 'air fare', 'airfare'] },
  { id: 'transport', name: 'Other passenger transport (bus, train, taxi, ferry)', keywords: ['bus ticket', 'train ticket', 'rail ticket', 'taxi', 'ferry', 'bus', 'train'] },
  { id: 'accommodation', name: 'Accommodation', keywords: ['hotel', 'hotel room', 'hotel stay', 'accommodation', 'lodging', 'hostel', 'guest house', 'bed and breakfast'] },
  { id: 'culture', name: 'Cultural admission', keywords: ['concert', 'theatre', 'theater', 'museum', 'exhibition', 'opera'] },
];

// Cleared cells: CELLS[category][state] = { rate, basis, note, noteChecked, source }.
const CELLS = {
  food: {
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'The item decides: goods listed in Annex 2 of the VAT Act are taxed at 7%, others at 19%.' },
    IT: { rate: null, basis: '', note: 'Basic items such as fresh milk, vegetables and fruit are taxed at 4%. Meat, eggs, fish and honey are taxed at 10%. The item decides.' },
    ES: { rate: null, basis: '', note: 'Spain taxes basic natural foods at 4%. Other foods are taxed at other rates, so the item decides.' },
    BE: { rate: null, basis: '', note: 'The item decides: most foodstuffs are taxed at 6% (Royal Decree No. 20, Table A) and margarine at 12%. Beers above 0.5% vol. and other drinks above 1.2% vol. are excluded from the 6% category.' },
    HR: { rate: null, basis: '', note: 'The item decides: bread, milk, fresh meat and fish, fresh vegetables and fruit, eggs, edible oils and fats, and baby food are taxed at 5%. Food not on the reduced-rate lists of art. 38 falls under the standard 25% (art. 38(1)).' },
    PL: { rate: null, basis: '', note: 'Most basic foods (Annex 10 items 1–18: e.g. meat, dairy, vegetables, fruit, cereals, bakery products) are taxed at 5%. Some others (Annex 3 items 1–6: e.g. sugar, sauces and condiments, other food preparations) are taxed at 8%, and the rest at 23%. The item decides.' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: null, basis: '', note: 'The item decides. Foods listed in Annex 3 UStG (e.g. milk, yoghurt, butter, fresh hen\'s eggs, fresh and frozen vegetables, certain fruit, rice, wheat flour, pasta, bread) are taxed at 4.9% from 1 July 2026 (§ 10(1a)). Other foods listed in Annex 1 (e.g. meat, fish, dairy products, cereals, bakery products) are taxed at 10% (§ 10(2) Z 1 lit. a). Goods listed in Annex 2, such as livestock and live plants, are taxed at 13%.' },
    BG: { rate: null, basis: '', note: 'Foods suitable for babies or small children, specialised milk formulas and dietetic foods for special medical purposes intended for infants are taxed at 9%.' },
    CY: { rate: null, basis: '', note: 'Foodstuffs (including beverages but excluding alcoholic beverages) are taxed at 5% (TEDB, situation 1 January 2026). Baby milk, baby and adult nappies, women’s hygiene products, and fresh vegetables and fruit are taxed at 0% until 31 December 2026; TEDB does not say what applies afterwards.' }, // CV-CY
    CZ: { rate: 12, basis: REDUCED, note: 'Beverages and water are excluded, except selected drinks: milk and liquid milk products and plant-based milk alternatives.' },
    DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
    EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Live animals and tap water are excluded (TEDB).' },
    FR: { rate: null, basis: '', note: 'The item decides: foodstuffs are taxed at 5.5% (CGI art. 278-0 bis A, 1°), but confectionery, certain products containing chocolate or cocoa, margarines and vegetable fats, and caviar are taxed at the normal rate of 20%.' },
    HU: { rate: null, basis: '', note: 'The item decides: milk, birds\' eggs, meat of domestic swine, bovines, poultry, sheep and goats (fresh, chilled or frozen) and fish are taxed at 5%. Some dairy and cereal products, such as flavoured milk and cheese-based desserts, are taxed at 18%.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: null, basis: '', note: 'The item decides. Basic foods such as bread, milk, meat, fruit and vegetables are zero-rated. Some bakery products and food supplements are taxed at 13.5%. Certain other foods (e.g. confectionery) are taxed at 23%. Hot food and catering are taxed at 9%.' },
    LU: { rate: null, basis: '', note: 'Most foodstuffs are taxed at 3%. TEDB lists the qualifying goods by CN code (meat, fish, dairy, eggs, vegetables, fruit, cereals and flour, oils and fats, preparations, non-sweetened water). Goods not on those lists are not shown, so the item decides.' },
    LV: { rate: null, basis: '', note: 'The item decides. 12% applies to fresh fruit, berries and vegetables (Annex 1, not heat-treated, frozen, salted or dried) and to specialised infant food; from 1 July 2026 to 30 June 2027 also to bread, milk, poultry meat and eggs (Annex 2; transitional provision 48). Other food: no reduced rate in s.42.' }, // CV-LV row 27
    MT: { rate: null, basis: '', note: 'The item decides. Food for human consumption is exempt with credit (in effect 0%), but not food supplied in the course of catering. Some listed confectionery and similar items are taxed at 5%.' },
    RO: { rate: 11, basis: REDUCED, note: 'Excluded: alcoholic drinks, non-alcoholic drinks of CN 2202, foods with added sugar of at least 10 g per 100 g (other than infant formula), and food supplements.' },
    SE: [
      { ...{ rate: 6, basis: REDUCED, note: 'Temporary rate: 6% until 31 December 2027; from 1 January 2028 food is taxed at 12% (ML 9 kap. 19 § and 3 §). Tap water, spirits, wine and strong beer are excluded; bottled water is included.' }, until: '2027-12-31' },
      { rate: 12, basis: REDUCED, note: 'Temporary rate: 6% until 31 December 2027; from 1 January 2028 food is taxed at 12% (ML 9 kap. 19 § and 3 §). Tap water, spirits, wine and strong beer are excluded; bottled water is included.', from: '2028-01-01' },
    ],
    SI: { rate: 9.5, basis: REDUCED, note: 'Some CN items are excluded, e.g. drinks of CN 2202 with added sugar or sweeteners, and sugar syrups and preparations for making drinks.' },
    SK: { rate: null, basis: '', note: 'The item decides. Selected items in Annex 7 (e.g. fresh or chilled meat and fish, milk, butter, bread) are taxed at 5%. Other foods are taxed at 19%. Selected foods with high sugar or salt content are taxed at 23%.' },
  },
  restaurant: {
    NL: { rate: 9, basis: REDUCED, note: 'Drinks containing alcohol are taxed at 21%.', noteChecked: false },
    DE: { rate: 7, basis: REDUCED, note: 'Drinks are taxed at 19%.' },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED, note: 'Item 121 of the Italian rate table.', noteChecked: false },
    BE: { rate: 12, basis: REDUCED, note: 'Drinks are excluded from the 12% rate.' },
    HR: { rate: 13, basis: REDUCED, note: 'Covers preparing and serving food and desserts; drinks are not named in the reduced-rate point.' },
    PL: { rate: 8, basis: REDUCED, note: 'Drinks not listed in Annex 3 or 10, unprocessed goods, and meals containing excluded items (e.g. lobster, caviar) are taxed at their own rate.' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 10, basis: REDUCED, note: 'Applies to food and drinks listed in Annex 1 UStG (§ 10(2) Z 1 lit. b).' },
    CY: { rate: 9, basis: REDUCED, note: 'Restaurant and catering services. TEDB notes that the supply of beverages may be excluded (TEDB, situation 1 January 2026).' }, // CV-CY
    CZ: { rate: 12, basis: REDUCED, note: 'Serving beverages is excluded, except drinking water and selected drinks (milk and liquid milk products, plant-based milk alternatives).' },
    DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
    EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Alcoholic drinks are excluded (TEDB).' },
    FR: { rate: 10, basis: REDUCED, note: 'Alcoholic drinks are excluded from the 10% rate (CGI art. 279 m).' },
    HU: { rate: 5, basis: REDUCED, note: 'Meals and food in restaurants, and non-alcoholic drinks prepared on site.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: 9, basis: REDUCED, note: 'Since 1 July 2026. Excluded: alcoholic drinks, and drinking water, soft drinks and similar cold drinks. Fruit juices, tea and coffee are not excluded.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Alcoholic drinks are excluded.' },
    MT: { rate: 18, basis: STANDARD, note: 'No reduced rate for catering in the Fifth and Eighth Schedules of the VAT Act (Cap. 406), read in full on 8 December 2026; the standard rate applies (art. 19(1)).' },
    PT: { rate: 13, basis: REDUCED, note: 'List II, item 3.1 of the VAT Code (mainland rate). Alcoholic drinks and soft drinks are excluded and taxed at 23%.' },
    RO: { rate: 11, basis: REDUCED, note: 'Alcoholic drinks and CN 2202 drinks are excluded.' },
    SE: { rate: 12, basis: REDUCED, note: 'Spirits, wine and strong beer are excluded.' },
    SI: { rate: 9.5, basis: REDUCED, note: 'Preparation of meals only. Alcoholic and non-alcoholic drinks are excluded.' },
    SK: { rate: 5, basis: REDUCED, note: 'Food only. Non-alcoholic drinks are taxed at 19% and alcoholic drinks at 23%.' },
  },
  books: {
    CY: { rate: 3, basis: SUPER_REDUCED, note: 'Books, newspapers and periodicals under tariff codes 49.01 to 49.05, and audio books for disabled people (TEDB, situation 1 January 2026). TEDB shows no row for e-books.' }, // CV-CY
    CZ: { rate: 0, basis: ZERO, note: 'Exempt with the right to deduct since 1 January 2024 (§ 71i VAT Act): printed and electronic books, including audio recordings of their content. Publications more than 50% advertising or mainly video or music are excluded. Newspapers and periodicals are taxed at 12%.' }, // CV-CZ row 29
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: 7, basis: REDUCED },
    IT: { rate: 4, basis: SUPER_REDUCED },
    ES: { rate: 4, basis: SUPER_REDUCED, note: 'The rate also applies to digital versions.' },
    BE: { rate: 6, basis: REDUCED, note: 'Paper and digital. Some newspapers and periodicals are exempt with a right to deduct.' },
    HR: { rate: 5, basis: REDUCED, note: 'Applies to books with professional, scientific, artistic, cultural or educational content and to textbooks; not to books made up wholly or mainly of advertising, video or music.' },
    PL: { rate: 5, basis: REDUCED, note: 'Printed and electronic books are taxed at 5%. Newspapers and periodicals are taxed at 8%, except regional or local ones (5%).' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 10, basis: REDUCED, note: 'Printed books, newspapers and other periodicals (Annex 1 Z 33 UStG), and electronic publications that do not consist wholly or mainly of video or music content and do not serve advertising purposes (§ 10(2) Z 9).' },
    BG: { rate: 9, basis: REDUCED, note: 'Books, newspapers and periodicals on a physical medium or supplied electronically, except publications wholly or mainly for advertising or of video or audio-music content.' },
    DK: [
      { ...{ rate: null, basis: '', note: 'Newspapers, including electronically supplied newspapers, normally published at least once a month are zero-rated (momsloven § 34(1) no. 18). Books, including electronically supplied books: zero-rated from 1 July 2027 (LOV 1001/2026).' }, until: '2027-06-30' },
      { rate: 0, basis: ZERO, note: 'Newspapers, including electronically supplied newspapers, normally published at least once a month are zero-rated (momsloven § 34(1) no. 18). Books, including electronically supplied books: zero-rated from 1 July 2027 (LOV 1001/2026).', from: '2027-07-01' },
    ],
    EE: { rate: 9, basis: REDUCED, note: 'Books and educational literature, physical or electronic (KMS § 15(2) p 1). Press publications, physical or electronic, are also taxed at 9%, except those mainly publishing advertising or private advertisements, or with mainly erotic, pornographic, video or music content (p 5).' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Physical and electronic books (§ 85(1) 7). Newspapers and periodicals are taxed at 10% (§ 85 a).' },
    FR: { rate: 5.5, basis: REDUCED, note: 'Paper and electronic (CGI art. 278-0 bis A, 3°). Newspapers (art. 298 septies) and periodicals of general interest with a direct connection to current affairs are taxed at 2.1%.' },
    HU: { rate: 5, basis: REDUCED, note: 'Books and sheet music (including on any physical medium), and periodicals and other newspapers published at least once a year.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: null, basis: '', note: 'The item decides. Printed books, newspapers and audiobooks on physical media are zero-rated. The electronic supply of books (e-books), newspapers and audiobooks is also zero-rated under the VAT Consolidation Act 2010 (Sch. 2 para 9A). Periodicals (printed or electronic) are taxed at 9%. Printed brochures, leaflets, programmes, catalogues and directories are taxed at 13.5%; supplied electronically they are taxed at 9%.' }, // CV-IE row 26
    LT: { rate: 5, basis: REDUCED, note: 'Printed and electronic books, newspapers and periodicals. Erotic or violent publications, and publications that do not comply with professional ethics, are excluded from the newspaper and periodical rows.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Paper and electronic. Material with predominantly adult content is excluded.' },
    LV: { rate: 5, basis: REDUCED, note: 'Printed and electronic books, newspapers and periodicals, in Latvian, Latgalian, Livonian, or an official language of the EU, EEA, Switzerland, an EU candidate country or the OECD. Erotic or pornographic material, advertising, and mainly audiovisual or music content are excluded.' },
    MT: { rate: 5, basis: REDUCED, note: 'Printed matter in CN Chapter 49 (with exclusions), books on physical media, and e-books and audiobooks. Advertising, and mainly video or music content, are excluded.' },
    PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.1 of the VAT Code (mainland rate); any medium, including digital editions, except publications mainly of video or music.' },
    RO: { rate: 11, basis: REDUCED, note: 'Paper and electronic, including school textbooks, newspapers and magazines. Mainly video, music or advertising content is excluded.' },
    SE: { rate: 6, basis: REDUCED, note: 'Paper and electronic. Products wholly or mainly devoted to advertising are excluded.' },
    SI: { rate: 5, basis: REDUCED, note: 'Paper and electronic. Material with more than 50% advertising, and music, film and games content, are excluded.' },
    SK: { rate: 5, basis: REDUCED, note: 'Printed books, online books, and newspapers appearing at least four times a week. Products with more than 50% advertising are excluded. TEDB does not show the rate for other periodicals.' },
  },
  medicines: {
    NL: { rate: 9, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: 19, basis: STANDARD, note: 'Medicines are not listed in Annex 2 of the VAT Act, so the standard rate applies (§ 12(1) UStG). Menstrual hygiene products and aids for disabled people in Annex 2 are taxed at 7%.' },
    ES: { rate: 4, basis: SUPER_REDUCED },
    BE: { rate: 6, basis: REDUCED, note: 'Applies to medicinal products registered under Belgian law.' },
    HR: { rate: 5, basis: REDUCED, note: 'Medicines approved by the competent authority.' },
    PL: { rate: 8, basis: REDUCED, note: 'Applies to medicinal products authorised in Poland or by the EU.' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 10, basis: REDUCED, note: 'Medicines (Annex 1 Z 34 UStG). Contraceptives and feminine hygiene products are zero-rated (0% with the right to deduct: § 6(1) Z 5b with § 12(3); TEDB: since 1 January 2026).' },
    CY: { rate: 5, basis: REDUCED, note: 'Pharmaceutical products for health care, prevention and treatment, including contraception and sanitary protection (TEDB, situation 1 January 2026).' }, // CV-CY
    CZ: { rate: 12, basis: REDUCED },
    DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
    EE: { rate: 9, basis: REDUCED, note: 'Medicines named in the list set by regulation, plus contraceptives (KMS § 15(2) p 2).' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Medicines within the meaning of the Medicines Act. Also feminine sanitary protection, incontinence products and baby nappies (§ 85(1) 6).' },
    FR: { rate: null, basis: '', note: 'Reimbursed medicines are taxed at 2.1% (CGI art. 281 octies) and non-reimbursed medicines at 10% (art. 278 quater).' },
    HU: { rate: 5, basis: REDUCED, note: 'Human medicines only. Veterinary products are taxed at the standard rate.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: null, basis: '', note: 'The item decides. Medicine for human oral use, and non-oral hormone and nicotine replacement therapy, are zero-rated. Non-oral contraceptive products are taxed at 13.5%. Other non-oral medicines are taxed at 23%.' },
    LT: { rate: null, basis: '', note: '5% applies to medicines fully or partly reimbursed by the Compulsory Health Insurance Fund and to all non-reimbursed prescription medicines. TEDB does not give the rate for non-prescription medicines.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Proprietary and ready-made medicinal products, pharmaceutical preparations and contraceptives.' },
    LV: { rate: 12, basis: REDUCED, note: 'Medicines registered centrally by the EMA, on the Latvian register, authorised by the State Agency of Medicines, or not requiring registration.' },
    MT: { rate: 0, basis: '', note: 'Pharmaceutical goods (mainly CN Chapter 30) are exempt with credit, in effect 0%. Some medical accessories, such as goods under CN 3005 and 3006, are taxed at 5%.' },
    PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.5 of the VAT Code (mainland rate): medicines for therapeutic and preventive purposes only.' },
    RO: { rate: 11, basis: REDUCED, note: 'Medicines for human use.' },
    SE: { rate: null, basis: '', note: 'Supplies of medicines to hospitals and of prescription medicines are exempt with a right to deduct (ML 10 kap. 13 §, 13 kap. 10 §). The rate for other medicines has not been source-checked.' },
    SI: { rate: 9.5, basis: REDUCED, note: 'Some exceptions are listed in Art. 49 of the Implementing Rules.' },
    SK: { rate: null, basis: '', note: '5% applies to the items in the exhaustive list in Annex 7 (CN Chapter 30 among them). TEDB does not give the rate for medicines outside the list.' },
  },
  air: {
    CZ: { rate: null, basis: '', note: 'Cross-border passenger transport is listed as exempt at 0% (TEDB). The rate for domestic flights is not yet checked.' }, // CV-CZ row 30
    NL: { rate: 21, basis: STANDARD },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Special rules apply to international air passenger transport (§ 26(3) UStG: the tax may be reduced or waived where no invoice shows VAT separately).' },
    BE: { rate: null, basis: '', note: 'International air passenger transport is exempt (VAT Code, art. 41, §1, 1°). Other passenger transport is taxed at 6%.' },
    HR: { rate: null, basis: '', note: 'Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). International passenger transport by air is exempt (art. 43(2)).' },
    PL: { rate: null, basis: '', note: 'Domestic air passenger transport is taxed at 8%. Flights to or from a place outside Poland are international transport, taxed at 0%.' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: null, basis: '', note: 'Domestic air passenger transport is taxed at 13% (§ 10(3) Z 9 UStG). Cross-border passenger transport by aircraft is zero-rated (0% with the right to deduct: § 6(1) Z 3 lit. d with § 12(3)).' },
    DK: { rate: 0, basis: ZERO, note: 'Air passenger transport, transport of passengers\' accompanying belongings and services supplied in connection with it (momsloven § 34(1) no. 22, since 1 January 2025).' },
    EE: { rate: null, basis: '', note: 'Passenger transport in Estonia that is part of an international journey, including passengers\' personal luggage and vehicles, is taxed at 0% (KMS § 15(4) p 13).' },
    FI: { rate: null, basis: '', note: 'Passenger transport (henkilökuljetus) is taxed at 13.5% (§ 85(1) 4). Passenger transport directly to or from abroad is not taxed (§ 71).' },
    FR: { rate: null, basis: '', note: 'Passenger transport is taxed at 10% (CGI art. 279 b quater). TEDB has no separate row for air transport.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: null, basis: '', note: 'Passenger transport is exempt (VAT Consolidation Act 2010, Sch. 1 para 14(3)).' },
    LT: { rate: null, basis: '', note: 'Domestic scheduled flights on established regular routes are taxed at 12%. TEDB does not show how international flights are treated.' },
    LV: { rate: null, basis: '', note: 'Domestic scheduled passenger transport is taxed at 12%. International routes are taxed at 0%.' },
    MT: { rate: null, basis: '', note: 'International passenger transport is exempt with credit (in effect 0%). Domestic flights are not in the exempt list; their rate has not been source-checked.' },
    SE: { rate: null, basis: '', note: 'Domestic flights are taxed at 6%. International passenger transport is exempt. A passenger transport counts as supplied in Sweden only if no part of it takes place in another country.' },
    SI: { rate: null, basis: '', note: 'TEDB lists air transport under the 9.5% passenger-transport rate. The treatment of international flights has not been source-checked.' },
  },
  transport: {
    NL: { rate: 9, basis: REDUCED, note: 'Hiring a bus with a driver is taxed at 21%.', noteChecked: false },
    ES: { rate: 10, basis: REDUCED },
    IT: { rate: 10, basis: REDUCED },
    DE: { rate: null, basis: '', note: 'Rail passenger transport is taxed at 7%. Other local transport is taxed at 7% within a municipality or up to 50 km. For other cases the rate has not been source-checked.' },
    BE: { rate: 6, basis: REDUCED },
    HR: { rate: null, basis: '', note: 'Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). International passenger transport is exempt, except by road and rail (art. 43(2)), so international ferry journeys are exempt.' },
    PL: { rate: 8, basis: REDUCED, note: 'Covers rail, urban and suburban, taxi, other land, sea and inland water passenger transport. International carriage of passengers by sea, air or rail is taxed at 0%.' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 10, basis: REDUCED, note: 'Passenger transport by all means other than aircraft (§ 10(2) Z 6 UStG). Cross-border passenger transport by rail and ship is zero-rated (0% with the right to deduct: § 6(1) Z 3 lit. d with § 12(3)), except on Lake Constance.' },
    CY: { rate: null, basis: '', note: 'City and rural buses are taxed at 5%. Taxis and tourist, excursion and intercity buses are taxed at 9% (TEDB, situation 1 January 2026). TEDB shows no row for other modes.' }, // CV-CY
    CZ: { rate: null, basis: '', note: 'Mass land and waterway passenger transport and passenger transport by ski lifts are taxed at 12%.' },
    DK: { rate: null, basis: '', note: 'Passenger transport is exempt (no VAT, no right to deduct) (momsloven § 13(1) no. 15). For transport to or from abroad, the carrier may deduct input VAT (§ 37(8)). The exemption does not cover air transport, which is zero-rated (§ 34(1) no. 22), or commercial bus passenger transport other than scheduled routes; TEDB: tourist buses and similar vehicles are taxed at the standard rate.' },
    EE: { rate: null, basis: '', note: 'Passenger transport in Estonia that is part of an international journey is taxed at 0% (KMS § 15(4) p 13). Transport of sick, injured or disabled persons in vehicles adapted for the purpose is exempt (§ 16(1) p 7).' },
    FI: { rate: 13.5, basis: REDUCED },
    FR: { rate: 10, basis: REDUCED },
    HU: { rate: null, basis: '', note: 'Hop-on hop-off guided city bus tours (scheduled transport) are taxed at 5% if the provider ensures electronic payment.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: null, basis: '', note: 'Passenger transport is exempt (VAT Consolidation Act 2010, Sch. 1 para 14(3)).' },
    LT: { rate: null, basis: '', note: '12% applies only to established domestic regular routes (rail, urban and suburban scheduled road, ferries). TEDB does not cover taxis and non-regular services.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Applies where departure and arrival are both in Luxembourg. For rail, taxi and coach journeys that start or end outside Luxembourg, the part within Luxembourg is exempt.' },
    LV: { rate: null, basis: '', note: 'Scheduled domestic passenger transport is taxed at 12% (s.42(4)) and international routes at 0% (s.46(3)). The rate for non-scheduled services such as taxis has not been source-checked.' },
    MT: { rate: null, basis: '', note: 'The item decides. Scheduled bus services, scheduled inter-island sea transport, school and worker transport, and public lifts are exempt with credit (in effect 0%). The rate for taxis and other services has not been source-checked.' },
    PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.14 of the VAT Code (mainland rate): passenger transport, including hire of vehicles with a driver.' },
    SE: { rate: 6, basis: REDUCED, note: 'Transport where the journey is only of minor importance is excluded. International passenger transport is exempt.' },
    SI: { rate: 9.5, basis: REDUCED, note: 'Rail, other land and water transport. The treatment of international journeys has not been source-checked.' },
  },
  accommodation: {
    ES: { rate: 10, basis: REDUCED },
    NL: { rate: 21, basis: STANDARD, note: 'Applies since 1 January 2026.', noteChecked: false },
    DE: { rate: 7, basis: REDUCED, note: '7% for short-term accommodation (§ 12(2) no. 11 UStG). Services not directly part of the letting, even if included in the price, are taxed at 19%.' },
    BE: { rate: 12, basis: REDUCED },
    HR: { rate: 13, basis: REDUCED },
    PL: { rate: 8, basis: REDUCED },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 10, basis: REDUCED, note: 'Includes a customary breakfast where its price is included in the accommodation charge (§ 10(2) Z 3 lit. c UStG). Camping pitches are also taxed at 10% (lit. d).' },
    BG: { rate: 9, basis: REDUCED, note: 'Hotels and similar establishments, holiday accommodation and places for camping or caravans.' },
    CY: { rate: 9, basis: REDUCED, note: 'Hotels and similar establishments, holiday accommodation, and camping and caravan sites (TEDB, situation 1 January 2026).' }, // CV-CY
    CZ: { rate: 12, basis: REDUCED },
    DK: { rate: 25, basis: STANDARD, note: 'Hotel rooms, rooms let for less than 1 month and camping pitches are excluded from the letting exemption (momsloven § 13(1) no. 8). No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
    EE: { rate: 13, basis: REDUCED, note: 'Accommodation, or accommodation with breakfast. Other goods and services supplied with it are excluded (KMS § 15(1¹)).' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Includes the right to use a guest harbour (§ 85(1) 5).' },
    FR: { rate: 10, basis: REDUCED },
    HU: { rate: 5, basis: REDUCED },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: 13.5, basis: REDUCED, note: 'Holiday or guest accommodation in hotels, guesthouses, houses, apartments, caravan parks and camping sites.' },
    IT: { rate: 10, basis: REDUCED, note: 'Table A Part III no. 120 DPR 633/1972 (Part IV no. 101 D.Lgs. 10/2026 from 1 January 2027).' },
    LT: { rate: 12, basis: REDUCED, note: 'Accommodation as defined in the Law on Tourism.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Hotels, holiday accommodation and camping.' },
    LV: { rate: 12, basis: REDUCED, note: 'Accommodation in tourist accommodation establishments.' },
    MT: { rate: 7, basis: REDUCED, note: 'Only accommodation that must be licensed under the Malta Travel and Tourism Services Act. Where other goods or services are in the price, 80% of the price is taxed at 7%.' },
    PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.17 of the VAT Code (mainland rate): hotel-type accommodation, room price only, including breakfast if not billed separately.' },
    RO: { rate: 11, basis: REDUCED, note: 'Hotel and similar accommodation, including camping sites.' },
    SE: { rate: 12, basis: REDUCED, note: 'Room letting in hotels and similar businesses, and camping sites.' },
    SI: { rate: 9.5, basis: REDUCED },
    SK: { rate: 5, basis: REDUCED, note: 'Accommodation as defined in Annex 7a (NACE 55).' },
  },
  culture: {
    NL: { rate: 9, basis: REDUCED },
    DE: { rate: 7, basis: REDUCED },
    ES: { rate: 10, basis: REDUCED },
    BE: { rate: 6, basis: REDUCED, note: 'Bodies recognised by the government whose revenues only cover their operating costs can be exempt (VAT Code, art. 44, §2, 7° and 9°).' },
    HR: { rate: 5, basis: REDUCED, note: 'Tickets for cinemas, concerts, sporting and cultural events. Cultural services of cultural institutions and public bodies may be exempt (art. 39(1)(n)).' },
    PL: { rate: 8, basis: REDUCED, note: 'Admission only. Cultural services of public bodies and registered cultural institutions are exempt (art. 43 ust. 1 pkt 33).' },
    // PR-A: docs/product-rates-batchA-verified.md (8 December 2026)
    AT: { rate: 13, basis: REDUCED, note: 'Theatres, music and singing performances, museums, botanical and zoological gardens and nature parks, unless exempt under § 6(1) Z 24 or 25 UStG (§ 10(3) Z 6). Film screenings and circus performances are also taxed at 13% (§ 10(3) Z 7 and 8).' },
    CY: { rate: 5, basis: REDUCED, note: 'Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas and exhibitions (TEDB, situation 1 January 2026). The first 140 theatre and circus performances are taxed at 3%. Admission organised by non-profit organisations may be exempt.' }, // CV-CY
    CZ: { rate: 12, basis: REDUCED, note: 'Also botanical gardens, nature reserves and national parks.' },
    DK: { rate: null, basis: '', note: 'Cultural activities such as libraries, museums and zoos are exempt (no VAT, no right to deduct) (momsloven § 13(1) no. 6). The exemption does not cover cinema and theatre performances, concerts and the like; these are taxed at 25%. No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
    EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
    FI: { rate: 13.5, basis: REDUCED, note: 'Includes amusement-park rides. Admission organised by non-profit or public bodies is usually exempt or outside the scope of VAT (TEDB).' },
    FR: { rate: null, basis: '', note: 'Shows, theatres, circuses, concerts, cinemas and zoos are taxed at 5.5% (CGI art. 278-0 bis F, G, L and O). Exhibitions and cultural sites are taxed at 10% (art. 279 b nonies).' },
    HU: { rate: null, basis: '', note: 'Entrance to open-air festivals is taxed at 18%.' },
    // PR-B: docs/product-rates-batchB-verified.md (8 December 2026)
    IE: { rate: 13.5, basis: REDUCED, note: 'Cinemas, live theatre and music (dances excluded), museums, exhibitions, fairgrounds and amusement parks.' },
    IT: { rate: 10, basis: REDUCED, note: 'Theatre, opera, ballet, concerts and circus: Table A Part III no. 123 DPR 633/1972 (Part IV no. 104 D.Lgs. 10/2026 from 1 January 2027). Museum entry was not checked.' },
    LT: { rate: 12, basis: REDUCED, note: 'Services of non-profit legal entities may be exempt.' },
    LU: { rate: 3, basis: SUPER_REDUCED, note: 'Live streaming is excluded.' },
    LV: { rate: null, basis: '', note: 'Theatre and circus performances, concerts, children\'s and amateur events, and visits to state-recognised museums, exhibitions, zoos and botanical gardens are exempt. Cinemas are not listed.' },
    MT: { rate: 5, basis: REDUCED, note: 'Museums, art exhibitions, concerts and theatres only. Online performances are excluded.' },
    PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.32 of the VAT Code (mainland rate): admission to shows such as song, dance, music, theatre, cinema and circus. Bullfighting has been taxed at 23% since 2020.' },
    RO: { rate: null, basis: '', note: '11% applies to castles, museums, memorial houses, monuments, and zoological and botanical gardens. TEDB does not show the rate for concerts, theatres or cinemas.' },
    SE: { rate: 6, basis: REDUCED, note: 'Concerts, circus, theatre, opera, ballet, dance events and zoos. Museum services are 6% unless exempt (publicly run or supported museums). Cinemas and amusement parks are taxed at 25%.' },
    SI: { rate: 9.5, basis: REDUCED },
    SK: { rate: 5, basis: REDUCED, note: 'Theatre, puppet theatre, opera, ballet, musicals and similar performances, and museums. TEDB does not show the rate for cinemas.' },
  },
};

const NO_MATCH = 'No category in the current table matched this description. Check the VAT treatment of the item manually.';

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// A keyword matches as a whole word or phrase, also in a simple plural ("book" matches "books", "potato" matches "potatoes").
const matches = (text, kw) => new RegExp(`(^|[^a-z0-9])${escapeRe(kw)}(s|es)?($|[^a-z0-9])`).test(text);

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const todayIso = () => new Date().toISOString().slice(0, 10);
// The version of a cell in force on `day` (YYYY-MM-DD): a plain cell always; in a dated list, the one whose `from`
// (inclusive) and `until` (inclusive) bracket the day. No version in force means no cell.
function cellOn(entry, day) {
  const versions = Array.isArray(entry) ? entry : [entry];
  return versions.find((v) => (!v.from || v.from <= day) && (!v.until || day <= v.until)) || null;
}

function classify(description, stateCode, countryName, today) {
  const day = ISO_DAY.test(String(today)) ? String(today) : todayIso();
  const input = String(description == null ? '' : description).trim().slice(0, MAX_INPUT).trim();
  const text = input.toLowerCase();
  const country = countryName || stateCode;
  const found = [];
  for (const cat of CATEGORIES) {
    if (!cat.keywords.some((kw) => matches(text, kw))) continue;
    const cell = Object.hasOwn(CELLS[cat.id], stateCode) ? cellOn(CELLS[cat.id][stateCode], day) : null;
    if (!cell) {
      found.push({ id: cat.id, name: cat.name, rate: null, basis: '', note: null, source: null, checked: false, rateLabel: `not yet source-checked for ${country}` });
      continue;
    }
    const src = SOURCES[`${cat.id}:${stateCode}`] || SOURCES[stateCode] || null;
    found.push({
      id: cat.id, name: cat.name, rate: cell.rate, basis: cell.basis || '', note: cell.note || null, source: src, checked: true, noteChecked: cell.noteChecked !== false,
      check: { ...(CHECKS[`${cat.id}:${stateCode}`] || GV4_6) },
      rateLabel: cell.rate == null ? 'see note' : `${cell.rate}%`,
    });
  }
  return { input, matches: found, message: found.length ? null : NO_MATCH };
}

// Splits what the user typed into separate items, one invoice line each: "books, apples; hotel stay" gives three.
// Commas, semicolons, new lines and " + " separate items; at most MAX_ITEMS are kept.
const MAX_ITEMS = 6;
function splitItems(description) {
  return String(description == null ? '' : description).slice(0, MAX_INPUT).split(/[,;\n]+|\s\+\s/)
    .map((t) => t.trim()).filter(Boolean).slice(0, MAX_ITEMS);
}

module.exports = { classify, splitItems, MAX_INPUT, MAX_ITEMS, CELLS, RECORDS, SOURCES, REDUCED, SUPER_REDUCED, STANDARD, ZERO, EXEMPT };
