# SI Slovenia: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for SI. I shared no notes with the researcher and did not read the researcher's saved copies (`si/ec.html`, `si/ec.txt`, `si/tedb.json`, `si/SI.txt`).
Input:
- `docs/country-verify/si-research.md` (34 ledger items, finished 9 December 2026).
- The 39 SI items in `docs/verification-ledger.json`. 34 are S or L and in scope. SI-643 (standard rate), SI-648 (b2c.status), SI-653 (timeline[0]), SI-771 (si-2028 node) and SI-1068 (si.einvoice) are O and out of scope; I re-read them in passing (section I).
- The current text in `src/others.js` (`SI`), `src/legal.js` (`si`), `src/timeline.js` (`si-2028`), `src/oss.js` (PORTALS: no SI entry), `src/products.js` (eight SI cells with PR-B records 50 to 57), `src/checklists.js` (no SI checklist) and `src/verified.js` (ITEMS.SI `b2b.status`, `b2g.status`, `timeline[1]`; RECORDS.SI `b2c.status` from `ec()` row 39, `timeline[0]` from GV4-2, `simplified` from GV4-7; STATUS_CHECKED.SI '2026-11-29'; no STATUS_TYPE.SI). The src text is the text the research quotes.

All checks were made on **9 December 2026**, except the two penalty searches for row 20, which were run on 10 December 2026 after the session resumed (they changed nothing: row 20 stays not yet checked). Row numbers below are the research row numbers (1 to 34). Records use `ref: 'CV-SI row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/siv/`). For TEDB I took the request shape from the site's current front-end script (`app/chunk-EB73DZGA.js`) and the country id from `rest-api/configurations` ("id" : 27, "name" : "Slovenia"); I downloaded both myself and sent my own request.
- **Blocked hosts.** I tried each Slovenian government host once. **pisrs.si** answers HTTP 407 "Proxy Authentication Required" from the origin (Apache). The agent proxy refused the connection (`403 Forbidden (agent proxy: no rule or network setting allows this host)`) for www.uradni-list.si, www.fu.gov.si, www.datoteke.fu.gov.si, www.gov.si, www.ujp.gov.si, www.dz-rs.si, edavki.durs.si and vat-one-stop-shop.ec.europa.eu. eur-lex.europa.eu answered HTTP 202 (challenge page); not used. I did not change the user agent, use another fetcher or call any API on these hosts. For them I used web-search extracts only (type **S**), limited to pisrs.si, uradni-list.si, fu.gov.si, gov.si, dz-rs.si and europa.eu.
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase query that returns the official page, or a quoted Slovenian fragment of it) or on two independent official extracts that agree (S-p, medium). One search summary alone clears nothing. KPMG and sharedserviceslink were not opened and not used.
- **The Commission page** (SI_EC) carries the footer "VERIFIED" but says ZIERDED was "published in December 2025". The Gazette issue is dated 6 November 2025 (focus 1). I cite SI_EC for statuses, formats and channels, not for the publication date.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| SI_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia | 200 (171 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED / Last updated: Oct 20, 2026 15:48". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: Slovenia (id 27), `dateFrom` and `dateTo` 2026/12/09. HTTP 200, 328 KB, 2 result groups (STANDARD, REDUCED). **51 SI rows, all `situationOn` 2026/07/01**: STANDARD 22.0; REDUCED 9.5 and 5.0. |

Search extracts (type S; all hosts blocked). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| UL3032 | https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032 (and …/2025-01-3032/zakon-o-izmenjavi-elektronskih-racunov-in-drugih-elektronskih-dokumentov-zierded, title "3032. Zakon o izmenjavi elektronskih računov in drugih ...") | **Exact** "Ta zakon se začne uporabljati 1. januarja 2028" returns UL3032, UL85 and ZIERDED_P; quoted: "28. člen (začetek veljavnosti in uporabe) (1) Ta zakon se začne uporabljati 1. januarja 2028, razen določb 4. poglavja tega zakona, ki se začnejo uporabljati 1. aprila 2027." **Exact** "ki ga je sprejel Državni zbor Republike Slovenije na seji dne 23. oktobra 2025" returns UL3032 and UL85. **Exact** "ni dovoljena po elektronski pošti" returns ZIERDED_P and UL3032; quoted: "Izmenjava e-računov in e-dokumentov med poslovnimi subjekti in ponudniki e-poti ni dovoljena po elektronski pošti." **S-q.** Art. 5 (formats) and art. 24 (fines) seen only as summaries. |
| UL85 | https://www.uradni-list.si/_pdf/2025/Ur/u2025085.pdf (title "Št. 85 Ljubljana, četrtek 6. 11. 2025 ISSN 1318-0576 Leto XXXV") | Title gives the issue date. **Exact** "Ponudniki e-poti so vpisani v seznam ponudnikov e-poti, ki ga vodi UJP" returns UL85 (art. 12). **S-q.** |
| ZIERDED_P | https://pisrs.si/pregledPredpisa?id=ZAKO9033 (title "Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED) (PISRS)") | Quoted in a summary: "Veljavno od: 6. 12. 2025", "Se uporablja od: 1. 1. 2028". Host 407. |
| ZPJS | https://pisrs.si/pregledPredpisa?id=ZAKO9034 (title "Zakon o plačilnih in javnofinančnih storitvah (ZPJS) (PISRS)"); https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3030 | Published in Uradni list 85/2025. **Conflict:** the PISRS summary gives "Veljavno od: 21. 11. 2025. Se uporablja od: 21. 11. 2025"; a summary of the Gazette text says it applies 24 months after entry into force, with exceptions. Not cleared (focus 3). |
| RACUNI | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc (title "DAVEK NA DODANO VREDNOST RAČUNI Podrobnejši opis") | **Exact** "Poenostavljeni račun se lahko izda za dobave drugemu davčnemu zavezancu ali pravni osebi, ki ni davčni zavezanec" returns RACUNI. Quoted: "lahko izda poenostavljeni račun … v skladu s 83. členom, in sicer za dobave: 1. končnim potrošnikom (ne glede na znesek)". **Exact** "v skladu z 82. členom ZDDV-1 navesti (najmanj) naslednje podatke" returns RACUNI. **S-q.** |
| RC | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Mehanizem_obrnjene_davcne_obveznosti_v_dolocenih_sektorjih.doc (title "Mehanizem obrnjene davčne obveznosti") | **Exact** "Na računu se navede tudi veljavno določbo 76.a člena ZDDV-1" returns RC and RACUNI. **S-q.** |
| ZDDV | https://pisrs.si/pregledPredpisa?id=ZAKO4701 (title "Zakon o davku na dodano vrednost (ZDDV-1) (PISRS)") | Title at the exact URL in several searches. **Exact** "po nižji stopnji 9,5 % od davčne osnove za dobave blaga in storitev iz Priloge I" returns ZDDV and STOPNJE. Art. 41 named in two summaries (current PISRS text; the 2006 text on www2.gov.si). Host 407. |
| STOPNJE | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Stopnje_DDV.docx (title "DAVEK NA DODANO VREDNOST Stopnje DDV 15. izdaja, OKTOBER 2026 KAZALO") | Summary agrees with TEDB: 22%, 9.5%, 5%. |
| HRAMBA | ZDDV-1-UPB3 https://pisrs.si/pregledPredpisa?id=ZAKO6168; SPOT https://spot.gov.si/sl/teme/vodenje-poslovnih-knjig | Quoted (ZDDV-1 text): "najmanj 10 let po poteku leta, na katero se računi nanašajo". Quoted (SPOT): "kopije izdanih računov in prejete račune hraniti 10 let, račune v zvezi z nepremičninami pa 20 let". **S-p.** The article number (86) appears only in summaries. |
| SMALL | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Splosno_o_DDV.doc; https://pisrs.si/Pis.web/pregledPredpisa?id=ZAKO4701&d-49685-p=4 | **Exact** "ni presegel zneska 60.000 eurov letnega prometa na ozemlju Slovenije" returns both. Quoted: "lahko v tem koledarskem letu še naprej uporablja oprostitev, vendar le, dokler v tem koledarskem letu ne preseže zneska 66.000 evrov letnega prometa na ozemlju Slovenije". Art. 94 named in summaries and in RACUNI ("94(1) and 94(2)"). **S-q** (amounts), S-p (article). |
| EVID | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Evidenci_obracunanega_DDV_in_odbitka_DDV_ter_predizpolnitev_obracuna_DDV.doc (title "EVIDENCI OBRAČUNANEGA DDV IN ODBITKA DDV TER PREDIZPOLNITEV OBRAČUNA DDV") | Quoted: "Davčni zavezanci morajo za davčna obdobja od 1. julija 2025 dalje davčnemu organu predložiti evidenco obračunanega DDV in evidenco odbitka DDV v elektronski obliki po elektronski poti"; "Predizpolnjen obračun DDV se davčnemu zavezancu vroči prek sistema eDavki in se šteje za obračun DDV davčnega zavezanca, če ta v roku za predložitev obračuna DDV sam ne predloži obračuna DDV". **S-q.** Art. 85 basis not seen. |
| FURS_DDV | https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/davek_na_dodano_vrednost_ddv/ | Quoted: "Posebne ureditve VEM-OSS (velja od vključno 1. 7. 2021 dalje)". **S-q.** |
| OSS_EC | https://vat-one-stop-shop.ec.europa.eu/national-vat-rules/slovenia-vat-rules_en (title "Slovenia VAT Rules - VAT e-Commerce - One Stop Shop - European Commission") | Quoted: "The VAT registration process for Union scheme, non-Union scheme and import one-stop shop scheme (IOSS) must be made electronically via the financial administration web portal eDavki - First page and eDavki - Special VEM scheme (OSS)." Host refused. **S-q.** |
| EDAVKI | https://www.fu.gov.si/en/business_events_businesses/edavki_electronic_tax_management_system/ (title "eDavki") | Listed at the exact URL in a search limited to fu.gov.si; summary: use of the portal is obligatory for all business entities. Title S. |
| MINIB | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Dohodnina/Dohodek_iz_dejavnosti/Opis/Brosura_za_davcne_zavezance_ki_opravljajo_dejavnost_-_zacetnike.doc (title "Brošura za davčne zavezance, ki opravljajo dejavnost") | **Exact** "Poslovni subjekti bodo lahko za izmenjavo e-računov uporabljali brezplačno aplikacijo" returns MINIB (also "Davki za začetnike … 41. izdaja"). Quoted: "Poslovni subjekti bodo lahko za izmenjavo e-računov uporabljali brezplačno aplikacijo MiniBLAGAJNA. Aplikacija je primerna za zavezance z manjšim številom transakcij ali za zavezance z enostavnimi oziroma ponavljajočimi se transakcijami." **S-q.** The miniBLAGAJNA site itself still describes only cash receipts. |
| UJP_LIST | https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf (title "Datum zadnje spremembe: 14. 10. 2026 Seznam ponudnikov storitve izmenjave") | Listed at the exact URL in two searches. Title S. |
| UJP_EN | https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/ (title "Pošiljanje e-računov in e-dokumentov proračunskim ...") | Listed at the exact URL. Title S. |
| NAPOTKI | https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf (title "Koristni napotki pri izmenjavi e-računov") | Listed at the exact URL. Title S. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| pisrs.si | HTTP 407 "Proxy Authentication Required" (origin, Apache) |
| www.uradni-list.si, www.fu.gov.si, www.datoteke.fu.gov.si, www.gov.si, www.ujp.gov.si, www.dz-rs.si, edavki.durs.si | proxy `CONNECT` 403 ("no rule or network setting allows this host") |
| vat-one-stop-shop.ec.europa.eu | proxy `CONNECT` 403 |
| eur-lex.europa.eu | HTTP 202 (challenge page); not used |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |

## Focus checks (answers first)

1. **ZIERDED dates (CLEARED, S-q).** Adopted by the National Assembly on 23 October 2025 (exact phrase, UL3032 and UL85). Published in Uradni list RS 85/2025, issue dated "četrtek 6. 11. 2025" (UL85 title). Art. 28(1), quoted: applies from 1 January 2028, except chapter 4 from 1 April 2027 (exact phrase, UL3032, UL85, ZIERDED_P). PISRS shows "Veljavno od: 6. 12. 2025" (in force), which is probably where the Commission's "published in December 2025" comes from. **The Commission page is wrong on publication**; the app's "published on 6 November 2025" stands. "Later than earlier drafts" has no official source and is dropped (row 3).
2. **B2B formats and channels (CLEARED WITH EDIT).** SI_EC (O): "Slovenia will allow multiple eInvoicing standards, including the national e-SLOG scheme, the EN 16931 standard, and any internationally recognised structured format mutually agreed by the trading parties"; "Business entities will be able to exchange electronic invoices and documents through registered service providers, the Peppol network, or directly via their own systems"; "Direct exchange … excluding email transmission"; "Free application by the tax authority: Available for smaller businesses". ZIERDED art. 9 (S-q): no e-mail between businesses and providers. Art. 12 (S-q): providers are on the list kept by UJP. MINIB (S-q): the free app is miniBLAGAJNA. Art. 5(1) (the Commission's list of EN 16931 syntaxes) is a summary only; the "Commission list" wording rests on that summary and on SI_EC's "EN 16931 standard". The researcher's "e.g. Peppol BIS Billing 3.0" is an inference and is left out.
3. **B2G basis (status CLEARED; ZPJS precision NOT cleared).** SI_EC (O) gives the 1 January 2015 start "as per the Provision of Payment Services to Budget Users Act" and says "a new Act on Payment and Public Financial Services was adopted in November 2025, incorporating the provisions of the previous Act". ZPJS is in Uradni list 85/2025 (S), but the National Assembly session was 23 October 2025 (a search summary of the same session), and summaries disagree on when ZPJS applies (from 21 November 2025, or 24 months after entry into force). Do not add "now under ZPJS" until the act's final provisions are read. The B2G status text does not name an act, so it stands.
4. **B2G formats (CLEARED WITH EDIT, O).** SI_EC: "budget users required to use the e-SLOG standard version 2.0 since October 2020"; "All public contracting authorities and other budget users are required to accept electronic invoices that comply with the European Standard". Peppol (since 2018) is a channel, not a format; left out of the format list.
5. **KPMG and sharedserviceslink (CLEARED WITH EDIT: replaced).** Neither was opened or used. Replaced by UL3032 (the act) and UJP_LIST (the UJP list of providers).
6. **sources[1] and [2] marked 'O' (CLEARED WITH EDIT).** Neither page could be opened (www.gov.si refused). Both URLs are listed in official search results with matching titles. Drop `type: 'O'` (as the SK profile does for search-only sources) and add the comment.
7. **Legal rows.** Art. 86 retention: amounts S-p, article number only in summaries, so the article is not stated as cleared. Art. 41 rates: O on TEDB, quoted 9.5% sentence S-q, article S-p. Art. 94 small business: S-q. **ZIERDED art. 24 fines: NOT cleared.** My exact-phrase query for "Z globo od 1.000 do 3.000 eurov se kaznuje za prekršek pravna oseba" returned no ZIERDED page; summaries give 1,000–3,000 or 500–1,500 for a legal person and 50–250 or 2,500–10,000 for the responsible person, mixing art. 24 and art. 25 and possibly other acts in issue 85. ZDDV-1 penalties were not checked.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `SI`: statuses, simplified and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | SI-644 | `b2b.status` (+ headline) | **CLEARED** (S→O) | SI_EC: "Business-to-Business (B2B) mandate … NO / Planned for 2028"; "Such invoicing remains optional and depends on mutual agreements … ZIERDED mandates the mandatory exchange of eInvoices for B2B transactions starting from 1 January 2028." Art. 28(1) UL3032 (S-q). | O, SI_EC |
| 2 | SI-649 | `b2g.status` (+ headline) | **CLEARED** (S→O) | SI_EC: "Since 1 January 2015, eInvoicing has been mandatory for Business-to-Government (B2G) transactions in Slovenia". The researcher's optional "Now under ZPJS (2025)" is not cleared (focus 3). | O, SI_EC |
| 5 | SI-652 | `simplified` | **CLEARED** (S-q) | Text stands. RACUNI: "1. končnim potrošnikom (ne glede na znesek)"; exact phrase for the €100 rule to taxable persons and non-taxable legal persons. | S, RACUNI |
| 4 | SI-654 | `timeline[1]` | **CLEARED** (S→O) | SI_EC Next steps: "Starting 1 January 2028, electronic invoicing will become mandatory for all Business-to-Business (B2B) and Government-to-Business (G2B) transactions in Slovenia." | O, SI_EC |

### B. `src/others.js` → `SI`: B2B and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 3 | SI-645 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→S-q) | `'The e-invoicing act (ZIERDED) was adopted on 23 October 2025 and published on 6 November 2025 (Uradni list RS 85/2025). It applies from 1 January 2028; chapter 4 applies earlier, from 1 April 2027.'` Focus 1. "Later than earlier drafts" dropped (no official source). Do not cite SI_EC for the publication date. | S, UL3032 |
| 6 | SI-646 | `b2b.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['e-SLOG', 'EN 16931 syntaxes on the Commission list', 'Other structured formats agreed between the parties']`. SI_EC (O) for all three; "on the Commission list" rests on the art. 5(1) summary (S). Peppol BIS example left out. | O, SI_EC |
| 7 | SI-647 | `b2b.channel` | **CLEARED WITH EDIT** (L→O; e-mail, UJP list and miniBLAGAJNA S-q) | `channel: 'Registered e-invoice providers (list kept by UJP), the Peppol network or direct exchange between the parties’ systems; not by e-mail. Smaller businesses can use the Financial Administration’s free miniBLAGAJNA application.'` SI_EC; UL3032 art. 9; UL85 art. 12; MINIB. | O, SI_EC |
| 8 | SI-650 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['e-SLOG 2.0', 'EN 16931']`. Focus 4. The researcher's "(Peppol BIS Billing 3.0 via Peppol)" left out. | O, SI_EC |
| 9 | SI-651 | `b2g.channel` | **CLEARED** (L→O) | Text stands. SI_EC: "eInvoices must be submitted through the PPA eInvoicing system, either manually via a web portal or automatically via certified service providers or bank networks." | O, SI_EC |

### C. `src/others.js` → `SI`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 30 | SI-655 | `sources[0]` | **CLEARED** (S→O) | Opened, 200. Caveat: its "published in December 2025" is wrong (focus 1). | O, SI_EC |
| 31 | SI-656 | `sources[1]` | **CLEARED WITH EDIT** (S, title at exact URL) | Host 403; never opened. Drop `type: 'O'`. | S, UJP_EN |
| 32 | SI-657 | `sources[2]` | **CLEARED WITH EDIT** (S, title at exact URL) | Host 403; never opened. Drop `type: 'O'`. | S, NAPOTKI |
| 33 | SI-658 | `sources[3]` (KPMG) | **CLEARED WITH EDIT** (replace) | Adviser page; replace with `{ title: 'Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED), Uradni list RS 85/2025', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032' }` (UL3032, S-q). | S, UL3032 |
| 34 | SI-659 | `sources[4]` (sharedserviceslink) | **CLEARED WITH EDIT** (replace) | Press page; replace with `{ title: 'Seznam ponudnikov storitve izmenjave e-računov in e-dokumentov (UJP, 14. 10. 2026)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf' }` (UJP_LIST, title S). | S, UJP_LIST |

Paste-ready SI block (rows 3, 6, 7, 8, 31 to 34; `vatIdExample`, `suffix`, `simplified`, `b2c`, the B2G status and headline and `timeline` unchanged):

```js
    lastReviewed: '2026-12-09',
    b2b: { status: 'planned', headline: 'B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then.', details: ['The e-invoicing act (ZIERDED) was adopted on 23 October 2025 and published on 6 November 2025 (Uradni list RS 85/2025). It applies from 1 January 2028; chapter 4 applies earlier, from 1 April 2027.'], formats: ['e-SLOG', 'EN 16931 syntaxes on the Commission list', 'Other structured formats agreed between the parties'], channel: 'Registered e-invoice providers (list kept by UJP), the Peppol network or direct exchange between the parties’ systems; not by e-mail. Smaller businesses can use the Financial Administration’s free miniBLAGAJNA application.' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 January 2015.', details: [], formats: ['e-SLOG 2.0', 'EN 16931'], channel: 'The public payments administration’s platform (UJP eRačun)' },
    // CV-SI rows 31 to 34: www.gov.si and www.uradni-list.si refuse the proxy, so these four pages were seen only in search
    // results (titles at the exact URLs; UL3032 also by exact-phrase hits). They carry no `type`.
    sources: [
      { title: 'eInvoicing in Slovenia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia', type: 'O' },
      { title: 'E-invoicing of budget users (gov.si, UJP)', url: 'https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/' },
      { title: 'Koristni napotki pri izmenjavi e-računov (UJP)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf' },
      { title: 'Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED), Uradni list RS 85/2025', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032' },
      { title: 'Seznam ponudnikov storitve izmenjave e-računov in e-dokumentov (UJP, 14. 10. 2026)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf' },
    ],
```

### D. `src/checklists.js` and `src/timeline.js`

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| – | – | `src/checklists.js` | no SI checklist | None exists and none is proposed. |
| – | SI-771 (O, out of scope) | `si-2028` | re-read (not counted) | The chapter 4 date can now leave `unverified`. Suggested: `text: 'ZIERDED: mandatory B2B e-invoicing from 1 January 2028; chapter 4 of the act applies from 1 April 2027 (art. 28(1)).'`, `source: { url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', type: 'S', conf: 'high', label: 'Uradni list RS 85/2025: ZIERDED' }, checked: '2026-12-09', verifiedBy: 'CV-SI row 3'`, and remove `unverified`. The node's current source (pisrs.si, `type: 'O'`) answers 407 and was never opened. |

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 21 | SI-1200 | `PORTALS.SI` | **CLEARED WITH EDIT** (S, title at exact URL; medium) | `SI: 'https://www.fu.gov.si/en/business_events_businesses/edavki_electronic_tax_management_system/', // CV-SI row 21 (S)` and add `SI: 'S'` to `PORTAL_CHECK`. OSS_EC (S-q): registration for all three schemes "must be made electronically via the financial administration web portal eDavki". EDAVKI is listed at the exact URL with title "eDavki". Host 403; page text not seen. **PORTAL_CHECK.SI = 'S' is earned** (same level as RO). |
| 22 | SI-1407 | `food.SI` | **CLEARED** (O) | TEDB 9.5: "Foodstuffs (including beverages but excluding alcoholic beverages) …"; comments end "2106: ex. sugar syrups and prep. for making bev. (2106 90 30-59, 2106 90 98); 2202: ex. bev. cont. added sugar or sweeteners". Matches the note. |
| 23 | SI-1408 | `restaurant.SI` | **CLEARED** (O) | 9.5, CPA 56.1, 56.2: "Applies to the preparation of meals, supply of alcoholic and non-alcoholic beverages excluded." |
| 24 | SI-1409 | `books.SI` | **CLEARED** (O) | 5.0: "Except: supply of material with more than 50 % of space to advertising and music, films, games …"; "Includes also: electronic provision of services via the Internet … to access electronic books, periodicals". |
| 25 | SI-1410 | `medicines.SI` | **CLEARED** (O) | 9.5 pharmaceutical row: "Except: please see Article 49 of the Rules on the implementation of the Valued Added Tax Act". |
| 26 | SI-1411 | `air.SI` | **CLEARED** (O) | 9.5 "Transport of passengers and their accompanying luggage", CPA 49.1, 49.3, 50, 51, no comments. `rate: null` and the note stand: TEDB does not say how international flights are treated. |
| 27 | SI-1412 | `transport.SI` | **CLEARED** (O) | Same row; 9.5 and the note stand. |
| 28 | SI-1413 | `accommodation.SI` | **CLEARED** (O) | 9.5, CPA 55.1, 55.2, 55.3, 55.9. |
| 29 | SI-1414 | `culture.SI` | **CLEARED** (O) | 9.5 "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions …", CPA 90, 91. |

The eight cells are right as they stand; no cell text changes. Product records (replace PR-B lines 165 to 172 in `RECORDS`, or keep PR-B and add these as the later check; all type O):
```js
  { cat: 'food', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 22' },
  { cat: 'restaurant', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 23' },
  { cat: 'books', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 24' },
  { cat: 'medicines', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 25' },
  { cat: 'air', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 26' },
  { cat: 'transport', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 27' },
  { cat: 'accommodation', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 28' },
  { cat: 'culture', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SI row 29' },
```

### F. `src/legal.js` → `si`

All topic rows: `checked: '2026-12-09'`. Rows 14, 16, 17, 18 and 19 were "(Not yet checked)", so each cleared one is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 10 | SI-1063 | `main` | **CLEARED** (S, title at exact URL) | Line stands (`type: O`, `checkType: 'S'`); set `checked: '2026-12-09'`. ZDDV. |
| 11 | SI-1064 | `content` | **CLEARED** (S-q) | Line stands; set `checked: '2026-12-09'`. RACUNI (exact phrase). |
| 12 | SI-1065 | `deadline` | **NOT YET CHECKED** | Not searched further; the researcher found no domestic deadline. Keep "(Not yet checked)". |
| 13 | SI-1066 | `simplified` | **CLEARED** (S-q) | Line stands; set `checked: '2026-12-09'`. RACUNI. |
| 14 | SI-1067 | `retention` | **CLEARED WITH EDIT** (S-p) | `retention: { art: 'ZDDV-1: 10 years after the end of the year the invoices relate to; 20 years for invoices relating to immovable property (article number, art. 86 in summaries, not seen verbatim)', url: 'https://spot.gov.si/sl/teme/vodenje-poslovnih-knjig', checked: '2026-12-09', checkType: 'S' },` HRAMBA. |
| 15 | SI-1069 | `reverse` | **CLEARED** (S-q) | Line stands; set `checked: '2026-12-09'`. RC. |
| 16 | SI-1070 | `rates` | **CLEARED WITH EDIT** (O rates; art. 41 S-p) | `rates: { art: 'art. 41: 22% general; 9.5% reduced (Annex I); 5% special reduced (Annex IV)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB; ZDDV (exact 9.5% sentence); STOPNJE. |
| 17 | SI-1071 | `oss` | **CLEARED WITH EDIT** (S-q; medium) | `oss: { art: 'ZDDV-1 special schemes VEM-OSS, from 1 July 2021; registration and returns through eDavki (article numbers not yet checked)', url: 'https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/davek_na_dodano_vrednost_ddv/', checked: '2026-12-09', checkType: 'S' },` FURS_DDV; OSS_EC. The researcher's "chapter XI, sixth subchapter" is left out (summary only). |
| 18 | SI-1072 | `smallbiz` | **CLEARED WITH EDIT** (S-q; art. 94 S-p) | `smallbiz: { art: 'art. 94: exempt if turnover in Slovenia did not exceed EUR 60,000 in the previous calendar year and does not exceed it in the current year; within the year the exemption continues until turnover exceeds EUR 66,000', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Splosno_o_DDV.doc', checked: '2026-12-09', checkType: 'S' },` SMALL. |
| 19 | SI-1073 | `reporting` | **CLEARED WITH EDIT** (O + S-q) | `reporting: { art: 'No real-time reporting. For tax periods from 1 July 2025 the records of VAT charged and VAT deducted are submitted electronically; FURS then prepares a pre-filled VAT return, delivered through eDavki, which counts as the return unless the taxpayer files one', url: 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Evidenci_obracunanega_DDV_in_odbitka_DDV_ter_predizpolnitev_obracuna_DDV.doc', checked: '2026-12-09', checkType: 'S' },` SI_EC (O): "Currently, there is no real-time reporting system in Slovenia." EVID (S-q). "Monthly or quarterly" and art. 85 left out (not seen). |
| 20 | SI-1074 | `penalties` | **NOT YET CHECKED** | Focus 7. Keep "(Not yet checked)". The researcher's "€1,000–3,000 (art. 24)" must not be applied. |

Not ledger items (suggested, not counted): `topics.einvoice` (SI-1068, out of scope) can become `{ art: 'ZIERDED art. 28(1): B2B e-invoicing from 1 January 2028; chapter 4 applies from 1 April 2027', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', checked: '2026-12-09', checkType: 'S' }` (UL3032, S-q). Its present `checkType: 'O'` on pisrs.si is not supported: pisrs.si answers 407. `lastAmendment` "in force 6 December 2025" is supported only by the PISRS line "Veljavno od: 6. 12. 2025" in a search summary (S). The ZIERDED `rules[1]` line stands (UL3032, S-q).

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification SI (docs/country-verify/si-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (pisrs.si answers 407; uradni-list.si, fu.gov.si, gov.si,
// ujp.gov.si and dz-rs.si refuse the proxy). The Commission page says ZIERDED was published in December 2025; the
// Gazette issue is dated 6 November 2025, so the publication date cites Uradni list.
const SI_EC = `${EC}467108900/eInvoicing+in+Slovenia`;
const SI_UL = 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032';
const SI_RACUNI = 'https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc';
const cvsi = (type, url, row) => recAt(type, url, `CV-SI row ${row}`, '2026-12-09');
const CV_SI = { SI: {
  'b2b.status': cvsi('O', SI_EC, 1), 'b2g.status': cvsi('O', SI_EC, 2),
  'b2b.details[0]': cvsi('S', SI_UL, '3 (as edited; S-q)'),
  'timeline[1]': cvsi('O', SI_EC, 4),
  simplified: cvsi('S', SI_RACUNI, '5 (S-q)'),
  'b2b.formats': cvsi('O', SI_EC, '6 (as edited)'),
  'b2b.channel': cvsi('O', SI_EC, '7 (as edited; no e-mail, UJP list and miniBLAGAJNA S-q)'),
  'b2g.formats': cvsi('O', SI_EC, '8 (as edited)'), 'b2g.channel': cvsi('O', SI_EC, 9),
  'sources[0]': cvsi('O', SI_EC, 30),
  'sources[1]': cvsi('S', 'https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/', '31 (as edited)'),
  'sources[2]': cvsi('S', 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf', '32 (as edited)'),
  'sources[3]': cvsi('S', SI_UL, '33 (as edited)'),
  'sources[4]': cvsi('S', 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/storitve/e-racuni/Seznam-bank-in-ponudnikov-e-poti.pdf', '34 (as edited)'),
} };
// add CV_SI to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_CZ, CV_IE, CV_RO, CV_SI]
```

- Apply each text edit together with its record.
- `RECORDS.SI.simplified` (GV4-7, url null) is replaced through the merge by CV-SI row 5 (S-q on RACUNI). `RECORDS.SI['b2c.status']` (GV4-1 row 39) and `RECORDS.SI['timeline[0]']` (GV4-2) are kept.
- `ITEMS.SI` (`b2b.status`, `b2g.status`, `timeline[1]`) can stay; CV_SI now carries O records for all three.
- **STATUS_TYPE.SI: yes, set `SI: 'O'`** (row 1 cleared on SI_EC, opened), and `STATUS_CHECKED.SI = '2026-12-09'`.
- **PORTAL_CHECK.SI = 'S': earned** (row 21; section E). Legal rows: section F. Product records: section E. Timeline: section D (out of scope, suggested).

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| SI-643 | `standardRate` | Stands. TEDB: STANDARD 22.0, `situationOn` 2026/07/01. |
| SI-648 | `b2c.status` | Stands. SI_EC: "Business-to-Consumers (B2C) mandate … NO". |
| SI-653 | `timeline[0]` | Stands. SI_EC: "Since 1 January 2015, eInvoicing has been mandatory for Business-to-Government (B2G) transactions". |
| SI-771 | `si-2028` | Stands; the chapter 4 date is now S-q (section D). Its source type 'O' on pisrs.si is not supported (407). |
| SI-1068 | `si.einvoice` | Stands as text; can be filled from art. 28(1) and its `checkType` should be 'S' (section F note). |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 18 | SI-644, 649, 651, 652, 654, 655, 1063, 1064, 1066, 1069, 1407, 1408, 1409, 1410, 1411, 1412, 1413, 1414 |
| CLEARED WITH EDIT | 14 | SI-645, 646, 647, 650, 656, 657, 658, 659, 1067, 1070, 1071, 1072, 1073, 1200 |
| REJECTED | 0 | – |
| NOT YET CHECKED | 2 | SI-1065 (domestic deadline), SI-1074 (penalties) |

18 + 14 + 0 + 2 = 34 in-scope ledger items (SI-643, 648, 653, 771 and 1068 are O and out of scope).

Evidence: of the 18 cleared, 13 are O (SI-644, 649, 651, 654, 655 and the eight product cells) and 5 are S (SI-652, 1063, 1064, 1066, 1069). Of the 14 edits, 4 are O (SI-646, 647, 650, 1070) and 10 are S.

**SI verified: 32 cleared (17 O, 15 S), 14 cleared with edit, 0 rejected, 2 still not yet checked.**

Researcher findings I changed:
- SI-645: "later than earlier drafts" dropped; the act's short name and Gazette number added.
- SI-646 / SI-650: "e.g. Peppol BIS Billing 3.0" and "(Peppol BIS Billing 3.0 via Peppol)" left out (inference; Peppol is a channel).
- SI-649: the "Now under ZPJS (2025)" precision not cleared (ZPJS application date conflict; National Assembly session 23 October, not November).
- SI-656 / SI-657: researcher CONFIRMED → edited (`type: 'O'` dropped; never opened).
- SI-658 / SI-659: researcher NOT FOUND (non-official) → replaced by UL3032 and the UJP provider list.
- SI-1067: article 86 not stated as cleared (summaries only); 10/20 years S-p.
- SI-1071: "chapter XI, sixth subchapter" left out (summary only).
- SI-1073: "monthly or quarterly" and art. 85 left out; the 1 July 2025 start is now S-q.
- SI-1074: researcher CORRECTED to "€1,000–3,000 (art. 24)" → NOT YET CHECKED (no verbatim; summaries conflict).

## Still open

1. **Slovenian hosts** (pisrs.si 407; uradni-list.si, fu.gov.si, gov.si, ujp.gov.si: proxy 403): upgrade every S row to O, starting with UL3032 (arts. 5, 9, 12, 24, 25, 28) and ZDDV-1 arts. 41, 86, 94.
2. **Penalties (SI-1074):** ZIERDED art. 24 amounts and ZDDV-1 penalty article.
3. **Domestic invoice deadline (SI-1065).**
4. **ZPJS:** its application date (21 November 2025 or 24 months later) before naming it as the B2G basis.
5. **Commission page:** do not cite its "published in December 2025". Consider telling the Commission's contact address (given on the page) that Uradni list 85/2025 is dated 6 November 2025.
6. **miniBLAGAJNA:** the FURS brochure says it will be usable for e-invoice exchange; the app site still describes cash receipts only. Re-check before 2028.
