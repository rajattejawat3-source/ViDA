# HU Hungary: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for HU. I shared no notes with the researcher and did not read the researcher's saved copies (`hu/*.txt`, `hu/tedb.json`).
Input:
- `docs/country-verify/hu-research.md` (37 ledger items, finished 9 December 2026).
- The 43 HU items in `docs/verification-ledger.json`. 37 are S or L and in scope. HU-296 (standard rate), HU-303 (b2c.status), HU-305 (b2g.status) and HU-309 to 311 (timeline[0] to [2]) are O and out of scope. I re-read them in passing (section H) and they stand.
- The current text in `src/others.js` (`HU`, with the shared `none()` and `receiveOnly()`), `src/legal.js` (`hu`), `src/oss.js` (PORTALS.HU), `src/products.js` (HU cells and the PR-A records) and `src/verified.js` (ITEMS.HU `['b2b.status']`, RECORDS.HU from `ec()` and GV4-2, STATUS_CHECKED.HU '2026-11-29'). HU has no entries in `src/checklists.js` or `src/timeline.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 37). Records use `ref: 'CV-HU row n'`.

**Method.**
- I opened every O source below myself with curl's default user agent and converted the HTML or JSON to text in my own scratchpad folder.
- **Blocked hosts.** I tried each Hungarian government host once. They were refused by the proxy with `CONNECT nav.gov.hu:443` → `403 Forbidden (agent proxy: no rule or network setting allows this host)` (curl 56): nav.gov.hu, onlineszamla.nav.gov.hu (home and `/kerdesek_es_valaszok`), oss.nav.gov.hu, njt.jog.gov.hu, uj.njt.hu, net.jogtar.hu, magyarkozlony.hu, www.parlament.hu and kormany.hu. **njt.hu** gave "Empty reply from server" (curl 52). **eur-lex.europa.eu** returned HTTP 202 (challenge page). **vat-one-stop-shop.ec.europa.eu** was refused (curl 56). **github.com/nav-gov-hu/Online-Invoice** returned 403. I did not fetch site scripts, change the user agent, or use another fetcher or mirror host for any of these. In particular, I did not read the NAV repository through raw.githubusercontent.com: github.com refuses that repository, so reading it through another host would be a workaround. For blocked hosts I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase search that returns the official page, or a quoted fragment attributed to it) or on two independent official extracts that agree (S-p, medium). Where I had only one paraphrase, or only professional or vendor pages (adozona.hu, bank and chamber PDFs, szamlazz.hu), I leave the fact out. Several NAV hits are the same article at two paths (`/ado/afa/…_ref1`, `/ugyfeliranytu/…`, `/print/…`). I count those as one source, not two.
- **Commission page.** HU_EC is labelled **"VERIFIED"** (not "NO VERIFICATION" as PT was), but it still contradicts itself in three places (focus 5). I use only its precise sentences.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| HU_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary | 200 (170 KB). Title "eInvoicing in Hungary". "created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026" (page version 47); footer "VERIFIED Last updated: Oct 20, 2026 13:20". Flags: B2G mandate NO, B2B NO, B2C NO, operating model for B2G NO, CIUS/Extensions NO, VAT real-time reporting YES. It links the VAT Act at `https://njt.jog.gov.hu/jogszabaly/2007-127-00-00`, Act CXLIII of 2015 at `https://njt.jog.gov.hu/jogszabaly/2015-143-00-00`, `https://onlineszamla.nav.gov.hu/dokumentaciok` and `https://nav.gov.hu/vida/koncepcio`. |
| EC_SYN | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108934/Required+syntaxes (redirected from …/display/DIGITAL/Required+syntaxes) | 200. Last modified Feb 02, 2026. "Article 7 of Directive 2014/55/EU … contracting authorities and contracting entities must receive and process electronic invoices with both of the syntaxes on the list"; "two syntaxes are identified to be compliant … UN/CEFACT Cross Industry Invoice XML message as specified in XML Schemas 16B (SCRDM - CII) [and] UBL invoice and credit note messages 2.1 as defined in ISO/IEC 19845:2015". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (Hungary, country id 15, dateFrom and dateTo 2026/12/09); page https://ec.europa.eu/taxation_customs/tedb/#/vat-search | 200, 143 KB, 2 result groups (STANDARD, REDUCED). Every HU row has `situationOn` 2026/07/01. I took the request shape and country id from the site's current front-end script (`chunk-EB73DZGA.js`) and `rest-api/configurations` ("id": 15, "name": "Hungary"). I downloaded both myself. |

Search extracts (type S; the hosts refused the proxy). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| NAV_VEVO | https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1 (same article: …/ugyfeliranytu/nezzen-utana/adopercek/Csak_az_afaalany_vevo20200708) | Exact: the phrase "Továbbra is kibocsátható tehát számla vevői adószám nélkül" returns this page, quoted "Továbbra is kibocsátható tehát számla vevői adószám nélkül, ha a terméket beszerző, szolgáltatást igénybe vevő nem áfaalany" (an invoice may still be issued without a buyer tax number if the buyer is not a VAT-registered person). The same result set quotes "A számlázási szabályok változása miatt 2020. július 1-jétől a belföldön teljesített ügyletről kibocsátott számlán fel kell tüntetni a terméket beszerző, szolgáltatást igénybe vevő áfaalany adószámának első 8 számjegyét" (since 1 July 2020, an invoice for a domestic supply must show the first 8 digits of the tax number of a VAT-registered buyer). The title "Csak az áfaalany vevő adószámát kötelező feltüntetni a számlán" is an exact hit. **S-q.** |
| NAV_169 | https://nav.gov.hu/ado/afa/A_teljesites_idopontja_a_modosito_szamlan | Exact: the phrase "169. § a) és g) pontja" returns this NAV invoice-content page, quoted "Az általános forgalmi adóról szóló 2007. évi CXXVII. törvény (a továbbiakban: Áfa tv.) 169. § a) és g) pontja" (the invoice date and the supply date as invoice data). **S-q** that § 169 is the invoice-content section. |
| NAV_HIBAK | https://nav.gov.hu/ugyfeliranytu/nezzen-utana/tudjon_rola/Az_online_szamlaadat-szolgaltatas_gyakori_hibai | NAV says current information on invoice data reporting is published on onlineszamla.nav.gov.hu. A NAV accessibility statement exists for the host itself (https://nav.gov.hu/akadalymentesitesi-nyilatkozatok/akadalymentesitesi-nyilatkozat---onlineszamla.nav.gov.hu). With HU_EC (O, links `onlineszamla.nav.gov.hu/dokumentaciok` as the "Online Számla documentation"): **S-p.** |
| NJT | https://njt.jog.gov.hu/jogszabaly/2007-127-00-00 | Exact: the phrase "2007. évi CXXVII. törvény az általános forgalmi adóról" returns njt.jog.gov.hu pages for the Act (the base URL and versions `.14` to `.104`). **S-q** for title and URL. I saw no njt.hu URL for the Act in my results. |
| NAV_AAM | https://nav.gov.hu/ado/afa/2027-tol_emelkedik_az_alanyi_adomentesseg_ertekhatara; https://nav.gov.hu/ado/sme---kisvallalkozasok-kozossegi-alanyi-adomentessegi-rendszere/Informacio_az_SME-rendszer_kulfoldi_adoalanyainak_-_20_millio_forintra_emelkedik_a_magyar_alanyi_adomentesseg_beveteli_ertekhatara | Exact title "2027-től emelkedik az alanyi adómentesség értékhatára", quoted "Az alanyi adómentesség választására jogosító értékhatár 2027-től 22 millió forintra emelkedik" (from 2027 the threshold for choosing the subjective exemption rises to HUF 22 million). The second NAV page is titled "… 20 millió forintra emelkedik a magyar alanyi adómentesség bevételi értékhatára" (the Hungarian threshold rises to HUF 20 million). **S-q.** No section of the Áfa tv. was seen. |
| NAV_NYUGTA | https://nav.gov.hu/sajtoszoba/hirek/A_NAV_segit_negy_honapos_atallasi_idoszak_a_nyugtaadat-szolgaltatasban | Exact title "A NAV segít: négy hónapos átállási időszak a nyugtaadat-szolgáltatásban". Quoted: "A nem pénztárgéppel kiállított nyugtákról a kibocsátást követő három naptári napon belül, napi összesítésben, áfamértékenkénti bontásban kell adatot szolgáltatni" (for receipts not issued on a cash register, data must be reported within three calendar days of issue, as a daily summary by VAT rate); "Csak ezt követően, 2027. január 1-től kerülhet sor bírságolásra" (fines only from 1 January 2027). **S-q.** Not a ledger item; used in the Pro section only. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| nav.gov.hu, onlineszamla.nav.gov.hu, oss.nav.gov.hu | proxy 403 (curl 56) |
| njt.jog.gov.hu, uj.njt.hu, net.jogtar.hu | proxy 403 (curl 56) |
| njt.hu | empty reply (curl 52) |
| magyarkozlony.hu, www.parlament.hu, kormany.hu | proxy 403 (curl 56) |
| eur-lex.europa.eu | HTTP 202 challenge page; not retried. EC_SYN (O) covers the syntax list. |
| vat-one-stop-shop.ec.europa.eu | proxy refused (curl 56) |
| github.com/nav-gov-hu/Online-Invoice | 403. Not read through any other host. |
| ec.europa.eu (digital-building-blocks, TEDB) | **works** |

## Focus checks (answers first)

1. **Headline (HU-297): "every invoice … in real time" is too broad (CLEARED WITH EDIT, O).** HU_EC: reporting covers invoices "subject to Hungarian invoicing rules, with statutory exceptions", and for B2C "This obligation concerns only invoices and must not be described as real-time reporting of every B2C transaction." Invoices written on preprinted forms are reported within four calendar days, so "in real time" applies to invoicing software. Status `voluntary` stands ("Business-to-Business (B2B) mandate … NO").
2. **B2G (HU-306 to 308): the shared `receiveOnly()` text does not fit Hungary (CLEARED WITH EDIT, O).** "Individual authorities or contracts may still require one" has no support. HU_EC says "Private suppliers are not legally required to issue eInvoices under EN 16931", and that there is no central B2G platform ("Operating model for B2G eInvoicing … NO"; "Electronic invoices are exchanged between suppliers and contracting authorities through their respective invoicing and receiving solutions"). **The researcher's change to HU-307 is overturned in part:** EC_SYN (O) shows the published syntax list is CII and UBL 2.1, so "(UBL or CII)" can stay. HU_EC: "invoices compliant with EN 16931 and the published syntax list"; "No mandatory national Hungarian CIUS or Extension is prescribed for general B2G use."
3. **Buyer tax number (HU-312): CLEARED WITH EDIT (S-q).** NAV_VEVO. The rule depends on whether the buyer is VAT-registered, not on "whatever the amount". It is the first 8 digits since 1 July 2020. I did not re-find the researcher's sentence that the full 11-digit number is required under domestic reverse charge (one search summary said it saw no NAV statement of it), so it is left out. I also saw no verbatim official text naming "§ 169 d)", so the basis stays "Hungarian VAT Act".
4. **Legal rows.** Every Áfa tv. section rests on search extracts at best. § 169 clears S-q (NAV_169). § 163(1) (HU-1005) is not re-confirmed: the only texts I found were adozona.hu and a court-report summary pointing to § 163(2) and an 8-day rule. It stays on its GV4-3/7 S record and is not counted as cleared. The main act clears S-q, but on **njt.jog.gov.hu**, not njt.hu. § 175 (e-invoice consent) and the reporting duty clear on HU_EC (O, secondary to the Act). Rates clear on TEDB (O). The small-business threshold clears S-q on NAV pages, without a section number.
5. **Commission page contradictions: do not quote these sentences.** (a) Its B2B section says "From 4 January 2021, all B2B and B2C transactions must be reported to Hungarian tax authorities in real-time, regardless of the transaction amount", against its own warning that B2C reporting "must not be described as real-time reporting of every B2C transaction". (b) Its Summary says the 2021 extension was "effectively replacing previous periodic VAT reporting", against "does not replace periodic VAT returns". (c) It says "The format required for sending eInvoice data is XML and fully compliant with the European Standard", against "The national XML schema used for Online Számla reporting is a separate specification and is not an EN 16931 implementation". The paste text below uses only the precise sentences.
6. **Product rates.** Seven cells already in products.js re-clear on TEDB (O), word for word. Air has no TEDB row.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `HU`: B2B and B2C

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | HU-297 | `b2b.status` (+ headline) | **CLEARED WITH EDIT** (S→O) | `headline: 'No general e-invoicing mandate, but the data of invoices issued under Hungarian invoicing rules must be reported to the tax authority (NAV), with statutory exceptions; invoicing software reports in real time.'` Status `voluntary` stands. HU_EC: "Hungary has no general B2B or B2C eInvoicing mandate"; "subject to Hungarian invoicing rules, with statutory exceptions"; "invoicing software must transmit invoice data automatically and immediately". Focus 1. | O, HU_EC |
| 2 | HU-298 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Invoicing software sends the invoice data to NAV’s Online Számla system automatically and immediately. Reporting started on 1 July 2018; the HUF 100,000 VAT threshold was abolished on 1 July 2020, and since 4 January 2021 reporting covers B2B and B2C invoices, intra-Community supplies and exports that are subject to Hungarian invoicing rules, with statutory exceptions. Invoices written on preprinted forms are reported within four calendar days, or by the next day if the VAT is HUF 500,000 or more.'` HU_EC: "operational as from 1 July 2018"; "The HUF 100 000 VAT threshold was abolished on 1 July 2020"; "From 4 January 2021, its scope was extended to cover all B2B and B2C invoices subject to Hungarian invoicing rules, including intra-Community supplies and exports, with statutory exceptions"; "Invoices issued using preprinted invoice forms must generally be reported within four calendar days, or by the following calendar day if the VAT amount is HUF 500 000 or more." "B2B invoices since 2018" was too broad because of the threshold. | O, HU_EC |
| 3 | HU-299 | `b2b.details[1]` | **CLEARED** (L→O) | HU_EC: "covers both paper and electronic invoices"; "Under Section 175 of the Hungarian VAT Act, a prior written agreement is required for EDI invoicing. Other electronic invoices generally require the recipient's consent, unless legislation provides otherwise." Optional precision (not counted): `'The invoice itself may be on paper or electronic; an e-invoice needs the customer’s consent, and EDI invoicing a prior written agreement (VAT Act, section 175).'` | O, HU_EC |
| 4 | HU-300 | `b2b.details[2]` | **CLEARED** (L→O) | HU_EC Highlights: "Hungary mandated eInvoicing for electricity and natural gas supplies to non-private individuals beginning on 1 July 2025 (originally 1 January 2025), as outlined in Government Decree 273/2007 and Government Decree 19/2009. The framework does not require eInvoices to be issued in any specific format". Optional precision (not counted): `'E-invoicing is mandatory only for electricity and natural gas supplies to customers other than private individuals, since 1 July 2025 (Government Decrees 273/2007 and 19/2009); no specific format or exchange method is required.'` The decrees were not opened (njt blocked). | O, HU_EC |
| 6 | HU-301 | `b2b.formats` | **CLEARED** (L→O) | HU_EC: "Invoicing software transmits data automatically using NTCA's XML schema, which does not require EN 16931-compliant invoices." | O, HU_EC |
| 7 | HU-302 | `b2b.channel` | **CLEARED** (L→O) | HU_EC: "Invoicing software must automatically transmit the required invoice data to NTCA using its XML schema and machine-to-machine interface. This reporting obligation is separate from delivering the invoices to the customer." The channel is for the data report; the formats line already says "(for the data report)". | O, HU_EC |
| 5 | HU-304 | `b2c.details[0]` | **CLEARED** (L→O) | HU_EC: "Since 4 January 2021, invoice data reporting obligation has been extended to invoices issued to non-taxable persons where Hungarian invoicing rules apply, subject to statutory exceptions. The name and address of a non-taxable natural-person customer shall not be included in the report." Optional precision (not counted): `'Since 4 January 2021, invoices to consumers are also reported to NAV Online Számla, without the name and address of a private customer.'` | O, HU_EC |

### B. `src/others.js` → `HU`: B2G (Hungary-only override of `receiveOnly()`)

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 8 | HU-306 | `b2g.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Since 1 November 2019 every contracting authority must accept and process e-invoices that comply with EN 16931 and the published syntax list (Act CXLIII of 2015 on public procurement, section 27/A, as amended by Act LXXXIII of 2018 to transpose Directive 2014/55/EU), subject to statutory exceptions. Suppliers are not obliged to send them.'` HU_EC: "since 1 November 2019, all public sector entities are required to receive and process compliant eInvoices, as mandated by the Act LXXXIII of 2018 amending Act CXLIII of 2015 on public procurement, which transposes Directive 2014/55/EU"; "Section 27/A of Act CXLIII of 2015 requires contracting authorities, subject to statutory exceptions, to accept and process invoices compliant with EN 16931 and the published syntax list"; "Private suppliers are not legally required to issue eInvoices under EN 16931." | O, HU_EC |
| 9 | HU-307 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['EN 16931 (UBL 2.1 or CII; no Hungarian CIUS)']`. EC_SYN: the published list holds CII (16B) and "UBL invoice and credit note messages 2.1". HU_EC: "No mandatory national Hungarian CIUS or Extension is prescribed for general B2G use." Focus 2; the researcher's version without UBL/CII is not needed. | O, EC_SYN |
| 10 | HU-308 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'No central platform: the supplier’s and the authority’s own invoicing systems (Online Számla is for data reporting only)'`. HU_EC: "Operating model for B2G eInvoicing … NO"; "Electronic invoices are exchanged between suppliers and contracting authorities through their respective invoicing and receiving solutions. NTCA's Online Számla system is an invoice data reporting system, not a mandatory central B2G invoice exchange platform." Peppol is only planned (Next steps). | O, HU_EC |

### C. `src/others.js` → `HU`: national fields

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 11 | HU-312 | `national[0]` | **CLEARED WITH EDIT** (L→S-q) | `{ label: 'Customer’s Hungarian tax number', value: '87654321-2-41', bt: 'BT-48', basis: 'Hungarian VAT Act (Áfa tv.)', note: 'On an invoice for a domestic supply, mandatory when the customer is VAT-registered in Hungary (áfaalany): at least the first 8 digits of the tax number (since 1 July 2020). Not needed when the customer is not VAT-registered.', only: ['b2b', 'b2g'] }` NAV_VEVO. Focus 3. "Whatever the amount" is replaced; the reverse-charge 11-digit clause is not added. | S, NAV_VEVO |

### D. `src/others.js` → `HU`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 12 | HU-313 | `sources[0]` | **CLEARED WITH EDIT** (S-p) | Host blocked; NAV_HIBAK and HU_EC (O, links the host's `/dokumentaciok`) agree. Change `type: 'O'` to `type: 'S'`: nobody in this programme opened it. | S, NAV_HIBAK |
| 13 | HU-314 | `sources[1]` | **NOT YET CHECKED** | An exact-phrase search for the title and a search for the exact URL `onlineszamla.nav.gov.hu/kerdesek_es_valaszok` did not return the page. The researcher's search listing was not reproduced, and the host is blocked. Keep the existing GV3 S state. `type: 'O'` is not supported: set it to `'S'` or drop the `type`. No CV record. | – |
| 14 | HU-315 | `sources[2]` | **CLEARED** (S→O) | Opened, 200, title "eInvoicing in Hungary" (focus 5 caveats). | O, HU_EC |
| 15 | HU-316 | `sources[3]` (vendor) | **CLEARED WITH EDIT** (replace) | `{ title: 'Csak az áfaalany vevő adószámát kötelező feltüntetni a számlán (NAV)', url: 'https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1', type: 'S' }` Replaces the Banqup page (vendor). NAV_VEVO. | S, NAV_VEVO |
| 16 | HU-317 | `sources[4]` (vendor) | **REJECTED** | vatcalc is a professional/vendor page. I found no official page of my own for the two energy decrees (njt blocked), and HU_EC (sources[2]) already covers the energy mandate. Remove the entry. | – |

Paste-ready HU block (rows 1, 2, 8 to 12, 15, 16; other fields unchanged). Optional precisions for rows 3, 4 and 5 are not included:

```js
    b2b: { status: 'voluntary', headline: 'No general e-invoicing mandate, but the data of invoices issued under Hungarian invoicing rules must be reported to the tax authority (NAV), with statutory exceptions; invoicing software reports in real time.', details: ['Invoicing software sends the invoice data to NAV’s Online Számla system automatically and immediately. Reporting started on 1 July 2018; the HUF 100,000 VAT threshold was abolished on 1 July 2020, and since 4 January 2021 reporting covers B2B and B2C invoices, intra-Community supplies and exports that are subject to Hungarian invoicing rules, with statutory exceptions. Invoices written on preprinted forms are reported within four calendar days, or by the next day if the VAT is HUF 500,000 or more.', 'The invoice itself may be on paper or electronic; an e-invoice needs the customer’s acceptance.', 'E-invoicing is mandatory only for electricity and natural gas supplies to business customers, since July 2025.'], formats: ['NAV Online Számla XML (for the data report)'], channel: 'NAV Online Számla' },
    b2c: none(['Invoices to consumers are also reported to NAV Online Számla.']),
    // The shared receiveOnly() text is not used for HU: CV-HU rows 8 to 10 cleared Hungary-specific wording.
    b2g: { ...receiveOnly(), details: ['Since 1 November 2019 every contracting authority must accept and process e-invoices that comply with EN 16931 and the published syntax list (Act CXLIII of 2015 on public procurement, section 27/A, as amended by Act LXXXIII of 2018 to transpose Directive 2014/55/EU), subject to statutory exceptions. Suppliers are not obliged to send them.'], formats: ['EN 16931 (UBL 2.1 or CII; no Hungarian CIUS)'], channel: 'No central platform: the supplier’s and the authority’s own invoicing systems (Online Számla is for data reporting only)' },
    national: [{ label: 'Customer’s Hungarian tax number', value: '87654321-2-41', bt: 'BT-48', basis: 'Hungarian VAT Act (Áfa tv.)', note: 'On an invoice for a domestic supply, mandatory when the customer is VAT-registered in Hungary (áfaalany): at least the first 8 digits of the tax number (since 1 July 2020). Not needed when the customer is not VAT-registered.', only: ['b2b', 'b2g'] }],
    sources: [
      { title: 'NAV Online Számla', url: 'https://onlineszamla.nav.gov.hu/', type: 'S' },
      { title: 'Kérdések és válaszok a számlaadat-szolgáltatási kötelezettségről (NAV)', url: 'https://onlineszamla.nav.gov.hu/kerdesek_es_valaszok', type: 'S' },
      { title: 'eInvoicing in Hungary (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', type: 'O' },
      { title: 'Csak az áfaalany vevő adószámát kötelező feltüntetni a számlán (NAV)', url: 'https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1', type: 'S' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the HU profile when the block is applied. `b2g.status` and its headline (from `receiveOnly()`, HU-305, O) are kept by the spread. Check any test that counts HU sources (5 → 4) or expects the shared B2G channel.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note / paste-ready cell |
|---|---|---|---|---|
| 29 | HU-1188 | `PORTALS.HU` | **NOT YET CHECKED** | Host blocked (403). An exact-phrase search for "oss.nav.gov.hu" returned no page on that host. One search summary of NAV pages says the portal is at that address, but that is a paraphrase from one source. The researcher's "OSS portál" listing was not reproduced. No change; do not add `PORTAL_CHECK.HU`. |
| 30 | HU-1311 | `food.HU` | **CLEARED** (O) | TEDB 5.0: "Milk (excluding mother’s milk)", "Birds’ eggs, in shell, fresh", "Meat of domestic swine, fresh, chilled or frozen", "Meat and edible offal of domestic bovines, fresh chilled or frozen", "Meat and edible offal, of the poultry of heading 0105, fresh, chilled or frozen", sheep and goat meat rows, "Fish suitable for human consumption …"; 18.0: "Flavored milk", "Cheese-based desserts", "Cereals, flour, starch or milk products (excluding the products under the rate 5%)". The cell text stands. |
| 31 | HU-1312 | `restaurant.HU` | **CLEARED** (O) | TEDB 5.0: "in restaurants meals and food, and supply of non-alcoholic beverages prepared on site". |
| 32 | HU-1313 | `books.HU` | **CLEARED** (O) | TEDB 5.0: "Books (including books reproduced on any form of physical support or medium)"; "Sheet-music (including sheet-music reproduced on any form of physical support or medium)"; "Periodicals, other newspapers (journals published at least once in a year)". (TEDB also lists 0.0 for "Daily newspapers (journals published at least four times in a week)"; not in the cell; optional.) |
| 33 | HU-1314 | `medicines.HU` | **CLEARED** (O) | TEDB 5.0: "human medical products, but the standard rate is applicable to products for veterinary purposes". |
| 34 | HU-1315 | `air.HU` | **NOT YET CHECKED** | TEDB has no air row for HU; its only passenger-transport row is the hop-on hop-off bus. Leave without a cell. |
| 35 | HU-1316 | `transport.HU` | **CLEARED** (O) | TEDB 5.0: "'Hop on hop off' guided city tour by bus (scheduled transport) The reduced rate is subject to a condition: the service provider shall ensure electronic payment." |
| 36 | HU-1317 | `accommodation.HU` | **CLEARED** (O) | TEDB 5.0: "Accommodation provided in hotels and similar establishments, including the provision of holiday accommodation and the letting of places on camping or caravan sites" (no comment). |
| 37 | HU-1318 | `culture.HU` | **CLEARED** (O) | TEDB 18.0, admissions category: "entrance to open-air festival". |

Product records: the seven cells already carry O records (`PR-A rows 50–56`, TEDB, checked '2026-12-08'). No new cell is needed. If the COO wants this check on file, replace those seven lines with:
```js
  { cat: 'food', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 30 (re-check of PR-A row 50)' },
  { cat: 'restaurant', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 31 (re-check of PR-A row 51)' },
  { cat: 'books', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 32 (re-check of PR-A row 52)' },
  { cat: 'medicines', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 33 (re-check of PR-A row 53)' },
  { cat: 'transport', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 35 (re-check of PR-A row 54)' },
  { cat: 'accommodation', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 36 (re-check of PR-A row 55)' },
  { cat: 'culture', state: 'HU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-HU row 37 (re-check of PR-A row 56)' },
```
The ledger text "not yet source-checked" for HU-1311 to 1318 is stale. Update it with the ledger.

### F. `src/legal.js` → `hu`

The Áfa tv. could not be opened (njt hosts blocked). Rows that were "(Not yet checked)" and are filled here are **CLEARED WITH EDIT**. Where the art field gives facts without a section number, it says so.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 17 | HU-1003 | `main` | **CLEARED WITH EDIT** (S-q) | `main: { title: '2007. évi CXXVII. törvény az általános forgalmi adóról (Áfa tv.)', cite: '2007. évi CXXVII. törvény', url: 'https://njt.jog.gov.hu/jogszabaly/2007-127-00-00', type: O, checked: '2026-12-09', checkType: 'S' },` NJT; HU_EC links the same URL. Also change `access` to `'Free (njt.jog.gov.hu); Hungarian only'`. (Out of scope: search shows the 23/2014 NGM decree at `https://njt.jog.gov.hu/jogszabaly/2014-23-20-2X`; the `rules[0]` URL uses njt.hu.) |
| 18 | HU-1004 | `content` | **CLEARED** (S-q) | Text stands. `content: { art: '§ 169', url: 'https://nav.gov.hu/ado/afa/A_teljesites_idopontja_a_modosito_szamlan', checked: '2026-12-09', checkType: 'S' },` NAV_169. |
| 19 | HU-1005 | `deadline` | **NOT YET CHECKED** | No official verbatim text of § 163 was found. The only texts were professional pages (adozona.hu) and a summary of a 2026 court report pointing to § 163(2) c) and an 8-day "reasonable time". This suggests the note may be incomplete. Leave the GV4-3/7 line unchanged; no CV record. |
| 20 | HU-1006 | `simplified` | **NOT YET CHECKED** | Search gave only professional pages (§ 176, a EUR 100 limit); no official extract. |
| 21 | HU-1007 | `retention` | **NOT YET CHECKED** | One NAV extract (https://nav.gov.hu/ado/afa/Az_elektronikus_szaml20200416): "Az Áfa tv. előírása alapján a számla kibocsátásának időpontjától a számla megőrzésére vonatkozó időszak végéig biztosítani kell a számla eredetének hitelességét, adattartalma sértetlenségét és olvashatóságát". It gives no section and no period. The 8-year figure appears on professional pages only. |
| 22 | HU-1008 | `einvoice` | **CLEARED WITH EDIT** (O, secondary) | `einvoice: { art: "§ 175 (EDI invoicing needs a prior written agreement; other e-invoices need the recipient's consent unless legislation provides otherwise; per the Commission's country page, the Act itself not opened)", url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', checked: '2026-12-09', checkType: 'O' },` HU_EC. Subsection (3) appeared only on professional pages, so it is not added. |
| 23 | HU-1009 | `reverse` | **NOT YET CHECKED** | A NAV "adózási kérdés" page title cites "Áfa tv. 142. § (1) bekezdés b) pontja" for one reverse-charge case, but I saw no general text. Not enough for the row. |
| 24 | HU-1010 | `rates` | **CLEARED WITH EDIT** (O) | `rates: { art: '27% standard; 18% and 5% reduced; 0% for daily newspapers (TEDB, situation 1 July 2026; sections of the Áfa tv. not yet checked)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB: STANDARD 27.0; REDUCED 18.0, 5.0 and 0.0 ("Daily newspapers (journals published at least four times in a week)"). |
| 25 | HU-1011 | `oss` | **NOT YET CHECKED** | No national section found. |
| 26 | HU-1012 | `smallbiz` | **CLEARED WITH EDIT** (S-q) | `smallbiz: { art: 'Subjective exemption (alanyi adómentesség): turnover threshold HUF 20 million for 2026, HUF 22 million from 2027 (per NAV; section of the Áfa tv. not yet checked)', url: 'https://nav.gov.hu/ado/afa/2027-tol_emelkedik_az_alanyi_adomentesseg_ertekhatara', checked: '2026-12-09', checkType: 'S' },` NAV_AAM. The art field holds no section number. If the COO wants this row only once a section is known, leave it "(Not yet checked)". |
| 27 | HU-1013 | `reporting` | **CLEARED WITH EDIT** (O, facts) | `reporting: { art: 'Real-time invoice data reporting to NAV Online Számla for invoices under Hungarian invoicing rules, with statutory exceptions (section of the Áfa tv. not yet checked)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', checked: '2026-12-09', checkType: 'O' },` HU_EC (row 2 quotes). |
| 28 | HU-1014 | `penalties` | **NOT YET CHECKED** | No official penalty text found. |

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification HU (docs/country-verify/hu-verified.md), checked 9 December 2026.
// O = opened (the Commission's country page and Required syntaxes page, TEDB); S = search extract (nav.gov.hu,
// onlineszamla.nav.gov.hu, oss.nav.gov.hu and the njt hosts refuse the proxy or give an empty reply).
const HU_EC = `${EC}467108888/eInvoicing+in+Hungary`;
const HU_SYN = `${EC}467108934/Required+syntaxes`;
const HU_VEVO = 'https://nav.gov.hu/ado/afa/Csak_az_afaalany_vevo20200708_ref1';
const cvhu = (type, url, row) => recAt(type, url, `CV-HU row ${row}`, '2026-12-09');
const CV_HU = { HU: {
  'b2b.status': cvhu('O', HU_EC, '1 (as edited)'),
  'b2b.details[0]': cvhu('O', HU_EC, '2 (as edited)'), 'b2b.details[1]': cvhu('O', HU_EC, 3), 'b2b.details[2]': cvhu('O', HU_EC, 4),
  'b2b.formats': cvhu('O', HU_EC, 6), 'b2b.channel': cvhu('O', HU_EC, 7),
  'b2c.details[0]': cvhu('O', HU_EC, 5),
  'b2g.details[0]': cvhu('O', HU_EC, '8 (as edited)'), 'b2g.formats': cvhu('O', HU_SYN, '9 (as edited; no CIUS: Commission HU page)'),
  'b2g.channel': cvhu('O', HU_EC, '10 (as edited)'),
  'national[0]': cvhu('S', HU_VEVO, '11 (as edited)'),
  'sources[0]': cvhu('S', 'https://nav.gov.hu/ugyfeliranytu/nezzen-utana/tudjon_rola/Az_online_szamlaadat-szolgaltatas_gyakori_hibai', '12 (as edited)'),
  'sources[2]': cvhu('O', HU_EC, 14), 'sources[3]': cvhu('S', HU_VEVO, '15 (as edited)'),
} };
// add CV_HU to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU]
```

- Apply each text edit together with its record. `sources[1]` (row 13) gets no record. `sources[4]` is removed (row 16).
- `ITEMS.HU`: remove `'b2b.status'` (the headline text changes; the CV record replaces the GV3 entry). If HU then has no ITEMS keys, `HU: []` or deleting the key both work. Check how other countries were left.
- `STATUS_TYPE.HU = 'O'`; `STATUS_CHECKED.HU = '2026-12-09'` (row 1; HU-303 and HU-305 re-read, section H).
- RECORDS.HU keeps `b2c.status` and `b2g.status` (GV4-1, O) and `timeline[0..2]` (GV4-2, O).
- `PORTALS.HU` (row 29): no change, no `PORTAL_CHECK.HU`. Legal rows: section F. Product cells and records: section E.

---

## H. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| HU-296 | `standardRate` | Stands. TEDB: STANDARD 27.0, situationOn 2026/07/01. |
| HU-303 | `b2c.status` | Stands. HU_EC: "Business-to-Consumers (B2C) mandate … NO". |
| HU-305 | `b2g.status` | Stands. HU_EC: "No Business-to-Government (B2G) eInvoicing mandate exists, but since 1 November 2019, all public sector entities are required to receive and process compliant eInvoices". |
| HU-309 | `timeline[0]` | Stands. HU_EC gives the day: "operational as from 1 July 2018". Optional: `{ date: '1 Jul 2018', … }`. |
| HU-310 | `timeline[1]` | Stands, but "all invoices" should be read with "subject to Hungarian invoicing rules, with statutory exceptions" (HU_EC). Optional: `'Reporting extended to B2C invoices, intra-Community supplies and exports (with statutory exceptions).'` |
| HU-311 | `timeline[2]` | Stands. HU_EC: from 1 July 2025, supplies "to non-private individuals". |

---

## Pro version facts (Hungary)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-phrase search extract; "S-p" = two official extracts that agree. The researcher's details I could not find myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | The reporting system and its scope | **CLEARED** (O) | "NAV's Online Számla system has received invoice data since 1 July 2018 for paper and electronic invoices. Since 4 January 2021 it covers B2B and B2C invoices, intra-Community supplies and exports that are subject to Hungarian invoicing rules, with statutory exceptions. Non-resident taxpayers must also report invoices in scope. Reporting does not replace periodic VAT returns." HU_EC. Do not use HU_EC's "regardless of the transaction amount" or "effectively replacing previous periodic VAT reporting" (focus 5). |
| P1.2 | Private customers | **CLEARED** (O) | "The name and address of a private (non-taxable natural-person) customer is not included in the report. B2C reporting covers invoices only, not every B2C transaction." HU_EC. |
| P1.3 | Timing | **CLEARED** (O) | "Invoicing software must transmit invoice data automatically and immediately. Invoices on preprinted forms are reported within four calendar days, or by the next calendar day if the VAT is HUF 500,000 or more. The HUF 100,000 VAT threshold was abolished on 1 July 2020." HU_EC. |
| P1.4 | Reporting is separate from delivery | **CLEARED** (O) | "Reporting is separate from delivering the invoice to the customer. Hungary has no mandatory central platform for exchanging e-invoices; NAV's separate Online Számlázó application offers free invoicing." HU_EC. |
| P1.5 | Reported XML as the e-invoice (optional) | **CLEARED** (O) | "Optionally, the reported XML itself can serve as the electronic invoice, subject to NAV's technical requirements: it must hold the complete invoice content and the e-invoice and completeness indicators, and its hash goes in the reporting request. Eligible recipients can retrieve it from the system. The issuer still has to make the invoice available to the recipient." HU_EC. |
| P2.1 | XML schema is not EN 16931 | **CLEARED** (O) | "The Online Számla XML schema is a separate national specification. It is not an EN 16931 implementation, CIUS or Extension." HU_EC ("must not be described as a CIUS or Extension of EN 16931"). Do not use HU_EC's "XML and fully compliant with the European Standard" (focus 5). |
| P2.2 | Schema version 3.0, interface operations | **Not cleared** | HU_EC links a "CHANGELOG_3.0.md" in NAV's GitHub repository (github.com: 403; not read through another host) and `onlineszamla.nav.gov.hu/dokumentaciok` (blocked). The researcher's interface details (operation names, 100 invoices per request, `invoiceData.xsd`) come from a search summary, which I did not re-find. Version, XSD names and dates are not confirmed. |
| P3.1 | Buyer tax number on the invoice | **CLEARED** (S-q) | "Since 1 July 2020, an invoice for a domestic supply must show at least the first 8 digits of the tax number of a VAT-registered buyer; an invoice to a buyer that is not VAT-registered may be issued without it." NAV_VEVO. **Not cleared:** the full 11-digit number under domestic reverse charge. |
| P3.2 | E-invoice consent | **CLEARED** (O, secondary) | "EDI invoicing needs a prior written agreement; other e-invoices need the recipient's consent unless legislation provides otherwise (VAT Act, section 175, per the Commission)." HU_EC. |
| P3.3 | Invoice issue deadline | **Not cleared** | § 163 not opened; only professional pages and a court-report summary (8-day rule under § 163(2)). |
| P4.1 | Receipt data reporting (B2C, not invoices) | **CLEARED** (S-q) | "Since 1 September 2026, data on receipts not issued on a cash register must be reported to NAV within three calendar days of issue, as a daily summary by VAT rate. NAV imposes no fines during the transition; fines can apply from 1 January 2027." NAV_NYUGTA. The 1 September start date is from search summaries of the same NAV release and NAV's nyugtaadat page (https://nav.gov.hu/ado/enyugta/nyugtaadat-szolgaltatas). New: not in the researcher's file. Consider it for a B2C detail once a NAV page can be opened. |
| P5.1 | Energy-sector e-invoicing | **CLEARED** (O) | "Since 1 July 2025 (originally 1 January 2025), electricity and natural gas supplies to customers other than private individuals must be e-invoiced (Government Decrees 273/2007 and 19/2009). No specific format or exchange method is required." HU_EC. |
| P6.1 | B2G | **CLEARED** (O) | As rows 8 to 10. Also "There is no general requirement to send contracting authorities a monthly summary of electronic invoices." HU_EC. |
| P6.2 | SAF-T on request | **CLEARED** (O, one sentence) | "Businesses should have their systems ready to send standard audit files (SAF) when required by the tax authority: general accounting, customers, suppliers and VAT; accounts receivable; accounts payable." HU_EC. |
| P7.1 | Small-business exemption threshold | **CLEARED** (S-q) | "The subjective VAT exemption (alanyi adómentesség) threshold is HUF 20 million for 2026 and HUF 22 million from 2027." NAV_AAM. **Not cleared:** HUF 24 million from 2028 (professional page only), and the section of the Áfa tv. |
| P8.1 | ViDA plans | **CLEARED** (O), no date | "NAV's ViDA concept envisages mandatory structured e-invoicing for domestic B2B in UBL XML compliant with EN 16931, with OSA-UBL conversion tools, a grace period, software accreditation, pre-validation and Peppol alongside domestic transmission. The timetable remains subject to final legislation and specifications." HU_EC. **No start date is confirmed.** NAV's concept page (nav.gov.hu/vida/koncepcio) is blocked. |

Pro totals: 16 rows: 14 cleared, 2 not cleared (P2.2, P3.3). The parts of P3.1 (11-digit rule) and P7.1 (2028 amount) marked "not cleared" inline must not be used.

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 14 | HU-299, 300, 301, 302, 304, 315, 1004, 1311, 1312, 1313, 1314, 1316, 1317, 1318 |
| CLEARED WITH EDIT | 13 | HU-297, 298, 306, 307, 308, 312, 313, 316, 1003, 1008, 1010, 1012, 1013 |
| REJECTED | 1 | HU-317 (vendor source; remove) |
| NOT YET CHECKED | 9 | HU-314 (FAQ link), 1005 (§ 163), 1006, 1007, 1009, 1011, 1014 (Áfa tv. sections), 1188 (OSS portal), 1315 (air) |

14 + 13 + 1 + 9 = 37 in-scope ledger items (HU-296, 303, 305, 309, 310 and 311 are O and out of scope).

Evidence: of the 14 cleared, 13 are O (HU_EC or TEDB) and 1 is S (HU-1004). Of the 13 edits, 8 are O (HU-297, 298, 306, 307, 308, 1008, 1010, 1013) and 5 are S (HU-312, 313, 316, 1003, 1012).

**HU verified: 27 cleared (21 O, 6 S), 13 cleared with edit, 1 rejected, 9 still not yet checked.**

Researcher findings I changed:
- HU-307: the researcher dropped "(UBL or CII)" because EUR-Lex was blocked. The Commission's "Required syntaxes" page (O) lists CII and UBL 2.1, so they stay: "EN 16931 (UBL 2.1 or CII; no Hungarian CIUS)".
- HU-312: the full 11-digit number under domestic reverse charge and the "§ 169 d)" basis were not re-found in official text, so neither is in the paste text.
- HU-313: researcher CONFIRMED (S, title listing); I clear it on two agreeing official extracts and change `type: 'O'` to `'S'`.
- HU-314, HU-1188: researcher CONFIRMED (S); I could not reproduce either search listing, so both stay not yet checked.
- HU-1003: cleared on njt.jog.gov.hu (the host the Commission links and search returns); the paste line moves the URL there.
- HU-1004: researcher's NAV extract not re-found; cleared on a different NAV page (NAV_169, exact phrase).
- HU-1012: researcher NOT FOUND; cleared on two NAV pages (S-q) for the threshold amounts, without a section number.
- HU-316 / 317: researcher NOT FOUND (non-official). I replace 316 with a NAV page and reject 317.
- New: receipt data reporting from 1 September 2026 (P4.1); three self-contradictions on the Commission page (focus 5).

## Still open

1. **njt.jog.gov.hu / njt.hu** (403 or empty reply): every Áfa tv. section: § 163 (HU-1005; leads point to § 163(2) and an 8-day rule), § 169 d), § 175(3), and the simplified-invoice, retention, reverse-charge, OSS, small-business, reporting and penalty sections (HU-1006, 1007, 1009, 1011, 1012, 1013, 1014). Also Government Decrees 273/2007 and 19/2009 and section 27/A of Act CXLIII of 2015.
2. **nav.gov.hu / onlineszamla.nav.gov.hu / oss.nav.gov.hu** (403): upgrade NAV_VEVO, NAV_169, NAV_AAM and NAV_NYUGTA to O; confirm the FAQ link (HU-314) and the OSS portal (HU-1188); the 2026 information leaflet 18 on invoice deadlines.
3. **NAV's GitHub repository** (github.com 403): Online Számla schema version and XSD names (P2.2). Not to be read through another host.
4. **HU-1315** (air): no TEDB row; needs the Áfa tv. annex.
5. **Commission page:** do not quote its "regardless of the transaction amount", "effectively replacing previous periodic VAT reporting" or "XML and fully compliant with the European Standard" sentences (focus 5).
