# PL Poland: country research (researcher brief, Research Leader house rules)

Researcher: country researcher for PL. Date of all checks: **30 November 2026**. Branch `team-updates-11`.

**Scope.** All 53 ledger items with `scope` "PL" and state S (16) or L (37) in `docs/verification-ledger.json`. The 4 O items (PL-534 standard rate, PL-545 b2c.status, PL-549 b2g.status, PL-1196 OSS portal) are out of scope and were not re-checked. Current text was read from `src/others.js` (PL profile), `src/checklists.js` (PL), `src/timeline.js` (`pl-2026`), `src/legal.js` (`pl`) and `src/products.js` (no PL cells).

**Method.** Every page below was opened with curl's default user-agent (type **O**) unless marked S. PDFs were converted with `pdftotext`. No bot check, challenge or 403 was worked around. No personal data was sent. Quotes are verbatim Polish (or English where the page is English), with an English gloss in brackets.

## Sources opened (referenced by tag)

| Tag | Page | What it is | Seen |
|---|---|---|---|
| K-PP | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/ | MF KSeF site: legal bases and key dates (modified 29.05.2026) | O, 30 Nov 2026 |
| K-ZK | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/ | MF KSeF site: scope of mandatory KSeF | O, 30 Nov 2026 |
| K-ET | https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/ | MF KSeF site: implementation stages | O, 30 Nov 2026 |
| K-FAQ | https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/ | MF KSeF FAQ (modified 10.11.2026) | O, 30 Nov 2026 |
| K-10 | https://ksef.podatki.gov.pl/ponizej-10-000-zl/ | MF KSeF site: businesses below PLN 10,000 | O, 30 Nov 2026 |
| K-KON | https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/ | MF KSeF site: consumers and individuals | O, 30 Nov 2026 |
| K-QR | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/kody-weryfikujace-qr/ | MF KSeF site: QR verification codes | O, 30 Nov 2026 |
| K-NR | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/numer-ksef-i-zbiorczy-identyfikator/ | MF KSeF site: KSeF number | O, 30 Nov 2026 |
| K-FA | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/ | MF KSeF site: structured invoice and FA(3) | O, 30 Nov 2026 |
| K-BR | https://ksef.podatki.gov.pl/media/nuclnu0w/broszura-informacyjna-dotyczaca-struktury-logicznej-fa-3.pdf | MF FA(3) information brochure (PDF) | O, 30 Nov 2026 |
| VAT | https://eli.gov.pl/api/acts/DU/2026/1263/text.pdf (act page https://eli.gov.pl/eli/DU/2004/535) | VAT Act, consolidated text Dz.U. 2026 poz. 1263 (Obwieszczenie Marszałka Sejmu of 1 Sep 2026, law as at 26 Aug 2026) | O, 30 Nov 2026 |
| A1270 | https://eli.gov.pl/api/acts/DU/2026/1270/text.pdf | Ustawa z dnia 4 września 2026 r. amending the VAT Act (Dz.U. 2026 poz. 1270) | O, 30 Nov 2026 |
| ELI | https://eli.gov.pl/api/acts/DU/2026 and https://eli.gov.pl/api/acts/DU/2004/535 | ELI metadata: Dz.U. 2026 list (positions to 1570, 27 Nov 2026); VAT Act references | O, 30 Nov 2026 |
| MF-0916 | https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r | MF news, dated 16.09.2026 | O, 30 Nov 2026 |
| MF-1020 | https://www.gov.pl/web/finanse/rada-ministrow-za-odroczeniem-kar-za-bledy-w-ksef-i-przedluzeniem-odwrotnego-obciazenia-vat | MF news, dated 20.10.2026 | O, 30 Nov 2026 |
| MF-1116 | https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r | MF news, dated 16.11.2026 | O, 30 Nov 2026 |
| KPRM | https://www.gov.pl/web/premier/projekt-ustawy-o-zmianie-ustawy-o-podatku-od-towarow-i-uslug-oraz-ustawy-o-zmianie-ustawy-o-podatku-od-towarow-i-uslug-oraz-niektorych-innych-ustaw | Government legislative list, draft UD477 (first published 22.09.2026, updated 21.10.2026) | O, 30 Nov 2026 |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108896/eInvoicing+in+Poland | Commission page "eInvoicing in Poland" (last updated Oct 19, 2026) | O, 30 Nov 2026 |

## Summary of verdicts

| | Count |
|---|---|
| Items in scope | 53 (S 16, L 37) |
| CONFIRMED | 24 |
| CORRECTED | 29 (10 profile/checklist/source/act items, 11 legal rows, 8 product cells) |
| NOT FOUND | 0 |
| S upgraded to O | 13 of 16 fully; 3 (PL-540, PL-556, PL-568) upgraded for substance but the Sejm date of 6 Nov 2026 and Senate print 922 remain S (Sejm and Senate hosts blocked) |

**Key findings (highest risk first)**
1. **Penalty deferral (PL-539, PL-540, PL-556, PL-557, PL-568).** Current law: art. 106ni ust. 1–3 and 5–7 enter into force on 1 January 2027 (footnote in the consolidated text, O). The deferral to 1 January 2028 is government policy (MF 16.09.2026, Council of Ministers 20.10.2026, both O) and was "procedowana w Sejmie" on 16.11.2026 (O). **No publication in the Dz.U.**: the ELI list for 2026 runs to poz. 1570 (27 Nov 2026) and has no such act (O). The current guide wording ("not yet in force") is right. The Sejm vote date of 6 Nov 2026 and Senate print 922 could not be opened (bot checks).
2. **Main act citation is out of date (PL-871).** The current consolidated text is **Dz.U. 2026 poz. 1263**, not 2025 poz. 775, and it has since been amended by Dz.U. 2026 poz. 1270, 1446 and 1509.
3. **The PLN 10,000 rule is described too loosely (PL-541, PL-567).** The law (art. 145m) measures the monthly value of the invoices issued outside KSeF, not the taxpayer's monthly sales, and the right is lost from the invoice that crosses the limit.
4. **Issue date (PL-536).** Under art. 106na the invoice counts as issued on the day it is sent to KSeF and as received when the number is assigned.
5. **B2G channel (PL-550, PL-551).** An EN 16931 invoice sent through PEF or Peppol becomes a structured invoice once it is forwarded to KSeF and numbered (art. 106gb ust. 7).
6. **Annex 15 (split payment) is replaced from 1 January 2027** by Dz.U. 2026 poz. 1270 (PL-559).

---

## 1. Statuses

### PL-535 · `b2b.status`: status mandatory, headline
- **Current:** "B2B mandatory: Invoicing through the national system KSeF is mandatory: large taxpayers since 1 February 2026, most others since 1 April 2026, and the smallest from 1 January 2027."
- **Verdict: CONFIRMED** (S → O)
- **URL:** K-ZK; K-ET · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-ZK):** "Obowiązek wystawiania faktur w KSeF wystąpi od: 1 lutego 2026 r. dla podatników, u których wartość sprzedaży (wraz z kwotą podatku) przekroczyła w 2024 r. 200 mln zł, 1 kwietnia 2026 r. dla pozostałych podatników, chyba, że wartość sprzedaży dokumentowana fakturami za okresy miesięczne nie przekracza kwoty 10 000 zł (brutto), wówczas podatnicy tacy do końca 2026 r. nie mają obowiązku wystawiania faktur w KSeF." [The duty to issue invoices in KSeF applies from 1 Feb 2026 for taxpayers whose 2024 sales including VAT exceeded PLN 200m, and from 1 Apr 2026 for other taxpayers, unless the sales documented by invoices per month do not exceed PLN 10,000 gross; such taxpayers have no duty until the end of 2026.]
- **Quote (K-ET):** "1 stycznia 2027 r. KSeF obowiązkowy dla wszystkich. KSeF 2.0 obowiązkowy dla wcześniej zwolnionych przedsiębiorców (do 10 tys. zł miesięcznie)." [1 Jan 2027: KSeF mandatory for all, including the businesses previously exempt (up to PLN 10,000 a month).]
- Also the EC page (O): "From 1 April 2026, this obligation extended to most other businesses and will be extended to all remaining businesses from 1 January 2027".

## 2. Dates, thresholds and article numbers

### PL-553 · `timeline[0]`
- **Current:** "1 Feb 2026: KSeF mandatory for large taxpayers."
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ZK; VAT art. 145l · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-ZK):** "1 lutego 2026 r. dla podatników, u których wartość sprzedaży (wraz z kwotą podatku) przekroczyła w 2024 r. 200 mln zł" [from 1 Feb 2026 for taxpayers whose 2024 sales including VAT exceeded PLN 200m].
- **Quote (VAT art. 145l):** "W okresie od dnia 1 lutego 2026 r. do dnia 31 marca 2026 r. podatnicy obowiązani do wystawiania faktur ustrukturyzowanych mogą wystawiać faktury elektroniczne lub faktury w postaci papierowej, jeżeli łączna wartość sprzedaży wraz z kwotą podatku u tych podatników nie przekroczyła w 2024 r. kwoty 200 000 000 zł." [From 1 Feb to 31 Mar 2026, taxpayers whose 2024 sales including VAT did not exceed PLN 200,000,000 may still issue electronic or paper invoices.]

### PL-554 · `timeline[1]`
- **Current:** "1 Apr 2026: KSeF mandatory for most other taxpayers."
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ZK; MF-1116 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (MF-1116):** "od 1 kwietnia 2026 r. do systemu dołączyli pozostali podatnicy, z wyjątkiem najmniejszych, których wartość sprzedaży dokumentowana fakturami za okresy miesięczne nie przekracza 10 000 zł (brutto)" [from 1 Apr 2026 the other taxpayers joined, except the smallest, whose monthly invoiced sales do not exceed PLN 10,000 gross].

### PL-555 · `timeline[2]`
- **Current:** "1 Jan 2027: KSeF mandatory for all remaining taxpayers."
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ET; MF-1116 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (MF-1116):** "od 1 stycznia 2027 r. obowiązkowe wystawianie faktur w systemie obejmie wszystkich przedsiębiorców, w tym także podatników, którzy do tej pory wystawiali faktury przy zastosowaniu kas rejestrujących, czy paragony fiskalne do 450 zł z NIP nabywcy." [from 1 Jan 2027 mandatory issuing in the system covers all businesses, including those who issued invoices from cash registers or receipts up to PLN 450 with the buyer's NIP.]

### PL-767 · timeline node `pl-2026`
- **Current:** "2026-02-01 [in-force] Poland: KSeF for large taxpayers: KSeF issuing started on 1 February 2026 for large taxpayers and on 1 April 2026 for others. The smallest taxpayers follow on 1 January 2027."
- **Verdict: CONFIRMED** (S → O) · **URL:** K-PP (the node's own source); K-ET · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-PP):** "fazowanie terminów wejścia w życie obowiązkowego e-fakturowania w KSeF: od 1 lutego 2026 r. dla przedsiębiorców, których wartość sprzedaży (wraz z kwotą podatku) przekroczyła w 2024 r. 200 mln zł, od 1 kwietnia 2026 r. dla pozostałych przedsiębiorców." [phased start: from 1 Feb 2026 for businesses with 2024 sales above PLN 200m including VAT, from 1 Apr 2026 for the others.] For 1 Jan 2027 see K-ET under PL-535.

### PL-541 · `b2b.details[5]`
- **Current:** "From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Large taxpayers (2024 sales above PLN 200 million including VAT) issue from 1 February 2026, other taxpayers from 1 April 2026, and taxpayers with monthly invoiced sales of PLN 10,000 gross or less from 1 January 2027."
- **Verdict: CORRECTED** (S → O) · **URL:** K-ZK; VAT art. 145m; K-10 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement wording:** "From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Taxpayers whose 2024 sales exceeded PLN 200 million including VAT issue in KSeF from 1 February 2026, and other taxpayers from 1 April 2026. Until 31 December 2026 a taxpayer may still issue paper or electronic invoices outside KSeF as long as the invoices issued that way in a month total PLN 10,000 or less including VAT; from the invoice that crosses this amount, KSeF must be used. This exception ends on 1 January 2027."
- **Quote (K-ZK):** "WAŻNE Otrzymywanie faktur przy użyciu KSeF będzie obowiązkowe już od 1 lutego 2026 r." [Receiving invoices through KSeF is mandatory from 1 Feb 2026.]
- **Quote (VAT art. 145m):** "1. W okresie od dnia 1 kwietnia 2026 r. do dnia 31 grudnia 2026 r. podatnicy obowiązani do wystawiania faktur ustrukturyzowanych mogą wystawiać faktury elektroniczne lub faktury w postaci papierowej, jeżeli łączna wartość sprzedaży wraz z kwotą podatku u tych podatników udokumentowana tymi fakturami wystawionymi w danym miesiącu jest mniejsza lub równa 10 000 zł. 2. Podatnik, o którym mowa w ust. 1, traci prawo do wystawiania faktur elektronicznych oraz faktur w postaci papierowej począwszy od faktury, którą przekroczono wartość, o której mowa w ust. 1." [From 1 Apr to 31 Dec 2026 taxpayers may issue electronic or paper invoices if the sales including VAT documented by those invoices issued in the month total PLN 10,000 or less; the right is lost from the invoice that crosses that value.]
- **Why corrected:** the current text implies a class of "taxpayers with monthly invoiced sales of PLN 10,000 or less". The law tests the monthly value of the out-of-KSeF invoices, and the right lapses for good from the crossing invoice (K-10: "Fakt nieprzekroczenia limitu w trzecim miesiącu pozostaje już bez znaczenia" [not exceeding the limit in the third month no longer matters]).

### PL-539 · `b2b.details[3]`
- **Current:** "Penalties for KSeF errors apply from 1 January 2027. There are none for errors in 2026."
- **Verdict: CONFIRMED** (as current law; see PL-540 for the pending deferral) · **URL:** VAT art. 106ni and footnote 23; K-FAQ · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (VAT, consolidated text, notice item 2(1), art. 23 pkt 4 of the 2023 amending act):** "art. 1 pkt 24 w zakresie art. 106ni ust. 1–3 i 5–7 i pkt 30, które wchodzą w życie z dniem 1 stycznia 2027 r." [art. 106ni(1)–(3) and (5)–(7) enter into force on 1 Jan 2027.] Footnote 23 to art. 106ni: "Wejdzie w życie z dniem 1 stycznia 2027 r." [Will enter into force on 1 Jan 2027.]
- **Quote (K-FAQ, q. 23):** "Kary za błędy w KSeF zostały odroczone do 1 stycznia 2027 r." [Penalties for KSeF errors were deferred to 1 Jan 2027.]

### PL-540 · `b2b.details[4]`
- **Current:** "The law passed by the Sejm on 6 November 2026 (Senate print 922) would apply the art. 106ni penalties from 1 January 2028; it enters into force on 31 December 2026 once enacted. The Senate and the President must still act. The obligation to use KSeF is unchanged."
- **Verdict: CONFIRMED** (substance S → O; the Sejm date and the Senate print number remain S, because sejm.gov.pl and senat.gov.pl are bot-checked)
- **URL:** KPRM; MF-1020; MF-1116; ELI · **Type:** O (substance), S (Sejm date, print 922: earlier extract in docs/research-round-6.md B36) · **Seen:** 30 Nov 2026
- **Quote (KPRM, draft UD477):** "Proponowane odroczenie stosowania kar oznacza, że dopiero od dnia 1 stycznia 2028 r. będą miały zastosowanie przepisy w zakresie kar pieniężnych, określone w art. 106ni ust. 1–3 i 5–7 ustawy o VAT." [The proposed deferral means the penalty provisions of art. 106ni(1)–(3) and (5)–(7) apply only from 1 Jan 2028.] And: "Rada Ministrów przyjęła 20 października 2026 r." [adopted by the Council of Ministers on 20 Oct 2026].
- **Quote (MF-1020):** "Nowe przepisy mają wejść w życie 31 grudnia 2026 r." [The new provisions are to enter into force on 31 Dec 2026.] "Przyjęte rozwiązanie nie oznacza rezygnacji z obowiązku stosowania KSeF." [The solution does not remove the obligation to use KSeF.]
- **Quote (MF-1116, 16.11.2026):** "Procedowana w Sejmie ustawa przewiduje przedłużenie odroczenia kar pieniężnych za błędy związane ze stosowaniem KSeF do końca 2027 r." [The act being processed in the Sejm extends the deferral of penalties to the end of 2027.]
- **Not yet law (ELI):** the 2026 Dz.U. list ends at poz. 1570 (promulgated 27 Nov 2026); no act deferring the KSeF penalties appears in it. The only 2026 acts amending the VAT Act are poz. 1270, 1446 and 1509.
- **Note:** news leads (not official) say the Senate adopted the act on 26 Nov 2026; this could not be checked on senat.gov.pl. Keep "The Senate and the President must still act" until an official page confirms it.

### PL-556 · `changes[0]`
- **Current:** "2026-11-06: The Sejm passed the law deferring KSeF penalties until 31 December 2027. It goes to the Senate. Not yet law."
- **Verdict: CONFIRMED** ("deferral until 31 December 2027" and "not yet law": O; the Sejm vote date 6 Nov 2026: S only, host blocked)
- **URL:** MF-1116; MF-1020; ELI · **Type:** O / S · **Seen:** 30 Nov 2026
- **Quote:** as PL-540 (MF-1116, MF-1020). The `source` field (Senate print 922 PDF) could not be opened: senat.gov.pl returns 403 with a "Just a moment..." challenge.
- **Suggested extra source (O):** MF-1116 (16.11.2026) as an official page that the bill is before parliament.

### PL-557 · `changes[1]`
- **Current:** "2026-09-16: The Ministry of Finance announced a deferral of penalties for KSeF errors until 31 December 2027. Not yet law."
- **Verdict: CONFIRMED** (L → O; the date 16 Sep 2026, NOT FOUND in earlier rounds, is now confirmed)
- **URL:** MF-0916 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "16.09.2026 Resort finansów wydłuża okres odroczenia kar za błędy związane ze stosowaniem Krajowego Systemu e-Faktur (KSeF) do 31 grudnia 2027 r." [16.09.2026: the Finance Ministry extends the deferral of penalties for KSeF errors to 31 Dec 2027.] "Proponowane wydłużenie okresu odroczenia kar wymaga zmian ustawowych." [The extension requires statutory changes.]
- **Suggested `source`:** MF-0916 (type O).

### PL-552 · `simplified`
- **Current:** "A simplified invoice is allowed up to PLN 450 (or €100) including VAT."
- **Verdict: CONFIRMED** (L → O) · **URL:** VAT art. 106e ust. 5 pkt 3 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "5. Faktura może nie zawierać: … 3) w przypadku gdy kwota należności ogółem nie przekracza kwoty 450 zł albo kwoty 100 euro, jeżeli kwota ta określona jest w euro – danych określonych w ust. 1 pkt 3 dotyczących nabywcy i danych określonych w ust. 1 pkt 8, 9 i 11–14" [An invoice may omit, where the total amount due does not exceed PLN 450 or EUR 100 if stated in euro, the buyer's name and address and the data in points 8, 9 and 11–14.] Art. 106e ust. 6 excludes intra-EU supplies and distance sales from this rule.

### PL-542 · `b2b.details[6]`
- **Current:** "Invoices from cash registers are allowed until the end of 2026 and not from 2027."
- **Verdict: CONFIRMED** (L → O) · **URL:** VAT art. 145n; K-FAQ · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (VAT art. 145n ust. 1):** "W okresie od dnia 1 lutego 2026 r. do dnia 31 grudnia 2026 r. podatnicy obowiązani do wystawiania faktur ustrukturyzowanych mogą wystawiać: 1) faktury elektroniczne lub faktury w postaci papierowej przy zastosowaniu kas rejestrujących; 2) paragony fiskalne uznane za faktury wystawione zgodnie z art. 106e ust. 5 pkt 3." [From 1 Feb to 31 Dec 2026 taxpayers may issue electronic or paper invoices from cash registers, and fiscal receipts treated as invoices under art. 106e(5)(3).]
- **Quote (K-FAQ):** "Od 2027 r., jeśli do transakcji zaewidencjonowanej przy użyciu kasy fiskalnej online będzie wystawiana faktura, to będzie musiała ona zostać wystawiona w KSeF, jeśli dotyczy sprzedaży na rzecz podatnika." [From 2027 an invoice for a sale recorded on an online cash register must be issued in KSeF if the buyer is a taxpayer.]
- Optional precision: "...and receipts with the buyer's NIP up to PLN 450 treated as simplified invoices".

### PL-871 · `legal.pl.main`
- **Current:** "Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług (VAT Act) Dz.U. 2025 poz. 775 (consolidated text, since amended) <https://eli.gov.pl/eli/DU/2004/535>"
- **Verdict: CORRECTED** (S → O) · **URL:** https://eli.gov.pl/eli/DU/2004/535 (opens, 200); ELI metadata · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** `cite: 'Dz.U. 2026 poz. 1263 (consolidated text of 1 September 2026, law as at 26 August 2026; since amended by Dz.U. 2026 poz. 1270, 1446 and 1509)'`, url unchanged (`https://eli.gov.pl/eli/DU/2004/535`), and the `note` "A newer consolidation may exist." can be dropped.
- **Quote (eli.gov.pl act page):** "Akt Dz.U. 2004 nr 54 poz. 535 - Ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług posiada tekst jednolity. Poniżej wyświetlana jest treść obwieszczenia o tekście jednolitym - Dz.U. 2026 poz. 1263." [The act has a consolidated text; shown below is the notice of the consolidated text, Dz.U. 2026 poz. 1263.]
- **Quote (VAT, notice):** "ogłasza się w załączniku do niniejszego obwieszczenia jednolity tekst ustawy z dnia 11 marca 2004 r. o podatku od towarów i usług (Dz. U. z 2025 r. poz. 775), z uwzględnieniem stanu prawnego na dzień 26 sierpnia 2026 r." [The consolidated text of the VAT Act (previously Dz.U. 2025 poz. 775) is published, reflecting the law as at 26 Aug 2026.]
- **Quote (A1270 and Dz.U. 2026 poz. 1509, opening lines):** "W ustawie z dnia 11 marca 2004 r. o podatku od towarów i usług (Dz. U. z 2026 r. poz. 1263, 1270 i 1446) wprowadza się następujące zmiany" [amendments to the VAT Act, Dz.U. 2026 poz. 1263, 1270 and 1446]. ELI metadata lists the 2026 amending acts DU/2026/1270, 1446 and 1509 (plus 507, 846 and 1556, which amend other acts and touch the VAT Act).

## 3. Checklist items (`src/checklists.js` PL)

### PL-564 · `pl-1` "Be able to receive invoices in KSeF." (deadline 2026-02-01, who: All taxpayers)
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ZK; K-FAQ · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-ZK):** "Otrzymywanie faktur przy użyciu KSeF będzie obowiązkowe już od 1 lutego 2026 r." [Receiving invoices through KSeF is mandatory from 1 Feb 2026.]
- **Suggested check record:** `{ type: 'O', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/', checked: '2026-11-30' }`.

### PL-565 · `pl-2` "Issue invoices in KSeF." (deadline 2026-02-01, who: Taxpayers with 2024 sales above PLN 200 million)
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ZK · **Type:** O · **Seen:** 30 Nov 2026 · **Quote:** see PL-553.

### PL-566 · `pl-3` "Issue invoices in KSeF." (deadline 2026-04-01, who: Other taxpayers)
- **Verdict: CONFIRMED** (S → O) · **URL:** K-ZK · **Type:** O · **Seen:** 30 Nov 2026 · **Quote:** see PL-535.

### PL-567 · `pl-4` "Issue invoices in KSeF." (deadline 2027-01-01, who: Taxpayers with monthly invoiced sales of PLN 10,000 gross or less)
- **Verdict: CORRECTED** (S → O; text and deadline confirmed, `who` reworded) · **URL:** MF-1116; VAT art. 145m, 145n · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement `who`:** "Taxpayers still using the 2026 exceptions: invoices outside KSeF up to PLN 10,000 a month including VAT, or invoices from cash registers"
- **Quote (MF-1116):** "Od 1 stycznia obowiązek wystawiania faktur w Krajowym Systemie e-Faktur obejmie ostatnią grupę przedsiębiorców, których wartość sprzedaży dokumentowana fakturami za okresy miesięczne nie przekracza 10 000 zł (brutto), oraz tych, którzy dotychczas wystawiali faktury przy użyciu kas rejestrujących." [From 1 January the KSeF duty covers the last group, whose monthly invoiced sales do not exceed PLN 10,000 gross, and those who issued invoices from cash registers.] For the precise test see art. 145m under PL-541.

### PL-568 · `pl-5` "Check invoices before sending them. Penalties for KSeF errors (art. 106ni) apply from 1 January 2027 under current law. A law deferring them to 1 January 2028 passed the Sejm on 6 November 2026 (Senate print no. 922); it is not yet in force." (deadline 2027-01-01)
- **Verdict: CONFIRMED** (substance S → O; Sejm date and print number stay S) · **URL:** VAT art. 106ni (current law); KPRM and MF-1116 (deferral, pending); ELI (not published) · **Type:** O / S · **Seen:** 30 Nov 2026
- **Quotes:** see PL-539 and PL-540.
- **Suggested check record:** keep the GV4-2 record and add `{ type: 'O', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', checked: '2026-11-30' }`. Re-check the Dz.U. before 31 Dec 2026: if the act is published, the sentence must change.

## 4. Legal rows (`src/legal.js` `pl.topics`), all currently "(Not yet checked)"

All quotes are from VAT (consolidated text Dz.U. 2026 poz. 1263), opened at https://eli.gov.pl/api/acts/DU/2026/1263/text.pdf, type O, seen 30 Nov 2026. Proposed rows follow the existing shape `{ art, url, checked: GV4-style date, checkType: 'O' }`, with `url: 'https://eli.gov.pl/eli/DU/2004/535'`.

### PL-872 · `pl.content`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 106e ust. 1"
- **Quote:** "Art. 106e. 1. Faktura powinna zawierać: 1) datę wystawienia; 2) kolejny numer nadany w ramach jednej lub więcej serii, który w sposób jednoznaczny identyfikuje fakturę; …" [An invoice must contain: 1) the issue date; 2) a sequential number that uniquely identifies the invoice; …]

### PL-873 · `pl.deadline`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 106i ust. 1 (by the 15th day of the month after the supply); a KSeF invoice counts as issued on the day it is sent (art. 106na ust. 1)"
- **Quote:** "Art. 106i. 1. Fakturę wystawia się niepóźniej niż 15. dnia miesiąca następującego po miesiącu, w którym dokonano dostawy towaru lub wykonano usługę, z zastrzeżeniem ust. 2‒9." [The invoice is issued no later than the 15th day of the month after the month of supply, subject to paras 2–9.] "Art. 106na. 1. Fakturę ustrukturyzowaną uznaje się za wystawioną w dniu jej przesłania do Krajowego Systemu e-Faktur." [A structured invoice counts as issued on the day it is sent to KSeF.]

### PL-874 · `pl.simplified`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 106e ust. 5 pkt 3 and ust. 6 (up to PLN 450 or EUR 100)"
- **Quote:** see PL-552.

### PL-875 · `pl.retention`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "arts. 112 and 112a (until the tax liability becomes time-barred)"
- **Quote:** "Art. 112. Podatnicy są obowiązani przechowywać ewidencje prowadzone dla celów rozliczania podatku oraz wszystkie dokumenty, w szczególności faktury, związane z tym rozliczaniem do czasu upływu terminu przedawnienia zobowiązania podatkowego" [Taxpayers must keep records and all documents, in particular invoices, until the tax liability becomes time-barred.] The limitation period itself is in the Tax Ordinance, which was not opened, so no number of years is proposed.

### PL-876 · `pl.einvoice`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "arts. 106ga (duty to issue structured invoices in KSeF, exclusions in ust. 2), 106gb (issue and receipt in KSeF; QR code in ust. 5) and 106na (date of issue and receipt); transitional arts. 145l–145n"
- **Quote:** "Art. 106ga. 1. Podatnicy są obowiązani wystawiać faktury ustrukturyzowane przy użyciu Krajowego Systemu e-Faktur." [Taxpayers must issue structured invoices using KSeF.] "Art. 106gb. 1. Faktura ustrukturyzowana jest wystawiana i otrzymywana przy użyciu Krajowego Systemu e-Faktur …" [A structured invoice is issued and received using KSeF …]

### PL-877 · `pl.reverse`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 17 ust. 1 pkt 4 and 5 and ust. 1a (buyer accounts for VAT when the supplier is not established in Poland); invoice wording 'odwrotne obciążenie' (art. 106e ust. 1 pkt 18); temporary domestic reverse charge for gas, electricity and emission allowances to 31 December 2026 (art. 145e)"
- **Quotes:** art. 17 ust. 1 pkt 4 lit. a: "usługodawcą jest podatnik nieposiadający siedziby działalności gospodarczej oraz stałego miejsca prowadzenia działalności gospodarczej na terytorium kraju" [the service provider is a taxpayer with no seat or fixed establishment in Poland]; art. 106e ust. 1 pkt 18: "w przypadku dostawy towarów lub wykonania usługi, dla których obowiązanym do rozliczenia podatku od wartości dodanej lub podatku o podobnym charakterze jest nabywca towaru lub usługi – wyrazy „odwrotne obciążenie”" [where the buyer must account for the VAT, the words "odwrotne obciążenie" (reverse charge)]; art. 145e ust. 1: "W okresie od dnia 1 kwietnia 2023 r. do dnia 31 grudnia 2026 r. w przypadku dostawy gazu w systemie gazowym, dostawy energii elektrycznej w systemie elektroenergetycznym i świadczenia usług w zakresie przenoszenia uprawnień do emisji gazów cieplarnianych … podatnikami są … nabywcą" [From 1 Apr 2023 to 31 Dec 2026, for gas, electricity and emission allowances, the buyer is the taxpayer.]
- **Note:** the pending deferral bill would extend art. 145e to 30 June 2030 (KPRM, O: "przedłużenie funkcjonowania mechanizmu odwrotnego obciążenia … do 30 czerwca 2030 r."). Not law yet.

### PL-878 · `pl.rates`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 41 ust. 1, 2 and 2a with art. 146ef ust. 1 (23%, 8% for Annex 3, 5% for Annex 10)"
- **Quotes:** art. 41 ust. 1: "Stawka podatku wynosi 22 %"; ust. 2: "Dla towarów i usług wymienionych w załączniku nr 3 do ustawy … stawka podatku wynosi 7 %"; ust. 2a: "Dla towarów i usług wymienionych w załączniku nr 10 do ustawy … stawka podatku wynosi 5 %"; art. 146ef ust. 1: "1) stawka podatku, o której mowa w art. 41 ust. 1 i 13 … wynosi 23 %; 2) stawka podatku, o której mowa w art. 41 ust. 2 … oraz tytule załącznika nr 3 do ustawy, wynosi 8 %" [The base rates in art. 41 are 22%, 7% and 5%; under art. 146ef, for as long as its conditions last, 22% reads 23% and 7% reads 8%.] No Monitor Polski notice ending the art. 146ef period was found in an ELI title search of MP (O, 30 Nov 2026).

### PL-879 · `pl.oss`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "Dział XII: rozdział 6a (union scheme, arts. 130a–130d), rozdział 7 (non-union scheme, from art. 131), rozdział 9 (import scheme, arts. 138a–138e)"
- **Quotes:** "Rozdział 6a Procedura unijna dotycząca niektórych dostaw towarów oraz świadczenia niektórych usług"; "Rozdział 7 Procedura nieunijna dotycząca niektórych usług"; "Rozdział 9 Szczególna procedura dotycząca sprzedaży na odległość towarów importowanych" [chapter titles: union procedure; non-union procedure; special procedure for distance sales of imported goods].

### PL-880 · `pl.smallbiz`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 113 ust. 1 (exemption up to PLN 240,000 of sales a year); art. 113a (cross-border SME scheme)"
- **Quote:** "Art. 113. 1. Zwalnia się od podatku sprzedaż dokonywaną przez podatnika posiadającego siedzibę działalności gospodarczej na terytorium kraju, u którego wartość sprzedaży, z wyłączeniem podatku, nie przekroczyła w poprzednim ani bieżącym roku podatkowym kwoty 240 000 zł." [Sales by a taxpayer established in Poland are exempt if sales excluding VAT did not exceed PLN 240,000 in the previous or the current year.]
- **Note:** from 1 Jan 2027 Dz.U. 2026 poz. 1270 adds art. 113 ust. 1a (A1270, O: "Do wartości sprzedaży, o której mowa w ust. 1, wlicza się również czynności, o których mowa w art. 13 ust. 3 …") [certain intra-EU transfers also count towards the limit].

### PL-881 · `pl.reporting`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 109 ust. 3b with art. 99 ust. 11c (monthly VAT records sent electronically with the return, JPK_VAT)"
- **Quote:** "3b. Podatnicy, o których mowa w art. 99 ust. 1, są obowiązani przesyłać, na zasadach określonych w art. 99 ust. 11c, za każdy miesiąc do urzędu skarbowego, za pomocą środków komunikacji elektronicznej, ewidencję, o której mowa w ust. 3, łącznie z deklaracją podatkową, w terminie do złożenia tej deklaracji." [Taxpayers must send the VAT records for each month electronically to the tax office together with the return, by the return deadline.] The name "JPK_VAT" is from the KSeF site (K-FAQ q. 23: "plików JPK_VAT z deklaracją"), not from the Act.

### PL-882 · `pl.penalties`
- **Verdict: CORRECTED** (new row) · **Proposed `art`:** "art. 106ni (KSeF penalties of up to 100% of the VAT on the invoice, or up to 18.7% of the total where no VAT is shown; in force from 1 January 2027; a bill would defer them to 1 January 2028); art. 106e ust. 12 (30% for a missing split-payment annotation)"
- **Quotes:** art. 106ni ust. 1: "naczelnik urzędu skarbowego nakłada, w drodze decyzji, na podatnika karę pieniężną w wysokości do 100 % kwoty podatku wykazanego na tej fakturze wystawionej poza Krajowym Systemem e-Faktur, a w przypadku faktury bez wykazanego podatku – karę pieniężną w wysokości do 18,7 % kwoty należności ogółem" [the tax office imposes a fine of up to 100% of the VAT shown on the invoice issued outside KSeF, or up to 18.7% of the total amount where no VAT is shown]; footnote: "Wejdzie w życie z dniem 1 stycznia 2027 r."; art. 106e ust. 12: "ustala dodatkowe zobowiązanie podatkowe w wysokości odpowiadającej 30 % kwoty podatku przypadającej na dostawę towarów lub świadczenie usług wymienionych w załączniku nr 15" [an additional tax liability of 30% of the VAT on Annex 15 supplies].

## 5. National fields, formats, channels and details

### PL-536 · `b2b.details[0]`
- **Current:** "The invoice is issued when KSeF accepts it and assigns its number."
- **Verdict: CORRECTED** (L → O) · **URL:** VAT art. 106na; K-FAQ · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement wording:** "An invoice sent online counts as issued on the day it is sent to KSeF and as received when KSeF assigns its number. Invoices issued in the offline modes count as issued on the date in field P_1 and must be sent to KSeF within the set time."
- **Quote (VAT art. 106na):** "1. Fakturę ustrukturyzowaną uznaje się za wystawioną w dniu jej przesłania do Krajowego Systemu e-Faktur. … 3. Faktura ustrukturyzowana jest uznana za otrzymaną przy użyciu Krajowego Systemu e-Faktur w dniu przydzielenia w tym systemie numeru identyfikującego tę fakturę." [A structured invoice counts as issued on the day it is sent to KSeF; it counts as received on the day KSeF assigns its number.]
- **Quote (K-FAQ):** "Faktury w ww. trzech trybach uznaje się za wystawione w dacie wskazanej przez podatnika w polu P_1 struktury logicznej FA." [Invoices in the three offline modes count as issued on the date in field P_1.]

### PL-537 · `b2b.details[1]`
- **Current:** "Covers invoices issued under Polish rules, including exports and intra-EU supplies. Foreign businesses without a fixed establishment in Poland are excluded."
- **Verdict: CORRECTED** (L → O; substance right, wording tightened) · **URL:** K-FAQ; VAT art. 106ga ust. 2 and 4 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement wording:** "Covers invoices issued under Polish VAT rules, including invoices to foreign customers. Businesses with no seat or fixed establishment in Poland, or whose Polish fixed establishment is not involved in the supply, are excluded but may use KSeF voluntarily."
- **Quote (K-FAQ):** "System jest przeznaczony do wystawiania faktur w rozumieniu polskich przepisów (w tym na rzecz zagranicznych kontrahentów)." [The system is for issuing invoices under Polish rules (including to foreign customers).]
- **Quote (VAT art. 106ga ust. 2):** "Obowiązek, o którym mowa w ust. 1, nie dotyczy wystawiania faktur: 1) przez podatnika nieposiadającego siedziby działalności gospodarczej ani stałego miejsca prowadzenia działalności gospodarczej na terytorium kraju; 2) przez podatnika nieposiadającego siedziby działalności gospodarczej na terytorium kraju, który posiada stałe miejsce prowadzenia działalności gospodarczej na terytorium kraju, przy czym to stałe miejsce prowadzenia działalności nie uczestniczy w dostawie towarów lub świadczeniu usług" [The duty does not apply to a taxpayer with no seat or fixed establishment in Poland, or to one whose Polish fixed establishment is not involved in the supply.] Ust. 4: "W przypadku, o którym mowa w ust. 2 pkt 1, 2 i 4, podatnicy mogą wystawiać faktury ustrukturyzowane." [In those cases they may issue structured invoices.]
- **Why corrected:** "exports and intra-EU supplies" is not stated in these words on the official pages; "invoices to foreign customers" is. The fixed-establishment carve-out has two limbs.

### PL-538 · `b2b.details[2]`
- **Current:** "An invoice shared outside KSeF must carry the KSeF QR code."
- **Verdict: CONFIRMED** (L → O) · **URL:** VAT art. 106gb ust. 5; K-QR · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (VAT art. 106gb ust. 5):** "Podatnik jest obowiązany do oznaczenia faktury ustrukturyzowanej kodem umożliwiającym dostęp do tej faktury w Krajowym Systemie e-Faktur oraz umożliwiającym weryfikację danych zawartych na tej fakturze, w przypadku: 1) udostępnienia jej nabywcy, o którym mowa w ust. 4, w sposób inny niż przy użyciu Krajowego Systemu e-Faktur, lub 2) użycia tej faktury poza Krajowym Systemem e-Faktur." [The taxpayer must mark the structured invoice with a code giving access to it in KSeF and allowing verification when it is made available to the buyer outside KSeF or used outside KSeF.]
- **Quote (K-QR):** "Na fakturze wystawianej w trybie online … znajdzie się jeden kod QR … z oznaczeniem numeru KSeF faktury." [An online invoice carries one QR code with the KSeF number.]

### PL-543 · `b2b.formats` "FA(3) structured invoice"
- **Verdict: CONFIRMED** (L → O) · **URL:** K-FA · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Od 1 lutego 2026 r. obowiązującym wzorem faktury ustrukturyzowanej jest struktura logiczna FA(3)." [From 1 Feb 2026 the applicable structured-invoice template is the FA(3) logical structure.]

### PL-544 · `b2b.channel` "KSeF (National e-Invoicing System)"
- **Verdict: CONFIRMED** (L → O) · **URL:** VAT art. 106ga ust. 1; K-PP · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Podatnicy są obowiązani wystawiać faktury ustrukturyzowane przy użyciu Krajowego Systemu e-Faktur." [Taxpayers must issue structured invoices using the National e-Invoice System.] (Krajowy System e-Faktur = KSeF; the page title reads "KSeF (Krajowy System e-Faktur)".)

### PL-546 · `b2c.details[0]`
- **Current:** "Retail sales are recorded on a fiscal cash register; an invoice is issued on request."
- **Verdict: CONFIRMED** (L → O) · **URL:** VAT arts. 111 ust. 1 and 106b ust. 3 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (art. 111 ust. 1):** "Podatnicy dokonujący sprzedaży na rzecz osób fizycznych nieprowadzących działalności gospodarczej oraz rolników ryczałtowych są obowiązani prowadzić ewidencję sprzedaży przy zastosowaniu kas rejestrujących." [Taxpayers selling to private individuals and flat-rate farmers must record the sales on cash registers.]
- **Quote (art. 106b ust. 3):** "Na żądanie nabywcy towaru lub usługi podatnik jest obowiązany wystawić fakturę dokumentującą" [At the buyer's request, the taxpayer must issue an invoice documenting …]
- Note: art. 111 contains exemptions set by regulation (not checked); "retail sales" is a fair summary.

### PL-547 · `b2c.formats` "FA(3) (optional)" and PL-548 · `b2c.channel` "KSeF (optional)"
- **Verdict: CONFIRMED** (both L → O) · **URL:** K-KON; K-PP; VAT art. 106ga ust. 2 pkt 4 and ust. 4 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-KON):** "Zarówno przed 1 lutego 2026 r. jak i po tej dacie wystawianie faktur B2C (na rzecz osób prywatnych – konsumentów) w KSeF jest dobrowolne." [Before and after 1 Feb 2026 issuing B2C invoices in KSeF is voluntary.]
- **Quote (K-PP):** "Faktury na rzecz osób fizycznych nieprowadzących działalności gospodarczej mogą być wystawiane w KSeF dobrowolnie." [Invoices to private individuals may be issued in KSeF voluntarily.] A voluntary KSeF invoice must use FA(3) (K-FA: "do wszystkich wystawianych faktur ustrukturyzowanych jest stosowana wyłącznie struktura logiczna FA(3)" [only FA(3) is used for all structured invoices]).
- This also clears the "optional" wording that GV4-1 row 34 left NOT FOUND on the EC page.

### PL-550 · `b2g.formats` "FA(3) structured invoice"
- **Verdict: CORRECTED** (L → O) · **URL:** VAT art. 106gb ust. 7; K-ZK · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** `formats: ['FA(3) structured invoice', 'EN 16931 e-invoice sent through PEF or Peppol (forwarded to KSeF)']`
- **Quote (art. 106gb ust. 7):** "Ustrukturyzowaną fakturę elektroniczną, o której mowa w ustawie z dnia 9 listopada 2018 r. o elektronicznym fakturowaniu w zamówieniach publicznych … przesłaną przy użyciu platformy … lub systemu teleinformatycznego obsługiwanego przez OpenPEPPOL …, spełniającą wymagania określone w normie europejskiej …, po przesłaniu do Krajowego Systemu e-Faktur i przydzieleniu numeru identyfikującego fakturę w Krajowym Systemie e-Faktur, uznaje się za fakturę ustrukturyzowaną." [A structured e-invoice under the 2018 public procurement e-invoicing act, sent via the platform or OpenPEPPOL and meeting the European standard, counts as a structured invoice once sent to KSeF and numbered.]

### PL-551 · `b2g.channel` "KSeF"
- **Verdict: CORRECTED** (L → O) · **URL:** K-ZK; EC · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "KSeF; invoices sent through the public procurement platform PEF are forwarded to KSeF"
- **Quote (K-ZK):** "Faktury w relacji B2G (Business to Government) wystawione w PEF, po przesłaniu do KSeF oraz po nadaniu im numeru KSeF, są udostępniane kontrahentowi i uznane za fakturę ustrukturyzowaną" [B2G invoices issued in PEF, once sent to KSeF and given a KSeF number, are made available to the counterparty and count as structured invoices.]
- **Quote (EC):** "Businesses use KSeF for B2B eInvoices, while B2G transactions can be processed through either KSeF or PEF."

### PL-558 · `national[0]` KSeF number and QR code
- **Current:** "KSeF number and QR code (KSeF; KSeF): Assigned by the system on acceptance; the QR code is needed on any copy shared outside KSeF."
- **Verdict: CONFIRMED** (L → O) · **URL:** K-NR; VAT art. 106gb ust. 5 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (K-NR):** "Numer KSeF to unikalny numer, który identyfikuje fakturę w Krajowym Systemie e-Faktur (KSeF). Jest nadawany automatycznie przez system po wysłaniu e-faktury i jej przyjęciu do tego systemu. Numer ten zwracany jest w UPO (Urzędowym Poświadczeniu Odbioru) i sam w sobie nie stanowi elementu pliku xml." [The KSeF number uniquely identifies the invoice; the system assigns it automatically after the e-invoice is sent and accepted; it is returned in the UPO and is not part of the XML file.] QR: see PL-538.
- Optional note for the guide: the KSeF number is not an element of the invoice XML.

### PL-559 · `national[1]` split payment annotation
- **Current:** "Split payment annotation, where it applies (FA(3) P_18A; Polish VAT Act): Only for Annex 15 goods and services above PLN 15,000."
- **Verdict: CORRECTED** (L → O; field and threshold confirmed, conditions completed) · **URL:** VAT art. 106e ust. 1 pkt 18a; K-BR; A1270 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** `basis: 'Polish VAT Act, art. 106e ust. 1 pkt 18a'`, `note: 'Only on invoices above PLN 15,000 in total (gross) to a taxable buyer that cover Annex 15 goods or services. Annex 15 is replaced from 1 January 2027 (Dz.U. 2026 poz. 1270).'`
- **Quote (VAT):** "18a) w przypadku faktur, w których kwota należności ogółem przekracza kwotę 15 000 zł lub jej równowartość wyrażoną w walucie obcej, obejmujących dokonaną na rzecz podatnika dostawę towarów lub świadczenie usług, o których mowa w załączniku nr 15 do ustawy – wyrazy „mechanizm podzielonej płatności”" [On invoices whose total exceeds PLN 15,000, covering Annex 15 supplies to a taxpayer, the words "mechanizm podzielonej płatności".]
- **Quote (K-BR):** "P_18A Adnotacja „mechanizm podzielonej płatności”" [P_18A: the "split payment mechanism" annotation.]
- **Quote (A1270):** "38) załącznik nr 15 do ustawy otrzymuje brzmienie określone w załączniku nr 1 do niniejszej ustawy" [Annex 15 is replaced by Annex 1 to this act]; "Art. 9. Ustawa wchodzi w życie z dniem 1 stycznia 2027 r., z wyjątkiem: …" [in force 1 Jan 2027, with exceptions that do not include point 38].

## 6. Sources

### PL-560 · `sources[0]` Podstawy prawne oraz kluczowe terminy (KSeF, MF)
- **Verdict: CONFIRMED** (S → O) · **URL:** K-PP (HTTP 200) · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** page title "Podstawy prawne oraz kluczowe terminy"; "Opublikowano: 30.06.2025 Zmodyfikowano: 29.05.2026" [published 30.06.2025, modified 29.05.2026]. Content quoted under PL-767.

### PL-561 · `sources[1]` eInvoicing in Poland (European Commission)
- **Verdict: CONFIRMED** (S → O) · **URL:** EC (HTTP 200) · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; "B2B mandate: Poland began implementing business-to-business (B2B) eInvoicing mandatory from 1 February 2026." (The summary table's outdated "B2B … NO" noted in GV4-1 was not re-checked.)

### PL-562 · `sources[2]` KPMG Poland: extension of the deferral of KSeF penalties until the end of 2027
- **Verdict: CORRECTED** (vendor page, lead only; not opened) · **Replacement (official, O):** `{ title: 'Przedłużenie odroczenia kar za błędy w stosowaniu KSeF do końca 2027 r. (Ministerstwo Finansów, 16 September 2026)', url: 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', type: 'O' }`
- **Quote:** see PL-557. · **Seen:** 30 Nov 2026

### PL-563 · `sources[3]` Taxually: e-invoicing deadlines 2027
- **Verdict: CORRECTED** (vendor page, lead only; not opened) · **Replacement (official, O):** `{ title: 'Ostatni etap wdrożenia KSeF: zmiany od 1 stycznia 2027 r. (Ministerstwo Finansów, 16 November 2026)', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', type: 'O' }`
- **Quote:** see PL-555. · **Seen:** 30 Nov 2026
- Optional third official source: KPRM (draft UD477, adopted 20 Oct 2026).

## 7. Product rates (`src/products.js` CELLS, PL column), all currently "not yet source-checked"

All from VAT (Dz.U. 2026 poz. 1263), type O, seen 30 Nov 2026. Annex 3 is titled "7 %" and Annex 10 "5 %"; art. 146ef ust. 1 pkt 2 makes the Annex 3 rate 8% (quoted under PL-878). Proposed cells use the existing constants in products.js.

| id | Key | Verdict | Proposed cell | Quote (Polish) [gloss] |
|---|---|---|---|---|
| PL-1375 | `food.PL` | CORRECTED | `{ rate: null, basis: '', note: 'Most basic foods (Annex 10 items 1–18: e.g. meat, dairy, vegetables, fruit, cereals, bakery products) are taxed at 5%. Some others (Annex 3 items 1–6: e.g. sugar and confectionery, sauces, other food preparations) are taxed at 8%, and the rest at 23%. The item decides.' }` | Annex 10: "WYKAZ TOWARÓW I USŁUG OPODATKOWANYCH STAWKĄ PODATKU W WYSOKOŚCI 5 % … Towary spożywcze 1 02 Mięso i podroby jadalne … 3 04 Produkty mleczarskie; jaja ptasie; miód naturalny … 5 07 Warzywa … 6 08 Owoce i orzechy jadalne … 12 19 Przetwory ze zbóż, mąki, skrobi lub mleka; pieczywa cukiernicze" [5% list, foodstuffs: meat; dairy, eggs, honey; vegetables; fruit and nuts; cereal preparations and bakery]. Annex 3: "Towary spożywcze 1 ex 09 Kawa, herbata … 2 ex 17 Cukry i wyroby cukiernicze … 4 2103 Sosy … 5 ex 2106 Przetwory spożywcze, gdzie indziej niewymienione" [Annex 3 foodstuffs: coffee/tea (with exclusions), sugars and confectionery, sauces, other food preparations]. |
| PL-1376 | `restaurant.PL` | CORRECTED | `{ rate: 8, basis: REDUCED, note: 'Drinks not listed in Annex 3 or 10, unprocessed goods, and meals containing excluded items (e.g. lobster, caviar) are taxed at their own rate.' }` | Art. 41 ust. 12f: "Stawkę podatku, o której mowa w ust. 2, stosuje się do dostawy towarów i świadczenia usług klasyfikowanych według Polskiej Klasyfikacji Wyrobów i Usług w grupowaniu usługi związane z wyżywieniem (PKWiU 56), z wyłączeniem sprzedaży w zakresie: 1) napojów innych niż wymienione w załączniku nr 3 lub załączniku nr 10 … 2) towarów nieprzetworzonych przez podatnika … 3) posiłków, których składnikiem są towary wskazane jako wyłączone z grupowań wymienionych w poz. 2 i 11 załącznika nr 10" [The art. 41(2) rate (8% under art. 146ef) applies to catering services (PKWiU 56), except drinks not in Annex 3/10, goods not processed by the taxpayer, and meals containing goods excluded from Annex 10 items 2 and 11.] |
| PL-1377 | `books.PL` | CORRECTED | `{ rate: 5, basis: REDUCED, note: 'Printed and electronic books are taxed at 5%. Newspapers and periodicals are taxed at 8%, except regional or local ones (5%).' }` | Annex 10 poz. 19: "1) ex 4901 Książki, broszury, ulotki i podobne materiały, drukowane … – z wyłączeniem ulotek, 2) ex 4902 Gazety, dzienniki i czasopisma … – wyłącznie czasopisma regionalne lub lokalne" [5%: printed books and brochures (not leaflets); only regional or local newspapers]; poz. 24: "Dostarczanie drogą elektroniczną publikacji objętych poz. 19" [electronic supply of the publications in item 19, with exclusions for mainly video/music content]. Annex 3 poz. 17: "1) ex 4902 Gazety, dzienniki i czasopisma … – z wyłączeniem czasopism regionalnych lub lokalnych" [8%: newspapers and periodicals other than regional or local]. |
| PL-1378 | `medicines.PL` | CORRECTED | `{ rate: 8, basis: REDUCED, note: 'Applies to medicinal products authorised in Poland or by the EU.' }` | Annex 3 poz. 14: "Produkty lecznicze dopuszczone do obrotu na terytorium Rzeczypospolitej Polskiej zgodnie z przepisami ustawy z dnia 6 września 2001 r. – Prawo farmaceutyczne … oraz te, które uzyskały pozwolenie wydane przez Radę Unii Europejskiej lub Komisję Europejską" [Medicinal products authorised under the Pharmaceutical Law or by the EU Council or Commission.] |
| PL-1379 | `air.PL` | CORRECTED | `{ rate: null, basis: '', note: 'Domestic air passenger transport is taxed at 8%. Flights to or from a place outside Poland are international transport, taxed at 0%.' }` | Annex 3 poz. 45: "51.10.1 Transport lotniczy pasażerski" [air passenger transport, 8%]. Art. 83 ust. 1 pkt 23: "Stawkę podatku w wysokości 0 % stosuje się do: … 23) usług transportu międzynarodowego"; ust. 3 pkt 2: "przewóz lub inny sposób przemieszczania osób środkami transportu morskiego, lotniczego i kolejowego: a) z miejsca wyjazdu na terytorium kraju do miejsca przyjazdu poza terytorium kraju, b) z miejsca wyjazdu poza terytorium kraju do miejsca przyjazdu na terytorium kraju" [0% for international transport, which includes carrying passengers by sea, air or rail from Poland to abroad or from abroad to Poland.] |
| PL-1380 | `transport.PL` | CORRECTED | `{ rate: 8, basis: REDUCED, note: 'Covers rail, urban and suburban, taxi, other land, sea and inland water passenger transport. International carriage of passengers by sea, air or rail is taxed at 0%.' }` | Annex 3: "38 49.10 Transport kolejowy pasażerski międzymiastowy; 39 49.31 Transport lądowy pasażerski, miejski i podmiejski; 40 49.32 Usługi taksówek; 41 49.39 Pozostały transport lądowy pasażerski, gdzie indziej niesklasyfikowany; 42 50.10.1 Transport morski i przybrzeżny pasażerski …; 43 50.30.1 Transport wodny śródlądowy pasażerski" [8%: intercity rail, urban and suburban land, taxis, other land, sea and coastal, inland water passenger transport]. 0%: art. 83 as in PL-1379. |
| PL-1381 | `accommodation.PL` | CORRECTED | `{ rate: 8, basis: REDUCED }` | Annex 3 poz. 47: "55 Usługi związane z zakwaterowaniem" [accommodation services, PKWiU 55]. |
| PL-1382 | `culture.PL` | CORRECTED | `{ rate: 8, basis: REDUCED, note: 'Admission only. Some cultural services are exempt.' }` | Annex 3 poz. 64: "Usługi kulturalne i rozrywkowe – wyłącznie w zakresie wstępu: 1) na widowiska artystyczne, włączając przedstawienia cyrkowe, 2) do obiektów kulturalnych"; poz. 66: "Usługi bibliotek, archiwów, muzeów oraz pozostałe usługi w zakresie kultury – wyłącznie w zakresie wstępu" [admission to artistic performances, cultural venues, libraries, archives and museums]. Annex 3 explanatory note 1: "Wykaz nie ma zastosowania do towarów i usług zwolnionych od podatku" [the list does not apply to exempt supplies]. The note "Some cultural services are exempt" rests only on this explanatory note; the exemption article itself was not opened. Drop the second sentence if a verifier wants an article. |

---

## 8. Blocked hosts (not worked around)

| Host | What happened (30 Nov 2026) |
|---|---|
| www.senat.gov.pl | HTTP 403 with a "Just a moment..." challenge page (home page and the print 922 PDF). Not opened. |
| www.sejm.gov.pl | HTTP 302 redirecting to itself (cookie check). Not followed. |
| isap.sejm.gov.pl | Home page 200, but DocDetails pages return a 302 to themselves (cookie check) and ByYear returns 403. Not used; eli.gov.pl gave the same data. |
| www.podatki.gov.pl (English rates page) | Incapsula bot-check page. Not opened. |
| api.sejm.gov.pl | No connection (000). |
| eur-lex.europa.eu | 202 empty response (bot challenge). Not needed for PL items. |
| dziennikustaw.gov.pl | 302 / 404 for the paths tried; ELI (eli.gov.pl) used instead. |
| Reachable and used | ksef.podatki.gov.pl, eli.gov.pl (pages, API and PDFs), www.gov.pl (MF and KPRM), ec.europa.eu. |

## 9. Items still open

1. **Sejm vote date (6 Nov 2026) and Senate print 922** (PL-540, PL-556, PL-568): only the earlier S extract. Both parliament hosts are bot-checked. The official MF page of 16.11.2026 says only "Procedowana w Sejmie ustawa" [the act being processed in the Sejm].
2. **Senate adoption (reported 26 Nov 2026), presidential signature and Dz.U. publication of the penalty deferral:** not found on any official page. Dz.U. checked to poz. 1570 (27 Nov 2026). Re-check eli.gov.pl before 31 Dec 2026. If published, PL-539, PL-540, PL-556, PL-568, legal row `pl.penalties` and the change log must change.
3. **Retention period in years** (PL-875): art. 112 refers to the limitation period in the Tax Ordinance, which was not opened. No number of years is proposed.
4. **Dz.U. 2026 poz. 1509** (Act of 22 Oct 2026, in force 1 Jan 2027, amends the VAT Act and the Fiscal Penal Code): only its first lines were read. It was not checked for effects on the rows above beyond the scan for arts. 106e, 106i, 106ni, 112, 113 and KSeF (which found only one new paragraph excluding taxpayers under the art. 113 and 113a exemptions from some provision; which article it amends was not read).
5. **Art. 146ef period (23%/8%)**: no Monitor Polski notice ending it was found through an ELI title search. The search was by title only.
