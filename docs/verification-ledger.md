# Verification ledger (programme "verify every country")

Owner of this file: COO. Started 30 November 2026 on `main` at 167b731. Machine-readable copy: `docs/verification-ledger.json` (one object per item: id, scope, area, key, text, state, ref).

**States**
- **O**: verified against an official page a verifier opened.
- **S**: verified only through a search extract of an official page, or a cleared official link (GV1 to GV3, some GV4 rows).
- **U**: unverified and shown without a marker (class C or D).
- **L**: shown in the app as "Not yet checked" (or, for sources, "Other sources (not yet verified as official)").

**How the states were read (read-only Node script over `src/`)**
- Profile items: `src/verified.js` `checkOf()`, plus `statusType()` for the B2B status.
- Standard rates: `RATE_RECORD` (O).
- Timeline nodes: `checked`. Three nodes are O (GV4-2); the rest are S (GV1 to GV3).
- Legal rows and main acts: `checked` and `checkType`. Rows without `checkType` are S.
- Checklists: `checked` and `check.type`.
- OSS portal addresses: `PORTAL_CHECK`. OSS rules: GV4-4.
- Product cells: the `CELLS` table (GV4-6, O).
- EN 16931 codes: `codeCheck` (GV4-5).
- Formats, channels, national fields, rules, sector notes, requirement notes and airline data have no record. The code shows them as "Not yet checked" (`src/countries.js` line 61; `test/unverified-guard.test.js` passes 7 of 7).

## 1. Totals

| | O | S | U | L | Items |
|---|---|---|---|---|---|
| **Before the programme (30 Nov 2026, 167b731)** | 188 | 393 | 0 | 866 | 1447 |
| **Current (after BE, HR and PL, 30 Nov 2026)** | 309 | 369 | 0 | 771 | 1449 |
| After the programme | to be filled per country | | | | |

Goal per country: every S item becomes O, or is re-confirmed and flagged where only an extract exists. Every L item becomes O, CORRECTED, or stays L with a reason (NOT FOUND, or a blocked host).

## 2. Progress per country (wave order)

| Wave | Scope | Items | O | S | U | L | Research file | Verification file | Result line sent to main |
|---|---|---|---|---|---|---|---|---|---|
| 1 | BE Belgium | 51 | 39 | 6 | 0 | 6 | docs/country-verify/be-research.md | docs/country-verify/be-verified.md | 43 cleared (37 O, 6 S), 6 rejected; applied in the app on team-updates-11 |
| 1 | HR Croatia | 44 | 42 | 1 | 0 | 1 | docs/country-verify/hr-research.md | docs/country-verify/hr-verified.md | 43 cleared (42 O, 1 S), 1 rejected; applied in the app on team-updates-11 |
| 1 | PL Poland | 57 | 56 | 1 | 0 | 0 | docs/country-verify/pl-research.md | docs/country-verify/pl-verified.md | 53 cleared (all O), 0 rejected; applied in the app on team-updates-11 |
| 2 | DE Germany | 85 | 13 | 22 | 0 | 50 | docs/country-verify/de-research.md | docs/country-verify/de-verified.md | 42 cleared (37 O, 5 S), 27 of them with edit; 1 rejected; 2 not yet checked; applied in the app on team-updates-14 |
| 2 | ES Spain | 89 | 19 | 18 | 0 | 52 | docs/country-verify/es-research.md | docs/country-verify/es-verified.md | 34 cleared (30 O, 4 S) plus 33 with edit; 3 rejected; applied in the app on team-updates-14 |
| 2 | FR France | 54 | 4 | 17 | 0 | 33 | docs/country-verify/fr-research.md | docs/country-verify/fr-verified.md | 50 cleared (47 O, 3 S), 20 of them with edit; 4 rejected; applied in the app on team-updates-14 |
| 3 | GR Greece | 50 | 3 | 14 | 0 | 33 | docs/country-verify/gr-research.md | docs/country-verify/gr-verified.md | 37 cleared (11 O, 26 S), 20 of them with edit; 0 rejected; 10 not yet checked; applied in the app on team-updates-14 |
| 3 | IT Italy | 92 | 17 | 13 | 0 | 62 | docs/country-verify/it-research.md | docs/country-verify/it-verified.md | 73 cleared (72 O, 1 S), 26 of them with edit; 2 rejected; applied in the app on team-updates-14 |
| 3 | RO Romania | 49 | 1 | 19 | 0 | 29 | docs/country-verify/ro-research.md | docs/country-verify/ro-verified.md | 44 cleared (19 O, 25 S), 19 of them with edit; 1 rejected; 3 not yet checked; applied in the app on team-updates-14 |
| 4 | IE Ireland | 40 | 9 | 10 | 0 | 21 | docs/country-verify/ie-research.md | docs/country-verify/ie-verified.md | 31 cleared (22 O, 9 S), 16 of them with edit; 0 rejected; applied in the app on team-updates-14 |
| 4 | LU Luxembourg | 42 | 4 | 9 | 0 | 29 | docs/country-verify/lu-research.md | docs/country-verify/lu-verified.md | 34 cleared (15 O, 19 S), 19 of them with edit; 1 rejected; 3 not yet checked; applied in the app on team-updates-14 |
| 4 | LV Latvia | 41 | 7 | 10 | 0 | 24 | docs/country-verify/lv-research.md | docs/country-verify/lv-verified.md | 33 cleared (30 O, 3 S), 20 of them with edit; 0 rejected; 1 not yet checked; applied in the app on team-updates-14 (restaurant cell held for the owner) |
| 4 | SI Slovenia | 39 | 5 | 11 | 0 | 23 | docs/country-verify/si-research.md | docs/country-verify/si-verified.md | 32 cleared (17 O, 15 S), 14 of them with edit; 0 rejected; 2 not yet checked; applied in the app on team-updates-14 |
| 4 | SK Slovakia | 43 | 2 | 11 | 0 | 30 | docs/country-verify/sk-research.md | docs/country-verify/sk-verified.md | 33 cleared (21 O, 12 S), 19 of them with edit; 3 rejected; 5 not yet checked; applied in the app on team-updates-14 |
| 5 | DK Denmark | 44 | 7 | 9 | 0 | 28 | done (21 confirmed, 13 corrected, 3 not found) | done: 34 cleared (30 O, 4 S), 3 rejected | applied (CV-DK) |
| 5 | EE Estonia | 39 | 4 | 12 | 0 | 23 | done (21 confirmed, 13 corrected, 1 not found) | done: 34 cleared (32 O, 2 S), 18 with edit, 1 rejected | applied (CV-EE) |
| 5 | FI Finland | 39 | 5 | 8 | 0 | 26 | done (17 confirmed, 16 corrected, 1 not found) | done: 33 cleared (28 O, 5 S), 1 rejected | applied (CV-FI) |
| 5 | HU Hungary | 43 | 6 | 7 | 0 | 30 | docs/country-verify/hu-research.md | docs/country-verify/hu-verified.md | 27 cleared (21 O, 6 S), 13 of them with edit; 1 rejected; 9 not yet checked; applied in the app on team-updates-14 |
| 5 | NL Netherlands | 82 | 10 | 27 | 0 | 45 | docs/country-verify/nl-research.md | docs/country-verify/nl-verified.md | 67 cleared (all O), 23 of them with edit; 2 rejected; 3 not yet checked; applied in the app on team-updates-14 |
| 5 | PT Portugal | 46 | 4 | 9 | 0 | 33 | docs/country-verify/pt-research.md | docs/country-verify/pt-verified.md | 39 cleared (9 O, 30 S), 29 of them with edit; 0 rejected; 3 not yet checked; applied in the app on team-updates-14 |
| 6 | AT Austria | 38 | 1 | 13 | 0 | 24 | docs/country-verify/at-research.md | docs/country-verify/at-verified.md | 37 cleared (34 O, 3 S), 17 of them with edit; 0 rejected; applied in the app on team-updates-14 |
| 6 | BG Bulgaria | 41 | 3 | 6 | 0 | 32 | done (13 confirmed, 10 corrected, 15 not found) | done: 24 cleared (10 O, 14 S), 2 rejected, 12 not yet checked | applied (CV-BG) |
| 6 | CY Cyprus | 33 | 3 | 3 | 0 | 27 | done (8 confirmed, 17 corrected, 5 not found) | done: 21 cleared (18 O, 3 S), 0 rejected, 9 not yet checked | applied (CV-CY) |
| 6 | CZ Czechia | 37 | 2 | 10 | 0 | 25 | docs/country-verify/cz-research.md | docs/country-verify/cz-verified.md | 35 cleared (19 O, 16 S), 22 of them with edit; 0 rejected; applied in the app on team-updates-14 |
| 6 | LT Lithuania | 35 | 6 | 4 | 0 | 25 | done (12 confirmed, 9 corrected, 8 not found) | done: 22 cleared (10 O, 12 S), 1 rejected, 6 not yet checked | applied (CV-LT) |
| 6 | MT Malta | 35 | 6 | 5 | 0 | 24 | docs/country-verify/mt-research.md | docs/country-verify/mt-verified.md | 14 cleared (all O), 11 of them with edit; 2 rejected; 2 not yet checked; applied in the app on team-updates-14 |
| 6 | SE Sweden | 40 | 10 | 5 | 0 | 25 | done (23 confirmed, 1 corrected, 6 not found) | done: 27 cleared (incl. 15 with edit), 2 rejected, 1 not yet checked | applied (CV-SE) |
| 7 | EU EU layer | 121 | 21 | 89 | 0 | 11 | not started | not started | – |

## 2a. Wave plan (highest risk first; at most 3 agents running at once)

| Wave | Scope | Why first | Agents (sequence) |
|---|---|---|---|
| 1 | PL, BE, HR | Live mandates with a step on 1 Jan 2027 (PL smallest taxpayers and penalties, HR non-VAT businesses); BE e-reporting bill | 3 researchers in parallel, then 3 verifiers in parallel |
| 2 | DE, FR, ES | DE issuing from 1 Jan 2027; FR live since 1 Sep 2026; ES 6 Oct 2027. These profiles have the most items. | same |
| 3 | IT, GR, RO | Live mandates (SdI, myDATA, RO e-Factura) with many unverified national fields and rules | same |
| 4 | SK, SI, LV, LU, IE | Mandates enacted or planned for 2027 to 2028 | 3 + 2 researchers, then verifiers |
| 5 | NL, HU, PT, DK, EE, FI | Plans, reporting systems and B2G-only rules | two sub-waves of 3 |
| 6 | AT, BG, CY, CZ, LT, MT, SE | No B2B mandate; mostly B2G and invoice rules | three sub-waves |
| 7 | EU layer | Timeline, VIDA_TIMELINE, EU legal rows, glossary, OSS, EN 16931 (already mostly S/O) | 1 researcher, then 1 verifier |

**Network notes for briefs (30 Nov).**
- From the COO session, curl reached: boe.es, agenziaentrate.gov.it, ejustice.just.fgov.be, narodne-novine.nn.hr, podatki.gov.pl, ec.europa.eu (digital-building-blocks) and taxation-customs.ec.europa.eu.
- These timed out or were refused: ksef.podatki.gov.pl, isap.sejm.gov.pl, eli.gov.pl, gov.pl, senat.gov.pl (403), legifrance (403), gesetze-im-internet.de, einvoice.belgium.be, porezna.gov.hr, aade.gr and impots.gouv.fr.
- eur-lex.europa.eu returned 202, a bot challenge. Do not work around it.
- The coordinator reports these as still blocked: riigiteataja, slov-lex, legilux, DRE, pisrs, e-seimas, njt, legislatie.just, the Commission OSS portal and github.
- Agents running in the main session's environment may reach more of these hosts. Each researcher records which hosts failed.

## 3. Per area (all scopes)

| Area | O | S | U | L |
|---|---|---|---|---|
| rate | 27 | 0 | 0 | 0 |
| status | 45 | 36 | 0 | 0 |
| detail | 21 | 17 | 0 | 93 |
| format | 7 | 0 | 0 | 46 |
| channel | 7 | 0 | 0 | 44 |
| simplified | 5 | 6 | 0 | 9 |
| key-date | 30 | 44 | 0 | 3 |
| national-field | 4 | 0 | 0 | 33 |
| source | 12 | 80 | 0 | 51 |
| change | 4 | 8 | 0 | 0 |
| checklist | 11 | 19 | 0 | 0 |
| rule | 0 | 0 | 0 | 30 |
| sector-note | 0 | 0 | 0 | 39 |
| req-note | 0 | 0 | 0 | 12 |
| airline | 0 | 0 | 0 | 4 |
| timeline-node | 5 | 28 | 0 | 0 |
| vida-timeline | 0 | 5 | 0 | 0 |
| legal-act | 8 | 17 | 0 | 9 |
| legal-row | 47 | 61 | 0 | 209 |
| legal-further | 0 | 0 | 0 | 11 |
| glossary | 0 | 30 | 0 | 0 |
| oss-portal | 3 | 9 | 0 | 15 |
| oss-rule | 4 | 1 | 0 | 0 |
| oss-upcoming | 1 | 6 | 0 | 0 |
| product-rate | 53 | 0 | 0 | 163 |
| en16931 | 15 | 1 | 0 | 0 |
| engine | 0 | 1 | 0 | 0 |

## 4. Items per country

Every item is listed with its current state. The text is shortened to 110 characters; the JSON holds 300.

### BE Belgium (wave 1): 51 items: O 39, S 6, U 0, L 6

Verified on 30 November 2026 (docs/country-verify/be-verified.md): 43 cleared (37 O, 6 S), 6 rejected (BE-28, BE-39, BE-883, BE-885, BE-887, BE-891; they stay L). Two items were added: BE-1448 (new B2G detail) and BE-1449 (replacement source).

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| BE-18 | rate | `standardRate` | O | CV-BE row 11 (TEDB; GV4-1 RATE_RECORD) | Standard rate 21% |
| BE-19 | status | `b2b.status` | O | CV-BE row 1 | B2B mandatory: Structured e-invoicing has been mandatory for domestic B2B since 1 January 2026. |
| BE-20 | detail | `b2b.details[0]` | O | CV-BE row 15 | Applies between VAT taxable persons established in Belgium. Businesses VAT-registered in Belgium without an e… |
| BE-21 | detail | `b2b.details[1]` | O | CV-BE row 16 | Peppol BIS Billing 3.0 over Peppol is the default; another EN 16931 format is allowed only if both parties ag… |
| BE-22 | detail | `b2b.details[2]` | O | CV-BE row 17 | Not covered: supplies exempt under Article 44 of the VAT Code and businesses in bankruptcy. |
| BE-23 | detail | `b2b.details[3]` | O | CV-BE row 14 (cleared with edit) | During the first three months of 2026 the FPS Finance applied no penalties for offences specific to the new o… |
| BE-24 | detail | `b2b.details[4]` | S | CV-BE row 8 (cleared with edit; committee-report sentence removed) | A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, plann… |
| BE-25 | format | `b2b.formats` | O | CV-BE row 18 | Peppol BIS Billing 3.0 (EN 16931) |
| BE-26 | channel | `b2b.channel` | O | CV-BE row 19 | Peppol network |
| BE-27 | status | `b2c.status` | O | CV-BE row 2 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| BE-28 | detail | `b2c.details[0]` | L | CV-BE row 20 REJECTED: building-work and vehicle exceptions not confirmed; interim wording, shown "Not yet checked" | Retailers generally need not issue an invoice to private individuals for their private use; there are excepti… |
| BE-29 | status | `b2g.status` | O | CV-BE row 3 (cleared with edit) | B2G mandatory: E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by cont… |
| BE-30 | detail | `b2g.details[0]` | O | CV-BE row 13 (cleared with edit: below EUR 3,000 not exempt at federal level) | The obligation generally applies to contracts of €3,000 or more excluding VAT. Contracting authorities can re… |
| BE-31 | format | `b2g.formats` | O | CV-BE row 21 | Peppol BIS Billing 3.0 |
| BE-32 | channel | `b2g.channel` | O | CV-BE row 22 (cleared with edit) | Peppol: the central platform for public bodies (Mercurius until December 2026, then a new platform) or anothe… |
| BE-33 | simplified | `simplified` | S | CV-BE row 12 (cleared with edit: EUR 100, not EUR 125; amount S, article O) | A simplified invoice is allowed up to €100 excluding VAT (Royal Decree No. 1, art. 13). Between Belgian busin… |
| BE-34 | key-date | `timeline[0]` | O | CV-BE row 4 (cleared with edit) | Mar 2024: B2G e-invoicing mandatory for public contracts published after 1 March 2024 with a value of EUR 3,0… |
| BE-35 | key-date | `timeline[1]` | O | CV-BE row 5 | 1 Jan 2026: Domestic B2B e-invoicing mandatory. |
| BE-36 | key-date | `timeline[2]` | O | CV-BE row 6 | 2028 (planned): Near real-time e-reporting. |
| BE-37 | change | `changes[0]` | S | CV-BE row 7 (type corrected from O to S; PDF never opened) | 2026-10-27: E-reporting bill filed in the Chamber (DOC 56 1846/001). |
| BE-38 | national-field | `national[0]` | O | CV-BE row 23 (scheme 0208; BT-30 mapping not checked) | Enterprise number (KBO/BCE) (BT-30; Peppol BIS): Identifies the parties on Peppol (scheme 0208). |
| BE-39 | national-field | `national[1]` | L | CV-BE row 24 REJECTED: BT-10 / BT-13 rule on no official page | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS i… |
| BE-40 | source | `sources[0]` | O | CV-BE row 36 (title corrected to FPS BOSA) | Structured electronic invoices between companies are compulsory since 2026 (FPS BOSA e-invoicing site) <https… |
| BE-41 | source | `sources[1]` | O | CV-BE row 37 (title corrected to FPS BOSA) | General questions on the B2B obligation (FPS BOSA e-invoicing FAQ) <https://einvoice.belgium.be/en/FAQ/genera… |
| BE-42 | source | `sources[2]` | O | CV-BE row 38 | eInvoicing in Belgium (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITA… |
| BE-43 | source | `sources[3]` | S | CV-BE row 39 (type S: official title in search result) | Chamber of Representatives: bill DOC 56 1846/001 <https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf> |
| BE-44 | source | `sources[4]` | O | CV-BE row 40 (Taxually (vendor) removed; replaced by the e-reporting FAQ, sources[4], and the tolerance page, BE-1449) | General questions about e-reporting (FPS BOSA e-invoicing FAQ) <https://einvoice.belgium.be/en/FAQ/general-qu… |
| BE-765 | timeline-node | `be-2026` | O | CV-BE row 10 | 2026-01-01 [in-force] Belgium: B2B e-invoicing mandatory: Structured B2B e-invoicing via Peppol applies to in… |
| BE-883 | legal-act | `be.main` | L | CV-BE row 25 REJECTED: no consolidated VAT Code URL could be opened | BTW-Wetboek / Code de la taxe sur la valeur ajoutée (VAT Code) VAT Code <> |
| BE-884 | legal-row | `be.content` | O | CV-BE row 26 (cleared with edit) | Royal Decree No. 1, art. 5, §1, 9° (total VAT stated in the national currency); the other particulars were no… |
| BE-885 | legal-row | `be.deadline` | L | CV-BE row 27 REJECTED: not found (lead only) | (Not yet checked) |
| BE-886 | legal-row | `be.simplified` | S | CV-BE row 28 (cleared with edit; amount S, article O) | Royal Decree No. 1, art. 13 (1°: invoice not above EUR 100 excluding VAT); from 2026 also in Peppol BIS betwe… |
| BE-887 | legal-row | `be.retention` | L | CV-BE row 29 REJECTED: 7 years (FPS BOSA, O) against 10 years (FPS Finance, S); needs art. 60 VAT Code | (Not yet checked) |
| BE-888 | legal-row | `be.einvoice` | O | CV-BE row 9 (url corrected to the B2B FAQ) | art. 53, §2bis (B2B e-invoicing via Peppol for invoices issued from 1 January 2026) |
| BE-889 | legal-row | `be.reverse` | O | CV-BE row 30 (cleared with edit) | Royal Decree No. 1, art. 20, §3 (mandatory particulars where the reverse charge applies; the invoice must at … |
| BE-890 | legal-row | `be.rates` | O | CV-BE row 31 (cleared with edit) | Royal Decree No. 20 of 20 July 1970: art. 1, §1 (21%), Table A (6%), Table B (12%) |
| BE-891 | legal-row | `be.oss` | L | CV-BE row 32 REJECTED: not found (hosts refused) | (Not yet checked) |
| BE-892 | legal-row | `be.smallbiz` | O | CV-BE row 33 (cleared with edit; no article) | Exemption scheme for small businesses with annual turnover up to EUR 25,000; e-invoicing applies to them too … |
| BE-893 | legal-row | `be.reporting` | O | CV-BE row 34 (cleared with edit; FAQ O, bill date S) | No e-reporting in force; bill DOC 56 1846/001 (filed 27 October 2026) would introduce it from 1 January 2028 … |
| BE-894 | legal-row | `be.penalties` | O | CV-BE row 35 (cleared with edit) | Royal Decree No. 41 (1987), Annex Table C (proportional fine); Royal Decree No. 44 (2012), Annex section 2, h… |
| BE-1177 | oss-portal | `PORTALS.BE` | S | CV-BE row 41 (exact URL with official title in search result) | OSS portal address |
| BE-1223 | product-rate | `food.BE` | O | CV-BE row 42 (TEDB; note edited) | food: see note (The item decides: most foodstuffs are taxed at 6% (Royal Decree No. 20, Table A) and margarin… |
| BE-1224 | product-rate | `restaurant.BE` | O | CV-BE row 43 (TEDB) | restaurant: 12% (Drinks are excluded from the 12% rate.) |
| BE-1225 | product-rate | `books.BE` | O | CV-BE row 44 (TEDB; note edited) | books: 6% (Paper and digital. Some newspapers and periodicals are exempt with a right to deduct.) |
| BE-1226 | product-rate | `medicines.BE` | O | CV-BE row 45 (TEDB) | medicines: 6% (Applies to medicinal products registered under Belgian law.) |
| BE-1227 | product-rate | `air.BE` | O | CV-BE row 46 (TEDB) | air: see note (International air passenger transport is exempt (VAT Code, art. 41, §1, 1°). Other passenger t… |
| BE-1228 | product-rate | `transport.BE` | O | CV-BE row 47 (TEDB) | transport: 6% |
| BE-1229 | product-rate | `accommodation.BE` | O | CV-BE row 48 (TEDB) | accommodation: 12% |
| BE-1230 | product-rate | `culture.BE` | O | CV-BE row 49 (TEDB; note edited) | culture: 6% (Bodies recognised by the government whose revenues only cover their operating costs can be exemp… |
| BE-1448 | detail | `b2g.details[1]` | O | CV-BE row 22 (new detail: responsible authority from 1 January 2027) | From 1 January 2027 the FPS Finance replaces the FPS BOSA as the authority responsible for e-invoicing. |
| BE-1449 | source | `sources[5]` | O | CV-BE row 40 (replacement for Taxually) | Period of tolerance during the first three months of 2026 (FPS BOSA e-invoicing site) <https://einvoice.belgi… |

### HR Croatia (wave 1): 44 items: O 42, S 1, U 0, L 1

Verified on 30 November 2026 (docs/country-verify/hr-verified.md): 43 cleared (42 O, 1 S), 1 rejected (HR-83, the Fina Peppol page; it stays L).

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| HR-65 | rate | `standardRate` | O | CV-HR row 1 (VAT Act art. 38(1); TEDB) | Standard rate 25% |
| HR-66 | status | `b2b.status` | O | CV-HR row 2 | B2B mandatory: E-invoicing and real-time reporting have been mandatory for domestic B2B since 1 January 2026 … |
| HR-67 | detail | `b2b.details[0]` | O | CV-HR row 3 (cleared with edit) | Businesses established in Croatia that are registered for VAT must issue and receive e-invoices for domestic … |
| HR-68 | detail | `b2b.details[1]` | O | CV-HR row 4 (cleared with edit) | Invoices are exchanged between access points: the business itself or an information intermediary that meets t… |
| HR-69 | detail | `b2b.details[2]` | O | CV-HR row 5 | Every invoice line needs a product classification code (KPD). |
| HR-70 | detail | `b2b.details[3]` | O | CV-HR row 6 (S to O) | From 1 January 2027 businesses outside the VAT system must also issue and fiscalise eRačun; the Tax Administr… |
| HR-71 | format | `b2b.formats` | O | CV-HR row 7 (cleared with edit: CII removed) | EN 16931 with the Tax Administration’s technical specification and extensions (HR CIUS), in UBL XML |
| HR-72 | channel | `b2b.channel` | O | CV-HR row 8 (cleared with edit) | Access points over AS4 (the business itself or an information intermediary); the Tax Administration’s free MI… |
| HR-73 | status | `b2c.status` | O | CV-HR row 9 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| HR-74 | detail | `b2c.details[0]` | O | CV-HR row 10 | Sales to consumers are covered by fiscalization of receipts, which since 2026 applies to all payment methods. |
| HR-75 | status | `b2g.status` | O | CV-HR row 11 | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 July 2019. |
| HR-76 | format | `b2g.formats` | O | CV-HR row 12 | EN 16931 (HR CIUS) |
| HR-77 | channel | `b2g.channel` | O | CV-HR row 13 (cleared with edit) | FINA’s central platform (Servis eRačun za državu), directly or through information intermediaries connected t… |
| HR-78 | key-date | `timeline[0]` | O | CV-HR row 14 | 1 Jul 2019: B2G e-invoicing mandatory. |
| HR-79 | key-date | `timeline[1]` | O | CV-HR row 15 | 1 Jan 2026: B2B e-invoicing and reporting mandatory for VAT-registered businesses. |
| HR-80 | key-date | `timeline[2]` | O | CV-HR row 16 (S to O) | 1 Jan 2027: Businesses not registered for VAT must also issue e-invoices. |
| HR-81 | national-field | `national[0]` | O | CV-HR row 17 (cleared with edit: basis, note, example KPD 55.10.00; BT-158 code not recorded) | Product classification code (KPD) on each line (BT-158; Fiscalization Act (NN 89/25), art. 42(2)): Mandatory … |
| HR-82 | source | `sources[0]` | S | CV-HR row 18 (link only: address and title seen on an opened page) | eRačun (Porezna uprava) <https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun> |
| HR-83 | source | `sources[1]` | L | CV-HR row 19 REJECTED: www.fina.hr refused, no opened page links to it; shown under "Other sources (not yet verified as official)" | PEPPOL: cross-border e-invoice exchange (Fina, state agency access point; not the Peppol Authority) <https://… |
| HR-84 | source | `sources[2]` | O | CV-HR row 20 (S to O) | eInvoicing in Croatia (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITA… |
| HR-85 | source | `sources[3]` | O | CV-HR row 21 (Fonoa (vendor) replaced) | Zakon o fiskalizaciji, NN 89/2025 (Narodne novine) <https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1… |
| HR-86 | source | `sources[4]` | O | CV-HR row 22 (VATupdate (vendor) replaced) | Izdavatelji i primatelji eRačuna (Porezna uprava Q&A) <https://porezna-uprava.gov.hr/hr/izdavatelji-i-primate… |
| HR-766 | timeline-node | `hr-2026` | O | CV-HR row 23 (text and source as given) | 2026-01-01 [in-force] Croatia: e-invoicing and reporting for VAT-registered businesses: Issuing and receiving… |
| HR-919 | legal-act | `hr.main` | O | CV-HR row 24 (cleared with edit: amendment list, url, NN 48/2026) | Zakon o porezu na dodanu vrijednost (VAT Act), NN 73/2013, as amended (NN 148/2013, 143/2014, 115/2016, 106/2… |
| HR-920 | legal-row | `hr.content` | O | CV-HR row 25 | art. 79 |
| HR-921 | legal-row | `hr.deadline` | O | CV-HR row 26 (cleared with edit) | art. 78(3) (paragraph 4 before renumbering by NN 39/2022): no later than the 15th day of the month after the … |
| HR-922 | legal-row | `hr.simplified` | O | CV-HR row 27 (cleared with edit) | art. 79(12) (as amended by NN 152/2024, from 1 January 2025): simplified invoice allowed up to EUR 100, for d… |
| HR-923 | legal-row | `hr.retention` | O | CV-HR row 28 (cleared with edit) | VAT Act art. 82(4) and (5): keep invoices for the periods set by the General Tax Act (10 years for real-estat… |
| HR-924 | legal-row | `hr.einvoice` | O | CV-HR row 29 | Zakon o fiskalizaciji NN 89/2025, arts. 48(4) and 80: businesses outside the VAT system receive and fiscalise… |
| HR-925 | legal-row | `hr.reverse` | O | CV-HR row 30 (cleared with edit) | art. 75(2) (supplier not established and not VAT-registered in Croatia) and art. 75(3) (domestic reverse char… |
| HR-926 | legal-row | `hr.rates` | O | CV-HR row 31 (cleared with edit) | art. 38 (text of NN 39/2022, amended by NN 113/2022, 33/2023, 35/2024, 152/2024, 52/2025 and 32/2026): 25% st… |
| HR-927 | legal-row | `hr.oss` | O | CV-HR row 32 (cleared with edit) | arts. 118 to 125.ho (special schemes): non-Union scheme arts. 119 to 125; Union scheme arts. 125.a to 125.h; … |
| HR-928 | legal-row | `hr.smallbiz` | O | CV-HR row 33 (cleared with edit) | art. 90 (replaced by NN 152/2024, from 1 January 2025): exemption for taxpayers established in Croatia with a… |
| HR-929 | legal-row | `hr.reporting` | O | CV-HR row 34 (cleared with edit) | Zakon o fiskalizaciji NN 89/2025, arts. 47 to 53: issuer and recipient fiscalise every eRačun (issuer when is… |
| HR-930 | legal-row | `hr.penalties` | O | CV-HR row 35 (cleared with edit) | Zakon o fiskalizaciji NN 89/2025, arts. 71 to 73: a legal person that does not issue, receive or fiscalise an… |
| HR-1179 | oss-portal | `PORTALS.HR` | O | CV-HR row 36 | OSS portal address |
| HR-1239 | product-rate | `food.HR` | O | CV-HR row 37 (cleared with edit) | food: see note (The item decides: bread, milk, fresh meat and fish, fresh vegetables and fruit, eggs, edible … |
| HR-1240 | product-rate | `restaurant.HR` | O | CV-HR row 38 (cleared with edit) | restaurant: 13% (Covers preparing and serving food and desserts; drinks are not named in the reduced-rate poi… |
| HR-1241 | product-rate | `books.HR` | O | CV-HR row 39 (cleared with edit) | books: 5% (Applies to books with professional, scientific, artistic, cultural or educational content and to t… |
| HR-1242 | product-rate | `medicines.HR` | O | CV-HR row 40 (cleared with edit) | medicines: 5% (Medicines approved by the competent authority.) |
| HR-1243 | product-rate | `air.HR` | O | CV-HR row 41 (fact-only cell; the 25% rate was rejected) | air: see note (Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). International p… |
| HR-1244 | product-rate | `transport.HR` | O | CV-HR row 42 (fact-only cell; the 25% rate was rejected) | transport: see note (Croatia lists no reduced rate for passenger transport (VAT Act art. 38; TEDB). Internati… |
| HR-1245 | product-rate | `accommodation.HR` | O | CV-HR row 43 (cleared with edit) | accommodation: 13% |
| HR-1246 | product-rate | `culture.HR` | O | CV-HR row 44 (cleared with edit) | culture: 5% (Tickets for cinemas, concerts, sporting and cultural events. Cultural services of cultural insti… |

### PL Poland (wave 1): 57 items: O 56, S 1, U 0, L 0

Verified on 30 November 2026 (docs/country-verify/pl-verified.md): 53 cleared (all O), 0 rejected. PL-568 (pl-5) stays S because the Sejm date and Senate print no. are S. PL-534, PL-545, PL-549 and PL-1196 were already O and not in the report.

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| PL-534 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 23% |
| PL-535 | status | `b2b.status` | O | CV-PL row 1 | B2B mandatory: Invoicing through the national system KSeF is mandatory: large taxpayers since 1 February 2026… |
| PL-536 | detail | `b2b.details[0]` | O | CV-PL row 2 (cleared with edit) | An invoice sent online counts as issued on the day it is sent to KSeF and as received when KSeF assigns its n… |
| PL-537 | detail | `b2b.details[1]` | O | CV-PL row 3 (cleared with edit) | Covers invoices issued under Polish VAT rules, including invoices to foreign customers. Businesses with no se… |
| PL-538 | detail | `b2b.details[2]` | O | CV-PL row 4 | An invoice shared outside KSeF must carry the KSeF QR code. |
| PL-539 | detail | `b2b.details[3]` | O | CV-PL row 5 | Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026. |
| PL-540 | detail | `b2b.details[4]` | O | CV-PL row 6 (substance; Sejm date and Senate print stay S) | The law passed by the Sejm on 6 November 2026 (Senate print 922) would apply the art. 106ni penalties from 1 … |
| PL-541 | detail | `b2b.details[5]` | O | CV-PL row 7 (cleared with edit) | From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Taxpayers whose 2024 sales exce… |
| PL-542 | detail | `b2b.details[6]` | O | CV-PL row 8 | Invoices from cash registers are allowed until the end of 2026 and not from 2027. |
| PL-543 | format | `b2b.formats` | O | CV-PL row 9 | FA(3) structured invoice |
| PL-544 | channel | `b2b.channel` | O | CV-PL row 10 | KSeF (National e-Invoicing System) |
| PL-545 | status | `b2c.status` | O | GV4-1 row 34 | B2C voluntary: Sales to consumers are outside the KSeF mandate. |
| PL-546 | detail | `b2c.details[0]` | O | CV-PL row 11 | Retail sales are recorded on a fiscal cash register; an invoice is issued on request. |
| PL-547 | format | `b2c.formats` | O | CV-PL row 12 | FA(3) (optional) |
| PL-548 | channel | `b2c.channel` | O | CV-PL row 13 | KSeF (optional) |
| PL-549 | status | `b2g.status` | O | GV4-1 row 35 | B2G mandatory: Invoices to public bodies follow the KSeF mandate. |
| PL-550 | format | `b2g.formats` | O | CV-PL row 14 (cleared with edit) | FA(3) structured invoice; EN 16931 e-invoice sent through PEF or Peppol (forwarded to KSeF) |
| PL-551 | channel | `b2g.channel` | O | CV-PL row 15 (cleared with edit) | KSeF; invoices sent through the public procurement platform PEF are forwarded to KSeF |
| PL-552 | simplified | `simplified` | O | CV-PL row 16 | A simplified invoice is allowed up to PLN 450 (or €100) including VAT. |
| PL-553 | key-date | `timeline[0]` | O | CV-PL row 17 | 1 Feb 2026: KSeF mandatory for large taxpayers. |
| PL-554 | key-date | `timeline[1]` | O | CV-PL row 18 | 1 Apr 2026: KSeF mandatory for most other taxpayers. |
| PL-555 | key-date | `timeline[2]` | O | CV-PL row 19 | 1 Jan 2027: KSeF mandatory for all remaining taxpayers. |
| PL-556 | change | `changes[0]` | O | CV-PL row 20 (type corrected to S in the data; substance on the Ministry page of 16 Nov 2026; vote date S) | 2026-11-06: The Sejm passed the law deferring KSeF penalties until 31 December 2027. It goes to the Senate. N… |
| PL-557 | change | `changes[1]` | O | CV-PL row 21 (source: Ministry page of 16 Sep 2026) | 2026-09-16: The Ministry of Finance announced a deferral of penalties for KSeF errors until 31 December 2027.… |
| PL-558 | national-field | `national[0]` | O | CV-PL row 22 | KSeF number and QR code (KSeF; KSeF): Assigned by the system on acceptance; the QR code is needed on any copy… |
| PL-559 | national-field | `national[1]` | O | CV-PL row 23 (cleared with edit) | Split payment annotation, where it applies (FA(3) P_18A; Polish VAT Act, art. 106e ust. 1 pkt 18a): Only on i… |
| PL-560 | source | `sources[0]` | O | CV-PL row 24 | Podstawy prawne oraz kluczowe terminy (KSeF, Ministerstwo Finansów) <https://ksef.podatki.gov.pl/informacje-o… |
| PL-561 | source | `sources[1]` | O | CV-PL row 25 | eInvoicing in Poland (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL… |
| PL-562 | source | `sources[2]` | O | CV-PL row 26 (KPMG replaced) | Przedłużenie odroczenia kar za błędy w stosowaniu KSeF do końca 2027 r. (Ministerstwo Finansów, 16 September … |
| PL-563 | source | `sources[3]` | O | CV-PL row 27 (Taxually replaced) | Ostatni etap wdrożenia KSeF: zmiany od 1 stycznia 2027 r. (Ministerstwo Finansów, 16 November 2026) <https://… |
| PL-564 | checklist | `pl-1` | O | CV-PL row 28 | Be able to receive invoices in KSeF. (deadline 2026-02-01) |
| PL-565 | checklist | `pl-2` | O | CV-PL row 29 | Issue invoices in KSeF. (deadline 2026-02-01) |
| PL-566 | checklist | `pl-3` | O | CV-PL row 30 | Issue invoices in KSeF. (deadline 2026-04-01) |
| PL-567 | checklist | `pl-4` | O | CV-PL row 31 (who edited) | Issue invoices in KSeF. (deadline 2027-01-01) |
| PL-568 | checklist | `pl-5` | S | CV-PL row 32 (substance O; the Sejm date and Senate print no. stay S, so the item stays S (GV4-2)) | Check invoices before sending them. Penalties for KSeF errors (art. 106ni) apply from 1 January 2027 under cu… |
| PL-767 | timeline-node | `pl-2026` | O | CV-PL row 33 | 2026-02-01 [in-force] Poland: KSeF for large taxpayers: KSeF issuing started on 1 February 2026 for large tax… |
| PL-871 | legal-act | `pl.main` | O | CV-PL row 34 (cleared with edit: Dz.U. 2026 poz. 1263) | Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług (VAT Act) (Dz.U. 2026 poz. 1263 (consolidated tex… |
| PL-872 | legal-row | `pl.content` | O | CV-PL row 35 (new row) | art. 106e ust. 1 |
| PL-873 | legal-row | `pl.deadline` | O | CV-PL row 36 (new row) | art. 106i ust. 1 (by the 15th day of the month after the supply); a KSeF invoice counts as issued on the day … |
| PL-874 | legal-row | `pl.simplified` | O | CV-PL row 37 (new row) | art. 106e ust. 5 pkt 3 and ust. 6 (up to PLN 450 or EUR 100) |
| PL-875 | legal-row | `pl.retention` | O | CV-PL row 38 (new row) | arts. 112 and 112a (until the tax liability becomes time-barred) |
| PL-876 | legal-row | `pl.einvoice` | O | CV-PL row 39 (new row) | arts. 106ga (duty to issue structured invoices in KSeF, exclusions in ust. 2), 106gb (issue and receipt in KS… |
| PL-877 | legal-row | `pl.reverse` | O | CV-PL row 40 (new row) | art. 17 ust. 1 pkt 4 and 5 and ust. 1a (buyer accounts for VAT when the supplier is not established in Poland… |
| PL-878 | legal-row | `pl.rates` | O | CV-PL row 41 (new row) | art. 41 ust. 1, 2 and 2a with art. 146ef ust. 1 (23%, 8% for Annex 3, 5% for Annex 10) |
| PL-879 | legal-row | `pl.oss` | O | CV-PL row 42 (new row) | Dział XII: rozdział 6a (union scheme, arts. 130a–130d), rozdział 7 (non-union scheme, from art. 131), rozdzia… |
| PL-880 | legal-row | `pl.smallbiz` | O | CV-PL row 43 (new row) | art. 113 ust. 1 (exemption up to PLN 240,000 of sales a year); art. 113a (cross-border SME scheme) |
| PL-881 | legal-row | `pl.reporting` | O | CV-PL row 44 (new row) | art. 109 ust. 3b with art. 99 ust. 11c (monthly VAT records sent electronically with the return, JPK_VAT) |
| PL-882 | legal-row | `pl.penalties` | O | CV-PL row 45 (new row) | art. 106ni (KSeF penalties of up to 100% of the VAT on the invoice, or up to 18.7% of the total where no VAT … |
| PL-1196 | oss-portal | `PORTALS.PL` | O | GV4-4 | OSS portal address |
| PL-1375 | product-rate | `food.PL` | O | CV-PL row 46 (cleared with edit) | food: see note (Most basic foods (Annex 10 items 1–18: e.g. meat, dairy, vegetables, fruit, cereals, bakery p… |
| PL-1376 | product-rate | `restaurant.PL` | O | CV-PL row 47 (cleared with edit) | restaurant: 8% (Drinks not listed in Annex 3 or 10, unprocessed goods, and meals containing excluded items (e… |
| PL-1377 | product-rate | `books.PL` | O | CV-PL row 48 (cleared with edit) | books: 5% (Printed and electronic books are taxed at 5%. Newspapers and periodicals are taxed at 8%, except r… |
| PL-1378 | product-rate | `medicines.PL` | O | CV-PL row 49 (cleared with edit) | medicines: 8% (Applies to medicinal products authorised in Poland or by the EU.) |
| PL-1379 | product-rate | `air.PL` | O | CV-PL row 50 (cleared with edit) | air: see note (Domestic air passenger transport is taxed at 8%. Flights to or from a place outside Poland are… |
| PL-1380 | product-rate | `transport.PL` | O | CV-PL row 51 (cleared with edit) | transport: 8% (Covers rail, urban and suburban, taxi, other land, sea and inland water passenger transport. I… |
| PL-1381 | product-rate | `accommodation.PL` | O | CV-PL row 52 (cleared with edit) | accommodation: 8% |
| PL-1382 | product-rate | `culture.PL` | O | CV-PL row 53 (cleared with edit) | culture: 8% (Admission only. Cultural services of public bodies and registered cultural institutions are exem… |

### DE Germany (wave 2): 85 items: O 13, S 22, U 0, L 50

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| DE-206 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 19% |
| DE-207 | status | `b2b.status` | S |  | B2B phased: Domestic B2B e-invoicing is being phased in: every business must receive e-invoices since 1 Jan… |
| DE-208 | detail | `b2b.details[0]` | L |  | Applies to supplies between businesses established in Germany (section 14 UStG). Since 2025 an “e-invoice” … |
| DE-209 | detail | `b2b.details[1]` | L |  | Until 31 December 2026 any supplier may still issue paper invoices, or a PDF if the customer agrees. |
| DE-210 | detail | `b2b.details[2]` | S | GV1-3 | From 1 January 2027 suppliers whose total turnover in 2026 exceeded €800,000 must issue e-invoices. Smaller… |
| DE-211 | detail | `b2b.details[3]` | S | GV1-3 | From 1 January 2028 all domestic B2B invoices must be e-invoices. |
| DE-212 | detail | `b2b.details[4]` | L |  | Out of scope: invoices up to €250, passenger tickets, and supplies that are VAT-exempt under section 4 nos.… |
| DE-213 | detail | `b2b.details[5]` | L |  | No platform or network is prescribed. Email, a portal or Peppol are all acceptable, and the customer’s cons… |
| DE-214 | detail | `b2b.details[6]` | S | GV1-3 | Issuing another kind of invoice where an e-invoice was required is not an administrative offence under § 26… |
| DE-215 | format | `b2b.formats` | L |  | XRechnung (UBL or CII); ZUGFeRD 2.0.1 or later (not the MINIMUM or BASIC-WL profiles); Another EN 16931-com… |
| DE-216 | channel | `b2b.channel` | L |  | Any: email, portal or Peppol |
| DE-217 | status | `b2c.status` | O | GV4-1 row 17 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| DE-218 | detail | `b2c.details[0]` | L |  | There is no general obligation to invoice a private individual. The exception is work on real property (for… |
| DE-219 | detail | `b2c.details[1]` | L |  | An invoice to a consumer may be on paper, or electronic if the consumer agrees. |
| DE-220 | status | `b2g.status` | O | GV4-1 row 18 | B2G mandatory: E-invoicing is mandatory for suppliers to federal authorities since 27 November 2020. Rules … |
| DE-221 | detail | `b2g.details[0]` | L |  | Direct orders with an order value up to €1,000 are exempt. |
| DE-222 | detail | `b2g.details[1]` | L |  | The invoice must be an XRechnung (or another EN 16931 format meeting the same requirements) and must quote … |
| DE-223 | detail | `b2g.details[2]` | L |  | Several states also oblige suppliers to e-invoice; others only require their authorities to accept e-invoic… |
| DE-224 | format | `b2g.formats` | L |  | XRechnung |
| DE-225 | channel | `b2g.channel` | L |  | Federal portals ZRE or OZG-RE, or Peppol |
| DE-226 | simplified | `simplified` | L |  | A small-value invoice (Kleinbetragsrechnung) is allowed up to €250 including VAT. It needs only the supplie… |
| DE-227 | key-date | `timeline[0]` | O | GV4-2 DE.timeline[0] | 27 Nov 2020: E-invoicing mandatory for suppliers to federal authorities. |
| DE-228 | key-date | `timeline[1]` | S | GV1-3 | 1 Jan 2025: All domestic businesses must be able to receive e-invoices; “e-invoice” redefined as a structur… |
| DE-229 | key-date | `timeline[2]` | O | GV4-2 DE.timeline[2] | 31 Dec 2026: End of the general transition period for paper and PDF invoices. Extended to 31 Dec 2027 for i… |
| DE-230 | key-date | `timeline[3]` | S | GV1-3 | 1 Jan 2027: Issuing mandatory for suppliers with 2026 turnover above €800,000. |
| DE-231 | key-date | `timeline[4]` | S | GV1-3 | 1 Jan 2028: Issuing mandatory for all domestic B2B supplies. |
| DE-232 | national-field | `national[0]` | L |  | Buyer reference (Leitweg-ID) (BT-10; XRechnung): Mandatory in XRechnung. Public authorities give their Leit… |
| DE-233 | national-field | `national[1]` | L |  | Buyer reference (BT-10; XRechnung): Mandatory in XRechnung; between businesses any agreed reference can be … |
| DE-234 | national-field | `national[2]` | L |  | Supplier contact: name, telephone and email (BG-6 (BT-41 to BT-43); XRechnung): All three are mandatory in … |
| DE-235 | rule | `rules[0]` | L |  | Who must be invoiced: An invoice is mandatory for supplies to other businesses and to legal entities. Consu… |
| DE-236 | rule | `rules[1]` | L |  | Deadline: Issue the invoice within six months of the supply. For intra-Community supplies and reverse-charg… |
| DE-237 | rule | `rules[2]` | L |  | Reverse charge wording: Where the customer owes the VAT (section 13b UStG), charge no VAT and state “Steuer… |
| DE-238 | rule | `rules[3]` | L |  | Rates: 19% standard; 7% for food, books, accommodation and, since 1 January 2026, restaurant meals (not dri… |
| DE-239 | rule | `rules[4]` | L |  | Small businesses (section 19 UStG): A Kleinunternehmer charges no VAT and must note the exemption on the in… |
| DE-240 | rule | `rules[5]` | L |  | Self-billing: An invoice issued by the customer must be labelled “Gutschrift”. |
| DE-241 | rule | `rules[6]` | L |  | Retention: Keep invoices for 8 years. An e-invoice must be stored in its original structured form. Consumer… |
| DE-242 | rule | `rules[7]` | L |  | E-invoice or PDF: Only a structured EN 16931 file is an e-invoice. A ZUGFeRD file counts because of its emb… |
| DE-243 | sector-note | `sectorNotes.airlines.all[0]` | L |  | Special rules apply to international air passenger transport. |
| DE-244 | sector-note | `sectorNotes.retail.b2c[0]` | L |  | Shops with an electronic till must hand every customer a receipt (Belegausgabepflicht). No invoice is needed. |
| DE-245 | sector-note | `sectorNotes.retail.b2b[0]` | L |  | Purchases up to €250 including VAT can be documented with a small-value invoice or receipt, which is outsid… |
| DE-246 | sector-note | `sectorNotes.wholesale.b2b[0]` | L |  | Wholesale invoices are almost always above €250, so they fall under the e-invoicing phase-in in full. |
| DE-247 | sector-note | `sectorNotes.construction.b2b[0]` | L |  | Construction services supplied to another construction business fall under the reverse charge of section 13… |
| DE-248 | sector-note | `sectorNotes.construction.b2c[0]` | L |  | Work on real property must be invoiced to consumers within six months, and the invoice must state that the … |
| DE-249 | sector-note | `sectorNotes.hospitality.all[0]` | L |  | The sample uses items taxed at 19%. Accommodation and restaurant meals are taxed at 7%; drinks at 19%. An i… |
| DE-250 | sector-note | `sectorNotes.ecommerce.b2c[0]` | L |  | Online sales to German consumers need no VAT invoice, though most webshops send one with the order. |
| DE-251 | sector-note | `sectorNotes.services.b2b[0]` | L |  | For ongoing services, state the period covered; the month of supply is sufficient as the time of supply. |
| DE-252 | req-note | `reqNotes.sellerVat` | L |  | On a domestic invoice the supplier may show either its tax number (Steuernummer) or its VAT ID. |
| DE-253 | req-note | `reqNotes.supplyDate` | L |  | Germany requires the time of supply on every invoice, even when it is the same as the invoice date. Stating… |
| DE-254 | req-note | `reqNotes.lines` | L |  | Goods must be described by their customary trade name; a generic term such as “goods” is not enough. |
| DE-255 | req-note | `reqNotes.payment` | L |  | Payment instructions are mandatory in XRechnung. Agreed discounts for early payment (Skonto) must also be s… |
| DE-256 | airline | `airline` | L |  | {"domesticRate":null,"domesticBasis":null,"international":"Special rules apply to international air passeng… |
| DE-257 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Fragen und Antworten zur Einführung der obligatorischen E-Rechnung (BMF) <https://www.bundesfinanzministeri… |
| DE-258 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | BMF-Schreiben vom 15. Oktober 2026: obligatorische elektronische Rechnung <https://www.bundesfinanzminister… |
| DE-259 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | § 27 UStG, Allgemeine Übergangsvorschriften (gesetze-im-internet.de) <https://www.gesetze-im-internet.de/us… |
| DE-260 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | Peppol Authority Deutschland: FAQ (KoSIT) <https://xeinkauf.de/peppol/faq/> |
| DE-261 | source | `sources[4]` | S | GV3 §1 cleared link (search result) | eInvoicing in Germany (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| DE-262 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Gesetze im Internet: section 14 UStG <https://www.gesetze-im-internet.de/ustg_1980/__14.html> |
| DE-263 | checklist | `de-1` | S |  | Be able to receive structured e-invoices (XRechnung or ZUGFeRD). (deadline 2025-01-01) |
| DE-264 | checklist | `de-2` | S |  | Issue e-invoices for domestic B2B if your total turnover in 2026 was above €800,000. (deadline 2027-01-01) |
| DE-265 | checklist | `de-3` | S |  | Issue e-invoices for all domestic B2B supplies. (deadline 2028-01-01) |
| DE-266 | checklist | `de-4` | S | GV4-2 de-4 | Keep invoices for 8 years. (deadline null) |
| DE-267 | checklist | `de-5` | O | GV4-2 de-5 | Get the Leitweg-ID from the public buyer and send XRechnung. (deadline 2020-11-27) |
| DE-770 | timeline-node | `de-2027` | S | GV1-3 | 2027-01-01 [upcoming] Germany: issuing for businesses above €800,000: Businesses whose 2026 turnover exceed… |
| DE-773 | timeline-node | `de-2028` | S | GV1-3 | 2028-01-01 [upcoming] Germany: issuing for all domestic B2B: All domestic B2B invoices must be e-invoices f… |
| DE-823 | legal-act | `de.main` | S | GV1-3 | Umsatzsteuergesetz (UStG, Value Added Tax Act) UStG <https://www.gesetze-im-internet.de/ustg_1980/BJNR11953… |
| DE-824 | legal-row | `de.content` | L |  | (Not yet checked) |
| DE-825 | legal-row | `de.deadline` | S | GV1-3 | § 14(2) UStG (invoice within six months of the supply to a business); § 14a(1) and (3) UStG (by the 15th da… |
| DE-826 | legal-row | `de.simplified` | L |  | (Not yet checked) |
| DE-827 | legal-row | `de.retention` | L |  | (Not yet checked) |
| DE-828 | legal-row | `de.einvoice` | L |  | (Not yet checked) |
| DE-829 | legal-row | `de.reverse` | S | GV1-3 | section 13b UStG |
| DE-830 | legal-row | `de.rates` | L |  | (Not yet checked) |
| DE-831 | legal-row | `de.oss` | L |  | (Not yet checked) |
| DE-832 | legal-row | `de.smallbiz` | S | GV1-3 | section 19 UStG (limits of EUR 25,000 in the prior year and EUR 100,000 in the current year); section 34a U… |
| DE-833 | legal-row | `de.reporting` | L |  | (Not yet checked) |
| DE-834 | legal-row | `de.penalties` | L |  | (Not yet checked) |
| DE-1186 | oss-portal | `PORTALS.DE` | L |  | OSS portal address |
| DE-1295 | product-rate | `food.DE` | O | GV4-6 | food: item decides |
| DE-1296 | product-rate | `restaurant.DE` | O | GV4-6 | restaurant: 7% |
| DE-1297 | product-rate | `books.DE` | O | GV4-6 | books: 7% |
| DE-1298 | product-rate | `medicines.DE` | L |  | medicines: not yet source-checked |
| DE-1299 | product-rate | `air.DE` | O | GV4-6 | air: item decides |
| DE-1300 | product-rate | `transport.DE` | O | GV4-6 | transport: item decides |
| DE-1301 | product-rate | `accommodation.DE` | O | GV4-6 | accommodation: 7% |
| DE-1302 | product-rate | `culture.DE` | O | GV4-6 | culture: 7% |

### ES Spain (wave 2): 89 items: O 19, S 18, U 0, L 52

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| ES-660 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| ES-661 | status | `b2b.status` | O | GV4-1 row 40 | B2B planned: B2B e-invoicing is enacted by Real Decreto 238/2026 (BOE no. 79, 31 March 2026). |
| ES-662 | detail | `b2b.details[0]` | O | GV4-1 row 40 | It applies 12 months after Order HAC/1028/2026 entered into force (6 October 2026) for businesses whose vol… |
| ES-663 | detail | `b2b.details[1]` | L |  | Invoices can be exchanged through private e-invoicing platforms or the free public solution run by the tax … |
| ES-664 | detail | `b2b.details[2]` | L |  | The recipient must report the invoice status, including acceptance or rejection and full payment with its d… |
| ES-665 | detail | `b2b.details[3]` | L |  | Until then, a paper or PDF invoice meeting the Invoicing Regulation (RD 1619/2012) is valid; an e-invoice n… |
| ES-666 | format | `b2b.formats` | L |  | UBL; UN/CEFACT CII; EDIFACT; Facturae |
| ES-667 | channel | `b2b.channel` | L |  | Private e-invoicing platforms or the public solution (which uses UBL) |
| ES-668 | status | `b2c.status` | O | GV4-1 row 41 | B2C voluntary: No e-invoicing mandate for sales to consumers; RD 238/2026 covers only B2B. |
| ES-669 | detail | `b2c.details[0]` | L |  | Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normall… |
| ES-670 | detail | `b2c.details[1]` | O | GV4-1 row 3.7 | Invoicing software must be adapted by the end of the second Real Decreto 238/2026 period, that is before 6 … |
| ES-671 | status | `b2g.status` | O | GV4-1 row 42 | B2G mandatory: Mandatory since 15 January 2015 (Law 25/2013, art. 4) for companies and other listed entitie… |
| ES-672 | detail | `b2g.details[0]` | L |  | The invoice must be in Facturae format with an electronic signature and is submitted through an entry point… |
| ES-673 | detail | `b2g.details[1]` | L |  | The invoice must carry the three DIR3 codes that identify the receiving administration. |
| ES-674 | format | `b2g.formats` | L |  | Facturae 3.2.x (signed) |
| ES-675 | channel | `b2g.channel` | L |  | FACe, or the entry point of the region or municipality |
| ES-676 | simplified | `simplified` | L |  | A simplified invoice (factura simplificada) is allowed up to €400 including VAT, and up to €3,000 for retai… |
| ES-677 | key-date | `timeline[0]` | O | GV4-2 ES.timeline[0] | 15 Jan 2015: E-invoicing to public administrations mandatory (Facturae via FACe). |
| ES-678 | key-date | `timeline[1]` | O | GV4-2 ES.timeline[1] (derived date) | 20 Apr 2026: Real Decreto 238/2026 in force, 20 days after publication on 31 Mar 2026 (derived date). |
| ES-679 | key-date | `timeline[2]` | S | GV1-3 | 6 Oct 2026: Order HAC/1028/2026 on the public e-invoicing solution in force. |
| ES-680 | key-date | `timeline[3]` | S | GV1-3 | 6 Oct 2027: B2B e-invoicing mandatory for businesses with turnover above €8 million. |
| ES-681 | key-date | `timeline[4]` | S | GV1-3 | 6 Oct 2028: B2B e-invoicing mandatory for all other businesses. |
| ES-682 | key-date | `timeline[5]` | S | GV1-3 | 6 Oct 2028: Invoicing software must be adapted to VERI*FACTU. |
| ES-683 | change | `changes[0]` | S | GV1-3 | 2026-11-25: Real Decreto-ley 43/2026 ties the VERI*FACTU software deadline to the end of the second Real De… |
| ES-684 | change | `changes[1]` | O | GV4-2 ES.changes[1] (derived dates) | 2026-10-05: Order HAC/1028/2026 published in the BOE. B2B e-invoicing therefore applies from 6 October 2027… |
| ES-685 | national-field | `national[0]` | L |  | VERI*FACTU QR code and legend (—; RD 1007/2023): For invoices produced with invoicing software, which must … |
| ES-686 | national-field | `national[1]` | L |  | DIR3 codes of the administration (Facturae AdministrativeCentres; Law 25/2013; Facturae): Accounting office… |
| ES-687 | rule | `rules[0]` | L |  | Who must be invoiced: Every supply must be invoiced, including sales to consumers, with limited exceptions.… |
| ES-688 | rule | `rules[1]` | L |  | Deadline: Issue the invoice at the time of supply. Where the customer is a business, it may be issued by th… |
| ES-689 | rule | `rules[2]` | L |  | Mandatory wording: “Inversión del sujeto pasivo” for reverse charge, “Facturación por el destinatario” for … |
| ES-690 | rule | `rules[3]` | L |  | Rates: 21% standard; 10% for hospitality, passenger transport and most food; 4% for basic foodstuffs, books… |
| ES-691 | rule | `rules[4]` | L |  | Equivalence surcharge: Suppliers selling to sole-trader retailers under the recargo de equivalencia add a s… |
| ES-692 | rule | `rules[5]` | L |  | Territory: The Canary Islands, Ceuta and Melilla are outside the VAT territory. The Basque Country and Nava… |
| ES-693 | rule | `rules[6]` | L |  | SII: Businesses with turnover above €6 million, VAT groups and monthly-refund taxpayers report invoice reco… |
| ES-694 | rule | `rules[7]` | L |  | Retention: Keep invoices for 4 years for tax purposes; the Commercial Code requires 6 years for accounting … |
| ES-695 | sector-note | `sectorNotes.airlines.all[0]` | L |  | Domestic passenger transport is taxed at 10%. |
| ES-696 | sector-note | `sectorNotes.airlines.all[1]` | L |  | Passenger transport by air from or to an airport outside the VAT territory is exempt, including connecting … |
| ES-697 | sector-note | `sectorNotes.retail.b2c[0]` | L |  | Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including… |
| ES-698 | sector-note | `sectorNotes.retail.b2b[0]` | L |  | A business customer who wants to deduct the VAT needs either a full invoice or a “qualified” simplified inv… |
| ES-699 | sector-note | `sectorNotes.wholesale.b2b[0]` | L |  | If the customer is a sole-trader retailer under the equivalence surcharge scheme, add the surcharge and sho… |
| ES-700 | sector-note | `sectorNotes.construction.b2b[0]` | L |  | Construction and renovation work supplied to a developer or main contractor falls under the reverse charge … |
| ES-701 | sector-note | `sectorNotes.construction.b2c[0]` | L |  | Renovation of private homes can qualify for the 10% rate when the conditions on materials are met. |
| ES-702 | sector-note | `sectorNotes.hospitality.all[0]` | L |  | The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplifie… |
| ES-703 | sector-note | `sectorNotes.ecommerce.b2c[0]` | L |  | Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT. |
| ES-704 | sector-note | `sectorNotes.services.b2b[0]` | L |  | Professionals invoicing Spanish businesses usually also show the income tax withholding (retención de IRPF)… |
| ES-705 | req-note | `reqNotes.sellerVat` | L |  | On domestic invoices the Spanish tax number (NIF) is used; the ES-prefixed VAT ID is needed for intra-EU tr… |
| ES-706 | req-note | `reqNotes.buyerVat` | L |  | Spain requires the recipient’s NIF on every full invoice to a business or professional. |
| ES-707 | req-note | `reqNotes.number` | L |  | Separate series are mandatory for corrective invoices and for invoices issued by the recipient or a third p… |
| ES-708 | airline | `airline` | L |  | {"domesticRate":10,"domesticBasis":"Domestic passenger transport: 10%","international":"Passenger transport… |
| ES-709 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Calendario de implantación de la factura electrónica (Agencia Tributaria) <https://sede.agenciatributaria.g… |
| ES-710 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Spain (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITA… |
| ES-711 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | BOE: Real Decreto 238/2026 (BOE-A-2026-7295) <https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295> |
| ES-712 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | BOE: Orden HAC/1028/2026 (BOE-A-2026-20587) <https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587> |
| ES-713 | source | `sources[4]` | S | GV3 §1 cleared link (search result) | BOE: Ley 25/2013 (BOE-A-2013-13722) <https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722> |
| ES-714 | source | `sources[5]` | S | GV3 §1 cleared link (search result) | BOE: Real Decreto-ley 43/2026 (BOE-A-2026-24701) <https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701> |
| ES-715 | source | `sources[6]` | L | shown as "Other sources (not yet verified as official)" | BOE: Real Decreto 238/2026 <https://www.boe.es/eli/es/rd/2026/03/25/238/con> |
| ES-716 | source | `sources[7]` | L | shown as "Other sources (not yet verified as official)" | Agencia Tributaria: nota informativa sobre el RD de facturación <https://www3.agenciatributaria.gob.es/stat… |
| ES-717 | source | `sources[8]` | L | shown as "Other sources (not yet verified as official)" | Cuatrecasas: aprobado el Reglamento de facturación electrónica obligatoria B2B <https://www.cuatrecasas.com… |
| ES-718 | source | `sources[9]` | L | shown as "Other sources (not yet verified as official)" | B2Brouter: plazos de la factura electrónica B2B <https://www.b2brouter.net/es/plazos-obligatoriedad-factura… |
| ES-719 | source | `sources[10]` | L | shown as "Other sources (not yet verified as official)" | Agencia Tributaria: Orden HAC/1028/2026 <https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/noved… |
| ES-720 | source | `sources[11]` | L | shown as "Other sources (not yet verified as official)" | Fieldfisher: VERI*FACTU, aplazamiento a octubre de 2028 <https://www.fieldfisher.com/es-es/locations/espana… |
| ES-721 | source | `sources[12]` | L | shown as "Other sources (not yet verified as official)" | Agencia Tributaria: nota informativa sobre la ampliación del plazo de adaptación (VERI*FACTU) <https://sede… |
| ES-722 | checklist | `es-1` | S |  | Choose a private e-invoicing platform or the tax agency's public solution. (deadline 2027-10-06) |
| ES-723 | checklist | `es-2` | S |  | Choose a private e-invoicing platform or the tax agency's public solution. (deadline 2028-10-06) |
| ES-724 | checklist | `es-3` | O | GV4-2 es-3 | From 6 Oct 2027 (turnover above €8 million), attach a legible PDF copy to each e-invoice for 12 months, unl… |
| ES-725 | checklist | `es-4` | S |  | Adapt invoicing software to VERI*FACTU. (deadline 2028-10-06) |
| ES-726 | checklist | `es-6` | O | GV4-2 es-6 | Send Facturae 3.2 invoices with an advanced electronic signature through FACe. (deadline 2015-01-15) |
| ES-776 | timeline-node | `es-2027` | S | GV1-3 | 2027-10-06 [upcoming] Spain: B2B e-invoicing above €8 million: Under Real Decreto 238/2026, businesses with… |
| ES-835 | legal-act | `es.main` | S | GV1-3 | Ley 37/1992, de 28 de diciembre, del Impuesto sobre el Valor Añadido BOE-A-1992-28740 <https://www.boe.es/b… |
| ES-836 | legal-row | `es.content` | L |  | (Not yet checked) |
| ES-837 | legal-row | `es.deadline` | L |  | (Not yet checked) |
| ES-838 | legal-row | `es.simplified` | L |  | (Not yet checked) |
| ES-839 | legal-row | `es.retention` | L |  | (Not yet checked) |
| ES-840 | legal-row | `es.einvoice` | L |  | (Not yet checked) |
| ES-841 | legal-row | `es.reverse` | S | GV1-3 | art. 84, Uno.2 (operations by non-established persons) |
| ES-842 | legal-row | `es.rates` | L |  | (Not yet checked) |
| ES-843 | legal-row | `es.oss` | L |  | (Not yet checked) |
| ES-844 | legal-row | `es.smallbiz` | L |  | (Not yet checked) |
| ES-845 | legal-row | `es.reporting` | L |  | (Not yet checked) |
| ES-846 | legal-row | `es.penalties` | L |  | (Not yet checked) |
| ES-1201 | oss-portal | `PORTALS.ES` | S | GV4-4 | OSS portal address |
| ES-1415 | product-rate | `food.ES` | O | GV4-6 | food: item decides |
| ES-1416 | product-rate | `restaurant.ES` | O | GV4-6 | restaurant: 10% |
| ES-1417 | product-rate | `books.ES` | O | GV4-6 | books: 4% |
| ES-1418 | product-rate | `medicines.ES` | O | GV4-6 | medicines: 4% |
| ES-1419 | product-rate | `air.ES` | O | GV4-6 | air: 10% |
| ES-1420 | product-rate | `transport.ES` | O | GV4-6 | transport: 10% |
| ES-1421 | product-rate | `accommodation.ES` | O | GV4-6 | accommodation: 10% |
| ES-1422 | product-rate | `culture.ES` | O | GV4-6 | culture: 10% |

### FR France (wave 2): 54 items: O 4, S 17, U 0, L 33

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| FR-174 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 20% |
| FR-175 | status | `b2b.status` | S |  | B2B phased: Domestic B2B e-invoicing started on 1 September 2026 and completes on 1 September 2027. |
| FR-176 | detail | `b2b.details[0]` | S | GV1-3 | Since 1 September 2026 every business established in France must be able to receive e-invoices; large and m… |
| FR-177 | detail | `b2b.details[1]` | S | GV1-3 | SMEs and micro-enterprises must issue from 1 September 2027. |
| FR-178 | detail | `b2b.details[2]` | L |  | Invoices are exchanged through an approved platform (Plateforme Agréée), not directly between the parties. |
| FR-179 | detail | `b2b.details[3]` | L |  | New mandatory mentions: customer SIREN, delivery address if different from the billing address, nature of t… |
| FR-180 | format | `b2b.formats` | L |  | Factur-X; UBL; UN/CEFACT CII |
| FR-181 | channel | `b2b.channel` | L |  | Plateforme Agréée (PA) |
| FR-182 | status | `b2c.status` | O | GV4-1 row 15 | B2C phased: No e-invoice goes to the consumer, but B2C sales fall under e-reporting on the same timetable. |
| FR-183 | detail | `b2c.details[0]` | L |  | Transaction and payment data for B2C sales are reported to the tax authority through an approved platform. |
| FR-184 | channel | `b2c.channel` | L |  | E-reporting through a Plateforme Agréée |
| FR-185 | status | `b2g.status` | O | GV4-1 row 16 | B2G mandatory: E-invoicing to public bodies has been mandatory for all suppliers since 2020. |
| FR-186 | detail | `b2g.details[0]` | L |  | The public body’s SIRET and, where it asks for them, the service code and commitment number must be quoted. |
| FR-187 | format | `b2g.formats` | L |  | Factur-X; UBL; CII |
| FR-188 | channel | `b2g.channel` | L |  | Chorus Pro |
| FR-189 | simplified | `simplified` | L |  | A simplified invoice is allowed up to €150 excluding VAT. |
| FR-190 | key-date | `timeline[0]` | O | GV4-2 FR.timeline[0] | 2020: B2G e-invoicing through Chorus Pro mandatory for all suppliers. |
| FR-191 | key-date | `timeline[1]` | S | GV1-3 | 1 Sep 2026: All businesses receive; large and mid-sized enterprises issue and e-report. |
| FR-192 | key-date | `timeline[2]` | S | GV1-3 | 1 Sep 2027: SMEs and micro-enterprises issue and e-report. |
| FR-193 | national-field | `national[0]` | L |  | Supplier and customer SIREN (BT-30 / BT-47; Art. 242 nonies A, annex II CGI): Used to route the invoice thr… |
| FR-194 | national-field | `national[1]` | L |  | Nature of the transaction (BT-22 (note); Art. 242 nonies A, annex II CGI): Goods, services, or both. |
| FR-195 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Je découvre la facturation électronique (impots.gouv.fr) <https://www.impots.gouv.fr/professionnel/je-decou… |
| FR-196 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Réforme de la facturation électronique: documents de référence (DGFiP) <https://www.impots.gouv.fr/sites/de… |
| FR-197 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Décret n° 2026-677 du 27 juillet 2026 relatif à la généralisation de la facturation électronique (Légifranc… |
| FR-198 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | eInvoicing in France (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGIT… |
| FR-199 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | VATupdate: French e-invoicing mandate briefing <https://www.vatupdate.com/2026/06/30/french-e-invoicing-man… |
| FR-200 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Avalara: French e-invoicing mandate readiness <https://www.avalara.com/blog/en/europe/2026/07/french-e-invo… |
| FR-201 | checklist | `fr-1` | S |  | Be able to receive e-invoices. (deadline 2026-09-01) |
| FR-202 | checklist | `fr-2` | S |  | Choose an approved platform (Plateforme Agréée). (deadline 2026-09-01) |
| FR-203 | checklist | `fr-3` | S |  | Issue e-invoices and report transaction data. (deadline 2026-09-01) |
| FR-204 | checklist | `fr-4` | S |  | Issue e-invoices and report transaction data. (deadline 2027-09-01) |
| FR-205 | checklist | `fr-5` | S | GV4-2 fr-5 (economie.gouv.fr) | Add the customer's SIREN, the operation category and the VAT-on-debits option to your invoice data. (deadli… |
| FR-769 | timeline-node | `fr-2026` | S | GV1-3 | 2026-09-01 [in-force] France: receiving for all, issuing for large and mid-sized businesses: From 1 Septemb… |
| FR-859 | legal-act | `fr.main` | L |  | Code général des impôts (VAT provisions) CGI <> |
| FR-860 | legal-row | `fr.content` | S | GV1-3 | Annexe II, art. 242 nonies A |
| FR-861 | legal-row | `fr.deadline` | L |  | (Not yet checked) |
| FR-862 | legal-row | `fr.simplified` | L |  | (Not yet checked) |
| FR-863 | legal-row | `fr.retention` | L |  | (Not yet checked) |
| FR-864 | legal-row | `fr.einvoice` | L |  | (Not yet checked) |
| FR-865 | legal-row | `fr.reverse` | L |  | (Not yet checked) |
| FR-866 | legal-row | `fr.rates` | L |  | (Not yet checked) |
| FR-867 | legal-row | `fr.oss` | L |  | (Not yet checked) |
| FR-868 | legal-row | `fr.smallbiz` | S | GV1-3 | arts. 293 B and 293 B ter |
| FR-869 | legal-row | `fr.reporting` | L |  | (Not yet checked) |
| FR-870 | legal-row | `fr.penalties` | L |  | (Not yet checked) |
| FR-1185 | oss-portal | `PORTALS.FR` | L |  | OSS portal address |
| FR-1287 | product-rate | `food.FR` | L |  | food: not yet source-checked |
| FR-1288 | product-rate | `restaurant.FR` | L |  | restaurant: not yet source-checked |
| FR-1289 | product-rate | `books.FR` | L |  | books: not yet source-checked |
| FR-1290 | product-rate | `medicines.FR` | L |  | medicines: not yet source-checked |
| FR-1291 | product-rate | `air.FR` | L |  | air: not yet source-checked |
| FR-1292 | product-rate | `transport.FR` | L |  | transport: not yet source-checked |
| FR-1293 | product-rate | `accommodation.FR` | L |  | accommodation: not yet source-checked |
| FR-1294 | product-rate | `culture.FR` | L |  | culture: not yet source-checked |

### GR Greece (wave 3): 50 items: O 3, S 14, U 0, L 33

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| GR-268 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 24% |
| GR-269 | status | `b2b.status` | S |  | B2B mandatory: B2B e-invoicing is mandatory: large businesses since 2 March 2026, all other businesses sinc… |
| GR-270 | detail | `b2b.details[0]` | L |  | Large businesses are those with revenue above €1 million in 2023. For all others the start was moved from 1… |
| GR-271 | detail | `b2b.details[1]` | L |  | Invoices are issued through a certified e-invoicing provider or the tax authority’s free applications (timo… |
| GR-272 | detail | `b2b.details[2]` | L |  | The mandate also covers B2B sales to customers outside the EU. |
| GR-273 | format | `b2b.formats` | L |  | EN 16931-based format of the certified providers |
| GR-274 | channel | `b2b.channel` | L |  | Certified providers, or the timologio and myDATAapp applications |
| GR-275 | status | `b2c.status` | O | GV4-1 row 19 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| GR-276 | detail | `b2c.details[0]` | L |  | Retail receipts are issued from fiscal devices connected to myDATA. |
| GR-277 | status | `b2g.status` | O | GV4-1 row 20 | B2G mandatory: Mandatory for contracts over EUR 2,500, phased in for award procedures begun from 13 Septemb… |
| GR-278 | format | `b2g.formats` | L |  | EN 16931 (Greek CIUS) |
| GR-279 | channel | `b2g.channel` | L |  | Certified providers |
| GR-280 | simplified | `simplified` | L |  | A simplified invoice is allowed up to €100. |
| GR-281 | key-date | `timeline[0]` | L |  | 2023–2025: B2G e-invoicing phased in. |
| GR-282 | key-date | `timeline[1]` | S | GV1-3 | 2 Mar 2026: B2B e-invoicing mandatory for large businesses. |
| GR-283 | key-date | `timeline[2]` | S | GV1-3 | 2 Nov 2026: B2B e-invoicing mandatory for all other businesses. |
| GR-284 | key-date | `timeline[3]` | S | GV1-3 | 31 Jan 2027: End of the transition period. |
| GR-285 | change | `changes[0]` | S | GV1-3 | 2026-09-30: Decision A.1197/2026 moved the start of the second phase from 1 October to 2 November 2026 and … |
| GR-286 | national-field | `national[0]` | L |  | myDATA registration number (MARK), unique ID and QR code (myDATA; myDATA (AADE)): Assigned when the invoice… |
| GR-287 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | ΑΑΔΕ Δελτίο Τύπου 30/09/2026 (new deadlines for mandatory e-invoicing) <https://www.aade.gr/sites/default/f… |
| GR-288 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Mandatory electronic invoicing: frequently asked questions (AADE) <https://www.aade.gr/en/mandatory-electro… |
| GR-289 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Greece (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGIT… |
| GR-290 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | KPMG: Greece, implementation of mandatory e-invoicing postponed <https://kpmg.com/us/en/taxnewsflash/news/2… |
| GR-291 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Comarch: Greece extends B2B e-invoicing deadline for large enterprises <https://www.comarch.com/trade-and-s… |
| GR-292 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Taxheaven: decision A.1197/2026 <https://www.taxheaven.gr/circulars/55463/a-1197-2026> |
| GR-293 | checklist | `gr-1` | S |  | Issue e-invoices through a certified provider, timologio or myDATAapp. (deadline 2026-03-02) |
| GR-294 | checklist | `gr-2` | S |  | Issue e-invoices through a certified provider, timologio or myDATAapp. (deadline 2026-11-02) |
| GR-295 | checklist | `gr-3` | S | GV4-2 gr-3 | From 1 February 2027, use only a certified provider or the AADE applications. (deadline 2027-02-01) |
| GR-768 | timeline-node | `gr-2026` | S | GV1-3 | 2026-03-02 [in-force] Greece: B2B e-invoicing for large businesses: Large businesses started on 2 March 202… |
| GR-991 | legal-act | `gr.main` | S | GV4-3/7 | Κώδικας Φόρου Προστιθέμενης Αξίας (VAT Code) ν. 5144/2024, ΦΕΚ Α' 162/11.10.2024 <https://api.et.gr/apiFEK/… |
| GR-992 | legal-row | `gr.content` | L |  | (Not yet checked) |
| GR-993 | legal-row | `gr.deadline` | L |  | (Not yet checked) |
| GR-994 | legal-row | `gr.simplified` | L |  | (Not yet checked) |
| GR-995 | legal-row | `gr.retention` | L |  | (Not yet checked) |
| GR-996 | legal-row | `gr.einvoice` | L |  | (Not yet checked) |
| GR-997 | legal-row | `gr.reverse` | L |  | (Not yet checked) |
| GR-998 | legal-row | `gr.rates` | L |  | (Not yet checked) |
| GR-999 | legal-row | `gr.oss` | L |  | (Not yet checked) |
| GR-1000 | legal-row | `gr.smallbiz` | L |  | (Not yet checked) |
| GR-1001 | legal-row | `gr.reporting` | L |  | (Not yet checked) |
| GR-1002 | legal-row | `gr.penalties` | L |  | (Not yet checked) |
| GR-1187 | oss-portal | `PORTALS.GR` | S | GV4-4 | OSS portal address |
| GR-1303 | product-rate | `food.GR` | L |  | food: not yet source-checked |
| GR-1304 | product-rate | `restaurant.GR` | L |  | restaurant: not yet source-checked |
| GR-1305 | product-rate | `books.GR` | L |  | books: not yet source-checked |
| GR-1306 | product-rate | `medicines.GR` | L |  | medicines: not yet source-checked |
| GR-1307 | product-rate | `air.GR` | L |  | air: not yet source-checked |
| GR-1308 | product-rate | `transport.GR` | L |  | transport: not yet source-checked |
| GR-1309 | product-rate | `accommodation.GR` | L |  | accommodation: not yet source-checked |
| GR-1310 | product-rate | `culture.GR` | L |  | culture: not yet source-checked |

### IT Italy (wave 3): 92 items: O 17, S 13, U 0, L 62

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| IT-336 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 22% |
| IT-337 | status | `b2b.status` | S |  | B2B mandatory: E-invoicing is mandatory and fully in operation: every domestic B2B invoice must go through … |
| IT-338 | detail | `b2b.details[0]` | L |  | In force since 1 January 2019 for businesses resident or established in Italy, and since 1 January 2024 for… |
| IT-339 | detail | `b2b.details[1]` | L |  | The invoice must be an XML file in FatturaPA format. SdI checks it and delivers it to the customer. An invo… |
| IT-340 | detail | `b2b.details[2]` | L |  | SdI returns a delivery receipt, a failed-delivery notice or a rejection. A rejected invoice must be correct… |
| IT-341 | detail | `b2b.details[3]` | S | GV1-3 | The current technical specifications are version 1.9.1, in use until 1.10 applies. Version 1.10 was publish… |
| IT-342 | detail | `b2b.details[4]` | L |  | A PDF or paper copy can be given to the customer as a courtesy, but only the XML is the invoice. |
| IT-343 | format | `b2b.formats` | L |  | FatturaPA XML (format FPR12) |
| IT-344 | channel | `b2b.channel` | L |  | Sistema di Interscambio (SdI), reached by web portal, certified email (PEC) or an accredited channel |
| IT-345 | status | `b2c.status` | S |  | B2C mandatory: When an invoice is issued to a consumer, it must be an e-invoice sent through SdI. |
| IT-346 | detail | `b2c.details[0]` | L |  | Retailers and similar businesses need not invoice consumers unless the customer asks at the time of sale. T… |
| IT-347 | detail | `b2c.details[1]` | L |  | For a consumer, use recipient code 0000000 and the customer’s tax code (codice fiscale). The consumer finds… |
| IT-348 | format | `b2c.formats` | L |  | FatturaPA XML (format FPR12) |
| IT-349 | channel | `b2c.channel` | L |  | Sistema di Interscambio (SdI) |
| IT-350 | status | `b2g.status` | O | GV4-1 row 25 | B2G mandatory: E-invoicing to public administrations has been mandatory since 2014 for central bodies and 3… |
| IT-351 | detail | `b2g.details[0]` | L |  | A public body cannot accept or pay an invoice that did not arrive through SdI. |
| IT-352 | detail | `b2g.details[1]` | L |  | The invoice must carry the six-character office code (Codice Univoco Ufficio) and, for public contracts, th… |
| IT-353 | detail | `b2g.details[2]` | L |  | Most supplies to public bodies fall under split payment: the VAT is shown on the invoice but paid by the pu… |
| IT-354 | format | `b2g.formats` | L |  | FatturaPA XML (format FPA12) |
| IT-355 | channel | `b2g.channel` | L |  | Sistema di Interscambio (SdI) |
| IT-356 | simplified | `simplified` | L |  | A simplified invoice (fattura semplificata) is allowed up to €400 including VAT. It is also an e-invoice an… |
| IT-357 | key-date | `timeline[0]` | O | GV4-2 IT.timeline[0] | Jun 2014: B2G e-invoicing mandatory for all central government authorities. |
| IT-358 | key-date | `timeline[1]` | O | GV4-2 IT.timeline[1] | 31 Mar 2015: E-invoicing mandatory for suppliers to all public administrations. |
| IT-359 | key-date | `timeline[2]` | S | GV1-3 | 1 Jan 2019: E-invoicing through SdI mandatory for domestic B2B and B2C. |
| IT-360 | key-date | `timeline[3]` | O | GV4-2 IT.timeline[3] | 1 Jul 2022: Flat-rate taxpayers with revenue above €25,000 brought into e-invoicing. |
| IT-361 | key-date | `timeline[4]` | S | GV1-3 | 1 Jan 2024: All flat-rate taxpayers brought in. |
| IT-362 | key-date | `timeline[5]` | O | GV4-2 IT.timeline[5] (SdI technical specifications 1.10, change log) | 31 Mar 2026: FatturaPA technical specifications 1.9.1 (dated 31 Mar 2026), replaced by version 1.10 (dated … |
| IT-363 | key-date | `timeline[6]` | S | GV1-3 | 20 Nov 2026: FatturaPA technical specifications version 1.10 published, usable from 11 January 2027. |
| IT-364 | national-field | `national[0]` | L |  | Recipient code or certified email address (CodiceDestinatario / PECDestinatario; FatturaPA): The seven-char… |
| IT-365 | national-field | `national[1]` | L |  | Recipient code and customer’s tax code (CodiceDestinatario / CodiceFiscale; FatturaPA): For consumers the r… |
| IT-366 | national-field | `national[2]` | L |  | Office code of the public body (CodiceDestinatario (6 characters); FatturaPA): The Codice Univoco Ufficio f… |
| IT-367 | national-field | `national[3]` | L |  | Tender and project codes (CodiceCIG / CodiceCUP; Law 136/2010; FatturaPA): The CIG is required unless Law 1… |
| IT-368 | national-field | `national[4]` | L |  | VAT due date code (EsigibilitaIVA; Art. 17-ter DPR 633/1972): I for immediate, D for deferred, S for split … |
| IT-369 | national-field | `national[5]` | L |  | Supplier’s tax regime (RegimeFiscale; FatturaPA): Mandatory code; for example RF19 for flat-rate taxpayers. |
| IT-370 | national-field | `national[6]` | L |  | Supplier’s business register details (IscrizioneREA; Art. 2250 Civil Code; FatturaPA): Mandatory for compan… |
| IT-371 | national-field | `national[7]` | L |  | Stamp duty, where it applies (DatiBollo; DPR 642/1972): A €2 stamp duty is due on invoices above €77.47 for… |
| IT-372 | rule | `rules[0]` | L |  | Who must be invoiced: Every supply must be invoiced. Retailers, restaurants, hotels and similar businesses … |
| IT-373 | rule | `rules[1]` | L |  | Deadline: Send an immediate invoice to SdI within 12 days of the supply. A deferred invoice covering a mont… |
| IT-374 | rule | `rules[2]` | L |  | Reverse charge wording: State “inversione contabile” and use the matching Natura code (N6.x). No VAT is cha… |
| IT-375 | rule | `rules[3]` | L |  | Rates: 22% standard; 10% for hospitality, restaurants and some food and building work; 5% and 4% for basic … |
| IT-376 | rule | `rules[4]` | L |  | Cross-border transactions: Invoices to foreign customers are sent to SdI with recipient code XXXXXXX. Purch… |
| IT-377 | rule | `rules[5]` | L |  | Flat-rate taxpayers: Businesses in the regime forfettario charge no VAT, state this on the invoice, and usu… |
| IT-378 | rule | `rules[6]` | L |  | Retention: Keep invoices for 10 years. E-invoices must be kept in compliant digital preservation; the tax a… |
| IT-379 | sector-note | `sectorNotes.airlines.all[0]` | L |  | Passenger transport is taxed at 10% (Table A Part III no. 127-novies). |
| IT-380 | sector-note | `sectorNotes.airlines.all[1]` | L |  | The Italian part of an international flight is not taxable (art. 9 DPR 633/1972). |
| IT-381 | sector-note | `sectorNotes.retail.b2c[0]` | L |  | Shops normally issue a till document from a telematic cash register and send the daily takings to the tax a… |
| IT-382 | sector-note | `sectorNotes.retail.b2b[0]` | L |  | A business customer who asks for an invoice at the time of purchase must receive an e-invoice through SdI, … |
| IT-383 | sector-note | `sectorNotes.wholesale.b2b[0]` | L |  | Wholesalers with frequent deliveries often use a deferred invoice (document type TD24) covering the month’s… |
| IT-384 | sector-note | `sectorNotes.construction.b2b[0]` | L |  | Subcontracting in the building sector, and installation, completion, cleaning and demolition work on buildi… |
| IT-385 | sector-note | `sectorNotes.construction.b2c[0]` | L |  | Renovation of homes often qualifies for the 10% rate. |
| IT-386 | sector-note | `sectorNotes.hospitality.all[0]` | L |  | The sample uses items taxed at 22%. Hotel accommodation and restaurant services are taxed at 10%. |
| IT-387 | sector-note | `sectorNotes.ecommerce.b2c[0]` | L |  | Distance sales to Italian consumers are released from the invoice obligation unless the customer asks for one. |
| IT-388 | sector-note | `sectorNotes.services.b2b[0]` | L |  | Professionals usually also show withholding tax (ritenuta d’acconto) and any pension fund contribution in d… |
| IT-389 | req-note | `reqNotes.issueDate` | L |  | The date field must show the date of the supply. An immediate invoice can then be sent to SdI within 12 day… |
| IT-390 | req-note | `reqNotes.buyerVat` | L |  | Italy requires the customer’s VAT number on every B2B invoice, or the tax code (codice fiscale) for consume… |
| IT-391 | req-note | `reqNotes.rate` | L |  | Where no VAT is charged, the XML must give a Natura code explaining why, for example N3.2 for intra-EU supp… |
| IT-392 | req-note | `reqNotes.spec` | L |  | In FatturaPA these are FormatoTrasmissione (FPR12 or FPA12), TipoDocumento (TD01 for an invoice, TD04 for a… |
| IT-393 | req-note | `reqNotes.payment` | L |  | In FatturaPA payment details are optional, given as payment terms and method codes (for example MP05 for a … |
| IT-394 | airline | `airline` | L |  | {"domesticRate":10,"domesticBasis":"Table A Part III no. 127-novies","international":"The Italian part of a… |
| IT-395 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | La fattura elettronica e i servizi gratuiti dell'Agenzia (guida, dicembre 2025) <https://www.agenziaentrate… |
| IT-396 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Specifiche tecniche versione 1.10, utilizzabili dall’11 gennaio 2027 (Agenzia delle Entrate) <https://www.a… |
| IT-397 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Allegato A: specifiche tecniche vers. 1.10 <https://www.agenziaentrate.gov.it/portale/documents/d/guest/all… |
| IT-398 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | PEPPOL Authority: About us (AgID) <https://peppol.agid.gov.it/en/about-us/> |
| IT-399 | source | `sources[4]` | S | GV3 §1 cleared link (search result) | eInvoicing in Italy (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITA… |
| IT-400 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Fisco7: fattura elettronica, nuovo tracciato dal 15 maggio 2026 <https://www.fisco7.it/2026/05/fattura-elet… |
| IT-401 | source | `sources[6]` | L | shown as "Other sources (not yet verified as official)" | Informazione Fiscale: fattura elettronica 2026, cambiano le specifiche tecniche <https://www.informazionefi… |
| IT-402 | source | `sources[7]` | L | shown as "Other sources (not yet verified as official)" | Marosa: e-invoicing in Europe <https://marosavat.com/e-invoicing-in-europe> |
| IT-403 | checklist | `it-1` | O | GV4-2 it-1 | Send every domestic B2B and B2C invoice as a FatturaPA XML file through SdI. Flat-rate taxpayers: from 1 Ju… |
| IT-404 | checklist | `it-2` | O | GV4-2 it-2 | Send an immediate invoice to SdI within 12 days of the transaction; if the 12th day is a public holiday, by… |
| IT-405 | checklist | `it-3` | O | GV4-2 it-3 | Flag the €2 stamp duty in the file on VAT-exempt or out-of-scope e-invoices above €77.47. (deadline null) |
| IT-406 | checklist | `it-4` | O | GV4-2 it-4 (date only) | Quote the office code, the CIG and CUP codes where they apply, and apply split payment. (deadline 2015-03-31) |
| IT-847 | legal-act | `it.main` | S | GV1-3 | Decreto del Presidente della Repubblica 26 ottobre 1972, n. 633 (VAT decree) DPR 633/1972 <https://www.agen… |
| IT-848 | legal-row | `it.content` | L |  | (Not yet checked) |
| IT-849 | legal-row | `it.deadline` | L |  | (Not yet checked) |
| IT-850 | legal-row | `it.simplified` | L |  | (Not yet checked) |
| IT-851 | legal-row | `it.retention` | L |  | (Not yet checked) |
| IT-852 | legal-row | `it.einvoice` | L |  | (Not yet checked) |
| IT-853 | legal-row | `it.reverse` | S | GV1-3 | art. 17, sixth paragraph |
| IT-854 | legal-row | `it.rates` | L |  | (Not yet checked) |
| IT-855 | legal-row | `it.oss` | L |  | (Not yet checked) |
| IT-856 | legal-row | `it.smallbiz` | L |  | (Not yet checked) |
| IT-857 | legal-row | `it.reporting` | L |  | (Not yet checked) |
| IT-858 | legal-row | `it.penalties` | L |  | (Not yet checked) |
| IT-1190 | oss-portal | `PORTALS.IT` | O | GV4-4 | OSS portal address |
| IT-1327 | product-rate | `food.IT` | O | GV4-6 | food: item decides |
| IT-1328 | product-rate | `restaurant.IT` | O | GV4-6 | restaurant: 10% |
| IT-1329 | product-rate | `books.IT` | O | GV4-6 | books: 4% |
| IT-1330 | product-rate | `medicines.IT` | O | GV4-6 | medicines: 10% |
| IT-1331 | product-rate | `air.IT` | O | GV4-6 | air: 10% |
| IT-1332 | product-rate | `transport.IT` | O | GV4-6 | transport: 10% |
| IT-1333 | product-rate | `accommodation.IT` | L |  | accommodation: not yet source-checked |
| IT-1334 | product-rate | `culture.IT` | L |  | culture: not yet source-checked |

### RO Romania (wave 3): 49 items: O 1, S 19, U 0, L 29

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| RO-594 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| RO-595 | status | `b2b.status` | S |  | B2B mandatory: E-invoicing through the national RO e-Factura system is mandatory for domestic B2B, and only… |
| RO-596 | detail | `b2b.details[0]` | S | GV1-3 | Mandatory since 1 January 2024; since 1 July 2024 the e-Factura invoice is the only legal invoice between e… |
| RO-597 | detail | `b2b.details[1]` | S | GV1-3 | The invoice must be uploaded within 5 working days of issue. |
| RO-598 | detail | `b2b.details[2]` | L |  | Enforcement for small taxpayers was relaxed until 1 July 2026. |
| RO-599 | format | `b2b.formats` | L |  | RO_CIUS (UBL 2.1, EN 16931) |
| RO-600 | channel | `b2b.channel` | L |  | RO e-Factura, on the tax authority’s SPV portal |
| RO-601 | status | `b2c.status` | S |  | B2C mandatory: Invoices issued to consumers must also be sent to RO e-Factura, since 1 January 2025. |
| RO-602 | detail | `b2c.details[0]` | L |  | Law 88/2026, in force since 1 June 2026, made this optional again for individuals identified by personal nu… |
| RO-603 | detail | `b2c.details[1]` | L |  | Retail sales documented only with a till receipt are not affected. |
| RO-604 | format | `b2c.formats` | L |  | RO_CIUS (UBL 2.1) |
| RO-605 | channel | `b2c.channel` | L |  | RO e-Factura |
| RO-606 | status | `b2g.status` | S |  | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 July 2022. |
| RO-607 | format | `b2g.formats` | L |  | RO_CIUS (UBL 2.1) |
| RO-608 | channel | `b2g.channel` | L |  | RO e-Factura |
| RO-609 | key-date | `timeline[0]` | S | GV1-3 | 1 Jul 2022: B2G e-invoicing mandatory. |
| RO-610 | key-date | `timeline[1]` | S | GV1-3 | 1 Jan 2024: B2B invoices must be sent to RO e-Factura. |
| RO-611 | key-date | `timeline[2]` | S | GV1-3 | 1 Jul 2024: Only e-Factura invoices are valid for domestic B2B. |
| RO-612 | key-date | `timeline[3]` | S | GV1-3 | 1 Jan 2025: B2C invoices in scope. |
| RO-613 | key-date | `timeline[4]` | S | GV4-2 RO.timeline[4] | 1 Jan 2026: Upload deadline changed to 5 working days. |
| RO-614 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Romania (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| RO-615 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Sistemul național privind factura electronică RO e-Factura (Ministerul Finanțelor) <https://mfinante.gov.ro… |
| RO-616 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | OUG nr. 120/2021 (RO e-Factura), original text (ANAF) <https://static.anaf.ro/static/10/Anaf/legislatie/OUG… |
| RO-617 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | Codul fiscal (Portal Legislativ) <https://legislatie.just.ro/Public/DetaliiDocument/171282> |
| RO-618 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Fiscal Requirements: Romania clarifies RO e-Factura rules from July 2026 <https://www.fiscal-requirements.c… |
| RO-619 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Sovos: Romania B2B and B2C e-invoicing clarifications for 2026 <https://sovos.com/regulatory-updates/vat/ro… |
| RO-620 | source | `sources[6]` | L | shown as "Other sources (not yet verified as official)" | vatcalc: Romania updates RO e-Factura 2026 <https://vatcalc.com/romania/romania-updates-ro-e-factura-2026> |
| RO-621 | checklist | `ro-1` | S | GV4-2 ro-1 | Send each domestic B2B invoice to RO e-Factura within 5 working days of issue. (deadline 2026-01-01) |
| RO-1027 | legal-act | `ro.main` | L |  | Legea nr. 227/2015 privind Codul fiscal (Title VII, TVA) Legea 227/2015 <> |
| RO-1028 | legal-row | `ro.content` | S | GV4-3/7 | Cod fiscal art. 319 (mandatory content, incl. the mention 'taxare inversă'; paragraph number not yet checked) |
| RO-1029 | legal-row | `ro.deadline` | S | GV4-3/7 | art. 319(16) (the 15th of the month after the taxable event; seen in ANAF compilations of 2017 to 2019) |
| RO-1030 | legal-row | `ro.simplified` | L |  | (Not yet checked) |
| RO-1031 | legal-row | `ro.retention` | L |  | (Not yet checked) |
| RO-1032 | legal-row | `ro.einvoice` | S | GV4-3/7 | OUG 120/2021 as amended by OUG 89/2025: 5 working days from issue, from 1 January 2026 (article number not … |
| RO-1033 | legal-row | `ro.reverse` | S | GV4-3/7 | art. 331 (both supplier and customer VAT-registered); the invoice carries "taxare inversă" (art. 319(20)(m)) |
| RO-1034 | legal-row | `ro.rates` | L |  | (Not yet checked) |
| RO-1035 | legal-row | `ro.oss` | L |  | (Not yet checked) |
| RO-1036 | legal-row | `ro.smallbiz` | L |  | (Not yet checked) |
| RO-1037 | legal-row | `ro.reporting` | L |  | (Not yet checked) |
| RO-1038 | legal-row | `ro.penalties` | L |  | (Not yet checked) |
| RO-1198 | oss-portal | `PORTALS.RO` | L |  | No OSS portal address shown |
| RO-1391 | product-rate | `food.RO` | L |  | food: not yet source-checked |
| RO-1392 | product-rate | `restaurant.RO` | L |  | restaurant: not yet source-checked |
| RO-1393 | product-rate | `books.RO` | L |  | books: not yet source-checked |
| RO-1394 | product-rate | `medicines.RO` | L |  | medicines: not yet source-checked |
| RO-1395 | product-rate | `air.RO` | L |  | air: not yet source-checked |
| RO-1396 | product-rate | `transport.RO` | L |  | transport: not yet source-checked |
| RO-1397 | product-rate | `accommodation.RO` | L |  | accommodation: not yet source-checked |
| RO-1398 | product-rate | `culture.RO` | L |  | culture: not yet source-checked |

### IE Ireland (wave 4): 40 items: O 9, S 10, U 0, L 21

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| IE-318 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 23% |
| IE-319 | status | `b2b.status` | S |  | B2B planned: No B2B e-invoicing mandate today. Revenue plans a phased start from November 2028. |
| IE-320 | detail | `b2b.details[0]` | S | GV1-3 | Phase One on 1 November 2028 covers about 2,400 VAT-registered businesses managed by Revenue’s Large Corpor… |
| IE-321 | format | `b2b.formats` | L |  | EN 16931 (planned) |
| IE-322 | channel | `b2b.channel` | L |  | Peppol (planned) |
| IE-323 | status | `b2c.status` | O | GV4-1 row 23 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| IE-324 | status | `b2g.status` | O | GV4-1 row 24 | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| IE-325 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| IE-326 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| IE-327 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| IE-328 | simplified | `simplified` | O | GV4-7 C IE (s. 66(1)(b)) | A simplified invoice is allowed up to €100. |
| IE-329 | key-date | `timeline[0]` | S | GV1-3 | Nov 2028 (planned): Phase 1: large corporates issue; all businesses receive. |
| IE-330 | key-date | `timeline[1]` | S | GV1-3 | Nov 2029 (planned): Phase 2. |
| IE-331 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | VAT Modernisation: Implementation of eInvoicing in Ireland (Revenue, 2026) <https://www.revenue.ie/en/corpo… |
| IE-332 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Peppol (Revenue): Revenue intends to become the Peppol Authority from 1 January 2027 <https://www.revenue.i… |
| IE-333 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing and public bodies (Office of Government Procurement, Peppol Authority until the handover) <https… |
| IE-334 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | eInvoicing in Ireland (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| IE-335 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Revenue press release: Phase One of VAT modernisation <https://www.revenue.ie/en/corporate/press-office/pre… |
| IE-777 | timeline-node | `ie-2028` | S | GV1-3 | 2028-11-01 [upcoming] Ireland: phase 1 of domestic B2B e-invoicing: About 2,400 large corporates issue e-in… |
| IE-1015 | legal-act | `ie.main` | O | GV4-3/7 | Value-Added Tax Consolidation Act 2010 (No. 31 of 2010), revised text No. 31 of 2010 <https://revisedacts.l… |
| IE-1016 | legal-row | `ie.content` | O | GV4-3/7 | Reg. 20(2) of S.I. 639/2010 (as made) |
| IE-1017 | legal-row | `ie.deadline` | L |  | (Not yet checked) |
| IE-1018 | legal-row | `ie.simplified` | O | GV4-3/7 | s. 66(1)(b): a simplified invoice 'to the amount of € 100 or less, in respect of each such supply', when su… |
| IE-1019 | legal-row | `ie.retention` | O | GV4-3/7 | s. 84(3): 6 years from the date of the latest transaction the records relate to. Longer where the transacti… |
| IE-1020 | legal-row | `ie.einvoice` | O | GV4-3/7 | s. 66(2A) (controls on authenticity of origin, integrity of content, audit trail) |
| IE-1021 | legal-row | `ie.reverse` | L |  | (Not yet checked) |
| IE-1022 | legal-row | `ie.rates` | L |  | (Not yet checked) |
| IE-1023 | legal-row | `ie.oss` | L |  | (Not yet checked) |
| IE-1024 | legal-row | `ie.smallbiz` | L |  | (Not yet checked) |
| IE-1025 | legal-row | `ie.reporting` | L |  | (Not yet checked) |
| IE-1026 | legal-row | `ie.penalties` | L |  | (Not yet checked) |
| IE-1189 | oss-portal | `PORTALS.IE` | S | GV4-4 | OSS portal address |
| IE-1319 | product-rate | `food.IE` | L |  | food: not yet source-checked |
| IE-1320 | product-rate | `restaurant.IE` | L |  | restaurant: not yet source-checked |
| IE-1321 | product-rate | `books.IE` | L |  | books: not yet source-checked |
| IE-1322 | product-rate | `medicines.IE` | L |  | medicines: not yet source-checked |
| IE-1323 | product-rate | `air.IE` | L |  | air: not yet source-checked |
| IE-1324 | product-rate | `transport.IE` | L |  | transport: not yet source-checked |
| IE-1325 | product-rate | `accommodation.IE` | L |  | accommodation: not yet source-checked |
| IE-1326 | product-rate | `culture.IE` | L |  | culture: not yet source-checked |

### LU Luxembourg (wave 4): 42 items: O 4, S 9, U 0, L 29

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| LU-440 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 17% |
| LU-441 | status | `b2b.status` | S |  | B2B planned: No B2B e-invoicing mandate today. A bill would phase one in from 2028. |
| LU-442 | detail | `b2b.details[0]` | S | GV1-3 | Bill 8815 was filed on 30 July 2026. As drafted, all businesses must be able to receive e-invoices from 1 J… |
| LU-443 | format | `b2b.formats` | L |  | Peppol BIS Billing 3.0 (expected) |
| LU-444 | channel | `b2b.channel` | L |  | Peppol (expected) |
| LU-445 | status | `b2c.status` | O | GV4-1 row 30 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| LU-446 | status | `b2g.status` | O | GV4-1 row 31 | B2G mandatory: E-invoicing to public bodies has been mandatory for all suppliers since 18 March 2023. |
| LU-447 | detail | `b2g.details[0]` | L |  | Phased in by company size from May 2022. |
| LU-448 | format | `b2g.formats` | L |  | Peppol BIS Billing 3.0 |
| LU-449 | channel | `b2g.channel` | L |  | Peppol |
| LU-450 | simplified | `simplified` | L |  | A simplified invoice is allowed up to €100. |
| LU-451 | key-date | `timeline[0]` | O | GV4-2 LU.timeline[0] | 18 Mar 2023: B2G e-invoicing mandatory for all suppliers. |
| LU-452 | key-date | `timeline[1]` | S | GV1-3 | 30 Jul 2026: Bill 8815 on mandatory B2B e-invoicing filed. |
| LU-453 | change | `changes[0]` | S | GV1-3 | 2026-07-30: Bill 8815 on mandatory B2B e-invoicing filed in parliament. Not yet law. |
| LU-454 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| LU-455 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Submission of a draft law on e-invoicing between businesses (bill 8815, eFacturation) <https://efacturation… |
| LU-456 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Dossier parlementaire 8815 (Chambre des Députés) <https://www.chd.lu/fr/dossier/8815> |
| LU-457 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Luxembourg (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/D… |
| LU-458 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | KPMG Luxembourg: preparing for mandatory e-invoicing <https://kpmg.com/lu/en/insights/risk-and-regulation/h… |
| LU-459 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | EY: Luxembourg bill on mandatory e-invoicing <https://taxnews.ey.com/news/2026-1657> |
| LU-775 | timeline-node | `lu-2028` | S | GV1-3 | 2028-07-01 [proposed] Luxembourg: B2B e-invoicing bill: Bill 8815 was filed on 30 July 2026 and is in commi… |
| LU-1111 | legal-act | `lu.main` | L |  | Loi modifiée du 12 février 1979 concernant la taxe sur la valeur ajoutée Loi TVA 1979 <https://pfi.public.l… |
| LU-1112 | legal-row | `lu.content` | S | GV4-3/7 | art. 62(3) (definition of the invoice and its content; 2018 coordinated text, current version not checked) |
| LU-1113 | legal-row | `lu.deadline` | L |  | (Not yet checked) |
| LU-1114 | legal-row | `lu.simplified` | L |  | (Not yet checked) |
| LU-1115 | legal-row | `lu.retention` | L |  | (Not yet checked) |
| LU-1116 | legal-row | `lu.einvoice` | L |  | (Not yet checked) |
| LU-1117 | legal-row | `lu.reverse` | L |  | (Not yet checked) |
| LU-1118 | legal-row | `lu.rates` | L |  | (Not yet checked) |
| LU-1119 | legal-row | `lu.oss` | L |  | (Not yet checked) |
| LU-1120 | legal-row | `lu.smallbiz` | L |  | (Not yet checked) |
| LU-1121 | legal-row | `lu.reporting` | L |  | (Not yet checked) |
| LU-1122 | legal-row | `lu.penalties` | L |  | (Not yet checked) |
| LU-1193 | oss-portal | `PORTALS.LU` | L |  | OSS portal address |
| LU-1351 | product-rate | `food.LU` | L |  | food: not yet source-checked |
| LU-1352 | product-rate | `restaurant.LU` | L |  | restaurant: not yet source-checked |
| LU-1353 | product-rate | `books.LU` | L |  | books: not yet source-checked |
| LU-1354 | product-rate | `medicines.LU` | L |  | medicines: not yet source-checked |
| LU-1355 | product-rate | `air.LU` | L |  | air: not yet source-checked |
| LU-1356 | product-rate | `transport.LU` | L |  | transport: not yet source-checked |
| LU-1357 | product-rate | `accommodation.LU` | L |  | accommodation: not yet source-checked |
| LU-1358 | product-rate | `culture.LU` | L |  | culture: not yet source-checked |

### LV Latvia (wave 4): 41 items: O 7, S 10, U 0, L 24

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| LV-407 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| LV-408 | status | `b2b.status` | S |  | B2B planned: B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then. |
| LV-409 | detail | `b2b.details[0]` | L |  | Parliament postponed the start from 2026 to 2028 in June 2025. |
| LV-410 | detail | `b2b.details[1]` | L |  | E-invoice data will also be reported to the State Revenue Service. |
| LV-411 | format | `b2b.formats` | L |  | EN 16931 (Peppol BIS Billing 3.0) |
| LV-412 | channel | `b2b.channel` | L |  | Peppol, e-invoice operators or the official e-address |
| LV-413 | status | `b2c.status` | O | GV4-1 row 26 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| LV-414 | status | `b2g.status` | S |  | B2G mandatory: Suppliers to budget institutions have been in scope of structured e-invoicing since 1 Januar… |
| LV-415 | format | `b2g.formats` | L |  | EN 16931 (Peppol BIS Billing 3.0) |
| LV-416 | channel | `b2g.channel` | L |  | Official e-address or Peppol |
| LV-417 | simplified | `simplified` | O | GV4-7 C LV (art. 126(2) point 1) | A simplified invoice is allowed for a domestic transaction whose value excluding VAT is less than €150. |
| LV-418 | key-date | `timeline[0]` | S | GV1-3 | 1 Jan 2026: Suppliers to budget institutions in scope of structured e-invoicing. |
| LV-419 | key-date | `timeline[1]` | S | GV1-3 | 1 Jan 2028: B2B e-invoicing mandatory. |
| LV-420 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| LV-421 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | E-rēķini (Valsts ieņēmumu dienests) <https://www.vid.gov.lv/lv/e-rekini> |
| LV-422 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | E-rēķinu noformēšanas vadlīnijas (VID, 30.09.2026) <https://www.vid.gov.lv/lv/media/35808/download> |
| LV-423 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Latvia (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGIT… |
| LV-424 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | Edicom: Latvia postpones B2B e-invoicing mandate to 2028 <https://edicomgroup.com/blog/latvia-electronic-in… |
| LV-425 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Marosa: e-invoicing mandate in Latvia 2028 <https://marosavat.com/e-invoicing-mandate-latvia-2028/> |
| LV-774 | timeline-node | `lv-2028` | S | GV1-3 | 2028-01-01 [upcoming] Latvia: structured e-invoices for all companies: The Saeima adopted the Accounting La… |
| LV-1087 | legal-act | `lv.main` | O | GV4-3/7 | Pievienotās vērtības nodokļa likums (VAT Act) PVN likums <https://likumi.lv/ta/id/253451-pievienotas-vertib… |
| LV-1088 | legal-row | `lv.content` | O | GV4-3/7 | art. 125(1) (point 14: 'pašaprēķins' where the recipient issues the invoice under art. 130) |
| LV-1089 | legal-row | `lv.deadline` | O | GV4-3/7 | art. 131 (invoice issue deadlines; art. 130 is recipient self-billing) |
| LV-1090 | legal-row | `lv.simplified` | O | GV4-3/7 | art. 126 (domestic transactions with a value excluding VAT of less than EUR 150) |
| LV-1091 | legal-row | `lv.retention` | L |  | (Not yet checked) |
| LV-1092 | legal-row | `lv.einvoice` | S | GV4-3/7 | Accounting Law: structured e-invoices between companies from 1 January 2028 (the budget-institution start y… |
| LV-1093 | legal-row | `lv.reverse` | L |  | (Not yet checked) |
| LV-1094 | legal-row | `lv.rates` | L |  | (Not yet checked) |
| LV-1095 | legal-row | `lv.oss` | L |  | (Not yet checked) |
| LV-1096 | legal-row | `lv.smallbiz` | L |  | (Not yet checked) |
| LV-1097 | legal-row | `lv.reporting` | S | GV4-3/7 | Structured e-invoice data is sent to VID from 1 January 2026 by companies dealing with budget institutions … |
| LV-1098 | legal-row | `lv.penalties` | L |  | (Not yet checked) |
| LV-1191 | oss-portal | `PORTALS.LV` | L |  | OSS portal address |
| LV-1335 | product-rate | `food.LV` | L |  | food: not yet source-checked |
| LV-1336 | product-rate | `restaurant.LV` | L |  | restaurant: not yet source-checked |
| LV-1337 | product-rate | `books.LV` | L |  | books: not yet source-checked |
| LV-1338 | product-rate | `medicines.LV` | L |  | medicines: not yet source-checked |
| LV-1339 | product-rate | `air.LV` | L |  | air: not yet source-checked |
| LV-1340 | product-rate | `transport.LV` | L |  | transport: not yet source-checked |
| LV-1341 | product-rate | `accommodation.LV` | L |  | accommodation: not yet source-checked |
| LV-1342 | product-rate | `culture.LV` | L |  | culture: not yet source-checked |

### SI Slovenia (wave 4): 39 items: O 5, S 11, U 0, L 23

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| SI-643 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 22% |
| SI-644 | status | `b2b.status` | S |  | B2B planned: B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then. |
| SI-645 | detail | `b2b.details[0]` | L |  | The e-invoicing act, adopted in October 2025 and published on 6 November 2025, sets the start at 1 January … |
| SI-646 | format | `b2b.formats` | L |  | EN 16931 |
| SI-647 | channel | `b2b.channel` | L |  | E-invoice exchange providers |
| SI-648 | status | `b2c.status` | O | GV4-1 row 39 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| SI-649 | status | `b2g.status` | S |  | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 January 2015. |
| SI-650 | format | `b2g.formats` | L |  | e-SLOG |
| SI-651 | channel | `b2g.channel` | L |  | The public payments administration’s platform (UJP eRačun) |
| SI-652 | simplified | `simplified` | S | GV4-7 C SI (FURS extract) | A simplified invoice is allowed to final consumers regardless of amount; to taxable persons or non-taxable … |
| SI-653 | key-date | `timeline[0]` | O | GV4-2 SI.timeline[0] | 1 Jan 2015: B2G e-invoicing mandatory. |
| SI-654 | key-date | `timeline[1]` | S | GV1-3 | 1 Jan 2028: B2B e-invoicing mandatory. |
| SI-655 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Slovenia (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIG… |
| SI-656 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | E-invoicing of budget users (gov.si, UJP) <https://www.gov.si/en/registries/services/e-invoicing-of-budget-… |
| SI-657 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Koristni napotki pri izmenjavi e-računov (UJP) <https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/tem… |
| SI-658 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | KPMG: Slovenia, mandatory e-invoicing for B2B transactions <https://kpmg.com/us/en/taxnewsflash/news/2025/1… |
| SI-659 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | sharedserviceslink: Slovenia pushes back mandatory B2B e-invoicing to 2028 <https://www.sharedserviceslink.… |
| SI-771 | timeline-node | `si-2028` | O | GV4-2 | 2028-01-01 [upcoming] Slovenia: e-invoicing act applies: ZIERDED: mandatory B2B e-invoicing from 1 January … |
| SI-1063 | legal-act | `si.main` | S | GV4-3/7 | Zakon o davku na dodano vrednost (ZDDV-1) ZDDV-1 <https://pisrs.si/pregledPredpisa?id=ZAKO4701> |
| SI-1064 | legal-row | `si.content` | S | GV4-3/7 | art. 82 |
| SI-1065 | legal-row | `si.deadline` | L |  | (Not yet checked) |
| SI-1066 | legal-row | `si.simplified` | S | GV4-3/7 | art. 83: to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to EUR… |
| SI-1067 | legal-row | `si.retention` | L |  | (Not yet checked) |
| SI-1068 | legal-row | `si.einvoice` | O | GV4-3/7 | ZIERDED: B2B e-invoicing from 1 January 2028 (article number and the chapter 4 date of 1 April 2027 not yet… |
| SI-1069 | legal-row | `si.reverse` | S | GV4-3/7 | art. 76.a (invoice marking for reverse-charge supplies) |
| SI-1070 | legal-row | `si.rates` | L |  | (Not yet checked) |
| SI-1071 | legal-row | `si.oss` | L |  | (Not yet checked) |
| SI-1072 | legal-row | `si.smallbiz` | L |  | (Not yet checked) |
| SI-1073 | legal-row | `si.reporting` | L |  | (Not yet checked) |
| SI-1074 | legal-row | `si.penalties` | L |  | (Not yet checked) |
| SI-1200 | oss-portal | `PORTALS.SI` | L |  | No OSS portal address shown |
| SI-1407 | product-rate | `food.SI` | L |  | food: not yet source-checked |
| SI-1408 | product-rate | `restaurant.SI` | L |  | restaurant: not yet source-checked |
| SI-1409 | product-rate | `books.SI` | L |  | books: not yet source-checked |
| SI-1410 | product-rate | `medicines.SI` | L |  | medicines: not yet source-checked |
| SI-1411 | product-rate | `air.SI` | L |  | air: not yet source-checked |
| SI-1412 | product-rate | `transport.SI` | L |  | transport: not yet source-checked |
| SI-1413 | product-rate | `accommodation.SI` | L |  | accommodation: not yet source-checked |
| SI-1414 | product-rate | `culture.SI` | L |  | culture: not yet source-checked |

### SK Slovakia (wave 4): 43 items: O 2, S 11, U 0, L 30

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| SK-622 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 23% |
| SK-623 | status | `b2b.status` | S |  | B2B planned: Domestic B2B e-invoicing and real-time reporting become mandatory on 1 January 2027. |
| SK-624 | detail | `b2b.details[0]` | L |  | Act 385/2025 obliges all Slovak VAT payers, including fixed establishments and sole traders, to issue and r… |
| SK-625 | detail | `b2b.details[1]` | L |  | Invoices travel over a Peppol-based network through certified delivery service providers. |
| SK-626 | detail | `b2b.details[2]` | L |  | A bill before parliament would waive penalties for late e-invoices until 30 June 2027. The amendment to the… |
| SK-627 | detail | `b2b.details[3]` | L |  | Until then paper and PDF invoices remain valid. |
| SK-628 | format | `b2b.formats` | L |  | EN 16931 (Peppol BIS Billing 3.0) |
| SK-629 | channel | `b2b.channel` | L |  | Certified delivery service providers (Peppol) |
| SK-630 | status | `b2c.status` | O | GV4-1 row 38 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| SK-631 | detail | `b2c.details[0]` | L |  | Retail sales are recorded in the online cash register system (eKasa). |
| SK-632 | status | `b2g.status` | S |  | B2G planned: Public bodies must be able to receive e-invoices; suppliers come under the general mandate fro… |
| SK-633 | format | `b2g.formats` | L |  | EN 16931 |
| SK-634 | channel | `b2g.channel` | L |  | Certified delivery service providers (Peppol) |
| SK-635 | key-date | `timeline[0]` | S | GV1-3 | 1 Jan 2027: Domestic B2B e-invoicing and reporting mandatory. |
| SK-636 | key-date | `timeline[1]` | S | GV1-3 | 1 Jul 2030: Cross-border e-invoicing mandatory. |
| SK-637 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| SK-638 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eFaktúra (Finančná správa) <https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-fak… |
| SK-639 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Najčastejšie otázky a odpovede k eFaktúre (FAQ, 20.11.2026) <https://www.financnasprava.sk/_img/pfsedit/Dok… |
| SK-640 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Slovakia (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIG… |
| SK-641 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | VATupdate: Slovakia revises e-invoicing rules ahead of 2027 launch <https://www.vatupdate.com/2026/10/04/sl… |
| SK-642 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | KPMG: Slovakia VAT e-invoicing implementation 2027 <https://kpmg.com/us/en/taxnewsflash/news/2026/05/slovak… |
| SK-772 | timeline-node | `sk-2027` | S | GV1-3 | 2027-01-01 [upcoming] Slovakia: transitional period starts: A transitional period runs from 1 January 2027 … |
| SK-1051 | legal-act | `sk.main` | L |  | Zákon č. 222/2004 Z. z. o dani z pridanej hodnoty 222/2004 Z. z. <https://www.slov-lex.sk/ezbierky/pravne-p… |
| SK-1052 | legal-row | `sk.content` | S | GV4-3/7 | § 74(1) |
| SK-1053 | legal-row | `sk.deadline` | S | GV4-3/7 | § 73 (15 days from the supply; summary invoice 15 days from the end of the month) |
| SK-1054 | legal-row | `sk.simplified` | L |  | (Not yet checked) |
| SK-1055 | legal-row | `sk.retention` | L |  | (Not yet checked) |
| SK-1056 | legal-row | `sk.einvoice` | S | GV1-3 | Act 385/2025 Z. z.: domestic B2B e-invoicing from 1 January 2027 (Financial Administration FAQ) |
| SK-1057 | legal-row | `sk.reverse` | L |  | (Not yet checked) |
| SK-1058 | legal-row | `sk.rates` | L |  | (Not yet checked) |
| SK-1059 | legal-row | `sk.oss` | L |  | (Not yet checked) |
| SK-1060 | legal-row | `sk.smallbiz` | L |  | (Not yet checked) |
| SK-1061 | legal-row | `sk.reporting` | L |  | (Not yet checked) |
| SK-1062 | legal-row | `sk.penalties` | L |  | (Not yet checked) |
| SK-1199 | oss-portal | `PORTALS.SK` | L |  | OSS portal address |
| SK-1399 | product-rate | `food.SK` | L |  | food: not yet source-checked |
| SK-1400 | product-rate | `restaurant.SK` | L |  | restaurant: not yet source-checked |
| SK-1401 | product-rate | `books.SK` | L |  | books: not yet source-checked |
| SK-1402 | product-rate | `medicines.SK` | L |  | medicines: not yet source-checked |
| SK-1403 | product-rate | `air.SK` | L |  | air: not yet source-checked |
| SK-1404 | product-rate | `transport.SK` | L |  | transport: not yet source-checked |
| SK-1405 | product-rate | `accommodation.SK` | L |  | accommodation: not yet source-checked |
| SK-1406 | product-rate | `culture.SK` | L |  | culture: not yet source-checked |

### DK Denmark (wave 5): 44 items: O 7, S 9, U 0, L 28

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| DK-115 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 25% |
| DK-116 | status | `b2b.status` | S |  | B2B voluntary: No obligation to send B2B e-invoices, but the Bookkeeping Act requires a digital bookkeeping… |
| DK-117 | detail | `b2b.details[0]` | L |  | Businesses must use a registered digital bookkeeping system able to handle e-invoices in OIOUBL and Peppol … |
| DK-118 | detail | `b2b.details[1]` | L |  | Order 811/2026 took effect on 29 September 2026. From 1 March 2027 bookkeeping-system providers must regist… |
| DK-119 | detail | `b2b.details[2]` | S | GV1-3 | OIOUBL 3.0 was cancelled in early 2026. 2028 to 2029 (planned): move from OIOUBL to Nemhandel BIS 4, expect… |
| DK-120 | format | `b2b.formats` | L |  | OIOUBL 2.1 or Peppol BIS Billing 3.0 (voluntary) |
| DK-121 | channel | `b2b.channel` | L |  | NemHandel or Peppol |
| DK-122 | status | `b2c.status` | O | GV4-1 row 11 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| DK-123 | status | `b2g.status` | S |  | B2G mandatory: E-invoicing to public bodies has been mandatory since 2005. |
| DK-124 | detail | `b2g.details[0]` | L |  | The public buyer is identified by its EAN/GLN location number. |
| DK-125 | format | `b2g.formats` | L |  | OIOUBL 2.1; Peppol BIS Billing 3.0 |
| DK-126 | channel | `b2g.channel` | L |  | NemHandel or Peppol |
| DK-127 | simplified | `simplified` | L |  | A simplified invoice is allowed up to DKK 3,000 for sales mainly to consumers. |
| DK-128 | key-date | `timeline[0]` | S | GV4-2 DK.timeline[0] | 2005: B2G e-invoicing mandatory (OIOXML, from 1 Feb 2005). |
| DK-129 | key-date | `timeline[1]` | O | GV4-2 DK.timeline[1] | 2024–2026: Digital bookkeeping requirements phased in. |
| DK-130 | key-date | `timeline[2]` | S | GV1-3 | 2028 to 2029 (planned): Move from OIOUBL to Nemhandel BIS 4, expected complete mid-2029. |
| DK-131 | change | `changes[0]` | O | GV4-2 DK.changes[0] (addendum) | 2026-09-29: Order 811/2026 took effect. From 1 March 2027 bookkeeping-system providers register their custo… |
| DK-132 | national-field | `national[0]` | L |  | Public buyer’s EAN/GLN number (BT-49; NemHandel): Routes the invoice to the right public body. |
| DK-133 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Denmark (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| DK-134 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | E-fakturering bliver den nye fælles måde at fakturere (Erhvervsstyrelsen) <https://erhvervsstyrelsen.dk/e-f… |
| DK-135 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Strategi for dokumentstandard for e-faktura i Nemhandel (ERST, consultation note, March 2026) <https://nemh… |
| DK-136 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | Fiscal Requirements: Denmark moves forward with digital bookkeeping as OIOUBL 3.0 is cancelled <https://www… |
| DK-137 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | TrueCommerce: e-invoicing in Denmark <https://www.truecommerce.com/blog/e-invoicing-in-denmark-current-requ… |
| DK-955 | legal-act | `dk.main` | O | GV4-3/7 | Bekendtgørelse af lov om merværdiafgift (momsloven) LBK nr. 209 af 27/02/2024 <https://www.retsinformation.… |
| DK-956 | legal-row | `dk.content` | L |  | (Not yet checked) |
| DK-957 | legal-row | `dk.deadline` | L |  | (Not yet checked) |
| DK-958 | legal-row | `dk.simplified` | L |  | (Not yet checked) |
| DK-959 | legal-row | `dk.retention` | O | GV4-3/7 | Bogføringsloven (Lov 700/2022) § 12(1): 5 years from the end of the financial year the material relates to … |
| DK-960 | legal-row | `dk.einvoice` | O | GV4-3/7 | Bogføringsloven § 15(1)(3): digital bookkeeping systems must support automatic sending and receiving of e-i… |
| DK-961 | legal-row | `dk.reverse` | L |  | (Not yet checked) |
| DK-962 | legal-row | `dk.rates` | L |  | (Not yet checked) |
| DK-963 | legal-row | `dk.oss` | L |  | (Not yet checked) |
| DK-964 | legal-row | `dk.smallbiz` | L |  | (Not yet checked) |
| DK-965 | legal-row | `dk.reporting` | L |  | (Not yet checked) |
| DK-966 | legal-row | `dk.penalties` | L |  | (Not yet checked) |
| DK-1182 | oss-portal | `PORTALS.DK` | S | GV4-4 | OSS portal address |
| DK-1263 | product-rate | `food.DK` | L |  | food: not yet source-checked |
| DK-1264 | product-rate | `restaurant.DK` | L |  | restaurant: not yet source-checked |
| DK-1265 | product-rate | `books.DK` | L |  | books: not yet source-checked |
| DK-1266 | product-rate | `medicines.DK` | L |  | medicines: not yet source-checked |
| DK-1267 | product-rate | `air.DK` | L |  | air: not yet source-checked |
| DK-1268 | product-rate | `transport.DK` | L |  | transport: not yet source-checked |
| DK-1269 | product-rate | `accommodation.DK` | L |  | accommodation: not yet source-checked |
| DK-1270 | product-rate | `culture.DK` | L |  | culture: not yet source-checked |

### EE Estonia (wave 5): 39 items: O 4, S 12, U 0, L 23

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| EE-138 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 24% |
| EE-139 | status | `b2b.status` | S |  | B2B ondemand: No B2B e-invoicing mandate. Since July 2025 the buyer can require an e-invoice (the buyer’s c… |
| EE-140 | detail | `b2b.details[0]` | L |  | If the customer is entered in the business register as an e-invoice recipient, the supplier must send an EN… |
| EE-141 | detail | `b2b.details[1]` | L |  | The 2027 plan is a real-time VAT reporting system, planned to go live in 2027. It is not a B2B e-invoicing … |
| EE-142 | format | `b2b.formats` | L |  | EN 16931 (UBL or CII) |
| EE-143 | channel | `b2b.channel` | L |  | E-invoice operators or Peppol |
| EE-144 | status | `b2c.status` | O | GV4-1 row 12 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| EE-145 | status | `b2g.status` | O | GV4-1 row 13 | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 July 2019. |
| EE-146 | format | `b2g.formats` | L |  | EN 16931; Estonian e-invoice standard |
| EE-147 | channel | `b2g.channel` | L |  | E-invoice operators or Peppol |
| EE-148 | simplified | `simplified` | S | GV4-7 C EE (EMTA extract) | A simplified invoice is allowed up to €160 excluding VAT, only for passenger transport and invoices printed… |
| EE-149 | key-date | `timeline[0]` | O | GV4-2 EE.timeline[0] | 1 Jul 2019: B2G e-invoicing mandatory. |
| EE-150 | key-date | `timeline[1]` | S | GV1-3 | 1 Jul 2025: Registered business customers can require e-invoices. |
| EE-151 | key-date | `timeline[2]` | S | GV1-3 | 2027 (planned): Real-time VAT reporting system planned to go live. |
| EE-152 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| EE-153 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Issuance of invoices (Estonian Tax and Customs Board) <https://www.emta.ee/en/business-client/taxes-and-pay… |
| EE-154 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Estonia (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| EE-155 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Banqup: mandatory e-invoicing in the Baltics <https://www.banqup.com/resources/blog/how-mandatory-e-invoici… |
| EE-967 | legal-act | `ee.main` | S | GV4-3/7 | Käibemaksuseadus (KMS, VAT Act) KMS <https://www.riigiteataja.ee/akt/130122025021> |
| EE-968 | legal-row | `ee.content` | S | GV4-3/7 | § 37 |
| EE-969 | legal-row | `ee.deadline` | S | GV4-3/7 | KMS § 37 lg 2: within 7 calendar days of the supply or of an earlier payment (the intra-EU rule is not yet … |
| EE-970 | legal-row | `ee.simplified` | S | GV4-3/7 | EUR 160 excluding VAT. Per EMTA, only for passenger transport and invoices printed by parking machines, una… |
| EE-971 | legal-row | `ee.retention` | S | GV4-3/7 | KMS § 37: copies of issued invoices kept 7 years |
| EE-972 | legal-row | `ee.einvoice` | L |  | (Not yet checked) |
| EE-973 | legal-row | `ee.reverse` | L |  | (Not yet checked) |
| EE-974 | legal-row | `ee.rates` | L |  | (Not yet checked) |
| EE-975 | legal-row | `ee.oss` | L |  | (Not yet checked) |
| EE-976 | legal-row | `ee.smallbiz` | L |  | (Not yet checked) |
| EE-977 | legal-row | `ee.reporting` | L |  | (Not yet checked) |
| EE-978 | legal-row | `ee.penalties` | L |  | (Not yet checked) |
| EE-1183 | oss-portal | `PORTALS.EE` | S | GV4-4 | OSS portal address |
| EE-1271 | product-rate | `food.EE` | L |  | food: not yet source-checked |
| EE-1272 | product-rate | `restaurant.EE` | L |  | restaurant: not yet source-checked |
| EE-1273 | product-rate | `books.EE` | L |  | books: not yet source-checked |
| EE-1274 | product-rate | `medicines.EE` | L |  | medicines: not yet source-checked |
| EE-1275 | product-rate | `air.EE` | L |  | air: not yet source-checked |
| EE-1276 | product-rate | `transport.EE` | L |  | transport: not yet source-checked |
| EE-1277 | product-rate | `accommodation.EE` | L |  | accommodation: not yet source-checked |
| EE-1278 | product-rate | `culture.EE` | L |  | culture: not yet source-checked |

### FI Finland (wave 5): 39 items: O 5, S 8, U 0, L 26

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| FI-156 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 25.5% |
| FI-157 | status | `b2b.status` | O | GV4-1 row 14 | B2B ondemand: A business customer has the right to demand an e-invoice. There is no general mandate and no … |
| FI-158 | detail | `b2b.details[0]` | S | GV1-3 | The right applies between businesses with turnover above €10,000. The e-invoice must follow EN 16931. |
| FI-159 | detail | `b2b.details[1]` | L |  | In practice most Finnish B2B invoicing is already electronic, sent through banks and e-invoice operators. |
| FI-160 | detail | `b2b.details[2]` | L |  | The State Treasury consulted in February and March 2026 on options including a general mandate; no bill has… |
| FI-161 | format | `b2b.formats` | L |  | Finvoice 3.0; TEAPPSXML 3.0; Peppol BIS Billing 3.0 |
| FI-162 | channel | `b2b.channel` | L |  | Banks, e-invoice operators or Peppol |
| FI-163 | status | `b2c.status` | S |  | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| FI-164 | status | `b2g.status` | S |  | B2G mandatory: Central government accepts only e-invoices, and all public bodies must be able to receive them. |
| FI-165 | format | `b2g.formats` | L |  | Finvoice 3.0; TEAPPSXML 3.0; Peppol BIS Billing 3.0 |
| FI-166 | channel | `b2g.channel` | L |  | E-invoice operators or Peppol |
| FI-167 | simplified | `simplified` | O | GV4-7 C FI (§ 209 f(1) point 1) | A simplified invoice is allowed up to €400 including VAT. |
| FI-168 | key-date | `timeline[0]` | S | GV4-2 FI.timeline[0] (date: State Treasury extract; content: EC FI, O) | 1 Apr 2020: Business customers can demand an EN 16931 e-invoice. |
| FI-169 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| FI-170 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Finland (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| FI-171 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Peppol Authority (State Treasury) <https://www.valtiokonttori.fi/en/services/public-administration-services… |
| FI-172 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Invoicing the state (State Treasury) <https://www.valtiokonttori.fi/en/services/government-e-invoices/invoi… |
| FI-173 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | VATupdate: Nordic digital tax compliance newsletter, March 2026 <https://www.vatupdate.com/?p=342181> |
| FI-979 | legal-act | `fi.main` | O | GV4-3/7 | Arvonlisäverolaki (VAT Act) 1501/1993 <https://www.finlex.fi/en/legislation/1993/1501> |
| FI-980 | legal-row | `fi.content` | O | GV4-3/7 | § 209 e (mandatory invoice markings; § 209 b is the duty to issue an invoice) |
| FI-981 | legal-row | `fi.deadline` | L |  | (Not yet checked) |
| FI-982 | legal-row | `fi.simplified` | L |  | (Not yet checked) |
| FI-983 | legal-row | `fi.retention` | L |  | (Not yet checked) |
| FI-984 | legal-row | `fi.einvoice` | L |  | (Not yet checked) |
| FI-985 | legal-row | `fi.reverse` | L |  | (Not yet checked) |
| FI-986 | legal-row | `fi.rates` | L |  | (Not yet checked) |
| FI-987 | legal-row | `fi.oss` | L |  | (Not yet checked) |
| FI-988 | legal-row | `fi.smallbiz` | L |  | (Not yet checked) |
| FI-989 | legal-row | `fi.reporting` | L |  | (Not yet checked) |
| FI-990 | legal-row | `fi.penalties` | L |  | (Not yet checked) |
| FI-1184 | oss-portal | `PORTALS.FI` | S | GV4-4 | OSS portal address |
| FI-1279 | product-rate | `food.FI` | L |  | food: not yet source-checked |
| FI-1280 | product-rate | `restaurant.FI` | L |  | restaurant: not yet source-checked |
| FI-1281 | product-rate | `books.FI` | L |  | books: not yet source-checked |
| FI-1282 | product-rate | `medicines.FI` | L |  | medicines: not yet source-checked |
| FI-1283 | product-rate | `air.FI` | L |  | air: not yet source-checked |
| FI-1284 | product-rate | `transport.FI` | L |  | transport: not yet source-checked |
| FI-1285 | product-rate | `accommodation.FI` | L |  | accommodation: not yet source-checked |
| FI-1286 | product-rate | `culture.FI` | L |  | culture: not yet source-checked |

### HU Hungary (wave 5): 43 items: O 6, S 7, U 0, L 30

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| HU-296 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 27% |
| HU-297 | status | `b2b.status` | S |  | B2B voluntary: No general e-invoicing mandate, but the data of every invoice must be reported to the tax au… |
| HU-298 | detail | `b2b.details[0]` | L |  | Invoicing software sends the invoice data to the NAV Online Számla system immediately on issue. This has ap… |
| HU-299 | detail | `b2b.details[1]` | L |  | The invoice itself may be on paper or electronic; an e-invoice needs the customer’s acceptance. |
| HU-300 | detail | `b2b.details[2]` | L |  | E-invoicing is mandatory only for electricity and natural gas supplies to business customers, since July 2025. |
| HU-301 | format | `b2b.formats` | L |  | NAV Online Számla XML (for the data report) |
| HU-302 | channel | `b2b.channel` | L |  | NAV Online Számla |
| HU-303 | status | `b2c.status` | O | GV4-1 row 21 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| HU-304 | detail | `b2c.details[0]` | L |  | Invoices to consumers are also reported to NAV Online Számla. |
| HU-305 | status | `b2g.status` | O | GV4-1 row 22 | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| HU-306 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| HU-307 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| HU-308 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| HU-309 | key-date | `timeline[0]` | O | GV4-2 HU.timeline[0] | 2018: Real-time invoice reporting starts. |
| HU-310 | key-date | `timeline[1]` | O | GV4-2 HU.timeline[1] | 4 Jan 2021: Reporting extended to all invoices, including B2C. |
| HU-311 | key-date | `timeline[2]` | O | GV4-2 HU.timeline[2] | Jul 2025: E-invoicing mandatory for energy supplies to business customers. |
| HU-312 | national-field | `national[0]` | L |  | Customer’s Hungarian tax number (BT-48; Hungarian VAT Act): Mandatory on every invoice to a Hungarian busin… |
| HU-313 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | NAV Online Számla <https://onlineszamla.nav.gov.hu/> |
| HU-314 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Kérdések és válaszok a számlaadat-szolgáltatási kötelezettségről (NAV) <https://onlineszamla.nav.gov.hu/ker… |
| HU-315 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Hungary (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| HU-316 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | Banqup: invoice data reporting and e-invoicing in Hungary <https://www.banqup.com/resources/blog/vida-hunga… |
| HU-317 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | vatcalc: Hungary e-invoicing for electricity and natural gas <https://www.vatcalc.com/hungary/hungary-e-inv… |
| HU-1003 | legal-act | `hu.main` | S | GV4-3/7 | 2007. évi CXXVII. törvény az általános forgalmi adóról (Áfa tv.) 2007. évi CXXVII. törvény <https://njt.hu/… |
| HU-1004 | legal-row | `hu.content` | S | GV4-3/7 | § 169 |
| HU-1005 | legal-row | `hu.deadline` | S | GV4-3/7 | § 163(1) (no later than the date of supply; other deadlines for listed cases) |
| HU-1006 | legal-row | `hu.simplified` | L |  | (Not yet checked) |
| HU-1007 | legal-row | `hu.retention` | L |  | (Not yet checked) |
| HU-1008 | legal-row | `hu.einvoice` | L |  | (Not yet checked) |
| HU-1009 | legal-row | `hu.reverse` | L |  | (Not yet checked) |
| HU-1010 | legal-row | `hu.rates` | L |  | (Not yet checked) |
| HU-1011 | legal-row | `hu.oss` | L |  | (Not yet checked) |
| HU-1012 | legal-row | `hu.smallbiz` | L |  | (Not yet checked) |
| HU-1013 | legal-row | `hu.reporting` | L |  | (Not yet checked) |
| HU-1014 | legal-row | `hu.penalties` | L |  | (Not yet checked) |
| HU-1188 | oss-portal | `PORTALS.HU` | L |  | OSS portal address |
| HU-1311 | product-rate | `food.HU` | L |  | food: not yet source-checked |
| HU-1312 | product-rate | `restaurant.HU` | L |  | restaurant: not yet source-checked |
| HU-1313 | product-rate | `books.HU` | L |  | books: not yet source-checked |
| HU-1314 | product-rate | `medicines.HU` | L |  | medicines: not yet source-checked |
| HU-1315 | product-rate | `air.HU` | L |  | air: not yet source-checked |
| HU-1316 | product-rate | `transport.HU` | L |  | transport: not yet source-checked |
| HU-1317 | product-rate | `accommodation.HU` | L |  | accommodation: not yet source-checked |
| HU-1318 | product-rate | `culture.HU` | L |  | culture: not yet source-checked |

### NL Netherlands (wave 5): 82 items: O 10, S 27, U 0, L 45

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| NL-474 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| NL-475 | status | `b2b.status` | S |  | B2B planned: No B2B e-invoicing mandate today. The cabinet has decided to make it mandatory from 1 July 2030. |
| NL-476 | detail | `b2b.details[0]` | L |  | Today a paper or PDF invoice that meets the Dutch invoice requirements (Article 35a Wet OB 1968) is valid. … |
| NL-477 | detail | `b2b.details[1]` | S | GV1-3 | An internet consultation on the draft bill runs from 18 November to 16 December 2026: e-invoicing from 1 Ju… |
| NL-478 | detail | `b2b.details[2]` | S | GV1-3 | Small businesses scheme (KOR): according to the cabinet decision of 11 September 2026, KOR businesses with … |
| NL-479 | detail | `b2b.details[3]` | L |  | The mandate is expected to run over the Peppol network. If you e-invoice voluntarily now, use NLCIUS (SI-UB… |
| NL-480 | format | `b2b.formats` | L |  | NLCIUS / SI-UBL 2.0 (voluntary); Peppol BIS Billing 3.0 (voluntary) |
| NL-481 | channel | `b2b.channel` | L |  | Peppol network (voluntary) |
| NL-482 | status | `b2c.status` | O | GV4-1 row 32 | B2C voluntary: No e-invoicing mandate for sales to consumers, now or under the 2030 plan. |
| NL-483 | detail | `b2c.details[0]` | L |  | A business generally has no obligation to issue a VAT invoice to a private individual; a till receipt is en… |
| NL-484 | detail | `b2c.details[1]` | L |  | An invoice to a private individual is required for distance sales that are not reported under the One Stop … |
| NL-485 | status | `b2g.status` | S | GV4-2 focus answer 3 (replaces GV4-1 row 33) | B2G mandatory: E-invoicing is mandatory for suppliers to central government, for contracts concluded from 1… |
| NL-486 | detail | `b2g.details[0]` | S | GV4-2 focus answer 3 | All Dutch contracting authorities, including municipalities and provinces, have had to be able to receive a… |
| NL-487 | detail | `b2g.details[1]` | L |  | The invoice must follow NLCIUS, the Dutch application of EN 16931. A PDF is not an e-invoice. |
| NL-488 | detail | `b2g.details[2]` | L |  | The public buyer is identified by its OIN (organisation identification number). |
| NL-489 | format | `b2g.formats` | L |  | NLCIUS / SI-UBL 2.0; Peppol BIS Billing 3.0 |
| NL-490 | channel | `b2g.channel` | L |  | Peppol, or Digipoort / the government supplier portal |
| NL-491 | simplified | `simplified` | S | GV1-3 | A simplified invoice is allowed up to €100 including VAT. It needs only the issue date, the supplier’s iden… |
| NL-492 | key-date | `timeline[0]` | S | GV4-2 NL.timeline[0] | 1 Jan 2017: E-invoicing mandatory for suppliers under new central government contracts. |
| NL-493 | key-date | `timeline[1]` | S | GV4-2 NL.timeline[1] | 18 Apr 2019: All contracting authorities must be able to receive EN 16931 e-invoices. |
| NL-494 | key-date | `timeline[2]` | S | GV1-3 | 11 Sep 2026: Cabinet decision to mandate B2B e-invoicing and domestic digital reporting. |
| NL-495 | key-date | `timeline[3]` | S | GV1-3 | 18 Nov to 16 Dec 2026: Internet consultation on the draft bill. |
| NL-496 | key-date | `timeline[4]` | S | GV4-2 NL.timeline[4] (Rijksoverheid, 11 Sep 2026) | Mid 2027: Bill to the Tweede Kamer (planned). |
| NL-497 | key-date | `timeline[5]` | S | GV1-3 | 1 Jul 2030 (planned): Mandatory e-invoicing for domestic and cross-border B2B. |
| NL-498 | key-date | `timeline[6]` | S | GV1-3 | 1 Jul 2031 (planned): Digital reporting of domestic B2B transactions. |
| NL-499 | change | `changes[0]` | S | GV1-3 | 2026-11-18: Internet consultation on the draft e-invoicing bill opens; it runs until 16 December 2026. |
| NL-500 | change | `changes[1]` | S | GV1-3 | 2026-09-11: Cabinet decision: mandatory B2B e-invoicing from 1 July 2030 and domestic digital reporting fro… |
| NL-501 | national-field | `national[0]` | L |  | Supplier’s KvK number (BT-30; Handelsregisterwet 2007; NLCIUS): The Chamber of Commerce number must appear … |
| NL-502 | national-field | `national[1]` | L |  | Customer’s KvK number (BT-47; NLCIUS): Required in NLCIUS when both supplier and customer are Dutch. |
| NL-503 | national-field | `national[2]` | L |  | Public buyer’s OIN (BT-47; NLCIUS): Identifies the government body (scheme 0190) and is used to route the i… |
| NL-504 | national-field | `national[3]` | L |  | Buyer reference or order number (BT-10 / BT-13; NLCIUS / Peppol BIS): One of the two must be present. Gover… |
| NL-505 | rule | `rules[0]` | L |  | Who must be invoiced: An invoice is mandatory for supplies to other businesses and to legal entities that a… |
| NL-506 | rule | `rules[1]` | L |  | Deadline: Issue the invoice no later than the 15th day of the month after the month of supply. [Art. 34g We… |
| NL-507 | rule | `rules[2]` | L |  | Reverse charge wording: Where the VAT shifts to the customer, charge no VAT, state “btw verlegd” and includ… |
| NL-508 | rule | `rules[3]` | L |  | Rates: 21% standard; 9% for food, non-alcoholic drinks, medicines, books and some services; 0% for exports … |
| NL-509 | rule | `rules[4]` | L |  | Small businesses scheme (KOR): A business using the KOR need not issue invoices. If it does, it shows no VA… |
| NL-510 | rule | `rules[5]` | L |  | Retention: Keep invoices for 7 years, or 10 years where they relate to immovable property. [Art. 52 General… |
| NL-511 | rule | `rules[6]` | L |  | E-invoice or PDF: Under current Dutch law any electronic format counts if the buyer accepts it. From 2030 o… |
| NL-512 | sector-note | `sectorNotes.airlines.all[0]` | L |  | Domestic passenger air transport is taxed at 21%. |
| NL-513 | sector-note | `sectorNotes.airlines.all[1]` | L |  | VAT at 0% applies to passenger transport by air when the place of departure or the destination is outside t… |
| NL-514 | sector-note | `sectorNotes.retail.b2c[0]` | L |  | Shops selling to consumers normally issue a till receipt. If a consumer asks for an invoice you may give on… |
| NL-515 | sector-note | `sectorNotes.retail.b2b[0]` | L |  | A business customer buying in a shop is entitled to a full invoice. Up to €100 including VAT a simplified i… |
| NL-516 | sector-note | `sectorNotes.wholesale.b2b[0]` | L |  | Wholesalers must invoice every supply to a business, including cash-and-carry sales. |
| NL-517 | sector-note | `sectorNotes.construction.b2b[0]` | L |  | Subcontracting in construction falls under the Dutch reverse-charge scheme (verleggingsregeling): the subco… |
| NL-518 | sector-note | `sectorNotes.construction.b2c[0]` | L |  | Painting, plastering and insulating homes older than two years is taxed at 9% on the labour. |
| NL-519 | sector-note | `sectorNotes.hospitality.all[0]` | L |  | The sample uses items taxed at 21%. Food and non-alcoholic drinks are taxed at 9%; lodging has been at 21% … |
| NL-520 | sector-note | `sectorNotes.ecommerce.b2c[0]` | L |  | Online sales to Dutch consumers need no VAT invoice, though most webshops send one as an order confirmation. |
| NL-521 | sector-note | `sectorNotes.services.b2b[0]` | L |  | Describe the service and the period it covers specifically enough for the customer to support its VAT deduc… |
| NL-522 | airline | `airline` | L |  | {"domesticRate":21,"domesticBasis":"Domestic passenger air transport: 21%","international":"VAT at 0% appli… |
| NL-523 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Kabinet kiest voor invoering e-facturatie en rapportage voor bedrijven (Rijksoverheid, 11 september 2026) <… |
| NL-524 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Internetconsultatie e-facturatie en digitale btw-rapportage <https://www.internetconsultatie.nl/efactuur/b1> |
| NL-525 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | E-factureren: hoe werkt het (Logius) <https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-fac… |
| NL-526 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | Peppol: wie doet wat (Logius, for the Nederlandse Peppol Autoriteit) <https://www.logius.nl/onze-dienstverl… |
| NL-527 | source | `sources[4]` | S | GV3 §1 cleared link (search result) | eInvoicing in The Netherlands (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spa… |
| NL-528 | source | `sources[5]` | L | shown as "Other sources (not yet verified as official)" | Taxlive: kabinet kiest voor verplichte e-facturatie en digitale rapportage <https://www.taxlive.nl/nl/docum… |
| NL-529 | source | `sources[6]` | L | shown as "Other sources (not yet verified as official)" | Grant Thornton: Nederland zet in op brede uitrol van e-facturatie <https://www.grantthornton.nl/insights/ta… |
| NL-530 | source | `sources[7]` | L | shown as "Other sources (not yet verified as official)" | Forum Standaardisatie: NLCIUS gebruiksinstructie voor de basisfactuur <https://forumstandaardisatie.nl/site… |
| NL-531 | source | `sources[8]` | L | shown as "Other sources (not yet verified as official)" | Business.gov.nl: rules for business correspondence <https://business.gov.nl/regulation/business-corresponde… |
| NL-532 | checklist | `nl-1` | S |  | Plan for mandatory e-invoicing from 1 July 2030. It is a cabinet decision and not yet law. (deadline 2030-0… |
| NL-533 | checklist | `nl-2` | S | GV4-2 nl-2 | Keep invoices for 7 years (10 years for invoices about immovable property). (deadline null) |
| NL-778 | timeline-node | `nl-2030` | S | GV1-3 | 2030-07-01 [proposed] Netherlands: cabinet plan for B2B e-invoicing: On 11 September 2026 the cabinet annou… |
| NL-811 | legal-act | `nl.main` | S | GV1-3 | Wet op de omzetbelasting 1968 (Value Added Tax Act 1968) BWBR0002629 <https://wetten.overheid.nl/BWBR000262… |
| NL-812 | legal-row | `nl.content` | S | GV1-3 | art. 35a(1) |
| NL-813 | legal-row | `nl.deadline` | S | GV1-3 | art. 34g (the 15th day of the month after the supply) |
| NL-814 | legal-row | `nl.simplified` | S | GV1-3 | art. 35a(2) |
| NL-815 | legal-row | `nl.retention` | L |  | (Not yet checked) |
| NL-816 | legal-row | `nl.einvoice` | L |  | (Not yet checked) |
| NL-817 | legal-row | `nl.reverse` | L |  | (Not yet checked) |
| NL-818 | legal-row | `nl.rates` | L |  | (Not yet checked) |
| NL-819 | legal-row | `nl.oss` | L |  | (Not yet checked) |
| NL-820 | legal-row | `nl.smallbiz` | L |  | (Not yet checked) |
| NL-821 | legal-row | `nl.reporting` | L |  | (Not yet checked) |
| NL-822 | legal-row | `nl.penalties` | L |  | (Not yet checked) |
| NL-1195 | oss-portal | `PORTALS.NL` | L |  | OSS portal address |
| NL-1367 | product-rate | `food.NL` | O | GV4-6 | food: 9% |
| NL-1368 | product-rate | `restaurant.NL` | O | GV4-6 | restaurant: 9% |
| NL-1369 | product-rate | `books.NL` | O | GV4-6 | books: 9% |
| NL-1370 | product-rate | `medicines.NL` | O | GV4-6 | medicines: 9% |
| NL-1371 | product-rate | `air.NL` | O | GV4-6 | air: 21% |
| NL-1372 | product-rate | `transport.NL` | O | GV4-6 | transport: 9% |
| NL-1373 | product-rate | `accommodation.NL` | O | GV4-6 | accommodation: 21% |
| NL-1374 | product-rate | `culture.NL` | O | GV4-6 | culture: 9% |

### PT Portugal (wave 5): 46 items: O 4, S 9, U 0, L 33

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| PT-569 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 23% |
| PT-570 | status | `b2b.status` | O | GV4-1 row 36 | B2B voluntary: No B2B e-invoicing mandate; paper or PDF invoices are allowed. |
| PT-571 | detail | `b2b.details[0]` | L |  | Every invoice must come from certified software and carry an ATCUD code and a QR code. |
| PT-572 | detail | `b2b.details[1]` | L |  | Invoices must be issued by billing software certified by the tax authority, and billing data is reported mo… |
| PT-573 | detail | `b2b.details[2]` | L |  | A PDF counts as an e-invoice until 31 December 2026. From 1 January 2027 a PDF invoice needs a qualified el… |
| PT-574 | format | `b2b.formats` | L |  | CIUS-PT (voluntary) |
| PT-575 | status | `b2c.status` | O | GV4-1 row 37 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| PT-576 | detail | `b2c.details[0]` | L |  | Receipts and invoices to consumers also need the ATCUD and QR code. |
| PT-577 | status | `b2g.status` | S |  | B2G phased: E-invoicing to public bodies is mandatory for large companies; the start for smaller companies … |
| PT-578 | detail | `b2g.details[0]` | L |  | Large companies have been in scope since 2021. SMEs and micro-enterprises come into scope on 1 January 2027… |
| PT-579 | format | `b2g.formats` | L |  | CIUS-PT (EN 16931) |
| PT-580 | channel | `b2g.channel` | L |  | Public e-invoicing portal (FE-AP, run by eSPap) |
| PT-581 | simplified | `simplified` | L |  | A simplified invoice is allowed up to €100, or up to €1,000 for retailers selling to consumers. |
| PT-582 | key-date | `timeline[0]` | O | GV4-2 PT.timeline[0] (Commission summary) | 1 Jan 2021: B2G e-invoicing mandatory for large companies. |
| PT-583 | key-date | `timeline[1]` | S | GV4-2 PT.timeline[1] | 1 Jan 2023: ATCUD mandatory on all invoices (Portaria 195/2020). QR code required on invoices from certifie… |
| PT-584 | key-date | `timeline[2]` | L |  | 1 Jan 2027: Qualified electronic signature required on PDF invoices (may be extended). |
| PT-585 | change | `changes[0]` | S | GV4-2 PT.changes[0] | 2026-11-24: Parliament approved the 2027 budget bill (Proposta de Lei 110/XVII) in the final global vote. T… |
| PT-586 | change | `changes[1]` | S | GV4-2 PT.changes[1] (date not yet checked) | 2026-10-08: 2027 budget bill: PDF invoices would still be accepted until 31 December 2027 (‘até 31 de dezem… |
| PT-587 | national-field | `national[0]` | L |  | ATCUD code and QR code (—; Decree-Law 28/2019): Mandatory on every invoice, paper or electronic, since 2023. |
| PT-588 | national-field | `national[1]` | L |  | Software certification statement (—; Ordinance 363/2010): Shows the certified billing software and the docu… |
| PT-589 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eSPap: SPFin Fatura Eletrónica <https://www.espap.gov.pt/spfin/Paginas/spfin.aspx> |
| PT-590 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Portugal (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIG… |
| PT-591 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Assembleia da República: Proposta de Lei 110/XVII/2.ª (2027 State Budget), final global vote 24 November 20… |
| PT-592 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | Fiscal Requirements: Portugal, no B2B clearance mandate but strict digital tax controls <https://www.fiscal… |
| PT-593 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Seres: e-invoicing in Portugal, developments for 2027 <https://blog.groupseres.com/en/electronic-invoicing-… |
| PT-1039 | legal-act | `pt.main` | S | GV4-3/7 | Código do IVA (CIVA), Decreto-Lei n.º 394-B/84, de 26 de dezembro, consolidated DL 394-B/84 <https://diario… |
| PT-1040 | legal-row | `pt.content` | L |  | (Not yet checked) |
| PT-1041 | legal-row | `pt.deadline` | S | GV4-3/7 | art. 36, n.º 1 (by the 5th working day after the tax becomes due) |
| PT-1042 | legal-row | `pt.simplified` | S | GV4-3/7 | art. 40 (EUR 1,000 for retailers selling goods to non-taxable persons; EUR 100 for other supplies; excludin… |
| PT-1043 | legal-row | `pt.retention` | L |  | (Not yet checked) |
| PT-1044 | legal-row | `pt.einvoice` | L |  | art. 36, n.º 10 (an electronic invoice needs the recipient's acceptance; AT Ofício-Circulado 30211/2019) |
| PT-1045 | legal-row | `pt.reverse` | L |  | (Not yet checked) |
| PT-1046 | legal-row | `pt.rates` | L |  | (Not yet checked) |
| PT-1047 | legal-row | `pt.oss` | L |  | (Not yet checked) |
| PT-1048 | legal-row | `pt.smallbiz` | L |  | art. 53 (exemption up to EUR 15,000 turnover in the previous year; ends in-year if exceeded by more than 25… |
| PT-1049 | legal-row | `pt.reporting` | L |  | (Not yet checked) |
| PT-1050 | legal-row | `pt.penalties` | L |  | (Not yet checked) |
| PT-1197 | oss-portal | `PORTALS.PT` | L |  | OSS portal address |
| PT-1383 | product-rate | `food.PT` | L |  | food: not yet source-checked |
| PT-1384 | product-rate | `restaurant.PT` | L |  | restaurant: not yet source-checked |
| PT-1385 | product-rate | `books.PT` | L |  | books: not yet source-checked |
| PT-1386 | product-rate | `medicines.PT` | L |  | medicines: not yet source-checked |
| PT-1387 | product-rate | `air.PT` | L |  | air: not yet source-checked |
| PT-1388 | product-rate | `transport.PT` | L |  | transport: not yet source-checked |
| PT-1389 | product-rate | `accommodation.PT` | L |  | accommodation: not yet source-checked |
| PT-1390 | product-rate | `culture.PT` | L |  | culture: not yet source-checked |

### AT Austria (wave 6): 38 items: O 1, S 13, U 0, L 24

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| AT-1 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 20% |
| AT-2 | status | `b2b.status` | S |  | B2B voluntary: No B2B e-invoicing mandate, and none has been announced before the EU rules of 1 July 2030. |
| AT-3 | detail | `b2b.details[0]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. |
| AT-4 | format | `b2b.formats` | L |  | ebInterface or Peppol BIS (voluntary) |
| AT-5 | status | `b2c.status` | S |  | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| AT-6 | status | `b2g.status` | S |  | B2G mandatory: E-invoicing is mandatory for suppliers to federal government bodies since 1 January 2014. |
| AT-7 | detail | `b2g.details[0]` | L |  | Invoices are submitted through the federal e-invoicing portal (e-Rechnung.gv.at) or Peppol. |
| AT-8 | detail | `b2g.details[1]` | L |  | The order reference given by the authority must be quoted; an invoice without it is rejected. |
| AT-9 | format | `b2g.formats` | L |  | ebInterface; Peppol BIS Billing 3.0 |
| AT-10 | channel | `b2g.channel` | L |  | Federal portal (Unternehmensserviceportal) or Peppol |
| AT-11 | simplified | `simplified` | S | GV1-3 | A small-value invoice is allowed up to €400 including VAT. |
| AT-12 | key-date | `timeline[0]` | S | GV1-3 | 1 Jan 2014: B2G e-invoicing mandatory for federal suppliers. |
| AT-13 | national-field | `national[0]` | L |  | Order reference of the federal body (BT-13; Federal e-invoicing rules): Mandatory on invoices to federal bo… |
| AT-14 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | e-Rechnung (Unternehmensserviceportal) <https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberbli… |
| AT-15 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | e-Rechnung an die öffentliche Verwaltung (USP) <https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-… |
| AT-16 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | eInvoicing in Austria (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGI… |
| AT-17 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | Eversheds Sutherland: the EU’s digital VAT reform (Austria) <https://www.eversheds-sutherland.com/de/austri… |
| AT-895 | legal-act | `at.main` | S | GV1-3 | Umsatzsteuergesetz 1994 (UStG 1994) BGBl. 663/1994 <https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=B… |
| AT-896 | legal-row | `at.content` | S | GV1-3 | § 11 |
| AT-897 | legal-row | `at.deadline` | L |  | (Not yet checked) |
| AT-898 | legal-row | `at.simplified` | S | GV1-3 | § 11(6) (invoices up to EUR 400) |
| AT-899 | legal-row | `at.retention` | L |  | (Not yet checked) |
| AT-900 | legal-row | `at.einvoice` | L |  | (Not yet checked) |
| AT-901 | legal-row | `at.reverse` | S | GV1-3 | § 19 (partial text seen) |
| AT-902 | legal-row | `at.rates` | L |  | (Not yet checked) |
| AT-903 | legal-row | `at.oss` | L |  | (Not yet checked) |
| AT-904 | legal-row | `at.smallbiz` | L |  | (Not yet checked) |
| AT-905 | legal-row | `at.reporting` | L |  | (Not yet checked) |
| AT-906 | legal-row | `at.penalties` | L |  | (Not yet checked) |
| AT-1176 | oss-portal | `PORTALS.AT` | S | GV4-4 | OSS portal address |
| AT-1215 | product-rate | `food.AT` | L |  | food: not yet source-checked |
| AT-1216 | product-rate | `restaurant.AT` | L |  | restaurant: not yet source-checked |
| AT-1217 | product-rate | `books.AT` | L |  | books: not yet source-checked |
| AT-1218 | product-rate | `medicines.AT` | L |  | medicines: not yet source-checked |
| AT-1219 | product-rate | `air.AT` | L |  | air: not yet source-checked |
| AT-1220 | product-rate | `transport.AT` | L |  | transport: not yet source-checked |
| AT-1221 | product-rate | `accommodation.AT` | L |  | accommodation: not yet source-checked |
| AT-1222 | product-rate | `culture.AT` | L |  | culture: not yet source-checked |

### BG Bulgaria (wave 6): 41 items: O 3, S 6, U 0, L 32

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| BG-45 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 20% |
| BG-46 | status | `b2b.status` | S |  | B2B voluntary: No B2B e-invoicing mandate today. A government bill would make it mandatory from 2028. |
| BG-47 | detail | `b2b.details[0]` | S | GV1-3 | A government bill that passed first reading in November 2026 would introduce mandatory e-invoicing and real… |
| BG-48 | detail | `b2b.details[1]` | L |  | Paper and electronic invoices are valid; an e-invoice needs the customer’s acceptance. |
| BG-49 | detail | `b2b.details[2]` | L |  | SAF-T reporting is being phased in between 2026 and 2029, starting with large businesses. |
| BG-50 | detail | `b2b.details[3]` | L |  | Bulgaria adopted the euro on 1 January 2026. |
| BG-51 | detail | `b2b.details[4]` | L |  | The European Commission's country factsheet gives a later timeline: legislation targeted by the end of 2026… |
| BG-52 | status | `b2c.status` | O | GV4-1 row 3 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| BG-53 | detail | `b2c.details[0]` | L |  | Retail sales are recorded on fiscal cash registers connected to the revenue agency. |
| BG-54 | status | `b2g.status` | O | GV4-1 row 4 | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| BG-55 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| BG-56 | detail | `b2g.details[1]` | L |  | The draft law of September 2026 would make e-invoicing to public bodies mandatory from 1 January 2028. |
| BG-57 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| BG-58 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| BG-59 | key-date | `timeline[0]` | S | GV4-2 BG.timeline[0] (NRA SAF-T documents page; MoF report) | 1 Jan 2026: SAF-T reporting for large taxpayers; other businesses phased in later (official documents give … |
| BG-60 | key-date | `timeline[1]` | L |  | 2028 (bill): Mandatory B2B and B2G e-invoicing under the draft VAT Act amendment. |
| BG-61 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | Фактуриране (Национална агенция за приходите) <https://new.nra.bg/wps/portal/nra/taxes/dds-v-balgariya/fakt… |
| BG-62 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Bulgaria (European Commission) <https://ec.europa.eu/digital-building-blocks/wikis/display/DI… |
| BG-63 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | National Assembly of Bulgaria: news <https://www.parliament.bg/bg/news/ID/6670> |
| BG-64 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | vatcalc: EU e-invoicing tracker <https://vatcalc.com/?p=40963> |
| BG-907 | legal-act | `bg.main` | L |  | Закон за данъка върху добавената стойност (ЗДДС, Law on VAT) ЗДДС <> |
| BG-908 | legal-row | `bg.content` | S | GV4-3/7 | art. 114(1) |
| BG-909 | legal-row | `bg.deadline` | L |  | (Not yet checked) |
| BG-910 | legal-row | `bg.simplified` | L |  | (Not yet checked) |
| BG-911 | legal-row | `bg.retention` | L |  | (Not yet checked) |
| BG-912 | legal-row | `bg.einvoice` | L |  | (Not yet checked) |
| BG-913 | legal-row | `bg.reverse` | L |  | (Not yet checked) |
| BG-914 | legal-row | `bg.rates` | L |  | (Not yet checked) |
| BG-915 | legal-row | `bg.oss` | L |  | (Not yet checked) |
| BG-916 | legal-row | `bg.smallbiz` | L |  | (Not yet checked) |
| BG-917 | legal-row | `bg.reporting` | L |  | (Not yet checked) |
| BG-918 | legal-row | `bg.penalties` | L |  | (Not yet checked) |
| BG-1178 | oss-portal | `PORTALS.BG` | L |  | No OSS portal address shown |
| BG-1231 | product-rate | `food.BG` | L |  | food: not yet source-checked |
| BG-1232 | product-rate | `restaurant.BG` | L |  | restaurant: not yet source-checked |
| BG-1233 | product-rate | `books.BG` | L |  | books: not yet source-checked |
| BG-1234 | product-rate | `medicines.BG` | L |  | medicines: not yet source-checked |
| BG-1235 | product-rate | `air.BG` | L |  | air: not yet source-checked |
| BG-1236 | product-rate | `transport.BG` | L |  | transport: not yet source-checked |
| BG-1237 | product-rate | `accommodation.BG` | L |  | accommodation: not yet source-checked |
| BG-1238 | product-rate | `culture.BG` | L |  | culture: not yet source-checked |

### CY Cyprus (wave 6): 33 items: O 3, S 3, U 0, L 27

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| CY-87 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 19% |
| CY-88 | status | `b2b.status` | O | GV4-1 row 8 | B2B voluntary: No B2B e-invoicing mandate. |
| CY-89 | detail | `b2b.details[0]` | L |  | No date has been found for one before the EU rules of 1 July 2030. |
| CY-90 | detail | `b2b.details[1]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. |
| CY-91 | status | `b2c.status` | O | GV4-1 row 9 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| CY-92 | status | `b2g.status` | S |  | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| CY-93 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| CY-94 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| CY-95 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| CY-96 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Cyprus (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/display/DIGI… |
| CY-97 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | VAT Guide: Fill in your VAT Return (Tax Department, 2024) <https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE… |
| CY-98 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Fonoa: e-invoicing and digital reporting in the EU <https://www.fonoa.com/blog/e-invoicing-and-digital-repo… |
| CY-931 | legal-act | `cy.main` | L |  | Ο περί Φόρου Προστιθέμενης Αξίας Νόμος του 2000 (VAT Law) 95(I)/2000 <> |
| CY-932 | legal-row | `cy.content` | L |  | (Not yet checked) |
| CY-933 | legal-row | `cy.deadline` | L |  | (Not yet checked) |
| CY-934 | legal-row | `cy.simplified` | L |  | (Not yet checked) |
| CY-935 | legal-row | `cy.retention` | L |  | (Not yet checked) |
| CY-936 | legal-row | `cy.einvoice` | L |  | (Not yet checked) |
| CY-937 | legal-row | `cy.reverse` | L |  | (Not yet checked) |
| CY-938 | legal-row | `cy.rates` | L |  | (Not yet checked) |
| CY-939 | legal-row | `cy.oss` | L |  | (Not yet checked) |
| CY-940 | legal-row | `cy.smallbiz` | L |  | (Not yet checked) |
| CY-941 | legal-row | `cy.reporting` | L |  | (Not yet checked) |
| CY-942 | legal-row | `cy.penalties` | L |  | (Not yet checked) |
| CY-1180 | oss-portal | `PORTALS.CY` | L |  | OSS portal address |
| CY-1247 | product-rate | `food.CY` | L |  | food: not yet source-checked |
| CY-1248 | product-rate | `restaurant.CY` | L |  | restaurant: not yet source-checked |
| CY-1249 | product-rate | `books.CY` | L |  | books: not yet source-checked |
| CY-1250 | product-rate | `medicines.CY` | L |  | medicines: not yet source-checked |
| CY-1251 | product-rate | `air.CY` | L |  | air: not yet source-checked |
| CY-1252 | product-rate | `transport.CY` | L |  | transport: not yet source-checked |
| CY-1253 | product-rate | `accommodation.CY` | L |  | accommodation: not yet source-checked |
| CY-1254 | product-rate | `culture.CY` | L |  | culture: not yet source-checked |

### CZ Czechia (wave 6): 37 items: O 2, S 10, U 0, L 25

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| CZ-99 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| CZ-100 | status | `b2b.status` | S |  | B2B voluntary: No B2B e-invoicing mandate. No domestic date has been announced before the EU rules of 1 Jul… |
| CZ-101 | detail | `b2b.details[0]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance; the local ISDOC format is w… |
| CZ-102 | detail | `b2b.details[1]` | L |  | Invoice data is reported monthly in the VAT control statement. |
| CZ-103 | format | `b2b.formats` | L |  | ISDOC (voluntary) |
| CZ-104 | status | `b2c.status` | S |  | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| CZ-105 | status | `b2g.status` | O | GV4-1 row 10 | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| CZ-106 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| CZ-107 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| CZ-108 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| CZ-109 | simplified | `simplified` | S | GV4-7 C CZ (e-Sbírka extract) | A simplified tax document is allowed up to CZK 10,000 including VAT. |
| CZ-110 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | 2025 Czechia eInvoicing Country Sheet (European Commission) <https://ec.europa.eu/digital-building-blocks/s… |
| CZ-111 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Czech Republic (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/page… |
| CZ-112 | source | `sources[2]` | S | GV3 §1 cleared link (search result) | Elektronická fakturace: základní informace (Ministerstvo financí) <https://mfcr.cz/cs/verejny-sektor/elektr… |
| CZ-113 | source | `sources[3]` | S | GV3 §1 cleared link (search result) | Informace GFŘ k fakturaci (2013 guidance) <https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/20… |
| CZ-114 | source | `sources[4]` | L | shown as "Other sources (not yet verified as official)" | Fonoa: e-invoicing and digital reporting in the EU <https://www.fonoa.com/blog/e-invoicing-and-digital-repo… |
| CZ-943 | legal-act | `cz.main` | L |  | Zákon č. 235/2004 Sb., o dani z přidané hodnoty 235/2004 Sb. <> |
| CZ-944 | legal-row | `cz.content` | S | GV4-3/7 | § 29 |
| CZ-945 | legal-row | `cz.deadline` | S | GV4-3/7 | § 28 |
| CZ-946 | legal-row | `cz.simplified` | S | GV4-3/7 | § 30a (content of a simplified tax document) |
| CZ-947 | legal-row | `cz.retention` | L |  | (Not yet checked) |
| CZ-948 | legal-row | `cz.einvoice` | L |  | (Not yet checked) |
| CZ-949 | legal-row | `cz.reverse` | L |  | (Not yet checked) |
| CZ-950 | legal-row | `cz.rates` | L |  | (Not yet checked) |
| CZ-951 | legal-row | `cz.oss` | L |  | (Not yet checked) |
| CZ-952 | legal-row | `cz.smallbiz` | L |  | (Not yet checked) |
| CZ-953 | legal-row | `cz.reporting` | L |  | (Not yet checked) |
| CZ-954 | legal-row | `cz.penalties` | L |  | (Not yet checked) |
| CZ-1181 | oss-portal | `PORTALS.CZ` | L |  | OSS portal address |
| CZ-1255 | product-rate | `food.CZ` | L |  | food: not yet source-checked |
| CZ-1256 | product-rate | `restaurant.CZ` | L |  | restaurant: not yet source-checked |
| CZ-1257 | product-rate | `books.CZ` | L |  | books: not yet source-checked |
| CZ-1258 | product-rate | `medicines.CZ` | L |  | medicines: not yet source-checked |
| CZ-1259 | product-rate | `air.CZ` | L |  | air: not yet source-checked |
| CZ-1260 | product-rate | `transport.CZ` | L |  | transport: not yet source-checked |
| CZ-1261 | product-rate | `accommodation.CZ` | L |  | accommodation: not yet source-checked |
| CZ-1262 | product-rate | `culture.CZ` | L |  | culture: not yet source-checked |

### LT Lithuania (wave 6): 35 items: O 6, S 4, U 0, L 25

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| LT-426 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 21% |
| LT-427 | status | `b2b.status` | O | GV4-1 row 27 | B2B voluntary: No B2B e-invoicing mandate, and no confirmed date for one. |
| LT-428 | detail | `b2b.details[0]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. |
| LT-429 | detail | `b2b.details[1]` | L |  | Registers of issued and received invoices are reported monthly to the tax authority (i.SAF). |
| LT-430 | status | `b2c.status` | O | GV4-1 row 28 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| LT-431 | status | `b2g.status` | O | GV4-1 row 29 | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 July 2017; since 1 July 2024 it runs… |
| LT-432 | format | `b2g.formats` | L |  | EN 16931 (Peppol BIS Billing 3.0) |
| LT-433 | channel | `b2g.channel` | L |  | SABIS or Peppol |
| LT-434 | key-date | `timeline[0]` | O | GV4-2 LT.timeline[0] | 1 Jul 2017: B2G e-invoicing mandatory. |
| LT-435 | key-date | `timeline[1]` | O | GV4-2 LT.timeline[1] | Jul 2024: SABIS replaces eSąskaita for B2G. |
| LT-436 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| LT-437 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Lithuania (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DI… |
| LT-438 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Elektroninės sąskaitos faktūros paslauga (VMI) <https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-pas… |
| LT-439 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Banqup: mandatory e-invoicing in the Baltics <https://www.banqup.com/resources/blog/how-mandatory-e-invoici… |
| LT-1099 | legal-act | `lt.main` | L |  | Pridėtinės vertės mokesčio įstatymas, 5 March 2002, No IX-751 No IX-751 <> |
| LT-1100 | legal-row | `lt.content` | S | GV4-3/7 | art. 80 |
| LT-1101 | legal-row | `lt.deadline` | L |  | (Not yet checked) |
| LT-1102 | legal-row | `lt.simplified` | S | GV4-3/7 | art. 80(9) (shorter list of details; the art. 79(14) till-receipt point is not yet checked) |
| LT-1103 | legal-row | `lt.retention` | L |  | (Not yet checked) |
| LT-1104 | legal-row | `lt.einvoice` | L |  | (Not yet checked) |
| LT-1105 | legal-row | `lt.reverse` | L |  | (Not yet checked) |
| LT-1106 | legal-row | `lt.rates` | L |  | (Not yet checked) |
| LT-1107 | legal-row | `lt.oss` | L |  | (Not yet checked) |
| LT-1108 | legal-row | `lt.smallbiz` | L |  | (Not yet checked) |
| LT-1109 | legal-row | `lt.reporting` | L |  | (Not yet checked) |
| LT-1110 | legal-row | `lt.penalties` | L |  | (Not yet checked) |
| LT-1192 | oss-portal | `PORTALS.LT` | L |  | OSS portal address |
| LT-1343 | product-rate | `food.LT` | L |  | food: not yet source-checked |
| LT-1344 | product-rate | `restaurant.LT` | L |  | restaurant: not yet source-checked |
| LT-1345 | product-rate | `books.LT` | L |  | books: not yet source-checked |
| LT-1346 | product-rate | `medicines.LT` | L |  | medicines: not yet source-checked |
| LT-1347 | product-rate | `air.LT` | L |  | air: not yet source-checked |
| LT-1348 | product-rate | `transport.LT` | L |  | transport: not yet source-checked |
| LT-1349 | product-rate | `accommodation.LT` | L |  | accommodation: not yet source-checked |
| LT-1350 | product-rate | `culture.LT` | L |  | culture: not yet source-checked |

### MT Malta (wave 6): 35 items: O 6, S 5, U 0, L 24

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| MT-460 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 18% |
| MT-461 | status | `b2b.status` | S |  | B2B voluntary: No domestic B2B e-invoicing mandate. |
| MT-462 | detail | `b2b.details[0]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. |
| MT-463 | detail | `b2b.details[1]` | L |  | Malta has enacted its ViDA measures (Budget Measures Implementation Act 2026). Their commencement on 1 Janu… |
| MT-464 | status | `b2c.status` | S |  | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| MT-465 | status | `b2g.status` | S |  | B2G voluntary: Public bodies must be able to receive e-invoices, but suppliers are not generally obliged to… |
| MT-466 | detail | `b2g.details[0]` | L |  | Under Directive 2014/55/EU every contracting authority must accept an EN 16931 e-invoice. Individual author… |
| MT-467 | format | `b2g.formats` | L |  | EN 16931 (UBL or CII) |
| MT-468 | channel | `b2g.channel` | L |  | Peppol or the authority’s portal |
| MT-469 | simplified | `simplified` | L |  | A simplified invoice is allowed up to €100. |
| MT-470 | key-date | `timeline[0]` | O | GV4-2 MT.timeline[0] (addendum; 1 Jan 2027 start: MTCA notes, S) | 10 Mar 2026: ViDA measures enacted, commencing 1 January 2027. |
| MT-471 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | e-Invoicing (Ministry for Finance) <https://finance.gov.mt/resources/einvoicing/> |
| MT-472 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | eInvoicing in Malta (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITA… |
| MT-473 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Fiskaly: e-invoicing mandates in Europe 2026 <https://www.fiskaly.com/blog/e-invoicing-mandates-in-europe-2… |
| MT-1123 | legal-act | `mt.main` | O | GV4-3/7 | Value Added Tax Act, Chapter 406 of the Laws of Malta Cap. 406 <https://legislation.mt/eli/cap/406/eng/pdf> |
| MT-1124 | legal-row | `mt.content` | O | GV4-3/7 | art. 50(5) and the Twelfth Schedule (Tax Invoice) |
| MT-1125 | legal-row | `mt.deadline` | O | GV4-3/7 | art. 50(1) and Twelfth Schedule item 2(1)(a): by the 15th day of the month following the chargeable event o… |
| MT-1126 | legal-row | `mt.simplified` | L |  | (Not yet checked) |
| MT-1127 | legal-row | `mt.retention` | L |  | (Not yet checked) |
| MT-1128 | legal-row | `mt.einvoice` | L |  | (Not yet checked) |
| MT-1129 | legal-row | `mt.reverse` | O | GV4-3/7 | Twelfth Schedule: the invoice carries the words "Reverse Charge" |
| MT-1130 | legal-row | `mt.rates` | L |  | (Not yet checked) |
| MT-1131 | legal-row | `mt.oss` | L |  | (Not yet checked) |
| MT-1132 | legal-row | `mt.smallbiz` | L |  | (Not yet checked) |
| MT-1133 | legal-row | `mt.reporting` | L |  | (Not yet checked) |
| MT-1134 | legal-row | `mt.penalties` | L |  | (Not yet checked) |
| MT-1194 | oss-portal | `PORTALS.MT` | L |  | OSS portal address |
| MT-1359 | product-rate | `food.MT` | L |  | food: not yet source-checked |
| MT-1360 | product-rate | `restaurant.MT` | L |  | restaurant: not yet source-checked |
| MT-1361 | product-rate | `books.MT` | L |  | books: not yet source-checked |
| MT-1362 | product-rate | `medicines.MT` | L |  | medicines: not yet source-checked |
| MT-1363 | product-rate | `air.MT` | L |  | air: not yet source-checked |
| MT-1364 | product-rate | `transport.MT` | L |  | transport: not yet source-checked |
| MT-1365 | product-rate | `accommodation.MT` | L |  | accommodation: not yet source-checked |
| MT-1366 | product-rate | `culture.MT` | L |  | culture: not yet source-checked |

### SE Sweden (wave 6): 40 items: O 10, S 5, U 0, L 25

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| SE-727 | rate | `standardRate` | O | GV4-1 §1.6 TEDB | Standard rate 25% |
| SE-728 | status | `b2b.status` | S |  | B2B voluntary: No B2B e-invoicing mandate. A government inquiry into e-invoicing and reporting was appointe… |
| SE-729 | detail | `b2b.details[0]` | L |  | The inquiry (Dir. 2026:9) reports by 30 November 2027. |
| SE-730 | detail | `b2b.details[1]` | L |  | Paper and PDF invoices are valid. An e-invoice needs the customer’s acceptance. |
| SE-731 | format | `b2b.formats` | L |  | Peppol BIS Billing 3.0 (voluntary) |
| SE-732 | channel | `b2b.channel` | L |  | Peppol (voluntary) |
| SE-733 | status | `b2c.status` | O | GV4-1 row 43 | B2C voluntary: No e-invoicing mandate for sales to consumers. |
| SE-734 | status | `b2g.status` | O | GV4-1 row 44 | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 April 2019. |
| SE-735 | detail | `b2g.details[0]` | L |  | Applies to all public procurement contracts entered into from that date. |
| SE-736 | format | `b2g.formats` | L |  | Peppol BIS Billing 3.0 |
| SE-737 | channel | `b2g.channel` | L |  | Peppol |
| SE-738 | simplified | `simplified` | O | GV4-7 C SE (17 kap. 26 §) | A simplified invoice is allowed up to SEK 4,000 including VAT. |
| SE-739 | key-date | `timeline[0]` | O | GV4-2 SE.timeline[0] | 1 Apr 2019: B2G e-invoicing mandatory. |
| SE-740 | key-date | `timeline[1]` | S | GV4-2 SE.timeline[1] | 5 Feb 2026: Government inquiry into e-invoicing appointed. |
| SE-741 | national-field | `national[0]` | L |  | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS… |
| SE-742 | source | `sources[0]` | S | GV3 §1 cleared link (search result) | eInvoicing in Sweden (European Commission) <https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGIT… |
| SE-743 | source | `sources[1]` | S | GV3 §1 cleared link (search result) | Information to providers: electronic orders and invoices (Skatteverket) <https://skatteverket.se/servicelan… |
| SE-744 | source | `sources[2]` | L | shown as "Other sources (not yet verified as official)" | Regeringen: kommittédirektiv Dir. 2026:9 <https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/202… |
| SE-745 | source | `sources[3]` | L | shown as "Other sources (not yet verified as official)" | vatcalc: Sweden progresses mandatory e-invoicing <https://www.vatcalc.com/sweden/sweden-progresses-mandator… |
| SE-1075 | legal-act | `se.main` | O | GV4-3/7 | Mervärdesskattelag (2023:200) SFS 2023:200 <https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-… |
| SE-1076 | legal-row | `se.content` | O | GV4-3/7 | 17 kap. 24 § (25 §: items 9 to 11 may be omitted where the buyer owes the VAT) |
| SE-1077 | legal-row | `se.deadline` | L |  | (Not yet checked) |
| SE-1078 | legal-row | `se.simplified` | O | GV4-3/7 | 17 kap. 26 § (up to SEK 4,000 including VAT, or where trade practice makes full content difficult); minimum… |
| SE-1079 | legal-row | `se.retention` | O | GV4-3/7 | Bokföringslagen 7 kap. 2 §: until the end of the seventh year after the end of the calendar year in which t… |
| SE-1080 | legal-row | `se.einvoice` | L |  | (Not yet checked) |
| SE-1081 | legal-row | `se.reverse` | L |  | (Not yet checked) |
| SE-1082 | legal-row | `se.rates` | L |  | (Not yet checked) |
| SE-1083 | legal-row | `se.oss` | L |  | (Not yet checked) |
| SE-1084 | legal-row | `se.smallbiz` | O | GV4-3/7 | 18 kap. (Lag 2024:942): annual domestic turnover not above SEK 120,000 in the calendar year or either of th… |
| SE-1085 | legal-row | `se.reporting` | L |  | (Not yet checked) |
| SE-1086 | legal-row | `se.penalties` | L |  | (Not yet checked) |
| SE-1202 | oss-portal | `PORTALS.SE` | S | GV4-4 | OSS portal address |
| SE-1423 | product-rate | `food.SE` | L |  | food: not yet source-checked |
| SE-1424 | product-rate | `restaurant.SE` | L |  | restaurant: not yet source-checked |
| SE-1425 | product-rate | `books.SE` | L |  | books: not yet source-checked |
| SE-1426 | product-rate | `medicines.SE` | L |  | medicines: not yet source-checked |
| SE-1427 | product-rate | `air.SE` | L |  | air: not yet source-checked |
| SE-1428 | product-rate | `transport.SE` | L |  | transport: not yet source-checked |
| SE-1429 | product-rate | `accommodation.SE` | L |  | accommodation: not yet source-checked |
| SE-1430 | product-rate | `culture.SE` | L |  | culture: not yet source-checked |

### EU EU layer (wave 7): 121 items: O 21, S 89, U 0, L 11

| id | Area | Key | State | Ref | Text |
|---|---|---|---|---|---|
| EU-746 | timeline-node | `adoption` | S | GV1-3 | 2025-03-11 [in-force] Council adopts the ViDA package: The Council adopted Directive (EU) 2025/516, Regulat… |
| EU-747 | timeline-node | `oj-publication` | S | GV1-3 | 2025-03-25 [in-force] The three acts are published: The Directive, the Regulation and the Implementing Regu… |
| EU-748 | timeline-node | `entry-into-force` | S | GV1-3 | 2025-04-14 [in-force] Directive 2025/516 enters into force: Member states can start introducing the measure… |
| EU-749 | timeline-node | `customs-flat-duty` | O | GV4-2 | 2026-07-01 [in-force] EUR 3 customs duty on low-value parcels: €3 customs duty per item in consignments of … |
| EU-750 | timeline-node | `handling-fee-2026` | S | GV1-3 | 2026-11-01 [in-force] €2 customs handling fee on e-commerce imports: A Union handling fee of €2 per item ap… |
| EU-751 | timeline-node | `rc-qrm-expiry` | S | GV1-3 | 2026-12-31 [upcoming] Optional reverse charge and QRM due to expire: The optional domestic reverse charge (… |
| EU-752 | timeline-node | `ms-option-domestic` | S | GV1-3 | 2025-04-14 [optional] Member states may introduce domestic e-invoicing: Member states may require businesse… |
| EU-753 | timeline-node | `dr-start` | S | GV1-3 | 2030-07-01 [upcoming] EU e-invoicing and digital reporting start for intra-EU B2B: From 1 July 2030 e-invoi… |
| EU-754 | timeline-node | `einvoice-definition-2030` | S | GV1-3 | 2030-07-01 [upcoming] E-invoice redefined as structured data: From 1 July 2030 an “electronic invoice” is o… |
| EU-755 | timeline-node | `invoice-rules-2030` | S | GV1-3 | 2030-07-01 [upcoming] Invoice issue rules in Arts 222 and 223 change: From 1 July 2030, invoices for intra-… |
| EU-756 | timeline-node | `alignment-2035` | S | GV1-3 | 2035-01-01 [upcoming] Domestic real-time reporting aligned with the EU system: Member states with domestic … |
| EU-757 | timeline-node | `platform-rule-2028` | S | GV1-3 | 2028-07-01 [optional] Platform deemed-supplier rule can start: From 1 July 2028 a platform that facilitates… |
| EU-758 | timeline-node | `platform-delay-ends` | S | GV1-3 | 2030-01-01 [upcoming] Latest date for the platform rule: The platform rule applies in every member state fr… |
| EU-759 | timeline-node | `ioss-150-proposal` | S | GV1-3 | 2026-11-09 [proposed] Proposal: remove the €150 IOSS limit: On 9 November 2026 the Council agreed to remove… |
| EU-760 | timeline-node | `clarifications-2027` | S | GV1-3 | 2027-01-01 [upcoming] OSS and IOSS clarifications apply: From 1 January 2027 minor clarifications to the OS… |
| EU-761 | timeline-node | `svr-2028` | S | GV1-3 | 2028-07-01 [upcoming] Single VAT registration starts: From 1 July 2028 the OSS schemes are extended and the… |
| EU-762 | timeline-node | `calloff-new-end` | S | GV1-3 | 2028-06-30 [upcoming] Last date to start call-off stock: Call-off stock arrangements can cover only goods d… |
| EU-763 | timeline-node | `calloff-end` | S | GV1-3 | 2029-06-30 [upcoming] Call-off stock rule ends: The call-off stock rule (Article 17a) ceases to apply on 30… |
| EU-764 | timeline-node | `ioss-supplier-liable-2028` | S | GV1-3 | 2028-07-01 [upcoming] Sellers and platforms liable for import VAT: For distance sales of imported goods tha… |
| EU-779 | vida-timeline | `VIDA_TIMELINE[0]` | S | GV1-2 | 14 Apr 2025: ViDA in force. Member states may mandate domestic e-invoicing for established taxpayers withou… |
| EU-780 | vida-timeline | `VIDA_TIMELINE[1]` | S | GV1-2 | 1 Jan 2027: ViDA clarifications to the OSS and IOSS rules take effect; energy supplies to consumers come un… |
| EU-781 | vida-timeline | `VIDA_TIMELINE[2]` | S | GV1-2 | 1 Jul 2028: Single VAT registration (wider OSS) and the platform deemed-supplier rule start; member states … |
| EU-782 | vida-timeline | `VIDA_TIMELINE[3]` | S | GV1-2 | 1 Jul 2030: Structured e-invoice (EN 16931) becomes mandatory for intra-EU B2B supplies, issued no later th… |
| EU-783 | vida-timeline | `VIDA_TIMELINE[4]` | S | GV1-2 | 1 Jan 2035: Domestic real-time reporting systems that pre-date ViDA must be aligned with the EU standard. |
| EU-784 | legal-act | `eu-vat-dir.main` | S | GV1-3 | Council Directive 2006/112/EC of 28 November 2006 on the common system of value added tax Directive 2006/11… |
| EU-785 | legal-row | `eu-vat-dir.content` | S | GV1-3 | Art. 226 (only the listed details are required for VAT purposes on invoices issued under Arts 220 and 221; … |
| EU-786 | legal-row | `eu-vat-dir.deadline` | S | GV1-3 | Art. 222 (from 1 July 2030: no later than 10 days after the chargeable event for Art. 138 supplies and Arts… |
| EU-787 | legal-row | `eu-vat-dir.simplified` | S | GV1-3 | Art. 220a (simplified invoice allowed up to EUR 100 or the national-currency equivalent) and Art. 226b (min… |
| EU-788 | legal-row | `eu-vat-dir.summary` | S | GV1-3 | Art. 223 (summary invoices for supplies chargeable in the same calendar month; for Art. 222 supplies, issue… |
| EU-789 | legal-row | `eu-vat-dir.retention` | S | GV1-3 | Arts. 244 to 247 (every taxable person stores copies of invoices; each member state sets the storage period… |
| EU-790 | legal-row | `eu-vat-dir.einvoice` | S | GV1-3 | Art. 217 (definition), Art. 218 and Art. 232 (acceptance; Art. 233 authenticity, integrity, legibility). Do… |
| EU-791 | legal-row | `eu-vat-dir.reverse` | S | GV1-3 | Art. 196 (customer pays VAT on Art. 44 services from a non-established supplier); Arts. 199a and 199b (opti… |
| EU-792 | legal-row | `eu-vat-dir.smallbiz` | S | GV1-3 | Art. 284 (national cap of EUR 85,000, as amended by Directive (EU) 2020/285) |
| EU-793 | legal-row | `eu-vat-dir.platforms` | S | GV1-3 | Art. 28a (inserted by Directive (EU) 2025/516; from 1 July 2028; member states may delay to 1 January 2030 … |
| EU-794 | legal-row | `eu-vat-dir.oss` | S | GV1-3 | Title XII, Chapter 6, special schemes for B2C services and distance sales; the IOSS is in Section 4 |
| EU-795 | legal-row | `eu-vat-dir.reporting` | S | GV1-3 | Arts. 262 to 264 (intra-EU transaction reporting from 1 July 2030: issuer at issue, recipient within 5 days… |
| EU-796 | legal-act | `eu-vida-dir.main` | S | GV1-3 | Council Directive (EU) 2025/516 of 11 March 2025 (VAT in the Digital Age) Directive (EU) 2025/516, OJ 25 Ma… |
| EU-797 | legal-row | `eu-vida-dir.oss` | S | GV1-3 | Art. 2 (clarifications from 1 January 2027); Art. 3 (single VAT registration from 1 July 2028) |
| EU-798 | legal-row | `eu-vida-dir.platforms` | S | GV1-3 | Art. 3, point (1): apply no earlier than 1 July 2028 and no later than 1 January 2030 |
| EU-799 | legal-row | `eu-vida-dir.einvoice` | S | GV1-3 | Art. 1, points 2 and 3 (domestic mandate option, from 14 April 2025, Art. 6(1)); Art. 5 (from 1 July 2030) |
| EU-800 | legal-row | `eu-vida-dir.reporting` | S | GV1-3 | Art. 5 (application from 1 July 2030) |
| EU-801 | legal-act | `eu-sme-dir.main` | S | GV1-3 | Council Directive (EU) 2020/285 of 18 February 2020 (special scheme for small enterprises) Directive (EU) 2… |
| EU-802 | legal-row | `eu-sme-dir.smallbiz` | S | GV1-3 | Art. 284 of Directive 2006/112/EC, as amended |
| EU-803 | legal-act | `eu-vida-reg.main` | S | GV1-3 | Council Regulation (EU) 2025/517 of 11 March 2025, amending Regulation (EU) No 904/2010 on administrative c… |
| EU-804 | legal-row | `eu-vida-reg.reporting` | S | GV1-3 | Arts. 1 to 5, applied in stages up to 1 July 2032 |
| EU-805 | legal-act | `eu-vida-impl.main` | S | GV1-3 | Council Implementing Regulation (EU) 2025/518 of 11 March 2025, amending Implementing Regulation (EU) No 28… |
| EU-806 | legal-row | `eu-vida-impl.platforms` | S | GV1-3 | Art. 9 (not applicable to payment-only, listing-only or redirect-only services, or to cost-sharing for road… |
| EU-807 | legal-act | `eu-customs-reg.main` | S | GV1-3 | Council Regulation (EU) 2026/382 of 11 February 2026 (customs duty on low-value consignments) Regulation (E… |
| EU-808 | legal-row | `eu-customs-reg.oss` | S | GV1-3 | Flat customs duty of EUR 3 (customs, not VAT) |
| EU-809 | legal-act | `eu-en16931.main` | S | GV1-3 | Commission Implementing Decision (EU) 2017/1870 of 16 October 2017 (reference of EN 16931-1:2017 and the sy… |
| EU-810 | legal-row | `eu-en16931.standard` | S | GV1-3 | Whole decision |
| EU-1135 | legal-further | `EU_FURTHER[0]` | L |  | Council Implementing Regulation (EU) No 282/2011 |
| EU-1136 | legal-further | `EU_FURTHER[1]` | L |  | Council Regulation (EU) No 904/2010 (administrative cooperation) |
| EU-1137 | legal-further | `EU_FURTHER[2]` | L |  | Council Directive 2010/45/EU (invoicing) |
| EU-1138 | legal-further | `EU_FURTHER[3]` | L |  | Directive 2014/55/EU (e-invoicing in public procurement) |
| EU-1139 | legal-further | `EU_FURTHER[4]` | L |  | Council Directive (EU) 2017/2455 and Directive (EU) 2019/1995 (e-commerce package) |
| EU-1140 | legal-further | `EU_FURTHER[5]` | L |  | Council Implementing Regulation (EU) 2019/2026 |
| EU-1141 | legal-further | `EU_FURTHER[6]` | L |  | Council Regulation (EU) 2017/2454 |
| EU-1142 | legal-further | `EU_FURTHER[7]` | L |  | Council Directive (EU) 2025/1539 (import VAT liability, from 1 July 2028) |
| EU-1143 | legal-further | `EU_FURTHER[8]` | L |  | Commission Implementing Regulation (EU) 2026/1869 (transfer of own goods scheme) |
| EU-1144 | legal-further | `EU_FURTHER[9]` | L |  | Commission Delegated Regulation (EU) 2026/2152 (EUR 2 handling fee) |
| EU-1145 | legal-further | `EU_FURTHER[10]` | L |  | Directive (EU) 2022/890 (Arts 199a and 199b to 31 December 2026) |
| EU-1146 | glossary | `electronic-invoice` | S | GV2 §4 | Electronic invoice (from 1 July 2030): An invoice whose data, at least the data to be reported, is issued, … |
| EU-1147 | glossary | `en-16931` | S | GV2 §4 | EN 16931: The European standard for e-invoices: a common data model of invoice terms, whose current edition… |
| EU-1148 | glossary | `business-term` | S | GV2 §4 | Business term (BT) code: The fixed identifier EN 16931 gives each invoice data item, for example BT-27 for … |
| EU-1149 | glossary | `ubl-cii` | S | GV2 §4 | UBL and CII: The two XML syntaxes in which an EN 16931 invoice is usually written: OASIS Universal Business… |
| EU-1150 | glossary | `acceptance` | S | GV2 §4 | Acceptance (of an e-invoice): The buyer’s agreement to receive invoices electronically, which EU law requir… |
| EU-1151 | glossary | `digital-reporting` | S | GV2 §4 | Digital reporting (DRR): Sending the data of each intra-EU B2B invoice to the tax authority when it is issu… |
| EU-1152 | glossary | `recapitulative-statement` | S | GV2 §4 | Recapitulative statement (EC Sales List): Today’s periodic list of intra-EU supplies sent to the tax author… |
| EU-1153 | glossary | `summary-invoice` | S | GV2 §4 | Summary invoice: One invoice covering several supplies whose VAT becomes chargeable in the same calendar mo… |
| EU-1154 | glossary | `simplified-invoice` | S | GV2 §4 | Simplified invoice: A shorter invoice with minimum content (date, supplier, goods or services, VAT amount) … |
| EU-1155 | glossary | `reverse-charge` | S | GV2 §4 | Reverse charge: The customer, not the supplier, pays the VAT, for example on B2B services bought from a sup… |
| EU-1156 | glossary | `qrm` | S | GV2 §4 | Quick Reaction Mechanism (QRM): The special reverse-charge measure in Article 199b of the VAT Directive, wh… |
| EU-1157 | glossary | `deemed-supplier` | S | GV2 §4 | Deemed supplier (platform): A platform treated for VAT as if it had received and supplied the service it fa… |
| EU-1158 | glossary | `facilitating-platform` | S | GV2 §4 | Facilitating platform: An electronic interface such as a marketplace, platform or portal through which shor… |
| EU-1159 | glossary | `short-term-accommodation` | S | GV2 §4 | Short-term accommodation: Accommodation let without interruption to the same person for up to 30 nights, tr… |
| EU-1160 | glossary | `oss` | S | GV2 §4 | One Stop Shop (OSS): A scheme that lets a business declare and pay VAT on cross-border B2C sales in the EU … |
| EU-1161 | glossary | `ioss` | S | GV2 §4 | Import One Stop Shop (IOSS): The same one-registration scheme for distance sales of low-value goods importe… |
| EU-1162 | glossary | `member-state-of-identification` | S | GV2 §4 | Member state of identification: The member state where a business registers for an OSS scheme and declares … |
| EU-1163 | glossary | `member-state-of-consumption` | S | GV2 §4 | Member state of consumption: The member state where the supply takes place and the VAT is due. |
| EU-1164 | glossary | `single-vat-registration` | S | GV2 §4 | Single VAT registration (SVR): ViDA’s third pillar, which extends the OSS and adds a mandatory reverse char… |
| EU-1165 | glossary | `transfer-of-own-goods` | S | GV2 §4 | Transfer of own goods scheme: A new OSS scheme from July 2028 for reporting movements of a business’s own g… |
| EU-1166 | glossary | `handling-fee` | S | GV2 §4 | Handling fee (customs): A EUR 2 per item EU customs charge on goods sold in distance sales, from 1 November… |
| EU-1167 | glossary | `b2g-e-invoicing` | S | GV2 §4 | B2G e-invoicing: Invoicing public bodies, which under EU law must be able to receive and process e-invoices… |
| EU-1168 | glossary | `peppol` | S | GV2 §4 | Peppol: An open network for exchanging e-invoices in which a business connects once, through a certified ac… |
| EU-1169 | glossary | `xrechnung` | S | GV2 §4 | XRechnung: Germany’s national usage specification of EN 16931 (a CIUS), a purely structured format. |
| EU-1170 | glossary | `zugferd-factur-x` | S | GV2 §4 | ZUGFeRD / Factur-X: A hybrid invoice of a PDF with embedded structured XML data, in which the structured da… |
| EU-1171 | glossary | `ksef` | S | GV2 §4 | KSeF: Poland’s National e-Invoicing System, through which structured invoices are issued and shared; an inv… |
| EU-1172 | glossary | `fa3` | S | GV2 §4 | FA(3): The XML logical structure that all Polish structured invoices in KSeF must follow since 1 February 2… |
| EU-1173 | glossary | `sdi` | S | GV2 §4 | SdI (Sistema di Interscambio): Italy’s e-invoicing hub, run by the Revenue Agency, which checks FatturaPA X… |
| EU-1174 | glossary | `plateforme-agreee` | S | GV2 §4 | Plateforme agréée: In France, a platform registered by the tax administration that issues, transmits and re… |
| EU-1175 | glossary | `verifactu` | S | GV2 §4 | VERI*FACTU: Spain’s requirements for invoicing software, which must be met before 6 October 2028. |
| EU-1203 | oss-rule | `RETURN_Q` | S | GV4-4 | RETURN_Q |
| EU-1204 | oss-rule | `THRESHOLD_NOTE` | O | GV4-4 | THRESHOLD_NOTE |
| EU-1205 | oss-rule | `CORRECTIONS_NOTE` | O | GV4-4 | CORRECTIONS_NOTE |
| EU-1206 | oss-rule | `RECORDS_NOTE` | O | GV4-4 | RECORDS_NOTE |
| EU-1207 | oss-rule | `EXCLUSION_NOTE` | O | GV4-4 | EXCLUSION_NOTE |
| EU-1208 | oss-upcoming | `UPCOMING[0]` | O | GV4-2 | €3 duty |
| EU-1209 | oss-upcoming | `UPCOMING[1]` | S | GV2 §1.5 | €2 handling fee |
| EU-1210 | oss-upcoming | `UPCOMING[2]` | S | GV2 §1.5 | 1 Jan 2027 clarifications |
| EU-1211 | oss-upcoming | `UPCOMING[3]` | S | GV2 §1.5 | call-off stock |
| EU-1212 | oss-upcoming | `UPCOMING[4]` | S | GV2 §1.5 | 1 Jul 2028 SVR |
| EU-1213 | oss-upcoming | `UPCOMING[5]` | S | GV2 §1.5 | import VAT liability |
| EU-1214 | oss-upcoming | `UPCOMING[6]` | S | GV2 §1.5 | IOSS €150 proposal |
| EU-1431 | en16931 | `BT-1` | O | GV4-5 | EN 16931 code(s) BT-1 on the sample invoice |
| EU-1432 | en16931 | `BT-2` | O | GV4-5 | EN 16931 code(s) BT-2 on the sample invoice |
| EU-1433 | en16931 | `BT-72` | S | GV4-5 | EN 16931 code(s) BT-72 on the sample invoice |
| EU-1434 | en16931 | `BT-27, BG-5` | O | GV4-5 | EN 16931 code(s) BT-27, BG-5 on the sample invoice |
| EU-1435 | en16931 | `BT-31` | O | GV4-5 | EN 16931 code(s) BT-31 on the sample invoice |
| EU-1436 | en16931 | `BT-44, BG-8` | O | GV4-5 | EN 16931 code(s) BT-44, BG-8 on the sample invoice |
| EU-1437 | en16931 | `BT-48` | O | GV4-5 | EN 16931 code(s) BT-48 on the sample invoice |
| EU-1438 | en16931 | `BT-129, BT-153` | O | GV4-5 | EN 16931 code(s) BT-129, BT-153 on the sample invoice |
| EU-1439 | en16931 | `BT-146` | O | GV4-5 | EN 16931 code(s) BT-146 on the sample invoice |
| EU-1440 | en16931 | `BT-119, BT-152` | O | GV4-5 | EN 16931 code(s) BT-119, BT-152 on the sample invoice |
| EU-1441 | en16931 | `BT-116` | O | GV4-5 | EN 16931 code(s) BT-116 on the sample invoice |
| EU-1442 | en16931 | `BT-117, BT-110` | O | GV4-5 | EN 16931 code(s) BT-117, BT-110 on the sample invoice |
| EU-1443 | en16931 | `BT-120, BT-121` | O | GV4-5 | EN 16931 code(s) BT-120, BT-121 on the sample invoice |
| EU-1444 | en16931 | `BT-24, BT-3, BT-5` | O | GV4-5 | EN 16931 code(s) BT-24, BT-3, BT-5 on the sample invoice |
| EU-1445 | en16931 | `BT-109, BT-110, BT-112, BT-115` | O | GV4-5 | EN 16931 code(s) BT-109, BT-110, BT-112, BT-115 on the sample invoice |
| EU-1446 | en16931 | `BT-81, BT-84` | O | GV4-5 | EN 16931 code(s) BT-81, BT-84 on the sample invoice |
| EU-1447 | engine | `Art. 226 bases` | S | GV2 contradiction 4 | Requirement basis "Art. 226 VAT Directive" (and 226(4), 226(11a)) |
