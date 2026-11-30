# PL Poland: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for PL. Input: `docs/country-verify/pl-research.md` (53 items), the PL items in `docs/verification-ledger.json` and the current text in `src/others.js`, `src/checklists.js`, `src/timeline.js`, `src/legal.js` and `src/products.js`. All checks were made on **30 November 2026**.

**Method.** I re-opened every source myself with curl's default user-agent and did not reuse the researcher's quotes. PDFs were converted with `pdftotext`. Type **O** = a page I opened myself. No bot check was worked around: www.senat.gov.pl returned 403 "Just a moment..." and podatki.gov.pl returned an Incapsula page, so I opened neither. No personal data was sent. I did not edit any code, data or tests.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| K-PP | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/ | 200; "Zmodyfikowano: 29.05.2026" |
| K-ZK | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/ | 200 |
| K-ET | https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/ | 200 |
| K-FAQ | https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/ | 200; "Zmodyfikowano: 10.11.2026" |
| K-ZOP | https://ksef.podatki.gov.pl/ksef-news/zasady-obowiazywania-ksef-i-przepisy-prawne/ | 200 (new source, not used by the researcher) |
| K-10 | https://ksef.podatki.gov.pl/ponizej-10-000-zl/ | 200 |
| K-KON | https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/ | 200 |
| K-QR | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/kody-weryfikujace-qr/ | 200 |
| K-NR | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/numer-ksef-i-zbiorczy-identyfikator/ | 200 |
| K-FA | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/ | 200 |
| K-BR | https://ksef.podatki.gov.pl/media/nuclnu0w/broszura-informacyjna-dotyczaca-struktury-logicznej-fa-3.pdf | 200 (PDF) |
| VAT | https://eli.gov.pl/api/acts/DU/2026/1263/text.pdf | 200; consolidated VAT Act, Dz.U. 2026 poz. 1263 |
| ELI-A | https://eli.gov.pl/eli/DU/2004/535 (and the API record https://eli.gov.pl/api/acts/DU/2004/535) | 200 on the second try (the first try returned 500 "instance unavailable") |
| ELI-26 | https://eli.gov.pl/api/acts/DU/2026, plus https://eli.gov.pl/api/acts/DU/2026/1566 to /1570; /1571 to /1600 return 404 | 200 |
| A1270 / A1446 / A1509 | https://eli.gov.pl/api/acts/DU/2026/1270/text.pdf, …/1446/text.pdf, …/1509/text.pdf | 200 |
| ROZP | https://eli.gov.pl/api/acts/DU/2023/2670/text.pdf and the 2026 amending regulations poz. 417, 418, 573, 642, 699, 771, 1095, 1288 | 200 |
| MP | https://eli.gov.pl/api/acts/search?publisher=MP&year=2026&title=… (title searches "stawek", "towarów i usług", "końca okresu") | 200 |
| MF-0916 | https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r | 200; dated 16.09.2026 |
| MF-1020 | https://www.gov.pl/web/finanse/rada-ministrow-za-odroczeniem-kar-za-bledy-w-ksef-i-przedluzeniem-odwrotnego-obciazenia-vat | 200; dated 20.10.2026 |
| MF-1116 | https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r | 200; dated 16.11.2026 |
| MF-NEWS | https://www.gov.pl/web/finanse/wiadomosci?page=1..4&size=10 | 200; news to 27.11.2026 |
| KPRM | https://www.gov.pl/web/premier/projekt-ustawy-o-zmianie-ustawy-o-podatku-od-towarow-i-uslug-oraz-ustawy-o-zmianie-ustawy-o-podatku-od-towarow-i-uslug-oraz-niektorych-innych-ustaw | 200; draft UD477 |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108896/eInvoicing+in+Poland | 200; "last updated by Karen GRAY on Oct 19, 2026" |

## Focus checks (answers first)

1. **KSeF penalties and the deferral bill.**
   - **Current law:** the penalties apply from 1 January 2027 (O).
     - VAT, footnote 23 to art. 106ni: "Dodany przez art. 1 pkt 24 ustawy, o której mowa w odnośniku 21. Wejdzie w życie z dniem 1 stycznia 2027 r." [inserted by the 2023 amending act; enters into force on 1 Jan 2027].
     - VAT, the notice's list of provisions not yet in force: "art. 1 pkt 24 w zakresie art. 106ni ust. 1–3 i 5–7 i pkt 30, które wchodzą w życie z dniem 1 stycznia 2027 r." [art. 106ni(1)–(3) and (5)–(7) enter into force on 1 Jan 2027].
     - K-ZOP: "Kary te będą stosowane dopiero od 1 stycznia 2027 r." [The penalties apply only from 1 Jan 2027.] and "Nie będą więc nakładane kary ze niedopełnienie obowiązków KSeF w okresie 1.02.2026 r. do 31.12.2026 r." [No penalties are imposed for the period 1.02.2026 to 31.12.2026.]
   - **The deferral bill:** it is government policy and is before parliament (O).
     - MF-0916: "Proponowane wydłużenie okresu odroczenia kar wymaga zmian ustawowych." [The extension requires a change in the law.]
     - KPRM: "Rada Ministrów przyjęła 20 października 2026 r." [adopted by the Council of Ministers on 20 Oct 2026] and "dopiero od dnia 1 stycznia 2028 r. będą miały zastosowanie przepisy w zakresie kar pieniężnych, określone w art. 106ni ust. 1–3 i 5–7" [the art. 106ni penalties would apply only from 1 Jan 2028].
     - MF-1020: "Nowe przepisy mają wejść w życie 31 grudnia 2026 r." [The new provisions are to enter into force on 31 Dec 2026.]
     - MF-1116 (16.11.2026): "Procedowana w Sejmie ustawa przewiduje przedłużenie odroczenia kar pieniężnych … do końca 2027 r." [The act being processed in the Sejm extends the penalty deferral to the end of 2027.]
   - **It is not law yet (O).**
     - ELI-26 runs to poz. 1570 (promulgated 27.11.2026), and poz. 1571 returns 404.
     - The only 2026 Dz.U. acts that amend the VAT Act are poz. 1270, 1446 and 1509. None of them defers art. 106ni.
     - MF-NEWS has no item after 16.11.2026 about the Senate or the President.
   - **Keep "not yet in force".**
   - The Sejm vote date (6 Nov 2026) and the Senate print number (922) remain S. senat.gov.pl is bot-checked. A web search (S) shows the print 922 PDF as a result, but its summary is not a verbatim extract, so I do not clear these two facts again. The existing GV4-2 S record for pl-5 stays.
2. **Main act citation.** It is now **Dz.U. 2026 poz. 1263**, with amendments **poz. 1270, 1446 and 1509** (O).
   - ELI-A: "posiada tekst jednolity. Poniżej wyświetlana jest treść obwieszczenia o tekście jednolitym - Dz.U. 2026 poz. 1263" [has a consolidated text; shown below is the notice of the consolidated text, Dz.U. 2026 poz. 1263].
   - The API record lists "Inf. o tekście jednolitym ['DU/2026/1263', 'DU/2025/775', …]" [consolidated-text notices] and "Akty zmieniające" [amending acts] including DU/2026/1270, 1446, 1509 (and 507, 846, 1556).
   - VAT notice: "jednolity tekst ustawy … (Dz. U. z 2025 r. poz. 775), z uwzględnieniem stanu prawnego na dzień 26 sierpnia 2026 r." [consolidated text of the Act (previously Dz.U. 2025 poz. 775), reflecting the law as at 26 Aug 2026].
3. **Art. 145m: the PLN 10,000 rule is a monthly total (O).** The test is the monthly total of the invoices issued outside KSeF, and the right is lost from the invoice that crosses the limit. VAT art. 145m: "ust. 1 … jeżeli łączna wartość sprzedaży wraz z kwotą podatku u tych podatników udokumentowana tymi fakturami wystawionymi w danym miesiącu jest mniejsza lub równa 10 000 zł. 2. Podatnik … traci prawo … począwszy od faktury, którą przekroczono wartość, o której mowa w ust. 1." [paper or electronic invoices are allowed if the sales including VAT documented by those invoices issued in the month total PLN 10,000 or less; the right is lost from the invoice that crosses that value.] Also K-10: "Fakt nieprzekroczenia limitu w trzecim miesiącu pozostaje już bez znaczenia." [Staying under the limit in the third month no longer matters.]
4. **Art. 106na: issue and receipt dates (O).** "1. Fakturę ustrukturyzowaną uznaje się za wystawioną w dniu jej przesłania do Krajowego Systemu e-Faktur. … 3. Faktura ustrukturyzowana jest uznana za otrzymaną … w dniu przydzielenia w tym systemie numeru identyfikującego tę fakturę." [A structured invoice counts as issued on the day it is sent to KSeF, and as received on the day KSeF assigns its number.] Ust. 4 is an exception: an invoice made available outside KSeF to a buyer under art. 106gb ust. 4 counts as received when the buyer actually receives it.
5. **Art. 106gb ust. 7: PEF and Peppol invoices (O).** An EN 16931 e-invoice sent through the PEF platform or "systemu teleinformatycznego obsługiwanego przez OpenPEPPOL" [a system run by OpenPEPPOL] counts as a structured invoice "po przesłaniu do Krajowego Systemu e-Faktur i przydzieleniu numeru" [once sent to KSeF and numbered]. K-ZK says the same.
6. **Split payment (O).** Art. 106e ust. 1 pkt 18a applies to invoices above PLN 15,000 "obejmujących dokonaną na rzecz podatnika dostawę towarów lub świadczenie usług, o których mowa w załączniku nr 15" [covering Annex 15 supplies made to a taxpayer], so the buyer must be a taxpayer. A1270 art. 1 pkt 38: "załącznik nr 15 do ustawy otrzymuje brzmienie określone w załączniku nr 1 do niniejszej ustawy" [Annex 15 is replaced by Annex 1 to this act]. A1270 art. 9: in force "z dniem 1 stycznia 2027 r." [on 1 Jan 2027]. Pkt 38 is not among the exceptions (13 lit. b, 36 lit. a, 27, 1, 33 lit. b, 34 lit. b). The new Annex 1 is titled "WYKAZ TOWARÓW I USŁUG, O KTÓRYCH MOWA W ART. 105A UST. 1 PKT 1, ART. 106E UST. 1 PKT 18A …" [list of goods and services referred to in art. 105a(1)(1), art. 106e(1)(18a) …].
7. **Legal rows and product cells.** All 11 legal rows and all 8 product cells clear. Two need corrections to the researcher's text:
   - `pl.oss`: chapter 9 runs from art. 138a to art. 138h, not to 138e. Chapter 10 begins at art. 138i.
   - `food.PL`: Annex 3 item 2 excludes CN 1704 sugar confectionery without cocoa, so "sugar and confectionery … 8%" is too broad.
   - I also checked the reduced-rate regulation (Dz.U. 2023 poz. 2670 and its 2026 amendments). The 2026 changes cover only motor fuels (§ 11a to § 11c, latest to 31 Dec 2026). § 9 (0% for some medicines bought with public-collection funds) is too narrow to change the medicines cell.
8. **Vendor sources.** KPMG and Taxually are replaced with the Finance Ministry pages MF-0916 and MF-1116 (both O).

---

## Results by target file and object

`CHECKED = '2026-11-30'` below. Record shape for `src/verified.js`: `{ type, url, checked, ref }`.

### A. `src/others.js` → `PL` profile

| Row | Ledger | Key | Verdict | Paste-ready text / note | Record (type, url, ref) |
|---|---|---|---|---|---|
| 1 | PL-535 | `b2b.status` (+ headline) | **CLEARED** | Text unchanged. K-ZK: "1 lutego 2026 r. dla podatników, u których wartość sprzedaży (wraz z kwotą podatku) przekroczyła w 2024 r. 200 mln zł, 1 kwietnia 2026 r. dla pozostałych podatników …" [1 Feb 2026 for taxpayers whose 2024 sales incl. VAT exceeded PLN 200m; 1 Apr 2026 for the other taxpayers …]; K-ET: "1 stycznia 2027 r. KSeF obowiązkowy dla wszystkich" [1 Jan 2027: KSeF mandatory for all]. | O, K-ZK url, CV-PL row 1 |
| 2 | PL-536 | `b2b.details[0]` | **CLEARED WITH EDIT** | `'An invoice sent online counts as issued on the day it is sent to KSeF and as received when KSeF assigns its number. Invoices issued in the offline modes count as issued on the date in field P_1 and must be sent to KSeF within the set time.'` Sources: art. 106na ust. 1 and 3 (above); K-FAQ: "Faktury w ww. trzech trybach uznaje się za wystawione w dacie wskazanej przez podatnika w polu P_1 struktury logicznej FA." [Invoices in the three modes count as issued on the date in field P_1.] | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 2 (art. 106na) |
| 3 | PL-537 | `b2b.details[1]` | **CLEARED WITH EDIT** | `'Covers invoices issued under Polish VAT rules, including invoices to foreign customers. Businesses with no seat or fixed establishment in Poland, or whose Polish fixed establishment is not involved in the supply, are excluded but may use KSeF voluntarily.'` Sources: K-FAQ "System jest przeznaczony do wystawiania faktur w rozumieniu polskich przepisów (w tym na rzecz zagranicznych kontrahentów)." [The system is for invoices under Polish rules, including to foreign customers.]; art. 106ga ust. 2 pkt 1–2 and ust. 4 "podatnicy mogą wystawiać faktury ustrukturyzowane" [taxpayers may issue structured invoices]. | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 3 (art. 106ga ust. 2, 4) |
| 4 | PL-538 | `b2b.details[2]` | **CLEARED** | Art. 106gb ust. 5: the code is required on "udostępnienia jej nabywcy … w sposób inny niż przy użyciu Krajowego Systemu e-Faktur, lub 2) użycia tej faktury poza Krajowym Systemem e-Faktur" [making it available to the buyer other than through KSeF, or using it outside KSeF]. | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 4 (art. 106gb ust. 5) |
| 5 | PL-539 | `b2b.details[3]` | **CLEARED** | Current law. See focus check 1 (footnote 23, K-ZOP). | O, https://ksef.podatki.gov.pl/ksef-news/zasady-obowiazywania-ksef-i-przepisy-prawne/, CV-PL row 5 |
| 6 | PL-540 | `b2b.details[4]` | **CLEARED** (substance O; "6 November 2026" and "Senate print 922" stay S) | Text unchanged; keep "The Senate and the President must still act". Re-check https://eli.gov.pl/api/acts/DU/2026 before 31 Dec 2026. | O, https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r, CV-PL row 6 (substance; Sejm date and print no. S, GV1-3) |
| 7 | PL-541 | `b2b.details[5]` | **CLEARED WITH EDIT** | `'From 1 February 2026 every taxpayer must be able to receive invoices in KSeF. Taxpayers whose 2024 sales exceeded PLN 200 million including VAT issue in KSeF from 1 February 2026, and other taxpayers from 1 April 2026. Until 31 December 2026 a taxpayer may still issue paper or electronic invoices outside KSeF as long as the invoices issued that way in a month total PLN 10,000 or less including VAT; from the invoice that crosses this amount, KSeF must be used. This exception ends on 1 January 2027.'` Sources: K-ZK "Otrzymywanie faktur przy użyciu KSeF będzie obowiązkowe już od 1 lutego 2026 r." [Receiving invoices through KSeF is mandatory from 1 Feb 2026.]; art. 145l, 145m (focus check 3). | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 7 (arts. 145l, 145m; K-ZK) |
| 8 | PL-542 | `b2b.details[6]` | **CLEARED** | Art. 145n ust. 1: "W okresie od dnia 1 lutego 2026 r. do dnia 31 grudnia 2026 r. … 1) faktury elektroniczne lub faktury w postaci papierowej przy zastosowaniu kas rejestrujących" [From 1 Feb to 31 Dec 2026, electronic or paper invoices from cash registers]; K-FAQ: "Od 2027 r. … będzie musiała ona zostać wystawiona w KSeF, jeśli dotyczy sprzedaży na rzecz podatnika." [From 2027 it must be issued in KSeF if the sale is to a taxpayer.] | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 8 (art. 145n) |
| 9 | PL-543 | `b2b.formats` | **CLEARED** | K-FA: "Od 1 lutego 2026 r. obowiązującym wzorem faktury ustrukturyzowanej jest struktura logiczna FA(3)." [From 1 Feb 2026 the structured-invoice template is FA(3).] | O, K-FA url, CV-PL row 9 |
| 10 | PL-544 | `b2b.channel` | **CLEARED** | Art. 106ga ust. 1: "Podatnicy są obowiązani wystawiać faktury ustrukturyzowane przy użyciu Krajowego Systemu e-Faktur." [Taxpayers must issue structured invoices using KSeF.] | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 10 |
| 11 | PL-546 | `b2c.details[0]` | **CLEARED** | Art. 111 ust. 1 (sales to private individuals recorded on cash registers); art. 106b ust. 3 "Na żądanie nabywcy … podatnik jest obowiązany wystawić fakturę" [at the buyer's request the taxpayer must issue an invoice]. | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 11 (arts. 111, 106b) |
| 12 | PL-547 | `b2c.formats` | **CLEARED** | K-FA: "do wszystkich wystawianych faktur ustrukturyzowanych jest stosowana wyłącznie struktura logiczna FA(3)" [only FA(3) is used for all structured invoices]; K-KON (row 13). | O, K-KON url, CV-PL row 12 |
| 13 | PL-548 | `b2c.channel` | **CLEARED** | K-KON: "Zarówno przed 1 lutego 2026 r. jak i po tej dacie wystawianie faktur B2C … w KSeF jest dobrowolne." [Before and after 1 Feb 2026, issuing B2C invoices in KSeF is voluntary.] | O, https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/, CV-PL row 13 |
| 14 | PL-550 | `b2g.formats` | **CLEARED WITH EDIT** | `formats: ['FA(3) structured invoice', 'EN 16931 e-invoice sent through PEF or Peppol (forwarded to KSeF)']`. Source: art. 106gb ust. 7 (focus check 5). | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 14 (art. 106gb ust. 7) |
| 15 | PL-551 | `b2g.channel` | **CLEARED WITH EDIT** | `channel: 'KSeF; invoices sent through the public procurement platform PEF are forwarded to KSeF'`. Sources: K-ZK "Faktury w relacji B2G … wystawione w PEF, po przesłaniu do KSeF oraz po nadaniu im numeru KSeF … uznane za fakturę ustrukturyzowaną" [B2G invoices issued in PEF count as structured invoices once sent to KSeF and numbered]; EC "B2G transactions can be processed through either KSeF or PEF". | O, K-ZK url, CV-PL row 15 |
| 16 | PL-552 | `simplified` | **CLEARED** | Art. 106e ust. 5 pkt 3: "w przypadku gdy kwota należności ogółem nie przekracza kwoty 450 zł albo kwoty 100 euro" [where the total amount due does not exceed PLN 450 or EUR 100]. | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 16 (art. 106e ust. 5 pkt 3) |
| 17 | PL-553 | `timeline[0]` | **CLEARED** | K-ZK (row 1); art. 145l. | O, K-ZK url, CV-PL row 17 |
| 18 | PL-554 | `timeline[1]` | **CLEARED** | MF-1116: "od 1 kwietnia 2026 r. do systemu dołączyli pozostali podatnicy, z wyjątkiem najmniejszych" [from 1 Apr 2026 the other taxpayers joined, except the smallest]. | O, MF-1116 url, CV-PL row 18 |
| 19 | PL-555 | `timeline[2]` | **CLEARED** | MF-1116: "od 1 stycznia 2027 r. obowiązkowe wystawianie faktur w systemie obejmie wszystkich przedsiębiorców" [from 1 Jan 2027 mandatory issuing in the system covers all businesses]; K-ET. | O, MF-1116 url, CV-PL row 19 |
| 20 | PL-556 | `changes[0]` | **CLEARED WITH EDIT** | Summary unchanged ("Not yet law" is right, focus check 1). Edit the record: the Senate PDF cannot be opened (403), so change `type: 'O'` to `type: 'S'`, and add MF-1116 as the official page (O) showing that the bill is before parliament. The date 2026-11-06 stays S. | O, MF-1116 url, CV-PL row 20 (substance; vote date S) |
| 21 | PL-557 | `changes[1]` | **CLEARED WITH EDIT** | Summary unchanged. Replace `type: 'P', source: null` with `type: 'O', source: 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r'`. MF-0916: "16.09.2026 … Resort finansów wydłuża okres odroczenia kar za błędy związane ze stosowaniem Krajowego Systemu e-Faktur (KSeF) do 31 grudnia 2027 r." [16.09.2026: the Finance Ministry extends the deferral of penalties for KSeF errors to 31 Dec 2027.] | O, MF-0916 url, CV-PL row 21 |
| 22 | PL-558 | `national[0]` | **CLEARED** | K-NR: "Jest nadawany automatycznie przez system po wysłaniu e-faktury i jej przyjęciu do tego systemu." [It is assigned automatically by the system after the e-invoice is sent and accepted.] QR: row 4. | O, K-NR url, CV-PL row 22 |
| 23 | PL-559 | `national[1]` | **CLEARED WITH EDIT** | `basis: 'Polish VAT Act, art. 106e ust. 1 pkt 18a'`, `note: 'Only on invoices above PLN 15,000 in total (gross) to a taxable buyer that cover Annex 15 goods or services. Annex 15 is replaced from 1 January 2027 (Dz.U. 2026 poz. 1270).'` K-BR: "P_18A Adnotacja „mechanizm podzielonej płatności”" [P_18A: the "split payment mechanism" annotation]. See focus check 6. | O, https://eli.gov.pl/eli/DU/2004/535, CV-PL row 23 (art. 106e ust. 1 pkt 18a; Dz.U. 2026 poz. 1270 art. 1 pkt 38, art. 9) |
| 24 | PL-560 | `sources[0]` | **CLEARED** | Opens (200); title "Podstawy prawne oraz kluczowe terminy". | O, K-PP url, CV-PL row 24 |
| 25 | PL-561 | `sources[1]` | **CLEARED** | Opens (200); updated Oct 19, 2026. | O, EC url, CV-PL row 25 |
| 26 | PL-562 | `sources[2]` | **CLEARED WITH EDIT** | Replace the KPMG entry with `{ title: 'Przedłużenie odroczenia kar za błędy w stosowaniu KSeF do końca 2027 r. (Ministerstwo Finansów, 16 September 2026)', url: 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', type: 'O' }` | O, MF-0916 url, CV-PL row 26 |
| 27 | PL-563 | `sources[3]` | **CLEARED WITH EDIT** | Replace the Taxually entry with `{ title: 'Ostatni etap wdrożenia KSeF: zmiany od 1 stycznia 2027 r. (Ministerstwo Finansów, 16 November 2026)', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', type: 'O' }` | O, MF-1116 url, CV-PL row 27 |

Recommend `lastReviewed: '2026-11-30'` on the PL profile.

### B. `src/checklists.js` → PL

| Row | Ledger | id | Verdict | Paste-ready text / note | `check` |
|---|---|---|---|---|---|
| 28 | PL-564 | pl-1 | **CLEARED** | K-ZK (row 7). | `{ type: 'O', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/', checked: '2026-11-30', ref: 'CV-PL row 28' }` |
| 29 | PL-565 | pl-2 | **CLEARED** | K-ZK (row 1). | same url, ref 'CV-PL row 29' |
| 30 | PL-566 | pl-3 | **CLEARED** | K-ZK (row 1). | same url, ref 'CV-PL row 30' |
| 31 | PL-567 | pl-4 | **CLEARED WITH EDIT** | Text and deadline unchanged; `who: 'Taxpayers still using the 2026 exceptions: invoices outside KSeF up to PLN 10,000 a month including VAT, or invoices from cash registers'`. MF-1116: "Od 1 stycznia obowiązek … obejmie ostatnią grupę przedsiębiorców, których wartość sprzedaży dokumentowana fakturami za okresy miesięczne nie przekracza 10 000 zł (brutto), oraz tych, którzy dotychczas wystawiali faktury przy użyciu kas rejestrujących." [From 1 January the duty covers the last group, whose monthly invoiced sales do not exceed PLN 10,000 gross, and those who issued invoices from cash registers.] | `{ type: 'O', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', checked: '2026-11-30', ref: 'CV-PL row 31' }` |
| 32 | PL-568 | pl-5 | **CLEARED** (substance O; Sejm date and print no. stay S) | Text unchanged. Keep "it is not yet in force". | Keep the GV4-2 S record. The O record for the substance is `{ type: 'O', url: 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r', checked: '2026-11-30', ref: 'CV-PL row 32' }`. If `check` holds one record, keep S, because the sentence's weakest facts are S. |

### C. `src/timeline.js` → `pl-2026`

| Row | Ledger | Verdict | Note |
|---|---|---|---|
| 33 | PL-767 | **CLEARED** | K-PP: "od 1 lutego 2026 r. dla przedsiębiorców, których wartość sprzedaży (wraz z kwotą podatku) przekroczyła w 2024 r. 200 mln zł, od 1 kwietnia 2026 r. dla pozostałych przedsiębiorców" [from 1 Feb 2026 for businesses with 2024 sales above PLN 200m incl. VAT; from 1 Apr 2026 for the others]; K-ET for 1 Jan 2027. Set `checked: '2026-11-30'`, `verifiedBy: 'CV-PL row 33 (K-PP, K-ET, O)'`. |

### D. `src/legal.js` → `pl`

All rows: `url: 'https://eli.gov.pl/eli/DU/2004/535'`, `checked: '2026-11-30'`, `checkType: 'O'`. Text is from VAT (Dz.U. 2026 poz. 1263), opened by me.

| Row | Ledger | Key | Verdict | Paste-ready `art` |
|---|---|---|---|---|
| 34 | PL-871 | `main` | **CLEARED WITH EDIT** | `cite: 'Dz.U. 2026 poz. 1263 (consolidated text of 1 September 2026, law as at 26 August 2026; since amended by Dz.U. 2026 poz. 1270, 1446 and 1509)'`; url unchanged; drop the note "A newer consolidation may exist."; `checked: '2026-11-30'`. |
| 35 | PL-872 | `content` | **CLEARED WITH EDIT** (new row) | `'art. 106e ust. 1'`. Quote: "Art. 106e. 1. Faktura powinna zawierać: 1) datę wystawienia; 2) kolejny numer …" [An invoice must contain: 1) the issue date; 2) a sequential number …] |
| 36 | PL-873 | `deadline` | **CLEARED WITH EDIT** (new row) | `'art. 106i ust. 1 (by the 15th day of the month after the supply); a KSeF invoice counts as issued on the day it is sent (art. 106na ust. 1)'`. Quote: "Fakturę wystawia się niepóźniej niż 15. dnia miesiąca następującego po miesiącu, w którym dokonano dostawy towaru lub wykonano usługę, z zastrzeżeniem ust. 2‒9." [The invoice is issued no later than the 15th day of the month after the month of supply, subject to paras 2–9.] |
| 37 | PL-874 | `simplified` | **CLEARED WITH EDIT** (new row) | `'art. 106e ust. 5 pkt 3 and ust. 6 (up to PLN 450 or EUR 100)'` |
| 38 | PL-875 | `retention` | **CLEARED WITH EDIT** (new row) | `'arts. 112 and 112a (until the tax liability becomes time-barred)'`. Quote: "do czasu upływu terminu przedawnienia zobowiązania podatkowego" [until the tax liability becomes time-barred]. No number of years: the Tax Ordinance was not opened. |
| 39 | PL-876 | `einvoice` | **CLEARED WITH EDIT** (new row) | `'arts. 106ga (duty to issue structured invoices in KSeF, exclusions in ust. 2), 106gb (issue and receipt in KSeF; QR code in ust. 5; PEF and Peppol invoices in ust. 7) and 106na (date of issue and receipt); transitional arts. 145l–145n'` (I added ust. 7.) |
| 40 | PL-877 | `reverse` | **CLEARED WITH EDIT** (new row) | `'art. 17 ust. 1 pkt 4 and 5 and ust. 1a (buyer accounts for VAT when the supplier is not established in Poland); invoice wording "odwrotne obciążenie" (art. 106e ust. 1 pkt 18); temporary domestic reverse charge for gas, electricity and emission allowances to 31 December 2026 (art. 145e)'`. Quotes: art. 145e ust. 1 "W okresie od dnia 1 kwietnia 2023 r. do dnia 31 grudnia 2026 r. …" [From 1 Apr 2023 to 31 Dec 2026 …]; art. 106e ust. 1 pkt 18 "wyrazy „odwrotne obciążenie”" [the words "reverse charge"]. Optional: a bill not yet in force would extend art. 145e to 30 June 2030 (KPRM). From 1 Jan 2027, A1270 adds art. 17 ust. 1k (no reverse charge for sales exempt under art. 43 ust. 1 or 113a). |
| 41 | PL-878 | `rates` | **CLEARED WITH EDIT** (new row) | `'art. 41 ust. 1, 2 and 2a with art. 146ef ust. 1 (23%, 8% for Annex 3, 5% for Annex 10)'`. Quote: art. 146ef ust. 1 "1) stawka podatku, o której mowa w art. 41 ust. 1 … wynosi 23 %; 2) stawka podatku, o której mowa w art. 41 ust. 2 … wynosi 8 %" [the art. 41(1) rate is 23%; the art. 41(2) rate is 8%]. Under ust. 2 the end of the period must be announced in Monitor Polski by 31 October; my MP title searches for 2026 found no such notice. That is a negative title search, not a full-text one. |
| 42 | PL-879 | `oss` | **CLEARED WITH EDIT** (new row; corrected) | `'Dział XII: rozdział 6a (union scheme, arts. 130a–130d), rozdział 7 (non-union scheme, from art. 131), rozdział 9 (import scheme, arts. 138a–138h)'`. In the VAT text, "Rozdział 10 Szczególna procedura dotycząca deklarowania i zapłaty podatku z tytułu importu towarów" [chapter 10: special procedure for declaring and paying import VAT] begins at "Art. 138i". So arts. 138f–138h are in chapter 9, and the researcher's "138a–138e" is wrong. |
| 43 | PL-880 | `smallbiz` | **CLEARED WITH EDIT** (new row) | `'art. 113 ust. 1 (exemption up to PLN 240,000 of sales a year); art. 113a (cross-border SME scheme)'`. Quote: "… nie przekroczyła w poprzednim ani bieżącym roku podatkowym kwoty 240 000 zł." [… did not exceed PLN 240,000 in the previous or the current tax year.] Optional: A1270 adds art. 113 ust. 1a from 1 Jan 2027. |
| 44 | PL-881 | `reporting` | **CLEARED WITH EDIT** (new row) | `'art. 109 ust. 3b with art. 99 ust. 11c (monthly VAT records sent electronically with the return, JPK_VAT)'`. Art. 109 ust. 3b quote is verified. A1509 repeals only art. 109 ust. 11b–11e, which does not affect ust. 3b. |
| 45 | PL-882 | `penalties` | **CLEARED WITH EDIT** (new row; wording tightened) | `'art. 106ni (KSeF penalties of up to 100% of the VAT on the invoice, or up to 18.7% of the total where no VAT is shown; in force from 1 January 2027; a bill not yet in force would defer them to 1 January 2028); art. 106e ust. 12 (30% for a missing split-payment annotation)'`. Quotes: art. 106ni ust. 1 "karę pieniężną w wysokości do 100 % kwoty podatku … do 18,7 % kwoty należności ogółem" [a fine of up to 100% of the VAT … up to 18.7% of the total amount]; art. 106e ust. 12 "30 % kwoty podatku" [30% of the VAT]. |

### E. `src/products.js` → `CELLS[category].PL`

Basis: VAT Annex 3 (title "7 %", read as 8% under art. 146ef ust. 1 pkt 2), Annex 10 (5%), art. 41 ust. 12f and art. 83. The reduced-rate regulation (Dz.U. 2023 poz. 2670 and its 2026 amendments) was checked and changes none of these cells. Records: `{ type: 'O', url: 'https://eli.gov.pl/eli/DU/2004/535', checked: '2026-11-30', ref: 'CV-PL row n' }`.

| Row | Ledger | Cell | Verdict | Paste-ready cell |
|---|---|---|---|---|
| 46 | PL-1375 | `food.PL` | **CLEARED WITH EDIT** (researcher's note corrected) | `{ rate: null, basis: '', note: 'Most basic foods (Annex 10 items 1–18: e.g. meat, dairy, vegetables, fruit, cereals, bakery products) are taxed at 5%. Some others (Annex 3 items 1–6: e.g. sugar, sauces and condiments, other food preparations) are taxed at 8%, and the rest at 23%. The item decides.' }`. Annex 3 item 2 reads "Cukry i wyroby cukiernicze – z wyłączeniem towarów objętych CN 1704 Wyroby cukiernicze (włącznie z białą czekoladą), niezawierające kakao" [sugars and confectionery, except CN 1704 sugar confectionery without cocoa], and item 1 excludes coffee and tea. |
| 47 | PL-1376 | `restaurant.PL` | **CLEARED WITH EDIT** | `{ rate: 8, basis: REDUCED, note: 'Drinks not listed in Annex 3 or 10, unprocessed goods, and meals containing excluded items (e.g. lobster, caviar) are taxed at their own rate.' }`. Art. 41 ust. 12f verified. Annex 10 item 2 excludes "homarów i ośmiornic" [lobster and octopus] and item 11 excludes "kawioru" [caviar]. |
| 48 | PL-1377 | `books.PL` | **CLEARED WITH EDIT** | `{ rate: 5, basis: REDUCED, note: 'Printed and electronic books are taxed at 5%. Newspapers and periodicals are taxed at 8%, except regional or local ones (5%).' }` (Annex 10 items 19 and 24; Annex 3 item 17) |
| 49 | PL-1378 | `medicines.PL` | **CLEARED WITH EDIT** | `{ rate: 8, basis: REDUCED, note: 'Applies to medicinal products authorised in Poland or by the EU.' }` (Annex 3 item 14) |
| 50 | PL-1379 | `air.PL` | **CLEARED WITH EDIT** | `{ rate: null, basis: '', note: 'Domestic air passenger transport is taxed at 8%. Flights to or from a place outside Poland are international transport, taxed at 0%.' }` (Annex 3 item 45 "51.10.1 Transport lotniczy pasażerski" [air passenger transport]; art. 83 ust. 1 pkt 23 and ust. 3 pkt 2) |
| 51 | PL-1380 | `transport.PL` | **CLEARED WITH EDIT** | `{ rate: 8, basis: REDUCED, note: 'Covers rail, urban and suburban, taxi, other land, sea and inland water passenger transport. International carriage of passengers by sea, air or rail is taxed at 0%.' }` (Annex 3 items 38–43; art. 83) |
| 52 | PL-1381 | `accommodation.PL` | **CLEARED WITH EDIT** | `{ rate: 8, basis: REDUCED }` (Annex 3 item 47 "55 Usługi związane z zakwaterowaniem" [accommodation services]) |
| 53 | PL-1382 | `culture.PL` | **CLEARED WITH EDIT** (note basis added) | `{ rate: 8, basis: REDUCED, note: 'Admission only. Cultural services of public bodies and registered cultural institutions are exempt (art. 43 ust. 1 pkt 33).' }`. Annex 3 items 64 and 66 "wyłącznie w zakresie wstępu" [admission only]. Art. 43 ust. 1 pkt 33: "usługi kulturalne świadczone przez: a) podmioty prawa publicznego lub inne podmioty uznane … za instytucje o charakterze kulturalnym lub wpisane do rejestru instytucji kultury" [cultural services by public bodies or bodies recognised as cultural institutions or entered in the register of cultural institutions]. Annex 3 note 1: "Wykaz nie ma zastosowania do towarów i usług zwolnionych od podatku …" [the list does not apply to exempt goods and services …]. |

### F. `src/verified.js` (suggested batch)

```js
// Country verification PL (docs/country-verify/pl-verified.md), checked 30 November 2026, type O.
const CV_PL_DATE = '2026-11-30';
const ELI_VAT = 'https://eli.gov.pl/eli/DU/2004/535';
const KSEF_ZK = 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/';
const MF_1116 = 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r';
const cvpl = (url, row) => recAt('O', url, `CV-PL row ${row}`, CV_PL_DATE);
const CV_PL = { PL: {
  'b2b.status': cvpl(KSEF_ZK, 1), 'b2b.details[0]': cvpl(ELI_VAT, 2), 'b2b.details[1]': cvpl(ELI_VAT, 3),
  'b2b.details[2]': cvpl(ELI_VAT, 4), 'b2b.details[3]': cvpl('https://ksef.podatki.gov.pl/ksef-news/zasady-obowiazywania-ksef-i-przepisy-prawne/', 5),
  'b2b.details[4]': cvpl(MF_1116, '6 (substance; Sejm date and Senate print S)'), 'b2b.details[5]': cvpl(ELI_VAT, 7),
  'b2b.details[6]': cvpl(ELI_VAT, 8), 'b2b.formats': cvpl('https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/', 9),
  'b2b.channel': cvpl(ELI_VAT, 10), 'b2c.details[0]': cvpl(ELI_VAT, 11),
  'b2c.formats': cvpl('https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/', 12), 'b2c.channel': cvpl('https://ksef.podatki.gov.pl/konsumenci-i-osoby-fizyczne/', 13),
  'b2g.formats': cvpl(ELI_VAT, 14), 'b2g.channel': cvpl(KSEF_ZK, 15), simplified: cvpl(ELI_VAT, 16),
  'timeline[0]': cvpl(KSEF_ZK, 17), 'timeline[1]': cvpl(MF_1116, 18), 'timeline[2]': cvpl(MF_1116, 19),
  'changes[0]': cvpl(MF_1116, '20 (substance; vote date S)'),
  'changes[1]': cvpl('https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r', 21),
  'national[0]': cvpl('https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/numer-ksef-i-zbiorczy-identyfikator/', 22),
  'national[1]': cvpl(ELI_VAT, 23),
} };
// add CV_PL to the merge list: [GV4_2, GV4_7, CV_PL]
```

The record keys apply to the edited text in rows 2, 3, 7, 14, 15 and 23. Apply each text edit together with its record. Add `STATUS_TYPE.PL = 'O'` and `STATUS_CHECKED.PL = '2026-11-30'`.

---

## Count

PL verified: 22 cleared (22 O, 0 S), 31 cleared with edit, 0 rejected, 0 still not yet checked.

Two sub-facts stay S and were not cleared again: the Sejm vote date of 6 November 2026 and Senate print no. 922 (PL-540, PL-556, PL-568). senat.gov.pl and sejm.gov.pl are bot-checked.

## Still open / watch

1. **Deferral act.** Re-check https://eli.gov.pl/api/acts/DU/2026 before 31 December 2026. If the act is published, PL-539, PL-540, PL-556, PL-568, legal row `pl.penalties`, `pl.reverse` (art. 145e to 30 June 2030) and the change log must change. Until then, keep "not yet in force".
2. **Retention years** (`pl.retention`): the Tax Ordinance was not opened.
3. **Art. 146ef period:** only Monitor Polski title searches were run; a full-text search was not possible through the API.

## Blocked hosts (not worked around)

| Host | Result |
|---|---|
| www.senat.gov.pl | 403 "Just a moment..." challenge page |
| podatki.gov.pl (aktualnosci) | Incapsula bot-check page |
| eli.gov.pl/eli/DU/2004/535 | 500 on the first try, 200 on the retry (not a bot check) |
