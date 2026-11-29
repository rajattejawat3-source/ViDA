# Research round 8, batch 1: country statuses and standard VAT rates (29 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.
Scope: the 44 class C, D and E status rows in docs/coo-unverified-audit-1.json (area "profile-status") and the 27 standard rates (area "rate"). Plan item R8-1 also listed the ES B2B status. B2B, B2C and B2G statuses already at class B were not re-checked.

Method
- **Type O means the page was opened and read in full**, not a search extract. Three kinds of page:
  - 26 Commission eInvoicing country pages, fetched with curl and converted to text. Each shows a "Last updated" date between 24 Sep and 21 Oct 2026. Saved copies: /tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/research6/ec/<CC>.txt.
  - BOE pages, fetched with curl.
  - The Commission's Taxes in Europe Database (TEDB). It is a JavaScript app, so it was opened in Playwright (headless Chromium through the session proxy). The "VAT Search" was run for all member states with "To" = 2026/11/29. The rates come from the app's own response: tedb/rest-api/vatSearch, request saved as scratchpad research6/vat_req.json, response as vat_resp.json.
- **Type S** means only a search extract was seen.
- Every item was checked on 2026-11-29.
- **Caveat on the Commission pages:** they are Commission summaries, not national law. Their summary tables sometimes contradict their own text or are out of date (HR, PL, ES, noted below). National law is preferred where it was reachable.
- Commission country-page URLs used below (prefix https://ec.europa.eu/digital-building-blocks/sites/):
  - AT spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria; BE …/467108877/eInvoicing+in+Belgium; BG …/467108878/eInvoicing+in+Bulgaria; HR …/467108879/eInvoicing+in+Croatia; CY display/DIGITAL/eInvoicing+in+Cyprus
  - DK …/467108882/eInvoicing+in+Denmark; EE …/467108883/eInvoicing+in+Estonia; FI …/467108884/eInvoicing+in+Finland; FR …/467108885/eInvoicing+in+France; DE …/467108886/eInvoicing+in+Germany
  - GR …/467108887/eInvoicing+in+Greece; HU …/467108888/eInvoicing+in+Hungary; IE …/467108889/eInvoicing+in+Ireland; IT …/467108890/eInvoicing+in+Italy; LV …/467108891/eInvoicing+in+Latvia
  - LT …/467108892/eInvoicing+in+Lithuania; LU …/467108893/eInvoicing+in+Luxembourg; NL …/467108895/eInvoicing+in+The+Netherlands; PL (wikis/display/DIGITAL/eInvoicing+in+Poland); PT …/467108897/eInvoicing+in+Portugal
  - RO …/467108898/eInvoicing+in+Romania; SK …/467108899/eInvoicing+in+Slovakia; SI …/467108900/eInvoicing+in+Slovenia; ES …/467108901/eInvoicing+in+Spain; SE …/467108902/eInvoicing+in+Sweden
- Each Commission page has a summary table with "B2G / B2B / B2C mandate" set to YES, NO or PARTIAL.

## A. Country statuses (44 rows)

Verdicts: CONFIRMED / CORRECTED (exact new wording given) / NOT FOUND.

| # | Item as shown (audit class) | Verdict | Evidence (exact quote) | URL | Type |
|---|---|---|---|---|---|
| 1 | BE B2C voluntary, no mandate (C) | CONFIRMED | "There is no business-to-consumer (B2C) eInvoicing mandate." | EC BE | O |
| 2 | BE B2G mandatory for all suppliers "(fully phased in by March 2024)" (C) | CONFIRMED status. The date "March 2024" is NOT FOUND. Suggested wording: "E-invoicing to public bodies is mandatory, phased in by contract value and publication date; contracts below EUR 3,000 are exempt." | Table: "B2G mandate … YES". Text: "introducing a phased implementation based on contract value and publication date. Suppliers must issue eInvoices for tenders, except for contracts below EUR 3 000" | EC BE | O |
| 3 | BG B2C voluntary (C) | CONFIRMED | Table: "Business-to-Consumers (B2C) mandate … NO" | EC BG | O |
| 4 | BG B2G: public bodies must receive; suppliers not obliged (C) | CONFIRMED | Table: "B2G mandate … NO"; "All public contracting authorities are required to accept and process electronic invoices that comply with the European Standard … above EU Public Procurement thresholds" | EC BG | O |
| 5 | HR B2B mandatory since 1 Jan 2026 (Fiscalization 2.0) (D) | CONFIRMED in the page text. The page's own summary table still says "B2B … NO", so the page is internally inconsistent. | "A B2B mandate began implementation on 1 January 2026. This means that VAT-registered large businesses are required to issue and receive structured eInvoices for domestic B2B transactions, with the mandate extending to small, VAT-exempt businesses on 1 January 2027". Also (S, round 7) porezna.gov.hr eRačun page: "Od 1. siječnja 2027. godine obveza izdavanja i fiskalizacije izdavanja eRačuna širi se i na porezne obveznike izvan sustava PDV-a." | EC HR; https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun | O / S |
| 6 | HR B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC HR | O |
| 7 | HR B2G mandatory since 1 Jul 2019 (C) | CONFIRMED | "Croatia has a Business-to-Government (B2G) eInvoicing mandate. This means that since 1 July 2019, all suppliers must issue structured eInvoices when providing goods or services to public sector entities" | EC HR | O |
| 8 | CY B2B: no mandate, no date announced (E) | CONFIRMED | Table: "B2B mandate … NO" (page last updated Oct 19, 2026) | EC CY | O |
| 9 | CY B2C voluntary (E) | CONFIRMED | Table: "B2C mandate … NO" | EC CY | O |
| 10 | CZ B2G: public bodies receive; suppliers not obliged (C) | CONFIRMED. No Commission country page for CZ was found; the evidence is the 2025 sheet. | "no current B2B or B2C eInvoicing mandates"; "all public contracting authorities are required to accept and process electronic invoices meeting the European standard for public procurement above EU thresholds" (extract) | https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet | S |
| 11 | DK B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC DK | O |
| 12 | EE B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC EE | O |
| 13 | EE B2G mandatory since 1 Jul 2019 (D) | CONFIRMED | "mandatory for all Business-to-Government (B2G) transactions in Estonia since 1 July 2019. Since July 2025 the new universal …" (the page splits the words across lines) | EC EE | O |
| 14 | FI B2B "ondemand": a business customer may demand an e-invoice since 1 Apr 2020; no general mandate (D) | CONFIRMED | EC FI: table "B2B mandate … PARTIAL"; "companies with an annual turnover exceeding EUR 10,000 are entitled to request EN-compliant eInvoices from their suppliers". State Treasury: "Laki hankintayksiköiden ja elinkeinonharjoittajien sähköisestä laskutuksesta (241/2019) tuli voimaan 1.4.2020." | EC FI; https://www.valtiokonttori.fi/uutinen/valtio-vastaanottaa-eurooppalaisen-standardin-mukaisia-laskuja/ | O / S |
| 15 | FR B2C "phased": no e-invoice to consumers, B2C e-reporting on the same timetable (C) | CONFIRMED | "There are no current business-to-consumer (B2C) eInvoicing mandates." "Starting 1 September 2026, France will require the biggest VAT-registered companies, including certain foreign entities, to submit detailed transaction data for B2C and cross-border transactions directly to tax authorities through approved platforms. The smallest companies will have to comply with this obligation on 1 September 2027." | EC FR | O |
| 16 | FR B2G mandatory for all suppliers since 2020 (C) | CONFIRMED | "Since 2020, Contractors and subcontractors authorised for direct payment under contracts concluded by the State, local authorities, and public institutions shall submit their invoices electronically" | EC FR | O |
| 17 | DE B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC DE | O |
| 18 | DE B2G mandatory for suppliers to federal authorities since 27 Nov 2020; state rules differ (D) | CONFIRMED | ERechV / e-rechnung-bund extract: "§ 3 Absatz 1 tritt am 27. November 2020 in Kraft." EC DE: "Invoices addressed to the highest and high Federal Administration … Länder level: not obliged by federal law." | https://www.gesetze-im-internet.de/erechv/BJNR355500017.html (could not be opened: host not allowed); https://e-rechnung-bund.de/en/faq; EC DE | S / O |
| 19 | GR B2C voluntary (C) | CONFIRMED | "There are no current business-to-consumer (B2C) eInvoicing mandates." | EC GR | O |
| 20 | GR B2G mandatory, phased in 2023 to 2025 (C) | CONFIRMED. Suggested more precise wording: "phased in for award procedures begun from 13 Sep 2023, 1 Jan 2024 or 1 Jun 2024, depending on the authority". | "gradually introduced as defined by the Joint Ministerial Decision No. 52445 EX 2023 and now all Contracting Authorities receive electronic invoices for Public Contracts over EUR 2 500, whose award procedures have begun at 13/9/2023 or 1/1/2024 or 1/6/2024 depending on the type of CA". Note: the same page gives the second B2B phase as "1 October 2026", which is out of date (moved to 2 Nov 2026 by A.1197/2026). | EC GR | O |
| 21 | HU B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC HU | O |
| 22 | HU B2G: public bodies receive; suppliers not obliged (C) | CONFIRMED | "Hungary has no B2G eInvoicing mandate." | EC HU | O |
| 23 | IE B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC IE | O |
| 24 | IE B2G: public bodies receive; suppliers not obliged (C) | CONFIRMED | Table: "B2G mandate … NO"; "B2B mandate … NO / Phased implementation planned from November 2028" | EC IE | O |
| 25 | IT B2G: since 2014 for central bodies, 31 Mar 2015 for all others (D) | CONFIRMED | "Since June 2014, all central government authorities have been required to receive and process structured electronic invoices, with the obligation extended to all public sector entities (including regional and local administrations) from 31 March 2015." | EC IT | O |
| 26 | LV B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC LV | O |
| 27 | LT B2B: no mandate, no confirmed date (D) | CONFIRMED | Table: "B2B mandate … NO". Note: a Commission extract (round 7, S) mentions "mandatory eInvoicing targeted for 1 January 2028"; that is not law. | EC LT | O |
| 28 | LT B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC LT | O |
| 29 | LT B2G mandatory since 1 Jul 2017; through SABIS since 1 Jul 2024 (C) | CONFIRMED | "Since 1 July 2017, all suppliers participating in public procurement contracts were required to submit structured electronic invoices"; "The transition to the SABIS platform from July 2024 …" | EC LT | O |
| 30 | LU B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC LU | O |
| 31 | LU B2G mandatory for all suppliers since 18 Mar 2023 (C) | CONFIRMED | "Since 18 March 2023, all Luxembourg or foreign economic operators must issue compliant eInvoices to Luxembourg public sector bodies in the context of public procurement contracts." | EC LU | O |
| 32 | NL B2C voluntary, now and under the 2030 plan (C) | CONFIRMED for now (table "B2C … NO"). The 2030 plan has no B2C part per the consultation (round 6, S). | Table: "B2C mandate … NO" | EC NL | O |
| 33 | NL B2G mandatory for suppliers to central government "for contracts concluded from 1 January 2017" (D) | CONFIRMED for the duty of suppliers to central government. The "1 January 2017" date is NOT FOUND on an official page. Suggested wording: "Suppliers to central government must send structured e-invoices; all public bodies must be able to receive EN 16931 e-invoices since 1 November 2019 (European Commission)". Conflict: nl.js b2g.details says "18 April 2019" for receiving. | Table: "B2G mandate … PARTIAL"; "since 1 November 2019, all public sector entities are required to receive and process structured eInvoices compliant with the European standard (EN 16931)"; "All suppliers to central government bodies must issue structured eInvoices in accepted formats, such as Peppol BIS 3.0 and SI-UBL 2.0" | EC NL | O |
| 34 | PL B2C: outside the KSeF mandate, KSeF optional (C) | CONFIRMED that there is no B2C mandate. The "optional KSeF" part is NOT FOUND on this page. | Table: "B2C mandate … NO" | EC PL | O |
| 35 | PL B2G follows the KSeF mandate (C) | CONFIRMED. Note: the page's summary table still says "B2B … NO", which is out of date. | "From 1 February 2026, Large Businesses supplying goods or services to public authorities are required to issue structured eInvoices through KSeF and since 1 April 2026 this obligation was extended to most remaining businesses, will full implementation scheduled from 1 January 2027" | EC PL | O |
| 36 | PT B2B: no mandate, but certified software with ATCUD and QR code (C) | CONFIRMED that there is no mandate. The ATCUD/QR requirement is NOT FOUND on this page; it needs AT or DL 28/2019, see batch 7. | "There is no compulsory eInvoicing for business-to-business (B2B) or business-to-consumer (B2C) transactions in Portugal. For B2B exchanges, businesses can opt for paper or PDF invoices." (The page's next sentence, "From 2026, PDF invoices will need … a Qualified Electronic Signature", is out of date.) | EC PT | O |
| 37 | PT B2C voluntary (C) | CONFIRMED | same quote as row 36 | EC PT | O |
| 38 | SK B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC SK | O |
| 39 | SI B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC SI | O |
| 40 | ES B2B "planned": enacted by RD 238/2026, applies 6 Oct 2027 or 6 Oct 2028 (D) | CONFIRMED (national law opened). RD 238/2026 of 25 March was published in BOE no. 79 of 31 Mar 2026. Final provision 4: in force 20 days after publication. It applies 12 months after the ministerial order for businesses above EUR 8 million and 24 months after it for the rest. The order (HAC/1028/2026) took effect 6 Oct 2026 per round 5 (S, not re-opened), giving 6 Oct 2027 and 6 Oct 2028. The Commission ES page (updated Sep 24, 2026) still says "B2B … NO"; it is out of date. | "Real Decreto 238/2026, de 25 de marzo, por el que se desarrolla el sistema de facturación electrónica obligatoria entre empresarios y profesionales …"; "BOE núm. 79, de 31 de marzo de 2026"; "las obligaciones reguladas en el real decreto serán exigibles en dos fases: transcurridos doce meses para los empresarios y profesionales cuyo volumen de operaciones haya superado los 8 millones de euros en el año natural anterior, y a los veinticuatro meses para el resto"; transitional provision 2: "deberán acompañar dichas facturas electrónicas de un documento en formato PDF" for twelve months | https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295 | O |
| 41 | ES B2C voluntary; RD 238/2026 covers only B2B (C) | CONFIRMED | EC ES: "There is no business-to-consumer (B2C) mandate." RD title: "… entre empresarios y profesionales" | EC ES; BOE-A-2026-7295 | O |
| 42 | ES B2G mandatory since 15 Jan 2015 (Law 25/2013) (D) | CONFIRMED (national law opened). The Commission page says "since 1 January 2015"; the BOE text prevails. | Ley 25/2013: "salvo el artículo 4, que entrará en vigor el 15 de enero de 2015"; art. 4: "estarán obligadas al uso de la factura electrónica y a su presentación a través del punto general de entrada … a) Sociedades anónimas; b) Sociedades de responsabilidad limitada; …"; "las Administraciones Públicas podrán excluir reglamentariamente de esta obligación … facturas cuyo importe sea de hasta 5.000 euros" | https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722 | O |
| 43 | SE B2C voluntary (C) | CONFIRMED | Table: "B2C mandate … NO" | EC SE | O |
| 44 | SE B2G mandatory since 1 Apr 2019 (C) | CONFIRMED | "The Act on electronic invoices as a result of public procurement (Law 2018:1277) entered into force on 1 April 2019 … regardless of contract value." | EC SE | O |

Not re-checked here (already class B): the 21 B2B tiles cleared in GV3. CY keeps its E label, but rows 8 and 9 now give an official basis for it.

Out-of-date or self-contradictory Commission summary tables. Do not copy these into the app:
- HR B2B "NO" (its text says the mandate started 1 Jan 2026).
- PL B2B "NO" (KSeF is mandatory).
- ES B2B "NO" (RD 238/2026 is enacted).
- GR second phase "1 October 2026" (moved to 2 Nov 2026).
- PT QES "from 2026".
- IT B2C "YES" is consistent with it.js; no issue.

Side finding: RD-ley 43/2026, opened on BOE, does not print "6 October 2028". It moves the VERI*FACTU adaptation date to the end of the period in DF 4(1)(b) of RD 238/2026. Quote: "deberán tener adaptados los sistemas informáticos … cuando se produzca el transcurso del plazo previsto en la letra b) del apartado 1 de la disposición final cuarta del Real Decreto 238/2026". "Fecha de entrada en vigor: 26/11/2026". So "6 October 2028" is a derived date and should be worded as such. The same text also mentions that the Cortes were dissolved by Real Decreto 806/2026 of 5 October, with elections called, so Spain's ViDA transposition bill has lapsed with the dissolution (to confirm; the "dissolution" quote was seen in the RDL preamble). URL https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24701, O.

## B. Standard VAT rates (27 rows, all class D)

Source: TEDB VAT Search, all member states, "To" 2026/11/29, type "STANDARD". Each rate carries a "situationOn" date, which is the date of TEDB's latest situation for that rate.
- Page: https://ec.europa.eu/taxation_customs/tedb/#/vat-search
- Data endpoint used by the page: https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch
- Type O (opened in a browser). The Commission notes that TEDB data "is provided by EU Member States themselves".

| CC | App (countries.js) | TEDB standard rate (situation on) | Verdict |
|---|---|---|---|
| AT | 20 | 20.0 (2026/07/01) | CONFIRMED |
| BE | 21 | 21.0 (2026/07/01) | CONFIRMED |
| BG | 20 | 20.0 (2026/07/01) | CONFIRMED |
| HR | 25 | 25.0 (2026/07/01) | CONFIRMED |
| CY | 19 | 19.0 (2026/01/01) | CONFIRMED |
| CZ | 21 | 21.0 (2026/07/01) | CONFIRMED |
| DK | 25 | 25.0 (2026/07/01) | CONFIRMED (the OSS view's "not source-checked" label for DK can go) |
| EE | 24 | 24.0 (2026/07/01) | CONFIRMED |
| FI | 25.5 | 25.5 (2026/07/01) | CONFIRMED |
| FR | 20 | 20.0 (2026/07/01) | CONFIRMED |
| DE | 19 | 19.0 (2026/07/01); a second row "VAT - Import -" also 19.0 | CONFIRMED |
| GR (TEDB "EL") | 24 | 24.0 (2026/01/01) | CONFIRMED |
| HU | 27 | 27.0 (2026/07/01) | CONFIRMED |
| IE | 23 | 23.0 (2026/07/01) | CONFIRMED |
| IT | 22 | 22.0 (2026/07/01) | CONFIRMED |
| LV | 21 | 21.0 (2026/07/01) | CONFIRMED |
| LT | 21 | 21.0 (2026/07/01) | CONFIRMED |
| LU | 17 | 17.0 (2026/07/01) | CONFIRMED |
| MT | 18 | 18.0 (2026/07/01) | CONFIRMED |
| NL | 21 | 21.0 (2026/07/01) | CONFIRMED |
| PL | 23 | 23.0 (2026/07/01) | CONFIRMED |
| PT | 23 | 23.0 (2026/01/01) | CONFIRMED (mainland; no regional rows came back under STANDARD) |
| RO | 21 | 21.0 (2026/07/01) | CONFIRMED (the OSS view's "not source-checked" label for RO can go) |
| SK | 23 | 23.0 (2026/07/01) | CONFIRMED (the OSS view's "not source-checked" label for SK can go) |
| SI | 22 | 22.0 (2026/07/01) | CONFIRMED |
| ES | 21 | 21.0 (2026/07/01); a second row 7.0 with comment "VAT - Canary Islands -" | CONFIRMED. The 7.0 row is the Canary Islands tax row; the Canary Islands are outside the VAT territory, as es.js already says. |
| SE | 25 | 25.0 (2026/07/01) | CONFIRMED |

## Counts
- Statuses: 44 rows.
  - CONFIRMED: 44. Five of these keep part of their wording NOT FOUND: row 2 BE "March 2024", row 33 NL "1 January 2017", row 34 PL "KSeF optional for B2C", row 36 PT ATCUD/QR, and row 40 ES where the dates are derived from the order.
  - Wording corrections suggested: 3 (rows 2, 20, 33).
  - Type: 39 rows rest on an opened page (type O); 5 have an S part (rows 5, 10, 14, 18 and 40, whose order date is from round 5).
- Standard rates: 27 of 27 CONFIRMED, type O.
