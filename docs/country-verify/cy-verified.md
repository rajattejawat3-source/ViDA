# CY Cyprus: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for CY. I did not use the researcher's saved copies and re-opened every O source myself.
Input:
- `docs/country-verify/cy-research.md` (30 ledger items, 10 December 2026).
- The 30 CY items in `docs/verification-ledger.json` (S 3, L 27; CY-87, CY-88 and CY-91 are O and out of scope).
- The current text in `src/others.js` (`CY`), `src/legal.js` (`cy`: `main` only, no topics, no rules), `src/oss.js` (PORTALS.CY), `src/products.js` (CY has no cells), `src/timeline.js` (no CY node), `src/checklists.js` (no CY entry), `src/verified.js` (ITEMS.CY `b2g.status`; RECORDS.CY `b2b.status` and `b2c.status`).

All checks were made on **10 December 2026**. Records below use `checked: '2026-12-09'` as the brief requires and `ref: 'CV-CY row n'`. Row numbers are the research row numbers (1 to 30).

**Method.**
- I opened every O source with curl's default user-agent and converted the HTML to text in my own scratchpad (`scratchpad/cyv/`).
- **Blocked hosts.** I tried www.mof.gov.cy, www.gov.cy and www.cylaw.org once more: `CONNECT` refused by the proxy (403, "this session's network settings don't allow this host"). I did not try other hosts, other fetchers or other user agents. I did not try the other Cypriot government hosts, vat-one-stop-shop.ec.europa.eu, sme-vat-rules.ec.europa.eu, europa.eu or EUR-Lex (the brief says they are refused or a challenge page). For all of these I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p, medium). The search tool returns paraphrased summaries; one summary alone clears nothing. Rows that rest only on such summaries are left **not yet checked**.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| CY_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus | 200 (166 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 19, 2026 21:49". The address in others.js (`/sites/display/DIGITAL/eInvoicing+in+Cyprus`) also answers 200 and redirects here. |
| EC_INV | https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en | 200 (102 KB). EU-wide VAT invoicing rules, not Cypriot law. |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: 29 member-state codes, `dateTo` 2026/12/10. HTTP 200, 5.0 MB, 58 result groups. CY: STANDARD 19.0 (1 row) and REDUCED group of 32 rows (values 0.0, 3.0, 5.0 and 9.0). **Every CY row has `situationOn` 2026/01/01** (earlier than the 1 July 2026 date of other countries). |

Search extracts (type S; host refused):

| Tag | URL | What the extract gives |
|---|---|---|
| CYLAW_VAT | https://www.cylaw.org/nomoi/enop/non-ind/2000_1_95/full.html | Result title "Ο περί Φόρου Προστιθέμενης Αξίας Νόμος του 2000 - 95(I)/2000" (exact-phrase query). |
| CYLAW_GAZ | http://cylaw.org/nomoi/arith/2000_1_095.pdf | Gazette copy, title "ΠΑΡΑΡΤΗΜΑ ΠΡΩΤΟ ΤΗΣ ΕΠΙΣΗΜΗΣ ΕΦΗΜΕΡΙΔΑΣ ΤΗΣ ΔΗΜΟΚΡΑΤΙΑΣ"; extract: "Ε.Ε. Παρ.Ι(I), Αρ.3417, 7/7/2000 95(I)/2000". With CYLAW_VAT: **S-p** for title and number (CyLaw is the Law Office database, not a ministry host). |
| OSS_PAGE | https://www.gov.cy/mof-tax/en/documents/paneyropaikes-platformes/monoapeythyntiki-thyrida-oss-ioss/ | Listed at the exact URL, title "VAT One Stop Shop (OSS / IOSS) - Tax Department - Gov.cy". Summary: it links to the national platform at tax-oss.mof.gov.cy. |
| GUIDE_OLD | https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE922E632FCBE26EC2258B71002576D0/$file/ENG-%20%CE%9F%CE%B4%CE%B7%CE%B3%CF%8C%CF%82%20%CE%A6%CE%A0%CE%91.pdf?OpenElement= | Listed at the exact URL (the address in others.js), title "VAT GUIDE - Fill in your VAT Return". A second copy at www.gov.cy/media/sites/167/2026/01/ENG-%CE%BF... is also listed; one summary says both carry a cover date of 06/08/2024. |
| RETENTION | search for the six-year record rule | Summary only: "matches Article 43 and Annex Ten"; the same summary says "I found no source that quotes Article 43 or Annex Ten directly". Not verbatim. |

## Focus checks (answers first)

1. **CY-93 (B2G, CLEARED WITH EDIT, O).** CY_EC: "All public contracting authorities in Cyprus are required to accept and process electronic invoices that comply with the European Standard for eInvoicing for all public procurement contracts above EU Public Procurement thresholds"; "since 18 April 2019, all central public sector bodies are required to receive and process structured eInvoices … as mandated by the national law of 26 June 2019 transposing Directive 2014/55/EU. This obligation was extended to sub-central entities from 18 April 2020. Suppliers may submit eInvoices voluntarily". The current text omits "above EU thresholds". The second sentence ("Individual authorities or contracts may still require one") has no opened source and is dropped.
2. **CY-94 (formats, CLEARED WITH EDIT, O).** CY_EC: "The most commonly used syntax for eInvoicing in Cyprus is Peppol BIS Billing 3.0"; "Cyprus does not apply any national Core Invoice Usage Specifications (CIUS) or additional extensions beyond the European standard. It follows the Peppol BIS Billing 3.0 CIUS." I searched the page text for UBL and CII: neither appears. "UBL or CII" is removed.
3. **CY-98 (CLEARED WITH EDIT, O).** The Fonoa vendor link is replaced by the Commission VAT invoicing page (EC_INV, opened).
4. **CY-90 (CLEARED WITH EDIT, O).** EC_INV: "Electronic invoices are equivalent to paper invoices. Businesses are free to issue electronic invoices subject to acceptance by the recipient." No opened source mentions PDF. The text now says "electronic invoices need the customer's acceptance (EU VAT rules)" and no longer names PDF. The Cypriot implementing rule was not seen, so the wording says "EU VAT rules".
5. **CY-92 (CLEARED, O).** CY_EC: "There is currently no Business-to-Government (B2G) eInvoicing mandate for suppliers in Cyprus"; mandate table "B2G NO". The same page says "Discussions are ongoing regarding the introduction of a mandatory eInvoicing requirement for suppliers". The gov.cy extract about a bill making supplier e-invoicing mandatory could not be opened and has no date or stage: **not stated anywhere below.** The ongoing-discussions sentence is also not used (no date, no stage).
6. **CY-97 (type 'O' unsupported).** The exact URL appears in a search listing only; the host is refused. Change `type: 'O'` to `type: 'S'`. The "2024" in the title rests on one search summary (cover date 06/08/2024) and a newer upload exists, so I drop the year from the title.
7. **CY-935 retention.** Only a paraphrase; the same summary admits no source quotes the article. Left **not yet checked**. "Art. 43 and Annex Ten" must not be published yet.
8. **CY-932, 933, 934, 942.** Never opened; only conflicting or 2008 leads. Left **not yet checked**.
9. **CY-1251 air.** TEDB has no air-transport row for CY (I read all 33 rows). Left **not yet checked**; the 19% standard rate must not be inferred.
10. **TEDB date (products).** All CY rows are dated 2026/01/01, below the 1 July 2026 date of other countries. TEDB is the Commission's database and shows nothing newer for CY, so the cells are cleared as O with `TEDB situation 1 January 2026` written in each note. `products.js` has no date field; the note is the only place the date shows. The 0% items on food end on 31 December 2026 (TEDB comment), so the food cell is item-dependent and its note gives the end date and says TEDB does not say what applies afterwards.

---

## Results by target file and object

### A. `src/others.js` → `CY`: statuses, details, formats, channel

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | CY-92 | `b2g.status` (+ headline) | **CLEARED** (S→O) | Text stands (`status: 'voluntary'`, headline "Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them."). CY_EC: "There is currently no Business-to-Government (B2G) eInvoicing mandate for suppliers in Cyprus. However, since 18 April 2019, all central public sector bodies are required to receive and process structured eInvoices"; table "Business-to-Government (B2G) mandate … NO". | O, CY_EC |
| 2 | CY-89 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→O) | `'There is no B2B mandate, and the European Commission’s country page of 19 October 2026 gives no date for one.'` CY_EC: "There is no business-to-business (B2B) mandate."; "There are no current Business-to-Business (B2B) or Business-to-Consumer (B2C) eInvoicing mandates. It is optional, contingent on mutual business agreements". "1 July 2030" is not on the page and EUR-Lex could not be used, so it is removed. | O, CY_EC |
| 12 | CY-90 | `b2b.details[1]` | **CLEARED WITH EDIT** (L→O) | `'Electronic invoices are equivalent to paper invoices, but under EU VAT rules the customer must accept them.'` EC_INV (focus 4). PDF is not named. | O, EC_INV |
| 9 | CY-93 | `b2g.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Under Directive 2014/55/EU, transposed by the national law of 26 June 2019, every contracting authority must accept and process an EN 16931 e-invoice in public procurement above the EU thresholds. Suppliers may submit e-invoices voluntarily.'` Focus 1. | O, CY_EC |
| 10 | CY-94 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['EN 16931; Peppol BIS Billing 3.0 is the syntax most used (no national CIUS)']` Focus 2. | O, CY_EC |
| 11 | CY-95 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'Peppol Access Points or the national platform (Ministry of Finance, through the Cyprus Government gateway portal)'` CY_EC: "Suppliers may submit eInvoices voluntarily via the national platform or Peppol Access Points."; "manages a centralised platform, accessible via Peppol Access Points and the Cyprus Government gateway portal". | O, CY_EC |

### B. `src/others.js` → `CY`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 19 | CY-96 | `sources[0]` | **CLEARED WITH EDIT** (S→O) | Page opened, 200. Use the address the other countries use: `https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus`. | O, CY_EC |
| 20 | CY-97 | `sources[1]` | **CLEARED WITH EDIT** (S only) | Listed at the exact URL (GUIDE_OLD); host refused. Change `type: 'O'` to `type: 'S'` and the title to "VAT Guide: Fill in your VAT Return (Tax Department)" (focus 6). | S, GUIDE_OLD |
| 21 | CY-98 | `sources[2]` | **CLEARED WITH EDIT** (replace) | `{ title: 'VAT invoicing rules in the EU (European Commission)', url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en', type: 'O' }` Fonoa dropped. | O, EC_INV |

Paste-ready CY block (rows 2, 9 to 12, 19 to 21; other fields unchanged; `receiveOnly()` is replaced for CY by its spread with the changed fields only):

```js
  CY: std({
    vatIdExample: 'CY12345678L', suffix: 'Ltd', lastReviewed: '2026-12-10',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate.', details: ['There is no B2B mandate, and the European Commission’s country page of 19 October 2026 gives no date for one.', 'Electronic invoices are equivalent to paper invoices, but under EU VAT rules the customer must accept them.'], formats: [], channel: null },
    b2c: none(),
    b2g: { ...receiveOnly(), details: ['Under Directive 2014/55/EU, transposed by the national law of 26 June 2019, every contracting authority must accept and process an EN 16931 e-invoice in public procurement above the EU thresholds. Suppliers may submit e-invoices voluntarily.'], formats: ['EN 16931; Peppol BIS Billing 3.0 is the syntax most used (no national CIUS)'], channel: 'Peppol Access Points or the national platform (Ministry of Finance, through the Cyprus Government gateway portal)' },
    timeline: [],
    sources: [
      { title: 'eInvoicing in Cyprus (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus', type: 'O' },
      { title: 'VAT Guide: Fill in your VAT Return (Tax Department)', url: 'https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE922E632FCBE26EC2258B71002576D0/$file/ENG-%20%CE%9F%CE%B4%CE%B7%CE%B3%CF%8C%CF%82%20%CE%A6%CE%A0%CE%91.pdf?OpenElement=', type: 'S' },
      { title: 'VAT invoicing rules in the EU (European Commission)', url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en', type: 'O' },
    ],
  }),
```

Remove the comment line "growth-verification-3 section 4 … NOT ADDRESSED" when applying (the B2B headline is covered by `b2b.status`, GV4-1 row 8, and `b2b.details[0]`, row 2). Set `lastReviewed: '2026-12-10'` (the 2026-12-09 value in the other country notes is the record date; keep the profile date consistent with how COO applies it).

### C. `src/timeline.js` and `src/checklists.js`

No CY node and no CY checklist entry exist; none is needed. Nothing to paste. No date for a Cypriot B2B or B2G supplier mandate is supported by an opened source.

### D. `src/oss.js` → `PORTALS.CY`

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 22 | CY-1180 | `PORTALS.CY` | **CLEARED** (S, title at exact URL; medium) | OSS_PAGE: a search lists the exact URL with the title "VAT One Stop Shop (OSS / IOSS) - Tax Department - Gov.cy"; the summary says it links to the national platform (tax-oss.mof.gov.cy). Host refused, so it stays S. URL unchanged. Add `CY: 'S'` to `PORTAL_CHECK`. | S, OSS_PAGE |

### E. `src/products.js` (CY cells; none exist now)

All O (TEDB, my own request, `situationOn` 2026/01/01 on every CY row; focus 10). Each is **CLEARED WITH EDIT** (new cell, filled). Paste into the matching category blocks. Add a `// CV-CY rows 23 to 30` comment above them.

| Row | Ledger | Cat | Paste-ready cell | TEDB evidence |
|---|---|---|---|---|
| 23 | CY-1247 | food | `CY: { rate: null, basis: '', note: 'Foodstuffs (including beverages but excluding alcoholic beverages) are taxed at 5% (TEDB, situation 1 January 2026). Baby milk, baby and adult nappies, women’s hygiene products, and fresh vegetables and fruit are taxed at 0% until 31 December 2026; TEDB does not say what applies afterwards.' },` | Reduced 5.0 "Foodstuffs (including beverages but excluding alcoholic beverages) for human and animal consumption; live animals, seeds, plants and ingredients normally intended for use in the preparation of foodstuffs …"; comment "The sale of: baby milk, baby diapers, adult diapers, women hygiene products, fresh vegetable and fruits are liable at 0% until 31/12/2026". |
| 24 | CY-1248 | restaurant | `CY: { rate: 9, basis: REDUCED, note: 'Restaurant and catering services. TEDB notes that the supply of beverages may be excluded (TEDB, situation 1 January 2026).' },` | Reduced 9.0 "Restaurant and catering services, it being possible to exclude the supply of (alcoholic and/or non-alcoholic) beverages"; "Until 31/8/2022 was 5% - from 1/9/2022 is 9%". |
| 25 | CY-1249 | books | `CY: { rate: 3, basis: SUPER_REDUCED, note: 'Books, newspapers and periodicals under tariff codes 49.01 to 49.05, and audio books for disabled people (TEDB, situation 1 January 2026). TEDB shows no row for e-books.' },` | Super-reduced 3.0 "Books": "Books under tariff code 49.01-49.05 Audio books for persons with disability under tariff code 85.23"; "Newspapers" and "Periodicals": "under tariff code 49.01-49.05". |
| 26 | CY-1250 | medicines | `CY: { rate: 5, basis: REDUCED, note: 'Pharmaceutical products for health care, prevention and treatment, including contraception and sanitary protection (TEDB, situation 1 January 2026).' },` | Reduced 5.0 "Pharmaceutical products of a kind normally used for health care, prevention of illness and as treatment for medical and veterinary purposes, including products used for contraception and sanitary protection" (CN Chapter 30). The comment lists 0% measures that ended on 31 December 2025. |
| 27 | CY-1251 | air | none | **NOT YET CHECKED.** No air row in TEDB. |
| 28 | CY-1252 | transport | `CY: { rate: null, basis: '', note: 'City and rural buses are taxed at 5%. Taxis and tourist, excursion and intercity buses are taxed at 9% (TEDB, situation 1 January 2026). TEDB shows no row for other modes.' },` | Reduced 5.0 "Transport of passengers and their accompanying luggage": "City and rural buses"; Reduced 9.0, same category: "Urban/suburban/rural taxi / Touristic/excursion/intercity buses". |
| 29 | CY-1253 | accommodation | `CY: { rate: 9, basis: REDUCED, note: 'Hotels and similar establishments, holiday accommodation, and camping and caravan sites (TEDB, situation 1 January 2026).' },` | Reduced 9.0 "Accommodation provided in hotels and similar establishments, including the provision of holiday accommodation and the letting of places on camping or caravan sites"; "Until 31/8/2022 was 5% - from 1/9/2022 is 9%". |
| 30 | CY-1254 | culture | `CY: { rate: 5, basis: REDUCED, note: 'Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas and exhibitions (TEDB, situation 1 January 2026). The first 140 theatre and circus performances are taxed at 3%. Admission organised by non-profit organisations may be exempt.' },` | Reduced 5.0 "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions and similar cultural events and facilities"; Super-reduced 3.0 "140 first theatre and circus performances"; "Exempted" 0.0 (same admission category): "When organized by non-profit organizations and does not distort competition between them and profit organizations". |

Product records (add to the `RECORDS` array; all type O, checked '2026-12-09'):
```js
  // CV-CY rows 23 to 30 (TEDB, situationOn 2026/01/01; no national law opened)
  { cat: 'food', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 23' },
  { cat: 'restaurant', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 24' },
  { cat: 'books', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 25' },
  { cat: 'medicines', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 26' },
  { cat: 'transport', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 28' },
  { cat: 'accommodation', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 29' },
  { cat: 'culture', state: 'CY', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-CY row 30' },
```
Also update the header comment: CY now has seven cells (air not yet checked). Re-check the food cell after 31 December 2026: the note will then be out of date.

### F. `src/legal.js` → `cy`

Only the cleared rows are pasted, in MS_TOPICS order (content, deadline, simplified, retention, einvoice, reverse, rates, oss, smallbiz, reporting, penalties). Rows left out keep the "Not yet checked" display.

| Row | Ledger | Key | Verdict | Evidence |
|---|---|---|---|---|
| 14 | CY-931 | `main` | **CLEARED WITH EDIT** (S-p, medium) | CYLAW_VAT result title "Ο περί Φόρου Προστιθέμενης Αξίας Νόμος του 2000 - 95(I)/2000"; CYLAW_GAZ "Ε.Ε. Παρ.Ι(I), Αρ.3417, 7/7/2000 95(I)/2000". Title and number only; the text was not read. The researcher's "amended up to KDP 103/2026" is a single paraphrase and is left out. |
| 15 | CY-932 | `content` | **NOT YET CHECKED** | Only a 2008 leaflet lead and the EU-level list in EC_INV (not Cypriot law). |
| 3 | CY-933 | `deadline` | **NOT YET CHECKED** | The researcher's leads conflict (14 days, 15 days, 30 days); no verbatim text. No day count may be published. |
| 4 | CY-934 | `simplified` | **NOT YET CHECKED** | Only a 2008 leaflet paraphrase (EUR 85). |
| 5 | CY-935 | `retention` | **NOT YET CHECKED** | Focus 7. |
| 13 | CY-936 | `einvoice` | **CLEARED WITH EDIT** (O) | CY_EC and EC_INV (focuses 1 and 4). Article numbers and the law number were not seen. |
| 16 | CY-937 | `reverse` | **NOT YET CHECKED** | "Third Schedule" rests on one paraphrased guide extract. |
| 6 | CY-938 | `rates` | **CLEARED WITH EDIT** (O, rates only) | TEDB: STANDARD 19.0; REDUCED 9.0, 5.0 and 3.0; some listed supplies at 0.0 (key "Not applicable" or "Exempted"). The rate-setting article was not seen. |
| 17 | CY-939 | `oss` | **NOT YET CHECKED** | Only paraphrased summaries of the Tax Department OSS guide. |
| 7 | CY-940 | `smallbiz` | **NOT YET CHECKED** | EUR 15,600 is one paraphrased extract; sources in the research disagree on the scheme (national registration threshold versus the EU SME scheme). |
| 8 | CY-941 | `reporting` | **CLEARED WITH EDIT** (O, no real-time reporting only) | CY_EC: "VAT Real-time reporting system mandate … NO"; "Currently, there is no real-time reporting system in Cyprus." The return and EU sales list deadlines are two paraphrased extracts from one guide: not cleared. |
| 18 | CY-942 | `penalties` | **NOT YET CHECKED** | No invoice-penalty source found. |

Paste-ready (replace the `cy` entry's `main` and `topics`; `rules` and `lastAmendment` unchanged):
```js
  { id: 'cy', code: 'CY', name: 'Cyprus', level: 'ms', lang: ['Greek'], access: 'Free (cylaw.org); Greek only; the Tax Department publishes English guidance, not law',
    main: { title: 'Ο περί Φόρου Προστιθέμενης Αξίας Νόμος του 2000 (VAT Law)', cite: '95(I)/2000', url: 'https://www.cylaw.org/nomoi/enop/non-ind/2000_1_95/full.html', type: O, note: 'Title and number seen in CyLaw search results (the Law Office database; the page refuses the proxy) and in the gazette copy of 7 July 2000. The consolidated text, its amendments and the article numbers were not read.', checked: '2026-12-09', checkType: 'S' },
    rules: [], lastAmendment: null,
    // Country verification CY (CV-CY rows 6, 8, 13, 14, 10 December 2026). Cypriot government hosts and CyLaw refuse the proxy, so only
    // the rows backed by the Commission pages and TEDB are filled; every other topic is not yet checked.
    topics: {
      einvoice: { art: 'No B2B or B2C e-invoicing mandate. Public procurement: national law of 26 June 2019 (transposing Directive 2014/55/EU); central bodies receive EN 16931 e-invoices from 18 April 2019 and sub-central bodies from 18 April 2020; suppliers may send them voluntarily. Under EU VAT rules an electronic invoice needs the recipient’s acceptance. Article numbers not seen', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '19% standard; reduced 9%, 5% and 3%; 0% on some listed supplies (TEDB, situation 1 January 2026); the article that sets the rates was not seen', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'No real-time VAT reporting system (European Commission, 19 October 2026). The VAT return deadline and the article were not checked', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus', checked: '2026-12-09', checkType: 'O' },
    } },
```
The legal rows carry their own `checked` and `checkType`; no `verified.js` record is needed for them.

---

## G. `src/verified.js` (suggested batch)

```js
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
// add CV_CY to the merge list after CV_SK (and the others already merged)
```
- Apply each text edit together with its record. `RECORDS.CY['b2b.status']` and `['b2c.status']` (GV4-1) are kept.
- Set `PORTAL_CHECK.CY = 'S'` in `src/oss.js` (row 22). `PORTALS.CY` is unchanged.
- `STATUS_TYPE.CY = 'O'` is already set; `STATUS_CHECKED.CY` may stay '2026-11-29' or be set to '2026-12-09' (rows 1 and 2 re-read the status table: B2B NO, B2C NO, B2G NO, on the page last updated 19 October 2026).

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 2 | CY-92 (O), CY-1180 (S) |
| CLEARED WITH EDIT | 19 | CY-89, 90, 93, 94, 95, 96, 98, 931, 936, 938, 941, 97, 1247, 1248, 1249, 1250, 1252, 1253, 1254 |
| REJECTED | 0 | none |
| NOT YET CHECKED | 9 | CY-932, 933, 934, 935, 937, 939, 940, 942 (legal rows), CY-1251 (air) |

2 + 19 + 0 + 9 = 30.

Evidence: of the 21 cleared (with or without edit), 18 are O (CY-92; CY-89, 90, 93, 94, 95, 96, 98, 936, 938, 941, 1247, 1248, 1249, 1250, 1252, 1253, 1254) and 3 are S (CY-1180, CY-97, and CY-931 as S-p).

**CY verified: 21 cleared (18 O, 3 S), 19 cleared with edit, 0 rejected, 9 still not yet checked.**

Researcher findings I changed:
- CY-89: "1 July 2030" removed (no opened source); the "no date" part rewritten as a statement about the Commission page.
- CY-90: PDF no longer named; wording tied to "EU VAT rules", not to a Cypriot article.
- CY-93: "individual authorities or contracts may still require one" dropped (no opened source); "above EU thresholds" added.
- CY-97: type 'O' changed to 'S'; "2024" removed from the title.
- CY-931: cleared as S-p (two extracts agree on title and number). The "KDP 103/2026" amendment claim is not used.
- CY-935: researcher CORRECTED ("art. 43 and Annex Ten, six years"); I could not find a verbatim extract, so it stays not yet checked.
- CY-941: researcher's return and EU sales list deadlines not cleared (paraphrase only); only the no real-time reporting fact is used.
- CY-940, 937, 939: researcher CORRECTED on single paraphrased extracts; not cleared.
- CY-1252: cell kept with `rate: null` and the bus, taxi and coach split.
- CY-1251: not found, stays not yet checked (the researcher's "do not infer 19%" is kept).
- The gov.cy consultation on a bill for mandatory supplier e-invoicing, and the Commission's "discussions are ongoing" sentence, are not stated.

## Still open

1. The VAT Law 95(I)/2000 text (cylaw.org and mof.gov.cy refuse the proxy): content (CY-932), issue deadline (CY-933), simplified limit (CY-934), retention article (CY-935), reverse charge (CY-937), OSS (CY-939), small-business threshold (CY-940), return deadline and article (CY-941), penalties (CY-942).
2. Law 89(I)/2019 on e-invoicing in public procurement (title seen only as a search lead): number and article for CY-936.
3. Status and date of the bill that would make supplier e-invoicing mandatory (gov.cy, blocked).
4. TEDB shows CY only at 1 January 2026; recheck all seven product cells when the Commission updates CY, and the food cell after 31 December 2026.
5. Air passenger transport (CY-1251) and ferries: no TEDB row.
