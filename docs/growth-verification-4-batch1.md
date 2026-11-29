# Growth Leader verification 4, batch 1: country statuses and standard VAT rates (29 November 2026)

Scope: independent re-check of docs/research-round-8-batch1.md: 44 status rows (area "profile-status" in docs/coo-unverified-audit-1) and 27 standard VAT rates (area "rate").

Method
- **I opened every source myself (type O)**, independently of Research's saved copies. Copies are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/gv4/`.
- **Commission pages:**
  - All 26 Commission eInvoicing country pages were fetched with curl (HTTP 200) and converted to text. "Last updated" dates run from 24 September to 21 October 2026. The CZ source is the 2025 Czechia sheet, also fetched.
  - The B2G/B2B/B2C "mandate" values were read from each page's summary table. They match Research's table values on every page.
- **BOE pages:**
  - Opened: Real Decreto 238/2026 (BOE-A-2026-7295), Ley 25/2013 (BOE-A-2013-13722), Orden HAC/1028/2026 (BOE-A-2026-20587, new: Research had not opened it) and RDL 43/2026 (BOE-A-2026-24701).
- **gesetze-im-internet.de:** the ERechV overview page and § 3 were opened; the separate § 11 page reset the connection, but the overview page contains § 11.
- **TEDB rates:**
  - I posted the same VAT Search request myself to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch`: all member states, "dateTo" 2026/11/29.
  - HTTP 200; 58 result groups.
  - The STANDARD rates were compared programmatically with `src/countries.js`.
- **Type S** marks a fact seen only in a search extract. One such case: FI "1 April 2020" (valtiokonttori.fi and finlex.fi are not on the allowed list).
- All checks dated **2026-11-29**.

Counts
- Status rows (44): 38 CLEARED and 6 CLEARED WITH EDIT (rows 2, 20, 33, 34, 36, 40). 0 rejected.
  - Type: 43 rest on pages I opened (type O). Row 14 has one date part that is S only.
  - Two rows are now type O where Research had S: row 10 (CZ sheet opened) and row 18 (ERechV opened).
  - Row 40 no longer depends on a round 5 extract: the Order's entry into force was opened on BOE.
- Parts to relabel "not yet checked": 9 status parts plus 1 side-note claim (section 2). Wording corrections: 7 (section 3).
- Standard rates: 27 of 27 CLEARED, type O (TEDB API), all equal to the app's values.

---

## 1. Cleared items (paste-ready)

Common fields for every status item below: `checked: '2026-11-29'`, `sourceType: 'O'`. EC URLs use the prefix `https://ec.europa.eu/digital-building-blocks/sites/`:
- AT spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria
- BE …/467108877/eInvoicing+in+Belgium
- BG …/467108878/eInvoicing+in+Bulgaria
- HR …/467108879/eInvoicing+in+Croatia
- CY display/DIGITAL/eInvoicing+in+Cyprus
- CZ spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet
- DK …/467108882/eInvoicing+in+Denmark
- EE …/467108883/eInvoicing+in+Estonia
- FI …/467108884/eInvoicing+in+Finland
- FR …/467108885/eInvoicing+in+France
- DE …/467108886/eInvoicing+in+Germany
- GR …/467108887/eInvoicing+in+Greece
- HU …/467108888/eInvoicing+in+Hungary
- IE …/467108889/eInvoicing+in+Ireland
- IT …/467108890/eInvoicing+in+Italy
- LV …/467108891/eInvoicing+in+Latvia
- LT …/467108892/eInvoicing+in+Lithuania
- LU …/467108893/eInvoicing+in+Luxembourg
- NL …/467108895/eInvoicing+in+The+Netherlands
- PL …/467108896/eInvoicing+in+Poland
- PT …/467108897/eInvoicing+in+Portugal
- SK …/467108899/eInvoicing+in+Slovakia
- SI …/467108900/eInvoicing+in+Slovenia
- ES …/467108901/eInvoicing+in+Spain
- SE …/467108902/eInvoicing+in+Sweden

For PL use the spaces URL above, not the outdated wikis/display copy. The fetched page is the current version.

### 1.1 src/others.js

| Row | Object | Status / headline as shipped (unchanged unless marked) | Evidence I saw (opened page) | Source |
|---|---|---|---|---|
| 1 | BE b2c | Voluntary: no B2C mandate | "There is no business-to-consumer (B2C) eInvoicing mandate." Table B2C: NO | EC BE |
| 2 | BE b2g | **EDIT:** "E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by contract value and publication date; contracts below EUR 3,000 are exempt." | "The Royal Decree of March 9, 2022 further expands this obligation, introducing a phased implementation based on contract value and publication date. Suppliers must issue eInvoices for tenders, except for contracts below EUR 3 000"; table B2G: YES. "March 2024" does not appear on the page. | EC BE |
| 3 | BG b2c | Voluntary | Table B2C: NO | EC BG |
| 4 | BG b2g | Public bodies must receive; suppliers not obliged | Table B2G: NO; "All public contracting authorities are required to accept and process electronic invoices" | EC BG |
| 5 | HR b2b | Mandatory since 1 Jan 2026; small VAT-exempt businesses from 1 Jan 2027 | "A B2B mandate began implementation on 1 January 2026 ... with the mandate extending to small, VAT-exempt businesses on 1 January 2027". The page's own table says B2B NO, so cite the text and not the table. | EC HR (plus porezna.gov.hr, S, cleared in GV2) |
| 6 | HR b2c | Voluntary | "There is no business-to-consumer (B2C) mandate"; table NO | EC HR |
| 7 | HR b2g | Mandatory since 1 Jul 2019 | "since 1 July 2019, all suppliers must issue structured eInvoices when providing goods or services to public sector entities" | EC HR |
| 8 | CY b2b | No mandate | Table B2B: NO (page updated 19 Oct 2026). Moves CY from label E to an official basis for "no mandate". The "no date announced" part is not stated; keep it as "no date has been found". | EC CY |
| 9 | CY b2c | Voluntary | Table B2C: NO | EC CY |
| 10 | CZ b2g | Public bodies must receive; suppliers not obliged | Table B2G: NO; "There are no current business-to-business (B2B) or business-to-consumer (B2C) eInvoicing mandates"; "public authorities must accept these eInvoices" | EC CZ 2025 sheet (O, opened) |
| 11 | DK b2c | Voluntary | Table B2C: NO | EC DK |
| 12 | EE b2c | Voluntary | Table B2C: NO | EC EE |
| 13 | EE b2g | Mandatory since 1 Jul 2019 | "B2G transactions in Estonia since 1 July 2019" (the page splits "s ince") | EC EE |
| 14 | FI b2b | On request: a business customer may demand an e-invoice (Act 241/2019); no general mandate | Table B2B: PARTIAL; "There is no business-to-business (B2B) mandate. However, under the eInvoicing Act 241/2019, companies with an annual turnover exceeding EUR 10,000 are entitled to request EN-compliant eInvoices from their suppliers." The date "since 1 April 2020" is S only: a Finnish State Treasury extract says the act "tuli voimaan 1.4.2020", but an English State Treasury page gives 1 April 2019 for central government. Medium confidence; open Finlex 241/2019 when reachable. | EC FI (O); valtiokonttori.fi (S) |
| 15 | FR b2c | No e-invoice to consumers; B2C e-reporting on the same timetable | "There are no current business-to-consumer (B2C) eInvoicing mandates."; "Starting 1 September 2026, France will require the biggest VAT-registered companies ... to submit detailed transaction data for B2C ..."; smallest companies "1 September 2027" | EC FR |
| 16 | FR b2g | Mandatory for all suppliers since 2020 | "Since 2020, Contractors and subcontractors ... shall submit their invoices electronically" | EC FR |
| 19 | GR b2c | Voluntary | "There are no current business-to-consumer (B2C) eInvoicing mandates." | EC GR |
| 20 | GR b2g | **EDIT:** "Mandatory for contracts over EUR 2,500, phased in for award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the authority." | "now all Contracting Authorities receive electronic invoices for Public Contracts over EUR 2 500, whose award procedures have begun at 13/9/2023 or 1/1/2024 or 1/6/2024 depending on the type of CA". The app's "2023 to 2025" is not supported: the last phase is 2024. | EC GR |
| 21 | HU b2c | Voluntary | Table B2C: NO | EC HU |
| 22 | HU b2g | Public bodies must receive; suppliers not obliged | "Hungary has no B2G eInvoicing mandate." Table B2G: NO | EC HU |
| 23 | IE b2c | Voluntary | Table B2C: NO | EC IE |
| 24 | IE b2g | Public bodies must receive; suppliers not obliged | Table B2G: NO; the B2B row mentions phased implementation from November 2028 | EC IE |
| 26 | LV b2c | Voluntary | Table B2C: NO | EC LV |
| 27 | LT b2b | No mandate, no confirmed date | Table B2B: NO. The page also says "mandatory eInvoicing targeted for 1 January 2028"; that is a target, not law. Do not show it as a date. | EC LT |
| 28 | LT b2c | Voluntary | Table B2C: NO | EC LT |
| 29 | LT b2g | Mandatory since 1 Jul 2017; through SABIS since July 2024 | "Since 1 July 2017, all suppliers ..."; "The transition to the SABIS platform from July 2024" | EC LT |
| 30 | LU b2c | Voluntary | Table B2C: NO | EC LU |
| 31 | LU b2g | Mandatory for all suppliers since 18 Mar 2023 | "Since 18 March 2023, all Luxembourg or foreign economic operators must issue compliant eInvoices" | EC LU |
| 34 | PL b2c | **EDIT:** "Sales to consumers are outside the KSeF mandate." Drop "using KSeF for them is optional" or label it not yet checked. | Table B2C: NO | EC PL |
| 35 | PL b2g | Follows the KSeF mandate | "From 1 February 2026, Large Businesses supplying goods or services to public authorities are required to issue structured eInvoices through KSeF ..." (the page's B2B table cell "NO" is outdated; do not copy it) | EC PL |
| 36 | PT b2b | **EDIT:** "No B2B e-invoicing mandate; paper or PDF invoices are allowed." Mark the ATCUD/QR sentence "not yet checked". | "There is no compulsory eInvoicing for business-to-business (B2B) or business-to-consumer (B2C) transactions in Portugal. For B2B exchanges, businesses can opt for paper or PDF invoices." The same page calls ATCUD "optional" in its e-invoice context and says PDFs need a QES "from 2026". Both are outdated or out of scope, so do not cite this page for ATCUD (batch 7, AT/DL 28/2019). | EC PT |
| 37 | PT b2c | Voluntary | same quote as row 36 | EC PT |
| 38 | SK b2c | Voluntary | Table B2C: NO | EC SK |
| 39 | SI b2c | Voluntary | Table B2C: NO | EC SI |
| 43 | SE b2c | Voluntary | Table B2C: NO | EC SE |
| 44 | SE b2g | Mandatory since 1 Apr 2019 | "The Act on electronic invoicing in public procurement (2018:1277)"; "1 April 2019" | EC SE |

### 1.2 src/de.js
- **Row 17**, b2c voluntary: CLEARED. Table B2C: NO (EC DE).
- **Row 18**, b2g: "E-invoicing is mandatory for suppliers to federal authorities since 27 November 2020. Rules for states and municipalities differ by state." CLEARED, type O.
  - ERechV § 11(3), opened on gesetze-im-internet.de: "§ 3 Absatz 1 tritt am 27. November 2020 in Kraft."
  - § 3(1): "Rechnungssteller müssen Rechnungen gegenüber Rechnungsempfängern in elektronischer Form ausstellen und übermitteln."
  - EC DE: Länder are "not obliged by federal law".
  - Source URL: https://www.gesetze-im-internet.de/erechv/BJNR355500017.html

### 1.3 src/it.js
- **Row 25**, b2g dates (central bodies since June 2014; all public administrations since 31 March 2015): CLEARED.
- EC IT: "Since June 2014, all central government authorities have been required to receive and process structured electronic invoices, with the obligation extended to all public sector entities (including regional and local administrations) from 31 March 2015."
- The app's "6 Jun 2014" day is not on the page; the page gives "June 2014". Show "June 2014", or keep 6 June and mark the day not yet checked.

### 1.4 src/nl.js
- **Row 32**, b2c voluntary now: CLEARED. Table B2C: NO.
- **Row 33**, b2g: CLEARED WITH EDIT. New text: "Suppliers to central government must send structured e-invoices; all public bodies must be able to receive EN 16931 e-invoices since 1 November 2019."
  - EC NL (table B2G: PARTIAL): "since 1 November 2019, all public sector entities are required to receive and process structured eInvoices compliant with the European standard (EN 16931)"; "All suppliers to central government bodies must issue structured eInvoices".
  - The page cites the "law of 20 December 2017 amending the Public Procurement Law 2012", not a 1 January 2017 start.

### 1.5 src/es.js
- **Row 40**, b2b: CLEARED WITH EDIT, type O. Every element was opened on BOE. RD 238/2026 can be cited again; GV3 removed it only because it had not been seen.
- New headline and detail:
  > "B2B e-invoicing is enacted by Real Decreto 238/2026 (BOE no. 79, 31 March 2026). It applies 12 months after Order HAC/1028/2026 entered into force (6 October 2026) for businesses whose volume of operations exceeded €8 million in the previous calendar year, and 24 months after it for all others, that is from 6 October 2027 and 6 October 2028. For the first 12 months, e-invoices must be accompanied by a PDF."
- Evidence:
  - RD 238/2026, DF 4.1: application "contados desde la entrada en vigor de la orden ministerial ... a) Doce meses después, para los empresarios y profesionales cuyo volumen de operaciones ... haya excedido de 8 millones de euros durante el año natural inmediato anterior. b) Veinticuatro meses después, para el resto"; the PDF accompaniment is in the transitional provision.
  - Orden HAC/1028/2026: "« BOE » núm. 247, de 5 de octubre de 2026"; "Fecha de entrada en vigor: 06/10/2026"; DF única: "entrará en vigor el día siguiente al de su publicación ..., dándose inicio al cómputo de los plazos".
  - The two dates are derived by adding 12 and 24 months to 6 October 2026. Say "that is" (as above), not that the decree prints them.
- Timeline node es-2027: replace the GV3 wording with "Under Real Decreto 238/2026, businesses with a volume of operations above €8 million must issue B2B e-invoices from 6 October 2027 (12 months after Order HAC/1028/2026 took effect); all others from 6 October 2028." Sources: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295 and https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20587 (type O).
- **Row 41**, b2c voluntary; RD 238/2026 covers only B2B: CLEARED. EC ES: "There is no business-to-consumer (B2C) mandate". RD title: "... facturación electrónica obligatoria entre empresarios y profesionales".
- **Row 42**, b2g: CLEARED, type O. New text: "Mandatory since 15 January 2015 (Law 25/2013, art. 4) for companies and other listed entities, through the general entry point (FACe); public administrations may exempt invoices up to €5,000."
  - Ley 25/2013: "salvo el artículo 4, que entrará en vigor el 15 de enero de 2015"; "estarán obligadas al uso de la factura electrónica y a su presentación a través del punto general de entrada que corresponda, las entidades siguientes: a) Sociedades anónimas; b) Sociedades de responsabilidad limitada ..."; "facturas cuyo importe sea de hasta 5.000 euros".
  - The EC page's "1 January 2015" is wrong; the BOE text prevails.
  - URL: https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722

### 1.6 Standard VAT rates: src/countries.js (EU table)

All 27 rates are CLEARED, type O.
- Source: TEDB VAT Search, https://ec.europa.eu/taxation_customs/tedb/#/vat-search (data from https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch, "dateTo" 2026/11/29). Add to each rate: `rateSource: 'TEDB'`, `rateChecked: '2026-11-29'`. TEDB notes the data is supplied by member states.

| CC | Rate | TEDB situation on | | CC | Rate | TEDB situation on |
|---|---|---|---|---|---|---|
| AT | 20 | 2026-07-01 | | IE | 23 | 2026-07-01 |
| BE | 21 | 2026-07-01 | | IT | 22 | 2026-07-01 |
| BG | 20 | 2026-07-01 | | LV | 21 | 2026-07-01 |
| HR | 25 | 2026-07-01 | | LT | 21 | 2026-07-01 |
| CY | 19 | 2026-01-01 | | LU | 17 | 2026-07-01 |
| CZ | 21 | 2026-07-01 | | MT | 18 | 2026-07-01 |
| DK | 25 | 2026-07-01 | | NL | 21 | 2026-07-01 |
| EE | 24 | 2026-07-01 | | PL | 23 | 2026-07-01 |
| FI | 25.5 | 2026-07-01 | | PT | 23 | 2026-01-01 (mainland) |
| FR | 20 | 2026-07-01 | | RO | 21 | 2026-07-01 |
| DE | 19 | 2026-07-01 | | SK | 23 | 2026-07-01 |
| GR (TEDB "EL") | 24 | 2026-01-01 | | SI | 22 | 2026-07-01 |
| HU | 27 | 2026-07-01 | | ES | 21 | 2026-07-01 |
| | | | | SE | 25 | 2026-07-01 |

Notes:
- DE also has a "VAT - Import" row at 19.
- ES has a 7.0 row commented "VAT - Canary Islands". That is not a standard VAT rate of Spain; the Canary Islands are outside the VAT territory, as es.js says.
- The IE comment confirms 23% since 1 March 2021.
- **src/oss.js:** remove the "not source-checked" label for DK, SK and RO, and attach the TEDB source and check date.

---

## 2. Parts not found or rejected (relabel "not yet checked")

| Row / item | Part | Why |
|---|---|---|
| 2 BE b2g | "fully phased in by March 2024" | Not on the EC page; replaced by the cleared wording |
| 14 FI b2b | "since 1 April 2020" | S only, and official extracts conflict (1 April 2019 for central government; 1.4.2020 for the act per one notice). Keep with "not yet checked against the Act" until Finlex 241/2019 is opened. |
| 20 GR b2g | "phased in 2023 to 2025" (the 2025 end) | The page's last phase is 1 June 2024 |
| 25 IT b2g | the day "6 Jun" 2014 | The page says "June 2014" |
| 27 LT b2b | any 2028 date | "targeted", not law |
| 33 NL b2g | "for contracts concluded from 1 January 2017"; nl.js "18 April 2019" for receiving | Neither date is on an official page seen; EC gives 1 November 2019 for all public bodies receiving |
| 34 PL b2c | "using KSeF for them is optional" | Not on the EC page |
| 36 PT b2b | "certified software with ATCUD and QR code" | Not supported by the EC page, which calls ATCUD optional in its e-invoice context; needs AT or DL 28/2019 (batch 7) |
| 8 CY b2b | "no date has been announced" | Absence not stated on the page; show "no date found" |
| RDL 43/2026 side note | "Spain's ViDA transposition bill has lapsed" | Not stated. The RDL preamble only cites the dissolution of the Cortes by RD 806/2026 of 5 October, with elections on 29 November 2026 and the new chambers constituted on 23 December 2026. The lapse is an inference: keep it out. |

Do not copy these outdated or self-contradictory EC summary values into the app:
- HR B2B "NO"
- PL B2B "NO"
- ES B2B "NO"
- ES B2G "since 1 January 2015" (the BOE says 15 January 2015)
- GR second phase "1 October 2026" (moved to 2 November 2026)
- PT "QES from 2026" and "ATCUD optional"

---

## 3. Wording corrections (summary)

1. **BE b2g:** "E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by contract value and publication date; contracts below EUR 3,000 are exempt."
2. **GR b2g:** "Mandatory for contracts over EUR 2,500, phased in for award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the authority."
3. **NL b2g:** "Suppliers to central government must send structured e-invoices; all public bodies must be able to receive EN 16931 e-invoices since 1 November 2019." Remove or relabel "18 April 2019" and "1 January 2017".
4. **PL b2c:** "Sales to consumers are outside the KSeF mandate." Remove "optional" or label it.
5. **PT b2b:** "No B2B e-invoicing mandate; paper or PDF invoices are allowed." ATCUD/QR is labelled "not yet checked".
6. **ES b2b and node es-2027:** wording in 1.5. Cite RD 238/2026 and Order HAC/1028/2026, and give the dates as "that is", derived from 6 October 2026.
7. **VERI*FACTU (es.js; correction to GV2/GV3):** RDL 43/2026 does not print "6 October 2028". It ties the adaptation deadline to "el transcurso del plazo previsto en la letra b) del apartado 1 de la disposición final cuarta del Real Decreto 238/2026" (in force 26/11/2026). Ship: "Invoicing software must be adapted by the end of the second Real Decreto 238/2026 period, that is before 6 October 2028 (RDL 43/2026)." The AEAT note's "antes del 6 de octubre de 2028" (S) supports the derived date.
