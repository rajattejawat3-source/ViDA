# LT Lithuania: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for LT. I did not read the researcher's saved copies. I re-opened the Commission page and TEDB myself and re-ran every search extract myself.
Input:
- `docs/country-verify/lt-research.md` (29 ledger items, finished 10 December 2026).
- The 29 LT items in `docs/verification-ledger.json` that are S or L. LT-426, 427, 430, 431, 434 and 435 are O and out of scope; LT-431 and LT-435 are flagged in section A because the SABIS date in them needs an edit.
- The current text in `src/others.js` (`LT`), `src/legal.js` (`lt`), `src/oss.js` (PORTALS.LT), `src/products.js` (six LT cells with PR-B records), `src/verified.js` (ITEMS.LT, RECORDS.LT from `ec()` rows 27 to 29 and GV4-2 timeline records, STATUS_CHECKED.LT '2026-11-29'). LT has no entry in `src/checklists.js` or `src/timeline.js` of its own.

All checks were made on **10 December 2026**. Row numbers are the research row numbers (1 to 29). Records use `ref: 'CV-LT row n'`, `checked: '2026-12-10'`.

**Method.**
- I opened the Commission page and posted my own TEDB request with curl's default user-agent (`scratchpad/ltv/`).
- **Blocked hosts.** e-seimas.lrs.lt answers 403 (Cloudflare). www.vmi.lt, nbfc.lrv.lt, finmin.lrv.lt, eimin.lrv.lt, www.infolex.lt and www.banqup.com are refused by the proxy (`connect_rejected`, HTTP 403). I tried each once and did not try anything else on them.
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase search that returns the official page, or a Lithuanian fragment quoted by the search tool from it, or an exact page title at the exact URL) or on two independent official extracts that agree (S-p, medium). The search tool mostly returns paraphrases; one paraphrase alone clears nothing. Infolex (commercial), PwC, finonamai.lt, mokesciu-sufleris.lt, Sovos, vatupdate, Banqup and orbitax were leads only.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| LT_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania | 200 (167 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 20, 2026 13:24". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request, Lithuania (country id 18 from `rest-api/configurations`), dateFrom and dateTo 2026/12/10. HTTP 200, 77 KB, **9 LT rows, all `situationOn` 2026/07/01**: STANDARD 21.0; REDUCED 5.0 (pharmaceuticals; disabled aids; books; newspapers; periodicals) and 12.0 (passenger transport; cultural admission; accommodation). No row for food or restaurant services. |

Search extracts (type S; hosts refuse the proxy). "Exact" means the exact URL and title came back.

| Tag | URL | What the extract gives |
|---|---|---|
| V_ISAF | https://www.vmi.lt/evmi/i.saf-registru-teikimo-terminai and https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas | Two VMI pages. Quoted fragments: "kalendorinio mėnesio – iki kito mėnesio 20 dienos; kalendorinio ketvirčio – iki kito mėnesio 20 dienos"; half-year "iki kito pusmečio pirmo mėnesio 20 dienos"; "Juridiniai asmenys – kalendorinio mėnesio laikotarpiui, iki kito mėnesio 20 dienos". **S-p.** |
| V_FR0600 | https://www.vmi.lt/evmi/pvm-deklaracija-fr0600-84-86-str.-88-89-str.-115-3-str.- ; https://www.vmi.lt/evmi/pvm-deklaraciju-teikimas ; KM1739 PDF | Exact title "PVM deklaracija FR0600 (84-86 str., 88-89 str., 115-3 str.) - VMI". Three VMI pages agree: return filed electronically through EDS by the 25th day of the month after the period. **S-p.** |
| V_78 | https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.- | Exact title "Apskaita, PVM sąskaitų faktūrų registras (78 str.) - VMI". Extracts from that page and from VMI's art. 80 page and publication KM1736/KD-3059 agree: VAT invoices kept 10 years from issue. The paragraph is not agreed (one extract says paragraph 7, the researcher said 5). **S-p.** |
| V_80 | https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.- | Exact title "PVM sąskaitos faktūros informacija (80 str.) - VMI"; VMI PDF "80 straipsnis. PVM sąskaitos faktūros informacija". **S-q** (title). Paragraph 9 for simplified invoices appears in one VMI paraphrase only. |
| V_RATES | https://www.vmi.lt/evmi/pvm-tarifai ; https://www.vmi.lt/evmi/lengvatinis-12-proc.-pvm-tarifas-19-str.- ; https://www.vmi.lt/evmi/documents/20142/391071/Mokes%C4%8Di%C5%B3+%C4%AFstatymo+pakeitimai+nuo+2026-01-01.pdf/ ; https://www.vmi.lt/evmi/pridetines-vertes-mokesciu-pakeitimai-nuo-2026-m. | Exact title "Lengvatinis 12 proc. PVM tarifas (19 str.) - VMI" (**S-q** for art. 19). The VMI rate page and the 2026 changes page agree: 9% reduced rate until 2025-12-31, 12% from 2026-01-01, 5% reduced rate also from 2026. **S-p.** |
| V_SVS | https://www.vmi.lt/evmi/svs-lietuvoje ; https://www.vmi.lt/evmi/5678 ("Apie smulkiojo verslo schemos (SVS) Lietuvoje taikymą Lietuvos apmokestinamiesiems asmenims nuo 2025-05-01 - VMI") ; https://www.vmi.lt/evmi/kada-privaloma-registruotis-pvm-mok%C4%97toju- | Three VMI pages agree: scheme from 2025-05-01; EUR 45,000 limit on consideration in the current or previous calendar year; registration duty above it. **S-p.** |
| V_96 | https://www.vmi.lt/evmi/documents/20142/737112/96+straipsnio+komentaras.pdf/02a46b6b-cd6d-2b5d-42ab-baeed41958f4?t=1689581133787 ; https://www.vmi.lt/evmi/kiti-atvejai-96-str.- | Exact titles "96 straipsnis. Atvejai, kai pirkėjas privalo išskaityti ir ..." and "Kiti atvejai (96 str.) - VMI". **S-q** (title). Two VMI documents agree the invoice carries the note „Atvirkštinis apmokestinimas". |
| V_751 | https://www.vmi.lt/evmi/mokesciu-naujienos/-/asset_publisher/Ayr4qj31Q5pu/content/d-c4-97l-pvm-c4-afstatymo-nr.-ix-751-pakeitimo-c4-afstatymo-ir-su-juo-susijusi-c5-b3-pakeitim-c5-b3-nuo-2025-05-01 | Exact title "Dėl PVM įstatymo Nr. IX-751 pakeitimo įstatymo ir su juo susijusių pakeitimų nuo 2025-05-01 - VMI". **S-q** for the number IX-751. |
| V_EINV | https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga | **Exact** title "Elektroninės sąskaitos faktūros paslauga - VMI" at the exact URL (LT-438). The extract says the service starts from "E. sąskaitų paslaugos nustatymai" in i.SAF and that an e-invoice reaches a buyer only if the buyer agreed to receive them. |
| V_OSS | https://www.vmi.lt/evmi/e-prekyba-ir-pvm-nuo-2021-m.-liepos-1-d.?lang=lt | **Exact** URL and title "E-prekyba ir PVM nuo 2021 m. liepos 1 d. - VMI"; extract quotes "Nauja registracija (OSS)". **S-q.** |
| SABIS | https://eimin.lrv.lt/en/structure-and-contacts/news-1/important-news-for-businesses-as-of-30-august-esaskaita-e-account-will-no-longer-be-available-and-will-be-replaced-by-sabis/ (Ministry of the Economy and Innovation); https://finmin.lrv.lt/lt/paslaugos/SABIS/ (Ministry of Finance); https://nbfc.lrv.lt/lt/sabis/sabis-naujienos/sabis-jau-galima-naudoti-ir-portale-ir-per-universalia-sasaja/ (NBFC) | Exact title (EIMIN): "Important news for businesses: as of 30 August, "E.sąskaita" (e-Account) will no longer be available and will be replaced by SABIS". Extract: transition period 1 July to 31 August, SABIS fully operational on 1 September, E.sąskaita discontinued as of 30 August. Finance Ministry: nuo 2024 m. rugsėjo 1 d. users began using SABIS in place of E. sąskaita. Three official sources agree. **S-p.** |
| NBFC_SABIS | https://nbfc.lrv.lt/lt/sabis/ | **Exact** URL and title "SABIS - Nacionalinis bendrųjų funkcijų centras". **S-q.** |
| E_CONSENT | e-seimas / e-tar definition of "elektroninė PVM sąskaita faktūra" (extract printed by the search tool); LT_EC | Extract: "...išrašyta ir gauta elektroniniu formatu, ir kuri gali būti naudojama, tik esant išankstiniam pirkėjo sutikimui". LT_EC (O): "It is optional, contingent on mutual business agreements". With the VMI i.SAF page (a buyer must have agreed to receive e-invoices). **S-p** (medium). |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| e-seimas.lrs.lt | HTTP 403 (Cloudflare "Attention Required") |
| www.vmi.lt, nbfc.lrv.lt, finmin.lrv.lt, eimin.lrv.lt, www.infolex.lt, www.banqup.com | proxy `connect_rejected` 403 |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |

## Focus checks (answers first)

1. **LT-428 (CLEARED WITH EDIT, S-p).** Paper and electronic invoices are valid; an electronic invoice needs the buyer's prior consent (E_CONSENT, LT_EC, V_EINV). The word "PDF" is in no official source I saw. Only a PwC article (not official) says a PDF sent by e-mail counts as electronic. Dropped from the text.
2. **LT-429 (CLEARED WITH EDIT, S-p).** The deadline is the 20th of the month after the tax period; it is not "monthly" for everyone: a quarter ends with the 20th of the next month and a half-year with the 20th of the first month of the next half-year (V_ISAF).
3. **LT-1099 (CLEARED WITH EDIT, S-q).** "No IX-751" was doubled. The number IX-751 is confirmed by a VMI page title (V_751). "5 March 2002" is in no extract I saw; removed. The act itself was not opened (e-seimas 403), so `url` stays null.
4. **Retention (LT-1103, CLEARED WITH EDIT, S-p).** 10 years from issue, art. 78; paragraph unconfirmed (one extract says 7, the researcher 5): no paragraph in the text. "In the form issued or received" came only from Infolex; not used.
5. **Art. 96, art. 19, small business, FR0600.** Art. 96 is cleared on VMI titles (S-q), art. 19 on a VMI title (S-q) plus TEDB for the rates (O), the EUR 45,000 limit on three VMI pages (S-p), and the 25th on three VMI pages (S-p). The 9% rate ended on 31 December 2025 (two VMI pages, S-p); 21%, 5% and 12% are TEDB (O) with `situationOn` 2026/07/01.
6. **SABIS start (LT-431 and LT-435, flagged, O in the ledger).** Three official sources (Ministry of the Economy and Innovation, Ministry of Finance, NBFC) agree: parallel running 1 July to 31 August 2024, SABIS the only system from 1 September 2024, E. sąskaita off from 30 August. The Commission page (O) says "from July 2024" in one place and "September 2024" in two. "Since 1 July 2024 it runs through SABIS" is therefore not accurate as a sole-system date. Edit in section A.
7. **2028 B2B target.** The Commission page (O) says "mandatory eInvoicing targeted for 1 January 2028". No national law found. **Do not state as law**; the current b2b headline ("no confirmed date") stands.
8. **Art. 79 and 80 new wording from 2026-07-01.** Unread (e-seimas 403, Infolex blocked). Every article number below is "as shown in extracts of the text before that date". Rows that depend on paragraph numbers (LT-1102) stay not yet checked.
9. **LT-436 (REJECTED).** The Commission page has no mention of BT-10, BT-13 or "buyer reference" (grep of the opened page). Not found in any Lithuanian source.
10. **LT-439 (Banqup) rejected**; replaced by the official NBFC SABIS page (S-q title).
11. **Products.** All six cells re-checked against my own TEDB (section F). PR-B records already exist; none duplicated.

---

## Results by target file and object

`CHECKED = '2026-12-10'`.

### A. `src/others.js` → `LT`: B2B, B2G, timeline, sources

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 14 | LT-428 | `b2b.details[0]` | **CLEARED WITH EDIT** (S-p) | `'Paper invoices and electronic invoices are both valid. An electronic invoice needs the buyer’s prior consent.'` Focus 1. | S, V_EINV |
| 15 | LT-429 | `b2b.details[1]` | **CLEARED WITH EDIT** (S-p) | `'Registers of issued and received VAT invoices are sent to the tax authority (VMI) through i.SAF for each VAT period, by the 20th day of the following month.'` Focus 2. | S, https://www.vmi.lt/evmi/i.saf-registru-teikimo-terminai |
| 16 | LT-432 | `b2g.formats` | **CLEARED** (O) | LT_EC: "supports standard formats like Peppol BIS Billing 3.0 and CII"; "follows the European eInvoicing standard (EN 16931)"; "There is no national CIUS or additional extensions." Text stands. | O, LT_EC |
| 17 | LT-433 | `b2g.channel` | **CLEARED** (O) | LT_EC: "All invoices to public institutions must be submitted through SABIS, either via the online portal, through API integration, or using Peppol." Text "SABIS or Peppol" stands. | O, LT_EC |
| 13 | LT-436 | `national[0]` | **REJECTED** | Focus 9. No official Lithuanian source; the Commission page does not mention it. Leave without a record, or remove. | none |
| 18 | LT-437 | `sources[0]` | **CLEARED** (O) | Opened, 200; title "eInvoicing in Lithuania". | O, LT_EC |
| 19 | LT-438 | `sources[1]` | **CLEARED WITH EDIT** (S-q) | Exact URL and title seen (V_EINV); host refused. Change `type: 'O'` to `type: 'S'`. | S, V_EINV |
| 20 | LT-439 | `sources[2]` | **REJECTED** (vendor blog) and **CLEARED WITH EDIT** (replace) | Replace with `{ title: 'SABIS (Nacionalinis bendrųjų funkcijų centras)', url: 'https://nbfc.lrv.lt/lt/sabis/', type: 'S' }` (NBFC_SABIS). | S, NBFC_SABIS |

Flagged (out of scope, O in the ledger): **LT-431** `b2g.status` headline and **LT-435** `timeline[1]`. Suggested edits, evidence SABIS (S-p) and LT_EC (O). Not counted below:
- `headline: 'E-invoicing to public bodies has been mandatory since 1 July 2017. SABIS replaced the E. sąskaita system in 2024: both ran side by side from 1 July, and SABIS has been the only system since 1 September 2024.'`
- `timeline[1]`: `{ date: 'Jul 2024', text: 'SABIS starts alongside E. sąskaita; sole B2G system from 1 Sep 2024.' }`
- The existing GV4 records for `timeline[1]` and `b2g.status` may stay; add the CV-LT records in section G only if the COO applies the edits.

Paste-ready LT block (rows 14, 15, 19, 20 and the flagged SABIS edits; other fields unchanged; set `lastReviewed: '2026-12-10'`):

```js
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate, and no confirmed date for one.', details: ['Paper invoices and electronic invoices are both valid. An electronic invoice needs the buyer’s prior consent.', 'Registers of issued and received VAT invoices are sent to the tax authority (VMI) through i.SAF for each VAT period, by the 20th day of the following month.'], formats: [], channel: null },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 July 2017. SABIS replaced the E. sąskaita system in 2024: both ran side by side from 1 July, and SABIS has been the only system since 1 September 2024.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'SABIS or Peppol' },
    national: [peppolRef(['b2g'])], // CV-LT row 13: rejected (no official source for the BT-10/BT-13 rule); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Jul 2017', text: 'B2G e-invoicing mandatory.' }, { date: 'Jul 2024', text: 'SABIS starts alongside E. sąskaita; sole B2G system from 1 Sep 2024.' }],
    sources: [
      { title: 'eInvoicing in Lithuania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania', type: 'O' },
      { title: 'Elektroninės sąskaitos faktūros paslauga (VMI)', url: 'https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga', type: 'S' },
      { title: 'SABIS (Nacionalinis bendrųjų funkcijų centras)', url: 'https://nbfc.lrv.lt/lt/sabis/', type: 'S' },
    ],
```

Do not add a B2B date: the Commission "targeted for 1 January 2028" is a target, not law (focus 7).

### B. `src/legal.js` → `lt` (MS_TOPICS order)

All topic rows: `checked: '2026-12-10'`. `lastAmendment` stays null (no amendment date seen).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 1 | LT-1099 | `main` | **CLEARED WITH EDIT** (S-q, number only) | `main: { title: 'Pridėtinės vertės mokesčio įstatymas', cite: 'No IX-751', url: null, type: O, note: 'Adoption date not checked; the consolidated text could not be opened (e-seimas.lrs.lt answers 403).', checked: '2026-12-10', checkType: 'S' },` Focus 3. |
| 2 | LT-1100 | `content` | **CLEARED** (S-q, title) | `content: { art: 'art. 80', url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-', checked: '2026-12-10', checkType: 'S' },` Exact title at the exact URL. A new wording applies from 2026-07-01 (unread). |
| 4 | LT-1101 | `deadline` | **NOT YET CHECKED** | Only paraphrases of "nedelsiant", 10th of the next month and 15 days; the article (78, 78-1 or 79) is not confirmed and the sources differ in age. |
| 3 | LT-1102 | `simplified` | **NOT YET CHECKED** | Art. 80(9) rests on one VMI paraphrase and an Infolex text (not official). The art. 79(13) EUR 100 limit and 79(14) till-receipt point were not seen. Leave the current row as it is (it already says 79(14) is not checked) and give it no CV record. |
| 7 | LT-1103 | `retention` | **CLEARED WITH EDIT** (S-p) | `retention: { art: 'art. 78 (VAT invoices for domestic supplies, and invoices received by Lithuanian taxable persons, are kept for 10 years from issue; paragraph not confirmed)', url: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-', checked: '2026-12-10', checkType: 'S' },` Focus 4. |
| 8 | LT-1104 | `einvoice` | **CLEARED WITH EDIT** (O for B2G, S-p for consent) | `einvoice: { art: 'B2G: e-invoices to public bodies mandatory since 1 July 2017 under the Law on Public Procurement, now through SABIS. B2B and B2C: no mandate; an electronic VAT invoice needs the buyer’s prior consent (article of the VAT Law not confirmed)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania', checked: '2026-12-10', checkType: 'S' },` LT_EC (B2G, no B2B mandate: O); E_CONSENT. The researcher's "art. 79" is dropped. |
| 9 | LT-1105 | `reverse` | **CLEARED WITH EDIT** (S-q for art. 96; S-p for the note) | `reverse: { art: 'art. 96 (cases where the buyer accounts for the VAT); the invoice carries the note „Atvirkštinis apmokestinimas“ (article for the note not confirmed)', url: 'https://www.vmi.lt/evmi/kiti-atvejai-96-str.-', checked: '2026-12-10', checkType: 'S' },` |
| 5 | LT-1106 | `rates` | **CLEARED WITH EDIT** (O for the rates; art. 19 S-q; 9% end S-p) | `rates: { art: 'art. 19: 21% standard; reduced rates 5% and 12%; the former 9% reduced rate ended on 31 December 2025', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-10', checkType: 'O' },` TEDB (O); V_RATES. |
| 10 | LT-1107 | `oss` | **NOT YET CHECKED** | No article text seen; only a file name and a page title. (The VMI OSS facts in section D are cleared for the portal only.) |
| 6 | LT-1108 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: 'Small-business scheme (SVS) from 1 May 2025: no VAT is charged while the consideration received in the current or previous calendar year does not exceed EUR 45,000; registration is required once it is exceeded (article and paragraph numbers not confirmed)', url: 'https://www.vmi.lt/evmi/svs-lietuvoje', checked: '2026-12-10', checkType: 'S' },` V_SVS. "No input VAT deduction", the EUR 100,000 and EUR 14,000 limits and "art. 71" came from one paraphrase or Infolex only; left out. |
| 11 | LT-1109 | `reporting` | **CLEARED WITH EDIT** (S-p) | `reporting: { art: 'VAT return FR0600 (VMI cites arts. 84-86, 88-89 and 115-3): filed electronically by the 25th day of the month after the tax period. Invoice registers are sent to VMI through i.SAF by the 20th day of the month after the period (half-year periods: the 20th of the first month of the next half-year)', url: 'https://www.vmi.lt/evmi/pvm-deklaracija-fr0600-84-86-str.-88-89-str.-115-3-str.-', checked: '2026-12-10', checkType: 'S' },` V_FR0600; V_ISAF. The register order "VA-38" and the article for the return deadline (Infolex "art. 85") not cleared. |
| 12 | LT-1110 | `penalties` | **NOT YET CHECKED** | Only a Tax Administration Law article title; the extracts disagree on amounts and say nothing on invoices. |

Paste-ready `lt` entry (topics in MS_TOPICS order; `deadline`, `simplified`, `oss`, `penalties` omitted so they show as not yet checked, except `simplified` which stays as it is today):

```js
  { id: 'lt', code: 'LT', name: 'Lithuania', level: 'ms', lang: ['Lithuanian'], access: 'Free (e-seimas.lrs.lt, vmi.lt); Lithuanian only',
    main: { title: 'Pridėtinės vertės mokesčio įstatymas', cite: 'No IX-751', url: null, type: O, note: 'Adoption date not checked; the consolidated text could not be opened (e-seimas.lrs.lt answers 403).', checked: '2026-12-10', checkType: 'S' },
    rules: [], lastAmendment: null,
    // Country verification LT (CV-LT, 10 December 2026): e-seimas answers 403 and vmi.lt refuses the proxy, so most rows rest on search extracts.
    // New wording of arts. 79 and 80 from 2026-07-01 was not read.
    topics: {
      content: { art: 'art. 80', url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-', checked: '2026-12-10', checkType: 'S' },
      simplified: { art: 'art. 80(9) (shorter list of details; the art. 79(14) till-receipt point is not yet checked)', url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-', checked: GV4, checkType: 'S' },
      retention: { art: 'art. 78 (VAT invoices for domestic supplies, and invoices received by Lithuanian taxable persons, are kept for 10 years from issue; paragraph not confirmed)', url: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-', checked: '2026-12-10', checkType: 'S' },
      einvoice: { art: 'B2G: e-invoices to public bodies mandatory since 1 July 2017 under the Law on Public Procurement, now through SABIS. B2B and B2C: no mandate; an electronic VAT invoice needs the buyer’s prior consent (article of the VAT Law not confirmed)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania', checked: '2026-12-10', checkType: 'S' },
      reverse: { art: 'art. 96 (cases where the buyer accounts for the VAT); the invoice carries the note „Atvirkštinis apmokestinimas“ (article for the note not confirmed)', url: 'https://www.vmi.lt/evmi/kiti-atvejai-96-str.-', checked: '2026-12-10', checkType: 'S' },
      rates: { art: 'art. 19: 21% standard; reduced rates 5% and 12%; the former 9% reduced rate ended on 31 December 2025', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-10', checkType: 'O' },
      smallbiz: { art: 'Small-business scheme (SVS) from 1 May 2025: no VAT is charged while the consideration received in the current or previous calendar year does not exceed EUR 45,000; registration is required once it is exceeded (article and paragraph numbers not confirmed)', url: 'https://www.vmi.lt/evmi/svs-lietuvoje', checked: '2026-12-10', checkType: 'S' },
      reporting: { art: 'VAT return FR0600 (VMI cites arts. 84-86, 88-89 and 115-3): filed electronically by the 25th day of the month after the tax period. Invoice registers are sent to VMI through i.SAF by the 20th day of the month after the period (half-year periods: the 20th of the first month of the next half-year)', url: 'https://www.vmi.lt/evmi/pvm-deklaracija-fr0600-84-86-str.-88-89-str.-115-3-str.-', checked: '2026-12-10', checkType: 'S' },
    } },
```

`simplified` keeps its GV4 date and is not re-cleared. `content` is re-dated because the exact title was seen again.

### C. `src/timeline.js`

LT has no timeline node of its own. Nothing to change.

### D. `src/oss.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 21 | LT-1192 | `PORTALS.LT` | **CLEARED** (S-q) | Exact URL and title "E-prekyba ir PVM nuo 2021 m. liepos 1 d. - VMI" (V_OSS); the extract quotes "Nauja registracija (OSS)". URL stands. Add `LT: 'S'` to `PORTAL_CHECK`. Record: S, the same URL. |

### E. `src/checklists.js`

LT has no checklist entry. Nothing to change.

### F. `src/products.js`

| Row | Ledger | Key | Verdict | Evidence (my own TEDB, 2026/07/01) |
|---|---|---|---|---|
| 22 | LT-1343 | `food.LT` | **NOT YET CHECKED** | No LT row with a food category. 21% would be an inference from the absence of a reduced row; not cleared. No record. |
| 23 | LT-1344 | `restaurant.LT` | **NOT YET CHECKED** | Same. No record. |
| 24 | LT-1345 | `books.LT` | **CLEARED** (O) | REDUCED 5.0, books, newspapers and periodicals "either on physical means of support or supplied electronically"; newspapers and periodicals rows "With the exception of erotic and/or violent publications, or publications non-compliant with the professional ethics." Cell `rate: 5` stands. |
| 25 | LT-1346 | `medicines.LT` | **CLEARED** (O) | REDUCED 5.0 "medicaments, medical aids and food products for special medical purposes, fully or partially compensated by the Compulsory Health Insurance Fund … as well as for all non-compensated prescribed medicines". Nothing for non-prescription medicines; `rate: null` plus note stands. |
| 26 | LT-1347 | `air.LT` | **CLEARED** (O) | REDUCED 12.0, passenger transport, "Applies only for established domestic regular routes"; CPA list includes 51.10.11. Nothing on international flights; `rate: null` plus note stands. |
| 27 | LT-1348 | `transport.LT` | **CLEARED** (O) | Same 12.0 row; CPA 49.11.00, 49.12.00, 49.31.12, 49.31.21, 49.31.22, 50.10.11, 50.10.19, 50.30.11, 50.30.19. No taxi or non-regular row. Cell stands. |
| 28 | LT-1349 | `accommodation.LT` | **CLEARED** (O) | REDUCED 12.0 "Accommodation provided in hotels and similar establishments, including … holiday accommodation and the letting of places on camping or caravan sites"; "In accordance with the procedure laid down in the legislation governing tourism". Cell `rate: 12` stands. |
| 29 | LT-1350 | `culture.LT` | **CLEARED** (O) | REDUCED 12.0 "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions…"; "other than VAT-exempt services provided by non-profit legal entities". Cell `rate: 12` stands. |

No cell text changes. The PR-B records at `src/products.js` lines 120 to 125 (type O, TEDB, 2026-12-08) already cover rows 24 to 29, so no record is added. The only difference is the check date (2026-12-10).

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification LT (docs/country-verify/lt-verified.md), checked 10 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (e-seimas.lrs.lt answers 403; vmi.lt, nbfc.lrv.lt, finmin.lrv.lt and eimin.lrv.lt refuse the proxy).
const LT_EC = `${EC}467108892/eInvoicing+in+Lithuania`;
const LT_ISAF = 'https://www.vmi.lt/evmi/i.saf-registru-teikimo-terminai';
const LT_EINV = 'https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga';
const LT_SABIS = 'https://nbfc.lrv.lt/lt/sabis/';
const cvlt = (type, url, row) => recAt(type, url, `CV-LT row ${row}`, '2026-12-10');
const CV_LT = { LT: {
  'b2b.details[0]': cvlt('S', LT_EINV, '14 (as edited; consent S-p)'),
  'b2b.details[1]': cvlt('S', LT_ISAF, '15 (as edited; S-p)'),
  'b2g.formats': cvlt('O', LT_EC, 16), 'b2g.channel': cvlt('O', LT_EC, 17),
  'sources[0]': cvlt('O', LT_EC, 18), 'sources[1]': cvlt('S', LT_EINV, '19 (as edited)'),
  'sources[2]': cvlt('S', LT_SABIS, '20 (as edited; replaces the Banqup blog)'),
  // only if the COO applies the SABIS edits to b2g.status and timeline[1] (flagged LT-431, LT-435):
  // 'b2g.status': cvlt('S', LT_SABIS, 'LT-431 (as edited; three official sources, S-p; Commission page O)'),
  // 'timeline[1]': cvlt('S', LT_SABIS, 'LT-435 (as edited; S-p)'),
} };
// add CV_LT to the merge list: [..., CV_CY, CV_LT]
```

- Legal rows carry their own `checked` and `checkType`; section B gives them.
- `PORTAL_CHECK.LT = 'S'` (section D). No record for `national[0]` (row 13, rejected).
- Keep `RECORDS.LT['b2b.status']`, `['b2c.status']`, `['b2g.status']` (ec rows 27 to 29) and the GV4-2 timeline records unless the SABIS edits are applied.
- `STATUS_TYPE.LT` stays 'O'; `STATUS_CHECKED.LT` may move to '2026-12-10' (the Commission page was re-opened, the three statuses stand: B2B no, B2C no, B2G yes).

---

## H. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| LT-426 | `standardRate` | Stands. TEDB: STANDARD "21.0", `situationOn` 2026/07/01. |
| LT-427 | `b2b.status` | Stands. LT_EC: "There is no business-to-business (B2B) mandate."; "It is optional, contingent on mutual business agreements". The 2028 target is not law. |
| LT-430 | `b2c.status` | Stands. LT_EC: "There is no business-to-consumer (B2C) mandate." |
| LT-431 | `b2g.status` | Mandatory since 1 July 2017: stands. The SABIS start date needs the edit in section A. |
| LT-434 | `timeline[0]` | Stands. LT_EC: "Since 1 July 2017, all suppliers participating in public procurement contracts were required to submit structured electronic invoices". |
| LT-435 | `timeline[1]` | Needs the edit in section A (July 2024 was parallel running only). |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 12 | LT-432, 433, 437, 1345, 1346, 1347, 1348, 1349, 1350 (O); LT-438, 1100, 1192 (S) |
| CLEARED WITH EDIT | 10 | LT-428, 429, 439, 1099, 1103, 1104, 1105, 1108, 1109 (S); LT-1106 (O rates) |
| REJECTED | 1 | LT-436 (LT-439 as written is also rejected, but its replacement is cleared above) |
| NOT YET CHECKED | 6 | LT-1101, 1102, 1107, 1110, 1343, 1344 |

12 + 10 + 1 + 6 = 29 ledger items.

**LT verified: 22 cleared (10 O, 12 S), 10 cleared with edit, 1 rejected, 6 still not yet checked.**

(Cleared = the 12 without edit plus the 10 with edit. O: LT-432, 433, 437, 1345 to 1350 and the LT-1106 rates; S: LT-438, 1100, 1192 and nine S edits.)

Researcher findings I changed:
- LT-1099: researcher CORRECTED with "date not re-checked"; I drop the date entirely and keep only the number (S-q).
- LT-1102: researcher CONFIRMED for art. 80(9); I leave it not yet checked (one official paraphrase; the Infolex text is not official).
- LT-1103: art. 78(5) not repeated; the paragraph is unconfirmed. The "form issued or received" wording dropped (Infolex only).
- LT-1104: "art. 79" dropped; the consent rule is S-p only.
- LT-1108: "art. 71", "no input VAT deduction", EUR 100,000 and EUR 14,000 dropped (one paraphrase or Infolex only).
- LT-1109: Infolex "art. 85" and the register order "VA-38" dropped.
- LT-438: researcher NOT FOUND; I saw the exact URL and title, so it clears (S-q).
- LT-1192: cleared (S-q), as the researcher had it.
- LT-439: researcher NOT FOUND; I reject the vendor source and replace it with the official NBFC page.
- SABIS date: researcher flagged; three official sources agree on the 1 July parallel run and 1 September sole use.

## Still open

1. **Current VAT Law text** (e-seimas 403; Infolex blocked): paragraph numbers for retention, simplified invoices (80(9), 79(13), 79(14)), the issue deadline (LT-1101), the OSS articles (LT-1107), the small-business articles, and the new wording of arts. 79 and 80 from 2026-07-01.
2. **Penalties (LT-1110):** the amounts and any invoice-specific penalty.
3. **Food and restaurant (LT-1343, 1344):** needs the text of art. 19; TEDB has no row.
4. **Main act:** adoption date and an opened URL (e-seimas TAIS.163423).
5. **B2B 2028:** a national bill or law, if any (the Commission page says only "targeted").

---

## Pro version facts (Lithuania)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-title search extract; "S-p" = two or more official extracts that agree. Facts I could not clear are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1 | Tax authority and tools | **CLEARED** (S-q, in part) | "VMI (Valstybinė mokesčių inspekcija) runs i.SAF, the subsystem of i.MAS for VAT invoice registers; the VAT return FR0600 is filed electronically through EDS." V_ISAF, V_FR0600. The OSS is reached by logging in and choosing "Nauja registracija (OSS)" (V_OSS). |
| P2 | B2G platform | **CLEARED** (O) | "SABIS (Sąskaitų administravimo bendroji informacinė sistema) is run by the National Centre for Shared Services (NBFC); invoices go in through the portal, API integration or Peppol; Peppol BIS Billing 3.0 and CII; no national CIUS." LT_EC. The Commission page names the Ministry of the Economy as responsible authority and the Ministry of Finance as overseeing SABIS (LT_EC). |
| P3 | SABIS timing | **CLEARED** (S-p; O in part) | "SABIS ran alongside E. sąskaita from 1 July 2024 and has been the only B2G system since 1 September 2024." Section A, SABIS. |
| P4 | Mandate status | **CLEARED** (O) | "No B2B or B2C mandate; B2G mandatory since 1 July 2017 under the Law on Public Procurement." LT_EC. **Not cleared as law:** "mandatory eInvoicing targeted for 1 January 2028". |
| P5 | Deadlines | **CLEARED** (S-p) | "Invoice registers go to VMI through i.SAF by the 20th day of the month after the period; the FR0600 return is due by the 25th day of the month after the period." V_ISAF, V_FR0600. OSS return: the last day of the month after the period (VMI OSS page extract, S; only one extract, **not cleared**). |
| P6 | Rates | **CLEARED** (O; S-p for the end of the 9% rate) | "21% standard; reduced 5% and 12%. The 9% rate ended on 31 December 2025." TEDB; V_RATES. |
| P7 | Small-business scheme | **CLEARED** (S-p) | "From 1 May 2025: EUR 45,000 limit in Lithuania." V_SVS. **Not cleared:** EUR 100,000 EU-wide limit; EUR 14,000 for intra-EU acquisitions (one extract each). |
| P8 | Retention | **CLEARED** (S-p) | "VAT invoices are kept for 10 years from issue (art. 78)." V_78. |
| P9 | Language and access | **CLEARED** | Lithuanian only; vmi.lt free. The act on e-seimas.lrs.lt is behind a bot check for this session. |

Pro totals: 9 rows: 8 cleared (some in part), 1 with a not-cleared part.
