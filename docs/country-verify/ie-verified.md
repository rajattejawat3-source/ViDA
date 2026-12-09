# IE Ireland: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for IE. I shared no notes with the researcher and did not read the researcher's saved copies (`scratchpad/ie/*.txt`).
Input:
- `docs/country-verify/ie-research.md` (31 ledger items, finished 9 December 2026).
- The 40 IE items in `docs/verification-ledger.json`. 31 are S or L and in scope (S 10, L 21). IE-318, IE-323, IE-324, IE-328, IE-1015, IE-1016 and IE-1018 to IE-1020 are O and out of scope; I re-read the ones my pages cover in passing (section I).
- The current text in `src/others.js` (`IE`, including the shared `receiveOnly()` B2G block), `src/legal.js` (`ie`), `src/timeline.js` (`ie-2028`), `src/oss.js` (PORTALS.IE, PORTAL_CHECK.IE 'S'), `src/products.js` (eight IE cells with PR-B records of 8 December 2026) and `src/verified.js` (ITEMS.IE, RECORDS.IE from `ec()` GV4-1 rows 23 and 24 and GV4-7, STATUS_CHECKED.IE '2026-11-28', no STATUS_TYPE.IE). There is no `src/ie.js`. IE has **no entries in `src/checklists.js`** and no national fields. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 31). Records use `ref: 'CV-IE row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/iev/`).
- **Blocked hosts.** I tried each Irish government host once. **www.revenue.ie** is refused by the agent proxy: `HTTP/1.1 403 Forbidden (agent proxy: no rule or network setting allows this host)`, `CONNECT tunnel failed, response 403`. The proxy also refused (CONNECT 403, curl 000) www.gov.ie, assets.gov.ie, enterprise.gov.ie, ogp.gov.ie, www.oireachtas.ie, data.oireachtas.ie and opac.oireachtas.ie. eur-lex.europa.eu answered HTTP 202 with an empty body (challenge); not needed and not worked around. I did not change the user agent, use another fetcher or call any internal service on these hosts. For them I used web-search extracts only (type **S**), limited to revenue.ie, gov.ie and ogp.gov.ie.
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase query that returns the official page, or a quoted fragment of it) or on two independent official extracts that agree (S-p, medium). The search tool's prose is a summary; one summary alone clears nothing. No vendor or adviser page was used.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| IE_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108889/eInvoicing+in+Ireland | 200 (194 KB). "Warren Vercruysse , last updated by Karen GRAY on Oct 19, 2026"; footer "UNVERIFIED / Last updated: Oct 20, 2026 13:23". |
| VATCA | https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html | 200 (2.7 MB). "Updated to 1 August 2026"; "Changes to legislation: as of 27 November 2026, this Act is up to date with all changes known to be in force." I read the contents, Schedules 1, 2 and 3 from this page. |
| VATCA s. n | https://revisedacts.lawreform.ie/eli/2010/act/31/section/{2, 6, 12, 16, 46, 66, 70, 76, 82, 91A, 91D, 91J, 115}/revised/en/html | 200 each (14 to 79 KB). |
| SI639 | https://www.irishstatutebook.ie/eli/2010/si/639/made/en/print | 200 (314 KB). Value-Added Tax Regulations 2010, as made. |
| SI458 | https://www.irishstatutebook.ie/eli/2012/si/458/made/en/print | 200 (42 KB). Value-Added Tax (Amendment) Regulations 2012. "Regulation 3 comes into operation on 1 January 2013." |
| SI258 | https://www.irishstatutebook.ie/eli/2019/si/258/made/en/print | 200 (45 KB). European Union (Electronic Invoicing in Public Procurement) Regulations 2019; "GIVEN under my Official Seal, 12 June, 2019." |

Search extracts (type S; revenue.ie, gov.ie and ogp.gov.ie refuse the proxy). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| IMPL | https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf | Title "VAT Modernisation: Implementation of eInvoicing in Ireland". Returned by every exact-phrase query below (2,400; Peppol default; Peppol Authority; Phase Three). An older edition is listed at …/vat/documents/implementation-einvoicing.pdf ("VAT Modernisation - Implementation of eInvoicing in Ireland"). |
| PR0210 | https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx | Title "Revenue confirms large corporates for Phase One of VAT Modernisation". **Exact** "On 10/02/2026, Revenue confirmed" returns it first. The Revenue slugs follow MMDDYY: pr-021626 (contraband, 16 Feb), pr-102226 (22 Oct), so pr-021026 = 10 February 2026. **S-q.** |
| PR1022 | https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-102226-vat-modernisation.aspx | Title "VAT Modernisation". Returned by the exact queries for 2,400, the Peppol default network and the Peppol Authority. Summary: the phased rollout announced in October 2025 is unchanged; regulations are in draft. |
| LCD | https://www.revenue.ie/en/vat/vida-vat-modernisation/large-corporates-vat-modernisation.aspx | Title "Large corporates for Phase One of VAT modernisation". Quoted: "The eInvoice must comply with the European Standard EN 16931 and exclude unstructured formats like PDF or scanned paper." (exact "must comply with the European Standard EN 16931" returns it first). **S-q.** Exact "managed by Large Corporates Division" + "1 January 2027" returns IMPL, PR0210 and LCD; summary: 1 January 2027 is the reference date for identifying Phase One businesses, no obligation starts that day. **S-p.** |
| PEPPOL | https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/peppol/index.aspx | Title "Peppol". **Exact** "Peppol Authority from 1 January 2027" returns IMPL, PEPPOL and PR1022; quoted: "Revenue intends to become Ireland's designated Peppol Authority from 1 January 2027, taking over from the Office of Government Procurement." **S-q.** **Exact** "Peppol will be the default network for sending eInvoices" returns PR1022, IMPL, PEPPOL and "Draft VAT Modernisation Regulations" (…/einvoicing/draft-vat-mod-reg.pdf); quoted: "Regulations will specify Peppol as the default transmission method, unless both parties to a transaction have agreed to use a different routing method." **S-q.** |
| N2400 | (IMPL, PR1022, PR0210, LCD) | **Exact** "Approximately 2,400 businesses will be required to issue eInvoices" returns IMPL, PR1022, PR0210 and LCD. **S-q.** |
| P3 | (IMPL, PR1022) and https://enterprise.gov.ie/en/publications/publication-files/retail-forum-vat-modernisation-presentation.pdf | Query with exact "Phase Three" and "1 July 2030" returns IMPL, the older edition and PR1022; the fragment "Phase Three begins on 1 July 2030, when the ViDA requirements become mandatory for cross-border EU transactions" came back twice. A separate gov.ie-limited query returned the Revenue slides on enterprise.gov.ie (title "VAT Modernisation presentation"): 1 November 2028 domestic, 1 November 2029 intra-EU traders, 1 July 2030 cross-border mandate. Two official extracts agree. **S-p (medium).** |
| TL | https://www.revenue.ie/en/vat/vida-vat-modernisation/vat-modernisation-timeline.aspx | Title "VAT Modernisation Timeline" at the exact URL. Summary: Phase One 1 Nov 2028 (about 2,400, receive duty for all), Phase Two 1 Nov 2029, Phase Three 1 July 2030, Peppol Authority 1 Jan 2027. **S** (title; the dates rest on the rows above). |
| OSS | https://www.revenue.ie/en/vat/vat-ecommerce/union-scheme/index.aspx | Title "Union scheme - One-Stop Shop" at the exact URL. Tax and Duty Manual "Union Scheme - One Stop Shop (OSS)" also listed. **S.** |
| OGP | https://ogp.gov.ie/einvoicing/einvoicing-and-public-bodies/ | Listed at the exact URL (title "Office of Government Procurement"). Quoted: "Ireland has chosen PEPPOL (Pan European Public Procurement Online) as the method of delivery of eInvoices to the public sector."; "Suppliers are not being mandated at this time to send eInvoices in Ireland." The page content is from 2019. **S.** |
| FB2026 | https://data.oireachtas.ie/ie/oireachtas/bill/2026/98/eng/ver_a/b98a26d.pdf (title "An Bille Airgeadais (Uimh. 2), 2026 Finance (No. 2) Bill 2026 Mar a leasaíodh") | Lead only. Summary: Part 3 "VAT modernisation" amends the VATCA from 1 January 2027. Not opened (host refused); not used for any row. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.revenue.ie | proxy 403 "no rule or network setting allows this host" |
| www.gov.ie, assets.gov.ie, enterprise.gov.ie, ogp.gov.ie | proxy CONNECT 403 |
| www.oireachtas.ie, data.oireachtas.ie, opac.oireachtas.ie | proxy CONNECT 403 |
| eur-lex.europa.eu | HTTP 202, empty body (challenge); not needed |
| revisedacts.lawreform.ie, www.irishstatutebook.ie, ec.europa.eu | **work** |

## Focus checks (answers first)

1. **Revenue VAT Modernisation phases: what clears without revenue.ie.**
   - **Phase One, 1 November 2028: CLEARED on O.** IE_EC: "From 1 November 2028, all businesses must be able to receive and process eInvoices. On the same date VAT-registered large businesses must issue eInvoices for domestic B2B transactions." The summary adds "large VAT-registered businesses, established in Ireland, will be required to implement mandatory eInvoicing and real-time reporting for domestic B2B transactions."
   - **Phase Two, 1 November 2029: CLEARED on O.** IE_EC: "This obligation will extend to all EU VAT-registered businesses engaged in intra-EU trade on 1 November 2029."
   - **The Phase One details are S only:** "about 2,400" (S-q, N2400), the Large Corporates Division test on 1 January 2027 (S-p, LCD) and Peppol as the default network (S-q, PEPPOL). None is on IE_EC.
   - **Peppol Authority from 1 January 2027: CLEARED, S-q only.** The exact phrase returns three Revenue documents and the quoted sentence uses "intends". IE_EC (O, 19 October 2026) still says "The Office of Government Procurement also operates the Irish Peppol Authority". That is consistent: the handover has not happened yet. Keep "intends".
   - **Phase Three, 1 July 2030: CLEARED, S-p (medium).** It rests on the Revenue extracts (P3) and the Revenue slides on enterprise.gov.ie. IE_EC mentions only the "ViDA implementation deadline in 2030". It cannot be O until revenue.ie or the enacted Act is readable.
   - **Not law yet.** The revised VATCA (O, current to 27 November 2026) has no e-invoicing obligation. A Finance (No. 2) Bill 2026 with a "VAT modernisation" Part exists (FB2026, lead only, not opened). Keep "(planned)" on every date, format and channel.
2. **Three B2G rows (CLEARED WITH EDIT, O).**
   - **IE-325, B2G details.** "Every contracting authority" is too wide. SI258 reg. 3(1) limits the duty to contracts under the four EU award Regulations, and IE_EC says "above EU Public Procurement thresholds". "Individual authorities or contracts may still require one" has no official support. IE_EC says the opposite: "Private suppliers are not legally required to issue eInvoices under EN 16931."
   - **IE-326, B2G formats.** "UBL or CII" is replaced by Peppol BIS Billing 3.0 with the NSSO and Local Government CIUS (IE_EC).
   - **IE-327, B2G channel.** No official page mentions a portal. IE_EC: "Ireland uses the Peppol eDelivery Network for transmitting eInvoices."
   - Because `receiveOnly()` is shared with other states, IE needs its own `b2g` object (section B). The headline (IE-324, O) is kept word for word.
3. **Press release title and date (CLEARED WITH EDIT, S-q).**
   - The title is "Revenue confirms large corporates for Phase One of VAT Modernisation". The date is **10 February 2026**: the exact-phrase "On 10/02/2026, Revenue confirmed" returns that page first, and the slug follows Revenue's MMDDYY pattern.
   - "pr-021026" is **not** 2 October 2026. The October 2026 release is PR1022 ("VAT Modernisation", 22 October 2026).
4. **Books rate (CLEARED WITH EDIT, O).**
   - s. 46(1)(ca) puts only Sch. 3 "paragraphs 7(a), 7A, 12 and 12A" at 9%. Sch. 3 para 7 lists "(a) … periodicals, (b) brochures, leaflets and programmes, (c) catalogues, including directories, and similar printed matter, (d) maps …, or (e) printed music …".
   - So printed brochures, leaflets, programmes and catalogues stay at **13.5%** (s. 46(1)(c)). Para 7A, "The electronic supply of — (a) periodicals, (b) brochures, leaflets and programmes, (c) catalogues …", is at 9%.
   - The current "Periodicals, brochures and catalogues are taxed at 9%" is wrong for printed brochures and catalogues.
5. **Legal rows from the VATCA revised to 1 August 2026 (all CLEARED WITH EDIT, O).**
   - I re-read each section myself. One correction to the research: the OSS sections are in **Part 10, Chapter 2** ("Special schemes for taxable persons supplying services to non-taxable persons, making intra-Community distance sales of goods …"), not Part 9 Chapter 2. Part 9 Chapter 2 is "Invoicing" (ss. 66 to 73).
   - The s. 6(1)(c) goods threshold applies "only if at least 90 per cent of the total annual turnover … is derived from the supply of taxable goods". I use that wording instead of "mainly goods suppliers".
   - Reg. 23 is read from S.I. 639/2010 as made plus S.I. 458/2012. No revised S.I. text exists on the open hosts, so later amendments are not checked (noted in the row).
6. **Revenue links that src/ marks O.** None was opened in this session: revenue.ie and ogp.gov.ie refuse the proxy. Per the house rule they become search-extract.
   - **Profile sources:** `others.js` IE `sources[0]`, `[1]` and `[2]` drop `type: 'O'` (no type). `sources[4]` keeps no type.
   - **Timeline node:** `timeline.js` `ie-2028` changes `source.type` from 'O' to 'S' and `conf` from 'high' to 'medium'.
   - Display note: `public/hub.js` lists only `type === 'O'` sources under "Official". After this change the four Revenue/OGP links show under "Other sources (not yet verified as official)" until someone opens revenue.ie. Only the Commission page (`sources[3]`, O) stays under Official, together with the VATCA main act from legal.js.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `IE`: status and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | IE-319 | `b2b.status` (+ headline) | **CLEARED** (S→O) | IE_EC status box: "Business-to-Business (B2B) mandate … NO / Phased implementation planned from November 2028"; "There is no business-to-business (B2B) mandate."; responsible authority for B2B "Office of the Revenue Commissioners". | O, IE_EC |
| 3 | IE-329 | `timeline[0]` | **CLEARED** (S→O) | IE_EC: "From 1 November 2028, all businesses must be able to receive and process eInvoices. On the same date VAT-registered large businesses must issue eInvoices for domestic B2B transactions." | O, IE_EC |
| 4 | IE-330 | `timeline[1]` | **CLEARED** (S→O) | IE_EC: "This obligation will extend to all EU VAT-registered businesses engaged in intra-EU trade on 1 November 2029." Optional precision (not counted): `{ date: 'Nov 2029 (planned)', text: 'Phase 2: extended to VAT-registered businesses in intra-EU trade.' }` | O, IE_EC |

### B. `src/others.js` → `IE`: B2B and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 2 | IE-320 | `b2b.details[0]` | **CLEARED** (O for 1 Nov 2028, receive duty and 1 Nov 2029; S-q for 2,400, Peppol default and Peppol Authority; S-p for the 1 January 2027 Large Corporates Division test and 1 July 2030) | Text stands. IE_EC (O); N2400; LCD; PEPPOL; P3. The weakest parts are S, so the record is S. | S, IMPL |
| 6 | IE-321 | `b2b.formats` | **CLEARED** (S-q) | LCD: "The eInvoice must comply with the European Standard EN 16931 and exclude unstructured formats like PDF or scanned paper." | S, LCD |
| 7 | IE-322 | `b2b.channel` | **CLEARED** (S-q) | PEPPOL: "Peppol will be the default network for sending eInvoices" (exact); "Regulations will specify Peppol as the default transmission method, unless both parties to a transaction have agreed to use a different routing method." | S, PEPPOL |
| 8 | IE-325 | `b2g.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Since 2019 contracting authorities and contracting entities must receive and process e-invoices that comply with EN 16931 for contracts covered by the EU public-procurement award rules (S.I. No. 258 of 2019, made 12 June 2019, transposing Directive 2014/55/EU; sub-central authorities from 18 April 2020). Suppliers are not obliged to send e-invoices, but are encouraged to.'` SI258 reg. 4: "A contracting authority or a contracting entity shall, where an electronic invoice complies with the European standard on electronic invoicing established under the Directive, receive and process the electronic invoice."; reg. 3(1) (the four award Regulations); reg. 3(6): "shall not apply to sub-central contracting authorities or contracting entities until 18 April, 2020." IE_EC: "Statutory Instrument 258/2019 , in effect from 12 June 2019"; "Businesses supplying goods or services to public authorities are encouraged to issue structured eInvoices"; "Private suppliers are not legally required to issue eInvoices under EN 16931." | O, IE_EC (SI258 O) |
| 9 | IE-326 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `['EN 16931 (Peppol BIS Billing 3.0; sector CIUS from the NSSO and Local Government)']` IE_EC: "Use of CIUS and Extensions … YES / PEPPOL BIS Billing 3.0."; "the Central Government agency (NSSO) has developed a CIUS"; "A specific CIUS has been developed by the Local Government". | O, IE_EC |
| 10 | IE-327 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `'Peppol eDelivery network (through a Peppol access point)'` IE_EC: "Ireland uses the Peppol eDelivery Network for transmitting eInvoices."; "Peppol Access Points facilitating eInvoice validation and forwarding to shared service systems". OGP (S) agrees. No portal in any official source. | O, IE_EC |

### C. `src/others.js` → `IE`: national fields

None. IE has no `national` entries and no ledger items for them.

### D. `src/others.js` → `IE`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 11 | IE-331 | `sources[0]` | **CLEARED WITH EDIT** (S only) | Title at the exact URL (IMPL); host 403. Remove `type: 'O'` (search extract; no type). | S, IMPL |
| 12 | IE-332 | `sources[1]` | **CLEARED WITH EDIT** (S-q) | Title "Peppol" at the exact URL; "intends … from 1 January 2027" is S-q (focus 1). Remove `type: 'O'`. | S, PEPPOL |
| 13 | IE-333 | `sources[2]` | **CLEARED WITH EDIT** (S only) | Listed at the exact URL (OGP); host refused. "Peppol Authority until the handover" agrees with IE_EC (O: OGP "operates the Irish Peppol Authority") and PEPPOL (S-q). The page content is from 2019. Remove `type: 'O'`. | S, OGP |
| 14 | IE-334 | `sources[3]` | **CLEARED** (S→O) | Opened, 200. Footer label "UNVERIFIED". | O, IE_EC |
| 15 | IE-335 | `sources[4]` | **CLEARED WITH EDIT** (S-q) | Title and date corrected (focus 3). No type (S), so it stays in the "other sources" group by display rule, but it is now an official, checked Revenue source. | S, PR0210 |

Paste-ready IE block (rows 8 to 15; other fields unchanged):

```js
    b2g: { status: 'voluntary', headline: 'Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to send them.', details: ['Since 2019 contracting authorities and contracting entities must receive and process e-invoices that comply with EN 16931 for contracts covered by the EU public-procurement award rules (S.I. No. 258 of 2019, made 12 June 2019, transposing Directive 2014/55/EU; sub-central authorities from 18 April 2020). Suppliers are not obliged to send e-invoices, but are encouraged to.'], formats: ['EN 16931 (Peppol BIS Billing 3.0; sector CIUS from the NSSO and Local Government)'], channel: 'Peppol eDelivery network (through a Peppol access point)' },
    sources: [
      { title: 'VAT Modernisation: Implementation of eInvoicing in Ireland (Revenue, 2026)', url: 'https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf' },
      { title: 'Peppol (Revenue): Revenue intends to become the Peppol Authority from 1 January 2027', url: 'https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/peppol/index.aspx' },
      { title: 'eInvoicing and public bodies (Office of Government Procurement, Peppol Authority until the handover)', url: 'https://ogp.gov.ie/einvoicing/einvoicing-and-public-bodies/' },
      { title: 'eInvoicing in Ireland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108889/eInvoicing+in+Ireland', type: 'O' },
      { title: 'Revenue confirms large corporates for Phase One of VAT Modernisation (Revenue press release, 10 February 2026)', url: 'https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the IE profile when the block is applied. `b2b`, `b2c`, `simplified` and `timeline` are unchanged, so no timeline test moves. `receiveOnly()` itself is not touched (other states use it).

### E. `src/checklists.js` and `src/timeline.js` → `ie-2028`

`src/checklists.js`: IE has no checklist items. Nothing to clear or add.

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| 5 | IE-777 | `ie-2028` | **CLEARED WITH EDIT** (O for issue, receive and 1 Nov 2029; S-q for 2,400; S-p for 1 July 2030) | Text, date and status stand. The Revenue page was never opened (revenue.ie 403): `source: { url: 'https://www.revenue.ie/en/vat/vida-vat-modernisation/vat-modernisation-timeline.aspx', type: 'S', conf: 'medium', label: 'Revenue: VAT modernisation timeline' }, checked: '2026-12-09', verifiedBy: 'CV-IE row 5 (1 November 2028 and 2029 O on the Commission page; 2,400 S-q; 1 July 2030 S-p)'`. IE_EC: "From November 2028, large VAT-registered businesses, established in Ireland, will be required to implement mandatory eInvoicing and real-time reporting for domestic B2B transactions." |

### F. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 23 | IE-1189 | `PORTALS.IE` | **CLEARED** (S) | Title "Union scheme - One-Stop Shop" at the exact URL (OSS). Address unchanged; `PORTAL_CHECK.IE` stays 'S'. |
| 24 | IE-1319 | `food.IE` | **CLEARED** (O) | VATCA Sch. 2 para 8(1) "A supply of food and drink of a kind used for human consumption, other than— …" (Part F excludes confectionery and bakery products "excluding bread"; Part E col. (2) keeps milk zero-rated). Sch. 3 para 3(5) "flour or egg based bakery products (including cakes, crackers, wafers and biscuits), but excluding … chocolates, sweets and similar confectionery"; para 3A "The supply of food supplements of a kind used for human oral consumption."; para 3(3) heated food, at 9% under s. 46(1)(cb). |
| 25 | IE-1320 | `restaurant.IE` | **CLEARED** (O) | s. 46(1)(cb) "9 per cent in relation to goods or services of a kind specified in paragraphs 3(1) , 3(3) and 13(3) of Schedule 3" (F106 "Substituted (1.07.2026) by Finance Act 2025 (18/2025), s. 71"). Sch. 3 para 3(1): restaurant or catering services "excluding— … (b) the supply of food and drink that falls within Part A of the food and drink table, and (c) the supply of food and drink that falls within column (1) of Part E of the food and drink table, but not including juices extracted from fruit." Part A: excise beverages; Part E col. (1): drinking water, juices and "beverages other than those specified in Part A or B"; Part B: tea and coffee "when supplied in drinkable form". |
| 26 | IE-1321 | `books.IE` | **CLEARED WITH EDIT** (O) | Focus 4. Paste-ready cell: `IE: { rate: null, basis: '', note: 'The item decides. Printed books, newspapers and audiobooks on physical media are zero-rated. The electronic supply of books (e-books), newspapers and audiobooks is also zero-rated under the VAT Consolidation Act 2010 (Sch. 2 para 9A). Periodicals (printed or electronic) are taxed at 9%. Printed brochures, leaflets, programmes, catalogues and directories are taxed at 13.5%; supplied electronically they are taxed at 9%.' },` Sch. 2 para 9: "printed books and booklets, including atlases and newspapers, and audiobooks supplied on physical means of support, but excluding— (a) … periodicals, brochures, catalogues, directories and programmes"; para 9A "The electronic supply of books, newspapers and audiobooks". |
| 27 | IE-1322 | `medicines.IE` | **CLEARED** (O) | Sch. 2 para 11(1): "The supply of medicine of a kind used for— (a) human oral consumption, or (b) human non-oral consumption when supplied for the purpose of— (i) hormone replacement therapy, or (ii) nicotine replacement therapy." Sch. 3 para 5: "Non-oral contraceptive products." Others: s. 46(1)(a) "23 per cent". |
| 28 | IE-1323 | `air.IE` | **CLEARED** (O) | Sch. 1 para 14, "Exemptions by derogation in accordance with Article 371 of the VAT Directive": "(3) Transporting passengers and their accompanying baggage." |
| 29 | IE-1324 | `transport.IE` | **CLEARED** (O) | As row 28. |
| 30 | IE-1325 | `accommodation.IE` | **CLEARED** (O) | Sch. 3 para 11: "the letting of immovable goods where the letting consists of the provision of holiday or guest accommodation in— (a) a hotel, (b) a guesthouse, (c) all or part of a house, (d) all or part of an apartment, or (e) another establishment, including the letting of a place in a caravan park or camping site." Not in s. 46(1)(ca) or (cb), so 13.5%. |
| 31 | IE-1326 | `culture.IE` | **CLEARED** (O) | Sch. 3 para 8: "(1) Promotion of, and admission to, showings of cinematographic films. (2) … live theatrical or musical performances, but excluding— (a) dances …"; "(3) Admission to fairgrounds or amusement parks"; "(4) Admission to — (a) exhibitions, of the kind normally held in museums and art galleries …". Not in (ca) or (cb), so 13.5%. |

Seven cells are right as they stand; only the books note changes. Product records (replace the PR-B lines 112 to 119 in `RECORDS`, or keep PR-B and add these as the later check; all type O, `url: IE_VCA`):
```js
  { cat: 'food', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 24' },
  { cat: 'restaurant', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 25' },
  { cat: 'books', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 26 (as edited)' },
  { cat: 'medicines', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 27' },
  { cat: 'air', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 28' },
  { cat: 'transport', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 29' },
  { cat: 'accommodation', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 30' },
  { cat: 'culture', state: 'IE', type: 'O', url: IE_VCA, checked: '2026-12-09', ref: 'CV-IE row 31' },
```

### G. `src/legal.js` → `ie`

All seven rows were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled), type O, `checked: '2026-12-09'`. Section URLs are on revisedacts.lawreform.ie (VATCA revised to 1 August 2026).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 16 | IE-1017 | `deadline` | **CLEARED WITH EDIT** (O) | `deadline: { art: 's. 70(1) and Reg. 23 of S.I. 639/2010: within the 15 days following the end of the month in which the goods or services were supplied (Reg. 23(a)); for payment received before the supply is completed, within the 15 days following the end of the month in which the payment was received (s. 70(2), Reg. 23(g)). Reg. 23 as amended by S.I. 458/2012; later amendments not checked.', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/70/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 70(1)(a): "shall be issued within such time after the date of supplying goods or services as may be specified by regulations"; SI639 Reg. 23(a) "within the 15 days following the end of the month during which the goods or services were supplied, in the case of an invoice required to be issued in accordance with section 66(1) or 86 of the Act"; (g) "within the 15 days following the end of the month during which the payment was received, in the case of an invoice required to be issued in accordance with section 70(2)". SI458 reg. 2(c) inserted (ca), (cb) and deleted (d); (a) and (g) untouched. |
| 17 | IE-1021 | `reverse` | **CLEARED WITH EDIT** (O) | `reverse: { art: 's. 12 (the customer accounts for VAT on services received from a supplier established outside the State); s. 16 domestic reverse charge: greenhouse gas emission allowances (16(2)), construction operations received by a principal under RCT (16(3)), scrap metal (16(4)), construction work between connected persons (16(5)), gas and electricity supplied to taxable dealers (16(6)), gas and electricity certificates (16(7))', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/16/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 12(1): "receives a service from a supplier established outside the State … then the person is accountable for, and liable to pay, the tax chargeable in the State". s. 16(2) to (7) each: "the recipient shall, in relation to that supply, be an accountable person … and shall be liable to pay the tax chargeable". s. 16(1): F39 "Repealed (1.08.2026) by National Treasury Management Agency (Miscellaneous Provisions) Act 2026 (22/2026)". |
| 18 | IE-1022 | `rates` | **CLEARED WITH EDIT** (O) | `rates: { art: 's. 46(1): 23% standard; 13.5% (Sch. 3); 9% (Sch. 3 paras 7(a), 7A, 12 and 12A, and since 1 July 2026 paras 3(1), 3(3) and 13(3); also, until 31 December 2030, gas and electricity (para 17(2) and (3)) and para 9B); 4.8% livestock; 0% (Sch. 2)', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/46/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 46(1)(a) "23 per cent"; (b) "zero per cent"; (c) "13.5 per cent … Schedule 3"; (ca) "9 per cent … paragraphs 7(a), 7A, 12 and 12A"; (caa) "from 1 May 2022 to 31 December 2030, 9 per cent … paragraph 17(2) and (3)"; (cac) "from 26 November 2025 to 31 December 2030, 9 per cent … paragraph 9B"; (cb) "9 per cent … paragraphs 3(1) , 3(3) and 13(3)" (F106, 1.07.2026); (d) "4.8 per cent … livestock". |
| 19 | IE-1023 | `oss` | **CLEARED WITH EDIT** (O; corrects the research's "Part 9") | `oss: { art: 'Part 10, Chapter 2: s. 91A definitions; ss. 91B and 91C non-Union scheme; ss. 91D and 91E Union scheme; s. 91G electronic interfaces; ss. 91I to 91K import scheme (IOSS)', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/91D/revised/en/html', checked: '2026-12-09', checkType: 'O' },` Contents: "PART 10 Special Schemes … Chapter 2 Special schemes for taxable persons supplying services to non-taxable persons, making intra-Community distance sales of goods, making certain domestic supplies of goods or importing goods 91A. Definitions. 91B. Non-Union scheme … 91D. Union scheme (where the State is Member State of identification). … 91G. Electronic interfaces facilitating distance sales of goods. … 91I. Import scheme - interpretation and general provisions. 91J. Import scheme …". s. 91D(1)(a): "A taxable person may opt to apply the Union scheme to his or her qualifying supplies of scheme services, intra-Community distance sales of goods and qualifying domestic supplies of goods". |
| 20 | IE-1024 | `smallbiz` | **CLEARED WITH EDIT** (O) | `smallbiz: { art: 's. 6(1)(c) and (d) with s. 2(1): not an accountable person, unless electing, where turnover in the current or previous calendar year has not exceeded €85,000 (goods threshold, where at least 90% of turnover is from taxable goods) or €42,500 (services threshold); thresholds since 1 January 2025 (Finance Act 2024, s. 78). ss. 92B to 92D: cross-border special scheme for small enterprises', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/6/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 2(1): "“goods threshold” means F9 [ €85,000 ]"; "“services threshold” means F9 [ €42,500 ]"; F9 "Substituted (1.01.2025) by Finance Act 2024 (43/2024), s. 78". s. 6(1) "shall not, unless they otherwise elect … be accountable persons"; (c)(ii) "only if at least 90 per cent of the total annual turnover … is derived from the supply of taxable goods"; (d) "has not exceeded, in the current calendar year or the previous calendar year, the services threshold". Contents: "Chapter 5 Cross-border special scheme for small enterprises 92B. … 92D." Finance (No. 2) Act 2026 changes not checked (Oireachtas refused). |
| 21 | IE-1025 | `reporting` | **CLEARED WITH EDIT** (O) | `reporting: { art: 'No real-time or e-invoice reporting in force (planned from 1 November 2028 for Phase One businesses). s. 76(1): VAT return and payment within 9 days after the 10th day of the month following the taxable period; s. 82: statement of intra-Community supplies of goods, for monthly supplies by the 23rd day of the following month (s. 82(3)(a)); s. 83: statement of intra-Community supplies of services', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/76/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 76(1): "within 9 days immediately after the 10th day of the month immediately following a taxable period— (a) furnish to the Collector-General a true and correct return". s. 82(3)(a): "the deadline referred to in subsection (2) is the 23rd day of the month immediately following the end of that calendar month." Contents: "83. Statement of intra-Community supplies of taxable services." IE_EC: "Currently, there is no real-time reporting system in Ireland."; "From November 2028, large VAT-registered businesses … mandatory eInvoicing and real-time reporting". "VIES" dropped from the row (not in the Act's wording). |
| 22 | IE-1026 | `penalties` | **CLEARED WITH EDIT** (O) | `penalties: { art: 's. 115(1)(a): €4,000 for not complying with the invoicing rules (Part 9, Chapter 2, ss. 66 to 73) or the regulations on them; s. 115(2): €4,000 for an unregistered person who issues an invoice showing VAT', url: 'https://revisedacts.lawreform.ie/eli/2010/act/31/section/115/revised/en/html', checked: '2026-12-09', checkType: 'O' },` s. 115(1)(a): "… or Chapter 2 , 3 , 6 or 7 of Part 9 or any provision of regulations in regard to any matter to which those sections or Chapters relate shall be liable to a penalty of € 4,000." Contents: "Chapter 2 Invoicing 66. … 73." s. 115(2): "A person who is not a registered person and who, on or after 1 November 1972, issues an invoice in which an amount of tax is stated shall be liable to a penalty of €4,000." |

Side note, out of scope (no ledger item): `ie.rules[0].title` says "Reg. 20 was substituted from 1 January 2013". SI458 reg. 3(a) **amends** Reg. 20: it inserts para (2A) and substitutes para (6) (with (6A), (6B)); reg. 1(2) "Regulation 3 comes into operation on 1 January 2013". Suggested title: `'Value-Added Tax Regulations 2010 (Reg. 20 was amended from 1 January 2013 by S.I. 458/2012; the made text is not current)'`.

---

## H. `src/verified.js` (suggested batch)

```js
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
// add CV_IE to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_IE]
```

- Apply each text edit together with its record. `RECORDS.IE` from GV4-1 (`b2c.status`, `b2g.status`) and GV4-7 (`simplified`) are kept.
- `ITEMS.IE` (`b2b.status`, `b2b.details[0]`, `timeline[0]`, `timeline[1]`) can stay; CV_IE now carries records for all four (three O, one S).
- **Set `STATUS_TYPE.IE = 'O'`** and `STATUS_CHECKED.IE = '2026-12-09'`. The headline ("No B2B e-invoicing mandate today. Revenue plans a phased start from November 2028.") is fully on IE_EC (row 1).
- `PORTALS.IE`: no change; `PORTAL_CHECK.IE` stays 'S' (row 23). Timeline node: section E. Legal rows: section G. Product cells and records: section F.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| IE-323 | `b2c.status` | Stands. IE_EC: "Business-to-Consumers (B2C) mandate … NO"; "There is no business-to-consumer (B2C) mandate." |
| IE-324 | `b2g.status` | Stands. IE_EC: "Business-to-Government (B2G) mandate … NO"; "since June 2019, all public sector entities are required to receive and process structured eInvoices compliant with the European standard (EN 16931)". |
| IE-1015 | `ie.main` | Stands. VATCA: "Updated to 1 August 2026"; up to date "as of 27 November 2026". |
| IE-318, 328, 1016, 1018 to 1020 | rate, simplified, legal rows | Not re-read (no change suggested). |

---

## Pro version facts (Ireland)

Only what official sources show. "O" = opened by me; "S-q" / "S-p" as above.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | B2B plan | **CLEARED** (O; 2,400 S-q) | "From 1 November 2028 all businesses must be able to receive e-invoices, and large VAT-registered businesses (about 2,400) must issue them for domestic B2B sales and report data in real time. From 1 November 2029 this extends to VAT-registered businesses in intra-EU trade." IE_EC; N2400. |
| P1.2 | Phase Three | **CLEARED** (S-p, medium) | "From 1 July 2030 the EU ViDA rules apply to cross-border EU B2B transactions." P3. |
| P1.3 | Not law yet | **CLEARED** (O, negative) | The VATCA revised to 1 August 2026 (current to 27 November 2026) has no e-invoicing obligation; Revenue's regulations are in draft (PR1022, S). Do not cite section numbers for the future mandate. |
| P2.1 | Format | **CLEARED** (S-q) | "EN 16931 structured e-invoices; PDF or scanned paper do not qualify." LCD. |
| P2.2 | Network | **CLEARED** (S-q) | "Peppol is the default network unless both parties agree another routing method; it is also the mandated way to report data to Revenue." PEPPOL. Revenue intends to be Peppol Authority from 1 January 2027 (S-q). |
| P3.1 | Today's e-invoices | **CLEARED** (O) | IE_EC: "Issuing invoices or other documents electronically is subject to an agreement between the parties involved." |
| P3.2 | B2G | **CLEARED** (O) | Section B row 8 wording; Peppol BIS Billing 3.0 with NSSO and Local Government CIUS. |
| P4.1 | Issue deadline | **CLEARED** (O) | Section G row 16. |
| P4.2 | Simplified invoice content | **CLEARED** (O) | SI458 Reg. 20(2A): "(a) the date of issue, (b) a sequential number that uniquely identifies the invoice, (c) the full name, address and registration number of the person who supplied the goods or services, (d) a description of the goods or services supplied, and (e) the tax payable or the consideration exclusive of tax". |
| P4.3 | Margin-scheme endorsements | **CLEARED** (O) | SI458 Reg. 20(6), (6A): "Margin scheme — Auction goods"; "Margin scheme — Works of Art", "Margin scheme — Collectors’ items and antiques" or "Margin scheme — Second-hand goods". |
| P5.1 | Rates for invoice lines | **CLEARED** (O) | Section G row 18; restaurant, hot food and hairdressing at 9% since 1 July 2026. |
| P5.2 | Penalty | **CLEARED** (O) | Section G row 22. |
| P5.3 | Business identifier in 2027 | **Not cleared** | One extract in the research only; not re-found by me. |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 15 | IE-319, 320, 321, 322, 329, 330, 334, 1189, 1319, 1320, 1322, 1323, 1324, 1325, 1326 |
| CLEARED WITH EDIT | 16 | IE-325, 326, 327, 331, 332, 333, 335, 777, 1017, 1021, 1022, 1023, 1024, 1025, 1026, 1321 |
| REJECTED | 0 | (none) |
| NOT YET CHECKED | 0 | (none) |

15 + 16 = 31 in-scope ledger items.

Evidence types:
- **Cleared without edit (15):** 11 O (IE-319, 329, 330, 334 and the seven product cells) and 4 S (IE-320, 321, 322 and 1189).
- **Cleared with edit (16):** 11 O (IE-325, 326, 327, the seven legal rows and IE-1321) and 5 S (IE-331, 332, 333, 335 and 777).

**IE verified: 31 cleared (22 O, 9 S), 16 cleared with edit, 0 rejected, 0 still not yet checked.**

Where I differ from the researcher:
- **IE-1023:** the OSS sections are in Part 10, Chapter 2, not "Part 9 Chapter 2".
- **IE-1024:** "mainly goods suppliers" is replaced by the Act's 90% test.
- **IE-1025:** "VIES" is dropped and s. 83 (services) added. The s. 82 deadline is stated for monthly supplies.
- **IE-1022:** the time-limited 9% rates (gas and electricity, para 9B) to 31 December 2030 are added.
- **IE-1017:** "later amendments not checked" is added, because only S.I. 639/2010 as made and S.I. 458/2012 were read.
- **IE-777 and sources[0] to [2]:** no O record exists from any session I could reproduce, so they are downgraded to S as the brief requires.
- **IE-320 and IE-777, Phase Three:** cleared S-p (Revenue extracts plus the Revenue slides on enterprise.gov.ie). The researcher had only a paraphrase.
- **IE-335:** the date is confirmed by an exact-phrase hit (S-q), not only one extract.

## Still open

1. **revenue.ie** (proxy 403): open IMPL, PR0210, PR1022, PEPPOL, LCD and TL to raise IE-320, 321, 322, 331, 332, 335 and 777 to O, and to read the draft VAT Modernisation Regulations (…/einvoicing/draft-vat-mod-reg.pdf).
2. **Finance (No. 2) Bill / Act 2026** (data.oireachtas.ie refused): its "VAT modernisation" Part (from 1 January 2027) and any Budget 2027 change to thresholds or rates. The revised VATCA is updated only to 1 August 2026. This is a lead for `ie.lastAmendment` (null today).
3. **S.I. 639/2010 Reg. 23** after 2012: no revised S.I. text was available.
4. **ogp.gov.ie** content is from 2019. After 1 January 2027, re-check `sources[2]` and the "until the handover" wording.
