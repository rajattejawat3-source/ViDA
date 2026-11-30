# BE Belgium: country research (wave 1)

Researcher brief, Research Leader house rules. Today is 30 November 2026. Branch team-updates-11. All pages were seen on 2026-11-30.

**Scope.** This covers all 49 BE ledger items (O 3, S 11, L 35) in docs/verification-ledger.json. The three O items were re-checked as well. I also read the BE entries in src/others.js, src/timeline.js (`be-2026`), src/legal.js (`be`), src/oss.js (PORTALS.BE), src/verified.js and the earlier BE notes in docs/.

**Method.** Pages were opened with curl's default user-agent (type **O**). Where the host refused the connection or served a challenge, I used official search extracts only (type **S**). Vendor pages were used only as leads and are never cited as evidence.

**Hosts opened (O):**
- einvoice.belgium.be: the English pages of the FPS BOSA / FPS Finance e-invoicing site.
- ec.europa.eu: the eInvoicing in Belgium country page, last updated 16 Oct 2026.
- ec.europa.eu/taxation_customs/tedb: the TEDB VAT Search API. I sent my own POST with dateTo 2026/11/30 and got HTTP 200. Every BE row shows situationOn 2026/07/01. The response is saved in the scratchpad at be/vat_resp.json.

**Counts:** 49 items: **20 CONFIRMED, 25 CORRECTED, 4 NOT FOUND**. Nine items moved from S to O (BE-19, 34, 35, 36, 40, 41, 42, 765, 888). Of the 35 L items, 26 now rest on O evidence.

Key short names for URLs used below:
- **[B2B]** https://einvoice.belgium.be/en/article/structured-electronic-invoices-between-companies-are-compulsory-2026 (O)
- **[WHEN]** https://einvoice.belgium.be/en/article/when-e-invoicing-mandatory (O)
- **[FAQB2B]** https://einvoice.belgium.be/en/FAQ/general-questions-b2b (O; FAQ index says B2B section last updated 06.05.2026)
- **[FAQSPEC]** https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing (O)
- **[FAQPEP]** https://einvoice.belgium.be/en/FAQ/general-questions-about-peppol (O)
- **[FAQEREP]** https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting (O)
- **[GOV]** https://einvoice.belgium.be/en/article/e-invoicing-government (O)
- **[SEND]** https://einvoice.belgium.be/en/article/how-do-you-send-your-e-invoice-administration (O)
- **[KEEP]** https://einvoice.belgium.be/en/article/how-do-i-keep-invoices-received-electronic-invoicing (O; dated 08/04/2026)
- **[TOL]** https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026 (O; dated 18/12/2025)
- **[EC]** https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium (O; "Last updated: Oct 16, 2026")
- **[TEDB]** https://ec.europa.eu/taxation_customs/tedb/#/vat-search (O; data from tedb/rest-api/vatSearch, dateTo 2026/11/30, BE rows situationOn 2026/07/01)
- **[KAMER]** https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf (S; the host refused the connection with a proxy 403)

---

## 1. Statuses

| # | id | key | current text | verdict | URL | type | quote (original; English gloss where needed) | seen |
|---|---|---|---|---|---|---|---|---|
| 1 | BE-19 | b2b.status | B2B mandatory: Structured e-invoicing has been mandatory for domestic B2B since 1 January 2026. | **CONFIRMED** (S→O) | [WHEN]; [B2B]; [EC] | O | [WHEN]: "As from 1 January 2026, structured electronic invoicing will be compulsory for nearly all transactions between Belgian enterprises liable to VAT (B2B)." [EC]: "Business-to-business (B2B) eInvoicing became mandatory in Belgium on 1 January 2026" | 2026-11-30 |
| 2 | BE-27 | b2c.status | B2C voluntary: No e-invoicing mandate for sales to consumers. | **CONFIRMED** (O) | [WHEN]; [EC] | O | [WHEN]: "The obligation to issue structured electronic invoices does not apply to supplies of goods or services provided to individuals for their private use (“B2C” …)." [EC]: "There is no business-to-consumer (B2C) eInvoicing mandate." | 2026-11-30 |
| 3 | BE-29 | b2g.status | B2G mandatory: … A Royal Decree of 9 March 2022 phases it in by contract value and publication date; contracts below EUR 3,000 are exempt. | **CORRECTED** (minor) | [GOV]; [EC]; [SEND] | O | [EC]: "The Royal Decree of March 9, 2022 further expands this obligation, introducing a phased implementation based on contract value and publication date. Suppliers must issue eInvoices for tenders, except for contracts below EUR 3 000". [GOV]: "(1) The obligation generally applies to contracts with a value of EUR 3,000 or more (excluding VAT). However, contracting authorities can be stricter … Federal contracting authorities have also had to impose electronic invoicing below €3,000 since 1 March 2024." | 2026-11-30 |

**Replacement for row 3 (BE-29 headline):** "E-invoicing to public bodies is mandatory. A Royal Decree of 9 March 2022 phases it in by contract value and publication date. Contracts below EUR 3,000 excluding VAT are generally exempt, but contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024."

## 2. Dates, thresholds and article numbers

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 4 | BE-34 | timeline[0] | Mar 2024: B2G e-invoicing mandatory for public contracts published from 1 March 2024 with an estimated value above €3,000 (above €30,000 since 1 May 2023). | **CORRECTED** (S→O) | [WHEN]; [GOV] | O (the €30,000 / 1 May 2023 part was not seen on any opened page) | "For invoicing to public authorities (“B2G” …), electronic invoicing is compulsory for contracts published after 1 March 2024." "The obligation generally applies to contracts with a value of EUR 3,000 or more (excluding VAT)." | 2026-11-30 |
| 5 | BE-35 | timeline[1] | 1 Jan 2026: Domestic B2B e-invoicing mandatory. | **CONFIRMED** (S→O) | [WHEN]; [FAQB2B] Q14 | O | "As from 1 January 2026, any invoice falling within the scope of the electronic invoicing obligation that is drawn up, issued or sent as from 1 January 2026 must be in the form of a structured electronic invoice (as referred to in article 53, § 2bis, new, of the VAT Code)." | 2026-11-30 |
| 6 | BE-36 | timeline[2] | 2028 (planned): Near real-time e-reporting. | **CONFIRMED** (S→O) | [EC]; [FAQEREP] | O | [EC]: "Belgium intends to widen the obligation of eInvoicing, with an eReporting layer, by 2028. … This electronic VAT reporting system will be near  real-time (Continuous Transactions Control). The system will replace in time the existing annual sales listing." [FAQEREP]: "This measure is included in the federal coalition agreement (timing: 2028) but has yet to be transposed into Belgian law." | 2026-11-30 |
| 7 | BE-37 | changes[0] | 2026-10-27: E-reporting bill filed in the Chamber (DOC 56 1846/001). | **CONFIRMED** (S) | [KAMER] | S (host refused) | The search result title for the official PDF reads: "27 oktober 2026 27 octobre 2026 1846/001 DOC 56 1846/001 DOC 56 04738". A Chamber extract gives the bill's title: "Wetsontwerp tot wijziging van het Wetboek van de belasting over de toegevoegde waarde wat de invoering van de verplichting tot elektronische rapportering en de opheffing van de verplichting tot indiening van de jaarlijkse lijst van belastingplichtige afnemers betreft" (Gloss: a bill amending the VAT Code to introduce an obligation of electronic reporting and abolish the obligation to file the annual list of taxable customers.) The src entry carries `type: 'O'`. That should read 'S' until the PDF is opened. | 2026-11-30 |
| 8 | BE-24 | b2b.details[4] | A bill filed … on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. A committee report followed on 20 November 2026. It is a bill, not law. | **CORRECTED** (the committee-report sentence was not found) | [KAMER] | S | Filing and title: as in row 7. 2028 date, from a search extract of the official PDF (Council of State opinion): "Vervolgens geeft de Raad van State aan dat de ontworpen regeling vanaf 1 januari 2028 ook een elektronische rapportering oplegt …" (Gloss: the Council of State notes that from 1 January 2028 the scheme also imposes electronic reporting …) **Not found:** any Chamber document dated 20 November 2026. Two dekamer/lachambre-restricted searches were run. One extract mentions a provisional Finance and Budget committee record of 17 November 2026 discussing e-reporting. It does not show a report on DOC 1846 dated 20 November. | 2026-11-30 |
| 9 | BE-888 | legal be.einvoice | art. 53, §2bis (B2B e-invoicing via Peppol for invoices issued from 1 January 2026) | **CONFIRMED** (S→O) | [FAQB2B] Q14; [B2B] | O | "… must be in the form of a structured electronic invoice (as referred to in article 53, § 2bis, new, of the VAT Code)." [B2B]: "Structured electronic invoices will be sent via a decentralised network called Peppol." The FAQ index also lists "Law of 06.02.2024 amending the Value Added Tax Code and the Income Tax Code 1992 as regards the introduction of the electronic invoicing obligation", linked to https://www.ejustice.just.fgov.be/eli/wet/2024/02/06/2024001635/staatsblad. That page served a challenge and was not opened. | 2026-11-30 |
| 10 | BE-765 | timeline be-2026 | 2026-01-01 [in-force] … Structured B2B e-invoicing via Peppol applies to invoices issued from 1 January 2026. | **CONFIRMED** (S→O) | [FAQB2B] Q14; [WHEN] | O | As row 5, plus row 9 for Peppol. Optional precision: the official wording is "drawn up, issued or sent as from 1 January 2026". | 2026-11-30 |
| 11 | BE-18 | standardRate | Standard rate 21% | **CONFIRMED** (O) | [TEDB] | O | STANDARD 21.0, situationOn 2026/07/01: "Article 1, paragraph 1, of the Royal Decree n° 20 of 20 July 1970" | 2026-11-30 |
| 12 | BE-33 | simplified | A simplified invoice is allowed up to €125 excluding VAT. | **CORRECTED** | Article: [FAQSPEC] Q18 (O). Amount: https://www.ejustice.just.fgov.be/eli/arrete/1992/12/29/1992003823/justel (S; the host serves a challenge) | O (article) / S (amount) | [FAQSPEC]: "18. Can I still send simplified invoices (art. 13 RD1)? Yes. This should also be (at least) via the Peppol-BIS format." The Justel extract (RD No. 1, art. 13) reads: "Les assujettis sont autorisés à émettre une facture simplifiée dans les cas suivants : 1° lorsque le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée" (Gloss: taxable persons may issue a simplified invoice where the invoice amount is not more than EUR 100 excluding VAT). No official source showing €125 for simplified invoices was found. An FPS Finance extract uses €125 including VAT for another rule (invoices to private persons for vehicle parts and work). | 2026-11-30 |
| 13 | BE-30 | b2g.details[0] | Contracts below €3,000 excluding VAT are exempt at federal level. | **CORRECTED** | [GOV]; [WHEN] | O | "(1) The obligation generally applies to contracts with a value of EUR 3,000 or more (excluding VAT). However, contracting authorities can be stricter by including a provision to this effect in the contract documents. Federal contracting authorities have also had to impose electronic invoicing below €3,000 since 1 March 2024." | 2026-11-30 |
| 14 | BE-23 | b2b.details[3] | Penalties were not applied until 31 March 2026. | **CORRECTED** | [TOL] | O | "the FPS Finance will show tolerance during the first three months of 2026 and will not apply penalties for any offence relating to the new obligation of e-invoicing. This tolerance is granted provided that the enterprise can demonstrate that it has taken steps in a timely and reasonable manner in order to comply with the new obligation." "Under no circumstances will we grant a general postponement." [FAQB2B] Q23 adds a self-billing flexibility "till 30 June 2026". Vendor pages (leads only) report that the tolerance ended on 31 March 2026 with no extension. No official page confirming the end date was opened: finances.belgium.be serves a challenge. | 2026-11-30 |

**Replacements for section 2:**
- **Row 4, BE-34:** `{ date: 'Mar 2024', text: 'B2G e-invoicing mandatory for public contracts published after 1 March 2024 with a value of EUR 3,000 or more excluding VAT.' }`. Drop the "(above €30,000 since 1 May 2023)" part. It rests only on the earlier S extract (efactuur.belgium.be, host refused) and was not upgraded.
- **Row 8, BE-24:** "A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. It is a bill, not law." Remove the committee-report sentence until a Chamber document is seen.
- **Row 12, BE-33:** "A simplified invoice is allowed up to €100 excluding VAT (Royal Decree No. 1, art. 13). Between Belgian businesses it must also be a structured e-invoice (Peppol BIS)." Confidence: medium, because the amount is S only.
- **Row 13, BE-30:** "The obligation generally applies to contracts of €3,000 or more excluding VAT. Contracting authorities can require e-invoicing below that amount, and federal contracting authorities have had to since 1 March 2024."
- **Row 14, BE-23:** "During the first three months of 2026 the FPS Finance applied no penalties for offences specific to the new obligation, provided the business had taken timely and reasonable steps to comply. There was no general postponement. Flexibility for self-billing ran until 30 June 2026."

## 3. B2B / B2G details, formats, channels

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 15 | BE-20 | b2b.details[0] | Applies between VAT taxable persons established in Belgium. Businesses VAT-registered in Belgium without an establishment are not covered for now. | **CONFIRMED** | [FAQB2B] Q2; [EC] | O | "VAT-registered persons not established in Belgium without a permanent establishment, even if they are identified for VAT purposes in Belgium, are not subject to the obligation. The law is still being amended on this point." | 2026-11-30 |
| 16 | BE-21 | b2b.details[1] | Peppol BIS Billing 3.0 over Peppol is the default; another EN 16931 format is allowed only if both parties agree. | **CONFIRMED** | [EC] | O | "Peppol is the primary format and transmission method in Belgium: no entity can solely decide to derogate to it. Alternative formats and transmission methods can only be used when there is a mutual agreement between parties, and the alternative format can be converted to EN16931." | 2026-11-30 |
| 17 | BE-22 | b2b.details[2] | Not covered: supplies exempt under Article 44 of the VAT Code and businesses in bankruptcy. | **CONFIRMED** (an optional addition is possible) | [EC] | O | "eInvoicing applies to all local B2B VAT transactions in Belgium unless exempt under article 44 of the Belgian VAT Code". "Excluded suppliers are foreign entities solely registered for VAT in Belgium, Belgian entities conducting certain VAT-exempt activities, bankrupt entities, and those under a special flat-rate scheme, which will be abolished in 2028." The flat-rate-scheme exclusion could be added. | 2026-11-30 |
| 18 | BE-25 | b2b.formats | Peppol BIS Billing 3.0 (EN 16931) | **CONFIRMED** | [EC] | O | "Mandatory support of EN 16931 (CIUS Peppol BIS Invoice on Peppol network) for both B2G and B2B mandate." "Belgium uses a predefined format called Peppol BIS BILLING 3.0 … This format follows the European standard (EN 16931)" | 2026-11-30 |
| 19 | BE-26 | b2b.channel | Peppol network | **CONFIRMED** | [B2B] | O | "Structured electronic invoices will be sent via a decentralised network called Peppol." | 2026-11-30 |
| 20 | BE-28 | b2c.details[0] | Retailers generally need not issue an invoice to private individuals, with exceptions such as vehicles and building work. | **CORRECTED** | https://finance.belgium.be/en/node/203 (FPS Finance "Boekhouding en facturering") | S (finance.belgium.be refused; finances.belgium.be serves a challenge) | "Er is geen factureringsverplichting bij het leveren van goederen of diensten aan natuurlijke personen die ze bestemmen voor hun privégebruik. Men kan er wel voor kiezen om een factuur uit te reiken." (Gloss: there is no invoicing obligation for supplies to natural persons for their private use; one may choose to issue an invoice.) Exceptions in the extract: "bij de levering van nieuwe vervoermiddelen … Dit geldt ook voor de levering van hun onderdelen en toebehoren en voor de werken die eraan gebeuren voor meer dan 125 euro" (Gloss: on supply of new means of transport … also parts, accessories and work on them above EUR 125). The building-work exception was garbled in the extract and is not confirmed. | 2026-11-30 |
| 21 | BE-31 | b2g.formats | Peppol BIS Billing 3.0 | **CONFIRMED** | [EC] | O | As row 18 ("for both B2G and B2B mandate"). | 2026-11-30 |
| 22 | BE-32 | b2g.channel | Peppol, through the Mercurius platform | **CORRECTED** | [EC]; https://einvoice.belgium.be/en/article/mercurius-electronic-mail-room-our-public-entities | O | [EC]: "Contracting Authorities can use this platform or another Peppol-enabled commercial solution." "This involved the Mercurius platform (until December 2026), the transition to a new platform for Contracting Authorities". "As from 1 January 2027, the FPS Finances will be the responsible authority." Mercurius page: "Mercurius receives invoices sent to Belgian public entities and passes them on to their recipients." | 2026-11-30 |

**Replacements for section 3:**
- **Row 20, BE-28:** "No invoice is required for supplies to private individuals for their private use, with exceptions such as new means of transport (and parts or work on vehicles above €125)." The building-work exception is still open.
- **Row 22, BE-32:** "Peppol. Public bodies receive through the Mercurius platform (until December 2026, then a new platform) or another Peppol solution." Consider a timeline or changes note: Mercurius ends in December 2026, and the FPS Finance becomes the responsible authority from 1 January 2027 (EC, O).

## 4. National fields

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 23 | BE-38 | national[0] | Enterprise number (KBO/BCE) (BT-30; Peppol BIS): Identifies the parties on Peppol (scheme 0208). | **CONFIRMED** (scheme 0208; the BT-30 mapping was not seen on an official page) | [FAQPEP] Q4 | O | "In Belgium, at least one company must be registered with a company number (from the Crossroads Bank for Enterprises, scheme-ID 0208)." | 2026-11-30 |
| 24 | BE-39 | national[1] | Buyer reference or order number (BT-10 / BT-13; Peppol BIS): One of the two must be present in a Peppol BIS invoice. | **NOT FOUND** | Searched [FAQSPEC], [FAQPEP], [FAQB2B], [EC] | – | None of the opened official BE or EC pages states this rule. It comes from the Peppol BIS specification (docs.peppol.eu), which is not on the official-source list and was not opened. | 2026-11-30 |

## 5. Legal rows (src/legal.js `be`)

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 25 | BE-883 | be.main | BTW-Wetboek / Code de la taxe sur la valeur ajoutée (VAT Code), url null | **NOT FOUND** (URL) | Tried https://www.ejustice.just.fgov.be/eli/wet/1969/07/03/1969070301/justel. It returned a challenge page ("This question is for testing whether you are a human visitor"), so I did not retry. | – | The title is consistent with the bill title in row 7 ("Wetboek van de belasting over de toegevoegde waarde"). No official consolidated-text URL was opened. Keep url null. | 2026-11-30 |
| 26 | BE-884 | be.content | (Not yet checked) | **CORRECTED** (partial) | [FAQSPEC] Q13 | O | "the total amount of VAT must be stated in the national currency (see Article 5, §1, 9°, of royal decree no. 1)" | 2026-11-30 |
| 27 | BE-885 | be.deadline | (Not yet checked) | **NOT FOUND** | Searched the FPS Finance and Justel domains for the invoice issue deadline; checked [FAQSPEC] and [FAQB2B] | – | No official extract stated the issue deadline. | 2026-11-30 |
| 28 | BE-886 | be.simplified | (Not yet checked) | **CORRECTED** | as row 12 | O (article) / S (amount) | as row 12 | 2026-11-30 |
| 29 | BE-887 | be.retention | (Not yet checked) | **CORRECTED** | [KEEP] | O | "For the FPS Finance, you must keep all invoices and copies of invoices for seven years as from 1 January of the year following their date of issue. You may be required to keep the invoices for a longer period (15 or 25 years) in the context of the application of the revision rules." The FAQ index lists "Article 60 of the VAT Code" under useful links, but the article text was not opened (Fisconet on minfin.fgov.be was refused). | 2026-11-30 |
| 30 | BE-889 | be.reverse | (Not yet checked) | **CORRECTED** (partial; the charging article was not found) | [FAQSPEC] Q27 | O | "No, provided that the invoice does state ‘reverse-charging of VAT’ or ‘reverse charge’. The mandatory detailed information required under Article 20, § 3 of RD No 1 may be included in a field for additional, unstructured information." | 2026-11-30 |
| 31 | BE-890 | be.rates | (Not yet checked) | **CORRECTED** | [TEDB] | O | "Article 1, paragraph 1, of the Royal Decree n° 20 of 20 July 1970" (21%). Reduced rows cite "Royal Decree N° 20, Table A" (6.0) and "Royal Decree N° 20, Table B" (12.0). | 2026-11-30 |
| 32 | BE-891 | be.oss | (Not yet checked) | **NOT FOUND** | vat-one-stop-shop.ec.europa.eu was refused; financien.belgium.be was refused; finances.belgium.be served a challenge | – | No article for the OSS was seen. | 2026-11-30 |
| 33 | BE-892 | be.smallbiz | (Not yet checked) | **CORRECTED** | Threshold: [FAQB2B] Q2 (O). Article: https://finance.belgium.be/en/node/220 (FPS Finance "Btw-regelingen", S) | O (threshold) / S (article) | [FAQB2B]: "The obligation applies if you make use of the exemption scheme for small businesses (if your company's annual turnover does not exceed €25,000)". FPS extract: "De vrijstellingsregeling is van toepassing op kleine ondernemingen waarvan de jaarlijkse omzet niet meer bedraagt dan 25.000 euro (excl. btw)." (Gloss: the exemption scheme applies to small businesses with annual turnover of no more than EUR 25,000 excl. VAT.) The article "56bis" and "KB nr. 19 van 29 juni 2014" appear only in the search tool's summary, not in a verbatim extract, so the article number needs the verifier's check. | 2026-11-30 |
| 34 | BE-893 | be.reporting | (Not yet checked) | **CORRECTED** | [FAQEREP]; [KAMER] | O / S | [FAQEREP]: "In the first phase, which will come into force on 1 January 2026, no information from the electronic invoice will yet be sent to the administration. This measure is included in the federal coalition agreement (timing: 2028) but has yet to be transposed into Belgian law." "Near real-time electronic transactional reporting will replace the annual customer listing." Bill: see row 7. | 2026-11-30 |
| 35 | BE-894 | be.penalties | (Not yet checked) | **CORRECTED** | [FAQSPEC] Q26 | O | "When a structured electronic invoice has not been issued, is missing mandatory information or contains inaccuracies: proportional tax fine in accordance with the provision of Table C of the Annex to Royal Decree No 41 of 30 January 1987." "When an electronic invoice has not been drawn up or issued within the deadline: non-proportional tax fine in accordance with … section 2 of the Annex to Royal Decree No 44 of 9 July 2012." "… pursuant to Article 5 of the Royal Decree of 08 July 2025, heading I of section 2 of the Annex to Royal Decree No. 44 … is supplemented by the provision under C … 'C. Failure to have the technical means to issue and receive a structured electronic invoice first offence: 1,500 euro second offence (1): 3,000 euro following offences (1): 5,000 euro'". Repeat offences count only if established "no earlier than three months after the previous infringement". | 2026-11-30 |

**Replacement `topics` for `be`:**
- `content`: `{ art: 'Royal Decree No. 1, art. 5, §1 (invoice particulars; 9°: total VAT in national currency)', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checkType: 'O' }`. Confidence: medium. Only point 9° was seen, cited as part of art. 5 §1.
- `simplified`: `{ art: 'Royal Decree No. 1, art. 13 (1°: invoice not above EUR 100 excluding VAT); from 2026 also in Peppol BIS between Belgian businesses', checkType: 'S' }`. The amount is S; the article is O through [FAQSPEC].
- `retention`: `{ art: 'Seven years from 1 January of the year after the invoice date; 15 or 25 years where the revision rules apply (immovable property); article not seen', url: 'https://einvoice.belgium.be/en/article/how-do-i-keep-invoices-received-electronic-invoicing', checkType: 'O' }`
- `reverse`: `{ art: 'Royal Decree No. 1, art. 20, §3 (invoice must state "reverse charge"; detailed particulars); the charging article was not seen', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checkType: 'O' }`
- `rates`: `{ art: 'Royal Decree No. 20 of 20 July 1970: art. 1 (21%), Table A (6%), Table B (12%)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checkType: 'O' }`
- `smallbiz`: `{ art: 'Exemption scheme for small businesses with annual turnover up to EUR 25,000 excluding VAT (art. 56bis VAT Code, to be confirmed)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', checkType: 'O' }`
- `reporting`: `{ art: 'No e-reporting in force; bill DOC 56 1846/001 (filed 27 October 2026) would introduce it from 1 January 2028 and abolish the annual client listing', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting', checkType: 'O (FAQ) / S (bill)' }`
- `penalties`: `{ art: 'Royal Decree No. 41 (1987), Annex Table C (proportional fine); Royal Decree No. 44 (2012), Annex section 2, heading I, A and B; C added by the Royal Decree of 8 July 2025, art. 5: EUR 1,500 / 3,000 / 5,000 for lacking the technical means to issue and receive structured e-invoices', url: 'https://einvoice.belgium.be/en/FAQ/specific-questions-about-e-invoicing', checkType: 'O' }`

## 6. Sources

| # | id | key | current text | verdict | URL | type | quote / note | seen |
|---|---|---|---|---|---|---|---|---|
| 36 | BE-40 | sources[0] | Structured electronic invoices between companies are compulsory since 2026 (FPS Finance) | **CONFIRMED** (S→O) | [B2B] | O | HTTP 200; the page title matches. The page footer reads "Copyright © 2026 - SPF Stratégie et Appui" (FPS BOSA). The "(FPS Finance)" label could be "(FPS BOSA / FPS Finance)". | 2026-11-30 |
| 37 | BE-41 | sources[1] | General questions on the B2B obligation (FPS Finance FAQ) | **CONFIRMED** (S→O) | [FAQB2B] | O | HTTP 200; title "General questions on the B2B obligation (invoicing to companies)". The Peppol Authority wording appears on [FAQPEP] Q8, not here: "In Belgium, the FPS BOSA has taken on this role since 1 January 2016." | 2026-11-30 |
| 38 | BE-42 | sources[2] | eInvoicing in Belgium (European Commission) | **CONFIRMED** (S→O) | [EC] | O | HTTP 200. "Last updated: Oct 16, 2026". | 2026-11-30 |
| 39 | BE-43 | sources[3] | Chamber of Representatives: bill DOC 56 1846/001 | **CONFIRMED** (S; official host) | [KAMER] | S | The exact URL appeared in an official-domain search result with the title "27 oktober 2026 27 octobre 2026 1846/001 DOC 56 1846/001". This is an official parliamentary source, so it can move out of "not yet verified as official", marked as a search extract. | 2026-11-30 |
| 40 | BE-44 | sources[4] | Taxually: e-invoicing mandates by country 2026 | **CORRECTED**: remove | – | – | A vendor page is not an official source under house rules. Every fact it supported is now covered by rows 1 to 39. Replacement: add [FAQEREP] https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting (O) and [TOL] https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026 (O). | 2026-11-30 |

## 7. OSS portal

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 41 | BE-1177 | PORTALS.BE | https://financien.belgium.be/sites/default/files/downloads/165-oss-registratie.pdf | **CONFIRMED** (S) | the same URL | S (financien.belgium.be refused by the proxy) | The exact URL was returned in an official-domain search with the title "165-oss-registratie.pdf". The extract gives the steps: "You must be logged into Intervat. Click afterwards on "One Stop Shop (OSS) – EU e-commerce". In the "Dashboard", click on "Registration Request"." An English variant was also returned: https://finance.belgium.be/sites/default/files/downloads/165-oss-registration.pdf (title "1/23 One Stop Shop (OSS)"). | 2026-11-30 |

## 8. Product rates (src/products.js CELLS, BE column)

Source for all rows: [TEDB] (O). I made my own POST to tedb/rest-api/vatSearch with dateTo 2026/11/30, and every BE row has situationOn 2026/07/01. National law (Royal Decree No. 20 on Justel) could not be opened because of the ejustice challenge, so the rates rest on TEDB alone. TEDB notes the data is supplied by member states.

| # | id | key | current | verdict | proposed cell | TEDB quote (category → comment) | seen |
|---|---|---|---|---|---|---|---|
| 42 | BE-1223 | food.BE | not yet source-checked | **CORRECTED** | `{ rate: null, basis: '', note: 'The item decides: most foodstuffs are taxed at 6% (Royal Decree No. 20, Table A); margarine is taxed at 12%. Alcoholic drinks fall outside the 6% category.' }` | REDUCED 6.0 "Foodstuffs …" → "Royal Decree N° 20, Table A, cat. X, excluded beers with an actual alcoholic strength by volume > 0.5% vol. and other drinks with an actual alcoholic strength by volume > 1.2% vol."; REDUCED 12.0 → "Royal Decree N° 20, Table B, category VI   The reduced rate only applies for margarine in 1517" | 2026-11-30 |
| 43 | BE-1224 | restaurant.BE | not yet source-checked | **CORRECTED** | `{ rate: 12, basis: REDUCED, note: 'Drinks are excluded from the 12% rate.' }` | REDUCED 12.0 "Restaurant and catering services, it being possible to exclude the supply of (alcoholic and/or non-alcoholic) beverages" → "Royal Decree N° 20, Table B, category I excluded the provision of beverages" | 2026-11-30 |
| 44 | BE-1225 | books.BE | not yet source-checked | **CORRECTED** | `{ rate: 6, basis: REDUCED, note: 'Paper and digital; some newspapers and periodicals are exempt with a right to deduct.' }` | REDUCED 6.0 → "Newspapers, periodicals and books (digital and on paper) - Royal Decree N° 20, Table A, category XIX"; REDUCED 0.0 → "Exemption with deduction right - Newspapers and some periodical publications under the conditions provided for in Royal Decree N° 20, Table C, category I" | 2026-11-30 |
| 45 | BE-1226 | medicines.BE | not yet source-checked | **CORRECTED** | `{ rate: 6, basis: REDUCED }` | REDUCED 6.0 "Pharmaceutical products …" → "Royal Decree N° 20, Table A, category XVII The reduced rates only applies to: -medicinal products registered as medicines/medicinal product  according to the Belgian law" | 2026-11-30 |
| 46 | BE-1227 | air.BE | not yet source-checked | **CORRECTED** | `{ rate: null, basis: '', note: 'International air passenger transport is exempt (VAT Code, art. 41, §1, 1°). Other passenger transport is taxed at 6%.' }` | REDUCED 0.0 "Transport of passengers …" → "Sea passenger transport, international air passenger transport, … - Article 41, § 1, 1° of the Belgian VAT Code"; REDUCED 6.0 → "Other transport of passengers as well as their accompanying unchecked luggage and animals - Royal Decree N° 20, Table A, category XXV". TEDB has no separate row for domestic flights. | 2026-11-30 |
| 47 | BE-1228 | transport.BE | not yet source-checked | **CORRECTED** | `{ rate: 6, basis: REDUCED }` | REDUCED 6.0 → "Other transport of passengers as well as their accompanying unchecked luggage and animals - Royal Decree N° 20, Table A, category XXV" | 2026-11-30 |
| 48 | BE-1229 | accommodation.BE | not yet source-checked | **CORRECTED** | `{ rate: 12, basis: REDUCED }` | REDUCED 12.0 "Accommodation provided in hotels and similar establishments, including the provision of holiday accommodation and the letting of places on camping or caravan sites" → "Royal Decree N° 20, Table B, category IV" | 2026-11-30 |
| 49 | BE-1230 | culture.BE | not yet source-checked | **CORRECTED** | `{ rate: 6, basis: REDUCED, note: 'Recognised non-profit cultural bodies can be exempt.' }` | REDUCED 6.0 → "Admission to and use of cultural and entertainment facilities according to Royal Decree N° 20, Table A, category XXVIII"; REDUCED 0.0 → "Institutions who are recognised by the government and whose revenues are only used to cover their operational costs according to article 44, § 2, 7° and 9° of the Belgian VAT Code" | 2026-11-30 |

---

## Summary

**BE research: 49 items: 20 CONFIRMED, 25 CORRECTED, 4 NOT FOUND. S→O upgrades: 9** (BE-19, BE-34, BE-35, BE-36, BE-40, BE-41, BE-42, BE-765, BE-888).

Evidence type of the final verdicts:
- 40 rest wholly or mainly on O. Three of these have an S part: the amount in BE-33 and BE-886, and the article in BE-892.
- 5 rest on S only: BE-24, BE-28, BE-37, BE-43 and BE-1177.
- 4 were not found.

### Blocked hosts (not worked around)
- **www.ejustice.just.fgov.be:** served a challenge page ("This question is for testing whether you are a human visitor") for the Law of 6 Feb 2024 (ELI), the Royal Decree of 8 July 2025, the Law numac 2026001291 and Justel for the VAT Code. Not retried.
- **finances.belgium.be:** served a challenge page (captcha) on /fr/entreprises/tva, /tva/taux-tva and the tolerance news page.
- **Refused by the proxy (CONNECT 403):** financien.belgium.be, finance.belgium.be, www.dekamer.be, efactuur.belgium.be, efacture.belgium.be, erechnung.belgium.be (the NL, FR and DE einvoice pages redirect there), www.minfin.fgov.be (Fisconet) and vat-one-stop-shop.ec.europa.eu.
- **eur-lex.europa.eu:** HTTP 202 (challenge). Not needed for BE items.

### Items still open
1. **BE-24:** the committee report "20 November 2026" on DOC 56 1846. Not found; open dekamer.be when it is reachable.
2. **BE-34:** "above €30,000 since 1 May 2023". Only the earlier efactuur.belgium.be S extract exists.
3. **BE-33 / BE-886:** the €100 amount in RD No. 1, art. 13 is S (Justel extract); it needs an O check.
4. **BE-28:** the building-work exception to the no-invoice rule for private customers was not confirmed.
5. **BE-39:** the BT-10 / BT-13 rule needs a Peppol BIS source, which is not on the official list.
6. **BE-883:** no official consolidated VAT Code URL was opened.
7. **BE-885 (deadline) and BE-891 (OSS article):** not found.
8. **BE-892:** the article number 56bis is not in a verbatim extract.
9. **BE-889:** the domestic reverse-charge charging article was not seen.
10. **BE-23:** the official end of the tolerance (31 March 2026, no extension) is reported only by vendors.
11. **Product rates:** they rest on TEDB (situation 1 July 2026). RD No. 20 itself was not opened.
12. **src change notes for the COO and verifier:**
    - changes[0] carries `type: 'O'` but is S.
    - The B2G channel should note that Mercurius ends in December 2026 and that the FPS Finance becomes the responsible authority from 1 January 2027 ([EC]).
