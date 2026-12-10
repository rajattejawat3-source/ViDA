# EE Estonia: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for EE. I did not reuse the researcher's quotes: every O item below was read by me in my own scratchpad (`scratchpad/eev/`).
Input:
- `docs/country-verify/ee-research.md` (35 ledger items, seen 10 December 2026).
- The EE items in `docs/verification-ledger.json` (35 in scope, state S or L; EE-138, 144, 145 and 149 are O and out of scope, re-read in section I).
- The current text in `src/others.js` (`EE`), `src/legal.js` (`ee`), `src/products.js` (EE cells with PR-A records), `src/oss.js` (PORTALS.EE, PORTAL_CHECK.EE 'S') and `src/verified.js`. EE has no entry in `src/checklists.js` (only the shared `peppolRef`) and none in `src/timeline.js`.

All checks were made on **10 December 2026**. Records use `checked: '2026-12-09'` (the programme date set in the brief) and `ref: 'CV-EE row n'`, with the research row numbers (1 to 35).

**Method.**
- Opened with curl's default user-agent: the Commission page (EC), and four acts from riigiteataja.ee. riigiteataja.ee serves a JavaScript shell for `/akt/<id>`, so, as the researcher did, I read each act through the site's own public API, `/public-api/api/v1/akt/<id>/blob-xml`, and the act list `/public-api/api/v1/akt/lyhendid`. I did not touch scripts, change the user agent or use another fetcher on any blocked host. emta.ee, fin.ee and riigikogu.ee were not tried (the brief says the proxy refuses them); I used web-search extracts only for them (type S).
- TEDB: I tried to reproduce the researcher's POST to `tedb/rest-api/vatSearch`. I took the request shape from the site's front-end script, but every body I tried returned HTTP 500 (`TEDB-ERR-1`; the member-state selector format was not found). So I did **not** open TEDB. All rates below rest on the statute text I read.
- S rule: an S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p). Search results are the search tool's paraphrase; only the quoted fragments count.
- No personal data was sent. I edited no code, data, tests or README and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108883/eInvoicing+in+Estonia | 200 (176 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 14, 2026 14:27". |
| KMS | https://www.riigiteataja.ee/akt/130062026129 (XML via the public API, 611 KB) | Käibemaksuseadus, `lyhend` KMS, RT I, 30.06.2026, 129. `kehtivuseAlgus` 2026-10-01, `kehtivuseLopp` 2026-12-31. The act list shows this id as the only KMS entry. |
| KMS_OLD | https://www.riigiteataja.ee/akt/130122025021 (XML) | Same act, `kehtivuseAlgus` 2026-01-01, `kehtivuseLopp` 2026-09-30. Stale for 10 December 2026. |
| RPS | https://www.riigiteataja.ee/akt/110072025003 (XML) | Raamatupidamise seadus, `kehtivuseAlgus` 2025-07-20, `kehtivuseLopp` 2026-12-31. § 7¹ (id `para7b1`, title "Masintöödeldava algdokumendi vorming ja esitamise tingimused"); the amending act of lg 7 is RT I, 10.10.2024, 1 (aktViide 110102024001), `joustumine` 2025-07-01. |
| MKS | https://www.riigiteataja.ee/akt/121112026004 (XML) | Maksukorralduse seadus, `kehtivuseAlgus` 2026-12-01, `kehtivuseLopp` 2026-12-31. |
| SHELL | https://www.riigiteataja.ee/akt/130062026129 (HTML) | 200, JavaScript shell (`<title>Riigi Teataja</title>`); the text cannot be read there. |

Search extracts (type S; hosts refuse the proxy):

| Tag | URL | What the extract gives |
|---|---|---|
| EM_INV | https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices | Listed at the exact URL (title "VAT accounting and invoices") for the phrase "A taxable person shall issue an invoice" "seven calendar days". The extract quotes: "A taxable person shall issue an invoice for the transfer of goods or provision of services within seven calendar days as of the date on which the goods are dispatched or made available to the purchaser or the services are provided." **S-q.** The search tool itself warns the EMTA handbook text is 4 to 5 years old. |
| EM_OSS | https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/special-schemes-e-commerce-and-services | Listed at the exact URL, title "Special schemes of e-commerce and services"; a second EMTA address (…/node/340/chapter/312) carries the same title. Summary only. |
| FIN | fin.ee documents (2021 final report, 2024 "Eesti e-arvete juhend") | Paraphrase only: "EN 16931 UBL BIS3". Not the page the researcher cited, and no verbatim text. Not used. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.emta.ee, www.fin.ee, www.riigikogu.ee | proxy refuses (per the brief); not tried; search extracts only |
| www.riigiteataja.ee HTML pages | 200 but JavaScript shell; texts read through the public XML API |
| ec.europa.eu (Digital Building Blocks) | **works** |
| ec.europa.eu TEDB | the page and its script load; `vatSearch` returned 500 for every body I tried, so not opened |

## Focus checks (answers first)

1. **Current KMS URL: confirmed.** `/akt/130062026129` is KMS RT I, 30.06.2026, 129, in force 2026-10-01 to 2026-12-31. `/akt/130122025021` (the legal.js link) ended 2026-09-30. I saw no 2027 version (the act list shows 130062026129 as the only KMS id). The address changes with every version.
2. **Retention is KMS § 36 lg 1 p 1, not § 37 (confirmed).** § 37 lg 1 is the invoice duty; § 36 lg 1 p 1 is "säilitama kronoloogilises järjestuses … arvete koopiad … seitsme aasta jooksul nende väljastamise või saamise päevast arvates. Arvel olev informatsioon tuleb säilitada algsel kujul." The 10-year rule is a different point: § 36 lg 1 p 7 (data on goods and services through an online marketplace, "kümme aastat alates käibe toimumise aasta lõpust") and the OSS record rule in § 43. Do not say 10 years for invoices.
3. **Deadline is § 37 lg 1, 2 and 2¹ (confirmed).** The old text "lg 2" for the general rule was wrong: lg 1 is seven calendar days from dispatch, availability or provision (or from the last day of the § 11 lg 4 period); lg 2 is seven days from payment received where the supply arises on payment; lg 2¹ is the 15th of the following month for intra-EU supplies of goods and § 10 lg 4 p 9 services to another member state's taxable person.
4. **E-invoice rules are in RPS § 7¹ (confirmed), not KMS.** KMS § 37 lg 6 still says "Arve võib väljastada paberil või kauba soetaja või teenuse saaja nõusolekul elektrooniliselt" (paper, or electronic with the buyer's consent). RPS § 7¹ lg 7 gives the registered buyer the right to demand an e-invoice. The two texts are both in force; I do not claim how they interact.
5. **"UBL or CII" is unsupported (rejected as wording).** No official text I read names UBL or CII. RPS § 7¹ lg 7 names EN 16931-1 only; EC: "Estonia does not apply national CIUS or extensions beyond the European standard." The researcher's fin.ee "ministry recommends UBL" rests on search paraphrases of other fin.ee documents (2021, 2024), no verbatim: not cleared, not used. New wording: "EN 16931".
6. **Simplified invoice is § 37 lg 9 (confirmed).** Lg 9: up to EUR 160 excluding VAT, in two cases: passenger transport, and invoices printed by parking machines, automatic fuel-station payment terminals and similar devices. Lg 10 lists the minimum content (date; supplier name and VAT number; description; taxable amount; VAT payable). "A till receipt is not a simplified invoice" is an EMTA paraphrase I did not see verbatim: dropped from the legal row.
7. **Real-time reporting is not in force (confirmed).** EC: table "VAT Real-time reporting system mandate … NO"; text "Currently in test phase, planning to go live 2027." I saw no bill (riigikogu.ee blocked); the fin.ee concept-paper extract is a lead only.
8. **EMTA source marked O but not opened (confirmed, becomes S).** `sources[0]` carries `type: 'O'`; emta.ee cannot be opened. Cleared as S-q with the exact-URL listing and the verbatim sentence, type changed to 'S'. Its title is also wrong: the page title at that URL is "VAT accounting and invoices".
9. **Banqup link (rejected).** Vendor blog; EC names Banqup only as a provider. Replaced with the RPS act (opened).
10. **Commission wording.** EC table says B2B mandate "YES, Buyer's choice principle applies to all accounting entities". The current profile status `ondemand` with "No B2B e-invoicing mandate" fits the statute (a right to demand, no general duty to issue). Do not cite the EC table as "no mandate". EC also says B2G e-invoicing has been mandatory since 1 July 2019 and that "since July 2025 the new universal regime … applies to all accounting entities including both B2G and B2B", so the "mandatory" B2G status (EE-145, O, out of scope) stands but is now buyer's choice for the whole market.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `EE`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | EE-139 | `b2b.status` (+ headline) | **CLEARED** (O) | RPS § 7¹ lg 7: "Käesoleva paragrahvi lõike 3 kohaselt äriregistris e-arve vastuvõtjaks märgitud raamatupidamiskohustuslane võib soetatud kauba või teenuse eest tasumiseks nõuda müüjalt e-arve esitamist." (a registered recipient may demand an e-invoice from the seller). EC: "Since July 2025 the new universal regime, based on 'buyer's choice' principle, applies to all accounting entities". Text stands (focus 10). | O, RPS |
| 3 | EE-150 | `timeline[1]` | **CLEARED** (S→O) | RPS lg 7 amending act RT I, 10.10.2024, 1, `joustumine` 2025-07-01; EC "Since July 2025". | O, RPS |
| 4 | EE-151 | `timeline[2]` | **CLEARED** (S→O) | EC: "Currently in test phase, planning to go live 2027." Stays "2027 (planned)". | O, EC |

### B. `src/others.js` → `EE`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 5 | EE-140 | `b2b.details[0]` | **CLEARED WITH EDIT** (O) | `'A customer entered in the business register as an e-invoice recipient may demand an e-invoice from the seller (Accounting Act § 7¹(7)). An e-invoice is presumed correct if it meets EN 16931-1; the parties may agree on another standard.'` The old "the supplier must send … unless the parties agree otherwise" overstated: the duty arises when the registered buyer demands. RPS lg 3, 7 (lg 7: "Eeldatakse, et e-arve on vormistatud nõuetekohaselt, kui see vastab e-arveldamise Euroopa standardile EN 16931-1. Pooled võivad kokku leppida muu asjakohase standardi kasutamises."); EC "entitled to receive eInvoices in the European Standard (EN 16931) by default, unless otherwise agreed". | O, RPS |
| 2 | EE-141 | `b2b.details[1]` | **CLEARED WITH EDIT** (O) | `'The Commission page reports a real-time VAT reporting system, based on XBRL GL, that is in a test phase and planned to go live in 2027; it lists no real-time reporting mandate yet. It is not a B2B e-invoicing mandate.'` EC: "Currently in test phase, planning to go live 2027."; table "VAT Real-time reporting system mandate … NO". No bill seen. | O, EC |
| 6 | EE-142 | `b2b.formats` | **CLEARED WITH EDIT** (O); "UBL or CII" **rejected** | `formats: ['EN 16931']` Focus 5. RPS lg 7; EC "Estonia does not apply national CIUS or extensions beyond the European standard". | O, RPS |
| 7 | EE-143 | `b2b.channel` | **CLEARED** (O) | EC: "Estonia follows a decentralised model for eInvoicing. All accounting entities, including public sector, receive eInvoices individually through private service providers … These providers are connected through roaming agreements"; "A connection to Peppol has also been developed to support cross-border eInvoicing." Text "E-invoice operators or Peppol" stands. | O, EC |
| 8 | EE-146 | `b2g.formats` | **CLEARED WITH EDIT** (O) | `formats: ['EN 16931', 'Earlier Estonian XML standard (permitted by agreement, being phased out)']` EC: "Since July 2025 the Accounting Act supports only the European standard EN 16931 for eInvoicing. Earlier national XML standard also remains in usage and permitted but is expected to flow out through coming years."; "The use of other formats, including the national XML-based standard, remains permitted when both parties of the transaction have agreed so." | O, EC |
| 9 | EE-147 | `b2g.channel` | **CLEARED** (O) | EC: "Public sector entities receive eInvoices individually through private service providers such as Billberry, E-arveldaja, Finbite, Telema, and Unifiedpost. Interoperability between service providers is ensured through roaming agreements and Peppol connectivity." | O, EC |
| 10 | EE-148 | `simplified` | **CLEARED** (S→O) | KMS § 37 lg 9: "Lihtsustatud arve võib väljastada, kui arvel olev summa ei ületa 160 eurot ilma käibemaksuta, järgmistel juhtudel: 1) reisijateveo teenuse osutamisel; 2) parkimisautomaadi, automaattankla makseterminali ja muude samalaadsete aparaatide väljatrükitava arve korral." The profile text matches. | O, KMS |

### C. `src/others.js` → `EE`: national fields

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 11 | EE-152 | `national[0]` (`peppolRef`) | **REJECTED** | No Estonian source states the BT-10 / BT-13 rule: KMS § 37 lg 7 lists the invoice particulars (no buyer reference) and RPS § 7¹ names only EN 16931-1; the Commission page names no Peppol rule. Same outcome as BE-39 and SK row 15. Leave the entry without a record, or remove it. |

### D. `src/others.js` → `EE`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 12 | EE-153 | `sources[0]` | **CLEARED WITH EDIT** (S-q) | Listed at the exact URL with the verbatim seven-day sentence (EM_INV); host blocked. Change `type: 'O'` to `'S'` and the title to the page title. | S, EM_INV |
| 13 | EE-154 | `sources[1]` | **CLEARED** (S→O) | Opened, 200; title "eInvoicing in Estonia". | O, EC |
| 14 | EE-155 | `sources[2]` (Banqup) | **CLEARED WITH EDIT** (replace) | Vendor page rejected; replace with the RPS act (opened). | O, RPS |

Paste-ready EE block (rows 2, 5, 6, 8, 12, 14; other fields unchanged; `national` keeps the entry per row 11, no record):

```js
  EE: std({
    vatIdExample: 'EE123456789', suffix: 'OÜ', lastReviewed: '2026-12-10',
    simplified: 'A simplified invoice is allowed up to €160 excluding VAT, only for passenger transport and invoices printed by parking machines, unattended fuel-station terminals and similar devices.',
    b2b: { status: 'ondemand', headline: 'No B2B e-invoicing mandate. Since July 2025 the buyer can require an e-invoice (the buyer’s choice principle).', details: ['A customer entered in the business register as an e-invoice recipient may demand an e-invoice from the seller (Accounting Act § 7¹(7)). An e-invoice is presumed correct if it meets EN 16931-1; the parties may agree on another standard.', 'The Commission page reports a real-time VAT reporting system, based on XBRL GL, that is in a test phase and planned to go live in 2027; it lists no real-time reporting mandate yet. It is not a B2B e-invoicing mandate.'], formats: ['EN 16931'], channel: 'E-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2019.', details: [], formats: ['EN 16931', 'Earlier Estonian XML standard (permitted by agreement, being phased out)'], channel: 'E-invoice operators or Peppol' },
    national: [peppolRef(['b2g'])], // CV-EE row 11: rejected (no Estonian source); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Jul 2019', text: 'B2G e-invoicing mandatory.' }, { date: '1 Jul 2025', text: 'Registered business customers can require e-invoices.' }, { date: '2027 (planned)', text: 'Real-time VAT reporting system planned to go live.' }],
    sources: [
      { title: 'VAT accounting and invoices: issuance of invoices (Estonian Tax and Customs Board)', url: 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices', type: 'S' },
      { title: 'eInvoicing in Estonia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108883/eInvoicing+in+Estonia', type: 'O' },
      { title: 'Raamatupidamise seadus § 7¹ (Riigi Teataja; the address changes with each version)', url: 'https://www.riigiteataja.ee/akt/110072025003', type: 'O' },
    ],
  }),
```

Timeline: `src/timeline.js` has no EE entry. Checklists: none for EE.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 27 | EE-1183 | `PORTALS.EE` | **CLEARED** (S; host blocked) | EM_OSS: listed at the exact URL with title "Special schemes of e-commerce and services". Keep `PORTAL_CHECK.EE = 'S'`. No change. |
| 28 | EE-1271 | `food.EE` (24%) | **CLEARED** (O; by absence) | KMS § 15 lg 1: "Käibemaksumäär on 24 protsenti maksustatavast väärtusest, välja arvatud … lõigetes 1¹–4 sätestatud juhtudel." Food is in none of lg 1¹ (accommodation), lg 2 (books, medicines, press), lg 3 or lg 4 (zero rate). Note stands. |
| 29 | EE-1272 | `restaurant.EE` (24%) | **CLEARED** (O; by absence) | As row 28. Lg 1¹ covers only "majutuse või majutuse koos hommikusöögiga". |
| 30 | EE-1273 | `books.EE` (9%) | **CLEARED** (O) | § 15 lg 2 p 1: "raamat ja õppekirjandus, nii füüsilisel kandjal kui ka elektrooniline, välja arvatud … § 16 lõike 1 punktis 6 nimetatud õppevahend"; p 5: "ajakirjandusväljaanne, nii füüsilisel kandjal kui ka elektrooniline, välja arvatud peamiselt reklaami või erakuulutusi avaldav või peamiselt erootilise või pornograafilise sisuga või video- või muusikasisuga väljaanne." Note stands. |
| 31 | EE-1274 | `medicines.EE` (9%) | **CLEARED** (O) | § 15 lg 2 p 2: "määrusega kehtestatud nimekirjas nimetatud ravim, rasestumisvastane vahend, sanitaar- ja hügieenitoode ning puudega isiku isiklikuks tarbeks mõeldud meditsiiniseade … ja abivahend …". The cell note is correct but incomplete; optional wording: `'Medicines named in the list set by regulation, contraceptives, sanitary and hygiene products, and medical devices and aids for a disabled person’s personal use (KMS § 15(2) p 2).'` |
| 32 | EE-1275 | `air.EE` (null) | **CLEARED** (O) | § 15 lg 4 p 13: "§ 10 lõike 2 punktis 3 nimetatud reisijateveo teenus, kaasa arvatud reisijate isikliku pagasi ja isikliku transpordivahendi vedu, kui Eestis osutatav reisijateveo teenus on rahvusvahelise reisi osa"; p 2: service on board a vessel or aircraft during an international journey. The cell note covers only the international part, which is correct. A domestic rate is not shown in § 15 lg 1¹–4; the note does not claim one. |
| 33 | EE-1276 | `transport.EE` (null) | **CLEARED** (O) | § 15 lg 4 p 13 as row 32; § 16 lg 1 p 7: "haige, vigastatu või puudega inimese vedu selleks kohandatud sõidukiga, mis vastab liiklusseaduse alusel kehtestatud nõuetele". |
| 34 | EE-1277 | `accommodation.EE` (13%) | **CLEARED** (O) | § 15 lg 1¹: "Käibemaksumäär on 13 protsenti majutuse või majutuse koos hommikusöögiga maksustatavast väärtusest, välja arvatud selle teenusega kaasneva kauba või teenuse puhul." |
| 35 | EE-1278 | `culture.EE` (24%) | **CLEARED** (O; by absence) | No reduced rate for admission, cinema, theatre or concerts in § 15 lg 1¹–4; I searched § 16 for "muuseum", "teater", "kontsert", "kino" and "raamatukogu": no match. TEDB not opened by me. |

The six PR-A records for these cells (8 December, type O, KMS 130062026129) already point to the current KMS. Add CV-EE records only if the programme wants the second pass on file (section H).

### F. `src/legal.js` → `ee`

All topic rows: `checked: '2026-12-09'`, `checkType: 'O'`. Rows 21 to 26 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). Topics in MS_TOPICS order. All rows cite the KMS URL unless noted: `https://www.riigiteataja.ee/akt/130062026129`.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 15 | EE-967 | `main` | **CLEARED WITH EDIT** (O) | `main: { title: 'Käibemaksuseadus (KMS, VAT Act)', cite: 'KMS', url: 'https://www.riigiteataja.ee/akt/130062026129', type: O, note: 'Consolidated version RT I, 30.06.2026, 129, in force from 1 October to 31 December 2026. The address changes with every version; no later version was visible on 10 December 2026.', checked: '2026-12-09', checkType: 'O' },` Focus 1. |
| 16 | EE-968 | `content` | **CLEARED WITH EDIT** (S→O) | `content: { art: '§ 37 lg 7–8 (invoice particulars; lg 8 adds references and marks such as „pöördmaksustamine”)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` Lg 7 p 1–10: serial number and date; supplier name, address, VAT number; customer name and address; customer VAT number where the customer owes the tax; description; quantity or extent; date of supply or payment where different; price excluding VAT and discount; taxable amount by rate with the rates, or exempt amount; VAT payable in euros. |
| 17 | EE-969 | `deadline` | **CLEARED WITH EDIT** (O) | `deadline: { art: '§ 37 lg 1: within 7 calendar days of dispatch, availability or provision (or of the last day of the § 11(4) period); lg 2: within 7 days of a payment received where the supply arises on payment; lg 2¹: by the 15th of the following month for intra-EU supplies of goods and § 10(4) p 9 services to a taxable person of another member state', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` Focus 3. |
| 18 | EE-970 | `simplified` | **CLEARED WITH EDIT** (O) | `simplified: { art: '§ 37 lg 9–10: up to EUR 160 excluding VAT, only for passenger transport and for invoices printed by parking machines, automatic fuel-station payment terminals and similar devices; lg 10 sets the minimum content', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` The "till receipt is not a simplified invoice" sentence is dropped (focus 6). |
| 19 | EE-971 | `retention` | **CLEARED WITH EDIT** (O) | `retention: { art: '§ 36 lg 1 p 1: copies of issued invoices and invoices received kept 7 years from issue or receipt, in original form', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` Focus 2. |
| 20 | EE-972 | `einvoice` | **CLEARED WITH EDIT** (fill, O) | `einvoice: { art: 'Raamatupidamise seadus § 7¹ lg 3, 7: a business registered as an e-invoice recipient may demand an e-invoice from the seller; EN 16931-1 is presumed correct, other standards by agreement (in force since 1 July 2025)', url: 'https://www.riigiteataja.ee/akt/110072025003', checked: '2026-12-09', checkType: 'O' },` Focus 4. Optional: `rules[0] = { title: 'Raamatupidamise seadus (RPS, Accounting Act)', cite: 'RPS', url: 'https://www.riigiteataja.ee/akt/110072025003', type: O, note: 'Version in force 20 July to 31 December 2026; the address changes with each version.', checked: '2026-12-09' }` (not a ledger item, not counted). |
| 21 | EE-973 | `reverse` | **CLEARED WITH EDIT** (fill, O) | `reverse: { art: '§ 41¹ (domestic: immovables, metal waste, investment gold, precious metals and listed metal products sold between taxable persons; the buyer accounts for the VAT and the invoice says „pöördmaksustamine”, lg 5); § 3 lg 4 p 2 (services from a foreign business not registered in Estonia); § 37 lg 8 p 2 (the mark)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` § 41¹ lg 1: "Kauba soetaja arvestab tehingu kohta väljastatud arvel märgitud käibemaksusumma enda poolt tasumisele kuuluva käibemaksusummana võõrandaja asemel."; lg 5: "peab olema arvel eraldi välja toodud koos märkega „pöördmaksustamine”". |
| 22 | EE-974 | `rates` | **CLEARED WITH EDIT** (fill, O) | `rates: { art: '§ 15: 24% standard (lg 1); 13% accommodation (lg 1¹); 9% books and educational literature, listed medicines and hygiene products, press (lg 2); 0% exports, intra-EU supplies of goods, international transport and other cases (lg 3–4)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` The researcher also cited TEDB; I could not reproduce it (method), so the row rests on the statute only. |
| 23 | EE-975 | `oss` | **CLEARED WITH EDIT** (fill, O) | `oss: { art: '§ 43 (special scheme for services, intra-EU distance sales of goods and goods supplied through online marketplaces: Union and non-Union schemes); § 43¹ (distance sales of goods imported from outside the EU, consignments up to EUR 150: IOSS); § 43² (special arrangement for declaring and paying VAT on imported goods up to EUR 150)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` Section titles and § 43¹ lg 1 / § 43² lg 1 read in the act. Retention under the scheme: "kümme aastat alates tehingu toimumise aasta 31. detsembrist" (not used in the row). |
| 24 | EE-976 | `smallbiz` | **CLEARED WITH EDIT** (fill, O) | `smallbiz: { art: '§ 19 lg 1: duty to register once turnover with the place of supply in Estonia exceeds EUR 40,000 in the calendar year; § 19¹: small-business scheme for an Estonian business supplying in other member states (EU-wide turnover not above EUR 100,000)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` § 19 lg 1: "ületab kalendriaasta algusest alates 40 000 eurot, tekib tal nimetatud suuruses käibe tekkimise päevast kohustus end maksukohustuslasena registreerida"; § 19¹ lg 2 p 1: "kalendriaasta käive ühenduses, sealhulgas Eestis, ei ületa jooksval ega ületanud eelmisel kalendriaastal 100 000 eurot". |
| 25 | EE-977 | `reporting` | **CLEARED WITH EDIT** (fill, O) | `reporting: { art: '§ 27 lg 1: monthly VAT return by the 20th of the following month, with an annex reporting invoices issued to and received from legal persons, sole traders and public bodies; § 28 lg 2: intra-EU transactions report by the 20th of the following month; real-time reporting is planned for 2027 and is not yet law (Commission page, 14 October 2026)', url: 'https://www.riigiteataja.ee/akt/130062026129', checked: '2026-12-09', checkType: 'O' },` § 27 lg 1: "Maksustamisperiood on kalendrikuu. Käibedeklaratsioon … esitatakse maksuhaldurile maksustamisperioodile järgneva kuu 20. kuupäevaks."; § 28 lg 2: "Ühendusesisese käibe aruanne esitatakse maksuhaldurile kalendrikuule järgneva kuu 20. kuupäevaks." Annex wording: "Käibedeklaratsiooni lisal kajastatakse juriidilisele isikule, füüsilisest isikust ettevõtjale ning riigi-, valla- ja linnaasutusele väljastatud ning nendelt saadud arvete andmed"; the paragraph number of that sentence (lg 1¹) was not read cleanly, so it is cited by section only. "Not yet law" rests on the Commission page and on no bill seen (riigikogu.ee blocked). |
| 26 | EE-978 | `penalties` | **CLEARED WITH EDIT** (fill, O; general only) | `penalties: { art: 'KMS has no fine provision of its own for invoices (it refers to Maksukorralduse seadus §§ 154 and 156 only in the tax-warehouse rules). MKS § 154 lg 1–2: failing to meet bookkeeping requirements and similar breaches is punished with a fine of up to 300 fine units, and up to EUR 3,200 for a legal person; no invoice-specific penalty was found', url: 'https://www.riigiteataja.ee/akt/121112026004', checked: '2026-12-09', checkType: 'O' },` MKS § 154 lg 1: "… arvestuse pidamise nõuete eiramise … eest – karistatakse rahatrahviga kuni 300 trahviühikut."; lg 2: "Sama teo eest, kui selle on toime pannud juriidiline isik, – … kuni 3200 eurot." Searched KMS for "trahv" and "karistus": the only hits are the two tax-warehouse permit rules. The value of a fine unit was not looked up and is not stated. |

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification EE (docs/country-verify/ee-verified.md), checked 9 December 2026 (read 10 December).
// O = opened (the Commission page; the acts KMS, RPS and MKS, read through the Riigi Teataja public XML API because the HTML pages are
// a JavaScript shell); S = search extract (emta.ee refuses the proxy). TEDB was not reproduced by the verifier.
const EE_EC = `${EC}467108883/eInvoicing+in+Estonia`;
const EE_KMS_URL = 'https://www.riigiteataja.ee/akt/130062026129';
const EE_RPS = 'https://www.riigiteataja.ee/akt/110072025003';
const EE_INV = 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices';
const cvee = (type, url, row) => recAt(type, url, `CV-EE row ${row}`, '2026-12-09');
const CV_EE = { EE: {
  'b2b.status': cvee('O', EE_RPS, 1), 'timeline[1]': cvee('O', EE_RPS, 3), 'timeline[2]': cvee('O', EE_EC, 4),
  'b2b.details[0]': cvee('O', EE_RPS, '5 (as edited)'), 'b2b.details[1]': cvee('O', EE_EC, '2 (as edited)'),
  'b2b.formats': cvee('O', EE_RPS, '6 (as edited; "UBL or CII" rejected)'), 'b2b.channel': cvee('O', EE_EC, 7),
  'b2g.formats': cvee('O', EE_EC, '8 (as edited)'), 'b2g.channel': cvee('O', EE_EC, 9),
  simplified: cvee('O', EE_KMS_URL, 10),
  'sources[0]': cvee('S', EE_INV, '12 (as edited; S-q)'), 'sources[1]': cvee('O', EE_EC, 13), 'sources[2]': cvee('O', EE_RPS, '14 (as edited)'),
} };
// add CV_EE to the merge list after CV_RO (or the last CV_* entry present).
```

- Apply each text edit together with its record. No record for `national[0]` (row 11, rejected).
- `ITEMS.EE` (`b2b.status`, `timeline[1]`, `timeline[2]`) can stay; CV_EE now carries O records for all three. `RECORDS.EE['simplified']` (GV4-7 C, S) is replaced by CV-EE row 10 (O) through the merge; the GV4-2 `timeline[0]` record (EE-149) stays.
- **STATUS_TYPE.EE:** set `'O'` (row 1 cleared on RPS, opened) and `STATUS_CHECKED.EE = '2026-12-09'`.
- `PORTALS.EE` and `PORTAL_CHECK.EE = 'S'`: no change (row 27).
- Product cells (rows 28 to 35): the PR-A records stay; no new record needed.
- Legal rows: section F (the `checked` and `checkType` fields are inline in legal.js; `NO_RECORD` has no `ee.*` entries).

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| EE-138 | `standardRate` | Stands: KMS § 15 lg 1, 24%, version 130062026129. |
| EE-144 | `b2c.status` | Stands: EC "There is no business-to-consumer (B2C) mandate"; table B2C NO. |
| EE-145 | `b2g.status` | Stands (mandatory since 1 July 2019, EC); see focus 10 for the 2025 universal regime. |
| EE-149 | `timeline[0]` | Stands: EC "Electronic invoicing has been mandatory for all Business-to-Government (B2G) transactions in Estonia since 1 July 2019." |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 16 | EE-139, 143, 147, 148, 150, 151, 154, 1183, 1271 to 1278 |
| CLEARED WITH EDIT | 18 | EE-140, 141, 142, 146, 153, 155, 967 to 978 |
| REJECTED | 1 | EE-152 |
| NOT YET CHECKED | 0 | none |

16 + 18 + 1 = 35 in-scope ledger items (EE-138, 144, 145 and 149 are O and out of scope).

Evidence: of the 16 cleared, 15 are O (EE-139, 143, 147, 148, 150, 151, 154 and the eight product cells) and 1 is S (EE-1183). Of the 18 edits, 17 are O and 1 is S-q (EE-153).

**EE verified: 34 cleared (32 O, 2 S), 18 cleared with edit, 1 rejected, 0 still not yet checked.** (Cleared includes the 18 edits, as in the SK and RO files.)

Researcher findings I changed:
- EE-142: UBL and CII wording rejected; the "ministry recommends UBL" line is not used (search paraphrase of other fin.ee documents only).
- EE-140: "the supplier must send" reworded to the buyer's right to demand (RPS lg 7); EE-141: "not law yet" softened to what the Commission page says.
- EE-978: cleared with edit as a general rule only (MKS § 154); no invoice-specific penalty claimed.
- EE-970: the till-receipt sentence dropped (EMTA paraphrase only).
- EE-973: I did not repeat the researcher's wording "§ 41¹ … (domestic)" beyond what lg 1, 2 and 5 say; "§ 3 lg 4 p 2" checked in the act text.
- EE-975: § 43 described by its title and conditions; "Union scheme" alone would have missed the non-Union limb (p 2).
- EE-153 and 1183: researcher marked CONFIRMED; kept as S (the page cannot be opened), and the EE-153 record type is now S.
- The researcher's "RIK offers a free e-invoice tool (e-arveldaja)": the Commission page says only "a free tool"; E-arveldaja is listed separately as a provider. Not used.
- The researcher's "public bodies are all registered recipients": not found in any text I read; not used.

## Still open

1. **emta.ee** (proxy 403): open the invoice and OSS pages to upgrade EE-153 and EE-1183 from S to O.
2. **TEDB:** the `vatSearch` request body for EE could not be reproduced (HTTP 500 on every shape tried); rate rows rest on the statute. Re-check against TEDB when a working request is available.
3. **KMS from 1 January 2027:** the act list shows no later version; check again after the year end (the address changes with each version, and RPS also ends 2026-12-31).
4. **Real-time VAT reporting and any B2B e-invoice bill:** riigikogu.ee and fin.ee are blocked; only the Commission page (test phase, go live 2027) is cleared.
5. **Invoice-specific penalty and the fine unit value:** not found in KMS; `Karistusseadustik` § 47 and the Maksukorralduse seadus text beyond § 154 were not read.
6. **Interaction of KMS § 37 lg 6 (electronic invoice needs the buyer's consent) with RPS § 7¹ (right to demand an e-invoice):** both read, interplay not stated by any source I saw.
7. **Peppol buyer-reference rule (EE-152):** belongs to the Peppol BIS check, not to Estonian law.

---

## Pro version facts (Estonia)

Only what I read in the opened texts. "O" = opened by me; "S-q" = verbatim search extract. Facts I could not confirm are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | Deadline | **CLEARED** (O) | "An invoice is issued within 7 calendar days of dispatch, availability or provision (KMS § 37(1)); within 7 days of a payment received where the supply arises on payment (lg 2); by the 15th of the following month for intra-EU supplies of goods and § 10(4) p 9 services to a taxable person of another member state (lg 2¹)." KMS. |
| P1.2 | Content | **CLEARED** (O) | KMS § 37 lg 7 (list in row 16) and lg 8 (references for zero-rated and exempt supplies, and the marks „pöördmaksustamine", „endale arve koostamine", „kassapõhine käibemaksuarvestus", „kasuminormi maksustamise kord – …" for the margin schemes, § 37 lg 8 p 6, 7, 9, 10). |
| P1.3 | Credit notes | **CLEARED** (O) | "A document, including a credit note, that amends the original invoice and refers to it counts as an invoice." KMS § 37 lg 4 ("Dokumenti, sealhulgas kreeditarvet, millega muudetakse algset arvet ja millel on viide sellele arvele, käsitatakse arvena."). |
| P1.4 | Self-billing | **CLEARED** (O) | "The customer may issue the invoice under a written agreement made before the supply, which the supplier accepts (§ 37 lg 5); the invoice says „endale arve koostamine” (lg 8 p 9)." |
| P1.5 | Form | **CLEARED** (O) | "Paper, or electronic with the customer's consent" (§ 37 lg 6). No invoice is needed for a supply to a private person for personal use (lg 3), except intra-EU distance sales, new means of transport and exports to a private person outside the EU; also none for distance sales under the § 43 scheme or for supplies not taxed under § 16 lg 1, 2 or 2¹. |
| P2.1 | Simplified invoice | **CLEARED** (O) | Row 18. EUR 160 excluding VAT, two cases only. |
| P2.2 | E-invoice right | **CLEARED** (O) | Row 5 and row 20. Public bodies: EC says all accounting entities, including the public sector, receive e-invoices through providers; "all are registered recipients" is **not cleared**. |
| P2.3 | Format | **CLEARED** (O) | "EN 16931. Estonia applies no national CIUS or extensions. The earlier national XML standard remains permitted by agreement and is expected to be phased out." EC; RPS lg 7. **Not cleared:** UBL or CII wording, a ministry recommendation of UBL. |
| P2.4 | Channel | **CLEARED** (O) | "Decentralised: private service providers connected by roaming agreements; a Peppol connection has also been developed; the government does not mandate or recommend providers; RIK offers a free tool to issue e-invoices." EC. "No central platform" is **not cleared** as a statement (the page describes only the decentralised model). |
| P3.1 | Retention | **CLEARED** (O) | "7 years from issue or receipt, in original form (KMS § 36(1) p 1); customs declarations proving imports 7 years from the start of the year after the formalities; online-marketplace records 10 years from the end of the year of the supply (p 7); records under the § 43 schemes 10 years from 31 December of the year of the transaction." |
| P3.2 | Returns | **CLEARED** (O) | "The taxable period is a calendar month; the VAT return is due by the 20th of the following month (§ 27(1)); the intra-EU transactions report by the 20th (§ 28(2))." The return is filed electronically if the person has been a VAT payer at least 12 months or the annex lists more than five invoices (§ 27 lg 1, second paragraph). |
| P3.3 | Real-time reporting | **CLEARED** (O) for status | "Developed, in test, planned for 2027; no mandate in force." EC. Not cleared: scope, penalties, a bill. |
| P4.1 | Rates | **CLEARED** (O) | "24% standard; 13% accommodation; 9% books and educational literature, listed medicines, press; 0% exports, intra-EU supplies, international transport." KMS § 15. |
| P4.2 | Registration | **CLEARED** (O) | "EUR 40,000 of Estonian-source turnover in a calendar year (KMS § 19(1))." |
| P5.1 | Penalties | **CLEARED** (O, general only) | Row 26. No invoice-specific fine found. |
