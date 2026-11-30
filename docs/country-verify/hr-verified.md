# HR Croatia: independent verification (Growth house rules)

Verifier, 30 November 2026, branch `team-updates-11`. Input: `docs/country-verify/hr-research.md`, the 44 HR items in `docs/verification-ledger.json`, and the current text in `src/others.js` (HR), `src/legal.js` (hr), `src/timeline.js` (hr-2026), `src/oss.js` (PORTALS.HR) and `src/products.js`.

**Method.** I re-opened every source myself with curl's default user-agent and reused none of the researcher's quotes without finding them in my own copy. **O** means I opened the page and the quote comes from its text. Every quote below is verbatim in Croatian (or English on the Commission pages), followed by an English gloss in brackets. I met no bot checks or challenge pages. Two hosts were refused by this session's egress proxy (see "Blocked hosts"), and I did not try to get round that. Checked date for every record: **2026-11-30**.

**Scope.** All the e-invoicing rules below apply only to businesses established in Croatia. Fiscalisation Act art. 38(1) point 1 (issuers) and art. 2(1) point 24 (recipients) say: „porezni obveznik sa sjedištem, prebivalištem ili uobičajenim boravištem u tuzemstvu“ [taxpayer with a seat, domicile or habitual residence in Croatia]. The Tax Administration Q&A (PU-8047) says: „U B2B segmentu obveza izdavanja i fiskalizacije eRačuna odnosi se isključivo na tuzemne transakcije između poreznih obveznika sa sjedištem, prebivalištem ili uobičajenim boravištem u Republici Hrvatskoj.“ [In B2B, the obligation to issue and fiscalise e-invoices covers only domestic transactions between taxpayers with a seat, domicile or habitual residence in Croatia.]

## Sources I opened (all type O, HTTP 200, 2026-11-30)

| Short | Page | URL |
|---|---|---|
| ZF | Zakon o fiskalizaciji, NN 89/2025 | https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html |
| PR-eR | Pravilnik o eRačunu, NN 11/2026 (30.1.2026) | https://narodne-novine.nn.hr/clanci/sluzbeni/2026_01_11_88.html |
| PDV13 | Zakon o PDV-u, NN 73/2013 (original text) | https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html |
| N39/22 | VAT Act amendment, NN 39/2022 (art. 38 replaced; art. 78 renumbered) | https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html |
| N113/22 | NN 113/2022 | https://narodne-novine.nn.hr/clanci/sluzbeni/2022_09_113_1660.html |
| N152/24 | NN 152/2024 (in force 1.1.2025) | https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_152_2508.html |
| N138/20 | NN 138/2020 (OSS) | https://narodne-novine.nn.hr/clanci/sluzbeni/2020_12_138_2626.html |
| N106/18 | NN 106/2018 | https://narodne-novine.nn.hr/clanci/sluzbeni/2018_11_106_2059.html |
| N32/26 | NN 32/2026 | https://narodne-novine.nn.hr/clanci/sluzbeni/2026_03_32_377.html |
| N48/26 | NN 48/2026 (8.5.2026) | https://narodne-novine.nn.hr/clanci/sluzbeni/2026_05_48_578.html |
| other amendments | I opened each of NN 148/13, 143/14, 115/16, 121/19, 33/23, 114/23, 35/24, 52/25 and 151/25, and checked each for the articles below | narodne-novine.nn.hr/clanci/sluzbeni/… |
| NN search | NN title search, "porezu na dodanu vrijednost" and "fiskalizaciji" (category: laws) | narodne-novine.nn.hr/search.aspx |
| JN | Zakon o elektroničkom izdavanju računa u javnoj nabavi, NN 94/2018 | https://narodne-novine.nn.hr/clanci/sluzbeni/2018_10_94_1817.html |
| PU-PDV | Porezna uprava: PDV (Datum ažuriranja: 15. svibnja 2026.) | https://porezna-uprava.gov.hr/hr/porez-na-doda-nu-vrijednost/4579 |
| PU-8048 | Porezna uprava: Izdavatelji i primatelji eRačuna (Q&A) | https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048 |
| PU-8047 | Porezna uprava: Izdavanje i primanje eRačuna i fiskalizacija eRačuna (Q&A) | https://porezna-uprava.gov.hr/hr/izdavanje-i-primanje-eracuna-i-fiskalizacija-eracuna/8047 |
| PU-Vodič | Porezna uprava: Vodič kroz Fiskalizaciju 2.0 | https://porezna-uprava.gov.hr/hr/vodic-kroz-fiskalizaciju-2-0-8151/8151 |
| PU-MIKRO | Porezna uprava: MIKROeRAČUN | https://porezna-uprava.gov.hr/hr/mikroeracun/8190 |
| PU-9013 | Porezna uprava: Izdavanje eRačuna (MIKROeRAČUN) | https://porezna-uprava.gov.hr/hr/izdavanje-eracuna/9013 |
| PU-KPD | Porezna uprava: KPD 2025 | https://porezna-uprava.gov.hr/hr/klasifikacija-proizvoda-kpd-2025/7718 |
| PU-B2C | Porezna uprava: Fiskalizacija računa u krajnjoj potrošnji | https://porezna-uprava.gov.hr/hr/fiskalizacija-racuna-u-krajnjoj-potrosnji-b2c-poslovanje/8033 |
| PU-OSS | Porezna uprava: OSS | https://porezna-uprava.gov.hr/hr/pdvoss/4693 |
| EC-HR | European Commission: eInvoicing in Croatia (last updated Oct 19, 2026) | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108879/eInvoicing+in+Croatia |
| TEDB | Commission TEDB, VAT search, Croatia, situation on 2026/11/30. I read the site's own public API, the one the search page calls: `POST /taxation_customs/tedb/api/vatSearch`, member state id 14. It returned rates "situationOn 2026/07/01". | https://ec.europa.eu/taxation_customs/tedb/#/vat-search |

## Findings where I disagree with the researcher

1. **HR-921, deadline paragraph number.** NN 39/2022 deleted art. 78(2) and renumbered the paragraphs: „Stavak 2. briše se. … Dosadašnji stavci 4. do 9. postaju stavci 3. do 8.“ [Paragraph 2 is deleted … former paragraphs 4 to 9 become paragraphs 3 to 8]. The 15th-day rule is therefore now **art. 78(3)**, not 78(4). NN 152/2024 already cites the new numbering („člankom 78. stavkom 7.“).
2. **HR-1243 and HR-1244, transport.** The researcher's note on international legs ("not source-checked") misses **VAT Act art. 43(2)**, which no amending act changes: „Plaćanja PDV-a oslobođena je usluga međunarodnog prijevoza putnika, osim cestovnog i željezničkog prijevoza.“ [International passenger transport is exempt, except road and rail transport.] The flat **25% rate is REJECTED as a fact.** It is an inference from absence, and it is wrong for international flights and ferries. I clear a cell with only sourced facts (rate `null`).
3. **HR-926, rates.** NN 32/2026 extends the temporary 5% rate in art. 38(4) and (5) to 31 March 2027: „»31. ožujka 2026.« zamjenjuju se riječima: »31. ožujka 2027.«“ [the date "31 March 2026" is replaced by "31 March 2027"]. The researcher's row omitted this.
4. **HR-928, small business.** In NN 152/2024, the "EX" suffix is in **art. 90(6)**, not in arts 90.a to 90.i. An EU business also has to meet the €60,000 Croatian turnover limit in art. 90(2)(b).
5. **HR-71, formats.** I found more official evidence for UBL: Pravilnik o eRačunu (NN 11/2026) art. 6(2) („validaciju UBL računa“ [UBL invoice validation]), and art. 7(1) makes AS4 the exchange protocol. **CII for B2B is still not found** on any page I could open, so it comes out of the B2B text.
6. **HR-927, OSS.** Art. 125.hp was deleted by NN 113/2022, so the range ends at **125.ho**. The import special arrangement is arts 125.hl to 125.ho.

---

## A. `src/others.js` → `HR` (std profile)

| row | id | key | verdict | type | quote I found [gloss] |
|---|---|---|---|---|---|
| 1 | HR-65 | `standardRate` (25%) | **CLEARED** | O | N39/22 art. 38(1): „PDV se obračunava i plaća po stopi od 25%.“ [VAT is charged at 25%]; TEDB: STANDARD 25.0; PU-PDV: „Porezne stope PDV-a: 0% 5%, 13% i 25% Zakon o PDV-u - članak 38.“ |
| 2 | HR-66 | `b2b.status` | **CLEARED** | O | PU-Vodič: „Hrvatski porezni sustav od 1. siječnja 2026. prelazi na digitalno izvještavanje uz obvezno izdavanje i zaprimanje eRačuna i fiskalizaciju.“ … „Porezna uprava provodi unakrsnu provjeru podataka u realnom vremenu.“ [from 1 Jan 2026: mandatory e-invoicing and fiscalisation; real-time cross-checks]. "Domestic": PU-8047 (scope quote above). |
| 3 | HR-67 | `b2b.details[0]` | **CLEARED WITH EDIT** | O | ZF art. 38(1) points 1 to 3 and art. 2(1) point 24 (scope above); PU-8048: „Porezni obveznik koji je upisan u registar obveznika PDV-a, a nema sjedište, prebivalište ili uobičajeno boravište u Republici Hrvatskoj, nije u obvezi izdavanja eRačuna … kao ni zaprimanja eRačuna“ [a VAT-registered taxpayer without a seat in Croatia need not issue or receive e-invoices]; PU-Vodič, phase one and phase two (row 15). |
| 4 | HR-68 | `b2b.details[1]` | **CLEARED WITH EDIT** | O | ZF art. 37(1): „Razmjena eRačuna obavlja se putem pristupnih točaka.“ [exchange through access points]; art. 2(1)(25): „pristupna točka je porezni obveznik ili informacijski posrednik koji ispunjava sve tehničke uvjete…“ [an access point is a taxpayer or intermediary that meets all technical conditions]; art. 48(3): issuer „u trenutku izdavanja eRačuna“ [at the moment of issue]; art. 48(4): recipient „najkasnije pet radnih dana od primitka eRačuna“ [within five working days of receipt]; art. 55(1): MIKROeRAČUN only for those who „nisu upisani u registar obveznika PDV-a … i nisu obveznici … kao javni naručitelji“ [are not VAT-registered and are not public contracting authorities]. |
| 5 | HR-69 | `b2b.details[2]` | **CLEARED** | O | ZF art. 42(2): „…povezati s ispravnom klasifikacijskom oznakom iz KPD-a i iskazati je u eRačunu šesteroznamenkastom brojčanom oznakom.“ [each line linked to the correct KPD code, shown as six digits] |
| 6 | HR-70 | `b2b.details[3]` | **CLEARED** (S→O) | O | ZF art. 56(1): „Korištenje aplikacije MIKROeRAČUN se ne naplaćuje.“ [free of charge]; ZF art. 80 (row 15); PU-9013: „Od 20. listopada 2026. godine u besplatnoj aplikaciji MIKROeRAČUN Porezna uprava omogućuje novu funkcionalnost izdavanja i fiskalizacije izdanih eRačuna … zakonsku obvezu izdavanja eRačuna koja počinje 1. siječnja 2027. godine.“ [from 20 Oct 2026 the free app supports issuing; the legal obligation to issue starts 1 Jan 2027] |
| 7 | HR-71 | `b2b.formats` | **CLEARED WITH EDIT** (CII removed) | O | ZF art. 2(1)(9): „EU norma je EU norma 16931-1:2017, kao i Tehnička specifikacija osnovne uporabe eRačuna s proširenjima koju izdaje Porezna uprava…“ [EN 16931-1:2017 plus the Tax Administration's specification with extensions]; art. 36: „Svaki eRačun mora biti u skladu s EU normom.“; PU-8048: „Sustav Fiskalizacije 2.0 i razmjene eRačuna temelji se na strukturiranim XML/UBL porukama“ [based on structured XML/UBL messages]; PR-eR art. 6(2): „…može koristiti validaciju UBL računa koja je objavljena na istom Portalu“ [may use the published UBL invoice validation]. No official B2B text mentioning CII was found. |
| 8 | HR-72 | `b2b.channel` | **CLEARED WITH EDIT** | O | as row 4; PU-MIKRO: „besplatna aplikacija Porezne uprave u kojoj je Porezna uprava pristupna točka odnosno informacijski posrednik“ [free app in which the Tax Administration is the access point]; PR-eR art. 7(1): „Razmjena eRačuna obavlja se putem pristupnih točaka koje moraju koristiti AS4 protokol“ [access points must use AS4] |
| 9 | HR-73 | `b2c.status` | **CLEARED** | O | EC-HR: "B2C mandate: There is no business-to-consumer (B2C) mandate" |
| 10 | HR-74 | `b2c.details[0]` | **CLEARED** | O | PU-B2C: „Fiskalizacija računa u krajnjoj potrošnji od 1. siječnja 2026. proširuje se na sve oblike plaćanja odnosno provodi se neovisno od načina plaćanja.“ [from 1 Jan 2026, receipt fiscalisation covers all payment methods] |
| 11 | HR-75 | `b2g.status` | **CLEARED** | O | JN art. 16: „…te članka 7. ovoga Zakona koji stupa na snagu 1. srpnja 2019.“ (art. 7: „Izdavatelji elektroničkih računa obvezni su izdavati i slati elektroničke račune … sukladno europskoj normi.“) [art. 7, the duty to issue e-invoices to the European standard, in force 1 July 2019]; EC-HR: "since 1 July 2019, all suppliers must issue structured eInvoices when providing goods or services to public sector entities" |
| 12 | HR-76 | `b2g.formats` | **CLEARED** | O | JN: „…moraju biti u skladu s europskom normom…“; EC-HR: "Croatia has a national Core Invoice Usage Specification (CIUS) … It applies to both UBL and CII"; "supports two technical formats—UBL 2.1 and CII". Optional addition: "in UBL 2.1 or CII". |
| 13 | HR-77 | `b2g.channel` | **CLEARED WITH EDIT** | O | JN art. 6(2): „Javni naručitelji obvezni su usluge informacijskog posredništva zaprimanja i slanja elektroničkih računa povjeriti Financijskoj agenciji (FINA).“ [public buyers must use FINA]; art. 3: FINA's central platform „na čiju su se centralnu platformu za razmjenu eRačuna dužni povezati ostali informacijski posrednici“ [to which the other intermediaries must connect]; EC-HR: "Servis eRačun za državu, managed by the Financial Agency (FINA). Service providers must connect to this platform directly or via certified intermediaries." |
| 14 | HR-78 | `timeline[0]` | **CLEARED** | O | as row 11 |
| 15 | HR-79 | `timeline[1]` | **CLEARED** | O | PU-Vodič: „Prva faza počinje 1. siječnja 2026. godine obvezom izdavanja i zaprimanja eRačuna za sve porezne obveznike u sustavu PDV-a i obvezom zaprimanja eRačuna za porezne obveznike koji nisu u sustavu PDV-a.“ [phase one, from 1 Jan 2026: VAT taxpayers issue and receive; others receive] |
| 16 | HR-80 | `timeline[2]` | **CLEARED** (S→O) | O | ZF art. 80: „…te članka 38. stavka 1. točaka 2. i 3. i članaka 54. do 56. u dijelu koji se odnosi na izdavanje eRačuna putem aplikacije MIKROeRAČUN koji stupaju na snagu 1. siječnja 2027.“ [issuers outside VAT and MIKROeRAČUN issuing from 1 Jan 2027]; PU-Vodič: „U drugoj fazi od 1. siječnja 2027. obveznici koji tijekom 2026. samo zaprimaju eRačune započinju ih i izdavati.“ [phase two: from 1 Jan 2027, those who only received in 2026 start issuing] |
| 17 | HR-81 | `national[0]` | **CLEARED WITH EDIT** (basis, note, example value) | O | ZF art. 42(2) (row 5); PU-KPD: „KPD oznaka (BT 158) 55.10.00 Obavezan podatak u eRačunu i dostavlja se u fiskalizacijskoj poruci (osim kod predujma i odobrenja)“ [KPD code (BT 158) 55.10.00: required on the e-invoice and in the fiscalisation message, except for advance payments and credit notes]; „Naziv KPD oznake: Usluge hotelskog i sličnog smještaja“ [hotel and similar accommodation services]; „…dužni su od 1. siječnja 2027. godine primjenjivati oznake usklađene s izmjenama i dopunama KPD-a 2025.“ [from 1 Jan 2027, use the amended KPD 2025 codes]. The current example `KPD 31.01.12` appears on no official page I could open, so I replace it with the official example. |
| 18 | HR-82 | `sources[0]` porezna.gov.hr/…/eracun | **CLEARED** (S-q, link only) | S | I could not open the target (the egress proxy refused porezna.gov.hr). PU-8048 (opened) carries the exact `href="https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun"` with the text „Tehničkom specifikacijom osnovne uporabe eRačuna s proširenjima, dostupnom na portalu Fiskalizacije, u dijelu eRačun“ [the technical specification, available on the Fiscalisation portal, eRačun section]. This confirms only the address and title, not the page's content. |
| 19 | HR-83 | `sources[1]` Fina Peppol page | **REJECTED** (not cleared; stays not yet checked) | – | The egress proxy refused www.fina.hr. No official page I opened links to this exact URL. EC-HR links instead to `https://www.fina.hr/eng/public-services/e-invoice/sending-einvoices-through-peppol-network` (not opened) and says "The platform is also integrated with Peppol". |
| 20 | HR-84 | `sources[2]` EC page | **CLEARED** (S→O) | O | Opened: "last updated … Oct 19, 2026". Caveat: the page still says "Croatia does not currently operate a real-time VAT reporting system", against its own text "A mandatory B2B requirement began on 1 January 2026". |
| 21 | HR-85 | `sources[3]` Fonoa (vendor) | **CLEARED WITH EDIT** (replace) | O | Replace with ZF on Narodne novine (opened). |
| 22 | HR-86 | `sources[4]` VATupdate (vendor) | **CLEARED WITH EDIT** (replace) | O | Replace with PU-8048 (opened). Optional extra: PU-MIKRO. |

**Paste-ready text (`src/others.js`, HR):**

- `b2b.details[0]`: `'Businesses established in Croatia that are registered for VAT must issue and receive e-invoices for domestic transactions. Croatian businesses and public bodies outside the VAT system have had to receive them since 1 January 2026 and must issue them from 1 January 2027. Businesses registered for VAT in Croatia without a seat, domicile or habitual residence there are not covered.'`
- `b2b.details[1]`: `'Invoices are exchanged between access points: the business itself or an information intermediary that meets the technical conditions. Businesses outside the VAT system may use the Tax Administration’s free MIKROeRAČUN app. Both parties report (fiscalise) the invoice data to the tax administration: the issuer when issuing, the recipient within five working days of receipt.'`
- `b2b.formats`: `['EN 16931 with the Tax Administration’s technical specification and extensions (HR CIUS), in UBL XML']`
- `b2b.channel`: `'Access points over AS4 (the business itself or an information intermediary); the Tax Administration’s free MIKROeRAČUN app for issuers and recipients outside the VAT system'`
- `b2g.channel`: `'FINA’s central platform (Servis eRačun za državu), directly or through information intermediaries connected to it'`
- `national[0]`: `{ label: 'Product classification code (KPD) on each line', value: 'KPD 55.10.00', bt: 'BT-158', basis: 'Fiscalization Act (NN 89/25), art. 42(2)', note: 'Mandatory on every line of a Croatian e-invoice: a six-digit KPD 2025 code (not required on advance-payment invoices or credit notes). The amended KPD 2025 codes apply from 1 January 2027.', structuredOnly: true }`
- `sources[3]`: `{ title: 'Zakon o fiskalizaciji, NN 89/2025 (Narodne novine)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', type: 'O' }`
- `sources[4]`: `{ title: 'Izdavatelji i primatelji eRačuna (Porezna uprava Q&A)', url: 'https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048', type: 'O' }`
- `sources[1]` (Fina): leave unchanged and not yet checked.

**Records for `src/verified.js` (HR), all with `checked: '2026-11-30'`:**

```js
// CV-HR (docs/country-verify/hr-verified.md)
const CV_HR = '2026-11-30';
const cvhr = (type, url, row) => ({ type, url, checked: CV_HR, ref: `CV-HR row ${row}` });
const PU = 'https://porezna-uprava.gov.hr/hr/';
const ZF = 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html';
const JN = 'https://narodne-novine.nn.hr/clanci/sluzbeni/2018_10_94_1817.html';
const ECHR = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108879/eInvoicing+in+Croatia';
HR: {
  'b2b.status':     cvhr('O', `${PU}vodic-kroz-fiskalizaciju-2-0-8151/8151`, 2),
  'b2b.details[0]': cvhr('O', `${PU}izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048`, 3), // with the edit
  'b2b.details[1]': cvhr('O', ZF, 4),                                   // with the edit
  'b2b.details[2]': cvhr('O', ZF, 5),
  'b2b.details[3]': cvhr('O', `${PU}izdavanje-eracuna/9013`, 6),
  'b2b.formats':    cvhr('O', ZF, 7),                                   // with the edit
  'b2b.channel':    cvhr('O', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2026_01_11_88.html', 8), // with the edit
  'b2c.status':     cvhr('O', ECHR, 9),
  'b2c.details[0]': cvhr('O', `${PU}fiskalizacija-racuna-u-krajnjoj-potrosnji-b2c-poslovanje/8033`, 10),
  'b2g.status':     cvhr('O', JN, 11),
  'b2g.formats':    cvhr('O', ECHR, 12),
  'b2g.channel':    cvhr('O', JN, 13),                                  // with the edit
  'timeline[0]':    cvhr('O', JN, 14),
  'timeline[1]':    cvhr('O', `${PU}vodic-kroz-fiskalizaciju-2-0-8151/8151`, 15),
  'timeline[2]':    cvhr('O', ZF, 16),
  'national[0]':    cvhr('O', `${PU}klasifikacija-proizvoda-kpd-2025/7718`, 17), // with the edit
  'sources[0]':     cvhr('S', `${PU}izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna/8048`, 18), // link only
  'sources[2]':     cvhr('O', ECHR, 20),
}
// standardRate: RATE_RECORD (TEDB) also holds; CV-HR row 1 adds the national-law source N39/22 art. 38(1).
```

## B. `src/timeline.js` → `hr-2026`

| row | id | verdict | type | quote |
|---|---|---|---|---|
| 23 | HR-766 | **CLEARED** | O | as rows 15 and 16 (PU-Vodič; ZF art. 80). Optional, more precise `text`: `'Issuing and receiving e-invoices became mandatory for VAT-registered businesses established in Croatia on 1 January 2026. Other Croatian businesses have had to receive them since then and must issue them from 1 January 2027.'` Optional: the `source` URL is on porezna.gov.hr, which I could not open. An opened alternative is `{ label: 'Porezna uprava: Vodič kroz Fiskalizaciju 2.0', url: 'https://porezna-uprava.gov.hr/hr/vodic-kroz-fiskalizaciju-2-0-8151/8151', type: 'O', conf: 'high' }`. Record ref: CV-HR row 23. |

## C. `src/legal.js` → `hr` (MS2)

| row | id | key | verdict | type | URL | quote [gloss] |
|---|---|---|---|---|---|---|
| 24 | HR-919 | `main` + `lastAmendment` | **CLEARED WITH EDIT** | O | PDV13; PU-PDV; N48/26; NN search | PU-PDV: „Zakon o porezu na dodanu vrijednost (NN 73/13, 148/13,143/14, 115/16, 106/18, 121/19, 138/20, 39/22, 113/22, 33/23 i 114/23, 35/24,152/24, 52/25, 151/25, 32/26 i 48/26)“. N48/26 cites the same list with „99/13. – Rješenje Ustavnog suda … 153/13. – Rješenje Ustavnog suda“ [99/13 and 153/13 are Constitutional Court decisions], and gives „Datum tiskanog izdanja: 8.5.2026.“ The NN title search lists exactly these 16 amending laws after 2013. The latest is „Zakon o dopuni Zakona o porezu na dodanu vrijednost“, NN 48/2026. The search shows no amendment to Zakon o fiskalizaciji (NN 89/2025). |
| 25 | HR-920 | `content` art. 79 | **CLEARED** | O | PDV13 | „Članak 79. (1) Račun mora sadržavati sljedeće podatke:“ [art. 79(1): an invoice must contain the following details] |
| 26 | HR-921 | `deadline` | **CLEARED WITH EDIT** (paragraph renumbered) | O | PDV13 + N39/22 | PDV13 art. 78 (then para. 4): „Račun se mora izdati najkasnije petnaestog dana u mjesecu nakon mjeseca u kojem je nastao oporezivi događaj za isporuke dobara obavljene u skladu s uvjetima utvrđenim člankom 41. stavkom 1. … ili isporuke usluga za koje je primatelj obvezan platiti PDV u skladu s člankom 196. Direktive Vijeća 2006/112/EZ.“ [no later than the 15th of the month after the chargeable event, for exempt intra-EU supplies of goods and Art. 196 reverse-charge services]; N39/22: „Stavak 2. briše se. … Dosadašnji stavci 4. do 9. postaju stavci 3. do 8.“ [para. 2 deleted; paras 4 to 9 renumbered 3 to 8] |
| 27 | HR-922 | `simplified` | **CLEARED WITH EDIT** (as proposed) | O | N152/24 | „Porezni obveznik može izdati pojednostavnjeni račun u slučaju kada iznos računa nije veći od 100,00 eura, kada je izdani račun isprava koja se smatra računom u skladu s člankom 78. stavkom 7. ovoga Zakona ili kada primjenjuje posebni postupak oporezivanja za male porezne obveznike iz članka 90. ovoga Zakona.“ [simplified invoice up to EUR 100, for documents treated as invoices, or under the small-business scheme]; „stupa na snagu 1. siječnja 2025.“ [in force 1 Jan 2025] |
| 28 | HR-923 | `retention` | **CLEARED WITH EDIT** (as proposed) | O | PDV13 art. 82 (no amendment found); ZF art. 35 | art. 82(4): „…čuvati u rokovima propisanima Općim poreznim zakonom. To se odnosi i na račune izdane i primljene elektroničkim putem.“ [keep for the periods of the General Tax Act, electronic invoices included]; (5): „…mora se čuvati 10 godina od isteka godine na koju se odnosi.“ [real estate: 10 years]; ZF art. 35(1): „Porezni obveznik čuva izdane i zaprimljene eRačune u izvornom obliku u roku od šest godina od isteka godine u kojoj su eRačuni izdani…“ [e-invoices kept in their original form for six years] |
| 29 | HR-924 | `einvoice` | **CLEARED** | O | ZF | art. 48(4) (row 4); art. 80: „…članaka 33. do 43., … članaka 47. do 57. … koji stupaju na snagu 1. siječnja 2026.“ [arts 33 to 43 and 47 to 57 in force 1 Jan 2026] and the 2027 clause (row 16) |
| 30 | HR-925 | `reverse` | **CLEARED WITH EDIT** (as proposed) | O | PDV13 art. 75; N148/13; N115/16; N106/18 | art. 75(3) a) to e) (construction services; used material and waste; opted real estate; real estate sold in enforcement; emission allowances); N115/16 added f) (Art. 199b quick-reaction power); N106/18 added „g) isporuke betonskog čelika i željeza te proizvoda od betonskog čelika i željeza (armatura).“ [reinforcing steel]; N106/18 to para. 2: „iza riječi: »boravište« dodaju se riječi: »i nije registriran za potrebe PDV-a«“ [adds "and is not registered for VAT"] |
| 31 | HR-926 | `rates` | **CLEARED WITH EDIT** (adds paras 4 and 5) | O | N39/22; N113/22; N152/24; N32/26; N48/26; TEDB | (1) 25%; (2) 5%; (3) 13% (N39/22). N113/22: „(6) PDV se obračunava i plaća po stopi od 0% na isporuku i ugradnju solarnih ploča…“ [0% on supply and installation of solar panels]; N113/22 para. (5): heating and firewood, pellets, briquettes and wood chips at 5%; N32/26: paras 4 and 5 extended „31. ožujka 2027.“; N48/26 art. 38.a: „…uredbom propisati visinu stope PDV-a na energente koji podliježu trošarinama…“ [the Government may set the VAT rate on excise energy products by decree]. TEDB agrees: natural gas, district heating and firewood at 5% "until March 31, 2027". |
| 32 | HR-927 | `oss` | **CLEARED WITH EDIT** (end of range) | O | N138/20; N113/22; PU-OSS | N138/20: „6.2. … porezni obveznici bez sjedišta unutar Europske unije“ (arts 119 to 125); „6.3. … prodaju dobara na daljinu unutar Europske unije …“ (125.a to 125.h); „Iza članka 125.h dodaju se … članci 125.ha do 125.hp“; „6.4.“ (125.ha to 125.hk); „6.5. Posebni postupak za prijavu i plaćanje PDV-a na uvoz“ (125.hl to 125.ho); commencement „članaka 17. do 33. … stupaju na snagu 1. srpnja 2021.“; N113/22: „Članak 125.hp briše se.“ |
| 33 | HR-928 | `smallbiz` | **CLEARED WITH EDIT** | O | N152/24 | „(1) Porezni obveznik sa sjedištem, prebivalištem ili uobičajenim boravištem u tuzemstvu, čiji godišnji promet u tuzemstvu nije bio veći od 60.000,00 eura oslobođen je plaćanja PDV-a…“ [domestic taxpayer with annual turnover up to EUR 60,000 is exempt]; (2) „a) godišnji promet u Uniji nije bio veći od 100.000,00 eura, b) vrijednost isporuka … u tuzemstvu nije bila veća od 60.000,00 eura.“ [EU turnover up to EUR 100,000 and Croatian supplies up to EUR 60,000]; (6) „…osobni identifikacijski broj (OIB) kojemu se dodaje nastavak »EX«.“ [OIB with the suffix "EX"]; „Iza članka 90. dodaju se … članci 90.a do 90.i“ [arts 90.a to 90.i added after art. 90] |
| 34 | HR-929 | `reporting` | **CLEARED WITH EDIT** (as proposed) | O | ZF | art. 47: „Obvezu fiskalizacije eRačuna izdavatelj eRačuna i primatelj eRačuna dužni su provoditi za svaki izdani i zaprimljeni eRačun.“ [issuer and recipient fiscalise every e-invoice]; art. 51(1): eReporting where an eRačun could not be issued; art. 52(1): the recipient reports rejections „do 20. dana u mjesecu za prethodni mjesec“ [by the 20th, for the previous month]; art. 53(1): the issuer reports payments by the same deadline |
| 35 | HR-930 | `penalties` | **CLEARED WITH EDIT** (as proposed) | O | ZF arts 71 to 73, 80 | art. 71(1): „Novčanom kaznom u iznosu od 3980,00 do 66.360,00 eura kaznit će se pravna osoba: … 3. ako ne izda eRačun i/ili ne zaprima eRačun te ako ne provodi fiskalizaciju izdanog i zaprimljenog eRačuna“ [EUR 3,980 to 66,360 for not issuing, receiving or fiscalising]; art. 72(1): „od 2650,00 do 66.360,00 eura … 9. ne fiskalizira eRačun na propisani način i u propisanim rokovima“ [EUR 2,650 to 66,360 for late or improper fiscalisation]; art. 73(1): „od 1320,00 do 26.540,00 eura … 18. ne povezuje podatke o stavci proizvoda iz eRačuna s ispravnom klasifikacijskom oznakom“ [EUR 1,320 to 26,540 for a missing or wrong KPD link]. All three points are in force from 1.1.2026 (art. 80). |

**Paste-ready `hr` object (`src/legal.js`, MS2).** Use `GV4`, or a new const `CV = '2026-11-30'`.

```js
main: { title: 'Zakon o porezu na dodanu vrijednost (VAT Act), NN 73/2013, as amended (NN 148/2013, 143/2014, 115/2016, 106/2018, 121/2019, 138/2020, 39/2022, 113/2022, 33/2023, 114/2023, 35/2024, 152/2024, 52/2025, 151/2025, 32/2026 and 48/2026; 99/2013 and 153/2013 are Constitutional Court decisions)', cite: 'NN 73/2013', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', type: O, note: 'Original 2013 text; Narodne novine publishes no consolidated version. The Tax Administration lists the amendments at porezna-uprava.gov.hr/hr/porez-na-doda-nu-vrijednost/4579.', checked: GV4 },
lastAmendment: { text: 'Zakon o dopuni Zakona o porezu na dodanu vrijednost, NN 48/2026 (8 May 2026)', checked: GV4 },
// optional extra rule (O): { title: 'Pravilnik o eRačunu', cite: 'NN 11/2026', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2026_01_11_88.html', type: O, checked: GV4 },
topics: {
  content:    { art: 'art. 79', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', checked: GV4, checkType: 'O' },
  deadline:   { art: 'art. 78(3) (paragraph 4 before renumbering by NN 39/2022): no later than the 15th day of the month after the month of the chargeable event, for exempt intra-EU supplies of goods (art. 41(1)) and for services where the customer pays the VAT under Art. 196 of the VAT Directive', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html', checked: GV4, checkType: 'O' },
  simplified: { art: 'art. 79(12) (as amended by NN 152/2024, from 1 January 2025): simplified invoice allowed up to EUR 100, for documents treated as invoices under art. 78(7), or under the small business scheme (art. 90)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_152_2508.html', checked: GV4, checkType: 'O' },
  retention:  { art: 'VAT Act art. 82(4) and (5): keep invoices for the periods set by the General Tax Act (10 years for real-estate documents); Zakon o fiskalizaciji NN 89/2025, art. 35(1): issued and received eRačuni kept in original form for 6 years from the end of the year of issue', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
  einvoice:   { /* unchanged, cleared */ },
  reverse:    { art: 'art. 75(2) (supplier not established and not VAT-registered in Croatia) and art. 75(3) (domestic reverse charge: construction services, waste and scrap, opted real estate, real estate sold in enforcement, emission allowances, reinforcing steel and other listed supplies)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html', checked: GV4, checkType: 'O' },
  rates:      { art: 'art. 38 (text of NN 39/2022, amended by NN 113/2022, 33/2023, 35/2024, 152/2024, 52/2025 and 32/2026): 25% standard; 13% and 5% reduced (paragraphs 3 and 2); temporary 5% on natural gas, district heating and firewood until 31 March 2027 (paragraphs 4 and 5); 0% on supply and installation of solar panels (paragraph 6); art. 38.a (NN 48/2026): the Government may set the rate on excise energy products by decree', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html', checked: GV4, checkType: 'O' },
  oss:        { art: 'arts. 118 to 125.ho (special schemes): non-Union scheme arts. 119 to 125; Union scheme arts. 125.a to 125.h; import scheme arts. 125.ha to 125.hk; special arrangement for import VAT arts. 125.hl to 125.ho (art. 125.hp deleted by NN 113/2022). In force 1 July 2021 (NN 138/2020)', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2020_12_138_2626.html', checked: GV4, checkType: 'O' },
  smallbiz:   { art: 'art. 90 (replaced by NN 152/2024, from 1 January 2025): exemption for taxpayers established in Croatia with annual domestic turnover up to EUR 60,000; a taxpayer established in another member state may use it if its EU turnover is up to EUR 100,000 and its Croatian supplies are up to EUR 60,000 (art. 90(2)); cross-border exemption identification number = OIB + "EX" (art. 90(5) and (6)); procedure in arts. 90.a to 90.i', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_152_2508.html', checked: GV4, checkType: 'O' },
  reporting:  { art: 'Zakon o fiskalizaciji NN 89/2025, arts. 47 to 53: issuer and recipient fiscalise every eRačun (issuer when issuing, recipient within 5 working days); eReporting of supplies where no eRačun could be issued (art. 51); rejections (recipient, art. 52) and payments (issuer, art. 53) reported by the 20th of the following month. In force 1 January 2026', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
  penalties:  { art: 'Zakon o fiskalizaciji NN 89/2025, arts. 71 to 73: a legal person that does not issue, receive or fiscalise an eRačun is fined EUR 3,980 to 66,360 (art. 71(1)(3)); late or incorrect fiscalisation of an eRačun, EUR 2,650 to 66,360 (art. 72(1)(9)); a missing or wrong KPD code, EUR 1,320 to 26,540 (art. 73(1)(18)). VAT Act penalty articles not yet checked', url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html', checked: GV4, checkType: 'O' },
}
```

Each row's verification ref is "CV-HR row n", using the row numbers above (24 to 35).

## D. `src/oss.js` → `PORTALS.HR`

| row | id | verdict | type | quote |
|---|---|---|---|---|
| 36 | HR-1179 | **CLEARED** | O | HTTP 200; `<title>Oporezivanje usluga obavljenih osobama koje nisu porezni obveznici i prodaje dobara na daljinu - Porezna uprava`; „Od 1. srpnja 2021. primjena MOSS-a proširuje se na sve usluge … i na prodaju dobara na daljinu te MOSS postaje OSS (eng. One Stop Shop).“ [from 1 July 2021 MOSS became OSS]. Record: `{ type: 'O', url: 'https://porezna-uprava.gov.hr/hr/pdvoss/4693', checked: '2026-11-30', ref: 'CV-HR row 36' }`, and `PORTAL_CHECK.HR = 'O'`. |

## E. `src/products.js` → `CELLS[*].HR`

Basis: VAT Act art. 38 as replaced by N39/22 (opened; paras 1 to 3 changed since only by N152/24 for (3)(i)) and the TEDB Croatia result (opened through the API, REDUCED list with 23 entries). Source for each cell: `https://narodne-novine.nn.hr/clanci/sluzbeni/2022_03_39_478.html`, type O. Ref: "CV-HR row n". `classify()` today labels cleared cells `GV4-6`. The COO decides how the HR cells get their own ref.

| row | id | cell | verdict | quote |
|---|---|---|---|---|
| 37 | HR-1239 | `food.HR` | **CLEARED WITH EDIT** | (2) „a) sve vrste kruha, b) sve vrste mlijeka … i) dječju hranu … j) jestiva ulja i masti … l) … svježeg ili rashlađenog mesa … o) … svježe ili rashlađene ribe … r) … svježeg ili rashlađenog povrća … s) … svježeg i suhog voća … t) … svježih jaja“; TEDB: food items at 5.0 only. Cell: `{ rate: null, basis: '', note: 'The item decides: bread, milk, fresh meat and fish, fresh vegetables and fruit, eggs, edible oils and fats, and baby food are taxed at 5%. Food not on the reduced-rate lists of art. 38 falls under the standard 25% (art. 38(1)).' }` |
| 38 | HR-1240 | `restaurant.HR` | **CLEARED WITH EDIT** (note verified) | (3)(l) „pripremanje i usluživanje jela i slastica u ugostiteljskom objektu i izvan ugostiteljskog objekta prema posebnom propisu.“ [preparing and serving food and desserts]; TEDB 13.0 "Preparation and serving of food and desserts". Cell: `{ rate: 13, basis: REDUCED, note: 'Covers preparing and serving food and desserts; drinks are not named in the reduced-rate point.' }`. The note repeats the text of the law, so it is checked. |
| 39 | HR-1241 | `books.HR` | **CLEARED WITH EDIT** (as proposed) | (2)(c) „knjige stručnog, znanstvenog, umjetničkog, kulturnog i obrazovnog sadržaja, udžbenike … osim onih koje u cijelosti ili većim dijelom sadrže oglase … videozapisa ili glazbenog sadržaja“ [books with professional, scientific, artistic, cultural or educational content, and textbooks, except advertising, video or music]; TEDB 5.0. Cell as the researcher proposed (rate 5, REDUCED, note). |
| 40 | HR-1242 | `medicines.HR` | **CLEARED WITH EDIT** (as proposed) | (2)(d) „lijekove koji imaju odobrenje nadležnog tijela za lijekove i medicinske proizvode“ [medicines approved by the competent authority]; TEDB 5.0. `{ rate: 5, basis: REDUCED, note: 'Medicines approved by the competent authority.' }` |
| 41 | HR-1243 | `air.HR` | **Proposed 25% REJECTED; CLEARED WITH EDIT as a fact-only cell** | Paragraphs (2), (3) and (6) of art. 38 contain no passenger transport, and the TEDB REDUCED list for HR has no transport category. **PDV13 art. 43(2)** (no amendment found): „Plaćanja PDV-a oslobođena je usluga međunarodnog prijevoza putnika, osim cestovnog i željezničkog prijevoza.“ [international passenger transport is exempt, except road and rail]. 25% for domestic flights follows only from absence, so I do not clear it as a rate. Cell: `{ rate: null, basis: '', note: 'Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). International passenger transport by air is exempt (art. 43(2)).' }` |
| 42 | HR-1244 | `transport.HR` | **Proposed 25% REJECTED; CLEARED WITH EDIT as a fact-only cell** | as row 41. Cell: `{ rate: null, basis: '', note: 'Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). International passenger transport is exempt, except by road and rail (art. 43(2)), so international ferry journeys are exempt.' }` |
| 43 | HR-1245 | `accommodation.HR` | **CLEARED WITH EDIT** (as proposed) | (3)(a) „usluge smještaja ili smještaja s doručkom, polupansiona ili punog pansiona u hotelima ili objektima slične namjene, uključujući smještaj za vrijeme odmora, iznajmljivanje prostora u kampovima…“ [accommodation in hotels and similar, including holiday accommodation and campsites]; TEDB 13.0. `{ rate: 13, basis: REDUCED }` |
| 44 | HR-1246 | `culture.HR` | **CLEARED WITH EDIT** (as proposed) | (2)(f) „kinoulaznice, ulaznice za koncerte, sportska događanja i kulturna događanja, osim onih iz članka 39. stavka 1. točke n) ovoga Zakona“ [cinema, concert, sports and cultural event tickets, except those under art. 39(1)(n)]; PDV13 art. 39(1)(n) „usluge u kulturi … koje obavljaju ustanove u kulturi, tijela s javnim ovlastima ili druge pravne osobe u kulturi“ [cultural services of cultural institutions and public bodies] (only point (c) of art. 39(1) has been amended); TEDB 5.0 for cinema, concerts, cultural and sporting events. Cell as the researcher proposed. |

---

## Count

HR verified: 43 cleared (42 O, 1 S), 26 cleared with edit, 1 rejected, 0 still not yet checked.

(The 43 cleared include the 26 cleared with edit. Plain CLEARED: 17 (16 O, 1 S, HR-82 link only). REJECTED: HR-83 (Fina Peppol URL). For HR-1243 and HR-1244, the researcher's 25% rate is rejected. Only a fact-only cell with rate `null` is cleared.)

## Blocked hosts (not worked around)

- `porezna.gov.hr`: refused by this session's egress proxy (connect_rejected 403). It holds the technical specification (CII question) and the HR-82 page.
- `www.fina.hr`: refused by the egress proxy (connect_rejected 403). It holds HR-83.

## Still open (outside the cleared text)

1. HR-83: open the Fina Peppol page, or switch to the Fina URL that EC-HR links to (not opened).
2. CII for B2B: needs the technical specification on porezna.gov.hr.
3. The VAT Act's own penalty articles (130 and 131; 131(1)(10) amended by NN 151/2025) are not checked.
4. Domestic passenger transport rate: if the COO wants a number, it needs an official statement (for example the Pravilnik o PDV-u or a Tax Administration page), not an inference from absence.
