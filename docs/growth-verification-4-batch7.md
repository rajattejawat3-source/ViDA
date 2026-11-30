# Growth Leader verification 4, batch 7 (partial): national-law upgrades and simplified-invoice limits (30 November 2026)

Scope: an independent re-check of docs/research-round-8-batch7.md, which Research marked partial. It has three parts:
- A: 1 correction to batch 3.
- B: 16 batch 3 items upgraded from S to O.
- C: 7 simplified-invoice limits in the profiles.

## Method

I had already opened the same national texts myself for batch 3, using curl with its default user-agent:
- finlex.fi, both the /fi/ and the **/en/** addresses
- revisedacts.lawreform.ie
- likumi.lv
- legislation.mt
- riksdagen.se
- retsinformation.dk (PDF and XML)
- narodne-novine.nn.hr

Copies are in `scratchpad/gv4/b3/`. Today I re-read them for the new quotes: FI § 209 f, LV art. 126, and the IE s. 84 "longer of" clause.

Reachability matches Research's list: riigiteataja.ee, diariodarepublica.pt and slov-lex.sk return only a script shell, pisrs.si returns 407, e-seimas.lrs.lt returns 403, and njt.hu and legislatie.just.ro are refused. Checks are dated 2026-11-30.

## Counts

| Part | Items | Result |
|---|---|---|
| A, correction | 1 | **AGREED.** The MT "31 days" correction is withdrawn. My batch 3 verdict on row 46 had already rejected it from the same text, so batch 3 needs no change. |
| B, upgrades to O | 16 | **16 CLEARED, type O, all independently opened.** One quote clarification (IE s. 84) and one address note (FI /en/ works). |
| C, simplified limits | 7 | **4 CLEARED (O):** FI, IE, SE, plus LV after the edit. **1 CLEARED WITH EDIT (O):** LV, "less than €150". **1 CLEARED (S):** CZ. **2 CLEARED WITH EDIT (S):** SI (fill in the limit) and EE (restricted use). |
| D, not done | – | Remains open: the 96 profile details, 24 sector notes, 12 requirement notes, 53 formats/channels, and 13 other simplified rows. All stay "not yet checked". |

**Totals for parts A to C (24 items):**
- 1 agreed
- 20 cleared (19 O and 1 S)
- 3 cleared with edit (1 O and 2 S)
- 0 rejected

## 1. Cleared items (paste-ready)

Every item takes `checked: '2026-11-30'` and the `sourceType` shown.

### B. Upgrades (src/legal.js), all O

These are the same rows and wording as growth-verification-4-batch3.md:
- **FI:** row 13 (§ 209 e) and M3.
  - M3: the **/en/** address in legal.js also works. https://www.finlex.fi/en/legislation/1993/1501 returned HTTP 200 with the full text. Keep it.
- **IE:** rows 17, 18 and 19.
- **LV:** rows 38 and 39, and M11.
- **MT:** rows 45 and 47, and M13.
- **SE:** rows 34 and 35, and M10.
- **DK:** M1. Note the amendments up to LOV 1001 of 17/11/2026.
- **HR:** row 2, original NN 73/2013 text.

**LV content (row 38).** Use Research's refined citation: "art. 125(1) (point 14: 'pašaprēķins' where the recipient issues the invoice under art. 130); simplified: art. 126". This matches my batch 3 finding.

### C. Simplified-invoice limits (profile "simplified" field)

| CC | Text | Type | Quote and source |
|---|---|---|---|
| FI | "allowed up to €400 including VAT" (keep) | O | § 209 f(1) point 1: "loppusummaltaan enintään 400 euron suuruiset laskut" (finlex 1501/1993) |
| IE | "allowed up to €100" (keep) | O | s. 66(1)(b): "a simplified invoice to the amount of € 100 or less, in respect of each such supply" |
| SE | "allowed up to SEK 4,000 including VAT" (keep) | O | 17 kap. 26 § 1: "fakturans totalbelopp inte överstiger 4 000 kronor inklusive mervärdesskatt" |
| LV | **"allowed for a domestic transaction whose value excluding VAT is less than €150"** (edit) | O | art. 126(2) point 1: "par darījumu iekšzemē, kura vērtība bez nodokļa ir mazāka par 150 euro" |
| CZ | "up to CZK 10,000 including VAT" (keep) | S | e-Sbírka extract (batch 3 row 6). e-sbirka.gov.cz was refused today. |
| SI | fill in: "to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to €100 excluding VAT" (edit) | S | FURS extract (batch 3 row 31) |
| EE | "€160 excluding VAT, only for passenger transport and invoices printed by parking machines, unattended fuel-station terminals and similar devices" (edit) | S | EMTA extract (batch 3 row 11) |

## 2. Parts not found or rejected

1. **None rejected in parts A to C.**
2. **IE s. 84, quote clarification.** Research quotes "for the longer of — (I) a period of 6 years from the date of the transaction, and (II) until such time as …". That clause applies **only where the transaction is the subject of an inquiry, claim, appeal or proceedings**. The general rule is s. 84(3): "6 years from the date of the latest transaction". Use the batch 3 wording, which cites s. 84(3) plus the extension, not the "longer of" clause on its own.
3. **Part D stays "not yet checked".** EE, PT, SK, SI, LT, HU and RO law pages are still not usable from this session.

## 3. Wording corrections

1. **MT deadline:** use the Twelfth Schedule wording; this is the same as batch 3, section 3 item 3.
2. **LV simplified:** "less than €150", not "up to €150".
3. **LV content citation:** art. 125(1), point 14.
4. **SI simplified:** fill in the limit (S). **EE simplified:** restricted wording (S).
5. **DK M1 note:** list the amendments through LOV 1001 of 17/11/2026.
