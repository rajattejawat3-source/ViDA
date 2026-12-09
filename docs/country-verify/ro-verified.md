# RO Romania: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for RO. I shared no notes with the researcher and did not read the researcher's saved copies (`ro/ec.html`, `ro/ec.txt`, `ro/vat_req.json`, `ro/vat_resp.json`, `ro/RO.txt`).
Input:
- `docs/country-verify/ro-research.md` (48 ledger items, finished 9 December 2026).
- The 49 RO items in `docs/verification-ledger.json`. 48 are S or L and in scope. RO-594 (standard rate) is O and out of scope; I re-read it in passing (section I).
- The current text in `src/others.js` (`RO`; there is no `src/ro.js`), `src/legal.js` (`ro`), `src/checklists.js` (`ro-1`), `src/timeline.js` (no RO node), `src/oss.js` (PORTALS: no RO entry), `src/products.js` (six RO cells with PR-B records) and `src/verified.js` (ITEMS.RO, RECORDS.RO `timeline[4]` from GV4-2, STATUS_CHECKED.RO '2026-11-29', no STATUS_TYPE.RO). The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 48). Records use `ref: 'CV-RO row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/rov/`). The TEDB request is my own.
- **Blocked hosts.** I tried each Romanian government host once. The proxy refused the connection (`CONNECT tunnel failed, response 403`) for static.anaf.ro, www.anaf.ro, mfinante.gov.ro and www.monitoruloficial.ro. **legislatie.just.ro** connects, then fails with `HTTP/2 stream 1 was not closed cleanly: PROTOCOL_ERROR` (curl code 92, HTTP 000). vat-one-stop-shop.ec.europa.eu gave HTTP 000. I did not change the user agent, force another protocol, use another fetcher or call any API on these hosts. For them I used web-search extracts only (type **S**), limited to anaf.ro, static.anaf.ro, mfinante.gov.ro, legislatie.just.ro, gov.ro and monitoruloficial.ro.
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase query that returns the official page, or a quoted Romanian fragment of it) or on two independent official extracts that agree (S-p, medium). Most extracts are summaries written by the search tool; one summary alone clears nothing. Vendor pages (fiscal-requirements.com, sovos.com, vatcalc.com) were not used.
- **The Commission page** (RO_EC) carries the footer label **"NO VERIFICATION"** and is out of date on two points (focus 3 and 4). I cleared nothing on it for the upload deadline or for CNP-identified suppliers.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| RO_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108898/eInvoicing+in+Romania | 200 (172 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "NO VERIFICATION / Last updated: Oct 20, 2026 15:32". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: all member states, `dateTo` 2026/12/09. HTTP 200, 5.0 MB. **35 RO rows, all `situationOn` 2026/07/01**: STANDARD 21.0; REDUCED 11.0 (33 rows) and one REDUCED 0.0 row (prostheses and orthopaedic products). No RO row for passenger transport. |

Search extracts (type S; all hosts refuse the proxy). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| L88 | https://static.anaf.ro/static/10/Anaf/legislatie/L_88_2026.pdf (title "Parlamentul României LEGE Nr. 88 din 29 mai 2026 privind aprobarea Ordonanţei"); portal https://legislatie.just.ro/Public/DetaliiDocument/311108 (title "LEGE 88 29/05/2026 - Portal Legislativ") | **Exact** "nu au obligaţia să respecte prevederile art. 5, 9^1, art. 10 alin. (1)" returns L88; the extract continues "… şi art. 10^1 alin. (2)" (art. 10^10(1) OUG 120/2021 as rewritten: CNP-identified suppliers). **Exact** "Agricultorii persoane fizice care aplică Regimul special pentru agricultori" + "nu au obligaţia utilizării sistemului naţional RO e-Factura" returns L88. Quoted: "Utilizarea sistemului naţional RO e-Factura nu este obligatorie pentru livrările de bunuri/prestările de servicii efectuate de către institutele/centrele culturale ale altor state". **Exact** "intră în vigoare începând cu data de 1 a lunii următoare publicării prezentei legi" returns L88 (art. IV, for the amendments in art. III). **Exact** "Monitorul Oficial nr. 459 din 29 mai 2026" returns L88 and the portal entry. **S-q.** The ordinance the law approves is named only in summaries (two say OUG 128/2024, one says OUG 52/2025); not cleared. |
| OG6 | https://gov.ro/ro/guvernul/sedinte-guvern/informatie-de-presa-privind-actele-normative-adoptate-in-edinta-guvernului-romaniei-din-30-ianuarie-2026; https://static.anaf.ro/static/10/Anaf/legislatie/OG_6_2026.pdf (title "Guvernul României ORDONANŢĂ Nr. 6 din 30 ianuarie 2026 pentru completarea Legii") | Summary (two official pages agree): CNP-identified persons with economic activity not obliged to use RO e-Factura until 1 June 2026. Background to RO-602 and RO-598. |
| GL26 | https://static.anaf.ro/static/3/Galati/20260202132103_termen%20transmitere%20factura%20electronica.pdf (title "AVIZAT AJFP GL comunicat - Termen transmitere factura electronica") | **Exact** "5 zile lucrătoare de la data emiterii facturii" returns GL26 (also BV89, the ANAF Argeș notice of 15.01.2026, the ANAF Timiș webinar and the OUG 89 portal entry). Quoted: "Astfel, începând cu 01.01.2026, termenul-limită pentru transmiterea facturilor în sistemul naţional privind factura electronică RO e-Factura este de 5 zile lucrătoare de la data emiterii facturii." ANAF guidance (quoted): "Termenul nu include ziua în care are loc evenimentul - emiterea facturii." **S-q.** |
| OUG89 | https://legislatie.just.ro/Public/DetaliiDocument/305817 (title "ORD DE URGENTA 89 23/12/2025 - Portal Legislativ"); https://static.anaf.ro/static/10/Anaf/legislatie/OUG_89_2025.pdf | Quoted from the portal text: "La articolul 10, alineatul (7) se modifică și va avea următorul cuprins"; "La articolul 10^1, după alineatul (2) se introduce un nou alineat, alin. (2^1)". ANAF Timiș webinar (quoted): "Termenul de 5 zile lucrătoare de la data emiterii facturii devine obligatoriu și pentru transmiterea în sistemul național RO e-Factura în relația B2C." From 01.01.2026 also invoices to non-established persons VAT-registered in Romania (ANAF summary, quoted "Începând cu data de 01.01.2026 se introduce obligația de transmitere … către persoane impozabile care nu sunt stabilite, dar sunt înregistrate în scopuri de TVA în România"). **S-p.** |
| BV89 | https://static.anaf.ro/static/10/Brasov/Brasov/facturare_electronica_89.pdf | ANAF Brașov note on OUG 89/2025; agrees with GL26. |
| IS24 | https://static.anaf.ro/static/10/Iasi/material_informativ_13-08-2024.pdf (title "1 AUGUST 2024 DGRFP Iași și AJFP Bacău Utilizarea sistemului național de"); ANAF Constanța notice https://static.anaf.ro/static/3/Galati/20240627143744_comunicatajfpconstantafacturaiunie2024.pdf (title "Transmitere facturi în sistemul Ro-e …"); OUG 69/2024 https://static.anaf.ro/static/10/Anaf/legislatie/OUG_69_2024.pdf | Summaries (three official pages agree): from 1 July 2024, between taxable persons established in Romania, only invoices issued, transmitted and received in structured XML format under OUG 120/2021 count as invoices; OUG 69/2024 (MO 582 of 21.06.2024) applies from 1 July 2024. **S-p.** |
| GHID | https://mfinante.gov.ro/static/10/Mfp/ghidE-FACTURA.pdf (title "Ghid privind utilizarea sistemului naţional de facturare ...") | **Exact** "Un fișier PDF nu este o factură electronică" returns GHID (and ANAF Vrancea "Procedura e-factura"). Summary: art. 4(6) OUG 120/2021, the original is the XML file with the Ministry of Finance's electronic seal; OUG 120 text agrees (quoted in OUG120 below). |
| OUG138 | https://static.anaf.ro/static/10/Anaf/legislatie/OUG_138_2024.pdf (title "ORDONANŢĂ DE URGENŢĂ nr. 138 din 4 decembrie 2024"); ANAF Brașov https://static.anaf.ro/static/10/Brasov/Brasov/oug_138_efactura.pdf | Quoted: "Bonurile fiscale care îndeplinesc condiţiile unei facturi simplificate în conformitate cu prevederile art. 319 alin. (12), (13) şi (21) din Codul fiscal" are the B2C exception (receipts under OUG 28/1999); B2C duty from 1 January 2025 for "persoane impozabile stabilite în România conform art. 266 alin. (2)". **S-p.** |
| MFFAQ | https://mfinante.gov.ro/documents/4398723/5002737/E-facturaFAQ.pdf/62a8d46b-82f5-9954-22aa-29b7ad32fe14?t=1637238487343 (title "Intrebări frecvente și răspunsuri specifice sistemului RO e-Factura …"); ANAF Iași https://static.anaf.ro/static/10/Iasi/material_informativ_26-07-2022.pdf | Summaries agree: access through SPV with electronic identification, or the API (authentication as for SPV); free MF applications. **S-p.** |
| OUG120 | https://static.anaf.ro/static/10/Anaf/legislatie/OUG_120_2021.pdf (title "ORDONANŢĂ DE URGENŢĂ Nr. 120/2021 din 4 octombrie 2021 privind administrarea,"); portal https://legislatie.just.ro/Public/DetaliiDocument/247243 | **Exact** title query returns both. Summary: original is the XML file with the MF electronic seal. |
| CF | https://legislatie.just.ro/Public/DetaliiDocument/171282 (title "COD FISCAL 08/09/2015 - Portal Legislativ"); law page …/171280 ("LEGE 227 08/09/2015 - Portal Legislativ") | Titles at the exact URLs. Quoted: "MONITORUL OFICIAL nr. 688 din 10 septembrie 2015"; "Data intrarii in vigoare: 01 ianuarie 2016". **S-q** (title). |
| CF16 | https://legislatie.just.ro/Public/DetaliiDocument/315385 (title "COD FISCAL (A) 08/09/2015 - Portal Legislativ") | **Exact** "cel târziu până în cea de-a 15-a zi a lunii următoare celei în care ia naștere faptul generator al taxei" returns this consolidation. **S-q.** |
| MF_PREZ | https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf | Listed at the exact URL, title "Sistemul national privind factura electronica RO e- ...". |
| TERMENE | https://static.anaf.ro/static/10/Galati/Vrancea/termene-E-factura.pdf (title "termene E -factura"); ANAF Cluj 04.06.2024; ANAF Brașov "facturarea_electronica.pdf" | **Exact** "amendă egală cu 15% din valoarea totală a facturii" and **exact** "de la 1.000 lei la 2.500 lei, pentru celelalte persoane juridice" both return TERMENE. Quoted: "cu amendă de la 5.000 lei la 10.000 lei, pentru persoanele juridice încadrate în categoria contribuabililor mari". **S-q.** |
| RATES | https://static.anaf.ro/static/10/Anaf/AsistentaContribuabili_r/Cotele_de_TVA_09.2025.pdf (title "Principalele modificări ale cotelor de TVA, reglementate prin Legea nr."); https://static.anaf.ro/static/10/Anaf/legislatie/L_141_2025.pdf | **Exact** "Începând cu data de 1 august 2025, se aplică o singură cotă redusă de TVA de 11%" returns RATES. ANAF Galați (quoted): "cota standard de TVA crește de la 19% la 21%, iar cota redusă de TVA este 11%". **S-q.** |
| PLAFON | https://static.anaf.ro/static/3/Cluj/20250912120026_cj_%20plafon_tva_12sep2025.pdf (title "Majorarea plafonului de scutire de TVA de la 300.000 de lei la 395.000 de lei, începând cu 1 septembrie 2025"); MF release "Suport fiscal pentru întreprinderile mici … Crește plafonul de scutire de TVA, de la 300.000 lei la 395.000 lei"; OG 22/2025 portal https://legislatie.just.ro/Public/DetaliiDocumentAfis/301801 | Two official titles agree; summary: art. 310(1); registration "cel târziu la data depăşirii plafonului"; a February 2026 ANAF Cluj document still uses 395.000 lei. **S-p.** |
| SAFT | https://static.anaf.ro/static/3/Cluj/20250627121421_cj_saft_27iun2025pdf.pdf (title "Termene de depunere a Declarației informative SAF T D406 la contribuabilii mici"); https://static.anaf.ro/static/10/Anaf/legislatie/OPANAF_407_2025.pdf (title "Agenţia Naţională de Administrare Fiscală ORDIN Nr. 407 din 20 martie 2025") | Quoted: "data-limită de transmitere fiind: ultima zi calendaristică a lunii următoare perioadei de raportare"; "obligația depunerii Declarației informative D406 începe de la data de 1 ianuarie 2025, care reprezintă data de referință pentru contribuabilii mici". **S-p.** |
| OSS | https://static.anaf.ro/static/10/Brasov/Brasov/OSS.pdf (title "Începând cu 1 iulie 2021, regimul special UE-OSS aplicabil ..."); https://static.anaf.ro/static/10/Anaf/legislatie/OPANAF_3737_2016.pdf; ANAF OSS page https://www.anaf.ro/anaf/internet/ANAF/servicii_online/one_stop_shop (title "One Stop Shop") | Summaries agree: art. 315 Union scheme, art. 314 non-Union scheme, art. 315^2 import scheme; quarterly return form 398. All material dated 2021. The anaf.ro page is listed at the exact URL. **S-p** (articles, medium); title S (page). |
| RC | ANAF norms https://static.anaf.ro/static/10/Anaf/legislatie/Cod_fiscal_norme_30012019.htm; Fiscal Code consolidation https://legislatie.just.ro/Public/DetaliiDocument/257239; MF circular | Summaries agree: art. 331(1) the beneficiary is liable for the operations of art. 331(2); both parties registered for VAT under art. 316; the invoice carries "taxare inversă" (art. 319(20)(m) in the consolidation https://legislatie.just.ro/Public/DetaliiDocumentAfis/197070). **S-p.** |
| L82 | https://static.anaf.ro/static/10/Anaf/legislatie/Legea_82_1991.pdf; https://legislatie.just.ro/Public/DetaliiDocument/224183 and others | **Conflict** (row 19): older texts of art. 25 give 10 years from the end of the financial year; a newer consolidation and an MF report give 5 years counted from 1 July of the year after the financial year (wording from Law 36/2023). Not cleared. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| static.anaf.ro, www.anaf.ro | proxy `CONNECT` 403 |
| mfinante.gov.ro | proxy `CONNECT` 403 |
| www.monitoruloficial.ro | proxy `CONNECT` 403 |
| legislatie.just.ro | TLS connects, then `HTTP/2 stream 1 was not closed cleanly: PROTOCOL_ERROR` (HTTP 000) |
| vat-one-stop-shop.ec.europa.eu | HTTP 000 |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **RO-598 "Enforcement for small taxpayers was relaxed until 1 July 2026" (REJECTED; delete the line).** I ran my own searches limited to anaf.ro, static.anaf.ro, mfinante.gov.ro, legislatie.just.ro and gov.ro. No official text gives a relaxation for small taxpayers to 1 July 2026. The 2026 dates that do exist concern CNP-identified individuals (not obliged until 1 June 2026: OG6, gov.ro release of 30 January 2026 and OG 6/2026), and those were then replaced by Law 88/2026 (row 7). The late-transmission fines in TERMENE (RON 1,000–2,500 for "celelalte persoane juridice, precum şi … persoanele fizice") show no small-taxpayer exception. A June 2024 draft OUG had a transition "până la 1 iulie" for occasional sellers and farmers; it is a 2024 draft and does not support the line. The vendor sources RO-618 to 620 are the only origin. Remove `b2b.details[2]`; it is the last B2B detail, so no index moves.
2. **RO-602 Law 88/2026 (CLEARED WITH EDIT, S-q).** Confirmed on L88 by exact-phrase hits: (a) art. 10^10(1) OUG 120/2021 as rewritten: suppliers identified for tax purposes by CNP "nu au obligaţia să respecte prevederile art. 5, 9^1, art. 10 alin. (1) şi art. 10^1 alin. (2)", i.e. neither the B2B nor the B2C duty; they may opt in and are then entered in the optional RO e-Factura register; (b) individual farmers under the art. 315^1 special scheme "nu au obligaţia utilizării sistemului naţional RO e-Factura"; (c) use is "nu este obligatorie" for supplies by other states' cultural institutes and centres under intergovernmental agreements. **Date:** published in Monitorul Oficial nr. 459 of 29 May 2026 (exact phrase); art. IV: in force "începând cu data de 1 a lunii următoare publicării", so **1 June 2026** for the e-Factura amendments (S-q for both parts; the date is derived, and the consolidated OUG 120/2021 on the portal shows amendments "01-06-2026" in two summaries). **Scope correction:** the exemption is for these persons **as suppliers**, B2B and B2C; buyers are not exempt. "Optional again" is replaced: before Law 88, OG 6/2026 had only deferred the CNP duty to 1 June 2026. **Not cleared:** the ordinance named in the law's title (summaries disagree: OUG 128/2024 or OUG 52/2025). Do not name it. **Conflict with RO_EC:** RO_EC says CNP individuals "are required to issue eInvoices since1 June 2026" (Highlights and Operating model). That describes the earlier transition; Law 88/2026 (national law) prevails. Do not cite RO_EC for this item.
3. **The upload deadline: 5 working days (national) vs 5 calendar days (RO_EC).** National: from 1 January 2026, 5 **working** days from the date of issue (GL26, exact phrase, S-q; the day of issue is not counted); OUG 89/2025 amended art. 10(7) OUG 120/2021 and added art. 10^1(2^1) with the same term for B2C (OUG89, S-p). RO_EC (O, 19 October 2026) still says "within five calendar days after issuance" (Summary), "within five calendar days of issuance" (Operating model), "within 5 calendar days" (B2C) and "a reporting requirement within five calendar days" (VAT reporting). Those are the pre-2026 rule. The app's "5 working days" stands. The researcher's extra clause "and no later than 5 working days after the legal issue deadline" appears in ANAF summaries of OUG 89 but no extract I saw quotes it from the 2026 text; left out.
4. **Items that must not cite the Commission page (RO_EC).** `b2b.details[1]` (deadline), `timeline[4]` (1 January 2026 change), checklist `ro-1`, legal `ro.einvoice`, `b2c.details[0]` (CNP), and any B2C deadline. Also not usable: its "VAT Real-time reporting system mandate: YES" box against its own Summary "No real-time reporting system for eInvoicing is available" (so `ro.reporting` does not cite it), and its responsible-authority line. RO_EC **is** used (O) for the three statuses, 1 July 2022, 1 January 2024, 1 January 2025, the RO_CIUS / UBL 2.1 / EN 16931 formats, the ANAF platform and service providers, and the B2B scope (established, or non-established but VAT-registered in Romania).
5. **The six RO product cells against TEDB (all CLEARED, O).** My own TEDB run (35 RO rows, `situationOn` 2026/07/01) matches each cell word for word in substance: food 11% with the exclusions (alcohol, CN 2202, added sugar ≥ 10 g/100 g other than infant formula, food supplements under Law 56/2021; art. 291(2)(b)); restaurant 11% excluding alcohol and CN 2202 (art. 291(2)(n)); books, newspapers and magazines on physical support or electronic, school textbooks included, mainly video, music or advertising excluded (art. 291(2)(g)); medicines for human use (art. 291(2)(a)); hotel and similar accommodation including camping sites (art. 291(2)(m)); access to castles, museums, memorial houses, monuments, zoological and botanical gardens (art. 291(2)(h)) with no row for shows, concerts or cinemas, so `rate: null` is right. **air.RO and transport.RO** stay not yet checked: TEDB has no RO passenger-transport row and the Fiscal Code cannot be read.
6. **New conflict found: retention (RO-1031).** The researcher's "10 years" rests on an older text of art. 25 Law 82/1991. A newer consolidation and an MF report give **5 years from 1 July of the year after the financial year** (Law 36/2023 wording), with 10 years kept for financial statements. Not cleared either way; the researcher's replacement must not be applied.
7. **Discarded summary.** One search summary said Law 227/2015 "a fost abrogat" from 1 August 2025. It is contradicted by L88 (cites "art. 315^1 din Legea nr. 227/2015" in May 2026), GL26 (art. 319(16), 2026) and TEDB (Fiscal Code art. 291, July 2026). Not used.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `RO`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | RO-595 | `b2b.status` (+ headline) | **CLEARED** (S→O) | RO_EC: "There is a business-to-business (B2B) mandate in Romania. Law no. 296/2023 … established the B2B mandate in Romania from 1 January 2024. The mandate is for taxable persons established in Romania or for Taxable persons non-established in Romania who are registered in Romania for VAT purposes … Every eInvoice must be validated and digitally sealed by ANAF before the recipient receives it." "Only an invoice that has passed through it is valid": IS24 (S-p), GHID (S-q). | O, RO_EC |
| 2 | RO-601 | `b2c.status` (+ headline) | **CLEARED** (S→O) | RO_EC: "Since 1 January 2025, it became mandatory for Romanian established taxpayers to report all B2C domestic transactions in RO E-factura." | O, RO_EC |
| 3 | RO-606 | `b2g.status` (+ headline) | **CLEARED** (S→O) | RO_EC: "Since 1 July 2022, all businesses supplying public authorities must issue invoices via the RO e-Factura system in UBL 2.1 XML format and transmit them through the National Agency for Fiscal Administration (ANAF) platform". | O, RO_EC |
| 9 | RO-609 | `timeline[0]` | **CLEARED** (S→O) | As row 3. | O, RO_EC |
| 10 | RO-610 | `timeline[1]` | **CLEARED** (S→O) | RO_EC: "A mandate for Business-to-Business (B2B) eInvoicing began on 1 January 2024, as outlined in Law 296/2023." | O, RO_EC |
| 11 | RO-611 | `timeline[2]` | **CLEARED** (S-p) | IS24 and the ANAF Constanța notice (two official summaries) and OUG 69/2024 (applies from 1 July 2024): from 1 July 2024 only XML invoices under OUG 120/2021 count as invoices between taxable persons established in Romania. RO_EC mentions 1 July 2024 only for voluntary B2C reporting; not cited. | S, IS24 |
| 12 | RO-612 | `timeline[3]` | **CLEARED** (S→O) | As row 2; RO_EC also: "Emergency Government Ordinance No. 138/2024, which amends the eInvoicing regulations effective 1 January 2025." | O, RO_EC |
| 13 | RO-613 | `timeline[4]` | **CLEARED** (S-q) | GL26: "începând cu 01.01.2026, termenul-limită … este de 5 zile lucrătoare de la data emiterii facturii". Focus 3. Not RO_EC. | S, GL26 |

### B. `src/others.js` → `RO`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 4 | RO-596 | `b2b.details[0]` | **CLEARED** (1 Jan 2024 O; 1 Jul 2024 S-p) | Text stands. RO_EC for 1 January 2024; IS24 + Constanța notice + OUG 69/2024 for 1 July 2024; GHID (S-q) and OUG120 for the sealed XML original. | S, IS24 |
| 5 | RO-597 | `b2b.details[1]` | **CLEARED** (S-q) | GL26 (exact phrase). Optional precision (not counted): `'The invoice must be uploaded within 5 working days of issue (the day of issue is not counted), since 1 January 2026.'` Focus 3: do not cite RO_EC. | S, GL26 |
| 6 | RO-598 | `b2b.details[2]` | **REJECTED** | Focus 1. No official source. Delete the line; no record. | none |
| 27 | RO-599 | `b2b.formats` | **CLEARED** (L→O) | RO_EC: "In Romania, the Core Invoicing Usage Specifications (CIUS) are defined under the Minister of Finance Order no. 1366/2021. This order establishes the RO_CIUS"; "Electronic invoices must conform to the RO_CIUS specifications"; "in UBL 2.1 XML format". RO_EC also names CII in general terms; whether RO e-Factura accepts CII was not checked, so nothing is added. | O, RO_EC |
| 28 | RO-600 | `b2b.channel` | **CLEARED WITH EDIT** (L→S-p; platform and providers O) | `channel: 'RO e-Factura (ANAF), through SPV or the API, directly or through a service provider'`. RO_EC: "transmit them through the National Agency for Fiscal Administration (ANAF) platform"; "Businesses are free to choose their preferred service provider to submit eInvoices." MFFAQ + ANAF Iași 2022 (S-p): SPV and API. | S, MFFAQ |
| 7 | RO-602 | `b2c.details[0]` | **CLEARED WITH EDIT** (L→S-q) | `'Law 88/2026 (Monitorul Oficial 459 of 29 May 2026), in force since 1 June 2026, took three groups of suppliers out of the RO e-Factura obligation, for B2B and B2C invoices: persons identified for tax purposes only by personal number (CNP), individual farmers under the special scheme for farmers, and cultural institutes of other states working in Romania under intergovernmental agreements. CNP-identified suppliers may opt in by registering in the optional RO e-Factura register.'` Focus 2. | S, L88 |
| 8 | RO-603 | `b2c.details[1]` | **CLEARED WITH EDIT** (L→S-p) | `'Fiscal receipts from cash registers (OUG 28/1999) that meet the conditions of a simplified invoice are not sent to RO e-Factura.'` OUG138; ANAF Brașov. The old text ("retail sales … not affected") is wider than the rule. | S, OUG138 |
| 29 | RO-604 | `b2c.formats` | **CLEARED** (L→O) | As row 27; RO_EC B2C: report "all B2C domestic transactions in RO E-factura". | O, RO_EC |
| 30 | RO-605 | `b2c.channel` | **CLEARED** (L→O) | As row 2. | O, RO_EC |
| 31 | RO-607 | `b2g.formats` | **CLEARED** (L→O) | "must issue invoices via the RO e-Factura system in UBL 2.1 XML format"; RO_CIUS as row 27. | O, RO_EC |
| 32 | RO-608 | `b2g.channel` | **CLEARED** (L→O) | RO_EC: "The RO e-Factura serves as the central platform for all eInvoicing processes." | O, RO_EC |

### C. `src/others.js` → `RO`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 33 | RO-614 | `sources[0]` | **CLEARED** (S→O) | Opened, 200. Caveat (focus 3 and 4): footer "NO VERIFICATION"; out of date on the deadline and on CNP suppliers. Optional title (not counted): `'eInvoicing in Romania (European Commission; out of date on the upload deadline and on CNP-identified suppliers)'`. | O, RO_EC |
| 34 | RO-615 | `sources[1]` | **CLEARED WITH EDIT** (S only) | Listed at the exact URL (MF_PREZ); host 403. Change `type: 'O'` to `type: 'S'`. It is an early MF presentation; GHID is the better MF source if the COO wants a swap. | S, MF_PREZ |
| 35 | RO-616 | `sources[2]` | **CLEARED WITH EDIT** (S-q, title) | Exact title query returns the URL (OUG120). Change `type: 'O'` to `type: 'S'`. | S, OUG120 |
| 36 | RO-617 | `sources[3]` | **CLEARED WITH EDIT** (S-q, title) | Title "COD FISCAL 08/09/2015 - Portal Legislativ" at the exact URL (CF). Change `type: 'O'` to `type: 'S'`. | S, CF |
| 37 | RO-618 | `sources[4]` (Fiscal Requirements) | **CLEARED WITH EDIT** (replace) | Vendor page; replace with `{ title: 'Legea nr. 88/2026 (RO e-Factura: CNP-identified suppliers, farmers, foreign cultural institutes), Monitorul Oficial 459 of 29 May 2026 (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/311108', type: 'S' }` (L88). | S, L88 |
| 38 | RO-619 | `sources[5]` (Sovos) | **CLEARED WITH EDIT** (replace) | Vendor page; replace with `{ title: 'OUG nr. 89/2025 (5 working days from 1 January 2026), Portal Legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', type: 'S' }` (OUG89). | S, OUG89 |
| 39 | RO-620 | `sources[6]` (vatcalc) | **CLEARED WITH EDIT** (replace) | Vendor page; replace with `{ title: 'ANAF (AJFP Galați): Termen transmitere factură electronică (2 February 2026)', url: 'https://static.anaf.ro/static/3/Galati/20260202132103_termen%20transmitere%20factura%20electronica.pdf', type: 'S' }` (GL26). | S, GL26 |

Paste-ready RO block (only the changed fields; `vatIdExample`, `currency`, `suffix`, `b2g` and `timeline` unchanged):

```js
    lastReviewed: '2026-12-09',
    b2b: { status: 'mandatory', headline: 'E-invoicing through the national RO e-Factura system is mandatory for domestic B2B, and only an invoice that has passed through it is valid.', details: ['Mandatory since 1 January 2024; since 1 July 2024 the e-Factura invoice is the only legal invoice between established businesses.', 'The invoice must be uploaded within 5 working days of issue.'], formats: ['RO_CIUS (UBL 2.1, EN 16931)'], channel: 'RO e-Factura (ANAF), through SPV or the API, directly or through a service provider' },
    b2c: { status: 'mandatory', headline: 'Invoices issued to consumers must also be sent to RO e-Factura, since 1 January 2025.', details: ['Law 88/2026 (Monitorul Oficial 459 of 29 May 2026), in force since 1 June 2026, took three groups of suppliers out of the RO e-Factura obligation, for B2B and B2C invoices: persons identified for tax purposes only by personal number (CNP), individual farmers under the special scheme for farmers, and cultural institutes of other states working in Romania under intergovernmental agreements. CNP-identified suppliers may opt in by registering in the optional RO e-Factura register.', 'Fiscal receipts from cash registers (OUG 28/1999) that meet the conditions of a simplified invoice are not sent to RO e-Factura.'], formats: ['RO_CIUS (UBL 2.1)'], channel: 'RO e-Factura' },
    // CV-RO rows 34 to 39: anaf.ro, mfinante.gov.ro and legislatie.just.ro refuse the proxy, so their pages were seen only as search extracts.
    sources: [
      { title: 'eInvoicing in Romania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108898/eInvoicing+in+Romania', type: 'O' },
      { title: 'Sistemul național privind factura electronică RO e-Factura (Ministerul Finanțelor)', url: 'https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf', type: 'S' },
      { title: 'OUG nr. 120/2021 (RO e-Factura), original text (ANAF)', url: 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_120_2021.pdf', type: 'S' },
      { title: 'Codul fiscal (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', type: 'S' },
      { title: 'Legea nr. 88/2026 (RO e-Factura: CNP-identified suppliers, farmers, foreign cultural institutes), Monitorul Oficial 459 of 29 May 2026 (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/311108', type: 'S' },
      { title: 'OUG nr. 89/2025 (5 working days from 1 January 2026), Portal Legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', type: 'S' },
      { title: 'ANAF (AJFP Galați): Termen transmitere factură electronică (2 February 2026)', url: 'https://static.anaf.ro/static/3/Galati/20260202132103_termen%20transmitere%20factura%20electronica.pdf', type: 'S' },
    ],
```

`b2b.details[2]` (RO-598) is removed; it was the last B2B detail, so no other index moves. If the app's source renderer treats a missing `type` as unverified (as SK's src does), drop `type: 'S'` from the six S sources and keep the comment line instead.

### D. `src/checklists.js` → `RO` and `src/timeline.js`

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| 14 | RO-621 | `ro-1` | **CLEARED** (S-q) | Text and deadline stand. `{ id: 'ro-1', text: 'Send each domestic B2B invoice to RO e-Factura within 5 working days of issue.', who: 'All businesses', scope: 'b2b', deadline: '2026-01-01', checked: true, check: { type: 'S', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', checked: '2026-12-09', ref: 'CV-RO row 14' }, source: 'Emergency Ordinance 89/2025 (amends art. 10(7) OUG 120/2021)' },` GL26 (exact phrase); OUG89 (portal title; "La articolul 10, alineatul (7) se modifică"). Do not cite RO_EC. |
| – | – | `src/timeline.js` | no node | RO has no timeline node and none is proposed. If one is wanted, the cleared fact is: `1 Jan 2026 — RO e-Factura upload deadline becomes 5 working days from issue (OUG 89/2025)`, source GL26, type 'S', ref 'CV-RO row 13'. |

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 40 | RO-1198 | `PORTALS.RO` | **CLEARED WITH EDIT** (S, title at exact URL; medium) | `RO: 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/one_stop_shop',` and add `RO: 'S'` to `PORTAL_CHECK`. A search limited to anaf.ro lists this URL with title "One Stop Shop"; ANAF's OSS user guide and the 2021 press release (A_RPC 1011/05.07.2021) point to "Servicii online / One Stop Shop". Host 403; page text not seen. |
| 41 | RO-1391 | `food.RO` | **CLEARED** (O) | TEDB 11.0: "Food, including beverages, intended for human and animal consumption, live animals and poultry of domestic species, except alcoholic beverages, non-alcoholic beverages NC 2202, foods with added sugar, whose total sugar content is at least 10g/100g product, other than milk formula for newborns, infants and young children, food supplements defined by Law No. 56/2021: art. 291 para (2) lett. b) of Fiscal Code and point 37 (4)-(4^3) of Norms." |
| 42 | RO-1392 | `restaurant.RO` | **CLEARED** (O) | 11.0: "The reduced VAT rate is applied for restaurant and catering services, excluding alcoholic beverages as well as non-alcoholic beverages, falling within CN codes 2202. For details see art. 291 para. (2) letter n) …" |
| 43 | RO-1393 | `books.RO` | **CLEARED** (O) | 11.0: "The reduced VAT rate is applied for the supply of school textbooks, books, newspapers and magazines, either on physical means of support and/or supplied electronically, except for those which have, wholly or predominantly, video or music audio content and those intended exclusively or mainly for advertising. See art. 291 para. (2) letter g) …" |
| 44 | RO-1394 | `medicines.RO` | **CLEARED** (O) | 11.0: "The reduced TVA rate is applied for the supply of medicines for human use. See art. 291 para. (2) letter a) of the Fiscal Code." |
| 45 | RO-1395 | `air.RO` | **NOT YET CHECKED** | No RO passenger-transport row in TEDB; the Fiscal Code cannot be read. No cell. |
| 46 | RO-1396 | `transport.RO` | **NOT YET CHECKED** | As row 45. |
| 47 | RO-1397 | `accommodation.RO` | **CLEARED** (O) | 11.0: "The reduced VAT rate is applied for accommodation in the hotel sector or sectors with similar function, including renting of camping sites. For details see art. 291 para. (2) letter m) …" |
| 48 | RO-1398 | `culture.RO` | **CLEARED** (O) | 11.0: "The reduced VAT rate is applied for the services consisting in allowing access to castles, museums, memorial houses, historical monuments, architectural and archaeological monuments, zoological and botanical gardens. See art. 291 para. (2) letter h) of the Fiscal Code." No RO row for shows, theatres, concerts or cinemas; `rate: null` and the note stand. |

The six cells are right as they stand; no cell text changes. Product records (replace the PR-B lines 151 to 156 in `RECORDS`, or keep PR-B and add these as the later check; all type O, checked '2026-12-09'):
```js
  { cat: 'food', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 41' },
  { cat: 'restaurant', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 42' },
  { cat: 'books', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 43' },
  { cat: 'medicines', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 44' },
  { cat: 'accommodation', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 47' },
  { cat: 'culture', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-RO row 48' },
```

### F. `src/legal.js` → `ro`

All topic rows: `checked: '2026-12-09'`. Rows 18, 22, 23, 24, 25 and 26 were "(Not yet checked)", so each cleared one is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 15 | RO-1027 | `main` | **CLEARED WITH EDIT** (S-q, title at exact URL) | `main: { title: 'Legea nr. 227/2015 privind Codul fiscal (Title VII, TVA)', cite: 'Legea 227/2015', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', type: O, note: 'Monitorul Oficial 688 of 10 September 2015; in force since 1 January 2016. The portal could not be opened; title and publication seen in search extracts.', checked: '2026-12-09', checkType: 'S' },` CF. |
| 16 | RO-1028 | `content` | **CLEARED** (S-p) | Text stands; add `url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', checked: '2026-12-09'`. Art. 319 and the "taxare inversă" mention: RC (consolidation 197070, lit. m), ANAF norms). The paragraph stays unstated: (20)(m) appears only in 2016–2019 consolidations, and row 18 shows paragraph numbers in art. 319 differ between consolidations. |
| 17 | RO-1029 | `deadline` | **CLEARED WITH EDIT** (S-q) | `deadline: { art: 'art. 319(16): the invoice is issued by the 15th day of the month after the chargeable event, unless already issued', url: 'https://legislatie.just.ro/Public/DetaliiDocument/315385', checked: '2026-12-09', checkType: 'S' },` CF16 (exact phrase); GL26 (2026) still refers to "art. 319 alin. (16)". |
| 18 | RO-1030 | `simplified` | **CLEARED WITH EDIT** (S-p) | `simplified: { art: 'Cod fiscal art. 319: a simplified invoice is allowed where the invoice value including VAT is not more than EUR 100 (paragraph number differs between consolidations; not stated)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', checked: '2026-12-09', checkType: 'S' },` One consolidation (192984) places the EUR 100 rule in alin. (11); ANAF Iași 2021 and 2024 refer to alin. (12). The researcher's "319(12)(a)" is not cleared. |
| 19 | RO-1031 | `retention` | **NOT YET CHECKED** | Focus 6. Older art. 25 Law 82/1991: 10 years from the end of the financial year; newer consolidation and MF report: 5 years from 1 July of the following year (Law 36/2023). The researcher's 10-year line must not be applied. No VAT-specific retention rule was seen. |
| 20 | RO-1032 | `einvoice` | **CLEARED WITH EDIT** (S-p; 5 working days S-q) | `einvoice: { art: 'OUG 120/2021 art. 10(7), as amended by OUG 89/2025: 5 working days from issue, from 1 January 2026; art. 10^1(2^1) sets the same deadline for B2C', url: 'https://legislatie.just.ro/Public/DetaliiDocument/305817', checked: '2026-12-09', checkType: 'S' },` OUG89; GL26; ANAF Timiș webinar. |
| 21 | RO-1033 | `reverse` | **CLEARED** (S-p) | Text stands; add `checked: '2026-12-09'`. RC: art. 331(1)/(2), both parties registered under art. 316; "taxare inversă" on the invoice. 2016–2019 consolidations and a 2025 ANAF Cluj note. |
| 22 | RO-1034 | `rates` | **CLEARED WITH EDIT** (O rates and art. 291(2); date S-q) | `rates: { art: 'art. 291: 21% standard; 11% reduced (art. 291(2)), since 1 August 2025 (Law 141/2025)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB; RATES. "Single reduced rate" is left out: TEDB also lists a REDUCED 0.0 row (prostheses). The 9% transitional rate for housing ended 31 July 2026 (RATES, S) and is not shown. |
| 23 | RO-1035 | `oss` | **CLEARED WITH EDIT** (S-p, 2021 material; medium) | `oss: { art: 'Cod fiscal art. 315 (Union scheme), art. 314 (non-Union scheme), art. 315^2 (import scheme); quarterly return form 398', url: 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/one_stop_shop', checked: '2026-12-09', checkType: 'S' },` OSS. The researcher's OPANAF 1387/2021 is left out (one extract). |
| 24 | RO-1036 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: 'Cod fiscal art. 310: exemption up to RON 395,000 annual turnover, from 1 September 2025 (OG 22/2025); registration by the date the ceiling is exceeded', url: 'https://static.anaf.ro/static/3/Cluj/20250912120026_cj_%20plafon_tva_12sep2025.pdf', checked: '2026-12-09', checkType: 'S' },` PLAFON. |
| 25 | RO-1037 | `reporting` | **CLEARED WITH EDIT** (S-p) | `reporting: { art: 'SAF-T (D406): due the last calendar day of the month after the reporting period (month or quarter); small taxpayers since 1 January 2025 (ANAF Order 407/2025)', url: 'https://static.anaf.ro/static/3/Cluj/20250627121421_cj_saft_27iun2025pdf.pdf', checked: '2026-12-09', checkType: 'S' },` SAFT. The researcher's "RO e-Factura is not real-time VAT reporting" is left out (RO_EC contradicts itself; focus 4). |
| 26 | RO-1038 | `penalties` | **CLEARED WITH EDIT** (S-q) | `penalties: { art: 'OUG 120/2021 art. 13^2: fine of 15% of the invoice total for a B2B invoice not issued under art. 10(1) (also for the recipient who records it); late transmission RON 5,000–10,000 (large taxpayers), 2,500–5,000 (medium), 1,000–2,500 (other legal persons and individuals)', url: 'https://static.anaf.ro/static/10/Galati/Vrancea/termene-E-factura.pdf', checked: '2026-12-09', checkType: 'S' },` TERMENE (both exact phrases). The letters of art. 13^2 are not stated (they differ between consolidations). Amounts as in ANAF notices of 2024–2025; no later change seen. |

Not ledger items (suggested, not counted): `rules[0]` (OUG 120/2021) can take `url: 'https://legislatie.just.ro/Public/DetaliiDocument/247243', checked: '2026-12-09'` (title S-q, OUG120); add `{ title: 'Legea nr. 88/2026 (amends art. 10^10 OUG 120/2021), Monitorul Oficial 459 of 29 May 2026', cite: 'Legea 88/2026', url: 'https://legislatie.just.ro/Public/DetaliiDocument/311108', type: O, checked: '2026-12-09' }` to `rules`, and set `lastAmendment: { text: 'Law 88/2026 of 29 May 2026 (e-Factura amendments apply from 1 June 2026)', checked: '2026-12-09' }` if lastAmendment is meant to cover the e-Factura act. No `NO_RECORD` change.

---

## G. `src/verified.js` (suggested batch)

```js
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
// add CV_RO to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_RO]
```

- Apply each text edit together with its record. No record for `b2b.details[2]` (row 6, rejected and removed).
- `RECORDS.RO['timeline[4]']` (GV4-2) is replaced by CV-RO row 13 through the merge; same URL family, now S-q on GL26.
- `ITEMS.RO` can stay; CV_RO now carries records for all nine keys in it.
- **STATUS_TYPE.RO: yes, set `RO: 'O'`** (row 1 cleared on RO_EC, opened), and `STATUS_CHECKED.RO = '2026-12-09'`.
- `PORTALS.RO` and `PORTAL_CHECK.RO = 'S'`: section E. Checklist: section D. Legal rows: section F. Product records: section E.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| RO-594 | `standardRate` | Stands. TEDB: STANDARD "21.0", `situationOn` 2026/07/01; RATES (S-q) for the 19% → 21% change on 1 August 2025. |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 25 | RO-595, 596, 597, 599, 601, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 621, 1028, 1033, 1391, 1392, 1393, 1394, 1397, 1398 |
| CLEARED WITH EDIT | 19 | RO-600, 602, 603, 615, 616, 617, 618, 619, 620, 1027, 1029, 1030, 1032, 1034, 1035, 1036, 1037, 1038, 1198 |
| REJECTED | 1 | RO-598 |
| NOT YET CHECKED | 3 | RO-1031 (retention, conflict), RO-1395 (air), RO-1396 (transport) |

25 + 19 + 1 + 3 = 48 in-scope ledger items (RO-594 is O and out of scope).

Evidence: of the 25 cleared, 18 are O (RO-595, 599, 601, 604, 605, 606, 607, 608, 609, 610, 612, 614 and the six product cells) and 7 are S (RO-596, 597, 611, 613, 621, 1028, 1033). Of the 19 edits, 1 is O (RO-1034) and 18 are S.

**RO verified: 44 cleared (19 O, 25 S), 19 cleared with edit, 1 rejected, 3 still not yet checked.**

Researcher findings I changed:
- RO-598: researcher NOT FOUND (recommend deletion) → REJECTED; delete.
- RO-602: wording tightened (B2B and B2C, as suppliers; "optional again" dropped); the approved ordinance in the law's title is not named (summaries disagree: OUG 128/2024 or OUG 52/2025).
- RO-603: researcher CONFIRMED → edited: only fiscal receipts that meet the simplified-invoice conditions are excepted.
- RO-600: researcher CONFIRMED with optional precision → edited (SPV or API, directly or via a provider).
- RO-1031: researcher CORRECTED to 10 years → NOT YET CHECKED; newer text says 5 years from 1 July of the following year (focus 6).
- RO-1030: researcher's "319(12)(a)" → paragraph left unstated (alin. (11) vs (12) conflict).
- RO-1028: researcher's "(20)(m)" not added; text stands.
- RO-1034: "single reduced rate" dropped (TEDB 0.0 row); 1 August 2025 and Law 141/2025 kept.
- RO-1035: OPANAF 1387/2021 left out. RO-1037: ANAF Order 407/2025 named instead of 1783/2021 for the small-taxpayer start; the real-time sentence left out.
- RO-1032 / RO-597: the "no later than 5 working days after the issue deadline" limb left out (no 2026 verbatim seen).
- RO-1198: researcher NOT FOUND → cleared with edit (anaf.ro "One Stop Shop" page, title at exact URL, S).
- RO-615 to 617: `type: 'O'` → `'S'` (hosts blocked). RO-618 to 620: vendor pages replaced by L88, OUG89, GL26.

## Still open

1. **Romanian hosts** (static.anaf.ro, anaf.ro, mfinante.gov.ro, monitoruloficial.ro: proxy 403; legislatie.just.ro: HTTP/2 error): upgrade every S row to O, starting with L88 (full title: which ordinance it approves), GL26 and OUG 89/2025.
2. **Retention (RO-1031):** current art. 25 Law 82/1991 (10 years vs 5 years from 1 July) and any VAT-specific rule.
3. **Art. 319 paragraph numbers** (simplified invoice (11)/(12); content (20)(m)) in the current consolidation.
4. **Passenger transport (RO-1395, 1396):** Fiscal Code art. 291 / 294 text; no TEDB row.
5. **Commission page:** do not cite its "five calendar days" sentences or its CNP sentences ("required to issue eInvoices since1 June 2026"); the footer says "NO VERIFICATION". Consider telling the Commission's contact address (given on the page) that the deadline changed on 1 January 2026.
6. **OSS articles (RO-1035):** sources are 2021; re-check against the current Fiscal Code.
