# Growth Leader verification 4, batch 3: legal library rows and main acts (30 November 2026)

**Scope:** independent re-check of docs/research-round-8-batch3.md: 47 legal-library rows and 13 main acts. Research saw all of them only as search extracts.

## Method

The owner approved the national legislation databases, so I opened them directly where they answered. I used curl with its default user-agent, and I did not work around any bot-check. Copies are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/gv4/b3/`.

### Opened (type O)

| Source | Notes |
|---|---|
| revisedacts.lawreform.ie | VATCA 2010 ss. 66 and 84, and the full act |
| irishstatutebook.ie | S.I. 639/2010, as made |
| legislation.mt | Cap. 406, consolidated up to Act III of 2026 and L.N. 75 and 86 of 2026; Act III of 2026 |
| likumi.lv | PVN likums |
| finlex.fi | 1501/1993 (English and Finnish) |
| riksdagen.se | SFS 2023:200, amended up to SFS 2026:1918; Bokföringslag 1999:1078, amended up to SFS 2024:342 |
| retsinformation.dk | Momsloven: LBK 209/2024 PDF, printed 30 Nov 2026, status "Gældende" |
| retsinformation.dk (XML) | Bogføringsloven, Lov 700/2022; BEK 811/2026 |
| narodne-novine.nn.hr | Zakon o fiskalizaciji, NN 89/2025; Zakon o PDV-u, NN 73/2013 (original text) |

### Reached, but no usable text

- riigiteataja.ee, slov-lex.sk, legilux.public.lu and diariodarepublica.pt: each returned only a JavaScript application shell (HTTP 200, no act text).
- retsinformation BEK 991/2004: metadata only.

### Refused or not reachable today

| Host | Result |
|---|---|
| pisrs.si | HTTP 407 |
| e-seimas.lrs.lt | HTTP 403 |
| njt.hu, legislatie.just.ro, e-sbirka.gov.cz (www.e-sbirka.cz redirects there) | Proxy refused |
| pfi.public.lu, api.et.gr, static.anaf.ro, www.emta.ee, info.portaldasfinancas.gov.pt, www.vid.gov.lv | Proxy 403 |

Rows from these countries rest on Research's search extracts and are labelled S:
- BG, CZ, EE, HU, LT, LU, PT, RO, SI and SK
- Some LV rows

### Rules

The same house rules as batches 1 and 2 apply. Checks are dated **2026-11-30**; batches 1 and 2 used 2026-11-29.

## Counts

**47 rows:**

| Verdict | Count |
|---|---|
| CLEARED | 29 |
| CLEARED WITH EDIT | 16 |
| NOT FOUND (relabel "not yet checked") | 2 (rows 26 and 27) |

- Of the 45 cleared rows, 18 are type O and 27 are type S. Row 33's 2028 date is O through the Commission page.
- Research had 3 rows as NOT FOUND that I could now open and clear (O):
  - row 3, the HR "5 working days" part
  - row 16, IE Reg. 20
  - row 36, SE BFL 7 kap. 2 §
- I **reversed one of Research's corrections**. Row 46, the MT deadline: the law says the 15th day of the following month, not 31 days (O). Research has since withdrawn its "31 days" correction (batch 7), so we now agree.
- 11 parts of cleared rows go to "not yet checked" (section 2).

**13 main acts:**

| Verdict | Count |
|---|---|
| CLEARED | 11 (6 O, 5 S) |
| NOT FOUND | 2 (M8 SK, M12 LU) |

---

## 1. Cleared items (paste-ready, src/legal.js)

Every item below takes `checked: '2026-11-30'` and the `sourceType` shown.

### BG
- **Row 1, content: art. 114(1) ЗДДС.** CLEARED, S.
  - Quote: "Фактурата задължително съдържа: …"
  - Source: https://www.minfin.bg/upload/933/ZAKON_za_danyk_vyrhu_dobavenata_stojnost.pdf

### HR
- **Row 2, content: art. 79.** CLEARED, O.
  - Quote: "Članak 79. (1) Račun mora sadržavati sljedeće podatke: 1. broj računa i datum izdavanja, …"
  - Source: Zakon o PDV-u, NN 73/2013. https://narodne-novine.nn.hr/clanci/sluzbeni/2013_06_73_1451.html
  - This is the original text. Later amendments were not opened, but the article number is unchanged in the 2016 consolidation that Research saw.
- **Row 3, einvoice: Zakon o fiskalizaciji, NN 89/2025.** CLEARED, O. All three parts are now supported:
  - 1 Jan 2026 and 1 Jan 2027: art. 80 lists provisions entering into force "1. siječnja 2026." and "1. siječnja 2027." (the latter for issuing through MIKROeRAČUN). The act itself is in force from 1 Sep 2025.
  - Recipients: art. 48(4): "Fiskalizaciju eRačuna za primljeni eRačun primatelj eRačuna dužan je provoditi … najkasnije pet radnih dana od primitka eRačuna."
  - Source: https://narodne-novine.nn.hr/clanci/sluzbeni/2025_06_89_1233.html
  - Suggested citation: "NN 89/2025, arts. 48 and 80".

### CZ
- **Rows 4, 5 and 6: § 29 (content), § 28 (15 days) and § 30a (simplified, up to CZK 10,000).** CLEARED, S.
  - Source: GFŘ guidance and e-Sbírka extracts. e-Sbírka was refused today.

### DK
- **Row 7, retention.** CLEARED WITH EDIT, O.
  - New text: "Bogføringsloven (Lov 700/2022) § 12(1): 5 years from the end of the financial year the material relates to (§ 12(2): not retail till rolls)."
  - Quote: "§ 12. Virksomheder skal på betryggende vis opbevare regnskabsmateriale … i 5 år fra udgangen af det regnskabsår, materialet vedrører"
  - Source: https://www.retsinformation.dk/eli/lta/2022/700
- **Row 8, einvoice.** CLEARED WITH EDIT, O.
  - New text: "Bogføringsloven § 15(1)(3): digital bookkeeping systems must support automatic sending and receiving of e-invoices."
  - Quote: "ved automatisk fremsendelse og modtagelse af e-fakturaer"
  - Relabel "a PDF is not an e-invoice" (section 2).
  - Source: as for row 7.

### EE
- **Rows 9 and 12, KMS § 37: content; retention 7 years under § 37 lg 1.** CLEARED, S (EMTA extracts).
- **Row 10, deadline.** CLEARED WITH EDIT, S.
  - New text: "KMS § 37 lg 2: within 7 calendar days of the supply or of an earlier payment."
  - Relabel the intra-EU 15th rule.
- **Row 11, simplified.** CLEARED WITH EDIT, S. Use Research's wording:
  - "EUR 160 excluding VAT. Per EMTA, only for passenger transport and invoices printed by parking machines, unattended fuel-station terminals and similar devices. A till receipt is not a simplified invoice."

### FI
- **Row 13, content: § 209 e (§ 209 b is the duty to issue).** CLEARED, O.
  - § 209 e: "Edellä 209 b §:ssä tarkoitetussa laskussa on oltava seuraavat tiedot …"
  - § 209 b: "Myyjän on annettava ostajalle lasku, jos ostajana on elinkeinonharjoittaja tai oikeushenkilö …"
  - Source: https://www.finlex.fi/fi/lainsaadanto/1993/1501

### HU
- **Rows 14 and 15: § 169 (content) and § 163(1) (no later than the supply).** CLEARED, S.
  - Source: NAV leaflet and njt.hu extract. njt.hu was refused today.

### IE
- **Row 16, content: Regulation 20(2) of S.I. 639/2010.** CLEARED, O.
  - Quote: "(2) The following particulars are specified for purposes of section 66(1) of the Act and are required to be included in every invoice …: (a) the date of issue …"
  - Source: https://www.irishstatutebook.ie/eli/2010/si/639/made/en/print
  - This is the as-made text. Cite it as "Reg. 20(2)".
- **Row 17, simplified.** CLEARED WITH EDIT, O.
  - New citation: "s. 66(1)(b): a simplified invoice 'to the amount of € 100 or less, in respect of each such supply', when supplying another accountable person, a public body or a person with an exempted activity."
  - Source: https://revisedacts.lawreform.ie/eli/2010/act/31/section/66/revised/en/html
- **Row 18, retention.** CLEARED WITH EDIT, O. Correct the subsection: the 6-year period is in **s. 84(3)**, not s. 84(1).
  - New text: "s. 84(3): 6 years from the date of the latest transaction the records relate to. Longer where the transaction is subject to an inquiry or investigation, a claim, an appeal or proceedings (s. 84). s. 84(1) is the duty to keep full and true records."
  - Source: https://revisedacts.lawreform.ie/eli/2010/act/31/section/84/revised/en/html
- **Row 19, s. 66(2A).** CLEARED, O.
  - Quote: "shall apply business controls to each such invoice … to ensure — (i) the authenticity of the origin … (ii) the integrity of the content …"

### RO
- **Rows 21 and 23: art. 319(16) (15th of the following month) and art. 331 (reverse charge).** CLEARED, S.
- **Row 20, content.** CLEARED WITH EDIT, S.
  - New text: "Cod fiscal art. 319 (mandatory content, incl. the mention 'taxare inversă')."
  - Relabel the paragraph number "(20)".
- **Row 22, einvoice.** CLEARED WITH EDIT, S.
  - New text: "OUG 120/2021 as amended by OUG 89/2025: 5 working days from issue, from 1 Jan 2026."
  - Relabel the article number "10(7)".

### PT
- **Rows 24 and 25: CIVA art. 36(1) (5th working day) and art. 40 (EUR 1,000 / EUR 100).** CLEARED, S.
  - Source: Portal das Finanças extracts. The host was refused today.

### SK
- **Rows 28 and 29: § 74(1) (content) and § 73 (15 days; summary invoice 15 days from month end).** CLEARED, S.

### SI
- **Rows 30 and 32: art. 82 (content) and art. 76.a (reverse charge).** CLEARED, S (FURS extracts).
- **Row 31, simplified.** CLEARED WITH EDIT, S.
  - New text: "art. 83: to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to EUR 100 excluding VAT."
- **Row 33, ZIERDED.** CLEARED WITH EDIT, O for the date via EC SI.
  - Keep "B2B e-invoicing from 1 Jan 2028".
  - Relabel "art. 28" and "chapter 4 from 1 Apr 2027".

### SE
- **Row 34, content: 17 kap. 24 § and 25 §.** CLEARED, O.
  - 24 § lists the content ("1. datum för utfärdandet, 2. ett löpnummer …").
  - 25 §: "Uppgifterna som avses i 24 § 9-11 får utelämnas i fakturan om förvärvaren är skyldig att betala mervärdesskatten."
  - Source: https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/
- **Row 35, simplified: 17 kap. 26 § (SEK 4,000 incl. VAT) and 28 § (minimum content).** CLEARED, O.
- **Row 36, retention.** CLEARED, O. Research had this as NOT FOUND.
  - New text: "Bokföringslagen 7 kap. 2 §: until the end of the seventh year after the end of the calendar year in which the financial year ended."
  - Quote: "De ska bevaras fram till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades"
  - Source: https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/
- **Row 37, smallbiz.** CLEARED WITH EDIT, O. The enacted text now confirms the number.
  - New text: "18 kap. (Lag 2024:942): annual domestic turnover not above SEK 120,000 in the calendar year or either of the two preceding years."
  - Quote: "årsomsättning inom landet 1. inte överstiger 120 000 kronor under kalenderåret, och 2. inte har överstigit 120 000 kronor under något av de två närmast föregående kalenderåren"

### LV
- **Row 38, content.** CLEARED WITH EDIT, O. Research's correction holds, and the open point is now settled.
  - New text: "content: art. 125(1) (point 14: 'pašaprēķins' where the recipient issues the invoice under art. 130); simplified: art. 126 (domestic transactions under €150 excluding VAT)."
  - The article headings are: "125.pants. Nodokļa rēķins un tā saturs", "126.pants. Vienkāršotais nodokļa rēķins" and "128.pants. Nodokļa rēķina izrakstīšana atkarībā no darījuma vietas".
  - The "pašaprēķins" item is inside art. 125.
  - Source: https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums
- **Row 39, deadline: art. 131(1).** CLEARED, O.
  - Quote: "ne vēlāk kā piecpadsmitajā dienā no darījuma brīža vai avansa maksājuma saņemšanas brīža"
  - Optional addition: art. 131(2) sets the 15th day of the following month for intra-EU supplies and reverse-charge services.
- **Row 40, einvoice.** CLEARED WITH EDIT, S.
  - Keep "companies from 1 Jan 2028" (VID).
  - Relabel the budget-institution start date: the app says 2026, while EC and VID say 2025. The Accounting Law was not opened.
- **Row 41, reporting.** CLEARED, S.

### LT
- **Row 42, art. 80.** CLEARED, S.
- **Row 43.** CLEARED WITH EDIT, S.
  - Keep art. 80(9).
  - Relabel the art. 79(14) till-receipt point.

### LU
- **Row 44, art. 62(3).** CLEARED WITH EDIT, S.
  - Add "(2018 coordinated text; current version not checked)".

### MT
All rows use https://legislation.mt/eli/cap/406/eng/pdf, consolidated up to Act III of 2026.
- **Row 45, content: art. 50(5) and the Twelfth Schedule.** CLEARED, O.
  - Quote: "(5) A tax invoice shall be issued in the form and in the manner and shall contain the particulars set out in the Twelfth Schedule."
- **Row 46, deadline.** CLEARED WITH EDIT, O. This rejects Research's "31 days".
  - New text: "art. 50(1) and Twelfth Schedule item 2(1)(a): by the 15th day of the month following the chargeable event or the receipt of payment, whichever is earlier."
  - Quote: "A tax invoice shall be issued by not later than the fifteenth day of the month following that in which the chargeable event occurs or the date on which a payment is received, whichever is the earlier."
  - Art. 50(1) itself only says "within the time determined in accordance with the provisions of the Twelfth Schedule".
- **Row 47, reverse.** CLEARED, O.
  - Twelfth Schedule: "(n) where the customer is liable for the payment of the VAT, the mention "Reverse charge"".

### Main acts

| # | Verdict | Details | Source |
|---|---|---|---|
| M1 DK | CLEARED, O | "LBK nr 209 af 27/02/2024 (Gældende)", printed 30 Nov 2026. Update the note: later amendments also include LOV 1473, 1489, 1693, 1694, 1695 and 1703 of Dec 2024, LOV 763 of 08/09/2026 and LOV 1001 of 17/11/2026. | https://www.retsinformation.dk/api/pdf/241297 |
| M2 EE | CLEARED, S | Address and title only. The page is a JS app, so the current version is not confirmed. | |
| M3 FI | CLEARED, O | finlex.fi/en/legislation/1993/1501 opened (HTTP 200, full text). | |
| M4 GR | CLEARED, S | api.et.gr refused. The second link (MoF consolidation up to ν. 5259/2025) is S. | |
| M5 HU | CLEARED, S | | |
| M6 IE | CLEARED, O | | https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html |
| M7 PT | CLEARED, S | The page answers but is a JS app; the title is from the extract. | |
| M9 SI | CLEARED, S | | |
| M10 SE | CLEARED, O | riksdagen.se address opened: "Ändrad: t.o.m. SFS 2026:1918". | |
| M11 LV | CLEARED, O | | |
| M13 MT | CLEARED, O | "… and Act III of 2026 and Legal Notice 75 and 86 of 2026." | |

The new CZ address (https://e-sbirka.gov.cz/sb/2004/235/2026-01-01) is S only, because the host was refused. Add it with `sourceType: 'S'`, or leave `url: null` until it is opened.

## 2. Parts not found or rejected: relabel "not yet checked"

1. Row 8 DK: "a PDF is not an e-invoice". It is not in the Bookkeeping Act text I opened.
2. Row 10 EE: the intra-EU "by the 15th" rule.
3. Row 20 RO: paragraph number "(20)".
4. Row 22 RO: article number "10(7)".
5. Row 26 PT: art. 36(10), recipient acceptance. NOT FOUND.
6. Row 27 PT: art. 53, EUR 15,000 and EUR 18,750. NOT FOUND.
7. Row 33 SI: "art. 28" and "chapter 4 from 1 Apr 2027".
8. Row 40 LV: the budget-institution start year (2026 in the app, 2025 per EC and VID).
9. Row 43 LT: the art. 79(14) till-receipt point.
10. Row 44 LU: whether art. 62(3) is unchanged in the current coordinated text.
11. Row 46 MT: Research's "within 31 days". REJECTED; it conflicts with the Twelfth Schedule.
12. M8 SK (slov-lex version of 1 Jan 2026) and M12 LU (PFI coordinated text of 1 Jan 2026): NOT FOUND. slov-lex and legilux returned only an app shell; pfi.public.lu was refused.
13. M2 EE: whether akt/130122025021 is the current version.

## 3. Wording corrections

1. **IE retention:** cite s. 84(3), not s. 84(1) (row 18).
2. **IE simplified:** cite s. 66(1)(b) (row 17).
3. **MT deadline:** "by the 15th day of the following month (Twelfth Schedule item 2(1)(a))", not "31 days" (row 46).
4. **LV content:** art. 125, not art. 128; simplified art. 126 (row 38).
5. **DK retention:** add "§ 12(1)"; DK einvoice: add "§ 15(1)(3)" (rows 7 and 8).
6. **SE smallbiz:** add "SEK 120,000" (row 37). SE retention: add "7 kap. 2 §, seven years after the end of the calendar year in which the financial year ended" (row 36).
7. **HR einvoice:** cite "NN 89/2025, art. 48(4) (recipients fiscalise within 5 working days) and art. 80 (dates)" (row 3).
8. **DK main act note (M1):** list the amendments through LOV 1001 of 17/11/2026.
9. **SI simplified:** add the EUR 100 limit; EE simplified: use the restricted wording (rows 31 and 11).
