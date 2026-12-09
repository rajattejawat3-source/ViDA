# CZ Czechia: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for CZ. I shared no notes with the researcher and did not read the researcher's saved copies (`cz/*.txt`, `cz/tedb.json`, `cz/vida.html`).
Input:
- `docs/country-verify/cz-research.md` (35 ledger items, finished 9 December 2026).
- The 37 CZ items in `docs/verification-ledger.json`. 35 are S or L and in scope. CZ-99 (standard rate) and CZ-105 (b2g.status) are O and out of scope; I re-read them in passing (section I).
- The current text in `src/others.js` (`CZ`, which uses the shared `receiveOnly()` for b2g), `src/legal.js` (`cz`: main with `url: null`, `checked: null`; topics content, deadline, simplified only), `src/oss.js` (PORTALS.CZ; no PORTAL_CHECK.CZ), `src/products.js` (six CZ cells with PR-A records; no books or air cell) and `src/verified.js` (ITEMS.CZ, RECORDS.CZ `b2g.status` GV4-1 row 10 and `simplified` GV4-7, STATUS_CHECKED.CZ '2026-11-29', no STATUS_TYPE.CZ). CZ has no entries in `src/timeline.js` or `src/checklists.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 35). Records use `ref: 'CV-CZ row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/czv/`).
- For TEDB I sent my own POST to `tedb/rest-api/vatSearch`. I took the request shape from the site's current front-end script (`chunk-EB73DZGA.js`) and the country id from `rest-api/configurations` ("id": 5, "name": "Czechia"); I downloaded both myself.
- **Blocked hosts.** I tried each Czech government host once. The proxy refused the connection (`CONNECT` 403, curl code 000) for e-sbirka.gov.cz, financnisprava.gov.cz, www.financnisprava.gov.cz, mfcr.cz, www.mfcr.cz, mf.gov.cz, eet.gov.cz, www.mvcr.cz, www.psp.cz, www.senat.cz, portal.gov.cz, nen.nipez.cz, vat-one-stop-shop.ec.europa.eu and the non-official www.zakonyprolidi.cz. eur-lex.europa.eu answered HTTP 202 (challenge page); I stopped there. I did not change the user agent, use another fetcher or call any internal service on these hosts. For them I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q: a quoted fragment of the official page, or an exact-phrase query that returns it) or on two independent official extracts that agree (S-p, medium). Under the house rules **e-sbirka.gov.cz and zakonyprolidi.cz are leads only**, so no row rests on them; official S sources are financnisprava.gov.cz (and the same files under financnisprava.cz), mfcr.cz and eet.gov.cz. Vendor, adviser and press pages (lookuptax, podnikatel.cz, pohoda, money.cz, dauc.cz, epravo.cz, businessinfo.cz, Thomson Reuters, Forvis Mazars, Sovos, vatupdate, infinite-it, fonoa) were leads only.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| CZ_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108881/eInvoicing+in+Czech+Republic | 200 (166 KB). Title "eInvoicing in Czech Republic"; "last updated by Karen GRAY on … Oct 19, 2026"; footer "NO VERIFICATION / Last updated: Oct 19, 2026 19:50". No mention of Peppol. |
| CZ_EC25 | https://ec.europa.eu/digital-building-blocks/sites/pages/viewpage.action?pageId=905219569 | 200 (163 KB). Title "eInvoicing in Czech Republic"; footer "NO VERIFICATION / Last updated: Aug 14, 2025 17:39". Older text: platform NEN. No mention of Peppol. |
| CZ_CFS | https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet | 200 (95 KB). Title "2025 Czechia (2025 eInvoicing Country Sheet) - eInvoicing Country Fact sheets"; "Last updated: Aug 14, 2025 17:12". Operating model: NEN. No mention of Peppol. |
| VIDA | https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en | 200 (114 KB). ViDA dates. |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (Czechia, id 5, dateFrom and dateTo 2026/12/09); page https://ec.europa.eu/taxation_customs/tedb/#/vat-search | 200, 59 KB, 2 result groups (STANDARD 1 row, REDUCED 21 rows). **Every CZ row has `situationOn` 2026/07/01.** Two REDUCED rows carry key "Exempted" (0.0): books; cross-border passenger transport. |

Search extracts (type S; the hosts refuse the proxy). "Exact" means an exact-phrase query returned that official page; quoted text is the extract's own wording.

| Tag | URL | What the extract gives |
|---|---|---|
| GFR13 | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF (also at financnisprava.cz) | **Exact** "Daňový doklad může mít listinnou nebo elektronickou podobu" and **exact** "Daňové doklady se uchovávají po dobu 10 let od konce zdaňovacího období" both return it. Quoted: "Obecně platí, že daňový doklad musí být vystaven do 15 dnů ode dne, kdy vznikla povinnost přiznat daň nebo přiznat uskutečnění plnění"; "Odlišná lhůta pro vystavení daňového dokladu je stanovena pro případy uvedené v ustanovení § 28 odst. 4 zákona o DPH"; "tato lhůta činí 15 dnů, ale od konce kalendářního měsíce v němž vyjmenovaná skutečnost nastala"; "Základní náležitosti v zásadě pro všechny daňové doklady jsou vymezeny v ustanovení § 29 zákona o DPH"; "Daňové doklady se budou i nadále uchovávat po dobu 10 let od konce zdaňovacího období, ve kterém se plnění uskutečnilo."; "Pokud uchovatel se sídlem nebo provozovnou v tuzemsku uchovává daňové doklady mimo tuzemsko, je povinen předem oznámit správci daně místo uchovávání daňových dokladů." 2013 guidance. **S-q.** |
| GFR_FAQ | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Fakturace-dotazy_na_web.PDF (title "Nejčastější dotazy k pravidlům fakturace") | Quoted: "Souhlas osoby, pro kterou se plnění uskutečňuje, je nutný pro veškerá použití daňového dokladu v elektronické podobě"; "Souhlas lze udělit jakýmkoliv formálním či neformálním způsobem, přičemž může být udělen i tichý souhlas. Tichým souhlasem se rozumí například zaúčtování daňového dokladu." Two searches; summaries place this under § 26 and retention under § 35. **S-q** (content); section numbers S-p. |
| KH_PRED | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/predbezne-informace-k-vyplneni-kontrolniho-hlaseni.pdf; KH FAQ https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/caste-dotazy-a-odpovedi; Metodická informace KH 1.1.2024 | Quoted: "Za zjednodušený daňový doklad se považuje daňový doklad, na kterém jsou uvedena plnění (v součtu) s celkovou hodnotou do 10.000,- Kč včetně daně (§ 30, § 30a)."; FAQ: "Limit 10.000 Kč včetně daně se posuzuje ve vztahu k plněním uvedeným na jednom dokladu". **S-q.** |
| SAZBY24 | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/Informace_GFR_ke_zmenam_sazeb_DPH_od_1_1_2024.pdf | Two searches (one limited to financnisprava.gov.cz) quote: "Od daně s nárokem na odpočet daně je nově osvobozeno dodání knih a poskytnutí obdobných služeb za podmínek vymezených v § 71i zákona o DPH." Summary: the supplies move from the second reduced rate to exempt with deduction; § 71i(2) covers electronic versions, lending and rental. **S-q.** (My exact-phrase query returned only non-official copies; the quote itself was given twice against this PDF.) |
| PL2025 | https://financnisprava.gov.cz/cs/financni-sprava/novinky/novinky-2025/informace-ke-zmenam-v-platcovstvi-dph-2025; GFŘ PDF https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/11977_25_Informace_ke_zmenam_v_platcovstv2025.pdf | Exact phrase "Pokud přesáhnete v kalendářním roce obrat 2 536 500 Kč" returns the GFŘ PDF. Summaries of both: from 1 January 2025 turnover is counted per calendar year; above CZK 2,000,000 a VAT payer from 1 January of the next year; above CZK 2,536,500 from the day after; only domestic turnover counts; registration application within 10 working days. A separate GFŘ page names § 6 for the 2,000,000 limit (in force since 2023). **S-p.** |
| KH_LAW | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2015Pravni_ramec_KontHlas.pdf ("Vybraná ustanovení zákona č. 360/2014 Sb. § 101c"); "Kdy?" https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/kdy | Quoted: "(1) Plátce, který je právnickou osobou, podává kontrolní hlášení za kalendářní měsíc, a to do 25 dnů po skončení kalendářního měsíce." Summary of "Kdy?": natural persons file within the period for the VAT return. Text of the 2016 version. **S-q.** |
| KH_SANKCE | https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/sankce; Pokyny KH 3.4.2019; Metodická informace KH 27.4.2023 | Summaries of several FS documents agree: § 101h(1) CZK 1,000 (late filing without a request), 10,000, 30,000, 50,000 (not filed even in the substitute period); discretionary up to CZK 500,000 for seriously obstructing tax administration. The 2023 exceptions and the halving rule were cut off. **S-p** for 1,000 / 50,000 / 500,000. |
| RPDP | https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/RPDP_2017.pdf; info_GFR_a_CSU.pdf; page "Informace k § 92a zákona o DPH (novela 2011)"; page "Rozšíření režimu přenesení daňové povinnosti u DPH od 1.7. 2017" | Quoted: "Pro vymezení pojmu stavební nebo montážní práce pro účely aplikace § 92e odst. 3 ZDPH je nutno vycházet z § 92e odst. 1 ZDPH. Jedná se tedy o stavební nebo montážní práce, které … odpovídají číselnému kódu klasifikace produkce CZ-CPA 41 až 43"; "V § 92e se doplňuje odstavec 3" (workers for such work, from 1 July 2017). Summary: the regime applies between payers in Czechia. **S-q** (§ 92e); S-p (§ 92a between payers). |
| OSS_FS | https://financnisprava.gov.cz/cs/mezinarodni-spoluprace/mezinarodni-spoluprace-a-dph/one-stop-shop-oss; registration guide OSS-rezim-EU_Jak-vyplnit-zadost-o-registraci.pdf; Moje daně https://adisspr.mfcr.cz/pmd/epo/oss | Listed at the exact URL, title "One Stop Shop (OSS)", in two searches limited to financnisprava.gov.cz. Summaries: administrator Finanční úřad pro Jihomoravský kraj, Územní pracoviště Brno I; registration and returns electronically through Moje daně; EU, non-EU and import schemes; § 110a et seq. (two summaries; one gives "§ 110a to § 110ze"). **S-p.** |
| MF_EF | https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace (title "Základní informace"; note **www.**) | Quoted: "E-faktura je dle Evropské směrnice 2014/55/EU faktura, která byla vystavena, předána a přijata ve strukturovaném elektronickém formátu"; "2018 – povinnost Ústředních orgánů státní správy a jimi podřízených organizačních složkami státu stanovená Usnesením vlády č. 347/2017 přijímat elektronické faktury". **S-q.** |
| EET2 | eet.gov.cz press releases "Prezident podepsal zákon o EET 2.0. Evidence tržeb startuje 1. ledna 2027", "Zákon o evidenci tržeb byl vyhlášen ve Sbírce zákonů"; financnisprava.gov.cz "Sněmovna schválila EET 2.0 …" | Summaries of official releases agree: Chamber passed the bill on 15 July 2026, overrode the Senate on 9 September, President signed on 17 September 2026; sales records start 1 January 2027 (January 2027 a pilot without enforcement); only contact payments (cash, cards, QR), not bank transfers or invoice payments; no duty to issue receipts. Act number 180/2026 Sb. only in one official summary and non-official pages. **S-p** (start date); used in the Pro section only. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| e-sbirka.gov.cz, www.zakonyprolidi.cz | proxy 403 (also leads only under the house rules) |
| financnisprava.gov.cz, www.financnisprava.gov.cz | proxy 403 |
| mfcr.cz, www.mfcr.cz, mf.gov.cz, eet.gov.cz | proxy 403 |
| www.mvcr.cz, www.psp.cz, www.senat.cz, portal.gov.cz, nen.nipez.cz | proxy 403 |
| vat-one-stop-shop.ec.europa.eu | proxy 403 |
| eur-lex.europa.eu | HTTP 202 challenge; stopped |
| ec.europa.eu (Digital Building Blocks, TEDB), taxation-customs.ec.europa.eu | **work** |

## Focus checks (answers first)

1. **B2G channel: data boxes, not Peppol (CZ-108, CLEARED WITH EDIT, O).** CZ_EC (19 October 2026), status table: "Operating model for B2G eInvoicing … YES / Contracting authorities receive eInvoices on a bilateral basis from their suppliers in mandatory electronic mailboxes - 'Databoxes' - used for communications between companies and the government"; repeated under "Operating model for eInvoicing". The word Peppol appears on none of CZ_EC, CZ_EC25 or CZ_CFS (`grep -ci peppol` = 0 on all three). The 2025 pages name NEN instead (CZ_CFS: "The platform allows for the integration of internal systems used by contracting authorities, enabling the receipt and processing of eInvoices"); CZ_EC keeps NEN only as a procurement platform that accepts the formats ("accepted by public procurement platforms such as Národní elektronický nástroj (NEN) platform"). So the shared text "Peppol or the authority’s portal" is wrong for CZ. I clear `channel: 'Bilateral, mainly through data boxes (datové schránky); no central e-invoicing platform'` and keep NEN out of the channel field (it is the 2025 reading). CZ needs its own b2g object, as HU and MT have, not an edit to `receiveOnly()`.
2. **sources[1] should be replaced (CZ-111, CLEARED WITH EDIT, O).** pageId=905219569 opens (200) but is the August 2025 text that names NEN as the platform. Page 467108881 is the October 2026 text, uses the same address pattern as the other Commission country pages in the guide (`${EC}4671088xx/eInvoicing+in+…`), and is the page CZ_EC above. Replace the URL; title unchanged. Consider listing it first (sources[0] is the August 2025 country sheet); I did not reorder, so the record indexes below match the current order.
3. **Books: exempt with the right to deduct under § 71i (CZ-1257, CLEARED WITH EDIT; 0% O, basis S-q).** TEDB row: key "Exempted", value 0.0, `situationOn` 2026/07/01: "Supply, including on loan by libraries, of books, picture books, drawing or colouring books, brochures, music and maps, including audio recordings of their content (other than those where advertising exceeds 50% of their content, or those that consist wholly or mainly of video content or audible music). It also applies to electronic versions (e-books, etc.)." Periodicals are a separate 12.0 row. TEDB says "Exempted" but not whether deduction is allowed; that rests on SAZBY24 (S-q): "Od daně s nárokem na odpočet daně je nově osvobozeno dodání knih … za podmínek vymezených v § 71i zákona o DPH." The existing constant `ZERO` ('Zero rate (0% with the right to deduct)') fits; no new constant is needed.
4. **Planned B2B mandate dates: none (CZ-100, CLEARED, O).** CZ_EC: "There is no business-to-business (B2B) mandate."; "Next steps / Currently, no next step has been shared." CZ_EC25: "The government has not announced any plans to introduce legislation that makes eInvoicing obligatory." My searches limited to mfcr.cz, financnisprava.gov.cz, vlada.gov.cz and psp.cz found no Czech B2B e-invoicing or e-reporting date. One undated adviser page claims an MF plan for "2026-2027"; not official, not used. The only dated domestic change is **EET 2.0** (sales records for contact payments from 1 January 2027, S-p), which is not e-invoicing. EU dates (VIDA, O): "From 1 July 2030: digital Reporting Requirements measures coming into effect - main impact on businesses making cross border B2B supplies"; "By 1 January 2035: deadline for aligning domestic digital real-time transaction-based reporting obligations with the EU system". The headline stands.
5. **Commission page caveats.** CZ_EC is marked "NO VERIFICATION" and contradicts itself on the monitoring mechanism ("YES" in the table, "No" in the body). Its "above EU thresholds" scope for B2G acceptance is the Commission's reading; MF_EF (S-q) says central government bodies had to accept e-invoices from 2018 under Government Resolution 347/2017. Neither point changes a cleared line.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `CZ`: statuses and simplified

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | CZ-100 | `b2b.status` (+ headline) | **CLEARED** (S→O) | Focus 4. CZ_EC: "Business-to-Business (B2B) mandate … NO"; "There is no business-to-business (B2B) mandate."; "Currently, no next step has been shared." VIDA for 1 July 2030. | O, CZ_EC |
| 2 | CZ-104 | `b2c.status` | **CLEARED** (S→O) | CZ_EC: "Business-to-Consumers (B2C) mandate … NO"; "There is no business-to-consumer (B2C) mandate." | O, CZ_EC |
| 3 | CZ-109 | `simplified` | **CLEARED** (S-q) | KH_PRED: "Za zjednodušený daňový doklad se považuje daňový doklad, na kterém jsou uvedena plnění (v součtu) s celkovou hodnotou do 10.000,- Kč včetně daně (§ 30, § 30a)." The KH FAQ and the 2024 KH methodology agree. Text stands. Replaces the GV4-7 record (e-Sbírka extract, now leads only). | S, KH_PRED |

### B. `src/others.js` → `CZ`: B2B and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 8 | CZ-101 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→S-q; ISDOC O) | `'Paper and electronic tax documents are both valid. An electronic one needs the customer’s consent, which may be given in any form, even tacitly (for example by booking the invoice). The national ISDOC format is used alongside the European standard.'` GFR13 (exact); GFR_FAQ (quoted); CZ_EC25: "In addition to the European standard, Information System Document (ISDOC) is also used nationally." "PDF" and "widely used" are not in any official text I saw; dropped. | S, GFR_FAQ |
| 9 | CZ-102 | `b2b.details[1]` | **CLEARED WITH EDIT** (L→O) | `'Invoice data is reported in the VAT control statement (kontrolní hlášení): monthly, except that natural persons file it with each VAT return, monthly or quarterly. Transactions are listed one by one, except normal-regime invoices below CZK 10,000, which go into a summary; reverse-charge supplies are always listed.'` CZ_EC25: "The reporting frequency is monthly (except for natural persons submitting it with their VAT return, i.e. monthly or quarterly)."; "Information must be reported on a transaction-by-transaction basis, with the exception of transactions in normal VAT regime below CZK 10 000 … which must be reported via an overall summary. Transactions in reverse charge regime must be reported in detail, regardless the threshold." | O, CZ_EC25 |
| 10 | CZ-103 | `b2b.formats` | **CLEARED** (L→O) | `['ISDOC (voluntary)']` stands. CZ_EC25: "ISDOC remains as a national standard."; CZ_EC: B2B "is optional, contingent on mutual business agreements". | O, CZ_EC25 |
| 11 | CZ-106 | `b2g.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Since 1 October 2016 contracting authorities may not reject an e-invoice that complies with EN 16931 (§ 221 of Act No. 134/2016 Coll. on Public Procurement, which transposes Directive 2014/55/EU); the Commission applies this to contracts above the EU thresholds. Suppliers are not obliged to send e-invoices.'` CZ_EC25: "Section 221 of the Act stipulates that public contracting authorities shall not reject any eInvoice issued by an economic operator if it is issued in a format compatible with the European standard on eInvoicing. The Act became effective on 1 October 2016."; CZ_EC: "This rule applies when public authorities pay suppliers … through formal procurement contracts above the thresholds"; "Private suppliers are not legally required to issue eInvoices under EN 16931." The old second sentence ("Individual authorities or contracts may still require one") is on no official page; dropped. | O, CZ_EC |
| 12 | CZ-107 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `['EN 16931 (UBL 2.1 or UN/EDIFACT)', 'ISDOC 5.2 or later']`. CZ_EC25: "The European standard on eInvoicing is fully implemented under EDIFACT and UBL 2.1"; "the format of eInvoices shall be compliant with Directive 2014/55/EU or Information System Document (ISDOC) version 5.2 and higher"; CZ_EC: "UBL 2.1 the national ISDOC standard as well as EDIFACT"; "Czechia does not apply any national Core Invoice Usage Specifications (CIUS)". CII is named on neither Commission page (one FS filing notice accepts it for its own mailbox only); left out. | O, CZ_EC25 |
| 13 | CZ-108 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `'Bilateral, mainly through data boxes (datové schránky); no central e-invoicing platform'`. Focus 1. "No central e-invoicing platform" follows from "on a bilateral basis"; Peppol not named anywhere. | O, CZ_EC |

### C. `src/others.js` → `CZ`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 31 | CZ-110 | `sources[0]` | **CLEARED** (S→O) | Opened, 200; title and date as above. Older than CZ_EC (see focus 2). | O, CZ_CFS |
| 32 | CZ-111 | `sources[1]` | **CLEARED WITH EDIT** (S→O) | Replace the URL: `{ title: 'eInvoicing in Czech Republic (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108881/eInvoicing+in+Czech+Republic', type: 'O' }`. Focus 2. | O, CZ_EC |
| 33 | CZ-112 | `sources[2]` | **CLEARED WITH EDIT** (S-q) | Host refuses the proxy. Listed at the **www.** address with quoted text (MF_EF). Change to `url: 'https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace', type: 'S'`. | S, MF_EF |
| 34 | CZ-113 | `sources[3]` | **CLEARED WITH EDIT** (S-q) | Host refuses the proxy; exact-phrase hits and quotes (GFR13). Change `type: 'O'` to `type: 'S'`. | S, GFR13 |
| 35 | CZ-114 | `sources[4]` (Fonoa) | **CLEARED WITH EDIT** (replace) | Vendor page; replace with `{ title: 'Informace GFŘ ke změnám sazeb DPH od 1. 1. 2024 (books exempt under § 71i)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/Informace_GFR_ke_zmenam_sazeb_DPH_od_1_1_2024.pdf', type: 'S' }` (SAZBY24). | S, SAZBY24 |

Paste-ready CZ block (rows 8, 9, 11 to 13, 32 to 35; other fields unchanged):

```js
  CZ: std({
    vatIdExample: 'CZ12345678', currency: 'CZK', suffix: 's.r.o.', lastReviewed: '2026-12-09',
    simplified: 'A simplified tax document is allowed up to CZK 10,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. No domestic date has been announced before the EU rules of 1 July 2030.', details: ['Paper and electronic tax documents are both valid. An electronic one needs the customer’s consent, which may be given in any form, even tacitly (for example by booking the invoice). The national ISDOC format is used alongside the European standard.', 'Invoice data is reported in the VAT control statement (kontrolní hlášení): monthly, except that natural persons file it with each VAT return, monthly or quarterly. Transactions are listed one by one, except normal-regime invoices below CZK 10,000, which go into a summary; reverse-charge supplies are always listed.'], formats: ['ISDOC (voluntary)'], channel: null },
    b2c: none(),
    // The shared receiveOnly() text is not used for CZ: CV-CZ rows 11 to 13 cleared Czechia-specific wording (data boxes, not Peppol).
    b2g: { ...receiveOnly(), details: ['Since 1 October 2016 contracting authorities may not reject an e-invoice that complies with EN 16931 (§ 221 of Act No. 134/2016 Coll. on Public Procurement, which transposes Directive 2014/55/EU); the Commission applies this to contracts above the EU thresholds. Suppliers are not obliged to send e-invoices.'], formats: ['EN 16931 (UBL 2.1 or UN/EDIFACT)', 'ISDOC 5.2 or later'], channel: 'Bilateral, mainly through data boxes (datové schránky); no central e-invoicing platform' },
    timeline: [],
    sources: [
      { title: '2025 Czechia eInvoicing Country Sheet (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet', type: 'O' },
      { title: 'eInvoicing in Czech Republic (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108881/eInvoicing+in+Czech+Republic', type: 'O' },
      { title: 'Elektronická fakturace: základní informace (Ministerstvo financí)', url: 'https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace', type: 'S' },
      { title: 'Informace GFŘ k fakturaci (2013 guidance)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', type: 'S' },
      { title: 'Informace GFŘ ke změnám sazeb DPH od 1. 1. 2024 (books exempt under § 71i)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/Informace_GFR_ke_zmenam_sazeb_DPH_od_1_1_2024.pdf', type: 'S' },
    ],
  }),
```

The only changed fields are `lastReviewed`, `b2b.details`, `b2g` and `sources[1]` to `sources[4]`. No index moves. `timeline` stays empty: no Czech e-invoicing date exists to show (focus 4).

### D. `src/timeline.js` and `src/checklists.js`

CZ has no node in either file, and no ledger item. I propose **no** line: there is no Czech e-invoicing or e-reporting date. If the COO wants EET 2.0 shown, it is a sales-records duty, not e-invoicing, and rests on S-p only; suggested (not counted, no record): `{ date: '1 Jan 2027', text: 'EET 2.0 sales records start for contact payments (cash, cards, QR); not e-invoicing.' }`.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 22 | CZ-1181 | `PORTALS.CZ` | **CLEARED** (S) | Listed at the exact URL with title "One Stop Shop (OSS)" (OSS_FS), two searches. URL unchanged. Add `PORTAL_CHECK.CZ = 'S'`. |
| 23 | CZ-1255 | `food.CZ` | **CLEARED** (O) | TEDB 12.0: "Foodstuffs for human and animal consumption … Excl. beverages and water, this does not apply to selected drinks (milk and liquid milk products, plant-based milk alternatives …)". |
| 24 | CZ-1256 | `restaurant.CZ` | **CLEARED** (O) | TEDB 12.0: "Restaurant and catering services except serving beverages other than drinking water and selected drinks; serving drinking water and selected drinks." Watch: official EET 2.0 releases (S) say the act also moves non-alcoholic drinks in catering to 12%; TEDB (situation 1 July 2026) does not show that yet. Not changed. |
| 25 | CZ-1258 | `medicines.CZ` | **CLEARED** (O) | TEDB 12.0 pharmaceutical products: "… pharmaceutical products - intended for medical services, disease prevention and treatment for medical purposes only; radiopharmaceuticals, vaccines, medicaments …". |
| 26 | CZ-1260 | `transport.CZ` | **CLEARED** (O) | TEDB 12.0: "Mass land and waterway transport services of passengers and their luggage and passenger transport services by ski lifts." |
| 27 | CZ-1261 | `accommodation.CZ` | **CLEARED** (O) | TEDB 12.0: "Accommodation services." |
| 28 | CZ-1262 | `culture.CZ` | **CLEARED** (O) | TEDB 12.0: "Admission to shows, theatres, circuses, amusement parks, concerts, museums, zoos, cinemas, exhibitions and similar cultural events and facilities, botanical gardens, nature reserves and national parks." |
| 29 | CZ-1257 | `books.CZ` | **CLEARED WITH EDIT** (0% O; basis S-q) | Focus 3. New cell: `CZ: { rate: 0, basis: ZERO, note: 'Exempt with the right to deduct since 1 January 2024 (§ 71i VAT Act): printed and electronic books, including audio recordings of their content. Publications more than 50% advertising or mainly video or music are excluded. Newspapers and periodicals are taxed at 12%.' },` |
| 30 | CZ-1259 | `air.CZ` | **CLEARED WITH EDIT** (O, fact-only) | TEDB "Exempted" 0.0: "The cross-border transport services of passengers and their luggage." No CZ row covers domestic flights (the 12% row covers land, waterway and ski lifts only). New cell: `CZ: { rate: null, basis: '', note: 'Cross-border passenger transport is listed as exempt at 0% (TEDB). The rate for domestic flights is not yet checked.' },` The researcher's § 70 wording ("for the part in Czechia") rests on one extract; left out. |

The six existing cells are right as they stand. Product records (add as the later check next to PR-A rows 12 to 17, or replace them; all type O, checked '2026-12-09'):
```js
  { cat: 'food', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 23' },
  { cat: 'restaurant', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 24' },
  { cat: 'medicines', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 25' },
  { cat: 'transport', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 26' },
  { cat: 'accommodation', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 27' },
  { cat: 'culture', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 28' },
  { cat: 'books', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 29 (0% O; § 71i basis S-q, GFŘ rate-change information of 2024)' },
  { cat: 'air', state: 'CZ', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CZ row 30 (cross-border only)' },
```

### F. `src/legal.js` → `cz`

All topic rows: `checked: '2026-12-09'`. Rows 14 to 21 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). No row cites e-Sbírka (leads only under the house rules); the act's text was not read, so every section number rests on Financial Administration guidance.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 7 | CZ-943 | `main` | **CLEARED WITH EDIT** (O, title and number; url stays null) | `main: { title: 'Zákon č. 235/2004 Sb., o dani z přidané hodnoty', cite: '235/2004 Sb.', url: null, type: O, note: 'Title and number as the European Commission gives them. The act could not be opened (e-Sbírka refuses the proxy), so its text was not read.', checked: '2026-12-09', checkType: 'O' },` CZ_EC25: "Act no. 235/2004 Coll. (called ‘ Z ákon o dani z přidané hodnoty ’ or VAT Act)". The researcher's e-Sbírka URL is not used (leads only). |
| 5 | CZ-944 | `content` | **CLEARED** (S-q) | Text stands; add the source: `content: { art: '§ 29', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },` GFR13: "Základní náležitosti v zásadě pro všechny daňové doklady jsou vymezeny v ustanovení § 29 zákona o DPH." |
| 4 | CZ-945 | `deadline` | **CLEARED WITH EDIT** (S-q) | `deadline: { art: '§ 28 (within 15 days of the day the duty to declare tax arose; for the cases in § 28(4), 15 days from the end of the month)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },` GFR13 quotes. 2013 guidance; the current § 28 wording was not seen. |
| 6 | CZ-946 | `simplified` | **CLEARED WITH EDIT** (S-q) | `simplified: { art: '§ 30 (simplified tax document up to CZK 10,000 including VAT); § 30a (its content)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/predbezne-informace-k-vyplneni-kontrolniho-hlaseni.pdf', checked: '2026-12-09', checkType: 'S' },` KH_PRED quote "(§ 30, § 30a)". |
| 14 | CZ-947 | `retention` | **CLEARED WITH EDIT** (S-q; § 35 S-p) | `retention: { art: '§ 35 (10 years from the end of the tax period in which the supply took place; storage outside Czechia must be notified to the tax office in advance)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', checked: '2026-12-09', checkType: 'S' },` GFR13 (exact phrase; quotes). The 2026 FS VAT leaflet (EtR_Dan_z_pridane_hodnoty_2026.pdf) also gives 10 years (summary). § 35a (conversion) not seen by me; left out. |
| 15 | CZ-948 | `einvoice` | **CLEARED WITH EDIT** (S-q; B2G part O) | `einvoice: { art: '§ 26 (a tax document may be on paper or electronic; electronic use needs the customer’s consent, which may be tacit). B2G: § 221 of Act No. 134/2016 Coll. on Public Procurement (authorities may not reject an EN 16931 e-invoice; in force 1 October 2016)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Fakturace-dotazy_na_web.PDF', checked: '2026-12-09', checkType: 'S' },` GFR13; GFR_FAQ; CZ_EC25 (§ 221, O). |
| 16 | CZ-949 | `reverse` | **CLEARED WITH EDIT** (S-q / S-p) | `reverse: { art: '§ 92a (domestic reverse charge between VAT payers); § 92e (construction and assembly work, CZ-CPA 41 to 43; since 1 July 2017 also the provision of workers for such work); other cases not checked', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/RPDP_2017.pdf', checked: '2026-12-09', checkType: 'S' },` RPDP. |
| 17 | CZ-950 | `rates` | **CLEARED WITH EDIT** (O; § 71i S-q) | `rates: { art: '§ 47: 21% standard, 12% reduced; books exempt with the right to deduct (§ 71i)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB standard row comment "Art. 47 of the VAT Act."; only 21.0, 12.0 and two "Exempted" 0.0 rows. SAZBY24 for § 71i. |
| 18 | CZ-951 | `oss` | **CLEARED WITH EDIT** (S-p) | `oss: { art: '§ 110a ff. (zvláštní režim jednoho správního místa: Union, non-Union and import schemes); administered by the Tax Office for the South Moravian Region (Brno I); registration and returns through the Moje daně portal', url: 'https://financnisprava.gov.cz/cs/mezinarodni-spoluprace/mezinarodni-spoluprace-a-dph/one-stop-shop-oss', checked: '2026-12-09', checkType: 'S' },` OSS_FS. The end section (§ 110ze) is in one summary only; left out. The researcher's quarterly tax period was not in my extracts; left out. |
| 19 | CZ-952 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: '§ 6 (from 1 January 2025: domestic turnover above CZK 2,000,000 in a calendar year makes a business a VAT payer from 1 January of the next year; above CZK 2,536,500, from the day after; registration within 10 working days)', url: 'https://financnisprava.gov.cz/cs/financni-sprava/novinky/novinky-2025/informace-ke-zmenam-v-platcovstvi-dph-2025', checked: '2026-12-09', checkType: 'S' },` PL2025. The EU cross-border SME scheme (EUR 100,000) was not in my extracts; left out. |
| 20 | CZ-953 | `reporting` | **CLEARED WITH EDIT** (O for §§ 101c–101i and frequency; deadline S-q) | `reporting: { art: '§§ 101c to 101i: VAT control statement (kontrolní hlášení), electronic XML, since January 2016; legal persons file monthly within 25 days of the end of the month (§ 101e), natural persons with each VAT return', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2015Pravni_ramec_KontHlas.pdf', checked: '2026-12-09', checkType: 'S' },` CZ_EC25: "The digital reporting obligations in Czechia are outlined in Articles 101(c) – 101(i) of Act no. 235/2004 Coll."; "Data must be submitted using the XML format"; KH_LAW quote. checkType S because the deadline is S. |
| 21 | CZ-954 | `penalties` | **CLEARED WITH EDIT** (S-p, medium) | `penalties: { art: '§ 101h (control statement: CZK 1,000 for a late filing without a request; CZK 50,000 when not filed even in the substitute period; up to CZK 500,000 for seriously obstructing tax administration; other tiers, the 2023 exceptions and halving not checked). Invoice penalties not checked', url: 'https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/sankce', checked: '2026-12-09', checkType: 'S' },` KH_SANKCE. |

`rules` and `lastAmendment` stay as they are (`[]`, `null`). `'cz.main'` is not in `NO_RECORD`; no change there.

---

## G. `src/verified.js` (suggested batch)

```js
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
// add CV_CZ to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_CZ]
```

- Apply each text edit together with its record. CV_CZ's `simplified` replaces the GV4-7 record (which rests on an e-Sbírka extract, now leads only).
- `RECORDS.CZ['b2g.status']` (GV4-1 row 10, on the 2025 country sheet) still stands (section I). Optional: point it at the current page with `'b2g.status': cvcz('O', CZ_EC, 'I (re-read)')`.
- `ITEMS.CZ` (`b2b.status`, `b2c.status`) can stay; CV_CZ now carries O records for both.
- **Set `STATUS_TYPE.CZ = 'O'`** and `STATUS_CHECKED.CZ = '2026-12-09'` (row 1, opened on the Commission page of 19 October 2026).
- `PORTAL_CHECK.CZ = 'S'` (row 22). Legal rows: section F. Product cells and records: section E.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| CZ-99 | `standardRate` | Stands. TEDB: STANDARD "21.0", comment "Art. 47 of the VAT Act.", `situationOn` 2026/07/01. |
| CZ-105 | `b2g.status` | Stands. CZ_EC: "There is no general business-to-government (B2G) eInvoicing mandate for suppliers in Czechia, but under Act no. 134/2016 Coll. on Public Procurement, in force since 1 October 2016, all public authorities must accept and process electronic invoices that meet the European Standard on eInvoicing (EN 16931)." The headline from `receiveOnly()` is right; only its details, formats and channel are wrong for CZ (rows 11 to 13). |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 13 | CZ-100, 103, 104, 109, 110, 944, 1181, 1255, 1256, 1258, 1260, 1261, 1262 |
| CLEARED WITH EDIT | 22 | CZ-101, 102, 106, 107, 108, 111, 112, 113, 114, 943, 945, 946, 947, 948, 949, 950, 951, 952, 953, 954, 1257, 1259 |
| REJECTED | 0 | (parts dropped inside edits: "PDF" and "widely used" in row 8; "may still require one" in row 11; CII in row 12; Peppol and NEN in row 13; the e-Sbírka URL in row 7; § 35a, § 110ze, § 70, the EUR 100,000 SME limit and the OSS quarterly period) |
| NOT YET CHECKED | 0 | |

13 + 22 = 35 in-scope ledger items (CZ-99 and CZ-105 are O and out of scope).

Evidence: of the 13 cleared, 10 are O (CZ-100, 103, 104, 110 and the six product cells) and 3 are S (CZ-109, 944, 1181). Of the 22 edits, 9 are O (CZ-102, 106, 107, 108, 111, 943, 950, 1257, 1259) and 13 are S (CZ-101, 112, 113, 114, 945, 946, 947, 948, 949, 951, 952, 953, 954).

**CZ verified: 35 cleared (19 O, 16 S), 22 cleared with edit, 0 rejected, 0 still not yet checked.**

Researcher findings I changed:
- CZ-943: researcher set the e-Sbírka URL (S); e-Sbírka is a lead only under these rules, so `url` stays null and the title and number clear on the Commission page (O).
- CZ-108: researcher added "some authorities receive them through the NEN procurement platform"; that is the 2025 reading, and the current page names NEN only as a procurement platform. Left out.
- CZ-1259: the § 70 "part in Czechia" wording rests on one extract; the cell is TEDB-only.
- CZ-112, 113: researcher NOT FOUND; cleared with edit on S-q extracts (type S, www. host for the MF page).
- CZ-114: researcher NOT FOUND (non-official); replaced with an official source, as for SK and PT.
- CZ-944, 945, 946, 947, 948: the researcher's e-Sbírka extracts are replaced by Financial Administration quotes; § 35a dropped.
- CZ-951: § 110a ff. only; quarterly period dropped. CZ-952: § 6 kept on two official summaries; the EU SME limit dropped. CZ-954: tiers limited to the three that several FS documents agree on.

## Still open

1. **financnisprava.gov.cz, mfcr.cz, eet.gov.cz** (proxy 403): open them to upgrade the S legal rows to O, and to read the current § 101h exceptions and the OSS tax period.
2. **Act 235/2004 text**: e-Sbírka is blocked and a lead only. The current wording of §§ 26, 28, 30, 35, 71i and 101e was seen only through 2013–2024 guidance.
3. **Domestic flights (air.CZ)**: no official rate found.
4. **EET 2.0 drinks change**: official releases say catering of non-alcoholic drinks moves to 12%; TEDB (1 July 2026) does not show it. Re-check restaurant.CZ after 1 January 2027.
5. **Commission page**: marked "NO VERIFICATION" and inconsistent on the monitoring mechanism (focus 5).

---

## Pro version facts (Czechia)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-phrase extract; "S-p" = two official extracts that agree. Facts I could not find myself are marked "not cleared".

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | B2B channel | **CLEARED** (O) | "There is no B2B e-invoicing mandate and no prescribed channel; e-invoicing is optional and needs the parties' agreement. No electronic signature is required." CZ_EC; CZ_EC25: "An eSignature is not required to send an eInvoices in Czechia." |
| P1.2 | Electronic tax document | **CLEARED** (S-q) | "A tax document may be on paper or electronic. Electronic use needs the customer's consent, which may be given in any form, even tacitly, for example by booking the invoice." GFR13; GFR_FAQ. |
| P1.3 | B2G channel | **CLEARED** (O) | "Public bodies receive e-invoices bilaterally from suppliers, mainly through data boxes (datové schránky). There is no central e-invoicing platform and Peppol is not used." CZ_EC (focus 1). **Not cleared:** NEN as a receiving channel (2025 pages only). |
| P1.4 | B2G obligation | **CLEARED** (O; 2018 S-q) | "Since 1 October 2016 contracting authorities may not reject an EN 16931 e-invoice (§ 221, Act 134/2016). Suppliers are not obliged to send e-invoices. Central government bodies have had to accept e-invoices since 2018 (Government Resolution 347/2017)." CZ_EC25; CZ_EC; MF_EF. **Not cleared:** the 2019 and 2020 dates for other authorities. |
| P2.1 | Formats | **CLEARED** (O) | "EN 16931 in UBL 2.1 or UN/EDIFACT, and the national ISDOC format (version 5.2 or later for public bodies). No national CIUS. EN 16931 was published as a Czech standard on 8 January 2018." CZ_EC25; CZ_EC. **Not cleared:** ISDOC 6.0.2 (mvcr.cz blocked). |
| P3.1 | VAT control statement | **CLEARED** (O; deadline S-q) | "Since January 2016 every VAT-registered business, including non-residents, files a control statement in XML: legal persons monthly within 25 days of the month end, natural persons with each VAT return. Invoices are listed one by one, except normal-regime invoices below CZK 10,000 (summary line); reverse-charge supplies are always listed." CZ_EC25; KH_LAW. |
| P3.2 | Control statement penalties | **CLEARED** (S-p) | "CZK 1,000 for a late filing without a request; CZK 50,000 if not filed even in the substitute period; up to CZK 500,000 for seriously obstructing tax administration (§ 101h)." KH_SANKCE. **Not cleared:** the 2023 exceptions and halving. |
| P3.3 | Real-time reporting | **CLEARED** (O) | "Currently there is no real-time reporting system in Czechia." CZ_EC. |
| P3.4 | Sales records | **CLEARED** (O for the old EET; S-p for EET 2.0) | "The old electronic sales records (Act 112/2016) were repealed in January 2023. A new system, EET 2.0, starts on 1 January 2027 for contact payments (cash, cards, QR codes), not bank transfers or invoice payments, and with no duty to issue receipts; January 2027 is a pilot month without enforcement." CZ_EC25: "This Act was repealed in January 2023"; EET2. **Not cleared:** the act number 180/2026 Sb. (one official summary). |
| P4.1 | Plans | **CLEARED** (O) | "No Czech B2B e-invoicing or e-reporting date has been announced ('Currently, no next step has been shared', European Commission, 19 October 2026). The EU rules apply: digital reporting for cross-border B2B supplies from 1 July 2030; domestic real-time systems aligned by 1 January 2035." CZ_EC; VIDA. |
| P5.1 | Storage | **CLEARED** (S-q) | "Tax documents are kept for 10 years from the end of the tax period of the supply; storage abroad must be notified to the tax office in advance." GFR13. |
| P5.2 | Simplified tax document | **CLEARED** (S-q) | "Up to CZK 10,000 including VAT per document (§§ 30, 30a)." KH_PRED. |
| P5.3 | Books | **CLEARED** (O; S-q) | "Books, including e-books and audiobooks, are exempt with the right to deduct since 1 January 2024 (§ 71i); newspapers and periodicals are taxed at 12%." TEDB; SAZBY24. |

Pro totals: 13 rows, all cleared (some in part).
