# VAT identification number formats (EU-27 + XI): research

Research date: 2026-12-08. Prepared for the invoice editor's offline format check. This is a check on format only, not on validity. No check-digit algorithms are included. The Commission says it "cannot divulge these algorithms" (VIES FAQ Q11).

## How the sources were read (please read first)

The VIES site (`https://ec.europa.eu/taxation_customs/vies/`) is an Angular single-page app. When I fetched `https://ec.europa.eu/taxation_customs/vies/#/faq` with a page reader, it returned only the page title. So I opened the official JSON resources that the FAQ page renders, all on the same Commission host:

| Resource | URL | What it holds | Type |
|---|---|---|---|
| FAQ list | https://ec.europa.eu/taxation_customs/vies/rest-api/faq | IDs and translation keys of FAQ Q1–Q25 | O |
| English texts | https://ec.europa.eu/taxation_customs/vies/rest-api/translations?lang=en | Text of all FAQ answers, including the **Q11 "VAT identification number structure"** table (keys `faq_label_XXformat`, `faq_lbl_XXformatdesc`, `faq_lbl_remarks`, `faq_txt_notes`) and the disclaimer | O |
| App configuration | https://ec.europa.eu/taxation_customs/vies/rest-api/configurations | `vatNumberPattern: "[a-zA-Z0-9+*]*"`, the 28 country codes, `version 7.4.0-HF1`, updated 19/11/2026 | O |

The public page for the table is **https://ec.europa.eu/taxation_customs/vies/#/faq** (Q11). In the table below, "O" for that URL means I opened the data that this page shows (the `translations?lang=en` resource above), with text copied exactly.

### Legend from the official table (verbatim, `faq_lbl_remarks`)

> \*: Format excludes 2 letter alpha prefix
> 9: A digit
> X: A letter or a digit
> S: A letter; a digit; "+" or "\*"
> L: A letter

### Notes from the official table (verbatim, `faq_txt_notes`)

> 1: The 1st position following the prefix is always "U".
> 2: The first digit following the prefix is always zero ('0').
> 3: The (new) 10-digit format is the result of adding a leading zero to the (old) 9-digit format.
> 4: The first and last characters may be alpha or numeric; but they may not both be numeric.
> 5: Identifies branch traders.
> 6: Identifies Government Departments.
> 7: Identifies Health Authorities.
> 8: All letters are case sensitive. Please follow the exact syntax of the VAT number shown.

In the current data, only notes 1, 4, 5, 6 and 7 are attached to a country (AT, ES, XI). Notes 2, 3 and 8 are defined but are no longer referenced by any country's format string. Note 2 looks like a leftover from the old Belgian format, which BE0/BE1 has replaced. Note 8 (case sensitivity) is not attached to any country, so I treat it as not confirmed for any state. See the uppercasing caveat below.

## Format table

Regex convention: the regex is anchored and runs on the full number including its 2-letter prefix, after you (1) remove spaces, dots and hyphens and (2) uppercase the result. Keep `+` and `*`. The official `S` class allows them, and VIES's own input pattern is `[a-zA-Z0-9+*]*`.

"Format as written in the source" gives the `faq_label_XXformat` string (HTML `<br>` shown as " / ", footnote markers shown as `^n`), followed by the "Structure" column (`faq_lbl_XXformatdesc`) in brackets.

| Member state | Prefix | Format as written in the source | Proposed regex | Source URL | O/S |
|---|---|---|---|---|---|
| Austria | AT | `ATU99999999`^1 [1 block of 9 characters] | `^ATU[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq (Q11; also Q21: "The first position for Austrian VAT numbers is always 'U'") | O |
| Belgium | BE | `BE0999999999` / `BE1999999999` [1 block of 10 digits] | `^BE[01][0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Bulgaria | BG | `BG999999999` or `BG9999999999` [1 block of 9 digits or 1 block of 10 digits] | `^BG[0-9]{9,10}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Croatia | HR | `HR99999999999` [1 block of 11 digits] | `^HR[0-9]{11}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Cyprus | CY | `CY99999999L` [1 block of 9 characters] | `^CY[0-9]{8}[A-Z]$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Czechia | CZ | `CZ99999999` or `CZ999999999` or `CZ9999999999` [1 block of either 8, 9 or 10 digits] | `^CZ[0-9]{8,10}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Denmark | DK | `DK99 99 99 99` [4 blocks of 2 digits] | `^DK[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Estonia | EE | `EE999999999` [1 block of 9 digits] | `^EE[0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Finland | FI | `FI99999999` [1 block of 8 digits] | `^FI[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| France | FR | `FRXX 999999999` [1 block of 2 characters, 1 block of 9 digits] | `^FR[0-9A-Z]{2}[0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Germany | DE | `DE999999999` [1 block of 9 digits] | `^DE[0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Greece | **EL** (not GR) | `EL999999999` [1 block of 9 digits] | `^EL[0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Hungary | HU | `HU99999999` [1 block of 8 digits] | `^HU[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Ireland | IE | `IE9S99999L` / `IE9999999LL` [1 block of 8 characters or 1 block of 9 characters] | `^IE(?:[0-9][0-9A-Z+*][0-9]{5}[A-Z]\|[0-9]{7}[A-Z]{2})$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Italy | IT | `IT99999999999` [1 block of 11 digits] | `^IT[0-9]{11}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Latvia | LV | `LV99999999999` [1 block of 11 digits] | `^LV[0-9]{11}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Lithuania | LT | `LT999999999` or `LT999999999999` [1 block of 9 digits, or 1 block of 12 digits] | `^LT(?:[0-9]{9}\|[0-9]{12})$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Luxembourg | LU | `LU99999999` [1 block of 8 digits] | `^LU[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Malta | MT | `MT99999999` [1 block of 8 digits] | `^MT[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Netherlands | NL | `NLSSSSSSSSSSSS` [1 block of 12 characters] | `^NL[0-9A-Z+*]{12}$` (follows VIES; see note on NL) | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Poland | PL | `PL9999999999` [1 block of 10 digits] | `^PL[0-9]{10}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Portugal | PT | `PT999999999` [1 block of 9 digits] | `^PT[0-9]{9}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Romania | RO | `RO999999999` [1 block of minimum 2 digits and maximum 10 digits] | `^RO[0-9]{2,10}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Slovakia | SK | `SK9999999999` [1 block of 10 digits] | `^SK[0-9]{10}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Slovenia | SI | `SI99999999` [1 block of 8 digits] | `^SI[0-9]{8}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Spain | ES | `ESX9999999X`^4 [1 block of 9 characters] | `^ES(?:[A-Z][0-9]{7}[0-9A-Z]\|[0-9]{8}[A-Z])$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Sweden | SE | `SE999999999999` [1 block of 12 digits] | `^SE[0-9]{12}$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |
| Northern Ireland | XI | `XI999 9999 99` or `XI999 9999 99 999`^5 or `XIGD999`^6 or `XIHA999`^7 [1 block of 3 digits, 1 block of 4 digits and 1 block of 2 digits; or the above followed by a block of 3 digits; or 1 block of 5 characters] | `^XI(?:[0-9]{9}\|[0-9]{12}\|GD[0-9]{3}\|HA[0-9]{3})$` | https://ec.europa.eu/taxation_customs/vies/#/faq | O |

(The `\|` in the regex column escapes the Markdown table. In code it is a plain `|`.)

All 28 rows are confirmed from the Commission's VIES FAQ Q11 data (type O). No format is "not confirmed". The official table also still has a GB row, which is out of scope. According to the VIES notice `disclaimer_message`, GB validation in VIES ended on 01/01/2021.

### How each regex follows from the source, and where I had to interpret it

- **AT**: The "1 block of 9 characters" is `U` followed by 8 digits (note 1 and FAQ Q21).
- **BE**: Two format strings, first digit after the prefix `0` or `1`, then 9 digits (10 digits in total).
- **DK and XI**: The source shows spaces between blocks. Because spaces are removed before matching, the regex has no spaces.
- **ES**: `X9999999X` with note 4: the first and last characters may each be a letter or a digit, but not both digits. The regex covers exactly the two cases: (letter … letter or digit) and (digit … letter).
- **FR**: `XX` is two characters, each a letter or a digit (legend: X = a letter or a digit).
- **IE**: `9S99999L` is a digit, then an S-character (letter, digit, `+` or `*`), 5 digits and a letter. `9999999LL` is 7 digits and 2 letters. Both are applied literally.
- **NL**: VIES gives only `SSSSSSSSSSSS` (12 characters from the S class), so the VIES-faithful regex is loose. A Belastingdienst search result says the btw-id is NL + 9 digits + `B` + 2 digits (for example NL123456789B01), which would give `^NL[0-9]{9}B[0-9]{2}$`. **That stricter form is type S only.** `www.belastingdienst.nl` is blocked by this session's network, so I could not open the page. It is not confirmed from an opened source. I recommend shipping the VIES regex until someone opens the national page.
- **RO**: The format string shows 9 digits, but the Structure column says "minimum 2 digits and maximum 10 digits". I used the Structure column, `{2,10}`, because the 9-digit string is only an example and would reject valid numbers.
- **EL**: The prefix is `EL`. A number entered with `GR` will not match. The editor could suggest "use EL for Greece".
- **Uppercasing caveat**: Note 8 ("All letters are case sensitive") exists in the official notes but is not attached to any country in the current data. Uppercasing is safe for a format check. Before sending a number anywhere, keep what the user typed.

I tested the regexes locally against sample strings built from each official format, including spaced, dotted and lower-case input. All accepted the expected shapes and rejected `GR…`, `AT` without `U`, `BE2…`, an all-numeric ES number, and RO with 1 or 11 digits.

## (a) VIES REST API (official Commission sources)

| Source | URL | Type |
|---|---|---|
| VIES Technical Information page (data opened via `rest-api/technicalInformation/CONTENT`) | https://ec.europa.eu/taxation_customs/vies/#/technical-information | O |
| Swagger / OpenAPI contract | https://ec.europa.eu/assets/taxud/vow-information/swagger_publicVAT.yaml | O |
| External Interface Specifications "SDEV-VoW-EIS v1.21" (28/08/2024, DOCX) | https://taxation-customs.ec.europa.eu/document/2e78eb36-537f-46a8-b6b6-393365254869_en | O (downloaded and read) |
| SOAP WSDL (has documentation block) | https://ec.europa.eu/taxation_customs/vies/services/checkVatService.wsdl | O |

**Endpoints** (base URL `https://ec.europa.eu/taxation_customs/vies/rest-api/`; the Technical Information page writes them with a double slash):

- `POST /check-vat-number`: checks one VAT number. The JSON body is `CheckVatRequest`: `countryCode`, `vatNumber`, and optionally `requesterMemberStateCode`, `requesterNumber`, `traderName`, `traderStreet`, `traderPostalCode`, `traderCity`, `traderCompanyType`. Swagger: "In order to retrieve the requestIdentifier, the information about requesterMemberStateCode and requesterNumber have to be provided."
- `POST /check-vat-test-service`: integration test. Per the Technical Information page (SOAP test service), `vatNumber` 100 returns VALID and 200 returns INVALID.
- `GET /check-status`: `{vow:{available}, countries:[{countryCode, availability: Available|Unavailable|Monitoring Disabled}]}`. I called it today. All 27 member states plus XI returned "Available", and Greece is listed as `EL`.
- EIS: "No authentication is required"; "there are restrictions in the usage of the services in terms of number of requests defined at the application level and for each member state". HTTP 200 can still carry a rejection (`INVALID_INPUT`, `VAT_BLOCKED`, `IP_BLOCKED`, `MS_MAX_CONCURRENT_REQ`, `GLOBAL_MAX_CONCURRENT_REQ`, `MS_UNAVAILABLE`, `TIMEOUT`). HTTP 400 includes `VOW-ERR-2600` "The VAT number does not respect the configured pattern".
- WSDL input rules: countryCode `[A-Z]{2}`; vatNumber `[0-9A-Za-z\+\*\.]{2,12}`.

**Response fields** (`CheckVatResponse` in the Swagger): `countryCode`, `vatNumber`, `requestDate` (date-time), `valid` (boolean), `requestIdentifier`, `name`, `address`, the echoed `trader*` fields, and `trader*Match` (`VALID` / `INVALID` / `NOT_PROCESSED`). The Swagger and EIS define only the types, not the meaning. The meaning comes from the official FAQ and labels (`rest-api/translations?lang=en`, type O):

- **`valid`**: FAQ Q2: the request is sent "to the relevant national database to check if the given number is recorded there. If yes, the 'Valid' status will be displayed. If not, 'Invalid'." In the interactive UI, true shows as "Yes, valid VAT number" and false as "**No, invalid VAT number for cross border transactions within the EU**" (`exceptionError_lbl_VALID` / `_INVALID`). FAQ Q1: VIES validates numbers "registered in the European Union for cross border transactions on goods or services". FAQ Q7: "Some Member States / Northern Ireland require an additional registration for intra-EU transactions … it is possible that a VAT number, even if correct, will not be validated through VIES, because the owner … is not involved in intra-EU transactions or did not register for that purposes." FAQ Q6: it is only possible to check validity "for the current day", not in the past.
- **`name` / `address`**: FAQ Q2: "Depending on the national rules on data protection, some Member States / Northern Ireland will also provide the name and address linked to the given VAT number as they are recorded in the national databases." FAQ Q17: "If no name/address is displayed, this means that the relevant Member State / Northern Ireland does not permit the display of this data." FAQ Q22: Spain does not return name and address; the caller must supply them for matching. The placeholder value returned when data is withheld (for example `---`) is **not confirmed**: I found no official source for it.
- **`requestIdentifier`**: shown in the UI as "Consultation Number" (`vatResponse_lbl_requesterId`). It is returned only when the requester's own MS code and VAT number are sent.

**CORS**: Not in any official document. As a side observation, an `OPTIONS` request to `/rest-api/check-status` with an `Origin` header today returned 200 with no `Access-Control-*` headers. This agrees with the CTO's test.

## (b) VIES terms of use and disclaimer (official Commission text)

| Source | URL | Type |
|---|---|---|
| VIES "Specific disclaimer for this service" (`disclaimer_txt_para00`) | https://ec.europa.eu/taxation_customs/vies/#/disclaimer | O (via `rest-api/translations?lang=en`) |
| Same disclaimer in the SOAP WSDL `<xsd:documentation>` | https://ec.europa.eu/taxation_customs/vies/services/checkVatService.wsdl | O |
| VIES FAQ Q15 (IP blocking) | https://ec.europa.eu/taxation_customs/vies/#/faq | O |

Key passages (verbatim):

- Purpose: "The objective of this Internet site is to allow persons involved in the intra-Community supply of goods or of services to obtain confirmation of the validity of the VAT identification number of any specified person, in accordance to article 31 of Council Regulation (EC) No. 904/2010 of 7 October 2010."
- "Any other use and any extraction and use of the data which is not in conformity with the objective of this site is strictly forbidden."
- "Any retransmission of the contents of this site, whether for a commercial purpose or otherwise, as well as any more general use other than as far as is necessary to support the activity of a legitimate user (for example: to draw up their own invoices) is expressly forbidden. In addition, any copying or reproduction of the contents of this site is strictly forbidden."
- The information "is obtained from Member States' / Northern Ireland databases over which the Commission services have no control…"; "is not professional or legal advice"; "**does not in itself give a right to exempt intra-Community supplies from Value Added Tax**"; "does not change any obligations imposed on taxable persons in relation to intra-Community supplies."
- "The Commission accepts no responsibility or liability whatsoever with regard to the information obtained using this site."

**Automated use**: I found no separate "automated use" terms. What the official sources say:
- The EIS says the REST services let users "verify the validity of a VAT number in an automated way", "one by one". Automated access is offered officially.
- Usage is limited by request quotas per application and per member state (EIS; the error codes `GLOBAL_MAX_CONCURRENT_REQ` / `MS_MAX_CONCURRENT_REQ`).
- FAQ Q15: "In circumstances where certain actions would be recognized as abusive use of the service, the originator of the request (specific IP address) will be blocked."
- The disclaimer's ban on extraction, retransmission and reproduction beyond a legitimate user's own needs applies to every channel. The WSDL carries the same text.

Product implication: a "valid" answer confirms only that the number is currently recorded as valid for intra-EU (cross-border) transactions in the issuing state's database. It does not prove that an exemption applies. Our offline check is weaker still: it confirms only the shape of the number.

## Hosts that could not be reached

- `www.belastingdienst.nl` (NL national tax administration): blocked by the session network (DNS not resolvable in this sandbox). Only a search extract (type S) was available.
- `www.gov.uk` (HMRC guidance for the XI prefix): blocked by the proxy (403). Not used; XI is confirmed from VIES.

No other national sites were tried, because every format was already confirmed from the Commission's VIES table.

## Summary

- **28 of 28 formats (27 member states + XI) confirmed with type O**, all from the European Commission's VIES FAQ Q11 "VAT identification number structure" (data opened at `ec.europa.eu/taxation_customs/vies/rest-api/translations?lang=en`).
- 0 formats are "not confirmed". One national refinement (NL `9 digits + B + 2 digits`) is type S only and is not used in the proposed regex.
- The REST endpoints, the response schema, the meaning of `valid`/`name`/`address`, and the disclaimer and usage limits were all taken from opened Commission sources: the VIES SPA data, the Swagger YAML, the EIS v1.21 DOCX and the WSDL.
