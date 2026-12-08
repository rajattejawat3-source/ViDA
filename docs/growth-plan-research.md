# Growth plan research: demand, competitors, feasibility

Research Leader, 8 December 2026. This file holds facts only. Growth verifies and ranks them. No code was edited and nothing was committed.

**Marks.** O = official page opened in this session or by an earlier verifier. S = search extract only, or a page that a verifier could not open. "Reused" = record taken from `docs/verification-ledger.md` / `src/` (the ledger date is given) and not re-researched. "New" = opened or searched on 8 Dec 2026.

**Network limits (8 Dec 2026).** From this session these hosts were reachable: boe.es, impots.gouv.fr, agenziaentrate.gov.it, ksef.podatki.gov.pl, gov.pl, porezna-uprava.gov.hr, likumi.lv, ec.europa.eu (digital-building-blocks, Eurostat API) and raw.githubusercontent.com. These were refused or timed out, so they were not opened (no workaround was tried): bundesfinanzministerium.de (503), economie.gouv.fr (403), entreprendre.service-public.gouv.fr (403), aade.gr (403), static.slov-lex.sk (403), github.com (403; raw files were readable), revenue.ie, financnasprava.sk, rijksoverheid.nl, internetconsultatie.nl, chd.lu, efacturation.public.lu, vid.gov.lv, e-tar.lt, nap.bg, portaldasfinancas.gov.pt, fatturapa.gov.it, xeinkauf.de, fnfe-mpe.org, docs.peppol.eu, itb.ec.europa.eu, peppol.helger.com and every vendor or news site in section B. As a result, most of section B is type S. That falls short of the "type O only" brief, and each row is flagged.

**About the EC country factsheets.** The pages at `https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/<id>/eInvoicing+in+<Country>` are official European Commission pages. They are not national tax administration or official-journal pages. All 27 were opened today (O, EC). Below they are corroboration only. A row counts as officially sourced only when a national source is O.

---

## A. Demand: B2B e-invoicing mandate dates, 8 Dec 2026 to 2030

### A1. Per member state

"Issue" and "receive" are the B2B obligations for domestic supplies. For every member state, the EU rules for intra-EU B2B (e-invoicing plus digital reporting) start on **1 July 2030** (Directive (EU) 2025/516; app timeline node `dr-start`, reused S, 18 Nov 2026). That date is not repeated per row.

| State | Status today | Dates in the window (issue / receive) | Best official source | O/S | Checked | Basis | Notes, conflicts |
|---|---|---|---|---|---|---|---|
| AT | No B2B mandate | None announced | EC factsheet AT (467108876), updated 16 Oct 2026: "Currently, no next step has been shared." | O (EC) | 2026-12-08 | New | National: app AT-2 is S. No national page opened. |
| BE | Mandatory since 1 Jan 2026 | 1 Jan 2028: e-reporting **bill** DOC 56 1846/001 (filed 27 Oct 2026), not law | https://einvoice.belgium.be/en/FAQ/general-questions-b2b (and the Chamber PDF) | O (FAQ); the bill date is S | 2026-11-30 | Reused (CV-BE rows 1, 6; BE-893) | Issue and receive already apply. |
| BG | No B2B mandate; bill | Bill would apply from **1 Jul 2028** (revised from 1 Jan 2028). It passed first reading on 12 Nov 2026 per the extracts. | None reached (nap.bg and parliament blocked). Secondary sources: fiscal-requirements.com/news/6253, rtcsuite.com, lookuptax.com | S | 2026-12-08 | New | **Conflict.** The EC factsheet (O, 20 Oct 2026) says legislation by end of 2026, system operational by end of 2029, ViDA compliance by 1 Jul 2030. The app says "from 2028 (exact date not yet checked)". The 1 Jul 2028 date is not confirmed officially. |
| HR | Mandatory since 1 Jan 2026 (VAT-registered) | **1 Jan 2027**: businesses outside the VAT system must also issue (they have received since 2026) | https://porezna-uprava.gov.hr/hr/vodic-kroz-fiskalizaciju-2-0-8151/8151 | O | 2026-11-30 | Reused (CV-HR rows 16, 23) | EC factsheet agrees (O, 16 Oct 2026). |
| CY | No B2B mandate | None | EC factsheet CY (467108880), 19 Oct 2026 | O (EC) | 2026-12-08 | New; app CY-88 is O (GV4-1) | – |
| CZ | No B2B mandate | None | EC factsheet CZ (467108881), 19 Oct 2026: "no next step has been shared" | O (EC) | 2026-12-08 | New | Marosa (vendor, S) claims "planned by 2027". Not official; not adopted. |
| DK | No B2B mandate (digital bookkeeping duty) | 1 Mar 2027: bookkeeping-system providers register customers on NemHandel unless they opt out (Order 811/2026). OIOUBL replaced by NemHandel BIS 4 by 2029. Neither is an issuing mandate. | EC factsheet DK (467108882), 19 Oct 2026. The app has no source for Order 811/2026 (type P). | O (EC); Order S | 2026-12-08 | New + reused | retsinformation.dk is reachable; the order was not opened (no URL in the app). |
| EE | No mandate; the buyer can require an e-invoice (since 1 Jul 2025) | 2027: real-time VAT reporting system planned (not an e-invoicing mandate). ViDA amendments expected by 2030. | EC factsheet EE (467108883), 14 Oct 2026 | O (EC) | 2026-12-08 | New; app EE-151 is S | – |
| FI | No mandate; the buyer has a right to demand an e-invoice | ViDA decisions "likely ... after April 2027" | EC factsheet FI (467108884), 19 Oct 2026 | O (EC) | 2026-12-08 | New; app FI-157 is O | – |
| FR | Phased; started 1 Sep 2026 | **1 Sep 2027**: SMEs and micro-enterprises issue and e-report. Receiving applies to all since 1 Sep 2026; large companies and ETIs have issued since 1 Sep 2026. | https://www.impots.gouv.fr/professionnel/questions/partir-de-quand-suis-je-concerne-par-la-reforme-de-la-facturation (modified 16 Jan 2026) | **O** | 2026-12-08 | New. Upgrades FR-175/176/177/192, FR-204 and `fr-2026` (now S) | Quote: "À compter du 1er septembre 2027, l'obligation d'émission ... sera obligatoire pour les petites et moyennes entreprises ainsi que pour les micro-entreprises." |
| DE | Phased; receiving since 1 Jan 2025 | **1 Jan 2027**: issuing for suppliers whose prior-year turnover exceeded €800,000. **1 Jan 2028**: issuing for all. | BMF FAQ https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html (503 today) | S | 2026-12-08 | Reused S (GV1-3); EC DE (467108886, 21 Oct 2026) agrees, O (EC) | A Bundestag lobby-register entry (S) asks to move 2027 to 2028. Advisers (Ebner Stolz, 4 Dec 2026, S) still give 2027. No official change found. The EC factsheet also says SME-scheme businesses are excepted. |
| GR | Mandatory (large since 2 Mar 2026; others since 2 Nov 2026) | Transition to **31 Jan 2027**. From **1 Feb 2027** only a certified provider or the AADE apps may be used. | AADE press release https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf (403 today) | S | 2026-12-08 | Reused S (GR-269, GR-284, gr-3) + EY extract | **Conflict.** The EC factsheet GR (O, 20 Oct 2026) still says 1 Oct 2026 and transition ends 31 Dec 2026. It looks stale against the 30 Sep 2026 release, but the release itself was not opened. |
| HU | No general mandate (real-time invoice reporting since 2018) | ViDA concept: mandatory domestic B2B in UBL. "The detailed timetable ... remain[s] subject to final legislation." | EC factsheet HU (467108888), 20 Oct 2026 | O (EC) | 2026-12-08 | New | No date. |
| IE | No mandate yet | **1 Nov 2028** Phase 1: about 2,400 large corporates issue and report, and all businesses must receive. **1 Nov 2029** Phase 2: extended to VAT-registered businesses in intra-EU trade. **1 Jul 2030** Phase 3. | https://www.revenue.ie/en/vat/vida-vat-modernisation/vat-modernisation-timeline.aspx (blocked) | S | 2026-12-08 | Reused S (IE-319, IE-329/330, ie-2028) + new search extract | The EC factsheet IE (O, 20 Oct 2026) gives Nov 2028 and Nov 2029 with the same scope. Legal basis: Finance Bill (No. 2) 2026 (S). |
| IT | Mandatory since 2019 (SdI) | No new mandate step. FatturaPA spec 1.10 published 20 Nov 2026 (new XSDs; D.Lgs 10/2026 from 1 Jan 2027). Usable from 11 Jan 2027 (S). | https://www.agenziaentrate.gov.it/portale/documents/d/guest/motivi_dell_aggiornamento_20novembre2026 | O (publication); S (11 Jan 2027) | 2026-12-08 | New | Relevant to candidate 1 (format change). |
| LV | Planned | **1 Jan 2028**: structured e-invoices for documents issued to other Latvian companies (non-budget), with data sent to VID. Receiving is implied (structured invoice to the buyer); the law states the issuer's duty. | Accounting Law, transitional provisions 8 and 10 (as amended 5 Jun 2025): https://likumi.lv/ta/id/324249 ; amendment https://likumi.lv/ta/id/361104 | **O** | 2026-12-08 | New. Upgrades LV-408/419, `lv-2028` (S, Saeima news) | Quote: "... noformēt kā strukturētu elektronisko rēķinu piemērojams, sākot no 2028. gada 1. janvāra." |
| LT | No mandate | EC says mandatory e-invoicing is **targeted for 1 Jan 2028** | EC factsheet LT (467108892), 20 Oct 2026 | O (EC) | 2026-12-08 | New | **Conflict with the app** (LT-427 O: "no confirmed date"). No national law found (S searches; e-tar.lt blocked). A target, not law. |
| LU | Bill 8815 (filed 30 Jul 2026), not law | As drafted: receive **1 Jan 2028**; large and medium issue **1 Jul 2028**; others **1 Jan 2029** | https://www.chd.lu/fr/dossier/8815 (blocked today) | O (reused) | 2026-11-18 | Reused (`lu-2028`, CHECKED); EC LU (O, 16 Oct 2026) states the same dates | Conseil d'État criticism reported (S). Dates may change. |
| MT | No B2B mandate | None (Malta is "studying" e-invoicing and reporting) | EC factsheet MT (467108894), 16 Oct 2026 | O (EC) | 2026-12-08 | New | App MT-470 (O): ViDA measures enacted, commencing 1 Jan 2027. That is not a B2B mandate. |
| NL | Cabinet plan, not law | **1 Jul 2030**: domestic and cross-border B2B e-invoicing. **1 Jul 2031**: domestic reporting. Consultation 18 Nov to 16 Dec 2026; bill to the House before summer 2027. KOR (≤ €20,000) exempt. | https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven (blocked today) | S (O reused for the source link, GV3) | 2026-12-08 | Reused (NL-475, NL-497/498, `nl-2030`) + search extract | EC NL (O, 20 Oct 2026) agrees on 1 Jul 2030. |
| PL | Mandatory (Feb and Apr 2026) | **1 Jan 2027**: the remaining relief ends (≤ PLN 10,000 per month and cash-register invoices allowed only "do końca 2026 r."). KSeF penalties from 1 Jan 2027, but the deferral to 31 Dec 2027 passed the Sejm (Senate pending). | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/ (re-opened today; modified 29 May 2026) | O | 2026-12-08 | Reused (CV-PL rows 1, 5, 8, 19) + re-opened | The penalty-deferral vote is still S (PL-568). |
| PT | No B2B mandate | 1 Jan 2027: B2G issuing extends to micro, small and medium suppliers (EC). PDF invoices need a QES from 1 Jan 2027, **unless** the 2027 budget (approved 24 Nov 2026, not yet published) keeps PDFs to 31 Dec 2027. | EC factsheet PT (467108897), 16 Oct 2026; parliament page reused (PT changes, O) | O (EC); budget text S | 2026-12-08 | New + reused | Unresolved until publication in the Diário da República (the site is reachable; the law is not yet published per search). |
| RO | Mandatory since 2024 (B2C since 2025) | None new | EC factsheet RO (467108898), 20 Oct 2026 | O (EC) | 2026-12-08 | New | – |
| SK | Enacted (Act 385/2025) | **1 Jan 2027**: domestic B2B issue and receive, plus e-reporting for VAT payers (transitional § 85o, 1 Jan 2027 to 30 Jun 2030). **1 Jul 2030**: extended to non-VAT payers and intra-EU. | Act 385/2025 consolidated: https://static.slov-lex.sk/static/SK/ZZ/2025/385/20270101.html (403 today) | S | 2026-12-08 | Reused S (SK-623, SK-635/636) + search extract | The EC factsheet SK (O, 14 Oct 2026) says Slovakia "intends to introduce ... from January 2027" and gives 1 Jan 2030 for one reporting step. Check that wording. A penalty-waiver bill (to 30 Jun 2027) was still in parliament on 20 Nov 2026 (S). |
| SI | Enacted (ZIERDED) | **1 Jan 2028**: mandatory B2B e-invoicing (all entities in the business register) | https://pisrs.si/pregledPredpisa?id=ZAKO9033 | O | 2026-11-18 | Reused (`si-2028`; GV4 batch 2) | EC SI (O, 20 Oct 2026) agrees. pisrs.si returned 407 today. |
| ES | Enacted (RD 238/2026) | **6 Oct 2027**: businesses with volume of operations > €8 million. **6 Oct 2028**: all others. Dates are derived: 12 and 24 months after Orden HAC/1028/2026 entered into force the day after publication (BOE 5 Oct 2026). | RD 238/2026, disposición final cuarta: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295 ; Orden HAC/1028/2026: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20587 | **O** | 2026-12-08 | New. Upgrades ES-680, ES-681 and `es-2027` (S) | VERI*FACTU: the app says 6 Oct 2028 (ES-682 S, from Fieldfisher). The EC factsheet ES (dated 24 Sep 2026, before RDL 43/2026) says 1 Jan and 1 Jul 2027. RDL 43/2026 is S; its BOE text was not found. |
| SE | No B2B mandate | Inquiry (Dir. 2026:9) reports by **30 Nov 2027** | EC factsheet SE (467108902), 14 Oct 2026 | O (EC) | 2026-12-08 | New | – |

**Window summary (dated steps that are law or administrative fact; bills and plans marked).**
- 2027: HR 1 Jan; PL 1 Jan; SK 1 Jan; DE 1 Jan (above €800k); GR 1 Feb (end of transition); FR 1 Sep (SMEs and micro); ES 6 Oct (above €8m).
- 2028: DE 1 Jan (all); LV 1 Jan; SI 1 Jan; LU 1 Jan / 1 Jul (bill); BE 1 Jan e-reporting (bill); BG 1 Jul (bill, S); ES 6 Oct (all); IE 1 Nov (Phase 1).
- 2029: LU 1 Jan (bill); IE 1 Nov (Phase 2).
- 2030: EU 1 Jul (all states, intra-EU); NL 1 Jul (plan); SK 1 Jul (extension); IE 1 Jul (Phase 3).
- No domestic B2B date: AT, CY, CZ, DK, EE, FI, HU, MT, PT, RO, SE (IT and RO already live). LT has an EC "target" only.

**Upgrade candidates for the ledger (for Growth/COO to verify):** FR-175/176/177/192/204 and `fr-2026` (impots.gouv.fr, O); ES-680/681 and `es-2027` (BOE, O); LV-408/419 and `lv-2028` (likumi.lv, O). **Conflicts to resolve:** GR (EC factsheet against the AADE release), LT (EC target against the app), BG (bill date), ES VERI*FACTU date, PT PDF/QES date, SK EC wording.

### A2. Number of businesses (official figures)

Eurostat dataset **sbs_ovw_act**, indicator ENT_NR (Enterprises, number), NACE aggregate B-S_X_O_S94 ("Industry, construction and market services, except public administration and defence; compulsory social security; activities of membership organisations"), reference year **2024**, data updated 30 Sep 2026. API: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_ovw_act?format=JSON&lang=en&indic_sbs=ENT_NR&nace_r2=B-S_X_O_S94 . O, 8 Dec 2026.

**Caveat:** this counts **enterprises**, not VAT-registered businesses. It excludes farming (NACE A) and most public bodies, and it includes some VAT-exempt small businesses. Eurostat does not publish VAT-registration counts. National tax-authority counts could not be reached from this session.

| EU27 | BE | BG | CZ | DK | DE | EE | IE | EL | ES |
|---|---|---|---|---|---|---|---|---|---|
| 33,978,235 | 931,405 | 415,087 | 1,366,927 | 379,306 | 3,236,281 | 157,547 | 410,205 | 964,851 | 3,516,793 |

| FR | HR | IT | CY | LV | LT | LU | HU | MT | NL |
|---|---|---|---|---|---|---|---|---|---|
| 5,445,577 | 252,125 | 4,652,416 | 94,379 | 152,706 | 371,281 | 48,771 | 905,324 | 59,496 | 2,424,297 |

| AT | PL | PT | RO | SI | SK | FI | SE |
|---|---|---|---|---|---|---|---|
| 628,058 | 2,821,170 | 1,470,937 | 1,030,603 | 208,078 | 682,029 | 478,708 | 873,878 |

Non-EU (same dataset, 2024): CH 180,846 (estimate, flag "e"); NO 476,054. The UK is not in the dataset.

Arithmetic from the table (not an official figure): states with a domestic B2B step dated in 2027 (HR, PL, SK, DE, GR, FR, ES) hold 16,918,826 enterprises (about 16.9 million). Of the states with a step in 2028 that is law or administrative fact (DE, LV, SI, ES, IE), DE and ES also have a 2027 step.

Scope figures from official sources:
- IE Phase 1: "about 2,400" large corporates (Revenue, S; app IE-320 S).
- DE: the threshold is prior-year total turnover above €800,000. No official count of affected businesses was found.
- ES: the threshold is volume of operations above €8 million (BOE, O). No official count found.
- PL: phase 1 threshold is 2024 sales above PLN 200 million (KSeF page, O). No count on the page.

---

## B. Competitors (public tools and sites)

**Method limit:** none of the vendor or news hosts could be opened from this session (all timed out). Only rows 1 to 4 rest on pages opened today. Rows 5 to 12 are search extracts (S) plus the earlier benchmark in `docs/growth-review-2.md` (also S). Pricing is given only where the extract states it. Otherwise it says "not shown". Mapping: 1 = invoice checker; 2 = readiness score; 3 = change alerts; 4 = verified data; 5 = coverage gaps (non-EU, domestic reverse charge, credit notes); 6 = audience pages.

| # | Resource | URL | Offers (maps to) | Free or paid | Shows sources or verification | Type |
|---|---|---|---|---|---|---|
| 1 | European Commission, eInvoicing Country Factsheets | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108886/eInvoicing+in+Germany (one page per state) | Per-country B2G/B2B/B2C status, operating model, CIUS, "Next steps" dates (5, partly 4); "Subscribe to our Newsflash" (3, generic, not per country) | No price or login on the pages opened | Each page carries a "VERIFIED" label and a "Last updated" date (e.g. 21 Oct 2026). Footnotes, but no per-fact source links. Some content lags national releases (GR, ES above). | O |
| 2 | EC eInvoicing Conformance Testing / ITB validator | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108669/eInvoicing+Conformance+Testing ; validator https://www.itb.ec.europa.eu/invoice/upload | Web-form upload, web service and GITB platform tests of UBL 2.1 / CII against EN 16931 (1) | No price on the page opened. The validator page was blocked; extracts call it free with anonymous upload. | Says it is "based on the publicly available schematron validation artefacts" and advises using the latest version | O (EC page); S (validator) |
| 3 | KoSIT Validator + XRechnung configuration | https://github.com/itplr-kosit/validator ; https://github.com/itplr-kosit/validator-configuration-xrechnung | Engine plus scenarios for UBL/CII against EN 16931 and XRechnung; XML report and acceptance status (1). Also a Peppol BIS configuration. | Open source, Apache 2.0 (LICENSE read) | Lists the exact third-party artefacts bundled (CEN Schematron, XRechnung Schematron, UBL 2.1 and CII 16B XSD) | O (raw README/LICENSE) |
| 4 | phive / phive-rules (Peppol Practical) | https://github.com/phax/phive ; https://github.com/phax/phive-rules ; live: http://peppol.helger.com/public/menuitem-validation-upload | Validation engine with rule sets for EN 16931, Peppol BIS, XRechnung, ZUGFeRD/Factur-X (XML), CIUS-PT, CIUS-RO, and XSD-only FatturaPA, KSeF, Facturae, ebInterface, OSA (HU) (1, 5) | Open source, Apache 2 (README). The live site was blocked; price not checked. | Rule sets are versioned by release date (e.g. "release May 2023" → 2023.5) | O (README); S (site) |
| 5 | ecosio free validator | https://ecosio.com/en/peppol-e-invoice-xml-document-validator/ ; https://ecosio.com/validate/germany-cii-latest | Upload checks for Peppol, XRechnung, UBL, CII, ZUGFeRD (1) | Extract says "free" | Not shown in the extract | S |
| 6 | B2Brouter validator and country guides | https://www.b2brouter.net/global/e-invoice-validatior/ ; https://www.b2brouter.net/global/international/lithuania | Validator for UBL, XRechnung, Peppol BIS 3, PINT, Svefaktura (1); country guides (5) | Extract says "free online tool" | Not shown | S |
| 7 | Mediaatelier and easybill validators | https://www.mediaatelier.com/en-BE/Tools/EInvoiceValidator/ ; https://www.easybill.de/en/e-invoice-validator/ | In-browser check, no upload (Mediaatelier); XML/PDF visualise and validate (easybill) (1, including the PDF view) | Extract says "free test" (easybill). Mediaatelier: not shown | Not shown | S |
| 8 | VATCalc global tracker | https://www.vatcalc.com/global/live-vat-gst-transaction-e-invoicing-global-tracker/ | Country/date/comment table, over 30 countries; ViDA timetable; newsletter (3, 5) | Not shown | Not shown; earlier review saw dates differ between its own pages | S |
| 9 | VATupdate | https://www.vatupdate.com/2026/10/04/european-digital-vat-landscape-overview/ | ViDA transposition trackers per state, weekly e-invoicing newsletter, glossary (3, 4) | Not shown | Earlier review: its trackers corrected dates between editions | S |
| 10 | EY Global E-invoicing Developments Tracker | https://www.ey.com/en_gl/technical/tax-guides/e-invoicing-developments-tracker | Status per jurisdiction (B2G/B2B/B2C), "horizon scanning", weekly editions and PDF, monthly newsletter (3, 4) | Not shown | Not shown | S |
| 11 | Thomson Reuters Pagero Compliance Monitor | https://europe.thomsonreuters.com/pagero-compliance-monitor/ | Bi-weekly email of curated e-invoicing and tax updates; one country compliance report per company (3) | Extract calls it a "subscription service"; price not shown | Not shown | S |
| 12 | EDICOM country guides and compliance calendar | https://edicomgroup.com/einvoicing-europe ; https://edicomgroup.com/global-compliance | Status map by country, calendar of key dates with personalised alerts, country pages (3, 5) | Not shown | Not shown | S |

Also seen, not assessed: Taxually tracker (https://www.taxually.com/blog/e-invoicing-mandates-by-country-2026; the extract says "each date links back to its source", which is relevant to candidate 4); Sovos regulatory updates; Marosa e-invoicing in Europe; KPMG e-invoicing timeline (PDF); Forvis Mazars ViDA hub; Fonoa; lookuptax.com (tagged "Proposed / Watch / Plan ahead" country changes); fiscal-requirements.com news; Descartes Europe guide.

Observations from the rows (facts, not ranking):
- Candidate 1: at least six free or open-source checkers exist (rows 2 to 7). None of the extracts or READMEs describes plain-language explanations tied to the legal requirement. All report rule IDs and messages.
- Candidate 3: alerts exist as generic newsletters (rows 8 to 11) and as "personalised alerts" (row 12, S). No per-country RSS feed was found in the extracts.
- Candidate 4: only the EC factsheets show a verification label, and it is per page, not per fact. Taxually claims per-date links (S).
- Candidates 2 and 6: no readiness questionnaire or audience landing page turned up in these searches. That reflects only what the searches returned; it is not evidence that none exists.

---

## C. Feasibility facts for candidate 1 (invoice checker)

### C1. EN 16931 validation artefacts (CEN/TC 434)

| Fact | Value | Source | O/S |
|---|---|---|---|
| Publisher | "Official Schematron eInvoicing-EN16931 artefacts for CEN/TC 434". DIGITAL (EC), at CEN/TC 434's request, maintains and publishes them. | README https://raw.githubusercontent.com/ConnectingEurope/eInvoicing-EN16931/master/README.md ; EC registry https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/Registry+of+supporting+artefacts+to+implement+EN16931 | O |
| Where | GitHub releases https://github.com/ConnectingEurope/eInvoicing-EN16931/releases (folders `ubl`, `cii`, `edifact`) | README | O |
| Latest | UBL and CII **v1.3.17, 9 Oct 2026** (EC registry: published 12/10/26, applies 15/11/26). EDIFACT v1.0.0 (2018), development paused. | README; EC registry | O |
| Cadence | Two releases a year (spring and autumn), applying 15 May and 15 Nov | EC registry dates | O |
| Licence | **EUPL v1.2.** The README says it is a derivative of v1.2.3, which was Apache 2.0. | LICENSE.txt and README | O |
| Content | Schematron plus generated XSLT for UBL 2.1 and CII D16B. UBL 2.1 and CII XSDs come from OASIS and UNECE (links in the README). No CIUS rules. | README | O |
| Code lists | EAS v17.0 (published 12 Oct 2026, applies 15 Nov 2026) and VATEX, maintained by DIGITAL, in Excel and genericode | EC registry | O |
| The standard itself | EN 16931 is obtained via CEN; the EC links a guide "including derivative use". Price not checked. | EC registry | O |
| EC hosted validator | The Conformance Testing service is "based on the publicly available schematron validation artefacts" | EC page 467108669 | O |

Engineering notes (from the opened pages, for Growth to weigh):
- The artefacts are XSLT 2.0 / Schematron. The KoSIT validator (Java, Apache 2.0) and phive (Java, Apache 2) run them. The app is Node/Express (`package.json`).
- `src/engine.js` already has `toUbl()` for the sample invoice, so UBL export exists in part. engine.js line 274 says structured-only fields apply only to e-invoices.
- EUPL 1.2 is a copyleft licence. Whether running it server-side, or bundling the XSLT, triggers obligations is a legal question and has not been assessed here.

### C2. National formats: official schemas and validators

| Format | Owner | Official schema / rules | Official validator | Licence | Sources (O/S) |
|---|---|---|---|---|---|
| **FatturaPA (IT)** | Agenzia delle Entrate (SdI) | XSD published: Schema VFPR12 v1.2.3 (ordinary), VFSM10 v1.0.2 (simplified), MessaggiFatturaTypes v1.0, with spec v1.9. Spec **v1.10** with new XSDs published 20 Nov 2026 (VFPR12 1.2.4 and VFSM10 1.0.3 per extract, S). | SdI performs the checks (error codes in Allegato A). A "controlla fattura" page on sdi.fatturapa.gov.it is S (unverified, blocked). | Not stated on the pages opened | https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.9 (O); update note .../motivi_dell_aggiornamento_20novembre2026 (O) |
| **KSeF FA(3) (PL)** | Ministry of Finance | FA(3) logical structure published 25 Jun 2025 in the Central Repository of Electronic Document Templates (ePUAP); replaced FA(2) on 1 Feb 2026. Production version at https://crd.gov.pl/wzor/2025/06/25/13775/ (S, not opened). Brochure, documentation and sample files on the page. | KSeF itself validates on submission (not opened). No stand-alone official validator found. | Not stated | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/struktura-logiczna-fa-3/ (O, modified 16 Nov 2026) |
| **XRechnung (DE)** | KoSIT (Koordinierungsstelle für IT-Standards), German Peppol Authority (EC DE factsheet) | XRechnung Schematron (CIUS and Extension) https://github.com/itplr-kosit/xrechnung-schematron (releases on projekte.kosit.org) | **KoSIT Validator** + validator-configuration-xrechnung (bundles the CEN Schematron, the XRechnung Schematron and the UBL/CII XSDs) | Apache 2.0 (Schematron and validator LICENSE files read) | raw READMEs and LICENSEs (O); xeinkauf.de blocked |
| **Factur-X / ZUGFeRD (FR/DE)** | FNFE-MPE (FR) and FeRD (DE): industry forums, not tax authorities | France: AFNOR XP Z12-012 (formats and profiles), XP Z12-013 (API) and XP Z12-014 (use cases), named by DGFiP and sold through the AFNOR shop (price not checked). FNFE publishes validation artefacts (Schematron/XSLT) for XP Z12-012 at https://github.com/fnfempe/France_RFE (v1.4.0.x, Factur-X 1.09.2). DGFiP publishes external specifications **v3.2 (30 Apr 2026)** with XSD, annexes and examples (zip). | No government validator found. Open source: Mustang (validator, Apache 2.0), akretion factur-x (BSD; checks XSD and the "official schematrons"). | FNFE France_RFE: Apache 2.0 (LICENSE read) | https://www.impots.gouv.fr/specifications-externes-b2b (O, modified 4 Dec 2026); France_RFE README/LICENSE (O); Mustang README (O); fnfe-mpe.org and ferd-net.de blocked |
| Peppol BIS Billing 3.0 (cross-border, BE etc.) | OpenPeppol | Repository https://github.com/OpenPEPPOL/peppol-bis-invoice-3 ("resources making up Peppol BIS Billing 3.0") | KoSIT configuration for BIS; phive rules | Licence not found (no LICENSE file at the paths tried) | README.adoc (O); docs.peppol.eu blocked |

---

## Summary

- **Demand (A).** Seven member states have a domestic B2B step in 2027 that is law or administrative fact: HR, PL, SK and DE on 1 Jan, GR's transition ending 1 Feb, FR on 1 Sep and ES on 6 Oct. Five have steps in 2028: DE, LV, SI, ES and IE. LU, BE and BG have bills for 2028 or 2029, NL has a plan for 2030, and all 27 states start intra-EU e-invoicing on 1 Jul 2030. Three S records can now be upgraded to O: FR (impots.gouv.fr), ES (both BOE texts, dates derived) and LV (likumi.lv). Conflicts to resolve: GR (the EC factsheet looks stale against the AADE release), LT (the EC gives a 1 Jan 2028 target, the app says no date), BG (bill date 1 Jul 2028, S only), ES VERI*FACTU, PT PDF/QES. Eurostat counts about 34.0 million enterprises in the EU27 (2024). These are enterprises, not VAT-registered businesses; VAT-registration counts were not reachable.
- **Competitors (B).** 12 resources listed. At least six free or open-source invoice validators exist. Alerts exist mostly as generic newsletters. Only the EC shows a verification label, and it is per page. Rows 5 to 12 are type S because every vendor and news host was blocked from this session.
- **Feasibility (C).** The CEN/TC 434 artefacts are on GitHub (v1.3.17, 9 Oct 2026, two releases a year) under **EUPL 1.2**. Their licence needs a legal look before bundling. XRechnung (KoSIT, Apache 2.0), FNFE Factur-X/CTC-FR (Apache 2.0), FatturaPA XSDs (Agenzia delle Entrate) and KSeF FA(3) (Ministry of Finance, via the CRWDE repository) all publish official schemas or rules. Only KoSIT publishes an official stand-alone validator. The app already generates UBL (`toUbl` in `src/engine.js`).
- **Network.** For more O records, a session with access to bundesfinanzministerium.de, aade.gr, revenue.ie, static.slov-lex.sk, chd.lu, rijksoverheid.nl, nap.bg, e-tar.lt and the vendor sites would be needed.
