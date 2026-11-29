# COO audit 1: what in the app is not verified (29 November 2026)

Author: COO. Requested by the owner: "check with the teams if there is any unverified information".
Status: read-only audit of `main` at ff81fa3 (Phase 1 merged). No code, data, tests or README were changed. No web searches were made.

**Team records used:** docs/growth-verification-1.md (GV1, 18 Nov), -2.md (GV2, 28 Nov) and -3.md (GV3, 29 Nov); docs/research-round-6.md and research-round-7-official-links.md (R7); the older research notes (rounds 3 to 5, OSS/IOSS, national law 1 to 3, vida-timeline); review-2026-11-18.md; docs/coo-operations-1.md (spot-check sheet items 1 to 53).

**Method**
- Read-only Node scripts listed every factual item the app shows from `src/*.js`: 748 data items.
  - Country profiles: statuses, details, formats, simplified limits, key dates, change log, national fields, rules, sector notes, airline data, requirement notes.
  - Standard rates, timeline nodes, VIDA_TIMELINE, legal library rows and main acts, further EU law, glossary and checklists.
- 32 grouped rows were added by hand for `oss.js`, `products.js`, `engine.js` and the fixed text in `public/index.html`.
- Each item was matched against the team records. Dates, amounts, percentages and the wording were matched against the verification text for that country. Every match in the high-risk areas was then reviewed by hand: the 81 country statuses, 33 timeline nodes, 30 checklist items and 77 profile key dates, plus every profile detail the matcher had marked as verified. Where GV3 gives an explicit verdict ("NOT ADDRESSED", "CONTRADICTED", "remove"), that verdict was applied.
- Working files: `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/coo/audit/` (`items.json`, `final.json`, scripts). The folder is temporary.
- A row is counted as "verified" only when a saved Growth record covers that exact fact. A record for the same country or the same date elsewhere does not count. This is deliberately strict.

**Classes**
- **A:** verified against an official page the team opened or quoted from the page itself.
- **B:** verified only through a search extract of an official page (type S). Needs the human spot-check.
- **C:** rests only on professional-firm or vendor/news sources.
- **D:** no source and no verification record. This includes items stamped "checked" or "last reviewed" whose check has no saved record.
- **E:** shown in the app as "not yet checked" (correctly labelled; counted only).

**Key finding: Class A is empty.**
- GV1, GV2 and GV3 all state that no page could be opened; every Growth check is a search extract.
- The only page a team member opened was parlamento.pt, read by Research for the Portuguese budget vote. Growth could not check it independently (GV2 B37), so it counts as D.
- Every "Checked <date>" stamp in the app therefore means "seen in a search extract". The "How we check" page now says so. The individual stamps do not.

## 1. Summary counts

### 1.1 Per class

| Class | Rows in this audit | Underlying facts (grouped rows expanded) | Meaning for launch |
|---|---|---|---|
| A | 0 | 0 | Nothing is verified against an opened page |
| B | 252 | about 263 (13 Art. 226 requirement bases counted once) | Human spot-check needed; 53 already on the sheet, 24 more rows (54 to 77) in section 3 |
| C | 310 | 310 | Professional or vendor drafting; mostly profile text below the headline |
| D | 202 | about 267 (29 product-rate cells, 24 OSS portal addresses, 17 EN 16931 codes, 6 OSS rule groups) | **Presented as fact (often with a "checked" or "last reviewed" stamp) with no record** |
| E | 16 | about 445 (238 legal-library rows, 187 product cells, 8 main acts, 3 OSS rates, CY, Art 222 2028, payment-details note, airline rates, BG date, SI limit) | Correctly labelled |

### 1.2 Per area

| Area | B | C | D | E |
|---|---|---|---|---|
| Country statuses (27 × B2B/B2C/B2G: map, status table, member-state page, guide verdict) | 37 | 33 | 9 | 2 |
| Standard VAT rates (27; on every sample invoice) | 0 | 0 | 27 | 0 (OSS view labels DK, SK, RO only) |
| Timeline nodes (home timeline, Coming up, roles) | 30 | 0 | 3 | 0 |
| VIDA_TIMELINE (country guide dates) | 5 | 0 | 0 | 0 |
| Profile key dates (member-state pages, calendar links, static pages) | 40 | 22 | 15 | 0 |
| Profile change log (What's new) | 7 | 2 | 3 | 0 |
| Readiness checklists | 17 | 0 | 13 | 0 |
| Profile details (verdict bullets) | 19 | 96 | 16 | 0 |
| Simplified-invoice limits | 2 | 5 | 13 | 0 |
| National invoice fields / national rules / sector notes / requirement notes / airline | 0 | 99 | 23 | (airline rates E) |
| Formats and channels | 0 | 53 | 0 | 0 |
| Legal library: checked rows | 35 | 0 | 47 | 238 rows "Not yet checked" |
| Legal library: main acts / further EU law | 13 / 4 | 0 | 13 / 7 | 8 / 0 |
| Glossary (30 terms) | 30 | 0 | 0 | 0 |
| OSS guide: upcoming / rules and notes / portals | 6 / 0 / 0 | 0 | 1 / 6 groups / 24 addresses | 3 rates |
| Product VAT rates | 0 | 0 | 29 cells | 187 cells |
| Engine: requirement bases / EN 16931 codes / notes | 2 (13 lines) / 0 / 2 | 0 | 0 / 17 codes / 3 | 2 |
| Fixed page text (hero, Pillar 2 page, OSS figure) | 3 | 0 | 0 | 0 |

### 1.3 The most visible surfaces

| Surface | B | C | D | E | D/C items |
|---|---|---|---|---|---|
| Home hero and pillar strip | all | – | – | – | – |
| Home "Coming up" cards (rc-qrm-expiry; 1 Jan 2027: clarifications, DE, SK; 6 Oct 2027: ES) | 5 of 5 | – | – | – | none, but the €3 duty node above them on the timeline is D |
| Home timeline (33 nodes) | 30 | 0 | 3 | 0 | `customs-flat-duty` (per-category wording), `si-2028` (chapter 4, 1 Apr 2027), `hr-2026` (1 Jan 2026 start) |
| Map tiles (27 B2B statuses) | 21 | 1 | 4 | 1 | D: ES (headline names RD 238/2026), FI (1 Apr 2020), HR (1 Jan 2026), LT (no record); C: PT; E: CY (labelled on its page, **not on the tile**) |
| Member-state status table (81 statuses) | 37 | 33 | 9 | 2 | See 2.1 D1–D9 and 2.2 C1–C15 |
| Member-state page "Last reviewed" stamp | – | – | 23 profiles say "Last reviewed 17 Nov 2026"; no review record exists for that date | – | Profile-level stamp implies a check that is not recorded |


## 2. Class D and Class C items in full

**Legend**

- **Shows on:**
  - MAP = home map tile
  - TBL = member-state status table
  - MS = member-state page
  - CG = country guide verdict or notes
  - SITE = static country page
  - HOME/TL = home timeline
  - CL = readiness checklist
  - LIB/LC = legal library and law compare
  - INV = sample invoice
  - OSS = OSS guide
  - NEW = What's new
- **Pri:**
  - P0 = a status, date, threshold, rate or article number, or anything on the home page, map, status table or a checklist
  - P1 = other D items, and C items with a date or amount
  - P2 = descriptive C text
- **Owner** is always Research → Growth for the facts and CTO/Builder for labels.
- **Action codes:**
  - **RL+G3** = CTO relabels "not yet checked" now, or applies the wording GV3 already gave; then verify.
  - **RL+V** = CTO relabels "not yet checked" now; Research → Growth verify in round 8.
  - **V** = Research → Growth verify in round 8 and record it in the ledger.
  - **V+PL** = verify against the official text; until then show it as "professional source, not yet checked".
  - **VB** = verify in a batch against the cleared official link; until then the profile-level label applies.
  - **Remove** applies where the action note says so (see section 4.1).
- "Record gap" says why the item is in this class. "research notes only" means the fact appears in a Research report but in no Growth verification.

### 2.1 Class D: no source and no verification record (202 rows)

| # | Pri | Item (where) | Text as shown (shortened) | Shows on | Record gap | Action (owner) |
|---|---|---|---|---|---|---|
| D1 | P0 | `DE.b2g.status` | Germany B2G status: mandatory — E-invoicing is mandatory for suppliers to federal authorities since 27 November 2020.… | TBL·MS·CG | research notes only (no saved Growth record): 2020-11-27 | RL+V |
| D2 | P0 | `EE.b2g.status` | Estonia B2G status: mandatory — E-invoicing to public bodies has been mandatory since 1 July 2019. | TBL·MS·CG | GV3: the B2G 1 Jul 2019 date is not addressed | RL+V |
| D3 | P0 | `ES.b2b.status` | Spain B2B status: planned — B2B e-invoicing is enacted (Royal Decree 238/2026) and applies from 6 October 2027 or 6 O… | MAP·TBL·MS·CG | Dates B (GV3) but the headline names "Royal Decree 238/2026", which GV3 says was not seen and was unverified in GV1 | RL+G3 |
| D4 | P0 | `ES.b2g.status` | Spain B2G status: mandatory — E-invoicing to public administrations has been mandatory since 15 January 2015 (Law 25/… | TBL·MS·CG | research notes only (no saved Growth record): 2015-01-15 | RL+V |
| D5 | P0 | `FI.b2b.status` | Finland B2B status: ondemand — A business customer has had the right to demand an e-invoice since 1 April 2020. There… | MAP·TBL·MS·CG | Headline supported (GV3) but the date "since 1 April 2020" is NOT ADDRESSED in GV3 (EC gives 1 April 2019 for central-government receipt) | RL+G3 |
| D6 | P0 | `HR.b2b.status` | Croatia B2B status: mandatory — E-invoicing and real-time reporting have been mandatory for domestic B2B since 1 Janu… | MAP·TBL·MS·CG | "mandatory since 1 Jan 2026": GV2 B35 cleared only the 1 Jan 2027 extension; no saved check of the 2026 start | RL+V |
| D7 | P0 | `IT.b2g.status` | Italy B2G status: mandatory — E-invoicing to public administrations has been mandatory since 2014 for central bodies … | TBL·MS·CG | research notes only (no saved Growth record): 2015-03-31 | RL+V |
| D8 | P0 | `LT.b2b.status` | Lithuania B2B status: voluntary — No B2B e-invoicing mandate, and no confirmed date for one. | MAP·TBL·MS·CG | No verification doc addresses LT B2B status (GV3 cleared only a Commission link "covering" it; no snippet on status) | RL+V |
| D9 | P0 | `NL.b2g.status` | Netherlands B2G status: mandatory — E-invoicing is mandatory for suppliers to central government, for contracts concl… | TBL·MS·CG | research notes only (no saved Growth record): 2017-01-01 | RL+V |
| D10 | P0 | `timeline.customs-flat-duty` | 2026-07-01 [in-force] EUR 3 customs duty on low-value parcels: A flat customs duty of €3 applies to each category of … | HOME·TL | Says "per category of item (tariff subheading)"; GV1 cleared "EUR 3 duty per item"; the per-category wording comes from unverified research (sources differ) | RL+V |
| D11 | P0 | `timeline.hr-2026` | 2026-01-01 [in-force] Croatia: e-invoicing and reporting for VAT-registered businesses: Issuing and receiving e-invoi… | HOME·TL | 1 Jan 2026 start for VAT-registered businesses: no saved check (GV2 B35 cleared the 2027 extension and the source only) | RL+V |
| D12 | P0 | `timeline.si-2028` | 2028-01-01 [upcoming] Slovenia: e-invoicing act applies: The act on the exchange of e-invoices (Uradni list RS 85/202… | HOME·TL | 1 Jan 2028 is B (GV3 EC); "chapter 4 from 1 Apr 2027" and the adoption details rest on secondary sources (research C20) | RL+V |
| D13 | P0 | `checklists.de-4` | Keep invoices for 8 years. (deadline null; source: Section 14b UStG) | CL | § 14b UStG 8 years: no record | RL+V |
| D14 | P0 | `checklists.de-5` | Get the Leitweg-ID from the public buyer and send XRechnung. (deadline 2020-11-27; source: ERechV sections 4 and 5; e… | CL | ERechV / 27 Nov 2020: no record | RL+V |
| D15 | P0 | `checklists.es-3` | Attach a PDF to each e-invoice for 12 months. (deadline 2027-10-06; source: Royal Decree 238/2026, transitional provi… | CL | PDF for 12 months (RD 238/2026 transitional provision 2): unverified | RL+V |
| D16 | P0 | `checklists.es-6` | Send signed Facturae invoices through FACe. (deadline 2015-01-15; source: Law 25/2013, article 4) | CL | Law 25/2013 / 15 Jan 2015: no record | RL+V |
| D17 | P0 | `checklists.fr-5` | Add the customer's SIREN, the operation category and the VAT-on-debits option to your invoice data. (deadline 2026-09… | CL | SIREN / operation category content of art 242 nonies A: GV1 cleared only the address | RL+V |
| D18 | P0 | `checklists.gr-3` | From 1 February 2027, use only a certified provider or the AADE applications. (deadline 2027-02-01; source: AADE deci… | CL | 1 Feb 2027: no record | RL+V |
| D19 | P0 | `checklists.it-1` | Send every domestic B2B and B2C invoice as a FatturaPA XML file through SdI. (deadline 2024-01-01; source: Art. 21 DP… | CL | 1 Jan 2024 deadline: no record | RL+V |
| D20 | P0 | `checklists.it-2` | Send an immediate invoice to SdI within 12 days of the supply. (deadline null; source: Art. 21(4) DPR 633/1972) | CL | 12-day term: GV1 "UNVERIFIED (no source)" | RL+V |
| D21 | P0 | `checklists.it-3` | Flag the €2 stamp duty in the file on invoices above €77.47 that are not subject to VAT. (deadline null; source: DPR … | CL | €77.47 stamp duty: no record | RL+V |
| D22 | P0 | `checklists.it-4` | Quote the office code, the CIG and CUP codes where they apply, and apply split payment. (deadline 2015-03-31; source:… | CL | CIG/CUP, split payment, 31 Mar 2015: no record | RL+V |
| D23 | P0 | `checklists.nl-2` | Keep invoices for 7 years. (deadline null; source: Art. 52 General Tax Act (AWR)) | CL | Art 52 AWR 7 years: no record | RL+V |
| D24 | P0 | `checklists.pl-5` | Check invoices before sending them. Penalties for KSeF errors apply from 1 January 2027. (deadline 2027-01-01; source… | CL | Current-law penalties date: no Growth record | RL+V |
| D25 | P0 | `checklists.ro-1` | Send each domestic B2B invoice to RO e-Factura within 5 working days of issue. (deadline 2026-01-01; source: Emergenc… | CL | GV3: 5-working-day change date NOT ADDRESSED; EO 89/2025 unverified | RL+G3 |
| D26 | P0 | `countries.js EU.AT` | Austria standard rate 20% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D27 | P0 | `countries.js EU.BE` | Belgium standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D28 | P0 | `countries.js EU.BG` | Bulgaria standard rate 20% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D29 | P0 | `countries.js EU.CY` | Cyprus standard rate 19% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D30 | P0 | `countries.js EU.CZ` | Czechia standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D31 | P0 | `countries.js EU.DE` | Germany standard rate 19% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D32 | P0 | `countries.js EU.DK` | Denmark standard rate 25% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D33 | P0 | `countries.js EU.EE` | Estonia standard rate 24% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D34 | P0 | `countries.js EU.ES` | Spain standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D35 | P0 | `countries.js EU.FI` | Finland standard rate 25.5% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D36 | P0 | `countries.js EU.FR` | France standard rate 20% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D37 | P0 | `countries.js EU.GR` | Greece standard rate 24% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D38 | P0 | `countries.js EU.HR` | Croatia standard rate 25% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D39 | P0 | `countries.js EU.HU` | Hungary standard rate 27% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D40 | P0 | `countries.js EU.IE` | Ireland standard rate 23% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D41 | P0 | `countries.js EU.IT` | Italy standard rate 22% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D42 | P0 | `countries.js EU.LT` | Lithuania standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D43 | P0 | `countries.js EU.LU` | Luxembourg standard rate 17% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D44 | P0 | `countries.js EU.LV` | Latvia standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D45 | P0 | `countries.js EU.MT` | Malta standard rate 18% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D46 | P0 | `countries.js EU.NL` | Netherlands standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D47 | P0 | `countries.js EU.PL` | Poland standard rate 23% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D48 | P0 | `countries.js EU.PT` | Portugal standard rate 23% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D49 | P0 | `countries.js EU.RO` | Romania standard rate 21% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D50 | P0 | `countries.js EU.SE` | Sweden standard rate 25% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D51 | P0 | `countries.js EU.SI` | Slovenia standard rate 22% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D52 | P0 | `countries.js EU.SK` | Slovakia standard rate 23% | INV·MS·OSS | no source or verification record for any standard rate | RL+V |
| D53 | P0 | `DE.timeline[0]` | 27 Nov 2020: E-invoicing mandatory for suppliers to federal authorities. | MS·CG·SITE | research notes only (no saved Growth record): 2020-11-27 | RL+V |
| D54 | P0 | `EE.timeline[0]` | 1 Jul 2019: B2G e-invoicing mandatory. | MS·CG·SITE | GV3: 1 Jul 2019 not addressed | RL+V |
| D55 | P0 | `ES.timeline[0]` | 15 Jan 2015: E-invoicing to public administrations mandatory (Facturae via FACe). | MS·CG·SITE | research notes only (no saved Growth record): 2015-01-15 | RL+V |
| D56 | P0 | `ES.timeline[1]` | 20 Apr 2026: Royal Decree 238/2026 on mandatory B2B e-invoicing in force. | MS·CG·SITE | RD 238/2026 in force 20 Apr 2026: unverified in GV1, not seen in GV3 | RL+G3 |
| D57 | P0 | `FI.timeline[0]` | 1 Apr 2020: Business customers can demand an EN 16931 e-invoice. | MS·CG·SITE | GV3: 1 Apr 2020 NOT ADDRESSED | RL+G3 |
| D58 | P0 | `HR.timeline[1]` | 1 Jan 2026: B2B e-invoicing and reporting mandatory for VAT-registered businesses. | MS·CG·SITE | 1 Jan 2026 start: no saved check | RL+V |
| D59 | P0 | `IT.timeline[1]` | 31 Mar 2015: E-invoicing mandatory for suppliers to all public administrations. | MS·CG·SITE | research notes only (no saved Growth record): 2015-03-31 | RL+V |
| D60 | P0 | `IT.timeline[5]` | 15 May 2026: FatturaPA technical specifications version 1.9.1 in use until 1.10 applies. | MS·CG·SITE | research notes only (no saved Growth record): 2026-05-15 | RL+V |
| D61 | P0 | `MT.timeline[0]` | 10 Mar 2026: ViDA measures enacted, commencing 1 January 2027. | MS·CG·SITE | GV3 said mark "not yet checked"; still shown as a dated fact | RL+G3 |
| D62 | P0 | `NL.timeline[0]` | 1 Jan 2017: E-invoicing mandatory for suppliers under new central government contracts. | MS·CG·SITE | research notes only (no saved Growth record): 2017-01-01 | RL+V |
| D63 | P0 | `NL.timeline[1]` | 18 Apr 2019: All contracting authorities must be able to receive EN 16931 e-invoices. | MS·CG·SITE | research notes only (no saved Growth record): 2019-04-18 | RL+V |
| D64 | P0 | `PT.timeline[0]` | 1 Jan 2021: B2G e-invoicing mandatory for large companies. | MS·CG·SITE | research notes only (no saved Growth record): 2021-01-01 | RL+V |
| D65 | P0 | `PT.timeline[2]` | 1 Jan 2027: Qualified electronic signature required on PDF invoices (may be extended). | MS·CG·SITE | No Growth record; depends on the unverified 2027 budget | RL+V |
| D66 | P0 | `RO.timeline[4]` | 1 Jan 2026: Upload deadline changed to 5 working days. | MS·CG·SITE | GV3: 1 Jan 2026 change date NOT ADDRESSED | RL+G3 |
| D67 | P0 | `SE.timeline[1]` | 5 Feb 2026: Government inquiry into e-invoicing appointed. | MS·CG·SITE | GV3: "the exact day is not in the extract" (5 Feb 2026) | RL+G3 |
| D68 | P0 | `ES.changes[1]` | 2026-10-05: Order HAC/1028/2026 published in the BOE. B2B e-invoicing applies from 6 October 2027 for businesses with… | NEW·MS | Publication date 5 Oct 2026 not in any verification (GV3 cleared only entry into force 6 Oct) | RL+V |
| D69 | P0 | `PT.changes[0]` | 2026-11-24: Parliament approved the 2027 budget bill (Proposta de Lei 110/XVII) in the final global vote. The final t… | NEW·MS | GV2 B37: NOT independently verified (Research read parlamento.pt alone) | RL+V |
| D70 | P0 | `PT.changes[1]` | 2026-10-08: The 2027 budget bill, delivered to parliament, would keep accepting PDF invoices until 31 December 2027. | NEW·MS | review-2026-11-18 only; no Growth record | RL+V |
| D71 | P0 | `BE.simplified` | A simplified invoice is allowed up to €125 excluding VAT. | MS·CG | research notes only (no saved Growth record): AMT125 | RL+V |
| D72 | P0 | `DE.simplified` | A small-value invoice (Kleinbetragsrechnung) is allowed up to €250 including VAT. It needs only the supplier’s name a… | MS·CG | research notes only (no saved Growth record): AMT250 | RL+V |
| D73 | P0 | `EE.simplified` | A simplified invoice is allowed up to €160 excluding VAT. | MS·CG | research notes only (no saved Growth record): AMT160 | RL+V |
| D74 | P0 | `ES.simplified` | A simplified invoice (factura simplificada) is allowed up to €400 including VAT, and up to €3,000 for retail sales, h… | MS·CG | research notes only (no saved Growth record): AMT400,AMT3000 | RL+V |
| D75 | P0 | `FI.simplified` | A simplified invoice is allowed up to €400 including VAT. | MS·CG | research notes only (no saved Growth record): AMT400 | RL+V |
| D76 | P0 | `FR.simplified` | A simplified invoice is allowed up to €150 excluding VAT. | MS·CG | research notes only (no saved Growth record): AMT150 | RL+V |
| D77 | P0 | `GR.simplified` | A simplified invoice is allowed up to €100. | MS·CG | research notes only (no saved Growth record): AMT100 | RL+V |
| D78 | P0 | `IE.simplified` | A simplified invoice is allowed up to €100. | MS·CG | research notes only (no saved Growth record): AMT100 | RL+V |
| D79 | P0 | `IT.simplified` | A simplified invoice (fattura semplificata) is allowed up to €400 including VAT. It is also an e-invoice and goes thr… | MS·CG | research notes only (no saved Growth record): AMT400 | RL+V |
| D80 | P0 | `LU.simplified` | A simplified invoice is allowed up to €100. | MS·CG | research notes only (no saved Growth record): AMT100 | RL+V |
| D81 | P0 | `LV.simplified` | A simplified invoice is allowed up to €150 excluding VAT. | MS·CG | research notes only (no saved Growth record): AMT150 | RL+V |
| D82 | P0 | `MT.simplified` | A simplified invoice is allowed up to €100. | MS·CG | research notes only (no saved Growth record): AMT100 | RL+V |
| D83 | P0 | `PT.simplified` | A simplified invoice is allowed up to €100, or up to €1,000 for retailers selling to consumers. | MS·CG | research notes only (no saved Growth record): AMT100,AMT1000 | RL+V |
| D84 | P0 | `BG.b2g.details[1]` | The draft law of September 2026 would make e-invoicing to public bodies mandatory from 1 January 2028. | MS·CG | "draft law of September 2026 ... 1 Jan 2028": research notes only | RL+V |
| D85 | P0 | `DE.b2b.details[4]` | Out of scope: invoices up to €250, passenger tickets, and supplies that are VAT-exempt under section 4 nos. 8–29 UStG… | MS·CG | research notes only (no saved Growth record): AMT250 | RL+V |
| D86 | P0 | `DE.b2g.details[0]` | Direct orders with an order value up to €1,000 are exempt. | MS·CG | research notes only (no saved Growth record): AMT1000 | RL+V |
| D87 | P0 | `ES.b2b.details[1]` | Order HAC/1028/2026 was published in the BOE on 5 October 2026 and took effect on 6 October 2026. B2B e-invoicing is … | MS·CG | research notes only (no saved Growth record): 2026-10-05 | RL+V |
| D88 | P0 | `ES.b2g.details[0]` | It applies to companies and other legal entities. Each administration may exempt invoices of €5,000 or less. | MS·CG | research notes only (no saved Growth record): AMT5000 | RL+V |
| D89 | P0 | `GR.b2b.details[0]` | Large businesses are those with revenue above €1 million in 2023. For all others the start was moved from 1 October t… | MS·CG | research notes only (no saved Growth record): 2027-02-01,AMT1m | RL+V |
| D90 | P0 | `HR.b2b.details[0]` | VAT-registered businesses must issue and receive e-invoices. Businesses not registered for VAT must receive them sinc… | MS·CG | No saved check | RL+V |
| D91 | P0 | `IT.b2b.details[0]` | In force since 1 January 2019 for businesses resident or established in Italy, and since 1 January 2024 for all flat-… | MS·CG | 1 Jan 2024 flat-rate date: no Growth record | RL+V |
| D92 | P0 | `MT.b2b.details[1]` | Malta has enacted its ViDA measures (Budget Measures Implementation Act 2026). Their commencement on 1 January 2027 c… | MS·CG | research notes only (no saved Growth record): 2027-01-01 | RL+V |
| D93 | P0 | `NL.b2g.details[0]` | All Dutch contracting authorities, including municipalities and provinces, have had to be able to receive and process… | MS·CG | research notes only (no saved Growth record): 2019-04-18 | RL+V |
| D94 | P0 | `PL.b2b.details[3]` | Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026. | MS·CG | "Penalties from 1 Jan 2027": current-law sentence with no Growth record (GV2 B36 cleared only the pending law) | RL+V |
| D95 | P0 | `PT.b2g.details[0]` | Large companies have been in scope since 2021. SMEs and micro-enterprises come into scope on 1 January 2027, unless t… | MS·CG | research notes only (no saved Growth record): 2027-01-01,2028-01-01 | RL+V |
| D96 | P0 | `RO.b2b.details[1]` | The invoice must be uploaded within 5 working days of issue (the rule since 1 January 2026). | MS·CG | GV3: change date NOT ADDRESSED | RL+G3 |
| D97 | P0 | `RO.b2b.details[2]` | Enforcement for small taxpayers was relaxed until 1 July 2026. | MS·CG | research notes only (no saved Growth record): 2026-07-01 | RL+V |
| D98 | P0 | `SI.b2b.details[0]` | The e-invoicing act, adopted in October 2025 and published on 6 November 2025, sets the start at 1 January 2028, late… | MS·CG | research notes only (no saved Growth record): 2025-11-06,2027-04-01 | RL+V |
| D99 | P0 | `SK.b2b.details[2]` | A bill before parliament would waive penalties for late e-invoices until 30 June 2027. The amendment to the VAT Act i… | MS·CG | First sentence (waiver to 30 Jun 2027): GV1 "the waiver ... was not found"; second sentence B (GV2 B34) | RL+G3 |
| D100 | P0 | `legal.dk.main` | Denmark: {"title":"Bekendtgørelse af lov om merværdiafgift (momsloven)","cite":"LBK nr. 209 af 27/02/2024","url":"htt… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D101 | P0 | `legal.ee.main` | Estonia: {"title":"Käibemaksuseadus (KMS, VAT Act)","cite":"KMS","url":"https://www.riigiteataja.ee/akt/130122025021"… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D102 | P0 | `legal.fi.main` | Finland: {"title":"Arvonlisäverolaki (VAT Act)","cite":"1501/1993","url":"https://www.finlex.fi/en/legislation/1993/1… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D103 | P0 | `legal.gr.main` | Greece: {"title":"Κώδικας Φόρου Προστιθέμενης Αξίας (VAT Code)","cite":"ν. 5144/2024, ΦΕΚ Α' 162/11.10.2024","url":"h… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D104 | P0 | `legal.hu.main` | Hungary: {"title":"2007. évi CXXVII. törvény az általános forgalmi adóról (Áfa tv.)","cite":"2007. évi CXXVII. törvén… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D105 | P0 | `legal.ie.main` | Ireland: {"title":"Value-Added Tax Consolidation Act 2010 (No. 31 of 2010), revised text","cite":"No. 31 of 2010","ur… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D106 | P0 | `legal.lu.main` | Luxembourg: {"title":"Loi modifiée du 12 février 1979 concernant la taxe sur la valeur ajoutée","cite":"Loi TVA 1979"… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D107 | P0 | `legal.lv.main` | Latvia: {"title":"Pievienotās vērtības nodokļa likums (VAT Act)","cite":"PVN likums","url":"https://likumi.lv/ta/id/2… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D108 | P0 | `legal.mt.main` | Malta: {"title":"Value Added Tax Act, Chapter 406 of the Laws of Malta","cite":"Cap. 406","url":"https://legislation.… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D109 | P0 | `legal.pt.main` | Portugal: {"title":"Código do IVA (CIVA), Decreto-Lei n.º 394-B/84, de 26 de dezembro, consolidated","cite":"DL 394-B… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D110 | P0 | `legal.se.main` | Sweden: {"title":"Mervärdesskattelag (2023:200)","cite":"SFS 2023:200","url":"https://www.riksdagen.se/sv/dokument-oc… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D111 | P0 | `legal.si.main` | Slovenia: {"title":"Zakon o davku na dodano vrednost (ZDDV-1)","cite":"ZDDV-1","url":"https://pisrs.si/pregledPredpis… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D112 | P0 | `legal.sk.main` | Slovakia: {"title":"Zákon č. 222/2004 Z. z. o dani z pridanej hodnoty","cite":"222/2004 Z. z.","url":"https://www.slo… | LIB | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D113 | P0 | `legal.bg.content` | BG content: art. 114(1) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D114 | P0 | `legal.cz.content` | CZ content: § 29 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D115 | P0 | `legal.cz.deadline` | CZ deadline: § 28 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D116 | P0 | `legal.cz.simplified` | CZ simplified: § 30a (content of a simplified tax document) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D117 | P0 | `legal.dk.retention` | DK retention: Bookkeeping Act (bogføringsloven): 5 years from the end of the financial year the material relates to (… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D118 | P0 | `legal.ee.content` | EE content: § 37 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D119 | P0 | `legal.ee.deadline` | EE deadline: § 37 (7 calendar days; EMTA guidance: intra-EU supplies by the 15th of the following month) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D120 | P0 | `legal.ee.retention` | EE retention: EMTA guidance: copies of issued invoices kept 7 years | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D121 | P0 | `legal.ee.simplified` | EE simplified: EMTA handbook: simplified invoice up to EUR 160 excluding VAT (guidance, not law; check the current text) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D122 | P0 | `legal.fi.content` | FI content: § 209 e (mandatory invoice markings; § 209 b is the duty to issue an invoice) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D123 | P0 | `legal.hr.content` | HR content: art. 79 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D124 | P0 | `legal.hr.einvoice` | HR einvoice: Zakon o fiskalizaciji NN 89/2025: businesses outside the VAT system receive and fiscalise e-invoices fro… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D125 | P0 | `legal.hu.content` | HU content: § 169 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D126 | P0 | `legal.hu.deadline` | HU deadline: § 163(1) (no later than the date of supply; other deadlines for listed cases) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D127 | P0 | `legal.ie.content` | IE content: Regulation 20 of S.I. 639/2010 (as substituted) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D128 | P0 | `legal.ie.retention` | IE retention: s. 84(1) (6 years from the date of the latest transaction) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D129 | P0 | `legal.ie.simplified` | IE simplified: s. 66(1) (simplified invoice for supplies of EUR 100 or less) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D130 | P0 | `legal.lt.content` | LT content: art. 80 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D131 | P0 | `legal.lt.simplified` | LT simplified: art. 80(9) (shorter list of details); art. 79(14): cash-register receipts are not simplified invoices | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D132 | P0 | `legal.lu.content` | LU content: art. 62 (definition of the invoice and its content, para. 3) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D133 | P0 | `legal.lv.content` | LV content: art. 128 (the word "pašaprēķins" on invoices issued by the recipient under art. 130) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D134 | P0 | `legal.lv.deadline` | LV deadline: art. 131 (invoice issue deadlines; art. 130 is recipient self-billing) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D135 | P0 | `legal.lv.einvoice` | LV einvoice: Accounting Law: structured e-invoices with budget institutions from 1 January 2026; between companies fr… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D136 | P0 | `legal.lv.reporting` | LV reporting: Structured e-invoice data is sent to VID from 1 January 2026 by companies dealing with budget instituti… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D137 | P0 | `legal.mt.content` | MT content: art. 50(5) and the Twelfth Schedule (Tax Invoice) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D138 | P0 | `legal.mt.deadline` | MT deadline: art. 50(1) (time determined by the Twelfth Schedule; days not cleared) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D139 | P0 | `legal.pt.deadline` | PT deadline: art. 36, n.º 1 (by the 5th working day after the tax becomes due) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D140 | P0 | `legal.pt.einvoice` | PT einvoice: art. 36, n.º 10 (an electronic invoice needs the recipient's acceptance; AT Ofício-Circulado 30211/2019) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D141 | P0 | `legal.pt.simplified` | PT simplified: art. 40 (EUR 1,000 for retailers selling goods to non-taxable persons; EUR 100 for other supplies; exc… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D142 | P0 | `legal.pt.smallbiz` | PT smallbiz: art. 53 (exemption up to EUR 15,000 turnover in the previous year; ends in-year if exceeded by more than… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D143 | P0 | `legal.ro.content` | RO content: art. 319(20) (seen in ANAF compilations of 2017 to 2019; current consolidation not opened) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D144 | P0 | `legal.ro.deadline` | RO deadline: art. 319(16) (the 15th of the month after the taxable event; seen in ANAF compilations of 2017 to 2019) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D145 | P0 | `legal.ro.einvoice` | RO einvoice: OUG 120/2021 art. 10(7) as amended by OUG 89/2025: 5 working days from issue, but no later than 5 workin… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D146 | P0 | `legal.ro.reverse` | RO reverse: art. 331 (both supplier and customer VAT-registered); the invoice carries "taxare inversă" (art. 319(20)(m)) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D147 | P0 | `legal.se.content` | SE content: 17 kap. 24 § (25 §: items 9 to 11 may be omitted where the buyer owes the VAT) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D148 | P0 | `legal.se.retention` | SE retention: Bokföringslagen 7 kap. 2 § (to the end of the 7th year after the calendar year in which the financial y… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D149 | P0 | `legal.se.simplified` | SE simplified: 17 kap. 26 § (up to SEK 4,000 including VAT, or where trade practice makes full content difficult); mi… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D150 | P0 | `legal.si.content` | SI content: art. 82 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D151 | P0 | `legal.si.einvoice` | SI einvoice: ZIERDED art. 28: applies from 1 January 2028, except chapter 4 from 1 April 2027 | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D152 | P0 | `legal.si.reverse` | SI reverse: art. 76.a (invoice marking for reverse-charge supplies) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D153 | P0 | `legal.si.simplified` | SI simplified: art. 83 (simplified invoice; limit not cleared) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D154 | P0 | `legal.sk.content` | SK content: § 74(1) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D155 | P0 | `legal.sk.deadline` | SK deadline: § 73 (15 days from the supply; summary invoice 15 days from the end of the month) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | RL+V |
| D156 | P0 | `legal.EU_FURTHER[0]` | Council Implementing Regulation (EU) No 282/2011 | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D157 | P0 | `legal.EU_FURTHER[1]` | Council Regulation (EU) No 904/2010 (administrative cooperation) | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D158 | P0 | `legal.EU_FURTHER[2]` | Council Directive 2010/45/EU (invoicing) | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D159 | P0 | `legal.EU_FURTHER[3]` | Directive 2014/55/EU (e-invoicing in public procurement) | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D160 | P0 | `legal.EU_FURTHER[4]` | Council Directive (EU) 2017/2455 and Directive (EU) 2019/1995 (e-commerce package) | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D161 | P0 | `legal.EU_FURTHER[5]` | Council Implementing Regulation (EU) 2019/2026 | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D162 | P0 | `legal.EU_FURTHER[6]` | Council Regulation (EU) 2017/2454 | LIB | Title listed as "further EU law" with no verification record (GV1 marks 904/2010, 2019/1995, 2017/2454 addresses as patterns) | RL+V |
| D163 | P0 | `oss.js UPCOMING[0]` | Since 1 July 2026: €3 duty | OSS | "each category of item (tariff subheading)" contradicts GV1 "per item" | RL+G3 |
| D164 | P0 | `oss.js CORRECTIONS_NOTE` | Corrections through the MSI for 3 years | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | RL+V |
| D165 | P0 | `oss.js decision texts` | Scheme verdicts for 6 supply types x supplier x customer (Union OSS, non-Union OSS, IOSS, €150 import rules, marketpl… | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | RL+V |
| D166 | P0 | `oss.js EXCLUSION_NOTE` | Exclusion after 3 periods without answering within 10 days; 2 years | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | RL+V |
| D167 | P0 | `oss.js RECORDS_NOTE` | Keep OSS records for 10 years | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | RL+V |
| D168 | P0 | `oss.js THRESHOLD_NOTE` | €10,000 EU-wide distance-sales limit, current and previous year | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | RL+V |
| D169 | P0 | `engine.js 21-22` | Art. 48 passenger transport by distance; Art. 148 exemption for airlines | CG | No Growth record | RL+V |
| D170 | P0 | `engine.js 90` | €10,000 EU-wide B2C threshold; place of supply of B2C services; "EU rules do not require an invoice for distance sale… | CG | No Growth record (OSS research unverified) | RL+V |
| D171 | P0 | `ES.national[0]` | VERI*FACTU QR code and legend (—; basis RD 1007/2023): For invoices produced with invoicing software, which must meet… | INV | RD 1007/2023 basis unverified in GV1 | RL+G3 |
| D172 | P0 | `IT.national[7]` | Stamp duty, where it applies (DatiBollo; basis DPR 642/1972): A €2 stamp duty is due on invoices above €77.47 for sup… | INV | research notes only (no saved Growth record): AMT77.47 | RL+V |
| D173 | P0 | `PL.national[1]` | Split payment annotation, where it applies (FA(3) P_18A; basis Polish VAT Act): Only for Annex 15 goods and services … | INV | research notes only (no saved Growth record): AMT15000 | RL+V |
| D174 | P0 | `DE.rules[3] Rates` | 19% standard; 7% for food, books, accommodation and, since 1 January 2026, restaurant meals (not drinks). | CG | research notes only (no saved Growth record): PCT19,PCT7 | RL+V |
| D175 | P0 | `IT.rules[5] Flat-rate taxpayers` | Businesses in the regime forfettario charge no VAT, state this on the invoice, and usually owe the €2 stamp duty. | CG | No Growth record | RL+V |
| D176 | P0 | `NL.rules[3] Rates` | 21% standard; 9% for food, non-alcoholic drinks, medicines, books and some services; 0% for exports and intra-Communi… | CG | research notes only (no saved Growth record): PCT21,PCT9,PCT0 | RL+V |
| D177 | P0 | `DE.sectorNotes.hospitality.all[0]` | The sample uses items taxed at 19%. Accommodation and restaurant meals are taxed at 7%; drinks at 19%. An invoice wit… | CG | research notes only (no saved Growth record): PCT19,PCT7 | RL+V |
| D178 | P0 | `DE.sectorNotes.retail.b2b[0]` | Purchases up to €250 including VAT can be documented with a small-value invoice or receipt, which is outside the e-in… | CG | research notes only (no saved Growth record): AMT250 | RL+V |
| D179 | P0 | `DE.sectorNotes.wholesale.b2b[0]` | Wholesale invoices are almost always above €250, so they fall under the e-invoicing phase-in in full. | CG | research notes only (no saved Growth record): AMT250 | RL+V |
| D180 | P0 | `ES.sectorNotes.airlines.all[0]` | Domestic passenger transport is taxed at 10%. | CG | research notes only (no saved Growth record): PCT10 | RL+V |
| D181 | P0 | `ES.sectorNotes.construction.b2c[0]` | Renovation of private homes can qualify for the 10% rate when the conditions on materials are met. | CG | research notes only (no saved Growth record): PCT10 | RL+V |
| D182 | P0 | `ES.sectorNotes.ecommerce.b2c[0]` | Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT. | CG | research notes only (no saved Growth record): AMT400 | RL+V |
| D183 | P0 | `ES.sectorNotes.hospitality.all[0]` | The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplified invoices… | CG | research notes only (no saved Growth record): AMT3000,PCT21,PCT10 | RL+V |
| D184 | P0 | `ES.sectorNotes.retail.b2c[0]` | Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including VAT. Many… | CG | research notes only (no saved Growth record): AMT3000 | RL+V |
| D185 | P0 | `IT.sectorNotes.airlines.all[0]` | Passenger transport is taxed at 10% (Table A Part III no. 127-novies). | CG | research notes only (no saved Growth record): PCT10 | RL+V |
| D186 | P0 | `IT.sectorNotes.airlines.all[1]` | The Italian part of an international flight is not taxable (art. 9 DPR 633/1972). | CG | research notes only (no saved Growth record): overlap 0.50 | RL+V |
| D187 | P0 | `IT.sectorNotes.construction.b2c[0]` | Renovation of homes often qualifies for the 10% rate. | CG | research notes only (no saved Growth record): PCT10 | RL+V |
| D188 | P0 | `NL.sectorNotes.airlines.all[0]` | Domestic passenger air transport is taxed at 21%. | CG | research notes only (no saved Growth record): PCT21 | RL+V |
| D189 | P0 | `NL.sectorNotes.airlines.all[1]` | VAT at 0% applies to passenger transport by air when the place of departure or the destination is outside the Netherl… | CG | research notes only (no saved Growth record): PCT0 | RL+V |
| D190 | P0 | `NL.sectorNotes.construction.b2c[0]` | Painting, plastering and insulating homes older than two years is taxed at 9% on the labour. | CG | research notes only (no saved Growth record): PCT9 | RL+V |
| D191 | P0 | `NL.sectorNotes.hospitality.all[0]` | The sample uses items taxed at 21%. Food and non-alcoholic drinks are taxed at 9%; lodging has been at 21% since 1 Ja… | CG | research notes only (no saved Growth record): PCT21,PCT9 | RL+V |
| D192 | P0 | `ES.airline` | {"domesticRate":10,"domesticBasis":"Domestic passenger transport: 10%","international":"Passenger transport by air fr… | CG | research notes only (no saved Growth record): PCT10 | RL+V |
| D193 | P0 | `NL.airline` | {"domesticRate":21,"domesticBasis":"Domestic passenger air transport: 21%","international":"VAT at 0% applies to pass… | CG | research notes only (no saved Growth record): PCT21,PCT0 | RL+V |
| D194 | P1 | `legal.dk.einvoice` | DK einvoice: Bookkeeping Act: digital standard bookkeeping systems must support sending and receiving e-invoices; a P… | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | V |
| D195 | P1 | `legal.ie.einvoice` | IE einvoice: s. 66(2A) (controls on authenticity of origin, integrity of content, audit trail) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | V |
| D196 | P1 | `legal.mt.reverse` | MT reverse: Twelfth Schedule: the invoice carries the words "Reverse Charge" | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | V |
| D197 | P1 | `legal.se.smallbiz` | SE smallbiz: 18 kap. (exemption for small businesses; threshold not cleared) | LIB·LC | checked 2026-11-18, no saved Growth record (national-law batches 2-3) | V |
| D198 | P1 | `oss.js RETURN_Q` | Quarterly OSS returns due 30 Apr, 31 Jul, 31 Oct, 31 Jan; no move for weekends | OSS | research-oss-ioss.md is unverified; GV1 refers to an earlier OSS verification that is not saved | V |
| D199 | P1 | `oss.js PORTALS (24)` | 24 tax-authority OSS portal addresses ("as found in search results, not opened") | OSS | No verification record; BG, RO, SI missing | V |
| D200 | P1 | `products.js CELLS (29 cells)` | 29 reduced/standard rate cells for 8 product categories in NL, DE, ES, IT (code comment: "cleared cells") | INV | No Growth record for any cell (rounds 3-5 research only) | V |
| D201 | P1 | `engine.js 133-151 (17 field codes)` | EN 16931 codes BT-1, BT-2, BT-72, BT-27/BG-5, BT-31, BT-44/BG-8, BT-48, BT-129/153, BT-146, BT-119/152, BT-116, BT-11… | INV | Never in a verification doc (glossary clears only the BT concept) | V |
| D202 | P1 | `engine.js 76-78` | IT cross-border via SdI with code XXXXXXX; PL intra-EU via KSeF; FR cross-border under e-reporting | CG | No Growth record | V |

### 2.2 Class C: professional-firm or vendor/news sources only (310 rows)

| # | Pri | Item (where) | Text as shown (shortened) | Shows on | Record gap | Action (owner) |
|---|---|---|---|---|---|---|
| C1 | P0 | `BE.b2g.status` | Belgium B2G status: mandatory — E-invoicing to public bodies is mandatory for all suppliers (fully phased in by March… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C2 | P0 | `BG.b2g.status` | Bulgaria B2G status: voluntary — Public bodies must be able to receive e-invoices, but suppliers are not generally ob… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C3 | P0 | `CZ.b2g.status` | Czechia B2G status: voluntary — Public bodies must be able to receive e-invoices, but suppliers are not generally obl… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C4 | P0 | `FR.b2c.status` | France B2C status: phased — No e-invoice goes to the consumer, but B2C sales fall under e-reporting on the same timet… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C5 | P0 | `FR.b2g.status` | France B2G status: mandatory — E-invoicing to public bodies has been mandatory for all suppliers since 2020. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C6 | P0 | `GR.b2g.status` | Greece B2G status: mandatory — E-invoicing to public bodies is mandatory, phased in between 2023 and 2025. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C7 | P0 | `HR.b2g.status` | Croatia B2G status: mandatory — E-invoicing to public bodies has been mandatory since 1 July 2019. | TBL·MS·CG | not in any team record: 2019-07-01; profile still lists professional/vendor sources | V+PL |
| C8 | P0 | `HU.b2g.status` | Hungary B2G status: voluntary — Public bodies must be able to receive e-invoices, but suppliers are not generally obl… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C9 | P0 | `IE.b2g.status` | Ireland B2G status: voluntary — Public bodies must be able to receive e-invoices, but suppliers are not generally obl… | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C10 | P0 | `LT.b2g.status` | Lithuania B2G status: mandatory — E-invoicing to public bodies has been mandatory since 1 July 2017; since 1 July 202… | TBL·MS·CG | not in any team record: 2017-07-01,2024-07-01; profile still lists professional/vendor sources | V+PL |
| C11 | P0 | `LU.b2g.status` | Luxembourg B2G status: mandatory — E-invoicing to public bodies has been mandatory for all suppliers since 18 March 2… | TBL·MS·CG | not in any team record: 2023-03-18; profile still lists professional/vendor sources | V+PL |
| C12 | P0 | `PL.b2c.status` | Poland B2C status: voluntary — Sales to consumers are outside the KSeF mandate; using KSeF for them is optional. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C13 | P0 | `PL.b2g.status` | Poland B2G status: mandatory — Invoices to public bodies follow the KSeF mandate. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C14 | P0 | `PT.b2b.status` | Portugal B2B status: voluntary — No structured e-invoicing mandate for B2B, but every invoice must come from certifie… | MAP·TBL·MS·CG | No verification of "no B2B mandate; certified software, ATCUD, QR"; profile still cites fiscal-requirements.com and groupseres | V+PL |
| C15 | P0 | `SE.b2g.status` | Sweden B2G status: mandatory — E-invoicing to public bodies has been mandatory since 1 April 2019. | TBL·MS·CG | not in any team record: 2019-04-01; profile still lists professional/vendor sources | V+PL |
| C16 | P1 | `BE.b2c.status` | Belgium B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C17 | P1 | `BG.b2c.status` | Bulgaria B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C18 | P1 | `DE.b2c.status` | Germany B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C19 | P1 | `DK.b2c.status` | Denmark B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C20 | P1 | `EE.b2c.status` | Estonia B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C21 | P1 | `ES.b2c.status` | Spain B2C status: voluntary — No e-invoicing mandate for sales to consumers; RD 238/2026 covers only B2B. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C22 | P1 | `GR.b2c.status` | Greece B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C23 | P1 | `HR.b2c.status` | Croatia B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C24 | P1 | `HU.b2c.status` | Hungary B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C25 | P1 | `IE.b2c.status` | Ireland B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C26 | P1 | `LT.b2c.status` | Lithuania B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C27 | P1 | `LU.b2c.status` | Luxembourg B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C28 | P1 | `LV.b2c.status` | Latvia B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C29 | P1 | `NL.b2c.status` | Netherlands B2C status: voluntary — No e-invoicing mandate for sales to consumers, now or under the 2030 plan. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C30 | P1 | `PT.b2c.status` | Portugal B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C31 | P1 | `SE.b2c.status` | Sweden B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C32 | P1 | `SI.b2c.status` | Slovenia B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C33 | P1 | `SK.b2c.status` | Slovakia B2C status: voluntary — No e-invoicing mandate for sales to consumers. | TBL·MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C34 | P1 | `BE.timeline[0]` | Mar 2024: B2G e-invoicing mandatory for all suppliers. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C35 | P1 | `BE.timeline[2]` | 2028 (planned): Near real-time e-reporting. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C36 | P1 | `BG.timeline[0]` | 2026–2029: SAF-T reporting phased in. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C37 | P1 | `BG.timeline[1]` | 2028 (bill): Mandatory B2B and B2G e-invoicing under the draft VAT Act amendment. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C38 | P1 | `DE.timeline[2]` | 31 Dec 2026: End of the general transition period for paper and PDF invoices. | MS·CG·SITE | not in any team record: 2026-12-31; profile still lists professional/vendor sources | V+PL |
| C39 | P1 | `DK.timeline[0]` | 2005: B2G e-invoicing mandatory. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C40 | P1 | `DK.timeline[1]` | 2024–2026: Digital bookkeeping requirements phased in. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C41 | P1 | `FR.timeline[0]` | 2020: B2G e-invoicing through Chorus Pro mandatory for all suppliers. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C42 | P1 | `GR.timeline[0]` | 2023–2025: B2G e-invoicing phased in. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C43 | P1 | `HR.timeline[0]` | 1 Jul 2019: B2G e-invoicing mandatory. | MS·CG·SITE | not in any team record: 2019-07-01; profile still lists professional/vendor sources | V+PL |
| C44 | P1 | `HU.timeline[0]` | 1 Jul 2018: Real-time invoice reporting starts. | MS·CG·SITE | not in any team record: 2018-07-01; profile still lists professional/vendor sources | V+PL |
| C45 | P1 | `HU.timeline[1]` | 4 Jan 2021: Reporting extended to all invoices, including B2C. | MS·CG·SITE | not in any team record: 2021-01-04; profile still lists professional/vendor sources | V+PL |
| C46 | P1 | `HU.timeline[2]` | Jul 2025: E-invoicing mandatory for energy supplies to business customers. | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C47 | P1 | `IT.timeline[0]` | 6 Jun 2014: E-invoicing mandatory for suppliers to ministries, tax agencies and social security bodies. | MS·CG·SITE | not in any team record: 2014-06-06; profile still lists professional/vendor sources | V+PL |
| C48 | P1 | `IT.timeline[3]` | 1 Jul 2022: Cross-border transaction data reported through SdI; first group of flat-rate taxpayers brought in. | MS·CG·SITE | not in any team record: 2022-07-01; profile still lists professional/vendor sources | V+PL |
| C49 | P1 | `LT.timeline[0]` | 1 Jul 2017: B2G e-invoicing mandatory. | MS·CG·SITE | not in any team record: 2017-07-01; profile still lists professional/vendor sources | V+PL |
| C50 | P1 | `LT.timeline[1]` | 1 Jul 2024: SABIS replaces the earlier eSąskaita platform for B2G. | MS·CG·SITE | not in any team record: 2024-07-01; profile still lists professional/vendor sources | V+PL |
| C51 | P1 | `LU.timeline[0]` | 18 Mar 2023: B2G e-invoicing mandatory for all suppliers. | MS·CG·SITE | not in any team record: 2023-03-18; profile still lists professional/vendor sources | V+PL |
| C52 | P1 | `NL.timeline[4]` | Mid 2027: Bill to the Tweede Kamer (planned). | MS·CG·SITE | no record; profile still lists professional/vendor sources | V+PL |
| C53 | P1 | `PT.timeline[1]` | 1 Jan 2023: ATCUD and QR code mandatory on all invoices. | MS·CG·SITE | not in any team record: 2023-01-01; profile still lists professional/vendor sources | V+PL |
| C54 | P1 | `SE.timeline[0]` | 1 Apr 2019: B2G e-invoicing mandatory. | MS·CG·SITE | not in any team record: 2019-04-01; profile still lists professional/vendor sources | V+PL |
| C55 | P1 | `SI.timeline[0]` | 1 Jan 2015: B2G e-invoicing mandatory. | MS·CG·SITE | not in any team record: 2015-01-01; profile still lists professional/vendor sources | V+PL |
| C56 | P1 | `DK.changes[0]` | 2026-09-29: Order 811/2026 took effect. From 1 March 2027 bookkeeping-system providers register their customers for e… | NEW·MS | not in any team record: 2027-03-01,2026-09-29; profile still lists professional/vendor sources | V+PL |
| C57 | P1 | `PL.changes[1]` | 2026-09-16: The Ministry of Finance announced a deferral of penalties for KSeF errors until 31 December 2027. Not yet… | NEW·MS | not in any team record: 2027-12-31,2026-09-16; profile still lists professional/vendor sources | V+PL |
| C58 | P1 | `CZ.simplified` | A simplified tax document is allowed up to CZK 10,000 including VAT. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C59 | P1 | `DK.simplified` | A simplified invoice is allowed up to DKK 3,000 for sales mainly to consumers. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C60 | P1 | `PL.simplified` | A simplified invoice is allowed up to PLN 450 (or €100) including VAT. | MS·CG | not in any team record: AMT450,AMT100; profile still lists professional/vendor sources | V+PL |
| C61 | P1 | `SE.simplified` | A simplified invoice is allowed up to SEK 4,000 including VAT. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C62 | P1 | `SI.simplified` | A simplified invoice is allowed (article 83 of the VAT Act); the limit has not been checked. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C63 | P1 | `BE.b2b.details[2]` | Not covered: supplies exempt under Article 44 of the VAT Code and businesses in bankruptcy. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C64 | P1 | `BE.b2b.details[3]` | Penalties were not applied until 31 March 2026. | MS·CG | not in any team record: 2026-03-31; profile still lists professional/vendor sources | V+PL |
| C65 | P1 | `BE.b2g.details[0]` | Contracts below €3,000 excluding VAT are exempt at federal level. | MS·CG | not in any team record: AMT3000; profile still lists professional/vendor sources | V+PL |
| C66 | P1 | `BG.b2b.details[2]` | SAF-T reporting is being phased in between 2026 and 2029, starting with large businesses. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C67 | P1 | `BG.b2b.details[3]` | Bulgaria adopted the euro on 1 January 2026. | MS·CG | not in any team record: 2026-01-01; profile still lists professional/vendor sources | V+PL |
| C68 | P1 | `BG.b2b.details[4]` | The European Commission's country factsheet gives a later timeline: legislation targeted by the end of 2026 and the n… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C69 | P1 | `BG.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C70 | P1 | `CY.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C71 | P1 | `CZ.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C72 | P1 | `DE.b2b.details[0]` | Applies to supplies between businesses established in Germany (section 14 UStG). Since 2025 an “e-invoice” means a st… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C73 | P1 | `DE.b2b.details[1]` | Until 31 December 2026 any supplier may still issue paper invoices, or a PDF if the customer agrees. | MS·CG | not in any team record: 2026-12-31; profile still lists professional/vendor sources | V+PL |
| C74 | P1 | `DK.b2b.details[1]` | Order 811/2026 took effect on 29 September 2026. From 1 March 2027 bookkeeping-system providers must register their c… | MS·CG | not in any team record: 2026-09-29,2027-03-01; profile still lists professional/vendor sources | V+PL |
| C75 | P1 | `EE.b2b.details[1]` | The 2027 plan is a real-time VAT reporting system, planned to go live in 2027. It is not a B2B e-invoicing mandate. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C76 | P1 | `ES.b2b.details[0]` | Royal Decree 238/2026 has been in force since 20 April 2026. It covers invoices between businesses and professionals … | MS·CG | not in any team record: 2026-04-20; profile still lists professional/vendor sources | V+PL |
| C77 | P1 | `ES.b2b.details[2]` | Large businesses must attach a PDF to each e-invoice for 12 months (transitional provision 2 of Royal Decree 238/2026). | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C78 | P1 | `ES.b2b.details[5]` | Until then, a paper or PDF invoice meeting the Invoicing Regulation (RD 1619/2012) is valid; an e-invoice needs the r… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C79 | P1 | `FI.b2b.details[2]` | The State Treasury consulted in February and March 2026 on options including a general mandate; no bill has followed. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C80 | P1 | `HR.b2c.details[0]` | Sales to consumers are covered by fiscalization of receipts, which since 2026 applies to all payment methods. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C81 | P1 | `HU.b2b.details[0]` | Invoicing software sends the invoice data to the NAV Online Számla system immediately on issue. This has applied to B… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C82 | P1 | `HU.b2b.details[2]` | E-invoicing is mandatory only for electricity and natural gas supplies to business customers, since July 2025. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C83 | P1 | `HU.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C84 | P1 | `IE.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C85 | P1 | `IT.b2b.details[2]` | SdI returns a delivery receipt, a failed-delivery notice or a rejection. A rejected invoice must be corrected and res… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C86 | P1 | `LU.b2g.details[0]` | Phased in by company size from May 2022. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C87 | P1 | `LV.b2b.details[0]` | Parliament postponed the start from 2026 to 2028 in June 2025. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C88 | P1 | `MT.b2g.details[0]` | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual authorities or c… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C89 | P1 | `NL.b2b.details[0]` | Today a paper or PDF invoice that meets the Dutch invoice requirements (Article 35a Wet OB 1968) is valid. Sending an… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C90 | P1 | `PL.b2b.details[6]` | Invoices from cash registers are allowed until the end of 2026 and not from 2027. | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C91 | P1 | `PT.b2b.details[1]` | A PDF counts as an e-invoice until 31 December 2026. From 1 January 2027 a PDF invoice needs a qualified electronic s… | MS·CG | not in any team record: 2026-12-31,2027-01-01,2027-12-31; profile still lists professional/vendor sources | V+PL |
| C92 | P1 | `RO.b2c.details[0]` | Law 88/2026, in force since 1 June 2026, made this optional again for individuals identified by personal number (CNP)… | MS·CG | not in any team record: 2026-06-01; profile still lists professional/vendor sources | V+PL |
| C93 | P1 | `SE.b2b.details[0]` | The inquiry (Dir. 2026:9) reports by 30 November 2027. | MS·CG | not in any team record: 2027-11-30; profile still lists professional/vendor sources | V+PL |
| C94 | P1 | `SK.b2b.details[0]` | Act 385/2025 obliges all Slovak VAT payers, including fixed establishments and sole traders, to issue and receive e-i… | MS·CG | no record; profile still lists professional/vendor sources | V+PL |
| C95 | P1 | `ES.national[1]` | DIR3 codes of the administration (Facturae AdministrativeCentres; basis Law 25/2013; Facturae): Accounting office, ma… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C96 | P1 | `FR.national[0]` | Supplier and customer SIREN (BT-30 / BT-47; basis Art. 242 nonies A, annex II CGI): Used to route the invoice through… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C97 | P1 | `FR.national[1]` | Nature of the transaction (BT-22 (note); basis Art. 242 nonies A, annex II CGI): Goods, services, or both. | INV | no record; profile still lists professional/vendor sources | V+PL |
| C98 | P1 | `IT.national[3]` | Tender and project codes (CodiceCIG / CodiceCUP; basis Law 136/2010; FatturaPA): The CIG is required unless Law 136/2… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C99 | P1 | `IT.national[4]` | VAT due date code (EsigibilitaIVA; basis Art. 17-ter DPR 633/1972): I for immediate, D for deferred, S for split paym… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C100 | P1 | `IT.national[6]` | Supplier’s business register details (IscrizioneREA; basis Art. 2250 Civil Code; FatturaPA): Mandatory for companies … | INV | no record; profile still lists professional/vendor sources | V+PL |
| C101 | P1 | `NL.national[0]` | Supplier’s KvK number (BT-30; basis Handelsregisterwet 2007; NLCIUS): The Chamber of Commerce number must appear on a… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C102 | P1 | `PT.national[0]` | ATCUD code and QR code (—; basis Decree-Law 28/2019): Mandatory on every invoice, paper or electronic, since 2023. | INV | no record; profile still lists professional/vendor sources | V+PL |
| C103 | P1 | `PT.national[1]` | Software certification statement (—; basis Ordinance 363/2010): Shows the certified billing software and the document… | INV | no record; profile still lists professional/vendor sources | V+PL |
| C104 | P1 | `DE.rules[6] Retention` | Keep invoices for 8 years. An e-invoice must be stored in its original structured form. Consumers must keep invoices … | CG | no record; profile still lists professional/vendor sources | V+PL |
| C105 | P1 | `ES.rules[1] Deadline` | Issue the invoice at the time of supply. Where the customer is a business, it may be issued by the 15th day of the mo… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C106 | P1 | `ES.rules[3] Rates` | 21% standard; 10% for hospitality, passenger transport and most food; 4% for basic foodstuffs, books and medicines. | CG | not in any team record: PCT21,PCT10,PCT4; profile still lists professional/vendor sources | V+PL |
| C107 | P1 | `ES.rules[4] Equivalence surcharge` | Suppliers selling to sole-trader retailers under the recargo de equivalencia add a surcharge (5.2% on 21% goods) and … | CG | not in any team record: PCT5.2,PCT21; profile still lists professional/vendor sources | V+PL |
| C108 | P1 | `ES.rules[6] SII` | Businesses with turnover above €6 million, VAT groups and monthly-refund taxpayers report invoice records to the tax … | CG | not in any team record: AMT6m; profile still lists professional/vendor sources | V+PL |
| C109 | P1 | `ES.rules[7] Retention` | Keep invoices for 4 years for tax purposes; the Commercial Code requires 6 years for accounting records. Capital good… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C110 | P1 | `IT.rules[1] Deadline` | Send an immediate invoice to SdI within 12 days of the supply. A deferred invoice covering a month’s deliveries, back… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C111 | P1 | `IT.rules[3] Rates` | 22% standard; 10% for hospitality, restaurants and some food and building work; 5% and 4% for basic foodstuffs, books… | CG | not in any team record: PCT22,PCT10,PCT5,PCT4; profile still lists professional/vendor sources | V+PL |
| C112 | P1 | `IT.rules[6] Retention` | Keep invoices for 10 years. E-invoices must be kept in compliant digital preservation; the tax agency offers a free s… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C113 | P1 | `NL.rules[1] Deadline` | Issue the invoice no later than the 15th day of the month after the month of supply. [law: Art. 34g Wet OB 1968] | CG | no record; profile still lists professional/vendor sources | V+PL |
| C114 | P1 | `NL.rules[5] Retention` | Keep invoices for 7 years, or 10 years where they relate to immovable property. [law: Art. 52 General Tax Act (AWR)] | CG | no record; profile still lists professional/vendor sources | V+PL |
| C115 | P1 | `NL.rules[6] E-invoice or PDF` | Under current Dutch law any electronic format counts if the buyer accepts it. From 2030 only a structured EN 16931 fi… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C116 | P1 | `DE.sectorNotes.construction.b2c[0]` | Work on real property must be invoiced to consumers within six months, and the invoice must state that the customer h… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C117 | P1 | `ES.sectorNotes.construction.b2b[0]` | Construction and renovation work supplied to a developer or main contractor falls under the reverse charge (Article 8… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C118 | P1 | `IT.sectorNotes.construction.b2b[0]` | Subcontracting in the building sector, and installation, completion, cleaning and demolition work on buildings, fall … | CG | no record; profile still lists professional/vendor sources | V+PL |
| C119 | P1 | `IT.sectorNotes.hospitality.all[0]` | The sample uses items taxed at 22%. Hotel accommodation and restaurant services are taxed at 10%. | CG | not in any team record: PCT22,PCT10; profile still lists professional/vendor sources | V+PL |
| C120 | P1 | `NL.sectorNotes.retail.b2b[0]` | A business customer buying in a shop is entitled to a full invoice. Up to €100 including VAT a simplified invoice or … | CG | not in any team record: AMT100; profile still lists professional/vendor sources | V+PL |
| C121 | P1 | `NL.sectorNotes.retail.b2c[0]` | Shops selling to consumers normally issue a till receipt. If a consumer asks for an invoice you may give one, and up … | CG | not in any team record: AMT100; profile still lists professional/vendor sources | V+PL |
| C122 | P1 | `IT.reqNotes.issueDate` | The date field must show the date of the supply. An immediate invoice can then be sent to SdI within 12 days of that … | INV | no record; profile still lists professional/vendor sources | V+PL |
| C123 | P1 | `IT.airline` | {"domesticRate":10,"domesticBasis":"Table A Part III no. 127-novies","international":"The Italian part of an internat… | CG | no record; profile still lists professional/vendor sources | V+PL |
| C124 | P2 | `AT.b2b.details[0]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C125 | P2 | `AT.b2g.details[0]` | Invoices are submitted through the federal e-invoicing portal (e-Rechnung.gv.at) or Peppol. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C126 | P2 | `AT.b2g.details[1]` | The order reference given by the authority must be quoted; an invoice without it is rejected. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C127 | P2 | `BE.b2b.details[0]` | Applies between VAT taxable persons established in Belgium. Businesses VAT-registered in Belgium without an establish… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C128 | P2 | `BE.b2b.details[1]` | Peppol BIS Billing 3.0 over Peppol is the default; another EN 16931 format is allowed only if both parties agree. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C129 | P2 | `BE.b2c.details[0]` | Retailers generally need not issue an invoice to private individuals, with exceptions such as vehicles and building w… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C130 | P2 | `BG.b2b.details[1]` | Paper and electronic invoices are valid; an e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C131 | P2 | `BG.b2c.details[0]` | Retail sales are recorded on fiscal cash registers connected to the revenue agency. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C132 | P2 | `CY.b2b.details[0]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C133 | P2 | `CZ.b2b.details[0]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance; the local ISDOC format is widely used. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C134 | P2 | `CZ.b2b.details[1]` | Invoice data is reported monthly in the VAT control statement. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C135 | P2 | `DE.b2b.details[5]` | No platform or network is prescribed. Email, a portal or Peppol are all acceptable, and the customer’s consent is not… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C136 | P2 | `DE.b2c.details[0]` | There is no general obligation to invoice a private individual. The exception is work on real property (for example b… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C137 | P2 | `DE.b2c.details[1]` | An invoice to a consumer may be on paper, or electronic if the consumer agrees. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C138 | P2 | `DE.b2g.details[1]` | The invoice must be an XRechnung (or another EN 16931 format meeting the same requirements) and must quote the author… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C139 | P2 | `DE.b2g.details[2]` | Several states also oblige suppliers to e-invoice; others only require their authorities to accept e-invoices. Check … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C140 | P2 | `DK.b2b.details[0]` | Businesses must use a registered digital bookkeeping system able to handle e-invoices in OIOUBL and Peppol BIS. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C141 | P2 | `DK.b2g.details[0]` | The public buyer is identified by its EAN/GLN location number. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C142 | P2 | `EE.b2b.details[0]` | If the customer is entered in the business register as an e-invoice recipient, the supplier must send an EN 16931 e-i… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C143 | P2 | `ES.b2b.details[3]` | Invoices can be exchanged through private e-invoicing platforms or the free public solution run by the tax agency. Pl… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C144 | P2 | `ES.b2b.details[4]` | The recipient must report the invoice status, including acceptance or rejection and full payment with its date. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C145 | P2 | `ES.b2c.details[0]` | Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C146 | P2 | `ES.b2g.details[1]` | The invoice must be in Facturae format with an electronic signature and is submitted through an entry point such as F… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C147 | P2 | `ES.b2g.details[2]` | The invoice must carry the three DIR3 codes that identify the receiving administration. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C148 | P2 | `FI.b2b.details[1]` | In practice most Finnish B2B invoicing is already electronic, sent through banks and e-invoice operators. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C149 | P2 | `FR.b2b.details[2]` | Invoices are exchanged through an approved platform (Plateforme Agréée), not directly between the parties. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C150 | P2 | `FR.b2b.details[3]` | New mandatory mentions: customer SIREN, delivery address if different from the billing address, nature of the transac… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C151 | P2 | `FR.b2c.details[0]` | Transaction and payment data for B2C sales are reported to the tax authority through an approved platform. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C152 | P2 | `FR.b2g.details[0]` | The public body’s SIRET and, where it asks for them, the service code and commitment number must be quoted. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C153 | P2 | `GR.b2b.details[1]` | Invoices are issued through a certified e-invoicing provider or the tax authority’s free applications (timologio or m… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C154 | P2 | `GR.b2b.details[2]` | The mandate also covers B2B sales to customers outside the EU. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C155 | P2 | `GR.b2c.details[0]` | Retail receipts are issued from fiscal devices connected to myDATA. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C156 | P2 | `HR.b2b.details[1]` | Invoices are exchanged through information intermediaries or the tax administration’s free application, and the data … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C157 | P2 | `HR.b2b.details[2]` | Every invoice line needs a product classification code (KPD). | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C158 | P2 | `HU.b2b.details[1]` | The invoice itself may be on paper or electronic; an e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C159 | P2 | `HU.b2c.details[0]` | Invoices to consumers are also reported to NAV Online Számla. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C160 | P2 | `IT.b2b.details[1]` | The invoice must be an XML file in FatturaPA format. SdI checks it and delivers it to the customer. An invoice that h… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C161 | P2 | `IT.b2b.details[4]` | A PDF or paper copy can be given to the customer as a courtesy, but only the XML is the invoice. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C162 | P2 | `IT.b2c.details[0]` | Retailers and similar businesses need not invoice consumers unless the customer asks at the time of sale. They issue … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C163 | P2 | `IT.b2c.details[1]` | For a consumer, use recipient code 0000000 and the customer’s tax code (codice fiscale). The consumer finds the invoi… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C164 | P2 | `IT.b2g.details[0]` | A public body cannot accept or pay an invoice that did not arrive through SdI. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C165 | P2 | `IT.b2g.details[1]` | The invoice must carry the six-character office code (Codice Univoco Ufficio) and, for public contracts, the CIG and … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C166 | P2 | `IT.b2g.details[2]` | Most supplies to public bodies fall under split payment: the VAT is shown on the invoice but paid by the public body … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C167 | P2 | `LT.b2b.details[0]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C168 | P2 | `LT.b2b.details[1]` | Registers of issued and received invoices are reported monthly to the tax authority (i.SAF). | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C169 | P2 | `LV.b2b.details[1]` | E-invoice data will also be reported to the State Revenue Service. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C170 | P2 | `MT.b2b.details[0]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C171 | P2 | `NL.b2b.details[3]` | The mandate is expected to run over the Peppol network. If you e-invoice voluntarily now, use NLCIUS (SI-UBL 2.0) or … | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C172 | P2 | `NL.b2c.details[0]` | A business generally has no obligation to issue a VAT invoice to a private individual; a till receipt is enough. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C173 | P2 | `NL.b2c.details[1]` | An invoice to a private individual is required for distance sales that are not reported under the One Stop Shop and f… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C174 | P2 | `NL.b2g.details[1]` | The invoice must follow NLCIUS, the Dutch application of EN 16931. A PDF is not an e-invoice. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C175 | P2 | `NL.b2g.details[2]` | The public buyer is identified by its OIN (organisation identification number). | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C176 | P2 | `PL.b2b.details[0]` | The invoice is issued when KSeF accepts it and assigns its number. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C177 | P2 | `PL.b2b.details[1]` | Covers invoices issued under Polish rules, including exports and intra-EU supplies. Foreign businesses without a fixe… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C178 | P2 | `PL.b2b.details[2]` | An invoice shared outside KSeF must carry the KSeF QR code. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C179 | P2 | `PL.b2c.details[0]` | Retail sales are recorded on a fiscal cash register; an invoice is issued on request. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C180 | P2 | `PT.b2b.details[0]` | Invoices must be issued by billing software certified by the tax authority, and billing data is reported monthly (SAF… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C181 | P2 | `PT.b2c.details[0]` | Receipts and invoices to consumers also need the ATCUD and QR code. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C182 | P2 | `RO.b2c.details[1]` | Retail sales documented only with a till receipt are not affected. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C183 | P2 | `SE.b2b.details[1]` | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C184 | P2 | `SE.b2g.details[0]` | Applies to all public procurement contracts entered into from that date. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C185 | P2 | `SK.b2b.details[1]` | Invoices travel over a Peppol-based network through certified delivery service providers. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C186 | P2 | `SK.b2b.details[3]` | Until then paper and PDF invoices remain valid. | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C187 | P2 | `SK.b2c.details[0]` | Retail sales are recorded in the online cash register system (eKasa). | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C188 | P2 | `AT.national[0]` | Order reference of the federal body (BT-13; basis Federal e-invoicing rules): Mandatory on invoices to federal bodies. | INV | no record; profile still lists professional/vendor sources | VB |
| C189 | P2 | `BE.national[0]` | Enterprise number (KBO/BCE) (BT-30; basis Peppol BIS): Identifies the parties on Peppol (scheme 0208). | INV | no record; profile still lists professional/vendor sources | VB |
| C190 | P2 | `BE.national[1]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C191 | P2 | `DE.national[0]` | Buyer reference (Leitweg-ID) (BT-10; basis XRechnung): Mandatory in XRechnung. Public authorities give their Leitweg-… | INV | no record; profile still lists professional/vendor sources | VB |
| C192 | P2 | `DE.national[1]` | Buyer reference (BT-10; basis XRechnung): Mandatory in XRechnung; between businesses any agreed reference can be used… | INV | no record; profile still lists professional/vendor sources | VB |
| C193 | P2 | `DE.national[2]` | Supplier contact: name, telephone and email (BG-6 (BT-41 to BT-43); basis XRechnung): All three are mandatory in XRec… | INV | no record; profile still lists professional/vendor sources | VB |
| C194 | P2 | `DK.national[0]` | Public buyer’s EAN/GLN number (BT-49; basis NemHandel): Routes the invoice to the right public body. | INV | no record; profile still lists professional/vendor sources | VB |
| C195 | P2 | `EE.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C196 | P2 | `FI.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C197 | P2 | `GR.national[0]` | myDATA registration number (MARK), unique ID and QR code (myDATA; basis myDATA (AADE)): Assigned when the invoice dat… | INV | no record; profile still lists professional/vendor sources | VB |
| C198 | P2 | `HR.national[0]` | Product classification code (KPD) on each line (BT-158; basis Fiscalization Act (NN 89/25)): Mandatory on every line … | INV | no record; profile still lists professional/vendor sources | VB |
| C199 | P2 | `HU.national[0]` | Customer’s Hungarian tax number (BT-48; basis Hungarian VAT Act): Mandatory on every invoice to a Hungarian business,… | INV | no record; profile still lists professional/vendor sources | VB |
| C200 | P2 | `IT.national[0]` | Recipient code or certified email address (CodiceDestinatario / PECDestinatario; basis FatturaPA): The seven-characte… | INV | no record; profile still lists professional/vendor sources | VB |
| C201 | P2 | `IT.national[1]` | Recipient code and customer’s tax code (CodiceDestinatario / CodiceFiscale; basis FatturaPA): For consumers the recip… | INV | no record; profile still lists professional/vendor sources | VB |
| C202 | P2 | `IT.national[2]` | Office code of the public body (CodiceDestinatario (6 characters); basis FatturaPA): The Codice Univoco Ufficio from … | INV | no record; profile still lists professional/vendor sources | VB |
| C203 | P2 | `IT.national[5]` | Supplier’s tax regime (RegimeFiscale; basis FatturaPA): Mandatory code; for example RF19 for flat-rate taxpayers. | INV | no record; profile still lists professional/vendor sources | VB |
| C204 | P2 | `LT.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C205 | P2 | `LU.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C206 | P2 | `LV.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C207 | P2 | `NL.national[1]` | Customer’s KvK number (BT-47; basis NLCIUS): Required in NLCIUS when both supplier and customer are Dutch. | INV | no record; profile still lists professional/vendor sources | VB |
| C208 | P2 | `NL.national[2]` | Public buyer’s OIN (BT-47; basis NLCIUS): Identifies the government body (scheme 0190) and is used to route the invoice. | INV | no record; profile still lists professional/vendor sources | VB |
| C209 | P2 | `NL.national[3]` | Buyer reference or order number (BT-10 / BT-13; basis NLCIUS / Peppol BIS): One of the two must be present. Governmen… | INV | no record; profile still lists professional/vendor sources | VB |
| C210 | P2 | `PL.national[0]` | KSeF number and QR code (KSeF; basis KSeF): Assigned by the system on acceptance; the QR code is needed on any copy s… | INV | no record; profile still lists professional/vendor sources | VB |
| C211 | P2 | `SE.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C212 | P2 | `SK.national[0]` | Buyer reference or order number (BT-10 / BT-13; basis Peppol BIS): One of the two must be present in a Peppol BIS inv… | INV | no record; profile still lists professional/vendor sources | VB |
| C213 | P2 | `DE.rules[0] Who must be invoiced` | An invoice is mandatory for supplies to other businesses and to legal entities. Consumers must be invoiced only for w… | CG | no record; profile still lists professional/vendor sources | VB |
| C214 | P2 | `DE.rules[1] Deadline` | Issue the invoice within six months of the supply. For intra-Community supplies and reverse-charge services to other … | CG | no record; profile still lists professional/vendor sources | VB |
| C215 | P2 | `DE.rules[2] Reverse charge wording` | Where the customer owes the VAT (section 13b UStG), charge no VAT and state “Steuerschuldnerschaft des Leistungsempfä… | CG | no record; profile still lists professional/vendor sources | VB |
| C216 | P2 | `DE.rules[4] Small businesses (section 19 UStG)` | A Kleinunternehmer charges no VAT and must note the exemption on the invoice. They may issue paper or PDF invoices bu… | CG | no record; profile still lists professional/vendor sources | VB |
| C217 | P2 | `DE.rules[5] Self-billing` | An invoice issued by the customer must be labelled “Gutschrift”. | CG | no record; profile still lists professional/vendor sources | VB |
| C218 | P2 | `DE.rules[7] E-invoice or PDF` | Only a structured EN 16931 file is an e-invoice. A ZUGFeRD file counts because of its embedded XML, which prevails ov… | CG | no record; profile still lists professional/vendor sources | VB |
| C219 | P2 | `ES.rules[0] Who must be invoiced` | Every supply must be invoiced, including sales to consumers, with limited exceptions. For consumers a simplified invo… | CG | no record; profile still lists professional/vendor sources | VB |
| C220 | P2 | `ES.rules[2] Mandatory wording` | “Inversión del sujeto pasivo” for reverse charge, “Facturación por el destinatario” for self-billing, and “Régimen es… | CG | no record; profile still lists professional/vendor sources | VB |
| C221 | P2 | `ES.rules[5] Territory` | The Canary Islands, Ceuta and Melilla are outside the VAT territory. The Basque Country and Navarre have their own in… | CG | no record; profile still lists professional/vendor sources | VB |
| C222 | P2 | `IT.rules[0] Who must be invoiced` | Every supply must be invoiced. Retailers, restaurants, hotels and similar businesses are released from this for consu… | CG | no record; profile still lists professional/vendor sources | VB |
| C223 | P2 | `IT.rules[2] Reverse charge wording` | State “inversione contabile” and use the matching Natura code (N6.x). No VAT is charged. | CG | no record; profile still lists professional/vendor sources | VB |
| C224 | P2 | `IT.rules[4] Cross-border transactions` | Invoices to foreign customers are sent to SdI with recipient code XXXXXXX. Purchases from foreign suppliers are repor… | CG | no record; profile still lists professional/vendor sources | VB |
| C225 | P2 | `NL.rules[0] Who must be invoiced` | An invoice is mandatory for supplies to other businesses and to legal entities that are not businesses. Sales to priv… | CG | no record; profile still lists professional/vendor sources | VB |
| C226 | P2 | `NL.rules[2] Reverse charge wording` | Where the VAT shifts to the customer, charge no VAT, state “btw verlegd” and include the customer’s VAT ID. | CG | no record; profile still lists professional/vendor sources | VB |
| C227 | P2 | `NL.rules[4] Small businesses scheme (KOR)` | A business using the KOR need not issue invoices. If it does, it shows no VAT and states that the small business sche… | CG | no record; profile still lists professional/vendor sources | VB |
| C228 | P2 | `DE.sectorNotes.airlines.all[0]` | Special rules apply to international air passenger transport. | CG | no record; profile still lists professional/vendor sources | VB |
| C229 | P2 | `DE.sectorNotes.construction.b2b[0]` | Construction services supplied to another construction business fall under the reverse charge of section 13b UStG: no… | CG | no record; profile still lists professional/vendor sources | VB |
| C230 | P2 | `DE.sectorNotes.ecommerce.b2c[0]` | Online sales to German consumers need no VAT invoice, though most webshops send one with the order. | CG | no record; profile still lists professional/vendor sources | VB |
| C231 | P2 | `DE.sectorNotes.retail.b2c[0]` | Shops with an electronic till must hand every customer a receipt (Belegausgabepflicht). No invoice is needed. | CG | no record; profile still lists professional/vendor sources | VB |
| C232 | P2 | `DE.sectorNotes.services.b2b[0]` | For ongoing services, state the period covered; the month of supply is sufficient as the time of supply. | CG | no record; profile still lists professional/vendor sources | VB |
| C233 | P2 | `ES.sectorNotes.airlines.all[1]` | Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting flights on… | CG | no record; profile still lists professional/vendor sources | VB |
| C234 | P2 | `ES.sectorNotes.retail.b2b[0]` | A business customer who wants to deduct the VAT needs either a full invoice or a “qualified” simplified invoice showi… | CG | no record; profile still lists professional/vendor sources | VB |
| C235 | P2 | `ES.sectorNotes.services.b2b[0]` | Professionals invoicing Spanish businesses usually also show the income tax withholding (retención de IRPF), which is… | CG | no record; profile still lists professional/vendor sources | VB |
| C236 | P2 | `ES.sectorNotes.wholesale.b2b[0]` | If the customer is a sole-trader retailer under the equivalence surcharge scheme, add the surcharge and show it as a … | CG | no record; profile still lists professional/vendor sources | VB |
| C237 | P2 | `IT.sectorNotes.ecommerce.b2c[0]` | Distance sales to Italian consumers are released from the invoice obligation unless the customer asks for one. | CG | no record; profile still lists professional/vendor sources | VB |
| C238 | P2 | `IT.sectorNotes.retail.b2b[0]` | A business customer who asks for an invoice at the time of purchase must receive an e-invoice through SdI, whatever t… | CG | no record; profile still lists professional/vendor sources | VB |
| C239 | P2 | `IT.sectorNotes.retail.b2c[0]` | Shops normally issue a till document from a telematic cash register and send the daily takings to the tax agency. The… | CG | no record; profile still lists professional/vendor sources | VB |
| C240 | P2 | `IT.sectorNotes.services.b2b[0]` | Professionals usually also show withholding tax (ritenuta d’acconto) and any pension fund contribution in dedicated b… | CG | no record; profile still lists professional/vendor sources | VB |
| C241 | P2 | `IT.sectorNotes.wholesale.b2b[0]` | Wholesalers with frequent deliveries often use a deferred invoice (document type TD24) covering the month’s delivery … | CG | no record; profile still lists professional/vendor sources | VB |
| C242 | P2 | `NL.sectorNotes.construction.b2b[0]` | Subcontracting in construction falls under the Dutch reverse-charge scheme (verleggingsregeling): the subcontractor c… | CG | no record; profile still lists professional/vendor sources | VB |
| C243 | P2 | `NL.sectorNotes.ecommerce.b2c[0]` | Online sales to Dutch consumers need no VAT invoice, though most webshops send one as an order confirmation. | CG | no record; profile still lists professional/vendor sources | VB |
| C244 | P2 | `NL.sectorNotes.services.b2b[0]` | Describe the service and the period it covers specifically enough for the customer to support its VAT deduction. | CG | no record; profile still lists professional/vendor sources | VB |
| C245 | P2 | `NL.sectorNotes.wholesale.b2b[0]` | Wholesalers must invoice every supply to a business, including cash-and-carry sales. | CG | no record; profile still lists professional/vendor sources | VB |
| C246 | P2 | `DE.reqNotes.lines` | Goods must be described by their customary trade name; a generic term such as “goods” is not enough. | INV | no record; profile still lists professional/vendor sources | VB |
| C247 | P2 | `DE.reqNotes.payment` | Payment instructions are mandatory in XRechnung. Agreed discounts for early payment (Skonto) must also be stated on t… | INV | no record; profile still lists professional/vendor sources | VB |
| C248 | P2 | `DE.reqNotes.sellerVat` | On a domestic invoice the supplier may show either its tax number (Steuernummer) or its VAT ID. | INV | no record; profile still lists professional/vendor sources | VB |
| C249 | P2 | `DE.reqNotes.supplyDate` | Germany requires the time of supply on every invoice, even when it is the same as the invoice date. Stating the calen… | INV | no record; profile still lists professional/vendor sources | VB |
| C250 | P2 | `ES.reqNotes.buyerVat` | Spain requires the recipient’s NIF on every full invoice to a business or professional. | INV | no record; profile still lists professional/vendor sources | VB |
| C251 | P2 | `ES.reqNotes.number` | Separate series are mandatory for corrective invoices and for invoices issued by the recipient or a third party. | INV | no record; profile still lists professional/vendor sources | VB |
| C252 | P2 | `ES.reqNotes.sellerVat` | On domestic invoices the Spanish tax number (NIF) is used; the ES-prefixed VAT ID is needed for intra-EU transactions. | INV | no record; profile still lists professional/vendor sources | VB |
| C253 | P2 | `IT.reqNotes.buyerVat` | Italy requires the customer’s VAT number on every B2B invoice, or the tax code (codice fiscale) for consumers and bod… | INV | no record; profile still lists professional/vendor sources | VB |
| C254 | P2 | `IT.reqNotes.payment` | In FatturaPA payment details are optional, given as payment terms and method codes (for example MP05 for a bank trans… | INV | no record; profile still lists professional/vendor sources | VB |
| C255 | P2 | `IT.reqNotes.rate` | Where no VAT is charged, the XML must give a Natura code explaining why, for example N3.2 for intra-EU supplies or N6… | INV | no record; profile still lists professional/vendor sources | VB |
| C256 | P2 | `IT.reqNotes.spec` | In FatturaPA these are FormatoTrasmissione (FPR12 or FPA12), TipoDocumento (TD01 for an invoice, TD04 for a credit no… | INV | no record; profile still lists professional/vendor sources | VB |
| C257 | P2 | `DE.airline` | {"domesticRate":null,"domesticBasis":null,"international":"Special rules apply to international air passenger transpo… | CG | no record; profile still lists professional/vendor sources | VB |
| C258 | P2 | `AT.b2b.formats` | ebInterface or Peppol BIS (voluntary) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C259 | P2 | `AT.b2g.formats` | ebInterface; Peppol BIS Billing 3.0 \| channel: Federal portal (Unternehmensserviceportal) or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C260 | P2 | `BE.b2b.formats` | Peppol BIS Billing 3.0 (EN 16931) \| channel: Peppol network | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C261 | P2 | `BE.b2g.formats` | Peppol BIS Billing 3.0 \| channel: Peppol, through the Mercurius platform | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C262 | P2 | `BG.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C263 | P2 | `CY.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C264 | P2 | `CZ.b2b.formats` | ISDOC (voluntary) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C265 | P2 | `CZ.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C266 | P2 | `DE.b2b.formats` | XRechnung (UBL or CII); ZUGFeRD 2.0.1 or later (not the MINIMUM or BASIC-WL profiles); Another EN 16931-compatible fo… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C267 | P2 | `DE.b2g.formats` | XRechnung \| channel: Federal portals ZRE or OZG-RE, or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C268 | P2 | `DK.b2b.formats` | OIOUBL 2.1 or Peppol BIS Billing 3.0 (voluntary) \| channel: NemHandel or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C269 | P2 | `DK.b2g.formats` | OIOUBL 2.1; Peppol BIS Billing 3.0 \| channel: NemHandel or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C270 | P2 | `EE.b2b.formats` | EN 16931 (UBL or CII) \| channel: E-invoice operators or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C271 | P2 | `EE.b2g.formats` | EN 16931; Estonian e-invoice standard \| channel: E-invoice operators or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C272 | P2 | `ES.b2b.formats` | UBL; UN/CEFACT CII; EDIFACT; Facturae \| channel: Private e-invoicing platforms or the public solution (which uses UBL) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C273 | P2 | `ES.b2g.formats` | Facturae 3.2.x (signed) \| channel: FACe, or the entry point of the region or municipality | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C274 | P2 | `FI.b2b.formats` | Finvoice 3.0; TEAPPSXML 3.0; Peppol BIS Billing 3.0 \| channel: Banks, e-invoice operators or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C275 | P2 | `FI.b2g.formats` | Finvoice 3.0; TEAPPSXML 3.0; Peppol BIS Billing 3.0 \| channel: E-invoice operators or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C276 | P2 | `FR.b2b.formats` | Factur-X; UBL; UN/CEFACT CII \| channel: Plateforme Agréée (PA) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C277 | P2 | `FR.b2g.formats` | Factur-X; UBL; CII \| channel: Chorus Pro | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C278 | P2 | `GR.b2b.formats` | EN 16931-based format of the certified providers \| channel: Certified providers, or the timologio and myDATAapp appli… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C279 | P2 | `GR.b2g.formats` | EN 16931 (Greek CIUS) \| channel: Certified providers | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C280 | P2 | `HR.b2b.formats` | EN 16931 with the Croatian extension (HR CIUS), in UBL or CII \| channel: Information intermediaries or the tax admini… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C281 | P2 | `HR.b2g.formats` | EN 16931 (HR CIUS) \| channel: Information intermediaries | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C282 | P2 | `HU.b2b.formats` | NAV Online Számla XML (for the data report) \| channel: NAV Online Számla | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C283 | P2 | `HU.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C284 | P2 | `IE.b2b.formats` | EN 16931 (planned) \| channel: Peppol (planned) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C285 | P2 | `IE.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C286 | P2 | `IT.b2b.formats` | FatturaPA XML (format FPR12) \| channel: Sistema di Interscambio (SdI), reached by web portal, certified email (PEC) o… | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C287 | P2 | `IT.b2c.formats` | FatturaPA XML (format FPR12) \| channel: Sistema di Interscambio (SdI) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C288 | P2 | `IT.b2g.formats` | FatturaPA XML (format FPA12) \| channel: Sistema di Interscambio (SdI) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C289 | P2 | `LT.b2g.formats` | EN 16931 (Peppol BIS Billing 3.0) \| channel: SABIS or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C290 | P2 | `LU.b2b.formats` | Peppol BIS Billing 3.0 (expected) \| channel: Peppol (expected) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C291 | P2 | `LU.b2g.formats` | Peppol BIS Billing 3.0 \| channel: Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C292 | P2 | `LV.b2b.formats` | EN 16931 (Peppol BIS Billing 3.0) \| channel: Peppol, e-invoice operators or the official e-address | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C293 | P2 | `LV.b2g.formats` | EN 16931 (Peppol BIS Billing 3.0) \| channel: Official e-address or Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C294 | P2 | `MT.b2g.formats` | EN 16931 (UBL or CII) \| channel: Peppol or the authority’s portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C295 | P2 | `NL.b2b.formats` | NLCIUS / SI-UBL 2.0 (voluntary); Peppol BIS Billing 3.0 (voluntary) \| channel: Peppol network (voluntary) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C296 | P2 | `NL.b2g.formats` | NLCIUS / SI-UBL 2.0; Peppol BIS Billing 3.0 \| channel: Peppol, or Digipoort / the government supplier portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C297 | P2 | `PL.b2b.formats` | FA(3) structured invoice \| channel: KSeF (National e-Invoicing System) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C298 | P2 | `PL.b2c.formats` | FA(3) (optional) \| channel: KSeF (optional) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C299 | P2 | `PL.b2g.formats` | FA(3) structured invoice \| channel: KSeF | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C300 | P2 | `PT.b2b.formats` | CIUS-PT (voluntary) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C301 | P2 | `PT.b2g.formats` | CIUS-PT (EN 16931) \| channel: Public e-invoicing portal (FE-AP, run by eSPap) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C302 | P2 | `RO.b2b.formats` | RO_CIUS (UBL 2.1, EN 16931) \| channel: RO e-Factura, on the tax authority’s SPV portal | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C303 | P2 | `RO.b2c.formats` | RO_CIUS (UBL 2.1) \| channel: RO e-Factura | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C304 | P2 | `RO.b2g.formats` | RO_CIUS (UBL 2.1) \| channel: RO e-Factura | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C305 | P2 | `SE.b2b.formats` | Peppol BIS Billing 3.0 (voluntary) \| channel: Peppol (voluntary) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C306 | P2 | `SE.b2g.formats` | Peppol BIS Billing 3.0 \| channel: Peppol | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C307 | P2 | `SI.b2b.formats` | EN 16931 \| channel: E-invoice exchange providers | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C308 | P2 | `SI.b2g.formats` | e-SLOG \| channel: The public payments administration’s platform (UJP eRačun) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C309 | P2 | `SK.b2b.formats` | EN 16931 (Peppol BIS Billing 3.0) \| channel: Certified delivery service providers (Peppol) | MS·CG | no record; profile still lists professional/vendor sources | VB |
| C310 | P2 | `SK.b2g.formats` | EN 16931 \| channel: Certified delivery service providers (Peppol) | MS·CG | no record; profile still lists professional/vendor sources | VB |

## 3. Class B items not already on the spot-check sheet (append-ready, continue numbering)

Columns follow the sheet in docs/coo-operations-1.md section 2. Every row rests on a GV3 or GV1 search extract that no person has opened.

| # | Fact as shown in the app | Where it appears | Official URL to open | What to confirm | Result |
|---|---|---|---|---|---|
| 54 | Poland KSeF: issuing from 1 Feb 2026 (large taxpayers), 1 Apr 2026 (others), 1 Jan 2027 (smallest) | timeline `pl-2026`; `others.js` PL status and timeline; checklists pl-1 to pl-4 | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/ | The three dates and the PLN 200 million threshold; 1 Jan 2027 was S-p (medium) | |
| 55 | Greece: large businesses 2 Mar 2026; others 2 Nov 2026; transition to 31 Jan 2027 | timeline `gr-2026`; `others.js` GR status, timeline, changes; checklists gr-1, gr-2 | https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf ; https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers | Dates and decision numbers A.1128/2025 and A.1197/2026 | |
| 56 | Germany: 1 Jan 2025 receipt / structured e-invoice; €800,000 previous-year threshold to end 2027 (§ 27(38) UStG) | timeline `de-2027`, `de-2028`; `de.js` status and timeline; checklists de-1 to de-3 | https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html | The 1 Jan 2025 rule, €800,000 and "previous calendar year" (this supersedes the URL in sheet item 4) | |
| 57 | Spain: €8 million above → 6 Oct 2027; others 6 Oct 2028; from entry into force of Order HAC/1028/2026 on 6 Oct 2026 | timeline `es-2027`; `es.js` timeline; checklists es-1, es-2 | https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html | Dates, threshold, "volume of operations" (supersedes the URL in sheet item 10) | |
| 58 | Netherlands: cabinet decision 11 Sep 2026: e-invoicing 1 Jul 2030, reporting 1 Jul 2031; KOR businesses up to €20,000 exempt | timeline `nl-2030`; `nl.js` status, details[2], timeline, changes; checklist nl-1 | https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven | Both dates; €20,000 KOR exemption "also after July 2030" | |
| 59 | Italy: FatturaPA specifications 1.10 published 20 Nov 2026, usable from 11 Jan 2027; 1.9.1 in use until then | `it.js` b2b.details[3], timeline | https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027 | Both dates | |
| 60 | Italy: B2B and B2C e-invoices through SdI mandatory since 1 Jan 2019 | `it.js` status; timeline[2] | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108890/eInvoicing+in+Italy | Date and scope | |
| 61 | Denmark: no B2B mandate; B2G since 2005; move from OIOUBL to Nemhandel BIS 4 in 2028 to 2029, complete mid-2029 | `others.js` DK status, details[2], timeline[2] | https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf ; https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108882/eInvoicing+in+Denmark | Dates and "no B2B mandate" | |
| 62 | Estonia: buyer's choice since 1 Jul 2025; real-time VAT reporting planned 2027 | `others.js` EE status, timeline[1], [2] | https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices ; https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108883/eInvoicing+in+Estonia | Both dates; that 2027 is reporting, not a B2B mandate | |
| 63 | Austria: no B2B mandate; federal B2G since 1 Jan 2014 | `others.js` AT statuses, timeline | https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung.html | Date and scope | |
| 64 | Czechia: no B2B or B2C mandate | `others.js` CZ status | https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet | Statement still current (2025 sheet) | |
| 65 | Finland: right to request e-invoices above €10,000 turnover; no mandate | `others.js` FI status, details[0] | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108884/eInvoicing+in+Finland | €10,000 and "no mandate" (the 1 Apr 2020 date is D, see 2.1) | |
| 66 | Hungary: no general mandate; real-time reporting since 2018, all invoices 2021; energy-sector e-invoicing | `others.js` HU status | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary | Dates; energy-sector start date (S-p in the 2025 sheet only) | |
| 67 | Latvia: voluntary until 31 Dec 2027; mandatory from 1 Jan 2028 | `others.js` LV status, timeline | https://www.vid.gov.lv/lv/e-rekini | Both dates | |
| 68 | Malta: no B2B or B2C mandate; no legal requirement to e-invoice public bodies | `others.js` MT statuses | https://finance.gov.mt/resources/einvoicing/ ; https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108894/eInvoicing+in+Malta | Both statements (EC sheet is from 2024) | |
| 69 | Romania: B2G 1 Jul 2022; B2B 1 Jan 2024; only e-Factura valid from 1 Jul 2024; B2C Jan 2025; 5 working days to upload | `others.js` RO statuses, details[0], timeline[0] to [3] | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108898/eInvoicing+in+Romania ; https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf | Each date and the 5-day period | |
| 70 | Slovenia: B2G mandatory since 2015; B2B mandatory from 1 Jan 2028 | `others.js` SI statuses; timeline `si-2028` | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia | Both dates (supplements sheet item 34) | |
| 71 | Sweden: no B2B mandate; government inquiry opened February 2026 | `others.js` SE status | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108902/eInvoicing+in+Sweden | Month; find the exact day (the app says 5 Feb 2026, which is D) | |
| 72 | Luxembourg: bill 8815 filed 30 Jul 2026 (English eFacturation page) | `others.js` LU details[0], timeline, changes | https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html | Supplements sheet item 32 | |
| 73 | France: receive 1 Sep 2026 for all; large and mid-sized issue; SMEs 1 Sep 2027 | `others.js` FR status, details[0], [1], timeline[1], [2]; checklists fr-1 to fr-4 | https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique | Supplements sheet item 35 | |
| 74 | Every cleared official link (74 links in R7/GV3) opens and is the page its title says | All member-state pages "Official" lists; static country pages | GV3 §1 list | Opens (no 404 or redirect to a home page); title matches; for BG replace the session-token NRA URL with a stable address (GV3 §1 EDIT) | |
| 75 | Germany § 13b UStG reverse charge; § 19 small business (legal rows checked 18 Nov under GV1) | legal `de.reverse`, `de.smallbiz` | https://www.gesetze-im-internet.de/ustg_1980/__13b.html | Paragraph numbers (§ 19 figures are sheet item 26) | |
| 76 | EU glossary terms not on the sheet (OSS, IOSS, member state of identification and of consumption, SVR, transfer of own goods, Peppol, B2G, UBL/CII, BT code, summary/simplified invoice, deemed supplier, facilitating platform, handling fee, acceptance, DRR, recapitulative statement) | `src/glossary.js`; glossary pop-ups; role pages | URLs in GV2 §4 per term | Each one-sentence definition | |
| 77 | Intra-Community supply exempt (Art. 138); "Reverse charge (Art. 196)" invoice wording on cross-border samples | `engine.js` lines 73 and 114 | https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng | Article numbers and wording | |

That is 24 numbered rows (54 to 77), covering about 70 B facts. Rows 74 and 76 are batches.


## 4. Recommended work plan

### 4.1 Immediate relabelling by the CTO (today, before anything else ships)

Goal: nothing unverified is presented as checked. These are label and wording changes only; none adds a new fact. Each needs the owner's approval as usual.

| # | Change | Items | Why |
|---|---|---|---|
| R1 | Apply GV3 instructions not yet applied: remove "Royal Decree 238/2026 … enacted / in force 20 Apr 2026 / PDF 12 months" from the ES headline, details, timeline[1] and checklists es-1 to es-3 (keep the cleared dates). Mark MT "10 Mar 2026 ViDA measures enacted", FI "since 1 April 2020", RO "5 working days since 1 Jan 2026" (detail, timeline, checklist ro-1) and EE "B2G since 1 Jul 2019" "not yet checked". Change SE "5 February 2026" to "February 2026". | D3, D5 and the related D rows in 2.1 | GV3 verdicts (NOT ADDRESSED, not seen) |
| R2 | Restore the cleared wording for the €3 duty ("EUR 3 duty per item", GV1) in `timeline.customs-flat-duty` and `oss.js` UPCOMING[0], or mark the per-category wording "not yet checked" | 2 D rows | The current wording comes from unverified research ("sources differ") and contradicts the cleared text |
| R3 | Show "not yet checked" instead of the "Checked 18 Nov 2026" stamp on the 47 legal-library rows and 13 main acts that came from national-law batches 2 and 3 (BG, HR, CZ, DK, EE, FI, GR, HU, IE, PT, RO, SK (pre-GV2 rows), SI, SE, LV, LT, LU, MT). Do this until Growth files a record for them. | 60 D rows | No saved Growth record. These are article numbers, the highest-risk text in the library. |
| R4 | Add a per-item "not yet checked" marker to: the 27 standard rates in the e-invoicing sample and member-state facts; the 29 product-rate cells; the 17 EN 16931 codes; the OSS rule notes and portal addresses | rates, products, BT, OSS | No source or record. The OSS view already labels DK, SK and RO, which shows the pattern exists. |
| R5 | Change the member-state stamp from "Last reviewed 17 Nov 2026" to "Profile drafted 17 Nov 2026 · official status checked <GV3 date> (search extract)". Mark profile details, rules, sector notes and national fields that have no record as "not yet checked against an official source", using the same component as CY. | 23 profiles; about 300 C/D rows | The stamp implies a review that has no record |
| R6 | Show the CY "not yet checked" mark on the map tile and in the status table too, not only on the CY page | CY | The label is lost on the most visible surface |
| R7 | Timeline nodes `hr-2026` (1 Jan 2026 start) and `si-2028` (chapter 4, 1 Apr 2027): keep the cleared part and mark the rest "not yet checked" | 2 D rows | No record |
| R8 | Checklists without a record lose their calendar link and deadline, or show "deadline not yet checked": it-1 to it-4 (including the GV1-flagged 12-day term), de-4, de-5, nl-2, es-3, es-6, fr-5, pl-5, ro-1, gr-3 | 13 D rows | Users put these dates in their calendars |
| R9 | Add a test: every rendered status, date, amount and article must carry `checked` plus a ledger id, or render as "not yet checked". This is the provenance field from coo-operations-1 M1. | all | Stops the gap from reopening |

Estimated effort: R1 to R2 and R6 to R8 about one Builder day; R3 to R5 one to two days; R9 one day.

### 4.2 Research round 8 (scope for Growth verification 4)

Ordered by risk. Each batch has an official target and a "done when".

| Batch | Scope | Official targets | Done when |
|---|---|---|---|
| R8-1 (by 4 Dec) | All D and C country statuses and their dates. D: HR 2026 start, LT B2B, FI 2020, ES RD 238/2026, DE/ES/EE/NL/IT B2G dates, RO B2C Law 88/2026. C: PT B2B; the B2G statuses of BE, BG, CZ, FR, GR, HR, HU, IE, LT, LU, PL, SE; FR B2C e-reporting; PL B2C. | Tax-authority pages and the 2026 Commission country pages already cleared in GV3 | Every MAP and TBL cell is B or labelled E |
| R8-2 (by 4 Dec) | The 27 standard VAT rates; the 29 product-rate cells | Commission Taxes in Europe Database; national rate tables | Every rate is B with a check date, or labelled |
| R8-3 (by 11 Dec) | Dated D and C profile items: key dates (37), simplified limits (18), change-log entries (5), checklist items (13), PT budget items (with sheet item 37) | Official journals and tax-authority pages | No dated item without a record |
| R8-4 (by 11 Dec) | Legal library batches 2 and 3: the 47 rows and 13 main acts relabelled in R3 | National legislation databases (links already found in national-law-2/3 and R7) | Row is re-checked (B) or stays "not yet checked" |
| R8-5 (by 18 Dec) | OSS guide: return dates, €10,000 rule, corrections, records, exclusion, scheme verdicts, 24 portal addresses (plus BG, RO, SI); engine notes (Arts 48, 148, IT/PL/FR cross-border) | Commission OSS Guide (July 2026) and OSS pages; national OSS pages | OSS view fully B or labelled |
| R8-6 (by 18 Dec) | EN 16931 field codes (17) with a person who holds EN 16931-1:2026; national invoice fields (37) and rules (30) for NL, DE, ES, IT first | CEN/Commission EN 16931 pages; national CIUS documents (NLCIUS, XRechnung, FatturaPA, Facturae) | Sample invoice codes and national fields are B |
| R8-7 (rolling, after launch) | Remaining C text: details (96), sector notes (24), requirement notes (12), formats and channels (53) | Cleared official links per country | Moved to B, or kept under the profile-level label |

Rules for round 8:
- Research records the URL, type and exact supporting text for each fact.
- Growth files a verification note for each batch: GV4-1 to GV4-7, with one ledger row per fact.
- The human reviewer adds every new B fact with a date, amount or article to the spot-check sheet.
- D items are never "cleared" from memory or from a P/V source alone.

### 4.3 Human spot-check

Rows 54 to 77 (section 3) are added to the sheet. Items 1 to 30 and 54 to 58 come first: these are the dates, statuses and Coming-up items. The owner's decision D8 (network access to official sites) would let Research and Growth open these pages directly. That would turn many B rows into A rows and reduce this workload.

### 4.4 Process fixes (COO)

- **Verification ledger** (coo-operations-1 C3): Growth starts it with this audit's `final.json` as the seed. One row per item, with class, record and date.
- **Definition of "checked" in the code:** only items with a ledger row may carry a "Checked" stamp. The profile "Last reviewed" date becomes the date of the profile's last Growth note.
- **Weekly report** to the owner: counts per class from a script run in CI, with the target that D reaches 0 on every P0 surface before launch.
