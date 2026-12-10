# BG Bulgaria: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for BG. I did not use the researcher's saved copies and re-ran every check myself.
Input:
- `docs/country-verify/bg-research.md` (38 in-scope ledger items, finished 10 December 2026).
- The BG items in `docs/verification-ledger.json` (41; BG-45, BG-52 and BG-54 are O and out of scope).
- The current text in `src/others.js` (`BG`), `src/legal.js` (`bg`, in `MS2`), `src/checklists.js` (no BG entry), `src/timeline.js` (no BG node), `src/oss.js` (no `PORTALS.BG`), `src/products.js` (BG cells food, books, accommodation with PR-A records) and `src/verified.js` (ITEMS.BG, RECORDS.BG `b2c.status` / `b2g.status`, RECORDS.BG `timeline[0]` from GV4-2, STATUS_CHECKED.BG '2026-11-28', no STATUS_TYPE.BG).

All checks were run on **10 December 2026**. Row numbers are the research row numbers (1 to 38). Records use `ref: 'CV-BG row n'` and `checked: '2026-12-09'`, the record date fixed by the brief (I ran the checks on 10 December).

**Method.**
- **O (opened)**, with curl's default user-agent, in my own scratchpad folder (`scratchpad/bgv/`):
  - The Commission page (BG_EC) below: HTTP 200, 168 KB.
  - TEDB: my own POST to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch`, country id 3 (Bulgaria, from the TEDB `rest-api/configurations`), `dateTo` 2026/12/10, request shape taken from the site's front-end script that I downloaded myself. HTTP 200.
- **Blocked hosts.** I made one call each to nra.bg, minfin.bg and parliament.bg: the proxy answered `CONNECT tunnel failed, response 403`. I did not retry, change the user agent or use another fetcher. EUR-Lex was not tried. All other Bulgarian hosts (dv.parliament.bg, lex.bg, strategy.bg, portal.nra.bg) were not tried again. The old Commission wiki URL answers 307 (redirect only; the new URL is the one to use).
- **S items.** Web-search extracts limited to Bulgarian official hosts (nra.bg, minfin.bg, parliament.bg, dv.parliament.bg, bnb.bg, lex.bg as a gazette mirror). An item clears only on an **S-q** (exact-phrase query that returns the official page, plus a quoted fragment) or on **S-p** (two independent official extracts that agree; medium). Most extracts are summaries by the search tool, so a single summary clears nothing. Vendor pages (vatcalc, sovos, KPMG and others) were not used.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| BG_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108878/eInvoicing+in+Bulgaria | 200. "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED, Last updated: Oct 20, 2026 12:42". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | 200. BG: STANDARD 20.0 (1 row); REDUCED 9.0 (5 rows), all `situationOn` 2026/07/01: (1) "foods suitable for babies or small children"; (2) "specialised milk formulas (with partially hydrolysed protein and those for children with allergies) and dietetic foods for special medical purposes intended for infants"; (3) books, textbooks, periodicals, newspapers and magazines on physical or electronic medium, except advertising and mainly video or audio-music; (4) "baby diapers and similar baby hygiene items" (pharmaceutical category); (5) accommodation in hotels and similar establishments, holiday accommodation, camping and caravan sites. No row for restaurants, medicines, passenger transport or admission to shows. |

Search extracts (type S):

| Tag | URL | What the extract gives |
|---|---|---|
| REPORT | https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711 (title "Парламентарни комисии - Народно събрание на Република България") | Committee report for the second vote on the VAT Act amendment bill. Quoted fragment: "Националната агенция за приходите осигурява на регистрираните по Закона за данък върху добавената стойност лица достъп до тестова среда на националната информационна система за подаване на данни и националния портал за структурирано електронно фактуриране за периода от 1 януари до 30 юни 2028 г." The same report also offers another wording of the period, and the committee "supports the sponsor's text for § 105, with the real environment starting on 1 July 2028" (search-tool paraphrase). A second extract of this report: issuing a structured e-invoice is not tied to the recipient's acceptance; a threshold of EUR 60 000 from 1 January 2027 is proposed. **No final text and no promulgation found.** |
| CONS | https://www.strategy.bg/bg/public-consultations/12733 ("[Срок: 23.10.2026] Проект на Закон за изменение и допълнение на Закона за данък върху добавената стойност"); https://www.strategy.bg/download/1327071 (motives) | Title at the exact URL: consultation to 23 October 2026. Motives (paraphrase): § 105 of the draft starts the main provisions on 1 January 2028; § 103 a six-month test period. |
| MFNEWS | https://www.minfin.bg/bg/news/2026-09-23 (title "Предложения за промени в 7 данъчни закона увеличават приходите в хазната с 1,4 млрд. евро") | Ministry news of 23 September 2026 (title). Summary: the package proposes raising the registration threshold from EUR 51 130 to EUR 75 000. Conflicts with the committee report (EUR 60 000 from 2027). |
| ZDDS_MF | https://www.minfin.bg/upload/933/ZAKON_za_danyk_vyrhu_dobavenata_stojnost.pdf | **Exact** "Фактурата се издава задължително не по-късно от 5 дни от датата на възникване на данъчното събитие" returns this PDF and the lex.bg consolidation. Vintage of the PDF unknown. |
| ZDDS_LEX | https://lex.bg/laws/ldoc/2135533201 | Same exact-phrase hit. Summary: lex.bg notes an amendment by SG 115 of 2025 in force 1 January 2026; the five-day wording is the same. Used only to agree with ZDDS_MF, not as an official page. |
| MF790 | https://www.minfin.bg/bg/790 (title "Данък върху добавената стойност :: Министерство на финансите") | Summary: mandatory registration threshold EUR 51 130, "ДВ бр. 115 от 2025 г., в сила от 1.01.2026 г." (paraphrase); standard rate 20% (art. 66(1)). |
| NRA_DDS | https://nra.bg/wps/wcm/connect/agency/site/taxes/dds-v-balgariya | Summary agrees with MF790 on 20% and on EUR 51 130. |
| NRA_SR | https://nra.bg/wps/portal/nra/taxes/dds-pr-sdelki-v-ES/Specialen-rejim-v-Suuza-i-specialen-rejim-izvun-Suuza/specialen-rejim-v-suuza-i-specialen-rejim-izvun-suuza | Quoted: "За България регистрациите по специалните режими ... са интегрирани в Портала за електронни услуги на НАП" (registration and return filing for the special schemes are in the NRA e-services portal); single quarterly return for the Union scheme. NRA registration page extract: "(чл. 96, ал. 2 от ЗДДС) ... националния праг от 51 130 евро ... прага в Съюза от 100 000 евро ... не по-късно от 7 дни" (foreign small businesses). |
| PORTAL | https://portal.nra.bg/ (title "Портал за електронни услуги на НАП") | Listed at the exact URL. Extract: the home page lists "Специални режими за облагане с ДДС - обслужване на едно гише - ONE-STOP-SHOP (OSS)". |
| N18 | https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=52955 ("Наредба № Н-18 от 2006 г.") and idMat=3053 | **Exact** "Всяко лице е длъжно да регистрира и отчита продажбите на стоки или услуги във или от търговски обект чрез фискална касова бележка от фискално устройство" returns Ordinance Н-18 at the gazette. A 2020 amendment lists more exceptions (credit transfer, direct debit, cash transfer through a payment service provider) and allows a receipt from an integrated trade-management system (ИАСУТД). |
| MF_EURO | https://www.minfin.bg/bg/news/13214 (title "Периодът от един месец на двойно обращение на левове и евро изтича на 31 януари 2026 г. и няма да се удължава"); BNB pages bnb.bg/AboutUs/AUEurosystem/... ; draft budget plan https://www.minfin.bg/upload/65334/Draft+Budgetary+Plan+of+the+Republic+of+Bulgaria+for+2027.pdf | **Exact** "от 01 януари 2026 г. официалната парична единица в България е еврото" returns the MF news item and BNB pages. Three official pages agree (S-p). |
| MF_BUD | https://www.minfin.bg/upload/65172/Doklad+-+izpulnenie+-+budget+2025.pdf (September 2026, budget execution report) | **Exact** "след 31.12.2024 г. се прилага стандартна 20 % ставка на ДДС за доставката на хляб и за доставките на ресторантьорски и кетъринг услуги" returns this report (and the 2025 budget motives https://www.minfin.bg/upload/60693/UMTBF-2025-2028-motivi-18+02+25.pdf). **S-q.** |
| DV163A | https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=81407 and lex.bg consolidation | **Exact** query returns both. Quoted: "Регистрирано лице, което извършва доставка по ал. 1, посочва в издадената фактура и известията към нея като основание за неначисляване на данъка "обратно начисляване по чл. 163а, ал. 2 ЗДДС"." **S-q.** |
| DV66A | https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=181905 (amendment act); MF790; NRA_DDS | Summaries agree: standard rate art. 66(1); 9% for accommodation in art. 66a (not art. 66(2)), in force from 1 January 2023. |
| ZDDS114 | ZDDS_MF; lex.bg ldoc/2135534826; MF reply table https://www.minfin.bg/upload/65443/Spavka+ZID+DDS.pdf | Summaries agree: art. 114(1) list begins "Фактурата задължително съдържа: 1. наименование на документа"; point 2 a ten-digit serial number (the text of point 2 is in the older MF edition only). MF reply table: the structured format does not change the requisites; they stay in art. 114. **S-p.** |
| ZDDS114_9 | https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=70591 (older gazette text); ZDDS_MF | Exact-phrase query returns these. The wording (recipient's written or tacit acceptance) is in **older editions**; the paragraph number is from a search-tool summary only. Not cleared as a legal row (focus 3). |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| nra.bg, minfin.bg, parliament.bg | proxy `CONNECT` 403 (one call each) |
| dv.parliament.bg, lex.bg, strategy.bg, portal.nra.bg, bnb.bg | not opened; search extracts only |
| eur-lex.europa.eu | not tried |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |

## Focus checks (answers first)

1. **The 2028 date (no date is stated).** The ledger text says "from 2028 (exact date not yet checked)". The only dated official extracts I saw are: (a) the **committee report for the second vote** (REPORT), whose quoted fragment gives a test environment "от 1 януари до 30 юни 2028 г." and (search-tool paraphrase) a real environment from 1 July 2028; (b) the **consultation draft** (CONS, motives) with the main provisions from 1 January 2028. I saw **no final text, no second-vote result and no promulgation**, and the report itself offers two wordings of the test period. The bill number 52-602-01-60 and the date of the first vote (12 November 2026) rest on the researcher's extracts only; I did not see them, so they are left out. Nothing says the start is a settled date, so **no start date is stated**. The report's test period is quoted as "proposed" (S-q). The 1 January 2028 date is not repeated as a start date for any group.
2. **B2G text overstated (cleared with edit, O).** BG_EC: "No Business-to-Government (B2G) eInvoicing mandate exists, but since 1 November 2019, all public sector entities are required to receive and process structured eInvoices under public procurement contracts compliant with the European standard EN 16931, as mandated by Article 115a of the Public Procurement Act (SG 86/18)" "... above the thresholds provided in the Public Procurement Directives"; "Businesses supplying goods or services to public authorities are encouraged to issue structured eInvoices". No supplier mandate. "no national CIUS or additional extensions". The page names **no** Peppol, UBL or CII (the words appear nowhere in the page text; I searched for them as whole words).
3. **Article numbers.** No consolidated ZDDS could be opened, and the minfin.bg PDF (upload 933) is of unknown vintage. I cleared an article number only where it appears in a verbatim extract that returned an official page (art. 163a(2), which quotes itself) or where two extracts agree (art. 66(1), art. 66a, art. 113 without a paragraph, art. 114(1), art. 96). **Art. 114(9)** (recipient's acceptance) is left not yet checked: the wording is in older editions only and the paragraph number came from a summary. Art. 113(4), art. 116, art. 125, art. 182 and simplified-invoice and retention articles: not yet checked.
4. **Restaurants (cleared with edit, S-q).** MF_BUD exact phrase returns the Ministry's September 2026 budget report: standard 20% for restaurant and catering after 31 December 2024. TEDB (O) has no BG restaurant row, which agrees. There is no BG restaurant cell today; one is proposed (section E).
5. **TEDB 9% (O).** Only baby foods (two rows), books and periodicals, baby nappies and accommodation (my own request, section above). No row for medicines, restaurants, passenger transport or shows; those four stay not yet checked.
6. **Commission URL.** The working page is `.../pages/467108878/eInvoicing+in+Bulgaria` (opened). The old wiki URL answers 307 and is replaced.
7. **EC page vs the bill.** BG_EC (updated 19 Oct 2026) targets adoption "by the end of 2026", the national system "by the end of 2029" and ViDA "by 1 July 2030". The bill's proposed 2028 dates are earlier than the page; both are stated and neither is called final.
8. **Registration threshold conflict (not cleared).** MF790 and NRA_DDS agree on EUR 51 130 today (S-p). The committee report (EUR 60 000 from 1 January 2027) and the Ministry's 23 September 2026 news (EUR 75 000) disagree about a change; nothing is stated about 2027.
9. **SAF-T.** Dates not opened; rows 9 and 10 stay not yet checked (the existing GV4-2 S record for `timeline[0]` stays as is).
10. **Not a ledger item, flagged.** `legal.js` `bg.main` has `url: null`; the `content` row cites the minfin.bg PDF (upload 933) of unknown vintage. The wording I cleared is the same in that PDF and in lex.bg's consolidation, but the note must say the PDF is not shown to be current.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `BG`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | BG-46 | `b2b.status` (+ headline) | **CLEARED WITH EDIT** (O for "no mandate"; bill sentence S) | `'No B2B e-invoicing mandate today. A government bill would make structured e-invoicing mandatory for domestic supplies; its start date is not yet confirmed.'` BG_EC: "There is no business-to-business (B2B) mandate." and "There are no current business-to-business (B2B) or business-to-consumer (B2C) eInvoicing mandates." Bill: REPORT (focus 1). The words "from 2028" are removed. | O, BG_EC |
| 6 | BG-60 | `timeline[1]` | **CLEARED WITH EDIT** (S-q) | `{ date: '2028 (proposed)', text: 'Structured e-invoicing for domestic supplies under the VAT Act amendment bill: a committee report proposes a test environment from 1 January to 30 June 2028. The start date is not confirmed.' }` REPORT quoted fragment. "B2B and B2G" dropped (scope not read). | S, REPORT |
| 9 | BG-59 | `timeline[0]` | **NOT YET CHECKED** | SAF-T dates not opened. Text and the GV4-2 record stay. | none |

### B. `src/others.js` → `BG`: B2B, B2C and B2G details

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 2 | BG-47 | `b2b.details[0]` | **CLEARED WITH EDIT** (S-q for the test period; O for the "intends" part) | `'A government bill that has passed first reading would introduce mandatory e-invoicing and digital reporting for domestic supplies. Its start date is not yet confirmed: a committee report for the second vote proposes a test environment from 1 January to 30 June 2028. We found no sign that it has been adopted.'` REPORT; BG_EC: "Bulgaria intends to introduce mandatory electronic invoicing and digital reporting for local supplies". "Real-time reporting" removed (BG_EC: "no real-time reporting system"; "digital reporting"). Bill number, first-vote date and 1 July 2028 left out (focus 1). | S, REPORT |
| 3 | BG-48 | `b2b.details[1]` | **CLEARED WITH EDIT** (O) | `'E-invoicing between businesses is optional and depends on agreement between the parties.'` BG_EC: "It is optional, contingent on mutual business agreements". "Paper and electronic invoices are valid" and the written or tacit acceptance (art. 114(9)) are not on the page; left out (focus 3). | O, BG_EC |
| 10 | BG-49 | `b2b.details[2]` | **NOT YET CHECKED** | SAF-T phase dates not opened. The researcher's "2026 to 2030" rests on vendor leads. Text stays. | none |
| 4 | BG-50 | `b2b.details[3]` | **CLEARED** (S-p) | Text stands. MF_EURO: "от 01 януари 2026 г. официалната парична единица в България е еврото" (MF news 13214 title: dual circulation ends 31 January 2026; BNB pages; 2027 draft budget plan agree). | S, MF_EURO |
| 5 | BG-51 | `b2b.details[4]` | **CLEARED WITH EDIT** (O) | `'The European Commission\'s country page (updated October 2026) gives a later timeline: adoption by the National Assembly by the end of 2026, the national e-invoicing system operational by the end of 2029 and ViDA compliance by 1 July 2030. The bill before parliament proposes earlier steps (see above).'` BG_EC: "targeting adoption by the National Assembly by the end of 2026, with the national eInvoicing system operational by the end of 2029 and ViDA compliance achieved by 1 July 2030." The sentence "The exact 2028 date has not been confirmed" is removed. | O, BG_EC |
| 28 | BG-53 | `b2c.details[0]` | **CLEARED WITH EDIT** (S-q) | `'Retail sales must be recorded with a fiscal receipt from a fiscal device, with exceptions such as some non-cash payments (Ordinance Н-18).'` N18 (exact phrase, gazette). "Connected to the revenue agency" and the researcher's "every 5 minutes" were not seen in my extracts; left out. | S, N18 |
| 8 | BG-55 | `b2g.details[0]` | **CLEARED WITH EDIT** (O) | `'Since 1 November 2019, public contracting authorities must receive and process EN 16931 e-invoices under procurement contracts above the EU thresholds (art. 115a of the Public Procurement Act, which transposes Directive 2014/55/EU). There is no duty on suppliers to send them.'` BG_EC (focus 2). "Individual authorities or contracts may still require one" is not on the page; dropped. | O, BG_EC |
| 7 | BG-56 | `b2g.details[1]` | **REJECTED** | "The draft law of September 2026 would make e-invoicing to public bodies mandatory from 1 January 2028." I saw the 1 January 2028 date only as the consultation draft's date for the main provisions (CONS motives, paraphrase), and no extract I saw says the draft covers public bodies. The bill's date has moved (focus 1). Delete the line; no record. | none |
| 29 | BG-57 | `b2g.formats` | **CLEARED WITH EDIT** (O) | `formats: ['EN 16931 (no national CIUS)']`. BG_EC: "Bulgaria does not use a national CIUS or additional technical rules or Extensions beyond the European standard on electronic invoicing EN 16931"; "The most commonly used electronic format for exchanging eInvoices is XML." UBL and CII are not named. | O, BG_EC |
| 30 | BG-58 | `b2g.channel` | **CLEARED WITH EDIT** (O) | `channel: 'The CAIS EPP e-procurement platform (it has an e-invoice module) or the contracting authority\'s own system'`. BG_EC: "Central Automated Information System for Electronic Public Procurement (CAIS EPP) ... provides functionality for entering an electronic invoice under a public procurement contract"; "each public authority maintains its separate systems". Peppol is not on the page. | O, BG_EC |

Paste-ready BG block (only the changed fields; `vatIdExample`, `suffix` and `b2g.status` / `b2g.headline` unchanged; `b2c` uses the `none` helper, `b2g` is written out because the helper's formats and channel are not cleared):

```js
    lastReviewed: '2026-12-09',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate today. A government bill would make structured e-invoicing mandatory for domestic supplies; its start date is not yet confirmed.', details: ['A government bill that has passed first reading would introduce mandatory e-invoicing and digital reporting for domestic supplies. Its start date is not yet confirmed: a committee report for the second vote proposes a test environment from 1 January to 30 June 2028. We found no sign that it has been adopted.', 'E-invoicing between businesses is optional and depends on agreement between the parties.', 'SAF-T reporting is being phased in between 2026 and 2029, starting with large businesses.', 'Bulgaria adopted the euro on 1 January 2026.', 'The European Commission\'s country page (updated October 2026) gives a later timeline: adoption by the National Assembly by the end of 2026, the national e-invoicing system operational by the end of 2029 and ViDA compliance by 1 July 2030. The bill before parliament proposes earlier steps (see above).'], formats: [], channel: null },
    b2c: none(['Retail sales must be recorded with a fiscal receipt from a fiscal device, with exceptions such as some non-cash payments (Ordinance Н-18).']),
    b2g: { status: 'voluntary', headline: 'Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them.', details: ['Since 1 November 2019, public contracting authorities must receive and process EN 16931 e-invoices under procurement contracts above the EU thresholds (art. 115a of the Public Procurement Act, which transposes Directive 2014/55/EU). There is no duty on suppliers to send them.'], formats: ['EN 16931 (no national CIUS)'], channel: 'The CAIS EPP e-procurement platform (it has an e-invoice module) or the contracting authority\'s own system' },
    timeline: [{ date: '1 Jan 2026', text: 'SAF-T reporting for large taxpayers; other businesses phased in later (official documents give 2028 or 2030).' }, { date: '2028 (proposed)', text: 'Structured e-invoicing for domestic supplies under the VAT Act amendment bill: a committee report proposes a test environment from 1 January to 30 June 2028. The start date is not confirmed.' }],
```

`b2b.details[2]` (SAF-T line, BG-49) and `timeline[0]` (BG-59) are unchanged and still shown as not yet checked.

### C. `src/others.js` → `BG`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 24 | BG-61 | `sources[0]` | **CLEARED WITH EDIT** (S-q, title at exact URL) | The exact URL, title "Фактуриране", was returned twice in my searches with the title "Фактуриране". Host 403. Change `type: 'O'` to `type: 'S'`. The `!ut/p/z0/...` part of the URL looks like a session link and may not be stable (not tested). | S, same URL |
| 23 | BG-62 | `sources[1]` | **CLEARED WITH EDIT** (O) | Replace the URL with `https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108878/eInvoicing+in+Bulgaria` (opened, 200; the old wiki URL only redirects). | O, BG_EC |
| 25 | BG-63 | `sources[2]` | **CLEARED WITH EDIT** (replace; S-q) | The parliament "news" page was only seen as a generic title. Replace with `{ title: 'Committee report for the second vote on the VAT Act amendment bill (National Assembly)', url: 'https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711', type: 'S' }` (REPORT, listed at the exact URL with the quoted test-environment fragment). | S, REPORT |
| 26 | BG-64 | `sources[3]` | **REJECTED** | vatcalc is a commercial tracker, not an official source. Delete the line; no record. | none |

Paste-ready sources block:

```js
    // CV-BG rows 23 to 26: nra.bg, minfin.bg and parliament.bg refuse the proxy, so their pages were seen only as search extracts.
    sources: [
      { title: 'Фактуриране (Национална агенция за приходите)', url: '<keep the existing new.nra.bg URL>', type: 'S' },
      { title: 'eInvoicing in Bulgaria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108878/eInvoicing+in+Bulgaria', type: 'O' },
      { title: 'Committee report for the second vote on the VAT Act amendment bill (National Assembly)', url: 'https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711', type: 'S' },
    ],
```

If the source renderer treats a missing `type` as unverified, drop `type: 'S'` from the two S sources and keep the comment.

### D. `src/checklists.js` and `src/timeline.js`

No BG entry in `src/checklists.js`; no BG national field (BG_EC: no national CIUS, so none should be added). `src/timeline.js` has no BG node (only a header comment). Nothing to verify. If a node is wanted later, the only cleared fact is the committee report's proposed test environment (row 6), type S.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 27 | BG-1178 | `PORTALS.BG` | **CLEARED WITH EDIT** (S-p, medium) | `BG: 'https://portal.nra.bg/',` and add `BG: 'S'` to `PORTAL_CHECK`. PORTAL (title at the exact URL, lists the OSS service) and NRA_SR ("регистрациите по специалните режими ... са интегрирани в Портала за електронни услуги на НАП") agree. Host 403; page text not seen. |
| 31 | BG-1231 | `food.BG` | **CLEARED** (O) | The cell stands (`rate: null`, 9% for baby foods, specialised milk formulas and infant dietetic foods). TEDB: "The reduced rate is applicable for supply of foods suitable for babies or small children." and "...specialised milk formulas (with partially hydrolysed protein and those for children with allergies) and dietetic foods for special medical purposes intended for infants." The 20% for other foods is inferred from TEDB's absence of other food rows and is not stated. |
| 32 | BG-1232 | `restaurant.BG` | **CLEARED WITH EDIT** (S-q; new cell) | MF_BUD (focus 4). Proposed cell: `BG: { rate: 20, basis: STANDARD, note: 'The reduced 9% rate for restaurant and catering services ended on 31 December 2024; the standard rate has applied since 1 January 2025 (Ministry of Finance budget execution report, September 2026). The VAT Act article was not read.' },` |
| 33 | BG-1233 | `books.BG` | **CLEARED** (O) | The cell stands. TEDB 9.0: books and periodicals "on a physical medium or by electronic means, or both ... other than publications which are wholly or mainly intended for advertising, and other than publications which are wholly or mainly composed of video content or audio-musical content." |
| 34 | BG-1234 | `medicines.BG` | **NOT YET CHECKED** | TEDB's only pharmaceutical row is baby nappies (9.0). No row for medicines; no law text read. No cell. |
| 35 | BG-1235 | `air.BG` | **NOT YET CHECKED** | No TEDB passenger-transport row; the art. 29 extract (international zero rate) is of unknown vintage and I did not repeat it. No cell. |
| 36 | BG-1236 | `transport.BG` | **NOT YET CHECKED** | As row 35. |
| 37 | BG-1237 | `accommodation.BG` | **CLEARED** (O) | The cell stands. TEDB 9.0: "The supply of accommodation services provided in hotels and similar establishments, including the provision of holiday accommodation and the rental of places for camping or caravans, with a place of supply in the territory of the country." Art. 66a is cleared in row 14 (S-p). |
| 38 | BG-1238 | `culture.BG` | **NOT YET CHECKED** | No TEDB row for admission to shows or cultural events; the law was not read. No cell. |

Product records (all checked '2026-12-09'; `TEDB` is the existing constant; `BG_MF_BUD` is added below):
```js
  { cat: 'food', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-BG row 31' },
  { cat: 'restaurant', state: 'BG', type: 'S', url: 'https://www.minfin.bg/upload/65172/Doklad+-+izpulnenie+-+budget+2025.pdf', checked: '2026-12-09', ref: 'CV-BG row 32' },
  { cat: 'books', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-BG row 33' },
  { cat: 'accommodation', state: 'BG', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-BG row 37' },
```
(Either replace the PR-A lines 63 to 65 or keep PR-A and add these as the later check.)

### F. `src/legal.js` → `bg`

All topic rows: `checked: '2026-12-09'`. Topics in `MS_TOPICS` order: content, deadline, simplified, retention, einvoice, reverse, rates, oss, smallbiz, reporting, penalties. Rows that were "(Not yet checked)" and are filled count as **CLEARED WITH EDIT**.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 16 | BG-907 | `main` | **NOT YET CHECKED** | No official consolidated URL opened; the minfin.bg PDFs are of different, unknown vintages and lex.bg is not an official page. `url: null` stays. |
| 12 | BG-908 | `content` | **CLEARED** (S-p) | `content: { art: 'art. 114(1)', url: 'https://www.minfin.bg/upload/933/ZAKON_za_danyk_vyrhu_dobavenata_stojnost.pdf', checked: '2026-12-09', checkType: 'S' },` ZDDS114: the list begins "Фактурата задължително съдържа: 1. наименование на документа"; the MF reply table keeps the requisites in art. 114. Vintage of the PDF unknown (focus 10). |
| 13 | BG-909 | `deadline` | **CLEARED WITH EDIT** (S-p; exact phrase) | `deadline: { art: 'art. 113: the invoice is issued no later than 5 days after the chargeable event (the paragraph number is not stated)', url: 'https://www.minfin.bg/upload/933/ZAKON_za_danyk_vyrhu_dobavenata_stojnost.pdf', checked: '2026-12-09', checkType: 'S' },` ZDDS_MF and ZDDS_LEX agree on "не по-късно от 5 дни от датата на възникване на данъчното събитие". The researcher's "113(4)" is not cleared. The separate rule for intra-Community supplies (15th of the next month, seen only in a summary) is not stated. |
| 17 | BG-910 | `simplified` | **NOT YET CHECKED** | Only an art. 116 extract about corrections was seen; no simplified-invoice rule. |
| 18 | BG-911 | `retention` | **NOT YET CHECKED** | Only electronic-register extracts from draft texts; no invoice retention article. |
| 19 | BG-912 | `einvoice` | **NOT YET CHECKED** | Art. 114(9): wording in older editions only; paragraph number from a summary (focus 3). The bill would change it for structured invoices (REPORT). |
| 20 | BG-913 | `reverse` | **CLEARED WITH EDIT** (S-q) | `reverse: { art: 'art. 163a (goods in Annex 2, part I): the supplier writes "обратно начисляване по чл. 163а, ал. 2 ЗДДС" on the invoice; domestic mechanism only', url: 'https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=81407', checked: '2026-12-09', checkType: 'S' },` DV163A (exact phrase; the gazette text is of unknown date). The cross-border B2B services rule was not seen. |
| 14 | BG-914 | `rates` | **CLEARED WITH EDIT** (S-p articles; rates O) | `rates: { art: 'art. 66(1): 20% standard; art. 66a: 9% for accommodation; 9% also for baby foods, books and periodicals and baby nappies (TEDB)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'S' },` TEDB (O) for the rates and product list; articles from MF790, NRA_DDS and DV66A (S-p). Restaurants are not 9% (row 32). |
| 15 | BG-915 | `oss` | **CLEARED WITH EDIT** (S-p, medium) | `oss: { art: 'Special schemes in the VAT Act (Union and non-Union): registration and the quarterly return are filed in the NRA e-services portal (article not stated)', url: 'https://portal.nra.bg/', checked: '2026-12-09', checkType: 'S' },` NRA_SR and PORTAL. The EUR 10 000 Union threshold is not stated (Commission OSS guidance not opened). |
| 11 | BG-916 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: 'art. 96: compulsory VAT registration from EUR 51 130 turnover; the bill under discussion proposes a different threshold (not confirmed)', url: 'https://nra.bg/wps/wcm/connect/agency/site/taxes/dds-v-balgariya', checked: '2026-12-09', checkType: 'S' },` MF790 and NRA_DDS agree on EUR 51 130; the NRA registration page names art. 96(2) for foreign small businesses (EUR 51 130 national, EUR 100 000 Union, 7 days). Focus 8: no 2027 value is stated. |
| 21 | BG-917 | `reporting` | **NOT YET CHECKED** | No extract returned. |
| 22 | BG-918 | `penalties` | **NOT YET CHECKED** | No ZDDS penalty article returned; the SAF-T fines in leva are a vendor lead and are not used. |

Optional, not a ledger item (not counted): a `lastAmendment` would need the act's final text; none is proposed. No `rules` entry is proposed.

---

## G. `src/verified.js` (suggested batch)

```js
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
  'sources[0]': cvbg('S', 'https://new.nra.bg/wps/portal/nra/taxes/dds-v-balgariya/fakturirane/', '24 (as edited; type S; use the full URL in others.js)'),
  'sources[1]': cvbg('O', BG_EC, 23), 'sources[2]': cvbg('S', BG_REPORT, '25 (as edited)'),
} };
// add CV_BG to the merge list in verified.js
```

- Apply each text edit together with its record. No record for `b2g.details[1]` (row 7) or `sources[3]` (row 26): both removed. The old `ITEMS.BG` keys `b2b.status` and `b2b.details[0]` are replaced by the CV_BG records through the merge; `b2b.details[2]` and `timeline[0]` (SAF-T) keep only the GV4-2 S record for `timeline[0]`.
- In the `sources[0]` record use the full existing `new.nra.bg` URL, not the shortened one above (the shortened form is only a placeholder in this note).
- **STATUS_TYPE.BG: yes, set `BG: 'O'`** (row 1, opened on BG_EC) and `STATUS_CHECKED.BG = '2026-12-09'` (replaces '2026-11-28').
- `PORTALS.BG` and `PORTAL_CHECK.BG = 'S'`: section E. Legal rows: section F (record fields are inline). Product records: section E.

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 5 | BG-50, BG-908, BG-1231, BG-1233, BG-1237 |
| CLEARED WITH EDIT | 19 | BG-46, 47, 48, 51, 53, 55, 57, 58, 60, 61, 62, 63, 913, 909, 914, 915, 916, 1178, 1232 |
| REJECTED | 2 | BG-56, BG-64 |
| NOT YET CHECKED | 12 | BG-49, BG-59, BG-907, BG-910, BG-911, BG-912, BG-917, BG-918, BG-1234, BG-1235, BG-1236, BG-1238 |

5 + 19 + 2 + 12 = 38 in-scope ledger items (BG-45, BG-52 and BG-54 are O and out of scope).

Evidence: of the 24 cleared (with or without edit), 10 are O (BG-1231, 1233, 1237 on TEDB; BG-46, 48, 51, 55, 57, 58, 62 on the Commission page) and 14 are S (BG-50, 908, 47, 53, 60, 61, 63, 913, 909, 914, 915, 916, 1178, 1232).

**BG verified: 24 cleared (10 O, 14 S), 19 cleared with edit, 2 rejected, 12 still not yet checked.**

Researcher findings I changed:
- BG-47 / BG-60 / BG-46: the researcher's "1 July 2028" start, the bill number 52-602-01-60 and the 12 November 2026 first vote were not seen by me and the report offers two wordings; no start date is stated, only the report's proposed test environment (S-q).
- BG-56: researcher CORRECTED (replace with 1 July 2028) → REJECTED (delete): no extract I saw says the draft covers public bodies.
- BG-55: researcher edit kept (O).
- BG-57 / BG-58: researcher edit kept; "UBL or CII" and "Peppol" not on the Commission page.
- BG-48: researcher CONFIRMED (art. 114(9)) → edited to the Commission page's "optional, contingent on mutual business agreements"; paper validity and the acceptance rule are not stated (older editions only).
- BG-53: researcher CONFIRMED (every 5 minutes, connected to the NRA) → edited to the Н-18 wording only.
- BG-909: researcher "113(4)" → paragraph left unstated.
- BG-912: researcher CONFIRMED provisional (art. 114(9)) → NOT YET CHECKED.
- BG-913: researcher domestic-only → kept, quoted from the gazette extract.
- BG-914: researcher kept; text adds the TEDB list; restaurants not 9%.
- BG-916: researcher's foreign-small-business reading (art. 96(2)) → replaced by the domestic registration threshold EUR 51 130 (MF and NRA agree) and a note that a change is proposed (EUR 60 000 per the committee report, EUR 75 000 per the Ministry's 23 September news).
- BG-1232: researcher CONFIRMED (S) → new cell cleared with edit (S-q).
- BG-1234, 1235, 1236, 1238: stay not yet checked.
- BG-1178: researcher CORRECTED (S) → cleared with edit (S-p, medium).
- BG-61: researcher NOT FOUND → cleared with edit (title at exact URL, S); BG-63: researcher NOT FOUND → replaced by the committee report; BG-64: rejected (vendor).

## Still open

1. **Bulgarian hosts** (nra.bg, minfin.bg, parliament.bg, dv.parliament.bg, lex.bg, strategy.bg: proxy 403): open the bill text and the second-vote result, the current consolidated ZDDS, and upgrade every S row to O.
2. **The bill:** number, first-vote date, second-vote outcome, promulgation, the final start and test dates, and whether public bodies and non-taxable legal entities are covered.
3. **ZDDS articles:** art. 113 paragraph numbers, 114(9), 116 (simplified invoices and corrections), retention, returns, penalties.
4. **SAF-T dates** (rows 9 and 10) from an NRA or ministry page.
5. **Registration threshold:** EUR 51 130 today; EUR 60 000 (committee report) or EUR 75 000 (Ministry news) proposed from 2027; do not state either.
6. **Rates:** medicines, passenger transport, air and culture (no TEDB row; law not read); restaurants article.
7. **Commission page:** "ViDA compliance by 1 July 2030" and "national system by the end of 2029" may be revised if the bill is adopted; the page footer reads VERIFIED.
