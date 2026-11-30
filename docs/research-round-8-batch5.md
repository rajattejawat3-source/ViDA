# Research round 8, batch 5: EN 16931 field codes in the requirement list (30 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.
Scope: the 17 code groups in src/engine.js lines 133 to 151 (COO audit extra row "engine-bt", class D).

Method and limits
- EN 16931-1 itself is a paid CEN standard; no copy was available.
- Tried and blocked:
  - The CEN validation artefacts on GitHub (github.com returned 403).
  - KoSIT/xeinkauf.de (the proxy refused it as not allowed).
- Opened (type O): the Commission's "European Commission Core Usage Invoice Specification CIUS for EN 16931-1:2017" (EINV-CE-CIUS-1.0.0, 24 Sep 2019), https://ec.europa.eu/digital-building-blocks/sites/download/attachments/48763623/EINV-CE-CIUS-1.0.0_(190924).pdf?version=1&modificationDate=1569326129795&api=v2. It names only a few fields.
- The other codes rest on search extracts (type S) of German federal documents that reproduce the EN 16931 semantic model (XRechnung specification, e-rechnung-bund.de). Those extracts describe the 2017 model; EN 16931-1:2026 was published in 2026, and the codes were not checked against the 2026 edition.
- Checked 29 to 30 Nov 2026.

| Requirement (engine.js) | Code shown | Verdict | Evidence | URL | Type |
|---|---|---|---|---|---|
| Sequential invoice number | BT-1 | CONFIRMED | "Invoice number (BT-1) must only include characters from the standard ASCII character set." | Commission CIUS PDF | O |
| Date of issue | BT-2 | CONFIRMED | "An invoice must contain an issue date (BT-2), which is business rule BR-3" (extract) | https://xeinkauf.de/xrechnung/ustg/ | S |
| Date of supply | BT-72 | CONFIRMED | BT-72 Actual delivery date sits in BG-13 (delivery information), cardinality 0..1; mapped to the time-of-supply requirement of § 14 UStG (extract) | https://xeinkauf.de/app/uploads/2025/07/Empfehlungen_Pflichtangaben_E-Rechnung_gem_UStG_20250725.pdf | S |
| Supplier name and address | BT-27, BG-5 | CONFIRMED for BT-27 (Seller name, in BG-4 SELLER). BG-5 (seller postal address) is NOT FOUND in today's extracts. | "BG-4 SELLER: BT-27 Seller name, BT-28 Seller trading name" | same | S |
| Supplier VAT ID | BT-31 | CONFIRMED | "At least one of BT-31, BT-32 (seller tax registration identifier) or BT-63 (seller tax representative VAT identifier) must be filled in" (extract) | https://xeinkauf.de/xrechnung/ustg/ | S |
| Customer name and address | BT-44, BG-8 | CONFIRMED for BT-44 (Buyer name, in BG-7 BUYER). BG-8 (buyer postal address) is NOT FOUND today. | "BG-7 BUYER: BT-44 Buyer name, BT-45 Buyer trading name" | Empfehlungen PDF above | S |
| Customer VAT ID | BT-48 | CONFIRMED | "The buyer's VAT identifier"; cardinality 0..1 (XRechnung 1.2.0 extract) | https://xeinkauf.de/app/uploads/2022/12/XRechnung-v1-2-0.pdf | S |
| Quantity and nature | BT-129, BT-153 | CONFIRMED | e-rechnung-bund form: "Name (BT-153) … Quantity (BT-129) … Unit price (BT-146)"; BT-129 "the quantity of the individual item invoiced" | https://e-rechnung-bund.de/en/faq ; XRechnung 3.0.2 | S |
| Unit price | BT-146 | CONFIRMED | "Unit price (BT-146)"; Item net price under PRICE DETAILS | same | S |
| VAT rate | BT-119, BT-152 | NOT FOUND today | – | – | – |
| Taxable amount per rate | BT-116 | CONFIRMED | listed under the VAT breakdown group BG-23 in the § 14 UStG mapping (extract) | Empfehlungen PDF | S |
| VAT amount | BT-117, BT-110 | NOT FOUND today | – | – | – |
| Exemption / reverse-charge text | BT-120, BT-121 | NOT FOUND today | – | – | – |
| Specification and type (IT) | BT-24, BT-3, BT-5 | BT-24 CONFIRMED (O). BT-3 and BT-5 NOT FOUND today. | "identified in BT-24 'Specification identification'" | Commission CIUS PDF | O |
| Totals | BT-109, BT-110, BT-112, BT-115 | BT-115 CONFIRMED (O). BT-109, BT-110 and BT-112 NOT FOUND today. | "Amount due for payment (BT-115) must be 0 < and <= 9 999 999 999 999.99" | Commission CIUS PDF | O |
| Payment details | BT-81, BT-84 | NOT FOUND today | – | – | – |

## Counts
27 individual codes in 17 groups:
- CONFIRMED: 13 (BT-1, -2, -24, -27, -31, -44, -48, -72, -115, -116, -129, -146, -153). Of these, 3 are type O and 10 type S.
- NOT FOUND today: 14 (BG-5, BG-8, BT-3, -5, -81, -84, -109, -110, -112, -117, -119, -120, -121, -152).

Recommendation: keep `codeVerified: false` for the NOT FOUND codes. The quickest official route for the rest is the CEN/Commission validation artefacts (github.com/ConnectingEurope) or KoSIT's XRechnung specification; neither is reachable from this session. The plan item R8-6 also suggests a person who holds EN 16931-1:2026.
