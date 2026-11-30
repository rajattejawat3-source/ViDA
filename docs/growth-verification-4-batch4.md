# Growth Leader verification 4, batch 4: OSS rules and portal addresses (30 November 2026)

Scope: independent re-check of docs/research-round-8-batch4.md. It covers the 8 OSS rule texts in src/oss.js and the 24 PORTALS addresses.

## Method

**Commission OSS portal.** vat-one-stop-shop.ec.europa.eu is **still unreachable**: the proxy refused it (CONNECT 403). It was not opened. This covers the "Declare and pay", "Deregistration/Exclusion" and "Record keeping" pages, and the OSS Guide of July 2026. Facts from those pages rest only on search extracts (S).

**Opened instead (O):** the Commission "Explanatory Notes on VAT e-commerce rules" (published September 2020), on the reachable host taxation-customs.ec.europa.eu: https://taxation-customs.ec.europa.eu/system/files/2020-12/vatecommerceexplanatory_28102020_en.pdf

**Portal addresses.** I fetched all 24 with curl, default user-agent, on 30 Nov:
- **2 opened (HTTP 200, real content):**
  - IT: "Chi può accedere al regime OSS UE - Agenzia delle Entrate".
  - **PL: "Serwis o podatkach - Punkt kompleksowej obsługi (OSS i IOSS)"**, 124 KB of page text. On 29 Nov Research got only a bot-check, so this is new.
- **22 failed to connect** (code 000; the proxy refused the national tax hosts).

Scratch copies are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/gv4/b4/`. All checks are dated 2026-11-30.

## Counts

**Rule texts (8):**

| Verdict | Count | Items |
|---|---|---|
| CLEARED | 5 | THRESHOLD_NOTE, CORRECTIONS_NOTE, scheme verdicts, marketplace note, RATE_SRC |
| CLEARED WITH EDIT | 3 | RETURN_Q, RECORDS_NOTE, EXCLUSION_NOTE |
| Not found | 0 | |

- Two parts of cleared rules go to "not yet checked":
  - RETURN_Q: "a return cannot be filed before the quarter ends".
  - RECORDS_NOTE: "even after leaving the scheme".
- **EXCLUSION_NOTE**, which Research had as NOT FOUND, is now cleared with an edit (S-q, Commission OSS Guide extract).

**Portals (24):**

| Verdict | Count | Countries |
|---|---|---|
| CLEARED, O | 2 | IT, PL |
| CLEARED, S | 5 | DK, EE, FI, GR, IE |
| CLEARED WITH EDIT (swap to the seen variant), S | 3 | AT, ES, SE |
| "Not yet checked" | 14 | BE, HR, CY, CZ, FR, DE, HU, LV, LT, LU, MT, NL, PT, SK |

BG, RO and SI still have no address.

---

## 1. Cleared items (paste-ready, src/oss.js)

Every item below takes `checked: '2026-11-30'` and the `sourceType` shown.

### THRESHOLD_NOTE (CLEARED, O)

Keep the text as is. Change the source to: "Commission Explanatory Notes on VAT e-commerce rules (Sept 2020), section 3.2.7; Art. 59c(1) VAT Directive". Quotes:
- "the supplier is established, has his permanent address or usually resides in only one Member State"
- "the total value of these supplies of TBE services and intra-Community distance sales of goods made to consumers in other Member States does not exceed EUR 10 000 (exclusive of VAT) in the current and in the preceding calendar year"
- "the supplier may decide not to apply the EUR 10 000 threshold … he will be bound by his decision for two calendar years"

Optional addition: "If you opt in, the choice binds you for two calendar years."

### CORRECTIONS_NOTE (CLEARED; O for the second part, S for the first)

Keep the text.
- **3 years (S):** Revenue TDM: "a correction can be made to a previously submitted Union scheme VAT return up to three years after the initial return was made".
- **After that, with the consumption state (O):** the Polish OSS page, in Poland's role as consumption state:
  - "Korektę deklaracji bezpośrednio do Polski możesz złożyć jeśli: upłynął okres 3 lat od terminu złożenia pierwotnej deklaracji, zaprzestałeś korzystania z procedury szczególnej, zostałeś wykluczony z procedury szczególnej, dokonałeś zmiany państwa członkowskiego identyfikacji."
  - Source: https://podatki.gov.pl/pozostale/tax-free-vat-refund-vap-oss-i-ioss/punkt-kompleksowej-obslugi-oss-i-ioss
- The source label "Commission OSS Guide, July 2026" is not opened. Change it to "Revenue TDM (Union scheme); podatki.gov.pl OSS page".

### Scheme verdicts (CLEARED; O, plus S for the single-state rule)

From the Explanatory Notes (O):
- Union, non-Union and import schemes.
- IOSS for goods of up to EUR 150.
- IOSS monthly: "The deadline to submit the IOSS VAT return is the end of the month following the reporting month"; "Make a monthly payment".
- Norway: "the EU has concluded such an agreement only with Norway".

One member state of identification (S): Revenue, "A taxable person can only register is a single Member State for use of a special scheme".

### Marketplace note (CLEARED, O)

Explanatory Notes section 2.1: "Article 14a" deemed supplier for facilitated supplies.

### RATE_SRC (CLEARED, O)

TEDB, batch 1.

### Portals: opened (O)

- **IT:** https://www.agenziaentrate.gov.it/portale/regime-opzionale-oss/regime-oss-ue
- **PL:** https://podatki.gov.pl/pozostale/tax-free-vat-refund-vap-oss-i-ioss/punkt-kompleksowej-obslugi-oss-i-ioss
  - The page also gives the UNR payment reference format, e.g. "PL/PLXXXXXXX/Q3.2021".

### Portals: exact URL seen in a search result (S, from Research's extract)

DK, EE, FI, GR and IE: keep the addresses as in oss.js.

---

## 2. Parts not found or rejected: relabel "not yet checked"

1. **RETURN_Q:** "A return cannot be filed before the quarter ends." No source seen.
2. **RECORDS_NOTE:** "even after leaving the scheme." The 10 years is confirmed (section 3); this clause is not.
3. **Commission OSS portal pages and the July 2026 Guide:** none opened (proxy 403). Any source label naming them should say "(search extract)" until the portal is reachable.
4. **14 portal addresses (not yet checked):** BE, HR, CY, CZ, FR, DE, HU, LV, LT, LU, MT, NL, PT and SK. Each failed to connect today, and Research did not see the exact URL.
   - Research saw alternatives for three of them (S). None is equivalent, so none is a drop-in replacement:
     - CY: the Tax Department page "Registration/Cancellation in European Systems".
     - DE: the BZSt **non-Union** OSS page only.
     - NL: an English page for **non-EU** businesses.
5. **BG, RO and SI:** no portal address. Leave them empty.

## 3. Wording corrections

1. **RETURN_Q** (CLEARED WITH EDIT, S):
   - New text: "Quarterly return to your member state of identification, due by the end of the month after the quarter: 30 April, 31 July, 31 October and 31 January. The date does not move for weekends or public holidays. Payment is due with the return."
   - Drop the "cannot be filed before the quarter ends" sentence, or mark it "not yet checked".
   - Evidence (S): Commission "Declare and pay in OSS" extract, "there is no change to the deadline if it falls on the weekend or on a public holiday", with the four quarterly dates. Vero and AADE extracts say the same.
   - Note: Spain's national page extends the **payment** date to the next working day. This matters only if Spain is the member state of identification. Optional footnote.
2. **RECORDS_NOTE** (CLEARED WITH EDIT, O):
   - New text: "Keep OSS records for 10 years from the end of the year of the transaction."
   - Quote: "have to be kept for 10 years from the end of the year in which the supply was carried out" (Explanatory Notes, Art. 63c VAT Implementing Regulation).
   - Change the source to the Explanatory Notes.
3. **EXCLUSION_NOTE** (CLEARED WITH EDIT, S-q):
   - New text: "If you get reminders for three consecutive return periods and do not file within 10 days of each, you are excluded from the schemes you use and cannot use any of the three schemes for two years. The same applies to unpaid VAT, unless the unpaid amount for each period is under €100."
   - Evidence (OSS Guide extract): "if the taxable person receives a reminder for three consecutive return periods, and does not submit the return within 10 days of each of these reminders being issued, he will be considered to have persistently failed to comply"; "He will be excluded from all schemes he is currently using and will remain excluded from using any of the three schemes for 2 years."
   - Reword "in all member states" as above.
4. **Portals AT, ES and SE** (CLEARED WITH EDIT, S): replace each with the official variant whose exact URL was seen.
   - **AT:** https://www.usp.gv.at/en/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/Umsatzsteuer-One-Stop-Shop.html
   - **ES:** https://sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html
   - **SE:** https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/businessesandemployers/startingandrunningaswedishbusiness/declaringtaxesbusinesses/vat/applytoreportdistancesalesthroughonestopshoposs.4.1997e70d1848dabbac92128.html
   - If you prefer the original-language pages, mark them "not yet checked" instead.

Search sources used (S):
- https://vat-one-stop-shop.ec.europa.eu/one-stop-shop/declare-and-pay-oss_en
- https://vat-one-stop-shop.ec.europa.eu/one-stop-shop/deregistration-oss-exclusion_en
- https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf
- https://www.revenue.ie/en/tax-professionals/tdm/value-added-tax/part10-special-schemes/vat-ecommerce-rules/union-scheme-one-stop-shop-oss.pdf
