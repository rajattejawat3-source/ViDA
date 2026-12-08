# Growth plan: ranked candidates and Pro features (8 December 2026)

Growth Leader. This plan checks `docs/growth-plan-research.md` independently and ranks the candidates against the owner's binding decisions:
- a free **Manual** and a paid **Pro**;
- Pro runs on the owner's server first;
- Pro starts in Malta, then the Netherlands;
- the Manual is finished first, then a Pro prototype is built.

No code was edited and nothing was committed. No pricing is stated anywhere: none could be sourced.

**Marks.** O means a page I opened myself in this session, on 8 Dec 2026. S means a search extract only, or a page I could not open. Blocked hosts were not worked around.

---

## 1. Summary (one screen)

**What changes the plan**
1. **No tax portal takes invoice XML in Malta or the Netherlands (CORRECTED, O).**
   - The EC Malta factsheet says: B2G "NO", B2B "NO", "no eInvoicing platform in place", no real-time reporting. Malta uses **Peppol BIS Billing 3.0**.
   - The EC Netherlands factsheet says B2G invoices go through Peppol, Digipoort or a Logius manual-entry portal, in **Peppol BIS 3.0 or SI-UBL 2.0 (NLCIUS)**.
   - So Pro's output should be a **Peppol BIS 3.0 UBL invoice or credit note** (plus NLCIUS for NL), handed to the user's Peppol provider or B2G channel. "Upload to a tax portal" is not available in either country.
2. **Demand in the first Pro countries rests on readiness, not a deadline.**
   - MT has no mandate (O).
   - NL has a 1 Jul 2030 plan, not law (national page blocked; EC page O, but labelled "UNVERIFIED").
   - The EU-wide cross-border step is 1 Jul 2030 (O, DG TAXUD).
   - Eurostat counts 59,496 enterprises in MT and 2,424,297 in NL (O).
   - Build the Pro core country-neutral (EN 16931 / Peppol BIS 3.0), so that later countries with dated mandates are mostly configuration: FR 1 Sep 2027 (O), ES 6 Oct 2027 (O), LV 1 Jan 2028 (O), DE 2027/2028 (EC only).
3. **The invoice checker's gap is narrower than reported (CORRECTED, S).**
   - Extracts claim plain-language rule explanations for at least two free validators.
   - What remains open is linking each finding to the **legal requirement and the country** (Art. 226, national rules). The Manual already does this for the editor (`src/invoice-edit.js`).
4. **The licence risk is real, and Apache 2.0 tools do not remove it (O).**
   - The EN 16931 Schematron is EUPL 1.2. Its definition of "Communication" includes "providing access to its essential functionalities", which can cover an online checker.
   - The Apache 2.0 KoSIT XRechnung configuration *bundles* that EUPL Schematron.
   - Checker v1 should therefore use our own checks and link to the EC validator for formal conformance. Bundle the CEN artefacts only after a legal review.

**Recommended order**

| When | What |
|---|---|
| Weeks 1–4 (finish the Manual) | W1: credit notes in the editor and XML (5a), and fixes to the XML so it can become Peppol BIS 3.0 (new item N1). W2–3: invoice checker v1 (1), in the browser with nothing stored. W3: change feeds per country (3, free Atom feed). W4: readiness questionnaire built on the checked checklist items (2), and an accountant landing page that explains Manual versus Pro (6). |
| Pro prototype: Malta | Core: posted invoices with sequential numbering, status, credit notes, Peppol BIS 3.0 export, and a self-check before posting. The data model allows many companies from day one. Then (d) batch VIES, (e) ViDA 2030 flags, (b) EC Sales List draft, (a) accountant workspace UI. |
| Pro prototype: the Netherlands | NLCIUS / SI-UBL 2.0 output and checks, the NL recapitulative statement draft (format to verify first), and the KOR note. |
| After | (c) OSS draft; the checker with the full EN 16931 Schematron (after legal review, as a Java sidecar); email alerts for Pro; verified-data scoreboard, then an API (4); domestic reverse charge and non-EU parties (5b, 5c); (f) inbox; subscribers' own databases; next Pro countries by mandate date. |

---

## 2. Ranked table

**Scores (1–5, where 5 is best):**
- **D** = demand, weighted ×2
- **G** = competition gap
- **E** = ease, given what is built
- **F** = fit with the Manual/Pro split, weighted ×2
- **R** = low risk (legal, licence, liability)

Maximum 35.

### 2a. Candidates (Manual and shared)

| Rank | Item | D | G | E | F | R | Total | Reasons (evidence) |
|---|---|---|---|---|---|---|---|---|
| 1 | **N1 (new): Peppol BIS 3.0-ready XML** | 4 | 2 | 4 | 5 | 4 | **28** | MT and NL both use Peppol BIS 3.0 (EC, O). `toUbl` (src/engine.js:397) emits plain EN 16931 with no Peppol CustomizationID, ProfileID or EndpointIDs. It also always writes `BuyerReference` `PO-2026-0457`, even when the editor has a reference (engine.js:208 uses the reference only for payRef). This is a prerequisite for Pro. |
| 2 | **5a: Credit notes** | 4 | 3 | 3 | 5 | 3 | **27** | Pro needs them (owner's decision). `toUbl` has only InvoiceTypeCode 380, with no CreditNote document or preceding-invoice reference. The editor (public/editor.js, src/invoice-edit.js) can add a "credit note" mode with the same checks. Risk: the national credit-note rules for MT and NL have not been checked yet. |
| 3 | **1: Invoice checker (plain language)** | 4 | 2 | 3 | 5 | 3 | **26** | Demand: dated steps in 2027 in FR and ES (O), HR and PL (O), and DE, GR and SK (S or EC). Gap: at least 6 free validators exist (S); plain-language claims exist (S, V15). The difference left is legal and country context. Effort: parse UBL/CII in the browser and reuse `checkInvoice` and `vatnum.js` (both work in the browser). This avoids the 10 kB `express.json` limit and storing user files. Pro reuses the same code as the check before posting. Risk: a "passed" result could be misread, so label it "not a conformance validation" and link the EC ITB validator. EUPL applies if the artefacts are bundled (V18). |
| 4 | **6: Audience landing page (accountants)** | 2 | 3 | 5 | 4 | 5 | **25** | Four role pages already exist (public/roles.js: advisers, in-house, software, platforms). One accountant page that maps the Manual to Pro is enough. No evidence of demand beyond fit. |
| 5 | **3: Change alerts per country** | 3 | 2 | 5 | 4 | 4 | **25** | Dense 2027 calendar (V1–V9). Alerts are common: EC Newsflash (O); Thomson Reuters bi-weekly, EDICOM personalised alerts and Banqup per country (all S). Effort is small: `recentChanges` and public/updates.js already hold dated changes per country, so the site build can emit an Atom feed per country. Email needs mail infrastructure, so it is Pro and later. |
| 6 | **2: Readiness questionnaire** | 3 | 3 | 4 | 4 | 4 | **25** | src/checklists.js already holds per-state items with `checked` flags. Ask only checked items and show "not yet checked" for the rest. No competitor found (S searches; absence is not proof). It leads into Pro. |
| 7 | **4: Verified data, scoreboard then API** | 2 | 4 | 3 | 3 | 3 | **20** | Gap: the EC labels are per page, and the NL page is "UNVERIFIED" (V13, O). Taxually claims per-date links (S). No demand evidence for an API, which needs terms and liability work first. The scoreboard is cheap (src/verified.js). Do it after Pro. |
| 8 | **5b/5c: Domestic reverse charge, non-EU parties** | 2 | 3 | 2 | 3 | 2 | **17** | Needs new legal research per country; most of it is not verified. Not needed for the MT and NL core. After Pro. |

### 2b. Pro features (Malta, then the Netherlands)

The core of posting, numbering, status, credit notes and export is binding and comes first. It is not ranked.

| Rank | Feature | D | G | E | F | R | Total | Reasons |
|---|---|---|---|---|---|---|---|---|
| 1 | **(d) Batch VIES checks of the customer list** | 4 | 2 | 5 | 5 | 3 | **28** | The exemption for intra-EU supplies needs the customer's VAT number in another state (app record, src/supply.js). `/api/vies` and the format check already exist (server.js, src/vatnum.js). VIES has concurrency limits ("maximum number of concurrent requests … has been reached", SERVER_BUSY; O, V24), so use a queue. Store the date and result of each check. |
| 2 | **(e) ViDA 2030 readiness flags on posted invoices** | 3 | 4 | 4 | 5 | 3 | **27** | Differentiator: none was found among the competitors. It runs on data already posted. The 2030 rules in the app (10-day issuing and others) rest partly on S records (COO sheet item 13), so show the check date and type on each flag. |
| 3 | **(b) EC Sales List / recapitulative statement draft** | 4 | 3 | 4 | 5 | 2 | **26** | Every intra-EU B2B supplier must file one. Posted K and AE lines already carry the category and the customer VAT number (engine). The MT and NL file formats are **NOT CONFIRMED** (cfr.gov.mt blocked; NL not researched), so offer an on-screen draft and CSV, not a "ready to file" claim. |
| 4 | **(a) Accountant workspace with many client companies** | 4 | 2 | 2 | 5 | 2 | **25** | It fits the Manual's audience. Invite-based accounts and sqlite already exist (src/db.js). Put `company_id` in the core schema now and build the UI after (d), (e) and (b). Risk: other people's client data on the owner's server, which needs a data-protection review before any external pilot. |
| 5 | **(c) OSS return draft** | 2 | 3 | 3 | 3 | 2 | **20** | B2C distance sellers only. src/oss.js and the verified rates help (27 standard rates and 119 product rates). OSS is extended from 1 Jul 2028 (O, DG TAXUD). A wrong rate in a return draft carries high liability. |
| 6 | **(f) Incoming-invoice inbox** | 3 | 1 | 1 | 3 | 2 | **16** | It needs Peppol receiving through an access point, or an email/upload parser. Many providers offer this. Do it last. |

---

## 3. Verification records (8 Dec 2026)

Copies are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/gp/`.

### Mandate dates, 2027–2030

| # | Claim in research | Result | O/S | Source opened, or the reason it was not |
|---|---|---|---|---|
| V1 | FR: SMEs and micro-enterprises issue from 1 Sep 2027 | CONFIRMED | O | impots.gouv.fr question page, "modifié le 16/01/2026": "À compter du 1er septembre 2027 … obligatoire pour les petites et moyennes entreprises ainsi que pour les micro-entreprises" |
| V2 | ES: 6 Oct 2027 (> €8m) and 6 Oct 2028 (all) | CONFIRMED (derived) | O | The RD 238/2026 preamble (BOE 31 Mar 2026) says the obligations apply "transcurridos doce meses" (> €8m) and "a los veinticuatro meses" (others) from the ministerial order's entry into force. Orden HAC/1028/2026 (BOE no. 247, 5 Oct 2026) enters into force "el día siguiente al de su publicación". |
| V3 | LV: 1 Jan 2028 structured e-invoices between companies, with data to VID | CONFIRMED | O | likumi.lv 324249, transitional provisions 8 and 10 |
| V4 | PL: reliefs end 1 Jan 2027 | CONFIRMED | O | ksef.podatki.gov.pl (Zmodyfikowano 29.05.2026): three reliefs "Do końca 2026 r.": ≤ 10,000 zł a month, cash-register invoices, and receipts with NIP ≤ 450 zł. The penalty deferral is **NOT CONFIRMED** (not on this page). |
| V5 | HR: non-VAT businesses issue from 1 Jan 2027 | CONFIRMED | O | porezna-uprava.gov.hr Fiskalizacija 2.0 guide: "od 1. siječnja 2027. obveznici koji tijekom 2026. samo zaprimaju eRačune započinju ih i izdavati" |
| V6 | DE: 1 Jan 2027 (> €800k), 1 Jan 2028 (all) | NOT CONFIRMED (national) | S | BMF returned 503; gesetze-im-internet.de was refused. The EC DE factsheet (O, labelled VERIFIED, updated 21 Oct 2026) states both dates. |
| V7 | GR: transition ends 31 Jan 2027 | NOT CONFIRMED | S | aade.gr returned 403 |
| V8 | SK: 1 Jan 2027 B2B | NOT CONFIRMED | S | slov-lex.sk was refused |
| V9 | IE: 1 Nov 2028 Phase 1 | NOT CONFIRMED | S | revenue.ie was refused |
| V10 | NL: 1 Jul 2030 plan; bill before summer 2027 | NOT CONFIRMED (national) | S | rijksoverheid.nl was refused. The EC NL page (O, updated 20 Oct 2026) states both, but it carries the label **UNVERIFIED**. |
| V11 | MT: no B2B mandate | CONFIRMED, with additions | O | EC MT (VERIFIED, updated 16 Oct 2026): B2G NO, B2B NO, B2C NO; "no eInvoicing platform in place"; no real-time reporting; Peppol BIS Billing 3.0; no national CIUS; "studying" B2B, B2G and B2C |
| V12 | EU: cross-border digital reporting from 1 Jul 2030 | CONFIRMED | O | DG TAXUD ViDA page: 1 Jul 2030 digital reporting; 1 Jul 2028 OSS extension and mandatory reverse charge; 1 Jan 2035 alignment. EUR-Lex returned 202 with an empty body, so it was not read. |
| V13 | "Each EC factsheet carries a VERIFIED label" | **CORRECTED** | O | MT and DE are labelled VERIFIED; **NL is labelled UNVERIFIED** |
| V14 | Eurostat enterprises: EU27 33,978,235, MT 59,496, NL 2,424,297 (2024) | CONFIRMED | O | sbs_ovw_act API, updated 2026-09-30 |
| V25 | Pro target: "XML ready to upload to a tax portal" (owner's wording) | **CORRECTED** | O | EC MT: no platform. EC NL: Peppol, Digipoort, or a Logius manual-entry portal for B2G, in Peppol BIS 3.0 or SI-UBL 2.0 (NLCIUS). The target is a Peppol BIS 3.0 / NLCIUS file. The NL page is UNVERIFIED. |

### Competitor claims (all vendor hosts timed out from this session, so these are search extracts only)

| # | Claim | Result | O/S | Note |
|---|---|---|---|---|
| V15 | No checker gives plain-language explanations | **CORRECTED** | S | Extracts claim plain-language explanations per error for the e-invoice.be Peppol Validator (alternativeto.net listing) and a hosted KoSIT-based API that "explains every business rule" (mcpservers.org listing). Treesoft (paid) sends errors to an AI. Peppol rules carry natural-language statements (docs.peppol.eu). No extract ties findings to Art. 226 or to national invoice law. |
| V16 | Alerts are generic newsletters, plus EDICOM personalised alerts | CONFIRMED, with additions | S (EC O) | Thomson Reuters Compliance Monitor bi-weekly email; EDICOM calendar "with key dates and personalized alerts"; Banqup Compliance Pulse per country (dates look stale); ecosio deadlines calendar. The EC "Subscribe to our Newsflash" appears on the EC pages (O). |
| V17 | Free validators (ecosio, B2Brouter, easybill) | CONFIRMED, with additions | S | easybill: free "up to 5 requests per day". ecosio: help fixing errors is for customers only. |

### Licences

| # | Claim | Result | O/S | Note |
|---|---|---|---|---|
| V18 | EN 16931 artefacts: EUPL 1.2, a derivative of v1.2.3 (Apache 2.0); v1.3.17 dated 2026-10-09 | CONFIRMED, with additions | O | README and LICENSE.txt (raw GitHub). EUPL Art. 1: "Distribution or Communication" includes "providing access to its essential functionalities" to others. Art. 5: notices, copyleft, source provision, and a list of compatible licences (GPL, AGPL, MPL, LGPL, EUPL …). How this applies to a hosted checker needs legal review. |
| V19 | KoSIT validator is Apache 2.0 | CONFIRMED | O | LICENSE (main branch). Java: standalone jar, and an HTTP "daemon mode" (README). It needs a Java runtime next to Node. |
| V20 | KoSIT XRechnung configuration is Apache 2.0 | CONFIRMED, **implication corrected** | O | It bundles the EN 16931 Schematron (EUPL 1.2) and the UBL and CII XSDs. Its LICENSE notes that the EN 16931 copyright lies with CEN. Apache 2.0 on the configuration does not relicense the bundled EUPL part. |
| V21 | phive and phive-rules are Apache 2 | CONFIRMED, with additions | O | phive-rules README: "The code of the validation artefacts used may use a different license", recorded in NOTICE files per module |
| V22 | FNFE France_RFE and xrechnung-schematron are Apache 2.0 | CONFIRMED | O | LICENSE files |
| V23 | (new) SaxonJS, for XSLT in Node | Licence "SEE LICENSE IN LICENSE.txt" | O | npm registry 2.7.0. This is not a standard licence identifier, so review it before use. |
| V24 | (new) VIES limits | Limits exist | O | VIES REST texts: `MS_MAX_CONCURRENT_REQ_TIME`, `SERVER_BUSY` "Too many requests" |

Other research rows (BE, BG, LT, LU, SI, PT, IT, and the code-list facts) were not re-checked because they do not change the ranking.

---

## 4. Free (Manual) versus Pro, per item

| Item | Manual (free) | Pro |
|---|---|---|
| N1 Peppol-ready XML | Sample and "what if" invoices show the Peppol BIS 3.0 XML; the user's reference goes into BT-10 | XML of each posted invoice, for MT and NL (NLCIUS) |
| 5a Credit notes | Credit-note mode in the editor, with checks and XML | Credit notes posted against a stored invoice; status updated |
| 1 Invoice checker | Upload one UBL or CII file; plain-language checks tied to Art. 226 and the country; runs in the browser; nothing stored; link to the EC validator | The same checks run automatically before posting; full EN 16931 Schematron later, after licence review |
| 6 Accountant page | Public page: what the Manual does, what Pro adds (no prices) | – |
| 3 Change alerts | Per-country Atom feed and the "What's new" page | Email digest for the client countries (later) |
| 2 Readiness questionnaire | Questions from checked checklist items; result page with sources | Result saved per client company |
| 4 Verified data | Scoreboard of checked and unchecked facts, with dates | API (later, after terms and liability work) |
| 5b/5c Reverse charge, non-EU | Guide content once verified | Invoice categories and checks in posting |
| (a) Workspace | – | Many client companies per accountant |
| (b) EC Sales List draft | – | Draft and CSV from posted invoices (format not confirmed) |
| (c) OSS draft | Existing OSS guide (src/oss.js) | Quarterly draft from posted B2C sales (later) |
| (d) Batch VIES | Single VIES check (exists) | Batch check of the customer list, queued, with results stored |
| (e) ViDA 2030 flags | Timeline and explanations | Flags on each posted invoice |
| (f) Inbox | – | Receive invoices (last) |

**Open points for the owner:**
- Confirm that "upload to a tax portal" becomes "a Peppol BIS 3.0 / NLCIUS file for your Peppol provider" (V25).
- Get a legal opinion on EUPL 1.2 for a hosted checker (V18, V20).
- Get a data-protection review before accountant pilots on the owner's server.
- Verify the Maltese and Dutch recapitulative-statement formats before Pro claims a file.
