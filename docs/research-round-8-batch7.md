# Research round 8, batch 7 (partial): national laws opened after the new network approval, with upgrades and corrections (30 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.

Scope and choice. The full batch 7 scope (96 profile details, 24 sector notes, 12 requirement notes, 53 formats and channels) was too large for the time left. After the owner approved access to national legislation databases, I used this batch to:
- (a) open the national VAT acts that are now reachable and upgrade batch 3 rows from S to O;
- (b) correct one batch 3 verdict that the opened text contradicts;
- (c) check the simplified-invoice limits shown in the profiles (area "profile-simplified") against the same texts.
The remaining profile text is listed at the end as not done.

Reachability on 30 Nov (curl, default user-agent):
- **Opened:** finlex.fi, revisedacts.lawreform.ie, likumi.lv, legislation.mt, riksdagen.se, retsinformation.dk (PDF), narodne-novine.nn.hr.
- **Not usable:**
  - riigiteataja.ee loads only a JavaScript shell ("You need Javascript enabled").
  - diariodarepublica.pt and slov-lex.sk return small shell pages.
  - pisrs.si returned 407.
  - e-seimas.lrs.lt returned 403.
  - njt.hu and legislatie.just.ro failed to connect.
- I did not try to get around any of these.
- Type O below = page or PDF opened and read.

## A. Correction to batch 3 (important)

| Batch 3 row | Batch 3 said | Opened text says | New verdict |
|---|---|---|---|
| Row 46, MT deadline, art. 50(1) | CORRECTED to "within 31 days of the earlier of delivery or payment" (from a search extract) | Cap. 406 art. 50(1): a registered person "shall provide that other person a tax invoice within the time determined in accordance with the provisions of the Twelfth Schedule." Twelfth Schedule item 2(1)(a): "A tax invoice shall be issued by not later than the fifteenth day of the month following that in which the chargeable event occurs or the date on which a payment is received, whichever is the earlier." | **WITHDRAW the 31-day correction.** New wording: "art. 50(1) and Twelfth Schedule item 2(1)(a): by the 15th day of the month after the chargeable event or the payment, whichever is earlier." Source: https://legislation.mt/eli/cap/406/eng/pdf (O). |

## B. Batch 3 rows upgraded from S to O (text opened)

| Row | Verdict now | Exact text | URL |
|---|---|---|---|
| FI content § 209 e (row 13) | CONFIRMED (O) | "Edellä 209 b §:ssä tarkoitetussa laskussa on oltava seuraavat tiedot millä tahansa kielellä: laskun antamispäivä; yhteen tai useampaan sarjaan perustuva juokseva tunniste …" | https://www.finlex.fi/fi/lainsaadanto/1993/1501 |
| FI main act 1501/1993 (M3) | CONFIRMED (O). This Finnish-language page works; the /en/ address in legal.js was not re-tested. | page opened | same |
| IE simplified s. 66(1)(b) (row 17) | CONFIRMED (O) | "… may instead issue to the person so supplied, a simplified invoice to the amount of € 100 or less, in respect of each such supply …" | https://revisedacts.lawreform.ie/eli/2010/act/31/section/66/revised/en/html |
| IE einvoice s. 66(2A) (row 19) | CONFIRMED (O) | s. 66 "(2A)" on "the authenticity of the origin of that invoice" (opened text) | same |
| IE retention s. 84 (row 18) | CONFIRMED (O) | "Every accountable person shall, in accordance with regulations, keep full and true records …"; records "retained … for the longer of — (I) a period of 6 years from the date of the transaction, and (II) until such time as —" | https://revisedacts.lawreform.ie/eli/2010/act/31/section/84/revised/en/html |
| LV content (row 38) | CORRECTED (O), refining batch 3. Art. 125 is the content article, and the "pašaprēķins" mention is art. 125(1) point 14, not art. 128. New row: "art. 125(1) (point 14: 'pašaprēķins' where the recipient issues the invoice under art. 130)". Art. 128 is "Nodokļa rēķina izrakstīšana atkarībā no darījuma vietas". | "125.pants. Nodokļa rēķins un tā saturs … 14) ja nodokļa rēķinu saskaņā ar šā likuma 130.pantu izraksta pats preču vai pakalpojumu saņēmējs, — norāde 'pašaprēķins';" | https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums |
| LV deadline art. 131 (row 39) | CONFIRMED (O). Add: intra-EU supplies and reverse-charge services by the 15th of the following month (art. 131(2)). | "(1) Reģistrēts nodokļa maksātājs izraksta nodokļa rēķinu par veikto darījumu ne vēlāk kā piecpadsmitajā dienā no darījuma brīža vai avansa maksājuma saņemšanas brīža …" "(2) … ne vēlāk kā tā mēneša piecpadsmitajā dienā, kas seko pēc mēneša …" | same |
| LV main act (M11) | CONFIRMED (O) | page opened | same |
| MT content art. 50(5) + Twelfth Schedule (row 45) | CONFIRMED (O) | "(5) A tax invoice shall be issued in the form and in the manner and shall contain the particulars set out in the Twelfth Schedule." | https://legislation.mt/eli/cap/406/eng/pdf |
| MT reverse charge (row 47) | CONFIRMED (O) | Twelfth Schedule: "(n) where the customer is liable for the payment of the VAT, the mention 'Reverse charge';" | same |
| MT main act (M13) | CONFIRMED (O) | PDF opened | same |
| SE content 17 kap. 24 § and 25 § (row 34) | CONFIRMED in full (O) | "24 § Fakturor som utfärdas i enlighet med 10, 11 eller 14 § ska, om inte annat följer av 25 eller 26 §, innehålla följande uppgifter: 1. datum för utfärdandet, 2. ett löpnummer …"; "25 § Uppgifterna som avses i 24 § 9-11 får utelämnas i fakturan om förvärvaren är skyldig att betala mervärdesskatten." | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/ |
| SE simplified 17 kap. 26 § (row 35) | CONFIRMED (O) | "Förenklad faktura får utfärdas, om 1. fakturans totalbelopp inte överstiger 4 000 kronor inklusive mervärdesskatt, 2. handelsbruket eller administrativ praxis … gör det svårt …, 3. fakturan är en sådan handling … som likställs med en faktura enligt 22 §" | same |
| SE main act (M10) | CONFIRMED (O) at the riksdagen.se address in legal.js | page opened | same |
| DK main act LBK nr. 209 af 27/02/2024 (M1) | CONFIRMED (O). The print of 30 Nov 2026 still shows it as "(Gældende)". Later amendments now include "LOV nr 763 af 08/09/2026 § 3" and "LOV nr 1001 af 17/11/2026"; legal.js lists only up to Lov 1783/2025. | "LBK nr 209 af 27/02/2024 (Gældende)"; "Senere ændringer til forskriften … LOV nr 1783 af 29/12/2025 § 1 ­ LOV nr 763 af 08/09/2026 § 3 ­ LOV nr 1001 af 17/11/2026" | https://www.retsinformation.dk/api/pdf/241297 |
| HR content art. 79 (row 2) | CONFIRMED (O) in the original NN 73/2013 text. This is not the current consolidation. | "Članak 79. (1) Račun mora sadržavati sljedeće podatke: 1. broj računa i datum izdavanja, …" | https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html |

## C. Simplified-invoice limits in the profiles (area "profile-simplified")

| CC | Profile text | Verdict | Evidence | Type |
|---|---|---|---|---|
| FI | allowed up to €400 including VAT | CONFIRMED | § 209 f: only the shorter content is needed for "loppusummaltaan enintään 400 euron suuruiset laskut" (invoices with a total of at most EUR 400), and also for retail to private persons, restaurant and passenger-transport invoices, and parking-machine receipts | O (finlex) |
| IE | allowed up to €100 | CONFIRMED | s. 66(1)(b) "€ 100 or less, in respect of each such supply" (to accountable persons, public bodies and exempt persons) | O |
| LV | allowed up to €150 excluding VAT | CORRECTED. New wording: "allowed for a domestic transaction whose value excluding VAT is less than €150". The law says "less than", not "up to". | art. 126: "par darījumu iekšzemē, kura vērtība bez nodokļa ir mazāka par 150 [euro]" | O |
| SE | allowed up to SEK 4,000 including VAT | CONFIRMED | 17 kap. 26 § (above) | O |
| CZ | up to CZK 10,000 including VAT | CONFIRMED (S, batch 3 row 6) | e-Sbírka extract: "… s celkovou hodnotou do 10.000,- Kč včetně daně" | S |
| SI | limit not checked | Can now be filled in: "to end consumers regardless of amount; to other taxable persons up to EUR 100 net" | FURS extract (batch 3 row 31); pisrs.si returned 407 | S |
| EE | up to €160 excluding VAT | CORRECTED (S, batch 3 row 11): limited to passenger transport and machine-printed receipts | EMTA extract | S |

## D. Not done in this batch (remains for a later pass)
- The 96 profile details, 24 sector notes, 12 requirement notes and 53 formats/channels (class C).
- The other 13 profile-simplified rows (AT, BE, DE, DK, ES, FR, GR, IT, LU, MT, NL, PL, PT) were not re-checked.
- EE, PT, SK, SI, LT, HU and RO legislation pages are still not usable from this session (JavaScript shell, 403/407 or no connection).

## Counts
- Correction to an earlier batch: 1 (MT deadline; batch 3 row 46 withdrawn and replaced).
- Batch 3 rows upgraded to O: 16 items (FI ×2, IE ×3, LV ×3, MT ×3, SE ×3, DK main, HR art. 79). One of these is refined again (LV content).
- Simplified limits: 7 checked. 4 CONFIRMED type O, 1 CORRECTED type O (LV), 1 CONFIRMED type S (CZ), 1 CORRECTED type S (EE). SI can be filled in from an S extract.
