# AT Austria: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for AT. I shared no notes with the researcher.
Input:
- `docs/country-verify/at-research.md` (38 ledger items, written 8 December 2026).
- The 38 AT items in `docs/verification-ledger.json`. 37 of them are S or L and in scope. AT-1 (standard rate, O) is out of scope; I re-read § 10(1) UStG in passing ("Die Steuer beträgt für jeden steuerpflichtigen Umsatz 20% der Bemessungsgrundlage"), and it stands.
- The current text in `src/others.js` (`AT`), `src/legal.js` (`at`), `src/oss.js` (PORTALS.AT, PORTAL_CHECK.AT), `src/products.js` (AT cells and their PR-A records) and `src/verified.js` (STATUS_KEYS.AT, STATUS_CHECKED.AT). AT has no entries in `src/checklists.js` or `src/timeline.js`. The src text has not changed since the research quotes it.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 38), so each row can be traced back. Records use `ref: 'CV-AT row n'`.

**Method.**
- I opened every source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder. I did not reuse the researcher's quotes or read the researcher's saved copies (`at/*.txt`).
- **Blocked hosts.** As instructed, I tried each Austrian government host once. All were refused by the proxy with `CONNECT tunnel failed, response 403`: www.usp.gv.at, www.erechnung.gv.at, test.erechnung.gv.at, www.e-rechnung.gv.at, www.bmf.gv.at, findok.bmf.gv.at, www.oesterreich.gv.at and www.parlament.gv.at. www.ebinterface.at and vat-one-stop-shop.ec.europa.eu were refused the same way. I did not work around any refusal. Only www.ris.bka.gv.at answered. For the refused hosts I used web-search extracts only (type **S**). An S item clears only on a verbatim extract (S-q) or on two official extracts that agree (S-p, medium).
- No personal data was sent. I edited no code, data or tests, and I ran no state-changing git.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| USTG | https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873 | 200. "Umsatzsteuergesetz 1994 - Bundesrecht konsolidiert, Fassung vom 09.12.2026". "StF: BGBl. Nr. 663/1994". Last amendment listed: "BGBl. I Nr. 62/2026". Annexes 1 to 3 included. |
| BMR | https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004929 | 200. "Umsatzsteuergesetz 1994 – Anhang (Binnenmarkt)", Fassung vom 09.12.2026 |
| ERECHV | https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167 | 200. "e-Rechnungsverordnung … StF: BGBl. II Nr. 505/2012", Fassung vom 09.12.2026 |
| IKT | https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805 | 200. "IKT-Konsolidierungsgesetz – IKTKonG StF: BGBl. I Nr. 35/2012"; amended by BGBl. I Nr. 104/2018 |
| BVERGG | https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20010295&Paragraf=368 | 200. BVergG 2018 § 368 |
| FINSTRG | https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003898 | 200. Finanzstrafgesetz, whole act |
| ERV-E | https://www.ris.bka.gv.at/Dokumente/Begut/BEGUT_COO_2026_100_2_815488/COO_2026_100_2_817462.html | 200. Review draft of the e-Rechnungsverordnung with Vorblatt and Erläuterungen. A draft: used only for the official description of channels and the order reference, never as law. |
| AT_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria | 200. "last updated by Karen GRAY on Oct 19, 2026"; footer "Last updated: Oct 16, 2026". **Labelled "NO VERIFICATION"** (the DE page is labelled "VERIFIED"). |
| CS26 | https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/956171272/2026+Austria+2026+eInvoicing+Country+Sheet | 200. Same text as AT_EC, also "NO VERIFICATION". **Not an independent second source.** |

Search extracts (type S; the hosts refused the proxy):

| Tag | URL | What the extract gives |
|---|---|---|
| USP_ER | https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung.html | Title "e-Rechnung". Verbatim (S-q): "Das leistende Unternehmen darf eine Rechnung gemäß § 11 UStG auch elektronisch per E-Mail, als E-Mail-Anhang, Web-Download, PDF oder Textdatei übermitteln. Voraussetzung ist, dass die Leistungsempfängerin/der Leistungsempfänger dieser Art der Rechnungslegung zustimmt." |
| USP_OEV | https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung-an-die-oeffentliche-verwaltung.html | Title "e-Rechnung an die öffentliche Verwaltung". An exact-phrase search for "Von den Bundesdienststellen werden keine Papierrechnungen mehr akzeptiert" returns this page (S-q). Paraphrase: mandatory since 1 January 2014; foreign suppliers as far as technically possible. |
| USP_OSS | https://www.usp.gv.at/en/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/Umsatzsteuer-One-Stop-Shop.html | Title "Value Added Tax One Stop Shop" at the exact src URL. Paraphrase: an electronic portal to declare and pay EU VAT from 1 July 2021; registration through FinanzOnline. |
| ERB | https://www.erechnung.gv.at/erb/tec_formats (and …/go/ubl) | Paraphrase only, one source: ebInterface 4.3, 5.0, 6.0 and 6.1 and UBL 2.1; ebInterface not over Peppol; order reference in UBL at /Invoice/OrderReference/ID (BT-13). **Not enough to clear anything on its own.** I found no extract for the error message "Es muss eine Auftragsreferenz angegeben werden", the Peppol ID "9915:b" or "BIS v3". |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.usp.gv.at | proxy `CONNECT tunnel failed, response 403` (AT-14, AT-15, AT-1176 stay S) |
| www.erechnung.gv.at, test.erechnung.gv.at, www.e-rechnung.gv.at | proxy 403 (formats detail, Peppol ID, error list) |
| www.bmf.gv.at, findok.bmf.gv.at | proxy 403 (national statement on B2B plans; UStR) |
| www.oesterreich.gv.at, www.parlament.gv.at, www.ebinterface.at | proxy 403 |
| vat-one-stop-shop.ec.europa.eu | proxy 403 |
| www.ris.bka.gv.at | **works** (all law in this file is O from RIS) |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **B2G start date: 1 January 2014, not 18 April 2020 (CLEARED, O).** IKT § 7(1): "§ 5 ist auf Sachverhalte anzuwenden, die sich nach dem 31. Dezember 2013 ereignen." ERECHV § 6: "Diese Verordnung tritt mit 1. Jänner 2014 in Kraft." ERV-E notes on § 6: "Rechnungen an Bundesdienststellen mit einem Rechnungsdatum ab 1. Jänner 2014 elektronisch auszustellen und zu übermitteln sind." AT_EC says "Since 18 April 2020, all suppliers … must submit structured electronic invoices to central government entities". That date is the BVergG 2018 § 368 **receiving** duty: "Tritt … für alle übrigen Auftraggeber mit 18. April 2020 in Kraft"; § 368 obliges the "Auftraggeber" to "entgegenzunehmen und zu verarbeiten" EN 16931 invoices "bei Vergabeverfahren im Oberschwellenbereich". The Commission page is unverified by its own label. No src change.
2. **"Rejected" (AT-8) is not in the law.** IKT § 5(5): "Erst nach einer bei der Einbringung durchgeführten Prüfung auf formale Fehlerfreiheit und der damit erfolgten Übernahme durch die Bundesdienststelle gilt die e-Rechnung als ordnungsgemäß eingebracht." I found no extract of the portal's error message, so the paste text drops "rejected".
3. **PDF needs consent (AT-3).** § 11(2) UStG: "Als Rechnung gilt auch eine elektronische Rechnung, sofern der Empfänger dieser Art der Rechnungsausstellung zustimmt. Eine elektronische Rechnung ist eine Rechnung, die in einem elektronischen Format ausgestellt und empfangen wird." USP_ER (S-q) names "PDF" expressly with the consent condition. For B2G the definition is narrower: ERECHV § 2(1) "in einem strukturierten elektronischen Format", so a PDF is never a B2G e-invoice.
4. **B2G formats (AT-9): Peppol BIS Billing 3.0 is not cleared.** ERECHV § 5(1) leaves formats to the BMF. AT_EC (O): "The accepted formats include ebInterface (versions 4.3, 5, and 6) and UBL, with Peppol primarily used for cross-border transactions." The BIS v3 and ebInterface 6.1 details rest on one paraphrase (ERB) and are left out.
5. **BT-13 (AT-13).** No opened page maps the order reference to BT-13. One ERB paraphrase does. As in CV-DE row 37, `bt` may stay as a field label only; the record does not cover it.
6. **The Commission page is labelled "NO VERIFICATION".** CS26 is the same text. Where AT_EC is the only O source (AT-2, AT-5, AT-16, formats), it is still an official Commission page and clears under the brief, but the lead may want to know.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `AT`: status, simplified, timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | AT-2 | `b2b.status` (+ headline) | **CLEARED** (S→O) | AT_EC: "Business-to-Business (B2B) mandate … NO"; "There is no business-to-business (B2B) eInvoicing mandate."; "Next steps: Currently, no next step has been shared." § 11(2) UStG still requires the recipient's consent (focus 3). "None announced" rests on the Commission and on the BMF being unreachable; nothing official I found announces one. | O, AT_EC |
| 2 | AT-5 | `b2c.status` | **CLEARED** (S→O) | AT_EC: "There is no business-to-consumer (B2C) eInvoicing mandate." | O, AT_EC |
| 3 | AT-6 | `b2g.status` (+ headline) | **CLEARED** (S→O) | Focus 1. IKT § 5(2): "Im Waren- und Dienstleistungsverkehr mit Bundesdienststellen sind alle Vertragspartnerinnen oder Vertragspartner von Bundesdienststellen oder deren sonstige Berechtigte zur Ausstellung und Übermittlung von e-Rechnungen gemäß Abs. 1 verpflichtet." Optional precision (not counted): foreign suppliers "nach Maßgabe der technischen Möglichkeiten" (IKT § 5(3)); not for "Bar- und Sofortzahlungen" (ERECHV § 1(4)). | O, IKT |
| 4 | AT-12 | `timeline[0]` | **CLEARED** (S→O) | ERECHV § 6; IKT § 7(1) (focus 1). | O, ERECHV |
| 5 | AT-11 | `simplified` | **CLEARED** (S→O) | § 11(6) UStG: "Bei Rechnungen, deren Gesamtbetrag 400 Euro nicht übersteigt … genügen neben dem Ausstellungsdatum folgende Angaben: … 4. das Entgelt und der Steuerbetrag … in einer Summe und 5. der Steuersatz." "Gesamtbetrag" = total including VAT. Not allowed where an invoice is due for supplies in another member state ("ist eine vereinfachte Rechnungsausstellung ausgeschlossen"). | O, USTG |

### B. `src/others.js` → `AT`: B2B and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 20 | AT-3 | `b2b.details[0]` | **CLEARED WITH EDIT** | `'Paper invoices remain valid. An electronic invoice, including a PDF sent by email, counts as an invoice only if the customer agrees (§ 11(2) UStG).'` Focus 3. | O, USTG |
| 21 | AT-4 | `b2b.formats` | **CLEARED WITH EDIT** | `formats: ['Any electronic format the customer agrees to (voluntary)', 'ebInterface (the Austrian e-invoicing standard)']`. § 11(2) sets no format ("in einem elektronischen Format"). AT_EC: "Private suppliers are not legally required to issue eInvoices under EN 16931"; "the Austrian eInvoicing standard ebInterface". No official page names Peppol BIS for B2B. | O, USTG |
| 22 | AT-7 | `b2g.details[0]` | **CLEARED** (L→O) | ERECHV § 5(2): "… der folgenden - vom Bundesministerium für Finanzen zur Verfügung gestellten - Übertragungswege zu bedienen: 1. Unternehmensserviceportal (USP) des Bundes oder 2. Pan-European Public Procurement OnLine (PEPPOL)- Transport-Infrastruktur." AT_EC: "Austria uses the Business Service Portal (USP) and the federal eInvoicing platform e-Rechnung.gv.at as central channels". Optional: "through e-Rechnung.gv.at after signing in to the Business Service Portal (USP)". | O, ERECHV |
| 23 | AT-8 | `b2g.details[1]` | **CLEARED WITH EDIT** | `'Invoices to federal bodies must quote the order reference (Auftragsreferenz) and the supplier number that the body gives in its order (e-Rechnungsverordnung § 4). Each invoice is checked automatically for formal errors when it is submitted, and counts as properly submitted only once it passes (IKTKonG § 5(5)).'` ERECHV § 4(1) Z 1, Z 2 and § 4(2): "Bundesdienststellen haben die in Abs. 1 Z 1 und 2 angeführten Angaben bereits in der Beauftragung … zu übermitteln." § 5(3): "automationsunterstützt auf ihre formale Fehlerfreiheit zu prüfen". Focus 2: "rejected" dropped. | O, ERECHV |
| 24 | AT-9 | `b2g.formats` | **CLEARED WITH EDIT** | `formats: ['ebInterface (versions 4.3, 5 and 6)', 'UBL']`. Focus 4. | O, AT_EC |
| 25 | AT-10 | `b2g.channel` | **CLEARED** (L→O) | ERECHV § 5(2), row 22. IKT § 5(4): "eines von der Bundesministerin für Finanzen oder vom Bundesminister für Finanzen zur Verfügung gestellten Portals". | O, ERECHV |

### C. `src/others.js` → `AT`: national field

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 19 | AT-13 | `national[0]` | **CLEARED WITH EDIT** | `{ label: 'Order reference (Auftragsreferenz) of the federal body', value: '4700012345', bt: 'BT-13', basis: 'e-Rechnungsverordnung § 4(1) Z 2', note: 'Mandatory on e-invoices to federal bodies, which give it in their order: the order number, or the buyer group of the ordering body (with any further reference written as buyer group:reference). The supplier number (§ 4(1) Z 1) is also required.', structuredOnly: true, only: ['b2g'] }`. ERECHV § 4(1): "Neben den umsatzsteuerrechtlichen Rechnungsbestandteilen hat die e-Rechnung folgende Angaben zu enthalten: 1. die Lieferantennummer … 2. die Auftragsreferenz". The forms of the reference come from the official explanatory notes to the draft ordinance (ERV-E, O): "Die Auftragsreferenz … hat bei Vorliegen einer Bestellung die Bestellnummer aus dem HV-System (MM- Bestellung) zu sein. Liegt keine MM-Bestellung im HV-System vor, ist … zumindest die Einkäufergruppe der bestellenden Organisation … anzugeben … (Format Einkäufergruppe: Referenz …)". The "10-digit" length is S only, so it is not in the note; the example value is illustrative. `bt: 'BT-13'` is a field label only (focus 5). | O, ERECHV |

### D. `src/others.js` → `AT`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 26 | AT-14 | `sources[0]` (USP e-Rechnung) | **CLEARED WITH EDIT** (S only) | Title and S-q extract (USP_ER). Not opened by anyone (host 403). Change `type: 'O'` to `type: 'S'`. | S, USP_ER |
| 27 | AT-15 | `sources[1]` (USP öffentliche Verwaltung) | **CLEARED WITH EDIT** (S only) | Title and an exact-phrase match (USP_OEV). Change `type: 'O'` to `type: 'S'`. | S, USP_OEV |
| 28 | AT-16 | `sources[2]` | **CLEARED** (S→O) | Opened, 200 | O, AT_EC |
| 29 | AT-17 | `sources[3]` (Eversheds Sutherland) | **CLEARED WITH EDIT** (replace) | A law-firm page is not an official source and was not opened. Replace with `{ title: 'e-Rechnungsverordnung (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167', type: 'O' }` and add `{ title: 'IKT-Konsolidierungsgesetz § 5 (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805', type: 'O' }` as `sources[4]`. | O, ERECHV (sources[3]); O, IKT (sources[4]) |

Paste-ready AT block (rows 3, 19 to 27, 29; other fields unchanged):

```js
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and none has been announced before the EU rules of 1 July 2030.', details: ['Paper invoices remain valid. An electronic invoice, including a PDF sent by email, counts as an invoice only if the customer agrees (§ 11(2) UStG).'], formats: ['Any electronic format the customer agrees to (voluntary)', 'ebInterface (the Austrian e-invoicing standard)'], channel: null },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing is mandatory for suppliers to federal government bodies since 1 January 2014.', details: ['Invoices are submitted through the federal e-invoicing portal (e-Rechnung.gv.at) or Peppol.', 'Invoices to federal bodies must quote the order reference (Auftragsreferenz) and the supplier number that the body gives in its order (e-Rechnungsverordnung § 4). Each invoice is checked automatically for formal errors when it is submitted, and counts as properly submitted only once it passes (IKTKonG § 5(5)).'], formats: ['ebInterface (versions 4.3, 5 and 6)', 'UBL'], channel: 'Federal portal (Unternehmensserviceportal) or Peppol' },
    national: [{ label: 'Order reference (Auftragsreferenz) of the federal body', value: '4700012345', bt: 'BT-13', basis: 'e-Rechnungsverordnung § 4(1) Z 2', note: 'Mandatory on e-invoices to federal bodies, which give it in their order: the order number, or the buyer group of the ordering body (with any further reference written as buyer group:reference). The supplier number (§ 4(1) Z 1) is also required.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '1 Jan 2014', text: 'B2G e-invoicing mandatory for federal suppliers.' }],
    sources: [
      { title: 'e-Rechnung (Unternehmensserviceportal)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung.html', type: 'S' },
      { title: 'e-Rechnung an die öffentliche Verwaltung (USP)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung-an-die-oeffentliche-verwaltung.html', type: 'S' },
      { title: 'eInvoicing in Austria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria', type: 'O' },
      { title: 'e-Rechnungsverordnung (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167', type: 'O' },
      { title: 'IKT-Konsolidierungsgesetz § 5 (RIS)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805', type: 'O' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the AT profile when the block is applied.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 30 | AT-1176 | `PORTALS.AT` | **CLEARED** (S only) | The exact /en/ URL appears in official search results with the title "Value Added Tax One Stop Shop" (USP_OSS). Host 403 for me. Legal basis O: BMR Art. 25a(1), "auf Antrag über das für diese Zwecke beim Bundesministerium für Finanzen eingerichtete Portal". `PORTAL_CHECK.AT = 'S'` stays. No change. |
| 31 | AT-1215 | `food.AT` | **CLEARED** (L→O) | § 10(1a): "Die Steuer ermäßigt sich auf 4,9% für die Lieferungen und die Einfuhr der in Anlage 3 aufgezählten Gegenstände." Anlage 3 lists "Milch …", "Joghurt", "Butter", "Eier, frisch von Hühnern", "Gemüse, frisch oder gekühlt", "Gemüse, gefroren", "Genießbare Früchte (Positionen 0808 und 0809 …)", "Reis", "Mehl und Grieß von Weizen", "Teigwaren …", "Brot (Unterposition 1905 90 30 …)", "Speisesalz". § 28(69): "§ 10 Abs. 1a, 2, 3, 4 und Anlage 3 … in der Fassung des Bundesgesetzes BGBl. I Nr. 37/2026, treten mit 1. Juli 2026 in Kraft". Anlage 1 Z 2 "Fleisch …", Z 3 "Fische …", "Getreide (Kapitel 10 …)", "Zubereitungen aus Getreide, Mehl, Stärke oder Milch; Backwaren (Kapitel 19 …)". Anlage 2 "Lebende Tiere …", "Andere lebende Pflanzen …". Optional: add table salt. |
| 32 | AT-1216 | `restaurant.AT` | **CLEARED** (L→O) | § 10(2) Z 1 lit. b: "die Abgabe von in der Anlage 1 genannten Speisen und Getränken im Rahmen einer sonstigen Leistung (Restaurationsumsätze)". |
| 33 | AT-1217 | `books.AT` | **CLEARED** (L→O) | Anlage 1 Z 33 lit. a "Bücher, Broschüren und ähnliche Drucke …", lit. b "Zeitungen und andere periodische Druckschriften …"; § 10(2) Z 9 "elektronische Publikationen im Sinne der Anlage 1 Z 33 … die nicht vollständig oder im Wesentlichen aus Video- oder Musikinhalten bestehen bzw. Werbezwecken dienen". |
| 34 | AT-1218 | `medicines.AT` | **CLEARED** (L→O) | Anlage 1 Z 34 "Arzneimittel."; § 6(1) Z 5b "die Lieferungen von chemischen, hormonellen und mechanischen Verhütungsmitteln sowie von Waren der monatlichen Damenhygiene aller Art"; § 12(3) "Der Ausschluß vom Vorsteuerabzug tritt nicht ein, wenn die Umsätze a) nach § 6 Abs. 1 Z 1 bis 6 … steuerfrei sind"; "§ 6 Abs. 1 Z 5b tritt mit 1. Jänner 2026 in Kraft". |
| 35 | AT-1219 | `air.AT` | **CLEARED** (L→O) | § 10(3) Z 9 "die Beförderung von Personen mit Luftverkehrsfahrzeugen, soweit nicht § 6 Abs. 1 Z 3 anzuwenden ist"; § 6(1) Z 3 lit. d "… Luftfahrzeugen im grenzüberschreitenden Beförderungsverkehr, ausgenommen die Personenbeförderung auf dem Bodensee." |
| 36 | AT-1220 | `transport.AT` | **CLEARED** (L→O) | § 10(2) Z 6 "die Beförderung von Personen mit Verkehrsmitteln aller Art, soweit nicht § 6 Abs. 1 Z 3 oder § 10 Abs. 3 Z 9 anzuwenden ist". Lit. d as row 35. |
| 37 | AT-1221 | `accommodation.AT` | **CLEARED** (L→O) | § 10(2) Z 3 lit. c "… wobei als Nebenleistung auch die Verabreichung eines ortsüblichen Frühstücks anzusehen ist, wenn der Preis hiefür im Beherbergungsentgelt enthalten ist"; lit. d "die Vermietung (Nutzungsüberlassung) von Grundstücken für Campingzwecke …". |
| 38 | AT-1222 | `culture.AT` | **CLEARED** (L→O) | § 10(3) Z 6 "folgende Leistungen, sofern sie nicht unter § 6 Abs. 1 Z 24 oder 25 fallen: a) … Theaters … b) die Musik- und Gesangsaufführungen … c) … Museums, eines botanischen oder eines zoologischen Gartens sowie eines Naturparks"; Z 7 "die Filmvorführungen"; Z 8 "die Zirkusvorführungen …". |

The eight product cells already carry O records in `src/products.js` (PR-A rows 1 to 8, checked 2026-12-08). No new record is needed; the ledger text "not yet source-checked" for AT-1215 to 1222 is stale and should be refreshed by the COO.

### F. `src/legal.js` → `at`

All filled rows: `url` as given, `checked: '2026-12-09'`, `checkType: 'O'`. Rows 9, 11, 12 and 14 to 18 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 7 | AT-895 | `main` | **CLEARED** (S→O) | Title, cite and url are right: "Bundesgesetz über die Besteuerung der Umsätze (Umsatzsteuergesetz 1994 – UStG 1994) StF: BGBl. Nr. 663/1994". Set `checked: '2026-12-09', checkType: 'O'`. Recommended (the "22 October 2026" note is out of date): `note: 'RIS consolidated version seen 9 December 2026 (Fassung vom 09.12.2026).'` and `lastAmendment: { text: 'Budgetbegleitgesetz 2027-2028, BGBl. I Nr. 62/2026 (§ 26(3) Z 2, from 1 January 2027)', checked: '2026-12-09' }`. § 28(70): "§ 26 Abs. 3 Z 2 in der Fassung des Budgetbegleitgesetzes 2027-2028, BGBl. I Nr. 62/2026, tritt mit 1. Jänner 2027 in Kraft". |
| 8 | AT-896 | `content` | **CLEARED** (S→O) | `content: { art: '§ 11(1) Z 3 lit. a to i (customer VAT ID also required on invoices above EUR 10,000, lit. b)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` "§ 11" alone is right; the longer text is optional. Lit. b: "Bei Rechnungen, deren Gesamtbetrag 10 000 Euro übersteigt, ist weiters die dem Leistungsempfänger vom Finanzamt erteilte Umsatzsteuer-Identifikationsnummer anzugeben, wenn der leistende Unternehmer im Inland … und der Umsatz an einen anderen Unternehmer für dessen Unternehmen ausgeführt wird". |
| 9 | AT-897 | `deadline` | **CLEARED WITH EDIT** | `deadline: { art: '§ 11(1) Z 1: within six months of the supply; § 11(1) Z 2 and § 11(1a): by the 15th day of the month after the month of supply for services where the customer owes the VAT (Art. 196 of the VAT Directive; § 19(1) second sentence)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` Z 1: "innerhalb von sechs Monaten nach Ausführung des Umsatzes"; Z 2: "… entsprechend Art. 196 der Richtlinie 2006/112/EG … spätestens am fünfzehnten Tag des Kalendermonates, der auf den Kalendermonat folgt"; (1a): "… für die der Leistungsempfänger die Steuer nach § 19 Abs. 1 zweiter Satz schuldet … hat diese spätestens am fünfzehnten Tag des Kalendermonates … zu erfolgen." |
| 10 | AT-898 | `simplified` | **CLEARED** (S→O) | Text right (row 5). Optional: `art: '§ 11(6) (invoices up to EUR 400 in total, and invoices of exempt small businesses; not for invoices due for supplies in other member states)'`. Set url, `checked`, `checkType`. |
| 11 | AT-899 | `retention` | **CLEARED WITH EDIT** | `retention: { art: '§ 11(2): copy kept for seven years (§ 132(2) BAO applies); e-invoices must stay authentic, intact and legible for seven years', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` "… eine Durchschrift oder Abschrift anzufertigen und sieben Jahre aufzubewahren … Auf die Durchschriften oder Abschriften ist § 132 Abs. 2 der Bundesabgabenordnung anwendbar. Die Echtheit der Herkunft, die Unversehrtheit des Inhalts und die Lesbarkeit der elektronischen Rechnungen müssen für die Dauer von sieben Jahren gewährleistet sein." |
| 12 | AT-900 | `einvoice` | **CLEARED WITH EDIT** | `einvoice: { art: '§ 11(2) UStG (an e-invoice counts only with the recipient’s consent); B2G: IKTKonG § 5 and e-Rechnungsverordnung, BGBl. II Nr. 505/2012 (structured e-invoice mandatory for federal suppliers since 1 January 2014)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` Optional `rules` entry: `{ title: 'e-Rechnungsverordnung', cite: 'BGBl. II Nr. 505/2012', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167', type: O, checked: '2026-12-09' }`. |
| 13 | AT-901 | `reverse` | **CLEARED WITH EDIT** | `reverse: { art: '§ 19(1) second sentence and § 19(1a) to (1e) (customer owes the tax); § 11(1a) (invoice must give the customer’s VAT ID and refer to the customer’s liability)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` § 19(1): "… wird die Steuer vom Empfänger der Leistung geschuldet, wenn – der leistende Unternehmer im Inland weder sein Unternehmen betreibt noch eine an der Leistungserbringung beteiligte Betriebsstätte hat und – der Leistungsempfänger Unternehmer … ist"; (1a) "Bei Bauleistungen …"; (1b), (1c), (1d), (1e). § 11(1a): "… die Umsatzsteuer-Identifikationsnummer des Leistungsempfängers anzugeben und auf die Steuerschuldnerschaft des Leistungsempfängers hinzuweisen." |
| 14 | AT-902 | `rates` | **CLEARED WITH EDIT** | `rates: { art: '§ 10: 20% standard (1); 4.9% for the basic foods in Annex 3 from 1 July 2026 (1a); 10% (2, Annex 1); 13% (3, Annex 2); 19% in Jungholz and Mittelberg (4)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` (1) "20%"; (1a) "4,9%"; (2) "ermäßigt sich die Steuer auf 10%"; (3) "ermäßigt sich die Steuer auf 13%"; (4) "Die Steuer ermäßigt sich auf 19% für die in den Gebieten Jungholz und Mittelberg bewirkten Umsätze"; § 28(69) (row 31). |
| 15 | AT-903 | `oss` | **CLEARED WITH EDIT** | `oss: { art: 'Union scheme: Art. 25a of the Annex (Binnenmarktregelung) to the UStG (application through the BMF portal); non-Union scheme: § 25a UStG; import scheme (IOSS): § 25b UStG', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004929', checked: '2026-12-09', checkType: 'O' },` BMR Art. 25a heading "Sonderregelung für im Gemeinschaftsgebiet ansässige Unternehmer, die sonstige Leistungen an Nichtunternehmer im Gemeinschaftsgebiet erbringen, für innergemeinschaftlichen Versandhandel und für Lieferungen durch elektronische Schnittstellen innerhalb eines Mitgliedstaates"; (1) "auf Antrag über das für diese Zwecke beim Bundesministerium für Finanzen eingerichtete Portal". UStG § 25a "Sonderregelung für Drittlandsunternehmer …"; § 25b "Sonderregelung für Einfuhr-Versandhandel" ("der Einzelwert der Waren je Sendung 150 Euro nicht übersteigt"). |
| 16 | AT-904 | `smallbiz` | **CLEARED WITH EDIT** | `smallbiz: { art: '§ 6(1) Z 27: exemption where turnover did not exceed EUR 55,000 in the previous year and does not yet exceed it in the current year; an overrun of up to 10% keeps the exemption to the end of the year; for businesses established in another member state also an EU-wide turnover of up to EUR 100,000 and an application through the EU procedure. Simplified invoices allowed (§ 11(6))', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` "… die Umsatzgrenze von 55 000 Euro (Kleinunternehmergrenze) im vorangegangenen Kalenderjahr nicht, und im laufenden Jahr noch nicht übersteigen"; "Bei Überschreiten der Kleinunternehmergrenze um nicht mehr als 10% kann die Steuerbefreiung jedoch noch bis zum Ende des Kalenderjahres in Anspruch genommen werden"; "der unionsweite Jahresumsatz übersteigt den Schwellenwert von 100 000 Euro … nicht … und der Unternehmer hat in einem anderen Mitgliedstaat die Inanspruchnahme der Befreiung im Rahmen eines Verfahrens im Sinne des Art. 6a beantragt." The EU-wide clause is my addition to the researcher's text. |
| 17 | AT-905 | `reporting` | **CLEARED WITH EDIT** | `reporting: { art: 'No e-reporting. § 21 UStG: electronic VAT return (UVA) by the 15th day of the second month after each month (quarterly if prior-year turnover was not above EUR 100,000) and an annual return; recapitulative statement (ZM) under Art. 21(3) of the Annex (Binnenmarktregelung)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873', checked: '2026-12-09', checkType: 'O' },` § 21(1) "spätestens am 15. Tag (Fälligkeitstag) des auf einen Kalendermonat (Voranmeldungszeitraum) zweitfolgenden Kalendermonates"; "Die Übermittlung der Voranmeldungen hat elektronisch zu erfolgen."; (2) "100 000 Euro"; (4) annual return. BMR Art. 21(3) "(Zusammenfassende Meldung)", due "bis zum Ablauf des auf jeden Kalendermonat (Meldezeitraum) folgenden Kalendermonates". AT_EC: "Currently, there is no real-time reporting system in Austria." |
| 18 | AT-906 | `penalties` | **CLEARED WITH EDIT** | `penalties: { art: 'Finanzstrafgesetz § 51(1) lit. d (breach of a duty to issue or keep documents: fine up to EUR 5,000, § 51(2)); § 49 (VAT prepayments not paid by the 5th day after the due date: up to half the amount); § 33 (evasion: up to twice the amount evaded)', url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003898', checked: '2026-12-09', checkType: 'O' },` § 51(1) lit. d "eine abgaben- oder monopolrechtliche Pflicht zur Ausstellung oder Aufbewahrung von Belegen verletzt"; § 51(2) "mit einer Geldstrafe bis zu 5 000 Euro geahndet"; § 49(1) lit. a "insbesondere Vorauszahlungen an Umsatzsteuer, nicht spätestens am fünften Tag nach Fälligkeit"; § 49(2) "die Hälfte des nicht oder verspätet entrichteten oder abgeführten Abgabenbetrages"; § 33(5) "Geldstrafe bis zum Zweifachen des für den Strafrahmen maßgeblichen Verkürzungsbetrages". |

The cleared rows without an edit (main, content, simplified) also get `url`, `checked: '2026-12-09'` and `checkType: 'O'`.

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification AT (docs/country-verify/at-verified.md), checked 9 December 2026.
// O = opened (ris.bka.gv.at and the Commission page); S = search extract (usp.gv.at refuses the proxy: rows 26, 27).
const AT_USTG = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873';
const AT_ERECHV = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008167';
const AT_IKT = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007805';
const AT_EC = `${EC}467108876/eInvoicing+in+Austria`;
const AT_USP = 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung';
const cvat = (type, url, row) => recAt(type, url, `CV-AT row ${row}`, '2026-12-09');
const CV_AT = { AT: {
  'b2b.status': cvat('O', AT_EC, 1), 'b2c.status': cvat('O', AT_EC, 2), 'b2g.status': cvat('O', AT_IKT, 3),
  'timeline[0]': cvat('O', AT_ERECHV, 4), simplified: cvat('O', AT_USTG, 5),
  'b2b.details[0]': cvat('O', AT_USTG, '20 (as edited)'), 'b2b.formats': cvat('O', AT_USTG, '21 (as edited)'),
  'b2g.details[0]': cvat('O', AT_ERECHV, 22), 'b2g.details[1]': cvat('O', AT_ERECHV, '23 (as edited)'),
  'b2g.formats': cvat('O', AT_EC, '24 (as edited)'), 'b2g.channel': cvat('O', AT_ERECHV, 25),
  'national[0]': cvat('O', AT_ERECHV, '19 (as edited; BT-13 is a label only)'),
  'sources[0]': cvat('S', `${AT_USP}/e-rechnung.html`, '26 (as edited)'),
  'sources[1]': cvat('S', `${AT_USP}/e-rechnung-an-die-oeffentliche-verwaltung.html`, '27 (as edited)'),
  'sources[2]': cvat('O', AT_EC, 28), 'sources[3]': cvat('O', AT_ERECHV, '29 (as edited)'), 'sources[4]': cvat('O', AT_IKT, '29 (as edited)'),
} };
// add CV_AT to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT]
```

- Apply each text edit together with its record (rows 19 to 21, 23, 24, 26, 27 and 29). Legal rows 7 to 18 are in `src/legal.js` (section F).
- Add `STATUS_TYPE.AT = 'O'` and set `STATUS_CHECKED.AT = '2026-12-09'` (rows 1 to 3).
- `PORTALS.AT` (row 30): no change; `PORTAL_CHECK.AT` stays `'S'`. Product cells (rows 31 to 38): already recorded in `src/products.js` (PR-A).

---

## Pro version facts (Austria)

Only what the official sources show. "O" = opened by me; "S-q" = verbatim search extract. The researcher's S-only details that I could not find myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | B2G channels | **CLEARED** (O) | "Suppliers to federal bodies must send e-invoices through the federal Business Service Portal (USP) or the Peppol network (e-Rechnungsverordnung § 5(2)). Through the USP an invoice can be uploaded as a file, entered in a web form or sent by web service." ERECHV § 5(2) (row 22). AT_EC: "Suppliers can transmit eInvoices via direct upload, web forms, or web services after authenticating through USP."; "Peppol is used primarily for foreign suppliers." ERV-E (O, draft notes): "Einbringung mittels Formular", "Einbringung durch Upload von Files", "Einbringung durch Web-Services: Der Bund stellt ein Web-Service für die Einbringung von e-Rechnungen zur Verfügung." |
| P1.2 | Peppol access point and ID | **Partly cleared** | Cleared (O, draft notes): "Der empfangende AccessPoint in Österreich wird durch die Bundesrechenzentrum GmbH (BRZ GmbH) bereitgestellt". **Not cleared:** the participant IDs "9915:b" and "9915:test" (no extract found; erechnung.gv.at 403). |
| P1.3 | Check and confirmation | **CLEARED** (O) | "Each invoice is checked automatically for formal errors; the supplier is told automatically once it is properly submitted." ERECHV § 5(3): "… automationsunterstützt auf ihre formale Fehlerfreiheit zu prüfen. Sobald die ordnungsgemäße Einbringung festgestellt ist, ist die Vertragspartnerin oder der Vertragspartner … automationsunterstützt davon zu benachrichtigen." IKT § 5(5) (focus 2). |
| P1.4 | Scope of the B2G duty | **CLEARED** (O; S-q) | "The duty covers all contract partners of federal bodies; foreign suppliers only as far as technically possible; cash and immediate payments are excluded. States and municipalities do not oblige their suppliers." IKT § 5(2), (3); ERECHV § 1(4) "Bar- und Sofortzahlungen". USP_OEV (S-q exact phrase): federal bodies accept no paper invoices. States and municipalities: USP extract (S, paraphrase) and AT_EC (O): "Sub-central authorities may voluntarily adopt eInvoicing via the federal platform e-Rechnung.gv.at." Note: AT_EC also says "At the sub-central level, there is no legal obligation to receive eInvoices", which conflicts with BVergG § 368 (all contracting authorities must receive EN 16931 invoices above the EU thresholds). Do not repeat that AT_EC sentence. |
| P2.1 | Accepted B2G formats | **CLEARED WITH CHANGE** (O) | "The Ministry of Finance sets the formats (e-Rechnungsverordnung § 5(1)). Accepted: ebInterface (versions 4.3, 5 and 6) and UBL." ERECHV § 5(1): "in den vom Bundesministerium für Finanzen vorgegebenen Datenstrukturen (Formaten)". AT_EC as focus 4. **Not cleared:** ebInterface 6.1, "Peppol BIS v3 only" and "ebInterface not over Peppol" (one paraphrase each; host 403). |
| P2.2 | EN 16931 receiving duty | **CLEARED** (O) | "Above the EU thresholds every contracting authority must accept EN 16931 invoices in CII or UBL (BVergG 2018 § 368), from 18 April 2020 for most authorities." § 368: "… entweder der Syntax „UN/CEFACT Cross Industry Invoice XML message gemäß XML Schemas 16B (SCRDM – CII)“ oder der Syntax „UBL für Rechnungen und Gutschriften gemäß ISO/IEC 19845:2015“ …, entgegenzunehmen und zu verarbeiten"; "für die in Anhang III genannten Auftraggeber mit 18. April 2019, für alle übrigen Auftraggeber mit 18. April 2020". |
| P3.1 | Order-reference rule | **CLEARED** (O) | "Every e-invoice to a federal body must carry the supplier number and the order reference given in the order, plus line numbers if the order gave them, IBAN and BIC, payment terms and the supplier's email address (e-Rechnungsverordnung § 4)." ERECHV § 4(1) Z 1 to 6 and § 4(2) (rows 19 and 23). |
| P3.2 | Form of the order reference | **CLEARED** (O, draft notes) | "The reference is the order number, or, without an order, the buyer group of the ordering body, with any further reference written as buyer group:reference." ERV-E as row 19; it adds "es sind maximal 35 Stellen möglich" and "Die gemeinsame Angabe von Einkäufergruppe und MM-Bestellnummer ist nicht zulässig." **Not cleared:** the 10-digit and 3-digit lengths, the error text "Es muss eine Auftragsreferenz angegeben werden", and "support cannot supply the reference" (no extract found by me, or one paraphrase only). |
| P4.1 | Announced B2B mandate | **CLEARED** (as a non-finding, O) | "Austria has no B2B e-invoicing mandate and has not announced one. A B2B e-invoice still needs the customer's consent (§ 11(2) UStG)." AT_EC (row 1). No official source in my searches (usp.gv.at, parlament.gv.at, ris.bka.gv.at) announces a draft. bmf.gv.at could not be opened. |
| P5.1 | Tax-authority portal for invoice uploads | **CLEARED** (as a non-finding, O) | "No tax-authority portal accepts B2B or B2C invoices. Austria has no real-time or transaction reporting. The Ministry of Finance's e-Rechnung.gv.at takes invoices only to public bodies." AT_EC: "Currently, there is no real-time reporting system in Austria."; "Austria’s monitoring system for B2G eInvoicing is built around the e-Rechnung.gv.at platform, operated by the Federal Ministry of Finance … this monitoring framework is currently limited to public sector transactions." § 21 UStG requires returns, not invoices. The researcher's FinanzOnline remark (VAT-return XML upload) rests on a search-result title only and is not needed. |

Pro totals: 10 rows: 7 cleared (two of them non-findings), 1 cleared with change, 2 partly cleared, 0 rejected.

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 20 | AT-2, 5, 6, 7, 10, 11, 12, 16, 895, 896, 898, 1176, 1215, 1216, 1217, 1218, 1219, 1220, 1221, 1222 |
| CLEARED WITH EDIT | 17 | AT-3, 4, 8, 9, 13, 14, 15, 17, 897, 899, 900, 901, 902, 903, 904, 905, 906 |
| REJECTED | 0 | – |
| NOT YET CHECKED | 0 | – |

20 + 17 = 37 in-scope ledger items (AT-1 is O and out of scope).

Evidence: of the 20 cleared, 19 carry an O record and 1 is S (AT-1176, title at the exact URL; legal basis O). Of the 17 edits, AT-14 and AT-15 are S (S-q; the edit sets their type to S) and the other 15 are O.

**AT verified: 37 cleared (34 O, 3 S), of which 17 cleared with edit; 0 rejected; 0 still not yet checked.**

(In the DE format: 20 cleared (19 O, 1 S), 17 cleared with edit, 0 rejected, 0 still not yet checked.)

Researcher findings I changed:
- AT-9: the researcher's `'UBL (over Peppol: Peppol BIS Billing 3.0)'` and "6.x" are cut back to what AT_EC (O) says: ebInterface 4.3, 5 and 6, and UBL.
- AT-8: the researcher's last clause ("e-Rechnung.gv.at refuses an invoice without an order reference") is dropped; I found no extract of that error.
- AT-13: the note now uses the official draft explanatory notes (O) for the forms of the reference instead of the S-only "10-digit / 3-digit" lengths.
- AT-904: adds the EU-wide EUR 100,000 condition for businesses established in other member states.
- AT-14 and AT-15: researcher CONFIRMED; I count them as edits because src marks them `type: 'O'` and nobody has opened them.
- AT_EC is labelled "NO VERIFICATION" and CS26 is the same text; the researcher cited both as if independent.

## Still open

1. **www.usp.gv.at** (proxy 403): open AT-14, AT-15 and PORTALS.AT to upgrade them to O.
2. **www.erechnung.gv.at** (proxy 403): the formats page (ebInterface 6.1, BIS v3, Peppol only for UBL), the UBL mapping to BT-13, the Peppol participant ID and the error list. Until opened, none of these appear in src or Pro text.
3. **www.bmf.gv.at** (proxy 403): a national statement on B2B or ViDA plans would firm up AT-2 "none announced".
4. **Ledger housekeeping:** AT-1215 to 1222 still read "not yet source-checked" although `src/products.js` has PR-A records for all eight cells.
5. **Commission page:** AT_EC's "Since 18 April 2020" for the supplier duty and "no legal obligation to receive" at sub-central level both conflict with RIS law (focus 1; P1.4). No src change; do not quote those sentences.
