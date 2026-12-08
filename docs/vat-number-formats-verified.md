# VAT identification number formats (EU-27 + XI): verification

Verification date: 2026-12-08. Verifier: Growth Leader, working independently of Research. Input: `docs/vat-number-formats-research.md`.

Rule applied: a row is cleared only if I confirmed it myself from an official Commission source that I opened. A search extract (S) is not enough. Anything I could not confirm is REJECTED.

## Sources I opened myself

| # | Resource | URL | HTTP | O/S |
|---|---|---|---|---|
| 1 | VIES texts (FAQ Q1–Q25, Q11 table, legend, notes, disclaimer, result labels) | https://ec.europa.eu/taxation_customs/vies/rest-api/translations?lang=en | 200 | O |
| 2 | VIES FAQ list (IDs 1–25 map to `vatFaq_quesNN` / `vatFaq_respNN`) | https://ec.europa.eu/taxation_customs/vies/rest-api/faq | 200 | O |
| 3 | VIES configuration (`countries`, `vatNumberPattern`, `version`, `updateDate`) | https://ec.europa.eu/taxation_customs/vies/rest-api/configurations | 200 | O |
| 4 | Technical Information page content | https://ec.europa.eu/taxation_customs/vies/rest-api/technicalInformation/CONTENT | 200 | O |
| 5 | REST contract (Swagger) | https://ec.europa.eu/assets/taxud/vow-information/swagger_publicVAT.yaml | 200 | O |
| 6 | SOAP WSDL (disclaimer and input patterns in `xsd:documentation`) | https://ec.europa.eu/taxation_customs/vies/services/checkVatService.wsdl | 200 | O |
| 7 | EIS v1.21 DOCX | https://taxation-customs.ec.europa.eu/document/download/2e78eb36-537f-46a8-b6b6-393365254869_en?filename=SDEV-VoW-EIS-v1.21.docx | 429 (rate limited) | not opened |

Sources 1–6 are the data behind the public pages https://ec.europa.eu/taxation_customs/vies/#/faq (Q11 table), `#/disclaimer` and `#/technical-information`. The SPA itself is a JavaScript shell. Resource 1 is the text it renders.

Source 1 confirms everything Research quoted from it. The Q11 table key strings (`faq_label_XXformat`, `faq_lbl_XXformatdesc`), `faq_lbl_remarks` (legend: 9 = digit, X = letter or digit, S = letter, digit, `+` or `*`, L = letter) and `faq_txt_notes` (notes 1–8) match Research word for word. Source 3 confirms `vatNumberPattern: "[a-zA-Z0-9+*]*"`, the 28 country codes (27 member states with `EL` for Greece, plus `XI`), version `7.4.0-HF1` and update date `19/11/2026 09:40`. The WSDL (source 6) gives the SOAP `vatNumber` pattern without the prefix as `[0-9A-Za-z\+\*\.]{2,12}`, so no body is longer than 12 characters. None of the cleared regexes accepts a body longer than 12.

## How the regexes were tested

Script: `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/t/test.js` (node). The script is not part of the repo.

1. **Independent oracle.** I built a second matcher straight from the official format strings, using the legend (9 → `[0-9]`, X → `[0-9A-Z]`, S → `[0-9A-Z+*]`, L → `[A-Z]`, other letters taken literally, spaces dropped). For ES it adds note 4 (first and last character not both digits). For RO it uses the Structure column, 2 to 10 digits (see the RO row).
2. **Fuzzing.** 200,000 random bodies per prefix, 0–14 characters, drawn from digits, letters, `+` and `*`, with AT `U…` and XI `GD`/`HA` prefixes mixed in. That is 5.6 million cases in total. **The proposed regex and the oracle disagreed 0 times.**
3. **Samples and near-misses.** For every official format string I built a sample with each wildcard set to a digit, a letter, `+` and `*`. For each sample I also tested one character shorter, one character longer (digit and letter) and a letter in place of the first digit. That is 897 cases with **0 failures**.
4. **Hand cases after normalisation** (spaces, dots and hyphens removed, then uppercased). These pass: `dk 12 34 56 78`, `at u12345678`, `fr-ab-123.456.789`, `XI123.4567.89.012`, `XIGD123`, `ES12345678Z`, `ESA1234567B`, `IE1+34567A`, `IE1*34567A`, `IE1234567AB`, `NL123456789B01`, `RO12`, `RO1234567890`. These are rejected: `GR123456789`, `AT12345678`, `atu1234567`, `BE2123456789`, `ES123456789` (all digits), `ES1234567AB`, `IE12345678A`, `XIHA12`, `XIAB123`, `RO1`, `RO12345678901`, `LT1234567890` (10 digits), `CZ1234567`, `CY12345678`, `CY123456789`.

Expected "accepts" outcomes from the near-miss test, which are correct by the source:
- BG, CZ, LT, RO and XI accept some "one longer" strings, because the longer length is itself an official alternative.
- NL accepts a letter in any position, because the S class allows it.
- IE accepts a letter or `+`/`*` in the 2nd position (S class).
- FR accepts letters in the two `XX` positions.

Note: my first hand expectations for `IE1234567A` and `FRA1234567890` were wrong. Both fit the official format: `1|2|34567|A` = 9S99999L, and `A1|234567890` = XX + 9 digits. The regexes were right.

## Row verdicts

O = opened. Source URL for every row: https://ec.europa.eu/taxation_customs/vies/rest-api/translations?lang=en (data for https://ec.europa.eu/taxation_customs/vies/#/faq, Q11). The text column is the source's `faq_label_XXformat` string. Line breaks are shown as " or " where the source writes "or", and as " / " where it does not. Footnote markers are left out.

| Prefix | Format as written in the source [Structure] | Verdict | Regex to use | O/S | Remarks |
|---|---|---|---|---|---|
| AT | `ATU99999999` (note 1) [1 block of 9 characters] | CLEARED | `^ATU[0-9]{8}$` | O | Note 1 and FAQ Q21 ("The first position for Austrian VAT numbers is always 'U'") confirmed. |
| BE | `BE0999999999` / `BE1999999999` [1 block of 10 digits] | CLEARED | `^BE[01][0-9]{9}$` | O | |
| BG | `BG999999999 or BG9999999999` [9 or 10 digits] | CLEARED | `^BG[0-9]{9,10}$` | O | |
| HR | `HR99999999999` [11 digits] | CLEARED | `^HR[0-9]{11}$` | O | |
| CY | `CY99999999L` [1 block of 9 characters] | CLEARED | `^CY[0-9]{8}[A-Z]$` | O | |
| CZ | `CZ99999999 or CZ999999999 or CZ9999999999` [8, 9 or 10 digits] | CLEARED | `^CZ[0-9]{8,10}$` | O | |
| DK | `DK99 99 99 99` [4 blocks of 2 digits] | CLEARED | `^DK[0-9]{8}$` | O | Spaces removed before matching. |
| EE | `EE999999999` [9 digits] | CLEARED | `^EE[0-9]{9}$` | O | |
| FI | `FI99999999` [8 digits] | CLEARED | `^FI[0-9]{8}$` | O | |
| FR | `FRXX 999999999` [2 characters, 9 digits] | CLEARED | `^FR[0-9A-Z]{2}[0-9]{9}$` | O | X = letter or digit (legend). |
| DE | `DE999999999` [9 digits] | CLEARED | `^DE[0-9]{9}$` | O | |
| EL | `EL999999999` [9 digits] | CLEARED | `^EL[0-9]{9}$` | O | The prefix is EL (configuration `countries` also lists EL, not GR). |
| HU | `HU99999999` [8 digits] | CLEARED | `^HU[0-9]{8}$` | O | |
| IE | `IE9S99999L` / `IE9999999LL` [8 or 9 characters] | CLEARED | `^IE(?:[0-9][0-9A-Z+*][0-9]{5}[A-Z]\|[0-9]{7}[A-Z]{2})$` | O | Literal reading of the legend. The `\|` in this table's regex column is escaped for Markdown; in code it is a plain pipe. |
| IT | `IT99999999999` [11 digits] | CLEARED | `^IT[0-9]{11}$` | O | |
| LV | `LV99999999999` [11 digits] | CLEARED | `^LV[0-9]{11}$` | O | |
| LT | `LT999999999 or LT999999999999` [9 or 12 digits] | CLEARED | `^LT(?:[0-9]{9}\|[0-9]{12})$` | O | |
| LU | `LU99999999` [8 digits] | CLEARED | `^LU[0-9]{8}$` | O | |
| MT | `MT99999999` [8 digits] | CLEARED | `^MT[0-9]{8}$` | O | |
| NL | `NLSSSSSSSSSSSS` [1 block of 12 characters] | CLEARED (VIES form only) | `^NL[0-9A-Z+*]{12}$` | O | Loose by design: it follows the source. Research's stricter `^NL[0-9]{9}B[0-9]{2}$` is **REJECTED**: it comes from a search extract only (S), and belastingdienst.nl was not opened. |
| PL | `PL9999999999` [10 digits] | CLEARED | `^PL[0-9]{10}$` | O | |
| PT | `PT999999999` [9 digits] | CLEARED | `^PT[0-9]{9}$` | O | |
| RO | `RO999999999` [1 block of minimum 2 digits and maximum 10 digits] | CLEARED | `^RO[0-9]{2,10}$` | O | The source contradicts itself: the format string shows 9 digits, the Structure column says 2–10 digits. The regex follows the Structure column, which is official text in the same table, so it is confirmed. Because a hint of `RO999999999` alone would mislead users, show the Structure text with it. |
| SK | `SK9999999999` [10 digits] | CLEARED | `^SK[0-9]{10}$` | O | |
| SI | `SI99999999` [8 digits] | CLEARED | `^SI[0-9]{8}$` | O | |
| ES | `ESX9999999X` (note 4) [1 block of 9 characters] | CLEARED | `^ES(?:[A-Z][0-9]{7}[0-9A-Z]\|[0-9]{8}[A-Z])$` | O | Matches X9999999X with note 4 exactly (oracle agreement in fuzzing). |
| SE | `SE999999999999` [12 digits] | CLEARED | `^SE[0-9]{12}$` | O | |
| XI | `XI999 9999 99 or XI999 9999 99 999 or XIGD999 or XIHA999` (notes 5, 6, 7) [3+4+2 digits; or that plus 3 digits; or 1 block of 5 characters] | CLEARED | `^XI(?:[0-9]{9}\|[0-9]{12}\|GD[0-9]{3}\|HA[0-9]{3})$` | O | `GD` and `HA` are taken literally (notes 6, 7: government departments, health authorities). |

**Result: 28 of 28 rows CLEARED, 0 CLEARED WITH CHANGE, 0 REJECTED.** One proposed refinement is REJECTED: the stricter national NL regex, which has a search-extract source only.

### Research commentary not confirmed (do not repeat as fact)

- "Note 2 looks like a leftover from the old Belgian format." This is Research's guess. The source does not say so. It does not affect any regex.
- Research's statement that uppercasing is safe matches the source as far as it goes: note 8 is not attached to any country, and the configuration and WSDL patterns accept both upper and lower case. Keep Research's advice to send the number as the user typed it.

## API response and disclaimer claims

Checked against sources 1, 4, 5 and 6.

| Claim in research | Verdict | Evidence |
|---|---|---|
| `CheckVatResponse` fields: countryCode, vatNumber, requestDate (date-time), valid (boolean), requestIdentifier, name, address, trader* and trader*Match | CONFIRMED | Swagger `definitions.CheckVatResponse`. The WSDL `checkVatResponse` has `valid` plus optional, nillable `name` and `address`. |
| Swagger and WSDL define types only, not meaning | CONFIRMED | Neither file has field descriptions. |
| `valid` = number is recorded in the relevant national database (Q2) | CONFIRMED | Q2: "…to the relevant national database to check if the given number is recorded there. If yes, the 'Valid' status will be displayed." |
| VIES validates numbers "registered in the European Union for cross border transactions on goods or services" (Q1) | CONFIRMED | Q1 verbatim. |
| Invalid label "No, invalid VAT number for cross border transactions within the EU" | CONFIRMED | `exceptionError_lbl_INVALID`. Valid label: "Yes, valid VAT number". |
| Q7: some states require an additional registration for intra-EU transactions | CONFIRMED | Q7 verbatim. |
| Q6: validity only for the current day | CONFIRMED | Q6: "It is not possible to confirm the validity of a VAT number in the past. It is possible to do it only for the current day." |
| name/address returned depending on national data protection rules (Q2, Q17); Spain does not return them (Q22) | CONFIRMED | Q2, Q17, Q22 verbatim. |
| Placeholder for withheld name/address (e.g. `---`) | NOT CONFIRMED | Research said so too. Not in any opened source. |
| `requestIdentifier` needs requesterMemberStateCode and requesterNumber | CONFIRMED | Swagger `info.description`. |
| Test service: vatNumber 100 → VALID, 200 → INVALID | CONFIRMED | Technical Information (stated for the SOAP test WSDL; the REST test endpoint is listed but the values are given under SOAP). |
| EIS claims ("No authentication is required", quotas, `VOW-ERR-2600`, "in an automated way") | NOT RE-VERIFIED | The EIS DOCX returned HTTP 429 to me. The Technical Information page does confirm REST lets "any third-party application to verify the validity of a VAT number one by one". Treat the other EIS quotes as Research-only until someone re-opens the DOCX. |
| Disclaimer passages (purpose, Art. 31 Reg. 904/2010, extraction/retransmission ban, "to draw up their own invoices", no liability, "does not in itself give a right to exempt intra-Community supplies from Value Added Tax", "does not change any obligations") | CONFIRMED | `disclaimer_txt_para00` verbatim. The same text appears in the WSDL documentation, which says "Member States'" without "/ Northern Ireland". |
| Q15 IP blocking for abusive use | CONFIRMED | Q15 verbatim. |
| GB validation ceased 01/01/2021; XI introduced | CONFIRMED | `disclaimer_message`. |

### The proposed product sentence

> "A valid answer confirms the number is registered for intra-EU supplies; it is not a check of the name or address."

**Verdict: NOT SUPPORTED AS WRITTEN.** Change it.

1. "registered for intra-EU supplies": the source says the number is "recorded" in the relevant national database (Q2), for "cross border transactions on goods or services" (Q1; result label "for cross border transactions within the EU"). "Supplies" narrows this to the seller's side, and the number being checked is usually the customer's. Only *some* states keep a separate intra-EU registration (Q7). The answer also covers Northern Ireland (XI), which is not in the EU.
2. Missing time limit: the answer is valid only for the current day (Q6).
3. "it is not a check of the name or address": this goes beyond the source and is partly contradicted by it. Some states return the name and address on record (Q2, Q17). The REST and SOAP services also take trader name and address fields and return a per-field match result (`traderNameMatch` etc.: VALID / INVALID / NOT_PROCESSED; Q22 for Spain). What the source does support is that the `valid` flag on its own concerns only the number.

**Proposed replacement (every part traceable to an opened source):**

> "A valid answer means the number is recorded today as valid in the issuing Member State's (or Northern Ireland's) database for cross-border transactions on goods or services within the EU. On its own it does not confirm the customer's name or address."

Sources: Q2 (recorded in national database), Q6 (current day only), Q1 and `exceptionError_lbl_INVALID` (cross-border transactions within the EU), `disclaimer_message` (Member State / Northern Ireland), Q2/Q17/Q22 and Swagger trader*Match (name and address are separate). If space allows, add the disclaimer wording: "It does not in itself give a right to exempt intra-Community supplies from VAT."

## Ready-to-paste object (CLEARED rows only)

Apply after removing spaces, dots and hyphens and uppercasing. `text` is the source's format string. For RO, also show the Structure text "1 block of minimum 2 digits and maximum 10 digits" (see the RO row).

```js
{
  AT: { re: /^ATU[0-9]{8}$/, text: 'ATU99999999', check: 'VF-AT' },
  BE: { re: /^BE[01][0-9]{9}$/, text: 'BE0999999999 / BE1999999999', check: 'VF-BE' },
  BG: { re: /^BG[0-9]{9,10}$/, text: 'BG999999999 or BG9999999999', check: 'VF-BG' },
  HR: { re: /^HR[0-9]{11}$/, text: 'HR99999999999', check: 'VF-HR' },
  CY: { re: /^CY[0-9]{8}[A-Z]$/, text: 'CY99999999L', check: 'VF-CY' },
  CZ: { re: /^CZ[0-9]{8,10}$/, text: 'CZ99999999 or CZ999999999 or CZ9999999999', check: 'VF-CZ' },
  DK: { re: /^DK[0-9]{8}$/, text: 'DK99 99 99 99', check: 'VF-DK' },
  EE: { re: /^EE[0-9]{9}$/, text: 'EE999999999', check: 'VF-EE' },
  FI: { re: /^FI[0-9]{8}$/, text: 'FI99999999', check: 'VF-FI' },
  FR: { re: /^FR[0-9A-Z]{2}[0-9]{9}$/, text: 'FRXX 999999999', check: 'VF-FR' },
  DE: { re: /^DE[0-9]{9}$/, text: 'DE999999999', check: 'VF-DE' },
  EL: { re: /^EL[0-9]{9}$/, text: 'EL999999999', check: 'VF-EL' },
  HU: { re: /^HU[0-9]{8}$/, text: 'HU99999999', check: 'VF-HU' },
  IE: { re: /^IE(?:[0-9][0-9A-Z+*][0-9]{5}[A-Z]|[0-9]{7}[A-Z]{2})$/, text: 'IE9S99999L / IE9999999LL', check: 'VF-IE' },
  IT: { re: /^IT[0-9]{11}$/, text: 'IT99999999999', check: 'VF-IT' },
  LV: { re: /^LV[0-9]{11}$/, text: 'LV99999999999', check: 'VF-LV' },
  LT: { re: /^LT(?:[0-9]{9}|[0-9]{12})$/, text: 'LT999999999 or LT999999999999', check: 'VF-LT' },
  LU: { re: /^LU[0-9]{8}$/, text: 'LU99999999', check: 'VF-LU' },
  MT: { re: /^MT[0-9]{8}$/, text: 'MT99999999', check: 'VF-MT' },
  NL: { re: /^NL[0-9A-Z+*]{12}$/, text: 'NLSSSSSSSSSSSS', check: 'VF-NL' },
  PL: { re: /^PL[0-9]{10}$/, text: 'PL9999999999', check: 'VF-PL' },
  PT: { re: /^PT[0-9]{9}$/, text: 'PT999999999', check: 'VF-PT' },
  RO: { re: /^RO[0-9]{2,10}$/, text: 'RO999999999', check: 'VF-RO' },
  SK: { re: /^SK[0-9]{10}$/, text: 'SK9999999999', check: 'VF-SK' },
  SI: { re: /^SI[0-9]{8}$/, text: 'SI99999999', check: 'VF-SI' },
  ES: { re: /^ES(?:[A-Z][0-9]{7}[0-9A-Z]|[0-9]{8}[A-Z])$/, text: 'ESX9999999X', check: 'VF-ES' },
  SE: { re: /^SE[0-9]{12}$/, text: 'SE999999999999', check: 'VF-SE' },
  XI: { re: /^XI(?:[0-9]{9}|[0-9]{12}|GD[0-9]{3}|HA[0-9]{3})$/, text: 'XI999 9999 99 or XI999 9999 99 999 or XIGD999 or XIHA999', check: 'VF-XI' },
}
```
