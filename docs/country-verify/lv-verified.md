# LV Latvia: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for LV. I shared no notes with the researcher and did not read the researcher's saved copies (`lv/pvn.txt`, `lv/gl.txt`, `lv/gl-groz.txt`, `lv/gl2025.txt`, `lv/mk365040.txt`, `lv/mk306273.txt`, `lv/ec.txt`, `lv/aal.html`).
Input:
- `docs/country-verify/lv-research.md` (34 ledger items, finished 9 December 2026).
- The 41 LV items in `docs/verification-ledger.json`. 34 are S or L and in scope. LV-407 (standard rate), LV-413 (b2c.status), LV-417 (simplified) and LV-1087 to LV-1090 (legal main, content, deadline, simplified) are O and out of scope; I re-read them in passing (section I).
- The current text in `src/others.js` (`LV`), `src/legal.js` (`lv`), `src/timeline.js` (`lv-2028`), `src/oss.js` (PORTALS.LV; no PORTAL_CHECK.LV), `src/products.js` (eight LV cells; seven PR-B records, none for restaurant) and `src/verified.js` (ITEMS.LV, RECORDS.LV `b2c.status` from `ec()` row 26 and `simplified` from GV4-7, STATUS_CHECKED.LV '2026-11-29', no STATUS_TYPE.LV). LV has no entries in `src/checklists.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 34). Records use `ref: 'CV-LV row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/lvv/`). The version labels of the two consolidated laws were read from likumi.lv's own version selector in the page source.
- **Blocked hosts.** I tried each Latvian host once. Refused by the proxy with `403 Forbidden (agent proxy: no rule or network setting allows this host)`: www.vid.gov.lv (the e-rēķini page, the guidelines PDF 35808, the news item used by `lv.reporting`), eds.vid.gov.lv, m.likumi.lv, www.fm.gov.lv, www.vestnesis.lv, www.saeima.lv (the source of the `lv-2028` node). eur-lex.europa.eu returned HTTP 202 (challenge page); not used. I did not change the user agent, use another fetcher or call any API on these hosts. For VID I used web-search extracts only (type **S**), limited to vid.gov.lv.
- **S rule.** An S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p, medium). Most extracts were summaries written by the search tool; one summary alone clears nothing. Vendor and adviser pages (Edicom, Marosa, PwC, KPMG, ecosio, Forvis Mazars, lvportals.lv, lsm.lv) were leads only; I did not open Edicom or Marosa because nothing rests on them.
- likumi.lv is the official legal acts portal of the official publisher; its "Tiesību akta pase" block gives adoption, entry into force and the Latvijas Vēstnesis issue for each act.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| GL | https://likumi.lv/ta/id/324249-gramatvedibas-likums | 200 (177 KB). Grāmatvedības likums, consolidated. Version selector: "27.03.2026.-09.01.2028. Spēkā esošā" (current); a future version "10.01.2028.-... Nākotnes" exists (art. 18.1, not e-invoicing). Art. 1(1) point 9, art. 3(1) point 3, art. 11(14) to (16), art. 28, art. 43 and transitional provisions 8 to 11 read. |
| GL24 | https://likumi.lv/ta/id/356316-grozijumi-gramatvedibas-likuma | 200. Pase: "Pieņemts: 31.10.2024. Stājas spēkā: 01.01.2025. … Publicēts: Latvijas Vēstnesis , 221, 12.11.2024." Adds art. 11(14)–(16) and transitional provisions 8–11; original point 8 says "sākot no 2026. gada 1. janvāra". |
| GL25 | https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma | 200. Pase: "Pieņemts: 05.06.2025. Stājas spēkā: 12.06.2025. … Publicēts: Latvijas Vēstnesis , 111, 11.06.2025." Text: "aizstāt 8. punktā skaitli "2026" ar skaitli "2028""; rewrites the second sentence of point 10; "Likums Saeimā pieņemts 2025. gada 5. jūnijā." |
| MK749 | https://likumi.lv/ta/id/365040 | 200. "Ministru kabineta noteikumi Nr. 749 Rīgā 2025. gada 9. decembrī"; issued under art. 11(15) GL. Pase: "Numurs: 749 Pieņemts: 09.12.2025. Stājas spēkā: 13.12.2025. Publicēts: Latvijas Vēstnesis , 240, 12.12.2025."; responsible body Finanšu ministrija. Points 1 to 19 read. |
| MK154 | https://likumi.lv/ta/id/306273 | 200. "Ministru kabineta noteikumi Nr. 154 Rīgā 2019. gada 9. aprīlī"; Pase "Pieņemts: 09.04.2019. Stājas spēkā: 18.04.2019. Publicēts: Latvijas Vēstnesis , 78, 17.04.2019." Points 1 to 7 read, 6.1 and 6.2 "(MK 22.03.2022. noteikumu Nr. 188 redakcijā)". |
| PVN | https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums | 200 (816 KB). Version selector "01.01.2026.-... Spēkā esošā". Arts. 41, **42 (read in full, paragraphs 1 to 18)**, 46(3), 52(1) point 17, 59, 125(1), 133, 139.1, 140.2 to 140.4, 141 to 143.5, 146 and transitional provisions 38 to 48 read; whole text searched for "ēdin" and "restorān". |
| AAL | https://likumi.lv/ta/id/303007 | 200. Administratīvās atbildības likums; art. 16(2): "Viena naudas soda vienība ir pieci euro ." |
| LV_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108891/eInvoicing+in+Latvia | 200 (169 KB). "Created by Warren Vercruysse , last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 16, 2026 19:25". |

Search extracts (type S; vid.gov.lv and eds.vid.gov.lv refuse the proxy).

| Tag | URL | What the extract gives |
|---|---|---|
| VID_E | https://www.vid.gov.lv/lv/e-rekini | Listed at the exact URL, title "E-rēķini", in two searches limited to vid.gov.lv. Summaries: B2B use voluntary until the deadline; mandatory for all companies from 01.01.2028. My exact-phrase search for "e-rēķinu būs obligāti jālieto visiem uzņēmumiem arī B2B darījumos" did **not** return this page (it returned other VID files and press), so the researcher's quoted extract is not S-q for me. Title at exact URL only. |
| VID_G | https://www.vid.gov.lv/lv/media/35808/download | Listed at the exact URL (the app's URL, without `?attachment=`), title "E-rēķinu noformēšanas vadlīnijas Materiāls sagatavots: 30.09.2026. 2 Saturs". Summary: voluntary until 31.12.2027, mandatory from 01.01.2028; voluntary data submission by non-budget companies 1 January 2026 to 31 December 2027. Title at exact URL; summary agrees with GL (O). |
| VID_OSS | https://www.vid.gov.lv/en/vat-e-commerce-special-scheme-oss | Listed at the exact URL, title "VAT e-commerce special scheme OSS". Summaries (VID guide, VID FAQ): registration for the special schemes through the VID Electronic Declaration System; OSS quarterly, IOSS monthly. Agrees with PVN art. 140.3(3) (O). |
| EDS_OSS | https://eds.vid.gov.lv/SAKREGv2/M1SSInfo | Listed with the bare URL as its title (not "VID EDS - Elektroniskās deklarēšanas sistēma" as the researcher saw). One summary describes the page as the OSS registration form to be filled in by **third-country** businesses ("komersantiem, kuri ir trešo valstu vai trešo teritoriju nodokļu maksātāji"); my exact-phrase search for that sentence returned no VID page. Not cleared as the portal for a Latvian supplier. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.vid.gov.lv, eds.vid.gov.lv | proxy 403 ("no rule or network setting allows this host") |
| m.likumi.lv | proxy 403 (likumi.lv itself opens) |
| www.fm.gov.lv, www.vestnesis.lv, www.saeima.lv | proxy 403 |
| eur-lex.europa.eu | HTTP 202 challenge page; not used |
| likumi.lv, ec.europa.eu (Digital Building Blocks) | **work** |

## Focus checks (answers first)

1. **B2G started on 1 January 2025, not 2026 (LV-414, 418, 774, 1092, 1097: CLEARED WITH EDIT, O).** GL24: "Likums stājas spēkā 2025. gada 1. janvārī." It adds art. 11(14): "Attaisnojuma dokumentu, kuru uzņēmums izsniedz citam Latvijas Republikā reģistrētam uzņēmumam - preces vai pakalpojuma saņēmējam - samaksāšanai (rēķinu), noformē kā strukturētu elektronisko rēķinu." Only invoices to companies "kas nav budžeta iestāde" are deferred (GL transitional provision 8, now 2028). Transitional provision 9 (GL, current): "Attiecībā uz darījumiem, kuri noslēgti līdz 2024. gada 31. decembrim un kuros uzņēmums izsniedz attaisnojuma dokumentu citam uzņēmumam — budžeta iestādei, šā likuma 11. panta četrpadsmito daļu sāk piemērot ne vēlāk kā no 2026. gada 1. janvāra." Transitional provision 10 (GL, current): data to VID for invoices to budget institutions "sākot no 2026. gada 1. janvāra", and for the point-8 companies "sākot no 2028. gada 1. janvāra". LV_EC agrees: "Since January 1, 2025 Latvia has a mandatory Business-to-Government (B2G) eInvoicing mandate in place to issue eInvoices"; "If a contract with a budget institution was concluded before 31 December 2024, the obligation to issue eInvoices may be deferred until 1 January 2026." So **1 January 2026 is the VID data date and the long-stop for old contracts**, not the start of B2G e-invoicing. The `lv-2028` node is also wrong on direction: the scope is suppliers **to** budget institutions, not suppliers that are budget institutions. "Budget institutions" covers state-budget institutions, partly state-funded derived public persons and budget-unfunded institutions (GL art. 3(1) point 3).
2. **Which law moved B2B to 2028 (O).** likumi.lv 356316 (GL24) is the law of **31 October 2024** (LV 221, 12.11.2024) and set B2B at **2026** ("sākot no 2026. gada 1. janvāra"). The move to **1 January 2028** is the law of **5 June 2025**, likumi.lv **361104** (GL25; LV 111, 11.06.2025; in force 12.06.2025): "aizstāt 8. punktā skaitli "2026" ar skaitli "2028"". The current consolidated GL shows point 8 with "2028" and the note "(31.10.2024. likuma redakcijā ar grozījumiem, kas izdarīti ar 05.06.2025. likumu, kas stājas spēkā 12.06.2025.)". `lv.einvoice` should cite the consolidated GL, and GL25 should be cited for the date change; 356316 alone supports neither 2028 nor the app's text.
3. **Channels under Cabinet Regulation No. 749 of 9 December 2025 (O).** Point 4: "4.1. oficiālo elektronisko adresi, ja ir aktivizēts oficiālās elektroniskās adreses konts; 4.2. pakalpojumu sniedzēja jeb operatora piegādes kanālu; 4.3. citu piegādes kanālu (starpsistēmu integrāciju, elektroniskā pasta adresi, citu elektroniskās piegādes kanālu)." Point 5: "Uzņēmumi vienojas par savstarpēji izmantojamo piegādes kanālu vai kanāliem e-rēķinu apritei." **Peppol is not named as a channel.** Point 7: VID receives and stores e-invoices; "XML struktūra atbilst UBL 2.1 un Pan-European Public Procurement On-Line (PEPPOL) BIS Billing 3.0 specifikācijai ( Core Invoice Usage Specification (CIUS) )". Read narrowly, point 7 fixes the structure of the e-invoices submitted to and stored by VID; GL art. 1(1) point 9 fixes EN 16931-1:2017 with CEN/TS 16931-2:2017 for every structured e-invoice. Point 10 (to VID): e-address, an operator channel integrated with the VID API, or the VID EDS API or file upload. Point 11: e-address traffic goes to VID automatically. Point 14: "E-rēķinu Valsts ieņēmumu dienestam iesniedz vienu reizi ne vēlāk kā piecu darbdienu laikā pēc tā nosūtīšanas dienas." (**5 working days after the day it is sent**, once). Point 18: companies that are not budget institutions may submit voluntarily "sākot ar 2026. gada 1. janvāri". LV_EC calls operators "invoicing service providers/operators (PEPPOL service providers)"; that is the Commission's description, not the regulation's, so "Peppol" is kept out of the channel text.
4. **B2G under Regulation No. 154 (O).** Point 2: LVS EN 16931-1:2017 and LVS CEN/TS 16931-2:2017. Point 4: for suppliers registered or resident in Latvia, the buyer accepts the e-invoice if it also conforms to Peppol BIS Billing 3.0. Point 6: e-address, the e-mail address on the buyer's website, or another way set in the contract. 6.1: a buyer "kas ir tiešās pārvaldes iestāde" uses the official e-address. 6.2: a foreign-registered or resident person submitting to a direct-administration body uses Peppol "pēc attiecīgu grozījumu veikšanas … ICD kodu reģistrā" (after the ICD code register is amended). So "Official e-address or Peppol" is too short: Peppol is only for foreign suppliers to direct-administration bodies.
5. **Restaurant cell (CLEARED WITH EDIT, O, absence finding).** I read PVN art. 42 in full (paragraphs 1 to 18; 6, 15, 17 and 18 deleted or lapsed): medicines, medical devices, infant food, domestic scheduled passenger transport, books, press, tourist accommodation, wood fuel, heat, fresh fruit and vegetables, bread/milk/poultry/eggs. **No catering or restaurant entry.** Art. 41(1) point 1: "nodokļa standartlikmi 21 procenta apmērā …, ja šajā likumā nav noteikts citādi". A search of the whole consolidated text for "ēdin" and "restorān" finds only art. 3 (registration), art. 29 (place of supply of restaurant and catering services), art. 52(1) (exempt catering for patients in treatment and by registered social-care providers) and the travel-agent margin scheme; the transitional provisions add no catering rate. So 21% applies, on the same "closed list, read in full" basis the owner accepted for DK, EE, MT and DE.
6. **New finding: the 12% rate for bread, milk, poultry meat and eggs is temporary (food.LV, CLEARED WITH EDIT).** PVN transitional provision 48 ("03.12.2025. likuma redakcijā, kas stājas spēkā 01.01.2026."): "Šā likuma 42. panta sešpadsmitās daļas 2. punkts ir piemērojams no 2026. gada 1. jūlija līdz 2027. gada 30. jūnijam." The app's cell and the researcher's "CONFIRMED" omit the end date. Fresh fruit, berries and vegetables (point 1) and infant food (para 3) have no such limit.
7. **Edicom and Marosa (LV-424, 425).** Vendor pages; not used as evidence and not opened. Each is replaced by the official act it was standing in for: GL25 (the 2028 postponement) and MK749 (channels and VID submission), both opened.
8. **The two VID sources marked `type: 'O'` (LV-421, 422: CLEARED WITH EDIT, S).** No one in the project could open vid.gov.lv (proxy 403 for the researcher and for me). Both are listed at the exact URL with the titles the app uses, so the links stand, but the `type: 'O'` label is not earned. Per the brief, drop `type` and add a comment. The researcher's verbatim B2B sentence for VID_E did not come back on my exact-phrase search; the substance rests on GL (O).

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `LV`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | LV-408 | `b2b.status` (+ headline) | **CLEARED** (S→O) | GL transitional provision 8: the duty for invoices to a Latvian company "kas nav budžeta iestāde" applies "sākot no 2028. gada 1. janvāra". LV_EC: "Latvia has adopted a mandatory Business-to-Business (B2B) eInvoicing requirement that will take effect on 1 January 2028." "Voluntary until then": no duty before that date in GL; MK749 point 18 allows voluntary VID submission from 1 January 2026. | O, GL |
| 2 | LV-414 | `b2g.status` (+ headline) | **CLEARED WITH EDIT** (S→O) | Status stays `mandatory`. `headline: 'Invoices to budget institutions have had to be structured e-invoices since 1 January 2025 (for contracts concluded by 31 December 2024, from 1 January 2026 at the latest). Their data has gone to the State Revenue Service since 1 January 2026.'` Focus 1. GL24, GL (provisions 9, 10), LV_EC. | O, GL |
| 3 | LV-418 | `timeline[0]` | **CLEARED WITH EDIT** (S→O) | `{ date: '1 Jan 2025', text: 'Invoices to budget institutions must be structured e-invoices (contracts concluded by 31 December 2024: from 1 January 2026 at the latest); their data goes to the State Revenue Service from 1 January 2026.' }` Kept as one entry so `timeline[1]` keeps its index. The researcher's two-entry split is fine too, but then ITEMS.LV and the records must shift. | O, GL |
| 4 | LV-419 | `timeline[1]` | **CLEARED** (S→O) | GL provision 8 ("2028"); GL25 ("aizstāt 8. punktā skaitli "2026" ar skaitli "2028""). | O, GL25 |

### B. `src/others.js` → `LV`: B2B and B2G details, formats and channels

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 6 | LV-409 | `b2b.details[0]` | **CLEARED** (L→O) | GL24 original point 8 "sākot no 2026. gada 1. janvāra"; GL25 "Likums Saeimā pieņemts 2025. gada 5. jūnijā" and the 2026→2028 replacement. Optional precision (not counted): `'Parliament postponed the start from 2026 to 2028 on 5 June 2025 (law in force 12 June 2025).'` | O, GL25 |
| 7 | LV-410 | `b2b.details[1]` | **CLEARED** (L→O) | GL provision 10 (data to VID from 1 January 2028 for these companies); MK749 point 14. Optional precision (not counted): `'E-invoice data will also be reported to the State Revenue Service, within five working days of sending (Cabinet Regulation No. 749, point 14).'` | O, MK749 |
| 8 | LV-411 | `b2b.formats` | **CLEARED** (L→O) | GL art. 1(1) point 9 (LVS EN 16931-1:2017, CEN/TS 16931-2:2017); MK749 point 7 (UBL 2.1, Peppol BIS Billing 3.0 for what VID receives). LV_EC: "There is no national CIUS or additional extensions." | O, MK749 |
| 9 | LV-412 | `b2b.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'The official e-address, an e-invoice service provider (operator), or another channel the parties agree, such as system integration or e-mail'` Focus 3. MK749 points 4 and 5. | O, MK749 |
| 10 | LV-415 | `b2g.formats` | **CLEARED** (L→O) | MK154 points 2 and 4. | O, MK154 |
| 11 | LV-416 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'The official e-address (required by direct-administration bodies), the e-mail address the buyer publishes, or a channel set in the contract; foreign suppliers send to direct-administration bodies through Peppol'` Focus 4. MK154 points 6, 6.1, 6.2. LV_EC: "eAddress: free eInvoicing platform maintained by the State Digital Development Agency (VDAA)." | O, MK154 |
| 20 | LV-420 | `national[0]` (`peppolRef(['b2g'])`) | **NOT YET CHECKED** | The BT-10 / BT-13 rule is in the OpenPeppol BIS specification, not in Latvian law. MK154 point 4 incorporates Peppol BIS Billing 3.0 by reference (naming docs.peppol.eu), and MK749 point 7 applies it to what VID receives, but docs.peppol.eu is not an official source under the house rules and VID_G cannot be opened. No change. If the owner accepts the incorporated specification as the basis, `only` should probably become `['b2b', 'b2g']` (MK749 point 7). | none |

### C. `src/others.js` → `LV`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 21 | LV-421 | `sources[0]` | **CLEARED WITH EDIT** (S, title at exact URL) | Host 403. Drop `type: 'O'` (focus 8). | S, VID_E |
| 22 | LV-422 | `sources[1]` | **CLEARED WITH EDIT** (S, title at exact URL) | Host 403. Drop `type: 'O'`. The app's URL (without `?attachment=`) is the one listed. | S, VID_G |
| 23 | LV-423 | `sources[2]` | **CLEARED** (S→O) | Opened, 200, footer "VERIFIED". Caveat: its "Highlights" paragraph on 31 October 2024 still says B2B starts "1 January 2026"; the next paragraph gives the June 2025 move to 2028. | O, LV_EC |
| 24 | LV-424 | `sources[3]` (Edicom) | **CLEARED WITH EDIT** (replace, O) | `{ title: 'Grozījumi Grāmatvedības likumā, 5 June 2025 (B2B start moved to 1 January 2028), Latvijas Vēstnesis 111, 11.06.2025', url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: 'O' }` | O, GL25 |
| 25 | LV-425 | `sources[4]` (Marosa) | **CLEARED WITH EDIT** (replace, O) | `{ title: 'Cabinet Regulation No. 749 of 9 December 2025: structured e-invoice circulation and data submission to VID (likumi.lv)', url: 'https://likumi.lv/ta/id/365040', type: 'O' }` | O, MK749 |

Paste-ready LV block (only the changed fields; `vatIdExample`, `suffix`, `simplified`, `b2c` and `national` unchanged):

```js
    lastReviewed: '2026-12-09',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['Parliament postponed the start from 2026 to 2028 in June 2025.', 'E-invoice data will also be reported to the State Revenue Service.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'The official e-address, an e-invoice service provider (operator), or another channel the parties agree, such as system integration or e-mail' },
    b2g: { status: 'mandatory', headline: 'Invoices to budget institutions have had to be structured e-invoices since 1 January 2025 (for contracts concluded by 31 December 2024, from 1 January 2026 at the latest). Their data has gone to the State Revenue Service since 1 January 2026.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'The official e-address (required by direct-administration bodies), the e-mail address the buyer publishes, or a channel set in the contract; foreign suppliers send to direct-administration bodies through Peppol' },
    timeline: [{ date: '1 Jan 2025', text: 'Invoices to budget institutions must be structured e-invoices (contracts concluded by 31 December 2024: from 1 January 2026 at the latest); their data goes to the State Revenue Service from 1 January 2026.' }, { date: '1 Jan 2028', text: 'B2B e-invoicing mandatory.' }],
    sources: [
      // CV-LV rows 21 and 22: vid.gov.lv refuses the proxy, so these two VID pages were seen only as search results (title at the exact URL); no type.
      { title: 'E-rēķini (Valsts ieņēmumu dienests)', url: 'https://www.vid.gov.lv/lv/e-rekini' },
      { title: 'E-rēķinu noformēšanas vadlīnijas (VID, 30.09.2026)', url: 'https://www.vid.gov.lv/lv/media/35808/download' },
      { title: 'eInvoicing in Latvia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108891/eInvoicing+in+Latvia', type: 'O' },
      { title: 'Grozījumi Grāmatvedības likumā, 5 June 2025 (B2B start moved to 1 January 2028), Latvijas Vēstnesis 111, 11.06.2025', url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: 'O' },
      { title: 'Cabinet Regulation No. 749 of 9 December 2025: structured e-invoice circulation and data submission to VID (likumi.lv)', url: 'https://likumi.lv/ta/id/365040', type: 'O' },
    ],
```

Note: the two VID sources without `type` will be listed by the renderer as unverified; that is intended until vid.gov.lv can be opened. Optional (not counted): add `{ title: 'Grāmatvedības likums (Accounting Law, consolidated)', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', type: 'O' }`.

### D. `src/timeline.js` → `lv-2028`

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| 5 | LV-774 | `lv-2028` | **CLEARED WITH EDIT** (S→O) | Focus 1 and 2. The first sentence and the 2028 date stand; the third sentence is wrong twice (direction and year). The saeima.lv source is blocked; replace it with GL25. |

```js
  { id: 'lv-2028', date: '2028-01-01', lane: 'ms', kind: 'ms', status: 'upcoming', code: 'LV',
    title: 'Latvia: structured e-invoices for all companies', text: 'The Saeima adopted the Accounting Law amendments on 5 June 2025. Invoices between all Latvian companies must be structured e-invoices from 1 January 2028, and their data then goes to the State Revenue Service. Invoices to budget institutions have had to be structured e-invoices since 1 January 2025, and their data has gone to the State Revenue Service since 1 January 2026.',
    who: ['Companies established in Latvia'], legal: [{ cite: 'Grāmatvedības likums art. 11(14), transitional provisions 8 to 10' }, { cite: 'Law of 5 June 2025 amending the Accounting Law (Latvijas Vēstnesis 111, 11.06.2025)' }], actions: [], tools: ['einvoicing'], edges: [],
    // CV-LV row 5: likumi.lv opened (type O); saeima.lv refuses the proxy.
    source: { url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: 'O', conf: 'high', label: 'likumi.lv: Grozījumi Grāmatvedības likumā (5 June 2025)' }, checked: '2026-12-09' },
```

No checklist exists for LV and none is proposed.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 26 | LV-1191 | `PORTALS.LV` | **CLEARED WITH EDIT** (S, title at exact URL; medium) | `LV: 'https://www.vid.gov.lv/en/vat-e-commerce-special-scheme-oss', // CV-LV row 26 (S)` and add `LV: 'S'` to `PORTAL_CHECK`. PVN art. 140.3(3) (O): Union-scheme registration "izmantojot Valsts ieņēmumu dienesta Elektroniskās deklarēšanas sistēmu". The current EDS address was seen only as a bare URL, and one summary says it is the form for third-country businesses; it is not shown as the home portal for a Latvian supplier. The VID page (VID_OSS) is listed at the exact URL with its title, and VID summaries say registration runs through EDS. Host 403; page text not seen. |
| 27 | LV-1335 | `food.LV` | **CLEARED WITH EDIT** (O) | Focus 6. `LV: { rate: null, basis: '', note: 'The item decides. 12% applies to fresh fruit, berries and vegetables (Annex 1, not heat-treated, frozen, salted or dried) and to specialised infant food; from 1 July 2026 to 30 June 2027 also to bread, milk, poultry meat and eggs (Annex 2; transitional provision 48). Other food: no reduced rate in s.42.' },` PVN s.42(3), (16), TP 48. |
| 28 | LV-1336 | `restaurant.LV` | **CLEARED WITH EDIT** (O, fill in; closed list read in full) | Focus 5. `LV: { rate: 21, basis: STANDARD, note: 'No reduced rate for this category in the VAT Act (PVN likums, version in force from 1 January 2026) s.42, read in full on 9 December 2026; the standard rate applies (s.41(1) point 1).' },` |
| 29 | LV-1337 | `books.LV` | **CLEARED** (O) | PVN s.42(5), (7), (8): languages and exclusions as in the cell. |
| 30 | LV-1338 | `medicines.LV` | **CLEARED** (O) | PVN s.42(1) points 1 to 4. |
| 31 | LV-1339 | `air.LV` | **CLEARED** (O) | s.42(4) "pasažieru un to bagāžas regulāro pārvadājumu pakalpojumiem iekšzemē"; s.46(3) 0% "pasažieru pārvadājumiem starptautiskajos maršrutos". |
| 32 | LV-1340 | `transport.LV` | **CLEARED** (O) | As row 31. Taxi rate still not checked, as the note says. |
| 33 | LV-1341 | `accommodation.LV` | **CLEARED** (O) | s.42(10) "izmitināšanas pakalpojumiem tūristu mītnēs". |
| 34 | LV-1342 | `culture.LV` | **CLEARED** (O) | s.52(1) point 17 a)–e): theatre and circus, concerts, children's/amateur/charity events, state-recognised museums, libraries, exhibitions, zoos, botanical gardens; cinemas not listed (and not in s.42). |

Product records (add to `RECORDS` in `src/products.js`; the PR-B lines 133 to 139 can stay as the earlier check, all type O, checked '2026-12-09'):
```js
  // Country verification LV (CV-LV rows 27 to 34): PVN likums, version in force from 1 January 2026, opened 9 December 2026.
  { cat: 'food', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 27 (as edited: TP 48)' },
  { cat: 'restaurant', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 28 (closed list, s.42 read in full)' },
  { cat: 'books', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 29' },
  { cat: 'medicines', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 30' },
  { cat: 'air', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 31' },
  { cat: 'transport', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 32' },
  { cat: 'accommodation', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 33' },
  { cat: 'culture', state: 'LV', type: 'O', url: LV_PVN, checked: '2026-12-09', ref: 'CV-LV row 34' },
```
The restaurant record relies on the owner's "closed list, read in full" rule (decision of 9 December 2026 for MT and DE); if that rule is not extended to LV, keep the cell and drop its record.

### F. `src/legal.js` → `lv`

All topic rows: `checked: '2026-12-09'`, `checkType: 'O'`. Rows 14 to 19 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 12 | LV-1092 | `einvoice` | **CLEARED WITH EDIT** (S→O) | `einvoice: { art: 'Grāmatvedības likums art. 11(14): structured e-invoices for invoices to budget institutions from 1 January 2025 (contracts concluded by 31 December 2024: from 1 January 2026 at the latest) and to other Latvian companies from 1 January 2028 (transitional provisions 8 and 9; date moved from 2026 by the law of 5 June 2025)', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', checked: '2026-12-09', checkType: 'O' },` Focus 1 and 2. |
| 13 | LV-1097 | `reporting` | **CLEARED WITH EDIT** (S→O) | `reporting: { art: 'Grāmatvedības likums transitional provision 10 and Cabinet Regulation No. 749 (9 December 2025): e-invoice data goes to VID once, within five working days of sending (point 14), from 1 January 2026 for invoices to budget institutions and from 1 January 2028 for other companies; others may submit voluntarily from 1 January 2026 (point 18); e-invoices sent through the official e-address reach VID automatically (point 11)', url: 'https://likumi.lv/ta/id/365040', checked: '2026-12-09', checkType: 'O' },` The old URL (vid.gov.lv news) is blocked and replaced. |
| 14 | LV-1091 | `retention` | **CLEARED WITH EDIT** (O) | `retention: { art: 'PVN likums art. 133(4): five years from the invoice date (longer while an art. 102 input-VAT adjustment runs, art. 133(5)); kept in Latvia unless stored electronically with full online access (art. 133(3)). Grāmatvedības likums art. 28 point 5: other supporting documents at least five years', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },` |
| 15 | LV-1093 | `reverse` | **CLEARED WITH EDIT** (O) | `reverse: { art: 'art. 125(1) point 16: the invoice states "nodokļa apgrieztā maksāšana" where the customer is liable; domestic reverse charge in arts. 141 to 143.5 (timber, construction services between registered taxable persons (art. 142(2)), scrap metal, mobile phones and similar devices, grain and technical crops, precious metals, metal semi-finished goods, household electronics)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },` Headings of arts. 141 to 143.5 read verbatim. |
| 16 | LV-1094 | `rates` | **CLEARED WITH EDIT** (O) | `rates: { art: 'art. 41(1): standard rate 21%; reduced rates 12% and 5% under art. 42; 0% under arts. 43 to 50. The 12% rate for bread, milk, poultry meat and eggs (art. 42(16) point 2) applies from 1 July 2026 to 30 June 2027 (transitional provision 48)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },` |
| 17 | LV-1095 | `oss` | **CLEARED WITH EDIT** (O) | `oss: { art: 'art. 140.3 (Union scheme; registration through the VID Electronic Declaration System, art. 140.3(3)), art. 140.2 (non-Union scheme), art. 140.4 (import scheme)', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },` |
| 18 | LV-1096 | `smallbiz` | **CLEARED WITH EDIT** (O) | `smallbiz: { art: 'art. 59(1): no VAT registration needed while domestic supplies in the calendar year do not exceed EUR 50,000 excluding VAT; art. 59(4): if exceeded by no more than EUR 5,000, registration may wait until the end of the year (wording in force since 1 January 2025). Cross-border exemption: art. 139.1', url: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums', checked: '2026-12-09', checkType: 'O' },` |
| 19 | LV-1098 | `penalties` | **CLEARED WITH EDIT** (O) | `penalties: { art: 'PVN likums art. 146(2): 100% of VAT unlawfully charged on an invoice; Grāmatvedības likums art. 43(1): a warning or a fine of up to 86 fine units (EUR 430; one unit is EUR 5, Administrative Liability Law art. 16(2)) for breaching the rules on drawing up supporting documents. No penalty written specifically for a missing structured e-invoice or late VID submission was found', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', checked: '2026-12-09', checkType: 'O' },` |

Rules and main (not ledger items; suggested, not counted). `main` (LV-1087, O) stands; re-read: version selector "01.01.2026.-... Spēkā esošā".
```js
    rules: [
      { title: 'Grāmatvedības likums (Accounting Law; structured e-invoices, art. 11(14) to (16))', cite: 'Grāmatvedības likums', url: 'https://likumi.lv/ta/id/324249-gramatvedibas-likums', type: O, checked: '2026-12-09' },
      { title: 'Grozījumi Grāmatvedības likumā, 5 June 2025 (B2B moved to 1 January 2028), Latvijas Vēstnesis 111, 11.06.2025', cite: 'Law of 5 June 2025', url: 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma', type: O, checked: '2026-12-09' },
      { title: 'Ministru kabineta noteikumi Nr. 749, 9 December 2025 (e-invoice circulation and submission to VID), Latvijas Vēstnesis 240, 12.12.2025', cite: 'MK noteikumi Nr. 749', url: 'https://likumi.lv/ta/id/365040', type: O, checked: '2026-12-09' },
      { title: 'Ministru kabineta noteikumi Nr. 154, 9 April 2019 (B2G e-invoice standard and channels)', cite: 'MK noteikumi Nr. 154', url: 'https://likumi.lv/ta/id/306273', type: O, checked: '2026-12-09' },
    ],
```
The current `rules[0]` points to **m.likumi.lv**, which refuses the proxy; the likumi.lv address above is the same act and opens. `lastAmendment` ("adopted 5 June 2025") stands for the e-invoice provisions; note that the consolidated Accounting Law was amended again by the law of 26 February 2026 (in force 27 March 2026; arts. 1 and 3 and others, not the e-invoice provisions), and the VAT Act's current version starts 1 January 2026 (law of 3 December 2025). No `NO_RECORD` change.

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification LV (docs/country-verify/lv-verified.md), checked 9 December 2026.
// O = opened (likumi.lv: Accounting Law, its 2024 and 2025 amending laws, Cabinet Regulations 749 and 154, VAT Act; the
// Commission page). S = search extract (vid.gov.lv refuses the proxy). B2G started on 1 January 2025; 1 January 2026 is the
// VID data date for budget-institution invoices.
const LV_EC = `${EC}467108891/eInvoicing+in+Latvia`;
const LV_GL = 'https://likumi.lv/ta/id/324249-gramatvedibas-likums';
const LV_GL25 = 'https://likumi.lv/ta/id/361104-grozijumi-gramatvedibas-likuma';
const LV_MK749 = 'https://likumi.lv/ta/id/365040';
const LV_MK154 = 'https://likumi.lv/ta/id/306273';
const cvlv = (type, url, row) => recAt(type, url, `CV-LV row ${row}`, '2026-12-09');
const CV_LV = { LV: {
  'b2b.status': cvlv('O', LV_GL, 1), 'b2g.status': cvlv('O', LV_GL, '2 (as edited)'),
  'timeline[0]': cvlv('O', LV_GL, '3 (as edited)'), 'timeline[1]': cvlv('O', LV_GL25, 4),
  'b2b.details[0]': cvlv('O', LV_GL25, 6), 'b2b.details[1]': cvlv('O', LV_MK749, 7),
  'b2b.formats': cvlv('O', LV_MK749, 8), 'b2b.channel': cvlv('O', LV_MK749, '9 (as edited)'),
  'b2g.formats': cvlv('O', LV_MK154, 10), 'b2g.channel': cvlv('O', LV_MK154, '11 (as edited)'),
  'sources[0]': cvlv('S', 'https://www.vid.gov.lv/lv/e-rekini', '21 (as edited: no type)'),
  'sources[1]': cvlv('S', 'https://www.vid.gov.lv/lv/media/35808/download', '22 (as edited: no type)'),
  'sources[2]': cvlv('O', LV_EC, 23),
  'sources[3]': cvlv('O', LV_GL25, '24 (as edited)'), 'sources[4]': cvlv('O', LV_MK749, '25 (as edited)'),
} };
// add CV_LV to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_CZ, CV_IE, CV_RO, CV_LV]
```

- Apply each text edit together with its record. No record for `national[0]` (row 20, not yet checked).
- `ITEMS.LV` (`b2b.status`, `b2g.status`, `timeline[0]`, `timeline[1]`) stays; the timeline is kept at two entries so the indexes hold. If the researcher's three-entry split is used instead, add `timeline[2]` to ITEMS.LV and shift the records.
- **STATUS_TYPE.LV: yes, set `LV: 'O'`** (row 1 cleared on GL and LV_EC, both opened), and `STATUS_CHECKED.LV = '2026-12-09'`.
- **PORTAL_CHECK.LV: earned at `'S'` only, for the replaced address** (section E). Not `'O'`: vid.gov.lv and eds.vid.gov.lv cannot be opened. If the owner prefers to keep the EDS address, leave PORTAL_CHECK.LV unset.
- The `lv-2028` timeline node (section D), legal rows (section F) and product records (section E) carry their own `checked`/`ref`.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| LV-407 | `standardRate` | Stands. PVN art. 41(1) point 1: "nodokļa standartlikmi 21 procenta apmērā". |
| LV-413 | `b2c.status` | Stands. LV_EC: "There is currently no business-to-consumer (B2C) eInvoicing mandate in Latvia." |
| LV-417 / LV-1090 | `simplified` | Stands (art. 126 heading "Vienkāršotais nodokļa rēķins"; text not re-read beyond the heading). |
| LV-1087 to 1089 | `lv.main`, `content`, `deadline` | Stand. Art. 125(1) point 14 "norāde “pašaprēķins”" (re-read); art. 131 heading "Nodokļa rēķina izrakstīšanas termiņi". |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 13 | LV-408, 409, 410, 411, 415, 419, 423, 1337, 1338, 1339, 1340, 1341, 1342 |
| CLEARED WITH EDIT | 20 | LV-412, 414, 416, 418, 421, 422, 424, 425, 774, 1091, 1092, 1093, 1094, 1095, 1096, 1097, 1098, 1191, 1335, 1336 |
| REJECTED | 0 | none |
| NOT YET CHECKED | 1 | LV-420 (BT-10 / BT-13; no Latvian official text) |

13 + 20 + 0 + 1 = 34 in-scope ledger items (LV-407, 413, 417 and 1087 to 1090 are O and out of scope).

Evidence: all 13 plain clears are O. Of the 20 edits, 17 are O and 3 are S (LV-421, 422, 1191).

**LV verified: 33 cleared (30 O, 3 S), 20 cleared with edit, 0 rejected, 1 still not yet checked.**

Researcher findings I changed:
- LV-1335 (food): researcher CONFIRMED → CLEARED WITH EDIT. PVN transitional provision 48 limits the 12% rate for bread, milk, poultry meat and eggs to 1 July 2026 – 30 June 2027; the cell and the rates row must say so.
- LV-418: researcher's two-entry split → one entry (same facts) so `timeline[1]` keeps its index; the split remains an option.
- LV-412: researcher's channel text shortened to the delivery channels of MK749 point 4; the VID submission channels (point 10) moved to the `reporting` row.
- LV-1191: researcher CONFIRMED the EDS address (S) → CLEARED WITH EDIT: the address is seen only as a bare URL and one summary ties it to third-country registrants; replaced by the VID OSS page (S).
- LV-421: the researcher's quoted VID sentence did not come back on my exact-phrase search; the row clears on the title at the exact URL only.
- LV-1093: the reverse-charge row names the categories of arts. 141 to 143.5 instead of "e.g."; LV-1094 adds the TP 48 time limit.

## Still open

1. **vid.gov.lv and eds.vid.gov.lv** (proxy 403): open VID_E, VID_G and the EDS page; upgrade rows 21, 22 and 26 to O; read VID_G for a field-level BT-10 / BT-13 rule (LV-420).
2. **LV-420:** decide whether the Peppol BIS specification incorporated by MK154 point 4 counts as the basis; if so, widen `only` to `['b2b', 'b2g']` (MK749 point 7).
3. **Food after 30 June 2027:** bread, milk, poultry meat and eggs return to 21% unless the law changes; recheck PVN before mid-2027 and add a timeline or change entry if wanted.
4. **Taxi rate** (transport.LV) still unchecked.
5. **Commission page:** its "Highlights" still gives 1 January 2026 for B2B in the first paragraph (corrected in the next one); do not cite that sentence.
6. **VID FAQ** (search summary only): cross-border e-invoice exchange "could be introduced from 2030". Not verbatim; not used.
