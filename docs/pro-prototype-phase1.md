# Pro prototype, phase 1 (Malta first, core country-neutral)

Code: `src/pro.js` (core), routes in `server.js` under `/api/pro/…`, tests in `test/pro.test.js`. No screen yet (API only).
Runs on the owner's server in the same sqlite file as the accounts. Later, a subscriber's own database can replace `db`.

## What it does
| Item | How |
|---|---|
| Many companies from day one | `pro_companies` and `pro_members`; every call goes through `member()`, so one user never sees another company's data. |
| Posted invoices, sequential numbers | One counter per company and document type, taken inside a transaction, no gaps. A failed self-check uses no number. Prefix is per company (`INV-00001`, credit notes `CN-00001`). |
| Status | `draft` → `posted` → `credited`. |
| Cannot be changed | Database triggers refuse any edit or delete of a posted document. A mistake is corrected by a credit note. |
| Credit notes | Full credit of one posted invoice, once. Same lines and parties; BT-25 and BT-26 name the original. Partial credit is not built. |
| Peppol BIS Billing 3.0 file | Stored with the invoice, built by `toUbl` (identifiers in docs/peppol-bis-check.md). "Peppol-ready, not validated". |
| Self-check before posting | The editor's `checkInvoice`: errors stop the posting and are returned with the field. Warnings are returned but do not stop it. |
| Log | `pro_events`: who posted, credited, when. |

## Not checked yet (shown as such, not asserted)
- Maltese numbering rules beyond Art. 226 (separate credit-note series, year reset, prefixes): cfr.gov.mt is blocked (mt-verified.md, P-rows). The prefixes are the company's own choice.
- Retention period and storage rules for invoices in Malta: not researched.
- Sending: needs a Peppol access point (pro-decisions.md). Not in phase 1; the file is downloaded.
- Amounts come from the guide's rate tables; a rate flagged "not yet checked" there is still unchecked here.

## Next
Screen for companies, drafts and posted list; partial credit notes; then batch VIES, ViDA 2030 flags, EC Sales List draft.

## Batch VIES check (added after phase 1)
Code: `src/vies.js` (lookup, shared with the editor's `/api/vies`), customers and batch in `src/pro.js`, tab "Customers" on the Pro screen.
- Customer list = every buyer VAT number on the company's invoices and drafts.
- "Check all with VIES" asks one number at a time with a 1.5 s pause, one batch per company at once (VIES limits concurrent requests).
- Every check is kept with its date and result (valid, not registered, or VIES did not answer). "Did not answer" is never shown as invalid and is tried again in the next batch.
- "Needs attention": the customer has a posted exempt intra-Community supply (category K) and no valid VIES result on file.
- Not done: scheduled re-checks, a stored proof document (the date and the result are kept; the VIES consultation number is not requested), checking before posting.

## ViDA 2030 flags (added)
Code: `src/vida-flags.js` (pure), `vidaFlags` in `src/pro.js`, tab "ViDA 2030". Rules and sources come from the timeline nodes (`einvoice-definition-2030`, `invoice-rules-2030`, `dr-start`: EUR-Lex Directive (EU) 2025/516, type O, checked 28 Nov 2026); each flag shows them.
- Structured file: always met by a Pro invoice (Peppol BIS 3.0).
- 10-day issue rule: only for category K (intra-EU goods) and AE (customer pays the VAT). The supply date stands in for the chargeable event; a payment on account is not modelled.
- Digital reporting: an information flag for cross-border K/AE invoices. Not a legal conclusion.
- Not done: the Art 222 text that applies from 1 July 2028 (not yet checked in the timeline), national 2030 dates (NL plan, IE phases) per customer country, the customer's 5-day transmission duty.

## EC Sales List draft (added)
Code: `src/sales-list.js` (pure), `salesList` in `src/pro.js`, tab "EC Sales List", CSV download.
- Per customer VAT number and period: goods = category K amounts, services = category AE amounts, for customers whose VAT number is from another member state. Credit notes are deducted in the period they were issued. Only EUR; others are listed as left out.
- Checked: Malta art. 30(2) VAT Act (recapitulative statement filed electronically through the Commissioner's portal; mt-verified.md rows 19, 20, 37, type O).
- NOT checked, stated on the screen: Maltese file format, reporting period, deadline, exact columns, corrections, triangulation, and whether AE services to other member states belong on the list. Nothing is described as ready to file. The Netherlands (ICP) format is still to be researched.

## Netherlands, part 1: NLCIUS checks (added)
Facts used are cleared in docs/country-verify/nl-verified.md (rows 26 to 29, P1.8; all type O): BR-NL-1 and Peppol NL-R-003 (Dutch supplier gives KvK 0106 or OIN 0190 as legal entity ID), BR-NL-2 (purchase order number or buyer reference), BR-NL-10 (Dutch customer's KvK or OIN, when both are Dutch).
- New field "Company register ID" (scheme:identifier) for supplier and customer, written as `cbc:CompanyID` (BT-30, BT-47) in the file. Seller from the company record.
- Dutch supplier without KvK/OIN, or without an order reference: error. Dutch customer without KvK/OIN: warning (the rule is for NLCIUS, used for Dutch public bodies). Form and scheme only; the register is not queried.
- Fixed in the same change: a Peppol file without an order reference carried the guide's sample reference (PO-2026-0457), and a Pro company without an IBAN would have carried the sample IBAN. Both are now errors (rule R003; "add the IBAN").
- NOT done: an SI-UBL 2.0 / NLCIUS file with its own specification identifier. The identifier string has not been opened on an official page, so it is not written. The Peppol BIS 3.0 file is the Commission-listed preferred format for the Netherlands (nl-verified.md P1.1). Not validated against the NPa Peppol Test Tool.
- Part 2 (ICP draft, KOR note): waits for the researcher's round (docs/country-verify/nl-pro2-research.md) and an independent verification.

## Netherlands, part 2: ICP draft and KOR (added)
Facts: docs/country-verify/nl-pro2-research.md and nl-pro2-verified.md (independent verification, 13 December 2026; every row used is type O and marked SHOW).
- The "EC Sales List" tab now shows a country profile from the server (`profileFor` in src/sales-list.js): what is checked, with its source, and what is not yet checked. NL: who files, which supplies, ICP total = VAT return section 3b, monthly deadline (Besluit of 1 May 2025), corrections (credit note, section 3a), channels, fine structure and maximum.
- Not yet checked, shown as such: deadline for quarterly and yearly filers, the full column list, any ICP file schema, fine amounts below the maximum, whether a late ICP loses the 0% rate, triangulation and own-goods transfers, which period a service belongs in. Never shown for the ICP: the EUR 82 and EUR 165 figures (VAT return penalties).
- No file is produced for the Belastingdienst; the CSV stays a draft for the accountant.
- KOR (company checkbox, Dutch companies only): posting is switched off with the reason, because a KOR invoice shows no VAT (art. 25a(4), as enacted) and this engine calculates VAT. The ICP tab states that a Dutch KOR business makes no zero-rated intra-Community supplies and, as the Act was enacted (Stb. 2023, 278, art. 25b(2)), is relieved of the ICP duty; the consolidated statute could not be opened.
- Lead for the COO: ledger item NL-820 (KOR article) is art. 25a, not art. 25 (verifier row 37).
- Still blocked: wetten.overheid.nl and download.belastingdienst.nl (ICP explanatory-note PDFs). Allowing the second host would probably settle the column list.

## Netherlands, part 3: ICP explanatory note (added)
After the owner allowed download.belastingdienst.nl, an agent read the 2026 ICP explanatory note (31 pages, June 2026) and wrote docs/country-verify/nl-pro3-verified.md; the CTO re-checked the deadline, the 0% sentence, the period rules and the credit-note sentence against the PDF.
- Now checked and shown: deadline for all filer types (1 month after the period; quarterly 30 Apr, 31 Jul, 31 Oct, 31 Jan; yearly 31 Jan), the form's sections, goods by invoice date and services by performance date (the draft now groups services by supply date), the services left out, the credit-note rule, and that an incorrect or late ICP can mean the 0% rate may not be applied (goods).
- The two-month wording belongs to businesses not established in the Netherlands (settles the contradiction in nl-pro2-verified.md row 7).
- Still not yet checked: field-level columns of the live form, any message schema or upload, fine amounts below the maximum, reversal of the 0% loss, who may use the two-month table, art. 37a statute text.
- Open discrepancy: the web page on returned goods says "section 3a, negative amount"; the PDF says credit notes go in section 3. Both are shown, attributed.

---
# Manual, weeks 2 to 4 (CTO log)
## Invoice checker v1 (weeks 2 and 3)
Code: `src/invoice-check.js` (pure, runs in the browser; shared with the server page through `/shared/*.js`, bundled in the static build), `public/checker.js`, view `#checker` under E-invoicing, tests in `test/invoice-check.test.js`.
- Reads UBL Invoice and CreditNote text (paste or open a file, up to 2 MB). Own small XML reader: no DTD, no entity expansion, depth limit. CII is refused with a message.
- Checks: content requirements as in the editor; VAT number formats (vatnum); VAT breakdown (rate × amount, categories with no VAT must have a 0% rate, K and AE need the customer's VAT number and an exemption reason); totals add up (lines, VAT, with VAT, amount due); Peppol BIS 3.0 (identifiers, addresses and EAS scheme, buyer reference, no empty elements); Dutch NLCIUS rules for a Dutch supplier.
- Says on the page, in the result and in the Privacy view: nothing is uploaded or stored, and it is NOT a conformance validation (no Schematron). Points to the Dutch Peppol Test Tool by name for that.
- Not done: CII, the full EN 16931 and Peppol rule sets, country rules beyond NL, line-level allowance and charge arithmetic, checking that addresses exist on the network.
- Note: the pre-existing "Pro" teaser page says the Pro file will be "checked against the official rules"; that is a future promise and no validation is run yet.

## Change feeds (week 3)
Code: `src/feeds.js`, written by `scripts/build-site.js` to `feeds/<country>.atom` and `feeds/all.atom`; linked from each country page and the country index. Only changes with a saved check (`isChecked(code, 'changes[i]')`) are included; entries carry the source type. 12 dated changes exist today, so most country feeds are empty until `changes` lists grow. Email alerts need mail infrastructure and stay a Pro item.

### Manual week 4: readiness questionnaire and accountants page

- `#readiness`: one question per checked checklist item (Done, Not yet, Does not apply, Not sure). Answers stay in this browser (localStorage `vida.readiness.v1`). Shows position, next checked deadline and a to-do list ordered by deadline. Items without a saved check show "date not yet checked".
- `#for-accountants`: Manual versus Pro table with honest status wording (planned items marked planned; the many-clients workspace needs a data-protection review first).

### Peppol test before posting (owner request, 13 Dec 2026)

- A draft must pass "Run Peppol test" before it can be posted; the server enforces this (`needsTest`), the Post button in the form stays disabled until the test passes.
- The test is stricter than the self-check: no errors and no warnings, the customer's Peppol ID filled in, and the finished UBL is read back by the invoice checker (src/invoice-check.js).
- The pass is tied to a hash of the draft content and the company details. Editing either means testing again.
- Credit notes are not gated (they copy a posted invoice that already passed).
- This is our own test, not the official Peppol validation (the official Schematron rules are not run). The screen says so.

### Manual: VAT-exempt goods and services (owner request, 15 Dec 2026)

- Two line kinds chosen by the user, never guessed: "VAT-exempt goods" and "VAT-exempt services" (no VAT charged). In the country guide the choice is the "VAT treatment of these items" select next to the product description; in the invoice editor it is the per-line "Goods or services" select.
- An exempt line is category E, 0%, no VAT; the invoice shows "VAT exempt". The treatment is labelled "not yet checked": the app does not decide whether a supply is exempt under the national law.
- The reason (BT-120) is the user's own text ("Why no VAT is charged, with the legal basis"); the app writes no article or exemption code of its own. A Peppol file without it is an error; otherwise a warning.
- Pro posting offers the same two line kinds and the reason field. Posting an exempt line without the reason is refused; the Peppol test also fails without it. Exempt lines never appear in the EC Sales List (only categories K and AE do).
