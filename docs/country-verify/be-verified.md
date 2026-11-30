# BE Belgium: independent verification (wave 1)

Verifier brief, Growth house rules. Verifier: independent of the researcher, with no shared notes. Date: **30 November 2026**. Branch team-updates-11.
Input: `docs/country-verify/be-research.md` (49 rows), the 49 ledger items with `scope` "BE" in `docs/verification-ledger.json`, and the current text in `src/others.js` (BE), `src/timeline.js` (`be-2026`), `src/legal.js` (`be`), `src/oss.js` (PORTALS.BE), `src/products.js` (CELLS) and `src/verified.js`.

## Method

- I opened every page myself with curl's default user-agent and no extra headers. I did not reuse any researcher quote. Every quote below comes from my own copy of the page or from my own search extract.
- **O** means I opened the page (HTTP 200, real content). **S** means I saw only a search extract. **S-q** is a verbatim extract (a quoted fragment or the official document title). **S-p** means two independent official extracts agree (medium confidence).
- **TEDB:** I sent my own POST to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch` with dateTo 2026/11/30 for all member states and got HTTP 200. The request shape was copied from the earlier round's saved request. Every BE row shows situationOn 2026/07/01. I did not read the researcher's saved response.
- No bot check, challenge page or proxy refusal was worked around. No personal data was sent in any request.
- Row numbers ("row n") follow the researcher's file. Record refs read "CV-BE row n".

### Pages I opened (O, HTTP 200, 2026-11-30)

| Short name | URL | Page date seen |
|---|---|---|
| [WHEN] | https://einvoice.belgium.be/en/article/when-e-invoicing-mandatory | 09/10/2024 |
| [B2B] | https://einvoice.belgium.be/en/article/structured-electronic-invoices-between-companies-are-compulsory-2026 | footer "Copyright © 2026 - SPF Stratégie et Appui" |
| [FAQB2B] | https://einvoice.belgium.be/en/FAQ/general-questions-b2b | – |
| [FAQSPEC] | https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing | – |
| [FAQPEP] | https://einvoice.belgium.be/en/FAQ/general-questions-about-peppol | – |
| [FAQEREP] | https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting | – |
| [GOV] | https://einvoice.belgium.be/en/article/e-invoicing-government | – |
| [SEND] | https://einvoice.belgium.be/en/article/how-do-you-send-your-e-invoice-administration | – |
| [KEEP] | https://einvoice.belgium.be/en/article/how-do-i-keep-invoices-received-electronic-invoicing | 08/04/2026 |
| [TOL] | https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026 | 18/12/2025 |
| [MERC] | https://einvoice.belgium.be/en/article/mercurius-electronic-mail-room-our-public-entities | 05/11/2019 |
| [EC] | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium | "Last updated: Oct 16, 2026" |
| [TEDB] | https://ec.europa.eu/taxation_customs/tedb/#/vat-search (data: rest-api/vatSearch, dateTo 2026/11/30) | situationOn 2026/07/01 |

### Blocked for me (not worked around)

- **Proxy refused (CONNECT 403):** www.dekamer.be (56K1846001.pdf), www.lachambre.be, financien.belgium.be (165-oss-registratie.pdf), finance.belgium.be, efactuur.belgium.be, vat-one-stop-shop.ec.europa.eu, www.taxually.com.
- **Challenge page** ("testing whether you are a human visitor"): www.ejustice.just.fgov.be (Justel RD No. 1 `1992003823`; VAT Code `1969070301`) and finances.belgium.be.

---

## Focus points (answers to the brief)

1. **Simplified invoice: €100, not €125. CLEARED WITH EDIT (S-q).** My Justel search extract for RD No. 1, art. 13 reads: "le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée". [FAQSPEC] Q18 (O) confirms that art. 13 RD1 simplified invoices still exist and must also go "(at least) via the Peppol-BIS format". I found no official source for €125 as a simplified-invoice limit. €125 (including VAT) appears only in the FPS Finance rule on invoices to private persons for work on vehicles (see row 20). The €125 text is wrong. The edit carries type S, because the Justel page itself serves a challenge.
2. **B2G below €3,000 since 1 March 2024: CLEARED WITH EDIT (O).** [WHEN] and [GOV] both say: "The obligation generally applies to contracts with a value of EUR 3,000 or more (excluding VAT). However, contracting authorities can be stricter … Federal contracting authorities have also had to impose electronic invoicing below €3,000 since 1 March 2024." The current "exempt at federal level" (b2g.details[0]) is the **opposite** of the official text and must change.
3. **Penalty tolerance: CLEARED WITH EDIT (O + S-q).** [TOL] (O) says "first three months of 2026", gives the conditions and says "Under no circumstances will we grant a general postponement". [FAQB2B] (O) says "flexibility till 30 June 2026" for self-billing. Its end is also confirmed by the official FPS BOSA news title "Einde van de algemene tolerantieperiode voor e-facturering" (efactuur.belgium.be, S-q title; host refused, so not opened). I added one clause to the researcher's wording ("this general tolerance has ended").
4. **Mercurius to Dec 2026 / FPS Finance from 1 Jan 2027: CLEARED WITH EDIT (O), with a scope correction.** [EC] says "This involved the Mercurius platform (until December 2026), the transition to a new platform for Contracting Authorities" and "Contracting Authorities can use this platform or another Peppol-enabled commercial solution". **However**, the 1 January 2027 sentence sits under "Responsible authority … responsible for overseeing and implementing eInvoicing regulations in the country. Federal Public Service Policy and support (BOSA) … As from 1 January 2027, the FPS Finances will be the responsible authority." It is about the national e-invoicing authority (it replaces FPS BOSA), **not** the B2G platform. It must not be written as "FPS Finance takes over from Mercurius". See row 22 for the wording.
5. **E-reporting bill (BE-24, BE-37, BE-893): CLEARED WITH EDIT (S).** The official PDF title in my search is verbatim: "27 oktober 2026 27 octobre 2026 1846/001 DOC 56 1846/001 DOC 56 04738". Two dekamer extracts give the start date of 1 January 2028, and [EC] (O, "by 2028") and [FAQEREP] (O, "timing: 2028") agree, so the date is S-p (medium). **Committee report of 20 November 2026: not found.** My extracts show the Chamber's recent-publications list dating the document 20/11/2026. That is a listing date, not a committee report, and is the likely source of the error. Remove the sentence. One extra point (lead only; the source text is garbled): the bill appears to align part of the scheme with the EU ViDA reporting date of 1 July 2030. I recommend no text on this until the PDF can be opened.
6. **The 8 product-rate cells: all CLEARED, 3 with an edit to the note (O, TEDB).** See section 8. Rates and basis match TEDB; the edits only tighten the notes.
7. **Replacing the Taxually source: CLEARED WITH EDIT.** Remove the vendor link. Add [FAQEREP] and [TOL], both opened by me (O).
8. **changes[0] type mismatch: CONFIRMED. CLEARED WITH EDIT.** `src/others.js` BE `changes[0]` has `type: 'O'`, but nobody in the programme has opened the PDF. The proxy refused it for both the researcher and me, and `src/verified.js` ITEMS lists `changes[0]` as a GV1-3 search-extract check. It must read `type: 'S'`.

### Corrections where I differ from the researcher

- **BE-887 retention: REJECTED.** Official sources conflict. [KEEP] (O, dated 08/04/2026) says "keep all invoices and copies of invoices for seven years", but my FPS Finance search extract ("Boekhouding en facturering", finance.belgium.be/en/node/203) gives "10 jaar" for invoices, copies and books. This needs the art. 60 VAT Code text before anything is published.
- **BE-28 b2c detail: REJECTED.** The building-work exception is unconfirmed. My extract of the same FPS Finance page describes the vehicle exception as covering vehicles "whether new or used", which conflicts with the researcher's "new means of transport". It is S only and not verbatim. Interim wording is given below (no record).
- **BE-892 smallbiz:** cleared without "art. 56bis". The article appears in no verbatim extract.
- **BE-888 einvoice:** the current legal row URL ([WHEN]) does not contain "53" at all. Point it to [FAQB2B], which carries the article citation.
- **BE-38 national[0]:** cleared for the scheme ID 0208 only. BT-30 is on no official page.

---

## 1. `src/others.js` → `BE`

### 1.1 `b2b`

| row | id | key | verdict | type | my evidence (quote) |
|---|---|---|---|---|---|
| 1 | BE-19 | b2b.status (status + headline) | **CLEARED** | O | [WHEN]: "As from 1 January 2026, structured electronic invoicing will be compulsory for nearly all transactions between Belgian enterprises liable to VAT (B2B)." [EC]: "Business-to-business (B2B) eInvoicing became mandatory in Belgium on 1 January 2026, as prescribed in the federal law modifying the vat code of 06.02.2024" |
| 15 | BE-20 | b2b.details[0] | **CLEARED** | O | [FAQB2B] Q2: "VAT-registered persons not established in Belgium without a permanent establishment, even if they are identified for VAT purposes in Belgium, are not subject to the obligation. The law is still being amended on this point." |
| 16 | BE-21 | b2b.details[1] | **CLEARED** | O | [EC]: "Peppol is the primary format and transmission method in Belgium: no entity can solely decide to derogate to it. Alternative formats and transmission methods can only be used when there is a mutual agreement between parties, and the alternative format can be converted to EN16931." |
| 17 | BE-22 | b2b.details[2] | **CLEARED** | O | [EC]: "eInvoicing applies to all local B2B VAT transactions in Belgium unless exempt under article 44 of the Belgian VAT Code" and "Excluded suppliers are foreign entities solely registered for VAT in Belgium, Belgian entities conducting certain VAT-exempt activities, bankrupt entities, and those under a special flat-rate scheme, which will be abolished in 2028." (An optional addition, "and businesses under the special flat-rate scheme", is also covered by this quote.) |
| 14 | BE-23 | b2b.details[3] | **CLEARED WITH EDIT** | O (+ S-q for "ended") | [TOL]: "the FPS Finance will show tolerance during the first three months of 2026 and will not apply penalties for any offence relating to the new obligation of e-invoicing. This tolerance is granted provided that the enterprise can demonstrate that it has taken steps in a timely and reasonable manner" and "The offences must be specific to the new obligation" and "Under no circumstances will we grant a general postponement." [FAQB2B]: "the administration will exercise flexibility till 30 June 2026". Official title (S-q): "Einde van de algemene tolerantieperiode voor e-facturering" (efactuur.belgium.be/nl/news/einde-van-de-algemene-tolerantieperiode-voor-e-facturering). |
| 8 | BE-24 | b2b.details[4] | **CLEARED WITH EDIT** | S (S-q title; S-p date) | See focus point 5. The committee-report sentence is removed. |
| 18 | BE-25 | b2b.formats | **CLEARED** | O | [EC]: "Mandatory support of EN 16931 (CIUS Peppol BIS Invoice on Peppol network) for both B2G and B2B mandate." "Belgium uses a predefined format called Peppol BIS BILLING 3.0 … This format follows the European standard (EN 16931)" |
| 19 | BE-26 | b2b.channel | **CLEARED** | O | [B2B]: "Structured electronic invoices will be sent via a decentralised network called Peppol." |

Paste-ready (b2b.details):
```js
// details[3] (row 14)
'During the first three months of 2026 the FPS Finance applied no penalties for offences specific to the new obligation, provided the business could show it had taken timely and reasonable steps to comply. There was no general postponement, and this general tolerance has ended. Flexibility for self-billing ran until 30 June 2026.',
// details[4] (row 8)
'A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. It is a bill, not law.',
```

### 1.2 `b2c`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 2 | BE-27 | b2c.status | **CLEARED** | O | [WHEN]: "The obligation to issue structured electronic invoices does not apply to supplies of goods or services provided to individuals for their private use (“B2C” or “business-to-consumer”)." [EC]: "There is no business-to-consumer (B2C) eInvoicing mandate." |
| 20 | BE-28 | b2c.details[0] | **REJECTED** | S only (not verbatim) | The building-work exception is not confirmed anywhere. The vehicle exception appears only in a non-verbatim search summary of finance.belgium.be/en/node/203: no invoicing obligation for supplies to natural persons for private use, except vehicles ("whether new or used") and parts, accessories and work on them "for more than 125 euro (including VAT)". That conflicts with the researcher's "new means of transport". It stays not yet checked. |

Interim wording for BE-28 (no record; it stays "Not yet checked"). This removes the unconfirmed claim:
```js
b2c: none(['Retailers generally need not issue an invoice to private individuals for their private use; there are exceptions, for example for vehicles.']),
```

### 1.3 `b2g`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 3 | BE-29 | b2g.status (status + headline) | **CLEARED WITH EDIT** | O | [EC]: "The Royal Decree of March 9, 2022 further expands this obligation, introducing a phased implementation based on contract value and publication date. Suppliers must issue eInvoices for tenders, except for contracts below EUR 3 000". [WHEN] / [GOV]: "(1) The obligation generally applies to contracts with a value of EUR 3,000 or more (excluding VAT). However, contracting authorities can be stricter by including a provision to this effect in the contract documents. Federal contracting authorities have also had to impose electronic invoicing below €3,000 since 1 March 2024." |
| 13 | BE-30 | b2g.details[0] | **CLEARED WITH EDIT** | O | As row 3. The current "exempt at federal level" contradicts the source. |
| 21 | BE-31 | b2g.formats | **CLEARED** | O | [EC]: "… for both B2G and B2B mandate." |
| 22 | BE-32 | b2g.channel | **CLEARED WITH EDIT** | O | [EC]: "A central Peppol-enabled platform for Contracting Authorities has been set up. … Contracting Authorities can use this platform or another Peppol-enabled commercial solution." "This involved the Mercurius platform (until December 2026), the transition to a new platform for Contracting Authorities". [MERC]: "Mercurius receives invoices sent to Belgian public entities and passes them on to their recipients." |
| – | (new) | b2g.details[1] | **CLEARED (new text)** | O | [EC], "Responsible authority": "Federal Public Service Policy and support (BOSA) … As from 1 January 2027, the FPS Finances will be the responsible authority." |

Paste-ready:
```js
b2g: { status: 'mandatory',
  headline: 'E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by contract value and publication date. Contracts below EUR 3,000 excluding VAT are generally exempt, but contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024.',
  details: [
    'The obligation generally applies to contracts of €3,000 or more excluding VAT. Contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024.',
    'From 1 January 2027 the FPS Finance replaces the FPS BOSA as the authority responsible for e-invoicing.',
  ],
  formats: ['Peppol BIS Billing 3.0'],
  channel: 'Peppol: the central platform for public bodies (Mercurius until December 2026, then a new platform) or another Peppol solution' },
```

### 1.4 `simplified`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 12 | BE-33 | simplified | **CLEARED WITH EDIT** | S (S-q amount) + O (article) | Justel RD No. 1 (`ejustice.just.fgov.be/eli/arrete/1992/12/29/1992003823/justel`, search extract): "le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée". [FAQSPEC] Q18: "Can I still send simplified invoices (art. 13 RD1)? Yes. This should also be (at least) via the Peppol-BIS format." |

```js
simplified: 'A simplified invoice is allowed up to €100 excluding VAT (Royal Decree No. 1, art. 13). Between Belgian businesses it must also be a structured e-invoice (Peppol BIS).',
```

### 1.5 `national`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 23 | BE-38 | national[0] | **CLEARED** (label, note, scheme 0208). The BT-30 mapping is not checked | O | [FAQPEP] Q4: "In Belgium, at least one company must be registered with a company number (from the Crossroads Bank for Enterprises, scheme-ID 0208)." |
| 24 | BE-39 | national[1] (`peppolRef`) | **REJECTED** | – | None of the official pages I opened ([FAQSPEC], [FAQPEP], [FAQB2B], [EC]) states the BT-10 / BT-13 rule. It stays not yet checked. |

### 1.6 `timeline`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 4 | BE-34 | timeline[0] | **CLEARED WITH EDIT** | O | [WHEN]: "electronic invoicing is compulsory for contracts published after 1 March 2024" and "contracts with a value of EUR 3,000 or more (excluding VAT)". "(above €30,000 since 1 May 2023)" is on no page I could open (efactuur.belgium.be refused), so it is removed. |
| 5 | BE-35 | timeline[1] | **CLEARED** | O | [FAQB2B] Q14: "As from 1 January 2026, any invoice falling within the scope of the electronic invoicing obligation that is drawn up, issued or sent as from 1 January 2026 must be in the form of a structured electronic invoice (as referred to in article 53, § 2bis, new, of the VAT Code)." |
| 6 | BE-36 | timeline[2] | **CLEARED** | O | [EC]: "Belgium intends to widen the obligation of eInvoicing, with an eReporting layer, by 2028. … This electronic VAT reporting system will be near real-time (Continuous Transactions Control)." [FAQEREP]: "This measure is included in the federal coalition agreement (timing: 2028) but has yet to be transposed into Belgian law." |

```js
timeline: [
  { date: 'Mar 2024', text: 'B2G e-invoicing mandatory for public contracts published after 1 March 2024 with a value of EUR 3,000 or more excluding VAT.' },
  { date: '1 Jan 2026', text: 'Domestic B2B e-invoicing mandatory.' },
  { date: '2028 (planned)', text: 'Near real-time e-reporting.' },
],
```

### 1.7 `changes`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 7 | BE-37 | changes[0] | **CLEARED WITH EDIT** (type only) | S-q | Official PDF title (search result for the exact URL): "27 oktober 2026 27 octobre 2026 1846/001 DOC 56 1846/001 DOC 56 04738". The proxy refused the PDF for me, so the entry cannot carry type O. |

```js
changes: [{ date: '2026-10-27', summary: 'E-reporting bill filed in the Chamber (DOC 56 1846/001).', type: 'S', source: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf' }],
```

### 1.8 `sources`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 36 | BE-40 | sources[0] | **CLEARED WITH EDIT** (label) | O | HTTP 200, title matches. The site footer reads "Copyright © 2026 - SPF Stratégie et Appui" (FPS BOSA), not FPS Finance. |
| 37 | BE-41 | sources[1] | **CLEARED WITH EDIT** (label) | O | HTTP 200, same FPS BOSA site. |
| 38 | BE-42 | sources[2] | **CLEARED** | O | HTTP 200, "Last updated: Oct 16, 2026". |
| 39 | BE-43 | sources[3] | **CLEARED WITH EDIT** (type S) | S-q | Official parliamentary host. The exact URL appears in the search with its official title (row 7). |
| 40 | BE-44 | sources[4] | **CLEARED WITH EDIT** (remove; replace) | O (replacements) | Taxually is a vendor; the proxy refused it. [FAQEREP] and [TOL] were opened by me. |

```js
sources: [
  { title: 'Structured electronic invoices between companies are compulsory since 2026 (FPS BOSA e-invoicing site)', url: 'https://einvoice.belgium.be/en/article/structured-electronic-invoices-between-companies-are-compulsory-2026', type: 'O' },
  { title: 'General questions on the B2B obligation (FPS BOSA e-invoicing FAQ)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', type: 'O' },
  { title: 'eInvoicing in Belgium (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium', type: 'O' },
  { title: 'Chamber of Representatives: bill DOC 56 1846/001', url: 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf', type: 'S' },
  { title: 'General questions about e-reporting (FPS BOSA e-invoicing FAQ)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting', type: 'O' },
  { title: 'Period of tolerance during the first three months of 2026 (FPS BOSA e-invoicing site)', url: 'https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026', type: 'O' },
],
```

### 1.9 Standard rate

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 11 | BE-18 | standardRate | **CLEARED** | O | [TEDB] STANDARD 21.0, situationOn 2026/07/01: "Article 1, paragraph 1, of the Royal Decree n° 20 of 20 July 1970". The existing RATE_RECORD stays; no change needed. |

---

## 2. `src/timeline.js` → `be-2026`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 10 | BE-765 | be-2026 | **CLEARED** | O | [WHEN] (the node's own source): "As from 1 January 2026, structured electronic invoicing will be compulsory for nearly all transactions between Belgian enterprises liable to VAT (B2B)". [B2B]: "sent via a decentralised network called Peppol". [FAQB2B] Q14 for "drawn up, issued or sent as from 1 January 2026" and art. 53, § 2bis. No text change. |

---

## 3. `src/legal.js` → `be`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 25 | BE-883 | main | **REJECTED** (stays url null, not checked) | – | Justel `1969070301` served a challenge. No official consolidated-text URL could be opened. |
| 26 | BE-884 | content | **CLEARED WITH EDIT** | O | [FAQSPEC] Q13: "the total amount of VAT must be stated in the national currency (see Article 5, §1, 9°, of royal decree no. 1)". Only point 9° was seen, so the wording is narrowed. |
| 27 | BE-885 | deadline | **REJECTED** (not found) | – | One lead only, a non-verbatim search summary of finance.belgium.be/en/node/203: "no later than the 15th day of the month following the month in which the taxable event". The host was refused and there is no verbatim extract. It stays not yet checked. |
| 28 | BE-886 | simplified | **CLEARED WITH EDIT** | S (amount) / O (article) | As row 12. |
| 29 | BE-887 | retention | **REJECTED** | conflict | [KEEP] (O): "keep all invoices and copies of invoices for seven years as from 1 January of the year following their date of issue … (15 or 25 years) in the context of the application of the revision rules." FPS Finance node/203 (S): invoices, copies, books and other documents "10 jaar". The art. 60 text is needed. |
| 9 | BE-888 | einvoice | **CLEARED WITH EDIT** (url) | O | [FAQB2B] Q14 (quote under row 5). The current url ([WHEN]) has no article reference on the page. |
| 30 | BE-889 | reverse | **CLEARED WITH EDIT** (partial) | O | [FAQSPEC] Q27: "No, provided that the invoice does state ‘reverse-charging of VAT’ or ‘reverse charge’. The mandatory detailed information required under Article 20, § 3 of RD No 1 may be included in a field for additional, unstructured information." |
| 31 | BE-890 | rates | **CLEARED WITH EDIT** | O | [TEDB]: "Article 1, paragraph 1, of the Royal Decree n° 20 of 20 July 1970" (21.0); "Royal Decree N° 20, Table A, …" (6.0); "Royal Decree N° 20, Table B, category IV / I / VI" (12.0). |
| 32 | BE-891 | oss | **REJECTED** (not found) | – | vat-one-stop-shop.ec.europa.eu and financien.belgium.be were refused, and finances.belgium.be served a challenge. |
| 33 | BE-892 | smallbiz | **CLEARED WITH EDIT** (no article) | O | [FAQB2B] Q2: "The obligation applies if you make use of the exemption scheme for small businesses (if your company's annual turnover does not exceed €25,000)". "56bis" is in no verbatim extract. |
| 34 | BE-893 | reporting | **CLEARED WITH EDIT** | O (FAQ) / S (bill) | [FAQEREP]: "In the first phase, which will come into force on 1 January 2026, no information from the electronic invoice will yet be sent to the administration. This measure is included in the federal coalition agreement (timing: 2028) but has yet to be transposed into Belgian law." "Near real-time electronic transactional reporting will replace the annual customer listing." Bill: row 7. |
| 35 | BE-894 | penalties | **CLEARED WITH EDIT** | O | [FAQSPEC] Q26: "proportional tax fine in accordance with the provision of Table C of the Annex to Royal Decree No 41 of 30 January 1987"; "point A of heading I of section 2 of the Annex to Royal Decree No 44 of 9 July 2012"; "the provision under B of heading I of section 2"; "pursuant to Article 5 of the Royal Decree of 08 July 2025 … 'C. Failure to have the technical means to issue and receive a structured electronic invoice first offence: 1,500 euro second offence (1): 3,000 euro following offences (1): 5,000 euro'"; repeat offences count only if "established by the administration no earlier than three months after the previous infringement". |

Paste-ready `be.topics` (checked date `'2026-11-30'`; use the file's own constant for that date if there is one):
```js
topics: {
  einvoice: { art: 'art. 53, §2bis (B2B e-invoicing via Peppol for invoices issued from 1 January 2026)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', checked: '2026-11-30', checkType: 'O' },
  content: { art: 'Royal Decree No. 1, art. 5, §1, 9° (total VAT stated in the national currency); the other particulars were not seen', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: '2026-11-30', checkType: 'O' },
  simplified: { art: 'Royal Decree No. 1, art. 13 (1°: invoice not above EUR 100 excluding VAT); from 2026 also in Peppol BIS between Belgian businesses', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: '2026-11-30', checkType: 'S' },
  reverse: { art: 'Royal Decree No. 1, art. 20, §3 (mandatory particulars where the reverse charge applies; the invoice must at least state "reverse charge"); the charging article was not seen', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: '2026-11-30', checkType: 'O' },
  rates: { art: 'Royal Decree No. 20 of 20 July 1970: art. 1, §1 (21%), Table A (6%), Table B (12%)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-11-30', checkType: 'O' },
  smallbiz: { art: 'Exemption scheme for small businesses with annual turnover up to EUR 25,000; e-invoicing applies to them too (article not seen)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', checked: '2026-11-30', checkType: 'O' },
  reporting: { art: 'No e-reporting in force; bill DOC 56 1846/001 (filed 27 October 2026) would introduce it from 1 January 2028 and abolish the annual client listing', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting', checked: '2026-11-30', checkType: 'O' },
  penalties: { art: 'Royal Decree No. 41 (1987), Annex Table C (proportional fine); Royal Decree No. 44 (2012), Annex section 2, heading I, A and B; C added by the Royal Decree of 8 July 2025, art. 5: EUR 1,500 / 3,000 / 5,000 for lacking the technical means to issue and receive structured e-invoices', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checked: '2026-11-30', checkType: 'O' },
},
```
The `reporting` row carries checkType 'O' for the FAQ, which is its url. The bill date in its text is S-q (row 7). If the file only allows one type, use 'O' and keep this note in a comment. `main`, `deadline`, `retention` and `oss` stay unchanged (not yet checked).

---

## 4. `src/oss.js` → `PORTALS.BE`

| row | id | key | verdict | type | my evidence |
|---|---|---|---|---|---|
| 41 | BE-1177 | PORTALS.BE | **CLEARED** | S-q | The exact URL `https://financien.belgium.be/sites/default/files/downloads/165-oss-registratie.pdf` is returned on the official FPS Finance domain with the title "1/23 One Stop Shop (OSS)". The extract describes registration via Intervat ("Unieregeling (BE), Niet-Unieregeling (EU), Invoerregeling (IM) or Tussenpersoon (IN)"). The proxy refused the file itself. No change. |

---

## 5. `src/products.js` → `CELLS` (BE)

All from [TEDB] (O, my own POST, situationOn 2026/07/01). TEDB notes that member states supply the data. RD No. 20 on Justel could not be opened (challenge). The cells use `REDUCED` as for other states.

| row | id | cell | verdict | my TEDB evidence (category → comment) |
|---|---|---|---|---|
| 42 | BE-1223 | food.BE | **CLEARED WITH EDIT** (note) | 6.0 Foodstuffs: "Royal Decree N° 20, Table A, cat. X, excluded beers with an actual alcoholic strength by volume > 0.5% vol. and other drinks with an actual alcoholic strength by volume > 1.2% vol."; several Table A categories (I to XII). 12.0: "Royal Decree N° 20, Table B, category VI The reduced rate only applies for margarine in 1517". The note now uses TEDB's precise wording instead of "alcoholic drinks". |
| 43 | BE-1224 | restaurant.BE | **CLEARED** | 12.0 "Restaurant and catering services …" → "Royal Decree N° 20, Table B, category I excluded the provision of beverages" |
| 44 | BE-1225 | books.BE | **CLEARED WITH EDIT** (note) | 6.0 → "Newspapers, periodicals and books (digital and on paper) - Royal Decree N° 20, Table A, category XIX, excluding publications consisting exclusively or mainly of advertising material and publications consisting exclusively or mainly of video content or listenable music". 0.0 → "Exemption with deduction right - Newspapers and some periodical publications under the conditions provided for in Royal Decree N° 20, Table C, category I" |
| 45 | BE-1226 | medicines.BE | **CLEARED** | 6.0 → "Royal Decree N° 20, Table A, category XVII The reduced rates only applies to: -medicinal products registered as medicines/medicinal product according to the Belgian law" |
| 46 | BE-1227 | air.BE | **CLEARED** | 0.0 → "Sea passenger transport, international air passenger transport, … - Article 41, § 1, 1° of the Belgian VAT Code"; 6.0 → "Other transport of passengers as well as their accompanying unchecked luggage and animals - Royal Decree N° 20, Table A, category XXV" |
| 47 | BE-1228 | transport.BE | **CLEARED** | 6.0 → as row 46 (Table A, category XXV) |
| 48 | BE-1229 | accommodation.BE | **CLEARED** | 12.0 "Accommodation provided in hotels and similar establishments …" → "Royal Decree N° 20, Table B, category IV" |
| 49 | BE-1230 | culture.BE | **CLEARED WITH EDIT** (note) | 6.0 → "Admission to and use of cultural and entertainment facilities according to Royal Decree N° 20, Table A, category XXVIII"; 0.0 → "Institutions who are recognised by the government and whose revenues are only used to cover their operational costs according to article 44, § 2, 7° and 9° of the Belgian VAT Code" |

Paste-ready (add a `BE` key to each category):
```js
food:          { BE: { rate: null, basis: '', note: 'The item decides: most foodstuffs are taxed at 6% (Royal Decree No. 20, Table A) and margarine at 12%. Beers above 0.5% vol. and other drinks above 1.2% vol. are excluded from the 6% category.' } },
restaurant:    { BE: { rate: 12, basis: REDUCED, note: 'Drinks are excluded from the 12% rate.' } },
books:         { BE: { rate: 6, basis: REDUCED, note: 'Paper and digital. Some newspapers and periodicals are exempt with a right to deduct.' } },
medicines:     { BE: { rate: 6, basis: REDUCED, note: 'Applies to medicinal products registered under Belgian law.' } },
air:           { BE: { rate: null, basis: '', note: 'International air passenger transport is exempt (VAT Code, art. 41, §1, 1°). Other passenger transport is taxed at 6%.' } },
transport:     { BE: { rate: 6, basis: REDUCED } },
accommodation: { BE: { rate: 12, basis: REDUCED } },
culture:       { BE: { rate: 6, basis: REDUCED, note: 'Bodies recognised by the government whose revenues only cover their operating costs can be exempt (VAT Code, art. 44, §2, 7° and 9°).' } },
```
Medicines: the added note is optional but sourced (TEDB, quoted above). Restaurant, transport and accommodation are the researcher's cells unchanged.

---

## 6. Records to add to `src/verified.js`

Use the file's existing helpers. `recAt(type, url, ref, checked)` with `checked = '2026-11-30'`. **Later batches take precedence**, so these replace the GV4-1 / GV4-2 BE records for the same keys.

```js
// Country verification BE (docs/country-verify/be-verified.md), checked 30 November 2026.
const CV = '2026-11-30';
const BE_EINV = 'https://einvoice.belgium.be/en/';
const BE_EC = `${EC}467108877/eInvoicing+in+Belgium`;
const BE_KAMER = 'https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf';
const CV_BE = {
  BE: {
    'b2b.status':     recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 1', CV),
    'b2b.details[0]': recAt('O', `${BE_EINV}FAQ/general-questions-b2b`, 'CV-BE row 15', CV),
    'b2b.details[1]': recAt('O', BE_EC, 'CV-BE row 16', CV),
    'b2b.details[2]': recAt('O', BE_EC, 'CV-BE row 17', CV),
    'b2b.details[3]': recAt('O', `${BE_EINV}news/period-tolerance-during-first-three-months-2026`, 'CV-BE row 14 (as edited; "ended": FPS BOSA news title, S)', CV),
    'b2b.details[4]': recAt('S', BE_KAMER, 'CV-BE row 8 (as edited; 2028 date S-p with EC and FAQ e-reporting, O)', CV),
    'b2c.status':     recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 2', CV),
    'b2g.status':     recAt('O', `${BE_EINV}article/e-invoicing-government`, 'CV-BE row 3 (as edited)', CV),
    'b2g.details[0]': recAt('O', `${BE_EINV}article/e-invoicing-government`, 'CV-BE row 13 (as edited)', CV),
    'b2g.details[1]': recAt('O', BE_EC, 'CV-BE row 22 (new detail: responsible authority from 1 January 2027)', CV),
    simplified:       recAt('S', 'https://www.ejustice.just.fgov.be/eli/arrete/1992/12/29/1992003823/justel', 'CV-BE row 12 (as edited; EUR 100 Justel extract, art. 13 RD1 in FAQ, O)', CV),
    'timeline[0]':    recAt('O', `${BE_EINV}article/when-e-invoicing-mandatory`, 'CV-BE row 4 (as edited)', CV),
    'timeline[1]':    recAt('O', `${BE_EINV}FAQ/general-questions-b2b`, 'CV-BE row 5', CV),
    'timeline[2]':    recAt('O', BE_EC, 'CV-BE row 6', CV),
    'changes[0]':     recAt('S', BE_KAMER, 'CV-BE row 7 (type corrected to S)', CV),
  },
};
```
- Add `CV_BE` to the merge list after `GV4_7`: `[GV4_2, GV4_7, CV_BE].forEach(...)`.
- `ITEMS.BE` (the class B list) can stay or be reduced. Every key in it is now covered by a CV-BE record.
- Formats and channels (rows 18, 19, 21, 22) and `national[0]` (row 23) have no record slot in verified.js today. If one is added, use: b2b.formats / b2g.formats → `recAt('O', BE_EC, 'CV-BE row 18/21', CV)`; b2b.channel → `recAt('O', \`${BE_EINV}article/structured-electronic-invoices-between-companies-are-compulsory-2026\`, 'CV-BE row 19', CV)`; b2g.channel → `recAt('O', BE_EC, 'CV-BE row 22 (as edited)', CV)`; national[0] → `recAt('O', \`${BE_EINV}FAQ/general-questions-about-peppol\`, 'CV-BE row 23 (scheme 0208; BT-30 not checked)', CV)`.
- `STATUS_CHECKED.BE`: '2026-11-30'. `STATUS_TYPE.BE`: 'O'.
- `be-2026` (timeline.js, row 10): keep `source` ([WHEN], type O). Set `checked` to the 30 November 2026 date if the file tracks it per node. Ref "CV-BE row 10".
- `standardRate` (row 11): the existing RATE_RECORD is still correct. Optionally add the ref "CV-BE row 11", checked 2026-11-30.
- Product cells (rows 42 to 49): record in the products.js header comment as "BE: 8 cells cleared in CV-BE rows 42–49 (30 November 2026, type O: TEDB vatSearch, situationOn 2026/07/01; RD No. 20 not opened)".
- Legal topics: the `checked` / `checkType` fields are in the snippet in section 3. Refs are CV-BE rows 9, 26, 28, 30, 31, 33, 34 and 35.
- Sources: types as in section 1.8 (rows 36 to 40).
- `PORTALS.BE`: no change. Ref "CV-BE row 41" (S).
- Also set `lastReviewed: '2026-11-30'` on the BE profile.

---

## 7. Count

| Verdict | n | Rows |
|---|---|---|
| CLEARED (no edit) | 20 | 1, 2, 5, 6, 10, 11, 15, 16, 17, 18, 19, 21, 23, 38, 41, 43, 45, 46, 47, 48 |
| CLEARED WITH EDIT | 23 | 3, 4, 7, 8, 9, 12, 13, 14, 22, 26, 28, 30, 31, 33, 34, 35, 36, 37, 39, 40, 42, 44, 49 |
| REJECTED | 6 | 20 (BE-28), 24 (BE-39), 25 (BE-883), 27 (BE-885), 29 (BE-887), 32 (BE-891) |

Evidence type of the 43 cleared items: **37 O and 6 S** (S: rows 7, 8, 12, 28, 39 and 41). Rows 12 and 28 have the article on O and the amount on S. Row 14 rests on O, with S-q only for the clause "has ended".

**BE verified: 43 cleared (37 O, 6 S), of which 23 cleared with edit, 6 rejected, 6 still not yet checked** (the 6 rejected: BE-28, BE-39, BE-883, BE-885, BE-887 and BE-891; the BT-30 mapping in BE-38 is also not checked).

### Still open (for the next pass)

1. **BE-887 retention:** 7 years ([KEEP], O) against 10 years (FPS Finance, S). Open art. 60 VAT Code on Justel when it is reachable.
2. **BE-28:** the building-work exception, and whether the vehicle exception covers new vehicles only or new and used ones.
3. **BE-885:** a verbatim source for the invoice deadline (15th day of the following month: lead only).
4. **BE-39:** the BT-10 / BT-13 rule needs an official source.
5. **BE-883 and BE-891:** the VAT Code URL and the OSS article.
6. **DOC 56 1846/001:** open the PDF when dekamer.be is reachable. That would upgrade rows 7, 8, 34 and 39 to O and settle whether any part takes effect on 1 July 2030.
7. **Simplified €100 and RD No. 20 rates:** upgrade to O once Justel can be opened without a challenge.
