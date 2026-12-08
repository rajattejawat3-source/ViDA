# DE Germany: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for DE. I shared no notes with the researcher.
Input:
- `docs/country-verify/de-research.md` (85 ledger items, written 30 November 2026).
- The 85 DE items in `docs/verification-ledger.json`. 72 of them are S or L and in scope. The 13 O items were not re-checked as ledger items: DE-206, 217, 220, 227, 229, 267 and DE-1295, 1296, 1297, 1299 to 1302. I re-read several of them in passing (UStG § 12, ERechV § 11, TEDB), and nothing I saw contradicts them.
- The current text in `src/de.js`, `src/legal.js` (`de`), `src/checklists.js` (de-1 to de-5), `src/timeline.js` (`de-2027`, `de-2028`), `src/oss.js` (PORTALS.DE), `src/products.js` (DE cells) and `src/verified.js`. The src text has not changed since the research quotes it.

All checks were made on **8 December 2026**. Row numbers below are the research row numbers (1 to 85), so each row can be traced back to it. Records use `ref: 'CV-DE row n'`.

**Method.**
- I opened every source below myself with curl's default user-agent. I did not reuse the researcher's quotes.
- The researcher's saved page copies are still in the shared scratchpad (`de/faq.txt`, `de/bmf2026.txt` and others). **I did not read or use them.** Using them would have reused the researcher's evidence, and for the BMF pages it would also have got round the block described next.
- **bundesfinanzministerium.de served me a "Security Check" page (HTTP 503, Myra bot check)** on all three pages I tried: the e-invoice FAQ, the BMF letter of 15 October 2026 and the February 2026 Monatsbericht. That is a bot check, so I did not work around it. For these pages I used web-search extracts only (type **S**). An S item clears only on a verbatim extract (S-q) or on two official extracts that agree (S-p, medium).
- For TEDB I sent my own POST to `tedb/rest-api/vatSearch` (Germany, id 6, dateFrom and dateTo 2026/12/08). I took the request shape from the site's current front-end script, which I downloaded myself. I did not use the researcher's saved request.
- No personal data was sent. I did not edit any code, data or tests, and I ran no state-changing git.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| USTG | https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html | 200. "zuletzt durch Artikel 5 des Gesetzes vom 29. Juni 2026 (BGBl. 2026 I Nr. 197) geändert". The whole Act, Annex 2 included. |
| U27 | https://www.gesetze-im-internet.de/ustg_1980/__27.html | 200. § 27(38) is the same text as in USTG. |
| U14 | https://www.gesetze-im-internet.de/ustg_1980/__14.html | 200 |
| USTDV | https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html | 200 on the second try (the first try was a connection reset). "zuletzt durch Artikel 7 der Verordnung vom 19. Dezember 2025 (BGBl. 2025 I Nr. 372) geändert" |
| ERECHV | https://www.gesetze-im-internet.de/erechv/BJNR355500017.html | 200. "Geändert durch Art. 76 V v. 19.6.2020 I 1328" |
| AO | https://www.gesetze-im-internet.de/ao_1977/__146a.html | 200 |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108886/eInvoicing+in+Germany | 200. "last updated by Karen GRAY on Oct 19, 2026". Labelled "VERIFIED". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch; page https://ec.europa.eu/taxation_customs/tedb/#/vat-search | 200. Every DE row has `situationOn` 2026/07/01. |

Search extracts (type S; the pages themselves served the bot check):

| Tag | URL | What the extract gives |
|---|---|---|
| FAQ | https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html | Verbatim passages from Q6, Q7, Q8, Q12a and Q13, and a paraphrase of Q12c (details in the rows) |
| BMF25 | https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile | BMF letter of 15 Oct 2025. Verbatim on ZUGFeRD and on BT-10 as a mandatory field in XRechnung. |
| BMF26 | https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile | BMF letter of 15 Oct 2026. Title, plus a paraphrase that another invoice is no offence under § 26a(2) no. 1 |
| ERB | https://e-rechnung-bund.de/en/platform-consolidation (and …/en/successful-platform-consolidation) | Paraphrase only: ZRE was merged into OZG-RE in September 2025. The host is refused by the proxy. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.bundesfinanzministerium.de | HTTP 503 "Security Check" page (Myra bot check) on the FAQ, both letters and the Monatsbericht |
| ao.bundesfinanzministerium.de (GoBD, UStH) | proxy `CONNECT tunnel failed, response 403` |
| www.bzst.de | proxy `CONNECT tunnel failed, response 403` |
| xeinkauf.de (KoSIT) | proxy `CONNECT tunnel failed, response 403` |
| www.e-rechnung-bund.de | proxy `CONNECT tunnel failed, response 403` |
| www.gesetze-im-internet.de | Works, but one connection reset; a plain retry succeeded |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **Phase-in: CLEARED (O).** § 14(2) sentence 2 no. 1 UStG: the invoice "ist als elektronische Rechnung nach Absatz 1 Satz 3 und 6 auszustellen, wenn der leistende Unternehmer und der Leistungsempfänger im Inland … ansässig sind" [must be issued as an e-invoice where supplier and customer are both established in Germany]. § 27(38) no. 1 allows paper, or with the recipient's consent another electronic format, "bis zum 31. Dezember 2026" for supplies in 2025 and 2026. No. 2 extends this "bis zum 31. Dezember 2027" for supplies in 2027 where the issuer's "Gesamtumsatz (§ 19 Absatz 2) … im vorangegangenen Kalenderjahr nicht mehr als 800 000 Euro betragen hat" [prior-year total turnover was not more than €800,000]. No. 3 does the same for EDI, with consent. EC: "companies must be able to receive EN-compliant eInvoices as of 1 January 2025, while issuing becomes mandatory for large businesses from 2027 and for all businesses by 2028, except businesses falling under the domestic SME-scheme."
2. **The BMF pages could not be opened** (bot check). Statements that only the BMF makes rest on search extracts. They are: the ZUGFeRD profiles, the channel examples, the "structured part prevails" rule, keeping the structured part in its original form, the BT-10 placeholder and the "no administrative offence" point. Each is marked S-q or S-p below. DE-257 and DE-258 (the BMF pages as sources) clear as S only.
3. **DE-214 "not an administrative offence": CLEARED, S-p (medium).** I found no verbatim extract. Two BMF extracts agree: the FAQ ("nach dem aktuellen Wortlaut des § 26a UStG keine Ordnungswidrigkeit" [under the current wording of § 26a no offence], with the customer keeping "einen zivilrechtlichen Anspruch auf Erhalt einer E-Rechnung" [a civil-law claim to receive an e-invoice]) and BMF26 ("keine Ordnungswidrigkeit nach § 26a Abs. 2 Nr. 1 UStG"). § 26a(2) no. 1 (O) is limited to an invoice not issued "or not issued on time". Note for content: one search extract adds that the customer of such an invoice does **not** get input-tax deduction. That is not verified, so it is not in the paste text.
4. **ZRE: drop it (DE-225).** ERechV § 4(3) (O) requires "ein Verwaltungsportal des Bundes". EC (O) names only "The Federal Central Invoice Receiving Platform OZG-RE". Two e-rechnung-bund.de extracts (S, paraphrase, host blocked) say that ZRE was merged into OZG-RE on 19 or 20 September 2025 and switched off at the end of 2025. They give two different dates, so the date is not used.
5. **DE-1298 medicines: REJECTED (lead decision).** I read Annex 2 of the UStG in full (55 items, from "Lebende Tiere" to "Erzeugnisse für Zwecke der Monatshygiene"). It has no item in CN Chapter 30. § 12(1) sets 19% "für jeden steuerpflichtigen Umsatz" [for every taxable supply]. But TEDB lists "Pharmaceutical products …" at **REDUCED 7.0**, with a comment that names only "products for monthly hygiene purposes". So the 19% rests on an item being absent from a closed list, and the one official table contradicts it on its face. The MT verifier rejected a case of the same kind (MT-1360). If the lead accepts the "closed list, read in full" standard used for DK in PR-A, use: `DE: { rate: 19, basis: STANDARD, note: 'Medicines are not listed in Annex 2 of the VAT Act, so the standard rate applies (§ 12(1) UStG). Menstrual hygiene products and aids for disabled people in Annex 2 are taxed at 7%.' }` (O, USTG).

---

## Results by target file and object

`CHECKED = '2026-12-08'`. Short names: `USTG`, `U27`, `U14`, `USTDV`, `ERECHV`, `AO`, `DE_EC`, `DE_FAQ`, `DE_BMF26` as in the tables above.

### A. `src/de.js`: status, B2B, B2C, B2G, simplified, timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | DE-207 | `b2b.status` (+ headline) | **CLEARED** (S→O) | Focus check 1 | O, DE_EC |
| 5 | DE-228 | `timeline[1]` | **CLEARED** (S→O) | EC: receive from 1 January 2025. § 14(1) sentence 3: "Eine elektronische Rechnung ist eine Rechnung, die in einem strukturierten elektronischen Format ausgestellt, übermittelt und empfangen wird und eine elektronische Verarbeitung ermöglicht." [An e-invoice is issued, sent and received in a structured format that allows electronic processing.] Sentence 6 no. 1 refers to the EN 16931 standard. | O, DE_EC |
| 7 | DE-230 | `timeline[3]` | **CLEARED** (S→O) | § 27(38) no. 2 (focus 1); EC "Next steps": "01 January 2027 - Mandatory B2B eInvoicing will be implemented for businesses with a turnover above EUR 800 000" | O, U27 |
| 8 | DE-231 | `timeline[4]` | **CLEARED** (S→O) | § 27(38) covers only supplies "vor dem 1. Januar 2028"; EC: "01 January 2028 - Mandatory B2B eInvoicing extends to all remaining businesses" | O, U27 |
| 9 | DE-210 | `b2b.details[2]` | **CLEARED** (S→O) | § 27(38) no. 2. For 2027 supplies, "the preceding calendar year" is 2026. The PDF route needs the recipient's consent ("vorbehaltlich der Zustimmung des Empfängers"). | O, U27 |
| 10 | DE-211 | `b2b.details[3]` | **CLEARED** (S→O) | As row 8 | O, U27 |
| 11 | DE-214 | `b2b.details[6]` | **CLEARED** (S-p, medium) | Focus check 3. Text unchanged. | S, DE_BMF26 |
| 15 | DE-226 | `simplified` | **CLEARED** (L→O) | § 33 UStDV: "Eine Rechnung, deren Gesamtbetrag 250 Euro nicht übersteigt, muss mindestens folgende Angaben enthalten: 1. den vollständigen Namen und die vollständige Anschrift des leistenden Unternehmers, 2. das Ausstellungsdatum, 3. die Menge und die Art … 4. das Entgelt und den darauf entfallenden Steuerbetrag … in einer Summe sowie den anzuwendenden Steuersatz …" | O, USTDV |
| 16 | DE-221 | `b2g.details[0]` | **CLEARED** (L→O) | ERechV § 3(3) no. 1: "die nach Erfüllung eines Direktauftrags bis zu einem Betrag von 1 000 Euro gestellt werden" | O, ERECHV |
| 23 | DE-208 | `b2b.details[0]` | **CLEARED** (L→O) | § 14(2) sentence 2 no. 1 (focus 1); § 14(1) sentence 4: "Eine sonstige Rechnung ist eine Rechnung, die in einem anderen elektronischen Format oder auf Papier übermittelt wird." [Another invoice is one sent in another electronic format or on paper.] | O, USTG |
| 24 | DE-209 | `b2b.details[1]` | **CLEARED** (L→O) | § 27(38) no. 1 (focus 1) | O, U27 |
| 25 | DE-212 | `b2b.details[4]` | **CLEARED** (L→O) | § 14(2): the duty applies only "wenn der Umsatz nicht nach § 4 Nummer 8 bis 29 steuerfrei ist" [where the supply is not exempt under § 4 nos. 8–29]. §§ 33, 34(1) and 34a UStDV each say: "… kann abweichend von § 14 Absatz 2 Satz 2 des Gesetzes immer als sonstige Rechnung … übermittelt werden" [may always be sent as another invoice]. Receiving: EC, focus 1 ("companies must be able to receive"; the issuing duty excludes "businesses falling under the domestic SME-scheme"). | O, USTDV |
| 26 | DE-213 | `b2b.details[5]` | **CLEARED WITH EDIT** | `'No platform or network is prescribed. Email, an electronic interface such as Peppol, download from a portal and other channels are all acceptable; the parties agree the channel. Where the B2B e-invoice obligation applies, the customer’s consent is not needed.'` FAQ Q8 (S-q): "sieht das Gesetz keinen bestimmten Weg vor, über den eine E‑Rechnung übermittelt werden muss" [the law prescribes no channel]; "Der Versand per E‑Mail, die Bereitstellung der Daten mittels einer elektronischen Schnittstelle, … oder der Download über ein Internetportal kommen demnach in Betracht" [email, an electronic interface … or download from a portal are possible]. § 14(1) sentence 5 (O): consent is needed "soweit keine Verpflichtung nach Absatz 2 Satz 2 Nummer 1 besteht" [unless the § 14(2) no. 1 obligation applies]. Peppol is not named; it is an example of an "elektronische Schnittstelle". | S, DE_FAQ |
| 27 | DE-215 | `b2b.formats` | **CLEARED** (L→S-q, plus O for the law) | FAQ Q7 (S-q): "Insbesondere die in Deutschland üblichen Formate XRechnung und ZUGFeRD ab Version 2.0.1 (mit Ausnahme der Profile MINIMUM und BASIC-WL) erfüllen die umsatzsteuerlichen Voraussetzungen für eine E‑Rechnung." BMF25 says the same (S-q): "ZUGFeRD ab der Version 2.0.1 – ausgenommen die Profile MINIMUM und BASIC-WL – beruht auf der Normenreihe EN 16931". The third format: § 14(1) sentence 6 no. 2 (O), a format agreed by both parties that allows extraction into an EN 16931 format. EC (O): "UBL 2.1 and UN/CEFACT CII syntaxes". | S, DE_FAQ |
| 28 | DE-216 | `b2b.channel` | **CLEARED WITH EDIT** | `channel: 'Any channel the parties agree: email, an electronic interface such as Peppol, or a portal'`. As row 26. | S, DE_FAQ |
| 29 | DE-218 | `b2c.details[0]` | **CLEARED WITH EDIT** | `'There is no general obligation to invoice a private individual. The exceptions are taxable work or services connected with real property, which must be invoiced within six months, and distance sales of goods into Germany, unless the supplier declares them under the OSS.'` § 14(2) no. 3 and § 14a(2): "Führt der Unternehmer eine Lieferung im Sinne des § 3c Absatz 1 im Inland aus, ist er zur Ausstellung einer Rechnung verpflichtet. Satz 1 gilt nicht, wenn der Unternehmer an dem besonderen Besteuerungsverfahren nach § 18j teilnimmt." The examples "building, repair or gardening" are not in the law. | O, USTG |
| 30 | DE-219 | `b2c.details[1]` | **CLEARED** (L→O) | § 14(1) sentence 5 (row 26) | O, USTG |
| 31 | DE-222 | `b2g.details[1]` | **CLEARED** (L→O) | ERechV § 4(1): "… grundsätzlich den Datenaustauschstandard XRechnung … in der jeweils aktuellen Fassung zu verwenden. Es kann auch ein anderer Datenaustauschstandard verwendet werden, wenn er den Anforderungen der europäischen Norm für die elektronische Rechnungsstellung entspricht." § 5(1) no. 1: "eine Leitweg-Identifikationsnummer" | O, ERECHV |
| 32 | DE-223 | `b2g.details[2]` | **CLEARED WITH EDIT** | `'Federal law does not bind the states. Each state sets its own rules for its authorities and municipalities, and state authorities must accept e-invoices. Check the rules of the state concerned.'` EC: "Länder level: not obliged by federal law."; "16 Länder within their local responsibilities, incl. the communes."; "Since 18 April 2020, authorities of the federated states are mandated to accept eInvoices." Drop "Several states also oblige suppliers": no state law was opened. | O, DE_EC |
| 33 | DE-224 | `b2g.formats` | **CLEARED WITH EDIT** | `formats: ['XRechnung', 'Another standard that meets EN 16931']` (ERechV § 4(1), row 31). EC also says ZUGFeRD 2.2.0 (Profile XRechnung) is accepted and Peppol BIS Billing 3.0 is supported. | O, ERECHV |
| 34 | DE-225 | `b2g.channel` | **CLEARED WITH EDIT** | `channel: 'Federal invoice portal OZG-RE, after registering a user account: upload, web form, email or Peppol'`. ERechV § 4(3): "… ein Verwaltungsportal des Bundes … zu nutzen. Voraussetzung … ist, dass der Rechnungssteller … sich zuvor mit einem Nutzerkonto … registriert." EC: "Transmission channels include upload, web forms, email, and Peppol."; "Authorities must offer Peppol as a transmission option, if automated exchange is possible." Drop "ZRE" (focus 4). | O, DE_EC |

Paste-ready B2G block (rows 32 to 34):

```js
b2g: {
  status: 'mandatory',
  headline: 'E-invoicing is mandatory for suppliers to federal authorities since 27 November 2020. Rules for states and municipalities differ by state.',
  details: [
    'Direct orders with an order value up to €1,000 are exempt.',
    'The invoice must be an XRechnung (or another EN 16931 format meeting the same requirements) and must quote the authority’s Leitweg-ID.',
    'Federal law does not bind the states. Each state sets its own rules for its authorities and municipalities, and state authorities must accept e-invoices. Check the rules of the state concerned.',
  ],
  formats: ['XRechnung', 'Another standard that meets EN 16931'],
  channel: 'Federal invoice portal OZG-RE, after registering a user account: upload, web form, email or Peppol',
},
```

### B. `src/de.js`: national fields

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 35 | DE-232 | `national[0]` | **CLEARED WITH EDIT** | `basis: 'ERechV § 5(1) no. 1; XRechnung'`. Note unchanged. ERechV § 5(1) no. 1 (O). BMF25 (S-q): "keine Angabe im Pflichtfeld „BT-10 Buyer reference“ in einer XRechnung" [no entry in the mandatory field BT-10 in an XRechnung]. FAQ Q6 (S): in B2G the field BT-10 holds the Leitweg-ID. | O, ERECHV |
| 36 | DE-233 | `national[1]` | **CLEARED WITH EDIT** | note: `'Mandatory in XRechnung. Between businesses no Leitweg-ID is needed: for VAT purposes a placeholder such as “-” is enough, or the buyer may set its own reference.'` FAQ Q6 (S-q): "Da im B2B-Bereich keine Leitweg-ID erforderlich ist, ist in diesen Fällen umsatzsteuerlich bereits die Angabe eines Platzhalters (z. B. „-“) ausreichend." Drop "ZUGFeRD does not require it": not found. | S, DE_FAQ |
| 37 | DE-234 | `national[2]` | **CLEARED WITH EDIT** | `{ label: 'Supplier email address', value: 'rechnung@example.de', bt: 'BT-43', basis: 'ERechV § 5(1) no. 4', note: 'Invoices to federal public buyers must give the supplier’s email (or De-Mail) address.', structuredOnly: true, only: ['b2g'], local: 'E-Mail-Adresse des Rechnungsstellers' }`. ERechV § 5(1) no. 4: "die De-Mail-Adresse oder eine E-Mail-Adresse des Rechnungsstellers". The XRechnung rule for name and telephone (BT-41, BT-42) could not be checked (xeinkauf.de blocked). The BT-43 mapping is the field name only, not a checked rule. | O, ERECHV |

### C. `src/de.js`: rules, requirement notes, sector notes, airline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 17 | DE-236 | `rules[1]` | **CLEARED** (L→O) | § 14(2) "innerhalb von sechs Monaten nach Ausführung der Leistung"; § 14a(1) sentence 2 and § 14a(3) "bis zum fünfzehnten Tag des Monats, der auf den Monat folgt" | O, USTG |
| 38 | DE-235 | `rules[0]` | **CLEARED WITH EDIT** | `{ title: 'Who must be invoiced', text: 'An invoice is mandatory for supplies to other businesses and to legal persons that are not businesses, unless the supply is exempt under section 4 nos. 8–29 UStG. Consumers must be invoiced for taxable work or services connected with real property, and for distance sales of goods into Germany unless the supplier uses the OSS.', law: 'Sections 14(2) and 14a(2) UStG' }`. § 14(2) nos. 1 to 3: "2. für eine Leistung an eine juristische Person, die nicht Unternehmer ist". "Legal entities" was too wide, and distance sales were missing. | O, USTG |
| 39 | DE-237 | `rules[2]` | **CLEARED** (L→O) | § 14a(5): "… ist er zur Ausstellung einer Rechnung mit der Angabe „Steuerschuldnerschaft des Leistungsempfängers“ verpflichtet …" | O, USTG |
| 40 | DE-238 | `rules[3]` | **CLEARED** (L→O) | § 12(1) 19%; § 12(2) no. 1 (Annex 2 goods: TEDB food and books 7.0), no. 11 (short-term accommodation), no. 15 "die Restaurant- und Verpflegungsdienstleistungen, mit Ausnahme der Abgabe von Getränken". The start date of 1 January 2026 was not re-checked: it is in the Monatsbericht, which is blocked. The rate itself is in force law. | O, USTG |
| 41 | DE-239 | `rules[4]` | **CLEARED** (L→O) | § 34a no. 5 UStDV ("… mit einem Hinweis darauf, dass … die Steuerbefreiung für Kleinunternehmer gilt"); last sentence: "immer als sonstige Rechnung". Receiving: EC (focus 1). | O, USTDV |
| 42 | DE-240 | `rules[5]` | **CLEARED** (L→O) | § 14(4) no. 10 "die Angabe „Gutschrift”"; § 14(2): "sofern dies vorher vereinbart wurde (Gutschrift)". Optional: add "agreed in advance". | O, USTG |
| 43 | DE-241 | `rules[6]` | **CLEARED** (L→O; "original form" S-q) | § 14b(1): "… acht Jahre aufzubewahren"; the two-year rule for a non-business recipient; § 14(4) no. 9. FAQ Q13 (S-q): "zumindest deren strukturierter Teil so aufzubewahren ist, dass er unversehrt in seiner ursprünglichen Form vorliegt" [at least the structured part must be kept intact in its original form]. | O, USTG |
| 44 | DE-242 | `rules[7]` | **CLEARED** (L→S-q) | FAQ Q12a (S-q): "Bei hybriden E-Rechnungen bilden nunmehr die im strukturierten Teil (z. B. XML) vorliegenden Rechnungsdaten den führenden Teil." [In hybrid e-invoices the data in the structured part now leads.] Definition: § 14(1) sentence 3 (O). | S, DE_FAQ |
| 45 | DE-252 | `reqNotes.sellerVat` | **CLEARED** (L→O) | § 14(4) no. 2: "die … vom Finanzamt erteilte Steuernummer oder die … vom Bundeszentralamt für Steuern erteilte Umsatzsteuer-Identifikationsnummer" | O, USTG |
| 46 | DE-253 | `reqNotes.supplyDate` | **CLEARED WITH EDIT** | `'Germany requires the time of supply on every invoice (section 14(4) no. 6 UStG). Stating the calendar month is enough (section 31(4) UStDV).'` Drop "even when it is the same as the invoice date": no opened text says it. § 31(4): "Als Zeitpunkt der Lieferung oder sonstigen Leistung … kann der Kalendermonat angegeben werden, in dem die Leistung ausgeführt wird." | O, USTDV |
| 47 | DE-254 | `reqNotes.lines` | **CLEARED WITH EDIT** | `'Goods must be described by quantity and customary trade name (handelsübliche Bezeichnung); services by their extent and type.'` § 14(4) no. 5: "die Menge und die Art (handelsübliche Bezeichnung) der gelieferten Gegenstände oder den Umfang und die Art der sonstigen Leistung". The "goods" example is not in the law. The researcher's sentence based on BMF26 Rn. 11 is left out (blocked for me). | O, USTG |
| 48 | DE-255 | `reqNotes.payment` | **CLEARED WITH EDIT** | `'Invoices to federal public buyers must give bank details and payment terms (ERechV § 5(1)). Any reduction of the price agreed in advance, such as an early-payment discount (Skonto), must be stated on the invoice unless it is already in the price (section 14(4) no. 7 UStG).'` ERechV § 5(1) "2. die Bankverbindungsdaten, 3. die Zahlungsbedingungen". § 14(4) no. 7 "… sowie jede im Voraus vereinbarte Minderung des Entgelts, sofern sie nicht bereits im Entgelt berücksichtigt ist". "Skonto" is an example, not a word in the law. The XRechnung rule could not be checked. | O, ERECHV |
| 49 | DE-243 | `sectorNotes.airlines.all[0]` | **CLEARED** (L→O) | § 26(3): "… dass die Steuer für grenzüberschreitende Beförderungen von Personen im Luftverkehr niedriger festgesetzt oder ganz oder zum Teil erlassen wird, soweit der Unternehmer keine Rechnungen mit gesondertem Ausweis der Steuer (§ 14 Abs. 4) erteilt hat." | O, USTG |
| 50 | DE-244 | `sectorNotes.retail.b2c[0]` | **CLEARED WITH EDIT** | `'Shops that record sales with an electronic till must give each customer a receipt (Belegausgabepflicht, § 146a(2) AO); the tax office can grant an exemption for sales of goods to many unknown persons. No VAT invoice is needed for a consumer.'` AO § 146a(2): "… (Belegausgabepflicht). Bei Verkauf von Waren an eine Vielzahl von nicht bekannten Personen können die Finanzbehörden … von einer Belegausgabepflicht nach Satz 1 befreien." | O, AO |
| 51 | DE-245 | `sectorNotes.retail.b2b[0]` | **CLEARED** (L→O) | § 33 UStDV (row 15 and its last sentence, row 25); § 14(2) no. 1 | O, USTDV |
| 52 | DE-246 | `sectorNotes.wholesale.b2b[0]` | **CLEARED WITH EDIT** | `'Wholesale invoices above €250 fall under the e-invoicing phase-in in full; invoices up to €250 may always be sent as another invoice.'` "Almost always above €250" is not sourced. | O, USTDV |
| 53 | DE-247 | `sectorNotes.construction.b2b[0]` | **CLEARED** (L→O) | § 13b(2) no. 4 "Bauleistungen …"; § 13b(5) sentence 2: the customer is liable "wenn er ein Unternehmer ist, der nachhaltig entsprechende Leistungen erbringt"; § 14a(5) | O, USTG |
| 54 | DE-248 | `sectorNotes.construction.b2c[0]` | **CLEARED** (L→O) | § 14(2) no. 3, § 14(4) no. 9, § 14b(1) | O, USTG |
| 55 | DE-249 | `sectorNotes.hospitality.all[0]` | **CLEARED** (L→O) | § 12(2) nos. 11 and 15; § 14(4) no. 7 "das nach Steuersätzen und einzelnen Steuerbefreiungen aufgeschlüsselte Entgelt" and no. 8 | O, USTG |
| 56 | DE-250 | `sectorNotes.ecommerce.b2c[0]` | **CLEARED WITH EDIT** | `'Domestic online sales to German consumers need no VAT invoice. Distance sales of goods into Germany from another member state must be invoiced unless the supplier declares them under the OSS.'` § 14a(2) (row 29). "Most webshops send one" is not sourced. | O, USTG |
| 57 | DE-251 | `sectorNotes.services.b2b[0]` | **CLEARED WITH EDIT** | `'The time of supply may be given as the calendar month in which the service is performed (section 31(4) UStDV).'` "State the period covered" is not in the law. The researcher's "Sammelrechnung" sentence rests on the FAQ, which I did not see, so it is left out. | O, USTDV |
| 58 | DE-256 | `airline` | **CLEARED** (L→O) | International: § 26(3). `domesticRate: null` stays. § 12(2) no. 10 does not list air transport, but I do not fill 19% from that absence (same standard as focus 5). | O, USTG |

### D. `src/de.js`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 71 | DE-257 | `sources[0]` (BMF FAQ) | **CLEARED** (S only) | The search shows the title "Fragen und Antworten zur Einführung der obligatorischen (verpflichtenden) E-Rechnung zum 1. Januar 2025". I could not open the page (bot check). The `type: 'O'` in src rests on the researcher's opening on 30 Nov. I leave it to the lead; my record is S. | S, DE_FAQ |
| 72 | DE-258 | `sources[1]` (BMF letter 15 Oct 2026) | **CLEARED** (S only) | The search shows the PDF at the src URL under the title "Einführung der obligatorischen elektronischen Rechnung bei Umsätzen zwischen in-ländischen Unternehmern ab dem 1. Januar 2025". Not opened (bot check). | S, DE_BMF26 |
| 73 | DE-259 | `sources[2]` | **CLEARED** (S→O) | Opened; carries § 27(38) | O, U27 |
| 74 | DE-260 | `sources[3]` (xeinkauf.de) | **NOT YET CHECKED** | Proxy 403. No one has opened it, so change `type: 'O'` to `type: 'S'` (or drop `type`) until it is opened. EC (O) confirms the role: KoSIT "serves as the German Peppol Authority". | none |
| 75 | DE-261 | `sources[4]` | **CLEARED** (S→O) | Opened, 200 | O, DE_EC |
| 76 | DE-262 | `sources[5]` | **CLEARED WITH EDIT** | Opened, 200. Add `type: 'O'`. | O, U14 |

### E. `src/checklists.js` and `src/timeline.js`

| Row | Ledger | Key | Verdict | Paste-ready text / evidence |
|---|---|---|---|---|
| 18 | DE-263 | `de-1` | **CLEARED** (S→O, formats S-q) | EC: receive from 1 Jan 2025 (O). Formats: FAQ Q7 (S-q, row 27). Optional addition (FAQ Q8, S-q): "Dazu reicht bereits ein E‑Mail‑Postfach aus." [An email inbox is enough.] EC (O) says the same: "simply providing an email address is sufficient". Suggested `source: 'European Commission, eInvoicing in Germany; BMF e-invoicing FAQ'`. |
| 19 | DE-264 | `de-2` | **CLEARED** (S→O) | § 27(38) no. 2. The source "Section 27(38) UStG" is right. Add `check: { type: 'O', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', checked: '2026-12-08', ref: 'CV-DE row 19' }`. |
| 20 | DE-265 | `de-3` | **CLEARED** (S→O) | As row 19, with `ref: 'CV-DE row 20'`. |
| 21 | DE-266 | `de-4` | **CLEARED WITH EDIT** (record and source) | Text unchanged. `source: 'Section 14b(1) UStG'`, `check: { type: 'O', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', ref: 'CV-DE row 21' }`. § 14b(1): "… acht Jahre aufzubewahren." Drop "as amended by BEG IV": the amending act was not opened (§ 27(40) only says the eight-year rule applies "in der ab dem 1. Januar 2025 geltenden Fassung"). |
| (22) | DE-267 | `de-5` (O; outside the ledger scope) | note only | ERechV § 5(1) no. 1 is now O (I opened it). Optional: `source: 'ERechV section 11(3) (date) and section 5(1) no. 1 (Leitweg-ID)'`. |
| 12 | DE-770 | `de-2027` | **CLEARED** (S→O) | The facts rest on § 27(38) no. 2 and EC. I could not open the FAQ named as the source (bot check). Suggested: `source: { label: '§ 27(38) UStG (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', type: 'O', conf: 'high' }`, or keep the FAQ link once it can be opened. |
| 13 | DE-773 | `de-2028` | **CLEARED** (S→O) | As row 12 |

### F. `src/legal.js` → `de`

All filled rows: `checked: '2026-12-08'`, `checkType: 'O'`. Rows 60, 62 to 64, 66, 67, 69 and 70 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 59 | DE-823 | `main` | **CLEARED** (S→O) | Unchanged. Optional: `lastAmendment: { text: 'Art. 5 of the Act of 29 June 2026 (BGBl. 2026 I Nr. 197)', checked: '2026-12-08' }` (USTG header, O). |
| 60 | DE-824 | `content` | **CLEARED WITH EDIT** | `content: { art: '§ 14(4) UStG (mandatory invoice details); § 14a UStG (additional details in special cases)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` |
| 61 | DE-825 | `deadline` | **CLEARED** (S→O) | Text unchanged; set `checked: '2026-12-08', checkType: 'O'` (url U14 already in place). |
| 62 | DE-826 | `simplified` | **CLEARED WITH EDIT** | `simplified: { art: '§ 33 UStDV (invoices up to EUR 250 in total; not for §§ 3c, 6a and 13b supplies; may always be sent as another invoice)', url: 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html', checked: '2026-12-08', checkType: 'O' },` § 33 sentence 3: "Die Sätze 1 und 2 gelten nicht für Rechnungen über Leistungen im Sinne der §§ 3c, 6a und 13b des Gesetzes." |
| 63 | DE-827 | `retention` | **CLEARED WITH EDIT** | `retention: { art: '§ 14b(1) UStG (eight years from the end of the calendar year of issue; two years for a non-business recipient of work on real property)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` |
| 64 | DE-828 | `einvoice` | **CLEARED WITH EDIT** | `einvoice: { art: '§ 14(1) and (2) sentence 2 no. 1 UStG (structured e-invoice between businesses established in Germany); § 27(38) UStG (transition to 31 December 2026, and to 31 December 2027 for prior-year total turnover up to EUR 800,000 and for EDI)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` |
| 65 | DE-829 | `reverse` | **CLEARED** (S→O; optional addition) | Base text "section 13b UStG" is right (heading "§ 13b Leistungsempfänger als Steuerschuldner"). Set `url`, `checked: '2026-12-08'`, `checkType: 'O'`. Optional line: `reverse: { art: '§ 13b UStG (recipient liable for the tax); § 14a(5) UStG (invoice wording)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` |
| 66 | DE-830 | `rates` | **CLEARED WITH EDIT** | `rates: { art: '§ 12(1) UStG (19%); § 12(2) UStG and Annex 2 (7%); § 12(3) UStG (0%)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` TEDB (O): the 0% row cites "Article 12 paragraph 3 of the German VAT Act". |
| 67 | DE-831 | `oss` | **CLEARED WITH EDIT** | `oss: { art: '§ 18j UStG (union scheme; the Federal Central Tax Office, BZSt, is the competent authority in Germany)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` § 18j(1): "zuständige Finanzbehörde im Inland ist insoweit das Bundeszentralamt für Steuern". |
| 68 | DE-832 | `smallbiz` | **CLEARED** (S→O) | Text unchanged. § 19(1): "… im vorangegangenen Kalenderjahr 25 000 Euro nicht überschritten hat und im laufenden Kalenderjahr 100 000 Euro nicht überschreitet." § 34a UStDV "Rechnungen von Kleinunternehmern". Set `url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O'`. |
| 69 | DE-833 | `reporting` | **CLEARED WITH EDIT** | `reporting: { art: '§ 18a UStG (recapitulative statement to the BZSt by the 25th day after each month, or each quarter for services). No transaction-reporting system yet', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` § 18a(1) "bis zum 25. Tag nach Ablauf jedes Kalendermonats"; § 18a(2) "jedes Kalendervierteljahres" for § 3a(2) services. EC (O): "Currently, there is no real-time reporting system in Germany." I left out the researcher's "the Government will propose the law later" (FAQ Q1, not seen). |
| 70 | DE-834 | `penalties` | **CLEARED WITH EDIT** | `penalties: { art: '§ 26a(2) nos. 1–3 and (3) UStG (failure to issue an invoice, or to keep it for eight years: fine up to EUR 5,000; consumer two-year retention: up to EUR 1,000). Issuing another invoice instead of a required e-invoice is not an offence (BMF letter of 15 October 2026)', url: 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html', checked: '2026-12-08', checkType: 'O' },` § 26a(3): "… in den Fällen des Absatzes 2 Nummer 3 mit einer Geldbuße bis zu tausend Euro, in den übrigen Fällen des Absatzes 2 mit einer Geldbuße bis zu fünftausend Euro". The BMF part is S-p (focus 3). |

Optional: the UStDV rule row may carry "last amended by Art. 7 of the Ordinance of 19 December 2025 (BGBl. 2025 I Nr. 372)" (USTDV header, O).

### G. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 77 | DE-1186 | `PORTALS.DE` | **NOT YET CHECKED** | www.bzst.de: proxy 403. § 18j(1) (O) makes the BZSt the competent authority, but the URL is unchecked. No change, no record. |
| 81 | DE-1298 | `medicines.DE` | **REJECTED** (lead decision) | Focus check 5. Keep "not yet source-checked". |

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification DE (docs/country-verify/de-verified.md), checked 8 December 2026.
// O = opened; S = search extract (bundesfinanzministerium.de served a bot check: rows 11, 26 to 28, 36, 44, 71, 72).
const DE_USTG = 'https://www.gesetze-im-internet.de/ustg_1980/BJNR119530979.html';
const DE_U27 = 'https://www.gesetze-im-internet.de/ustg_1980/__27.html';
const DE_U14 = 'https://www.gesetze-im-internet.de/ustg_1980/__14.html';
const DE_USTDV = 'https://www.gesetze-im-internet.de/ustdv_1980/BJNR023590979.html';
const DE_ERECHV = 'https://www.gesetze-im-internet.de/erechv/BJNR355500017.html';
const DE_AO = 'https://www.gesetze-im-internet.de/ao_1977/__146a.html';
const DE_EC = `${EC}467108886/eInvoicing+in+Germany`;
const DE_FAQ = 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html';
const DE_BMF26 = 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile';
const cvde = (type, url, row) => recAt(type, url, `CV-DE row ${row}`, '2026-12-08');
const CV_DE = { DE: {
  'b2b.status': cvde('O', DE_EC, 1), 'timeline[1]': cvde('O', DE_EC, 5), 'timeline[3]': cvde('O', DE_U27, 7), 'timeline[4]': cvde('O', DE_U27, 8),
  'b2b.details[0]': cvde('O', DE_USTG, 23), 'b2b.details[1]': cvde('O', DE_U27, 24), 'b2b.details[2]': cvde('O', DE_U27, 9),
  'b2b.details[3]': cvde('O', DE_U27, 10), 'b2b.details[4]': cvde('O', DE_USTDV, 25), 'b2b.details[5]': cvde('S', DE_FAQ, '26 (as edited)'),
  'b2b.details[6]': cvde('S', DE_BMF26, '11 (S-p)'), 'b2b.formats': cvde('S', DE_FAQ, 27), 'b2b.channel': cvde('S', DE_FAQ, '28 (as edited)'),
  'b2c.details[0]': cvde('O', DE_USTG, '29 (as edited)'), 'b2c.details[1]': cvde('O', DE_USTG, 30),
  'b2g.details[0]': cvde('O', DE_ERECHV, 16), 'b2g.details[1]': cvde('O', DE_ERECHV, 31), 'b2g.details[2]': cvde('O', DE_EC, '32 (as edited)'),
  'b2g.formats': cvde('O', DE_ERECHV, '33 (as edited)'), 'b2g.channel': cvde('O', DE_EC, '34 (as edited)'),
  simplified: cvde('O', DE_USTDV, 15),
  'national[0]': cvde('O', DE_ERECHV, '35 (as edited)'), 'national[1]': cvde('S', DE_FAQ, '36 (as edited)'), 'national[2]': cvde('O', DE_ERECHV, '37 (as edited)'),
  'rules[0]': cvde('O', DE_USTG, '38 (as edited)'), 'rules[1]': cvde('O', DE_USTG, 17), 'rules[2]': cvde('O', DE_USTG, 39), 'rules[3]': cvde('O', DE_USTG, 40),
  'rules[4]': cvde('O', DE_USTDV, 41), 'rules[5]': cvde('O', DE_USTG, 42), 'rules[6]': cvde('O', DE_USTG, 43), 'rules[7]': cvde('S', DE_FAQ, 44),
  'reqNotes.sellerVat': cvde('O', DE_USTG, 45), 'reqNotes.supplyDate': cvde('O', DE_USTDV, '46 (as edited)'),
  'reqNotes.lines': cvde('O', DE_USTG, '47 (as edited)'), 'reqNotes.payment': cvde('O', DE_ERECHV, '48 (as edited)'),
  'sectorNotes.airlines.all[0]': cvde('O', DE_USTG, 49), 'sectorNotes.retail.b2c[0]': cvde('O', DE_AO, '50 (as edited)'),
  'sectorNotes.retail.b2b[0]': cvde('O', DE_USTDV, 51), 'sectorNotes.wholesale.b2b[0]': cvde('O', DE_USTDV, '52 (as edited)'),
  'sectorNotes.construction.b2b[0]': cvde('O', DE_USTG, 53), 'sectorNotes.construction.b2c[0]': cvde('O', DE_USTG, 54),
  'sectorNotes.hospitality.all[0]': cvde('O', DE_USTG, 55), 'sectorNotes.ecommerce.b2c[0]': cvde('O', DE_USTG, '56 (as edited)'),
  'sectorNotes.services.b2b[0]': cvde('O', DE_USTDV, '57 (as edited)'), airline: cvde('O', DE_USTG, 58),
  'sources[0]': cvde('S', DE_FAQ, 71), 'sources[1]': cvde('S', DE_BMF26, 72), 'sources[2]': cvde('O', DE_U27, 73),
  'sources[4]': cvde('O', DE_EC, 75), 'sources[5]': cvde('O', DE_U14, '76 (as edited)'),
} };
// add CV_DE to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_DE]
```

- Apply each text edit together with its record (rows 26, 28, 29, 32 to 38, 46 to 48, 50, 52, 56, 57 and 76; rows 21 and 60 to 70 are in other files).
- Add `STATUS_TYPE.DE = 'O'` and set `STATUS_CHECKED.DE = '2026-12-08'` (row 1).
- Before merging, check that the profile reads the `reqNotes.*`, `sectorNotes.*`, `national[n]` and `sources[n]` keys. The NL batch uses all of them except `reqNotes.*`.
- `sources[3]` (row 74): no record; set `type: 'S'` or remove it. `PORTALS.DE` (row 77) and `medicines.DE` (row 81): no record.
- Checklist and timeline records go in those files (section E). Legal topics carry `checked` and `checkType` in `src/legal.js` (section F).

---

## Pro version facts (Germany)

Only what the official sources show. "O" = opened by me; "S-q" = verbatim search extract (bundesfinanzministerium.de served a bot check).

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | Receiving from 1 January 2025 | **CLEARED** (O; S-q) | "Every business established in Germany must be able to receive e-invoices from 1 January 2025. An email inbox is enough." EC (O): "companies must be able to receive EN-compliant eInvoices as of 1 January 2025"; "simply providing an email address is sufficient to meet the eInvoice reception requirement". FAQ Q8 (S-q): "Allerdings muss ein Unternehmen seit dem 1. Januar 2025 den Empfang einer E-Rechnung sicherstellen. Dazu reicht bereits ein E‑Mail‑Postfach aus." The issuing exemptions (row P1.3) do not cover receiving. |
| P1.2 | Issuing transition, 2027 and 2028 | **CLEARED** (O) | "From 1 January 2025 a domestic B2B invoice must in principle be an e-invoice (§ 14(2) sentence 2 no. 1 UStG). Transition (§ 27(38) UStG): for supplies in 2025 and 2026, paper or (with the customer's consent) another electronic format may be used until 31 December 2026. For supplies in 2027 this continues until 31 December 2027 if the issuer's total turnover in the previous year was not more than €800,000, and for EDI invoices (with consent). Supplies from 1 January 2028 need an e-invoice." Quotes in focus check 1. |
| P1.3 | Who is outside the issuing duty | **CLEARED** (O) | "No e-invoice duty for: supplies exempt under § 4 nos. 8–29 UStG (§ 14(2)); invoices up to €250 (§ 33 UStDV); tickets (§ 34 UStDV); small businesses under § 19 UStG (§ 34a UStDV); supplies to consumers and to non-business legal persons (§ 14(2) sentence 2 no. 1 covers only supplies to a business)." |
| P2.1 | Formats | **CLEARED** (O; S-q) | "An e-invoice must follow EN 16931 with a syntax on the Directive 2014/55/EU list, or another format the parties agree that can be extracted without loss into an EN 16931 format (§ 14(1) sentence 6 UStG). XRechnung, and ZUGFeRD from version 2.0.1 except the MINIMUM and BASIC-WL profiles, meet the VAT rules (BMF)." § 14(1) sentence 6 no. 1 "… muss der europäischen Norm für die elektronische Rechnungsstellung und der Liste der entsprechenden Syntaxen gemäß der Richtlinie 2014/55/EU … entsprechen"; no. 2 (agreed format, "richtige und vollständige Extraktion"). FAQ Q7 and BMF25 (S-q) as row 27. EC (O): "UBL 2.1 and UN/CEFACT CII syntaxes". |
| P2.2 | Hybrid invoices | **CLEARED** (S-q) | "In a hybrid invoice (such as ZUGFeRD) the structured XML part prevails over the PDF image." FAQ Q12a as row 44. |
| P2.3 | Retention of e-invoices | **CLEARED** (O; S-q) | "Keep invoices for 8 years (§ 14b(1) UStG); keep at least the structured part of an e-invoice intact in its original form (BMF)." Row 43. |
| P3.1 | Tax-authority portal for invoice uploads | **CLEARED** (as a non-finding) | "No official source shows a tax-authority portal that accepts invoice uploads. Germany has no real-time or transaction reporting. B2B e-invoices go directly between the parties, by any channel they agree." EC (O): "VAT Real-time reporting system mandate … NO"; "Currently, there is no real-time reporting system in Germany." UStG (O): § 14 sets no submission to the tax office; the only invoice-related return to the BZSt is the recapitulative statement (§ 18a). FAQ Q8 (S-q): channels are agreed between the parties. OZG-RE (P4.1) is a federal procurement platform for invoices to public buyers, not a tax portal. |
| P4.1 | B2G federal channel | **CLEARED WITH CHANGE** | "Suppliers to federal authorities must use the federal invoice portal OZG-RE after registering a user account (ERechV § 4(3)). Channels: upload, web form, email and Peppol; authorities must offer Peppol where automated exchange is possible. The authority's Leitweg-ID routes the invoice. Direct orders up to €1,000 are exempt (ERechV § 3(3))." EC (O) and ERechV (O), quotes in rows 16 and 34. **Do not name ZRE as a current channel.** e-rechnung-bund.de (S, paraphrase; host blocked) says ZRE was merged into OZG-RE in September 2025 and switched off at the end of 2025. |
| P4.2 | B2G format and content | **CLEARED** (O) | "XRechnung in principle, or another standard that meets EN 16931 (ERechV § 4(1)). Besides the VAT details, the invoice must give the Leitweg-ID, bank details, payment terms and the supplier's email address (ERechV § 5(1)), plus the supplier number and order number if the buyer supplied them (§ 5(2))." EC (O) adds: "ZUGFeRD 2.2.0 (Profile XRechnung) is also accepted. Peppol BIS Billing 3.0 is additionally supported." |
| P4.3 | Peppol and the states | **CLEARED** (O) | "KoSIT maintains XRechnung and is the German Peppol Authority. The states set their own rules; 5 states also use OZG-RE." EC: "KoSIT … serves as the German Peppol Authority"; "The OZG-RE platform is not only used by the federal Government (270 admin. federal bodies are connected) but also 5 Bundesländer". The KoSIT Peppol pages (xeinkauf.de) were not opened. |

Pro totals: 10 rows: 9 cleared (one of them a non-finding), 1 cleared with change, 0 rejected.

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 42 | DE-207, 208, 209, 210, 211, 212, 214, 215, 219, 221, 222, 226, 228, 230, 231, 236, 237, 238, 239, 240, 241, 242, 243, 245, 247, 248, 249, 252, 256, 257, 258, 259, 261, 263, 264, 265, 770, 773, 823, 825, 829, 832 |
| CLEARED WITH EDIT | 27 | DE-213, 216, 218, 223, 224, 225, 232, 233, 234, 235, 244, 246, 250, 251, 253, 254, 255, 262, 266, 824, 826, 827, 828, 830, 831, 833, 834 |
| REJECTED | 1 | DE-1298 (medicines, lead decision) |
| NOT YET CHECKED | 2 | DE-260 (xeinkauf.de blocked), DE-1186 (bzst.de blocked) |

42 + 27 + 1 + 2 = 72 in-scope ledger items (the 13 O items are out of scope).

Evidence: of the 42 cleared, 37 carry an O record and 5 an S record: DE-214 (S-p), DE-257 and DE-258 (title extracts), and DE-215 and DE-242 (S-q, with the law opened as O). DE-241 and DE-263 are O records with an S-q part. Among the 27 edits, DE-213, 216 and 233 rest on S-q, and the rest on O.

**DE verified: 42 cleared (37 O, 5 S), 27 cleared with edit, 1 rejected, 2 still not yet checked.**

Pro version facts (not ledger items): 10 rows: 9 cleared, 1 cleared with change, 0 rejected.

Researcher findings I changed:
- DE-214, 257, 258: researcher O, now S (BMF bot check for me).
- DE-253 (time-of-supply wording) and DE-246 (wholesale "almost always"): researcher CONFIRMED, now edits that drop the unsourced phrases.
- DE-216: researcher CONFIRMED, now an edit (Peppol is an example of an interface, not named by the BMF).
- DE-232 and DE-233: the XRechnung BT-10 rule is now supported by a BMF25 extract (S-q); researcher left it open.
- DE-225 and Pro P4.1: ZRE is not merely "not found". Official extracts say it was merged into OZG-RE in September 2025.
- DE-833: the researcher's "the Government will propose the law later" (FAQ Q1) is dropped as unseen. DE-255, 254 and 251: the BMF26 and FAQ sentences are dropped for the same reason.
- DE-1298: researcher CORRECTED (medium), now REJECTED pending a lead decision. TEDB's pharmaceutical row shows 7.0.

## Still open

1. **bundesfinanzministerium.de bot check.** Re-open the FAQ, BMF26 and the Monatsbericht when they serve normally. That would upgrade DE-213, 214, 215, 216, 233, 242, 257 and 258 to O, and confirm the 1 January 2026 date for restaurant meals (DE-238).
2. **DE-1298 medicines:** a lead decision on the "closed list, read in full" standard (as for DK in PR-A; MT-1360 was rejected). Note the TEDB 7.0 pharmaceutical row.
3. **xeinkauf.de (KoSIT):** needed for the XRechnung rules (BG-6 name and telephone, DE-234) and DE-260.
4. **www.bzst.de:** PORTALS.DE (DE-1186).
5. **e-rechnung-bund.de:** confirm the ZRE consolidation date (19 or 20 September 2025) before any text mentions it.
6. **Shared scratchpad:** the researcher's saved copies of the BMF pages sit in `de/` in the shared scratchpad. Verifiers should not read them. Consider giving each agent its own folder.
